import type { MetadataRoute } from "next";
import { LEGAL_READY, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      changeFrequency: "daily", // new videos appear on the page most days
      priority: 1,
      images: [`${SITE_URL}/opengraph-image`],
    },
    ...(LEGAL_READY ? ["terms", "privacy", "refund"].map((path) => ({ url: `${SITE_URL}/${path}` })) : []),
  ];
}
