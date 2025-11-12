"use client";

import { useEffect, useRef, Suspense } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { trackPageview, trackScrollDepth } from "@/lib/analytics";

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
      }
    }
  }, [pathname, searchParams]);

  return null;
}

/**
 * 百度统计事件追踪器
 * 仅负责事件追踪（页面浏览、滚动深度），不注入脚本
 * 脚本注入已移到 RootLayout 的 <head> 中
 */
export default function BaiduAnalyticsEventTracker() {
  return (
    <>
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

