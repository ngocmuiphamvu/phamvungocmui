/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Layers } from 'lucide-react';
import { SERVICES } from '../data';

export default function Services() {
  return (
    <section id="services" className="py-24 bg-neutral-50 dark:bg-[#0c0c0c] border-b border-neutral-200 dark:border-neutral-800 transition-colors duration-200">
      <div className="container mx-auto px-6 sm:px-12">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400 font-mono block mb-2">
            // thực thi và hoàn tất
          </span>
          <h2 className="text-4xl sm:text-5xl font-display font-bold tracking-tight text-neutral-900 dark:text-white uppercase">
            Dịch vụ & Năng lực
          </h2>
          <p className="mt-4 text-neutral-600 dark:text-neutral-400 text-sm sm:text-base leading-relaxed font-light">
            Sẵn sàng đồng hành cùng bạn để biến các ý tưởng kinh doanh sơ khai hoặc quy trình nghiệp vụ thủ công trở thành phần mềm mượt mà, tối ưu nhất.
          </p>
        </div>

        {/* Services Editorial Bauhaus Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, scale: 0.98, y: 15 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="bg-white dark:bg-[#111111] border border-neutral-200 dark:border-neutral-800 p-8 rounded-sm flex flex-col justify-between hover:bg-neutral-50 dark:hover:bg-[#141414]/80 hover:border-neutral-300 dark:hover:border-neutral-600 transition-all duration-300 group shadow-xs relative overflow-hidden"
            >
              {/* Corner decorative item */}
              <div className="absolute top-0 right-0 w-2 h-2 bg-neutral-100 dark:bg-neutral-800 group-hover:bg-red-500 transition-colors" />

              <div>
                {/* Number Indicator */}
                <div className="text-neutral-300 dark:text-neutral-700 font-mono text-xs font-bold uppercase tracking-widest mb-6">
                  / {service.id}
                </div>

                {/* Service Title */}
                <h3 className="text-lg font-display font-bold text-neutral-900 dark:text-white mb-3 group-hover:text-red-500 transition-colors">
                  {service.title}
                </h3>
                
                {/* Service Excerpt */}
                <p className="text-neutral-500 dark:text-neutral-400 text-xs sm:text-sm leading-relaxed font-light mt-2 line-clamp-3">
                  {service.description}
                </p>
              </div>

              {/* Decorative Arrow indicator at bottom */}
              <div className="mt-8 pt-4 flex justify-end">
                <span className="text-[10px] font-mono tracking-widest text-neutral-400 group-hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
                  LIÊN HỆ ĐẶT LỊCH →
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
