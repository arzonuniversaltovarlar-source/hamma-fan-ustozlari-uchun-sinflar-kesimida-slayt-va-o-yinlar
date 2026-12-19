import React from 'react';
import { motion } from 'motion/react';

export type AiBuddyMood = 'idle' | 'listening' | 'thinking' | 'celebrating' | 'error';

interface AiBuddyMascotProps {
  mood?: AiBuddyMood;
  size?: 'sm' | 'md' | 'lg';
  message?: string;
  className?: string;
}

export const AiBuddyMascot: React.FC<AiBuddyMascotProps> = ({
  mood = 'idle',
  size = 'md',
  message,
  className = '',
}) => {
  const px = size === 'sm' ? 60 : size === 'lg' ? 116 : 86;
  const ringGlow =
    mood === 'celebrating'
      ? 'rgba(16, 185, 129, 0.35)'
      : mood === 'thinking'
      ? 'rgba(245, 158, 11, 0.42)'
      : mood === 'error'
      ? 'rgba(239, 68, 68, 0.32)'
      : 'rgba(79, 93, 255, 0.30)';

  const bodyAnimate =
    mood === 'celebrating'
      ? { y: [0, -10, 0, -6, 0], rotate: [0, -5, 5, -3, 0], scale: [1, 1.07, 1] }
      : mood === 'thinking'
      ? { y: [0, -5, 0], rotate: [-3, 3, -3] }
      : mood === 'listening'
      ? { y: [0, -3, 0], rotate: [0, 4, 0] }
      : mood === 'error'
      ? { x: [0, -5, 5, -3, 3, 0] }
      : { y: [0, -6, 0] };

  const armWave =
    mood === 'celebrating'
      ? { rotate: [0, -38, 18, -38, 0] }
      : mood === 'thinking'
      ? { rotate: [0, -18, -6, -18, 0] }
      : { rotate: [0, -24, 6, -20, 0] };

  return (
    <div className={`inline-flex items-center gap-3.5 ${className}`}>
      <motion.div
        animate={bodyAnimate}
        transition={{
          duration: mood === 'celebrating' ? 1.1 : mood === 'error' ? 0.55 : mood === 'thinking' ? 1.4 : 2.8,
          repeat: mood === 'error' ? 1 : Infinity,
          ease: 'easeInOut',
        }}
        className="relative shrink-0 select-none"
        style={{ width: px, height: px }}
        aria-hidden="true"
      >
        {/* Soft glowing halo */}
        <motion.div
          animate={{ scale: [0.95, 1.12, 0.95], opacity: [0.55, 0.9, 0.55] }}
          transition={{ duration: mood === 'thinking' ? 1.2 : 3.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-1 rounded-full blur-md"
          style={{ backgroundColor: ringGlow }}
        />

        {/* Orbiting sparkles while thinking or celebrating */}
        {(mood === 'thinking' || mood === 'celebrating') && (
          <>
            <motion.span
              animate={{
                rotate: 360,
              }}
              transition={{ duration: mood === 'thinking' ? 2.4 : 3.4, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 pointer-events-none"
            >
              <span
                className="absolute -top-1 left-1/2 -translate-x-1/2 h-3 w-3 rounded-full shadow"
                style={{ backgroundColor: mood === 'celebrating' ? '#10b981' : '#f59e0b' }}
              />
            </motion.span>
            <motion.span
              animate={{
                rotate: -360,
              }}
              transition={{ duration: 3.1, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 pointer-events-none"
            >
              <span className="absolute bottom-0 right-1 h-2.5 w-2.5 rounded-full bg-sky-400 shadow" />
            </motion.span>
          </>
        )}

        <svg viewBox="0 0 120 120" className="relative z-10 h-full w-full drop-shadow-md">
          <defs>
            <linearGradient id="darsaiBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6B7BFF" />
              <stop offset="55%" stopColor="#4F5DFF" />
              <stop offset="100%" stopColor="#3B42D6" />
            </linearGradient>
            <linearGradient id="darsaiBellyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#E6ECFF" />
            </linearGradient>
            <linearGradient id="darsaiScreenGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1E293B" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>
          </defs>

          {/* Antenna */}
          <line x1="60" y1="24" x2="60" y2="12" stroke="#4F5DFF" strokeWidth="4.5" strokeLinecap="round" />
          <motion.circle
            cx="60"
            cy="10"
            r="6.5"
            fill={mood === 'celebrating' ? '#10B981' : mood === 'error' ? '#EF4444' : '#FFB020'}
            animate={{ scale: [1, 1.28, 1] }}
            transition={{ duration: mood === 'thinking' ? 0.7 : 1.8, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '60px 10px' }}
          />
          <circle cx="58" cy="8" r="2" fill="#FFF7D6" />

          {/* Cute side ears / headphones */}
          <rect x="16" y="45" width="12" height="22" rx="6" fill="#FFB020" />
          <rect x="92" y="45" width="12" height="22" rx="6" fill="#FFB020" />
          <rect x="19" y="50" width="4" height="12" rx="2" fill="#FFF3C4" />
          <rect x="97" y="50" width="4" height="12" rx="2" fill="#FFF3C4" />

          {/* Waving Right Arm */}
          <motion.g
            animate={armWave}
            transition={{ duration: mood === 'celebrating' ? 0.75 : 2.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '92px 86px' }}
          >
            <path
              d="M90 84 Q104 78 109 64"
              fill="none"
              stroke="#4F5DFF"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <circle cx="110" cy="62" r="6" fill="#FFB020" />
          </motion.g>

          {/* Left Arm */}
          <path
            d="M30 84 Q16 86 15 96"
            fill="none"
            stroke="#3B42D6"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <circle cx="15" cy="98" r="5.5" fill="#FFB020" />

          {/* Rounded Body */}
          <ellipse cx="60" cy="94" rx="26" ry="20" fill="url(#darsaiBodyGrad)" />
          <ellipse cx="60" cy="96" rx="15" ry="11" fill="url(#darsaiBellyGrad)" />
          {/* Little Heart / Spark Badge on Belly */}
          <path
            d="M60 91 L62 95 L66 95.5 L63 98 L63.8 102 L60 100 L56.2 102 L57 98 L54 95.5 L58 95 Z"
            fill={mood === 'celebrating' ? '#10B981' : '#FFB020'}
          />

          {/* Cute Floating Feet */}
          <ellipse cx="48" cy="112" rx="8" ry="4.5" fill="#312E81" />
          <ellipse cx="72" cy="112" rx="8" ry="4.5" fill="#312E81" />

          {/* Head */}
          <rect x="23" y="23" width="74" height="58" rx="26" fill="url(#darsaiBodyGrad)" />
          {/* Subtle top shine */}
          <path d="M36 31 Q60 24 84 31" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="4" strokeLinecap="round" />

          {/* Face Screen */}
          <rect x="31" y="33" width="58" height="39" rx="18" fill="url(#darsaiScreenGrad)" />

          {/* Rosy Cheeks */}
          <ellipse cx="41" cy="59" rx="5.5" ry="3.2" fill="#FB7185" opacity="0.65" />
          <ellipse cx="79" cy="59" rx="5.5" ry="3.2" fill="#FB7185" opacity="0.65" />

          {/* Animated Eyes */}
          {mood === 'celebrating' ? (
            <>
              <path d="M40 50 Q46 42 52 50" fill="none" stroke="#6EE7B7" strokeWidth="4.2" strokeLinecap="round" />
              <path d="M68 50 Q74 42 80 50" fill="none" stroke="#6EE7B7" strokeWidth="4.2" strokeLinecap="round" />
            </>
          ) : mood === 'error' ? (
            <>
              <circle cx="46" cy="49" r="5.5" fill="#FCA5A5" />
              <circle cx="74" cy="49" r="5.5" fill="#FCA5A5" />
              <circle cx="46" cy="49" r="2.2" fill="#1E293B" />
              <circle cx="74" cy="49" r="2.2" fill="#1E293B" />
            </>
          ) : (
            <motion.g
              animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
              transition={{ duration: 4.2, times: [0, 0.45, 0.5, 0.55, 1], repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '60px 49px' }}
            >
              <circle cx="46" cy="49" r="6.8" fill="#38BDF8" />
              <circle cx="74" cy="49" r="6.8" fill="#38BDF8" />
              <circle cx="48.5" cy="46.5" r="2.5" fill="#FFFFFF" />
              <circle cx="76.5" cy="46.5" r="2.5" fill="#FFFFFF" />
              <circle cx="44" cy="51.8" r="1.2" fill="#BAE6FD" />
              <circle cx="72" cy="51.8" r="1.2" fill="#BAE6FD" />
            </motion.g>
          )}

          {/* Mouth */}
          {mood === 'thinking' ? (
            <motion.circle
              cx="60"
              cy="61"
              r="3.2"
              fill="#FCD34D"
              animate={{ scale: [1, 1.35, 1] }}
              transition={{ duration: 0.9, repeat: Infinity }}
              style={{ transformOrigin: '60px 61px' }}
            />
          ) : mood === 'error' ? (
            <path d="M53 63 Q60 58 67 63" fill="none" stroke="#FCA5A5" strokeWidth="3.2" strokeLinecap="round" />
          ) : (
            <path
              d={mood === 'celebrating' ? 'M50 58 Q60 69 70 58' : 'M52 59 Q60 66 68 59'}
              fill="none"
              stroke={mood === 'celebrating' ? '#6EE7B7' : '#FDE68A'}
              strokeWidth="3.4"
              strokeLinecap="round"
            />
          )}
        </svg>
      </motion.div>

      {message && (
        <motion.div
          key={message}
          initial={{ opacity: 0, y: 6, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.25 }}
          className="relative rounded-2xl border-2 px-4 py-3 text-sm sm:text-base font-bold leading-snug max-w-xl shadow-sm"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor:
              mood === 'celebrating'
                ? '#16a34a'
                : mood === 'thinking'
                ? '#d97706'
                : mood === 'error'
                ? '#dc2626'
                : 'var(--primary)',
            color: 'var(--text)',
          }}
        >
          {message}
        </motion.div>
      )}
    </div>
  );
};
