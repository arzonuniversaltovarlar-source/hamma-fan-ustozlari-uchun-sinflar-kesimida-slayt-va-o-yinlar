import React, { useMemo, useState } from 'react';
import { Check } from 'lucide-react';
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

            <div className="inline-flex items-center gap-3 rounded-2xl border-2 border-[var(--border)] bg-[var(--surface)] px-4 py-1.5 shadow-sm">
              <span className="text-xl" aria-hidden="true">🍕</span>
              <span className="font-heading text-2xl font-extrabold tabular-nums" style={{ color: 'var(--primary)' }}>
                {selectedSlices.length} / {current.denominator}
              </span>
            </div>

            <svg
              viewBox="0 0 280 280"
              className={`${whiteboard ? 'w-72 h-72 sm:w-80 sm:h-80' : 'w-60 h-60 sm:w-68 sm:h-68'} drop-shadow-xl select-none`}
            >
              <defs>
                <radialGradient id="woodPeel" cx="45%" cy="40%" r="60%">
                  <stop offset="0%" stopColor="#DEB07A" />
                  <stop offset="70%" stopColor="#BC7F42" />
                  <stop offset="100%" stopColor="#8C5824" />
                </radialGradient>
                <radialGradient id="bakedCrust" cx="50%" cy="50%" r="55%">
                  <stop offset="72%" stopColor="#F4B86A" />
                  <stop offset="89%" stopColor="#D98A36" />
                  <stop offset="100%" stopColor="#A65A1A" />
                </radialGradient>
                <radialGradient id="cheeseBase" cx="45%" cy="45%" r="55%">
                  <stop offset="0%" stopColor="#FFF6B3" />
                  <stop offset="65%" stopColor="#FDE047" />
                  <stop offset="100%" stopColor="#F59E0B" />
                </radialGradient>
                <radialGradient id="selectedCheese" cx="45%" cy="45%" r="55%">
                  <stop offset="0%" stopColor="#FFE082" />
                  <stop offset="60%" stopColor="#FB923C" />
                  <stop offset="100%" stopColor="#EA580C" />
                </radialGradient>
              </defs>

              {/* Wooden pizza board + handle */}
              <rect x="128" y="254" width="24" height="24" rx="8" fill="#8C5824" />
              <circle cx="140" cy="134" r="126" fill="url(#woodPeel)" stroke="#6B3E13" strokeWidth="4" />
              <circle cx="140" cy="134" r="118" fill="none" stroke="#8C5824" strokeOpacity="0.35" strokeWidth="2" />

              {/* Golden blistered pizza crust rim */}
              <circle cx="140" cy="134" r="108" fill="url(#bakedCrust)" stroke="#8F4912" strokeWidth="3" />
              {/* Charred oven blisters around crust */}
              {[0, 38, 76, 118, 162, 205, 248, 290, 326].map((deg, i) => {
                const rad = (deg * Math.PI) / 180;
                return (
                  <ellipse
                    key={i}
                    cx={140 + 100 * Math.cos(rad)}
                    cy={134 + 100 * Math.sin(rad)}
                    rx="5"
                    ry="2.5"
                    transform={`rotate(${deg + 90} ${140 + 100 * Math.cos(rad)} ${134 + 100 * Math.sin(rad)})`}
                    fill="#92400E"
                    fillOpacity="0.45"
                  />
                );
              })}

              {/* Rich marinara sauce rim */}
              <circle cx="140" cy="134" r="95" fill="#DC2626" />

              {/* Interactive pizza slices */}
              {Array.from({ length: current.denominator }).map((_, idx) => {
                const seg = (2 * Math.PI) / current.denominator;
                const start = idx * seg - Math.PI / 2;
                const end = (idx + 1) * seg - Math.PI / 2;
                const mid = (start + end) / 2;
                const rOuter = 94;
                const rInner = 91;

                const x1 = 140 + rOuter * Math.cos(start);
                const y1 = 134 + rOuter * Math.sin(start);
                const x2 = 140 + rOuter * Math.cos(end);
                const y2 = 134 + rOuter * Math.sin(end);

                const cx1 = 140 + rInner * Math.cos(start);
                const cy1 = 134 + rInner * Math.sin(start);
                const cx2 = 140 + rInner * Math.cos(end);
                const cy2 = 134 + rInner * Math.sin(end);

                const large = seg > Math.PI ? 1 : 0;
                const active = selectedSlices.includes(idx);

                // Slight outward pull when slice is selected
                const lift = active ? 7 : 0;
                const dx = lift * Math.cos(mid);
                const dy = lift * Math.sin(mid);

                // Toppings placed cleanly along slice centerline
                const pep1X = 140 + 58 * Math.cos(mid);
                const pep1Y = 134 + 58 * Math.sin(mid);
                const pep2X = 140 + 34 * Math.cos(mid + seg * 0.14);
                const pep2Y = 134 + 34 * Math.sin(mid + seg * 0.14);
                const basilX = 140 + 46 * Math.cos(mid - seg * 0.18);
                const basilY = 134 + 46 * Math.sin(mid - seg * 0.18);
                const oliveX = 140 + 70 * Math.cos(mid + seg * 0.17);
                const oliveY = 134 + 70 * Math.sin(mid + seg * 0.17);

                return (
                  <g
                    key={idx}
                    transform={`translate(${dx}, ${dy})`}
                    onClick={() => toggleSlice(idx)}
                    className="cursor-pointer transition-transform duration-150"
                  >
                    {/* Slice crust edge when pulled out */}
                    {active && (
                      <path
                        d={`M 140 134 L ${x1} ${y1} A ${rOuter} ${rOuter} 0 ${large} 1 ${x2} ${y2} Z`}
                        fill="#D97706"
                        stroke="#78350F"
                        strokeWidth="2.5"
                      />
                    )}
                    {/* Cheese wedge */}
                    <path
                      d={`M 140 134 L ${cx1} ${cy1} A ${rInner} ${rInner} 0 ${large} 1 ${cx2} ${cy2} Z`}
                      fill={active ? 'url(#selectedCheese)' : 'url(#cheeseBase)'}
                      stroke={active ? '#9A3412' : '#B45309'}
                      strokeWidth={active ? '3' : '2'}
                    />
                    {/* Melted cheese bubbles */}
                    <circle
                      cx={140 + 74 * Math.cos(mid - seg * 0.1)}
                      cy={134 + 74 * Math.sin(mid - seg * 0.1)}
                      r="4"
                      fill="#FEF9C3"
                      fillOpacity="0.7"
                    />
                    {/* Pepperoni slices */}
                    <g>
                      <circle cx={pep1X} cy={pep1Y} r="8.5" fill="#B91C1C" stroke="#7F1D1D" strokeWidth="1.2" />
                      <circle cx={pep1X - 2} cy={pep1Y - 2} r="1.4" fill="#FCA5A5" />
                      <circle cx={pep1X + 2.5} cy={pep1Y + 2} r="1.2" fill="#FCA5A5" />
                    </g>
                    {current.denominator <= 6 && (
                      <g>
                        <circle cx={pep2X} cy={pep2Y} r="6.5" fill="#DC2626" stroke="#7F1D1D" strokeWidth="1" />
                        <circle cx={pep2X - 1.5} cy={pep2Y - 1.5} r="1" fill="#FCA5A5" />
                      </g>
                    )}
                    {/* Fresh basil leaf */}
                    <ellipse
                      cx={basilX}
                      cy={basilY}
                      rx="5.5"
                      ry="2.8"
                      transform={`rotate(${(mid * 180) / Math.PI + 30} ${basilX} ${basilY})`}
                      fill="#15803D"
                      stroke="#14532D"
                      strokeWidth="0.9"
                    />
                    {/* Black olive ring */}
                    {current.denominator <= 8 && (
                      <circle
                        cx={oliveX}
                        cy={oliveY}
                        r="3.8"
                        fill="none"
                        stroke="#1E293B"
                        strokeWidth="2.4"
                      />
                    )}
                    {/* Highlight ring if selected */}
                    {active && (
                      <circle cx={pep1X} cy={pep1Y} r="12" fill="none" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="2" />
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
        )
      )}
    </GameShell>
  );
};
