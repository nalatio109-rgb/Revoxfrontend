import React, { useState } from 'react';
import { useParams, Link, useOutletContext, useNavigate } from 'react-router-dom';
import { products, productCategories } from '../../data/productsData';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { Badge } from '../../components/common/Badge';
import { ColorSwatchSelector } from '../../components/common/ColorSwatchSelector';
import { ProductCard } from '../../components/common/ProductCard';
import { Reveal, StaggerContainer } from '../../components/common/Reveal';
import { DarkParticleNetwork } from '../../components/common/DarkParticleNetwork';
import { 
  ShieldCheck, 
  Droplets, 
  FileText, 
  ArrowRight, 
  PhoneCall, 
  Download, 
  CheckCircle2, 
  Layers,
  Sparkles
} from 'lucide-react';
import { companyInfo } from '../../data/companyInfo';

export const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { onOpenConsultation } = useOutletContext();

  const product = products.find((p) => p.id === id) || products[0];
  const initialImage = product.imageUrl || product.image || '/images/products/home/revox-vpl-4kg-800.webp';
  const [selectedImage, setSelectedImage] = useState(initialImage);
  const [activeTab, setActiveTab] = useState('description');
  const [selectedColor, setSelectedColor] = useState(null);

  const relatedProducts = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 3);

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
      <section className="bg-gradient-to-b from-revox-light/60 to-white py-6 border-b border-revox-neutral-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: 'Sản phẩm', href: '/san-pham' },
              { label: product.categoryName || 'Danh mục', href: `/san-pham?cat=${product.category}` },
              { label: product.name }
            ]}
          />
        </div>
      </section>

      {/* Main 2-Column Product Overview */}
      <section className="py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Column: Image Gallery (6 cols) */}
            <div className="lg:col-span-6 space-y-4">
              <Reveal variant="fade-right" duration={800}>
                {/* Main Featured Image */}
                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-revox-light border border-revox-neutral-border shadow-card p-6 flex items-center justify-center">
                  <img
                    src={selectedImage}
                    alt={product.name}
                    className="w-full h-full object-contain transition-all duration-300"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = '/images/products/home/revox-vpl-4kg-800.webp';
                    }}
                  />
                  {product.code && (
                    <div className="absolute top-4 left-4">
                      <span className="bg-revox-red text-white text-xs font-black px-3 py-1.5 rounded-xl uppercase tracking-wider shadow-sm font-mono">
                        {product.code}
                      </span>
                    </div>
                  )}
                </div>

                {/* Surface Compatibility Note */}
                <div className="p-4 mt-4 rounded-2xl bg-revox-light border border-revox-neutral-border text-xs text-revox-dark space-y-1">
                  <span className="font-bold text-revox-red flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5" />
                    Bề mặt ứng dụng:
                  </span>
                  <p className="text-revox-neutral-dark">{product.surfaceType}</p>
                </div>

                {/* Color Swatch Selector for leather paints */}
                {product.category === 'leather' && (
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

              {/* Safety & Quality Box */}
              <Reveal variant="fade" delay={400}>
                <div className="p-4 rounded-2xl bg-revox-light/50 border border-revox-neutral-border grid grid-cols-2 gap-3 text-xs">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-green-600 shrink-0" />
                    <span className="text-revox-dark">Bảo toàn vân nguyên bản</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Droplets className="w-4 h-4 text-revox-red shrink-0" />
                    <span className="text-revox-dark">Không mùi dung môi</span>
                  </div>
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

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal variant="fade-up">
              <h3 className="text-2xl font-bold text-revox-dark mb-8">
                Sản Phẩm Cùng Nhóm Khuyên Dùng
              </h3>
            </Reveal>
            <StaggerContainer staggerDelay={120} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((rel) => (
                <ProductCard
                  key={rel.id}
                  product={rel}
                  onOpenQuote={() => onOpenConsultation(rel)}
                />
              ))}
            </StaggerContainer>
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
