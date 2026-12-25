import React, { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { DATA_CLASSIFICATION, SOP_PROCEDURES } from "../data/researchData";
import { ProjectRecord } from "../types";
import { isKnown } from "../utils/stats";

interface SopViewProps {
  projects: ProjectRecord[];
  onSelectProject: (project: ProjectRecord) => void;
}

export const SopView: React.FC<SopViewProps> = ({ projects, onSelectProject }) => {
  const [openSopId, setOpenSopId] = useState<string>("SOP-05");
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const toggleCheck = (key: string) => {
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-[#0F172A]">
          Quy trình SOP &amp; Kiểm toán tuân thủ
        </h1>
        <p className="mt-1 text-sm text-[#475569]">
          Đối chiếu trực tiếp danh mục dự án với 6 quy trình chuẩn SOP-01 đến SOP-06 từ tài liệu nghiên cứu.
        </p>
      </div>

      {/* Live Compliance Matrix */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
        <div className="p-6 border-b border-[#E2E8F0]">
          <h2 className="text-base font-semibold text-[#0F172A]">
            Bảng kiểm toán hồ sơ thực tế
          </h2>
          <p className="text-xs text-[#64748B] mt-0.5">
            Nhấp vào từng dự án để bổ sung các mục còn thiếu (UNKNOWN).
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0] font-medium text-[#64748B]">
              <tr>
                <th className="py-3 px-4 whitespace-nowrap">Mã</th>
                <th className="py-3 px-4 min-w-[180px]">Tên dự án</th>
                <th className="py-3 px-3 text-center whitespace-nowrap">Xác nhận</th>
                <th className="py-3 px-3 text-center whitespace-nowrap">Nguồn mã</th>
                <th className="py-3 px-3 text-center whitespace-nowrap">Backup</th>
                <th className="py-3 px-3 text-center whitespace-nowrap">Vault Ref</th>
                <th className="py-3 px-3 text-center whitespace-nowrap">Next Action</th>
                <th className="py-3 px-4 text-right whitespace-nowrap">Đạt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {projects.map((p) => {
                const checks = [
                  p.confirmed,
                  isKnown(p.source_location),
                  isKnown(p.backup_location),
                  isKnown(p.vault_reference),
                  isKnown(p.next_action),
                ];
                const passed = checks.filter(Boolean).length;
                const cell = (ok: boolean) => (
                  <span className={ok ? "text-[#16A34A] font-medium" : "text-[#DC2626]"}>
                    {ok ? "Đạt" : "Thiếu"}
                  </span>
                );
                return (
                  <tr
                    key={p.project_id}
                    onClick={() => onSelectProject(p)}
                    className="hover:bg-[#F8FAFC] transition-colors cursor-pointer"
                  >
                    <td className="py-3 px-4 font-mono text-[#475569] tabular-nums whitespace-nowrap">
                      {p.project_id}
                    </td>
                    <td className="py-3 px-4 font-medium text-[#0F172A]">{p.project_name}</td>
                    <td className="py-3 px-3 text-center whitespace-nowrap">{cell(checks[0])}</td>
                    <td className="py-3 px-3 text-center whitespace-nowrap">{cell(checks[1])}</td>
                    <td className="py-3 px-3 text-center whitespace-nowrap">{cell(checks[2])}</td>
                    <td className="py-3 px-3 text-center whitespace-nowrap">{cell(checks[3])}</td>
                    <td className="py-3 px-3 text-center whitespace-nowrap">{cell(checks[4])}</td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-[#0F172A] whitespace-nowrap">
                      {passed}/5
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* SOP-01..06 Accordion */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl divide-y divide-[#E2E8F0] overflow-hidden">
        {SOP_PROCEDURES.map((sop) => {
          const isOpen = openSopId === sop.id;
          return (
            <div key={sop.id}>
              <button
                type="button"
                onClick={() => setOpenSopId(isOpen ? "" : sop.id)}
                className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#F8FAFC] transition-colors cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs text-[#64748B]">
                    <span className="font-mono font-semibold text-[#1E3A8A]">{sop.id}</span>
                    <span aria-hidden="true">·</span>
                    <span>{sop.phase}</span>
                  </div>
                  <div className="mt-0.5 text-sm font-semibold text-[#0F172A]">{sop.title}</div>
                  <div className="mt-0.5 text-xs text-[#64748B]">{sop.summary}</div>
                </div>
                {isOpen ? (
                  <ChevronDown className="w-4 h-4 text-[#64748B] shrink-0" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-[#64748B] shrink-0" />
                )}
              </button>
              {isOpen && (
                <div className="px-6 pb-5 pt-1 bg-[#F8FAFC] border-t border-[#E2E8F0]">
                  <div className="space-y-2 pt-3">
                    {sop.items.map((item, idx) => {
                      const key = `${sop.id}-${idx}`;
                      return (
                        <label
                          key={key}
                          className="flex items-start gap-2.5 text-sm text-[#334155] cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={Boolean(checkedItems[key])}
                            onChange={() => toggleCheck(key)}
                            className="mt-1 rounded border-[#CBD5E1] text-[#1D4ED8]"
                          />
                          <span className={checkedItems[key] ? "line-through text-[#94A3B8]" : ""}>
                            {item}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Data classification table */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
        <div className="p-6 border-b border-[#E2E8F0]">
          <h2 className="text-base font-semibold text-[#0F172A]">
            Phân loại dữ liệu &amp; nguyên tắc lưu trữ (Mục 9.1)
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-xs font-medium text-[#64748B]">
              <tr>
                <th className="py-3 px-6">Mức phân loại</th>
                <th className="py-3 px-4">Ví dụ</th>
                <th className="py-3 px-6">Nơi lưu trữ quy định</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {DATA_CLASSIFICATION.map((row) => (
                <tr key={row.tier}>
                  <td className="py-3 px-6 font-medium text-[#0F172A] whitespace-nowrap">{row.tier}</td>
                  <td className="py-3 px-4 text-[#334155]">{row.examples}</td>
                  <td className="py-3 px-6 text-[#1E3A8A] font-medium text-xs">{row.storage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
