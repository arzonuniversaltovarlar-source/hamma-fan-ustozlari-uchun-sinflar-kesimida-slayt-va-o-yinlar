import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { QalamchaMascot } from '../components/QalamchaMascot';
import { SubjectStickerSvg } from '../components/SubjectStickerSvg';
import { useApp } from '../context/AppContext';
import { getSubjectMeta } from '../data';
import { getLocalizedText } from '../i18n';
import { GradeLevel, SubjectId } from '../types/curriculum';
import { playClick } from '../utils/sound';

export const SubjectGradesPage: React.FC = () => {
  const { subjectId } = useParams<{ subjectId: string }>();
  const { lang, soundEnabled, t } = useApp();

  const subject = getSubjectMeta(subjectId ?? '');

  if (!subject) {
    return (
      <main className="mx-auto max-w-[1100px] px-4 py-10 text-center">
        <Link to="/" className="font-heading text-lg font-bold underline">
          {t.nav.allSubjects}
        </Link>
      </main>
    );
  }

  const grades = subject.availableGrades;
  const isUpperOnly = grades[0] >= 5;

  const getGradeRangeTip = (g: GradeLevel) => {
    if (g === 0) return t.gradeStep.preschool;
    if (g <= 4) return t.gradeStep.gradeTips.primary;
    if (g <= 6) return t.gradeStep.gradeTips.middle;
    return t.gradeStep.gradeTips.upper;
  };

  const gridColsClass =
    grades.length <= 3
      ? 'grid-cols-1 sm:grid-cols-3'
      : grades.length === 4
      ? 'grid-cols-2 sm:grid-cols-4'
      : 'grid-cols-2 sm:grid-cols-5';

  return (
    <main className="mx-auto max-w-[1200px] px-3 sm:px-6 py-5 sm:py-8">
      <Breadcrumbs items={[{ label: getLocalizedText(subject.title, lang) }]} />

      <section
        className="rounded-3xl border-2 p-5 sm:p-8 flex flex-col gap-6"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--border)',
          boxShadow: 'var(--notebook-shadow)',
        }}
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div
              className="rounded-2xl p-2 shrink-0 border-2"
              style={{ backgroundColor: subject.coverColor, borderColor: 'var(--border)' }}
            >
              <SubjectStickerSvg subjectId={subject.id as SubjectId} size={64} />
            </div>
            <div>
              <h1 className="font-heading text-2xl sm:text-3xl font-extrabold">
                {getLocalizedText(subject.title, lang)} — {t.gradeStep.chooseGrade}
              </h1>
              <p className="mt-1 text-sm sm:text-base font-semibold" style={{ color: 'var(--text-muted)' }}>
                {getLocalizedText(subject.tagline, lang)}
              </p>
            </div>
          </div>

          {!isUpperOnly && (
            <QalamchaMascot mood="happy" message={t.mascot.gradeGreeting} compact />
          )}
        </div>

        {isUpperOnly && (
          <div
            className="rounded-2xl border-2 px-4 py-3 text-sm sm:text-base font-bold"
            style={{
              backgroundColor: 'var(--surface-alt)',
              borderColor: 'var(--primary)',
              color: 'var(--text)',
            }}
          >
            🎓 {t.gradeStep.discoveryNote}
          </div>
        )}

        {/* Subject's Available Grades Grid */}
        <div className={`grid ${gridColsClass} gap-3 sm:gap-4`}>
          {grades.map((g) => {
            const isPreschool = g === 0;
            return (
              <Link
                key={g}
                to={`/subject/${subject.id}/grade/${g}`}
                onClick={() => playClick(soundEnabled)}
                className="btn-tactile flex flex-col items-center justify-center gap-1.5 rounded-3xl border-2 border-b-4 p-4 sm:p-5 text-center transition-transform"
                style={{
                  backgroundColor: isPreschool ? subject.coverColor : 'var(--surface-alt)',
                  borderColor: 'var(--border)',
                  color: isPreschool ? subject.textOnCover : 'var(--text)',
                }}
              >
                <span className="font-heading text-3xl sm:text-4xl font-extrabold tabular-nums">
                  {g}
                </span>
                <span className="font-heading text-sm sm:text-base font-bold">
                  {isPreschool
                    ? t.gradeStep.gradeBadgePreschool
                    : lang === 'en'
                    ? `${t.gradeStep.gradeLabel}${g}`
                    : `${g}${t.gradeStep.gradeLabel}`}
                </span>
                <span className="text-xs font-semibold opacity-80 line-clamp-2">
                  {getGradeRangeTip(g)}
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
};
