import React from 'react';
import { Droplets, Sparkles, ShieldCheck, SunMedium, Activity, Check } from 'lucide-react';
import { Badge } from '../../../components/common/Badge';
import { Reveal, StaggerContainer } from '../../../components/common/Reveal';

export const ProductHighlights = () => {
  const highlights = [
    {
      icon: Droplets,
      title: "Hệ sơn gốc nước Water-based Polyurethane chuẩn OEM",
      desc: "Loại bỏ hoàn toàn gốc dầu độc hại. Không mùi hắc trong cabin xe kín, chỉ số VOC đạt tiêu chuẩn khắt khe của ngành công nghiệp ô tô châu Âu."
    },
    {
      icon: Activity,
      title: "Độ đàn hồi co giãn đạt > 350% theo nếp gập da",
      desc: "Màng sơn dẻo dai uốn lượn tự nhiên theo đệm mút ghế khi người ngồi đè lên. Thử nghiệm chịu ma sát Martindale vượt trên 50.000 chu kỳ mà không mòn phai."
    },
    {
      icon: Sparkles,
      title: "Giữ nguyên độ thở và cảm giác sờ êm ái tự nhiên",
      desc: "Không làm chai cứng hay bết dính bề mặt da. Công nghệ vi hạt thẩm thấu giữ trọn độ thoáng khí của các lỗ chân lông da Nappa."
    },
    {
      icon: SunMedium,
      title: "Kháng tia cực tím UV và nhiệt độ mùa hè lên đến 85°C",
      desc: "Tích hợp chất hấp thụ tia UV ngăn chặn hiện tượng bạc màu, ố vàng và khô giòn da khi xe thường xuyên phơi nắng nhiệt đới."
    },
    {
      icon: ShieldCheck,
      title: "Công thức đặc trị dứt điểm chảy dính nhựa táp-lô",
      desc: "Phân rã lớp cao su non lão hóa và tái tạo bề mặt hạt sần OEM nhiệt rắn, cam kết vĩnh viễn không bao giờ tái phát tình trạng bết dính nhớp tay."
    }
  ];

  return (
    <section className="py-20 lg:py-28 bg-[#F4F5F7] relative border-t border-b border-revox-neutral-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column (5 cols): Product & Material Visuals */}
          <div className="lg:col-span-5 space-y-4">
            <Reveal variant="fade-right" duration={800}>
              <div className="relative rounded-3xl overflow-hidden shadow-card border border-revox-neutral-border aspect-[4/5] bg-revox-dark">
                <img
                  src="/images/home/tech-rd-lab.jpg"
                  alt="Kiểm nghiệm độ đàn hồi và công thức sơn gốc nước Polyurethane REVOX trên da Nappa chuẩn OEM"
                  className="w-full h-full object-cover object-top"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = '/images/home/finish3-640.webp';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-revox-dark/80 via-transparent to-transparent" />

                {/* Floating specs badge */}
                <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-white/40 shadow-lg text-revox-dark">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-revox-red uppercase tracking-wider font-heading">
                      Kiểm Nghiệm Độ Bền
                    </span>
                    <span className="text-[11px] font-semibold text-green-700 bg-green-100 px-2 py-0.5 rounded-full font-heading">
                      Đạt chuẩn Đức
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs pt-1 border-t border-revox-neutral-border/60">
                    <div>
                      <span className="text-revox-neutral-dark block text-[10px]">Co giãn:</span>
                      <strong className="text-revox-dark font-black font-heading">&gt; 350% DIN ISO</strong>
                    </div>
                    <div>
                      <span className="text-revox-neutral-dark block text-[10px]">Độ mài mòn:</span>
                      <strong className="text-revox-dark font-black font-heading">50.000+ Cycles</strong>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column (7 cols): List of advantages with icons */}
          <div className="lg:col-span-7 space-y-6">
            <Reveal variant="fade-left" delay={100}>
              <Badge variant="primary" className="mb-3">
                TIÊU CHUẨN KỸ THUẬT VƯỢT TRỘI
              </Badge>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-revox-dark tracking-tight leading-tight">
                Ưu Thế Công Nghệ Định Hình Chuẩn Mực Mới Cho Nội Thất Ô Tô
              </h2>
              <p className="mt-3 text-base sm:text-lg text-revox-neutral-dark leading-relaxed font-normal">
                Mỗi công thức sản phẩm REVOX là kết quả của nhiều năm nghiên cứu chuyên sâu về tương tác giữa vật liệu polymer và cốt da tự nhiên trên các dòng xe cao cấp.
              </p>
            </Reveal>

            {/* Advantages List */}
            <StaggerContainer staggerDelay={120} className="space-y-4 pt-2">
              {highlights.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-revox-neutral-border hover:border-revox-red/40 hover:shadow-card transition-all duration-200"
                  >
                    <div className="w-10 h-10 rounded-xl bg-revox-red-light text-revox-red flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-heading text-sm sm:text-[15px] font-bold text-revox-dark tracking-tight">
                        {item.title}
                      </h4>
                      <p className="text-xs sm:text-[13px] text-revox-neutral-dark mt-1 leading-relaxed font-normal">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </StaggerContainer>

          </div>

        </div>
      </div>
    </section>
  );
};
