import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getLocalizedText } from '../i18n';
import { Difficulty, GameConfig, GradeLevel, QuizQuestion } from '../types/curriculum';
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

type Dir = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';
interface Point {
  x: number;
  y: number;
}
interface AppleToken {
  x: number;
  y: number;
  optionIndex: number;
  label: string;
  color: string;
}

const GRID_SIZE = 9;
const APPLE_COLORS = ['#EF4444', '#3B82F6', '#F59E0B', '#A855F7'];
const APPLE_LETTERS = ['A', 'B', 'C', 'D'];

const OPPOSITE: Record<Dir, Dir> = {
  UP: 'DOWN',
  DOWN: 'UP',
  LEFT: 'RIGHT',
  RIGHT: 'LEFT',
};

const INITIAL_SNAKE: Point[] = [
  { x: 4, y: 4 },
  { x: 3, y: 4 },
  { x: 2, y: 4 },
];

function createApplesForQuestion(question: QuizQuestion, snake: Point[]): AppleToken[] {
  const forbidden = new Set(snake.map((p) => `${p.x},${p.y}`));
  const head = snake[0];
  const candidates: Point[] = [];
  for (let y = 0; y < GRID_SIZE; y++) {
    for (let x = 0; x < GRID_SIZE; x++) {
      const key = `${x},${y}`;
      const dist = Math.abs(x - head.x) + Math.abs(y - head.y);
      if (!forbidden.has(key) && dist >= 2) {
        candidates.push({ x, y });
      }
    }
  }
  const picked = shuffleArray(candidates);
  return question.options.slice(0, 4).map((_, idx) => {
    const spot = picked[idx] ?? { x: (idx * 2 + 1) % GRID_SIZE, y: (idx * 2) % GRID_SIZE };
    return {
      x: spot.x,
      y: spot.y,
      optionIndex: idx,
      label: APPLE_LETTERS[idx],
      color: APPLE_COLORS[idx],
    };
  });
}

