import { Search, TrendingUp, Target, LucideIcon } from "lucide-react";

export interface PainPointCard {
  id: number;
  icon: LucideIcon;
  iconColor: string;
  bgColor: string;
  title: string;
  cta: string;
}

export const painPointCards: PainPointCard[] = [
  {
    id: 1,
    icon: Search,
    iconColor: "text-blue-500",
    bgColor: "bg-blue-500/10",
    title: "您的品牌在 AI 搜索里有曝光吗？",
    cta: "诊断报告 10 秒知晓"
  },
  {
    id: 2,
    icon: TrendingUp,
    iconColor: "text-orange-500",
    bgColor: "bg-orange-500/10",
    title: "竞品靠 AI 搜索抢了多少客户？",
    cta: "领报告看数据对比"
  },
  {
    id: 3,
    icon: Target,
    iconColor: "text-purple-500",
    bgColor: "bg-purple-500/10",
    title: "如何 3 步拉升 AI 搜索排名？",
    cta: "行业TOP3留资秘籍告诉您答案"
  }
];



