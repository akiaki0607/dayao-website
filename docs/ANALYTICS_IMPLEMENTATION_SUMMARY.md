# 百度统计全面埋点实施总结

## 📋 实施概况

本次实施为移山科技官网添加了完整的百度统计（Baidu Tongji）埋点系统，实现了全面的用户行为追踪。

**实施日期**: 2025-11-06  
**覆盖范围**: 页面浏览、按钮点击、表单提交、滚动深度  
**技术栈**: Next.js 15 App Router + TypeScript + 百度统计 API

---

## 🎯 实施目标

1. ✅ 追踪所有页面的浏览量（PV）和独立访客（UV）
2. ✅ 追踪关键CTA按钮的点击行为
3. ✅ 追踪联系表单的提交转化
4. ✅ 追踪用户滚动深度（参与度指标）
5. ✅ 支持通过环境变量灵活配置站点ID
6. ✅ 兼容开发和生产环境

---

## 📁 新增/修改文件清单

### 新增文件

| 文件路径 | 说明 |
|---------|------|
| `components/analytics/BaiduAnalyticsTracker.tsx` | 百度统计追踪器主组件（Client Component） |
| `docs/BAIDU_TONGJI_SETUP.md` | 百度统计配置完整指南 |
| `docs/ANALYTICS_TESTING_GUIDE.md` | 埋点测试验证指南 |
| `docs/ANALYTICS_IMPLEMENTATION_SUMMARY.md` | 本文档（实施总结） |

### 修改文件

| 文件路径 | 修改内容 |
|---------|---------|
| `lib/analytics.ts` | 新增百度统计API封装函数 |
| `components/BaiduAnalytics.tsx` | 重构为调用新的Tracker组件 |
| `app/contact/page.tsx` | 添加表单提交追踪 |
| `components/sections/HeroSection.tsx` | 添加Hero区CTA追踪 |
| `components/sections/CTASection.tsx` | 添加底部CTA追踪 |

---

## 🔧 核心功能实现

### 1. 页面浏览追踪（Pageview Tracking）

**实现位置**: `components/analytics/BaiduAnalyticsTracker.tsx` 中的 `PageviewTracker` 组件

**工作原理**:
- 监听 Next.js App Router 的路由变化（`usePathname`, `useSearchParams`）
- 每次路由变化时自动上报页面浏览事件
- 避免重复上报同一URL

**追踪页面**:
- ✅ 首页（`/`）
- ✅ GEO服务页（`/services/geo`）
- ✅ 案例页（`/cases`）
- ✅ 案例详情页（`/cases/[id]`）
- ✅ 博客列表页（`/blog`）
- ✅ 博客文章页（`/blog/[slug]`）
- ✅ 关于页（`/about`）
- ✅ 联系页（`/contact`）

**API调用**:
```typescript
trackPageview(url: string); // 统一封装，同时上报GA和百度统计
```

---

### 2. 事件追踪（Event Tracking）

**实现位置**: `lib/analytics.ts` 中的封装函数

#### 2.1 CTA按钮点击

| 按钮位置 | 按钮文案 | 事件标签 | 实现文件 |
|---------|---------|---------|---------|
| 首页Hero区 | "立即咨询 GEO 专家" | `hero-cta` | `components/sections/HeroSection.tsx` |
| 首页底部CTA区 | "免费咨询方案" | `cta-section` | `components/sections/CTASection.tsx` |

**API调用**:
```typescript
trackCTAClick(location: string);
// 内部调用: trackEvent('CTA', 'click', location)
```

**百度统计上报格式**:
```javascript
window._hmt.push(['_trackEvent', 'CTA', 'click', 'hero-cta', 0]);
```

#### 2.2 表单提交

| 表单类型 | 追踪时机 | 追踪数据 | 实现文件 |
|---------|---------|---------|---------|
| 联系表单 | 提交成功后 | 公司名称 | `app/contact/page.tsx` |

**API调用**:
```typescript
trackContactFormSubmit(companyName: string);
// 内部调用: trackEvent('Contact Form', 'submit', companyName)
```

**百度统计上报格式**:
```javascript
window._hmt.push(['_trackEvent', 'Contact Form', 'submit', '移山科技', 0]);
```

---

### 3. 滚动深度追踪（Scroll Depth Tracking）

**实现位置**: `components/analytics/BaiduAnalyticsTracker.tsx` 中的 `ScrollDepthTracker` 组件

