import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, RotateCcw, Sparkles } from 'lucide-react';
import { MEDIA_ASSETS } from '../assets/media';
import { useApp } from '../context/AppContext';
import { useTeamSession } from '../context/TeamSessionContext';
import { getLocalizedText } from '../i18n';
import {
  Difficulty,
  GameConfig,
  GradeLevel,
  PlanetOrderPuzzle,
  PlanetOrderSlot,
} from '../types/curriculum';
import { gameMusic } from '../utils/music';
import { shuffleArray } from '../utils/shuffle';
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

const CelestialBodySvg: React.FC<{ visualId: PlanetOrderSlot['visualId']; size?: number }> = ({
  visualId,
  size = 56,
}) => {
  const gradId = `body-${visualId}`;
  switch (visualId) {
    case 'sun':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
          <defs>
            <radialGradient id={gradId} cx="38%" cy="34%" r="64%">
              <stop offset="0%" stopColor="#FFF7C2" />
              <stop offset="45%" stopColor="#FDB813" />
              <stop offset="100%" stopColor="#D9531E" />
            </radialGradient>
          </defs>
          <circle cx="32" cy="32" r="27" fill="#F59E0B" opacity="0.22" />
          <circle cx="32" cy="32" r="22" fill={`url(#${gradId})`} />
        </svg>
      );
    case 'mercury':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
          <defs>
            <radialGradient id={gradId} cx="35%" cy="32%" r="65%">
              <stop offset="0%" stopColor="#D4CFC9" />
              <stop offset="55%" stopColor="#8F8B84" />
              <stop offset="100%" stopColor="#46433F" />
            </radialGradient>
          </defs>
          <circle cx="32" cy="32" r="20" fill={`url(#${gradId})`} />
          <circle cx="24" cy="26" r="3.4" fill="#595651" opacity="0.55" />
          <circle cx="38" cy="37" r="4.2" fill="#4D4A45" opacity="0.5" />
          <circle cx="37" cy="23" r="2.2" fill="#595651" opacity="0.5" />
        </svg>
      );
    case 'venus':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
          <defs>
            <radialGradient id={gradId} cx="34%" cy="32%" r="66%">
              <stop offset="0%" stopColor="#FDE2B4" />
              <stop offset="52%" stopColor="#D99B52" />
              <stop offset="100%" stopColor="#7A491D" />
            </radialGradient>
          </defs>
          <circle cx="32" cy="32" r="21" fill={`url(#${gradId})`} />
          <path d="M14 26 Q32 22 49 27" stroke="#F8D29D" strokeWidth="2.4" fill="none" opacity="0.45" />
          <path d="M15 36 Q32 40 48 35" stroke="#B67633" strokeWidth="2.5" fill="none" opacity="0.45" />
        </svg>
      );
    case 'earth':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
          <defs>
            <radialGradient id={gradId} cx="35%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="55%" stopColor="#1D4ED8" />
              <stop offset="100%" stopColor="#0F172A" />
            </radialGradient>
          </defs>
          <circle cx="32" cy="32" r="21" fill={`url(#${gradId})`} />
          <path d="M22 19 C28 21 30 27 25 32 C21 35 19 30 22 19 Z" fill="#34D399" opacity="0.88" />
          <path d="M35 23 C43 22 48 29 44 37 C39 42 35 35 35 23 Z" fill="#22C55E" opacity="0.85" />
          <path d="M18 39 Q31 44 45 38" stroke="#FFFFFF" strokeWidth="2.2" fill="none" opacity="0.5" />
        </svg>
      );
    case 'mars':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
          <defs>
            <radialGradient id={gradId} cx="34%" cy="32%" r="65%">
              <stop offset="0%" stopColor="#F59E6C" />
              <stop offset="55%" stopColor="#C2410C" />
              <stop offset="100%" stopColor="#581C0C" />
            </radialGradient>
          </defs>
          <circle cx="32" cy="32" r="20" fill={`url(#${gradId})`} />
          <ellipse cx="32" cy="14" rx="7" ry="2.2" fill="#F8FAFC" opacity="0.72" />
          <circle cx="25" cy="34" r="4" fill="#7C2D12" opacity="0.45" />
          <circle cx="39" cy="27" r="3" fill="#9A3412" opacity="0.5" />
        </svg>
      );
    case 'jupiter':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
          <defs>
            <radialGradient id={gradId} cx="34%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#F3DFC1" />
              <stop offset="55%" stopColor="#C78C56" />
              <stop offset="100%" stopColor="#5C3A21" />
            </radialGradient>
            <clipPath id="jup-clip">
              <circle cx="32" cy="32" r="23" />
            </clipPath>
          </defs>
          <circle cx="32" cy="32" r="23" fill={`url(#${gradId})`} />
          <g clipPath="url(#jup-clip)">
            <rect x="8" y="18" width="48" height="4.5" fill="#9A5B32" opacity="0.6" />
            <rect x="8" y="27" width="48" height="5" fill="#EFE4D2" opacity="0.55" />
            <rect x="8" y="36" width="48" height="4" fill="#8C4B27" opacity="0.6" />
            <ellipse cx="39" cy="38" rx="5.5" ry="3.2" fill="#B91C1C" opacity="0.78" />
          </g>
        </svg>
      );
    case 'saturn':
      return (
        <svg width={size} height={size} viewBox="0 0 72 64" aria-hidden="true">
          <defs>
            <radialGradient id={gradId} cx="35%" cy="34%" r="68%">
              <stop offset="0%" stopColor="#FDECC8" />
              <stop offset="55%" stopColor="#C9A25E" />
              <stop offset="100%" stopColor="#694E24" />
            </radialGradient>
          </defs>
          <ellipse cx="36" cy="32" rx="31" ry="9" transform="rotate(-16 36 32)" fill="none" stroke="#E5C890" strokeWidth="4.2" opacity="0.65" />
          <circle cx="36" cy="32" r="16.5" fill={`url(#${gradId})`} />
          <path d="M9 39 C20 45 52 38 63 26" stroke="#F3E0B5" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.88" />
        </svg>
      );
    case 'uranus':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
          <defs>
            <radialGradient id={gradId} cx="34%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#CCFBF1" />
              <stop offset="55%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#0E7490" />
            </radialGradient>
          </defs>
          <ellipse cx="32" cy="32" rx="8" ry="26" transform="rotate(14 32 32)" fill="none" stroke="#BAE6FD" strokeWidth="1.6" opacity="0.55" />
          <circle cx="32" cy="32" r="19" fill={`url(#${gradId})`} />
        </svg>
      );
    case 'neptune':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
          <defs>
            <radialGradient id={gradId} cx="35%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#93C5FD" />
              <stop offset="50%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#1E1B4B" />
            </radialGradient>
          </defs>
          <circle cx="32" cy="32" r="20" fill={`url(#${gradId})`} />
          <path d="M16 28 Q32 24 47 28" stroke="#DBEAFE" strokeWidth="1.8" fill="none" opacity="0.5" />
        </svg>
      );
    case 'moon':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
          <defs>
            <radialGradient id={gradId} cx="34%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#F1F5F9" />
              <stop offset="60%" stopColor="#94A3B8" />
              <stop offset="100%" stopColor="#334155" />
            </radialGradient>
          </defs>
          <circle cx="32" cy="32" r="18" fill={`url(#${gradId})`} />
          <circle cx="25" cy="27" r="4" fill="#64748B" opacity="0.55" />
          <circle cx="37" cy="37" r="3" fill="#475569" opacity="0.5" />
        </svg>
      );
    case 'comet':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
          <defs>
            <linearGradient id={gradId} x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#38BDF8" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M16 46 L54 12 L58 22 Z" fill={`url(#${gradId})`} />
          <path d="M18 48 L48 24 L52 34 Z" fill="#FDE68A" opacity="0.32" />
          <circle cx="18" cy="46" r="8" fill="#E0F2FE" opacity="0.35" />
          <circle cx="18" cy="46" r="4.8" fill="#CBD5E1" stroke="#F8FAFC" strokeWidth="1.5" />
        </svg>
      );
  }
};

