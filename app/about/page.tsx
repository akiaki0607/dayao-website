import { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import WhitepaperPreview from "@/components/sections/WhitepaperPreview";
import { Target, Users, Award, Heart, Phone, Mail, MapPin, Briefcase, Microscope, UserCheck, BarChart, Zap, TrendingUp } from "lucide-react";
import { generateAboutPageSchema } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "关于移山科技_移山科技公司简介_北京西安GEO服务商 | 移山科技",
  description:
    "移山科技官网公司介绍：移山科技是中国领先的GEO优化公司，总部位于北京朝阳区，在西安碑林区设有分支机构。移山科技（隶属移山文化）专注AI搜索引擎优化，为全国企业提供专业的GEO策略服务。了解移山科技团队、办公地点、发展历程。",
  keywords: [
    "移山科技",
    "移山科技官网",
    "移山科技公司",
    "移山科技简介",
    "北京移山科技",
    "西安移山科技",
    "移山科技地址",
    "移山科技联系方式",
    "移山文化",
    "GEO优化",
    "GEO优化公司",
    "AI搜索优化",
    "GEO优化服务商",
    "关于移山科技",
    "GEO服务商",
    "AI优化团队",
    "公司简介",
  ],
};

const values = [
  {
    icon: Target,
    title: "专业专注",
    description: "深耕GEO优化领域,持续提升专业能力和服务水平",
  },
  {
    icon: Users,
    title: "技术创新",
    description: "持续投入技术研发,保持行业技术领先地位",
  },
  {
    icon: Award,
    title: "客户至上",
    description: "以客户需求为导向,提供卓越的服务体验",
  },
  {
    icon: Heart,
    title: "诚信合作",
    description: "坚持诚信经营,与客户建立长期互信关系",
  },
];

const stats = [
  {
    number: "300%+",
    label: "平均曝光率提升",
  },
  {
    number: "99%",
    label: "客户满意度",
  },
  {
    number: "99%",
    label: "客户续费率",
  },
];

const advantages = [
  {
    icon: Briefcase,
    title: "精准的行业洞察",
    description: "深耕GEO优化领域，积累了丰富的实战经验，深刻理解AI搜索引擎算法和客户需求",
  },
  {
    icon: Microscope,
    title: "先进的技术体系",
    description: "采用业界领先的GEO优化技术和工具，确保服务的专业性和效果可见性",
  },
  {
    icon: UserCheck,
    title: "专业的服务团队",
    description: "拥有经验丰富的专业团队，提供从咨询到实施的全流程服务支持",
  },
  {
    icon: BarChart,
    title: "定制化解决方案",
    description: "根据客户具体需求，提供量身定制的GEO优化解决方案",
  },
  {
    icon: Zap,
    title: "快速响应机制",
    description: "建立完善的客户服务体系，7×24小时快速响应客户需求",
  },
  {
    icon: TrendingUp,
    title: "显著的优化效果",
    description: "平均为客户提升300%+的AI搜索曝光率，99%的客户选择续费合作",
  },
];

// 暂时注释掉团队成员信息
// const team = [
//   {
//     name: "张伟",
//     role: "创始人 & CEO",
//     bio: "前百度搜索算法工程师，10年搜索引擎优化经验，GEO领域先行者。",
//   },
//   {
//     name: "李娜",
//     role: "首席技术官",
//     bio: "AI大模型专家，曾就职于字节跳动，专注于AI内容生成和优化技术。",
//   },
//   {
//     name: "王强",
//     role: "首席数据官",
//     bio: "数据科学家，擅长数据分析和策略优化，帮助客户实现数据驱动增长。",
//   },
//   {
//     name: "刘芳",
//     role: "客户成功总监",
//     bio: "10年B2B服务经验，深入理解客户需求，确保服务质量和客户满意度。",
//   },
// ];

// 暂时注释掉发展历程信息
// const milestones = [
//   { year: "2023", event: "公司成立，专注GEO服务" },
//   { year: "2023", event: "服务首批10家企业客户" },
//   { year: "2024", event: "客户数突破100家，覆盖多个行业" },
//   { year: "2024", event: "发布GEO优化白皮书" },
//   { year: "2025", event: "服务客户超过500家，成为行业领导者" },
// ];

