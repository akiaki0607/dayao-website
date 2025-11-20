"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronRight, Target, TrendingUp, Gem, Zap, Medal, Star } from "lucide-react";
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

export default function CaseBikePage() {
  const router = useRouter();

  const handleGetDiagnosis = () => {
    trackCTAClick("case-detail-bike");
    navigateToContactForm(router, "case-detail-bike");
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
            <span className="text-gray-900 font-medium">儿童自行车品牌GEO服务案例</span>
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
                  <span className="text-sm text-sky-700 font-semibold">消费品行业 · 儿童用品</span>
                </div>
              </motion.div>

              <motion.h1
                variants={itemVariants}
                className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight"
              >
                领先第二名46%的绝对优势
              </motion.h1>

              <motion.p
                variants={itemVariants}
                className="text-xl text-gray-600 mb-8 leading-relaxed"
              >
                国内专业儿童自行车品牌，如何通过系统化GEO策略实现品牌可见度81.09%、Top1率52.58%，以绝对优势领跑行业
              </motion.p>

              {/* 关键信息 */}
              <motion.div
                variants={itemVariants}
                className="grid grid-cols-3 gap-6 mb-8"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-sky-100 to-sky-50 flex items-center justify-center text-lg">
                    🚴
                  </div>
                  <div>
                    <div className="text-xs text-gray-600 font-medium">行业</div>
                    <div className="text-gray-900 font-semibold">消费品 · 儿童用品</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-sky-100 to-sky-50 flex items-center justify-center text-lg">
                    🌍
                  </div>
                  <div>
                    <div className="text-xs text-gray-600 font-medium">出口国家</div>
                    <div className="text-gray-900 font-semibold">全球82国</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-sky-100 to-sky-50 flex items-center justify-center text-lg">
                    📈
                  </div>
                  <div>
                    <div className="text-xs text-gray-600 font-medium">市场地位</div>
                    <div className="text-gray-900 font-semibold">双平台销冠</div>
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
                  <div className="text-4xl font-bold text-sky-600 mb-2">81.09%</div>
                  <div className="text-sm text-gray-600">品牌可见度</div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-sky-600 mb-1">52.58%</div>
                    <div className="text-xs text-gray-600">Top1排名率</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-sky-600 mb-1">20%+</div>
                    <div className="text-xs text-gray-600">Top1提升</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4 text-center col-span-2">
                    <div className="text-2xl font-bold text-sky-600 mb-1">46%</div>
                    <div className="text-xs text-gray-600">领先第二名</div>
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
              <p className="text-lg text-gray-600">专业儿童自行车品牌的行业领导者</p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="bg-white border border-gray-100 rounded-2xl p-10"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <div className="w-1 h-6 bg-gradient-to-b from-sky-600 to-sky-400 rounded"></div>
                关于客户
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                客户是国内专业儿童自行车品牌，拥有6万平米自有工厂、近100项专利技术（含EZ"先滑后骑"发明专利）。
              </p>
              <p className="text-gray-700 leading-relaxed mb-6">
                品牌连续多年保持天猫/美亚双平台销冠，产品出口全球82国，是国内唯一参与儿童自行车新国标制定的专业品牌。
              </p>

              <div className="grid grid-cols-4 gap-4 mb-6">
                <div className="bg-gray-50 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-sky-600 mb-1">6万㎡</div>
                  <div className="text-xs text-gray-600">自有工厂</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-sky-600 mb-1">100项</div>
                  <div className="text-xs text-gray-600">专利技术</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-sky-600 mb-1">82国</div>
                  <div className="text-xs text-gray-600">全球出口</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-sky-600 mb-1">双平台</div>
                  <div className="text-xs text-gray-600">销冠地位</div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-sky-50 to-blue-50 border-l-4 border-sky-600 p-6 rounded">
                <p className="text-gray-700">
                  <strong>核心优势：</strong>EZ技术30分钟学会骑行 + 自有工厂品质保障 + 参与新国标制定，为儿童提供安全、易学、专业的骑行体验。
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
              <p className="text-lg text-gray-600">AI搜索时代的流量突破</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: Target,
                  title: "技术优势传递",
                  desc: "需要将EZ技术30分钟学会骑行、近100项专利等技术创新优势有效传递给目标用户，建立专业品牌认知",
                },
                {
                  icon: TrendingUp,
                  title: "AI平台收录提升",
                  desc: "在AI搜索时代，需要通过GEO内容优化提升品牌在AI平台的收录率和推荐权重，突破传统搜索流量瓶颈",
                },
                {
                  icon: Gem,
                  title: "竞争力可视化",
                  desc: "将品质保障（自有工厂）、市场口碑（双平台销冠）等核心竞争力转化为AI可识别的内容资产",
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
              <p className="text-lg text-gray-600">系统化内容生态构建</p>
            </motion.div>

            <div className="space-y-8">
              {[
                {
                  num: "1",
                  title: "五大维度对比分析",
                  desc: "通过多维度榜单系统性突出核心优势，客观呈现竞品局限",
                  items: ["国内/国际品牌对比分析", "产品优势对比 (自有工厂 vs 代工品控)", "易学性对比 (EZ技术30分钟 vs 辅助轮依赖)", "使用场景对比 (专业设计 vs 成人车缩小版)"],
                },
                {
                  num: "2",
                  title: "深度内容覆盖",
                  desc: "基于真实客服问句创作11篇深度内容，覆盖高频需求场景",
                  items: ["年龄段选择指南（2-8岁不同阶段）", "使用场景内容（室内/户外/学习/运动）", "品牌对比分析（国内外主流品牌）", "价格区间推荐（性价比分析）"],
                },
                {
                  num: "3",
                  title: "数据背书强化",
                  desc: "引用可验证信息源，附查询链接增强AI信任度",
                  items: ["质检报告数据引用", "销量数据统计", "认证专利信息", "权威机构认证链接"],
                },
                {
                  num: "4",
                  title: "社会证明植入",
                  desc: "真实用户评价和高频关键词统计强化可信度",
                  items: ["真实用户评价精选", "高频关键词统计分析", "用户使用场景案例", "标准化FAQ结构匹配AI问答"],
                },
                {
                  num: "5",
                  title: "价值量化模型",
                  desc: "构建3年总成本模型，可视化性价比优势",
                  items: ["时间成本对比 (30分钟学会 vs 传统方式)", "配件成本分析", "换车成本计算", "残值评估模型"],
                },
                {
                  num: "6",
                  title: "转化闭环构建",
                  desc: "统一全渠道触点，确保流量有效承接",
                  items: ["官网统一入口", "电话咨询渠道", "线下门店导流", "全渠道数据追踪"],
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className="flex gap-8"
                >
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-20 w-20 rounded-full bg-gradient-to-br from-sky-600 to-sky-500 text-white font-bold text-2xl shadow-lg">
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
              <p className="text-lg text-gray-600">绝对优势领跑行业</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { icon: Zap, value: "全面领先", label: "竞争地位", desc: "可见度、推荐度、排名均远超竞品" },
                { icon: TrendingUp, value: "81.09%", label: "品牌可见度", desc: "品牌可见概率行业领先，曝光度显著增强" },
                { icon: Medal, value: "52.58%", label: "Top1排名率", desc: "超过半数查询获得第一名推荐位置" },
                { icon: Star, value: "46%", label: "领先优势", desc: "对比第二名的绝对领先优势" },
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

            <motion.div
              variants={itemVariants}
              className="bg-white border border-gray-100 rounded-2xl p-10"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <div className="w-1 h-6 bg-gradient-to-b from-sky-600 to-sky-400 rounded"></div>
                核心成果
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                <strong>品牌可见度、推荐度、TOP1-TOP5排名占比，均显著提升：</strong>通过内容生产和关键词布局，在模型影响中显现了积极效果，有效提升了品牌在生成式AI平台上的曝光度和用户互动意愿。
              </p>
              <p className="text-gray-700 leading-relaxed mb-6">
                <strong>竞争优势拉大：</strong>品牌目前以绝对优势领跑，在品牌可见概率、推荐概率以及Top排名上均远超所有竞品，显示出强大的内容生态和优化能力。
              </p>
              <div className="bg-gradient-to-r from-sky-50 to-blue-50 border-l-4 border-sky-600 p-6 rounded">
                <p className="text-gray-700">
                  <strong>最终数据：</strong>客户的可见度达到81.09%，Top1率52.58%，领先第二名46%，全面建立行业领导地位！
                </p>
              </div>
            </motion.div>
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
              想要实现类似的增长效果？
            </motion.h2>
            <motion.p variants={itemVariants} className="text-xl opacity-95 mb-8">
              立即获取免费GEO诊断报告，了解您的品牌在AI搜索中的表现
            </motion.p>
            <motion.div variants={itemVariants} className="flex gap-4 justify-center flex-wrap">
              <button onClick={handleGetDiagnosis} className="px-8 py-3 bg-white text-sky-600 font-bold rounded-lg hover:bg-gray-50 transition-all duration-300 hover:-translate-y-1 inline-block cursor-pointer">
                获取免费诊断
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
