"use client";

import { useState, useEffect } from "react";
import { Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function StickyBar() {
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(true); // 默认为 true，避免闪烁

  // 检测是否为移动设备
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768); // md 断点
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      // 当滚动超过 100px 时显示吸底栏（刚开始滚动就出现）
      setIsVisible(window.scrollY > 100);
    };

    // 初始检查
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 移动设备不显示
  if (isMobile) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed bottom-0 left-0 right-0 z-40 overflow-hidden">
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 20,
              mass: 0.8,
            }}
            className="bg-white/75 backdrop-blur-xl border-t border-white/60 shadow-[0_-4px_30px_rgba(0,0,0,0.15)]"
          >
          <div className="max-w-7xl mx-auto px-4 md:px-6 h-[130px] flex items-center justify-between">
            {/* 左侧文案 */}
            <div>
              <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-1">
                免费定制你的专属GEO诊断报告
              </h3>
              <p className="text-sm text-gray-600 opacity-80 mb-2">
                GEO专家团队为您提供一对一深度解读服务
              </p>
              <div className="flex gap-4 text-sm text-gray-600">
                <span className="flex items-center gap-1">
                  <Check size={14} className="text-green-500" />
                  行业趋势深度分析
                </span>
                <span className="flex items-center gap-1">
                  <Check size={14} className="text-green-500" />
                  竞争对手全面诊断
                </span>
                <span className="flex items-center gap-1">
                  <Check size={14} className="text-green-500" />
                  专属优化建议方案
                </span>
              </div>
            </div>

            {/* 中间二维码 */}
            <div className="flex flex-col items-center">
              <img
                src="/sales-wechat-qrcode.11-26.png"
                alt="微信二维码"
                className="w-[70px] h-[70px] bg-white p-1 rounded-lg shadow-[0_2px_8px_rgba(0,0,0,0.1)]"
              />
              <span className="mt-1.5 text-xs font-bold text-gray-700">
                扫码添加企微
              </span>
            </div>

            {/* 右侧电话 */}
            <div className="text-right flex-shrink-0">
              <div className="text-xs text-gray-500 mb-1">
                咨询热线 (工作日 9:00-18:00)
              </div>
              <a
                href="tel:4009909800"
                className="text-[28px] font-bold text-blue-600 hover:text-blue-700 transition-colors"
              >
                400-990-9800
              </a>
            </div>
          </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
