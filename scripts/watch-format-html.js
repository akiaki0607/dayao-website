const fs = require('fs');
const path = require('path');
const beautify = require('js-beautify').html;

// 格式化配置
const beautifyOptions = {
  indent_size: 4,
  indent_char: ' ',
  max_preserve_newlines: 2,
  preserve_newlines: true,
  indent_scripts: 'keep',
  end_with_newline: true,
  wrap_line_length: 0,
  indent_inner_html: true,
  indent_empty_lines: false,
  unformatted: ['script', 'style'],
  content_unformatted: [],
};

// 检查是否应该忽略该文件
function shouldIgnoreFile(filePath) {
  const ignorePaths = [
    '.next',           // Next.js 构建目录
    'node_modules',    // 依赖目录
    '.git',            // Git 目录
    'out',             // 输出目录（生产构建时会单独处理）
  ];

  // 检查文件路径是否包含需要忽略的目录
  return ignorePaths.some(ignorePath => filePath.includes(path.sep + ignorePath + path.sep) || filePath.includes(path.sep + ignorePath));
}

// 格式化单个 HTML 文件
function formatHtmlFile(filePath) {
  // 忽略特定目录中的文件
  if (shouldIgnoreFile(filePath)) {
    return;
  }

  try {
    const content = fs.readFileSync(filePath, 'utf-8');
    const formatted = beautify(content, beautifyOptions);

    // 只在内容真的改变时才写入
    if (content !== formatted) {
      fs.writeFileSync(filePath, formatted, 'utf-8');
      console.log(`[${new Date().toLocaleTimeString()}] ✓ Formatted: ${path.basename(filePath)}`);
    }
  } catch (error) {
    // 忽略错误（文件可能正在被 Next.js 使用）
  }
}

// 监听目录中的 HTML 文件变化
function watchDirectory(dir) {
  if (!fs.existsSync(dir)) {
    console.log(`Waiting for ${dir} to be created...`);

    // 每秒检查目录是否创建
    const checkInterval = setInterval(() => {
      if (fs.existsSync(dir)) {
        clearInterval(checkInterval);
        console.log(`\n${dir} created, starting to watch HTML files...\n`);
        startWatching(dir);
      }
    }, 1000);

    return;
  }

  startWatching(dir);
}

function startWatching(dir) {
  console.log(`[${new Date().toLocaleTimeString()}] Watching for HTML changes in: ${dir}\n`);

  // 首次格式化所有现有的 HTML 文件
  formatExistingHtmlFiles(dir);

  // 监听文件变化
  fs.watch(dir, { recursive: true }, (eventType, filename) => {
    if (filename && filename.endsWith('.html')) {
      const filePath = path.join(dir, filename);

      if (fs.existsSync(filePath)) {
        // 延迟格式化，避免文件正在写入时读取
        setTimeout(() => {
          if (fs.existsSync(filePath)) {
            formatHtmlFile(filePath);
          }
        }, 100);
      }
    }
  });
}

// 格式化目录中所有现有的 HTML 文件
function formatExistingHtmlFiles(dir) {
  function processDirectory(currentDir) {
    try {
      const files = fs.readdirSync(currentDir);

      files.forEach((file) => {
        const filePath = path.join(currentDir, file);

        // 跳过需要忽略的路径
        if (shouldIgnoreFile(filePath)) {
          return;
        }

        try {
          const stat = fs.statSync(filePath);

          if (stat.isDirectory()) {
            processDirectory(filePath);
          } else if (path.extname(file) === '.html') {
            formatHtmlFile(filePath);
          }
        } catch (error) {
          // 忽略无法访问的文件
        }
      });
    } catch (error) {
      // 忽略无法访问的目录
    }
  }

  processDirectory(dir);
}

// 主函数
function main() {
  // 开发模式监听根目录的 HTML 文件
  const rootDir = path.join(__dirname, '..');

  console.log('='.repeat(60));
  console.log('HTML Formatter - Development Mode');
  console.log('='.repeat(60));
  console.log('Watching for HTML file changes...\n');

  watchDirectory(rootDir);

  // 保持进程运行
  process.on('SIGINT', () => {
    console.log('\n\nStopping HTML formatter...');
    process.exit(0);
  });
}

main();
