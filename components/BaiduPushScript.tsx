"use client";

import { useEffect } from "react";

/**
 * 百度自动推送脚本组件
 * 
 * 使用客户端组件避免 SSR Hydration Error
 * 在客户端挂载后动态插入百度推送脚本
 */
export default function BaiduPushScript() {
  useEffect(() => {
    // 检查是否已经插入过脚本（避免重复）
    if (document.querySelector('script[src*="push.zhanzhang.baidu.com"]') || 
        document.querySelector('script[src*="zz.bdstatic.com/linksubmit"]')) {
      return;
    }

    // 动态创建并插入百度推送脚本
    const bp = document.createElement('script');
    const curProtocol = window.location.protocol.split(':')[0];
    
    if (curProtocol === 'https') {
      bp.src = 'https://zz.bdstatic.com/linksubmit/push.js';
    } else {
      bp.src = 'http://push.zhanzhang.baidu.com/push.js';
    }
    
    bp.async = true;
    
    // 插入到 body 底部
    document.body.appendChild(bp);

    // 清理函数：组件卸载时移除脚本
    return () => {
      if (bp.parentNode) {
        bp.parentNode.removeChild(bp);
      }
    };
  }, []);

  // 不渲染任何可见内容
  return null;
}

