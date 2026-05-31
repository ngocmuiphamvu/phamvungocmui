/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, Skill, Experience } from './types';

export const PROFILE = {
  name: "phamvungocmui",
  fullName: "Phạm Vũ Ngọc Mùi",
  title: "Software Engineer",
  tagline: "Học nhanh, tối ưu MVP tức thì, tư duy hệ thống và chiến lược từ Cờ vua & Tài chính.",
  email: "pvnmui@gmail.com",
  location: "Việt Nam",
  bio: "Mình là Phạm Vũ Ngọc Mùi, một Software Engineer định hướng xây dựng sản phẩm thực tế. Mình thích biến những ý tưởng còn thô thành MVP, website, dashboard, app quản lý hoặc công cụ AI có thể dùng được thật. Với mình, công nghệ không chỉ để trông hiện đại. Công nghệ phải giúp tiết kiệm thời gian, giảm độ phức tạp và giải quyết vấn đề thật. Từ công nghệ, tài chính đến cờ vua, mình luôn bị thu hút bởi những hệ thống cần tư duy logic, chiến lược và khả năng ra quyết định dài hạn.",
  github: "https://github.com/ngocmuiphamvu",
  facebook: "https://facebook.com/pvnmui",
  cvUrl: "#",
};

export const SKILLS: Skill[] = [
  // core
  { name: "React / Vite / Next.js", level: 92, category: 'frontend', iconName: "Code" },
  { name: "Tailwind CSS / UI Design", level: 90, category: 'frontend', iconName: "Layers" },
  { name: "TypeScript / JavaScript", level: 93, category: 'frontend', iconName: "FileJson" },
  { name: "Node.js / Express / APIs", level: 88, category: 'backend', iconName: "Server" },
  { name: "SQL & NoSQL Databases", level: 85, category: 'backend', iconName: "Database" },
  { name: "AI Automation & Chatbots", level: 90, category: 'ai', iconName: "Brain" },
  { name: "Gemini / OpenAI API", level: 92, category: 'ai', iconName: "Sparkles" },
  { name: "Product Strategy & MVP", level: 95, category: 'frontend', iconName: "Compass" }
];

// Highlight milestones of Phạm Vũ Ngọc Mùi
export interface Milestone {
  id: string;
  title: string;
  year: string;
  description: string;
  badge?: string;
}

export const MILESTONES: Milestone[] = [
  {
    id: "m1",
    title: "Thủ khoa đầu vào ngành Công nghệ thông tin",
    year: "Học thuật",
    description: "Nền tảng học thuật vững chắc trong lĩnh vực công nghệ thông tin và khả năng thiết kế tư duy hệ thống.",
    badge: "Thành tích"
  },
  {
    id: "m2",
    title: "Đường lên đỉnh Olympia năm thứ 20",
    year: "Olympia 20",
    description: "Nhất Tuần, Nhất Tháng, Nhì Quý 2 — hành trình rèn luyện tinh thần bền bỉ dưới áp lực lớn, tư duy phản xạ cực nhanh và kỹ năng logic vượt trội.",
    badge: "Trí óc"
  },
  {
    id: "m3",
    title: "GitHub Portfolio & Open Source",
    year: "Công nghệ",
    description: "Không ngừng tối ưu các MVP, xây dựng các công cụ, ứng dụng thực tế phân tán, tự động hóa để chứng minh năng lực thật thụ.",
    badge: "Mã nguồn"
  }
];

// Keep standard EXPERIENCES to avoid breaking imports, mapped to Milestones/Achievements
export const EXPERIENCES: Experience[] = [
  {
    id: "exp1",
    role: "Thủ khoa đầu vào CNTT",
    company: "Trường Đại học",
    duration: "Học thuật",
    description: "Thiết lập nền móng kiến thức chuyên sâu vững vàng về cấu trúc dữ liệu, giải thuật, và kiến trúc ứng dụng máy tính.",
    bulletPoints: [
      "Đạt điểm số tuyệt đối ở các môn tư duy đại số, cấu trúc rời rạc và giải điểm lập trình hệ thống.",
      "Xây dựng phương pháp học nhanh các ngôn ngữ lập trình mới dựa trên đối chiếu gốc rễ hệ thống.",
      "Định hình phong cách lập trình khúc chiết, sạch sẽ, ưu tiên tính mượt mà và tối ưu tài nguyên sử dụng."
    ]
  },
  {
    id: "exp2",
    role: "Đường lên đỉnh Olympia năm thứ 20",
    company: "Đài Truyền hình Việt Nam (VTV)",
    duration: "Nhì Quý 2",
    description: "Hành trình trui rèn bản lĩnh thi đấu, phản xạ thông tin nhanh chóng dưới áp lực của hàng triệu khán giả truyền hình.",
    bulletPoints: [
      "Nhất Tuần, Nhất Tháng với điểm số thuyết phục và màn lội ngược dòng ấn tượng.",
      "Giành ngôi vị Nhì Quý 2 Olympia 20, tích lũy khả năng lập chiến thuật phân bổ thời gian tối ưu.",
      "Mở rộng vốn hiểu biết đa lĩnh vực từ lịch sử xã hội, tài chính, địa lý đến khoa học máy tính thế giới."
    ]
  },
  {
    id: "exp3",
    role: "Product & Engineering Builder",
    company: "GitHub / Cá nhân",
    duration: "Liên tục",
    description: "Hiện thực hoá hàng loạt MVP bằng code thực tế để chuyển đổi nhu cầu người dùng thành ứng dụng hỗ trợ đắc lực.",
    bulletPoints: [
      "Đóng gói nhanh chóng các thư viện hỗ trợ tích hợp Generative AI, chatbots tự động.",
      "Tập trung sâu sắc vào tối ưu giao diện UI/UX trực quan cho người sử dụng thực tế.",
      "Xây dựng thói quen kết nối các mô hình kinh doanh nhỏ gọn và kiểm chứng thị trường tức thời."
    ]
  }
];

