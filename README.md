# rw-innercircle

Website for RW_InnerCircle — *The Market Beyond the Narrative.* Built with Next.js, responsive on mobile and desktop, with an 18-language switcher powered by Google Translate.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm start
```

## Where things are

- `src/app/page.tsx` — page content and sections
- `src/components/Header.tsx` — top bar and mobile menu
- `src/components/LanguageSwitcher.tsx` — language dropdown
- `src/app/globals.css` — theme and responsive styles

- `src/app/(legal)/` — terms, privacy and refund pages; business details and refund days are in `src/lib/site.ts`

## SEO and analytics

Built in: page title and description, canonical URL, Open Graph / X preview image
(`src/app/opengraph-image.tsx`), `robots.txt`, `sitemap.xml`, web app manifest, icons,
and schema.org structured data (Organization + WebSite) in `src/app/layout.tsx`.
Shared facts (site URL, description, keywords) live in `src/lib/site.ts`.

Set these in **Vercel → Project → Settings → Environment Variables**, then redeploy:

| Variable | What it does |
| --- | --- |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 measurement ID (`G-…`). Analytics stays off until set. |
| `GOOGLE_SITE_VERIFICATION` | The `content` value from Google Search Console's "HTML tag" verification. |
| `NEXT_PUBLIC_MEMBERSHIP_PAYMENT_URL` | Optional. Overrides the Whop checkout link of the "Join" button (`https://…` only). Price and promo are in `MEMBERSHIP` in `src/lib/site.ts`. |
| `STRIPE_SECRET_KEY` | Stripe secret key (`sk_…`). With `STRIPE_PRICE_ID`, turns on the "Join with Stripe" button. Server-only. |
| `STRIPE_PRICE_ID` | The membership's recurring Stripe price (`price_…`). |
| `NEXT_PUBLIC_SITE_URL` | Only if you move to a custom domain (default `https://rw-innercircle.vercel.app`). |

Click events sent to Google Analytics and Vercel Analytics: `video_click`,
`youtube_channel_click`, `whatsapp_click`, `email_click`,
`membership_banner_click`, `membership_request_click`, `membership_pay_click` (`src/components/TrackClicks.tsx`).
Vercel Analytics and Speed Insights need enabling once in the Vercel dashboard.
