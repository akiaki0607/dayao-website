# 百度统计埋点测试指南

## 测试前准备

### 1. 确认环境变量已配置

检查 `.env.local` 文件包含：

```bash
NEXT_PUBLIC_BAIDU_TONGJI_ID=你的站点ID
```

### 2. 启动开发服务器

```bash
npm run dev
```

访问: `http://localhost:3000`

---

## 测试清单

### ✅ 第一步：基础功能验证

#### 1.1 验证脚本加载

1. 打开浏览器开发者工具（F12）
2. 切换到 **Console** 标签
3. 输入以下命令：

```javascript
console.log(window._hmt);
```

**预期结果**: 
- ✅ 应该看到一个数组对象（如 `[]` 或包含数据的数组）
- ❌ 如果显示 `undefined`，说明脚本未加载

#### 1.2 验证网络请求

1. 打开开发者工具 → **Network** 标签
2. 在过滤器中输入 `hm.baidu.com` 或 `hm.gif`
3. 刷新页面

**预期结果**:
- ✅ 应该看到对 `hm.baidu.com/hm.js?xxxxx` 的请求
- ✅ 状态码应该是 `200`
- ✅ 可能还会看到 `hm.gif` 的请求（数据上报）

---

### ✅ 第二步：页面浏览（PV）追踪测试

| 页面 | 路径 | 测试步骤 | 预期行为 |
|------|------|---------|---------|
| **首页** | `/` | 1. 访问首页<br/>2. 查看Network标签 | 应看到 `hm.gif` 请求 |
| **GEO服务页** | `/services/geo` | 1. 点击导航栏"GEO服务"<br/>2. 查看Network | 应看到新的 `hm.gif` 请求 |
| **案例页** | `/cases` | 1. 点击"成功案例"<br/>2. 查看Network | 应看到新的 `hm.gif` 请求 |
| **博客页** | `/blog` | 1. 点击"观点洞察"<br/>2. 查看Network | 应看到新的 `hm.gif` 请求 |
| **联系页** | `/contact` | 1. 点击"联系我们"<br/>2. 查看Network | 应看到新的 `hm.gif` 请求 |

**验证方法**:

打开Console，输入：

```javascript
// 手动触发页面浏览追踪（测试用）
window._hmt.push(['_trackPageview', '/test-page']);
```

查看Network，应该有新的 `hm.gif` 请求。

---

### ✅ 第三步：事件追踪测试

#### 3.1 CTA按钮点击追踪

| 按钮位置 | 按钮文案 | 测试步骤 | 预期事件 |
|---------|---------|---------|---------|
| **首页Hero区** | "立即咨询 GEO 专家" | 1. 点击按钮<br/>2. 查看Network | Category: `CTA`<br/>Action: `click`<br/>Label: `hero-cta` |
| **首页CTA区** | "免费咨询方案" | 1. 滚动到底部CTA区<br/>2. 点击按钮<br/>3. 查看Network | Category: `CTA`<br/>Action: `click`<br/>Label: `cta-section` |

**验证方法**:

打开Console，输入：

```javascript
// 查看最近的事件追踪（如果有）
console.log(window._hmt);

// 手动触发事件（测试用）
window._hmt.push(['_trackEvent', 'Test', 'click', 'test-button', 1]);
```

查看Network，应该有新的 `hm.gif` 请求，URL中包含事件参数。

#### 3.2 表单提交追踪

| 表单 | 测试步骤 | 预期事件 |
|------|---------|---------|
| **联系表单** | 1. 访问 `/contact`<br/>2. 填写表单（姓名、公司、电话）<br/>3. 点击"立即提交"<br/>4. 等待提交成功<br/>5. 查看Network | Category: `Contact Form`<br/>Action: `submit`<br/>Label: `公司名称` |

**注意**: 表单提交事件只在成功提交后触发。

---

### ✅ 第四步：滚动深度追踪测试

#### 4.1 测试步骤

1. 访问首页（`/`）
2. 打开Network标签，过滤 `hm.gif`
3. 慢慢向下滚动页面

#### 4.2 预期行为

| 滚动深度 | 预期事件 | 触发时机 |
|---------|---------|---------|
| **25%** | Category: `Scroll`<br/>Action: `depth`<br/>Label: `25%`<br/>Value: `25` | 滚动到页面25%位置时 |
| **50%** | Category: `Scroll`<br/>Action: `depth`<br/>Label: `50%`<br/>Value: `50` | 滚动到页面50%位置时 |
| **75%** | Category: `Scroll`<br/>Action: `depth`<br/>Label: `75%`<br/>Value: `75` | 滚动到页面75%位置时 |
| **100%** | Category: `Scroll`<br/>Action: `depth`<br/>Label: `100%`<br/>Value: `100` | 滚动到页面底部时 |

#### 4.3 验证方法

打开Console，查看是否有上报：

```javascript
// 查看当前 _hmt 队列
console.log(window._hmt);

// 应该看到类似这样的记录（如果已滚动）：
// ["_trackEvent", "Scroll", "depth", "25%", 25]
// ["_trackEvent", "Scroll", "depth", "50%", 50]
```

**注意**: 每个深度阈值只会触发一次，刷新页面后重新计算。

---

## 百度统计后台验证

### 登录百度统计

