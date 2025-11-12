<?php
require_once 'auth.php';
require_once '../config.php';
require_once '../ArticleManager.php';

$articles = ArticleManager::getAllArticles();
$siteConfig = getSiteConfig();

// 处理AJAX请求
if (isAjaxRequest()) {
    $action = $_POST['action'] ?? '';
    
    switch ($action) {
        case 'delete':
            $id = $_POST['id'] ?? '';
            if ($id && verifyCSRFToken($_POST['csrf_token'] ?? '')) {
                $result = ArticleManager::deleteArticle($id);
                jsonResponse(['success' => $result, 'message' => $result ? '文章删除成功' : '删除失败']);
            } else {
                jsonResponse(['success' => false, 'message' => '参数错误'], 400);
            }
            break;
            
        default:
            jsonResponse(['success' => false, 'message' => '未知操作'], 400);
    }
}

$csrfToken = generateCSRFToken();
?>
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>文章管理 - GEO文章发布工具</title>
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
            max-width: 1200px;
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
        
        .header-actions {
            display: flex;
            gap: 15px;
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
        
        .btn-primary {
            background: #007bff;
            color: white;
        }
        
        .btn-primary:hover {
            background: #0056b3;
        }
        
        .btn-secondary {
            background: #6c757d;
            color: white;
        }
        
        .btn-secondary:hover {
            background: #545b62;
        }
        
        .btn-danger {
            background: #dc3545;
            color: white;
        }
        
        .btn-danger:hover {
            background: #c82333;
        }
        
        .btn-success {
            background: #28a745;
            color: white;
        }
        
        .btn-success:hover {
            background: #1e7e34;
        }
        
        .btn-sm {
            padding: 6px 12px;
            font-size: 12px;
        }
        
        .stats {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 20px;
            margin-bottom: 30px;
        }
        
        .stat-card {
            background: white;
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        
        .stat-card h3 {
            color: #666;
            font-size: 14px;
            margin-bottom: 8px;
        }
        
        .stat-card .number {
            color: #333;
            font-size: 24px;
            font-weight: bold;
        }
        
        .articles-section {
            background: white;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
            overflow: hidden;
        }
        
        .section-header {
            padding: 20px;
            border-bottom: 1px solid #eee;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        
        .section-header h2 {
            color: #333;
            font-size: 18px;
        }
        
        .articles-table {
            width: 100%;
            border-collapse: collapse;
        }
        
        .articles-table th,
        .articles-table td {
            padding: 15px;
            text-align: left;
            border-bottom: 1px solid #eee;
        }
        
        .articles-table th {
            background: #f8f9fa;
            font-weight: 600;
            color: #333;
        }
        
        .articles-table tr:hover {
            background: #f8f9fa;
        }
        
        .article-title {
            font-weight: 500;
            color: #333;
        }
        
        .article-id {
            font-family: monospace;
            color: #666;
            font-size: 12px;
        }
        
        .article-link {
            color: #007bff;
            text-decoration: none;
        }
        
        .article-link:hover {
            text-decoration: underline;
        }
        
        .actions {
            display: flex;
            gap: 8px;
        }
        
        .empty-state {
            text-align: center;
            padding: 60px 20px;
            color: #666;
        }
        
        .empty-state h3 {
            margin-bottom: 10px;
            color: #333;
        }
        
        @media (max-width: 768px) {
            .header-content {
                flex-direction: column;
                gap: 15px;
            }
            
            .stats {
                grid-template-columns: 1fr;
            }
            
            .articles-table {
                font-size: 14px;
            }
            
            .articles-table th,
            .articles-table td {
                padding: 10px 8px;
            }
            
            .actions {
                flex-direction: column;
            }
        }
    </style>
</head>
<body>
    <div class="header">
        <div class="container">
            <div class="header-content">
                <h1>GEO文章发布工具</h1>
                <div class="header-actions">
                    <a href="editor.php" class="btn btn-primary">发布文章</a>
                    <a href="settings.php" class="btn btn-secondary">网站设置</a>
                    <a href="../index.html" class="btn btn-secondary" target="_blank">查看网站</a>
                    <a href="?action=logout" class="btn btn-secondary">退出登录</a>
                </div>
            </div>
        </div>
    </div>
    
    <div class="container">
        <div class="stats">
            <div class="stat-card">
                <h3>文章总数</h3>
                <div class="number"><?php echo count($articles); ?></div>
            </div>
            <div class="stat-card">
                <h3>总字数</h3>
                <div class="number"><?php echo array_sum(array_column($articles, 'word_count')); ?></div>
            </div>
            <div class="stat-card">
                <h3>网站名称</h3>
                <div class="number" style="font-size: 16px;"><?php echo h($siteConfig['site_name']); ?></div>
            </div>
        </div>
        
        <div class="articles-section">
            <div class="section-header">
                <h2>文章列表</h2>
                <a href="editor.php" class="btn btn-success btn-sm">新建文章</a>
            </div>
            
            <?php if (empty($articles)): ?>
                <div class="empty-state">
                    <h3>还没有文章</h3>
                    <p>点击"发布文章"开始创建您的第一篇文章</p>
                    <br>
                    <a href="editor.php" class="btn btn-primary">发布文章</a>
                </div>
            <?php else: ?>
                <table class="articles-table">
                    <thead>
                        <tr>
                            <th>文章信息</th>
                            <th>字数</th>
                            <th>发布时间</th>
                            <th>操作</th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php foreach ($articles as $article):
                            $shortUrl = ArticleManager::getShortUrl($article['id']);
                        ?>
                            <tr>
                                <td>
                                    <div class="article-title"><?php echo h($article['title']); ?></div>
                                    <div class="article-id">ID: <?php echo h($article['id']); ?></div>
                                    <a href="../articles/<?php echo h($shortUrl); ?>" class="article-link" target="_blank">查看文章</a>
                                </td>
                                <td><?php echo number_format($article['word_count']); ?> 字</td>
                                <td><?php echo formatDate($article['created_at']); ?></td>
                                <td>
                                    <div class="actions">
                                        <a href="editor.php?id=<?php echo h($article['id']); ?>" class="btn btn-primary btn-sm">编辑</a>
                                        <a href="../articles/<?php echo h($shortUrl); ?>" class="btn btn-secondary btn-sm" target="_blank">查看</a>
                                        <button class="btn btn-danger btn-sm" onclick="deleteArticle('<?php echo h($article['id']); ?>')">删除</button>
                                    </div>
                                </td>
            </tr>
                        <?php endforeach; ?>
                    </tbody>
                </table>
            <?php endif; ?>
        </div>
    </div>
    
    <script>
        function deleteArticle(id) {
            if (!confirm('确定要删除这篇文章吗？此操作不可恢复。')) {
                return;
            }
            
            const formData = new FormData();
            formData.append('action', 'delete');
            formData.append('id', id);
            formData.append('csrf_token', '<?php echo $csrfToken; ?>');
            
            fetch('', {
                method: 'POST',
                headers: {
                    'X-Requested-With': 'XMLHttpRequest'
                },
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    alert('文章删除成功');
                    location.reload();
                } else {
                    alert('删除失败：' + data.message);
                }
            })
            .catch(error => {
                console.error('Error:', error);
                alert('删除失败，请重试');
            });
        }
    </script>
</body>
</html>
