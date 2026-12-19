import React from 'react';
import {
  Briefcase,
  Circle,
  Clock,
  Handshake,
  Heart,
  Lightbulb,
  Monitor,
  Mountain,
  Plane,
  Rocket,
  Sparkles,
  Users,
} from 'lucide-react';
import { MEDIA_ASSETS } from '../assets/media';

export type PhotoCropKey =
  | 'butterfly'
  | 'flower'
  | 'car'
  | 'apple'
  | 'banana'
  | 'pear'
  | 'orange'
  | 'strawberry'
  | 'soccer-ball'
  | 'bicycle'
  | 'balloon-yellow'
  | 'balloon-blue'
  | 'balloon-red'
  | 'balloons'
  | 'cat'
  | 'dog'
  | 'lion'
  | 'fox'
  | 'sun'
  | 'star'
  | 'tree'
  | 'ocean'
  | 'carrot'
  | 'apricot'
  | 'clothes'
  | 'chair'
  | 'house'
  | 'school'
  | 'pizza'
  | 'lab'
  | 'geo';

interface CropSpec {
  src: string;
  /** Render full uncropped image without zoom math */
  standalone?: boolean;
  /** Object fit mode for standalone photos */
  fit?: 'contain' | 'cover';
  /** Native image aspect ratio (width / height) for grid crops */
  ar: number;
  /** Focus center X in percentage (0..100) for grid crops */
  cx: number;
  /** Focus center Y in percentage (0..100) for grid crops */
  cy: number;
  /** Fraction of native image height filling square container for grid crops */
  frac: number;
  bg?: string;
  alt: string;
}

