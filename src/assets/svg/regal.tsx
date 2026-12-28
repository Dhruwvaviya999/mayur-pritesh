/**
 * Line art drawn for this invitation: the mehrab (cusped arch), the mandala, the brass lamp
 * that opens the card, the scalloped valance between bands, and a few small rules and stars.
 * All are decorative (aria-hidden). Lines inherit `currentColor`.
 */
import { useId, type CSSProperties, type ReactNode } from 'react';

interface ArtProps {
  className?: string;
  style?: CSSProperties;
}

/** Unique, CSS-safe id for gradients and patterns (duplicate ids break when one copy is hidden). */
function useUid(prefix: string): string {
  return `${prefix}${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
}

const r2 = (n: number) => Math.round(n * 100) / 100;

/* ------------------------------------------------------------------ */
/*  Mehrab: an arch that fits any height                               */
/* ------------------------------------------------------------------ */

const ARCH_W = 400;
const ARCH_H = 150;
/** Left shoulder of the arch, as a cubic from the springing point to the tip. */
const SHOULDER = { p0: [1, 116], c1: [1, 44], c2: [146, 52], p3: [200, 3] } as const;

function cubicAt(t: number): [number, number] {
  const { p0, c1, c2, p3 } = SHOULDER;
  const u = 1 - t;
  const at = (i: 0 | 1) => u * u * u * p0[i] + 3 * u * u * t * c1[i] + 3 * u * t * t * c2[i] + t * t * t * p3[i];
  return [at(0), at(1)];
}

/** The plain arch: one ogee curve up to the tip and down again. */
const ARCH_SMOOTH = (() => {
  const { p0, c1, c2, p3 } = SHOULDER;
  const mx = (x: number) => ARCH_W - x;
  return (
    `M${p0[0]} ${ARCH_H} V${p0[1]} C${c1[0]} ${c1[1]} ${c2[0]} ${c2[1]} ${p3[0]} ${p3[1]} ` +
    `C${mx(c2[0])} ${c2[1]} ${mx(c1[0])} ${c1[1]} ${mx(p0[0])} ${p0[1]} V${ARCH_H}`
  );
})();

/** The cusped arch: the same curve broken into foils, with an onion tip. */
const ARCH_CUSPED = (() => {
  // Foils sit closer together towards the tip, as they do in carved stone.
  const stops = [0, 0.2, 0.39, 0.56, 0.7, 0.81];
  const pts = stops.map(cubicAt);
  const mx = (x: number) => ARCH_W - x;
  const arc = (from: [number, number], to: [number, number]) => {
    const chord = Math.hypot(to[0] - from[0], to[1] - from[1]);
    const r = r2(chord * 0.72);
    return `A${r} ${r} 0 0 1 ${r2(to[0])} ${r2(to[1])}`;
  };
  const first = pts[0] as [number, number];
  const last = pts[pts.length - 1] as [number, number];
  let d = `M${first[0]} ${ARCH_H} V${r2(first[1])} `;
  for (let i = 1; i < pts.length; i += 1) d += `${arc(pts[i - 1] as [number, number], pts[i] as [number, number])} `;
  // the tip: two small ogees meeting in a point
  const [lx, ly] = last;
  d += `C${r2(lx + 4)} ${r2(ly - 20)} ${r2(200 - 10)} ${r2(ly - 12)} 200 4 `;
  d += `C${r2(200 + 10)} ${r2(ly - 12)} ${r2(mx(lx) - 4)} ${r2(ly - 20)} ${r2(mx(lx))} ${r2(ly)} `;
  for (let i = pts.length - 1; i > 0; i -= 1) {
    const from = pts[i] as [number, number];
    const to = pts[i - 1] as [number, number];
    d += `${arc([mx(from[0]), from[1]], [mx(to[0]), to[1]])} `;
  }
  d += `V${ARCH_H}`;
  return d;
})();

/**
 * An arch outline that fills its (positioned) parent: an SVG head of fixed proportion and
 * straight legs that stretch to any height. `fill` paints the inside. Nest two (the second
 * inset a little, `cusped`) for the double line of a carved doorway.
 */
export function ArchFrame({
  cusped = false,
  fill = 'none',
  className = '',
  style,
}: ArtProps & { cusped?: boolean; fill?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 flex flex-col ${className}`} style={style}>
      <svg viewBox={`0 0 ${ARCH_W} ${ARCH_H}`} className="block w-full flex-none overflow-visible" style={{ aspectRatio: `${ARCH_W} / ${ARCH_H}` }}>
        <path d={cusped ? ARCH_CUSPED : ARCH_SMOOTH} fill={fill} stroke="currentColor" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="-mt-px flex-1 border-x-[1.5px] border-b-[1.5px] border-current" style={{ background: fill === 'none' ? undefined : fill }} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Mandala                                                            */
