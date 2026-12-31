import { useEffect, useState } from 'react';
import { Printer } from 'lucide-react';
import QRCode from 'qrcode';
import { Link, useSearchParams } from 'react-router-dom';
import { ClosingPage, type QrSet } from '../components/print/ClosingPage';
import { CoverPage } from '../components/print/CoverPage';
import { DayPage } from '../components/print/DayPage';
import { InvitePage } from '../components/print/InvitePage';
import { OgImage } from '../components/print/OgImage';
import { mapsLink, wedding, type Lang } from '../data/wedding';
import { I18nProvider, LANGS, isLang, useI18n } from '../i18n';
import { siteRoot } from '../lib/asset';
import { setBothDays } from '../lib/days';

/**
 * Route "/print?lang=gu|hi|en": the square pages (210 × 210 mm) for the PDF.
 *   default            five pages: cover, invitation, day 1, day 2, closing (guests invited to both days)
 *   &days=wedding      four pages: the day 1 programme is left out (guests invited to the wedding only)
 * `npm run build:pdf` prints these with Playwright into docs/; Ctrl+P / "Save as PDF" gives the same result.
 * "/print?og=1" renders the 1200 × 630 share image instead.
 */
export default function PrintPage() {
  const [params] = useSearchParams();
  const q = params.get('lang');
  const lang: Lang = isLang(q) ? q : 'gu';
  const og = params.get('og') === '1';
  const weddingOnly = params.get('days') === 'wedding';
  return (
    <I18nProvider forced={lang} key={`${lang}-${weddingOnly ? 'wedding' : 'all'}`}>
      <div lang={lang} className={og ? '' : 'pp-root'}>
        {og ? <OgImage /> : <PrintDocument weddingOnly={weddingOnly} />}
      </div>
    </I18nProvider>
  );
}

const QR_OPTS = { type: 'svg' as const, margin: 0, errorCorrectionLevel: 'M' as const, color: { dark: '#4A0D1A', light: '#FFFAF0' } };

const LANG_LABEL: Record<Lang, string> = { gu: 'ગુજરાતી', hi: 'हिन्दी', en: 'English' };

function PrintDocument({ weddingOnly }: { weddingOnly: boolean }) {
  const { t, lang, coupleShort } = useI18n();
  const variant = weddingOnly ? '&days=wedding' : '';
  const [qr, setQr] = useState<QrSet | null>(null);
  const [fonts, setFonts] = useState(false);

  // The QR code opens the same invitation as the PDF: the wedding only, or both days.
  const siteParams = new URLSearchParams();
  if (lang !== 'gu') siteParams.set('lang', lang);
  setBothDays(siteParams, !weddingOnly);
  const siteQuery = siteParams.toString();
  const siteLink = `${siteRoot(wedding.siteUrl)}/${siteQuery ? `?${siteQuery}` : ''}`;

  useEffect(() => {
    let alive = true;
    void Promise.all([QRCode.toString(siteLink, QR_OPTS), QRCode.toString(mapsLink(wedding.venues.hall), QR_OPTS)]).then(([site, map]) => {
      if (alive) setQr({ site, map });
    });
    void document.fonts.ready.then(() => alive && setFonts(true));
    return () => {
      alive = false;
    };
  }, [siteLink]);

  useEffect(() => {
    const prev = document.title;
    document.title = `${t.meta.title(coupleShort())}`;
    return () => {
      document.title = prev;
    };
  }, [t, coupleShort]);

  const [day1, day2] = wedding.days;

  return (
    <div id="print-doc" data-ready={qr && fonts ? 'true' : 'false'}>
      <div className="no-print sticky top-0 z-10 flex flex-wrap items-center justify-center gap-3 border-b border-gold/40 bg-night/95 px-4 py-3 text-cream backdrop-blur">
        <button type="button" onClick={() => window.print()} className="btn btn-gold !min-h-10 !py-1.5 !text-sm">
          <Printer aria-hidden="true" className="size-4" />
          {t.print.savePdf}
        </button>
        <nav className="flex gap-1 text-sm" aria-label="Language">
          {LANGS.map((l) => (
            <Link
              key={l}
              to={`/print?lang=${l}${variant}`}
              lang={l}
              aria-current={l === lang ? 'page' : undefined}
              className={`rounded-full px-3 py-1.5 transition-colors ${l === lang ? 'bg-gold text-night' : 'text-cream/85 hover:bg-gold/15 hover:text-gold-soft'}`}
            >
              {LANG_LABEL[l]}
            </Link>
          ))}
        </nav>
      </div>

      <CoverPage />
      <InvitePage />
      {!weddingOnly && day1 && <DayPage day={day1} index={0} label="3" />}
      {day2 && <DayPage day={day2} index={1} label={weddingOnly ? '3' : '4'} showDayNo={!weddingOnly} />}
      <ClosingPage qr={qr} label={weddingOnly ? '4' : '5'} />
    </div>
  );
}
