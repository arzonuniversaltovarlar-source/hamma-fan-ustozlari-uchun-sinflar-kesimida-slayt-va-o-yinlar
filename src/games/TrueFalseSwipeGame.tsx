import React, { useMemo, useRef, useState } from 'react';
import { Check, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { getLocalizedText } from '../i18n';
import { Difficulty, GameConfig, GradeLevel } from '../types/curriculum';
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

export const TrueFalseSwipeGame: React.FC<Props> = ({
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

  const items = useMemo(() => {
    const all = game.trueFalseItems ?? [];
    const count = difficulty === 'easy' ? Math.min(5, all.length) : difficulty === 'medium' ? Math.min(7, all.length) : all.length;
    return shuffleArray(all).slice(0, count);
  }, [game.trueFalseItems, difficulty, seed]);

  const [index, setIndex] = useState(0);
  const [dragX, setDragX] = useState(0);
  const startX = useRef<number | null>(null);
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [locked, setLocked] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'correct' | 'wrong'; message: string } | null>(null);
  const [finished, setFinished] = useState(false);

  const current = items[index];

  const restart = () => {
    setSeed((s) => s + 1);
    setIndex(0);
    setDragX(0);
    setScore(0);
    setMistakes(0);
    setLocked(false);
    setFeedback(null);
    setFinished(false);
  };

  const answer = (choice: boolean) => {
    if (!current || locked || finished) return;
    if (choice === current.isTrue) {
      playCorrect(soundEnabled);
      setLocked(true);
      setScore((s) => s + 10);
      setFeedback({
        type: 'correct',
        message: `${t.games.correctPraise[index % t.games.correctPraise.length]} ${getLocalizedText(current.explanation, lang)}`,
      });
      window.setTimeout(() => {
        if (index + 1 >= items.length) {
          const stars = mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;
          setFinished(true);
          onComplete(stars);
        } else {
          setIndex((i) => i + 1);
          setDragX(0);
          setLocked(false);
          setFeedback(null);
        }
      }, 1000);
    } else {
      playWrong(soundEnabled);
      setMistakes((m) => m + 1);
      setDragX(0);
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
      progressLabel={`${Math.min(index + 1, items.length)}/${items.length}`}
      hintText={current?.hint ? getLocalizedText(current.hint, lang) : getLocalizedText(current?.explanation ?? game.instruction, lang)}
      onRestart={restart}
      onExit={onExit}
      feedback={feedback}
      finished={finished}
    >
      {finished ? (
        <GameFinishModal
          stars={starsEarned}
          score={score}
          maxScore={items.length * 10}
          hasNextGame={hasNextGame}
          onRetry={restart}
          onNextGame={onNextGame}
          onExit={onExit}
          hideMascot={grade >= 7}
        />
      ) : (
        current && (
          <div className="flex flex-col items-center gap-4 max-w-2xl w-full mx-auto">
            <p className="text-xs sm:text-sm font-bold text-center" style={{ color: 'var(--text-muted)' }}>
              {t.games.swipeHint}
            </p>

            <motion.div
              onPointerDown={(e) => {
                if (locked) return;
                e.currentTarget.setPointerCapture(e.pointerId);
                startX.current = e.clientX;
              }}
              onPointerMove={(e) => {
                if (startX.current === null || locked) return;
                setDragX(Math.max(-140, Math.min(140, e.clientX - startX.current)));
              }}
              onPointerUp={() => {
                if (startX.current === null) return;
                startX.current = null;
                if (dragX > 70) {
                  answer(true);
                } else if (dragX < -70) {
                  answer(false);
                } else {
                  setDragX(0);
                }
              }}
              animate={{ x: dragX, rotate: dragX * 0.04 }}
              className="touch-none select-none w-full rounded-3xl border-2 p-6 sm:p-8 text-center cursor-grab active:cursor-grabbing"
              style={{
                backgroundColor:
                  dragX > 45
                    ? 'var(--success-bg)'
                    : dragX < -45
                    ? 'var(--danger-bg)'
                    : 'var(--surface)',
                borderColor: 'var(--border)',
                boxShadow: 'var(--notebook-shadow)',
              }}
            >
              <p className={`font-heading font-extrabold ${whiteboard ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'}`}>
                {getLocalizedText(current.statement, lang)}
              </p>
            </motion.div>

            <div className="grid grid-cols-2 gap-4 w-full">
              <button
                type="button"
                disabled={locked}
                onClick={() => answer(false)}
                className="btn-tactile inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-b-4 px-5 py-4 font-heading text-lg sm:text-xl font-extrabold"
                style={{
                  backgroundColor: 'var(--danger-bg)',
                  borderColor: 'var(--danger)',
                  color: 'var(--danger)',
                }}
              >
                <X className="w-6 h-6" />
                <span>{t.games.falseBtn}</span>
              </button>

              <button
                type="button"
                disabled={locked}
                onClick={() => answer(true)}
                className="btn-tactile inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-b-4 px-5 py-4 font-heading text-lg sm:text-xl font-extrabold"
                style={{
                  backgroundColor: 'var(--success-bg)',
                  borderColor: 'var(--success)',
                  color: 'var(--success)',
                }}
              >
                <Check className="w-6 h-6" />
                <span>{t.games.trueBtn}</span>
              </button>
            </div>
          </div>
        )
      )}
    </GameShell>
  );
};
