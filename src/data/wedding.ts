/**
 * ============================================================================
 *  WEDDING DATA: the ONE file to edit for names, dates, venues and contacts.
 * ============================================================================
 *
 *  Every wedding-specific fact lives here, in all three languages:
 *    gu = Gujarati (default; the printed card's text, kept as printed)
 *    hi = Hindi    (natural, simple Hindi, written from the Gujarati card)
 *    en = English  (written from the Gujarati card)
 *
 *  This site is the groom's side (Dubariya family) invitation for TWO weddings on the
 *  same days: the brothers Mayur and Pritesh. `couples` holds one entry per wedding and
 *  the pages lay out as many as are listed.
 *
 *  UI wording (buttons, section headings, labels) lives in src/i18n/.
 *
 *  Search this file for "TODO(verify" to find everything that should be checked with
 *  the family before the link is sent to guests.
 *
 *  Paths (music, photos) are relative to the site root, without a leading slash.
 *  Put the files in /public.
 */

export type Lang = 'gu' | 'hi' | 'en';
export type L10n = Record<Lang, string>;
export type L10nLines = Record<Lang, string[]>;

export type EventIcon =
  | 'chandla'
  | 'lagan'
  | 'ganesh'
  | 'mandap'
  | 'mameru'
  | 'bhojan'
  | 'dandiya'
  | 'aagman'
  | 'samaiyu'
  | 'hastmelap';

export interface WeddingEvent {
  id: string;
  /** 24-hour IST time, "HH:MM". Always set (it orders the day), even when `timeText` is shown instead. */
  time: string;
  /** Optional end time, "HH:MM". */
  endTime?: string;
  /** Shown instead of the clock time when the card gives no hour, e.g. "સવારે શુભ ચોઘડીયે". */
  timeText?: L10n;
  icon: EventIcon;
  /** Event name exactly as printed on the card (gu), plus hi/en. */
  name: L10n;
  /** Short note printed next to the time, if any. */
  note?: L10n;
  /** One-line explanation shown under the event (written for the site, not from the card). */
  about: L10n;
}

export interface Venue {
  id: 'residence' | 'hall';
  /** Small label above the name, e.g. the card's "શુભ લગ્ન સ્થળ". */
  label: L10n;
  name: L10n;
  address: L10n;
  /** Short form used on the card and in the PDF. */
  short: L10n;
  /** Text Google Maps should search for. */
  mapQuery: string;
  /** Optional exact pin, e.g. a https://maps.app.goo.gl/... link. Overrides mapQuery for the "Open in Maps" button. */
  mapsUrl?: string;
}

export interface Day {
  id: string;
  /** "YYYY-MM-DD" */
  date: string;
  title: L10n;
  /** Hindu calendar date as printed on the card. */
  tithi: L10n;
  venue: Venue['id'];
  /** Used for "Add to calendar". ISO 8601 with the +05:30 offset. */
  calendar: { start: string; end: string };
  events: WeddingEvent[];
}

export interface Person {
  prefix: L10n;
  name: L10n;
}

/** A short piece from the card: a heading, its lines (verse or names) and, optionally, who it is from. */
export interface CardPiece {
  id: string;
  title: L10n;
  lines: L10nLines;
  /** e.g. the sisters' names under "મીઠો ટહુકો". */
  signature?: L10n;
}

export interface Family {
  surname: L10n;
  father: L10n;
  mother: L10n;
  village: L10n;
  /** Where the family lives now. Left out when the card does not say. */
  residence?: L10n;
}

/** One wedding: a son of the host family and his bride. */
export interface Couple {
  id: string;
  groom: Person;
  bride: Person;
  /** The bride's parents, as the card prints them under her name. */
  brideParentage: L10n;
  brideFamily: Family;
}

export interface WeddingConfig {
  siteUrl: string;
  /** The weddings on this invitation, in the card's order. */
  couples: Couple[];
  /** The inviting family (the grooms' side). */
  hostFamily: Family;
  kuldevi: L10n;
  invocations: L10n[];
  shloka: { lines: L10nLines; meaning: L10n };
  invitation: {
    heading: L10n;
    /** The card's cover line, above "લગ્નોત્સવ". */
    tagline: L10n;
    /** The verse at the head of the invitation page. */
    verse: L10n;
    request: L10n;
    /** The host parents' line that leads into the grooms' names. */
    hostParentage: L10n;
    /** The paragraph after the names: the day, and the request to come. */
    blessingAsk: L10n;
  };
  countdownTarget: string;
  celebrationEnds: string;
  weddingDate: string;
  /** Town of the wedding venue, for share previews. */
  venueTown: L10n;
  venues: Record<Venue['id'], Venue>;
  days: Day[];
  inviter: { names: L10n[]; address: L10n; phones: string[] };
  poem: L10nLines;
  /** મોસાળ: pieces from the card's third page, shown above the blessings. */
  mameru: CardPiece[];
  blessings: L10n[];
  /** "લિ. સ્નેહાધિન": the family's couples, husband then wife, in the card's order. */
  hosts: [L10n, L10n][];
  /** "લિ. સ્વાગતોત્સુક": the young ones who welcome the guests. */
  welcomers: L10n[];
  /** The line that closes the family list on the card. */
  familyClosing: L10n;
  /** The verse and the welcome line from the card's last strip, shown in the footer. */
  farewell: { lines: L10nLines; welcome: L10n };
  /** Who made the site: a small credit on the last line of the footer and at the foot of the golden screen. Leave the strings empty to hide it. */
  madeBy: L10n;
  gallery: string[];
  music: { src: string };
  art: { krishnaRadha: string };
}

