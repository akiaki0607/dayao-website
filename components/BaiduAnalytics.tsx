/**
 * 百度统计组件（兼容旧代码）
 * 脚本注入已移到 RootLayout 的 <head> 中
 * 此组件仅保留事件追踪功能
 */
import BaiduAnalyticsEventTracker from "./analytics/BaiduAnalyticsEventTracker";

export default function BaiduAnalytics() {
  return <BaiduAnalyticsEventTracker />;
}

