import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      screens: {
        'xs': '475px',  // 超小屏幕断点
      },
      fontFamily: {
        sans: ["var(--font-noto-sans-sc)", "var(--font-inter)", "system-ui", "sans-serif"],
        inter: ["var(--font-inter)", "sans-serif"],
        noto: ["var(--font-noto-sans-sc)", "sans-serif"],
      },
      colors: {
        background: "#FAFBFC",     // 极浅蓝灰（比之前更亮）
        foreground: "#0F172A",     // 深板岩色
        brand: {
          // 主色 - 腾讯蓝系
          primary: "#0052D9",      // 腾讯蓝（主色）- 专业稳重
          primaryDark: "#0041A8",  // 深腾讯蓝（hover）
          primaryLight: "#0094FF", // 浅腾讯蓝（装饰/渐变终点）

          // 强调色 - 保持紫罗兰系作为辅助，或者调整为腾讯风格的辅助色
          accent: "#0052D9",       // 统一使用主色作为强调
          accentDark: "#0041A8",   // hover
          accentLight: "#E5F0FF",  // 极浅蓝（badge背景）

          // 辅助色
          cyan: "#0094FF",         // 浅蓝
          electric: "#0052D9",     // 电蓝
          green: "#00A870",        // 腾讯绿（成功状态）
        },
        text: {
          primary: "#0F172A",      // 深板岩（标题）
          secondary: "#475569",    // 中板岩（正文）
          muted: "#64748B",        // 浅板岩（辅助）
          inverse: "#F8FAFC",      // 白色（深色背景上文本）
        },
        surface: {
          base: "#FFFFFF",         // 卡片背景
          elevated: "#F8FAFC",     // 悬浮卡片
          hover: "#F1F5F9",        // hover状态
        },
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "btn-breathe": "btn-breathe 2s infinite",
        "report-scroll": "report-scroll 12s linear forwards",
      },
      keyframes: {
        "btn-breathe": {
          "0%": {
            boxShadow: "0 0 0 0 rgba(37, 99, 235, 0.7)",
          },
          "70%": {
            boxShadow: "0 0 0 15px rgba(37, 99, 235, 0)",
          },
          "100%": {
            boxShadow: "0 0 0 0 rgba(37, 99, 235, 0)",
          },
        },
        "report-scroll": {
          "0%": {
            transform: "translateY(0)",
          },
          "15%": {
            transform: "translateY(0)",
          },
          "100%": {
            transform: "translateY(-50%)",
          },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "gradient-primary": "linear-gradient(135deg, #0052D9 0%, #0094FF 100%)", // 腾讯蓝渐变
        "gradient-hero": "linear-gradient(180deg, #F8FAFF 0%, #FFFFFF 100%)",    // 极简背景渐变
        "gradient-accent": "linear-gradient(135deg, #0052D9 0%, #0094FF 100%)",  // 统一强调色渐变
      },
    },
  },
  plugins: [],
};

export default config;

