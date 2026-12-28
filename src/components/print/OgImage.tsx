import { Ganesh, Kalash, Lantern } from '../../assets/svg/ornaments';
import { Mandala, Rings } from '../../assets/svg/regal';
import { wedding } from '../../data/wedding';
import { useI18n } from '../../i18n';
import { ToranStrip } from './Sheet';

/**
 * 1200 × 630 link-preview image (WhatsApp, Facebook, X), captured from #og by scripts/build-og.ts.
 * The essentials sit in the middle 630 px, so a square crop still shows the names and the date.
 */
export function OgImage() {
  const { L, lang, date } = useI18n();
  const en = lang === 'en';
  const hall = wedding.venues.hall;

  return (
    <div id="og" className="pp-og band-wine relative h-[630px] w-[1200px] overflow-hidden text-center">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Mandala className="absolute left-1/2 top-[54%] w-[940px] -translate-x-1/2 -translate-y-1/2 text-gold/20" />
        <ToranStrip tiles={18} className="absolute inset-x-0 top-0" />
        <div className="absolute inset-x-[22px] bottom-[22px] top-[66px] rounded-b-[18px] border-x border-b border-gold/60" />
        <span className="absolute left-[112px] top-[104px] block h-[170px] w-[52px]">
          <Lantern still className="relative size-full" />
        </span>
        <span className="absolute right-[112px] top-[104px] block h-[150px] w-[46px]">
          <Lantern still className="relative size-full" />
        </span>
        <Kalash className="absolute bottom-[34px] left-[70px] h-[170px] w-auto" />
        <Kalash className="absolute bottom-[34px] right-[70px] h-[170px] w-auto" />
      </div>

      <div className="absolute inset-x-0 bottom-0 top-[60px] mx-auto flex w-[760px] flex-col items-center justify-center">
        <Ganesh className="size-[72px] text-gold" accent="#f3dc9b" />
        <h1 className={`font-display ${en ? 'text-[118px] italic leading-[1.12]' : 'text-[136px] leading-[1.2]'}`}>
          <span className="foil">{L(wedding.invitation.heading)}</span>
        </h1>
        <div className={`flex items-center gap-[30px] font-display text-[#fff6de] ${en ? 'text-[46px] leading-[1.3]' : 'text-[52px] leading-[1.45]'}`}>
          {wedding.couples.map((c, i) => (
            <p key={c.id} className="flex items-center gap-[14px]">
              {i > 0 && <span className="mr-[16px] block h-[52px] w-px bg-gold/70" aria-hidden="true" />}
              {L(c.groom.name)}
              <Rings className="h-auto w-[46px] text-marigold" />
              {L(c.bride.name)}
            </p>
          ))}
        </div>
        <p className="pp-plaque mt-[16px] text-[30px] font-semibold leading-[1.6] text-gold-soft">{date(wedding.weddingDate, en ? 'long' : 'card')}</p>
        <p className="mt-[12px] text-[24px] leading-[1.6] text-cream/85">
          {L(hall.name)}, {L(wedding.venueTown)}
        </p>
      </div>
    </div>
  );
}
