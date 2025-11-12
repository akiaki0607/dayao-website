<?php
require_once 'auth.php';
require_once '../config.php';
require_once '../ArticleManager.php';

$message = '';
$messageType = '';

// 处理表单提交
if ($_POST && verifyCSRFToken($_POST['csrf_token'] ?? '')) {
    $settings = [
        'site_name' => trim($_POST['site_name'] ?? ''),
        'site_description' => trim($_POST['site_description'] ?? ''),
        'site_keywords' => trim($_POST['site_keywords'] ?? ''),
        'site_author' => trim($_POST['site_author'] ?? ''),
        'site_url' => trim($_POST['site_url'] ?? ''),
        'articles_per_page' => intval($_POST['articles_per_page'] ?? 10),
        
        // SEO标题规则
        'index_title_rule' => trim($_POST['index_title_rule'] ?? ''),
        'article_title_rule' => trim($_POST['article_title_rule'] ?? ''),
        
        // Meta描述规则
        'index_description_rule' => trim($_POST['index_description_rule'] ?? ''),
        'article_description_rule' => trim($_POST['article_description_rule'] ?? ''),
        
        // 关键词规则
        'index_keywords_rule' => trim($_POST['index_keywords_rule'] ?? ''),
        'article_keywords_rule' => trim($_POST['article_keywords_rule'] ?? ''),

        // 导航菜单设置
        'nav_menu' => [
            [
                'name' => trim($_POST['nav_1_name'] ?? ''),
                'url' => trim($_POST['nav_1_url'] ?? '')
            ],
            [
                'name' => trim($_POST['nav_2_name'] ?? ''),
                'url' => trim($_POST['nav_2_url'] ?? '')
            ],
            [
                'name' => trim($_POST['nav_3_name'] ?? ''),
                'url' => trim($_POST['nav_3_url'] ?? '')
            ]
        ],

        // 首页和版权设置
        'site_logo_text' => trim($_POST['site_logo_text'] ?? ''),
        'copyright_text' => trim($_POST['copyright_text'] ?? ''),
        'copyright_year' => trim($_POST['copyright_year'] ?? '')
    ];
    
    // 验证必填字段
    if (empty($settings['site_name']) || empty($settings['site_description'])) {
        $message = '网站名称和描述不能为空';
        $messageType = 'error';
    } else {
        // 保存设置
        if (file_put_contents(SITE_CONFIG_FILE, json_encode($settings, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE))) {
            // 重新生成所有页面
            ArticleManager::generateAllIndexPages();
            
            // 重新生成所有文章页面
            $articles = ArticleManager::getAllArticles();
            foreach ($articles as $article) {
                ArticleManager::generateStaticHTML($article);
            }
            
            $message = '设置保存成功，所有页面已重新生成';
            $messageType = 'success';
        } else {
            $message = '设置保存失败';
            $messageType = 'error';
        }
    }
}

