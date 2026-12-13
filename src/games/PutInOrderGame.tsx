import React, { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getLocalizedText } from '../i18n';
import { Difficulty, GameConfig, GradeLevel, OrderItem } from '../types/curriculum';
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

export const PutInOrderGame: React.FC<Props> = ({
  game,
  grade,
  hasNextGame,
  onComplete,
  onNextGame,
  onExit,
}) => {
  const { lang, soundEnabled, whiteboard, t } = useApp();
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [seed, setSeed] = useState(0);

  const puzzles = useMemo(() => {
    const all = game.orderPuzzles ?? [];
    const limit = difficulty === 'easy' ? Math.min(2, all.length) : difficulty === 'medium' ? Math.min(3, all.length) : all.length;
    return shuffleArray(all).slice(0, limit);
  }, [game.orderPuzzles, difficulty, seed]);

  const [pIndex, setPIndex] = useState(0);
  const current = puzzles[pIndex];

  const [ordered, setOrdered] = useState<OrderItem[]>(() => {
    if (!current) return [];
    let sh = shuffleArray(current.items);
    if (sh.every((item, idx) => item.id === current.items[idx].id) && sh.length > 1) {
      [sh[0], sh[1]] = [sh[1], sh[0]];
    }
    return sh;
  });

  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [locked, setLocked] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'correct' | 'wrong'; message: string } | null>(null);
  const [finished, setFinished] = useState(false);

  const loadPuzzle = (nextIdx: number, nextPuzzles = puzzles) => {
    const target = nextPuzzles[nextIdx];
    if (!target) return;
    let sh = shuffleArray(target.items);
    if (sh.every((item, idx) => item.id === target.items[idx].id) && sh.length > 1) {
      [sh[0], sh[1]] = [sh[1], sh[0]];
    }
    setOrdered(sh);
    setSelectedIdx(null);
    setLocked(false);
    setFeedback(null);
  };

  const restart = () => {
    const nextSeed = seed + 1;
    setSeed(nextSeed);
    setPIndex(0);
    setScore(0);
    setMistakes(0);
    setFinished(false);
    const first = puzzles[0];
    if (first) {
      let sh = shuffleArray(first.items);
      if (sh.every((item, idx) => item.id === first.items[idx].id) && sh.length > 1) {
        [sh[0], sh[1]] = [sh[1], sh[0]];
      }
      setOrdered(sh);
    }
    setSelectedIdx(null);
    setLocked(false);
    setFeedback(null);
  };

  const moveItem = (idx: number, delta: -1 | 1) => {
    if (locked || finished) return;
    const targetIdx = idx + delta;
    if (targetIdx < 0 || targetIdx >= ordered.length) return;
    playClick(soundEnabled);
    const next = [...ordered];
    [next[idx], next[targetIdx]] = [next[targetIdx], next[idx]];
    setOrdered(next);
    setSelectedIdx(null);
  };

  const handleRowTap = (idx: number) => {
    if (locked || finished) return;
    playClick(soundEnabled);
    if (selectedIdx === null) {
      setSelectedIdx(idx);
    } else if (selectedIdx === idx) {
      setSelectedIdx(null);
    } else {
      const next = [...ordered];
      [next[selectedIdx], next[idx]] = [next[idx], next[selectedIdx]];
      setOrdered(next);
      setSelectedIdx(null);
    }
  };

  const checkOrder = () => {
    if (!current || locked || finished) return;
    const isCorrect = ordered.every((item, idx) => item.id === current.items[idx].id);
    if (isCorrect) {
      playCorrect(soundEnabled);
      setLocked(true);
      setScore((s) => s + 10);
      setFeedback({
        type: 'correct',
        message: `${t.games.correctPraise[pIndex % t.games.correctPraise.length]} ${getLocalizedText(current.explanation, lang)}`,
      });
      window.setTimeout(() => {
        if (pIndex + 1 >= puzzles.length) {
          const stars = mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;
          setFinished(true);
          onComplete(stars);
        } else {
          const nextIdx = pIndex + 1;
          setPIndex(nextIdx);
          loadPuzzle(nextIdx);
        }
      }, 1150);
    } else {
      playWrong(soundEnabled);
      setMistakes((m) => m + 1);
      setFeedback({
        type: 'wrong',
        message: `${t.games.gentleTryAgain} ${getLocalizedText(current.explanation, lang)}`,
      });
    }
  };

  const starsEarned = mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;

  return (
    <GameShell
      title={getLocalizedText(game.title, lang)}
      instruction={getLocalizedText(game.instruction, lang)}
      grade={grade}
      difficulty={difficulty}
      onDifficultyChange={(d) => {
        setDifficulty(d);
        restart();
      }}
      score={score}
      progressLabel={`${Math.min(pIndex + 1, puzzles.length)}/${puzzles.length}`}
      hintText={current?.hint ? getLocalizedText(current.hint, lang) : getLocalizedText(current?.explanation ?? game.instruction, lang)}
      onRestart={restart}
      onExit={onExit}
      feedback={feedback}
      finished={finished}
      bottomAction={
        <button
          type="button"
          onClick={checkOrder}
          disabled={locked}
          className="btn-tactile inline-flex items-center gap-1.5 rounded-xl border-b-4 px-5 py-2 font-heading text-sm sm:text-base font-extrabold"
          style={{
            backgroundColor: 'var(--primary)',
            borderColor: 'var(--primary-shadow)',
            color: 'var(--primary-fg)',
          }}
        >
          <Check className="w-4 h-4" />
          <span>{t.games.check}</span>
        </button>
      }
    >
      {finished ? (
        <GameFinishModal
          stars={starsEarned}
          score={score}
          maxScore={puzzles.length * 10}
          hasNextGame={hasNextGame}
          onRetry={restart}
          onNextGame={onNextGame}
          onExit={onExit}
          hideMascot={grade >= 7}
        />
      ) : (
        current && (
          <div className="flex flex-col gap-3 max-w-2xl w-full mx-auto">
            <h2 className="font-heading text-lg sm:text-2xl font-extrabold text-center">
              {getLocalizedText(current.prompt, lang)}
            </h2>

            <div className="flex flex-col gap-2.5">
              {ordered.map((item, idx) => {
                const isSelected = selectedIdx === idx;
                return (
                  <div
                    key={item.id}
                    className={`flex items-center justify-between gap-2 rounded-2xl border-2 px-3.5 py-2.5 transition-all ${
                      isSelected ? 'ring-3 ring-[var(--accent)]' : ''
                    }`}
                    style={{
                      backgroundColor: 'var(--surface)',
                      borderColor: isSelected ? 'var(--primary)' : 'var(--border)',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => handleRowTap(idx)}
                      className={`flex-1 flex items-center gap-3 text-left font-bold ${
                        whiteboard ? 'text-lg sm:text-xl' : 'text-sm sm:text-base'
                      }`}
                    >
                      <span
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-heading font-extrabold tabular-nums"
                        style={{ backgroundColor: 'var(--surface-alt)', color: 'var(--primary)' }}
                      >
                        {idx + 1}
                      </span>
                      <span>{getLocalizedText(item.label, lang)}</span>
                    </button>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => moveItem(idx, -1)}
                        disabled={idx === 0 || locked}
                        aria-label={t.games.orderMoveUp}
                        className="rounded-xl border p-2 disabled:opacity-30 min-h-[44px] min-w-[44px] flex items-center justify-center"
                        style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)' }}
                      >
                        <ArrowUp className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveItem(idx, 1)}
                        disabled={idx === ordered.length - 1 || locked}
                        aria-label={t.games.orderMoveDown}
                        className="rounded-xl border p-2 disabled:opacity-30 min-h-[44px] min-w-[44px] flex items-center justify-center"
                        style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)' }}
                      >
                        <ArrowDown className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )
      )}
    </GameShell>
  );
};
