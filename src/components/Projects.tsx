/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Folder, Github, X, Star, GitFork, Eye, Copy, Plus, Coins, TrendingUp, Terminal, Sparkles, RefreshCw, ArrowLeft
} from 'lucide-react';
import { PROJECTS } from '../data';
import { Project } from '../types';

// ==========================================
// INTERACTIVE COMPONENT 1: PAM LOYALTY CARD
// ==========================================
function PamDemo() {
  const [points, setPoints] = useState(5);
  const [redeemed, setRedeemed] = useState(false);

  const addPoint = () => {
    if (points < 10) {
      setPoints(p => p + 1);
    }
  };

  const redeemPoint = () => {
    if (points >= 8) {
      setPoints(p => p - 8);
      setRedeemed(true);
      setTimeout(() => setRedeemed(false), 3000);
    }
  };

  return (
    <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-5 rounded-md text-neutral-800 dark:text-neutral-200 shadow-sm space-y-4">
      <div className="flex justify-between items-center border-b border-neutral-150 dark:border-neutral-800 pb-2.5">
        <span className="text-[10px] font-mono tracking-widest uppercase text-red-500 font-bold">Loyalty Pass // PAM</span>
        <button 
          onClick={() => setPoints(5)} 
          className="text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200"
          title="Reset điểm"
        >
          <RefreshCw className="w-3 h-3" />
        </button>
      </div>

      {/* Loyalty Pass Representation */}
      <div className="relative bg-gradient-to-br from-[#ff5e62] to-[#ff9966] p-4 text-white rounded-lg shadow-sm">
        <div className="flex justify-between items-start mb-4">
          <div>
            <span className="text-[9px] uppercase tracking-wider opacity-80">Hạng Thẻ</span>
            <p className="text-sm font-display font-medium">Bạc / Member</p>
          </div>
          <span className="text-xs font-mono font-bold bg-white/20 px-2 py-0.5 rounded-sm">PAMPASS</span>
        </div>

        {/* Strawberries / Points representation */}
        <div className="flex gap-2.5 my-3 justify-center">
          {Array.from({ length: 10 }).map((_, i) => (
            <span 
              key={i} 
              className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-mono transition-all border ${
                i < points 
                  ? 'bg-white text-[#ff5e62] border-white scale-110 shadow-xs' 
                  : 'bg-white/20 text-white/50 border-white/10'
              }`}
            >
              🍓
            </span>
          ))}
        </div>

        <div className="flex justify-between items-end mt-4">
          <div>
            <span className="text-[8px] uppercase tracking-widest opacity-80">Mã Số Khách Hàng</span>
            <p className="text-xs font-mono select-all">0925-***-206</p>
          </div>
          <p className="text-lg font-mono font-black">{points}/10 <span className="text-[10px] font-light">pts</span></p>
        </div>
      </div>

      {/* Control center */}
      <div className="flex gap-2 justify-center">
        <button
          onClick={addPoint}
          disabled={points >= 10}
          className="flex items-center gap-1.5 px-3 py-2 bg-neutral-900 dark:bg-white text-white dark:text-black font-mono text-[10px] font-bold uppercase transition-all hover:bg-red-500 hover:text-white disabled:opacity-40 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Tích điểm (+1)</span>
        </button>

        <button
          onClick={redeemPoint}
          disabled={points < 8}
          className="flex items-center gap-1.5 px-3 py-2 bg-red-500 text-white font-mono text-[10px] font-bold uppercase transition-all hover:bg-neutral-800 disabled:opacity-40 cursor-pointer"
        >
          <Coins className="w-3.5 h-3.5" />
          <span>Đổi voucher (Cần 8đ)</span>
        </button>
      </div>

      <AnimatePresence>
        {redeemed && (
          <motion.div 
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            className="p-2.5 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-450 border border-emerald-200 dark:border-emerald-900 text-center text-xs font-mono font-medium"
          >
            🎉 ĐỔI KHUYẾN MÃI THÀNH CÔNG! MÃ SỐ: <span className="font-bold underline">PAM-SELECT-50</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ==========================================
// INTERACTIVE COMPONENT 2: ORIO CHESS HUB
// ==========================================
function ChessDemo() {
  // A mini 4x4 interactive chessboard to ensure fit and perfect UX of chess thinking
  const [board, setBoard] = useState<string[][]>([
    ['♞', '', '', ''],
    ['', '', '', '♟'],
    ['♟', '', '', ''],
    ['', '', '', '♚']
  ]);
  const [selected, setSelected] = useState<[number, number] | null>(null);

  const handleSquareClick = (r: number, c: number) => {
    if (selected) {
      const [sr, sc] = selected;
      if (sr === r && sc === c) {
        setSelected(null);
        return;
      }
      // Perform move
      const newBoard = [...board.map(row => [...row])];
      newBoard[r][c] = newBoard[sr][sc];
      newBoard[sr][sc] = '';
      setBoard(newBoard);
      setSelected(null);
    } else {
      if (board[r][c] !== '') {
        setSelected([r, c]);
      }
    }
  };

  return (
    <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-5 rounded-md text-neutral-800 dark:text-neutral-200 shadow-sm space-y-4">
      <div className="flex justify-between items-center border-b border-neutral-150 dark:border-neutral-800 pb-2.5">
        <span className="text-[10px] font-mono tracking-widest uppercase text-red-500 font-bold">Interactive Chessboard // ORIO</span>
        <button 
          onClick={() => setBoard([
            ['♞', '', '', ''],
            ['', '', '', '♟'],
            ['♟', '', '', ''],
            ['', '', '', '♚']
          ])} 
          className="text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-250 text-xs font-mono uppercase font-bold text-red-500"
        >
          Reset bàn cờ
        </button>
      </div>

      <p className="text-[10.5px] text-neutral-500 dark:text-neutral-450 font-light text-center">
        Nhấp chọn một quân cờ (Mã ♞, Tốt ♟, Vua ♚) rồi nhấp chọn một ô trống bất kỳ để di chuyển!
      </p>

      {/* Mini board container */}
      <div className="flex justify-center my-2">
        <div className="grid grid-cols-4 border-2 border-neutral-400 dark:border-neutral-700 shadow-xs">
          {board.map((row, rIdx) => (
            <div key={rIdx} className="flex">
              {row.map((piece, cIdx) => {
                const isDarkSquare = (rIdx + cIdx) % 2 === 1;
                const isSelected = selected && selected[0] === rIdx && selected[1] === cIdx;
                
                return (
                  <button
                    key={cIdx}
                    onClick={() => handleSquareClick(rIdx, cIdx)}
                    className={`w-14 h-14 flex items-center justify-center text-2xl transition-all cursor-pointer ${
                      isSelected 
                        ? 'bg-yellow-100 dark:bg-yellow-950/70 border-2 border-yellow-500' 
                        : isDarkSquare 
                          ? 'bg-neutral-200 dark:bg-neutral-800' 
                          : 'bg-white dark:bg-neutral-900'
                    }`}
                  >
                    <span className={piece === '♞' ? 'text-blue-600 dark:text-blue-400' : 'text-neutral-800 dark:text-neutral-200'}>
                      {piece}
                    </span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// INTERACTIVE COMPONENT 3: WESOLVE TERMINAL
// ==========================================
function TerminalDemo() {
  const [logs, setLogs] = useState<string[]>([
    "systems loaded. ready to compile automation.",
    "select a solver task action below to query real-time resolutions:"
  ]);

  const runTask = (topic: string) => {
    let specificLine = "";
    if (topic === "web") {
      specificLine = "=> XÂY DỰNG WEB/APP: Dựng Next.js Monorepo kết hợp Tailwind CSS v4... [HOÀN TẤT TRONG 48h]";
    } else if (topic === "ai") {
      specificLine = "=> AI AUTOMATION: Khởi chạy Google GenAI Multi-agents phân tích hoá đơn PDF... [ĐỘ CHÍNH XÁC 98.7%]";
    } else {
      specificLine = "=> INTERNAL DASHBOARD: Nạp dữ liệu tài chính vĩ mô thông qua SVG charts... [TRỰC QUAN HOÁ ĐỘ NHẠY LỚN]";
    }

    setLogs(prev => [
      ...prev,
      specificLine,
      `[Wesolve Engine] Analyzing database integrations...`,
      `[OK] Solution resolved and finalized accurately!`
    ].slice(-6)); // Keep last 6 lines
  };

  return (
    <div className="bg-[#0f172a] text-emerald-400 font-mono text-xs p-5 rounded-md border border-neutral-800 shadow-lg space-y-4">
      <div className="flex justify-between items-center border-b border-emerald-950/40 pb-2">
        <span className="text-[10px] tracking-widest text-emerald-500 font-bold flex items-center gap-1.5">
          <Terminal className="w-3.5 h-3.5 animate-pulse" />
          <span>WESOLVE // ENGINE_CONSOLE</span>
        </span>
        <button 
          onClick={() => setLogs(["systems loaded.", "select a action below:"])} 
          className="text-emerald-600 hover:text-emerald-400 text-[10px]"
        >
          Xoá console lý trình
        </button>
      </div>

      <div className="space-y-1.5 min-h-[90px] text-[11px] leading-relaxed select-text bg-[#030712] p-3 border border-emerald-950">
        {logs.map((log, idx) => (
          <p key={idx} className={log.startsWith("=>") ? "text-yellow-400 font-bold" : log.startsWith("[OK]") ? "text-emerald-400 font-black" : "text-neutral-400"}>
            {log}
          </p>
        ))}
      </div>

      <div className="flex gap-2 flex-wrap sm:flex-nowrap justify-center">
        <button
          onClick={() => runTask("web")}
          className="px-2.5 py-1.5 bg-[#1e293b] border border-[#334155] text-emerald-300 hover:bg-emerald-500 hover:text-black font-semibold text-[10px] uppercase transition-all cursor-pointer"
        >
          Code Web
        </button>
        <button
          onClick={() => runTask("ai")}
          className="px-2.5 py-1.5 bg-[#1e293b] border border-[#334155] text-emerald-300 hover:bg-emerald-500 hover:text-black font-semibold text-[10px] uppercase transition-all cursor-pointer"
        >
          AI Automation
        </button>
        <button
          onClick={() => runTask("dashboard")}
          className="px-2.5 py-1.5 bg-[#1e293b] border border-[#334155] text-emerald-300 hover:bg-emerald-500 hover:text-black font-semibold text-[10px] uppercase transition-all cursor-pointer"
        >
          Xây Dashboard
        </button>
      </div>
    </div>
  );
}

// ==========================================
// INTERACTIVE COMPONENT 4: SYNTHETIX PROMPTS
// ==========================================
function PromptsDemo() {
  const prompts = [
    {
      title: "SQL optimization helper",
      prompt: "Hãy phân tích câu lệnh SQL truy vấn sau đây và đề xuất cấu hình Index thích hợp nhằm giảm thiểu thời gian quét bảng..."
    },
    {
      title: "Rapid MVP outline engine",
      prompt: "Hãy đóng dòng vai Product Manager và phác thảo sơ bộ luồng nghiệp vụ MVP tối giản nhất cho ý tưởng..."
    }
  ];

  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const copyToClipboard = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2500);
  };

  return (
    <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-5 rounded-md text-neutral-800 dark:text-neutral-200 shadow-sm space-y-4">
      <div className="flex justify-between items-center border-b border-neutral-150 dark:border-neutral-800 pb-2.5">
        <span className="text-[10px] font-mono tracking-widest uppercase text-red-500 font-bold flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-red-500" />
          <span>Prompt Cards // SYNTHETIX</span>
        </span>
      </div>

      <p className="text-[10.5px] text-neutral-500 dark:text-neutral-450 font-light">
        Sao chép nhanh các prompts đỉnh cao chuyên biệt đã được tối ưu hóa cho Generative AI:
      </p>

      <div className="space-y-3">
        {prompts.map((p, idx) => (
          <div key={idx} className="p-3 bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-850 rounded-sm relative group/item">
            <div className="flex justify-between items-center mb-1.5">
              <span className="text-[10.5px] font-bold font-display uppercase tracking-wide text-neutral-900 dark:text-neutral-100">
                {p.title}
              </span>
              <button
                onClick={() => copyToClipboard(p.prompt, idx)}
                className="text-neutral-400 hover:text-red-500 transition-colors p-1"
                title="Sao chép prompt"
              >
                {copiedIdx === idx ? (
                  <span className="text-[10px] font-mono text-emerald-500 font-bold">Đã sao chép!</span>
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
            <p className="text-[10.5px] text-neutral-600 dark:text-neutral-400 font-light font-mono truncate bg-white/40 dark:bg-black/30 p-1.5">
              {p.prompt}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ==========================================
// INTERACTIVE COMPONENT 5: NOBLE FINANCE
// ==========================================
function FinanceDemo() {
  const [allocation, setAllocation] = useState({
    tech: 40,
    crypto: 20,
    gold: 20,
    cash: 20
  });

  const handleSliderChange = (asset: string, val: number) => {
    setAllocation(prev => {
      const updated = { ...prev, [asset]: val };
      return updated;
    });
  };

  return (
    <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-5 rounded-md text-neutral-800 dark:text-neutral-200 shadow-sm space-y-4">
      <div className="flex justify-between items-center border-b border-neutral-150 dark:border-neutral-800 pb-2.5">
        <span className="text-[10px] font-mono tracking-widest uppercase text-red-500 font-bold flex items-center gap-1.5">
          <TrendingUp className="w-3.5 h-3.5 text-red-500" />
          <span>Asset Allocator // NOBLE AI</span>
        </span>
      </div>

      <p className="text-[10.5px] text-neutral-500 dark:text-neutral-450 font-light">
        Điểm cốt lõi trong cờ vua và tài chính vĩ mô là phân bổ lực lượng chiến lược. Trực quan hóa danh mục tài sản cá nhân:
      </p>

      {/* SVG vertical Allocations meters block */}
      <div className="grid grid-cols-4 gap-3 bg-neutral-50 dark:bg-neutral-950 p-4 border border-neutral-200/50 dark:border-neutral-850 rounded-sm">
        {Object.entries(allocation).map(([key, percent]) => {
          const colorMap: Record<string, string> = {
            tech: "bg-blue-500",
            crypto: "bg-purple-550 bg-red-400",
            gold: "bg-amber-400",
            cash: "bg-emerald-550 bg-emerald-500"
          };
          return (
            <div key={key} className="flex flex-col items-center">
              {/* Vertical Gauge */}
              <div className="w-4 h-24 bg-neutral-200 dark:bg-neutral-800 rounded-sm relative overflow-hidden mb-2">
                <div 
                  className={`absolute bottom-0 left-0 right-0 ${colorMap[key]} transition-all duration-300`} 
                  style={{ height: `${percent}%` }}
                />
              </div>
              <span className="text-[9px] uppercase font-mono tracking-wider font-bold text-neutral-600 dark:text-neutral-400">
                {key}
              </span>
              <span className="text-[10px] font-mono font-bold">
                {percent}%
              </span>
            </div>
          );
        })}
      </div>

      {/* Sliders selectors */}
      <div className="space-y-2 select-none">
        {Object.keys(allocation).map(asset => (
          <div key={asset} className="flex items-center gap-3">
            <span className="w-14 text-[10.5px] font-mono text-neutral-500 uppercase tracking-wide">
              {asset}:
            </span>
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={allocation[asset as keyof typeof allocation]}
              onChange={(e) => handleSliderChange(asset, parseInt(e.target.value))}
              className="flex-1 accent-red-500 cursor-pointer h-1.5 rounded-lg bg-neutral-200 dark:bg-neutral-800"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

// Main Projects component
export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'ai' | 'fullstack' | 'frontend' | 'backend'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Handle Escape key to close modal and lock body scroll while modal is open
  useEffect(() => {
    if (!selectedProject) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedProject]);

  const categories = [
    { id: 'all', label: 'TẤT CẢ' },
    { id: 'ai', label: 'TRÍ TUỆ NHÂN TẠO (AI/PROMPTS)' },
    { id: 'fullstack', label: 'SYSTEMS (FULLSTACK)' },
    { id: 'frontend', label: 'INTERACTION / WEB' }
  ];

  const filteredProjects = activeCategory === 'all'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeCategory);

  // Helper mapper to serve the matching interactive demo component safely and beautifully
  const renderInteractiveDemo = (id: string) => {
    switch (id) {
      case 'pam':
        return <PamDemo />;
      case 'orio':
        return <ChessDemo />;
      case 'wesolve':
        return <TerminalDemo />;
      case 'synthetix':
        return <PromptsDemo />;
      case 'noble':
        return <FinanceDemo />;
      default:
        return null;
    }
  };

  return (
    <section id="projects" className="py-24 bg-white dark:bg-[#0a0a0a] border-b border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-white transition-colors duration-200 relative">
      
      {/* Background watermark */}
      <div className="absolute left-6 sm:left-12 top-12 select-none pointer-events-none z-0 opacity-[0.02]/50 opacity-[0.02] pointer-events-none">
        <div className="text-[200px] sm:text-[280px] leading-none font-display font-black tracking-tighter uppercase whitespace-nowrap">
          WORKS
        </div>
      </div>

      <div className="container mx-auto px-6 sm:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400 font-mono block mb-2">
            // sản phẩm & các dự án đã chạy thử
          </span>
          <h2 className="text-4xl sm:text-5xl font-display font-bold tracking-tight text-neutral-900 dark:text-white uppercase leading-tight">
            Dự án tiêu biểu
          </h2>
          <p className="mt-4 text-neutral-600 dark:text-neutral-400 text-sm sm:text-base leading-relaxed font-light">
            Mỗi dòng mã đều đại diện cho tâm huyết kiến tạo các công trình thực tiễn hữu ích. Hãy kích hoạt hộp thoại xem thử chi tiết để trải nghiệm thực tế các mô hình mô phỏng tương tác live bên dưới.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-start gap-1 font-mono mb-12 bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 p-1.5 rounded-sm max-w-4xl">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={`px-4 py-3 rounded-sm text-xs font-bold tracking-wider transition-all duration-300 relative cursor-pointer ${
                activeCategory === cat.id 
                  ? 'text-white dark:text-neutral-900' 
                  : 'text-neutral-500 hover:text-neutral-950 dark:hover:text-neutral-200'
              }`}
            >
              {activeCategory === cat.id && (
                <motion.div 
                  layoutId="activeProjCategory"
                  className="absolute inset-0 bg-neutral-900 dark:bg-white rounded-sm -z-10"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="bg-neutral-50 dark:bg-[#111111] hover:bg-neutral-100 dark:hover:bg-[#141414] border border-neutral-200 dark:border-neutral-800 hover:border-neutral-450 dark:hover:border-neutral-600 flex flex-col justify-between group cursor-pointer transition-all duration-300 relative p-6 overflow-hidden min-h-[360px] rounded-lg shadow-2xs"
              >
                {/* Custom Corner tag */}
                <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-neutral-200 dark:bg-neutral-850 group-hover:bg-red-500 transition-all" />
                
                {/* Card Top Indicator */}
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest font-bold">0{index + 1} / {project.id === 'pam' || project.id === 'orio' ? 'SẴN SÀNG MVP' : 'Ý TƯỞNG'}</span>
                  <div className="flex items-center gap-1.5 text-xs text-neutral-500 font-mono">
                    <span className="text-[10px] text-red-500 tracking-tightest">★ {project.stats?.stars}</span>
                  </div>
                </div>

                {/* Cover Image with continuous gray filters */}
                <div className="flex-1 w-full relative overflow-hidden bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 mb-6 rounded-md aspect-video max-h-[140px]">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover grayscale opacity-90 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-102 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-2 left-2 right-2 flex flex-wrap gap-1">
                    {project.tags.slice(0, 2).map(tg => (
                      <span key={tg} className="text-[8px] bg-black/80 text-neutral-200 px-1.5 py-0.5 border border-white/5 font-mono rounded-sm">
                        {tg}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card content summary */}
                <div className="mt-2 space-y-2">
                  <h3 className="text-lg font-display font-bold text-neutral-900 dark:text-white group-hover:text-red-500 transition-colors flex items-center justify-between">
                    <span>{project.title}</span>
                    <span className="text-[10px] font-mono opacity-0 group-hover:opacity-100 text-red-500 transition-all transform translate-x-2 group-hover:translate-x-0">
                      CHI TIẾT →
                    </span>
                  </h3>
                  <p className="text-neutral-500 dark:text-neutral-400 text-xs leading-relaxed font-light line-clamp-3">
                    {project.description}
                  </p>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Modal Sheet Popup details */}
        <AnimatePresence>
          {selectedProject && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 sm:p-6"
                onClick={() => setSelectedProject(null)}
                role="presentation"
              >
                <motion.div
                  initial={{ scale: 0.98, y: 15 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={{ scale: 0.98, y: 15 }}
                  className="bg-white dark:bg-[#111111] border border-neutral-250 dark:border-neutral-800 w-full max-w-3xl relative max-h-[92vh] overflow-y-auto rounded-lg shadow-2xl"
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="project-detail-title"
                  onClick={(e) => e.stopPropagation()}
                >
                {/* Corner details */}
                <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-red-500"></div>
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-red-500"></div>

                {/* Close Button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  aria-label="Đóng chi tiết dự án"
                  className="absolute top-6 right-6 w-12 h-12 bg-neutral-100 dark:bg-neutral-900 hover:bg-neutral-200 dark:hover:bg-neutral-800 border border-neutral-250 dark:border-neutral-800 text-neutral-500 dark:text-neutral-400 hover:text-red-500 transition-all z-30 cursor-pointer flex items-center justify-center rounded-md"
                  title="Đóng chi tiết dự án"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Cover visual Banner */}
                <div className="w-full h-56 sm:h-64 relative overflow-hidden bg-neutral-100 dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-850">
                  <img 
                    src={selectedProject.image} 
                    alt={selectedProject.title} 
                    className="w-full h-full object-cover grayscale opacity-90"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#111] via-black/40 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6 text-white text-left">
                    <span className="text-[10px] font-mono bg-red-500 text-white px-2.5 py-1 border border-red-400 font-bold tracking-widest uppercase mb-2 inline-block">
                      {selectedProject.id === 'pam' || selectedProject.id === 'orio' ? 'SẴN SÀNG CHẠY MVP' : 'CONCEPT Ý TƯỞNG'}
                    </span>
                    <h2 className="text-xl sm:text-3xl font-display font-bold text-white uppercase tracking-tight">
                      {selectedProject.title}
                    </h2>
                  </div>
                </div>

                {/* Core description, tags and dynamic interactive sandbox */}
                <div className="p-6 sm:p-8 space-y-6 text-left">
                  
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                    
                    {/* Left pane: core details */}
                    <div className="md:col-span-7 space-y-5 text-neutral-800 dark:text-neutral-200">
                      <div>
                        <h4 className="text-[10.5px] font-mono font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-widest mb-1.5 border-b border-neutral-200 dark:border-neutral-800 pb-1">Ý tưởng & Giải pháp</h4>
                        <p className="text-sm text-neutral-600 dark:text-neutral-350 leading-relaxed font-light">
                          {selectedProject.longDescription ? selectedProject.longDescription : selectedProject.description}
                        </p>
                      </div>

                      <div>
                        <h4 className="text-[10.5px] font-mono font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-widest mb-2 border-b border-neutral-200 dark:border-neutral-800 pb-1">Từ khoá định hình</h4>
                        <div className="flex flex-wrap gap-1.5 mt-2">
                          {selectedProject.tags.map(tg => (
                            <span key={tg} className="text-[10px] bg-neutral-100 dark:bg-[#1a1a1a] text-neutral-600 dark:text-neutral-300 px-2.5 py-1 border border-neutral-200 dark:border-neutral-850 font-mono rounded-sm">
                              {tg}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Right pane: INTERACTIVE PROTOTYPE SANDBOX */}
                    <div className="md:col-span-5 space-y-3.5">
                      <h4 className="text-[10.5px] font-mono font-bold text-red-500 uppercase tracking-widest mb-1 pb-1 flex items-center gap-1 border-b border-neutral-150 dark:border-neutral-800">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Trải nghiệm tương tác thử</span>
                      </h4>
                      {renderInteractiveDemo(selectedProject.id)}
                    </div>

                  </div>

                  {/* Stars/Forks statistics table */}
                  {selectedProject.stats && (
                    <div className="grid grid-cols-3 gap-4 border-t border-b border-neutral-200 dark:border-neutral-800 py-4 text-neutral-800 dark:text-neutral-200">
                      <div className="flex items-center gap-2">
                        <Star className="w-4 h-4 text-red-500" />
                        <div>
                          <p className="text-[9px] text-neutral-400 dark:text-neutral-500 uppercase font-mono font-bold leading-none">Stars</p>
                          <p className="font-bold font-mono text-xs">{selectedProject.stats.stars || 0}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <GitFork className="w-4 h-4 text-red-500" />
                        <div>
                          <p className="text-[9px] text-neutral-400 dark:text-neutral-500 uppercase font-mono font-bold leading-none">Forks</p>
                          <p className="font-bold font-mono text-xs">{selectedProject.stats.forks || 0}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Eye className="w-4 h-4 text-red-500" />
                        <div>
                          <p className="text-[9px] text-neutral-400 dark:text-neutral-500 uppercase font-mono font-bold leading-none">Views</p>
                          <p className="font-bold font-mono text-xs">{selectedProject.stats.views || 'N/A'}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* External links */}
                  <div className="flex flex-wrap gap-4 pt-2">
                    <a 
                      href={selectedProject.github} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="px-4 py-3 bg-neutral-900 border border-neutral-800 text-white dark:bg-white dark:text-neutral-950 hover:bg-red-550 dark:hover:bg-red-500 hover:text-white dark:hover:text-white font-bold text-xs tracking-widest uppercase transition-all duration-300 flex items-center gap-2 rounded-sm cursor-pointer"
                    >
                      <Github className="w-4 h-4 shrink-0" />
                      <span>Xem mã nguồn (GitHub)</span>
                    </a>
                  </div>

                  {/* Footer action: explicit close button */}
                  <div className="p-6 border-t border-neutral-200 dark:border-neutral-800 flex justify-center">
                    <button
                      onClick={() => {
                        setSelectedProject(null);
                        const el = document.getElementById('projects');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="px-6 py-3 bg-white dark:bg-neutral-900 dark:text-white text-neutral-900 border border-neutral-300 dark:border-neutral-800 rounded-md font-bold hover:bg-red-50 dark:hover:bg-red-900 transition-colors flex items-center gap-2"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Quay lại landing page</span>
                    </button>
                  </div>

                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
