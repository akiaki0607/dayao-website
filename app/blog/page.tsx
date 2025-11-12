import { getAllBlogPosts, getAllCategories } from "@/lib/blog";
import BlogPageClient from "@/components/blog/BlogPageClient";
import { generateCollectionPageSchema } from "@/lib/metadata";

// 服务端组件 - 负责获取数据
export default function BlogPage() {
  const allPosts = getAllBlogPosts();
  const categories = ["全部", ...getAllCategories()];

  // 生成CollectionPage结构化数据
  const blogCollectionSchema = generateCollectionPageSchema({
    name: "观点洞察 - 移山科技GEO优化与AI搜索营销专家观点",
    description: "移山科技观点洞察：探索GEO优化策略、AI搜索引擎营销技巧和行业最佳实践",
    url: "/blog",
    items: allPosts.map(post => ({
      name: post.title,
      url: `/blog/${post.slug}`,
      description: post.excerpt,
      datePublished: post.date,
    })),
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogCollectionSchema) }}
      />
      <BlogPageClient allPosts={allPosts} categories={categories} />
    </>
  );
}
