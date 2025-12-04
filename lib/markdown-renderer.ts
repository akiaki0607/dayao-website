import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeStringify from 'rehype-stringify';
import { visit } from 'unist-util-visit';
import type { Element } from 'hast';

/**
 * 自定义 rehype 插件：为 HTML 元素添加样式类
 * 这样预渲染的 HTML 就能应用我们的自定义样式
 */
function rehypeAddClasses() {
  return (tree: any) => {
    visit(tree, 'element', (node: Element) => {
      const props = node.properties || {};

      switch (node.tagName) {
        case 'h1':
          props.className = 'text-3xl md:text-4xl font-bold mt-12 mb-6 text-gray-900 border-b-4 border-blue-500 pb-3 inline-block';
          break;
        case 'h2':
          props.className = 'text-2xl md:text-3xl font-bold mt-10 mb-4 text-gray-900';
          break;
        case 'h3':
          props.className = 'text-xl md:text-2xl font-bold mt-8 mb-3 text-gray-900';
          break;
        case 'p':
          props.className = 'text-gray-700 leading-relaxed mb-6 text-base md:text-lg';
          break;
        case 'ul':
          props.className = 'list-disc list-inside space-y-3 mb-6 text-gray-700 ml-4';
          break;
        case 'ol':
          props.className = 'list-decimal list-inside space-y-3 mb-6 text-gray-700 ml-4';
          break;
        case 'li':
          props.className = 'text-gray-700 leading-relaxed';
          break;
        case 'blockquote':
          props.className = 'border-l-4 border-blue-500 bg-blue-50 pl-6 py-4 italic my-6 text-gray-700 rounded-r-lg';
          break;
        case 'strong':
          props.className = 'text-gray-900 font-bold';
          break;
        case 'table':
          // 包裹 table 元素
          props.className = 'w-full border-collapse bg-white';
          break;
        case 'thead':
          props.className = 'bg-gradient-to-r from-blue-600 to-purple-600';
          break;
        case 'tbody':
          props.className = 'bg-white divide-y divide-gray-200';
          break;
        case 'tr':
          props.className = 'border-b border-gray-200 hover:bg-blue-50/30 transition-colors duration-150';
          break;
        case 'th':
          props.className = 'px-8 py-5 text-left text-base font-bold text-white uppercase tracking-wider border-r border-white/30 last:border-r-0';
          break;
        case 'td':
          props.className = 'px-8 py-6 text-base text-gray-800 leading-relaxed border-r border-gray-100 last:border-r-0';
          break;
        case 'hr':
          props.className = 'my-12 border-0 h-1 bg-gradient-to-r from-blue-200 via-purple-200 to-blue-200 rounded-full';
          break;
        case 'code':
          // 区分行内代码和代码块
          const className = node.properties?.className;
          if (Array.isArray(className) && className.some(c => String(c).includes('language-'))) {
            props.className = 'block bg-gray-900 text-white p-4 rounded-lg overflow-x-auto';
          } else {
            props.className = 'bg-gray-100 text-red-600 px-2 py-1 rounded text-sm';
          }
          break;
        case 'pre':
          props.className = 'bg-gray-900 rounded-lg p-4 overflow-x-auto my-6';
          break;
        case 'a':
          props.className = 'text-blue-600 hover:text-blue-800 underline';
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
            className: 'overflow-x-auto my-8 rounded-xl border border-gray-200 shadow-lg hover:shadow-xl transition-shadow duration-300'
          },
          children: [node]
        };
        parent.children[index] = wrapper;
      }
    });
  };
}

/**
 * 将 Markdown 渲染为带样式的 HTML
 */
export async function renderMarkdownToHTML(markdown: string): Promise<string> {
  const result = await unified()
    .use(remarkParse) // 解析 Markdown
    .use(remarkGfm) // 支持 GitHub Flavored Markdown
    .use(remarkRehype) // 转换为 HTML AST
    .use(rehypeAddClasses) // 添加自定义样式类
    .use(rehypeStringify) // 转换为 HTML 字符串
    .process(markdown);

  return result.toString();
}
