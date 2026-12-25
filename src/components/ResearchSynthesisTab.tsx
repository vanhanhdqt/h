import React, { useState } from "react";
import { Download, Loader2, Sparkles } from "lucide-react";
import { ProjectRecord } from "../types";
import {
  EmpiricalMetrics,
  exportProjectsDatasetCsv,
  exportRecallTrialsCsv,
  exportResearchSummaryMd,
  RecallTrial,
  TrialSummary,
} from "../utils/researchMetrics";

interface ResearchSynthesisTabProps {
  projects: ProjectRecord[];
  empirical: EmpiricalMetrics;
  trials: RecallTrial[];
  trialSummary: TrialSummary;
}

const FOCUS_OPTIONS = [
  "Tổng hợp toàn diện & chẩn đoán lỗ hổng",
  "Đánh giá khoảng cách Tạo mã vs Phát hành (NBER 35275)",
  "Rủi ro bảo mật & mất quyền truy cập (SOP-04)",
  "Kế hoạch thiết kế nghiên cứu thực nghiệm cá nhân 4 tuần",
];

const UPGRADE_ROADMAP = [
  {
    level: "01. Chuẩn hóa bộ chỉ số đo thực (Measurement Protocol)",
    detail:
      "Thay vì phỏng đoán cảm tính, đo 4 biến số cốt lõi đã có sẵn trong tab Đo lường thực nghiệm: thời gian tìm lại (Recall Time), tỷ lệ phát hành (Active/Open), tỷ lệ thiếu nguồn/backup/vault và tỷ lệ dự án nghi trùng lặp.",
    metric: "Đầu ra: dữ liệu theo tuần có thể tái lập",
  },
  {
    level: "02. Nghiên cứu dọc (Longitudinal Tracking 4–12 tuần)",
    detail:
      "Chạy phép đo Recall Time 1 lần/tuần và xuất tệp CSV mỗi tháng. So sánh trước và sau khi áp dụng SOP-01..SOP-06 để có bằng chứng định lượng thật (giống cách Woods & Siponen 2025 và Vella & Blincoe 2026 thiết kế).",
    metric: "Đầu ra: chuỗi thời gian trước / sau can thiệp",
  },
  {
    level: "03. Tổng quan hệ thống theo chuẩn PRISMA",
    detail:
      "Ghi rõ tiêu chí chọn/loại bài báo, cơ sở dữ liệu tìm kiếm (Google Scholar, ACM, IEEE, arXiv, NBER), từ khóa, năm xuất bản và tách biệt bài bình duyệt ngang hàng (peer-reviewed) với preprint.",
    metric: "Đầu ra: tránh thiên lệch chọn nguồn xác nhận",
  },
  {
    level: "04. Khảo sát ẩn danh nhiều người dùng (Cohort n ≥ 50–100)",
    detail:
      "Khi mở rộng từ cá nhân thành nghiên cứu cộng đồng, chỉ thu thập tệp CSV đã ẩn danh (mã hóa tên dự án, bỏ URL nội bộ, không bao giờ thu mật khẩu/API key) kèm sự đồng thuận rõ ràng của người tham gia.",
    metric: "Đầu ra: dữ liệu kiểm định chéo bằng Excel/R/Python",
  },
  {
    level: "05. Tích hợp kiểm chứng tự động (Automated Ground Truth)",
    detail:
      "Kết nối API chỉ đọc (GitHub commit/release, trạng thái triển khai HTTP 200) để đối chiếu hồ sơ con người khai báo với trạng thái thực tế của mã nguồn và máy chủ.",
    metric: "Đầu ra: loại bỏ sai số tự báo cáo (self-report bias)",
  },
];

