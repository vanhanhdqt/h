# AI APP OVERLOAD

## Nghiên cứu hiện tượng quá tải ứng dụng, trí nhớ và quản lý dự án trong thời đại AI

**Phiên bản:** 1.0\
**Ngày:** 24/12/2026\
**Loại tài liệu:** Nghiên cứu tổng hợp + đề xuất SOP + đặc tả sản phẩm\
**Mục tiêu:** Giúp cá nhân tạo nhiều ứng dụng bằng AI nhưng vẫn nhớ,
tìm, đăng nhập, vận hành, bảo trì và kiểm soát được toàn bộ tài sản số
của mình.

------------------------------------------------------------------------

## 1. Tóm tắt điều hành

Người dùng AI ngày càng có thể tạo ứng dụng, website, script, chatbot và
quy trình tự động hóa trong thời gian ngắn. Tuy nhiên, khả năng tạo
nhanh không tự động tạo ra khả năng quản lý lâu dài.

Một người có thể: - Tạo nhiều ứng dụng trong một ngày. - Quên tên, mục
đích, nơi lưu mã nguồn hoặc nơi triển khai. - Không nhớ ứng dụng dùng
công nghệ, dịch vụ, API hay cơ sở dữ liệu nào. - Quên tài khoản quản
trị, đường dẫn đăng nhập hoặc cách khôi phục quyền truy cập. - Không
biết ứng dụng nào là bản mới nhất, bản nào đang chạy và bản nào chỉ là
thử nghiệm. - Không dám sửa vì không biết sửa có làm hỏng ứng dụng đang
hoạt động hay không. - Tạo thêm một ứng dụng mới thay vì tìm lại hoặc
sửa ứng dụng cũ.

Đây là vấn đề thực tế có thể hiểu qua sự giao thoa của nhiều khái niệm
đã được nghiên cứu: cognitive offloading, intention offloading,
information overload, password fatigue, context switching, technical
debt và software maintenance burden.

**AI APP OVERLOAD** trong tài liệu này là tên gọi đề xuất cho hiện tượng
tổng hợp: *số lượng ứng dụng, dự án, tài khoản và quyết định kỹ thuật
được tạo ra tăng nhanh hơn năng lực ghi nhớ, lập danh mục, hiểu, bảo trì
và kiểm soát của người tạo.*

Đây chưa phải một chẩn đoán y khoa hay một thuật ngữ khoa học đã được
chuẩn hóa. Không nên suy diễn rằng người gặp hiện tượng này mắc bệnh suy
giảm trí nhớ. Đây có thể là vấn đề thiết kế quy trình, tải nhận thức,
quản lý thông tin và an ninh tài khoản.

### Kết luận chính

Không nên cố gắng yêu cầu con người nhớ nhiều hơn. Cần xây một **hệ
thống trí nhớ bên ngoài có cấu trúc**, tự động ghi nhận tài sản phần mềm
sau mỗi phiên làm việc với AI.

Giải pháp đề xuất: **AI PROJECT MEMORY & CONTROL CENTER (AIPMCC)** ---
một "bộ nhớ trung tâm" quản lý toàn bộ ứng dụng do người dùng tạo bằng
Gemini, ChatGPT, Claude, Cursor, Replit, Lovable, Bolt hoặc các nền tảng
khác.

------------------------------------------------------------------------

## 2. Nghiên cứu thế giới: Những hiện tượng liên quan

### 2.1. Cognitive Offloading -- Chuyển gánh nặng ghi nhớ sang công cụ

Con người thường dùng giấy ghi chú, lịch, danh sách công việc, điện
thoại và phần mềm để giảm nhu cầu phải nhớ mọi thứ trong đầu.

Tổng quan nghiên cứu của Richmond và Taylor đăng trên *Nature Reviews
Psychology* (2025) mô tả lợi ích và chi phí của cognitive offloading.
Việc lưu thông tin ra công cụ ngoài có thể cải thiện hiệu suất thực hiện
nhiệm vụ; tuy nhiên, khi bất ngờ mất quyền truy cập vào ghi chú đã lưu,
hiệu suất có thể thấp hơn so với trường hợp không phụ thuộc vào công cụ
đó.

**Liên hệ với AI:** Khi AI tạo phần lớn mã nguồn, cấu hình và hướng dẫn,
người dùng có thể nhớ mục tiêu nhưng không lưu được đường dẫn, quyết
định kỹ thuật, trạng thái và cách khôi phục dự án.

