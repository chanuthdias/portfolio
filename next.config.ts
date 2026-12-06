import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Build a fully static site into ./out (hosted for free on Netlify).
  output: "export",
  images: {
    // The static export has no image-optimisation server.
    unoptimized: true,
  },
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
