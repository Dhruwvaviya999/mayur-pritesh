import { useEffect, useState } from 'react';
import { wedding } from '../data/wedding';
import { useI18n } from '../i18n';

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}

/**
 * Live countdown to the Hast Melap, on a dark band: four mirror-work discs (a gold ring with a
 * stitched ring inside) holding the days, hours, minutes and seconds. Becomes a welcome on the
 * day and a thank-you afterwards.
 */
export function Countdown({ className = '' }: { className?: string }) {
  const { t, num, lang } = useI18n();
  const target = new Date(wedding.countdownTarget).getTime();
  const ends = new Date(wedding.celebrationEnds).getTime();
  const [now, setNow] = useState(() => Date.now());
  const title = `font-display text-gold-soft ${lang === 'en' ? 'text-[1.5rem] italic leading-[1.3]' : 'text-[clamp(1.35rem,5.6vw,1.8rem)] leading-[1.6]'}`;

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  if (now >= ends) {
    return (
      <div className={`mx-auto max-w-md text-center ${className}`} role="status">
        <p className={title}>{t.hero.thankYouTitle}</p>
        <p className="mt-2 text-cream/80">{t.hero.thankYouText}</p>
      </div>
    );
  }
  if (now >= target) {
    return (
      <p className={`text-center ${title} ${className}`} role="status">
        {t.hero.todayTitle}
      </p>
    );
  }

  const p = parts(target - now);
  const units: [number, string][] = [
    [p.days, t.hero.days],
    [p.hours, t.hero.hours],
    [p.minutes, t.hero.minutes],
    [p.seconds, t.hero.seconds],
  ];
  const label = `${t.hero.countdownTitle}: ${units.map(([v, l]) => `${num(v)} ${l}`).join(', ')}`;

  return (
    <div className={`mx-auto w-full max-w-[27rem] text-center ${className}`}>
      <p className={title}>{t.hero.countdownTitle}</p>
      {/* role=timer is not announced on every tick; the label gives screen readers the whole value. */}
      <div role="timer" aria-label={label} className="mt-4 grid grid-cols-4 gap-2.5 sm:gap-4">
        {units.map(([value, unit]) => (
          <div key={unit} aria-hidden="true" className="dial">
            <span className="dial-num font-display">{num(String(value).padStart(2, '0'))}</span>
            <span className="dial-unit">{unit}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
