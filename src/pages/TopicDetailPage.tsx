import React, { useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { BookOpen, Clock, Gamepad2, Play, PlusCircle, Star } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { QalamchaMascot } from '../components/QalamchaMascot';
import { SlideViewer } from '../components/SlideViewer';
import { useApp } from '../context/AppContext';
import { getSubjectMeta, getTopicById } from '../data';
import { getLocalizedText } from '../i18n';
import { GradeLevel } from '../types/curriculum';
import { buildTopicFromCustom } from '../utils/customTopicBuilder';
import { playClick } from '../utils/sound';

export const TopicDetailPage: React.FC = () => {
  const { subjectId, grade: gradeParam, topicId } = useParams<{
    subjectId: string;
    grade: string;
    topicId: string;
  }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const { lang, soundEnabled, progress, customTopics, t } = useApp();

  const initialTab = searchParams.get('tab') === 'games' ? 'games' : 'slides';
  const [activeTab, setActiveTab] = useState<'slides' | 'games'>(initialTab);

  const gradeNum = Number(gradeParam);
  const grade = (Number.isInteger(gradeNum) && gradeNum >= 0 && gradeNum <= 9 ? gradeNum : 1) as GradeLevel;
  const subject = getSubjectMeta(subjectId ?? '');

  const customAsTopics = useMemo(
    () => customTopics.map(buildTopicFromCustom),
    [customTopics]
  );

  const topic = getTopicById(topicId ?? '', customAsTopics);

  if (!subject || !topic) {
    return (
      <main className="mx-auto max-w-[1100px] px-4 py-10 text-center">
        <Link to="/" className="font-heading text-lg font-bold underline">
          {t.nav.allSubjects}
        </Link>
      </main>
    );
  }

  const gradeLabel =
    grade === 0
      ? t.gradeStep.gradeBadgePreschool
      : lang === 'en'
      ? `${t.gradeStep.gradeLabel}${grade}`
      : `${grade}${t.gradeStep.gradeLabel}`;

  const switchTab = (tab: 'slides' | 'games') => {
    playClick(soundEnabled);
    setActiveTab(tab);
    setSearchParams({ tab }, { replace: true });
  };

  return (
    <main className="mx-auto max-w-[1200px] px-3 sm:px-6 py-5 sm:py-8 flex flex-col gap-5">
      <Breadcrumbs
        items={[
          { label: getLocalizedText(subject.title, lang), to: `/subject/${subject.id}` },
          { label: gradeLabel, to: `/subject/${subject.id}/grade/${grade}` },
          { label: getLocalizedText(topic.title, lang) },
        ]}
      />

      {topic.status === 'coming-soon' ? (
        <section
          className="rounded-3xl border-2 p-6 sm:p-10 text-center flex flex-col items-center gap-4 max-w-2xl mx-auto"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--border)',
            boxShadow: 'var(--notebook-shadow)',
          }}
        >
          <div
            className="h-16 w-16 rounded-2xl flex items-center justify-center"
            style={{ backgroundColor: 'var(--surface-alt)', color: 'var(--primary)' }}
          >
            <Clock className="w-8 h-8" />
          </div>
          <h1 className="font-heading text-2xl sm:text-3xl font-extrabold">
            {getLocalizedText(topic.title, lang)}
          </h1>
          <p className="text-base sm:text-lg font-bold" style={{ color: 'var(--primary)' }}>
            {t.topicPage.comingSoonNotice}
          </p>
          <p className="text-sm sm:text-base font-semibold max-w-lg" style={{ color: 'var(--text-muted)' }}>
            {t.topicPage.comingSoonDesc}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
            <Link
              to={`/subject/${subject.id}/grade/${grade}`}
              onClick={() => playClick(soundEnabled)}
              className="btn-tactile rounded-2xl border-2 px-5 py-3 font-heading text-base font-bold"
              style={{
                backgroundColor: 'var(--surface-alt)',
                borderColor: 'var(--border)',
                color: 'var(--text)',
              }}
            >
              {t.topicPage.backToTopics}
            </Link>
            <Link
              to={`/create?subject=${subject.id}&grade=${grade}&title=${encodeURIComponent(getLocalizedText(topic.title, lang))}`}
              onClick={() => playClick(soundEnabled)}
              className="btn-tactile inline-flex items-center gap-2 rounded-2xl border-b-4 px-5 py-3 font-heading text-base font-extrabold"
              style={{
                backgroundColor: 'var(--accent)',
                borderColor: 'var(--accent-shadow)',
                color: 'var(--accent-fg)',
              }}
            >
              <PlusCircle className="w-5 h-5" />
              <span>{t.topicStep.createItYourself}</span>
            </Link>
          </div>
        </section>
      ) : (
        <>
          {/* Topic header + 2 clear tabs: Slides and Games */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="font-heading text-2xl sm:text-3xl font-extrabold">
                {getLocalizedText(topic.title, lang)}
              </h1>
              <p className="mt-1 text-sm sm:text-base font-semibold" style={{ color: 'var(--text-muted)' }}>
                {getLocalizedText(topic.subtitle, lang)} · {gradeLabel}
              </p>
            </div>

            <div
              role="tablist"
              className="inline-flex rounded-2xl border-2 p-1 self-start"
              style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)' }}
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'slides'}
                onClick={() => switchTab('slides')}
                className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 font-heading text-base font-extrabold transition-colors"
                style={{
                  backgroundColor: activeTab === 'slides' ? 'var(--primary)' : 'transparent',
                  color: activeTab === 'slides' ? 'var(--primary-fg)' : 'var(--text)',
                }}
              >
                <BookOpen className="w-5 h-5" />
                <span>{t.topicPage.tabs.slides}</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'games'}
                onClick={() => switchTab('games')}
                className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 font-heading text-base font-extrabold transition-colors"
                style={{
                  backgroundColor: activeTab === 'games' ? 'var(--primary)' : 'transparent',
                  color: activeTab === 'games' ? 'var(--primary-fg)' : 'var(--text)',
                }}
              >
                <Gamepad2 className="w-5 h-5" />
                <span>
                  {t.topicPage.tabs.games} ({topic.games.length})
                </span>
              </button>
            </div>
          </div>

          {activeTab === 'slides' ? (
            <div className="flex flex-col gap-4">
              {grade <= 6 && (
                <QalamchaMascot mood="happy" message={t.mascot.slideTip} compact />
              )}
              <SlideViewer
                topicId={topic.id}
                subjectId={topic.subjectId}
                slides={topic.slides}
                onOpenGames={() => switchTab('games')}
              />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {topic.games.map((game) => {
                const earnedStars = progress.starsByGame[`${topic.id}:${game.id}`] ?? 0;
                return (
                  <Link
                    key={game.id}
                    to={`/subject/${subject.id}/grade/${grade}/topic/${topic.id}/game/${game.id}`}
                    onClick={() => playClick(soundEnabled)}
                    className="btn-tactile flex flex-col justify-between gap-4 rounded-3xl border-2 p-5 transition-transform"
                    style={{
                      backgroundColor: 'var(--surface)',
                      borderColor: 'var(--border)',
                      boxShadow: 'var(--notebook-shadow)',
                    }}
                  >
                    <div>
                      <span className="text-xs font-extrabold" style={{ color: 'var(--primary)' }}>
                        {t.games.types[game.type]}
                      </span>
                      <h2 className="mt-1 font-heading text-xl font-extrabold">
                        {getLocalizedText(game.title, lang)}
                      </h2>
                      <p className="mt-1 text-sm font-semibold" style={{ color: 'var(--text-muted)' }}>
                        {getLocalizedText(game.instruction, lang)}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t" style={{ borderColor: 'var(--border)' }}>
                      <div className="flex items-center gap-1" aria-label={`${earnedStars}/3`}>
                        {[1, 2, 3].map((n) => (
                          <Star
                            key={n}
                            className={`w-5 h-5 ${
                              n <= earnedStars
                                ? 'fill-[#FFB020] text-[#D48B08]'
                                : 'fill-[var(--surface-alt)] text-[var(--border)]'
                            }`}
                          />
                        ))}
                      </div>

                      <span
                        className="inline-flex items-center gap-1.5 rounded-xl border-b-2 px-4 py-2 font-heading text-sm font-extrabold"
                        style={{
                          backgroundColor: 'var(--primary)',
                          borderColor: 'var(--primary-shadow)',
                          color: 'var(--primary-fg)',
                        }}
                      >
                        <Play className="w-4 h-4 fill-current" />
                        <span>{t.topicPage.playGame}</span>
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </>
      )}
    </main>
  );
};
