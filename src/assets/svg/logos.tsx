/**
 * The two couples' logos, drawn for this invitation. Both share one frame (a wreath, a small
 * crown of dots, a serif initial woven with a script one); the ornament tells them apart:
 *
 *   Mayur & Pooja     two peacock feathers (mayur: peacock) rising from a lotus (pooja)
 *   Pritesh & Kavita  a marigold vine, closed by two mango paisleys that make a heart (prit: love)
 *
 * The letters are outlines (Playfair Display and Great Vibes, both SIL OFL), so no font has to
 * load for them. Colours are for dark grounds. Decorative: the names stand beside them as text.
 */
import { useId, type CSSProperties, type ReactNode } from 'react';

const GOLD = '#e9c264';
const LEAF = '#2f8f6c';
const LEAF_GOLD = '#d9a93f';
const MARIGOLD = '#f5a623';

/* ------------------------------------------------------------------ */
/*  Letters: outlines centred on 0,0                                   */
/* ------------------------------------------------------------------ */

const SERIF_M =
  'M42.1 -37V-34.9Q38.6 -34.8 36.8 -34.1Q35.1 -33.5 34.5 -31.6Q33.9 -29.8 33.9 -26V25.6Q33.9 29.3 34.5 31.2Q35.1 33.1 36.8 33.7Q38.6 34.3 42.1 34.5V36.6Q39.5 36.4 35.7 36.3Q31.9 36.3 27.9 36.3Q23.5 36.3 19.7 36.3Q15.8 36.4 13.6 36.6V34.5Q17.1 34.3 18.9 33.7Q20.7 33.1 21.4 31.2Q22 29.3 22 25.6V-31.3L22.5 -31.1L-3.1 37H-4.7L-31.5 -30.3V22.9Q-31.5 27.2 -30.9 29.7Q-30.3 32.1 -28.2 33.2Q-26.1 34.2 -21.9 34.5V36.6Q-23.9 36.4 -26.9 36.3Q-30 36.3 -32.7 36.3Q-35.3 36.3 -37.9 36.3Q-40.5 36.4 -42.1 36.6V34.5Q-38.7 34.2 -36.9 33.2Q-35.2 32.2 -34.6 29.8Q-33.9 27.4 -33.9 23.3V-26Q-33.9 -29.8 -34.6 -31.6Q-35.2 -33.5 -36.9 -34.1Q-38.7 -34.8 -42.1 -34.9V-37Q-40.5 -36.9 -37.9 -36.8Q-35.3 -36.7 -32.7 -36.7Q-29.7 -36.7 -26.6 -36.8Q-23.5 -36.9 -21.4 -37L1.6 22L-0.4 23.4L22.2 -36.7Q23.5 -36.7 25 -36.7Q26.5 -36.7 27.9 -36.7Q31.9 -36.7 35.7 -36.8Q39.5 -36.9 42.1 -37Z';
const SERIF_P =
  'M-28.1 -37Q-25.7 -36.9 -21.9 -36.8Q-18.1 -36.7 -14.3 -36.7Q-9.3 -36.7 -4.8 -36.8Q-0.2 -36.9 1.7 -36.9Q14.9 -36.9 21.5 -31.1Q28.1 -25.4 28.1 -16.3Q28.1 -12.5 26.8 -8.4Q25.5 -4.3 22.3 -0.8Q19 2.7 13.5 4.9Q7.9 7.1 -0.6 7.1H-10.9V5H-1.7Q5.3 5 9 2.2Q12.8 -0.6 14.1 -5.2Q15.4 -9.8 15.4 -15.2Q15.4 -25.1 11.8 -30Q8.3 -34.9 -0.5 -34.9Q-5 -34.9 -6.4 -33.1Q-7.8 -31.4 -7.8 -25.9V25.7Q-7.8 29.6 -7 31.5Q-6.2 33.4 -3.9 34.1Q-1.6 34.7 2.9 34.8V37Q0.1 36.8 -4.4 36.7Q-8.9 36.7 -13.7 36.7Q-17.9 36.7 -21.7 36.7Q-25.5 36.8 -28.1 37V34.9Q-24.6 34.7 -22.8 34.1Q-21 33.4 -20.4 31.6Q-19.9 29.7 -19.9 25.9V-25.9Q-19.9 -29.8 -20.4 -31.6Q-21 -33.4 -22.8 -34.1Q-24.7 -34.8 -28.1 -34.9Z';
