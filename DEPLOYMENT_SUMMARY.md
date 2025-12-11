# 部署文件清单和使用说明

> 本文档汇总了所有新增的部署相关文件，便于快速查找和使用

---

## 📂 新增文件清单

### 📖 文档类

| 文件 | 说明 | 适合人群 |
|------|------|---------|
| **DEPLOYMENT_GUIDE.md** | 超详细的 Git 部署教程（3000+ 字） | 零基础开发者 |
| **QUICK_START.md** | 一页纸快速开始指南 | 有经验的开发者 |
| **env.example** | 环境变量配置模板和详细说明 | 所有开发者 |
| **DEPLOYMENT_SUMMARY.md** | 本文件，部署文件清单 | 快速查找 |

### 🔧 脚本类

| 文件 | 说明 | 使用场景 |
|------|------|---------|
| **scripts/setup-git-deploy.sh** | 首次部署自动化脚本 | 首次在服务器上部署项目 |
| **scripts/deploy-update.sh** | 日常更新一键脚本 | 每次代码更新后执行 |
| **scripts/rollback.sh** | 紧急回滚脚本 | 更新出现问题时快速回滚 |

### ⚙️ 配置类

| 文件 | 说明 | 使用场景 |
|------|------|---------|
| **ecosystem.config.js** | PM2 进程管理配置（已更新） | PM2 启动和管理服务 |
| **nginx/geokeji.conf** | Nginx 反向代理配置示例 | 配置域名和 HTTPS |

### 📦 package.json 新增命令

| 命令 | 说明 |
|------|------|
| `npm run deploy:setup` | 首次部署 |
| `npm run deploy:update` | 日常更新 |
| `npm run deploy:rollback` | 紧急回滚 |
| `npm run pm2:start` | 启动 PM2 服务 |
| `npm run pm2:stop` | 停止 PM2 服务 |
| `npm run pm2:restart` | 重启 PM2 服务 |
| `npm run pm2:logs` | 查看日志 |
| `npm run pm2:status` | 查看状态 |

---

## 🚀 快速开始（服务器端）

### 首次部署（完整流程）

```bash
# 1. 配置 Git SSH（首次配置一次即可）
ssh-keygen -t rsa -b 4096 -C "your_email@example.com"
cat ~/.ssh/id_rsa.pub  # 复制公钥到 GitHub Settings → SSH Keys
ssh -T git@github.com  # 验证连接

# 2. 克隆项目
cd /www/server
git clone git@github.com:你的用户名/Yishan-Official-Site.git geokeji
cd geokeji

# 3. 配置环境变量
cp env.example .env.local
nano .env.local  # 修改为真实信息

# 4. 一键部署
bash scripts/setup-git-deploy.sh

# 5. 配置 Nginx
sudo cp nginx/geokeji.conf /etc/nginx/sites-available/geokeji
sudo nano /etc/nginx/sites-available/geokeji  # 修改域名
sudo ln -s /etc/nginx/sites-available/geokeji /etc/nginx/sites-enabled/
sudo nginx -t && sudo nginx -s reload
```

### 日常更新（2 条命令）

```bash
# 在本地 Windows（Git Bash 或 PowerShell）
git push

# 在服务器
cd /www/server/geokeji
bash scripts/deploy-update.sh
```

---

## 📋 部署检查清单

首次部署完成后，逐项确认：

- [ ] ✅ Git SSH 配置成功（`ssh -T git@github.com`）
- [ ] ✅ 项目克隆成功（`ls -la /www/server/geokeji`）
- [ ] ✅ 环境变量配置完成（`.env.local` 文件存在且内容正确）
- [ ] ✅ PM2 服务运行中（`pm2 list` 显示 online）
- [ ] ✅ Nginx 配置正确（`sudo nginx -t` 通过）
- [ ] ✅ 网站可访问（浏览器打开域名或 IP:5280）
- [ ] ✅ 联系表单能发送（测试一次）
- [ ] ✅ 博客文章能正常显示
- [ ] ✅ 案例页面能正常访问
- [ ] ✅ PM2 开机自启动已设置（`pm2 startup && pm2 save`）

---

## 🔍 常用命令速查

### PM2 管理

```bash
pm2 list                    # 查看所有服务
pm2 logs yishan-official             # 查看实时日志
pm2 logs yishan-official --lines 100 # 查看最近 100 行
pm2 restart yishan-official          # 重启服务
pm2 stop yishan-official             # 停止服务
pm2 delete yishan-official           # 删除服务
pm2 monit                   # 实时监控（CPU/内存）
pm2 save                    # 保存当前进程列表
pm2 startup                 # 设置开机自启
```

