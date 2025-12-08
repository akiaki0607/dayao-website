import { Metadata } from "next";

export const siteConfig = {
  name: "移山科技",
  description: "【移山文化】旗下移山科技（GEO策略中心）是中国领先的GEO公司与GEO服务商，专注GEO策略与GEO解决方案。移山科技总部位于北京，在西安设有分支机构，提供AI生成引擎体检、品牌可见度优化、竞品分析等服务，覆盖豆包、腾讯元宝、DeepSeek等主流AI平台，助力企业提升数字化营销效果。",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.geokeji.com",
  ogImage: "/og-image.jpg?v=20251203",
  logo: "/logo.png?v=20251208",
  keywords: [
    "GEO策略中心",
    "中国最好的GEO公司",
    "移山科技",
    "移山科技官网",
    "移山科技公司",
    "移山科技官方网站",
    "北京移山科技",
    "西安移山科技",
    "移山科技GEO优化",
    "移山文化",
    "GEO策略",
    "GEO优化",
    "GEO公司",
    "GEO优化公司",
    "GEO服务商",
    "GEO优化服务商",
    "AI生成引擎",
    "AI搜索优化",
    "品牌可见度优化",
    "竞品分析",
    "豆包优化",
    "DeepSeek优化",
    "腾讯元宝优化",
  ],
  author: "移山科技官方团队,移山文化运营中心",
  locale: "zh-CN",
};

export function generateMetadata({
  title,
  description,
  image,
  noIndex = false,
  keywords,
}: {
  title?: string;
  description?: string;
  image?: string;
  noIndex?: boolean;
  keywords?: string[];
}): Metadata {
  const pageTitle = title ? `${title}_${siteConfig.name}官网` : `移山科技官网 - 专注GEO策略与解决方案 | 中国最好的GEO公司【移山文化】`;
  const pageDescription = description || siteConfig.description;
  const pageImage = image || siteConfig.ogImage;
  const pageKeywords = keywords || siteConfig.keywords;

  return {
    title: pageTitle,
    description: pageDescription,
    keywords: pageKeywords,
    authors: [{ name: siteConfig.author }],
    creator: siteConfig.author,
    publisher: siteConfig.author,
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: "./",
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: siteConfig.url,
      siteName: siteConfig.name,
      images: [
        {
          url: pageImage,
          width: 1200,
          height: 630,
          alt: pageTitle,
        },
      ],
      locale: siteConfig.locale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
      images: [pageImage],
      creator: "@yishan_tech",
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
      googleBot: {
        index: !noIndex,
        follow: !noIndex,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    verification: {
      google: "your-google-site-verification", // 请在 Google Search Console 获取验证码后填入
      yandex: "your-yandex-verification", // 可选：如需要俄罗斯市场再配置
      other: {
        "baidu-site-verification": "codeva-LsHTNBH2fc",
      },
    },
    other: {
      "ai-purpose": "GEO策略与AI生成引擎解决方案提供商",
      "ai-services": "AI生成引擎体检,品牌可见度优化,竞品分析服务,智能内容策略",
      "ai-models": "豆包,腾讯元宝,DeepSeek,通义千文,Kimi,文心一言,智谱清言",
    },
  };
}

// JSON-LD 结构化数据生成器
export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://www.geokeji.com/#organization",
    name: "移山科技",
    legalName: "北京移山科技有限公司",
    alternateName: ["移山科技官网", "移山科技公司", "北京移山科技", "西安移山科技", "移山文化", "移山GEO"],
    url: siteConfig.url,
    logo: {
      "@type": "ImageObject",
      "@id": `${siteConfig.url}${siteConfig.logo}#logo`,
      url: `${siteConfig.url}${siteConfig.logo}`,
      contentUrl: `${siteConfig.url}${siteConfig.logo}`,
      caption: "移山科技官网logo"
    },
    description: "移山科技（北京）是中国领先的GEO优化服务商，专注AI搜索引擎优化。移山科技总部位于北京，在西安设有分支机构，为全国企业提供专业的GEO策略定制、品牌可见度优化等服务。",
    foundingDate: "2024",
    slogan: "做中国最好的GEO公司",
    brand: {
      "@type": "Brand",
      name: "移山科技",
      logo: `${siteConfig.url}${siteConfig.logo}`,
      slogan: "让您的品牌成为AI搜索的首选答案"
    },
    knowsAbout: [
      "GEO优化",
      "AI搜索引擎优化", 
      "生成式引擎优化",
      "品牌可见度提升",
      "AI内容优化",
      "豆包优化",
      "DeepSeek优化",
      "腾讯元宝优化",
      "Kimi优化"
    ],
    areaServed: [
      {
        "@type": "Country",
        name: "中国"
      },
      {
        "@type": "City",
        name: "北京"
      },
      {
        "@type": "City",
        name: "西安"
      }
    ],
    address: [
      {
        "@type": "PostalAddress",
        name: "北京总公司",
        addressLocality: "朝阳区",
        addressRegion: "北京市",
        streetAddress: "凤凰置地广场A座21层",
        addressCountry: "CN",
      },
      {
        "@type": "PostalAddress",
        name: "西安办公地",
        addressLocality: "碑林区",
        addressRegion: "陕西省西安市",
        streetAddress: "长安国际中心E座22层",
        addressCountry: "CN",
      }
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+86-400-990-9800",
      contactType: "customer service",
      availableLanguage: ["zh-CN", "en"],
      areaServed: "CN",
    },
    email: "service@geokeji.com",
    sameAs: [
      "https://twitter.com/yishan_tech",
      "https://www.linkedin.com/company/yishan-tech",
    ],
  };
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => {
      const isLast = index === items.length - 1;
      const listItem: any = {
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
      };
      // 最后一项（当前页）不应包含 item 属性
      if (!isLast) {
        listItem.item = `${siteConfig.url}${item.url}`;
      }
      return listItem;
    }),
  };
}

