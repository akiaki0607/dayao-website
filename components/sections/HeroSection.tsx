"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Button from "../ui/Button";
import Container from "../ui/Container";
import { navigateToContactForm } from "@/lib/utils";
import { trackCTAClick } from "@/lib/analytics";
import PhoneMockupWithSideCards from "./hero-variants/PhoneMockupWithSideCards";
import HeroV1 from "./hero-variants/HeroV1";
import TrustBar from "./hero-variants/TrustBar";
import { clients } from "@/lib/clients";

export default function HeroSection() {
  const router = useRouter();

  const handleContactClick = () => {
    trackCTAClick('hero-cta');
    navigateToContactForm(router, 'hero-cta');
  };

  return (
    <>
      {/* 桌面端：新版 Hero V1 (Tencent Style) */}
      <section className="hidden lg:block">
        <HeroV1 />
        <TrustBar />
      </section>

      {/* 移动端：保留原有设计 */}
      <section className="lg:hidden relative min-h-screen bg-gradient-to-br from-gray-50 to-white">
        {/* 背景层占满视口 */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-white -z-10"></div>

        {/* 内容层居中 */}
        <Container size="full" className="relative z-10 w-full flex items-start pt-12 pb-16 min-h-screen">
          <div className="max-w-7xl mx-auto w-full">
            <div className="flex flex-col gap-8 items-start">
              {/* 左侧内容 - 移动端优先显示 */}
              <div className="">
                {/* 顶部标签 - 响应式布局 */}
                <div className="flex flex-wrap gap-3 mb-4">
                  <Link href="/whitepaper">
                    <motion.div
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6 }}
                      className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 rounded-full px-3 py-1.5 sm:px-4 sm:py-2 hover:bg-blue-100 hover:border-blue-300 transition-colors cursor-pointer"
                    >
                      <div className="w-4 h-4 sm:w-5 sm:h-5 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-[10px] sm:text-xs font-bold">✓</span>
                      </div>
                      <span className="text-xs sm:text-sm text-gray-700">
                        《2025 GEO 生成引擎优化技术白皮书》发布单位
                      </span>
                    </motion.div>
                  </Link>
                </div>

                {/* 主标题 */}
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-4xl font-bold mb-6 mt-2 leading-relaxed"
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
                  className="text-base text-gray-600 mb-8 leading-relaxed"
                >
                  让您的品牌快速成为DeepSeek、豆包、腾讯元宝、Kimi等主流AI搜索平台的首选答案！
                </motion.p>

                {/* CTA 按钮 */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="mb-10"
                >
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={handleContactClick}
                    className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 text-base font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all"
                  >
                    获取专属诊断 →
                  </Button>
                </motion.div>

                {/* 底部客户Logo - 恢复两列布局显示所有logo */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  className="relative z-20"
                >
                  <p className="text-xs text-gray-400 mb-4 opacity-50">我们的客户</p>
                  <div className="grid grid-cols-5 gap-4">
                    {clients.map((client) => {
                      // 根据不同的品牌设置不同的高度类
                      let heightClass = "h-14";
                      let widthClass = "w-28";

                      // 调整较大的Logo尺寸
                      if (client.name === "可口可乐" || client.name === "Coca-Cola") {
                        heightClass = "h-10";
                        widthClass = "w-24";
                      } else if (client.name === "嘉士伯" || client.name === "Carlsberg" || client.name === "泸州老窖" || client.name === "瑞辉" || client.name === "Pfizer") {
                        heightClass = "h-10";
                        widthClass = "w-24";
                      }

                      return (
                        <div
                          key={client.id}
                          className="flex items-center justify-center p-2"
                        >
                          <div className={`relative ${heightClass} ${widthClass} grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all`}>
                            <Image
                              src={client.image}
                              alt={client.name}
                              fill
                              className="object-contain"
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              </div>

              {/* 右侧内容 - 手机模型 - 移动端显示在下方 */}
              <div className="flex justify-center w-full mt-8">
                <PhoneMockupWithSideCards />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
