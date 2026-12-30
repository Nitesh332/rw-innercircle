"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import BusinessCard from "./BusinessCard";
import HeroChart from "./HeroChart";
import LatestVideos from "./LatestVideos";
import Pillars from "./Pillars";
import { GREET, LANGS, NON_LATIN, useLang, useTheme } from "@/i18n";
import { MEMBERSHIP } from "@/lib/site";
import type { Video } from "@/lib/youtube";

const YOUTUBE = "https://youtube.com/@rw_innercircle";
const EMAIL = "ritikw599@gmail.com";
const WHATSAPP = "+917045637079";

const MEMBERSHIP_QUESTION = `https://wa.me/917045637079?text=${encodeURIComponent(
  "Hi Ritik, I have a question about the RW_InnerCircle Daytrading membership.",
)}`;

const NAV = [
  ["#philosophy", "nav_phil"],
  ["#approach", "nav_app"],
  ["#pillars", "nav_pil"],
  ["#experience", "nav_learn"],
  ["#membership", "nav_mem"],
  ["#channel", "nav_yt"],
  ["#contact", "nav_contact"],
];

// Tiles mix their own titles with pillar titles, as in the design.
const TILES = [
  ["l1_t", "l1_d"],
  ["p1_t", "l2_d"],
  ["l3_t", "l3_d"],
  ["p4_t", "l4_d"],
  ["l5_t", "l5_d"],
  ["l6_t", "l6_d"],
  ["l7_t", "l7_d"],
  ["l8_t", "l8_d"],
];

// What the membership includes, in groups: [group heading, feature keys].
const FEATURES: [string, number[]][] = [
  ["mem_g1", [1, 2]],
  ["mem_g2", [3, 4]],
  ["mem_g3", [5, 6, 7]],
];

/** "$250" in the visitor's language; cents only when the amount has them. */
function money(amount: number, lang: string) {
  const cents = amount % 1 ? 2 : 0;
  // Arabic formatting mixes "US$" with right-to-left text badly, so it shows "$250" like English.
  const locale = lang === "zh" ? "zh-CN" : lang === "ar" ? "en-US" : lang;
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: MEMBERSHIP.currency,
    minimumFractionDigits: cents,
    maximumFractionDigits: cents,
  }).format(amount);
}

const GREET_KEYS = Object.keys(GREET);

function Greeting() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((n) => n + 1), 2300);
    return () => clearInterval(id);
  }, []);
  const k = GREET_KEYS[i % GREET_KEYS.length];
  return (
    <div className="greet" aria-hidden="true">
      <i />
      <span lang={k}>{GREET[k]}</span>
    </div>
  );
}

function CopyButton({ text, t }: { text: string; t: (key: string) => string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(id);
  }, [copied]);
  return (
    <button
      className="cp"
      type="button"
      onClick={() => navigator.clipboard?.writeText(text).then(() => setCopied(true), () => {})}
    >
      {copied ? t("ct_copied") : t("ct_copy")}
    </button>
  );
}

