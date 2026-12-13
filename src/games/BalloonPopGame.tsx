import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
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
  { main: '#4F5DFF', light: '#93A3FF', dark: '#2F3BB8', rim: '#1E2785' },
  { main: '#F43F5E', light: '#FDA4AF', dark: '#BE123C', rim: '#881337' },
  { main: '#10B981', light: '#6EE7B7', dark: '#047857', rim: '#064E3B' },
  { main: '#F59E0B', light: '#FDE68A', dark: '#B45309', rim: '#78350F' },
];

const RealisticBalloonSvg: React.FC<{
  id: string;
  label: string;
  palette: (typeof BALLOON_THEMES)[number];
  popped: boolean;
  large: boolean;
}> = ({ id, label, palette, popped, large }) => {
  if (popped) {
    return (
      <svg
        viewBox="0 0 120 150"
        className={large ? 'w-32 sm:w-36 h-auto' : 'w-26 sm:w-30 h-auto'}
        aria-hidden="true"
      >
        <g stroke={palette.main} strokeWidth="5" strokeLinecap="round">
          <line x1="60" y1="22" x2="60" y2="6" />
          <line x1="25" y1="40" x2="10" y2="28" />
          <line x1="95" y1="40" x2="110" y2="28" />
          <line x1="20" y1="78" x2="4" y2="82" />
          <line x1="100" y1="78" x2="116" y2="82" />
          <line x1="40" y1="106" x2="30" y2="120" />
          <line x1="80" y1="106" x2="90" y2="120" />
        </g>
        <text x="60" y="72" textAnchor="middle" fontSize="26">✨</text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 130 175"
      className={`${large ? 'w-32 sm:w-40' : 'w-28 sm:w-32'} h-auto drop-shadow-lg overflow-visible`}
    >
      <defs>
        <radialGradient id={`grad-${id}`} cx="36%" cy="30%" r="65%">
          <stop offset="0%" stopColor={palette.light} />
          <stop offset="48%" stopColor={palette.main} />
          <stop offset="88%" stopColor={palette.dark} />
          <stop offset="100%" stopColor={palette.rim} />
        </radialGradient>
      </defs>

      {/* Organic wavy string */}
      <path
        d="M65 117 Q54 134 67 148 T61 174"
        fill="none"
        stroke="#94A3B8"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Rubber neck knot */}
      <path
        d="M57 112 L73 112 L68 119 L62 119 Z"
        fill={palette.dark}
        stroke={palette.rim}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <ellipse cx="65" cy="112" rx="7" ry="3" fill={palette.main} />

      {/* Natural pear-shaped balloon envelope */}
      <path
        d="M65 8 C96 8 116 32 116 62 C116 90 88 109 65 112 C42 109 14 90 14 62 C14 32 34 8 65 8 Z"
        fill={`url(#grad-${id})`}
        stroke={palette.rim}
        strokeWidth="2"
      />

      {/* Ambient bottom rim bounce light */}
      <path
        d="M36 94 C48 102 62 105 74 103"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.24"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Primary glossy specular highlight */}
      <ellipse
        cx="41"
        cy="34"
        rx="11"
        ry="21"
        transform="rotate(-24 41 34)"
        fill="#FFFFFF"
        fillOpacity="0.48"
      />
      <circle cx="32" cy="56" r="4" fill="#FFFFFF" fillOpacity="0.4" />

      {/* Crisp label centered inside balloon */}
      <foreignObject x="20" y="34" width="90" height="58">
        <div className="w-full h-full flex items-center justify-center text-center px-1">
          <span
            className="font-heading font-extrabold text-white leading-tight break-words drop-shadow-[0_2px_3px_rgba(0,0,0,0.45)]"
            style={{ fontSize: label.length > 10 ? '13px' : label.length > 5 ? '16px' : '21px' }}
          >
            {label}
          </span>
        </div>
      </foreignObject>
    </svg>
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

            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 py-1">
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
                        ? { scale: 1.25, opacity: 0.9 }
                        : { y: [0, -10, 0], rotate: [-1.5, 1.5, -1.5] }
                    }
                    transition={
                      isPopped
                        ? { duration: 0.25 }
                        : { duration: 2.6 + idx * 0.35, repeat: Infinity, ease: 'easeInOut' }
                    }
                    className="group flex flex-col items-center focus-visible:ring-4 rounded-3xl p-1 cursor-pointer active:scale-95"
                  >
                    <RealisticBalloonSvg
                      id={`${current.id}-${idx}`}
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
        )
      )}
    </GameShell>
  );
};
