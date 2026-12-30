// Server-only: reads the Stripe secret key. Never import this from a "use client" file.
import Stripe from "stripe";

const secretKey = process.env.STRIPE_SECRET_KEY?.trim();
const priceId = process.env.STRIPE_PRICE_ID?.trim();

/**
 * True once both Stripe settings are present in Vercel. The "Join with Stripe" button,
 * the checkout route and the Stripe lines in the terms all stay off until then.
 */
export const STRIPE_READY = Boolean(secretKey?.startsWith("sk_") && priceId?.startsWith("price_"));

/** The recurring Stripe price for the membership ($250 every 30 days, set up in the Stripe dashboard). */
export const STRIPE_PRICE_ID = priceId ?? "";

let client: Stripe | undefined;
export function stripe(): Stripe {
  if (!STRIPE_READY || !secretKey) throw new Error("Stripe is not configured");
  client ??= new Stripe(secretKey);
  return client;
}
