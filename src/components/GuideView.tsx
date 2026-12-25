import React, { useState } from "react";
import { ArrowRight, ChevronDown, ChevronRight, Download, ShieldAlert } from "lucide-react";
import { AppView } from "../types";

interface GuideViewProps {
  onNavigate: (view: AppView) => void;
}

const GUIDE_SECTIONS = [
  {
    id: "dashboard",
    title: "Tổng quan thống kê",
    targetView: AppView.DASHBOARD,
    summary: "Theo dõi nhanh toàn bộ số lượng dự án, tỷ lệ đạt KPI và các hồ sơ đang thiếu thông tin quan trọng.",
    steps: [
      "Nhìn 4 chỉ số trên cùng để nắm tổng số ứng dụng, số hồ sơ chưa xác nhận, số dự án thiếu backup/mã nguồn và tổng chi phí định kỳ mỗi tháng.",
      "Nhấp trực tiếp vào từng ô chỉ số để chuyển sang Danh mục đã lọc sẵn đúng nhóm cần xử lý.",
      "Kiểm tra biểu đồ Phân bổ theo trạng thái và chuyển đổi qua lại giữa Loại app / AI Builder ở khung Phân tích cơ cấu.",
      "Xem khung Cảnh báo hồ sơ cần xử lý để phát hiện sớm từ khóa nghi trùng lặp (SOP-01) và nhấp nút Cập nhật để bổ sung ngay.",
    ],
  },
  {
    id: "projects",
    title: "Danh mục ứng dụng & Chi tiết hồ sơ",
    targetView: AppView.PROJECTS,
    summary: "Tìm kiếm trước khi tạo mới, quản lý vòng đời và lưu đầy đủ ngữ cảnh kỹ thuật cho từng ứng dụng.",
    steps: [
      "Dùng ô tìm kiếm và các bộ lọc (Trạng thái, AI Builder, Loại app, Chưa xác nhận, Thiếu backup, Thiếu nguồn mã, Có phí định kỳ) để kiểm tra dự án cũ đã tồn tại hay chưa.",
      "Nhấp nút Thêm dự án ở góc trên bên phải để mở hộp thoại tạo nhanh dưới 1 phút. Khi gõ tên, hệ thống sẽ tự gợi ý nếu có dự án gần giống.",
      "Nhấp vào bất kỳ dòng nào trong bảng để mở ngăn chi tiết gồm 6 tab: Tổng quan, Phiên làm việc, Nguồn mã & Hạ tầng, Vault & Bảo mật, Backup & Chi phí, Phiên bản & Ghi chú.",
      "Sau khi kiểm tra thực tế, bấm Xác nhận hồ sơ ở tab Tổng quan để chuyển dự án từ trạng thái chờ duyệt sang hồ sơ chính thức.",
      "Mỗi khi hoàn tất một buổi làm việc với AI, mở tab Phiên, ghi tóm tắt prompt, thay đổi đã làm, quyết định kỹ thuật, lỗi còn lại và tick checklist SOP-05 trước khi bấm Lưu thay đổi.",
    ],
  },
  {
    id: "research",
    title: "Thống kê nghiên cứu",
    targetView: AppView.RESEARCH,
    summary: "Tra cứu bằng chứng khoa học và mô hình 6 dạng thất thoát trong báo cáo AI App Overload.",
    steps: [
      "Đọc lưu ý giới hạn nghiên cứu ở đầu trang: AI App Overload là khung khái niệm đề xuất, không cộng gộp số liệu giữa các nghiên cứu khác bối cảnh.",
      "Theo dõi biểu đồ nghịch lý năng suất (Vella & Blincoe, 2026), tỷ lệ vấn đề mã nguồn AI còn tồn tại (Liu et al., 2026) và quy mô mẫu các nghiên cứu.",
      "Lọc danh mục nghiên cứu theo chủ đề (Nhận thức, Bảo mật, Năng suất AI, Nợ kỹ thuật) và mở liên kết Nguồn gốc khi cần trích dẫn.",
    ],
  },
  {
    id: "sop",
    title: "Quy trình SOP & Kiểm toán tuân thủ",
    targetView: AppView.SOP,
    summary: "Đối chiếu trạng thái Đạt / Thiếu của từng dự án và dùng checklist SOP-01 đến SOP-06.",
    steps: [
      "Xem Bảng kiểm toán hồ sơ thực tế để biết ngay dự án nào đạt 5/5 tiêu chí (Xác nhận, Nguồn mã, Backup, Vault Ref, Next Action).",
      "Nhấp trực tiếp vào dòng dự án còn mục Thiếu để mở ngăn chỉnh sửa.",
      "Mở từng mục SOP-01 đến SOP-06 bên dưới và tick các bước đã hoàn thành trong phiên làm việc.",
      "Đối chiếu bảng Phân loại dữ liệu (Công khai, Nội bộ, Nhạy cảm, Bí mật xác thực) để biết loại thông tin nào được phép lưu trong ứng dụng.",
    ],
  },
  {
    id: "recall",
    title: "Truy vấn AI (AI Project Recall)",
    targetView: AppView.RECALL,
    summary: "Hỏi đáp bằng tiếng Việt dựa hoàn toàn trên dữ liệu hồ sơ đã lưu và số liệu nghiên cứu đính kèm.",
    steps: [
      "Chọn nhanh một trong các câu hỏi gợi ý hoặc gõ câu hỏi tự nhiên (ví dụ: 'Ứng dụng nào chưa có backup?' hoặc 'Dự án nào làm bằng Gemini?').",
      "Hệ thống chỉ trả lời dựa trên dữ liệu hiện có. Mọi trường UNKNOWN sẽ được báo rõ là chưa có dữ liệu thay vì tự suy đoán URL, mật khẩu hay trạng thái.",
      "Không dán mật khẩu, API key hoặc thông tin nhạy cảm vào khung chat truy vấn AI.",
    ],
  },
  {
    id: "backup",
    title: "Sao lưu, xuất & khôi phục dữ liệu",
    targetView: AppView.BACKUP,
    summary: "Chủ động giữ bản sao độc lập ở định dạng mở JSON và Markdown.",
    steps: [
      "Bấm Tải xuống tệp .JSON sau mỗi đợt cập nhật quan trọng để lưu bản sao khôi phục nguyên trạng (bao gồm lịch sử phiên và phiên bản).",
      "Bấm Tải xuống tệp .MD nếu muốn xuất báo cáo thống kê và bảng danh mục để lưu vào Git, Notion hoặc Obsidian.",
      "Khi khôi phục từ tệp JSON, chọn Gộp theo mã dự án (giữ dự án cũ, cập nhật mã trùng) hoặc Thay thế toàn bộ danh mục hiện tại.",
      "Chỉ bấm Đặt lại dữ liệu mẫu khi bạn thực sự muốn quay về 5 hồ sơ khởi đầu APP-001 đến APP-005.",
    ],
  },
];

