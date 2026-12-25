import React, { useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";
import {
  AiBuilder,
  ProjectCategory,
  ProjectRecord,
  ProjectStatus,
  STATUS_COLORS,
  STATUS_LABELS,
} from "../types";
import { isKnown } from "../utils/stats";

interface ProjectsViewProps {
  projects: ProjectRecord[];
  initialPreset?: "all" | "unconfirmed" | "no_backup" | "no_source" | "needs_review";
  onSelectProject: (project: ProjectRecord) => void;
  onOpenCreate: () => void;
}

export const ProjectsView: React.FC<ProjectsViewProps> = ({
  projects,
  initialPreset = "all",
  onSelectProject,
  onOpenCreate,
}) => {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>(
    initialPreset === "needs_review" ? ProjectStatus.NEEDS_REVIEW : "ALL"
  );
  const [builderFilter, setBuilderFilter] = useState<string>("ALL");
  const [categoryFilter, setCategoryFilter] = useState<string>("ALL");
  const [alertFilter, setAlertFilter] = useState<string>(
    initialPreset === "unconfirmed" || initialPreset === "no_backup" || initialPreset === "no_source"
      ? initialPreset
      : "all"
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects.filter((p) => {
      if (q) {
        const hay = [
          p.project_id,
          p.project_name,
          p.purpose,
          p.description,
          p.ai_builder,
          p.category,
          p.source_location,
          p.next_action,
          ...(p.tech_stack ?? []),
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (statusFilter !== "ALL" && p.status !== statusFilter) return false;
      if (builderFilter !== "ALL" && p.ai_builder !== builderFilter) return false;
      if (categoryFilter !== "ALL" && p.category !== categoryFilter) return false;

      if (alertFilter === "unconfirmed" && p.confirmed) return false;
      if (alertFilter === "no_backup" && isKnown(p.backup_location)) return false;
      if (alertFilter === "no_source" && isKnown(p.source_location)) return false;
      if (alertFilter === "has_cost" && !(Number(p.monthly_cost_usd) > 0)) return false;
      return true;
    });
  }, [projects, search, statusFilter, builderFilter, categoryFilter, alertFilter]);

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("ALL");
    setBuilderFilter("ALL");
    setCategoryFilter("ALL");
    setAlertFilter("all");
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#0F172A]">
            Danh mục ứng dụng
          </h1>
          <p className="mt-1 text-sm text-[#475569]">
            Tìm kiếm trước khi tạo mới (SOP-01). Nhấp vào từng dòng để xem chi tiết, xác nhận hồ sơ hoặc ghi phiên làm việc.
          </p>
        </div>
        <div className="text-xs font-mono text-[#64748B] tabular-nums whitespace-nowrap shrink-0">
          Hiển thị {filtered.length} / {projects.length} hồ sơ
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 space-y-3">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm theo mã, tên app, mục đích, công nghệ hoặc hành động tiếp theo..."
              className="w-full h-10 pl-9 pr-3 text-sm bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-[#0F172A] placeholder:text-[#94A3B8] focus:bg-white focus:border-[#1D4ED8] focus:outline-none"
            />
          </div>

          <select
            aria-label="Lọc theo trạng thái"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-10 px-3 text-sm bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-[#0F172A] focus:bg-white focus:border-[#1D4ED8] focus:outline-none"
          >
            <option value="ALL">Mọi trạng thái</option>
            {Object.values(ProjectStatus).map((st) => (
              <option key={st} value={st}>
                {STATUS_LABELS[st]}
              </option>
            ))}
          </select>

          <select
            aria-label="Lọc theo AI Builder"
            value={builderFilter}
            onChange={(e) => setBuilderFilter(e.target.value)}
            className="h-10 px-3 text-sm bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-[#0F172A] focus:bg-white focus:border-[#1D4ED8] focus:outline-none"
          >
            <option value="ALL">Mọi AI Builder</option>
            {Object.values(AiBuilder).map((b) => (
              <option key={b} value={b}>
                {b === AiBuilder.UNKNOWN ? "Chưa rõ (UNKNOWN)" : b}
              </option>
            ))}
          </select>

          <select
            aria-label="Lọc theo loại ứng dụng"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="h-10 px-3 text-sm bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-[#0F172A] focus:bg-white focus:border-[#1D4ED8] focus:outline-none"
          >
            <option value="ALL">Mọi loại app</option>
            {Object.values(ProjectCategory).map((c) => (
              <option key={c} value={c}>
                {c === ProjectCategory.UNKNOWN ? "Chưa rõ" : c}
              </option>
            ))}
          </select>
        </div>

        {/* Segmented quick filter tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F1F5F9] rounded-lg">
            {[
              { id: "all", label: "Tất cả" },
              { id: "unconfirmed", label: "Chưa xác nhận" },
              { id: "no_backup", label: "Thiếu backup" },
              { id: "no_source", label: "Thiếu nguồn mã" },
              { id: "has_cost", label: "Có phí định kỳ" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setAlertFilter(tab.id)}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  alertFilter === tab.id
                    ? "bg-white text-[#0F172A] shadow-xs"
                    : "text-[#64748B] hover:text-[#0F172A]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {(search || statusFilter !== "ALL" || builderFilter !== "ALL" || categoryFilter !== "ALL" || alertFilter !== "all") && (
            <button
              onClick={resetFilters}
              className="text-xs font-medium text-[#1D4ED8] hover:text-[#1E3A8A] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Xóa bộ lọc
            </button>
          )}
        </div>
      </div>

      {/* High-density Project Table */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-sm font-medium text-[#0F172A]">
              Không tìm thấy ứng dụng phù hợp với bộ lọc hiện tại.
            </p>
            <p className="mt-1 text-xs text-[#64748B]">
              Bạn có thể xóa bộ lọc hoặc tạo một hồ sơ dự án mới theo quy trình SOP-01.
            </p>
            <div className="mt-4 flex items-center justify-center gap-3">
              <button
                onClick={resetFilters}
                className="px-4 py-2 text-xs font-medium text-[#334155] border border-[#E2E8F0] rounded-lg hover:bg-[#F8FAFC] cursor-pointer"
              >
                Xóa bộ lọc
              </button>
              <button
                onClick={onOpenCreate}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#1D4ED8] rounded-lg hover:bg-[#1E3A8A] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Thêm dự án mới
              </button>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-xs font-medium text-[#64748B]">
                <tr>
                  <th className="py-3 px-4 whitespace-nowrap">Mã</th>
                  <th className="py-3 px-4 min-w-[200px]">Tên dự án &amp; mục đích</th>
                  <th className="py-3 px-4 whitespace-nowrap">Trạng thái</th>
                  <th className="py-3 px-4 whitespace-nowrap">Loại / AI Builder</th>
                  <th className="py-3 px-4 whitespace-nowrap">Phiên bản</th>
                  <th className="py-3 px-4 min-w-[220px]">Hành động tiếp theo</th>
                  <th className="py-3 px-4 whitespace-nowrap text-right">Cập nhật</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {filtered.map((project) => {
                  const statusColor = STATUS_COLORS[project.status];
                  const missingFlags: string[] = [];
                  if (!project.confirmed) missingFlags.push("Chờ xác nhận");
                  if (!isKnown(project.source_location)) missingFlags.push("Thiếu mã nguồn");
                  if (!isKnown(project.backup_location)) missingFlags.push("Thiếu backup");

                  return (
                    <tr
                      key={project.project_id}
                      onClick={() => onSelectProject(project)}
                      className="hover:bg-[#F8FAFC] transition-colors cursor-pointer"
                    >
                      <td className="py-3 px-4 font-mono text-xs text-[#475569] tabular-nums whitespace-nowrap align-top">
                        {project.project_id}
                      </td>
                      <td className="py-3 px-4 align-top">
                        <div className="font-medium text-[#0F172A]">{project.project_name}</div>
                        <div className="mt-0.5 text-xs text-[#64748B] line-clamp-1">
                          {project.purpose}
                        </div>
                        {missingFlags.length > 0 && (
                          <div className="mt-1 text-xs text-[#B45309]">
                            {missingFlags.join(" · ")}
                          </div>
                        )}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap align-top">
                        <span className="text-xs font-medium" style={{ color: statusColor }}>
                          {STATUS_LABELS[project.status]}
                        </span>
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap align-top text-xs text-[#334155]">
                        <span>{project.category === ProjectCategory.UNKNOWN ? "Chưa rõ" : project.category}</span>
                        <span className="mx-1.5 text-[#CBD5E1]" aria-hidden="true">/</span>
                        <span className={project.ai_builder === AiBuilder.UNKNOWN ? "text-[#94A3B8]" : "text-[#334155]"}>
                          {project.ai_builder === AiBuilder.UNKNOWN ? "UNKNOWN" : project.ai_builder}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-mono text-xs text-[#475569] tabular-nums whitespace-nowrap align-top">
                        {project.current_version || "UNKNOWN"}
                      </td>
                      <td className="py-3 px-4 text-xs text-[#334155] align-top">
                        <div className="line-clamp-2">
                          {isKnown(project.next_action) ? project.next_action : "UNKNOWN — cần bổ sung"}
                        </div>
                      </td>
                      <td className="py-3 px-4 font-mono text-xs text-[#64748B] tabular-nums whitespace-nowrap text-right align-top">
                        {project.last_updated_at}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
