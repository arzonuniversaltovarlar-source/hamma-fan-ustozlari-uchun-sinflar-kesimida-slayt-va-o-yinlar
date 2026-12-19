import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Scale, Trophy } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useTeamSession } from '../context/TeamSessionContext';
import { getLocalizedText } from '../i18n';
import { CompareOpsItem, Difficulty, GameConfig, GradeLevel } from '../types/curriculum';
import { generateCompareOpsItems } from '../utils/mathGenerator';
import { gameMusic } from '../utils/music';
import { shuffleArray } from '../utils/shuffle';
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

const SIGNS: ('<' | '=' | '>')[] = ['<', '=', '>'];

export const CompareOpsGame: React.FC<Props> = ({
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

  const items: CompareOpsItem[] = useMemo(() => {
    const count = Math.max(8, teamCount * 2 + 2);
    if (game.dynamicCompareOps || !game.compareOpsItems || game.compareOpsItems.length === 0) {
      return generateCompareOpsItems(grade, difficulty, count);
    }
    return shuffleArray(game.compareOpsItems);
  }, [game.compareOpsItems, game.dynamicCompareOps, grade, difficulty, seed, teamCount]);

  const [qIndex, setQIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [revealedSign, setRevealedSign] = useState<'<' | '=' | '>' | null>(null);
  const [mistakesOnCurrent, setMistakesOnCurrent] = useState(0);
  const [totalMistakes, setTotalMistakes] = useState(0);
  const [roundWinner, setRoundWinner] = useState<number | null>(null);
  const [blockedTeams, setBlockedTeams] = useState<boolean[]>(() =>
    Array.from({ length: teamCount }, () => false)
  );
  const [feedback, setFeedback] = useState<{ type: 'correct' | 'wrong'; message: string } | null>(null);
  const [finished, setFinished] = useState(false);

  const timeoutRef = useRef<number | null>(null);
  const current = items[qIndex];

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  useEffect(() => {
    const ratio = items.length > 0 ? qIndex / items.length : 0;
    gameMusic.updateConfig('compare-ops', grade, 1 + ratio * 0.14);
  }, [qIndex, items.length, grade]);

  const restart = () => {
    if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    setSeed((s) => s + 1);
    setQIndex(0);
    setScore(0);
    setRevealedSign(null);
    setMistakesOnCurrent(0);
    setTotalMistakes(0);
    setRoundWinner(null);
    setBlockedTeams(Array.from({ length: teamCount }, () => false));
    setFeedback(null);
    setFinished(false);
    teamSession?.resetScores();
  };

  const handleDifficultyChange = (d: Difficulty) => {
    setDifficulty(d);
    restart();
  };

  const advanceRound = () => {
    timeoutRef.current = window.setTimeout(() => {
      if (qIndex + 1 >= items.length) {
        const stars = teamCount > 1 ? 3 : totalMistakes <= 1 ? 3 : totalMistakes <= 3 ? 2 : 1;
        setFinished(true);
        onComplete(stars);
      } else {
        setQIndex((i) => i + 1);
        setRevealedSign(null);
        setMistakesOnCurrent(0);
        setRoundWinner(null);
        setBlockedTeams(Array.from({ length: teamCount }, () => false));
        setFeedback(null);
      }
    }, 1050);
  };

  const handleSoloPick = (sign: '<' | '=' | '>') => {
    if (!current || roundWinner !== null || finished) return;
    if (sign === current.correctSign) {
      playCorrect(soundEnabled);
      setRevealedSign(sign);
      setRoundWinner(0);
      setScore((s) => s + (mistakesOnCurrent === 0 ? 10 : 5));
      const praise = t.games.correctPraise[qIndex % t.games.correctPraise.length];
      setFeedback({
        type: 'correct',
        message: `${praise} ${getLocalizedText(current.explanation, lang)}`,
      });
      advanceRound();
    } else {
      playWrong(soundEnabled);
      setMistakesOnCurrent((m) => m + 1);
      setTotalMistakes((m) => m + 1);
      setFeedback({
        type: 'wrong',
        message: t.games.gentleTryAgain,
      });
    }
  };

  const handleTeamPick = (teamIdx: number, sign: '<' | '=' | '>') => {
    if (!current || roundWinner !== null || finished || blockedTeams[teamIdx] || !teamSession) return;
    const team = teamSession.teams[teamIdx];
    if (!team) return;

    if (sign === current.correctSign) {
      playCorrect(soundEnabled);
      setRevealedSign(sign);
      setRoundWinner(teamIdx);
      teamSession.awardPointsToTeam(teamIdx, 10);
      const praise = t.games.correctPraise[qIndex % t.games.correctPraise.length];
      setFeedback({
        type: 'correct',
        message: `${team.name}: ${praise} ${getLocalizedText(current.explanation, lang)}`,
      });
      advanceRound();
    } else {
      playWrong(soundEnabled);
      setBlockedTeams((prev) => prev.map((b, i) => (i === teamIdx ? true : b)));
      setFeedback({
        type: 'wrong',
        message: `${team.name}: ${t.games.gentleTryAgain}`,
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

  const starsEarned = teamCount > 1 ? 3 : totalMistakes <= 1 ? 3 : totalMistakes <= 3 ? 2 : 1;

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
      progressLabel={`${Math.min(qIndex + 1, items.length)}/${items.length}`}
      hintText={getLocalizedText(current?.hint ?? game.instruction, lang)}
      onRestart={restart}
      onExit={onExit}
      feedback={feedback}
      finished={finished}
    >
      {finished ? (
        <GameFinishModal
          stars={starsEarned}
          score={displayScore}
          maxScore={items.length * 10}
          hasNextGame={hasNextGame}
          onRetry={restart}
          onNextGame={onNextGame}
          onExit={onExit}
          hideMascot={grade >= 7}
        />
      ) : (
        current && (
          <div className="flex flex-col gap-3 max-w-[1380px] w-full mx-auto">
            {/* Expression Comparison Arena */}
            <div
              className="rounded-3xl border-2 p-4 sm:p-6 flex flex-col gap-4"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: revealedSign ? 'var(--success)' : 'var(--border)',
                boxShadow: 'var(--notebook-shadow)',
              }}
            >
              <div className="flex items-center justify-between gap-2 text-xs sm:text-sm font-extrabold" style={{ color: 'var(--primary)' }}>
                <span className="inline-flex items-center gap-1.5">
                  <Scale className="w-4 h-4 shrink-0" />
                  <span>{t.games.compareOps.pickSign}</span>
                </span>
                <span style={{ color: 'var(--text-muted)' }}>
                  +  −  ×  ÷
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-11 items-center gap-3">
                {/* Left Expression */}
                <div
                  className="md:col-span-5 rounded-2xl border-2 p-4 sm:p-5 text-center flex flex-col items-center justify-center gap-1"
                  style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)' }}
                >
                  <span className="text-xs font-extrabold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                    {t.games.compareOps.leftSide}
                  </span>
                  <div className={`font-heading font-extrabold tabular-nums ${whiteboard ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl'}`}>
                    {current.leftExpr}
                  </div>
                  {revealedSign !== null && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="rounded-lg px-2.5 py-0.5 text-sm font-extrabold tabular-nums"
                      style={{ backgroundColor: 'var(--success-bg)', color: 'var(--success)' }}
                    >
                      = {current.leftValue}
                    </motion.div>
                  )}
                </div>

                {/* Middle Comparison Circle */}
                <div className="md:col-span-1 flex items-center justify-center">
                  <motion.div
                    key={revealedSign ?? 'pending'}
                    initial={{ scale: 0.85 }}
                    animate={{ scale: 1 }}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-3 flex items-center justify-center font-heading text-3xl sm:text-4xl font-black"
                    style={{
                      backgroundColor: revealedSign ? 'var(--success-bg)' : 'var(--accent)',
                      borderColor: revealedSign ? 'var(--success)' : 'var(--accent-shadow)',
                      color: revealedSign ? 'var(--success)' : 'var(--accent-fg)',
                    }}
                  >
                    {revealedSign ?? '?'}
                  </motion.div>
                </div>

                {/* Right Expression */}
                <div
                  className="md:col-span-5 rounded-2xl border-2 p-4 sm:p-5 text-center flex flex-col items-center justify-center gap-1"
                  style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)' }}
                >
                  <span className="text-xs font-extrabold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                    {t.games.compareOps.rightSide}
                  </span>
                  <div className={`font-heading font-extrabold tabular-nums ${whiteboard ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl'}`}>
                    {current.rightExpr}
                  </div>
                  {revealedSign !== null && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="rounded-lg px-2.5 py-0.5 text-sm font-extrabold tabular-nums"
                      style={{ backgroundColor: 'var(--success-bg)', color: 'var(--success)' }}
                    >
                      = {current.rightValue}
                    </motion.div>
                  )}
                </div>
              </div>
            </div>

            {/* Solo < = > Buttons */}
            {teamCount <= 1 && (
              <div className="grid grid-cols-3 gap-3 max-w-2xl w-full mx-auto">
                {SIGNS.map((sign) => {
                  const isCorrect = revealedSign === sign;
                  return (
                    <button
                      key={sign}
                      type="button"
                      disabled={roundWinner !== null}
                      onClick={() => handleSoloPick(sign)}
                      className={`btn-tactile rounded-2xl border-2 border-b-4 px-5 py-4 font-heading font-black flex flex-col items-center justify-center gap-1 ${
                        whiteboard ? 'min-h-[84px] text-4xl' : 'min-h-[72px] text-3xl'
                      }`}
                      style={{
                        backgroundColor: isCorrect ? 'var(--success-bg)' : 'var(--surface)',
                        borderColor: isCorrect ? 'var(--success)' : 'var(--border)',
                        color: isCorrect ? 'var(--success)' : 'var(--text)',
                      }}
                    >
                      <span>{sign}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Simultaneous Multi-Team Comparison Pads */}
            {teamCount > 1 && teamSession && (
              <div className={`grid gap-2.5 ${teamGridCols}`}>
                {teamSession.teams.map((team, tIdx) => {
                  const isWinner = roundWinner === tIdx;
                  const isBlocked = blockedTeams[tIdx];
                  return (
                    <div
                      key={team.id}
                      className="flex flex-col gap-2 rounded-2xl border-3 p-2.5 transition-all"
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

                      <div className="grid grid-cols-3 gap-1.5">
                        {SIGNS.map((sign) => {
                          const isCorrect = isWinner && sign === current.correctSign;
                          return (
                            <button
                              key={`cmp-${tIdx}-${sign}`}
                              type="button"
                              disabled={roundWinner !== null || isBlocked}
                              onPointerDown={(e) => {
                                e.preventDefault();
                                handleTeamPick(tIdx, sign);
                              }}
                              onClick={(e) => {
                                if (e.detail === 0) handleTeamPick(tIdx, sign);
                              }}
                              className={`btn-tactile touch-manipulation rounded-xl border-2 border-b-4 font-heading font-black disabled:opacity-45 ${
                                whiteboard ? 'min-h-[58px] text-2xl' : 'min-h-[48px] text-xl'
                              }`}
                              style={{
                                backgroundColor: isCorrect ? 'var(--success-bg)' : 'var(--surface-alt)',
                                borderColor: isCorrect ? 'var(--success)' : team.color,
                                color: isCorrect ? 'var(--success)' : 'var(--text)',
                              }}
                            >
                              {sign}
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
