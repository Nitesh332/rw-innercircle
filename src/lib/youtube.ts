import { cacheLife } from "next/cache";

export const CHANNEL_ID = "UCWb-nvY_0GWfDzE24ft1QeQ";

export type Video = {
  id: string;
  title: string;
  url: string;
  /** ISO date; "" when YouTube didn't give one. */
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

const get = async (url: string, headers?: HeadersInit) => {
  const res = await fetch(url, { headers, signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error(`${url} -> ${res.status}`);
  return res.text();
};

// 1) The channel's RSS feed: exact dates, includes Shorts. It often answers 503.
async function fromFeed(): Promise<Video[]> {
  const url = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;
  let xml = "";
  for (let attempt = 0; attempt < 2 && !xml; attempt++) {
    xml = await get(url).catch(() => "");
  }
  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)]
    .map(([, e]) => {
      const id = pick(e, /<yt:videoId>([^<]+)<\/yt:videoId>/);
      const link = pick(e, /<link rel="alternate" href="([^"]+)"/) || `https://www.youtube.com/watch?v=${id}`;
      return {
        id,
        title: decode(pick(e, /<title>([\s\S]*?)<\/title>/)),
        url: link,
        published: pick(e, /<published>([^<]+)<\/published>/),
        short: link.includes("/shorts/"),
      };
    })
    .filter((v) => v.id);
}

const UNIT_MS: Record<string, number> = {
  second: 1e3,
  minute: 6e4,
  hour: 36e5,
  day: 864e5,
  week: 6048e5,
  month: 2592e6,
  year: 31536e6,
};

// "2 days ago" / "Streamed 3 weeks ago" -> approximate ISO date.
function approxDate(label: string) {
  const m = label.match(/(\d+)\s+(second|minute|hour|day|week|month|year)s?\s+ago/i);
  return m ? new Date(Date.now() - Number(m[1]) * UNIT_MS[m[2].toLowerCase()]).toISOString() : "";
}

type Node = Record<string, unknown>;
const isNode = (v: unknown): v is Node => !!v && typeof v === "object";

// 2) Fallback: the channel's public "Videos" tab (long-form uploads only).
async function fromChannelPage(): Promise<Video[]> {
  const html = await get(`https://www.youtube.com/channel/${CHANNEL_ID}/videos`, {
    "Accept-Language": "en-US,en;q=0.9",
    "User-Agent":
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131 Safari/537.36",
  });
  const json = html.match(/var ytInitialData = (\{[\s\S]*?\});<\/script>/)?.[1];
  if (!json) return [];
  const out: Video[] = [];
  const seen = new Set<string>();
  const add = (id: string, title: string, age: string) => {
    if (!id || !title || seen.has(id)) return;
    seen.add(id);
    out.push({ id, title, url: `https://www.youtube.com/watch?v=${id}`, published: approxDate(age), short: false });
  };
  const walk = (o: unknown): void => {
    if (Array.isArray(o)) return o.forEach(walk);
    if (!isNode(o)) return;
    const lockup = o.lockupViewModel;
    if (isNode(lockup) && lockup.contentType === "LOCKUP_CONTENT_TYPE_VIDEO") {
      // Current layout: title and "2 days ago" live under metadata.
      const meta = JSON.stringify(lockup.metadata ?? {});
      const title = (lockup.metadata as Node)?.lockupMetadataViewModel as Node | undefined;
      add(
        String(lockup.contentId ?? ""),
        String(((title?.title as Node) ?? {}).content ?? ""),
        meta.match(/"accessibilityLabel":"([^"]*ago)"/)?.[1] ?? "",
      );
      return;
    }
    const vr = o.videoRenderer;
    if (isNode(vr)) {
      // Older layout.
      const runs = ((vr.title as Node)?.runs as Node[] | undefined) ?? [];
      add(
        String(vr.videoId ?? ""),
        String(runs[0]?.text ?? ""),
        String(((vr.publishedTimeText as Node) ?? {}).simpleText ?? ""),
      );
      return;
    }
    Object.values(o).forEach(walk);
  };
  walk(JSON.parse(json));
  return out;
}

// Latest uploads, refreshed about hourly. No API key needed.
export async function getLatestVideos(limit = 6): Promise<Video[]> {
  "use cache";
  let videos = await fromFeed().catch(() => []);
  if (!videos.length) videos = await fromChannelPage().catch(() => []);
  if (!videos.length) {
    // Both sources failed: try again in a minute rather than hiding the section for an hour.
    cacheLife("minutes");
    return [];
  }
  cacheLife("hours");
  return videos.slice(0, limit);
}
