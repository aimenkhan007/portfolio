import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Serve screenshots as AVIF first, then WebP, resized to each layout slot. */
  images: { formats: ["image/avif", "image/webp"] },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
