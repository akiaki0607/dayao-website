<?php
/**
 * SEO管理类 - 处理SEO和GEO标签规则
 */
class SEOManager {
    
    /**
     * 应用首页SEO规则
     */
    public static function applyIndexSEO($siteConfig) {
        $variables = [
            '{site_name}' => $siteConfig['site_name'],
            '{site_description}' => $siteConfig['site_description'],
            '{site_keywords}' => $siteConfig['site_keywords'],
        ];
        
        return [
            'title' => self::applyRule($siteConfig['index_title_rule'] ?? '{site_name}', $variables),
            'description' => self::applyRule($siteConfig['index_description_rule'] ?? '{site_description}', $variables),
            'keywords' => self::applyRule($siteConfig['index_keywords_rule'] ?? '{site_keywords}', $variables),
        ];
    }
    
    /**
     * 应用文章页SEO规则
     */
    public static function applyArticleSEO($article, $siteConfig) {
        $variables = [
            '{article_title}' => $article['title'],
            '{article_excerpt}' => $article['excerpt'],
            '{article_author}' => $article['author'] ?? $siteConfig['site_author'],
            '{article_keywords}' => $article['keywords'] ?? '',
            '{site_name}' => $siteConfig['site_name'],
            '{site_description}' => $siteConfig['site_description'],
            '{site_keywords}' => $siteConfig['site_keywords'],
        ];
        
        return [
            'title' => self::applyRule($siteConfig['article_title_rule'] ?? '{article_title} - {site_name}', $variables),
            'description' => self::applyRule($siteConfig['article_description_rule'] ?? '{article_excerpt}', $variables),
            'keywords' => self::applyRule($siteConfig['article_keywords_rule'] ?? '{article_keywords}, {site_keywords}', $variables),
        ];
    }
    
    /**
     * 应用规则替换变量
     */
    private static function applyRule($rule, $variables) {
        $result = $rule;
        
        foreach ($variables as $placeholder => $value) {
            $result = str_replace($placeholder, $value, $result);
        }
        
        // 清理多余的逗号和空格
        $result = preg_replace('/,\s*,/', ',', $result);
        $result = preg_replace('/^,\s*/', '', $result);
        $result = preg_replace('/\s*,$/', '', $result);
        $result = trim($result);
        
        return $result;
    }
    
    /**
     * 验证SEO规则
     */
    public static function validateRule($rule, $type = 'general') {
        $errors = [];
        
        // 检查规则长度
        if ($type === 'title' && mb_strlen($rule) > 60) {
            $errors[] = '标题规则过长，建议控制在60字符以内';
        }
        
        if ($type === 'description' && mb_strlen($rule) > 160) {
            $errors[] = '描述规则过长，建议控制在160字符以内';
        }
        
        // 检查是否包含有效变量
        $validVariables = [
            'index' => ['{site_name}', '{site_description}', '{site_keywords}'],
            'article' => ['{article_title}', '{article_excerpt}', '{article_author}', '{article_keywords}', '{site_name}', '{site_description}', '{site_keywords}']
        ];
        
        $ruleType = strpos($rule, 'article') !== false ? 'article' : 'index';
        $hasValidVariable = false;
        
        foreach ($validVariables[$ruleType] as $variable) {
            if (strpos($rule, $variable) !== false) {
                $hasValidVariable = true;
                break;
            }
        }
        
        if (!$hasValidVariable && !empty($rule)) {
            $errors[] = '规则中没有包含有效的变量';
        }
        
        return $errors;
    }
    
    /**
     * 获取可用变量说明
     */
    public static function getVariableHelp($type = 'index') {
        $help = [
            'index' => [
                '{site_name}' => '网站名称',
                '{site_description}' => '网站描述',
                '{site_keywords}' => '网站关键词'
            ],
            'article' => [
                '{article_title}' => '文章标题',
                '{article_excerpt}' => '文章摘要',
                '{article_author}' => '文章作者',
                '{article_keywords}' => '文章关键词',
                '{site_name}' => '网站名称',
                '{site_description}' => '网站描述',
                '{site_keywords}' => '网站关键词'
            ]
        ];
        
        return $help[$type] ?? [];
    }
    
    /**
     * 生成SEO预览
     */
    public static function generatePreview($rule, $variables) {
        $preview = self::applyRule($rule, $variables);
        
        return [
            'text' => $preview,
            'length' => mb_strlen($preview),
            'warnings' => self::getPreviewWarnings($preview)
        ];
    }
    
    /**
     * 获取预览警告
     */
    private static function getPreviewWarnings($text) {
        $warnings = [];
        $length = mb_strlen($text);
        
        if ($length > 60) {
            $warnings[] = '标题过长，可能在搜索结果中被截断';
        }
        
        if ($length > 160) {
            $warnings[] = '描述过长，可能在搜索结果中被截断';
        }
        
        if ($length < 10) {
            $warnings[] = '内容过短，建议增加更多描述性文字';
        }
        
        return $warnings;
    }
    
    /**
     * 导出SEO设置
     */
    public static function exportSettings($siteConfig) {
        return [
            'basic' => [
                'site_name' => $siteConfig['site_name'],
                'site_description' => $siteConfig['site_description'],
                'site_keywords' => $siteConfig['site_keywords'],
                'site_author' => $siteConfig['site_author'],
            ],
            'rules' => [
                'index_title_rule' => $siteConfig['index_title_rule'] ?? '{site_name}',
                'article_title_rule' => $siteConfig['article_title_rule'] ?? '{article_title} - {site_name}',
                'index_description_rule' => $siteConfig['index_description_rule'] ?? '{site_description}',
                'article_description_rule' => $siteConfig['article_description_rule'] ?? '{article_excerpt}',
                'index_keywords_rule' => $siteConfig['index_keywords_rule'] ?? '{site_keywords}',
                'article_keywords_rule' => $siteConfig['article_keywords_rule'] ?? '{article_keywords}, {site_keywords}',
            ]
        ];
    }
}
