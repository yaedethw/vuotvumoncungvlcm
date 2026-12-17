# Hướng dẫn bảo mật VLCM (bản v124)

Bản v124 đã tự làm xong phần code. Việc còn lại cần cô bấm trên Firebase
Console (khoảng 10 phút) để khóa hẳn dữ liệu. Làm theo thứ tự dưới đây,
đừng nhảy bước.

## Đã tự động có hiệu lực ngay khi upload v124

- Không còn tài khoản admin viết sẵn trong code. Cô đăng nhập bằng email
  thật của cô (`trhuyvan270809@gmail.com`) vẫn có quyền admin như cũ.
- Mật khẩu học sinh không còn lưu dạng chữ thường: đăng ký/đổi/đặt lại
  mật khẩu đều lưu bản băm PBKDF2. Tài khoản cũ đăng nhập đúng một lần là
  web tự chuyển sang bản băm và xóa mật khẩu chữ thường khỏi Firebase.
- Bảng xếp hạng/tra cứu SBD chuyển sang nhánh `publicScores` (chỉ tên,
  SBD, kết quả tổ hợp), không còn cần đọc hồ sơ của nhau.

## Bước 1 — Bật đăng nhập Email/Password trên Firebase

1. Vào https://console.firebase.google.com → chọn dự án VLCM.
2. Menu trái **Build → Authentication → Get started**.
3. Tab **Sign-in method → Email/Password → Enable → Save**.
4. Bánh răng **Project settings → General**, kéo xuống **Your apps**.
   Nếu chưa có web app, bấm biểu tượng `</>` để tạo một web app.
   Sao chép giá trị **apiKey** trong đoạn `firebaseConfig`.

## Bước 2 — Dán apiKey vào code

Mở file `js/vlcm-security.js`, dòng gần đầu file:

```js
const FIREBASE_WEB_API_KEY = '';
```

Dán apiKey vào giữa hai dấu nháy rồi upload lại file này (nhớ tăng số
phiên bản `?v=` trong `index.html` và `sw.js` như mọi lần sửa code).
apiKey này là khóa công khai của web app, để trong code là bình thường —
nó không phải mật khẩu.

Từ lúc này: học sinh đăng ký/đăng nhập qua Firebase Authentication.
Học sinh cũ đăng nhập bằng mật khẩu cũ vẫn vào được, web tự tạo tài
khoản Authentication cho các em ở lần đăng nhập đầu tiên. Quên mật khẩu
sẽ nhận email đặt lại của Firebase thay cho mã EmailJS.

## Bước 3 — Chờ học sinh chuyển đổi, rồi khóa luật Database

Đợi khoảng 1–2 tuần để phần lớn học sinh đăng nhập ít nhất một lần
(để tài khoản Authentication của các em được tạo). Trong lúc chờ, kiểm
tra nhanh hai việc:

1. **Realtime Database → Data**: mở nhánh `sbdCounter`, ghi nhớ số hiện
   tại. Nếu nhánh này chưa có hoặc số nhỏ hơn SBD lớn nhất đã cấp, sửa
   thành số lớn nhất đó (để cấp SBD mới không bị trùng khi khóa luật).
2. Nhánh `publicScores` đã có dữ liệu của học sinh (tự đầy dần khi các
   em đăng nhập/nộp bài tổ hợp).

Sau đó:

1. **Realtime Database → Rules**.
2. Xóa nội dung cũ, dán toàn bộ nội dung file `database.rules.json`
   trong repo vào, bấm **Publish**.
3. Tự kiểm tra: đăng nhập bằng tài khoản học sinh thường — xem đề, làm
   bài, ví tiền, cộng đồng, xếp hạng tổ hợp phải chạy bình thường.
   Đăng nhập bằng tài khoản của cô — duyệt nạp tiền, chỉnh giá, đăng
   tài liệu phải chạy.

Luật này khóa: mỗi học sinh chỉ đọc/ghi được hồ sơ của chính mình, giá
khóa học/tài liệu/thông tin lớp chỉ cô sửa được, yêu cầu nạp tiền chỉ
chủ tài khoản tạo và chỉ cô duyệt, hồ sơ không bao giờ chứa mật khẩu
chữ thường.

## Nếu có trục trặc

- Học sinh không đăng nhập được sau bước 2: kiểm tra đã bật đúng
  Email/Password chưa và apiKey dán có thừa khoảng trắng không. Muốn
  quay lại ngay: xóa apiKey trong `js/vlcm-security.js` (để trống) và
  upload lại — web trở về cách đăng nhập bản băm, không mất dữ liệu.
- Tính năng nào báo lỗi sau bước 3: vào **Realtime Database → Rules**,
  tạm dán lại luật cũ để mở lại, rồi nhắn lại tính năng bị lỗi để sửa
  luật cho đúng nhánh dữ liệu đó.
- Đừng chia sẻ mật khẩu tài khoản Firebase/Google của cô cho ai, và bật
  xác minh 2 bước cho tài khoản Google đó.

## Việc nên làm thêm khi có thời gian

- Đáp án đúng vẫn nằm trong file câu hỏi phía trình duyệt (web tĩnh nào
  cũng vậy) nên thi đấu/bảng xếp hạng vẫn có thể bị học sinh rành công
  nghệ xem trước. Muốn chống hẳn cần máy chủ chấm bài riêng.
- Sao lưu Realtime Database định kỳ: **Realtime Database → Data → ⋮ →
  Export JSON**, lưu file ở nơi riêng tư (file chứa dữ liệu học sinh).
