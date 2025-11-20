import { type ClassValue, clsx } from "clsx";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + "M";
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + "K";
  }
  return num.toString();
}

/**
 * 使用原生浏览器滚动到指定锚点
 * 适用于同页面内的锚点导航（如 /#cases）
 * @param anchorId - 锚点ID（不含#符号）
 * 注意：此函数只能在客户端调用
 */
export function scrollToAnchor(anchorId: string) {
  // SSR 安全检查
  if (typeof window === 'undefined') return;

  const element = document.getElementById(anchorId);
  if (element) {
    const headerHeight = 80; // header高度
    const offsetPosition = element.offsetTop - headerHeight;

    window.scrollTo({
      top: Math.max(0, offsetPosition),
      behavior: 'smooth'
    });
  }
}

/**
 * 导航到联系页面并自动滚动到联系方式标题
 * @param router - Next.js路由实例
 * @param from - 来源标识（用于数据追踪）
 */
export function navigateToContactForm(router: AppRouterInstance, from: string = 'cta') {
  // 跳转到联系页面,带上 hash 锚点让 ScrollHandler 自动处理滚动
  router.push(`/contact?from=${from}#contact-info`);
}

