"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Section from "../ui/Section";
import Card from "../ui/Card";
import Button from "../ui/Button";
import { ArrowRight, Calendar, Clock, Sparkles } from "lucide-react";
import { getCategoryStyles, getCategoryIcon, getCategoryGradient } from "@/lib/blog-utils";
import { BlogPost } from "@/lib/blog";

interface BlogSectionProps {
  posts: BlogPost[];
}

export default function BlogSection({ posts }: BlogSectionProps) {
  return (
    <Section className="bg-[#F7FAFC]" id="blog">
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* <div className="inline-flex items-center space-x-2 bg-sky-100 border border-sky-200 rounded-full px-4 py-2 mb-4">
            <Sparkles className="text-sky-600" size={16} />
            <span className="text-sm text-sky-700 font-medium">观点洞察</span>
          </div> */}
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            GEO知识库
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            深度解析AI搜索趋势，分享前沿优化方法
          </p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12">
        {posts.map((post, index) => (
          <motion.div
            key={post.slug}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <Link href={`/blog/${post.slug}`}>
              <Card hover className="h-full group bg-white shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                {/* Image Placeholder */}
                <div className={`relative aspect-[3/2] mb-4 rounded-xl overflow-hidden bg-gradient-to-br ${getCategoryGradient(post.category)}`}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-6xl">{getCategoryIcon(post.category)}</div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
                  <div className="absolute top-4 left-4">
                    <span className="text-xs px-3 py-1 rounded-full font-medium border backdrop-blur-sm bg-white/80 text-gray-700 border-gray-200">
                      {post.category}
                    </span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight group-hover:text-sky-600 transition-colors">
                  {post.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">
                  {post.excerpt}
                </p>

                {/* Meta */}
                <div className="flex items-center justify-between text-xs text-gray-500 pt-4 border-t border-gray-100">
                  <div className="flex items-center space-x-4">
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
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="text-center"
      >
        <Link href="/blog">
          <Button variant="outline" size="lg">
            查看全部文章
          </Button>
        </Link>
      </motion.div>
    </Section>
  );
}

