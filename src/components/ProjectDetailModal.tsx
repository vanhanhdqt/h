import React, { useState } from "react";
import { AlertTriangle, Check, ShieldAlert, Trash2, X } from "lucide-react";
import {
  AiBuilder,
  ProjectCategory,
  ProjectRecord,
  ProjectStatus,
  SessionLog,
  STATUS_LABELS,
  VersionEntry,
} from "../types";
import { detectSecretLikeText } from "../utils/stats";

interface ProjectDetailModalProps {
  project: ProjectRecord;
  onClose: () => void;
  onSave: (updated: ProjectRecord) => void;
  onDelete: (projectId: string) => void;
}

type DetailTab = "overview" | "sessions" | "infra" | "vault" | "backup" | "versions";

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  onSave,
  onDelete,
}) => {
  const [draft, setDraft] = useState<ProjectRecord>({
    ...project,
    tech_stack: [...(project.tech_stack ?? [])],
    conversation_links: [...(project.conversation_links ?? [])],
    sessions: [...(project.sessions ?? [])],
    versions: [...(project.versions ?? [])],
  });
  const [tab, setTab] = useState<DetailTab>("overview");
  const [techInput, setTechInput] = useState((project.tech_stack ?? []).join(", "));
  const [linksInput, setLinksInput] = useState((project.conversation_links ?? []).join("\n"));
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [secretWarning, setSecretWarning] = useState<string | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Session form state (SOP-02 & SOP-05)
  const [sessPrompt, setSessPrompt] = useState("");
  const [sessChanges, setSessChanges] = useState("");
  const [sessDecisions, setSessDecisions] = useState("");
  const [sessIssues, setSessIssues] = useState("");
  const [sessBuilder, setSessBuilder] = useState<AiBuilder>(draft.ai_builder);
  const [sessChecks, setSessChecks] = useState({
    status_updated: false,
    result_logged: false,
    source_url_saved: false,
    issues_logged: false,
    next_action_set: false,
    version_updated: false,
    backup_verified: false,
    vault_referenced: false,
  });

  // Version form state
  const [verNum, setVerNum] = useState("");
  const [verSummary, setVerSummary] = useState("");
  const [verStatus, setVerStatus] = useState<"PASS" | "FAIL" | "UNKNOWN">("PASS");

  const updateField = <K extends keyof ProjectRecord>(key: K, value: ProjectRecord[K]) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
    setSaveSuccess(false);
  };

  const handleSave = () => {
    const checkTargets = [
      draft.vault_reference,
      draft.notes,
      draft.known_issues,
      draft.description,
      linksInput,
    ].join(" ");
    const detected = detectSecretLikeText(checkTargets);
    if (detected) {
      setSecretWarning(detected);
      return;
    }
    setSecretWarning(null);

    const updated: ProjectRecord = {
      ...draft,
      last_updated_at: new Date().toISOString().slice(0, 10),
      tech_stack: techInput
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      conversation_links: linksInput
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
    };
    onSave(updated);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  const handleAddSession = () => {
    if (!sessPrompt.trim() && !sessChanges.trim()) return;
    const entry: SessionLog = {
      id: `SES-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      ai_builder: sessBuilder,
      prompt_summary: sessPrompt.trim() || "Không ghi nhận",
      changes_summary: sessChanges.trim() || "Không ghi nhận",
      technical_decisions: sessDecisions.trim(),
      remaining_issues: sessIssues.trim(),
      checklist_completed: { ...sessChecks },
    };
    setDraft((prev) => ({
      ...prev,
      sessions: [entry, ...prev.sessions],
      known_issues: sessIssues.trim() ? sessIssues.trim() : prev.known_issues,
    }));
    setSessPrompt("");
    setSessChanges("");
    setSessDecisions("");
    setSessIssues("");
    setSessChecks({
      status_updated: false,
      result_logged: false,
      source_url_saved: false,
      issues_logged: false,
      next_action_set: false,
      version_updated: false,
      backup_verified: false,
      vault_referenced: false,
    });
  };

  const handleAddVersion = () => {
    if (!verNum.trim()) return;
    const entry: VersionEntry = {
      id: `VER-${Date.now()}`,
      version: verNum.trim(),
      date: new Date().toISOString().slice(0, 10),
      summary: verSummary.trim() || "Cập nhật phiên bản",
      build_status: verStatus,
    };
    setDraft((prev) => ({
      ...prev,
      current_version: verNum.trim(),
      versions: [entry, ...prev.versions],
    }));
    setVerNum("");
    setVerSummary("");
  };

  const tabs: { id: DetailTab; label: string }[] = [
    { id: "overview", label: "Tổng quan" },
    { id: "sessions", label: `Phiên (${draft.sessions.length})` },
    { id: "infra", label: "Nguồn mã & Hạ tầng" },
    { id: "vault", label: "Vault & Bảo mật" },
    { id: "backup", label: "Backup & Chi phí" },
    { id: "versions", label: "Phiên bản & Ghi chú" },
  ];

  const checklistLabels: { key: keyof SessionLog["checklist_completed"]; label: string }[] = [
    { key: "status_updated", label: "Đã cập nhật trạng thái dự án" },
    { key: "result_logged", label: "Đã ghi lại kết quả phiên làm việc" },
    { key: "source_url_saved", label: "Đã lưu URL và nơi lưu mã nguồn" },
    { key: "issues_logged", label: "Đã ghi lỗi còn tồn tại" },
    { key: "next_action_set", label: "Đã tạo hành động tiếp theo" },
    { key: "version_updated", label: "Đã cập nhật phiên bản" },
    { key: "backup_verified", label: "Đã xác nhận dữ liệu quan trọng có backup" },
    { key: "vault_referenced", label: "Đã ghi tham chiếu đăng nhập trong vault" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#0F172A]/40">
      <div
        role="dialog"
        aria-modal="true"
        className="w-full max-w-3xl bg-white h-full flex flex-col border-l border-[#E2E8F0] shadow-xl"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E2E8F0] flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-[#64748B]">
              <span className="font-mono font-medium">{draft.project_id}</span>
              <span aria-hidden="true">·</span>
              <span>{STATUS_LABELS[draft.status]}</span>
              <span aria-hidden="true">·</span>
              <span className={draft.confirmed ? "text-[#16A34A] font-medium" : "text-[#D97706] font-medium"}>
                {draft.confirmed ? "Đã xác nhận" : "Chưa xác nhận"}
              </span>
            </div>
            <h2 className="mt-1 text-lg font-semibold text-[#0F172A] truncate">
              {draft.project_name}
            </h2>
          </div>

          <button
            onClick={onClose}
            aria-label="Đóng"
            className="p-1.5 text-[#64748B] hover:text-[#0F172A] rounded-lg hover:bg-[#F1F5F9] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-6 border-b border-[#E2E8F0] flex items-center gap-5 overflow-x-auto bg-[#F8FAFC]">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`py-3 text-xs font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                tab === t.id
                  ? "border-[#1D4ED8] text-[#1D4ED8]"
                  : "border-transparent text-[#64748B] hover:text-[#0F172A]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Secret Warning Banner */}
        {secretWarning && (
          <div className="mx-6 mt-4 p-3.5 rounded-lg bg-[#FEF2F2] border border-[#FECACA] flex items-start gap-2.5 text-xs text-[#991B1B]">
            <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-[#DC2626]" />
            <div>
              <span className="font-semibold">Chặn lưu do vi phạm SOP-04: </span>
              {secretWarning} Vui lòng xóa mật khẩu/API key khỏi hồ sơ và chỉ lưu tên mục tham chiếu trong password manager.
            </div>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {tab === "overview" && (
            <div className="space-y-4">
              <div className="p-3.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold text-[#0F172A]">
                    Xác nhận hồ sơ chính thức
                  </div>
                  <div className="text-xs text-[#64748B]">
                    AI chỉ đề xuất dữ liệu khởi đầu. Người dùng cần xác nhận trước khi tính là hồ sơ chuẩn.
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => updateField("confirmed", !draft.confirmed)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    draft.confirmed
                      ? "bg-[#F0FDF4] border-[#BBF7D0] text-[#15803D]"
                      : "bg-white border-[#CBD5E1] text-[#334155] hover:bg-[#F1F5F9]"
                  }`}
                >
                  {draft.confirmed ? "Đã xác nhận ✓" : "Xác nhận hồ sơ"}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#334155] mb-1">Tên dự án</label>
                  <input
                    value={draft.project_name}
                    onChange={(e) => updateField("project_name", e.target.value)}
                    className="w-full h-10 px-3 text-sm border border-[#CBD5E1] rounded-lg focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#334155] mb-1">Trạng thái</label>
                  <select
                    value={draft.status}
                    onChange={(e) => updateField("status", e.target.value as ProjectStatus)}
                    className="w-full h-10 px-3 text-sm border border-[#CBD5E1] rounded-lg bg-white focus:border-[#1D4ED8] focus:outline-none"
                  >
                    {Object.values(ProjectStatus).map((st) => (
                      <option key={st} value={st}>
                        {STATUS_LABELS[st]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#334155] mb-1">Loại ứng dụng</label>
                  <select
                    value={draft.category}
                    onChange={(e) => updateField("category", e.target.value as ProjectCategory)}
                    className="w-full h-10 px-3 text-sm border border-[#CBD5E1] rounded-lg bg-white focus:border-[#1D4ED8] focus:outline-none"
                  >
                    {Object.values(ProjectCategory).map((c) => (
                      <option key={c} value={c}>
                        {c === ProjectCategory.UNKNOWN ? "UNKNOWN" : c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#334155] mb-1">AI Builder</label>
                  <select
                    value={draft.ai_builder}
                    onChange={(e) => updateField("ai_builder", e.target.value as AiBuilder)}
                    className="w-full h-10 px-3 text-sm border border-[#CBD5E1] rounded-lg bg-white focus:border-[#1D4ED8] focus:outline-none"
                  >
                    {Object.values(AiBuilder).map((b) => (
                      <option key={b} value={b}>
                        {b === AiBuilder.UNKNOWN ? "UNKNOWN" : b}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#334155] mb-1">Phiên bản hiện tại</label>
                  <input
                    value={draft.current_version}
                    onChange={(e) => updateField("current_version", e.target.value)}
                    placeholder="UNKNOWN hoặc V1.0"
                    className="w-full h-10 px-3 text-sm font-mono border border-[#CBD5E1] rounded-lg focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#334155] mb-1">Mục đích</label>
                <input
                  value={draft.purpose}
                  onChange={(e) => updateField("purpose", e.target.value)}
                  className="w-full h-10 px-3 text-sm border border-[#CBD5E1] rounded-lg focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#334155] mb-1">Mô tả chi tiết</label>
                <textarea
                  rows={3}
                  value={draft.description}
                  onChange={(e) => updateField("description", e.target.value)}
                  className="w-full p-3 text-sm border border-[#CBD5E1] rounded-lg focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#334155] mb-1">
                  Công nghệ &amp; thư viện (phân cách bằng dấu phẩy)
                </label>
                <input
                  value={techInput}
                  onChange={(e) => setTechInput(e.target.value)}
                  placeholder="Ví dụ: Python, React, Docker, SQLite"
                  className="w-full h-10 px-3 text-sm border border-[#CBD5E1] rounded-lg focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#334155] mb-1">
                    Hành động tiếp theo (next_action)
                  </label>
                  <input
                    value={draft.next_action}
                    onChange={(e) => updateField("next_action", e.target.value)}
                    className="w-full h-10 px-3 text-sm border border-[#CBD5E1] rounded-lg focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#334155] mb-1">
                    Ngày rà soát tiếp theo
                  </label>
                  <input
                    type="date"
                    value={draft.next_review_at === "UNKNOWN" ? "" : draft.next_review_at}
                    onChange={(e) => updateField("next_review_at", e.target.value || "UNKNOWN")}
                    className="w-full h-10 px-3 text-sm font-mono border border-[#CBD5E1] rounded-lg focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {tab === "sessions" && (
            <div className="space-y-6">
              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
                <h3 className="text-sm font-semibold text-[#0F172A]">
                  Ghi nhận phiên làm việc mới (SOP-02 &amp; SOP-05)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#334155] mb-1">
                      AI Builder sử dụng
                    </label>
                    <select
                      value={sessBuilder}
                      onChange={(e) => setSessBuilder(e.target.value as AiBuilder)}
                      className="w-full h-9 px-2.5 text-xs border border-[#CBD5E1] rounded-lg bg-white"
                    >
                      {Object.values(AiBuilder).map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#334155] mb-1">
                      Yêu cầu đã giao
                    </label>
                    <input
                      value={sessPrompt}
                      onChange={(e) => setSessPrompt(e.target.value)}
                      placeholder="Tóm tắt ngắn prompt"
                      className="w-full h-9 px-3 text-xs border border-[#CBD5E1] rounded-lg bg-white"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#334155] mb-1">
                    Thay đổi / kết quả đã thực hiện
                  </label>
                  <textarea
                    rows={2}
                    value={sessChanges}
                    onChange={(e) => setSessChanges(e.target.value)}
                    placeholder="File hoặc module đã sửa..."
                    className="w-full p-2.5 text-xs border border-[#CBD5E1] rounded-lg bg-white"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    value={sessDecisions}
                    onChange={(e) => setSessDecisions(e.target.value)}
                    placeholder="Quyết định kỹ thuật đã chốt"
                    className="h-9 px-3 text-xs border border-[#CBD5E1] rounded-lg bg-white"
                  />
                  <input
                    value={sessIssues}
                    onChange={(e) => setSessIssues(e.target.value)}
                    placeholder="Lỗi còn tồn tại"
                    className="h-9 px-3 text-xs border border-[#CBD5E1] rounded-lg bg-white"
                  />
                </div>
                <div className="pt-2">
                  <div className="text-xs font-medium text-[#475569] mb-2">
                    Checklist đóng phiên (SOP-05)
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {checklistLabels.map((item) => (
                      <label
                        key={item.key}
                        className="flex items-center gap-2 text-xs text-[#334155] cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={sessChecks[item.key]}
                          onChange={(e) =>
                            setSessChecks((prev) => ({ ...prev, [item.key]: e.target.checked }))
                          }
                          className="rounded border-[#CBD5E1] text-[#1D4ED8]"
                        />
                        <span>{item.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleAddSession}
                  className="px-4 py-2 text-xs font-medium text-white bg-[#1D4ED8] rounded-lg hover:bg-[#1E3A8A] cursor-pointer"
                >
                  Thêm vào lịch sử phiên
                </button>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-[#0F172A]">
                  Lịch sử phiên ({draft.sessions.length})
                </h3>
                {draft.sessions.length === 0 ? (
                  <p className="text-xs text-[#64748B]">Chưa có phiên làm việc nào được ghi nhận.</p>
                ) : (
                  <div className="divide-y divide-[#E2E8F0] border border-[#E2E8F0] rounded-xl bg-white">
                    {draft.sessions.map((s) => {
                      const doneCount = Object.values(s.checklist_completed).filter(Boolean).length;
                      return (
                        <div key={s.id} className="p-4 space-y-1">
                          <div className="flex items-center justify-between text-xs text-[#64748B]">
                            <span className="font-mono">{s.date} · {s.ai_builder}</span>
                            <span className="font-mono tabular-nums">SOP-05: {doneCount}/8</span>
                          </div>
                          <div className="text-sm font-medium text-[#0F172A]">{s.prompt_summary}</div>
                          <div className="text-xs text-[#334155]">{s.changes_summary}</div>
                          {s.technical_decisions && (
                            <div className="text-xs text-[#475569]">
                              Quyết định: {s.technical_decisions}
                            </div>
                          )}
                          {s.remaining_issues && (
                            <div className="text-xs text-[#B45309]">
                              Lỗi còn lại: {s.remaining_issues}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          {tab === "infra" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#334155] mb-1">
                    Vị trí mã nguồn (GitHub / thư mục local)
                  </label>
                  <input
                    value={draft.source_location}
                    onChange={(e) => updateField("source_location", e.target.value)}
                    className="w-full h-10 px-3 text-sm font-mono border border-[#CBD5E1] rounded-lg focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#334155] mb-1">
                    URL Production
                  </label>
                  <input
                    value={draft.deployment_url}
                    onChange={(e) => updateField("deployment_url", e.target.value)}
                    className="w-full h-10 px-3 text-sm font-mono border border-[#CBD5E1] rounded-lg focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#334155] mb-1">
                    URL Preview / Thử nghiệm
                  </label>
                  <input
                    value={draft.preview_url}
                    onChange={(e) => updateField("preview_url", e.target.value)}
                    className="w-full h-10 px-3 text-sm font-mono border border-[#CBD5E1] rounded-lg focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#334155] mb-1">
                    Hosting Provider
                  </label>
                  <input
                    value={draft.hosting_provider}
                    onChange={(e) => updateField("hosting_provider", e.target.value)}
                    className="w-full h-10 px-3 text-sm border border-[#CBD5E1] rounded-lg focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#334155] mb-1">
                    Nhà cung cấp tên miền (Domain)
                  </label>
                  <input
                    value={draft.domain_provider}
                    onChange={(e) => updateField("domain_provider", e.target.value)}
                    className="w-full h-10 px-3 text-sm border border-[#CBD5E1] rounded-lg focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#334155] mb-1">
                    Cơ sở dữ liệu (Database)
                  </label>
                  <input
                    value={draft.database_provider}
                    onChange={(e) => updateField("database_provider", e.target.value)}
                    className="w-full h-10 px-3 text-sm border border-[#CBD5E1] rounded-lg focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {tab === "vault" && (
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-[#FFFBEB] border border-[#FDE68A] flex items-start gap-2.5 text-xs text-[#92400E]">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-[#D97706]" />
                <div>
                  <span className="font-semibold">Quy tắc SOP-04: </span>
                  Tuyệt đối KHÔNG nhập mật khẩu, API key, token hay recovery code vào đây. Chỉ ghi tên mục (item name) trong password manager riêng của bạn (Bitwarden, 1Password, KeePass...).
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#334155] mb-1">
                  Phương thức xác thực (Auth method)
                </label>
                <input
                  value={draft.auth_method}
                  onChange={(e) => updateField("auth_method", e.target.value)}
                  placeholder="Ví dụ: Google OAuth + MFA, Email/Password"
                  className="w-full h-10 px-3 text-sm border border-[#CBD5E1] rounded-lg focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#334155] mb-1">
                  Tham chiếu Vault (Vault reference)
                </label>
                <input
                  value={draft.vault_reference}
                  onChange={(e) => updateField("vault_reference", e.target.value)}
                  placeholder={`Ví dụ: Bitwarden / ${draft.project_id} - Admin`}
                  className="w-full h-10 px-3 text-sm font-mono border border-[#CBD5E1] rounded-lg focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>
            </div>
          )}

          {tab === "backup" && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#334155] mb-1">
                  Nơi sao lưu (Backup location)
                </label>
                <input
                  value={draft.backup_location}
                  onChange={(e) => updateField("backup_location", e.target.value)}
                  placeholder="Ví dụ: Google Drive Encrypted / NAS / External SSD"
                  className="w-full h-10 px-3 text-sm border border-[#CBD5E1] rounded-lg focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#334155] mb-1">
                  Lỗi đã biết (Known issues)
                </label>
                <textarea
                  rows={3}
                  value={draft.known_issues}
                  onChange={(e) => updateField("known_issues", e.target.value)}
                  className="w-full p-3 text-sm border border-[#CBD5E1] rounded-lg focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#334155] mb-1">
                    Chi phí định kỳ / tháng (USD)
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={draft.monthly_cost_usd}
                    onChange={(e) => updateField("monthly_cost_usd", Number(e.target.value) || 0)}
                    className="w-full h-10 px-3 text-sm font-mono tabular-nums border border-[#CBD5E1] rounded-lg focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#334155] mb-1">
                    Ngày gia hạn tiếp theo
                  </label>
                  <input
                    type="date"
                    value={draft.renewal_date === "UNKNOWN" ? "" : draft.renewal_date}
                    onChange={(e) => updateField("renewal_date", e.target.value || "UNKNOWN")}
                    className="w-full h-10 px-3 text-sm font-mono border border-[#CBD5E1] rounded-lg focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {tab === "versions" && (
            <div className="space-y-5">
              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
                <h3 className="text-sm font-semibold text-[#0F172A]">Ghi nhận phiên bản mới</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    value={verNum}
                    onChange={(e) => setVerNum(e.target.value)}
                    placeholder="Ví dụ: V1.2.0"
                    className="h-9 px-3 text-xs font-mono border border-[#CBD5E1] rounded-lg bg-white"
                  />
                  <select
                    value={verStatus}
                    onChange={(e) => setVerStatus(e.target.value as "PASS" | "FAIL" | "UNKNOWN")}
                    className="h-9 px-2.5 text-xs border border-[#CBD5E1] rounded-lg bg-white"
                  >
                    <option value="PASS">Build: PASS</option>
                    <option value="FAIL">Build: FAIL</option>
                    <option value="UNKNOWN">Build: UNKNOWN</option>
                  </select>
                  <button
                    type="button"
                    onClick={handleAddVersion}
                    className="h-9 px-3 text-xs font-medium text-white bg-[#1D4ED8] rounded-lg hover:bg-[#1E3A8A] cursor-pointer"
                  >
                    Thêm phiên bản
                  </button>
                </div>
                <input
                  value={verSummary}
                  onChange={(e) => setVerSummary(e.target.value)}
                  placeholder="Tóm tắt thay đổi trong phiên bản này..."
                  className="w-full h-9 px-3 text-xs border border-[#CBD5E1] rounded-lg bg-white"
                />
              </div>

              {draft.versions.length > 0 && (
                <div className="divide-y divide-[#E2E8F0] border border-[#E2E8F0] rounded-xl bg-white">
                  {draft.versions.map((v) => (
                    <div key={v.id} className="p-3.5 flex items-center justify-between gap-4 text-xs">
                      <div>
                        <span className="font-mono font-semibold text-[#0F172A]">{v.version}</span>
                        <span className="mx-2 text-[#CBD5E1]">·</span>
                        <span className="text-[#475569]">{v.summary}</span>
                      </div>
                      <div className="font-mono text-[#64748B] whitespace-nowrap shrink-0">
                        {v.build_status} · {v.date}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-[#334155] mb-1">
                  Liên kết hội thoại AI (mỗi dòng 1 URL)
                </label>
                <textarea
                  rows={3}
                  value={linksInput}
                  onChange={(e) => setLinksInput(e.target.value)}
                  placeholder="https://..."
                  className="w-full p-3 text-xs font-mono border border-[#CBD5E1] rounded-lg focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#334155] mb-1">
                  Ghi chú không nhạy cảm
                </label>
                <textarea
                  rows={3}
                  value={draft.notes}
                  onChange={(e) => updateField("notes", e.target.value)}
                  className="w-full p-3 text-sm border border-[#CBD5E1] rounded-lg focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-[#E2E8F0] bg-[#F8FAFC] flex items-center justify-between gap-3">
          <div>
            {!confirmDelete ? (
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#DC2626] hover:text-[#991B1B] cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Xóa hồ sơ
              </button>
            ) : (
              <div className="flex items-center gap-2 text-xs">
                <span className="text-[#991B1B] font-medium">Chắc chắn xóa?</span>
                <button
                  type="button"
                  onClick={() => onDelete(draft.project_id)}
                  className="px-2.5 py-1 bg-[#DC2626] text-white rounded-md font-medium cursor-pointer"
                >
                  Xóa ngay
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDelete(false)}
                  className="px-2.5 py-1 border border-[#CBD5E1] rounded-md text-[#334155] cursor-pointer"
                >
                  Hủy
                </button>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            {saveSuccess && (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[#16A34A]">
                <Check className="w-3.5 h-3.5" />
                Đã lưu
              </span>
            )}
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-[#475569] border border-[#CBD5E1] bg-white rounded-lg hover:bg-[#F1F5F9] cursor-pointer"
            >
              Đóng
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="px-4 py-2 text-xs font-medium text-white bg-[#1D4ED8] rounded-lg hover:bg-[#1E3A8A] cursor-pointer"
            >
              Lưu thay đổi
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
