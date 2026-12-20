"use client";

import { useState } from "react";

const R = [200, 164, 128, 92, 56];
const KEYS = [1, 2, 3, 4, 5];
const ANGLE = -Math.PI / 2 + 0.9;

export default function Pillars({ t }: { t: (key: string) => string }) {
  const [active, setActive] = useState(0);
  const hoverPick = (i: number) => {
    if (matchMedia("(hover: hover)").matches) setActive(i);
  };

  return (
    <div className="pil">
      <svg className="rings" viewBox="-220 -220 440 440" aria-hidden="true">
        {R.map((r, i) => (
          <circle key={r} r={r} className={"r" + (i === active ? " on" : "")} onClick={() => setActive(i)} />
        ))}
        <circle r={7} className="core" />
        <circle
          r={7}
          className="dot"
          cx={(R[active] * Math.cos(ANGLE)).toFixed(1)}
          cy={(R[active] * Math.sin(ANGLE)).toFixed(1)}
        />
        {KEYS.map((n, i) => (
          <text key={n} y={-R[i] + 4} className={i === active ? "on" : undefined}>
            {"0" + n}
          </text>
        ))}
      </svg>
      <div>
        <ul className="plist">
          {KEYS.map((n, i) => (
            <li key={n}>
              <button
                type="button"
                aria-expanded={i === active}
                aria-controls={"pp" + n}
                onClick={() => setActive(i)}
                onMouseEnter={() => hoverPick(i)}
              >
                <span className="n">{"0" + n}</span>
                <span>{t(`p${n}_t`)}</span>
              </button>
              <p id={"pp" + n} hidden={i !== active}>
                {t(`p${n}_d`)}
              </p>
            </li>
          ))}
        </ul>
        <div className="hint">{t("pil_hint")}</div>
      </div>
    </div>
  );
}
