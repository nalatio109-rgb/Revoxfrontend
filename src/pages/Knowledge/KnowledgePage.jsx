import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { Badge } from '../../components/common/Badge';
import { articlesData, articleCategories, documentSections, workDocCards } from '../../data/articlesData';
import { Reveal, StaggerContainer } from '../../components/common/Reveal';
import { Calendar, Clock, ArrowRight, BookOpen, Search, FileText, Layers, Wrench, Award, CheckCircle2 } from 'lucide-react';

export const KnowledgePage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredArticles = articlesData.filter((art) => {
    const matchCat = selectedCategory === 'all' || art.category === selectedCategory;
    const matchSearch = !searchQuery.trim() || 
      art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="animate-fade-in pb-20">
      
      {/* Page Header */}
      <section className="bg-gradient-to-b from-revox-light/70 to-white pt-4 sm:pt-6 pb-10 sm:pb-12 border-b border-revox-neutral-border/60 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Kiến thức & Tài liệu' }]} className="mb-4" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column */}
            <Reveal variant="fade-left" duration={850} className="lg:col-span-6 space-y-5">
              <div>
                <Badge variant="primary" className="mb-3">
                  TÀI LIỆU & KIẾN THỨC REVOX
                </Badge>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-revox-dark tracking-tight leading-tight">
                  <span className="block">Tìm hiểu ngành.</span>
                  <span className="block text-revox-red mt-1.5 sm:mt-2.5">Chọn đúng tài liệu.</span>
                </h1>
                <p className="mt-4 text-base sm:text-lg text-revox-neutral-dark leading-relaxed">
                  Tổng hợp kiến thức thực tế, catalogue vật tư, quy trình chuẩn hóa và cẩm nang kỹ thuật cho thợ thi công và chủ garage.
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-1">
                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-revox-neutral-border shadow-sm text-xs font-semibold text-revox-dark">
                  <BookOpen className="w-4 h-4 text-revox-red" />
                  <span>Cẩm nang SOP chuẩn xưởng</span>
                </div>
                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-revox-neutral-border shadow-sm text-xs font-semibold text-revox-dark">
                  <FileText className="w-4 h-4 text-revox-red" />
                  <span>Tài liệu SDS & bảng màu</span>
                </div>
                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-revox-neutral-border shadow-sm text-xs font-semibold text-revox-dark">
                  <Wrench className="w-4 h-4 text-revox-red" />
                  <span>Kinh nghiệm thi công thực tế</span>
                </div>
              </div>
            </Reveal>

            {/* Right Column: Visual Showcase */}
            <Reveal variant="fade-right" delay={100} duration={850} className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden shadow-xl border border-revox-neutral-border bg-revox-dark aspect-[16/10] group">
                <img
                  src="/images/home/tech-rd-lab.jpg"
                  alt="Phòng kỹ thuật và tài liệu nghiên cứu sơn nội thất ô tô REVOX"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 via-black/30 to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-white text-xs font-bold">
                    <span className="w-2 h-2 rounded-full bg-revox-red" />
                    Thư viện kỹ thuật REVOX
                  </span>
                  <Link
                    to="/lien-he"
                    className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-revox-red hover:bg-revox-red-hover text-white text-xs font-bold shadow-red-glow transition-all shrink-0"
                  >
                    <span>Nhận bộ tài liệu</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 1. Core Document Sections (from sample_blog.html) */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {documentSections.map((doc, idx) => (
              <div
                key={doc.id}
                className="bg-revox-light p-6 sm:p-7 rounded-3xl border border-revox-neutral-border shadow-card hover:-translate-y-1.5 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-2xl bg-white text-revox-red flex items-center justify-center font-bold text-sm shadow-sm mb-4">
                    0{idx + 1}
                  </div>
                  <h3 className="text-lg font-bold text-revox-dark mb-2">{doc.title}</h3>
                  <p className="text-xs text-revox-neutral-dark leading-relaxed mb-4">{doc.desc}</p>
                </div>
                <Link
                  to="/lien-he"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-revox-red hover:underline pt-2 border-t border-revox-neutral-border/60"
                >
                  <span>{doc.linkText}</span>
                </Link>
              </div>
            ))}
          </div>

          {/* 2. Tài liệu dùng trong công việc */}
          <div className="mb-16">
            <div className="mb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-revox-red">CẨM NANG THỰC HÀNH</span>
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
                    <h4 className="text-sm font-bold text-revox-dark">{card.title}</h4>
                    <p className="text-xs text-revox-neutral-dark mt-1 leading-relaxed">{card.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 3. Bài viết theo nhu cầu (Articles) */}
          <div className="pt-8 border-t border-revox-neutral-border">
            <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-revox-red">
                  KIẾN THỨC CHUYÊN SÂU
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-revox-dark mt-1">
                  Kinh Nghiệm &amp; Kỹ Thuật Thi Công
                </h2>
                <p className="text-xs sm:text-sm text-revox-neutral-dark mt-1.5 max-w-xl">
                  Hướng dẫn thực tế về phục hồi da, sơn nhựa nội thất, đổi màu khoang lái và tối ưu vận hành cho garage.
                </p>
              </div>

              {/* Search Bar */}
              <div className="relative w-full md:w-72">
                <Search className="w-4 h-4 text-revox-neutral-dark absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm bài viết..."
                  className="w-full pl-9 pr-4 py-2 rounded-xl bg-revox-light border border-revox-neutral-border text-xs focus:outline-none focus:border-revox-red"
                />
              </div>
            </div>

            {/* Category Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-4 mb-8 no-scrollbar">
              {articleCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${
                    selectedCategory === cat.id
                      ? 'bg-revox-red text-white'
                      : 'bg-revox-light text-revox-dark hover:bg-revox-neutral-border/60'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Articles Grid */}
            <StaggerContainer
              key={`${selectedCategory}-${searchQuery}`}
              staggerDelay={80}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredArticles.map((article) => (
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
                      <div className="absolute top-3 left-3 bg-revox-dark/80 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-md">
                        {article.categoryName}
                      </div>
                    </Link>

                    <div className="p-6">
                      <div className="flex items-center gap-3 text-[11px] text-revox-neutral-dark mb-2.5">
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
                        <h3 className="font-bold text-base text-revox-dark group-hover:text-revox-red transition-colors line-clamp-2 leading-snug">
                          {article.title}
                        </h3>
                      </Link>

                      <p className="text-xs text-revox-neutral-dark mt-2.5 line-clamp-3 leading-relaxed">
                        {article.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2 border-t border-revox-neutral-border/60 flex items-center justify-between text-xs">
                    <span className="text-[11px] text-revox-neutral-dark">
                      REVOX Technical
                    </span>
                    <Link
                      to={`/kien-thuc/${article.id}`}
                      className="font-bold text-revox-red hover:underline flex items-center gap-1"
                    >
                      <span>Xem bài viết</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </article>
              ))}
            </StaggerContainer>

          </div>

        </div>
      </section>

    </div>
  );
};
