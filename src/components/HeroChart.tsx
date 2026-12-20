"use client";

import { useEffect, useRef } from "react";

type Candle = { o: number; c: number; h: number; l: number };
type Colors = Record<"fg" | "mute" | "line" | "acc" | "up" | "down" | "bg", string>;

// Circular candlestick illustration for the hero. Random data, not market data.
export default function HeroChart({ theme }: { theme: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const recolor = useRef<() => void>(() => {});

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    const root = document.documentElement;

    let W = 0;
    let H = 0;
    let cols = {} as Colors;
    const readCols = () => {
      const s = getComputedStyle(root);
      const v = (n: string) => s.getPropertyValue(n).trim();
      cols = { fg: v("--fg"), mute: v("--mute"), line: v("--line"), acc: v("--accent"), up: v("--up"), down: v("--down"), bg: v("--bg2") };
    };
    const size = () => {
      const r = cv.getBoundingClientRect();
      const d = Math.min(devicePixelRatio || 1, 2);
      W = r.width;
      H = r.height;
      cv.width = W * d;
      cv.height = H * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
    };

    let seed = 11;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const N = 26;
    let price = 100;
    const cs: Candle[] = [];
    const mk = (): Candle => {
      const o = price;
      const c = o + (rnd() - 0.48) * 3.2;
      price = c;
      return { o, c, h: Math.max(o, c) + rnd() * 1.6, l: Math.min(o, c) - rnd() * 1.6 };
    };
    for (let i = 0; i < N + 2; i++) cs.push(mk());

    let prog = 0;
    let lo = Math.min(...cs.map((c) => c.l));
    let hi = Math.max(...cs.map((c) => c.h));

    const draw = () => {
      const cx = W / 2;
      const cy = H / 2;
      const Rr = Math.min(W, H) / 2 - 6;
      const Ri = Rr * 0.92;
      if (Rr <= 0) return;
      ctx.clearRect(0, 0, W, H);
      [1, 0.8, 0.62, 0.46].forEach((k, i) => {
        ctx.beginPath();
        ctx.arc(cx, cy, Rr * k, 0, 7);
        ctx.strokeStyle = cols.line;
        ctx.lineWidth = i ? 1 : 1.5;
        ctx.stroke();
      });
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, Ri, 0, 7);
      ctx.fillStyle = cols.bg;
      ctx.fill();
      ctx.clip();

      const vis = cs.slice(0, N + 1);
      const tl = Math.min(...vis.map((c) => c.l)) - 1;
      const th = Math.max(...vis.map((c) => c.h)) + 1;
      lo += (tl - lo) * 0.12;
      hi += (th - hi) * 0.12;
      const cw = (2 * Ri) / (N + 4);
      const x0 = cx - Ri;
      const X = (i: number) => x0 + (i - prog) * cw + cw / 2;
      const Y = (p: number) => cy + Ri * 0.68 - ((p - lo) / (hi - lo)) * Ri * 1.36;

      // Buy-side and sell-side liquidity: the highest high and lowest low in view.
      let bi = 3;
      let si = 3;
      for (let i = 3; i < N - 3; i++) {
        if (cs[i].h > cs[bi].h) bi = i;
        if (cs[i].l < cs[si].l) si = i;
      }
      ctx.setLineDash([5, 5]);
      ctx.lineWidth = 1;
      ctx.strokeStyle = cols.acc;
      ctx.fillStyle = cols.acc;
      ctx.font = "500 10px " + getComputedStyle(root).getPropertyValue("--f-mono");
      ([[bi, cs[bi].h, "BSL"], [si, cs[si].l, "SSL"]] as const).forEach(([i, p, l]) => {
        const y = Y(p);
        ctx.beginPath();
        ctx.moveTo(X(i), y);
        ctx.lineTo(cx + Ri, y);
        ctx.stroke();
        ctx.textAlign = "right";
        ctx.fillText(l, cx + Ri - Ri * 0.14, y + (l === "BSL" ? -5 : 13));
      });
      ctx.setLineDash([]);

      for (let i = 0; i < N + 1; i++) {
        const c = cs[i];
        const col = c.c >= c.o ? cols.up : cols.down;
        const x = X(i);
        ctx.strokeStyle = col;
        ctx.fillStyle = col;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(x, Y(c.h));
        ctx.lineTo(x, Y(c.l));
        ctx.stroke();
        const yt = Y(Math.max(c.o, c.c));
        const yb = Y(Math.min(c.o, c.c));
        ctx.fillRect(x - cw * 0.3, yt, cw * 0.6, Math.max(2, yb - yt));
      }

      const lc = cs[N - 1];
      const lx = X(N - 1);
      const ly = Y(lc.c);
      ctx.fillStyle = cols.acc;
      ctx.beginPath();
      ctx.arc(lx, ly, 3.5, 0, 7);
      ctx.fill();
      ctx.globalAlpha = 1 - prog;
      ctx.strokeStyle = cols.acc;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(lx, ly, 4 + prog * 14, 0, 7);
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.restore();

      ctx.beginPath();
      ctx.arc(cx, cy, Ri, 0, 7);
      ctx.strokeStyle = cols.line;
      ctx.lineWidth = 1;
      ctx.stroke();
    };

    let raf = 0;
    let running = false;
    let t0 = 0;
    const loop = (now: number) => {
      prog += (now - t0) / 1100;
      t0 = now;
      while (prog >= 1) {
        prog -= 1;
        cs.shift();
        cs.push(mk());
      }
      draw();
      if (document.hidden) running = false;
      else raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running) return;
      running = true;
      t0 = performance.now();
      raf = requestAnimationFrame(loop);
    };

    size();
    readCols();
    draw();
    recolor.current = () => {
      readCols();
      draw();
    };

    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onVisible = () => {
      if (!document.hidden) start();
    };
    const onResize = () => {
      size();
      draw();
    };
    if (!calm) {
      start();
      document.addEventListener("visibilitychange", onVisible);
    }
    addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      running = false;
      document.removeEventListener("visibilitychange", onVisible);
      removeEventListener("resize", onResize);
    };
  }, []);

  // The theme attribute is applied by the page after this renders, so read colors a beat later.
  useEffect(() => {
    const id = setTimeout(() => recolor.current(), 30);
    return () => clearTimeout(id);
  }, [theme]);

  return (
    <canvas
      ref={ref}
      className="hero-chart"
      role="img"
      aria-label="Illustration of a candlestick chart inside concentric rings, with buy-side and sell-side liquidity levels"
    />
  );
}
