import { useEffect, useRef, useState, type ReactNode } from 'react';
import { CalendarHeart, Languages, MapPin, Music, Phone, VolumeX } from 'lucide-react';
import { m, useScroll } from 'motion/react';
import { scrollToSection } from '../../hooks/useScrollSpy';
import { useI18n } from '../../i18n';
import type { SectionId } from '../../i18n/types';
import { useMusic } from '../../lib/music';
import { LanguageSwitch } from '../LanguageSwitch';

function DockLink({ to, on, active, label, children }: { to: SectionId; on: SectionId[]; active: string; label: string; children: ReactNode }) {
  const current = on.includes(active as SectionId);
  return (
    <button type="button" className="dock-btn" aria-current={current ? 'true' : undefined} onClick={() => scrollToSection(to)}>
      {children}
      <span>{label}</span>
    </button>
  );
}

/**
 * The only navigation on the details page: a small dock at the bottom of the screen, where the
 * thumb is. The three things a guest comes back for (the programme, the venue, the phone
 * number), the music button raised in the middle, and the language. A gold line along its top
 * edge fills as the page is read.
 */
export function Dock({ active }: { active: string }) {
  const { t, lang } = useI18n();
  const { available, playing, toggle } = useMusic();
  const { scrollYProgress } = useScroll();
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  // Choosing a language closes the little panel.
  useEffect(() => setLangOpen(false), [lang]);

  // So does a tap anywhere else, or Escape.
  useEffect(() => {
    if (!langOpen) return;
    const onDown = (e: PointerEvent) => {
      if (!langRef.current?.contains(e.target as Node)) setLangOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLangOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [langOpen]);

  const noMusic = available === false;
  const musicLabel = noMusic ? t.music.unavailable : playing ? t.music.pause : t.music.play;

  return (
    <nav aria-label={t.nav.label} className="dock no-print">
      <m.span aria-hidden="true" className="dock-progress" style={{ scaleX: scrollYProgress }} />

      <DockLink to="events" on={['dates', 'events']} active={active} label={t.nav.events}>
        <CalendarHeart aria-hidden="true" className="size-[22px]" strokeWidth={1.7} />
      </DockLink>
      <DockLink to="venue" on={['venue']} active={active} label={t.nav.venue}>
        <MapPin aria-hidden="true" className="size-[22px]" strokeWidth={1.7} />
      </DockLink>

      <button type="button" className="dock-music" onClick={toggle} disabled={noMusic} aria-pressed={playing} aria-label={musicLabel} title={musicLabel}>
        {playing ? (
          <span aria-hidden="true" className="flex h-5 items-end gap-[3px]">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className="w-[3px] origin-bottom rounded-full bg-night" style={{ height: '100%', animation: `bar ${0.9 + i * 0.17}s ease-in-out ${i * 0.12}s infinite` }} />
            ))}
          </span>
        ) : noMusic ? (
          <VolumeX aria-hidden="true" className="size-6" strokeWidth={1.8} />
        ) : (
          <Music aria-hidden="true" className="size-6" strokeWidth={1.8} />
        )}
      </button>

      <DockLink to="contact" on={['contact']} active={active} label={t.nav.contact}>
        <Phone aria-hidden="true" className="size-[22px]" strokeWidth={1.7} />
      </DockLink>

      <div ref={langRef} className="relative grid">
        <button type="button" className="dock-btn" aria-expanded={langOpen} aria-haspopup="true" onClick={() => setLangOpen((v) => !v)}>
          <Languages aria-hidden="true" className="size-[22px]" strokeWidth={1.7} />
          <span>{t.nav.language}</span>
        </button>
        {langOpen && (
          <div className="dock-pop">
            <LanguageSwitch />
          </div>
        )}
      </div>
    </nav>
  );
}
