import React, { useState } from "react";
import { Loader2, Send } from "lucide-react";
import { ProjectRecord } from "../types";
import { PortfolioStats } from "../utils/stats";

interface RecallViewProps {
  projects: ProjectRecord[];
  stats: PortfolioStats;
}

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  isError?: boolean;
}

const PRESET_QUESTIONS = [
  "Thống kê nhanh hiện trạng toàn bộ danh mục và những điểm thiếu sót lớn nhất.",
  "Ứng dụng nào chưa có backup hoặc thiếu vị trí mã nguồn?",
  "Có những ứng dụng nào nghi trùng lặp cần xác minh trước khi làm tiếp?",
  "Tôi đã tạo app tách PDF ở đâu và trạng thái hiện tại là gì?",
  "Liệt kê các dự án chưa xác nhận hồ sơ và việc cần làm tiếp theo.",
  "Tóm tắt các số liệu thực nghiệm chính trong báo cáo AI App Overload.",
];

export const RecallView: React.FC<RecallViewProps> = ({ projects, stats }) => {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  const askRecall = async (q: string) => {
    const trimmed = q.trim();
    if (!trimmed || loading) return;

    const userMsg: Message = { id: `u-${Date.now()}`, role: "user", content: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setQuestion("");
    setLoading(true);

    try {
      const response = await fetch("/api/recall", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: trimmed,
          projects,
          summaryStats: {
            total: stats.total,
            active: stats.active,
            inProgressOrTesting: stats.inProgressOrTesting,
            needsReview: stats.needsReview,
            unconfirmedCount: stats.unconfirmedCount,
            missingSourceCount: stats.missingSourceCount,
            missingBackupCount: stats.missingBackupCount,
            missingVaultCount: stats.missingVaultCount,
            totalMonthlyCostUsd: stats.totalMonthlyCostUsd,
            coverage: stats.coverage,
          },
        }),
      });

      const data = (await response.json()) as { answer?: string; error?: string };
      if (!response.ok || !data.answer) {
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: "assistant",
            content: data.error || "Không thể lấy phản hồi từ máy chủ AI.",
            isError: true,
          },
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, role: "assistant", content: data.answer! },
      ]);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Lỗi kết nối mạng.";
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: `Không thể kết nối đến /api/recall: ${msg}`,
          isError: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-[#0F172A]">
          Truy vấn hồ sơ dự án (AI Project Recall)
        </h1>
        <p className="mt-1 text-sm text-[#475569]">
          Hỏi đáp bằng ngôn ngữ tự nhiên dựa trên {projects.length} hồ sơ đã lưu và số liệu nghiên cứu đính kèm. Hệ thống không tự suy đoán URL, mật khẩu hoặc trạng thái UNKNOWN.
        </p>
      </div>

      {/* Preset Queries */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-5">
        <div className="text-xs font-medium text-[#64748B] mb-3">Câu hỏi gợi ý</div>
        <div className="flex flex-wrap gap-2">
          {PRESET_QUESTIONS.map((q) => (
            <button
              key={q}
              type="button"
              disabled={loading}
              onClick={() => askRecall(q)}
              className="px-3 py-1.5 text-xs text-left text-[#334155] bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors disabled:opacity-50 cursor-pointer"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Conversation panel */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl flex flex-col min-h-[380px]">
        <div className="flex-1 p-6 space-y-4 overflow-y-auto max-h-[520px]">
          {messages.length === 0 ? (
            <div className="py-12 text-center text-sm text-[#64748B]">
              Chọn một câu hỏi gợi ý ở trên hoặc nhập câu hỏi riêng để truy vấn trên hồ sơ hiện có.
            </div>
          ) : (
            messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                    m.role === "user"
                      ? "bg-[#1D4ED8] text-white"
                      : m.isError
                        ? "bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B]"
                        : "bg-[#F8FAFC] border border-[#E2E8F0] text-[#0F172A]"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))
          )}
          {loading && (
            <div className="flex items-center gap-2 text-xs text-[#64748B]">
              <Loader2 className="w-4 h-4 animate-spin text-[#1D4ED8]" />
              Đang đối chiếu hồ sơ dự án và tổng hợp thống kê...
            </div>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            askRecall(question);
          }}
          className="p-4 border-t border-[#E2E8F0] flex items-center gap-2.5 bg-[#F8FAFC] rounded-b-xl"
        >
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ví dụ: Liệt kê các dự án chưa xác nhận và thiếu backup..."
            className="flex-1 h-10 px-3.5 text-sm bg-white border border-[#CBD5E1] rounded-lg focus:border-[#1D4ED8] focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading || !question.trim()}
            className="inline-flex items-center gap-1.5 h-10 px-4 text-sm font-medium text-white bg-[#1D4ED8] rounded-lg hover:bg-[#1E3A8A] disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            Truy vấn
          </button>
        </form>
      </div>
    </div>
  );
};
