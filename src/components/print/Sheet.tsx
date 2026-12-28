import type { ReactNode } from 'react';
import { EventGlyph } from '../../assets/svg/eventIcons';
import { Toran } from '../../assets/svg/ornaments';
import type { EventIcon } from '../../data/wedding';

export type SheetTone = 'wine' | 'paper';

/**
 * One square page of the print document: a wine page (the cover) or a paper page (everything
 * that is read), a fine double frame, optional artwork and the centred content.
 * Keeps the `print-page` class so the page-capture scripts can find each page.
 */
export function Sheet({
  label,
  tone = 'paper',
  art,
  children,
  className = '',
}: {
  label: string;
  tone?: SheetTone;
  art?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`print-page pp-page pp-${tone}`} aria-label={label}>
      <div className="pp-frame" aria-hidden="true" />
      {art && (
        <div className="pointer-events-none absolute inset-0 z-2" aria-hidden="true">
          {art}
        </div>
      )}
      <div className={`pp-content absolute inset-[7cqi] z-3 flex flex-col items-center text-center ${className}`}>{children}</div>
    </section>
  );
}

/**
 * The toran, scaled to the width of whatever holds it (the site's toran is drawn in pixels;
 * here it sits in a viewBox so it grows with the page). `tiles` is how many repeats fit across.
 */
export function ToranStrip({ tiles = 12, className = '' }: { tiles?: number; className?: string }) {
  return (
    <svg viewBox={`0 0 ${tiles * 64} 64`} className={`block h-auto w-full ${className}`} aria-hidden="true">
      <Toran />
    </svg>
  );
}

/** Thin rule with a diamond in the middle, sized in page units. Takes its colour from the text colour. */
export function Rule({ className = 'w-[30cqi] text-gold-deep' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-[1.1cqi] ${className}`} aria-hidden="true">
      <span className="h-px flex-1 bg-linear-to-r from-transparent to-current" />
      <span className="size-[0.85cqi] rotate-45 bg-current" />
      <span className="h-px flex-1 bg-linear-to-l from-transparent to-current" />
    </div>
  );
}

/** Weekday name of an ISO date in the active language. */
export function weekdayOf(iso: string, weekdays: readonly string[]): string {
  const [y = 0, m = 1, d = 1] = iso.split('-').map(Number);
  return weekdays[new Date(Date.UTC(y, m - 1, d)).getUTCDay()] ?? '';
}

/** A ritual icon on a small disc with a gold ring (used in the day programmes). */
export function Medal({ icon, main = false, className = 'size-[5.6cqi]' }: { icon: EventIcon; main?: boolean; className?: string }) {
  return (
    <span className={`pp-medal ${main ? 'pp-medal-main' : ''} ${className}`}>
      <EventGlyph icon={icon} className="size-[58%]" />
    </span>
  );
}
