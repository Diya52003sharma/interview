import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true, // since photo_urls are external mock URLs
  },
};

export default nextConfig;
