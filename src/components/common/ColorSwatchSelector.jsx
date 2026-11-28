import React, { useState } from 'react';
import { oemColorSwatches } from '../../data/productsData';
import { Check, Sparkles } from 'lucide-react';

export const ColorSwatchSelector = ({ onSelectColor, selectedCode }) => {
  const [activeCode, setActiveCode] = useState(selectedCode || oemColorSwatches[0].code);
  const activeColor = oemColorSwatches.find(c => c.code === activeCode) || oemColorSwatches[0];

  const handleSelect = (color) => {
    setActiveCode(color.code);
    if (onSelectColor) onSelectColor(color);
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-revox-neutral-border shadow-card">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h4 className="font-bold text-revox-dark flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-revox-red" />
            Bảng Mã Màu Da Ô Tô OEM REVOX
          </h4>
          <p className="text-xs text-revox-neutral-dark mt-0.5">
            Pha màu chính xác 100% theo mã nội thất của từng hãng xe
          </p>
        </div>
        <div className="text-right">
          <span className="text-xs font-semibold text-revox-red bg-revox-red-light px-2.5 py-1 rounded-full">
            {activeColor.brand}
          </span>
        </div>
      </div>

      {/* Swatches Grid */}
      <div className="grid grid-cols-4 sm:grid-cols-6 gap-3 mb-4">
        {oemColorSwatches.map((color) => {
          const isSelected = color.code === activeCode;
          return (
            <button
              key={color.code}
              type="button"
              onClick={() => handleSelect(color)}
              className={`group flex flex-col items-center gap-1.5 p-2 rounded-xl transition-all duration-200 border ${
                isSelected 
                  ? 'border-revox-red bg-revox-red-light/40 shadow-sm scale-105' 
                  : 'border-transparent hover:border-revox-neutral-border hover:bg-revox-light'
              }`}
            >
              <div
                className="w-10 h-10 rounded-full shadow-inner relative flex items-center justify-center transition-transform group-hover:scale-105 border border-black/10"
                style={{ backgroundColor: color.hex }}
              >
                {isSelected && (
                  <Check className={`w-4 h-4 ${
                    ['#151516', '#3A2B25', '#6D1B27', '#5C5F63'].includes(color.hex)
                      ? 'text-white'
                      : 'text-revox-dark'
                  }`} />
                )}
              </div>
              <span className="text-[11px] font-medium text-revox-dark text-center line-clamp-1 w-full">
                {color.name.split(' ')[1] || color.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Color Info Card */}
      <div className="p-3.5 bg-revox-light rounded-xl flex items-center justify-between border border-revox-neutral-border/60">
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-lg shadow-sm border border-black/15"
            style={{ backgroundColor: activeColor.hex }}
          />
          <div>
            <div className="text-sm font-bold text-revox-dark">{activeColor.name}</div>
            <div className="text-xs text-revox-neutral-dark">
              Mã: <code className="font-mono font-semibold text-revox-dark">{activeColor.code}</code> · Hãng: {activeColor.brand}
            </div>
          </div>
        </div>
        <div className="text-xs font-semibold text-revox-dark">
          Độ chính xác <span className="text-revox-red">100% OEM</span>
        </div>
      </div>
    </div>
  );
};

