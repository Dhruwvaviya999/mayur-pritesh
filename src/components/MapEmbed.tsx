import { useEffect, useRef, useState } from 'react';
import { MapPin } from 'lucide-react';
import { mapsEmbed, type Venue } from '../data/wedding';
import { useI18n } from '../i18n';

/** Google Map that only loads once it scrolls near the screen (keeps the first load light). */
export function MapEmbed({ venue, className = '' }: { venue: Venue; className?: string }) {
  const { t, L } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setShow(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: '300px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`relative overflow-hidden bg-paper-2 ${className}`}>
      {show ? (
        <iframe
          title={t.venue.mapTitle(L(venue.name))}
          src={mapsEmbed(venue)}
          className="absolute inset-0 h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center text-ink-soft">
          <span className="flex items-center gap-2 text-sm">
            <MapPin aria-hidden="true" className="size-5 text-gold-deep" />
            {t.venue.loadingMap}
          </span>
        </div>
      )}
    </div>
  );
}
