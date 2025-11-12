import { Metadata } from "next";
import CasesShowcaseSection from "@/components/sections/CasesShowcaseSection";
import CTASection from "@/components/sections/CTASection";
import { generateCollectionPageSchema } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "成功案例 - 真实的GEO优化成果展示 | 移山科技",
  description:
    "查看移山科技为不同行业客户提供的GEO优化案例,包括企业服务、电商零售、在线教育、金融科技等领域的成功实践,了解AI搜索优化如何帮助企业实现增长。",
  keywords: ["GEO案例", "GEO优化", "AI搜索优化", "GEO优化公司", "GEO优化服务商", "AI优化案例", "成功案例", "客户案例", "GEO效果"],
};

export default function CasesPage() {
  const casesCollectionSchema = generateCollectionPageSchema({
    name: "移山科技GEO优化成功案例",
    description: "展示移山科技为不同行业客户提供的GEO优化成功案例",
    url: "/cases",
    items: [
      {
        name: "全球饮料巨头数字化营销升级 - 可口可乐",
        url: "/cases",
        description: "帮助全球第一饮料品牌实现中国市场数字化营销转型,品牌互动率提升245%",
      },
      {
        name: "全球消费品巨头品牌数字化转型实践 - 瑞辉",
        url: "/cases",
        description: "助力全球消费品巨头优化品牌官网体验,用户停留时长增长180%",
      },
      {
        name: "全球食品企业中国市场数字营销策略 - 玛氏",
        url: "/cases",
        description: "为全球食品巨头打造中国市场数字营销解决方案,线索转化率提升320%",
      },
      {
        name: "高端厨电品牌官网重塑与用户体验升级 - 方太",
        url: "/cases",
        description: "帮助中国高端厨电领导者重塑品牌官网,用户咨询量增长156%",
      },
      {
        name: "医疗科技平台数字化获客增长 - 平安医保科技",
        url: "/cases",
        description: "助力平安集团旗下医疗科技平台实现数字化获客突破,注册用户增长280%",
      },
      {
        name: "B2B SaaS企业官网优化与线索转化提升 - 思迈特",
        url: "/cases",
        description: "帮助企业数字化BI软件提升官网线索质量,高质量线索占比提升至65%",
      },
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(casesCollectionSchema) }}
      />
      <div className="pt-20">
        <CasesShowcaseSection />
        <CTASection />
      </div>
    </>
  );
}
