import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { wedding } from '../../data/wedding';
import { useI18n } from '../../i18n';
import { DevMissing, FadeIn, Hairline, SectionHeading } from './common';

/** On phones, how many couples show before "show all". */
const PREVIEW = 5;

/**
 * "લિ. સ્નેહાધિન" and "લિ. સ્વાગતોત્સુક": the family as the card lists it. Each couple is one
 * entry (he, then she beneath), in two balanced columns from md up, read down then across so the
 * card's order holds. On phones it is one column and the tail folds away. The young welcomers
 * follow as a centred run of names, closed by the card's own line. Hidden while empty.
 */
export function FamilyListSection() {
  const { t, L, num } = useI18n();
  const [all, setAll] = useState(false);
  const { hosts, welcomers, familyClosing } = wedding;
  if (hosts.length === 0 && welcomers.length === 0 && !import.meta.env.DEV) return null;
  const long = hosts.length > PREVIEW;
  const nameClass = 'font-display text-[clamp(1.02rem,3.9vw,1.16rem)] leading-(--lh-display) text-forest text-balance';

  return (
    <section id="family" aria-labelledby="family-title" className="wash-c fade-t fade-b section-pad py-16 sm:py-20 md:py-24">
      <SectionHeading id="family" title={t.familyList.heading} subtitle={t.familyList.subheading} />
      {hosts.length === 0 && welcomers.length === 0 ? (
        <DevMissing what={t.familyList.heading} />
      ) : (
        <FadeIn className="mx-auto max-w-[56rem] text-center">
          <ul id="family-list" className="md:columns-2 md:gap-x-14 md:[column-rule:1px_solid_rgb(199_154_59/0.35)]">
            {hosts.map(([he, she], i) => (
              <li key={`${he.en}-${i}`} className={`break-inside-avoid py-2 ${!all && i >= PREVIEW ? 'hidden md:block' : ''}`}>
                <span className={`block ${nameClass}`}>{L(he)}</span>
                <span className={`block ${nameClass} text-rosewine/90`}>{L(she)}</span>
              </li>
            ))}
          </ul>
          {long && (
            <div className="mt-5 md:hidden">
              <button type="button" aria-expanded={all} aria-controls="family-list" onClick={() => setAll((v) => !v)} className="q-link">
                {all ? t.familyList.showLess : t.familyList.showAll(num(hosts.length * 2))}
                <ChevronDown aria-hidden="true" className={`transition-transform duration-300 ${all ? 'rotate-180' : ''}`} />
              </button>
            </div>
          )}

          {welcomers.length > 0 && (
            <>
              <Hairline diamond className="mx-auto mb-7 mt-10 w-40" />
              <h3 className="font-display text-[clamp(1.3rem,5vw,1.6rem)] leading-(--lh-display) text-rosewine">{t.familyList.welcomers}</h3>
              <ul className="mx-auto mt-3 flex max-w-[46rem] flex-wrap justify-center gap-x-5 gap-y-1">
                {welcomers.map((w, i) => (
                  <li key={`${w.en}-${i}`} className="font-body text-[clamp(0.98rem,3.8vw,1.08rem)] leading-(--lh-body) text-ink/85">
                    {L(w)}
                  </li>
                ))}
              </ul>
              <p className="mt-4 font-display text-[clamp(1.05rem,4.2vw,1.25rem)] leading-(--lh-display) text-forest text-balance">{L(familyClosing)}</p>
            </>
          )}
        </FadeIn>
      )}
    </section>
  );
}
