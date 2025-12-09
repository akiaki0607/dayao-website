"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  ScatterChart, Scatter, Cell, Legend
} from 'recharts';
import {
  ArrowUpRight, LayoutDashboard, Lightbulb, Activity,
  Target, ShieldAlert, TrendingUp,
  ChevronRight, ChevronDown,
  Zap, FileText, Layers, Microscope, LayoutList, Lock, Search, X, ExternalLink
} from 'lucide-react';
import { trackEvent } from "@/lib/analytics";

const REPORT_URL = "/demo/fenxi-report-demo.html";

// --- DATA CONFIGURATION ---

// 1. Navigation Modules
const MODULES = [
  { id: 'm1', label: '1. 数据总览', icon: LayoutDashboard, desc: '核心指标表现', locked: false },
  { id: 'm2', label: '2. 竞品分析', icon: Target, desc: '市场竞争格局', locked: false },
  { id: 'm3', label: '3. 平台分析', icon: Layers, desc: '分渠道表现详情', locked: false },
  // Gated Modules
  { id: 'm4', label: '4. 趋势分析', icon: TrendingUp, desc: '指标历史走势', locked: true },
  { id: 'm5', label: '5. 关键词覆盖', icon: Search, desc: '行业词排名分布', locked: true },
  { id: 'm6', label: '6. 信源质量', icon: Microscope, desc: '权威信源审计', locked: true },
  { id: 'm7', label: '7. 风险监测', icon: ShieldAlert, desc: '负面与降权预警', locked: true },
  { id: 'm8', label: '8. 增长机会', icon: Zap, desc: '高潜力场景挖掘', locked: true },
  { id: 'm9', label: '9. 优化建议', icon: Lightbulb, desc: '策略与行动指南', locked: true },
];

// 2. Core Metrics
const coreMetrics = [
  { id: 'vis', label: '品牌可见度', value: '61.97%', sub: '远超竞品A (45.91%)', color: 'text-blue-600', trend: '+12%', highlight: true, desc: 'AI搜索结果出现频率' },
  { id: 'top3', label: 'Top3 占比', value: '47.83%', sub: '行业排名 No.1', color: 'text-blue-600', trend: '+5%', highlight: true, desc: '前三名出现次数占比' },
  { id: 'top1', label: 'Top1 占比', value: '28.89%', sub: '首位推荐', color: 'text-indigo-600', trend: '+3%', desc: '排名第一出现次数占比' },
  { id: 'top5', label: '信源平台占比', value: '54.38%', sub: '整体覆盖', color: 'text-blue-600', trend: '+8%', desc: '前五名出现次数占比' },
];

// 3. Competitor Data
const competitorTableData = [
  { name: '移山科技', type: '目标品牌', vis: '61.97%', top3: '47.83%', top1: '28.89%', score: 92 },
  { name: '竞品A', type: '核心竞品', vis: '45.91%', top3: '23.43%', top1: '7.37%', score: 78 },
  { name: '竞品B', type: '核心竞品', vis: '32.72%', top3: '15.03%', top1: '2.87%', score: 65 },
  { name: '竞品C', type: '核心竞品', vis: '30.73%', top3: '13.19%', top1: '2.50%', score: 60 },
  { name: '竞品D', type: '核心竞品', vis: '28.81%', top3: '12.38%', top1: '1.47%', score: 55 },
];

const competitorRadarData = [
  { subject: '可见度', A: 95, B: 70, fullMark: 100 },
  { subject: 'Top3率', A: 90, B: 50, fullMark: 100 },
  { subject: 'Top1率', A: 98, B: 40, fullMark: 100 },
  { subject: '信源度', A: 85, B: 80, fullMark: 100 },
  { subject: '正向率', A: 88, B: 85, fullMark: 100 },
];

// 4. Platform Data (Chart Format)
const platformChartData = [
  { name: 'DeepSeek', 可见度: 75.07, Top1占比: 34.41, Top3占比: 60.53 },
  { name: 'Kimi', 可见度: 65.59, Top1占比: 32.65, Top3占比: 52.06 },
  { name: '元宝', 可见度: 55.88, Top1占比: 29.12, Top3占比: 45.29 },
  { name: '豆包', 可见度: 51.47, Top1占比: 24.12, Top3占比: 43.53 },
];

