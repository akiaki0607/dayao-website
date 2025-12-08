"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { usePathname } from "next/navigation";
import { X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { getClarityIds } from "@/lib/analytics";

const REPORT_URL = "/demo/fenxi-report-demo.html";
const IDLE_TIMEOUT = 15000; // 15秒无操作后弹出

// Storage keys
const SESSION_PAGE_PREFIX = "popup-modal-page-"; // 会话+页面维度
const SESSION_COUNT_KEY = "popup-modal-session-count"; // 会话弹出次数
const USER_DATE_COUNT_PREFIX = "popup-modal-user-count-"; // 用户+日期维度
const USER_FORM_SUBMITTED_PREFIX = "popup-modal-form-submitted-"; // 用户提交表单日期

// 限制常量
const MAX_SESSION_COUNT = 3; // 每个会话最多弹出3次
const MAX_DAILY_USER_COUNT = 3; // 每个用户每天最多弹出3次

// 获取今天的日期字符串 (YYYY-MM-DD)
const getTodayString = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
};

/**
 * 标记用户今天已提交表单，当天不再弹出弹窗
 * 供表单提交成功后调用
 */
export const markFormSubmitted = () => {
  try {
    const clarityIds = getClarityIds();
    const userId = clarityIds.userId || "default";
    const today = getTodayString();
    const key = `${USER_FORM_SUBMITTED_PREFIX}${userId}-${today}`;
    localStorage.setItem(key, "true");
  } catch {
    // ignore storage errors
  }
};