Nguồn: - https://www.nature.com/articles/s44159-025-00432-2

### 2.2. Intention Offloading -- Gửi ý định cho công cụ ghi nhớ

Tổng quan của Gilbert và cộng sự về intention offloading giải thích cách
con người dùng lịch, nhật ký, vật nhắc việc và cảnh báo điện thoại để
nhớ thực hiện một việc trong tương lai.

Nghiên cứu kết luận việc chuyển ý định sang công cụ bên ngoài có thể rất
hiệu quả, nhưng chiến lược sử dụng công cụ có khác biệt giữa các cá
nhân.

**Ứng dụng:** Không chỉ lưu thông tin ứng dụng; hệ thống phải lưu cả
việc cần làm tiếp theo, thời điểm cần kiểm tra, gia hạn tên miền, sao
lưu và rà soát quyền truy cập.

Nguồn: - https://pmc.ncbi.nlm.nih.gov/articles/PMC9971128/

### 2.3. Password Fatigue -- Mệt mỏi vì mật khẩu

Khảo sát do Beyond Identity công bố ghi nhận tình trạng mệt mỏi vì mật
khẩu ở người dùng tại Mỹ. Đây là khảo sát của doanh nghiệp, không đại
diện cho toàn thế giới.

Nghiên cứu trên *Computers & Security* năm 2025 của Woods và Siponen sử
dụng hai nghiên cứu dọc 10 và 12 tuần, phân tích hơn 20.000 lượt ghi nhớ
mật khẩu. Công trình xem xét cách ghi nhớ mật khẩu, nhiễu trí nhớ và
hành vi sử dụng mật khẩu.

**Ứng dụng:** Hệ thống quản lý dự án phải liên kết tới password manager
an toàn, không tự lưu mật khẩu thô trong ghi chú, bảng tính hoặc file
Markdown.

Nguồn: -
https://www.beyondidentity.com/resource/measuring-password-fatigue-usability-and-cybersecurity-impacts-study -
https://www.sciencedirect.com/science/article/pii/S0167404825002342

### 2.4. Productivity Paradox -- Năng suất tăng nhưng tải nhận thức thay đổi

Nghiên cứu dài hạn năm 2026 về AI coding assistants của Vella và Blincoe
khảo sát kỹ sư phần mềm qua hai đợt; nhóm ghép cặp dài hạn có 95 người.
Nghiên cứu ghi nhận AI làm giảm thời gian viết mã đối với nhiều người,
nhưng cũng chuyển công việc sang định hướng, kiểm tra và sửa đầu ra. Tỷ
lệ người tham gia báo cáo trải nghiệm công việc xấu đi ở ít nhất một
khía cạnh tăng từ 14% lên 27% trong nhóm ghép cặp.

Đây là nghiên cứu về kỹ sư phần mềm, không phải nghiên cứu trực tiếp về
người dùng cá nhân tạo app. Tuy nhiên, nó hỗ trợ nhận định rằng AI thay
đổi phân bổ công việc chứ không xóa bỏ mọi gánh nặng.

Nguồn: - https://arxiv.org/abs/2605.23135

### 2.5. Technical Debt -- Nợ kỹ thuật do tốc độ tạo mã

Nghiên cứu *Debt Behind the AI Boom* năm 2026 phân tích 302.600 commit
được xác minh là do AI tạo trên 6.299 repository GitHub. Nhóm nghiên cứu
phát hiện 484.366 vấn đề mã nguồn; 22,7% vấn đề được theo dõi vẫn tồn
tại ở phiên bản mới nhất trong phạm vi nghiên cứu.

Một nghiên cứu của Microsoft Research tại MSR 2026 về Cursor cũng ghi
nhận tốc độ phát triển dự án tăng trong ngắn hạn, đồng thời số cảnh báo
phân tích tĩnh và độ phức tạp mã tăng trong mẫu nghiên cứu.

Các kết quả này không chứng minh mọi mã AI đều kém chất lượng. Chúng cho
thấy việc tạo nhanh cần đi cùng kiểm thử, quản lý phiên bản và bảo trì.

Nguồn: - https://arxiv.org/abs/2603.28592 -
https://www.microsoft.com/en-us/research/publication/speed-at-the-cost-of-quality-how-cursor-ai-increases-short-term-velocity-and-long-term-complexity-in-open-source-projects/

### 2.6. Tăng số lượng dự án không đồng nghĩa tăng số sản phẩm được duy trì

