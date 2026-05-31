/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, X, Sun, Moon, ArrowUpRight, Code, Sparkles 
} from 'lucide-react';

import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import Highlights from './components/Highlights';
import Services from './components/Services';
import Projects from './components/Projects';
import Blog from './components/Blog';
import AiChat from './components/AiChat';
import Contact from './components/Contact';

import { PROFILE } from './data';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Default: Light Mode (as required: "light mode default (white/off-white/pale gray), dark mode toggle (warm dark tones)")
  const [darkMode, setDarkMode] = useState(false);

  // Synchronize Scroll location with active navigation marker
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'services', 'projects', 'blog', 'ai-chat', 'contact'];
      const scrollPosition = window.scrollY + 220;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Update HTML class body when dark mode changes
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const menuItems = [
    { id: 'about', label: 'Giới thiệu' },
    { id: 'services', label: 'Dịch vụ' },
    { id: 'projects', label: 'Dự án' },
    { id: 'blog', label: 'Bài viết' },
    { id: 'contact', label: 'Liên hệ' }
  ];

  return (
    <div className={darkMode ? 'dark minimal-layout font-sans' : 'minimal-layout font-sans'}>
      <div className="min-h-screen bg-white text-neutral-900 dark:bg-[#0a0a0a] dark:text-white transition-colors duration-200 selection:bg-red-500 selection:text-white overflow-x-hidden antialiased">
        
        {/* ==========================================
            FLOATING PILL NAVBAR
            ========================================== */}
        <div className="fixed top-6 left-0 right-0 z-40 px-4 sm:px-6 pointer-events-none flex justify-center">
          <header className="w-full max-w-4xl bg-white/80 dark:bg-neutral-950/80 backdrop-blur-md rounded-full border border-neutral-200 dark:border-neutral-850 px-6 py-3.5 flex justify-between items-center shadow-md shadow-neutral-100/40 dark:shadow-black/20 pointer-events-auto transition-colors">
            
            {/* Brand Logo Left */}
            <button 
              onClick={() => scrollToSection('home')}
              className="text-base font-display font-black tracking-wider uppercase focus:outline-none cursor-pointer flex items-center gap-1 text-neutral-900 dark:text-white"
            >
              <span>phamvungocmui</span>
              <span className="text-red-500 font-bold">.</span>
            </button>

            {/* Desktop Center Menu Links */}
            <nav className="hidden md:flex items-center gap-8 font-mono text-[11px] font-bold uppercase tracking-widest text-[#555] dark:text-neutral-400">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`transition-colors duration-200 cursor-pointer relative py-1 hover:text-red-500 ${
                    activeSection === item.id 
                      ? 'text-neutral-900 dark:text-white font-black' 
                      : 'text-neutral-500 dark:text-neutral-400'
                  }`}
                >
                  <span>{item.label}</span>
                  {activeSection === item.id && (
                    <motion.div 
                      layoutId="pillUnderline" 
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-red-500" 
                    />
                  )}
                </button>
              ))}
            </nav>

            {/* Dark Mode toggle & CTA actions */}
            <div className="flex items-center gap-2">
              
              {/* Dark mode toggle key */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="w-10 h-10 bg-neutral-50 dark:bg-[#121212] hover:bg-neutral-100 dark:hover:bg-[#1a1a1a] border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-300 rounded-full flex items-center justify-center cursor-pointer transition-all"
                title={darkMode ? "Bật Chế độ sáng" : "Bật Chế độ tối"}
              >
                {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-neutral-800" />}
              </button>

              {/* Mobile hamburger button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2.5 bg-neutral-50 dark:bg-[#121212] hover:bg-neutral-100 dark:hover:bg-[#1a1a1a] border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-300 rounded-full flex items-center justify-center cursor-pointer"
                title="Thanh điều hướng nhanh"
              >
                {mobileMenuOpen ? <X className="w-4 h-4 text-red-500" /> : <Menu className="w-4 h-4" />}
              </button>

            </div>
          </header>
        </div>

        {/* ==========================================
            MOBILE MENU DRAWER
            ========================================== */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-x-0 top-24 bg-white/95 dark:bg-[#0a0a0afb] backdrop-blur-md z-30 border-b border-neutral-200 dark:border-neutral-850 px-6 py-6 flex flex-col gap-5 md:hidden"
            >
              <nav className="flex flex-col gap-4 text-xs font-mono font-bold uppercase tracking-widest text-[#555] dark:text-neutral-400">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`text-left py-2 border-b border-neutral-100 dark:border-neutral-900 cursor-pointer ${
                      activeSection === item.id ? 'text-red-500 pl-1 font-bold' : 'text-neutral-501 dark:text-neutral-400'
                    } transition-all`}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ==========================================
            PORTFOLIO MAIN VIEW SECTIONS
            ========================================== */}
        <main className="relative">
          <Hero 
            onSuggestQuestion={(q) => {
              const chatEl = document.getElementById('ai-chat');
              if (chatEl) {
                chatEl.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            onScrollToSection={scrollToSection}
          />
          <Marquee />
          <About />
          <Highlights />
          <Services />
          <Projects />
          <Blog />
          <AiChat />
          <Contact />
        </main>

        {/* ==========================================
            MINIMALIST BRANDING FOOTER
            ========================================== */}
        <footer className="bg-neutral-50 dark:bg-[#050505] border-t border-neutral-200 dark:border-neutral-900 text-neutral-500 py-16 transition-colors">
          <div className="container mx-auto px-6 sm:px-12">
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12 pb-12 border-b border-neutral-200 dark:border-neutral-850">
              
              <div className="md:col-span-2 space-y-4 text-left">
                <h3 className="text-lg font-display font-black text-neutral-900 dark:text-white uppercase tracking-wider">
                  phamvungocmui<span className="text-red-500">.</span>
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 max-w-sm leading-relaxed font-light">
                  Phần mềm hiệu dụng là đáp án cho mọi bài toán nghiệp vụ phức tạp. Luôn đặt tư duy sản phẩm lên hàng đầu để thiết kế hệ thống tối ưu nhất.
                </p>
              </div>

              <div className="space-y-4 text-left">
                <h4 className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-neutral-900 dark:text-white">Lợi thế cạnh tranh</h4>
                <ul className="text-xs space-y-2 font-light text-neutral-600 dark:text-neutral-400">
                  <li>• Đóng gói MVP siêu nhanh</li>
                  <li>• Thiết kế hệ thống thông minh</li>
                  <li>• Tích hợp Generative AI</li>
                  <li>• Kỷ luật & tầm nhìn chiến thuật</li>
                </ul>
              </div>

              <div className="space-y-4 text-left">
                <h4 className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-neutral-900 dark:text-white">Truy cập nhanh</h4>
                <div className="flex gap-4">
                  <a 
                    href={PROFILE.github} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="w-10 h-10 border border-neutral-200 dark:border-neutral-800 flex items-center justify-center hover:bg-neutral-905 hover:border-neutral-950 dark:hover:bg-neutral-900 text-neutral-600 dark:text-neutral-400 rounded-full transition-colors"
                    title="GitHub Profile"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

            </div>

            {/* Bottom Credit row */}
            <div className="flex flex-col items-center gap-2 text-[11px] font-mono text-neutral-400 select-none text-center">
              <span className="uppercase">phamvungocmui</span>
              <span>Software Engineer • Product Builder • AI-focused</span>
              <span>© 2026 phamvungocmui. All rights reserved.</span>
            </div>

          </div>
        </footer>

      </div>
    </div>
  );
}