export const PHOTO_CROPS: Record<PhotoCropKey, CropSpec> = {
  // Full standalone crisp 1:1 studio photographs (zero cropping!)
  butterfly: { src: MEDIA_ASSETS.photoButterfly, standalone: true, fit: 'contain', ar: 1, cx: 50, cy: 50, frac: 1, bg: '#fafaf7', alt: 'Kapalak' },
  flower: { src: MEDIA_ASSETS.photoFlower, standalone: true, fit: 'contain', ar: 1, cx: 50, cy: 50, frac: 1, bg: '#f6f6f2', alt: 'Gul' },
  car: { src: MEDIA_ASSETS.photoRedCar, standalone: true, fit: 'contain', ar: 1, cx: 50, cy: 50, frac: 1, bg: '#e5e7eb', alt: 'Mashina' },
  apple: { src: MEDIA_ASSETS.mmApple, standalone: true, fit: 'contain', ar: 1, cx: 50, cy: 50, frac: 1, bg: '#f8f7f4', alt: 'Olma' },
  banana: { src: MEDIA_ASSETS.mmBanana, standalone: true, fit: 'contain', ar: 1, cx: 50, cy: 50, frac: 1, bg: '#f8f7f4', alt: 'Banan' },
  orange: { src: MEDIA_ASSETS.mmOrange, standalone: true, fit: 'contain', ar: 1, cx: 50, cy: 50, frac: 1, bg: '#f8f7f4', alt: 'Apelsin' },
  strawberry: { src: MEDIA_ASSETS.mmStrawberry, standalone: true, fit: 'contain', ar: 1, cx: 50, cy: 50, frac: 1, bg: '#f8f7f4', alt: 'Qulupnay' },
  'soccer-ball': { src: MEDIA_ASSETS.mmSoccerBall, standalone: true, fit: 'contain', ar: 1, cx: 50, cy: 50, frac: 1, bg: '#f5f5f3', alt: 'To‘p' },
  bicycle: { src: MEDIA_ASSETS.mmBicycle, standalone: true, fit: 'contain', ar: 1, cx: 50, cy: 50, frac: 1, bg: '#f5f4f0', alt: 'Velosiped' },
  pizza: { src: MEDIA_ASSETS.realPizza, standalone: true, fit: 'cover', ar: 1, cx: 50, cy: 50, frac: 1, bg: '#f5efe6', alt: 'Pitsa' },

  // Full landscape studio photographs
  house: { src: MEDIA_ASSETS.realHouse, standalone: true, fit: 'cover', ar: 4 / 3, cx: 50, cy: 50, frac: 1, bg: '#dce7ef', alt: 'Uy' },
  school: { src: MEDIA_ASSETS.realSchoolSupplies, standalone: true, fit: 'cover', ar: 4 / 3, cx: 50, cy: 50, frac: 1, bg: '#f0ebe2', alt: 'O‘quv qurollari' },
  balloons: { src: MEDIA_ASSETS.realBalloons, standalone: true, fit: 'cover', ar: 4 / 3, cx: 50, cy: 50, frac: 1, bg: '#bcd8ec', alt: 'Sharlar' },
  lab: { src: MEDIA_ASSETS.chemLab, standalone: true, fit: 'cover', ar: 16 / 9, cx: 50, cy: 50, frac: 1, bg: '#1e293b', alt: 'Laboratoriya' },
  geo: { src: MEDIA_ASSETS.geoSolids, standalone: true, fit: 'cover', ar: 16 / 9, cx: 50, cy: 50, frac: 1, bg: '#e2e8f0', alt: 'Geometrik shakllar' },

  // Single pear crop from real_fresh_fruits_1797692412829.jpg (1:1)
  pear: { src: MEDIA_ASSETS.realFruits, ar: 1, cx: 38.5, cy: 63, frac: 0.25, bg: '#f5efe6', alt: 'Nok' },

  // Isolated individual single balloons for counting (from 4:3 sky photo)
  'balloon-yellow': { src: MEDIA_ASSETS.realBalloons, ar: 4 / 3, cx: 77.6, cy: 42.0, frac: 0.21, bg: '#bcd8ec', alt: 'Sariq shar' },
  'balloon-blue': { src: MEDIA_ASSETS.realBalloons, ar: 4 / 3, cx: 22.3, cy: 35.8, frac: 0.20, bg: '#bcd8ec', alt: 'Ko‘k shar' },
  'balloon-red': { src: MEDIA_ASSETS.realBalloons, ar: 4 / 3, cx: 48.2, cy: 38.8, frac: 0.21, bg: '#bcd8ec', alt: 'Qizil shar' },

  // Clean symmetric 2x2 animals grid (exact 50/50 split — full uncropped animals!)
  cat: { src: MEDIA_ASSETS.photoAnimalsGrid, ar: 1, cx: 24.5, cy: 25, frac: 0.48, bg: '#fbf6ec', alt: 'Mushuk' },
  dog: { src: MEDIA_ASSETS.photoAnimalsGrid, ar: 1, cx: 75.5, cy: 25, frac: 0.48, bg: '#fbf6ec', alt: 'Kuchuk' },
  lion: { src: MEDIA_ASSETS.photoAnimalsGrid, ar: 1, cx: 24.5, cy: 75.5, frac: 0.48, bg: '#e9d6b3', alt: 'Sher' },
  fox: { src: MEDIA_ASSETS.photoAnimalsGrid, ar: 1, cx: 75.5, cy: 75.5, frac: 0.48, bg: '#dad3c4', alt: 'Tulki' },

  // Clean symmetric 2x2 nature grid (frac 0.43 cleanly removes thin outer frame)
  sun: { src: MEDIA_ASSETS.photoNatureGrid, ar: 1, cx: 26, cy: 26, frac: 0.43, bg: '#4e96d4', alt: 'Quyosh' },
  star: { src: MEDIA_ASSETS.photoNatureGrid, ar: 1, cx: 74, cy: 26, frac: 0.43, bg: '#152538', alt: 'Yulduz' },
  tree: { src: MEDIA_ASSETS.photoNatureGrid, ar: 1, cx: 26, cy: 74, frac: 0.43, bg: '#8bc1ea', alt: 'Daraxt' },
  ocean: { src: MEDIA_ASSETS.photoNatureGrid, ar: 1, cx: 74, cy: 74, frac: 0.43, bg: '#3e8fb0', alt: 'Dengiz' },

  // Clean symmetric 2x2 objects grid (exact 50/50 split — full uncropped subjects!)
  carrot: { src: MEDIA_ASSETS.photoObjectsGrid, ar: 1, cx: 24.5, cy: 25, frac: 0.48, bg: '#eae6de', alt: 'Sabzi' },
  apricot: { src: MEDIA_ASSETS.photoObjectsGrid, ar: 1, cx: 75.5, cy: 25, frac: 0.48, bg: '#eae6de', alt: 'O‘rik' },
  clothes: { src: MEDIA_ASSETS.photoObjectsGrid, ar: 1, cx: 24.5, cy: 75.5, frac: 0.48, bg: '#f2f1ed', alt: 'Kiyim' },
  chair: { src: MEDIA_ASSETS.photoObjectsGrid, ar: 1, cx: 75.5, cy: 75.5, frac: 0.48, bg: '#f2f1ed', alt: 'Stul' },
};

/**
 * Renders crisp photorealistic photography cleanly fitted inside its container.
 * Standalone photos render full & uncropped; 2x2 grid quadrants crop cleanly inside exact 50/50 bounds.
 */
