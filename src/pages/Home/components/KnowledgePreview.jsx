import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock, BookOpen } from 'lucide-react';
import { articlesData } from '../../../data/articlesData';
import { Badge } from '../../../components/common/Badge';
import { Reveal, StaggerContainer } from '../../../components/common/Reveal';

export const KnowledgePreview = () => {
  const featuredArticle = articlesData[0];
  const sideArticles = articlesData.slice(1, 4);

  return (
    <section className="py-10 sm:py-20 lg:py-28 bg-white relative">
      {/* Mobile-Only Magazine Poster + Horizontal Swipe Strip (< 640px) */}
      <div className="sm:hidden px-4">
        <Reveal variant="fade-up" duration={650}>
          <div className="flex items-end justify-between gap-3 mb-4">
            <div className="min-w-0">
              <span className="text-[10.5px] font-bold uppercase tracking-wider text-revox-red block mb-1">
                Cẩm nang kỹ thuật
              </span>
              <h2 className="text-[21px] font-extrabold text-revox-dark tracking-tight leading-snug [text-wrap:normal]">
                Kiến thức sơn nội thất
              </h2>
            </div>
            <Link
              to="/kien-thuc"
              className="inline-flex items-center gap-1 text-[12.5px] font-bold text-revox-red shrink-0 whitespace-nowrap pb-0.5"
            >
              <span>Tất cả</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </Reveal>

        {/* Featured Article Cinematic Overlay Card */}
        {featuredArticle && (
          <Reveal variant="fade-up" delay={60} duration={700}>
            <Link
              to={`/kien-thuc/${featuredArticle.id}`}
              className="block relative rounded-2xl overflow-hidden aspect-[16/10] bg-revox-dark shadow-md mb-3.5 group"
            >
              <img
                src={featuredArticle.image}
                alt={featuredArticle.title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/35 to-black/10 pointer-events-none" />

              <div className="absolute top-3 left-3">
                <span className="bg-revox-red text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-sm">
                  {featuredArticle.categoryName}
                </span>
              </div>

              <div className="absolute inset-x-0 bottom-0 p-3.5">
                <h3 className="text-[15px] font-bold text-white leading-snug line-clamp-2">
                  {featuredArticle.title}
                </h3>
                <div className="flex items-center justify-between gap-2 mt-1.5 text-[11px] text-white/80">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3 h-3 text-revox-red" />
                    {featuredArticle.readTime}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-white">
                    Đọc ngay <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>
        )}

        {/* Horizontal Swipe Strip for Side Articles */}
        <div className="flex gap-2.5 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-4 px-4 pb-1">
          {sideArticles.map((article) => (
            <Link
              key={article.id}
              to={`/kien-thuc/${article.id}`}
              className="w-[215px] shrink-0 snap-start bg-[#F7F8FA] rounded-2xl overflow-hidden border border-revox-neutral-border/70 flex flex-col active:scale-[0.99] transition-transform"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-revox-light">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="p-2.5 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wide text-revox-red block mb-1">
                    {article.categoryName || 'Kỹ thuật'}
                  </span>
                  <h4 className="text-[13px] font-bold text-revox-dark leading-snug line-clamp-2">
                    {article.title}
                  </h4>
                </div>
                <div className="flex items-center gap-1.5 text-[10.5px] text-revox-neutral-dark mt-2">
                  <Calendar className="w-3 h-3 text-revox-neutral-dark/70" />
                  <span>{article.publishedAt}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Desktop Layout (>= 640px) — 100% Unchanged */}
      <div className="hidden sm:block max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <Reveal variant="fade-right" className="max-w-2xl">
            <Badge variant="primary" className="mb-2.5">
              KIẾN THỨC CHUYÊN NGÀNH
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-revox-dark tracking-tight">
              Cẩm Nang Kỹ Thuật & Giải Pháp Sơn Da Ô Tô
            </h2>
            <p className="mt-3 text-sm sm:text-base text-revox-neutral-dark leading-relaxed">
              Tổng hợp kinh nghiệm thực chiến, công thức pha màu theo mã VIN và hướng dẫn xử lý các ca khó từ chuyên gia R&D của REVOX.
            </p>
          </Reveal>

          <Reveal variant="fade-left">
            <Link
              to="/kien-thuc"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold text-revox-dark bg-revox-light hover:bg-revox-red hover:text-white transition-all duration-300 border border-revox-neutral-border shrink-0 self-start md:self-auto group hover:-translate-y-0.5"
            >
              <span>Xem tất cả bài viết</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </Link>
          </Reveal>
        </div>

        {/* Magazine Layout: 50% Left Featured + Right Side List */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Big Featured Article (6 cols / 50%) */}
          <div className="lg:col-span-6 flex">
            <Reveal variant="fade-right" duration={750} className="w-full flex">
              <Link
                to={`/kien-thuc/${featuredArticle.id}`}
                className="group bg-white rounded-3xl border border-revox-neutral-border overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col w-full hover:-translate-y-1.5"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-revox-dark">
                  <img
                    src={featuredArticle.image}
                    alt={featuredArticle.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-revox-red text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                      {featuredArticle.categoryName}
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center gap-4 text-xs text-revox-neutral-dark mb-3">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-revox-red" />
                        {featuredArticle.publishedAt}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-revox-neutral" />
                        {featuredArticle.readTime}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-revox-dark group-hover:text-revox-red transition-colors leading-snug mb-3">
                      {featuredArticle.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-revox-neutral-dark leading-relaxed line-clamp-3">
                      {featuredArticle.summary}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-revox-neutral-border/60 flex items-center justify-between text-xs font-bold text-revox-red group-hover:translate-x-1.5 transition-transform">
                    <span>Đọc toàn bộ bài viết</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            </Reveal>
          </div>

          {/* Right Side Articles List (6 cols / 50%) */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-4">
            <StaggerContainer staggerDelay={120} className="space-y-4">
              {sideArticles.map((article) => (
                <Link
                  key={article.id}
                  to={`/kien-thuc/${article.id}`}
                  className="group p-5 rounded-2xl bg-white border border-revox-neutral-border hover:border-revox-red/40 hover:shadow-card transition-all duration-300 flex flex-col sm:flex-row gap-5 items-center hover:-translate-y-1"
                >
                  <div className="w-full sm:w-36 h-28 rounded-xl overflow-hidden shrink-0 bg-revox-light relative">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <div className="flex-1 space-y-1.5 w-full">
                    <div className="flex items-center gap-3 text-[11px] text-revox-neutral-dark">
                      <span className="font-semibold text-revox-red">
                        {article.categoryName || 'Kỹ thuật'}
                      </span>
                      <span>·</span>
                      <span>{article.publishedAt}</span>
                    </div>

                    <h4 className="text-sm font-bold text-revox-dark group-hover:text-revox-red transition-colors line-clamp-2 leading-snug">
                      {article.title}
                    </h4>

                    <p className="text-xs text-revox-neutral-dark line-clamp-2 leading-relaxed">
                      {article.summary}
                    </p>
                  </div>
                </Link>
              ))}
            </StaggerContainer>
          </div>

        </div>
      </div>
    </section>
  );
};