### Nginx 管理

```bash
sudo nginx -t                    # 测试配置
sudo nginx -s reload             # 重载配置（不停机）
sudo systemctl restart nginx     # 重启 Nginx
sudo systemctl status nginx      # 查看 Nginx 状态
sudo tail -f /var/log/nginx/error.log  # 查看错误日志
```

### Git 管理

```bash
git status              # 查看状态
git pull origin main    # 拉取代码
git log --oneline -10   # 查看历史
git reset --hard HEAD~1 # 回滚到上一个版本
```

---

## 🐛 故障排查快速索引

| 问题 | 检查命令 | 解决方案文档 |
|------|---------|------------|
| PM2 启动失败 | `pm2 logs yishan-official --lines 100` | DEPLOYMENT_GUIDE.md 第六部分 问题3 |
| Nginx 502 错误 | `sudo tail -f /var/log/nginx/error.log` | DEPLOYMENT_GUIDE.md 第六部分 问题4 |
| 端口 5280 被占用 | `lsof -i:5280` | DEPLOYMENT_GUIDE.md 第六部分 问题3 |
| Git pull 失败（冲突） | `git status` | DEPLOYMENT_GUIDE.md 第六部分 问题1 |
| 构建失败 | `npm run build` | DEPLOYMENT_GUIDE.md 第六部分 问题2 |
| 网站打不开 | `pm2 list` 和 `sudo nginx -t` | DEPLOYMENT_GUIDE.md 第六部分 问题5 |

---

## 📚 文档导航

### 按使用场景查找

**第一次部署**：
1. 阅读 [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) 第一部分（Git SSH 配置）
2. 阅读 [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) 第二部分（首次部署流程）
3. 参考 [env.example](./env.example) 配置环境变量

**日常更新**：
- 查看 [QUICK_START.md](./QUICK_START.md) 日常更新章节
- 或 [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) 第三部分

**遇到问题**：
- 查看 [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) 第六部分（常见问题排查）
- 查看 [QUICK_START.md](./QUICK_START.md) 故障排查表

**快速查命令**：
- 查看 [QUICK_START.md](./QUICK_START.md) 常用命令章节

---

## 🎯 部署流程图

```
┌─────────────────────────────────────────────────────────────┐
│ 首次部署流程                                                   │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  [1] 配置 Git SSH                                             │
│       ↓                                                       │
│  [2] 克隆项目到服务器                                           │
│       ↓                                                       │
│  [3] 配置环境变量（.env.local）                                │
│       ↓                                                       │
│  [4] 执行 setup-git-deploy.sh                                │
│       ├─ 安装依赖 (npm install)                                │
│       ├─ 构建项目 (npm run build)                              │
│       └─ 启动 PM2 服务                                         │
│       ↓                                                       │
│  [5] 配置 Nginx 反向代理                                       │
│       ↓                                                       │
│  [6] 访问网站验证                                              │
│       ↓                                                       │
│  ✅ 部署完成！                                                 │
│                                                               │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ 日常更新流程                                                   │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  [本地] git push                                              │
│       ↓                                                       │
│  [服务器] bash scripts/deploy-update.sh                       │
│       ├─ git pull 拉取最新代码                                 │
│       ├─ npm install（如果 package.json 变化）                 │
│       ├─ npm run build 重新构建                                │
│       └─ pm2 restart yishan-official 重启服务                  │
│       ↓                                                       │
│  ✅ 更新完成！                                                 │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

---

## 💡 最佳实践

### 部署前

1. ✅ 本地测试通过（`npm run build` 成功）
2. ✅ 提交代码到 GitHub（`git push`）
3. ✅ 确认环境变量已配置

### 部署时

1. ✅ 使用 `deploy-update.sh` 脚本（自动化）
2. ✅ 查看日志确认无错误（`pm2 logs yishan-official`）
3. ✅ 浏览器测试关键功能

### 部署后

1. ✅ 检查网站是否正常访问
2. ✅ 测试联系表单
3. ✅ 检查 PM2 状态（`pm2 list`）
4. ✅ 如有问题立即回滚（`bash scripts/rollback.sh`）

---

## 🆘 获取帮助

如果遇到问题：

1. **查看日志**：`pm2 logs yishan-official`
2. **查看 Nginx 日志**：`sudo tail -f /var/log/nginx/error.log`
3. **检查服务状态**：`pm2 monit`
4. **参考文档**：
   - [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) 第六部分 - 常见问题排查
   - [QUICK_START.md](./QUICK_START.md) 故障排查表

---

**最后更新**：2025-10-15  
**维护者**：大姚广告  
**版本**：v1.0

