const fs = require('fs');
const path = require('path');
const beautify = require('js-beautify').html;

// 格式化配置
const beautifyOptions = {
  indent_size: 4,
  indent_char: ' ',
  max_preserve_newlines: 2,
  preserve_newlines: true,
  indent_scripts: 'normal', // 改为 'normal' 以格式化 script 内容
  end_with_newline: true,
  wrap_line_length: 0,
  indent_inner_html: true,
  indent_empty_lines: false,
  unformatted: [], // 移除 script 和 style，让它们也被格式化
  content_unformatted: [],
};

// 格式化 JSON-LD 内容
function formatJsonLd(html) {
  // 匹配所有 <script type="application/ld+json"> 标签
  return html.replace(
    /<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi,
    (match, jsonContent) => {
      try {
        // 解析 JSON 并格式化
        const parsed = JSON.parse(jsonContent.trim());
        const formatted = JSON.stringify(parsed, null, 4);

        // 返回格式化后的 script 标签
        return `<script type="application/ld+json">\n${formatted}\n    </script>`;
      } catch (error) {
        // 如果 JSON 解析失败，返回原内容
        return match;
      }
    }
  );
}

// 递归格式化目录中的所有 HTML 文件
// 注意：只格式化 /demo/ 目录下的静态文件，跳过 Next.js 生成的页面
// 因为格式化会破坏 React 的 hydration 标记和 RSC payload，导致客户端导航错误
function formatHtmlInDirectory(dir, isInsideDemoDir = false) {
  const files = fs.readdirSync(dir);

  files.forEach((file) => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      // 检查是否是 demo 目录
      const isDemoDir = file === 'demo' || isInsideDemoDir;
      // 递归处理子目录
      formatHtmlInDirectory(filePath, isDemoDir);
    } else if (path.extname(file) === '.html') {
      // 只格式化 demo 目录下的文件
      if (!isInsideDemoDir) {
        console.log(`⊘ Skipped (Next.js page): ${filePath}`);
        return;
      }

      try {
        // 读取 HTML 文件
        let content = fs.readFileSync(filePath, 'utf-8');

        // 先格式化 JSON-LD
        content = formatJsonLd(content);

        // 再格式化整个 HTML
        const formatted = beautify(content, beautifyOptions);

        // 写回文件
        fs.writeFileSync(filePath, formatted, 'utf-8');

        console.log(`✓ Formatted: ${filePath}`);
      } catch (error) {
        console.error(`✗ Error formatting ${filePath}:`, error.message);
      }
    }
  });
}

// 主函数
function main() {
  const outDir = path.join(__dirname, '..', 'out');

  if (!fs.existsSync(outDir)) {
    console.error('Error: "out" directory does not exist. Please run "npm run build" first.');
    process.exit(1);
  }

  console.log('Starting HTML formatting...\n');
  formatHtmlInDirectory(outDir);
  console.log('\n✓ All HTML files formatted successfully!');
}

main();
