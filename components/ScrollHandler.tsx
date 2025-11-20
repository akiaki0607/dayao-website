"use client";

import { useScrollToHash } from '@/hooks/useScrollToHash';

/**
 * 全局滚动处理组件
 * 自动处理页面中的锚点滚动
 */
export default function ScrollHandler() {
  useScrollToHash();
  return null;
}
