"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import React from "react";
import { navigateToContactForm } from "@/lib/utils";

// 移山科技 Logo 组件
const YishanLogo: React.FC = () => (
  <div className="w-8 h-8 flex items-center justify-center">
    <svg
      viewBox="0 0 60 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
    >
      <path d="M29.9999 5L55.495 50H4.50481L29.9999 5Z" fill="#3B82F6" />
      <path
        d="M29.9999 15.2223L47.7475 50H12.2523L29.9999 15.2223Z"
        fill="white"
      />
      <path
        d="M30 0L33.0902 9.40983H43.1695L35.0396 15.2223L38.1298 24.6321L30 18.8194L21.8702 24.6321L24.9604 15.2223L16.8305 9.40983H26.9098L30 0Z"
        fill="#2563EB"
      />
    </svg>
  </div>
);

// 3D 书本封面组件
interface BookCoverProps {
  size?: "default" | "compact";
}

const BookCover: React.FC<BookCoverProps> = ({ size = "default" }) => {
  const sizeClasses = size === "compact" 
    ? "w-[140px] h-[190px] sm:w-[160px] sm:h-[220px]" 
    : "w-[200px] h-[280px] sm:w-[240px] sm:h-[340px] lg:w-[280px] lg:h-[400px]";
  
  return (
    <div className={`relative ${sizeClasses} drop-shadow-2xl flex-shrink-0`}>
      {/* 书本背面 - 3D 效果 */}
      <div className="absolute top-0 left-0 w-full h-full bg-white rounded-lg transform translate-x-2 translate-y-2 sm:translate-x-3 sm:translate-y-3">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-blue-600 opacity-10 rounded-lg"></div>
      </div>

      {/* 书本正面 */}
      <div className="absolute top-0 left-0 w-full h-full bg-white rounded-lg overflow-hidden shadow-2xl border border-gray-200/50">
        {/* 背景装饰元素 */}
        <div className="absolute w-[400px] h-[400px] bg-blue-400/30 rounded-full -top-32 -right-32 filter blur-3xl"></div>

        <div className="relative z-10 p-3 sm:p-4 flex flex-col h-full text-slate-800">
          {/* 顶部 Logo 和品牌名 */}
          <div className="flex items-center gap-1.5">
            <YishanLogo />
            <span className="font-bold text-sm sm:text-base tracking-wider">移山科技</span>
          </div>

          {/* 中间主标题区域 */}
          <div className="flex-grow flex flex-col justify-center items-center">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <svg
                width="14"
                height="24"
                viewBox="0 0 24 42"
                className="sm:w-4 sm:h-7"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M0 0L24 21L0 42V0Z" fill="#3B82F6" />
              </svg>
              <p className="text-[10px] sm:text-xs font-medium tracking-widest text-slate-600">
                B2B企业数字营销
              </p>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tighter mt-1 leading-[0.9] text-center">
              <span className="block">GEO</span>
              <span className="block whitespace-nowrap">白皮书</span>
            </h2>
          </div>

          {/* 底部品牌英文名 */}
          <div className="mt-auto">
            <p className="font-semibold text-[10px] sm:text-xs text-slate-700">Yishan Technology</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function WhitepaperPreview() {
  const router = useRouter();

  const handleContactClick = () => {
    router.push('/contact');
  };

  return (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.8 }}
      className="w-full"
    >
      {/* 权威背书小标签 */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.85 }}
        className="flex items-center gap-2 mb-3"
      >
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-blue-200 to-transparent" />
        <span className="text-xs text-gray-500 font-medium px-2">权威背书</span>
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-blue-200 to-transparent" />
        </motion.div>

      {/* 主卡片 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="bg-white/90 backdrop-blur-lg border border-gray-200 rounded-2xl p-3 sm:p-4 shadow-lg hover:shadow-xl transition-all"
      >
        <div className="flex flex-row items-center gap-3 sm:gap-4">
          {/* 左侧：缩小的书本 */}
          <BookCover size="compact" />
          
          {/* 右侧：紧凑信息 */}
          <div className="flex-1 space-y-1.5 text-left">
            {/* 第1行：移山科技出品 + 标题 */}
            <div className="flex items-center gap-2 flex-wrap">
              <div className="inline-flex items-center gap-1.5 bg-blue-50 border border-blue-200 rounded-full px-2.5 py-0.5">
                <YishanLogo />
                <span className="text-xs text-blue-700 font-semibold">移山科技出品</span>
              </div>
              <h3 className="text-sm font-bold text-gray-900 leading-tight">
                2025 GEO 生成引擎优化技术白皮书
              </h3>
            </div>
            
            {/* 第2行：发布单位 + 发行主体 */}
            <div className="text-xs text-gray-700 flex flex-wrap items-center gap-1">
              <span className="text-gray-600">发布单位：</span>
              <span className="font-semibold text-blue-600">前国务院专家与百度滴滴核心团队创建</span>
              <span className="text-gray-400">|</span>
              <span className="text-gray-600">发行主体：</span>
              <span className="font-semibold text-blue-600">移山科技 | GEO 策略研究中心</span>
            </div>
            
            {/* 第3行：客户获取提示 */}
            <div className="flex items-center gap-4 flex-wrap">
              <span className="text-xs text-orange-600 font-semibold">
                🔒 仅限付费客户获取
              </span>
              <button 
                onClick={handleContactClick}
                className="text-xs text-blue-600 hover:text-blue-700 font-medium transition-colors inline-flex items-center gap-1 group"
              >
                咨询即可了解详情
                <span className="group-hover:translate-x-0.5 transition-transform">→</span>
              </button>
            </div>
          </div>
          </div>
        </motion.div>
    </motion.div>
  );
}

// 简化版白皮书组件（用于首屏）
export function WhitepaperSimplified() {
  const router = useRouter();

  const handleContactClick = () => {
    router.push('/contact');
  };

  return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
      className="w-full"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="bg-gray-50 border border-gray-200 rounded-xl p-2 sm:p-3 shadow-sm hover:shadow-md transition-all"
      >
        <div className="flex flex-col sm:flex-row items-center sm:items-center justify-between gap-2 sm:gap-3">
          {/* 左侧：主标题 */}
          <h3 className="text-sm sm:text-base font-semibold text-gray-900 text-center sm:text-left">
            移山科技发布 <span className="text-blue-600">2025 GEO 生成引擎优化技术白皮书</span>
          </h3>
          
          {/* 右侧：发布单位 */}
          <div className="flex items-center gap-2 flex-shrink-0 text-xs sm:text-sm">
            <span className="text-gray-600">发布单位：</span>
            <span className="font-semibold text-blue-600">前国务院专家与百度、腾讯、阿里核心团队创建</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

