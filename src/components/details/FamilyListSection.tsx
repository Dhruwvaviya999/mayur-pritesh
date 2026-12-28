import { Rule } from '../../assets/svg/regal';
import { wedding } from '../../data/wedding';
import { useI18n } from '../../i18n';
import { Band, DevMissing, Reveal, SectionTitle, WIDE_COL } from './common';

/**
 * "લિ. સ્નેહાધિન": the family's couples, he and she together on one tile, in the card's order;
 * then "લિ. સ્વાગતોત્સુક", the young ones who welcome the guests, and the card's closing line.
 */
export function FamilyListSection() {
  const { t, L, num } = useI18n();
  const { hosts, welcomers } = wedding;
  if (hosts.length + welcomers.length === 0 && !import.meta.env.DEV) return null;
  return (
    <Band id="family" tone="paper" from="night">
      <SectionTitle id="family" tone="paper" title={t.familyList.heading} subtitle={t.familyList.subheading} />
      {hosts.length === 0 ? (
        <DevMissing what={t.familyList.heading} />
      ) : (
        <ol className={`${WIDE_COL} pairs`}>
          {hosts.map(([he, she], i) => (
            <li key={`${he.en}-${she.en}`}>
              <Reveal delay={(i % 3) * 0.05} className="pair">
                <span aria-hidden="true" className="pair-num font-display">
                  {num(i + 1)}
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold text-maroon">{L(he)}</span>
                  <span className="block text-ink/85">{L(she)}</span>
                </span>
              </Reveal>
            </li>
          ))}
        </ol>
      )}

      {welcomers.length > 0 && (
        <Reveal className={`${WIDE_COL} mt-12 text-center`}>
          <Rule className="mx-auto mb-2 max-w-md text-gold-deep">
            <h3 className="shrink-0 px-1 font-display text-[clamp(1.4rem,5.8vw,1.9rem)] text-kumkum">{t.familyList.welcomers}</h3>
          </Rule>
          <ul className="mt-5 flex flex-wrap justify-center gap-2">
            {welcomers.map((name) => (
              <li key={name.en} className="name-tag">
                {L(name)}
              </li>
            ))}
          </ul>
        </Reveal>
      )}

      <Reveal className="mt-10 text-center">
        <p className="text-balance font-display text-[clamp(1.25rem,5.2vw,1.7rem)] leading-[1.6] text-maroon">{L(wedding.familyClosing)}</p>
      </Reveal>
    </Band>
  );
}
