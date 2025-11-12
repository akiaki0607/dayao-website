<?php
/**
 * 简单的Markdown解析器
 */
class MarkdownParser {
    
    /**
     * 将Markdown转换为HTML
     */
    public static function parse($markdown) {
        $html = $markdown;
        
        // 处理标题
        $html = preg_replace('/^### (.*$)/m', '<h3>$1</h3>', $html);
        $html = preg_replace('/^## (.*$)/m', '<h2>$1</h2>', $html);
        $html = preg_replace('/^# (.*$)/m', '<h1>$1</h1>', $html);
        
        // 处理粗体和斜体
        $html = preg_replace('/\*\*(.*?)\*\*/', '<strong>$1</strong>', $html);
        $html = preg_replace('/\*(.*?)\*/', '<em>$1</em>', $html);
        
        // 处理链接
        $html = preg_replace('/\[([^\]]+)\]\(([^)]+)\)/', '<a href="$2" target="_blank" rel="noopener">$1</a>', $html);
        
        // 处理图片
        $html = preg_replace('/!\[([^\]]*)\]\(([^)]+)\)/', '<img src="$2" alt="$1" loading="lazy">', $html);
        
        // 处理代码块
        $html = preg_replace('/```([^`]+)```/s', '<pre><code>$1</code></pre>', $html);
        $html = preg_replace('/`([^`]+)`/', '<code>$1</code>', $html);
        
        // 处理引用
        $html = preg_replace('/^> (.*$)/m', '<blockquote>$1</blockquote>', $html);
        
        // 处理无序列表
        $html = preg_replace('/^[\*\-\+] (.*$)/m', '<li>$1</li>', $html);
        $html = preg_replace('/(<li>.*<\/li>)/s', '<ul>$1</ul>', $html);
        
        // 处理有序列表
        $html = preg_replace('/^\d+\. (.*$)/m', '<li>$1</li>', $html);
        
        // 处理段落
        $lines = explode("\n", $html);
        $inList = false;
        $inCodeBlock = false;
        $result = [];
        
        foreach ($lines as $line) {
            $line = trim($line);
            
            // 检查是否在代码块中
            if (strpos($line, '<pre>') !== false) {
                $inCodeBlock = true;
            }
            if (strpos($line, '</pre>') !== false) {
                $inCodeBlock = false;
            }
            
            // 如果在代码块中，直接添加
            if ($inCodeBlock) {
                $result[] = $line;
                continue;
            }
            
            // 检查是否在列表中
            if (strpos($line, '<ul>') !== false || strpos($line, '<ol>') !== false) {
                $inList = true;
            }
            if (strpos($line, '</ul>') !== false || strpos($line, '</ol>') !== false) {
                $inList = false;
            }
            
            // 空行
            if (empty($line)) {
                $result[] = '';
                continue;
            }
            
            // 标题、列表项、引用、代码块等特殊元素
            if (preg_match('/^<(h[1-6]|li|blockquote|pre|ul|ol)/', $line) || $inList) {
                $result[] = $line;
            } else {
                // 普通段落
                if (!empty($line) && !preg_match('/^<\/?(h[1-6]|li|blockquote|pre|ul|ol|p)/', $line)) {
                    $result[] = '<p>' . $line . '</p>';
                } else {
                    $result[] = $line;
                }
            }
        }
        
        $html = implode("\n", $result);
        
        // 清理多余的空行
        $html = preg_replace('/\n\s*\n/', "\n", $html);
        
        return $html;
    }
    
    /**
     * 提取文章标题（第一个h1标签的内容）
     */
    public static function extractTitle($markdown) {
        if (preg_match('/^# (.+)$/m', $markdown, $matches)) {
            return trim($matches[1]);
        }
        return '';
    }
    
    /**
     * 提取文章关键词（从内容中智能提取）
     */
    public static function extractKeywords($content, $limit = 10) {
        // 移除HTML标签
        $text = strip_tags($content);
        
        // 移除标点符号
        $text = preg_replace('/[^\p{L}\p{N}\s]/u', ' ', $text);
        
        // 转换为小写并分词
        $words = preg_split('/\s+/', mb_strtolower($text));
        
        // 过滤掉常见停用词和短词
        $stopWords = ['的', '了', '在', '是', '我', '有', '和', '就', '不', '人', '都', '一', '一个', '上', '也', '很', '到', '说', '要', '去', '你', '会', '着', '没有', '看', '好', '自己', '这', 'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'is', 'are', 'was', 'were', 'be', 'been', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should', 'may', 'might', 'can', 'this', 'that', 'these', 'those'];
        
        $words = array_filter($words, function($word) use ($stopWords) {
            return mb_strlen($word) > 2 && !in_array($word, $stopWords);
        });
        
        // 统计词频
        $wordCount = array_count_values($words);
        
        // 按频率排序
        arsort($wordCount);
        
        // 返回前N个关键词
        return array_keys(array_slice($wordCount, 0, $limit));
    }
}
