import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Award,
  LayoutGrid,
  Monitor,
  Moon,
  PlusCircle,
  Sparkles,
  Sun,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Language, ThemeMode } from '../types/curriculum';
import { playClick } from '../utils/sound';

export const Header: React.FC = () => {
  const {
    lang,
    setLang,
    theme,
    setTheme,
    soundEnabled,
    toggleSound,
    whiteboard,
    toggleWhiteboard,
    totalStars,
    visitorCount,
    t,
  } = useApp();
  const location = useLocation();

  const langs: { code: Language; label: string }[] = [
    { code: 'uz', label: 'OʻZ' },
    { code: 'ru', label: 'RU' },
    { code: 'en', label: 'EN' },
  ];

  const themes: { mode: ThemeMode; label: string; icon: React.ReactNode }[] = [
    { mode: 'light', label: t.controls.themes.light, icon: <Sun className="w-4 h-4" /> },
    { mode: 'dark', label: t.controls.themes.dark, icon: <Moon className="w-4 h-4" /> },
    { mode: 'workly', label: t.controls.themes.workly, icon: <Sparkles className="w-4 h-4" /> },
  ];

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md transition-colors"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--surface) 92%, transparent)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="mx-auto max-w-[1440px] px-3 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
        {/* Brand mark + Creator */}
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 min-w-0">
          <Link
            to="/"
            onClick={() => playClick(soundEnabled)}
            className="flex items-center gap-2.5 rounded-xl px-2 py-1 font-heading text-xl sm:text-2xl font-extrabold tracking-tight whitespace-nowrap shrink-0"
            style={{ color: 'var(--text)' }}
          >
            <span
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-sm"
              style={{ backgroundColor: 'var(--primary)', color: 'var(--primary-fg)' }}
              aria-hidden="true"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <rect x="4" y="3" width="14" height="18" rx="3" stroke="currentColor" strokeWidth="2.3" />
                <line x1="8" y1="3" x2="8" y2="21" stroke="currentColor" strokeWidth="2.3" />
                <path d="M12 9 L15 12 L12 15" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span>{t.appName}</span>
          </Link>
          <span
            className="text-xs sm:text-sm font-bold leading-tight"
            style={{ color: 'var(--text-muted)' }}
          >
            Yaratuvchi: Qahhorova Munisxon Abdugʻafforovna
          </span>
        </div>

        {/* Primary quick nav + controls */}
        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/ai-assistant"
            onClick={() => playClick(soundEnabled)}
            className={`btn-tactile inline-flex items-center gap-1.5 rounded-xl border-2 px-3 py-2 text-sm font-extrabold whitespace-nowrap shrink-0 ${
              location.pathname.startsWith('/ai-assistant') ? 'ring-2 ring-[var(--accent)]' : ''
            }`}
            style={{
              backgroundColor: location.pathname.startsWith('/ai-assistant') ? 'var(--primary)' : 'var(--accent)',
              borderColor: location.pathname.startsWith('/ai-assistant') ? 'var(--primary-shadow)' : 'var(--accent-shadow)',
              color: location.pathname.startsWith('/ai-assistant') ? 'var(--primary-fg)' : 'var(--accent-fg)',
            }}
          >
            <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{lang === 'uz' ? 'AI Yordamchi' : lang === 'ru' ? 'AI Помощник' : 'AI Assistant'}</span>
          </Link>

          <Link
            to="/memory-match"
            onClick={() => playClick(soundEnabled)}
            className={`btn-tactile inline-flex items-center gap-1.5 rounded-xl border-2 px-3 py-2 text-sm font-extrabold whitespace-nowrap shrink-0 ${
              location.pathname.startsWith('/memory-match') ? 'ring-2 ring-[var(--accent)]' : ''
            }`}
            style={{
              backgroundColor: location.pathname.startsWith('/memory-match') ? 'var(--primary)' : 'var(--surface-alt)',
              borderColor: location.pathname.startsWith('/memory-match') ? 'var(--primary-shadow)' : 'var(--border)',
              color: location.pathname.startsWith('/memory-match') ? 'var(--primary-fg)' : 'var(--text)',
            }}
          >
            <LayoutGrid className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{lang === 'uz' ? 'Memory Match' : lang === 'ru' ? 'Память' : 'Memory Match'}</span>
          </Link>

          <Link
            to="/create"
            onClick={() => playClick(soundEnabled)}
            className={`btn-tactile inline-flex items-center gap-1.5 rounded-xl border-2 px-3 py-2 text-sm font-bold whitespace-nowrap shrink-0 ${
              location.pathname.startsWith('/create') ? 'ring-2 ring-[var(--accent)]' : ''
            }`}
            style={{
              backgroundColor: 'var(--surface-alt)',
              borderColor: 'var(--border)',
              color: 'var(--text)',
            }}
          >
            <PlusCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="hidden md:inline">{t.nav.createTopic}</span>
          </Link>

          <Link
            to="/achievements"
            onClick={() => playClick(soundEnabled)}
            className={`btn-tactile inline-flex items-center gap-1.5 rounded-xl border-2 px-3 py-2 text-sm font-bold whitespace-nowrap shrink-0 ${
              location.pathname === '/achievements' ? 'ring-2 ring-[var(--accent)]' : ''
            }`}
            style={{
              backgroundColor: 'var(--surface-alt)',
              borderColor: 'var(--border)',
              color: 'var(--text)',
            }}
            aria-label={t.nav.achievements}
          >
            <Award className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} aria-hidden="true" />
            <span className="tabular-nums font-extrabold">{totalStars}</span>
            <span className="hidden lg:inline">{t.nav.achievements}</span>
          </Link>

          <div
            className="inline-flex items-center gap-1.5 rounded-xl border-2 px-3 py-2 text-sm font-bold whitespace-nowrap shrink-0"
            style={{
              backgroundColor: 'var(--surface-alt)',
              borderColor: 'var(--border)',
              color: 'var(--text)',
            }}
            aria-label={`${t.nav.visitorsAria}: ${visitorCount}`}
            title={`${t.nav.visitorsAria}: ${visitorCount}`}
          >
            <Users className="w-4 h-4 shrink-0" style={{ color: 'var(--primary)' }} aria-hidden="true" />
            <span className="tabular-nums font-extrabold">{visitorCount}</span>
          </div>

          {/* Language Switcher */}
          <div
            role="group"
            aria-label={t.controls.language}
            className="inline-flex items-center rounded-xl border-2 p-0.5"
            style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)' }}
          >
            {langs.map((item) => {
              const active = lang === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => {
                    playClick(soundEnabled);
                    setLang(item.code);
                  }}
                  aria-pressed={active}
                  className="rounded-lg px-2.5 py-1.5 text-xs sm:text-sm font-extrabold transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
                  style={{
                    backgroundColor: active ? 'var(--primary)' : 'transparent',
                    color: active ? 'var(--primary-fg)' : 'var(--text)',
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Theme Switcher */}
          <div
            role="group"
            aria-label={t.controls.theme}
            className="inline-flex items-center rounded-xl border-2 p-0.5"
            style={{ backgroundColor: 'var(--surface-alt)', borderColor: 'var(--border)' }}
          >
            {themes.map((item) => {
              const active = theme === item.mode;
              return (
                <button
                  key={item.mode}
                  type="button"
                  onClick={() => {
                    playClick(soundEnabled);
                    setTheme(item.mode);
                  }}
                  aria-pressed={active}
                  aria-label={item.label}
                  title={item.label}
                  className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
                  style={{
                    backgroundColor: active ? 'var(--primary)' : 'transparent',
                    color: active ? 'var(--primary-fg)' : 'var(--text)',
                  }}
                >
                  {item.icon}
                  <span className="hidden xl:inline">{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Sound toggle */}
          <button
            type="button"
            onClick={() => {
              const next = !soundEnabled;
              toggleSound();
              if (next) playClick(true);
            }}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? t.controls.soundOn : t.controls.soundOff}
            title={soundEnabled ? t.controls.soundOn : t.controls.soundOff}
            className="btn-tactile inline-flex items-center justify-center rounded-xl border-2 px-3 py-2 whitespace-nowrap shrink-0"
            style={{
              backgroundColor: 'var(--surface-alt)',
              borderColor: 'var(--border)',
              color: 'var(--text)',
            }}
          >
            {soundEnabled ? (
              <Volume2 className="w-5 h-5" aria-hidden="true" />
            ) : (
              <VolumeX className="w-5 h-5" aria-hidden="true" />
            )}
          </button>

          {/* Whiteboard mode toggle */}
          <button
            type="button"
            onClick={() => {
              playClick(soundEnabled);
              toggleWhiteboard();
            }}
            aria-pressed={whiteboard}
            aria-label={whiteboard ? t.controls.whiteboardOn : t.controls.whiteboardOff}
            title={whiteboard ? t.controls.whiteboardOn : t.controls.whiteboardOff}
            className="btn-tactile inline-flex items-center gap-1.5 rounded-xl border-2 px-3 py-2 text-xs sm:text-sm font-bold whitespace-nowrap shrink-0"
            style={{
              backgroundColor: whiteboard ? 'var(--accent)' : 'var(--surface-alt)',
              borderColor: whiteboard ? 'var(--accent-shadow)' : 'var(--border)',
              color: whiteboard ? 'var(--accent-fg)' : 'var(--text)',
            }}
          >
            <Monitor className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">
              {whiteboard ? t.controls.whiteboardOn : t.controls.whiteboardOff}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
