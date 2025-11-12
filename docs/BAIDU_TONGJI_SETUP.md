# 百度统计（Tongji）配置指南

## 获取百度统计站点ID

### 步骤1：注册百度统计账号

1. 访问 [百度统计官网](https://tongji.baidu.com/)
2. 使用百度账号登录（没有则先注册）

### 步骤2：添加网站

1. 登录后点击"管理" → "网站列表"
2. 点击"新增网站"
3. 填写网站信息：
   - **网站域名**: `geokeji.com`
   - **网站名称**: `移山科技官网`
   - **网站首页**: `https://geokeji.com`
   - **行业类别**: 选择"企业服务"或"信息技术"
4. 点击"确定"

### 步骤3：获取统计代码

1. 在网站列表中找到刚添加的网站
2. 点击"获取代码"
3. 你会看到类似下面的代码：

```html
<script>
var _hmt = _hmt || [];
(function() {
  var hm = document.createElement("script");
  hm.src = "https://hm.baidu.com/hm.js?71a2f74c8e1abbc3cca5bac1483d1cc0";
  var s = document.getElementsByTagName("script")[0]; 
  s.parentNode.insertBefore(hm, s);
})();
</script>
```

4. **提取站点ID**: 从 `hm.js?` 后面复制那串字符
   - 例如: `71a2f74c8e1abbc3cca5bac1483d1cc0`

### 步骤4：配置环境变量

在项目根目录的 `.env.local` 文件中添加：

```bash
# 百度统计站点ID
NEXT_PUBLIC_BAIDU_TONGJI_ID=71a2f74c8e1abbc3cca5bac1483d1cc0
```

**注意**：
- ✅ 必须使用 `NEXT_PUBLIC_` 前缀（Next.js客户端环境变量）
- ✅ 替换为你自己的站点ID
- ✅ 不要提交 `.env.local` 到Git（已在 `.gitignore` 中）

### 步骤5：验证配置

1. 启动开发服务器：
   ```bash
   npm run dev
   ```

2. 打开浏览器访问 `http://localhost:3000`

3. 打开浏览器开发者工具（F12）

4. 在 Console 中输入：
   ```javascript
   console.log(window._hmt);
   ```
   
5. 应该看到一个数组对象（不是 `undefined`）

6. 在 Network 标签中，筛选 `hm.baidu.com`，应该能看到请求

### 步骤6：在百度统计后台验证

1. 返回百度统计管理后台
2. 在"网站列表"中找到你的网站
3. 查看"代码安装检查"状态
4. 正常情况下，20分钟内会显示"代码已生效"

## 生产环境配置

### Vercel部署

1. 进入 Vercel 项目设置
2. 找到 "Environment Variables"
3. 添加变量：
   - **Name**: `NEXT_PUBLIC_BAIDU_TONGJI_ID`
   - **Value**: `你的站点ID`
   - **Environment**: Production, Preview, Development（全选）
4. 重新部署项目

## 常见问题

### Q: 本地开发时是否会上报数据？

A: 会的。为了完整测试埋点功能，本地环境也会上报。建议：
- 可以在 `.env.local` 中暂时不配置ID（不上报）
- 或在百度统计后台使用过滤规则排除本地IP

### Q: 如何区分本地和生产环境？

A: 可以创建两个不同的百度统计站点：
- 生产站点: `geokeji.com`
- 测试站点: `localhost:3000`

然后使用不同的环境变量：

```bash
# .env.local（本地开发）
NEXT_PUBLIC_BAIDU_TONGJI_ID=测试站点ID

# Vercel环境变量（生产）
NEXT_PUBLIC_BAIDU_TONGJI_ID=生产站点ID
```

### Q: 为什么百度统计后台看不到数据？

A: 可能的原因：
1. **站点ID配置错误** - 检查环境变量
2. **需要等待** - 数据通常有5-20分钟延迟
3. **被广告拦截器屏蔽** - 关闭浏览器插件测试
4. **网络请求失败** - 检查 Network 标签是否有请求

### Q: 如何测试埋点是否生效？

A: 查看浏览器 Network 标签：
1. 打开开发者工具 → Network
2. 筛选 `hm.baidu.com` 或 `hm.gif`
3. 执行用户操作（点击按钮、提交表单等）
4. 应该能看到相应的请求被发送

## 参考链接

- [百度统计官网](https://tongji.baidu.com/)
- [百度统计帮助文档](https://tongji.baidu.com/web/help/)
- [事件追踪API文档](https://tongji.baidu.com/web/help/article?id=236&type=0)

