import React, { useMemo, useState } from 'react';
import { ArrowUp, Bot, CornerUpLeft, CornerUpRight, Flag, Play, RotateCcw, Star, Undo2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getLocalizedText } from '../i18n';
import { Difficulty, GameConfig, GradeLevel } from '../types/curriculum';
import { playClick, playCorrect, playStep, playWrong } from '../utils/sound';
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

type Cmd = 'F' | 'L' | 'R';
type Dir = 'N' | 'E' | 'S' | 'W';

const DIRS: Dir[] = ['N', 'E', 'S', 'W'];
const DELTA: Record<Dir, { dx: number; dy: number }> = {
  N: { dx: 0, dy: -1 },
  E: { dx: 1, dy: 0 },
  S: { dx: 0, dy: 1 },
  W: { dx: -1, dy: 0 },
};
const DIR_ROTATION: Record<Dir, number> = {
  N: 0,
  E: 90,
  S: 180,
  W: 270,
};

export const RobotMazeGame: React.FC<Props> = ({
  game,
  grade,
  hasNextGame,
  onComplete,
  onNextGame,
  onExit,
}) => {
  const { lang, soundEnabled, t } = useApp();
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');

  const puzzles = useMemo(() => {
    const all = game.mazePuzzles ?? [];
    if (difficulty === 'easy') return all.slice(0, 2);
    return all;
  }, [game.mazePuzzles, difficulty]);

  const [levelIdx, setLevelIdx] = useState(0);
  const puzzle = puzzles[levelIdx] ?? puzzles[0];

  const [commands, setCommands] = useState<Cmd[]>([]);
  const [robotPos, setRobotPos] = useState(() => ({
    x: puzzle?.start.x ?? 0,
    y: puzzle?.start.y ?? 0,
    dir: puzzle?.start.dir ?? 'E',
  }));
  const [running, setRunning] = useState(false);
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [feedback, setFeedback] = useState<{ type: 'correct' | 'wrong'; message: string } | null>(null);
  const [finished, setFinished] = useState(false);

  const resetPositionOnly = (p = puzzle) => {
    if (!p) return;
    setRobotPos({ x: p.start.x, y: p.start.y, dir: p.start.dir });
    setRunning(false);
  };

  const restartAll = () => {
    const first = puzzles[0];
    setLevelIdx(0);
    setCommands([]);
    setScore(0);
    setMistakes(0);
    setFeedback(null);
    setFinished(false);
    if (first) setRobotPos({ x: first.start.x, y: first.start.y, dir: first.start.dir });
    setRunning(false);
  };

  const addCmd = (cmd: Cmd) => {
    if (!puzzle || running || commands.length >= puzzle.maxCommands) return;
    playClick(soundEnabled);
    setCommands((prev) => [...prev, cmd]);
    setFeedback(null);
  };

  const runProgram = () => {
    if (!puzzle || running || commands.length === 0) return;
    setRunning(true);
    setFeedback(null);
    let curr = { x: puzzle.start.x, y: puzzle.start.y, dir: puzzle.start.dir as Dir };
    setRobotPos(curr);

    let stepIdx = 0;
    const stepTimer = window.setInterval(() => {
      if (stepIdx >= commands.length) {
        window.clearInterval(stepTimer);
        if (curr.x === puzzle.goal.x && curr.y === puzzle.goal.y) {
          playCorrect(soundEnabled);
          setScore((s) => s + 15);
          setFeedback({ type: 'correct', message: t.games.robotCommands.reachedGoal });
          window.setTimeout(() => {
            if (levelIdx + 1 >= puzzles.length) {
              const stars = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
              setFinished(true);
              onComplete(stars);
            } else {
              const nextLvl = levelIdx + 1;
              const nextPuzzle = puzzles[nextLvl];
              setLevelIdx(nextLvl);
              setCommands([]);
              setRobotPos({ x: nextPuzzle.start.x, y: nextPuzzle.start.y, dir: nextPuzzle.start.dir });
              setRunning(false);
              setFeedback(null);
            }
          }, 950);
        } else {
          playWrong(soundEnabled);
          setMistakes((m) => m + 1);
          setFeedback({ type: 'wrong', message: t.games.robotCommands.notAtGoal });
          resetPositionOnly(puzzle);
        }
        return;
      }

      const cmd = commands[stepIdx];
      stepIdx++;
      playStep(soundEnabled);

      if (cmd === 'L') {
        const idx = DIRS.indexOf(curr.dir);
        curr = { ...curr, dir: DIRS[(idx + 3) % 4] };
      } else if (cmd === 'R') {
        const idx = DIRS.indexOf(curr.dir);
        curr = { ...curr, dir: DIRS[(idx + 1) % 4] };
      } else {
        const d = DELTA[curr.dir];
        const nx = curr.x + d.dx;
        const ny = curr.y + d.dy;
        const outOfBounds = nx < 0 || ny < 0 || nx >= puzzle.gridSize || ny >= puzzle.gridSize;
        const hitWall = puzzle.walls.some((w) => w.x === nx && w.y === ny);
        if (outOfBounds || hitWall) {
          window.clearInterval(stepTimer);
          playWrong(soundEnabled);
          setMistakes((m) => m + 1);
          setFeedback({ type: 'wrong', message: t.games.robotCommands.hitWall });
          window.setTimeout(() => resetPositionOnly(puzzle), 550);
          return;
        }
        curr = { ...curr, x: nx, y: ny };
      }
      setRobotPos({ ...curr });
    }, 340);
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
        restartAll();
      }}
      score={score}
      progressLabel={`${levelIdx + 1}/${puzzles.length}`}
      hintText={puzzle ? getLocalizedText(puzzle.hint, lang) : undefined}
      onRestart={restartAll}
      onExit={onExit}
      feedback={feedback}
      finished={finished}
      bottomAction={
        <button
          type="button"
          onClick={runProgram}
          disabled={running || commands.length === 0}
          className="btn-tactile inline-flex items-center gap-1.5 rounded-xl border-b-4 px-5 py-2 font-heading text-sm sm:text-base font-extrabold disabled:opacity-45"
          style={{
            backgroundColor: 'var(--primary)',
            borderColor: 'var(--primary-shadow)',
            color: 'var(--primary-fg)',
          }}
        >
          <Play className="w-4 h-4" />
          <span>{t.games.robotCommands.run}</span>
        </button>
      }
    >
      {finished ? (
        <GameFinishModal
          stars={starsEarned}
          score={score}
          maxScore={puzzles.length * 15}
          hasNextGame={hasNextGame}
          onRetry={restartAll}
          onNextGame={onNextGame}
          onExit={onExit}
          hideMascot={grade >= 7}
        />
      ) : (
        puzzle && (
          <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-4 max-w-4xl w-full mx-auto">
            {/* Maze Grid */}
            <div className="flex flex-col items-center gap-2">
              <h2 className="font-heading text-base sm:text-lg font-extrabold">
                {getLocalizedText(puzzle.title, lang)}
              </h2>
              <div
                className="grid gap-1.5 rounded-3xl border-2 p-3 shadow-sm"
                style={{
                  gridTemplateColumns: `repeat(${puzzle.gridSize}, minmax(0, 1fr))`,
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--border)',
                  width: 'min(100%, 300px)',
                }}
              >
                {Array.from({ length: puzzle.gridSize * puzzle.gridSize }).map((_, idx) => {
                  const x = idx % puzzle.gridSize;
                  const y = Math.floor(idx / puzzle.gridSize);
                  const isWall = puzzle.walls.some((w) => w.x === x && w.y === y);
                  const isGoal = puzzle.goal.x === x && puzzle.goal.y === y;
                  const isRobot = robotPos.x === x && robotPos.y === y;
                  const hasStar = puzzle.stars?.some((s) => s.x === x && s.y === y);

                  return (
                    <div
                      key={`${x}-${y}`}
                      className="aspect-square rounded-xl flex items-center justify-center text-xl sm:text-2xl font-bold border"
                      style={{
                        backgroundColor: isWall
                          ? '#334155'
                          : isGoal
                          ? 'var(--success-bg)'
                          : 'var(--surface-alt)',
                        backgroundImage: isWall
                          ? 'repeating-linear-gradient(0deg, rgba(255,255,255,0.08) 0 1px, transparent 1px 10px), repeating-linear-gradient(90deg, rgba(255,255,255,0.08) 0 1px, transparent 1px 14px)'
                          : undefined,
                        borderColor: isGoal ? 'var(--success)' : 'var(--border)',
                      }}
                    >
                      {isRobot ? (
                        <span
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white shadow transition-transform duration-200"
                          style={{ transform: `rotate(${DIR_ROTATION[robotPos.dir]}deg)` }}
                          aria-label="Robot"
                        >
                          <Bot className="w-5 h-5" />
                        </span>
                      ) : isGoal ? (
                        <Flag className="w-6 h-6 text-emerald-600" aria-label="Goal" />
                      ) : isWall ? (
                        <span className="sr-only">Wall</span>
                      ) : hasStar ? (
                        <Star className="w-5 h-5 text-amber-500 fill-amber-400" aria-hidden="true" />
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Command Blocks & Queue */}
            <div
              className="flex flex-col gap-3 rounded-3xl border-2 p-4"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              <div className="flex items-center justify-between text-xs sm:text-sm font-bold" style={{ color: 'var(--text-muted)' }}>
                <span>{t.games.robotCommands.stepsLeft}</span>
                <span className="tabular-nums">
                  {commands.length} / {puzzle.maxCommands}
                </span>
              </div>

              {/* Command queue */}
              <div
                className="min-h-[64px] flex flex-wrap items-center gap-1.5 rounded-2xl border p-2.5"
                style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)' }}
              >
                {commands.map((c, idx) => (
                  <span
                    key={idx}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl font-heading text-sm font-extrabold"
                    style={{ backgroundColor: 'var(--primary)', color: 'var(--primary-fg)' }}
                  >
                    {c === 'F' ? '↑' : c === 'L' ? '↶' : '↷'}
                  </span>
                ))}
              </div>

              {/* Command buttons */}
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  disabled={running}
                  onClick={() => addCmd('L')}
                  className="btn-tactile flex flex-col items-center justify-center gap-1 rounded-2xl border-2 border-b-4 p-2.5 text-xs sm:text-sm font-extrabold"
                  style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)' }}
                >
                  <CornerUpLeft className="w-5 h-5" />
                  <span>{t.games.robotCommands.left}</span>
                </button>

                <button
                  type="button"
                  disabled={running}
                  onClick={() => addCmd('F')}
                  className="btn-tactile flex flex-col items-center justify-center gap-1 rounded-2xl border-2 border-b-4 p-2.5 text-xs sm:text-sm font-extrabold"
                  style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)' }}
                >
                  <ArrowUp className="w-5 h-5" />
                  <span>{t.games.robotCommands.forward}</span>
                </button>

                <button
                  type="button"
                  disabled={running}
                  onClick={() => addCmd('R')}
                  className="btn-tactile flex flex-col items-center justify-center gap-1 rounded-2xl border-2 border-b-4 p-2.5 text-xs sm:text-sm font-extrabold"
                  style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)' }}
                >
                  <CornerUpRight className="w-5 h-5" />
                  <span>{t.games.robotCommands.right}</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={running || commands.length === 0}
                  onClick={() => {
                    playClick(soundEnabled);
                    setCommands((c) => c.slice(0, -1));
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs sm:text-sm font-bold disabled:opacity-40"
                  style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)' }}
                >
                  <Undo2 className="w-4 h-4" />
                  <span>{t.games.robotCommands.undo}</span>
                </button>
                <button
                  type="button"
                  disabled={running}
                  onClick={() => {
                    playClick(soundEnabled);
                    setCommands([]);
                    resetPositionOnly(puzzle);
                    setFeedback(null);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs sm:text-sm font-bold disabled:opacity-40"
                  style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)' }}
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{t.games.robotCommands.reset}</span>
                </button>
              </div>
            </div>
          </div>
        )
      )}
    </GameShell>
  );
};