// 获取当前设置
$currentSettings = getSiteConfig();
$csrfToken = generateCSRFToken();
?>
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>网站设置 - GEO文章发布工具</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
            background-color: #f5f7fa;
            line-height: 1.6;
        }
        
        .header {
            background: white;
            padding: 20px 0;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
            margin-bottom: 30px;
        }
        
        .container {
            max-width: 800px;
            margin: 0 auto;
            padding: 0 20px;
        }
        
        .header-content {
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        
        .header h1 {
            color: #333;
            font-size: 24px;
        }
        
        .btn {
            padding: 10px 20px;
            border: none;
            border-radius: 6px;
            font-size: 14px;
            font-weight: 500;
            cursor: pointer;
            text-decoration: none;
            display: inline-flex;
            align-items: center;
            gap: 8px;
            transition: all 0.2s ease;
        }
        
        .btn-secondary {
            background: #6c757d;
            color: white;
        }
        
        .btn-secondary:hover {
            background: #545b62;
        }
        
        .btn-primary {
            background: #007bff;
            color: white;
        }
        
        .btn-primary:hover {
            background: #0056b3;
        }
        
        .settings-form {
            background: white;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
            overflow: hidden;
        }
        
        .form-section {
            padding: 30px;
            border-bottom: 1px solid #eee;
        }
        
        .form-section:last-child {
            border-bottom: none;
        }
        
        .section-title {
            font-size: 18px;
            font-weight: 600;
            color: #333;
            margin-bottom: 20px;
        }

        .section-description {
            color: #666;
            margin-bottom: 25px;
            line-height: 1.5;
        }
        
        .form-row {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
            margin-bottom: 20px;
        }
        
        .form-group {
            margin-bottom: 20px;
        }
        
        .form-group.full-width {
            grid-column: 1 / -1;
        }
        
        .form-group label {
            display: block;
            margin-bottom: 8px;
            color: #333;
            font-weight: 500;
        }
        
        .form-group input,
        .form-group textarea {
            width: 100%;
            padding: 12px 16px;
            border: 2px solid #e1e5e9;
            border-radius: 8px;
            font-size: 14px;
            transition: border-color 0.3s ease;
        }
        
        .form-group input:focus,
        .form-group textarea:focus {
            outline: none;
            border-color: #007bff;
        }
        
        .form-group textarea {
            resize: vertical;
            min-height: 80px;
        }
        
        .form-help {
            font-size: 12px;
            color: #666;
            margin-top: 5px;
        }

        .input-group {
            display: flex;
            gap: 10px;
            align-items: stretch;
        }

        .input-group input {
            flex: 1;
        }

        .input-group .btn {
            white-space: nowrap;
        }

        /* Navigation Menu Settings */
        .nav-menu-items {
            margin-bottom: 20px;
        }

        .nav-item {
            background: #f8f9fa;
            border: 1px solid #e9ecef;
            border-radius: 8px;
            padding: 20px;
            margin-bottom: 15px;
        }

        .nav-item:last-child {
            margin-bottom: 0;
        }

        .nav-item h4 {
            color: #495057;
            font-size: 14px;
            font-weight: 600;
            margin-bottom: 15px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        
        .message {
            padding: 15px;
            border-radius: 8px;
            margin-bottom: 20px;
            font-weight: 500;
        }
        
        .message.success {
            background: #d4edda;
            color: #155724;
            border: 1px solid #c3e6cb;
        }
        
        .message.error {
            background: #f8d7da;
            color: #721c24;
            border: 1px solid #f5c6cb;
        }
        
        .form-actions {
            padding: 20px 30px;
            background: #f8f9fa;
            text-align: right;
        }
        
        @media (max-width: 768px) {
            .form-row {
                grid-template-columns: 1fr;
                gap: 0;
            }
            
            .header-content {
                flex-direction: column;
                gap: 15px;
            }
        }
    </style>
</head>
<body>
    <div class="header">
        <div class="container">
            <div class="header-content">
                <h1>网站设置</h1>
                <a href="index.php" class="btn btn-secondary">返回管理</a>
            </div>
        </div>
    </div>
    
    <div class="container">
        <?php if ($message): ?>
            <div class="message <?php echo $messageType; ?>">
                <?php echo h($message); ?>
            </div>
        <?php endif; ?>
        
        <form method="POST" class="settings-form">
            <input type="hidden" name="csrf_token" value="<?php echo $csrfToken; ?>">
            
            <!-- 基本设置 -->
            <div class="form-section">
                <h2 class="section-title">基本设置</h2>
                
                <div class="form-row">
                    <div class="form-group">
                        <label for="site_name">网站名称</label>
                        <input type="text" id="site_name" name="site_name" value="<?php echo h($currentSettings['site_name']); ?>" required>
                    </div>
                    <div class="form-group">
                        <label for="site_author">网站作者</label>
                        <input type="text" id="site_author" name="site_author" value="<?php echo h($currentSettings['site_author']); ?>">
                    </div>
                </div>
                
                <div class="form-group">
                    <label for="site_description">网站描述</label>
                    <textarea id="site_description" name="site_description" required><?php echo h($currentSettings['site_description']); ?></textarea>
                </div>
                
                <div class="form-row">
                    <div class="form-group">
                        <label for="site_url">网站URL</label>
                        <div class="input-group">
                            <input type="url" id="site_url" name="site_url" value="<?php echo h($currentSettings['site_url']); ?>" placeholder="https://yourdomain.com">
                            <button type="button" class="btn btn-secondary" onclick="autoDetectUrl()">自动检测</button>
                        </div>
                        <div class="form-help">完整的网站URL，用于生成正确的Schema.org标签和SEO链接。请勿在末尾添加斜杠。</div>
                    </div>
                    <div class="form-group">
                        <label for="articles_per_page">每页文章数</label>
                        <input type="number" id="articles_per_page" name="articles_per_page" value="<?php echo intval($currentSettings['articles_per_page']); ?>" min="1" max="50">
                    </div>
                </div>
                
                <div class="form-group">
                    <label for="site_keywords">网站关键词</label>
                    <input type="text" id="site_keywords" name="site_keywords" value="<?php echo h($currentSettings['site_keywords']); ?>">
                    <div class="form-help">多个关键词用逗号分隔</div>
                </div>
            </div>
            
            <!-- SEO标题规则 -->
            <div class="form-section">
                <h2 class="section-title">SEO标题规则</h2>
                
                <div class="form-group">
                    <label for="index_title_rule">首页标题规则</label>
                    <input type="text" id="index_title_rule" name="index_title_rule" value="<?php echo h($currentSettings['index_title_rule'] ?? '{site_name}'); ?>">
                    <div class="form-help">可用变量：{site_name}, {site_description}</div>
                </div>
                
                <div class="form-group">
                    <label for="article_title_rule">文章页标题规则</label>
                    <input type="text" id="article_title_rule" name="article_title_rule" value="<?php echo h($currentSettings['article_title_rule'] ?? '{article_title} - {site_name}'); ?>">
                    <div class="form-help">可用变量：{article_title}, {site_name}, {article_author}</div>
                </div>
            </div>
            
            <!-- Meta描述规则 -->
            <div class="form-section">
                <h2 class="section-title">Meta描述规则</h2>
                
                <div class="form-group">
                    <label for="index_description_rule">首页描述规则</label>
                    <textarea id="index_description_rule" name="index_description_rule"><?php echo h($currentSettings['index_description_rule'] ?? '{site_description}'); ?></textarea>
                    <div class="form-help">可用变量：{site_name}, {site_description}</div>
                </div>
                
                <div class="form-group">
                    <label for="article_description_rule">文章页描述规则</label>
                    <textarea id="article_description_rule" name="article_description_rule"><?php echo h($currentSettings['article_description_rule'] ?? '{article_excerpt}'); ?></textarea>
                    <div class="form-help">可用变量：{article_title}, {article_excerpt}, {article_author}, {site_name}</div>
                </div>
            </div>
            
            <!-- 关键词规则 -->
            <div class="form-section">
                <h2 class="section-title">关键词规则</h2>

                <div class="form-group">
                    <label for="index_keywords_rule">首页关键词规则</label>
                    <input type="text" id="index_keywords_rule" name="index_keywords_rule" value="<?php echo h($currentSettings['index_keywords_rule'] ?? '{site_keywords}'); ?>">
                    <div class="form-help">可用变量：{site_keywords}, {site_name}</div>
                </div>

                <div class="form-group">
                    <label for="article_keywords_rule">文章页关键词规则</label>
                    <input type="text" id="article_keywords_rule" name="article_keywords_rule" value="<?php echo h($currentSettings['article_keywords_rule'] ?? '{article_keywords}, {site_keywords}'); ?>">
                    <div class="form-help">可用变量：{article_keywords}, {site_keywords}, {article_title}</div>
                </div>
            </div>

            <!-- 导航菜单设置 -->
            <div class="form-section">
                <h2 class="section-title">导航菜单设置</h2>
                <p class="section-description">设置文章详情页右上角的导航菜单，最多支持3个菜单项。留空则不显示该菜单项。</p>

                <?php
                $navMenu = $currentSettings['nav_menu'] ?? [
                    ['name' => '首页', 'url' => '../index.html'],
                    ['name' => '关于', 'url' => '../about.html'],
                    ['name' => '联系', 'url' => '../contact.html']
                ];
                ?>

                <div class="nav-menu-items">
                    <?php for ($i = 0; $i < 3; $i++): ?>
                        <div class="nav-item">
                            <h4>菜单项 <?php echo $i + 1; ?></h4>
                            <div class="form-row">
                                <div class="form-group">
                                    <label for="nav_<?php echo $i + 1; ?>_name">菜单名称</label>
                                    <input type="text" id="nav_<?php echo $i + 1; ?>_name" name="nav_<?php echo $i + 1; ?>_name"
                                           value="<?php echo h($navMenu[$i]['name'] ?? ''); ?>" placeholder="例如：首页">
                                </div>
                                <div class="form-group">
                                    <label for="nav_<?php echo $i + 1; ?>_url">链接地址</label>
                                    <input type="text" id="nav_<?php echo $i + 1; ?>_url" name="nav_<?php echo $i + 1; ?>_url"
                                           value="<?php echo h($navMenu[$i]['url'] ?? ''); ?>" placeholder="例如：../index.html">
                                </div>
                            </div>
                        </div>
                    <?php endfor; ?>
                </div>

                <div class="form-help">
                    <strong>链接地址说明：</strong><br>
                    • 相对链接：../index.html（推荐，指向网站根目录的文件）<br>
                    • 绝对链接：https://yourdomain.com/page.html<br>
                    • 外部链接：https://example.com<br>
                    • 锚点链接：#section（页面内跳转）
                </div>
            </div>

            <!-- 首页和版权设置 -->
            <div class="form-section">
                <h2 class="section-title">首页和版权设置</h2>
                <p class="section-description">自定义首页标题和网站版权信息，这些设置将应用到首页和文章详情页。</p>

                <div class="form-group">
                    <label for="site_logo_text">首页标题文字</label>
                    <input type="text" id="site_logo_text" name="site_logo_text"
                           value="<?php echo h($currentSettings['site_logo_text'] ?? '移山科技'); ?>"
                           placeholder="移山科技">
                    <div class="form-help">显示在首页和文章详情页左上角的标题文字</div>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label for="copyright_text">版权所有者</label>
                        <input type="text" id="copyright_text" name="copyright_text"
                               value="<?php echo h($currentSettings['copyright_text'] ?? '移山科技'); ?>"
                               placeholder="移山科技">
                        <div class="form-help">版权信息中的所有者名称</div>
                    </div>
                    <div class="form-group">
                        <label for="copyright_year">版权年份</label>
                        <input type="text" id="copyright_year" name="copyright_year"
                               value="<?php echo h($currentSettings['copyright_year'] ?? date('Y')); ?>"
                               placeholder="<?php echo date('Y'); ?>">
                        <div class="form-help">版权起始年份，如：2025 或 2023-2025</div>
                    </div>
                </div>

                <div class="copyright-preview">
                    <h4>版权信息预览</h4>
                    <div class="preview-copyright" id="copyrightPreview">
                        &copy; <?php echo date('Y'); ?> <?php echo h($currentSettings['copyright_text'] ?? '移山科技'); ?>. All rights reserved.
                    </div>
                </div>
            </div>
            
            <div class="form-actions">
                <button type="submit" class="btn btn-primary">保存设置</button>
            </div>
        </form>

        <!-- SEO预览 -->
        <div class="settings-form" style="margin-top: 30px;">
            <div class="form-section">
                <h2 class="section-title">SEO预览</h2>
                <div class="seo-preview">
                    <div class="preview-item">
                        <h4>首页标题预览</h4>
                        <div class="preview-text" id="indexTitlePreview"><?php echo h($currentSettings['site_name']); ?></div>
                    </div>
                    <div class="preview-item">
                        <h4>文章页标题预览</h4>
                        <div class="preview-text" id="articleTitlePreview">示例文章标题 - <?php echo h($currentSettings['site_name']); ?></div>
                    </div>
                    <div class="preview-item">
                        <h4>导航菜单预览</h4>
                        <div class="nav-preview" id="navMenuPreview">
                            <span class="nav-logo">移山科技</span>
                            <div class="nav-links" id="navLinksPreview">
                                <!-- 导航链接将通过JavaScript动态生成 -->
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <script>
        // 实时预览功能
        function updatePreview() {
            const siteName = document.getElementById('site_name').value || '网站名称';
            const siteDescription = document.getElementById('site_description').value || '网站描述';
            const indexTitleRule = document.getElementById('index_title_rule').value || '{site_name}';
            const articleTitleRule = document.getElementById('article_title_rule').value || '{article_title} - {site_name}';

            // 更新首页标题预览
            let indexTitle = indexTitleRule
                .replace('{site_name}', siteName)
                .replace('{site_description}', siteDescription);
            document.getElementById('indexTitlePreview').textContent = indexTitle;

            // 更新文章页标题预览
            let articleTitle = articleTitleRule
                .replace('{article_title}', '示例文章标题')
                .replace('{site_name}', siteName)
                .replace('{article_author}', '示例作者');
            document.getElementById('articleTitlePreview').textContent = articleTitle;

            // 更新导航菜单预览
            updateNavPreview();
        }

        // 更新导航菜单预览
        function updateNavPreview() {
            const navLinksContainer = document.getElementById('navLinksPreview');
            navLinksContainer.innerHTML = '';

            for (let i = 1; i <= 3; i++) {
                const name = document.getElementById('nav_' + i + '_name').value;
                const url = document.getElementById('nav_' + i + '_url').value;

                if (name && url) {
                    const link = document.createElement('a');
                    link.href = '#';
                    link.textContent = name;
                    link.onclick = function(e) { e.preventDefault(); };
                    navLinksContainer.appendChild(link);
                }
            }

            if (navLinksContainer.children.length === 0) {
                navLinksContainer.innerHTML = '<span style="color: #999; font-style: italic;">暂无菜单项</span>';
            }
        }

        // 更新版权信息预览
        function updateCopyrightPreview() {
            const copyrightText = document.getElementById('copyright_text').value || '移山科技';
            const copyrightYear = document.getElementById('copyright_year').value || new Date().getFullYear();

            const copyrightPreview = `&copy; ${copyrightYear} ${copyrightText}. All rights reserved.`;
            document.getElementById('copyrightPreview').innerHTML = copyrightPreview;
        }

        // 绑定事件监听器
        document.getElementById('site_name').addEventListener('input', updatePreview);
        document.getElementById('site_description').addEventListener('input', updatePreview);
        document.getElementById('index_title_rule').addEventListener('input', updatePreview);
        document.getElementById('article_title_rule').addEventListener('input', updatePreview);

        // 绑定导航菜单输入框事件
        for (let i = 1; i <= 3; i++) {
            document.getElementById('nav_' + i + '_name').addEventListener('input', updateNavPreview);
            document.getElementById('nav_' + i + '_url').addEventListener('input', updateNavPreview);
        }

        // 绑定版权信息输入框事件
        document.getElementById('copyright_text').addEventListener('input', updateCopyrightPreview);
        document.getElementById('copyright_year').addEventListener('input', updateCopyrightPreview);

        // 初始化预览
        updatePreview();
        updateCopyrightPreview();

        // 自动检测URL功能
        function autoDetectUrl() {
            const protocol = window.location.protocol;
            const hostname = window.location.hostname;
            const port = window.location.port;

            let url = protocol + '//' + hostname;

            // 只有非标准端口才添加端口号
            if (port &&
                !((protocol === 'http:' && port === '80') ||
                  (protocol === 'https:' && port === '443'))) {
                url += ':' + port;
            }

            document.getElementById('site_url').value = url;
            updatePreview();
        }
    </script>

    <style>
        .seo-preview {
            background: #f8f9fa;
            padding: 20px;
            border-radius: 8px;
        }

        .preview-item {
            margin-bottom: 20px;
        }

        .preview-item:last-child {
            margin-bottom: 0;
        }

        .preview-item h4 {
            color: #333;
            margin-bottom: 8px;
            font-size: 14px;
        }

        .preview-text {
            background: white;
            padding: 12px;
            border-radius: 4px;
            border: 1px solid #ddd;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            color: #1a0dab;
            font-size: 18px;
            line-height: 1.2;
        }

        .nav-preview {
            background: white;
            padding: 15px 20px;
            border-radius: 4px;
            border: 1px solid #ddd;
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }

        .nav-logo {
            font-size: 20px;
            font-weight: 700;
            color: #333;
        }

        .nav-links {
            display: flex;
            gap: 30px;
        }

        .nav-links a {
            color: #6b7280;
            text-decoration: none;
            font-weight: 500;
            font-size: 14px;
        }

        .nav-links a:hover {
            color: #1f2937;
        }

        /* Copyright Preview */
        .copyright-preview {
            margin-top: 20px;
            padding: 15px;
            background: #f8f9fa;
            border-radius: 8px;
            border: 1px solid #e9ecef;
        }

        .copyright-preview h4 {
            color: #495057;
            font-size: 14px;
            font-weight: 600;
            margin-bottom: 10px;
        }

        .preview-copyright {
            background: white;
            padding: 12px;
            border-radius: 4px;
            border: 1px solid #ddd;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            color: #6b7280;
            font-size: 14px;
            text-align: center;
        }
    </style>
</body>
</html>
