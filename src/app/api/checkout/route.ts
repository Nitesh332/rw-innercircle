import { SITE_URL } from "@/lib/site";
import { STRIPE_PRICE_ID, STRIPE_READY, stripe } from "@/lib/stripe";

// The "Join with Stripe" form posts here. We create a Stripe Checkout session for the
// monthly membership and send the visitor to Stripe's hosted payment page.
// Redirects use SITE_URL, never the request's Host header.
export async function POST() {
  const back = `${SITE_URL}/#membership`;
  if (!STRIPE_READY) return Response.redirect(back, 303);

  try {
    const session = await stripe().checkout.sessions.create({
      mode: "subscription",
      line_items: [{ price: STRIPE_PRICE_ID, quantity: 1 }],
      success_url: `${SITE_URL}/membership/thanks`,
      cancel_url: back,
      allow_promotion_codes: true,
      billing_address_collection: "auto",
    });
    if (!session.url) throw new Error("Stripe returned no checkout URL");
    return Response.redirect(session.url, 303);
  } catch (err) {
    console.error("Stripe checkout failed:", err instanceof Error ? err.message : err);
    return Response.redirect(`${SITE_URL}/membership/payment-problem`, 303);
  }
}

// A visitor who opens the address directly gets the membership section, not an error.
export function GET() {
  return Response.redirect(`${SITE_URL}/#membership`, 303);
}
