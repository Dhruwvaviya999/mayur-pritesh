import { useState } from 'react';
import { ArrowLeft, Flower2 } from 'lucide-react';
import { Kalash } from '../../assets/svg/ornaments';
import { Jhalar, Mandala, Rule } from '../../assets/svg/regal';
import { wedding } from '../../data/wedding';
import { useI18n } from '../../i18n';
import { useBothDays, withDays } from '../../lib/days';
import { usePageTransition } from '../Curtain';
import { Petals } from '../Petals';
import { Reveal } from './common';

/**
 * The last strip of the card: the verse of welcome, the family's "hearty welcome" in foil, a
 * button that rains marigold petals for the couples, the way back to the cover and the credit.
 */
export function Footer() {
  const { t, L, lines, lang } = useI18n();
  const go = usePageTransition();
  const both = useBothDays();
  const [showers, setShowers] = useState(0);
  const madeBy = L(wedding.madeBy);

  return (
    <footer className="band band-night footer">
      <Jhalar from="paper" />
      <div aria-hidden="true" className="footer-mandala">
        <Mandala className="block size-full" />
      </div>

      <div className="relative mx-auto max-w-[40rem] text-center">
        <Reveal>
          <Kalash className="mx-auto block h-24 w-auto" />
          <div className={`mt-5 space-y-1 text-pretty text-cream/85 ${lang === 'en' ? 'italic' : ''}`}>
            {lines(wedding.farewell.lines).map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <Rule className="mx-auto my-6 w-44 text-gold" />
          <p className={`text-balance font-display ${lang === 'en' ? 'text-[clamp(1.6rem,6.4vw,2.3rem)] leading-[1.25]' : 'text-[clamp(1.6rem,6.8vw,2.4rem)] leading-[1.55]'}`}>
            <span className="foil">{L(wedding.farewell.welcome)}</span>
          </p>
        </Reveal>

        <Reveal className="mt-8 flex flex-col items-center gap-3">
          <button type="button" className="btn btn-gold" onClick={() => setShowers((n) => n + 1)}>
            <Flower2 aria-hidden="true" className="size-[1.15em]" strokeWidth={1.8} />
            {t.footer.shower}
          </button>
          <button type="button" className="btn btn-line !min-h-11 !text-[0.95em]" onClick={() => go(withDays('/', both))}>
            <ArrowLeft aria-hidden="true" className="size-[1.1em]" strokeWidth={1.8} />
            {t.footer.backToCard}
          </button>
        </Reveal>

        {madeBy && <p className="mt-8 px-6 text-[0.8em] leading-(--lh-body) text-cream/60">{t.footer.madeBy(madeBy)}</p>}
      </div>

      {showers > 0 && <Petals key={showers} count={34} duration={3000} />}
    </footer>
  );
}
