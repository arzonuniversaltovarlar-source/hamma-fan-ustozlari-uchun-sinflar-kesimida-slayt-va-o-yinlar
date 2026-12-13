import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { getLocalizedText } from '../i18n';
import { Difficulty, GameConfig, GradeLevel, LocalizedText } from '../types/curriculum';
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

interface CardItem {
  uid: string;
  pairId: string;
  text: LocalizedText;
}

export const MemoryCardsGame: React.FC<Props> = ({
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

  const { cards, totalPairs } = useMemo(() => {
    const all = game.pairs ?? [];
    const pairCount =
      difficulty === 'easy'
        ? Math.min(4, all.length)
        : difficulty === 'medium'
        ? Math.min(6, all.length)
        : Math.min(8, all.length);
    const chosen = shuffleArray(all).slice(0, pairCount);
    const deck: CardItem[] = [];
    chosen.forEach((p) => {
      deck.push({ uid: `${p.id}-a`, pairId: p.id, text: p.left });
      deck.push({ uid: `${p.id}-b`, pairId: p.id, text: p.right });
    });
    return { cards: shuffleArray(deck), totalPairs: chosen.length };
  }, [game.pairs, difficulty, seed]);

  const [flippedIds, setFlippedIds] = useState<string[]>([]);
  const [matchedPairIds, setMatchedPairIds] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);
  const [finished, setFinished] = useState(false);

  const restart = () => {
    setSeed((s) => s + 1);
    setFlippedIds([]);
    setMatchedPairIds([]);
    setMoves(0);
    setLocked(false);
    setFinished(false);
  };

  const handleFlip = (card: CardItem) => {
    if (locked || finished) return;
    if (flippedIds.includes(card.uid) || matchedPairIds.includes(card.pairId)) return;

    playClick(soundEnabled);
    const nextFlipped = [...flippedIds, card.uid];
    setFlippedIds(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      const first = cards.find((c) => c.uid === nextFlipped[0]);
      const second = card;
      if (first && first.pairId === second.pairId) {
        playCorrect(soundEnabled);
        const nextMatched = [...matchedPairIds, first.pairId];
        setMatchedPairIds(nextMatched);
        setFlippedIds([]);
        if (nextMatched.length >= totalPairs) {
          const stars = moves + 1 <= totalPairs + 3 ? 3 : moves + 1 <= totalPairs + 7 ? 2 : 1;
          window.setTimeout(() => {
            setFinished(true);
            onComplete(stars);
          }, 550);
        }
      } else {
        setLocked(true);
        window.setTimeout(() => {
          playWrong(soundEnabled);
          setFlippedIds([]);
          setLocked(false);
        }, 780);
      }
    }
  };

  const starsEarned = moves <= totalPairs + 3 ? 3 : moves <= totalPairs + 7 ? 2 : 1;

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
      score={matchedPairIds.length * 10}
      progressLabel={`${matchedPairIds.length}/${totalPairs} · ${t.games.memoryMoves}: ${moves}`}
      onRestart={restart}
      onExit={onExit}
      finished={finished}
    >
      {finished ? (
        <GameFinishModal
          stars={starsEarned}
          score={totalPairs * 10}
          maxScore={totalPairs * 10}
          hasNextGame={hasNextGame}
          onRetry={restart}
          onNextGame={onNextGame}
          onExit={onExit}
          hideMascot={grade >= 7}
        />
      ) : (
        <div
          className={`grid gap-2.5 sm:gap-3.5 max-w-4xl w-full mx-auto ${
            cards.length <= 8 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-3 sm:grid-cols-4'
          }`}
        >
          {cards.map((card) => {
            const isFlipped = flippedIds.includes(card.uid) || matchedPairIds.includes(card.pairId);
            const isMatched = matchedPairIds.includes(card.pairId);
            return (
              <motion.button
                key={card.uid}
                type="button"
                onClick={() => handleFlip(card)}
                whileTap={{ scale: 0.96 }}
                className={`btn-tactile flex items-center justify-center rounded-2xl border-2 border-b-4 p-3 text-center font-heading font-extrabold transition-colors ${
                  whiteboard ? 'min-h-[100px] text-lg sm:text-2xl' : 'min-h-[82px] sm:min-h-[96px] text-base sm:text-lg'
                }`}
                style={{
                  backgroundColor: isMatched
                    ? 'var(--success-bg)'
                    : isFlipped
                    ? 'var(--surface)'
                    : 'var(--primary)',
                  borderColor: isMatched
                    ? 'var(--success)'
                    : isFlipped
                    ? 'var(--primary)'
                    : 'var(--primary-shadow)',
                  color: isMatched
                    ? 'var(--success)'
                    : isFlipped
                    ? 'var(--text)'
                    : 'var(--primary-fg)',
                }}
                aria-pressed={isFlipped}
              >
                {isFlipped ? (
                  <span>{getLocalizedText(card.text, lang)}</span>
                ) : (
                  <span className="text-2xl sm:text-3xl opacity-90" aria-hidden="true">?</span>
                )}
              </motion.button>
            );
          })}
        </div>
      )}
    </GameShell>
  );
};
