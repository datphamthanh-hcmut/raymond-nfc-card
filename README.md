# Raymond Pham · NFC Contact Card

Mobile-first contact card for Raymond Pham — Data Analytics Engineer. Customized from [vutranquangminh/vutranquangminh](https://github.com/vutranquangminh/vutranquangminh).

## Run

Use Node.js 22, then:

```bash
npm ci
npm run dev
```

Open http://localhost:3000. The root redirects to `/card`.

## Deploy

Import this GitHub repository into Vercel as a Next.js project. No CARD_DATA variable is required: email and payment details are included in `app/data/contact-details.json` at the owner's request. Deploy with Node.js 22 and `npm run build`.

Optionally set NEXT_PUBLIC_SITE_URL to the final site address for absolute metadata links. The external Portfolio button goes to https://raymondpham.vercel.app/.

## Edit

| Content | File |
| --- | --- |
| Name, title, links, work email, avatar | `app/data/profile.ts` |
| University email, payment accounts, QR image paths | `app/data/contact-details.json` |
| Layout and interactions | `lib/contact-ui.mjs` |
| Styling and motion | `app/components/contact/contact.css` |
| Avatar and QR files | `public/assets/` |

All contact/payment fields in the JSON are intentionally part of the repository. `.env.local` is no longer read for card details.

## Preview and checks

`npm run preview:offline` regenerates `preview.html` from the same renderer as the Next.js app, without any environment variables.

Run `npm run lint`, `npm run typecheck` and `npm run build` after installing dependencies. Full framework checks remain unverified in the packaging environment because npm access is unavailable. Data rendering, local paths, JavaScript syntax and interactive handlers were checked.

## NFC

Write the deployed HTTPS `/card` URL as a URL record using NFC Tools. Recipients tap the phone notification to open the contact card, with no app installation required.

## Attribution

Original architecture and portfolio components by [Vũ Trần Quang Minh](https://github.com/vutranquangminh/vutranquangminh). No new license is asserted for the original code.
