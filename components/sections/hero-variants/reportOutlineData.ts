export interface ReportSection {
  id: number;
  title: string;
  iconType: string;
  iconColor: string;
  description: string;
}

export const reportOutlineData: ReportSection[] = [
  {
    id: 1,
    title: "模块1: 分析说明",
    iconType: "document",
    iconColor: "text-indigo-500",
    description: "数据概况与指标定义",
  },
  {
    id: 2,
    title: "模块2: 数据总览",
    iconType: "chart",
    iconColor: "text-emerald-500",
    description: "核心指标与平台表现",
  },
  {
    id: 3,
    title: "模块3: 竞品分析",
    iconType: "users",
    iconColor: "text-violet-500",
    description: "竞争态势与对比分析",
  },
  {
    id: 4,
    title: "模块4: 平台分析",
    iconType: "desktop",
    iconColor: "text-orange-500",
    description: "AI平台表现分析",
  },
  {
    id: 5,
    title: "模块5: 信源分析",
    iconType: "database",
    iconColor: "text-rose-500",
    description: "信源平台分布分析",
  },
  {
    id: 6,
    title: "模块6: 策略建议",
    iconType: "lightbulb",
    iconColor: "text-amber-500",
    description: "优化策略与实施路径",
  }
];


