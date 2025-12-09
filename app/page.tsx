import { Metadata } from "next";
import HeroSection from "@/components/sections/HeroSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import CTASection from "@/components/sections/CTASection";
import GeoUnderstandingSection from "@/components/sections/GeoUnderstandingSection";
import BusinessObjectivesSection from "@/components/sections/BusinessObjectivesSection";
import IndustrySelectionsSection from "@/components/sections/IndustrySelectionsSection";
import SuccessCasesGallerySection from "@/components/sections/SuccessCasesGallerySection";
import { generateWebSiteSchema, generateBreadcrumbSchema, generateEntitySchema } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "GEO优化服务 - AI搜索引擎优化 | 移山科技",
  description: "移山科技是中国领先的GEO(生成式引擎优化)服务商，专业提供AI搜索优化方案。帮助企业在豆包、DeepSeek、Kimi等AI平台提升品牌曝光率，3个月内平均增长350%。立即咨询获取免费GEO诊断报告。",
};

export default function HomePage() {
  const websiteSchema = generateWebSiteSchema();

  // 首页导航面包屑 - 推荐关键页面给搜索引擎
  const navigationSchema = generateBreadcrumbSchema([
    { name: "首页", url: "/" },
    { name: "GEO服务", url: "/services/geo" },
    { name: "观点洞察", url: "/blog" },
    { name: "免费咨询", url: "/contact" }
  ]);

  // 生成组织/品牌Schema
  const organizationSchema = generateEntitySchema('Organization', {
    name: "移山科技",
    alternateName: "北京移山科技|西安移山科技|移山文化",
    description: "中国领先的GEO(生成式引擎优化)服务商，专注于帮助企业在AI搜索时代实现品牌增长"
  });

  return (
    <div className="pt-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(navigationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <HeroSection />
      {/* <CasesShowcaseSection /> */}
      <GeoUnderstandingSection />
      <IndustrySelectionsSection />
      <BusinessObjectivesSection />
      <SuccessCasesGallerySection />
      <TestimonialsSection />
      <CTASection />

      {/* 页面底部公司简介文本块（SEO优化 - 品牌词密度增强） */}

    </div>
  );
}

