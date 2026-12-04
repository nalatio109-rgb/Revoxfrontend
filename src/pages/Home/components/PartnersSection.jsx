import React, { useState, useEffect } from 'react';
import { Star, Send, CheckCircle2, MessageSquarePlus, X } from 'lucide-react';
import { SectionHeading } from '../../../components/common/SectionHeading';
import { Reveal } from '../../../components/common/Reveal';
import { apiService } from '../../../services/apiService';

const DEFAULT_TESTIMONIALS = [
  {
    id: 'default-1',
    quote: "Trước đây khi xe Mercedes hay Porsche vào xưởng bị dính nhựa táp-lô hoặc rạn da ghế, chúng tôi toàn phải tìm thợ ngoài chắp vá rất rủi ro. Từ khi chuyển giao trọn gói công nghệ và hóa chất REVOX, xưởng đã tự làm chủ 100% dịch vụ, doanh thu mảng nội thất tăng thêm gần 70 triệu mỗi tháng.",
    author: "Anh Trần Quang Huy",
    role: "Giám Đốc Xưởng - Bavaria German Auto Service (TP.HCM)",
    rating: 5,
    carTagged: "Mercedes & Porsche Specialist"
  },
  {
    id: 'default-2',
    quote: "Khách hàng đi xe sang cực kỳ khó tính với mùi hóa chất. Sơn da REVOX là dòng sơn gốc nước đầu tiên tại Việt Nam đáp ứng được yêu cầu: hoàn toàn không mùi khó chịu, độ mờ satin đúng chuẩn xe hãng xuất xưởng và sờ vào mềm mịn như da zin nguyên bản.",
    author: "Anh Lê Đình Nam",
    role: "Founder - Signature Detailing Studio (Đà Nẵng)",
    rating: 5,
    carTagged: "Luxury Detailing & Coating"
  }
];

const RATING_LABELS = {
  1: 'Cần cải thiện',
  2: 'Chưa hài lòng',
  3: 'Bình thường',
  4: 'Rất hài lòng',
  5: 'Tuyệt vời'
};

const REVIEW_TOPICS = [
  'Phục hồi da nội thất',
  'Đổi màu nội thất',
  'Sơn nhựa táp-lô',
  'Vật tư REVOX',
  'Đào tạo & Chuyển giao'
];

