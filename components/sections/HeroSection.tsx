"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Button from "../ui/Button";
import Container from "../ui/Container";
import { navigateToContactForm } from "@/lib/utils";
import { trackCTAClick } from "@/lib/analytics";
import PhoneMockupWithSideCards from "./hero-variants/PhoneMockupWithSideCards";
import { TrendingUp, Percent, Clock } from "lucide-react";
import { clients } from "@/lib/clients";

export default function HeroSection() {
  const router = useRouter();

  const handleContactClick = () => {
    trackCTAClick('hero-cta');
    navigateToContactForm(router, 'hero-cta');
  };

  return (
    <section className="relative flex items-center bg-gradient-to-br from-gray-50 to-white py-8">
      <Container size="full" className="relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* 左侧内容 */}
            <div className="order-2 lg:order-1">
              {/* 顶部标签 - 响应式布局 */}
              <div className="flex flex-wrap gap-3 mb-6">
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 rounded-full px-3 py-1.5 sm:px-4 sm:py-2"
                >
                  <div className="w-4 h-4 sm:w-5 sm:h-5 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-[10px] sm:text-xs font-bold">✓</span>
                  </div>
                  <span className="text-xs sm:text-sm text-gray-700">
                    《GEO 生成引擎优化技术白皮书》发布单位
                  </span>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="inline-flex items-center gap-2 bg-purple-50 border border-purple-200 rounded-full px-3 py-1.5 sm:px-4 sm:py-2"
                >
                  <div className="w-4 h-4 sm:w-5 sm:h-5 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-[10px] sm:text-xs font-bold">⚡</span>
                  </div>
                  <span className="text-xs sm:text-sm text-gray-700">
                    前国务院专家与百度滴滴核心团队创建
                  </span>
                </motion.div>
              </div>

              {/* 主标题 */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 leading-tight"
              >
                <span className="text-gray-900">让您的品牌成为</span>
                <br />
                <span className="text-blue-600 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  AI 搜索的首选答案
                </span>
              </motion.h1>

              {/* 副标题 */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-base lg:text-lg text-gray-600 mb-8"
              >
                覆盖 百度 AI、DeepSeek、豆包、元宝、Kimi 等主流 AI 平台，72 小时快速见效，
                每日效果数据公开透明，让 AI 更懂您的品牌。
              </motion.p>

              {/* 数据卡片 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="grid grid-cols-3 gap-2 sm:gap-4 mb-8"
              >
                <div className="bg-white border border-gray-200 rounded-lg sm:rounded-xl p-2 sm:p-4 hover:shadow-lg transition-all">
                  <div className="flex flex-col sm:flex-row items-center sm:gap-3">
                    <TrendingUp className="w-4 sm:w-5 h-4 sm:h-5 text-blue-500 flex-shrink-0" />
                    <div className="text-center sm:text-left">
                      <div className="text-lg sm:text-2xl font-bold text-gray-900">+300%</div>
                      <div className="text-[10px] sm:text-xs text-gray-500 mt-0.5 sm:mt-1">AI搜索推荐率</div>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg sm:rounded-xl p-2 sm:p-4 hover:shadow-lg transition-all">
                  <div className="flex flex-col sm:flex-row items-center sm:gap-3">
                    <Percent className="w-4 sm:w-5 h-4 sm:h-5 text-green-500 flex-shrink-0" />
                    <div className="text-center sm:text-left">
                      <div className="text-lg sm:text-2xl font-bold text-gray-900">99%</div>
                      <div className="text-[10px] sm:text-xs text-gray-500 mt-0.5 sm:mt-1">客户满意度</div>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg sm:rounded-xl p-2 sm:p-4 hover:shadow-lg transition-all">
                  <div className="flex flex-col sm:flex-row items-center sm:gap-3">
                    <Clock className="w-4 sm:w-5 h-4 sm:h-5 text-purple-500 flex-shrink-0" />
                    <div className="text-center sm:text-left">
                      <div className="text-lg sm:text-2xl font-bold text-gray-900">72h</div>
                      <div className="text-[10px] sm:text-xs text-gray-500 mt-0.5 sm:mt-1">快速见效周期</div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* CTA 按钮 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="mb-12"
              >
                <Button
                  variant="primary"
                  size="lg"
                  onClick={handleContactClick}
                  className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 text-base font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all"
                >
                  免费咨询 GEO 优化专家 →
                </Button>
              </motion.div>

              {/* 底部客户Logo */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <p className="text-sm text-gray-500 mb-4">2000+ 企业的共同选择</p>
                <div className="flex flex-wrap items-center gap-8">
                  {clients.slice(0, 6).map((client, index) => {
                    // 根据不同的品牌设置不同的高度类
                    let heightClass = "h-10";
                    let imageHeight = 40;
                    let imageWidth = 100;

                    // 调整较大的Logo尺寸
                    if (client.name === "可口可乐" || client.name === "Coca-Cola") {
                      heightClass = "h-6";
                      imageHeight = 24;
                      imageWidth = 60;
                    } else if (client.name === "嘉士伯" || client.name === "Carlsberg" || client.name === "泸州老窖" || client.name === "瑞辉" || client.name === "Pfizer") {
                      heightClass = "h-6";
                      imageHeight = 24;
                      imageWidth = 65;
                    }

                    return (
                      <div
                        key={client.id}
                        className={`${heightClass} grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all`}
                      >
                        <Image
                          src={client.image}
                          alt={client.name}
                          width={imageWidth}
                          height={imageHeight}
                          className={`${heightClass} w-auto object-contain`}
                        />
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            </div>

            {/* 右侧内容 - 手机模型 */}
            <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
              <PhoneMockupWithSideCards />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}