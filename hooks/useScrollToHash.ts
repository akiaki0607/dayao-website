"use client";

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

/**
 * 处理页面锚点滚动的自定义 Hook
 * 解决 Next.js 中锚点导航（如 /#cases）不滚动的问题
 * SSR 兼容：所有浏览器 API 调用都在 useEffect 中
 */
export function useScrollToHash() {
  const pathname = usePathname();
  const timeoutIds = useRef<NodeJS.Timeout[]>([]);

  useEffect(() => {
    // 确保只在客户端运行
    if (typeof window === 'undefined') return;

    // 清理之前的定时器
    timeoutIds.current.forEach(id => clearTimeout(id));
    timeoutIds.current = [];

    // 滚动到指定元素
    const scrollToElement = (id: string) => {
      // 多次尝试确保 DOM 已加载和动画完成
      // 增加更长的延迟以应对复杂组件的渲染
      const attempts = [0, 50, 150, 300, 500, 800, 1200, 1800];

      // 用于跟踪是否已成功滚动
      let scrolled = false;

      attempts.forEach((delay) => {
        const timeoutId = setTimeout(() => {
          // 如果已经成功滚动过，跳过后续尝试
          if (scrolled) return;

          const element = document.getElementById(id);
          if (element) {
            const headerHeight = 80; // header 高度
            const elementRect = element.getBoundingClientRect();
            const offsetPosition = elementRect.top + window.pageYOffset - headerHeight;

            window.scrollTo({
              top: Math.max(0, offsetPosition),
              behavior: delay === 0 ? 'auto' : 'smooth'
            });

            // 标记为已滚动（只在元素真正可见时）
            if (delay > 0 && elementRect.height > 0) {
              scrolled = true;
            }
          }
        }, delay);
        timeoutIds.current.push(timeoutId);
      });
    };

    // 处理 hash
    const handleHash = () => {
      const hash = window.location.hash;
      if (hash) {
        const id = hash.replace('#', '');
        scrollToElement(id);
      }
    };

    // 页面加载/路由变化后处理 hash
    // 使用 requestAnimationFrame 确保在渲染后执行
    requestAnimationFrame(() => {
      handleHash();
    });

    // 监听 hash 变化
    window.addEventListener('hashchange', handleHash);

    return () => {
      timeoutIds.current.forEach(id => clearTimeout(id));
      timeoutIds.current = [];
      window.removeEventListener('hashchange', handleHash);
    };
  }, [pathname]);
}
