import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { MEDIA_ASSETS } from '../assets/media';
import { useApp } from '../context/AppContext';
import { getLocalizedText } from '../i18n';
import { Difficulty, GameConfig, GradeLevel } from '../types/curriculum';
import { generateDynamicMathQuestions } from '../utils/mathGenerator';
import { shuffleArray, shuffleQuizQuestion } from '../utils/shuffle';
import { playPop, playWrong } from '../utils/sound';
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

const BALLOON_THEMES = [
  { main: '#2563EB', light: '#93C5FD', dark: '#1D4ED8', deep: '#1E3A8A' },
  { main: '#DC2626', light: '#FCA5A5', dark: '#B91C1C', deep: '#7F1D1D' },
  { main: '#059669', light: '#6EE7B7', dark: '#047857', deep: '#064E3B' },
  { main: '#D97706', light: '#FDE68A', dark: '#B45309', deep: '#78350F' },
];

const RealisticLatexBalloon: React.FC<{
  label: string;
  palette: (typeof BALLOON_THEMES)[number];
  popped: boolean;
  large: boolean;
}> = ({ label, palette, popped, large }) => {
  if (popped) {
    return (
      <div
        className={`${
          large ? 'w-32 h-36 sm:w-36 sm:h-40' : 'w-28 h-32 sm:w-32 sm:h-36'
        } flex items-center justify-center`}
        aria-hidden="true"
      >
        <div
          className="h-20 w-20 rounded-full flex items-center justify-center border-2 border-dashed bg-white/80 backdrop-blur-sm shadow-md"
          style={{ borderColor: palette.main }}
        >
          <Sparkles className="w-9 h-9" style={{ color: palette.main }} />
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex flex-col items-center">
      {/* Optical glossy latex sphere */}
      <div
        className={`relative flex items-center justify-center text-center px-3 shadow-[0_18px_28px_-8px_rgba(15,23,42,0.45)] ${
          large ? 'w-32 h-36 sm:w-36 sm:h-42' : 'w-28 h-32 sm:w-32 sm:h-36'
        }`}
        style={{
          borderRadius: '50% 50% 48% 48% / 44% 44% 56% 56%',
          background: `radial-gradient(circle at 32% 28%, ${palette.light} 0%, ${palette.main} 44%, ${palette.dark} 78%, ${palette.deep} 100%)`,
          boxShadow: `inset -10px -16px 26px rgba(0,0,0,0.28), inset 8px 10px 18px rgba(255,255,255,0.26), 0 18px 26px -10px rgba(15,23,42,0.5)`,
        }}
      >
        {/* Real specular window reflection */}
        <span
          className="absolute top-[14%] left-[18%] w-[24%] h-[32%] rounded-full pointer-events-none"
          style={{
            background: 'linear-gradient(180deg, rgba(255,255,255,0.68) 0%, rgba(255,255,255,0.08) 100%)',
            transform: 'rotate(-24deg)',
          }}
        />
        <span className="absolute top-[42%] left-[14%] w-2.5 h-2.5 rounded-full bg-white/45 pointer-events-none" />
        {/* Crisp centered answer label */}
        <span
          className="relative z-10 font-heading font-extrabold text-white leading-tight break-words drop-shadow-[0_2px_4px_rgba(0,0,0,0.55)]"
          style={{ fontSize: label.length > 10 ? '13px' : label.length > 5 ? '16px' : '21px' }}
        >
          {label}
        </span>
      </div>
      {/* Latex neck knot */}
      <div
        className="w-3.5 h-2.5 -mt-0.5 rounded-b-sm shadow-sm"
        style={{
          backgroundColor: palette.dark,
          clipPath: 'polygon(15% 0%, 85% 0%, 100% 100%, 0% 100%)',
        }}
      />
      {/* Natural hanging cotton string */}
      <div className="w-[1.5px] h-8 bg-white/80 shadow-sm" />
    </div>
  );
};

export const BalloonPopGame: React.FC<Props> = ({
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
    return shuffleArray(raw).map((q) => shuffleQuizQuestion(q));
  }, [game.dynamicMathMode, game.quizQuestions, grade, difficulty, seed]);

  const [qIndex, setQIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [poppedIndex, setPoppedIndex] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [feedback, setFeedback] = useState<{ type: 'correct' | 'wrong'; message: string } | null>(null);
  const [finished, setFinished] = useState(false);

  const current = questions[qIndex];

  const restart = () => {
    setSeed((s) => s + 1);
    setQIndex(0);
    setScore(0);
    setPoppedIndex(null);
    setMistakes(0);
    setFeedback(null);
    setFinished(false);
  };

  const handlePop = (idx: number) => {
    if (!current || poppedIndex !== null || finished) return;
    if (idx === current.correctIndex) {
      playPop(soundEnabled);
      setPoppedIndex(idx);
      setScore((s) => s + 10);
      setFeedback({
        type: 'correct',
        message: `${t.games.correctPraise[qIndex % t.games.correctPraise.length]} ${getLocalizedText(current.explanation, lang)}`,
      });
      window.setTimeout(() => {
        if (qIndex + 1 >= questions.length) {
          const stars = mistakes <= 1 ? 3 : mistakes <= 4 ? 2 : 1;
          setFinished(true);
          onComplete(stars);
        } else {
          setQIndex((i) => i + 1);
          setPoppedIndex(null);
          setFeedback(null);
        }
      }, 900);
    } else {
      playWrong(soundEnabled);
      setMistakes((m) => m + 1);
      setFeedback({
        type: 'wrong',
        message: `${t.games.gentleTryAgain} ${getLocalizedText(current.explanation, lang)}`,
      });
    }
  };

  const starsEarned = mistakes <= 1 ? 3 : mistakes <= 4 ? 2 : 1;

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
      progressLabel={`${Math.min(qIndex + 1, questions.length)}/${questions.length}`}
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
          maxScore={questions.length * 10}
          hasNextGame={hasNextGame}
          onRetry={restart}
          onNextGame={onNextGame}
          onExit={onExit}
          hideMascot={grade >= 7}
        />
      ) : (
        current && (
          <div className="flex flex-col items-center gap-3 sm:gap-4 max-w-4xl w-full mx-auto">
            <div
              className="w-full rounded-3xl border-2 px-5 py-3.5 text-center"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              <p className="text-xs sm:text-sm font-bold mb-1" style={{ color: 'var(--text-muted)' }}>
                {t.games.balloonPrompt}
              </p>
              <h2 className={`font-heading font-extrabold ${whiteboard || grade === 0 ? 'text-2xl sm:text-4xl' : 'text-xl sm:text-3xl'}`}>
                {getLocalizedText(current.prompt, lang)}
              </h2>
            </div>

            <div className="relative w-full rounded-3xl border-2 border-[var(--border)] overflow-hidden py-5 px-3 shadow-md">
              <img
                src={MEDIA_ASSETS.realBalloons}
                alt=""
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover opacity-35 blur-[1px] pointer-events-none"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(186,230,253,0.45) 0%, rgba(224,242,254,0.65) 100%)',
                }}
              />
              <div className="relative z-10 flex flex-wrap items-center justify-center gap-3 sm:gap-6 py-1">
                {current.options.map((opt, idx) => {
                  const palette = BALLOON_THEMES[idx % BALLOON_THEMES.length];
                  const isPopped = poppedIndex === idx;
                  return (
                    <motion.button
                      key={`${current.id}-b-${idx}`}
                      type="button"
                      onClick={() => handlePop(idx)}
                      animate={
                        isPopped
                          ? { scale: 1.18, opacity: 0.95 }
                          : { y: [0, -10, 0], rotate: [-1.2, 1.2, -1.2] }
                      }
                      transition={
                        isPopped
                          ? { duration: 0.25 }
                          : { duration: 2.6 + idx * 0.35, repeat: Infinity, ease: 'easeInOut' }
                      }
                      className="group flex flex-col items-center focus-visible:ring-4 rounded-3xl p-1 cursor-pointer active:scale-95"
                    >
                      <RealisticLatexBalloon
                        label={getLocalizedText(opt, lang)}
                        palette={palette}
                        popped={isPopped}
                        large={whiteboard || grade === 0}
                      />
                    </motion.button>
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
