import type { Dict } from './types';

function period(h: number): string {
  if (h >= 4 && h < 12) return 'સવારે';
  if (h >= 12 && h < 16) return 'બપોરે';
  if (h >= 16 && h < 20) return 'સાંજે';
  return 'રાત્રે';
}

/** Gujarati: the primary voice of the invitation. */
export const gu: Dict = {
  langName: 'ગુજરાતી',
  meta: {
    title: (couple) => `શુભ વિવાહ · ${couple}`,
    description: (couple, date, venue) => `${couple}ના શુભ લગ્નનું સ્નેહભર્યું આમંત્રણ. ${date}, ${venue}.`,
  },
  common: {
    shubhVivah: 'શુભ વિવાહ',
    weekdays: ['રવિવાર', 'સોમવાર', 'મંગળવાર', 'બુધવાર', 'ગુરુવાર', 'શુક્રવાર', 'શનિવાર'],
    months: [
      'જાન્યુઆરી', 'ફેબ્રુઆરી', 'માર્ચ', 'એપ્રિલ', 'મે', 'જૂન',
      'જુલાઈ', 'ઓગસ્ટ', 'સપ્ટેમ્બર', 'ઓક્ટોબર', 'નવેમ્બર', 'ડિસેમ્બર',
    ],
    time: (h24, h12, mm) => `${period(h24)} ${h12}:${mm}`,
    timeRange: (from, to) => `${from} થી ${to}`,
    close: 'બંધ કરો',
    loading: 'લોડ થઈ રહ્યું છે…',
    dayN: (n) => `દિવસ ${n}`,
  },
  card: {
    open: 'દીવો પ્રગટાવો',
    openHint: 'દીવાને સ્પર્શ કરો, આમંત્રણ ખુલશે',
    welcome: 'ભલે પધાર્યા',
    guestGeneric: 'સ્નેહી સ્વજન શ્રી',
    greeting: 'સ્નેહી શ્રી',
    dear: 'સ્નેહી',
    kuldevi: 'કુળદેવી',
  },
  nav: {
    label: 'ઝડપી મેનુ',
    top: 'આમંત્રણ',
    events: 'પ્રસંગો',
    venue: 'સ્થળ',
    contact: 'સંપર્ક',
    language: 'ભાષા',
  },
  hero: {
    countdownTitle: 'હસ્ત મેળાપને હવે બાકી',
    days: 'દિવસ',
    hours: 'કલાક',
    minutes: 'મિનિટ',
    seconds: 'સેકન્ડ',
    todayTitle: 'આજે શુભ ઘડી આવી પહોંચી છે. પધારો!',
    thankYouTitle: 'આપના આશીર્વાદ બદલ હૃદયપૂર્વક આભાર',
    thankYouText: 'આપની હાજરી અને શુભેચ્છાઓથી અમારો અવસર અવિસ્મરણીય બન્યો.',
    scroll: 'વિગતો માટે નીચે જુઓ',
    with: 'સંગે',
    datesTitle: 'મંગલ દિવસો',
    seeDay: 'કાર્યક્રમ જુઓ',
  },
  poem: {
    heading: 'સ્નેહી શ્રી',
  },
  families: {
    heading: 'સ્નેહના સંબંધ',
    subheading: 'ત્રણ પરિવાર, બે નવા સંબંધ',
    bride: 'કન્યા પક્ષ',
    groom: 'વર પક્ષ',
    brideOf: (name) => `કન્યા પક્ષ · ${name}`,
    parents: 'માતા-પિતા',
    village: 'મૂળ વતન',
    residence: 'હાલ નિવાસ',
    familyOf: (surname) => `${surname} પરિવાર`,
  },
  events: {
    heading: 'માંગલિક પ્રસંગો',
    subheading: 'બે દિવસ, અનેક મંગલ પળો',
    main: 'મુખ્ય વિધિ',
    venue: 'સ્થળ',
    addToCalendar: 'કેલેન્ડરમાં ઉમેરો',
    google: 'Google Calendar',
    ics: 'Apple / Outlook',
    calendarTitle: (couple, day) => `${couple}: ${day}`,
    calendarDetails: 'કાર્યક્રમ',
  },
  venue: {
    heading: 'શુભ લગ્ન સ્થળ',
    subheading: 'આપના પધારવાની રાહ જોઈએ છીએ',
    openInMaps: 'Google Maps માં ખોલો',
    mapTitle: (place) => `${place}નો નકશો`,
    loadingMap: 'નકશો લોડ થઈ રહ્યો છે…',
    address: 'સરનામું',
    directions: 'રસ્તો જુઓ',
    route: 'જાનનો માર્ગ',
  },
  blessings: {
    heading: 'દિવ્ય આશીષ',
    subheading: 'જેમના આશીર્વાદ સદાય અમારી સાથે છે',
  },
  familyList: {
    heading: 'લિ. સ્નેહાધિન',
    subheading: 'આપના આગમનની આતુરતાથી રાહ જોતો પરિવાર',
    welcomers: 'લિ. સ્વાગતોત્સુક',
  },
  gallery: {
    heading: 'યાદગાર પળો',
    subheading: 'કેટલીક મીઠી ઝલક',
    photoAlt: (n) => `ફોટો ${n}`,
  },
  contact: {
    heading: 'નિમંત્રક',
    subheading: 'કોઈ પણ માહિતી માટે નિઃસંકોચ સંપર્ક કરો',
    call: (n) => `ફોન કરો: ${n}`,
    whatsapp: 'WhatsApp કરો',
    whatsappText: 'જય શ્રી કૃષ્ણ 🙏',
  },
  footer: {
    madeBy: (name) => `${name}ે ♥\uFE0E થી બનાવ્યું`,
    backToCard: 'કંકોતરી પર પાછા',
    shower: 'નવદંપતી પર ફૂલ વરસાવો',
  },
  music: {
    play: 'સંગીત ચાલુ કરો',
    pause: 'સંગીત બંધ કરો',
    unavailable: 'સંગીત ઉપલબ્ધ નથી',
  },
  inviteLink: {
    title: 'મહેમાન માટે ખાસ લિંક',
    intro: 'મહેમાનનું નામ લખો. કંકોતરી ખોલતાં જ તેમનું નામ દેખાશે.',
    guestName: 'મહેમાનનું નામ',
    guestPlaceholder: 'દા.ત. શ્રી રમેશભાઈ પટેલ',
    language: 'ભાષા',
    phone: 'WhatsApp નંબર (વૈકલ્પિક)',
    phonePlaceholder: '98XXXXXXXX',
    link: 'તૈયાર લિંક',
    copy: 'લિંક કોપી કરો',
    copied: 'કોપી થઈ ગઈ!',
    sendWhatsApp: 'WhatsApp પર મોકલો',
    preview: 'કંકોતરી જુઓ',
    message: (d) =>
      [
        'જય શ્રી કૃષ્ણ 🙏',
        `સ્નેહી ${d.guest},`,
        `${d.couple}ના શુભ લગ્ન પ્રસંગે આપને સહકુટુંબ પધારવા ભાવભર્યું આમંત્રણ છે.`,
        `📅 ${d.date}`,
        '',
        `કંકોતરી અહીં ખોલો: ${d.link}`,
      ].join('\n'),
    hint: 'આ પાનું ફક્ત યજમાન માટે છે. વેબસાઈટ પર ક્યાંય તેની લિંક નથી.',
    needName: 'પહેલાં મહેમાનનું નામ લખો.',
    recent: 'આ ઉપકરણ પર બનાવેલી લિંક',
    clearRecent: 'યાદી સાફ કરો',
    linkLanguage: (name) => `કંકોતરી ${name}માં ખુલશે`,
    langNames: { gu: 'ગુજરાતી', hi: 'હિન્દી', en: 'અંગ્રેજી' },
    reuse: 'ફરી વાપરો',
    messagePreview: 'WhatsApp સંદેશ જુઓ',
  },
  print: {
    scanSite: 'આમંત્રણ વેબસાઈટ',
    scanMap: 'લગ્ન સ્થળનો નકશો',
    savePdf: 'છાપો / PDF સાચવો',
    contact: 'સંપર્ક',
    with: 'સંગે',
  },
  dev: {
    missingList: (what) => `${what}: wedding.ts માં નામ ઉમેરો (આ નોંધ ફક્ત ડેવલપમેન્ટમાં દેખાય છે).`,
  },
};
