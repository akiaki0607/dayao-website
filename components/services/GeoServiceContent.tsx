"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import {
  Sparkles,
  Target,
  Globe,
  TrendingUp,
  BarChart3,
  Lightbulb,
  Trophy,
  Microscope,
  Network,
  CheckCircle2,
  Zap,
  Handshake,
} from "lucide-react";
import { navigateToContactForm } from "@/lib/utils";

const solutionCards = [
  {
    icon: Target,
    title: "让用户更容易找到你",
    description: "洞察AI搜索趋势与用户意图，提前布局用户搜索路径，让你的产品和品牌出现在他们面前。",
    features: [
      "找准用户常搜的问题",
      "占据AI搜索优先推荐位",
      "提前锁定潜在购买意图",
    ],
  },
  {
    icon: Globe,
    title: "让用户随处看到你",
    description: "一次创作，多平台分发，覆盖主流AI平台，确保用户在各类AI搜索入口都能遇到你。",
    features: [
      "多平台曝光与同步更新",
      "AI引用路径持续追踪",
      "强化品牌与产品信任感",
    ],
  },
  {
    icon: TrendingUp,
    title: "让每次曝光更有价值",
    description: "通过AI推荐数据与转化分析，优化内容方向与呈现方式，让用户从看到你 → 相信你 → 主动点击咨询。",
    features: [
      "分析AI推荐与用户反应",
      "优化内容与产品展示",
      "实现可持续增长与复购",
    ],
  },
];

const engineCards = [
  {
    number: "01",
    icon: BarChart3,
    title: "全网数据整合系统",
    description: "跨平台AI搜索表现实时监控系统，让您随时掌握品牌在AI世界的真实表现。",
    features: [
      "覆盖百度AI、DeepSeek、豆包、元宝、Kimi等主流AI平台",
      "同步监控知乎/公众号/百家号等信源影响",
      "自动发现信源断层、权重缺口与情绪风险",
      "可视化仪表盘呈现品牌\"AI可见性健康指数\"",
    ],
    value: "实时知道品牌是否被看见、被推荐、被信任",
  },
  {
    number: "02",
    icon: Target,
    title: "商业决策引擎",
    description: "AI搜索增长战略中枢系统，用数据驱动每一个增长决策。",
    features: [
      "构建品牌在AI搜索领域的竞争格局模型",
      "识别可见度/推荐度/信源权重等关键差异因子",
      "自动生成阶段性增长策略与优先落点",
      "以数据驱动资源投入，减少试错成本",
    ],
    value: "明确\"做什么最重要，先做什么最有效\"",
  },
  {
    number: "03",
    icon: Lightbulb,
    title: "AI知识浇灌系统",
    description: "品牌可被AI记住与调用的内容增强系统，让AI成为您的品牌传播者。",
    features: [
      "生成符合AI调用标准的文本/视频/图文内容",
      "自动匹配高权重信源并智能分发",
      "构建可被AI长期引用的\"品牌知识权威库\"",
      "形成写→发→引用→优化的智能增长闭环",
    ],
    value: "让AI选择你、说你、推你",
  },
];

const advantageCards = [
  {
    icon: Trophy,
    title: "行业先行者",
    description: "中国GEO领域先行者，15年+营销技术经验，深度理解AI搜索机制",
  },
  {
    icon: Microscope,
    title: "技术驱动",
    description: "自研商业决策引擎，数据驱动每一个优化决策，科学高效",
  },
  {
    icon: Network,
    title: "全平台覆盖",
    description: "覆盖百度AI、DeepSeek、豆包、元宝、Kimi等主流AI平台",
  },
  {
    icon: TrendingUp,
    title: "效果可见",
    description: "平均品牌可见率提升85%+，客户案例遍布多个行业",
  },
  {
    icon: Zap,
    title: "快速见效",
    description: "T+3上线，T+14看拐点，最快14天实现从0到1的突破",
  },
  {
    icon: Handshake,
    title: "一站式服务",
    description: "从诊断到执行，从内容到分发，全流程专业服务支持",
  },
];