/* ------------------------------------------------------------------ */

function petalRing(n: number, inner: number, outer: number, width: number): string {
  let d = '';
  for (let i = 0; i < n; i += 1) {
    const a = (i * 2 * Math.PI) / n;
    const cos = Math.cos(a);
    const sin = Math.sin(a);
    // a petal along the ray at angle `a`, from `inner` to `outer`
    const pt = (radial: number, across: number) => `${r2(radial * cos - across * sin)} ${r2(radial * sin + across * cos)}`;
    const mid = inner + (outer - inner) * 0.45;
    d += `M${pt(inner, 0)} C${pt(mid - 4, width)} ${pt(mid + 6, width * 0.8)} ${pt(outer, 0)} C${pt(mid + 6, -width * 0.8)} ${pt(mid - 4, -width)} ${pt(inner, 0)}Z `;
  }
  return d;
}

const MANDALA_RINGS = [petalRing(28, 72, 93, 5.6), petalRing(18, 46, 69, 7.4), petalRing(12, 23, 43, 6.6), petalRing(8, 7, 20, 4.6)];

/** A fine-line mandala. Give it a colour (`text-gold/20`) and a size; it is square. */
export function Mandala({ className, style }: ArtProps) {
  return (
    <svg viewBox="-100 -100 200 200" className={className} style={style} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={0.55}>
      <circle r="98.5" />
      <circle r="95.5" strokeDasharray="0.6 3.2" strokeLinecap="round" strokeWidth={1.1} />
      {MANDALA_RINGS.map((d) => (
        <path key={d.length} d={d} />
      ))}
      <circle r="70.5" />
      <circle r="44.5" />
      <circle r="21.5" strokeDasharray="0.6 2.6" strokeLinecap="round" strokeWidth={1} />
      <circle r="4" fill="currentColor" stroke="none" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Deepak: the brass lamp the guest lights                            */
/* ------------------------------------------------------------------ */

/**
 * A brass lamp on a small stand. The flame is its own group (`.deepak-flame`), so the page can
 * keep it dark and light it on a tap (see landing.css); `lit` shows it at once.
 */
export function Deepak({ className, style, lit = false }: ArtProps & { lit?: boolean }) {
  const brass = useUid('db');
  const dark = useUid('dd');
  const flame = useUid('df');
  return (
    <svg viewBox="0 0 200 190" className={className} style={style} aria-hidden="true" data-lit={lit || undefined}>
      <defs>
        <linearGradient id={brass} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8a5c14" />
          <stop offset="0.22" stopColor="#e9c264" />
          <stop offset="0.45" stopColor="#fdf0bd" />
          <stop offset="0.68" stopColor="#d9a93f" />
          <stop offset="1" stopColor="#7a4f10" />
        </linearGradient>
        <linearGradient id={dark} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5a3a0a" />
          <stop offset="1" stopColor="#2a1a04" />
        </linearGradient>
        <radialGradient id={flame} cx="0.5" cy="0.78" r="0.75">
          <stop offset="0" stopColor="#fffdf0" />
          <stop offset="0.3" stopColor="#ffe27a" />
          <stop offset="0.7" stopColor="#f5a623" />
          <stop offset="1" stopColor="#d9480f" />
        </radialGradient>
      </defs>

      {/* flame */}
      <g className="deepak-flame">
        <g className="deepak-flicker">
          <path d="M100 8 C118 36 126 58 100 86 C74 58 82 36 100 8Z" fill={`url(#${flame})`} />
          <path d="M100 44 C107 55 108 67 100 80 C92 67 93 55 100 44Z" fill="#fffdf0" opacity={0.9} />
        </g>
      </g>

      {/* wick */}
      <path d="M100 92 V80" stroke="#2a1205" strokeWidth={3} strokeLinecap="round" />

      {/* bowl */}
      <path d="M24 96 C30 146 170 146 176 96Z" fill={`url(#${brass})`} />
      <ellipse cx="100" cy="96" rx="76" ry="12" fill="#fbe9ae" />
      <ellipse cx="100" cy="96.5" rx="66" ry="8.4" fill={`url(#${dark})`} />
      <ellipse cx="100" cy="98" rx="46" ry="4.6" fill="#c98b2a" opacity={0.55} />
      {/* beading and petals on the bowl */}
      <g fill="#7a4f10" opacity={0.7}>
        {[40, 55, 70, 85, 100, 115, 130, 145, 160].map((x, i) => (
          <circle key={x} cx={x} cy={110 + Math.round(8 - Math.abs(i - 4) * 2.2)} r="2.1" />
        ))}
      </g>
      <path d="M52 124 Q64 132 76 126 Q88 135 100 128 Q112 135 124 126 Q136 132 148 124" fill="none" stroke="#7a4f10" strokeWidth={1.4} strokeLinecap="round" opacity={0.65} />

      {/* stem and foot */}
      <path d="M84 132 C88 146 80 156 64 164 H136 C120 156 112 146 116 132Z" fill={`url(#${brass})`} />
      <ellipse cx="100" cy="146" rx="15" ry="3.4" fill="#7a4f10" opacity={0.45} />
      <path d="M52 164 H148 C156 164 160 170 160 176 H40 C40 170 44 164 52 164Z" fill={`url(#${brass})`} />
      <rect x="34" y="176" width="132" height="8" rx="4" fill={`url(#${brass})`} />
      <rect x="34" y="181" width="132" height="3" rx="1.5" fill="#5a3a0a" opacity={0.5} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Jhalar: the scalloped valance between two bands                    */
/* ------------------------------------------------------------------ */

const JHALAR_FILL = { wine: '#4a0d1a', night: '#23050c', paper: '#fbf1dc' } as const;

/**
 * Hangs from the top edge of a band, in the colour of the band above it, with a gold line
 * along the scallops and a bead at each point. Place it first inside a `band`.
 */
export function Jhalar({ from, className = '' }: { from: keyof typeof JHALAR_FILL; className?: string }) {
  const id = useUid('jh');
  const fill = JHALAR_FILL[from];
  const line = from === 'paper' ? '#b5832a' : '#d9a93f';
  return (
    <svg aria-hidden="true" className={`pointer-events-none absolute inset-x-0 -top-px z-[1] block h-[26px] w-full ${className}`}>
      <defs>
        <pattern id={id} width="40" height="26" patternUnits="userSpaceOnUse" x="50%">
          <path d="M0 0 H40 V3 A20 17 0 0 1 0 3Z" fill={fill} />
          <path d="M0 3 A20 17 0 0 0 40 3" fill="none" stroke={line} strokeWidth="1.2" />
          <circle cx="20" cy="23" r="1.9" fill={line} />
          <circle cx="0" cy="5" r="1.3" fill={line} />
          <circle cx="40" cy="5" r="1.3" fill={line} />
        </pattern>
      </defs>
      <rect width="100%" height="26" fill={`url(#${id})`} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Small pieces                                                       */
/* ------------------------------------------------------------------ */

/** A hairline that fades out at both ends and parts around a diamond, or around `children`. */
export function Rule({ className = '', children }: { className?: string; children?: ReactNode }) {
  return (
    <span aria-hidden={children ? undefined : true} className={`flex items-center justify-center gap-3 ${className}`}>
      <span aria-hidden="true" className="block h-px min-w-6 flex-1 bg-gradient-to-r from-transparent to-current opacity-70" />
      {children ?? <span className="block size-1.5 shrink-0 rotate-45 bg-current" />}
      <span aria-hidden="true" className="block h-px min-w-6 flex-1 bg-gradient-to-l from-transparent to-current opacity-70" />
    </span>
  );
}

/** A four-point star, for the dust of light around the lamp. */
export function Star({ className, style }: ArtProps) {
  return (
    <svg viewBox="0 0 20 20" className={className} style={style} aria-hidden="true" fill="currentColor">
      <path d="M10 0 C10.6 6.4 13.6 9.4 20 10 C13.6 10.6 10.6 13.6 10 20 C9.4 13.6 6.4 10.6 0 10 C6.4 9.4 9.4 6.4 10 0Z" />
    </svg>
  );
}

/** The knot between a groom's and a bride's name: two interlocked rings. */
export function Rings({ className, style }: ArtProps) {
  return (
    <svg viewBox="0 0 44 26" className={className} style={style} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={1.6}>
      <circle cx="15" cy="13" r="9.5" />
      <circle cx="29" cy="13" r="9.5" />
      <path d="M12 2.4 15 0 18 2.4" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.3} />
    </svg>
  );
}
