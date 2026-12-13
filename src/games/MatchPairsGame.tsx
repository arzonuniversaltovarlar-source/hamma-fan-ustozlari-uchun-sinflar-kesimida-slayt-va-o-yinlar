import React, { useMemo, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getLocalizedText } from '../i18n';
import { Difficulty, GameConfig, GradeLevel } from '../types/curriculum';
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

export const MatchPairsGame: React.FC<Props> = ({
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

  const activePairs = useMemo(() => {
    const all = game.pairs ?? [];
    const limit = difficulty === 'easy' ? Math.min(5, all.length) : difficulty === 'medium' ? Math.min(6, all.length) : all.length;
    return shuffleArray(all).slice(0, limit);
  }, [game.pairs, difficulty, seed]);

  const leftList = useMemo(() => shuffleArray(activePairs), [activePairs]);
  const rightList = useMemo(() => shuffleArray(activePairs), [activePairs]);

  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<{ type: 'correct' | 'wrong'; message: string } | null>(null);
  const [finished, setFinished] = useState(false);

  const restart = () => {
    setSeed((s) => s + 1);
    setSelectedLeft(null);
    setMatchedIds([]);
    setMistakes(0);
    setScore(0);
    setFeedback(null);
    setFinished(false);
  };

  const handleRightClick = (rightPairId: string) => {
    if (!selectedLeft || matchedIds.includes(rightPairId) || finished) return;
    if (selectedLeft === rightPairId) {
      playCorrect(soundEnabled);
      const nextMatched = [...matchedIds, rightPairId];
      setMatchedIds(nextMatched);
      setSelectedLeft(null);
      setScore((s) => s + 10);
      setFeedback({ type: 'correct', message: t.games.correctPraise[nextMatched.length % t.games.correctPraise.length] });

      if (nextMatched.length >= activePairs.length) {
        const stars = mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;
        window.setTimeout(() => {
          setFinished(true);
          onComplete(stars);
        }, 650);
      }
    } else {
      playWrong(soundEnabled);
      setMistakes((m) => m + 1);
      setSelectedLeft(null);
      setFeedback({ type: 'wrong', message: t.games.tryAgain });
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
      progressLabel={`${matchedIds.length}/${activePairs.length}`}
      hintText={t.games.tapToPlaceHint}
      onRestart={restart}
      onExit={onExit}
      feedback={feedback}
      finished={finished}
    >
      {finished ? (
        <GameFinishModal
          stars={starsEarned}
          score={score}
          maxScore={activePairs.length * 10}
          hasNextGame={hasNextGame}
          onRetry={restart}
          onNextGame={onNextGame}
          onExit={onExit}
          hideMascot={grade >= 7}
        />
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-5 max-w-4xl w-full mx-auto">
          <div className="flex flex-col gap-2.5">
            {leftList.map((pair) => {
              const matched = matchedIds.includes(pair.id);
              const selected = selectedLeft === pair.id;
              return (
                <button
                  key={`l-${pair.id}`}
                  type="button"
                  disabled={matched}
                  onClick={() => {
                    playClick(soundEnabled);
                    setSelectedLeft(pair.id);
                  }}
                  className={`btn-tactile flex items-center justify-between gap-2 rounded-2xl border-2 px-4 py-3 text-left font-bold transition-all ${
                    whiteboard ? 'text-lg sm:text-xl min-h-[64px]' : 'text-sm sm:text-base min-h-[52px]'
                  }`}
                  style={{
                    backgroundColor: matched
                      ? 'var(--success-bg)'
                      : selected
                      ? 'var(--primary)'
                      : 'var(--surface)',
                    borderColor: matched
                      ? 'var(--success)'
                      : selected
                      ? 'var(--primary-shadow)'
                      : 'var(--border)',
                    color: matched
                      ? 'var(--success)'
                      : selected
                      ? 'var(--primary-fg)'
                      : 'var(--text)',
                  }}
                >
                  <span>{getLocalizedText(pair.left, lang)}</span>
                  {matched && <CheckCircle2 className="w-5 h-5 shrink-0" />}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-2.5">
            {rightList.map((pair) => {
              const matched = matchedIds.includes(pair.id);
              return (
                <button
                  key={`r-${pair.id}`}
                  type="button"
                  disabled={matched || !selectedLeft}
                  onClick={() => handleRightClick(pair.id)}
                  className={`btn-tactile flex items-center justify-between gap-2 rounded-2xl border-2 px-4 py-3 text-left font-bold transition-all ${
                    whiteboard ? 'text-lg sm:text-xl min-h-[64px]' : 'text-sm sm:text-base min-h-[52px]'
                  } ${!matched && selectedLeft ? 'ring-2 ring-[var(--accent)]/40' : ''}`}
                  style={{
                    backgroundColor: matched ? 'var(--success-bg)' : 'var(--surface-alt)',
                    borderColor: matched ? 'var(--success)' : 'var(--border)',
                    color: matched ? 'var(--success)' : 'var(--text)',
                  }}
                >
                  <span>{getLocalizedText(pair.right, lang)}</span>
                  {matched && <CheckCircle2 className="w-5 h-5 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </GameShell>
  );
};