NBER Working Paper 35275 năm 2026 phân tích dữ liệu hơn 500.000 nhà phát
triển GitHub và dữ liệu sử dụng AI. Kết quả cho thấy hoạt động viết mã
tăng mạnh hơn mức tăng số dự án và số bản phát hành. Điều này gợi ý có
nút thắt giữa việc tạo ra đầu ra và biến chúng thành sản phẩm được phát
hành, sử dụng.

Nguồn: - https://doi.org/10.3386/w35275

------------------------------------------------------------------------

## 3. Tổng hợp: Bản chất vấn đề

Có thể mô hình hóa hiện tượng thành chuỗi:

`AI giúp tạo nhanh → số dự án tăng → thông tin và tài khoản tăng → chuyển đổi ngữ cảnh liên tục → thiếu ghi nhận → quên trạng thái → khó bảo trì → tạo lại hoặc bỏ quên`

### 3.1. Sáu dạng thất thoát

  -----------------------------------------------------------------------
  Dạng thất thoát         Biểu hiện               Hậu quả
  ----------------------- ----------------------- -----------------------
  Memory loss             Quên app đã tạo, mục    Tạo trùng, bỏ quên
                          đích, tính năng         

  Context loss            Quên AI đã làm gì,      Không thể tiếp tục
                          quyết định nào đã chốt  chính xác

  Access loss             Quên URL, tài khoản,    Mất thời gian khôi
                          nơi lưu thông tin đăng  phục, nguy cơ mất quyền
                          nhập                    

  Version loss            Không biết bản nào mới  Sửa nhầm, ghi đè, mất
                          nhất                    dữ liệu

  Ownership loss          Không biết dịch vụ nào  Phí phát sinh, phụ
                          đang trả phí hoặc giữ   thuộc dịch vụ
                          dữ liệu                 

  Maintenance loss        Không biết công nghệ,   Ứng dụng xuống cấp,
                          API, cách chạy và       không dám sửa
                          backup                  
  -----------------------------------------------------------------------

### 3.2. Vòng xoáy tạo lại

1.  Người dùng quên dự án cũ.
2.  Tìm không ra mã nguồn hoặc thông tin.
3.  Mô tả lại yêu cầu cho AI.
4.  AI tạo ứng dụng mới.
5.  Có thêm một bộ URL, tài khoản, cấu hình và phiên bản.
6.  Khối lượng cần quản lý tiếp tục tăng.

**Điểm cần phá vỡ:** Mọi phiên làm việc tạo hoặc thay đổi ứng dụng phải
tự động để lại một bản ghi chuẩn có thể tìm lại.

------------------------------------------------------------------------

## 4. Giải pháp đề xuất: AI PROJECT MEMORY & CONTROL CENTER

### 4.1. Mục tiêu

Tạo một hệ thống trung tâm trả lời ngay các câu hỏi:

-   Tôi đã tạo những ứng dụng nào?
-   Ứng dụng này dùng để làm gì?
-   Tôi đã tạo nó bằng AI nào?
-   Mã nguồn nằm ở đâu?
-   Ứng dụng đang chạy ở đâu?
-   URL truy cập là gì?
-   Tài khoản đăng nhập được quản lý ở đâu?
-   Phiên bản nào đang hoạt động?
-   Lần cuối tôi làm gì?
-   Tôi cần làm gì tiếp theo?
-   Ứng dụng có dữ liệu nào cần backup?
-   Có dịch vụ nào đang thu phí?
-   Nếu ngày mai quên toàn bộ dự án, tôi có thể khôi phục được không?

### 4.2. Nguyên tắc thiết kế

1.  **Capture by default:** Ghi nhận dự án ngay khi bắt đầu hoặc hoàn
    tất một phiên tạo app.
2.  **One source of truth:** Mỗi ứng dụng có một hồ sơ chuẩn duy nhất.
3.  **Search before create:** Trước khi tạo app mới, tìm xem app tương
    tự đã tồn tại chưa.
4.  **Secrets stay in vault:** Mật khẩu và API key chỉ nằm trong
    password manager/secret vault.
5.  **Every project has a next action:** Mỗi dự án phải có trạng thái và
    hành động tiếp theo hoặc lý do lưu trữ.
6.  **Version everything:** Mọi lần thay đổi quan trọng đều có lịch sử.
7.  **Backup and export:** Người dùng có thể xuất toàn bộ dữ liệu quản
    lý sang định dạng mở.
8.  **Human-confirmed facts:** AI có thể đề xuất thông tin; người dùng
    xác nhận những dữ liệu quan trọng.
