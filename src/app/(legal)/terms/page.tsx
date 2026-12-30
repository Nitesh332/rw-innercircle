import type { Metadata } from "next";
import Link from "next/link";
import { Fill } from "@/components/Fill";
import { LEGAL, MEMBERSHIP } from "@/lib/site";
import { STRIPE_READY } from "@/lib/stripe";

export const metadata: Metadata = {
  title: "Terms",
  description: "The terms for using the RW_InnerCircle website and membership.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <>
      <h1>Terms</h1>
      <p>
        These terms apply to this website and to the RW_InnerCircle membership, run by{" "}
        <Fill value={LEGAL.businessName} label="registered business name" /> (&ldquo;we&rdquo;, &ldquo;us&rdquo;). By
        using the website or buying a membership, you agree to them.
      </p>

      <h2>Education only</h2>
      <p>
        Everything on this website and in the membership is for education. We do not give investment advice, trading
        signals, or recommendations to buy or sell any security, and we do not manage money for anyone. We do not
        promise or guarantee any return.
      </p>

      <h2>Trading risk</h2>
      <p>
        Trading involves a substantial risk of loss and is not suitable for everyone. Past results do not guarantee
        future performance. You are responsible for your own trading decisions and for any losses. Consider taking
        independent professional advice before you trade.
      </p>

      <h2>Membership</h2>
      <ul>
        <li>You must be at least 18 years old to buy a membership.</li>
        <li>
          The Daytrading membership covers daily market analysis, trade setups that show how our method is applied, a
          risk management framework, stop-loss protocols, a trade journal, performance analytics and community
          discussion. Setups are worked examples for learning, not instructions to trade.
        </li>
        <li>
          The price is shown on this website and at checkout. The checkout price is the one you pay. A discounted price
          may apply for a limited time.
        </li>
        <li>Your membership starts once your payment is complete and your access is confirmed.</li>
        <li>
          The membership is a subscription. You are charged every {MEMBERSHIP.billingDays} days until you cancel. You can
          cancel at any time, and you keep access until the end of the period you have paid for.
        </li>
        <li>We may change what is included or the price. A price change applies only from your next billing date, after we tell you.</li>
      </ul>

      <h2>Payment and refunds</h2>
      <p>
        {STRIPE_READY
          ? "Payments are taken on the checkout page of the provider you choose, Whop or Stripe, and that provider’s terms also apply. If you paid through Whop you can cancel in your Whop account; whichever you used, you can also cancel by contacting us."
          : "Payments are taken by Whop on its own checkout page, and Whop’s terms also apply. You can cancel your subscription in your Whop account or by contacting us."}{" "}
        Our <Link href="/refund">refund and cancellation policy</Link> explains when you can get your money back.
      </p>

      <h2>Fair use</h2>
      <ul>
        <li>The membership is for you alone. Do not share your access.</li>
        <li>Do not record, copy, resell or publish sessions or materials without our written permission.</li>
        <li>Treat other members and our team with respect.</li>
      </ul>
      <p>We may end the membership of anyone who seriously or repeatedly breaks these rules.</p>

      <h2>Our content</h2>
      <p>
        The website, sessions and materials belong to us or to the people who licensed them to us. The charts and the
        card simulator on this website are illustrations, not live market data.
      </p>

      <h2>Our responsibility to you</h2>
      <p>
        As far as the law allows, we are not liable for trading losses or for indirect losses, and our total liability
        for a membership is limited to the fee you paid for it. Nothing in these terms removes rights that the law
        gives you as a consumer.
      </p>

      <h2>Changes and governing law</h2>
      <p>
        We may update these terms and will change the date below when we do. Changes do not reduce what you already paid
        for. These terms are governed by the laws of India, and the courts of{" "}
        <Fill value={LEGAL.courtCity} label="city" /> have jurisdiction, subject to your rights as a consumer.
      </p>
    </>
  );
}