/* ------------------------------------------------------------------ */
/*  Names: each written once, in the three scripts                     */
/* ------------------------------------------------------------------ */

const n = (gu: string, hi: string, en: string): L10n => ({ gu, hi, en });

/** Honorifics as the card prints them. English has none for "કુ.". */
const SHRI = n('શ્રી', 'श्री', 'Shri');
const ASAU = n('અ.સૌ.', 'श्रीमती', 'Smt.');
const GSV = n('ગં.સ્વ.', 'गं.स्व.', 'Smt.');
const SVA = n('સ્વ.', 'स्व.', 'Late');
const KU = n('કુ.', 'कु.', '');

const DUBARIYA = n('દુબરીયા', 'दुबरिया', 'Dubariya');
/** TODO(verify): the English spelling of "ચોધરી" (Chaudhari / Chaudhary / Chodhari). */
const CHAUDHARI = n('ચોધરી', 'चौधरी', 'Chaudhari');
const HANAT = n('હનાત', 'हनात', 'Hanat');
const GAMI = n('ગામી', 'गामी', 'Gami');

const DEVRAJ = n('દેવરાજભાઈ', 'देवराजभाई', 'Devrajbhai');
const KHIMA = n('ખીમાભાઈ', 'खीमाभाई', 'Khimabhai');
const PARVATI = n('પાર્વતીબેન', 'पार्वतीबेन', 'Parvatiben');
const MADEVA = n('માદેવાભાઈ', 'मादेवाभाई', 'Madevabhai');
const JIVTI = n('જીવતીબેન', 'जीवतीबेन', 'Jivtiben');
const PUNJA = n('પુંજાભાઈ', 'पुंजाभाई', 'Punjabhai');
const RAGHU = n('રાઘુભાઈ', 'राघुभाई', 'Raghubhai');
const LAKSHMI = n('લક્ષ્મીબેન', 'लक्ष्मीबेन', 'Lakshmiben');
const KARMAN = n('કરમણભાઈ', 'करमणभाई', 'Karmanbhai');
const DHANA = n('ધનાભાઈ', 'धनाभाई', 'Dhanabhai');
const PUNJI = n('પુંજીબેન', 'पुंजीबेन', 'Punjiben');
const MEGHI = n('મેઘીબેન', 'मेघीबेन', 'Meghiben');
const LALJI = n('લાલજીભાઈ', 'लालजीभाई', 'Laljibhai');
const VALI = n('વાલીબેન', 'वालीबेन', 'Valiben');
const AMBAVI = n('અંબાવીભાઈ', 'अंबावीभाई', 'Ambavibhai');
const SAVJI = n('સવજીભાઈ', 'सवजीभाई', 'Savjibhai');
const MANJULA = n('મંજુલાબેન', 'मंजुलाबेन', 'Manjulaben');
const RAMJI = n('રામજીભાઈ', 'रामजीभाई', 'Ramjibhai');
const GOKAR = n('ગોકરભાઈ', 'गोकरभाई', 'Gokarbhai');
const GANGA = n('ગંગાબેન', 'गंगाबेन', 'Gangaben');
const PARBAT = n('પરબતભાઈ', 'परबतभाई', 'Parbatbhai');
const SHANTI = n('શાંતીબેન', 'शांतीबेन', 'Shantiben');
const MAHESH = n('મહેશભાઈ', 'महेशभाई', 'Maheshbhai');
const HANSA = n('હંસાબેન', 'हंसाबेन', 'Hansaben');
const VIPUL = n('વિપુલભાઈ', 'विपुलभाई', 'Vipulbhai');
const NIKITA = n('નિકિતાબેન', 'निकिताबेन', 'Nikitaben');
const MAGHI = n('મઘીબેન', 'मघीबेन', 'Maghiben');
const MITHI = n('મીઠીબેન', 'मीठीबेन', 'Mithiben');

/** Joins name parts with spaces in each language, dropping empty parts. */
function nm(...parts: L10n[]): L10n {
  const join = (lang: Lang) =>
    parts
      .map((p) => p[lang])
      .filter(Boolean)
      .join(' ');
  return { gu: join('gu'), hi: join('hi'), en: join('en') };
}

/** A married pair of the family, as the card lists them: he on the left, she on the right. */
const pair = (hePrefix: L10n, he: L10n, father: L10n, shePrefix: L10n, she: L10n): [L10n, L10n] => [
  nm(hePrefix, he, father, DUBARIYA),
  nm(shePrefix, she, he, DUBARIYA),
];

/* ------------------------------------------------------------------ */
/*  Venues                                                             */
/* ------------------------------------------------------------------ */

