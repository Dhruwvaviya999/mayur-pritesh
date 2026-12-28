import { useEffect, useId, useMemo, useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, Link2, MessageCircle, Trash2 } from 'lucide-react';
import { AbhlaDivider, Ganesh, Toran } from '../assets/svg/ornaments';
import { Jhalar } from '../assets/svg/regal';
import { LanguageSwitch } from '../components/LanguageSwitch';
import { wedding, type Lang } from '../data/wedding';
import { LANGS, dicts, makeFormat, useI18n } from '../i18n';
import { siteRoot } from '../lib/asset';
import { cleanGuestName } from '../lib/guest';
import { copyText, openExternal, toWhatsappNumber, whatsappUrl } from '../lib/share';
import { KEYS, local } from '../lib/storage';

/**
 * Hidden page "/invite-link" for the hosts: type a guest's name, get a personal link
 * (`/?guest=Name&lang=gu`), then copy it or send it straight to WhatsApp.
 * Nothing on the site links here, and nothing is sent anywhere: the short "recent" list
 * lives only in this browser's localStorage.
 */

interface Recent {
  name: string;
  lang: Lang;
  link: string;
}

const MAX_RECENT = 60;

/** Shows the link with the guest's name readable (spaces stay "+"). The copied/sent link stays percent-encoded, which every app opens reliably. */
function readable(url: string): string {
  try {
    return decodeURIComponent(url);
  } catch {
    return url;
  }
}

function readRecent(): Recent[] {
  try {
    const raw = local.get(KEYS.inviteHistory);
    const list: unknown = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(list)) return [];
    return list.filter(
      (r): r is Recent =>
        typeof r === 'object' && r !== null && typeof r.name === 'string' && typeof r.link === 'string' && LANGS.includes(r.lang),
    );
  } catch {
    return [];
  }
}

function buildGuestLink(root: string, name: string, lang: Lang): string {
  const params = new URLSearchParams();
  if (name) params.set('guest', name);
  if (lang !== 'gu') params.set('lang', lang);
  const q = params.toString();
  return `${root}/${q ? `?${q}` : ''}`;
}

