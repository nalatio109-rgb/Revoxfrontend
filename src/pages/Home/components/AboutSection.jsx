import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ShieldCheck, Cpu, Beaker, Layers, Sparkles } from 'lucide-react';
import { Badge } from '../../../components/common/Badge';
import { Reveal, StaggerContainer } from '../../../components/common/Reveal';
import { companyInfo } from '../../../data/companyInfo';

export const AboutSection = () => {
  return (
    <section className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column (50% / 6 cols): Imagery Composition */}
          <div className="lg:col-span-6 relative">
            <Reveal variant="fade-right" duration={800}>
              <div className="relative">
                {/* Main Large Image */}
                <div className="rounded-3xl overflow-hidden shadow-card border border-revox-neutral-border aspect-[4/3] bg-revox-dark">
                  <img
                    src="/images/cap-nhat-website/gioi-thieu-revox-la-ai.png"
                    alt="REVOX là ai - Chuyên sơn nhựa và sơn da nội thất ô tô"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = '/images/about/about-02.jpg';
                    }}
                  />
                </div>

                {/* Secondary Overlapping Small Image */}
                <div className="absolute -bottom-8 -right-4 sm:-right-8 w-1/2 rounded-2xl overflow-hidden shadow-2xl border-4 border-white aspect-square hidden sm:block bg-revox-dark">
                  <img
                    src="/images/home/finish2-640.webp"
                    alt="Chi tiết da tapi sau khi hoàn thiện"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Floating Quality Tag */}
                <div className="absolute top-6 left-6 bg-revox-dark/90 backdrop-blur-md text-white p-3.5 rounded-2xl border border-white/10 shadow-lg">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-revox-red flex items-center justify-center font-bold text-xs">
                      P·R·P
                    </div>
                    <div>
                      <div className="text-xs font-bold">Protection • Restoration</div>
                      <div className="text-[10px] text-revox-neutral">Performance</div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column (50% / 6 cols): Content */}
          <div className="lg:col-span-6 space-y-5">
            <Reveal variant="fade-left" delay={150}>
              <Badge variant="primary" className="mb-3">
                ABOUT REVOX
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-revox-dark tracking-tight leading-tight">
                <span className="block">Không chỉ là sơn.</span>
                <span className="block mt-1 sm:mt-1.5">Đó là một giải pháp phục hồi.</span>
              </h2>
            </Reveal>

            <Reveal variant="fade-left" delay={250}>
              <p className="text-base sm:text-[17px] text-revox-neutral-dark leading-relaxed font-normal">
                <strong>REVOX</strong> phát triển hệ sinh thái giải pháp đồng bộ: từ vật tư sơn chuẩn OEM đến quy trình chuyển giao kỹ thuật thực chiến cho garage và detailing studio.
              </p>
            </Reveal>

            {/* 3 Pillars Points - Compact, Clear & Punchy */}
            <StaggerContainer staggerDelay={100} className="space-y-3 pt-1">
              {companyInfo.corePillars.map((p) => (
                <div key={p.title} className="flex items-start gap-3 p-3 rounded-2xl bg-revox-light/60 border border-revox-neutral-border/50 hover:bg-white hover:shadow-card transition-all">
                  <div className="w-8 h-8 rounded-xl bg-revox-red-light text-revox-red flex items-center justify-center shrink-0 mt-0.5">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-revox-dark">
                      {p.subtitle}
                    </h4>
                    <p className="text-xs text-revox-neutral-dark mt-0.5 leading-relaxed font-normal">
                      {p.desc}
                    </p>
                  </div>
                </div>
              ))}
            </StaggerContainer>

            {/* CTA button */}
            <Reveal variant="fade-up" delay={450}>
              <div className="pt-2">
                <Link
                  to="/gioi-thieu"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-white bg-revox-dark hover:bg-revox-red transition-all duration-300 shadow-md group hover:-translate-y-0.5"
                >
                  <span>Khám phá thương hiệu</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </Link>
              </div>
            </Reveal>

          </div>

        </div>
      </div>
    </section>
  );
};
