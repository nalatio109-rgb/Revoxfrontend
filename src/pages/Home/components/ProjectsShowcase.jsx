import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles, Eye } from 'lucide-react';
import { homeShowcaseProjects } from '../../../data/projectsData';
import { BeforeAfterSlider } from '../../../components/common/BeforeAfterSlider';
import { Badge } from '../../../components/common/Badge';
import { Reveal, StaggerContainer } from '../../../components/common/Reveal';
import { DarkParticleNetwork } from '../../../components/common/DarkParticleNetwork';

export const ProjectsShowcase = () => {
  const [filter, setFilter] = useState('all');

  const filteredItems = filter === 'all'
    ? homeShowcaseProjects
    : homeShowcaseProjects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-10 sm:py-20 lg:py-28 bg-[#09090B] text-white relative overflow-hidden">
      {/* Background tech grids, constellation particles & glows */}
      <div className="absolute inset-0 bg-tech-grid-dark opacity-50 pointer-events-none" />
      <DarkParticleNetwork density="normal" maxDistance={150} opacity={0.85} />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-revox-red/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header matching reference */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-6 sm:mb-12">
          <Reveal variant="fade-right" className="max-w-2xl">
            <Badge variant="darkRed" className="mb-2 sm:mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-revox-red animate-pulse" />
              THƯ VIỆN REVOX
            </Badge>
            <h2 className="text-[21px] sm:text-4xl font-extrabold text-white tracking-tight leading-snug sm:leading-tight [text-wrap:normal]">
              Dự án &amp; hình ảnh hoàn thiện.
            </h2>
            <p className="mt-2 sm:mt-3 text-[12.5px] sm:text-base text-revox-neutral leading-relaxed">
              Chín góc nhìn được chọn từ thư viện hình ảnh REVOX. Xem đầy đủ dự án và ảnh liên quan trên trang Dự án.
            </p>
          </Reveal>

          <Reveal variant="fade-left">
            <Link
              to="/du-an"
              className="inline-flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 rounded-full text-[12px] sm:text-xs font-bold text-white bg-revox-red hover:bg-revox-red-hover transition-all duration-300 shadow-red-glow shrink-0 self-start md:self-auto group hover:-translate-y-0.5"
            >
              <span>Xem tất cả dự án</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1.5 transition-transform" />
            </Link>
          </Reveal>
        </div>

        {/* Hero Interactive Case Study with Slider */}
        <Reveal variant="zoom-in" delay={150}>
          <div className="mb-10 sm:mb-14 bg-revox-dark-surface rounded-3xl p-2.5 sm:p-8 border border-white/10 shadow-dark-glow">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-center">
              
              {/* Interactive Before/After Slider (7 cols) */}
              <div className="lg:col-span-7">
                <BeforeAfterSlider
                  beforeImage="/images/projects/bmw-before-red.jpg"
                  afterImage="/images/projects/bmw-after-beige.jpg"
                  beforeLabel="Trước khi làm (Nội thất Đỏ cũ)"
                  afterLabel="Sau đổi màu & phục hồi (Đen & Kem REVOX)"
                  aspectRatio="aspect-[4/3] sm:aspect-[2/1]"
                />
              </div>

              {/* Project Details (5 cols) */}
              <div className="lg:col-span-5 space-y-2.5 sm:space-y-4 px-2.5 pb-3 sm:p-0">
                <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 rounded-full bg-white/10 text-[11px] sm:text-xs font-semibold text-white/90 border border-white/15">
                  <Sparkles className="w-3.5 h-3.5 text-revox-red" />
                  <span>Khoang lái tương phản Đen &amp; Kem</span>
                </div>

                <h3 className="text-[17px] sm:text-2xl font-bold text-white leading-snug">
                  Đổi màu và phục hồi chi tiết taplo, tapi cửa &amp; ghế da
                </h3>

                <p className="text-[12.5px] sm:text-sm text-revox-neutral leading-relaxed">
                  Bảo toàn 100% vân hạt da bò và đường may zin, khắc phục triệt để hiện tượng nứt rạn mép ghế và bạc màu vô lăng.
                </p>

                <div className="pt-1 sm:pt-2">
                  <Link
                    to="/du-an"
                    className="inline-flex items-center gap-2 text-[12px] sm:text-xs font-bold text-white bg-revox-red hover:bg-revox-red-hover px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl transition-all duration-300 shadow-sm hover:shadow-red-glow hover:-translate-y-0.5"
                  >
                    <span>Khám phá thư viện dự án</span>
                    <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </Reveal>

        {/* 9 Projects Grid */}
        <StaggerContainer
          staggerDelay={80}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {homeShowcaseProjects.map((item) => (
            <article
              key={item.id}
              className="bg-revox-dark-surface rounded-2xl overflow-hidden border border-white/10 group hover:border-revox-red/50 transition-all duration-300 flex flex-col hover:-translate-y-1.5"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-black/40">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = '/images/gia-cong/before-after-01.jpg';
                  }}
                />
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Eye className="w-4 h-4" />
                </div>
                <div className="absolute bottom-3 left-3">
                  <span className="text-[11px] font-semibold bg-revox-red/90 text-white px-2.5 py-0.5 rounded-md backdrop-blur-sm">
                    {item.categoryName}
                  </span>
                </div>
              </div>

              <div className="p-3.5 sm:p-5 flex flex-col flex-1">
                <h3 className="font-sans sm:font-heading font-semibold sm:font-bold text-[14.5px] sm:text-base text-white group-hover:text-revox-red transition-colors mb-1 sm:mb-1.5">
                  {item.title}
                </h3>
                <p className="text-[12px] sm:text-xs text-revox-neutral line-clamp-2 leading-relaxed flex-1">
                  {item.desc}
                </p>
                <div className="mt-3 sm:mt-4 pt-2.5 sm:pt-3 border-t border-white/10 flex items-center justify-between text-[12px] sm:text-xs font-semibold text-revox-red group-hover:text-white transition-colors">
                  <Link to="/du-an" className="inline-flex items-center gap-1">
                    <span>Xem dự án</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </StaggerContainer>

      </div>
    </section>
  );
};
