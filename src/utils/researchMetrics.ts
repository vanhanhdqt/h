import { AiBuilder, ProjectRecord, ProjectStatus } from "../types";
import { isKnown, PortfolioStats } from "./stats";

const TRIALS_STORAGE_KEY = "aipmcc_recall_trials_v1";

export interface RecallTrial {
  id: string;
  timestamp: string;
  prompt_goal: string;
  target_project_id: string;
  selected_project_id: string;
  correct: boolean;
  elapsed_seconds: number;
}

export interface RiskPoint {
  project_id: string;
  project_name: string;
  status: ProjectStatus;
  missingFields: number;
  riskScore: number;
  daysSinceUpdate: number;
  missingLabels: string[];
}

export interface EmpiricalMetrics {
  openCount: number;
  activeCount: number;
  nonShippedCount: number;
  shippingRatioPct: number;
  orphanRiskCount: number;
  orphanRiskPct: number;
  contextLossExposurePct: number;
  accessLossExposurePct: number;
  maintenanceLossExposurePct: number;
  duplicateExposurePct: number;
  avgMissingFieldsPerProject: number;
  totalSessionsLogged: number;
  totalVersionsLogged: number;
  riskPoints: RiskPoint[];
}

export interface TrialSummary {
  totalTrials: number;
  accuracyPct: number;
  avgSeconds: number;
  medianSeconds: number;
  withinTargetPct: number; // <= 30s per KPI target in Section 10
}

export function loadRecallTrials(): RecallTrial[] {
  try {
    const raw = window.localStorage.getItem(TRIALS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as RecallTrial[]) : [];
  } catch {
    return [];
  }
}

export function saveRecallTrials(trials: RecallTrial[]): void {
  try {
    window.localStorage.setItem(TRIALS_STORAGE_KEY, JSON.stringify(trials));
  } catch {
    // Ignore storage quota errors
  }
}

export function computeTrialSummary(trials: RecallTrial[]): TrialSummary {
  if (trials.length === 0) {
    return { totalTrials: 0, accuracyPct: 0, avgSeconds: 0, medianSeconds: 0, withinTargetPct: 0 };
  }
  const correctCount = trials.filter((t) => t.correct).length;
  const times = trials.map((t) => t.elapsed_seconds).sort((a, b) => a - b);
  const sum = times.reduce((a, b) => a + b, 0);
  const mid = Math.floor(times.length / 2);
  const median =
    times.length % 2 === 0 ? (times[mid - 1] + times[mid]) / 2 : times[mid];
  const within30 = trials.filter((t) => t.elapsed_seconds <= 30 && t.correct).length;

  return {
    totalTrials: trials.length,
    accuracyPct: Math.round((correctCount / trials.length) * 100),
    avgSeconds: Number((sum / trials.length).toFixed(1)),
    medianSeconds: Number(median.toFixed(1)),
    withinTargetPct: Math.round((within30 / trials.length) * 100),
  };
}

