import React, { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { MobileDrawer } from './MobileDrawer';
import { QuickContactWidget } from './QuickContactWidget';
import { ConsultationModal } from './ConsultationModal';

export const RootLayout = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [selectedProductForModal, setSelectedProductForModal] = useState(null);
  const location = useLocation();
  const isHome = location.pathname === '/';

  // Scroll to top automatically when route changes
  useEffect(() => {
    window.scrollTo(0, 0);
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const handleOpenConsultation = (product = null) => {
    setSelectedProductForModal(product);
    setIsConsultationOpen(true);
  };

  const handleCloseConsultation = () => {
    setIsConsultationOpen(false);
    setSelectedProductForModal(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-revox-dark">
      {/* Navigation Header */}
      <Navbar
        onOpenConsultation={() => handleOpenConsultation()}
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
      />

      {/* Mobile Drawer */}
      <MobileDrawer
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        onOpenConsultation={() => handleOpenConsultation()}
      />

      {/* Main Page Content: pt-0 on homepage so Hero touches top:0 seamlessly under the dark navbar */}
      <main className={`flex-1 ${isHome ? 'pt-0' : 'pt-20 sm:pt-24'}`}>
        <Outlet context={{ onOpenConsultation: handleOpenConsultation }} />
      </main>

      {/* Rich 4-Column Footer */}
      <Footer onOpenConsultation={() => handleOpenConsultation()} />

      {/* Floating Action Buttons */}
      <QuickContactWidget onOpenConsultation={() => handleOpenConsultation()} />

      {/* Global Consultation & Quote Modal */}
      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={handleCloseConsultation}
        defaultProduct={selectedProductForModal}
      />
    </div>
  );
};

export default RootLayout;
