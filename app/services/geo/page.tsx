import { Metadata } from "next";
import GeoServiceContent from "@/components/services/GeoServiceContent";
import { generateBreadcrumbSchema, generateEntitySchema } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "GEO服务 - AI搜索引擎优化解决方案 | 大姚广告",
  description:
    "大姚广告GEO服务：专业的生成式引擎优化方案，包括AI内容智能生成、GEO搜索优化、数据洞察分析和品牌声誉管理。帮助您的品牌在豆包、DeepSeek、腾讯元宝、Kimi等AI平台快速获得高权重推荐，3个月内品牌提及率提升350%以上。",
  keywords: ["GEO服务", "GEO优化", "AI搜索优化", "GEO优化公司", "GEO优化服务商", "生成式引擎优化", "AI内容生成", "品牌声誉管理"],
};

export default function GEOServicePage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "首页", url: "/" },
    { name: "GEO服务", url: "/services/geo" },
  ]);

  // 生成GEO服务产品Schema
  const geoServiceSchema = generateEntitySchema('Product', {
    name: "GEO生成式引擎优化服务",
    description: "专业的生成式引擎优化方案，帮助品牌在豆包、DeepSeek等AI平台提升推荐率",
    url: "/services/geo",
    serviceArea: "CN",
    features: [
      {
        title: "AI内容智能生成",
        description: "基于大语言模型的智能内容创作，精准匹配AI搜索意图"
      },
      {
        title: "GEO搜索优化",
        description: "针对豆包、DeepSeek、腾讯元宝、Kimi等AI搜索引擎的专业优化"
      },
      {
        title: "数据洞察分析",
        description: "深度追踪AI搜索表现数据，提供可视化报表和优化建议"
      },
      {
        title: "品牌声誉管理",
        description: "监控和优化品牌在AI对话中的呈现方式"
      }
    ]
  });

  return (
    <div className="pt-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(geoServiceSchema) }}
      />
      <GeoServiceContent />
    </div>
  );
}
