import { Diya } from '../../assets/svg/ornaments';
import { wedding } from '../../data/wedding';
import { useI18n } from '../../i18n';
import { Band, DevMissing, Reveal, SectionTitle, TEXT_COL } from './common';

/** "દિવ્ય આશીષ": the elders who are remembered, each name under a lit lamp. */
export function BlessingsSection() {
  const { t, L } = useI18n();
  const names = wedding.blessings;
  if (names.length === 0 && !import.meta.env.DEV) return null;
  return (
    <Band id="blessings" tone="night" from="paper">
      <SectionTitle id="blessings" tone="night" title={t.blessings.heading} subtitle={t.blessings.subheading} />
      {names.length === 0 ? (
        <DevMissing what={t.blessings.heading} />
      ) : (
        <ul className={`${TEXT_COL} blessings`}>
          {names.map((name, i) => (
            <li key={name.en}>
              <Reveal delay={i * 0.12} className="blessing">
                <span aria-hidden="true" className="relative block size-16">
                  <Diya className="relative block size-full" />
                </span>
                <span className="blessing-name">{L(name)}</span>
              </Reveal>
            </li>
          ))}
        </ul>
      )}
    </Band>
  );
}