const venues: Record<Venue['id'], Venue> = {
  /** The family home: the first day's ceremonies, and where the jaan sets out from. */
  residence: {
    id: 'residence',
    label: { gu: 'નિવાસ સ્થાન', hi: 'निवास स्थान', en: 'At our home' },
    name: { gu: 'ઈલાઈટ ટાવર', hi: 'इलाइट टावर', en: 'Elite Tower' },
    address: {
      gu: 'ઈલાઈટ ટાવર, રૂમ નંબર-૩૦૬, શિવ મંદિર પાસે, ડોંબિવલી (પૂર્વ)',
      hi: 'इलाइट टावर, रूम नंबर-306, शिव मंदिर के पास, डोंबिवली (पूर्व)',
      en: 'Elite Tower, Room No. 306, near Shiv Mandir, Dombivli (East)',
    },
    short: {
      gu: 'ઈલાઈટ ટાવર, ડોંબિવલી (પૂર્વ)',
      hi: 'इलाइट टावर, डोंबिवली (पूर्व)',
      en: 'Elite Tower, Dombivli (East)',
    },
    mapQuery: 'Elite Tower, near Shiv Mandir, Dombivli East, Maharashtra',
    // TODO(verify): paste the exact Google Maps pin link for the building here.
    mapsUrl: undefined,
  },
  hall: {
    id: 'hall',
    label: { gu: 'શુભ લગ્ન સ્થળ', hi: 'शुभ विवाह स्थल', en: 'Wedding venue' },
    name: {
      gu: 'શ્રી લેવા પાટીદાર સમાજ હોલ',
      hi: 'श्री लेवा पाटीदार समाज हॉल',
      en: 'Shri Leva Patidar Samaj Hall',
    },
    address: {
      gu: 'પ્લોટ નં. ૨૪/૪એ, ૨૪/૫, સેક્ટર ૧૫, ઐરોલી, નવી મુંબઈ, જિલ્લો થાણા',
      hi: 'प्लॉट नं. 24/4A, 24/5, सेक्टर 15, ऐरोली, नवी मुंबई, ज़िला ठाणे',
      en: 'Plot No. 24/4A, 24/5, Sector 15, Airoli, Navi Mumbai, Dist. Thane',
    },
    short: {
      gu: 'સેક્ટર ૧૫, ઐરોલી, નવી મુંબઈ',
      hi: 'सेक्टर 15, ऐरोली, नवी मुंबई',
      en: 'Sector 15, Airoli, Navi Mumbai',
    },
    mapQuery: 'Shri Leva Patidar Samaj Hall, Sector 15, Airoli, Navi Mumbai, Maharashtra',
    // TODO(verify): paste the exact Google Maps pin link for the hall here.
    mapsUrl: undefined,
  },
};

/* ------------------------------------------------------------------ */
/*  The two days                                                       */
/* ------------------------------------------------------------------ */