export interface Service {
  id: string;
  title: string;
  description: string;
}

export const SERVICES: Service[] = [
  {
    id: "01",
    title: "Landing Page & Website",
    description: "Thiết kế và triển khai Website cá nhân, doanh nghiệp, giới thiệu sản phẩm tối giản, thanh lịch với thông điệp sắc sảo và tỷ lệ chuyển đổi cao."
  },
  {
    id: "02",
    title: "Web/App Development",
    description: "Xây dựng ứng dụng Web độc lập, app mobile quản lý tinh gọn, lập trình logic linh hoạt, tương tác mượt mà và tối ưu dung lượng tải."
  },
  {
    id: "03",
    title: "Internal System & Dashboard",
    description: "Công cụ quản trị hệ thống nội bộ, quản trị cơ sở dữ liệu, các bảng Dashboard trực quan hoá KPI giúp lãnh đạo ra quyết định chính xác."
  },
  {
    id: "04",
    title: "AI Automation Setup",
    description: "Tự động hóa quy trình vận hành nhàm chán bằng tác vụ thông minh của AI, kết nối các luồng dữ liệu trung gian thông suốt không tốn sức người."
  },
  {
    id: "05",
    title: "AI Chatbot Solution",
    description: "Xây dựng các con Bot dựa trên dữ liệu doanh nghiệp để tự động chăm sóc khách hàng, tư vấn bán hàng hoặc tra cứu tài liệu nội bộ 24/7."
  },
  {
    id: "06",
    title: "Product & System Design",
    description: "Tư vấn cấu trúc hệ thống, kiến trúc cơ sở dữ liệu và dựng bản mẫu thử nghiệm (MVP) nhanh gọn để định hướng đi chính xác trước khi ra khơi."
  },
  {
    id: "07",
    title: "AI Marketing Content Engine",
    description: "Khai thác tối đa năng lực các đại mô hình Generative AI để sản xuất nội dung, lên kế hoạch truyền thông định kỳ và tối ưu hoá luồng công việc sáng tạo."
  }
];