export default function Site({ videos, stripe }: { videos: Video[]; stripe: boolean }) {
  const { lang, setLang, t } = useLang();
  const [theme, setTheme] = useTheme();

  // Keep <html> in step with the chosen language and theme.
  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    root.toggleAttribute("data-nl", NON_LATIN.includes(lang));
  }, [lang]);
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <>
      <a className="promo" href="#membership" data-track="membership_banner_click">
        <span>{t("mem_open")}</span>
        <b>
          {t("mem_join")} <i aria-hidden="true">→</i>
        </b>
      </a>
      <header className="site-header">
        <div className="wrap bar">
          <a className="brand" href="#top" aria-label="RW_InnerCircle">
            <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <circle cx="14" cy="14" r="12.5" style={{ stroke: "var(--line)" }} />
              <circle cx="14" cy="14" r="8" style={{ stroke: "var(--mute)" }} />
              <circle cx="14" cy="14" r="3.4" style={{ fill: "var(--accent)", stroke: "none" }} />
            </svg>
            <span>
              RW<b>_</b>InnerCircle
            </span>
          </a>
          <nav className="site-nav" aria-label="Sections">
            {NAV.map(([href, key]) => (
              <a key={href} href={href}>
                {t(key)}
              </a>
            ))}
          </nav>
          <div className="ctl">
            <select aria-label="Language" value={lang} onChange={(e) => setLang(e.target.value)}>
              {LANGS.map(([code, name]) => (
                <option key={code} value={code}>
                  {name}
                </option>
              ))}
            </select>
            <button
              className="ibtn"
              type="button"
              aria-label="Theme"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 3v18" />
                <path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        <div className="hero">
          <div className="wrap hero-grid">
            <div className="hero-text">
              <Greeting />
              <div className="eyebrow">{t("hero_eyebrow")}</div>
              <h1>{t("hero_h1")}</h1>
              <p className="lead">{t("hero_p")}</p>
              <div className="btns">
                <a className="btn pri" href="#contact">
                  {t("cta_intro")}
                </a>
                <a className="btn" href={YOUTUBE} target="_blank" rel="noopener noreferrer">
                  {t("cta_yt")}
                </a>
              </div>
              <div className="langs">
                <div className="eyebrow">{t("lang_label")}</div>
                <div className="chips" role="group" aria-label="Language">
                  {LANGS.map(([code, name]) => (
                    <button
                      key={code}
                      type="button"
                      className="chip"
                      lang={code}
                      aria-pressed={lang === code}
                      onClick={() => setLang(code)}
                    >
                      {name}
                    </button>
                  ))}
                </div>
              </div>
              <div className="tagline">
                {t("tag1")}
                <span>{t("tag2")}</span>
              </div>
            </div>
            <div className="chartbox">
              <HeroChart theme={theme} />
              <div className="note">{t("chart_note")}</div>
            </div>
          </div>
        </div>

        <section id="philosophy" className="alt">
          <div className="wrap">
            <div className="head">
              <div className="eyebrow">{t("phil_eyebrow")}</div>
              <h2>{t("phil_h2")}</h2>
              <p>{t("phil_p")}</p>
            </div>
            <div className="trio">
              {[1, 2, 3].map((n) => (
                <div className="card" key={n}>
                  <div className="eyebrow">{t(`c${n}_l`)}</div>
                  <h3>{t(`c${n}_t`)}</h3>
                </div>
              ))}
            </div>
            <p className="closing">{t("phil_close")}</p>
          </div>
        </section>

        <section id="approach">
          <div className="wrap">
            <div className="head">
              <div className="eyebrow">{t("app_eyebrow")}</div>
              <h2>{t("app_h2")}</h2>
              <p>{t("app_p")}</p>
            </div>
            <div className="tbl">
              <table>
                <thead>
                  <tr>
                    <th scope="col">{t("th_conv")}</th>
                    <th scope="col">{t("th_rw")}</th>
                  </tr>
                </thead>
                <tbody>
                  {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                    <tr key={n}>
                      <td>{t(`r${n}a`)}</td>
                      <td>{t(`r${n}b`)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="closing">{t("app_close")}</p>
          </div>
        </section>

        <section id="pillars" className="alt">
          <div className="wrap">
            <div className="head">
              <div className="eyebrow">{t("pil_eyebrow")}</div>
              <h2>{t("pil_h2")}</h2>
            </div>
            <Pillars t={t} />
            <p className="pq">{t("pil_quote")}</p>
          </div>
        </section>

        <section id="experience">
          <div className="wrap">
            <div className="head">
              <div className="eyebrow">{t("learn_eyebrow")}</div>
              <h2>{t("learn_h2")}</h2>
              <p>{t("learn_p")}</p>
            </div>
            <div className="grid8">
              {TILES.map(([title, desc]) => (
                <div className="tile" key={title + desc}>
                  <h3>{t(title)}</h3>
                  <p>{t(desc)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="alt">
          <div className="wrap who">
            <div className="head" style={{ margin: 0 }}>
              <div className="eyebrow">{t("who_eyebrow")}</div>
              <h2>{t("who_h2")}</h2>
            </div>
            <div className="col">
              <p>{t("who_p1")}</p>
              <p>{t("who_p2")}</p>
            </div>
          </div>
        </section>

        <section id="membership">
          <div className="wrap">
            <div className="head">
              <div className="eyebrow">{t("nav_mem")}</div>
              <h2>{t("mem_h2")}</h2>
              <p>{t("mem_p")}</p>
            </div>
            <div className="plan">
              <div className="feats">
                {FEATURES.map(([group, items]) => (
                  <div key={group}>
                    <h3 className="grp">{t(group)}</h3>
                    <ul>
                      {items.map((n) => (
                        <li key={n}>
                          <h4>{t(`mem_f${n}`)}</h4>
                          <p>{t(`mem_f${n}d`)}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="join">
                <p className="all">{t("mem_all")}</p>
                <div className="fee">
                  {MEMBERSHIP.listPrice > MEMBERSHIP.price && (
                    <s>
                      <span className="sr-only">{t("mem_was")} </span>
                      {money(MEMBERSHIP.listPrice, lang)}
                    </s>
                  )}
                  <span className="now">{money(MEMBERSHIP.price, lang)}</span>
                  <small>{t("mem_month")}</small>
                </div>
                {MEMBERSHIP.listPrice > MEMBERSHIP.price && (
                  <span className="off">
                    {t("mem_off").replace("{n}", String(Math.round((1 - MEMBERSHIP.price / MEMBERSHIP.listPrice) * 100)))}
                  </span>
                )}
                <a className="btn pri" href={MEMBERSHIP.joinUrl} target="_blank" rel="noopener noreferrer" data-track="membership_join_click">
                  {stripe ? t("mem_join_with").replace("{p}", "Whop") : t("mem_join")}{" "}
                  <span aria-hidden="true">{lang === "ar" ? "←" : "→"}</span>
                </a>
                {stripe && (
                  // A plain form, so it works before the page's scripts load.
                  <form action="/api/checkout" method="post">
                    <button type="submit" className="btn stripe" data-track="membership_stripe_click">
                      {t("mem_join_with").replace("{p}", "Stripe")} <span aria-hidden="true">{lang === "ar" ? "←" : "→"}</span>
                    </button>
                  </form>
                )}
                <a className="ask" href={MEMBERSHIP_QUESTION} target="_blank" rel="noopener noreferrer" data-track="membership_question_click">
                  {t("mem_q")}
                </a>
                <p>{t("mem_bill")}</p>
                <p className="risk-note">{t("mem_note")}</p>
              </div>
            </div>
          </div>
        </section>

        <section id="channel">
          <div className="wrap">
            <div className="yt">
              <div>
                <div className="eyebrow">{t("yt_eyebrow")}</div>
                <h2>{t("yt_h2")}</h2>
                <p>{t("yt_p")}</p>
                <span className="ytlink">youtube.com/@rw_innercircle</span>
              </div>
              <a className="btn pri" href={YOUTUBE} target="_blank" rel="noopener noreferrer">
                {t("cta_yt")}
              </a>
            </div>
            <LatestVideos
              videos={videos}
              lang={lang}
              title={t("yt_latest")}
              prevLabel={t("yt_prev")}
              nextLabel={t("yt_next")}
            />
          </div>
        </section>

        <section id="contact" className="alt">
          <div className="wrap contact">
            <div>
              <div className="head" style={{ margin: 0 }}>
                <div className="eyebrow">{t("ct_eyebrow")}</div>
                <h2>{t("ct_h2")}</h2>
                <p>{t("ct_p")}</p>
              </div>
              <div className="cd">
                <div className="row">
                  <span className="k">{t("ct_email")}</span>
                  <a className="v" dir="ltr" href={`mailto:${EMAIL}`}>
                    {EMAIL}
                  </a>
                  <CopyButton text={EMAIL} t={t} />
                </div>
                <div className="row">
                  <span className="k">WhatsApp</span>
                  <a className="v" dir="ltr" href="https://wa.me/917045637079" target="_blank" rel="noopener noreferrer">
                    +91 70456 37079
                  </a>
                  <CopyButton text={WHATSAPP} t={t} />
                </div>
                <div className="row">
                  <span className="k">YouTube</span>
                  <a className="v" dir="ltr" href={YOUTUBE} target="_blank" rel="noopener noreferrer">
                    youtube.com/@rw_innercircle
                  </a>
                </div>
              </div>
            </div>
            <BusinessCard flipLabel={t("card_flip")} hint={t("card_hint")} />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap">
          <div className="tg">{t("tag1")}</div>
          <p className="risk">{t("risk")}</p>
          <nav className="legal-links" aria-label="Legal">
            <Link href="/terms">{t("ft_terms")}</Link>
            <Link href="/privacy">{t("ft_privacy")}</Link>
            <Link href="/refund">{t("ft_refund")}</Link>
          </nav>
          <p>{t("rights")}</p>
        </div>
      </footer>
    </>
  );
}