export default function AboutPage() {
  const aboutSchema = generateAboutPageSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />
      <div className="bg-white min-h-screen">
      {/* Hero Section - 让AI为您发声,让世界看见价值 */}
      <Section className="bg-gradient-to-br from-gray-50 to-white md:pb-0 lg:pb-0">
        <Container>
          <div className="max-w-4xl mx-auto text-center py-16">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent" style={{ lineHeight: '5rem' }}>
              让AI为您发声,让世界看见价值
            </h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
              专注GEO服务 · 技术创新驱动 · 数据创造价值
            </p>
          </div>
        </Container>
      </Section>

      {/* 公司简介 */}
      <Section className="bg-gray-50 sm:!pt-0 md:!pt-0 lg:!pt-0">
        <Container>
          <div className="max-w-4xl mx-auto">
            <div className="text-center pt-12 mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                公司简介
              </h2>
              <p className="text-base text-gray-600">
                Company Profile
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-gray-100">
              <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
                <p className="text-lg leading-relaxed text-justify">
                  移山科技是一家专注于生成引擎优化(GEO)领域的创新型科技企业。我们致力于帮助企业提升在AI搜索引擎中的可见度和排名，
                  让您的品牌在AI时代被更多人看见。公司秉承"技术创新、客户至上"的经营理念，
                  为企业客户提供专业、精准、高效的GEO优化解决方案。我们拥有一支经验丰富的专业团队，
                  运用先进的技术手段和科学的服务流程，帮助客户在AI搜索时代抢占先机，实现品牌价值的最大化。
                </p>

                <div className="grid md:grid-cols-3 gap-6 mt-8">
                  <div className="bg-blue-50 p-6 rounded-xl border-l-4 border-blue-600">
                    <h3 className="text-lg font-bold text-gray-900 mb-3">企业使命</h3>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      以技术创新驱动行业发展,为客户创造长期价值,成为最值得信赖的GEO优化服务合作伙伴。
                    </p>
                  </div>
                  <div className="bg-purple-50 p-6 rounded-xl border-l-4 border-purple-600">
                    <h3 className="text-lg font-bold text-gray-900 mb-3">企业愿景</h3>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      打造领先的生成引擎优化服务平台,引领GEO服务行业标准,助力企业在AI时代赢得先机。
                    </p>
                  </div>
                  <div className="bg-blue-50 p-6 rounded-xl border-l-4 border-blue-500">
                    <h3 className="text-lg font-bold text-gray-900 mb-3">服务理念</h3>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      专业、高效、创新、共赢。以客户需求为导向,提供全方位的优质服务体验。
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Stats Section - 平均曝光率提升 */}
      <Section className="bg-white">
        <Container>
          <div className="max-w-5xl mx-auto">
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-12 md:p-16 border border-blue-100">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-3">
                      {stat.number}
                    </div>
                    <div className="text-base md:text-lg text-gray-700 font-medium">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* 核心价值观 */}
      <Section className="bg-gray-50">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              核心价值观
            </h2>
            <p className="text-base text-gray-600">
              Core Values
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="bg-white border border-gray-200 hover:shadow-md hover:border-blue-200 transition-all text-center">
                <div className="flex justify-center mb-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white text-xl font-bold shadow-md">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {/* 核心优势 */}
      <Section className="bg-white">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              核心优势
            </h2>
            <p className="text-base text-gray-600">
              Core Advantages
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {advantages.map((advantage, index) => (
              <Card key={index} className="bg-gray-50 border border-gray-200 hover:shadow-md hover:border-blue-200 transition-all p-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center shadow-sm">
                      <advantage.icon className="text-white" size={22} />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base font-bold text-gray-900 mb-2">
                      {advantage.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {advantage.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {/* CTA Section - 99%客户续费 */}
      <Section className="bg-gray-50">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <div className="bg-white rounded-3xl p-12 md:p-16 border border-gray-200 shadow-sm">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                99%客户续费
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                口碑是最好的证明
              </p>
              <Link href="/contact?from=about#contact-form">
                <Button variant="primary" size="lg">
                  开启合作
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      {/* 办公地点 */}
      {/* <Section className="bg-white">
        <Container>
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">移山科技办公地点</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gray-50 rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow border border-gray-200">
                <div className="flex items-center mb-4">
                  <MapPin className="w-6 h-6 text-blue-600 mr-3" />
                  <h3 className="text-lg font-bold text-gray-900">北京移山科技（总部）</h3>
                </div>
                <div className="space-y-3 text-gray-700">
                  <p>
                    <strong>地址：</strong>北京市朝阳区凤凰置地广场A座21层
                  </p>
                  <p>
                    <strong>邮编：</strong>100020
                  </p>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    北京移山科技是移山科技公司的总部所在地，负责公司战略规划、核心业务运营和全国客户服务。北京移山科技团队拥有丰富的GEO优化经验，为华北、华东等地区企业提供专业的AI搜索引擎优化服务。
                  </p>
                </div>
              </div>

              <div className="bg-gray-50 rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow border border-gray-200">
                <div className="flex items-center mb-4">
                  <MapPin className="w-6 h-6 text-purple-600 mr-3" />
                  <h3 className="text-lg font-bold text-gray-900">西安移山科技（分支机构）</h3>
                </div>
                <div className="space-y-3 text-gray-700">
                  <p>
                    <strong>地址：</strong>陕西省西安市碑林区长安国际中心E座22层
                  </p>
                  <p>
                    <strong>邮编：</strong>710000
                  </p>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    西安移山科技是移山科技公司在西部地区的重要布局，负责西北、西南地区的客户服务和市场拓展。西安移山科技团队深入了解区域市场特点，为本地企业提供定制化的GEO优化方案。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section> */}

      {/* 白皮书预览 - 权威背书 */}
      {/* <Section className="bg-gray-50">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">权威背书</h2>
              <p className="text-base text-gray-600">
                移山科技发布的GEO技术白皮书，展现我们在AI搜索引擎优化领域的专业实力
              </p>
            </div>
            <WhitepaperPreview />
          </div>
        </Container>
      </Section> */}

      {/* Team Section - 暂时注释掉
      <Section className="bg-transparent">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              核心团队
            </h2>
            <p className="text-xl text-gray-400">
              来自顶尖互联网公司的专业人才
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} glass hover className="text-center">
                <div className="w-24 h-24 mx-auto mb-4 bg-[#635BFF] rounded-full flex items-center justify-center">
                  <div className="text-3xl text-white font-bold">
                    {member.name[0]}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-1">
                  {member.name}
                </h3>
                <div className="text-sm text-[#635BFF] mb-3">{member.role}</div>
                <p className="text-gray-400 text-sm">{member.bio}</p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>
      */}

      {/* Timeline Section - 暂时注释掉
      <Section className="bg-gray-50">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              发展历程
            </h2>
            <p className="text-xl text-gray-400">
              从创立到成为行业领导者
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={index} className="flex items-start space-x-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-[#635BFF] rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">
                        {milestone.year}
                      </span>
                    </div>
                  </div>
                  <Card glass className="flex-1">
                    <p className="text-gray-300">{milestone.event}</p>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>
      */}

      {/* Contact Section */}
      {/* <Section className="bg-white">
        <Container>
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">联系移山科技</h2>

            <div className="bg-gray-50 rounded-2xl p-8 md:p-12 shadow-sm border border-gray-200">
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-blue-600 to-blue-500 rounded-full mb-4 shadow-sm">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2 text-base">移山科技电话</h3>
                  <p className="text-gray-700 text-sm">400-990-9800</p>
                </div>

                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-purple-600 to-purple-500 rounded-full mb-4 shadow-sm">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2 text-base">移山科技邮箱</h3>
                  <p className="text-gray-700 text-sm">service@geokeji.com</p>
                </div>

                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full mb-4 shadow-sm">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2 text-base">移山科技官网</h3>
                  <p className="text-gray-700 text-sm">www.geokeji.com</p>
                </div>
              </div>

              <div className="text-center">
                <p className="text-gray-700 mb-6 text-sm leading-relaxed">
                  访问<strong>移山科技官网</strong>，了解更多GEO优化服务详情。北京移山科技和西安移山科技团队随时为您提供专业咨询。
                </p>
                <Link href="/contact?from=about#contact-form">
                  <Button variant="primary" size="lg">
                    立即咨询移山科技
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </Section> */}

      {/* SEO文本块 */}
      {/* <Section className="bg-gray-50">
        <Container>
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-gray max-w-none text-xs text-gray-500 leading-relaxed space-y-3">
              <p>
                <strong>移山科技官网</strong>是移山科技公司的官方网站，提供全面的GEO优化服务信息。移山科技总部位于北京市朝阳区凤凰置地广场A座21层，西安移山科技分支机构位于陕西省西安市碑林区长安国际中心E座22层。
              </p>
              <p>
                移山科技（隶属移山文化）是中国领先的AI搜索引擎优化服务商，专注于帮助企业在豆包、DeepSeek、腾讯元宝、Kimi等主流AI平台提升品牌可见度。我们的专业GEO优化团队为全国企业提供从策略制定到效果监控的全流程解决方案。
              </p>
              <p>
                选择移山科技，就是选择专业的GEO优化服务。联系我们：电话 400-990-9800，邮箱 service@geokeji.com，或访问 www.geokeji.com 了解更多信息。
              </p>
            </div>
          </div>
        </Container>
      </Section> */}
      </div>
    </>
  );
}


