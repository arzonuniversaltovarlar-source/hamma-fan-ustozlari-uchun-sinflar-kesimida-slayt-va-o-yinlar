import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { playClick } from '../utils/sound';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export const Breadcrumbs: React.FC<{ items: BreadcrumbItem[] }> = ({ items }) => {
  const { soundEnabled, t } = useApp();

  return (
    <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-sm font-bold">
      <Link
        to="/"
        onClick={() => playClick(soundEnabled)}
        className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 transition-colors hover:underline min-h-[40px]"
        style={{ color: 'var(--text-muted)' }}
      >
        <Home className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{t.nav.home}</span>
      </Link>

      {items.map((item, idx) => (
        <React.Fragment key={`${item.label}-${idx}`}>
          <ChevronRight className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} aria-hidden="true" />
          {item.to ? (
            <Link
              to={item.to}
              onClick={() => playClick(soundEnabled)}
              className="rounded-lg px-2.5 py-1.5 transition-colors hover:underline min-h-[40px] inline-flex items-center"
              style={{ color: 'var(--text-muted)' }}
            >
              {item.label}
            </Link>
          ) : (
            <span
              className="px-2 py-1.5 font-extrabold"
              style={{ color: 'var(--text)' }}
              aria-current="page"
            >
              {item.label}
            </span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};
