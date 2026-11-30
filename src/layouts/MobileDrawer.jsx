import React from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { X, Phone, FileText, ChevronRight, MapPin, Mail, ShieldCheck } from 'lucide-react';
import { companyInfo } from '../data/companyInfo';
import { RevoxLogo } from '../components/common/RevoxLogo';

export const MobileDrawer = ({ isOpen, onClose, onOpenConsultation }) => {
  const location = useLocation();

  if (!isOpen) return null;

  const navLinks = [
    { name: 'Trang chủ', path: '/' },
    { name: 'Studio Nội Thất', path: '/studio' },
    { name: 'Giới thiệu', path: '/gioi-thieu' },
    { name: 'Sản phẩm', path: '/san-pham' },
    { name: 'Giải pháp', path: '/giai-phap' },
    { name: 'Dự án thực tế', path: '/du-an' },
    { name: 'Kiến thức & Kỹ thuật', path: '/kien-thuc' },
    { name: 'Bảng báo giá', path: '/bao-gia' },
    { name: 'Liên hệ', path: '/lien-he' },
  ];

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Drawer panel */}
      <div className="fixed inset-y-0 right-0 max-w-xs w-full bg-white shadow-2xl flex flex-col z-10 animate-fade-in">
        {/* Drawer Header */}
        <div className="p-5 border-b border-revox-neutral-border flex items-center justify-between">
          <Link to="/" onClick={onClose} className="flex items-center">
            <RevoxLogo variant="dark" className="h-7 w-auto" />
          </Link>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-revox-light text-revox-neutral-dark hover:text-revox-dark transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Navigation Links */}
        <div className="flex-1 overflow-y-auto p-5 space-y-1">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path || 
              (link.path !== '/' && location.pathname.startsWith(link.path));

            return (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={onClose}
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-revox-red-light text-revox-red border-l-4 border-revox-red'
                    : 'text-revox-dark hover:bg-revox-light'
                }`}
              >
                <span>{link.name}</span>
                <ChevronRight className={`w-4 h-4 ${isActive ? 'text-revox-red' : 'text-revox-neutral'}`} />
              </NavLink>
            );
          })}

          {/* Hotline & Quick info card in drawer */}
          <div className="pt-6 mt-6 border-t border-revox-neutral-border space-y-3">
            <div className="bg-revox-light rounded-xl p-3.5 space-y-2 text-xs">
              <div className="flex items-center gap-2 text-revox-dark font-bold">
                <Phone className="w-3.5 h-3.5 text-revox-red" />
                <span>Hotline Kỹ thuật 24/7:</span>
              </div>
              <a href={`tel:${companyInfo.hotline.replace(/\./g, '')}`} className="block text-base font-extrabold text-revox-red pl-5.5">
                {companyInfo.hotline}
              </a>
              <p className="text-[11px] text-revox-neutral-dark pl-5.5">
                Tư vấn pha màu & xử lý ca khó cho Garage
              </p>
            </div>
          </div>
        </div>

        {/* Drawer Footer CTA */}
        <div className="p-5 border-t border-revox-neutral-border bg-revox-light/50 space-y-2">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenConsultation();
            }}
            className="w-full py-3 rounded-xl text-sm font-bold text-white bg-revox-red hover:bg-revox-red-hover transition-colors shadow-red-glow flex items-center justify-center gap-2"
          >
            <Phone className="w-4 h-4" />
            <span>Nhận tư vấn kỹ thuật</span>
          </button>

          <Link
            to="/bao-gia"
            onClick={onClose}
            className="w-full py-2.5 rounded-xl text-xs font-semibold text-revox-dark bg-white border border-revox-neutral-border hover:bg-revox-light transition-colors flex items-center justify-center gap-2"
          >
            <FileText className="w-3.5 h-3.5 text-revox-red" />
            <span>Xem bảng báo giá chi tiết</span>
          </Link>

          <Link
            to="/admin"
            onClick={onClose}
            className="w-full py-2.5 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-revox-red" />
            <span>Cổng Quản Trị (Admin Portal)</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