const ROUTINE_CADENCE = [
  {
    period: "Trước khi tạo app",
    action: "Tìm trong Danh mục trước khi mở cuộc chat AI mới. Nếu đã có app tương tự thì cập nhật dự án cũ thay vì tạo lại (SOP-01).",
  },
  {
    period: "Cuối mỗi phiên làm việc",
    action: "Ghi tóm tắt thay đổi, lỗi còn lại, phiên bản, cập nhật hành động tiếp theo (next_action) và rà soát checklist SOP-05.",
  },
  {
    period: "Hàng tuần",
    action: "Mở Tổng quan để rà soát các dự án đang xây dựng, việc đến hạn và cảnh báo thiếu thông tin.",
  },
  {
    period: "Hàng tháng",
    action: "Kiểm tra URL production, hosting, domain, ngày gia hạn và chi phí định kỳ. Xuất 1 bản sao lưu JSON.",
  },
  {
    period: "Hàng quý",
    action: "Kiểm thử khả năng khôi phục từ bản backup, rà soát quyền truy cập trong vault và chuyển app không dùng nữa sang ARCHIVED hoặc RETIRED.",
  },
];

const FAQ_ITEMS = [
  {
    q: "Dữ liệu dự án của tôi được lưu ở đâu?",
    a: "Ứng dụng hoạt động theo hướng local-first: toàn bộ hồ sơ được lưu trong localStorage của trình duyệt hiện tại. Nếu bạn xóa dữ liệu trình duyệt hoặc đổi máy, hãy vào mục Sao lưu để xuất tệp .JSON và nhập lại ở thiết bị mới.",
  },
  {
    q: "Vì sao các dự án mẫu APP-001 đến APP-005 có nhiều mục UNKNOWN?",
    a: "Theo quy tắc SOP, hệ thống không được tự bịa URL, công nghệ, nhà cung cấp hay trạng thái chưa được kiểm chứng. Bạn cần kiểm tra lại thực tế, điền thông tin đúng rồi bấm Xác nhận hồ sơ.",
  },
  {
    q: "Nếu vô tình dán API key hoặc mật khẩu vào hồ sơ thì sao?",
    a: "Hệ thống tích hợp bộ lọc cảnh báo SOP-04 và sẽ chặn lưu khi phát hiện chuỗi giống API key (sk-..., AIza..., ghp_...), private key hoặc dòng có dạng password=... . Hãy xóa chuỗi đó và chỉ lưu tên mục trong password manager.",
  },
  {
    q: "Tôi nên xử lý hai dự án nghi trùng lặp (ví dụ PDF Toolkit V4 và PDF Splitter) như thế nào?",
    a: "Hãy kiểm tra mã nguồn cả hai dự án. Nếu cùng chức năng, gộp tính năng vào một hồ sơ chính và chuyển hồ sơ còn lại sang trạng thái Lưu trữ (ARCHIVED) kèm ghi chú lý do để tránh nhầm lẫn về sau.",
  },
  {
    q: "Tại sao Truy vấn AI báo lỗi kết nối hoặc chưa cấu hình khóa?",
    a: "Tính năng Truy vấn AI gọi máy chủ backend /api/recall bằng GEMINI_API_KEY được cấu hình sẵn trong mục Settings > Secrets. Nếu chưa có khóa hoặc hết hạn mức, thông báo lỗi chi tiết sẽ hiển thị trực tiếp trong khung trò chuyện.",
  },
];

