import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ShieldCheck, Cpu, Beaker, Layers, Sparkles } from 'lucide-react';
import { Badge } from '../../../components/common/Badge';
import { Reveal, StaggerContainer } from '../../../components/common/Reveal';
import { companyInfo } from '../../../data/companyInfo';

export const AboutSection = () => {
  const solutionTabs = [
    {
      id: 'process',
      label: 'Quy trình 4 bước',
      badge: 'Quy Trình Thi Công Chuẩn',
      title: 'Quy trình phục hồi & sơn nhựa 4 bước khép kín',
      image: '/images/fanpage/quy_trinh_4_buoc_15.jpg'
    },
    {
      id: 'products',
      label: 'Vật tư sơn OEM',
      badge: 'Vật Tư Chuyên Dụng',
      title: 'Hệ thống vật tư sơn phục hồi & đổi màu REVOX',
      image: '/images/fanpage/giai_phap_16.jpg'
    },
    {
      id: 'before_after',
      label: 'Trước & Sau thực tế',
      badge: 'Thực Tế Trước & Sau',
      title: 'Phục hồi toàn diện khoang lái xe sang (BMW)',
      image: '/images/real/IMG_2149.WEBP'
    },
    {
      id: 'luxury',
      label: 'Khoang lái xe sang',
      badge: 'Độ Mờ Satin OEM',
      title: 'Khoang nội thất xe sang hoàn thiện với sơn REVOX',
      image: '/images/fanpage/bang_mau_6.jpg'
    }
  ];

  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Left Column (50% / 6 cols): Imagery Composition */}
          <div className="lg:col-span-6 relative">
            <Reveal variant="fade-right" duration={800}>
              <div>
                {/* Main Large Image - Restoration Solution */}
                <div className="rounded-3xl overflow-hidden shadow-2xl border border-revox-neutral-border aspect-[4/3] bg-revox-dark relative group">
                  <img
                    key={solutionTabs[activeTab].image}
                    src={solutionTabs[activeTab].image}
                    alt={solutionTabs[activeTab].title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = '/images/fanpage/quy_trinh_4_buoc_15.jpg';
                    }}
                  />

                  {/* Top Floating Badge */}
                  <div className="absolute top-4 left-4 z-10 bg-revox-dark/90 backdrop-blur-md text-white py-1.5 px-3.5 rounded-full border border-white/20 shadow-lg flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-xs font-bold tracking-wide">
                      {solutionTabs[activeTab].badge}
                    </span>
                  </div>

                  {/* Bottom Info Bar */}
                  <div className="absolute bottom-4 left-4 right-4 z-10 bg-revox-dark/90 backdrop-blur-md text-white p-3.5 rounded-2xl border border-white/10 shadow-xl">
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-revox-red block">
                          GIẢI PHÁP PHỤC HỒI NỘI THẤT REVOX
                        </span>
                        <h4 className="text-sm font-bold text-white truncate">
                          {solutionTabs[activeTab].title}
                        </h4>
                      </div>
                      <span className="text-[11px] text-revox-neutral shrink-0 hidden sm:inline-block">
                        {activeTab + 1}/{solutionTabs.length}
                      </span>
                    </div>
                  </div>
                </div>

                {/* 4 Quick-Switch Tab Buttons */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3">
                  {solutionTabs.map((tab, idx) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(idx)}
                      className={`text-left p-2.5 rounded-xl border text-xs transition-all duration-200 cursor-pointer ${
                        activeTab === idx
                          ? 'bg-revox-red text-white border-revox-red shadow-md font-bold'
                          : 'bg-white hover:bg-revox-light text-revox-neutral-dark border-revox-neutral-border font-medium'
                      }`}
                    >
                      <span className="block truncate">{tab.label}</span>
                    </button>
                  ))}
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
