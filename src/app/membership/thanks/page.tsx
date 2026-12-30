import type { Metadata } from "next";
import Link from "next/link";
import LegalShell from "@/components/LegalShell";
import { EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Payment received",
  robots: { index: false, follow: false },
};

// Stripe sends members here after a successful checkout.
export default function Thanks() {
  return (
    <LegalShell>
      <h1>Thank you for joining</h1>
      <p>Your payment went through. Stripe has emailed your receipt to the address you gave at checkout.</p>
      <h2>What happens next</h2>
      <p>
        We will email you the details for joining the membership. If you have not heard from us, or have any question,
        message us on <a href="https://wa.me/917045637079">WhatsApp</a> or email{" "}
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
      </p>
      <p>
        <Link href="/">Back to the home page</Link>
      </p>
    </LegalShell>
  );
}
