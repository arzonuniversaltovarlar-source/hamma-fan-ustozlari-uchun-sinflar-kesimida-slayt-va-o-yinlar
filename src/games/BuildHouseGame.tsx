import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Home } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getLocalizedText } from '../i18n';
import { Difficulty, GameConfig, GradeLevel } from '../types/curriculum';
import { generateDynamicMathQuestions } from '../utils/mathGenerator';
import { shuffleArray, shuffleQuizQuestion } from '../utils/shuffle';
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

const TOTAL_HOUSE_STAGES = 8;

const HouseIllustration: React.FC<{ builtStages: number }> = ({ builtStages }) => (
  <svg viewBox="0 0 320 210" className="w-full max-w-[300px] h-auto mx-auto block" aria-hidden="true">
    {/* Sky background */}
    <rect x="0" y="0" width="320" height="210" rx="22" fill="#E0F2FE" />
    {/* Soft clouds */}
    <g fill="#FFFFFF" opacity="0.85">
      <circle cx="56" cy="42" r="14" />
      <circle cx="72" cy="40" r="18" />
      <circle cx="88" cy="44" r="12" />
      <circle cx="220" cy="48" r="11" />
      <circle cx="234" cy="46" r="14" />
    </g>
    {/* Ground lawn */}
    <rect x="0" y="166" width="320" height="44" rx="8" fill="#4ADE80" />
    <rect x="0" y="166" width="320" height="8" fill="#22C55E" opacity="0.55" />

    {/* Stage 8: Sun & Flag */}
    {builtStages >= 8 && (
      <motion.g initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
        <circle cx="272" cy="42" r="20" fill="#FACC15" />
        <circle cx="272" cy="42" r="26" fill="#FDE047" opacity="0.35" />
        {/* Flag on roof */}
        <line x1="160" y1="32" x2="160" y2="54" stroke="#475569" strokeWidth="3" />
        <polygon points="160,32 184,39 160,46" fill="#EF4444" />
      </motion.g>
    )}

    {/* Stage 6: Chimney */}
    {builtStages >= 6 && (
      <motion.g initial={{ y: -12, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
        <rect x="196" y="54" width="22" height="36" rx="3" fill="#B45309" />
        <rect x="193" y="50" width="28" height="6" rx="2" fill="#78350F" />
        <circle cx="208" cy="40" r="5" fill="#CBD5E1" opacity="0.8" />
        <circle cx="215" cy="30" r="6.5" fill="#CBD5E1" opacity="0.65" />
      </motion.g>
    )}

    {/* Stage 1: Foundation */}
    {builtStages >= 1 && (
      <motion.rect
        initial={{ scaleX: 0.4, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        x="86"
        y="156"
        width="148"
        height="16"
        rx="4"
        fill="#64748B"
      />
    )}

    {/* Stage 2: Walls */}
    {builtStages >= 2 && (
      <motion.rect
        initial={{ y: 16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        x="94"
        y="94"
        width="132"
        height="64"
        rx="4"
        fill="#FEF3C7"
        stroke="#F59E0B"
        strokeWidth="2.5"
      />
    )}

    {/* Stage 3: Windows */}
    {builtStages >= 3 && (
      <motion.g initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
        <rect x="106" y="108" width="26" height="24" rx="4" fill="#7DD3FC" stroke="#0284C7" strokeWidth="2.5" />
        <line x1="119" y1="108" x2="119" y2="132" stroke="#0284C7" strokeWidth="2" />
        <line x1="106" y1="120" x2="132" y2="120" stroke="#0284C7" strokeWidth="2" />

        <rect x="188" y="108" width="26" height="24" rx="4" fill="#7DD3FC" stroke="#0284C7" strokeWidth="2.5" />
        <line x1="201" y1="108" x2="201" y2="132" stroke="#0284C7" strokeWidth="2" />
        <line x1="188" y1="120" x2="214" y2="120" stroke="#0284C7" strokeWidth="2" />
      </motion.g>
    )}

    {/* Stage 4: Door */}
    {builtStages >= 4 && (
      <motion.g initial={{ scaleY: 0.4, opacity: 0 }} animate={{ scaleY: 1, opacity: 1 }}>
        <rect x="145" y="114" width="30" height="44" rx="6" fill="#92400E" />
        <circle cx="168" cy="136" r="2.8" fill="#FACC15" />
      </motion.g>
    )}

    {/* Stage 5: Roof */}
    {builtStages >= 5 && (
      <motion.polygon
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        points="80,96 160,48 240,96"
        fill="#EF4444"
        stroke="#B91C1C"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    )}

    {/* Stage 7: Tree & Garden */}
    {builtStages >= 7 && (
      <motion.g initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
        <rect x="38" y="132" width="12" height="36" rx="3" fill="#78350F" />
        <circle cx="44" cy="120" r="20" fill="#16A34A" />
        <circle cx="33" cy="126" r="14" fill="#22C55E" />
        <circle cx="55" cy="126" r="14" fill="#22C55E" />
      </motion.g>
    )}
  </svg>
);

export const BuildHouseGame: React.FC<Props> = ({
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

  const questions = useMemo(() => {
    const raw = game.dynamicMathMode
      ? generateDynamicMathQuestions(game.dynamicMathMode, grade, difficulty, 8)
      : game.quizQuestions ?? [];
    const maxOpts = grade === 0 ? 3 : 4;
    return shuffleArray(raw)
      .slice(0, 8)
      .map((q) => {
        const sh = shuffleQuizQuestion(q);
        if (sh.options.length > maxOpts) {
          const correctOpt = sh.options[sh.correctIndex];
          const others = sh.options.filter((_, idx) => idx !== sh.correctIndex).slice(0, maxOpts - 1);
          return shuffleQuizQuestion({
            ...sh,
            options: [correctOpt, ...others],
            correctIndex: 0,
          });
        }
        return sh;
      });
  }, [game.dynamicMathMode, game.quizQuestions, grade, difficulty, seed]);

  const [qIndex, setQIndex] = useState(0);
  const [builtCount, setBuiltCount] = useState(0);
  const [score, setScore] = useState(0);
  const [mistakesOnCurrent, setMistakesOnCurrent] = useState(0);
  const [totalMistakes, setTotalMistakes] = useState(0);
  const [lockedCorrect, setLockedCorrect] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'correct' | 'wrong'; message: string } | null>(null);
  const [finished, setFinished] = useState(false);

  const current = questions[qIndex];
  const mappedStages =
    questions.length > 0
      ? Math.round((builtCount / questions.length) * TOTAL_HOUSE_STAGES)
      : 0;
  const nextPartIdx = Math.min(
    TOTAL_HOUSE_STAGES - 1,
    Math.floor((builtCount / Math.max(1, questions.length)) * TOTAL_HOUSE_STAGES)
  );
  const nextPartName = t.games.buildHouse.partNames[nextPartIdx] ?? '';

  const restart = () => {
    setSeed((s) => s + 1);
    setQIndex(0);
    setBuiltCount(0);
    setScore(0);
    setMistakesOnCurrent(0);
    setTotalMistakes(0);
    setLockedCorrect(false);
    setFeedback(null);
    setFinished(false);
  };

  const handleSelectOption = (idx: number) => {
    if (!current || lockedCorrect || finished) return;
    if (idx === current.correctIndex) {
      playCorrect(soundEnabled);
      const earned = mistakesOnCurrent === 0 ? 10 : 5;
      setScore((s) => s + earned);
      setBuiltCount((c) => c + 1);
      setLockedCorrect(true);
      const praise = t.games.correctPraise[qIndex % t.games.correctPraise.length];
      setFeedback({
        type: 'correct',
        message: `${praise} ${getLocalizedText(current.explanation, lang)}`,
      });
      window.setTimeout(() => {
        if (qIndex + 1 >= questions.length) {
          const stars = totalMistakes <= 1 ? 3 : totalMistakes <= 4 ? 2 : 1;
          setFinished(true);
          onComplete(stars);
        } else {
          setQIndex((i) => i + 1);
          setMistakesOnCurrent(0);
          setLockedCorrect(false);
          setFeedback(null);
        }
      }, 1050);
    } else {
      playWrong(soundEnabled);
      setMistakesOnCurrent((m) => m + 1);
      setTotalMistakes((m) => m + 1);
      setFeedback({
        type: 'wrong',
        message: `${t.games.gentleTryAgain} ${getLocalizedText(current.explanation, lang)}`,
      });
    }
  };

  const starsEarned = totalMistakes <= 1 ? 3 : totalMistakes <= 4 ? 2 : 1;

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
      progressLabel={`${builtCount}/${questions.length}`}
      hintText={
        current?.hint
          ? getLocalizedText(current.hint, lang)
          : getLocalizedText(current?.explanation ?? game.instruction, lang)
      }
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
          summaryText={t.games.buildHouse.houseComplete}
        />
      ) : (
        current && (
          <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-3 sm:gap-5 max-w-5xl w-full mx-auto">
            {/* House Stage Preview */}
            <div
              className="md:col-span-5 rounded-3xl border-2 p-3 sm:p-4 flex flex-col items-center gap-2.5"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              <div className="w-full flex items-center justify-between text-xs sm:text-sm font-extrabold">
                <span className="inline-flex items-center gap-1.5" style={{ color: 'var(--primary)' }}>
                  <Home className="w-4 h-4" />
                  <span>{t.games.buildHouse.partsBuilt}</span>
                </span>
                <span className="tabular-nums">
                  {builtCount} / {questions.length}
                </span>
              </div>

              <HouseIllustration builtStages={mappedStages} />

              <div
                className="w-full rounded-2xl px-3 py-2 text-center text-xs sm:text-sm font-extrabold"
                style={{ backgroundColor: 'var(--surface-alt)', color: 'var(--text)' }}
              >
                🔨 {nextPartName}
              </div>
            </div>

            {/* Question Card */}
            <div
              className="md:col-span-7 rounded-3xl border-2 p-4 sm:p-6 text-center"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--border)',
                boxShadow: 'var(--notebook-shadow)',
              }}
            >
              {current.visualEmoji && current.visualCount && (
                <div className="mb-3 flex flex-wrap items-center justify-center gap-2 text-3xl sm:text-4xl">
                  {Array.from({ length: current.visualCount }).map((_, idx) => (
                    <span key={idx}>{current.visualEmoji}</span>
                  ))}
                </div>
              )}

              <h2
                className={`font-heading font-extrabold ${
                  whiteboard || grade === 0 ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
                }`}
              >
                {getLocalizedText(current.prompt, lang)}
              </h2>

              <div
                className={`mt-4 grid gap-3 ${
                  current.options.length <= 3 ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2'
                }`}
              >
                {current.options.map((opt, idx) => {
                  const isCorrectOpt = lockedCorrect && idx === current.correctIndex;
                  return (
                    <button
                      key={`${current.id}-${idx}`}
                      type="button"
                      onClick={() => handleSelectOption(idx)}
                      disabled={lockedCorrect}
                      className={`btn-tactile rounded-2xl border-2 border-b-4 px-4 py-3.5 font-heading font-extrabold transition-all ${
                        grade === 0 || whiteboard
                          ? 'text-xl sm:text-2xl min-h-[68px]'
                          : 'text-lg sm:text-xl min-h-[54px]'
                      }`}
                      style={{
                        backgroundColor: isCorrectOpt ? 'var(--success-bg)' : 'var(--surface-alt)',
                        borderColor: isCorrectOpt ? 'var(--success)' : 'var(--border)',
                        color: isCorrectOpt ? 'var(--success)' : 'var(--text)',
                      }}
                    >
                      {getLocalizedText(opt, lang)}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )
      )}
    </GameShell>
  );
};
