import React from 'react';
import { motion } from 'motion/react';
import { MEDIA_ASSETS } from '../assets/media';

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
  const size = compact ? 52 : 68;
  const ringColor =
    mood === 'celebrating' ? '#10B981' : mood === 'thinking' ? '#F59E0B' : 'var(--primary)';

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <motion.div
        initial={false}
        animate={
          mood === 'celebrating'
            ? { scale: [1, 1.06, 1] }
            : mood === 'thinking'
            ? { opacity: [0.92, 1, 0.92] }
            : { y: [0, -2, 0] }
        }
        transition={{
          duration: mood === 'celebrating' ? 0.65 : 2.8,
          repeat: mood === 'celebrating' ? 2 : Infinity,
          ease: 'easeInOut',
        }}
        className="shrink-0 overflow-hidden rounded-2xl border-2 bg-[#f4f2ec] shadow-md"
        style={{
          width: size,
          height: size,
          borderColor: ringColor,
        }}
        aria-hidden="true"
      >
        <img
          src={MEDIA_ASSETS.qalamPencil}
          alt="Qalamcha"
          referrerPolicy="no-referrer"
          className="h-full w-full object-contain scale-110"
        />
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
