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
 * 导航到联系页面并自动滚动到表单区域
 * @param router - Next.js路由实例
 * @param from - 来源标识（用于数据追踪）
 */
export function navigateToContactForm(router: AppRouterInstance, from: string = 'cta') {
  // 跳转到联系页面
  router.push(`/contact?from=${from}`);
  
  // 监听路由完成事件，确保DOM加载后再滚动
  const handleRouteChange = () => {
    // 使用多次重试确保DOM已加载
    const scrollToForm = () => {
      const formSection = document.getElementById('contact-form');
      if (formSection) {
        formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    // 第一次尝试（立即）
    setTimeout(scrollToForm, 100);
    
    // 第二次尝试（300ms后，确保动画完成）
    setTimeout(scrollToForm, 300);
    
    // 第三次尝试（600ms后，兜底）
    setTimeout(scrollToForm, 600);
  };

  // 延迟执行，等待路由跳转完成
  setTimeout(handleRouteChange, 200);
}

