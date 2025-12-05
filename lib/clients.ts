export interface Client {
  id: string;
  name: string;
  image: string; // 路径：/images/clients/xxx.png 或占位符
  backgroundImage?: string; // 案例卡片背景图路径
}

// 团队合作客户数据
export const clients: Client[] = [
  { 
    id: "client-1", 
    name: "可口可乐", 
    image: "/images/clients/logo-coca-cola.svg",
    backgroundImage: "/images/backgrounds/logo-coca-cola-bg.png"
  },
  { 
    id: "client-2", 
    name: "瑞辉", 
    image: "/images/clients/logo-reckitt.svg",
    backgroundImage: "/images/backgrounds/logo-reckitt-bg.png"
  },
  // {
  //   id: "client-3",
  //   name: "玛氏",
  //   image: "/images/clients/mars.jpg",
  //   backgroundImage: "/images/backgrounds/logo-mars-bg.png"
  // },
  // {
  //   id: "client-4",
  //   name: "方太",
  //   image: "/images/clients/logo-fotile.webp",
  //   backgroundImage: "/images/backgrounds/logo-fotile-bg.png"
  // },
  // { id: "client-5", name: "嘉士伯", image: "/images/clients/logo-carlsberg.png" },
  { id: "client-7", name: "泸州老窖", image: "/images/clients/logo-luzhou-laojiao.webp" },
  { id: "client-8", name: "美图", image: "/images/clients/logo-meitu.png" },
  { id: "client-9", name: "南京医药", image: "/images/clients/logo-nanjing-pharma.png" },
  { 
    id: "client-10", 
    name: "平安医保科技", 
    image: "/images/clients/logo-pingan-health.webp",
    backgroundImage: "/images/backgrounds/logo-pingan-health-bg.jpg"
  },
  { id: "client-11", name: "仁和药业", image: "/images/clients/logo-renhe.webp" },
  { id: "client-12", name: "水井坊", image: "/images/clients/logo-shuijingfang.webp" },
  { 
    id: "client-13", 
    name: "思迈特", 
    image: "/images/clients/logo-smartbi.png",
    backgroundImage: "/images/backgrounds/logo-smartbi-bg.png"
  },
];

