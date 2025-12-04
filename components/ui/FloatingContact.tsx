"use client";

import { useState, useEffect } from "react";
import { MessageCircle, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function FloatingContact() {
  const [isOpen, setIsOpen] = useState(false);
  const [showFirstVisitTip, setShowFirstVisitTip] = useState(false);

  // 首次访问检测
  useEffect(() => {
    const hasVisited = localStorage.getItem("wechat-contact-visited");
    
    if (!hasVisited) {
      setShowFirstVisitTip(true);
      localStorage.setItem("wechat-contact-visited", "true");
      
      // 3秒后隐藏提示
      const timer = setTimeout(() => {
        setShowFirstVisitTip(false);
      }, 3000);
      
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <>
      {/* 悬浮按钮容器 */}
      <div className="fixed bottom-4 right-4 md:bottom-8 md:right-8 z-50">
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          className={`
            relative flex items-center justify-center bg-blue-400/60 hover:bg-blue-400/80 text-white hover:text-white
            rounded-full shadow-lg transition-all duration-300 backdrop-blur-sm
            w-14 h-14 md:w-auto md:h-auto md:py-3 md:px-5 md:gap-2
            ${showFirstVisitTip ? 'animate-pulse' : ''}
          `}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: 1 }}
          aria-label="微信咨询"
        >
          {isOpen ? (
            <X size={24} />
          ) : (
            <>
              <MessageCircle size={24} />

              {/* 文字标签 - 仅在桌面端显示 */}
              <span className="hidden md:inline text-sm font-medium whitespace-nowrap">
                微信咨询
              </span>
            </>
          )}
        </motion.button>

        {/* 首次访问气泡提示 */}
        <AnimatePresence>
          {showFirstVisitTip && !isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.3 }}
              className="absolute bottom-full right-0 mb-2 bg-white/95 backdrop-blur-sm text-gray-900 px-3 py-2 rounded-lg shadow-lg text-sm whitespace-nowrap"
            >
              <div className="relative">
                点击咨询
                {/* 小三角 */}
                <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-px">
                  <div className="border-8 border-transparent border-t-white"></div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 展开的联系卡片 */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* 遮罩层 - 点击空白关闭 */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/20 z-40"
              onClick={() => setIsOpen(false)}
            />

            {/* 卡片内容 */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="fixed bottom-16 right-4 md:bottom-24 md:right-8 z-50 bg-gradient-to-br from-blue-50/95 to-white/95 backdrop-blur-lg border border-gray-200 rounded-2xl p-4 md:p-6 shadow-2xl w-72 md:w-80"
            >
              {/* 关闭按钮 */}
              {/* <button
                onClick={() => setIsOpen(false)}
                className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="关闭"
              >
                <X size={20} />
              </button> */}

              <h3 className="mb-4 text-center text-base md:text-lg bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent font-semibold tracking-wide">
                领取您的专属AI 搜索诊断报告
              </h3>
              <p className="text-gray-600/90 leading-relaxed text-xs md:text-sm text-center mb-4">
                3分钟了解品牌在 AI 搜索中的曝光度与竞争力
              </p>

              {/* 微信二维码 */}
              <div className="bg-white p-3 md:p-4 rounded-xl mb-4">
                <img
                  src="/sales-wechat-qrcode.11-26.png"
                  alt="移山科技企业微信二维码-扫码咨询GEO优化服务"
                  className="w-full h-auto"
                />
              </div>
              <p className="text-gray-500 text-xs md:text-sm text-center font-medium mb-4">
                扫码获取全套资料
              </p>

              {/* 分隔线 */}
              <div className="border-t border-gray-200 my-4"></div>

              {/* 底部联系区域：电话信息 */}
              <div className="flex items-center justify-center gap-2">
                <Phone size={18} className="text-gray-600 flex-shrink-0" />
                <a
                  href="tel:4008118890"
                  className="text-gray-800 text-sm font-medium hover:text-blue-500 transition-colors"
                >
                  400-811-8890
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

