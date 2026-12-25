import "dotenv/config";
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const app = express();

app.use(express.json({ limit: "2mb" }));

const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { "User-Agent": "aistudio-build" } },
  });
};

const RESEARCH_CONTEXT = `
Tóm tắt dữ liệu nghiên cứu trích từ tài liệu AI APP OVERLOAD (Phiên bản 1.0, 24/12/2026):
1. Richmond & Taylor (2025), Nature Reviews Psychology: Cognitive offloading giảm tải ghi nhớ nhưng khi mất quyền truy cập ghi chú ngoài, hiệu suất có thể thấp hơn.
2. Gilbert et al. (2023), Psychonomic Bulletin & Review: Intention offloading giúp nhắc việc tương lai; chiến lược sử dụng công cụ khác nhau giữa cá nhân.
3. Woods & Siponen (2025), Computers & Security: 2 nghiên cứu dọc (10 tuần và 12 tuần), phân tích >20.000 lượt ghi nhớ mật khẩu.
4. Vella & Blincoe (2026), arXiv:2605.23135: Khảo sát kỹ sư phần mềm qua 2 đợt (nhóm ghép cặp n=95). Tỷ lệ báo cáo trải nghiệm xấu đi ở ít nhất 1 khía cạnh tăng từ 14% lên 27%.
5. Liu et al. (2026), "Debt Behind the AI Boom", arXiv:2603.28592: 302.600 commit AI trên 6.299 repository GitHub, phát hiện 484.366 vấn đề mã nguồn, 22,7% vấn đề được theo dõi vẫn tồn tại ở phiên bản mới nhất.
6. He et al. (2026), Microsoft Research, MSR 2026: Cursor AI tăng tốc độ ngắn hạn nhưng làm tăng cảnh báo phân tích tĩnh và độ phức tạp mã trong mẫu nghiên cứu.
7. Demirer, Musolff & Yang (2026), NBER Working Paper 35275: >500.000 nhà phát triển GitHub; hoạt động viết mã tăng mạnh hơn số dự án và bản phát hành.
Giới hạn: AI APP OVERLOAD là khung khái niệm đề xuất, không phải chẩn đoán y khoa; không thể cộng số liệu giữa các nghiên cứu khác bối cảnh để suy ra tỷ lệ toàn cầu.
`;

const RECALL_SYSTEM_INSTRUCTION = `Bạn là bộ máy truy vấn dữ liệu dự án cho hệ thống AI PROJECT MEMORY & CONTROL CENTER (AIPMCC).
Quy tắc bắt buộc (theo tài liệu SOP):
1. Trả lời hoàn toàn bằng tiếng Việt, ngắn gọn, có cấu trúc rõ ràng, ưu tiên số liệu thống kê và mã dự án cụ thể (ví dụ APP-001).
2. Chỉ sử dụng dữ liệu từ danh sách hồ sơ dự án (JSON) do người dùng cung cấp và ngữ cảnh nghiên cứu đính kèm.
3. Tuyệt đối KHÔNG tự suy đoán URL, mật khẩu, trạng thái, ngày tháng, hay nhà cung cấp nếu dữ liệu ghi "UNKNOWN" hoặc rỗng. Nếu không có thông tin, hãy nói rõ "Chưa có dữ liệu" hoặc "Đang ở trạng thái UNKNOWN, cần xác minh".
4. Tuyệt đối không gợi ý lưu mật khẩu/API key dạng văn bản thuần trong ghi chú hoặc hồ sơ dự án; luôn nhắc dùng password manager / vault reference (SOP-04).
5. Khi trả lời câu hỏi thống kê, hãy đếm chính xác từ danh sách hồ sơ dự án được gửi lên.`;