const days: Day[] = [
  {
    id: 'day1',
    date: '2027-02-02',
    title: { gu: 'માંગલિક પ્રસંગો', hi: 'मांगलिक प्रसंग', en: 'The auspicious ceremonies' },
    tithi: {
      gu: 'સંવત ૨૦૮૩ ના પોષ વદ ૧૧ ને મંગળવાર',
      hi: 'संवत 2083, पौष वद 11, मंगलवार',
      en: 'Vikram Samvat 2083, Posh Vad 11, Tuesday',
    },
    venue: 'residence',
    calendar: { start: '2027-02-02T08:30:00+05:30', end: '2027-02-02T22:00:00+05:30' },
    events: [
      {
        id: 'chandla',
        time: '08:30',
        icon: 'chandla',
        name: { gu: 'ચાંદલા વિધી', hi: 'चांदला विधि', en: 'Chandla Vidhi' },
        about: {
          gu: 'કંકુ-ચોખાના ચાંદલાથી નવા સંબંધને વધાવવાની વિધિ.',
          hi: 'कुमकुम और अक्षत के तिलक से नए रिश्ते का स्वागत।',
          en: 'The tilak ceremony: kumkum and rice bless the new bond between the families.',
        },
      },
      {
        id: 'lagan',
        time: '10:00',
        icon: 'lagan',
        name: { gu: 'લગ્ન વધાવવાનાં', hi: 'लग्न वधावना', en: 'Lagn Vadhavvana' },
        about: {
          gu: 'કન્યા પક્ષેથી આવેલા લગ્નને વધાવવાની મંગલ વિધિ.',
          hi: 'कन्या पक्ष से आई लग्न पत्रिका का मंगल स्वागत।',
          en: "The lagna patrika sent from the brides' homes is received and welcomed.",
        },
      },
      {
        id: 'ganesh',
        // The card gives no hour; this only places it between the events around it.
        time: '10:30',
        timeText: { gu: 'સવારે શુભ ચોઘડીયે', hi: 'सुबह शुभ चौघड़िया में', en: 'Morning, at the auspicious choghadiya' },
        icon: 'ganesh',
        name: { gu: 'ગણેશ સ્થાપના', hi: 'गणेश स्थापना', en: 'Ganesh Sthapana' },
        about: {
          gu: 'દરેક મંગલ કાર્ય નિર્વિઘ્ને પાર પડે તે માટે શ્રી ગણેશની સ્થાપના અને પૂજન.',
          hi: 'हर मंगल कार्य निर्विघ्न हो, इसके लिए श्री गणेश की स्थापना और पूजन।',
          en: 'Lord Ganesh is installed and worshipped so that every ritual ahead goes smoothly.',
        },
      },
      {
        id: 'mandap',
        time: '11:00',
        icon: 'mandap',
        name: { gu: 'માંડવા રોપણ', hi: 'मंडप रोपण', en: 'Mandva Ropan' },
        about: {
          gu: 'માંડવાનું મુહૂર્ત: માણેક સ્તંભ રોપવાની વિધિ.',
          hi: 'मंडप का मुहूर्त: माणेक स्तंभ रोपने की विधि।',
          en: 'The mandap muhurat: the first pillar (manek stambh) is planted with prayers.',
        },
      },
      {
        id: 'mosal',
        time: '11:30',
        icon: 'mameru',
        name: { gu: 'મોસાળનાં વધામણાં', hi: 'मोसाल के वधामणा', en: 'Mosal na Vadhamana' },
        about: {
          gu: 'મોસાળ પક્ષ, પીપરાળાનો ગામી પરિવાર, હોંશેથી રૂડું મામેરૂ લઈને પધારશે.',
          hi: 'ननिहाल पक्ष, पीपराला का गामी परिवार, स्नेह से मामेरू लेकर पधारेगा।',
          en: "The grooms' maternal family, the Gamis of Piparala, arrive with the mameru.",
        },
      },
      {
        id: 'alpahar',
        time: '12:00',
        endTime: '14:00',
        icon: 'bhojan',
        name: { gu: 'અલ્પાહાર', hi: 'अल्पाहार', en: 'Alpahar' },
        about: {
          gu: 'સૌ સ્નેહીજનો સાથે અલ્પાહાર.',
          hi: 'सभी स्नेहीजनों के साथ अल्पाहार।',
          en: 'Light refreshments with family and friends.',
        },
      },
      {
        id: 'dandiya',
        time: '18:00',
        endTime: '20:00',
        icon: 'dandiya',
        name: { gu: 'દાંડિયા રાસ', hi: 'डांडिया रास', en: 'Dandiya Raas' },
        about: {
          gu: 'ઢોલના તાલે દાંડિયા અને રાસની રમઝટ.',
          hi: 'ढोल की ताल पर डांडिया और रास की धूम।',
          en: 'An evening of dandiya and raas to the beat of the dhol.',
        },
      },
      {
        id: 'dinner1',
        time: '19:00',
        timeText: { gu: 'સાંજે ૭ વાગે થી', hi: 'शाम 7 बजे से', en: 'From 7:00 PM' },
        icon: 'bhojan',
        name: { gu: 'સ્વરૂચી ભોજન', hi: 'स्वरुचि भोजन', en: 'Dinner' },
        about: {
          gu: 'પરિવાર અને મિત્રો સાથે સ્વરૂચી ભોજન.',
          hi: 'परिवार और मित्रों के साथ स्वरुचि भोजन।',
          en: 'Dinner with family and friends.',
        },
      },
    ],
  },
  {
    id: 'day2',
    date: '2027-02-03',
    title: { gu: 'શુભ લગ્ન', hi: 'शुभ विवाह', en: 'The wedding day' },
    tithi: {
      gu: 'સંવત ૨૦૮૩ ના પોષ વદ ૧૨ ને બુધવાર',
      hi: 'संवत 2083, पौष वद 12, बुधवार',
      en: 'Vikram Samvat 2083, Posh Vad 12, Wednesday',
    },
    venue: 'hall',
    calendar: { start: '2027-02-03T13:00:00+05:30', end: '2027-02-03T22:00:00+05:30' },
    events: [
      {
        id: 'prasthan',
        time: '13:00',
        icon: 'aagman',
        name: { gu: 'જાન પ્રસ્થાન', hi: 'बारात प्रस्थान', en: 'Jaan Prasthan' },
        // The card prints "નિવા સ્થાનેથી"; the missing "સ" is restored here.
        note: { gu: 'નિવાસ સ્થાનેથી', hi: 'निवास स्थान से', en: 'from our home' },
        about: {
          gu: 'ઢોલ-શરણાઈના સૂર સાથે જાન નિવાસ સ્થાનેથી લગ્ન સ્થળ તરફ પ્રસ્થાન કરશે.',
          hi: 'ढोल-शहनाई की धुन के साथ बारात निवास स्थान से विवाह स्थल की ओर प्रस्थान करेगी।',
          en: 'To dhol and shehnai, the wedding party sets out from home for the hall.',
        },
      },
      {
        id: 'hastmelap',
        // Countdown hour agreed with the family; the card prints only "સાંજે શુભ ચોઘડીયે".
        time: '18:00',
        timeText: { gu: 'સાંજે શુભ ચોઘડીયે', hi: 'शाम शुभ चौघड़िया में', en: 'Evening, at the auspicious choghadiya' },
        icon: 'hastmelap',
        name: { gu: 'હસ્ત મેળાપ', hi: 'हस्त मेलाप', en: 'Hast Melap' },
        about: {
          gu: 'અગ્નિની સાક્ષીએ અને ભૂદેવોના વેદોચ્ચાર સાથે લગ્નની પવિત્ર ગાંઠ બંધાશે.',
          hi: 'अग्नि की साक्षी में और वेदमंत्रों के साथ विवाह की पवित्र गाँठ बँधेगी।',
          en: 'With the sacred fire as witness and Vedic chants, the wedding knot is tied.',
        },
      },
      {
        id: 'dinner2',
        time: '19:00',
        endTime: '22:00',
        icon: 'bhojan',
        name: { gu: 'સ્વરૂચી ભોજન', hi: 'स्वरुचि भोजन', en: 'Dinner' },
        about: {
          gu: 'સૌ સ્નેહીજનો સાથે સ્વરૂચી ભોજન.',
          hi: 'सभी स्नेहीजनों के साथ स्वरुचि भोजन।',
          en: 'Dinner with family and friends.',
        },
      },
    ],
  },
];

const CHI = n('ચિ.', 'चि.', '');

