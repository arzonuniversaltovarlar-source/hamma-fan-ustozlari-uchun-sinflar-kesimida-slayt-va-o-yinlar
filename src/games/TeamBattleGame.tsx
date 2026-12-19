import React, { useEffect, useMemo, useState } from 'react';
import { Trophy } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TEAM_PALETTE, useTeamSession } from '../context/TeamSessionContext';
import { getLocalizedText } from '../i18n';
import { Difficulty, GameConfig, GradeLevel } from '../types/curriculum';
import { generateDynamicMathQuestions } from '../utils/mathGenerator';
import { gameMusic } from '../utils/music';
import { shuffleArray, shuffleQuizQuestion } from '../utils/shuffle';
import { playCorrect, playWrong } from '../utils/sound';
import { CountingVisualGrid } from '../components/NaturalVisual';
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

export const TeamBattleGame: React.FC<Props> = ({
  game,
  grade,
  hasNextGame,
  onComplete,
  onNextGame,
  onExit,
}) => {
  const { lang, soundEnabled, whiteboard, t } = useApp();
  const teamSession = useTeamSession();
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [seed, setSeed] = useState(0);

  const teamCount = teamSession?.teamCount ?? 2;
  const teams = useMemo(() => {
    if (teamSession) return teamSession.teams;
    return [
      { id: 0, name: t.games.teamA, color: TEAM_PALETTE[0].color, emoji: TEAM_PALETTE[0].emoji, score: 0 },
      { id: 1, name: t.games.teamB, color: TEAM_PALETTE[1].color, emoji: TEAM_PALETTE[1].emoji, score: 0 },
    ];
  }, [teamSession, t.games.teamA, t.games.teamB]);

  useEffect(() => {
    teamSession?.setNativeTeamScoring(true);
    return () => {
      teamSession?.setNativeTeamScoring(false);
    };
  }, [teamSession]);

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
          return shuffleQuizQuestion({ ...sh, options: [correctOpt, ...others], correctIndex: 0 });
        }
        return sh;
      });
  }, [game.dynamicMathMode, game.quizQuestions, grade, difficulty, seed]);

  const [roundIdx, setRoundIdx] = useState(0);
  const [localScores, setLocalScores] = useState<number[]>(() => Array.from({ length: teamCount }, () => 0));
  const [roundWinner, setRoundWinner] = useState<number | null>(null);
  const [blockedTeams, setBlockedTeams] = useState<boolean[]>(() =>
    Array.from({ length: teamCount }, () => false)
  );
  const [feedback, setFeedback] = useState<{ type: 'correct' | 'wrong'; message: string } | null>(null);
  const [finished, setFinished] = useState(false);

  const current = questions[roundIdx];

  useEffect(() => {
    const progress = questions.length > 0 ? roundIdx / questions.length : 0;
    gameMusic.updateConfig('team-battle', grade, 1 + progress * 0.14);
  }, [roundIdx, questions.length, grade]);

  const restart = () => {
    setSeed((s) => s + 1);
    setRoundIdx(0);
    setLocalScores(Array.from({ length: teamCount }, () => 0));
    setRoundWinner(null);
    setBlockedTeams(Array.from({ length: teamCount }, () => false));
    setFeedback(null);
    setFinished(false);
    teamSession?.resetScores();
  };

  /**
   * Uses pointer down so up to 5 students standing at an interactive whiteboard
   * can tap simultaneously!
   */
  const handleTeamTap = (teamIdx: number, optIdx: number) => {
    if (!current || roundWinner !== null || finished || blockedTeams[teamIdx]) return;

    const team = teams[teamIdx];
    if (!team) return;

    if (optIdx === current.correctIndex) {
      playCorrect(soundEnabled);
      setRoundWinner(teamIdx);
      setLocalScores((prev) => prev.map((s, idx) => (idx === teamIdx ? s + 10 : s)));
      teamSession?.awardPointsToTeam(teamIdx, 10);

      setFeedback({
        type: 'correct',
        message: `${team.name}: ${t.games.correctPraise[0]} ${getLocalizedText(current.explanation, lang)}`,
      });

      window.setTimeout(() => {
        if (roundIdx + 1 >= questions.length) {
          setFinished(true);
          onComplete(3);
        } else {
          setRoundIdx((r) => r + 1);
          setRoundWinner(null);
          setBlockedTeams(Array.from({ length: teamCount }, () => false));
          setFeedback(null);
        }
      }, 1000);
    } else {
      playWrong(soundEnabled);
      const nextBlocked = blockedTeams.map((b, idx) => (idx === teamIdx ? true : b));
      setBlockedTeams(nextBlocked);
      setFeedback({
        type: 'wrong',
        message: `${team.name}: ${t.games.tryAgain}`,
      });
      if (nextBlocked.every(Boolean)) {
        window.setTimeout(() => {
          setBlockedTeams(Array.from({ length: teamCount }, () => false));
        }, 700);
      }
    }
  };

  const displayScores = teams.map((tm, i) => (teamSession ? tm.score : localScores[i] ?? 0));
  const topScore = Math.max(...displayScores, 0);

  const gridColsClass =
    teamCount <= 1
      ? 'grid-cols-1 max-w-xl mx-auto w-full'
      : teamCount === 2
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
      onDifficultyChange={(d) => {
        setDifficulty(d);
        restart();
      }}
      score={topScore}
      progressLabel={`${t.games.roundLabel} ${Math.min(roundIdx + 1, questions.length)}/${questions.length}`}
      onRestart={restart}
      onExit={onExit}
      feedback={feedback}
      finished={finished}
    >
      {finished ? (
        <GameFinishModal
          stars={3}
          score={topScore}
          maxScore={questions.length * 10}
          hasNextGame={hasNextGame}
          onRetry={restart}
          onNextGame={onNextGame}
          onExit={onExit}
          hideMascot={grade >= 7}
        />
      ) : (
        current && (
          <div className="flex flex-col gap-2.5 sm:gap-3 max-w-[1360px] w-full mx-auto">
            {/* Shared question prompt */}
            <div
              className="rounded-2xl border-2 px-4 py-2.5 sm:py-3 text-center"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              {current.visualEmoji && current.visualCount && (
                <CountingVisualGrid
                  token={current.visualEmoji}
                  count={current.visualCount}
                  compact={teamCount > 1}
                />
              )}
              <h2
                className={`font-heading font-extrabold ${
                  whiteboard ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-2xl'
                }`}
              >
                {getLocalizedText(current.prompt, lang)}
              </h2>
            </div>

            {/* 1 to 5 Multi-Touch Team Zones */}
            <div className={`grid gap-2.5 sm:gap-3 ${gridColsClass}`}>
              {teams.map((team, tIdx) => {
                const isWinner = roundWinner === tIdx;
                const isBlocked = blockedTeams[tIdx];
                return (
                  <div
                    key={team.id}
                    className="flex flex-col gap-2 rounded-3xl border-3 p-2.5 sm:p-3 transition-all"
                    style={{
                      backgroundColor: 'var(--surface)',
                      borderColor: isWinner ? 'var(--success)' : team.color,
                    }}
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <span
                        className="inline-flex items-center gap-1.5 font-heading text-sm sm:text-base font-extrabold truncate"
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
                      <span className="inline-flex items-center gap-1 font-heading text-base sm:text-lg font-extrabold tabular-nums shrink-0">
                        <Trophy className="w-4 h-4 text-[#FFB020]" />
                        {displayScores[tIdx]}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-1.5 sm:gap-2">
                      {current.options.map((opt, oIdx) => (
                        <button
                          key={`team-${tIdx}-${current.id}-${oIdx}`}
                          type="button"
                          disabled={roundWinner !== null || isBlocked}
                          onPointerDown={(e) => {
                            e.preventDefault();
                            handleTeamTap(tIdx, oIdx);
                          }}
                          onClick={(e) => {
                            if (e.detail === 0) handleTeamTap(tIdx, oIdx);
                          }}
                          className={`btn-tactile touch-manipulation rounded-2xl border-2 border-b-4 px-3 py-2.5 font-heading font-extrabold disabled:opacity-45 ${
                            whiteboard
                              ? teamCount >= 4
                                ? 'text-base sm:text-lg min-h-[54px]'
                                : 'text-lg sm:text-xl min-h-[64px]'
                              : teamCount >= 4
                              ? 'text-sm sm:text-base min-h-[48px]'
                              : 'text-base sm:text-lg min-h-[50px]'
                          }`}
                          style={{
                            backgroundColor:
                              isWinner && oIdx === current.correctIndex
                                ? 'var(--success-bg)'
                                : 'var(--surface-alt)',
                            borderColor:
                              isWinner && oIdx === current.correctIndex
                                ? 'var(--success)'
                                : 'var(--border)',
                            color:
                              isWinner && oIdx === current.correctIndex
                                ? 'var(--success)'
                                : 'var(--text)',
                          }}
                        >
                          {getLocalizedText(opt, lang)}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )
      )}
    </GameShell>
  );
};