app.post("/api/recall", async (req, res) => {
  try {
    const question = typeof req.body?.question === "string" ? req.body.question.trim() : "";
    const projects = Array.isArray(req.body?.projects) ? req.body.projects : [];
    const summaryStats = req.body?.summaryStats ?? null;

    if (!question) {
      res.status(400).json({ error: "Vui lòng nhập câu hỏi cần truy vấn." });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: "Chưa cấu hình GEMINI_API_KEY trên máy chủ. Vui lòng kiểm tra mục Settings > Secrets.",
      });
      return;
    }

    // Strip any accidental long notes/HTML safety while keeping all SOP metadata
    const sanitizedProjects = projects.slice(0, 100).map((p: Record<string, unknown>) => ({
      project_id: p.project_id,
      project_name: p.project_name,
      purpose: p.purpose,
      description: p.description,
      category: p.category,
      ai_builder: p.ai_builder,
      status: p.status,
      confirmed: p.confirmed,
      current_version: p.current_version,
      source_location: p.source_location,
      deployment_url: p.deployment_url,
      preview_url: p.preview_url,
      hosting_provider: p.hosting_provider,
      domain_provider: p.domain_provider,
      database_provider: p.database_provider,
      auth_method: p.auth_method,
      vault_reference: p.vault_reference,
      backup_location: p.backup_location,
      known_issues: p.known_issues,
      next_action: p.next_action,
      next_review_at: p.next_review_at,
      monthly_cost_usd: p.monthly_cost_usd,
      last_updated_at: p.last_updated_at,
      tech_stack: p.tech_stack,
      sessions_count: Array.isArray(p.sessions) ? p.sessions.length : 0,
      latest_session: Array.isArray(p.sessions) && p.sessions.length > 0 ? p.sessions[0] : null,
    }));

    const prompt = [
      "Câu hỏi của người dùng:",
      question,
      "",
      summaryStats ? `Thống kê tổng hợp hiện tại: ${JSON.stringify(summaryStats)}` : "",
      "",
      `Danh sách hồ sơ dự án hiện có (${sanitizedProjects.length} dự án):`,
      JSON.stringify(sanitizedProjects, null, 2),
      "",
      RESEARCH_CONTEXT,
    ].join("\n");

    const interaction = await ai.interactions.create({
      model: "gemini-helium",
      input: prompt,
      system_instruction: RECALL_SYSTEM_INSTRUCTION,
      generation_config: { thinking_level: "low" },
      store: false,
    });

    const answer = interaction.output_text?.trim();
    if (!answer) {
      res.status(502).json({ error: "Mô hình không trả về nội dung văn bản. Vui lòng thử lại." });
      return;
    }

    res.json({ answer });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Lỗi máy chủ khi gọi Gemini API.";
    console.error("[/api/recall] error:", err);
    res.status(500).json({
      error: `Không thể truy vấn AI lúc này: ${message}`,
    });
  }
});

app.post("/api/research-brief", async (req, res) => {
  try {
    const empirical = req.body?.empirical ?? null;
    const trialSummary = req.body?.trialSummary ?? null;
    const focus = typeof req.body?.focus === "string" ? req.body.focus.trim() : "Tổng hợp toàn diện";

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: "Chưa cấu hình GEMINI_API_KEY trên máy chủ. Vui lòng kiểm tra mục Settings > Secrets.",
      });
      return;
    }

    const systemInstruction = `Bạn là nhà nghiên cứu phương pháp luận phần mềm và tải nhận thức (cognitive offloading), đang viết báo cáo thực nghiệm ngắn gọn bằng tiếng Việt cho hệ thống AI PROJECT MEMORY & CONTROL CENTER (AIPMCC).
Quy tắc bắt buộc:
1. Tách biệt rõ 2 phần: (A) Dữ liệu thực đo của chính người dùng (từ JSON được cung cấp) và (B) Đối chiếu với tài liệu tham chiếu quốc tế đính kèm.
2. Tuyệt đối KHÔNG bịa số liệu toàn cầu, không suy diễn cỡ mẫu nhỏ của cá nhân thành quy luật cho toàn bộ người dùng AI.
3. Nêu rõ giới hạn dữ liệu (ví dụ: nếu chưa có phiên đo Recall Benchmark thì ghi rõ "Chưa có dữ liệu thử nghiệm thực tế").
4. Đề xuất 3 hành động nghiên cứu / cải thiện ưu tiên, cụ thể và đo lường được.
5. Không sử dụng ngôn ngữ thổi phồng; giữ văn phong học thuật trung thực, súc tích, dễ hành động.`;

    const prompt = [
      `Trọng tâm phân tích: ${focus}`,
      "",
      "Số liệu thực đo hiện tại của danh mục cá nhân:",
      JSON.stringify(empirical, null, 2),
      "",
      "Kết quả đo thực nghiệm thời gian tìm lại (Recall Time Benchmark):",
      JSON.stringify(trialSummary, null, 2),
      "",
      RESEARCH_CONTEXT,
    ].join("\n");

    const interaction = await ai.interactions.create({
      model: "gemini-helium",
      input: prompt,
      system_instruction: systemInstruction,
      generation_config: { thinking_level: "medium" },
      store: false,
    });

    const report = interaction.output_text?.trim();
    if (!report) {
      res.status(502).json({ error: "Mô hình không trả về nội dung báo cáo. Vui lòng thử lại." });
      return;
    }

    res.json({ report });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Lỗi máy chủ khi tổng hợp báo cáo.";
    console.error("[/api/research-brief] error:", err);
    res.status(500).json({ error: `Không thể tạo báo cáo nghiên cứu: ${message}` });
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === "production";

  if (!isProd) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get("*", (_req, res) => {
        res.sendFile(path.join(distPath, "index.html"));
      });
    }
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AIPMCC server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
