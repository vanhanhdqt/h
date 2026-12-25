import React, { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AlertTriangle, ArrowRight, CheckCircle2, Copy } from "lucide-react";
import { KPI_TARGETS } from "../data/researchData";
import { AppView, ProjectRecord } from "../types";
import { PortfolioStats } from "../utils/stats";

interface DashboardViewProps {
  projects: ProjectRecord[];
  stats: PortfolioStats;
  onSelectProject: (project: ProjectRecord) => void;
  onNavigate: (view: AppView) => void;
  onFilterProjects: (preset: "all" | "unconfirmed" | "no_backup" | "no_source" | "needs_review") => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  projects,
  stats,
  onSelectProject,
  onNavigate,
  onFilterProjects,
}) => {
  const [distributionMode, setDistributionMode] = useState<"category" | "builder">("category");

  const coverageMap: Record<string, number> = {
    confirmed: stats.coverage.confirmedPct,
    source: stats.coverage.sourcePct,
    backup: stats.coverage.backupPct,
    vault: stats.coverage.vaultPct,
    next_action: stats.coverage.nextActionPct,
  };

  const chartData =
    distributionMode === "category"
      ? stats.byCategory.map((item) => ({ name: item.category, count: item.count }))
      : stats.byBuilder.map((item) => ({ name: item.builder, count: item.count }));

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#0F172A]">
            Tổng quan thống kê danh mục AI
          </h1>
          <p className="mt-1 text-sm text-[#475569]">
            Theo dõi mức độ hoàn thiện hồ sơ, rủi ro thất thoát và chỉ số KPI theo SOP quản trị ứng dụng.
          </p>
        </div>
        <button
          onClick={() => onNavigate(AppView.RESEARCH)}
          className="inline-flex items-center gap-1.5 self-start text-sm font-medium text-[#1D4ED8] hover:text-[#1E3A8A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Xem thống kê nghiên cứu
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Row 1: Single-elevation 4-column metric strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 bg-white border border-[#E2E8F0] rounded-xl divide-y lg:divide-y-0 lg:divide-x divide-[#E2E8F0]">
        <button
          onClick={() => onFilterProjects("all")}
          className="p-5 text-left hover:bg-[#F8FAFC] transition-colors cursor-pointer rounded-tl-xl lg:rounded-l-xl"
        >
          <div className="text-xs font-medium text-[#64748B]">Tổng số ứng dụng</div>
          <div className="mt-2 font-mono text-3xl font-semibold tabular-nums text-[#0F172A]">
            {stats.total}
          </div>
          <div className="mt-1.5 text-xs text-[#64748B] tabular-nums">
            {stats.active} hoạt động · {stats.inProgressOrTesting} đang làm
          </div>
        </button>

        <button
          onClick={() => onFilterProjects("unconfirmed")}
          className="p-5 text-left hover:bg-[#F8FAFC] transition-colors cursor-pointer rounded-tr-xl lg:rounded-none"
        >
          <div className="text-xs font-medium text-[#64748B]">Chưa xác nhận hồ sơ</div>
          <div
            className={`mt-2 font-mono text-3xl font-semibold tabular-nums ${
              stats.unconfirmedCount > 0 ? "text-[#D97706]" : "text-[#16A34A]"
            }`}
          >
            {stats.unconfirmedCount}
          </div>
          <div className="mt-1.5 text-xs text-[#64748B] tabular-nums">
            {stats.needsReview} dự án cần xác minh
          </div>
        </button>

        <button
          onClick={() => onFilterProjects("no_backup")}
          className="p-5 text-left hover:bg-[#F8FAFC] transition-colors cursor-pointer rounded-bl-xl lg:rounded-none"
        >
          <div className="text-xs font-medium text-[#64748B]">Thiếu backup / mã nguồn</div>
          <div
            className={`mt-2 font-mono text-3xl font-semibold tabular-nums ${
              stats.missingBackupCount > 0 || stats.missingSourceCount > 0
                ? "text-[#DC2626]"
                : "text-[#16A34A]"
            }`}
          >
            {stats.missingBackupCount}
            <span className="text-lg font-normal text-[#94A3B8]"> / {stats.missingSourceCount}</span>
          </div>
          <div className="mt-1.5 text-xs text-[#64748B] tabular-nums">
            {stats.missingVaultCount} thiếu vault reference
          </div>
        </button>

        <div className="p-5 text-left rounded-br-xl lg:rounded-r-xl">
          <div className="text-xs font-medium text-[#64748B]">Chi phí định kỳ / tháng</div>
          <div className="mt-2 font-mono text-3xl font-semibold tabular-nums text-[#0F172A]">
            ${stats.totalMonthlyCostUsd.toFixed(0)}
          </div>
          <div className="mt-1.5 text-xs text-[#64748B] tabular-nums">
            {stats.recurringCostProjectsCount} dự án có phí · {stats.overdueReviewCount} quá hạn rà soát
          </div>
        </div>
      </div>

      {/* Row 2: Status chart + KPI target progress */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-xl p-6 flex flex-col">
          <div className="flex items-center justify-between gap-4 mb-5">
            <div>
              <h2 className="text-base font-semibold text-[#0F172A]">Phân bổ theo trạng thái</h2>
              <p className="text-xs text-[#64748B] mt-0.5">
                Thống kê trực tiếp từ danh mục hiện hành ({stats.total} hồ sơ)
              </p>
            </div>
            <span className="text-xs font-mono text-[#64748B] tabular-nums">
              Đơn vị: dự án
            </span>
          </div>

          {stats.byStatus.length === 0 ? (
            <div className="flex-1 flex items-center justify-center py-12 text-sm text-[#64748B]">
              Chưa có dữ liệu dự án.
            </div>
          ) : (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.byStatus} margin={{ top: 8, right: 12, left: -16, bottom: 8 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis
                    dataKey="label"
                    tick={{ fill: "#475569", fontSize: 12 }}
                    axisLine={{ stroke: "#E2E8F0" }}
                    tickLine={false}
                  />
                  <YAxis
                    allowDecimals={false}
                    tick={{ fill: "#64748B", fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: "#F1F5F9" }}
                    contentStyle={{
                      backgroundColor: "#FFFFFF",
                      border: "1px solid #E2E8F0",
                      borderRadius: "8px",
                      fontSize: "12px",
                    }}
                    formatter={(value: unknown) => [`${String(value)} dự án`, "Số lượng"]}
                  />
                  <Bar dataKey="count" radius={[6, 6, 0, 0]} maxBarSize={56}>
                    {stats.byStatus.map((entry) => (
                      <Cell key={entry.status} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-xl p-6 flex flex-col">
          <div className="mb-5">
            <h2 className="text-base font-semibold text-[#0F172A]">Mức đạt KPI theo SOP</h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              So sánh hiện trạng danh mục với mục tiêu đề xuất tại Mục 10
            </p>
          </div>

          <div className="space-y-4 flex-1 flex flex-col justify-center">
            {KPI_TARGETS.map((kpi) => {
              const current = coverageMap[kpi.id] ?? 0;
              const isMet = current >= kpi.targetPercent;
              const barColor = isMet
                ? "#16A34A"
                : current >= 50
                  ? "#D97706"
                  : "#DC2626";
              return (
                <div key={kpi.id} className="space-y-1.5">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-sm font-medium text-[#0F172A]">{kpi.name}</span>
                    <span className="font-mono text-xs tabular-nums text-[#475569] whitespace-nowrap shrink-0">
                      <span
                        className={
                          isMet ? "text-[#16A34A] font-semibold" : "text-[#0F172A] font-semibold"
                        }
                      >
                        {current}%
                      </span>{" "}
                      / mục tiêu {kpi.targetLabel}
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-[#F1F5F9] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${Math.min(100, current)}%`, backgroundColor: barColor }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Row 3: Category/AI Builder breakdown + Operational Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-xl p-6 flex flex-col">
          <div className="flex items-center justify-between gap-3 mb-5">
            <h2 className="text-base font-semibold text-[#0F172A]">Phân tích cơ cấu</h2>
            <div className="inline-flex items-center gap-1 p-1 bg-[#F1F5F9] rounded-lg">
              <button
                onClick={() => setDistributionMode("category")}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  distributionMode === "category"
                    ? "bg-white text-[#0F172A] shadow-xs"
                    : "text-[#64748B] hover:text-[#0F172A]"
                }`}
              >
                Loại app
              </button>
              <button
                onClick={() => setDistributionMode("builder")}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  distributionMode === "builder"
                    ? "bg-white text-[#0F172A] shadow-xs"
                    : "text-[#64748B] hover:text-[#0F172A]"
                }`}
              >
                AI Builder
              </button>
            </div>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                layout="vertical"
                margin={{ top: 4, right: 16, left: 12, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" horizontal={false} />
                <XAxis
                  type="number"
                  allowDecimals={false}
                  tick={{ fill: "#64748B", fontSize: 12 }}
                  axisLine={{ stroke: "#E2E8F0" }}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={120}
                  tick={{ fill: "#334155", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: "#F8FAFC" }}
                  contentStyle={{
                    backgroundColor: "#FFFFFF",
                    border: "1px solid #E2E8F0",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                  formatter={(value: unknown) => [`${String(value)} dự án`, "Số lượng"]}
                />
                <Bar dataKey="count" fill="#1D4ED8" radius={[0, 6, 6, 0]} maxBarSize={28} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-3 text-xs text-[#64748B]">
            Tỷ lệ đã xác định công cụ AI tạo app:{" "}
            <span className="font-mono font-medium text-[#0F172A] tabular-nums">
              {stats.coverage.builderKnownPct}%
            </span>
          </p>
        </div>

        <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-xl p-6 flex flex-col">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <h2 className="text-base font-semibold text-[#0F172A]">
                Cảnh báo hồ sơ cần xử lý
              </h2>
              <p className="text-xs text-[#64748B] mt-0.5">
                Phát hiện tự động các mục UNKNOWN, thiếu backup, thiếu mã nguồn hoặc nghi trùng lặp
              </p>
            </div>
            <span className="font-mono text-xs tabular-nums text-[#64748B] whitespace-nowrap shrink-0">
              {stats.alertProjects.length} / {stats.total} dự án
            </span>
          </div>

          {stats.potentialDuplicateGroups.length > 0 && (
            <div className="mb-4 p-3.5 rounded-lg bg-[#FFFBEB] border border-[#FDE68A] text-xs text-[#92400E] flex items-start gap-2.5">
              <Copy className="w-4 h-4 shrink-0 mt-0.5 text-[#D97706]" />
              <div>
                <span className="font-semibold">Cảnh báo nghi trùng lặp (SOP-01): </span>
                {stats.potentialDuplicateGroups.map((group, idx) => (
                  <span key={group.keyword}>
                    {idx > 0 ? "; " : ""}
                    Từ khóa <span className="font-mono font-semibold">{group.keyword}</span> xuất hiện ở{" "}
                    {group.projects.map((p) => `${p.project_id} (${p.project_name})`).join(" và ")}
                  </span>
                ))}
                . Hãy kiểm tra để tránh vòng xoáy tạo lại.
              </div>
            </div>
          )}

          {stats.alertProjects.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center py-8 text-center">
              <CheckCircle2 className="w-7 h-7 text-[#16A34A] mb-2" />
              <div className="text-sm font-medium text-[#0F172A]">
                Tất cả hồ sơ đang mở đều đạt chuẩn tối thiểu
              </div>
              <p className="text-xs text-[#64748B] mt-1">
                Không có dự án nào thiếu mã nguồn, backup, vault reference hoặc next action.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#E2E8F0] overflow-y-auto max-h-64">
              {stats.alertProjects.map((alert) => {
                const target = projects.find((p) => p.project_id === alert.project_id);
                return (
                  <button
                    key={alert.project_id}
                    onClick={() => target && onSelectProject(target)}
                    className="w-full py-3 flex items-start justify-between gap-4 text-left hover:bg-[#F8FAFC] px-2 -mx-2 rounded-lg transition-colors cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-medium text-[#64748B] shrink-0">
                          {alert.project_id}
                        </span>
                        <span className="text-sm font-medium text-[#0F172A] truncate">
                          {alert.project_name}
                        </span>
                      </div>
                      <div className="mt-1 text-xs text-[#B45309] flex items-center gap-1.5 flex-wrap">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                        <span>{alert.issues.join(" · ")}</span>
                      </div>
                    </div>
                    <span className="text-xs font-medium text-[#1D4ED8] whitespace-nowrap shrink-0 mt-0.5">
                      Cập nhật
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Row 4: Verified benchmark context strip from attached report */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
          <div>
            <h2 className="text-base font-semibold text-[#0F172A]">
              Số liệu tham chiếu từ báo cáo nghiên cứu AI App Overload
            </h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              Trích nguyên văn từ tài liệu đính kèm (Phiên bản 1.0, 24/12/2026) — không cộng gộp để suy diễn tỷ lệ toàn cầu.
            </p>
          </div>
          <button
            onClick={() => onNavigate(AppView.RESEARCH)}
            className="text-xs font-medium text-[#1D4ED8] hover:text-[#1E3A8A] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Xem toàn bộ trích dẫn →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2 border-t border-[#E2E8F0]">
          <div>
            <div className="font-mono text-2xl font-semibold tabular-nums text-[#0F172A]">
              14% → 27%
            </div>
            <div className="mt-1 text-xs font-medium text-[#334155]">
              Trải nghiệm xấu đi ≥ 1 khía cạnh (Vella &amp; Blincoe, 2026)
            </div>
            <div className="mt-0.5 text-xs text-[#64748B]">
              Nhóm ghép cặp dài hạn n = 95 kỹ sư phần mềm qua 2 đợt khảo sát
            </div>
          </div>

          <div>
            <div className="font-mono text-2xl font-semibold tabular-nums text-[#0F172A]">
              22,7%
            </div>
            <div className="mt-1 text-xs font-medium text-[#334155]">
              Vấn đề mã nguồn AI còn tồn tại (Liu et al., 2026)
            </div>
            <div className="mt-0.5 text-xs text-[#64748B]">
              Trong 484.366 vấn đề trên 302.600 commit AI (6.299 GitHub repos)
            </div>
          </div>

          <div>
            <div className="font-mono text-2xl font-semibold tabular-nums text-[#0F172A]">
              &gt;500.000
            </div>
            <div className="mt-1 text-xs font-medium text-[#334155]">
              Nhà phát triển GitHub (NBER Working Paper 35275)
            </div>
            <div className="mt-0.5 text-xs text-[#64748B]">
              Hoạt động viết mã tăng mạnh hơn số dự án và bản phát hành thực tế
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
