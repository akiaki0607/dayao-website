import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,

  // Enable static exports
  output: 'export',

  // 禁用 CSS 优化,保持代码可读性
  experimental: {
    optimizeCss: false,
  },

  // 禁用压缩,方便查看源代码
  compress: false,

  // 生成更干净的HTML
  poweredByHeader: false,

  // 禁用代码压缩和混淆
  compiler: {
    removeConsole: false, // 保留 console 语句
  },

  // Webpack 配置 - 禁用代码压缩
  webpack: (config, { dev }) => {
    // 在生产环境也禁用压缩
    if (!dev) {
      config.optimization = {
        ...config.optimization,
        minimize: false, // 禁用代码压缩
      };
    }
    return config;
  },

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


