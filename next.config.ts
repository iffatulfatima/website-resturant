import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Ensure images are optimized for production */
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
