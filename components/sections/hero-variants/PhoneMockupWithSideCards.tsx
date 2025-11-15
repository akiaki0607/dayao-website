"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { X, FileText } from "lucide-react";
import Button from "@/components/ui/Button";
import { reportOutlineData } from "./reportOutlineData";
import { ReportOutlineCard } from "./ReportOutlineCard";
import { navigateToContactForm } from "@/lib/utils";
import { painPointCards } from "./painPointData";
import { WifiIcon, BatteryIcon } from "./PhoneIcons";

export default function PhoneMockupWithSideCards() {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleContactClick = () => {
    navigateToContactForm(router, 'hero-phone-side-cards');
  };

  const handleModalContactClick = () => {
    setIsModalOpen(false);
    navigateToContactForm(router, 'hero-phone-side-cards-modal');
  };

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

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
      <div className="flex flex-col">
        {/* 手机 + 卡片 响应式布局：移动端垂直，桌面端横向 */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col lg:flex-row gap-4 lg:gap-5 2xl:gap-6 items-center justify-center"
        >
          {/* 手机框架 + 下方按钮 - 桌面端显示 */}
          <div className="hidden lg:flex flex-col items-center gap-4 lg:gap-5 lg:mt-8 xl:mt-12">
            {/* 手机框架 */}
            <div className="flex-shrink-0">
            {/* 手机外壳 */}
            <div className="w-[280px] h-[606px] xl:w-[320px] xl:h-[693px] 2xl:w-[375px] 2xl:h-[812px] bg-zinc-800 rounded-[44px] xl:rounded-[52px] 2xl:rounded-[60px] p-2 shadow-2xl border-4 border-zinc-900">
              <div className="w-full h-full bg-slate-50 rounded-[26px] md:rounded-[32px] lg:rounded-[38px] xl:rounded-[46px] 2xl:rounded-[52px] overflow-hidden relative">
                <div className="h-full flex flex-col">
                  {/* 状态栏 */}
                  <div className="absolute top-0 left-0 right-0 px-3 md:px-4 lg:px-5 2xl:px-7 py-2 md:py-2.5 lg:py-3 2xl:py-4 text-xs 2xl:text-sm font-semibold text-black z-20">
                    <div className="flex justify-between items-center">
                      <span>15:33</span>
                      <div className="absolute left-1/2 -translate-x-1/2 w-16 h-4 md:w-18 md:h-4.5 lg:w-20 lg:h-5 2xl:w-28 2xl:h-7 bg-black rounded-full" />
                      <div className="flex items-center space-x-1">
                        <WifiIcon className="w-2.5 h-2.5 md:w-3 md:h-3 lg:w-3 lg:h-3 2xl:w-4 2xl:h-4" />
                        <BatteryIcon className="w-4 h-4 md:w-4.5 md:h-4.5 lg:w-5 lg:h-5 2xl:w-6 2xl:h-6" />
                      </div>
                    </div>
                  </div>
                  
                  {/* 内容区域 */}
                  <div className="flex-shrink-0 pt-9 md:pt-10 lg:pt-12 2xl:pt-16 px-3 md:px-3.5 lg:px-4 2xl:px-6 pb-1">
                    <div className="text-center mb-2 md:mb-2.5 lg:mb-3 2xl:mb-4">
                      <h1 className="text-sm md:text-base lg:text-lg 2xl:text-2xl font-bold text-slate-900">移山科技GEO诊断报告</h1>
                      <p className="mt-1 md:mt-1.5 2xl:mt-2 text-[10px] md:text-xs 2xl:text-sm text-slate-500">基于多平台AI搜索引擎的品牌表现分析</p>
                    </div>

                    <section>
                      <div className="flex items-center mb-2 md:mb-2.5 lg:mb-3 2xl:mb-4">
                        <div className="w-0.5 2xl:w-1 h-2.5 md:h-3 2xl:h-4 bg-indigo-500 rounded-full mr-1.5 md:mr-2"></div>
                        <h2 className="font-bold text-xs md:text-sm 2xl:text-base text-slate-800">报告模块导航</h2>
                      </div>
                      <div className="grid grid-cols-1 gap-1.5 md:gap-2 2xl:gap-3">
                        {reportOutlineData.map((item, index) => (
                          <ReportOutlineCard key={index} {...item} />
                        ))}
                      </div>
                    </section>
                  </div>

                  {/* 填充空间 */}
                  <div className="flex-1"></div>

                  {/* 底部按钮区域 */}
                  <div className="flex-shrink-0 px-3 md:px-3.5 lg:px-4 2xl:px-6 pb-3 md:pb-3.5 lg:pb-4 2xl:pb-6">
                    <div className="bg-cyan-100 rounded-lg md:rounded-xl 2xl:rounded-2xl p-2 md:p-2.5 2xl:p-3 flex items-center justify-between cursor-pointer hover:bg-cyan-200 transition-colors duration-300">
                      <div className="flex items-center space-x-1.5 md:space-x-2 2xl:space-x-3 flex-1">
                        <FileText className="w-3.5 h-3.5 md:w-4 md:h-4 2xl:w-5 2xl:h-5 text-cyan-600" />
                        <span className="text-[10px] md:text-xs 2xl:text-sm text-slate-700">
                          查看完整报告内容
                        </span>
                      </div>
                      <button
                        onClick={openModal}
                        className="bg-slate-800 text-white px-2 md:px-3 2xl:px-4 py-1 md:py-1.5 2xl:py-2 rounded-md md:rounded-lg 2xl:rounded-xl text-[10px] md:text-xs font-medium hover:bg-slate-700 transition-colors duration-200"
                      >
                        点击查看
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            </div>

            {/* 手机下方的CTA按钮 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="flex justify-center"
            >
              <Button 
                variant="primary" 
                size="lg" 
                className="px-8 py-4 text-lg font-bold" 
                onClick={handleContactClick}
              >
                🎁 免费领取诊断报告
              </Button>
            </motion.div>
          </div>

          {/* 痛点卡片 - 移动端和桌面端都显示 */}
          <div className="flex flex-col gap-3 lg:gap-3 w-full max-w-sm sm:max-w-md lg:max-w-none lg:-mt-8 xl:-mt-12 lg:w-[280px] xl:w-[300px] 2xl:w-[320px]">
            {painPointCards.slice(0, 3).map((point, index) => (
              <motion.div
                key={point.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="bg-white p-3 sm:p-4 2xl:p-5 rounded-lg 2xl:rounded-xl border border-gray-200 hover:shadow-lg hover:scale-105 transition-all duration-300"
              >
                <div className="flex flex-row lg:flex-col items-center lg:text-center gap-3 lg:gap-2 2xl:gap-3">
                  {/* 图标 */}
                  <div className={`w-10 h-10 sm:w-12 sm:h-12 2xl:w-14 2xl:h-14 ${point.bgColor} rounded-full flex items-center justify-center flex-shrink-0`}>
                    <point.icon className={point.iconColor} size={20} />
                  </div>

                  <div className="flex-1 lg:flex-none">
                    {/* 标题 */}
                    <p className="text-gray-900 font-semibold text-sm sm:text-base 2xl:text-lg">
                      {point.title}
                    </p>

                    {/* 向下箭头 - 桌面端显示 */}
                    <div className="hidden lg:block text-gray-300 text-base 2xl:text-lg">↓</div>

                    {/* CTA文案 */}
                    <p className="text-gray-500 text-xs 2xl:text-sm mt-1 lg:mt-0">
                      {point.cta}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* 移动端CTA按钮 - 仅在移动端显示 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="flex justify-center mt-6 lg:hidden"
        >
          <Button
            variant="primary"
            size="lg"
            className="px-6 py-3 text-base font-bold"
            onClick={handleContactClick}
          >
            🎁 免费领取诊断报告
          </Button>
        </motion.div>
      </div>

      {/* 模态框 */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md"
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
                  title="移山科技 GEO 诊断报告完整版"
                />
                
                {/* 覆盖层：关闭按钮和 ESC 提示 */}
                <div className="absolute top-20 right-[624px] z-50 flex items-center gap-3">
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
                        72小时快速见效，已为 2000+ 企业提供专业诊断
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

