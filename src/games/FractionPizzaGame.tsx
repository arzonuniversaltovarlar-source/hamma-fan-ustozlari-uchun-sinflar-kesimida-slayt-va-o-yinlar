import React, { useMemo, useState } from 'react';
import { Check } from 'lucide-react';
import { MEDIA_ASSETS } from '../assets/media';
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

export const FractionPizzaGame: React.FC<Props> = ({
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
    const all = game.fractionPuzzles ?? [];
    const limit = difficulty === 'easy' ? Math.min(3, all.length) : all.length;
    return shuffleArray(all).slice(0, limit);
  }, [game.fractionPuzzles, difficulty, seed]);

  const [pIndex, setPIndex] = useState(0);
  const [selectedSlices, setSelectedSlices] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [locked, setLocked] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'correct' | 'wrong'; message: string } | null>(null);
  const [finished, setFinished] = useState(false);

  const current = puzzles[pIndex];

  const restart = () => {
    setSeed((s) => s + 1);
    setPIndex(0);
    setSelectedSlices([]);
    setScore(0);
    setMistakes(0);
    setLocked(false);
    setFeedback(null);
    setFinished(false);
  };

  const toggleSlice = (sliceIdx: number) => {
    if (locked || finished) return;
    playClick(soundEnabled);
    setSelectedSlices((prev) =>
      prev.includes(sliceIdx) ? prev.filter((s) => s !== sliceIdx) : [...prev, sliceIdx]
    );
  };

  const checkFraction = () => {
    if (!current || locked || finished) return;
    if (selectedSlices.length === current.numerator) {
      playCorrect(soundEnabled);
      setLocked(true);
      setScore((s) => s + 10);
      setFeedback({
        type: 'correct',
        message: `${t.games.correctPraise[pIndex % t.games.correctPraise.length]} ${getLocalizedText(current.explanation, lang)}`,
      });
      window.setTimeout(() => {
        if (pIndex + 1 >= puzzles.length) {
          const stars = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
          setFinished(true);
          onComplete(stars);
        } else {
          setPIndex((i) => i + 1);
          setSelectedSlices([]);
          setLocked(false);
          setFeedback(null);
        }
      }, 1000);
    } else {
      playWrong(soundEnabled);
      setMistakes((m) => m + 1);
      setFeedback({
        type: 'wrong',
        message: `${t.games.gentleTryAgain} ${getLocalizedText(current.explanation, lang)}`,
      });
    }
  };

  const starsEarned = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
  const cx = 150;
  const cy = 150;
  const sliceR = 122;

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
      hintText={current ? getLocalizedText(current.explanation, lang) : undefined}
      onRestart={restart}
      onExit={onExit}
      feedback={feedback}
      finished={finished}
      bottomAction={
        <button
          type="button"
          onClick={checkFraction}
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
          <div className="flex flex-col items-center gap-3 max-w-xl w-full mx-auto text-center">
            <h2 className="font-heading text-xl sm:text-2xl font-extrabold">
              {getLocalizedText(current.prompt, lang)}
            </h2>

            <div className="inline-flex items-center gap-2.5 rounded-2xl border-2 border-[var(--border)] bg-[var(--surface)] px-4 py-1.5 shadow-sm">
              <img
                src={MEDIA_ASSETS.realPizza}
                alt=""
                referrerPolicy="no-referrer"
                className="w-7 h-7 rounded-full object-cover border border-amber-700/40 scale-110"
              />
              <span className="font-heading text-2xl font-extrabold tabular-nums" style={{ color: 'var(--primary)' }}>
                {selectedSlices.length} / {current.denominator}
              </span>
            </div>

            <div className="relative rounded-3xl border-2 border-[var(--border)] bg-[#e7e2da] p-3 shadow-lg">
              <svg
                viewBox="0 0 300 300"
                className={`${whiteboard ? 'w-72 h-72 sm:w-80 sm:h-80' : 'w-64 h-64 sm:w-72 sm:h-72'} select-none overflow-visible`}
                role="group"
                aria-label="Interactive pizza fractions"
              >
                <defs>
                  {/* Real photograph mapped cleanly onto the centered pizza circle */}
                  <pattern
                    id={`real-pizza-tex-${current.id}`}
                    patternUnits="userSpaceOnUse"
                    x="-28"
                    y="-22"
                    width="356"
                    height="356"
                  >
                    <image
                      href={MEDIA_ASSETS.realPizza}
                      width="356"
                      height="356"
                      preserveAspectRatio="xMidYMid slice"
                    />
                  </pattern>
                  <filter id="sliceLiftShadow" x="-15%" y="-15%" width="130%" height="130%">
                    <feDropShadow dx="0" dy="5" stdDeviation="4" floodColor="#1c1917" floodOpacity="0.42" />
                  </filter>
                </defs>

                {/* Natural wooden board base shadow under the slices */}
                <circle cx={cx} cy={cy + 3} r={sliceR + 8} fill="#78522d" opacity="0.28" />
                <circle cx={cx} cy={cy} r={sliceR + 4} fill="#8c6239" stroke="#5c3c1e" strokeWidth="3" />

                {/* Interactive photorealistic pizza slices */}
                {Array.from({ length: current.denominator }).map((_, idx) => {
                  const seg = (2 * Math.PI) / current.denominator;
                  const start = idx * seg - Math.PI / 2;
                  const end = (idx + 1) * seg - Math.PI / 2;
                  const mid = (start + end) / 2;

                  const x1 = cx + sliceR * Math.cos(start);
                  const y1 = cy + sliceR * Math.sin(start);
                  const x2 = cx + sliceR * Math.cos(end);
                  const y2 = cy + sliceR * Math.sin(end);
                  const large = seg > Math.PI ? 1 : 0;
                  const active = selectedSlices.includes(idx);

                  // Smooth outward pull for selected slices
                  const lift = active ? 10 : 0;
                  const dx = lift * Math.cos(mid);
                  const dy = lift * Math.sin(mid);
                  const wedgePath = `M ${cx} ${cy} L ${x1} ${y1} A ${sliceR} ${sliceR} 0 ${large} 1 ${x2} ${y2} Z`;

                  return (
                    <g
                      key={idx}
                      transform={`translate(${dx}, ${dy})`}
                      onClick={() => toggleSlice(idx)}
                      filter={active ? 'url(#sliceLiftShadow)' : undefined}
                      className="cursor-pointer transition-transform duration-150"
                    >
                      <path
                        d={wedgePath}
                        fill={`url(#real-pizza-tex-${current.id})`}
                        stroke={active ? '#F59E0B' : 'rgba(255, 250, 240, 0.85)'}
                        strokeWidth={active ? 4 : 2.2}
                      />
                      {/* Subtle dim overlay on unselected slices when at least 1 is chosen for instant clarity */}
                      {selectedSlices.length > 0 && !active && (
                        <path
                          d={wedgePath}
                          fill="rgba(15, 23, 42, 0.34)"
                          pointerEvents="none"
                        />
                      )}
                      {active && (
                        <circle
                          cx={cx + sliceR * 0.56 * Math.cos(mid)}
                          cy={cy + sliceR * 0.56 * Math.sin(mid)}
                          r="12"
                          fill="#F59E0B"
                          stroke="#FFFFFF"
                          strokeWidth="2.5"
                        />
                      )}
                      {active && (
                        <text
                          x={cx + sliceR * 0.56 * Math.cos(mid)}
                          y={cy + sliceR * 0.56 * Math.sin(mid) + 4.5}
                          textAnchor="middle"
                          fill="#FFFFFF"
                          fontSize="12"
                          fontWeight="900"
                          pointerEvents="none"
                        >
                          ✓
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        )
      )}
    </GameShell>
  );
};
