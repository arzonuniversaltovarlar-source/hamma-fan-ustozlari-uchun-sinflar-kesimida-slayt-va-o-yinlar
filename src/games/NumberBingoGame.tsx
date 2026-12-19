import React, { useEffect, useMemo, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { motion } from 'motion/react';
import { Check, Grid3X3, Sparkles, Trophy } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useTeamSession } from '../context/TeamSessionContext';
import { getLocalizedText } from '../i18n';
import { Difficulty, GameConfig, GradeLevel, LocalizedText, QuizQuestion } from '../types/curriculum';
import { generateDynamicMathQuestions } from '../utils/mathGenerator';
import { gameMusic } from '../utils/music';
import { shuffleArray, shuffleQuizQuestion } from '../utils/shuffle';
import { playCorrect, playVictory, playWrong } from '../utils/sound';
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

interface BingoRoundData {
  gridSize: 3 | 4;
  cells: {
    id: string;
    answer: LocalizedText;
    key: string;
  }[];
  targets: {
    question: QuizQuestion;
    targetCellIdx: number;
    teamOptions: { label: LocalizedText; cellIdx: number }[];
  }[];
}

function countBingoLines(owners: (number | null)[], gridSize: number, ownerId: number): number {
  let lines = 0;
  for (let r = 0; r < gridSize; r += 1) {
    let ok = true;
    for (let c = 0; c < gridSize; c += 1) {
      if (owners[r * gridSize + c] !== ownerId) {
        ok = false;
        break;
      }
    }
    if (ok) lines += 1;
  }
  for (let c = 0; c < gridSize; c += 1) {
    let ok = true;
    for (let r = 0; r < gridSize; r += 1) {
      if (owners[r * gridSize + c] !== ownerId) {
        ok = false;
        break;
      }
    }
    if (ok) lines += 1;
  }
  let diag1 = true;
  let diag2 = true;
  for (let i = 0; i < gridSize; i += 1) {
    if (owners[i * gridSize + i] !== ownerId) diag1 = false;
    if (owners[i * gridSize + (gridSize - 1 - i)] !== ownerId) diag2 = false;
  }
  if (diag1) lines += 1;
  if (diag2) lines += 1;
  return lines;
}