export const PROJECTS: Project[] = [
  {
    id: "pam",
    title: "Pam Loyalty Card",
    description: "Nền tảng chăm sóc khách hàng thân thiết cho các chủ cửa hàng bán lẻ, giúp tự động tích điểm, gửi ưu đãi và phát hành thẻ thành viên kỹ thuật số mượt mà.",
    longDescription: "Nhằm giải quyết khó khăn trong việc giữ chân khách hàng cũ của các cửa hàng bán lẻ nhỏ và vừa, Pam đem lại giải pháp Loyalty Card số hoá siêu nhẹ. Chủ shop có thể tạo chương trình tích điểm, đăng ký tài khoản cho khách bằng SĐT trong 10 giây, và khách hàng có thể kiểm tra hạng thẻ cũng như coupon của mình trực tiếp trên giao diện di động.",
    tags: ["CRM", "Loyalty", "Shop Integration", "MVP Builder"],
    category: "fullstack",
    github: "https://github.com/ngocmuiphamvu",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=600&h=400",
    stats: { stars: 85, forks: 19, views: "2.8k" }
  },
  {
    id: "orio",
    title: "Orio Chess Hub",
    description: "Hệ sinh thái thông minh quản lý lớp học và kết nối cộng đồng cờ vua cho học sinh, phụ huynh, trung tâm đào tạo và giảng viên chuyên nghiệp.",
    longDescription: "Xuất phát từ tư duy chiến lược trong cờ vua, Orio Chess Hub được thiết kế để số hóa toàn diện quy trình dạy và học cờ: quản lý điểm danh, theo dõi lịch sử thi đấu của học viên, bài tập giải đố kỳ đồ, giảng án tương tác trực tuyến và hệ thống giải đấu nội bộ cho trung tâm.",
    tags: ["Chess EdTech", "Management Systems", "React Native", "CSS Grid Chess"],
    category: "frontend",
    github: "https://github.com/ngocmuiphamvu",
    image: "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&q=80&w=600&h=400",
    stats: { stars: 112, forks: 24, views: "4.1k" }
  },
  {
    id: "wesolve",
    title: "Wesolve Agency Brand",
    description: "Thương hiệu giải pháp tích hợp công nghệ đỉnh cao, chuyên may đo Web/App hiệu năng lớn và tự động hóa quy trình vận hành qua các mô hình AI.",
    longDescription: "Wesolve là đại diện cho tinh thần giải quyết tận gốc rễ những bế tắc của doanh nghiệp. Tập trung xây dựng các công cụ, sản phẩm đơn giản nhưng đem lại thay đổi rõ rệt: website trơn tru, hệ thống thanh toán tự động và các quy trình nạp - trích xuất dữ liệu thông minh không cần nhân lực.",
    tags: ["Technology Brand", "AI Automation", "High Performance Backend"],
    category: "backend",
    github: "https://github.com/ngocmuiphamvu",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600&h=400",
    stats: { stars: 95, forks: 12, views: "3.5k" }
  },
  {
    id: "synthetix",
    title: "Synthetix Prompt Network",
    description: "Mạng xã hội lưu trữ, quản trị trực quan và chia sẻ hệ thống câu lệnh (prompt engineering) chuẩn mực, giúp đồng đội cộng tác Generative AI tối ưu.",
    longDescription: "Trong thời đại Generative AI, một dòng lệnh chất lượng quyết định tất cả. Synthetix cho phép người dùng biên soạn, phân loại theo mục đích (Lập trình, Marketing, Viết lách), đánh giá hiệu suất của prompts, đồng thời phiên bản hóa prompts để chia sẻ và lưu trữ an toàn trong nội bộ doanh nghiệp.",
    tags: ["Prompt Network", "AI Social Hub", "NextJS App Router"],
    category: "ai",
    github: "https://github.com/ngocmuiphamvu",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600&h=400",
    stats: { stars: 147, forks: 38, views: "5.2k" }
  },
  {
    id: "noble",
    title: "Noble AI Fin-board",
    description: "Nền tảng trợ lý đầu tư tài chính cá nhân thông minh kết hợp bảng Dashboard phân tích sâu biến động tài sản và lập kế hoạch chiến lược đầu tư.",
    longDescription: "Hướng tới tự do tài chính và củng cố tư duy quản trị rủi ro cao cấp, Noble AI giúp theo dõi cơ cấu danh mục cổ phiếu, tiền mã hóa và bất động sản, kết hợp mô hình AI tóm tắt tin tức vĩ mô hàng ngày để đưa ra gợi ý phân bổ tài sản an toàn, bám sát nhịp đập thị trường.",
    tags: ["Finance AI", "Dynamic Dashboard", "SVG Analytics Chart"],
    category: "ai",
    github: "https://github.com/ngocmuiphamvu",
    image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&q=80&w=600&h=400",
    stats: { stars: 120, forks: 21, views: "3.9k" }
  }
];

export interface BlogItem {
  id: string;
  title: string;
  tag: string;
  date: string;
  excerpt: string;
}

export const BLOG_ITEMS: BlogItem[] = [
  {
    id: "blog1",
    title: "Tư duy sản phẩm khi bắt đầu một MVP",
    tag: "Product Builder",
    date: "Tháng 5, 2026",
    excerpt: "Cách biến một ý tưởng thô sơ thành một phiên bản đầu tiên đơn giản, tinh gọn nhất có thể để tung ra thị trường kiểm chứng nhanh phản ứng thực tế."
  },
  {
    id: "blog2",
    title: "AI Automation có thể giúp gì cho cá nhân và doanh nghiệp nhỏ?",
    tag: "AI Automation",
    date: "Tháng 5, 2026",
    excerpt: "Nhìn nhận thực tế về các quy trình thủ công tốn thời gian hoàn toàn có thể tự động hóa bằng AI, tối ưu hóa năng suất lao động lên gấp nhiều lần."
  },
  {
    id: "blog3",
    title: "Cờ vua, tài chính và lập trình có điểm gì giống nhau?",
    tag: "Thinking Pattern",
    date: "Tháng 5, 2026",
    excerpt: "Một góc nhìn tương đồng thú vị giữa ba lĩnh vực tưởng chừng độc lập, nhưng thực chất đều rèn luyện sâu sắc tư duy hệ thống, khả năng lập kế hoạch chiến lược và quản trị rủi ro chặt chẽ."
  }
];

export const FAQ_CHATBOT_PROMPTS = [
  { text: "Phạm Vũ Ngọc Mùi là ai vậy?", category: "profile" },
  { text: "Thành tích Đường lên đỉnh Olympia của bạn thế nào?", category: "achievements" },
  { text: "Kể cho mình nghe về dự án cờ vua Orio Chess Hub nhé", category: "projects" },
  { text: "Làm thế nào để book bạn xây dựng website hoặc AI MVP?", category: "business" }
];