const MARKDOWN_GUIDE = `# Hướng dẫn sử dụng — AI Project Memory & Control Center (AIPMCC)

Tài liệu hướng dẫn vận hành ứng dụng thống kê và quản trị vòng đời ứng dụng tạo bằng AI (local-first).

## 1. Bắt đầu nhanh trong 3 bước
1. **Rà soát hồ sơ khởi đầu (APP-001 → APP-005):** Mở mục **Danh mục**, nhấp vào từng dự án, thay thế các mục \`UNKNOWN\` bằng thông tin thực tế (nguồn mã, URL, AI builder, backup, vault reference) và bấm **Xác nhận hồ sơ**.
2. **Xem bảng thống kê:** Mở mục **Tổng quan** để kiểm tra tỷ lệ hoàn thiện hồ sơ theo KPI mục tiêu (≥ 95% xác nhận, ≥ 95% có nguồn mã, 100% có backup, 100% có vault reference, ≥ 95% có next action) và cảnh báo nghi trùng lặp.
3. **Sao lưu định kỳ:** Mở mục **Sao lưu** để xuất tệp \`.JSON\` (khôi phục nguyên trạng) và \`.MD\` (báo cáo dễ đọc).

## 2. Chức năng từng mục
- **Tổng quan:** 4 chỉ số tổng hợp, biểu đồ trạng thái, cơ cấu Loại app / AI Builder, mức đạt KPI và cảnh báo tự động.
- **Danh mục:** Tìm kiếm trước khi tạo mới (SOP-01), bộ lọc nhanh và ngăn chi tiết 6 tab (Tổng quan, Phiên làm việc, Nguồn mã & Hạ tầng, Vault & Bảo mật, Backup & Chi phí, Phiên bản & Ghi chú).
- **Nghiên cứu:** Biểu đồ thực nghiệm, mô hình 6 dạng thất thoát và danh mục tài liệu tham khảo từ báo cáo AI App Overload V1.0.
- **Quy trình SOP:** Bảng kiểm toán Đạt/Thiếu cho toàn bộ dự án, checklist tương tác SOP-01 đến SOP-06 và bảng phân loại dữ liệu.
- **Truy vấn AI:** Hỏi đáp tiếng Việt trên đúng dữ liệu hồ sơ đã lưu; báo rõ khi gặp trường \`UNKNOWN\`.
- **Sao lưu:** Xuất JSON/Markdown, nhập JSON theo chế độ Gộp hoặc Thay thế và đặt lại dữ liệu mẫu.

## 3. Lịch vận hành định kỳ (SOP-06)
- **Trước khi tạo app:** Tìm trong Danh mục để tránh tạo trùng.
- **Cuối mỗi phiên làm việc:** Ghi tóm tắt thay đổi, lỗi còn lại, phiên bản, hành động tiếp theo và tick checklist SOP-05.
- **Hàng tuần:** Rà soát dự án đang xây dựng và việc đến hạn.
- **Hàng tháng:** Kiểm tra URL, hosting, domain, chi phí và xuất bản sao lưu JSON.
- **Hàng quý:** Kiểm thử khôi phục backup, quyền truy cập vault và lưu trữ app không còn sử dụng.

## 4. Quy tắc bảo mật (SOP-04)
- **Nên ghi:** Tên mục tham chiếu trong password manager (ví dụ: \`Bitwarden / APP-001 - Admin\`), phương thức đăng nhập (ví dụ: \`Google OAuth + MFA\`).
- **Tuyệt đối không ghi:** Mật khẩu dạng văn bản thuần, API key, access token, private key hoặc recovery code.

## 5. Lưu ý dữ liệu cục bộ
Dữ liệu được lưu trong trình duyệt hiện tại (\`localStorage\`). Hãy tải xuống tệp \`.JSON\` thường xuyên để giữ bản sao độc lập và chuyển dữ liệu giữa các thiết bị.
`;