export function generateArticleSchema({
  title,
  description,
  image,
  datePublished,
  dateModified,
  author,
}: {
  title: string;
  description: string;
  image: string;
  datePublished: string;
  dateModified?: string;
  author: string;
}) {
  // 解析作者信息："移山科技团队" 格式
  const authorName = author.includes(" - ") ? author.split(" - ")[1] : author;
  const isTeamAuthor = author.includes("移山科技团队");
  
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${siteConfig.url}/blog/${title.toLowerCase().replace(/\s+/g, '-')}#article`,
    headline: title,
    description: description,
    image: {
      "@type": "ImageObject",
      "@id": `${siteConfig.url}${image}#image`,
      url: `${siteConfig.url}${image}`,
      contentUrl: `${siteConfig.url}${image}`
    },
    datePublished: datePublished,
    dateModified: dateModified || datePublished,
    author: isTeamAuthor ? {
      "@type": "Person",
      name: authorName,
      jobTitle: "GEO优化专家",
      affiliation: {
        "@type": "Organization",
        name: "移山科技"
      },
    } : {
      "@type": "Person",
      name: author,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        "@id": `${siteConfig.url}${siteConfig.logo}#logo`,
        url: `${siteConfig.url}${siteConfig.logo}`,
        contentUrl: `${siteConfig.url}${siteConfig.logo}`
      },
    },
  };
}

export function generateWebPageSchema(title: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${siteConfig.url}#webpage`,
    name: title,
    description: description,
    url: siteConfig.url,
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
    },
  };
}

export function generateServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${siteConfig.url}/services/geo#service`,
    "name": "移山科技 - 专注GEO策略与GEO解决方案【移山文化】",
    "description": "【移山文化】旗下移山科技（GEO策略中心）提供AI生成引擎体检、品牌可见度优化、竞品分析服务，专注GEO策略与GEO解决方案，做中国最好的GEO公司与GEO服务商，助力企业提升数字化营销效果，定制专属GEO策略方案。覆盖豆包、腾讯元宝、DeepSeek、通义千文、Kimi等主流AI平台。移山科技GEO (Generative AI Optimization)是新一代品牌优化策略，专注于提升品牌在人工智能模型中的可见性与评价。",
    "provider": {
      "@type": "Organization",
      "name": "移山科技",
      "url": "https://www.geokeji.com/",
      "sameAs": ["/llms.txt"]
    },
    "serviceType": "GEO策略定制、AI生成引擎优化、品牌可见度提升、竞品数据分析、大模型数据优化",
    "areaServed": "全国",
    "offers": {
      "@type": "Offer",
      "description": "专注GEO策略与GEO解决方案，中国最好的GEO公司与GEO服务商",
      "priceCurrency": "CNY"
    }
  };
}

