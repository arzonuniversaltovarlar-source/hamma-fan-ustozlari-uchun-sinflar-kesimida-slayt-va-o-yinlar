import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Trophy, Zap } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useTeamSession } from '../context/TeamSessionContext';
import { getLocalizedText } from '../i18n';
import { Difficulty, GameConfig, GradeLevel } from '../types/curriculum';
import { generateDynamicMathQuestions } from '../utils/mathGenerator';
import { gameMusic } from '../utils/music';
import { shuffleArray, shuffleQuizQuestion } from '../utils/shuffle';
import { playCorrect, playWrong } from '../utils/sound';
import { GameFinishModal } from './GameFinishModal';
import { GameShell } from './GameShell';

interface Props {
  game: GameConfig;
  grade: GradeLevel;
  hasNextGame: boolean;
  onComplete: (stars: number) => void;
  onNextGame: () => void;
  onExit: () => void;
}

const CarSvg: React.FC<{ bodyColor: string; accentColor: string; turbo?: boolean }> = ({
  bodyColor,
  accentColor,
  turbo = false,
}) => (
  <svg viewBox="0 0 88 42" className="w-11 sm:w-13 h-auto drop-shadow-sm" aria-hidden="true">
    {turbo && (
      <g>
        <polygon points="10,20 0,15 4,21 0,27" fill="#FF6B2C" />
        <polygon points="12,21 4,18 6,21 4,24" fill="#FFD166" />
      </g>
    )}
    <path
      d="M14 26 L18 15 C20 11 25 9 32 9 L51 9 C57 9 61 12 64 17 L76 19 C81 20 83 23 83 27 L83 31 C83 33 81 34 78 34 L14 34 C11 34 10 32 10 29 Z"
      fill={bodyColor}
    />
    <path d="M27 12 L48 12 L57 18 L24 18 Z" fill="#E0F2FE" />
    <rect x="39" y="12" width="3" height="6" fill={bodyColor} />
    <rect x="16" y="22" width="58" height="3.5" rx="1.5" fill={accentColor} />
    <ellipse cx="80" cy="24" rx="2.5" ry="2" fill="#FEF08A" />
    <circle cx="26" cy="34" r="6.5" fill="#1E293B" />
    <circle cx="26" cy="34" r="2.8" fill="#E2E8F0" />
    <circle cx="66" cy="34" r="6.5" fill="#1E293B" />
    <circle cx="66" cy="34" r="2.8" fill="#E2E8F0" />
  </svg>
);