function SolutionCardWithHover({ solution, index }: { solution: (typeof solutionCards)[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);

  const IconComponent = solution.icon;

  return (
    <motion.div
      key={index}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      ref={cardRef}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      className="h-full"
    >
      <motion.div
        animate={{
          y: isHovering ? -8 : 0,
        }}
        transition={{ type: "spring", stiffness: 400, damping: 60 }}
        className="h-full"
      >
        <Card
          className={`h-full transition-all duration-300 ${
            isHovering
              ? "border-[#1e40af] shadow-[0_20px_40px_rgba(30,64,175,0.15)]"
              : "border-gray-200 shadow-[0_10px_25px_rgba(99,91,255,0.1)]"
          }`}
        >
          <div className="p-3 bg-[#635BFF]/20 rounded-xl w-16 h-16 flex items-center justify-center mb-6">
            <IconComponent className="text-[#635BFF]" size={32} />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            {solution.title}
          </h3>
          <p className="text-gray-600 mb-6">
            {solution.description}
          </p>
          <ul className="space-y-2">
            {solution.features.map((feature, idx) => (
              <li
                key={idx}
                className="flex items-center space-x-2 text-gray-700"
              >
                <CheckCircle2 className="text-[#635BFF] flex-shrink-0" size={18} />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </Card>
      </motion.div>
    </motion.div>
  );
}

function EngineCardWithHover({ engine, index }: { engine: (typeof engineCards)[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);

  const IconComponent = engine.icon;

  return (
    <motion.div
      key={index}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      ref={cardRef}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      className="h-full"
    >
      <motion.div
        animate={{
          y: isHovering ? -8 : 0,
        }}
        transition={{ type: "spring", stiffness: 400, damping: 60 }}
        className="h-full"
      >
        <Card
          glass
          className={`h-full relative transition-all duration-300 flex flex-col ${
            isHovering
              ? "border-[#1e40af] shadow-[0_20px_40px_rgba(30,64,175,0.15)]"
              : "border-gray-200 shadow-[0_10px_25px_rgba(99,91,255,0.1)]"
          }`}
        >
          <div className="absolute top-5 right-5 w-12 h-12 bg-[#635BFF]/10 rounded-full flex items-center justify-center">
            <span className="text-2xl font-bold text-[#635BFF]">{engine.number}</span>
          </div>
          <div className="p-3 bg-gradient-to-br from-[#635BFF] to-[#4F46E5] rounded-xl w-16 h-16 flex items-center justify-center mb-6 shadow-lg shadow-[#635BFF]/25">
            <IconComponent className="text-white" size={32} />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-3">
            {engine.title}
          </h3>
          <p className="text-gray-600 mb-6">
            {engine.description}
          </p>
          <div className="bg-[#F7FAFC] rounded-xl p-5 mb-5 flex-grow">
            <ul className="space-y-2">
              {engine.features.map((feature, idx) => (
                <li key={idx} className="flex items-start space-x-2 text-gray-700 text-sm">
                  <span className="text-[#635BFF] font-bold mt-0.5">→</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-gradient-to-r from-[#EFF6FF] to-[#DBEAFE] border-l-4 border-[#635BFF] rounded-lg p-4 mt-auto">
            <p className="text-sm text-gray-700 line-clamp-2 min-h-[2.5rem]">
              <strong className="text-[#0369a1] font-semibold">核心价值:</strong>
              {engine.value}
            </p>
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
}

function AdvantageCardWithHover({ advantage, index }: { advantage: (typeof advantageCards)[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);

  const IconComponent = advantage.icon;

  return (
    <motion.div
      key={index}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      ref={cardRef}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      className="h-full"
    >
      <motion.div
        animate={{
          y: isHovering ? -8 : 0,
        }}
        transition={{ type: "spring", stiffness: 400, damping: 60 }}
        className="h-full"
      >
        <Card
          glass
          className={`text-center h-full transition-all duration-300 ${
            isHovering
              ? "border-[#1e40af] shadow-[0_20px_40px_rgba(30,64,175,0.15)]"
              : "border-gray-200 shadow-[0_10px_25px_rgba(99,91,255,0.1)]"
          }`}
        >
          <div className="mx-auto flex items-center justify-center mb-5">
            <IconComponent className="text-[#635BFF]" size={28} />
          </div>
          <h4 className="text-xl font-bold text-gray-900 mb-3">
            {advantage.title}
          </h4>
          <p className="text-gray-600 text-sm leading-relaxed">
            {advantage.description}
          </p>
        </Card>
      </motion.div>
    </motion.div>
  );
}

export default function GeoServiceContent() {
  const router = useRouter();

  const handleContactClick = () => {
    navigateToContactForm(router, 'services-geo');
  };

  return (
    <div className="">
      {/* Hero Section */}
      <Section className="bg-transparent relative overflow-hidden py-12">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#635BFF]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#635BFF]/10 rounded-full blur-3xl" />
        </div>

        <Container className="relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center space-x-2 bg-[#635BFF]/10 border border-[#635BFF]/20 rounded-full px-4 py-2 mb-6">
              <Sparkles className="text-[#635BFF]" size={18} />
              <span className="text-sm text-gray-900">专业GEO服务</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-gray-900">
              GEO服务: 让AI主动推荐您的品牌
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl text-gray-600 mb-8">
              全方位AI搜索引擎优化解决方案，让您的品牌在AI时代脱颖而出
            </p>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto mb-8">
              从被AI看到，到被用户信任。覆盖百度AI、DeepSeek、豆包等主流AI平台，系统化提升品牌在AI搜索中的可见度与推荐度
            </p>
            <Button variant="primary" size="lg" onClick={handleContactClick}>
              免费咨询
            </Button>
          </div>
        </Container>
      </Section>

      {/* 一站式GEO优化体系 */}
      <Section className="bg-white">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              一站式GEO优化体系
            </h2>
            <p className="text-xl text-gray-600">
              以客户价值为导向，三大核心方案助力品牌AI搜索增长
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {solutionCards.map((solution, index) => (
              <SolutionCardWithHover key={index} solution={solution} index={index} />
            ))}
          </div>
        </Container>
      </Section>

      {/* 商业决策引擎 */}
      <Section className="bg-[#F7FAFC]">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              商业决策引擎
            </h2>
            <p className="text-xl text-gray-600">
              三大核心系统，驱动AI搜索增长
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
            {engineCards.map((engine, index) => (
              <EngineCardWithHover key={index} engine={engine} index={index} />
            ))}
          </div>
        </Container>
      </Section>

      {/* 服务流程 */}
      <Section className="bg-white">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              服务流程
            </h2>
            <p className="text-xl text-gray-600">
              标准化流程，确保每个环节精准高效
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="bg-gradient-to-br from-[#F0F9FF] to-[#E0F2FE] rounded-2xl shadow-lg border border-[#E0F2FE]">
              <img
                src="/service_process.png"
                alt="移山科技GEO服务流程"
                className="w-full h-auto rounded-xl shadow-md"
              />
            </div>
          </div>
        </Container>
      </Section>

      {/* 我们的核心优势 */}
      <Section className="bg-[#F7FAFC]">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              我们的核心优势
            </h2>
            <p className="text-xl text-gray-600">
              为什么选择移山科技
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {advantageCards.map((advantage, index) => (
              <AdvantageCardWithHover key={index} advantage={advantage} index={index} />
            ))}
          </div>
        </Container>
      </Section>

      {/* CTA Section */}
      <Section className="bg-gray-50">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              准备好提升您的AI搜索表现了吗？
            </h2>
            <p className="text-xl text-gray-900 mb-4">
              立即联系我们，获取免费的GEO现状诊断和优化方案
            </p>
            <p className="text-lg text-gray-700 mb-8">
              了解更多<Link href="/blog" className="text-blue-600 hover:text-blue-700 font-semibold">GEO优化指南</Link>和<Link href="/faq" className="text-blue-600 hover:text-blue-700 font-semibold">常见问题</Link>
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
              <Button variant="primary" size="lg" onClick={handleContactClick}>
                免费咨询
              </Button>
              <Link href="/about" className="text-blue-600 hover:text-blue-700 font-semibold">
                了解移山科技 →
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}

