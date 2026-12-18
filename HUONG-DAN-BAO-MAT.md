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

## Cập nhật v153 — khóa thật chắc (đọc trước khi dán luật)

Bản v153 sửa 3 chỗ sẽ gãy nếu dán luật khóa chặt ngay bằng code cũ:

1. Đăng nhập chuyển sang Firebase Auth trước, rồi mới tải hồ sơ — học
   sinh đổi máy vẫn vào được khi Database chỉ cho đọc hồ sơ của mình.
2. Đăng ký không còn bị chặn khi máy chưa đăng nhập không đọc được hồ
   sơ để kiểm tra trùng; nếu email đã có hồ sơ cũ chưa chuyển đổi, web
   không ghi đè hồ sơ đó.
3. Học sinh chỉ tải yêu cầu nạp tiền của chính mình; cô giáo vẫn tải
   toàn bộ để duyệt và xem lịch sử mua.

Luật `database.rules.json` kèm v153 khóa thêm: học sinh không tự tăng
số dư ví, không tự đặt quyền admin, không xóa bài/bình luận/story của
người khác, không thả tim thay người khác. Nhánh `leaderboard` và
`vipCodes` không còn trong luật (code không dùng nữa) nên mặc định bị
chặn hoàn toàn.

### Thứ tự làm an toàn

1. Upload v153 trước, tự đăng nhập thử bằng tài khoản cô giáo và một
   tài khoản học sinh thường (đăng nhập, xem ví, cộng đồng, lửa trại).
2. Realtime Database → Data → ⋮ → Export JSON để sao lưu (file chứa dữ
   liệu học sinh, cất riêng tư).
3. Kiểm tra `sbdCounter` không nhỏ hơn SBD lớn nhất đã cấp, và
   `publicScores` đã có dữ liệu.
4. Authentication → Users: đếm số tài khoản Auth so với số học sinh
   trong nhánh `users`. Học sinh nào chưa từng đăng nhập lại từ khi bật
   Auth thì chưa có tài khoản Auth — nếu khóa ngay, các em đó vẫn đăng
   nhập được bằng mật khẩu cũ? Không: sau khi khóa, web không đọc được
   hồ sơ cũ để kiểm tra mật khẩu nữa, các em sẽ phải nhắn cô hỗ trợ
   (cô tạo tài khoản Auth cho em trong Authentication → Add user bằng
   đúng email, rồi em dùng "Quên mật khẩu" để đặt mật khẩu mới).
   Vì vậy khóa dần an toàn hơn: chờ thêm ít ngày cho học sinh đăng
   nhập lại, hoặc khóa ngay và chấp nhận hỗ trợ tay số ít còn lại.
5. Dán toàn bộ `database.rules.json` vào Rules → Publish. Kiểm tra lại
   như bước 1, cộng thêm: học sinh gửi yêu cầu nạp, cô duyệt thử một
   yêu cầu nhỏ, học sinh mua thử gói rẻ nhất bằng số dư sẵn có.
6. Nếu lỗi: dán lại bộ luật cũ (bản mở) → Publish để mở lại ngay, rồi
   báo lại tính năng bị lỗi. Dữ liệu không mất khi đổi luật.

### Giới hạn còn lại (cần máy chủ riêng mới hết hẳn)

Web tĩnh không có máy chủ chấm bài/thanh toán riêng, nên học sinh rành
kỹ thuật vẫn có thể tự ghi quyền mở khóa khóa học (`vipScopes`) cho
chính mình qua API dù không tự tăng được số dư, và đáp án vẫn nằm trong
file câu hỏi phía trình duyệt. Muốn khóa hẳn hai điểm này cần thêm
Cloud Functions/máy chủ xử lý mua khóa và chấm bài. Bật thêm Firebase
App Check (reCAPTCHA) sẽ chặn được phần lớn truy cập ngoài web của cô.
