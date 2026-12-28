import { Ganesh } from '../../assets/svg/ornaments';
import { ArchFrame, Mandala } from '../../assets/svg/regal';
import { wedding } from '../../data/wedding';
import { useI18n } from '../../i18n';
import { Rule, Sheet, ToranStrip } from './Sheet';

/** Page 1: the cover, as the site opens: the toran, and inside the arch the wordmark, the date and the couples. */
export function CoverPage() {
  const { t, L, lang, date } = useI18n();
  const hall = wedding.venues.hall;
  const en = lang === 'en';

  return (
    <Sheet
      label="1"
      tone="wine"
      className="justify-center"
      art={
        <>
          <Mandala className="absolute left-1/2 top-[52%] w-[128cqi] -translate-x-1/2 -translate-y-1/2 text-gold/15" />
          <ToranStrip className="absolute inset-x-0 top-0" />
        </>
      }
    >
      <div className="relative mt-[3.4cqi] w-[66cqi]">
        <ArchFrame className="text-gold" fill="rgba(35, 5, 12, 0.5)" />
        <ArchFrame cusped className="text-gold/55" style={{ inset: '1.3cqi' }} />

        <div className="relative flex flex-col items-center px-[4.5cqi] pb-[3.6cqi] pt-[7.6cqi]">
          <Ganesh className="size-[9.5cqi] text-gold" accent="#f3dc9b" />
          <p className="pp-small flex flex-wrap justify-center gap-x-[2.4cqi] text-gold-soft">
            {wedding.invocations.map((v) => (
              <span key={v.en}>{L(v)}</span>
            ))}
          </p>
          <p className={`pp-small mt-[0.8cqi] max-w-[54cqi] text-balance text-cream/80 ${en ? 'italic' : ''}`}>{L(wedding.invitation.tagline)}</p>

          <h1 className={`font-display ${en ? 'text-[10.4cqi] italic leading-[1.15]' : 'text-[11.8cqi] leading-[1.22]'}`}>
            <span className="foil">{L(wedding.invitation.heading)}</span>
          </h1>

          <p className="pp-plaque pp-body font-semibold text-gold-soft">{date(wedding.weddingDate, en ? 'long' : 'card')}</p>

          <div className="relative mt-[2.6cqi] grid w-full grid-cols-2 gap-x-[3cqi]">
            <span className="absolute bottom-[8%] left-1/2 top-[8%] w-px bg-gold/60" aria-hidden="true" />
            {wedding.couples.map((c) => (
              <div key={c.id} className="flex flex-col items-center">
                <p className={`font-display text-[#fff6de] ${en ? 'text-[5.4cqi] leading-[1.3]' : 'text-[6.2cqi] leading-[1.42]'}`}>
                  {L(c.groom.prefix) && <span className="font-body text-[0.46em] font-semibold opacity-80">{L(c.groom.prefix)} </span>}
                  {L(c.groom.name)}
                </p>
                <p className="pp-small flex w-[78%] items-center gap-[1.2cqi] text-marigold">
                  <span className="h-px flex-1 bg-linear-to-r from-transparent to-current" aria-hidden="true" />
                  {t.hero.with}
                  <span className="h-px flex-1 bg-linear-to-l from-transparent to-current" aria-hidden="true" />
                </p>
                <p className={`font-display text-[#fff6de] ${en ? 'text-[5.4cqi] leading-[1.3]' : 'text-[6.2cqi] leading-[1.42]'}`}>
                  {L(c.bride.prefix) && <span className="font-body text-[0.46em] font-semibold opacity-80">{L(c.bride.prefix)} </span>}
                  {L(c.bride.name)}
                </p>
              </div>
            ))}
          </div>

          <Rule className="mt-[2cqi] w-[26cqi] text-gold" />
          <p className="pp-small mt-[1cqi] text-balance text-cream/85">
            {L(hall.name)}, {L(wedding.venueTown)}
          </p>
        </div>
      </div>
    </Sheet>
  );
}
