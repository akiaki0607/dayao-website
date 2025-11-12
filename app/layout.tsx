import type { Metadata } from "next";
import { Inter, Noto_Sans_SC } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingContact from "@/components/ui/FloatingContact";
import Analytics from "@/components/Analytics";
import BaiduAnalytics from "@/components/BaiduAnalytics";
import BaiduPushScript from "@/components/BaiduPushScript";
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

export const metadata: Metadata = generateMetadata({});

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
  const organizationSchema = generateOrganizationSchema();
  const serviceSchema = generateServiceSchema();
  const localBusinessSchemas = generateLocalBusinessSchema();

  return (
    <html lang="zh-CN" className="scroll-smooth">
      <head>
        {/* 百度SEO专属标签 */}
        <meta name="baidu-site-verification" content="codeva-LsHTNBH2fc" />
        <meta name="mobile-agent" content="format=html5; url=https://www.geokeji.com" />
        <meta name="applicable-device" content="pc,mobile" />
        <meta name="renderer" content="webkit" />
        <meta httpEquiv="Cache-Control" content="no-siteapp" />
        
        {/* 结构化数据 */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
        />
        {localBusinessSchemas.map((schema) => (
          <script
            key={schema['@id']}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
      </head>
      <body
        className={`${inter.variable} ${notoSansSC.variable} font-sans antialiased bg-[#F7FAFC] text-gray-900`}
      >
        {/* 百度统计 - 使用 Next.js Script 组件避免 hydration 不匹配 */}
        {process.env.NEXT_PUBLIC_BAIDU_TONGJI_ID && (
          <Script
            id="baidu-tongji-init"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                var _hmt = _hmt || [];
                (function() {
                  var hm = document.createElement("script");
                  hm.src = "https://hm.baidu.com/hm.js?${process.env.NEXT_PUBLIC_BAIDU_TONGJI_ID}";
                  var s = document.getElementsByTagName("script")[0]; 
                  s.parentNode.insertBefore(hm, s);
                })();
              `,
            }}
          />
        )}
        <Analytics />
        <BaiduAnalytics />
        <BaiduPushScript />
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}