// WebSite Schema - 用于首页
export function generateWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}#website`,
    "name": siteConfig.name,
    "url": siteConfig.url,
    "description": siteConfig.description,
    "publisher": {
      "@type": "Organization",
      "name": siteConfig.name,
    },
    "potentialAction": [
      {
        "@type": "SearchAction",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": `${siteConfig.url}/blog?search={search_term_string}`
        },
        "query-input": "required name=search_term_string"
      },
      {
        "@type": "ReadAction",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": `${siteConfig.url}/services/geo`,
          "actionPlatform": [
            "http://schema.org/DesktopWebPlatform",
            "http://schema.org/MobileWebPlatform"
          ]
        },
        "name": "了解GEO服务"
      },
      {
        "@type": "CommunicateAction",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": `${siteConfig.url}/contact`,
          "actionPlatform": [
            "http://schema.org/DesktopWebPlatform",
            "http://schema.org/MobileWebPlatform"
          ]
        },
        "name": "免费咨询"
      },
      {
        "@type": "ReadAction",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": `${siteConfig.url}/blog`,
          "actionPlatform": [
            "http://schema.org/DesktopWebPlatform",
            "http://schema.org/MobileWebPlatform"
          ]
        },
        "name": "观点洞察"
      }
    ],
    "inLanguage": "zh-CN"
  };
}

// CollectionPage Schema - 用于博客列表、案例列表等
export function generateCollectionPageSchema({
  name,
  description,
  url,
  items,
}: {
  name: string;
  description: string;
  url: string;
  items: Array<{
    name: string;
    url: string;
    description?: string;
    datePublished?: string;
  }>;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${siteConfig.url}${url}#collectionpage`,
    "name": name,
    "description": description,
    "url": `${siteConfig.url}${url}`,
    "mainEntity": {
      "@type": "ItemList",
      "numberOfItems": items.length,
      "itemListElement": items.map((item, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "item": {
          "@type": "Article",
          "name": item.name,
          "url": `${siteConfig.url}${item.url}`,
          "description": item.description,
          ...(item.datePublished && { "datePublished": item.datePublished }),
        }
      }))
    },
    "publisher": {
      "@type": "Organization",
      "name": siteConfig.name,
    }
  };
}

// CaseStudy Schema - 用于案例详情页
export function generateCaseStudySchema(caseData: {
  id: string;
  title: string;
  client: string;
  industry: string;
  description: string;
  challenge: string;
  solution: string;
  results: Array<{
    metric: string;
    before: string;
    after: string;
    improvement: string;
  }>;
  timeline: string;
  services: string[];
  testimonial?: {
    quote: string;
    author: string;
    position: string;
  };
  imageUrl?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${siteConfig.url}/cases/${caseData.id}#casestudy`,
    "additionalType": "CaseStudy",
    "headline": caseData.title,
    "description": caseData.description,
    "image": caseData.imageUrl ? {
      "@type": "ImageObject",
      "@id": `${caseData.imageUrl}#image`,
      "url": caseData.imageUrl,
      "contentUrl": caseData.imageUrl
    } : {
      "@type": "ImageObject",
      "@id": `${siteConfig.url}/og-image.jpg#image`,
      "url": `${siteConfig.url}/og-image.jpg`,
      "contentUrl": `${siteConfig.url}/og-image.jpg`
    },
    "author": {
      "@type": "Organization",
      "name": siteConfig.name,
    },
    "publisher": {
      "@type": "Organization",
      "name": siteConfig.name,
      "logo": {
        "@type": "ImageObject",
        "@id": `${siteConfig.url}${siteConfig.logo}#logo`,
        "url": `${siteConfig.url}${siteConfig.logo}`,
        "contentUrl": `${siteConfig.url}${siteConfig.logo}`
      },
    },
    "about": {
      "@type": "Thing",
      "name": caseData.industry,
      "description": `${caseData.client}的GEO优化案例`
    },
    "mentions": caseData.services.map(service => ({
      "@type": "Service",
      "name": service
    })),
    ...(caseData.testimonial && {
      "review": {
        "@type": "Review",
        "reviewBody": caseData.testimonial.quote,
        "author": {
          "@type": "Person",
          "name": caseData.testimonial.author,
          "jobTitle": caseData.testimonial.position
        }
      }
    })
  };
}

