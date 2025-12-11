import { Metadata } from "next";
import { getAllBlogPosts, getAllCategories } from "@/lib/blog";
import BlogPageClient from "@/components/blog/BlogPageClient";
import { generateCollectionPageSchema } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "GEO知识库 - AI搜索优化指南与行业洞察 | 大姚广告",
  description: "大姚广告GEO知识库：深度解析AI搜索引擎优化策略、豆包/DeepSeek/Kimi品牌提及率提升技巧，分享GEO最佳实践和行业洞察，帮助企业掌握AI时代的品牌增长方法论。"
};

// 服务端组件 - 负责获取数据
export default function BlogPage() {
  const allPosts = getAllBlogPosts();
  const categories = ["全部", ...getAllCategories()];

  // 生成CollectionPage结构化数据
  const blogCollectionSchema = generateCollectionPageSchema({
    name: "观点洞察 - 大姚广告GEO优化与AI搜索营销专家观点",
    description: "大姚广告观点洞察：探索GEO优化策略、AI搜索引擎营销技巧和行业最佳实践",
    url: "/blog",
    items: allPosts.map(post => ({
      name: post.title,
      url: `/blog/${post.slug}`,
      description: post.excerpt,
      datePublished: post.date,
    })),
  });

  return (
    <div className="pt-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogCollectionSchema) }}
      />
      <h1 className="sr-only">GEO知识库 - AI搜索优化指南与行业洞察</h1>
      <BlogPageClient allPosts={allPosts} categories={categories} />
    </div>
  );
}
