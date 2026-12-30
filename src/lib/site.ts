// One place for the facts search engines, social previews and analytics need.

/** Public address of the site. Set NEXT_PUBLIC_SITE_URL in Vercel once you add a custom domain. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://rw-innercircle.vercel.app").replace(/\/$/, "");

export const SITE_NAME = "RW_InnerCircle";
export const TAGLINE = "The Market Beyond the Narrative";
export const DESCRIPTION =
  "RW_InnerCircle is an independent trading research initiative studying markets through time, price, liquidity and market structure. Live market execution, risk management and a 3D candlestick simulator, in 12 languages.";

export const KEYWORDS = [
  "RW_InnerCircle",
  "trading research",
  "market structure",
  "liquidity",
  "price action",
  "buyside liquidity",
  "sellside liquidity",
  "risk management",
  "live market execution",
  "tape reading",
  "trading education India",
  "candlestick simulator",
];

export const YOUTUBE_URL = "https://www.youtube.com/@rw_innercircle";
export const EMAIL = "ritikw599@gmail.com";

/**
 * Hosted payment page for the membership (Razorpay Payment Page, Stripe Payment Link, …).
 * The "Pay online" button stays hidden until a valid https address is set.
 */
const paymentUrl = process.env.NEXT_PUBLIC_MEMBERSHIP_PAYMENT_URL?.trim();
export const MEMBERSHIP_PAYMENT_URL = paymentUrl?.startsWith("https://") ? paymentUrl : undefined;

/** Google Analytics 4 measurement ID (G-XXXXXXX). Analytics stays off until it is set. */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
/** The content value of Google Search Console's HTML-tag verification. */
export const GOOGLE_VERIFICATION = process.env.GOOGLE_SITE_VERIFICATION;

/**
 * Details the terms, privacy and refund pages need. While any is empty, those pages
 * show a highlighted blank and a draft notice, and stay out of search results.
 */
export const LEGAL = {
  businessName: "",
  address: "",
  courtCity: "",
};
export const LEGAL_READY = Object.values(LEGAL).every(Boolean);
export const LEGAL_UPDATED = "28 December 2026";

/** Refund rules, in days: how long a member can ask, and how long we take to send the money. */
export const REFUND_WINDOW_DAYS = 7;
export const REFUND_PROCESSING_DAYS = 7;
