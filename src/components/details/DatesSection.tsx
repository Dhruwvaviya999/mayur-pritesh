import { ArrowDown } from 'lucide-react';
import { scrollToSection } from '../../hooks/useScrollSpy';
import { useI18n } from '../../i18n';
import { invitedDays, useBothDays } from '../../lib/days';
import { Countdown } from '../Countdown';
import { Band, Reveal, SectionTitle } from './common';

/**
 * The two days as leaves of a tear-off wall calendar (the "દટ્ટો" every Gujarati home hangs by
 * the door): the month on a red band, the date in huge numerals, the weekday and the tithi.
 * A tap on a leaf goes to that day's programme. Under them, the countdown to the Hast Melap.
 * Guests invited to the wedding only see its one leaf, without a day number.
 */
export function DatesSection() {
  const { t, L, num } = useI18n();
  const days = invitedDays(useBothDays());
  return (
    <Band id="dates" tone="wine" from="paper">
      <SectionTitle id="dates" tone="wine" title={days.length > 1 ? t.hero.datesTitle : t.hero.dateTitle} />

      <div className={`leaves ${days.length === 1 ? 'leaves-one' : ''}`}>
        {days.map((day, i) => {
          const [y = 0, mo = 1, d = 1] = day.date.split('-').map(Number);
          const weekday = t.common.weekdays[new Date(Date.UTC(y, mo - 1, d)).getUTCDay()];
          return (
            <Reveal key={day.id} delay={i * 0.12} className="h-full">
              <button type="button" className="leaf" onClick={() => scrollToSection(`day-${day.id}`)}>
                <span aria-hidden="true" className="leaf-holes" />
                <span className="leaf-head">
                  {t.common.months[mo - 1]} {num(y)}
                </span>
                {days.length > 1 && <span className="leaf-day">{t.common.dayN(num(i + 1))}</span>}
                <span className="leaf-num font-display">{num(String(d).padStart(2, '0'))}</span>
                <span className="leaf-weekday">{weekday}</span>
                <span className="leaf-tithi">{L(day.tithi)}</span>
                <span className="leaf-title font-display">{L(day.title)}</span>
                <span className="leaf-link">
                  {t.hero.seeDay}
                  <ArrowDown aria-hidden="true" className="size-[1em]" strokeWidth={2} />
                </span>
              </button>
            </Reveal>
          );
        })}
      </div>

      <Reveal className="mt-12 sm:mt-14">
        <Countdown />
      </Reveal>
    </Band>
  );
}
