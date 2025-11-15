"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Button from "../ui/Button";
import Container from "../ui/Container";
import { Sparkles, TrendingUp, Zap, Phone, Search, Target, ArrowDown } from "lucide-react";
import DiagnosticReportPreview from "./DiagnosticReportPreview";
import { WhitepaperSimplified } from "./WhitepaperPreview";
import { navigateToContactForm } from "@/lib/utils";
import { trackCTAClick } from "@/lib/analytics";
import PhoneMockupWithSideCards from "./hero-variants/PhoneMockupWithSideCards";
import { clients } from "@/lib/clients";

export default function HeroSection() {
  const router = useRouter();

  const handleContactClick = () => {
    trackCTAClick('hero-cta');
    navigateToContactForm(router, 'hero-cta');
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-transparent py-8 sm:py-12 md:py-16 lg:py-20 xl:py-24">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 sm:w-48 sm:h-48 md:w-72 md:h-72 bg-[#0EA5E9]/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-40 h-40 sm:w-64 sm:h-64 md:w-96 md:h-96 bg-[#8B5CF6]/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] sm:w-[300px] sm:h-[300px] md:w-[500px] md:h-[500px] bg-[#3B82F6]/15 rounded-full blur-3xl animate-pulse delay-500" />
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5" />

      <Container size="full" className="relative z-10">
        <div className="max-w-5xl xl:max-w-full mx-auto xl:mx-0">
          <div className="grid xl:grid-cols-2 gap-8 lg:gap-10 xl:gap-12 items-center">
          {/* 左侧内容 */}
          <div className="order-2 xl:order-1">
            {/* Badge、标题、副标题居中区域 */}
            <div className="text-center mb-4 sm:mb-5">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center space-x-2 bg-[#C4B5FD]/30 backdrop-blur-lg border border-[#8B5CF6]/40 rounded-full px-3 py-1.5 sm:px-4 sm:py-2 mb-2 sm:mb-3"
              >
                <Sparkles className="text-[#8B5CF6]" size={16} />
                <span className="text-xs sm:text-sm text-[#475569]">
                  领先的AI搜索引擎优化平台
                </span>
              </motion.div>

              {/* Main Heading - 优化移动端字体大小 */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-xl sm:text-2xl md:text-4xl lg:text-5xl xl:text-5xl font-bold mb-2 sm:mb-3 text-[#0F172A]"
                style={{ lineHeight: '1.3' }}
              >
                让您的品牌成为
                <br />
                AI搜索的首选答案
              </motion.h1>

              {/* Subtitle - 优化移动端字体 */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-sm sm:text-base md:text-lg lg:text-xl text-[#475569] px-2 sm:px-0"
              >
                让您的品牌快速成为豆包、DeepSeek、腾讯元宝、Kimi等主流AI搜索平台的首选答案！
              </motion.p>
            </div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="flex justify-center mb-4 sm:mb-5"
            >
              <Button variant="primary" size="lg" onClick={handleContactClick}>
                立即咨询 GEO 专家
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="grid grid-cols-3 gap-3 sm:gap-4 lg:gap-6 xl:gap-8 mb-4 sm:mb-5"
            >
              {[
                {
                  icon: TrendingUp,
                  value: "350%",
                  label: "平均AI推荐率提升",
                },
                {
                  icon: Zap,
                  value: "10,000+",
                  label: "AI内容优化数",
                },
                {
                  icon: Sparkles,
                  value: "99%",
                  label: "客户满意度",
                },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="bg-white/80 backdrop-blur-lg border border-gray-200 rounded-xl p-2 lg:p-3 hover:bg-white hover:border-[#0EA5E9]/30 hover:shadow-lg hover:shadow-[#0EA5E9]/10 transition-all flex flex-col items-center justify-end min-h-[100px] lg:min-h-[110px] xl:min-h-[120px] pb-2"
                >
                  <stat.icon className="text-[#3B82F6] mb-2 w-4 h-4 lg:w-5 lg:h-5" />
                  <div className="text-lg lg:text-xl font-bold text-[#3B82F6] font-mono">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-xs lg:text-sm text-[#475569] text-center pt-1 font-medium">{stat.label}</div>
                </div>
              ))}
            </motion.div>

            {/* 白皮书预览 */}
            <div className="mb-4 sm:mb-5">
              <WhitepaperSimplified />
            </div>

            {/* Logo墙 - 团队服务客户 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.0 }}
            >
              <h2 className="text-2xl lg:text-2xl xl:text-3xl font-bold text-center text-[#0F172A] mb-2 lg:mb-3">
                团队服务客户
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 md:gap-3 lg:gap-4">
                {clients.map((client, index) => (
                  <motion.div
                    key={client.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 1.05 + index * 0.05 }}
                    className="group w-full h-[80px] lg:h-[90px] xl:h-[100px] bg-gradient-to-br from-white/90 to-white/70 backdrop-blur-sm border border-gray-200/50 rounded-lg p-1.5 lg:p-2 flex items-center justify-center hover:border-[#0EA5E9]/30 hover:shadow-lg hover:shadow-[#0EA5E9]/10 hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="relative w-full h-full flex items-center justify-center">
                      <Image
                        src={client.image}
                        alt={`${client.name} logo - 移山科技服务客户`}
                        fill
                        className="object-contain transition-all duration-300"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* 右侧内容 */}
          <div className="order-1 xl:order-2">
            <PhoneMockupWithSideCards />
          </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

