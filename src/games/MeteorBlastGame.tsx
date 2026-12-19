import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Crosshair, Shield, Sparkles, Trophy, Zap } from 'lucide-react';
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

const STAR_POSITIONS = [
  { left: '8%', top: '14%', size: 2 },
  { left: '19%', top: '38%', size: 3 },
  { left: '31%', top: '12%', size: 2 },
  { left: '46%', top: '26%', size: 2 },
  { left: '58%', top: '10%', size: 3 },
  { left: '72%', top: '34%', size: 2 },
  { left: '84%', top: '16%', size: 3 },
  { left: '92%', top: '42%', size: 2 },
];

export const MeteorBlastGame: React.FC<Props> = ({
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
    const mode = game.dynamicMathMode ?? 'grade-arcade';
    const raw =
      game.quizQuestions && game.quizQuestions.length > 0 && !game.dynamicMathMode
        ? game.quizQuestions
        : generateDynamicMathQuestions(mode, grade, difficulty, Math.max(8, teamCount * 2));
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
      return { ...src, id: `${src.id}-m${idx}` };
    });
  }, [baseQuestions, teamCount]);

  const [qIndex, setQIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [shield, setShield] = useState(5);
  const [fallPct, setFallPct] = useState(6);
  const [mistakesOnCurrent, setMistakesOnCurrent] = useState(0);
  const [totalMistakes, setTotalMistakes] = useState(0);
  const [roundWinner, setRoundWinner] = useState<number | null>(null);
  const [blastedOptIdx, setBlastedOptIdx] = useState<number | null>(null);
  const [laserColor, setLaserColor] = useState<string>('#38BDF8');
  const [laserOriginX, setLaserOriginX] = useState<number>(50);
  const [blockedTeams, setBlockedTeams] = useState<boolean[]>(() =>
    Array.from({ length: teamCount }, () => false)
  );
  const [feedback, setFeedback] = useState<{ type: 'correct' | 'wrong'; message: string } | null>(null);
  const [finished, setFinished] = useState(false);

  const timeoutRef = useRef<number | null>(null);
  const current = questions[qIndex];

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  useEffect(() => {
    const ratio = questions.length > 0 ? qIndex / questions.length : 0;
    gameMusic.updateConfig('meteor-blast', grade, 1 + ratio * 0.16);
  }, [qIndex, questions.length, grade]);

  // Smooth meteor descent timer; pauses cleanly on hit or finish
  useEffect(() => {
    if (!current || roundWinner !== null || finished) return;
    const diffStep = difficulty === 'easy' ? 0.36 : difficulty === 'medium' ? 0.56 : 0.78;
    const gradeBoost = grade * 0.025;
    const teamEase = teamCount > 1 ? 0.85 : 1;
    const stepPerTick = (diffStep + gradeBoost) * teamEase;

    const timer = window.setInterval(() => {
      setFallPct((prev) => {
        const next = prev + stepPerTick;
        if (next >= 78) {
          return 78;
        }
        return next;
      });
    }, 120);

    return () => window.clearInterval(timer);
  }, [current, roundWinner, finished, difficulty, grade, teamCount, qIndex]);

  // Handle meteor hitting the planet shield
  useEffect(() => {
    if (fallPct < 78 || !current || roundWinner !== null || finished) return;
    playWrong(soundEnabled);
    setRoundWinner(-1);
    setTotalMistakes((m) => m + 1);
    const nextShield = Math.max(0, shield - 1);
    setShield(nextShield);
    setFeedback({
      type: 'wrong',
      message: `${t.games.meteorBlast.shieldHit} ${getLocalizedText(current.explanation, lang)}`,
    });

    timeoutRef.current = window.setTimeout(() => {
      if (nextShield <= 0 || qIndex + 1 >= questions.length) {
        const stars = nextShield >= 4 ? 3 : nextShield >= 2 ? 2 : 1;
        setFinished(true);
        onComplete(stars);
      } else {
        setQIndex((i) => i + 1);
        setFallPct(6);
        setMistakesOnCurrent(0);
        setRoundWinner(null);
        setBlastedOptIdx(null);
        setFeedback(null);
      }
    }, 950);
  }, [fallPct, current, roundWinner, finished, shield, qIndex, questions.length, soundEnabled, t, lang, onComplete]);

  const restart = () => {
    if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    setSeed((s) => s + 1);
    setQIndex(0);
    setScore(0);
    setShield(5);
    setFallPct(6);
    setMistakesOnCurrent(0);
    setTotalMistakes(0);
    setRoundWinner(null);
    setBlastedOptIdx(null);
    setBlockedTeams(Array.from({ length: teamCount }, () => false));
    setFeedback(null);
    setFinished(false);
    teamSession?.resetScores();
  };

  const handleDifficultyChange = (d: Difficulty) => {
    setDifficulty(d);
    restart();
  };

  const getMeteorX = (idx: number, total: number): number => {
    if (total <= 1) return 50;
    const min = 18;
    const max = 82;
    return min + ((max - min) * idx) / (total - 1);
  };

  const advanceAfterHit = (nextShield: number) => {
    timeoutRef.current = window.setTimeout(() => {
      if (qIndex + 1 >= questions.length) {
        const stars =
          teamCount > 1
            ? 3
            : totalMistakes <= 1 && nextShield >= 4
            ? 3
            : totalMistakes <= 4
            ? 2
            : 1;
        setFinished(true);
        onComplete(stars);
      } else {
        setQIndex((i) => i + 1);
        setFallPct(6);
        setMistakesOnCurrent(0);
        setRoundWinner(null);
        setBlastedOptIdx(null);
        setBlockedTeams(Array.from({ length: teamCount }, () => false));
        setFeedback(null);
      }
    }, 850);
  };

  const handleSoloBlast = (optIdx: number) => {
    if (!current || roundWinner !== null || finished) return;
    if (optIdx === current.correctIndex) {
      playCorrect(soundEnabled);
      const earned = mistakesOnCurrent === 0 ? 10 : 5;
      setScore((s) => s + earned);
      setRoundWinner(0);
      setBlastedOptIdx(optIdx);
      setLaserColor('#38BDF8');
      setLaserOriginX(getMeteorX(optIdx, current.options.length));
      const praise = t.games.correctPraise[qIndex % t.games.correctPraise.length];
      setFeedback({
        type: 'correct',
        message: `${praise} ${t.games.meteorBlast.blastHit} ${getLocalizedText(current.explanation, lang)}`,
      });
      advanceAfterHit(shield);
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

  const handleTeamBlast = (teamIdx: number, optIdx: number) => {
    if (!current || roundWinner !== null || finished || blockedTeams[teamIdx] || !teamSession) return;
    const team = teamSession.teams[teamIdx];
    if (!team) return;

    if (optIdx === current.correctIndex) {
      playCorrect(soundEnabled);
      setRoundWinner(teamIdx);
      setBlastedOptIdx(optIdx);
      setLaserColor(team.color);
      const originPct = ((teamIdx + 0.5) / teamCount) * 84 + 8;
      setLaserOriginX(originPct);
      teamSession.awardPointsToTeam(teamIdx, 10);
      const praise = t.games.correctPraise[qIndex % t.games.correctPraise.length];
      setFeedback({
        type: 'correct',
        message: `${team.name}: ${praise} ${t.games.meteorBlast.blastHit}`,
      });
      advanceAfterHit(shield);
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

  const starsEarned =
    teamCount > 1 ? 3 : totalMistakes <= 1 && shield >= 4 ? 3 : totalMistakes <= 4 ? 2 : 1;

  const teamGridCols =
    teamCount === 2
      ? 'grid-cols-1 sm:grid-cols-2'
      : teamCount === 3
      ? 'grid-cols-1 sm:grid-cols-3'
      : teamCount === 4
      ? 'grid-cols-2 lg:grid-cols-4'
      : 'grid-cols-2 md:grid-cols-3 lg:grid-cols-5';

  const targetX =
    blastedOptIdx !== null && current
      ? getMeteorX(blastedOptIdx, current.options.length)
      : 50;

  return (
    <GameShell
      title={getLocalizedText(game.title, lang)}
      instruction={getLocalizedText(game.instruction, lang)}
      grade={grade}
      difficulty={difficulty}
      onDifficultyChange={handleDifficultyChange}
      score={displayScore}
      progressLabel={`${t.games.meteorBlast.waveLabel} ${Math.min(qIndex + 1, questions.length)}/${questions.length}`}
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
            {/* Top Target & Shield Banner */}
            <div
              className="shrink-0 rounded-2xl border-2 px-3 sm:px-4 py-2 flex flex-wrap items-center justify-between gap-2"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--border)',
                boxShadow: 'var(--notebook-shadow)',
              }}
            >
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-extrabold text-rose-500">
                  <Shield className="w-4 h-4" />
                  <span>{t.games.meteorBlast.shieldLabel}:</span>
                </span>
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <span
                      key={idx}
                      className={`h-3 w-5 rounded-full transition-all ${
                        idx < shield ? 'bg-emerald-400 shadow-sm' : 'bg-slate-300/40'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="flex-1 min-w-[200px] text-center">
                <span className="font-heading font-extrabold text-lg sm:text-2xl md:text-3xl tracking-tight">
                  {getLocalizedText(current.prompt, lang)}
                </span>
              </div>

              <span className="text-xs font-bold opacity-80 hidden sm:inline-flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                {teamCount > 1 ? t.games.teamSetup.firstWinsHint : t.games.meteorBlast.fireHint}
              </span>
            </div>

            {/* Falling Meteor Sky */}
            <div
              className="shrink-0 relative rounded-2xl border-2 overflow-hidden select-none"
              style={{
                height: teamCount > 1 ? 'clamp(135px, 21dvh, 210px)' : 'clamp(210px, 34dvh, 300px)',
                background: 'linear-gradient(180deg, #0B102E 0%, #1B2256 68%, #2B1F54 100%)',
                borderColor: 'var(--border)',
              }}
            >
              {/* Decorative Stars */}
              {STAR_POSITIONS.map((star, idx) => (
                <span
                  key={idx}
                  className="absolute rounded-full bg-white/75 animate-pulse"
                  style={{
                    left: star.left,
                    top: star.top,
                    width: star.size,
                    height: star.size,
                  }}
                  aria-hidden="true"
                />
              ))}

              {/* Animated Laser Beam */}
              {blastedOptIdx !== null && (
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="absolute inset-0 w-full h-full pointer-events-none z-20"
                  aria-hidden="true"
                >
                  <line
                    x1={laserOriginX}
                    y1={98}
                    x2={targetX}
                    y2={Math.min(82, fallPct + 6)}
                    stroke={laserColor}
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                  <circle
                    cx={targetX}
                    cy={Math.min(82, fallPct + 6)}
                    r="6"
                    fill="#FDE047"
                    opacity="0.85"
                  />
                </svg>
              )}

              {/* Falling Meteors */}
              {current.options.map((opt, idx) => {
                const xPct = getMeteorX(idx, current.options.length);
                const isHit = blastedOptIdx === idx;
                const stagger = (idx % 2) * 3.5;
                const topPct = Math.min(78, fallPct + stagger);
                return (
                  <motion.button
                    key={`meteor-${current.id}-${idx}`}
                    type="button"
                    disabled={teamCount > 1 || roundWinner !== null}
                    onClick={() => {
                      if (teamCount <= 1) handleSoloBlast(idx);
                    }}
                    animate={{
                      scale: isHit ? [1, 1.35, 0] : 1,
                      opacity: isHit ? [1, 1, 0] : 1,
                    }}
                    transition={{ duration: 0.35 }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center focus:outline-none ${
                      teamCount <= 1 ? 'cursor-pointer hover:scale-105' : 'cursor-default'
                    }`}
                    style={{
                      left: `${xPct}%`,
                      top: `${topPct}%`,
                    }}
                  >
                    <div className="relative flex items-center justify-center px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-full border-3 border-amber-300/90 shadow-lg bg-gradient-to-br from-slate-700 via-slate-800 to-slate-950">
                      <span
                        className="absolute -top-2 -left-1 w-3.5 h-3.5 rounded-full bg-amber-400/70 blur-[2px]"
                        aria-hidden="true"
                      />
                      <span className="font-heading font-extrabold text-white text-sm sm:text-lg whitespace-nowrap">
                        {getLocalizedText(opt, lang)}
                      </span>
                    </div>
                  </motion.button>
                );
              })}

              {/* Planet Shield Horizon */}
              <div
                className="absolute bottom-0 inset-x-0 h-5 flex items-center justify-center"
                style={{
                  background:
                    shield >= 3
                      ? 'linear-gradient(90deg, #0EA5E9, #22D3EE, #0EA5E9)'
                      : 'linear-gradient(90deg, #F97316, #EF4444, #F97316)',
                  opacity: 0.72,
                }}
              >
                <span className="text-[11px] font-extrabold text-white tracking-wider uppercase flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  {t.games.meteorBlast.shieldLabel}
                </span>
              </div>
            </div>

            {/* Solo Bottom Cannons */}
            {teamCount <= 1 && (
              <div
                className={`grid gap-2.5 ${
                  current.options.length <= 3 ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-2 sm:grid-cols-4'
                }`}
              >
                {current.options.map((opt, idx) => {
                  const isHit = blastedOptIdx === idx;
                  return (
                    <button
                      key={`cannon-${current.id}-${idx}`}
                      type="button"
                      disabled={roundWinner !== null}
                      onClick={() => handleSoloBlast(idx)}
                      className={`btn-tactile rounded-2xl border-2 border-b-4 px-4 py-2.5 font-heading font-extrabold flex items-center justify-center gap-2 ${
                        whiteboard || grade === 0 ? 'min-h-[60px] text-xl' : 'min-h-[52px] text-lg'
                      }`}
                      style={{
                        backgroundColor: isHit ? 'var(--success-bg)' : 'var(--surface)',
                        borderColor: isHit ? 'var(--success)' : 'var(--primary)',
                        color: isHit ? 'var(--success)' : 'var(--text)',
                      }}
                    >
                      <Crosshair className="w-4 h-4 opacity-70" />
                      <span>{getLocalizedText(opt, lang)}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Simultaneous Multi-Team Laser Turret Pads */}
            {teamCount > 1 && teamSession && (
              <div className={`shrink-0 grid gap-2 ${teamGridCols}`}>
                {teamSession.teams.map((team, tIdx) => {
                  const isWinner = roundWinner === tIdx;
                  const isBlocked = blockedTeams[tIdx];
                  return (
                    <div
                      key={team.id}
                      className="flex flex-col gap-1 rounded-2xl border-3 p-1.5 sm:p-2 transition-all"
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

                      <div className={`grid gap-1 ${teamCount <= 3 ? 'grid-cols-2' : 'grid-cols-1'}`}>
                        {current.options.map((opt, oIdx) => (
                          <button
                            key={`mb-team-${tIdx}-${current.id}-${oIdx}`}
                            type="button"
                            disabled={roundWinner !== null || isBlocked}
                            onPointerDown={(e) => {
                              e.preventDefault();
                              handleTeamBlast(tIdx, oIdx);
                            }}
                            onClick={(e) => {
                              if (e.detail === 0) handleTeamBlast(tIdx, oIdx);
                            }}
                            className={`btn-tactile touch-manipulation rounded-xl border-2 border-b-4 px-2 py-1 font-heading font-extrabold disabled:opacity-45 ${
                              whiteboard
                                ? teamCount >= 4
                                  ? 'text-sm min-h-[42px]'
                                  : 'text-base min-h-[46px]'
                                : teamCount >= 4
                                ? 'text-xs sm:text-sm min-h-[38px]'
                                : 'text-sm sm:text-base min-h-[42px]'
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
