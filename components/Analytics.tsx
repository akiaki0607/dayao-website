"use client";

import { useEffect, Suspense } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { pageview, GA_TRACKING_ID } from "@/lib/analytics";
import { useHydrated } from "@/hooks/useHydrated";

const CLARITY_ID = "ueiu7qpaez";

function AnalyticsContent() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (pathname) {
      const url = pathname + (searchParams?.toString() ? `?${searchParams.toString()}` : "");
      pageview(url);
    }
  }, [pathname, searchParams]);

  return null;
}

function AnalyticsScripts() {
  const isHydrated = useHydrated();

  // Only inject scripts after hydration is complete
  useEffect(() => {
    if (!isHydrated || typeof window === "undefined") return;

    // Inject Google Analytics
    const gtagScript = document.createElement("script");
    gtagScript.src = `https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`;
    gtagScript.async = true;
    document.head.appendChild(gtagScript);

    const gtagInit = document.createElement("script");
    gtagInit.innerHTML = `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', '${GA_TRACKING_ID}', {
        page_path: window.location.pathname,
      });
    `;
    document.head.appendChild(gtagInit);

    // Inject Microsoft Clarity
    const clarityScript = document.createElement("script");
    clarityScript.innerHTML = `
      (function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
      })(window, document, "clarity", "script", "${CLARITY_ID}");
    `;
    document.head.appendChild(clarityScript);

    // Cleanup function (optional, usually these scripts stay for the session)
    return () => {
      // Scripts persist across navigation
    };
  }, [isHydrated]);

  return null;
}

export default function Analytics() {
  // Don't load analytics in development
  if (process.env.NODE_ENV === "development" || !GA_TRACKING_ID) {
    return null;
  }

  return (
    <>
      <Suspense fallback={null}>
        <AnalyticsContent />
      </Suspense>
      <AnalyticsScripts />
    </>
  );
}

