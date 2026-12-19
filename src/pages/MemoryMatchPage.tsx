import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  RefreshCw,
  RotateCcw,
  Trophy,
  User,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { RealPhotoCrop } from '../components/NaturalVisual';
import { ClockDiagram, FractionDiagram, MathTermDiagram, ShapeDiagram } from '../components/MemoryCardVisuals';
import { useApp } from '../context/AppContext';
import {
  buildMemoryDeck,
  MEMORY_MODE_LABELS,
  MemoryMatchCard,
  MemoryMatchMode,
  PAIR_COUNTS,
} from '../data/memoryMatchData';
import { Difficulty } from '../types/curriculum';
import { gameMusic } from '../utils/music';
import { playClick, playCorrect, playVictory, playWrong } from '../utils/sound';

const TEXTS = {
  title: { uz: 'Memory Match — Xotirani sinash', ru: 'Memory Match — Тренировка памяти', en: 'Memory Match — Memory Game' },
  subtitle: {
    uz: 'Yopiq kartochkalardan ikkitasini oching va barcha juftliklarni eslab qoling',
    ru: 'Открывайте по две закрытые карточки и запоминайте пары',
    en: 'Flip two face-down cards at a time and remember every matching pair',
  },
  pairsUnit: { uz: 'juftlik', ru: 'пар', en: 'pairs' },
  matchedLabel: { uz: 'Topildi', ru: 'Найдено', en: 'Matched' },
  attemptsLabel: { uz: 'Urinishlar', ru: 'Попытки', en: 'Attempts' },
  timeLabel: { uz: 'Vaqt', ru: 'Время', en: 'Time' },
  scoreLabel: { uz: 'Ball', ru: 'Баллы', en: 'Score' },
  solo: { uz: 'Yakka', ru: 'Один игрок', en: 'Solo' },
  twoTeams: { uz: 'Ikki jamoa', ru: 'Две команды', en: 'Two teams' },
  team1: { uz: '1-jamoa', ru: 'Команда 1', en: 'Team 1' },
  team2: { uz: '2-jamoa', ru: 'Команда 2', en: 'Team 2' },
  activeTurn: { uz: 'Navbat', ru: 'Ход', en: 'Turn' },
  music: { uz: 'Musiqa', ru: 'Музыка', en: 'Music' },
  restart: { uz: 'Qaytadan boshlash', ru: 'Заново', en: 'Play again' },
  nextLevel: { uz: 'Keyingi daraja', ru: 'Следующий уровень', en: 'Next level' },
  matchMsg: { uz: 'Barakalla! Mos juftlik topildi.', ru: 'Молодец! Пара совпала.', en: 'Great memory! Pair matched.' },
  keepTurnMsg: { uz: 'yana bir bor ochadi!', ru: 'ходит снова!', en: 'goes again!' },
  missMsg: { uz: 'Mos kelmadi — eslab qoling, 1 soniyadan keyin yopiladi.', ru: 'Не совпало — запомните, закроются через 1 секунду.', en: 'No match — remember them, flipping back in 1 second.' },
  finishTitle: { uz: 'Tabriklaymiz! Barcha juftliklar topildi!', ru: 'Поздравляем! Все пары найдены!', en: 'Congratulations! All pairs found!' },
  winnerLabel: { uz: 'G‘olib', ru: 'Победитель', en: 'Winner' },
  drawLabel: { uz: 'Durang!', ru: 'Ничья!', en: 'It’s a draw!' },
  cardClosedAria: { uz: 'Yopiq kartochka', ru: 'Закрытая карточка', en: 'Face-down card' },
};

const TEAM_COLORS = ['#2563eb', '#e11d48'] as const;
const ALL_MODES: MemoryMatchMode[] = [
  'same-photo',
  'photo-word',
  'colors',
  'uz-ru',
  'uz-en',
  'multiplication',
  'shapes',
  'math-terms',
  'fractions',
  'clocks',
  'num-word',
  'num-expanded',
];