export const ResearchSynthesisTab: React.FC<ResearchSynthesisTabProps> = ({
  projects,
  empirical,
  trials,
  trialSummary,
}) => {
  const [focus, setFocus] = useState(FOCUS_OPTIONS[0]);
  const [report, setReport] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const generateBrief = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/research-brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          focus,
          empirical: {
            openCount: empirical.openCount,
            activeCount: empirical.activeCount,
            nonShippedCount: empirical.nonShippedCount,
            shippingRatioPct: empirical.shippingRatioPct,
            orphanRiskCount: empirical.orphanRiskCount,
            orphanRiskPct: empirical.orphanRiskPct,
            contextLossExposurePct: empirical.contextLossExposurePct,
            accessLossExposurePct: empirical.accessLossExposurePct,
            maintenanceLossExposurePct: empirical.maintenanceLossExposurePct,
            duplicateExposurePct: empirical.duplicateExposurePct,
            avgMissingFieldsPerProject: empirical.avgMissingFieldsPerProject,
            totalSessionsLogged: empirical.totalSessionsLogged,
            totalVersionsLogged: empirical.totalVersionsLogged,
          },
          trialSummary,
        }),
      });
      const data = (await response.json()) as { report?: string; error?: string };
      if (!response.ok || !data.report) {
        setError(data.error || "Không thể tạo báo cáo tổng hợp.");
        return;
      }
      setReport(data.report);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Lỗi kết nối mạng.";
      setError(`Không thể kết nối đến /api/research-brief: ${msg}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Academic Dataset Export */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-4">
        <div>
          <h2 className="text-base font-semibold text-[#0F172A]">
            Xuất bộ dữ liệu nghiên cứu chuẩn mở (đã ẩn danh)
          </h2>
          <p className="text-xs text-[#64748B] mt-0.5">
            Tệp CSV tương thích trực tiếp với Excel, SPSS, R và Python/Pandas; tự động loại bỏ tên mô tả dài và tuyệt đối không chứa bí mật xác thực (SOP-04).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <button
            type="button"
            onClick={() => exportProjectsDatasetCsv(projects, empirical)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium text-[#0F172A] bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg hover:bg-white hover:border-[#1D4ED8] transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4 text-[#1D4ED8]" />
            Dataset dự án (.CSV)
          </button>

          <button
            type="button"
            disabled={trials.length === 0}
            onClick={() => exportRecallTrialsCsv(trials)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium text-[#0F172A] bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg hover:bg-white hover:border-[#1D4ED8] disabled:opacity-50 transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4 text-[#1D4ED8]" />
            Dữ liệu Recall Trials (.CSV)
          </button>

          <button
            type="button"
            onClick={() => exportResearchSummaryMd(empirical, trialSummary, report)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium text-white bg-[#1D4ED8] rounded-lg hover:bg-[#1E3A8A] transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Báo cáo thực nghiệm (.MD)
          </button>
        </div>
      </div>

      {/* AI Research Synthesis Brief */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-[#0F172A]">
              Phân tích tổng hợp đối chiếu bằng AI
            </h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              Tách biệt rõ dữ liệu thực đo của bạn với các nghiên cứu quốc tế; không bịa số liệu toàn cầu.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <select
            aria-label="Chọn trọng tâm phân tích"
            value={focus}
            onChange={(e) => setFocus(e.target.value)}
            className="flex-1 h-10 px-3 text-sm bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg focus:bg-white focus:border-[#1D4ED8] focus:outline-none"
          >
            {FOCUS_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <button
            type="button"
            disabled={loading}
            onClick={generateBrief}
            className="inline-flex items-center justify-center gap-2 h-10 px-4 text-sm font-medium text-white bg-[#1D4ED8] rounded-lg hover:bg-[#1E3A8A] disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4" />
            )}
            Tạo báo cáo phân tích
          </button>
        </div>

        {error && (
          <div className="p-3.5 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-xs text-[#991B1B]">
            {error}
          </div>
        )}

        {report ? (
          <div className="p-5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm text-[#0F172A] leading-relaxed whitespace-pre-wrap">
            {report}
          </div>
        ) : (
          <div className="p-6 rounded-xl bg-[#F8FAFC] border border-dashed border-[#CBD5E1] text-center text-xs text-[#64748B]">
            Chọn trọng tâm và bấm <strong>Tạo báo cáo phân tích</strong> để hệ thống đối chiếu số liệu danh mục thực tế với bằng chứng nghiên cứu quốc tế.
          </div>
        )}
      </div>

      {/* Top-1 Academic Research Upgrade Roadmap */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
        <div className="p-6 border-b border-[#E2E8F0]">
          <h2 className="text-base font-semibold text-[#0F172A]">
            Lộ trình nâng cấp nghiên cứu chuẩn học thuật (Top 1 Rigor)
          </h2>
          <p className="text-xs text-[#64748B] mt-0.5">
            5 bước biến AIPMCC từ bảng ghi chú cá nhân thành nền tảng nghiên cứu thực nghiệm có thể kiểm chứng và công bố.
          </p>
        </div>

        <div className="divide-y divide-[#E2E8F0]">
          {UPGRADE_ROADMAP.map((item) => (
            <div key={item.level} className="p-6 flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div className="space-y-1 max-w-3xl">
                <h3 className="text-sm font-semibold text-[#0F172A]">{item.level}</h3>
                <p className="text-sm text-[#334155] leading-relaxed">{item.detail}</p>
              </div>
              <div className="text-xs font-medium text-[#1E3A8A] md:text-right whitespace-nowrap shrink-0">
                {item.metric}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
