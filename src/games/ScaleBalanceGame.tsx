import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Scale, Trophy } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useTeamSession } from '../context/TeamSessionContext';
import { getLocalizedText } from '../i18n';
import { Difficulty, GameConfig, GradeLevel } from '../types/curriculum';
import { generateBalancePuzzles } from '../utils/mathGenerator';
import { gameMusic } from '../utils/music';
import { shuffleArray } from '../utils/shuffle';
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

export const ScaleBalanceGame: React.FC<Props> = ({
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

  const puzzles = useMemo(() => {
    const raw =
      game.balancePuzzles && game.balancePuzzles.length > 0 && !game.dynamicMathMode
        ? game.balancePuzzles
        : generateBalancePuzzles(grade, difficulty, Math.max(7, teamCount * 2));
    const maxOpts = grade === 0 || teamCount >= 4 ? 3 : 4;
    return shuffleArray(raw).map((p) => {
      if (p.options.length > maxOpts) {
        const others = p.options.filter((v) => v !== p.correctValue).slice(0, maxOpts - 1);
        return {
          ...p,
          options: shuffleArray([p.correctValue, ...others]),
        };
      }
      return p;
    });
  }, [game.balancePuzzles, game.dynamicMathMode, grade, difficulty, seed, teamCount]);

  const [pIndex, setPIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [previewVal, setPreviewVal] = useState<number | null>(null);
  const [tiltDeg, setTiltDeg] = useState<number>(-9);
  const [mistakesOnCurrent, setMistakesOnCurrent] = useState(0);
  const [totalMistakes, setTotalMistakes] = useState(0);
  const [roundWinner, setRoundWinner] = useState<number | null>(null);
  const [blockedTeams, setBlockedTeams] = useState<boolean[]>(() =>
    Array.from({ length: teamCount }, () => false)
  );
  const [feedback, setFeedback] = useState<{ type: 'correct' | 'wrong'; message: string } | null>(null);
  const [finished, setFinished] = useState(false);

  const timeoutRef = useRef<number | null>(null);
  const current = puzzles[pIndex];

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  useEffect(() => {
    const ratio = puzzles.length > 0 ? pIndex / puzzles.length : 0;
    gameMusic.updateConfig('scale-balance', grade, 1 + ratio * 0.14);
  }, [pIndex, puzzles.length, grade]);

  const restart = () => {
    if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    setSeed((s) => s + 1);
    setPIndex(0);
    setScore(0);
    setPreviewVal(null);
    setTiltDeg(-9);
    setMistakesOnCurrent(0);
    setTotalMistakes(0);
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

  const evaluateTilt = (val: number) => {
    if (!current) return -9;
    const rightVal = current.coeff * val + current.offset;
    const diff = rightVal - current.leftTotal;
    if (diff === 0) return 0;
    const sign = diff > 0 ? 1 : -1;
    return sign * Math.max(5, Math.min(13, Math.abs(diff) * 1.4));
  };

  const advanceRound = () => {
    timeoutRef.current = window.setTimeout(() => {
      if (pIndex + 1 >= puzzles.length) {
        const stars = teamCount > 1 ? 3 : totalMistakes <= 1 ? 3 : totalMistakes <= 3 ? 2 : 1;
        setFinished(true);
        onComplete(stars);
      } else {
        setPIndex((i) => i + 1);
        setPreviewVal(null);
        setTiltDeg(-9);
        setMistakesOnCurrent(0);
        setRoundWinner(null);
        setBlockedTeams(Array.from({ length: teamCount }, () => false));
        setFeedback(null);
      }
    }, 950);
  };

  const handleSoloPick = (val: number) => {
    if (!current || roundWinner !== null || finished) return;
    setPreviewVal(val);
    const nextTilt = evaluateTilt(val);
    setTiltDeg(nextTilt);

    if (val === current.correctValue) {
      playCorrect(soundEnabled);
      const earned = mistakesOnCurrent === 0 ? 10 : 5;
      setScore((s) => s + earned);
      setRoundWinner(0);
      const praise = t.games.correctPraise[pIndex % t.games.correctPraise.length];
      setFeedback({
        type: 'correct',
        message: `${praise} ${getLocalizedText(current.explanation, lang)}`,
      });
      advanceRound();
    } else {
      playWrong(soundEnabled);
      setMistakesOnCurrent((m) => m + 1);
      setTotalMistakes((m) => m + 1);
      const tiltHint = nextTilt < 0 ? t.games.scaleBalance.tipLeft : t.games.scaleBalance.tipRight;
      setFeedback({
        type: 'wrong',
        message: `${tiltHint} — ${t.games.gentleTryAgain}`,
      });
    }
  };

  const handleTeamPick = (teamIdx: number, val: number) => {
    if (!current || roundWinner !== null || finished || blockedTeams[teamIdx] || !teamSession) return;
    const team = teamSession.teams[teamIdx];
    if (!team) return;

    setPreviewVal(val);
    const nextTilt = evaluateTilt(val);
    setTiltDeg(nextTilt);

    if (val === current.correctValue) {
      playCorrect(soundEnabled);
      setRoundWinner(teamIdx);
      teamSession.awardPointsToTeam(teamIdx, 10);
      const praise = t.games.correctPraise[pIndex % t.games.correctPraise.length];
      setFeedback({
        type: 'correct',
        message: `${team.name}: ${praise} ${getLocalizedText(
          current.explanation,
          lang
        )}`,
      });
      advanceRound();
    } else {
      playWrong(soundEnabled);
      setBlockedTeams((prev) => prev.map((b, i) => (i === teamIdx ? true : b)));
      const tiltHint = nextTilt < 0 ? t.games.scaleBalance.tipLeft : t.games.scaleBalance.tipRight;
      setFeedback({
        type: 'wrong',
        message: `${team.name}: ${tiltHint}`,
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

  const starsEarned = teamCount > 1 ? 3 : totalMistakes <= 1 ? 3 : totalMistakes <= 3 ? 2 : 1;

  const teamGridCols =
    teamCount === 2
      ? 'grid-cols-1 sm:grid-cols-2'
      : teamCount === 3
      ? 'grid-cols-1 sm:grid-cols-3'
      : teamCount === 4
      ? 'grid-cols-2 lg:grid-cols-4'
      : 'grid-cols-2 md:grid-cols-3 lg:grid-cols-5';

  const rightPanText = current
    ? current.rightTemplate.replace('{?}', previewVal !== null ? String(previewVal) : '?')
    : '?';

  const isBalanced = roundWinner !== null && tiltDeg === 0;
  const statusBadge =
    isBalanced
      ? t.games.scaleBalance.balanced
      : tiltDeg < 0
      ? t.games.scaleBalance.tipLeft
      : t.games.scaleBalance.tipRight;

  return (
    <GameShell
      title={getLocalizedText(game.title, lang)}
      instruction={getLocalizedText(game.instruction, lang)}
      grade={grade}
      difficulty={difficulty}
      onDifficultyChange={handleDifficultyChange}
      score={displayScore}
      progressLabel={`${Math.min(pIndex + 1, puzzles.length)}/${puzzles.length}`}
      hintText={getLocalizedText(current?.hint ?? game.instruction, lang)}
      onRestart={restart}
      onExit={onExit}
      feedback={feedback}
      finished={finished}
    >
      {finished ? (
        <GameFinishModal
          stars={starsEarned}
          score={displayScore}
          maxScore={puzzles.length * 10}
          hasNextGame={hasNextGame}
          onRetry={restart}
          onNextGame={onNextGame}
          onExit={onExit}
          hideMascot={grade >= 7}
        />
      ) : (
        current && (
          <div className="flex flex-col gap-2.5 max-w-[1380px] w-full mx-auto">
            {/* Mechanical Balance Beam Visual */}
            <div
              className="rounded-2xl border-2 px-4 py-3 flex flex-col items-center"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: isBalanced ? 'var(--success)' : 'var(--border)',
                boxShadow: 'var(--notebook-shadow)',
              }}
            >
              <div className="w-full flex items-center justify-between gap-2 mb-1">
                <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold" style={{ color: 'var(--primary)' }}>
                  <Scale className="w-4 h-4" />
                  <span>{t.games.scaleBalance.pickWeight}</span>
                </span>
                <span
                  className="rounded-xl px-2.5 py-0.5 text-xs sm:text-sm font-extrabold"
                  style={{
                    backgroundColor: isBalanced ? 'var(--success-bg)' : 'var(--surface-alt)',
                    color: isBalanced ? 'var(--success)' : 'var(--text)',
                  }}
                >
                  {statusBadge}
                </span>
              </div>

              <svg
                viewBox="0 0 540 205"
                className={`w-full ${teamCount > 1 ? 'max-w-[480px] max-h-[160px]' : 'max-w-[560px] max-h-[210px]'} h-auto`}
                aria-label="Scale balance beam"
              >
                {/* Base Pedestal */}
                <path d="M210 194 L330 194 L310 176 L230 176 Z" fill="#475569" />
                <rect x="261" y="54" width="18" height="124" rx="8" fill="#64748B" />
                <circle cx="270" cy="54" r="14" fill="#FFB020" stroke="#B45309" strokeWidth="3" />

                {/* Rotating Beam & Hanging Pans */}
                <motion.g
                  animate={{ rotate: tiltDeg }}
                  transition={{ type: 'spring', stiffness: 150, damping: 14 }}
                  style={{ originX: '270px', originY: '54px' }}
                >
                  {/* Main Beam */}
                  <rect x="75" y="47" width="390" height="13" rx="6.5" fill={isBalanced ? '#10B981' : '#4F5DFF'} />
                  <circle cx="96" cy="53.5" r="7" fill="#FDE047" />
                  <circle cx="444" cy="53.5" r="7" fill="#FDE047" />

                  {/* Left Hanger + Pan */}
                  <line x1="96" y1="60" x2="54" y2="118" stroke="#94A3B8" strokeWidth="3" />
                  <line x1="96" y1="60" x2="138" y2="118" stroke="#94A3B8" strokeWidth="3" />
                  <rect
                    x="26"
                    y="116"
                    width="140"
                    height="46"
                    rx="14"
                    fill="#EFF6FF"
                    stroke="#3B82F6"
                    strokeWidth="3.5"
                  />
                  <text
                    x="96"
                    y="145"
                    textAnchor="middle"
                    fill="#1E293B"
                    fontSize="20"
                    fontWeight="800"
                    fontFamily="Rubik, sans-serif"
                  >
                    {current.leftExpr}
                  </text>

                  {/* Right Hanger + Pan */}
                  <line x1="444" y1="60" x2="402" y2="118" stroke="#94A3B8" strokeWidth="3" />
                  <line x1="444" y1="60" x2="486" y2="118" stroke="#94A3B8" strokeWidth="3" />
                  <rect
                    x="374"
                    y="116"
                    width="140"
                    height="46"
                    rx="14"
                    fill={isBalanced ? '#DCFCE7' : '#FEF3C7'}
                    stroke={isBalanced ? '#16A34A' : '#F59E0B'}
                    strokeWidth="3.5"
                  />
                  <text
                    x="444"
                    y="145"
                    textAnchor="middle"
                    fill="#1E293B"
                    fontSize="20"
                    fontWeight="800"
                    fontFamily="Rubik, sans-serif"
                  >
                    {rightPanText}
                  </text>
                </motion.g>

                {/* Center Equals Indicator */}
                <text
                  x="270"
                  y="144"
                  textAnchor="middle"
                  fill={isBalanced ? '#16A34A' : '#94A3B8'}
                  fontSize="28"
                  fontWeight="900"
                >
                  {isBalanced ? '=' : '≠'}
                </text>
              </svg>
            </div>

            {/* Solo Weight Choices */}
            {teamCount <= 1 && (
              <div
                className={`grid gap-3 ${
                  current.options.length <= 3 ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-2 sm:grid-cols-4'
                }`}
              >
                {current.options.map((val, idx) => {
                  const isCorrectPicked = roundWinner !== null && val === current.correctValue;
                  const isSelected = previewVal === val;
                  return (
                    <button
                      key={`scale-opt-${current.id}-${idx}`}
                      type="button"
                      disabled={roundWinner !== null}
                      onClick={() => handleSoloPick(val)}
                      className={`btn-tactile rounded-2xl border-2 border-b-4 px-5 py-3 font-heading font-extrabold flex items-center justify-center gap-2 ${
                        whiteboard || grade === 0 ? 'min-h-[64px] text-2xl' : 'min-h-[56px] text-xl'
                      }`}
                      style={{
                        backgroundColor: isCorrectPicked
                          ? 'var(--success-bg)'
                          : isSelected
                          ? 'var(--accent)'
                          : 'var(--surface)',
                        borderColor: isCorrectPicked ? 'var(--success)' : 'var(--border)',
                        color: isCorrectPicked
                          ? 'var(--success)'
                          : isSelected
                          ? 'var(--accent-fg)'
                          : 'var(--text)',
                      }}
                    >
                      <Scale className="w-4 h-4 opacity-60" />
                      <span>{val}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Simultaneous Multi-Team Weight Pads */}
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
                        {current.options.map((val, oIdx) => {
                          const isCorrect = val === current.correctValue;
                          return (
                            <button
                              key={`scale-tm-${tIdx}-${current.id}-${oIdx}`}
                              type="button"
                              disabled={roundWinner !== null || isBlocked}
                              onPointerDown={(e) => {
                                e.preventDefault();
                                handleTeamPick(tIdx, val);
                              }}
                              onClick={(e) => {
                                if (e.detail === 0) handleTeamPick(tIdx, val);
                              }}
                              className={`btn-tactile touch-manipulation rounded-xl border-2 border-b-4 px-2 py-1.5 font-heading font-extrabold disabled:opacity-45 ${
                                whiteboard
                                  ? teamCount >= 4
                                    ? 'text-sm sm:text-base min-h-[48px]'
                                    : 'text-base sm:text-lg min-h-[54px]'
                                  : teamCount >= 4
                                  ? 'text-xs sm:text-sm min-h-[42px]'
                                  : 'text-sm sm:text-base min-h-[48px]'
                              }`}
                              style={{
                                backgroundColor:
                                  isWinner && isCorrect ? 'var(--success-bg)' : 'var(--surface-alt)',
                                borderColor:
                                  isWinner && isCorrect ? 'var(--success)' : team.color,
                                color: isWinner && isCorrect ? 'var(--success)' : 'var(--text)',
                              }}
                            >
                              {val}
                            </button>
                          );
                        })}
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