export const PlanetOrderGame: React.FC<Props> = ({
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
    teamSession?.setNativeTeamScoring(false);
  }, [teamSession]);

  const puzzles: PlanetOrderPuzzle[] = useMemo(() => {
    const raw = game.planetOrderPuzzles ?? [];
    if (difficulty === 'easy' && raw.length > 0) {
      return raw.map((p) => ({
        ...p,
        items: grade <= 2 ? p.items.slice(0, Math.min(5, p.items.length)) : p.items,
      }));
    }
    return raw;
  }, [game.planetOrderPuzzles, difficulty, grade]);

  const [pIndex, setPIndex] = useState(0);
  const current = puzzles[pIndex];

  const [placed, setPlaced] = useState<(PlanetOrderSlot | null)[]>([]);
  const [wrongSlotIndices, setWrongSlotIndices] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [solvedCurrent, setSolvedCurrent] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'correct' | 'wrong'; message: string } | null>(null);
  const [finished, setFinished] = useState(false);

  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  const trayItems = useMemo(() => {
    if (!current) return [];
    const placedIds = new Set(placed.filter(Boolean).map((item) => item!.id));
    return shuffleArray(current.items).filter((item) => !placedIds.has(item.id));
  }, [current, placed, seed, pIndex]);

  useEffect(() => {
    if (current) {
      setPlaced(Array.from({ length: current.items.length }, () => null));
      setWrongSlotIndices([]);
      setSolvedCurrent(false);
    }
  }, [current, seed]);

  useEffect(() => {
    const ratio = puzzles.length > 0 ? pIndex / puzzles.length : 0;
    gameMusic.updateConfig('planet-order', grade, 1 + ratio * 0.12);
  }, [pIndex, puzzles.length, grade]);

  const restart = () => {
    if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    setSeed((s) => s + 1);
    setPIndex(0);
    setScore(0);
    setMistakes(0);
    setFeedback(null);
    setFinished(false);
    teamSession?.resetScores();
  };

  const handleDifficultyChange = (d: Difficulty) => {
    setDifficulty(d);
    restart();
  };

  const handlePlaceFromTray = (body: PlanetOrderSlot) => {
    if (!current || solvedCurrent) return;
    const firstEmpty = placed.findIndex((s) => s === null);
    if (firstEmpty === -1) return;
    playClick(soundEnabled);
    setWrongSlotIndices([]);
    setFeedback(null);
    setPlaced((prev) => prev.map((slot, idx) => (idx === firstEmpty ? body : slot)));
  };

  const handleRemoveFromSlot = (slotIdx: number) => {
    if (!current || solvedCurrent || !placed[slotIdx]) return;
    playClick(soundEnabled);
    setWrongSlotIndices([]);
    setFeedback(null);
    setPlaced((prev) => prev.map((slot, idx) => (idx === slotIdx ? null : slot)));
  };

  const handleClearSlots = () => {
    if (!current || solvedCurrent) return;
    playClick(soundEnabled);
    setPlaced(Array.from({ length: current.items.length }, () => null));
    setWrongSlotIndices([]);
    setFeedback(null);
  };

  const handleCheck = () => {
    if (!current || solvedCurrent) return;
    if (placed.some((s) => s === null)) return;

    const wrongIdxs: number[] = [];
    current.items.forEach((expected, idx) => {
      if (placed[idx]?.id !== expected.id) {
        wrongIdxs.push(idx);
      }
    });

    if (wrongIdxs.length === 0) {
      playCorrect(soundEnabled);
      setSolvedCurrent(true);
      setWrongSlotIndices([]);
      const pts = mistakes === 0 ? 15 : 10;
      setScore((s) => s + pts);
      if (teamSession && teamCount > 1) {
        teamSession.awardPointsToTeam(teamSession.activeTeamIdx, pts);
      }
      const praise = t.games.correctPraise[pIndex % t.games.correctPraise.length];
      setFeedback({
        type: 'correct',
        message: `${praise} ${getLocalizedText(current.explanation, lang)}`,
      });
      timeoutRef.current = window.setTimeout(() => {
        if (pIndex + 1 >= puzzles.length) {
          const stars = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
          setFinished(true);
          onComplete(stars);
        } else {
          teamSession?.advanceTurnOnly();
          setPIndex((i) => i + 1);
          setFeedback(null);
        }
      }, 1200);
    } else {
      playWrong(soundEnabled);
      setMistakes((m) => m + 1);
      setWrongSlotIndices(wrongIdxs);
      setFeedback({
        type: 'wrong',
        message: t.games.planetOrder.wrongSlotHint,
      });
    }
  };

  const starsEarned = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
  const allFilled = placed.length > 0 && placed.every((s) => s !== null);

  return (
    <GameShell
      title={getLocalizedText(game.title, lang)}
      instruction={getLocalizedText(game.instruction, lang)}
      grade={grade}
      difficulty={difficulty}
      onDifficultyChange={handleDifficultyChange}
      score={score}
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
          score={score}
          maxScore={puzzles.length * 15}
          hasNextGame={hasNextGame}
          onRetry={restart}
          onNextGame={onNextGame}
          onExit={onExit}
          hideMascot={grade >= 7}
        />
      ) : (
        current && (
          <div className="flex flex-col gap-3.5 max-w-[1380px] w-full mx-auto">
            {/* Deep Space Orbital Track Canvas */}
            <div
              className="relative rounded-3xl border-2 overflow-hidden p-4 sm:p-5 flex flex-col gap-4"
              style={{
                background: 'radial-gradient(circle at 12% 35%, #1F2A56 0%, #090E21 58%, #040712 100%)',
                borderColor: solvedCurrent ? '#10B981' : '#26335A',
                color: '#F8FAFC',
              }}
            >
              {/* Subtle reference astrophotography strip */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-300">
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.games.planetOrder.sunTitle}</span>
                  </div>
                  <h2 className={`font-heading font-extrabold text-white mt-0.5 ${whiteboard ? 'text-xl sm:text-2xl' : 'text-lg sm:text-xl'}`}>
                    {getLocalizedText(current.prompt, lang)}
                  </h2>
                  <p className="text-xs sm:text-sm font-semibold text-slate-300 mt-0.5">
                    {t.games.planetOrder.orbitHint}
                  </p>
                </div>

                <div className="hidden sm:flex items-center gap-2 rounded-2xl border border-slate-700/80 bg-slate-900/70 p-1.5 shrink-0">
                  <img
                    src={MEDIA_ASSETS.astroSolar}
                    alt="Solar system reference"
                    referrerPolicy="no-referrer"
                    className="w-24 h-14 object-cover rounded-xl"
                  />
                </div>
              </div>

              {/* Orbital Slots Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5 pt-1">
                {current.items.map((_, slotIdx) => {
                  const placedBody = placed[slotIdx];
                  const isWrong = wrongSlotIndices.includes(slotIdx);
                  const isRight = solvedCurrent && placedBody?.id === current.items[slotIdx].id;
                  return (
                    <motion.button
                      key={`slot-${current.id}-${slotIdx}`}
                      type="button"
                      whileTap={{ scale: 0.97 }}
                      onClick={() => handleRemoveFromSlot(slotIdx)}
                      disabled={!placedBody || solvedCurrent}
                      className="rounded-2xl border-2 p-2.5 min-h-[126px] flex flex-col items-center justify-between text-center transition-colors"
                      style={{
                        backgroundColor: isRight
                          ? 'rgba(16, 185, 129, 0.22)'
                          : isWrong
                          ? 'rgba(239, 68, 68, 0.22)'
                          : placedBody
                          ? 'rgba(30, 41, 78, 0.92)'
                          : 'rgba(15, 23, 42, 0.65)',
                        borderColor: isRight
                          ? '#10B981'
                          : isWrong
                          ? '#F87171'
                          : placedBody
                          ? '#60A5FA'
                          : 'rgba(148, 163, 184, 0.32)',
                        borderStyle: placedBody ? 'solid' : 'dashed',
                      }}
                    >
                      <span className="text-[11px] font-extrabold text-slate-300">
                        {slotIdx + 1}-{t.games.planetOrder.slotLabel}
                      </span>

                      {placedBody ? (
                        <>
                          <CelestialBodySvg visualId={placedBody.visualId} size={52} />
                          <div>
                            <div className="font-heading text-xs sm:text-sm font-extrabold text-white leading-tight">
                              {getLocalizedText(placedBody.name, lang)}
                            </div>
                            <div className="text-[10px] font-semibold text-slate-300 mt-0.5">
                              {placedBody.distanceLabel}
                            </div>
                          </div>
                        </>
                      ) : (
                        <div className="my-auto text-xs font-bold text-slate-400">?</div>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Available Bodies Tray */}
            <div
              className="rounded-3xl border-2 p-4 flex flex-col gap-3"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--border)',
                boxShadow: 'var(--notebook-shadow)',
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                  {t.games.planetOrder.availableBodies} ({trayItems.length})
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleClearSlots}
                    disabled={solvedCurrent || placed.every((s) => s === null)}
                    className="btn-tactile inline-flex items-center gap-1.5 rounded-xl border-2 px-3 py-2 text-xs sm:text-sm font-bold disabled:opacity-45"
                    style={{
                      backgroundColor: 'var(--surface-alt)',
                      borderColor: 'var(--border)',
                      color: 'var(--text)',
                    }}
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>{t.games.planetOrder.clearOrder}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCheck}
                    disabled={!allFilled || solvedCurrent}
                    className="btn-tactile inline-flex items-center gap-1.5 rounded-xl border-b-4 px-4 py-2 text-xs sm:text-sm font-extrabold disabled:opacity-45"
                    style={{
                      backgroundColor: 'var(--primary)',
                      borderColor: 'var(--primary-shadow)',
                      color: 'var(--primary-fg)',
                    }}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{t.games.planetOrder.checkOrder}</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
                {trayItems.map((body) => (
                  <button
                    key={`tray-${current.id}-${body.id}`}
                    type="button"
                    onClick={() => handlePlaceFromTray(body)}
                    className={`btn-tactile rounded-2xl border-2 border-b-4 p-2.5 flex flex-col items-center justify-center gap-1.5 text-center ${
                      whiteboard ? 'min-h-[108px]' : 'min-h-[96px]'
                    }`}
                    style={{
                      backgroundColor: 'var(--surface-alt)',
                      borderColor: 'var(--border)',
                      color: 'var(--text)',
                    }}
                  >
                    <CelestialBodySvg visualId={body.visualId} size={46} />
                    <div className="font-heading text-xs sm:text-sm font-extrabold leading-tight">
                      {getLocalizedText(body.name, lang)}
                    </div>
                    <div className="text-[11px] font-semibold leading-tight" style={{ color: 'var(--text-muted)' }}>
                      {getLocalizedText(body.subtitle, lang)}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )
      )}
    </GameShell>
  );
};
