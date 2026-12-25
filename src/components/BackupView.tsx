import React, { useRef, useState } from "react";
import { Download, RotateCcw, Upload } from "lucide-react";
import { ProjectRecord } from "../types";
import {
  exportProjectsAsJson,
  exportProjectsAsMarkdown,
  parseImportedJson,
} from "../utils/storage";

interface BackupViewProps {
  projects: ProjectRecord[];
  onImport: (imported: ProjectRecord[], mode: "merge" | "replace") => void;
  onResetStarter: () => void;
}

export const BackupView: React.FC<BackupViewProps> = ({
  projects,
  onImport,
  onResetStarter,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [pendingImport, setPendingImport] = useState<ProjectRecord[] | null>(null);
  const [importMode, setImportMode] = useState<"merge" | "replace">("merge");
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === "string" ? reader.result : "";
      const { projects: parsed, error } = parseImportedJson(content);
      if (error) {
        setFeedback({ type: "err", text: error });
        setPendingImport(null);
      } else {
        setPendingImport(parsed);
        setFeedback(null);
      }
    };
    reader.readAsText(file, "utf-8");
    e.target.value = "";
  };

  const applyImport = () => {
    if (!pendingImport) return;
    onImport(pendingImport, importMode);
    setFeedback({
      type: "ok",
      text: `Đã nhập thành công ${pendingImport.length} hồ sơ (${
        importMode === "merge" ? "gộp theo mã dự án" : "thay thế toàn bộ"
      }).`,
    });
    setPendingImport(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-[#0F172A]">
          Sao lưu, xuất &amp; khôi phục dữ liệu
        </h1>
        <p className="mt-1 text-sm text-[#475569]">
          Dữ liệu được lưu local-first trong trình duyệt. Định kỳ xuất bản sao lưu JSON/Markdown để không bị phụ thuộc vào một nền tảng duy nhất.
        </p>
      </div>

      {feedback && (
        <div
          className={`p-4 rounded-xl border text-sm ${
            feedback.type === "ok"
              ? "bg-[#F0FDF4] border-[#BBF7D0] text-[#15803D]"
              : "bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]"
          }`}
        >
          {feedback.text}
        </div>
      )}

      {/* Export section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 flex flex-col justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-[#0F172A]">Xuất sao lưu JSON</h2>
            <p className="mt-1 text-xs text-[#64748B] leading-relaxed">
              Bao gồm toàn bộ {projects.length} hồ sơ dự án, lịch sử phiên làm việc, phiên bản và ghi chú không nhạy cảm. Dùng để khôi phục nguyên trạng.
            </p>
          </div>
          <button
            type="button"
            onClick={() => exportProjectsAsJson(projects)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#1D4ED8] rounded-lg hover:bg-[#1E3A8A] transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Tải xuống tệp .JSON
          </button>
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 flex flex-col justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-[#0F172A]">Xuất báo cáo Markdown</h2>
            <p className="mt-1 text-xs text-[#64748B] leading-relaxed">
              Tạo báo cáo thống kê tổng quan kèm bảng danh mục dự án dễ đọc, phù hợp lưu trữ Git, Notion hoặc Obsidian.
            </p>
          </div>
          <button
            type="button"
            onClick={() => exportProjectsAsMarkdown(projects)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#0F172A] bg-white border border-[#CBD5E1] rounded-lg hover:bg-[#F8FAFC] transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Tải xuống tệp .MD
          </button>
        </div>
      </div>

      {/* Import section */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-4">
        <div>
          <h2 className="text-base font-semibold text-[#0F172A]">Nhập bản sao lưu JSON</h2>
          <p className="mt-1 text-xs text-[#64748B]">
            Chọn tệp JSON đã xuất trước đó từ AIPMCC để xem trước và khôi phục dữ liệu.
          </p>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="application/json,.json"
          onChange={handleFileChange}
          className="hidden"
        />

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#0F172A] border border-[#CBD5E1] rounded-lg hover:bg-[#F8FAFC] cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            Chọn tệp JSON
          </button>
          <span className="text-xs text-[#64748B]">
            Lưu trữ hiện tại: <span className="font-mono tabular-nums">{projects.length}</span> hồ sơ
          </span>
        </div>

        {pendingImport && (
          <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] space-y-3">
            <div className="text-sm font-medium text-[#0F172A]">
              Đã đọc được {pendingImport.length} hồ sơ hợp lệ. Chọn phương thức nhập:
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs text-[#334155]">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  checked={importMode === "merge"}
                  onChange={() => setImportMode("merge")}
                />
                Gộp theo mã dự án (giữ dự án cũ, cập nhật mã trùng)
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  checked={importMode === "replace"}
                  onChange={() => setImportMode("replace")}
                />
                Thay thế toàn bộ danh mục hiện tại
              </label>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={applyImport}
                className="px-4 py-2 text-xs font-medium text-white bg-[#1D4ED8] rounded-lg hover:bg-[#1E3A8A] cursor-pointer"
              >
                Xác nhận nhập
              </button>
              <button
                type="button"
                onClick={() => setPendingImport(null)}
                className="px-4 py-2 text-xs font-medium text-[#475569] border border-[#CBD5E1] bg-white rounded-lg hover:bg-[#F1F5F9] cursor-pointer"
              >
                Hủy
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Reset section */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-[#0F172A]">
            Khôi phục dữ liệu mẫu khởi đầu (Mục 13)
          </h2>
          <p className="mt-1 text-xs text-[#64748B]">
            Đưa danh mục về 5 hồ sơ khởi đầu (APP-001 đến APP-005) từ tài liệu đính kèm.
          </p>
        </div>

        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#DC2626] border border-[#FECACA] bg-[#FEF2F2] rounded-lg hover:bg-[#FEE2E2] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Đặt lại dữ liệu mẫu
          </button>
        ) : (
          <div className="flex items-center gap-2 text-xs shrink-0">
            <span className="text-[#991B1B] font-medium">Ghi đè dữ liệu hiện tại?</span>
            <button
              type="button"
              onClick={() => {
                onResetStarter();
                setConfirmReset(false);
                setFeedback({ type: "ok", text: "Đã đặt lại về 5 hồ sơ khởi đầu từ Mục 13." });
              }}
              className="px-3 py-1.5 bg-[#DC2626] text-white rounded-md font-medium cursor-pointer"
            >
              Đồng ý
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="px-3 py-1.5 border border-[#CBD5E1] bg-white text-[#334155] rounded-md cursor-pointer"
            >
              Hủy
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
