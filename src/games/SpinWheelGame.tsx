import React, { useMemo, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { getLocalizedText } from '../i18n';
import { Difficulty, GameConfig, GradeLevel } from '../types/curriculum';
import { generateDynamicMathQuestions } from '../utils/mathGenerator';
import { shuffleArray, shuffleQuizQuestion } from '../utils/shuffle';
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

const SLICE_COLORS = ['#4F5DFF', '#FFB020', '#059669', '#E11D48', '#7C3AED', '#0284C7', '#EA580C', '#16A34A'];

export const SpinWheelGame: React.FC<Props> = ({
  game,
  grade,
  hasNextGame,
  onComplete,
  onNextGame,
  onExit,
}) => {
  const { lang, soundEnabled, t } = useApp();
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [seed, setSeed] = useState(0);

  const questions = useMemo(() => {
    const raw = game.dynamicMathMode
      ? generateDynamicMathQuestions(game.dynamicMathMode, grade, difficulty, 8)
      : game.quizQuestions ?? [];
    return shuffleArray(raw).slice(0, 8).map((q) => shuffleQuizQuestion(q));
  }, [game.dynamicMathMode, game.quizQuestions, grade, difficulty, seed]);

  const [answeredIds, setAnsweredIds] = useState<string[]>([]);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [feedback, setFeedback] = useState<{ type: 'correct' | 'wrong'; message: string } | null>(null);
  const [finished, setFinished] = useState(false);

  const remainingIndices = questions
    .map((q, idx) => (answeredIds.includes(q.id) ? -1 : idx))
    .filter((i) => i >= 0);

  const restart = () => {
    setSeed((s) => s + 1);
    setAnsweredIds([]);
    setActiveIndex(null);
    setRotation(0);
    setSpinning(false);
    setScore(0);
    setMistakes(0);
    setFeedback(null);
    setFinished(false);
  };

  const spinWheel = () => {
    if (spinning || remainingIndices.length === 0 || activeIndex !== null) return;
    playClick(soundEnabled);
    setSpinning(true);
    setFeedback(null);
    const chosen = remainingIndices[Math.floor(Math.random() * remainingIndices.length)];
    const segAngle = 360 / questions.length;
    const targetAngle = 360 * 3 + (360 - chosen * segAngle - segAngle / 2);
    setRotation((prev) => prev + targetAngle);

    window.setTimeout(() => {
      setSpinning(false);
      setActiveIndex(chosen);
    }, 1100);
  };

  const activeQ = activeIndex !== null ? questions[activeIndex] : null;

  const handleAnswer = (optIdx: number) => {
    if (!activeQ || finished) return;
    if (optIdx === activeQ.correctIndex) {
      playCorrect(soundEnabled);
      const nextAnswered = [...answeredIds, activeQ.id];
      setAnsweredIds(nextAnswered);
      setScore((s) => s + 10);
      setFeedback({
        type: 'correct',
        message: `${t.games.correctPraise[nextAnswered.length % t.games.correctPraise.length]} ${getLocalizedText(activeQ.explanation, lang)}`,
      });
      setActiveIndex(null);

      if (nextAnswered.length >= questions.length) {
        const stars = mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;
        window.setTimeout(() => {
          setFinished(true);
          onComplete(stars);
        }, 700);
      }
    } else {
      playWrong(soundEnabled);
      setMistakes((m) => m + 1);
      setFeedback({
        type: 'wrong',
        message: `${t.games.gentleTryAgain} ${getLocalizedText(activeQ.explanation, lang)}`,
      });
    }
  };

  const starsEarned = mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;
  const nSeg = Math.max(questions.length, 4);
  const segDeg = 360 / nSeg;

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
      progressLabel={`${answeredIds.length}/${questions.length}`}
      hintText={activeQ?.hint ? getLocalizedText(activeQ.hint, lang) : getLocalizedText(game.instruction, lang)}
      onRestart={restart}
      onExit={onExit}
      feedback={feedback}
      finished={finished}
    >
      {finished ? (
        <GameFinishModal
          stars={starsEarned}
          score={score}
          maxScore={questions.length * 10}
          hasNextGame={hasNextGame}
          onRetry={restart}
          onNextGame={onNextGame}
          onExit={onExit}
          hideMascot={grade >= 7}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-4 max-w-4xl w-full mx-auto">
          {/* Wheel */}
          <div className="flex flex-col items-center gap-3">
            <div className="relative flex items-center justify-center">
              {/* Top Pointer */}
              <div
                className="absolute -top-3 z-20 h-0 w-0 border-x-[12px] border-t-[20px] border-x-transparent"
                style={{ borderTopColor: 'var(--text)' }}
                aria-hidden="true"
              />
              <motion.svg
                width="220"
                height="220"
                viewBox="0 0 220 220"
                animate={{ rotate: rotation }}
                transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
                className="drop-shadow-md"
                aria-hidden="true"
              >
                {Array.from({ length: nSeg }).map((_, i) => {
                  const start = (i * segDeg - 90) * (Math.PI / 180);
                  const end = ((i + 1) * segDeg - 90) * (Math.PI / 180);
                  const x1 = 110 + 100 * Math.cos(start);
                  const y1 = 110 + 100 * Math.sin(start);
                  const x2 = 110 + 100 * Math.cos(end);
                  const y2 = 110 + 100 * Math.sin(end);
                  const large = segDeg > 180 ? 1 : 0;
                  const mid = ((i + 0.5) * segDeg - 90) * (Math.PI / 180);
                  const tx = 110 + 64 * Math.cos(mid);
                  const ty = 110 + 64 * Math.sin(mid);
                  const done = questions[i] && answeredIds.includes(questions[i].id);
                  return (
                    <g key={i} opacity={done ? 0.35 : 1}>
                      <path
                        d={`M 110 110 L ${x1} ${y1} A 100 100 0 ${large} 1 ${x2} ${y2} Z`}
                        fill={SLICE_COLORS[i % SLICE_COLORS.length]}
                        stroke="#FFFFFF"
                        strokeWidth="3"
                      />
                      <text
                        x={tx}
                        y={ty + 6}
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize="16"
                        fontWeight="800"
                      >
                        {i + 1}
                      </text>
                    </g>
                  );
                })}
                <circle cx="110" cy="110" r="20" fill="#FFFFFF" stroke="#1C2350" strokeWidth="3" />
              </motion.svg>
            </div>

            <button
              type="button"
              onClick={spinWheel}
              disabled={spinning || activeIndex !== null || remainingIndices.length === 0}
              className="btn-tactile inline-flex items-center gap-2 rounded-2xl border-b-4 px-6 py-3 font-heading text-base sm:text-lg font-extrabold disabled:opacity-45"
              style={{
                backgroundColor: 'var(--accent)',
                borderColor: 'var(--accent-shadow)',
                color: 'var(--accent-fg)',
              }}
            >
              <RefreshCw className={`w-5 h-5 ${spinning ? 'animate-spin' : ''}`} />
              <span>{spinning ? t.games.spinning : t.games.spinWheelBtn}</span>
            </button>
          </div>

          {/* Question Panel */}
          <div
            className="rounded-3xl border-2 p-5 flex flex-col justify-center min-h-[220px]"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border)',
              boxShadow: 'var(--notebook-shadow)',
            }}
          >
            {activeQ ? (
              <div className="flex flex-col gap-3">
                <h2 className="font-heading text-lg sm:text-2xl font-extrabold">
                  {getLocalizedText(activeQ.prompt, lang)}
                </h2>
                <div className="flex flex-col gap-2">
                  {activeQ.options.map((opt, idx) => (
                    <button
                      key={`${activeQ.id}-${idx}`}
                      type="button"
                      onClick={() => handleAnswer(idx)}
                      className="btn-tactile rounded-2xl border-2 border-b-4 px-4 py-3 text-left font-heading text-base sm:text-lg font-bold"
                      style={{
                        backgroundColor: 'var(--surface-alt)',
                        borderColor: 'var(--border)',
                        color: 'var(--text)',
                      }}
                    >
                      {getLocalizedText(opt, lang)}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-6">
                <p className="font-heading text-xl font-extrabold">{t.games.spinWheelBtn}</p>
                <p className="mt-1 text-sm font-semibold" style={{ color: 'var(--text-muted)' }}>
                  {t.games.questionsRemaining}: {remainingIndices.length}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </GameShell>
  );
};
