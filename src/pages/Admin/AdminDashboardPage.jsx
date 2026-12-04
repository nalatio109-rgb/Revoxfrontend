import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  PhoneCall,
  FileText,
  CheckCircle2,
  Search,
  Car,
  Lock,
  LogOut,
  Package,
  Plus,
  Pencil,
  Trash2,
  ExternalLink,
  Star,
  AlertTriangle,
  MessageSquare,
  Play,
  X
} from 'lucide-react';
import { apiService } from '../../services/apiService';
import { useProducts } from '../../hooks/useProducts';
import { useReviews } from '../../hooks/useReviews';
import { AuthModal } from '../../components/auth/AuthModal';
import { ProductFormPanel } from './components/ProductFormPanel';

const DEFAULT_PRODUCT_IMAGE = '/images/products/home/revox-vpl-4kg-800.webp';

export const AdminDashboardPage = () => {
  const [currentUser, setCurrentUser] = useState(() => apiService.getCurrentUser());
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('products'); // 'products' | 'consultations' | 'quotes' | 'reviews'
  const [consultations, setConsultations] = useState([]);
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [productCategoryFilter, setProductCategoryFilter] = useState('all');
  const [reviewRatingFilter, setReviewRatingFilter] = useState('all');

  // Product & Review management states (live-synced with Storefront)
  const { products, categories, refreshProducts } = useProducts();
  const { reviews, refreshReviews } = useReviews();
  const [isProductFormOpen, setIsProductFormOpen] = useState(true);
  const [editingProduct, setEditingProduct] = useState(null);
  const [deletingProduct, setDeletingProduct] = useState(null);
  const [deletingReview, setDeletingReview] = useState(null);
  const [previewMedia, setPreviewMedia] = useState(null);
  const [toast, setToast] = useState(null);
  const productFormRef = useRef(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(timer);
  }, [toast]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [cData, qData] = await Promise.all([
        apiService.getConsultations(),
        apiService.getQuotes(),
        refreshReviews(),
        refreshProducts()
      ]);
      setConsultations(cData || []);
      setQuotes(qData || []);
    } catch (err) {
      console.error('Error fetching admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (currentUser) {
      fetchData();
    }
  }, [currentUser]);

  const handleUpdateStatus = async (id, newStatus) => {
    await apiService.updateConsultationStatus(id, newStatus);
    setConsultations((prev) =>
      prev.map((item) => (item._id === id || item.id === id ? { ...item, status: newStatus } : item))
    );
  };

  const scrollToProductForm = () => {
    setTimeout(() => {
      if (productFormRef.current) {
        const y = productFormRef.current.getBoundingClientRect().top + window.scrollY - 24;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    }, 60);
  };

  const handleOpenCreateProduct = () => {
    setActiveTab('products');
    setEditingProduct(null);
    setIsProductFormOpen(true);
    scrollToProductForm();
  };

  const handleOpenEditProduct = (product) => {
    setActiveTab('products');
    setEditingProduct(product);
    setIsProductFormOpen(true);
    scrollToProductForm();
  };

  const handleSaveProduct = async (payload) => {
    if (editingProduct) {
      const targetId = editingProduct.id || editingProduct._id;
      await apiService.updateProduct(targetId, payload);
      setEditingProduct(null);
      showToast(`Đã cập nhật sản phẩm "${payload.name}" (${payload.code}).`);
    } else {
      await apiService.createProduct(payload);
      showToast(`Đã thêm sản phẩm mới "${payload.name}" (${payload.code}).`);
    }
  };

  const handleToggleFeatured = async (product) => {
    const targetId = product.id || product._id;
    const nextValue = !product.isFeatured;
    await apiService.updateProduct(targetId, { isFeatured: nextValue });
    showToast(
      nextValue
        ? `Đã đánh dấu nổi bật: ${product.code}`
        : `Đã bỏ nổi bật: ${product.code}`
    );
  };

  const handleConfirmDeleteProduct = async () => {
    if (!deletingProduct) return;
    const targetId = deletingProduct.id || deletingProduct._id;
    const name = deletingProduct.name;
    const code = deletingProduct.code;
    await apiService.deleteProduct(targetId);
    setDeletingProduct(null);
    showToast(`Đã xóa sản phẩm "${name}" (${code}).`);
  };

  const handleConfirmDeleteReview = async () => {
    if (!deletingReview) return;
    const targetId = deletingReview.id || deletingReview._id;
    const authorName = deletingReview.author || 'Khách hàng';
    await apiService.deleteReview(targetId);
    setDeletingReview(null);
    showToast(`Đã xóa đánh giá của "${authorName}".`);
  };

  const handleExportData = () => {
    const dataToExport = {
      products,
      consultations,
      quotes,
      exportedAt: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(dataToExport, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `REVOX_Admin_Backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const filteredConsultations = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return consultations.filter((item) => {
      const matchesSearch =
        !q ||
        (item.fullName || item.name || '').toLowerCase().includes(q) ||
        (item.phone || '').includes(q) ||
        (item.carModel || '').toLowerCase().includes(q);
      const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [consultations, searchQuery, statusFilter]);

  const filteredQuotes = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return quotes.filter((item) => {
      if (!q) return true;
      return (
        (item.fullName || '').toLowerCase().includes(q) ||
        (item.workshopName || '').toLowerCase().includes(q) ||
        (item.phone || '').includes(q)
      );
    });
  }, [quotes, searchQuery]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return products.filter((item) => {
      const matchesCategory =
        productCategoryFilter === 'all' || item.category === productCategoryFilter;
      const matchesSearch =
        !q ||
        (item.code || '').toLowerCase().includes(q) ||
        (item.name || '').toLowerCase().includes(q) ||
        (item.surfaceType || '').toLowerCase().includes(q) ||
        (item.summary || '').toLowerCase().includes(q) ||
        (item.categoryName || '').toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [products, searchQuery, productCategoryFilter]);

  const filteredReviews = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return reviews.filter((item) => {
      const ratingNum = Math.min(5, Math.max(1, Number(item.rating) || 5));
      const matchesRating =
        reviewRatingFilter === 'all' || String(ratingNum) === reviewRatingFilter;
      const matchesSearch =
        !q ||
        (item.author || '').toLowerCase().includes(q) ||
        (item.quote || '').toLowerCase().includes(q) ||
        (item.role || '').toLowerCase().includes(q);
      return matchesRating && matchesSearch;
    });
  }, [reviews, searchQuery, reviewRatingFilter]);

  const pendingConsultationsCount = consultations.filter((c) => c.status === 'pending').length;
  const featuredProductsCount = products.filter((p) => p.isFeatured).length;
  const averageReviewRating = reviews.length
    ? (reviews.reduce((sum, r) => sum + (Number(r.rating) || 5), 0) / reviews.length).toFixed(1)
    : null;

  const searchPlaceholder =
    activeTab === 'products'
      ? 'Tìm mã SP, tên, bề mặt...'
      : activeTab === 'quotes'
      ? 'Tìm người liên hệ, garage, SĐT...'
      : activeTab === 'reviews'
      ? 'Tìm tên khách, nội dung đánh giá...'
      : 'Tìm tên, SĐT, dòng xe...';

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-slate-200 shadow-xl text-center space-y-4">
          <div className="w-16 h-16 rounded-3xl bg-red-50 text-revox-red flex items-center justify-center mx-auto shadow-sm">
            <Lock className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-black text-slate-900">Khu Vực Quản Trị Viên</h2>
          <p className="text-xs text-slate-500 leading-relaxed">
            Vui lòng đăng nhập bằng tài khoản Quản trị để quản lý danh mục sản phẩm, yêu cầu tư vấn và báo giá khách hàng.
          </p>
          <button
            onClick={() => setIsAuthModalOpen(true)}
            className="w-full py-3.5 rounded-2xl bg-revox-red hover:bg-revox-red-hover text-white text-xs font-black shadow-red-glow transition cursor-pointer"
          >
            Đăng nhập / Đăng ký ngay
          </button>
          <AuthModal
            isOpen={isAuthModalOpen}
            onClose={() => setIsAuthModalOpen(false)}
            onLoginSuccess={(u) => {
              setCurrentUser(u);
              fetchData();
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-[1440px] mx-auto space-y-6">

        {/* Toast Notification */}
        {toast && (
          <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-xl border border-white/10 flex items-center gap-2.5 text-xs font-bold animate-fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{toast.message}</span>
          </div>
        )}

        {/* 2-Column Workspace: Left Vertical Sidebar + Right Main Content */}
        <div className="flex flex-col lg:flex-row items-start gap-6">

          {/* Left Vertical Sidebar */}
          <aside className="w-full lg:w-72 shrink-0 lg:sticky lg:top-8 lg:h-[calc(100vh-4rem)] flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('products');
                  setSearchQuery('');
                }}
                className={`w-full text-left bg-white p-5 rounded-2xl border shadow-sm flex items-center justify-between transition cursor-pointer ${
                  activeTab === 'products'
                    ? 'border-revox-red ring-2 ring-red-100'
                    : 'border-slate-200/80 hover:border-slate-300'
                }`}
              >
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Danh mục sản phẩm</p>
                  <p className="text-2xl font-black text-slate-900 mt-1">{products.length}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">{featuredProductsCount} sản phẩm nổi bật</p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-red-50 text-revox-red flex items-center justify-center font-bold shrink-0">
                  <Package className="w-6 h-6" />
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveTab('consultations');
                  setSearchQuery('');
                }}
                className={`w-full text-left bg-white p-5 rounded-2xl border shadow-sm flex items-center justify-between relative overflow-hidden transition cursor-pointer ${
                  activeTab === 'consultations'
                    ? 'border-revox-red ring-2 ring-red-100'
                    : 'border-red-100 hover:border-red-200'
                }`}
              >
                <div className="absolute top-0 right-0 w-2 h-full bg-revox-red" />
                <div>
                  <p className="text-xs font-semibold text-revox-red uppercase tracking-wider flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-revox-red animate-ping" />
                    Chờ gọi tư vấn
                  </p>
                  <p className="text-2xl font-black text-revox-red mt-1">
                    {pendingConsultationsCount}
                    <span className="text-xs font-bold text-slate-400 ml-1.5">/ {consultations.length} tổng</span>
                  </p>
                  <p className="text-[11px] text-slate-400 mt-0.5">Cần liên hệ trong 15 phút</p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-red-50 text-revox-red flex items-center justify-center font-bold shrink-0">
                  <PhoneCall className="w-6 h-6" />
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveTab('quotes');
                  setSearchQuery('');
                }}
                className={`w-full text-left bg-white p-5 rounded-2xl border shadow-sm flex items-center justify-between transition cursor-pointer ${
                  activeTab === 'quotes'
                    ? 'border-amber-400 ring-2 ring-amber-100'
                    : 'border-slate-200/80 hover:border-slate-300'
                }`}
              >
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Yêu cầu báo giá</p>
                  <p className="text-2xl font-black text-slate-900 mt-1">{quotes.length}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">Xưởng & Garage đối tác</p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold shrink-0">
                  <FileText className="w-6 h-6" />
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveTab('reviews');
                  setSearchQuery('');
                }}
                className={`w-full text-left bg-white p-5 rounded-2xl border shadow-sm flex items-center justify-between transition cursor-pointer ${
                  activeTab === 'reviews'
                    ? 'border-revox-red ring-2 ring-red-100'
                    : 'border-slate-200/80 hover:border-slate-300'
                }`}
              >
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Đánh giá khách hàng</p>
                  <p className="text-2xl font-black text-slate-900 mt-1">{reviews.length}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    {averageReviewRating ? `Trung bình ${averageReviewRating} / 5 sao` : 'Chỉ xem & xóa'}
                  </p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-500 flex items-center justify-center font-bold shrink-0">
                  <MessageSquare className="w-6 h-6" />
                </div>
              </button>
            </div>

            {/* Bottom Logout Button */}
            <button
              type="button"
              onClick={() => {
                apiService.logout();
                setCurrentUser(null);
              }}
              className="w-full py-3.5 px-4 rounded-2xl bg-white hover:bg-red-50 border border-slate-200/80 hover:border-red-200 text-slate-700 hover:text-revox-red text-xs font-bold shadow-sm transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Đăng xuất</span>
            </button>
          </aside>

          {/* Right Main Content */}
          <div className="flex-1 min-w-0 w-full space-y-6">

            {/* Inline Product Form directly on Admin page */}
        {activeTab === 'products' && isProductFormOpen && (
          <div ref={productFormRef}>
            <ProductFormPanel
              initialProduct={editingProduct}
              onSave={handleSaveProduct}
              onCancelEdit={() => setEditingProduct(null)}
              onClosePanel={() => {
                setIsProductFormOpen(false);
                setEditingProduct(null);
              }}
            />
          </div>
        )}

        {/* Navigation Tabs + Search Bar */}
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-4 sm:p-6 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100 pb-4">

            {/* Active Section Title */}
            <div className="flex items-center gap-2">
              {activeTab === 'products' ? (
                <div className="px-4 py-2 rounded-xl text-xs font-bold bg-revox-red text-white shadow-sm inline-flex items-center gap-2">
                  <Package className="w-3.5 h-3.5" />
                  <span>Quản lý sản phẩm ({products.length})</span>
                </div>
              ) : activeTab === 'consultations' ? (
                <div className="px-4 py-2 rounded-xl text-xs font-bold bg-revox-red text-white shadow-sm inline-flex items-center gap-2">
                  <Users className="w-3.5 h-3.5" />
                  <span>Yêu cầu tư vấn ({consultations.length})</span>
                  {pendingConsultationsCount > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-white text-revox-red font-black">
                      {pendingConsultationsCount}
                    </span>
                  )}
                </div>
              ) : activeTab === 'quotes' ? (
                <div className="px-4 py-2 rounded-xl text-xs font-bold bg-revox-red text-white shadow-sm inline-flex items-center gap-2">
                  <FileText className="w-3.5 h-3.5" />
                  <span>Báo giá đối tác ({quotes.length})</span>
                </div>
              ) : (
                <div className="px-4 py-2 rounded-xl text-xs font-bold bg-revox-red text-white shadow-sm inline-flex items-center gap-2">
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Đánh giá khách hàng ({reviews.length})</span>
                </div>
              )}
            </div>

            {/* Search & Filters */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder={searchPlaceholder}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-8 pr-4 py-1.5 text-xs rounded-xl bg-slate-100 border border-slate-200 focus:bg-white focus:outline-none focus:border-revox-red w-48 sm:w-60"
                />
              </div>

              {activeTab === 'products' && (
                <select
                  value={productCategoryFilter}
                  onChange={(e) => setProductCategoryFilter(e.target.value)}
                  className="py-1.5 px-3 text-xs rounded-xl bg-slate-100 border border-slate-200 text-slate-700 focus:outline-none cursor-pointer"
                >
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name} ({cat.count})
                    </option>
                  ))}
                </select>
              )}

              {activeTab === 'consultations' && (
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="py-1.5 px-3 text-xs rounded-xl bg-slate-100 border border-slate-200 text-slate-700 focus:outline-none"
                >
                  <option value="all">Tất cả trạng thái</option>
                  <option value="pending">Chờ gọi điện</option>
                  <option value="contacted">Đã liên hệ</option>
                  <option value="completed">Đã hoàn thành</option>
                </select>
              )}

              {activeTab === 'reviews' && (
                <select
                  value={reviewRatingFilter}
                  onChange={(e) => setReviewRatingFilter(e.target.value)}
                  className="py-1.5 px-3 text-xs rounded-xl bg-slate-100 border border-slate-200 text-slate-700 focus:outline-none cursor-pointer"
                >
                  <option value="all">Tất cả số sao</option>
                  <option value="5">5 sao</option>
                  <option value="4">4 sao</option>
                  <option value="3">3 sao</option>
                  <option value="2">2 sao</option>
                  <option value="1">1 sao</option>
                </select>
              )}
            </div>
          </div>

          {/* Tab Content */}
          {activeTab === 'products' ? (
            <div className="space-y-3">
              {/* Sub-bar showing filtered count + quick add */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <span>
                  Hiển thị <strong className="text-slate-900">{filteredProducts.length}</strong> / {products.length} sản phẩm
                </span>
                <button
                  type="button"
                  onClick={handleOpenCreateProduct}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-revox-red hover:underline cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Thêm sản phẩm mới ngay</span>
                </button>
              </div>

              <div className="overflow-x-auto">
                {filteredProducts.length === 0 ? (
                  <div className="py-14 text-center space-y-3">
                    <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                      <Package className="w-6 h-6" />
                    </div>
                    <p className="text-slate-500 text-xs font-semibold">
                      {products.length === 0
                        ? 'Chưa có sản phẩm nào trong hệ thống. Hãy thêm sản phẩm đầu tiên!'
                        : 'Không tìm thấy sản phẩm nào phù hợp với bộ lọc hiện tại.'}
                    </p>
                    <button
                      type="button"
                      onClick={handleOpenCreateProduct}
                      className="px-4 py-2 rounded-xl bg-revox-red text-white text-xs font-bold hover:bg-revox-red-hover transition cursor-pointer inline-flex items-center gap-1.5"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Thêm sản phẩm mới</span>
                    </button>
                  </div>
                ) : (
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="bg-slate-50 text-slate-600 font-bold border-b border-slate-100">
                        <th className="py-3 px-4">Sản phẩm</th>
                        <th className="py-3 px-4">Danh mục & Bề mặt</th>
                        <th className="py-3 px-4">Quy cách</th>
                        <th className="py-3 px-4 text-center">Nổi bật</th>
                        <th className="py-3 px-4 text-right">Thao tác</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                      {filteredProducts.map((product) => {
                        const prodId = product.id || product._id;
                        return (
                          <tr key={prodId} className="hover:bg-slate-50/80 transition">
                            <td className="py-3.5 px-4">
                              <div className="flex items-center gap-3 min-w-[260px]">
                                <div className="relative w-12 h-12 rounded-xl bg-slate-100 border border-slate-200/80 overflow-hidden shrink-0 flex items-center justify-center p-1">
                                  <img
                                    src={product.imageUrl || product.image || DEFAULT_PRODUCT_IMAGE}
                                    alt={product.name}
                                    className="w-full h-full object-contain"
                                    onError={(e) => {
                                      e.target.onerror = null;
                                      e.target.src = DEFAULT_PRODUCT_IMAGE;
                                    }}
                                  />
                                  {product.images?.length > 1 && (
                                    <span className="absolute bottom-0.5 right-0.5 px-1 rounded bg-slate-900/80 text-white text-[9px] font-bold leading-tight">
                                      +{product.images.length - 1}
                                    </span>
                                  )}
                                </div>
                                <div className="min-w-0">
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <span className="px-2 py-0.5 rounded-md bg-red-50 text-revox-red font-mono font-black text-[10px] border border-red-100">
                                      {product.code}
                                    </span>
                                    <span className="font-bold text-slate-900 truncate max-w-[260px]" title={product.name}>
                                      {product.name}
                                    </span>
                                  </div>
                                  <p
                                    className="text-[11px] text-slate-500 mt-1 line-clamp-1 max-w-md"
                                    title={product.summary || product.description}
                                  >
                                    {product.summary || product.description || 'Chưa có mô tả ngắn'}
                                  </p>
                                </div>
                              </div>
                            </td>

                            <td className="py-3.5 px-4 min-w-[180px]">
                              <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-200/80">
                                {product.categoryName || product.category}
                              </span>
                              <p className="text-[11px] text-slate-500 mt-1 line-clamp-1 max-w-[210px]" title={product.surfaceType}>
                                {product.surfaceType || 'Nội thất ô tô'}
                              </p>
                            </td>

                            <td className="py-3.5 px-4 min-w-[150px]">
                              <p className="font-semibold text-slate-800 text-[11px]">
                                {product.specifications?.capacity || 'Theo quy cách chuẩn'}
                              </p>
                              <p className="text-[10px] text-slate-400 mt-0.5 line-clamp-1 max-w-[170px]" title={product.specifications?.base}>
                                {product.specifications?.base || 'Hệ chuyên dụng REVOX'}
                              </p>
                            </td>

                            <td className="py-3.5 px-4 text-center">
                              <button
                                type="button"
                                onClick={() => handleToggleFeatured(product)}
                                title={product.isFeatured ? 'Bỏ đánh dấu nổi bật' : 'Đánh dấu sản phẩm nổi bật'}
                                className={`p-2 rounded-xl border transition cursor-pointer ${
                                  product.isFeatured
                                    ? 'bg-amber-50 border-amber-200 text-amber-500'
                                    : 'bg-white border-slate-200 text-slate-300 hover:text-amber-400 hover:border-amber-200'
                                }`}
                              >
                                <Star className={`w-4 h-4 ${product.isFeatured ? 'fill-amber-400' : ''}`} />
                              </button>
                            </td>

                            <td className="py-3.5 px-4">
                              <div className="flex items-center justify-end gap-1.5">
                                <Link
                                  to={`/san-pham/${prodId}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition"
                                  title="Xem trang sản phẩm"
                                >
                                  <ExternalLink className="w-3.5 h-3.5" />
                                </Link>

                                <button
                                  type="button"
                                  onClick={() => handleOpenEditProduct(product)}
                                  className="px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-[11px] transition inline-flex items-center gap-1 cursor-pointer"
                                  title="Chỉnh sửa sản phẩm"
                                >
                                  <Pencil className="w-3 h-3" />
                                  <span>Sửa</span>
                                </button>

                                <button
                                  type="button"
                                  onClick={() => setDeletingProduct(product)}
                                  className="px-3 py-1.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 font-bold text-[11px] transition inline-flex items-center gap-1 cursor-pointer"
                                  title="Xóa sản phẩm"
                                >
                                  <Trash2 className="w-3 h-3" />
                                  <span>Xóa</span>
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          ) : activeTab === 'consultations' ? (
            <div className="overflow-x-auto">
              {filteredConsultations.length === 0 ? (
                <div className="py-12 text-center text-slate-400 text-xs">
                  Không tìm thấy yêu cầu tư vấn nào phù hợp.
                </div>
              ) : (
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="bg-slate-50 text-slate-600 font-bold border-b border-slate-100">
                      <th className="py-3 px-4">Thời gian</th>
                      <th className="py-3 px-4">Khách hàng</th>
                      <th className="py-3 px-4">Số điện thoại</th>
                      <th className="py-3 px-4">Dòng xe & Dịch vụ</th>
                      <th className="py-3 px-4">Ghi chú</th>
                      <th className="py-3 px-4 text-center">Trạng thái</th>
                      <th className="py-3 px-4 text-center">Hành động</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {filteredConsultations.map((item) => {
                      const itemId = item._id || item.id;
                      return (
                        <tr key={itemId} className="hover:bg-slate-50/70 transition">
                          <td className="py-3.5 px-4 text-[11px] text-slate-400 whitespace-nowrap">
                            {new Date(item.createdAt).toLocaleString('vi-VN', {
                              hour: '2-digit',
                              minute: '2-digit',
                              day: '2-digit',
                              month: '2-digit'
                            })}
                          </td>
                          <td className="py-3.5 px-4 font-bold text-slate-900">
                            {item.fullName || item.name || 'Khách vãng lai'}
                          </td>
                          <td className="py-3.5 px-4">
                            <a
                              href={`tel:${item.phone}`}
                              className="font-mono font-bold text-revox-red hover:underline inline-flex items-center gap-1"
                            >
                              <PhoneCall className="w-3 h-3" />
                              <span>{item.phone}</span>
                            </a>
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="font-semibold text-slate-800 flex items-center gap-1">
                              <Car className="w-3 h-3 text-slate-400" />
                              <span>{item.carModel || 'Chưa rõ xe'}</span>
                            </div>
                            <div className="text-[11px] text-slate-500 mt-0.5">
                              {item.serviceNeed}
                            </div>
                          </td>
                          <td className="py-3.5 px-4 max-w-xs text-[11px] text-slate-600 truncate" title={item.notes}>
                            {item.notes || 'Không có ghi chú'}
                          </td>
                          <td className="py-3.5 px-4 text-center">
                            <span className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold ${
                              item.status === 'pending'
                                ? 'bg-red-100 text-red-700 border border-red-200'
                                : item.status === 'contacted'
                                ? 'bg-amber-100 text-amber-800 border border-amber-200'
                                : 'bg-green-100 text-green-800 border border-green-200'
                            }`}>
                              {item.status === 'pending' ? 'Chờ gọi điện' : item.status === 'contacted' ? 'Đã liên hệ' : 'Hoàn thành'}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-center">
                            <select
                              value={item.status}
                              onChange={(e) => handleUpdateStatus(itemId, e.target.value)}
                              className="text-[11px] font-bold py-1 px-2 rounded-lg bg-slate-100 border border-slate-200 text-slate-700 cursor-pointer"
                            >
                              <option value="pending">Chờ gọi</option>
                              <option value="contacted">Đã gọi</option>
                              <option value="completed">Đã chốt</option>
                            </select>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
            </div>
          ) : activeTab === 'quotes' ? (
            <div className="overflow-x-auto">
              {filteredQuotes.length === 0 ? (
                <div className="py-12 text-center text-slate-400 text-xs">
                  Không tìm thấy yêu cầu báo giá nào.
                </div>
              ) : (
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="bg-slate-50 text-slate-600 font-bold border-b border-slate-100">
                      <th className="py-3 px-4">Thời gian</th>
                      <th className="py-3 px-4">Người liên hệ</th>
                      <th className="py-3 px-4">Xưởng / Garage</th>
                      <th className="py-3 px-4">Khu vực</th>
                      <th className="py-3 px-4">Gói quan tâm</th>
                      <th className="py-3 px-4">Sản lượng dự kiến</th>
                      <th className="py-3 px-4">Số điện thoại</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {filteredQuotes.map((q) => (
                      <tr key={q._id || q.id} className="hover:bg-slate-50/70 transition">
                        <td className="py-3.5 px-4 text-[11px] text-slate-400 whitespace-nowrap">
                          {new Date(q.createdAt).toLocaleString('vi-VN', {
                            hour: '2-digit',
                            minute: '2-digit',
                            day: '2-digit',
                            month: '2-digit'
                          })}
                        </td>
                        <td className="py-3.5 px-4 font-bold text-slate-900">{q.fullName}</td>
                        <td className="py-3.5 px-4 font-semibold text-slate-800">{q.workshopName}</td>
                        <td className="py-3.5 px-4">{q.city}</td>
                        <td className="py-3.5 px-4 font-bold text-revox-red">{q.productCategory}</td>
                        <td className="py-3.5 px-4 text-slate-500">{q.estimatedQuantity}</td>
                        <td className="py-3.5 px-4">
                          <a
                            href={`tel:${q.phone}`}
                            className="font-mono font-bold text-revox-red hover:underline"
                          >
                            {q.phone}
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto">
              {filteredReviews.length === 0 ? (
                <div className="py-12 text-center text-slate-400 text-xs">
                  Chưa có đánh giá nào từ khách hàng.
                </div>
              ) : (
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="bg-slate-50 text-slate-600 font-bold border-b border-slate-100">
                      <th className="py-3 px-4">Thời gian</th>
                      <th className="py-3 px-4">Khách hàng</th>
                      <th className="py-3 px-4">Số sao</th>
                      <th className="py-3 px-4">Nội dung đánh giá</th>
                      <th className="py-3 px-4">Ảnh / Video</th>
                      <th className="py-3 px-4 text-right">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {filteredReviews.map((review) => {
                      const starCount = Math.min(5, Math.max(1, Number(review.rating) || 5));
                      const mediaItems = Array.isArray(review.media) ? review.media.filter((m) => m?.url) : [];
                      return (
                        <tr key={review._id || review.id} className="hover:bg-slate-50/70 transition align-top">
                          <td className="py-3.5 px-4 text-[11px] text-slate-400 whitespace-nowrap">
                            {review.createdAt
                              ? new Date(review.createdAt).toLocaleString('vi-VN', {
                                  hour: '2-digit',
                                  minute: '2-digit',
                                  day: '2-digit',
                                  month: '2-digit',
                                  year: 'numeric'
                                })
                              : '—'}
                          </td>
                          <td className="py-3.5 px-4 whitespace-nowrap">
                            <div className="flex items-center gap-2.5">
                              <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs shrink-0 uppercase">
                                {(review.author || 'K').charAt(0)}
                              </div>
                              <div>
                                <p className="font-bold text-slate-900">{review.author}</p>
                                <p className="text-[11px] text-slate-400">{review.role || 'Khách hàng REVOX'}</p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3.5 px-4 whitespace-nowrap">
                            <div className="flex items-center gap-0.5">
                              {[1, 2, 3, 4, 5].map((s) => (
                                <Star
                                  key={s}
                                  className={`w-3.5 h-3.5 ${
                                    s <= starCount
                                      ? 'text-amber-500 fill-amber-500'
                                      : 'text-slate-200 fill-slate-200'
                                  }`}
                                />
                              ))}
                            </div>
                          </td>
                          <td className="py-3.5 px-4 max-w-md">
                            <p className="text-slate-700 leading-relaxed whitespace-pre-line">
                              "{review.quote}"
                            </p>
                          </td>
                          <td className="py-3.5 px-4">
                            {mediaItems.length === 0 ? (
                              <span className="text-[11px] text-slate-400">Không có</span>
                            ) : (
                              <div className="flex flex-wrap gap-1.5 max-w-[200px]">
                                {mediaItems.map((m, idx) => (
                                  <button
                                    key={idx}
                                    type="button"
                                    onClick={() => setPreviewMedia(m)}
                                    className="relative w-11 h-11 rounded-lg overflow-hidden bg-slate-900 border border-slate-200 hover:border-revox-red transition cursor-pointer shrink-0"
                                    title={m.type === 'video' ? 'Xem video' : 'Xem ảnh'}
                                  >
                                    {m.type === 'video' ? (
                                      <>
                                        <video
                                          src={m.url}
                                          muted
                                          playsInline
                                          preload="metadata"
                                          className="w-full h-full object-cover"
                                        />
                                        <span className="absolute inset-0 bg-black/35 flex items-center justify-center">
                                          <Play className="w-3.5 h-3.5 text-white fill-white ml-0.5" />
                                        </span>
                                      </>
                                    ) : (
                                      <img
                                        src={m.url}
                                        alt={`Media ${idx + 1}`}
                                        className="w-full h-full object-cover"
                                      />
                                    )}
                                  </button>
                                ))}
                              </div>
                            )}
                          </td>
                          <td className="py-3.5 px-4 text-right whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => setDeletingReview(review)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-red-50 hover:bg-revox-red text-revox-red hover:text-white font-bold text-[11px] transition cursor-pointer"
                              title="Xóa đánh giá này"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Xóa</span>
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
            </div>
          )}
        </div>
          </div>
        </div>
      </div>

      {/* Delete Product Confirmation Modal */}
      {deletingProduct && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDeletingProduct(null);
          }}
        >
          <div className="bg-white w-full max-w-md rounded-3xl p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-11 h-11 rounded-2xl bg-red-50 text-revox-red flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-black text-slate-900">Xác nhận xóa sản phẩm</h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Bạn có chắc chắn muốn xóa sản phẩm{' '}
                  <strong className="text-slate-900">{deletingProduct.name}</strong>{' '}
                  (<span className="font-mono text-revox-red">{deletingProduct.code}</span>)? Sản phẩm sẽ lập tức ẩn khỏi trang Danh mục.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setDeletingProduct(null)}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition cursor-pointer"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={handleConfirmDeleteProduct}
                className="px-5 py-2 rounded-xl text-xs font-bold bg-revox-red hover:bg-revox-red-hover text-white shadow-red-glow transition inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Xóa sản phẩm</span>
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Delete Review Confirmation Modal */}
      {deletingReview && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDeletingReview(null);
          }}
        >
          <div className="bg-white w-full max-w-md rounded-3xl p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-11 h-11 rounded-2xl bg-red-50 text-revox-red flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-black text-slate-900">Xác nhận xóa đánh giá</h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Bạn có chắc chắn muốn xóa đánh giá của{' '}
                  <strong className="text-slate-900">{deletingReview.author}</strong>? Hành động này không thể hoàn tác.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setDeletingReview(null)}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition cursor-pointer"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={handleConfirmDeleteReview}
                className="px-5 py-2 rounded-xl text-xs font-bold bg-revox-red hover:bg-revox-red-hover text-white shadow-red-glow transition inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Xóa đánh giá</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Admin Media Lightbox Preview (Review Photos & Videos) */}
      {previewMedia && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setPreviewMedia(null)}
        >
          <button
            type="button"
            onClick={() => setPreviewMedia(null)}
            aria-label="Đóng xem trước"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 hover:bg-revox-red text-white flex items-center justify-center transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            className="max-w-4xl max-h-[85vh] w-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {previewMedia.type === 'video' ? (
              <video
                src={previewMedia.url}
                controls
                autoPlay
                playsInline
                className="max-w-full max-h-[85vh] rounded-2xl shadow-2xl bg-black"
              />
            ) : (
              <img
                src={previewMedia.url}
                alt="Xem ảnh đánh giá khách hàng"
                className="max-w-full max-h-[85vh] rounded-2xl shadow-2xl object-contain"
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
};
