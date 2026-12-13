import React from 'react';
import { MEDIA_ASSETS } from '../assets/media';
import { SlideVisualId } from '../types/curriculum';

export const SlideVisual: React.FC<{ visual?: SlideVisualId }> = ({ visual }) => {
  switch (visual) {
    case 'numbers-dots':
      return (
        <div className="w-full max-w-lg rounded-3xl border-2 border-[var(--border)] bg-[var(--surface-alt)] p-3.5 sm:p-4">
          <div className="grid grid-cols-5 gap-2">
            {[
              { n: 1, icon: '🍎', bg: '#FEE2E2', border: '#EF4444' },
              { n: 2, icon: '🍓', bg: '#FCE7F3', border: '#EC4899' },
              { n: 3, icon: '🍊', bg: '#FFEDD5', border: '#F97316' },
              { n: 4, icon: '🍐', bg: '#DCFCE7', border: '#22C55E' },
              { n: 5, icon: '⭐', bg: '#FEF3C7', border: '#F59E0B' },
            ].map((item) => (
              <div
                key={item.n}
                className="flex flex-col items-center justify-between gap-1.5 rounded-2xl border-2 p-2 shadow-sm"
                style={{ backgroundColor: item.bg, borderColor: item.border }}
              >
                <span className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900">
                  {item.n}
                </span>
                <div className="flex flex-wrap items-center justify-center gap-0.5 min-h-[36px] text-sm sm:text-base">
                  {Array.from({ length: item.n }).map((_, i) => (
                    <span key={i}>{item.icon}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'digit-strokes':
      return (
        <svg viewBox="0 0 360 120" className="w-full max-w-[380px] h-auto" aria-hidden="true">
          {/*Ruled notebook grid*/}
          <rect x="6" y="8" width="348" height="104" rx="16" fill="#FFFDF7" stroke="#CBD5E1" strokeWidth="2.5" />
          <line x1="16" y1="36" x2="344" y2="36" stroke="#93C5FD" strokeWidth="1.5" strokeDasharray="5 4" />
          <line x1="16" y1="64" x2="344" y2="64" stroke="#60A5FA" strokeWidth="1.5" />
          <line x1="16" y1="92" x2="344" y2="92" stroke="#93C5FD" strokeWidth="1.5" strokeDasharray="5 4" />

          {/* Digit 1 with 2 stroke arrows */}
          <g transform="translate(22, 18)">
            <path d="M16 32 L30 16 V70" fill="none" stroke="#4F5DFF" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="15" cy="31" r="7" fill="#EF4444" />
            <text x="15" y="34.5" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="900">1</text>
            <circle cx="30" cy="16" r="7" fill="#10B981" />
            <text x="30" y="19.5" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="900">2</text>
          </g>

          {/* Digit 2 with curve + base */}
          <g transform="translate(106, 18)">
            <path d="M12 28 C14 14 42 14 42 29 C42 42 14 58 12 70 H45" fill="none" stroke="#0EA5E9" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="12" cy="28" r="7" fill="#EF4444" />
            <text x="12" y="31.5" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="900">1</text>
            <circle cx="15" cy="70" r="7" fill="#10B981" />
            <text x="15" y="73.5" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="900">2</text>
          </g>

          {/* Digit 3 double semi-ovals */}
          <g transform="translate(194, 18)">
            <path d="M14 22 C28 11 44 19 42 31 C40 40 28 42 23 42 C36 42 45 50 43 60 C41 72 22 75 12 65" fill="none" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" />
            <circle cx="14" cy="22" r="7" fill="#EF4444" />
            <text x="14" y="25.5" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="900">1</text>
            <circle cx="25" cy="42" r="7" fill="#10B981" />
            <text x="25" y="45.5" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="900">2</text>
          </g>

          {/* Digit 5 vertical + hook + cap */}
          <g transform="translate(278, 18)">
            <path d="M22 18 L18 42 C32 39 46 47 44 59 C42 71 22 74 14 66" fill="none" stroke="#8B5CF6" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M22 18 H44" fill="none" stroke="#EC4899" strokeWidth="6" strokeLinecap="round" />
            <circle cx="22" cy="18" r="7" fill="#EF4444" />
            <text x="22" y="21.5" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="900">1</text>
            <circle cx="44" cy="18" r="7" fill="#10B981" />
            <text x="44" y="21.5" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="900">3</text>
          </g>
        </svg>
      );

    case 'addition-blocks':
      return (
        <svg viewBox="0 0 340 120" className="w-full max-w-[360px] h-auto" aria-hidden="true">
          <rect x="6" y="8" width="328" height="104" rx="18" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2.5" />
          {/* Place value blocks: 2 tens + 8 ones + 1 ten + 5 ones */}
          <g transform="translate(18, 18)">
            <rect x="0" y="6" width="12" height="52" rx="3" fill="#4F5DFF" />
            <rect x="16" y="6" width="12" height="52" rx="3" fill="#4F5DFF" />
            {[0, 1, 2, 3].map((r) => (
              <React.Fragment key={r}>
                <rect x="34" y={10 + r * 12} width="9" height="9" rx="2" fill="#93C5FD" />
                <rect x="46" y={10 + r * 12} width="9" height="9" rx="2" fill="#93C5FD" />
              </React.Fragment>
            ))}
            <text x="28" y="78" textAnchor="middle" fill="#1E293B" fontSize="15" fontWeight="800">28</text>
          </g>

          <text x="98" y="54" textAnchor="middle" fill="#F59E0B" fontSize="28" fontWeight="900">+</text>

          <g transform="translate(120, 18)">
            <rect x="0" y="6" width="12" height="52" rx="3" fill="#10B981" />
            {[0, 1, 2, 3, 4].map((r) => (
              <rect key={r} x="18" y={7 + r * 11} width="9" height="9" rx="2" fill="#6EE7B7" />
            ))}
            <text x="16" y="78" textAnchor="middle" fill="#1E293B" fontSize="15" fontWeight="800">15</text>
          </g>

          <text x="172" y="54" textAnchor="middle" fill="#1E293B" fontSize="26" fontWeight="900">=</text>

          <g transform="translate(196, 16)">
            {[0, 1, 2, 3].map((t) => (
              <rect key={t} x={t * 15} y="8" width="12" height="52" rx="3" fill="#F59E0B" />
            ))}
            {[0, 1, 2].map((o) => (
              <rect key={o} x="64" y={20 + o * 13} width="10" height="10" rx="2.5" fill="#FDE68A" stroke="#D97706" strokeWidth="1.5" />
            ))}
            <rect x="86" y="18" width="40" height="36" rx="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.5" />
            <text x="106" y="42" textAnchor="middle" fill="#92400E" fontSize="20" fontWeight="900">43</text>
            <text x="42" y="80" textAnchor="middle" fill="#92400E" fontSize="13" fontWeight="800">4 oʻnlik + 3 birlik</text>
          </g>
        </svg>
      );

    case 'fraction-pizza-visual':
      return (
        <svg viewBox="0 0 260 120" className="w-full max-w-[290px] h-auto" aria-hidden="true">
          {/* Wooden peel */}
          <circle cx="66" cy="60" r="52" fill="#D99B58" stroke="#854D0E" strokeWidth="3" />
          {/* Crust */}
          <circle cx="66" cy="60" r="44" fill="#E6A15C" stroke="#B45309" strokeWidth="2.5" />
          {/* 4 slices, 3 cheesy pepperoni + 1 empty crust */}
          {[0, 1, 2, 3].map((idx) => {
            const a1 = (idx * Math.PI) / 2 - Math.PI / 2;
            const a2 = ((idx + 1) * Math.PI) / 2 - Math.PI / 2;
            const r = 38;
            const x1 = 66 + r * Math.cos(a1);
            const y1 = 60 + r * Math.sin(a1);
            const x2 = 66 + r * Math.cos(a2);
            const y2 = 60 + r * Math.sin(a2);
            const mid = (a1 + a2) / 2;
            const filled = idx < 3;
            return (
              <g key={idx}>
                <path
                  d={`M 66 60 L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} Z`}
                  fill={filled ? '#FDE047' : '#FFF7ED'}
                  stroke="#9A3412"
                  strokeWidth="2"
                />
                {filled && (
                  <>
                    <circle cx={66 + 22 * Math.cos(mid)} cy={60 + 22 * Math.sin(mid)} r="5.5" fill="#DC2626" />
                    <circle cx={66 + 12 * Math.cos(mid + 0.25)} cy={60 + 12 * Math.sin(mid + 0.25)} r="2.2" fill="#16A34A" />
                  </>
                )}
              </g>
            );
          })}
          {/* Fraction badge */}
          <rect x="142" y="22" width="104" height="76" rx="16" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="2.5" />
          <text x="194" y="54" textAnchor="middle" fill="#DC2626" fontSize="26" fontWeight="900">3</text>
          <line x1="170" y1="62" x2="218" y2="62" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
          <text x="194" y="86" textAnchor="middle" fill="#1E293B" fontSize="26" fontWeight="900">4</text>
        </svg>
      );

    case 'algebra-balance':
      return (
        <svg viewBox="0 0 300 110" className="w-full max-w-[320px] h-auto" aria-hidden="true">
          <rect x="135" y="88" width="30" height="12" rx="4" fill="#475569" />
          <line x1="150" y1="30" x2="150" y2="90" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
          <line x1="56" y1="32" x2="244" y2="32" stroke="#0EA5E9" strokeWidth="5" strokeLinecap="round" />
          <circle cx="150" cy="32" r="6" fill="#FFB020" />
          <rect x="34" y="42" width="84" height="34" rx="10" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.5" />
          <text x="76" y="65" textAnchor="middle" fill="#1E3A8A" fontSize="18" fontWeight="900">2x + 4</text>
          <rect x="182" y="42" width="84" height="34" rx="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.5" />
          <text x="224" y="65" textAnchor="middle" fill="#92400E" fontSize="18" fontWeight="900">14</text>
        </svg>
      );

    case 'uzbek-alphabet-strokes':
      return (
        <div className="flex flex-wrap items-center justify-center gap-2 p-2">
          {[
            { ch: 'Ö ö', color: '#4F5DFF', bg: '#E0E7FF', tag: 'yangi' },
            { ch: 'Ğ ğ', color: '#059669', bg: '#D1FAE5', tag: 'yangi' },
            { ch: 'Ş ş', color: '#D97706', bg: '#FEF3C7', tag: 'yangi' },
            { ch: 'Ç ç', color: '#E11D48', bg: '#FFE4E6', tag: 'yangi' },
          ].map((item) => (
            <div
              key={item.ch}
              className="flex flex-col items-center rounded-2xl border-2 px-3.5 py-2 shadow-sm"
              style={{ backgroundColor: item.bg, borderColor: item.color }}
            >
              <span className="font-heading text-xl sm:text-2xl font-extrabold" style={{ color: item.color }}>
                {item.ch}
              </span>
              <span className="text-[10px] font-extrabold uppercase tracking-wider opacity-80" style={{ color: item.color }}>
                ★
              </span>
            </div>
          ))}
        </div>
      );

    case 'vowels-consonants':
      return (
        <div className="flex flex-wrap items-center justify-center gap-2">
          {['A', 'E', 'I', 'O', 'U', 'Ö'].map((v) => (
            <span
              key={v}
              className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--primary)] text-[var(--primary-fg)] font-heading text-xl font-extrabold shadow-sm"
            >
              {v}
            </span>
          ))}
        </div>
      );

    case 'fairy-tale-book':
      return (
        <svg viewBox="0 0 220 96" className="w-full max-w-[240px] h-auto" aria-hidden="true">
          <path d="M20 20 C65 12 95 16 110 28 C125 16 155 12 200 20 V80 C155 72 125 76 110 86 C95 76 65 72 20 80 Z" fill="#FEF3C7" stroke="#D97706" strokeWidth="3" />
          <line x1="110" y1="28" x2="110" y2="85" stroke="#D97706" strokeWidth="3" />
          <circle cx="65" cy="46" r="14" fill="#FDE68A" />
          <text x="65" y="52" textAnchor="middle" fontSize="18">🏰</text>
          <text x="155" y="54" textAnchor="middle" fontSize="22">✨</text>
        </svg>
      );

    case 'computer-setup':
      return (
        <div className="flex flex-wrap items-center justify-center gap-3 text-lg font-bold">
          <span className="rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2">⌨️ Input</span>
          <span aria-hidden="true">→</span>
          <span className="rounded-xl border-2 border-[var(--primary)] bg-[var(--surface)] px-3 py-2 font-extrabold">🧠 CPU</span>
          <span aria-hidden="true">→</span>
          <span className="rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2">🖥️ Output</span>
        </div>
      );

    case 'informatics-binary':
      return (
        <div className="flex flex-wrap items-center justify-center gap-2 font-mono font-extrabold">
          {['01000001', '→', '65', '→', 'A'].map((tok, i) => (
            <span
              key={i}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-sm sm:text-base"
              style={{ color: i === 0 ? '#0284C7' : i === 4 ? '#10B981' : 'var(--text)' }}
            >
              {tok}
            </span>
          ))}
        </div>
      );

    case 'russian-letters':
      return (
        <div className="flex flex-wrap items-center justify-center gap-2">
          {['А', 'Б', 'В', 'Г', 'Д', 'Ё', 'Я'].map((ch) => (
            <span
              key={ch}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[#E11D48]/40 bg-[#FFE4E6] text-[#881337] font-heading text-lg font-extrabold"
            >
              {ch}
            </span>
          ))}
        </div>
      );

    case 'russian-grammar':
      return (
        <div className="flex flex-wrap items-center justify-center gap-2 text-sm sm:text-base font-extrabold">
          <span className="rounded-xl border-2 border-blue-400 bg-blue-50 text-blue-900 px-3 py-2">ОН · стол</span>
          <span className="rounded-xl border-2 border-rose-400 bg-rose-50 text-rose-900 px-3 py-2">ОНА · книга</span>
          <span className="rounded-xl border-2 border-amber-400 bg-amber-50 text-amber-900 px-3 py-2">ОНО · окно</span>
        </div>
      );

    case 'english-letters':
      return (
        <div className="flex flex-wrap items-center justify-center gap-2">
          {['A', 'B', 'C', 'D', 'E', 'Z'].map((ch) => (
            <span
              key={ch}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[#7C3AED]/40 bg-[#EDE9FE] text-[#4C1D95] font-heading text-lg font-extrabold"
            >
              {ch}
            </span>
          ))}
        </div>
      );

    case 'english-grammar':
      return (
        <div className="flex flex-wrap items-center justify-center gap-2 text-sm sm:text-base font-extrabold">
          <span className="rounded-xl border-2 border-violet-400 bg-violet-50 text-violet-900 px-3 py-2">Past · -ed / V2</span>
          <span className="rounded-xl border-2 border-emerald-400 bg-emerald-50 text-emerald-900 px-3 py-2">Present · V1 / -s</span>
          <span className="rounded-xl border-2 border-sky-400 bg-sky-50 text-sky-900 px-3 py-2">Future · will + V1</span>
        </div>
      );

    case 'living-nature':
      return (
        <div className="flex items-center justify-center gap-4 text-3xl sm:text-4xl">
          <span title="Tree">🌳</span>
          <span title="Butterfly">🦋</span>
          <span title="Sun">☀️</span>
          <span title="Water">💧</span>
        </div>
      );

    case 'science-ecosystems':
      return (
        <div className="flex flex-wrap items-center justify-center gap-2.5 text-sm sm:text-base font-bold">
          <span className="rounded-xl bg-amber-100 text-amber-900 px-3 py-1.5">☀️ Quyosh</span>
          <span>→</span>
          <span className="rounded-xl bg-emerald-100 text-emerald-900 px-3 py-1.5">🌿 Oʻsimlik</span>
          <span>→</span>
          <span className="rounded-xl bg-sky-100 text-sky-900 px-3 py-1.5">🐇 Oʻtxoʻr</span>
          <span>→</span>
          <span className="rounded-xl bg-rose-100 text-rose-900 px-3 py-1.5">🦊 Yirtqich</span>
        </div>
      );

    case 'states-of-matter':
      return (
        <div className="grid grid-cols-3 gap-2.5 w-full max-w-[300px] text-center">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] p-2">
            <div className="text-2xl">🧊</div>
            <div className="text-xs font-bold">0 °C</div>
          </div>
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] p-2">
            <div className="text-2xl">💧</div>
            <div className="text-xs font-bold">20 °C</div>
          </div>
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] p-2">
            <div className="text-2xl">💨</div>
            <div className="text-xs font-bold">100 °C</div>
          </div>
        </div>
      );

    case 'chemistry-atoms':
      return (
        <svg viewBox="0 0 260 100" className="w-full max-w-[270px] h-auto" aria-hidden="true">
          <circle cx="130" cy="50" r="14" fill="#EF4444" stroke="#7F1D1D" strokeWidth="2.5" />
          <text x="130" y="55" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900">O</text>
          <line x1="116" y1="44" x2="90" y2="30" stroke="#64748B" strokeWidth="4" />
          <line x1="144" y1="44" x2="170" y2="30" stroke="#64748B" strokeWidth="4" />
          <circle cx="80" cy="24" r="11" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
          <text x="80" y="28" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="900">H</text>
          <circle cx="180" cy="24" r="11" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
          <text x="180" y="28" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="900">H</text>
          <text x="130" y="88" textAnchor="middle" fill="currentColor" fontSize="14" fontWeight="800">H₂O</text>
        </svg>
      );

    case 'motion-track':
      return (
        <svg viewBox="0 0 280 76" className="w-full max-w-[300px] h-auto" aria-hidden="true">
          <line x1="16" y1="54" x2="264" y2="54" stroke="#94A3B8" strokeWidth="4" strokeDasharray="8 6" strokeLinecap="round" />
          <text x="32" y="42" fontSize="24">🐢</text>
          <text x="125" y="42" fontSize="24">🚲</text>
          <text x="222" y="42" fontSize="24">🚀</text>
        </svg>
      );

    case 'physics-circuits':
      return (
        <svg viewBox="0 0 260 100" className="w-full max-w-[270px] h-auto" aria-hidden="true">
          <rect x="44" y="20" width="172" height="60" rx="10" fill="none" stroke="#F59E0B" strokeWidth="4" />
          <rect x="26" y="34" width="36" height="32" rx="6" fill="#1E293B" />
          <text x="44" y="55" textAnchor="middle" fill="#FDE047" fontSize="16" fontWeight="900">+ −</text>
          <circle cx="216" cy="50" r="16" fill="#FEF08A" stroke="#CA8A04" strokeWidth="3" />
          <text x="216" y="56" textAnchor="middle" fontSize="18">💡</text>
          <text x="130" y="16" textAnchor="middle" fill="currentColor" fontSize="12" fontWeight="800">I = U / R</text>
        </svg>
      );

    case 'russian-alphabet-strokes':
      return (
        <svg viewBox="0 0 360 112" className="w-full max-w-[380px] h-auto" aria-hidden="true">
          <rect x="6" y="6" width="348" height="100" rx="16" fill="#FFFDF7" stroke="#CBD5E1" strokeWidth="2.5" />
          <line x1="16" y1="32" x2="344" y2="32" stroke="#93C5FD" strokeWidth="1.4" strokeDasharray="5 4" />
          <line x1="16" y1="58" x2="344" y2="58" stroke="#60A5FA" strokeWidth="1.4" />
          <line x1="16" y1="86" x2="344" y2="86" stroke="#93C5FD" strokeWidth="1.4" strokeDasharray="5 4" />
          {/* Б */}
          <g transform="translate(26, 16)">
            <path d="M18 14 V70 M18 14 H48 M18 42 H40 C52 42 52 70 38 70 H18" fill="none" stroke="#E11D48" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="18" cy="14" r="7" fill="#4F5DFF" />
            <text x="18" y="17.5" textAnchor="middle" fill="#FFF" fontSize="9" fontWeight="900">1</text>
            <circle cx="48" cy="14" r="7" fill="#10B981" />
            <text x="48" y="17.5" textAnchor="middle" fill="#FFF" fontSize="9" fontWeight="900">2</text>
          </g>
          {/* Д */}
          <g transform="translate(114, 16)">
            <path d="M22 14 L14 64 M22 14 H46 L50 64 M8 64 H56 M8 64 V74 M56 64 V74" fill="none" stroke="#4F5DFF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="22" cy="14" r="7" fill="#EF4444" />
            <text x="22" y="17.5" textAnchor="middle" fill="#FFF" fontSize="9" fontWeight="900">1</text>
            <circle cx="8" cy="64" r="7" fill="#F59E0B" />
            <text x="8" y="67.5" textAnchor="middle" fill="#FFF" fontSize="9" fontWeight="900">3</text>
          </g>
          {/* Ж */}
          <g transform="translate(202, 16)">
            <path d="M32 14 V70 M12 16 L30 42 L12 68 M52 16 L34 42 L52 68" fill="none" stroke="#059669" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="32" cy="14" r="7" fill="#4F5DFF" />
            <text x="32" y="17.5" textAnchor="middle" fill="#FFF" fontSize="9" fontWeight="900">1</text>
            <circle cx="12" cy="16" r="7" fill="#EF4444" />
            <text x="12" y="19.5" textAnchor="middle" fill="#FFF" fontSize="9" fontWeight="900">2</text>
          </g>
          {/* Ш */}
          <g transform="translate(284, 16)">
            <path d="M12 14 V68 M32 14 V68 M52 14 V68 M12 68 H52" fill="none" stroke="#7C3AED" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="12" cy="14" r="7" fill="#EF4444" />
            <text x="12" y="17.5" textAnchor="middle" fill="#FFF" fontSize="9" fontWeight="900">1</text>
            <circle cx="52" cy="68" r="7" fill="#10B981" />
            <text x="52" y="71.5" textAnchor="middle" fill="#FFF" fontSize="9" fontWeight="900">4</text>
          </g>
        </svg>
      );

    case 'english-alphabet-strokes':
      return (
        <svg viewBox="0 0 360 112" className="w-full max-w-[380px] h-auto" aria-hidden="true">
          <rect x="6" y="6" width="348" height="100" rx="16" fill="#FFFDF7" stroke="#CBD5E1" strokeWidth="2.5" />
          <line x1="16" y1="32" x2="344" y2="32" stroke="#93C5FD" strokeWidth="1.4" strokeDasharray="5 4" />
          <line x1="16" y1="58" x2="344" y2="58" stroke="#60A5FA" strokeWidth="1.4" />
          <line x1="16" y1="86" x2="344" y2="86" stroke="#93C5FD" strokeWidth="1.4" strokeDasharray="5 4" />
          {/* E */}
          <g transform="translate(26, 16)">
            <path d="M16 14 V70 M16 14 H48 M16 42 H42 M16 70 H48" fill="none" stroke="#7C3AED" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="16" cy="14" r="7" fill="#EF4444" />
            <text x="16" y="17.5" textAnchor="middle" fill="#FFF" fontSize="9" fontWeight="900">1</text>
            <circle cx="42" cy="42" r="7" fill="#10B981" />
            <text x="42" y="45.5" textAnchor="middle" fill="#FFF" fontSize="9" fontWeight="900">3</text>
          </g>
          {/* B */}
          <g transform="translate(110, 16)">
            <path d="M16 14 V70 M16 14 H36 C48 14 48 41 34 41 H16 M16 41 H38 C52 41 52 70 36 70 H16" fill="none" stroke="#2563EB" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="16" cy="14" r="7" fill="#EF4444" />
            <text x="16" y="17.5" textAnchor="middle" fill="#FFF" fontSize="9" fontWeight="900">1</text>
            <circle cx="38" cy="41" r="7" fill="#F59E0B" />
            <text x="38" y="44.5" textAnchor="middle" fill="#FFF" fontSize="9" fontWeight="900">2</text>
          </g>
          {/* R */}
          <g transform="translate(198, 16)">
            <path d="M16 14 V70 M16 14 H36 C50 14 50 43 34 43 H16 M28 43 L48 70" fill="none" stroke="#059669" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="16" cy="14" r="7" fill="#EF4444" />
            <text x="16" y="17.5" textAnchor="middle" fill="#FFF" fontSize="9" fontWeight="900">1</text>
            <circle cx="48" cy="70" r="7" fill="#4F5DFF" />
            <text x="48" y="73.5" textAnchor="middle" fill="#FFF" fontSize="9" fontWeight="900">3</text>
          </g>
          {/* W */}
          <g transform="translate(278, 16)">
            <path d="M8 14 L20 70 L34 28 L48 70 L60 14" fill="none" stroke="#D97706" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="8" cy="14" r="7" fill="#EF4444" />
            <text x="8" y="17.5" textAnchor="middle" fill="#FFF" fontSize="9" fontWeight="900">1</text>
            <circle cx="34" cy="28" r="7" fill="#10B981" />
            <text x="34" y="31.5" textAnchor="middle" fill="#FFF" fontSize="9" fontWeight="900">3</text>
          </g>
        </svg>
      );

    case 'ru-school-world':
      return (
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm font-extrabold">
          <span className="rounded-xl border-2 border-indigo-400 bg-indigo-50 text-indigo-900 px-3 py-2">🎒 Мой портфель</span>
          <span className="rounded-xl border-2 border-rose-400 bg-rose-50 text-rose-900 px-3 py-2">✏️ Моя ручка</span>
          <span className="rounded-xl border-2 border-amber-400 bg-amber-50 text-amber-900 px-3 py-2">🍎 Моё яблоко</span>
        </div>
      );

    case 'ru-health-routine':
      return (
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm font-extrabold">
          <span className="rounded-xl border-2 border-sky-400 bg-sky-50 text-sky-900 px-3 py-2">🧼 Умываться</span>
          <span className="rounded-xl border-2 border-emerald-400 bg-emerald-50 text-emerald-900 px-3 py-2">🥕 Овощи</span>
          <span className="rounded-xl border-2 border-orange-400 bg-orange-50 text-orange-900 px-3 py-2">🧥 Одежда</span>
        </div>
      );

    case 'ru-animals-holidays':
      return (
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm font-extrabold">
          <span className="rounded-xl border-2 border-emerald-400 bg-emerald-50 text-emerald-900 px-3 py-2">🌸 Навруз</span>
          <span className="rounded-xl border-2 border-indigo-400 bg-indigo-50 text-indigo-900 px-3 py-2">🚀 Космос</span>
          <span className="rounded-xl border-2 border-amber-400 bg-amber-50 text-amber-900 px-3 py-2">🐄 🦊 Животные</span>
        </div>
      );

    case 'ru-uzbekistan-tales':
      return (
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm font-extrabold">
          <span className="rounded-xl border-2 border-cyan-400 bg-cyan-50 text-cyan-900 px-3 py-2">🇺🇿 Ташкент · Самарканд</span>
          <span className="rounded-xl border-2 border-amber-400 bg-amber-50 text-amber-900 px-3 py-2">📖 Сказка о дружбе</span>
        </div>
      );

    case 'chem-reactions':
      return (
        <div className="w-full max-w-lg rounded-2xl border-2 border-[var(--border)] overflow-hidden bg-[var(--surface-alt)]">
          <div className="h-36 sm:h-40 w-full overflow-hidden bg-slate-900">
            <img
              src={MEDIA_ASSETS.chemLab}
              alt="Chemical reaction laboratory glassware"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="px-4 py-2.5 flex flex-wrap items-center justify-center gap-2 font-heading text-sm sm:text-base font-extrabold">
            <span className="rounded-xl bg-blue-600 text-white px-2.5 py-1">2H₂ + O₂</span>
            <span>→</span>
            <span className="rounded-xl bg-emerald-600 text-white px-2.5 py-1">2H₂O</span>
            <span className="text-xs font-bold opacity-80">(H: 4 = 4, O: 2 = 2)</span>
          </div>
        </div>
      );

    case 'geometry-shapes-2d-3d':
      return (
        <div className="w-full max-w-lg rounded-2xl border-2 border-[var(--border)] overflow-hidden bg-[var(--surface-alt)]">
          <div className="h-36 sm:h-40 w-full overflow-hidden bg-slate-200">
            <img
              src={MEDIA_ASSETS.geoSolids}
              alt="3D wooden geometric solids"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="px-3 py-2.5 grid grid-cols-4 gap-2 text-center text-xs font-extrabold">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] py-1.5">△ 2D</div>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] py-1.5">□ 2D</div>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] py-1.5">Kub · Shar</div>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] py-1.5">Silindr · Konus</div>
          </div>
        </div>
      );

    case 'geometry-perimeter-area':
      return (
        <div className="w-full max-w-lg rounded-2xl border-2 border-[var(--border)] bg-[var(--surface-alt)] p-3 flex flex-col gap-2">
          <svg viewBox="0 0 380 124" className="w-full h-auto" aria-hidden="true">
            <rect x="10" y="10" width="166" height="104" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
            <rect x="34" y="28" width="84" height="54" fill="#DBEAFE" stroke="#2563EB" strokeWidth="3" />
            <text x="76" y="60" textAnchor="middle" fill="#1E3A8A" fontSize="13" fontWeight="800">S = a · b</text>
            <text x="76" y="98" textAnchor="middle" fill="#2563EB" fontSize="11" fontWeight="800">P = 2(a + b)</text>
            <text x="130" y="59" fill="#475569" fontSize="12" fontWeight="800">b</text>
            <text x="76" y="23" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="800">a</text>

            <rect x="194" y="10" width="176" height="104" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
            <polygon points="220,86 300,86 270,30" fill="#FEF3C7" stroke="#D97706" strokeWidth="3" />
            <line x1="270" y1="30" x2="270" y2="86" stroke="#B45309" strokeWidth="2" strokeDasharray="4 3" />
            <text x="278" y="62" fill="#92400E" fontSize="11" fontWeight="800">h</text>
            <text x="330" y="54" textAnchor="middle" fill="#92400E" fontSize="12" fontWeight="800">S = ½ah</text>
            <text x="330" y="74" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700">180°</text>
          </svg>
        </div>
      );

    case 'astro-solar-system':
      return (
        <div className="w-full max-w-lg rounded-2xl border-2 border-slate-700 overflow-hidden bg-slate-950 text-white">
          <div className="h-40 sm:h-44 w-full overflow-hidden">
            <img
              src={MEDIA_ASSETS.astroSolar}
              alt="Solar system planets in orbit"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="px-3 py-2 text-center text-xs font-extrabold text-amber-200 tracking-wide">
            ☀ Merkuriy · Venera · Yer · Mars · Yupiter · Saturn · Uran · Neptun
          </div>
        </div>
      );

    case 'astro-galaxy':
      return (
        <div className="w-full max-w-lg rounded-2xl border-2 border-slate-700 overflow-hidden bg-slate-950 text-white">
          <div className="h-40 sm:h-44 w-full overflow-hidden">
            <img
              src={MEDIA_ASSETS.astroGalaxy}
              alt="Spiral galaxy deep space astrophotography"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="px-3 py-2 text-center text-xs font-extrabold text-indigo-200 tracking-wide">
            Somon Yoʻli · Andromeda · Spiral &amp; Elliptik galaktikalar
          </div>
        </div>
      );

    case 'astro-comet':
      return (
        <div className="w-full max-w-lg rounded-2xl border-2 border-slate-700 overflow-hidden bg-slate-950 text-white">
          <div className="h-40 sm:h-44 w-full overflow-hidden">
            <img
              src={MEDIA_ASSETS.astroComet}
              alt="Comet with glowing coma and twin tails"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="px-3 py-2 text-center text-xs font-extrabold text-cyan-200 tracking-wide">
            Yadro (muz + chang) · Koma · Quyoshdan qarama-qarshi ion &amp; chang dumi
          </div>
        </div>
      );

    case 'ona-tili-lexics':
      return (
        <div className="w-full max-w-lg rounded-2xl border-2 border-[var(--border)] bg-[var(--surface-alt)] p-3 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-xl border border-indigo-300 bg-indigo-50 text-indigo-950 p-2.5">
            <div className="text-xs font-black uppercase text-indigo-700">Sinonim</div>
            <div className="mt-1 font-heading text-sm font-extrabold">Vatan — Yurt</div>
          </div>
          <div className="rounded-xl border border-rose-300 bg-rose-50 text-rose-950 p-2.5">
            <div className="text-xs font-black uppercase text-rose-700">Antonim</div>
            <div className="mt-1 font-heading text-sm font-extrabold">Issiq — Sovuq</div>
          </div>
          <div className="rounded-xl border border-amber-300 bg-amber-50 text-amber-950 p-2.5">
            <div className="text-xs font-black uppercase text-amber-700">Omonim</div>
            <div className="mt-1 font-heading text-sm font-extrabold">Ot / Yoz</div>
          </div>
        </div>
      );

    case 'ona-tili-syntax':
      return (
        <div className="w-full max-w-lg rounded-2xl border-2 border-[var(--border)] bg-[var(--surface-alt)] p-3.5 flex flex-wrap items-center justify-center gap-3">
          <div className="rounded-xl border-2 border-blue-500 bg-blue-50 text-blue-950 px-3 py-2 text-center">
            <div className="text-[11px] font-black uppercase text-blue-700">Ega (Kim? Nima?)</div>
            <div className="font-heading text-base font-extrabold underline decoration-blue-600">Oʻquvchilar</div>
          </div>
          <span className="text-sm font-extrabold opacity-75">kutubxonada</span>
          <div className="rounded-xl border-2 border-amber-500 bg-amber-50 text-amber-950 px-3 py-2 text-center">
            <div className="text-[11px] font-black uppercase text-amber-700">Kesim (Nima qildi?)</div>
            <div className="font-heading text-base font-extrabold underline decoration-double decoration-amber-600">oʻqishdi</div>
          </div>
        </div>
      );

    default:
      return (
        <div className="flex items-center justify-center gap-3 text-3xl">
          <span>📘</span>
          <span>✏️</span>
          <span>⭐</span>
        </div>
      );
  }
};
