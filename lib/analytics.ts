// Analytics utilities for Google Analytics and Baidu Tongji

declare global {
  interface Window {
    gtag?: (
      command: string,
      targetId: string,
      config?: Record<string, unknown>
    ) => void;
    _hmt?: Array<Array<string | number>>;
    clarity?: (command: string, ...args: any[]) => void;
  }
}

// ==================== Microsoft Clarity ====================

/**
 * 获取 Clarity Session ID 和 User ID
 * Clarity 会在 cookie 中存储这些信息
 */
export const getClarityIds = (): { sessionId: string | null; userId: string | null } => {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return { sessionId: null, userId: null };
  }

  try {
    // Clarity 将信息存储在 _clck 和 _clsk cookie 中
    const cookies = document.cookie.split(";").reduce((acc, cookie) => {
      const [key, value] = cookie.trim().split("=");
      acc[key] = value;
      return acc;
    }, {} as Record<string, string>);

    // _clck cookie 格式: {userId}^{sessionNumber}^{sessionId}^{timestamp}^{...}
    // _clsk cookie 格式: {sessionId}^{timestamp}^{pageCount}^{...}
    // 注意: cookie 值是 URL 编码的，需要先解码
    const clckCookie = cookies["_clck"];
    const clskCookie = cookies["_clsk"];

    let userId: string | null = null;
    let sessionId: string | null = null;

    if (clckCookie) {
      try {
        const decoded = decodeURIComponent(clckCookie);
        const parts = decoded.split("^");
        if (parts.length > 0) {
          userId = parts[0] || null;
        }
      } catch {
        // 解码失败时尝试直接分割
        const parts = clckCookie.split("^");
        if (parts.length > 0) {
          userId = parts[0] || null;
        }
      }
    }

    if (clskCookie) {
      try {
        const decoded = decodeURIComponent(clskCookie);
        const parts = decoded.split("^");
        if (parts.length > 0) {
          sessionId = parts[0] || null;
        }
      } catch {
        // 解码失败时尝试直接分割
        const parts = clskCookie.split("^");
        if (parts.length > 0) {
          sessionId = parts[0] || null;
        }
      }
    }

    return { sessionId, userId };
  } catch (error) {
    console.warn("Error getting Clarity IDs:", error);
    return { sessionId: null, userId: null };
  }
};

export const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_ID || "G-KPC3YVECWS";
export const BAIDU_TONGJI_ID = process.env.NEXT_PUBLIC_BAIDU_TONGJI_ID || "";

// ==================== Google Analytics ====================

// https://developers.google.com/analytics/devguides/collection/gtagjs/pages
export const pageview = (url: string) => {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("config", GA_TRACKING_ID, {
      page_path: url,
    });
  }
};

// https://developers.google.com/analytics/devguides/collection/gtagjs/events
export const event = ({
  action,
  category,
  label,
  value,
}: {
  action: string;
  category: string;
  label?: string;
  value?: number;
}) => {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", action, {
      event_category: category,
      event_label: label,
      value: value,
    });
  }
};

// ==================== Baidu Tongji ====================

/**
 * 百度统计 - 页面浏览追踪
 * @param url 页面路径（如 '/services/geo'）
 */
export const baiduPageview = (url: string) => {
  if (typeof window !== "undefined" && window._hmt) {
    window._hmt.push(["_trackPageview", url]);
  }
};

/**
 * 百度统计 - 事件追踪
 * @param category 事件类别（如 'Button'）
 * @param action 事件操作（如 'click'）
 * @param label 事件标签（如 'contact_cta'）
 * @param value 事件值（可选，数字）
 */
export const baiduEvent = (
  category: string,
  action: string,
  label?: string,
  value?: number
) => {
  if (typeof window !== "undefined" && window._hmt) {
    window._hmt.push([
      "_trackEvent",
      category,
      action,
      label || "",
      value || 0,
    ]);
  }
};

/**
 * 百度统计 - 滚动深度追踪
 * @param depth 滚动深度百分比（如 25, 50, 75, 100）
 */
export const baiduScrollDepth = (depth: number) => {
  if (typeof window !== "undefined" && window._hmt) {
    window._hmt.push([
      "_trackEvent",
      "Scroll",
      "depth",
      `${depth}%`,
      depth,
    ]);
  }
};

// ==================== 统一封装函数（同时上报两个平台） ====================

/**
 * 统一追踪事件（同时上报GA和百度统计）
 * @param category 事件类别
 * @param action 事件操作
 * @param label 事件标签
 * @param value 事件值
 */
export const trackEvent = (
  category: string,
  action: string,
  label?: string,
  value?: number
) => {
  // Google Analytics
  event({ action, category, label, value });
  
  // Baidu Tongji
  baiduEvent(category, action, label, value);
};

/**
 * 统一追踪页面浏览
 * @param url 页面路径
 */
export const trackPageview = (url: string) => {
  pageview(url);
  baiduPageview(url);
};

// ==================== 业务场景封装 ====================

/**
 * 追踪联系表单提交
 */
export const trackContactFormSubmit = (company: string) => {
  trackEvent("Contact Form", "submit", company);
};

/**
 * 追踪博客文章查看
 */
export const trackBlogView = (slug: string) => {
  trackEvent("Blog", "view", slug);
};

/**
 * 追踪案例查看
 */
export const trackCaseStudyView = (id: string) => {
  trackEvent("Case Study", "view", id);
};

/**
 * 追踪CTA按钮点击
 */
export const trackCTAClick = (location: string) => {
  trackEvent("CTA", "click", location);
};

/**
 * 追踪按钮点击
 */
export const trackButtonClick = (buttonName: string, location: string) => {
  trackEvent("Button", "click", `${buttonName} - ${location}`);
};

/**
 * 追踪下载行为
 */
export const trackDownload = (fileName: string, location: string) => {
  trackEvent("Download", "click", `${fileName} - ${location}`);
};

/**
 * 追踪滚动深度
 */
export const trackScrollDepth = (depth: number) => {
  baiduScrollDepth(depth);
  event({
    action: "scroll_depth",
    category: "Engagement",
    label: `${depth}%`,
    value: depth,
  });
};

