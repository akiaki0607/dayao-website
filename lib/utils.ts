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
 * 导航到联系页面并自动滚动到免费咨询表单标题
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
      // 优先滚动到表单标题（免费咨询表单）
      const formTitle = document.getElementById('form-title');
      if (formTitle) {
        // 滚动到表单标题，让它贴近header下方
        // header高度是80px (h-20 = 5rem = 80px)，额外留4px间距
        const offsetPosition = formTitle.offsetTop - 84;

        window.scrollTo({
          top: Math.max(0, offsetPosition),
          behavior: 'smooth'
        });
      } else {
        // 兜底1：如果找不到form-title，滚动到限时优惠区域
        const limitedOfferSection = document.getElementById('limited-offer');
        if (limitedOfferSection) {
          const offsetPosition = limitedOfferSection.offsetTop - 84;

          window.scrollTo({
            top: Math.max(0, offsetPosition),
            behavior: 'smooth'
          });
        } else {
          // 兜底2：如果找不到限时优惠区域，滚动到表单区域
          const formSection = document.getElementById('contact-form');
          if (formSection) {
            const offsetPosition = formSection.offsetTop - 84;

            window.scrollTo({
              top: Math.max(0, offsetPosition),
              behavior: 'smooth'
            });
          }
        }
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

