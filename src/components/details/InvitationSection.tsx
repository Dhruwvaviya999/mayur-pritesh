import { AbhlaDivider, Kalash } from '../../assets/svg/ornaments';
import { ArchFrame, Rings, Rule } from '../../assets/svg/regal';
import { wedding, type Couple } from '../../data/wedding';
import { useI18n } from '../../i18n';
import { HONORIFIC } from '../Landing';
import { Band, Reveal, TEXT_COL } from './common';
import { Named } from './Hero';

/** Splits the poem into verses at its empty lines. */
function stanzas(lines: string[]): string[][] {
  const out: string[][] = [[]];
  for (const line of lines) {
    if (line.trim() === '') out.push([]);
    else out[out.length - 1]?.push(line);
  }
  return out.filter((s) => s.length > 0);
}

/** One wedding in its own arched window: the groom, the bride and whose daughter she is. */
function Jharokha({ couple }: { couple: Couple }) {
  const { t, L } = useI18n();
  return (
    <div className="jharokha">
      <ArchFrame className="text-gold-deep/70" fill="#fffaf0" />
      <ArchFrame cusped className="jharokha-inner text-gold/70" />
      <div className="jharokha-in">
        <Named person={couple.groom} className="jharokha-name text-kumkum" />
        <Rule className="jharokha-with text-gold-deep">
          <Rings className="h-[1.1em] w-auto shrink-0" />
        </Rule>
        <Named person={couple.bride} className="jharokha-name text-maroon" />
        <p className="jharokha-of">{L(couple.brideParentage)}</p>
        <span className="sr-only">{t.hero.with}</span>
      </div>
    </div>
  );
}

/**
 * The letter itself, on paper: the greeting to the guest, the welcome to the gods, the card's
 * verse, and then the kankotri proper: who invites, whose weddings, and the request to come.
 */
export function InvitationSection({ guest }: { guest: string }) {
  const { t, L, lines, lang } = useI18n();
  const inv = wedding.invitation;
  const greet = HONORIFIC.test(guest) ? t.card.dear : t.card.greeting;
  const verses = stanzas(lines(wedding.poem));

  return (
    <Band id="invitation" tone="paper" from="wine">
      <div className={`${TEXT_COL} text-center`}>
        {/* ---- the greeting ---- */}
        <Reveal>
          {guest && <p className="mb-1 font-semibold text-kumkum">{greet}</p>}
          <h2
            id="invitation-title"
            className={`text-balance font-display text-maroon ${
              lang === 'en' ? 'text-[clamp(1.9rem,7.4vw,2.8rem)] leading-[1.2]' : 'text-[clamp(1.9rem,8vw,2.9rem)] leading-[1.45]'
            }`}
          >
            {guest || t.card.guestGeneric}
          </h2>
          <AbhlaDivider className={`mx-auto block h-auto w-[min(15rem,70%)] ${lang === 'en' ? 'mt-3' : 'mt-1'}`} />
        </Reveal>

        {/* ---- the welcome to the gods, between two kalash as on the card ---- */}
        <Reveal className="mt-8 flex items-center justify-center gap-3 sm:gap-5">
          <Kalash className="h-14 w-auto shrink-0 sm:h-16" />
          <p className="max-w-[27rem] text-balance font-semibold leading-[1.7] text-gold-deep">
            {lines(wedding.shloka.lines).map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
          <Kalash className="h-14 w-auto shrink-0 sm:h-16" />
        </Reveal>

        {/* ---- the verse ---- */}
        <div className="mt-9 space-y-5">
          {verses.map((verse, i) => (
            <Reveal key={verse[0]} delay={i * 0.05} className={`text-pretty ${i === 0 ? 'text-ink-soft' : 'text-[1.06em] text-ink'} ${lang === 'en' ? 'italic' : ''}`}>
              {verse.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </Reveal>
          ))}
        </div>
      </div>

      {/* ---- the kankotri ---- */}
      <Reveal className="letter mx-auto mt-12 w-full max-w-[46rem] text-center">
        <span aria-hidden="true" className="letter-edge" />
        <p className={`mx-auto max-w-[30rem] text-balance font-display text-kumkum ${lang === 'en' ? 'text-[1.25rem] italic leading-[1.4]' : 'text-[clamp(1.12rem,4.6vw,1.4rem)] leading-[1.7]'}`}>
          {L(inv.verse)}
        </p>
        <Rule className="mx-auto my-5 w-40 text-gold-deep" />
        <p className="mx-auto max-w-[34rem] text-pretty">{L(inv.request)}</p>
        <p className="mx-auto mt-2 max-w-[34rem] text-pretty font-semibold text-maroon">{L(inv.hostParentage)}</p>

        <div className="jharokha-pair">
          {wedding.couples.map((c) => (
            <Jharokha key={c.id} couple={c} />
          ))}
        </div>

        <p className="mx-auto max-w-[36rem] text-pretty text-ink/90">{L(inv.blessingAsk)}</p>
      </Reveal>
    </Band>
  );
}
