import { Diya, Kalash } from '../../assets/svg/ornaments';
import { wedding } from '../../data/wedding';
import { useI18n } from '../../i18n';
import { prettyPhone } from '../../lib/share';
import { Rule, Sheet } from './Sheet';

export interface QrSet {
  site: string;
  map: string;
}

function QrTile({ svg, caption, small = false }: { svg: string | undefined; caption: string; small?: boolean }) {
  const size = small ? 'h-[11cqi] w-[11cqi]' : 'h-[13.5cqi] w-[13.5cqi]';
  return (
    <figure className={`flex flex-col items-center ${small ? 'w-[16cqi]' : 'w-[19cqi]'}`}>
      <div className={`relative rounded-[0.9cqi] border border-gold-deep/70 bg-[#fffaf0] ${small ? 'p-[1cqi]' : 'p-[1.3cqi]'}`}>
        {svg ? <div className={`pp-qr relative ${size}`} dangerouslySetInnerHTML={{ __html: svg }} /> : <div className={size} />}
      </div>
      <figcaption className="pp-micro mt-[0.8cqi] font-semibold text-maroon">{caption}</figcaption>
    </figure>
  );
}

/**
 * Page 5: blessings and the family list when they are filled in; otherwise a kalash with the
 * closing welcome. Then the QR codes (site + hall map) and the contact.
 */
export function ClosingPage({ qr, label = '5' }: { qr: QrSet | null; label?: string }) {
  const { t, L, num } = useI18n();
  const { blessings, hosts, welcomers, familyClosing, inviter, hostFamily, farewell } = wedding;
  const noLists = blessings.length === 0 && hosts.length === 0 && welcomers.length === 0;
  const contact = (
    <div>
      <p className="pp-micro font-semibold text-kumkum">{t.print.contact}</p>
      <p className="pp-body font-display text-maroon">{inviter.names[0] && L(inviter.names[0])}</p>
      <p className="pp-lead font-semibold tracking-[0.06em] text-ink">{inviter.phones.map((p) => num(prettyPhone(p))).join('   ·   ')}</p>
    </div>
  );

  return (
    <Sheet label={label} className="justify-center">
      {blessings.length > 0 && (
        <section>
          <Diya still className="mx-auto h-[4.6cqi] w-[4.6cqi]" />
          <h2 className="pp-lead font-display text-maroon">{t.blessings.heading}</h2>
          <ul className="pp-micro flex flex-wrap justify-center gap-x-[2.6cqi] font-semibold text-ink-soft">
            {blessings.map((n) => (
              <li key={n.en}>{L(n)}</li>
            ))}
          </ul>
        </section>
      )}
      {hosts.length > 0 && (
        <section className={`w-full max-w-[84cqi] ${blessings.length > 0 ? 'mt-[0.8cqi]' : ''}`}>
          <h2 className="pp-lead font-display text-maroon">{t.familyList.heading}</h2>
          {/* he on the left, she on the right, as on the printed card */}
          <ul className="pp-list mt-[0.2cqi] grid grid-cols-2 gap-x-[3cqi]">
            {hosts.map(([he, she], i) => (
              <li key={`${he.en}-${i}`} className="col-span-2 grid grid-cols-subgrid">
                <span className="text-right font-semibold text-maroon">{L(he)}</span>
                <span className="text-left">{L(she)}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
      {welcomers.length > 0 && (
        <section className="mt-[0.8cqi] w-full max-w-[84cqi]">
          <h2 className="pp-lead font-display text-maroon">{t.familyList.welcomers}</h2>
          <p className="pp-list mt-[0.2cqi] text-balance">{welcomers.map((w) => L(w)).join(', ')}</p>
          <p className="pp-list font-semibold text-kumkum">{L(familyClosing)}</p>
        </section>
      )}
      {noLists && (
        <section className="flex max-w-[66cqi] flex-col items-center">
          <Kalash className="h-[13cqi] w-[10.5cqi]" />
          <h2 className="pp-title mt-[1cqi] text-balance font-display text-maroon">{L(farewell.welcome)}</h2>
          <p className="pp-body mt-[0.4cqi] font-display text-kumkum">{t.families.familyOf(L(hostFamily.surname))}</p>
        </section>
      )}

      <Rule className={`w-[30cqi] text-gold-deep ${noLists ? 'my-[2.4cqi]' : 'my-[0.9cqi]'}`} />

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
          <p className="pp-body mt-[0.5cqi] font-display text-kumkum">{L(farewell.welcome)}</p>
        </>
      )}
    </Sheet>
  );
}
