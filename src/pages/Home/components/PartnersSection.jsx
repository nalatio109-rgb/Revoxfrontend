import React from 'react';
import { Star, Quote, Building2, ShieldCheck } from 'lucide-react';
import { SectionHeading } from '../../../components/common/SectionHeading';
import { Reveal, StaggerContainer } from '../../../components/common/Reveal';

export const PartnersSection = () => {
  const partners = [
    { name: "VietNam Auto Garage Network", city: "Hà Nội", type: "Chuỗi 12 Garage liên kết" },
    { name: "Bavaria German Auto Service", city: "TP. Hồ Chí Minh", type: "Chuyên xe Đức" },
    { name: "Signature Detailing Studio", city: "Đà Nẵng", type: "Chăm sóc xe sang" },
    { name: "Apex Leather Works", city: "Hải Phòng", type: "Xưởng phục hồi nội thất" },
    { name: "Sài Gòn Car Spa Center", city: "TP. Hồ Chí Minh", type: "Detailing cao cấp" },
    { name: "Thăng Long Auto Care", city: "Hà Nội", type: "Dịch vụ đồng sơn & nội thất" }
  ];

  const testimonials = [
    {
      quote: "Trước đây khi xe Mercedes hay Porsche vào xưởng bị dính nhựa táp-lô hoặc rạn da ghế, chúng tôi toàn phải tìm thợ ngoài chắp vá rất rủi ro. Từ khi chuyển giao trọn gói công nghệ và hóa chất REVOX, xưởng đã tự làm chủ 100% dịch vụ, doanh thu mảng nội thất tăng thêm gần 70 triệu mỗi tháng.",
      author: "Anh Trần Quang Huy",
      role: "Giám Đốc Xưởng - Bavaria German Auto Service (TP.HCM)",
      rating: 5,
      carTagged: "Mercedes & Porsche Specialist"
    },
    {
      quote: "Khách hàng đi xe sang cực kỳ khó tính với mùi hóa chất. Sơn da REVOX là dòng sơn gốc nước đầu tiên tại Việt Nam đáp ứng được yêu cầu: hoàn toàn không mùi khó chịu, độ mờ satin đúng chuẩn xe hãng xuất xưởng và sờ vào mềm mịn như da zin nguyên bản.",
      author: "Anh Lê Đình Nam",
      role: "Founder - Signature Detailing Studio (Đà Nẵng)",
      rating: 5,
      carTagged: "Luxury Detailing & Coating"
    }
  ];

  return (
    <section className="py-20 bg-[#F4F5F7] relative border-t border-b border-revox-neutral-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <SectionHeading
          badge="MẠNG LƯỚI ĐỐI TÁC"
          title="Được Tin Dùng Bởi Hơn 500+ Garage &"
          highlight="Detailing Studio Toàn Quốc"
          description="Đồng hành cùng các trung tâm dịch vụ ô tô hàng đầu trong việc nâng cao tiêu chuẩn chất lượng và tối ưu hóa lợi nhuận dịch vụ."
          align="center"
        />

        {/* Partners Grid */}
        <StaggerContainer
          staggerDelay={80}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-16"
        >
          {partners.map((p, index) => (
            <div
              key={index}
              className="bg-white p-4 rounded-2xl border border-revox-neutral-border text-center flex flex-col items-center justify-center min-h-[100px] shadow-sm hover:shadow-card hover:border-revox-red/40 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-8 h-8 rounded-full bg-revox-light flex items-center justify-center mb-2 text-revox-red">
                <Building2 className="w-4 h-4" />
              </div>
              <h4 className="text-xs font-bold text-revox-dark line-clamp-1">{p.name}</h4>
              <span className="text-[10px] text-revox-neutral-dark mt-0.5">{p.city}</span>
            </div>
          ))}
        </StaggerContainer>

        {/* 2 Testimonials Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((t, index) => (
            <Reveal
              key={index}
              variant={index === 0 ? 'fade-right' : 'fade-left'}
              delay={index * 150}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-revox-neutral-border shadow-card relative flex flex-col justify-between hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-500" />
                    ))}
                  </div>
                  <span className="text-[11px] font-bold text-revox-red bg-revox-red-light px-2.5 py-1 rounded-full">
                    {t.carTagged}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-revox-dark/90 leading-relaxed italic mb-6">
                  "{t.quote}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-revox-neutral-border/60">
                <div className="w-10 h-10 rounded-full bg-revox-dark text-white flex items-center justify-center font-bold text-sm">
                  {t.author.charAt(0)}
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-revox-dark">{t.author}</h4>
                  <p className="text-[11px] text-revox-neutral-dark">{t.role}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
};
