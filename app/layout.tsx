import type { Metadata } from "next";
import { Inter, Noto_Sans_SC } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingContact from "@/components/ui/FloatingContact";
import Analytics from "@/components/Analytics";
import BaiduAnalytics from "@/components/BaiduAnalytics";
import BaiduPushScript from "@/components/BaiduPushScript";
import SemParamsCapture from "@/components/SemParamsCapture";
import ScrollHandler from "@/components/ScrollHandler";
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
    <html lang="zh-CN" className="scroll-smooth">
      <head>
        {/* 百度SEO专属标签 */}
        <meta name="baidu-site-verification" content="codeva-LsHTNBH2fc" />
        <meta name="mobile-agent" content="format=html5; url=https://www.geokeji.com" />
        <meta name="applicable-device" content="pc,mobile" />
        <meta name="renderer" content="webkit" />
        <meta httpEquiv="Cache-Control" content="no-siteapp" />

        {/* 百度统计代码 */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
var _hmt = _hmt || [];
(function() {
  var hm = document.createElement("script");
  hm.src = "https://hm.baidu.com/hm.js?71a2f74c8e1abbc3cca5bac1483d1cc0";
  var s = document.getElementsByTagName("script")[0];
  s.parentNode.insertBefore(hm, s);
})();
            `,
          }}
          suppressHydrationWarning
        />

        {/* Matomo 统计代码 */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
var _paq = window._paq = window._paq || [];
/* tracker methods like "setCustomDimension" should be called before "trackPageView" */
_paq.push(['trackPageView']);
_paq.push(['enableLinkTracking']);
(function() {
  var u="//mtm.geokeji.com/";
  _paq.push(['setTrackerUrl', u+'matomo.php']);
  _paq.push(['setSiteId', '1']);
  var d=document, g=d.createElement('script'), s=d.getElementsByTagName('script')[0];
  g.async=true; g.src=u+'matomo.js'; s.parentNode.insertBefore(g,s);
})();
            `,
          }}
          suppressHydrationWarning
        />

        {/* Google Analytics (gtag.js) */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-KPC3YVECWS"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-KPC3YVECWS', {
  page_path: window.location.pathname,
});
            `,
          }}
          suppressHydrationWarning
        />

        {/* Microsoft Clarity */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
(function(c,l,a,r,i,t,y){
  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "ueiu7qpaez");
            `,
          }}
          suppressHydrationWarning
        />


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
      >
        <Suspense fallback={null}>
          <Analytics />
          <BaiduAnalytics />
          <SemParamsCapture />
        </Suspense>
        <ScrollHandler />
        <BaiduPushScript />
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}