export const SnakeQuizGame: React.FC<Props> = ({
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
      ? generateDynamicMathQuestions(game.dynamicMathMode, grade, difficulty, 6)
      : game.quizQuestions ?? [];
    const maxOpts = grade === 0 ? 3 : 4;
    return shuffleArray(raw)
      .slice(0, 6)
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
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [dir, setDir] = useState<Dir>('RIGHT');
  const dirRef = useRef<Dir>('RIGHT');
  const nextDirRef = useRef<Dir>('RIGHT');

  const [apples, setApples] = useState<AppleToken[]>(() =>
    questions[0] ? createApplesForQuestion(questions[0], INITIAL_SNAKE) : []
  );
  const [score, setScore] = useState(0);
  const [mistakesOnCurrent, setMistakesOnCurrent] = useState(0);
  const [totalMistakes, setTotalMistakes] = useState(0);
  const [paused, setPaused] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'correct' | 'wrong'; message: string } | null>(null);
  const [finished, setFinished] = useState(false);

  const current = questions[qIndex];

  const resetSnakeBoard = useCallback(
    (targetQ: QuizQuestion | undefined) => {
      setSnake(INITIAL_SNAKE);
      setDir('RIGHT');
      dirRef.current = 'RIGHT';
      nextDirRef.current = 'RIGHT';
      if (targetQ) {
        setApples(createApplesForQuestion(targetQ, INITIAL_SNAKE));
      }
    },
    []
  );

  // Sync apples when question list regenerates (seed/difficulty change)
  useEffect(() => {
    if (questions[0]) {
      setQIndex(0);
      resetSnakeBoard(questions[0]);
    }
  }, [questions, resetSnakeBoard]);

  const restart = () => {
    setSeed((s) => s + 1);
    setQIndex(0);
    setScore(0);
    setMistakesOnCurrent(0);
    setTotalMistakes(0);
    setPaused(false);
    setFeedback(null);
    setFinished(false);
  };

  const changeDirection = useCallback((wanted: Dir) => {
    if (OPPOSITE[dirRef.current] === wanted) return;
    nextDirRef.current = wanted;
    setDir(wanted);
  }, []);

  // Keyboard support (Arrow keys + WASD)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (finished || paused) return;
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        e.preventDefault();
        changeDirection('UP');
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        e.preventDefault();
        changeDirection('DOWN');
      } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        changeDirection('LEFT');
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        changeDirection('RIGHT');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [changeDirection, finished, paused]);

  // Game tick
  useEffect(() => {
    if (finished || paused || !current) return;

    const speedMs =
      grade === 0
        ? 440
        : difficulty === 'easy'
        ? 400
        : difficulty === 'medium'
        ? 310
        : 235;

    const timer = window.setInterval(() => {
      setSnake((prevSnake) => {
        const activeDir = nextDirRef.current;
        dirRef.current = activeDir;
        const head = prevSnake[0];
        const nextHead: Point = {
          x: head.x + (activeDir === 'RIGHT' ? 1 : activeDir === 'LEFT' ? -1 : 0),
          y: head.y + (activeDir === 'DOWN' ? 1 : activeDir === 'UP' ? -1 : 0),
        };

        const hitWall =
          nextHead.x < 0 ||
          nextHead.y < 0 ||
          nextHead.x >= GRID_SIZE ||
          nextHead.y >= GRID_SIZE;
        const hitSelf = prevSnake.slice(0, -1).some((p) => p.x === nextHead.x && p.y === nextHead.y);

        if (hitWall || hitSelf) {
          playWrong(soundEnabled);
          setTotalMistakes((m) => m + 1);
          setMistakesOnCurrent((m) => m + 1);
          setFeedback({ type: 'wrong', message: t.games.snakeQuiz.hitWallOrWrong });
          dirRef.current = 'RIGHT';
          nextDirRef.current = 'RIGHT';
          setDir('RIGHT');
          return INITIAL_SNAKE;
        }

        const eatenApple = apples.find((a) => a.x === nextHead.x && a.y === nextHead.y);
        if (eatenApple) {
          if (eatenApple.optionIndex === current.correctIndex) {
            playCorrect(soundEnabled);
            const earned = mistakesOnCurrent === 0 ? 10 : 5;
            setScore((s) => s + earned);
            const praise = t.games.correctPraise[qIndex % t.games.correctPraise.length];
            setFeedback({
              type: 'correct',
              message: `${praise} ${getLocalizedText(current.explanation, lang)}`,
            });

            const grown = [nextHead, ...prevSnake];
            setPaused(true);

            window.setTimeout(() => {
              if (qIndex + 1 >= questions.length) {
                const stars = totalMistakes <= 1 ? 3 : totalMistakes <= 4 ? 2 : 1;
                setFinished(true);
                onComplete(stars);
              } else {
                const nextIdx = qIndex + 1;
                setQIndex(nextIdx);
                setMistakesOnCurrent(0);
                setApples(createApplesForQuestion(questions[nextIdx], grown));
                setFeedback(null);
                setPaused(false);
              }
            }, 900);
            return grown;
          } else {
            // Wrong apple eaten: gentle reset of snake and remove wrong apple? Or respawn apples cleanly
            playWrong(soundEnabled);
            setTotalMistakes((m) => m + 1);
            setMistakesOnCurrent((m) => m + 1);
            setFeedback({
              type: 'wrong',
              message: `${t.games.snakeQuiz.hitWallOrWrong} ${getLocalizedText(current.explanation, lang)}`,
            });
            setApples(createApplesForQuestion(current, INITIAL_SNAKE));
            dirRef.current = 'RIGHT';
            nextDirRef.current = 'RIGHT';
            setDir('RIGHT');
            return INITIAL_SNAKE;
          }
        }

        return [nextHead, ...prevSnake.slice(0, -1)];
      });
    }, speedMs);

    return () => window.clearInterval(timer);
  }, [
    apples,
    current,
    difficulty,
    finished,
    grade,
    lang,
    mistakesOnCurrent,
    onComplete,
    paused,
    qIndex,
    questions,
    soundEnabled,
    t.games.correctPraise,
    t.games.snakeQuiz.hitWallOrWrong,
    totalMistakes,
  ]);

  const starsEarned = totalMistakes <= 1 ? 3 : totalMistakes <= 4 ? 2 : 1;

  // Touch swipe on board
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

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
        />
      ) : (
        current && (
          <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-3 sm:gap-4 max-w-5xl w-full mx-auto">
            {/* Left: Snake Board */}
            <div className="md:col-span-6 flex flex-col items-center gap-2">
              <div
                onPointerDown={(e) => {
                  touchStartRef.current = { x: e.clientX, y: e.clientY };
                }}
                onPointerUp={(e) => {
                  const start = touchStartRef.current;
                  if (!start) return;
                  const dx = e.clientX - start.x;
                  const dy = e.clientY - start.y;
                  if (Math.abs(dx) < 18 && Math.abs(dy) < 18) return;
                  if (Math.abs(dx) > Math.abs(dy)) {
                    changeDirection(dx > 0 ? 'RIGHT' : 'LEFT');
                  } else {
                    changeDirection(dy > 0 ? 'DOWN' : 'UP');
                  }
                }}
                className="grid gap-1 rounded-3xl border-3 p-2.5 touch-none select-none shadow-sm"
                style={{
                  gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--border)',
                  width: whiteboard ? 'min(100%, 360px)' : 'min(100%, 310px)',
                }}
              >
                {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, idx) => {
                  const x = idx % GRID_SIZE;
                  const y = Math.floor(idx / GRID_SIZE);
                  const snakeIndex = snake.findIndex((s) => s.x === x && s.y === y);
                  const isHead = snakeIndex === 0;
                  const isBody = snakeIndex > 0;
                  const apple = apples.find((a) => a.x === x && a.y === y);

                  return (
                    <div
                      key={`${x}-${y}`}
                      className="aspect-square rounded-lg flex items-center justify-center text-xs sm:text-sm font-extrabold relative overflow-hidden"
                      style={{
                        background: isHead
                          ? 'radial-gradient(circle at 35% 30%, #22C55E, #14532D)'
                          : isBody
                          ? 'radial-gradient(circle at 35% 30%, #4ADE80, #16A34A)'
                          : apple
                          ? `radial-gradient(circle at 32% 28%, rgba(255,255,255,0.45), ${apple.color} 45%, rgba(15,23,42,0.28) 100%)`
                          : 'var(--surface-alt)',
                        color: isHead || isBody || apple ? '#FFFFFF' : 'var(--text)',
                        borderRadius: isHead ? '42%' : apple ? '9999px' : '8px',
                        boxShadow: apple ? 'inset -2px -3px 6px rgba(0,0,0,0.28)' : undefined,
                      }}
                    >
                      {isHead ? (
                        <span
                          className="inline-flex items-center justify-center gap-1"
                          aria-label="Snake"
                          style={{
                            transform:
                              dir === 'LEFT'
                                ? 'scaleX(-1)'
                                : dir === 'UP'
                                ? 'rotate(-90deg)'
                                : dir === 'DOWN'
                                ? 'rotate(90deg)'
                                : undefined,
                          }}
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-white flex items-center justify-end pr-[1px]">
                            <span className="h-0.5 w-0.5 rounded-full bg-slate-900" />
                          </span>
                          <span className="h-1.5 w-1.5 rounded-full bg-white flex items-center justify-end pr-[1px]">
                            <span className="h-0.5 w-0.5 rounded-full bg-slate-900" />
                          </span>
                        </span>
                      ) : apple ? (
                        <span className="drop-shadow-sm">{apple.label}</span>
                      ) : null}
                    </div>
                  );
                })}
              </div>

              <div className="text-xs font-bold" style={{ color: 'var(--text-muted)' }}>
                {t.games.snakeQuiz.lengthLabel}: <span className="tabular-nums">{snake.length}</span>
              </div>
            </div>

            {/* Right: Question Legend + Touch/Whiteboard D-Pad */}
            <div className="md:col-span-6 flex flex-col gap-3">
              <div
                className="rounded-3xl border-2 p-3.5 sm:p-4"
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
              >
                <p className="text-xs font-extrabold uppercase tracking-wide mb-1" style={{ color: 'var(--primary)' }}>
                  {t.games.snakeQuiz.eatRightAnswer}
                </p>
                <h2
                  className={`font-heading font-extrabold ${
                    whiteboard || grade === 0 ? 'text-xl sm:text-2xl' : 'text-lg sm:text-xl'
                  }`}
                >
                  {getLocalizedText(current.prompt, lang)}
                </h2>

                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {current.options.map((opt, idx) => (
                    <div
                      key={`${current.id}-legend-${idx}`}
                      className="flex items-center gap-2 rounded-2xl border px-3 py-2 text-sm sm:text-base font-bold"
                      style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)' }}
                    >
                      <span
                        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-heading text-xs font-extrabold text-white"
                        style={{ backgroundColor: APPLE_COLORS[idx] }}
                      >
                        {APPLE_LETTERS[idx]}
                      </span>
                      <span className="truncate">{getLocalizedText(opt, lang)}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* D-Pad Controls */}
              <div
                className="rounded-3xl border-2 p-3 flex flex-col items-center gap-1.5"
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
              >
                <button
                  type="button"
                  aria-label="Up"
                  onPointerDown={(e) => {
                    e.preventDefault();
                    playClick(soundEnabled);
                    changeDirection('UP');
                  }}
                  onClick={(e) => {
                    if (e.detail === 0) changeDirection('UP');
                  }}
                  className={`btn-tactile flex items-center justify-center rounded-2xl border-2 border-b-4 ${
                    whiteboard ? 'w-16 h-16' : 'w-14 h-12'
                  }`}
                  style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)' }}
                >
                  <ArrowUp className="w-6 h-6" />
                </button>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Left"
                    onPointerDown={(e) => {
                      e.preventDefault();
                      playClick(soundEnabled);
                      changeDirection('LEFT');
                    }}
                    onClick={(e) => {
                      if (e.detail === 0) changeDirection('LEFT');
                    }}
                    className={`btn-tactile flex items-center justify-center rounded-2xl border-2 border-b-4 ${
                      whiteboard ? 'w-16 h-16' : 'w-14 h-12'
                    }`}
                    style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)' }}
                  >
                    <ArrowLeft className="w-6 h-6" />
                  </button>
                  <button
                    type="button"
                    aria-label="Down"
                    onPointerDown={(e) => {
                      e.preventDefault();
                      playClick(soundEnabled);
                      changeDirection('DOWN');
                    }}
                    onClick={(e) => {
                      if (e.detail === 0) changeDirection('DOWN');
                    }}
                    className={`btn-tactile flex items-center justify-center rounded-2xl border-2 border-b-4 ${
                      whiteboard ? 'w-16 h-16' : 'w-14 h-12'
                    }`}
                    style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)' }}
                  >
                    <ArrowDown className="w-6 h-6" />
                  </button>
                  <button
                    type="button"
                    aria-label="Right"
                    onPointerDown={(e) => {
                      e.preventDefault();
                      playClick(soundEnabled);
                      changeDirection('RIGHT');
                    }}
                    onClick={(e) => {
                      if (e.detail === 0) changeDirection('RIGHT');
                    }}
                    className={`btn-tactile flex items-center justify-center rounded-2xl border-2 border-b-4 ${
                      whiteboard ? 'w-16 h-16' : 'w-14 h-12'
                    }`}
                    style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)' }}
                  >
                    <ArrowRight className="w-6 h-6" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )
      )}
    </GameShell>
  );
};
