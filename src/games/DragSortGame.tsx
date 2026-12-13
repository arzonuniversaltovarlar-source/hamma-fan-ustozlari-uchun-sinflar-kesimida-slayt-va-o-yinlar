import React, { useMemo, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import { getLocalizedText } from '../i18n';
import { Difficulty, DragSortCard, GameConfig, GradeLevel } from '../types/curriculum';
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

export const DragSortGame: React.FC<Props> = ({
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

  const baskets = game.baskets ?? [];
  const cards = useMemo(() => {
    const all = game.sortCards ?? [];
    const count =
      difficulty === 'easy'
        ? Math.min(6, all.length)
        : difficulty === 'medium'
        ? Math.min(8, all.length)
        : all.length;
    return shuffleArray(all).slice(0, count);
  }, [game.sortCards, difficulty, seed]);

  const [placedIds, setPlacedIds] = useState<Record<string, string[]>>({});
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [draggingCard, setDraggingCard] = useState<{ id: string; x: number; y: number } | null>(null);
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [feedback, setFeedback] = useState<{ type: 'correct' | 'wrong'; message: string } | null>(null);
  const [finished, setFinished] = useState(false);

  const basketRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const remainingCards = useMemo(() => {
    const placedSet = new Set(Object.values(placedIds).flat());
    return cards.filter((c) => !placedSet.has(c.id));
  }, [cards, placedIds]);

  const restart = () => {
    setSeed((s) => s + 1);
    setPlacedIds({});
    setSelectedCardId(null);
    setDraggingCard(null);
    setScore(0);
    setMistakes(0);
    setFeedback(null);
    setFinished(false);
  };

  const tryPlaceCard = (card: DragSortCard, basketId: string) => {
    if (finished) return;
    if (card.basketId === basketId) {
      playCorrect(soundEnabled);
      const nextPlaced = {
        ...placedIds,
        [basketId]: [...(placedIds[basketId] ?? []), card.id],
      };
      setPlacedIds(nextPlaced);
      setSelectedCardId(null);
      setScore((s) => s + 10);
      setFeedback({
        type: 'correct',
        message: `${t.games.correctPraise[0]} ${getLocalizedText(card.explanation, lang)}`,
      });

      const totalPlaced = Object.values(nextPlaced).flat().length;
      if (totalPlaced >= cards.length) {
        const stars = mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;
        window.setTimeout(() => {
          setFinished(true);
          onComplete(stars);
        }, 700);
      }
    } else {
      playWrong(soundEnabled);
      setMistakes((m) => m + 1);
      setSelectedCardId(null);
      setFeedback({
        type: 'wrong',
        message: `${t.games.gentleTryAgain} ${getLocalizedText(card.explanation, lang)}`,
      });
    }
  };

  const handleCardPointerDown = (e: React.PointerEvent<HTMLButtonElement>, cardId: string) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDraggingCard({ id: cardId, x: e.clientX, y: e.clientY });
  };

  const handleCardPointerMove = (e: React.PointerEvent<HTMLButtonElement>, cardId: string) => {
    if (!draggingCard || draggingCard.id !== cardId) return;
    setDraggingCard({ id: cardId, x: e.clientX, y: e.clientY });
  };

  const handleCardPointerUp = (e: React.PointerEvent<HTMLButtonElement>, card: DragSortCard) => {
    if (!draggingCard || draggingCard.id !== card.id) return;
    const { clientX, clientY } = e;
    setDraggingCard(null);

    // Check if dropped inside any basket bounding box
    for (const basket of baskets) {
      const el = basketRefs.current[basket.id];
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (
        clientX >= rect.left &&
        clientX <= rect.right &&
        clientY >= rect.top &&
        clientY <= rect.bottom
      ) {
        tryPlaceCard(card, basket.id);
        return;
      }
    }
  };

  const draggedCardObj = draggingCard ? cards.find((c) => c.id === draggingCard.id) : null;
  const placedCount = cards.length - remainingCards.length;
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
      progressLabel={`${placedCount}/${cards.length}`}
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
          maxScore={cards.length * 10}
          hasNextGame={hasNextGame}
          onRetry={restart}
          onNextGame={onNextGame}
          onExit={onExit}
          hideMascot={grade >= 7}
        />
      ) : (
        <div className="flex flex-col gap-4 max-w-4xl w-full mx-auto">
          <p className="text-center text-xs sm:text-sm font-bold" style={{ color: 'var(--text-muted)' }}>
            {t.games.tapToPlaceHint}
          </p>

          {/* Cards tray */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 min-h-[84px] rounded-2xl border-2 border-dashed p-3" style={{ borderColor: 'var(--border)' }}>
            {remainingCards.map((card) => {
              const isSelected = selectedCardId === card.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  onPointerDown={(e) => handleCardPointerDown(e, card.id)}
                  onPointerMove={(e) => handleCardPointerMove(e, card.id)}
                  onPointerUp={(e) => handleCardPointerUp(e, card)}
                  onClick={() => {
                    playClick(soundEnabled);
                    setSelectedCardId((prev) => (prev === card.id ? null : card.id));
                  }}
                  className={`btn-tactile touch-none select-none rounded-2xl border-2 border-b-4 px-4 py-2.5 font-heading font-extrabold transition-all ${
                    whiteboard ? 'text-lg sm:text-2xl min-h-[64px]' : 'text-base sm:text-lg min-h-[50px]'
                  } ${isSelected ? 'ring-4 ring-[var(--accent)] scale-105' : ''}`}
                  style={{
                    backgroundColor: isSelected ? 'var(--primary)' : 'var(--surface)',
                    borderColor: isSelected ? 'var(--primary-shadow)' : 'var(--border)',
                    color: isSelected ? 'var(--primary-fg)' : 'var(--text)',
                  }}
                >
                  {getLocalizedText(card.label, lang)}
                </button>
              );
            })}
          </div>

          {/* Baskets */}
          <div
            className={`grid gap-3 ${
              baskets.length === 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-3'
            }`}
          >
            {baskets.map((basket) => {
              const itemsInBasket = (placedIds[basket.id] ?? [])
                .map((id) => cards.find((c) => c.id === id))
                .filter(Boolean) as DragSortCard[];
              return (
                <button
                  key={basket.id}
                  ref={(el) => {
                    basketRefs.current[basket.id] = el;
                  }}
                  type="button"
                  onClick={() => {
                    if (!selectedCardId) return;
                    const card = cards.find((c) => c.id === selectedCardId);
                    if (card) tryPlaceCard(card, basket.id);
                  }}
                  className={`flex flex-col items-center gap-2 rounded-3xl border-3 p-4 transition-all text-left min-h-[120px] ${
                    selectedCardId ? 'ring-2 ring-[var(--accent)]' : ''
                  }`}
                  style={{
                    backgroundColor: 'var(--surface)',
                    borderColor: basket.color,
                  }}
                >
                  <span
                    className="rounded-xl px-4 py-1.5 font-heading text-base sm:text-lg font-extrabold text-white"
                    style={{ backgroundColor: basket.color }}
                  >
                    {getLocalizedText(basket.label, lang)}
                  </span>

                  <div className="flex flex-wrap justify-center gap-1.5 mt-1">
                    {itemsInBasket.map((item) => (
                      <span
                        key={item.id}
                        className="rounded-lg px-2.5 py-1 text-xs sm:text-sm font-bold"
                        style={{ backgroundColor: 'var(--success-bg)', color: 'var(--success)' }}
                      >
                        {getLocalizedText(item.label, lang)}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Floating pointer-drag preview */}
          {draggingCard && draggedCardObj && (
            <div
              className="fixed z-50 pointer-events-none rounded-2xl border-2 px-4 py-2 font-heading text-lg font-extrabold shadow-xl"
              style={{
                left: draggingCard.x - 50,
                top: draggingCard.y - 30,
                backgroundColor: 'var(--primary)',
                borderColor: 'var(--primary-shadow)',
                color: 'var(--primary-fg)',
              }}
            >
              {getLocalizedText(draggedCardObj.label, lang)}
            </div>
          )}
        </div>
      )}
    </GameShell>
  );
};