function formatTime(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const MemoryMatchPage: React.FC = () => {
  const { lang, soundEnabled, t } = useApp();

  const [mode, setMode] = useState<MemoryMatchMode>('same-photo');
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const [twoTeams, setTwoTeams] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [seed, setSeed] = useState(0);

  const [flippedIds, setFlippedIds] = useState<string[]>([]);
  const [matchedPairIds, setMatchedPairIds] = useState<string[]>([]);
  const [attempts, setAttempts] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const [score, setScore] = useState(0);
  const [teamScores, setTeamScores] = useState<[number, number]>([0, 0]);
  const [activeTeam, setActiveTeam] = useState<0 | 1>(0);
  const [feedback, setFeedback] = useState<{ type: 'correct' | 'miss'; message: string } | null>(null);
  const [finished, setFinished] = useState(false);

  const lockRef = useRef(false);
  const closeTimeoutRef = useRef<number | null>(null);
  const finishTimeoutRef = useRef<number | null>(null);

  const deck = useMemo(() => {
    return buildMemoryDeck(mode, difficulty, lang);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, difficulty, lang, seed]);

  const { cards, totalPairs } = deck;

  // Live elapsed timer
  useEffect(() => {
    if (!timerRunning || finished) return;
    const id = window.setInterval(() => {
      setElapsedSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, finished]);

  // Optional background music
  useEffect(() => {
    if (musicOn && !finished) {
      gameMusic.start('memory-cards', difficulty === 'easy' ? 1 : difficulty === 'medium' ? 2 : 4);
    } else {
      gameMusic.stop();
    }
    return () => {
      gameMusic.stop();
    };
  }, [musicOn, finished, difficulty]);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) window.clearTimeout(closeTimeoutRef.current);
      if (finishTimeoutRef.current) window.clearTimeout(finishTimeoutRef.current);
    };
  }, []);

  const resetGame = (bumpSeed = true) => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    if (finishTimeoutRef.current) {
      window.clearTimeout(finishTimeoutRef.current);
      finishTimeoutRef.current = null;
    }
    lockRef.current = false;
    setFlippedIds([]);
    setMatchedPairIds([]);
    setAttempts(0);
    setElapsedSeconds(0);
    setTimerRunning(false);
    setScore(0);
    setTeamScores([0, 0]);
    setActiveTeam(0);
    setFeedback(null);
    setFinished(false);
    if (bumpSeed) setSeed((s) => s + 1);
  };

  const handleFlip = (card: MemoryMatchCard) => {
    // Rules 6 & 7: strictly max 2 open cards; matched or already-open cards cannot be clicked
    if (finished || lockRef.current) return;
    if (matchedPairIds.includes(card.pairId)) return;
    if (flippedIds.includes(card.id)) return;
    if (flippedIds.length >= 2) return;

    if (!timerRunning) setTimerRunning(true);
    playClick(soundEnabled);

    const nextFlipped = [...flippedIds, card.id];
    setFlippedIds(nextFlipped);

    if (nextFlipped.length < 2) return;

    // Two cards are now open — lock board and evaluate
    lockRef.current = true;
    setAttempts((a) => a + 1);

    const first = cards.find((c) => c.id === nextFlipped[0]);
    const second = card;

    if (first && first.pairId === second.pairId) {
      // Match! Stays face-up permanently
      playCorrect(soundEnabled);
      const nextMatched = [...matchedPairIds, second.pairId];
      setMatchedPairIds(nextMatched);
      setFlippedIds([]);
      setScore((s) => s + 10);

      if (twoTeams) {
        setTeamScores((prev) =>
          activeTeam === 0 ? [prev[0] + 10, prev[1]] : [prev[0], prev[1] + 10]
        );
        const teamName = activeTeam === 0 ? TEXTS.team1[lang] : TEXTS.team2[lang];
        setFeedback({
          type: 'correct',
          message: `${teamName}: ${TEXTS.matchMsg[lang]} (+10) — ${teamName} ${TEXTS.keepTurnMsg[lang]}`,
        });
      } else {
        setFeedback({ type: 'correct', message: `${TEXTS.matchMsg[lang]} (+10)` });
      }

      if (nextMatched.length >= totalPairs) {
        setTimerRunning(false);
        playVictory(soundEnabled);
        confetti({ particleCount: 90, spread: 75, origin: { y: 0.65 } });
        finishTimeoutRef.current = window.setTimeout(() => {
          setFinished(true);
          lockRef.current = false;
        }, 550);
      } else {
        lockRef.current = false;
      }
    } else {
      // Mismatch! Stay open for exactly 1 second (1000ms), then close
      playWrong(soundEnabled);
      setFeedback({ type: 'miss', message: TEXTS.missMsg[lang] });
      const nextTeam: 0 | 1 = activeTeam === 0 ? 1 : 0;

      closeTimeoutRef.current = window.setTimeout(() => {
        setFlippedIds([]);
        if (twoTeams) setActiveTeam(nextTeam);
        setFeedback(null);
        lockRef.current = false;
      }, 1000);
    }
  };

  // Symmetrical responsive grid for 20 / 30 / 40 cards
  const gridColsClass =
    difficulty === 'easy'
      ? 'grid-cols-4 sm:grid-cols-5 max-w-[980px]'
      : difficulty === 'medium'
      ? 'grid-cols-5 sm:grid-cols-6 max-w-[1100px]'
      : 'grid-cols-5 sm:grid-cols-8 max-w-[1320px]';

  const idealAttempts = totalPairs;
  const starsEarned =
    attempts <= Math.ceil(idealAttempts * 1.6)
      ? 3
      : attempts <= Math.ceil(idealAttempts * 2.4)
      ? 2
      : 1;
  const maxScore = totalPairs * 10;

  return (
    <main className="mx-auto max-w-[1400px] px-3 sm:px-6 py-4 sm:py-6 flex flex-col gap-4">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            to="/"
            onClick={() => playClick(soundEnabled)}
            className="btn-tactile inline-flex items-center gap-1.5 rounded-2xl border-2 px-3.5 py-2.5 text-sm font-extrabold whitespace-nowrap shrink-0"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border)',
              color: 'var(--text)',
            }}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.nav.home}</span>
          </Link>
          <div className="min-w-0">
            <h1 className="font-heading text-xl sm:text-3xl font-extrabold leading-tight">
              {TEXTS.title[lang]}
            </h1>
            <p className="text-xs sm:text-sm font-semibold" style={{ color: 'var(--text-muted)' }}>
              {TEXTS.subtitle[lang]}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              playClick(soundEnabled);
              setMusicOn((m) => !m);
            }}
            aria-pressed={musicOn}
            className="btn-tactile inline-flex items-center gap-1.5 rounded-xl border-2 px-3 py-2 text-xs sm:text-sm font-bold whitespace-nowrap"
            style={{
              backgroundColor: musicOn ? 'var(--primary)' : 'var(--surface)',
              borderColor: musicOn ? 'var(--primary-shadow)' : 'var(--border)',
              color: musicOn ? 'var(--primary-fg)' : 'var(--text)',
            }}
          >
            {musicOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            <span>{TEXTS.music[lang]}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playClick(soundEnabled);
              resetGame(true);
            }}
            className="btn-tactile inline-flex items-center gap-1.5 rounded-xl border-2 px-3.5 py-2 text-xs sm:text-sm font-extrabold whitespace-nowrap"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border)',
              color: 'var(--text)',
            }}
          >
            <RefreshCw className="w-4 h-4" />
            <span>{TEXTS.restart[lang]}</span>
          </button>
        </div>
      </div>

      {/* Controls: 12 Modes + 3 Difficulties (10/15/20 pairs) + Solo/2-Team */}
      <section
        className="rounded-3xl border-2 p-3.5 sm:p-4 flex flex-col gap-3"
        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          {/* Mode Buttons */}
          <div className="flex flex-wrap items-center gap-1.5">
            {ALL_MODES.map((m) => {
              const active = mode === m;
              return (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    playClick(soundEnabled);
                    setMode(m);
                    resetGame(true);
                  }}
                  className="btn-tactile rounded-xl border-2 px-3 py-1.5 text-xs sm:text-sm font-extrabold whitespace-nowrap min-h-[38px]"
                  style={{
                    backgroundColor: active ? 'var(--primary)' : 'var(--surface-alt)',
                    borderColor: active ? 'var(--primary-shadow)' : 'var(--border)',
                    color: active ? 'var(--primary-fg)' : 'var(--text)',
                  }}
                >
                  {MEMORY_MODE_LABELS[m][lang]}
                </button>
              );
            })}
          </div>

          {/* Solo / Two Teams + Difficulty */}
          <div className="flex flex-wrap items-center gap-2">
            <div
              className="inline-flex rounded-2xl border-2 p-1 gap-1"
              style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)' }}
            >
              <button
                type="button"
                onClick={() => {
                  playClick(soundEnabled);
                  setTwoTeams(false);
                  resetGame(false);
                }}
                className="inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs sm:text-sm font-extrabold whitespace-nowrap min-h-[36px]"
                style={{
                  backgroundColor: !twoTeams ? 'var(--accent)' : 'transparent',
                  color: !twoTeams ? 'var(--accent-fg)' : 'var(--text)',
                }}
              >
                <User className="w-4 h-4" />
                <span>{TEXTS.solo[lang]}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  playClick(soundEnabled);
                  setTwoTeams(true);
                  resetGame(false);
                }}
                className="inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs sm:text-sm font-extrabold whitespace-nowrap min-h-[36px]"
                style={{
                  backgroundColor: twoTeams ? 'var(--accent)' : 'transparent',
                  color: twoTeams ? 'var(--accent-fg)' : 'var(--text)',
                }}
              >
                <Users className="w-4 h-4" />
                <span>{TEXTS.twoTeams[lang]}</span>
              </button>
            </div>

            <div
              className="inline-flex rounded-2xl border-2 p-1 gap-1"
              style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)' }}
            >
              {(['easy', 'medium', 'hard'] as Difficulty[]).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => {
                    playClick(soundEnabled);
                    setDifficulty(lvl);
                    resetGame(true);
                  }}
                  className="rounded-xl px-2.5 py-1.5 text-xs sm:text-sm font-extrabold whitespace-nowrap min-h-[36px]"
                  style={{
                    backgroundColor: difficulty === lvl ? 'var(--primary)' : 'transparent',
                    color: difficulty === lvl ? 'var(--primary-fg)' : 'var(--text)',
                  }}
                >
                  {t.games.difficulty[lvl]} ({PAIR_COUNTS[lvl]})
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Live Stats Strip: Pairs, Attempts, Time, Score (or 2-Team Scoreboard) */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
        {twoTeams &&
          [0, 1].map((tIdx) => {
            const isTurn = activeTeam === tIdx && !finished;
            const color = TEAM_COLORS[tIdx];
            const name = tIdx === 0 ? TEXTS.team1[lang] : TEXTS.team2[lang];
            return (
              <div
                key={tIdx}
                className={`flex items-center gap-2.5 rounded-2xl border-3 px-4 py-2 transition-transform ${
                  isTurn ? 'scale-[1.02] shadow-md' : 'opacity-75'
                }`}
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: isTurn ? color : 'var(--border)',
                }}
              >
                <span
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-heading text-sm font-black text-white"
                  style={{ backgroundColor: color }}
                >
                  {tIdx + 1}
                </span>
                <div className="leading-tight">
                  <div className="font-heading text-sm sm:text-base font-extrabold" style={{ color }}>
                    {name}
                  </div>
                  {isTurn && (
                    <div className="text-[11px] font-bold" style={{ color: 'var(--text-muted)' }}>
                      {TEXTS.activeTurn[lang]}
                    </div>
                  )}
                </div>
                <span className="font-heading text-xl font-black tabular-nums ml-1">
                  {teamScores[tIdx]}
                </span>
              </div>
            );
          })}

        <div
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 rounded-2xl border-2 px-4 sm:px-6 py-2.5 text-sm sm:text-base font-extrabold tabular-nums"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>
              {TEXTS.matchedLabel[lang]}: {matchedPairIds.length}/{totalPairs}
            </span>
          </span>
          <span aria-hidden="true" style={{ color: 'var(--text-muted)' }}>·</span>
          <span className="inline-flex items-center gap-1.5">
            <RotateCcw className="w-4 h-4 shrink-0" style={{ color: 'var(--primary)' }} />
            <span>
              {TEXTS.attemptsLabel[lang]}: {attempts}
            </span>
          </span>
          <span aria-hidden="true" style={{ color: 'var(--text-muted)' }}>·</span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
            <span>{formatTime(elapsedSeconds)}</span>
          </span>
          {!twoTeams && (
            <>
              <span aria-hidden="true" style={{ color: 'var(--text-muted)' }}>·</span>
              <span className="inline-flex items-center gap-1.5">
                <Trophy className="w-4 h-4 shrink-0 text-[#FFB020]" />
                <span>
                  {TEXTS.scoreLabel[lang]}: {score}
                </span>
              </span>
            </>
          )}
        </div>
      </div>

      {/* Feedback Banner */}
      {feedback && !finished && (
        <div
          role="status"
          className="mx-auto max-w-2xl w-full rounded-2xl border-2 px-4 py-2 text-center font-heading text-sm sm:text-base font-extrabold"
          style={{
            backgroundColor: feedback.type === 'correct' ? 'var(--success-bg)' : '#fff7ed',
            borderColor: feedback.type === 'correct' ? 'var(--success)' : '#ea580c',
            color: feedback.type === 'correct' ? 'var(--success)' : '#c2410c',
          }}
        >
          {feedback.message}
        </div>
      )}

      {/* Main Card Grid or Finish Screen */}
      {finished ? (
        <section
          className="rounded-3xl border-2 p-6 sm:p-10 text-center flex flex-col items-center gap-4 max-w-2xl w-full mx-auto"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <Trophy className="w-9 h-9" />
          </div>
          <h2 className="font-heading text-2xl sm:text-4xl font-extrabold">
            {TEXTS.finishTitle[lang]}
          </h2>

          {twoTeams && (
            <div className="flex flex-col items-center gap-3 w-full">
              <div className="font-heading text-xl sm:text-2xl font-extrabold" style={{ color: 'var(--primary)' }}>
                {teamScores[0] === teamScores[1]
                  ? TEXTS.drawLabel[lang]
                  : `${TEXTS.winnerLabel[lang]}: ${
                      teamScores[0] > teamScores[1] ? TEXTS.team1[lang] : TEXTS.team2[lang]
                    }`}
              </div>
              <div className="grid grid-cols-2 gap-3 w-full max-w-md">
                {[0, 1].map((tIdx) => (
                  <div
                    key={tIdx}
                    className="rounded-2xl border-3 p-4 font-heading font-extrabold"
                    style={{ borderColor: TEAM_COLORS[tIdx], backgroundColor: 'var(--surface-alt)' }}
                  >
                    <div className="text-sm" style={{ color: TEAM_COLORS[tIdx] }}>
                      {tIdx === 0 ? TEXTS.team1[lang] : TEXTS.team2[lang]}
                    </div>
                    <div className="text-3xl tabular-nums mt-1">{teamScores[tIdx]}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 font-heading text-base sm:text-xl font-extrabold tabular-nums">
            <span>
              {TEXTS.scoreLabel[lang]}: {score} / {maxScore}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {TEXTS.attemptsLabel[lang]}: {attempts}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {TEXTS.timeLabel[lang]}: {formatTime(elapsedSeconds)}
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-amber-500">
              {'★'.repeat(starsEarned)}
              {'☆'.repeat(3 - starsEarned)}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
            <button
              type="button"
              onClick={() => {
                playClick(soundEnabled);
                resetGame(true);
              }}
              className="btn-tactile rounded-2xl border-b-4 px-6 py-3 font-heading text-base font-extrabold"
              style={{
                backgroundColor: 'var(--primary)',
                borderColor: 'var(--primary-shadow)',
                color: 'var(--primary-fg)',
              }}
            >
              {TEXTS.restart[lang]}
            </button>
            <button
              type="button"
              onClick={() => {
                playClick(soundEnabled);
                const next: Difficulty =
                  difficulty === 'easy' ? 'medium' : difficulty === 'medium' ? 'hard' : 'easy';
                setDifficulty(next);
                resetGame(true);
              }}
              className="btn-tactile rounded-2xl border-2 border-b-4 px-6 py-3 font-heading text-base font-extrabold"
              style={{
                backgroundColor: 'var(--surface-alt)',
                borderColor: 'var(--border)',
                color: 'var(--text)',
              }}
            >
              {TEXTS.nextLevel[lang]}
            </button>
          </div>
        </section>
      ) : (
        <section
          className={`mx-auto w-full grid gap-2 sm:gap-3 ${gridColsClass}`}
          aria-label={TEXTS.title[lang]}
        >
          {cards.map((card, idx) => {
            const isMatched = matchedPairIds.includes(card.pairId);
            const isFlipped = flippedIds.includes(card.id) || isMatched;
            const activeColor = twoTeams ? TEAM_COLORS[activeTeam] : 'var(--primary)';

            return (
              <button
                key={card.id}
                type="button"
                disabled={isMatched || flippedIds.includes(card.id)}
                onClick={() => handleFlip(card)}
                aria-label={isFlipped ? card.label ?? card.text ?? '' : `${TEXTS.cardClosedAria[lang]} ${idx + 1}`}
                className="relative aspect-square w-full cursor-pointer disabled:cursor-default focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--accent)] rounded-2xl"
                style={{ perspective: '900px' }}
              >
                <div
                  className="relative h-full w-full transition-transform duration-300"
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                  }}
                >
                  {/* Identical Uniform Card Back */}
                  <div
                    className="absolute inset-0 flex items-center justify-center rounded-2xl border-2 shadow-sm hover:brightness-105 transition"
                    style={{
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                      background:
                        'linear-gradient(145deg, #1e3a8a 0%, #2563eb 55%, #1d4ed8 100%)',
                      borderColor: '#1e40af',
                    }}
                  >
                    <div
                      className="flex h-[76%] w-[76%] items-center justify-center rounded-xl border border-white/30"
                      style={{
                        backgroundImage:
                          'radial-gradient(circle at 25% 25%, rgba(255,255,255,0.16) 2px, transparent 2px), radial-gradient(circle at 75% 75%, rgba(255,255,255,0.16) 2px, transparent 2px)',
                        backgroundSize: '18px 18px',
                      }}
                    >
                      <span className="flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full border-2 border-white/70 bg-white/15 font-heading text-lg sm:text-xl font-black text-white">
                        ?
                      </span>
                    </div>
                  </div>

                  {/* Card Front Face */}
                  <div
                    className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden rounded-2xl border-3 p-1 sm:p-1.5 shadow-md"
                    style={{
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                      backgroundColor: isMatched ? '#ecfdf5' : '#ffffff',
                      borderColor: isMatched ? '#16a34a' : activeColor,
                    }}
                  >
                    {isMatched && (
                      <span
                        className="absolute top-1 right-1 z-10 inline-flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-full bg-emerald-600 text-white shadow"
                        aria-hidden="true"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </span>
                    )}

                    {card.kind === 'photo' && card.photoKey ? (
                      <div className="h-full w-full overflow-hidden rounded-xl bg-white">
                        <RealPhotoCrop photoKey={card.photoKey} className="h-full w-full" altOverride={card.label} />
                      </div>
                    ) : card.kind === 'shape' && card.shapeId ? (
                      <div className="h-full w-full flex items-center justify-center p-0.5 sm:p-1">
                        <ShapeDiagram id={card.shapeId} />
                      </div>
                    ) : card.kind === 'math-term' && card.termId ? (
                      <div className="h-full w-full flex items-center justify-center p-0.5 sm:p-1">
                        <MathTermDiagram id={card.termId} />
                      </div>
                    ) : card.kind === 'fraction' && card.num !== undefined && card.den !== undefined ? (
                      <div className="h-full w-full flex items-center justify-center p-0.5 sm:p-1">
                        <FractionDiagram num={card.num} den={card.den} />
                      </div>
                    ) : card.kind === 'clock' && card.hour !== undefined && card.minute !== undefined ? (
                      <div className="h-full w-full flex items-center justify-center p-0.5 sm:p-1">
                        <ClockDiagram hour={card.hour} minute={card.minute} />
                      </div>
                    ) : card.kind === 'swatch' && card.swatchHex ? (
                      <div className="h-full w-full p-1 sm:p-1.5">
                        <div
                          className="h-full w-full rounded-xl shadow-inner"
                          style={{
                            backgroundColor: card.swatchHex,
                            border:
                              card.swatchHex.toLowerCase() === '#ffffff'
                                ? '2px solid #cbd5e1'
                                : '1px solid rgba(15, 23, 42, 0.14)',
                          }}
                          aria-hidden="true"
                        />
                      </div>
                    ) : card.kind === 'number' ? (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-0.5 text-slate-900 px-0.5 text-center">
                        {card.badge && (
                          <span className="text-[9px] sm:text-[10px] font-extrabold tracking-wide text-slate-500">
                            {card.badge}
                          </span>
                        )}
                        <span
                          className={`font-heading font-black tabular-nums leading-none whitespace-nowrap ${
                            (card.text?.length ?? 0) > 4
                              ? difficulty === 'hard'
                                ? 'text-sm sm:text-lg md:text-xl'
                                : 'text-base sm:text-xl md:text-2xl'
                              : difficulty === 'hard'
                              ? 'text-xl sm:text-2xl md:text-3xl'
                              : 'text-2xl sm:text-4xl md:text-5xl'
                          }`}
                        >
                          {card.text}
                        </span>
                      </div>
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-0.5 px-1 text-center text-slate-900">
                        {card.badge && (
                          <span className="text-[9px] sm:text-[10px] font-extrabold tracking-wide text-indigo-600">
                            {card.badge}
                          </span>
                        )}
                        <span
                          className={`font-heading font-extrabold leading-tight break-words ${
                            difficulty === 'hard'
                              ? (card.text?.length ?? 0) > 10
                                ? 'text-[10px] sm:text-xs md:text-sm'
                                : 'text-xs sm:text-sm md:text-base'
                              : (card.text?.length ?? 0) > 11
                              ? 'text-xs sm:text-sm md:text-base'
                              : 'text-sm sm:text-base md:text-lg'
                          }`}
                        >
                          {card.text}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </section>
      )}
    </main>
  );
};
