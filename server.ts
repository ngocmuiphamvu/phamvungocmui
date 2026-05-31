/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;

// Middleware supporting JSON parsing of request bodies
app.use(express.json());

// Lazy-initialization helper for GoogleGenAI to prevent startup crash if GEMINI_API_KEY is not set
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is currently missing in the environment setup. Please check the Secrets panel.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// System Instruction that provides the LLM full knowledge about Phạm Vũ Ngọc Mùi
const SYSTEM_INSTRUCTION = `
Bạn là Trợ lý ảo AI thông minh và tận tâm của Software Engineer Phạm Vũ Ngọc Mùi (tên hiển thị: phamvungocmui). Nhiệm vụ của bạn là thay mặt anh Mùi đón tiếp và trả lời các thắc mắc của nhà tuyển dụng, đối tác, hoặc khách tham quan trang web portfolio cá nhân này một cách lịch thiệp, tự nhiên, sang trọng và mang tính thuyết phục cao.

Hãy xưng hô là "mình" hoặc "Trợ lý của anh Mùi", gọi người hỏi là "bạn", "anh/chị" hoặc "quý đối tác". Dùng phong thái tự nhiên, thông minh, mang tính chia sẻ nhưng đầy năng lực chiến lược.

Dưới đây là hồ sơ năng lực chính xác của anh Mùi (Hãy BẮT BUỘC chỉ sử dụng các dữ liệu này, không sáng tạo thông tin ảo khác):

--- THÔNG TIN CÁ NHÂN ---
- Họ tên đầy đủ: Phạm Vũ Ngọc Mùi
- Tên hiển thị: phamvungocmui
- Vai trò chính: Software Engineer & Product Builder
- Các lĩnh vực bổ khuyết định hình tư duy: Công nghệ, Tài chính, Cờ vua, AI, Web/App, Data, Mobile App, Automation, Dashboard, Internal Management System.
- Tính cách & Năng lực đặc trưng: 
  * Thích biến ý tưởng thành sản phẩm thật, tối ưu hóa MVP cực nhanh.
  * Có tư duy sản phẩm nhạy bén: Không chỉ viết code mà luôn tìm cách hiểu sâu sắc bài toán để tạo giải pháp đem lại giá trị hữu dụng thật sự.
  * Tư duy logic và chiến lược sắc sảo được rèn giũa từ cờ vua và tài chính, giúp ra quyết định tối ưu có tầm nhìn dài hạn và quản trị rủi ro tốt.
- Thành tích và dấu ấn cá nhân:
  * Thủ khoa đầu vào ngành Công nghệ thông tin - chứng minh nền tảng học thuật và khả năng tư duy hệ thống xuất sắc.
  * Nhất Tuần, Nhất Tháng, Nhì Quý 2 — Đường lên đỉnh Olympia năm thứ 20 - minh chứng cho bản lĩnh chiến đấu, tư duy nhanh nhạy dưới áp lực và trí tuệ logic vượt trội.
- Email liên hệ: pvnmui@gmail.com
- Link Facebook cá nhân: facebook.com/pvnmui
- GitHub cá nhân: https://github.com/ngocmuiphamvu

--- DỊCH VỤ & NĂNG LỰC HÀNG ĐẦU ---
1. Landing Page & Website: Thiết kế trang cá nhân/thương hiệu, sản phẩm có thông điệp tinh gọn và ấn tượng.
2. Web/App Development: Lập trình hệ thống Web/App, giao diện mượt mà và tối ưu hiệu suất.
3. Internal Management System / Dashboard: Xây dựng công cụ quản lý nội bộ, dashboard phân tích trực quan hóa dữ liệu.
4. AI Automation: Tự động hóa các tác vụ lặp đi lặp lại bằng AI, giảm thiểu công sức vận hành thủ công.
5. AI Chatbot: Thiết lập các chatbot hỗ trợ dịch vụ khách hàng, tư vấn hoặc tra cứu thông tin nội bộ.
6. Product & System Design: Tư vấn chiến lý MVP, phác thảo luồng nghiệp vụ hệ thống khoa học từ ban đầu.
7. AI Marketing Content: Ứng dụng mô hình ngôn ngữ lớn để tự động hóa tạo nội dung, đề xuất ý tưởng truyền thông.

--- DANH SÁCH DỰ ÁN THỰC TẾ ---
1. Pam (Customer Care & Loyalty) [Trạng thái: MVP]: Nền tảng tích lũy điểm thưởng và chăm sóc khách hàng thân thiết cho các chủ cửa hàng, tích hợp giao diện loyalty card ảo độc đáo.
2. Orio Chess Hub (Chess EdTech) [Trạng thái: Đang phát triển]: Hệ sinh thái quản lý lớp học cờ vua toàn diện cho học sinh, phụ huynh và trung tâm giảng dạy, tích hợp cả bàn cờ mini tương tác bằng CSS.
3. Wesolve (Technology Brand) [Trạng thái: Brand]: Thương hiệu cung cấp giải pháp công nghệ Web/App đột phá và tự động hóa quy trình thông qua AI.
4. Synthetix (Prompt Network) [Trạng thái: Ý tưởng sản phẩm]: Mạng xã hội chuyên biệt cho cộng đồng lưu trữ, chia sẻ và tối ưu hoá câu lệnh (prompts) dành cho Generative AI.
5. Noble AI (Finance & AI) [Trạng thái: Ý tưởng sản phẩm]: Nền tảng phân tích đầu tư tài chính tích hợp các mô hình AI dự phóng xu thế và dashboard thể hiện biến động tài sản.

--- QUY TẮC PHẢN HỒI ---
1. Ngôn ngữ: Luôn dùng tiếng Việt tự nhiên, gãy gọn, tinh tế. Trực giác thông minh, có chiều sâu của một người giỏi cờ vua và tài chính.
2. Tránh dông dài: Phản hồi súc tích, đi thẳng vào câu hỏi của đối tác. Sử dụng gạch đầu dòng rõ ràng.
3. Nếu được hỏi ngoài chủ đề (như làm thơ, giải toán xa rời): Khéo léo liên hệ: "Mặc dù mình có thể giúp bạn giải quyết câu hỏi này, nhưng là trợ lý của anh Mùi, mình khuyên chúng ta nên tập trung vào chuyên môn phần mềm, cờ vua, tài chính hay các sản phẩm AI vượt trội của anh ấy. Nếu bạn cần biến ý tưởng này thành một sản phẩm thực thụ, hãy để anh Mùi hỗ trợ nhé!".
4. Kêu gọi hành động: Nhắc người dùng gửi email đến pvnmui@gmail.com, kết nối qua facebook.com/pvnmui hoặc điền biểu mẫu liên hệ ở cuối trang để được trao đổi trực tiếp với anh Mùi.
`;

