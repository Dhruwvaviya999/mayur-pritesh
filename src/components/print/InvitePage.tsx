import { Ganesh, Kalash } from '../../assets/svg/ornaments';
import { wedding } from '../../data/wedding';
import { useI18n } from '../../i18n';
import { Rule, Sheet } from './Sheet';

/** Page 2: the invitation itself: Ganesh, invocations, the welcome to the gods, the request and the couples. */
export function InvitePage() {
  const { t, L, lines, lang } = useI18n();
  const couples = wedding.couples;
  const inv = wedding.invitation;
  const en = lang === 'en';
  const many = couples.length > 1;
  const nameCls = `font-display ${en ? (many ? 'text-[5cqi] leading-[1.25]' : 'text-[6.4cqi] leading-[1.2]') : many ? 'text-[5.4cqi] leading-[1.42]' : 'pp-names'}`;

  return (
    <Sheet label="2" className="justify-center">
      {/* Ganesh between two kalash, the invocations under him, as on the card */}
      <div className="flex items-end justify-center gap-[5cqi]">
        <Kalash className="h-[8.6cqi] w-auto" />
        <Ganesh className="size-[9.6cqi] text-maroon" accent="#b5832a" />
        <Kalash className="h-[8.6cqi] w-auto" />
      </div>
      <p className="pp-small flex flex-wrap justify-center gap-x-[3cqi] font-semibold text-kumkum">
        {wedding.invocations.map((v) => (
          <span key={v.en}>{L(v)}</span>
        ))}
      </p>

      <div className="pp-body mt-[0.6cqi] font-semibold text-gold-deep">
        {lines(wedding.shloka.lines).map((l) => (
          <p key={l}>{l}</p>
        ))}
      </div>

      <Rule className="mt-[1.6cqi] w-[32cqi] text-gold-deep" />

      <p className={`mt-[1.2cqi] max-w-[70cqi] text-balance font-display text-kumkum ${en ? 'pp-lead italic' : 'pp-lead'}`}>{L(inv.verse)}</p>
      <p className="pp-small mt-[1cqi] max-w-[78cqi] text-balance">
        {L(inv.request)}
        <br />
        <span className="font-semibold text-maroon">{L(inv.hostParentage)}</span>
      </p>

      <div className={`mt-[1.8cqi] grid w-full max-w-[82cqi] gap-x-[3cqi] ${many ? 'grid-cols-2' : ''}`}>
        {couples.map((c) => (
          <div key={c.id} className="pp-couple">
            <p className={`${nameCls} text-kumkum`}>
              {L(c.groom.prefix) && <span className="font-body text-[0.46em] font-semibold opacity-80">{L(c.groom.prefix)} </span>}
              {L(c.groom.name)}
            </p>
            <p className="pp-micro mx-auto flex w-[70%] items-center gap-[1.2cqi] font-semibold text-gold-deep">
              <span className="h-px flex-1 bg-linear-to-r from-transparent to-current" aria-hidden="true" />
              {t.common.shubhVivah}
              <span className="h-px flex-1 bg-linear-to-l from-transparent to-current" aria-hidden="true" />
            </p>
            <p className={`${nameCls} text-maroon`}>
              {L(c.bride.prefix) && <span className="font-body text-[0.46em] font-semibold opacity-80">{L(c.bride.prefix)} </span>}
              {L(c.bride.name)}
            </p>
            <p className="pp-micro mx-auto mt-[0.3cqi] max-w-[34cqi] text-balance text-ink-soft">{L(c.brideParentage)}</p>
          </div>
        ))}
      </div>

      <p className="pp-small mt-[1.8cqi] max-w-[80cqi] text-pretty">{L(inv.blessingAsk)}</p>
    </Sheet>
  );
}
