#!/bin/bash

# GEO文章发布工具 - 服务器部署脚本
# 使用方法: bash deploy.sh

echo "=========================================="
echo "GEO文章发布工具 - 服务器部署"
echo "=========================================="

# 检查是否为root用户
if [ "$EUID" -eq 0 ]; then
    echo "警告: 不建议使用root用户运行此脚本"
    read -p "是否继续? (y/N): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi

# 获取当前目录
DEPLOY_DIR=$(pwd)
echo "部署目录: $DEPLOY_DIR"

# 1. 设置目录权限
echo ""
echo "1. 设置目录权限..."

# 主要目录权限 (755 - 可读可执行)
chmod 755 "$DEPLOY_DIR"
chmod 755 "$DEPLOY_DIR/data"
chmod 755 "$DEPLOY_DIR/articles"
chmod 755 "$DEPLOY_DIR/templates"

echo "✓ 主要目录权限设置完成"

# 管理后台权限 (750 - 限制访问)
chmod 750 "$DEPLOY_DIR/admin"

echo "✓ 管理后台权限设置完成"

# 2. 设置文件权限
echo ""
echo "2. 设置文件权限..."

# PHP文件权限 (644 - 可读)
find "$DEPLOY_DIR" -name "*.php" -exec chmod 644 {} \;

# 敏感配置文件权限 (600 - 仅所有者可读写)
chmod 600 "$DEPLOY_DIR/config.php"

echo "✓ PHP文件权限设置完成"

# HTML模板文件权限 (644)
find "$DEPLOY_DIR/templates" -name "*.html" -exec chmod 644 {} \;

echo "✓ 模板文件权限设置完成"

# 3. 设置数据文件权限
echo ""
echo "3. 设置数据文件权限..."

# 创建数据文件（如果不存在）
if [ ! -f "$DEPLOY_DIR/data/articles.json" ]; then
    echo "[]" > "$DEPLOY_DIR/data/articles.json"
fi

if [ ! -f "$DEPLOY_DIR/data/site_config.json" ]; then
    php -r "
    require_once '$DEPLOY_DIR/config.php';
    \$config = getSiteConfig();
    file_put_contents('$DEPLOY_DIR/data/site_config.json', json_encode(\$config, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
    "
fi

# 数据文件权限 (600 - 仅所有者可读写)
chmod 600 "$DEPLOY_DIR/data"/*.json

echo "✓ 数据文件权限设置完成"

# 4. 设置Web服务器配置
echo ""
echo "4. 设置Web服务器配置..."

# 创建.htaccess文件（Apache）
cat > "$DEPLOY_DIR/.htaccess" << 'EOF'
# GEO文章发布工具 - Apache配置

# 启用URL重写
RewriteEngine On

# 隐藏.php扩展名
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule ^([^\.]+)$ $1.php [NC,L]

# 安全设置 - 禁止访问敏感文件
<Files "*.json">
    Order allow,deny
    Deny from all
</Files>

<Files "config.php">
    Order allow,deny
    Deny from all
</Files>

<Files "deploy.sh">
    Order allow,deny
    Deny from all
</Files>

<Files "README.md">
    Order allow,deny
    Deny from all
</Files>

# 禁止访问数据目录
<Directory "data">
    Order allow,deny
    Deny from all
</Directory>

# 禁止访问模板目录
<Directory "templates">
    Order allow,deny
    Deny from all
</Directory>

# 缓存设置
<IfModule mod_expires.c>
    ExpiresActive On
    ExpiresByType text/css "access plus 1 month"
    ExpiresByType application/javascript "access plus 1 month"
    ExpiresByType image/png "access plus 1 month"
    ExpiresByType image/jpg "access plus 1 month"
    ExpiresByType image/jpeg "access plus 1 month"
    ExpiresByType image/gif "access plus 1 month"
    ExpiresByType image/svg+xml "access plus 1 month"
    ExpiresByType text/html "access plus 1 hour"
</IfModule>

# 压缩设置
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/plain
    AddOutputFilterByType DEFLATE text/html
    AddOutputFilterByType DEFLATE text/xml
    AddOutputFilterByType DEFLATE text/css
    AddOutputFilterByType DEFLATE application/xml
    AddOutputFilterByType DEFLATE application/xhtml+xml
    AddOutputFilterByType DEFLATE application/rss+xml
    AddOutputFilterByType DEFLATE application/javascript
    AddOutputFilterByType DEFLATE application/x-javascript
</IfModule>

# 安全头设置
<IfModule mod_headers.c>
    Header always set X-Content-Type-Options nosniff
    Header always set X-Frame-Options DENY
    Header always set X-XSS-Protection "1; mode=block"
    Header always set Referrer-Policy "strict-origin-when-cross-origin"
</IfModule>
EOF

chmod 644 "$DEPLOY_DIR/.htaccess"

echo "✓ .htaccess文件创建完成"

# 5. 创建robots.txt
echo ""
echo "5. 创建robots.txt..."

cat > "$DEPLOY_DIR/robots.txt" << EOF
User-agent: *
Allow: /
Allow: /articles/
Disallow: /admin/
Disallow: /data/
Disallow: /templates/
Disallow: *.json
Disallow: *.php$

Sitemap: http://yourdomain.com/sitemap.xml
EOF

chmod 644 "$DEPLOY_DIR/robots.txt"

echo "✓ robots.txt文件创建完成"

# 6. 初始化系统
echo ""
echo "6. 初始化系统..."

# 运行初始化脚本
php "$DEPLOY_DIR/init.php"

echo "✓ 系统初始化完成"

# 7. 权限检查
echo ""
echo "7. 权限检查..."

# 检查关键目录是否可写
WRITABLE_DIRS=("$DEPLOY_DIR" "$DEPLOY_DIR/data" "$DEPLOY_DIR/articles")
for dir in "${WRITABLE_DIRS[@]}"; do
    if [ -w "$dir" ]; then
        echo "✓ $dir 可写"
    else
        echo "✗ $dir 不可写"
        ERRORS=1
    fi
done

# 检查PHP是否可用
if command -v php &> /dev/null; then
    PHP_VERSION=$(php -v | head -n1 | cut -d' ' -f2)
    echo "✓ PHP版本: $PHP_VERSION"
else
    echo "✗ PHP未安装或不可用"
    ERRORS=1
fi

# 8. 安全建议
echo ""
echo "=========================================="
echo "部署完成！"
echo "=========================================="

if [ -z "$ERRORS" ]; then
    echo "✅ 所有检查通过"
else
    echo "⚠️  发现问题，请检查上述错误"
fi

echo ""
echo "📋 部署后检查清单:"
echo "1. 访问网站首页确认正常显示"
echo "2. 访问 /admin/login.php 测试管理后台"
echo "3. 检查Web服务器错误日志"
echo "4. 测试文章发布功能"
echo ""
echo "🔒 安全建议:"
echo "1. 修改默认管理密码 (编辑 config.php)"
echo "2. 定期备份 data/ 目录"
echo "3. 监控服务器访问日志"
echo "4. 考虑启用HTTPS"
echo ""
echo "📞 如遇问题:"
echo "1. 检查PHP错误日志"
echo "2. 确认文件权限设置正确"
echo "3. 验证Web服务器配置"
echo ""
echo "🎉 GEO文章发布工具部署完成！"
echo "管理后台: /admin/login.php"
echo "默认密码: yishan1998"
echo "=========================================="
