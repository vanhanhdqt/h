import React, { useMemo, useState } from "react";
import { AlertTriangle, X } from "lucide-react";
import { AiBuilder, ProjectCategory, ProjectRecord, ProjectStatus } from "../types";
import { generateNextProjectId } from "../utils/stats";

interface QuickCreateModalProps {
  existingProjects: ProjectRecord[];
  onClose: () => void;
  onCreate: (project: ProjectRecord) => void;
  onOpenExisting: (project: ProjectRecord) => void;
}

export const QuickCreateModal: React.FC<QuickCreateModalProps> = ({
  existingProjects,
  onClose,
  onCreate,
  onOpenExisting,
}) => {
  const [name, setName] = useState("");
  const [purpose, setPurpose] = useState("");
  const [category, setCategory] = useState<ProjectCategory>(ProjectCategory.WEB);
  const [aiBuilder, setAiBuilder] = useState<AiBuilder>(AiBuilder.GEMINI);
  const [status, setStatus] = useState<ProjectStatus>(ProjectStatus.IN_PROGRESS);
  const [sourceLocation, setSourceLocation] = useState("");
  const [nextAction, setNextAction] = useState("");
  const [error, setError] = useState<string | null>(null);

  const similarProjects = useMemo(() => {
    const q = `${name} ${purpose}`.trim().toLowerCase();
    if (q.length < 3) return [];
    const tokens = q.split(/\s+/).filter((t) => t.length >= 3);
    if (tokens.length === 0) return [];
    return existingProjects
      .filter((p) => {
        const hay = `${p.project_name} ${p.purpose}`.toLowerCase();
        return tokens.some((t) => hay.includes(t));
      })
      .slice(0, 3);
  }, [name, purpose, existingProjects]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Vui lòng nhập tên ứng dụng.");
      return;
    }
    if (!purpose.trim()) {
      setError("Vui lòng mô tả ngắn gọn mục đích sử dụng.");
      return;
    }
    const today = new Date().toISOString().slice(0, 10);
    const nextWeek = new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10);

    const newRecord: ProjectRecord = {
      project_id: generateNextProjectId(existingProjects),
      project_name: name.trim(),
      purpose: purpose.trim(),
      description: purpose.trim(),
      category,
      ai_builder: aiBuilder,
      created_at: today,
      last_updated_at: today,
      status,
      confirmed: true,
      current_version: "V1.0",
      source_location: sourceLocation.trim() || "UNKNOWN",
      deployment_url: "UNKNOWN",
      preview_url: "UNKNOWN",
      hosting_provider: "UNKNOWN",
      domain_provider: "UNKNOWN",
      database_provider: "UNKNOWN",
      auth_method: "UNKNOWN",
      vault_reference: "UNKNOWN",
      backup_location: "UNKNOWN",
      tech_stack: [],
      known_issues: "",
      next_action: nextAction.trim() || "Hoàn thiện phiên làm việc đầu tiên và cập nhật backup/nguồn mã.",
      next_review_at: nextWeek,
      monthly_cost_usd: 0,
      renewal_date: "UNKNOWN",
      conversation_links: [],
      notes: "",
      sessions: [],
      versions: [],
    };
    onCreate(newRecord);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/40 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="quick-create-title"
        className="w-full max-w-lg bg-white border border-[#E2E8F0] rounded-xl shadow-lg overflow-hidden"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E2E8F0]">
          <div>
            <h2 id="quick-create-title" className="text-base font-semibold text-[#0F172A]">
              Thêm hồ sơ dự án mới
            </h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              Mã tự động: <span className="font-mono">{generateNextProjectId(existingProjects)}</span> · Các trường chưa rõ sẽ giữ UNKNOWN.
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Đóng"
            className="p-1.5 text-[#64748B] hover:text-[#0F172A] rounded-lg hover:bg-[#F1F5F9] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-xs text-[#B91C1C]">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-[#334155] mb-1">
              Tên ứng dụng *
            </label>
            <input
              type="text"
              autoFocus
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError(null);
              }}
              placeholder="Ví dụ: PDF Compressor Pro"
              className="w-full h-10 px-3 text-sm border border-[#CBD5E1] rounded-lg focus:border-[#1D4ED8] focus:outline-none"
            />
          </div>

          {similarProjects.length > 0 && (
            <div className="p-3 rounded-lg bg-[#FFFBEB] border border-[#FDE68A] space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#92400E]">
                <AlertTriangle className="w-3.5 h-3.5" />
                Kiểm tra trùng lặp trước khi tạo (SOP-01)
              </div>
              <div className="space-y-1">
                {similarProjects.map((p) => (
                  <div key={p.project_id} className="flex items-center justify-between gap-2 text-xs text-[#78350F]">
                    <span className="truncate">
                      <span className="font-mono font-medium">{p.project_id}</span> · {p.project_name}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenExisting(p)}
                      className="text-[#1D4ED8] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Mở dự án cũ
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-[#334155] mb-1">
              Mục đích chính *
            </label>
            <input
              type="text"
              value={purpose}
              onChange={(e) => {
                setPurpose(e.target.value);
                setError(null);
              }}
              placeholder="Ứng dụng này giải quyết bài toán gì?"
              className="w-full h-10 px-3 text-sm border border-[#CBD5E1] rounded-lg focus:border-[#1D4ED8] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#334155] mb-1">Loại</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ProjectCategory)}
                className="w-full h-10 px-2.5 text-sm border border-[#CBD5E1] rounded-lg bg-white focus:border-[#1D4ED8] focus:outline-none"
              >
                {Object.values(ProjectCategory).map((c) => (
                  <option key={c} value={c}>
                    {c === ProjectCategory.UNKNOWN ? "Chưa rõ" : c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#334155] mb-1">AI Builder</label>
              <select
                value={aiBuilder}
                onChange={(e) => setAiBuilder(e.target.value as AiBuilder)}
                className="w-full h-10 px-2.5 text-sm border border-[#CBD5E1] rounded-lg bg-white focus:border-[#1D4ED8] focus:outline-none"
              >
                {Object.values(AiBuilder).map((b) => (
                  <option key={b} value={b}>
                    {b === AiBuilder.UNKNOWN ? "Chưa rõ" : b}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#334155] mb-1">Trạng thái</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as ProjectStatus)}
                className="w-full h-10 px-2.5 text-sm border border-[#CBD5E1] rounded-lg bg-white focus:border-[#1D4ED8] focus:outline-none"
              >
                <option value={ProjectStatus.IDEA}>Ý tưởng</option>
                <option value={ProjectStatus.PLANNED}>Đã lên kế hoạch</option>
                <option value={ProjectStatus.IN_PROGRESS}>Đang xây dựng</option>
                <option value={ProjectStatus.TESTING}>Đang kiểm thử</option>
                <option value={ProjectStatus.ACTIVE}>Đang hoạt động</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#334155] mb-1">
                Nơi lưu mã nguồn (tùy chọn)
              </label>
              <input
                type="text"
                value={sourceLocation}
                onChange={(e) => setSourceLocation(e.target.value)}
                placeholder="GitHub URL hoặc thư mục máy"
                className="w-full h-10 px-3 text-sm border border-[#CBD5E1] rounded-lg focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#334155] mb-1">
                Hành động tiếp theo
              </label>
              <input
                type="text"
                value={nextAction}
                onChange={(e) => setNextAction(e.target.value)}
                placeholder="Bước tiếp theo cần làm"
                className="w-full h-10 px-3 text-sm border border-[#CBD5E1] rounded-lg focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>
          </div>

          <div className="pt-2 flex items-center justify-end gap-2.5 border-t border-[#E2E8F0]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-[#475569] border border-[#E2E8F0] rounded-lg hover:bg-[#F8FAFC] cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-medium text-white bg-[#1D4ED8] rounded-lg hover:bg-[#1E3A8A] cursor-pointer"
            >
              Tạo hồ sơ
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
