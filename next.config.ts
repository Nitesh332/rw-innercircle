import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // YouTube video thumbnails.
    remotePatterns: [new URL("https://i.ytimg.com/vi/**"), new URL("https://*.ytimg.com/vi/**")],
  },
};

export default nextConfig;
