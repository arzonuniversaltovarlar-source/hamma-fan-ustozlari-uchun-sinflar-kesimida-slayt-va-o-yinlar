import React, { useEffect, useMemo, useState } from 'react';
import { Flag, Rocket, Trophy } from 'lucide-react';
import { motion } from 'motion/react';
import { CountingVisualGrid } from '../components/NaturalVisual';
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

export const QuizRaceGame: React.FC<Props> = ({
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
  const [teamSteps, setTeamSteps] = useState<number[]>(() => Array.from({ length: teamCount }, () => 0));
  const [roundWinner, setRoundWinner] = useState<number | null>(null);
  const [blockedTeams, setBlockedTeams] = useState<boolean[]>(() =>
    Array.from({ length: teamCount }, () => false)
  );
  const [feedback, setFeedback] = useState<{ type: 'correct' | 'wrong'; message: string } | null>(null);
  const [finished, setFinished] = useState(false);

  const current = questions[qIndex];
  const targetFinishSteps = Math.max(4, Math.ceil(questions.length * 0.6));
  const progressRatio =
    questions.length > 0 ? ((qIndex + (roundWinner !== null ? 1 : 0)) / questions.length) * 100 : 0;

  useEffect(() => {
    const ratio = questions.length > 0 ? qIndex / questions.length : 0;
    gameMusic.updateConfig('quiz-race', grade, 1 + ratio * 0.14);
  }, [qIndex, questions.length, grade]);

  const restart = () => {
    setSeed((s) => s + 1);
    setQIndex(0);
    setScore(0);
    setMistakesOnCurrent(0);
    setTotalMistakes(0);
    setTeamSteps(Array.from({ length: teamCount }, () => 0));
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

  const handleSoloSelect = (idx: number) => {
    if (!current || roundWinner !== null || finished) return;
    if (idx === current.correctIndex) {
      playCorrect(soundEnabled);
      const earned = mistakesOnCurrent === 0 ? 10 : 5;
      setScore((s) => s + earned);
      setRoundWinner(0);

      const praise = t.games.correctPraise[qIndex % t.games.correctPraise.length];
      setFeedback({
        type: 'correct',
        message: `${praise} ${getLocalizedText(current.explanation, lang)}`,
      });
      window.setTimeout(() => {
        if (qIndex + 1 >= questions.length) {
          const stars = totalMistakes <= 1 ? 3 : totalMistakes <= 4 ? 2 : 1;
          setFinished(true);
          onComplete(stars);
        } else {
          setQIndex((i) => i + 1);
          setMistakesOnCurrent(0);
          setRoundWinner(null);
          setFeedback(null);
        }
      }, 950);
    } else {
      playWrong(soundEnabled);
      setMistakesOnCurrent((m) => m + 1);
      setTotalMistakes((m) => m + 1);
      setFeedback({
        type: 'wrong',
        message: `${t.games.gentleTryAgain} ${getLocalizedText(current.explanation, lang)}`,
      });
    }
  };

  // First team color to answer correctly blasts its rocket forward!
  const handleSimultaneousTeamTap = (teamIdx: number, optIdx: number) => {
    if (!current || roundWinner !== null || finished || blockedTeams[teamIdx] || !teamSession) return;
    const team = teamSession.teams[teamIdx];
    if (!team) return;

    if (optIdx === current.correctIndex) {
      playCorrect(soundEnabled);
      setRoundWinner(teamIdx);
      setTeamSteps((prev) => prev.map((v, i) => (i === teamIdx ? v + 1 : v)));
      teamSession.awardPointsToTeam(teamIdx, 10);

      const praise = t.games.correctPraise[qIndex % t.games.correctPraise.length];
      setFeedback({
        type: 'correct',
        message: `${team.name}: ${praise} ${getLocalizedText(current.explanation, lang)}`,
      });
      window.setTimeout(() => {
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
        message: `${team.name}: ${t.games.tryAgain}`,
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
      hintText={current?.hint ? getLocalizedText(current.hint, lang) : getLocalizedText(current?.explanation ?? game.instruction, lang)}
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
            {/* Rocket Race Tracks (1 solo or up to 5 simultaneous team lanes!) */}
            <div
              className="rounded-2xl border-2 px-3 py-2 flex flex-col gap-1.5"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              {teamCount > 1 && teamSession ? (
                teamSession.teams.map((team, idx) => {
                  const pct = Math.min(((teamSteps[idx] ?? 0) / targetFinishSteps) * 100, 100);
                  const isWinner = roundWinner === idx;
                  return (
                    <div key={team.id} className="flex items-center gap-2">
                      <span
                        className="w-22 sm:w-28 shrink-0 text-xs font-extrabold truncate inline-flex items-center gap-1"
                        style={{ color: team.color }}
                      >
                        <span
                          className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[10px] font-black text-white"
                          style={{ backgroundColor: team.color }}
                        >
                          {idx + 1}
                        </span>
                        <span className="truncate">{team.name}</span>
                      </span>
                      <div className="relative flex-1 h-6 flex items-center">
                        <div className="w-full h-2.5 rounded-full bg-[var(--surface-alt)] overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-300"
                            style={{ width: `${pct}%`, backgroundColor: team.color }}
                          />
                        </div>
                        <motion.div
                          animate={{
                            left: `calc(${Math.min(pct, 92)}% - 8px)`,
                            scale: isWinner ? 1.25 : 1,
                          }}
                          transition={{ type: 'spring', stiffness: 180, damping: 20 }}
                          className="absolute top-0 flex h-6 w-6 items-center justify-center rounded-full text-white shadow"
                          style={{ backgroundColor: team.color }}
                          aria-hidden="true"
                        >
                          <Rocket className="w-3.5 h-3.5 rotate-45" />
                        </motion.div>
                      </div>
                      <Flag className="w-4 h-4 shrink-0 text-slate-600" aria-hidden="true" />
                    </div>
                  );
                })
              ) : (
                <div className="relative h-9 flex items-center">
                  <div className="w-full h-2.5 rounded-full bg-[var(--surface-alt)] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${progressRatio}%`, backgroundColor: 'var(--primary)' }}
                    />
                  </div>
                  <motion.div
                    animate={{ left: `calc(${Math.min(progressRatio, 94)}% - 12px)` }}
                    transition={{ type: 'spring', stiffness: 180, damping: 20 }}
                    className="absolute top-0 flex h-9 w-9 items-center justify-center rounded-full shadow-md"
                    style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' }}
                    aria-hidden="true"
                  >
                    <Rocket className="w-5 h-5 rotate-45" />
                  </motion.div>
                  <Flag className="ml-2 w-5 h-5 shrink-0 text-slate-600" aria-hidden="true" />
                </div>
              )}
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
                <CountingVisualGrid
                  token={current.visualEmoji}
                  count={current.visualCount}
                  compact={teamCount > 1}
                />
              )}

              <h2
                className={`font-heading font-extrabold ${
                  whiteboard || grade === 0 ? 'text-xl sm:text-3xl' : 'text-lg sm:text-2xl'
                }`}
              >
                {getLocalizedText(current.prompt, lang)}
              </h2>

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
                        onClick={() => handleSoloSelect(idx)}
                        disabled={roundWinner !== null}
                        className={`btn-tactile rounded-2xl border-2 border-b-4 px-5 py-3.5 font-heading font-extrabold transition-all ${
                          grade === 0 || whiteboard ? 'text-xl sm:text-2xl min-h-[68px]' : 'text-lg sm:text-xl min-h-[56px]'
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

            {/* Simultaneous Multi-Touch Team Answer Zones */}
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
                          className="inline-flex items-center gap-1.5 font-heading text-xs sm:text-sm font-extrabold truncate"
                          style={{ color: team.color }}
                        >
                          <span
                            className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-black text-white"
                            style={{ backgroundColor: team.color }}
                          >
                            {tIdx + 1}
                          </span>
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
                            key={`rocket-${tIdx}-${current.id}-${oIdx}`}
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
