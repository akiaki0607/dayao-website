import { Metadata } from "next";

export const metadata: Metadata = {
  title: "联系我们 - GEO优化专家咨询 | 移山科技",
  description: "联系移山科技：获取专业GEO优化咨询和AI搜索引擎优化方案。北京和西安两地办公，400-990-9800电话咨询，或在线留言预约免费诊断。移山科技致力于帮助企业在AI时代实现品牌增长。",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
