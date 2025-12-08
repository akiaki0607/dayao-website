"use client";

import { useEffect } from 'react';

/**
 * 判断是否为开发环境（localhost、局域网IP）
 */
function isDevEnvironment(): boolean {
  if (typeof window === 'undefined') return false;
  const hostname = window.location.hostname;
  return hostname === 'localhost' ||
         hostname === '127.0.0.1' ||
         hostname.startsWith('192.168.') ||
         hostname.startsWith('10.') ||
         hostname.startsWith('172.') ||
         hostname.endsWith('.local');
}

/**
 * 安全的追踪脚本加载器
 * 在客户端动态加载追踪脚本,避免 hydration 错误
 * 开发环境下自动禁用统计代码，防止污染数据
 */
export default function SafeTrackingScripts() {
  useEffect(() => {
    // 确保只在客户端执行
    if (typeof window === 'undefined') return;

    // 开发环境下不加载统计代码
    if (isDevEnvironment()) {
      console.log('[Analytics] 开发环境，统计代码已禁用');
      return;
    }

    // 防止重复加载
    if (window.__trackingScriptsLoaded) return;
    window.__trackingScriptsLoaded = true;

    // 延迟加载追踪脚本,避免阻塞首屏渲染
    const loadTrackingScripts = () => {
      // 再次检查防止重复加载（应对 React 严格模式）
      if (window.__trackingScriptsExecuted) return;
      window.__trackingScriptsExecuted = true;

      try {
        // 1. 百度统计
        const hmtScript = document.createElement('script');
        hmtScript.src = 'https://hm.baidu.com/hm.js?71a2f74c8e1abbc3cca5bac1483d1cc0';
        hmtScript.async = true;
        hmtScript.onerror = () => console.warn('Failed to load Baidu Analytics');
        document.head.appendChild(hmtScript);

        // 初始化百度统计变量
        window._hmt = window._hmt || [];

        // 2. Matomo 统计
        window._paq = window._paq || [];
        window._paq.push(['trackPageView']);
        window._paq.push(['enableLinkTracking']);

        const matomoScript = document.createElement('script');
        matomoScript.src = '//mtm.geokeji.com/matomo.js';
        matomoScript.async = true;
        matomoScript.onerror = () => console.warn('Failed to load Matomo');

        // 配置 Matomo
        window._paq.push(['setTrackerUrl', '//mtm.geokeji.com/matomo.php']);
        window._paq.push(['setSiteId', '1']);

        document.head.appendChild(matomoScript);

        // 3. Google Analytics
        const gtagScript = document.createElement('script');
        gtagScript.src = 'https://www.googletagmanager.com/gtag/js?id=G-KPC3YVECWS';
        gtagScript.async = true;
        gtagScript.onerror = () => console.warn('Failed to load Google Analytics');
        document.head.appendChild(gtagScript);

        // 初始化 Google Analytics
        window.dataLayer = window.dataLayer || [];
        function gtag(...args: any[]) {
          if (window.dataLayer) {
            window.dataLayer.push(args);
          }
        }
        gtag('js', new Date());
        gtag('config', 'G-KPC3YVECWS');

        // 4. Microsoft Clarity - 检查是否已加载
        if (!window.clarity) {
          (function(c: any, l: Document, a: string, r: string, i: string) {
            c[a] = c[a] || function() {
              (c[a].q = c[a].q || []).push(arguments);
            };
            // 确保 q 数组已初始化
            c[a].q = c[a].q || [];
            const t = l.createElement(r) as HTMLScriptElement;
            t.async = true;
            t.src = 'https://www.clarity.ms/tag/' + i;
            t.onerror = () => console.warn('Failed to load Microsoft Clarity');
            const y = l.getElementsByTagName(r)[0];
            if (y && y.parentNode) {
              y.parentNode.insertBefore(t, y);
            }
          })(window, document, 'clarity', 'script', 'ueiu7qpaez');
        }

      } catch (error) {
        console.warn('Error loading tracking scripts:', error);
      }
    };

    // 延迟3秒加载追踪脚本,优先保证首屏加载速度
    // 也可以等待用户交互后再加载
    const timeoutId = setTimeout(loadTrackingScripts, 3000);

    // 如果用户有交互行为,立即加载
    const events = ['mousedown', 'keydown', 'touchstart', 'scroll'];
    const loadOnInteraction = () => {
      clearTimeout(timeoutId);
      loadTrackingScripts();
      events.forEach(event => {
        window.removeEventListener(event, loadOnInteraction);
      });
    };

    events.forEach(event => {
      window.addEventListener(event, loadOnInteraction, { once: true, passive: true });
    });

    return () => {
      clearTimeout(timeoutId);
      events.forEach(event => {
        window.removeEventListener(event, loadOnInteraction);
      });
    };
  }, []);

  return null;
}

// 类型声明
declare global {
  interface Window {
    __trackingScriptsLoaded?: boolean;
    __trackingScriptsExecuted?: boolean;
    _hmt?: (string | number)[][];
    _paq?: any[];
    dataLayer?: any[];
  }
}
