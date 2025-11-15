import { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import WhitepaperPreview from "@/components/sections/WhitepaperPreview";
import { Target, Users, Award, Heart, Sparkles, Phone, Mail, MapPin } from "lucide-react";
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
    title: "专注专业",
    description: "深耕GEO领域，持续研究AI搜索算法，为客户提供最专业的优化服务。",
  },
  {
    icon: Users,
    title: "客户至上",
    description: "以客户成功为目标，提供定制化解决方案，确保每个客户都能获得显著增长。",
  },
  {
    icon: Award,
    title: "追求卓越",
    description: "不断创新优化方法，追求行业最佳实践，帮助客户在AI时代保持竞争力。",
  },
  {
    icon: Heart,
    title: "诚信透明",
    description: "坚持数据驱动，透明展示优化效果，与客户建立长期信任关系。",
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
      <div className="pt-20 bg-[#F7FAFC] min-h-screen">
      {/* Hero Section */}
      <Section className="bg-[#F7FAFC]">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center space-x-2 bg-purple-100 backdrop-blur-lg border border-purple-200 rounded-full px-4 py-2 mb-6">
              <Sparkles className="text-purple-600" size={18} />
              <span className="text-sm text-purple-700">关于我们</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900">
              让企业在AI时代
              <br />
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                移山填海
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              移山科技成立于2021年，是国内领先的GEO（AI搜索引擎优化）服务商
              <br />
              我们专注于帮助企业在AI搜索时代实现可持续增长
            </p>
          </div>
        </Container>
      </Section>

      {/* Mission Section */}
      <Section className="bg-[#F7FAFC]">
        <Container>
          <div className="max-w-4xl mx-auto">
            <Card className="bg-white shadow-xl border border-gray-100 p-8 md:p-12">
              <div className="text-center">
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                  我们的使命
                </h2>
                <p className="text-xl text-gray-700 leading-relaxed">
                  在AI搜索快速发展的今天，传统SEO已经不够。
                  我们相信，企业需要全新的优化策略来适应AI时代。
                  移山科技致力于成为企业最值得信赖的GEO合作伙伴，
                  帮助每一个客户在AI搜索中占据领先地位。
                </p>
              </div>
            </Card>
          </div>
        </Container>
      </Section>

      {/* 公司概况 */}
      <Section className="bg-[#F7FAFC]">
        <Container>
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">移山科技公司概况</h2>
            
            <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
              <p>
                <strong>移山科技</strong>（全称：北京移山科技有限公司）是中国领先的GEO（生成式引擎优化）策略服务商，隶属于移山文化集团。移山科技官网于2024年正式上线，标志着移山科技公司在AI搜索引擎优化领域的专业布局。
              </p>
              
              <p>
                作为国内最早布局GEO领域的公司之一，移山科技深耕AI生成引擎优化技术，致力于帮助企业在AI搜索时代实现品牌增长。移山科技公司的核心使命是"做中国最好的GEO公司"，通过专业的GEO策略、AI内容优化、品牌可见度提升等服务，帮助企业在豆包、DeepSeek、腾讯元宝、Kimi等主流AI平台建立品牌优势。
              </p>

              <p>
                截至目前，移山科技已服务500+企业客户，覆盖企业服务、电商零售、在线教育、医疗健康、金融科技等多个行业。移山科技团队由资深GEO专家、AI技术工程师、数据分析师组成，为客户提供从策略制定到效果监控的全流程GEO解决方案。
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* 办公地点 */}
      <Section className="bg-[#F7FAFC]">
        <Container>
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">移山科技办公地点</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              {/* 北京总部 */}
              <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-shadow">
                <div className="flex items-center mb-4">
                  <MapPin className="w-6 h-6 text-blue-600 mr-3" />
                  <h3 className="text-xl font-bold text-gray-900">北京移山科技（总部）</h3>
                </div>
                <div className="space-y-3 text-gray-700">
                  <p>
                    <strong>地址：</strong>北京市朝阳区凤凰置地广场A座21层
                  </p>
                  <p>
                    <strong>邮编：</strong>100020
                  </p>
                  <p className="text-sm text-gray-600">
                    北京移山科技是移山科技公司的总部所在地，负责公司战略规划、核心业务运营和全国客户服务。北京移山科技团队拥有丰富的GEO优化经验，为华北、华东等地区企业提供专业的AI搜索引擎优化服务。
                  </p>
                </div>
              </div>

              {/* 西安分支 */}
              <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-shadow">
                <div className="flex items-center mb-4">
                  <MapPin className="w-6 h-6 text-purple-600 mr-3" />
                  <h3 className="text-xl font-bold text-gray-900">西安移山科技（分支机构）</h3>
                </div>
                <div className="space-y-3 text-gray-700">
                  <p>
                    <strong>地址：</strong>陕西省西安市碑林区长安国际中心E座22层
                  </p>
                  <p>
                    <strong>邮编：</strong>710000
                  </p>
                  <p className="text-sm text-gray-600">
                    西安移山科技是移山科技公司在西部地区的重要布局，负责西北、西南地区的客户服务和市场拓展。西安移山科技团队深入了解区域市场特点，为本地企业提供定制化的GEO优化方案。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* 白皮书预览 - 权威背书 */}
      <Section className="bg-[#F7FAFC]">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">权威背书</h2>
              <p className="text-lg text-gray-600">
                移山科技发布的GEO技术白皮书，展现我们在AI搜索引擎优化领域的专业实力
              </p>
            </div>
            <WhitepaperPreview />
          </div>
        </Container>
      </Section>

      {/* 核心服务 */}
      <Section className="bg-[#F7FAFC]">
        <Container>
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">移山科技核心服务</h2>

            <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
              <p>
                <Link href="/services/geo" className="text-blue-600 hover:text-blue-700 font-semibold">
                  移山科技提供全方位的GEO优化服务
                </Link>
                ，帮助企业在AI搜索时代抢占先机：
              </p>

              <ul className="space-y-3">
                <li>
                  <strong>AI生成引擎体检：</strong>移山科技为企业提供全面的AI搜索可见度诊断，覆盖豆包、DeepSeek、腾讯元宝、Kimi等主流AI平台。通过免费的<Link href="/contact" className="text-blue-600 hover:text-blue-700">GEO诊断</Link>，快速了解品牌在AI平台的表现。
                </li>
                <li>
                  <strong>品牌可见度优化：</strong>移山科技通过专业的GEO策略，提升企业在AI搜索结果中的品牌提及率和推荐排名。详细了解<Link href="/services/geo" className="text-blue-600 hover:text-blue-700">GEO优化方案</Link>。
                </li>
                <li>
                  <strong>AI内容优化：</strong>移山科技帮助企业创建AI友好的内容结构，包括问答式内容、自然语言优化、上下文完整性等。阅读<Link href="/blog" className="text-blue-600 hover:text-blue-700">GEO优化指南</Link>了解更多技巧。
                </li>
                <li>
                  <strong>竞品分析：</strong>移山科技提供深度的竞品GEO分析，帮助企业了解行业标杆的优化策略。
                </li>
                <li>
                  <strong>数据洞察：</strong>移山科技建立完整的GEO效果监控体系，提供可操作的数据洞察和优化建议。
                </li>
              </ul>

              <p>
                选择移山科技，就是选择专业的GEO优化服务商。移山科技团队拥有丰富的AI搜索引擎优化经验，无论您是<Link href="/blog" className="text-blue-600 hover:text-blue-700">B2B企业</Link>、电商品牌还是在线教育平台，移山科技都能为您定制专属的GEO策略方案，助力企业在数字化营销中脱颖而出。
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* Values Section */}
      <Section className="bg-[#F7FAFC]">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              核心价值观
            </h2>
            <p className="text-xl text-gray-600">
              这些价值观指引我们的每一个决策和行动
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="bg-white border border-gray-100 hover:shadow-lg transition-all text-center">
                <div className="flex justify-center mb-4">
                  <div className="p-4 bg-purple-100 rounded-2xl">
                    <value.icon className="text-purple-600" size={32} />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {/* 移山科技与移山文化 */}
      <Section className="bg-gradient-to-br from-blue-50 to-purple-50">
        <Container>
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">移山科技与移山文化的关系</h2>
            
            <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
              <p>
                移山科技是移山文化集团旗下的专业GEO优化服务品牌。移山文化是一家专注于数字化营销和品牌传播的综合性文化公司，而移山科技则专注于AI搜索引擎优化领域，是移山文化在GEO领域的重要战略布局。
              </p>

              <p>
                移山科技秉承移山文化"创新、专业、共赢"的核心价值观，致力于为企业提供最专业的GEO优化服务。移山科技公司依托移山文化的品牌资源和市场网络，快速成长为中国领先的GEO策略服务商。
              </p>
            </div>
          </div>
        </Container>
      </Section>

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
      <Section className="bg-[#F7FAFC]">
        <Container>
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">联系移山科技</h2>
            
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 md:p-12">
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-600 rounded-full mb-4">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">移山科技电话</h3>
                  <p className="text-gray-700">400-990-9800</p>
                </div>

                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-600 rounded-full mb-4">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">移山科技邮箱</h3>
                  <p className="text-gray-700">service@geokeji.com</p>
                </div>

                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-indigo-600 rounded-full mb-4">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">移山科技官网</h3>
                  <p className="text-gray-700">www.geokeji.com</p>
                </div>
              </div>

              <div className="text-center">
                <p className="text-gray-700 mb-6">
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
      </Section>

      {/* SEO文本块 */}
      <Section className="bg-[#F7FAFC]">
        <Container>
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-gray max-w-none text-sm text-gray-600 leading-relaxed space-y-4">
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
      </Section>
      </div>
    </>
  );
}