export default function PopupModal() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(true); // 默认为 true，避免在移动设备上闪烁
  const idleTimerRef = useRef<NodeJS.Timeout | null>(null);
  const hasShownRef = useRef(false);
  const hasUserActivityRef = useRef(false); // 是否有用户操作
  const currentPathnameRef = useRef(pathname);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const scrollAnimationRef = useRef<number | null>(null);
  const scrollDelayRef = useRef<NodeJS.Timeout | null>(null);

  // Clarity IDs 是否已就绪
  const [clarityReady, setClarityReady] = useState(false);
  const clarityIdsRef = useRef<{ sessionId: string | null; userId: string | null }>({ sessionId: null, userId: null });

  // 初始化 Clarity IDs - 轮询直到获取成功
  useEffect(() => {
    let attempts = 0;
    const maxAttempts = 20; // 最多尝试20次（10秒）

    const tryGetClarityIds = () => {
      const ids = getClarityIds();
      attempts++;

      // 如果获取到了有效的 ID，或者已达到最大尝试次数
      if ((ids.sessionId && ids.userId) || attempts >= maxAttempts) {
        clarityIdsRef.current = ids;
        setClarityReady(true);
        return;
      }

      // 继续尝试
      setTimeout(tryGetClarityIds, 500);
    };

    // 首次延迟 500ms 后开始尝试
    const timer = setTimeout(tryGetClarityIds, 500);
    return () => clearTimeout(timer);
  }, []);

  // 获取当前会话的页面 storage key (使用 claritySessionId)
  const getSessionPageKey = useCallback(() => {
    const sessionId = clarityIdsRef.current.sessionId || "default";
    return `${SESSION_PAGE_PREFIX}${sessionId}-${pathname}`;
  }, [pathname]);

  // 获取会话弹出次数 key (使用 claritySessionId)
  const getSessionCountKey = useCallback(() => {
    const sessionId = clarityIdsRef.current.sessionId || "default";
    return `${SESSION_COUNT_KEY}-${sessionId}`;
  }, []);

  // 获取用户每日弹出次数 key (使用 clarityUserId + 日期)
  const getUserDailyCountKey = useCallback(() => {
    const userId = clarityIdsRef.current.userId || "default";
    const today = getTodayString();
    return `${USER_DATE_COUNT_PREFIX}${userId}-${today}`;
  }, []);

  // 获取用户表单提交 key (使用 clarityUserId + 日期)
  const getUserFormSubmittedKey = useCallback(() => {
    const userId = clarityIdsRef.current.userId || "default";
    const today = getTodayString();
    return `${USER_FORM_SUBMITTED_PREFIX}${userId}-${today}`;
  }, []);

  // 检查是否可以弹出
  const canShowPopup = useCallback(() => {
    try {
      // 1. 检查当前会话+页面是否已弹出
      const sessionPageKey = getSessionPageKey();
      if (sessionStorage.getItem(sessionPageKey)) {
        return false;
      }

      // 2. 检查当前会话弹出次数是否超过3次
      const sessionCountKey = getSessionCountKey();
      const sessionCount = parseInt(sessionStorage.getItem(sessionCountKey) || "0", 10);
      if (sessionCount >= MAX_SESSION_COUNT) {
        return false;
      }

      // 3. 检查用户今天是否已提交表单
      const formSubmittedKey = getUserFormSubmittedKey();
      if (localStorage.getItem(formSubmittedKey)) {
        return false;
      }

      // 4. 检查用户今天弹出次数是否超过3次
      const userDailyCountKey = getUserDailyCountKey();
      const userDailyCount = parseInt(localStorage.getItem(userDailyCountKey) || "0", 10);
      if (userDailyCount >= MAX_DAILY_USER_COUNT) {
        return false;
      }

      return true;
    } catch {
      return false;
    }
  }, [getSessionPageKey, getSessionCountKey, getUserFormSubmittedKey, getUserDailyCountKey]);

  // 记录弹出
  const recordPopupShown = useCallback(() => {
    try {
      // 1. 记录会话+页面已弹出
      const sessionPageKey = getSessionPageKey();
      sessionStorage.setItem(sessionPageKey, "true");

      // 2. 增加会话弹出次数
      const sessionCountKey = getSessionCountKey();
      const sessionCount = parseInt(sessionStorage.getItem(sessionCountKey) || "0", 10);
      sessionStorage.setItem(sessionCountKey, String(sessionCount + 1));

      // 3. 增加用户每日弹出次数
      const userDailyCountKey = getUserDailyCountKey();
      const userDailyCount = parseInt(localStorage.getItem(userDailyCountKey) || "0", 10);
      localStorage.setItem(userDailyCountKey, String(userDailyCount + 1));
    } catch {
      // ignore storage errors
    }
  }, [getSessionPageKey, getSessionCountKey, getUserDailyCountKey]);

  // 检测是否为移动设备
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768); // md 断点
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // 页面切换时重置状态
  useEffect(() => {
    if (pathname !== currentPathnameRef.current) {
      currentPathnameRef.current = pathname;
      hasShownRef.current = false;
      hasUserActivityRef.current = false; // 重置用户活动状态
      // 清除之前的计时器
      if (idleTimerRef.current) {
        clearTimeout(idleTimerRef.current);
        idleTimerRef.current = null;
      }
    }
  }, [pathname]);

  // 在 Clarity 就绪之前就开始监听用户操作
  useEffect(() => {
    // 如果已经弹出过，不需要监听
    if (hasShownRef.current) return;

    const handleEarlyUserActivity = () => {
      hasUserActivityRef.current = true;
    };

    const events = ["mousedown", "mousemove", "keydown", "scroll", "touchstart", "click"];
    events.forEach((event) => {
      window.addEventListener(event, handleEarlyUserActivity, { passive: true });
    });

    return () => {
      events.forEach((event) => {
        window.removeEventListener(event, handleEarlyUserActivity);
      });
    };
  }, [pathname]); // 只在页面切换时重新绑定

  const showPopup = useCallback(() => {
    // 如果15秒内有用户操作，不弹出
    if (hasUserActivityRef.current) {
      return;
    }

    if (hasShownRef.current) return;

    // 检查是否可以弹出
    if (!canShowPopup()) {
      hasShownRef.current = true;
      return;
    }

    hasShownRef.current = true;
    recordPopupShown();
    setIsOpen(true);
  }, [canShowPopup, recordPopupShown]);

  const closePopup = useCallback(() => {
    setIsOpen(false);
    // 清理滚动动画
    if (scrollDelayRef.current) {
      clearTimeout(scrollDelayRef.current);
      scrollDelayRef.current = null;
    }
    if (scrollAnimationRef.current) {
      cancelAnimationFrame(scrollAnimationRef.current);
      scrollAnimationRef.current = null;
    }
  }, []);

  // 停止自动滚动
  const stopAutoScroll = useCallback(() => {
    if (scrollDelayRef.current) {
      clearTimeout(scrollDelayRef.current);
      scrollDelayRef.current = null;
    }
    if (scrollAnimationRef.current) {
      cancelAnimationFrame(scrollAnimationRef.current);
      scrollAnimationRef.current = null;
    }
  }, []);

  // 自动滚动 iframe 内容
  const startAutoScroll = useCallback(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    // 2秒后开始滚动
    scrollDelayRef.current = setTimeout(() => {
      try {
        const iframeDoc = iframe.contentDocument || iframe.contentWindow?.document;
        if (!iframeDoc) return;

        const scrollElement = iframeDoc.documentElement || iframeDoc.body;
        const startTime = Date.now();
        const duration = 120000; // 120秒滚动完成，更慢更平滑
        const startScrollTop = 0;
        const endScrollTop = scrollElement.scrollHeight - scrollElement.clientHeight;

        if (endScrollTop <= 0) return;

        const animate = () => {
          const elapsed = Date.now() - startTime;
          const progress = Math.min(elapsed / duration, 1);

          // easeInOut 缓动
          const easeProgress = progress < 0.5
            ? 2 * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 2) / 2;

          scrollElement.scrollTop = startScrollTop + (endScrollTop - startScrollTop) * easeProgress;

          if (progress < 1) {
            scrollAnimationRef.current = requestAnimationFrame(animate);
          } else {
            scrollAnimationRef.current = null;
          }
        };

        scrollAnimationRef.current = requestAnimationFrame(animate);
      } catch {
        // 跨域错误时忽略
      }
    }, 3000);
  }, []);

  // 监听用户手动滚动，停止自动滚动
  useEffect(() => {
    if (!isOpen) return;

    const iframe = iframeRef.current;
    if (!iframe) return;

    const handleUserScroll = () => {
      stopAutoScroll();
    };

    // 等待 iframe 加载后添加事件监听
    const setupScrollListener = () => {
      try {
        const iframeDoc = iframe.contentDocument || iframe.contentWindow?.document;
        if (iframeDoc) {
          // 监听 wheel 事件（鼠标滚轮）
          iframeDoc.addEventListener("wheel", handleUserScroll, { passive: true });
          // 监听 touchmove 事件（触摸滑动）
          iframeDoc.addEventListener("touchmove", handleUserScroll, { passive: true });
        }
      } catch {
        // 跨域错误时忽略
      }
    };

    // iframe 加载完成后设置监听
    iframe.addEventListener("load", setupScrollListener);
    // 如果已经加载完成，直接设置
    setupScrollListener();

    return () => {
      iframe.removeEventListener("load", setupScrollListener);
      try {
        const iframeDoc = iframe.contentDocument || iframe.contentWindow?.document;
        if (iframeDoc) {
          iframeDoc.removeEventListener("wheel", handleUserScroll);
          iframeDoc.removeEventListener("touchmove", handleUserScroll);
        }
      } catch {
        // 跨域错误时忽略
      }
    };
  }, [isOpen, stopAutoScroll]);

  // 弹窗打开时启动自动滚动
  useEffect(() => {
    if (isOpen) {
      // 等待 iframe 加载完成后启动滚动
      const timer = setTimeout(() => {
        startAutoScroll();
      }, 500);

      return () => {
        clearTimeout(timer);
        if (scrollDelayRef.current) {
          clearTimeout(scrollDelayRef.current);
          scrollDelayRef.current = null;
        }
        if (scrollAnimationRef.current) {
          cancelAnimationFrame(scrollAnimationRef.current);
          scrollAnimationRef.current = null;
        }
      };
    }
  }, [isOpen, startAutoScroll]);

  useEffect(() => {
    // 等待 Clarity IDs 就绪
    if (!clarityReady) {
      return;
    }

    // 移动设备不启用弹窗
    if (isMobile) {
      hasShownRef.current = true;
      return;
    }

    // 已经弹出过（当前页面）
    if (hasShownRef.current) {
      return;
    }

    // 检查是否可以弹出（基于各种限制条件）
    if (!canShowPopup()) {
      hasShownRef.current = true;
      return;
    }

    // 如果用户在等待 Clarity 期间已经有操作，不弹出
    if (hasUserActivityRef.current) {
      hasShownRef.current = true;
      return;
    }

    // 用户操作事件处理：如果15秒内有操作，标记并取消弹窗
    const handleUserActivity = () => {
      hasUserActivityRef.current = true;
      // 清除计时器
      if (idleTimerRef.current) {
        clearTimeout(idleTimerRef.current);
        idleTimerRef.current = null;
      }
    };

    // 监听用户操作事件
    const events = ["mousedown", "mousemove", "keydown", "scroll", "touchstart", "click"];
    events.forEach((event) => {
      window.addEventListener(event, handleUserActivity, { passive: true });
    });

    // 启动15秒计时器
    idleTimerRef.current = setTimeout(showPopup, IDLE_TIMEOUT);

    return () => {
      if (idleTimerRef.current) {
        clearTimeout(idleTimerRef.current);
      }
      events.forEach((event) => {
        window.removeEventListener(event, handleUserActivity);
      });
    };
  }, [showPopup, isMobile, canShowPopup, pathname, clarityReady]);

  // ESC 键关闭
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        closePopup();
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isOpen, closePopup]);

  // 禁用 body 滚动
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // 移动设备不渲染
  if (isMobile) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 bg-black/60 z-[60] flex items-center justify-center backdrop-blur-sm"
          onClick={closePopup}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl mx-4 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid md:grid-cols-12 min-h-[400px] md:h-[600px]">
              {/* 左侧：报告预览 */}
              <div className="md:col-span-7 bg-gray-100 p-4 md:p-6 relative overflow-hidden flex items-center justify-center min-h-[300px]">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200 z-0" />

                {/* Mac 风格窗口 */}
                <div className="bg-white w-full h-[300px] md:h-full relative z-10 flex flex-col rounded-lg border border-gray-300 shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
                  {/* 窗口顶栏 */}
                  <div className="bg-gray-100 px-3 py-2 flex gap-1.5 border-b border-gray-200 flex-shrink-0">
                    <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-[#ff5f56] border border-[#e0443e]" />
                    <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-[#ffbd2e] border border-[#dea123]" />
                    <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-[#27c93f] border border-[#1aab29]" />
                    <div className="flex-1 text-center text-xs text-gray-400 font-medium">
                      GEO 诊断报告预览
                    </div>
                  </div>

                  {/* 报告内容 - 使用 iframe 内部滚动 */}
                  <div className="flex-1 overflow-hidden">
                    <iframe
                      ref={iframeRef}
                      src={REPORT_URL}
                      className="w-full h-full border-0"
                      title="GEO 诊断报告预览"
                    />
                  </div>
                </div>
              </div>

              {/* 右侧：CTA */}
              <div className="md:col-span-5 p-6 md:p-8 lg:p-10 flex flex-col justify-center relative bg-white min-h-[300px]">
                {/* 关闭按钮 */}
                <button
                  onClick={closePopup}
                  className="absolute top-4 right-4 md:top-6 md:right-6 text-gray-400 hover:text-gray-600 transition-colors"
                  aria-label="关闭"
                >
                  <X size={28} />
                </button>

                {/* 标签 */}
                <div className="mb-6">
                  <span className="bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider">
                    限时免费
                  </span>
                </div>

                {/* 标题 */}
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 leading-tight">
                  获取您的品牌和产品
                  <br />
                  <span className="text-blue-600">GEO 诊断报告</span>
                </h3>

                {/* 描述 */}
                <p className="text-base md:text-lg text-gray-600 mb-8 leading-relaxed">
                  深度分析您的品牌在AI平台中的表现，我们的专家为您提供详细的优化建议。
                </p>

                {/* 二维码区域 */}
                <div className="space-y-5">
                  <div className="flex items-center gap-4 md:gap-6 p-4 md:p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:border-blue-200 transition-colors">
                    <img
                      src="/sales-wechat-qrcode.11-26.png"
                      alt="微信二维码"
                      className="w-20 h-20 md:w-24 md:h-24 rounded-lg shadow-sm"
                    />
                    <div>
                      <p className="text-base md:text-lg font-bold text-gray-900 mb-1">
                        扫码立即咨询
                      </p>
                      <p className="text-gray-500 text-sm">
                        添加顾问微信
                        <br />
                        获取完整报告
                      </p>
                    </div>
                  </div>

                  {/* 电话 */}
                  <div className="text-center text-gray-400">
                    或致电{" "}
                    <a
                      href="tel:4009909800"
                      className="text-blue-600 font-bold text-lg hover:underline inline-flex items-center gap-1"
                    >
                      <Phone size={16} />
                      400-990-9800
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
