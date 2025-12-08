"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import {
  Calendar,
  Clock,
  ArrowRight,
  Sparkles,
  BookOpen,
  TrendingUp,
  BarChart3,
  Target,
  Lightbulb,
  PenTool,
  LineChart,
  FileText,
  Users,
  Rocket,
} from "lucide-react";
import { getCategoryStyles, getCategoryIconName, getCategoryGradient, getCategoryIconColor } from "@/lib/blog-utils";
import type { BlogPost } from "@/lib/blog";

interface BlogPageClientProps {
  allPosts: BlogPost[];
  categories: string[];
}

// 图标映射组件
const iconComponents = {
  TrendingUp,
  BarChart3,
  Target,
  Lightbulb,
  PenTool,
  LineChart,
  FileText,
  Users,
  BookOpen,
  Rocket,
} as const;

function CategoryIcon({ category, size = 48 }: { category: string; size?: number }) {
  const iconName = getCategoryIconName(category) as keyof typeof iconComponents;
  const IconComponent = iconComponents[iconName] || FileText;
  const colorClass = getCategoryIconColor(category);

  return <IconComponent className={colorClass} size={size} strokeWidth={1.5} />;
}

export default function BlogPageClient({ allPosts, categories }: BlogPageClientProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<string>("全部");

  // 从URL读取category参数并初始化selectedCategory
  useEffect(() => {
    const categoryParam = searchParams.get("category");
    if (categoryParam && categories.includes(categoryParam)) {
      setSelectedCategory(categoryParam);
    }
  }, [searchParams, categories]);

  // 处理分类切换，同时更新URL
  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);

    // 更新URL
    if (category === "全部") {
      router.push("/blog");
    } else {
      router.push(`/blog?category=${category}`);
    }
  };

  // 筛选逻辑
  const filteredPosts = selectedCategory === "全部"
    ? allPosts
    : allPosts.filter(post => post.category === selectedCategory);

  return (
    <div className="bg-[#F7FAFC] min-h-screen">
      {/* Hero Section */}
      <Section className="bg-[#F7FAFC] pt-8">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            {/* <div className="inline-flex items-center space-x-2 bg-[#C4B5FD]/20 border border-[#8B5CF6]/30 rounded-full px-4 py-2 mb-6">
              <Sparkles className="text-[#8B5CF6]" size={18} />
              <span className="text-sm text-[#475569] font-medium">观点洞察</span>
            </div> */}
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900">
              GEO知识库
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              深度解析AI搜索趋势，分享前沿优化方法
              <br />
              帮助企业在AI时代保持竞争优势
            </p>
          </div>
        </Container>
      </Section>

      {/* Blog Section */}
      <Section className="bg-[#F7FAFC] sm:!pt-0 md:!pt-0 lg:!pt-0">
        <Container>
          {/* Categories Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  category === selectedCategory
                    ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-md"
                    : "bg-white border border-gray-200 text-gray-700 hover:border-blue-300 hover:text-blue-600 hover:shadow-sm"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Featured Post */}
          {filteredPosts.length > 0 && (
            <Link href={`/blog/${filteredPosts[0].slug}`}>
              <Card hover className="mb-16 overflow-hidden group bg-white shadow-md hover:shadow-xl transition-all duration-300">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className={`relative aspect-[3/2] rounded-xl overflow-hidden ${!filteredPosts[0].coverImage ? `bg-gradient-to-br ${getCategoryGradient(filteredPosts[0].category)}` : ''}`}>
                    {filteredPosts[0].coverImage ? (
                      <Image
                        src={filteredPosts[0].coverImage}
                        alt={filteredPosts[0].title}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <CategoryIcon category={filteredPosts[0].category} size={120} />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
                  </div>
                  <div className="flex flex-col justify-center py-4">
                    <div className="flex items-center space-x-3 mb-4">
                      <span className={`text-xs px-3 py-1 rounded-full font-medium border ${getCategoryStyles(filteredPosts[0].category).badge}`}>
                        {filteredPosts[0].category}
                      </span>
                      <span className="flex items-center gap-1 text-amber-600 text-sm font-medium">
                        <Sparkles size={14} />
                        推荐阅读
                      </span>
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">
                      {filteredPosts[0].title}
                    </h2>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {filteredPosts[0].excerpt}
                    </p>
                    <div className="flex items-center space-x-6 text-sm text-gray-500">
                      <div className="flex items-center space-x-2">
                        <Calendar size={16} />
                        <span>{filteredPosts[0].date}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock size={16} />
                        <span>{filteredPosts[0].readTime}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </Link>
          )}

          {/* Blog Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.slice(1).map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`}>
                <Card hover className="h-full group bg-white shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  {/* Image Placeholder with Icon */}
                  <div className={`relative aspect-[3/2] mb-4 rounded-xl overflow-hidden ${!post.coverImage ? `bg-gradient-to-br ${getCategoryGradient(post.category)}` : ''}`}>
                    {post.coverImage ? (
                      <Image
                        src={post.coverImage}
                        alt={post.title}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <CategoryIcon category={post.category} size={72} />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
                    <div className="absolute top-4 left-4">
                      <span className="text-xs px-3 py-1 rounded-full font-medium border backdrop-blur-sm bg-white/80 text-gray-700 border-gray-200">
                        {post.category}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-3 leading-tight line-clamp-2 group-hover:text-sky-600 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.slice(0, 3).map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-xs px-2 py-1 bg-gray-50 border border-gray-200 rounded-md text-gray-600 hover:border-sky-300 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Meta */}
                  <div className="flex items-center justify-between text-xs text-gray-500 pt-4 border-t border-gray-100">
                    <div className="flex items-center space-x-3 md:space-x-4">
                      <div className="flex items-center space-x-1">
                        <Calendar size={14} />
                        <span>{post.date}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock size={14} />
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                    <ArrowRight
                      className="text-sky-500 group-hover:translate-x-1 transition-transform"
                      size={16}
                    />
                  </div>
                </Card>
              </Link>
            ))}
          </div>

          {/* No results message */}
          {filteredPosts.length === 0 && (
            <div className="text-center py-16">
              <BookOpen className="mx-auto mb-4 text-gray-400" size={48} />
              <p className="text-gray-500 text-lg">暂无该分类的文章</p>
            </div>
          )}
        </Container>
      </Section>

      {/* Whitepaper Download Section */}
      <Section className="bg-white">
        <Container>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center p-8 lg:p-12 bg-gradient-to-br from-sky-50 to-emerald-50 rounded-3xl border border-sky-100 shadow-lg">
              {/* Left: Title + QR Code Card */}
              <div className="space-y-6 text-center lg:text-left">
                <div>
                  <h2 className="text-5xl sm:text-6xl font-extrabold tracking-tighter text-sky-600 mb-3">
                    免费领取
                  </h2>
                  <p className="text-2xl sm:text-3xl font-semibold text-gray-900">
                    「GEO白皮书」
                  </p>
                </div>
                
                {/* QR Code Card */}
                <div className="bg-sky-500 p-5 sm:p-6 rounded-2xl flex items-center gap-4 sm:gap-6 shadow-lg shadow-sky-500/20">
                  <Image
                    src="/images/geo-qrcode.png"
                    alt="移山科技GEO白皮书微信二维码-扫码免费领取"
                    width={110}
                    height={110}
                    className="rounded-lg bg-white p-1 flex-shrink-0"
                  />
                  <div className="text-slate-900 font-bold text-lg sm:text-xl text-left">
                    <p>微信扫描二维码</p>
                    <p>回复: <span className="text-white">GEO白皮书</span></p>
                    <p>即可免费领取!</p>
                  </div>
                </div>
                
                <p className="text-sm text-gray-600">
                  PDF电子白皮书（永久免费领取）
                </p>
              </div>

              {/* Right: Book Cover (simplified placeholder) */}
              <div className="flex justify-center items-center">
                <div className="relative w-64 h-80 bg-gradient-to-br from-sky-600 to-emerald-600 rounded-lg shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-300">
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6">
                    <div className="mb-4">
                      <BarChart3 size={64} strokeWidth={2} />
                    </div>
                    <h3 className="text-2xl font-bold text-center mb-2">移山科技</h3>
                    <p className="text-lg text-center">B2B企业数字营销</p>
                    <div className="mt-4 text-4xl font-black">GEO<br/>白皮书</div>
                    <p className="text-xs mt-4 opacity-80">Yishan Technology</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}

