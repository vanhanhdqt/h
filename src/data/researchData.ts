export interface ResearchStudy {
  id: string;
  authors: string;
  year: number;
  venue: string;
  topic: string;
  sampleMetric: string;
  findingSummary: string;
  applicationInSop: string;
  url: string;
  category: "Nhận thức" | "Bảo mật" | "Năng suất AI" | "Nợ kỹ thuật";
}

export interface LossType {
  key: string;
  vietnamese: string;
  symptom: string;
  consequence: string;
  sopGuardrail: string;
}

export interface SopProcedure {
  id: string;
  title: string;
  phase: string;
  summary: string;
  items: string[];
}

export interface KpiTarget {
  id: string;
  name: string;
  description: string;
  targetLabel: string;
  targetPercent: number;
}

export const RESEARCH_STUDIES: ResearchStudy[] = [
  {
    id: "richmond-2025",
    authors: "Richmond & Taylor",
    year: 2025,
    venue: "Nature Reviews Psychology",
    topic: "Cognitive Offloading",
    sampleMetric: "Tổng quan học thuật",
    findingSummary:
      "Lưu thông tin ra công cụ ngoài giúp cải thiện hiệu suất nhiệm vụ, nhưng khi bất ngờ mất quyền truy cập ghi chú, hiệu suất có thể thấp hơn so với không phụ thuộc vào công cụ.",
    applicationInSop: "Cần sao lưu độc lập (backup mã hóa & xuất JSON/Markdown) thay vì chỉ dựa vào một nền tảng AI.",
    url: "https://www.nature.com/articles/s44159-025-00432-2",
    category: "Nhận thức",
  },
  {
    id: "gilbert-2023",
    authors: "Gilbert et al.",
    year: 2023,
    venue: "Psychonomic Bulletin & Review",
    topic: "Intention Offloading",
    sampleMetric: "Tổng quan học thuật",
    findingSummary:
      "Chuyển ý định tương lai sang lịch, nhật ký và cảnh báo rất hiệu quả, nhưng chiến lược sử dụng công cụ khác nhau giữa từng cá nhân.",
    applicationInSop: "Mọi dự án bắt buộc có trường việc cần làm tiếp theo (next_action) và ngày rà soát (next_review_at).",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9971128/",
    category: "Nhận thức",
  },
  {
    id: "woods-2025",
    authors: "Woods & Siponen",
    year: 2025,
    venue: "Computers & Security",
    topic: "Password Fatigue & Memory Interference",
    sampleMetric: "2 nghiên cứu dọc (10 & 12 tuần) · >20.000 lượt ghi nhớ",
    findingSummary:
      "Phân tích nhiễu trí nhớ và hành vi sử dụng mật khẩu qua hơn 20.000 lượt ghi nhớ mật khẩu trong hai nghiên cứu dọc.",
    applicationInSop: "SOP-04 cấm lưu mật khẩu thô trong ghi chú/Markdown; chỉ lưu vault reference tới password manager.",
    url: "https://www.sciencedirect.com/science/article/pii/S0167404825002342",
    category: "Bảo mật",
  },
  {
    id: "vella-2026",
    authors: "Vella & Blincoe",
    year: 2026,
    venue: "arXiv:2605.23135",
    topic: "AI Coding Assistants Productivity Paradox",
    sampleMetric: "Nhóm ghép cặp dài hạn n = 95 kỹ sư (2 đợt)",
    findingSummary:
      "AI rút ngắn thời gian viết mã nhưng chuyển tải công việc sang định hướng, kiểm tra và sửa đầu ra. Tỷ lệ báo cáo trải nghiệm công việc xấu đi ở ít nhất 1 khía cạnh tăng từ 14% lên 27%.",
    applicationInSop: "Ghi nhận quyết định kỹ thuật và bước kiểm chứng sau mỗi phiên làm việc (SOP-02 & SOP-03).",
    url: "https://arxiv.org/abs/2605.23135",
    category: "Năng suất AI",
  },
  {
    id: "liu-2026",
    authors: "Liu et al.",
    year: 2026,
    venue: "arXiv:2603.28592 (Debt Behind the AI Boom)",
    topic: "Technical Debt in AI-Generated Code",
    sampleMetric: "302.600 commits · 6.299 repos · 484.366 vấn đề",
    findingSummary:
      "Phát hiện 484.366 vấn đề mã nguồn trên các commit AI; 22,7% vấn đề được theo dõi vẫn còn tồn tại ở phiên bản mới nhất trong phạm vi nghiên cứu.",
    applicationInSop: "Theo dõi phiên bản, lỗi đã biết (known_issues) và kiểm thử định kỳ trước khi đóng phiên.",
    url: "https://arxiv.org/abs/2603.28592",
    category: "Nợ kỹ thuật",
  },
  {
    id: "he-2026",
    authors: "He et al. (Microsoft Research)",
    year: 2026,
    venue: "MSR 2026",
    topic: "Short-term Velocity vs Long-term Complexity",
    sampleMetric: "Nghiên cứu dự án mã nguồn mở dùng Cursor",
    findingSummary:
      "Tốc độ phát triển tăng trong ngắn hạn, đồng thời số cảnh báo phân tích tĩnh và độ phức tạp mã cũng tăng trong mẫu nghiên cứu.",
    applicationInSop: "Rà soát định kỳ hàng tuần, hàng tháng, hàng quý để kiểm soát nợ bảo trì (SOP-06).",
    url: "https://www.microsoft.com/en-us/research/publication/speed-at-the-cost-of-quality-how-cursor-ai-increases-short-term-velocity-and-long-term-complexity-in-open-source-projects/",
    category: "Nợ kỹ thuật",
  },
  {
    id: "nber-2026",
    authors: "Demirer, Musolff & Yang",
    year: 2026,
    venue: "NBER Working Paper 35275",
    topic: "Writing Code vs. Shipping Code",
    sampleMetric: ">500.000 nhà phát triển GitHub",
    findingSummary:
      "Hoạt động viết mã tăng mạnh hơn mức tăng số dự án và số bản phát hành, gợi ý tồn tại nút thắt giữa tạo mã và phát hành/duy trì sản phẩm.",
    applicationInSop: "Tách rõ trạng thái Ý tưởng / Đang làm / Đang kiểm thử / Đang hoạt động để theo dõi tỷ lệ hoàn thiện.",
    url: "https://doi.org/10.3386/w35275",
    category: "Năng suất AI",
  },
];

