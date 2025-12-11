"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef, useCallback } from "react";
import { X } from "lucide-react";
import { Search, TrendingUp, Target, BarChart, Database } from "lucide-react";
// import { navigateToContactForm } from "@/lib/utils";  // 暂时注释，表单功能恢复时需要
import { WifiIcon, BatteryIcon } from "./PhoneIcons";
import { trackEvent } from "@/lib/analytics";

const REPORT_URL = "/demo/fenxi-report-demo.html";

// 痛点数据 - 与目标图片一致
const painPoints = [
  {
    id: 1,
    number: "模块1",
    title: "分析说明",
    description: "数据概况与指标定义",
    icon: BarChart,
    bgColor: "bg-blue-100",
    iconColor: "text-blue-600"
  },
  {
    id: 2,
    number: "模块2",
    title: "数据总览",
    description: "核心指标与平台表现",
    icon: Database,
    bgColor: "bg-green-100",
    iconColor: "text-green-600"
  },
  {
    id: 3,
    number: "模块3",
    title: "竞品分析",
    description: "竞争对手拆分对比",
    icon: Search,
    bgColor: "bg-orange-100",
    iconColor: "text-orange-600",
    details: {
      yourBrand: { label: "您的品牌", value: 75, color: "bg-blue-500" },
      competitor1: { label: "竞品A", value: 60, color: "bg-gray-400" },
      competitor2: { label: "竞品B", value: 45, color: "bg-gray-300" }
    }
  },
  {
    id: 4,
    number: "模块4",
    title: "平台分析",
    description: "AI平台表现详情",
    icon: TrendingUp,
    bgColor: "bg-purple-100",
    iconColor: "text-purple-600"
  },
  {
    id: 5,
    number: "模块5",
    title: "信源分析",
    description: "信源平台分布分析",
    icon: Target,
    bgColor: "bg-red-100",
    iconColor: "text-red-600"
  }
];

