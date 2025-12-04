import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeStringify from 'rehype-stringify';
import { visit } from 'unist-util-visit';
import type { Element } from 'hast';

/**
 * 博客专用 rehype 插件：为 HTML 元素添加博客样式类
 * 使用天蓝色 (sky) 主题
 */
function rehypeAddBlogClasses() {
  return (tree: any) => {
    visit(tree, 'element', (node: Element) => {
      const props = node.properties || {};

      switch (node.tagName) {
        case 'h1':
          props.className = 'text-3xl font-bold mt-12 mb-6 text-gray-900 border-b-4 border-sky-500 pb-3 inline-block';
          break;
        case 'h2':
          props.className = 'text-2xl font-bold mt-10 mb-4 text-gray-900';
          break;
        case 'h3':
          props.className = 'text-xl font-bold mt-8 mb-3 text-gray-900';
          break;
        case 'p':
          props.className = 'text-gray-700 leading-relaxed mb-6';
          break;
        case 'ul':
          props.className = 'list-disc list-inside space-y-2 mb-6 text-gray-700 ml-4';
          break;
        case 'ol':
          props.className = 'list-decimal list-inside space-y-2 mb-6 text-gray-700 ml-4';
          break;
        case 'li':
          props.className = 'text-gray-700';
          break;
        case 'blockquote':
          props.className = 'border-l-4 border-sky-500 bg-sky-50 pl-6 py-4 italic my-6 text-gray-700 rounded-r-lg';
          break;
        case 'strong':
          props.className = 'text-gray-900 font-bold';
          break;
        case 'table':
          props.className = 'min-w-full border-collapse border border-gray-300';
          break;
        case 'thead':
          props.className = 'bg-sky-50';
          break;
        case 'tbody':
          props.className = 'bg-white';
          break;
        case 'tr':
          props.className = 'border-b border-gray-300';
          break;
        case 'th':
          props.className = 'px-6 py-3 text-left text-sm font-bold text-gray-900 border border-gray-300';
          break;
        case 'td':
          props.className = 'px-6 py-4 text-sm text-gray-700 border border-gray-300';
          break;
        case 'code':
          // 区分行内代码和代码块
          const className = node.properties?.className;
          if (Array.isArray(className) && className.some(c => String(c).includes('language-'))) {
            props.className = 'block bg-gray-100 border border-gray-200 p-4 rounded-lg overflow-x-auto shadow-sm';
          } else {
            props.className = 'bg-gray-100 px-2 py-1 rounded text-sky-600 text-sm font-mono border border-gray-200';
          }
          break;
        case 'pre':
          props.className = 'bg-gray-100 border border-gray-200 p-4 rounded-lg overflow-x-auto mb-6 shadow-sm';
          break;
        case 'a':
          props.className = 'text-sky-600 hover:text-sky-700 underline decoration-sky-300 hover:decoration-sky-500 transition-colors';
          // 为外部链接添加属性
          if (props.href && String(props.href).startsWith('http')) {
            props.target = '_blank';
            props.rel = 'noopener noreferrer';
          }
          break;
        case 'hr':
          props.className = 'my-12 border-0 h-1 bg-gradient-to-r from-sky-200 via-emerald-200 to-sky-200 rounded-full';
          break;
      }

      node.properties = props;
    });

    // 为 table 添加包裹层
    visit(tree, 'element', (node: Element, index: number | undefined, parent: any) => {
      if (node.tagName === 'table' && parent && typeof index === 'number') {
        const wrapper: Element = {
          type: 'element',
          tagName: 'div',
          properties: {
            className: 'overflow-x-auto my-8'
          },
          children: [node]
        };
        parent.children[index] = wrapper;
      }
    });
  };
}

/**
 * 将博客 Markdown 渲染为带样式的 HTML
 */
export async function renderBlogMarkdownToHTML(markdown: string): Promise<string> {
  const result = await unified()
    .use(remarkParse) // 解析 Markdown
    .use(remarkGfm) // 支持 GitHub Flavored Markdown
    .use(remarkRehype) // 转换为 HTML AST
    .use(rehypeAddBlogClasses) // 添加博客样式类
    .use(rehypeStringify) // 转换为 HTML 字符串
    .process(markdown);

  return result.toString();
}
