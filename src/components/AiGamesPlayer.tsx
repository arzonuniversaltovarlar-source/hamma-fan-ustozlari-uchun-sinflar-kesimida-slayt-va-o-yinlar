import React, { useEffect, useMemo, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Layers,
  Puzzle,
  RefreshCw,
  ThumbsDown,
  ThumbsUp,
  Trophy,
  User,
  Users,
  XCircle,
  Zap,
} from 'lucide-react';
import type { AiLessonGames } from '../types/aiLesson';
import type { Language } from '../types/curriculum';
import { playClick, playCorrect, playVictory, playWrong } from '../utils/sound';

type SubGameId = 'quiz' | 'matching' | 'trueFalse' | 'flashcards';

interface AiGamesPlayerProps {
  games: AiLessonGames;
  language: Language;
  soundEnabled: boolean;
}

const TEAM_COLORS = ['#2563eb', '#e11d48'] as const;

const LABELS = {
  quizTab: { uz: 'Viktorina', ru: 'Викторина', en: 'Quiz Battle' },
  matchTab: { uz: 'Juftini top', ru: 'Найди пару', en: 'Pair Match' },
  tfTab: { uz: 'To‘g‘ri / Noto‘g‘ri', ru: 'Верно / Неверно', en: 'True / False' },
  flashTab: { uz: 'Flesh-kartalar', ru: 'Флеш-карты', en: 'Flashcards' },
  solo: { uz: 'Yakka', ru: 'Один', en: 'Solo' },
  twoTeams: { uz: '2 jamoa', ru: '2 команды', en: '2 teams' },
  team1: { uz: '1-jamoa', ru: 'Команда 1', en: 'Team 1' },
  team2: { uz: '2-jamoa', ru: 'Команда 2', en: 'Team 2' },
  turn: { uz: 'Navbat', ru: 'Ход', en: 'Turn' },
  nextQ: { uz: 'Keyingi savol', ru: 'Следующий вопрос', en: 'Next question' },
  restart: { uz: 'Qaytadan o‘ynash', ru: 'Сыграть снова', en: 'Play again' },
  correct: { uz: 'Barakalla! To‘g‘ri javob!', ru: 'Отлично! Правильный ответ!', en: 'Awesome! Correct answer!' },
  wrong: { uz: 'Xato. Izohga e’tibor bering.', ru: 'Неверно. Прочитайте пояснение.', en: 'Not quite. Read the explanation.' },
  doneTitle: { uz: 'O‘yin yakunlandi!', ru: 'Игра завершена!', en: 'Game Complete!' },
  score: { uz: 'Ball', ru: 'Баллы', en: 'Score' },
  trueBtn: { uz: 'To‘g‘ri', ru: 'Верно', en: 'True' },
  falseBtn: { uz: 'Noto‘g‘ri', ru: 'Неверно', en: 'False' },
  flipHint: { uz: 'Javobni ko‘rish uchun bosing', ru: 'Нажмите, чтобы перевернуть', en: 'Tap card to flip' },
  showHint: { uz: 'Yordam', ru: 'Подсказка', en: 'Hint' },
  matchPrompt: { uz: 'Chap va o‘ng ustundan mos juftlikni bosing', ru: 'Нажмите на подходящую пару слева и справа', en: 'Tap one card from each column to match' },
  attempts: { uz: 'Urinish', ru: 'Попыток', en: 'Attempts' },
  matched: { uz: 'Topildi', ru: 'Найдено', en: 'Matched' },
  draw: { uz: 'Durang!', ru: 'Ничья!', en: 'It is a draw!' },
  winner: { uz: 'G‘olib', ru: 'Победитель', en: 'Winner' },
};

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const AiGamesPlayer: React.FC<AiGamesPlayerProps> = ({ games, language, soundEnabled }) => {
  const [subGame, setSubGame] = useState<SubGameId>('quiz');

  const allTabs: { id: SubGameId; label: string; icon: React.ReactNode; count: number }[] = [
    { id: 'quiz', label: LABELS.quizTab[language], icon: <Zap className="w-4 h-4" />, count: games.quiz.length },
    { id: 'matching', label: LABELS.matchTab[language], icon: <Puzzle className="w-4 h-4" />, count: games.matching.length },
    { id: 'trueFalse', label: LABELS.tfTab[language], icon: <ThumbsUp className="w-4 h-4" />, count: games.trueFalse.length },
    { id: 'flashcards', label: LABELS.flashTab[language], icon: <Layers className="w-4 h-4" />, count: games.flashcards.length },
  ];
  const tabs = allTabs.filter((t) => t.count > 0);

  useEffect(() => {
    if (!tabs.some((t) => t.id === subGame) && tabs[0]) {
      setSubGame(tabs[0].id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [games]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        {tabs.map((tab) => {
          const active = subGame === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                playClick(soundEnabled);
                setSubGame(tab.id);
              }}
              className="btn-tactile inline-flex items-center gap-2 rounded-2xl border-2 px-4 py-2.5 text-sm sm:text-base font-extrabold"
              style={{
                backgroundColor: active ? 'var(--primary)' : 'var(--surface)',
                borderColor: active ? 'var(--primary-shadow)' : 'var(--border)',
                color: active ? 'var(--primary-fg)' : 'var(--text)',
              }}
            >
              {tab.icon}
              <span>{tab.label}</span>
              <span
                className="rounded-full px-2 py-0.5 text-xs font-black tabular-nums"
                style={{
                  backgroundColor: active ? 'rgba(255,255,255,0.22)' : 'var(--surface-alt)',
                }}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {subGame === 'quiz' && (
        <QuizBattleGame items={games.quiz} language={language} soundEnabled={soundEnabled} />
      )}
      {subGame === 'matching' && (
        <PairMatchGame pairs={games.matching} language={language} soundEnabled={soundEnabled} />
      )}
      {subGame === 'trueFalse' && (
        <TrueFalseGame items={games.trueFalse} language={language} soundEnabled={soundEnabled} />
      )}
      {subGame === 'flashcards' && (
        <FlashcardsGame cards={games.flashcards} language={language} soundEnabled={soundEnabled} />
      )}
    </div>
  );
};

/* ---------------- 1. Quiz Battle (Solo & 2 Teams) ---------------- */
const QuizBattleGame: React.FC<{
  items: AiLessonGames['quiz'];
  language: Language;
  soundEnabled: boolean;
}> = ({ items, language, soundEnabled }) => {
  const [twoTeams, setTwoTeams] = useState(false);
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [teamScores, setTeamScores] = useState<[number, number]>([0, 0]);
  const [activeTeam, setActiveTeam] = useState<0 | 1>(0);
  const [done, setDone] = useState(false);

  const q = items[idx];

  const reset = (nextTwoTeams = twoTeams) => {
    playClick(soundEnabled);
    setTwoTeams(nextTwoTeams);
    setIdx(0);
    setSelected(null);
    setScore(0);
    setTeamScores([0, 0]);
    setActiveTeam(0);
    setDone(false);
  };

  const handleAnswer = (optIdx: number) => {
    if (selected !== null || !q) return;
    setSelected(optIdx);
    const isCorrect = optIdx === q.correctIndex;
    if (isCorrect) {
      playCorrect(soundEnabled);
      setScore((s) => s + 10);
      if (twoTeams) {
        setTeamScores((prev) =>
          activeTeam === 0 ? [prev[0] + 10, prev[1]] : [prev[0], prev[1] + 10]
        );
      }
    } else {
      playWrong(soundEnabled);
    }
  };

  const handleNext = () => {
    playClick(soundEnabled);
    if (idx + 1 >= items.length) {
      setDone(true);
      playVictory(soundEnabled);
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.65 } });
      return;
    }
    setIdx((i) => i + 1);
    setSelected(null);
    if (twoTeams) {
      setActiveTeam((t) => (t === 0 ? 1 : 0));
    }
  };

  if (done) {
    return (
      <div
        className="rounded-3xl border-2 p-8 text-center flex flex-col items-center gap-4"
        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
      >
        <Trophy className="w-12 h-12 text-[#FFB020]" />
        <h3 className="font-heading text-2xl sm:text-3xl font-extrabold">{LABELS.doneTitle[language]}</h3>
        {twoTeams ? (
          <div className="flex flex-col items-center gap-3 w-full max-w-md">
            <div className="font-heading text-xl font-extrabold" style={{ color: 'var(--primary)' }}>
              {teamScores[0] === teamScores[1]
                ? LABELS.draw[language]
                : `${LABELS.winner[language]}: ${teamScores[0] > teamScores[1] ? LABELS.team1[language] : LABELS.team2[language]}`}
            </div>
            <div className="grid grid-cols-2 gap-3 w-full">
              {[0, 1].map((tIdx) => (
                <div
                  key={tIdx}
                  className="rounded-2xl border-2 p-4 font-heading font-extrabold"
                  style={{ borderColor: TEAM_COLORS[tIdx], backgroundColor: 'var(--surface-alt)' }}
                >
                  <div style={{ color: TEAM_COLORS[tIdx] }}>
                    {tIdx === 0 ? LABELS.team1[language] : LABELS.team2[language]}
                  </div>
                  <div className="text-3xl tabular-nums mt-1">{teamScores[tIdx]}</div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="font-heading text-2xl font-black tabular-nums" style={{ color: 'var(--primary)' }}>
            {LABELS.score[language]}: {score} / {items.length * 10}
          </div>
        )}
        <button
          type="button"
          onClick={() => reset()}
          className="btn-tactile inline-flex items-center gap-2 rounded-2xl border-b-4 px-6 py-3 font-heading text-base font-extrabold"
          style={{ backgroundColor: 'var(--primary)', borderColor: 'var(--primary-shadow)', color: 'var(--primary-fg)' }}
        >
          <RefreshCw className="w-5 h-5" />
          <span>{LABELS.restart[language]}</span>
        </button>
      </div>
    );
  }

  return (
    <div
      className="rounded-3xl border-2 p-5 sm:p-7 flex flex-col gap-5"
      style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-2xl border-2 p-1 gap-1" style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)' }}>
          <button
            type="button"
            onClick={() => reset(false)}
            className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs sm:text-sm font-extrabold"
            style={{
              backgroundColor: !twoTeams ? 'var(--accent)' : 'transparent',
              color: !twoTeams ? 'var(--accent-fg)' : 'var(--text)',
            }}
          >
            <User className="w-4 h-4" />
            <span>{LABELS.solo[language]}</span>
          </button>
          <button
            type="button"
            onClick={() => reset(true)}
            className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs sm:text-sm font-extrabold"
            style={{
              backgroundColor: twoTeams ? 'var(--accent)' : 'transparent',
              color: twoTeams ? 'var(--accent-fg)' : 'var(--text)',
            }}
          >
            <Users className="w-4 h-4" />
            <span>{LABELS.twoTeams[language]}</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 font-heading text-sm sm:text-base font-extrabold tabular-nums">
          <span>{idx + 1} / {items.length}</span>
          {twoTeams ? (
            [0, 1].map((tIdx) => (
              <span
                key={tIdx}
                className="rounded-xl border-2 px-3 py-1"
                style={{
                  borderColor: activeTeam === tIdx ? TEAM_COLORS[tIdx] : 'var(--border)',
                  color: TEAM_COLORS[tIdx],
                  backgroundColor: activeTeam === tIdx ? 'var(--surface-alt)' : 'transparent',
                }}
              >
                {tIdx === 0 ? LABELS.team1[language] : LABELS.team2[language]}: {teamScores[tIdx]}
              </span>
            ))
          ) : (
            <span style={{ color: 'var(--primary)' }}>
              {LABELS.score[language]}: {score}
            </span>
          )}
        </div>
      </div>

      {twoTeams && (
        <div className="text-sm font-extrabold" style={{ color: TEAM_COLORS[activeTeam] }}>
          {LABELS.turn[language]}: {activeTeam === 0 ? LABELS.team1[language] : LABELS.team2[language]}
        </div>
      )}

      <h3 className="font-heading text-xl sm:text-2xl font-extrabold leading-snug">{q.question}</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {q.options.map((opt, oIdx) => {
          const isPicked = selected === oIdx;
          const isCorrect = oIdx === q.correctIndex;
          let bg = 'var(--surface-alt)';
          let border = 'var(--border)';
          let color = 'var(--text)';
          if (selected !== null) {
            if (isCorrect) {
              bg = 'var(--success-bg)';
              border = 'var(--success)';
              color = 'var(--success)';
            } else if (isPicked) {
              bg = 'var(--danger-bg)';
              border = 'var(--danger)';
              color = 'var(--danger)';
            }
          }
          return (
            <button
              key={oIdx}
              type="button"
              disabled={selected !== null}
              onClick={() => handleAnswer(oIdx)}
              className="btn-tactile flex items-center gap-3 rounded-2xl border-2 px-4 py-3.5 text-left font-bold text-base transition-colors"
              style={{ backgroundColor: bg, borderColor: border, color }}
            >
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-black/10 font-heading font-black text-sm">
                {String.fromCharCode(65 + oIdx)}
              </span>
              <span className="flex-1">{opt}</span>
              {selected !== null && isCorrect && <CheckCircle2 className="w-5 h-5 shrink-0" />}
              {selected !== null && isPicked && !isCorrect && <XCircle className="w-5 h-5 shrink-0" />}
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div
          className="rounded-2xl border-2 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          style={{
            backgroundColor: selected === q.correctIndex ? 'var(--success-bg)' : 'var(--warning-bg)',
            borderColor: selected === q.correctIndex ? 'var(--success)' : 'var(--warning)',
            color: selected === q.correctIndex ? 'var(--success)' : 'var(--warning)',
          }}
        >
          <div>
            <div className="font-heading font-extrabold">
              {selected === q.correctIndex ? LABELS.correct[language] : LABELS.wrong[language]}
            </div>
            {q.explanation && <p className="text-sm font-semibold mt-0.5">{q.explanation}</p>}
          </div>
          <button
            type="button"
            onClick={handleNext}
            className="btn-tactile shrink-0 rounded-2xl border-b-4 px-5 py-2.5 font-heading text-sm sm:text-base font-extrabold"
            style={{ backgroundColor: 'var(--primary)', borderColor: 'var(--primary-shadow)', color: 'var(--primary-fg)' }}
          >
            {LABELS.nextQ[language]}
          </button>
        </div>
      )}
    </div>
  );
};

/* ---------------- 2. Tap-to-Match Pairs ---------------- */
const PairMatchGame: React.FC<{
  pairs: AiLessonGames['matching'];
  language: Language;
  soundEnabled: boolean;
}> = ({ pairs, language, soundEnabled }) => {
  const [seed, setSeed] = useState(0);
  const [leftSel, setLeftSel] = useState<number | null>(null);
  const [rightSel, setRightSel] = useState<number | null>(null);
  const [matched, setMatched] = useState<number[]>([]);
  const [attempts, setAttempts] = useState(0);
  const [flashWrong, setFlashWrong] = useState(false);

  const leftOrder = useMemo(() => shuffle(pairs.map((p, i) => ({ idx: i, text: p.left }))), [pairs, seed]);
  const rightOrder = useMemo(() => shuffle(pairs.map((p, i) => ({ idx: i, text: p.right }))), [pairs, seed]);

  const checkMatch = (l: number | null, r: number | null) => {
    if (l === null || r === null) return;
    setAttempts((a) => a + 1);
    if (l === r) {
      playCorrect(soundEnabled);
      const next = [...matched, l];
      setMatched(next);
      setLeftSel(null);
      setRightSel(null);
      if (next.length >= pairs.length) {
        playVictory(soundEnabled);
        confetti({ particleCount: 80, spread: 70, origin: { y: 0.65 } });
      }
    } else {
      playWrong(soundEnabled);
      setFlashWrong(true);
      window.setTimeout(() => {
        setFlashWrong(false);
        setLeftSel(null);
        setRightSel(null);
      }, 650);
    }
  };

  const reset = () => {
    playClick(soundEnabled);
    setSeed((s) => s + 1);
    setLeftSel(null);
    setRightSel(null);
    setMatched([]);
    setAttempts(0);
    setFlashWrong(false);
  };

  return (
    <div
      className="rounded-3xl border-2 p-5 sm:p-7 flex flex-col gap-4"
      style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm sm:text-base font-bold" style={{ color: 'var(--text-muted)' }}>
          {LABELS.matchPrompt[language]}
        </p>
        <div className="flex items-center gap-3 text-sm font-extrabold tabular-nums">
          <span style={{ color: 'var(--success)' }}>
            {LABELS.matched[language]}: {matched.length}/{pairs.length}
          </span>
          <span>
            {LABELS.attempts[language]}: {attempts}
          </span>
          <button
            type="button"
            onClick={reset}
            className="btn-tactile inline-flex items-center gap-1 rounded-xl border-2 px-3 py-1.5 text-xs font-extrabold"
            style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)' }}
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>{LABELS.restart[language]}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-2.5">
          {leftOrder.map((item) => {
            const isMatched = matched.includes(item.idx);
            const isSel = leftSel === item.idx;
            return (
              <button
                key={`l-${item.idx}`}
                type="button"
                disabled={isMatched || flashWrong}
                onClick={() => {
                  playClick(soundEnabled);
                  setLeftSel(item.idx);
                  checkMatch(item.idx, rightSel);
                }}
                className="btn-tactile rounded-2xl border-2 px-4 py-3.5 text-left font-bold text-sm sm:text-base"
                style={{
                  backgroundColor: isMatched
                    ? 'var(--success-bg)'
                    : isSel && flashWrong
                    ? 'var(--danger-bg)'
                    : isSel
                    ? 'var(--primary)'
                    : 'var(--surface-alt)',
                  borderColor: isMatched
                    ? 'var(--success)'
                    : isSel && flashWrong
                    ? 'var(--danger)'
                    : isSel
                    ? 'var(--primary-shadow)'
                    : 'var(--border)',
                  color: isMatched
                    ? 'var(--success)'
                    : isSel && !flashWrong
                    ? 'var(--primary-fg)'
                    : 'var(--text)',
                }}
              >
                {item.text}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-2.5">
          {rightOrder.map((item) => {
            const isMatched = matched.includes(item.idx);
            const isSel = rightSel === item.idx;
            return (
              <button
                key={`r-${item.idx}`}
                type="button"
                disabled={isMatched || flashWrong}
                onClick={() => {
                  playClick(soundEnabled);
                  setRightSel(item.idx);
                  checkMatch(leftSel, item.idx);
                }}
                className="btn-tactile rounded-2xl border-2 px-4 py-3.5 text-left font-bold text-sm sm:text-base"
                style={{
                  backgroundColor: isMatched
                    ? 'var(--success-bg)'
                    : isSel && flashWrong
                    ? 'var(--danger-bg)'
                    : isSel
                    ? 'var(--accent)'
                    : 'var(--surface-alt)',
                  borderColor: isMatched
                    ? 'var(--success)'
                    : isSel && flashWrong
                    ? 'var(--danger)'
                    : isSel
                    ? 'var(--accent-shadow)'
                    : 'var(--border)',
                  color: isMatched
                    ? 'var(--success)'
                    : isSel && !flashWrong
                    ? 'var(--accent-fg)'
                    : 'var(--text)',
                }}
              >
                {item.text}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* ---------------- 3. True / False Blitz ---------------- */
const TrueFalseGame: React.FC<{
  items: AiLessonGames['trueFalse'];
  language: Language;
  soundEnabled: boolean;
}> = ({ items, language, soundEnabled }) => {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const cur = items[idx];

  const handlePick = (val: boolean) => {
    if (picked !== null || !cur) return;
    setPicked(val);
    if (val === cur.isTrue) {
      playCorrect(soundEnabled);
      setScore((s) => s + 10);
    } else {
      playWrong(soundEnabled);
    }
  };

  const next = () => {
    playClick(soundEnabled);
    if (idx + 1 >= items.length) {
      setDone(true);
      playVictory(soundEnabled);
      confetti({ particleCount: 75, spread: 65, origin: { y: 0.65 } });
      return;
    }
    setIdx((i) => i + 1);
    setPicked(null);
  };

  const reset = () => {
    playClick(soundEnabled);
    setIdx(0);
    setPicked(null);
    setScore(0);
    setDone(false);
  };

  if (done) {
    return (
      <div
        className="rounded-3xl border-2 p-8 text-center flex flex-col items-center gap-4"
        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
      >
        <Trophy className="w-12 h-12 text-[#FFB020]" />
        <h3 className="font-heading text-2xl sm:text-3xl font-extrabold">{LABELS.doneTitle[language]}</h3>
        <div className="font-heading text-2xl font-black tabular-nums" style={{ color: 'var(--primary)' }}>
          {LABELS.score[language]}: {score} / {items.length * 10}
        </div>
        <button
          type="button"
          onClick={reset}
          className="btn-tactile inline-flex items-center gap-2 rounded-2xl border-b-4 px-6 py-3 font-heading text-base font-extrabold"
          style={{ backgroundColor: 'var(--primary)', borderColor: 'var(--primary-shadow)', color: 'var(--primary-fg)' }}
        >
          <RefreshCw className="w-5 h-5" />
          <span>{LABELS.restart[language]}</span>
        </button>
      </div>
    );
  }

  return (
    <div
      className="rounded-3xl border-2 p-6 sm:p-8 flex flex-col items-center text-center gap-5"
      style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
    >
      <div className="flex items-center gap-4 text-sm sm:text-base font-extrabold tabular-nums">
        <span>{idx + 1} / {items.length}</span>
        <span style={{ color: 'var(--primary)' }}>
          {LABELS.score[language]}: {score}
        </span>
      </div>

      <h3 className="font-heading text-xl sm:text-3xl font-extrabold leading-snug max-w-2xl">
        “{cur.statement}”
      </h3>

      <div className="grid grid-cols-2 gap-4 w-full max-w-md">
        <button
          type="button"
          disabled={picked !== null}
          onClick={() => handlePick(true)}
          className="btn-tactile inline-flex items-center justify-center gap-2 rounded-2xl border-b-4 py-4 font-heading text-lg font-extrabold text-white bg-emerald-600 border-emerald-800 disabled:opacity-60"
        >
          <ThumbsUp className="w-5 h-5" />
          <span>{LABELS.trueBtn[language]}</span>
        </button>
        <button
          type="button"
          disabled={picked !== null}
          onClick={() => handlePick(false)}
          className="btn-tactile inline-flex items-center justify-center gap-2 rounded-2xl border-b-4 py-4 font-heading text-lg font-extrabold text-white bg-rose-600 border-rose-800 disabled:opacity-60"
        >
          <ThumbsDown className="w-5 h-5" />
          <span>{LABELS.falseBtn[language]}</span>
        </button>
      </div>

      {picked !== null && (
        <div
          className="w-full max-w-xl rounded-2xl border-2 p-4 flex flex-col items-center gap-3"
          style={{
            backgroundColor: picked === cur.isTrue ? 'var(--success-bg)' : 'var(--danger-bg)',
            borderColor: picked === cur.isTrue ? 'var(--success)' : 'var(--danger)',
            color: picked === cur.isTrue ? 'var(--success)' : 'var(--danger)',
          }}
        >
          <div className="font-heading font-extrabold">
            {picked === cur.isTrue ? LABELS.correct[language] : LABELS.wrong[language]}
          </div>
          {cur.explanation && <p className="text-sm font-semibold">{cur.explanation}</p>}
          <button
            type="button"
            onClick={next}
            className="btn-tactile rounded-2xl border-b-4 px-5 py-2.5 font-heading text-sm font-extrabold"
            style={{ backgroundColor: 'var(--primary)', borderColor: 'var(--primary-shadow)', color: 'var(--primary-fg)' }}
          >
            {LABELS.nextQ[language]}
          </button>
        </div>
      )}
    </div>
  );
};

/* ---------------- 4. 3D Flashcards ---------------- */
const FlashcardsGame: React.FC<{
  cards: AiLessonGames['flashcards'];
  language: Language;
  soundEnabled: boolean;
}> = ({ cards, language, soundEnabled }) => {
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const card = cards[idx];
  if (!card) return null;

  const go = (nextIdx: number) => {
    playClick(soundEnabled);
    setIdx(nextIdx);
    setFlipped(false);
    setShowHint(false);
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="text-sm sm:text-base font-extrabold tabular-nums" style={{ color: 'var(--text-muted)' }}>
        {idx + 1} / {cards.length} · {LABELS.flipHint[language]}
      </div>

      <button
        type="button"
        onClick={() => {
          playClick(soundEnabled);
          setFlipped((f) => !f);
        }}
        className="relative w-full max-w-2xl min-h-[240px] sm:min-h-[280px] cursor-pointer rounded-3xl focus-visible:outline-none focus-visible:ring-4"
        style={{ perspective: '1000px' }}
      >
        <div
          className="relative h-full min-h-[240px] sm:min-h-[280px] w-full transition-transform duration-500"
          style={{
            transformStyle: 'preserve-3d',
            transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          }}
        >
          {/* Front */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center rounded-3xl border-3 p-6 sm:p-10 text-center shadow-lg"
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--primary)',
            }}
          >
            <div className="font-heading text-2xl sm:text-4xl font-extrabold leading-snug">
              {card.front}
            </div>
            {showHint && card.hint && (
              <div className="mt-4 rounded-xl px-4 py-2 text-sm font-bold" style={{ backgroundColor: 'var(--warning-bg)', color: 'var(--warning)' }}>
                {card.hint}
              </div>
            )}
          </div>

          {/* Back */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center rounded-3xl border-3 p-6 sm:p-10 text-center shadow-lg text-white bg-gradient-to-br from-emerald-600 to-teal-700 border-emerald-400"
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
          >
            <div className="font-heading text-xl sm:text-3xl font-extrabold leading-snug">
              {card.back}
            </div>
          </div>
        </div>
      </button>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          disabled={idx === 0}
          onClick={() => go(idx - 1)}
          className="btn-tactile inline-flex items-center gap-1.5 rounded-2xl border-2 px-4 py-2.5 font-heading font-extrabold disabled:opacity-40"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <ChevronLeft className="w-5 h-5" />
          <span>{LABELS.flashTab[language]}</span>
        </button>

        {card.hint && !flipped && (
          <button
            type="button"
            onClick={() => {
              playClick(soundEnabled);
              setShowHint((h) => !h);
            }}
            className="btn-tactile inline-flex items-center gap-1.5 rounded-2xl border-2 px-4 py-2.5 font-heading font-extrabold"
            style={{ backgroundColor: 'var(--warning-bg)', borderColor: 'var(--warning)', color: 'var(--warning)' }}
          >
            <HelpCircle className="w-4 h-4" />
            <span>{LABELS.showHint[language]}</span>
          </button>
        )}

        <button
          type="button"
          disabled={idx === cards.length - 1}
          onClick={() => go(idx + 1)}
          className="btn-tactile inline-flex items-center gap-1.5 rounded-2xl border-b-4 px-5 py-2.5 font-heading font-extrabold disabled:opacity-40"
          style={{ backgroundColor: 'var(--primary)', borderColor: 'var(--primary-shadow)', color: 'var(--primary-fg)' }}
        >
          <span>{LABELS.nextQ[language]}</span>
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
