"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Candle = { o: number; c: number; h: number; l: number };
type Sim = { start: () => void; stop: () => void };

const UP = [95, 185, 138];
const DN = [216, 102, 90];
const GOLD = "#D9A441";
const MAXC = 22;
const TICKS = 14;
const TICK_MS = 85;

// Unit cube faces: four corner indices plus the outward normal.
const FACES: [number, number, number, number, [number, number, number]][] = [
  [0, 1, 2, 3, [0, 0, -1]],
  [4, 5, 6, 7, [0, 0, 1]],
  [0, 1, 5, 4, [0, -1, 0]],
  [3, 2, 6, 7, [0, 1, 0]],
  [0, 3, 7, 4, [-1, 0, 0]],
  [1, 2, 6, 5, [1, 0, 0]],
];
const CORNERS = [
  [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
  [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1],
];

export default function BusinessCard({ flipLabel, hint }: { flipLabel: string; hint: string }) {
  const [flipped, setFlipped] = useState(false);
  const scene = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const pnl = useRef<HTMLSpanElement>(null);
  const status = useRef<HTMLSpanElement>(null);
  const buy = useRef<HTMLButtonElement>(null);
  const sell = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const reset = useRef<HTMLButtonElement>(null);
  const sim = useRef<Sim | null>(null);
  const flippedRef = useRef(false);

  // Start the simulator only while its face is showing.
  useEffect(() => {
    flippedRef.current = flipped;
    if (flipped) sim.current?.start();
    else sim.current?.stop();
  }, [flipped]);

  function setVars(vars: Record<string, string>) {
    const el = card.current;
    if (!el) return;
    for (const k in vars) el.style.setProperty(k, vars[k]);
  }

  function flip() {
    card.current?.classList.remove("live");
    setVars({ "--rx": "0deg", "--ry": "0deg", "--go": "0", "--fl": flipped ? "0deg" : "180deg" });
    setFlipped((f) => !f);
  }

  function onTilt(e: React.PointerEvent) {
    if (flipped || e.pointerType === "touch" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = scene.current!.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    card.current?.classList.add("live");
    setVars({
      "--ry": ((x - 0.5) * 18).toFixed(1) + "deg",
      "--rx": (-(y - 0.5) * 14).toFixed(1) + "deg",
      "--gx": (x * 100).toFixed(0) + "%",
      "--gy": (y * 100).toFixed(0) + "%",
      "--go": "1",
    });
  }

  function onLeave() {
    card.current?.classList.remove("live");
    setVars({ "--rx": "0deg", "--ry": "0deg", "--go": "0" });
  }

  // 3D candlestick simulator. Illustrative random data, not market data.
  useEffect(() => {
    const cv = canvas.current;
    const c = cv?.getContext("2d");
    if (!cv || !c) return;
    const root = document.documentElement;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

    let PW = 0;
    let PH = 0;
    let raf = 0;
    let running = false;
    let last = 0;
    let acc = 0;
    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    let cs: Candle[] = [];
    let price = 100;
    let trend = 0;
    let live: Candle = { o: 100, c: 100, h: 100, l: 100 };
    let tn = 0;
    let lo = 99;
    let hi = 101;
    let pos: { dir: number; entry: number } | null = null;
    let realized = 0;
    let wins = 0;
    let losses = 0;
    let yaw = -0.3;
    let pitch = 0.3;
    let drag: { x: number; y: number; t: string } | null = null;
    const f2 = (n: number) => (n >= 0 ? "+" : "") + n.toFixed(1);

    const newC = () => {
      live = { o: price, c: price, h: price, l: price };
      cs.push(live);
      if (cs.length > MAXC) cs.shift();
      tn = 0;
    };
    const tick = () => {
      trend += (rnd() - 0.5) * 0.35;
      trend = Math.max(-1, Math.min(1, trend));
      price += (rnd() - 0.5) * 1.15 + trend * 0.1 + (100 - price) * 0.004;
      live.c = price;
      live.h = Math.max(live.h, price);
      live.l = Math.min(live.l, price);
      if (++tn >= TICKS) newC();
    };
    const seedData = () => {
      cs = [];
      price = 100;
      trend = 0;
      newC();
      for (let i = 0; i < MAXC * TICKS - 5; i++) tick();
      lo = Math.min(...cs.map((x) => x.l));
      hi = Math.max(...cs.map((x) => x.h));
    };
    seedData();

    const ui = () => {
      const open = pos ? pos.dir * (price - pos.entry) : 0;
      const tot = realized + open;
      if (pnl.current) {
        pnl.current.textContent = "P&L " + f2(tot) + "  W" + wins + " L" + losses;
        pnl.current.className = "pstat " + (tot > 0.05 ? "pos" : tot < -0.05 ? "neg" : "");
      }
      if (status.current) {
        status.current.textContent = pos
          ? (pos.dir > 0 ? "LONG " : "SHORT ") + pos.entry.toFixed(1) + "  " + f2(open)
          : "FLAT · drag to rotate";
        status.current.className = "pstat " + (pos ? (open >= 0 ? "pos" : "neg") : "");
      }
      if (close.current) close.current.disabled = !pos;
    };
    const closePos = () => {
      if (!pos) return;
      const p = pos.dir * (price - pos.entry);
      realized += p;
      if (p >= 0) wins++;
      else losses++;
      pos = null;
      ui();
    };
    const act = (d: number) => {
      if (!pos) pos = { dir: d, entry: price };
      else if (pos.dir !== d) closePos();
      ui();
    };
    const onBuy = () => act(1);
    const onSell = () => act(-1);
    const onReset = () => {
      pos = null;
      realized = 0;
      wins = 0;
      losses = 0;
      seedData();
      ui();
    };
    const bBuy = buy.current;
    const bSell = sell.current;
    const bClose = close.current;
    const bReset = reset.current;
    bBuy?.addEventListener("click", onBuy);
    bSell?.addEventListener("click", onSell);
    bClose?.addEventListener("click", closePos);
    bReset?.addEventListener("click", onReset);

    // Projection.
    let ca = 1, sa = 0, cp = 1, sp = 0, F = 1, TX = 0;
    const D = 30;
    const cam = () => {
      ca = Math.cos(yaw);
      sa = Math.sin(yaw);
      cp = Math.cos(pitch);
      sp = Math.sin(pitch);
    };
    const rot = (x: number, y: number, z: number) => {
      const x1 = x * ca + z * sa;
      const z1 = -x * sa + z * ca;
      return [x1, y * cp + z1 * sp, -y * sp + z1 * cp];
    };
    const proj = (x: number, y: number, z: number) => {
      const r = rot(x - TX, y, z);
      const d = r[2] + D;
      return [PW / 2 + (F * r[0]) / d, PH * 0.5 - (F * r[1]) / d, d];
    };
    type Poly = { pts: number[][]; d: number; rgb: number[]; hl: boolean };
    const box = (list: Poly[], cx: number, cy: number, hx: number, hy: number, hz: number, rgb: number[], hl: boolean) => {
      const V = CORNERS.map((v) => [cx + v[0] * hx, cy + v[1] * hy, v[2] * hz]);
      for (const fc of FACES) {
        const nrm = fc[4];
        const n = rot(nrm[0], nrm[1], nrm[2]);
        const pts = [0, 1, 2, 3].map((i) => proj(V[fc[i] as number][0], V[fc[i] as number][1], V[fc[i] as number][2]));
        const ctr = rot(cx - TX + nrm[0] * hx, cy + nrm[1] * hy, nrm[2] * hz);
        const dz = ctr[2] + D;
        if (n[0] * -ctr[0] + n[1] * -ctr[1] + n[2] * -dz <= 0) continue;
        const sh = 0.5 + 0.5 * Math.max(0, n[0] * -0.35 + n[1] * 0.8 + n[2] * -0.5);
        list.push({ pts, d: pts.reduce((a, p) => a + p[2], 0) / 4, rgb: rgb.map((v) => Math.round(v * sh)), hl });
      }
    };
    const line3 = (x1: number, y1: number, z1: number, x2: number, y2: number, z2: number) => {
      const a = proj(x1, y1, z1);
      const b = proj(x2, y2, z2);
      c.beginPath();
      c.moveTo(a[0], a[1]);
      c.lineTo(b[0], b[1]);
      c.stroke();
      return b;
    };

    const draw = () => {
      if (!PW) return;
      cam();
      c.clearRect(0, 0, PW, PH);
      const g = c.createRadialGradient(PW / 2, PH * 0.5, 10, PW / 2, PH * 0.5, PW * 0.65);
      g.addColorStop(0, "#1a1c20");
      g.addColorStop(1, "#0b0c0e");
      c.fillStyle = g;
      c.fillRect(0, 0, PW, PH);
      const tl = Math.min(...cs.map((x) => x.l)) - 1;
      const th = Math.max(...cs.map((x) => x.h)) + 1;
      lo += (tl - lo) * 0.08;
      hi += (th - hi) * 0.08;
      const ys = 8 / (hi - lo);
      const mid = (hi + lo) / 2;
      const Y = (p: number) => (p - mid) * ys;
      const n = cs.length;
      TX = (n - 1) / 2;
      F = PW * 1.02;
      const floor = Y(lo) - 0.8;
      c.lineWidth = 1;
      c.strokeStyle = "rgba(161,159,152,.16)";
      for (let x = -2; x <= n + 1; x += 2) line3(x, floor, -4, x, floor, 4);
      for (let z = -4; z <= 4; z += 2) line3(-2, floor, z, n + 1, floor, z);

      const list: Poly[] = [];
      cs.forEach((k, i) => {
        const rgb = k.c >= k.o ? UP : DN;
        const isLive = k === live;
        const top = Y(Math.max(k.o, k.c));
        const bot = Y(Math.min(k.o, k.c));
        box(list, i, (top + bot) / 2, 0.36, Math.max(0.05, (top - bot) / 2), 0.36, rgb, isLive);
        box(list, i, (Y(k.h) + Y(k.l)) / 2, 0.045, Math.max(0.05, (Y(k.h) - Y(k.l)) / 2), 0.045, rgb, isLive);
      });
      list.sort((a, b) => b.d - a.d);
      for (const p of list) {
        c.beginPath();
        p.pts.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])));
        c.closePath();
        c.fillStyle = "rgb(" + p.rgb[0] + "," + p.rgb[1] + "," + p.rgb[2] + ")";
        c.fill();
        c.strokeStyle = p.hl ? GOLD : "rgba(0,0,0,.35)";
        c.lineWidth = p.hl ? 1.2 : 0.6;
        c.stroke();
      }

      c.font = "500 " + Math.max(9, PW * 0.026) + "px " + getComputedStyle(root).getPropertyValue("--f-mono");
      c.textAlign = "right";
      const lvl = (p: number, col: string, txt: string, dash: number[], left?: boolean) => {
        c.setLineDash(dash);
        c.strokeStyle = col;
        c.fillStyle = col;
        c.lineWidth = 1.2;
        const e = line3(-1, Y(p), 0, n, Y(p), 0);
        c.setLineDash([]);
        if (left) {
          const s0 = proj(-1, Y(p), 0);
          c.textAlign = "left";
          c.fillText(txt, Math.max(6, s0[0]), s0[1] - 5);
          c.textAlign = "right";
        } else c.fillText(txt, Math.min(PW - 6, e[0] + 4 + c.measureText(txt).width), e[1] - 4);
      };
      lvl(price, GOLD, price.toFixed(1), [4, 4]);
      if (pos) lvl(pos.entry, pos.dir > 0 ? "rgb(95,185,138)" : "rgb(216,102,90)", (pos.dir > 0 ? "BUY " : "SELL ") + pos.entry.toFixed(1), [8, 4], true);
    };

    const loop = (now: number) => {
      if (!running) return;
      acc += Math.min(now - last, 250);
      last = now;
      while (acc >= TICK_MS) {
        acc -= TICK_MS;
        tick();
      }
      if (!drag && !calm) yaw += Math.sin(now / 2600) * 0.0016;
      ui();
      draw();
      raf = requestAnimationFrame(loop);
    };
    const size = () => {
      const d = Math.min(devicePixelRatio || 1, 2);
      PW = cv.clientWidth;
      PH = cv.clientHeight;
      if (!PW) return;
      cv.width = PW * d;
      cv.height = PH * d;
      c.setTransform(d, 0, 0, d, 0, 0);
      if (!running) draw();
    };
    const ro = new ResizeObserver(size);
    ro.observe(cv);

    const onDown = (e: PointerEvent) => {
      drag = { x: e.clientX, y: e.clientY, t: e.pointerType };
      try {
        cv.setPointerCapture(e.pointerId);
      } catch {}
    };
    const onMove = (e: PointerEvent) => {
      if (!drag) return;
      yaw += (e.clientX - drag.x) * 0.01;
      if (drag.t !== "touch") pitch = Math.max(0.08, Math.min(1.25, pitch + (e.clientY - drag.y) * 0.006));
      drag.x = e.clientX;
      drag.y = e.clientY;
    };
    const endDrag = () => {
      drag = null;
    };
    cv.addEventListener("pointerdown", onDown);
    cv.addEventListener("pointermove", onMove);
    cv.addEventListener("pointerup", endDrag);
    cv.addEventListener("pointercancel", endDrag);

    const start = () => {
      if (running) return;
      running = true;
      last = performance.now();
      acc = 0;
      size();
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };
    const onVisibility = () => {
      if (document.hidden) stop();
      else if (flippedRef.current) start();
    };
    document.addEventListener("visibilitychange", onVisibility);

    sim.current = { start, stop };
    ui();
    if (flippedRef.current) start();

    return () => {
      stop();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      bBuy?.removeEventListener("click", onBuy);
      bSell?.removeEventListener("click", onSell);
      bClose?.removeEventListener("click", closePos);
      bReset?.removeEventListener("click", onReset);
      cv.removeEventListener("pointerdown", onDown);
      cv.removeEventListener("pointermove", onMove);
      cv.removeEventListener("pointerup", endDrag);
      cv.removeEventListener("pointercancel", endDrag);
      sim.current = null;
    };
  }, []);

  return (
    <div className="bwrap">
      <div className="bscene" ref={scene} onPointerMove={onTilt} onPointerLeave={onLeave}>
        <div
          className="bcard"
          ref={card}
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a,.play")) return;
            flip();
          }}
        >
          <div className="face front">
            <Image
              src="/card.jpg"
              alt="RW_InnerCircle business card: Ritik, trader. Independent research for independent investors. YouTube, email and WhatsApp contact details."
              width={900}
              height={598}
              draggable={false}
              sizes="(max-width: 900px) 100vw, 540px"
            />
            <div className="glare" />
          </div>
          <div className="face back" inert={!flipped}>
            <div className="play">
              <canvas ref={canvas} className="pcv" role="img" aria-label="Interactive 3D candlestick simulator. Drag to rotate the chart." />
              <div className="hud top">
                <span className="ptitle">
                  RW<b>_</b>InnerCircle <small>3D SIMULATOR</small>
                </span>
                <span className="pstat" ref={pnl} dir="ltr" />
              </div>
              <div className="hud bot">
                <span className="pstat" id="pst" ref={status} dir="ltr" aria-live="polite" />
                <span className="pbtns">
                  <button className="pb buy" ref={buy} type="button">Buy</button>
                  <button className="pb sell" ref={sell} type="button">Sell</button>
                  <button className="pb" ref={close} type="button" disabled>Close</button>
                  <button className="pb" ref={reset} type="button" aria-label="Reset simulator">&#8635;</button>
                </span>
              </div>
            </div>
            <div className="glare" />
          </div>
        </div>
      </div>
      <div className="bctl">
        <button className="cp" type="button" onClick={flip}>
          {flipLabel}
        </button>
        <span className="note">{hint}</span>
      </div>
    </div>
  );
}
