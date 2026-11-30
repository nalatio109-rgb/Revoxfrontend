import React, { useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { SectionHeading } from '../../components/common/SectionHeading';
import { Reveal, StaggerContainer } from '../../components/common/Reveal';
import { ShieldCheck, Target, Award, Sparkles, CheckCircle2, ArrowRight, PhoneCall, Layers, Wrench, Package, GraduationCap, Palette, HelpCircle } from 'lucide-react';
import { companyInfo } from '../../data/companyInfo';
import { faqData } from '../../data/faqData';

export const AboutPage = () => {
  const { onOpenConsultation } = useOutletContext();

  const ecosystemItems = [
    {
      title: "Dịch vụ sơn nội thất cho Garage & Đối tác",
      desc: "Thi công sơn nhựa, sơn da và màu sắc theo nhu cầu của garage và đối tác chuyên nghiệp.",
      icon: Wrench,
      image: "/images/fanpage/giai_phap_16.jpg",
      link: "/giai-phap#gia-cong-son"
    },
    {
      title: "Phân phối vật tư chuyên dụng",
      desc: "Cung cấp đầy đủ 47+ mã sản phẩm, sơn và phụ kiện thi công nội thất chuẩn OEM.",
      icon: Package,
      image: "/images/fanpage/test_son_21.jpg",
      link: "/san-pham"
    },
    {
      title: "Đào tạo thực hành thực chiến",
      desc: "Chương trình đào tạo nghề sơn & phục hồi nội thất ô tô thực chiến trực tiếp tại xưởng.",
      icon: GraduationCap,
      image: "/images/fanpage/quy_trinh_4_buoc_15.jpg",
      link: "/giai-phap#dao-tao"
    },
    {
      title: "Đổi màu nội thất ô tô",
      desc: "Giải pháp đổi màu và tái tạo bề mặt taplo, tapi cửa, yên ngựa và ghế da theo yêu cầu.",
      icon: Palette,
      image: "/images/fanpage/bang_mau_9.jpg",
      link: "/giai-phap#doi-mau"
    }
  ];

  const galleryImages = [
    '/images/fanpage/hop_tac_1.jpg',
    '/images/fanpage/bang_mau_6.jpg',
    '/images/fanpage/bang_mau_9.jpg',
    '/images/fanpage/quy_trinh_4_buoc_15.jpg',
    '/images/real/IMG_2146.WEBP',
    '/images/real/IMG_2147.WEBP',
    '/images/real/IMG_2149.WEBP',
    '/images/real/IMG_2150.WEBP',
    '/images/real/IMG_2151.WEBP',
    '/images/real/IMG_2152.WEBP',
    '/images/real/IMG_2153.WEBP',
    '/images/real/IMG_2155.WEBP'
  ];

  const fanpageArticles = [
    {
      title: "Hợp Tác Cùng REVOX - Doanh Thu Tăng Tốc Cho Garage",
      desc: "Giải pháp chuyển giao công nghệ sơn phục hồi nội thất giúp xưởng tăng trưởng lợi nhuận bền vững với chi phí đầu tư ban đầu thấp.",
      tag: "Hợp Tác Kinh Doanh",
      image: "/images/fanpage/hop_tac_1.jpg"
    },
    {
      title: "Một Bảng Màu, Ngàn Phong Cách Cho Không Gian Nội Thất Ô Tô",
      desc: "Hệ thống màu sơn da Nappa đa dạng chuẩn OEM từ đỏ đô sang trọng, nâu da bò, đen satin đến be cao cấp cho mọi dòng xe sang.",
      tag: "Bảng Màu OEM",
      image: "/images/fanpage/bang_mau_6.jpg"
    },
    {
      title: "Sơn Đẹp Như Mới Với Quy Trình Sơn Nhựa Chuẩn 4 Bước",
      desc: "Chi tiết các công đoạn bóc tách keo cao su, kích bám bề mặt nhựa PP/ABS và dập lại vân sần nguyên bản như vừa xuất xưởng.",
      tag: "Kỹ Thuật Thi Công",
      image: "/images/fanpage/quy_trinh_4_buoc_15.jpg"
    },
    {
      title: "Giải Pháp Toàn Diện Phục Hồi & Đổi Màu Nội Thất Ô Tô",
      desc: "Khắc phục triệt để tình trạng da ghế bị rạn nứt chân chim, sờn màu và táp-lô dính chảy bằng công nghệ sơn gốc nước chuyên biệt.",
      tag: "Giải Pháp Kỹ Thuật",
      image: "/images/fanpage/giai_phap_17.jpg"
    },
    {
      title: "Đại Lý Nội Thất Ô Tô: 'Chốt' Gì Để Đón Đầu Xu Hướng?",
      desc: "Phân tích xu hướng cá nhân hóa nội thất xe hơi và cơ hội dẫn đầu thị trường chăm sóc nội thất ô tô trong giai đoạn tới.",
      tag: "Xu Hướng Thị Trường",
      image: "/images/fanpage/dai_ly_20.jpg"
    },
    {
      title: "Đặc Quyền Cho Chủ Xưởng: Test Sơn Trước, Nhập Lô Sau",
      desc: "Chính sách gửi mẫu thử trực tiếp để kỹ thuật viên tự tay trải nghiệm độ bám, độ mờ satin trước khi quyết định hợp tác.",
      tag: "Chính Sách Đối Tác",
      image: "/images/fanpage/test_son_21.jpg"
    }
  ];

  const targetAudiences = [
    { title: "Garage Ô Tô", desc: "Mở rộng dịch vụ sơn và phục hồi nội thất để gia tăng doanh thu trên mỗi lượt xe sửa chữa." },
    { title: "Detailing Studio", desc: "Nâng tầm dịch vụ chăm sóc xe sang, bảo toàn độ mờ satin và chất da zin nguyên bản." },
    { title: "Đơn vị phục hồi xe", desc: "Giải pháp tái tạo diện mạo nội thất xe lướt, xe qua sử dụng với chi phí tối ưu." },
    { title: "Kỹ thuật viên độc lập", desc: "Học nghề bài bản, làm chủ kỹ thuật và trang bị bộ đồ nghề cơ động để tự tin nhận việc." }
  ];

  const brandHeroTabs = [
    {
      id: 'partner',
      label: 'Đội ngũ & Garage',
      badge: 'Chuyên Gia REVOX',
      title: 'Đồng hành cùng +200 xưởng & Garage ô tô',
      desc: 'Tư vấn kỹ thuật và chuyển giao trực tiếp tại garage',
      image: '/images/fanpage/hop_tac_1.jpg'
    },
    {
      id: 'cockpit',
      label: 'Khoang lái xe sang',
      badge: 'Chuẩn Màu OEM',
      title: 'Đổi màu nội thất cao cấp với sơn REVOX',
      desc: 'Sơn nhựa & sơn da Nappa đỏ đô phong cách thể thao',
      image: '/images/fanpage/bang_mau_9.jpg'
    },
    {
      id: 'before_after',
      label: 'Trước & Sau (BMW)',
      badge: 'Before & After',
      title: 'Phục hồi toàn diện nội thất xe sang',
      desc: 'Hình ảnh thực tế thi công hoàn thiện nội thất BMW',
      image: '/images/real/IMG_2149.WEBP'
    },
    {
      id: 'process',
      label: 'Quy trình 4 bước',
      badge: 'Quy Trình Chuẩn',
      title: 'Tiêu chuẩn sơn nhựa nội thất 4 bước khép kín',
      desc: 'Kiểm soát nghiêm ngặt độ bám, màu sắc và vân da',
      image: '/images/fanpage/quy_trinh_4_buoc_15.jpg'
    }
  ];

  const [activeHeroTab, setActiveHeroTab] = useState(0);

  return (
    <div className="animate-fade-in pb-20">
      {/* REVOX là ai? */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column: Image with Quick Switcher */}
            <div className="lg:col-span-6 relative">
              <Reveal variant="fade-right" duration={800}>
                <div>
                  {/* Main Display Frame */}
                  <div className="rounded-3xl overflow-hidden shadow-2xl border border-revox-neutral-border aspect-[4/3] relative bg-revox-dark group">
                    <img
                      key={brandHeroTabs[activeHeroTab].image}
                      src={brandHeroTabs[activeHeroTab].image}
                      alt={brandHeroTabs[activeHeroTab].title}
                      className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = '/images/fanpage/hop_tac_1.jpg';
                      }}
                    />

                    {/* Top Floating Badge */}
                    <div className="absolute top-4 left-4 z-10 bg-revox-dark/85 backdrop-blur-md text-white py-1.5 px-3.5 rounded-full border border-white/20 shadow-lg flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                      <span className="text-xs font-bold tracking-wide">
                        {brandHeroTabs[activeHeroTab].badge}
                      </span>
                    </div>

                    {/* Bottom Info Card */}
                    <div className="absolute bottom-4 left-4 right-4 z-10 bg-revox-dark/90 backdrop-blur-md text-white p-3.5 rounded-2xl border border-white/10 shadow-xl">
                      <div className="flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-revox-red block">
                            REVOX VIỆT NAM • 100% THỰC TẾ
                          </span>
                          <h4 className="text-sm font-bold text-white truncate">
                            {brandHeroTabs[activeHeroTab].title}
                          </h4>
                        </div>
                        <span className="text-[11px] text-revox-neutral shrink-0 hidden sm:inline-block">
                          {activeHeroTab + 1}/{brandHeroTabs.length}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Thumbnail / Tab Switchers */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3">
                    {brandHeroTabs.map((tab, idx) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveHeroTab(idx)}
                        className={`text-left p-2.5 rounded-xl border text-xs transition-all duration-200 cursor-pointer ${
                          activeHeroTab === idx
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

            {/* Right Column: Story */}
            <div className="lg:col-span-6 space-y-5">
              <Reveal variant="fade-left" delay={100}>
                <span className="text-xs font-bold uppercase tracking-wider text-revox-red">
                  TỔNG QUAN THƯƠNG HIỆU
                </span>
                <h2 className="text-3xl font-extrabold text-revox-dark tracking-tight leading-tight">
                  REVOX là ai?
                </h2>
              </Reveal>

              <Reveal variant="fade-left" delay={200}>
                <p className="text-base text-revox-neutral-dark leading-relaxed font-semibold">
                  REVOX — chuyên sơn nhựa và sơn da nội thất ô tô.
                </p>
                <p className="text-sm text-revox-neutral-dark leading-relaxed mt-2">
                  Phát triển sản phẩm và giải pháp phục hồi, tái tạo và bảo vệ bề mặt nội thất, dành cho gara và kỹ thuật viên chuyên nghiệp tại Đà Nẵng và trên toàn quốc.
                </p>
              </Reveal>

              <Reveal variant="fade-left" delay={300}>
                <p className="text-sm text-revox-neutral-dark leading-relaxed">
                  Chúng tôi không tiếp cận theo lối mòn của việc sửa chữa tạm bợ. Mọi sản phẩm từ keo vá, kem bả, lớp lót tăng bám cho đến sơn màu và lớp phủ hoàn thiện đều được nghiên cứu nghiêm ngặt để tương thích với từng loại nhựa kỹ thuật (PP, ABS, POM, PA6) và da ô tô.
                </p>
              </Reveal>

              <Reveal variant="fade-up" delay={400}>
                <div className="pt-2">
                  <div className="p-4 rounded-2xl bg-revox-light border border-revox-neutral-border flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-revox-red text-white flex items-center justify-center font-black text-sm shrink-0 font-mono">
                      OEM
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-revox-dark">Bảo vệ bề mặt nội thất</h4>
                      <p className="text-xs text-revox-neutral-dark">Kéo dài tuổi thọ, chống tia UV và mài mòn theo thời gian.</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Không chỉ là sơn. Đó là một giải pháp phục hồi. */}
      <section className="py-20 bg-revox-light/50 border-t border-b border-revox-neutral-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="TRIẾT LÝ PHÁT TRIỂN"
            title="Không chỉ là sơn."
            highlight="Đó là một giải pháp phục hồi."
            description="REVOX không tập trung đơn thuần vào việc cung cấp một sản phẩm sơn. Mục tiêu là xây dựng một hệ sinh thái giúp người thi công có thể tiếp cận sản phẩm, vật tư, kỹ thuật và giải pháp phù hợp trong quá trình phục hồi nội thất ô tô."
            align="center"
          />

          <StaggerContainer staggerDelay={120} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl border border-revox-neutral-border shadow-card hover:-translate-y-1.5 transition-all">
              <div className="w-12 h-12 rounded-2xl bg-revox-red-light text-revox-red flex items-center justify-center mb-6">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-revox-dark mb-2">Tập trung vào độ bám dính, màu sắc & độ hoàn thiện</h3>
              <p className="text-xs sm:text-sm text-revox-neutral-dark leading-relaxed">
                Độ bám dính chắc chắn trên bề mặt khó sơn, màu sắc chuẩn xác dưới ánh sáng thực tế và độ mờ satin tự nhiên.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-revox-neutral-border shadow-card hover:-translate-y-1.5 transition-all">
              <div className="w-12 h-12 rounded-2xl bg-revox-red-light text-revox-red flex items-center justify-center mb-6">
                <Wrench className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-revox-dark mb-2">Phát triển sản phẩm gắn liền với quy trình thực tế</h3>
              <p className="text-xs sm:text-sm text-revox-neutral-dark leading-relaxed">
                Mỗi sản phẩm đều xuất phát từ chính các khó khăn thực tế mà kỹ thuật viên gặp phải khi thi công trên các dòng xe.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-revox-neutral-border shadow-card hover:-translate-y-1.5 transition-all">
              <div className="w-12 h-12 rounded-2xl bg-revox-red-light text-revox-red flex items-center justify-center mb-6">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-revox-dark mb-2">An toàn sức khỏe trong khoang xe kín</h3>
              <p className="text-xs sm:text-sm text-revox-neutral-dark leading-relaxed">
                Hệ sơn da gốc nước VOC thấp, không chứa dung môi độc hại, an toàn tuyệt đối cho người ngồi trong xe.
              </p>
            </div>
          </StaggerContainer>
        </div>
      </section>

      {/* 4. Một hệ sinh thái cho ngành phục hồi nội thất ô tô */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="HỆ SINH THÁI TOÀN DIỆN"
            title="Một hệ sinh thái cho ngành"
            highlight="phục hồi nội thất ô tô"
            description="REVOX phát triển nhiều nhóm giải pháp để đáp ứng các nhu cầu khác nhau của đối tác."
            align="center"
          />

          <StaggerContainer staggerDelay={120} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ecosystemItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white rounded-3xl border border-revox-neutral-border shadow-card overflow-hidden flex flex-col group hover:-translate-y-1.5 transition-all"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-revox-dark">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3 w-9 h-9 rounded-xl bg-white/90 backdrop-blur-md text-revox-red flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-bold text-base text-revox-dark mb-2 group-hover:text-revox-red transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-revox-neutral-dark leading-relaxed flex-1 mb-4">
                      {item.desc}
                    </p>
                    <Link
                      to={item.link}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-revox-red group-hover:text-revox-dark transition-colors"
                    >
                      <span>Xem chi tiết</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* 5. REVOX dành cho ai? */}
      <section className="py-20 bg-revox-light/50 border-t border-b border-revox-neutral-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="ĐỐI TƯỢNG HƯỚNG TỚI"
            title="REVOX"
            highlight="dành cho ai?"
            description="Giải pháp được thiết kế riêng biệt để hỗ trợ tối đa từng nhóm người dùng trong ngành nội thất ô tô."
            align="center"
          />

          <StaggerContainer staggerDelay={100} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {targetAudiences.map((aud, idx) => (
              <div key={idx} className="bg-white p-6 rounded-3xl border border-revox-neutral-border shadow-card hover:-translate-y-1 transition-all">
                <div className="w-10 h-10 rounded-xl bg-revox-red-light text-revox-red flex items-center justify-center font-bold text-sm mb-4">
                  0{idx + 1}
                </div>
                <h4 className="font-bold text-base text-revox-dark mb-2">{aud.title}</h4>
                <p className="text-xs text-revox-neutral-dark leading-relaxed">{aud.desc}</p>
              </div>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 6. Protection • Restoration • Performance (Ba Trụ Cột) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="TRIẾT LÝ CỐT LÕI"
            title="Protection • Restoration •"
            highlight="Performance"
            description="Ba tiêu chuẩn vàng xuyên suốt quá trình phát triển sản phẩm và ứng dụng kỹ thuật của REVOX."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {companyInfo.corePillars.map((pillar) => (
              <div
                key={pillar.title}
                className="p-8 rounded-3xl bg-white border border-revox-neutral-border shadow-card hover:border-revox-red/40 transition-all"
              >
                <div className="w-12 h-12 rounded-2xl bg-revox-red text-white flex items-center justify-center font-black text-sm mb-6">
                  {pillar.title.charAt(0)}
                </div>
                <h3 className="text-xl font-bold text-revox-dark mb-1">{pillar.title}</h3>
                <h4 className="text-xs font-bold text-revox-red uppercase tracking-wider mb-3">{pillar.subtitle}</h4>
                <p className="text-xs sm:text-sm text-revox-neutral-dark leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Cam kết của REVOX (Nền đen) */}
      <section className="py-20 bg-revox-dark text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-tech-grid-dark opacity-50 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <SectionHeading
            dark
            badge="CAM KẾT CỦA REVOX"
            title="Nguyên Tắc Làm Việc &"
            highlight="Cam Kết Bền Vững"
            description="Sự tin cậy và hiệu quả kinh doanh của đối tác là thước đo thành công của chúng tôi."
            align="center"
          />

          <StaggerContainer staggerDelay={120} className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {companyInfo.commitments.map((com, idx) => (
              <div key={idx} className="bg-revox-dark-surface p-8 rounded-3xl border border-white/10 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-revox-red flex items-center justify-center font-bold text-sm text-white">
                  0{idx + 1}
                </div>
                <h3 className="text-lg font-bold text-white">{com.title}</h3>
                <p className="text-xs text-revox-neutral leading-relaxed">{com.desc}</p>
              </div>
            ))}
          </StaggerContainer>

          {/* Real Gallery from Workshop */}
          <div className="pt-8">
            <h3 className="text-center text-xl font-bold text-white mb-6">
              REVOX trong thực tế
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {galleryImages.map((img, i) => (
                <div key={i} className="aspect-square rounded-2xl overflow-hidden border border-white/10 group">
                  <img
                    src={img}
                    alt={`Thực tế tại xưởng REVOX ${i + 1}`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="mt-14 text-center">
            <button
              type="button"
              onClick={onOpenConsultation}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-sm text-white bg-revox-red hover:bg-revox-red-hover transition-all duration-300 shadow-red-glow hover:shadow-2xl"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Cùng REVOX nâng tầm chất lượng phục hồi nội thất ô tô</span>
            </button>
          </div>

        </div>
      </section>

      {/* 8. Chuyên đề & Định hướng thực tế từ Fanpage */}
      <section className="py-20 bg-revox-light/50 border-b border-revox-neutral-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="KIẾN THỨC THỰC CHIẾN"
            title="Định Hướng Thương Hiệu &"
            highlight="Chuyên Đề Kỹ Thuật REVOX"
            description="Các chuyên đề kỹ thuật, quy trình thực tế và chính sách hợp tác được trích xuất trực tiếp từ các bài viết chuyên sâu của REVOX."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {fanpageArticles.map((art, idx) => (
              <div 
                key={idx}
                className="bg-white rounded-3xl border border-revox-neutral-border shadow-card overflow-hidden flex flex-col group hover:-translate-y-1.5 transition-all duration-300"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-revox-dark">
                  <img
                    src={art.image}
                    alt={art.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-white border border-white/10 uppercase tracking-wider">
                    {art.tag}
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-bold text-base text-revox-dark mb-2.5 group-hover:text-revox-red transition-colors line-clamp-2">
                    {art.title}
                  </h3>
                  <p className="text-xs text-revox-neutral-dark leading-relaxed flex-1 mb-4 line-clamp-3">
                    {art.desc}
                  </p>
                  <Link
                    to="/kien-thuc"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-revox-red group-hover:text-revox-dark transition-colors mt-auto"
                  >
                    <span>Xem nội dung bài viết</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Câu hỏi thường gặp */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="HỎI ĐÁP"
            title="Câu hỏi"
            highlight="thường gặp"
            align="center"
          />

          <div className="space-y-4">
            {faqData.map((faq, index) => (
              <details
                key={index}
                className="group bg-revox-light p-6 rounded-2xl border border-revox-neutral-border [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex items-center justify-between cursor-pointer font-bold text-revox-dark text-base group-open:text-revox-red transition-colors">
                  <span>{faq.question}</span>
                  <span className="ml-4 w-6 h-6 rounded-full bg-white flex items-center justify-center text-xs font-bold group-open:rotate-180 transition-transform">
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

    </div>
  );
};
