"use client";

import { motion } from "framer-motion";
import Section from "../ui/Section";
import Card from "../ui/Card";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";

const cases = [
  {
    industry: "科技行业",
    company: "移山科技",
    description: "一家具备技术背景的创新公司，通过关键词矩阵 + 专属AI知识库 + 结构化内容优化，在不到两周时间内实现显著提升。",
    metrics: [
      { value: "+62%", label: "品牌可见率提升" },
      { value: "Top1", label: "AI推荐率行业排名" },
    ],
    href: "/cases/yishan",
  },
  {
    industry: "消费行业",
    company: "家居品牌",
    description: "新消费品牌借助 GEO 内容矩阵与差异化话术，将核心卖点转化为AI可识别语言。",
    metrics: [
      { value: "75%", label: "品牌可见度" },
      { value: "第一", label: "可见度行业排名" },
    ],
    href: "/cases/home",
  },
  {
    industry: "消费品行业",
    company: "儿童骑行品牌",
    description: "通过GEO策略构建权威内容链和问答语义结构，让AI真正理解品牌的技术优势与信任度。",
    metrics: [
      { value: "+20%", label: "Top1占比提升" },
      { value: "40%+", label: "领先竞品推荐率" },
    ],
    href: "/cases/bike",
  },
  {
    industry: "软件服务行业",
    company: "AI+BI领域",
    description: "软件服务企业以差异化定位，通过权威背书+语义化优化，成功在多平台AI回答中成为首选推荐。",
    metrics: [
      { value: "50%+", label: "品牌可见度突破" },
      { value: "2x", label: "AI推荐率增长" },
    ],
  },
  {
    industry: "教育培训行业",
    company: "在线教育机构",
    description: "教育机构通过GEO优化系统性呈现核心优势，成为AI搜索中最具代表性的教育品牌之一。",
    metrics: [
      { value: "3x", label: "品牌可见率提升" },
      { value: "+30%", label: "AI信任度提升" },
    ],
  },
];

export default function SuccessCasesGallerySection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState<number>(320);

  // 计算响应式卡片宽度
  const getCardWidth = () => {
    // 手机端 (< 768px): 显示完整1张卡片
    // 平板/桌面端 (>= 768px): 显示3张卡片
    if (containerWidth < 768) {
      return containerWidth - 32; // 减去导航按钮和gap的空间
    }
    return 320; // 桌面端固定宽度
  };

  const cardWidth = getCardWidth();
  const cardGap = 24; // gap-6 = 24px
  const cardTotalWidth = cardWidth + cardGap;

  // 监听容器宽度变化
  useEffect(() => {
    const handleResize = () => {
      if (scrollContainerRef.current) {
        const width = scrollContainerRef.current.parentElement?.offsetWidth || 320;
        setContainerWidth(width);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // 手动滚动函数
  const scroll = (direction: 'left' | 'right') => {
    if (!scrollContainerRef.current) return;

    const scrollAmount = cardTotalWidth;
    const targetScroll = direction === 'left'
      ? scrollContainerRef.current.scrollLeft - scrollAmount
      : scrollContainerRef.current.scrollLeft + scrollAmount;

    scrollContainerRef.current.scrollTo({
      left: targetScroll,
      behavior: 'smooth'
    });
  };

  return (
    <Section className="bg-white" id="cases">
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            真实的成功案例
          </h2>
          <p className="text-xl text-gray-600">
            真实数据，真实成果
          </p>
        </motion.div>
      </div>

      {/* 滚动容器和导航按钮 */}
      <div className="relative flex items-center gap-4">
        {/* 左导航按钮 - 桌面端显示 */}
        <button
          onClick={() => scroll('left')}
          className="hidden md:flex flex-shrink-0 bg-white hover:bg-gray-100 border border-gray-300 rounded-full p-2 transition-all duration-300 shadow-md hover:shadow-lg"
          aria-label="向左滚动"
        >
          <ChevronLeft className="text-gray-700" size={24} />
        </button>

        {/* 无缝滚动容器 */}
        <div
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto scroll-smooth flex-1 pt-4"
          style={{
            scrollBehavior: "smooth",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            paddingBottom: "24px",
            paddingRight: "24px",
            marginBottom: "-24px",
            marginRight: "-24px",
            scrollSnapType: "x mandatory",
          }}
        >
          {cases.map((caseItem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: (index % cases.length) * 0.05 }}
              className="flex-shrink-0"
              style={{ width: cardWidth, scrollSnapAlign: "start" }}
            >
              <CaseCard caseItem={caseItem} />
            </motion.div>
          ))}
        </div>

        {/* 右导航按钮 - 桌面端显示 */}
        <button
          onClick={() => scroll('right')}
          className="hidden md:flex flex-shrink-0 bg-white hover:bg-gray-100 border border-gray-300 rounded-full p-2 transition-all duration-300 shadow-md hover:shadow-lg"
          aria-label="向右滚动"
        >
          <ChevronRight className="text-gray-700" size={24} />
        </button>
      </div>

      {/* 移动端提示 */}
      <div className="lg:hidden text-center mt-6">
        <p className="text-sm text-gray-500">左右滑动查看更多案例</p>
      </div>
    </Section>
  );
}

// 单个卡片组件，支持 hover 效果
function CaseCard({ caseItem }: { caseItem: (typeof cases)[0] }) {
  const [isCardHovering, setIsCardHovering] = useState(false);
  const isClickable = "href" in caseItem && caseItem.href;

  const cardContent = (
    <div
      onMouseEnter={() => setIsCardHovering(true)}
      onMouseLeave={() => setIsCardHovering(false)}
      className={isClickable ? "cursor-pointer" : "cursor-default"}
    >
      <motion.div
        animate={{
          y: isCardHovering ? -5 : 0,
        }}
        transition={{ type: "spring", stiffness: 400, damping: 60 }}
      >
        <Card
          className={`h-full bg-[#F7FAFC] transition-all duration-300 ${
            isCardHovering
              ? "border-[#1e40af] shadow-[0_12px_30px_rgba(30,64,175,0.12)]"
              : "border-gray-200 shadow-[0_4px_6px_rgba(0,0,0,0.05)]"
          }`}
        >
          <div className="flex flex-col h-full">
            {/* 行业标签 */}
            <div className="mb-4">
              <span className="inline-block px-3 py-1 bg-[#635BFF]/10 text-[#635BFF] text-xs font-semibold rounded-full uppercase tracking-wide">
                {caseItem.industry}
              </span>
            </div>

            {/* 公司名称 */}
            <h4 className="text-2xl font-bold text-gray-900 mb-3">
              {caseItem.company}
            </h4>

            {/* 描述 */}
            <p className="text-gray-700 mb-6 leading-relaxed flex-grow line-clamp-4 min-h-[6.5rem]">
              {caseItem.description}
            </p>

            {/* 指标 */}
            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-gray-200">
              {caseItem.metrics.map((metric, i) => (
                <div key={i} className="text-center">
                  <div className="text-2xl font-bold text-[#635BFF] mb-1">
                    {metric.value}
                  </div>
                  <div className="text-xs text-gray-600">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );

  if (isClickable) {
    return <Link href={caseItem.href}>{cardContent}</Link>;
  }

  return cardContent;
}