export const RealPhotoCrop: React.FC<{
  photoKey: PhotoCropKey;
  className?: string;
  altOverride?: string;
}> = ({ photoKey, className = '', altOverride }) => {
  const spec = PHOTO_CROPS[photoKey];

  if (spec.standalone) {
    return (
      <span
        className={`relative block overflow-hidden ${className}`}
        style={{ backgroundColor: spec.bg ?? '#ffffff' }}
      >
        <img
          src={spec.src}
          alt={altOverride ?? spec.alt}
          referrerPolicy="no-referrer"
          draggable={false}
          className={`h-full w-full select-none pointer-events-none ${
            spec.fit === 'cover' ? 'object-cover object-center' : 'object-contain'
          }`}
        />
      </span>
    );
  }

  const imgH = 100 / spec.frac;
  const imgW = imgH * spec.ar;
  const rawLeft = 50 - (spec.cx / 100) * imgW;
  const rawTop = 50 - (spec.cy / 100) * imgH;
  const left = Math.min(0, Math.max(100 - imgW, rawLeft));
  const top = Math.min(0, Math.max(100 - imgH, rawTop));

  return (
    <span
      className={`relative block overflow-hidden ${className}`}
      style={{ backgroundColor: spec.bg ?? 'var(--surface-alt)' }}
    >
      <img
        src={spec.src}
        alt={altOverride ?? spec.alt}
        referrerPolicy="no-referrer"
        draggable={false}
        className="absolute max-w-none select-none pointer-events-none"
        style={{
          width: `${imgW}%`,
          height: `${imgH}%`,
          left: `${left}%`,
          top: `${top}%`,
        }}
      />
    </span>
  );
};

export function resolveTokenToPhotoKey(token: string, variant = 0): PhotoCropKey | null {
  switch (token) {
    case '🦋':
      return 'butterfly';
    case '🌸':
    case '🌼':
    case '🌷':
      return 'flower';
    case '🚗':
    case '🚙':
    case '🏎️':
      return 'car';
    case '🍎':
      return 'apple';
    case '🍌':
      return 'banana';
    case '🍐':
      return 'pear';
    case '🍊':
      return 'orange';
    case '🍓':
    case '🍒':
      return 'strawberry';
    case '⚽':
      return 'soccer-ball';
    case '🚲':
      return 'bicycle';
    case '🎈':
      return variant % 3 === 1 ? 'balloon-blue' : variant % 3 === 2 ? 'balloon-red' : 'balloon-yellow';
    case '🐱':
    case '🐈':
      return 'cat';
    case '🐶':
    case '🐕':
      return 'dog';
    case '🦁':
    case '🐯':
      return 'lion';
    case '🦊':
    case '🐺':
      return 'fox';
    case '☀️':
    case '☀':
    case '🌅':
      return 'sun';
    case '⭐':
    case '🌟':
    case '🌙':
      return 'star';
    case '🌳':
    case '🌲':
    case '🌿':
    case '🍀':
      return 'tree';
    case '🌊':
    case '💧':
      return 'ocean';
    case '🥕':
      return 'carrot';
    case '🍑':
      return 'apricot';
    case '👒':
      return 'clothes';
    case '🪟':
      return 'chair';
    case '🏠':
    case '🏡':
    case '🏫':
    case '🏙️':
    case '🏛️':
    case '🕌':
      return 'house';
    case '📚':
    case '📖':
    case '📘':
    case '✏️':
    case '🎒':
    case '🖊️':
    case '📓':
      return 'school';
    case '🍕':
      return 'pizza';
    case '🧪':
    case '⚗️':
    case '🔬':
      return 'lab';
    case '🧊':
    case '🔷':
    case '🔶':
    case '🔺':
    case '⬛':
    case '🟩':
      return 'geo';
    default:
      return null;
  }
}

interface NaturalVisualProps {
  token: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: number;
  className?: string;
}

const SIZE_CLASSES: Record<'sm' | 'md' | 'lg' | 'xl', string> = {
  sm: 'h-12 w-12 sm:h-14 sm:w-14',
  md: 'h-14 w-14 sm:h-16 sm:w-16 md:h-20 md:w-20',
  lg: 'h-20 w-20 sm:h-24 sm:w-24 md:h-28 md:w-28',
  xl: 'h-28 w-28 sm:h-32 sm:w-32 md:h-36 md:w-36',
};

