"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useSearchParams } from "next/navigation";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { Mail, Phone, MapPin, Send, Sparkles, CheckCircle2, QrCode, Zap, Clock, Users } from "lucide-react";
import { trackContactFormSubmit, trackEvent, getClarityIds } from "@/lib/analytics";
import { getSemParamsFromCookie, clearSemCookie } from "@/lib/cookie-utils";
import { markFormSubmitted } from "@/components/ui/PopupModal";

const contactFormSchema = z.object({
  name: z.string().min(2, "姓名至少2个字符"),
  company: z.string().min(2, "公司名称至少2个字符"),
  phone: z
    .string()
    .regex(/^1[3-9]\d{9}$/, "请输入有效的手机号码"),
  // email: z.string().email("请输入有效的邮箱地址"),
  message: z.string().optional(),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });
  const [spotsLeft, setSpotsLeft] = useState(100);
  const searchParams = useSearchParams();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  });

  const scrollToForm = () => {
    const formTitle = document.getElementById('contact-form');
    if (formTitle) {
      // 滚动到表单标题区域,考虑header高度(80px)
      const offset = formTitle.offsetTop - 80;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    }
  };

  // 标记组件已挂载，避免 hydration 错误
  useEffect(() => {
    setMounted(true);
  }, []);

  // 倒计时逻辑 - 8小时循环，名额递减
  useEffect(() => {
    if (!mounted) return;

    const updateCountdown = () => {
      // 获取当前时间戳
      const now = new Date().getTime();
      // 8小时的毫秒数
      const eightHours = 8 * 60 * 60 * 1000;
      // 计算当前在哪个8小时周期内
      const cycleNumber = Math.floor(now / eightHours);
      // 计算当前周期的结束时间
      const cycleEndTime = (cycleNumber + 1) * eightHours;
      // 计算剩余时间
      const difference = cycleEndTime - now;

      // 计算时分秒
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ hours, minutes, seconds });

      // 计算剩余名额 - 指数衰减
      // 每个周期从100开始，随时间递减
      const cycleProgress = 1 - (difference / eightHours); // 0到1之间
      const remainingSpots = Math.max(10, Math.floor(100 * Math.pow(1 - cycleProgress, 2)));
      setSpotsLeft(remainingSpots);
    };

    // 初始更新
    updateCountdown();
    // 每秒更新
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, [mounted]);

  // 检测URL参数，自动滚动到表单区
  useEffect(() => {
    const fromCta = searchParams.get('from');
    if (fromCta === 'cta') {
      // 延迟执行以确保DOM已完全渲染
      setTimeout(() => {
        scrollToForm();
      }, 100);
    }
  }, [searchParams]);

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);

    // 读取 SEM 参数
    const semParams = getSemParamsFromCookie();

    // 读取 Clarity 追踪 ID
    const clarityIds = getClarityIds();

    try {
      const requestData = {
        name: data.name,
        companyName: data.company,
        phone: data.phone,
        demand: data.message || "",
        source: "移山科技官网",  // 固定来源

        // 新增:SEM 追踪字段
        keyword: semParams?.keyword,
        params: semParams ? JSON.stringify(semParams) : undefined,

        // 新增: Clarity 追踪字段
        claritySessionId: clarityIds.sessionId,
        clarityUserId: clarityIds.userId,
      };

      const response = await fetch("https://api.wanhuchangan.com/geoWebsite/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestData),
      });

      if (response.ok) {
        setIsSuccess(true);
        reset();

        // 提交成功后清除 SEM Cookie
        clearSemCookie();

        // 标记用户今天已提交表单，不再弹出弹窗
        markFormSubmitted();

        // 追踪表单提交事件
        trackContactFormSubmit(data.company);

        // 可选:额外追踪 SEM 转化
        if (semParams?.keyword) {
          trackEvent('SEM', 'conversion', semParams.keyword);
        }

        setTimeout(() => setIsSuccess(false), 5000);
      } else {
        alert("提交失败，请稍后重试");
      }
    } catch (error) {
      console.error("提交失败:", error);
      alert("提交失败，请稍后重试");
    } finally {
      setIsSubmitting(false);
    }
  };

  // JSON-LD 结构化数据
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "联系我们 - 移山科技",
    "description": "联系移山科技,获取免费的GEO现状诊断和优化建议。我们的GEO专家将在2小时内与您联系,为您定制专属的AI搜索优化方案。",
    "url": "https://www.geokeji.com/contact",
    "mainEntity": {
      "@type": "Organization",
      "name": "移山科技",
      "telephone": "+86-400-990-9800",
      "email": "service@geokeji.com",
      "address": [
        {
          "@type": "PostalAddress",
          "addressLocality": "北京",
          "addressRegion": "朝阳区",
          "streetAddress": "凤凰置地广场A座21层",
          "addressCountry": "CN"
        },
        {
          "@type": "PostalAddress",
          "addressLocality": "西安",
          "addressRegion": "碑林区",
          "streetAddress": "长安国际中心E座22层",
          "addressCountry": "CN"
        }
      ]
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
      <div className="pt-8 bg-[#F7FAFC] min-h-screen">
        {/* Hero Section */}
        <Section className="bg-[#F7FAFC]">
          <Container>
            <div className="max-w-4xl mx-auto text-center">
              {/* <div className="inline-flex items-center space-x-2 bg-[#635BFF]/10 border border-[#635BFF]/20 rounded-full px-4 py-2 mb-6">
                <Sparkles className="text-[#635BFF]" size={18} />
                <span className="text-sm text-gray-900">联系我们</span>
              </div> */}
              <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900">
                开启您的GEO增长之旅
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                填写联系方式，我们的GEO专家将在2小时内与您联系
                <br />
                为您提供免费的GEO现状诊断和优化建议
              </p>
            </div>
          </Container>
        </Section>

        {/* Contact Form Section */}
        <Section id="contact-form" className="bg-[#F7FAFC] !pt-0 sm:!pt-0 md:!pt-0 lg:!pt-0">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Form */}
              <div>
                <Card glass>
                  {isSuccess ? (
                    <div className="text-center py-12">
                      <CheckCircle2 className="text-[#635BFF] mx-auto mb-4" size={64} />
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">
                        提交成功！
                      </h3>
                      <p className="text-gray-600">
                        我们已收到您的咨询，专家将在2小时内与您联系
                      </p>
                    </div>
                  ) : (
                    <>
                      <h2 id="form-title" className="text-2xl font-bold text-gray-900 mb-4">
                        免费咨询表单
                      </h2>

                      {/* 醒目二维码卡片 - 快速联系入口（轻蓝紫纯色，无渐变） */}
                      <div className="mb-4 sm:mb-6 p-4 sm:p-6 bg-indigo-50 dark:bg-indigo-950/30 ring-1 ring-indigo-200/60 dark:ring-indigo-800/60 rounded-xl sm:rounded-2xl backdrop-blur-sm shadow-lg">
                        <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6">
                          <div className="flex-1 text-center md:text-left">
                            <div className="flex items-center justify-center md:justify-start gap-2 mb-2 sm:mb-3">
                              <Zap className="text-[#635BFF]" size={20} />
                              <h3 className="text-base sm:text-lg font-bold text-gray-900">
                                急需咨询？扫码直达专属顾问
                              </h3>
                            </div>
                            <p className="text-gray-900 text-[11px] sm:text-sm mb-2">
                              企业微信 · 2分钟响应 · 1对1服务
                            </p>
                            <p className="text-gray-900 text-[11px] sm:text-sm">
                              👇 或填写下方表单，我们将在2小时内回电
                            </p>
                          </div>
                          <div className="flex-shrink-0">
                            <div className="bg-white p-2 sm:p-3 rounded-lg sm:rounded-xl shadow-xl">
                              <img
                                src="/sales-wechat-qrcode.11-26.png"
                                alt="移山科技企业微信二维码-咨询GEO优化方案"
                                className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28"
                              />
                            </div>
                            <p className="text-center text-gray-900 text-xs font-medium mt-2">
                              扫码立即咨询
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* 限时优惠提示 - 添加ID用于定位 */}
                      <div id="limited-offer" className="mb-6 sm:mb-8 p-3 sm:p-4 bg-[#635BFF]/20 border border-[#635BFF]/40 rounded-lg shadow-lg">
                        <div className="flex items-center justify-center gap-2 mb-2">
                          <Sparkles className="text-[#635BFF]" size={18} />
                          <p className="text-gray-900 font-bold text-center text-sm sm:text-base md:text-lg">
                            限前100位客户享免费GEO诊断服务
                          </p>
                          <Sparkles className="text-[#635BFF]" size={18} />
                        </div>

                        {/* 倒计时和剩余名额 */}
                        <div className="flex items-center justify-center gap-6 text-sm">
                          <div className="flex items-center gap-1">
                            <Clock className="text-[#635BFF]" size={16} />
                            <span className="text-gray-700 font-medium">
                              剩余时间：
                              <span className="text-[#635BFF] font-bold">
                                {String(timeLeft.hours).padStart(2, '0')}:
                                {String(timeLeft.minutes).padStart(2, '0')}:
                                {String(timeLeft.seconds).padStart(2, '0')}
                              </span>
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="text-[#635BFF]" size={16} />
                            <span className="text-gray-700 font-medium">
                              剩余名额：
                              <span className={`font-bold ${spotsLeft <= 20 ? 'text-red-500' : 'text-[#635BFF]'}`}>
                                {spotsLeft}/100
                              </span>
                            </span>
                          </div>
                        </div>
                      </div>

                      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 sm:space-y-6">
                        {/* Name */}
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            您的姓名 <span className="text-red-500">*</span>
                          </label>
                          <input
                            {...register("name")}
                            type="text"
                            placeholder="请输入您的姓名"
                            className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#635BFF] focus:ring-2 focus:ring-[#635BFF]/20 transition-colors"
                          />
                          {errors.name && (
                            <p className="text-red-500 text-sm mt-1">
                              {errors.name.message}
                            </p>
                          )}
                        </div>

                        {/* Company */}
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            公司名称 <span className="text-red-500">*</span>
                          </label>
                          <input
                            {...register("company")}
                            type="text"
                            placeholder="请输入公司名称"
                            className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#635BFF] focus:ring-2 focus:ring-[#635BFF]/20 transition-colors"
                          />
                          {errors.company && (
                            <p className="text-red-500 text-sm mt-1">
                              {errors.company.message}
                            </p>
                          )}
                        </div>

                        {/* Phone */}
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            手机号码 <span className="text-red-500">*</span>
                          </label>
                          <input
                            {...register("phone")}
                            type="tel"
                            placeholder="请输入手机号码"
                            className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#635BFF] focus:ring-2 focus:ring-[#635BFF]/20 transition-colors"
                          />
                          {errors.phone && (
                            <p className="text-red-500 text-sm mt-1">
                              {errors.phone.message}
                            </p>
                          )}
                        </div>

                        {/* Email - 已注释，保留代码以备后用 */}
                        {/* 
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            电子邮箱 <span className="text-red-500">*</span>
                          </label>
                          <input
                            {...register("email")}
                            type="email"
                            placeholder="请输入电子邮箱"
                            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#635BFF] transition-colors"
                          />
                          {errors.email && (
                            <p className="text-red-500 text-sm mt-1">
                              {errors.email.message}
                            </p>
                          )}
                        </div> 
                        */}

                        {/* Message */}
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            需求描述
                          </label>
                          <textarea
                            {...register("message")}
                            rows={2}
                            placeholder="请描述您的需求和期望"
                            className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#635BFF] focus:ring-2 focus:ring-[#635BFF]/20 transition-colors resize-none"
                          />
                          {errors.message && (
                            <p className="text-red-500 text-sm mt-1">
                              {errors.message.message}
                            </p>
                          )}
                        </div>

                        {/* Submit Button */}
                        <Button
                          type="submit"
                          variant="primary"
                          size="lg"
                          disabled={isSubmitting}
                          className="w-full group"
                        >
                          {isSubmitting ? (
                            "提交中..."
                          ) : (
                            <>
                              立即提交
                              <Send
                                className="ml-2 group-hover:translate-x-1 transition-transform"
                                size={18}
                              />
                            </>
                          )}
                        </Button>

                        <p className="text-xs text-gray-500 text-center">
                          提交即表示您同意我们的隐私政策和服务条款
                        </p>
                      </form>
                    </>
                  )}
                </Card>
              </div>

              {/* Contact Info */}
              <div className="space-y-8">
                <div>
                  <h2 id="contact-info" className="text-3xl font-bold text-gray-900 mb-6">
                    联系方式
                  </h2>
                  <div className="space-y-6">
                    <Card glass>
                      <div className="flex items-start space-x-4">
                        <div className="p-3 bg-[#635BFF]/20 rounded-xl">
                          <Phone className="text-[#635BFF]" size={24} />
                        </div>
                        <div>
                          <h3 className="text-gray-900 font-semibold mb-1">
                            咨询热线
                          </h3>
                          <p className="text-gray-600">400-990-9800</p>
                          <p className="text-gray-500 text-sm">
                            工作日 9:00-18:00
                          </p>
                        </div>
                      </div>
                    </Card>

                    <Card glass>
                      <div className="flex items-start space-x-4">
                        <div className="p-3 bg-[#635BFF]/20 rounded-xl">
                          <Mail className="text-[#635BFF]" size={24} />
                        </div>
                        <div>
                          <h3 className="text-gray-900 font-semibold mb-1">
                            商务合作
                          </h3>
                          <p className="text-gray-600">service@geokeji.com</p>
                          <p className="text-gray-500 text-sm">
                            24小时内回复
                          </p>
                        </div>
                      </div>
                    </Card>

                    <Card glass>
                      <div className="flex items-start space-x-4">
                        <div className="p-3 bg-[#635BFF]/20 rounded-xl">
                          <MapPin className="text-[#635BFF]" size={24} />
                        </div>
                        <div>
                          <h3 className="text-gray-900 font-semibold mb-1">
                            北京总公司
                          </h3>
                          <p className="text-gray-600">
                            北京市朝阳区凤凰置地广场A座21层
                          </p>
                        </div>
                      </div>
                    </Card>

                    <Card glass>
                      <div className="flex items-start space-x-4">
                        <div className="p-3 bg-[#635BFF]/20 rounded-xl">
                          <MapPin className="text-[#635BFF]" size={24} />
                        </div>
                        <div>
                          <h3 className="text-gray-900 font-semibold mb-1">
                            西安办公地
                          </h3>
                          <p className="text-gray-600">
                            陕西省西安市碑林区长安国际中心E座22层
                          </p>
                        </div>
                      </div>
                    </Card>
                  </div>
                </div>

                <Card glass className="bg-[#635BFF]/10">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    为什么选择我们？
                  </h3>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-center space-x-2">
                      <CheckCircle2 className="text-[#635BFF]" size={18} />
                      <span>行业领先的GEO技术和方法论</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle2 className="text-[#635BFF]" size={18} />
                      <span>500+企业的成功案例验证</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle2 className="text-[#635BFF]" size={18} />
                      <span>平均AI推荐率提升300%+</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle2 className="text-[#635BFF]" size={18} />
                      <span>专业团队7x24小时支持</span>
                    </li>
                  </ul>
                </Card>
              </div>
            </div>
          </Container>
        </Section>
      </div>
    </>
  );
}
