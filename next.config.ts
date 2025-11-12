import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,

  // Enable static exports
  output: 'export',

  // 优化静态导出
  experimental: {
    // 减少客户端 JavaScript
    optimizeCss: true,
  },

  // 压缩配置
  compress: true,

  // 生成更干净的HTML
  poweredByHeader: false,

  // Image optimization
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.example.com',
      },
    ],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60,
    unoptimized: true, // 必须设置为true以支持静态导出
  },
};

export default nextConfig;