export const PartnersSection = () => {
  const [userReviews, setUserReviews] = useState(() => apiService.getReviewsSync());
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [author, setAuthor] = useState('');
  const [role, setRole] = useState('');
  const [carTagged, setCarTagged] = useState(REVIEW_TOPICS[0]);
  const [quote, setQuote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState({ type: '', text: '' });

  useEffect(() => {
    let active = true;
    apiService.getReviews().then((list) => {
      if (active && Array.isArray(list)) {
        setUserReviews(list);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const allTestimonials = [...userReviews, ...DEFAULT_TESTIMONIALS];
  const displayStar = hoverRating || rating;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanAuthor = author.trim();
    const cleanQuote = quote.trim();

    if (cleanAuthor.length < 2) {
      setStatusMsg({ type: 'error', text: 'Vui lòng nhập họ và tên của bạn.' });
      return;
    }
    if (cleanQuote.length < 5) {
      setStatusMsg({ type: 'error', text: 'Vui lòng chia sẻ cảm nhận (tối thiểu 5 ký tự).' });
      return;
    }

    setIsSubmitting(true);
    setStatusMsg({ type: '', text: '' });

    try {
      const res = await apiService.submitReview({
        author: cleanAuthor,
        role: role.trim() || 'Khách hàng REVOX',
        carTagged,
        rating,
        quote: cleanQuote
      });

      if (res.success && res.data) {
        setUserReviews((prev) => [res.data, ...prev.filter((item) => item.id !== res.data.id)]);
        setAuthor('');
        setRole('');
        setQuote('');
        setRating(5);
        setIsFormOpen(false);
        setStatusMsg({
          type: 'success',
          text: res.message || 'Cảm ơn bạn đã gửi đánh giá cho REVOX!'
        });
      } else {
        setStatusMsg({
          type: 'error',
          text: res.error || 'Không thể gửi đánh giá lúc này. Vui lòng thử lại.'
        });
      }
    } catch {
      setStatusMsg({
        type: 'error',
        text: 'Đã có lỗi xảy ra. Vui lòng thử lại sau.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-14 sm:py-20 bg-[#F4F5F7] relative border-t border-b border-revox-neutral-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <SectionHeading
          badge="Ý KIẾN ĐỐI TÁC"
          title="Được Tin Dùng Bởi Hơn 500+ Garage &"
          highlight="Detailing Studio Toàn Quốc"
          description="Đồng hành cùng các trung tâm dịch vụ ô tô hàng đầu trong việc nâng cao tiêu chuẩn chất lượng và tối ưu hóa lợi nhuận dịch vụ."
          align="center"
        />

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8">
          {allTestimonials.map((t, index) => {
            const starCount = Math.min(5, Math.max(1, Number(t.rating) || 5));
            return (
              <Reveal
                key={t.id || index}
                variant={index % 2 === 0 ? 'fade-right' : 'fade-left'}
                delay={(index % 2) * 120}
                className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 border border-revox-neutral-border shadow-card relative flex flex-col justify-between hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3.5 sm:mb-4">
                    <div className="flex items-center gap-0.5 sm:gap-1">
                      {[1, 2, 3, 4, 5].map((starIdx) => (
                        <Star
                          key={starIdx}
                          className={`w-4 h-4 ${
                            starIdx <= starCount
                              ? 'text-amber-500 fill-amber-500'
                              : 'text-slate-200 fill-slate-200'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[11px] font-bold text-revox-red bg-revox-red-light px-2.5 py-1 rounded-full truncate max-w-[60%]">
                      {t.carTagged || 'Khách hàng REVOX'}
                    </span>
                  </div>

                  <p className="text-[13px] sm:text-sm text-revox-dark/90 leading-relaxed italic mb-5 sm:mb-6">
                    "{t.quote}"
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-revox-neutral-border/60">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-revox-dark text-white flex items-center justify-center font-bold text-sm shrink-0 uppercase">
                    {(t.author || 'K').charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-[13.5px] sm:text-sm font-bold text-revox-dark truncate">
                      {t.author}
                    </h4>
                    <p className="text-[11.5px] sm:text-[11px] text-revox-neutral-dark truncate">
                      {t.role || 'Khách hàng REVOX'}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Public Review Trigger & Collapsible Form (Open to Everyone — No Login Required) */}
        <div className="mt-8 sm:mt-10 flex flex-col items-center">
          {!isFormOpen && (
            <div className="flex flex-col items-center gap-3">
              {statusMsg.type === 'success' && statusMsg.text && (
                <p className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-green-50 border border-green-200 text-xs font-semibold text-green-700 animate-fade-in">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{statusMsg.text}</span>
                </p>
              )}

              <button
                type="button"
                onClick={() => {
                  setStatusMsg({ type: '', text: '' });
                  setIsFormOpen(true);
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-bold text-white bg-revox-red hover:bg-revox-red-hover shadow-red-glow hover:-translate-y-0.5 active:scale-95 transition-all cursor-pointer"
              >
                <MessageSquarePlus className="w-4 h-4" />
                <span>Đánh giá của bạn</span>
              </button>
            </div>
          )}

          {isFormOpen && (
            <div className="w-full max-w-3xl mx-auto bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 border border-revox-neutral-border shadow-card animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 sm:pb-5 border-b border-revox-neutral-border/70">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-revox-red-light text-revox-red flex items-center justify-center shrink-0">
                      <MessageSquarePlus className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-heading text-[16px] sm:text-lg font-extrabold text-revox-dark leading-snug">
                        Đánh giá của bạn
                      </h3>
                      <p className="text-[12px] sm:text-xs text-revox-neutral-dark mt-0.5">
                        Chia sẻ trải nghiệm thực tế của bạn về sản phẩm &amp; dịch vụ REVOX (không cần đăng nhập).
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsFormOpen(false)}
                    aria-label="Đóng form đánh giá"
                    className="sm:hidden p-1.5 rounded-full text-revox-neutral-dark hover:text-revox-dark hover:bg-revox-light transition-colors cursor-pointer shrink-0"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Interactive Star Rating Selector + Desktop Close */}
                <div className="flex items-center gap-2 self-start sm:self-center">
                  <div className="flex items-center gap-2 bg-revox-light px-3 py-1.5 rounded-full border border-revox-neutral-border/80">
                    <div className="flex items-center gap-0.5" role="radiogroup" aria-label="Chọn số sao đánh giá">
                      {[1, 2, 3, 4, 5].map((starValue) => (
                        <button
                          key={starValue}
                          type="button"
                          onClick={() => setRating(starValue)}
                          onMouseEnter={() => setHoverRating(starValue)}
                          onMouseLeave={() => setHoverRating(0)}
                          aria-label={`Đánh giá ${starValue} sao`}
                          className="p-0.5 cursor-pointer transition-transform hover:scale-110 active:scale-95"
                        >
                          <Star
                            className={`w-5 h-5 transition-colors ${
                              starValue <= displayStar
                                ? 'text-amber-500 fill-amber-500'
                                : 'text-slate-300 fill-slate-200'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                    <span className="text-[11.5px] font-bold text-revox-dark min-w-[78px]">
                      {RATING_LABELS[displayStar]}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsFormOpen(false)}
                    aria-label="Đóng form đánh giá"
                    className="hidden sm:inline-flex p-2 rounded-full text-revox-neutral-dark hover:text-revox-dark hover:bg-revox-light transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="mt-4 sm:mt-5 space-y-4">
                {/* Quick Topic Pills */}
                <div>
                  <label className="block text-[11.5px] sm:text-xs font-bold text-revox-dark mb-2">
                    Sản phẩm / Dịch vụ đã trải nghiệm
                  </label>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {REVIEW_TOPICS.map((topic) => (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => setCarTagged(topic)}
                        className={`px-3 py-1.5 rounded-full text-[11.5px] sm:text-xs font-semibold border transition-all cursor-pointer ${
                          carTagged === topic
                            ? 'bg-revox-red text-white border-revox-red shadow-sm'
                            : 'bg-revox-light/80 text-revox-dark border-revox-neutral-border hover:border-revox-red/40'
                        }`}
                      >
                        {topic}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name & Role / Car Model */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label htmlFor="review-author" className="block text-[11.5px] sm:text-xs font-bold text-revox-dark mb-1.5">
                      Họ và tên <span className="text-revox-red">*</span>
                    </label>
                    <input
                      id="review-author"
                      type="text"
                      required
                      value={author}
                      onChange={(e) => setAuthor(e.target.value)}
                      placeholder="VD: Anh Nguyễn Minh Tuấn"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-revox-light/60 border border-revox-neutral-border text-sm text-revox-dark placeholder:text-revox-neutral-dark/60 focus:outline-none focus:bg-white focus:border-revox-red transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="review-role" className="block text-[11.5px] sm:text-xs font-bold text-revox-dark mb-1.5">
                      Xưởng / Dòng xe <span className="text-revox-neutral-dark font-normal">(không bắt buộc)</span>
                    </label>
                    <input
                      id="review-role"
                      type="text"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      placeholder="VD: Chủ xe Mercedes C300 / Auto Detailing"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-revox-light/60 border border-revox-neutral-border text-sm text-revox-dark placeholder:text-revox-neutral-dark/60 focus:outline-none focus:bg-white focus:border-revox-red transition-colors"
                    />
                  </div>
                </div>

                {/* Review Content */}
                <div>
                  <label htmlFor="review-quote" className="block text-[11.5px] sm:text-xs font-bold text-revox-dark mb-1.5">
                    Nội dung đánh giá <span className="text-revox-red">*</span>
                  </label>
                  <textarea
                    id="review-quote"
                    rows={3}
                    required
                    value={quote}
                    onChange={(e) => setQuote(e.target.value)}
                    placeholder="Chia sẻ cảm nhận của bạn về chất lượng sơn, độ bám dính, mùi hay dịch vụ hỗ trợ của REVOX..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-revox-light/60 border border-revox-neutral-border text-sm text-revox-dark placeholder:text-revox-neutral-dark/60 focus:outline-none focus:bg-white focus:border-revox-red transition-colors resize-none"
                  />
                </div>

                {/* Status Feedback + Actions */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <div className="min-h-[20px]">
                    {statusMsg.type === 'error' && statusMsg.text && (
                      <p className="text-xs font-semibold text-revox-red">
                        {statusMsg.text}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setIsFormOpen(false)}
                      className="px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-revox-dark bg-revox-light hover:bg-revox-neutral-border/70 transition-colors cursor-pointer"
                    >
                      Hủy
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center gap-2 px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-bold text-white bg-revox-red hover:bg-revox-red-hover shadow-red-glow transition-all active:scale-95 disabled:opacity-60 cursor-pointer shrink-0"
                    >
                      <Send className="w-4 h-4" />
                      <span>{isSubmitting ? 'Đang gửi...' : 'Gửi đánh giá'}</span>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          )}
        </div>

      </div>
    </section>
  );
};
