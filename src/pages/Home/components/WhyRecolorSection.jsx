import React from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight, ShieldCheck, Palette, Sparkles } from 'lucide-react';
import { Reveal, StaggerContainer } from '../../../components/common/Reveal';
import { whyRecolorReasons } from '../../../data/solutionsData';

export const WhyRecolorSection = () => {
  return (
    <section id="why-recolor" className="py-20 bg-white relative overflow-hidden border-b border-revox-neutral-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Visual Showcase */}
          <div className="lg:col-span-6">
            <Reveal variant="fade-right" duration={700}>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-revox-neutral-border group">
                <img
                  src="/images/color-change/before-after-01.jpg"
                  alt="Trước và sau khi đổi màu nội thất ô tô"
                  className="w-full h-[420px] sm:h-[480px] object-cover transition-transform duration-700 group-hover:scale-105"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = '/images/gia-cong/before-after-02.jpg';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-revox-dark/80 via-transparent to-transparent pointer-events-none" />

                {/* Badge Overlay */}
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-bold text-revox-dark shadow-md border border-white/60 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-revox-red animate-pulse" />
                  <span>Hình ảnh thực tế từ xưởng REVOX</span>
                </div>

                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <div className="text-xs uppercase tracking-widest text-revox-red font-bold mb-1">
                    Đổi màu & Phục hồi
                  </div>
                  <h4 className="text-lg sm:text-xl font-bold">
                    Tái tạo bề mặt không cần thay thế phụ tùng
                  </h4>
                  <p className="text-xs text-white/80 mt-1">
                    Bảo toàn trọn vẹn kết cấu da bò tự nhiên và các cảm biến an toàn nguyên bản.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Copy & 5 Reasons */}
          <div className="lg:col-span-6 space-y-6">
            <Reveal variant="fade-up">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-revox-light border border-revox-neutral-border text-xs font-bold text-revox-dark uppercase tracking-wider font-heading">
                <Palette className="w-3.5 h-3.5 text-revox-red" />
                <span>Giá trị thực tiễn</span>
              </div>
            </Reveal>

            <Reveal variant="fade-up" delay={100}>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-revox-dark tracking-tight leading-tight">
                Tại sao nên đổi màu nội thất ô tô?
              </h2>
            </Reveal>

            <Reveal variant="fade-up" delay={200}>
              <p className="text-base text-revox-neutral-dark leading-relaxed font-normal">
                Giải pháp làm mới và tái tạo diện mạo từng chi tiết nội thất xuống cấp mà không cần thay mới phụ tùng chính hãng đắt đỏ.
              </p>
            </Reveal>

            {/* 4 Reasons List */}
            <div className="space-y-2.5 pt-1">
              {whyRecolorReasons.map((item, index) => (
                <Reveal key={item.id} variant="fade-up" delay={250 + index * 50}>
                  <div className="flex items-start gap-3 p-3 rounded-2xl bg-revox-light hover:bg-white hover:shadow-card hover:border-revox-red/30 transition-all border border-revox-neutral-border/60 group">
                    <div className="w-5 h-5 rounded-full bg-revox-red/10 text-revox-red flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-revox-red group-hover:text-white transition-colors">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                    <div>
                      <h4 className="font-heading text-sm font-bold text-revox-dark group-hover:text-revox-red transition-colors tracking-tight">
                        {item.title}
                      </h4>
                      <p className="text-xs text-revox-neutral-dark mt-0.5 leading-relaxed font-normal">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal variant="fade-up" delay={500}>
              <div className="pt-2 flex items-center gap-4">
                <Link
                  to="/giai-phap"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-white bg-revox-red hover:bg-revox-red-hover shadow-red-glow hover:shadow-lg transition-all"
                >
                  <span>Tìm hiểu giải pháp REVOX</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>

          </div>

        </div>
      </div>
    </section>
  );
};

