import type { Lang } from '../data/wedding';

export type { Lang };

export const LANGS: Lang[] = ['gu', 'hi', 'en'];

/** Sections of the details page, in page order. */
export type SectionId =
  | 'hero'
  | 'invitation'
  | 'dates'
  | 'families'
  | 'events'
  | 'venue'
  | 'mameru'
  | 'blessings'
  | 'family'
  | 'gallery'
  | 'contact';

export interface InviteMessageData {
  guest: string;
  couple: string;
  date: string;
  link: string;
}

/**
 * Every UI string, in one typed shape. A key missing from gu.ts, hi.ts or en.ts
 * is a TypeScript error, so the three languages can never drift apart.
 */
export interface Dict {
  /** Name of the language in its own script. */
  langName: string;
  meta: {
    title: (couple: string) => string;
    description: (couple: string, date: string, venue: string) => string;
  };
  common: {
    shubhVivah: string;
    weekdays: [string, string, string, string, string, string, string];
    months: [string, string, string, string, string, string, string, string, string, string, string, string];
    /** Formats a 24h time. `h12` is already 1–12 and `mm` already localised. */
    time: (h24: number, h12: string, mm: string) => string;
    /** Joins two formatted times, e.g. "7:00 PM to 10:00 PM". */
    timeRange: (from: string, to: string) => string;
    close: string;
    loading: string;
    dayN: (n: string) => string;
  };
  card: {
    /** The call to action under the lamp on the opening page. */
    open: string;
    /** One small line under it that says what a tap does. */
    openHint: string;
    /** Shown in its place once the lamp is lit. */
    welcome: string;
    guestGeneric: string;
    greeting: string;
    /** Greeting without an honorific, for a guest name that already has one (e.g. "શ્રી ..."). */
    dear: string;
    kuldevi: string;
  };
  /** The dock at the bottom of the details page: short one-word labels. */
  nav: {
    /** Accessible name of the dock. */
    label: string;
    top: string;
    events: string;
    venue: string;
    contact: string;
    language: string;
  };
  hero: {
    countdownTitle: string;
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
    todayTitle: string;
    thankYouTitle: string;
    thankYouText: string;
    scroll: string;
    /** Small word joining the two names, e.g. "with". */
    with: string;
    /** Heading over the two big dates. */
    datesTitle: string;
    /** Small link on each date stub: jumps to that day's programme. */
    seeDay: string;
  };
  poem: {
    heading: string;
  };
  families: {
    heading: string;
    subheading: string;
    bride: string;
    groom: string;
    /** The side label over one bride's family when there are several weddings, e.g. "કન્યા પક્ષ · પૂજા". */
    brideOf: (name: string) => string;
    parents: string;
    village: string;
    residence: string;
    /** "હનાત પરિવાર" / "The Hanat Family": a family's name from its surname. */
    familyOf: (surname: string) => string;
  };
  events: {
    heading: string;
    subheading: string;
    /** The tag on the Hast Melap, the ceremony the countdown runs to. */
    main: string;
    venue: string;
    addToCalendar: string;
    google: string;
    ics: string;
    calendarTitle: (couple: string, dayLabel: string) => string;
    calendarDetails: string;
  };
  venue: {
    heading: string;
    subheading: string;
    openInMaps: string;
    mapTitle: (place: string) => string;
    loadingMap: string;
    address: string;
    /** Link that opens turn-by-turn directions to the venue. */
    directions: string;
    /** Label over the strip that shows the way from the home to the hall. */
    route: string;
  };
  blessings: {
    heading: string;
    subheading: string;
  };
  familyList: {
    heading: string;
    subheading: string;
    /** Heading over the young ones who welcome the guests ("લિ. સ્વાગતોત્સુક"). */
    welcomers: string;
  };
  gallery: {
    heading: string;
    subheading: string;
    photoAlt: (n: string) => string;
  };
  contact: {
    heading: string;
    subheading: string;
    call: (number: string) => string;
    whatsapp: string;
    /** The message the WhatsApp button starts with. */
    whatsappText: string;
  };
  footer: {
    /** The maker's credit, e.g. "Made with ♥ by Dhruw". `\uFE0E` after the heart keeps it a text glyph, not an emoji. */
    madeBy: (name: string) => string;
    /** Footer link back to the opening card ("/"). */
    backToCard: string;
    /** The button that rains marigold petals over the page. */
    shower: string;
  };
  music: {
    play: string;
    pause: string;
    unavailable: string;
  };
  inviteLink: {
    title: string;
    intro: string;
    guestName: string;
    guestPlaceholder: string;
    language: string;
    phone: string;
    phonePlaceholder: string;
    link: string;
    copy: string;
    copied: string;
    sendWhatsApp: string;
    preview: string;
    message: (d: InviteMessageData) => string;
    hint: string;
    needName: string;
    recent: string;
    clearRecent: string;
    linkLanguage: (name: string) => string;
    langNames: Record<Lang, string>;
    reuse: string;
    messagePreview: string;
  };
  print: {
    scanSite: string;
    scanMap: string;
    savePdf: string;
    contact: string;
    /** Joins the bride's and groom's names on the printed invitation, e.g. "સંગ" / "&". */
    with: string;
  };
  dev: {
    missingList: (what: string) => string;
  };
}
