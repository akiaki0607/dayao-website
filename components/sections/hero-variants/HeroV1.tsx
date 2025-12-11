"use client";

import React from 'react';
import { useRouter } from "next/navigation";
import { Award, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';
import DashboardPreview from './DashboardPreview';
import { navigateToContactForm } from "@/lib/utils";
import { trackCTAClick } from "@/lib/analytics";

// Trust Badges Component - Simplified for V1
const TrustBadges = () => (
    <div className="inline-flex flex-wrap gap-6 justify-center items-center mb-8">
        <div className="flex items-center gap-2 text-slate-600">
            <Award size={18} className="text-[#0052D9]" />
            <span className="text-sm font-medium">数十项 GEO 行业专利</span>
        </div>
        <div className="w-px h-4 bg-slate-300 hidden sm:block"></div>
        <div className="flex items-center gap-2 text-slate-600">
            <ShieldCheck size={18} className="text-[#0052D9]" />
            <span className="text-sm font-medium">前国务院专家与 BAT 核心团队</span>
        </div>
    </div>
);

const HeroV1: React.FC = () => {
    const router = useRouter();

    const handleContactClick = () => {
        trackCTAClick('hero-cta');
        navigateToContactForm(router, 'hero-cta');
    };

    return (
        <div className="relative overflow-hidden bg-gradient-to-b from-[#F8FAFF] to-white pt-20 pb-24 min-h-[800px] flex items-center">
            {/* Background Decoration - Subtle */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-blue-100/40 rounded-full blur-[100px]"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-50/60 rounded-full blur-[80px]"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex flex-col items-center">

                {/* Content Container */}
                <div className="text-center max-w-4xl mx-auto mb-16 animate-in slide-in-from-bottom duration-700 fade-in">

                    <TrustBadges />

                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#0d0d0d] tracking-tight leading-[1.15] mb-6">
                        AI 搜索时代的<br className="hidden sm:block" />
                        <span className="text-[#0052D9]">首选品牌答案</span>
                    </h1>

                    <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed mb-10">
                        大姚广告 GEO 引擎，帮助企业在 DeepSeek、豆包、Kimi 等 AI 决策入口建立品牌权威，精准捕获高意向商机。
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <button
                            onClick={handleContactClick}
                            className="group relative bg-[#0052D9] text-white px-10 py-4 rounded-md font-semibold text-lg hover:bg-[#0041A8] transition-all shadow-lg shadow-blue-900/20 hover:shadow-blue-900/30 hover:-translate-y-0.5"
                        >
                            免费获取 GEO 诊断报告
                            <ArrowRight className="inline-block ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>

                        <a
                            href="#how-it-works"
                            className="text-slate-600 px-8 py-4 rounded-md font-medium text-lg hover:text-[#0052D9] hover:bg-blue-50/50 transition-all"
                        >
                            了解运作原理
                        </a>
                    </div>

                    {/* Feature Highlights - Small Icons */}
                    <div className="flex justify-center gap-8 mt-10 text-sm text-slate-500">
                        <div className="flex items-center gap-2">
                            <CheckCircle2 size={16} className="text-[#00A870]" />
                            <span>3天快速见效</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <CheckCircle2 size={16} className="text-[#00A870]" />
                            <span>按效果付费</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <CheckCircle2 size={16} className="text-[#00A870]" />
                            <span>数据透明可查</span>
                        </div>
                    </div>

                </div>

                {/* Computer Screen / Diagnostic Report Visual */}
                <div className="relative w-full max-w-5xl mx-auto animate-in fade-in zoom-in duration-1000 delay-200">
                    {/* Glow Effect */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-100/50 blur-[100px] -z-10 rounded-full"></div>

                    {/* Browser Window Frame */}
                    <div className="bg-white rounded-xl shadow-2xl border border-slate-200/60 overflow-hidden ring-1 ring-slate-900/5">
                        {/* Browser Header */}
                        <div className="bg-slate-50 border-b border-slate-200 px-4 py-3 flex items-center gap-2">
                            <div className="flex gap-1.5">
                                <div className="w-3 h-3 rounded-full bg-red-400/80"></div>
                                <div className="w-3 h-3 rounded-full bg-amber-400/80"></div>
                                <div className="w-3 h-3 rounded-full bg-green-400/80"></div>
                            </div>
                            <div className="ml-4 bg-white border border-slate-200 rounded-md px-3 py-1 text-xs text-slate-400 flex-1 max-w-md text-center font-mono">
                                ai.geokeji.com/report/analysis
                            </div>
                        </div>

                        {/* Content Area - Dashboard Preview */}
                        <div className="relative bg-white min-h-[400px] md:min-h-[500px]">
                            <DashboardPreview />

                            {/* Overlay Badge (Optional) */}
                            <div className="absolute bottom-8 right-8 bg-white/90 backdrop-blur-sm border border-slate-200 p-4 rounded-lg shadow-lg max-w-xs hidden md:block">
                                <div className="flex items-start gap-3">
                                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                                        <span className="text-green-600 font-bold text-lg">↑</span>
                                    </div>
                                    <div>
                                        <div className="text-sm font-medium text-slate-900">品牌曝光率激增</div>
                                        <div className="text-xs text-slate-500 mt-1">通过 GEO 优化，某客户在 DeepSeek 的品牌提及率提升了 350%</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Reflection/Shadow */}
                    <div className="absolute -bottom-10 left-4 right-4 h-10 bg-black/5 blur-xl rounded-[100%]"></div>
                </div>

            </div>
        </div>
    );
};

export default HeroV1;
