import {
  AiBuilder,
  ProjectCategory,
  ProjectRecord,
  ProjectStatus,
  STATUS_COLORS,
  STATUS_LABELS,
} from "../types";

export const isKnown = (value: string | undefined | null): boolean => {
  if (!value) return false;
  const trimmed = value.trim();
  return trimmed.length > 0 && trimmed.toUpperCase() !== "UNKNOWN";
};

export interface PortfolioStats {
  total: number;
  inProgressOrTesting: number;
  active: number;
  paused: number;
  needsReview: number;
  archivedOrRetired: number;
  plannedOrIdea: number;
  unconfirmedCount: number;
  missingSourceCount: number;
  missingBackupCount: number;
  missingVaultCount: number;
  missingNextActionCount: number;
  missingProdUrlForActiveCount: number;
  overdueReviewCount: number;
  totalMonthlyCostUsd: number;
  recurringCostProjectsCount: number;
  coverage: {
    confirmedPct: number;
    sourcePct: number;
    backupPct: number;
    vaultPct: number;
    nextActionPct: number;
    builderKnownPct: number;
  };
  byStatus: { status: ProjectStatus; label: string; count: number; color: string }[];
  byCategory: { category: string; count: number }[];
  byBuilder: { builder: string; count: number }[];
  alertProjects: {
    project_id: string;
    project_name: string;
    issues: string[];
  }[];
  potentialDuplicateGroups: {
    keyword: string;
    projects: { project_id: string; project_name: string }[];
  }[];
}

