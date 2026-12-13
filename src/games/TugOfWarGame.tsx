import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Trophy, Users, User } from 'lucide-react';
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

/**
 * Illustrated schoolkid puller SVG facing right (mirror with scale(-1, 1) for right side)
 */
const CartoonPullerSvg: React.FC<{
  jerseyColor: string;
  hairColor: string;
  skinColor: string;
  numberLabel: string;
  leaning?: boolean;
}> = ({ jerseyColor, hairColor, skinColor, numberLabel, leaning = true }) => (
  <g transform={leaning ? 'rotate(-9 24 44)' : undefined}>
    {/* Ground shadow */}
    <ellipse cx="22" cy="70" rx="16" ry="3.5" fill="#1E293B" fillOpacity="0.18" />
    {/* Sneakers & legs planted firmly */}
    <path d="M18 48 L7 67" stroke="#1E293B" strokeWidth="5.5" strokeLinecap="round" />
    <path d="M27 48 L25 67" stroke="#1E293B" strokeWidth="5.5" strokeLinecap="round" />
    <ellipse cx="6" cy="68" rx="6" ry="3.2" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.8" />
    <ellipse cx="26" cy="68" rx="6" ry="3.2" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.8" />

    {/* Back arm pulling */}
    <path d="M16 32 Q12 40 24 38" fill="none" stroke={skinColor} strokeWidth="5" strokeLinecap="round" />

    {/* Team Jersey */}
    <path
      d="M11 26 C11 22 33 22 33 26 L31 50 H13 Z"
      fill={jerseyColor}
      stroke="#1C2350"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <text x="22" y="42" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="900">
      {numberLabel}
    </text>

    {/* Head, Hair & Expressive Face */}
    <circle cx="23" cy="14" r="10.5" fill={skinColor} stroke="#1C2350" strokeWidth="2" />
    <path
      d="M12.5 13 C13 4 32 3 33.5 12 C28 9 18 9 12.5 13 Z"
      fill={hairColor}
      stroke="#1C2350"
      strokeWidth="1.6"
    />
    {/* Eyes & determined grin */}
    <circle cx="26.5" cy="13.5" r="1.4" fill="#1E293B" />
    <path d="M24 18 Q27 20 30 18" fill="none" stroke="#1E293B" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="28" cy="16" r="1.8" fill="#FB7185" fillOpacity="0.45" />

    {/* Front arm reaching forward to grip rope */}
    <path d="M28 31 Q40 34 49 36" fill="none" stroke={skinColor} strokeWidth="5" strokeLinecap="round" />
    <circle cx="50" cy="36" r="3.6" fill={skinColor} stroke="#1C2350" strokeWidth="1.5" />
  </g>
);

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
        message: `${tappingTeam.emoji} ${tappingTeam.name}: ${t.games.correctPraise[0]} ${getLocalizedText(current.explanation, lang)}`,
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
        message: `${tappingTeam.emoji} ${tappingTeam.name}: ${t.games.tryAgain}`,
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

              {/* Expressive Illustrated Tug-of-War Lawn Stage */}
              <div
                className="relative rounded-2xl overflow-hidden border"
                style={{
                  backgroundColor: 'var(--surface-alt)',
                  borderColor: 'var(--border)',
                }}
              >
                <svg viewBox="0 0 640 118" className="w-full h-20 sm:h-24 block" aria-hidden="true">
                  <defs>
                    <linearGradient id="tugSky" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#DBEAFE" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#EFF6FF" stopOpacity="0.1" />
                    </linearGradient>
                    <linearGradient id="tugGrass" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#4ADE80" />
                      <stop offset="100%" stopColor="#16A34A" />
                    </linearGradient>
                  </defs>

                  <rect x="0" y="0" width="640" height="88" fill="url(#tugSky)" />
                  <rect x="0" y="86" width="640" height="32" fill="url(#tugGrass)" />

                  {/* Grass tufts & stadium chalk line */}
                  <path d="M50 88 L56 80 L61 88 M190 88 L195 81 L201 88 M430 88 L435 81 L441 88 M580 88 L586 80 L591 88" fill="#22C55E" />
                  <line x1="320" y1="12" x2="320" y2="112" stroke="#FFFFFF" strokeWidth="3.5" strokeDasharray="7 5" />

                  {/* Goal flags on left & right */}
                  <g transform="translate(26, 22)">
                    <line x1="0" y1="0" x2="0" y2="66" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
                    <path d="M2 2 L28 9 L2 18 Z" fill={leftTeam.color} />
                  </g>
                  <g transform="translate(614, 22)">
                    <line x1="0" y1="0" x2="0" y2="66" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
                    <path d="M-2 2 L-28 9 L-2 18 Z" fill={rightTeam.color} />
                  </g>

                  <motion.g
                    animate={{ x: ropeOffset * 0.9 }}
                    transition={{ type: 'spring', stiffness: 150, damping: 16 }}
                  >
                    {/* Braided hemp rope */}
                    <line x1="92" y1="54" x2="548" y2="54" stroke="#9A5B25" strokeWidth="9" strokeLinecap="round" />
                    <line x1="92" y1="54" x2="548" y2="54" stroke="#E6A15C" strokeWidth="5" strokeLinecap="round" />
                    <line x1="92" y1="54" x2="548" y2="54" stroke="#78350F" strokeWidth="3" strokeDasharray="6 9" />

                    {/* Center marker flag on rope */}
                    <rect x="313" y="42" width="14" height="22" rx="4" fill="#EF4444" stroke="#FFFFFF" strokeWidth="1.5" />
                    <polygon points="320,64 311,83 320,76 329,83" fill="#EF4444" />

                    {/* Left Team Pair of Expressive Kids */}
                    <g transform="translate(56, 18)">
                      <CartoonPullerSvg
                        jerseyColor={leftTeam.color}
                        hairColor="#3B2F2F"
                        skinColor="#FDE68A"
                        numberLabel="1"
                      />
                    </g>
                    <g transform="translate(106, 18)">
                      <CartoonPullerSvg
                        jerseyColor={leftTeam.color}
                        hairColor="#78350F"
                        skinColor="#FED7AA"
                        numberLabel="2"
                      />
                    </g>

                    {/* Right Team Pair of Expressive Kids (mirrored facing left) */}
                    <g transform="translate(584, 18) scale(-1, 1)">
                      <CartoonPullerSvg
                        jerseyColor={rightTeam.color}
                        hairColor="#1E293B"
                        skinColor="#FED7AA"
                        numberLabel="1"
                      />
                    </g>
                    <g transform="translate(534, 18) scale(-1, 1)">
                      <CartoonPullerSvg
                        jerseyColor={rightTeam.color}
                        hairColor="#92400E"
                        skinColor="#FDE68A"
                        numberLabel="2"
                      />
                    </g>
                  </motion.g>
                </svg>

                <div className="flex items-center justify-between px-3 py-1 text-xs font-extrabold">
                  <span style={{ color: leftTeam.color }}>
                    {mode === 'teams' ? `${leftTeam.emoji} ${leftTeam.name}` : t.games.tugOfWar.pullLeft}
                  </span>
                  <span style={{ color: rightTeam.color }}>
                    {mode === 'teams'
                      ? activeTeams.length > 2
                        ? activeTeams
                            .slice(1)
                            .map((tm) => `${tm.emoji} ${tm.name}`)
                            .join(' · ')
                        : `${rightTeam.emoji} ${rightTeam.name}`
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
