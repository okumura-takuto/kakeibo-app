import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // 画面の角に出る開発用の「N」マークを非表示（エラー時は表示される）
  devIndicators: false,
  // スマホから同じWi-Fi経由（http://192.168.x.x:3000）で開けるようにする設定
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*"],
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
