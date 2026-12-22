import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Situs ini datanya statis seluruhnya, jadi diekspor sebagai HTML biasa
  // supaya bisa ditaruh di hosting statis mana pun (Netlify, dsb).
  output: "export",

  // Tanpa server Next, optimasi gambar bawaan tidak tersedia.
  images: { unoptimized: true },

  // cacheComponents & partialPrefetching tidak didukung bersama output: "export".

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
