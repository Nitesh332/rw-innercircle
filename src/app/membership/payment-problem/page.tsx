import type { Metadata } from "next";
import Link from "next/link";
import LegalShell from "@/components/LegalShell";
import { MEMBERSHIP } from "@/lib/site";

export const metadata: Metadata = {
  title: "Checkout unavailable",
  robots: { index: false, follow: false },
};

// Shown when the Stripe checkout could not be started. No money was taken.
export default function PaymentProblem() {
  return (
    <LegalShell>
      <h1>Card checkout is not available right now</h1>
      <p>We could not open the Stripe payment page. You have not been charged.</p>
      <p>
        You can <a href={MEMBERSHIP.joinUrl}>join through Whop</a> instead, try again in a few minutes, or message us on{" "}
        <a href="https://wa.me/917045637079">WhatsApp</a>.
      </p>
      <p>
        <Link href="/#membership">Back to the membership</Link>
      </p>
    </LegalShell>
  );
}
