import { useEffect, useMemo, useState } from 'react';

const COLORS = ['#F5A623', '#F7B32B', '#E4701E', '#F5A623', '#FFC94D', '#B3202C'];

/** Seeded random, so the shower looks the same each time and renders without layout thrash. */
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/** A single, gentle shower of marigold petals. Unmounts itself when done. */
export function Petals({ count = 30, duration = 2600 }: { count?: number; duration?: number }) {
  const [done, setDone] = useState(false);
  const petals = useMemo(() => {
    const r = rng(7);
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: r() * 100,
      size: 9 + r() * 10,
      delay: r() * 700,
      dur: duration * (0.7 + r() * 0.4),
      drift: (r() - 0.5) * 140,
      spin: (r() > 0.5 ? 1 : -1) * (260 + r() * 420),
      color: COLORS[i % COLORS.length],
      round: r() > 0.55,
    }));
  }, [count, duration]);

  useEffect(() => {
    const id = window.setTimeout(() => setDone(true), duration + 900);
    return () => window.clearTimeout(id);
  }, [duration]);

  if (done) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[55] overflow-hidden">
      {petals.map((p) => (
        <span
          key={p.id}
          className="absolute top-0 block"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * (p.round ? 0.9 : 1.35),
            background: `radial-gradient(circle at 35% 30%, rgba(255,255,255,.45), transparent 45%), ${p.color}`,
            borderRadius: p.round ? '50% 50% 45% 55%' : '80% 0 80% 0',
            boxShadow: 'inset -1px -2px 2px rgba(120,40,0,.25)',
            animation: `petal-fall ${p.dur}ms cubic-bezier(.3,.1,.5,1) ${p.delay}ms both`,
            ['--drift' as string]: `${p.drift}px`,
            ['--spin' as string]: `${p.spin}deg`,
          }}
        />
      ))}
    </div>
  );
}
