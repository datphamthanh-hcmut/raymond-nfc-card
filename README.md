# Raymond Pham · NFC Contact Card

Mobile-first contact card for **Raymond Pham — Data Analytics Engineer**. Customized from [vutranquangminh/vutranquangminh](https://github.com/vutranquangminh/vutranquangminh).

The root URL opens `/card`. Portfolio, LinkedIn, phone, chat links and email are directly accessible. Save contact downloads a vCard with the job title and both emails. Techcombank and MoMo QR images open in dialogs under the expanded Payment details section.

## 1. Run locally

Use **Node.js 22** (version specified in `.nvmrc` and `package.json`).

```bash
nvm use
npm ci
npm run dev
```

Open http://localhost:3000. The ZIP includes `.env.local` with your current card data. It is ignored by Git and excluded from Vercel uploads.

If starting from a fresh GitHub clone, copy `.env.example` to `.env.local` and fill in CARD_DATA. Without CARD_DATA, the public contact fields still work; the extra email and payment accounts are omitted.

## 2. Push to your own GitHub repository

Create an **empty repository** on GitHub. Then open a terminal in this extracted folder and run:

```bash
git init -b main
git add .
git commit -m "Create Raymond Pham NFC contact card"
git remote add origin https://github.com/YOUR_USERNAME/raymond-nfc-card.git
git push -u origin main
```

Replace `YOUR_USERNAME` and the repository name with your own. The ZIP contains no `.git` history or remote configuration, so it cannot push changes to the original author's repository.

## 3. Deploy on Vercel

1. Import your new GitHub repository into Vercel.
2. Framework: **Next.js**. Node.js: **22.x**. Build command: `npm run build`.
3. Add `CARD_DATA` as an environment variable. Copy the JSON after `CARD_DATA=` from your included `.env.local`; paste only the JSON, not the variable name.
4. Add `NEXT_PUBLIC_SITE_URL` with the final HTTPS address of this NFC card, such as `https://YOUR_CARD_PROJECT.vercel.app`.
5. Deploy. If you add or change the domain/environment variables after the first deployment, redeploy.

Your existing external portfolio at https://raymondpham.vercel.app/ is linked from the card. Use a separate Vercel project for this card if you want to keep the existing portfolio deployment.

## 4. Write the NFC card

In NFC Tools, choose **Write → Add a record → URL**, enter your final HTTPS address ending in `/card`, then write to the NFC tag. Compatible phones show a notification which opens the contact screen. The recipient does not need an app.

## Edit content

| Content | File |
| --- | --- |
| Public identity, job title and links | `app/data/profile.ts` |
| Extra email and payment details | `.env.local` locally; `CARD_DATA` on Vercel |
| Contact layout and interactions | `lib/contact-ui.mjs` |
| Mobile styles and animation | `app/components/contact/contact.css` |
| Portrait | `public/assets/avatar.jpg` |
| Payment QR images | `public/assets/payments/` |
| vCard generation | `lib/vcard.ts` |

The supplied QR images are used unchanged. A recipient with the page or image URL can view them. CARD_DATA controls configuration; it is not an authentication system.

## Offline preview

Open `preview.html` directly, without installing dependencies. To regenerate it after editing the configuration:

```bash
npm run preview:offline
```

The offline preview is generated from the same renderer and CSS as the Next.js page. It and its vCard are ignored by Git and excluded from the Vercel upload. You can always generate them locally when `.env.local` is available.

## Validation

```bash
npm run lint
npm run typecheck
npm run build
```

Verified in the packaging environment: HTML structure, local image paths, configured destinations, English labels, saved contact name/title/email/phone, clipboard handler and QR dialog open/close. **Full Next.js lint, typecheck and production build have not been verified:** the environment could not download npm packages. Run the commands above after `npm ci`.

## Template credit

Original architecture and portfolio components: [Vũ Trần Quang Minh](https://github.com/vutranquangminh/vutranquangminh). The supplied template contains no license file; no new license is asserted for the original code.
