"use client";

import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

/**
 * 错误边界组件
 * 捕获子组件中的 JavaScript 错误并记录这些错误
 */
class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    // 更新 state 使下一次渲染能够显示降级后的 UI
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // 记录错误到控制台
    console.error('Error caught by boundary:', error, errorInfo);

    // 你也可以将错误日志上报给服务器
    if (typeof window !== 'undefined') {
      // 发送到错误追踪服务
      try {
        // 例如: Sentry, LogRocket 等
        console.warn('Error boundary caught:', {
          error: error.toString(),
          errorInfo: errorInfo.componentStack,
          url: window.location.href,
        });
      } catch (e) {
        console.error('Failed to log error:', e);
      }
    }
  }

  render() {
    if (this.state.hasError) {
      // 你可以自定义降级后的 UI 并渲染
      return this.props.fallback || null;
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
