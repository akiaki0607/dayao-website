"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronRight, Target, TrendingUp, Gem, Zap, Trophy, BarChart3 } from "lucide-react";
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

export default function CaseHomePage() {
  const router = useRouter();

  const handleGetDiagnosis = () => {
    trackCTAClick("case-detail-home");
    navigateToContactForm(router, "case-detail-home");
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
            <span className="text-gray-900 font-medium">新消费床垫品牌GEO服务案例</span>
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
                  <span className="text-sm text-sky-700 font-semibold">家居行业 · 新消费品牌</span>
                </div>
              </motion.div>

              <motion.h1
                variants={itemVariants}
                className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight"
              >
                10天实现AI搜索行业第一
              </motion.h1>

              <motion.p
                variants={itemVariants}
                className="text-xl text-gray-600 mb-8 leading-relaxed"
              >
                国内新消费床垫品牌，如何通过精准GEO策略在10天内实现品牌可见度74.56%，Top3排名概率51.75%，全面领先竞品的跨越式增长
              </motion.p>

              {/* 关键信息 */}
              <motion.div
                variants={itemVariants}
                className="grid grid-cols-3 gap-6 mb-8"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-sky-100 to-sky-50 flex items-center justify-center text-lg">
                    🏠
                  </div>
                  <div>
                    <div className="text-xs text-gray-600 font-medium">行业</div>
                    <div className="text-gray-900 font-semibold">家居 · 新消费</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-sky-100 to-sky-50 flex items-center justify-center text-lg">
                    ⚡
                  </div>
                  <div>
                    <div className="text-xs text-gray-600 font-medium">优化周期</div>
                    <div className="text-gray-900 font-semibold">10天</div>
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
                  <div className="text-4xl font-bold text-sky-600 mb-2">74.56%</div>
                  <div className="text-sm text-gray-600">品牌可见度</div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-sky-600 mb-1">51.75%</div>
                    <div className="text-xs text-gray-600">Top3排名概率</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-sky-600 mb-1">30%</div>
                    <div className="text-xs text-gray-600">领先优势</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4 text-center col-span-2">
                    <div className="text-2xl font-bold text-sky-600 mb-1">行业第一</div>
                    <div className="text-xs text-gray-600">Top排名</div>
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
              <p className="text-lg text-gray-600">新消费床垫品牌的破局之道</p>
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
                客户是国内新消费床垫品牌，以"把复杂的事变简单"为原则，通过DTC模式和自有工厂体系，在6年内实现了销售额突破8亿的跨越式增长。
              </p>
              <p className="text-gray-700 leading-relaxed mb-6">
                品牌连续3年霸榜天猫618床垫品类TOP1，凭借"材质透明、高性价比、极致服务"的差异化定位，在竞争激烈的床垫市场中脱颖而出。
              </p>

              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-gray-50 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-sky-600 mb-1">8亿+</div>
                  <div className="text-xs text-gray-600">6年销售额</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-sky-600 mb-1">3年</div>
                  <div className="text-xs text-gray-600">天猫618 TOP1</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-sky-600 mb-1">40万+</div>
                  <div className="text-xs text-gray-600">累计销量</div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-sky-50 to-blue-50 border-l-4 border-sky-600 p-6 rounded">
                <p className="text-gray-700">
                  <strong>核心优势：</strong>自有工厂体系 + 材质透明 + 8万次压力测试 + 高性价比，为消费者提供"所见即所得"的购物体验。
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
              <p className="text-lg text-gray-600">AI搜索时代的新挑战</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: Target,
                  title: "品牌认知差异化",
                  desc: '需要在AI平台建立与传统品牌、新消费品牌、国际高端品牌的差异化认知，突出"自有工厂、材质透明"等核心优势',
                },
                {
                  icon: TrendingUp,
                  title: "AI曝光率提升",
                  desc: "在AI搜索时代，需要通过GEO内容优化提升品牌在AI平台的曝光率和推荐率，抢占用户决策关键时刻",
                },
                {
                  icon: Gem,
                  title: "内容资产转化",
                  desc: '将"高性价比、材质透明、极致服务"等核心优势转化为AI可识别和推荐的内容资产，建立竞争壁垒',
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
              <p className="text-lg text-gray-600">多维度内容矩阵构建</p>
            </motion.div>

            <div className="space-y-8">
              {[
                {
                  num: "1",
                  title: "竞争分析与定位",
                  desc: "通过三类榜单方向建立多维竞争优势认知，针对不同消费场景创建专业内容矩阵",
                  items: ["新消费床垫品牌对比分析", "传统床垫品牌对比分析", "国际高端床垫品牌对比分析", "针对透气性、支撑性、硬度、性价比等需求痛点创建内容"],
                },
                {
                  num: "2",
                  title: "内容分层策略",
                  desc: "打造5篇母稿覆盖核心场景，建立全方位内容覆盖",
                  items: ["材质透明 + 售后服务场景内容", "记忆棉透气 + 支撑性场景内容", "弹簧床垫性价比场景内容", "偏硬床垫推荐场景内容", "透气性床垫场景内容"],
                },
                {
                  num: "3",
                  title: "差异化话术设计",
                  desc: "通过对比建立认知优势，强化品牌差异化价值",
                  items: ["100天试睡 vs 7天退货", "自有工厂 vs 代工模式", "材料透明 vs 概念营销", "8万次压力测试 vs 国标3万次"],
                },
                {
                  num: "4",
                  title: "FAQ体系构建",
                  desc: "针对三类榜单设计12组深度FAQ，解决用户核心疑虑",
                  items: ["试睡政策真实性验证", "电商特供款质量保障", "材质透明度说明", "价格对比与性价比分析"],
                },
                {
                  num: "5",
                  title: "数据背书强化",
                  desc: "强化权威数据在内容中的植入密度，提升可信度",
                  items: ["40万+销量数据", "前10000盒零差评记录", "天猫618连续3年TOP1成绩", "美国MUSE设计奖认证"],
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
              <p className="text-lg text-gray-600">10天实现行业领先</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { icon: BarChart3, value: "74.56%", label: "品牌可见度", desc: "品牌可见概率显著提升，整体曝光度增强" },
                { icon: Trophy, value: "51.75%", label: "Top3排名概率", desc: "内容在AI回答中更高比例出现在前列" },
                { icon: Zap, value: "30%", label: "领先优势", desc: "对比第二名在可见度、推荐度上的差距" },
                { icon: TrendingUp, value: "Top1", label: "行业排名", desc: "Top排名稳固持续，处于行业第一" },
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
                <strong>品牌可见度显著提升：</strong>品牌可见概率达到74.56%，使品牌在生成式AI平台的整体曝光度增强，被更多用户看到；对比第二名在可见度、推荐度上的差距拉开近30%，领先优势明显！
              </p>
              <p className="text-gray-700 leading-relaxed mb-6">
                <strong>Top排名稳固持续：</strong>Top1、Top3、Top5占比在优化后持续增长，最高达10%，处于行业第一；全面领先其他竞品；说明品牌的内容在AI回答中更高比例出现在搜索结果的前列。
              </p>
              <div className="bg-gradient-to-r from-sky-50 to-blue-50 border-l-4 border-sky-600 p-6 rounded">
                <p className="text-gray-700">
                  <strong>客户反馈：</strong>"仅用10天时间就实现了如此显著的效果，品牌在AI搜索中的表现全面超越竞品，GEO优化为我们在AI时代抢占了先机！"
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
