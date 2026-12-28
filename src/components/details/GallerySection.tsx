import { wedding } from '../../data/wedding';
import { useI18n } from '../../i18n';
import { asset } from '../../lib/asset';
import { Band, Reveal, SectionTitle } from './common';

/** Optional pre-wedding photos from public/photos/, mounted like prints. Hidden when the list in wedding.ts is empty. */
export function GallerySection() {
  const { t, num } = useI18n();
  if (wedding.gallery.length === 0) return null;
  return (
    <Band id="gallery" tone="paper">
      <SectionTitle id="gallery" tone="paper" title={t.gallery.heading} subtitle={t.gallery.subheading} />
      <ul className="mx-auto grid max-w-5xl grid-flow-dense grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-6">
        {wedding.gallery.map((src, i) => (
          <li key={src} className={i % 5 === 0 ? 'row-span-2' : ''}>
            <Reveal delay={(i % 3) * 0.06} className="h-full">
              <figure className="h-full rounded-xl border border-paper-3 bg-[#fffaf0] p-1.5 shadow-[0_14px_26px_-20px_rgba(74,13,26,.7)] sm:p-2">
                <img
                  src={asset(src)}
                  alt={t.gallery.photoAlt(num(i + 1))}
                  loading="lazy"
                  decoding="async"
                  className={`h-full w-full rounded-lg object-cover ${i % 5 === 0 ? '' : 'aspect-[4/5]'}`}
                />
              </figure>
            </Reveal>
          </li>
        ))}
      </ul>
    </Band>
  );
}