export function computeEmpiricalMetrics(
  projects: ProjectRecord[],
  stats: PortfolioStats
): EmpiricalMetrics {
  const openProjects = projects.filter(
    (p) => p.status !== ProjectStatus.ARCHIVED && p.status !== ProjectStatus.RETIRED
  );
  const openCount = openProjects.length;
  const activeCount = openProjects.filter((p) => p.status === ProjectStatus.ACTIVE).length;
  const nonShippedCount = openCount - activeCount;

  const pct = (n: number, d: number) => (d === 0 ? 0 : Math.round((n / d) * 100));

  const todayMs = Date.now();
  const duplicateIds = new Set<string>();
  stats.potentialDuplicateGroups.forEach((g) =>
    g.projects.forEach((p) => duplicateIds.add(p.project_id))
  );

  const riskPoints: RiskPoint[] = openProjects.map((p) => {
    const missingLabels: string[] = [];
    if (!p.confirmed) missingLabels.push("Chưa xác nhận");
    if (!isKnown(p.source_location)) missingLabels.push("Mã nguồn");
    if (!isKnown(p.backup_location)) missingLabels.push("Backup");
    if (!isKnown(p.vault_reference)) missingLabels.push("Vault Ref");
    if (p.ai_builder === AiBuilder.UNKNOWN) missingLabels.push("AI Builder");
    if (!isKnown(p.next_action)) missingLabels.push("Next Action");

    const updatedMs = Date.parse(p.last_updated_at || p.created_at);
    const daysSinceUpdate = Number.isNaN(updatedMs)
      ? 0
      : Math.max(0, Math.round((todayMs - updatedMs) / 86400000));

    // Operational exposure count (transparent, additive — no arbitrary black-box score)
    let riskScore = missingLabels.length;
    if (duplicateIds.has(p.project_id)) riskScore += 1;
    if (p.status === ProjectStatus.NEEDS_REVIEW) riskScore += 1;
    if (isKnown(p.known_issues)) riskScore += 1;

    return {
      project_id: p.project_id,
      project_name: p.project_name,
      status: p.status,
      missingFields: missingLabels.length,
      riskScore,
      daysSinceUpdate,
      missingLabels,
    };
  });

  const orphanRiskCount = openProjects.filter(
    (p) =>
      (!p.confirmed || p.status === ProjectStatus.NEEDS_REVIEW || p.status === ProjectStatus.PAUSED) &&
      !isKnown(p.source_location)
  ).length;

  const contextLossCount = openProjects.filter(
    (p) => (p.sessions?.length ?? 0) === 0 || p.ai_builder === AiBuilder.UNKNOWN
  ).length;

  const accessLossCount = openProjects.filter(
    (p) => !isKnown(p.vault_reference) || (p.status === ProjectStatus.ACTIVE && !isKnown(p.deployment_url))
  ).length;

  const maintenanceLossCount = openProjects.filter(
    (p) => !isKnown(p.backup_location) || (p.tech_stack?.length ?? 0) === 0
  ).length;

  const totalMissing = riskPoints.reduce((acc, r) => acc + r.missingFields, 0);
  const totalSessionsLogged = projects.reduce((acc, p) => acc + (p.sessions?.length ?? 0), 0);
  const totalVersionsLogged = projects.reduce((acc, p) => acc + (p.versions?.length ?? 0), 0);

  return {
    openCount,
    activeCount,
    nonShippedCount,
    shippingRatioPct: pct(activeCount, openCount),
    orphanRiskCount,
    orphanRiskPct: pct(orphanRiskCount, openCount),
    contextLossExposurePct: pct(contextLossCount, openCount),
    accessLossExposurePct: pct(accessLossCount, openCount),
    maintenanceLossExposurePct: pct(maintenanceLossCount, openCount),
    duplicateExposurePct: pct(duplicateIds.size, openCount),
    avgMissingFieldsPerProject:
      openCount === 0 ? 0 : Number((totalMissing / openCount).toFixed(1)),
    totalSessionsLogged,
    totalVersionsLogged,
    riskPoints,
  };
}

function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

const csvCell = (value: unknown): string => {
  const str = String(value ?? "");
  return `"${str.replace(/"/g, '""')}"`;
};

export function exportProjectsDatasetCsv(
  projects: ProjectRecord[],
  empirical: EmpiricalMetrics
): void {
  const riskMap = new Map(empirical.riskPoints.map((r) => [r.project_id, r]));
  const headers = [
    "project_id",
    "category",
    "ai_builder",
    "status",
    "confirmed",
    "has_source_location",
    "has_deployment_url",
    "has_backup_location",
    "has_vault_reference",
    "has_next_action",
    "missing_fields_count",
    "tech_stack_count",
    "sessions_count",
    "versions_count",
    "monthly_cost_usd",
    "days_since_update",
    "created_at",
    "last_updated_at",
  ];

  const rows = projects.map((p) => {
    const risk = riskMap.get(p.project_id);
    return [
      p.project_id,
      p.category,
      p.ai_builder,
      p.status,
      p.confirmed ? 1 : 0,
      isKnown(p.source_location) ? 1 : 0,
      isKnown(p.deployment_url) ? 1 : 0,
      isKnown(p.backup_location) ? 1 : 0,
      isKnown(p.vault_reference) ? 1 : 0,
      isKnown(p.next_action) ? 1 : 0,
      risk?.missingFields ?? 0,
      p.tech_stack?.length ?? 0,
      p.sessions?.length ?? 0,
      p.versions?.length ?? 0,
      Number(p.monthly_cost_usd) || 0,
      risk?.daysSinceUpdate ?? 0,
      p.created_at,
      p.last_updated_at,
    ]
      .map(csvCell)
      .join(",");
  });

  const csv = "\uFEFF" + [headers.join(","), ...rows].join("\n");
  downloadBlob(
    new Blob([csv], { type: "text/csv;charset=utf-8" }),
    `aipmcc-research-dataset-${new Date().toISOString().slice(0, 10)}.csv`
  );
}