export const CarRaceGame: React.FC<Props> = ({
  game,
  grade,
  hasNextGame,
  onComplete,
  onNextGame,
  onExit,
}) => {
  const { lang, soundEnabled, whiteboard, t } = useApp();
  const teamSession = useTeamSession();
  const teamCount = teamSession?.teamCount ?? 1;
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [seed, setSeed] = useState(0);

  useEffect(() => {
    teamSession?.setNativeTeamScoring(teamCount > 1);
    return () => {
      teamSession?.setNativeTeamScoring(false);
    };
  }, [teamSession, teamCount]);

  const baseQuestions = useMemo(() => {
    const raw = game.dynamicMathMode
      ? generateDynamicMathQuestions(game.dynamicMathMode, grade, difficulty, Math.max(8, teamCount * 2))
      : game.quizQuestions ?? [];
    const maxOpts = grade === 0 || teamCount >= 4 ? 3 : 4;
    return shuffleArray(raw).map((q) => {
      const sh = shuffleQuizQuestion(q);
      if (sh.options.length > maxOpts) {
        const correctOpt = sh.options[sh.correctIndex];
        const others = sh.options.filter((_, idx) => idx !== sh.correctIndex).slice(0, maxOpts - 1);
        return shuffleQuizQuestion({
          ...sh,
          options: [correctOpt, ...others],
          correctIndex: 0,
        });
      }
      return sh;
    });
  }, [game.dynamicMathMode, game.quizQuestions, grade, difficulty, seed, teamCount]);

  const questions = useMemo(() => {
    if (baseQuestions.length === 0) return [];
    if (teamCount <= 1) return baseQuestions;
    const targetLen = Math.max(8, teamCount * 2);
    return Array.from({ length: targetLen }, (_, idx) => {
      const src = baseQuestions[idx % baseQuestions.length];
      return { ...src, id: `${src.id}-r${idx}` };
    });
  }, [baseQuestions, teamCount]);

  const [qIndex, setQIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [mistakesOnCurrent, setMistakesOnCurrent] = useState(0);
  const [totalMistakes, setTotalMistakes] = useState(0);
  const [rivalProgress, setRivalProgress] = useState(10);
  const [teamSteps, setTeamSteps] = useState<number[]>(() => Array.from({ length: teamCount }, () => 0));
  const [turboTeamIdx, setTurboTeamIdx] = useState<number | null>(null);
  const [roundWinner, setRoundWinner] = useState<number | null>(null);
  const [blockedTeams, setBlockedTeams] = useState<boolean[]>(() =>
    Array.from({ length: teamCount }, () => false)
  );
  const [feedback, setFeedback] = useState<{ type: 'correct' | 'wrong'; message: string } | null>(null);
  const [finished, setFinished] = useState(false);

  const current = questions[qIndex];
  const targetFinishSteps = Math.max(4, Math.ceil(questions.length * 0.6));
  const playerProgress =
    questions.length > 0 ? ((qIndex + (roundWinner !== null ? 1 : 0)) / questions.length) * 100 : 0;

  useEffect(() => {
    const ratio = questions.length > 0 ? qIndex / questions.length : 0;
    gameMusic.updateConfig('car-race', grade, 1 + ratio * 0.14 + (turboTeamIdx !== null ? 0.06 : 0));
  }, [qIndex, questions.length, grade, turboTeamIdx]);

  const restart = () => {
    setSeed((s) => s + 1);
    setQIndex(0);
    setScore(0);
    setMistakesOnCurrent(0);
    setTotalMistakes(0);
    setRivalProgress(10);
    setTeamSteps(Array.from({ length: teamCount }, () => 0));
    setTurboTeamIdx(null);
    setRoundWinner(null);
    setBlockedTeams(Array.from({ length: teamCount }, () => false));
    setFeedback(null);
    setFinished(false);
    teamSession?.resetScores();
  };

  const handleDifficultyChange = (d: Difficulty) => {
    setDifficulty(d);
    restart();
  };

  const handleSoloOption = (idx: number) => {
    if (!current || roundWinner !== null || finished) return;
    if (idx === current.correctIndex) {
      playCorrect(soundEnabled);
      const earned = mistakesOnCurrent === 0 ? 10 : 5;
      setScore((s) => s + earned);
      setRoundWinner(0);
      setTurboTeamIdx(0);
      const praise = t.games.correctPraise[qIndex % t.games.correctPraise.length];
      setFeedback({
        type: 'correct',
        message: `${praise} ${getLocalizedText(current.explanation, lang)}`,
      });

      window.setTimeout(() => {
        setTurboTeamIdx(null);
        if (qIndex + 1 >= questions.length) {
          const stars = totalMistakes <= 1 ? 3 : totalMistakes <= 4 ? 2 : 1;
          setFinished(true);
          onComplete(stars);
        } else {
          setQIndex((i) => i + 1);
          setMistakesOnCurrent(0);
          setRoundWinner(null);
          setFeedback(null);
          setRivalProgress((r) => Math.min(82, r + 8));
        }
      }, 900);
    } else {
      playWrong(soundEnabled);
      setMistakesOnCurrent((m) => m + 1);
      setTotalMistakes((m) => m + 1);
      setRivalProgress((r) => Math.min(86, r + 9));
      setFeedback({
        type: 'wrong',
        message: `${t.games.gentleTryAgain} ${getLocalizedText(current.explanation, lang)}`,
      });
    }
  };

  // First team color to tap the right answer wins the round immediately!
  const handleSimultaneousTeamTap = (teamIdx: number, optIdx: number) => {
    if (!current || roundWinner !== null || finished || blockedTeams[teamIdx] || !teamSession) return;
    const team = teamSession.teams[teamIdx];
    if (!team) return;

    if (optIdx === current.correctIndex) {
      playCorrect(soundEnabled);
      setRoundWinner(teamIdx);
      setTurboTeamIdx(teamIdx);
      setTeamSteps((prev) => prev.map((v, i) => (i === teamIdx ? v + 1 : v)));
      teamSession.awardPointsToTeam(teamIdx, 10);

      const praise = t.games.correctPraise[qIndex % t.games.correctPraise.length];
      setFeedback({
        type: 'correct',
        message: `${team.emoji} ${team.name}: ${praise} ${getLocalizedText(current.explanation, lang)}`,
      });

      window.setTimeout(() => {
        setTurboTeamIdx(null);
        if (qIndex + 1 >= questions.length) {
          setFinished(true);
          onComplete(3);
        } else {
          setQIndex((i) => i + 1);
          setRoundWinner(null);
          setBlockedTeams(Array.from({ length: teamCount }, () => false));
          setFeedback(null);
        }
      }, 950);
    } else {
      playWrong(soundEnabled);
      setBlockedTeams((prev) => prev.map((b, i) => (i === teamIdx ? true : b)));
      setFeedback({
        type: 'wrong',
        message: `${team.emoji} ${team.name}: ${t.games.tryAgain}`,
      });
      window.setTimeout(() => {
        setBlockedTeams((prev) => prev.map((b, i) => (i === teamIdx ? false : b)));
      }, 650);
    }
  };

  const displayScore =
    teamSession && teamCount > 1
      ? Math.max(...teamSession.teams.map((tm) => tm.score), 0)
      : score;

  const starsEarned = teamCount > 1 ? 3 : totalMistakes <= 1 ? 3 : totalMistakes <= 4 ? 2 : 1;
  const speedValue = 60 + Math.round(playerProgress * 0.6) + (turboTeamIdx !== null ? 35 : 0);

  const teamGridCols =
    teamCount === 2
      ? 'grid-cols-1 sm:grid-cols-2'
      : teamCount === 3
      ? 'grid-cols-1 sm:grid-cols-3'
      : teamCount === 4
      ? 'grid-cols-2 lg:grid-cols-4'
      : 'grid-cols-2 md:grid-cols-3 lg:grid-cols-5';

  return (
    <GameShell
      title={getLocalizedText(game.title, lang)}
      instruction={getLocalizedText(game.instruction, lang)}
      grade={grade}
      difficulty={difficulty}
      onDifficultyChange={handleDifficultyChange}
      score={displayScore}
      progressLabel={`${Math.min(qIndex + 1, questions.length)}/${questions.length}`}
      hintText={
        current?.hint
          ? getLocalizedText(current.hint, lang)
          : getLocalizedText(current?.explanation ?? game.instruction, lang)
      }
      onRestart={restart}
      onExit={onExit}
      feedback={feedback}
      finished={finished}
    >
      {finished ? (
        <GameFinishModal
          stars={starsEarned}
          score={displayScore}
          maxScore={questions.length * 10}
          hasNextGame={hasNextGame}
          onRetry={restart}
          onNextGame={onNextGame}
          onExit={onExit}
          hideMascot={grade >= 7}
        />
      ) : (
        current && (
          <div className="flex flex-col gap-2 max-w-[1380px] w-full mx-auto">
            {/* Multi-Lane or Solo Race Track */}
            <div
              className="rounded-2xl border-2 px-3 py-2 overflow-hidden"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5 text-xs sm:text-sm font-extrabold">
                <span className="inline-flex items-center gap-1.5" style={{ color: 'var(--primary)' }}>
                  <span>🏎️</span>
                  <span>
                    {teamCount > 1 ? t.games.teamSetup.firstWinsHint : t.games.carRace.youLabel}
                  </span>
                </span>

                <span
                  className="inline-flex items-center gap-1 rounded-xl px-2.5 py-0.5 tabular-nums"
                  style={{
                    backgroundColor: turboTeamIdx !== null ? 'var(--accent)' : 'var(--surface-alt)',
                    color: turboTeamIdx !== null ? 'var(--accent-fg)' : 'var(--text)',
                  }}
                >
                  <Zap className="w-3.5 h-3.5" />
                  {turboTeamIdx !== null
                    ? t.games.carRace.turbo
                    : `${t.games.carRace.speedLabel}: ${speedValue} km/h`}
                </span>
              </div>

              <div
                className="relative rounded-xl px-2.5 py-1.5 flex flex-col gap-1 overflow-hidden"
                style={{ backgroundColor: '#2B324B' }}
              >
                <div
                  className="absolute right-2 top-1 bottom-1 w-3 rounded-sm opacity-90"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(0deg, #FFFFFF 0 6px, #111827 6px 12px)',
                  }}
                  aria-hidden="true"
                />

                {teamCount > 1 && teamSession ? (
                  teamSession.teams.map((team, idx) => {
                    const pct = Math.min(((teamSteps[idx] ?? 0) / targetFinishSteps) * 84, 84);
                    const boosted = turboTeamIdx === idx;
                    return (
                      <React.Fragment key={team.id}>
                        {idx > 0 && (
                          <div
                            className="w-full border-t border-dashed border-amber-300/40"
                            aria-hidden="true"
                          />
                        )}
                        <div className="relative h-7 sm:h-8 flex items-center pr-8">
                          <span
                            className="text-[11px] font-extrabold z-10 px-1.5 py-0.5 rounded-md text-white shadow-sm"
                            style={{ backgroundColor: team.color }}
                          >
                            {team.emoji} {team.name}
                          </span>
                          <motion.div
                            animate={{ left: `${Math.max(14, pct)}%` }}
                            transition={{ type: 'spring', stiffness: 150, damping: 18 }}
                            className="absolute top-0 flex items-center"
                          >
                            <CarSvg
                              bodyColor={team.color}
                              accentColor="#FFFFFF"
                              turbo={boosted}
                            />
                          </motion.div>
                        </div>
                      </React.Fragment>
                    );
                  })
                ) : (
                  <>
                    <div className="relative h-9 sm:h-10 flex items-center pr-8">
                      <motion.div
                        animate={{ left: `${Math.min(playerProgress * 0.84, 84)}%` }}
                        transition={{ type: 'spring', stiffness: 140, damping: 18 }}
                        className="absolute top-0.5 flex items-center"
                      >
                        <CarSvg bodyColor="#4F5DFF" accentColor="#FFB020" turbo={turboTeamIdx !== null} />
                      </motion.div>
                    </div>
                    <div
                      className="w-full border-t-2 border-dashed border-amber-300/60"
                      aria-hidden="true"
                    />
                    <div className="relative h-9 sm:h-10 flex items-center pr-8">
                      <span className="text-[11px] font-bold text-slate-300 mr-2 z-10 opacity-80">
                        {t.games.carRace.rivalLabel}
                      </span>
                      <motion.div
                        animate={{ left: `${Math.min(rivalProgress * 0.82, 82)}%` }}
                        transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                        className="absolute top-0.5 flex items-center opacity-90"
                      >
                        <CarSvg bodyColor="#10B981" accentColor="#ECFDF5" />
                      </motion.div>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Shared Question Prompt */}
            <div
              className="rounded-2xl border-2 px-4 py-2.5 sm:py-3 text-center"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--border)',
                boxShadow: 'var(--notebook-shadow)',
              }}
            >
              {current.visualEmoji && current.visualCount && (
                <div className="mb-1 flex flex-wrap items-center justify-center gap-1.5 text-2xl sm:text-3xl">
                  {Array.from({ length: current.visualCount }).map((_, idx) => (
                    <span key={idx}>{current.visualEmoji}</span>
                  ))}
                </div>
              )}

              <h2
                className={`font-heading font-extrabold ${
                  whiteboard || grade === 0 ? 'text-xl sm:text-3xl' : 'text-lg sm:text-2xl'
                }`}
              >
                {getLocalizedText(current.prompt, lang)}
              </h2>

              {/* Solo Buttons */}
              {teamCount <= 1 && (
                <div
                  className={`mt-3 grid gap-3 ${
                    current.options.length <= 3 ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2'
                  }`}
                >
                  {current.options.map((opt, idx) => {
                    const isCorrectOpt = roundWinner !== null && idx === current.correctIndex;
                    return (
                      <button
                        key={`${current.id}-${idx}`}
                        type="button"
                        onClick={() => handleSoloOption(idx)}
                        disabled={roundWinner !== null}
                        className={`btn-tactile rounded-2xl border-2 border-b-4 px-5 py-3 font-heading font-extrabold transition-all ${
                          grade === 0 || whiteboard
                            ? 'text-xl sm:text-2xl min-h-[64px]'
                            : 'text-lg sm:text-xl min-h-[54px]'
                        }`}
                        style={{
                          backgroundColor: isCorrectOpt ? 'var(--success-bg)' : 'var(--surface-alt)',
                          borderColor: isCorrectOpt ? 'var(--success)' : 'var(--border)',
                          color: isCorrectOpt ? 'var(--success)' : 'var(--text)',
                        }}
                      >
                        {getLocalizedText(opt, lang)}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Simultaneous Multi-Touch Team Answer Pads (First Color Wins!) */}
            {teamCount > 1 && teamSession && (
              <div className={`grid gap-2 ${teamGridCols}`}>
                {teamSession.teams.map((team, tIdx) => {
                  const isWinner = roundWinner === tIdx;
                  const isBlocked = blockedTeams[tIdx];
                  return (
                    <div
                      key={team.id}
                      className="flex flex-col gap-1.5 rounded-2xl border-3 p-2 transition-all"
                      style={{
                        backgroundColor: 'var(--surface)',
                        borderColor: isWinner ? 'var(--success)' : team.color,
                      }}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className="inline-flex items-center gap-1 font-heading text-xs sm:text-sm font-extrabold truncate"
                          style={{ color: team.color }}
                        >
                          <span>{team.emoji}</span>
                          <span className="truncate">{team.name}</span>
                        </span>
                        <span className="inline-flex items-center gap-0.5 font-heading text-sm font-extrabold tabular-nums">
                          <Trophy className="w-3.5 h-3.5 text-[#FFB020]" />
                          {team.score}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 gap-1.5">
                        {current.options.map((opt, oIdx) => (
                          <button
                            key={`car-${tIdx}-${current.id}-${oIdx}`}
                            type="button"
                            disabled={roundWinner !== null || isBlocked}
                            onPointerDown={(e) => {
                              e.preventDefault();
                              handleSimultaneousTeamTap(tIdx, oIdx);
                            }}
                            onClick={(e) => {
                              if (e.detail === 0) handleSimultaneousTeamTap(tIdx, oIdx);
                            }}
                            className={`btn-tactile touch-manipulation rounded-xl border-2 border-b-4 px-2.5 py-2 font-heading font-extrabold disabled:opacity-45 ${
                              whiteboard
                                ? teamCount >= 4
                                  ? 'text-sm sm:text-base min-h-[48px]'
                                  : 'text-base sm:text-lg min-h-[56px]'
                                : teamCount >= 4
                                ? 'text-xs sm:text-sm min-h-[44px]'
                                : 'text-sm sm:text-base min-h-[48px]'
                            }`}
                            style={{
                              backgroundColor:
                                isWinner && oIdx === current.correctIndex
                                  ? 'var(--success-bg)'
                                  : 'var(--surface-alt)',
                              borderColor:
                                isWinner && oIdx === current.correctIndex
                                  ? 'var(--success)'
                                  : team.color,
                              color:
                                isWinner && oIdx === current.correctIndex
                                  ? 'var(--success)'
                                  : 'var(--text)',
                            }}
                          >
                            {getLocalizedText(opt, lang)}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )
      )}
    </GameShell>
  );
};
