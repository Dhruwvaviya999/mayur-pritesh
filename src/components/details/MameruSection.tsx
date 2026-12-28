import { EventGlyph } from '../../assets/svg/eventIcons';
import { AbhlaDivider } from '../../assets/svg/ornaments';
import { Rule } from '../../assets/svg/regal';
import { wedding, type CardPiece } from '../../data/wedding';
import { useI18n } from '../../i18n';
import { Band, Reveal, TEXT_COL } from './common';

/** The names under "મીઠો ટહુકો", each on its own little tag. */
function Signature({ text }: { text: string }) {
  const names = text
    .split(/,\s*/)
    .map((s) => s.trim())
    .filter(Boolean);
  return (
    <ul className="mt-6 flex flex-wrap justify-center gap-2">
      {names.map((name) => (
        <li key={name} className="name-tag">
          {name}
        </li>
      ))}
    </ul>
  );
}

function Piece({ piece, first }: { piece: CardPiece; first: boolean }) {
  const { L, lines, lang } = useI18n();
  const feature = piece.id === 'mosal';
  const Title = first ? 'h2' : 'h3';
  const titleSize = lang === 'en' ? 'text-[clamp(1.7rem,6.6vw,2.4rem)] leading-[1.2]' : 'text-[clamp(1.8rem,7.4vw,2.6rem)] leading-[1.45]';

  if (feature) {
    // The mosal's welcome: who brings the mameru. The one dark card on this paper band.
    return (
      <Reveal className="mosal-card">
        <span aria-hidden="true" className="mosal-medal">
          <EventGlyph icon="mameru" className="size-9" />
        </span>
        <Title id={`mameru-${piece.id}-title`} className={`font-display ${titleSize}`}>
          <span className="foil">{L(piece.title)}</span>
        </Title>
        <Rule className="mx-auto mb-4 mt-1 w-36 text-gold" />
        <div className="space-y-2 text-pretty text-cream/90">
          {lines(piece.lines).map((line, i) => (
            <p key={line} className={i < 2 ? `text-gold-soft ${lang === 'en' ? 'italic' : ''}` : ''}>
              {line}
            </p>
          ))}
        </div>
      </Reveal>
    );
  }

  return (
    <Reveal>
      <Title id={`mameru-${piece.id}-title`} className={`font-display text-maroon ${titleSize}`}>
        {L(piece.title)}
      </Title>
      <AbhlaDivider className={`mx-auto block h-auto w-[min(13rem,64%)] ${lang === 'en' ? 'mt-3' : 'mt-1'}`} />
      <div className={`mt-5 space-y-1.5 text-pretty ${lang === 'en' ? 'italic' : ''}`}>
        {lines(piece.lines).map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
      {piece.signature && <Signature text={L(piece.signature)} />}
    </Reveal>
  );
}

/**
 * The card's third page: the humble request, the mosal's welcome (who brings the mameru) and
 * the sisters' "sweet call" with their names. Hidden while the list is empty.
 */
export function MameruSection() {
  const pieces = wedding.mameru;
  const first = pieces[0];
  if (!first) return null;
  return (
    <Band id="mameru" tone="paper" from="wine" labelledBy={`mameru-${first.id}-title`}>
      <div className={`${TEXT_COL} space-y-14 text-center sm:space-y-16`}>
        {pieces.map((piece, i) => (
          <Piece key={piece.id} piece={piece} first={i === 0} />
        ))}
      </div>
    </Band>
  );
}
