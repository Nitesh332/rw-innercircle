import { GoogleAnalytics } from "@next/third-parties/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata, Viewport } from "next";
import {
  Fraunces,
  Inter,
  JetBrains_Mono,
  Noto_Sans_Arabic,
  Noto_Sans_Bengali,
  Noto_Sans_Devanagari,
  Noto_Sans_Gujarati,
  Noto_Sans_SC,
  Noto_Sans_Tamil,
  Noto_Sans_Telugu,
} from "next/font/google";
import TrackClicks from "@/components/TrackClicks";
import {
  DESCRIPTION,
  EMAIL,
  GA_ID,
  GOOGLE_VERIFICATION,
  KEYWORDS,
  SITE_NAME,
  SITE_URL,
  TAGLINE,
  YOUTUBE_URL,
} from "@/lib/site";
import "./globals.css";

const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"] });

// Script fonts only download when a page shows text in that script.
const deva = Noto_Sans_Devanagari({ variable: "--font-deva", subsets: ["devanagari"], preload: false });
const beng = Noto_Sans_Bengali({ variable: "--font-beng", subsets: ["bengali"], preload: false });
const taml = Noto_Sans_Tamil({ variable: "--font-taml", subsets: ["tamil"], preload: false });
const telu = Noto_Sans_Telugu({ variable: "--font-telu", subsets: ["telugu"], preload: false });
const gujr = Noto_Sans_Gujarati({ variable: "--font-gujr", subsets: ["gujarati"], preload: false });
const arab = Noto_Sans_Arabic({ variable: "--font-arab", subsets: ["arabic"], preload: false });
const sc = Noto_Sans_SC({ variable: "--font-sc", subsets: ["latin"], preload: false });

const fontVars = [fraunces, inter, mono, deva, beng, taml, telu, gujr, arab, sc]
  .map((f) => f.variable)
  .join(" ");

const TITLE = `${SITE_NAME} | ${TAGLINE}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: `%s | ${SITE_NAME}` },
  description: DESCRIPTION,
  keywords: KEYWORDS,
  applicationName: SITE_NAME,
  authors: [{ name: "Ritik", url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "finance",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE_NAME,
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  formatDetection: { telephone: false, email: false, address: false },
  ...(GOOGLE_VERIFICATION ? { verification: { google: GOOGLE_VERIFICATION } } : {}),
};

// Structured data: tells Google who runs the site and links it to the YouTube channel.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#org`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/apple-icon`,
      description: DESCRIPTION,
      email: EMAIL,
      founder: { "@type": "Person", name: "Ritik" },
      sameAs: [YOUTUBE_URL],
      contactPoint: [
        { "@type": "ContactPoint", contactType: "customer support", email: EMAIL, telephone: "+91-70456-37079", availableLanguage: ["English", "Hindi", "Marathi"] },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: DESCRIPTION,
      publisher: { "@id": `${SITE_URL}/#org` },
      inLanguage: ["en", "hi", "mr", "bn", "ta", "te", "gu", "es", "fr", "pt", "ar", "zh"],
    },
  ],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0e0f11",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fontVars} suppressHydrationWarning>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
        <TrackClicks ga={!!GA_ID} />
        <Analytics />
        <SpeedInsights />
      </body>
      {GA_ID && <GoogleAnalytics gaId={GA_ID} />}
    </html>
  );
}
