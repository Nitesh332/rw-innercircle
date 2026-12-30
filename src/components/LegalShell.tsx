"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useTheme } from "@/i18n";

/** Header and theme for the legal pages, which are in English only. */
export default function LegalShell({ children }: { children: React.ReactNode }) {
  const [theme] = useTheme();
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);
    // Undo what a translated home page may have set before a client-side navigation.
    root.lang = "en";
    root.dir = "ltr";
    root.removeAttribute("data-nl");
  }, [theme]);

  return (
    <>
      <header className="site-header">
        <div className="wrap bar">
          <Link className="brand" href="/">
            <span>
              RW<b>_</b>InnerCircle
            </span>
          </Link>
          <nav className="site-nav" aria-label="Legal">
            <Link href="/terms">Terms</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/refund">Refunds</Link>
          </nav>
        </div>
      </header>
      <main className="wrap legal">{children}</main>
    </>
  );
}
