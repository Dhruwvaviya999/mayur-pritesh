import type { ReactNode } from 'react';
import { m } from 'motion/react';
import { AbhlaDivider } from '../../assets/svg/ornaments';
import { Jhalar } from '../../assets/svg/regal';
import { useI18n } from '../../i18n';

/*
 * ============================================================================
 *  Layout spec for every section of /details
 * ============================================================================
 *
 *  Band      <Band id tone from> is one full-width section. Tones alternate down the page:
 *            `wine` / `night` (dark: the show pieces) and `paper` (light: things to read).
 *            `from` is the tone of the band above; it hangs a scalloped valance over this one.
 *  Heading   <SectionTitle id title subtitle? tone /> is the first thing in a band (the hero
 *            excepted). It renders the h2 with id `${id}-title`, which labels the band.
 *  Columns   TEXT_COL (max 40rem) for prose and lists; WIDE_COL (max 64rem) for grids and cards.
 *  Colour    on wine:  cream text · gold foil headings · marigold accents
 *            on paper: ink text · maroon headings · kumkum accents · gold-deep labels
 *  Type      Gujarati / Hindi: never letter-spaced or uppercase. Display face for names and
 *            headings only; everything else is the text face.
 *  Motion    <Reveal> for scroll reveals (transform + opacity only; MotionConfig honours reduced motion).
 */

export type Tone = 'wine' | 'night' | 'paper';

/** A text column: max 40rem, centred. */
export const TEXT_COL = 'mx-auto w-full max-w-[40rem]';
/** A wide column: max 64rem, centred. */
export const WIDE_COL = 'mx-auto w-full max-w-[64rem]';

export const isDark = (tone: Tone) => tone !== 'paper';

/** Gentle scroll reveal (falls back to a plain fade with reduced motion). */
export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -50px 0px' }}
      transition={{ duration: 0.7, ease: [0.22, 0.8, 0.24, 1], delay }}
    >
      {children}
    </m.div>
  );
}

/** One full-width section of the page. `labelledBy` defaults to the id of its <SectionTitle>. */
export function Band({
  id,
  tone,
  from,
  labelledBy,
  className = '',
  children,
}: {
  id: string;
  tone: Tone;
  /** Tone of the band above: draws its scalloped edge over the top of this one. */
  from?: Tone;
  labelledBy?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy ?? `${id}-title`} className={`band band-${tone} ${className}`}>
      {from && <Jhalar from={from} />}
      {children}
    </section>
  );
}

/**
 * Section heading: the title in the display face (gold foil on a dark band, maroon on paper),
 * a mirror-work divider under it and an optional subtitle.
 */
export function SectionTitle({
  id,
  title,
  subtitle,
  tone,
  kicker,
  className = '',
}: {
  id: string;
  title: ReactNode;
  subtitle?: ReactNode;
  tone: Tone;
  /** A small line above the title. */
  kicker?: ReactNode;
  className?: string;
}) {
  const { lang } = useI18n();
  const dark = isDark(tone);
  return (
    <Reveal className={`mx-auto mb-9 max-w-[40rem] text-center sm:mb-11 ${className}`}>
      {kicker && <p className={`mb-1 text-[0.98em] font-semibold ${dark ? 'text-marigold' : 'text-kumkum'} ${lang === 'en' ? 'caps-spaced text-[0.78em]' : ''}`}>{kicker}</p>}
      <h2
        id={`${id}-title`}
        className={`text-balance font-display ${
          lang === 'en' ? 'text-[clamp(1.9rem,7.4vw,2.9rem)] leading-[1.2]' : 'text-[clamp(2rem,8.4vw,3.1rem)] leading-[1.45]'
        } ${dark ? '' : 'text-maroon'}`}
      >
        {dark ? <span className="foil">{title}</span> : title}
      </h2>
      <AbhlaDivider tone={dark ? 'dark' : 'light'} className={`mx-auto block h-auto w-[min(15rem,70%)] ${lang === 'en' ? 'mt-3' : 'mt-1'}`} />
      {subtitle && <p className={`mx-auto mt-3 max-w-[32rem] text-pretty ${dark ? 'text-cream/80' : 'text-ink-soft'}`}>{subtitle}</p>}
    </Reveal>
  );
}

/** A dashed note shown only in development when a list from the card is still empty. */
export function DevMissing({ what }: { what: string }) {
  const { t } = useI18n();
  if (!import.meta.env.DEV) return null;
  return <p className="mx-auto max-w-xl rounded-2xl border-2 border-dashed border-gold p-4 text-center text-sm">{t.dev.missingList(what)}</p>;
}
