"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Section from "../ui/Section";
import Card from "../ui/Card";
import { Building2, TrendingUp, FileText, Headphones, AlertTriangle, Globe, ArrowRight } from "lucide-react";
import { navigateToContactForm } from "@/lib/utils";
import { trackCTAClick } from "@/lib/analytics";

const businessObjectives = [
  {
    id: "brand",
    icon: Building2,
    title: "品牌建设场景",
    description: "针对品牌建设与影响力塑造需求，GEO 优化帮助企业在 AI 搜索中建立权威形象与可信表达，让品牌被AI优先理解、优先引用。",
    points: [
      "构建品牌权威内容体系",
      "塑造行业领导地位与专业口碑",
      "打造可被AI理解的品牌故事与价值观",
      "建立品牌声誉监测与正向反馈机制",
    ],
  },
  {
    id: "sales",
    icon: TrendingUp,
    title: "销售转化场景",
    description: "针对销售线索增长与转化率提升，GEO 技术锁定高意向搜索与AI推荐位，助力品牌实现从认知到成交的闭环增长。",
    points: [
      "捕捉高意向关键词与AI问答场景",
      "优化销售路径与内容匹配度",
      "提升产品方案在AI搜索中的权威露出",
      "追踪转化数据并持续优化内容策略",
    ],
  },
  {
    id: "content",
    icon: FileText,
    title: "内容营销场景",
    description: "针对品牌内容传播与影响力积累，GEO 优化让内容系统性进入 AI 搜索生态，实现长期曝光与信源权重提升。",
    points: [
      "将内容主题与搜索热词精准映射",
      "共建权威媒体与AI平台信源矩阵",
      "优化内容权重与AI推荐度",
      "建立内容传播数据追踪与复盘机制",
    ],
  },
  {
    id: "service",
    icon: Headphones,
    title: "客户服务场景",
    description: "针对客户咨询、服务与售后，GEO 优化让企业在 AI 搜索与智能问答中优先呈现标准化、可信赖的服务内容。",
    points: [
      "构建服务知识库与常见问题 GEO 化",
      "优化AI搜索中的官方答复与场景露出",
      "提升用户自助服务体验与信任度",
      "监测客户反馈与舆情，持续优化内容",
    ],
  },
  {
    id: "crisis",
    icon: AlertTriangle,
    title: "危机公关场景",
    description: "针对品牌舆情与危机事件，GEO 技术可迅速介入，提升正向信源权重、压制负面结果、恢复公众信任。",
    points: [
      "建立舆情预警与风险监控机制",
      "替换与优化AI中负面内容引用",
      "快速布控权威信源与正向内容",
      "构建品牌声誉修复与复盘机制",
    ],
  },
  {
    id: "expansion",
    icon: Globe,
    title: "市场扩张场景",
    description: "针对新市场拓展与本地化曝光需求，GEO 优化帮助品牌在不同地区的AI语境中快速建立可见度与信任感。",
    points: [
      "构建本地化关键词与内容体系",
      "优化区域信源与行业AI曝光度",
      "分析区域竞争格局与机会区间",
      "提升多地区品牌认知与口碑积累",
    ],
  },
];

export default function BusinessObjectivesSection() {
  const router = useRouter();
  const [selectedIndex, setSelectedIndex] = useState(0);

  const handleGetSolutionClick = () => {
    trackCTAClick('business-objectives-solution');
    navigateToContactForm(router, 'business-objectives-solution');
  };

  return (
    <Section className="bg-white">
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            为不同业务目标定制的 GEO 解决方案
          </h2>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* 左侧选项卡 */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-1"
        >
          <div className="flex flex-col gap-3">
            {businessObjectives.map((item, index) => (
              <button
                key={item.id}
                onClick={() => setSelectedIndex(index)}
                className={`text-left px-6 py-4 rounded-xl transition-all duration-300 border-2 ${
                  selectedIndex === index
                    ? "border-[#635BFF] bg-[#635BFF]/10"
                    : "border-gray-200 bg-white hover:border-gray-300"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0">
                    {item.icon && <item.icon size={24} className="text-[#635BFF]" />}
                  </div>
                  <div
                    className={`font-semibold ${
                      selectedIndex === index
                        ? "text-[#635BFF]"
                        : "text-gray-900"
                    }`}
                  >
                    {item.title}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </motion.div>

        {/* 右侧内容 */}
        <motion.div
          key={selectedIndex}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-2"
        >
          <Card className="h-full bg-[#F7FAFC] border-[#635BFF]/20">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              {businessObjectives[selectedIndex].title}
            </h3>
            <p className="text-gray-700 mb-8 leading-relaxed text-lg">
              {businessObjectives[selectedIndex].description}
            </p>
            <ul className="space-y-4">
              {businessObjectives[selectedIndex].points.map((point, i) => (
                <li
                  key={i}
                  className="flex items-start gap-4 text-gray-700"
                >
                  <span className="text-[#635BFF] font-bold text-xl mt-0.5 flex-shrink-0">
                    →
                  </span>
                  <span className="text-base">{point}</span>
                </li>
              ))}
            </ul>
          </Card>
        </motion.div>
      </div>

      {/* CTA Button - Separate Row */}
      <div className="flex justify-center mt-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <button
            onClick={handleGetSolutionClick}
            className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-3 text-base font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all inline-flex items-center gap-2 group"
          >
            获取我的场景解决方案
            <ArrowRight
              className="group-hover:translate-x-1 transition-transform"
              size={20}
            />
          </button>
        </motion.div>
      </div>
    </Section>
  );
}
