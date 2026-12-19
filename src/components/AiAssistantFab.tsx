import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { playClick } from '../utils/sound';
import { AiBuddyMascot } from './AiBuddyMascot';

export const AiAssistantFab: React.FC = () => {
  const { lang, soundEnabled } = useApp();
  const location = useLocation();

  // Hide floating button when already inside AI Assistant workspace
  if (location.pathname.startsWith('/ai-assistant')) {
    return null;
  }

  const label =
    lang === 'ru' ? 'AI Помощник' : lang === 'en' ? 'AI Assistant' : 'AI Yordamchi';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.35 }}
      className="fixed bottom-4 right-4 z-50 print:hidden"
    >
      <Link
        to="/ai-assistant"
        onClick={() => playClick(soundEnabled)}
        aria-label={label}
        className="group flex items-center gap-2 rounded-full border-2 pl-2 pr-4 py-1.5 shadow-xl transition-transform hover:scale-105 active:scale-95"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--primary)',
          color: 'var(--text)',
        }}
      >
        <AiBuddyMascot mood="idle" size="sm" />
        <div className="flex flex-col leading-tight">
          <span className="inline-flex items-center gap-1 font-heading text-sm font-extrabold" style={{ color: 'var(--primary)' }}>
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>{label}</span>
          </span>
          <span className="text-[11px] font-bold" style={{ color: 'var(--text-muted)' }}>
            {lang === 'ru' ? 'PDF → слайды и игры' : lang === 'en' ? 'PDF → slides & games' : 'PDF → slayt va oʻyin'}
          </span>
        </div>
      </Link>
    </motion.div>
  );
};
