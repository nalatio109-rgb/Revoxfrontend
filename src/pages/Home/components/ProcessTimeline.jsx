import React from 'react';
import { Search, Wrench, Paintbrush, CheckCircle, ArrowRight } from 'lucide-react';
import { SectionHeading } from '../../../components/common/SectionHeading';
import { applicationProcessSteps } from '../../../data/solutionsData';
import { Reveal, StaggerContainer } from '../../../components/common/Reveal';

export const ProcessTimeline = () => {
  const iconMap = {
    '01': Search,
    '02': Wrench,
    '03': Paintbrush,
    '04': CheckCircle
  };

  return (
    <section className="py-20 lg:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <SectionHeading
          badge="QUY TRÌNH CHUẨN HÓA"
          title="Quy Trình 4 Bước Phục Hồi Nội Thất"
          highlight="Tiêu Chuẩn REVOX SOP"
          description="Được chuẩn hóa nghiêm ngặt từ khâu kiểm định đến nghiệm thu, đảm bảo mỗi chi tiết sau phục hồi đều đạt độ bền và thẩm mỹ nguyên bản."
          align="center"
        />

        {/* 4-Step Horizontal Timeline Grid */}
        <StaggerContainer
          staggerDelay={130}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 relative"
        >
          {applicationProcessSteps.map((step) => {
            const Icon = iconMap[step.step] || CheckCircle;

            return (
              <div
                key={step.step}
                className="relative z-10 flex flex-col bg-white rounded-3xl p-5 border border-revox-neutral-border shadow-card hover:shadow-card-hover hover:border-revox-red/50 transition-all duration-300 group hover:-translate-y-1.5 h-full overflow-hidden"
              >
                {/* Step Image Container with Badges */}
                <div className="relative aspect-[16/11] w-full rounded-2xl overflow-hidden mb-5 bg-revox-dark/5 shadow-inner">
                  <img
                    src={step.image || `/images/process/step-${parseInt(step.step, 10)}.jpg`}
                    alt={step.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    loading="lazy"
                  />
                  {/* Subtle top gradient shadow for badge contrast */}
                  <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/50 via-black/20 to-transparent pointer-events-none" />

                  {/* Step Number Badge */}
                  <div className="absolute top-3 left-3 w-10 h-10 rounded-xl bg-revox-red text-white flex items-center justify-center font-black text-sm shadow-red-glow group-hover:scale-105 transition-transform">
                    {step.step}
                  </div>

                  {/* Icon Badge */}
                  <div className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-black/60 backdrop-blur-md text-white flex items-center justify-center border border-white/20 shadow-sm">
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                </div>

                {/* Duration Badge */}
                <span className="text-[10px] font-bold tracking-wider uppercase text-revox-neutral-dark mb-1.5 block">
                  Thời lượng: {step.duration}
                </span>

                {/* Step Title */}
                <h3 className="text-base font-bold text-revox-dark mb-4 group-hover:text-revox-red transition-colors">
                  {step.name}
                </h3>

                {/* Action Items List */}
                <div className="pt-3 border-t border-revox-neutral-border/60 space-y-2 text-[11px] text-revox-dark flex-1">
                  {step.keyActions.map((action, aIdx) => (
                    <div key={aIdx} className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-revox-red flex-shrink-0" />
                      <span className="line-clamp-1">{action}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </StaggerContainer>

      </div>
    </section>
  );
};
