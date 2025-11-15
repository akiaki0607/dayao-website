"use client";

import { clients } from "@/lib/clients";
import Container from "../ui/Container";

export default function LogoWall() {
  return (
    <section className="pt-0 pb-16 bg-[#F7FAFC]">
      <Container>
        {/* 标题 */}
        <div className="text-center mb-8 xl:mb-10">
          <h2 className="text-3xl md:text-4xl xl:text-5xl font-bold text-gray-900">
            团队服务客户
          </h2>
        </div>

        {/* Logo网格 */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4 lg:gap-5 xl:gap-6">
          {clients.map((logo) => (
            <div
              key={logo.id}
              className="group w-full h-[200px] lg:h-[220px] 2xl:h-[240px] bg-gradient-to-br from-white to-gray-50 border border-blue-100 rounded-xl p-3 lg:p-4 2xl:p-5 flex items-center justify-center transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(59,130,246,0.15),0_8px_16px_rgba(0,0,0,0.08)] shadow-[0_0_20px_rgba(59,130,246,0.08),0_4px_8px_rgba(0,0,0,0.04)]"
            >
              <img
                src={logo.image}
                alt={`${logo.name} - 移山科技GEO优化服务客户`}
                className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110"
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
