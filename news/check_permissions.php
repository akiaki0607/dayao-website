<?php
/**
 * GEO文章发布工具 - 权限检查脚本
 * 用于检查服务器部署后的文件权限是否正确
 */

echo "GEO文章发布工具 - 权限检查\n";
echo "================================\n\n";

$errors = 0;
$warnings = 0;

// 检查PHP版本
echo "1. PHP环境检查...\n";
if (version_compare(PHP_VERSION, '7.4.0') >= 0) {
    echo "✓ PHP版本: " . PHP_VERSION . " (符合要求)\n";
} else {
    echo "✗ PHP版本过低: " . PHP_VERSION . " (需要7.4+)\n";
    $errors++;
}

// 检查必要的PHP扩展
$required_extensions = ['json', 'mbstring'];
foreach ($required_extensions as $ext) {
    if (extension_loaded($ext)) {
        echo "✓ PHP扩展 {$ext} 已加载\n";
    } else {
        echo "✗ PHP扩展 {$ext} 未加载\n";
        $errors++;
    }
}

echo "\n2. 目录权限检查...\n";

// 需要写入权限的目录
$writable_dirs = [
    '.' => '根目录',
    'data' => '数据目录',
    'articles' => '文章目录'
];

foreach ($writable_dirs as $dir => $name) {
    if (is_dir($dir)) {
        if (is_writable($dir)) {
            $perms = substr(sprintf('%o', fileperms($dir)), -3);
            echo "✓ {$name} ({$dir}) 可写 - 权限: {$perms}\n";
        } else {
            echo "✗ {$name} ({$dir}) 不可写\n";
            $errors++;
        }
    } else {
        echo "✗ {$name} ({$dir}) 目录不存在\n";
        $errors++;
    }
}

echo "\n3. 文件权限检查...\n";

// 检查关键文件
$files_to_check = [
    'config.php' => '配置文件',
    'init.php' => '初始化脚本',
    'ArticleManager.php' => '文章管理类',
    'admin/index.php' => '管理后台',
    'admin/settings.php' => '设置页面'
];

foreach ($files_to_check as $file => $name) {
    if (file_exists($file)) {
        $perms = substr(sprintf('%o', fileperms($file)), -3);
        if (is_readable($file)) {
            echo "✓ {$name} ({$file}) 可读 - 权限: {$perms}\n";
        } else {
            echo "✗ {$name} ({$file}) 不可读\n";
            $errors++;
        }
    } else {
        echo "✗ {$name} ({$file}) 文件不存在\n";
        $errors++;
    }
}

echo "\n4. 数据文件检查...\n";

// 检查数据文件
$data_files = [
    'data/articles.json' => '文章索引',
    'data/site_config.json' => '网站配置'
];

foreach ($data_files as $file => $name) {
    if (file_exists($file)) {
        if (is_readable($file) && is_writable($file)) {
            $perms = substr(sprintf('%o', fileperms($file)), -3);
            echo "✓ {$name} ({$file}) 可读写 - 权限: {$perms}\n";
        } else {
            echo "✗ {$name} ({$file}) 权限不足\n";
            $errors++;
        }
    } else {
        echo "⚠ {$name} ({$file}) 不存在，将自动创建\n";
        $warnings++;
    }
}

echo "\n5. Web服务器配置检查...\n";

// 检查.htaccess
if (file_exists('.htaccess')) {
    echo "✓ .htaccess 文件存在\n";
} else {
    echo "⚠ .htaccess 文件不存在，可能影响安全性\n";
    $warnings++;
}

// 检查robots.txt
if (file_exists('robots.txt')) {
    echo "✓ robots.txt 文件存在\n";
} else {
    echo "⚠ robots.txt 文件不存在\n";
    $warnings++;
}

echo "\n6. 安全检查...\n";

// 检查敏感文件是否可直接访问
$sensitive_files = [
    'config.php',
    'data/articles.json',
    'data/site_config.json'
];

foreach ($sensitive_files as $file) {
    if (file_exists($file)) {
        $perms = substr(sprintf('%o', fileperms($file)), -3);
        if ($perms > 644) {
            echo "⚠ {$file} 权限过高 ({$perms})，建议设置为644或更低\n";
            $warnings++;
        } else {
            echo "✓ {$file} 权限安全 ({$perms})\n";
        }
    }
}

echo "\n7. 功能测试...\n";

// 测试文章管理功能
try {
    require_once 'config.php';
    require_once 'ArticleManager.php';
    
    // 测试获取文章列表
    $articles = ArticleManager::getAllArticles();
    echo "✓ 文章管理功能正常，当前文章数: " . count($articles) . "\n";
    
    // 测试配置读取
    $config = getSiteConfig();
    echo "✓ 配置读取功能正常\n";
    
} catch (Exception $e) {
    echo "✗ 功能测试失败: " . $e->getMessage() . "\n";
    $errors++;
}

echo "\n================================\n";
echo "权限检查完成\n";
echo "================================\n";

if ($errors > 0) {
    echo "❌ 发现 {$errors} 个错误，需要修复\n";
    exit(1);
} elseif ($warnings > 0) {
    echo "⚠️  发现 {$warnings} 个警告，建议处理\n";
    exit(0);
} else {
    echo "✅ 所有检查通过，系统可以正常运行\n";
    exit(0);
}

echo "\n修复建议:\n";
echo "1. 设置目录权限: chmod 755 data articles\n";
echo "2. 设置文件权限: chmod 644 *.php\n";
echo "3. 设置敏感文件权限: chmod 600 config.php data/*.json\n";
echo "4. 运行部署脚本: bash deploy.sh\n";
?>
