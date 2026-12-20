import Header from "@/components/Header";

const YOUTUBE = "https://youtube.com/@rw_innercircle";

const principles = [
  {
    num: "01 — THE MODEL",
    title: "A model tells us what to look for.",
    text: "A structured lens for observing time, price, liquidity and market behaviour.",
  },
  {
    num: "02 — THE PROCESS",
    title: "A process tells us how to respond.",
    text: "A repeatable sequence for evaluating conditions and making decisions without improvisation.",
  },
  {
    num: "03 — THE EVIDENCE",
    title: "Evidence tests the interpretation.",
    text: "Market behaviour must confirm or invalidate an idea. An opinion is never proof.",
  },
];

const steps = [
  { title: "Market structure", text: "Context, ranges and key reference points." },
  { title: "Time & price", text: "How behaviour develops across sessions." },
  { title: "Liquidity", text: "Where orders may gather and how price responds." },
  { title: "Execution", text: "Predefined conditions, evidence and invalidation." },
  { title: "Risk control", text: "Risk parameters before any trade decision." },
];

const cycle = ["Observe", "Interpret", "Validate", "Execute", "Review"];

const faqs = [
  {
    q: "Is RW_InnerCircle a signal service?",
    a: "No. The focus is on explaining a methodology and documenting market observation. Nothing here should be treated as a personal trade instruction.",
  },
  {
    q: "Does the website promise profits or returns?",
    a: "No. Trading involves risk, including the possible loss of capital. No result or return is guaranteed.",
  },
  {
    q: "Can beginners explore the material?",
    a: "Yes. Start with the philosophy and approach sections, then watch the public market-observation videos. Learn at your own pace and verify information independently.",
  },
  {
    q: "How can I connect with RW_InnerCircle?",
    a: "Use the contact links below for general enquiries or to request an introduction to the methodology.",
  },
];

const contacts = [
  { href: "mailto:ritikw599@gmail.com", label: "Email · ritikw599@gmail.com", external: false },
  { href: "https://wa.me/917045637079", label: "WhatsApp · +91 70456 37079", external: true },
  { href: YOUTUBE, label: "YouTube · @RW_InnerCircle", external: true },
];

export default function Home() {
  return (
    <>
      <Header />

      <main id="home">
        <section className="hero">
          <div className="wrap hero-inner">
            <div className="eyebrow">Independent market observation · Systematic thinking</div>
            <h1>
              The Market Beyond <em>the Narrative.</em>
            </h1>
            <p className="lead">
              RW_InnerCircle studies financial markets through time, price, liquidity and market
              structure. We focus on systematic observation, objective decision-making and
              disciplined risk management — not signals, hype or promises.
            </p>
            <div className="actions">
              <a className="btn primary" href="#philosophy">
                Understand our purpose
              </a>
              <a className="btn secondary" href={YOUTUBE} target="_blank" rel="noopener noreferrer">
                Watch the live process ↗
              </a>
            </div>
            <div className="tagline">
              Evidence Over Opinion. Process Over Prediction.
              <small>Independent research for independent thinkers.</small>
            </div>
          </div>
        </section>

        <section id="philosophy">
          <div className="wrap">
            <div className="section-head">
              <div className="eyebrow">01 / Our philosophy</div>
              <h2>Understand the market. Do not simply follow it.</h2>
              <p>
                We believe market participation should be guided by a defined process: observe
                conditions, interpret evidence, define invalidation and manage risk. No certainty.
                No guaranteed outcomes. No blind dependence on another person&apos;s opinion.
              </p>
            </div>
            <div className="grid">
              {principles.map((p) => (
                <article className="card" key={p.num}>
                  <div className="num">{p.num}</div>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="method">
          <div className="wrap">
            <div className="section-head">
              <div className="eyebrow">02 / What we study</div>
              <h2>A disciplined framework for reading market behaviour.</h2>
              <p>
                Our observations are organised around connected market conditions rather than
                isolated predictions.
              </p>
            </div>
            <ol className="steps">
              {steps.map((s, i) => (
                <li className="step" key={s.title}>
                  <span className="step-num">{String(i + 1).padStart(2, "0")}</span>
                  <b>{s.title}</b>
                  <span>{s.text}</span>
                </li>
              ))}
            </ol>
            <div className="pillrow">
              {cycle.map((c) => (
                <span className="pill" key={c}>
                  {c}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="who">
          <div className="wrap two">
            <div>
              <div className="eyebrow">03 / Who we are</div>
              <h2 className="statement">
                For people who want to understand the market, not depend on predictions.
              </h2>
            </div>
            <div>
              <p className="plain">
                RW_InnerCircle is an independent trading and market-observation initiative led by
                Ritik. It shares a developing methodology, live observations and lessons from the
                discipline of execution.
              </p>
              <p className="plain">
                The long-term ambition is to build a professional, process-driven trading
                operation. We value transparency, accountability, continuous learning and informed
                decision-making.
              </p>
              <p className="plain">
                Visitors are welcome to explore the material, question the ideas and form their own
                understanding. The purpose is education and transparency — not dependency.
              </p>
            </div>
          </div>
        </section>

        <section id="journal">
          <div className="wrap">
            <div className="feature">
              <div>
                <div className="eyebrow">04 / The public record</div>
                <h2>See the process in real market conditions.</h2>
                <p>
                  The RW_InnerCircle YouTube channel documents market observation, trading
                  execution and risk management. Watch the process, review the decisions and draw
                  your own conclusions.
                </p>
              </div>
              <a className="btn primary" href={YOUTUBE} target="_blank" rel="noopener noreferrer">
                Visit YouTube channel ↗
              </a>
            </div>
          </div>
        </section>

        <section id="faq">
          <div className="wrap">
            <div className="section-head">
              <div className="eyebrow">05 / Start here</div>
              <h2>A few things worth knowing.</h2>
            </div>
            <div className="faq">
              {faqs.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="contact">
          <div className="wrap">
            <div className="contactbox">
              <div className="eyebrow">06 / Get in touch</div>
              <h2 className="statement">Curious about the framework?</h2>
              <p className="plain">
                Reach out for a conversation about the purpose, research approach and operating
                principles of RW_InnerCircle.
              </p>
              <div className="contactlinks notranslate" translate="no">
                {contacts.map((c) => (
                  <a
                    key={c.href}
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {c.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap">
          <div className="footbrand">
            <span className="notranslate" translate="no">
              RW_InnerCircle
            </span>{" "}
            <span className="accent">·</span> Evidence Over Opinion. Process Over Prediction.
          </div>
          <p className="disclaimer">
            Risk disclosure: Trading financial markets, including leveraged products, involves
            substantial risk and may not be suitable for everyone. Nothing on this website is
            investment advice, a market prediction or a promise of returns. Past performance does
            not guarantee future results. Make independent decisions and seek qualified
            professional advice where appropriate.
          </p>
          <div className="copyright">© 2026 RW_InnerCircle. All rights reserved.</div>
        </div>
      </footer>

      <a className="top" href="#home" aria-label="Back to top">
        ↑
      </a>
    </>
  );
}