export function computePortfolioStats(projects: ProjectRecord[]): PortfolioStats {
  const total = projects.length;
  const todayStr = new Date().toISOString().slice(0, 10);

  const openProjects = projects.filter(
    (p) => p.status !== ProjectStatus.ARCHIVED && p.status !== ProjectStatus.RETIRED
  );

  const inProgressOrTesting = projects.filter(
    (p) => p.status === ProjectStatus.IN_PROGRESS || p.status === ProjectStatus.TESTING
  ).length;
  const active = projects.filter((p) => p.status === ProjectStatus.ACTIVE).length;
  const paused = projects.filter((p) => p.status === ProjectStatus.PAUSED).length;
  const needsReview = projects.filter((p) => p.status === ProjectStatus.NEEDS_REVIEW).length;
  const archivedOrRetired = projects.filter(
    (p) => p.status === ProjectStatus.ARCHIVED || p.status === ProjectStatus.RETIRED
  ).length;
  const plannedOrIdea = projects.filter(
    (p) => p.status === ProjectStatus.IDEA || p.status === ProjectStatus.PLANNED
  ).length;

  const unconfirmedCount = projects.filter((p) => !p.confirmed).length;
  const missingSourceCount = openProjects.filter((p) => !isKnown(p.source_location)).length;
  const missingBackupCount = openProjects.filter((p) => !isKnown(p.backup_location)).length;
  const missingVaultCount = openProjects.filter((p) => !isKnown(p.vault_reference)).length;
  const missingNextActionCount = openProjects.filter((p) => !isKnown(p.next_action)).length;
  const missingProdUrlForActiveCount = projects.filter(
    (p) => p.status === ProjectStatus.ACTIVE && !isKnown(p.deployment_url)
  ).length;
  const overdueReviewCount = openProjects.filter(
    (p) => isKnown(p.next_review_at) && p.next_review_at < todayStr
  ).length;

  const totalMonthlyCostUsd = projects.reduce((sum, p) => sum + (Number(p.monthly_cost_usd) || 0), 0);
  const recurringCostProjectsCount = projects.filter((p) => (Number(p.monthly_cost_usd) || 0) > 0).length;

  const pct = (num: number, denom: number) => (denom === 0 ? 0 : Math.round((num / denom) * 100));

  const confirmedCount = projects.filter((p) => p.confirmed).length;
  const sourcePresentCount = openProjects.filter((p) => isKnown(p.source_location)).length;
  const backupPresentCount = openProjects.filter((p) => isKnown(p.backup_location)).length;
  const vaultPresentCount = openProjects.filter((p) => isKnown(p.vault_reference)).length;
  const nextActionPresentCount = openProjects.filter((p) => isKnown(p.next_action)).length;
  const builderKnownCount = projects.filter((p) => p.ai_builder !== AiBuilder.UNKNOWN).length;

  const statusOrder: ProjectStatus[] = [
    ProjectStatus.ACTIVE,
    ProjectStatus.IN_PROGRESS,
    ProjectStatus.TESTING,
    ProjectStatus.NEEDS_REVIEW,
    ProjectStatus.PLANNED,
    ProjectStatus.IDEA,
    ProjectStatus.PAUSED,
    ProjectStatus.ARCHIVED,
    ProjectStatus.RETIRED,
  ];
  const byStatus = statusOrder
    .map((status) => ({
      status,
      label: STATUS_LABELS[status],
      count: projects.filter((p) => p.status === status).length,
      color: STATUS_COLORS[status],
    }))
    .filter((entry) => entry.count > 0);

  const catCounts = new Map<string, number>();
  Object.values(ProjectCategory).forEach((c) => catCounts.set(c, 0));
  projects.forEach((p) => {
    catCounts.set(p.category, (catCounts.get(p.category) ?? 0) + 1);
  });
  const byCategory = Array.from(catCounts.entries())
    .filter(([, count]) => count > 0)
    .map(([category, count]) => ({ category: category === "UNKNOWN" ? "Chưa rõ" : category, count }))
    .sort((a, b) => b.count - a.count);

  const builderCounts = new Map<string, number>();
  projects.forEach((p) => {
    const label = p.ai_builder === AiBuilder.UNKNOWN ? "Chưa rõ (UNKNOWN)" : p.ai_builder;
    builderCounts.set(label, (builderCounts.get(label) ?? 0) + 1);
  });
  const byBuilder = Array.from(builderCounts.entries())
    .map(([builder, count]) => ({ builder, count }))
    .sort((a, b) => b.count - a.count);

  const alertProjects = openProjects
    .map((p) => {
      const issues: string[] = [];
      if (!p.confirmed) issues.push("Chưa xác nhận hồ sơ");
      if (!isKnown(p.source_location)) issues.push("Thiếu mã nguồn");
      if (!isKnown(p.backup_location)) issues.push("Chưa có backup");
      if (!isKnown(p.vault_reference)) issues.push("Thiếu vault reference");
      if (!isKnown(p.next_action)) issues.push("Thiếu next action");
      if (p.status === ProjectStatus.ACTIVE && !isKnown(p.deployment_url)) {
        issues.push("Đang chạy nhưng thiếu URL production");
      }
      if (isKnown(p.next_review_at) && p.next_review_at < todayStr) {
        issues.push(`Quá hạn rà soát (${p.next_review_at})`);
      }
      return {
        project_id: p.project_id,
        project_name: p.project_name,
        issues,
      };
    })
    .filter((item) => item.issues.length > 0);

  // Simple duplicate detection by shared meaningful word tokens in project_name
  const stopWords = new Set(["app", "v1", "v2", "v3", "v4", "auto", "desk", "tool", "pro", "ai", "my"]);
  const tokenMap = new Map<string, { project_id: string; project_name: string }[]>();
  openProjects.forEach((p) => {
    const words = p.project_name
      .toLowerCase()
      .replace(/[^a-z0-9à-ỹ\s]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length >= 3 && !stopWords.has(w));
    const uniqueWords = Array.from(new Set(words));
    uniqueWords.forEach((w) => {
      const arr = tokenMap.get(w) ?? [];
      arr.push({ project_id: p.project_id, project_name: p.project_name });
      tokenMap.set(w, arr);
    });
  });

  const potentialDuplicateGroups = Array.from(tokenMap.entries())
    .filter(([, arr]) => arr.length >= 2)
    .map(([keyword, list]) => ({ keyword: keyword.toUpperCase(), projects: list }))
    .slice(0, 5);

  return {
    total,
    inProgressOrTesting,
    active,
    paused,
    needsReview,
    archivedOrRetired,
    plannedOrIdea,
    unconfirmedCount,
    missingSourceCount,
    missingBackupCount,
    missingVaultCount,
    missingNextActionCount,
    missingProdUrlForActiveCount,
    overdueReviewCount,
    totalMonthlyCostUsd,
    recurringCostProjectsCount,
    coverage: {
      confirmedPct: pct(confirmedCount, total),
      sourcePct: pct(sourcePresentCount, openProjects.length),
      backupPct: pct(backupPresentCount, openProjects.length),
      vaultPct: pct(vaultPresentCount, openProjects.length),
      nextActionPct: pct(nextActionPresentCount, openProjects.length),
      builderKnownPct: pct(builderKnownCount, total),
    },
    byStatus,
    byCategory,
    byBuilder,
    alertProjects,
    potentialDuplicateGroups,
  };
}

export function detectSecretLikeText(text: string): string | null {
  if (!text) return null;
  const patterns: { regex: RegExp; reason: string }[] = [
    { regex: /\bsk-[a-zA-Z0-9_-]{16,}\b/, reason: "Phát hiện chuỗi giống API key (sk-...)." },
    { regex: /\bAIza[0-9A-Za-z_-]{20,}\b/, reason: "Phát hiện chuỗi giống Google API key (AIza...)." },
    { regex: /\bghp_[a-zA-Z0-9]{20,}\b/, reason: "Phát hiện chuỗi giống GitHub token (ghp_...)." },
    { regex: /\b(password|mat khau|mật khẩu)\s*[:=]\s*\S+/i, reason: "Không được lưu mật khẩu dạng văn bản thuần (SOP-04)." },
    { regex: /-----BEGIN [A-Z ]*PRIVATE KEY-----/, reason: "Phát hiện khóa riêng tư (private key)." },
  ];
  for (const p of patterns) {
    if (p.regex.test(text)) return p.reason;
  }
  return null;
}

export function generateNextProjectId(existing: ProjectRecord[]): string {
  const year = new Date().getFullYear();
  const maxNum = existing.reduce((max, p) => {
    const match = p.project_id.match(/(\d+)$/);
    const n = match ? Number(match[1]) : 0;
    return n > max ? n : max;
  }, 0);
  return `APP-${year}-${String(maxNum + 1).padStart(4, "0")}`;
}
