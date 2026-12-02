import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  // Websites that <Image> is allowed to load pictures from
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "placehold.co" }, // sample images (seed data)
      { protocol: "https", hostname: "i.ibb.co" }, // images uploaded with ImgBB
    ],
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
