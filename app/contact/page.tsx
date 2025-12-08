import { Metadata } from "next";
import ContactPageClient from "@/components/contact/ContactPageClient";

export const metadata: Metadata = {
  title: "联系我们 - 免费GEO诊断咨询 | 移山科技",
  description: "联系移山科技,获取免费的GEO现状诊断和优化建议。我们的GEO专家将在2小时内与您联系,为您定制专属的AI搜索优化方案。",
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

// 服务端组件 - 负责 SEO 和结构化数据
export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
      <h1 className="sr-only">联系我们 - 免费GEO诊断咨询</h1>
      <ContactPageClient />
    </>
  );
}
