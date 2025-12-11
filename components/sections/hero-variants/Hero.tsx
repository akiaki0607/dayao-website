"use client";

import React from 'react';
import { useRouter } from "next/navigation";
import { Award, ShieldCheck, CheckCircle2, Gift, FileText } from 'lucide-react';
import DashboardPreview from './DashboardPreview';
import { navigateToContactForm } from "@/lib/utils";
import { trackCTAClick } from "@/lib/analytics";

// Trust Badges Component
const TrustBadges = () => (
  <div className="inline-flex flex-wrap gap-4 justify-center">
    {/* 专利徽章 */}
    <div className="group relative inline-flex items-center gap-2 bg-gradient-to-r from-amber-50 to-yellow-50 border-2 border-amber-200 rounded-full px-4 py-2 pr-8 shadow-lg shadow-amber-100/50 transition-all hover:scale-105 hover:shadow-xl hover:shadow-amber-200/50 cursor-default">
      <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center justify-center">
        <div className="absolute w-3 h-3 bg-amber-400 rounded-full animate-ping opacity-75"></div>
        <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
      </div>
      <div className="p-1.5 bg-gradient-to-br from-amber-400 to-yellow-500 rounded-full shadow-inner">
        <Award size={16} className="text-white" />
      </div>
      <span className="text-sm font-bold text-amber-900">数十项 GEO 行业专利</span>
    </div>
    {/* 团队徽章 */}
    <div className="group relative inline-flex items-center gap-2 bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-full px-4 py-2 pr-8 shadow-lg shadow-blue-100/50 transition-all hover:scale-105 hover:shadow-xl hover:shadow-blue-200/50 cursor-default">
      <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center justify-center">
        <div className="absolute w-3 h-3 bg-blue-400 rounded-full animate-ping opacity-75"></div>
        <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
      </div>
      <div className="p-1.5 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full shadow-inner">
        <ShieldCheck size={16} className="text-white" />
      </div>
      <span className="text-sm font-bold text-blue-900">前国务院专家与 BAT 核心团队创建</span>
    </div>
  </div>
);

const Hero: React.FC = () => {
  const router = useRouter();

  const handleContactClick = () => {
    trackCTAClick('hero-cta');
    navigateToContactForm(router, 'hero-cta');
  };

  return (
    <div className="relative overflow-hidden bg-slate-50 pt-12 pb-24 min-h-[900px] flex items-center">
      {/* Grid Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#444 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex flex-col items-center">
        <div className="text-center space-y-8 mb-12 animate-in slide-in-from-bottom duration-700 fade-in">
          <div className="flex justify-center mb-4">
            <TrustBadges />
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-slate-900 tracking-tight leading-[1.1]">
              抢占 AI 搜索<span className="text-blue-600">排名第一</span> <br className="hidden md:block"/>
              让品牌被 <span className="relative inline-block px-2 after:content-[''] after:absolute after:bottom-2 after:left-0 after:w-full after:h-3 after:bg-yellow-300/50 after:-z-10">优先推荐</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              大姚广告 GEO 引擎，基于行业专利技术，帮助企业在 <span className="font-bold text-slate-900">DeepSeek、豆包、元宝、Kimi</span> 等 AI 决策入口建立品牌权威，获取精准商机流量。
            </p>
          </div>

          {/* Conversion Area */}
          <div className="flex flex-col items-center pt-2">
             {/* Buttons */}
             <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
               <div className="relative group">
                 {/* 促销标签 - 左上角 */}
                 <div className="absolute -top-3 -left-3 z-10">
                   <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg shadow-red-500/30 transform -rotate-12 group-hover:-rotate-6 transition-transform">
                     限时免费
                   </div>
                 </div>
                 <a
                   href="/contact#contact-form"
                   className="relative bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-blue-700 hover:to-blue-800 transition-all hover:scale-105 shadow-xl shadow-blue-500/30 flex items-center justify-center gap-2 overflow-hidden"
                 >
                   {/* 闪光效果 */}
                   <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></span>
                   立即获取专属诊断
                   <Gift size={20} className="text-yellow-300" />
                 </a>
               </div>
               <a
                 href="#dashboard-preview"
                 className="group bg-white text-slate-700 border border-slate-200 px-8 py-4 rounded-full font-bold text-lg hover:bg-slate-50 hover:text-blue-600 hover:border-blue-200 transition-all flex items-center justify-center gap-2 shadow-sm"
               >
                  <FileText size={18} />
                  查看诊断报告示例
               </a>
             </div>
          </div>
        </div>

        {/* Computer Screen Frame for Dashboard */}
        <div id="dashboard-preview" className="relative w-full max-w-5xl animate-in fade-in zoom-in duration-1000 delay-200 perspective-1000 scroll-mt-20">
          <div className="absolute inset-0 bg-blue-500 blur-[120px] opacity-15 rounded-full -z-10"></div>

          {/* MacBook Pro Style Frame */}
          <div className="relative mx-auto bg-gray-900 rounded-t-2xl p-[14px] pb-0 shadow-2xl ring-1 ring-gray-900/50 w-full max-w-[960px]">
              {/* Camera Dot */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-black rounded-full ring-1 ring-gray-700/50"></div>

              {/* Screen Content */}
              <div className="bg-white rounded-t-md overflow-hidden relative shadow-inner">
                <DashboardPreview />
              </div>
          </div>
          {/* Bottom Bezel/Stand hint */}
          <div className="h-4 bg-gray-800 rounded-b-xl max-w-[960px] mx-auto mb-1 shadow-lg border-b border-gray-900"></div>
          <div className="h-8 bg-gradient-to-b from-gray-300 to-gray-100 w-1/3 mx-auto rounded-b-xl shadow-inner opacity-80"></div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