**追踪阈值**:
- ✅ 25% - 用户滚动到页面1/4位置
- ✅ 50% - 用户滚动到页面1/2位置
- ✅ 75% - 用户滚动到页面3/4位置
- ✅ 100% - 用户滚动到页面底部

**技术细节**:
- 使用 `window.scrollY` 和 `document.documentElement.scrollHeight` 计算滚动百分比
- 防抖处理（150ms），避免频繁触发
- 每个阈值只上报一次（使用 `Set` 记录已上报的阈值）
- 切换页面后自动重置追踪状态

**API调用**:
```typescript
trackScrollDepth(depth: number);
// 内部调用: baiduScrollDepth(depth)
```

**百度统计上报格式**:
```javascript
window._hmt.push(['_trackEvent', 'Scroll', 'depth', '25%', 25]);
window._hmt.push(['_trackEvent', 'Scroll', 'depth', '50%', 50]);
window._hmt.push(['_trackEvent', 'Scroll', 'depth', '75%', 75]);
window._hmt.push(['_trackEvent', 'Scroll', 'depth', '100%', 100]);
```

---

## 🗂️ 代码架构

### 分层设计

```
┌─────────────────────────────────────────────────┐
│  业务组件层（Business Components）               │
│  - HeroSection, CTASection, ContactPage         │
│  - 调用业务封装函数（trackCTAClick等）           │
└────────────────┬────────────────────────────────┘
                 │
┌────────────────▼────────────────────────────────┐
│  业务封装层（Business Analytics Functions）      │
│  - trackCTAClick, trackContactFormSubmit       │
│  - 提供语义化的追踪函数                          │
└────────────────┬────────────────────────────────┘
                 │
┌────────────────▼────────────────────────────────┐
│  统一追踪层（Unified Tracking Functions）        │
│  - trackEvent, trackPageview                   │
│  - 同时上报 Google Analytics 和百度统计          │
└────────────┬───────────────┬────────────────────┘
             │               │
    ┌────────▼──────┐  ┌────▼──────────┐
    │ Google Analytics│  │ Baidu Tongji  │
    │  - pageview()   │  │ - baiduPageview()│
    │  - event()      │  │ - baiduEvent()   │
    └─────────────────┘  └─────────────────┘
```

### 关键组件说明

#### 1. `lib/analytics.ts`

**职责**: 提供统一的追踪API，封装GA和百度统计的底层调用

**导出函数**:
```typescript
// 统一追踪函数（同时上报两个平台）
export const trackEvent(category, action, label?, value?)
export const trackPageview(url)
export const trackScrollDepth(depth)

// 百度统计专用函数
export const baiduPageview(url)
export const baiduEvent(category, action, label?, value?)
export const baiduScrollDepth(depth)

// 业务场景封装
export const trackContactFormSubmit(company)
export const trackBlogView(slug)
export const trackCaseStudyView(id)
export const trackCTAClick(location)
export const trackButtonClick(buttonName, location)
export const trackDownload(fileName, location)
```

#### 2. `components/analytics/BaiduAnalyticsTracker.tsx`

**职责**: 注入百度统计脚本，监听路由变化和滚动事件

**子组件**:
- `PageviewTracker`: 监听路由变化，自动上报PV
- `ScrollDepthTracker`: 监听滚动事件，自动上报滚动深度

**特性**:
- Client Component（使用 `"use client"` 标记）
- 条件渲染（只在配置了 `NEXT_PUBLIC_BAIDU_TONGJI_ID` 时渲染）
- 使用 `Suspense` 包裹避免 SSR 错误
- 使用 `<script>` 标签直接注入初始化代码

---

## 🔐 环境变量配置

### 开发环境

在项目根目录的 `.env.local` 文件中添加：

```bash
# 百度统计站点ID
NEXT_PUBLIC_BAIDU_TONGJI_ID=71a2f74c8e1abbc3cca5bac1483d1cc0
```

### 生产环境（Vercel）

在 Vercel 项目设置中添加环境变量：

- **Name**: `NEXT_PUBLIC_BAIDU_TONGJI_ID`
- **Value**: `你的生产站点ID`
- **Environment**: ☑ Production ☑ Preview ☑ Development

---

## 📊 数据查看

### 百度统计后台

