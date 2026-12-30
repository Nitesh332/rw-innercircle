import type { Metadata } from "next";
import { REFUND_PROCESSING_DAYS, REFUND_WINDOW_DAYS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Refunds and cancellation",
  description: "When you can cancel an RW_InnerCircle membership and get a refund.",
  alternates: { canonical: "/refund" },
};

export default function Refund() {
  return (
    <>
      <h1>Refunds and cancellation</h1>
      <p>This policy covers fees paid for the RW_InnerCircle membership.</p>

      <h2>When you get a full refund</h2>
      <ul>
        <li>
          You ask within {REFUND_WINDOW_DAYS} days of paying and have not yet attended a session or received membership
          materials.
        </li>
        <li>You were charged twice, or charged the wrong amount. We refund the extra amount.</li>
        <li>You paid, but we cannot give you access to the membership.</li>
      </ul>

      <h2>When we do not refund</h2>
      <ul>
        <li>More than {REFUND_WINDOW_DAYS} days have passed since you paid.</li>
        <li>You have attended a session or received membership materials.</li>
        <li>You made a trading loss. The membership is for education and does not promise results.</li>
        <li>We ended your membership because you seriously or repeatedly broke our terms.</li>
      </ul>
      <p>
        If we stop the membership before your paid period ends, we refund the unused part. Nothing here removes rights
        that the law gives you as a consumer.
      </p>

      <h2>How to cancel or ask for a refund</h2>
      <p>
        Email or WhatsApp us using the contact details below. Include your name, the date you paid and your payment ID.
        If you paid through Whop, you can also cancel at any time in your Whop account. If no refund applies, you keep your access until your
        paid period ends.
      </p>

      <h2>When the money arrives</h2>
      <p>
        Once we approve a refund, we send it to your original payment method within {REFUND_PROCESSING_DAYS} working
        days. Your bank may take a few more days to show it.
      </p>

      <h2>Delivery</h2>
      <p>The membership is a service. We do not ship any physical goods.</p>
    </>
  );
}