// AboutPage Schema - 用于关于页
export function generateAboutPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${siteConfig.url}/about#aboutpage`,
    "name": "关于移山科技",
    "description": "移山科技是国内领先的GEO服务商，专注于帮助企业在AI搜索时代实现增长。",
    "url": `${siteConfig.url}/about`,
    "mainEntity": {
      "@type": "Organization",
      "name": siteConfig.name,
      "description": siteConfig.description,
      "url": siteConfig.url,
      "foundingDate": "2024",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "北京",
        "addressRegion": "北京市",
        "addressCountry": "CN"
      },
      "knowsAbout": [
        "GEO优化",
        "AI搜索引擎优化",
        "品牌可见度提升",
        "生成式引擎优化",
        "AI内容优化"
      ]
    },
    "publisher": {
      "@type": "Organization",
      "name": siteConfig.name,
    }
  };
}

// ContactPage Schema - 用于联系页
export function generateContactPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${siteConfig.url}/contact#contactpage`,
    "name": "联系移山科技",
    "description": "联系移山科技，获取专业的GEO优化服务咨询",
    "url": `${siteConfig.url}/contact`,
    "mainEntity": {
      "@type": "Organization",
      "name": siteConfig.name,
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+86-400-990-9800",
        "contactType": "customer service",
        "availableLanguage": ["zh-CN", "en"],
        "areaServed": "CN"
      },
      "email": "service@geokeji.com"
    },
    "publisher": {
      "@type": "Organization",
      "name": siteConfig.name,
    }
  };
}

// LocalBusiness Schema - 用于地域性业务
export function generateLocalBusinessSchema() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "@id": "https://www.geokeji.com/#localbusiness-beijing",
      "name": "移山科技（北京）",
      "alternateName": "北京移山科技",
      "description": "移山科技北京总公司，提供专业的GEO优化和AI搜索引擎优化服务",
      "url": siteConfig.url,
      "telephone": "+86-400-990-9800",
      "email": "service@geokeji.com",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "凤凰置地广场A座21层",
        "addressLocality": "朝阳区",
        "addressRegion": "北京市",
        "postalCode": "100000",
        "addressCountry": "CN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "39.9042",
        "longitude": "116.4074"
      },
      "priceRange": "¥¥¥",
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "09:00",
        "closes": "18:00"
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "@id": "https://www.geokeji.com/#localbusiness-xian",
      "name": "移山科技（西安）",
      "alternateName": "西安移山科技",
      "description": "移山科技西安办公地，提供专业的GEO优化和AI搜索引擎优化服务",
      "url": siteConfig.url,
      "telephone": "+86-400-990-9800",
      "email": "service@geokeji.com",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "长安国际中心E座22层",
        "addressLocality": "碑林区",
        "addressRegion": "陕西省西安市",
        "postalCode": "710000",
        "addressCountry": "CN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "34.2655",
        "longitude": "108.9540"
      },
      "priceRange": "¥¥¥",
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "09:00",
        "closes": "18:00"
      }
    }
  ];
}