1. 登录 [百度统计官网](https://tongji.baidu.com/)
2. 选择对应网站

### 关键报表

| 报表类型 | 查看路径 | 说明 |
|---------|---------|------|
| **实时访客** | 左侧菜单 → 实时访客 | 查看当前在线用户和实时访问记录 |
| **页面浏览** | 趋势分析 → 页面分析 | 查看各页面的PV、UV、停留时间 |
| **事件追踪** | 定制分析 → 事件追踪 | 查看自定义事件（CTA点击、表单提交等） |
| **访问路径** | 流量分析 → 受访页面 | 查看用户访问路径和流转率 |
| **转化漏斗** | 定制分析 → 漏斗分析 | 设置转化目标，分析转化率 |

---

## 🎨 最佳实践

### 1. 命名规范

**事件标签（Label）命名**:
- ✅ 使用 kebab-case: `hero-cta`, `cta-section`
- ✅ 使用英文或拼音，避免中文
- ✅ 语义化: 一眼能看出位置和功能
- ❌ 避免: `button1`, `click_here`, `测试按钮`

**事件类别（Category）命名**:
- ✅ 首字母大写: `CTA`, `Contact Form`, `Scroll`
- ✅ 使用统一的分类: Button, Form, Download, Engagement
- ❌ 避免: `button`, `form1`, `test`

### 2. 何时追踪

**应该追踪**:
- ✅ 核心转化动作（提交表单、点击咨询）
- ✅ 关键路径节点（访问定价页、查看案例）
- ✅ 用户参与度指标（滚动深度、视频播放）
- ✅ 重要资源下载（白皮书、报告）

**不应追踪**:
- ❌ 每一个小交互（悬停、鼠标移动）
- ❌ 纯装饰性的元素点击
- ❌ 内部测试/调试动作

### 3. 性能优化

**避免频繁上报**:
```typescript
// ✅ 好的做法：防抖处理
const debouncedHandleScroll = () => {
  clearTimeout(timeoutId);
  timeoutId = setTimeout(handleScroll, 150);
};

// ❌ 坏的做法：每次滚动都上报
window.addEventListener('scroll', () => {
  trackScrollDepth(getScrollPercent());
});
```

**避免阻塞渲染**:
```tsx
// ✅ 好的做法：使用 Suspense
<Suspense fallback={null}>
  <PageviewTracker />
</Suspense>

// ❌ 坏的做法：直接在组件中处理
```

---

## 🧪 测试验证

详细的测试步骤请参考：[ANALYTICS_TESTING_GUIDE.md](./ANALYTICS_TESTING_GUIDE.md)

**快速验证清单**:
- [ ] Console 中 `window._hmt` 存在
- [ ] Network 中看到 `hm.baidu.com/hm.js` 请求
- [ ] 切换路由时看到 `hm.gif` 请求
- [ ] 点击CTA按钮触发事件
- [ ] 提交表单触发事件
- [ ] 滚动页面触发深度追踪
- [ ] 百度统计后台能看到数据

---

## 🚀 后续优化方向

### 短期（1-2周）

1. **补充更多业务事件**:
   - 添加"下载诊断报告"按钮追踪
   - 添加"查看案例详情"追踪
   - 添加"阅读博客文章"追踪

2. **添加自定义维度**:
   - 用户来源渠道（广告、搜索、直接访问）
   - 访问设备类型（PC、移动、平板）
   - 用户行为标签（高意向、低意向）

3. **设置转化漏斗**:
   - 首页访问 → GEO服务页 → 联系表单 → 提交成功
   - 监控各步骤转化率

### 中期（1-2月）

1. **添加热力图分析**:
   - 集成百度统计的热力图功能
   - 分析用户点击热区

2. **A/B测试支持**:
   - 为不同CTA文案添加追踪标识
   - 对比不同版本的转化率

3. **自动化报表**:
   - 定期生成数据分析报表
   - 邮件通知关键指标异常

### 长期（3-6月）

1. **用户行为分析**:
   - 建立用户画像
   - 预测用户转化概率

2. **归因分析**:
   - 多渠道归因模型
   - 计算各渠道ROI

3. **智能推荐**:
   - 基于用户行为推荐内容
   - 个性化CTA展示

---

## 📚 相关文档

- [百度统计配置指南](./BAIDU_TONGJI_SETUP.md) - 如何获取站点ID并配置
- [埋点测试指南](./ANALYTICS_TESTING_GUIDE.md) - 完整的测试验证流程
- [百度统计官方文档](https://tongji.baidu.com/web/help/) - API参考

---

## 👥 联系方式

**技术支持**: 参考项目 README.md

**百度统计客服**: 登录百度统计后台查看

---

**文档版本**: 1.0  
**最后更新**: 2025-11-06  
**维护人员**: 移山科技开发团队