1. 访问 [百度统计官网](https://tongji.baidu.com/)
2. 登录你的账号
3. 选择对应的网站

### 查看实时访客

1. 点击左侧菜单 → **实时访客**
2. 应该能看到你的访问记录（通常有5-10分钟延迟）

**查看内容**:
- ✅ 访问时间
- ✅ 访问页面（如 `/`, `/contact`, `/services/geo`）
- ✅ 访问次数
- ✅ 停留时间

### 查看事件追踪

1. 点击左侧菜单 → **事件追踪**
2. 查看自定义事件列表

**预期看到的事件**:
- ✅ `CTA` - 按钮点击
- ✅ `Contact Form` - 表单提交
- ✅ `Scroll` - 滚动深度
- ✅ `Engagement` - 用户参与度（如有）

---

## 常见问题排查

### Q1: Console显示 `window._hmt` 为 `undefined`

**可能原因**:
1. 环境变量未配置或配置错误
2. 脚本加载被广告拦截器屏蔽

**解决方法**:
```bash
# 检查环境变量
echo $NEXT_PUBLIC_BAIDU_TONGJI_ID

# 重新启动开发服务器
npm run dev
```

关闭浏览器广告拦截器，刷新页面。

---

### Q2: Network中看不到 `hm.gif` 请求

**可能原因**:
1. 网络请求被拦截
2. 事件未正确触发
3. 百度统计服务暂时不可用

**排查步骤**:
```javascript
// 在Console中手动触发
window._hmt.push(['_trackEvent', 'Debug', 'test', 'manual-test', 1]);

// 等待几秒，查看Network是否有请求
```

如果手动触发也没有请求，检查网络环境或浏览器设置。

---

### Q3: 百度统计后台看不到数据

**可能原因**:
1. **数据延迟**: 百度统计通常有5-20分钟的数据延迟
2. **站点ID错误**: 检查环境变量中的站点ID是否正确
3. **过滤规则**: 检查百度统计后台是否设置了IP过滤

**解决方法**:
1. 等待20分钟后再查看
2. 确认站点ID: 对比 `.env.local` 和百度统计后台的代码
3. 检查过滤规则: 百度统计后台 → 网站设置 → 过滤规则

---

### Q4: 滚动深度重复触发

**预期行为**: 每个深度阈值（25%, 50%, 75%, 100%）在一个页面会话中只触发一次。

**如果重复触发**:
- 检查是否多次刷新了页面
- 检查是否有多个 `BaiduAnalyticsTracker` 组件实例

---

### Q5: 事件参数在后台显示异常

**可能原因**:
- 事件参数包含特殊字符或中文
- 参数长度超过限制

**建议**:
- Label 使用英文或拼音（如 `hero-cta` 而不是`首页CTA`）
- 避免使用特殊字符（`&`, `?`, `#` 等）
- Label 长度控制在 50 字符以内

---

## 调试技巧

### 1. 查看所有上报记录

```javascript
// 在Console中运行
window._hmt.forEach((item, index) => {
  console.log(`${index}:`, item);
});
```

### 2. 监听滚动事件

```javascript
window.addEventListener('scroll', () => {
  const scrollPercent = Math.round(
    (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
  );
  console.log('当前滚动百分比:', scrollPercent + '%');
});
```

### 3. 手动触发测试事件

```javascript
// 页面浏览
window._hmt.push(['_trackPageview', '/test-page']);

// 事件追踪
window._hmt.push(['_trackEvent', 'Test Category', 'test action', 'test label', 123]);

// 查看队列
console.log(window._hmt);
```

---

## 验收标准

### ✅ 核心功能全部通过

- [x] `window._hmt` 存在且为数组
- [x] Network 中能看到 `hm.baidu.com/hm.js` 请求
- [x] 切换路由时产生 `hm.gif` 请求
- [x] 点击CTA按钮产生事件追踪
- [x] 提交表单产生事件追踪
- [x] 滚动页面产生深度追踪（25/50/75/100%）
- [x] 百度统计后台能看到实时访客数据
- [x] 百度统计后台能看到自定义事件

### ✅ 数据准确性

- [x] 页面路径准确（如 `/`, `/contact`）
- [x] 事件标签准确（如 `hero-cta`, `cta-section`）
- [x] 滚动深度准确（25%, 50%, 75%, 100%）
- [x] 表单公司名称准确传递

---

## 生产环境验证

### 部署后验证清单

1. **Vercel环境变量**: 确认已在 Vercel 设置中添加 `NEXT_PUBLIC_BAIDU_TONGJI_ID`
2. **生产构建测试**:
   ```bash
   npm run build
   npm start
   ```
3. **生产域名测试**: 访问 `https://geokeji.com` 重复上述所有测试
4. **百度统计后台**: 确认生产站点数据正常

---

## 联系支持

如遇到无法解决的问题：

1. **百度统计帮助文档**: https://tongji.baidu.com/web/help/
2. **百度统计客服**: 登录后台查看客服联系方式
3. **项目文档**: 查看 `docs/BAIDU_TONGJI_SETUP.md`

---

**测试完成时间**: ___________  
**测试人员**: ___________  
**测试结果**: ☐ 通过  ☐ 部分通过  ☐ 未通过  
**备注**: ___________