export const wedding: WeddingConfig = {
  /**
   * Public address of the site, no trailing slash. Used for share previews,
   * guest links and the QR code in the PDF.
   * If the address ever changes, change it here and run `pnpm build:pdf` again (the QR codes use it).
   */
  siteUrl: 'https://mayurwedspoojaandpriteshwedskavita.vercel.app',

  couples: [
    {
      id: 'mayur-pooja',
      groom: { prefix: CHI, name: n('મયુર', 'मयूर', 'Mayur') },
      // The card prints "પુજા"; the family asked for "પૂજા", as on the bride's side invitation.
      bride: { prefix: CHI, name: n('પૂજા', 'पूजा', 'Pooja') },
      brideParentage: {
        gu: 'ગામ નાની રવ નિવાસી અ.સૌ. ગંગાબેન તથા શ્રી વાલજીભાઈ રવજીભાઈ હનાતની સુપુત્રી',
        hi: 'गाँव नानी रव निवासी श्रीमती गंगाबेन एवं श्री वालजीभाई रवजीभाई हनात की सुपुत्री',
        en: 'Daughter of Smt. Gangaben & Shri Valjibhai Ravjibhai Hanat of Nani Rav',
      },
      brideFamily: {
        surname: HANAT,
        father: n('શ્રી વાલજીભાઈ રવજીભાઈ હનાત', 'श्री वालजीभाई रवजीभाई हनात', 'Shri Valjibhai Ravjibhai Hanat'),
        mother: n('અ.સૌ. ગંગાબેન વાલજીભાઈ હનાત', 'श्रीमती गंगाबेन वालजीभाई हनात', 'Smt. Gangaben Valjibhai Hanat'),
        village: n('નાની રવ (કચ્છ)', 'नानी रव (कच्छ)', 'Nani Rav, Kutch'),
        residence: n('ઐરોલી, નવી મુંબઈ', 'ऐरोली, नवी मुंबई', 'Airoli, Navi Mumbai'),
      },
    },
    {
      id: 'pritesh-kavita',
      groom: { prefix: CHI, name: n('પ્રિતેશ', 'प्रितेश', 'Pritesh') },
      bride: { prefix: CHI, name: n('કવિતા', 'कविता', 'Kavita') },
      brideParentage: {
        gu: 'ગામ સલારી નિવાસી ગં.સ્વ. લક્ષ્મીબેન તથા સ્વ. જયેશભાઈ કરમશીભાઈ ચોધરીની સુપુત્રી',
        hi: 'गाँव सलारी निवासी गं.स्व. लक्ष्मीबेन एवं स्व. जयेशभाई करमशीभाई चौधरी की सुपुत्री',
        en: `Daughter of Smt. Lakshmiben & the late Shri Jayeshbhai Karamshibhai ${CHAUDHARI.en} of Salari`,
      },
      brideFamily: {
        surname: CHAUDHARI,
        father: n('સ્વ. જયેશભાઈ કરમશીભાઈ ચોધરી', 'स्व. जयेशभाई करमशीभाई चौधरी', `Late Shri Jayeshbhai Karamshibhai ${CHAUDHARI.en}`),
        mother: n('ગં.સ્વ. લક્ષ્મીબેન જયેશભાઈ ચોધરી', 'गं.स्व. लक्ष्मीबेन जयेशभाई चौधरी', `Smt. Lakshmiben Jayeshbhai ${CHAUDHARI.en}`),
        village: n('સલારી', 'सलारी', 'Salari'),
        // TODO(verify): the card gives only the village. Add `residence` here if the family wants it shown.
      },
    },
  ],

  hostFamily: {
    surname: DUBARIYA,
    father: nm(SHRI, DEVRAJ, KHIMA, DUBARIYA),
    mother: nm(ASAU, PARVATI, DEVRAJ, DUBARIYA),
    village: n('દેશલપર (કચ્છ)', 'देशलपर (कच्छ)', 'Desalpar, Kutch'),
    residence: n('ડોંબિવલી (પૂર્વ)', 'डोंबिवली (पूर्व)', 'Dombivli (East)'),
  },

  kuldevi: n('શ્રી અંબાજી માતાજી', 'श्री अंबाजी माताजी', 'Shri Ambaji Mataji'),

  /** Printed at the top of the card. The first one is also shown on the opening card. */
  invocations: [
    n('॥ શ્રી ગણેશાય નમઃ ॥', '॥ श्री गणेशाय नमः ॥', 'Shri Ganeshaya Namah'),
    n('॥ શ્રી અંબાજી માતાય નમઃ ॥', '॥ श्री अंबाजी माताय नमः ॥', 'Shri Ambaji Mataya Namah'),
  ],

  /** The card's welcome to the gods, set like a verse under Ganesh. */
  shloka: {
    lines: {
      gu: ['રિદ્ધિ સિદ્ધિ સહિત પધારજો ગૌરીપુત્ર ગણેશ,', 'સહકુટુંબ સહિત પધારજો બ્રહ્મા, વિષ્ણુ, મહેશ'],
      hi: ['रिद्धि सिद्धि सहित पधारना गौरीपुत्र गणेश,', 'सपरिवार पधारना ब्रह्मा, विष्णु, महेश'],
      en: ['Come with Riddhi and Siddhi, O Ganesh, son of Gauri;', 'come with your families, O Brahma, Vishnu and Mahesh.'],
    },
    meaning: { gu: '', hi: '', en: '' },
  },

  invitation: {
    heading: { gu: 'લગ્નોત્સવ', hi: 'लग्नोत्सव', en: 'Lagnotsav' },
    tagline: {
      gu: 'ઢોલ ઢબુક્યા છે ને... ટોડલે તોરણ... બારણે સાથિયા ને હૈયે હર્ષોત્સવ... એટલે...',
      hi: 'ढोल बज उठे हैं... द्वार पर तोरण... आँगन में साथिया और हृदय में हर्षोत्सव... यानी...',
      en: 'The dhol is sounding, torans hang at the door, rangoli at the threshold and joy in every heart: it must be...',
    },
    verse: {
      gu: 'પ્રભુતામાં પગલાં માંડે માડી તારાં બાળ, સઘળું સોપ્યું આપને હવે આપ લેજો સંભાળ',
      hi: 'गृहस्थी में कदम रख रहे हैं माँ तेरे बालक, सब कुछ आपको सौंपा है, अब आप ही सँभालना',
      en: 'Mother, your children step into married life; we place everything in your hands, watch over them.',
    },
    request: {
      gu: 'સહર્ષ ખુશાલી સાથે જણાવવાનું કે અમારાં કુળદેવી શ્રી અંબાજી માતાજીની અસીમ કૃપાથી',
      hi: 'सहर्ष सूचित करते हैं कि हमारी कुलदेवी श्री अंबाजी माताजी की असीम कृपा से',
      en: 'With great joy, and by the boundless grace of our Kuldevi Shri Ambaji Mataji, we announce the weddings of',
    },
    hostParentage: {
      gu: 'ગામ દેશલપર નિવાસી અ.સૌ. પાર્વતીબેન તથા શ્રી દેવરાજભાઈ ખીમાભાઈ દુબરીયાના લાડકવાયા સુપુત્રો',
      hi: 'गाँव देशलपर निवासी श्रीमती पार्वतीबेन एवं श्री देवराजभाई खीमाभाई दुबरिया के लाड़ले सुपुत्र',
      en: 'the beloved sons of Smt. Parvatiben & Shri Devrajbhai Khimabhai Dubariya of Desalpar',
    },
    blessingAsk: {
      gu: 'સાથે સંવત ૨૦૮૩ પોષ વદ ૧૨ (બારસ) ને બુધવાર, તા. ૦૩/૦૨/૨૦૨૭ શુભ દિવસે નિરધારેલ છે. વડિલોના આશીર્વાદ તથા ભુદેવો ના વેદોચ્ચાર સાથે શાસ્ત્રોક્ત વિધી પ્રમાણે અગ્નિની સાક્ષીએ લગ્નની પવિત્ર ગાંઠે બંધાઈ સંસાર સાગરમાં દાંમ્પત્ય જીવનની શરૂઆત કરતા નવદંપતિને મંગલ દાંમ્પત્યના આશીર્વાદ આપવા અને આનંદના ઉત્સવને મહોત્સવ બનાવવા તથા અવસરની શોભામાં અભિવૃધ્ધિ કરવા પધારવાનું અમારૂં આપના સહકુટુંબને સ્નેહભર્યું આમંત્રણ છે.',
      hi: 'संवत 2083 पौष वद 12 (बारस), बुधवार, दिनांक 03/02/2027 के शुभ दिन निर्धारित हुआ है। बड़ों के आशीर्वाद और वेदमंत्रों के साथ, शास्त्रोक्त विधि से अग्नि की साक्षी में विवाह की पवित्र गाँठ बाँधकर दांपत्य जीवन आरंभ कर रहे नवदंपतियों को आशीर्वाद देने, आनंद के उत्सव को महोत्सव बनाने और अवसर की शोभा बढ़ाने के लिए आप सपरिवार पधारें, यही हमारा स्नेहभरा निमंत्रण है।',
      en: 'on Wednesday, 3 February 2027 (Samvat 2083, Posh Vad 12). With the blessings of our elders and to Vedic chants, the couples will tie the sacred knot before the holy fire and begin their married lives. Do come with your family to bless them and to turn our joy into a festival: this is our loving invitation to you.',
    },
  },

  /** Hast Melap, the main ceremony. The countdown runs to this moment. */
  countdownTarget: '2027-02-03T18:00:00+05:30',
  /** After this moment the countdown is replaced by a thank-you message. */
  celebrationEnds: '2027-02-03T22:00:00+05:30',
  /** The main wedding date (used on the cover). */
  weddingDate: '2027-02-03',
  venueTown: n('ઐરોલી, નવી મુંબઈ', 'ऐरोली, नवी मुंबई', 'Airoli, Navi Mumbai'),

  venues,
  days,

  /** The inviters ("નિમંત્રક" / "દર્શનાભિલાષી"), shown in the contact section. */
  inviter: {
    names: [nm(SHRI, DEVRAJ, KHIMA, DUBARIYA), nm(ASAU, PARVATI, DEVRAJ, DUBARIYA)],
    address: venues.residence.address,
    phones: ['9833532555'],
  },

  /** The letter on the card, shown under "સ્નેહી સ્વજન શ્રી". An empty line starts a new verse. */
  poem: {
    gu: [
      'સ્નેહના સાથિયા ને ઉર્મિના તોરણીયા... ટોડલીયે મોરલા ટહુકે...',
      'મોંઘેરા મહેમાન અજવાળો આંગણીયા... અંતર ઉપવન મહેકે...',
      '',
      'અમારા પરિવારમાં આવ્યો છે રૂડો અવસર,',
      'પધારજો આપ નહિં તો રહી જશે કસર,',
      'આપના પ્રેમ અને આશીર્વાદની અનેરી રહેશે અસર,',
      'રાહ જોઈશું અમે આપની, આપ આવો તો દૂધમાં ભળે કેસર.',
    ],
    hi: [
      'स्नेह के साथिये और उमंग के तोरण... मुंडेर पर मोर कूकें...',
      'अनमोल मेहमान, आँगन को उजियारा करें... मन का उपवन महके...',
      '',
      'हमारे परिवार में आया है शुभ अवसर,',
      'आप पधारें, वरना रह जाएगी कसर,',
      'आपके प्रेम और आशीर्वाद का रहेगा अनोखा असर,',
      'राह देखेंगे हम आपकी, आप आएँ तो दूध में घुले केसर।',
    ],
    en: [
      'Rangoli of affection, torans of joy, and peacocks calling from the eaves;',
      'dear guests, come and light up our courtyard, and let the garden of our hearts bloom.',
      '',
      'A happy occasion has come to our family,',
      'and without you it would not be complete.',
      'Your love and blessings will leave their mark;',
      'we will be waiting: your coming is the saffron in our milk.',
    ],
  },

  /**
   * The card's third page, as printed: the humble request, the mosal's welcome (who brings
   * the mameru) and the sisters' "sweet call".
   */
  mameru: [
    {
      id: 'nivedan',
      title: { gu: 'નમ્ર નિવેદન', hi: 'नम्र निवेदन', en: 'A Humble Request' },
      lines: {
        gu: [
          'શબ્દોમાં જો સુર મળે તો પ્રગટે દિવ્ય સંગીત,',
          'અવસરે મોંઘેરા મહેમાનો પધારે ત્યારે પ્રગટે અનુપમ પ્રિત',
          'પ્રસંગ છે અમારો, પ્રેમ છે તમારો,',
          'કંકોત્રી એજ અણસાર, બસ આપનો જ છે ઇંતજાર',
        ],
        hi: [
          'शब्दों में जो सुर मिले तो प्रकट हो दिव्य संगीत,',
          'अवसर पर अनमोल मेहमान पधारें तो प्रकट हो अनुपम प्रीत।',
          'प्रसंग है हमारा, प्रेम है आपका,',
          'कंकोत्री तो बस एक संकेत है, हमें आपका ही इंतज़ार है।',
        ],
        en: [
          'When words find a tune, music is born;',
          'when dear guests arrive, so is a rare affection.',
          'The occasion is ours, the love is yours;',
          'this card is only a sign: it is you we are waiting for.',
        ],
      },
    },
    {
      id: 'mosal',
      title: { gu: 'મોસાળનાં વધામણાં', hi: 'मोसाल के वधामणा', en: "The Mosal's Welcome" },
      lines: {
        gu: [
          'ઢોલ ઢબુક્યા મમતાના ને વાગ્યા શરણાયુંના સુર,',
          'ઉંચે ટીંબેથી ઉતર્યા મયુર અને પ્રિતેશના મોસાળિયા રે લોલ',
          'ઢબુકતા ઢોલ અને શરણાઈના સુર સાથે સોનૈયા રૂપૈયાની છાબ અને હીરા મોતી જડેલા વાઘા સાથે',
          'હોંશેથી રૂડુ મામેરૂ શોભાવશે ગામ પીપરાળાના શ્રી ભચુભાઈ હરીભાઈ ગામીના સુપુત્રો-પુત્રવધુઓ',
          'અ.સૌ. દેવીબેન ભીખાભાઈ ગામી, અ.સૌ. નયનાબેન હરખાભાઈ ગામી',
          'તથા સમસ્ત ગામી પરિવાર',
        ],
        hi: [
          'ममता के ढोल बजे और शहनाई के सुर गूँजे,',
          'ऊँचे टीले से उतरे मयूर और प्रितेश के ननिहाल वाले।',
          'ढोल और शहनाई के सुरों के साथ, सोने-चाँदी की छाब और हीरे-मोती जड़े वस्त्र लेकर',
          'स्नेह से सुंदर मामेरू की शोभा बढ़ाएँगे गाँव पीपराला के श्री भचुभाई हरीभाई गामी के सुपुत्र-पुत्रवधुएँ',
          'श्रीमती देवीबेन भीखाभाई गामी, श्रीमती नयनाबेन हरखाभाई गामी',
          'तथा समस्त गामी परिवार',
        ],
        en: [
          'The drums of a mother\u2019s love sound and the shehnai sings:',
          'down from the high mound come the maternal family of Mayur and Pritesh.',
          'With dhol and shehnai, trays of gold and silver and robes set with gems,',
          `the mameru will be brought with joy by the sons and daughters-in-law of Shri Bhachubhai Haribhai ${GAMI.en} of Piparala:`,
          `Smt. Deviben Bhikhabhai ${GAMI.en}, Smt. Naynaben Harkhabhai ${GAMI.en}`,
          `and the whole ${GAMI.en} family`,
        ],
      },
    },
    {
      id: 'tahuko',
      title: { gu: 'મીઠો ટહુકો', hi: 'मीठी कूक', en: 'A Sweet Little Call' },
      lines: {
        gu: [
          'સોહામણી એક તારીખ હોય, વાર જેવો મંગળવાર અને બુધવાર હોય,',
          'સમાજના રંગે રંગાયેલું... ગોકુળ જેવું દેશલપર ગામ હોય,',
          'જ્યાં દુબરીયા પરિવારમાં લગ્નનો આનંદ હોય,',
          'તો આપ સૌ અમારા ભાઈના લગ્નમાં જરૂર ને જરૂર આવજો હો...',
        ],
        hi: [
          'एक सुहानी तारीख हो, वार हो मंगलवार और बुधवार,',
          'समाज के रंग में रँगा... गोकुल जैसा देशलपर गाँव हो,',
          'जहाँ दुबरिया परिवार में विवाह का आनंद हो,',
          'तो आप सब हमारे भाई की शादी में ज़रूर से ज़रूर आना...',
        ],
        en: [
          'When the date is lovely, and the days are a Tuesday and a Wednesday,',
          'when Desalpar, our own Gokul, wears the colours of the community,',
          'and the Dubariya family is full of wedding joy,',
          "then you must, must come to our brothers' wedding...",
        ],
      },
      signature: {
        gu: 'શર્મિલા, જીનલ, પ્રિતી, કિંજલ, જ્યોત્સના, દર્શના, અમરત, રમીલા, અદિતિ, બિંજલ',
        hi: 'शर्मिला, जीनल, प्रीति, किंजल, ज्योत्सना, दर्शना, अमरत, रमीला, अदिति, बिंजल',
        en: 'Sharmila, Jinal, Priti, Kinjal, Jyotsna, Darshana, Amrat, Ramila, Aditi, Binjal',
      },
    },
  ],

  /** "દિવ્ય આશીષ": late elders whose blessings are remembered, as printed on the card. */
  blessings: [nm(SVA, MAGHI, DHANA, DUBARIYA), nm(SVA, MITHI, KHIMA, DUBARIYA), nm(SVA, KARMAN, DHANA, DUBARIYA)],

  /** "લિ. સ્નેહાધિન": in the card's order. */
  hosts: [
    pair(SHRI, DEVRAJ, KHIMA, ASAU, PARVATI),
    pair(SHRI, MADEVA, KHIMA, ASAU, JIVTI),
    pair(SHRI, PUNJA, RAGHU, ASAU, LAKSHMI),
    pair(SVA, KARMAN, DHANA, GSV, PUNJI),
    pair(SHRI, PUNJA, DHANA, ASAU, MEGHI),
    pair(SHRI, LALJI, KARMAN, ASAU, VALI),
    pair(SHRI, AMBAVI, KARMAN, ASAU, PUNJI),
    pair(SHRI, SAVJI, KARMAN, ASAU, MANJULA),
    pair(SHRI, RAMJI, PUNJA, ASAU, MANJULA),
    pair(SHRI, GOKAR, KARMAN, ASAU, GANGA),
    pair(SHRI, PARBAT, PUNJA, ASAU, SHANTI),
    pair(SHRI, MAHESH, LALJI, ASAU, HANSA),
    pair(SHRI, VIPUL, AMBAVI, ASAU, NIKITA),
  ],

  /** "લિ. સ્વાગતોત્સુક": in the card's order. */
  welcomers: [
    nm(KU, n('પ્રદિપ', 'प्रदीप', 'Pradip'), MADEVA, DUBARIYA),
    nm(KU, n('રમેશ', 'रमेश', 'Ramesh'), LALJI, DUBARIYA),
    nm(KU, n('રિતિક', 'रितिक', 'Ritik'), AMBAVI, DUBARIYA),
    nm(KU, n('પિયુષ', 'पियूष', 'Piyush'), SAVJI, DUBARIYA),
    nm(KU, n('મુકુલ', 'मुकुल', 'Mukul'), SAVJI, DUBARIYA),
    nm(KU, n('પ્રથમેશ', 'प्रथमेश', 'Prathmesh'), RAMJI, DUBARIYA),
    nm(KU, n('ઓમ', 'ओम', 'Om'), PARBAT, DUBARIYA),
    nm(KU, n('નિમેશ', 'निमेश', 'Nimesh'), GOKAR, DUBARIYA),
    nm(KU, n('કેતન', 'केतन', 'Ketan'), GOKAR, DUBARIYA),
    nm(KU, n('ક્રિષ્ના', 'कृष्णा', 'Krishna'), PUNJA, CHAUDHARI),
    nm(KU, n('અંકિત', 'अंकित', 'Ankit'), PUNJA, CHAUDHARI),
  ],

  familyClosing: {
    gu: 'તથા સમસ્ત દુબરીયા પરિવારના જય શ્રી કૃષ્ણ.',
    hi: 'तथा समस्त दुबरिया परिवार का जय श्री कृष्ण।',
    en: 'and Jai Shri Krishna from the whole Dubariya family.',
  },

  farewell: {
    lines: {
      gu: [
        'આપનું આગમન અમને ગમશે, આપનું સ્મિત અમને પ્રેરશે,',
        'આપનો પ્રેમ અમને દોરશે, આપની શુભેચ્છા અમને મળશે,',
        'આપના આશીર્વાદ અમને ફળશે, આપની હાજરી અમને ભીંજવશે',
      ],
      hi: [
        'आपका आगमन हमें भाएगा, आपकी मुस्कान हमें प्रेरित करेगी,',
        'आपका प्रेम हमें राह दिखाएगा, आपकी शुभकामनाएँ हमें मिलेंगी,',
        'आपके आशीर्वाद हमें फलेंगे, आपकी उपस्थिति हमें भिगो देगी',
      ],
      en: [
        'Your coming will delight us, your smile will inspire us,',
        'your love will guide us, your good wishes will reach us,',
        'your blessings will bear fruit for us, and your presence will move us.',
      ],
    },
    welcome: {
      gu: 'સમસ્ત દુબરીયા પરિવાર આપનું હાર્દિક સ્વાગત કરે છે.',
      hi: 'समस्त दुबरिया परिवार आपका हार्दिक स्वागत करता है।',
      en: 'The whole Dubariya family warmly welcomes you.',
    },
  },

  madeBy: n('ધ્રુવ', 'ध्रुव', 'Dhruw'),

  /** Pre-wedding photos. Put files in public/photos/ and list them here, e.g. 'photos/01.webp'. Empty = section hidden. */
  gallery: [],

  /** Background music. If the file is missing, the music button shows as unavailable. */
  music: { src: 'audio/wedding-theme.mp3' },

  /** Optional artwork. If the file is missing, it is simply not shown. */
  art: { krishnaRadha: 'images/krishna-radha.png' },
};

/** Venue for a given day. */
export function venueOf(day: Day): Venue {
  return wedding.venues[day.venue];
}

/** "Open in Google Maps" link for a venue. */
export function mapsLink(v: Venue): string {
  return v.mapsUrl ?? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(v.mapQuery)}`;
}

/** Embeddable Google Map for a venue (no API key needed). */
export function mapsEmbed(v: Venue): string {
  return `https://www.google.com/maps?q=${encodeURIComponent(v.mapQuery)}&output=embed`;
}
