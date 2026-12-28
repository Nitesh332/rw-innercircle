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
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const event = a.dataset.track ?? classify(a.href);
      if (!event) return;
      const label = (a.closest(".vcard")?.querySelector("h3")?.textContent || a.textContent || "").trim().slice(0, 100);
      track(event, { label });
      if (ga) sendGAEvent("event", event, { link_url: a.href, link_text: label });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, [ga]);
  return null;
}
