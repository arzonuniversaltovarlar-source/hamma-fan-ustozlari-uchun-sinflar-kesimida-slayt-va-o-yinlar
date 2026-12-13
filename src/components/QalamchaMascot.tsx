import React from 'react';
import { motion } from 'motion/react';

export type MascotMood = 'happy' | 'thinking' | 'celebrating';

interface QalamchaProps {
  mood?: MascotMood;
  message?: string;
  compact?: boolean;
  className?: string;
}

export const QalamchaMascot: React.FC<QalamchaProps> = ({
  mood = 'happy',
  message,
  compact = false,
  className = '',
}) => {
  const size = compact ? 54 : 74;

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <motion.div
        initial={false}
        animate={
          mood === 'celebrating'
            ? { y: [0, -6, 0], rotate: [-4, 4, -2, 0] }
            : mood === 'thinking'
            ? { rotate: [-3, 3, 0] }
            : { y: [0, -2, 0] }
        }
        transition={{ duration: mood === 'celebrating' ? 0.65 : 2.6, repeat: mood === 'celebrating' ? 2 : Infinity, ease: 'easeInOut' }}
        className="shrink-0"
        aria-hidden="true"
      >
        <svg
          width={size}
          height={size}
          viewBox="0 0 96 96"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Soft shadow */}
          <ellipse cx="48" cy="88" rx="22" ry="5" fill="rgba(28, 35, 80, 0.14)" />
          {/* Eraser cap */}
          <rect x="30" y="10" width="36" height="14" rx="7" fill="#FF708D" stroke="#1C2350" strokeWidth="3" />
          {/* Metal ferrule */}
          <rect x="29" y="21" width="38" height="9" rx="3" fill="#CBD5E1" stroke="#1C2350" strokeWidth="3" />
          <line x1="36" y1="23" x2="36" y2="28" stroke="#64748B" strokeWidth="2" />
          <line x1="60" y1="23" x2="60" y2="28" stroke="#64748B" strokeWidth="2" />
          {/* Pencil body */}
          <rect x="29" y="30" width="38" height="36" rx="4" fill="#FFB020" stroke="#1C2350" strokeWidth="3" />
          <rect x="40" y="30" width="16" height="36" fill="#FFC94D" />
          {/* Wooden tip */}
          <polygon points="29,66 67,66 48,86" fill="#F6D5A9" stroke="#1C2350" strokeWidth="3" strokeLinejoin="round" />
          {/* Graphite lead */}
          <polygon points="42,79 54,79 48,86" fill="#1C2350" />
          {/* Eyes */}
          <circle cx="40" cy="45" r="4" fill="#1C2350" />
          <circle cx="56" cy="45" r="4" fill="#1C2350" />
          <circle cx="41.3" cy="43.7" r="1.4" fill="#FFFFFF" />
          <circle cx="57.3" cy="43.7" r="1.4" fill="#FFFFFF" />
          {/* Rosy cheeks */}
          <circle cx="34" cy="51" r="2.8" fill="#FF708D" opacity="0.65" />
          <circle cx="62" cy="51" r="2.8" fill="#FF708D" opacity="0.65" />
          {/* Mouth by mood */}
          {mood === 'celebrating' ? (
            <path d="M41 53 C43 60, 53 60, 55 53 Z" fill="#1C2350" />
          ) : mood === 'thinking' ? (
            <path d="M43 55 Q48 52 53 55" stroke="#1C2350" strokeWidth="2.8" strokeLinecap="round" />
          ) : (
            <path d="M42 53 Q48 59 54 53" stroke="#1C2350" strokeWidth="2.8" strokeLinecap="round" />
          )}
          {/* Celebrating arms */}
          {mood === 'celebrating' && (
            <>
              <path d="M29 44 Q18 36 16 26" stroke="#1C2350" strokeWidth="3" strokeLinecap="round" />
              <path d="M67 44 Q78 36 80 26" stroke="#1C2350" strokeWidth="3" strokeLinecap="round" />
            </>
          )}
        </svg>
      </motion.div>

      {message && (
        <div
          className="relative rounded-2xl border-2 px-4 py-2.5 text-sm sm:text-base font-semibold leading-snug"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--border)',
            color: 'var(--text)',
          }}
        >
          {message}
        </div>
      )}
    </div>
  );
};