export const GuideView: React.FC<GuideViewProps> = ({ onNavigate }) => {
  const [openId, setOpenId] = useState<string>("dashboard");

  const handleDownloadGuide = () => {
    const blob = new Blob([MARKDOWN_GUIDE], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "USER_GUIDE.md";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#0F172A]">
            Hướng dẫn sử dụng
          </h1>
          <p className="mt-1 text-sm text-[#475569]">
            Quy trình từng bước để thống kê, cập nhật, bảo mật và sao lưu toàn bộ ứng dụng tạo bằng AI trong AIPMCC.
          </p>
        </div>
        <button
          type="button"
          onClick={handleDownloadGuide}
          className="inline-flex items-center gap-1.5 self-start px-4 py-2 text-xs font-medium text-[#0F172A] bg-white border border-[#CBD5E1] rounded-lg hover:bg-[#F8FAFC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="w-4 h-4" />
          Tải USER_GUIDE.md
        </button>
      </div>

      {/* Quick Start 3 Steps */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-6">
        <h2 className="text-base font-semibold text-[#0F172A] mb-4">
          Bắt đầu nhanh trong 3 bước
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-1.5">
            <div className="font-mono text-xs font-semibold text-[#1D4ED8]">01. Xác nhận hồ sơ</div>
            <p className="text-sm text-[#334155] leading-relaxed">
              Mở mục Danh mục, kiểm tra 5 hồ sơ khởi đầu (APP-001 đến APP-005), điền thông tin thực tế thay cho mục <span className="font-mono text-xs">UNKNOWN</span> và bấm Xác nhận hồ sơ.
            </p>
          </div>
          <div className="space-y-1.5">
            <div className="font-mono text-xs font-semibold text-[#1D4ED8]">02. Theo dõi thống kê</div>
            <p className="text-sm text-[#334155] leading-relaxed">
              Kiểm tra mục Tổng quan để xem tỷ lệ đạt KPI theo SOP, các cảnh báo thiếu backup/mã nguồn và dự án nghi trùng lặp trước khi tạo ứng dụng mới.
            </p>
          </div>
          <div className="space-y-1.5">
            <div className="font-mono text-xs font-semibold text-[#1D4ED8]">03. Sao lưu định kỳ</div>
            <p className="text-sm text-[#334155] leading-relaxed">
              Vào mục Sao lưu sau mỗi đợt cập nhật lớn để tải tệp <span className="font-mono text-xs">.JSON</span> (khôi phục nguyên trạng) hoặc <span className="font-mono text-xs">.MD</span> (báo cáo tổng hợp).
            </p>
          </div>
        </div>
      </div>

      {/* Feature-by-feature Accordion */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden divide-y divide-[#E2E8F0]">
        <div className="p-6">
          <h2 className="text-base font-semibold text-[#0F172A]">
            Hướng dẫn từng mục chức năng
          </h2>
          <p className="text-xs text-[#64748B] mt-0.5">
            Chọn từng mục để xem thao tác chi tiết và mở nhanh màn hình tương ứng.
          </p>
        </div>

        {GUIDE_SECTIONS.map((section) => {
          const isOpen = openId === section.id;
          return (
            <div key={section.id}>
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? "" : section.id)}
                className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#F8FAFC] transition-colors cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-[#0F172A]">{section.title}</div>
                  <div className="mt-0.5 text-xs text-[#64748B]">{section.summary}</div>
                </div>
                {isOpen ? (
                  <ChevronDown className="w-4 h-4 text-[#64748B] shrink-0" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-[#64748B] shrink-0" />
                )}
              </button>

              {isOpen && (
                <div className="px-6 pb-5 pt-2 bg-[#F8FAFC] border-t border-[#E2E8F0] space-y-3">
                  <ol className="list-decimal list-inside space-y-2 text-sm text-[#334155] leading-relaxed">
                    {section.steps.map((step, idx) => (
                      <li key={idx}>{step}</li>
                    ))}
                  </ol>
                  <button
                    type="button"
                    onClick={() => onNavigate(section.targetView)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1D4ED8] hover:text-[#1E3A8A] pt-1 cursor-pointer"
                  >
                    Mở mục {section.title}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Security Rules (SOP-04) */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-4">
        <div className="flex items-start gap-2.5">
          <ShieldAlert className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />
          <div>
            <h2 className="text-base font-semibold text-[#0F172A]">
              Quy tắc bảo mật bắt buộc (SOP-04)
            </h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              Bộ lọc bảo vệ trong ứng dụng sẽ tự động chặn lưu nếu phát hiện chuỗi giống API key, private key hoặc mật khẩu thô.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-[#E2E8F0]">
          <div className="space-y-2">
            <div className="text-xs font-semibold text-[#15803D]">Nên ghi trong hồ sơ AIPMCC</div>
            <ul className="space-y-1.5 text-sm text-[#334155] list-disc list-inside">
              <li>Tên mục tham chiếu: <span className="font-mono text-xs">Bitwarden / APP-001 - Admin</span></li>
              <li>Phương thức xác thực: <span className="font-mono text-xs">Google OAuth + MFA</span></li>
              <li>Vị trí lưu kho sao lưu và ngày gia hạn dịch vụ.</li>
              <li>Liên kết tới cuộc hội thoại AI gốc (không chứa khóa bí mật).</li>
            </ul>
          </div>
          <div className="space-y-2">
            <div className="text-xs font-semibold text-[#B91C1C]">Tuyệt đối không ghi</div>
            <ul className="space-y-1.5 text-sm text-[#334155] list-disc list-inside">
              <li>Mật khẩu đăng nhập dạng văn bản thuần.</li>
              <li>API key, access token, JWT hoặc session cookie.</li>
              <li>Private key, chứng chỉ ký APK (keystore password) hoặc recovery code.</li>
              <li>Dán trực tiếp các bí mật trên vào khung Truy vấn AI.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Routine Cadence Table */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
        <div className="p-6 border-b border-[#E2E8F0]">
          <h2 className="text-base font-semibold text-[#0F172A]">
            Lịch vận hành định kỳ (SOP-06)
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-xs font-medium text-[#64748B]">
              <tr>
                <th className="py-3 px-6 whitespace-nowrap">Chu kỳ</th>
                <th className="py-3 px-6">Việc cần làm</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {ROUTINE_CADENCE.map((row) => (
                <tr key={row.period}>
                  <td className="py-3 px-6 font-medium text-[#0F172A] whitespace-nowrap align-top">
                    {row.period}
                  </td>
                  <td className="py-3 px-6 text-[#334155] align-top">{row.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* FAQ */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl divide-y divide-[#E2E8F0] overflow-hidden">
        <div className="p-6">
          <h2 className="text-base font-semibold text-[#0F172A]">Câu hỏi thường gặp</h2>
        </div>
        {FAQ_ITEMS.map((item) => (
          <div key={item.q} className="p-6 space-y-1.5">
            <h3 className="text-sm font-semibold text-[#0F172A]">{item.q}</h3>
            <p className="text-sm text-[#475569] leading-relaxed">{item.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
