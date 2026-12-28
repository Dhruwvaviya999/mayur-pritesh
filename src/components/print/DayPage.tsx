import { mapsLink, venueOf, type Day, type WeddingEvent } from '../../data/wedding';
import { useI18n } from '../../i18n';
import { Medal, Sheet } from './Sheet';

const isMain = (e: WeddingEvent) => e.icon === 'hastmelap';

/**
 * Pages 3 and 4: one day's programme under a wine header, then the venue (its address is a
 * link to the map, which the PDF keeps). A full day is set in two columns. `showDayNo={false}`
 * hides the "Day 2" caption in the wedding-only PDF, where there is no day 1.
 */
export function DayPage({ day, index, label, showDayNo = true }: { day: Day; index: number; label: string; showDayNo?: boolean }) {
  const { t, L, num, date, eventTime } = useI18n();
  const venue = venueOf(day);
  const dense = day.events.length > 4;
  const [, , d = '1'] = day.date.split('-');

  return (
    <Sheet label={label} className="justify-center">
      {/* the day's header: the date in foil on wine */}
      <div className="pp-dayhead">
        <p className="border-r border-gold/45 pr-[2.6cqi] font-display text-[10cqi] leading-none">
          <span className="foil">{num(d.padStart(2, '0'))}</span>
        </p>
        <div className="min-w-0 text-left">
          {showDayNo && <p className="pp-micro font-semibold text-marigold">{t.common.dayN(num(index + 1))}</p>}
          <h2 className="pp-title font-display text-gold-soft">{L(day.title)}</h2>
          <p className="pp-body font-semibold">{date(day.date, 'long')}</p>
          <p className="pp-micro text-cream/75">{L(day.tithi)}</p>
        </div>
      </div>

      <ol className={`w-full max-w-[82cqi] ${dense ? 'mt-[3cqi] grid grid-cols-2 gap-x-[2cqi] gap-y-[1.6cqi]' : 'mt-[3.4cqi] grid gap-y-[2cqi]'}`}>
        {day.events.map((e) => {
          const main = isMain(e);
          return (
            <li key={e.id} className={`pp-event ${main ? 'pp-event-main' : ''} ${dense ? 'py-[1.1cqi]' : 'py-[1.9cqi]'}`}>
              <Medal icon={e.icon} main={main} className={dense ? 'size-[5.6cqi]' : 'size-[7.4cqi]'} />
              <span className="min-w-0 text-left">
                <span className={`block font-semibold ${main ? 'text-marigold' : 'text-kumkum'} ${dense ? 'pp-micro' : 'pp-small'}`}>{eventTime(e)}</span>
                <span className={`block font-display ${main ? 'text-gold-soft' : 'text-maroon'} ${dense ? 'pp-lead' : 'pp-lead-lg'}`}>{L(e.name)}</span>
                {e.note && <span className={`pp-micro block font-semibold ${main ? 'text-cream/80' : 'text-gold-deep'}`}>{L(e.note)}</span>}
              </span>
            </li>
          );
        })}
      </ol>

      <div className={`pp-venue ${dense ? 'mt-[3cqi]' : 'mt-[3.4cqi]'}`}>
        <p className="pp-micro font-semibold text-kumkum">{L(venue.label)}</p>
        <p className="pp-lead font-display text-maroon">{L(venue.name)}</p>
        <a href={mapsLink(venue)} className="pp-small block text-ink-soft underline decoration-gold-deep/50 underline-offset-[0.5cqi]">
          {L(venue.address)}
        </a>
      </div>
    </Sheet>
  );
}
