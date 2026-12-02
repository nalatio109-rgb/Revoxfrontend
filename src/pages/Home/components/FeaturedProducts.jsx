import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers } from 'lucide-react';
import { useProducts } from '../../../hooks/useProducts';
import { ProductCard } from '../../../components/common/ProductCard';
import { Badge } from '../../../components/common/Badge';
import { Reveal, StaggerContainer } from '../../../components/common/Reveal';

export const FeaturedProducts = ({ onOpenQuote }) => {
  const [selectedCat, setSelectedCat] = useState('all');
  const { products: productsData, categories: productCategories } = useProducts();

  const featuredList = productsData.filter((p) => p.isFeatured);
  const sourceAll = featuredList.length >= 4 ? featuredList : productsData;

  const filteredProducts = (selectedCat === 'all'
    ? sourceAll.slice(0, 4)
    : productsData.filter(p => p.category === selectedCat).slice(0, 4)
  );

  return (
    <section id="san-pham" className="py-20 bg-[#F4F5F7] relative border-b border-revox-neutral-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header: Title left, Button right */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <Reveal variant="fade-right" className="max-w-2xl">
            <Badge variant="primary" className="mb-2.5">
              SẢN PHẨM REVOX
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-revox-dark tracking-tight">
              Sơn & Vật tư nội thất ô tô
            </h2>
            <p className="mt-3 text-sm sm:text-base text-revox-neutral-dark leading-relaxed">
              Hệ sơn gốc nước chuyên dụng phục hồi và đổi màu da, nhựa táp-lô cho xưởng dịch vụ và garage.
            </p>
          </Reveal>

          <Reveal variant="fade-left">
            <Link
              to="/san-pham"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold text-revox-dark bg-white hover:bg-revox-red hover:text-white transition-all duration-300 border border-revox-neutral-border shadow-sm shrink-0 self-start md:self-auto group hover:-translate-y-0.5"
            >
              <span>Xem tất cả sản phẩm</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </Link>
          </Reveal>
        </div>

        {/* Category Pills Filter */}
        <Reveal variant="fade-up" delay={100}>
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
            {productCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCat(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-200 border ${selectedCat === cat.id
                  ? 'bg-revox-dark text-white border-revox-dark shadow-sm'
                  : 'bg-white text-revox-dark border-revox-neutral-border hover:border-revox-dark/40'
                  }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </Reveal>

        {/* 4-Column Grid on Desktop with Staggered Reveal */}
        {filteredProducts.length > 0 ? (
          <StaggerContainer
            key={selectedCat} // Re-animate smoothly on filter switch
            staggerDelay={120}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpenQuote={onOpenQuote}
              />
            ))}
          </StaggerContainer>
        ) : (
          <div className="py-14 px-6 text-center bg-white rounded-3xl border border-revox-neutral-border/80 shadow-sm space-y-2">
            <Layers className="w-8 h-8 text-revox-red mx-auto opacity-80" />
            <p className="text-sm font-bold text-revox-dark">
              Chưa có sản phẩm nào trong danh mục này
            </p>
            <p className="text-xs text-revox-neutral-dark">
              Quản trị viên có thể thêm sản phẩm mới trực tiếp tại trang <Link to="/admin" className="text-revox-red font-bold hover:underline">/admin</Link>.
            </p>
          </div>
        )}

      </div>
    </section>
  );
};
