import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, PlusCircle, Search, Sparkles, Users, X } from 'lucide-react';
import { AiBuddyMascot } from '../components/AiBuddyMascot';
import { RealPhotoCrop } from '../components/NaturalVisual';
import { NotebookCard } from '../components/NotebookCard';
import { QalamchaMascot } from '../components/QalamchaMascot';
import { useApp } from '../context/AppContext';
import { ALL_BUILT_IN_TOPICS, getSubjectMeta, SUBJECTS } from '../data';
import { getLocalizedText } from '../i18n';
import { TopicData } from '../types/curriculum';
import { buildTopicFromCustom } from '../utils/customTopicBuilder';
import { searchTopics } from '../utils/search';
import { playClick } from '../utils/sound';

export const HomePage: React.FC = () => {
  const { lang, soundEnabled, progress, customTopics, visitorCount, t } = useApp();
  const [query, setQuery] = useState('');

  const customAsTopics = useMemo(
    () => customTopics.map(buildTopicFromCustom),
    [customTopics]
  );

  const allTopics = useMemo(
    () => [...customAsTopics, ...ALL_BUILT_IN_TOPICS],
    [customAsTopics]
  );

  const searchResult = useMemo(() => {
    if (!query.trim()) return null;
    return searchTopics(allTopics, query);
  }, [allTopics, query]);

  const getSubjectStats = (subjectId: string) => {
    const subjectTopics = allTopics.filter((tp) => tp.subjectId === subjectId && tp.status === 'ready');
    const maxStars = subjectTopics.reduce((sum, tp) => sum + tp.games.length * 3, 0);
    const starsEarned = subjectTopics.reduce((sum, tp) => {
      return (
        sum +
        tp.games.reduce((gSum, g) => gSum + (progress.starsByGame[`${tp.id}:${g.id}`] ?? 0), 0)
      );
    }, 0);
    return {
      starsEarned,
      maxStars: Math.max(maxStars, 9),
      readyTopicsCount: subjectTopics.length,
    };
  };

  const renderTopicSearchCard = (topic: TopicData) => {
    const subj = getSubjectMeta(topic.subjectId);
    const defaultGrade = topic.grades[0] ?? 1;
    const isCustom = topic.id.startsWith('custom-');
    return (
      <Link
        key={topic.id}
        to={`/subject/${topic.subjectId}/grade/${defaultGrade}/topic/${topic.id}`}
        onClick={() => playClick(soundEnabled)}
        className="flex flex-col justify-between gap-3 rounded-2xl border-2 p-4 transition-transform active:translate-y-0.5"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--border)',
          boxShadow: 'var(--notebook-shadow)',
        }}
      >
        <div>
          <div className="text-xs font-bold" style={{ color: 'var(--text-muted)' }}>
            <span>{subj ? getLocalizedText(subj.title, lang) : topic.subjectId}</span>
            <span aria-hidden="true"> · </span>
            <span>
              {isCustom
                ? t.topicStep.customBadge
                : topic.status === 'ready'
                ? t.topicStep.readyLabel
                : t.topicStep.comingSoonLabel}
            </span>
          </div>
          <h3 className="mt-1 font-heading text-lg font-extrabold">
            {getLocalizedText(topic.title, lang)}
          </h3>
          <p className="mt-0.5 text-sm font-semibold" style={{ color: 'var(--text-muted)' }}>
            {getLocalizedText(topic.subtitle, lang)}
          </p>
        </div>

        <span className="inline-flex items-center gap-1 text-sm font-extrabold" style={{ color: 'var(--primary)' }}>
          <span>{t.topicStep.openTopic}</span>
          <ArrowRight className="w-4 h-4" />
        </span>
      </Link>
    );
  };

  return (
    <main className="mx-auto max-w-[1440px] px-3 sm:px-6 py-5 sm:py-8 flex flex-col gap-6 sm:gap-8">
      {/* Hero + Search */}
      <section
        className="rounded-3xl border-2 p-5 sm:p-8 flex flex-col gap-5"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--border)',
          boxShadow: 'var(--notebook-shadow)',
        }}
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="max-w-2xl">
            <h1 className="font-heading text-2xl sm:text-4xl font-extrabold leading-tight">
              {t.home.heroTitle}
            </h1>
            <p className="mt-2 text-base sm:text-lg font-semibold" style={{ color: 'var(--text-muted)' }}>
              {t.home.heroSubtitle}
            </p>
          </div>
          <QalamchaMascot mood="happy" message={t.mascot.homeGreeting} />
        </div>

        {/* Global Topic Search */}
        <div className="relative flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 pointer-events-none"
              style={{ color: 'var(--text-muted)' }}
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.home.searchPlaceholder}
              aria-label={t.home.searchPlaceholder}
              className="w-full rounded-2xl border-2 pl-12 pr-11 py-3 text-base font-bold"
              style={{
                backgroundColor: 'var(--surface-alt)',
                borderColor: 'var(--border)',
                color: 'var(--text)',
              }}
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={t.home.clearSearch}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-xl p-2 min-h-[40px]"
                style={{ color: 'var(--text-muted)' }}
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* Search Results Panel */}
        {searchResult && (
          <div className="pt-2 border-t" style={{ borderColor: 'var(--border)' }}>
            {searchResult.matches.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {searchResult.matches.map(renderTopicSearchCard)}
              </div>
            ) : (
              <div className="flex flex-col gap-4 rounded-2xl border-2 p-5" style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)' }}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="font-heading text-xl font-extrabold">{t.topicStep.noMatchTitle}</h2>
                    <p className="text-sm sm:text-base font-semibold" style={{ color: 'var(--text-muted)' }}>
                      {t.topicStep.noMatchDesc}
                    </p>
                  </div>
                  <Link
                    to={`/create?title=${encodeURIComponent(query.trim())}`}
                    onClick={() => playClick(soundEnabled)}
                    className="btn-tactile inline-flex items-center justify-center gap-2 rounded-2xl border-b-4 px-5 py-3 font-heading text-base font-extrabold shrink-0"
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

                {searchResult.similar.length > 0 && (
                  <div>
                    <h3 className="text-sm font-extrabold mb-2" style={{ color: 'var(--text-muted)' }}>
                      {t.topicStep.similarTopics}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {searchResult.similar.map(renderTopicSearchCard)}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </section>

      {/* Featured AI Assistant for Teachers */}
      <section>
        <Link
          to="/ai-assistant"
          onClick={() => playClick(soundEnabled)}
          className="btn-tactile group rounded-3xl border-2 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5 transition-transform"
          style={{
            background: 'linear-gradient(135deg, color-mix(in srgb, var(--primary) 10%, var(--surface)) 0%, var(--surface) 60%, color-mix(in srgb, var(--accent) 12%, var(--surface)) 100%)',
            borderColor: 'var(--accent)',
            boxShadow: 'var(--notebook-shadow)',
          }}
        >
          <div className="flex flex-col gap-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-wide" style={{ color: 'var(--primary)' }}>
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>
                {lang === 'uz'
                  ? 'YANGI · PDF → Slaytlar + 4 ta oʻyin + Tarqatma'
                  : lang === 'ru'
                  ? 'НОВОЕ · PDF → Слайды + 4 игры + Раздатка'
                  : 'NEW · PDF → Slides + 4 Games + Handout'}
              </span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold">
              {lang === 'uz'
                ? 'DarsAI — Ustozlar uchun AI Yordamchi'
                : lang === 'ru'
                ? 'DarsAI — AI Помощник для учителей'
                : 'DarsAI — Teacher AI Assistant'}
            </h2>
            <p className="text-sm sm:text-base font-semibold" style={{ color: 'var(--text-muted)' }}>
              {lang === 'uz'
                ? 'Mavzungizni PDF formatda yuklang va tarif yozing. AI yordamchi sizga chiroyli slaytlar, qiziqarli oʻyinlar va chop etishga tayyor tarqatmalar yaratib, sinf va fan nomi bilan doimiy saqlab qoʻyadi.'
                : lang === 'ru'
                ? 'Загрузите тему в PDF и напишите описание. AI создаст слайды, увлекательные игры и раздаточный материал, сохранив проект навсегда для всех учителей.'
                : 'Upload your topic PDF with a short description. Our AI buddy creates slides, 4 interactive games, and a printable worksheet saved permanently for all teachers.'}
            </p>
            <div className="mt-1">
              <span
                className="inline-flex items-center gap-2 rounded-2xl border-b-4 px-5 py-2.5 font-heading text-base font-extrabold"
                style={{
                  backgroundColor: 'var(--accent)',
                  borderColor: 'var(--accent-shadow)',
                  color: 'var(--accent-fg)',
                }}
              >
                <Sparkles className="w-5 h-5" />
                <span>
                  {lang === 'uz'
                    ? 'AI yordamchini ochish'
                    : lang === 'ru'
                    ? 'Открыть AI помощник'
                    : 'Open AI Assistant'}
                </span>
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </div>

          <div className="flex items-center justify-center shrink-0">
            <AiBuddyMascot mood="celebrating" size="lg" />
          </div>
        </Link>
      </section>

      {/* Featured Standalone Game: Memory Match */}
      <section>
        <Link
          to="/memory-match"
          onClick={() => playClick(soundEnabled)}
          className="btn-tactile group rounded-3xl border-2 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5 transition-transform"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--primary)',
            boxShadow: 'var(--notebook-shadow)',
          }}
        >
          <div className="flex flex-col gap-2 max-w-2xl">
            <div className="text-xs font-extrabold tracking-wide" style={{ color: 'var(--primary)' }}>
              {lang === 'uz'
                ? 'Xotirani sinash oʻyini · 10 / 15 / 20 juftlik'
                : lang === 'ru'
                ? 'Игра на память · 10 / 15 / 20 пар'
                : 'Memory card game · 10 / 15 / 20 pairs'}
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold">
              {lang === 'uz'
                ? 'MEMORY MATCH — Xotirani sinash'
                : lang === 'ru'
                ? 'MEMORY MATCH — Тренировка памяти'
                : 'MEMORY MATCH'}
            </h2>
            <p className="text-sm sm:text-base font-semibold" style={{ color: 'var(--text-muted)' }}>
              {lang === 'uz'
                ? 'Yopiq kartochkalardan ikkitasini oching va bir xil rasmlar, soʻz tarjimalari, raqamlar hamda xona qoʻshiluvchilarini toping. Yakka yoki ikki jamoa boʻlib oʻynang.'
                : lang === 'ru'
                ? 'Открывайте по две закрытые карточки и находите пары: одинаковые фото, переводы слов, числа и разрядные слагаемые. Для одного игрока или двух команд.'
                : 'Flip two face-down cards to match identical photos, word translations, numbers, and expanded forms. Play solo or in two teams.'}
            </p>
            <div className="mt-1">
              <span
                className="inline-flex items-center gap-2 rounded-2xl border-b-4 px-5 py-2.5 font-heading text-base font-extrabold"
                style={{
                  backgroundColor: 'var(--primary)',
                  borderColor: 'var(--primary-shadow)',
                  color: 'var(--primary-fg)',
                }}
              >
                <span>{t.topicPage.playGame}</span>
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2.5 sm:gap-3 shrink-0">
            {(['apple', 'butterfly', 'bicycle', 'soccer-ball'] as const).map((key) => (
              <div
                key={key}
                className="h-16 w-16 sm:h-24 sm:w-24 overflow-hidden rounded-2xl border-2 border-[var(--border)] bg-white shadow-sm"
              >
                <RealPhotoCrop photoKey={key} className="h-full w-full" />
              </div>
            ))}
          </div>
        </Link>
      </section>

      {/* Step 1: Grid of 9 Subjects */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-heading text-xl sm:text-2xl font-extrabold">
            {t.home.subjectsHeading}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {SUBJECTS.map((subj) => {
            const stats = getSubjectStats(subj.id);
            return (
              <NotebookCard
                key={subj.id}
                subject={subj}
                starsEarned={stats.starsEarned}
                maxStars={stats.maxStars}
                readyTopicsCount={stats.readyTopicsCount}
              />
            );
          })}
        </div>
      </section>

      {/* Teacher Custom Topics if saved */}
      {customAsTopics.length > 0 && (
        <section>
          <h2 className="font-heading text-xl sm:text-2xl font-extrabold mb-4">
            {t.home.customTopicsHeading}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {customAsTopics.map(renderTopicSearchCard)}
          </div>
        </section>
      )}

      {/* Teacher Builder & Achievements Footer Row */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div
          className="md:col-span-2 rounded-3xl border-2 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--border)',
          }}
        >
          <div>
            <h2 className="font-heading text-lg sm:text-xl font-extrabold">
              {t.home.teacherShortcutTitle}
            </h2>
            <p className="mt-1 text-sm sm:text-base font-semibold" style={{ color: 'var(--text-muted)' }}>
              {t.home.teacherShortcutDesc}
            </p>
          </div>
          <Link
            to="/create"
            onClick={() => playClick(soundEnabled)}
            className="btn-tactile inline-flex items-center justify-center gap-2 rounded-2xl border-b-4 px-5 py-3 font-heading text-base font-extrabold shrink-0"
            style={{
              backgroundColor: 'var(--primary)',
              borderColor: 'var(--primary-shadow)',
              color: 'var(--primary-fg)',
            }}
          >
            <PlusCircle className="w-5 h-5" />
            <span>{t.home.teacherShortcutBtn}</span>
          </Link>
        </div>

        <Link
          to="/achievements"
          onClick={() => playClick(soundEnabled)}
          className="btn-tactile rounded-3xl border-2 p-5 sm:p-6 flex items-center justify-between gap-4"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--border)',
          }}
        >
          <div>
            <h2 className="font-heading text-lg sm:text-xl font-extrabold">
              {t.nav.achievements}
            </h2>
            <p className="mt-1 text-sm font-semibold" style={{ color: 'var(--text-muted)' }}>
              {t.home.achievementsBtn}
            </p>
            <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-extrabold tabular-nums" style={{ color: 'var(--primary)' }}>
              <Users className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {t.home.visitorsLabel}: {visitorCount}
              </span>
            </p>
          </div>
          <Award className="w-10 h-10 shrink-0" style={{ color: 'var(--accent)' }} />
        </Link>
      </section>
    </main>
  );
};
