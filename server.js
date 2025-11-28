const { createServer } = require('http');
const { parse } = require('url');
const next = require('next');
const beautify = require('js-beautify').html;

const dev = process.env.NODE_ENV !== 'production';
const hostname = 'localhost';
const port = 5280;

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
  content_unformatted: ['pre', 'code'], // 保持 pre 和 code 内容不变
  inline: ['span', 'b', 'i', 'strong', 'em', 'u'], // 保持内联元素在同一行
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

        // 返回格式化后的 script 标签，添加正确的缩进
        return `<script type="application/ld+json">\n${formatted}\n        </script>`;
      } catch (error) {
        // 如果 JSON 解析失败，返回原内容
        return match;
      }
    }
  );
}

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  createServer(async (req, res) => {
    try {
      const parsedUrl = parse(req.url, true);

      // 拦截原始的 write 和 end 方法
      const originalWrite = res.write;
      const originalEnd = res.end;
      const chunks = [];

      res.write = function (chunk, ...args) {
        if (chunk) {
          chunks.push(Buffer.from(chunk));
        }
        return true;
      };

      res.end = function (chunk, ...args) {
        if (chunk) {
          chunks.push(Buffer.from(chunk));
        }

        const contentType = res.getHeader('content-type');

        // 只格式化 HTML 响应
        if (contentType && contentType.includes('text/html')) {
          let html = Buffer.concat(chunks).toString('utf8');

          try {
            // 先格式化 JSON-LD
            html = formatJsonLd(html);

            // 再格式化整个 HTML
            const formatted = beautify(html, beautifyOptions);

            // 恢复原始方法并发送格式化后的 HTML
            res.write = originalWrite;
            res.end = originalEnd;

            res.setHeader('Content-Length', Buffer.byteLength(formatted));
            return originalEnd.call(res, formatted, ...args);
          } catch (error) {
            // 格式化失败，发送原始 HTML
            res.write = originalWrite;
            res.end = originalEnd;
            return originalEnd.call(res, html, ...args);
          }
        } else {
          // 非 HTML 响应，直接发送
          res.write = originalWrite;
          res.end = originalEnd;

          if (chunks.length > 0) {
            const buffer = Buffer.concat(chunks);
            return originalEnd.call(res, buffer, ...args);
          } else {
            return originalEnd.call(res, ...args);
          }
        }
      };

      await handle(req, res, parsedUrl);
    } catch (err) {
      console.error('Error occurred handling', req.url, err);
      res.statusCode = 500;
      res.end('internal server error');
    }
  })
    .once('error', (err) => {
      console.error(err);
      process.exit(1);
    })
    .listen(port, () => {
      console.log(`> Ready on http://${hostname}:${port}`);
      console.log(`> HTML formatting enabled in development mode`);
    });
});
