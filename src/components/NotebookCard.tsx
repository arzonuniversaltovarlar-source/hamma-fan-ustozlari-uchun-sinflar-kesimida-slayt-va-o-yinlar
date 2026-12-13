import React from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getLocalizedText } from '../i18n';
import { SubjectMeta } from '../types/curriculum';
import { playClick } from '../utils/sound';
import { SubjectStickerSvg } from './SubjectStickerSvg';

interface NotebookCardProps {
  subject: SubjectMeta;
  starsEarned: number;
  maxStars: number;
  readyTopicsCount: number;
}

export const NotebookCard: React.FC<NotebookCardProps> = ({
  subject,
  starsEarned,
  maxStars,
  readyTopicsCount,
}) => {
  const { lang, soundEnabled, t } = useApp();

  const minGrade = subject.availableGrades[0];
  const maxGrade = subject.availableGrades[subject.availableGrades.length - 1];
  const gradeRangeText =
    lang === 'en'
      ? `${t.gradeStep.gradeLabel}${minGrade}–${maxGrade}`
      : `${minGrade}–${maxGrade}${t.gradeStep.gradeLabel}`;

  return (
    <Link
      to={`/subject/${subject.id}`}
      onClick={() => playClick(soundEnabled)}
      className="group relative flex overflow-hidden rounded-3xl border-2 transition-transform duration-150 active:translate-y-1 focus-visible:ring-4"
      style={{
        backgroundColor: subject.coverColor,
        borderColor: 'var(--border)',
        boxShadow: 'var(--notebook-shadow)',
        color: subject.textOnCover,
      }}
    >
      {/* Notebook spine with binding rings */}
      <div
        className="w-7 sm:w-8 shrink-0 flex flex-col items-center justify-evenly py-4 border-r-2 border-black/15"
        style={{ backgroundColor: subject.spineColor }}
        aria-hidden="true"
      >
        {[0, 1, 2, 3, 4].map((ring) => (
          <span
            key={ring}
            className="w-3.5 h-3.5 rounded-full bg-white/85 border-2 border-black/25 shadow-inner"
          />
        ))}
      </div>

      {/* Notebook cover content */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5 gap-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-heading text-lg sm:text-xl font-extrabold leading-tight">
              {getLocalizedText(subject.title, lang)}
            </h3>
            <p className="mt-1 text-sm font-semibold opacity-90 line-clamp-2">
              {getLocalizedText(subject.tagline, lang)}
            </p>
            <span className="mt-1.5 inline-block text-xs font-extrabold opacity-80">
              {gradeRangeText}
            </span>
          </div>
          <div className="shrink-0 rounded-2xl bg-white/80 p-1.5 shadow-sm transition-transform duration-150 group-hover:scale-105">
            <SubjectStickerSvg subjectId={subject.id} size={58} />
          </div>
        </div>

        {/* Notebook label line at bottom */}
        <div className="flex items-center justify-between gap-2 rounded-2xl bg-white/90 px-3.5 py-2 text-[#1C2350]">
          <div className="flex items-center gap-1.5 text-sm font-extrabold tabular-nums">
            <Star className="w-4 h-4 fill-[#FFB020] text-[#D48B08]" aria-hidden="true" />
            <span>
              {starsEarned}/{maxStars} {t.home.starsEarned}
            </span>
          </div>
          <span className="text-xs font-bold text-[#4A5280]">
            {readyTopicsCount} {t.home.readyTopicsCount}
          </span>
        </div>
      </div>
    </Link>
  );
};
