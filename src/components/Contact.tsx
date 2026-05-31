/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { Mail, CheckCircle, AlertCircle, Send, Facebook, Github } from 'lucide-react';
import { PROFILE } from '../data';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setSuccessMsg(null);
    setErrorMsg(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Gặp sự cố khi gửi liên hệ.');
      }

      setSuccessMsg(data.message || `Cảm ơn bạn! Thông tin liên hệ đã nhận.`);
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err: any) {
      console.error('[Contact Submit Error]:', err);
      setErrorMsg(err.message || 'Sự cố kết nối đến máy chủ.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-neutral-900 text-white dark:bg-[#0c0c0c] transition-colors duration-200 relative">
      <div className="container mx-auto px-6 sm:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 border-b border-neutral-800 pb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-400/10 border border-red-500/25 rounded-none text-red-400 text-xs font-mono font-bold uppercase tracking-[0.25em] mb-4">
            <Mail className="w-3.5 h-3.5" />
            <span>Liên hệ công việc</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-display font-bold tracking-tight text-white uppercase">
            Gửi yêu cầu trao đổi
          </h2>
          <p className="mt-4 text-neutral-400 text-sm sm:text-base leading-relaxed font-light">
            Bạn có một ý tưởng cần phát sinh MVP nhanh chóng? Muốn tích hợp giải pháp AI vào hệ thống sẵn có, hoặc đang tìm kiếm một kỹ sư phần mềm trách nhiệm hàng đầu? Hãy nạp tin nhắn liên hệ dưới đây.
          </p>
        </div>

        {/* Form Container Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-6xl">
          
          {/* Left Column: Direct channels */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-neutral-850 dark:bg-[#111111] border border-neutral-800 p-6 sm:p-8 relative rounded-lg">
              <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-red-500"></div>
              
              <h3 className="text-sm font-bold uppercase mb-6 tracking-widest text-neutral-205">Kết nối nhanh</h3>
              
              <p className="text-xs text-neutral-400 leading-relaxed mb-6 font-light">
                Mọi thông tin liên hệ sẽ được lưu trữ bảo mật nhất. Mình sẽ hồi đáp bạn trực tiếp qua hòm thư điện tử cá nhân trong vòng 24 giờ làm việc.
              </p>

              <div className="space-y-4 font-mono text-xs">
                <div className="border-b border-neutral-800 pb-3">
                  <p className="text-[9px] text-neutral-500 uppercase tracking-widest mb-1">Email</p>
                  <a href={`mailto:${PROFILE.email}`} className="text-white hover:text-red-400 transition-colors">
                    {PROFILE.email}
                  </a>
                </div>

                <div className="border-b border-neutral-800 pb-3">
                  <p className="text-[9px] text-neutral-500 uppercase tracking-widest mb-1">Tài khoản Facebook</p>
                  <a href={`https://${PROFILE.facebook}`} target="_blank" rel="noreferrer" className="text-white hover:text-red-400 transition-colors flex items-center gap-1">
                    <Facebook className="w-3 h-3 text-neutral-500" />
                    <span>{PROFILE.facebook}</span>
                  </a>
                </div>

                <div>
                  <p className="text-[9px] text-neutral-500 uppercase tracking-widest mb-1">Cơ sở địa bàn</p>
                  <span className="text-white">
                    {PROFILE.location}
                  </span>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-8">
            <div className="bg-neutral-850 dark:bg-[#111111] border border-neutral-800 p-6 sm:p-8 relative rounded-lg">
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-red-500"></div>

              <h3 className="text-sm font-bold uppercase text-white mb-6 border-b border-neutral-800 pb-3 flex justify-between items-center tracking-widest">
                <span>FORM ĐĂNG KÝ LIÊN HỆ</span>
                <span className="text-[9px] font-mono text-neutral-500">SECURE SHELL</span>
              </h3>

              {/* Alert Feedback messaging */}
              {successMsg && (
                <div className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-xs flex items-start gap-2.5">
                  <CheckCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold uppercase mb-1">GỬI THÀNH CÔNG:</p>
                    <p className="font-light text-[11px] leading-relaxed">{successMsg}</p>
                  </div>
                </div>
              )}

              {errorMsg && (
                <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 text-red-500 font-mono text-xs flex items-start gap-2.5">
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold uppercase mb-1">SỰ CỐ:</p>
                    <p className="font-light text-[11px] leading-relaxed">{errorMsg}</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest">Họ và tên *</label>
                    <input 
                      type="text" 
                      required
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="Nguyễn Văn A"
                      className="bg-neutral-900 border border-neutral-800 focus:border-red-500 focus:outline-none px-4 py-3 text-sm text-neutral-200 transition-colors rounded-sm"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest">Email liên hệ *</label>
                    <input 
                      type="email" 
                      required
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      placeholder="partner@company.com"
                      className="bg-neutral-900 border border-neutral-800 focus:border-red-500 focus:outline-none px-4 py-3 text-sm text-neutral-200 transition-colors rounded-sm"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest">Tiêu đề dự án / Yêu cầu</label>
                  <input 
                    type="text" 
                    value={formData.subject}
                    onChange={(e) => setFormData(prev => ({ ...prev, subject: e.target.value }))}
                    placeholder="May đo website cờ vua Orio / Tối ưu hoá Gemini AI Agents"
                    className="bg-neutral-900 border border-neutral-800 focus:border-red-500 focus:outline-none px-4 py-3 text-sm text-neutral-200 transition-colors rounded-sm"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest">Ý tưởng / Chi tiết nhu cầu *</label>
                  <textarea 
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                    placeholder="Mô tả tóm tắt nội dung bài toán thực phẩm cần giải quyết, quy mô ngân sách hoặc mong muốn hợp tác phát triển cụ thể..."
                    className="bg-neutral-900 border border-neutral-800 focus:border-red-500 focus:outline-none p-4 text-sm text-neutral-200 transition-colors resize-none rounded-sm"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-white text-neutral-950 hover:bg-red-500 hover:text-white font-bold text-xs tracking-[0.25em] uppercase transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-40 cursor-pointer rounded-sm"
                >
                  <Send className="w-4 h-4 shrink-0" />
                  <span>{isSubmitting ? 'ĐANG KHỞI CHẠY GỬI...' : 'GỬI ĐĂNG KÝ LIÊN HỆ'}</span>
                </button>

              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
