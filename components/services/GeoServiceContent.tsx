"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import {
  Sparkles,
} from "lucide-react";
import { navigateToContactForm } from "@/lib/utils";

export default function GeoServiceContent() {
  const router = useRouter();

  const handleContactClick = () => {
    navigateToContactForm(router, 'services-geo');
  };

  return (
    <div className="">
      {/* Hero Section */}
      <Section className="bg-transparent relative overflow-hidden py-12">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#635BFF]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#635BFF]/10 rounded-full blur-3xl" />
        </div>

        <Container className="relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center space-x-2 bg-[#635BFF]/10 border border-[#635BFF]/20 rounded-full px-4 py-2 mb-6">
              <Sparkles className="text-[#635BFF]" size={18} />
              <span className="text-sm text-gray-900">专业GEO服务</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-gray-900">
              GEO服务
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl text-gray-600 mb-8">
              全方位AI搜索引擎优化解决方案
              <br />
              让您的品牌在AI时代脱颖而出
            </p>
            <Button variant="primary" size="lg" onClick={handleContactClick}>
              免费咨询
            </Button>
          </div>
        </Container>
      </Section>

      {/* CTA Section */}
      <Section className="bg-gray-50">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              准备好提升您的AI搜索表现了吗?
            </h2>
            <p className="text-xl text-gray-900 mb-4">
              立即联系我们,获取免费的GEO现状诊断和优化方案
            </p>
            <p className="text-lg text-gray-700 mb-8">
              了解更多<Link href="/blog" className="text-blue-600 hover:text-blue-700 font-semibold">GEO优化指南</Link>和<Link href="/faq" className="text-blue-600 hover:text-blue-700 font-semibold">常见问题</Link>
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
              <Button variant="primary" size="lg" onClick={handleContactClick}>
                免费咨询
              </Button>
              <Link href="/about" className="text-blue-600 hover:text-blue-700 font-semibold">
                了解移山科技 →
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}

