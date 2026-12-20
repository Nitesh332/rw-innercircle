import { cacheLife } from "next/cache";

export const CHANNEL_ID = "UCWb-nvY_0GWfDzE24ft1QeQ";

export type Video = {
  id: string;
  title: string;
  url: string;
  published: string;
  short: boolean;
};

const decode = (s: string) =>
  s
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");

const pick = (xml: string, re: RegExp) => xml.match(re)?.[1] ?? "";

// Latest uploads from the channel's public feed (no API key needed). Refreshed about hourly.
export async function getLatestVideos(limit = 6): Promise<Video[]> {
  "use cache";
  cacheLife("hours");
  try {
    const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`);
    if (!res.ok) return [];
    const xml = await res.text();
    return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)]
      .map(([, e]) => {
        const id = pick(e, /<yt:videoId>([^<]+)<\/yt:videoId>/);
        const url = pick(e, /<link rel="alternate" href="([^"]+)"/) || `https://www.youtube.com/watch?v=${id}`;
        return {
          id,
          title: decode(pick(e, /<title>([\s\S]*?)<\/title>/)),
          url,
          published: pick(e, /<published>([^<]+)<\/published>/),
          short: url.includes("/shorts/"),
        };
      })
      .filter((v) => v.id)
      .slice(0, limit);
  } catch {
    // If YouTube is unreachable the section simply shows no video grid.
    return [];
  }
}
