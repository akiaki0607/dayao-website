#!/bin/bash

# GEO文章发布工具 - 权限设置脚本
# 使用方法: bash set_permissions.sh

echo "=========================================="
echo "GEO文章发布工具 - 权限设置脚本"
echo "=========================================="

# 获取当前目录
CURRENT_DIR=$(pwd)
echo "当前目录: $CURRENT_DIR"

# 检查是否在正确的目录
if [ ! -f "config.php" ] || [ ! -f "ArticleManager.php" ]; then
    echo "❌ 错误: 请在GEO文章发布工具的根目录下运行此脚本"
    echo "   应该包含 config.php 和 ArticleManager.php 文件"
    exit 1
fi

echo ""
echo "开始设置文件和目录权限..."

# 1. 设置目录权限
echo ""
echo "1. 设置目录权限..."

# 需要写入权限的目录 (755)
echo "   设置可写目录权限 (755)..."
chmod 755 .
echo "   ✓ 根目录: $(ls -ld . | cut -d' ' -f1)"

if [ -d "data" ]; then
    chmod 755 data
    echo "   ✓ data目录: $(ls -ld data | cut -d' ' -f1)"
else
    echo "   ⚠ data目录不存在，将创建..."
    mkdir -p data
    chmod 755 data
    echo "   ✓ data目录已创建: $(ls -ld data | cut -d' ' -f1)"
fi

if [ -d "articles" ]; then
    chmod 755 articles
    echo "   ✓ articles目录: $(ls -ld articles | cut -d' ' -f1)"
else
    echo "   ⚠ articles目录不存在，将创建..."
    mkdir -p articles
    chmod 755 articles
    echo "   ✓ articles目录已创建: $(ls -ld articles | cut -d' ' -f1)"
fi

# 需要限制访问的目录 (750)
echo "   设置受限目录权限 (750)..."
if [ -d "admin" ]; then
    chmod 750 admin
    echo "   ✓ admin目录: $(ls -ld admin | cut -d' ' -f1)"
fi

if [ -d "templates" ]; then
    chmod 750 templates
    echo "   ✓ templates目录: $(ls -ld templates | cut -d' ' -f1)"
fi

# 2. 设置敏感文件权限 (600)
echo ""
echo "2. 设置敏感文件权限 (600)..."

if [ -f "config.php" ]; then
    chmod 600 config.php
    echo "   ✓ config.php: $(ls -l config.php | cut -d' ' -f1)"
fi

