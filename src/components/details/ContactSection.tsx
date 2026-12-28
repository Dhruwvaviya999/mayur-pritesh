import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { Rule } from '../../assets/svg/regal';
import { wedding } from '../../data/wedding';
import { useI18n } from '../../i18n';
import { prettyPhone, toWhatsappNumber, whatsappUrl } from '../../lib/share';
import { Band, Reveal, SectionTitle } from './common';

/** "નિમંત્રક": who invites, their address, and one tap to call or to write on WhatsApp. */
export function ContactSection() {
  const { t, L, num } = useI18n();
  const { names, address, phones } = wedding.inviter;
  return (
    <Band id="contact" tone="paper" from="wine">
      <SectionTitle id="contact" tone="paper" title={t.contact.heading} subtitle={t.contact.subheading} />
      <Reveal className="contact-card">
        <ul className="space-y-0.5">
          {names.map((name) => (
            <li key={name.en} className="text-balance font-display text-[clamp(1.3rem,5.4vw,1.75rem)] leading-[1.55] text-maroon">
              {L(name)}
            </li>
          ))}
        </ul>
        <Rule className="mx-auto my-4 w-40 text-gold-deep" />
        <p className="mx-auto flex max-w-[26rem] items-start justify-center gap-2 text-pretty">
          <MapPin aria-hidden="true" className="mt-[0.3em] size-[1.1em] shrink-0 text-kumkum" strokeWidth={1.8} />
          <span>{L(address)}</span>
        </p>
        {phones.map((phone) => {
          const full = toWhatsappNumber(phone);
          return (
            <div key={phone} className="mt-6 flex flex-wrap justify-center gap-2.5">
              <a className="btn btn-wine" href={`tel:+${full}`}>
                <Phone aria-hidden="true" className="size-[1.1em]" strokeWidth={1.8} />
                {t.contact.call(num(prettyPhone(phone)))}
              </a>
              <a className="btn btn-ink" href={whatsappUrl(t.contact.whatsappText, full)} target="_blank" rel="noopener noreferrer">
                <MessageCircle aria-hidden="true" className="size-[1.1em]" strokeWidth={1.8} />
                {t.contact.whatsapp}
              </a>
            </div>
          );
        })}
      </Reveal>
    </Band>
  );
}
