"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useRouter, usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import Button from "../ui/Button";
import { FileText, Maximize2, X, HelpCircle } from "lucide-react";
import { navigateToContactForm } from "@/lib/utils";

export default function DiagnosticReportPreview() {
  const router = useRouter();
  const pathname = usePathname();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const initialPathname = useRef(pathname);

  const handleContactClick = () => {
    navigateToContactForm(router, 'diagnostic-report');
  };

  const handleModalContactClick = () => {
    setIsModalOpen(false);
    navigateToContactForm(router, 'diagnostic-report-modal');
  };

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  // 监听路由变化，当路由改变时关闭模态框
  useEffect(() => {
    if (pathname !== initialPathname.current && isModalOpen) {
      closeModal();
    }
    initialPathname.current = pathname;
  }, [pathname, isModalOpen]);

  // 监听全局关闭模态框事件（Header 导航点击时触发）
  useEffect(() => {
    const handleCloseAllModals = () => {
      if (isModalOpen) {
        closeModal();
      }
    };
    window.addEventListener('closeAllModals', handleCloseAllModals);
    return () => window.removeEventListener('closeAllModals', handleCloseAllModals);
  }, [isModalOpen]);

  // 禁用/恢复 body 滚动
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isModalOpen]);

  // ESC 键关闭
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isModalOpen) {
        closeModal();
      }
    };
    
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isModalOpen]);

  return (
    <>
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="bg-white/95 backdrop-blur-lg border border-gray-200 shadow-lg rounded-2xl p-6 hover:shadow-xl transition-all"
    >
        {/* Header - 居中布局：报告标题 */}
        <div className="flex justify-center items-center mb-6">
          <div className="flex items-center gap-2">
        <div className="p-2 bg-blue-500 rounded-lg">
              <FileText className="text-white" size={20} />
            </div>
            <div className="flex flex-col">
              <h3 className="text-lg font-bold text-center">
                <span className="text-gray-900">AI搜索诊断报告：</span>
                <span className="text-blue-600">业内首创6维诊断体系</span>
                <span className="text-gray-900">，找到竞品看不到的机会点</span>
              </h3>
        </div>
        </div>
      </div>

        {/* iframe 预览区域 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="relative mb-6 bg-white border-2 border-gray-200 rounded-xl overflow-hidden hover:border-blue-400 transition-all group"
          style={{ height: '200px' }}
        >
          <div className="w-full h-full overflow-hidden">
            <iframe
              src="/demo/fenxi-report-demo.html"
              className="w-[250%] h-[250%] origin-top-left border-0"
              style={{ transform: 'scale(0.4)' }}
              title="大姚广告 GEO 诊断报告预览"
            />
          </div>
          
          {/* 放大按钮 */}
          <button
            onClick={openModal}
            className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm hover:bg-white text-gray-700 hover:text-blue-600 border border-gray-200 hover:border-blue-400 rounded-lg px-4 py-2 flex items-center space-x-2 shadow-md hover:shadow-xl transition-all hover:scale-105 z-10 group"
          >
            <Maximize2 size={18} className="group-hover:text-blue-500 transition-colors" />
            <span className="text-sm font-medium">放大查看</span>
          </button>
        </motion.div>

        {/* 价值标签 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex items-center justify-center gap-2 mb-6"
          >
          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-red-500 text-white">
            限时免费
          </span>
          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-orange-500 text-white">
            价值 1999 元
          </span>
        </motion.div>

        {/* CTA Button */}
        <Button variant="primary" size="md" className="w-full text-base font-bold" onClick={handleContactClick}>
          🎁 免费领取AI搜索诊断报告（含行业TOP3留资秘籍，价值¥1999、仅限今日）
        </Button>
      </motion.div>

      {/* 模态框 */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed top-20 left-0 right-0 bottom-0 z-40 bg-black/70 backdrop-blur-md"
            onClick={closeModal}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3 }}
            className="relative w-full h-full flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* iframe 内容区域 */}
            <div className="flex-1 relative overflow-auto bg-white">
              <iframe
                src="/demo/fenxi-report-demo.html"
                className="w-full h-full border-0"
                title="大姚广告 GEO 诊断报告完整版"
              />

              {/* 覆盖层：关闭按钮和 ESC 提示 */}
              <div className="absolute top-4 right-4 z-50 flex items-center gap-3">
                {/* ESC 提示 */}
                <div className="bg-blue-100/80 backdrop-blur-xl border border-blue-200/50 text-blue-900 text-sm px-3 py-2 rounded-lg shadow-2xl flex items-center gap-2">
                  <kbd className="bg-blue-200/80 px-2 py-1 rounded text-xs font-mono text-blue-900">ESC</kbd>
                  <span className="font-medium">关闭</span>
                </div>
                
                {/* 关闭按钮 */}
                <button
                  onClick={closeModal}
                  className="bg-blue-100/80 backdrop-blur-xl border border-blue-200/50 hover:bg-blue-200/90 text-blue-900 rounded-full p-2.5 shadow-2xl transition-all hover:scale-110"
                  aria-label="关闭报告"
                >
                  <X size={24} strokeWidth={2.5} />
                </button>
              </div>
              </div>

              {/* 底部 CTA 区域 */}
              <div className="flex-shrink-0 bg-gradient-to-r from-purple-50 to-blue-50 border-t border-gray-200 p-6">
                <div className="max-w-4xl mx-auto">
                  {/* CTA 区域 */}
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="text-center sm:text-left">
                      <h4 className="text-lg font-bold text-gray-900 mb-1">
                        立即获取您的专属 GEO 诊断报告
              </h4>
                      <p className="text-sm text-gray-600">
                        72小时快速见效，已为众多企业提供专业诊断
              </p>
            </div>
                    <Button
                      variant="primary"
                      size="lg"
                      onClick={handleModalContactClick}
                      className="whitespace-nowrap"
                    >
                      获取我的免费诊断报告
                    </Button>
      </div>

                </div>
              </div>
            </motion.div>
    </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

