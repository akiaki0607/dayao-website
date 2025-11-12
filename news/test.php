<?php
/**
 * GEO文章发布工具 - 功能测试脚本
 */

require_once 'config.php';
require_once 'ArticleManager.php';
require_once 'MarkdownParser.php';

echo "GEO文章发布工具 - 功能测试\n";
echo "================================\n\n";

// 测试1：配置文件检查
echo "1. 检查配置文件...\n";
if (file_exists(ARTICLES_INDEX_FILE)) {
    echo "✓ 文章索引文件存在\n";
} else {
    echo "✗ 文章索引文件不存在\n";
}

if (file_exists(SITE_CONFIG_FILE)) {
    echo "✓ 网站配置文件存在\n";
} else {
    echo "✗ 网站配置文件不存在\n";
}

// 测试2：目录权限检查
echo "\n2. 检查目录权限...\n";
$dirs = ['articles', 'data', 'public'];
foreach ($dirs as $dir) {
    $path = ROOT_DIR . '/' . $dir;
    if (is_writable($path)) {
        echo "✓ {$dir} 目录可写\n";
    } else {
        echo "✗ {$dir} 目录不可写\n";
    }
}

// 测试3：Markdown解析器测试
echo "\n3. 测试Markdown解析器...\n";
$testMarkdown = "# 测试标题\n\n这是一个**粗体**文本和*斜体*文本。\n\n- 列表项1\n- 列表项2\n\n```php\necho 'Hello World';\n```";
$parsedHTML = MarkdownParser::parse($testMarkdown);
if (strpos($parsedHTML, '<h1>') !== false && strpos($parsedHTML, '<strong>') !== false) {
    echo "✓ Markdown解析器工作正常\n";
} else {
    echo "✗ Markdown解析器有问题\n";
}

// 测试4：文章管理功能测试
echo "\n4. 测试文章管理功能...\n";

// 创建测试文章
$testArticle = [
    'title' => '测试文章标题',
    'content' => '<h1>测试文章</h1><p>这是一篇测试文章的内容。</p>',
    'markdown' => '# 测试文章\n\n这是一篇测试文章的内容。',
    'author' => '测试作者',
    'keywords' => '测试,文章,GEO'
];

$articleId = ArticleManager::saveArticle($testArticle);
if ($articleId) {
    echo "✓ 文章保存成功，ID: {$articleId}\n";
    
    // 测试获取文章
    $retrievedArticle = ArticleManager::getArticleById($articleId);
    if ($retrievedArticle && $retrievedArticle['title'] === $testArticle['title']) {
        echo "✓ 文章读取成功\n";
    } else {
        echo "✗ 文章读取失败\n";
    }
    
    // 测试HTML文件生成
    $htmlFile = ARTICLES_DIR . '/' . $articleId . '.html';
    if (file_exists($htmlFile)) {
        echo "✓ 静态HTML文件生成成功\n";
    } else {
        echo "✗ 静态HTML文件生成失败\n";
    }
    
    // 测试删除文章
    $deleteResult = ArticleManager::deleteArticle($articleId);
    if ($deleteResult) {
        echo "✓ 文章删除成功\n";
    } else {
        echo "✗ 文章删除失败\n";
    }
} else {
    echo "✗ 文章保存失败\n";
}

// 测试5：模板文件检查
echo "\n5. 检查模板文件...\n";
$templates = [
    'article_list.html' => TEMPLATES_DIR . '/article_list.html',
    'article_detail.html' => TEMPLATES_DIR . '/article_detail.html'
];

foreach ($templates as $name => $path) {
    if (file_exists($path)) {
        echo "✓ {$name} 模板存在\n";
    } else {
        echo "✗ {$name} 模板不存在\n";
    }
}

// 测试6：管理页面文件检查
echo "\n6. 检查管理页面文件...\n";
$adminFiles = [
    'login.php' => ADMIN_DIR . '/login.php',
    'index.php' => ADMIN_DIR . '/index.php',
    'editor.php' => ADMIN_DIR . '/editor.php',
    'auth.php' => ADMIN_DIR . '/auth.php'
];

foreach ($adminFiles as $name => $path) {
    if (file_exists($path)) {
        echo "✓ {$name} 文件存在\n";
    } else {
        echo "✗ {$name} 文件不存在\n";
    }
}

// 测试7：SEO优化检查
echo "\n7. 检查SEO优化特性...\n";

// 检查模板中的SEO元素
$listTemplate = file_get_contents(TEMPLATES_DIR . '/article_list.html');
$detailTemplate = file_get_contents(TEMPLATES_DIR . '/article_detail.html');

$seoElements = [
    'meta description' => 'meta name="description"',
    'meta keywords' => 'meta name="keywords"',
    'Open Graph' => 'property="og:',
    'Twitter Cards' => 'property="twitter:',
    'Schema.org' => 'application/ld+json',
    'Canonical URL' => 'rel="canonical"'
];

foreach ($seoElements as $name => $pattern) {
    if (strpos($listTemplate, $pattern) !== false && strpos($detailTemplate, $pattern) !== false) {
        echo "✓ {$name} 已配置\n";
    } else {
        echo "✗ {$name} 未配置\n";
    }
}

// 测试8：响应式设计检查
echo "\n8. 检查响应式设计...\n";
$responsivePatterns = [
    '@media (max-width: 768px)',
    '@media (max-width: 480px)',
    'viewport'
];

$hasResponsive = true;
foreach ($responsivePatterns as $pattern) {
    if (strpos($listTemplate, $pattern) === false || strpos($detailTemplate, $pattern) === false) {
        $hasResponsive = false;
        break;
    }
}

if ($hasResponsive) {
    echo "✓ 响应式设计已实现\n";
} else {
    echo "✗ 响应式设计未完整实现\n";
}

// 测试9：无障碍访问检查
echo "\n9. 检查无障碍访问特性...\n";
$a11yPatterns = [
    'role=',
    'aria-label',
    'alt=',
    'lang="zh-CN"'
];

$hasA11y = true;
foreach ($a11yPatterns as $pattern) {
    if (strpos($listTemplate, $pattern) === false && strpos($detailTemplate, $pattern) === false) {
        $hasA11y = false;
        break;
    }
}

if ($hasA11y) {
    echo "✓ 无障碍访问特性已实现\n";
} else {
    echo "✗ 无障碍访问特性未完整实现\n";
}

// 测试10：性能优化检查
echo "\n10. 检查性能优化特性...\n";
$performanceFeatures = [
    'lazy loading' => 'loading="lazy"',
    'font optimization' => 'font-display',
    'image optimization' => 'data-src'
];

foreach ($performanceFeatures as $name => $pattern) {
    if (strpos($listTemplate, $pattern) !== false || strpos($detailTemplate, $pattern) !== false) {
        echo "✓ {$name} 已实现\n";
    } else {
        echo "? {$name} 可选实现\n";
    }
}

echo "\n================================\n";
echo "测试完成！\n\n";

echo "使用说明：\n";
echo "1. 运行 'php init.php' 初始化项目\n";
echo "2. 访问 '/admin/login.php' 登录管理后台\n";
echo "3. 使用密码 'yishan1998' 登录\n";
echo "4. 开始发布您的文章！\n\n";

echo "注意事项：\n";
echo "- 确保Web服务器已正确配置\n";
echo "- 确保相关目录有写入权限\n";
echo "- 建议在生产环境中修改默认密码\n";
echo "================================\n";
