/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Send, Terminal, Trash2, ArrowRight } from 'lucide-react';
import { FAQ_CHATBOT_PROMPTS } from '../data';
import { Message } from '../types';

export default function AiChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: 'Xin chào! Mình là Trợ lý ảo AI thông minh của anh Phạm Vũ Ngọc Mùi. Mình nắm rất vững toàn bộ chi tiết năng lực lập trình, tinh thần tư duy cờ vua và nhạy bén tài chính của anh ấy.\n\nBạn có thể hỏi mình bất kỳ điều gì (ví dụ: hành trình Olympia, dự án Pam, hay cách đặt lịch hẹn trao đổi kỹ thuật thiết kế MVP). Hãy chọn nhanh 1 chủ đề bên dưới hoặc tự nhập tin nhắn nhé!',
      timestamp: new Date()
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const listRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (listRef.current) {
      listRef.current.scrollTo({
        top: listRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    setApiError(null);
    const userMsg: Message = {
      id: `msg-${Date.now()}-user`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date()
    };

    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInputVal('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Gặp sự cố kết nối đến AI Server.');
      }

      setMessages(prev => [
        ...prev,
        {
          id: `msg-${Date.now()}-bot`,
          sender: 'bot',
          text: data.text,
          timestamp: new Date()
        }
      ]);
    } catch (err: any) {
      console.error('[AI Chat Error]:', err);
      setApiError(err.message || 'Sự cố không xác định khi kết nối AI.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: 'welcome',
        sender: 'bot',
        text: 'Cuộc hội thoại đã được tạo mới! Bạn có thể tiếp tục hỏi mình về thế mạnh cờ vua, tài chính hay phương pháp bứt phá nhanh sản phẩm MVP của anh Mùi nhé.',
        timestamp: new Date()
      }
    ]);
    setApiError(null);
  };

  return (
    <section id="ai-chat" className="py-24 bg-white dark:bg-[#0a0a0a] text-neutral-900 dark:text-white transition-colors duration-200 relative border-b border-neutral-200 dark:border-neutral-800">
      
      {/* Background watermark */}
      <div className="absolute right-6 sm:right-12 top-12 select-none pointer-events-none z-0 opacity-[0.02]/50 opacity-[0.02] pointer-events-none">
        <div className="text-[200px] sm:text-[320px] leading-none font-display font-black tracking-tighter uppercase whitespace-nowrap">
          CHANNELS
        </div>
      </div>

      <div className="container mx-auto px-6 sm:px-12 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left info block */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-100 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 rounded-sm text-red-500 text-xs font-mono font-bold uppercase tracking-widest mb-1">
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Giao tiếp AI</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-display font-bold tracking-tight text-neutral-900 dark:text-white uppercase leading-tight">
              Hỏi đáp cùng Trợ lý AI
            </h2>
            <p className="text-neutral-500 dark:text-neutral-400 text-sm leading-relaxed font-light">
              Mô hình thông minh được cung cấp sức mạnh kỹ thuật bởi proxy server tích hợp <strong>Gemini 3.5 Flash</strong> cá nhân hóa, nắm vững toàn diện thông tin sự vụ của Phạm Vũ Ngọc Mùi.
            </p>

            {/* Micro command console */}
            <div className="bg-neutral-50 dark:bg-[#111111] border border-neutral-200 dark:border-neutral-800 p-5 rounded-sm space-y-4">
              <div className="flex items-center gap-2 border-b border-neutral-150 dark:border-neutral-805 pb-2">
                <Terminal className="w-4 h-4 text-red-500" />
                <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-neutral-450 dark:text-neutral-500">CHỈ SỐ THIẾT LẬP // METRICS</span>
              </div>
              <div className="space-y-2 text-xs font-mono text-neutral-600 dark:text-neutral-400">
                <div className="flex justify-between">
                  <span>Server:</span>
                  <span className="text-emerald-500 font-bold">● CLOUD ENGINE</span>
                </div>
                <div className="flex justify-between">
                  <span>AI Engine:</span>
                  <span className="text-neutral-800 dark:text-white">Gemini 3.5 Flash</span>
                </div>
              </div>
            </div>

            {/* Suggestions list */}
            <div className="space-y-2">
              <span className="text-[10px] font-mono text-neutral-400 dark:text-neutral-500 uppercase tracking-widest font-bold">Lựa chọn câu hỏi nhanh:</span>
              <div className="flex flex-col gap-2">
                {FAQ_CHATBOT_PROMPTS.map((prompt) => (
                  <button
                    key={prompt.text}
                    onClick={() => handleSendMessage(prompt.text)}
                    disabled={isLoading}
                    className="p-3 bg-neutral-50 dark:bg-neutral-950 hover:bg-neutral-100 dark:hover:bg-neutral-900 border border-neutral-200 dark:border-neutral-850 text-left text-xs text-neutral-700 dark:text-neutral-300 font-bold hover:text-red-500 hover:border-red-200 dark:hover:border-red-950 transition-all flex items-center justify-between group disabled:opacity-50 cursor-pointer"
                  >
                    <span>{prompt.text}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-neutral-401 dark:text-neutral-600 group-hover:text-red-500 transition-colors" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right active chat module */}
          <div className="lg:col-span-8">
            <div className="bg-neutral-50 dark:bg-[#111111] border border-neutral-250 dark:border-neutral-800 flex flex-col h-[520px] sm:h-[580px] relative shadow-md rounded-lg overflow-hidden">
              
              {/* Top chat status bar */}
              <div className="px-6 py-4 border-b border-neutral-200 dark:border-neutral-800 flex justify-between items-center bg-white dark:bg-[#151515]">
                <div className="flex items-center gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                  <div>
                    <h3 className="text-xs font-bold tracking-widest uppercase text-neutral-800 dark:text-white">Active Chat Terminal</h3>
                    <p className="text-[9px] text-neutral-450 dark:text-neutral-500 font-mono tracking-widest uppercase mt-0.5">phamvungocmui // PORTFOLIO_AGENTS</p>
                  </div>
                </div>
                
                <button
                  onClick={handleClearChat}
                  className="p-2 bg-neutral-100 dark:bg-neutral-900 hover:bg-neutral-200 dark:hover:bg-neutral-800 border border-neutral-200 dark:border-neutral-850 text-neutral-500 dark:text-neutral-400 hover:text-red-500 transition-colors rounded-sm"
                  title="Xoá hội thoại"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Chat messages viewport */}
              <div 
                ref={listRef}
                className="flex-1 p-6 space-y-4 overflow-y-auto bg-white dark:bg-neutral-950 text-xs sm:text-sm font-light select-text"
              >
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.sender === 'user' ? 'items-end' : 'items-start'
                    }`}
                  >
                    {/* Timestamp header */}
                    <div className="flex items-center gap-1.5 mb-1 text-[9px] font-mono text-neutral-400 dark:text-neutral-550 uppercase">
                      <span>{msg.sender === 'user' ? 'KỸ SƯ / ĐỐI TÁC' : 'TRỢ LÝ CỦA ANH MÙI'}</span>
                      <span>•</span>
                      <span>
                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>

                    <div
                      className={`max-w-[85%] px-4 py-3 border whitespace-pre-wrap leading-relaxed rounded-md ${
                        msg.sender === 'user'
                          ? 'bg-neutral-900 border-neutral-800 text-white dark:bg-neutral-900 dark:border-neutral-800'
                          : 'bg-neutral-50 dark:bg-[#111111] text-neutral-700 dark:text-neutral-200 border-neutral-200 dark:border-neutral-850'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}

                {/* Simulated AI typing screen */}
                {isLoading && (
                  <div className="flex flex-col items-start bg-neutral-50/50 dark:bg-neutral-900/30 p-2 border border-neutral-200/40 dark:border-neutral-900/40">
                    <div className="flex items-center gap-2 mb-1 text-[9px] font-mono text-neutral-400 dark:text-neutral-500">
                      <span>TRỢ LÝ ĐANG GÕ THÔNG TIN</span>
                      <span className="w-1 h-1 rounded-full bg-red-500 animate-ping"></span>
                    </div>
                    <p className="text-xs font-mono text-neutral-500">
                      Đang phân giải dữ liệu qua Gemini API...
                    </p>
                  </div>
                )}

                {/* Missing key errors */}
                {apiError && (
                  <div className="bg-red-500/10 border border-red-550/20 text-red-500 p-4 font-mono text-xs space-y-2 rounded-sm select-text">
                    <p className="font-bold">⚠️ LỖI KẾT NỐI API:</p>
                    <p className="font-light">{apiError}</p>
                    <p className="text-[10px] text-neutral-400 border-t border-red-200/20 pt-2 leading-relaxed">
                      Lưu ý: Hãy nhấp vào mục <strong>Settings &gt; Secrets</strong> ở góc trên bên phải UI để điền khoá bảo mật <strong>GEMINI_API_KEY</strong> thích hợp.
                    </p>
                  </div>
                )}
              </div>

              {/* Message formulation area */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage(inputVal);
                }}
                className="p-4 border-t border-neutral-255 dark:border-neutral-800 bg-neutral-100 dark:bg-[#121212] flex gap-3"
              >
                <input
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  placeholder="Nhập câu hỏi của bạn tại đây..."
                  disabled={isLoading}
                  className="flex-1 bg-white dark:bg-neutral-950 border border-neutral-250 dark:border-neutral-850 focus:border-red-500 focus:outline-none px-4 py-3 text-xs sm:text-sm text-neutral-800 dark:text-neutral-200 placeholder-neutral-450 transition-colors rounded-sm"
                />
                
                <button
                  type="submit"
                  disabled={!inputVal.trim() || isLoading}
                  className="px-5 bg-neutral-900 text-white dark:bg-white dark:text-black hover:bg-red-500 dark:hover:bg-red-500 hover:text-white dark:hover:text-white font-bold text-xs tracking-widest uppercase transition-all flex items-center justify-center gap-2 disabled:opacity-40 cursor-pointer rounded-sm"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Gửi đi</span>
                </button>
              </form>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
