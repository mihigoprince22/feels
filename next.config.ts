import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    // Static export: images are served as-is; all assets are pre-compressed JPGs
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;
