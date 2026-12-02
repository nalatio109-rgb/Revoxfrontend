import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ShieldCheck, Droplets } from 'lucide-react';

export const ProductCard = ({ product, onOpenQuote }) => {
  const imageSrc = product.imageUrl || product.image || '/images/products/home/revox-vpl-4kg-800.webp';
  const description = product.description || product.summary || product.shortDesc || '';

  return (
    <div className="group bg-white rounded-2xl border border-revox-neutral-border overflow-hidden transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1.5 flex flex-col h-full">
      {/* Image Container with zoom effect */}
      <div className="relative aspect-[4/3] bg-revox-light overflow-hidden p-4 flex items-center justify-center">
        <img
          src={imageSrc}
          alt={product.name}
          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = '/images/products/home/revox-vpl-4kg-800.webp';
          }}
        />
        
        {/* Product Code Badge */}
        {product.code && (
          <div className="absolute top-3 left-3 z-10">
            <span className="bg-revox-red text-white text-[11px] font-black px-2.5 py-1 rounded-lg shadow-sm tracking-wide uppercase font-mono">
              {product.code}
            </span>
          </div>
        )}

        {/* Surface category pill */}
        <div className="absolute bottom-3 left-3 z-10">
          <span className="bg-revox-dark/85 backdrop-blur-md text-white text-[11px] font-medium px-2.5 py-0.5 rounded-md border border-white/10">
            {product.categoryName || 'Sản phẩm REVOX'}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-heading font-bold text-base sm:text-lg text-revox-dark line-clamp-1 group-hover:text-revox-red transition-colors mb-2 tracking-tight">
          {product.name}
        </h3>

        <p className="text-xs text-revox-neutral-dark line-clamp-2 leading-relaxed mb-4 flex-1">
          {description}
        </p>

        {/* Key spec pills */}
        <div className="py-2.5 border-t border-b border-revox-neutral-border/60 mb-4 flex items-center justify-between text-xs text-revox-neutral-dark">
          <span className="flex items-center gap-1">
            <Droplets className="w-3.5 h-3.5 text-revox-red" />
            {product.specifications?.base || 'Chuẩn vật liệu ô tô'}
          </span>
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-green-600" />
            Độ bền cao
          </span>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2 mt-auto">
          <Link
            to={`/san-pham/${product.id}`}
            className="flex items-center justify-center gap-1 px-3 py-2 text-xs font-semibold rounded-xl text-revox-dark bg-revox-light hover:bg-revox-neutral-border/60 transition-colors"
          >
            <span>Chi tiết</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          
          <button
            type="button"
            onClick={() => onOpenQuote && onOpenQuote(product)}
            className="flex items-center justify-center gap-1 px-3 py-2 text-xs font-semibold rounded-xl text-white bg-revox-red hover:bg-revox-red-hover transition-colors shadow-sm"
          >
            Báo giá
          </button>
        </div>
      </div>
    </div>
  );
};
