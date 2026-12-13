import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, BookOpen, Gamepad2, PlusCircle, Search, Star, X } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { QalamchaMascot } from '../components/QalamchaMascot';
import { useApp } from '../context/AppContext';
import { ALL_BUILT_IN_TOPICS, getSubjectMeta, getTopicsForSubjectAndGrade } from '../data';
import { getLocalizedText } from '../i18n';
import { GradeLevel, SubjectId, TopicData } from '../types/curriculum';
import { buildTopicFromCustom } from '../utils/customTopicBuilder';
import { searchTopics } from '../utils/search';
import { playClick } from '../utils/sound';

export const TopicsListPage: React.FC = () => {
  const { subjectId, grade: gradeParam } = useParams<{ subjectId: string; grade: string }>();
  const { lang, soundEnabled, progress, customTopics, t } = useApp();
  const [topicQuery, setTopicQuery] = useState('');

  const gradeNum = Number(gradeParam);
  const subject = getSubjectMeta(subjectId ?? '');
  const parsedGrade = (Number.isInteger(gradeNum) && gradeNum >= 0 && gradeNum <= 9 ? gradeNum : 1) as GradeLevel;
  const grade = (
    subject && !subject.availableGrades.includes(parsedGrade)
      ? subject.availableGrades[0]
      : parsedGrade
  ) as GradeLevel;

  const customAsTopics = useMemo(
    () => customTopics.map(buildTopicFromCustom),
    [customTopics]
  );

  const gradeTopics = useMemo(() => {
    if (!subject) return [];
    const list = getTopicsForSubjectAndGrade(subject.id as SubjectId, grade, customAsTopics);
    // For Mathematics Grade 0, also make sure Numbers 1-10 comes first; if a subject has ready topics outside the strict list, keep gradeTopics focused
    return list;
  }, [subject, grade, customAsTopics]);

  const { matches, similar } = useMemo(() => {
    if (!topicQuery.trim()) {
      return { matches: gradeTopics, similar: [] };
    }
    // Search within this subject first; if none, also look across all topics for similar suggestions
    const subjectAll = [...customAsTopics, ...ALL_BUILT_IN_TOPICS].filter(
      (tp) => tp.subjectId === subjectId
    );
    const res = searchTopics(subjectAll, topicQuery);
    if (res.matches.length > 0) {
      return res;
    }
    const globalRes = searchTopics([...customAsTopics, ...ALL_BUILT_IN_TOPICS], topicQuery);
    return { matches: [], similar: res.similar.length > 0 ? res.similar : globalRes.similar };
  }, [topicQuery, gradeTopics, customAsTopics, subjectId]);

  if (!subject) {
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

  const renderTopicCard = (topic: TopicData) => {
    const isCustom = topic.id.startsWith('custom-');
    const maxStars = topic.games.length * 3;
    const earned = topic.games.reduce(
      (sum, g) => sum + (progress.starsByGame[`${topic.id}:${g.id}`] ?? 0),
      0
    );

    return (
      <Link
        key={topic.id}
        to={`/subject/${topic.subjectId}/grade/${grade}/topic/${topic.id}`}
        onClick={() => playClick(soundEnabled)}
        className="btn-tactile flex flex-col justify-between gap-4 rounded-3xl border-2 p-5 transition-transform"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: topic.status === 'ready' ? 'var(--primary)' : 'var(--border)',
          boxShadow: 'var(--notebook-shadow)',
        }}
      >
        <div>
          <div className="text-xs font-extrabold" style={{ color: topic.status === 'ready' ? 'var(--primary)' : 'var(--text-muted)' }}>
            <span>
              {isCustom
                ? t.topicStep.customBadge
                : topic.status === 'ready'
                ? t.topicStep.readyLabel
                : t.topicStep.comingSoonLabel}
            </span>
            {topic.isDiscovery && (
              <>
                <span aria-hidden="true"> · </span>
                <span>{t.topicStep.discoveryLabel}</span>
              </>
            )}
          </div>

          <h3 className="mt-1.5 font-heading text-xl font-extrabold">
            {getLocalizedText(topic.title, lang)}
          </h3>
          <p className="mt-1 text-sm font-semibold" style={{ color: 'var(--text-muted)' }}>
            {getLocalizedText(topic.subtitle, lang)}
          </p>
        </div>

        <div className="flex items-center justify-between gap-2 pt-2 border-t text-xs sm:text-sm font-bold" style={{ borderColor: 'var(--border)' }}>
          {topic.status === 'ready' ? (
            <div className="flex items-center gap-3" style={{ color: 'var(--text-muted)' }}>
              <span className="inline-flex items-center gap-1">
                <BookOpen className="w-4 h-4" />
                {topic.slides.length} {t.topicStep.slidesCount}
              </span>
              <span className="inline-flex items-center gap-1">
                <Gamepad2 className="w-4 h-4" />
                {topic.games.length} {t.topicStep.gamesCount}
              </span>
              {maxStars > 0 && (
                <span className="inline-flex items-center gap-1 tabular-nums text-[var(--text)]">
                  <Star className="w-4 h-4 fill-[#FFB020] text-[#D48B08]" />
                  {earned}/{maxStars}
                </span>
              )}
            </div>
          ) : (
            <span style={{ color: 'var(--text-muted)' }}>{t.topicStep.comingSoonLabel}</span>
          )}

          <span className="inline-flex items-center gap-1 font-extrabold" style={{ color: 'var(--primary)' }}>
            <span>{t.topicStep.openTopic}</span>
            <ArrowRight className="w-4 h-4" />
          </span>
        </div>
      </Link>
    );
  };

  return (
    <main className="mx-auto max-w-[1200px] px-3 sm:px-6 py-5 sm:py-8 flex flex-col gap-6">
      <Breadcrumbs
        items={[
          { label: getLocalizedText(subject.title, lang), to: `/subject/${subject.id}` },
          { label: gradeLabel },
        ]}
      />

      {/* Step 3: "Which topic?" large input + suggestions */}
      <section
        className="rounded-3xl border-2 p-5 sm:p-8 flex flex-col gap-5"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--border)',
          boxShadow: 'var(--notebook-shadow)',
        }}
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="font-heading text-2xl sm:text-4xl font-extrabold">
              {t.topicStep.whichTopic}
            </h1>
            <p className="mt-1 text-sm sm:text-base font-semibold" style={{ color: 'var(--text-muted)' }}>
              {getLocalizedText(subject.title, lang)} · {gradeLabel}
            </p>
          </div>

          {grade <= 6 && (
            <QalamchaMascot mood="happy" message={t.mascot.topicGreeting} compact />
          )}
        </div>

        <div className="relative">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 pointer-events-none"
            style={{ color: 'var(--text-muted)' }}
          />
          <input
            type="search"
            value={topicQuery}
            onChange={(e) => setTopicQuery(e.target.value)}
            placeholder={t.topicStep.inputPlaceholder}
            aria-label={t.topicStep.whichTopic}
            className="w-full rounded-2xl border-2 pl-14 pr-12 py-4 text-lg font-bold"
            style={{
              backgroundColor: 'var(--surface-alt)',
              borderColor: 'var(--primary)',
              color: 'var(--text)',
            }}
          />
          {topicQuery && (
            <button
              type="button"
              onClick={() => setTopicQuery('')}
              aria-label={t.home.clearSearch}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-xl p-2 min-h-[44px]"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </section>

      {/* Topic cards or Not Ready + Create It Yourself */}
      {matches.length > 0 ? (
        <section>
          <h2 className="font-heading text-xl font-extrabold mb-3">
            {topicQuery.trim() ? t.topicStep.allGradeTopics : t.topicStep.suggestedTopics}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {matches.map(renderTopicCard)}
          </div>
        </section>
      ) : (
        <section
          className="rounded-3xl border-2 p-6 flex flex-col gap-5"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--border)',
            boxShadow: 'var(--notebook-shadow)',
          }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-heading text-2xl font-extrabold">{t.topicStep.noMatchTitle}</h2>
              <p className="mt-1 text-base font-semibold" style={{ color: 'var(--text-muted)' }}>
                {t.topicStep.noMatchDesc}
              </p>
            </div>
            <Link
              to={`/create?subject=${subject.id}&grade=${grade}&title=${encodeURIComponent(topicQuery.trim())}`}
              onClick={() => playClick(soundEnabled)}
              className="btn-tactile inline-flex items-center justify-center gap-2 rounded-2xl border-b-4 px-6 py-3.5 font-heading text-base font-extrabold shrink-0"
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

          {similar.length > 0 && (
            <div>
              <h3 className="font-heading text-base font-extrabold mb-3" style={{ color: 'var(--text-muted)' }}>
                {t.topicStep.similarTopics}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {similar.map(renderTopicCard)}
              </div>
            </div>
          )}
        </section>
      )}
    </main>
  );
};
