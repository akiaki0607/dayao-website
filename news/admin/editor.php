<?php
require_once 'auth.php';
require_once '../config.php';
require_once '../ArticleManager.php';
require_once '../MarkdownParser.php';

$editMode = false;
$article = null;
$articleId = $_GET['id'] ?? '';

// 如果是编辑模式，加载文章数据
if ($articleId) {
    $article = ArticleManager::getArticleById($articleId);
    if ($article) {
        $editMode = true;
    } else {
        header('Location: index.php');
        exit;
    }
}

// 处理AJAX请求
if (isAjaxRequest()) {
    $action = $_POST['action'] ?? '';
    
    switch ($action) {
        case 'preview':
            $markdown = $_POST['markdown'] ?? '';
            $html = MarkdownParser::parse($markdown);
            jsonResponse(['html' => $html]);
            break;
            
        case 'save':
            if (!verifyCSRFToken($_POST['csrf_token'] ?? '')) {
                jsonResponse(['success' => false, 'message' => 'CSRF验证失败'], 400);
            }
            
            $title = trim($_POST['title'] ?? '');
            $markdown = $_POST['markdown'] ?? '';
            $author = trim($_POST['author'] ?? '');
            $keywords = trim($_POST['keywords'] ?? '');
            
            if (empty($title) || empty($markdown)) {
                jsonResponse(['success' => false, 'message' => '标题和内容不能为空']);
            }
            
            // 如果没有提供标题，尝试从Markdown中提取
            if (empty($title)) {
                $title = MarkdownParser::extractTitle($markdown);
            }
            
            $html = MarkdownParser::parse($markdown);
            
            // 如果没有提供关键词，自动提取
            if (empty($keywords)) {
                $extractedKeywords = MarkdownParser::extractKeywords($html);
                $keywords = implode(', ', $extractedKeywords);
            }
            
            $articleData = [
                'title' => $title,
                'content' => $html,
                'markdown' => $markdown,
                'author' => $author,
                'keywords' => $keywords
            ];
            
            // 如果是编辑模式，保留原有ID
            if ($editMode && $article) {
                $articleData['id'] = $article['id'];
                $articleData['created_at'] = $article['created_at'];
            }
            
            $savedId = ArticleManager::saveArticle($articleData);
            
            if ($savedId) {
                jsonResponse([
                    'success' => true, 
                    'message' => $editMode ? '文章更新成功' : '文章发布成功',
                    'id' => $savedId
                ]);
            } else {
                jsonResponse(['success' => false, 'message' => '保存失败']);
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
    <title><?php echo $editMode ? '编辑文章' : '发布文章'; ?> - GEO文章发布工具</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
            background-color: #f5f7fa;
            height: 100vh;
            overflow: hidden;
        }
        
        .header {
            background: white;
            padding: 15px 20px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
            display: flex;
            justify-content: space-between;
            align-items: center;
            z-index: 100;
            position: relative;
        }
        
        .header h1 {
            color: #333;
            font-size: 18px;
        }
        
        .header-actions {
            display: flex;
            gap: 10px;
        }
        
        .btn {
            padding: 8px 16px;
            border: none;
            border-radius: 6px;
            font-size: 14px;
            font-weight: 500;
            cursor: pointer;
            text-decoration: none;
            display: inline-flex;
            align-items: center;
            gap: 6px;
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
        
        .btn-success {
            background: #28a745;
            color: white;
        }
        
        .btn-success:hover {
            background: #1e7e34;
        }
        
        .editor-container {
            display: flex;
            height: calc(100vh - 70px);
        }
        
        .editor-panel {
            flex: 1;
            display: flex;
            flex-direction: column;
            background: white;
            border-right: 1px solid #e1e5e9;
        }
        
        .preview-panel {
            flex: 1;
            display: flex;
            flex-direction: column;
            background: white;
        }
        
        .panel-header {
            padding: 15px 20px;
            background: #f8f9fa;
            border-bottom: 1px solid #e1e5e9;
            font-weight: 600;
            color: #333;
        }
        
        .form-row {
            display: flex;
            gap: 15px;
            padding: 15px 20px;
            border-bottom: 1px solid #e1e5e9;
            background: #f8f9fa;
        }
        
        .form-group {
            flex: 1;
        }
        
        .form-group label {
            display: block;
            margin-bottom: 5px;
            color: #333;
            font-weight: 500;
            font-size: 14px;
        }
        
        .form-group input {
            width: 100%;
            padding: 8px 12px;
            border: 1px solid #e1e5e9;
            border-radius: 4px;
            font-size: 14px;
        }
        
        .form-group input:focus {
            outline: none;
            border-color: #007bff;
        }
        
        .editor-textarea {
            flex: 1;
            border: none;
            padding: 20px;
            font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
            font-size: 14px;
            line-height: 1.6;
            resize: none;
            outline: none;
        }
        
        .preview-content {
            flex: 1;
            padding: 20px;
            overflow-y: auto;
            line-height: 1.8;
        }
        
        .preview-content h1,
        .preview-content h2,
        .preview-content h3 {
            margin: 20px 0 10px 0;
            color: #333;
        }
        
        .preview-content h1 {
            font-size: 28px;
            border-bottom: 2px solid #e1e5e9;
            padding-bottom: 10px;
        }
        
        .preview-content h2 {
            font-size: 24px;
        }
        
        .preview-content h3 {
            font-size: 20px;
        }
        
        .preview-content p {
            margin: 15px 0;
            color: #333;
        }
        
        .preview-content ul,
        .preview-content ol {
            margin: 15px 0;
            padding-left: 30px;
        }
        
        .preview-content li {
            margin: 5px 0;
        }
        
        .preview-content blockquote {
            margin: 15px 0;
            padding: 15px 20px;
            background: #f8f9fa;
            border-left: 4px solid #007bff;
            color: #666;
        }
        
        .preview-content code {
            background: #f8f9fa;
            padding: 2px 6px;
            border-radius: 3px;
            font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
            font-size: 13px;
        }
        
        .preview-content pre {
            background: #f8f9fa;
            padding: 15px;
            border-radius: 6px;
            overflow-x: auto;
            margin: 15px 0;
        }
        
        .preview-content pre code {
            background: none;
            padding: 0;
        }
        
        .preview-content img {
            max-width: 100%;
            height: auto;
            border-radius: 6px;
            margin: 15px 0;
        }
        
        .preview-content a {
            color: #007bff;
            text-decoration: none;
        }
        
        .preview-content a:hover {
            text-decoration: underline;
        }
        
        .loading {
            opacity: 0.6;
            pointer-events: none;
        }
        
        @media (max-width: 768px) {
            .editor-container {
                flex-direction: column;
            }
            
            .editor-panel,
            .preview-panel {
                height: 50vh;
            }
            
            .form-row {
                flex-direction: column;
                gap: 10px;
            }
        }
    </style>
</head>
<body>
    <div class="header">
        <h1><?php echo $editMode ? '编辑文章' : '发布文章'; ?></h1>
        <div class="header-actions">
            <button id="saveBtn" class="btn btn-success">
                <?php echo $editMode ? '更新文章' : '发布文章'; ?>
            </button>
            <a href="index.php" class="btn btn-secondary">返回列表</a>
        </div>
    </div>
    
    <div class="editor-container">
        <div class="editor-panel">
            <div class="panel-header">Markdown 编辑器</div>
            
            <div class="form-row">
                <div class="form-group">
                    <label for="title">文章标题</label>
                    <input type="text" id="title" placeholder="请输入文章标题" value="<?php echo $editMode ? h($article['title']) : ''; ?>">
                </div>
                <div class="form-group">
                    <label for="author">作者</label>
                    <input type="text" id="author" placeholder="作者姓名" value="<?php echo $editMode ? h($article['author'] ?? '') : ''; ?>">
                </div>
            </div>
            
            <div class="form-row">
                <div class="form-group">
                    <label for="keywords">关键词</label>
                    <input type="text" id="keywords" placeholder="关键词，用逗号分隔" value="<?php echo $editMode ? h($article['keywords'] ?? '') : ''; ?>">
                </div>
            </div>
            
            <textarea id="markdown" class="editor-textarea" placeholder="请输入 Markdown 内容..."><?php echo $editMode ? h($article['markdown'] ?? '') : ''; ?></textarea>
        </div>
        
        <div class="preview-panel">
            <div class="panel-header">实时预览</div>
            <div id="preview" class="preview-content">
                <p style="color: #666; text-align: center; margin-top: 50px;">在左侧输入 Markdown 内容，这里将显示实时预览</p>
            </div>
        </div>
    </div>
    
    <script>
        const markdown = document.getElementById('markdown');
        const preview = document.getElementById('preview');
        const saveBtn = document.getElementById('saveBtn');
        const title = document.getElementById('title');
        const author = document.getElementById('author');
        const keywords = document.getElementById('keywords');
        
        let previewTimeout;
        
        // 实时预览
        function updatePreview() {
            clearTimeout(previewTimeout);
            previewTimeout = setTimeout(() => {
                const content = markdown.value;
                if (!content.trim()) {
                    preview.innerHTML = '<p style="color: #666; text-align: center; margin-top: 50px;">在左侧输入 Markdown 内容，这里将显示实时预览</p>';
                    return;
                }
                
                const formData = new FormData();
                formData.append('action', 'preview');
                formData.append('markdown', content);
                
                fetch('', {
                    method: 'POST',
                    headers: {
                        'X-Requested-With': 'XMLHttpRequest'
                    },
                    body: formData
                })
                .then(response => response.json())
                .then(data => {
                    preview.innerHTML = data.html;
                })
                .catch(error => {
                    console.error('Preview error:', error);
                });
            }, 300);
        }
        
        // 保存文章
        function saveArticle() {
            const titleValue = title.value.trim();
            const markdownValue = markdown.value.trim();
            
            if (!titleValue || !markdownValue) {
                alert('标题和内容不能为空');
                return;
            }
            
            saveBtn.classList.add('loading');
            saveBtn.textContent = '保存中...';
            
            const formData = new FormData();
            formData.append('action', 'save');
            formData.append('title', titleValue);
            formData.append('markdown', markdownValue);
            formData.append('author', author.value.trim());
            formData.append('keywords', keywords.value.trim());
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
                    alert(data.message);
                    if (!<?php echo $editMode ? 'true' : 'false'; ?>) {
                        // 新文章发布成功后跳转到编辑页面
                        window.location.href = 'editor.php?id=' + data.id;
                    }
                } else {
                    alert('保存失败：' + data.message);
                }
            })
            .catch(error => {
                console.error('Save error:', error);
                alert('保存失败，请重试');
            })
            .finally(() => {
                saveBtn.classList.remove('loading');
                saveBtn.textContent = '<?php echo $editMode ? "更新文章" : "发布文章"; ?>';
            });
        }
        
        // 事件监听
        markdown.addEventListener('input', updatePreview);
        saveBtn.addEventListener('click', saveArticle);
        
        // 快捷键保存
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 's') {
                e.preventDefault();
                saveArticle();
            }
        });
        
        // 初始预览
        if (markdown.value.trim()) {
            updatePreview();
        }
    </script>
</body>
</html>
