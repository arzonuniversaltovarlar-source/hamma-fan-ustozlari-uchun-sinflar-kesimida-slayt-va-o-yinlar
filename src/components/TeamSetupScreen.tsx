import React, { useState } from 'react';
import { motion } from 'motion/react';
import { LogOut, Music, Play, User, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TEAM_PALETTE } from '../context/TeamSessionContext';
import { getLocalizedText } from '../i18n';
import { GameConfig, GradeLevel } from '../types/curriculum';
import { playClick } from '../utils/sound';

interface TeamSetupScreenProps {
  game: GameConfig;
  grade: GradeLevel;
  initialCount?: number;
  onStart: (teamCount: number, teamNames: string[]) => void;
  onExit: () => void;
}

export const TeamSetupScreen: React.FC<TeamSetupScreenProps> = ({
  game,
  grade,
  initialCount,
  onStart,
  onExit,
}) => {
  const { lang, soundEnabled, whiteboard, t } = useApp();
  const defaultCount = initialCount ?? (game.type === 'team-battle' ? 2 : 2);
  const [selectedCount, setSelectedCount] = useState<number>(defaultCount);
  const [customNames, setCustomNames] = useState<string[]>(['', '', '', '', '']);

  const counts = [1, 2, 3, 4, 5];

  const handleConfirm = () => {
    playClick(soundEnabled);
    const resolvedNames = counts.slice(0, selectedCount).map(
      (_, i) => customNames[i]?.trim() || t.games.teamSetup.teamDefaultNames[i]
    );
    onStart(selectedCount, resolvedNames);
  };

  return (
    <div className="mx-auto max-w-4xl px-3 sm:px-6 py-4 sm:py-6 min-h-[calc(100dvh-74px)] flex flex-col justify-center">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl border-2 p-5 sm:p-8"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--border)',
          boxShadow: 'var(--notebook-shadow)',
        }}
      >
        {/* Game title pill & music indicator */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <span
            className="inline-flex items-center gap-2 rounded-xl px-3 py-1 text-xs sm:text-sm font-extrabold"
            style={{ backgroundColor: 'var(--surface-alt)', color: 'var(--primary)' }}
          >
            <Users className="w-4 h-4" />
            <span>{getLocalizedText(game.title, lang)}</span>
          </span>

          <span
            className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1 text-xs font-bold"
            style={{ backgroundColor: 'var(--surface-alt)', color: 'var(--text-muted)' }}
          >
            <Music className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
            <span>
              {grade === 0
                ? t.gradeStep.preschool
                : `${grade}-${t.gradeStep.gradeLabel}`}
            </span>
          </span>
        </div>

        <h1
          className={`font-heading font-extrabold text-center ${
            whiteboard ? 'text-2xl sm:text-4xl' : 'text-2xl sm:text-3xl'
          }`}
        >
          {t.games.teamSetup.title}
        </h1>
        <p
          className="mt-1.5 text-center text-sm sm:text-base font-semibold"
          style={{ color: 'var(--text-muted)' }}
        >
          {t.games.teamSetup.subtitle}
        </p>

        {/* 1 to 5 big tactile team count cards */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-5 gap-3">
          {counts.map((count) => {
            const active = selectedCount === count;
            const palette = TEAM_PALETTE[count - 1];
            return (
              <button
                key={count}
                type="button"
                onClick={() => {
                  playClick(soundEnabled);
                  setSelectedCount(count);
                }}
                aria-pressed={active}
                className={`btn-tactile flex flex-col items-center justify-center gap-1.5 rounded-2xl border-2 border-b-4 p-4 transition-all ${
                  whiteboard ? 'min-h-[112px]' : 'min-h-[92px]'
                }`}
                style={{
                  backgroundColor: active ? palette.color : 'var(--surface-alt)',
                  borderColor: active ? palette.color : 'var(--border)',
                  color: active ? '#FFFFFF' : 'var(--text)',
                }}
              >
                <div className="flex items-center gap-1">
                  {count === 1 ? (
                    <User className="w-6 h-6" />
                  ) : (
                    <span className="font-heading text-2xl sm:text-3xl font-extrabold tabular-nums">
                      {count}
                    </span>
                  )}
                </div>
                <span className="text-xs sm:text-sm font-extrabold">
                  {count === 1 ? t.games.teamSetup.soloLabel : `${count} ${t.games.teamSetup.teamsUnit}`}
                </span>
              </button>
            );
          })}
        </div>

        {/* Team badges / optional custom names */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
          {Array.from({ length: selectedCount }, (_, idx) => {
            const palette = TEAM_PALETTE[idx];
            const defaultName = t.games.teamSetup.teamDefaultNames[idx];
            return (
              <div
                key={idx}
                className="flex items-center gap-2 rounded-2xl border-2 px-3 py-2"
                style={{
                  backgroundColor: 'var(--surface-alt)',
                  borderColor: palette.color,
                }}
              >
                <span
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm text-white font-black shadow-sm"
                  style={{ backgroundColor: palette.color }}
                >
                  {idx + 1}
                </span>
                <input
                  type="text"
                  value={customNames[idx]}
                  placeholder={defaultName}
                  aria-label={defaultName}
                  maxLength={18}
                  onChange={(e) => {
                    const val = e.target.value;
                    setCustomNames((prev) => prev.map((n, i) => (i === idx ? val : n)));
                  }}
                  className="w-full min-w-0 bg-transparent text-sm sm:text-base font-extrabold outline-none"
                  style={{ color: 'var(--text)' }}
                />
              </div>
            );
          })}
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              playClick(soundEnabled);
              onExit();
            }}
            className="btn-tactile inline-flex items-center gap-2 rounded-2xl border-2 px-5 py-3 font-heading text-base font-bold"
            style={{
              backgroundColor: 'var(--surface-alt)',
              borderColor: 'var(--border)',
              color: 'var(--text)',
            }}
          >
            <LogOut className="w-5 h-5" />
            <span>{t.games.exit}</span>
          </button>

          <button
            type="button"
            onClick={handleConfirm}
            className={`btn-tactile flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 rounded-2xl border-b-4 px-8 py-3.5 font-heading font-extrabold ${
              whiteboard ? 'text-xl min-h-[64px]' : 'text-lg min-h-[54px]'
            }`}
            style={{
              backgroundColor: 'var(--primary)',
              borderColor: 'var(--primary-shadow)',
              color: 'var(--primary-fg)',
            }}
          >
            <Play className="w-5 h-5 fill-current" />
            <span>{t.games.teamSetup.startBtn}</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};
