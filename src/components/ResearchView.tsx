import React, { useEffect, useMemo, useState } from "react";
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
import { ExternalLink, Info } from "lucide-react";
import {
  AI_DEBT_CHART,
  EMPIRICAL_SCALE_CHART,
  LOSS_TYPES,
  RESEARCH_STUDIES,
  ResearchStudy,
} from "../data/researchData";
import { ProjectRecord } from "../types";
import { PortfolioStats } from "../utils/stats";
import {
  computeEmpiricalMetrics,
  computeTrialSummary,
  loadRecallTrials,
  RecallTrial,
  saveRecallTrials,
} from "../utils/researchMetrics";
import { ResearchLabTab } from "./ResearchLabTab";
import { ResearchSynthesisTab } from "./ResearchSynthesisTab";

const VELLA_SERIES = [
  { wave: "Đợt 1", percent: 14 },
  { wave: "Đợt 2", percent: 27 },
];

type ResearchTab = "evidence" | "lab" | "synthesis";

interface ResearchViewProps {
  projects: ProjectRecord[];
  stats: PortfolioStats;
  onSelectProject: (project: ProjectRecord) => void;
}

export const ResearchView: React.FC<ResearchViewProps> = ({
  projects,
  stats,
  onSelectProject,
}) => {
  const [activeTab, setActiveTab] = useState<ResearchTab>("evidence");
  const [categoryFilter, setCategoryFilter] = useState<string>("ALL");
  const [trials, setTrials] = useState<RecallTrial[]>(() => loadRecallTrials());

  useEffect(() => {
    saveRecallTrials(trials);
  }, [trials]);

  const empirical = useMemo(
    () => computeEmpiricalMetrics(projects, stats),
    [projects, stats]
  );

  const trialSummary = useMemo(() => computeTrialSummary(trials), [trials]);

  const categories = ["ALL", "Nhận thức", "Bảo mật", "Năng suất AI", "Nợ kỹ thuật"];

  const filteredStudies: ResearchStudy[] =
    categoryFilter === "ALL"
      ? RESEARCH_STUDIES
      : RESEARCH_STUDIES.filter((s) => s.category === categoryFilter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#0F172A]">
            Trung tâm nghiên cứu: AI App Overload
          </h1>
          <p className="mt-1 text-sm text-[#475569]">
            Kết hợp bằng chứng học thuật quốc tế, đo lường thực nghiệm trực tiếp và xuất bộ dữ liệu chuẩn mở.
          </p>
        </div>

        <div className="inline-flex items-center gap-1 p-1 bg-[#F1F5F9] rounded-lg self-start overflow-x-auto">
          {[
            { id: "evidence" as const, label: "Bằng chứng quốc tế" },
            { id: "lab" as const, label: "Đo lường thực nghiệm" },
            { id: "synthesis" as const, label: "Phân tích & Xuất dữ liệu" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === tab.id
                  ? "bg-white text-[#0F172A] shadow-xs"
                  : "text-[#64748B] hover:text-[#0F172A]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === "lab" && (
        <ResearchLabTab
          projects={projects}
          empirical={empirical}
          trials={trials}
          trialSummary={trialSummary}
          onAddTrial={(t) => setTrials((prev) => [t, ...prev])}
          onClearTrials={() => setTrials([])}
          onSelectProject={onSelectProject}
        />
      )}

      {activeTab === "synthesis" && (
        <ResearchSynthesisTab
          projects={projects}
          empirical={empirical}
          trials={trials}
          trialSummary={trialSummary}
        />
      )}

      {activeTab === "evidence" && (
        <>

      {/* Methodological honesty notice */}
      <div className="bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl p-4 flex items-start gap-3">
        <Info className="w-4 h-4 text-[#475569] shrink-0 mt-0.5" />
        <p className="text-xs leading-relaxed text-[#334155]">
          <span className="font-semibold text-[#0F172A]">Giới hạn nghiên cứu: </span>
          &ldquo;AI App Overload&rdquo; là khung khái niệm và quy trình đề xuất, chưa phải chẩn đoán y khoa hay thuật ngữ khoa học chuẩn hóa. Các nghiên cứu dưới đây khảo sát những nhóm dân số và bối cảnh khác nhau; không cộng số liệu giữa các công trình để suy ra tỷ lệ người dùng toàn cầu.
        </p>
      </div>

      {/* Quantitative highlights strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 bg-white border border-[#E2E8F0] rounded-xl divide-y lg:divide-y-0 lg:divide-x divide-[#E2E8F0]">
        <div className="p-5">
          <div className="text-xs font-medium text-[#64748B]">Commit AI được phân tích</div>
          <div className="mt-2 font-mono text-2xl font-semibold tabular-nums text-[#0F172A]">
            302.600
          </div>
          <div className="mt-1 text-xs text-[#64748B]">6.299 repo · Liu et al. (2026)</div>
        </div>
        <div className="p-5">
          <div className="text-xs font-medium text-[#64748B]">Vấn đề mã nguồn phát hiện</div>
          <div className="mt-2 font-mono text-2xl font-semibold tabular-nums text-[#D97706]">
            484.366
          </div>
          <div className="mt-1 text-xs text-[#64748B]">22,7% còn tồn tại ở bản mới</div>
        </div>
        <div className="p-5">
          <div className="text-xs font-medium text-[#64748B]">Lượt ghi nhớ mật khẩu</div>
          <div className="mt-2 font-mono text-2xl font-semibold tabular-nums text-[#0F172A]">
            &gt;20.000
          </div>
          <div className="mt-1 text-xs text-[#64748B]">10 &amp; 12 tuần · Woods &amp; Siponen (2025)</div>
        </div>
        <div className="p-5">
          <div className="text-xs font-medium text-[#64748B]">Nhà phát triển GitHub</div>
          <div className="mt-2 font-mono text-2xl font-semibold tabular-nums text-[#0F172A]">
            &gt;500.000
          </div>
          <div className="mt-1 text-xs text-[#64748B]">NBER Working Paper 35275 (2026)</div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-6">
          <h2 className="text-base font-semibold text-[#0F172A]">
            Nghịch lý năng suất AI (Vella &amp; Blincoe, 2026)
          </h2>
          <p className="text-xs text-[#64748B] mt-0.5 mb-5">
            Tỷ lệ kỹ sư báo cáo trải nghiệm công việc xấu đi ở ít nhất 1 khía cạnh (nhóm ghép cặp n = 95)
          </p>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={VELLA_SERIES} margin={{ top: 10, right: 20, left: -12, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis dataKey="wave" tick={{ fill: "#334155", fontSize: 12 }} axisLine={{ stroke: "#E2E8F0" }} tickLine={false} />
                <YAxis unit="%" domain={[0, 35]} tick={{ fill: "#64748B", fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  cursor={{ fill: "#F8FAFC" }}
                  contentStyle={{ border: "1px solid #E2E8F0", borderRadius: "8px", fontSize: "12px" }}
                  formatter={(v: unknown) => [`${String(v)}%`, "Tỷ lệ"]}
                />
                <Bar dataKey="percent" radius={[6, 6, 0, 0]} maxBarSize={72}>
                  <Cell fill="#64748B" />
                  <Cell fill="#D97706" />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-3 text-xs text-[#64748B]">
            Nguồn: arXiv:2605.23135 — Nghiên cứu về kỹ sư phần mềm, cho thấy công việc dịch chuyển sang định hướng, kiểm tra và sửa đầu ra AI.
          </p>
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-xl p-6">
          <h2 className="text-base font-semibold text-[#0F172A]">
            Tỷ lệ vấn đề mã nguồn AI còn tồn tại (Liu et al., 2026)
          </h2>
          <p className="text-xs text-[#64748B] mt-0.5 mb-5">
            Phân tích 484.366 vấn đề được ghi nhận trên 302.600 commit AI (6.299 repository GitHub)
          </p>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={AI_DEBT_CHART}
                layout="vertical"
                margin={{ top: 10, right: 24, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" horizontal={false} />
                <XAxis type="number" unit="%" domain={[0, 100]} tick={{ fill: "#64748B", fontSize: 12 }} axisLine={{ stroke: "#E2E8F0" }} tickLine={false} />
                <YAxis type="category" dataKey="label" width={160} tick={{ fill: "#334155", fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  cursor={{ fill: "#F8FAFC" }}
                  contentStyle={{ border: "1px solid #E2E8F0", borderRadius: "8px", fontSize: "12px" }}
                  formatter={(v: unknown) => [`${String(v)}%`, "Tỷ lệ"]}
                />
                <Bar dataKey="percent" radius={[0, 6, 6, 0]} maxBarSize={36}>
                  <Cell fill="#DC2626" />
                  <Cell fill="#1D4ED8" />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-3 text-xs text-[#64748B]">
            Nguồn: Debt Behind the AI Boom (arXiv:2603.28592) — nhấn mạnh vai trò của kiểm thử, quản lý phiên bản và bảo trì.
          </p>
        </div>
      </div>

      {/* Empirical scale comparison */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-6">
        <h2 className="text-base font-semibold text-[#0F172A]">
          Quy mô dữ liệu trong các nghiên cứu được trích dẫn
        </h2>
        <p className="text-xs text-[#64748B] mt-0.5 mb-5">
          Đối chiếu trực quan kích thước mẫu (khác đơn vị đo lường: người, commit, vấn đề, lượt ghi nhớ, repo)
        </p>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={EMPIRICAL_SCALE_CHART}
              layout="vertical"
              margin={{ top: 4, right: 24, left: 20, bottom: 4 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" horizontal={false} />
              <XAxis
                type="number"
                tick={{ fill: "#64748B", fontSize: 12 }}
                axisLine={{ stroke: "#E2E8F0" }}
                tickLine={false}
                tickFormatter={(v: number) => v.toLocaleString("vi-VN")}
              />
              <YAxis
                type="category"
                dataKey="name"
                width={235}
                tick={{ fill: "#334155", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                cursor={{ fill: "#F8FAFC" }}
                contentStyle={{ border: "1px solid #E2E8F0", borderRadius: "8px", fontSize: "12px" }}
                formatter={(value: unknown, _name: unknown, item: { payload?: { unit?: string } }) => [
                  `${Number(value).toLocaleString("vi-VN")} ${item?.payload?.unit ?? ""}`,
                  "Quy mô",
                ]}
              />
              <Bar dataKey="value" fill="#334155" radius={[0, 6, 6, 0]} maxBarSize={24} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 6 Loss Types */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
        <div className="p-6 border-b border-[#E2E8F0]">
          <h2 className="text-base font-semibold text-[#0F172A]">
            Mô hình 6 dạng thất thoát trong AI App Overload
          </h2>
          <p className="text-xs text-[#64748B] mt-0.5">
            Tổng hợp từ Mục 3.1 của tài liệu nghiên cứu và đối chiếu sang cơ chế kiểm soát SOP
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-xs font-medium text-[#64748B]">
              <tr>
                <th className="py-3 px-6">Dạng thất thoát</th>
                <th className="py-3 px-4">Biểu hiện</th>
                <th className="py-3 px-4">Hậu quả</th>
                <th className="py-3 px-6">Biện pháp SOP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {LOSS_TYPES.map((loss) => (
                <tr key={loss.key} className="hover:bg-[#F8FAFC] transition-colors">
                  <td className="py-3.5 px-6 align-top whitespace-nowrap">
                    <div className="font-medium text-[#0F172A]">{loss.vietnamese}</div>
                    <div className="text-xs font-mono text-[#64748B]">{loss.key}</div>
                  </td>
                  <td className="py-3.5 px-4 align-top text-[#334155]">{loss.symptom}</td>
                  <td className="py-3.5 px-4 align-top text-[#334155]">{loss.consequence}</td>
                  <td className="py-3.5 px-6 align-top text-[#1E3A8A] font-medium text-xs">
                    {loss.sopGuardrail}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Reference list with interactive filter */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
        <div className="p-6 border-b border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-[#0F172A]">
              Danh mục nghiên cứu tham khảo ({filteredStudies.length})
            </h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              Lọc theo chủ đề nghiên cứu để xem ứng dụng trực tiếp vào quy trình SOP
            </p>
          </div>
          <div className="flex items-center gap-1 p-1 bg-[#F1F5F9] rounded-lg overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  categoryFilter === cat
                    ? "bg-white text-[#0F172A] shadow-xs"
                    : "text-[#64748B] hover:text-[#0F172A]"
                }`}
              >
                {cat === "ALL" ? "Tất cả" : cat}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-[#E2E8F0]">
          {filteredStudies.map((study) => (
            <div key={study.id} className="p-6 hover:bg-[#F8FAFC] transition-colors">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                <div className="space-y-1.5 max-w-3xl">
                  <div className="flex items-center gap-2 text-xs text-[#64748B] flex-wrap">
                    <span className="font-medium text-[#0F172A]">{study.authors}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{study.year}</span>
                    <span aria-hidden="true">·</span>
                    <span>{study.venue}</span>
                    <span aria-hidden="true">·</span>
                    <span>{study.category}</span>
                  </div>
                  <h3 className="text-sm font-semibold text-[#0F172A]">
                    {study.topic} — <span className="font-normal text-[#475569]">{study.sampleMetric}</span>
                  </h3>
                  <p className="text-sm text-[#334155] leading-relaxed">{study.findingSummary}</p>
                  <p className="text-xs text-[#1E3A8A]">
                    <span className="font-semibold">Áp dụng vào AIPMCC: </span>
                    {study.applicationInSop}
                  </p>
                </div>
                <a
                  href={study.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] hover:text-[#1E3A8A] whitespace-nowrap shrink-0"
                >
                  Nguồn gốc
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
        </>
      )}
    </div>
  );
};
