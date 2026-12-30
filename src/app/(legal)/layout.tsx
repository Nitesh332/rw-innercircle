import type { Metadata } from "next";
import LegalShell from "@/components/LegalShell";
import { EMAIL, LEGAL, LEGAL_READY, LEGAL_UPDATED } from "@/lib/site";
import { Fill } from "@/components/Fill";

export const metadata: Metadata = LEGAL_READY ? {} : { robots: { index: false, follow: true } };

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <LegalShell>
      {!LEGAL_READY && <p className="draft">Draft. The highlighted details still need to be filled in.</p>}
      {children}
      <h2>Contact</h2>
      <p>
        <Fill value={LEGAL.businessName} label="registered business name" />
        <br />
        <Fill value={LEGAL.address} label="business address" />
        <br />
        Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <br />
        Phone and WhatsApp: <a href="https://wa.me/917045637079">+91 70456 37079</a>
      </p>
      <p className="updated">Last updated: {LEGAL_UPDATED}</p>
    </LegalShell>
  );
}
