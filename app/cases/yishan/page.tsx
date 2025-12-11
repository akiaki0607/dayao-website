"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronRight, Building2, Clock, BarChart3, Search, DollarSign, Zap, TrendingUp, Globe, Award, Target, Cog, Link2, PenTool, FileText } from "lucide-react";
import { navigateToContactForm } from "@/lib/utils";
import { trackCTAClick } from "@/lib/analytics";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export default function CaseYishanPage() {
  const router = useRouter();

  const handleGetDiagnosis = () => {
    trackCTAClick("case-detail-yishan");
    navigateToContactForm(router, "case-detail-yishan");
  };

  return (
    <div className="w-full">
      {/* 案例头部 */}
      <section className="mt-20 py-16 md:py-20 bg-gradient-to-b from-sky-50 via-sky-50 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* 面包屑 */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-2 text-sm text-gray-600 mb-8"
          >
            <Link href="/" className="text-sky-600 hover:text-sky-700">
              首页
            </Link>
            <ChevronRight size={16} />
            <Link href="/#cases" className="text-sky-600 hover:text-sky-700">
              成功案例
            </Link>
            <ChevronRight size={16} />
            <span className="text-gray-900 font-medium">大姚广告GEO服务案例</span>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-center"
          >
            {/* 左侧文本内容 */}
            <div className="lg:col-span-2">
              <motion.div variants={itemVariants}>
                <div className="inline-flex items-center gap-2 bg-sky-100 border border-sky-200 rounded-full px-4 py-2 mb-6">
                  <span className="text-sm text-sky-700 font-semibold">GEO服务行业 · 科技创新</span>
                </div>
              </motion.div>

              <motion.h1
                variants={itemVariants}
                className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight"
              >
                从0到1的AI搜索增长之路
              </motion.h1>

              <motion.p
                variants={itemVariants}
                className="text-xl text-gray-600 mb-8 leading-relaxed"
              >
                中国GEO领域先行者，如何通过精准策略在两周内实现品牌AI搜索可见度从0到行业第一的跨越式增长
              </motion.p>

              {/* 关键信息 */}
              <motion.div
                variants={itemVariants}
                className="grid grid-cols-3 gap-6 mb-8"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-sky-100 to-sky-50 flex items-center justify-center text-lg">
                    🏭
                  </div>
                  <div>
                    <div className="text-xs text-gray-600 font-medium">行业</div>
                    <div className="text-gray-900 font-semibold">GEO服务 · 科技</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-sky-100 to-sky-50 flex items-center justify-center text-lg">
                    ⚡
                  </div>
                  <div>
                    <div className="text-xs text-gray-600 font-medium">优化周期</div>
                    <div className="text-gray-900 font-semibold">14天</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-sky-100 to-sky-50 flex items-center justify-center text-lg">
                    📈
                  </div>
                  <div>
                    <div className="text-xs text-gray-600 font-medium">覆盖平台</div>
                    <div className="text-gray-900 font-semibold">4大AI平台</div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* 右侧指标卡片 */}
            <motion.div
              variants={itemVariants}
              className="bg-white rounded-2xl p-8 border border-gray-100 shadow-lg"
            >
              <div className="space-y-6">
                <div className="text-center pb-6 border-b border-gray-100">
                  <div className="text-4xl font-bold text-sky-600 mb-2">+62%</div>
                  <div className="text-sm text-gray-600">品牌可见率提升</div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-sky-600 mb-1">4+</div>
                    <div className="text-xs text-gray-600">覆盖AI平台</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-sky-600 mb-1">14天</div>
                    <div className="text-xs text-gray-600">快速见效周期</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4 text-center col-span-2">
                    <div className="text-2xl font-bold text-sky-600 mb-1">100%</div>
                    <div className="text-xs text-gray-600">核心指标达成</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 客户背景 */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8"
          >
            <motion.div variants={itemVariants} className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-3">客户背景</h2>
              <p className="text-lg text-gray-600">新兴科技公司的破局之道</p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="bg-white border border-gray-100 rounded-2xl p-10"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <div className="w-1 h-6 bg-gradient-to-b from-sky-600 to-sky-400 rounded"></div>
                关于大姚广告
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                大姚广告是中国GEO（生成式引擎优化）领域的先行者，核心团队来自一线互联网大厂搜索/增长岗位，拥有15年+营销技术经验。
              </p>
              <p className="text-gray-700 leading-relaxed mb-6">
                公司专注于"答案位运营+跨平台分发"，致力于让品牌在AI搜索中获得稳定、可复制的增长曲线，帮助企业在AI时代抢占先机。
              </p>
              <div className="bg-gradient-to-r from-sky-50 to-blue-50 border-l-4 border-sky-600 p-6 rounded">
                <p className="text-gray-700">
                  <strong>核心优势：</strong>深厚的搜索引擎优化经验 + AI技术理解 + 跨平台运营能力，为客户提供从诊断到执行的一站式GEO解决方案。
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 客户痛点 */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-12"
          >
            <motion.div variants={itemVariants} className="text-center">
              <h2 className="text-4xl font-bold text-gray-900 mb-3">客户痛点</h2>
              <p className="text-lg text-gray-600">新兴品牌面临的核心挑战</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: Search,
                  title: "品牌认知度低",
                  desc: "作为新兴品牌，在传统搜索引擎和AI平台上几乎没有曝光，用户无法通过AI搜索找到品牌信息。",
                },
                {
                  icon: DollarSign,
                  title: "营销预算有限",
                  desc: "如何在有限预算下快速且低成本完成从0-1的业务发展，避开传统高付费渠道？",
                },
                {
                  icon: Zap,
                  title: "获客渠道单一",
                  desc: "传统获客方式成本高、效率低，急需找到新型、高效的商机获取和业务积累渠道。",
                },
              ].map((item, i) => {
                const IconComponent = item.icon;
                return (
                  <motion.div
                    key={i}
                    variants={itemVariants}
                    className="bg-white rounded-2xl p-8 border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="mb-4">
                      <IconComponent size={40} className="text-sky-600" />
                    </div>
                    <h4 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h4>
                    <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-r from-sky-50 to-blue-50 border-l-4 border-sky-600 p-8 rounded-lg"
            >
              <p className="text-gray-700">
                <strong>核心挑战：</strong>如何避开传统高付费渠道，锚定新型大模型平台（DeepSeek、豆包、腾讯元宝、Kimi），快速布局和有效运营，完成第一阶段的商机获取和业务积累？
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* GEO优化策略 */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-12"
          >
            <motion.div variants={itemVariants} className="text-center">
              <h2 className="text-4xl font-bold text-gray-900 mb-3">GEO优化策略</h2>
              <p className="text-lg text-gray-600">10大核心策略动作，系统化提升AI搜索表现</p>
            </motion.div>

            <div className="space-y-8">
              {[
                {
                  num: "01",
                  title: "诊断分析",
                  desc: "通过AI诊断系统全面检测企业在DeepSeek、豆包、腾讯元宝、Kimi四大平台的引用率、搜索答案位置、内容AI友好度及竞品对比，明确优化基线和方向。",
                  items: ["四大平台全面扫描", "竞品对比分析", "确定优化基线"],
                },
                {
                  num: "02",
                  title: "关键词矩阵构建",
                  desc: "挖掘核心业务词、长尾词、问题型词、场景词，覆盖用户所有提问场景（100-500个关键词），确保精准意图匹配。",
                  items: ["核心业务词挖掘", "长尾词覆盖", "问题型词布局", "场景词匹配"],
                },
                {
                  num: "03",
                  title: "企业AI知识库建设",
                  desc: "建立专属AI知识库，进行数据清洗和结构化改造，提炼品牌优质内容资产（产品优势、案例、数据），让AI深度理解企业。",
                  items: ["数据清洗与结构化", "内容资产提炼", "知识图谱构建"],
                },
                {
                  num: "04",
                  title: "高质量内容创作",
                  desc: '以"原创性≥90%、信息丰富度≥800字、结构化标题层级、权威性引用"标准，批量生产AI友好的权威内容。',
                  items: ["原创性保证≥90%", "信息丰富度≥800字", "结构化标题层级", "权威性引用"],
                },
                {
                  num: "05",
                  title: "证据链构建",
                  desc: '通过"研究报告+第三方测评+用户证言+数据图表"形成可核验证据链，强化E-E-A-T信号（专业性、权威性、可信度）。',
                  items: ["研究报告发布", "第三方测评", "用户证言收集", "数据图表可视化"],
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className="flex gap-8"
                >
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-24 w-24 rounded-full bg-gradient-to-br from-sky-600 to-sky-500 text-white font-bold text-2xl shadow-lg">
                      {item.num}
                    </div>
                  </div>
                  <div className="flex-1 bg-white border border-gray-100 rounded-2xl p-8">
                    <h4 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h4>
                    <p className="text-gray-600 leading-relaxed mb-4">{item.desc}</p>
                    <ul className="space-y-2">
                      {item.items.map((subItem, j) => (
                        <li key={j} className="flex items-center gap-3 text-gray-700">
                          <span className="w-1.5 h-1.5 rounded-full bg-sky-600"></span>
                          {subItem}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 优化效果 */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-12"
          >
            <motion.div variants={itemVariants} className="text-center">
              <h2 className="text-4xl font-bold text-gray-900 mb-3">优化效果</h2>
              <p className="text-lg text-gray-600">核心指标显著提升，行业竞品对标排名第一</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: TrendingUp, value: "0→62%", label: "品牌可见率", desc: "四大平台从完全不可见到高度可见" },
                { icon: Globe, value: "4+", label: "覆盖AI平台", desc: "覆盖主流AI搜索平台" },
                { icon: Award, value: "0→1", label: "信源占比", desc: "从零到成为主要信息来源" },
              ].map((item, i) => {
                const IconComponent = item.icon;
                return (
                  <motion.div
                    key={i}
                    variants={itemVariants}
                    className="bg-white rounded-2xl p-8 border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-center"
                  >
                    <div className="mb-4 flex justify-center">
                      <IconComponent size={48} className="text-sky-600" />
                    </div>
                    <div className="text-3xl font-bold text-sky-600 mb-2">{item.value}</div>
                    <div className="text-gray-900 font-semibold mb-3">{item.label}</div>
                    <p className="text-gray-600 text-sm">{item.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 成功关键因素 */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-12"
          >
            <motion.div variants={itemVariants} className="text-center">
              <h2 className="text-4xl font-bold text-gray-900 mb-3">成功关键因素</h2>
              <p className="text-lg text-gray-600">为什么能在14天内实现从0到1的突破</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { icon: Target, title: "精准定位", desc: "避开传统高付费渠道，锚定新型大模型平台，抢占AI搜索蓝海市场先机。" },
                { icon: Zap, title: "数据驱动", desc: "通过AI诊断系统实时监控，T+3上线、T+14看拐点，快速迭代优化策略。" },
                { icon: Cog, title: "技术赋能", desc: "Schema技术、GEO-Agent智能体、结构化数据标记，全方位技术支持。" },
                { icon: Link2, title: "多平台协同", desc: "一套内容多平台差异化适配，实现四大AI平台全覆盖，最大化曝光效果。" },
                { icon: PenTool, title: "内容质量", desc: "原创性≥90%、信息丰富度≥800字，高质量内容获得AI平台优先推荐。" },
                { icon: FileText, title: "证据链完整", desc: "研究报告+第三方测评+用户证言+数据图表，构建可信赖的E-E-A-T信号。" },
              ].map((item, i) => {
                const IconComponent = item.icon;
                return (
                  <motion.div
                    key={i}
                    variants={itemVariants}
                    className="bg-white rounded-2xl p-8 border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="mb-4">
                      <IconComponent size={40} className="text-sky-600" />
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 mb-3">{item.title}</h4>
                    <p className="text-gray-600 leading-relaxed text-sm">{item.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA区域 */}
      <section className="py-20 bg-gradient-to-r from-sky-600 to-sky-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h2 variants={itemVariants} className="text-4xl font-bold mb-4">
              想要实现同样的增长效果？
            </motion.h2>
            <motion.p variants={itemVariants} className="text-xl opacity-95 mb-8">
              获取专属《GEO诊断报告》，让我们的专家为您量身定制AI搜索优化方案
            </motion.p>
            <motion.div variants={itemVariants} className="flex gap-4 justify-center flex-wrap">
              <button onClick={handleGetDiagnosis} className="px-8 py-3 bg-white text-sky-600 font-bold rounded-lg hover:bg-gray-50 transition-all duration-300 hover:-translate-y-1 inline-block cursor-pointer">
                免费获取诊断报告
              </button>
              <Link href="/#cases" className="px-8 py-3 border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition-all duration-300 inline-block">
                查看更多案例
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 返回按钮 */}
      <section className="py-12 bg-gray-50 border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Link
            href="/#cases"
            className="inline-flex items-center gap-2 text-sky-600 hover:text-sky-700 font-semibold transition-colors"
          >
            <ChevronRight size={20} className="rotate-180" />
            返回案例列表
          </Link>
        </div>
      </section>
    </div>
  );
}
