import React, { useState, useEffect } from 'react';
import { useParams, Link, useOutletContext, useNavigate } from 'react-router-dom';
import { useProducts } from '../../hooks/useProducts';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { Badge } from '../../components/common/Badge';
import { ColorSwatchSelector } from '../../components/common/ColorSwatchSelector';
import { ProductCard } from '../../components/common/ProductCard';
import { Reveal, StaggerContainer } from '../../components/common/Reveal';
import { DarkParticleNetwork } from '../../components/common/DarkParticleNetwork';
import { 
  FileText, 
  ArrowRight, 
  PhoneCall, 
  CheckCircle2,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { companyInfo } from '../../data/companyInfo';

export const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { onOpenConsultation } = useOutletContext();
  const { products } = useProducts();

  const product = products.find((p) => p.id === id) || products[0];
  const fallbackImage = '/images/products/home/revox-vpl-4kg-800.webp';
  const galleryImages = (() => {
    if (Array.isArray(product?.images) && product.images.length > 0) {
      return [...new Set(product.images.map((u) => String(u || '').trim()).filter(Boolean))];
    }
    const single = product?.imageUrl || product?.image;
    return single ? [single] : [fallbackImage];
  })();

  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [activeTab, setActiveTab] = useState('description');
  const [selectedColor, setSelectedColor] = useState(null);

  useEffect(() => {
    setSelectedImageIdx(0);
  }, [id, product?.id]);

  const safeImageIdx = selectedImageIdx < galleryImages.length ? selectedImageIdx : 0;
  const selectedImage = galleryImages[safeImageIdx] || fallbackImage;

  const handlePrevImage = () => {
    setSelectedImageIdx((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  const handleNextImage = () => {
    setSelectedImageIdx((prev) => (prev + 1) % galleryImages.length);
  };

  if (!product) {
    return (
      <div className="py-24 text-center space-y-4">
        <p className="text-sm font-bold text-revox-dark">Không tìm thấy thông tin sản phẩm.</p>
        <Link
          to="/san-pham"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-revox-red text-white text-xs font-bold"
        >
          Quay lại danh mục sản phẩm
        </Link>
      </div>
    );
  }

  const sameCategoryProducts = products.filter(
    (p) => p.id !== product.id && p.category === product.category
  );
  const otherCategoryProducts = products.filter(
    (p) => p.id !== product.id && p.category !== product.category
  );
  const otherProducts = [...sameCategoryProducts, ...otherCategoryProducts].slice(0, 12);
  const marqueeDuration = Math.max(24, otherProducts.length * 4.5);

  const specs = product.specifications || product.specs || {
    capacity: 'Chai 500ml / Can 1L / Can 4L',
    base: product.category === 'plastic' ? 'Dung môi chuyên dụng' : 'Gốc nước chuyên dụng cao cấp',
    coverage: '3 - 5 m²/lít tùy độ dày màng sơn',
    cureTime: 'Khô bề mặt 15 - 30 phút, lưu hóa hoàn toàn 24 - 48 giờ'
  };

  const defaultGuide = [
    'Bước 1: Làm sạch bề mặt bằng dung dịch chuyên dụng 403D hoặc 412D để loại bỏ dầu mỡ và mồ hôi.',
    'Bước 2: Xử lý các vết nứt rạn bằng keo 1225D, kem bả mềm 1230D và phục hồi vân bằng chất sao chép 2009D A+B.',
    'Bước 3: Phủ lớp lót tăng bám phù hợp (1608D cho da hoặc LPP/LPOM cho nhựa).',
    'Bước 4: Phun đều lớp sơn màu REVOX bằng súng phun mini béc 0.8mm áp lực 1.8 - 2.0 bar.',
    'Bước 5: Khóa phủ lớp bảo vệ hoàn thiện 1208D-2 kết hợp chất liên kết ngang 2008D và chất làm mờ 1218D.'
  ];

  const guide = product.applicationGuide || defaultGuide;
  const features = product.features || [
    'Công thức chuyên dụng chuẩn OEM cho nội thất ô tô',
    'Độ bám dính cao, giữ trọn vẹn vân da và bề mặt nguyên bản',
    'Độ bền màu cao, chịu ma sát và chống tia UV vượt trội',
    'Tương thích đồng bộ trong hệ quy trình kỹ thuật REVOX'
  ];

  return (
    <div className="animate-fade-in pb-20">
      
      {/* Breadcrumb Header */}
      <section className="bg-gradient-to-b from-revox-light/60 to-white py-3.5 border-b border-revox-neutral-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            className="mb-0"
            items={[
              { label: 'Sản phẩm', href: '/san-pham' },
              { label: product.categoryName || 'Danh mục', href: `/san-pham?cat=${product.category}` },
              { label: product.name }
            ]}
          />
        </div>
      </section>

      {/* Main 2-Column Product Overview */}
      <section className="pt-6 pb-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Column: Image Gallery (6 cols) */}
            <div className="lg:col-span-6 space-y-4">
              <Reveal variant="fade-right" duration={800}>
                {/* Main Featured Image */}
                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-revox-light border border-revox-neutral-border shadow-card p-6 flex items-center justify-center group">
                  <img
                    src={selectedImage}
                    alt={product.name}
                    className="w-full h-full object-contain transition-all duration-300"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = fallbackImage;
                    }}
                  />
                  {product.code && (
                    <div className="absolute top-4 left-4">
                      <span className="bg-revox-red text-white text-xs font-black px-3 py-1.5 rounded-xl uppercase tracking-wider shadow-sm font-mono">
                        {product.code}
                      </span>
                    </div>
                  )}

                  {galleryImages.length > 1 && (
                    <>
                      <span className="absolute top-4 right-4 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-sm text-white text-[11px] font-bold">
                        {safeImageIdx + 1} / {galleryImages.length}
                      </span>

                      <button
                        type="button"
                        onClick={handlePrevImage}
                        aria-label="Ảnh trước"
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-revox-red hover:text-white text-revox-dark border border-revox-neutral-border shadow-md flex items-center justify-center transition cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={handleNextImage}
                        aria-label="Ảnh tiếp theo"
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-revox-red hover:text-white text-revox-dark border border-revox-neutral-border shadow-md flex items-center justify-center transition cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </>
                  )}
                </div>

                {/* Multi-Image Thumbnail Strip */}
                {galleryImages.length > 1 && (
                  <div className="flex items-center gap-2.5 mt-3 overflow-x-auto pb-1 no-scrollbar">
                    {galleryImages.map((imgUrl, idx) => {
                      const isCurrent = idx === safeImageIdx;
                      return (
                        <button
                          key={`${idx}-${imgUrl.slice(0, 32)}`}
                          type="button"
                          onClick={() => setSelectedImageIdx(idx)}
                          className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl p-1.5 bg-revox-light border transition-all shrink-0 cursor-pointer overflow-hidden ${
                            isCurrent
                              ? 'border-revox-red ring-2 ring-red-100 shadow-sm'
                              : 'border-revox-neutral-border hover:border-revox-dark/40 opacity-75 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={imgUrl}
                            alt={`${product.name} - ảnh ${idx + 1}`}
                            className="w-full h-full object-contain"
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = fallbackImage;
                            }}
                          />
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Color Swatch Selector for leather & plastic paints */}
                {(product.category === 'leather' || product.category === 'plastic') && (
                  <div className="pt-4">
                    <ColorSwatchSelector
                      onSelectColor={(color) => setSelectedColor(color)}
                    />
                  </div>
                )}
              </Reveal>
            </div>

            {/* Right Column: Information & Actions (6 cols) */}
            <div className="lg:col-span-6 space-y-6">
              
              <Reveal variant="fade-left" delay={100}>
                <span className="text-xs font-bold uppercase tracking-wider text-revox-red bg-revox-red-light px-3 py-1 rounded-full border border-revox-red/20 inline-block mb-3">
                  {product.categoryName}
                </span>

                <h1 className="text-2xl sm:text-3xl font-extrabold text-revox-dark leading-snug">
                  {product.name}
                </h1>

                {product.code && (
                  <p className="text-sm font-mono font-bold text-revox-red mt-1">
                    Mã sản phẩm: {product.code}
                  </p>
                )}
              </Reveal>

              <Reveal variant="fade-left" delay={200}>
                <p className="text-sm text-revox-neutral-dark leading-relaxed">
                  {product.description || product.summary}
                </p>
              </Reveal>

              {/* Key Features Bullets */}
              <Reveal variant="fade-left" delay={300}>
                <div className="space-y-2 pt-3 border-t border-revox-neutral-border/60">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-revox-dark">
                    Đặc tính nổi bật:
                  </h4>
                  <ul className="space-y-2 text-xs text-revox-dark/90">
                    {features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              {/* Action Buttons */}
              <Reveal variant="fade-up" delay={350}>
                <div className="pt-4 flex flex-col sm:flex-row items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenConsultation(product)}
                    className="w-full sm:flex-1 py-3.5 px-6 rounded-full font-bold text-sm text-white bg-revox-red hover:bg-revox-red-hover transition-all duration-300 shadow-red-glow flex items-center justify-center gap-2 hover:-translate-y-0.5"
                  >
                    <FileText className="w-4 h-4" />
                    <span>Yêu cầu báo giá chi tiết</span>
                  </button>

                  <a
                    href={`tel:${companyInfo.hotlineTel}`}
                    className="w-full sm:w-auto py-3.5 px-6 rounded-full font-bold text-sm text-revox-dark bg-revox-light hover:bg-revox-neutral-border/60 transition-all duration-300 border border-revox-neutral-border flex items-center justify-center gap-2 hover:-translate-y-0.5 font-mono"
                  >
                    <PhoneCall className="w-4 h-4 text-revox-red" />
                    <span>{companyInfo.hotline}</span>
                  </a>
                </div>
              </Reveal>

            </div>

          </div>
        </div>
      </section>

      {/* Technical Tabs Section */}
      <section className="py-12 bg-revox-light/30 border-t border-b border-revox-neutral-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Tabs Nav Header */}
          <Reveal variant="fade-up">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-revox-neutral-border no-scrollbar mb-8">
              {[
                { id: 'description', label: 'Mô tả chi tiết' },
                { id: 'specs', label: 'Thông số kỹ thuật' },
                { id: 'guide', label: 'Hướng dẫn quy trình thi công' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-5 py-2.5 text-xs sm:text-sm font-bold rounded-full transition-all whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'bg-revox-dark text-white shadow-sm'
                      : 'text-revox-neutral-dark hover:text-revox-dark'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </Reveal>

          {/* Tab Content 1: Description */}
          {activeTab === 'description' && (
            <Reveal variant="fade-up" duration={500}>
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-revox-neutral-border shadow-card space-y-4 max-w-4xl text-sm leading-relaxed text-revox-dark/90">
                <h3 className="text-lg font-bold text-revox-dark">Ứng Dụng Trong Hệ Quy Trình REVOX</h3>
                <p>{product.description || product.summary}</p>
                <p>
                  Được nghiên cứu và sản xuất nhằm đáp ứng tiêu chuẩn khắt khe của ngành phục hồi nội thất xe hơi tại Việt Nam. Sản phẩm liên kết tốt với bề mặt cốt nguyên bản, tạo màng sơn mỏng mịn, đồng nhất và bền màu dài lâu.
                </p>
              </div>
            </Reveal>
          )}

          {/* Tab Content 2: Technical Specs */}
          {activeTab === 'specs' && (
            <Reveal variant="fade-up" duration={500}>
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-revox-neutral-border shadow-card max-w-4xl">
                <h3 className="text-lg font-bold text-revox-dark mb-4">Bảng Thông Số Kỹ Thuật</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs sm:text-sm text-left">
                    <tbody>
                      {Object.entries(specs).map(([key, val], idx) => (
                        <tr key={key} className={idx % 2 === 0 ? 'bg-revox-light/50' : 'bg-white'}>
                          <td className="py-3 px-4 font-bold text-revox-dark capitalize w-1/3 border-b border-revox-neutral-border/50">
                            {key === 'capacity' ? 'Quy cách đóng gói' :
                             key === 'base' ? 'Hệ dung môi cốt' :
                             key === 'coverage' ? 'Định mức tiêu hao' :
                             key === 'cureTime' ? 'Thời gian khô & đóng rắn' : key}
                          </td>
                          <td className="py-3 px-4 text-revox-neutral-dark border-b border-revox-neutral-border/50">
                            {val}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </Reveal>
          )}

          {/* Tab Content 3: Application Guide */}
          {activeTab === 'guide' && (
            <Reveal variant="fade-up" duration={500}>
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-revox-neutral-border shadow-card max-w-4xl space-y-4">
                <h3 className="text-lg font-bold text-revox-dark">Quy Trình Thi Công Khuyến Nghị (SOP)</h3>
                <div className="space-y-3">
                  {guide.map((step, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3.5 rounded-2xl bg-revox-light border border-revox-neutral-border">
                      <span className="w-6 h-6 rounded-full bg-revox-red text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <p className="text-xs sm:text-sm text-revox-dark leading-relaxed">
                        {step}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          )}

        </div>
      </section>

      {/* Other Products Continuous Horizontal Marquee */}
      {otherProducts.length > 0 && (
        <section className="py-16 bg-white border-t border-revox-neutral-border/60 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal variant="fade-up">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <Badge variant="primary" className="mb-2">
                    KHÁM PHÁ THÊM
                  </Badge>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-revox-dark tracking-tight">
                    Những Sản Phẩm Khác
                  </h3>
                  <p className="text-xs sm:text-sm text-revox-neutral-dark mt-1">
                    Các dòng sơn và vật tư phục hồi nội thất ô tô khác trong hệ sinh thái REVOX.
                  </p>
                </div>

                <Link
                  to="/san-pham"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-revox-dark bg-revox-light hover:bg-revox-red hover:text-white border border-revox-neutral-border transition-all duration-300 shrink-0 self-start sm:self-auto group"
                >
                  <span>Xem tất cả sản phẩm</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </Reveal>

            <div className="revox-marquee-viewport relative overflow-hidden py-2 -mx-2 px-2">
              {/* Subtle left & right edge fades */}
              <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-16 bg-gradient-to-r from-white via-white/75 to-transparent z-10" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-16 bg-gradient-to-l from-white via-white/75 to-transparent z-10" />

              <div
                key={product.id}
                className="revox-marquee-track"
                style={{ '--marquee-duration': `${marqueeDuration}s` }}
              >
                {[0, 1].map((dupIndex) => (
                  <div
                    key={dupIndex}
                    aria-hidden={dupIndex === 1}
                    className="flex items-stretch gap-6 pr-6 shrink-0"
                  >
                    {otherProducts.map((item) => (
                      <div key={`${dupIndex}-${item.id}`} className="w-[270px] sm:w-[295px] shrink-0">
                        <ProductCard
                          product={item}
                          onOpenQuote={() => onOpenConsultation(item)}
                        />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* CTA Bottom */}
      <section className="relative overflow-hidden py-12 bg-[#09090B] text-white">
        <div className="absolute inset-0 bg-tech-grid-dark opacity-50 pointer-events-none" />
        <DarkParticleNetwork density="low" maxDistance={135} opacity={0.9} />
        <Reveal variant="fade-up" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold">Cần Tư Vấn Kỹ Thuật Cho Ca Bệnh Xe Cụ Thể?</h3>
            <p className="text-xs sm:text-sm text-revox-neutral mt-1">
              Gửi hình ảnh tình trạng bề mặt qua Hotline / Zalo 079 539 7519 để kỹ sư REVOX hướng dẫn lựa chọn sản phẩm phù hợp.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenConsultation(product)}
            className="px-6 py-3 rounded-full text-xs font-bold text-white bg-revox-red hover:bg-revox-red-hover transition-colors shadow-red-glow shrink-0"
          >
            Nhận tư vấn ngay
          </button>
        </Reveal>
      </section>

    </div>
  );
};
