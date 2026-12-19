import React from 'react';

export type ShapeVisualId =
  | 'square'
  | 'circle'
  | 'triangle'
  | 'rectangle'
  | 'rhombus'
  | 'trapezoid'
  | 'parallelogram'
  | 'oval'
  | 'pentagon'
  | 'hexagon'
  | 'octagon'
  | 'semicircle'
  | 'right-triangle'
  | 'star'
  | 'cube'
  | 'sphere'
  | 'cylinder'
  | 'cone'
  | 'pyramid'
  | 'prism';

export type MathTermVisualId =
  | 'segment'
  | 'ray'
  | 'line'
  | 'right-angle'
  | 'acute-angle'
  | 'obtuse-angle'
  | 'parallel'
  | 'perpendicular'
  | 'radius'
  | 'diameter'
  | 'chord'
  | 'arc'
  | 'sector'
  | 'diagonal'
  | 'perimeter'
  | 'area'
  | 'altitude'
  | 'median'
  | 'symmetry'
  | 'center';

function regularPolygonPoints(sides: number, cx = 50, cy = 50, r = 34, startAngleDeg = -90): string {
  const pts: string[] = [];
  for (let i = 0; i < sides; i++) {
    const a = ((startAngleDeg + (i * 360) / sides) * Math.PI) / 180;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return pts.join(' ');
}

export const ShapeDiagram: React.FC<{ id: ShapeVisualId }> = ({ id }) => {
  const stroke = '#1d4ed8';
  const fill = '#dbeafe';
  const accent = '#0f766e';
  const accentFill = '#ccfbf1';

  return (
    <svg viewBox="0 0 100 100" className="w-full h-full p-1.5" aria-hidden="true">
      {id === 'square' && <rect x="18" y="18" width="64" height="64" rx="3" fill={fill} stroke={stroke} strokeWidth="4" />}
      {id === 'circle' && <circle cx="50" cy="50" r="34" fill={fill} stroke={stroke} strokeWidth="4" />}
      {id === 'triangle' && <polygon points="50,15 84,80 16,80" fill={fill} stroke={stroke} strokeWidth="4" strokeLinejoin="round" />}
      {id === 'rectangle' && <rect x="10" y="28" width="80" height="44" rx="3" fill={fill} stroke={stroke} strokeWidth="4" />}
      {id === 'rhombus' && <polygon points="50,12 82,50 50,88 18,50" fill={fill} stroke={stroke} strokeWidth="4" strokeLinejoin="round" />}
      {id === 'trapezoid' && <polygon points="28,24 72,24 88,78 12,78" fill={fill} stroke={stroke} strokeWidth="4" strokeLinejoin="round" />}
      {id === 'parallelogram' && <polygon points="26,26 88,26 74,74 12,74" fill={fill} stroke={stroke} strokeWidth="4" strokeLinejoin="round" />}
      {id === 'oval' && <ellipse cx="50" cy="50" rx="39" ry="25" fill={fill} stroke={stroke} strokeWidth="4" />}
      {id === 'pentagon' && <polygon points={regularPolygonPoints(5, 50, 52, 34)} fill={fill} stroke={stroke} strokeWidth="4" strokeLinejoin="round" />}
      {id === 'hexagon' && <polygon points={regularPolygonPoints(6, 50, 50, 34, 0)} fill={fill} stroke={stroke} strokeWidth="4" strokeLinejoin="round" />}
      {id === 'octagon' && <polygon points={regularPolygonPoints(8, 50, 50, 34, 22.5)} fill={fill} stroke={stroke} strokeWidth="4" strokeLinejoin="round" />}
      {id === 'semicircle' && <path d="M 14 66 A 36 36 0 0 1 86 66 Z" fill={fill} stroke={stroke} strokeWidth="4" strokeLinejoin="round" />}
      {id === 'right-triangle' && (
        <g>
          <polygon points="20,18 20,82 82,82" fill={fill} stroke={stroke} strokeWidth="4" strokeLinejoin="round" />
          <path d="M 20 68 H 34 V 82" fill="none" stroke="#dc2626" strokeWidth="3" />
        </g>
      )}
      {id === 'star' && (
        <polygon
          points="50,12 60,36 86,38 66,55 72,81 50,67 28,81 34,55 14,38 40,36"
          fill="#fef3c7"
          stroke="#d97706"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
      )}
      {id === 'cube' && (
        <g stroke={accent} strokeWidth="3.2" strokeLinejoin="round">
          <polygon points="22,36 56,36 56,78 22,78" fill={accentFill} />
          <polygon points="22,36 42,20 76,20 56,36" fill="#99f6e4" />
          <polygon points="56,36 76,20 76,62 56,78" fill="#5eead4" />
        </g>
      )}
      {id === 'sphere' && (
        <g>
          <defs>
            <radialGradient id="mm-sphere" cx="35%" cy="32%" r="65%">
              <stop offset="0%" stopColor="#eff6ff" />
              <stop offset="55%" stopColor="#60a5fa" />
              <stop offset="100%" stopColor="#1e40af" />
            </radialGradient>
          </defs>
          <circle cx="50" cy="50" r="34" fill="url(#mm-sphere)" stroke={stroke} strokeWidth="2.5" />
          <ellipse cx="50" cy="50" rx="34" ry="11" fill="none" stroke="#1e3a8a" strokeWidth="1.8" strokeDasharray="4 3" opacity="0.55" />
        </g>
      )}
      {id === 'cylinder' && (
        <g stroke={accent} strokeWidth="3.2">
          <path d="M 24 28 V 72 A 26 11 0 0 0 76 72 V 28" fill={accentFill} />
          <ellipse cx="50" cy="28" rx="26" ry="11" fill="#99f6e4" />
          <path d="M 24 72 A 26 11 0 0 1 76 72" fill="none" strokeDasharray="4 3" opacity="0.6" />
        </g>
      )}
      {id === 'cone' && (
        <g stroke={accent} strokeWidth="3.2" strokeLinejoin="round">
          <path d="M 50 14 L 78 74 A 28 11 0 0 1 22 74 Z" fill={accentFill} />
          <path d="M 22 74 A 28 11 0 0 1 78 74" fill="none" strokeDasharray="4 3" opacity="0.6" />
        </g>
      )}
      {id === 'pyramid' && (
        <g stroke={accent} strokeWidth="3.2" strokeLinejoin="round">
          <polygon points="50,14 20,66 56,82" fill="#99f6e4" />
          <polygon points="50,14 56,82 82,62" fill="#5eead4" />
          <line x1="20" y1="66" x2="82" y2="62" strokeDasharray="4 3" strokeWidth="2" opacity="0.6" />
        </g>
      )}
      {id === 'prism' && (
        <g stroke={accent} strokeWidth="3.2" strokeLinejoin="round">
          <polygon points="22,30 58,30 40,14" fill="#99f6e4" />
          <polygon points="22,30 58,30 58,76 22,76" fill={accentFill} />
          <polygon points="58,30 78,20 78,66 58,76" fill="#5eead4" />
          <line x1="40" y1="14" x2="78" y2="20" stroke={accent} strokeWidth="3.2" />
        </g>
      )}
    </svg>
  );
};

export const MathTermDiagram: React.FC<{ id: MathTermVisualId }> = ({ id }) => {
  const main = '#1d4ed8';
  const red = '#dc2626';
  const green = '#059669';
  const amber = '#d97706';

  return (
    <svg viewBox="0 0 100 100" className="w-full h-full p-1" aria-hidden="true">
      {id === 'segment' && (
        <g>
          <line x1="18" y1="54" x2="82" y2="54" stroke={main} strokeWidth="5" strokeLinecap="round" />
          <circle cx="18" cy="54" r="6" fill={red} />
          <circle cx="82" cy="54" r="6" fill={red} />
          <text x="18" y="40" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1e293b">A</text>
          <text x="82" y="40" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1e293b">B</text>
        </g>
      )}
      {id === 'ray' && (
        <g>
          <line x1="18" y1="54" x2="78" y2="54" stroke={main} strokeWidth="5" strokeLinecap="round" />
          <circle cx="18" cy="54" r="6" fill={red} />
          <polygon points="90,54 74,45 74,63" fill={main} />
          <text x="18" y="40" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1e293b">O</text>
        </g>
      )}
      {id === 'line' && (
        <g>
          <line x1="18" y1="52" x2="82" y2="52" stroke={main} strokeWidth="5" />
          <polygon points="8,52 22,44 22,60" fill={main} />
          <polygon points="92,52 78,44 78,60" fill={main} />
        </g>
      )}
      {id === 'right-angle' && (
        <g>
          <path d="M 24 20 V 78 H 84" fill="none" stroke={main} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 24 60 H 42 V 78" fill="#fee2e2" stroke={red} strokeWidth="3" />
          <text x="58" y="54" fontSize="12" fontWeight="800" fill={red}>90°</text>
        </g>
      )}
      {id === 'acute-angle' && (
        <g>
          <path d="M 80 78 H 18 L 62 24" fill="none" stroke={main} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 42 78 A 24 24 0 0 0 33 59" fill="none" stroke={green} strokeWidth="3.5" />
          <text x="56" y="68" fontSize="11" fontWeight="800" fill={green}>&lt;90°</text>
        </g>
      )}
      {id === 'obtuse-angle' && (
        <g>
          <path d="M 86 76 H 44 L 14 28" fill="none" stroke={main} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 62 76 A 18 18 0 0 0 34 61" fill="none" stroke={amber} strokeWidth="3.5" />
          <text x="56" y="48" fontSize="11" fontWeight="800" fill={amber}>&gt;90°</text>
        </g>
      )}
      {id === 'parallel' && (
        <g stroke={main} strokeWidth="5" strokeLinecap="round">
          <line x1="14" y1="36" x2="86" y2="36" />
          <line x1="14" y1="64" x2="86" y2="64" />
          <path d="M 44 30 L 52 36 L 44 42" fill="none" stroke={green} strokeWidth="3" />
          <path d="M 44 58 L 52 64 L 44 70" fill="none" stroke={green} strokeWidth="3" />
        </g>
      )}
      {id === 'perpendicular' && (
        <g>
          <line x1="14" y1="74" x2="86" y2="74" stroke={main} strokeWidth="5" strokeLinecap="round" />
          <line x1="50" y1="20" x2="50" y2="74" stroke={main} strokeWidth="5" strokeLinecap="round" />
          <rect x="50" y="58" width="16" height="16" fill="#fee2e2" stroke={red} strokeWidth="2.8" />
        </g>
      )}
      {id === 'radius' && (
        <g>
          <circle cx="50" cy="50" r="34" fill="#eff6ff" stroke={main} strokeWidth="4" />
          <line x1="50" y1="50" x2="84" y2="50" stroke={red} strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="50" cy="50" r="4.5" fill={red} />
          <text x="67" y="43" textAnchor="middle" fontSize="13" fontWeight="900" fill={red}>r</text>
        </g>
      )}
      {id === 'diameter' && (
        <g>
          <circle cx="50" cy="50" r="34" fill="#eff6ff" stroke={main} strokeWidth="4" />
          <line x1="16" y1="50" x2="84" y2="50" stroke={red} strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="50" cy="50" r="4.5" fill={red} />
          <text x="50" y="41" textAnchor="middle" fontSize="13" fontWeight="900" fill={red}>d</text>
        </g>
      )}
      {id === 'chord' && (
        <g>
          <circle cx="50" cy="50" r="34" fill="#eff6ff" stroke={main} strokeWidth="4" />
          <line x1="22" y1="30" x2="78" y2="30" stroke={red} strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="22" cy="30" r="4" fill={red} />
          <circle cx="78" cy="30" r="4" fill={red} />
        </g>
      )}
      {id === 'arc' && (
        <g>
          <circle cx="50" cy="50" r="34" fill="none" stroke="#93c5fd" strokeWidth="3.5" strokeDasharray="5 4" />
          <path d="M 22 30 A 34 34 0 0 1 82 38" fill="none" stroke={red} strokeWidth="6" strokeLinecap="round" />
          <circle cx="22" cy="30" r="4.5" fill={red} />
          <circle cx="82" cy="38" r="4.5" fill={red} />
        </g>
      )}
      {id === 'sector' && (
        <g>
          <circle cx="50" cy="50" r="34" fill="#eff6ff" stroke={main} strokeWidth="3.5" />
          <path d="M 50 50 L 50 16 A 34 34 0 0 1 84 50 Z" fill="#fca5a5" stroke={red} strokeWidth="3.5" strokeLinejoin="round" />
        </g>
      )}
      {id === 'diagonal' && (
        <g>
          <rect x="20" y="24" width="60" height="52" rx="3" fill="#eff6ff" stroke={main} strokeWidth="4" />
          <line x1="20" y1="76" x2="80" y2="24" stroke={red} strokeWidth="4" strokeDasharray="6 4" strokeLinecap="round" />
          <circle cx="20" cy="76" r="4" fill={red} />
          <circle cx="80" cy="24" r="4" fill={red} />
        </g>
      )}
      {id === 'perimeter' && (
        <g>
          <rect x="18" y="24" width="64" height="52" rx="4" fill="#f8fafc" stroke={red} strokeWidth="6.5" />
          <text x="50" y="55" textAnchor="middle" fontSize="16" fontWeight="900" fill={red}>P</text>
        </g>
      )}
      {id === 'area' && (
        <g>
          <rect x="18" y="24" width="64" height="52" rx="4" fill="#6ee7b7" stroke={green} strokeWidth="4" />
          <line x1="39" y1="24" x2="39" y2="76" stroke={green} strokeWidth="1.5" opacity="0.55" />
          <line x1="61" y1="24" x2="61" y2="76" stroke={green} strokeWidth="1.5" opacity="0.55" />
          <line x1="18" y1="41" x2="82" y2="41" stroke={green} strokeWidth="1.5" opacity="0.55" />
          <line x1="18" y1="58" x2="82" y2="58" stroke={green} strokeWidth="1.5" opacity="0.55" />
          <text x="50" y="56" textAnchor="middle" fontSize="18" fontWeight="900" fill="#064e3b">S</text>
        </g>
      )}
      {id === 'altitude' && (
        <g>
          <polygon points="50,18 84,80 16,80" fill="#eff6ff" stroke={main} strokeWidth="4" strokeLinejoin="round" />
          <line x1="50" y1="18" x2="50" y2="80" stroke={red} strokeWidth="3.5" strokeDasharray="5 3" />
          <path d="M 50 68 H 62 V 80" fill="none" stroke={red} strokeWidth="2.5" />
          <text x="38" y="58" fontSize="12" fontWeight="900" fill={red}>h</text>
        </g>
      )}
      {id === 'median' && (
        <g>
          <polygon points="50,18 84,80 16,80" fill="#eff6ff" stroke={main} strokeWidth="4" strokeLinejoin="round" />
          <line x1="50" y1="18" x2="50" y2="80" stroke={amber} strokeWidth="4" strokeLinecap="round" />
          <circle cx="50" cy="80" r="4.5" fill={amber} />
          <line x1="33" y1="74" x2="33" y2="86" stroke={red} strokeWidth="3" />
          <line x1="67" y1="74" x2="67" y2="86" stroke={red} strokeWidth="3" />
        </g>
      )}
      {id === 'symmetry' && (
        <g>
          <polygon points="50,16 80,50 50,84 20,50" fill="#eff6ff" stroke={main} strokeWidth="4" strokeLinejoin="round" />
          <line x1="50" y1="8" x2="50" y2="92" stroke={red} strokeWidth="3.5" strokeDasharray="5 4" />
        </g>
      )}
      {id === 'center' && (
        <g>
          <circle cx="50" cy="50" r="34" fill="#eff6ff" stroke={main} strokeWidth="4" />
          <circle cx="50" cy="50" r="7" fill={red} />
          <text x="50" y="36" textAnchor="middle" fontSize="13" fontWeight="900" fill={red}>O</text>
        </g>
      )}
    </svg>
  );
};

export const FractionDiagram: React.FC<{ num: number; den: number }> = ({ num, den }) => {
  const cx = 50;
  const cy = 50;
  const r = 38;
  const slices = [];

  for (let i = 0; i < den; i++) {
    const startAngle = (i * 2 * Math.PI) / den - Math.PI / 2;
    const endAngle = ((i + 1) * 2 * Math.PI) / den - Math.PI / 2;
    const x1 = cx + r * Math.cos(startAngle);
    const y1 = cy + r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(endAngle);
    const y2 = cy + r * Math.sin(endAngle);
    const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;
    const filled = i < num;

    slices.push(
      <path
        key={i}
        d={`M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`}
        fill={filled ? '#2563eb' : '#f1f5f9'}
        stroke="#0f172a"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    );
  }

  return (
    <svg viewBox="0 0 100 100" className="w-full h-full p-1" aria-hidden="true">
      {slices}
    </svg>
  );
};

export const ClockDiagram: React.FC<{ hour: number; minute: number }> = ({ hour, minute }) => {
  const minuteAngle = (minute * 6 - 90) * (Math.PI / 180);
  const hourAngle = (((hour % 12) + minute / 60) * 30 - 90) * (Math.PI / 180);
  const mx = 50 + 29 * Math.cos(minuteAngle);
  const my = 50 + 29 * Math.sin(minuteAngle);
  const hx = 50 + 19 * Math.cos(hourAngle);
  const hy = 50 + 19 * Math.sin(hourAngle);

  return (
    <svg viewBox="0 0 100 100" className="w-full h-full p-1" aria-hidden="true">
      <circle cx="50" cy="50" r="40" fill="#ffffff" stroke="#1e3a8a" strokeWidth="4.5" />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i * 30 - 90) * (Math.PI / 180);
        const isMajor = i % 3 === 0;
        const r1 = isMajor ? 30 : 33;
        const r2 = 36;
        return (
          <line
            key={i}
            x1={50 + r1 * Math.cos(a)}
            y1={50 + r1 * Math.sin(a)}
            x2={50 + r2 * Math.cos(a)}
            y2={50 + r2 * Math.sin(a)}
            stroke={isMajor ? '#0f172a' : '#64748b'}
            strokeWidth={isMajor ? '3' : '1.6'}
            strokeLinecap="round"
          />
        );
      })}
      <line x1="50" y1="50" x2={hx} y2={hy} stroke="#0f172a" strokeWidth="4.8" strokeLinecap="round" />
      <line x1="50" y1="50" x2={mx} y2={my} stroke="#dc2626" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="50" cy="50" r="4" fill="#1e3a8a" />
    </svg>
  );
};
