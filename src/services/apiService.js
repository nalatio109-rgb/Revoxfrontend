/**
 * REVOX API Service
 * Chuẩn bị sẵn cấu trúc gọi API để dễ dàng tích hợp backend thật sau này.
 * Hỗ trợ lưu lịch sử vào localStorage để demo trực tiếp.
 */

const STORAGE_KEYS = {
  CONSULTATIONS: "revox_consultations",
  QUOTES: "revox_quote_requests",
  CONTACTS: "revox_contact_messages",
  NEWSLETTER: "revox_newsletter_subs"
};

// Giả lập độ trễ mạng thực tế
const simulateNetwork = (ms = 600) => new Promise(resolve => setTimeout(resolve, ms));

export const apiService = {
  /**
   * Gửi yêu cầu tư vấn nhanh
   */
  async submitConsultation(payload) {
    await simulateNetwork(700);
    const existing = JSON.parse(localStorage.getItem(STORAGE_KEYS.CONSULTATIONS) || "[]");
    const record = {
      id: "CNS-" + Date.now(),
      createdAt: new Date().toISOString(),
      status: "pending",
      ...payload
    };
    existing.unshift(record);
    localStorage.setItem(STORAGE_KEYS.CONSULTATIONS, JSON.stringify(existing));
    return { success: true, message: "Yêu cầu tư vấn của bạn đã được tiếp nhận thành công. Chuyên viên REVOX sẽ liên hệ lại trong vòng 15 phút!", data: record };
  },

  /**
   * Gửi yêu cầu báo giá chuyên sâu
   */
  async submitQuoteRequest(payload) {
    await simulateNetwork(800);
    const existing = JSON.parse(localStorage.getItem(STORAGE_KEYS.QUOTES) || "[]");
    const record = {
      id: "QUO-" + Date.now(),
      createdAt: new Date().toISOString(),
      status: "pending",
      ...payload
    };
    existing.unshift(record);
    localStorage.setItem(STORAGE_KEYS.QUOTES, JSON.stringify(existing));
    return { success: true, message: "Hệ thống REVOX đã ghi nhận yêu cầu báo giá của bạn. Bảng báo giá chi tiết sẽ được gửi qua Zalo/Email trong 15 phút!", data: record };
  },

  /**
   * Gửi form liên hệ từ trang Liên Hệ
   */
  async submitContact(payload) {
    await simulateNetwork(600);
    const existing = JSON.parse(localStorage.getItem(STORAGE_KEYS.CONTACTS) || "[]");
    const record = {
      id: "CNT-" + Date.now(),
      createdAt: new Date().toISOString(),
      ...payload
    };
    existing.unshift(record);
    localStorage.setItem(STORAGE_KEYS.CONTACTS, JSON.stringify(existing));
    return { success: true, message: "Cảm ơn bạn đã gửi tin nhắn. REVOX sẽ phản hồi sớm nhất có thể!", data: record };
  },

  /**
   * Đăng ký nhận tin tức & tài liệu kỹ thuật
   */
  async subscribeNewsletter(email) {
    await simulateNetwork(500);
    const existing = JSON.parse(localStorage.getItem(STORAGE_KEYS.NEWSLETTER) || "[]");
    if (existing.includes(email)) {
      return { success: true, message: "Email này đã được đăng ký nhận bản tin REVOX trước đó." };
    }
    existing.push(email);
    localStorage.setItem(STORAGE_KEYS.NEWSLETTER, JSON.stringify(existing));
    return { success: true, message: "Đăng ký thành công! REVOX đã gửi tài liệu kỹ thuật vào hòm thư của bạn." };
  }
};