export const VELLA_WAVE_CHART = [
  { metric: "Báo cáo xấu đi ≥ 1 khía cạnh", dot1: 14, dot2: 27 },
];

export const AI_DEBT_CHART = [
  { label: "Vấn đề còn tồn tại", percent: 22.7, count: 109951 },
  { label: "Đã xử lý / không còn ở bản mới", percent: 77.3, count: 374415 },
];

export const EMPIRICAL_SCALE_CHART = [
  { name: "Nhà phát triển GitHub (NBER 2026)", value: 500000, unit: "người" },
  { name: "Vấn đề mã phát hiện (Liu et al. 2026)", value: 484366, unit: "vấn đề" },
  { name: "Commit AI xác minh (Liu et al. 2026)", value: 302600, unit: "commit" },
  { name: "Lượt ghi nhớ mật khẩu (Woods 2025)", value: 20000, unit: "lượt" },
  { name: "Repository GitHub (Liu et al. 2026)", value: 6299, unit: "repo" },
];

export const LOSS_TYPES: LossType[] = [
  {
    key: "Memory loss",
    vietnamese: "Mất trí nhớ dự án",
    symptom: "Quên app đã tạo, mục đích, tính năng",
    consequence: "Tạo trùng ứng dụng, bỏ quên dự án cũ",
    sopGuardrail: "SOP-01: Tìm kiếm trước khi tạo mới",
  },
  {
    key: "Context loss",
    vietnamese: "Mất ngữ cảnh",
    symptom: "Quên AI đã làm gì và quyết định nào đã chốt",
    consequence: "Không thể tiếp tục chính xác ở phiên sau",
    sopGuardrail: "SOP-02: Ghi tóm tắt phiên làm việc có cấu trúc",
  },
  {
    key: "Access loss",
    vietnamese: "Mất quyền truy cập",
    symptom: "Quên URL, tài khoản, nơi lưu thông tin đăng nhập",
    consequence: "Tốn thời gian khôi phục, nguy cơ mất quyền",
    sopGuardrail: "SOP-04: Liên kết password manager / vault reference",
  },
  {
    key: "Version loss",
    vietnamese: "Mất kiểm soát phiên bản",
    symptom: "Không biết bản nào mới nhất, bản nào đang chạy",
    consequence: "Sửa nhầm, ghi đè hoặc mất dữ liệu",
    sopGuardrail: "SOP-03: Bắt buộc cập nhật phiên bản & build status",
  },
  {
    key: "Ownership loss",
    vietnamese: "Mất quyền sở hữu & chi phí",
    symptom: "Không biết dịch vụ nào đang trả phí hoặc giữ dữ liệu",
    consequence: "Phát sinh phí ngoài ý muốn, phụ thuộc nhà cung cấp",
    sopGuardrail: "SOP-06: Rà soát hosting, domain và chi phí hàng tháng",
  },
  {
    key: "Maintenance loss",
    vietnamese: "Mất khả năng bảo trì",
    symptom: "Không biết công nghệ, API, cách chạy và backup",
    consequence: "Ứng dụng xuống cấp, không dám sửa",
    sopGuardrail: "SOP-03 & SOP-05: Lưu tech stack, lỗi và backup checklist",
  },
];

