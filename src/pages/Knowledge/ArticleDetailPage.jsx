import React from 'react';
import { useParams, Link, useOutletContext } from 'react-router-dom';
import { articlesData } from '../../data/articlesData';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { Badge } from '../../components/common/Badge';
import { 
  Calendar, 
  Clock, 
  Eye, 
  UserCheck, 
  ArrowRight, 
  Share2, 
  BookOpen, 
  PhoneCall, 
  Sparkles,
  List
} from 'lucide-react';

export const ArticleDetailPage = () => {
  const { id } = useParams();
  const { onOpenConsultation } = useOutletContext();

  const article = articlesData.find((a) => a.id === id) || articlesData[0];
  const relatedArticles = articlesData.filter((a) => a.id !== article.id).slice(0, 3);

  return (
    <div className="animate-fade-in pb-20">
      
      {/* Breadcrumb Header */}
      <section className="bg-gradient-to-b from-revox-light/70 to-white py-8 sm:py-10 border-b border-revox-neutral-border/60">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: 'Kiến thức kỹ thuật', href: '/kien-thuc' },
              { label: article.categoryName || 'Bài viết', href: `/kien-thuc?cat=${article.category}` },
              { label: article.title }
            ]}
          />

          <div className="space-y-4">
            <span className="text-xs sm:text-[12.5px] font-bold text-revox-red uppercase tracking-wider bg-revox-red-light px-3 py-1 rounded-full border border-revox-red/20 inline-block">
              {article.categoryName}
            </span>

            <h1 className="text-2xl sm:text-[32px] lg:text-[38px] font-black sm:font-extrabold text-revox-dark leading-tight sm:leading-[1.25] sm:tracking-[-0.02em]">
              {article.title}
            </h1>

            {/* Metadata Bar */}
            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-[13.5px] text-revox-neutral-dark pt-3 border-t border-revox-neutral-border/60">
              <div className="flex items-center gap-2">
                <img
                  src={article.author.avatar}
                  alt={article.author.name}
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover border border-revox-neutral-border"
                />
                <span className="font-bold text-revox-dark">{article.author.name}</span>
                <span className="text-revox-neutral">({article.author.role})</span>
              </div>
              <span>·</span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-revox-red" />
                {article.publishedAt}
              </span>
              <span>·</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-revox-neutral" />
                {article.readTime}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-10 sm:py-12 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Featured Image */}
          <div className="rounded-3xl overflow-hidden shadow-card border border-revox-neutral-border mb-10 aspect-[16/9]">
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Table of Contents (Mục lục bài viết) */}
          {article.toc && article.toc.length > 0 && (
            <div className="bg-revox-light p-6 sm:p-7 rounded-3xl border border-revox-neutral-border mb-10">
              <div className="flex items-center gap-2 font-bold text-sm sm:text-base text-revox-dark mb-3">
                <List className="w-4 h-4 text-revox-red" />
                <span>Mục Lục Nội Dung Bài Viết:</span>
              </div>
              <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-[15px] sm:leading-relaxed">
                {article.toc.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="text-revox-neutral-dark hover:text-revox-red hover:underline transition-colors block py-0.5"
                    >
                      {item.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Rich Content Article HTML */}
          <div
            className="revox-article max-w-none text-revox-dark/90 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: article.contentHtml }}
          />

          {/* Author Box */}
          <div className="mt-14 p-6 rounded-3xl bg-revox-light border border-revox-neutral-border flex items-center gap-4">
            <img
              src={article.author.avatar}
              alt={article.author.name}
              className="w-16 h-16 rounded-2xl object-cover border-2 border-white shadow-md shrink-0"
            />
            <div className="space-y-1">
              <span className="text-[10px] sm:text-[11px] uppercase tracking-wider font-bold text-revox-red">Chuyên gia tác giả:</span>
              <h4 className="text-base sm:text-lg font-bold text-revox-dark">{article.author.name}</h4>
              <p className="text-xs sm:text-[14.5px] text-revox-neutral-dark leading-relaxed">
                {article.author.role}. Hơn 10 năm kinh nghiệm nghiên cứu vật liệu phục hồi da và chuyển giao quy trình cho hơn 300 xưởng dịch vụ trên cả nước.
              </p>
            </div>
          </div>

          {/* Fast Consultation Trigger */}
          <div className="mt-10 p-6 sm:p-8 rounded-3xl bg-revox-dark text-white text-center space-y-4">
            <h3 className="text-xl sm:text-2xl font-bold">Bạn Gặp Thắc Mắc Kỹ Thuật Khi Đọc Bài Viết Này?</h3>
            <p className="text-xs sm:text-[15px] sm:leading-relaxed text-revox-neutral max-w-md sm:max-w-lg mx-auto">
              Đội ngũ kỹ sư REVOX sẵn sàng giải đáp và hướng dẫn chi tiết quy trình xử lý thực tế cho trường hợp cụ thể của xưởng bạn.
            </p>
            <button
              type="button"
              onClick={() => onOpenConsultation({ name: `Tư vấn về bài viết: ${article.title}` })}
              className="px-6 sm:px-7 py-3 sm:py-3.5 rounded-full text-xs sm:text-sm font-bold text-white bg-revox-red hover:bg-revox-red-hover transition-colors shadow-red-glow"
            >
              Đặt câu hỏi cho kỹ sư REVOX
            </button>
          </div>

        </div>
      </section>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="py-16 bg-revox-light/40 border-t border-revox-neutral-border/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h3 className="text-2xl sm:text-[28px] font-bold text-revox-dark mb-8">
              Bài Viết Kỹ Thuật Cùng Chủ Đề
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedArticles.map((rel) => (
                <div key={rel.id} className="bg-white p-6 rounded-3xl border border-revox-neutral-border shadow-card flex flex-col justify-between">
                  <div>
                    <div className="aspect-[16/10] rounded-2xl overflow-hidden mb-4 bg-revox-light">
                      <img src={rel.image} alt={rel.title} className="w-full h-full object-cover" />
                    </div>
                    <span className="text-[11px] sm:text-[12.5px] text-revox-neutral-dark">{rel.publishedAt}</span>
                    <h4 className="text-sm sm:text-[17px] font-bold text-revox-dark mt-1 line-clamp-2 leading-snug">{rel.title}</h4>
                    <p className="text-xs sm:text-[14px] sm:leading-relaxed text-revox-neutral-dark mt-2 line-clamp-2">{rel.summary}</p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-revox-neutral-border/60">
                    <Link
                      to={`/kien-thuc/${rel.id}`}
                      className="text-xs sm:text-[13.5px] font-bold text-revox-red hover:underline flex items-center gap-1"
                    >
                      <span>Đọc bài viết</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

    </div>
  );
};

