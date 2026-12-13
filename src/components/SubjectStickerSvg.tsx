import React from 'react';
import { SubjectId } from '../types/curriculum';

export const SubjectStickerSvg: React.FC<{ subjectId: SubjectId; size?: number }> = ({
  subjectId,
  size = 68,
}) => {
  switch (subjectId) {
    case 'math':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="mathCardBg" x1="10" y1="10" x2="70" y2="70" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFF7E2" />
              <stop offset="100%" stopColor="#FDE68A" />
            </linearGradient>
          </defs>
          <rect x="8" y="8" width="64" height="64" rx="16" fill="url(#mathCardBg)" stroke="#1C2350" strokeWidth="3" />
          {/* Wooden ruler tilted at back */}
          <g transform="rotate(-14 40 40)">
            <rect x="14" y="13" width="52" height="14" rx="4" fill="#F59E0B" stroke="#1C2350" strokeWidth="2.4" />
            <line x1="22" y1="13" x2="22" y2="19" stroke="#1C2350" strokeWidth="2" />
            <line x1="30" y1="13" x2="30" y2="18" stroke="#1C2350" strokeWidth="1.8" />
            <line x1="38" y1="13" x2="38" y2="20" stroke="#1C2350" strokeWidth="2" />
            <line x1="46" y1="13" x2="46" y2="18" stroke="#1C2350" strokeWidth="1.8" />
            <line x1="54" y1="13" x2="54" y2="19" stroke="#1C2350" strokeWidth="2" />
          </g>
          {/* Blue set-square triangle */}
          <path d="M18 62 L18 33 L48 62 Z" fill="#60A5FA" stroke="#1C2350" strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M24 56 L24 44 L36 56 Z" fill="#FFF7E2" stroke="#1C2350" strokeWidth="2" strokeLinejoin="round" />
          {/* Floating colorful number & operation tiles */}
          <rect x="44" y="29" width="22" height="20" rx="6" fill="#4F5DFF" stroke="#1C2350" strokeWidth="2.4" />
          <path d="M55 34 V44 M50 39 H60" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          <circle cx="57" cy="57" r="10" fill="#10B981" stroke="#1C2350" strokeWidth="2.4" />
          <path d="M53 57 H61 M57 53 A1 1 0 0 1 57 53.1 M57 61 A1 1 0 0 1 57 61.1" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'ona-tili':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <rect x="12" y="12" width="56" height="56" rx="16" fill="#E0F2FE" stroke="#1C2350" strokeWidth="3" />
          <path d="M22 52 L34 24 L46 52 M26 43 H42" stroke="#0284C7" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="57" cy="28" r="5" fill="#FFB020" stroke="#1C2350" strokeWidth="2.5" />
          <path d="M51 44 C51 39 61 39 61 46 C61 52 51 52 51 44 Z" fill="#10B981" />
        </svg>
      );
    case 'reading':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <path d="M12 22 C24 18 35 20 40 26 C45 20 56 18 68 22 V60 C56 56 45 58 40 64 C35 58 24 56 12 60 Z" fill="#FFFBEB" stroke="#1C2350" strokeWidth="3" strokeLinejoin="round" />
          <line x1="40" y1="26" x2="40" y2="63" stroke="#1C2350" strokeWidth="3" />
          <line x1="20" y1="34" x2="33" y2="33" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
          <line x1="20" y1="43" x2="33" y2="42" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
          <line x1="47" y1="33" x2="60" y2="34" stroke="#4F5DFF" strokeWidth="3" strokeLinecap="round" />
          <line x1="47" y1="42" x2="60" y2="43" stroke="#4F5DFF" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'informatics':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <rect x="12" y="14" width="56" height="38" rx="8" fill="#1E293B" stroke="#1C2350" strokeWidth="3" />
          <rect x="18" y="20" width="44" height="26" rx="4" fill="#38BDF8" />
          <path d="M28 33 L34 28 L28 23 M38 38 H49" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M32 52 H48 L52 64 H28 Z" fill="#E2E8F0" stroke="#1C2350" strokeWidth="3" strokeLinejoin="round" />
        </svg>
      );
    case 'russian':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <rect x="10" y="12" width="60" height="56" rx="16" fill="#FFE4E6" stroke="#1C2350" strokeWidth="3" />
          <path d="M22 52 V26 H34 C38 26 38 34 34 34 H22" stroke="#E11D48" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M44 26 L58 26 M44 26 V52 H58 V38 H44" stroke="#2563EB" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'english':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <rect x="10" y="12" width="60" height="56" rx="16" fill="#EDE9FE" stroke="#1C2350" strokeWidth="3" />
          <path d="M20 52 L29 26 L38 52 M23 44 H35" stroke="#6D28D9" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M45 26 V52 M45 26 H55 C59 26 59 38 55 38 H45 M45 38 H56 C60 38 60 52 56 52 H45" stroke="#0EA5E9" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'science':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="28" fill="#DCFCE7" stroke="#1C2350" strokeWidth="3" />
          <path d="M40 58 V32" stroke="#15803D" strokeWidth="4" strokeLinecap="round" />
          <path d="M40 42 C24 42 22 24 38 24 C42 24 42 36 40 42 Z" fill="#22C55E" stroke="#1C2350" strokeWidth="2.5" />
          <path d="M40 36 C56 36 58 20 42 20 C38 20 38 30 40 36 Z" fill="#4ADE80" stroke="#1C2350" strokeWidth="2.5" />
          <circle cx="57" cy="54" r="6" fill="#FACC15" stroke="#1C2350" strokeWidth="2.5" />
        </svg>
      );
    case 'chemistry':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <path d="M32 14 H48 V28 L62 56 C64 60 61 66 56 66 H24 C19 66 16 60 18 56 L32 28 Z" fill="#FEF9C3" stroke="#1C2350" strokeWidth="3" strokeLinejoin="round" />
          <path d="M24 48 H56 L60 57 C61 60 59 63 56 63 H24 C21 63 19 60 20 57 Z" fill="#A855F7" opacity="0.85" />
          <circle cx="36" cy="55" r="3" fill="#FFFFFF" />
          <circle cx="46" cy="52" r="2.2" fill="#FFFFFF" />
          <circle cx="42" cy="22" r="3" fill="#38BDF8" />
        </svg>
      );
    case 'physics':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="28" fill="#E0E7FF" stroke="#1C2350" strokeWidth="3" />
          <ellipse cx="40" cy="40" rx="22" ry="9" transform="rotate(35 40 40)" stroke="#4F5DFF" strokeWidth="3" />
          <ellipse cx="40" cy="40" rx="22" ry="9" transform="rotate(-35 40 40)" stroke="#F59E0B" strokeWidth="3" />
          <circle cx="40" cy="40" r="6" fill="#EF4444" stroke="#1C2350" strokeWidth="2.5" />
        </svg>
      );
    case 'astronomy':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <defs>
            <radialGradient id="astroBg" cx="35%" cy="30%" r="75%">
              <stop offset="0%" stopColor="#1E293B" />
              <stop offset="100%" stopColor="#090D1F" />
            </radialGradient>
            <radialGradient id="saturnBody" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="65%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#78350F" />
            </radialGradient>
          </defs>
          <rect x="8" y="8" width="64" height="64" rx="16" fill="url(#astroBg)" stroke="#1C2350" strokeWidth="3" />
          <circle cx="20" cy="22" r="1.4" fill="#FFFFFF" />
          <circle cx="60" cy="20" r="1.8" fill="#FDE047" />
          <circle cx="56" cy="58" r="1.4" fill="#93C5FD" />
          <circle cx="22" cy="58" r="1.2" fill="#FFFFFF" />
          <ellipse cx="40" cy="40" rx="26" ry="7.5" transform="rotate(-22 40 40)" stroke="#E2E8F0" strokeWidth="2.8" fill="none" opacity="0.85" />
          <circle cx="40" cy="40" r="12.5" fill="url(#saturnBody)" />
          <path d="M 16 49 Q 42 40 64 31" stroke="#F8FAFC" strokeWidth="2.5" strokeLinecap="round" opacity="0.9" />
        </svg>
      );
  }
};
