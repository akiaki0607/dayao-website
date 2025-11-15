# 百度SEO手动操作清单

本文档包含需要在百度站长平台手动完成的SEO配置步骤。

## ✅ 已完成的自动化配置

1. **百度验证码** - 已添加到网站：`codeva-LsHTNBH2fc`
2. **百度自动推送代码** - 已集成到 `app/layout.tsx`
3. **移动适配标签** - 已添加到网站头部
4. **爬虫友好标签** - renderer、Cache-Control等已配置
5. **robots.txt** - 已配置百度爬虫专属规则

## 📋 需要手动完成的操作

### 第一步：验证网站所有权

1. **访问百度站长平台**
   - 网址：https://ziyuan.baidu.com/
   - 使用百度账号登录

2. **添加网站**
   - 点击"用户中心" → "站点管理" → "添加网站"
   - 输入网站：`https://www.geokeji.com`
   - 选择网站类型：HTTPS

3. **验证网站所有权**
   - 验证方式：选择"HTML标签验证"
   - 验证码已添加：`<meta name="baidu-site-verification" content="codeva-LsHTNBH2fc" />`
   - 点击"完成验证"按钮
   - 验证成功后，网站将出现在站点列表中

### 第二步：提交Sitemap

1. **进入站点管理**
   - 在百度站长平台点击已验证的网站

2. **提交sitemap**
   - 左侧菜单：数据引入 → sitemap
   - 点击"添加新数据"
   - 输入sitemap地址：`https://www.geokeji.com/sitemap.xml`
   - 点击"提交"

3. **等待处理**
   - 百度会在24-48小时内处理sitemap
   - 可以在sitemap页面查看处理状态和结果

### 第三步：主动推送URL（重要！）

百度提供多种URL推送方式，建议全部使用：

#### 方式1：自动推送（已完成）
- ✅ 代码已添加到网站，会自动推送被访问的页面

#### 方式2：主动推送（手动）
1. 进入"数据引入" → "链接提交"
2. 选择"主动推送"标签
3. 获取推送接口和token
4. 使用以下命令推送URL：

```bash
# Windows PowerShell
$urls = @(
    "https://www.geokeji.com/",
    "https://www.geokeji.com/services/geo",
    "https://www.geokeji.com/about",
    "https://www.geokeji.com/blog",
    "https://www.geokeji.com/cases",
    "https://www.geokeji.com/contact",
    "https://www.geokeji.com/faq"
)

$urls | ForEach-Object {
    Invoke-WebRequest -Uri "http://data.zz.baidu.com/urls?site=www.geokeji.com&token=你的token" `
        -Method POST `
        -Body $_ `
        -ContentType "text/plain"
}
```

#### 方式3：手动提交
1. 进入"数据引入" → "链接提交"
2. 选择"手动提交"标签
3. 将重要页面URL复制粘贴到文本框（每行一个）
4. 点击"提交"

**建议提交的重要页面：**
```
https://www.geokeji.com/
https://www.geokeji.com/services/geo
https://www.geokeji.com/about
https://www.geokeji.com/blog
https://www.geokeji.com/cases
https://www.geokeji.com/contact
https://www.geokeji.com/faq
https://www.geokeji.com/blog/what-is-geo
https://www.geokeji.com/blog/geo-optimization-guide-2025
https://www.geokeji.com/blog/ai-search-market-report-2025
```

### 第四步：移动适配配置

1. **进入移动适配工具**
   - 左侧菜单：移动专区 → 移动适配

2. **选择适配方式**
   - 选择"响应式"（我们的网站是响应式设计）
   - 提交响应式声明

3. **验证移动友好性**
   - 工具 → 移动友好度
   - 输入网站URL测试移动友好性
   - 确保所有页面都通过测试

### 第五步：设置抓取频次

1. **抓取频次设置**
   - 左侧菜单：网站信息 → 抓取频次
   - 查看当前抓取频次
   - 如果频次过低，可以申请提升

2. **抓取诊断**
   - 工具 → 抓取诊断
   - 输入关键页面URL
   - 确保百度能正常抓取

### 第六步：搜索展现优化

1. **站点属性设置**
   - 左侧菜单：搜索展现 → 站点属性
   - 设置网站Logo（建议尺寸：200x200px）
   - 设置网站名称：移山科技
   - 设置网站描述

2. **站点子链设置**
   - 搜索展现 → 站点子链
   - 添加重要子链（如服务页、案例页、博客）

### 第七步：监控和优化

#### 每日监控
1. **索引量监控**
   - 数据监控 → 索引量
   - 关注索引量变化趋势
   - 目标：稳步增长

2. **流量与关键词**
   - 数据监控 → 流量与关键词
   - 查看来自百度的搜索流量
   - 分析高流量关键词

#### 每周检查
1. **抓取异常**
   - 网站信息 → 抓取异常
   - 及时处理404、502等错误

2. **外链分析**
   - 数据监控 → 外链分析
   - 了解外链增长情况

#### 每月分析
1. **移动适配效果**
   - 移动专区 → 移动适配
   - 查看移动流量占比

2. **搜索词分析**
   - 数据监控 → 流量与关键词
   - 导出数据进行深度分析
   - 优化表现不佳的页面

## 🎯 优化目标

### 短期目标（1-3个月）
- ✅ 网站通过验证并正常收录
- ✅ 索引量达到 **50+** 页面
- ✅ 日均百度来源流量 **100+**
- ✅ 品牌词"移山科技"排名进入 **首页**

### 中期目标（3-6个月）
- ✅ 索引量达到 **100+** 页面（包括所有博客）
- ✅ 日均百度来源流量 **500+**
- ✅ 5-10个核心关键词进入 **前3页**
- ✅ 品牌词排名 **第1位**

### 长期目标（6-12个月）
- ✅ 索引量达到 **200+** 页面
- ✅ 日均百度来源流量 **2000+**
- ✅ 20+核心关键词进入 **首页**
- ✅ 百度来源转化率 **>5%**

## ⚠️ 注意事项

### 避免的操作
- ❌ 不要使用黑帽SEO技术
- ❌ 不要购买外链
- ❌ 不要过度优化关键词
- ❌ 不要复制/采集内容

### 推荐的操作
- ✅ 持续创作高质量原创内容
- ✅ 定期更新网站内容
- ✅ 提升网站加载速度
- ✅ 优化用户体验
- ✅ 建立自然的外链

## 📞 需要帮助？

如果在配置过程中遇到问题，可以：

1. **查看百度官方文档**
   - https://ziyuan.baidu.com/college

2. **联系移山科技技术支持**
   - 电话：400-990-9800
   - 邮箱：service@geokeji.com

3. **参考配置文档**
   - SEO_GEO_OPTIMIZATION_SUMMARY.md
   - AI开发指南.md

---

**重要提醒：**
- 百度SEO是长期工程，需要耐心和持续投入
- 预计2-4周开始看到收录效果
- 预计2-3个月看到流量显著增长
- 内容质量是SEO成功的关键

**最后更新：** 2025年10月23日
