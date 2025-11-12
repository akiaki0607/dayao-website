<?php
/**
 * GEO文章发布工具 - 初始化脚本
 * 运行此脚本来初始化项目
 */

require_once 'config.php';
require_once 'ArticleManager.php';

echo "正在初始化GEO文章发布工具...\n\n";

// 检查PHP版本
if (version_compare(PHP_VERSION, '7.4.0') < 0) {
    die("错误：需要PHP 7.4或更高版本，当前版本：" . PHP_VERSION . "\n");
}

// 检查必要的PHP扩展
$required_extensions = ['json', 'mbstring'];
foreach ($required_extensions as $ext) {
    if (!extension_loaded($ext)) {
        die("错误：缺少必要的PHP扩展：{$ext}\n");
    }
}

// 创建目录结构
$directories = [
    'admin',
    'public',
    'articles',
    'data',
    'templates'
];

echo "创建目录结构...\n";
foreach ($directories as $dir) {
    $path = ROOT_DIR . '/' . $dir;
    if (!is_dir($path)) {
        if (mkdir($path, 0755, true)) {
            echo "✓ 创建目录：{$dir}\n";
        } else {
            echo "✗ 创建目录失败：{$dir}\n";
        }
    } else {
        echo "✓ 目录已存在：{$dir}\n";
    }
}

// 检查文件权限
echo "\n检查文件权限...\n";
$writable_dirs = ['articles', 'data', 'public'];
foreach ($writable_dirs as $dir) {
    $path = ROOT_DIR . '/' . $dir;
    if (is_writable($path)) {
        echo "✓ 目录可写：{$dir}\n";
    } else {
        echo "✗ 目录不可写：{$dir}\n";
        echo "  请运行：chmod 755 {$path}\n";
    }
}

// 初始化配置文件
echo "\n初始化配置文件...\n";
if (file_exists(ARTICLES_INDEX_FILE)) {
    echo "✓ 文章索引文件已存在\n";
} else {
    file_put_contents(ARTICLES_INDEX_FILE, json_encode([], JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
    echo "✓ 创建文章索引文件\n";
}

if (file_exists(SITE_CONFIG_FILE)) {
    echo "✓ 网站配置文件已存在\n";
} else {
    $siteConfig = getSiteConfig();
    file_put_contents(SITE_CONFIG_FILE, json_encode($siteConfig, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
    echo "✓ 创建网站配置文件\n";
}

// 生成初始首页
echo "\n生成初始页面...\n";
if (file_exists(TEMPLATES_DIR . '/article_list.html')) {
    ArticleManager::generateArticleListHTML();
    echo "✓ 生成首页文件\n";
} else {
    echo "✗ 文章列表模板不存在\n";
}

// 创建.htaccess文件（如果是Apache服务器）
$htaccess_content = '# GEO文章发布工具 - Apache配置

# 启用URL重写
RewriteEngine On

# 隐藏.php扩展名
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule ^([^\.]+)$ $1.php [NC,L]

# 安全设置
<Files "*.json">
    Order allow,deny
    Deny from all
</Files>

<Files "config.php">
    Order allow,deny
    Deny from all
</Files>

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
</IfModule>';

$htaccess_file = ROOT_DIR . '/.htaccess';
if (!file_exists($htaccess_file)) {
    file_put_contents($htaccess_file, $htaccess_content);
    echo "✓ 创建.htaccess文件\n";
} else {
    echo "✓ .htaccess文件已存在\n";
}

// 创建robots.txt
$robots_content = 'User-agent: *
Allow: /

Sitemap: ' . getSiteConfig()['site_url'] . '/sitemap.xml';

$robots_file = ROOT_DIR . '/robots.txt';
if (!file_exists($robots_file)) {
    file_put_contents($robots_file, $robots_content);
    echo "✓ 创建robots.txt文件\n";
} else {
    echo "✓ robots.txt文件已存在\n";
}

echo "\n初始化完成！\n";
echo "==========================================\n";
echo "GEO文章发布工具已成功初始化\n\n";
echo "访问地址：\n";
echo "- 管理后台：/admin/login.php\n";
echo "- 前台网站：/public/index.html\n\n";
echo "管理密码：yishan1998\n\n";
echo "下一步：\n";
echo "1. 访问管理后台登录\n";
echo "2. 发布您的第一篇文章\n";
echo "3. 查看生成的静态网站\n";
echo "==========================================\n";