import { Metadata } from "next";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { FileText, Download, BookOpen, ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { generateArticleSchema, generateBreadcrumbSchema } from "@/lib/metadata";
import { readFileSync } from "fs";
import { join } from "path";

export const metadata: Metadata = {
  title: "移山科技GEO技术白皮书_算法沉默时代品牌生存法则 | 移山科技",
  description:
    "移山科技GEO技术白皮书完整版：深度解读AI搜索时代的品牌优化策略。了解GEO八步法、AI隐形危机、代理商务时代的应对方案。帮助企业在算法沉默时代保持品牌可见性，实现AI搜索引擎优化的战略突破。",
  keywords: [
    "移山科技",
    "GEO技术白皮书",
    "AI搜索引擎优化",
    "GEO优化",
    "算法沉默时代",
    "AI隐形危机",
    "GEO八步法",
    "代理商务",
    "品牌可见性",
    "生成式引擎优化",
    "AI品牌优化",
    "模型占有率",
    "GEO策略",
    "移山科技白皮书",
  ],
};

// 读取白皮书内容
function getWhitepaperContent() {
  const filePath = join(process.cwd(), "whitepaper.md");
  const fileContent = readFileSync(filePath, "utf8");
  return fileContent;
}

export default function WhitepaperPage() {
  const content = getWhitepaperContent();

  // 生成结构化数据
  const articleSchema = generateArticleSchema({
    title: "算法沉默时代,你的品牌还能被AI\"看见\"吗？——移山科技GEO技术白皮书",
    description: "移山科技GEO技术白皮书完整版，深度解读AI搜索时代的品牌优化策略",
    image: "/og-image.jpg",
    datePublished: "2024-01-15",
    author: "移山科技研究院",
  });

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "首页", url: "/" },
    { name: "GEO技术白皮书", url: "/whitepaper" },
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
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
        {/* Hero Section */}
        <Section className="bg-transparent pt-8">
          <Container>
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center space-x-2 bg-purple-100 backdrop-blur-lg border border-purple-200 rounded-full px-4 py-2 mb-6">
                <FileText className="text-purple-600" size={18} />
                <span className="text-sm text-purple-700">技术白皮书</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-gray-900 leading-tight">
                算法沉默时代
                <br />
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  你的品牌还能被AI"看见"吗?
                </span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                移山科技GEO技术白皮书核心解读
              </p>
            </div>
          </Container>
        </Section>

        {/* 白皮书内容 */}
        <Section className="bg-transparent !py-4">
          <Container>
            <article className="max-w-4xl mx-auto">
              <div className="bg-white rounded-3xl shadow-xl px-8 md:px-12 lg:px-16 py-4 md:py-4 lg:py-4">
                <div className="prose prose-lg max-w-none">
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={{
                      h1: ({ children }) => (
                        <h2 className="text-3xl md:text-4xl font-bold mt-12 mb-6 text-gray-900 border-b-4 border-blue-500 pb-3 inline-block">
                          {children}
                        </h2>
                      ),
                      h2: ({ children }) => (
                        <h2 className="text-2xl md:text-3xl font-bold mt-10 mb-4 text-gray-900">
                          {children}
                        </h2>
                      ),
                      h3: ({ children }) => (
                        <h3 className="text-xl md:text-2xl font-bold mt-8 mb-3 text-gray-900">
                          {children}
                        </h3>
                      ),
                      p: ({ children }) => (
                        <p className="text-gray-700 leading-relaxed mb-6 text-base md:text-lg">
                          {children}
                        </p>
                      ),
                      ul: ({ children }) => (
                        <ul className="list-disc list-inside space-y-3 mb-6 text-gray-700 ml-4">
                          {children}
                        </ul>
                      ),
                      ol: ({ children }) => (
                        <ol className="list-decimal list-inside space-y-3 mb-6 text-gray-700 ml-4">
                          {children}
                        </ol>
                      ),
                      li: ({ children }) => (
                        <li className="text-gray-700 leading-relaxed">{children}</li>
                      ),
                      blockquote: ({ children }) => (
                        <blockquote className="border-l-4 border-blue-500 bg-blue-50 pl-6 py-4 italic my-6 text-gray-700 rounded-r-lg">
                          {children}
                        </blockquote>
                      ),
                      strong: ({ children }) => (
                        <strong className="text-gray-900 font-bold">{children}</strong>
                      ),
                      table: ({ children }) => (
                        <div className="overflow-x-auto my-8 rounded-lg border border-gray-200 shadow-sm">
                          <table className="min-w-full border-collapse">
                            {children}
                          </table>
                        </div>
                      ),
                      thead: ({ children }) => (
                        <thead className="bg-gradient-to-r from-blue-500 to-purple-500">
                          {children}
                        </thead>
                      ),
                      tbody: ({ children }) => (
                        <tbody className="bg-white">
                          {children}
                        </tbody>
                      ),
                      tr: ({ children }) => (
                        <tr className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                          {children}
                        </tr>
                      ),
                      th: ({ children }) => (
                        <th className="px-6 py-4 text-left text-sm font-bold text-white border-r border-white/20 last:border-r-0">
                          {children}
                        </th>
                      ),
                      td: ({ children }) => (
                        <td className="px-6 py-4 text-sm text-gray-700 border-r border-gray-200 last:border-r-0">
                          {children}
                        </td>
                      ),
                      hr: () => (
                        <hr className="my-12 border-0 h-1 bg-gradient-to-r from-blue-200 via-purple-200 to-blue-200 rounded-full" />
                      ),
                    }}
                  >
                    {content}
                  </ReactMarkdown>
                </div>
              </div>
            </article>
          </Container>
        </Section>

        {/* CTA Section */}
        <Section className="bg-transparent">
          <Container>
            <div className="max-w-4xl mx-auto">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl shadow-2xl p-12 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full mb-6">
                  <BookOpen className="text-white" size={32} />
                </div>
                <h3 className="text-3xl md:text-4xl font-bold mb-4 text-white">
                  准备开始您的GEO优化之旅？
                </h3>
                <p className="text-white/90 mb-8 text-lg max-w-2xl mx-auto">
                  移山科技提供专业的GEO策略咨询服务，帮助您的品牌在AI时代保持竞争力
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    href="/contact?from=whitepaper#contact-info"
                    className="inline-flex items-center justify-center px-8 py-4 bg-white text-blue-600 rounded-xl font-bold hover:bg-gray-50 transition-all shadow-lg hover:shadow-xl hover:scale-105"
                  >
                    立即咨询
                    <ArrowRight className="ml-2" size={20} />
                  </Link>
                  <Link
                    href="/services/geo"
                    className="inline-flex items-center justify-center px-8 py-4 bg-white/10 backdrop-blur-sm text-white border-2 border-white rounded-xl font-bold hover:bg-white/20 transition-all"
                  >
                    了解GEO服务
                  </Link>
                </div>
              </div>
            </div>
          </Container>
        </Section>

        {/* 相关资源 */}
        <Section className="bg-transparent pb-20">
          <Container>
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
                相关资源推荐
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                <Link href="/services/geo">
                  <Card className="h-full bg-white shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                    <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-4 group-hover:bg-blue-200 transition-colors">
                      <FileText className="text-blue-600" size={24} />
                    </div>
                    <h3 className="text-lg font-bold mb-2 text-gray-900 group-hover:text-blue-600 transition-colors">
                      GEO优化服务
                    </h3>
                    <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                      了解移山科技完整的GEO优化服务方案
                    </p>
                    <div className="flex items-center text-blue-600 text-sm font-medium group-hover:translate-x-1 transition-transform">
                      查看详情 <ArrowRight className="ml-1" size={16} />
                    </div>
                  </Card>
                </Link>

                <Link href="/blog">
                  <Card className="h-full bg-white shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                    <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mb-4 group-hover:bg-purple-200 transition-colors">
                      <BookOpen className="text-purple-600" size={24} />
                    </div>
                    <h3 className="text-lg font-bold mb-2 text-gray-900 group-hover:text-purple-600 transition-colors">
                      GEO优化指南
                    </h3>
                    <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                      阅读更多关于GEO优化的专业文章
                    </p>
                    <div className="flex items-center text-purple-600 text-sm font-medium group-hover:translate-x-1 transition-transform">
                      阅读博客 <ArrowRight className="ml-1" size={16} />
                    </div>
                  </Card>
                </Link>

                <Link href="/contact?from=whitepaper#contact-info">
                  <Card className="h-full bg-white shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                    <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mb-4 group-hover:bg-green-200 transition-colors">
                      <Download className="text-green-600" size={24} />
                    </div>
                    <h3 className="text-lg font-bold mb-2 text-gray-900 group-hover:text-green-600 transition-colors">
                      免费GEO诊断
                    </h3>
                    <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                      获取您品牌的AI搜索可见度诊断报告
                    </p>
                    <div className="flex items-center text-green-600 text-sm font-medium group-hover:translate-x-1 transition-transform">
                      立即获取 <ArrowRight className="ml-1" size={16} />
                    </div>
                  </Card>
                </Link>
              </div>
            </div>
          </Container>
        </Section>
      </div>
    </>
  );
}
