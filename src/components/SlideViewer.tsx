import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Gamepad2,
  Maximize2,
  Minimize2,
  PenTool,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { useSpeech } from '../hooks/useSpeech';
import { getLocalizedText } from '../i18n';
import { Language, SlideItem, SubjectId } from '../types/curriculum';
import { playClick } from '../utils/sound';
import { DrawingOverlay } from './DrawingOverlay';
import { SlideVisual } from './SlideVisual';

interface SlideViewerProps {
  topicId: string;
  subjectId: SubjectId;
  slides: SlideItem[];
  onOpenGames: () => void;
}

export const SlideViewer: React.FC<SlideViewerProps> = ({
  topicId,
  subjectId,
  slides,
  onOpenGames,
}) => {
  const { lang, soundEnabled, whiteboard, recordSlideCompleted, t } = useApp();
  const [index, setIndex] = useState(0);
  const [answerRevealed, setAnswerRevealed] = useState(false);
  const [drawEnabled, setDrawEnabled] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const swipeStartX = useRef<number | null>(null);

  const speechLangOverride: Language | undefined =
    subjectId === 'russian' ? 'ru' : subjectId === 'english' ? 'en' : undefined;
  const { hasVoice, speaking, speak, stop } = useSpeech(lang, speechLangOverride);

  const slide = slides[index] ?? slides[0];
  const isFirst = index === 0;
  const isLast = index === slides.length - 1;

  useEffect(() => {
    setAnswerRevealed(false);
    stop();
  }, [index, stop]);

  useEffect(() => {
    if (isLast) {
      recordSlideCompleted(topicId);
    }
  }, [isLast, recordSlideCompleted, topicId]);

  const goPrev = useCallback(() => {
    if (index > 0) {
      playClick(soundEnabled);
      setIndex((i) => i - 1);
    }
  }, [index, soundEnabled]);

  const goNext = useCallback(() => {
    if (index < slides.length - 1) {
      playClick(soundEnabled);
      setIndex((i) => i + 1);
    }
  }, [index, slides.length, soundEnabled]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev]);

  const toggleFullscreen = () => {
    playClick(soundEnabled);
    try {
      if (!document.fullscreenElement && containerRef.current?.requestFullscreen) {
        void containerRef.current.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {
          setIsFullscreen((v) => !v);
        });
      } else if (document.fullscreenElement && document.exitFullscreen) {
        void document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {
          setIsFullscreen(false);
        });
      } else {
        setIsFullscreen((v) => !v);
      }
    } catch {
      setIsFullscreen((v) => !v);
    }
  };

  if (!slide) return null;

  const progressPercent = Math.round(((index + 1) / slides.length) * 100);

  return (
    <div
      ref={containerRef}
      className={`flex flex-col gap-3 rounded-3xl border-2 p-3 sm:p-5 ${
        isFullscreen ? 'fixed inset-0 z-50 rounded-none bg-[var(--bg)] p-4 sm:p-8' : ''
      }`}
      style={{
        backgroundColor: 'var(--surface)',
        borderColor: 'var(--border)',
        boxShadow: 'var(--notebook-shadow)',
      }}
    >
      {/* Top toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <span
            className="text-sm font-extrabold tabular-nums"
            style={{ color: 'var(--text-muted)' }}
          >
            {t.slides.slideOf} {index + 1} / {slides.length}
          </span>
          <span className="text-sm font-bold" style={{ color: 'var(--primary)' }}>
            · {t.slides.kindLabels[slide.kind]}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {hasVoice && (
            <button
              type="button"
              onClick={() => {
                if (speaking) {
                  stop();
                } else {
                  const text = `${getLocalizedText(slide.title, lang)}. ${getLocalizedText(slide.body, lang)}`;
                  speak(text);
                }
              }}
              className="btn-tactile inline-flex items-center gap-1.5 rounded-xl border-2 px-3 py-2 text-sm font-bold"
              style={{
                backgroundColor: speaking ? 'var(--accent)' : 'var(--surface-alt)',
                borderColor: 'var(--border)',
                color: speaking ? 'var(--accent-fg)' : 'var(--text)',
              }}
            >
              {speaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              <span>{speaking ? t.slides.stopReading : t.slides.readAloud}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              playClick(soundEnabled);
              setDrawEnabled((d) => !d);
            }}
            aria-pressed={drawEnabled}
            className="btn-tactile inline-flex items-center gap-1.5 rounded-xl border-2 px-3 py-2 text-sm font-bold"
            style={{
              backgroundColor: drawEnabled ? 'var(--primary)' : 'var(--surface-alt)',
              borderColor: 'var(--border)',
              color: drawEnabled ? 'var(--primary-fg)' : 'var(--text)',
            }}
          >
            <PenTool className="w-4 h-4" />
            <span>{t.slides.drawMode}</span>
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? t.controls.fullscreenExit : t.controls.fullscreenEnter}
            className="btn-tactile inline-flex items-center justify-center rounded-xl border-2 px-3 py-2"
            style={{
              backgroundColor: 'var(--surface-alt)',
              borderColor: 'var(--border)',
              color: 'var(--text)',
            }}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--surface-alt)]">
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{ width: `${progressPercent}%`, backgroundColor: 'var(--primary)' }}
        />
      </div>

      {/* Main slide canvas with swipe + drawing layer */}
      <div
        onPointerDown={(e) => {
          if (drawEnabled) return;
          swipeStartX.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (drawEnabled || swipeStartX.current === null) return;
          const dx = e.clientX - swipeStartX.current;
          swipeStartX.current = null;
          if (dx < -60) goNext();
          if (dx > 60) goPrev();
        }}
        className="notebook-paper relative flex-1 min-h-[300px] sm:min-h-[360px] flex flex-col items-center justify-center rounded-2xl border-2 p-5 sm:p-8 text-center overflow-hidden"
        style={{ borderColor: 'var(--border)' }}
      >
        <DrawingOverlay active={drawEnabled} slideKey={`${topicId}-${slide.id}`} />

        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 flex w-full max-w-2xl flex-col items-center gap-4"
          >
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold leading-tight">
              {getLocalizedText(slide.title, lang)}
            </h2>

            {slide.visual && <SlideVisual visual={slide.visual} />}

            <p className="text-base sm:text-xl font-semibold leading-relaxed max-w-[60ch]">
              {getLocalizedText(slide.body, lang)}
            </p>

            {slide.highlight && (
              <div
                className="rounded-2xl border-2 px-5 py-3 font-heading text-lg sm:text-xl font-extrabold"
                style={{
                  backgroundColor: 'var(--surface-alt)',
                  borderColor: 'var(--primary)',
                  color: 'var(--text)',
                }}
              >
                {getLocalizedText(slide.highlight, lang)}
              </div>
            )}

            {slide.miniQuestion && (
              <div className="mt-2 flex flex-col items-center gap-3 w-full max-w-lg">
                <p className="font-bold text-base sm:text-lg" style={{ color: 'var(--primary)' }}>
                  {getLocalizedText(slide.miniQuestion.question, lang)}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    playClick(soundEnabled);
                    setAnswerRevealed((r) => !r);
                  }}
                  className="btn-tactile inline-flex items-center gap-2 rounded-2xl border-b-4 px-5 py-3 font-heading text-base font-bold"
                  style={{
                    backgroundColor: 'var(--accent)',
                    borderColor: 'var(--accent-shadow)',
                    color: 'var(--accent-fg)',
                  }}
                >
                  {answerRevealed ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  <span>
                    {answerRevealed ? t.slides.hideAnswer : t.slides.tapToReveal}
                  </span>
                </button>
                {answerRevealed && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="rounded-2xl border-2 px-5 py-3 font-bold text-base sm:text-lg"
                    style={{
                      backgroundColor: 'var(--success-bg)',
                      borderColor: 'var(--success)',
                      color: 'var(--success)',
                    }}
                  >
                    {getLocalizedText(slide.miniQuestion.answer, lang)}
                  </motion.div>
                )}
              </div>
            )}

            {isLast && (
              <button
                type="button"
                onClick={() => {
                  playClick(soundEnabled);
                  if (isFullscreen && document.fullscreenElement) {
                    void document.exitFullscreen().catch(() => undefined);
                  }
                  onOpenGames();
                }}
                className="btn-tactile mt-2 inline-flex items-center gap-2 rounded-2xl border-b-4 px-7 py-3.5 font-heading text-lg font-extrabold shadow-md"
                style={{
                  backgroundColor: 'var(--primary)',
                  borderColor: 'var(--primary-shadow)',
                  color: 'var(--primary-fg)',
                }}
              >
                <Gamepad2 className="w-6 h-6" />
                <span>{t.slides.goToGames}</span>
              </button>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom controls (kept big and easy to reach in whiteboard mode) */}
      <div className={`flex items-center justify-between gap-3 ${whiteboard ? 'pt-2' : ''}`}>
        <button
          type="button"
          onClick={goPrev}
          disabled={isFirst}
          className="btn-tactile inline-flex items-center gap-2 rounded-2xl border-2 px-5 py-3 font-heading text-base font-bold disabled:opacity-40"
          style={{
            backgroundColor: 'var(--surface-alt)',
            borderColor: 'var(--border)',
            color: 'var(--text)',
          }}
        >
          <ChevronLeft className="w-5 h-5" />
          <span>{t.slides.previous}</span>
        </button>

        <div className="hidden sm:flex items-center gap-1.5" aria-hidden="true">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                playClick(soundEnabled);
                setIndex(idx);
              }}
              className="h-3 rounded-full transition-all min-h-[12px]"
              style={{
                width: idx === index ? '28px' : '12px',
                backgroundColor: idx === index ? 'var(--primary)' : 'var(--border)',
              }}
              aria-label={`${t.slides.slideOf} ${idx + 1}`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={isLast ? onOpenGames : goNext}
          className="btn-tactile inline-flex items-center gap-2 rounded-2xl border-b-4 px-5 py-3 font-heading text-base font-bold"
          style={{
            backgroundColor: 'var(--primary)',
            borderColor: 'var(--primary-shadow)',
            color: 'var(--primary-fg)',
          }}
        >
          <span>{isLast ? t.topicPage.tabs.games : t.slides.next}</span>
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