# 设置数据文件权限
if [ -d "data" ]; then
    for file in data/*.json; do
        if [ -f "$file" ]; then
            chmod 600 "$file"
            echo "   ✓ $file: $(ls -l "$file" | cut -d' ' -f1)"
        fi
    done
fi

# 3. 设置PHP文件权限 (644)
echo ""
echo "3. 设置PHP文件权限 (644)..."

# 设置根目录PHP文件
for file in *.php; do
    if [ -f "$file" ] && [ "$file" != "config.php" ]; then
        chmod 644 "$file"
        echo "   ✓ $file: $(ls -l "$file" | cut -d' ' -f1)"
    fi
done

# 设置admin目录PHP文件
if [ -d "admin" ]; then
    for file in admin/*.php; do
        if [ -f "$file" ]; then
            chmod 644 "$file"
            echo "   ✓ $file: $(ls -l "$file" | cut -d' ' -f1)"
        fi
    done
fi

# 4. 设置HTML文件权限 (644)
echo ""
echo "4. 设置HTML文件权限 (644)..."

# 根目录HTML文件
for file in *.html; do
    if [ -f "$file" ]; then
        chmod 644 "$file"
        echo "   ✓ $file: $(ls -l "$file" | cut -d' ' -f1)"
    fi
done

# templates目录HTML文件
if [ -d "templates" ]; then
    for file in templates/*.html; do
        if [ -f "$file" ]; then
            chmod 644 "$file"
            echo "   ✓ $file: $(ls -l "$file" | cut -d' ' -f1)"
        fi
    done
fi

# articles目录HTML文件
if [ -d "articles" ]; then
    for file in articles/*.html; do
        if [ -f "$file" ]; then
            chmod 644 "$file"
            echo "   ✓ $file: $(ls -l "$file" | cut -d' ' -f1)"
        fi
    done
fi

# 5. 设置脚本文件权限 (755)
echo ""
echo "5. 设置脚本文件权限 (755)..."

for file in *.sh; do
    if [ -f "$file" ]; then
        chmod 755 "$file"
        echo "   ✓ $file: $(ls -l "$file" | cut -d' ' -f1)"
    fi
done

# 6. 设置配置文件权限 (644)
echo ""
echo "6. 设置配置文件权限 (644)..."

for file in .htaccess robots.txt *.md; do
    if [ -f "$file" ]; then
        chmod 644 "$file"
        echo "   ✓ $file: $(ls -l "$file" | cut -d' ' -f1)"
    fi
done

# 7. 权限验证
echo ""
echo "7. 权限验证..."

ERRORS=0

# 检查关键目录权限
check_dir_permission() {
    local dir=$1
    local expected=$2
    local description=$3
    
    if [ -d "$dir" ]; then
        local actual=$(stat -c "%a" "$dir" 2>/dev/null || stat -f "%A" "$dir" 2>/dev/null)
        if [ "$actual" = "$expected" ]; then
            echo "   ✓ $description ($dir): $actual"
        else
            echo "   ✗ $description ($dir): 期望 $expected, 实际 $actual"
            ERRORS=$((ERRORS + 1))
        fi
    fi
}

# 检查关键文件权限
check_file_permission() {
    local file=$1
    local expected=$2
    local description=$3
    
    if [ -f "$file" ]; then
        local actual=$(stat -c "%a" "$file" 2>/dev/null || stat -f "%A" "$file" 2>/dev/null)
        if [ "$actual" = "$expected" ]; then
            echo "   ✓ $description ($file): $actual"
        else
            echo "   ✗ $description ($file): 期望 $expected, 实际 $actual"
            ERRORS=$((ERRORS + 1))
        fi
    fi
}

# 执行检查
check_dir_permission "." "755" "根目录"
check_dir_permission "data" "755" "数据目录"
check_dir_permission "articles" "755" "文章目录"
check_dir_permission "admin" "750" "管理目录"
check_dir_permission "templates" "750" "模板目录"

check_file_permission "config.php" "600" "配置文件"
check_file_permission "ArticleManager.php" "644" "文章管理类"
check_file_permission "deploy.sh" "755" "部署脚本"

# 8. 运行系统检查
echo ""
echo "8. 运行系统权限检查..."

if [ -f "check_permissions.php" ]; then
    echo "   运行PHP权限检查脚本..."
    php check_permissions.php
else
    echo "   ⚠ check_permissions.php 不存在，跳过系统检查"
fi

# 9. 总结
echo ""
echo "=========================================="
echo "权限设置完成！"
echo "=========================================="

if [ $ERRORS -eq 0 ]; then
    echo "✅ 所有权限设置正确"
else
    echo "⚠️  发现 $ERRORS 个权限问题，请手动检查"
fi

echo ""
echo "📋 权限设置摘要:"
echo "• 可写目录 (755): 根目录, data/, articles/"
echo "• 受限目录 (750): admin/, templates/"
echo "• 敏感文件 (600): config.php, data/*.json"
echo "• PHP文件 (644): *.php (除config.php外)"
echo "• HTML文件 (644): *.html"
echo "• 脚本文件 (755): *.sh"
echo "• 配置文件 (644): .htaccess, robots.txt, *.md"
echo ""
echo "🔍 验证方法:"
echo "1. 访问网站首页确认正常显示"
echo "2. 访问管理后台测试功能"
echo "3. 尝试发布一篇测试文章"
echo "4. 检查Web服务器错误日志"
echo ""
echo "🎉 权限设置脚本执行完成！"
