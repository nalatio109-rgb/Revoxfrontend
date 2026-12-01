import React from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { Badge } from '../../components/common/Badge';
import { SectionHeading } from '../../components/common/SectionHeading';
import { solutionsData, cooperationSteps, applicationProcessSteps } from '../../data/solutionsData';
import { faqData } from '../../data/faqData';
import { Reveal, StaggerContainer } from '../../components/common/Reveal';
import { DarkParticleNetwork } from '../../components/common/DarkParticleNetwork';
import { 
  Wrench, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  PhoneCall, 
  Package, 
  GraduationCap, 
  Palette,
  Layers 
} from 'lucide-react';
import { companyInfo } from '../../data/companyInfo';

export const SolutionsPage = () => {
  const { onOpenConsultation } = useOutletContext();

  const iconMap = {
    'phuc-hoi-da': Sparkles,
    'gia-cong-son': Wrench,
    'phan-phoi-vat-tu': Package,
    'dao-tao': GraduationCap,
    'doi-mau': Palette,
    'phuc-hoi-nhua': Layers
  };

  return (
    <div className="animate-fade-in pb-20">
      
      {/* 1. Page Hero */}
      <section className="bg-gradient-to-b from-revox-light/70 to-white py-10 sm:py-14 border-b border-revox-neutral-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Giải pháp' }]} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mt-2">
            {/* Left Column: Title, Copy & 6 Quick Solution Jump Pills */}
            <Reveal variant="fade-right" className="lg:col-span-6 space-y-5">
              <div>
                <Badge variant="primary" className="mb-3">
                  GIẢI PHÁP REVOX
                </Badge>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-revox-dark tracking-tight leading-tight">
                  <span className="block">Giải Pháp Toàn Diện</span>
                  <span className="block text-revox-red mt-1.5 sm:mt-2.5">Cho Nội Thất Ô Tô</span>
                </h1>
                <p className="mt-4 text-base sm:text-lg text-revox-neutral-dark leading-relaxed">
                  Từ sản phẩm, gia công, đào tạo đến phân phối vật tư – REVOX mang đến hệ sinh thái giải pháp chuyên nghiệp dành cho gara, detailing studio và kỹ thuật viên.
                </p>
              </div>

              {/* 6 Quick Jump Pills to Solutions */}
              <div className="flex flex-wrap gap-2 pt-1">
                {solutionsData.map((sol) => (
                  <a
                    key={sol.id}
                    href={`#${sol.id}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-revox-neutral-border hover:border-revox-red hover:text-revox-red shadow-sm text-xs font-semibold text-revox-dark transition-colors"
                  >
                    <span className="text-revox-red font-black">{sol.number}</span>
                    <span>{sol.title}</span>
                  </a>
                ))}
              </div>
            </Reveal>

            {/* Right Column: Visual Showcase of REVOX Studio & Garage Ecosystem */}
            <Reveal variant="fade-left" delay={120} className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden shadow-xl border border-revox-neutral-border bg-revox-dark aspect-[16/10] group">
                <img
                  src="/images/solutions/garage-service.jpg"
                  alt="Hệ sinh thái giải pháp phục hồi và sơn nội thất ô tô REVOX cho Garage & Studio"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                />
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/35 to-transparent pointer-events-none" />

                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                  <div className="bg-black/60 backdrop-blur-md border border-white/15 rounded-2xl px-4 py-2.5 text-white">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-red-400">
                      Hệ sinh thái đồng bộ
                    </span>
                    <span className="block text-xs sm:text-sm font-bold">
                      {solutionsData.length} nhóm giải pháp cho Garage &amp; Studio
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenConsultation && onOpenConsultation()}
                    className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-revox-red hover:bg-revox-red-hover text-white text-xs font-bold shadow-red-glow transition-all shrink-0 cursor-pointer"
                  >
                    <span>Tư vấn giải pháp</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. Một hệ sinh thái – Nhiều giải pháp */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="HỆ SINH THÁI REVOX"
            title="Một hệ sinh thái –"
            highlight="Nhiều giải pháp"
            description="REVOX không chỉ cung cấp sản phẩm sơn nội thất ô tô mà còn xây dựng hệ sinh thái giải pháp toàn diện nhằm hỗ trợ gara, detailing studio và đối tác phát triển bền vững tại Đà Nẵng và toàn quốc."
            align="center"
          />

          <div className="space-y-16">
            {solutionsData.map((sol, index) => {
              const isEven = index % 2 === 0;
              const Icon = iconMap[sol.id] || Sparkles;

              return (
                <div
                  key={sol.id}
                  id={sol.id}
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center pt-8 border-t border-revox-neutral-border/60 ${index === 0 ? 'border-t-0 pt-0' : ''}`}
                >
                  {/* Image/Video Column */}
                  <div className={`lg:col-span-6 ${isEven ? 'order-1' : 'order-1 lg:order-2'}`}>
                    <Reveal variant={isEven ? 'fade-right' : 'fade-left'} duration={700}>
                      <div className="relative rounded-3xl overflow-hidden shadow-card border border-revox-neutral-border aspect-[16/10] group bg-revox-dark">
                        {sol.id === 'doi-mau' ? (
                          <div className="relative w-full h-full">
                            <video
                              src="/videos/doi-mau-noi-that.mp4"
                              poster={sol.image}
                              autoPlay
                              loop
                              muted
                              playsInline
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none" />
                          </div>
                        ) : (
                          <img
                            src={sol.image}
                            alt={sol.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = '/images/about/solution-01.jpg';
                            }}
                          />
                        )}
                        <div className="absolute top-4 left-4 w-10 h-10 rounded-xl bg-white/95 backdrop-blur-md text-revox-red flex items-center justify-center font-black text-sm shadow-md">
                          {sol.number}
                        </div>
                        <div className="absolute bottom-4 left-4 right-4 text-white">
                          <span className="text-[11px] font-semibold bg-revox-red/90 px-2.5 py-0.5 rounded text-white">
                            {sol.id === 'doi-mau' ? 'Video thực tế thi công' : sol.tagline}
                          </span>
                        </div>
                      </div>
                    </Reveal>
                  </div>

                  {/* Content Column */}
                  <div className={`lg:col-span-6 space-y-4 ${isEven ? 'order-2' : 'order-2 lg:order-1'}`}>
                    <Reveal variant={isEven ? 'fade-left' : 'fade-right'} delay={100}>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-revox-light border border-revox-neutral-border text-xs font-bold text-revox-dark">
                        <Icon className="w-3.5 h-3.5 text-revox-red" />
                        <span>{sol.subtitle}</span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-revox-dark mt-2 tracking-tight">
                        {sol.title}
                      </h2>
                      <p className="text-sm text-revox-neutral-dark leading-relaxed mt-2">
                        {sol.shortDesc}
                      </p>
                    </Reveal>

                    {/* Benefits */}
                    <div className="space-y-2 pt-2">
                      {sol.benefits.map((b, i) => (
                        <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-revox-dark">
                          <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </div>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="pt-4 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onOpenConsultation({ name: sol.title })}
                        className="px-6 py-2.5 rounded-full text-xs font-bold text-white bg-revox-red hover:bg-revox-red-hover transition-colors shadow-red-glow flex items-center gap-2"
                      >
                        <PhoneCall className="w-3.5 h-3.5" />
                        <span>Nhận tư vấn giải pháp</span>
                      </button>

                      {sol.articleLink && (
                        <Link
                          to={sol.articleLink}
                          className="px-5 py-2.5 rounded-full text-xs font-bold text-revox-dark bg-revox-light hover:bg-revox-neutral-border/60 transition-colors flex items-center gap-1.5"
                        >
                          <span>Xem bài viết hướng dẫn</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      )}
                    </div>

                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 3. Quy trình hợp tác 5 bước */}
      <section className="py-20 bg-revox-light/50 border-t border-b border-revox-neutral-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="QUY TRÌNH HỢP TÁC"
            title="Quy trình hợp tác"
            highlight="5 bước tinh gọn"
            description="Quy trình làm việc minh bạch, rõ ràng từ bước tiếp nhận nhu cầu tới hỗ trợ kỹ thuật lâu dài."
            align="center"
          />

          <StaggerContainer staggerDelay={100} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {cooperationSteps.map((step) => (
              <div key={step.step} className="bg-white p-6 rounded-3xl border border-revox-neutral-border shadow-card flex flex-col justify-between hover:-translate-y-1.5 transition-transform">
                <div>
                  <div className="w-10 h-10 rounded-2xl bg-revox-red-light text-revox-red flex items-center justify-center font-black text-sm mb-4">
                    {step.step}
                  </div>
                  <h4 className="text-base font-bold text-revox-dark mb-2">{step.name}</h4>
                  <p className="text-xs text-revox-neutral-dark leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 4. Quy trình ứng dụng 4 bước */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="QUY TRÌNH THI CÔNG"
            title="Quy trình ứng dụng sản phẩm"
            highlight="4 bước chuẩn SOP"
            align="center"
          />

          <StaggerContainer staggerDelay={100} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {applicationProcessSteps.map((step) => (
              <div key={step.step} className="bg-revox-light p-6 rounded-3xl border border-revox-neutral-border flex flex-col justify-between hover:-translate-y-1 transition-transform">
                <div>
                  <div className="text-3xl font-black text-revox-red mb-3">{step.step}</div>
                  <h4 className="text-base font-bold text-revox-dark mb-1">{step.name}</h4>
                  <span className="text-[11px] text-revox-neutral-dark font-medium block mb-3">
                    Thời lượng: {step.duration}
                  </span>
                  <p className="text-xs text-revox-neutral-dark leading-relaxed mb-4">
                    {step.desc}
                  </p>
                </div>
                <div className="pt-3 border-t border-revox-neutral-border/60 space-y-1 text-[11px] text-revox-dark font-medium">
                  {step.keyActions.map((a, i) => (
                    <div key={i} className="flex items-center gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-revox-red" />
                      <span className="line-clamp-1">{a}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 5. Câu hỏi thường gặp */}
      <section className="py-20 bg-revox-light/40 border-t border-revox-neutral-border/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="GIẢI ĐÁP"
            title="Câu hỏi"
            highlight="thường gặp"
            align="center"
          />

          <div className="space-y-4">
            {faqData.slice(0, 4).map((faq, index) => (
              <details
                key={index}
                className="group bg-white p-6 rounded-2xl border border-revox-neutral-border [&_summary::-webkit-details-marker]:hidden shadow-sm"
              >
                <summary className="flex items-center justify-between cursor-pointer font-bold text-revox-dark text-base group-open:text-revox-red transition-colors">
                  <span>{faq.question}</span>
                  <span className="ml-4 w-6 h-6 rounded-full bg-revox-light flex items-center justify-center text-xs font-bold group-open:rotate-180 transition-transform">
                    ↓
                  </span>
                </summary>
                <p className="mt-4 text-xs sm:text-sm text-revox-neutral-dark leading-relaxed border-t border-revox-neutral-border/60 pt-4">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CTA cuối */}
      <section className="relative overflow-hidden py-16 bg-[#09090B] text-white">
        <div className="absolute inset-0 bg-tech-grid-dark opacity-50 pointer-events-none" />
        <DarkParticleNetwork density="normal" maxDistance={140} opacity={0.9} />
        <Reveal variant="fade-up" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <Badge variant="darkRed">TƯ VẤN TRỰC TIẾP</Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold max-w-2xl mx-auto leading-tight">
            Bạn đang tìm giải pháp phù hợp?
          </h2>
          <p className="text-sm text-revox-neutral max-w-xl mx-auto">
            Liên hệ với REVOX để được tư vấn giải pháp tối ưu theo nhu cầu thực tế.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`tel:${companyInfo.hotlineTel}`}
              className="px-8 py-3.5 rounded-full text-sm font-bold text-white bg-revox-red hover:bg-revox-red-hover transition-colors shadow-red-glow flex items-center gap-2 font-mono"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Gọi hotline: {companyInfo.hotline}</span>
            </a>
            <Link
              to="/lien-he"
              className="px-8 py-3.5 rounded-full text-sm font-bold text-revox-dark bg-white hover:bg-revox-light transition-colors"
            >
              Gửi yêu cầu tư vấn
            </Link>
          </div>
        </Reveal>
      </section>

    </div>
  );
};
