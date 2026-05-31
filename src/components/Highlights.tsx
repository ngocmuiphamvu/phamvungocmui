/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Award, Trophy, Github, ArrowRight } from 'lucide-react';
import { PROFILE } from '../data';

export default function Highlights() {
  const highlights = [
    {
      id: "valedictorian",
      icon: Award,
      num: "01",
      badge: "Học thuật",
      title: "Thủ khoa đầu vào tuyển sinh CNTT",
      description: "Đạt thành tích vượt trội tại kỳ tuyển sinh đại học ngành Công nghệ Thông tin, minh chứng cho nền tảng khoa học máy tính sâu sắc, khả năng học hỏi các công nghệ và giải thuật phức tạp trong thời gian cực ngắn.",
    },
    {
      id: "olympia",
      icon: Trophy,
      num: "02",
      badge: "Trí tuệ",
      title: "Đường lên đỉnh Olympia năm thứ 20",
      description: "Vượt qua hàng ngàn thí sinh xuất sắc toàn quốc để giành chiến thắng thuyết phục tại các vòng thi Tuần, vòng thi Tháng, và khép lại hành trình với danh hiệu Nhì Quý 2 Olympia 20. Đây là minh chứng cho tinh thần chiến thuật, sự vững vàng dưới áp lực và độ nhạy logic tuyệt vời.",
    },
    {
      id: "github",
      icon: Github,
      num: "03",
      badge: "Engineering",
      title: "Hệ sinh thái GitHub mã nguồn mở",
      description: "Xây dựng các MVP, tích hợp API tự động hóa, thiết kế dashboard tài chính và website cờ vua tương tác. Toàn bộ các dự án đều nói lên năng lực thiết kế hệ thống sạch sẽ, ưu tiên trải nghiệm thực và luôn đi thẳng vào giải pháp hữu ích.",
      link: PROFILE.github,
      linkLabel: "Ghé thăm GitHub cá nhân"
    }
  ];

  return (
    <section id="highlights" className="py-24 bg-neutral-50 dark:bg-[#0c0c0c] border-b border-neutral-200 dark:border-neutral-800 transition-colors duration-200">
      <div className="container mx-auto px-6 sm:px-12">
        
        {/* Section Title */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400 font-mono block mb-2">
            // uy tín & kỷ luật
          </span>
          <h2 className="text-4xl sm:text-5xl font-display font-bold tracking-tight text-neutral-900 dark:text-white uppercase">
            Dấu mốc cá nhân
          </h2>
          <p className="mt-4 text-neutral-600 dark:text-neutral-400 text-sm sm:text-base leading-relaxed font-light">
            Những nền tảng trí thức và thử thách bền bỉ đã định hình nên tư duy logic gãy gọn, tinh thần kỷ luật chiến binh và tầm nhìn dài hạn của mình.
          </p>
        </div>

        {/* Highlight Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {highlights.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="bg-white dark:bg-[#121212] border border-neutral-200 dark:border-neutral-800 p-8 flex flex-col justify-between group relative shadow-xs transition-all hover:shadow-md hover:border-neutral-300 dark:hover:border-neutral-700"
              >
                <div>
                  {/* Top card layout */}
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-12 h-12 bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center border border-neutral-200 dark:border-neutral-700">
                      <IconComponent className="w-5 h-5 text-neutral-800 dark:text-neutral-200" />
                    </div>
                    <span className="font-mono text-xs text-neutral-400 dark:text-neutral-500">
                      {item.num}
                    </span>
                  </div>

                  {/* Badge */}
                  <span className="inline-block px-2 py-0.5 rounded-sm bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-[10px] font-mono text-neutral-600 dark:text-neutral-400 font-medium uppercase tracking-wider mb-3">
                    {item.badge}
                  </span>

                  {/* Title & Description */}
                  <h3 className="text-lg font-display font-bold text-neutral-900 dark:text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="text-neutral-600 dark:text-neutral-400 text-xs sm:text-sm leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>

                {/* Optional link */}
                {item.link && (
                  <div className="mt-8 pt-4 border-t border-neutral-100 dark:border-neutral-800">
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-mono font-medium text-neutral-850 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition-colors"
                    >
                      <span>{item.linkLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
