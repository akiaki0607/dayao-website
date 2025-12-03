import { MetadataRoute } from "next";
import { getAllBlogPosts } from "@/lib/blog";

// 添加静态导出配置
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.geokeji.com";

  // 静态页面 - 按重要性和更新频率分类
  const staticPages = [
    {
      url: `${baseUrl}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 1.0, // 首页最重要
      images: [`${baseUrl}/og-image.jpg`], // 添加 OG 图片
    },
    {
      url: `${baseUrl}/services/geo`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.9, // 核心服务页面
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8, // 博客列表经常更新
    },
    {
      url: `${baseUrl}/faq`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7, // FAQ页面
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7, // 关于页面
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.6, // 联系页面
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.5, // 隐私政策
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.5, // 服务条款
    },
  ];

  // 动态博客文章 - 从实际文章列表生成
  const blogPosts = getAllBlogPosts().map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.6, // 博客文章统一优先级
  }));

  return [...staticPages, ...blogPosts];
}