export default function InviteLinkPage() {
  const { t } = useI18n();
  const ids = useId();
  const [name, setName] = useState('');
  const [guestLang, setGuestLang] = useState<Lang>('gu');
  const [phone, setPhone] = useState('');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(false);
  const [recent, setRecent] = useState<Recent[]>(readRecent);

  useEffect(() => {
    const prev = document.title;
    document.title = `${t.inviteLink.title} · ${wedding.couples.map((c) => `${c.groom.name.en} & ${c.bride.name.en}`).join(' · ')}`;
    return () => {
      document.title = prev;
    };
  }, [t]);

  const guest = cleanGuestName(name);
  const root = siteRoot(wedding.siteUrl);
  const link = buildGuestLink(root, guest, guestLang);
  const previewHref = buildGuestLink(`${window.location.origin}${import.meta.env.BASE_URL.replace(/\/$/, '')}`, guest, guestLang);

  /** The WhatsApp message is written in the guest's language, not the host's. */
  const message = useMemo(() => {
    const f = makeFormat(guestLang);
    return dicts[guestLang].inviteLink.message({
      guest: guest || f.t.card.guestGeneric,
      couple: f.coupleText(),
      date: f.date(wedding.weddingDate, 'long'),
      link,
    });
  }, [guest, guestLang, link]);

  useEffect(() => {
    setCopied(false);
  }, [link]);

  function remember() {
    if (!guest) return;
    setRecent((list) => {
      const next = [{ name: guest, lang: guestLang, link }, ...list.filter((r) => r.link !== link)].slice(0, MAX_RECENT);
      local.set(KEYS.inviteHistory, JSON.stringify(next));
      return next;
    });
  }

  function requireName(): boolean {
    if (guest) return true;
    setError(true);
    document.getElementById(`${ids}-name`)?.focus();
    return false;
  }

  async function onCopy() {
    if (!requireName()) return;
    const ok = await copyText(link);
    setCopied(ok);
    if (ok) remember();
  }

  function onSend(e: FormEvent) {
    e.preventDefault();
    if (!requireName()) return;
    remember();
    openExternal(whatsappUrl(message, phone ? toWhatsappNumber(phone) : undefined));
  }

  function clearRecent() {
    local.remove(KEYS.inviteHistory);
    setRecent([]);
  }

  const field =
    'w-full rounded-xl border border-gold-deep/45 bg-white px-4 py-3 text-base text-ink outline-none transition focus:border-kumkum focus:ring-2 focus:ring-kumkum/25';
  const label = 'mb-1.5 block text-[0.95em] font-semibold text-maroon';

  return (
    <div className="min-h-dvh">
      <header className="band-wine relative pb-10 pt-[calc(var(--safe-t)+76px)] text-center">
        <div aria-hidden="true" className="absolute inset-x-0 top-[var(--safe-t)]">
          <Toran className="block" />
        </div>
        <Ganesh className="mx-auto size-16 text-gold" accent="#f3dc9b" />
        <h1 className="mt-1 px-4 !font-body !font-semibold text-[clamp(1.7rem,7vw,2.5rem)]">
          <span className="foil">{t.inviteLink.title}</span>
        </h1>
        <p className="mx-auto mb-5 mt-1 max-w-md px-6 text-cream/80">{t.inviteLink.intro}</p>
        <LanguageSwitch />
      </header>

      <main className="band-paper relative px-4 pb-16 pt-16">
        <Jhalar from="wine" />
        <div className="mx-auto max-w-xl">
        <form onSubmit={onSend} className="relative rounded-3xl border border-paper-3 bg-[#fffaf0] p-5 shadow-[0_30px_46px_-36px_rgba(74,13,26,.85)] sm:p-7" noValidate>
          <div>
            <label htmlFor={`${ids}-name`} className={label}>
              {t.inviteLink.guestName}
            </label>
            <input
              id={`${ids}-name`}
              className={field}
              value={name}
              maxLength={60}
              autoComplete="off"
              placeholder={t.inviteLink.guestPlaceholder}
              aria-invalid={error && !guest}
              aria-describedby={error && !guest ? `${ids}-err` : undefined}
              onChange={(e) => {
                setName(e.target.value);
                setError(false);
              }}
            />
            {error && !guest && (
              <p id={`${ids}-err`} role="alert" className="mt-1.5 text-[0.92em] text-kumkum">
                {t.inviteLink.needName}
              </p>
            )}
          </div>

          <fieldset className="mt-5">
            <legend className={label}>{t.inviteLink.language}</legend>
            <div className="grid grid-cols-3 gap-2">
              {LANGS.map((l) => (
                <label
                  key={l}
                  className={`flex min-h-11 cursor-pointer items-center justify-center rounded-xl border px-2 py-2 text-center transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-kumkum/40 ${
                    guestLang === l ? 'border-maroon bg-maroon text-gold-soft' : 'border-gold-deep/45 bg-white text-maroon hover:border-maroon/60'
                  }`}
                >
                  <input type="radio" name="guest-lang" value={l} checked={guestLang === l} onChange={() => setGuestLang(l)} className="sr-only" />
                  <span lang={l}>{dicts[l].inviteLink.langNames[l]}</span>
                </label>
              ))}
            </div>
            <p className="mt-1.5 text-[0.92em] text-ink-soft">{t.inviteLink.linkLanguage(t.inviteLink.langNames[guestLang])}</p>
          </fieldset>

          <div className="mt-5">
            <label htmlFor={`${ids}-phone`} className={label}>
              {t.inviteLink.phone}
            </label>
            <input
              id={`${ids}-phone`}
              className={field}
              value={phone}
              inputMode="tel"
              autoComplete="off"
              placeholder={t.inviteLink.phonePlaceholder}
              onChange={(e) => setPhone(e.target.value.replace(/[^\d+\s-]/g, '').slice(0, 16))}
            />
          </div>

          <AbhlaDivider className="mx-auto my-6 w-48" />

          <div>
            <p className={label}>
              <Link2 aria-hidden="true" className="mr-1 inline size-4 align-[-2px]" />
              {t.inviteLink.link}
            </p>
            <output
              htmlFor={`${ids}-name`}
              lang="en"
              className="block break-all rounded-xl border border-dashed border-gold-deep/70 bg-paper px-4 py-3 text-[0.95rem] text-maroon"
            >
              {readable(link)}
            </output>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <button type="submit" className="btn btn-wine w-full">
              <MessageCircle aria-hidden="true" className="size-5" />
              {t.inviteLink.sendWhatsApp}
            </button>
            <button type="button" onClick={() => void onCopy()} className="btn btn-ink w-full" aria-live="polite">
              {copied ? <Check aria-hidden="true" className="size-5" /> : <Copy aria-hidden="true" className="size-5" />}
              {copied ? t.inviteLink.copied : t.inviteLink.copy}
            </button>
          </div>
          <a
            href={previewHref}
            target="_blank"
            rel="noopener"
            className="mt-3 flex min-h-11 items-center justify-center gap-2 text-[0.95em] font-semibold text-gold-deep underline-offset-4 hover:underline"
          >
            <ExternalLink aria-hidden="true" className="size-4" />
            {t.inviteLink.preview}
          </a>

          <details className="mt-4 rounded-xl bg-paper px-4 py-2 text-[0.95em]">
            <summary className="min-h-11 cursor-pointer py-2.5 font-semibold text-maroon">{t.inviteLink.messagePreview}</summary>
            <pre lang={guestLang} className="whitespace-pre-wrap pb-2 font-[inherit] text-ink/85 [overflow-wrap:anywhere]">
              {message}
            </pre>
          </details>
        </form>

        {recent.length > 0 && (
          <section className="mt-8" aria-labelledby={`${ids}-recent`}>
            <div className="flex items-center justify-between gap-3">
              <h2 id={`${ids}-recent`} className="font-display text-xl leading-[1.6] text-maroon">
                {t.inviteLink.recent} <span className="font-body text-base text-ink-soft">({recent.length})</span>
              </h2>
              <button type="button" onClick={clearRecent} className="inline-flex min-h-11 items-center gap-1.5 px-2 text-[0.92em] text-ink-soft hover:text-kumkum">
                <Trash2 aria-hidden="true" className="size-4" />
                {t.inviteLink.clearRecent}
              </button>
            </div>
            <ul className="mt-2 divide-y divide-paper-3 rounded-2xl border border-paper-3 bg-[#fffaf0]">
              {recent.map((r) => (
                <li key={r.link} className="flex items-center justify-between gap-3 px-4 py-2.5">
                  <span className="min-w-0">
                    <span className="block truncate text-ink">{r.name}</span>
                    <span className="text-[0.85em] text-ink-soft">{t.inviteLink.langNames[r.lang]}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setName(r.name);
                      setGuestLang(r.lang);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="min-h-11 shrink-0 rounded-full px-3 text-[0.95em] font-semibold text-maroon hover:bg-paper-2"
                  >
                    {t.inviteLink.reuse}
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}

        <p className="mt-8 text-center text-[0.9em] text-ink-soft">{t.inviteLink.hint}</p>
        </div>
      </main>
    </div>
  );
}
