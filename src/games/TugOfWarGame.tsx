import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Trophy, Users, User } from 'lucide-react';
import { MEDIA_ASSETS } from '../assets/media';
import { CountingVisualGrid } from '../components/NaturalVisual';
import { useApp } from '../context/AppContext';
import { TEAM_PALETTE, useTeamSession } from '../context/TeamSessionContext';
import { getLocalizedText } from '../i18n';
import { Difficulty, GameConfig, GradeLevel } from '../types/curriculum';
import { generateDynamicMathQuestions } from '../utils/mathGenerator';
import { gameMusic } from '../utils/music';
import { shuffleArray, shuffleQuizQuestion } from '../utils/shuffle';
import { playClick, playCorrect, playWrong } from '../utils/sound';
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

type TugMode = 'solo' | 'teams';

export const TugOfWarGame: React.FC<Props> = ({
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
  const [mode, setMode] = useState<TugMode>(() => (teamCount > 1 ? 'teams' : 'solo'));
  const [seed, setSeed] = useState(0);

  useEffect(() => {
    teamSession?.setNativeTeamScoring(mode === 'teams' && teamCount > 1);
    return () => {
      teamSession?.setNativeTeamScoring(false);
    };
  }, [teamSession, mode, teamCount]);

  const baseQuestions = useMemo(() => {
    const raw = game.dynamicMathMode
      ? generateDynamicMathQuestions(game.dynamicMathMode, grade, difficulty, 10)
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
    const targetLen = teamCount >= 3 ? Math.max(8, teamCount * 2) : 8;
    return Array.from({ length: targetLen }, (_, idx) => {
      const src = baseQuestions[idx % baseQuestions.length];
      return { ...src, id: `${src.id}-t${idx}` };
    });
  }, [baseQuestions, teamCount]);

  const [qIndex, setQIndex] = useState(0);
  // Negative pulls left, Positive pulls right, range -100..100
  const [ropeOffset, setRopeOffset] = useState(0);
  const [scoreA, setScoreA] = useState(0);
  const [scoreB, setScoreB] = useState(0);
  const [totalMistakes, setTotalMistakes] = useState(0);
  const [mistakesOnCurrent, setMistakesOnCurrent] = useState(0);
  const [roundWinnerIdx, setRoundWinnerIdx] = useState<number | null>(null);
  const [blockedTeams, setBlockedTeams] = useState<boolean[]>(() =>
    Array.from({ length: Math.max(2, teamCount) }, () => false)
  );
  const [feedback, setFeedback] = useState<{ type: 'correct' | 'wrong'; message: string } | null>(null);
  const [finished, setFinished] = useState(false);

  const current = questions[qIndex];

  const activeTeams = useMemo(() => {
    if (teamSession && teamCount > 1) return teamSession.teams;
    return [
      { id: 0, name: t.games.teamA, color: TEAM_PALETTE[0].color, emoji: TEAM_PALETTE[0].emoji, score: scoreA },
      { id: 1, name: t.games.teamB, color: TEAM_PALETTE[1].color, emoji: TEAM_PALETTE[1].emoji, score: scoreB },
    ];
  }, [teamSession, teamCount, t.games.teamA, t.games.teamB, scoreA, scoreB]);

  const leftTeam = activeTeams[0];
  const rightTeam = activeTeams[1] ?? activeTeams[0];

  useEffect(() => {
    const ratio = questions.length > 0 ? qIndex / questions.length : 0;
    gameMusic.updateConfig('tug-of-war', grade, 1 + ratio * 0.12);
  }, [qIndex, questions.length, grade]);

  const resetState = (bumpSeed = true) => {
    if (bumpSeed) setSeed((s) => s + 1);
    setQIndex(0);
    setRopeOffset(0);
    setScoreA(0);
    setScoreB(0);
    setTotalMistakes(0);
    setMistakesOnCurrent(0);
    setRoundWinnerIdx(null);
    setBlockedTeams(Array.from({ length: Math.max(2, teamCount) }, () => false));
    setFeedback(null);
    setFinished(false);
    teamSession?.resetScores();
  };

  const handleModeSwitch = (nextMode: TugMode) => {
    if (nextMode === mode) return;
    playClick(soundEnabled);
    setMode(nextMode);
    resetState(true);
  };

  const handleSoloSelect = (idx: number) => {
    if (!current || roundWinnerIdx !== null || finished) return;
    if (idx === current.correctIndex) {
      playCorrect(soundEnabled);
      const earned = mistakesOnCurrent === 0 ? 10 : 5;
      setScoreA((s) => s + earned);
      setRoundWinnerIdx(0);
      setRopeOffset((r) => Math.max(-100, r - 22));
      setFeedback({
        type: 'correct',
        message: `${t.games.tugOfWar.youWonPull} ${getLocalizedText(current.explanation, lang)}`,
      });
      window.setTimeout(() => {
        if (qIndex + 1 >= questions.length) {
          const stars = totalMistakes <= 1 ? 3 : totalMistakes <= 4 ? 2 : 1;
          setFinished(true);
          onComplete(stars);
        } else {
          setQIndex((i) => i + 1);
          setMistakesOnCurrent(0);
          setRoundWinnerIdx(null);
          setFeedback(null);
        }
      }, 950);
    } else {
      playWrong(soundEnabled);
      setMistakesOnCurrent((m) => m + 1);
      setTotalMistakes((m) => m + 1);
      setRopeOffset((r) => Math.min(75, r + 15));
      setFeedback({
        type: 'wrong',
        message: `${t.games.tugOfWar.botPulled} ${getLocalizedText(current.explanation, lang)}`,
      });
    }
  };

  // Simultaneous first-color-wins across 2..5 teams!
  const handleTeamTap = (teamIdx: number, optIdx: number) => {
    if (!current || roundWinnerIdx !== null || finished || blockedTeams[teamIdx]) return;
    const tappingTeam = activeTeams[teamIdx];
    if (!tappingTeam) return;

    if (optIdx === current.correctIndex) {
      playCorrect(soundEnabled);
      setRoundWinnerIdx(teamIdx);

      if (teamIdx % 2 === 0) {
        setScoreA((s) => s + 10);
        setRopeOffset((r) => Math.max(-100, r - 24));
      } else {
        setScoreB((s) => s + 10);
        setRopeOffset((r) => Math.min(100, r + 24));
      }

      if (teamCount > 1 && teamSession) {
        teamSession.awardPointsToTeam(teamIdx, 10);
      }

      setFeedback({
        type: 'correct',
        message: `${tappingTeam.name}: ${t.games.correctPraise[0]} ${getLocalizedText(current.explanation, lang)}`,
      });
      window.setTimeout(() => {
        if (qIndex + 1 >= questions.length) {
          setFinished(true);
          onComplete(3);
        } else {
          setQIndex((i) => i + 1);
          setRoundWinnerIdx(null);
          setBlockedTeams(Array.from({ length: Math.max(2, teamCount) }, () => false));
          setFeedback(null);
        }
      }, 950);
    } else {
      playWrong(soundEnabled);
      setBlockedTeams((prev) => prev.map((b, i) => (i === teamIdx ? true : b)));
      setFeedback({
        type: 'wrong',
        message: `${tappingTeam.name}: ${t.games.tryAgain}`,
      });
      window.setTimeout(() => {
        setBlockedTeams((prev) => prev.map((b, i) => (i === teamIdx ? false : b)));
      }, 650);
    }
  };

  const topScore =
    teamSession && teamCount > 1
      ? Math.max(...teamSession.teams.map((tm) => tm.score), 0)
      : mode === 'solo'
      ? scoreA
      : Math.max(scoreA, scoreB);

  const starsEarned = mode === 'teams' ? 3 : totalMistakes <= 1 ? 3 : totalMistakes <= 4 ? 2 : 1;

  const teamGridCols =
    activeTeams.length === 2
      ? 'grid-cols-1 sm:grid-cols-2'
      : activeTeams.length === 3
      ? 'grid-cols-1 sm:grid-cols-3'
      : activeTeams.length === 4
      ? 'grid-cols-2 lg:grid-cols-4'
      : 'grid-cols-2 md:grid-cols-3 lg:grid-cols-5';

  return (
    <GameShell
      title={getLocalizedText(game.title, lang)}
      instruction={getLocalizedText(game.instruction, lang)}
      grade={grade}
      difficulty={difficulty}
      onDifficultyChange={(d) => {
        setDifficulty(d);
        resetState(true);
      }}
      score={topScore}
      progressLabel={`${Math.min(qIndex + 1, questions.length)}/${questions.length}`}
      hintText={
        current?.hint
          ? getLocalizedText(current.hint, lang)
          : getLocalizedText(current?.explanation ?? game.instruction, lang)
      }
      onRestart={() => resetState(true)}
      onExit={onExit}
      feedback={feedback}
      finished={finished}
    >
      {finished ? (
        <GameFinishModal
          stars={starsEarned}
          score={topScore}
          maxScore={questions.length * 10}
          hasNextGame={hasNextGame}
          onRetry={() => resetState(true)}
          onNextGame={onNextGame}
          onExit={onExit}
          hideMascot={grade >= 7}
        />
      ) : (
        current && (
          <div className="flex flex-col gap-2 max-w-[1380px] w-full mx-auto">
            {/* Arena Stage */}
            <div
              className="rounded-2xl border-2 p-2 sm:p-2.5"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                <span className="text-xs sm:text-sm font-extrabold" style={{ color: 'var(--text-muted)' }}>
                  {mode === 'teams' ? t.games.teamSetup.firstWinsHint : t.games.tugOfWar.ropeStatus}
                </span>

                {teamCount === 1 && (
                  <div
                    className="inline-flex rounded-xl border p-0.5"
                    style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)' }}
                  >
                    <button
                      type="button"
                      onClick={() => handleModeSwitch('solo')}
                      aria-pressed={mode === 'solo'}
                      className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-extrabold min-h-[34px]"
                      style={{
                        backgroundColor: mode === 'solo' ? 'var(--primary)' : 'transparent',
                        color: mode === 'solo' ? 'var(--primary-fg)' : 'var(--text)',
                      }}
                    >
                      <User className="w-3.5 h-3.5" />
                      <span>{t.games.tugOfWar.soloVsBot}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleModeSwitch('teams')}
                      aria-pressed={mode === 'teams'}
                      className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-extrabold min-h-[34px]"
                      style={{
                        backgroundColor: mode === 'teams' ? 'var(--primary)' : 'transparent',
                        color: mode === 'teams' ? 'var(--primary-fg)' : 'var(--text)',
                      }}
                    >
                      <Users className="w-3.5 h-3.5" />
                      <span>{t.games.tugOfWar.twoTeams}</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Real Photorealistic Tug-of-War Arena */}
              <div
                className="relative rounded-2xl overflow-hidden border"
                style={{
                  backgroundColor: 'var(--surface-alt)',
                  borderColor: 'var(--border)',
                }}
              >
                <div className="relative h-28 sm:h-36 w-full overflow-hidden bg-slate-900">
                  <motion.img
                    src={MEDIA_ASSETS.realTugOfWar}
                    alt="School children playing tug of war"
                    referrerPolicy="no-referrer"
                    animate={{ x: ropeOffset * 0.25, scale: 1.09 }}
                    transition={{ type: 'spring', stiffness: 130, damping: 18 }}
                    className="w-full h-full object-cover object-center"
                  />
                  {/* Soft vignette for crisp labels */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(15,23,42,0.12) 0%, rgba(15,23,42,0.06) 55%, rgba(15,23,42,0.62) 100%)',
                    }}
                  />
                  {/* Center reference line */}
                  <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[2px] border-l-2 border-dashed border-white/80 pointer-events-none" />
                  {/* Live sliding tug-of-war gauge bar */}
                  <div className="absolute bottom-2 inset-x-4 h-3 rounded-full bg-slate-950/65 border border-white/40 backdrop-blur-sm flex items-center px-1">
                    <div className="relative w-full h-full">
                      <div
                        className="absolute top-0 bottom-0 left-0 rounded-l-full opacity-80"
                        style={{
                          width: `${Math.max(0, Math.min(100, 50 - ropeOffset * 0.45))}%`,
                          backgroundColor: leftTeam.color,
                        }}
                      />
                      <div
                        className="absolute top-0 bottom-0 right-0 rounded-r-full opacity-80"
                        style={{
                          width: `${Math.max(0, Math.min(100, 50 + ropeOffset * 0.45))}%`,
                          backgroundColor: rightTeam.color,
                        }}
                      />
                      <motion.div
                        animate={{ left: `${Math.max(6, Math.min(94, 50 + ropeOffset * 0.44))}%` }}
                        transition={{ type: 'spring', stiffness: 160, damping: 16 }}
                        className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-red-600 border-2 border-white shadow-md"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between px-3 py-1.5 text-xs font-extrabold">
                  <span style={{ color: leftTeam.color }}>
                    {mode === 'teams' ? leftTeam.name : t.games.tugOfWar.pullLeft}
                  </span>
                  <span style={{ color: rightTeam.color }}>
                    {mode === 'teams'
                      ? activeTeams.length > 2
                        ? activeTeams
                            .slice(1)
                            .map((tm) => tm.name)
                            .join(' · ')
                        : rightTeam.name
                      : t.games.tugOfWar.pullRight}
                  </span>
                </div>
              </div>
            </div>

            {/* Question Card */}
            <div
              className="rounded-2xl border-2 px-4 py-2.5 text-center"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              {current.visualEmoji && current.visualCount && (
                <CountingVisualGrid
                  token={current.visualEmoji}
                  count={current.visualCount}
                  compact={mode !== 'solo'}
                />
              )}
              <h2
                className={`font-heading font-extrabold ${
                  whiteboard || grade === 0 ? 'text-xl sm:text-3xl' : 'text-lg sm:text-2xl'
                }`}
              >
                {getLocalizedText(current.prompt, lang)}
              </h2>

              {mode === 'solo' && (
                <div
                  className={`mt-3 grid gap-3 ${
                    current.options.length <= 3 ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2'
                  }`}
                >
                  {current.options.map((opt, idx) => {
                    const isCorrectOpt = roundWinnerIdx === 0 && idx === current.correctIndex;
                    return (
                      <button
                        key={`solo-${current.id}-${idx}`}
                        type="button"
                        disabled={roundWinnerIdx !== null}
                        onClick={() => handleSoloSelect(idx)}
                        className={`btn-tactile rounded-2xl border-2 border-b-4 px-4 py-3 font-heading font-extrabold ${
                          grade === 0 || whiteboard ? 'text-xl min-h-[64px]' : 'text-base sm:text-lg min-h-[52px]'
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

            {/* Simultaneous Multi-Touch Controls for ALL 2..5 Teams! */}
            {mode === 'teams' && (
              <div className={`grid gap-2 ${teamGridCols}`}>
                {activeTeams.map((team, tIdx) => {
                  const isWinner = roundWinnerIdx === tIdx;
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
                        {current.options.map((opt, idx) => (
                          <button
                            key={`tug-${tIdx}-${current.id}-${idx}`}
                            type="button"
                            disabled={roundWinnerIdx !== null || isBlocked}
                            onPointerDown={(e) => {
                              e.preventDefault();
                              handleTeamTap(tIdx, idx);
                            }}
                            onClick={(e) => {
                              if (e.detail === 0) handleTeamTap(tIdx, idx);
                            }}
                            className={`btn-tactile touch-manipulation rounded-xl border-2 border-b-4 px-2.5 py-2 font-heading font-extrabold disabled:opacity-45 ${
                              whiteboard
                                ? activeTeams.length >= 4
                                  ? 'text-sm sm:text-base min-h-[48px]'
                                  : 'text-base sm:text-lg min-h-[56px]'
                                : activeTeams.length >= 4
                                ? 'text-xs sm:text-sm min-h-[44px]'
                                : 'text-sm sm:text-base min-h-[48px]'
                            }`}
                            style={{
                              backgroundColor:
                                isWinner && idx === current.correctIndex
                                  ? 'var(--success-bg)'
                                  : 'var(--surface-alt)',
                              borderColor:
                                isWinner && idx === current.correctIndex
                                  ? 'var(--success)'
                                  : team.color,
                              color:
                                isWinner && idx === current.correctIndex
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
