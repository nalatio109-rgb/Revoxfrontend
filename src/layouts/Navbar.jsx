import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { PhoneCall, Menu, Search, User, ShoppingCart } from 'lucide-react';
import { RevoxLogo } from '../components/common/RevoxLogo';

export const Navbar = ({ onOpenConsultation, onOpenMobileMenu }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 25) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Trang chủ', path: '/' },
    { name: 'Sản phẩm', path: '/san-pham' },
    { name: 'Về chúng tôi', path: '/gioi-thieu' },
    { name: 'Blog', path: '/kien-thuc' },
    { name: 'Liên hệ', path: '/lien-he' },
  ];

  // Dark aesthetic applies on the home hero and when scrolled
  const isDarkNav = isHome || isScrolled;

  return (
    <header className="fixed top-0 left-0 right-0 z-40 transition-all duration-300 py-3 sm:py-4 px-3 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <nav
          className={`transition-all duration-300 rounded-full px-4 sm:px-6 py-2 sm:py-2.5 flex items-center justify-between ${
            isScrolled
              ? 'bg-[#0B0D11]/95 backdrop-blur-md shadow-[0_10px_35px_rgba(0,0,0,0.7)] border border-white/10'
              : isHome
              ? 'bg-[#07080a]/60 backdrop-blur-md border border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.4)]'
              : 'bg-white/95 backdrop-blur-md shadow-card border border-revox-neutral-border/60'
          }`}
        >
          {/* Official REVOX Logo (White wordmark + red R on dark background) */}
          <Link to="/" className="flex items-center group py-0.5" title="REVOX - Trang chủ">
            <RevoxLogo
              variant={isDarkNav ? 'white' : 'dark'}
              className="h-6 sm:h-7 md:h-8 w-auto"
              showTagline={false}
            />
          </Link>

          {/* Desktop Navigation Menu (Center) */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const isActive =
                location.pathname === link.path ||
                (link.path !== '/' && location.pathname.startsWith(link.path));

              return (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={`relative px-3.5 py-1.5 text-xs sm:text-[13px] font-bold uppercase tracking-wider transition-colors duration-200 flex items-center gap-1.5 font-heading ${
                    isActive
                      ? isDarkNav
                        ? 'text-white font-bold'
                        : 'text-revox-red font-bold'
                      : isDarkNav
                      ? 'text-white/85 hover:text-white'
                      : 'text-revox-dark/80 hover:text-revox-red'
                  }`}
                >
                  <span>{link.name}</span>

                  {/* Active indicator: Red underline matching reference mock */}
                  {isActive && (
                    <span className="absolute -bottom-1 left-3 right-3 h-[2.5px] bg-[#E51D24] rounded-full shadow-[0_0_8px_rgba(229,29,36,0.85)]" />
                  )}
                </NavLink>
              );
            })}
          </div>

          {/* Right Actions: Search, User, Cart (matching reference) + Consultation Button */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search Icon */}
            <button
              type="button"
              onClick={() => {
                const el = document.getElementById('san-pham');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`p-2 rounded-full transition-colors cursor-pointer ${
                isDarkNav
                  ? 'text-white/80 hover:text-white hover:bg-white/10'
                  : 'text-revox-dark hover:text-revox-red hover:bg-revox-light'
              }`}
              title="Tìm kiếm"
              aria-label="Tìm kiếm sản phẩm"
            >
              <Search className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
            </button>

            {/* User Profile Icon */}
            <Link
              to="/lien-he"
              className={`p-2 rounded-full transition-colors hidden sm:flex items-center justify-center ${
                isDarkNav
                  ? 'text-white/80 hover:text-white hover:bg-white/10'
                  : 'text-revox-dark hover:text-revox-red hover:bg-revox-light'
              }`}
              title="Tài khoản / Liên hệ"
              aria-label="Tài khoản cá nhân"
            >
              <User className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
            </Link>

            {/* Shopping Cart Icon with Red '0' Badge (Exact match to reference) */}
            <button
              type="button"
              onClick={() => onOpenConsultation?.('Giỏ hàng / Báo giá')}
              className={`relative p-2 rounded-full transition-colors cursor-pointer ${
                isDarkNav
                  ? 'text-white/80 hover:text-white hover:bg-white/10'
                  : 'text-revox-dark hover:text-revox-red hover:bg-revox-light'
              }`}
              title="Giỏ hàng"
              aria-label="Giỏ hàng sản phẩm"
            >
              <ShoppingCart className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-[#E51D24] text-[10px] font-black text-white flex items-center justify-center shadow-[0_0_8px_rgba(229,29,36,0.9)]">
                0
              </span>
            </button>

            {/* Main Consultation CTA Button */}
            <button
              type="button"
              onClick={onOpenConsultation}
              className="hidden md:flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold text-white bg-[#E51D24] hover:bg-[#d0181e] transition-all duration-200 shadow-[0_0_15px_rgba(229,29,36,0.4)] hover:shadow-[0_0_20px_rgba(229,29,36,0.7)] active:scale-95 cursor-pointer"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Tư vấn</span>
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              type="button"
              onClick={onOpenMobileMenu}
              className={`lg:hidden p-2 rounded-full transition-colors ml-1 ${
                isDarkNav
                  ? 'text-white hover:bg-white/10'
                  : 'text-revox-dark hover:bg-revox-light'
              }`}
              aria-label="Mở menu điều hướng"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
