import { LotusArt } from '../../assets/svg/botanicals';
import { Diya, Kalash } from '../../assets/svg/ornaments';
import { wedding } from '../../data/wedding';
import { useI18n } from '../../i18n';
import { prettyPhone } from '../../lib/share';
import { Garland } from './Garland';
import { Caps, Rule, Sheet, dateParts } from './Sheet';

export interface QrSet {
  site: string;
  map: string;
}

function QrTile({ svg, caption, small = false }: { svg: string | undefined; caption: string; small?: boolean }) {
  const size = small ? 'h-[11cqi] w-[11cqi]' : 'h-[13.5cqi] w-[13.5cqi]';
  return (
    <figure className={`flex flex-col items-center ${small ? 'w-[16cqi]' : 'w-[19cqi]'}`}>
      <div className={`relative border border-gold/80 bg-[#FFFDF8] ${small ? 'p-[1cqi]' : 'p-[1.3cqi]'}`}>
        <span className="pointer-events-none absolute inset-[0.45cqi] border border-gold/35" aria-hidden="true" />
        {svg ? <div className={`pp-qr relative ${size}`} dangerouslySetInnerHTML={{ __html: svg }} /> : <div className={size} />}
      </div>
      <figcaption className="pp-micro mt-[0.8cqi] font-semibold text-rosewine">{caption}</figcaption>
    </figure>
  );
}

/**
 * Page 5: blessings and the family list when they are filled in; otherwise a kalash with the
 * closing blessing. Then the QR codes (site + hall map) and the contact.
 */
export function ClosingPage({ qr, label = '5' }: { qr: QrSet | null; label?: string }) {
  const { t, L } = useI18n();
  const { blessings, hosts, welcomers, familyClosing, inviter, hostFamily, farewell } = wedding;
  const noLists = blessings.length === 0 && hosts.length === 0 && welcomers.length === 0;
  const contact = (
    <div>
      <p className="pp-micro pp-caps font-semibold text-gold-deep">{t.print.contact}</p>
      <p className="pp-body font-display text-rosewine">{inviter.names[0] && L(inviter.names[0])}</p>
      <p lang="en" className="font-latin text-[2.4cqi] font-semibold leading-[1.4] tracking-[0.08em] text-forest">
        {inviter.phones.map(prettyPhone).join('   ·   ')}
      </p>
    </div>
  );

  return (
    <Sheet
      label={label}
      wash="d"
      className="justify-center"
      art={
        noLists && (
          <>
            <Garland
              w={22}
              sw={12}
              side="right"
              className="right-[2.5cqi] top-0"
              strands={[
                { x: 4, beads: 20 },
                { x: 27, beads: 14 },
                { x: 50, beads: 9, bell: false },
              ]}
            />
            <LotusArt className="absolute -bottom-[1cqi] -left-[3cqi] w-[25cqi] -scale-x-100" />
          </>
        )
      }
    >
      {blessings.length > 0 && (
        <section>
          <Diya still className="mx-auto h-[4.6cqi] w-[4.6cqi]" />
          <h2 className="pp-body font-display text-rosewine">{t.blessings.heading}</h2>
          <ul className="pp-micro text-forest">
            {blessings.map((n) => (
              <li key={n.en}>{L(n)}</li>
            ))}
          </ul>
        </section>
      )}
      {hosts.length > 0 && (
        <section className={`w-full max-w-[84cqi] ${blessings.length > 0 ? 'mt-[1cqi]' : ''}`}>
          <h2 className="pp-body font-display text-rosewine">{t.familyList.heading}</h2>
          {/* he on the left, she on the right, as on the printed card */}
          <ul className="pp-list mt-[0.3cqi] grid grid-cols-2 gap-x-[3cqi] text-ink/80">
            {hosts.map(([he, she], i) => (
              <li key={`${he.en}-${i}`} className="col-span-2 grid grid-cols-subgrid">
                <span className="text-right">{L(he)}</span>
                <span className="text-left">{L(she)}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
      {welcomers.length > 0 && (
        <section className="mt-[1cqi] w-full max-w-[84cqi]">
          <h2 className="pp-body font-display text-rosewine">{t.familyList.welcomers}</h2>
          <p className="pp-list mt-[0.3cqi] text-balance text-ink/80">{welcomers.map((w) => L(w)).join(', ')}</p>
          <p className="pp-list text-forest">{L(familyClosing)}</p>
        </section>
      )}
      {noLists && (
        <section className="flex max-w-[66cqi] flex-col items-center">
          <Kalash className="h-[13cqi] w-[10.5cqi]" />
          <h2 className="pp-title mt-[1cqi] text-balance font-display text-rosewine">{L(farewell.welcome)}</h2>
          <p className="pp-body mt-[0.4cqi] font-display text-forest">{t.families.familyOf(L(hostFamily.surname))}</p>
        </section>
      )}

      <Rule className={`w-[30cqi] ${noLists ? 'my-[2.4cqi]' : 'my-[1.2cqi]'}`} />

      {noLists ? (
        <>
          <div className="flex items-start justify-center gap-[7cqi]">
            <QrTile svg={qr?.site} caption={t.print.scanSite} />
            <QrTile svg={qr?.map} caption={t.print.scanMap} />
          </div>
          <div className="mt-[2.4cqi]">{contact}</div>
        </>
      ) : (
        <>
          {/* compact: the QR codes flank the contact, leaving room for the lists */}
          <div className="flex items-center justify-center gap-[3cqi]">
            <QrTile svg={qr?.site} caption={t.print.scanSite} small />
            <div className="w-[36cqi]">{contact}</div>
            <QrTile svg={qr?.map} caption={t.print.scanMap} small />
          </div>
          <p className="pp-small mt-[1cqi] font-display text-rosewine">{L(farewell.welcome)}</p>
        </>
      )}
      <Caps className="mt-[1.4cqi] text-[1.6cqi] text-forest/80">
        {wedding.couples.map((c) => `${c.groom.name.en} & ${c.bride.name.en}`).join('  ·  ')} · {dateParts(wedding.weddingDate).join(' · ')}
      </Caps>
    </Sheet>
  );
}
