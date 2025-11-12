<?php
/**
 * GEO文章发布工具 - 配置文件
 * 作者：AI助手
 * 版本：1.0
 * 日期：2025-09-08
 */

// 基础配置
define('ADMIN_PASSWORD', 'yishan1998');
define('SESSION_NAME', 'geo_article_admin');
define('TIMEZONE', 'Asia/Shanghai');

// 目录配置
define('ROOT_DIR', __DIR__);
define('ADMIN_DIR', ROOT_DIR . '/admin');
define('PUBLIC_DIR', ROOT_DIR . '/public');
define('ARTICLES_DIR', ROOT_DIR . '/articles');
define('DATA_DIR', ROOT_DIR . '/data');
define('TEMPLATES_DIR', ROOT_DIR . '/templates');

// 文件配置
define('ARTICLES_INDEX_FILE', DATA_DIR . '/articles.json');
define('SITE_CONFIG_FILE', DATA_DIR . '/site_config.json');
// 网站配置
$site_config = [
    'site_name' => '移山科技内容中心',
    'site_description' => '移山科技内容中心',
    'site_keywords' => 'GEO,移山科技',
    'site_author' => '移山科技内容中心',
    'site_url' => 'http://localhost',
    'articles_per_page' => 10,

    // SEO规则
    'index_title_rule' => '{site_name}',
    'article_title_rule' => '{article_title} - {site_name}',
    'index_description_rule' => '{site_description}',
    'article_description_rule' => '{article_excerpt}',
    'index_keywords_rule' => '{site_keywords}',
    'article_keywords_rule' => '{article_keywords}, {site_keywords}',

    // 导航菜单
    'nav_menu' => [
        ['name' => '首页', 'url' => '../index.html'],
        ['name' => '关于', 'url' => '../about.html'],
        ['name' => '联系', 'url' => '../contact.html']
    ],

    // 首页和版权设置
    'site_logo_text' => '移山科技',
    'copyright_text' => '移山科技',
    'copyright_year' => date('Y')
];

// 初始化时区
date_default_timezone_set(TIMEZONE);

// 创建必要的目录
$directories = [ADMIN_DIR, PUBLIC_DIR, ARTICLES_DIR, DATA_DIR, TEMPLATES_DIR];
foreach ($directories as $dir) {
    if (!is_dir($dir)) {
        mkdir($dir, 0755, true);
    }
}

// 初始化文章索引文件
if (!file_exists(ARTICLES_INDEX_FILE)) {
    file_put_contents(ARTICLES_INDEX_FILE, json_encode([], JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
}

// 初始化网站配置文件
if (!file_exists(SITE_CONFIG_FILE)) {
    file_put_contents(SITE_CONFIG_FILE, json_encode($site_config, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
}

/**
 * 获取网站配置
 */
function getSiteConfig() {
    global $site_config;
    if (file_exists(SITE_CONFIG_FILE)) {
        $config = json_decode(file_get_contents(SITE_CONFIG_FILE), true);
        return $config ? $config : $site_config;
    }
    return $site_config;
}

/**
 * 生成唯一ID
 */
function generateId() {
    return date('YmdHis') . '_' . substr(md5(uniqid()), 0, 8);
}

/**
 * 安全的HTML输出
 */
function h($str) {
    return htmlspecialchars($str, ENT_QUOTES, 'UTF-8');
}

/**
 * 计算文章字数（中英文混合）
 */
function countWords($content) {
    // 移除HTML标签
    $text = strip_tags($content);
    // 计算中文字符
    $chinese = preg_match_all('/[\x{4e00}-\x{9fff}]/u', $text);
    // 计算英文单词
    $english = str_word_count(preg_replace('/[\x{4e00}-\x{9fff}]/u', '', $text));
    return $chinese + $english;
}

/**
 * 格式化日期
 */
function formatDate($timestamp) {
    return date('Y-m-d H:i:s', $timestamp);
}

/**
 * 自动检测网站URL
 */
function detectSiteUrl() {
    // 如果在命令行环境下，返回默认值
    if (php_sapi_name() === 'cli') {
        return 'http://localhost:8081';
    }

    $protocol = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? 'https' : 'http';
    $host = $_SERVER['HTTP_HOST'] ?? 'localhost';

    // 移除端口号（如果是标准端口）
    if (($protocol === 'http' && strpos($host, ':80') !== false) ||
        ($protocol === 'https' && strpos($host, ':443') !== false)) {
        $host = preg_replace('/:(80|443)$/', '', $host);
    }

    return $protocol . '://' . $host;
}

/**
 * 获取正确的网站URL（优先使用配置，否则自动检测）
 */
function getSiteUrl() {
    $config = getSiteConfig();
    $configUrl = $config['site_url'] ?? '';

    // 如果配置的URL是localhost或为空，则自动检测
    if (empty($configUrl) || strpos($configUrl, 'localhost') !== false) {
        return detectSiteUrl();
    }

    return rtrim($configUrl, '/'); // 移除末尾斜杠
}

/**
 * 获取文章摘要
 */
function getExcerpt($content, $length = 200) {
    $text = strip_tags($content);
    if (mb_strlen($text) <= $length) {
        return $text;
    }
    return mb_substr($text, 0, $length) . '...';
}
