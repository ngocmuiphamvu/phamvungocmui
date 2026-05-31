/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowDown, MessageSquare, Briefcase, MapPin, Sparkles, Terminal, Code, HelpCircle } from 'lucide-react';
import { PROFILE } from '../data';

interface HeroProps {
  onSuggestQuestion: (question: string) => void;
  onScrollToSection: (id: string) => void;
}

export default function Hero({ onSuggestQuestion, onScrollToSection }: HeroProps) {
  return (
    <section 
      id="home" 
      className="relative min-h-[95vh] flex flex-col justify-between pt-32 pb-12 bg-white dark:bg-[#0a0a0a] text-neutral-900 dark:text-white transition-colors duration-200 overflow-hidden border-b border-neutral-200 dark:border-neutral-800"
    >
      {/* Massive subtle background watermark of username */}
      <div className="absolute left-6 sm:left-12 top-1/2 -translate-y-1/2 select-none pointer-events-none z-0 opacity-[0.03] dark:opacity-[0.02]">
        <div className="text-[170px] sm:text-[230px] md:text-[300px] leading-none font-display font-black tracking-tighter uppercase">
          PVNMUI
        </div>
      </div>

      {/* Dynamic Grid Overlay */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#00000004_1px,transparent_1px),linear-gradient(to_bottom,#00000004_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_80%,transparent_100%)] pointer-events-none" />

      {/* Main Container */}
      <div className="container mx-auto px-6 sm:px-12 relative z-10 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column - High-end Editorial Typography & Copy */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            {/* Status indicator row */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-xs uppercase tracking-[0.2em] text-red-500 font-mono font-bold mb-4 flex items-center gap-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping"></span>
              <span>Software Engineer & Product Builder //</span>
            </motion.div>

            {/* Display Name */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-4"
            >
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-black tracking-tight text-neutral-900 dark:text-white uppercase leading-none">
                phamvungocmui
              </h1>
            </motion.div>

            {/* Core Required Headline with Italic emphasis */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-6"
            >
              <h2 className="text-2xl sm:text-3.5xl md:text-4.5xl leading-tight font-display font-bold tracking-tight text-neutral-850 dark:text-neutral-100 max-w-2xl">
                Biến vấn đề <span className="editor-italic text-red-400 dark:text-red-300">thực tế</span> thành sản phẩm công nghệ <span className="editor-italic text-red-400 dark:text-red-300">hữu ích</span>.
              </h2>
            </motion.div>

            {/* Sub copy describing the profile */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-sm sm:text-base text-neutral-600 dark:text-neutral-450 max-w-xl leading-relaxed mb-8 font-light"
            >
              Xin chào, mình là <span className="font-semibold text-neutral-850 dark:text-neutral-100">Phạm Vũ Ngọc Mùi</span>. Một kỹ sư định hướng phát triển sản phẩm với khả năng học tập thích ứng cực nhanh, tối ưu hóa MVP thần tốc nhờ tư duy hệ thống và chiến thuật thừa hưởng sâu sắc từ <strong className="font-medium text-neutral-800 dark:text-white">Cờ vua</strong> & <strong className="font-medium text-neutral-800 dark:text-white">Tài chính</strong>.
            </motion.p>

            {/* Primary Action buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap gap-4 items-center"
            >
              <button
                id="hero-chat-link"
                onClick={() => onScrollToSection('ai-chat')}
                className="group px-6 py-4 bg-neutral-900 text-white dark:bg-white dark:text-black hover:bg-red-500 dark:hover:bg-red-500 hover:text-white dark:hover:text-white rounded-none font-display font-bold text-xs sm:text-sm tracking-widest uppercase transition-all duration-300 flex items-center gap-3 cursor-pointer select-none"
              >
                <MessageSquare className="w-4 h-4 shrink-0" />
                <span>Trò chuyện AI</span>
                <span className="group-hover:translate-x-1.5 transition-transform">→</span>
              </button>

              <button
                id="hero-projects-link"
                onClick={() => onScrollToSection('projects')}
                className="px-6 py-4 bg-transparent text-neutral-900 dark:text-white hover:bg-neutral-50 dark:hover:bg-white/5 rounded-none font-display font-bold text-xs sm:text-sm tracking-widest uppercase border border-neutral-300 dark:border-neutral-800 hover:border-neutral-700 dark:hover:border-neutral-500 transition-all duration-300 flex items-center gap-2.5 cursor-pointer select-none"
              >
                <Briefcase className="w-4 h-4 text-red-550 shrink-0" />
                <span>Kho dự án</span>
              </button>

              <div className="flex items-center gap-1.5 text-xs font-mono text-neutral-500 py-1 px-2">
                <MapPin className="w-3.5 h-3.5 text-red-500" />
                <span>{PROFILE.location}</span>
              </div>
            </motion.div>

          </div>

          {/* Right Column - Beautiful Code Thinking Portrait Box */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end z-10 w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 90, damping: 20, delay: 0.25 }}
              className="w-full max-w-[380px] bg-neutral-50 dark:bg-[#111111] border border-neutral-250 dark:border-neutral-800 p-6 flex flex-col justify-between group relative aspect-[4/5] shadow-lg hover:shadow-2xl hover:-translate-y-1 hover:border-neutral-450 dark:hover:border-neutral-600 transition-all duration-500 rounded-lg select-none"
            >
              
              {/* macOS style Window Header Dots */}
              <div className="flex items-center gap-2 border-b border-neutral-200 dark:border-neutral-800 pb-4 mb-4 justify-between">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400 dark:bg-red-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400 dark:bg-yellow-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400 dark:bg-green-500/80"></div>
                </div>
                <span className="text-[10px] font-mono text-neutral-400 tracking-wider">phamvungocmui.ts</span>
                <HelpCircle className="w-3.5 h-3.5 text-neutral-350 dark:text-neutral-600" />
              </div>

              {/* IDE Content Area (Code Portrait Mock) */}
              <div className="flex-1 font-mono text-[11px] sm:text-xs leading-relaxed text-neutral-600 dark:text-neutral-300 space-y-3 space-x-1 select-text">
                
                <div className="flex gap-4">
                  <span className="text-neutral-400/50 text-[10px] select-none">01</span>
                  <p><span className="text-purple-600 dark:text-purple-400 font-bold">const</span> <span className="text-blue-600 dark:text-blue-300 font-semibold">phamvungocmui</span> = &#123;</p>
                </div>

                <div className="flex gap-4">
                  <span className="text-neutral-400/50 text-[10px] select-none">02</span>
                  <p className="pl-4">role: <span className="text-emerald-600 dark:text-emerald-400">"Software Engineer"</span>,</p>
                </div>

                <div className="flex gap-4">
                  <span className="text-neutral-400/50 text-[10px] select-none">03</span>
                  <p className="pl-4">academic: <span className="text-indigo-600 dark:text-indigo-400">"IT Valedictorian"</span>,</p>
                </div>

                <div className="flex gap-4">
                  <span className="text-neutral-400/50 text-[10px] select-none">04</span>
                  <p className="pl-4">olympia: <span className="text-amber-600 dark:text-amber-500 font-bold">"Road to Mount Olympia 20"</span>,</p>
                </div>

                <div className="flex gap-4">
                  <span className="text-neutral-400/50 text-[10px] select-none">05</span>
                  <p className="pl-4 text-neutral-400 dark:text-neutral-500">// Chess thinking + Finance strategy</p>
                </div>

                <div className="flex gap-4">
                  <span className="text-neutral-400/50 text-[10px] select-none">06</span>
                  <p className="pl-4"><span className="text-pink-600 dark:text-pink-400">think</span>: (businessProblem) =&gt; &#123;</p>
                </div>

                <div className="flex gap-4">
                  <span className="text-neutral-400/50 text-[10px] select-none">07</span>
                  <p className="pl-8"><span className="text-purple-600 dark:text-purple-400">return</span> <span className="text-sky-600 dark:text-sky-300">rapidMVP</span>(businessProblem);</p>
                </div>

                <div className="flex gap-4">
                  <span className="text-neutral-400/50 text-[10px] select-none">08</span>
                  <p className="pl-4">&#125;</p>
                </div>

                <div className="flex gap-4">
                  <span className="text-neutral-400/50 text-[10px] select-none">09</span>
                  <p>&#125;;</p>
                </div>

              </div>

              {/* Interactive Layer of Floating categories */}
              <div className="mt-6 border-t border-neutral-200 dark:border-neutral-800 pt-4">
                <span className="text-[9px] font-mono font-bold text-neutral-400 uppercase tracking-widest mb-2 block">
                  // This is how I think
                </span>
                
                {/* Categorical tags/chips */}
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {["AI Integration", "Web/App", "Finance Tactics", "Chess Vision", "Product Thinking"].map((chip) => (
                    <span 
                      key={chip}
                      className="text-[9px] font-mono bg-white dark:bg-[#1a1a1a] text-neutral-700 dark:text-neutral-300 border border-neutral-250 dark:border-neutral-800 hover:border-red-500/40 hover:text-red-500 px-2 py-0.5 rounded-sm transition-all duration-300 cursor-help"
                      title={chip}
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>

            </motion.div>
          </div>

        </div>
      </div>

      {/* Editorial Bottom Metrics strip */}
      <div className="w-full border-t border-neutral-200 dark:border-neutral-800 mt-12 bg-neutral-50 dark:bg-[#080808]">
        <div className="container mx-auto px-6 sm:px-12 grid grid-cols-2 md:grid-cols-4">
          
          <div className="p-6 border-r border-neutral-200 dark:border-neutral-800 flex flex-col gap-1">
            <span className="text-[9px] uppercase text-neutral-400 dark:text-neutral-500 tracking-widest font-mono font-bold">Phân môn chuyên môn</span>
            <span className="text-xs sm:text-sm font-display font-bold text-neutral-800 dark:text-neutral-200">Software Engineer</span>
          </div>

          <div className="p-6 border-r border-neutral-200 dark:border-neutral-800 flex flex-col gap-1">
            <span className="text-[9px] uppercase text-neutral-400 dark:text-neutral-500 tracking-widest font-mono font-bold">Kỷ luật học thuật</span>
            <span className="text-xs sm:text-sm font-display font-medium text-neutral-800 dark:text-neutral-200 italic">Thủ khoa đầu vào</span>
          </div>

          <div className="p-6 md:border-r border-neutral-200 dark:border-neutral-800 flex flex-col gap-1">
            <span className="text-[9px] uppercase text-neutral-400 dark:text-neutral-500 tracking-widest font-mono font-bold">Tinh thần chiến thuật</span>
            <div className="flex gap-2 items-center mt-0.5">
              <span className="text-[9px] bg-red-100 dark:bg-red-500/10 text-red-650 dark:text-red-400 px-2 py-0.5 rounded-sm font-mono font-bold border border-red-200/50 dark:border-red-500/20">Olympia 20</span>
              <span className="text-xs text-neutral-500 font-mono">Nhì Quý 2</span>
            </div>
          </div>

          <div className="p-6 flex items-center justify-between col-span-1">
            <span className="text-[9px] font-mono text-neutral-400 dark:text-neutral-500 tracking-widest hidden sm:inline uppercase">SCROLL FOR WORK</span>
            <button
              onClick={() => onScrollToSection('about')}
              className="w-10 h-10 bg-neutral-900 border border-neutral-800 hover:bg-red-500 hover:text-white dark:bg-white dark:text-black dark:hover:bg-red-500 dark:hover:text-white rounded-none flex items-center justify-center font-bold transition-all duration-300 ml-auto cursor-pointer"
              title="Tìm hiểu tiếp"
              id="hero-scroll-btn"
            >
              <ArrowDown className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
