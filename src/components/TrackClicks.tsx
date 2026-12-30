"use client";

import { sendGAEvent } from "@next/third-parties/google";
import { track } from "@vercel/analytics";
import { useEffect } from "react";

// Reports clicks on the links that matter (YouTube, WhatsApp, email, videos, membership)
// to Google Analytics and Vercel Analytics, without touching each link.
function classify(href: string): string | null {
  if (href.startsWith("mailto:")) return "email_click";
  if (href.includes("wa.me/")) return "whatsapp_click";
  if (/youtube\.com\/(watch|shorts)/.test(href)) return "video_click";
  if (href.includes("youtube.com/")) return "youtube_channel_click";
  return null;
}

export default function TrackClicks({ ga }: { ga: boolean }) {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.("a[href], [data-track]") as HTMLElement | null;
      if (!el) return;
      const href = el instanceof HTMLAnchorElement ? el.href : "";
      const event = el.dataset.track ?? (href ? classify(href) : null);
      if (!event) return;
      const label = (el.closest(".vcard")?.querySelector("h3")?.textContent || el.textContent || "").trim().slice(0, 100);
      track(event, { label });
      if (ga) sendGAEvent("event", event, { link_url: href, link_text: label });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, [ga]);
  return null;
}
