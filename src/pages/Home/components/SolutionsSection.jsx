import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Sparkles, Wrench, Package, GraduationCap, Palette, Layers } from 'lucide-react';
import { SectionHeading } from '../../../components/common/SectionHeading';
import { solutionsData } from '../../../data/solutionsData';
import { Reveal, StaggerContainer } from '../../../components/common/Reveal';
import { DarkParticleNetwork } from '../../../components/common/DarkParticleNetwork';

export const SolutionsSection = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  const iconList = [Sparkles, Wrench, Package, GraduationCap, Palette, Layers];

  return (
    <section id="solutions" className="py-20 lg:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading matching reference index.html */}
        <SectionHeading
          badge="GIẢI PHÁP & DỊCH VỤ"
          title="REVOX cung cấp"
          highlight="những gì?"
          description="Sáu hướng hỗ trợ toàn diện dành cho chủ xe, kỹ thuật viên, garage và đối tác — từ phục hồi da, nhựa đến phân phối vật tư và đào tạo."
          align="center"
        />

        {/* 6 Solutions Grid */}
        <StaggerContainer
          staggerDelay={100}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
        >
          {solutionsData.map((item, index) => {
            const Icon = iconList[index % iconList.length];

            return (
              <div
                key={item.id}
                onMouseEnter={() => setActiveIdx(index)}
                className={`group bg-white rounded-3xl border overflow-hidden transition-all duration-300 flex flex-col hover:-translate-y-2 h-full ${
                  activeIdx === index
                    ? 'border-revox-red shadow-card-hover'
                    : 'border-revox-neutral-border shadow-card'
                }`}
              >
                {/* Image Header with Number Tag */}
                <div className="relative aspect-[16/10] overflow-hidden bg-revox-dark">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = '/images/about/solution-01.jpg';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-revox-dark/90 via-revox-dark/30 to-transparent" />
                  
                  {/* Big Number Pill */}
                  <div className="absolute top-4 left-4 w-10 h-10 rounded-xl bg-white/95 backdrop-blur-md text-revox-red flex items-center justify-center font-black text-sm shadow-md">
                    {item.number}
                  </div>

                  {/* Icon top right */}
                  <div className="absolute top-4 right-4 w-10 h-10 rounded-xl bg-revox-dark/80 backdrop-blur-md text-white flex items-center justify-center border border-white/20">
                    <Icon className="w-5 h-5 text-revox-red" />
                  </div>

                  {/* Overlay Title at bottom of image */}
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="text-lg font-bold text-white group-hover:text-red-300 transition-colors">
                      {item.title}
                    </h3>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-xs text-revox-neutral-dark leading-relaxed mb-6 flex-1">
                    {item.shortDesc}
                  </p>

                  {/* Benefits */}
                  <div className="space-y-2 mb-6 pt-3 border-t border-revox-neutral-border/60">
                    {item.benefits.slice(0, 2).map((benefit, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-revox-dark">
                        <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                        <span className="line-clamp-2">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  {/* Link CTA */}
                  <Link
                    to="/giai-phap"
                    className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl text-xs font-bold text-revox-dark bg-revox-light group-hover:bg-revox-red group-hover:text-white transition-colors"
                  >
                    <span>Xem chi tiết giải pháp</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </StaggerContainer>

        {/* Bottom banner for technology transfer */}
        <Reveal variant="fade-up" delay={200}>
          <div className="relative overflow-hidden mt-8 p-6 sm:p-8 rounded-3xl bg-[#09090B] text-white flex flex-col sm:flex-row items-center justify-between gap-6 border border-white/10 shadow-dark-glow">
            <div className="absolute inset-0 bg-tech-grid-dark opacity-50 pointer-events-none" />
            <DarkParticleNetwork density="low" maxDistance={130} opacity={0.9} />
            <div className="relative z-10 space-y-1 text-center sm:text-left">
              <h4 className="text-lg sm:text-xl font-bold">
                Bạn cần tư vấn giải pháp phục hồi hay thi công sơn nội thất?
              </h4>
              <p className="text-xs sm:text-sm text-revox-neutral">
                Đội ngũ kỹ thuật viên REVOX luôn sẵn sàng tư vấn trực tiếp qua hotline 079 539 7519 và Zalo.
              </p>
            </div>
            <Link
              to="/lien-he"
              className="relative z-10 px-6 py-3 rounded-full text-xs font-bold text-revox-dark bg-white hover:bg-revox-red hover:text-white transition-colors shrink-0 shadow-md"
            >
              Liên hệ trao đổi
            </Link>
          </div>
        </Reveal>

      </div>
    </section>
  );
};