export const NumberBingoGame: React.FC<Props> = ({
  game,
  grade,
  hasNextGame,
  onComplete,
  onNextGame,
  onExit,
}) => {
  const { lang, soundEnabled, whiteboard, t } = useApp();
  const teamSession = useTeamSession();
  const teamCount = teamSession?.teamCount ?? 1;
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [seed, setSeed] = useState(0);

  useEffect(() => {
    teamSession?.setNativeTeamScoring(teamCount > 1);
    return () => {
      teamSession?.setNativeTeamScoring(false);
    };
  }, [teamSession, teamCount]);

  const bingoData: BingoRoundData = useMemo(() => {
    const gridSize: 3 | 4 = grade <= 1 || difficulty === 'easy' ? 3 : 4;
    const needed = gridSize * gridSize;
    const mode = game.dynamicMathMode ?? 'grade-arcade';
    const raw =
      game.quizQuestions && game.quizQuestions.length >= needed && !game.dynamicMathMode
        ? game.quizQuestions
        : generateDynamicMathQuestions(mode, grade, difficulty, needed * 3);

    const unique: QuizQuestion[] = [];
    const seen = new Set<string>();
    for (const q of shuffleArray(raw)) {
      const sh = shuffleQuizQuestion(q);
      const ansKey = sh.options[sh.correctIndex]?.uz ?? '';
      if (!ansKey || seen.has(ansKey)) continue;
      seen.add(ansKey);
      unique.push(sh);
      if (unique.length >= needed) break;
    }

    // Pad safely if static bank had fewer unique answers
    while (unique.length < needed) {
      const fallback = generateDynamicMathQuestions(mode, grade, difficulty, 12);
      let added = false;
      for (const q of fallback) {
        const sh = shuffleQuizQuestion(q);
        const ansKey = sh.options[sh.correctIndex]?.uz ?? '';
        if (!ansKey || seen.has(ansKey)) continue;
        seen.add(ansKey);
        unique.push(sh);
        added = true;
        if (unique.length >= needed) break;
      }
      if (!added) break;
    }

    const activePool = unique.slice(0, needed);
    const cellEntries = shuffleArray(
      activePool.map((q, idx) => ({
        id: `cell-${seed}-${idx}`,
        answer: q.options[q.correctIndex],
        key: q.options[q.correctIndex].uz,
        sourceQ: q,
      }))
    );

    const roundLimit = Math.min(cellEntries.length, gridSize === 3 ? 7 : 10);
    const targetOrder = shuffleArray(
      cellEntries.map((c, cellIdx) => ({ cellIdx, sourceQ: c.sourceQ }))
    ).slice(0, roundLimit);

    const optionCount = grade === 0 || teamCount >= 4 ? 3 : 4;
    const targets = targetOrder.map(({ cellIdx, sourceQ }) => {
      const correctOpt = { label: sourceQ.options[sourceQ.correctIndex], cellIdx };
      const otherCells = shuffleArray(
        cellEntries
          .map((c, idx) => ({ label: c.answer, cellIdx: idx }))
          .filter((item) => item.cellIdx !== cellIdx)
      ).slice(0, optionCount - 1);
      return {
        question: sourceQ,
        targetCellIdx: cellIdx,
        teamOptions: shuffleArray([correctOpt, ...otherCells]),
      };
    });

    return {
      gridSize,
      cells: cellEntries.map(({ id, answer, key }) => ({ id, answer, key })),
      targets,
    };
  }, [game.dynamicMathMode, game.quizQuestions, grade, difficulty, seed, teamCount]);

  const [qIndex, setQIndex] = useState(0);
  const [owners, setOwners] = useState<(number | null)[]>(() =>
    Array.from({ length: bingoData.cells.length }, () => null)
  );
  const [linesByOwner, setLinesByOwner] = useState<Record<number, number>>({});
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [roundWinner, setRoundWinner] = useState<number | null>(null);
  const [bingoBanner, setBingoBanner] = useState<string | null>(null);
  const [blockedTeams, setBlockedTeams] = useState<boolean[]>(() =>
    Array.from({ length: teamCount }, () => false)
  );
  const [feedback, setFeedback] = useState<{ type: 'correct' | 'wrong'; message: string } | null>(null);
  const [finished, setFinished] = useState(false);

  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  // Re-sync owners array length if gridSize changed via difficulty toggle
  useEffect(() => {
    setOwners(Array.from({ length: bingoData.cells.length }, () => null));
  }, [bingoData.cells.length]);

  useEffect(() => {
    const ratio = bingoData.targets.length > 0 ? qIndex / bingoData.targets.length : 0;
    gameMusic.updateConfig('number-bingo', grade, 1 + ratio * 0.14);
  }, [qIndex, bingoData.targets.length, grade]);

  const current = bingoData.targets[qIndex];

  const restart = () => {
    if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    setSeed((s) => s + 1);
    setQIndex(0);
    setOwners(Array.from({ length: bingoData.cells.length }, () => null));
    setLinesByOwner({});
    setScore(0);
    setMistakes(0);
    setRoundWinner(null);
    setBingoBanner(null);
    setBlockedTeams(Array.from({ length: teamCount }, () => false));
    setFeedback(null);
    setFinished(false);
    teamSession?.resetScores();
  };

  const handleDifficultyChange = (d: Difficulty) => {
    setDifficulty(d);
    restart();
  };

  const claimCell = (cellIdx: number, ownerId: number, teamIdxForPoints: number | null) => {
    const nextOwners = owners.map((val, idx) => (idx === cellIdx ? ownerId : val));
    setOwners(nextOwners);

    const prevLines = linesByOwner[ownerId] ?? 0;
    const newLines = countBingoLines(nextOwners, bingoData.gridSize, ownerId);
    const gotNewBingo = newLines > prevLines;

    if (gotNewBingo) {
      setLinesByOwner((prev) => ({ ...prev, [ownerId]: newLines }));
      setBingoBanner(t.games.numberBingo.bingoCall);
      playVictory(soundEnabled);
      confetti({ particleCount: 55, spread: 65, origin: { y: 0.6 } });
      if (teamIdxForPoints !== null && teamSession) {
        teamSession.awardPointsToTeam(teamIdxForPoints, 20);
      } else {
        setScore((s) => s + 20);
      }
    } else {
      playCorrect(soundEnabled);
    }

    if (teamIdxForPoints !== null && teamSession) {
      teamSession.awardPointsToTeam(teamIdxForPoints, 10);
    } else {
      setScore((s) => s + 10);
    }

    setRoundWinner(ownerId);

    timeoutRef.current = window.setTimeout(() => {
      setBingoBanner(null);
      if (qIndex + 1 >= bingoData.targets.length) {
        const stars = teamCount > 1 ? 3 : mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;
        setFinished(true);
        onComplete(stars);
      } else {
        setQIndex((i) => i + 1);
        setRoundWinner(null);
        setBlockedTeams(Array.from({ length: teamCount }, () => false));
        setFeedback(null);
      }
    }, gotNewBingo ? 1200 : 800);
  };

  const handleSoloCellTap = (cellIdx: number) => {
    if (!current || roundWinner !== null || finished || owners[cellIdx] !== null) return;
    if (cellIdx === current.targetCellIdx) {
      const praise = t.games.correctPraise[qIndex % t.games.correctPraise.length];
      setFeedback({
        type: 'correct',
        message: `${praise} ${getLocalizedText(current.question.explanation, lang)}`,
      });
      claimCell(cellIdx, 0, null);
    } else {
      playWrong(soundEnabled);
      setMistakes((m) => m + 1);
      setFeedback({
        type: 'wrong',
        message: `${t.games.gentleTryAgain} ${getLocalizedText(current.question.explanation, lang)}`,
      });
    }
  };

  const handleTeamTap = (teamIdx: number, chosenCellIdx: number) => {
    if (!current || roundWinner !== null || finished || blockedTeams[teamIdx] || !teamSession) return;
    const team = teamSession.teams[teamIdx];
    if (!team) return;

    if (chosenCellIdx === current.targetCellIdx) {
      const praise = t.games.correctPraise[qIndex % t.games.correctPraise.length];
      setFeedback({
        type: 'correct',
        message: `${team.name}: ${praise} ${getLocalizedText(
          current.question.explanation,
          lang
        )}`,
      });
      claimCell(chosenCellIdx, teamIdx, teamIdx);
    } else {
      playWrong(soundEnabled);
      setBlockedTeams((prev) => prev.map((b, i) => (i === teamIdx ? true : b)));
      setFeedback({
        type: 'wrong',
        message: `${team.name}: ${t.games.tryAgain}`,
      });
      window.setTimeout(() => {
        setBlockedTeams((prev) => prev.map((b, i) => (i === teamIdx ? false : b)));
      }, 650);
    }
  };

  const displayScore =
    teamSession && teamCount > 1
      ? Math.max(...teamSession.teams.map((tm) => tm.score), 0)
      : score;

  const totalLines = Object.values(linesByOwner).reduce((sum, n) => sum + n, 0);
  const starsEarned = teamCount > 1 ? 3 : mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;

  const teamGridCols =
    teamCount === 2
      ? 'grid-cols-1 sm:grid-cols-2'
      : teamCount === 3
      ? 'grid-cols-1 sm:grid-cols-3'
      : teamCount === 4
      ? 'grid-cols-2 lg:grid-cols-4'
      : 'grid-cols-2 md:grid-cols-3 lg:grid-cols-5';

  return (
    <GameShell
      title={getLocalizedText(game.title, lang)}
      instruction={getLocalizedText(game.instruction, lang)}
      grade={grade}
      difficulty={difficulty}
      onDifficultyChange={handleDifficultyChange}
      score={displayScore}
      progressLabel={`${Math.min(qIndex + 1, bingoData.targets.length)}/${bingoData.targets.length}`}
      hintText={
        current?.question.hint
          ? getLocalizedText(current.question.hint, lang)
          : getLocalizedText(current?.question.explanation ?? game.instruction, lang)
      }
      onRestart={restart}
      onExit={onExit}
      feedback={feedback}
      finished={finished}
    >
      {finished ? (
        <GameFinishModal
          stars={starsEarned}
          score={displayScore}
          maxScore={bingoData.targets.length * 10 + 40}
          hasNextGame={hasNextGame}
          onRetry={restart}
          onNextGame={onNextGame}
          onExit={onExit}
          hideMascot={grade >= 7}
        />
      ) : (
        current && (
          <div className="flex flex-col gap-2 max-w-[1380px] w-full mx-auto">
            {/* Target Equation & Bingo Line Counter */}
            <div
              className="shrink-0 rounded-2xl border-2 px-3 sm:px-4 py-2 flex flex-wrap items-center justify-between gap-2"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--border)',
                boxShadow: 'var(--notebook-shadow)',
              }}
            >
              <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold" style={{ color: 'var(--primary)' }}>
                <Grid3X3 className="w-4 h-4" />
                <span>{t.games.numberBingo.targetPrompt}:</span>
              </div>

              <div className="flex-1 min-w-[190px] text-center">
                <span className="font-heading font-extrabold text-xl sm:text-2xl md:text-3xl">
                  {getLocalizedText(current.question.prompt, lang)}
                </span>
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1 text-xs sm:text-sm font-extrabold" style={{ backgroundColor: 'var(--surface-alt)' }}>
                <Sparkles className="w-4 h-4 text-[#FFB020]" />
                <span>
                  {t.games.numberBingo.linesLabel}: {totalLines}
                </span>
              </div>
            </div>

            {bingoBanner && (
              <motion.div
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="shrink-0 rounded-xl py-1.5 px-4 text-center font-heading font-extrabold text-lg sm:text-2xl text-white shadow-md"
                style={{ backgroundColor: '#F59E0B' }}
              >
                {bingoBanner} +20
              </motion.div>
            )}

            {/* Shared Bingo Card */}
            <div
              className="shrink-0 rounded-2xl border-2 p-2 sm:p-2.5 mx-auto w-full"
              style={{
                maxWidth: teamCount > 1 ? '480px' : '640px',
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--border)',
              }}
            >
              <div
                className={`grid gap-1.5 ${
                  bingoData.gridSize === 3 ? 'grid-cols-3' : 'grid-cols-4'
                }`}
              >
                {bingoData.cells.map((cell, idx) => {
                  const owner = owners[idx];
                  const claimedTeam =
                    owner !== null && teamCount > 1 && teamSession ? teamSession.teams[owner] : null;
                  const isClaimedSolo = owner !== null && teamCount <= 1;
                  const isJustWon = roundWinner !== null && idx === current.targetCellIdx;

                  const bg = claimedTeam
                    ? claimedTeam.color
                    : isClaimedSolo
                    ? 'var(--success-bg)'
                    : 'var(--surface-alt)';
                  const border = claimedTeam
                    ? claimedTeam.color
                    : isClaimedSolo
                    ? 'var(--success)'
                    : 'var(--border)';
                  const textColor = claimedTeam
                    ? '#FFFFFF'
                    : isClaimedSolo
                    ? 'var(--success)'
                    : 'var(--text)';

                  return (
                    <motion.button
                      key={cell.id}
                      type="button"
                      animate={{ scale: isJustWon ? [1, 1.09, 1] : 1 }}
                      disabled={teamCount > 1 || owner !== null || roundWinner !== null}
                      onClick={() => handleSoloCellTap(idx)}
                      className={`btn-tactile rounded-xl border-2 border-b-4 font-heading font-extrabold flex flex-col items-center justify-center px-1 transition-all ${
                        teamCount > 1
                          ? bingoData.gridSize === 4
                            ? 'min-h-[34px] sm:min-h-[40px] text-xs sm:text-sm'
                            : 'min-h-[40px] sm:min-h-[46px] text-sm sm:text-base'
                          : bingoData.gridSize === 4
                          ? whiteboard
                            ? 'min-h-[62px] text-base sm:text-xl'
                            : 'min-h-[52px] sm:min-h-[62px] text-sm sm:text-lg'
                          : whiteboard
                          ? 'min-h-[76px] text-xl sm:text-2xl'
                          : 'min-h-[64px] sm:min-h-[76px] text-lg sm:text-xl'
                      }`}
                      style={{
                        backgroundColor: bg,
                        borderColor: border,
                        color: textColor,
                      }}
                    >
                      <span className="leading-tight break-words text-center">
                        {getLocalizedText(cell.answer, lang)}
                      </span>
                      {claimedTeam && (
                        <span className="text-[10px] font-black leading-none mt-0.5 opacity-90">
                          T{(owner ?? 0) + 1}
                        </span>
                      )}
                      {isClaimedSolo && <Check className="w-3 h-3 mt-0.5" />}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Simultaneous Multi-Team Answer Buzzers to Claim Bingo Cells */}
            {teamCount > 1 && teamSession && (
              <div className={`shrink-0 grid gap-2 ${teamGridCols}`}>
                {teamSession.teams.map((team, tIdx) => {
                  const isWinner = roundWinner === tIdx;
                  const isBlocked = blockedTeams[tIdx];
                  return (
                    <div
                      key={team.id}
                      className="flex flex-col gap-1 rounded-2xl border-3 p-1.5 sm:p-2 transition-all"
                      style={{
                        backgroundColor: 'var(--surface)',
                        borderColor: isWinner ? 'var(--success)' : team.color,
                      }}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className="inline-flex items-center gap-1.5 font-heading text-xs sm:text-sm font-extrabold truncate"
                          style={{ color: team.color }}
                        >
                          <span
                            className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-black text-white"
                            style={{ backgroundColor: team.color }}
                          >
                            {tIdx + 1}
                          </span>
                          <span className="truncate">{team.name}</span>
                        </span>
                        <span className="inline-flex items-center gap-0.5 font-heading text-sm font-extrabold tabular-nums">
                          <Trophy className="w-3.5 h-3.5 text-[#FFB020]" />
                          {team.score}
                        </span>
                      </div>
                      <div className={`grid gap-1 ${teamCount <= 3 ? 'grid-cols-2' : 'grid-cols-1'}`}>
                        {current.teamOptions.map((opt, oIdx) => {
                          const isTarget = opt.cellIdx === current.targetCellIdx;
                          return (
                            <button
                              key={`bingo-tm-${tIdx}-${qIndex}-${oIdx}`}
                              type="button"
                              disabled={roundWinner !== null || isBlocked}
                              onPointerDown={(e) => {
                                e.preventDefault();
                                handleTeamTap(tIdx, opt.cellIdx);
                              }}
                              onClick={(e) => {
                                if (e.detail === 0) handleTeamTap(tIdx, opt.cellIdx);
                              }}
                              className={`btn-tactile touch-manipulation rounded-xl border-2 border-b-4 px-2 py-1 font-heading font-extrabold disabled:opacity-45 ${
                                whiteboard
                                  ? teamCount >= 4
                                    ? 'text-sm min-h-[42px]'
                                    : 'text-base min-h-[46px]'
                                  : teamCount >= 4
                                  ? 'text-xs sm:text-sm min-h-[38px]'
                                  : 'text-sm sm:text-base min-h-[40px]'
                              }`}
                              style={{
                                backgroundColor:
                                  isWinner && isTarget ? 'var(--success-bg)' : 'var(--surface-alt)',
                                borderColor:
                                  isWinner && isTarget ? 'var(--success)' : team.color,
                                color: isWinner && isTarget ? 'var(--success)' : 'var(--text)',
                              }}
                            >
                              {getLocalizedText(opt.label, lang)}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )
      )}
    </GameShell>
  );
};