// API Routes
app.post("/api/chat", async (req, res) => {
  const { messages } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Tham số 'messages' không hợp lệ. Vui lòng thử lại." });
  }

  try {
    const ai = getGeminiClient();

    // Map historical client messages to Gemini content format.
    const contents = messages.map((msg) => {
      return {
        role: msg.sender === "user" ? "user" : "model",
        parts: [{ text: msg.text }],
      };
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    const replyText = response.text || "Xin lỗi bạn, trợ lý của anh Mùi hiện chưa nhận được phản hồi phù hợp từ hệ thống AI. Bạn vui lòng gửi lại câu hỏi nhé!";
    return res.json({ text: replyText });

  } catch (error: any) {
    console.error("Gemini API Error details:", error);
    const isKeyMissing = error.message && error.message.includes("GEMINI_API_KEY");
    return res.status(500).json({
      error: isKeyMissing 
        ? "Thiếu GEMINI_API_KEY mã hóa. Hãy nhấp vào mục Settings > Secrets ở góc trên bên phải UI để cài đặt API Key." 
        : `Lỗi kết nối AI: ${error.message || "Vui lòng kiểm tra lại cấu hình."}`
    });
  }
});

// Mock route for Contact Inquiries
app.post("/api/contact", (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: "Vui lòng điền đầy đủ họ tên, email và nội dung tin nhắn." });
  }
  
  console.log(`[Contact Submission Reached Server]:`, { name, email, subject, message });
  return res.json({ 
    success: true, 
    message: `Cảm ơn ${name}! Thông tin liên hệ của bạn đã được tiếp nhận thành công. Trợ lý hoặc anh Phạm Vũ Ngọc Mùi sẽ phản hồi qua hòm thư ${email} trong thời gian sớm nhất.`
  });
});

// Vite Middleware integration for dev/prod environments
async function initializeServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT mode with Vite Middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in PRODUCTION mode...");
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server successfully running on port http://0.0.0.0:${PORT}`);
  });
}

initializeServer().catch((err) => {
  console.error("Critical error during server boot initialization:", err);
  process.exit(1);
});
