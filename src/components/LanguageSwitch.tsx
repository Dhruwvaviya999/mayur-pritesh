import { LANGS, useI18n, type Lang } from '../i18n';

const LABELS: Record<Lang, string> = { gu: 'ગુ', hi: 'हि', en: 'EN' };
const NAMES: Record<Lang, string> = { gu: 'ગુજરાતી', hi: 'हिन्दी', en: 'English' };

/**
 * The `ગુ | हि | EN` chip. `tone="dark"` (default) is for the wine bands: a dark pill with a gold
 * ring, the chosen language in foil. `tone="light"` is for paper.
 */
export function LanguageSwitch({ tone = 'dark', className = '' }: { tone?: 'dark' | 'light'; className?: string }) {
  const { lang, setLang } = useI18n();
  const dark = tone === 'dark';
  return (
    <div
      role="group"
      aria-label="Language / ભાષા / भाषा"
      // System font on purpose: "हि" or "ગુ" alone would otherwise download a whole web font.
      style={{ fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif' }}
      className={`inline-flex items-center rounded-full p-1 ${
        dark ? 'bg-night/95 ring-1 ring-gold/55 shadow-[0_8px_20px_-10px_rgba(0,0,0,.8)]' : 'bg-white/50 ring-1 ring-maroon/35'
      } ${className}`}
    >
      {LANGS.map((l) => {
        const active = l === lang;
        return (
          <button
            key={l}
            type="button"
            lang={l}
            aria-pressed={active}
            aria-label={NAMES[l]}
            title={NAMES[l]}
            onClick={() => setLang(l)}
            // h-9 inside a p-1 chip; the ::after extends the hit area to 44px tall.
            className={`relative grid h-9 min-w-12 place-items-center rounded-full px-3 text-[15px] font-semibold leading-none transition-colors duration-300 [font-family:inherit] after:absolute after:inset-x-0 after:-inset-y-1 after:content-[''] ${
              active
                ? dark
                  ? 'bg-[linear-gradient(180deg,#fbe6a2,#d9a93f)] text-night'
                  : 'bg-maroon text-gold-soft'
                : dark
                  ? 'text-cream/80 hover:text-gold-soft'
                  : 'text-maroon/80 hover:text-maroon'
            }`}
          >
            {LABELS[l]}
          </button>
        );
      })}
    </div>
  );
}
