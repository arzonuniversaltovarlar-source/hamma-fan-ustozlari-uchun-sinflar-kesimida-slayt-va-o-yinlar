import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  Maximize2,
  MessageSquareText,
  Minimize2,
  Sparkles,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import type { AiSlide } from '../types/aiLesson';
import type { Language } from '../types/curriculum';
import { playClick, playStep } from '../utils/sound';

interface AiSlidesPresenterProps {
  slides: AiSlide[];
  topic: string;
  subject: string;
  grade: number;
  language: Language;
  soundEnabled: boolean;
}

const SLIDE_ACCENTS = [
  'from-indigo-600 to-blue-600',
  'from-emerald-600 to-teal-600',
  'from-amber-500 to-orange-600',
  'from-rose-600 to-pink-600',
  'from-violet-600 to-purple-600',
  'from-sky-600 to-cyan-600',
];

const LABELS = {
  slide: { uz: 'Slayd', ru: 'Слайд', en: 'Slide' },
  prev: { uz: 'Oldingi', ru: 'Назад', en: 'Previous' },
  next: { uz: 'Keyingi', ru: 'Далее', en: 'Next' },
  teacherNote: { uz: 'Ustoz uchun eslatma', ru: 'Заметка учителю', en: 'Teacher note' },
  visualIdea: { uz: 'Vizual g‘oya', ru: 'Идея иллюстрации', en: 'Visual idea' },
  keyTakeaway: { uz: 'Asosiy xulosa', ru: 'Главный вывод', en: 'Key takeaway' },
  fullscreen: { uz: 'To‘liq ekran', ru: 'На весь экран', en: 'Fullscreen' },
  exitFullscreen: { uz: 'Chiqish', ru: 'Выйти', en: 'Exit' },
  gradeUnit: { uz: 'sinf', ru: 'класс', en: 'grade' },
};

