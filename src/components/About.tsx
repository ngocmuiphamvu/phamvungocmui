/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Compass, User, Brain, Heart, ChevronRight } from 'lucide-react';
import { PROFILE } from '../data';

export default function About() {
  const chips = [
    { label: "Software Engineer", desc: "Hết mình vì mã nguồn sạch" },
    { label: "Fast MVP Finder", desc: "Đóng gói nhanh ý tưởng thành thực tế" },
    { label: "Product Thinking", desc: "Luôn nhìn hệ thống dưới góc độ người dùng" },
    { label: "AI Focused Builder", desc: "Tận dụng tối đa Gemini & Automation" },
    { label: "Chess Vision", desc: "Tìm kiếm các giải pháp tối ưu và quản trị rủi ro" },
    { label: "Finance & Wealth", desc: "Sử dụng tư duy chiến lược phân bổ nguồn lực" }
  ];

  return (
    <section 
      id="about" 
      className="py-24 bg-white dark:bg-[#0a0a0a] border-b border-neutral-200 dark:border-neutral-800 transition-colors duration-200"
    >
      <div className="container mx-auto px-6 sm:px-12">
        
        {/* Label-Text Split Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Heading Label (Balanced spacing, editorial feel) */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="flex items-center gap-2 text-neutral-450 text-neutral-500 font-mono text-xs uppercase tracking-widest mb-3">
              <User className="w-3.5 h-3.5" />
              <span>Về phamvungocmui //</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-display font-bold tracking-tight text-neutral-900 dark:text-white uppercase leading-tight">
              Giới thiệu
            </h2>
            
            {/* Visual Divider block */}
            <div className="w-16 h-[2px] bg-red-500 mt-6 mb-8" />
            
            {/* Direct Information Row */}
            <div className="space-y-4 text-xs font-mono text-neutral-500 dark:text-neutral-400">
              <div className="flex border-b border-neutral-100 dark:border-neutral-900 pb-2">
                <span className="w-24 text-neutral-400">Họ và tên:</span>
                <span className="text-neutral-805 dark:text-neutral-200">{PROFILE.fullName}</span>
              </div>
              <div className="flex border-b border-neutral-100 dark:border-neutral-900 pb-2">
                <span className="w-24 text-neutral-400">Lĩnh vực:</span>
                <span className="text-neutral-805 dark:text-neutral-200">Software Product</span>
              </div>
              <div className="flex border-b border-neutral-100 dark:border-neutral-900 pb-2">
                <span className="w-24 text-neutral-400">Vị trí:</span>
                <span className="text-neutral-805 dark:text-neutral-200">Software Engineer</span>
              </div>
              <div className="flex">
                <span className="w-24 text-neutral-400">Liên hệ:</span>
                <span className="text-neutral-805 dark:text-neutral-200 select-all">{PROFILE.email}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative Stories & Special Stats Chips */}
          <div className="lg:col-span-8 space-y-12">
            
            {/* Bio paragraph with elegant italic accents */}
            <div className="space-y-6">
              <p className="text-lg sm:text-xl text-neutral-800 dark:text-neutral-200 font-light leading-relaxed">
                Mình là <strong className="font-semibold text-neutral-900 dark:text-white">Phạm Vũ Ngọc Mùi</strong>, một Software Engineer định hướng xây dựng sản phẩm thực tế. Mình thích biến những ý tưởng còn thô sơ thành <span className="editor-italic text-red-500">MVP</span>, website, admin panel hoặc công cụ hỗ trợ thông minh có thể chạy tốt ngay lập tức.
              </p>
              
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed font-light">
                Với mình, công nghệ không chỉ là mục đích phô trương sự phức tạp. Công nghệ đúng đắn phải giúp người dùng <strong className="font-medium text-neutral-800 dark:text-neutral-200">tiết kiệm thời gian, giảm bớt công sức lặp lại và trực tiếp giải quyết vấn đề thực thụ</strong>. Do đó, việc am hiểu trọn vẹn nghiệp vụ sản phẩm là điều mình xem trọng số một trước khi bắt đầu đặt phím viết code.
              </p>
              
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed font-light">
                Trong đời sống cá nhân, mình có niềm đam mê đặc biệt đối với <strong className="font-semibold text-neutral-800 dark:text-neutral-200">Cờ vua</strong> và lĩnh vực <strong className="font-semibold text-neutral-800 dark:text-neutral-200">Tài chính</strong>. Sự kết hợp độc đáo này rèn giũa cho mình lối sống kỷ luật, tư duy tính toán chiến thuật chặt chẽ, tư duy phân bổ nguồn lực nhạy bén và thói quen quản trị rủi ro khoa học trong mọi hoàn cảnh.
              </p>
            </div>

            {/* Mindset Highlights - Bauhaus Chips Grid */}
            <div className="space-y-4">
              <h4 className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-neutral-400 dark:text-neutral-500">
                // Định hình tư duy & phong cách hành sự
              </h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {chips.map((chip, index) => (
                  <motion.div
                    key={chip.label}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.08 }}
                    className="p-4 bg-neutral-50 dark:bg-[#111111] border border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700 flex items-start gap-3 rounded-sm transition-all shadow-2xs group"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0 group-hover:scale-125 transition-transform" />
                    <div>
                      <span className="block text-xs font-display font-bold text-neutral-900 dark:text-white uppercase tracking-wider">
                        {chip.label}
                      </span>
                      <span className="block text-[11px] text-neutral-500 dark:text-neutral-450 font-light mt-0.5">
                        {chip.desc}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
