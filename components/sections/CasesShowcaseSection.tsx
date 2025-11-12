"use client";

import { motion } from "framer-motion";
import { Rocket, TrendingUp, Users, Award, Sparkles, Package, Target, Zap } from "lucide-react";
import Section from "../ui/Section";
import Container from "../ui/Container";
import { clients } from "@/lib/clients";

// 案例数据 - 真实客户（方案A - 国际化组合）
const cases = [
  {
    id: 1,
    client: "可口可乐",
    clientId: "client-1",
    title: "全球饮料巨头数字化营销升级",
    description: "帮助全球第一饮料品牌实现中国市场数字化营销转型，品牌互动率提升245%",
    bgGradient: "from-green-100 to-emerald-50",
    icon: Package,
  },
  {
    id: 2,
    client: "瑞辉（Reckitt）",
    clientId: "client-2",
    title: "全球消费品巨头品牌数字化转型实践",
    description: "助力全球消费品巨头优化品牌官网体验，用户停留时长增长180%",
    bgGradient: "from-purple-100 to-blue-50",
    icon: Sparkles,
  },
  {
    id: 3,
    client: "玛氏（Mars）",
    clientId: "client-3",
    title: "全球食品企业中国市场数字营销策略",
    description: "为全球食品巨头打造中国市场数字营销解决方案，线索转化率提升320%",
    bgGradient: "from-yellow-50 to-lime-50",
    icon: TrendingUp,
  },
  {
    id: 4,
    client: "方太（Fotile）",
    clientId: "client-4",
    title: "高端厨电品牌官网重塑与用户体验升级",
    description: "帮助中国高端厨电领导者重塑品牌官网，用户咨询量增长156%",
    bgGradient: "from-green-100 to-emerald-50",
    icon: Award,
  },
  {
    id: 5,
    client: "平安医保科技",
    clientId: "client-10",
    title: "医疗科技平台数字化获客增长",
    description: "助力平安集团旗下医疗科技平台实现数字化获客突破，注册用户增长280%",
    bgGradient: "from-purple-100 to-blue-50",
    icon: Users,
  },
  {
    id: 6,
    client: "思迈特（Smartbi）",
    clientId: "client-13",
    title: "B2B SaaS企业官网优化与线索转化提升",
    description: "帮助企业数字化BI软件提升官网线索质量，高质量线索占比提升至65%",
    bgGradient: "from-gray-50 to-green-50",
    icon: Rocket,
  },
];

// 数据指标
const stats = [
  { value: "PV182%", label: "网站流量提升", icon: TrendingUp },
  { value: "78%", label: "转化率增长", icon: Target },
  { value: "198%", label: "SEM线索量提升", icon: Zap },
  { value: "485%", label: "ROI投资回报率", icon: Award },
  { value: "PV271%", label: "页面浏览量增长", icon: Users },
  { value: "185%", label: "线索有效率提升", icon: Rocket },
];

export default function CasesShowcaseSection() {
  return (
    <Section className="bg-transparent">
      <Container size="full" className="max-w-[2400px]">
        {/* 标题区域 */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 flex items-center justify-center gap-3">
              我们交付投资回报率 🚀
            </h2>
          </motion.div>
        </div>

        {/* 案例卡片网格 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {cases.map((caseItem, index) => {
            // 查找对应的客户数据获取背景图
            const clientData = clients.find(c => c.id === caseItem.clientId);
            const backgroundImage = clientData?.backgroundImage;
            
            return (
              <motion.div
                key={caseItem.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="h-[520px] bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 flex flex-col">
                  {/* 背景图区域 - 使用真实品牌图片 */}
                  <div className="h-64 flex-shrink-0 relative overflow-hidden">
                    {/* 背景图片 */}
                    {backgroundImage ? (
                      <div 
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url(${backgroundImage})` }}
                      />
                    ) : (
                      // 降级方案：使用渐变背景 + 图标
                      <>
                        <div className={`absolute inset-0 bg-gradient-to-br ${caseItem.bgGradient}`} />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-28 h-28 bg-white/90 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-xl">
                            <caseItem.icon className="text-blue-600" size={68} strokeWidth={1.5} />
                          </div>
                        </div>
                      </>
                    )}
                  </div>

                  {/* 内容区域 - 内边距增加到p-8 */}
                  <div className="p-8 flex-shrink-0">
                    <div className="text-xl font-semibold text-gray-700 mb-3">{caseItem.client}</div>
                    <h3 className="text-3xl font-bold text-gray-900 mb-4">{caseItem.title}</h3>
                    <p className="text-lg text-gray-600 line-clamp-3 leading-relaxed">{caseItem.description}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* 数据统计区域 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-3xl p-8 md:p-12"
        >
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex p-3 bg-white rounded-xl mb-3 shadow-sm">
                  <stat.icon className="text-green-600" size={32} />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </Container>
    </Section>
  );
}

