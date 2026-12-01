import React from 'react';
import { Eye, Sun, Sparkles, Layers } from 'lucide-react';
import { Reveal } from '../../../components/common/Reveal';
import { harmonyFactors } from '../../../data/solutionsData';

export const DetailHarmonySection = () => {
  const icons = [Sun, Eye, Layers];

  return (
    <section id="details" className="py-20 bg-revox-light relative overflow-hidden border-b border-revox-neutral-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Copy & 3 Harmony Criteria */}
          <div className="lg:col-span-6 space-y-6">
            <Reveal variant="fade-up">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-revox-neutral-border text-xs font-bold text-revox-dark uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-revox-red" />
                <span>Tiêu chuẩn hoàn thiện</span>
              </div>
            </Reveal>

            <Reveal variant="fade-up" delay={100}>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-revox-dark tracking-tight leading-tight">
                Màu sắc và bề mặt cùng hài hòa.
              </h2>
            </Reveal>

            <Reveal variant="fade-up" delay={200}>
              <p className="text-base text-revox-neutral-dark leading-relaxed">
                Khi nhìn gần, chất lượng hoàn thiện nằm ở màu sắc, độ mờ và vân bề mặt. Cần đánh giá cả ba trong tổng thể nội thất xe để đảm bảo cảm giác sang trọng đồng nhất.
              </p>
            </Reveal>

            {/* 3 Criteria Cards */}
            <div className="space-y-4 pt-2">
              {harmonyFactors.map((factor, index) => {
                const IconComponent = icons[index % icons.length];
                return (
                  <Reveal key={factor.title} variant="fade-up" delay={250 + index * 80}>
                    <div className="p-4 sm:p-5 rounded-2xl bg-white border border-revox-neutral-border shadow-card hover:border-revox-red/40 transition-all flex items-start gap-4 group">
                      <div className="w-10 h-10 rounded-xl bg-revox-light text-revox-red flex items-center justify-center shrink-0 group-hover:bg-revox-red group-hover:text-white transition-colors">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-revox-dark group-hover:text-revox-red transition-colors">
                          {factor.title}
                        </h4>
                        <p className="text-sm text-revox-neutral-dark mt-1 leading-relaxed">
                          {factor.desc}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>

          </div>

          {/* Right Column: Close-up macro visual of leather texture */}
          <div className="lg:col-span-6">
            <Reveal variant="fade-left" duration={700}>
              <figure className="relative rounded-3xl overflow-hidden shadow-2xl border border-revox-neutral-border group bg-white">
                <img
                  src="/images/home/detail-harmony-door.jpg"
                  alt="Cận cảnh vân da, vân nhựa và đường chỉ khâu trên tapi cửa hoàn thiện độ mờ Satin OEM"
                  className="w-full h-[400px] sm:h-[480px] object-cover transition-transform duration-700 group-hover:scale-105"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = '/images/home/finish2-640.webp';
                  }}
                />
                
                <figcaption className="p-4 bg-white/95 backdrop-blur-md border-t border-revox-neutral-border flex items-center justify-between text-xs text-revox-neutral-dark">
                  <span className="font-semibold text-revox-dark">
                    Góc nhìn cận cảnh trên chi tiết tapi cửa
                  </span>
                  <span className="text-revox-red font-bold">
                    Độ mờ Satin OEM · Giữ trọn đường chỉ
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
};