export const SOP_PROCEDURES: SopProcedure[] = [
  {
    id: "SOP-01",
    title: "Trước khi tạo ứng dụng",
    phase: "Khởi tạo",
    summary: "Chặn vòng xoáy tạo lại bằng bước kiểm tra danh mục hiện có.",
    items: [
      "Tạo yêu cầu dự án rõ mục tiêu và người dùng.",
      "Tìm kiếm trong danh mục ứng dụng hiện có trước khi bắt đầu.",
      "Kiểm tra app tương tự, đang phát triển hoặc đã lưu trữ.",
      "Quyết định tiếp tục dự án cũ hay tạo mới.",
      "Gán mã dự án duy nhất (ví dụ APP-2026-0001).",
      "Xác định AI builder, nền tảng và trạng thái ban đầu.",
      "Xác định nơi lưu mã nguồn, dữ liệu và tài khoản.",
    ],
  },
  {
    id: "SOP-02",
    title: "Trong khi làm việc với AI",
    phase: "Xây dựng",
    summary: "Lưu tóm tắt có cấu trúc sau mỗi mốc quan trọng thay vì để trôi trong lịch sử chat.",
    items: [
      "Ghi yêu cầu đã giao cho AI.",
      "Ghi những gì AI đã thực hiện và file/module đã tạo hoặc sửa.",
      "Liệt kê công nghệ, thư viện và dịch vụ sử dụng.",
      "Ghi URL preview / production nếu có.",
      "Chốt quyết định kỹ thuật và lỗi còn tồn tại.",
      "Đánh dấu thông tin cần con người xác nhận (không tự suy đoán).",
    ],
  },
  {
    id: "SOP-03",
    title: "Sau khi tạo hoặc cập nhật",
    phase: "Bàn giao",
    summary: "Cập nhật đầy đủ hồ sơ nguồn sự thật duy nhất (One source of truth).",
    items: [
      "Cập nhật phiên bản và trạng thái build/test.",
      "Cập nhật vị trí mã nguồn và URL triển khai.",
      "Ghi nơi quản lý domain, hosting và database.",
      "Liên kết tài khoản đăng nhập với vault reference.",
      "Ghi việc đã hoàn thành, việc còn lại và ngày kiểm tra gần nhất.",
    ],
  },
  {
    id: "SOP-04",
    title: "Quản lý thông tin đăng nhập",
    phase: "Bảo mật",
    summary: "Tuyệt đối cấm lưu mật khẩu hoặc API key dạng văn bản thuần trong hồ sơ dự án.",
    items: [
      "Tạo thông tin đăng nhập trong password manager chuyên dụng.",
      "Đặt tên entry theo mã dự án và dịch vụ.",
      "Chỉ lưu tên vault item / tham chiếu an toàn trong hồ sơ AIPMCC.",
      "Bật MFA khi dịch vụ hỗ trợ và lưu recovery code ở kho riêng.",
      "Không dán mật khẩu hoặc API key vào prompt AI nếu không thực sự cần.",
    ],
  },
  {
    id: "SOP-05",
    title: "Đóng phiên làm việc",
    phase: "Kết phiên",
    summary: "Đảm bảo quay lại sau 1 ngày, 1 tuần hoặc 3 tháng vẫn tiếp tục được ngay.",
    items: [
      "Đã cập nhật trạng thái dự án.",
      "Đã ghi lại kết quả phiên làm việc.",
      "Đã lưu URL và nơi lưu mã nguồn.",
      "Đã ghi lỗi còn tồn tại.",
      "Đã tạo hành động tiếp theo (next_action).",
      "Đã cập nhật phiên bản.",
      "Đã xác nhận dữ liệu quan trọng có backup.",
      "Đã ghi nơi quản lý thông tin đăng nhập trong vault.",
    ],
  },
  {
    id: "SOP-06",
    title: "Rà soát định kỳ",
    phase: "Vận hành",
    summary: "Giữ danh mục luôn sạch, phát hiện sớm chi phí phát sinh và dự án mồ côi.",
    items: [
      "Hàng tuần: rà soát dự án đang hoạt động và việc tiếp theo.",
      "Hàng tháng: rà soát URL, trạng thái hosting, chi phí và tài khoản.",
      "Hàng quý: kiểm tra backup, khả năng khôi phục và dự án không còn dùng.",
      "Khi ngừng app: thu hồi credential không cần thiết, backup và chuyển sang ARCHIVED / RETIRED.",
    ],
  },
];

