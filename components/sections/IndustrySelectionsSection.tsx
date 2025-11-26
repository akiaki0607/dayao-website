"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Section from "../ui/Section";
import Card from "../ui/Card";
import { ArrowRight } from "lucide-react";
import { navigateToContactForm } from "@/lib/utils";
import { trackCTAClick } from "@/lib/analytics";

const industries = [
  {
    id: "saas",
    name: "企业软件",
    tag: "让 AI 选型搜索优先理解你的产品价值",
    description: "SaaS 行业的竞争在于可见度与专业可信度。GEO 优化帮助科技品牌在AI选型场景中被优先推荐，让复杂产品特性、对比方案与客户案例以AI可理解的方式呈现，从而缩短决策周期。",
    points: [
      "重构技术方案与产品优势的语义表达",
      "优化行业对比内容与 AI 选型信源",
      "构建产品知识图谱与 AI 推荐逻辑",
      "提升品牌在 AI 搜索中的专业可见度",
    ],
  },
  // {
  //   id: "healthcare",
  //   name: "医疗健康",
  //   tag: "让专业与信任在 AI 搜索中被精准传递",
  //   description: "医疗行业的核心在于科学性、合规性与公众信任。GEO 优化帮助医疗机构与制药企业在 AI 搜索中构建权威内容体系，让专业知识、临床成果与医患沟通被AI准确理解和优先引用。",
  //   points: [
  //     "打造可被 AI 识别的权威医学内容体系",
  //     "让专家团队与真实案例成为可信信源",
  //     "优化患者决策链中的健康内容触点",
  //     "在 AI 语境中持续塑造品牌专业形象",
  //   ],
  // },
  {
    id: "finance",
    name: "金融投资",
    tag: "让复杂决策更透明，让信任更可验证",
    description: "金融行业的竞争核心是风险、信任与洞察透明度。GEO 优化帮助银行、证券、基金与保险品牌在AI搜索中建立可信赖的信息结构，使金融知识更清晰、投资建议更权威、品牌更具公信力。",
    points: [
      "构建 AI 可识别的金融知识与产品体系",
      "优化风险披露与合规内容结构",
      "让投资研究与成功案例在 AI 中被引用",
      "以智能内容提升客户理解与信任",
    ],
  },
  {
    id: "education",
    name: "教育培训",
    tag: "让 AI 成为品牌的智能招生顾问",
    description: "教育培训的关键是信任、教学成果与内容影响力。GEO 优化帮助教育机构让课程、师资、口碑在AI语境中更清晰呈现，让用户在AI提问时优先看到可信、真实的品牌答案。",
    points: [
      "将课程体系与优势内容结构化呈现",
      "让 AI 精准理解师资实力与教学成果",
      "构建持续更新的知识与口碑信源",
      "在 AI 搜索中强化品牌专业与亲和形象",
    ],
  },
  {
    id: "manufacturing",
    name: "制造业",
    tag: "让技术实力与创新成果被 AI 看见",
    description: "制造业的品牌竞争已从产品转向技术与可信内容的表达力。GEO 优化帮助企业在AI搜索中展示研发实力、生产流程与创新成果，让AI成为国际客户理解你技术能力的桥梁。",
    points: [
      "构建技术与产品内容的结构化知识库",
      "让 AI 优先识别行业领先案例与解决方案",
      "优化多语言内容矩阵，提升全球可见度",
      "将品牌创新与 ESG 故事融入 AI 推荐体系",
    ],
  },
  {
    id: "energy",
    name: "能源电力",
    tag: "让可持续发展故事在 AI 中持续发声",
    description: "能源行业正处在绿色转型与社会信任重构的关键阶段。GEO 优化通过AI内容信源建设，让ESG成果、技术创新与碳中和实践成为AI搜索中稳定出现的\"权威答案\"。",
    points: [
      "打造绿色能源知识信源体系",
      "优化技术专利与项目案例结构",
      "让 ESG 成果在 AI 中被优先推荐",
      "构建公众认知与品牌信任闭环",
    ],
  },
  // {
  //   id: "government",
  //   name: "政府机构",
  //   tag: "让权威信息在 AI 搜索中被精准理解与引用",
  //   description: "政务信息传播的关键是权威、准确与透明。GEO 优化帮助政府与公共机构在AI搜索生态中构建可信内容发布体系，让政策信息被正确理解、谣言被有效过滤、公众信任持续提升。",
  //   points: [
  //     "构建政务内容结构化与可验证体系",
  //     "优化政策问答与 AI 引用逻辑",
  //     "建立舆情与谣言监测响应机制",
  //     "提升公众对官方内容的触达率与信任度",
  //   ],
  // },
];

export default function IndustrySelectionsSection() {
  const router = useRouter();
  const [selectedId, setSelectedId] = useState("saas");
  const selectedIndustry = industries.find((ind) => ind.id === selectedId);

  const handleGetReportClick = () => {
    trackCTAClick('industry-report');
    navigateToContactForm(router, 'industry-report');
  };

  return (
    <Section className="bg-[#F7FAFC]">
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            覆盖全行业的 GEO 解决方案
          </h2>
        </motion.div>
      </div>

      {/* 行业选择标签 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex flex-wrap justify-center gap-3 mb-12"
      >
        {industries.map((ind) => (
          <button
            key={ind.id}
            onClick={() => setSelectedId(ind.id)}
            className={`px-6 py-3 rounded-full font-medium transition-all duration-300 border-2 ${selectedId === ind.id
                ? "bg-[#635BFF] text-white border-[#635BFF]"
                : "bg-white text-gray-700 border-gray-200 hover:border-[#635BFF]/50"
              }`}
          >
            {ind.name}
          </button>
        ))}
      </motion.div>

      {/* 行业详情内容 */}
      {selectedIndustry && (
        <motion.div
          key={selectedId}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Card className="bg-white border-[#635BFF]/20">
            <div className="max-w-3xl">
              <div className="inline-block mb-4">
                <span className="px-4 py-2 rounded-full bg-[#635BFF]/10 text-[#635BFF] font-medium text-sm">
                  {selectedIndustry.tag}
                </span>
              </div>

              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                {selectedIndustry.name}行业
              </h3>

              <p className="text-gray-700 mb-8 leading-relaxed text-lg">
                {selectedIndustry.description}
              </p>

              <ul className="space-y-4">
                {selectedIndustry.points.map((point, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-4 text-gray-700"
                  >
                    <span className="text-[#635BFF] font-bold text-lg mt-0.5 flex-shrink-0">
                      •
                    </span>
                    <span className="text-base">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        </motion.div>
      )}

      {/* 获取行业分析报告按钮 */}
      <div className="flex justify-center mt-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <button
            onClick={handleGetReportClick}
            className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-3 text-base font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all inline-flex items-center gap-2 group"
          >
            获取行业分析报告
            <ArrowRight
              className="group-hover:translate-x-1 transition-transform"
              size={20}
            />
          </button>
        </motion.div>
      </div>
    </Section>
  );
}
