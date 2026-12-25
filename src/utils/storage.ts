import { ProjectRecord, STATUS_LABELS } from "../types";
import { computePortfolioStats } from "./stats";

const STORAGE_KEY = "aipmcc_projects_v1";

export function loadProjects(fallback: ProjectRecord[]): ProjectRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return fallback;
    return parsed as ProjectRecord[];
  } catch {
    return fallback;
  }
}

export function saveProjects(projects: ProjectRecord[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  } catch {
    // Ignore quota errors gracefully
  }
}

export function exportProjectsAsJson(projects: ProjectRecord[]): void {
  const payload = {
    schema: "AIPMCC-V1",
    exported_at: new Date().toISOString(),
    project_count: projects.length,
    projects,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
  triggerDownload(blob, `aipmcc-backup-${new Date().toISOString().slice(0, 10)}.json`);
}

export function exportProjectsAsMarkdown(projects: ProjectRecord[]): void {
  const stats = computePortfolioStats(projects);
  const lines: string[] = [
    "# Báo cáo thống kê AI Project Memory & Control Center (AIPMCC)",
    "",
    `Ngày xuất: ${new Date().toLocaleDateString("vi-VN")}`,
    "",
    "## 1. Thống kê tổng quan",
    `- Tổng số ứng dụng: ${stats.total}`,
    `- Đang hoạt động: ${stats.active}`,
    `- Đang xây dựng / kiểm thử: ${stats.inProgressOrTesting}`,
    `- Cần xác minh: ${stats.needsReview}`,
    `- Chưa xác nhận hồ sơ: ${stats.unconfirmedCount}`,
    `- Thiếu vị trí mã nguồn: ${stats.missingSourceCount}`,
    `- Chưa có backup: ${stats.missingBackupCount}`,
    `- Thiếu vault reference: ${stats.missingVaultCount}`,
    `- Tổng chi phí định kỳ: $${stats.totalMonthlyCostUsd.toFixed(2)} / tháng`,
    "",
    "## 2. Danh mục dự án",
    "",
    "| Mã | Tên dự án | Trạng thái | Phân loại | AI Builder | Phiên bản | Nguồn mã | Backup | Vault Ref | Next Action |",
    "| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |",
  ];

  for (const p of projects) {
    const esc = (v: string) => (v || "UNKNOWN").replace(/\|/g, "\\|").replace(/\n/g, " ");
    lines.push(
      `| ${esc(p.project_id)} | ${esc(p.project_name)} | ${esc(STATUS_LABELS[p.status])} | ${esc(p.category)} | ${esc(p.ai_builder)} | ${esc(p.current_version)} | ${esc(p.source_location)} | ${esc(p.backup_location)} | ${esc(p.vault_reference)} | ${esc(p.next_action)} |`
    );
  }

  lines.push(
    "",
    "> Lưu ý bảo mật (SOP-04): Không lưu mật khẩu, API key, access token hoặc recovery code dạng văn bản thuần trong tệp này."
  );

  const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
  triggerDownload(blob, `aipmcc-report-${new Date().toISOString().slice(0, 10)}.md`);
}

function triggerDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function parseImportedJson(raw: string): { projects: ProjectRecord[]; error?: string } {
  try {
    const parsed = JSON.parse(raw);
    const list = Array.isArray(parsed) ? parsed : Array.isArray(parsed?.projects) ? parsed.projects : null;
    if (!list) {
      return { projects: [], error: "Tệp JSON không hợp lệ (cần mảng dự án hoặc đối tượng có trường 'projects')." };
    }
    const valid = list.filter(
      (item: unknown): item is ProjectRecord =>
        typeof item === "object" &&
        item !== null &&
        typeof (item as ProjectRecord).project_id === "string" &&
        typeof (item as ProjectRecord).project_name === "string"
    );
    if (valid.length === 0) {
      return { projects: [], error: "Không tìm thấy hồ sơ dự án hợp lệ nào trong tệp." };
    }
    return { projects: valid };
  } catch {
    return { projects: [], error: "Không thể đọc cú pháp JSON. Vui lòng kiểm tra lại tệp sao lưu." };
  }
}
