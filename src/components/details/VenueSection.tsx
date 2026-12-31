import { useEffect, useMemo, useState } from 'react';
import { Home, MapPin, Navigation } from 'lucide-react';
import { EventGlyph } from '../../assets/svg/eventIcons';
import { mapsLink, wedding, type Day, type Venue } from '../../data/wedding';
import { useI18n } from '../../i18n';
import { invitedDays, useBothDays } from '../../lib/days';
import { MapEmbed } from '../MapEmbed';
import { Band, Reveal, SectionTitle, WIDE_COL } from './common';
import { SHOW_VENUE } from './EventsSection';

/** Google Maps turn-by-turn directions to a venue (from wherever the guest is). */
function directionsLink(v: Venue): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(v.mapQuery)}`;
}

/** The venues of the days the guest is invited to, the wedding hall first. */
const venuesOf = (days: Day[]) => (['hall', 'residence'] as const).filter((id) => days.some((d) => d.venue === id));

/** The jaan's way from the home to the hall, as a strip: where it starts, when, and where it arrives. */
function JaanRoute() {
  const { t, L, eventTime } = useI18n();
  const jaan = wedding.days.flatMap((d) => d.events).find((e) => e.icon === 'aagman');
  if (!jaan) return null;
  const { residence, hall } = wedding.venues;
  return (
    <Reveal className="route">
      <p className="route-title">
        <span className="font-display text-gold-soft">{t.venue.route}</span>
      </p>
      <div className="route-row">
        <div className="route-end">
          <span className="route-medal">
            <Home aria-hidden="true" className="size-6" strokeWidth={1.6} />
          </span>
          <span className="font-semibold">{L(residence.name)}</span>
          <span className="text-[0.86em] text-cream/70">{L(residence.short).split(',').slice(1).join(',').trim()}</span>
        </div>
        <div className="route-path">
          <span aria-hidden="true" className="route-line">
            <span className="route-runner">
              <EventGlyph icon="aagman" className="size-6" />
            </span>
          </span>
          <span className="route-when">
            {L(jaan.name)} · {eventTime(jaan)}
          </span>
        </div>
        <div className="route-end">
          <span className="route-medal">
            <EventGlyph icon="mandap" className="size-6" />
          </span>
          <span className="font-semibold">{L(hall.name)}</span>
          <span className="text-[0.86em] text-cream/70">{L(hall.short)}</span>
        </div>
      </div>
    </Reveal>
  );
}

/**
 * Where to come: the way from the home to the hall, then a switch between the two places, each
 * with its address, the day it is used, the map and one-tap directions. Guests invited to the
 * wedding only see just the hall.
 */
export function VenueSection() {
  const { t, L, num, date } = useI18n();
  const both = useBothDays();
  const invited = useMemo(() => invitedDays(both), [both]);
  const venueIds = useMemo(() => venuesOf(invited), [invited]);
  const [selected, setSelected] = useState<Venue['id']>(venueIds[0] ?? 'hall');

  // A tap on a day's venue (in the programme) brings that venue up here.
  useEffect(() => {
    const onShow = (e: Event) => {
      const id = (e as CustomEvent<Venue['id']>).detail;
      if (venueIds.includes(id)) setSelected(id);
    };
    window.addEventListener(SHOW_VENUE, onShow);
    return () => window.removeEventListener(SHOW_VENUE, onShow);
  }, [venueIds]);

  const venue = wedding.venues[selected];
  const days = invited.map((d, i) => ({ d, i })).filter(({ d }) => d.venue === selected);

  return (
    <Band id="venue" tone="wine" from="paper">
      <SectionTitle id="venue" tone="wine" title={t.venue.heading} subtitle={t.venue.subheading} />
      <div className={WIDE_COL}>
        {venueIds.length > 1 && <JaanRoute />}

        {venueIds.length > 1 && (
          <Reveal className="mt-10 flex justify-center">
            <div role="group" aria-label={t.venue.heading} className="seg">
              {venueIds.map((id) => {
                const v = wedding.venues[id];
                const dayNo = invited.findIndex((d) => d.venue === id);
                return (
                  <button key={id} type="button" aria-pressed={id === selected} onClick={() => setSelected(id)} className="seg-btn">
                    <span className="block text-[0.8em] opacity-80">{t.common.dayN(num(dayNo + 1))}</span>
                    <span className="block font-semibold">{L(v.label)}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        )}

        <Reveal className="venue-card mt-6">
          <div className="venue-text">
            <p className="font-semibold text-kumkum">{L(venue.label)}</p>
            <h3 className="mt-0.5 text-balance font-display text-[clamp(1.6rem,6.4vw,2.2rem)] text-maroon">{L(venue.name)}</h3>
            <p className="mt-2 flex items-start gap-2 text-pretty">
              <MapPin aria-hidden="true" className="mt-[0.3em] size-[1.1em] shrink-0 text-kumkum" strokeWidth={1.8} />
              <span>{L(venue.address)}</span>
            </p>
            <ul className="mt-3 space-y-1 border-t border-paper-3 pt-3 text-[0.95em] text-ink-soft">
              {days.map(({ d, i }) => (
                <li key={d.id}>
                  {invited.length > 1 && <span className="font-semibold text-gold-deep">{t.common.dayN(num(i + 1))}: </span>}
                  {L(d.title)}, {date(d.date, 'long')}
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a className="btn btn-wine" href={directionsLink(venue)} target="_blank" rel="noopener noreferrer">
                <Navigation aria-hidden="true" className="size-[1.1em]" strokeWidth={1.8} />
                {t.venue.directions}
              </a>
              <a className="btn btn-ink" href={mapsLink(venue)} target="_blank" rel="noopener noreferrer">
                <MapPin aria-hidden="true" className="size-[1.1em]" strokeWidth={1.8} />
                {t.venue.openInMaps}
              </a>
            </div>
          </div>
          {/* keyed, so switching venue loads the other map instead of reusing the frame */}
          <MapEmbed key={venue.id} venue={venue} className="venue-map" />
        </Reveal>
      </div>
    </Band>
  );
}
