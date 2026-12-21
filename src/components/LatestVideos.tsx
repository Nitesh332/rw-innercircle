"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Video } from "@/lib/youtube";

const AUTOPLAY_MS = 5000;

export default function LatestVideos({
  videos,
  lang,
  title,
  prevLabel,
  nextLabel,
}: {
  videos: Video[];
  lang: string;
  title: string;
  prevLabel: string;
  nextLabel: string;
}) {
  const track = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);
  // How many scroll stops the track has, and which one is showing.
  const [stops, setStops] = useState(1);
  const [active, setActive] = useState(0);

  // Width of one card plus the gap: the distance of one step.
  const step = useCallback(() => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return 0;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    return card.offsetWidth + gap;
  }, []);

  // In RTL scrollLeft runs negative, so flip the sign of every move.
  const sign = () => (track.current && getComputedStyle(track.current).direction === "rtl" ? -1 : 1);

  // Card index a smooth scroll is heading to, so quick repeat clicks
  // count from there instead of from a half-finished position.
  const target = useRef<number | null>(null);

  const goTo = useCallback(
    (i: number) => {
      const el = track.current;
      if (!el) return;
      target.current = i;
      el.scrollTo({ left: sign() * i * step(), behavior: "smooth" });
    },
    [step],
  );

  const move = useCallback(
    (dir: 1 | -1) => {
      const el = track.current;
      const s = step();
      if (!el || !s) return;
      const last = Math.round((el.scrollWidth - el.clientWidth) / s);
      const from = target.current ?? Math.round(Math.abs(el.scrollLeft) / s);
      const next = from + dir;
      // Wrap around at either end so the arrows never dead-end.
      goTo(next > last ? 0 : next < 0 ? last : next);
    },
    [goTo, step],
  );

  // Track position and stop count as the visitor scrolls or resizes.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => {
      const s = step();
      if (!s) return;
      const pos = Math.abs(el.scrollLeft);
      const max = el.scrollWidth - el.clientWidth;
      setStops(Math.round(max / s) + 1);
      setActive(Math.round(pos / s));
      if (target.current !== null && Math.abs(pos - Math.min(target.current * s, max)) < 2) target.current = null;
    };
    // A swipe or wheel takes over from any arrow-started scroll.
    const userScroll = () => (target.current = null);
    measure();
    el.addEventListener("scroll", measure, { passive: true });
    el.addEventListener("pointerdown", userScroll);
    el.addEventListener("wheel", userScroll, { passive: true });
    el.addEventListener("touchstart", userScroll, { passive: true });
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", measure);
      el.removeEventListener("pointerdown", userScroll);
      el.removeEventListener("wheel", userScroll);
      el.removeEventListener("touchstart", userScroll);
      ro.disconnect();
    };
  }, [step, videos.length]);

  // Auto-advance, paused while hovered, focused, recently touched,
  // off-screen, in a background tab, or when reduced motion is preferred.
  useEffect(() => {
    const box = root.current;
    if (!box || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let hovered = false;
    let visible = false;
    let touchedAt = 0;
    const id = window.setInterval(() => {
      const busy =
        hovered ||
        !visible ||
        document.hidden ||
        box.contains(document.activeElement) ||
        Date.now() - touchedAt < AUTOPLAY_MS * 2;
      if (!busy) move(1);
    }, AUTOPLAY_MS);
    const enter = (e: PointerEvent) => {
      if (e.pointerType === "mouse") hovered = true;
    };
    const leave = () => (hovered = false);
    const touch = () => (touchedAt = Date.now());
    box.addEventListener("pointerenter", enter);
    box.addEventListener("pointerleave", leave);
    box.addEventListener("pointerdown", touch);
    box.addEventListener("wheel", touch, { passive: true });
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.4 });
    io.observe(box);
    return () => {
      clearInterval(id);
      box.removeEventListener("pointerenter", enter);
      box.removeEventListener("pointerleave", leave);
      box.removeEventListener("pointerdown", touch);
      box.removeEventListener("wheel", touch);
      io.disconnect();
    };
  }, [move]);

  if (!videos.length) return null;
  // Fixed time zone so server and browser print the same date.
  const fmt = new Intl.DateTimeFormat(lang === "zh" ? "zh-CN" : lang, {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
  const current = Math.min(active, stops - 1);

  return (
    <div className="vids" ref={root} role="region" aria-roledescription="carousel" aria-label={title}>
      <div className="vhead">
        <div className="eyebrow">{title}</div>
        {stops > 1 && (
          <div className="varrows">
            <button type="button" className="varrow" onClick={() => move(-1)} aria-label={prevLabel}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
            <button type="button" className="varrow" onClick={() => move(1)} aria-label={nextLabel}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        )}
      </div>

      <div className="vtrack" ref={track}>
        {videos.map((v) => (
          <a key={v.id} className="vcard" href={v.url} target="_blank" rel="noopener noreferrer">
            <div className="vthumb">
              <Image
                src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`}
                alt=""
                fill
                sizes="(max-width: 560px) 85vw, (max-width: 900px) 45vw, 360px"
              />
              <span className="vplay" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
              {v.short && <span className="vbadge">Shorts</span>}
            </div>
            <div className="vmeta">
              <h3 dir="auto">{v.title}</h3>
              {v.published && <time dateTime={v.published}>{fmt.format(new Date(v.published))}</time>}
            </div>
          </a>
        ))}
      </div>

      {stops > 1 && (
        <div className="vdots" aria-hidden="true">
          {Array.from({ length: stops }, (_, i) => (
            <button
              key={i}
              type="button"
              tabIndex={-1}
              className={i === current ? "on" : undefined}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
