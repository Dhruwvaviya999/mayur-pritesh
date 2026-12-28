import type { CSSProperties } from 'react';
import { MonogramRow } from '../assets/svg/botanicals';
import { wedding } from '../data/wedding';

/** Initials of each couple, groom first: [["M", "P"], ["P", "K"]]. */
const PAIRS = wedding.couples.map((c) => [c.groom.name.en.charAt(0), c.bride.name.en.charAt(0)] as const);

/** How many times wider than tall the mark is (one square monogram per couple, plus the gaps). */
export const MARK_RATIO = (PAIRS.length * 240 + Math.max(0, PAIRS.length - 1) * 16) / 240;

/**
 * The invitation's emblem: every couple's monogram in a row, drawn as one SVG. Set its HEIGHT
 * (e.g. `h-20 w-auto`) and the width follows.
 */
export function CoupleMark({ className, style }: { className?: string; style?: CSSProperties }) {
  return <MonogramRow pairs={PAIRS} className={className} style={{ aspectRatio: String(MARK_RATIO), ...style }} />;
}

/** "Mayur & Pooja" for each couple, in English: for the small letter-spaced captions. */
export const COUPLE_CAPTIONS = wedding.couples.map((c) => ({ id: c.id, groom: c.groom.name.en, bride: c.bride.name.en }));