9.  **Low-friction:** Việc lưu hồ sơ phải nhanh hơn việc cố nhớ hoặc tìm
    lại từ đầu.

------------------------------------------------------------------------

## 5. SOP quản lý vòng đời ứng dụng

### SOP-01: Trước khi tạo ứng dụng

1.  Tạo yêu cầu dự án.
2.  Tìm kiếm trong danh mục ứng dụng hiện có.
3.  Kiểm tra app tương tự, app đang phát triển hoặc app đã lưu trữ.
4.  Chọn tiếp tục dự án cũ hoặc tạo dự án mới.
5.  Gán mã dự án duy nhất, ví dụ `APP-2026-0001`.
6.  Ghi mục tiêu, người dùng, nền tảng, AI builder và trạng thái ban
    đầu.
7.  Xác định nơi lưu mã nguồn, dữ liệu và tài khoản.

**Điều kiện hoàn thành:** Có hồ sơ dự án trước khi đi sâu vào xây dựng.

### SOP-02: Trong khi làm việc với AI

Sau mỗi mốc quan trọng, ghi lại: - Yêu cầu đã giao cho AI. - Những gì AI
đã thực hiện. - File hoặc module đã tạo/sửa. - Công nghệ, thư viện và
dịch vụ được sử dụng. - URL preview, URL production nếu có. - Các quyết
định kỹ thuật. - Lỗi còn tồn tại. - Các thông tin cần người dùng xác
nhận.

Không yêu cầu lưu toàn bộ cuộc hội thoại nếu không cần thiết; ưu tiên
bản tóm tắt có cấu trúc và liên kết tới cuộc hội thoại gốc.

### SOP-03: Sau khi tạo hoặc cập nhật

Bắt buộc cập nhật: - Phiên bản. - Trạng thái build/test. - Mã nguồn và
vị trí lưu. - URL ứng dụng. - Nơi quản lý domain/hosting. - Database và
nơi lưu dữ liệu. - Tài khoản đăng nhập được liên kết với vault. - Việc
đã hoàn thành. - Việc còn lại. - Ngày kiểm tra gần nhất.

### SOP-04: Quản lý thông tin đăng nhập

**Cấm lưu mật khẩu dạng văn bản thuần trong Markdown, Excel, ghi chú,
prompt hoặc cơ sở dữ liệu quản lý dự án.**

Quy trình: 1. Tạo thông tin đăng nhập trong password manager. 2. Đặt tên
entry theo mã dự án và dịch vụ. 3. Lưu username, URL đăng nhập và mật
khẩu trong vault. 4. Trong hồ sơ dự án chỉ lưu tên vault item hoặc tham
chiếu an toàn. 5. Bật MFA khi dịch vụ hỗ trợ. 6. Lưu recovery code trong
kho bảo mật riêng. 7. Ghi nhận ai sở hữu tài khoản và cách khôi phục
quyền. 8. Không gửi mật khẩu/API key vào cuộc trò chuyện AI nếu không
thực sự cần thiết.

### SOP-05: Đóng phiên làm việc

Trước khi kết thúc: - \[ \] Đã cập nhật trạng thái. - \[ \] Đã ghi lại
kết quả phiên làm việc. - \[ \] Đã lưu URL và nơi lưu mã nguồn. - \[ \]
Đã ghi lỗi còn tồn tại. - \[ \] Đã tạo hành động tiếp theo. - \[ \] Đã
cập nhật phiên bản. - \[ \] Đã xác nhận dữ liệu quan trọng có backup. -
\[ \] Đã ghi nơi quản lý thông tin đăng nhập trong vault.

**Mục tiêu:** Người dùng quay lại sau 1 ngày, 1 tuần hoặc 3 tháng vẫn có
thể tiếp tục mà không cần nhớ lại từ đầu.

### SOP-06: Rà soát định kỳ

-   Hàng tuần: rà soát dự án đang hoạt động và việc tiếp theo.
-   Hàng tháng: rà soát URL, trạng thái hosting, chi phí và tài khoản.
-   Hàng quý: kiểm tra backup, khả năng khôi phục, quyền truy cập và các
    dự án không còn sử dụng.
-   Khi ngừng app: thu hồi credential không cần thiết, lưu bản backup và
    chuyển trạng thái `ARCHIVED` hoặc `RETIRED`.

------------------------------------------------------------------------

## 6. Mô hình dữ liệu hồ sơ ứng dụng

