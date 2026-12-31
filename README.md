# Mayur weds Pooja · Pritesh weds Kavita: wedding invitation website

A mobile-first wedding invitation (kankotri) in Gujarati, Hindi and English, from the grooms' family (Dubariya parivar) for the two brothers' weddings on 2 and 3 February 2027.

- **`/`**: the welcome page: a courtyard at dusk with the wordmark, both couples, the date and an unlit brass lamp. Guests tap the lamp to light it; its light opens the invitation and the music starts.
- **`/details`**: everything else: the letter, the two dates and countdown, the events, the family tree, mosal, blessings, venue map and contacts, with a small dock at the bottom of the screen for getting around.
- **`/print`**: the same invitation as square pages, used to make the PDF files in `docs/` (not linked from the site).

Everything you will want to change is in **one file**: [`src/data/wedding.ts`](src/data/wedding.ts).

---

## 1. Run it on your computer

You need [Node.js](https://nodejs.org) 20 or newer. This project uses **pnpm** (npm works too).

```bash
pnpm install        # once
pnpm dev            # start, then open http://localhost:5173
```

Open it on your phone too: `pnpm dev` prints a "Network" address (like `http://192.168.1.5:5173`). Open that on a phone on the same Wi-Fi.

Only one `pnpm dev` can run per project. If you see *"Found another Vite dev process"*, close the other terminal that is running it (or stop it with Ctrl+C).

Other commands:

| Command | What it does |
|---|---|
| `pnpm build` | Checks the code and builds the website into `dist/` |
| `pnpm preview` | Shows the built website at http://localhost:4173 |
| `pnpm build:pdf` | Makes the four PDF invitations in `docs/` (see section 6) |
| `pnpm build:og` | Makes the WhatsApp/Facebook preview image and the iPhone icon (see section 6) |

With npm, use `npm install`, `npm run dev`, `npm run build`, and so on.

---

## 2. Change the details

Open [`src/data/wedding.ts`](src/data/wedding.ts). Each item has the text in three languages:

```ts
name: n('પૂજા', 'पूजा', 'Pooja'),   // Gujarati, Hindi, English
```

Change all three. The weddings are the entries of `couples` (one per couple, in the card's order): add or remove an entry and every page lays itself out again. Each couple's logo on `/details` is a drawing in [`src/assets/svg/logos.tsx`](src/assets/svg/logos.tsx), matched by the couple's `id`; a couple without one simply shows no logo. Save, and the page updates by itself while `pnpm dev` is running.

- Event times use 24-hour `'HH:MM'` (for example `'18:00'` is 6 PM). The site writes them out in each language.
- Gujarati dates and times are shown with Gujarati digits (૧૨૩) automatically. Type normal digits in the data file.
- Buttons, headings and other fixed text live in [`src/i18n/gu.ts`](src/i18n/gu.ts), [`hi.ts`](src/i18n/hi.ts) and [`en.ts`](src/i18n/en.ts). If you add a line to one language and forget another, `pnpm build` will tell you.

- An event whose hour the card does not print ("શુભ ચોઘડીયે") has a `timeText`, shown instead of the clock time. Its `time` only keeps the day in order.

Lists that are empty are hidden on the live site: **દિવ્ય આશીષ** (`blessings`), **લિ. સ્નેહાધિન** and **લિ. સ્વાગતોત્સુક** (`hosts`, `welcomers`) and the photo gallery (`gallery`).

---

## 3. Check these before you share the link

The Gujarati text in `src/data/wedding.ts` was typed from the printed card (the PDF's text cannot be copied: it uses an old non-Unicode font). Hindi and English were written from it. Search the file for `TODO(verify` and check:

| What | Where in `wedding.ts` | Status |
|---|---|---|
| Every name | the name list near the top, `couples`, `mameru` | Typed by eye from the card. Read each one once |
| Website address (`siteUrl`) | top of `wedding` | Set to the live site, `https://mayurwedspoojaandpriteshwedskavita.vercel.app`. If it ever changes, change it here and run `pnpm build:pdf` |
| English spelling of "ચોધરી" | `CHAUDHARI` | "Chaudhari" for now |
| Kavita's family's present home | `couples[1].brideFamily` | The card gives only the village (Salari), so no "lives in" is shown. Add `residence` if wanted |
| Hast Melap time | `days[1].events`, `countdownTarget` | The card says "સાંજે શુભ ચોઘડીયે". The site shows that wording; the countdown runs to 6:00 PM |
| Day 1 venue | `venues.residence` | The card does not name it; the family home (Elite Tower, Dombivli East) is used |
| "પૂજા" | `couples[0].bride` | The card prints "પુજા"; "પૂજા" is used, as on the bride's side invitation |
| Exact Google Maps pins | `venues.*.mapsUrl` | Empty, so the map searches by address. Paste a `https://maps.app.goo.gl/…` link for an exact pin |
| Music | `public/audio/wedding-theme.mp3` | Carried over from the bride's side site. Replace it, and check you may use it (section 4) |

After any change, run `pnpm build:og` and `pnpm build:pdf` again so the preview image and the PDFs match.

---

## 4. Music

1. Choose a royalty-free track you are allowed to use. Good free sources:
   - **Pixabay Music**: https://pixabay.com/music/ (search "shehnai", "indian wedding", "sitar", "flute")
   - **Free Music Archive**: https://freemusicarchive.org (check that the licence allows your use)
   - **YouTube Audio Library** (in YouTube Studio), for tracks marked "no attribution required"

   Do **not** use film songs or other copyrighted music, and do not link to MP3 files on other websites.
2. Save it as **`public/audio/wedding-theme.mp3`**.
3. Keep it light: 1.5 to 3 minutes, 96–128 kbps, under about 3 MB. It loops.

How it behaves:
- It starts only after the guest taps "Open". Phones block music before a tap.
- It fades in to about 40% volume.
- It is heard only on the details page, and fades out when the guest goes back to the card.
- If the phone pauses it while the guest is in another app, it picks up again when they come back.
- The flute button mutes or unmutes it for that visit. Music is on again the next time the invitation is opened.

If the file is missing, the button shows as "music unavailable" and nothing else changes.

---

## 5. Guest links: wedding only, or both days

There are two links. Send each guest the one for the days they are invited to:

| Link | What the guest sees |
|---|---|
| `https://mayurwedspoojaandpriteshwedskavita.vercel.app/` | The wedding day only (3 February): its date, programme and the hall |
| `https://mayurwedspoojaandpriteshwedskavita.vercel.app/?days=both` | Both days, with the first day's programme and the home as a venue |

Add `&lang=en` or `&lang=hi` to open in English or Hindi (`/?lang=en` on the wedding-only link). The plain link never shows the first day. This is a courtesy, not a lock: anyone who has the both-days link, or adds `?days=both` by hand, sees both days.

To greet a guest by name, add `guest=` to either link: `/?guest=Ramesh%20Patel` or `/?days=both&guest=Ramesh%20Patel`.

---

## 6. PDF invitations

The site itself has no PDF download or share button. The PDFs are files you send by hand (WhatsApp, email, print). Make them once (and again after any change):

```bash
pnpm exec playwright install chromium   # only if this computer has no Google Chrome
pnpm build:pdf
```

This creates four files in `docs/`:

| File | For whom | Pages |
|---|---|---|
| `invitation-wedding-gu.pdf`, `invitation-wedding-en.pdf` | Guests invited to the wedding day only | cover, invitation, wedding day, closing |
| `invitation-both-days-gu.pdf`, `invitation-both-days-en.pdf` | Guests invited to both days | cover, invitation, day 1, day 2, closing |

Square 21 × 21 cm pages with real, selectable text, a clickable venue address and QR codes for the website (each PDF's code opens the matching link: wedding only, or both days) and the hall's map. Each file is well under 1 MB.

**No-install fallback:** run `pnpm dev`, open http://localhost:5173/print?lang=gu in Chrome and press **Ctrl+P** (Mac: Cmd+P). Choose **Save as PDF**, set **Margins: None** and turn on **Background graphics**. Use `lang=en` for English and add `&days=wedding` for the wedding-only version.

---

## 7. Link preview image (WhatsApp, Facebook)

When the link is shared, apps show a preview card using `public/og-share.jpg` (1200 × 630).

```bash
pnpm build:og
```

This makes `og-share.jpg` from the design, and `apple-touch-icon.png` (the iPhone home-screen icon) from `public/favicon.svg`. You can also replace `og-share.jpg` with your own photo of the same size.

**Important:** WhatsApp only shows the image if its address is a full URL. The site fills it in from `siteUrl` in `wedding.ts`, so set `siteUrl` to your real address **before** the final build. WhatsApp caches previews: to test a fresh one, add `?v=2` to the link.

---

## 8. Put it online

The site is static files in `dist/`, so any static host works. Single-page routing (deep links like `/details`) is already set up for each host below.

### Vercel (recommended)
1. Put this folder in a GitHub repository.
2. Go to https://vercel.com, choose **Add New → Project**, and pick the repository.
3. Vercel reads `vercel.json`: build command `pnpm build`, output folder `dist`. Press **Deploy**.
4. Copy your address (for example `https://mayurwedspoojaandpriteshwedskavita.vercel.app`) into `siteUrl` in `wedding.ts`. Then run `pnpm build:og` (and `pnpm build:pdf`, so the QR codes in the PDFs point to the live site), commit, and push. Vercel redeploys by itself.

Or from the terminal: `pnpm dlx vercel` (first time), then `pnpm dlx vercel --prod`.

### Netlify
Import the repository at https://app.netlify.com. `netlify.toml` sets the build (`pnpm build` → `dist`), and `public/_redirects` handles deep links. You can also drag the `dist` folder onto https://app.netlify.com/drop.

### Cloudflare Pages
Use build command `pnpm build` and output directory `dist`. `public/_redirects` handles deep links.

### GitHub Pages
Build with the repository name as the base path, then publish `dist/`:

```bash
BASE_PATH=/your-repo-name/ pnpm build
```

The build copies `index.html` to `404.html`, so deep links work.

After deploying, open the site on a phone, inside WhatsApp too, and check the opening page, the music, the map and the call buttons.

---

## 9. Privacy

- Search engines are asked not to list the site (`noindex` and `robots.txt`). Anyone **with the link** can still open it, and it shows addresses and phone numbers.
- Guest names travel only inside the links you send.

---

## 10. Where things are

```
src/data/wedding.ts        all wedding details (edit this)
src/i18n/                  fixed text in gu / hi / en
src/pages/                 the three pages: card, details, print
src/components/            welcome page (Landing), page transition (Curtain), countdown, details/ (sections and the dock), print/ (PDF pages)
src/assets/svg/            hand-drawn art: regal (arch, mandala, brass lamp, scalloped edge) and ornaments (Ganesh, toran, kalash, diya…)
src/styles/                colours and fonts (index.css), plus one CSS file per page area
public/audio/              wedding-theme.mp3 goes here
public/images/             optional krishna-radha.png for the details page
public/photos/             optional gallery photos
scripts/                   PDF and preview-image makers (Playwright)
```

Fonts are self-hosted, so the site works inside WhatsApp's and Instagram's in-app browsers. It respects the phone's "reduce motion" setting.
