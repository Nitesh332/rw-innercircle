import type { Metadata } from "next";
import { Fill } from "@/components/Fill";
import { GA_ID, LEGAL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What information RW_InnerCircle collects, why, and the choices you have.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <>
      <h1>Privacy</h1>
      <p>
        This page explains what personal information{" "}
        <Fill value={LEGAL.businessName} label="registered business name" /> (&ldquo;we&rdquo;, &ldquo;us&rdquo;)
        collects through this website and the RW_InnerCircle membership, and what we do with it.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>
          <strong>When you contact us:</strong> your phone number or email address, your name and whatever you write to
          us on WhatsApp or by email.
        </li>
        <li>
          <strong>When you pay online:</strong> the contact details you enter and the status of your payment, which the
          payment provider shares with us. You enter card, UPI or bank details on the provider&rsquo;s page. We do not
          see or store your full card number, PIN or password.
        </li>
        <li>
          <strong>When you are a member:</strong> your attendance and our notes from your evaluations.
        </li>
        <li>
          <strong>When you visit the website:</strong> pages viewed, clicks on key links, page speed, device and browser
          type, and approximate location.
        </li>
      </ul>
      <p>The website has no sign-up form or user account.</p>

      <h2>Analytics and storage on your device</h2>
      <p>
        We use Vercel Web Analytics and Speed Insights to see how the website is used and how fast it loads.
        {GA_ID && " We also use Google Analytics, which sets cookies to tell visits apart."} Your language and theme
        choices are saved in your own browser so that the website remembers them. You can clear them in your browser
        settings.
      </p>

      <h2>Why we use it</h2>
      <ul>
        <li>To reply to you, confirm your membership and run it.</li>
        <li>To handle payments, refunds and accounting.</li>
        <li>To improve the website.</li>
        <li>To meet our legal duties.</li>
      </ul>
      <p>We do not sell your personal information.</p>

      <h2>Who else handles it</h2>
      <p>
        We share information only with the services we need: Vercel (hosting and analytics),
        {GA_ID && " Google Analytics,"} WhatsApp and our email provider (messages) and our payment provider (payments).
        We may also share it where the law requires. These services have their own privacy policies and may process
        information outside India. Links to YouTube and WhatsApp take you to websites that we do not control.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep messages and membership records for as long as we need them for the purposes above, and payment records
        for as long as tax and accounting law requires. After that we delete them.
      </p>

      <h2>Your choices</h2>
      <p>
        You can ask us for a copy of your personal information, ask us to correct or delete it, or withdraw your consent.
        You can also send us a complaint about how we handle it. Use the contact details below. We may need to keep some
        records where the law requires it.
      </p>

      <h2>Children</h2>
      <p>The membership is for people aged 18 and over. We do not knowingly collect information from children.</p>

      <h2>Changes</h2>
      <p>If we change this page, we will update the date below.</p>
    </>
  );
}
