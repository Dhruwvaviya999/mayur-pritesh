import { type CSSProperties } from 'react';
import { ChevronsDown, MapPin } from 'lucide-react';
import { CoupleLogo } from '../../assets/svg/logos';
import { Ganesh, Kalash, Lantern, Toran } from '../../assets/svg/ornaments';
import { ArchFrame, Mandala, Rule } from '../../assets/svg/regal';
import { wedding, type Person } from '../../data/wedding';
import { scrollToSection } from '../../hooks/useScrollSpy';
import { useI18n } from '../../i18n';

const at = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

/** A name in the display face with its small honorific ("ચિ.") set quietly before it. */
export function Named({ person, className = '' }: { person: Person; className?: string }) {
  const { L } = useI18n();
  const prefix = L(person.prefix);
  return (
    <span className={`inline-flex items-baseline justify-center gap-[0.22em] ${className}`}>
      {prefix && <span className="font-body text-[0.46em] font-semibold opacity-80">{prefix}</span>}
      <span className="name-art font-display">{L(person.name)}</span>
    </span>
  );
}

/**
 * The first screen of the invitation: the doorway of the wedding house. A toran over the top,
 * lanterns in the corners, and inside a carved arch everything the cover of the printed card
 * says: the invocations, the tagline, "લગ્નોત્સવ", the date and the two couples, each under
 * its own logo.
 */
export function Hero() {
  const { t, L, lang, date } = useI18n();
  const hall = wedding.venues.hall;

  return (
    <header id="hero" aria-labelledby="hero-title" className="hero band-wine">
      <div aria-hidden="true" className="hero-mandala">
        <Mandala className="block size-full" />
      </div>
      <div aria-hidden="true" className="hero-toran">
        <Toran className="block" />
      </div>
      <div aria-hidden="true" className="hero-lantern hero-lantern-l">
        <Lantern className="relative size-full" />
      </div>
      <div aria-hidden="true" className="hero-lantern hero-lantern-r">
        <Lantern className="relative size-full" style={{ animationDelay: '-1.6s' }} />
      </div>

      <div className="hero-arch">
        <ArchFrame className="text-gold" fill="rgba(35, 5, 12, 0.46)" />
        <ArchFrame cusped className="hero-arch-inner text-gold/55" />

        <div className="hero-in">
          <div aria-hidden="true" className="rise hero-ganesh text-gold" style={at(250)}>
            <Ganesh className="block size-full" accent="#f3dc9b" />
          </div>
          <p className="rise hero-invocations" style={at(330)}>
            {wedding.invocations.map((v) => (
              <span key={v.en}>{L(v)}</span>
            ))}
          </p>

          <p className="rise hero-tagline text-pretty" style={at(430)}>
            {L(wedding.invitation.tagline)}
          </p>

          <h1 id="hero-title" className="rise hero-word font-display" style={at(520)}>
            <span className="foil">{L(wedding.invitation.heading)}</span>
          </h1>

          <p className="rise hero-date" style={at(620)}>
            <time dateTime={wedding.weddingDate}>{date(wedding.weddingDate, lang === 'en' ? 'long' : 'card')}</time>
          </p>

          <div className="rise hero-couples" style={at(740)}>
            {wedding.couples.map((c) => (
              <p key={c.id} className="hero-couple">
                <CoupleLogo id={c.id} className="hero-logo" />
                <Named person={c.groom} className="hero-name" />
                <Rule className="hero-with">
                  <span>{t.hero.with}</span>
                </Rule>
                <Named person={c.bride} className="hero-name" />
              </p>
            ))}
          </div>

          <p className="rise hero-venue" style={at(860)}>
            <MapPin aria-hidden="true" className="size-[1.05em] shrink-0 text-marigold" strokeWidth={1.8} />
            <span>
              {L(hall.name)}, {L(wedding.venueTown)}
            </span>
          </p>
        </div>

        {/* a kalash on each side of the doorway, where there is room for them */}
        <Kalash className="hero-kalash hero-kalash-l" />
        <Kalash className="hero-kalash hero-kalash-r" />
      </div>

      <button type="button" className="rise hero-scroll" style={at(1100)} onClick={() => scrollToSection('invitation')}>
        <span>{t.hero.scroll}</span>
        <ChevronsDown aria-hidden="true" className="hero-scroll-icon size-5" strokeWidth={1.6} />
      </button>
    </header>
  );
}
