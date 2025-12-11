"use client";

import { motion } from "framer-motion";
import Section from "../ui/Section";
import Card from "../ui/Card";
import { Star, Sparkles } from "lucide-react";

const testimonials = [
  {
    name: "张",
    title: "市场总监 @ 某跨境电商平台",
    industry: "电商",
    quote: "大姚广告的GEO服务非常专业，帮我们在DeepSeek、豆包等AI平台获得大量曝光，AI搜索带来的询盘占比从0%提升到35%，ROI超出预期！",
    rating: 5,
  },
  {
    name: "李",
    title: "CEO @ 某SaaS企业",
    industry: "企业服务",
    quote: "大姚广告的GEO服务非常专业，帮我们在豆包、Kimi等AI平台获得大量曝光。品牌影响力显著提升，现在AI助手推荐我们时总能看到专业的内容。",
    rating: 5,
  },
  {
    name: "王",
    title: "运营负责人 @ 某在线教育平台",
    industry: "教育",
    quote: "效果立竿见影！通过大姚广告的GEO优化，我们在腾讯元宝、Kimi等主流AI平台的搜索结果中始终排名靠前，询盘转化率提升了40%。",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  return (
    <Section className="bg-transparent" id="testimonials">
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center space-x-2 bg-[#635BFF]/10 border border-[#635BFF]/20 rounded-full px-4 py-2 mb-4">
            <Sparkles className="text-[#635BFF]" size={16} />
            <span className="text-sm text-[#635BFF]">用户心声</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            他们都在用大姚广告GEO服务
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            来自不同行业的AI用户分享他们使用大姚广告GEO服务后的真实体验。
          </p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {testimonials.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <Card glass hover className="h-full flex flex-col">
              {/* 头像和客户信息 */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-[#635BFF] flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-semibold text-lg">{item.name}</span>
                </div>
                <div className="flex-1">
                  <p className="text-gray-900 font-semibold text-sm">{item.title}</p>
                  <span className="inline-block mt-1 px-2 py-0.5 bg-[#635BFF]/10 border border-[#635BFF]/20 text-[#635BFF] text-xs rounded-full">
                    {item.industry}
                  </span>
                </div>
              </div>

              {/* 评价内容 */}
              <p className="text-gray-600 mb-6 leading-relaxed flex-grow">
                "{item.quote}"
              </p>

              {/* 星级评分 */}
              <div className="flex gap-1 mt-auto pt-4 border-t border-gray-200">
                {[...Array(item.rating)].map((_, i) => (
                  <Star key={i} className="text-[#635BFF] fill-[#635BFF]" size={18} />
                ))}
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

