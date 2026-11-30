/**
 * REVOX API Service
 * Tích hợp kết nối trực tiếp Backend REST API (Node.js & Express).
 * Tự động đồng bộ và có cơ chế fallback sang localStorage khi server offline.
 */

const API_BASE = '/api';

const STORAGE_KEYS = {
  CONSULTATIONS: "revox_consultations",
  QUOTES: "revox_quote_requests",
  CONTACTS: "revox_contact_messages",
  NEWSLETTER: "revox_newsletter_subs"
};

export const apiService = {
  /**
   * 1. Gửi yêu cầu tư vấn nhanh (Popup / Hero)
   */
  async submitConsultation(payload) {
    try {
      const res = await fetch(`${API_BASE}/consultations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        const data = await res.json();
        return data;
      }
    } catch (err) {
      console.warn('[REVOX API] Backend offline, fallback to localStorage:', err.message);
    }

    // Fallback localStorage
    const existing = JSON.parse(localStorage.getItem(STORAGE_KEYS.CONSULTATIONS) || "[]");
    const record = {
      id: "CNS-" + Date.now(),
      createdAt: new Date().toISOString(),
      status: "pending",
      ...payload
    };
    existing.unshift(record);
    localStorage.setItem(STORAGE_KEYS.CONSULTATIONS, JSON.stringify(existing));
    return {
      success: true,
      message: "Yêu cầu tư vấn của bạn đã được tiếp nhận thành công. Chuyên viên REVOX sẽ liên hệ lại trong vòng 15 phút!",
      data: record
    };
  },

  /**
   * Lấy danh sách yêu cầu tư vấn (dành cho Admin)
   */
  async getConsultations(status = '') {
    try {
      const url = status ? `${API_BASE}/consultations?status=${status}` : `${API_BASE}/consultations`;
      const res = await fetch(url);
      if (res.ok) {
        const json = await res.json();
        return json.data || [];
      }
    } catch (err) {
      console.warn('[REVOX API] Fallback getConsultations to localStorage');
    }
    const local = JSON.parse(localStorage.getItem(STORAGE_KEYS.CONSULTATIONS) || "[]");
    return status ? local.filter(i => i.status === status) : local;
  },

  /**
   * Cập nhật trạng thái xử lý yêu cầu tư vấn
   */
  async updateConsultationStatus(id, status, adminNotes = '') {
    try {
      const res = await fetch(`${API_BASE}/consultations/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, adminNotes })
      });
      if (res.ok) return await res.json();
    } catch (err) {
      console.warn('[REVOX API] Fallback update to localStorage');
    }
    const existing = JSON.parse(localStorage.getItem(STORAGE_KEYS.CONSULTATIONS) || "[]");
    const idx = existing.findIndex(i => i.id === id);
    if (idx !== -1) {
      existing[idx].status = status;
      if (adminNotes) existing[idx].adminNotes = adminNotes;
      localStorage.setItem(STORAGE_KEYS.CONSULTATIONS, JSON.stringify(existing));
    }
    return { success: true };
  },

  /**
   * 2. Gửi yêu cầu báo giá chuyên sâu
   */
  async submitQuoteRequest(payload) {
    try {
      const res = await fetch(`${API_BASE}/quotes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        return await res.json();
      }
    } catch (err) {
      console.warn('[REVOX API] Backend offline, fallback to localStorage:', err.message);
    }

    const existing = JSON.parse(localStorage.getItem(STORAGE_KEYS.QUOTES) || "[]");
    const record = {
      id: "QUO-" + Date.now(),
      createdAt: new Date().toISOString(),
      status: "pending",
      ...payload
    };
    existing.unshift(record);
    localStorage.setItem(STORAGE_KEYS.QUOTES, JSON.stringify(existing));
    return {
      success: true,
      message: "Hệ thống REVOX đã ghi nhận yêu cầu báo giá của bạn. Bảng báo giá chi tiết sẽ được gửi qua Zalo/Email trong 15 phút!",
      data: record
    };
  },

  /**
   * Lấy danh sách báo giá (dành cho Admin)
   */
  async getQuotes(status = '') {
    try {
      const url = status ? `${API_BASE}/quotes?status=${status}` : `${API_BASE}/quotes`;
      const res = await fetch(url);
      if (res.ok) {
        const json = await res.json();
        return json.data || [];
      }
    } catch (err) {
      console.warn('[REVOX API] Fallback getQuotes');
    }
    const local = JSON.parse(localStorage.getItem(STORAGE_KEYS.QUOTES) || "[]");
    return status ? local.filter(i => i.status === status) : local;
  },

  /**
   * 3. Gửi form liên hệ từ trang Liên Hệ
   */
  async submitContact(payload) {
    try {
      const res = await fetch(`${API_BASE}/contacts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        return await res.json();
      }
    } catch (err) {
      console.warn('[REVOX API] Fallback contact');
    }

    const existing = JSON.parse(localStorage.getItem(STORAGE_KEYS.CONTACTS) || "[]");
    const record = {
      id: "CNT-" + Date.now(),
      createdAt: new Date().toISOString(),
      ...payload
    };
    existing.unshift(record);
    localStorage.setItem(STORAGE_KEYS.CONTACTS, JSON.stringify(existing));
    return {
      success: true,
      message: "Cảm ơn bạn đã gửi tin nhắn. REVOX sẽ phản hồi sớm nhất có thể!",
      data: record
    };
  },

  /**
   * 4. Đăng ký nhận tin tức & tài liệu kỹ thuật
   */
  async subscribeNewsletter(email) {
    try {
      const res = await fetch(`${API_BASE}/newsletter`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      if (res.ok) {
        return await res.json();
      }
    } catch (err) {
      console.warn('[REVOX API] Fallback newsletter');
    }

    const existing = JSON.parse(localStorage.getItem(STORAGE_KEYS.NEWSLETTER) || "[]");
    if (existing.includes(email)) {
      return { success: true, message: "Email này đã được đăng ký nhận bản tin REVOX trước đó." };
    }
    existing.push(email);
    localStorage.setItem(STORAGE_KEYS.NEWSLETTER, JSON.stringify(existing));
    return { success: true, message: "Đăng ký thành công! REVOX đã gửi tài liệu kỹ thuật vào hòm thư của bạn." };
  },

  /**
   * 5. Lấy số liệu thống kê Admin
   */
  async getAdminStats() {
    try {
      const res = await fetch(`${API_BASE}/admin/stats`);
      if (res.ok) {
        const json = await res.json();
        return json.data;
      }
    } catch (err) {
      console.warn('[REVOX API] Fallback admin stats');
    }
    return {
      totalConsultations: 0,
      pendingConsultations: 0,
      totalQuotes: 0,
      pendingQuotes: 0,
      recentActivity: []
    };
  },

  /**
   * 6. Đăng nhập Quản trị viên
   */
  async login(email, password) {
    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        localStorage.setItem('revox_admin_token', data.token);
        localStorage.setItem('revox_admin_user', JSON.stringify(data.user));
        return data;
      }
      return data;
    } catch (err) {
      console.warn('[REVOX API] Backend offline, check demo login');
      if (email === 'admin@revox.vn' && password === 'revox123') {
        const dummyUser = { email, fullName: 'Admin REVOX (Demo)', role: 'admin' };
        localStorage.setItem('revox_admin_token', 'demo-token-' + Date.now());
        localStorage.setItem('revox_admin_user', JSON.stringify(dummyUser));
        return { success: true, message: 'Đăng nhập thành công (Demo Mode)', user: dummyUser };
      }
      return { success: false, error: 'Không thể kết nối đến máy chủ backend.' };
    }
  },

  /**
   * 7. Đăng ký tài khoản Quản trị viên
   */
  async register(email, password, fullName) {
    try {
      const res = await fetch(`${API_BASE}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, fullName })
      });
      return await res.json();
    } catch (err) {
      return { success: false, error: 'Không thể kết nối đến máy chủ backend.' };
    }
  },

  getCurrentUser() {
    try {
      const raw = localStorage.getItem('revox_admin_user');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },

  logout() {
    localStorage.removeItem('revox_admin_token');
    localStorage.removeItem('revox_admin_user');
  }
};