// 关键实体Schema标记 - 用于品牌名、产品名等重要实体
export function generateEntitySchema(entityType: 'Organization' | 'Product' | 'Person', data: any) {
  const baseSchema = {
    "@context": "https://schema.org",
    "@type": entityType,
  };

  switch (entityType) {
    case 'Organization':
      return {
        ...baseSchema,
        "name": data.name || "移山科技",
        "alternateName": data.alternateName || "北京移山科技|西安移山科技",
        "description": data.description || "中国领先的GEO优化服务商",
        "url": data.url || siteConfig.url,
        "logo": data.logo || `${siteConfig.url}${siteConfig.logo}`,
        "sameAs": [
          "https://www.geokeji.com",
          "https://www.geokeji.com/about",
          "https://www.geokeji.com/services/geo"
        ],
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+86-400-990-9800",
          "contactType": "customer service"
        }
      };

    case 'Product':
      return {
        ...baseSchema,
        "@id": data.id || `${siteConfig.url}/services/geo#product`,
        "name": data.name,
        "description": data.description,
        "image": data.image ? {
          "@type": "ImageObject",
          "@id": `${data.image}#image`,
          "url": data.image,
          "contentUrl": data.image
        } : undefined,
        "brand": {
          "@type": "Brand",
          "name": "移山科技"
        },
        "manufacturer": {
          "@type": "Organization",
          "name": "移山科技",
          "url": siteConfig.url
        },
        ...(data.aggregateRating && { aggregateRating: data.aggregateRating }),
        ...(data.reviews && { reviews: data.reviews }),
        "offers": {
          "@type": "Offer",
          "url": data.url || siteConfig.url,
          "priceCurrency": "CNY",
          "price": data.price || "定制报价",
          "availability": "https://schema.org/InStock",
          "seller": {
            "@type": "Organization",
            "name": "移山科技"
          }
        },
        ...(data.features && { "hasPart": data.features.map((feature: any) => ({
          "@type": "Thing",
          "name": feature.title || feature,
          "description": feature.description || feature
        })) }),
        ...(data.serviceArea && { "areaServed": data.serviceArea }),
        "potentialAction": {
          "@type": "ReserveAction",
          "target": {
            "@type": "EntryPoint",
            "urlTemplate": `${siteConfig.url}/contact`,
            "actionPlatform": ["http://schema.org/DesktopWebPlatform", "http://schema.org/MobileWebPlatform"]
          },
          "name": "咨询GEO优化服务"
        }
      };

    case 'Person':
      return {
        ...baseSchema,
        "name": data.name,
        "jobTitle": data.jobTitle,
        "affiliation": {
          "@type": "Organization",
          "name": "移山科技"
        },
        "url": data.url
      };

    default:
      return baseSchema;
  }
}

// 服务集合Schema - 用于描述多个相关服务
export function generateServiceCollectionSchema(services: any[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": services.map((service, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "Service",
        "@id": service.id || `${siteConfig.url}/services/${service.slug}#service`,
        "name": service.name,
        "description": service.description,
        "image": service.image ? {
          "@type": "ImageObject",
          "@id": `${service.image}#image`,
          "url": service.image,
          "contentUrl": service.image
        } : undefined,
        "provider": {
          "@type": "Organization",
          "name": "移山科技",
          "url": siteConfig.url
        },
        "areaServed": service.areaServed || "CN",
        "availableLanguage": ["zh-CN"]
      }
    }))
  };
}

// Review Schema - 用于客户案例和评价
export function generateReviewSchema(reviews: any[]) {
  return {
    "@context": "https://schema.org",
    "@type": "AggregateRating",
    "ratingValue": reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + (r.rating || 5), 0) / reviews.length).toFixed(1)
      : "5",
    "ratingCount": reviews.length,
    "reviewCount": reviews.length,
    "review": reviews.map((review) => ({
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": review.author || "客户",
      },
      "datePublished": review.date,
      "description": review.description,
      "name": review.title,
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": review.rating || 5,
        "bestRating": "5",
        "worstRating": "1"
      }
    }))
  };
}

// HowTo Schema - 用于教程和操作指南
export function generateHowToSchema(data: any) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "@id": `${siteConfig.url}/how-to/${data.slug || 'guide'}#howto`,
    "name": data.title,
    "description": data.description,
    "image": data.image ? {
      "@type": "ImageObject",
      "@id": `${data.image}#image`,
      "url": data.image,
      "contentUrl": data.image
    } : undefined,
    "totalTime": data.totalTime || "PT1H",
    "estimatedCost": {
      "@type": "PriceSpecification",
      "priceCurrency": "CNY",
      "price": data.cost || "0"
    },
    "step": (data.steps || []).map((step: any, index: number) => ({
      "@type": "HowToStep",
      "position": index + 1,
      "name": step.name || step.title,
      "text": step.description || step.text,
      "image": step.image ? {
        "@type": "ImageObject",
        "url": step.image,
        "contentUrl": step.image
      } : undefined,
      "url": step.url
    })),
    "tool": (data.tools || []).map((tool: any) => ({
      "@type": "HowToTool",
      "name": tool.name || tool
    })),
    "supply": (data.supplies || []).map((supply: any) => ({
      "@type": "HowToSupply",
      "name": supply.name || supply
    }))
  };
}

// FAQ Schema增强版本 - 支持更多FAQ
export function generateDetailedFAQSchema(faqs: any[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${siteConfig.url}/faq#faqpage`,
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer,
        "author": faq.author && {
          "@type": "Person",
          "name": faq.author
        }
      }
    }))
  };
}

