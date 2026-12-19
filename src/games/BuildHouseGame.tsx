import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Hammer, Home } from 'lucide-react';
import { MEDIA_ASSETS } from '../assets/media';
import { CountingVisualGrid } from '../components/NaturalVisual';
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

const HousePhotoProgress: React.FC<{ builtStages: number }> = ({ builtStages }) => {
  const revealPct = Math.max(0, Math.min(100, (builtStages / TOTAL_HOUSE_STAGES) * 100));
  return (
    <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border-2 border-[var(--border)] bg-slate-200 shadow-inner">
      {/* Subtle blueprint ghost underneath so learners see what is being built */}
      <img
        src={MEDIA_ASSETS.realHouse}
        alt=""
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover opacity-20 grayscale"
      />
      {/* Crisp photorealistic house revealed bottom-to-top stage by stage */}
      <motion.div
        initial={false}
        animate={{ clipPath: `inset(${100 - revealPct}% 0 0 0)` }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="absolute inset-0"
      >
        <img
          src={MEDIA_ASSETS.realHouse}
          alt="Modern family house construction progress"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </motion.div>
      {/* Active construction horizon line */}
      {builtStages > 0 && builtStages < TOTAL_HOUSE_STAGES && (
        <motion.div
          initial={false}
          animate={{ bottom: `${revealPct}%` }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="absolute inset-x-0 h-[3px] bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.9)]"
        />
      )}
      <div className="absolute top-2 right-2 rounded-lg bg-slate-900/75 px-2 py-0.5 text-[11px] font-extrabold text-white tabular-nums backdrop-blur-sm">
        {Math.round(revealPct)}%
      </div>
    </div>
  );
};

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

              <HousePhotoProgress builtStages={mappedStages} />

              <div
                className="w-full rounded-2xl px-3 py-2 text-center text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5"
                style={{ backgroundColor: 'var(--surface-alt)', color: 'var(--text)' }}
              >
                <Hammer className="w-4 h-4 text-amber-600 shrink-0" />
                <span>{nextPartName}</span>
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
                <CountingVisualGrid
                  token={current.visualEmoji}
                  count={current.visualCount}
                />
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
