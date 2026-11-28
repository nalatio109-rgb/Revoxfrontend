import React, { useState, useEffect } from 'react';
import { ShieldCheck, Leaf, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

// Diamond faceted icon matching the diamond badge
const DiamondFacetedIcon = ({ className = "w-6 h-6" }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M6 3h12l4 7-10 11L2 10l4-7z" />
    <path d="M2 10h20" />
    <path d="M10 3l-2 7 4 11 4-11-2-7" />
  </svg>
);

export const RevoxAtmosphereHero = ({ onOpenConsultation }) => {
  // 0: Cockpit (Slide 1), 1: Rear Luxury Cabin (Slide 2)
  const [currentSlide, setCurrentSlide] = useState(0);
  const [touchStartX, setTouchStartX] = useState(null);

  // Auto-slide every 5 seconds reliably between Slide 0 and Slide 1
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 2);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleTouchStart = (e) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;
    if (diff > 50) {
      setCurrentSlide(1);
    } else if (diff < -50) {
      setCurrentSlide(0);
    }
    setTouchStartX(null);
  };

  const handleScrollToProducts = () => {
    const section = document.getElementById('san-pham') || document.getElementById('why-recolor');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    } else if (onOpenConsultation) {
      onOpenConsultation('Khám phá nhóm sơn nội thất REVOX');
    }
  };

  const handleScrollToWhyRecolor = () => {
    const section = document.getElementById('why-recolor');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // -------------------------------------------------------------
  // SLIDE 0: Front Cockpit (Text on Left, Car on Right)
  // -------------------------------------------------------------
  const renderSlide0 = () => (
    <div className="w-full flex-shrink-0 relative flex items-center min-h-[680px] sm:min-h-[760px] lg:min-h-[860px] xl:min-h-screen overflow-hidden">
      {/* Background Image & Vignettes */}
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-full bg-no-repeat bg-cover bg-right lg:bg-center"
          style={{
            backgroundImage: `url('/images/hero/revox-cockpit-clean.jpg')`,
          }}
        />
        <div className="absolute inset-0 pointer-events-none z-[1]" aria-hidden="true">
          <div className="absolute inset-0 bg-gradient-to-r from-[#07080a] via-[#07080a]/90 sm:via-[#07080a]/75 md:via-[#07080a]/50 to-transparent" />
          <div className="absolute top-0 left-0 right-0 h-44 bg-gradient-to-b from-[#07080a] via-[#07080a]/75 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#07080a] via-[#07080a]/80 to-transparent" />
          <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[500px] h-[320px] bg-red-600/15 rounded-full blur-[130px]" />
        </div>
      </div>

      {/* Slide 0 Content (Left-Aligned in Grid) */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-32 sm:pt-36 lg:pt-40 pb-20 lg:pb-24">
        <div className="grid grid-cols-1 md:grid-cols-12 w-full">
          <div className="md:col-span-8 lg:col-span-7 xl:col-span-6 text-left">
            {/* Main Title */}
            <h1 className="relative font-black tracking-tight leading-[1.06] sm:leading-[1.02] font-heading">
              <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] xl:text-[4.5rem] font-black italic text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.95)] tracking-tight">
                SƠN NỘI THẤT
              </span>
              <div className="relative inline-block mt-1 sm:mt-2">
                <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] xl:text-[4.5rem] font-black italic text-[#E51D24] tracking-tight drop-shadow-[0_0_24px_rgba(229,29,36,0.5)]">
                  Ô TÔ REVOX
                </span>
                <div className="absolute -left-16 sm:-left-24 -bottom-2 w-[140%] sm:w-[155%] h-8 pointer-events-none overflow-visible opacity-60">
                  <svg className="w-full h-full overflow-visible" viewBox="0 0 500 35" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <linearGradient id="softRedGlowGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#E51D24" stopOpacity="0" />
                        <stop offset="25%" stopColor="#E51D24" stopOpacity="0.7" />
                        <stop offset="65%" stopColor="#FF2E3F" stopOpacity="0.85" />
                        <stop offset="90%" stopColor="#FF2E3F" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#FF2E3F" stopOpacity="0" />
                      </linearGradient>
                      <filter id="gentleGlowBlur1" x="-20%" y="-100%" width="140%" height="300%">
                        <feGaussianBlur stdDeviation="6" />
                      </filter>
                    </defs>
                    <path d="M 10 22 C 120 22, 210 14, 320 17 C 380 19, 435 22, 475 24" stroke="url(#softRedGlowGrad1)" strokeWidth="6" strokeLinecap="round" filter="url(#gentleGlowBlur1)" />
                  </svg>
                </div>
              </div>
            </h1>

            {/* Subheading */}
            <div className="mt-5 sm:mt-6 text-sm sm:text-base lg:text-[17px] text-gray-200 font-normal leading-relaxed max-w-lg drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
              <p className="text-white/95 font-medium">
                Phục hồi, đổi màu da Nappa và đặc trị chảy dính nhựa táp-lô.
              </p>
              <p className="text-gray-400 mt-1">
                Công nghệ sơn gốc nước chuyên biệt, bền bỉ chuẩn OEM.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 sm:mt-9 flex flex-wrap items-center gap-3.5 sm:gap-4">
              <button
                type="button"
                onClick={handleScrollToProducts}
                className="group relative inline-flex items-center gap-2.5 px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-gradient-to-r from-[#D71920] via-[#E51D24] to-[#FF2E3F] text-white font-bold text-sm sm:text-base border border-white/20 shadow-[0_0_28px_rgba(229,29,36,0.6),inset_0_1px_1px_rgba(255,255,255,0.35)] hover:shadow-[0_0_40px_rgba(229,29,36,0.9)] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
              >
                <span>Xem nhóm sơn</span>
                <span className="text-base sm:text-lg transition-transform duration-300 group-hover:translate-x-1.5">
                  →
                </span>
              </button>

              <button
                type="button"
                onClick={handleScrollToWhyRecolor}
                className="inline-flex items-center px-6 sm:px-7 py-3.5 sm:py-4 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-sm sm:text-base border border-white/25 hover:border-white/40 backdrop-blur-md transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer shadow-[0_4px_16px_rgba(0,0,0,0.4)]"
              >
                <span>Vì sao nên đổi màu?</span>
              </button>
            </div>

            {/* 3 Features Row */}
            <div className="mt-10 sm:mt-12 pt-6 sm:pt-8 border-t border-white/15 w-full max-w-2xl">
              <div className="flex flex-wrap sm:flex-nowrap items-center gap-6 sm:gap-7 md:gap-9">
                <div className="flex items-center gap-3">
                  <div className="text-white flex-shrink-0">
                    <ShieldCheck className="w-6 h-6 text-white stroke-[2]" />
                  </div>
                  <div>
                    <div className="text-sm sm:text-[15px] font-bold text-white tracking-wide whitespace-nowrap">
                      Bám dính tốt
                    </div>
                    <div className="text-xs sm:text-[13px] text-gray-400 font-normal whitespace-nowrap mt-0.5">
                      Độ bền cao
                    </div>
                  </div>
                </div>

                <div className="hidden sm:block h-8 sm:h-9 w-[1px] bg-white/20 flex-shrink-0" />

                <div className="flex items-center gap-3">
                  <div className="text-white flex-shrink-0">
                    <DiamondFacetedIcon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-sm sm:text-[15px] font-bold text-white tracking-wide whitespace-nowrap">
                      Màu sắc chân thực
                    </div>
                    <div className="text-xs sm:text-[13px] text-gray-400 font-normal whitespace-nowrap mt-0.5">
                      Tự nhiên như mới
                    </div>
                  </div>
                </div>

                <div className="hidden sm:block h-8 sm:h-9 w-[1px] bg-white/20 flex-shrink-0" />

                <div className="flex items-center gap-3">
                  <div className="text-white flex-shrink-0">
                    <Leaf className="w-6 h-6 text-white stroke-[2]" />
                  </div>
                  <div>
                    <div className="text-sm sm:text-[15px] font-bold text-white tracking-wide whitespace-nowrap">
                      An toàn
                    </div>
                    <div className="text-xs sm:text-[13px] text-gray-400 font-normal whitespace-nowrap mt-0.5">
                      Không độc hại
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // -------------------------------------------------------------
  // SLIDE 1: Rear Luxury Cabin (Car on Left, Text FIRMLY on Right)
  // -------------------------------------------------------------
  const renderSlide1 = () => (
    <div className="w-full flex-shrink-0 relative flex items-center min-h-[680px] sm:min-h-[760px] lg:min-h-[860px] xl:min-h-screen overflow-hidden">
      {/* Background Image & Vignettes */}
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-full bg-no-repeat bg-cover bg-left md:bg-[left_center]"
          style={{
            backgroundImage: `url('/images/hero/revox-rear-seat-clean.jpg')`,
          }}
        />
        <div className="absolute inset-0 pointer-events-none z-[1]" aria-hidden="true">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#07080a]/50 md:via-[#07080a]/80 to-[#07080a]/98" />
          <div className="absolute top-0 left-0 right-0 h-44 bg-gradient-to-b from-[#07080a] via-[#07080a]/75 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#07080a] via-[#07080a]/80 to-transparent" />
          <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[550px] h-[350px] bg-red-600/18 rounded-full blur-[140px]" />
        </div>
      </div>

      {/* Slide 1 Content (Locked into RIGHT columns, CĂN LỀ PHẢI, Không bị đè chữ) */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-32 sm:pt-36 lg:pt-40 pb-20 lg:pb-24">
        <div className="grid grid-cols-1 md:grid-cols-12 w-full">
          {/* Empty left spacer column for medium/large desktop */}
          <div className="hidden md:block md:col-span-4 lg:col-span-4 xl:col-span-5 pointer-events-none" aria-hidden="true" />

          {/* Right column: Content strictly anchored to the right half and RIGHT-ALIGNED (Căn lề phải) */}
          <div className="md:col-span-8 lg:col-span-8 xl:col-span-7 flex flex-col items-end text-right ml-auto w-full">
            {/* Main Title (Right-Aligned, Two clean non-overlapping lines) */}
            <h1 className="font-black tracking-tight leading-[1.12] sm:leading-[1.16] font-heading text-right w-full">
              <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] xl:text-[3.75rem] font-black italic text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.95)] tracking-tight whitespace-nowrap">
                ĐÁNH THỨC
              </span>
              <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] xl:text-[3.75rem] font-black italic text-[#E51D24] tracking-tight drop-shadow-[0_0_24px_rgba(229,29,36,0.6)] whitespace-nowrap mt-1 sm:mt-2">
                VẺ ĐẸP NỘI THẤT
              </span>
            </h1>

            {/* Subheading (Right-Aligned) */}
            <div className="mt-5 sm:mt-6 text-sm sm:text-base lg:text-[17px] text-gray-200 font-normal leading-relaxed max-w-lg drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] text-right">
              <p className="text-white/95 font-medium">
                Tái tạo màu sắc, phục hồi bề mặt da,
              </p>
              <p className="text-gray-300 mt-1">
                hoàn thiện từng chi tiết.
              </p>
            </div>

            {/* Action Buttons (Right-Aligned) */}
            <div className="mt-8 sm:mt-9 flex flex-wrap items-center justify-end gap-3.5 sm:gap-4 w-full">
              <Link
                to="/giai-phap"
                className="group relative inline-flex items-center gap-2.5 px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-gradient-to-r from-[#D71920] via-[#E51D24] to-[#FF2E3F] text-white font-bold text-sm sm:text-base border border-white/20 shadow-[0_0_28px_rgba(229,29,36,0.6),inset_0_1px_1px_rgba(255,255,255,0.35)] hover:shadow-[0_0_40px_rgba(229,29,36,0.9)] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
              >
                <span>Khám phá dịch vụ</span>
                <span className="text-base sm:text-lg transition-transform duration-300 group-hover:translate-x-1.5">
                  →
                </span>
              </Link>

              <button
                type="button"
                onClick={() => onOpenConsultation && onOpenConsultation('Tư vấn phục hồi và làm mới nội thất ô tô')}
                className="inline-flex items-center px-6 sm:px-7 py-3.5 sm:py-4 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-sm sm:text-base border border-white/25 hover:border-white/40 backdrop-blur-md transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer shadow-[0_4px_16px_rgba(0,0,0,0.4)]"
              >
                <span>Liên hệ ngay</span>
              </button>
            </div>

            {/* 3 Features Row (Right-Aligned) */}
            <div className="mt-10 sm:mt-12 pt-6 sm:pt-8 border-t border-white/15 w-full">
              <div className="flex flex-wrap sm:flex-nowrap items-center justify-end gap-5 sm:gap-6 md:gap-8">
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <div className="text-white flex-shrink-0">
                    <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 text-white stroke-[2]" />
                  </div>
                  <div className="text-left">
                    <div className="text-xs sm:text-sm lg:text-[15px] font-bold text-white tracking-wide whitespace-nowrap">
                      Chất lượng
                    </div>
                    <div className="text-[11px] sm:text-xs text-gray-400 font-normal whitespace-nowrap mt-0.5">
                      vượt trội
                    </div>
                  </div>
                </div>

                <div className="hidden sm:block h-7 sm:h-8 w-[1px] bg-white/20 flex-shrink-0" />

                <div className="flex items-center gap-2.5 sm:gap-3">
                  <div className="text-white flex-shrink-0">
                    <DiamondFacetedIcon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <div className="text-left">
                    <div className="text-xs sm:text-sm lg:text-[15px] font-bold text-white tracking-wide whitespace-nowrap">
                      Công nghệ
                    </div>
                    <div className="text-[11px] sm:text-xs text-gray-400 font-normal whitespace-nowrap mt-0.5">
                      hiện đại
                    </div>
                  </div>
                </div>

                <div className="hidden sm:block h-7 sm:h-8 w-[1px] bg-white/20 flex-shrink-0" />

                <div className="flex items-center gap-2.5 sm:gap-3">
                  <div className="text-white flex-shrink-0">
                    <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-white stroke-[2]" />
                  </div>
                  <div className="text-left">
                    <div className="text-xs sm:text-sm lg:text-[15px] font-bold text-white tracking-wide whitespace-nowrap">
                      Bảo hành
                    </div>
                    <div className="text-[11px] sm:text-xs text-gray-400 font-normal whitespace-nowrap mt-0.5">
                      dài hạn
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <section
      className="relative w-full min-h-[680px] sm:min-h-[760px] lg:min-h-[860px] xl:min-h-screen bg-[#07080a] text-white overflow-hidden select-none"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* 2-Slide Smooth Horizontal Carousel Track */}
      <div
        className="flex w-full h-full transition-transform duration-1000 ease-in-out will-change-transform"
        style={{
          transform: `translateX(-${currentSlide * 100}%)`,
        }}
      >
        {/* Slide 0: Front Cockpit (Text on Left) */}
        {renderSlide0()}

        {/* Slide 1: Luxury Rear Cabin (Text on Right) */}
        {renderSlide1()}
      </div>
    </section>
  );
};

export default RevoxAtmosphereHero;
