import type { Metadata } from "next";
import { Inter, Noto_Sans_SC } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import StickyBar from "@/components/ui/StickyBar";
// import PopupModal from "@/components/ui/PopupModal";
import Analytics from "@/components/Analytics";
import BaiduAnalytics from "@/components/BaiduAnalytics";
import BaiduPushScript from "@/components/BaiduPushScript";
import SemParamsCapture from "@/components/SemParamsCapture";
import ScrollHandler from "@/components/ScrollHandler";
import SafeTrackingScripts from "@/components/SafeTrackingScripts";
import ErrorBoundary from "@/components/ErrorBoundary";
import { generateMetadata, generateOrganizationSchema, generateServiceSchema, generateLocalBusinessSchema } from "@/lib/metadata";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
  adjustFontFallback: true,
});

const notoSansSC = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-noto-sans-sc",
  display: "swap",
  preload: true,
  adjustFontFallback: true,
});

export const metadata: Metadata = {
  ...generateMetadata({}),
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32', type: 'image/x-icon' },
      { url: '/favicon.svg', sizes: 'any', type: 'image/svg+xml' },
    ],
    apple: '/favicon.ico',
  },
};

export function generateViewport() {
  return {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Generate schemas once to ensure consistency
  const organizationSchema = generateOrganizationSchema();
  const serviceSchema = generateServiceSchema();
  const localBusinessSchemas = generateLocalBusinessSchema();

  // Sort localBusinessSchemas by @id to ensure consistent order
  const sortedLocalBusinessSchemas = [...localBusinessSchemas].sort(
    (a, b) => (a['@id'] || '').localeCompare(b['@id'] || '')
  );

  return (
    <html lang="zh-CN" className="scroll-smooth" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* 百度SEO专属标签 */}
        <meta name="baidu-site-verification" content="codeva-LsHTNBH2fc" />
        <meta name="mobile-agent" content="format=html5; url=https://www.geokeji.com" />
        <meta name="applicable-device" content="pc,mobile" />
        <meta name="renderer" content="webkit" />
        <meta httpEquiv="Cache-Control" content="no-siteapp" />

        {/* 结构化数据 - 使用稳定的JSON字符串 */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
          suppressHydrationWarning
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
          suppressHydrationWarning
        />
        {sortedLocalBusinessSchemas.map((schema, index) => (
          <script
            key={`local-business-${index}`}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
            suppressHydrationWarning
          />
        ))}
      </head>
      <body
        className={`${inter.variable} ${notoSansSC.variable} font-sans antialiased bg-[#F7FAFC] text-gray-900`}
        suppressHydrationWarning
      >
        {/* 客户端安全加载追踪脚本 */}
        <ErrorBoundary>
          <SafeTrackingScripts />
        </ErrorBoundary>

        <ErrorBoundary>
          <Suspense fallback={null}>
            <Analytics />
            <BaiduAnalytics />
            <SemParamsCapture />
          </Suspense>
        </ErrorBoundary>

        <ScrollHandler />
        <BaiduPushScript />
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <StickyBar />
        {/* <PopupModal /> */}
      </body>
    </html>
  );
}

