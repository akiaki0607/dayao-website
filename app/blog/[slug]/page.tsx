import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Calendar, Clock, User, Tag, ArrowLeft, BookOpen } from "lucide-react";
import { getBlogPostBySlug, getAllBlogPosts, getRelatedPosts } from "@/lib/blog";
import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";
import { generateMetadata as generateSEOMetadata, generateArticleSchema, generateBreadcrumbSchema } from "@/lib/metadata";
import { getCategoryStyles } from "@/lib/blog-utils";
import "../blog-optimized.css";

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

// 生成静态路径
export async function generateStaticParams() {
  const posts = getAllBlogPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

// 生成元数据
export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: "文章未找到",
    };
  }

  // 博客文章标题已经包含了站点名称，直接使用，不再拼接
  return {
    ...generateSEOMetadata({
      title: "", // 传空字符串避免拼接
      description: post.excerpt,
      keywords: post.tags,
      image: "/og-image.jpg",
    }),
    title: post.title, // 直接使用博客文章的完整标题
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedPosts(slug);

  // 生成结构化数据
  const articleSchema = generateArticleSchema({
    title: post.title,
    description: post.excerpt,
    image: "/og-image.jpg",
    datePublished: post.date,
    author: post.author,
  });

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "首页", url: "/" },
    { name: "博客", url: "/blog" },
    { name: post.title, url: `/blog/${slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="min-h-screen bg-sky-50 py-20">
        <Container>
        {/* 返回链接 */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sky-600 hover:text-sky-700 transition-colors mb-8 font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          返回博客列表
        </Link>

        {/* 文章头部 */}
        <article className="max-w-4xl mx-auto">
          <header className="mb-8">
            <div className="mb-6">
              <span className={`inline-block px-4 py-2 rounded-full text-sm font-medium border ${getCategoryStyles(post.category).badge}`}>
                {post.category}
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 leading-tight">
              {post.title}
            </h1>

            {/* 文章元信息 */}
            <div className="flex flex-wrap items-center gap-6 text-gray-600 text-sm">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <time dateTime={post.date}>{post.date}</time>
              </div>
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{post.readTime}</span>
              </div>
            </div>

            {/* 标签 */}
            {post.tags.length > 0 && (
              <div className="flex items-center gap-2 mt-6">
                <Tag className="w-4 h-4 text-gray-500" />
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 bg-white border border-gray-200 text-gray-700 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </header>

          {/* 文章摘要 */}
          <div className="mb-8 p-6 bg-sky-100/60 border border-sky-200 rounded-2xl shadow-sm">
            <p className="text-lg text-gray-700 leading-relaxed">
              {post.excerpt}
            </p>
          </div>

          {/* 文章内容 */}
          <div className="bg-white rounded-2xl shadow-md p-8 md:p-12 blog-article">
            <div className="prose prose-lg max-w-none">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  h1: ({ children }) => (
                    <h2 className="text-3xl font-bold mt-12 mb-6 text-gray-900 border-b-4 border-sky-500 pb-3 inline-block">
                      {children}
                    </h2>
                  ),
                  h2: ({ children }) => (
                    <h2 className="text-2xl font-bold mt-10 mb-4 text-gray-900">
                      {children}
                    </h2>
                  ),
                  h3: ({ children }) => (
                    <h3 className="text-xl font-bold mt-8 mb-3 text-gray-900">
                      {children}
                    </h3>
                  ),
                  p: ({ children }) => (
                    <p className="text-gray-700 leading-relaxed mb-6">
                      {children}
                    </p>
                  ),
                  ul: ({ children }) => (
                    <ul className="list-disc list-inside space-y-2 mb-6 text-gray-700 ml-4">
                      {children}
                    </ul>
                  ),
                  ol: ({ children }) => (
                    <ol className="list-decimal list-inside space-y-2 mb-6 text-gray-700 ml-4">
                      {children}
                    </ol>
                  ),
                  li: ({ children }) => (
                    <li className="text-gray-700">{children}</li>
                  ),
                  blockquote: ({ children }) => (
                    <blockquote className="border-l-4 border-sky-500 bg-sky-50 pl-6 py-4 italic my-6 text-gray-700 rounded-r-lg">
                      {children}
                    </blockquote>
                  ),
                  code: ({ children }) => (
                    <code className="bg-gray-100 px-2 py-1 rounded text-sky-600 text-sm font-mono border border-gray-200">
                      {children}
                    </code>
                  ),
                  pre: ({ children }) => (
                    <pre className="bg-gray-100 border border-gray-200 p-4 rounded-lg overflow-x-auto mb-6 shadow-sm">
                      {children}
                    </pre>
                  ),
                  a: ({ href, children }) => (
                    <a
                      href={href}
                      className="text-sky-600 hover:text-sky-700 underline decoration-sky-300 hover:decoration-sky-500 transition-colors"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {children}
                    </a>
                  ),
                  strong: ({ children }) => (
                    <strong className="text-gray-900 font-bold">{children}</strong>
                  ),
                  table: ({ children }) => (
                    <div className="overflow-x-auto my-8">
                      <table className="min-w-full border-collapse border border-gray-300">
                        {children}
                      </table>
                    </div>
                  ),
                  thead: ({ children }) => (
                    <thead className="bg-sky-50">
                      {children}
                    </thead>
                  ),
                  tbody: ({ children }) => (
                    <tbody className="bg-white">
                      {children}
                    </tbody>
                  ),
                  tr: ({ children }) => (
                    <tr className="border-b border-gray-300">
                      {children}
                    </tr>
                  ),
                  th: ({ children }) => (
                    <th className="px-6 py-3 text-left text-sm font-bold text-gray-900 border border-gray-300">
                      {children}
                    </th>
                  ),
                  td: ({ children }) => (
                    <td className="px-6 py-4 text-sm text-gray-700 border border-gray-300">
                      {children}
                    </td>
                  ),
                }}
              >
                {post.content}
              </ReactMarkdown>
            </div>
          </div>
        </article>

        {/* 相关文章 */}
        {relatedPosts.length > 0 && (
          <section className="max-w-4xl mx-auto mt-16 pt-16 border-t border-gray-200">
            <h2 className="text-2xl font-bold mb-8 text-gray-900">相关文章推荐</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedPosts.map((relatedPost) => (
                <Link key={relatedPost.slug} href={`/blog/${relatedPost.slug}`}>
                  <Card className="h-full bg-white shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
                    <div className="mb-3">
                      <span className={`text-xs px-3 py-1 rounded-full font-medium border ${getCategoryStyles(relatedPost.category).badge}`}>
                        {relatedPost.category}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold mb-2 text-gray-900 group-hover:text-sky-600 transition-colors">
                      {relatedPost.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-4 line-clamp-2 leading-relaxed">
                      {relatedPost.excerpt}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <span>{relatedPost.date}</span>
                      <span>{relatedPost.readTime}</span>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* CTA 区域 */}
        <section className="max-w-4xl mx-auto mt-16">
          <div className="bg-gradient-to-br from-sky-500 to-emerald-500 rounded-3xl shadow-xl p-12 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full mb-6">
              <BookOpen className="text-white" size={32} />
            </div>
            <h3 className="text-3xl font-bold mb-4 text-white">
              准备开始您的GEO优化之旅？
            </h3>
            <p className="text-white/90 mb-8 text-lg">
              联系我们，获取专业的AI搜索引擎优化服务
            </p>
            <Link
              href="/contact?from=blog#contact-info"
              className="inline-block px-8 py-4 bg-white text-sky-600 rounded-xl font-bold hover:bg-gray-50 transition-all shadow-lg hover:shadow-xl hover:scale-105"
            >
              立即咨询
            </Link>
          </div>
        </section>
      </Container>
    </div>
    </>
  );
}

