import { LotusArt } from '../../assets/svg/botanicals';
import { Ganesh, Kalash } from '../../assets/svg/ornaments';
import { Fragment } from 'react';
import { wedding, type Couple, type Person } from '../../data/wedding';
import { useI18n } from '../../i18n';
import { FadeIn, Hairline, SECTION, SectionHeading, TEXT_COL } from './common';

/**
 * A guest name that already carries an honorific ("શ્રી રમેશભાઈ", "Shri Ramesh", "Mrs. Patel"):
 * the greeting then drops its own "શ્રી" (same rule as the landing page).
 */
const HONORIFIC = /^\s*(?:શ્રી|श्री|(?:shri|shree|sri|smt|mr|mrs|ms|dr)(?:\.|\s|$))/i;

/** A name set large in forest (script in English), the honorific a touch smaller. */
function BigName({ person, small }: { person: Person; small: boolean }) {
  const { L, lang } = useI18n();
  const en = lang === 'en';
  const prefix = L(person.prefix);
  const size = small
    ? en
      ? 'font-script text-[clamp(3rem,14vw,4.2rem)] leading-[1.15] md:text-[3.5rem]'
      : 'font-display text-[clamp(2.1rem,10vw,3rem)] leading-[1.45] md:text-[2.5rem]'
    : en
      ? 'font-script text-[clamp(3.6rem,17vw,5.2rem)] leading-[1.15]'
      : 'font-display text-[clamp(2.45rem,11.6vw,3.6rem)] leading-[1.45]';
  return (
    <p className={`text-forest ${size}`}>
      {prefix && <span className="text-[0.66em]">{prefix} </span>}
      {L(person.name)}
    </p>
  );
}

/** One wedding as the card sets it: the groom, "શુભ વિવાહ", the bride, and her parents beneath in rosewine. */
function CoupleBlock({ couple, small }: { couple: Couple; small: boolean }) {
  const { t, L, lang } = useI18n();
  const en = lang === 'en';
  return (
    <div>
      <BigName person={couple.groom} small={small} />
      <p className="mx-auto my-2 w-44 sm:my-3">
        <Hairline>
          <span className={`shrink-0 text-gold-deep ${en ? 'caps-spaced font-latin text-[0.8rem] font-semibold' : 'font-display text-[1.05rem] leading-[1.7]'}`}>
            {t.common.shubhVivah}
          </span>
        </Hairline>
      </p>
      <BigName person={couple.bride} small={small} />
      <p
        className={`mx-auto mt-2 max-w-[19.5rem] text-balance text-rosewine ${
          en ? 'font-latin text-[1.12rem] italic leading-[1.45]' : 'font-body text-[clamp(0.94rem,3.6vw,1.02rem)] leading-[1.8]'
        }`}
      >
        {en ? L(couple.brideParentage) : `(${L(couple.brideParentage)})`}
      </p>
    </div>
  );
}

/** Small gold corner bracket of the printed card. */
function Corner({ className }: { className: string }) {
  return (
    <span aria-hidden="true" className={`pointer-events-none absolute size-5 border-gold/50 sm:size-6 ${className}`}>
      <span className="absolute -left-[3px] -top-[3px] block size-1.5 rotate-45 bg-gold" />
    </span>
  );
}

/**
 * The heart of the kankotri: blessing, both parents, the two names joined by "સંગે", and the
 * request to come. Laid out like the printed card: a fine gold frame, the mangal kalash
 * parting its top edge, corner brackets and everything centred.
 */
