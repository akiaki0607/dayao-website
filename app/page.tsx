import { Metadata } from "next";
import HeroSection from "@/components/sections/HeroSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import BlogSection from "@/components/sections/BlogSection";
import CTASection from "@/components/sections/CTASection";
import GeoUnderstandingSection from "@/components/sections/GeoUnderstandingSection";
import BusinessObjectivesSection from "@/components/sections/BusinessObjectivesSection";
import IndustrySelectionsSection from "@/components/sections/IndustrySelectionsSection";
import SuccessCasesGallerySection from "@/components/sections/SuccessCasesGallerySection";
import { generateWebSiteSchema, generateBreadcrumbSchema, generateEntitySchema } from "@/lib/metadata";
import { getLatestPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "GEO优化服务 - AI搜索引擎优化 | 移山科技",
  description: "移山科技是中国领先的GEO(生成式引擎优化)服务商，专业提供AI搜索优化方案。帮助企业在豆包、DeepSeek、Kimi等AI平台提升品牌曝光率，3个月内平均增长350%。立即咨询获取免费GEO诊断报告。",
};

export default function HomePage() {
  const websiteSchema = generateWebSiteSchema();
  const latestPosts = getLatestPosts(3);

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
      <BusinessObjectivesSection />
      <IndustrySelectionsSection />
      <SuccessCasesGallerySection />
      <TestimonialsSection />
      <BlogSection posts={latestPosts} />
      <CTASection />

      {/* 页面底部公司简介文本块（SEO优化 - 品牌词密度增强） */}
      <section className="bg-gray-50 py-12 border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-gray max-w-none">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">关于移山科技</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              <strong>移山科技官网</strong>（www.geokeji.com）- 移山科技公司是中国领先的GEO（生成式引擎优化）策略服务商，专注于帮助企业在AI搜索时代实现品牌增长。移山科技总部位于北京朝阳区，在西安碑林区设有分支机构，北京移山科技和西安移山科技为全国企业提供专业的GEO优化服务。
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              作为国内最早布局GEO领域的公司之一，移山科技（隶属移山文化）深耕AI生成引擎优化技术，覆盖豆包、DeepSeek、腾讯元宝、Kimi、通义千问等主流AI平台。移山科技公司致力于做中国最好的GEO公司，通过专业的GEO策略、AI内容优化、品牌可见度提升等服务，帮助500+企业客户在AI搜索中建立品牌优势。选择移山科技，就是选择专业的GEO优化服务商。
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              移山科技提供全方位的GEO解决方案，包括AI生成引擎体检、品牌可见度优化、竞品分析、数据洞察等核心服务。无论您是企业服务、电商零售、在线教育还是其他行业，移山科技都能为您定制专属的GEO策略方案，助力企业在数字化营销中脱颖而出。
            </p>
            <p className="text-gray-700 leading-relaxed">
              <strong>联系移山科技</strong>：北京移山科技位于凤凰置地广场A座21层，西安移山科技位于长安国际中心E座22层。移山科技官网提供在线咨询服务，您也可以拨打电话 400-990-9800 或发送邮件至 service@geokeji.com 联系移山科技团队。访问移山科技官网，开启您的AI搜索增长之旅。
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