Mỗi dự án có một Project Record với các trường sau:

  Trường               Nội dung
  -------------------- -------------------------------------------------------------
  project_id           Mã duy nhất
  project_name         Tên ứng dụng
  purpose              Mục đích
  description          Mô tả ngắn
  category             Desktop, Web, Mobile, Automation, API...
  ai_builder           Gemini, ChatGPT, Claude, Cursor...
  created_at           Ngày tạo
  last_updated_at      Lần cập nhật gần nhất
  status               Ý tưởng, đang làm, thử nghiệm, hoạt động, tạm dừng, lưu trữ
  current_version      Phiên bản hiện tại
  source_location      Nơi lưu mã nguồn
  deployment_url       Địa chỉ ứng dụng
  preview_url          Địa chỉ thử nghiệm
  hosting_provider     Nhà cung cấp hosting
  domain_provider      Nơi quản lý tên miền
  database_provider    Nơi lưu dữ liệu
  auth_method          Cách xác thực
  vault_reference      Tên tham chiếu trong password manager
  backup_location      Nơi backup
  known_issues         Lỗi đã biết
  next_action          Việc cần làm tiếp theo
  next_review_at       Ngày rà soát
  conversation_links   Liên kết hội thoại AI
  notes                Ghi chú không nhạy cảm

Không lưu password, API key, access token, private key hoặc recovery
code trong Project Record.

### 6.1. Trạng thái chuẩn

-   `IDEA`: Ý tưởng.
-   `PLANNED`: Đã xác định phạm vi.
-   `IN_PROGRESS`: Đang xây dựng.
-   `TESTING`: Đang kiểm thử.
-   `ACTIVE`: Đang sử dụng.
-   `PAUSED`: Tạm dừng.
-   `NEEDS_REVIEW`: Cần kiểm tra.
-   `ARCHIVED`: Lưu trữ.
-   `RETIRED`: Đã ngừng sử dụng.

------------------------------------------------------------------------

## 7. Thiết kế giao diện trung tâm

### 7.1. Dashboard

Hiển thị: - Tổng số ứng dụng. - Đang phát triển. - Đang hoạt động. - Tạm
dừng. - Cần kiểm tra. - Đã lưu trữ. - Dự án có việc đến hạn. - Dịch vụ
sắp gia hạn. - Cảnh báo chưa có backup. - Cảnh báo hồ sơ thiếu URL hoặc
nguồn mã.

### 7.2. Danh sách ứng dụng

Mỗi ứng dụng hiển thị: - Tên. - Mục đích. - Trạng thái. - Nền tảng. - AI
builder. - Phiên bản. - Ngày cập nhật. - Hành động tiếp theo.

Bộ lọc: - Theo AI builder. - Theo trạng thái. - Theo loại ứng dụng. -
Theo ngày cập nhật. - Theo nhà cung cấp hosting. - Theo dự án có chi phí
định kỳ.

### 7.3. Trang chi tiết ứng dụng

Các tab: 1. Tổng quan. 2. Lịch sử phiên làm việc. 3. Mã nguồn và triển
khai. 4. Tài khoản và vault references. 5. Công nghệ và kiến trúc. 6.
Phiên bản. 7. Lỗi và công việc tiếp theo. 8. Backup và khôi phục. 9. Chi
phí. 10. Tài liệu và hội thoại.

### 7.4. AI Project Recall

Người dùng có thể hỏi bằng ngôn ngữ tự nhiên: - "Tôi đã tạo app tách PDF
ở đâu?" - "App nào đang dùng Docker?" - "Dự án nào làm bằng Gemini?" -
"Ứng dụng nào chưa có backup?" - "Tôi đang làm dở dự án nào?" - "Lần
trước tôi đã sửa gì ở AUTO CHAT DESK?" - "Liệt kê app đang hoạt động
nhưng chưa có URL production."

AI chỉ trả lời dựa trên hồ sơ, lịch sử và nguồn dữ liệu đã kết nối. Nếu
không có dữ liệu, phải nói rõ chưa biết, không được tự suy đoán.

------------------------------------------------------------------------

## 8. Tự động hóa ghi nhận từ AI Builder

### Cấp 1 -- Thủ công có cấu trúc

Người dùng bấm "Lưu phiên làm việc", AI tạo bản tóm tắt theo mẫu, người
dùng xác nhận.

### Cấp 2 -- Bán tự động

Ứng dụng nhận bản tóm tắt hoặc file bàn giao từ Gemini/ChatGPT/Claude và
tự cập nhật Project Record sau khi người dùng duyệt.

