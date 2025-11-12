import { Metadata } from "next";

export const metadata: Metadata = {
  title: "观点洞察 - GEO行业知识与趋势分析 | 移山科技",
  description:
    "移山科技博客，分享GEO优化方法、AI搜索趋势、行业洞察和最佳实践。帮助企业了解AI搜索时代的营销策略。",
  keywords: ["GEO博客", "GEO优化", "AI搜索优化", "GEO优化公司", "GEO优化服务商", "AI搜索趋势", "优化方法", "行业洞察", "营销策略"],
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

