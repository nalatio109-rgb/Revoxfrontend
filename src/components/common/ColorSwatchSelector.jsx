import React, { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';

const basicColorSwatches = [
  { code: 'RV-01', name: 'Đen', hex: '#1C1C1E', isDark: true },
  { code: 'RV-02', name: 'Trắng', hex: '#FFFFFF', isDark: false },
  { code: 'RV-03', name: 'Xanh dương', hex: '#1D549F', isDark: true },
  { code: 'RV-04', name: 'Vàng', hex: '#EAC823', isDark: false },
  { code: 'RV-05', name: 'Đỏ', hex: '#BC2328', isDark: true },
  { code: 'RV-06', name: 'Lục', hex: '#1E6F43', isDark: true },
  { code: 'RV-07', name: 'Nâu', hex: '#6F4C38', isDark: true },
  { code: 'RV-08', name: 'Đỏ đô', hex: '#5C2232', isDark: true },
  { code: 'RV-09', name: 'Be', hex: '#D5C0A0', isDark: false }
];

export const ColorSwatchSelector = ({ onSelectColor, selectedCode }) => {
  const [activeCode, setActiveCode] = useState(selectedCode || basicColorSwatches[0].code);
  const activeColor = basicColorSwatches.find((c) => c.code === activeCode) || basicColorSwatches[0];

  const handleSelect = (color) => {
    setActiveCode(color.code);
    if (onSelectColor) onSelectColor(color);
  };

  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 border border-revox-neutral-border shadow-card">
      <div className="flex items-center justify-between gap-2 mb-4">
        <div>
          <h4 className="font-bold text-revox-dark flex items-center gap-2 text-sm sm:text-base">
            <Sparkles className="w-4 h-4 text-revox-red" />
            <span>9 Màu Cơ Bản REVOX</span>
          </h4>
          <p className="text-xs text-revox-neutral-dark mt-0.5">
            Hệ màu gốc tiêu chuẩn, dễ dàng pha phối chuẩn theo mọi mã màu nội thất ô tô
          </p>
        </div>
        <span className="text-[11px] font-bold text-revox-red bg-revox-red-light px-2.5 py-1 rounded-full shrink-0">
          9 màu gốc
        </span>
      </div>

      {/* 9 Basic Color Swatches */}
      <div className="grid grid-cols-3 sm:grid-cols-9 gap-2 mb-4">
        {basicColorSwatches.map((color) => {
          const isSelected = color.code === activeCode;
          return (
            <button
              key={color.code}
              type="button"
              onClick={() => handleSelect(color)}
              className={`group flex flex-col items-center gap-1.5 p-1.5 rounded-xl transition-all duration-200 border cursor-pointer ${
                isSelected
                  ? 'border-revox-red bg-revox-red-light/40 shadow-sm'
                  : 'border-transparent hover:border-revox-neutral-border hover:bg-revox-light'
              }`}
            >
              <div
                className="w-full h-9 rounded-lg shadow-sm relative flex items-center justify-center transition-transform group-hover:scale-[1.04] border border-black/15"
                style={{ backgroundColor: color.hex }}
              >
                {isSelected && (
                  <Check
                    className={`w-4 h-4 ${color.isDark ? 'text-white' : 'text-revox-dark'}`}
                  />
                )}
              </div>
              <span className="text-[11px] font-semibold text-revox-dark text-center leading-tight">
                {color.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Color Info Card */}
      <div className="p-3 bg-revox-light rounded-xl flex items-center justify-between gap-3 border border-revox-neutral-border/60">
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-lg shadow-sm border border-black/15 shrink-0"
            style={{ backgroundColor: activeColor.hex }}
          />
          <div>
            <div className="text-xs sm:text-sm font-bold text-revox-dark">
              Màu đang chọn: <span className="text-revox-red">{activeColor.name}</span>
            </div>
            <div className="text-[11px] text-revox-neutral-dark">
              Mã hệ thống: <code className="font-mono font-semibold text-revox-dark">{activeColor.code}</code>
            </div>
          </div>
        </div>
        <div className="text-[11px] font-semibold text-revox-dark text-right shrink-0">
          Pha chuẩn <span className="text-revox-red font-bold">100% OEM</span>
        </div>
      </div>
    </div>
  );
};