export const AiSlidesPresenter: React.FC<AiSlidesPresenterProps> = ({
  slides,
  topic,
  subject,
  grade,
  language,
  soundEnabled,
}) => {
  const [index, setIndex] = useState(0);
  const [showNotes, setShowNotes] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const safeIndex = Math.max(0, Math.min(index, Math.max(0, slides.length - 1)));
  const current = slides[safeIndex];
  const accent = SLIDE_ACCENTS[safeIndex % SLIDE_ACCENTS.length];

  useEffect(() => {
    setIndex(0);
  }, [topic, slides.length]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }
      if (e.key === 'ArrowRight' && safeIndex < slides.length - 1) {
        playStep(soundEnabled);
        setIndex((i) => Math.min(slides.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft' && safeIndex > 0) {
        playStep(soundEnabled);
        setIndex((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [safeIndex, slides.length, soundEnabled]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    playClick(soundEnabled);
    try {
      if (!document.fullscreenElement && containerRef.current) {
        await containerRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial
    }
  };

  if (!current) return null;

  return (
    <div
      ref={containerRef}
      className={`flex flex-col gap-4 ${isFullscreen ? 'p-6 sm:p-10 justify-center min-h-dvh' : ''}`}
      style={isFullscreen ? { backgroundColor: 'var(--bg)' } : undefined}
    >
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="text-sm sm:text-base font-extrabold tabular-nums" style={{ color: 'var(--text-muted)' }}>
          {LABELS.slide[language]} {safeIndex + 1} / {slides.length} · {subject} · {grade}-{LABELS.gradeUnit[language]}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              playClick(soundEnabled);
              setShowNotes((s) => !s);
            }}
            className="btn-tactile inline-flex items-center gap-1.5 rounded-xl border-2 px-3 py-2 text-xs sm:text-sm font-extrabold"
            style={{
              backgroundColor: showNotes ? 'var(--primary)' : 'var(--surface)',
              borderColor: showNotes ? 'var(--primary-shadow)' : 'var(--border)',
              color: showNotes ? 'var(--primary-fg)' : 'var(--text)',
            }}
          >
            <MessageSquareText className="w-4 h-4" />
            <span>{LABELS.teacherNote[language]}</span>
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            className="btn-tactile inline-flex items-center gap-1.5 rounded-xl border-2 px-3 py-2 text-xs sm:text-sm font-extrabold"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border)',
              color: 'var(--text)',
            }}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            <span>{isFullscreen ? LABELS.exitFullscreen[language] : LABELS.fullscreen[language]}</span>
          </button>
        </div>
      </div>

      {/* Main Slide Card */}
      <div
        className="rounded-3xl border-2 overflow-hidden shadow-lg"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--border)',
        }}
      >
        <div className={`bg-gradient-to-r ${accent} text-white px-6 sm:px-9 py-5 sm:py-7`}>
          <div className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-white/85">
            {topic} · {LABELS.slide[language]} {safeIndex + 1}
          </div>
          <h3 className="mt-1 font-heading text-2xl sm:text-4xl font-extrabold leading-tight">
            {current.title}
          </h3>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={safeIndex}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.22 }}
            className="p-6 sm:p-9 flex flex-col gap-5"
          >
            <ul className="flex flex-col gap-3 sm:gap-4">
              {current.bullets.map((bullet, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-base sm:text-xl font-bold leading-snug"
                >
                  <span
                    className={`mt-1 inline-flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${accent} text-sm font-black text-white shadow-sm`}
                  >
                    {idx + 1}
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            {current.keyHighlight && (
              <div
                className="rounded-2xl border-2 p-4 sm:p-5 flex items-start gap-3"
                style={{
                  backgroundColor: 'var(--surface-alt)',
                  borderColor: 'var(--accent)',
                }}
              >
                <Sparkles className="w-6 h-6 shrink-0 mt-0.5" style={{ color: 'var(--accent)' }} />
                <div>
                  <div className="text-xs font-extrabold uppercase tracking-wide" style={{ color: 'var(--accent-shadow)' }}>
                    {LABELS.keyTakeaway[language]}
                  </div>
                  <div className="font-heading text-base sm:text-xl font-extrabold mt-0.5">
                    {current.keyHighlight}
                  </div>
                </div>
              </div>
            )}

            {showNotes && (current.teacherNote || current.visualIdea) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t" style={{ borderColor: 'var(--border)' }}>
                {current.teacherNote && (
                  <div className="rounded-2xl p-4" style={{ backgroundColor: 'var(--bg)' }}>
                    <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide mb-1" style={{ color: 'var(--primary)' }}>
                      <MessageSquareText className="w-4 h-4" />
                      <span>{LABELS.teacherNote[language]}</span>
                    </div>
                    <p className="text-sm sm:text-base font-semibold" style={{ color: 'var(--text-muted)' }}>
                      {current.teacherNote}
                    </p>
                  </div>
                )}

                {current.visualIdea && (
                  <div className="rounded-2xl p-4" style={{ backgroundColor: 'var(--bg)' }}>
                    <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide mb-1" style={{ color: 'var(--success)' }}>
                      <Lightbulb className="w-4 h-4" />
                      <span>{LABELS.visualIdea[language]}</span>
                    </div>
                    <p className="text-sm sm:text-base font-semibold" style={{ color: 'var(--text-muted)' }}>
                      {current.visualIdea}
                    </p>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          disabled={safeIndex === 0}
          onClick={() => {
            playStep(soundEnabled);
            setIndex((i) => Math.max(0, i - 1));
          }}
          className="btn-tactile inline-flex items-center gap-2 rounded-2xl border-2 px-5 py-3 font-heading text-base font-extrabold disabled:opacity-40"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--border)',
            color: 'var(--text)',
          }}
        >
          <ChevronLeft className="w-5 h-5" />
          <span>{LABELS.prev[language]}</span>
        </button>

        <div className="flex flex-wrap items-center justify-center gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                playStep(soundEnabled);
                setIndex(idx);
              }}
              aria-label={`${LABELS.slide[language]} ${idx + 1}`}
              className="rounded-full transition-all min-h-[28px] min-w-[28px] flex items-center justify-center"
            >
              <span
                className="block rounded-full transition-all"
                style={{
                  width: idx === safeIndex ? 26 : 10,
                  height: 10,
                  backgroundColor: idx === safeIndex ? 'var(--primary)' : 'var(--border)',
                }}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          disabled={safeIndex === slides.length - 1}
          onClick={() => {
            playStep(soundEnabled);
            setIndex((i) => Math.min(slides.length - 1, i + 1));
          }}
          className="btn-tactile inline-flex items-center gap-2 rounded-2xl border-b-4 px-5 py-3 font-heading text-base font-extrabold disabled:opacity-40"
          style={{
            backgroundColor: 'var(--primary)',
            borderColor: 'var(--primary-shadow)',
            color: 'var(--primary-fg)',
          }}
        >
          <span>{LABELS.next[language]}</span>
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
