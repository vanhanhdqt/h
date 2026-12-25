import React, { useEffect, useRef, useState } from "react";
import {
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZAxis,
} from "recharts";
import { Play, RotateCcw, Trash2 } from "lucide-react";
import { ProjectRecord, STATUS_COLORS, STATUS_LABELS } from "../types";
import {
  EmpiricalMetrics,
  RecallTrial,
  TrialSummary,
} from "../utils/researchMetrics";

interface ResearchLabTabProps {
  projects: ProjectRecord[];
  empirical: EmpiricalMetrics;
  trials: RecallTrial[];
  trialSummary: TrialSummary;
  onAddTrial: (trial: RecallTrial) => void;
  onClearTrials: () => void;
  onSelectProject: (project: ProjectRecord) => void;
}

export const ResearchLabTab: React.FC<ResearchLabTabProps> = ({
  projects,
  empirical,
  trials,
  trialSummary,
  onAddTrial,
  onClearTrials,
  onSelectProject,
}) => {
  const [activePrompt, setActivePrompt] = useState<{
    targetId: string;
    goalText: string;
  } | null>(null);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [searchGuess, setSearchGuess] = useState("");
  const [lastResult, setLastResult] = useState<RecallTrial | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);
  const startTimeRef = useRef<number>(0);

  useEffect(() => {
    if (!activePrompt) return;
    const interval = window.setInterval(() => {
      setElapsedMs(performance.now() - startTimeRef.current);
    }, 100);
    return () => window.clearInterval(interval);
  }, [activePrompt]);

  const startTrial = () => {
    if (projects.length === 0) return;
    const pool = projects.filter((p) => p.purpose && p.purpose.trim().length > 0);
    const chosen =
      pool[Math.floor(Math.random() * pool.length)] ?? projects[0];
    setActivePrompt({
      targetId: chosen.project_id,
      goalText: chosen.purpose,
    });
    setSearchGuess("");
    setElapsedMs(0);
    setLastResult(null);
    startTimeRef.current = performance.now();
  };

  const finishTrial = (selectedId: string) => {
    if (!activePrompt) return;
    const elapsedSeconds = Number(
      ((performance.now() - startTimeRef.current) / 1000).toFixed(1)
    );
    const trial: RecallTrial = {
      id: `TRL-${Date.now()}`,
      timestamp: new Date().toISOString(),
      prompt_goal: activePrompt.goalText,
      target_project_id: activePrompt.targetId,
      selected_project_id: selectedId,
      correct: selectedId === activePrompt.targetId,
      elapsed_seconds: elapsedSeconds,
    };
    onAddTrial(trial);
    setLastResult(trial);
    setActivePrompt(null);
    setSearchGuess("");
  };

  const filteredCandidates = projects.filter((p) => {
    const q = searchGuess.trim().toLowerCase();
    if (!q) return true;
    return `${p.project_id} ${p.project_name}`.toLowerCase().includes(q);
  });

  const trialTrendData = trials
    .slice()
    .reverse()
    .map((t, index) => ({
      name: `#${index + 1}`,
      seconds: t.elapsed_seconds,
      correct: t.correct,
    }));

  const exposureIndicators = [
    {
      label: "Tỷ lệ phát hành (Active / Mở)",
      value: `${empirical.shippingRatioPct}%`,
      detail: `${empirical.activeCount} / ${empirical.openCount} dự án (tham chiếu NBER 35275)`,
      tone:
        empirical.shippingRatioPct >= 50
          ? "text-[#16A34A]"
          : empirical.openCount === 0
            ? "text-[#0F172A]"
            : "text-[#D97706]",
    },
    {
      label: "Nguy cơ dự án mồ côi",
      value: `${empirical.orphanRiskPct}%`,
      detail: `${empirical.orphanRiskCount} dự án chưa xác nhận/chờ duyệt và thiếu nguồn mã`,
      tone: empirical.orphanRiskCount > 0 ? "text-[#DC2626]" : "text-[#16A34A]",
    },
    {
      label: "Phơi nhiễm mất ngữ cảnh",
      value: `${empirical.contextLossExposurePct}%`,
      detail: "Thiếu lịch sử phiên hoặc chưa rõ AI Builder",
      tone:
        empirical.contextLossExposurePct > 50 ? "text-[#D97706]" : "text-[#0F172A]",
    },
    {
      label: "Phơi nhiễm mất quyền truy cập",
      value: `${empirical.accessLossExposurePct}%`,
      detail: "Thiếu vault reference hoặc URL production (app đang chạy)",
      tone:
        empirical.accessLossExposurePct > 0 ? "text-[#DC2626]" : "text-[#16A34A]",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Live Empirical KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 bg-white border border-[#E2E8F0] rounded-xl divide-y lg:divide-y-0 lg:divide-x divide-[#E2E8F0]">
        {exposureIndicators.map((item) => (
          <div key={item.label} className="p-5">
            <div className="text-xs font-medium text-[#64748B]">{item.label}</div>
            <div
              className={`mt-2 font-mono text-2xl font-semibold tabular-nums ${item.tone}`}
            >
              {item.value}
            </div>
            <div className="mt-1 text-xs text-[#64748B] leading-snug">
              {item.detail}
            </div>
          </div>
        ))}
      </div>

      {/* Recall Time Benchmark Experiment */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-6 bg-white border border-[#E2E8F0] rounded-xl p-6 flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-[#0F172A]">
                  Đo thực nghiệm thời gian tìm lại (Recall Time)
                </h2>
                <p className="text-xs text-[#64748B] mt-0.5">
                  Kiểm chứng trực tiếp KPI Mục 10 (≤ 30 giây) bằng dữ liệu thực tế thay vì ước lượng.
                </p>
              </div>
              <span className="font-mono text-lg font-semibold tabular-nums text-[#0F172A] shrink-0">
                {(elapsedMs / 1000).toFixed(1)}s
              </span>
            </div>

            {!activePrompt ? (
              <div className="mt-5 space-y-4">
                <p className="text-sm text-[#334155] leading-relaxed">
                  Bấm <strong>Bắt đầu lượt đo</strong>. Hệ thống sẽ đưa ra một mục đích ứng dụng từ danh mục của bạn (ẩn tên và mã dự án) để đo bạn mất bao nhiêu giây tìm đúng hồ sơ.
                </p>

                {lastResult && (
                  <div
                    className={`p-3.5 rounded-lg border text-xs ${
                      lastResult.correct
                        ? "bg-[#F0FDF4] border-[#BBF7D0] text-[#15803D]"
                        : "bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]"
                    }`}
                  >
                    <span className="font-semibold">
                      {lastResult.correct ? "Chính xác" : "Chọn nhầm"} ·{" "}
                      <span className="font-mono tabular-nums">
                        {lastResult.elapsed_seconds}s
                      </span>
                    </span>{" "}
                    (Đáp án: <span className="font-mono">{lastResult.target_project_id}</span>
                    {lastResult.correct && lastResult.elapsed_seconds <= 30
                      ? " — đạt mục tiêu ≤ 30s"
                      : ""}
                    ).
                  </div>
                )}

                <button
                  type="button"
                  onClick={startTrial}
                  disabled={projects.length === 0}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#1D4ED8] rounded-lg hover:bg-[#1E3A8A] disabled:opacity-50 transition-colors cursor-pointer"
                >
                  <Play className="w-4 h-4" />
                  Bắt đầu lượt đo
                </button>
              </div>
            ) : (
              <div className="mt-4 space-y-3">
                <div className="p-3.5 rounded-lg bg-[#EFF6FF] border border-[#BFDBFE]">
                  <div className="text-xs font-medium text-[#1E40AF]">
                    Tìm đúng dự án có mục đích sau:
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[#0F172A]">
                    &ldquo;{activePrompt.goalText}&rdquo;
                  </div>
                </div>

                <input
                  type="text"
                  autoFocus
                  value={searchGuess}
                  onChange={(e) => setSearchGuess(e.target.value)}
                  placeholder="Lọc nhanh theo mã hoặc tên dự án..."
                  className="w-full h-9 px-3 text-xs bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg focus:bg-white focus:border-[#1D4ED8] focus:outline-none"
                />

                <div className="max-h-40 overflow-y-auto divide-y divide-[#E2E8F0] border border-[#E2E8F0] rounded-lg">
                  {filteredCandidates.map((p) => (
                    <button
                      key={p.project_id}
                      type="button"
                      onClick={() => finishTrial(p.project_id)}
                      className="w-full px-3 py-2 flex items-center justify-between text-left text-xs hover:bg-[#F8FAFC] cursor-pointer"
                    >
                      <span className="truncate">
                        <span className="font-mono text-[#64748B] mr-2">
                          {p.project_id}
                        </span>
                        <span className="font-medium text-[#0F172A]">
                          {p.project_name}
                        </span>
                      </span>
                      <span className="text-[#1D4ED8] shrink-0 ml-2">Chọn</span>
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setActivePrompt(null);
                    setElapsedMs(0);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs text-[#64748B] hover:text-[#0F172A] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Hủy lượt đo
                </button>
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-[#E2E8F0] grid grid-cols-3 gap-3 text-xs">
            <div>
              <div className="text-[#64748B]">Số lượt đo</div>
              <div className="font-mono font-semibold text-[#0F172A] tabular-nums mt-0.5">
                {trialSummary.totalTrials}
              </div>
            </div>
            <div>
              <div className="text-[#64748B]">Trung bình / Trung vị</div>
              <div className="font-mono font-semibold text-[#0F172A] tabular-nums mt-0.5">
                {trialSummary.totalTrials > 0
                  ? `${trialSummary.avgSeconds}s / ${trialSummary.medianSeconds}s`
                  : "—"}
              </div>
            </div>
            <div>
              <div className="text-[#64748B]">Đúng &amp; ≤ 30s</div>
              <div className="font-mono font-semibold text-[#0F172A] tabular-nums mt-0.5">
                {trialSummary.totalTrials > 0 ? `${trialSummary.withinTargetPct}%` : "—"}
              </div>
            </div>
          </div>
        </div>

        {/* Trial Trend Chart */}
        <div className="lg:col-span-6 bg-white border border-[#E2E8F0] rounded-xl p-6 flex flex-col">
          <div className="flex items-start justify-between gap-3 mb-4">
            <div>
              <h2 className="text-base font-semibold text-[#0F172A]">
                Diễn biến thời gian tìm lại qua các lần đo
              </h2>
              <p className="text-xs text-[#64748B] mt-0.5">
                Đường nét đứt đỏ đánh dấu ngưỡng KPI mục tiêu 30 giây.
              </p>
            </div>
            {trials.length > 0 && (
              <div>
                {!confirmClear ? (
                  <button
                    type="button"
                    onClick={() => setConfirmClear(true)}
                    className="inline-flex items-center gap-1 text-xs text-[#64748B] hover:text-[#DC2626] cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Xóa lịch sử
                  </button>
                ) : (
                  <div className="flex items-center gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => {
                        onClearTrials();
                        setLastResult(null);
                        setConfirmClear(false);
                      }}
                      className="px-2 py-0.5 bg-[#DC2626] text-white rounded cursor-pointer"
                    >
                      Xóa
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmClear(false)}
                      className="text-[#64748B] cursor-pointer"
                    >
                      Hủy
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {trialTrendData.length === 0 ? (
            <div className="flex-1 flex items-center justify-center py-12 text-xs text-[#64748B] text-center">
              Chưa có lượt đo thực tế nào. Hãy chạy ít nhất 3 lượt đo bên cạnh để quan sát xu hướng trung bình và trung vị.
            </div>
          ) : (
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={trialTrendData}
                  margin={{ top: 10, right: 20, left: -12, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis
                    dataKey="name"
                    tick={{ fill: "#64748B", fontSize: 12 }}
                    axisLine={{ stroke: "#E2E8F0" }}
                    tickLine={false}
                  />
                  <YAxis
                    unit="s"
                    tick={{ fill: "#64748B", fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      border: "1px solid #E2E8F0",
                      borderRadius: "8px",
                      fontSize: "12px",
                    }}
                    formatter={(value: unknown) => [`${String(value)} giây`, "Thời gian"]}
                  />
                  <ReferenceLine y={30} stroke="#DC2626" strokeDasharray="4 4" />
                  <Line
                    type="monotone"
                    dataKey="seconds"
                    stroke="#1D4ED8"
                    strokeWidth={2}
                    dot={{ r: 4, fill: "#1D4ED8" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      {/* Risk vs Missing Fields Matrix */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5">
          <div>
            <h2 className="text-base font-semibold text-[#0F172A]">
              Ma trận thiếu hụt hồ sơ &amp; phơi nhiễm rủi ro vận hành
            </h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              Trục ngang: số trường bắt buộc bị thiếu (0–6). Trục dọc: điểm phơi nhiễm cộng dồn minh bạch (+1 mỗi trường thiếu, +1 nếu nghi trùng lặp, +1 nếu cần xác minh, +1 nếu có lỗi đã biết). Nhấp vào điểm để mở dự án.
            </p>
          </div>
          <span className="font-mono text-xs text-[#64748B] tabular-nums whitespace-nowrap shrink-0">
            TB thiếu: {empirical.avgMissingFieldsPerProject}/6 trường
          </span>
        </div>

        {empirical.riskPoints.length === 0 ? (
          <div className="py-10 text-center text-xs text-[#64748B]">
            Không có dự án đang mở để vẽ ma trận.
          </div>
        ) : (
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 12, right: 24, left: -12, bottom: 16 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis
                  type="number"
                  dataKey="missingFields"
                  domain={[0, 6.5]}
                  allowDecimals={false}
                  name="Trường thiếu"
                  label={{
                    value: "Số trường bắt buộc còn thiếu (0–6)",
                    position: "insideBottom",
                    offset: -10,
                    style: { fill: "#64748B", fontSize: 12 },
                  }}
                  tick={{ fill: "#64748B", fontSize: 12 }}
                />
                <YAxis
                  type="number"
                  dataKey="riskScore"
                  domain={[0, 9.5]}
                  allowDecimals={false}
                  name="Rủi ro cộng dồn"
                  tick={{ fill: "#64748B", fontSize: 12 }}
                />
                <ZAxis range={[120, 120]} />
                <Tooltip
                  cursor={{ strokeDasharray: "3 3" }}
                  content={({ payload }) => {
                    if (!payload || payload.length === 0) return null;
                    const point = payload[0].payload as typeof empirical.riskPoints[number];
                    return (
                      <div className="bg-white border border-[#E2E8F0] rounded-lg p-3 shadow-sm text-xs space-y-1 max-w-xs">
                        <div className="font-semibold text-[#0F172A]">
                          {point.project_id} · {point.project_name}
                        </div>
                        <div className="text-[#475569]">
                          Trạng thái: {STATUS_LABELS[point.status]}
                        </div>
                        <div className="font-mono text-[#475569] tabular-nums">
                          Thiếu: {point.missingFields}/6 · Phơi nhiễm: {point.riskScore}
                        </div>
                        {point.missingLabels.length > 0 && (
                          <div className="text-[#B45309]">
                            Còn thiếu: {point.missingLabels.join(", ")}
                          </div>
                        )}
                      </div>
                    );
                  }}
                />
                <Scatter
                  data={empirical.riskPoints}
                  onClick={(data) => {
                    const id = (data as { project_id?: string })?.project_id;
                    const match = projects.find((p) => p.project_id === id);
                    if (match) onSelectProject(match);
                  }}
                >
                  {empirical.riskPoints.map((entry) => (
                    <Cell
                      key={entry.project_id}
                      fill={STATUS_COLORS[entry.status]}
                      className="cursor-pointer"
                    />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Additional empirical summary row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-5">
          <div className="text-xs font-medium text-[#64748B]">Phơi nhiễm khó bảo trì</div>
          <div className="mt-1.5 font-mono text-2xl font-semibold tabular-nums text-[#0F172A]">
            {empirical.maintenanceLossExposurePct}%
          </div>
          <div className="mt-1 text-xs text-[#64748B]">
            Thiếu backup hoặc chưa ghi nhận công nghệ (tech stack)
          </div>
        </div>
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-5">
          <div className="text-xs font-medium text-[#64748B]">Tỷ lệ nghi trùng lặp từ khóa</div>
          <div className="mt-1.5 font-mono text-2xl font-semibold tabular-nums text-[#0F172A]">
            {empirical.duplicateExposurePct}%
          </div>
          <div className="mt-1 text-xs text-[#64748B]">
            Số dự án đang mở trùng từ khóa mục tiêu (SOP-01)
          </div>
        </div>
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-5">
          <div className="text-xs font-medium text-[#64748B]">Độ dày nhật ký thực tế</div>
          <div className="mt-1.5 font-mono text-2xl font-semibold tabular-nums text-[#0F172A]">
            {empirical.totalSessionsLogged}
            <span className="text-sm font-normal text-[#64748B]"> phiên · </span>
            {empirical.totalVersionsLogged}
            <span className="text-sm font-normal text-[#64748B]"> bản</span>
          </div>
          <div className="mt-1 text-xs text-[#64748B]">
            Tổng bản ghi SOP-02 và lịch sử phiên bản đã lưu
          </div>
        </div>
      </div>
    </div>
  );
};