### Cấp 3 -- Tích hợp

Kết nối các nguồn được người dùng cấp quyền: - GitHub/GitLab:
repository, commit, release. - Hosting: deployment và trạng thái. -
Domain provider: tên miền và ngày gia hạn. - Cloud/database: thông tin
dịch vụ, không lấy bí mật. - Password manager: tham chiếu vault item qua
tích hợp an toàn nếu được hỗ trợ. - Lịch: nhắc việc kiểm tra và gia hạn.

Không nên giả định mọi nền tảng AI đều có API hoặc webhook để đọc toàn
bộ lịch sử. Khi không có tích hợp chính thức, dùng file export hoặc thao
tác xác nhận của người dùng.

------------------------------------------------------------------------

## 9. Kiến trúc an ninh

### 9.1. Phân loại dữ liệu

  -----------------------------------------------------------------------
  Loại                    Ví dụ                   Cách lưu
  ----------------------- ----------------------- -----------------------
  Công khai               Tên app, mô tả, URL     Project database
                          public                  

  Nội bộ                  Sơ đồ, công nghệ, lỗi,  Database được bảo vệ
                          ghi chú                 

  Nhạy cảm                Username, account ID,   Hạn chế quyền, mã hóa
                          thông tin billing       

  Bí mật xác thực         Password, API key,      Password manager/secret
                          token, private key      vault riêng
  -----------------------------------------------------------------------

### 9.2. Yêu cầu bắt buộc

-   Mã hóa dữ liệu khi lưu và truyền.
-   Xác thực mạnh cho tài khoản trung tâm.
-   MFA.
-   Phân quyền truy cập.
-   Audit log.
-   Backup định kỳ.
-   Kiểm thử khôi phục.
-   Không ghi bí mật vào log.
-   Không đưa mật khẩu vào prompt AI.
-   Có chức năng xuất dữ liệu và xóa dữ liệu theo quyền của chủ sở hữu.

### 9.3. Tránh tạo ra một điểm lỗi duy nhất

Hệ thống quản lý không được là nơi duy nhất chứa mọi bí mật. Cần: -
Backup mã hóa. - Bản xuất dữ liệu định kỳ. - Tài liệu khôi phục độc
lập. - Password manager riêng. - Có quy trình khôi phục khi ứng dụng
quản lý trung tâm bị hỏng.

------------------------------------------------------------------------

## 10. KPI đánh giá hiệu quả

  -----------------------------------------------------------------------
  KPI                     Cách đo                 Mục tiêu đề xuất
  ----------------------- ----------------------- -----------------------
  Project capture rate    Tỷ lệ dự án mới có hồ   ≥ 95%
                          sơ                      

  Recall time             Thời gian tìm một dự án ≤ 30 giây

  Context recovery time   Thời gian hiểu và tiếp  ≤ 5 phút với hồ sơ đầy
                          tục dự án               đủ

  Credential reference    Tỷ lệ dịch vụ cần đăng  100%
  coverage                nhập có vault reference 

  Source location         Tỷ lệ app có nơi lưu mã ≥ 95%
  coverage                nguồn                   

  Backup coverage         Tỷ lệ app quan trọng có 100%
                          backup                  

  Next-action coverage    Tỷ lệ dự án đang hoạt   ≥ 95%
                          động có việc tiếp theo  

  Duplicate project rate  Dự án trùng do không    Giảm theo tháng
                          tìm thấy dự án cũ       

  Orphan project count    App không rõ chủ sở     Tiến về 0
                          hữu/trạng thái          
  -----------------------------------------------------------------------

Đây là mục tiêu quản trị ban đầu, cần điều chỉnh sau khi có dữ liệu sử
dụng thực tế.

------------------------------------------------------------------------

## 11. Lộ trình xây dựng phần mềm

### Phase 1 -- MVP: Bộ nhớ ứng dụng

-   CRUD ứng dụng.
-   Tìm kiếm nhanh.
-   Mã dự án duy nhất.
-   Trạng thái và phiên bản.
-   URL, nơi lưu mã nguồn.
-   AI builder.
-   Lịch sử phiên làm việc.
-   Việc cần làm tiếp theo.
-   Xuất/nhập JSON và Markdown.

### Phase 2 -- Quản lý tài khoản và vận hành

-   Vault references.
-   Nhắc lịch rà soát.
-   Backup checklist.
-   Quản lý domain/hosting.
-   Chi phí định kỳ.
-   Cảnh báo hồ sơ thiếu dữ liệu.