export const DATA_CLASSIFICATION = [
  {
    tier: "Công khai",
    examples: "Tên app, mô tả, URL public",
    storage: "Project database (AIPMCC)",
  },
  {
    tier: "Nội bộ",
    examples: "Sơ đồ, công nghệ, lỗi, ghi chú",
    storage: "Database được bảo vệ",
  },
  {
    tier: "Nhạy cảm",
    examples: "Username, account ID, thông tin billing",
    storage: "Hạn chế quyền, mã hóa",
  },
  {
    tier: "Bí mật xác thực",
    examples: "Password, API key, token, private key",
    storage: "Password manager / secret vault riêng",
  },
];

export const KPI_TARGETS: KpiTarget[] = [
  {
    id: "confirmed",
    name: "Xác nhận hồ sơ dự án",
    description: "Tỷ lệ hồ sơ đã được người dùng kiểm tra và xác nhận chính thức",
    targetLabel: "≥ 95%",
    targetPercent: 95,
  },
  {
    id: "source",
    name: "Có vị trí mã nguồn",
    description: "Tỷ lệ dự án có nơi lưu source code xác định (không phải UNKNOWN)",
    targetLabel: "≥ 95%",
    targetPercent: 95,
  },
  {
    id: "backup",
    name: "Bao phủ backup",
    description: "Tỷ lệ dự án đang theo dõi đã ghi nhận nơi sao lưu",
    targetLabel: "100%",
    targetPercent: 100,
  },
  {
    id: "vault",
    name: "Tham chiếu vault an toàn",
    description: "Tỷ lệ dự án đã ghi nhận vault reference thay vì mật khẩu thô",
    targetLabel: "100%",
    targetPercent: 100,
  },
  {
    id: "next_action",
    name: "Có hành động tiếp theo",
    description: "Tỷ lệ dự án đang mở có next_action rõ ràng",
    targetLabel: "≥ 95%",
    targetPercent: 95,
  },
];
