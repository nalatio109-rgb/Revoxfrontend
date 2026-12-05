import React from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { articlesData, workDocCards } from '../../data/articlesData';
import { Reveal, StaggerContainer } from '../../components/common/Reveal';
import { DarkParticleNetwork } from '../../components/common/DarkParticleNetwork';
import { Calendar, Clock, ArrowRight, FileText, BookOpen } from 'lucide-react';

export const KnowledgePage = () => {
  return (
    <div className="animate-fade-in pb-20">

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-3 pb-1">
        <Breadcrumb items={[{ label: 'Kiến thức & Tài liệu' }]} className="mb-0" />
      </div>

      {/* Main Content Section */}
      <section className="pt-4 sm:pt-6 pb-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* 1. Bài viết theo nhu cầu (Articles) */}
          <div className="mb-14 sm:mb-16">
            <Reveal variant="fade-up" duration={700}>
              <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-[#0B0D11] text-white px-5 py-6 sm:px-10 sm:py-10 mb-7 sm:mb-10 shadow-xl border border-white/10">
                <div className="absolute inset-0 bg-tech-grid-dark opacity-55 pointer-events-none" />
                <DarkParticleNetwork density="low" maxDistance={130} opacity={0.75} />
                <div className="absolute -top-16 -right-16 w-64 h-64 bg-revox-red/20 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute left-0 top-6 bottom-6 w-1 bg-gradient-to-b from-revox-red via-revox-red/70 to-transparent rounded-r-full pointer-events-none" />

                <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
                  <div className="max-w-2xl">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-revox-red/15 border border-revox-red/35 text-revox-red text-[10.5px] sm:text-xs font-bold uppercase tracking-[0.16em]">
                      <span className="w-1.5 h-1.5 rounded-full bg-revox-red animate-pulse" />
                      KIẾN THỨC CHUYÊN SÂU
                    </span>

                    <h1 className="text-[24px] sm:text-4xl lg:text-[42px] font-black text-white tracking-tight leading-tight mt-3">
                      Kinh Nghiệm &amp;{' '}
                      <span className="text-revox-red">Kỹ Thuật Thi Công</span>
                    </h1>

                    <p className="text-[13px] sm:text-base text-white/75 mt-2.5 sm:mt-3 leading-relaxed">
                      Hướng dẫn thực tế về phục hồi da, sơn nhựa nội thất, đổi màu khoang lái và tối ưu vận hành cho garage.
                    </p>
                  </div>

                  <div className="hidden lg:flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 shrink-0">
                    <div className="w-10 h-10 rounded-xl bg-revox-red/20 border border-revox-red/30 text-revox-red flex items-center justify-center">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-extrabold text-white leading-tight">
                        {articlesData.length} bài viết chuyên sâu
                      </p>
                      <p className="text-[11px] text-white/60 mt-0.5">
                        Chuẩn kỹ thuật REVOX SOP
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Articles Grid */}
            <StaggerContainer
              staggerDelay={80}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {articlesData.map((article) => (
                <article
                  key={article.id}
                  className="group bg-white rounded-3xl border border-revox-neutral-border overflow-hidden shadow-card hover:shadow-card-hover hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <Link to={`/kien-thuc/${article.id}`} className="block relative aspect-[16/10] overflow-hidden bg-revox-light">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = '/images/blog/blog-04.jpg';
                        }}
                      />
                      <div className="absolute top-3 left-3 bg-revox-dark/80 backdrop-blur-md text-white text-[10px] sm:text-[11.5px] font-bold px-2.5 py-1 rounded-md">
                        {article.categoryName}
                      </div>
                    </Link>

                    <div className="p-6">
                      <div className="flex items-center gap-3 text-[11px] sm:text-[12.5px] text-revox-neutral-dark mb-2.5 sm:mb-3">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-revox-red" />
                          {article.publishedAt}
                        </span>
                        <span>·</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-revox-neutral" />
                          {article.readTime}
                        </span>
                      </div>

                      <Link to={`/kien-thuc/${article.id}`}>
                        <h3 className="font-bold text-base sm:text-[18px] text-revox-dark group-hover:text-revox-red transition-colors line-clamp-2 leading-snug sm:leading-[1.4]">
                          {article.title}
                        </h3>
                      </Link>

                      <p className="text-xs sm:text-[14.5px] text-revox-neutral-dark mt-2.5 sm:mt-3 line-clamp-3 leading-relaxed sm:leading-[1.65]">
                        {article.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2 sm:pt-3 border-t border-revox-neutral-border/60 flex items-center justify-between text-xs sm:text-[13.5px]">
                    <span className="text-[11px] sm:text-[12.5px] text-revox-neutral-dark">
                      REVOX Technical
                    </span>
                    <Link
                      to={`/kien-thuc/${article.id}`}
                      className="font-bold text-revox-red hover:underline flex items-center gap-1"
                    >
                      <span>Xem bài viết</span>
                      <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </StaggerContainer>
          </div>

          {/* 2. Tài liệu dùng trong công việc */}
          <div className="pt-10 border-t border-revox-neutral-border">
            <div className="mb-6">
              <span className="text-xs sm:text-[12.5px] font-bold uppercase tracking-wider text-revox-red">CẨM NANG THỰC HÀNH</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-revox-dark mt-1">
                Tài liệu dùng trong công việc
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {workDocCards.map((card, i) => (
                <div key={i} className="p-5 rounded-2xl bg-white border border-revox-neutral-border shadow-sm flex items-start gap-4">
                  <div className="w-9 h-9 rounded-xl bg-revox-light text-revox-red flex items-center justify-center shrink-0 mt-0.5">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm sm:text-[16px] font-bold text-revox-dark">{card.title}</h4>
                    <p className="text-xs sm:text-[14px] text-revox-neutral-dark mt-1 sm:mt-1.5 leading-relaxed sm:leading-[1.6]">{card.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};
