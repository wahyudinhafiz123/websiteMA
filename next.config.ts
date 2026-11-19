import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    dangerouslyAllowSVG: true,
  },
  experimental: {
    cpus: 1,
  },
};

export default nextConfig;
