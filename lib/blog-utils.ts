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
} as const;

// 获取分类样式（带默认值）
export function getCategoryStyles(category: string) {
  return categoryColors[category as keyof typeof categoryColors] || {
    bg: 'bg-gray-50',
    text: 'text-gray-600',
    border: 'border-gray-200',
    badge: 'bg-gray-100 text-gray-700 border-gray-200',
  };
}

// 获取分类图标（用于占位符）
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
  } as const;
  
  return icons[category as keyof typeof icons] || '📝';
}

// 获取分类渐变背景（用于卡片占位符）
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
  } as const;
  
  return gradients[category as keyof typeof gradients] || 'from-gray-100 to-gray-200';
}