const SCRIPT_P =
  'M-41.6 46Q-44 46 -46.2 45.7Q-53 44.8 -56.2 41.7Q-59.4 38.6 -59.4 34.9Q-59.4 30.9 -55.8 27.7Q-52.1 24.4 -45.6 24.4Q-43.5 24.4 -41.2 24.8Q-38.9 25.2 -36.3 26Q-35 26.5 -35 27.2Q-35 27.7 -35.6 27.7Q-36.3 27.7 -36.7 27.4Q-38.5 26.8 -40 26.5Q-41.6 26.3 -43 26.3Q-47.6 26.3 -50 28.9Q-52.5 31.5 -52.5 34.7Q-52.5 37.7 -50 40.2Q-47.5 42.7 -42.1 42.7Q-35.3 42.7 -29.6 39.5Q-23.8 36.4 -18.6 31.3Q-13.1 25.9 -8.6 18.3Q-4 10.7 0.4 2Q4.9 -6.6 10.2 -15.5Q15.5 -24.3 22.4 -32.1Q23.8 -33.6 25.2 -35.3Q26.7 -36.9 28.1 -38.1Q24.4 -38.7 20.5 -38.9Q16.7 -39.2 12.9 -39.2Q7.3 -39.2 2.3 -38.7Q-2.8 -38.2 -7.7 -37.4Q-12.8 -36.4 -19 -34.4Q-25.3 -32.3 -31.2 -29Q-37 -25.7 -41.2 -21.1Q-45.4 -16.4 -46.3 -10.4Q-46.4 -9.9 -46.5 -9.3Q-46.5 -8.7 -46.5 -8.1Q-46.5 -3.2 -43.1 0.1Q-39.7 3.3 -35.2 3.3Q-31.9 3.3 -28.7 1.5Q-25.6 -0.3 -23.1 -3.2Q-20.7 -6.2 -19.5 -9.8Q-19.4 -10.8 -18.6 -10.8Q-18 -10.8 -18 -9.7Q-18.1 -4.9 -20.7 -1.5Q-23.4 2 -27.3 3.8Q-31.3 5.6 -35.4 5.6Q-39.6 5.6 -43.4 3.8Q-47.2 2 -49.6 -1.5Q-51.9 -5 -51.9 -10.2Q-51.9 -16.2 -49 -20.9Q-46 -25.5 -41 -29Q-36.1 -32.5 -30.3 -34.9Q-24.4 -37.4 -18.6 -38.8Q-12.8 -40.3 -8 -41Q-3.2 -41.8 2 -42.2Q7.3 -42.7 12.7 -42.7Q17.3 -42.7 21.9 -42.2Q26.6 -41.8 31 -40.9Q32.8 -42.3 34.8 -43.4Q36.7 -44.5 39.1 -45.4Q40.6 -46 41.4 -46Q42 -46 42 -45.6Q42 -44.8 40.3 -43.7Q39.4 -43.3 38.1 -42.2Q36.8 -41.1 35.3 -39.7Q42.3 -38 47.9 -34.6Q54.1 -30.9 56.7 -26.8Q59.4 -22.7 59.4 -18.4Q59.4 -13.4 56.4 -8.5Q53.3 -3.6 48.5 0.6Q43.6 4.8 37.8 7.9Q32 10.9 26.3 12.3Q20.8 13.8 15.2 14.4Q9.5 15 5.1 15Q4.4 15 3.6 15Q2.8 15 2 14.9Q-1.7 20.1 -5.6 25Q-9.4 29.9 -14.3 34.6Q-20.2 40.2 -27.2 43.1Q-34.2 46 -41.6 46ZM3.5 12.6Q7.6 12.7 12.7 11.9Q17.7 11.2 22.8 9.7Q31.2 7.1 38 2.2Q44.7 -2.6 48.6 -8.6Q52.6 -14.5 52.6 -20.2Q52.6 -23.7 50.9 -26.8Q49.2 -29.9 45.5 -32.4Q43 -34 39.9 -35.2Q36.7 -36.4 33.3 -37.2Q27.8 -29.4 23 -21Q18.2 -12.6 13.5 -4Q8.8 4.5 3.5 12.6Z';
