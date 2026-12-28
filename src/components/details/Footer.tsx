import { ArrowLeft } from 'lucide-react';
import { GoldRule } from '../../assets/svg/botanicals';
import { wedding } from '../../data/wedding';
import { useI18n } from '../../i18n';
import { CoupleMark } from '../CoupleMark';
import { usePageTransition } from '../Curtain';

/**
 * The end of the card: monogram, the closing line, a quiet "back to the card" link and the
 * fine print. Bottom padding (in .footer-end) keeps the last line clear of the floating menu
 * and music discs.
 */
export function Footer() {
  const { t, L, lines, lang, date, coupleText } = useI18n();
  const go = usePageTransition();

  return (
    <footer className="footer-end fade-t relative overflow-hidden pt-16 text-center sm:pt-20">
      {/* the fold: gold hairline with a diamond */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 flex items-center">
        <span className="h-px flex-1 bg-gradient-to-r from-gold/0 via-gold/60 to-gold/90" />
        <span className="mx-2 size-2 rotate-45 border border-gold bg-ivory" />
        <span className="h-px flex-1 bg-gradient-to-l from-gold/0 via-gold/60 to-gold/90" />
      </div>

      <div aria-hidden="true">
        <CoupleMark className="mx-auto block h-20 w-auto max-w-[80%] sm:h-24" />
      </div>
      {/* the verse and the welcome from the card's last strip */}
      <div className={`mx-auto mt-6 max-w-[40rem] px-6 text-ink/80 ${lang === 'en' ? 'font-latin text-[1.15rem] italic leading-[1.5]' : 'font-body text-[clamp(0.98rem,3.8vw,1.08rem)] leading-[1.9]'}`}>
        {lines(wedding.farewell.lines).map((line) => (
          <p key={line} className="text-balance">
            {line}
          </p>
        ))}
      </div>
      <p className={`mx-auto mt-5 max-w-[36rem] px-6 font-display text-[clamp(1.3rem,4.6vw,1.8rem)] text-rosewine ${lang === 'en' ? 'leading-[1.35]' : 'leading-[1.75]'} text-balance`}>
        {L(wedding.farewell.welcome)}
      </p>

      <GoldRule className="mt-9" />

      <div className="mt-5 px-6">
        <ul className="flex flex-col items-center">
          <li>
            <button type="button" onClick={() => go('/')} className="q-link">
              <ArrowLeft aria-hidden="true" />
              {t.footer.backToCard}
            </button>
          </li>
        </ul>
      </div>

      <p className="mt-8 px-6 font-body text-[0.9rem] leading-(--lh-body) text-ink/55">
        {coupleText()} · {date(wedding.weddingDate, 'short')}
      </p>
      {L(wedding.madeBy) && <p className="mt-2 px-6 font-body text-[0.85rem] leading-(--lh-body) text-gold-deep">{t.footer.madeBy(L(wedding.madeBy))}</p>}
    </footer>
  );
}
