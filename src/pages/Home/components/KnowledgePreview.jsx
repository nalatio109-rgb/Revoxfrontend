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
    <section className="py-20 lg:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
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
