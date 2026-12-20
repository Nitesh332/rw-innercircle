"use client";

import Image from "next/image";
import type { Video } from "@/lib/youtube";

export default function LatestVideos({
  videos,
  lang,
  title,
}: {
  videos: Video[];
  lang: string;
  title: string;
}) {
  if (!videos.length) return null;
  // Fixed time zone so server and browser print the same date.
  const fmt = new Intl.DateTimeFormat(lang === "zh" ? "zh-CN" : lang, {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

  return (
    <div className="vids">
      <div className="eyebrow">{title}</div>
      <div className="vgrid">
        {videos.map((v) => (
          <a key={v.id} className="vcard" href={v.url} target="_blank" rel="noopener noreferrer">
            <div className="vthumb">
              <Image
                src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`}
                alt=""
                fill
                sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 360px"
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
              <time dateTime={v.published}>{fmt.format(new Date(v.published))}</time>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
