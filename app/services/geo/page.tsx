import { Metadata } from "next";
import GeoServiceContent from "@/components/services/GeoServiceContent";
import { generateBreadcrumbSchema } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "GEO服务 - AI搜索引擎优化解决方案 | 移山科技",
  description:
    "移山科技GEO服务：专业的生成式引擎优化方案，包括AI内容智能生成、GEO搜索优化、数据洞察分析和品牌声誉管理。帮助您的品牌在豆包、DeepSeek、腾讯元宝、Kimi等AI平台快速获得高权重推荐，3个月内品牌提及率提升350%以上。",
  keywords: ["GEO服务", "GEO优化", "AI搜索优化", "GEO优化公司", "GEO优化服务商", "生成式引擎优化", "AI内容生成", "品牌声誉管理"],
};

export default function GEOServicePage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "首页", url: "/" },
    { name: "GEO服务", url: "/services/geo" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <GeoServiceContent />
    </>
  );
}