const SCRIPT_K =
  'M32.4 44Q26.5 44 20.9 40.3Q15.4 36.6 11.5 28.1Q9.8 24.2 8.7 20.3Q7.7 16.4 7.2 13.1Q6.7 9.7 6.7 7.5Q6.7 4.7 7.2 4.4Q8.9 4.6 12.6 3.1Q16.4 1.5 21.6 -1.4Q26.8 -4.4 32.9 -8.6Q39 -12.8 45.1 -18.1Q51.2 -23.3 56.9 -29.4Q62.6 -35.5 66.9 -42.2Q67.5 -43.2 67.9 -43.6Q68.2 -44 68.5 -44Q69 -44 69.3 -43.6Q69.6 -43.2 69.6 -42.8Q69.6 -42.1 69.1 -41.2Q65 -34.4 59.4 -27.9Q53.9 -21.4 47.6 -15.8Q41.3 -10.1 35 -5.5Q28.6 -0.9 22.8 2.1Q17.1 5.2 12.7 6.3Q12.4 6.1 12.4 7.1Q12.4 8.6 13 11.7Q13.6 14.9 14.8 18.9Q16.1 23 17.8 27.1Q21.1 34.7 25.4 37.5Q29.8 40.4 34.5 40.4Q37.4 40.4 40.6 39.2Q43.7 38 46.3 35.9Q49 33.8 50.4 31Q50.9 30.2 51.2 30.2Q51.8 30.2 51.8 30.9Q51.8 31.1 51.6 31.4Q51.5 31.7 51.1 32.6Q49.9 35 47.1 37.7Q44.4 40.4 40.6 42.2Q36.8 44 32.4 44ZM-39.5 42.9Q-45.3 42.9 -50.7 41.3Q-56.1 39.8 -60.4 36.7Q-64.6 33.7 -67.1 29.2Q-69.6 24.8 -69.6 19.2Q-69.6 15.2 -68.4 12Q-67.2 8.8 -65.4 6.7Q-63.5 4.6 -61.7 3.5Q-59.9 2.4 -58.7 2.4Q-57.9 2.4 -57.9 2.9Q-57.9 3.3 -58.3 3.6Q-60.2 4.6 -62.3 6.5Q-64.3 8.5 -65.7 11.6Q-67 14.8 -67 19.4Q-67 24.5 -64.9 28.1Q-62.7 31.7 -59.2 34Q-55.7 36.3 -51.6 37.3Q-47.5 38.4 -43.8 38.4Q-35.5 38.4 -28.3 35.2Q-21.1 32 -15.1 26.6Q-9.1 21.2 -4.5 14.6Q0 8 3 1.2Q4.1 -1.3 5.6 -4.7Q7.2 -8.1 8.9 -12Q10.7 -15.9 12.4 -19.7Q14.1 -23.4 15.5 -26.4Q16.9 -29.4 17.8 -31Q12.1 -30.4 5.5 -29.8Q-1.1 -29.2 -7 -27.6Q-13.6 -25.7 -17.8 -22.1Q-22 -18.6 -24 -14.4Q-26 -10.3 -26 -6.6Q-26 -2.2 -23.8 0.6Q-21.6 3.5 -17.4 3.5Q-14.3 3.5 -11.8 1.7Q-9.4 -0.2 -7.9 -3.1Q-6.5 -6 -6.5 -9.3Q-6.5 -10.7 -6.7 -11.6Q-7 -12.5 -7 -13.1Q-7 -13.6 -6.6 -13.6Q-6 -13.6 -5.5 -12.6Q-4.6 -10.7 -4.6 -8.8Q-4.6 -4.8 -6.6 -1.7Q-8.5 1.5 -11.6 3.4Q-14.6 5.3 -18 5.3Q-22 5.3 -24.9 3.3Q-27.8 1.4 -29.5 -1.7Q-31.1 -4.8 -31.1 -8.5Q-31.1 -12.6 -28.8 -16.9Q-26.5 -21.2 -21.4 -24.7Q-16.3 -28.2 -8 -30.1Q-1.1 -31.6 6.1 -32.1Q13.4 -32.6 18.9 -33.1Q21.8 -37.6 23.7 -38.9Q25.6 -40.1 27.1 -40.1Q28.6 -40.1 29.5 -39.3Q30.4 -38.4 30.4 -37.2Q30.4 -35.5 28.1 -33.6Q25.7 -31.7 20.2 -31.1Q17.5 -26.1 15.2 -20Q12.9 -13.8 10.6 -7.1Q8.4 -0.4 5.6 6.2Q1.1 17.2 -5.2 25.5Q-11.5 33.7 -20 38.3Q-28.4 42.9 -39.5 42.9ZM21.8 -33.2Q23.9 -33.4 25.9 -34.5Q27.8 -35.5 27.8 -36.8Q27.8 -37.6 27 -37.6Q26.2 -37.6 24.9 -36.7Q23.5 -35.7 21.8 -33.2Z';

