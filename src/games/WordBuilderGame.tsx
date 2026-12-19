import React, { useMemo, useState } from 'react';
import { Delete, RotateCcw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getLocalizedText } from '../i18n';
import { Difficulty, GameConfig, GradeLevel } from '../types/curriculum';
import { shuffleArray } from '../utils/shuffle';
import { playClick, playCorrect, playWrong } from '../utils/sound';
import { NaturalVisual } from '../components/NaturalVisual';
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

/**
 * Splits a word into grapheme tiles keeping Uzbek digraphs/apostrophes
 * like Oʻ / Gʻ together as a single letter tile.
 */
function tokenizeWord(word: string): string[] {
  const tokens: string[] = [];
  const chars = Array.from(word.trim());
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    const next = chars[i + 1];
    if (
      (ch.toLowerCase() === 'o' || ch.toLowerCase() === 'g') &&
      next &&
      /[\u02BB\u02BC\u2018\u2019']/.test(next)
    ) {
      tokens.push(`${ch}ʻ`);
      i++;
    } else {
      tokens.push(ch);
    }
  }
  return tokens;
}

export const WordBuilderGame: React.FC<Props> = ({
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
    const all = game.wordItems ?? [];
    const limit = difficulty === 'easy' ? Math.min(5, all.length) : difficulty === 'medium' ? Math.min(7, all.length) : all.length;
    return shuffleArray(all).slice(0, limit);
  }, [game.wordItems, difficulty, seed]);

  const [index, setIndex] = useState(0);
  const [chosenIndices, setChosenIndices] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [feedback, setFeedback] = useState<{ type: 'correct' | 'wrong'; message: string } | null>(null);
  const [finished, setFinished] = useState(false);

  const current = items[index];

  const { targetTokens, scrambledTokens } = useMemo(() => {
    if (!current) return { targetTokens: [], scrambledTokens: [] };
    const tokens = tokenizeWord(current.word);
    const indexed = tokens.map((ch, idx) => ({ ch, id: idx }));
    return {
      targetTokens: tokens,
      scrambledTokens: shuffleArray(indexed),
    };
  }, [current]);

  const restart = () => {
    setSeed((s) => s + 1);
    setIndex(0);
    setChosenIndices([]);
    setScore(0);
    setMistakes(0);
    setFeedback(null);
    setFinished(false);
  };

  const builtString = chosenIndices.map((idx) => scrambledTokens[idx]?.ch ?? '').join('');
  const targetString = targetTokens.join('');

  const handlePickTile = (tileIdx: number) => {
    if (!current || chosenIndices.includes(tileIdx) || finished) return;
    playClick(soundEnabled);
    const nextChosen = [...chosenIndices, tileIdx];
    setChosenIndices(nextChosen);

    if (nextChosen.length === targetTokens.length) {
      const assembled = nextChosen.map((i) => scrambledTokens[i]?.ch ?? '').join('');
      if (assembled === targetString) {
        playCorrect(soundEnabled);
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
            setChosenIndices([]);
            setFeedback(null);
          }
        }, 1050);
      } else {
        playWrong(soundEnabled);
        setMistakes((m) => m + 1);
        setFeedback({
          type: 'wrong',
          message: `${t.games.gentleTryAgain} ${getLocalizedText(current.hint, lang)}`,
        });
        window.setTimeout(() => {
          setChosenIndices([]);
        }, 700);
      }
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
      hintText={current ? getLocalizedText(current.hint, lang) : undefined}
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
            <div
              className="w-full rounded-3xl border-2 p-5 text-center"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              {current.visualEmoji && (
                <div className="mb-3 flex justify-center">
                  <NaturalVisual token={current.visualEmoji} size="xl" />
                </div>
              )}
              <p className="font-heading text-xl sm:text-2xl font-extrabold">
                {getLocalizedText(current.clue, lang)}
              </p>

              {/* Answer slots */}
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                {targetTokens.map((_, slotIdx) => {
                  const chosenTileIdx = chosenIndices[slotIdx];
                  const letter = chosenTileIdx !== undefined ? scrambledTokens[chosenTileIdx]?.ch : '';
                  return (
                    <span
                      key={slotIdx}
                      className={`inline-flex items-center justify-center rounded-2xl border-2 font-heading font-extrabold ${
                        whiteboard ? 'h-16 w-16 text-2xl' : 'h-12 w-12 sm:h-14 sm:w-14 text-xl'
                      }`}
                      style={{
                        backgroundColor: letter ? 'var(--primary)' : 'var(--surface-alt)',
                        borderColor: letter ? 'var(--primary-shadow)' : 'var(--border)',
                        color: letter ? 'var(--primary-fg)' : 'var(--text-muted)',
                      }}
                    >
                      {letter || '_'}
                    </span>
                  );
                })}
              </div>

              {builtString.length > 0 && (
                <div className="mt-3 flex justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      playClick(soundEnabled);
                      setChosenIndices((c) => c.slice(0, -1));
                    }}
                    className="inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-bold min-h-[40px]"
                    style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)' }}
                  >
                    <Delete className="w-4 h-4" />
                    <span>{t.games.robotCommands.undo}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playClick(soundEnabled);
                      setChosenIndices([]);
                    }}
                    className="inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-bold min-h-[40px]"
                    style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)' }}
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>{t.games.clearWord}</span>
                  </button>
                </div>
              )}
            </div>

            {/* Letter keyboard */}
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {scrambledTokens.map((tile, tileIdx) => {
                const used = chosenIndices.includes(tileIdx);
                return (
                  <button
                    key={`${current.id}-${tileIdx}`}
                    type="button"
                    disabled={used}
                    onClick={() => handlePickTile(tileIdx)}
                    className={`btn-tactile rounded-2xl border-2 border-b-4 font-heading font-extrabold transition-all disabled:opacity-30 ${
                      whiteboard ? 'h-16 min-w-[64px] px-4 text-2xl' : 'h-13 min-w-[52px] px-3.5 text-xl'
                    }`}
                    style={{
                      backgroundColor: 'var(--surface)',
                      borderColor: 'var(--border)',
                      color: 'var(--text)',
                    }}
                  >
                    {tile.ch}
                  </button>
                );
              })}
            </div>
          </div>
        )
      )}
    </GameShell>
  );
};