function Kankotri() {
  const { t, L, lang } = useI18n();
  const en = lang === 'en';
  const { invitation, couples, hostFamily } = wedding;
  const many = couples.length > 1;
  return (
    <FadeIn className={`relative mx-auto mt-16 sm:mt-20 ${many ? 'max-w-[36rem] md:max-w-[52rem]' : 'max-w-[36rem]'}`}>
      <div className="relative bg-ivory/70 px-5 pb-12 pt-14 text-center xs:px-7 sm:px-12 sm:pb-14 sm:pt-16">
        {/* frame: sides, a top edge parted by the kalash, a bottom edge parted by three beads */}
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 border-x border-gold/55" />
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 flex -translate-y-1/2 items-center">
          <span className="h-px flex-1 bg-gold/55" />
          <Kalash className="mx-3 h-12 w-10 shrink-0" />
          <span className="h-px flex-1 bg-gold/55" />
        </span>
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-1/2 items-center">
          <span className="h-px flex-1 bg-gold/55" />
          <span className="mx-3 flex items-center gap-1.5">
            <span className="block size-1 rotate-45 bg-gold/80" />
            <span className="block size-2 rotate-45 border border-gold" />
            <span className="block size-1 rotate-45 bg-gold/80" />
          </span>
          <span className="h-px flex-1 bg-gold/55" />
        </span>
        <Corner className="left-2 top-2 border-l border-t" />
        <Corner className="right-2 top-2 rotate-90 border-l border-t" />
        <Corner className="bottom-2 right-2 rotate-180 border-l border-t" />
        <Corner className="bottom-2 left-2 -rotate-90 border-l border-t" />

        {/* the verse that heads the card's invitation page */}
        <p
          className={`mx-auto max-w-[30rem] text-balance text-rosewine ${
            en ? 'font-latin text-[1.22rem] italic leading-[1.5]' : 'font-display text-[clamp(1.02rem,4vw,1.2rem)] leading-[1.9]'
          }`}
        >
          {L(invitation.verse)}
        </p>

        <Hairline diamond className="mx-auto my-6 w-28 sm:my-7" />

        <p
          className={`mx-auto max-w-[30rem] text-balance text-ink/80 ${
            en ? 'font-latin text-[1.2rem] leading-[1.55]' : 'font-body text-[clamp(1rem,3.9vw,1.12rem)] leading-[1.9]'
          }`}
        >
          {L(invitation.request)}
          <br />
          {L(invitation.hostParentage)}
        </p>

        <div className={`mt-8 grid gap-y-9 sm:mt-10 ${many ? 'md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:gap-x-8' : ''}`}>
          {couples.map((c, i) => (
            <Fragment key={c.id}>
              {i > 0 && (
                <span aria-hidden="true" className="mx-auto flex w-40 items-center md:h-full md:w-auto md:flex-col">
                  <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/70 md:h-auto md:w-px md:bg-gradient-to-b" />
                  <span className="mx-2 block size-1.5 rotate-45 bg-gold md:mx-0 md:my-2" />
                  <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/70 md:h-auto md:w-px md:bg-gradient-to-t" />
                </span>
              )}
              <CoupleBlock couple={c} small={many} />
            </Fragment>
          ))}
        </div>

        <Hairline diamond className="mx-auto mt-8 w-44 sm:mt-10" />
        <p
          className={`mx-auto mt-6 max-w-[34rem] text-pretty text-ink/85 ${
            en ? 'font-latin text-[1.2rem] leading-[1.55]' : 'font-body text-[clamp(1rem,3.9vw,1.12rem)] leading-[1.9]'
          }`}
        >
          {L(invitation.blessingAsk)}
        </p>
        <p className={`mt-4 text-gold-deep ${en ? 'caps-spaced font-latin text-[0.8rem] font-semibold' : 'font-ui text-[0.92rem]'}`}>
          {t.families.familyOf(L(hostFamily.surname))}
        </p>
      </div>
    </FadeIn>
  );
}