type Letter = { d: string; at: readonly [number, number] };

const BOX = { x: -108, y: -108, width: 216, height: 216 } as const;

/**
 * Two initials woven together: the script letter passes over the serif one, with a hair of space
 * cut around it. Inside the circle `under` ([x, y, r]) it dips behind instead.
 */
function Woven({ uid, serif, script, under }: { uid: string; serif: Letter; script: Letter; under?: readonly [number, number, number] }) {
  const move = ({ at }: Letter) => `translate(${at[0]} ${at[1]})`;
  const cut = { stroke: '#000', strokeWidth: 4.4 };
  return (
    <>
      <defs>
        {under && (
          <clipPath id={`${uid}-under`}>
            <circle cx={under[0]} cy={under[1]} r={under[2]} />
          </clipPath>
        )}
        <mask id={`${uid}-serif`} maskUnits="userSpaceOnUse" {...BOX}>
          <rect {...BOX} fill="#fff" />
          <path d={script.d} transform={move(script)} {...cut} />
          {under && <rect {...BOX} fill="#fff" clipPath={`url(#${uid}-under)`} />}
        </mask>
        {under && (
          <mask id={`${uid}-script`} maskUnits="userSpaceOnUse" {...BOX}>
            <rect {...BOX} fill="#fff" />
            <g clipPath={`url(#${uid}-under)`}>
              <path d={serif.d} transform={move(serif)} {...cut} />
            </g>
          </mask>
        )}
      </defs>
      <g mask={`url(#${uid}-serif)`}>
        <path d={serif.d} transform={move(serif)} fill={`url(#${uid}-foil)`} />
      </g>
      <g mask={under ? `url(#${uid}-script)` : undefined}>
        <path d={script.d} transform={move(script)} fill={`url(#${uid}-pearl)`} />
      </g>
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Wreaths                                                            */
/* ------------------------------------------------------------------ */

const R = 87;
const r1 = (n: number) => Math.round(n * 10) / 10;
const rad = (deg: number) => (deg * Math.PI) / 180;
/** A point on the wreath; 90deg is the bottom, 0 the right. */
const on = (deg: number): [number, number] => [r1(R * Math.cos(rad(deg))), r1(R * Math.sin(rad(deg)))];

/** The stem: an arc of the wreath from the bottom up the right side. */
const stem = (from: number, to: number) => `M${on(from).join(' ')}A${R} ${R} 0 0 0 ${on(to).join(' ')}`;

/** One leaf growing from (x, y) in the direction `deg`. */
function leaf([x, y]: [number, number], deg: number, len: number, w: number): string {
  const c = Math.cos(rad(deg));
  const s = Math.sin(rad(deg));
  const p = (a: number, b: number) => `${r1(x + a * c - b * s)} ${r1(y + a * s + b * c)}`;
  return `M${p(0, 0)}C${p(len * 0.3, -w)} ${p(len * 0.72, -w * 0.72)} ${p(len, 0)}C${p(len * 0.72, w * 0.72)} ${p(len * 0.3, w)} ${p(0, 0)}Z`;
}

/** Pairs of leaves along the stem, smaller towards the tip: one path for the outer side, one for the inner. */
function leaves(from: number, to: number, n: number, len: number, w: number, spread: number): { outer: string; inner: string } {
  let outer = '';
  let inner = '';
  for (let i = 0; i < n; i += 1) {
    const t = i / (n - 1);
    const a = from + (to - from) * t;
    const l = len * (1 - 0.3 * t);
    const lw = w * (1 - 0.2 * t);
    outer += leaf(on(a), a - 90 + spread, l, lw);
    inner += leaf(on(a), a - 90 - spread, l * 0.82, lw * 0.9);
  }
  return { outer, inner };
}

/** Draws the right half and its mirror image. */
function Mirrored({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <g transform="scale(-1 1)">{children}</g>
    </>
  );
}

function Branch({ d, sides }: { d: string; sides: { outer: string; inner: string } }) {
  return (
    <>
      <path d={d} fill="none" stroke={GOLD} strokeWidth={1.8} strokeLinecap="round" />
      <path d={sides.outer} fill={LEAF} />
      <path d={sides.inner} fill={LEAF_GOLD} />
    </>
  );
}

/** A diamond and four dots over the opening of the wreath. */
function Crown() {
  return (
    <g fill="#f0cd72">
      <path d="M0-99L5-91L0-83L-5-91Z" />
      <circle cx={-12} cy={-89.5} r={2.3} />
      <circle cx={12} cy={-89.5} r={2.3} />
      <circle cx={-21} cy={-86.5} r={1.6} />
      <circle cx={21} cy={-86.5} r={1.6} />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/*  Mayur & Pooja: peacock feathers and a lotus                        */
/* ------------------------------------------------------------------ */

const FEATHER_TIP = -46;
const FEATHER = { stem: stem(84, -36), leaves: leaves(72, -28, 12, 19, 3.3, 30) };

/** The eye of a peacock feather. */
function FeatherEye() {
  const [x, y] = on(FEATHER_TIP);
  return (
    <g transform={`translate(${x} ${y}) rotate(${FEATHER_TIP + 4}) scale(1.05)`}>
      <path d="M0 13C-13 8-14-9 0-19C14-9 13 8 0 13Z" fill="#1f7f5f" stroke={GOLD} strokeWidth={1.6} />
      <path d="M0 9.5C-9 6-9.5-5 0-12C9.5-5 9 6 0 9.5Z" fill={MARIGOLD} />
      <path d="M0 7C-6.4 4.4-6.4-3 0-7C6.4-3 6.4 4.4 0 7Z" fill="#0c5f74" />
      <path d="M0 5.4C-3.6 3.6-3.4-.6 0-2.4C3.4-.6 3.6 3.6 0 5.4Z" fill="#23050c" />
    </g>
  );
}

const petal = (l: number, w: number) => `M0 0C${-w} ${r1(-l * 0.35)} ${r1(-w * 0.8)} ${r1(-l * 0.75)} 0 ${-l}C${r1(w * 0.8)} ${r1(-l * 0.75)} ${w} ${r1(-l * 0.35)} 0 0Z`;

/** Petals from the back to the front: turn, outline, colour. */
const LOTUS = [
  [-68, petal(24, 7), '#8f1c38'],
  [68, petal(24, 7), '#8f1c38'],
  [-36, petal(26, 8), '#b82f4c'],
  [36, petal(26, 8), '#b82f4c'],
  [0, petal(28, 8.5), '#de5f74'],
] as const;

function MayurPooja({ uid }: { uid: string }) {
  return (
    <>
      <Mirrored>
        <Branch d={FEATHER.stem} sides={FEATHER.leaves} />
        <FeatherEye />
      </Mirrored>
      <Crown />
      <g transform="translate(0 96)" stroke="#f3dc9b" strokeWidth={1.5} strokeLinejoin="round">
        {LOTUS.map(([turn, d, fill]) => (
          <path key={turn} d={d} fill={fill} transform={`rotate(${turn})`} />
        ))}
      </g>
      <g transform="scale(.9) translate(-7.5 -4)">
        <Woven uid={uid} serif={{ d: SERIF_M, at: [-22, -14] }} script={{ d: SCRIPT_P, at: [20, 16] }} under={[6, -21, 10.5]} />
      </g>
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Pritesh & Kavita: a marigold vine and a heart of two paisleys      */
/* ------------------------------------------------------------------ */

const VINE = { stem: stem(70, -59), leaves: leaves(60, -46, 8, 21, 4.7, 34) };
/** Marigolds on the vine: place on the wreath, size. */
const MARIGOLDS = [
  [45, 5.6],
  [15, 5.2],
  [-15, 4.8],
  [-59, 6.4],
] as const;

function Marigold({ deg, r }: { deg: number; r: number }) {
  const [x, y] = on(deg);
  return (
    <g transform={`translate(${x} ${y})`} fill={MARIGOLD}>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <circle key={a} cx={r1(Math.cos(rad(a)) * r * 0.62)} cy={r1(Math.sin(rad(a)) * r * 0.62)} r={r1(r * 0.42)} />
      ))}
      <circle r={r1(r * 0.46)} fill="#c9501a" />
    </g>
  );
}

function PriteshKavita({ uid }: { uid: string }) {
  return (
    <>
      <Mirrored>
        <Branch d={VINE.stem} sides={VINE.leaves} />
        {MARIGOLDS.map(([deg, r]) => (
          <Marigold key={deg} deg={deg} r={r} />
        ))}
        <g transform="translate(0 80) scale(.74)" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M0-6C2-17 10-25 21-25C34-25 40-14 36-4C32 8 16 14 0 24Z" fill="#a3213c" stroke={GOLD} strokeWidth={1.9} />
          <path d="M6 13C5-2 11-17 21-17C29-17 32-10 29-4C26 1 20 0 20-5" stroke="#f6c65a" strokeWidth={1.7} />
        </g>
      </Mirrored>
      <Crown />
      <g transform="scale(.9) translate(-9 -6)">
        <Woven uid={uid} serif={{ d: SERIF_P, at: [-24, -14] }} script={{ d: SCRIPT_K, at: [10, 12] }} />
      </g>
    </>
  );
}

/* ------------------------------------------------------------------ */

/** By couple id (data/wedding.ts). A couple without a drawing here simply shows no logo. */
const LOGOS: Record<string, (props: { uid: string }) => ReactNode> = {
  'mayur-pooja': MayurPooja,
  'pritesh-kavita': PriteshKavita,
};

/** A couple's logo. Set its width; the height follows. */
export function CoupleLogo({ id, className, style }: { id: string; className?: string; style?: CSSProperties }) {
  const uid = `cl${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const Art = LOGOS[id];
  if (!Art) return null;
  return (
    <svg viewBox="-108 -102 216 206" className={className} style={style} aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-foil`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fdf0c0" />
          <stop offset="0.3" stopColor="#f0cd72" />
          <stop offset="0.62" stopColor="#d9a93f" />
          <stop offset="1" stopColor="#b5832a" />
        </linearGradient>
        <linearGradient id={`${uid}-pearl`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffdf2" />
          <stop offset="0.6" stopColor="#fdeec4" />
          <stop offset="1" stopColor="#f0cd72" />
        </linearGradient>
      </defs>
      <Art uid={uid} />
    </svg>
  );
}
