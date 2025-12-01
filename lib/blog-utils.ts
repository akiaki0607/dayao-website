// 博客分类色彩映射系统
export const categoryColors = {
  '行业洞察': {
    bg: 'bg-sky-50',
    text: 'text-sky-600',
    border: 'border-sky-200',
    badge: 'bg-sky-100 text-sky-700 border-sky-200',
  },
  '趋势报告': {
    bg: 'bg-emerald-50',
    text: 'text-emerald-600',
    border: 'border-emerald-200',
    badge: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  },
  '实战指南': {
    bg: 'bg-amber-50',
    text: 'text-amber-600',
    border: 'border-amber-200',
    badge: 'bg-amber-100 text-amber-700 border-amber-200',
  },
  '优化技巧': {
    bg: 'bg-violet-50',
    text: 'text-violet-600',
    border: 'border-violet-200',
    badge: 'bg-violet-100 text-violet-700 border-violet-200',
  },
  '内容营销': {
    bg: 'bg-rose-50',
    text: 'text-rose-600',
    border: 'border-rose-200',
    badge: 'bg-rose-100 text-rose-700 border-rose-200',
  },
  '数据分析': {
    bg: 'bg-indigo-50',
    text: 'text-indigo-600',
    border: 'border-indigo-200',
    badge: 'bg-indigo-100 text-indigo-700 border-indigo-200',
  },
  '案例分析': {
    bg: 'bg-orange-50',
    text: 'text-orange-600',
    border: 'border-orange-200',
    badge: 'bg-orange-100 text-orange-700 border-orange-200',
  },
  '用户研究': {
    bg: 'bg-teal-50',
    text: 'text-teal-600',
    border: 'border-teal-200',
    badge: 'bg-teal-100 text-teal-700 border-teal-200',
  },
  'GEO基础': {
    bg: 'bg-blue-50',
    text: 'text-blue-600',
    border: 'border-blue-200',
    badge: 'bg-blue-100 text-blue-700 border-blue-200',
  },
  '行业趋势': {
    bg: 'bg-purple-50',
    text: 'text-purple-600',
    border: 'border-purple-200',
    badge: 'bg-purple-100 text-purple-700 border-purple-200',
  },
} as const;

// 获取分类样式(带默认值)
export function getCategoryStyles(category: string) {
  return categoryColors[category as keyof typeof categoryColors] || {
    bg: 'bg-gray-50',
    text: 'text-gray-600',
    border: 'border-gray-200',
    badge: 'bg-gray-100 text-gray-700 border-gray-200',
  };
}

// 获取分类图标名称(用于lucide-react图标)
export function getCategoryIconName(category: string): string {
  const iconNames = {
    '行业洞察': 'TrendingUp',
    '趋势报告': 'BarChart3',
    '实战指南': 'Target',
    '优化技巧': 'Lightbulb',
    '内容营销': 'PenTool',
    '数据分析': 'LineChart',
    '案例分析': 'FileText',
    '用户研究': 'Users',
    'GEO基础': 'BookOpen',
    '行业趋势': 'Rocket',
  } as const;

  return iconNames[category as keyof typeof iconNames] || 'FileText';
}

// 获取分类图标(emoji - 保留用于fallback)
export function getCategoryIcon(category: string) {
  const icons = {
    '行业洞察': '🔍',
    '趋势报告': '📊',
    '实战指南': '🎯',
    '优化技巧': '💡',
    '内容营销': '✍️',
    '数据分析': '📈',
    '案例分析': '📋',
    '用户研究': '👥',
    'GEO基础': '📚',
    '行业趋势': '🚀',
  } as const;

  return icons[category as keyof typeof icons] || '📝';
}

// 获取分类渐变背景(用于卡片占位符)
export function getCategoryGradient(category: string) {
  const gradients = {
    '行业洞察': 'from-sky-100 to-sky-200',
    '趋势报告': 'from-emerald-100 to-emerald-200',
    '实战指南': 'from-amber-100 to-amber-200',
    '优化技巧': 'from-violet-100 to-violet-200',
    '内容营销': 'from-rose-100 to-rose-200',
    '数据分析': 'from-indigo-100 to-indigo-200',
    '案例分析': 'from-orange-100 to-orange-200',
    '用户研究': 'from-teal-100 to-teal-200',
    'GEO基础': 'from-blue-100 to-blue-200',
    '行业趋势': 'from-purple-100 to-purple-200',
  } as const;

  return gradients[category as keyof typeof gradients] || 'from-gray-100 to-gray-200';
}

// 获取分类图标颜色类
export function getCategoryIconColor(category: string): string {
  const colors = {
    '行业洞察': 'text-sky-600',
    '趋势报告': 'text-emerald-600',
    '实战指南': 'text-amber-600',
    '优化技巧': 'text-violet-600',
    '内容营销': 'text-rose-600',
    '数据分析': 'text-indigo-600',
    '案例分析': 'text-orange-600',
    '用户研究': 'text-teal-600',
    'GEO基础': 'text-blue-600',
    '行业趋势': 'text-purple-600',
  } as const;

  return colors[category as keyof typeof colors] || 'text-gray-600';
}