export function exportRecallTrialsCsv(trials: RecallTrial[]): void {
  const headers = [
    "trial_id",
    "timestamp",
    "target_project_id",
    "selected_project_id",
    "correct",
    "elapsed_seconds",
    "within_30s_target",
  ];
  const rows = trials.map((t) =>
    [
      t.id,
      t.timestamp,
      t.target_project_id,
      t.selected_project_id,
      t.correct ? 1 : 0,
      t.elapsed_seconds,
      t.correct && t.elapsed_seconds <= 30 ? 1 : 0,
    ]
      .map(csvCell)
      .join(",")
  );
  const csv = "\uFEFF" + [headers.join(","), ...rows].join("\n");
  downloadBlob(
    new Blob([csv], { type: "text/csv;charset=utf-8" }),
    `aipmcc-recall-trials-${new Date().toISOString().slice(0, 10)}.csv`
  );
}

export function exportResearchSummaryMd(
  empirical: EmpiricalMetrics,
  trialSummary: TrialSummary,
  aiReport: string | null
): void {
  const lines = [
    "# Báo cáo thực nghiệm nghiên cứu AI App Overload (AIPMCC)",
    "",
    `Ngày xuất: ${new Date().toLocaleDateString("vi-VN")}`,
    "",
    "## 1. Số liệu thực đo trên danh mục cá nhân",
    `- Tổng dự án đang mở: ${empirical.openCount}`,
    `- Đang hoạt động (shipped): ${empirical.activeCount} (${empirical.shippingRatioPct}%)`,
    `- Chưa phát hành / đang xác minh: ${empirical.nonShippedCount}`,
    `- Nguy cơ dự án mồ côi (chưa xác nhận/tạm dừng + thiếu nguồn mã): ${empirical.orphanRiskCount} (${empirical.orphanRiskPct}%)`,
    `- Phơi nhiễm mất ngữ cảnh (chưa có phiên log hoặc chưa rõ AI Builder): ${empirical.contextLossExposurePct}%`,
    `- Phơi nhiễm mất quyền truy cập (thiếu vault ref hoặc URL prod): ${empirical.accessLossExposurePct}%`,
    `- Phơi nhiễm khó bảo trì (thiếu backup hoặc chưa rõ tech stack): ${empirical.maintenanceLossExposurePct}%`,
    `- Dự án nghi trùng lặp từ khóa: ${empirical.duplicateExposurePct}%`,
    `- Trung bình số trường bắt buộc bị thiếu / dự án: ${empirical.avgMissingFieldsPerProject}/6`,
    `- Tổng phiên làm việc đã ghi nhận: ${empirical.totalSessionsLogged}`,
    `- Tổng bản ghi phiên bản: ${empirical.totalVersionsLogged}`,
    "",
    "## 2. Kết quả thử nghiệm Recall Time Benchmark (Mục tiêu KPI: ≤ 30 giây)",
    `- Số lượt thử nghiệm đã đo: ${trialSummary.totalTrials}`,
    trialSummary.totalTrials > 0
      ? `- Độ chính xác: ${trialSummary.accuracyPct}% | Trung bình: ${trialSummary.avgSeconds}s | Trung vị: ${trialSummary.medianSeconds}s | Đạt ≤30s: ${trialSummary.withinTargetPct}%`
      : "- Chưa có lượt thử nghiệm thực tế nào được ghi nhận.",
  ];

  if (aiReport) {
    lines.push("", "## 3. Tổng hợp phân tích", "", aiReport);
  }

  lines.push(
    "",
    "## 4. Lưu ý phương pháp luận",
    "- Dữ liệu trên chỉ phản ánh danh mục cục bộ của người dùng, không đại diện cho toàn bộ người dùng AI.",
    "- Các tệp CSV xuất kèm đã loại bỏ ghi chú dài và tuyệt đối không chứa bí mật xác thực (SOP-04)."
  );

  downloadBlob(
    new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" }),
    `aipmcc-research-report-${new Date().toISOString().slice(0, 10)}.md`
  );
}
