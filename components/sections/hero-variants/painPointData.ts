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
    title: "AI搜索品牌曝光",
    cta: "立即诊断"
  },
  {
    id: 2,
    icon: TrendingUp,
    iconColor: "text-orange-500",
    bgColor: "bg-orange-500/10",
    title: "竞品数据对比",
    cta: "查看报告"
  },
  {
    id: 3,
    icon: Target,
    iconColor: "text-purple-500",
    bgColor: "bg-purple-500/10",
    title: "3步提升排名",
    cta: "获取方案"
  }
];



