import { Home, MapPin } from 'lucide-react';
import { Rings } from '../../assets/svg/regal';
import { wedding, type Family } from '../../data/wedding';
import { useI18n } from '../../i18n';
import { Band, Reveal, SectionTitle } from './common';

/** One family on a paper card: which side it is, its name, the parents and where they are from. */
function FamilyCard({ family, label, root = false }: { family: Family; label: string; root?: boolean }) {
  const { t, L } = useI18n();
  return (
    <div className={`family-card ${root ? 'family-card-root' : ''}`}>
      <p className="family-label">{label}</p>
      <h3 className="family-name font-display">{t.families.familyOf(L(family.surname))}</h3>
      <p className="family-parents">
        <span>{L(family.father)}</span>
        <span>{L(family.mother)}</span>
      </p>
      <dl className="family-places">
        <div>
          <dt>
            <MapPin aria-hidden="true" className="size-[1em]" strokeWidth={1.8} />
            {t.families.village}
          </dt>
          <dd>{L(family.village)}</dd>
        </div>
        {family.residence && (
          <div>
            <dt>
              <Home aria-hidden="true" className="size-[1em]" strokeWidth={1.8} />
              {t.families.residence}
            </dt>
            <dd>{L(family.residence)}</dd>
          </div>
        )}
      </dl>
    </div>
  );
}

/**
 * The families as a tree: the inviting family at the root, a branch to each son's wedding, and
 * under each couple the family the bride comes from.
 */
export function FamiliesSection() {
  const { t, L } = useI18n();
  const { couples, hostFamily } = wedding;
  return (
    <Band id="families" tone="wine" from="paper">
      <SectionTitle id="families" tone="wine" title={t.families.heading} subtitle={t.families.subheading} />

      <div className="tree" style={{ ['--branches' as string]: couples.length }}>
        <Reveal className="tree-root">
          <FamilyCard family={hostFamily} label={t.families.groom} root />
        </Reveal>

        <div aria-hidden="true" className="tree-fork">
          <span className="tree-trunk" />
          {couples.length > 1 && <span className="tree-bar" />}
        </div>

        <div className="tree-branches">
          {couples.map((c, i) => (
            <div key={c.id} className="tree-branch">
              <Reveal delay={i * 0.1} className="tree-couple">
                <span className="name-art font-display">{L(c.groom.name)}</span>
                <Rings className="tree-rings" />
                <span className="name-art font-display">{L(c.bride.name)}</span>
              </Reveal>
              <span aria-hidden="true" className="tree-drop" />
              <Reveal delay={0.1 + i * 0.1} className="w-full flex-1">
                <FamilyCard family={c.brideFamily} label={couples.length > 1 ? t.families.brideOf(L(c.bride.name)) : t.families.bride} />
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </Band>
  );
}
