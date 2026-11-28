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
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative"
        >
          {applicationProcessSteps.map((step, index) => {
            const Icon = iconMap[step.step] || CheckCircle;

            return (
              <div
                key={step.step}
                className="relative z-10 flex flex-col bg-white rounded-3xl p-6 border border-revox-neutral-border shadow-card hover:shadow-card-hover hover:border-revox-red/50 transition-all duration-300 group hover:-translate-y-1.5 h-full"
              >
                {/* Step Header with Big Number & Icon */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-revox-red text-white flex items-center justify-center font-black text-xl shadow-red-glow group-hover:scale-110 transition-transform">
                    {step.step}
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-revox-light text-revox-dark flex items-center justify-center border border-revox-neutral-border">
                    <Icon className="w-5 h-5 text-revox-red" />
                  </div>
                </div>

                {/* Duration Badge */}
                <span className="text-[10px] font-bold tracking-wider uppercase text-revox-neutral-dark mb-2 block">
                  Thời lượng: {step.duration}
                </span>

                {/* Step Title */}
                <h3 className="text-base font-bold text-revox-dark mb-2 group-hover:text-revox-red transition-colors">
                  {step.name}
                </h3>

                {/* Description */}
                <p className="text-xs text-revox-neutral-dark leading-relaxed mb-4 flex-1">
                  {step.desc}
                </p>

                {/* Action Items List */}
                <div className="pt-3 border-t border-revox-neutral-border/60 space-y-1.5 text-[11px] text-revox-dark">
                  {step.keyActions.map((action, aIdx) => (
                    <div key={aIdx} className="flex items-center gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-revox-red" />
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
