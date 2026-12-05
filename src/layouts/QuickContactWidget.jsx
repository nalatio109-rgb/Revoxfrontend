import React, { useState, useEffect } from 'react';
import { Phone, MessageSquare, ArrowUp, FileText } from 'lucide-react';
import { companyInfo } from '../data/companyInfo';
import { Link } from 'react-router-dom';

export const QuickContactWidget = ({ onOpenConsultation }) => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 350) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-4 sm:bottom-6 right-3 sm:right-6 z-40 flex flex-col items-end gap-2 sm:gap-2.5">
      {/* Back to top button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-revox-dark text-white hover:bg-revox-red transition-all duration-300 shadow-lg flex items-center justify-center group animate-fade-in"
          aria-label="Lên đầu trang"
        >
          <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5 group-hover:-translate-y-0.5 transition-transform" />
        </button>
      )}

      {/* Quote shortcut pill */}
      <Link
        to="/bao-gia"
        className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-full bg-white text-revox-dark text-xs font-bold shadow-card hover:shadow-card-hover border border-revox-neutral-border hover:border-revox-red transition-all group"
      >
        <FileText className="w-4 h-4 text-revox-red" />
        <span>Báo giá nhanh</span>
      </Link>

      {/* Zalo Button */}
      <a
        href={companyInfo.socials.zalo}
        target="_blank"
        rel="noreferrer"
        className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#0068FF] text-white hover:opacity-90 transition-all shadow-lg flex items-center justify-center font-bold text-xs relative group"
        title="Chat Zalo Kỹ thuật viên"
      >
        <span className="font-extrabold text-xs sm:text-sm tracking-tighter">Zalo</span>
        <span className="absolute -top-1 -right-1 w-3 h-3 sm:w-3.5 sm:h-3.5 bg-green-500 rounded-full border-2 border-white animate-pulse" />
      </a>

      {/* Call Hotline Button */}
      <a
        href={`tel:${companyInfo.hotlineTel}`}
        className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-revox-red text-white hover:bg-revox-red-hover transition-all shadow-red-glow flex items-center justify-center relative group animate-pulse-subtle"
        title={`Gọi hotline: ${companyInfo.hotlinesText}`}
      >
        <Phone className="w-4 h-4 sm:w-5 sm:h-5 group-hover:rotate-12 transition-transform" />
        <span className="absolute -top-1 -right-1 w-3 h-3 sm:w-3.5 sm:h-3.5 bg-green-500 rounded-full border-2 border-white" />
      </a>
    </div>
  );
};

