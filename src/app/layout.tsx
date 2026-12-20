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

export const metadata: Metadata = {
  title: "RW_InnerCircle | The Market Beyond the Narrative",
  description:
    "Multilingual site for RW_InnerCircle, an independent trading research initiative: market structure, liquidity, risk management and a 3D candlestick simulator.",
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
      <body>{children}</body>
    </html>
  );
}