const DashboardPreview: React.FC = () => {
  const pathname = usePathname();
  const [activeModule, setActiveModule] = useState(MODULES[0]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isIframeReady, setIsIframeReady] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const initialPathname = useRef(pathname);
  const preloadIframeRef = useRef<HTMLIFrameElement | null>(null);

  // 确保组件已在客户端挂载，避免 Recharts SSR 警告
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // 预加载报告 iframe
  useEffect(() => {
    const timer = setTimeout(() => {
      const link = document.createElement('link');
      link.rel = 'prefetch';
      link.href = REPORT_URL;
      document.head.appendChild(link);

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
      if (preloadIframeRef.current) {
        preloadIframeRef.current.remove();
      }
    };
  }, []);

  const openModal = useCallback(() => {
    setIsModalOpen(true);
    trackEvent("Report Preview", "open", "dashboard-preview");
  }, []);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
    trackEvent("Report Preview", "close", "dashboard-preview");
  }, []);

  // 监听路由变化关闭模态框
  useEffect(() => {
    if (pathname !== initialPathname.current && isModalOpen) {
      closeModal();
    }
    initialPathname.current = pathname;
  }, [pathname, isModalOpen, closeModal]);

  // 监听全局关闭模态框事件
  useEffect(() => {
    const handleCloseAllModals = () => {
      if (isModalOpen) {
        closeModal();
      }
    };
    window.addEventListener('closeAllModals', handleCloseAllModals);
    return () => window.removeEventListener('closeAllModals', handleCloseAllModals);
  }, [isModalOpen, closeModal]);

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
  }, [isModalOpen, closeModal]);

  return (
    <div className="relative w-full h-[650px] flex bg-slate-50 font-sans text-slate-900 overflow-hidden text-sm">

      {/* --- LEFT SIDEBAR (Navigation) --- */}
      <div className="w-64 bg-white border-r border-slate-200 flex flex-col z-20 shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
        <div className="p-5 border-b border-slate-100 bg-slate-50/50">
           <div className="flex items-center gap-2 text-slate-800 font-extrabold text-base">
             <div className="w-6 h-6 bg-slate-800 rounded flex items-center justify-center text-white text-xs">G</div>
             GEO诊断系统
           </div>
        </div>

        <div className="flex-1 overflow-y-auto py-4 custom-scrollbar">
          <div className="px-4 mb-4">
             <div className="flex items-center gap-2 text-blue-700 font-bold bg-blue-50 px-3 py-2.5 rounded-lg border border-blue-100 shadow-sm">
                <FileText size={16} className="shrink-0" />
                <span className="truncate text-xs">移山科技GEO诊断报告</span>
             </div>
          </div>

          <div className="px-5 mb-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider pl-2">报告目录</div>
          <div className="space-y-1 px-3">
            {MODULES.map((m) => (
              <button
                key={m.id}
                onClick={() => setActiveModule(m)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-left rounded-lg transition-all duration-200 group ${
                  activeModule.id === m.id
                    ? 'bg-slate-100 text-blue-700 font-bold border border-slate-200'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-transparent'
                }`}
              >
                <div className={`transition-colors ${activeModule.id === m.id ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-600'}`}>
                   {m.locked ? <Lock size={14} className="text-slate-300" /> : <m.icon size={16} />}
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-medium">{m.label.split('. ')[1]}</span>
                </div>
                {activeModule.id === m.id && <ChevronRight size={14} className="ml-auto text-slate-400" />}
              </button>
            ))}
          </div>
        </div>

        {/* User Profile */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/30">
           <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center text-slate-700 font-bold text-xs">YS</div>
              <div>
                <div className="text-xs font-bold text-slate-800">移山科技</div>
                <div className="text-[10px] text-slate-500 flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-green-500"></div> 企业版会员</div>
              </div>
           </div>
        </div>
      </div>

      {/* --- RIGHT CONTENT AREA --- */}
      <div className="flex-1 flex flex-col relative bg-slate-50/50">

        {/* Header */}
        <div className="h-14 bg-white border-b border-slate-200 px-6 flex items-center justify-between shadow-sm z-10">
           <div className="flex items-center gap-2 text-xs text-slate-500">
              <LayoutList size={14} />
              <span className="font-medium text-slate-900">当前章节：{activeModule.label}</span>
              {activeModule.locked && <span className="text-[10px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded">未解锁</span>}
           </div>
           <div className="flex items-center gap-3">
              <div className="text-[10px] px-2 py-1 bg-slate-100 text-slate-600 rounded border border-slate-200 font-medium flex items-center gap-1">
                 <Activity size={12} /> 数据更新于 2025.09.17
              </div>
           </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto p-6 pb-24 scroll-smooth">
          <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">

            {/* Title Section */}
            <div>
               <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                 {activeModule.label.split('. ')[1]}
                 {activeModule.locked && <Lock size={16} className="text-slate-400" />}
               </h2>
               <p className="text-xs text-slate-500 mt-1">{activeModule.desc}</p>
            </div>

            {/* --- LOCKED CONTENT GATE --- */}
            {activeModule.locked ? (
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-12 text-center flex flex-col items-center justify-center h-[400px] relative overflow-hidden">
                 <div className="absolute inset-0 bg-slate-50/50 pattern-grid-lg opacity-20"></div>
                 <div className="relative z-10">
                   <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-400">
                      <Lock size={32} />
                   </div>
                   <h3 className="text-lg font-bold text-slate-900 mb-2">解锁{activeModule.label.split('. ')[1]}详情</h3>
                   <p className="text-sm text-slate-500 max-w-sm mx-auto mb-8 leading-relaxed">
                     该模块包含您的品牌专有分析数据。为了保护隐私，请生成完整报告以查看详细的{activeModule.desc}。
                   </p>

                   {/* 提示文字 */}
                   <p className="text-blue-600 text-sm font-medium">
                     点击下方按钮获取完整报告
                   </p>
                 </div>

                 {/* 底部两个按钮区域 - 左侧查看报告示例，右侧跳跃箭头 */}
                 <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                   {/* 左侧：查看详细报告示例按钮 */}
                   <button
                     onClick={openModal}
                     className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-medium px-4 py-2 rounded-lg shadow-sm transition-all hover:shadow flex items-center gap-1.5"
                   >
                     <ExternalLink size={14} />
                     查看详细报告示例
                   </button>

                   {/* 右侧：跳跃箭头，与免费生成按钮对齐 */}
                   <div className="animate-bounce mr-6">
                     <ChevronDown size={28} className="text-blue-500" />
                   </div>
                 </div>
              </div>
            ) : (
              /* --- VISIBLE MODULE CONTENT --- */
              <>
                {/* Module 1: Data Overview */}
                {activeModule.id === 'm1' && (
                  <>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {coreMetrics.map((m) => (
                        <div key={m.id} className={`bg-white p-4 rounded-xl border shadow-sm transition-all hover:-translate-y-1 ${m.highlight ? 'border-blue-200 ring-2 ring-blue-50' : 'border-slate-100'}`}>
                          <div className="flex justify-between items-start mb-2">
                            <span className="text-xs text-slate-500 font-medium">{m.label}</span>
                            <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${m.trend.startsWith('+') ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>{m.trend}</span>
                          </div>
                          <div className={`text-2xl font-bold ${m.color} tracking-tight`}>{m.value}</div>
                          <div className="text-[10px] text-slate-400 mt-1">{m.sub}</div>
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex flex-col">
                          <div className="text-xs font-bold text-slate-700 mb-2">6大核心指标雷达图</div>
                          <div className="h-[200px]">
                            {isMounted && (
                              <ResponsiveContainer width="100%" height={200}>
                                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={competitorRadarData}>
                                  <PolarGrid stroke="#e2e8f0" />
                                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: '#64748b' }} />
                                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                                  <Radar name="移山科技" dataKey="A" stroke="#3b82f6" strokeWidth={2} fill="#3b82f6" fillOpacity={0.2} />
                                  <Radar name="竞品均值" dataKey="B" stroke="#94a3b8" strokeWidth={1} fill="#94a3b8" fillOpacity={0.1} />
                                  <Legend wrapperStyle={{fontSize:'10px'}} />
                                </RadarChart>
                              </ResponsiveContainer>
                            )}
                          </div>
                      </div>
                      <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex flex-col">
                          <div className="text-xs font-bold text-slate-700 mb-2">可见度 vs Top3率 分布</div>
                          <div className="h-[200px]">
                            {isMounted && (
                              <ResponsiveContainer width="100%" height={200}>
                                <ScatterChart margin={{top: 10, right: 10, bottom: 0, left: -10}}>
                                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                  <XAxis type="number" dataKey="可见度" name="可见度" unit="%" tick={{fontSize:10}} domain={[0, 80]} />
                                  <YAxis type="number" dataKey="Top3占比" name="Top3" unit="%" tick={{fontSize:10}} />
                                  <Tooltip cursor={{strokeDasharray: '3 3'}} contentStyle={{fontSize:'12px'}} />
                                  <Scatter name="Brands" data={platformChartData} fill="#3b82f6">
                                    {platformChartData.map((_, index) => (
                                      <Cell key={`cell-${index}`} fill={['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b'][index % 4]} />
                                    ))}
                                  </Scatter>
                                </ScatterChart>
                              </ResponsiveContainer>
                            )}
                          </div>
                      </div>
                    </div>
                  </>
                )}

                {/* Module 2: Competitor Analysis */}
                {activeModule.id === 'm2' && (
                  <div className="space-y-4">
                      <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm">
                        <h3 className="text-sm font-bold text-slate-800 mb-4">目标品牌与竞品核心指标对比</h3>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                              <thead>
                                  <tr className="border-b border-slate-100 text-xs text-slate-500 bg-slate-50/50">
                                    <th className="p-3 font-medium">品牌名称</th>
                                    <th className="p-3 font-medium">类型</th>
                                    <th className="p-3 font-medium">可见度</th>
                                    <th className="p-3 font-medium">Top3占比</th>
                                    <th className="p-3 font-medium">Top1占比</th>
                                    <th className="p-3 font-medium">综合评分</th>
                                  </tr>
                              </thead>
                              <tbody className="text-xs text-slate-700">
                                  {competitorTableData.map((row, idx) => (
                                    <tr key={idx} className={`border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors ${idx === 0 ? 'bg-blue-50/30' : ''}`}>
                                      <td className={`p-3 font-bold ${idx === 0 ? 'text-blue-600' : ''}`}>{row.name}</td>
                                      <td className="p-3 text-slate-500">{row.type}</td>
                                      <td className="p-3 font-medium">{row.vis}</td>
                                      <td className="p-3 font-medium">{row.top3}</td>
                                      <td className="p-3 font-medium">{row.top1}</td>
                                      <td className="p-3">
                                          <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                            <div className="h-full bg-slate-300 rounded-full" style={{width: `${row.score}%`, backgroundColor: idx === 0 ? '#3b82f6' : undefined}}></div>
                                          </div>
                                      </td>
                                    </tr>
                                  ))}
                              </tbody>
                            </table>
                        </div>
                      </div>

                      <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl flex gap-3 items-start">
                        <div className="mt-0.5 p-1 bg-blue-100 rounded text-blue-600"><Lightbulb size={14}/></div>
                        <div>
                            <div className="text-xs font-bold text-blue-800">竞争分析洞察</div>
                            <p className="text-xs text-blue-600 mt-1 leading-relaxed">
                              移山科技在可见度 (61.97%) 和 Top3占比 (47.83%) 上均大幅领先竞品A。
                              主要优势在于 DeepSeek 平台的深度覆盖，但在"竞品对比"类问题中，竞品A的提及率略有上升，需保持警惕。
                            </p>
                        </div>
                      </div>
                  </div>
                )}

                {/* Module 3: Platform Analysis */}
                {activeModule.id === 'm3' && (
                  <div className="space-y-6">
                      {/* Chart 1: Visibility Comparison */}
                      <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-sm font-bold text-slate-800">指标对比：各平台品牌可见度</h3>
                            <div className="flex gap-2">
                              <span className="text-[10px] flex items-center gap-1 text-slate-500"><div className="w-2 h-2 bg-blue-500 rounded-sm"></div>可见度</span>
                            </div>
                        </div>
                        <div className="h-56 w-full">
                            {isMounted && (
                              <ResponsiveContainer width="100%" height={224}>
                                <BarChart data={platformChartData} barSize={40} margin={{top:10, right:10, left:-20, bottom:0}}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                    <XAxis dataKey="name" tick={{fontSize:11}} axisLine={false} tickLine={false} />
                                    <YAxis tick={{fontSize:10}} axisLine={false} tickLine={false} />
                                    <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{fontSize:'12px', borderRadius:'8px'}} />
                                    <Bar dataKey="可见度" fill="#3b82f6" radius={[4, 4, 0, 0]} label={{ position: 'top', fontSize: 10, fill: '#64748b' }} />
                                </BarChart>
                              </ResponsiveContainer>
                            )}
                        </div>
                      </div>

                      {/* Chart 2: Top Ranking Comparison */}
                      <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-sm font-bold text-slate-800">指标对比：各平台推荐排名占比</h3>
                            <div className="flex gap-2">
                              <span className="text-[10px] flex items-center gap-1 text-slate-500"><div className="w-2 h-2 bg-indigo-500 rounded-sm"></div>Top1</span>
                              <span className="text-[10px] flex items-center gap-1 text-slate-500"><div className="w-2 h-2 bg-blue-300 rounded-sm"></div>Top3</span>
                            </div>
                        </div>
                        <div className="h-56 w-full">
                            {isMounted && (
                              <ResponsiveContainer width="100%" height={224}>
                                <BarChart data={platformChartData} barSize={20} margin={{top:10, right:10, left:-20, bottom:0}}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                    <XAxis dataKey="name" tick={{fontSize:11}} axisLine={false} tickLine={false} />
                                    <YAxis tick={{fontSize:10}} axisLine={false} tickLine={false} />
                                    <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{fontSize:'12px', borderRadius:'8px'}} />
                                    <Bar dataKey="Top1占比" fill="#6366f1" radius={[4, 4, 0, 0]} />
                                    <Bar dataKey="Top3占比" fill="#93c5fd" radius={[4, 4, 0, 0]} />
                                </BarChart>
                              </ResponsiveContainer>
                            )}
                        </div>
                      </div>
                  </div>
                )}
              </>
            )}

          </div>
        </div>

        {/* --- BOTTOM CTA BAR --- */}
        <div className="absolute bottom-6 left-6 right-6 z-30">
          <div className="bg-slate-900 text-white p-3 rounded-xl shadow-2xl flex items-center justify-between pl-5 pr-3 border border-slate-700/50">
             <div className="flex flex-col">
                <span className="text-xs font-bold flex items-center gap-2">
                   获取完整 GEO 诊断报告
                   <span className="flex h-1.5 w-1.5 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-500"></span>
                   </span>
                </span>
                <span className="text-[10px] text-slate-400">解锁全部分析维度的详细数据</span>
             </div>
             <div className="flex gap-2">
                <a
                  href="/contact#contact-form"
                  className="relative bg-blue-600 hover:bg-blue-500 text-white text-[10px] md:text-xs font-bold px-4 py-2 rounded-lg shadow-lg shadow-blue-900/50 transition-all transform hover:scale-105 flex items-center gap-1.5 animate-btn-breathe"
                >
                   免费生成 <ArrowUpRight size={12} />
                </a>
             </div>
          </div>
        </div>

      </div>

      {/* 模态框 - 显示完整报告 */}
      {isModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-6xl h-[85vh] bg-white rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* 关闭按钮 */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 z-10 p-2 bg-white/90 hover:bg-white rounded-full shadow-lg transition-all hover:scale-110"
              aria-label="关闭"
            >
              <X size={24} className="text-gray-600" />
            </button>

            {/* 加载状态 */}
            {!isIframeReady && (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-50">
                <div className="flex flex-col items-center gap-4">
                  <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                  <p className="text-gray-600 font-medium">正在加载报告...</p>
                </div>
              </div>
            )}

            {/* iframe 内容 */}
            <iframe
              src={REPORT_URL}
              className="w-full h-full border-0"
              title="GEO 诊断报告示例"
              onLoad={(e) => {
                setIsIframeReady(true);
                // 隐藏报告中的 fixedBar
                try {
                  const iframe = e.target as HTMLIFrameElement;
                  const fixedBar = iframe.contentDocument?.getElementById('fixedBar');
                  if (fixedBar) {
                    fixedBar.style.display = 'none';
                  }
                } catch {
                  // 忽略跨域错误
                }
              }}
            />
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default DashboardPreview;