/** "સ્નેહી શ્રી": the invocations around Ganesh, the shloka, the greeting and poem, then the card itself. */
export function PoemSection({ guest }: { guest: string }) {
  const { t, L, lines, lang } = useI18n();
  const en = lang === 'en';
  const [first, ...rest] = wedding.invocations;
  const half = Math.ceil(rest.length / 2);
  const left = rest.slice(0, half);
  const right = rest.slice(half);
  const meaning = L(wedding.shloka.meaning);
  const invClass = `text-rosewine ${en ? 'font-latin text-[1.1rem] leading-[1.6]' : 'font-body text-[clamp(0.95rem,3.6vw,1.04rem)] leading-[1.85]'}`;

  const greet = HONORIFIC.test(guest) ? t.card.dear : t.poem.heading;
  const title = guest ? (
    <>
      {greet}{' '}
      <span className="whitespace-nowrap font-script font-normal normal-case tracking-normal text-rosewine [font-size:1.15em]">{guest}</span>
    </>
  ) : (
    t.card.guestGeneric
  );

  return (
    <section id="invitation" aria-labelledby="invitation-title" className={`${SECTION} wash-b fade-t fade-b overflow-hidden`}>
      <LotusArt ring={false} className="pointer-events-none absolute bottom-[3%] left-[1%] hidden w-[190px] opacity-95 lg:block xl:left-[4%] xl:w-[240px]" />
      <LotusArt ring={false} className="pointer-events-none absolute bottom-[3%] right-[1%] hidden w-[190px] -scale-x-100 opacity-95 lg:block xl:right-[4%] xl:w-[240px]" />

      <div className="relative text-center">
        {/* Invocations around Ganesh: flanking him on wide screens, stacked under him on phones. */}
        <FadeIn className="mx-auto max-w-[50rem]">
          <div className="grid items-center md:grid-cols-[1fr_auto_1fr] md:gap-x-8">
            <div className="order-2 md:order-1 md:text-right">
              {left.map((inv) => (
                <p key={inv.en} className={invClass}>
                  {L(inv)}
                </p>
              ))}
            </div>
            <div className="order-1 flex flex-col items-center md:order-2">
              <Ganesh className="size-20 text-gold sm:size-24" accent="#C29A45" />
              {first && <p className={`mt-2 ${invClass}`}>{L(first)}</p>}
            </div>
            <div className="order-3 md:text-left">
              {right.map((inv) => (
                <p key={inv.en} className={invClass}>
                  {L(inv)}
                </p>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* The shloka, set like verse; its meaning beneath in Hindi and English. */}
        <FadeIn className={`${TEXT_COL} mt-9 sm:mt-10`}>
          <div lang={lang} className={`text-rosewine ${en ? 'font-latin text-[1.28rem] italic leading-[1.55]' : 'font-display text-[clamp(1.08rem,4.3vw,1.32rem)] leading-[1.95]'}`}>
            {lines(wedding.shloka.lines).map((line) => (
              <p key={line} className="poem-line">
                {line}
              </p>
            ))}
          </div>
          {meaning && (
            <p
              className={`mx-auto mt-3 max-w-[30rem] text-pretty text-ink/65 ${
                en ? 'font-latin text-[1.08rem] italic leading-[1.5]' : 'font-body text-[0.95rem] leading-[1.8]'
              }`}
            >
              {meaning}
            </p>
          )}
        </FadeIn>

        {/* The greeting is the section heading; the poem reads as the letter's opening. */}
        <div className={`${TEXT_COL} mt-16 sm:mt-20`}>
          <SectionHeading id="invitation" title={title} className="!mb-7 sm:!mb-9" />
          <FadeIn>
            <div className={`text-ink/85 ${en ? 'space-y-3 font-latin text-[1.22rem] leading-[1.5]' : 'space-y-1.5 font-body text-[clamp(1rem,3.95vw,1.16rem)] leading-[1.85]'}`}>
              {lines(wedding.poem).map((line, i) =>
                line ? (
                  <p key={line} className="poem-line">
                    {line}
                  </p>
                ) : (
                  <span key={`gap-${i}`} aria-hidden="true" className="block h-3" />
                ),
              )}
            </div>
          </FadeIn>
        </div>

        <Kankotri />
      </div>
    </section>
  );
}
