"use client";

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * 处理页面锚点滚动的自定义 Hook
 * 解决 Next.js 中锚点导航（如 /#cases）不滚动的问题
 * SSR 兼容：所有浏览器 API 调用都在 useEffect 中
 */
export function useScrollToHash() {
  const pathname = usePathname();

  useEffect(() => {
    // 确保只在客户端运行
    if (typeof window === 'undefined') return;

    // 处理初始加载时的 hash
    const handleInitialHash = () => {
      const hash = window.location.hash;
      if (hash) {
        const id = hash.replace('#', '');
        scrollToElement(id);
      }
    };

    // 处理 hash 变化
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash) {
        const id = hash.replace('#', '');
        scrollToElement(id);
      }
    };

    // 滚动到指定元素
    const scrollToElement = (id: string) => {
      // 多次尝试确保 DOM 已加载和动画完成
      const attempts = [0, 100, 300, 600, 1000];

      // 用于跟踪是否已成功滚动
      let scrolled = false;

      attempts.forEach((delay) => {
        setTimeout(() => {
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

            // 标记为已滚动
            if (delay > 0) {
              scrolled = true;
            }
          }
        }, delay);
      });
    };

    // 页面加载后延迟处理 hash（确保所有组件都已挂载）
    const timeoutId = setTimeout(handleInitialHash, 100);

    // 监听 hash 变化
    window.addEventListener('hashchange', handleHashChange);

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, [pathname]);
}
