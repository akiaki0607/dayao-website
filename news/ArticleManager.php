<?php
/**
 * 文章管理类
 */
require_once 'SEOManager.php';

class ArticleManager {
    
    /**
     * 获取所有文章
     */
    public static function getAllArticles() {
        if (!file_exists(ARTICLES_INDEX_FILE)) {
            return [];
        }
        $content = file_get_contents(ARTICLES_INDEX_FILE);
        $articles = json_decode($content, true);
        return $articles ? $articles : [];
    }
    
    /**
     * 根据ID获取文章
     */
    public static function getArticleById($id) {
        $articles = self::getAllArticles();
        foreach ($articles as $article) {
            if ($article['id'] === $id) {
                return $article;
            }
        }
        return null;
    }
    
    /**
     * 保存文章
     */
    public static function saveArticle($data) {
        $articles = self::getAllArticles();
        
        // 如果是新文章，生成ID
        if (empty($data['id'])) {
            $data['id'] = generateId();
            $data['created_at'] = time();
            $data['updated_at'] = time();
        } else {
            // 更新现有文章
            $data['updated_at'] = time();
            // 移除旧文章
            $articles = array_filter($articles, function($article) use ($data) {
                return $article['id'] !== $data['id'];
            });
        }
        
        // 计算字数
        $data['word_count'] = countWords($data['content']);
        
        // 生成摘要
        $data['excerpt'] = getExcerpt($data['content']);
        
        // 添加到文章列表
        array_unshift($articles, $data);
        
        // 保存文章索引
        file_put_contents(ARTICLES_INDEX_FILE, json_encode($articles, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
        
        // 生成静态HTML文件
        self::generateStaticHTML($data);

        // 更新所有根目录分页
        self::generateAllIndexPages();
        
        return $data['id'];
    }
    
    /**
     * 删除文章
     */
    public static function deleteArticle($id) {
        $articles = self::getAllArticles();
        $articles = array_filter($articles, function($article) use ($id) {
            return $article['id'] !== $id;
        });
        
        // 重新索引数组
        $articles = array_values($articles);
        
        // 保存更新后的文章列表
        file_put_contents(ARTICLES_INDEX_FILE, json_encode($articles, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
        
        // 删除静态HTML文件（使用短文件名）
        $shortUrl = self::getShortUrl($id);
        $htmlFile = ARTICLES_DIR . '/' . $shortUrl;
        if (file_exists($htmlFile)) {
            unlink($htmlFile);
        }

        // 更新所有根目录分页
        self::generateAllIndexPages();
        
        return true;
    }
    
    /**
     * 获取短URL（只保留ID的后半部分）
     */
    public static function getShortUrl($articleId) {
        $parts = explode('_', $articleId);
        return end($parts) . '.html';
    }

    /**
     * 生成静态HTML文件
     */
    public static function generateStaticHTML($article) {
        $template = file_get_contents(TEMPLATES_DIR . '/article_detail.html');
        $siteConfig = getSiteConfig();
        $shortUrl = self::getShortUrl($article['id']);

        // 应用SEO规则
        $seoData = SEOManager::applyArticleSEO($article, $siteConfig);

        // 生成导航菜单HTML
        $navMenuHTML = self::generateNavMenuHTML($siteConfig);

        // 替换模板变量
        $html = str_replace([
            '{{SITE_NAME}}',
            '{{SITE_URL}}',
            '{{ARTICLE_ID}}',
            '{{ARTICLE_TITLE}}',
            '{{ARTICLE_CONTENT}}',
            '{{ARTICLE_EXCERPT}}',
            '{{ARTICLE_KEYWORDS}}',
            '{{ARTICLE_AUTHOR}}',
            '{{ARTICLE_DATE}}',
            '{{ARTICLE_WORD_COUNT}}',
            '{{ARTICLE_URL}}',
            '{{SEO_TITLE}}',
            '{{SEO_DESCRIPTION}}',
            '{{SEO_KEYWORDS}}',
            '{{NAV_MENU}}',
            '{{SITE_LOGO_TEXT}}',
            '{{COPYRIGHT_TEXT}}'
        ], [
            h($siteConfig['site_name']),
            getSiteUrl(),
            h($article['id']),
            h($article['title']),
            $article['content'], // 已经是HTML格式
            h($article['excerpt']),
            h($article['keywords'] ?? $siteConfig['site_keywords']),
            h($article['author'] ?? $siteConfig['site_author']),
            formatDate($article['created_at']),
            $article['word_count'],
            getSiteUrl() . '/articles/' . $shortUrl,
            h($seoData['title']),
            h($seoData['description']),
            h($seoData['keywords']),
            $navMenuHTML,
            h($siteConfig['site_logo_text'] ?? '移山科技'),
            self::generateCopyrightText($siteConfig)
        ], $template);

        // 保存HTML文件（使用短文件名）
        $htmlFile = ARTICLES_DIR . '/' . $shortUrl;
        file_put_contents($htmlFile, $html);

        return $htmlFile;
    }
    
    /**
     * 生成根目录列表页HTML（支持分页）
     */
    public static function generateIndexHTML($page = 1) {
        $articles = self::getAllArticles();
        $siteConfig = getSiteConfig();
        $template = file_get_contents(TEMPLATES_DIR . '/index_template.html');

        $perPage = $siteConfig['articles_per_page'];
        $totalArticles = count($articles);
        $totalPages = ceil($totalArticles / $perPage);

        // 计算分页
        $offset = ($page - 1) * $perPage;
        $pageArticles = array_slice($articles, $offset, $perPage);

        // 生成文章列表HTML（极简导航设计）
        if (empty($pageArticles)) {
            $articlesHTML = '<div class="empty-state">';
            $articlesHTML .= '<h3>暂无文章</h3>';
            $articlesHTML .= '<p>敬请期待更多精彩内容</p>';
            $articlesHTML .= '</div>';
            $paginationHTML = '';
        } else {
            $articlesHTML = '';
            foreach ($pageArticles as $article) {
                $shortUrl = self::getShortUrl($article['id']);
                $articlesHTML .= '<a href="articles/' . h($shortUrl) . '" class="article-link">';
                $articlesHTML .= '<div class="article-title">' . h($article['title']) . '</div>';
                $articlesHTML .= '<div class="article-meta">';
                $articlesHTML .= formatDate($article['created_at']);
                if (!empty($article['author'])) {
                    $articlesHTML .= ' · ' . h($article['author']);
                }
                $articlesHTML .= '</div>';
                $articlesHTML .= '</a>';
            }

            // 生成分页HTML
            $paginationHTML = self::generatePaginationHTML($page, $totalPages);
        }

        // 应用SEO规则
        $seoData = SEOManager::applyIndexSEO($siteConfig);

        // 替换模板变量
        $html = str_replace([
            '{{SITE_NAME}}',
            '{{SITE_DESCRIPTION}}',
            '{{SITE_KEYWORDS}}',
            '{{SITE_URL}}',
            '{{ARTICLES_LIST}}',
            '{{PAGINATION}}',
            '{{SEO_TITLE}}',
            '{{SEO_DESCRIPTION}}',
            '{{SEO_KEYWORDS}}',
            '{{SITE_LOGO_TEXT}}',
            '{{COPYRIGHT_TEXT}}'
        ], [
            h($siteConfig['site_name']),
            h($siteConfig['site_description']),
            h($siteConfig['site_keywords']),
            getSiteUrl(),
            $articlesHTML,
            $paginationHTML,
            h($seoData['title']),
            h($seoData['description']),
            h($seoData['keywords']),
            h($siteConfig['site_logo_text'] ?? '移山科技'),
            self::generateCopyrightText($siteConfig)
        ], $template);

        // 保存到根目录
        $filename = $page === 1 ? 'index.html' : "page-{$page}.html";
        file_put_contents(ROOT_DIR . '/' . $filename, $html);

        return true;
    }

    /**
     * 生成所有根目录分页
     */
    public static function generateAllIndexPages() {
        $articles = self::getAllArticles();
        $siteConfig = getSiteConfig();
        $perPage = $siteConfig['articles_per_page'];
        $totalPages = max(1, ceil(count($articles) / $perPage));

        // 清理旧的分页文件
        $oldFiles = glob(ROOT_DIR . '/page-*.html');
        foreach ($oldFiles as $file) {
            unlink($file);
        }

        // 生成所有分页
        for ($page = 1; $page <= $totalPages; $page++) {
            self::generateIndexHTML($page);
        }

        return $totalPages;
    }

    /**
     * 生成分页HTML
     */
    private static function generatePaginationHTML($currentPage, $totalPages) {
        if ($totalPages <= 1) {
            return '';
        }

        $html = '<nav class="pagination" aria-label="文章分页">';
        $html .= '<ul class="pagination-list">';

        // 上一页
        if ($currentPage > 1) {
            $prevPage = $currentPage - 1;
            $prevUrl = $prevPage === 1 ? 'index.html' : "page-{$prevPage}.html";
            $html .= '<li><a href="' . $prevUrl . '" class="pagination-link" aria-label="上一页">‹ 上一页</a></li>';
        }

        // 页码
        for ($i = 1; $i <= $totalPages; $i++) {
            $url = $i === 1 ? 'index.html' : "page-{$i}.html";
            $active = $i === $currentPage ? ' active' : '';
            $html .= '<li><a href="' . $url . '" class="pagination-link' . $active . '">' . $i . '</a></li>';
        }

        // 下一页
        if ($currentPage < $totalPages) {
            $nextPage = $currentPage + 1;
            $nextUrl = "page-{$nextPage}.html";
            $html .= '<li><a href="' . $nextUrl . '" class="pagination-link" aria-label="下一页">下一页 ›</a></li>';
        }

        $html .= '</ul>';
        $html .= '</nav>';

        return $html;
    }

    /**
     * 生成导航菜单HTML
     */
    private static function generateNavMenuHTML($siteConfig) {
        $navMenu = $siteConfig['nav_menu'] ?? [];
        $html = '';

        foreach ($navMenu as $item) {
            if (!empty($item['name']) && !empty($item['url'])) {
                $html .= '<a href="' . h($item['url']) . '">' . h($item['name']) . '</a>';
            }
        }

        return $html;
    }

    /**
     * 生成版权信息文本
     */
    private static function generateCopyrightText($siteConfig) {
        $copyrightText = $siteConfig['copyright_text'] ?? '移山科技';
        $copyrightYear = $siteConfig['copyright_year'] ?? date('Y');

        return "&copy; {$copyrightYear} {$copyrightText}. All rights reserved.";
    }
}
