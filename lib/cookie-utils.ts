/**
 * SEM 参数追踪 Cookie 工具
 * 适用于静态导出的 Next.js 项目
 */

const SEM_COOKIE_NAME = 'sem_tracking';
const COOKIE_EXPIRY_DAYS = 7;

export interface SemParams {
  source?: string;      // 来源
  plan?: string;        // 推广计划
  unit?: string;        // 推广单元
  keyword?: string;     // 关键词
  e_matchtype?: string; // 匹配类型
  e_creative?: string;  // 创意ID
  e_adposition?: string;// 广告位置
  e_pagenum?: string;   // 页码
  e_keywordid?: string; // 关键词ID
  e_keywordid2?: string;// 关键词ID2
  bd_vid?: string;      // 百度访客ID
}

/**
 * 从 URL 提取 SEM 参数
 */
export function extractSemParams(searchParams: URLSearchParams): SemParams | null {
  const params: SemParams = {};
  let hasParams = false;

  // 定义需要捕获的参数列表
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
 * 保存 SEM 参数到 Cookie
 */
export function saveSemParamsToCookie(params: SemParams): void {
  if (typeof window === 'undefined') return;

  const expiryDate = new Date();
  expiryDate.setDate(expiryDate.getDate() + COOKIE_EXPIRY_DAYS);

  document.cookie = `${SEM_COOKIE_NAME}=${encodeURIComponent(JSON.stringify(params))}; expires=${expiryDate.toUTCString()}; path=/; SameSite=Lax`;

  console.log('[SEM Tracking] 参数已保存:', params);
}

/**
 * 从 Cookie 读取 SEM 参数
 */
export function getSemParamsFromCookie(): SemParams | null {
  if (typeof window === 'undefined') return null;

  const cookies = document.cookie.split(';');
  const semCookie = cookies.find(c => c.trim().startsWith(`${SEM_COOKIE_NAME}=`));

  if (!semCookie) return null;

  try {
    const value = semCookie.split('=')[1];
    return JSON.parse(decodeURIComponent(value));
  } catch (e) {
    console.error('[SEM Tracking] Cookie 解析失败:', e);
    return null;
  }
}

/**
 * 清除 SEM 参数 Cookie
 */
export function clearSemCookie(): void {
  if (typeof window === 'undefined') return;

  document.cookie = `${SEM_COOKIE_NAME}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
}

/**
 * 检查 Cookie 是否过期(可选,浏览器会自动处理)
 */
export function isSemCookieExpired(): boolean {
  return getSemParamsFromCookie() === null;
}
