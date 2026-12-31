import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { useReducedMotion } from 'motion/react';
import { Ganesh, Lantern, Toran } from '../assets/svg/ornaments';
import { Deepak, Mandala, Rings, Star } from '../assets/svg/regal';
import { wedding } from '../data/wedding';
import { useI18n } from '../i18n';
import { useBothDays, withDays } from '../lib/days';
import { readGuest } from '../lib/guest';
import { useMusic } from '../lib/music';
import { prefetchDetails } from '../routes';
import { usePageTransition } from './Curtain';
import { LanguageSwitch } from './LanguageSwitch';
import { Petals } from './Petals';

/**
 * A guest name that already carries an honorific ("શ્રી રમેશભાઈ", "શ્રીમતી …", "Shri Ramesh", "Mrs. Patel"),
 * so the greeting drops its own "શ્રી".
 */
export const HONORIFIC = /^\s*(?:શ્રી|श्री|(?:shri|shree|sri|smt|mr|mrs|ms|dr)(?:\.|\s|$))/i;

/** From the tap until the light spreads over the screen: the flame catches and the courtyard brightens. */
const LIGHT_MS = 700;

const at = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

/** Seeded random, so the dust of light sits in the same places on every visit. */
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const STARS = (() => {
  const r = rng(23);
  return Array.from({ length: 16 }, (_, i) => ({
    id: i,
    left: 4 + r() * 92,
    top: 10 + r() * 62,
    size: 5 + r() * 9,
    dur: 2.4 + r() * 3.2,
    delay: -r() * 5,
  }));
})();

/**
 * Page 1: the courtyard at dusk. The cover of the invitation stands under the toran, half in
 * shadow, with an unlit brass lamp below it. Lighting the lamp (one tap) brightens the whole
 * scene, and its light spreads over the screen into the invitation itself.
 */
export function Landing() {
  const { t, L, lang, date, coupleShort } = useI18n();
  const music = useMusic();
  const go = usePageTransition();
  const reduce = useReducedMotion();
  const guest = useMemo(() => readGuest(), []);
  const details = withDays('/details', useBothDays());
  const [lit, setLit] = useState(false);
  const lampRef = useRef<HTMLButtonElement>(null);
  const timer = useRef(0);

  useEffect(() => {
    document.title = t.meta.title(coupleShort());
  }, [t, coupleShort]);

  // Warm the details page once the landing has settled.
  useEffect(() => {
    const id = window.setTimeout(() => void prefetchDetails(), 1400);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const open = useCallback(() => {
    if (lit) return;
    // The tap is the gesture browsers need before sound can play.
    music.start();
    void prefetchDetails();
    if (reduce) {
      go(details);
      return;
    }
    setLit(true);
    timer.current = window.setTimeout(() => {
      const r = lampRef.current?.getBoundingClientRect();
      // The light opens from the flame, a little above the middle of the lamp.
      go(details, { credit: true, origin: r && r.width ? { x: r.left + r.width / 2, y: r.top + r.height * 0.26 } : undefined });
    }, LIGHT_MS);
  }, [lit, music, go, reduce, details]);

  const invocation = wedding.invocations[0];
  const greet = HONORIFIC.test(guest) ? t.card.dear : t.card.greeting;

  return (
    <main className="landing" data-lit={lit || undefined}>
      {/* ---- the courtyard (decorative) ---- */}
      <div aria-hidden="true" className="land-mandala">
        <Mandala className="block size-full" />
      </div>
      <div aria-hidden="true" className="land-stars">
        {STARS.map((s) => (
          <Star
            key={s.id}
            className="land-star"
            style={{ left: `${s.left}%`, top: `${s.top}%`, width: s.size, height: s.size, animationDuration: `${s.dur}s`, animationDelay: `${s.delay}s` }}
          />
        ))}
      </div>
      <div aria-hidden="true" className="land-toran">
        <Toran className="block" />
      </div>
      <div aria-hidden="true" className="land-lantern land-lantern-l">
        <Lantern className="relative size-full" />
      </div>
      <div aria-hidden="true" className="land-lantern land-lantern-r">
        <Lantern className="relative size-full" style={{ animationDelay: '-1.6s' }} />
      </div>

      <div className="land-body">
        {/* ---- the cover ---- */}
        <div className="land-cover">
          <div aria-hidden="true" className="rise land-ganesh text-gold" style={at(120)}>
            <Ganesh className="block size-full" accent="#f3dc9b" />
          </div>
          {invocation && (
            <p className="rise land-invocation" style={at(200)}>
              {L(invocation)}
            </p>
          )}

          <h1 className="rise land-word font-display" style={at(300)}>
            <span className="foil">{L(wedding.invitation.heading)}</span>
          </h1>

          <div className="rise land-couples font-display" style={at(420)}>
            {wedding.couples.map((c) => (
              <p key={c.id} className="land-couple">
                <span className="name-art">{L(c.groom.name)}</span>
                <Rings className="land-rings" />
                <span className="name-art">{L(c.bride.name)}</span>
              </p>
            ))}
          </div>

          <p className="rise land-date" style={at(540)}>
            <time dateTime={wedding.weddingDate}>{date(wedding.weddingDate, lang === 'en' ? 'long' : 'card')}</time>
          </p>

          {guest && (
            <p className="rise land-guest" style={at(640)}>
              <span className="land-guest-greet">{greet}</span>
              <span className="land-guest-name">{guest}</span>
            </p>
          )}
        </div>

        {/* ---- the lamp ---- */}
        <div className="rise land-lamp" style={at(760)}>
          <span aria-hidden="true" className="land-halo" />
          <button
            ref={lampRef}
            type="button"
            className="lamp-btn"
            onClick={open}
            onPointerEnter={() => void prefetchDetails()}
            onFocus={() => void prefetchDetails()}
            aria-label={`${t.card.open}: ${t.card.openHint}`}
          >
            <span aria-hidden="true" className="lamp-ring" />
            <Deepak lit={lit} className="lamp-svg" />
          </button>
          <p className="land-hint" aria-live="polite">
            <span className="land-hint-main font-display">{lit ? t.card.welcome : t.card.open}</span>
            <span className="land-hint-sub">{t.card.openHint}</span>
          </p>
          <LanguageSwitch className="mt-1" />
        </div>
      </div>

      {/* the dusk: lifts when the lamp is lit */}
      <div aria-hidden="true" className="land-dim" />

      {lit && <Petals count={28} duration={1700} />}
    </main>
  );
}
