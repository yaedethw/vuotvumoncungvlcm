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
| `js/vlcm-plus.js` | Xem đề mẫu không cần đăng nhập, sổ câu sai, chuỗi học tập theo tuần |
| `data/exams-meta.js` | Danh sách đề (tên, loại TSA/HSA/THPT, VIP hay miễn phí) |
| `data/exams-questions.js` | Câu hỏi của từng đề |
| `data/courses.js`, `data/library.js` | Dữ liệu khóa học và tài liệu |
| `file/` | Ảnh câu hỏi, PDF đề |
| `manifest.json`, `sw.js` | PWA: cài như app, cache để mở nhanh/dùng khi mạng yếu |

## Lưu ý khi sửa code

- Mỗi lần sửa file JS/CSS, tăng số phiên bản `?v=...` trong `index.html`
  và `CACHE_NAME` trong `sw.js` (ví dụ `v123` → `v124`) để học sinh
  không bị kẹt bản cache cũ.
- Các file `exam.js`, `vlcm.css` ở thư mục gốc và `js/exams-meta.js`,
  `js/exams-questions.js` **không được `index.html` nạp** (bản đang chạy
  nằm trong `js/` và `data/`). Sửa nhầm vào các file này web sẽ không đổi.
  Nên xóa chúng khi rảnh để khỏi rối.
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