const ICON_CLASSES: Record<'sm' | 'md' | 'lg' | 'xl', string> = {
  sm: 'h-6 w-6',
  md: 'h-8 w-8',
  lg: 'h-11 w-11',
  xl: 'h-14 w-14',
};

export const NaturalVisual: React.FC<NaturalVisualProps> = ({
  token,
  size = 'md',
  variant = 0,
  className = '',
}) => {
  const photoKey = resolveTokenToPhotoKey(token, variant);
  const frameCls = `${SIZE_CLASSES[size]} inline-flex shrink-0 items-center justify-center overflow-hidden rounded-2xl border-2 border-[var(--border)] bg-white shadow-sm ${className}`;

  if (photoKey) {
    return (
      <span className={frameCls}>
        <RealPhotoCrop photoKey={photoKey} className="h-full w-full" />
      </span>
    );
  }

  const iconCls = ICON_CLASSES[size];
  const renderIcon = () => {
    switch (token) {
      case '✈️':
        return <Plane className={`${iconCls} text-indigo-600`} />;
      case '🚀':
        return <Rocket className={`${iconCls} text-rose-600`} />;
      case '💻':
      case '🖥️':
        return <Monitor className={`${iconCls} text-slate-700`} />;
      case '❤️':
      case '💖':
        return <Heart className={`${iconCls} text-rose-500 fill-rose-400`} />;
      case '💼':
        return <Briefcase className={`${iconCls} text-amber-800`} />;
      case '⏰':
        return <Clock className={`${iconCls} text-sky-700`} />;
      case '🤝':
        return <Handshake className={`${iconCls} text-emerald-700`} />;
      case '💡':
        return <Lightbulb className={`${iconCls} text-amber-500`} />;
      case '⛰️':
        return <Mountain className={`${iconCls} text-slate-600`} />;
      case '👨‍👩‍👧‍👦':
      case '👩':
        return <Users className={`${iconCls} text-sky-700`} />;
      case '✨':
        return <Sparkles className={`${iconCls} text-amber-500`} />;
      case '⚪':
      case '🔴':
      case '🔵':
      case '🟢':
      case '🟡': {
        const dotColor =
          token === '🔴'
            ? 'text-red-500 fill-red-500'
            : token === '🔵'
            ? 'text-blue-500 fill-blue-500'
            : token === '🟢'
            ? 'text-emerald-500 fill-emerald-500'
            : token === '🟡'
            ? 'text-amber-400 fill-amber-400'
            : 'text-slate-400 fill-slate-300';
        return <Circle className={`${iconCls} ${dotColor}`} />;
      }
      default:
        return <span className="font-heading font-extrabold text-xl">{token}</span>;
    }
  };

  return (
    <span className={frameCls} aria-hidden="true">
      {renderIcon()}
    </span>
  );
};

export const CountingVisualGrid: React.FC<{
  token: string;
  count: number;
  compact?: boolean;
}> = ({ token, count, compact = false }) => {
  const tileSizeClass = compact
    ? count <= 4
      ? 'h-16 w-16 sm:h-20 sm:w-20 md:h-24 md:w-24'
      : 'h-14 w-14 sm:h-16 sm:w-16 md:h-[72px] md:w-[72px]'
    : count <= 3
    ? 'h-24 w-24 sm:h-28 sm:w-28 md:h-32 md:w-32'
    : count <= 6
    ? 'h-[76px] w-[76px] sm:h-24 sm:w-24 md:h-[104px] md:w-[104px]'
    : 'h-16 w-16 sm:h-20 sm:w-20 md:h-[88px] md:w-[88px]';

  const photoKeyCheck = resolveTokenToPhotoKey(token, 0);

  return (
    <div
      className="mx-auto mb-2.5 flex max-w-4xl flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 rounded-2xl p-2.5 sm:p-3.5"
      style={{ backgroundColor: 'var(--surface-alt)', border: '1.5px solid var(--border)' }}
      aria-label={`${count}`}
    >
      {Array.from({ length: count }).map((_, idx) => {
        const key = resolveTokenToPhotoKey(token, idx);
        if (key) {
          return (
            <span
              key={idx}
              className={`${tileSizeClass} inline-flex shrink-0 overflow-hidden rounded-2xl border-2 border-[var(--border)] bg-white shadow-md`}
            >
              <RealPhotoCrop photoKey={key} className="h-full w-full" />
            </span>
          );
        }
        return (
          <NaturalVisual
            key={idx}
            token={token}
            variant={idx}
            size={photoKeyCheck ? 'lg' : compact ? 'sm' : 'md'}
          />
        );
      })}
    </div>
  );
};
