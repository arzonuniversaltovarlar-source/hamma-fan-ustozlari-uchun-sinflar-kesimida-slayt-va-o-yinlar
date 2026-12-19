import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { ArrowRight, LogOut, RotateCcw, Star, Trophy, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { QalamchaMascot } from '../components/QalamchaMascot';
import { useApp } from '../context/AppContext';
import { useTeamSession } from '../context/TeamSessionContext';
import { playClick, playVictory } from '../utils/sound';

interface GameFinishModalProps {
  stars: number;
  score: number;
  maxScore: number;
  hasNextGame: boolean;
  onRetry: () => void;
  onNextGame: () => void;
  onExit: () => void;
  hideMascot?: boolean;
  summaryText?: string;
}

const RANK_COLORS = ['#D97706', '#64748B', '#B45309'];

export const GameFinishModal: React.FC<GameFinishModalProps> = ({
  stars,
  score,
  maxScore,
  hasNextGame,
  onRetry,
  onNextGame,
  onExit,
  hideMascot = false,
  summaryText,
}) => {
  const { soundEnabled, t } = useApp();
  const teamSession = useTeamSession();

  useEffect(() => {
    playVictory(soundEnabled);
    try {
      void confetti({
        particleCount: stars === 3 ? 90 : 50,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch {
      // Ignore if reduced motion or canvas blocked
    }
  }, [soundEnabled, stars]);

  const rankedTeams =
    teamSession && teamSession.teamCount > 1
      ? [...teamSession.teams].sort((a, b) => b.score - a.score)
      : null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center gap-4 rounded-3xl border-2 p-5 sm:p-7 text-center max-w-xl w-full mx-auto"
      style={{
        backgroundColor: 'var(--surface)',
        borderColor: 'var(--border)',
        boxShadow: 'var(--notebook-shadow)',
      }}
    >
      <div className="flex items-center justify-center gap-3" aria-label={`${stars} / 3`}>
        {[1, 2, 3].map((n) => (
          <motion.div
            key={n}
            initial={{ scale: 0, rotate: -30 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: n * 0.12, type: 'spring', stiffness: 260 }}
          >
            <Star
              className={`w-11 h-11 sm:w-13 sm:h-13 ${
                n <= stars
                  ? 'fill-[#FFB020] text-[#D48B08]'
                  : 'fill-[var(--surface-alt)] text-[var(--border)]'
              }`}
            />
          </motion.div>
        ))}
      </div>

      <div>
        <h2 className="font-heading text-2xl sm:text-3xl font-extrabold">{t.games.finishTitle}</h2>
        <p className="mt-1 text-sm sm:text-base font-semibold" style={{ color: 'var(--text-muted)' }}>
          {summaryText || t.games.finishSubtitle}
        </p>
        {!rankedTeams && (
          <p className="mt-2 font-heading text-xl font-extrabold tabular-nums" style={{ color: 'var(--primary)' }}>
            {t.games.score}: {score} / {maxScore}
          </p>
        )}
      </div>

      {/* Multi-Team Podium */}
      {rankedTeams && (
        <div
          className="w-full rounded-2xl border-2 p-3 sm:p-4 text-left"
          style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)' }}
        >
          <div className="flex items-center justify-center gap-2 mb-2.5">
            <Trophy className="w-5 h-5 text-[#FFB020]" />
            <h3 className="font-heading text-base font-extrabold">{t.games.teamSetup.podiumTitle}</h3>
          </div>
          <div className="flex flex-col gap-1.5">
            {rankedTeams.map((team, rank) => (
              <div
                key={team.id}
                className="flex items-center justify-between gap-2 rounded-xl border px-3 py-2"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: rank === 0 ? team.color : 'var(--border)',
                }}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-black text-white shrink-0"
                    style={{ backgroundColor: RANK_COLORS[rank] ?? '#94A3B8' }}
                  >
                    {rank + 1}
                  </span>
                  <span
                    className="inline-flex h-4 w-4 rounded-full shrink-0"
                    style={{ backgroundColor: team.color }}
                    aria-hidden="true"
                  />
                  <span className="font-heading text-sm sm:text-base font-extrabold truncate">
                    {team.name}
                  </span>
                </div>
                <span
                  className="font-heading text-base sm:text-lg font-extrabold tabular-nums shrink-0"
                  style={{ color: team.color }}
                >
                  {team.score}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {!hideMascot && !rankedTeams && (
        <QalamchaMascot mood="celebrating" message={t.mascot.celebration} compact />
      )}

      <div className="flex flex-wrap items-center justify-center gap-2.5 w-full">
        <button
          type="button"
          onClick={() => {
            playClick(soundEnabled);
            teamSession?.resetScores();
            onRetry();
          }}
          className="btn-tactile inline-flex items-center justify-center gap-2 rounded-2xl border-2 px-4 py-2.5 font-heading text-sm sm:text-base font-bold"
          style={{
            backgroundColor: 'var(--surface-alt)',
            borderColor: 'var(--border)',
            color: 'var(--text)',
          }}
        >
          <RotateCcw className="w-4 h-4 sm:w-5 sm:h-5" />
          <span>{t.games.retry}</span>
        </button>

        {teamSession && (
          <button
            type="button"
            onClick={() => {
              playClick(soundEnabled);
              teamSession.onChangeTeams();
            }}
            className="btn-tactile inline-flex items-center justify-center gap-2 rounded-2xl border-2 px-4 py-2.5 font-heading text-sm sm:text-base font-bold"
            style={{
              backgroundColor: 'var(--surface-alt)',
              borderColor: 'var(--border)',
              color: 'var(--text)',
            }}
          >
            <Users className="w-4 h-4 sm:w-5 sm:h-5" />
            <span>{t.games.teamSetup.changeTeamsBtn}</span>
          </button>
        )}

        {hasNextGame && (
          <button
            type="button"
            onClick={() => {
              playClick(soundEnabled);
              onNextGame();
            }}
            className="btn-tactile inline-flex items-center justify-center gap-2 rounded-2xl border-b-4 px-5 py-2.5 font-heading text-sm sm:text-base font-extrabold"
            style={{
              backgroundColor: 'var(--primary)',
              borderColor: 'var(--primary-shadow)',
              color: 'var(--primary-fg)',
            }}
          >
            <span>{t.games.nextGame}</span>
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        )}

        <button
          type="button"
          onClick={() => {
            playClick(soundEnabled);
            onExit();
          }}
          className="btn-tactile inline-flex items-center justify-center gap-2 rounded-2xl border-2 px-4 py-2.5 font-heading text-sm sm:text-base font-bold"
          style={{
            backgroundColor: 'var(--surface-alt)',
            borderColor: 'var(--border)',
            color: 'var(--text)',
          }}
        >
          <LogOut className="w-4 h-4 sm:w-5 sm:h-5" />
          <span>{t.games.exit}</span>
        </button>
      </div>
    </motion.div>
  );
};
