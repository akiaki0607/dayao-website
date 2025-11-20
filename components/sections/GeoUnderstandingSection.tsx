"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Section from "../ui/Section";
import Card from "../ui/Card";
import { Target, Globe, TrendingUp, ArrowRight } from "lucide-react";
import { navigateToContactForm } from "@/lib/utils";
import { trackCTAClick } from "@/lib/analytics";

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
      "分析AI推荐与用户行为",
      "优化内容与产品展示",
      "实现可持续增长与复购",
    ],
  },
];

function CardWithMouseEffect({ solution, index }: { solution: (typeof solutionCards)[0]; index: number }) {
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
          className={`h-full flex flex-col bg-white transition-all duration-300 ${
            isHovering
              ? "border-[#1e40af] shadow-[0_20px_40px_rgba(30,64,175,0.15)]"
              : "border-gray-200 shadow-[0_10px_25px_rgba(99,91,255,0.1)]"
          }`}
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-xl bg-[#635BFF]/10 flex items-center justify-center flex-shrink-0">
              <IconComponent className="text-[#635BFF]" size={24} />
            </div>
            <h3 className="text-xl font-bold text-gray-900">
              {solution.title}
            </h3>
          </div>

          <p className="text-gray-600 mb-6 leading-relaxed flex-grow">
            {solution.description}
          </p>

          <ul className="space-y-3">
            {solution.features.map((feature, i) => (
              <li
                key={i}
                className="flex items-start gap-3 text-gray-700"
              >
                <span className="text-[#635BFF] font-bold text-lg mt-0.5 flex-shrink-0">
                  ✓
                </span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </Card>
      </motion.div>
    </motion.div>
  );
}

export default function GeoUnderstandingSection() {
  const router = useRouter();

  const handleCtaClick = () => {
    trackCTAClick('geo-understanding-section');
    navigateToContactForm(router, 'geo-understanding-section');
  };

  return (
    <Section className="bg-[#F7FAFC]">
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            从被AI看到，到被用户信任
          </h2>
          <p className="text-xl text-gray-600">
            一站式GEO优化体系
          </p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 auto-rows-fr">
        {solutionCards.map((solution, index) => (
          <CardWithMouseEffect key={index} solution={solution} index={index} />
        ))}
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
            onClick={handleCtaClick}
            className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-3 text-base font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all inline-flex items-center gap-2 group"
          >
            了解我的专属GEO方案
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
