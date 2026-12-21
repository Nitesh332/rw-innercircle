import { ImageResponse } from "next/og";

// The preview card shown when the link is shared (WhatsApp, X, LinkedIn, Google Discover…).
export const alt = "RW_InnerCircle | The Market Beyond the Narrative";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const GOLD = "#d9a441";
const UP = "#5fb98a";
const DOWN = "#d8665a";

// A short run of candles for the right-hand side: [open, close, high, low] on a 0-100 scale.
const CANDLES: [number, number, number, number][] = [
  [40, 52, 58, 36], [52, 47, 55, 42], [47, 60, 64, 45], [60, 56, 66, 50], [56, 70, 74, 53],
  [70, 64, 73, 58], [64, 76, 82, 62], [76, 71, 79, 66], [71, 84, 90, 69], [84, 80, 88, 74],
];

export default function Image() {
  const chartH = 300;
  const y = (v: number) => chartH - (v / 100) * chartH;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#0e0f11",
          color: "#ece8df",
          padding: "72px 80px",
          position: "relative",
          fontFamily: "serif",
        }}
      >
        {/* Inner-circle rings in the corner */}
        {[520, 380, 240].map((d, i) => (
          <div
            key={d}
            style={{
              position: "absolute",
              right: -160 + (520 - d) / 2,
              top: -170 + (520 - d) / 2,
              width: d,
              height: d,
              borderRadius: 999,
              border: `2px solid ${i === 2 ? GOLD : "#2a2d32"}`,
            }}
          />
        ))}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 660 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 34 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 999,
                border: "3px solid #a19f98",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div style={{ width: 16, height: 16, borderRadius: 999, background: GOLD }} />
            </div>
            <span>
              RW<span style={{ color: GOLD }}>_</span>InnerCircle
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <div style={{ fontSize: 76, lineHeight: 1.05, letterSpacing: -1 }}>The Market Beyond the Narrative.</div>
            <div style={{ fontSize: 28, color: "#a19f98", fontFamily: "sans-serif", lineHeight: 1.4 }}>
              Time · Price · Liquidity · Market structure
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 24, color: GOLD, fontFamily: "monospace" }}>
            youtube.com/@rw_innercircle
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 14, marginLeft: "auto", marginTop: 170, height: chartH }}>
          {CANDLES.map(([o, c, h, l], i) => {
            const color = c >= o ? UP : DOWN;
            return (
              <div key={i} style={{ position: "relative", width: 22, height: chartH, display: "flex" }}>
                <div style={{ position: "absolute", left: 10, top: y(h), width: 2, height: y(l) - y(h), background: color }} />
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    top: y(Math.max(o, c)),
                    width: 22,
                    height: Math.max(4, Math.abs(y(o) - y(c))),
                    background: color,
                    borderRadius: 3,
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>
    ),
    size,
  );
}