### Phase 3 -- AI Project Recall

-   Hỏi đáp trên toàn bộ hồ sơ.
-   Tóm tắt dự án.
-   Tìm dự án trùng.
-   Phân tích hội thoại được người dùng cung cấp.
-   Sinh báo cáo tình trạng.
-   Gợi ý việc tiếp theo.

### Phase 4 -- Tích hợp tự động

-   GitHub/GitLab.
-   Hosting.
-   Cloud.
-   Lịch.
-   Các AI builder có API hoặc export phù hợp.

------------------------------------------------------------------------

## 12. Prompt Vibe Coding để xây dựng ứng dụng

> Hãy xây dựng một ứng dụng Windows Desktop hoặc web app local-first có
> tên **AI PROJECT MEMORY & CONTROL CENTER**.
>
> Mục tiêu là quản lý tất cả ứng dụng, website, script, chatbot và
> automation do người dùng tạo bằng Gemini, ChatGPT, Claude, Cursor và
> các nền tảng AI khác.
>
> Ứng dụng phải giải quyết tình trạng người dùng tạo nhiều app nhưng
> quên tên, mục đích, URL, mã nguồn, phiên bản, công nghệ, tài khoản,
> trạng thái và công việc tiếp theo.
>
> **Chức năng bắt buộc:** 1. Dashboard tổng hợp. 2. Danh mục ứng dụng và
> tìm kiếm. 3. Hồ sơ chi tiết từng dự án. 4. Lịch sử phiên làm việc. 5.
> Quản lý phiên bản và thay đổi. 6. Quản lý URL, source code, hosting,
> domain và database. 7. Tham chiếu tới password manager; tuyệt đối
> không lưu mật khẩu dạng plaintext. 8. Quản lý lỗi và next action. 9.
> Nhắc lịch kiểm tra, backup, gia hạn. 10. AI Project Recall hỏi đáp
> trên dữ liệu đã lưu. 11. Xuất/nhập JSON và Markdown. 12. Backup và
> restore.
>
> **Nguyên tắc thiết kế:** - Giao diện đơn giản, trực quan, ưu tiên thao
> tác nhanh. - Tạo hồ sơ dự án trong dưới một phút. - Không bắt người
> dùng điền quá nhiều trường bắt buộc. - AI được phép đề xuất dữ liệu
> nhưng người dùng phải xác nhận thông tin quan trọng. - Không tự suy
> đoán URL, mật khẩu hoặc trạng thái ứng dụng. - Không cho AI tự xóa hồ
> sơ hoặc ghi đè dữ liệu quan trọng nếu chưa được duyệt. - Mọi thay đổi
> quan trọng có lịch sử. - Dữ liệu có thể xuất ra định dạng mở, không
> khóa người dùng vào một nền tảng.
>
> **Trước khi viết code:** trình bày kiến trúc, data model, workflow,
> phân quyền, bảo mật, phương án backup và kế hoạch kiểm thử. Sau đó
> triển khai MVP, tạo dữ liệu mẫu, viết tài liệu README, INSTALL,
> USER_GUIDE, BACKUP_RESTORE và SECURITY.

------------------------------------------------------------------------

## 13. Ví dụ danh mục dự án ban đầu

Dựa trên các dự án đã được trao đổi, có thể tạo hồ sơ khởi đầu như sau.
Các trường chưa có thông tin phải đánh dấu `UNKNOWN`, không tự điền.

  ----------------------------------------------------------------------------
  Project ID        Tên dự án         Mục tiêu               Trạng thái cần
                                                             xác minh
  ----------------- ----------------- ---------------------- -----------------
  APP-001           AUTO CHAT DESK V3 OCR, hiểu màn hình, tự Đang xây dựng hay
                                      động hóa Windows       đã có bản chạy
                                                             cần xác minh

  APP-002           AUTO SALES DESK   Tự động trả lời bán    Giai đoạn nghiên
                    V1                hàng                   cứu kiến trúc;
                                      Facebook/TikTok/Zalo   chưa mặc định đã
                                                             hoàn thành

  APP-003           PDF Toolkit V4    Xem trước và thao tác  Cần xác minh
                                      PDF                    phiên bản và file
                                                             hiện có

  APP-004           PDF Splitter      Tách PDF theo trang    Cần xác minh có
                                      được chọn              trùng với PDF
                                                             Toolkit không

  APP-005           Reminder App      Ứng dụng Android nhắc  Đã chọn hướng
                                      việc theo tuần, tháng  biên dịch APK
                                      hoặc sự kiện           online; cần xác
                                                             minh tiến độ
  ----------------------------------------------------------------------------

