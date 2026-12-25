# Hướng dẫn sử dụng — AI Project Memory & Control Center (AIPMCC)

Tài liệu hướng dẫn vận hành ứng dụng thống kê và quản trị vòng đời các ứng dụng tạo bằng AI theo quy trình SOP local-first.

## 1. Bắt đầu nhanh trong 3 bước

1. **Rà soát hồ sơ khởi đầu (`APP-001` đến `APP-005`):**
   - Mở mục **Danh mục**.
   - Nhấp vào từng dự án, thay thế các mục `UNKNOWN` bằng thông tin thực tế (nguồn mã, URL, AI builder, backup, vault reference).
   - Bấm **Xác nhận hồ sơ** ở tab **Tổng quan**.
2. **Xem bảng thống kê và cảnh báo:**
   - Mở mục **Tổng quan** để theo dõi tổng số dự án, tỷ lệ đạt KPI theo SOP (≥ 95% xác nhận, ≥ 95% có nguồn mã, 100% có backup, 100% có vault reference, ≥ 95% có next action).
   - Kiểm tra cảnh báo **nghi trùng lặp** (SOP-01) và nhấp trực tiếp vào từng dự án để cập nhật.
3. **Sao lưu định kỳ:**
   - Mở mục **Sao lưu** để tải tệp `.JSON` (dùng để khôi phục nguyên trạng) hoặc tệp `.MD` (báo cáo dễ đọc lưu vào Git, Notion hoặc Obsidian).

## 2. Chức năng từng mục

- **Tổng quan:** 4 chỉ số tổng hợp, biểu đồ phân bổ theo trạng thái, cơ cấu Loại app / AI Builder, mức đạt KPI và cảnh báo hồ sơ cần xử lý.
- **Danh mục:** Tìm kiếm trước khi tạo mới (SOP-01), bộ lọc nhanh (`Chưa xác nhận`, `Thiếu backup`, `Thiếu nguồn mã`, `Có phí định kỳ`) và ngăn chi tiết 6 tab:
  1. Tổng quan & Xác nhận
  2. Phiên làm việc (SOP-02 & SOP-05)
  3. Nguồn mã & Hạ tầng
  4. Vault & Bảo mật
  5. Backup & Chi phí
  6. Phiên bản & Ghi chú
- **Nghiên cứu:** Gồm 3 tab chuyên sâu:
  - *Bằng chứng quốc tế:* Biểu đồ thực nghiệm, mô hình 6 dạng thất thoát và danh mục trích dẫn từ báo cáo `AI APP OVERLOAD`.
  - *Đo lường thực nghiệm:* Đồng hồ bấm giờ đo thực tế **Recall Time** (ngưỡng ≤ 30s), chỉ số phơi nhiễm (tỷ lệ phát hành, dự án mồ côi, mất ngữ cảnh/quyền truy cập) và biểu đồ ma trận rủi ro tương tác.
  - *Phân tích & Xuất dữ liệu:* Xuất CSV ẩn danh cho Excel/R/Python, tạo báo cáo phân tích đối chiếu bằng AI và lộ trình nâng cấp nghiên cứu chuẩn học thuật.
- **Quy trình SOP:** Bảng kiểm toán Đạt / Thiếu của toàn bộ dự án, checklist tương tác SOP-01 đến SOP-06 và bảng phân loại dữ liệu.
- **Truy vấn AI:** Hỏi đáp bằng tiếng Việt dựa hoàn toàn trên dữ liệu hồ sơ đã lưu; báo rõ khi gặp trường `UNKNOWN`, không tự suy đoán.
- **Sao lưu:** Xuất JSON/Markdown, nhập bản sao lưu JSON (chế độ Gộp hoặc Thay thế) và đặt lại 5 hồ sơ mẫu khởi đầu.
- **Hướng dẫn:** Tài liệu tra cứu trực tiếp trong ứng dụng kèm nút tải `USER_GUIDE.md`.

## 3. Lịch vận hành định kỳ (SOP-06)

- **Trước khi tạo app:** Tìm trong **Danh mục** để tránh tạo trùng.
- **Cuối mỗi phiên làm việc:** Ghi tóm tắt thay đổi, lỗi còn lại, phiên bản, cập nhật hành động tiếp theo (`next_action`) và tick checklist SOP-05.
- **Hàng tuần:** Rà soát dự án đang xây dựng và việc đến hạn.
- **Hàng tháng:** Kiểm tra URL production, hosting, domain, ngày gia hạn, chi phí định kỳ và xuất 1 bản sao lưu JSON.
- **Hàng quý:** Kiểm thử khả năng khôi phục từ backup, rà soát quyền truy cập trong vault và chuyển app ngừng dùng sang `ARCHIVED` hoặc `RETIRED`.

## 4. Quy tắc bảo mật bắt buộc (SOP-04)

- **Nên ghi trong AIPMCC:** Tên mục tham chiếu trong password manager (ví dụ `Bitwarden / APP-001 - Admin`), phương thức xác thực (ví dụ `Google OAuth + MFA`), nơi sao lưu và liên kết hội thoại AI không chứa bí mật.
- **Tuyệt đối không ghi:** Mật khẩu dạng văn bản thuần, API key, access token, private key, mật khẩu keystore hoặc recovery code. Ứng dụng sẽ chặn lưu nếu phát hiện chuỗi nhạy cảm phổ biến.

## 5. Câu hỏi thường gặp

- **Dữ liệu lưu ở đâu?** Trong `localStorage` của trình duyệt hiện tại (local-first). Hãy xuất tệp `.JSON` thường xuyên để tránh mất dữ liệu khi xóa bộ nhớ trình duyệt hoặc chuyển máy.
- **Xử lý ứng dụng nghi trùng lặp thế nào?** So sánh mã nguồn cả hai dự án (ví dụ `APP-003` PDF Toolkit V4 và `APP-004` PDF Splitter), giữ lại bản chính và chuyển bản còn lại sang `ARCHIVED`.
- **Truy vấn AI báo lỗi kết nối/khóa?** Tính năng này gọi máy chủ `/api/recall` dùng `GEMINI_API_KEY` trong mục **Settings > Secrets**. Nếu chưa cấu hình hoặc hết hạn mức, lỗi sẽ hiển thị trực tiếp trong khung trò chuyện.
