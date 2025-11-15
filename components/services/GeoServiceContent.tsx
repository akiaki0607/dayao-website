"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import {
  Brain,
  Search,
  LineChart,
  Target,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { navigateToContactForm } from "@/lib/utils";

const features = [
  {
    icon: Brain,
    title: "AI内容智能生成",
    description:
      "基于大语言模型的智能内容创作,精准匹配AI搜索意图,让您的内容被AI优先理解和推荐。",
    points: [
      "智能写作辅助",
      "SEO意图分析",
      "语义优化建议",
      "多平台内容适配",
    ],
  },
  {
    icon: Search,
    title: "GEO搜索优化",
    description:
      "针对豆包、DeepSeek、腾讯元宝、Kimi等AI搜索引擎的专业优化,提升品牌在AI推荐中的排名。",
    points: [
      "AI索引优化",
      "推荐算法研究",
      "实时排名监控",
      "竞品对比分析",
    ],
  },
  {
    icon: LineChart,
    title: "数据洞察分析",
    description:
      "深度追踪AI搜索表现数据,提供可视化报表和优化建议,持续提升GEO效果。",
    points: [
      "数据追踪面板",
      "竞品数据分析",
      "趋势预测报告",
      "策略优化建议",
    ],
  },
  {
    icon: Target,
    title: "品牌声誉管理",
    description:
      "监控和优化品牌在AI对话中的呈现方式,确保正面信息被AI准确传达。",
    points: [
      "24/7声誉监控",
      "负面信息处理",
      "正向引导策略",
      "危机公关应对",
    ],
  },
];

const process = [
  {
    step: "01",
    title: "现状诊断",
    description: "全面评估品牌在AI搜索中的当前表现,识别优化机会和潜在问题。",
  },
  {
    step: "02",
    title: "策略制定",
    description: "基于诊断结果,制定个性化的GEO优化策略和实施路线图。",
  },
  {
    step: "03",
    title: "实施优化",
    description: "执行优化方案,包括内容优化、技术调整、数据追踪等工作。",
  },
  {
    step: "04",
    title: "效果监控",
    description: "持续监控优化效果,定期提供数据报告和优化建议。",
  },
  {
    step: "05",
    title: "持续迭代",
    description: "根据数据反馈不断调整策略,确保长期稳定的GEO表现。",
  },
];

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

      {/* Features Section */}
      <Section className="bg-[#F7FAFC]">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              核心服务内容
            </h2>
            <p className="text-xl text-gray-600">
              从内容到数据,全方位的GEO优化服务
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {features.map((feature, index) => (
              <Card key={index} glass className="h-full">
                <div className="flex items-start space-x-4 mb-4">
                  <div className="p-3 bg-[#635BFF]/20 rounded-xl">
                    <feature.icon className="text-[#635BFF]" size={32} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {feature.title}
                    </h3>
                  </div>
                </div>
                <p className="text-gray-600 mb-6">{feature.description}</p>
                <ul className="space-y-2">
                  {feature.points.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-center space-x-2 text-gray-700"
                    >
                      <CheckCircle2 className="text-[#635BFF]" size={18} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {/* Process Section */}
      <Section className="bg-transparent">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              服务流程
            </h2>
            <p className="text-xl text-gray-600">
              科学系统的优化流程,确保效果最大化
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6">
            {process.map((item, index) => (
              <div key={index} className="relative">
                <Card glass className="h-full text-center">
                  <div className="text-4xl font-bold text-[#635BFF] mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </Card>
                {index < process.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                    <ArrowRight className="text-[#635BFF]" size={24} />
                  </div>
                )}
              </div>
            ))}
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

