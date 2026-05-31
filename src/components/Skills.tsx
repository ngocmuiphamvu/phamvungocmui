/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Code, Layers, FileJson, Cpu, Server, Database, Compass, Sparkles, Brain
} from 'lucide-react';
import { SKILLS } from '../data';
import { Skill } from '../types';

function SkillIcon({ name, className }: { name: string; className?: string }) {
  const map: Record<string, any> = {
    Code, Layers, FileJson, Cpu, Server, Database, Compass, Sparkles, Brain
  };
  const IconComponent = map[name] || Code;
  return <IconComponent className={className} />;
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'frontend' | 'backend' | 'ai'>('all');

  const categories = [
    { id: 'all', label: 'TẤT CẢ' },
    { id: 'frontend', label: 'FRONT-END / DESIGN' },
    { id: 'backend', label: 'BACK-END / ARCH' },
    { id: 'ai', label: 'AI AUTOMATION / AGENTS' }
  ];

  const filteredSkills = activeCategory === 'all' 
    ? SKILLS 
    : SKILLS.filter(skill => skill.category === activeCategory);

  return (
    <section id="skills" className="py-24 bg-white dark:bg-[#0a0a0a] text-neutral-900 dark:text-white relative border-b border-neutral-200 dark:border-neutral-800 transition-colors duration-200">
      
      {/* Background massive accent character */}
      <div className="absolute right-6 sm:right-12 top-1/2 -translate-y-1/2 select-none pointer-events-none z-0 opacity-[0.02]/50 opacity-[0.02] pointer-events-none">
        <div className="text-[250px] sm:text-[320px] leading-none font-display font-black tracking-tighter uppercase whitespace-nowrap">
          STACK
        </div>
      </div>

      <div className="container mx-auto px-6 sm:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400 font-mono block mb-2">
            // bộ công cụ & kỹ năng thực thi
          </span>
          <h2 className="text-4xl sm:text-5xl font-display font-bold tracking-tight text-neutral-900 dark:text-white uppercase leading-tight">
            Năng lực công nghệ
          </h2>
          <p className="mt-4 text-neutral-600 dark:text-neutral-400 text-sm sm:text-base leading-relaxed font-light">
            Sử dụng các tiến trình Web hiện đại kết hợp với mô hình ngôn ngữ lớn (LLMs). Không ngừng rèn luyện kỹ năng xây dựng giải pháp thực dụng có độ tin cậy cao và tốc độ vận hành xuất sắc.
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap items-center justify-start gap-1 font-mono mb-12 bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 p-1.5 rounded-sm max-w-4xl">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={`px-4 py-3 rounded-sm text-xs font-bold tracking-wider transition-all duration-300 relative cursor-pointer ${
                activeCategory === cat.id 
                  ? 'text-white dark:text-neutral-900' 
                  : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-200'
              }`}
            >
              {activeCategory === cat.id && (
                <motion.div 
                  layoutId="activeSkillCategory"
                  className="absolute inset-0 bg-neutral-900 dark:bg-white rounded-sm -z-10"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill: Skill) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25 }}
                key={skill.name}
                className="bg-neutral-50 dark:bg-[#111111] border border-neutral-200 dark:border-neutral-800 p-6 rounded-sm flex flex-col justify-between hover:bg-white dark:hover:bg-[#141414] hover:border-neutral-300 dark:hover:border-neutral-700 transition-all duration-300 group relative"
              >
                {/* Visual Corner Indicator */}
                <div className="absolute top-0 right-0 w-1.5 h-1.5 bg-neutral-200 dark:bg-neutral-800 group-hover:bg-red-500 transition-colors"></div>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-sm bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 flex items-center justify-center text-neutral-500 dark:text-neutral-400 group-hover:text-red-500 dark:group-hover:text-red-400 transition-all">
                      <SkillIcon name={skill.iconName} className="w-5 h-5 text-current" />
                    </div>
                    <span className="font-bold text-sm sm:text-base text-neutral-850 dark:text-neutral-200 group-hover:text-neutral-950 dark:group-hover:text-white transition-colors">
                      {skill.name}
                    </span>
                  </div>
                  <span className="text-sm font-mono font-black tracking-tight text-red-500">
                    {skill.level}%
                  </span>
                </div>

                {/* Secure solid Progress meter */}
                <div className="w-full h-1.5 bg-neutral-200 dark:bg-neutral-950 rounded-none overflow-hidden border border-neutral-300/10 dark:border-white/5">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full bg-red-500 rounded-none"
                  />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Highlight footer */}
        <div className="mt-16 text-left">
          <p className="text-[10px] text-neutral-400 dark:text-neutral-500 font-mono tracking-wider uppercase">
            // Tư duy lập trình tối thiểu hoá độ phức tạp · Tạo giá trị lâu dài
          </p>
        </div>

      </div>
    </section>
  );
}
