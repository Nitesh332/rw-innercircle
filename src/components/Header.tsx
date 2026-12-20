"use client";

import { useEffect, useState } from "react";
import LanguageSwitcher from "./LanguageSwitcher";

const LINKS = [
  { href: "#philosophy", label: "Philosophy" },
  { href: "#method", label: "Our approach" },
  { href: "#who", label: "Who we are" },
  { href: "#journal", label: "Public journal" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Lock page scroll while the mobile menu is open.
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth > 850 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="wrap nav">
        <a className="brand notranslate" translate="no" href="#home">
          RW<span>_</span>InnerCircle
        </a>
        <nav className={`navlinks${open ? " open" : ""}`} id="navlinks" aria-label="Main">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="navright">
          <LanguageSwitcher />
          <button
            type="button"
            className={`menu${open ? " is-open" : ""}`}
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="navlinks"
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