export default function PhoneMockupWithSideCards() {
  // const router = useRouter();  // 表单功能暂时注释，以后可能恢复
  const pathname = usePathname();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isIframeReady, setIsIframeReady] = useState(false);
  // const [expandedModule, setExpandedModule] = useState<number | null>(3); // 已注释：默认展开模块3的toggle功能已移除
  const initialPathname = useRef(pathname);
  const preloadIframeRef = useRef<HTMLIFrameElement | null>(null);

  // const handleContactClick = () => {  // 表单功能暂时注释，以后可能恢复
  //   navigateToContactForm(router, 'hero-phone-side-cards');
  // };

  // 预加载报告 iframe - 组件挂载后延迟加载
  useEffect(() => {
    // 延迟 1 秒后开始预加载，避免影响首屏渲染
    const timer = setTimeout(() => {
      // 添加 prefetch link
      const link = document.createElement('link');
      link.rel = 'prefetch';
      link.href = REPORT_URL;
      document.head.appendChild(link);

      // 创建隐藏的 iframe 进行预渲染
      const iframe = document.createElement('iframe');
      iframe.src = REPORT_URL;
      iframe.style.cssText = 'position:fixed;top:-9999px;left:-9999px;width:1px;height:1px;opacity:0;pointer-events:none;';
      iframe.setAttribute('aria-hidden', 'true');
      iframe.onload = () => setIsIframeReady(true);
      document.body.appendChild(iframe);
      preloadIframeRef.current = iframe;
    }, 1000);

    return () => {
      clearTimeout(timer);
      // 清理预加载的 iframe
      if (preloadIframeRef.current) {
        preloadIframeRef.current.remove();
      }
    };
  }, []);

  // Modal相关功能 - 显示报告示例
  const openModal = useCallback(() => {
    setIsModalOpen(true);
    // 追踪报告样例打开事件
    trackEvent("Report Preview", "open", "hero-phone-mockup");
  }, []);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
    // 追踪报告样例关闭事件
    trackEvent("Report Preview", "close", "hero-phone-mockup");
  }, []);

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
      <div className="relative flex items-center justify-center xl:justify-start gap-8">
        {/* 左侧内容 - 仅显示手机框架，无气泡 */}
        <div className="hidden xl:flex flex-col gap-8 relative justify-start pt-16">
        </div>

        {/* 中间手机框架 - 移动端居中，桌面端左偏移 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 xl:ml-8"
        >
          {/* 手机外壳 */}
          <div className="w-[300px] h-[650px] bg-gray-900 rounded-[3rem] p-1.5 shadow-2xl">
            <div className="w-full h-full bg-white rounded-[2.7rem] overflow-hidden relative">
              {/* 状态栏 */}
              <div className="absolute top-0 left-0 right-0 px-6 py-3 text-xs font-semibold text-black z-20 bg-white">
                <div className="flex justify-between items-center">
                  <span>9:41</span>
                  <div className="absolute left-1/2 -translate-x-1/2 w-24 h-6 bg-black rounded-full" />
                  <div className="flex items-center gap-1">
                    <WifiIcon className="w-3.5 h-3.5" />
                    <BatteryIcon className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* 手机内容 - 点击整个区域打开报告 */}
              <div className="pt-12 px-4 pb-4 h-full overflow-y-auto cursor-pointer" onClick={openModal}>
                <div className="text-center mb-4">
                  <h2 className="text-lg font-bold text-gray-900">大姚广告 GEO 诊断报告</h2>
                </div>

                {/* 在AI搜索中有曝光吗？卡片 */}
                <div className="bg-gray-50 rounded-lg p-4">
                  {/* 模块列表 */}
                  <div className="space-y-2 overflow-y-auto flex-1">
                    {painPoints.map((point, index) => (
                      <div key={point.id}>
                        <div
                          className="bg-white rounded-lg p-3 hover:shadow-sm transition-all"
                          // onClick={() => setExpandedModule(expandedModule === point.id ? null : point.id)}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 ${point.bgColor} rounded-full flex items-center justify-center`}>
                              <span className="text-xs font-bold">{index + 1}</span>
                            </div>
                            <div className="flex-1">
                              <p className="text-xs font-medium text-gray-900">{point.number}: {point.title}</p>
                              <p className="text-xs text-gray-500">{point.description}</p>
                            </div>
                          </div>
                        </div>

                        {/* 模块3展开内容 - 竞品分析 - 默认展开，无toggle交互 */}
                        {point.id === 3 && point.details && (
                          <div className="bg-orange-50 rounded-lg p-3 mt-2 border border-orange-200">
                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <span className="text-xs text-gray-600">{point.details.yourBrand.label}</span>
                                <span className="text-xs font-bold text-blue-600">{point.details.yourBrand.value}</span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-1.5">
                                <div className={`${point.details.yourBrand.color} h-1.5 rounded-full`} style={{ width: `${point.details.yourBrand.value}%` }}></div>
                              </div>

                              <div className="flex items-center justify-between">
                                <span className="text-xs text-gray-600">{point.details.competitor1.label}</span>
                                <span className="text-xs font-bold text-gray-500">{point.details.competitor1.value}</span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-1.5">
                                <div className={`${point.details.competitor1.color} h-1.5 rounded-full`} style={{ width: `${point.details.competitor1.value}%` }}></div>
                              </div>

                              <div className="flex items-center justify-between">
                                <span className="text-xs text-gray-600">{point.details.competitor2.label}</span>
                                <span className="text-xs font-bold text-gray-500">{point.details.competitor2.value}</span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-1.5">
                                <div className={`${point.details.competitor2.color} h-1.5 rounded-full`} style={{ width: `${point.details.competitor2.value}%` }}></div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* 底部按钮 - 打开报告示例 - 带呼吸灯效果 */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    openModal();
                  }}
                  className="w-full bg-blue-600 hover:bg-blue-700 rounded-lg p-3 text-center transition-all animate-btn-breathe"
                >
                  <p className="text-white text-sm font-medium">预约免费获取完整报告</p>
                </button>
              </div>
            </div>
          </div>

          {/* 装饰性光效 */}
          <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-[4rem] blur-2xl opacity-50 -z-10" />
        </motion.div>

        {/* 右侧气泡卡片 - 桌面端显示 */}
        <div className="hidden xl:flex flex-col gap-8 relative justify-start -mt-20">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="w-48"
          >
            <div className="bg-gradient-to-r from-white/90 to-blue-400/20 backdrop-blur-sm p-4 rounded-2xl shadow-lg hover:shadow-xl transition-all relative">
              {/* 气泡尖角 */}
              <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-white/90 rotate-45 rounded-sm"></div>
              {/* 气泡内容 - 只显示文字 */}
              <p className="text-sm font-medium text-gray-700 text-center">
                如何提升 AI 搜索排名？
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="w-48"
          >
            <div className="bg-gradient-to-r from-white/90 to-blue-400/20 backdrop-blur-sm p-4 rounded-2xl shadow-lg hover:shadow-xl transition-all relative">
              {/* 气泡尖角 */}
              <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-white/90 rotate-45 rounded-sm"></div>
              {/* 气泡内容 - 只显示文字 */}
              <p className="text-sm font-medium text-gray-700 text-center">
                我在 AI 搜索中有曝光吗？
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="w-48"
          >
            <div className="bg-gradient-to-r from-white/90 to-blue-400/20 backdrop-blur-sm p-4 rounded-2xl shadow-lg hover:shadow-xl transition-all relative">
              {/* 气泡尖角 */}
              <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-white/90 rotate-45 rounded-sm"></div>
              {/* 气泡内容 - 只显示文字 */}
              <p className="text-sm font-medium text-gray-700 text-center">
                竞争对手表现怎么样？
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* 模态框 - 显示完整报告 */}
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
              {/* 加载指示器 - 当 iframe 未预加载完成时显示 */}
              {!isIframeReady && (
                <div className="absolute inset-0 flex items-center justify-center bg-white z-10">
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-8 h-8 border-3 border-blue-500 border-t-transparent rounded-full animate-spin" />
                    <p className="text-gray-500 text-sm">加载中...</p>
                  </div>
                </div>
              )}
              <iframe
                src={REPORT_URL}
                className="w-full h-full border-0"
                title="大姚广告 GEO 诊断报告完整版"
              />

              {/* 关闭按钮 - 在 iframe 导航栏右侧，与"策略建议"同行居中 */}
              <div className="absolute top-[82px] right-8 z-50 -translate-y-1/2">
                <button
                  onClick={closeModal}
                  className="bg-white hover:bg-gray-100 text-gray-900 rounded-full p-2 shadow-lg transition-all hover:scale-110 border border-gray-200"
                  aria-label="关闭报告"
                >
                  <X size={20} strokeWidth={2.5} />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </>
  );
}