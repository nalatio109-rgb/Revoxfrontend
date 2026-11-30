import React, { useState, useEffect } from 'react';
import { 
  Users, 
  PhoneCall, 
  FileText, 
  Mail, 
  CheckCircle, 
  Clock, 
  AlertCircle, 
  RefreshCw, 
  Download, 
  Search,
  Filter,
  Car,
  ShieldCheck,
  ChevronRight,
  Lock,
  LogOut
} from 'lucide-react';
import { apiService } from '../../services/apiService';
import { AuthModal } from '../../components/auth/AuthModal';

export const AdminDashboardPage = () => {
  const [currentUser, setCurrentUser] = useState(() => apiService.getCurrentUser());
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('consultations'); // 'consultations' | 'quotes' | 'contacts' | 'newsletter'
  const [consultations, setConsultations] = useState([]);
  const [quotes, setQuotes] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const fetchData = async () => {
    setLoading(true);
    try {
      const [cData, qData, sData] = await Promise.all([
        apiService.getConsultations(),
        apiService.getQuotes(),
        apiService.getAdminStats()
      ]);
      setConsultations(cData || []);
      setQuotes(qData || []);
      setStats(sData || null);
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
    setConsultations(prev => prev.map(item => (item._id === id || item.id === id) ? { ...item, status: newStatus } : item));
  };

  const handleExportData = () => {
    const dataToExport = {
      consultations,
      quotes,
      exportedAt: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(dataToExport, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `REVOX_Leads_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const filteredConsultations = consultations.filter(item => {
    const matchesSearch = 
      (item.fullName || item.name || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.phone || '').includes(searchQuery) ||
      (item.carModel || '').toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredQuotes = quotes.filter(item => {
    return (item.fullName || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
           (item.workshopName || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
           (item.phone || '').includes(searchQuery);
  });

  const pendingConsultationsCount = consultations.filter(c => c.status === 'pending').length;

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-slate-200 shadow-xl text-center space-y-4">
          <div className="w-16 h-16 rounded-3xl bg-red-50 text-revox-red flex items-center justify-center mx-auto shadow-sm">
            <Lock className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-black text-slate-900">Khu Vực Quản Trị Viên</h2>
          <p className="text-xs text-slate-500 leading-relaxed">
            Vui lòng đăng nhập bằng tài khoản Quản trị để xem danh sách khách hàng, yêu cầu báo giá và dữ liệu từ MongoDB.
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
      <div className="max-w-7xl mx-auto space-y-6">

        {/* Top Header */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200/80 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-revox-red mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span>REVOX Automotive Admin Portal</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Quản Trị Yêu Cầu & Báo Giá Khách Hàng
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Hệ thống Backend REST API đang đồng bộ trực tiếp với MongoDB Atlas.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block pr-2 border-r border-slate-200">
              <p className="text-xs font-bold text-slate-900">{currentUser.fullName || currentUser.email}</p>
              <p className="text-[10px] text-slate-400 uppercase font-semibold">{currentUser.role || 'Admin'}</p>
            </div>

            <button
              onClick={fetchData}
              disabled={loading}
              className="px-4 py-2.5 rounded-full text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition flex items-center gap-2 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Làm mới</span>
            </button>

            <button
              onClick={handleExportData}
              className="px-4 py-2.5 rounded-full text-xs font-bold bg-slate-900 hover:bg-black text-white transition flex items-center gap-2 cursor-pointer shadow-sm"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Xuất dữ liệu</span>
            </button>

            <button
              onClick={() => {
                apiService.logout();
                setCurrentUser(null);
              }}
              className="p-2.5 rounded-full bg-slate-100 hover:bg-red-50 hover:text-red-600 text-slate-600 transition cursor-pointer"
              title="Đăng xuất"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 4 Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Tổng yêu cầu tư vấn</p>
              <p className="text-2xl font-black text-slate-900 mt-1">{consultations.length}</p>
              <p className="text-[11px] text-slate-400 mt-0.5">Khách hàng để lại thông tin</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
              <Users className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-red-100 shadow-sm flex items-center justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-2 h-full bg-revox-red" />
            <div>
              <p className="text-xs font-semibold text-revox-red uppercase tracking-wider flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-revox-red animate-ping" />
                Chờ gọi tư vấn
              </p>
              <p className="text-2xl font-black text-revox-red mt-1">{pendingConsultationsCount}</p>
              <p className="text-[11px] text-slate-400 mt-0.5">Cần liên hệ trong 15 phút</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-red-50 text-revox-red flex items-center justify-center font-bold">
              <PhoneCall className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Yêu cầu báo giá</p>
              <p className="text-2xl font-black text-slate-900 mt-1">{quotes.length}</p>
              <p className="text-[11px] text-slate-400 mt-0.5">Xưởng & Garage đối tác</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
              <FileText className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Trạng thái API Backend</p>
              <p className="text-sm font-black text-green-600 mt-2 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
                ONLINE (Port 5000)
              </p>
              <p className="text-[11px] text-slate-400 mt-0.5">Express + JSON DB</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-green-50 text-green-600 flex items-center justify-center font-bold">
              <CheckCircle className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Navigation Tabs + Search Bar */}
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-4 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            
            {/* Tabs */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveTab('consultations')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
                  activeTab === 'consultations'
                    ? 'bg-revox-red text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                <span>Yêu cầu tư vấn ({consultations.length})</span>
                {pendingConsultationsCount > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-white text-revox-red font-black">
                    {pendingConsultationsCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => setActiveTab('quotes')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
                  activeTab === 'quotes'
                    ? 'bg-revox-red text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Báo giá đối tác ({quotes.length})</span>
              </button>
            </div>

            {/* Search & Filter */}
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Tìm tên, SĐT, dòng xe..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-8 pr-4 py-1.5 text-xs rounded-xl bg-slate-100 border border-slate-200 focus:outline-none focus:border-revox-red w-48 sm:w-60"
                />
              </div>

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
            </div>

          </div>

          {/* Table Content */}
          {activeTab === 'consultations' ? (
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
          ) : (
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
          )}

        </div>

      </div>
    </div>
  );
};
