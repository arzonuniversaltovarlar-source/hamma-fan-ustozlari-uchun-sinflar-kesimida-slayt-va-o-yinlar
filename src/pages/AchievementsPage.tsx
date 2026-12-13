import React, { useMemo, useState } from 'react';
import { Award, CheckCircle2, Gamepad2, Star, Trash2, Trophy } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { QalamchaMascot } from '../components/QalamchaMascot';
import { useApp } from '../context/AppContext';
import { ALL_BUILT_IN_TOPICS } from '../data';
import { getLocalizedText } from '../i18n';
import { buildTopicFromCustom } from '../utils/customTopicBuilder';
import { playClick } from '../utils/sound';

const BADGE_KEYS = [
  'firstStar',
  'starCollector',
  'topicMaster',
  'gameExplorer',
  'teacherCreator',
] as const;

export const AchievementsPage: React.FC = () => {
  const { lang, soundEnabled, progress, totalStars, customTopics, resetProgress, t } = useApp();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const allTopics = useMemo(
    () => [...customTopics.map(buildTopicFromCustom), ...ALL_BUILT_IN_TOPICS],
    [customTopics]
  );

  const topicSummaries = useMemo(() => {
    return allTopics
      .filter((tp) => tp.status === 'ready')
      .map((tp) => {
        const earned = tp.games.reduce(
          (sum, g) => sum + (progress.starsByGame[`${tp.id}:${g.id}`] ?? 0),
          0
        );
        const max = tp.games.length * 3;
        return { topic: tp, earned, max };
      })
      .filter((item) => item.earned > 0);
  }, [allTopics, progress.starsByGame]);

  return (
    <main className="mx-auto max-w-[1100px] px-3 sm:px-6 py-5 sm:py-8 flex flex-col gap-6">
      <Breadcrumbs items={[{ label: t.achievements.title }]} />

      <section
        className="rounded-3xl border-2 p-5 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--border)',
          boxShadow: 'var(--notebook-shadow)',
        }}
      >
        <div>
          <h1 className="font-heading text-2xl sm:text-3xl font-extrabold">
            {t.achievements.title}
          </h1>
          <p className="mt-1 text-sm sm:text-base font-semibold" style={{ color: 'var(--text-muted)' }}>
            {t.achievements.subtitle}
          </p>
        </div>

        <QalamchaMascot mood={totalStars > 0 ? 'celebrating' : 'happy'} message={t.mascot.celebration} compact />
      </section>

      {/* Summary metrics */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div
          className="rounded-3xl border-2 p-5 flex items-center gap-4"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <div className="rounded-2xl p-3" style={{ backgroundColor: 'var(--surface-alt)' }}>
            <Star className="w-8 h-8 fill-[#FFB020] text-[#D48B08]" />
          </div>
          <div>
            <div className="font-heading text-3xl font-extrabold tabular-nums">{totalStars}</div>
            <div className="text-sm font-bold" style={{ color: 'var(--text-muted)' }}>
              {t.achievements.totalStars}
            </div>
          </div>
        </div>

        <div
          className="rounded-3xl border-2 p-5 flex items-center gap-4"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <div className="rounded-2xl p-3" style={{ backgroundColor: 'var(--surface-alt)' }}>
            <CheckCircle2 className="w-8 h-8" style={{ color: 'var(--success)' }} />
          </div>
          <div>
            <div className="font-heading text-3xl font-extrabold tabular-nums">
              {progress.completedTopics.length}
            </div>
            <div className="text-sm font-bold" style={{ color: 'var(--text-muted)' }}>
              {t.achievements.completedTopics}
            </div>
          </div>
        </div>

        <div
          className="rounded-3xl border-2 p-5 flex items-center gap-4"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <div className="rounded-2xl p-3" style={{ backgroundColor: 'var(--surface-alt)' }}>
            <Gamepad2 className="w-8 h-8" style={{ color: 'var(--primary)' }} />
          </div>
          <div>
            <div className="font-heading text-3xl font-extrabold tabular-nums">
              {progress.gamesPlayed}
            </div>
            <div className="text-sm font-bold" style={{ color: 'var(--text-muted)' }}>
              {t.achievements.gamesPlayed}
            </div>
          </div>
        </div>
      </section>

      {/* Badges */}
      <section>
        <h2 className="font-heading text-xl font-extrabold mb-3">{t.achievements.badgesTitle}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {BADGE_KEYS.map((key) => {
            const unlocked = progress.badges.includes(key);
            const info = t.achievements.badges[key];
            return (
              <div
                key={key}
                className={`rounded-3xl border-2 p-4 flex items-center gap-4 ${
                  unlocked ? '' : 'opacity-55'
                }`}
                style={{
                  backgroundColor: unlocked ? 'var(--surface)' : 'var(--surface-alt)',
                  borderColor: unlocked ? 'var(--accent)' : 'var(--border)',
                }}
              >
                <div
                  className="rounded-2xl p-3 shrink-0"
                  style={{
                    backgroundColor: unlocked ? 'var(--accent)' : 'var(--surface)',
                    color: unlocked ? 'var(--accent-fg)' : 'var(--text-muted)',
                  }}
                >
                  {key === 'topicMaster' ? <Trophy className="w-7 h-7" /> : <Award className="w-7 h-7" />}
                </div>
                <div>
                  <h3 className="font-heading text-base font-extrabold">{info.title}</h3>
                  <p className="text-xs sm:text-sm font-semibold" style={{ color: 'var(--text-muted)' }}>
                    {info.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Topic progress */}
      <section
        className="rounded-3xl border-2 p-5 sm:p-6"
        style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
      >
        <h2 className="font-heading text-xl font-extrabold mb-3">
          {t.achievements.topicsHistoryTitle}
        </h2>
        {topicSummaries.length === 0 ? (
          <p className="text-sm sm:text-base font-semibold" style={{ color: 'var(--text-muted)' }}>
            {t.achievements.noCompletedYet}
          </p>
        ) : (
          <div className="flex flex-col gap-3">
            {topicSummaries.map(({ topic, earned, max }) => (
              <div
                key={topic.id}
                className="flex items-center justify-between gap-3 rounded-2xl border px-4 py-3"
                style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)' }}
              >
                <span className="font-heading font-bold">
                  {getLocalizedText(topic.title, lang)}
                </span>
                <span className="inline-flex items-center gap-1.5 font-heading font-extrabold tabular-nums">
                  <Star className="w-4 h-4 fill-[#FFB020] text-[#D48B08]" />
                  {earned} / {max}
                </span>
              </div>
            ))}
          </div>
        )}

        <div className="mt-6 pt-4 border-t flex justify-end" style={{ borderColor: 'var(--border)' }}>
          <button
            type="button"
            onClick={() => {
              playClick(soundEnabled);
              setConfirmOpen(true);
            }}
            className="btn-tactile inline-flex items-center gap-2 rounded-2xl border-2 px-4 py-2.5 text-sm font-extrabold"
            style={{
              backgroundColor: 'var(--danger-bg)',
              borderColor: 'var(--danger)',
              color: 'var(--danger)',
            }}
          >
            <Trash2 className="w-4 h-4" />
            <span>{t.achievements.resetButton}</span>
          </button>
        </div>
      </section>

      {/* In-app Reset Confirmation Modal (never window.confirm) */}
      {confirmOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <div
            className="w-full max-w-md rounded-3xl border-2 p-6 flex flex-col gap-4 shadow-xl"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            <h2 id="reset-dialog-title" className="font-heading text-xl font-extrabold">
              {t.achievements.resetConfirmTitle}
            </h2>
            <p className="text-sm sm:text-base font-semibold" style={{ color: 'var(--text-muted)' }}>
              {t.achievements.resetConfirmDesc}
            </p>
            <div className="flex items-center justify-end gap-3 mt-2">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="rounded-xl border-2 px-4 py-2 text-sm font-bold"
                style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)' }}
              >
                {t.achievements.resetConfirmCancel}
              </button>
              <button
                type="button"
                onClick={() => {
                  resetProgress();
                  setConfirmOpen(false);
                }}
                className="rounded-xl border-2 px-4 py-2 text-sm font-extrabold text-white"
                style={{ backgroundColor: '#B91C1C', borderColor: '#991B1B' }}
              >
                {t.achievements.resetConfirmYes}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
