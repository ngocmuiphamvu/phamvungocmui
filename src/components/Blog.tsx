/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { BLOG_ITEMS } from '../data';

export default function Blog() {
  return (
    <section id="blog" className="py-24 bg-white dark:bg-[#0a0a0a] border-b border-neutral-200 dark:border-neutral-800 transition-colors duration-200">
      <div className="container mx-auto px-6 sm:px-12">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400 font-mono block mb-2">
            // chia sẻ & góc nhìn
          </span>
          <h2 className="text-4xl sm:text-5xl font-display font-bold tracking-tight text-neutral-900 dark:text-white uppercase">
            Bài viết mới nhất
          </h2>
          <p className="mt-4 text-neutral-600 dark:text-neutral-400 text-sm sm:text-base leading-relaxed font-light">
            Nơi ghi chép lại những chiêm nghiệm cá nhân về việc xây dựng sản phẩm công nghệ hữu dụng, tối ưu hoá quy trình bằng AI, và sự tương quan giữa chiến thuật cờ vua với tư duy làm sản phẩm.
          </p>
        </div>

        {/* Editorial Feed Table */}
        <div className="border-t border-neutral-200 dark:border-neutral-800">
          {BLOG_ITEMS.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="border-b border-neutral-200 dark:border-neutral-800 py-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-start group hover:bg-neutral-50 dark:hover:bg-neutral-900/40 px-4 -mx-4 transition-all"
            >
              
              {/* Left Column: Date & Category info */}
              <div className="md:col-span-3 flex flex-row md:flex-col justify-between md:justify-start gap-2 text-xs font-mono text-neutral-400 dark:text-neutral-500">
                <span>{item.date}</span>
                <span className="inline-block px-2 py-0.5 md:self-start bg-neutral-100 dark:bg-neutral-800 border border-neutral-200/50 dark:border-neutral-700/50 text-[10px] font-mono text-neutral-600 dark:text-neutral-400 uppercase tracking-widest leading-none mt-1">
                  {item.tag}
                </span>
              </div>

              {/* Center Column: Text summary */}
              <div className="md:col-span-8 space-y-2">
                <h3 className="text-lg sm:text-xl font-display font-bold text-neutral-900 dark:text-white group-hover:text-red-500 transition-colors inline-block relative">
                  <span>{item.title}</span>
                  <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-red-400 transition-all duration-350 group-hover:w-full" />
                </h3>
                <p className="text-neutral-500 dark:text-neutral-400 text-xs sm:text-sm leading-relaxed font-light line-clamp-2">
                  {item.excerpt}
                </p>
              </div>

              {/* Right Column: Directional indicator */}
              <div className="md:col-span-1 hidden md:flex items-center justify-end h-full">
                <span className="w-10 h-10 border border-neutral-250 dark:border-neutral-800 flex items-center justify-center text-neutral-400 group-hover:text-white group-hover:bg-red-500 group-hover:border-red-500 transition-all rounded-sm">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>

            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}
