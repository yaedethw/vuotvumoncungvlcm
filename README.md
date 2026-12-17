# VLCM — Luyện thi TSA · HSA · THPT

Web học tập và luyện thi trực tuyến: https://vlcmstudy.online

Web tĩnh HTML/CSS/JS thuần (Tailwind, MathJax, Socket.io, EmailJS qua CDN),
chạy trên GitHub Pages + Firebase. Không cần build: sửa file xong upload
lên GitHub là web cập nhật.

## Cấu trúc chính

| Đường dẫn | Vai trò |
| --- | --- |
| `index.html` | Toàn bộ giao diện (đăng nhập, trang chủ, phòng thi, kết quả...) |
| `css/vlcm.css` | CSS chính của web |
| `css/vlcm-plus.css` | CSS cho xem đề mẫu, sổ câu sai, chuỗi học tập |
| `js/core.js`, `js/auth.js` | Lõi dùng chung, đăng nhập/đăng ký/quên mật khẩu |
| `js/exam.js`, `js/history.js` | Làm bài, chấm điểm, lịch sử, đánh giá lực học |
| `js/courses.js`, `js/home-community.js` | Khóa học, trang chủ, cộng đồng |
| `js/realtime.js` | Phòng Thực Chiến (thi đấu trực tiếp) |
| `js/gemini-countdown.js` | Gia sư AI Gemini + đếm ngược |
| `js/mixed-combo.js`, `js/wallet.js`, `js/guard.js` | Ghép đề tổ hợp, ví/khóa học, chống gian lận |
| `js/vlcm-plus.js` | Xem đề mẫu không cần đăng nhập, sổ câu sai + ôn lặp lại, chuỗi học tập, nhắc học |
| `js/vlcm-security.js` | Bảo mật tài khoản: băm mật khẩu, Firebase Authentication |
| `js/exam-data-loader.js` | Tải câu hỏi theo từng đề khi cần |
| `data/exams-meta.js` | Danh sách đề (tên, loại TSA/HSA/THPT, VIP hay miễn phí) |
| `data/questions/<mã-đề>.js` | Câu hỏi tách theo từng đề, chỉ tải đề học sinh mở |
| `data/courses.js`, `data/library.js` | Dữ liệu khóa học và tài liệu |
| `file/` | Ảnh câu hỏi, PDF đề |
| `manifest.json`, `sw.js` | PWA: cài như app, cache để mở nhanh/dùng khi mạng yếu |

## Lưu ý khi sửa code

- Mỗi lần sửa file JS/CSS, tăng số phiên bản `?v=...` trong `index.html`
  và `CACHE_NAME` trong `sw.js` (ví dụ `v123` → `v124`) để học sinh
  không bị kẹt bản cache cũ.
- Các file trùng cũ (`exam.js`, `vlcm.css` ở gốc, `js/exams-meta.js`,
  `js/exams-questions.js`, `data/exam.js`, `data/exams-questions.js`)
  không còn được web nạp — hãy xóa khỏi GitHub để khỏi sửa nhầm.
  Câu hỏi nay nằm ở `data/questions/`, sửa đề nào mở file của đề đó.
- Đề VIP (`isVip: true` trong `data/exams-meta.js`): khách chưa đăng nhập
  chỉ xem thử 3 câu đầu ở mục "Xem đề mẫu"; đề miễn phí xem thử 5 câu.
- API key Gemini của học sinh chỉ lưu trong `localStorage` trên máy của
  học sinh, không gửi về VLCM.

## Tính năng mới (12/2026)

1. **Xem đề mẫu không cần đăng nhập** — nút ở màn hình đăng nhập, lọc
   TSA/HSA/THPT, tìm theo tên đề, làm thử và chấm ngay tại chỗ.
2. **Sổ câu sai** — gom câu làm sai từ lịch sử làm bài và đề mẫu, làm lại
   đúng thì chuyển sang "Đã thuộc"; menu có số câu chưa thuộc.
3. **Chuỗi học tập đúng nghĩa liên tiếp** — tính theo ngày địa phương,
   nghỉ cách ngày là bắt đầu lại; thanh bên hiện lịch học T2–CN.
4. **Đăng nhập/Gia sư AI thân thiện hơn** — nhãn Email khớp ô nhập, khách
   mới được chào "Chào mừng đến với VLCM", mở Gia sư AI không còn bị chặn
   ngay bởi khung nhập API key.

## Cập nhật v124 (12/2026) — bảo mật, tốc độ, ôn lặp lại

- **Bảo mật:** bỏ tài khoản admin viết sẵn trong code; mật khẩu lưu bản
  băm PBKDF2 thay vì chữ thường, tài khoản cũ tự chuyển đổi khi đăng
  nhập; sẵn sàng Firebase Authentication + `database.rules.json` khóa
  dữ liệu theo từng học sinh. Cô làm theo `HUONG-DAN-BAO-MAT.md`.
- **Tốc độ:** câu hỏi tách theo đề trong `data/questions/`, trang đăng
  nhập không còn nạp 1,9 MB câu hỏi; xem đề mẫu chỉ tải đúng đề đã bấm,
  đăng nhập xong web tải nền lúc rảnh.
- **Ôn lặp lại ngắt quãng:** câu sai vào lịch ôn 1 → 3 → 7 → 14 → 30
  ngày, sổ câu sai có tab "Đến hạn ôn", số trên menu là số câu đến hạn
  hôm nay, thanh bên có thẻ nhắc học + nút bật thông báo nhắc học.
