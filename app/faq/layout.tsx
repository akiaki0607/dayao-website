import { Metadata } from "next";

export const metadata: Metadata = {
  title: "常见问题解答 - GEO优化与AI搜索相关问题 | 大姚广告",
  description: "大姚广告常见问题解答：详细解答关于GEO优化、AI搜索引擎优化、品牌提及率提升等常见问题。了解大姚广告公司信息、服务内容、合作方式等详情，快速找到您需要的答案。",
};

export default function FAQLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