Danh sách này là điểm bắt đầu, không phải danh mục đầy đủ. Mỗi dự án
phải được người dùng xác nhận trước khi chuyển thành hồ sơ chính thức.

------------------------------------------------------------------------

## 14. Kết luận

Vấn đề không phải con người cần nhớ được tất cả những gì AI đã làm. Điều
đó không thực tế khi số lượng công cụ, ứng dụng và phiên bản tăng nhanh.

Điều cần thiết là chuyển từ cách làm:

**"Tạo ứng dụng → dùng thử → quên → tạo ứng dụng khác"**

sang:

**"Tạo ứng dụng → tự động ghi hồ sơ → quản lý phiên bản → lưu thông tin
truy cập an toàn → nhắc việc → bảo trì → lưu trữ."**

AI giúp tăng năng lực tạo ra sản phẩm. Hệ thống quản lý phải giúp con
người duy trì quyền sở hữu, khả năng hiểu và quyền kiểm soát sản phẩm
đó.

> **Nguyên tắc cốt lõi: Đừng bắt bộ não làm ổ cứng. Hãy xây một bộ nhớ
> dự án đáng tin cậy để con người tập trung vào sáng tạo, còn hệ thống
> chịu trách nhiệm ghi nhớ và nhắc lại.**

------------------------------------------------------------------------

## 15. Tài liệu tham khảo

1.  Richmond, L. L. & Taylor, R. G. (2025). *The benefits and potential
    costs of cognitive offloading for retrospective information*. Nature
    Reviews Psychology.\
    https://www.nature.com/articles/s44159-025-00432-2

2.  Gilbert, S. J. et al. (2023). *Outsourcing Memory to External Tools:
    A Review of Intention Offloading*. Psychonomic Bulletin & Review.\
    https://pmc.ncbi.nlm.nih.gov/articles/PMC9971128/

3.  Woods, N. & Siponen, M. (2025). *Questioning a security assumption:
    Are unique passwords harder to remember than reused or modified
    passwords?* Computers & Security.\
    https://www.sciencedirect.com/science/article/pii/S0167404825002342

4.  Beyond Identity. *Measuring Password Fatigue: Usability and
    Cybersecurity Impacts*.\
    https://www.beyondidentity.com/resource/measuring-password-fatigue-usability-and-cybersecurity-impacts-study

5.  Vella, A. & Blincoe, K. (2026). *The Impact of AI Coding Assistants
    on Software Engineering: A Longitudinal Study*.\
    https://arxiv.org/abs/2605.23135

6.  Liu, Y. et al. (2026). *Debt Behind the AI Boom: A Large-Scale
    Empirical Study of AI-Generated Code in the Wild*.\
    https://arxiv.org/abs/2603.28592

7.  He, H. et al. (2026). *Speed at the Cost of Quality: How Cursor AI
    Increases Short-Term Velocity and Long-Term Complexity in
    Open-Source Projects*. Microsoft Research, MSR 2026.\
    https://www.microsoft.com/en-us/research/publication/speed-at-the-cost-of-quality-how-cursor-ai-increases-short-term-velocity-and-long-term-complexity-in-open-source-projects/

8.  Demirer, M., Musolff, L. & Yang, L. (2026). *Writing Code
    vs. Shipping Code: Productivity Effects Across Generations of AI
    Coding Tools*. NBER Working Paper 35275.\
    https://doi.org/10.3386/w35275

### Giới hạn nghiên cứu

-   Các nghiên cứu trên khảo sát những nhóm dân số và bối cảnh khác
    nhau; không thể cộng số liệu để suy ra tỷ lệ người dùng toàn cầu gặp
    đúng hiện tượng AI APP OVERLOAD.
-   Chưa có bằng chứng trong các nguồn này để kết luận đây là một hội
    chứng y khoa độc lập.
-   AI APP OVERLOAD là khung khái niệm và tên dự án được đề xuất để kết
    nối các vấn đề đã được nghiên cứu.
-   Cần nghiên cứu thực nghiệm riêng trên nhóm người dùng thường xuyên
    tạo ứng dụng bằng AI để đo số dự án bị bỏ quên, thời gian tìm lại,
    tỷ lệ mất quyền truy cập và chi phí bảo trì.
