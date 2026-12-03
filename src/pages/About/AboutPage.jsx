import React from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import {
  Package,
  ArrowRight,
  Warehouse,
  Sparkles,
  UserCheck,
  Store,
  Car,
  FlaskConical,
  FileText,
  Headphones,
  Handshake,
  ChevronDown,
  PhoneCall
} from 'lucide-react';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { Reveal, StaggerContainer } from '../../components/common/Reveal';
import { DarkParticleNetwork } from '../../components/common/DarkParticleNetwork';
import { ProcessTimeline } from '../Home/components/ProcessTimeline';
import { KnowledgePreview } from '../Home/components/KnowledgePreview';

export const AboutPage = () => {
  const { onOpenConsultation } = useOutletContext();

  const prpPillars = [
    {
      letter: 'P',
      title: 'PROTECTION',
      desc: 'Bảo vệ bề mặt nội thất.'
    },
    {
      letter: 'R',
      title: 'RESTORATION',
      desc: 'Phục hồi những bề mặt đã xuống cấp.'
    },
    {
      letter: 'P',
      title: 'PERFORMANCE',
      desc: 'Tối ưu hiệu quả thi công và chất lượng hoàn thiện.'
    }
  ];

  const positioningPoints = [
    {
      num: '01',
      title: 'Chất lượng',
      desc: 'Tập trung vào độ bám dính, màu sắc, độ hoàn thiện.'
    },
    {
      num: '02',
      title: 'Kỹ thuật',
      desc: 'Phát triển sản phẩm gắn liền với quy trình thực tế.'
    },
    {
      num: '03',
      title: 'Đồng hành',
      desc: 'Hỗ trợ gara và kỹ thuật viên trong quá trình triển khai.'
    }
  ];

  const ecosystemItems = [
    {
      title: 'Dịch vụ sơn nội thất cho Garage & Đối tác',
      desc: 'Thi công sơn nhựa, sơn da và màu sắc theo nhu cầu của garage và đối tác.',
      image: '/images/solutions/garage-service.jpg',
      link: '/giai-phap#gia-cong-son'
    },
    {
      title: 'Phân phối vật tư',
      desc: 'Cung cấp sản phẩm và vật tư thi công nội thất.',
      image: '/images/solutions/supplies-distribution.jpg',
      link: '/giai-phap#phan-phoi-vat-tu'
    },
    {
      title: 'Đào tạo',
      desc: 'Đào tạo kỹ thuật phục hồi nội thất ô tô.',
      image: '/images/training/hero.jpg',
      link: '/giai-phap#dao-tao'
    },
    {
      title: 'Đổi màu nội thất',
      desc: 'Giải pháp thay đổi màu sắc nội thất ô tô.',
      image: '/images/color-change/hero.jpg',
      link: '/giai-phap#doi-mau'
    }
  ];

  const productTags = [
    'Sơn nhựa VPL',
    'Sơn da DL-1',
    'Sơn lót',
    'Lớp phủ bảo vệ',
    'Dung dịch xử lý',
    'Vật tư thi công'
  ];

  const targetAudiences = [
    { label: 'Gara ô tô', icon: Warehouse },
    { label: 'Detailing Studio', icon: Sparkles },
    { label: 'Kỹ thuật viên', icon: UserCheck },
    { label: 'Đại lý', icon: Store },
    { label: 'Nhà phân phối', icon: Package },
    { label: 'Đơn vị phục hồi xe', icon: Car }
  ];

  const philosophyItems = [
    {
      letter: 'P',
      title: 'Bảo vệ tốt hơn',
      desc: 'Lớp phủ bảo vệ chuyên dụng giúp kéo dài tuổi thọ bề mặt nội thất.'
    },
    {
      letter: 'R',
      title: 'Phục hồi chính xác hơn',
      desc: 'Hệ thống sơn và quy trình giúp tái tạo bề mặt đúng kỹ thuật.'
    },
    {
      letter: 'P',
      title: 'Hiệu quả cao hơn',
      desc: 'Sản phẩm tối ưu cho thi công, tiết kiệm thời gian và chi phí.'
    }
  ];

  const commitments = [
    { label: 'Sản phẩm chuyên dụng', icon: FlaskConical },
    { label: 'Thông tin rõ ràng', icon: FileText },
    { label: 'Hỗ trợ kỹ thuật', icon: Headphones },
    { label: 'Đồng hành cùng đối tác', icon: Handshake }
  ];

  const galleryImages = [
    { src: '/images/about/gallery-01.jpg', alt: 'Bộ chi tiết nhựa & trần nội thất phục hồi đồng bộ REVOX' },
    { src: '/images/about/gallery-02.jpg', alt: 'Bề mặt nhựa phục hồi đen mờ chuẩn OEM' },
    { src: '/images/about/gallery-03.jpg', alt: 'Trần nỉ nội thất hoàn thiện đồng màu' },
    { src: '/images/about/gallery-04.jpg', alt: 'Chi tiết cột & ốp nhựa sau khi sơn phủ REVOX' },
    { src: '/images/about/gallery-05.jpg', alt: 'Khoang hành khách hoàn thiện da và nhựa đen satin' },
    { src: '/images/about/gallery-06.jpg', alt: 'Hoàn thiện trần và nội thất khoang xe thực tế' }
  ];

  const processSteps = [
    { num: '1', label: 'Đánh giá bề mặt', image: '/images/process/step-1.jpg?v=2' },
    { num: '2', label: 'Lựa chọn giải pháp', image: '/images/process/step-2.jpg?v=2' },
    { num: '3', label: 'Thi công', image: '/images/process/step-3.jpg?v=2' },
    { num: '4', label: 'Kiểm tra hoàn thiện', image: '/images/process/step-4.jpg?v=2' }
  ];

  const aboutFaqs = [
    {
      question: 'REVOX chuyên về sản phẩm gì?',
      answer: 'Sơn và phục hồi nội thất ô tô: sơn nhựa VPL, sơn da DL-1, lớp phủ bảo vệ, dung dịch xử lý.'
    },
    {
      question: 'Sơn REVOX sử dụng cho vật liệu nào?',
      answer: 'Nhựa ABS, PC, PP và da nội thất ô tô.'
    },
    {
      question: 'REVOX có hỗ trợ gara không?',
      answer: 'Có. Hỗ trợ kỹ thuật, tư vấn sản phẩm và giải pháp thi công.'
    },
    {
      question: 'REVOX có đào tạo kỹ thuật không?',
      answer: 'Có. Khóa đào tạo thực hành cho kỹ thuật viên.'
    },
    {
      question: 'REVOX có nhận sơn theo màu yêu cầu không?',
      answer: 'REVOX tiếp nhận nhu cầu sơn nhựa, sơn da theo màu yêu cầu và tư vấn phương án phù hợp.'
    },
    {
      question: 'REVOX có phân phối vật tư không?',
      answer: 'Có. Cung cấp đầy đủ vật tư sơn và phụ kiện.'
    },
    {
      question: 'REVOX hoạt động ở khu vực nào?',
      answer: 'Đà Nẵng và phục vụ khách hàng trên toàn quốc.'
    },
    {
      question: 'Làm sao liên hệ REVOX?',
      answer: 'Hotline 079 539 7519 hoặc đến 476 Nguyễn Tri Phương, Hòa Cường, Đà Nẵng.'
    }
  ];

  return (
    <div className="animate-fade-in">
      {/* Breadcrumb */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-1">
        <Breadcrumb items={[{ label: 'Giới thiệu' }]} />
      </div>

      {/* 1. REVOX LÀ AI? */}
      <section className="pt-8 pb-16 sm:pt-12 sm:pb-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 items-center">
            {/* Left Column: Text + P / R / P */}
            <Reveal variant="fade-right">
              <h2 className="text-3xl md:text-4xl font-extrabold text-revox-dark tracking-tight mb-5">
                REVOX là ai?
              </h2>
              <p className="text-revox-dark text-base sm:text-lg font-bold leading-relaxed mb-3">
                REVOX — chuyên sơn nhựa và sơn da nội thất ô tô.
              </p>
              <p className="text-revox-neutral-dark text-base sm:text-lg leading-relaxed mb-8">
                Phát triển sản phẩm và giải pháp phục hồi, tái tạo và bảo vệ bề mặt nội thất, dành cho gara và kỹ thuật viên chuyên nghiệp.
              </p>

              <div className="space-y-4">
                {prpPillars.map((item) => (
                  <div key={item.title} className="flex gap-3.5 items-start">
                    <div className="w-9 h-9 bg-revox-red rounded-lg flex items-center justify-center text-white font-black text-sm shrink-0 shadow-sm">
                      {item.letter}
                    </div>
                    <div>
                      <p className="font-bold text-revox-dark text-sm sm:text-base tracking-wide">
                        {item.title}
                      </p>
                      <p className="text-revox-neutral-dark text-xs sm:text-sm mt-0.5">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Right Column: Minimalist Official REVOX Brand Identity Plaque */}
            <Reveal variant="fade-left" delay={120}>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-revox-neutral-border aspect-[16/11] bg-[#0B0D11] group">
                <img
                  src="/images/about/revox-luxury-interior-bg.jpg"
                  alt="Nhận diện thương hiệu REVOX trên nền nội thất xe sang"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07080B]/85 via-[#07080B]/45 to-[#07080B]/55 pointer-events-none" />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(ellipse 70% 60% at 50% 48%, rgba(7,8,11,0.58) 0%, rgba(7,8,11,0.18) 100%)'
                  }}
                />
                <div className="absolute inset-4 sm:inset-5 rounded-2xl border border-white/10 pointer-events-none" />

                <div className="absolute inset-0 flex flex-col items-center justify-center px-8 text-center">
                  <img
                    src="/images/logo/revox/revox-main-logo-white.png"
                    alt="REVOX Logo"
                    className="h-11 sm:h-14 md:h-16 w-auto object-contain drop-shadow-[0_10px_28px_rgba(0,0,0,0.75)] select-none"
                  />
                  <div className="w-12 h-[2px] bg-revox-red my-4 rounded-full shadow-[0_0_12px_rgba(201,31,44,0.8)]" />
                  <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.26em] text-white/90">
                    Automotive Interior Coatings
                  </p>
                  <p className="mt-2 text-xs text-white/65 tracking-wide font-medium">
                    Sơn nhựa &amp; sơn da nội thất ô tô chuẩn OEM
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. ĐỊNH VỊ — Không chỉ là sơn. Đó là một giải pháp phục hồi. */}
      <section className="py-16 sm:py-20 bg-[#F5F5F5] border-t border-b border-revox-neutral-border/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 items-center">
            {/* Left Column: REVOX Restoration Visual */}
            <Reveal variant="fade-right">
              <div className="rounded-3xl overflow-hidden shadow-xl border border-revox-neutral-border aspect-[4/3] bg-revox-dark group">
                <img
                  src="/images/about/revox-solution-hero.jpg"
                  alt="Định vị thương hiệu REVOX - Giải pháp phục hồi nội thất ô tô"
                  className="w-full h-full object-cover object-[50%_25%] group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
              </div>
            </Reveal>

            {/* Right Column: Positioning Copy + 01 / 02 / 03 */}
            <Reveal variant="fade-left" delay={120}>
              <h2 className="text-3xl md:text-4xl font-extrabold text-revox-dark tracking-tight leading-tight mb-5">
                Không chỉ là sơn. Đó là một giải pháp phục hồi.
              </h2>
              <p className="text-revox-neutral-dark text-base sm:text-lg leading-relaxed mb-8">
                REVOX không tập trung đơn thuần vào việc cung cấp một sản phẩm sơn. Mục tiêu là xây dựng một hệ sinh thái giúp người thi công có thể tiếp cận sản phẩm, vật tư, kỹ thuật và giải pháp phù hợp trong quá trình phục hồi nội thất ô tô.
              </p>

              <div className="space-y-4">
                {positioningPoints.map((pt) => (
                  <div key={pt.num} className="flex gap-4 items-start">
                    <span className="text-revox-red font-black text-xl font-heading leading-snug shrink-0">
                      {pt.num}
                    </span>
                    <div>
                      <p className="font-bold text-revox-dark text-base">{pt.title}</p>
                      <p className="text-revox-neutral-dark text-sm mt-0.5 leading-relaxed">
                        {pt.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. HỆ SINH THÁI — Một hệ sinh thái cho ngành phục hồi nội thất ô tô */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal variant="fade-up">
            <h2 className="text-3xl md:text-4xl font-extrabold text-revox-dark tracking-tight mb-4">
              Một hệ sinh thái cho ngành phục hồi nội thất ô tô
            </h2>
            <p className="text-revox-neutral-dark text-base sm:text-lg max-w-2xl mx-auto mb-12">
              REVOX phát triển nhiều nhóm giải pháp để đáp ứng các nhu cầu khác nhau của đối tác.
            </p>
          </Reveal>

          <StaggerContainer staggerDelay={100} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
            {ecosystemItems.map((item) => (
              <Link
                key={item.title}
                to={item.link}
                className="group bg-[#F5F5F5] rounded-2xl overflow-hidden border border-revox-neutral-border hover:border-revox-red hover:-translate-y-1.5 hover:shadow-card-hover transition-all duration-300 flex flex-col"
              >
                <div className="h-44 overflow-hidden bg-revox-dark">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-bold text-revox-dark text-base mb-2 group-hover:text-revox-red transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-revox-neutral-dark text-sm leading-relaxed flex-1">
                    {item.desc}
                  </p>
                </div>
              </Link>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 5. HỆ THỐNG SẢN PHẨM CHUYÊN DỤNG */}
      <section className="py-16 sm:py-20 bg-[#F5F5F5] border-t border-b border-revox-neutral-border/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 items-center">
            <Reveal variant="fade-right">
              <h2 className="text-3xl md:text-4xl font-extrabold text-revox-dark tracking-tight mb-5">
                Hệ thống sản phẩm chuyên dụng
              </h2>
              <p className="text-revox-neutral-dark text-base sm:text-lg leading-relaxed mb-6">
                Danh mục sản phẩm REVOX được phát triển xoay quanh các công đoạn xử lý, phục hồi và bảo vệ bề mặt nội thất ô tô.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {productTags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-white rounded-xl px-4 py-2.5 text-sm font-semibold text-revox-dark border border-revox-neutral-border/80 shadow-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <Link
                to="/san-pham"
                className="inline-flex items-center gap-2 px-6 py-3.5 mt-7 rounded-xl bg-revox-red hover:bg-revox-dark text-white font-bold text-sm transition-all duration-300 shadow-red-glow hover:-translate-y-0.5"
              >
                <span>Xem toàn bộ sản phẩm</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Reveal>

            <Reveal variant="fade-left" delay={120}>
              <div className="rounded-3xl overflow-hidden shadow-xl border border-revox-neutral-border aspect-[16/10] bg-revox-dark group">
                <img
                  src="/images/solutions/supplies-distribution.jpg"
                  alt="Hệ thống sản phẩm sơn nhựa và sơn da chuyên dụng REVOX"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. REVOX DÀNH CHO AI? (6-column compact icon cards) */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal variant="fade-up">
            <h2 className="text-3xl md:text-4xl font-extrabold text-revox-dark tracking-tight mb-12">
              REVOX dành cho ai?
            </h2>
          </Reveal>

          <StaggerContainer staggerDelay={70} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {targetAudiences.map((aud) => {
              const Icon = aud.icon;
              return (
                <div
                  key={aud.label}
                  className="bg-[#F5F5F5] rounded-2xl p-5 border border-revox-neutral-border hover:border-revox-red hover:-translate-y-1 hover:shadow-card transition-all duration-300 flex flex-col items-center justify-center"
                >
                  <Icon className="w-8 h-8 text-revox-red mb-3" />
                  <p className="font-bold text-revox-dark text-sm">{aud.label}</p>
                </div>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* 7. TRIẾT LÝ — Protection • Restoration • Performance (Dark banner) */}
      <section className="relative py-20 sm:py-24 lg:py-28 overflow-hidden bg-[#09090B]">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{ backgroundImage: "url('/images/solutions/garage-service.jpg')" }}
        />
        <div
          className="absolute inset-0 bg-black/80 backdrop-blur-[2px]"
          style={{
            background:
              'linear-gradient(180deg, rgba(9,9,11,0.82) 0%, rgba(9,9,11,0.76) 50%, rgba(9,9,11,0.86) 100%)'
          }}
        />
        <DarkParticleNetwork density="normal" maxDistance={145} opacity={0.9} />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight mb-12 drop-shadow-sm flex flex-wrap items-center justify-center gap-x-2.5 sm:gap-x-3 gap-y-1">
            <Reveal variant="fade-left" duration={800} as="span" className="inline-block">
              Protection
            </Reveal>
            <Reveal variant="zoom-in" duration={700} delay={120} as="span" className="inline-block text-revox-red">
              •
            </Reveal>
            <Reveal variant="zoom-in" duration={750} delay={150} as="span" className="inline-block">
              Restoration
            </Reveal>
            <Reveal variant="zoom-in" duration={700} delay={120} as="span" className="inline-block text-revox-red">
              •
            </Reveal>
            <Reveal variant="fade-right" duration={800} as="span" className="inline-block">
              Performance
            </Reveal>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {philosophyItems.map((item, idx) => {
              const variant =
                idx === 0 ? 'fade-left' : idx === 2 ? 'fade-right' : 'zoom-in';
              const delay = idx === 1 ? 220 : 120;
              return (
                <Reveal
                  key={item.title}
                  variant={variant}
                  delay={delay}
                  duration={850}
                  className="px-2"
                >
                  <p className="text-5xl font-black text-revox-red mb-3 font-heading drop-shadow-sm">
                    {item.letter}
                  </p>
                  <p className="text-xl font-bold mb-2 text-white">{item.title}</p>
                  <p className="text-white/85 text-sm leading-relaxed">{item.desc}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. CAM KẾT CỦA REVOX (4 compact icon cards) */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal variant="fade-up">
            <h2 className="text-3xl md:text-4xl font-extrabold text-revox-dark tracking-tight mb-12">
              Cam kết của REVOX
            </h2>
          </Reveal>

          <StaggerContainer staggerDelay={90} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {commitments.map((com) => {
              const Icon = com.icon;
              return (
                <div
                  key={com.label}
                  className="bg-[#F5F5F5] rounded-2xl p-6 border border-revox-neutral-border hover:border-revox-red hover:-translate-y-1 hover:shadow-card transition-all duration-300 flex flex-col items-center justify-center"
                >
                  <Icon className="w-8 h-8 text-revox-red mb-3" />
                  <p className="font-bold text-revox-dark text-sm sm:text-base">{com.label}</p>
                </div>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* 9. HÌNH ẢNH THỰC TẾ — REVOX trong thực tế (3x2 Square Grid) */}
      <section className="py-16 sm:py-20 bg-[#F5F5F5] border-t border-b border-revox-neutral-border/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal variant="fade-up">
            <h2 className="text-3xl md:text-4xl font-extrabold text-revox-dark tracking-tight mb-12">
              REVOX trong thực tế
            </h2>
          </Reveal>

          <StaggerContainer staggerDelay={70} className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryImages.map((img, i) => (
              <div
                key={i}
                className="rounded-2xl overflow-hidden border border-revox-neutral-border bg-white group shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Mobile-Only: Quy trình 4 bước SOP & Cẩm nang kỹ thuật (moved from HomePage on mobile) */}
      <div className="sm:hidden">
        <ProcessTimeline />
        <KnowledgePreview />
      </div>

      {/* 10. QUY TRÌNH — Từ sản phẩm đến kết quả hoàn thiện (Desktop preserved) */}
      <section className="hidden sm:block py-16 sm:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal variant="fade-up">
            <h2 className="text-3xl md:text-4xl font-extrabold text-revox-dark tracking-tight mb-12">
              Từ sản phẩm đến kết quả hoàn thiện
            </h2>
          </Reveal>

          <StaggerContainer staggerDelay={90} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step) => (
              <div
                key={step.num}
                className="group bg-white rounded-3xl p-4 border border-revox-neutral-border shadow-card hover:shadow-card-hover hover:border-revox-red/50 hover:-translate-y-1.5 transition-all duration-300 flex flex-col items-center"
              >
                <div className="relative aspect-[16/11] w-full rounded-2xl overflow-hidden mb-4 bg-revox-dark">
                  <img
                    src={step.image}
                    alt={step.label}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 w-9 h-9 bg-revox-red rounded-xl flex items-center justify-center text-white font-black text-sm shadow-red-glow">
                    {step.num}
                  </div>
                </div>
                <p className="font-bold text-revox-dark text-sm sm:text-base group-hover:text-revox-red transition-colors pb-1">
                  {step.label}
                </p>
              </div>
            ))}
          </StaggerContainer>

          <Reveal variant="fade-up" delay={150}>
            <Link
              to="/giai-phap"
              className="inline-flex items-center gap-2 px-7 py-3.5 mt-10 rounded-xl bg-revox-red hover:bg-revox-dark text-white font-bold text-sm transition-all duration-300 shadow-red-glow hover:-translate-y-0.5"
            >
              <span>Xem quy trình chi tiết</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 11. CÂU HỎI THƯỜNG GẶP (8 concise FAQs) */}
      <section className="py-16 sm:py-20 bg-[#F5F5F5] border-t border-revox-neutral-border/60">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal variant="fade-up">
            <h2 className="text-3xl md:text-4xl font-extrabold text-revox-dark tracking-tight text-center mb-12">
              Câu hỏi thường gặp
            </h2>
          </Reveal>

          <div className="space-y-3">
            {aboutFaqs.map((faq, index) => (
              <details
                key={index}
                className="group bg-white rounded-2xl p-5 border border-revox-neutral-border shadow-sm [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex items-center justify-between gap-4 font-bold text-revox-dark text-sm sm:text-base cursor-pointer group-open:text-revox-red transition-colors">
                  <span>{faq.question}</span>
                  <ChevronDown className="w-4 h-4 shrink-0 text-revox-neutral-dark group-open:rotate-180 group-open:text-revox-red transition-transform" />
                </summary>
                <p className="text-revox-neutral-dark text-sm mt-3 pt-3 border-t border-revox-neutral-border/60 leading-relaxed">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
