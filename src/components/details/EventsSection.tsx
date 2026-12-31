import { CalendarPlus, MapPin } from 'lucide-react';
import { EventGlyph } from '../../assets/svg/eventIcons';
import { venueOf, wedding, type Day, type WeddingEvent } from '../../data/wedding';
import { scrollToSection } from '../../hooks/useScrollSpy';
import { useI18n } from '../../i18n';
import { downloadIcs, googleCalendarUrl, type CalendarEvent } from '../../lib/calendar';
import { invitedDays, useBothDays } from '../../lib/days';
import { Band, Reveal, SectionTitle, WIDE_COL } from './common';

/** The ceremony the countdown runs to. */
const isMain = (e: WeddingEvent) => e.icon === 'hastmelap';

/** Asks the venue section to show a given venue (it listens for this event). */
export const SHOW_VENUE = 'venue:show';

/**
 * One ritual as an entry pass: the icon on a tear-off stub, then the time, the name as the card
 * prints it and one line that says what happens. The Hast Melap gets the wine-and-gold pass.
 */
function Ticket({ event }: { event: WeddingEvent }) {
  const { t, L, eventTime } = useI18n();
  const main = isMain(event);
  return (
    <article className={`ticket ${main ? 'ticket-main' : ''}`}>
      <div className="ticket-stub" aria-hidden="true">
        <span className="ticket-medal">
          <EventGlyph icon={event.icon} className="size-7" />
        </span>
      </div>
      <div className="ticket-body">
        {main && <span className="ticket-tag">{t.events.main}</span>}
        <p className="ticket-time">{eventTime(event)}</p>
        <h4 className="ticket-name font-display">{L(event.name)}</h4>
        {event.note && <p className="ticket-note">{L(event.note)}</p>}
        <p className="ticket-about text-pretty">{L(event.about)}</p>
      </div>
    </article>
  );
}

/** `dayNo` is left out when the guest is invited to one day only. */
function DayBlock({ day, dayNo }: { day: Day; dayNo?: number }) {
  const fmt = useI18n();
  const { t, L, num, date, eventTime, coupleShort } = fmt;
  const venue = venueOf(day);
  const [, , d = '1'] = day.date.split('-');
  // "Elite Tower, Dombivli (East)" already names the place; the hall's short form is only its area.
  const short = L(venue.short);
  const place = short.startsWith(L(venue.name)) ? short : `${L(venue.name)}, ${short}`;

  const calendar = (): CalendarEvent => ({
    uid: `${day.id}@${new URL(wedding.siteUrl).hostname}`,
    title: t.events.calendarTitle(coupleShort(), L(day.title)),
    details: [`${t.events.calendarDetails}:`, ...day.events.map((e) => `${eventTime(e)}: ${L(e.name)}`)].join('\n'),
    location: `${L(venue.name)}, ${L(venue.address)}`,
    start: day.calendar.start,
    end: day.calendar.end,
  });

  const showVenue = () => {
    window.dispatchEvent(new CustomEvent(SHOW_VENUE, { detail: venue.id }));
    scrollToSection('venue');
  };

  return (
    <section id={`day-${day.id}`} aria-labelledby={`day-${day.id}-title`} className="day">
      <Reveal className="day-head">
        <div className="day-date" aria-hidden="true">
          <span className="font-display">
            <span className="foil">{num(d.padStart(2, '0'))}</span>
          </span>
        </div>
        <div className="min-w-0">
          {dayNo && <p className="day-kicker">{t.common.dayN(num(dayNo))}</p>}
          <h3 id={`day-${day.id}-title`} className="day-title font-display">
            {L(day.title)}
          </h3>
          <p className="day-when">
            <time dateTime={day.date}>{date(day.date, 'long')}</time>
          </p>
          <p className="day-tithi">{L(day.tithi)}</p>
        </div>
        <button type="button" className="day-venue" onClick={showVenue}>
          <MapPin aria-hidden="true" className="size-[1.1em] shrink-0 text-marigold" strokeWidth={1.8} />
          <span className="min-w-0">
            <span className="block text-[0.82em] text-cream/70">{L(venue.label)}</span>
            <span className="block font-semibold">{place}</span>
          </span>
        </button>
      </Reveal>

      <ol className={`tickets ${day.events.length <= 3 ? 'tickets-few' : ''}`}>
        {day.events.map((e, i) => (
          <li key={e.id} className={isMain(e) ? 'tickets-main' : ''}>
            <Reveal delay={(i % 2) * 0.06} className="h-full">
              <Ticket event={e} />
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[0.95em]">
        <span className="inline-flex items-center gap-1.5 font-semibold text-gold-deep">
          <CalendarPlus aria-hidden="true" className="size-[1.1em]" strokeWidth={1.8} />
          {t.events.addToCalendar}
        </span>
        <a className="btn btn-ink !min-h-10 !px-4 !py-1 !text-[0.92em]" lang="en" href={googleCalendarUrl(calendar())} target="_blank" rel="noopener noreferrer">
          {t.events.google}
        </a>
        <button type="button" className="btn btn-ink !min-h-10 !px-4 !py-1 !text-[0.92em]" lang="en" onClick={() => downloadIcs(calendar(), `${day.id}.ics`)}>
          {t.events.ics}
        </button>
      </Reveal>
    </section>
  );
}

/** The programme: each day under its own wine header, every ritual an entry pass. */
export function EventsSection() {
  const { t } = useI18n();
  const days = invitedDays(useBothDays());
  const several = days.length > 1;
  return (
    <Band id="events" tone="paper" from="wine">
      <SectionTitle id="events" tone="paper" title={t.events.heading} subtitle={several ? t.events.subheading : t.events.subheadingWedding} />
      <div className={`${WIDE_COL} space-y-14 sm:space-y-16`}>
        {days.map((day, i) => (
          <DayBlock key={day.id} day={day} dayNo={several ? i + 1 : undefined} />
        ))}
      </div>
    </Band>
  );
}
