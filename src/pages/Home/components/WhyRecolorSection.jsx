import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight, Palette, Play, Pause, Volume2, VolumeX, Video, Image as ImageIcon } from 'lucide-react';
import { Reveal } from '../../../components/common/Reveal';
import { whyRecolorReasons } from '../../../data/solutionsData';

export const WhyRecolorSection = () => {
  const [activeMedia, setActiveMedia] = useState('video'); // 'video' | 'image'
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef(null);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <section id="why-recolor" className="py-20 bg-white relative overflow-hidden border-b border-revox-neutral-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Visual Video & Image Showcase */}
          <div className="lg:col-span-6">
            <Reveal variant="fade-right" duration={700}>
              <div className="space-y-3">
                {/* Media Mode Switcher (Video vs Ảnh so sánh) */}
                <div className="flex items-center justify-between px-1">
                  <div className="flex items-center gap-1.5 p-1 rounded-full bg-revox-light border border-revox-neutral-border text-xs font-bold">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveMedia('video');
                        if (videoRef.current) videoRef.current.play();
                        setIsPlaying(true);
                      }}
                      className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        activeMedia === 'video'
                          ? 'bg-revox-red text-white shadow-sm'
                          : 'text-revox-neutral-dark hover:text-revox-dark'
                      }`}
                    >
                      <Video className="w-3.5 h-3.5" />
                      <span>Video thực tế</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveMedia('image')}
                      className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        activeMedia === 'image'
                          ? 'bg-revox-red text-white shadow-sm'
                          : 'text-revox-neutral-dark hover:text-revox-dark'
                      }`}
                    >
                      <ImageIcon className="w-3.5 h-3.5" />
                      <span>Ảnh trước & sau</span>
                    </button>
                  </div>

                  <span className="text-[11px] text-revox-neutral-dark font-medium hidden sm:inline">
                    {activeMedia === 'video' ? 'Video chuẩn xưởng REVOX' : 'So sánh trước & sau phục hồi'}
                  </span>
                </div>

                {/* Main Media Frame */}
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-revox-neutral-border bg-[#07080a] group h-[460px] sm:h-[520px]">
                  {activeMedia === 'video' ? (
                    <div className="relative w-full h-full">
                      <video
                        ref={videoRef}
                        src="/videos/doi-mau-noi-that.mp4"
                        poster="/images/color-change/before-after-01.jpg"
                        autoPlay
                        loop
                        muted={isMuted}
                        playsInline
                        className="w-full h-full object-cover"
                      />

                      {/* Video Vignette Gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />

                      {/* Top Badges */}
                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none z-10">
                        <div className="bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-bold text-white shadow-md border border-white/15 flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-revox-red animate-pulse" />
                          <span>Video đổi màu nội thất thực tế</span>
                        </div>

                        {/* Sound & Play Controls */}
                        <div className="flex items-center gap-2 pointer-events-auto">
                          <button
                            type="button"
                            onClick={togglePlay}
                            aria-label={isPlaying ? 'Tạm dừng video' : 'Phát video'}
                            className="w-9 h-9 rounded-full bg-black/60 hover:bg-revox-red text-white border border-white/20 backdrop-blur-md flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer shadow-lg"
                          >
                            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                          </button>

                          <button
                            type="button"
                            onClick={toggleMute}
                            aria-label={isMuted ? 'Bật âm thanh' : 'Tắt âm thanh'}
                            className="w-9 h-9 rounded-full bg-black/60 hover:bg-revox-red text-white border border-white/20 backdrop-blur-md flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer shadow-lg"
                          >
                            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>

                      {/* Bottom Info Overlay */}
                      <div className="absolute bottom-6 left-6 right-6 text-white pointer-events-none z-10">
                        <div className="text-xs uppercase tracking-widest text-[#E51D24] font-bold mb-1">
                          Đổi màu & Phục hồi nội thất
                        </div>
                        <h4 className="text-lg sm:text-xl font-bold drop-shadow-md">
                          Quy trình hoàn thiện thực tế trên xe
                        </h4>
                        <p className="text-xs text-white/80 mt-1 max-w-md drop-shadow">
                          Hệ sơn gốc nước chuẩn OEM bảo toàn trọn vẹn hạt vân da và đường chỉ may zin nguyên bản.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="relative w-full h-full">
                      <img
                        src="/images/color-change/before-after-01.jpg"
                        alt="Trước và sau khi đổi màu nội thất ô tô"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = '/images/gia-cong/before-after-02.jpg';
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent pointer-events-none" />

                      {/* Badge Overlay */}
                      <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-bold text-revox-dark shadow-md border border-white/60 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-revox-red animate-pulse" />
                        <span>Hình ảnh so sánh trước & sau</span>
                      </div>

                      <div className="absolute bottom-6 left-6 right-6 text-white">
                        <div className="text-xs uppercase tracking-widest text-[#E51D24] font-bold mb-1">
                          Đổi màu & Phục hồi
                        </div>
                        <h4 className="text-lg sm:text-xl font-bold">
                          Tái tạo bề mặt không cần thay thế phụ tùng
                        </h4>
                        <p className="text-xs text-white/80 mt-1">
                          Bảo toàn trọn vẹn kết cấu da bò tự nhiên và các cảm biến an toàn nguyên bản.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Copy & 5 Reasons */}
          <div className="lg:col-span-6 space-y-6">
            <Reveal variant="fade-up">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-revox-light border border-revox-neutral-border text-xs font-bold text-revox-dark uppercase tracking-wider font-heading">
                <Palette className="w-3.5 h-3.5 text-revox-red" />
                <span>Giá trị thực tiễn</span>
              </div>
            </Reveal>

            <Reveal variant="fade-up" delay={100}>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-revox-dark tracking-tight leading-tight">
                Tại sao nên đổi màu nội thất ô tô?
              </h2>
            </Reveal>

            <Reveal variant="fade-up" delay={200}>
              <p className="text-base text-revox-neutral-dark leading-relaxed font-normal">
                Giải pháp làm mới và tái tạo diện mạo từng chi tiết nội thất xuống cấp mà không cần thay mới phụ tùng chính hãng đắt đỏ.
              </p>
            </Reveal>

            {/* 4 Reasons List */}
            <div className="space-y-2.5 pt-1">
              {whyRecolorReasons.map((item, index) => (
                <Reveal key={item.id} variant="fade-up" delay={250 + index * 50}>
                  <div className="flex items-start gap-3 p-3 rounded-2xl bg-revox-light hover:bg-white hover:shadow-card hover:border-revox-red/30 transition-all border border-revox-neutral-border/60 group">
                    <div className="w-5 h-5 rounded-full bg-revox-red/10 text-revox-red flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-revox-red group-hover:text-white transition-colors">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                    <div>
                      <h4 className="font-heading text-sm font-bold text-revox-dark group-hover:text-revox-red transition-colors tracking-tight">
                        {item.title}
                      </h4>
                      <p className="text-xs text-revox-neutral-dark mt-0.5 leading-relaxed font-normal">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal variant="fade-up" delay={500}>
              <div className="pt-2 flex items-center gap-4">
                <Link
                  to="/giai-phap"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-white bg-revox-red hover:bg-revox-red-hover shadow-red-glow hover:shadow-lg transition-all"
                >
                  <span>Tìm hiểu giải pháp REVOX</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>

          </div>

        </div>
      </div>
    </section>
  );
};

