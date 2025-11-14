"use client";

import { useEffect } from 'react';

interface SemParams {
  source?: string;
  plan?: string;
  unit?: string;
  keyword?: string;
  e_matchtype?: string;
  e_creative?: string;
  e_adposition?: string;
  e_pagenum?: string;
  e_keywordid?: string;
  e_keywordid2?: string;
  bd_vid?: string;
}

declare global {
  interface Window {
    _hmt?: Array<Array<string | number>>;
  }
}

/**
 * 从 URL 提取 SEM 参数
 */
function extractSemParams(searchParams: URLSearchParams): SemParams | null {
  const params: SemParams = {};
  let hasParams = false;

  const semParamKeys: (keyof SemParams)[] = [
    'source', 'plan', 'unit', 'keyword',
    'e_matchtype', 'e_creative', 'e_adposition',
    'e_pagenum', 'e_keywordid', 'e_keywordid2', 'bd_vid'
  ];

  semParamKeys.forEach(key => {
    const value = searchParams.get(key);
    if (value) {
      params[key] = value;
      hasParams = true;
    }
  });

  return hasParams ? params : null;
}

/**
 * SEM 参数捕获组件
 * 在应用根布局中使用,自动捕获并保存 URL 中的 SEM 参数
 */
export default function SemParamsCapture() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const searchParams = new URLSearchParams(window.location.search);
    const semParams = extractSemParams(searchParams);

    if (semParams) {
      // 保存到 Cookie
      const expiryDate = new Date();
      expiryDate.setDate(expiryDate.getDate() + 7);
      document.cookie = `sem_tracking=${encodeURIComponent(JSON.stringify(semParams))}; expires=${expiryDate.toUTCString()}; path=/; SameSite=Lax`;


      // 可选:上报到百度统计
      if (window._hmt) {
        window._hmt.push([
          '_trackEvent',
          'SEM',
          'landing',
          semParams.keyword || 'unknown',
          1
        ]);
      }
    }
  }, []);

  return null; // 不渲染任何UI
}
