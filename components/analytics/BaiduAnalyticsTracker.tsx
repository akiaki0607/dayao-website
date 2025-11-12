"use client";

import { useEffect, useRef, Suspense } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { trackPageview, trackScrollDepth, BAIDU_TONGJI_ID } from "@/lib/analytics";

/**
 * 滚动深度追踪组件
 * 自动追踪用户滚动到 25%, 50%, 75%, 100% 的深度
 */
function ScrollDepthTracker() {
  const scrollDepthsTracked = useRef<Set<number>>(new Set());

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight;
      const clientHeight = document.documentElement.clientHeight;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      
      // 计算滚动百分比
      const scrollPercent = Math.round(
        (scrollTop / (scrollHeight - clientHeight)) * 100
      );

      // 定义追踪阈值
      const thresholds = [25, 50, 75, 100];

      thresholds.forEach((threshold) => {
        if (
          scrollPercent >= threshold &&
          !scrollDepthsTracked.current.has(threshold)
        ) {
          scrollDepthsTracked.current.add(threshold);
          trackScrollDepth(threshold);
        }
      });
    };

    // 防抖处理
    let timeoutId: NodeJS.Timeout;
    const debouncedHandleScroll = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(handleScroll, 150);
    };

    window.addEventListener("scroll", debouncedHandleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", debouncedHandleScroll);
      clearTimeout(timeoutId);
    };
  }, []);

  return null;
}

/**
 * 页面浏览追踪组件
 * 自动追踪路由变化和页面浏览
 */
function PageviewTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const previousPath = useRef<string>("");

  useEffect(() => {
    if (pathname) {
      const url = pathname + (searchParams?.toString() ? `?${searchParams.toString()}` : "");
      
      // 避免重复上报同一个URL
      if (url !== previousPath.current) {
        previousPath.current = url;
        trackPageview(url);
        
        // 重置滚动深度追踪（新页面重新计算）
        // 注意：这里不直接操作 ScrollDepthTracker 的 ref，而是通过页面刷新来自然重置
      }
    }
  }, [pathname, searchParams]);

  return null;
}

/**
 * 百度统计追踪器主组件
 * 负责注入脚本、监听路由变化、追踪滚动深度
 */
export default function BaiduAnalyticsTracker() {
  // 如果没有配置站点ID，不渲染
  if (!BAIDU_TONGJI_ID) {
    console.warn(
      "⚠️ 百度统计未配置: 请在 .env.local 中添加 NEXT_PUBLIC_BAIDU_TONGJI_ID"
    );
    return null;
  }

  return (
    <>
      {/* 初始化 _hmt 队列 */}
      <script
        id="baidu-tongji-init"
        dangerouslySetInnerHTML={{
          __html: `
            var _hmt = _hmt || [];
            (function() {
              var hm = document.createElement("script");
              hm.src = "https://hm.baidu.com/hm.js?${BAIDU_TONGJI_ID}";
              var s = document.getElementsByTagName("script")[0]; 
              s.parentNode.insertBefore(hm, s);
            })();
          `,
        }}
      />

      {/* 页面浏览追踪 */}
      <Suspense fallback={null}>
        <PageviewTracker />
      </Suspense>

      {/* 滚动深度追踪 */}
      <Suspense fallback={null}>
        <ScrollDepthTracker />
      </Suspense>
    </>
  );
}

