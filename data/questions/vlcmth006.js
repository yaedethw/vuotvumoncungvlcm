// Đề tổng hợp TSA VLCMTH006: Toán 006 + Đọc hiểu 006 + Khoa học 006 (100 câu, 150 phút).
// Tạo tự động từ 3 đề thành phần cùng số thứ tự; câu hỏi/đáp án/lời giải giữ nguyên đề gốc.
(window.allExamsData = window.allExamsData || {})["vlcmth006"] = [
 {
  "id": 916001,
  "type": "multiple_select",
  "content": "Trong các dãy số $(u_n)$, $n\\in\\mathbb{N}^*$ với số hạng tổng quát được cho sau đây, những dãy số nào là một cấp số cộng?",
  "options": [
   "A. $u_n=\\dfrac{n^3+3}{3}$.",
   "B. $u_n=n^2+n$.",
   "C. $u_n=|2n+1|$.",
   "D. $u_n=\\dfrac{2n-3}{5}$."
  ],
  "correctAnswer": [
   "C",
   "D"
  ],
  "explanation": "Cấp số cộng có hiệu $u_{n+1}-u_n$ không đổi.\nA: $u_n=\\dfrac{n^3+3}{3}$, hiệu phụ thuộc vào $n$ nên không phải cấp số cộng.\nB: $u_n=n^2+n$, $u_{n+1}-u_n=2n+2$ phụ thuộc vào $n$ nên không phải cấp số cộng.\nC: với $n\\in\\mathbb{N}^*$, $u_n=|2n+1|=2n+1$, hiệu hai số hạng liên tiếp bằng $2$ nên là cấp số cộng.\nD: $u_n=\\dfrac{2n-3}{5}$, hiệu hai số hạng liên tiếp bằng $\\dfrac{2}{5}$ nên là cấp số cộng.\nKết luận: chọn C và D.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_06",
  "sourceQuestionIndex": 1
 },
 {
  "id": 916002,
  "type": "multiple_choice",
  "content": "Tuổi của một nhóm học viên tham gia câu lạc bộ múa truyền thống được khảo sát ngẫu nhiên như sau:<br>19&nbsp;&nbsp;27&nbsp;&nbsp;22&nbsp;&nbsp;19&nbsp;&nbsp;21&nbsp;&nbsp;27&nbsp;&nbsp;27&nbsp;&nbsp;22.<br>Trung vị của mẫu số liệu trên là",
  "options": [
   "A. 20.",
   "B. 21.",
   "C. 23.",
   "D. 22."
  ],
  "correctAnswer": "D",
  "explanation": "Sắp xếp mẫu số liệu theo thứ tự không giảm: $19; 19; 21; 22; 22; 27; 27; 27$.\nMẫu có $8$ số liệu nên trung vị là trung bình cộng của số liệu thứ $4$ và thứ $5$.\nTrung vị bằng $\\dfrac{22+22}{2}=22$.\nKết luận: chọn D.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_06",
  "sourceQuestionIndex": 2
 },
 {
  "id": 916003,
  "type": "fill_blank",
  "content": "Điền số thích hợp vào chỗ trống:<br>Giá trị của $\\lim\\limits_{x\\to2}\\dfrac{x^2-4}{x-2}$ bằng ___.",
  "options": [],
  "correctAnswer": "4",
  "explanation": "Ta có $x^2-4=(x-2)(x+2)$.\nVới $x\\ne2$, $\\dfrac{x^2-4}{x-2}=x+2$.\nDo đó $\\lim\\limits_{x\\to2}\\dfrac{x^2-4}{x-2}=\\lim\\limits_{x\\to2}(x+2)=4$.\nKết luận: điền $4$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_06",
  "sourceQuestionIndex": 3
 },
 {
  "id": 916004,
  "type": "multiple_choice",
  "content": "Cho $a, b$ là hai số thực dương bất kì. Mệnh đề nào sau đây là đúng?",
  "options": [
   "A. $\\log\\left(\\dfrac{a^2}{b}\\right)=2\\log a-\\log b$.",
   "B. $\\log\\left(\\dfrac{a^2}{b}\\right)=\\dfrac{1}{2}\\log a-\\log b$.",
   "C. $\\log\\left(\\dfrac{a^2}{b}\\right)=\\dfrac{1}{2}\\log a+\\log b$.",
   "D. $\\log\\left(\\dfrac{a^2}{b}\\right)=2\\log a+\\log b$."
  ],
  "correctAnswer": "A",
  "explanation": "Áp dụng tính chất logarit của một thương và của một lũy thừa:\n$\\log\\left(\\dfrac{a^2}{b}\\right)=\\log(a^2)-\\log b=2\\log a-\\log b$.\nĐây chính là mệnh đề ở phương án A.\nKết luận: chọn A.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_06",
  "sourceQuestionIndex": 4
 },
 {
  "id": 916005,
  "type": "fill_blank",
  "content": "Điền số tự nhiên thích hợp vào chỗ trống:<br>Cho hàm số $y=f(x)$ xác định trên $\\mathbb{R}$, liên tục tại $x=1$ và $\\lim\\limits_{x\\to1}[2f(x)+1]=15$. Giá trị $f(1)$ bằng ___.",
  "options": [],
  "correctAnswer": "7",
  "explanation": "Từ giả thiết, $\\lim\\limits_{x\\to1}f(x)=\\dfrac{15-1}{2}=7$.\nHàm số liên tục tại $x=1$ nên $f(1)=\\lim\\limits_{x\\to1}f(x)=7$.\nKết luận: điền $7$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_06",
  "sourceQuestionIndex": 5
 },
 {
  "id": 916006,
  "type": "multiple_choice",
  "content": "Hàm số nào có đồ thị như đường cong ở hình vẽ dưới đây?<br><img src='file/vlcma-toan06-cau06.png' class='mt-3 mb-3 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'>",
  "options": [
   "A. $y=3^x$.",
   "B. $y=\\left(\\dfrac{1}{3}\\right)^x$.",
   "C. $y=\\log_3x$.",
   "D. $y=\\log_{\\frac{1}{3}}x$."
  ],
  "correctAnswer": "B",
  "explanation": "Đồ thị đi qua điểm $(0;1)$, giảm dần và đi qua điểm $(-1;3)$.\nKiểm tra hàm $y=\\left(\\dfrac{1}{3}\\right)^x$: tại $x=0$, $y=1$; tại $x=-1$, $y=3$, và hàm nghịch biến, khớp với đồ thị.\nCác hàm còn lại không thỏa mãn đồng thời các đặc điểm trên.\nKết luận: chọn B.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_06",
  "sourceQuestionIndex": 6
 },
 {
  "id": 916007,
  "type": "fill_blank",
  "content": "Điền số thập phân thích hợp vào chỗ trống và dùng dấu phẩy phân cách giữa phần nguyên và phần thập phân.<br>Một vật thể được giới hạn bởi hai mặt phẳng $x=0$, $x=2$ và thiết diện của vật thể bị cắt bởi mặt phẳng vuông góc với trục $Ox$ tại điểm có hoành độ $x$ ($0\\le x\\le2$) là một tam giác có diện tích bằng $\\sqrt{3}(12-3x^2)$.<br>Thể tích của vật thể này là ___ (đvtt). (Kết quả làm tròn đến hàng phần mười)",
  "options": [],
  "correctAnswer": "27,7",
  "explanation": "Diện tích thiết diện tại hoành độ $x$ là $S(x)=\\sqrt{3}(12-3x^2)$.\nThể tích $V=\\int_0^2 S(x)\\,dx=\\sqrt{3}\\int_0^2(12-3x^2)\\,dx$.\n$V=\\sqrt{3}\\left[12x-x^3\\right]_0^2=\\sqrt{3}(24-8)=16\\sqrt{3}\\approx27{,}7$.\nKết luận: điền $27,7$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_06",
  "sourceQuestionIndex": 7
 },
 {
  "id": 916008,
  "type": "multiple_choice",
  "content": "Trong không gian với hệ trục tọa độ $Oxyz$, đường thẳng $\\Delta$ đi qua điểm $A(2;-1;2)$ và nhận vectơ $\\vec{u}(-1;2;-1)$ làm vectơ chỉ phương có phương trình chính tắc là",
  "options": [
   "A. $\\dfrac{x-1}{2}=\\dfrac{y+2}{-1}=\\dfrac{z-1}{2}$.",
   "B. $\\dfrac{x+1}{2}=\\dfrac{y-2}{-1}=\\dfrac{z+1}{2}$.",
   "C. $\\dfrac{x+2}{-1}=\\dfrac{y-1}{2}=\\dfrac{z+2}{-1}$.",
   "D. $\\dfrac{x-2}{-1}=\\dfrac{y+1}{2}=\\dfrac{z-2}{-1}$."
  ],
  "correctAnswer": "D",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><line x1=\"85\" y1=\"185\" x2=\"285\" y2=\"185\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"285,185 273,180 273,190\" fill=\"#1e3a8a\"/><text x=\"291\" y=\"200\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">x</text><line x1=\"85\" y1=\"185\" x2=\"185\" y2=\"128\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"185,128 173,130 179,140\" fill=\"#1e3a8a\"/><text x=\"191\" y=\"125\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">y</text><line x1=\"85\" y1=\"185\" x2=\"85\" y2=\"30\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"85,30 80,42 90,42\" fill=\"#1e3a8a\"/><text x=\"70\" y=\"27\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">z</text><circle cx=\"85\" cy=\"185\" r=\"3.2\" fill=\"#d97706\"/><text x=\"68\" y=\"201\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">O</text><line x1=\"105\" y1=\"118\" x2=\"268\" y2=\"66\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"185\" y1=\"92\" x2=\"238\" y2=\"75\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><polygon points=\"238,75 224,74 230,85\" fill=\"#d97706\"/><text x=\"250\" y=\"60\" font-size=\"17\" font-weight=\"700\" fill=\"#d97706\">Δ</text><text x=\"205\" y=\"105\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">u⃗ = (−1; 2; −1)</text><line x1=\"185\" y1=\"92\" x2=\"185\" y2=\"185\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"185\" y1=\"185\" x2=\"85\" y2=\"185\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><circle cx=\"185\" cy=\"92\" r=\"3.2\" fill=\"#d97706\"/><text x=\"127\" y=\"80\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A(2; −1; 2)</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Đường thẳng Δ qua A(2; −1; 2) với vectơ chỉ phương u⃗ = (−1; 2; −1) trong Oxyz</div></div>Đường thẳng qua $A(2;-1;2)$ với vectơ chỉ phương $\\vec{u}(-1;2;-1)$ có phương trình chính tắc:\n$\\dfrac{x-2}{-1}=\\dfrac{y-(-1)}{2}=\\dfrac{z-2}{-1}$, tức $\\dfrac{x-2}{-1}=\\dfrac{y+1}{2}=\\dfrac{z-2}{-1}$.\nKết luận: chọn D.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_06",
  "sourceQuestionIndex": 8
 },
 {
  "id": 916009,
  "type": "true_false",
  "content": "Cho hàm số $y=3\\sin x+7\\cos x$. Xét tính đúng sai của các khẳng định sau:",
  "options": [],
  "propositions": [
   "$y'=3\\cos x+7\\sin x$.",
   "$y'(\\pi)=-3$."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "true"
  },
  "explanation": "Đạo hàm: $y'=3\\cos x-7\\sin x$.\n1) Khẳng định $y'=3\\cos x+7\\sin x$ là Sai.\n2) $y'(\\pi)=3\\cos\\pi-7\\sin\\pi=-3$, khẳng định là Đúng.\nKết luận: 1) Sai; 2) Đúng.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_06",
  "sourceQuestionIndex": 9
 },
 {
  "id": 916010,
  "type": "multiple_choice",
  "content": "Cho các hàm số $y=f(x)$, $y=g(x)$, hai đường thẳng $x=a$, $x=c$ và hoành độ giao điểm $x=b$ của hai đồ thị như hình vẽ.<br><img src='file/vlcma-toan06-cau10.png' class='mt-3 mb-3 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Diện tích của hình phẳng giới hạn bởi các đồ thị hàm số $y=f(x)$, $y=g(x)$ và hai đường thẳng $x=a$, $x=c$ được tính bởi công thức nào sau đây?",
  "options": [
   "A. $S=\\int_a^b[f(x)-g(x)]dx+\\int_b^c[g(x)-f(x)]dx$.",
   "B. $S=\\left|\\int_a^c[g(x)-f(x)]dx\\right|$.",
   "C. $S=\\int_a^c[g(x)-f(x)]dx$.",
   "D. $S=\\int_a^c[f(x)-g(x)]dx$."
  ],
  "correctAnswer": "A",
  "explanation": "Hai đồ thị cắt nhau tại hoành độ $x=b$.\nTrên đoạn $[a;b]$, đồ thị $y=f(x)$ nằm trên đồ thị $y=g(x)$ nên phần diện tích là $\\int_a^b[f(x)-g(x)]\\,dx$.\nTrên đoạn $[b;c]$, đồ thị $y=g(x)$ nằm trên đồ thị $y=f(x)$ nên phần diện tích là $\\int_b^c[g(x)-f(x)]\\,dx$.\nCộng hai phần được công thức ở phương án A.\nKết luận: chọn A.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_06",
  "sourceQuestionIndex": 10
 },
 {
  "id": 916011,
  "type": "fill_blank",
  "content": "Điền số thích hợp vào chỗ trống:<br>Một căn phòng dạng hình hộp chữ nhật với chiều dài 8 m, chiều rộng 6 m và chiều cao 3 m. Người ta dự định đóng cố định hai chiếc đinh để treo hai bức tranh. Chiếc đinh A ở vị trí chính giữa bức tường 8 m và cách trần 1 m, chiếc đinh B ở vị trí chính giữa bức tường 6 m và cách trần 1 m. Chọn hệ trục tọa độ $Oxyz$ như hình vẽ sau (đơn vị: mét).<br><img src='file/vlcma-toan06-cau11.png' class='mt-3 mb-3 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Khoảng cách giữa hai chiếc đinh là ___ mét.",
  "options": [],
  "correctAnswer": "5",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"65,200 173,200 173,128 65,128\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\"/><polygon points=\"173,200 261,144 261,72 173,128\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\"/><polygon points=\"65,128 173,128 261,72 153,72\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\"/><line x1=\"65\" y1=\"200\" x2=\"153\" y2=\"144\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"153\" y1=\"144\" x2=\"261\" y2=\"144\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"153\" y1=\"144\" x2=\"153\" y2=\"72\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"65\" y1=\"200\" x2=\"173\" y2=\"200\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"173\" y1=\"200\" x2=\"261\" y2=\"144\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"65\" y1=\"200\" x2=\"65\" y2=\"128\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"173\" y1=\"200\" x2=\"173\" y2=\"128\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"261\" y1=\"144\" x2=\"261\" y2=\"72\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"65\" y1=\"128\" x2=\"173\" y2=\"128\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"173\" y1=\"128\" x2=\"261\" y2=\"72\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"261\" y1=\"72\" x2=\"153\" y2=\"72\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"153\" y1=\"72\" x2=\"65\" y2=\"128\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"109\" y1=\"124\" x2=\"119\" y2=\"152\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><text x=\"130\" y=\"132\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\">AB = 5 m</text><line x1=\"109\" y1=\"124\" x2=\"109\" y2=\"100\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"119\" y1=\"152\" x2=\"119\" y2=\"128\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><text x=\"62\" y=\"112\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">1 m</text><line x1=\"84.0\" y1=\"118.0\" x2=\"90.0\" y2=\"110.0\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"128.0\" y1=\"90.0\" x2=\"134.0\" y2=\"82.0\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"89.0\" y1=\"132.0\" x2=\"95.0\" y2=\"124.0\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"143.0\" y1=\"132.0\" x2=\"149.0\" y2=\"124.0\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><circle cx=\"109\" cy=\"124\" r=\"3.2\" fill=\"#d97706\"/><text x=\"37\" y=\"116\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A(0; 4; 2)</text><circle cx=\"119\" cy=\"152\" r=\"3.2\" fill=\"#d97706\"/><text x=\"127\" y=\"170\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B(3; 0; 2)</text><text x=\"112\" y=\"214\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">6 m</text><text x=\"92\" y=\"178\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">8 m</text><text x=\"38\" y=\"168\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">3 m</text><circle cx=\"65\" cy=\"200\" r=\"3.2\" fill=\"#d97706\"/><text x=\"49\" y=\"216\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">O</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Phòng hộp 8×6×3 m, đinh A(0; 4; 2) và B(3; 0; 2) cách trần 1 m, AB = 5 m</div></div>Theo hệ trục trong hình, đinh $A$ nằm giữa bức tường dài $8$ m và cách trần $1$ m nên $A(0;4;2)$.\nĐinh $B$ nằm giữa bức tường rộng $6$ m và cách trần $1$ m nên $B(3;0;2)$.\nKhoảng cách $AB=\\sqrt{(3-0)^2+(0-4)^2+(2-2)^2}=\\sqrt{9+16}=5$ m.\nKết luận: điền $5$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_06",
  "sourceQuestionIndex": 11
 },
 {
  "id": 916012,
  "type": "fill_blank",
  "content": "Điền số nguyên thích hợp vào chỗ trống:<br>Cho hàm số $y=x^4-2mx^3+m^2x^2+5$ với $m$ là tham số thực, có đồ thị $(C_m)$. Tổng các giá trị của $m$ để đồ thị $(C_m)$ có một điểm cực trị $P(1;6)$ bằng ___.",
  "options": [],
  "correctAnswer": "2",
  "explanation": "Điểm $P(1;6)$ thuộc đồ thị nên $1-2m+m^2+5=6$, tức $m^2-2m=0$, suy ra $m=0$ hoặc $m=2$.\nĐạo hàm $y'=4x^3-6mx^2+2m^2x$; tại điểm cực trị $x=1$ phải có $y'(1)=0$, tức $4-6m+2m^2=0$, suy ra $m=1$ hoặc $m=2$.\nGiá trị chung là $m=2$; khi đó $y'=4x(x-1)(x-2)$ đổi dấu tại $x=1$ nên $P$ đúng là điểm cực trị.\nTổng các giá trị của $m$ bằng $2$.\nKết luận: điền $2$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_06",
  "sourceQuestionIndex": 12
 },
 {
  "id": 916013,
  "type": "multiple_choice",
  "content": "Có bao nhiêu mặt phẳng song song với cả hai đường thẳng chéo nhau cho trước?",
  "options": [
   "A. 0.",
   "B. 1.",
   "C. 2.",
   "D. Vô số."
  ],
  "correctAnswer": "D",
  "explanation": "Hai đường thẳng chéo nhau xác định hai phương không song song với nhau.\nMọi mặt phẳng có hai phương đó làm phương của mặt phẳng đều song song với cả hai đường thẳng.\nCó vô số mặt phẳng như vậy (chỉ cần tịnh tiến mặt phẳng theo phương vuông góc với nó).\nKết luận: chọn D.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_06",
  "sourceQuestionIndex": 13
 },
 {
  "id": 916014,
  "type": "drag_drop",
  "content": "Điểm kiểm tra môn Toán của một nhóm học sinh lớp 11A được cho như bảng sau:<br><table class='w-full text-center border-collapse border border-gray-300 mt-2 mb-3 text-sm'><tr><th class='border border-gray-300 px-2 py-1'>Điểm</th><td class='border border-gray-300 px-2 py-1'>$[0;2)$</td><td class='border border-gray-300 px-2 py-1'>$[2;4)$</td><td class='border border-gray-300 px-2 py-1'>$[4;6)$</td><td class='border border-gray-300 px-2 py-1'>$[6;8)$</td><td class='border border-gray-300 px-2 py-1'>$[8;10)$</td></tr><tr><th class='border border-gray-300 px-2 py-1'>Số học sinh</th><td class='border border-gray-300 px-2 py-1'>2</td><td class='border border-gray-300 px-2 py-1'>3</td><td class='border border-gray-300 px-2 py-1'>4</td><td class='border border-gray-300 px-2 py-1'>6</td><td class='border border-gray-300 px-2 py-1'>5</td></tr></table>Kéo ô thích hợp thả vào vị trí tương ứng để hoàn thành các câu sau:<br>1) Nhóm chứa trung vị của mẫu số liệu trên là [1].<br>2) Trung vị của mẫu số liệu trên là [2].<br>(Các kết quả làm tròn đến chữ số thập phân thứ hai)",
  "options": [],
  "choices": [
   "6,33",
   "[4; 6)",
   "5,9",
   "[6; 8)"
  ],
  "correctAnswer": [
   "[6; 8)",
   "6,33"
  ],
  "explanation": "Tổng số học sinh là $2+3+4+6+5=20$, vị trí trung vị là $\\dfrac{20}{2}=10$.\nTần số tích lũy đến hết nhóm $[4;6)$ là $2+3+4=9$, đến hết nhóm $[6;8)$ là $15$, nên nhóm chứa trung vị là $[6;8)$.\nTrung vị $M_e=6+\\dfrac{10-9}{6}\\cdot2=6+\\dfrac{1}{3}\\approx6,33$.\nKết luận: [1] là $[6;8)$; [2] là $6,33$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_06",
  "sourceQuestionIndex": 14
 },
 {
  "id": 916015,
  "type": "fill_blank",
  "content": "Điền số nguyên thích hợp vào chỗ trống:<br>Trong hệ tọa độ $Oxy$, cho hai điểm $A(m;3)$ và $B(6;m+2)$ cùng nằm bên phải đối với trục tung (với $m$ là tham số). Biết độ dài đoạn $AB=25$. Giá trị của $m$ bằng ___.",
  "options": [],
  "correctAnswer": "21",
  "explanation": "$AB^2=(6-m)^2+(m+2-3)^2=(m-6)^2+(m-1)^2$.\nTừ $AB=25$: $(m-6)^2+(m-1)^2=625$, rút gọn được $m^2-7m-294=0$.\nGiải phương trình: $m=21$ hoặc $m=-14$.\nHai điểm cùng nằm bên phải trục tung nên hoành độ của $A$ là $m>0$, do đó $m=21$.\nKết luận: điền $21$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_06",
  "sourceQuestionIndex": 15
 },
 {
  "id": 916016,
  "type": "multiple_choice",
  "content": "Cho hàm số $f(x)=x^2-3ax+2a^2$, trong đó $a>0$ là tham số. Diện tích $S$ của hình phẳng giới hạn bởi đồ thị hàm số $f(x)$ và trục hoành trên đoạn $[0;3a]$ bằng",
  "options": [
   "A. $\\dfrac{3}{2}a^3$.",
   "B. $\\dfrac{9}{6}a^3$.",
   "C. $\\dfrac{7}{3}a^2$.",
   "D. $\\dfrac{11}{6}a^3$."
  ],
  "correctAnswer": "D",
  "explanation": "$f(x)=(x-a)(x-2a)$, đồ thị cắt trục hoành tại $x=a$ và $x=2a$.\nMột nguyên hàm của $f$ là $F(x)=\\dfrac{x^3}{3}-\\dfrac{3a}{2}x^2+2a^2x$.\n$F(0)=0$, $F(a)=\\dfrac{5a^3}{6}$, $F(2a)=\\dfrac{2a^3}{3}$, $F(3a)=\\dfrac{3a^3}{2}$.\nDiện tích $S=\\left|F(a)-F(0)\\right|+\\left|F(2a)-F(a)\\right|+\\left|F(3a)-F(2a)\\right|=\\dfrac{5a^3}{6}+\\dfrac{a^3}{6}+\\dfrac{5a^3}{6}=\\dfrac{11}{6}a^3$.\nKết luận: chọn D.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_06",
  "sourceQuestionIndex": 16
 },
 {
  "id": 916017,
  "type": "true_false",
  "content": "Cho hình chóp tứ giác đều $S.ABCD$ có độ dài cạnh đáy bằng 4 cm, mặt bên tạo với mặt đáy một góc $45^\\circ$. Gọi $O$ là tâm của mặt đáy $ABCD$.<br>Xét tính đúng sai của các khẳng định sau:",
  "options": [],
  "propositions": [
   "Diện tích đáy của hình chóp $S.ABCD$ bằng $16\\text{ cm}^2$.",
   "Thể tích của khối chóp $S.OAB$ bằng $\\dfrac{32}{3}\\text{ cm}^3$."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false"
  },
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"162,62 60,195 215,195\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\"/><polygon points=\"162,62 215,195 265,150\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\"/><polygon points=\"162,172 60,195 215,195\" fill=\"rgba(37,99,235,.16)\" stroke=\"none\"/><line x1=\"60\" y1=\"195\" x2=\"110\" y2=\"150\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"110\" y1=\"150\" x2=\"265\" y2=\"150\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"162\" y1=\"62\" x2=\"110\" y2=\"150\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"60\" y1=\"195\" x2=\"265\" y2=\"150\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"215\" y1=\"195\" x2=\"110\" y2=\"150\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"60\" y1=\"195\" x2=\"215\" y2=\"195\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"215\" y1=\"195\" x2=\"265\" y2=\"150\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"162\" y1=\"62\" x2=\"60\" y2=\"195\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"162\" y1=\"62\" x2=\"215\" y2=\"195\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"162\" y1=\"62\" x2=\"265\" y2=\"150\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"162,62 162,172 240,172\" fill=\"rgba(217,119,6,.13)\" stroke=\"none\"/><line x1=\"162\" y1=\"62\" x2=\"162\" y2=\"172\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"162\" y1=\"172\" x2=\"240\" y2=\"172\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"162\" y1=\"62\" x2=\"240\" y2=\"172\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><polyline points=\"162,158 176,158 176,172\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\"/><path d=\"M 222 172 A 18 18 0 0 1 228 158\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\"/><text x=\"198\" y=\"166\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\">45°</text><line x1=\"223.5\" y1=\"180.5\" x2=\"231.5\" y2=\"186.5\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"248.5\" y1=\"158.0\" x2=\"256.5\" y2=\"164.0\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><circle cx=\"162\" cy=\"62\" r=\"3.2\" fill=\"#d97706\"/><text x=\"157\" y=\"53\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">S</text><circle cx=\"60\" cy=\"195\" r=\"3.2\" fill=\"#d97706\"/><text x=\"44\" y=\"211\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><circle cx=\"215\" cy=\"195\" r=\"3.2\" fill=\"#d97706\"/><text x=\"221\" y=\"211\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><circle cx=\"265\" cy=\"150\" r=\"3.2\" fill=\"#d97706\"/><text x=\"273\" y=\"158\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text><circle cx=\"110\" cy=\"150\" r=\"3.2\" fill=\"#d97706\"/><text x=\"93\" y=\"153\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">D</text><circle cx=\"162\" cy=\"172\" r=\"3.2\" fill=\"#d97706\"/><text x=\"146\" y=\"188\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">O</text><circle cx=\"240\" cy=\"172\" r=\"3.2\" fill=\"#d97706\"/><text x=\"248\" y=\"186\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">M</text><text x=\"122\" y=\"214\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">AB = 4 cm</text><text x=\"186\" y=\"186\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">OM = 2</text><text x=\"128\" y=\"120\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">SO = 2</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Chóp tứ giác đều cạnh đáy 4 cm, M trung điểm BC, OM = SO = 2 cm, góc SMO = 45°</div></div>1) Đáy là hình vuông cạnh $4$ cm nên diện tích đáy bằng $4^2=16\\ \\text{cm}^2$: Đúng.\nGọi $M$ là trung điểm một cạnh đáy, $OM=2$ cm và góc giữa mặt bên với mặt đáy là $\\widehat{SMO}=45^\\circ$ nên chiều cao $SO=OM\\tan45^\\circ=2$ cm.\nDiện tích tam giác $OAB$ bằng một phần tư diện tích đáy, tức $4\\ \\text{cm}^2$.\n2) Thể tích khối chóp $S.OAB$ bằng $\\dfrac{1}{3}\\cdot SO\\cdot S_{OAB}=\\dfrac{1}{3}\\cdot2\\cdot4=\\dfrac{8}{3}\\ \\text{cm}^3$, không phải $\\dfrac{32}{3}\\ \\text{cm}^3$: Sai.\nKết luận: 1) Đúng; 2) Sai.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_06",
  "sourceQuestionIndex": 17
 },
 {
  "id": 916018,
  "type": "fill_blank",
  "content": "Điền số nguyên dương thích hợp vào chỗ trống:<br>Biết rằng trong khai triển của $(ax+b)^n$, số hạng chứa $x^k$ có dạng $C_n^{\\,n-k}(ax)^kb^{\\,n-k}$ hay $C_n^{\\,n-k}a^kb^{\\,n-k}x^k$ với $k\\in\\mathbb{N}$, $k\\le n$.<br>Hệ số của $x^4$ trong khai triển $\\left(x+\\dfrac{1}{x^3}\\right)^{20}$ là ___.",
  "options": [],
  "correctAnswer": "4845",
  "explanation": "Số hạng tổng quát của khai triển là $C_{20}^{k}x^k\\left(\\dfrac{1}{x^3}\\right)^{20-k}=C_{20}^{k}x^{4k-60}$.\nĐể được $x^4$ cần $4k-60=4$, tức $k=16$.\nHệ số cần tìm là $C_{20}^{16}=C_{20}^{4}=4845$.\nKết luận: điền $4845$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_06",
  "sourceQuestionIndex": 18
 },
 {
  "id": 916019,
  "type": "true_false",
  "content": "Một hộp chứa bốn tấm thẻ cùng loại được ghi số lần lượt từ 1 đến 4. Bạn An lấy ra một cách ngẫu nhiên một thẻ từ hộp, xem số trên thẻ rồi bỏ thẻ đó ra ngoài và lại lấy ra một cách ngẫu nhiên thêm một thẻ nữa.<br>Xét tính đúng sai của các khẳng định sau:",
  "options": [],
  "propositions": [
   "Không gian mẫu của phép thử có 12 phần tử.",
   "Xác suất của biến cố “Thẻ lấy ra lần thứ hai ghi số lẻ, biết rằng thẻ lấy ra lần thứ nhất ghi số lẻ” bằng $\\dfrac{1}{6}$.",
   "Xác suất của biến cố “Thẻ lấy ra lần thứ hai ghi số lẻ, biết rằng thẻ lấy ra lần thứ nhất ghi số chẵn” bằng $\\dfrac{1}{2}$."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false",
   "2": "false"
  },
  "explanation": "1) Lần thứ nhất có $4$ cách, lần thứ hai còn $3$ cách nên không gian mẫu có $4\\cdot3=12$ phần tử: Đúng.\n2) Nếu thẻ thứ nhất ghi số lẻ thì còn lại $1$ thẻ lẻ trong $3$ thẻ, xác suất thẻ thứ hai ghi số lẻ là $\\dfrac{1}{3}$, không phải $\\dfrac{1}{6}$: Sai.\n3) Nếu thẻ thứ nhất ghi số chẵn thì còn lại $2$ thẻ lẻ trong $3$ thẻ, xác suất thẻ thứ hai ghi số lẻ là $\\dfrac{2}{3}$, không phải $\\dfrac{1}{2}$: Sai.\nKết luận: 1) Đúng; 2) Sai; 3) Sai.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_06",
  "sourceQuestionIndex": 19
 },
 {
  "id": 916020,
  "type": "fill_blank",
  "content": "Điền số nguyên thích hợp vào chỗ trống.<br>Cho hàm số $y=f(x)$ liên tục trên $\\mathbb{R}$. Gọi $G(x)$, $F(x)$ lần lượt là nguyên hàm của $f(x)$ và $f(x)-6x+4$ trên $\\mathbb{R}$. Biết $F(x)=G(x)+H(x)$ và đồ thị hai hàm số $y=F(x)$ và $y=G(x)$ cắt nhau tại một điểm có hoành độ bằng 1. Giá trị của biểu thức $H(2)$ bằng ___.",
  "options": [],
  "correctAnswer": "-5",
  "explanation": "$H(x)=F(x)-G(x)$ nên $H'(x)=[f(x)-6x+4]-f(x)=-6x+4$.\nDo đó $H(x)=-3x^2+4x+C$ với $C$ là hằng số.\nĐồ thị $y=F(x)$ và $y=G(x)$ cắt nhau tại hoành độ $x=1$ nên $H(1)=0$, tức $-3+4+C=0$, suy ra $C=-1$.\nVậy $H(2)=-3\\cdot4+4\\cdot2-1=-5$.\nKết luận: điền $-5$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_06",
  "sourceQuestionIndex": 20
 },
 {
  "id": 916021,
  "type": "multiple_choice",
  "content": "Cho hàm số $y=f(x)$ có đồ thị như hình vẽ dưới đây:<br><img src='file/vlcma-toan06-cau21.png' class='mt-3 mb-3 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Biết $\\int_{-2}^{-1}f(x)dx=\\int_{1}^{2}f(x)dx=\\dfrac{-3}{2}$ và $\\int_{-1}^{0}f(x)dx=\\dfrac{4}{3}$. Diện tích phần hình phẳng được gạch chéo trong hình vẽ trên là",
  "options": [
   "A. $S=\\dfrac{13}{3}$.",
   "B. $S=\\dfrac{17}{3}$.",
   "C. $S=-\\dfrac{5}{3}$.",
   "D. $S=\\dfrac{7}{6}$."
  ],
  "correctAnswer": "B",
  "explanation": "Phần gạch chéo gồm bốn phần trên các đoạn $[-2;-1]$, $[-1;0]$, $[0;1]$, $[1;2]$.\nTrên $[-2;-1]$ và $[1;2]$ đồ thị nằm dưới trục hoành, diện tích mỗi phần bằng $\\left|\\dfrac{-3}{2}\\right|=\\dfrac{3}{2}$.\nĐồ thị đối xứng qua trục tung nên $\\int_0^1f(x)\\,dx=\\int_{-1}^0f(x)\\,dx=\\dfrac{4}{3}$; diện tích mỗi phần trên $[-1;0]$ và $[0;1]$ bằng $\\dfrac{4}{3}$.\nTổng diện tích $S=2\\cdot\\dfrac{3}{2}+2\\cdot\\dfrac{4}{3}=3+\\dfrac{8}{3}=\\dfrac{17}{3}$.\nKết luận: chọn B.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_06",
  "sourceQuestionIndex": 21
 },
 {
  "id": 916022,
  "type": "fill_blank",
  "content": "Điền số nguyên hoặc phân số tối giản vào vị trí thích hợp<br>Bảng số liệu sau cho biết khối lượng hải sản (đơn vị: $kg$) mỗi ngày ngư dân đã đánh bắt được trong vòng 30 ngày:<br><table class='w-full text-center border-collapse border border-gray-300 mt-2 mb-3 text-sm'><tr><th class='border border-gray-300 px-2 py-1'>Khối lượng</th><td class='border border-gray-300 px-2 py-1'>$[90;100)$</td><td class='border border-gray-300 px-2 py-1'>$[100;110)$</td><td class='border border-gray-300 px-2 py-1'>$[110;120)$</td><td class='border border-gray-300 px-2 py-1'>$[120;130)$</td><td class='border border-gray-300 px-2 py-1'>$[130;140)$</td><td class='border border-gray-300 px-2 py-1'>$[140;150)$</td></tr><tr><th class='border border-gray-300 px-2 py-1'>Số ngày</th><td class='border border-gray-300 px-2 py-1'>6</td><td class='border border-gray-300 px-2 py-1'>7</td><td class='border border-gray-300 px-2 py-1'>4</td><td class='border border-gray-300 px-2 py-1'>6</td><td class='border border-gray-300 px-2 py-1'>4</td><td class='border border-gray-300 px-2 py-1'>3</td></tr></table>Mẫu số liệu trên có trung vị bằng ___ và khoảng tứ phân vị bằng ___.",
  "options": [],
  "correctAnswer": "115; 1135/42",
  "explanation": "Cỡ mẫu $n=30$. Tần số tích lũy các nhóm lần lượt là $6; 13; 17; 23; 27; 30$.\nVị trí trung vị $\\dfrac{n}{2}=15$ thuộc nhóm $[110;120)$ nên trung vị $M_e=110+\\dfrac{15-13}{4}\\cdot10=115$.\nTứ phân vị thứ nhất ở vị trí $\\dfrac{n}{4}=7,5$, thuộc nhóm $[100;110)$: $Q_1=100+\\dfrac{7,5-6}{7}\\cdot10=\\dfrac{715}{7}$.\nTứ phân vị thứ ba ở vị trí $\\dfrac{3n}{4}=22,5$, thuộc nhóm $[120;130)$: $Q_3=120+\\dfrac{22,5-17}{6}\\cdot10=\\dfrac{775}{6}$.\nKhoảng tứ phân vị $Q_3-Q_1=\\dfrac{775}{6}-\\dfrac{715}{7}=\\dfrac{1135}{42}$.\nKết luận: điền $115$ và $\\dfrac{1135}{42}$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_06",
  "sourceQuestionIndex": 22
 },
 {
  "id": 916023,
  "type": "drag_drop",
  "content": "Cho hàm số $y=\\log\\dfrac{x+1}{x-2}$ có đồ thị $(C)$.<br>Kéo ô thích hợp thả vào vị trí tương ứng để hoàn thành các câu sau:<br>Đồ thị $(C)$ có một đường [1] có phương trình là [2] và có hai đường [3].",
  "options": [],
  "choices": [
   "$x=2$",
   "$y=0$",
   "$x=-1$",
   "tiệm cận ngang",
   "tiệm cận đứng"
  ],
  "correctAnswer": [
   "tiệm cận ngang",
   "$y=0$",
   "tiệm cận đứng"
  ],
  "explanation": "Hàm số xác định khi $\\dfrac{x+1}{x-2}>0$, tức $x<-1$ hoặc $x>2$.\nKhi $x\\to-1^-$ hoặc $x\\to2^+$ thì $\\dfrac{x+1}{x-2}\\to0^+$ nên $y\\to-\\infty$: đồ thị có hai tiệm cận đứng $x=-1$ và $x=2$.\nKhi $x\\to\\pm\\infty$ thì $\\dfrac{x+1}{x-2}\\to1$ nên $y\\to0$: đồ thị có một tiệm cận ngang $y=0$.\nKết luận: [1] là tiệm cận ngang; [2] là $y=0$; [3] là tiệm cận đứng.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_06",
  "sourceQuestionIndex": 23
 },
 {
  "id": 916024,
  "type": "fill_blank",
  "content": "Điền số nguyên dương thích hợp vào chỗ trống.<br>Có ___ cặp số nguyên dương $(x;y)$ thỏa mãn $4^x-3^{2y+2}=295$.",
  "options": [],
  "correctAnswer": "1",
  "explanation": "Viết lại phương trình: $(2^x)^2-(3^{y+1})^2=295$, tức $(2^x-3^{y+1})(2^x+3^{y+1})=295=5\\cdot59$.\nHai thừa số đều dương và thừa số thứ hai lớn hơn thừa số thứ nhất nên chỉ có hai khả năng: $(1;295)$ hoặc $(5;59)$.\nTrường hợp $(1;295)$ cho $2^x=\\dfrac{1+295}{2}=148$, không phải lũy thừa của $2$.\nTrường hợp $(5;59)$ cho $2^x=\\dfrac{5+59}{2}=32$ và $3^{y+1}=\\dfrac{59-5}{2}=27$, tức $x=5$, $y=2$.\nVậy có đúng $1$ cặp số nguyên dương thỏa mãn.\nKết luận: điền $1$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_06",
  "sourceQuestionIndex": 24
 },
 {
  "id": 916025,
  "type": "multiple_choice",
  "content": "Gia đình Dương gồm 6 người: ông bà, bố mẹ và hai chị em Dương, cùng nhau đi xem phim. Vị trí ngồi của gia đình trong rạp chiếu phim là 6 ghế ngồi liền nhau. Vì hai chị em Dương còn bé nên mẹ muốn ngồi giữa hai chị em để dễ dàng quan sát. Ông và bà muốn ngồi cạnh nhau. Bố thì không có yêu cầu gì. Có bao nhiêu cách sắp xếp để thỏa mãn hết yêu cầu của mọi thành viên trong gia đình Dương?",
  "options": [
   "A. 72.",
   "B. 15.",
   "C. 24.",
   "D. 80."
  ],
  "correctAnswer": "C",
  "explanation": "Coi khối gồm hai chị em và mẹ ngồi giữa là một khối: hai chị em đổi chỗ cho nhau được $2$ cách.\nCoi ông và bà là một khối: trong khối có $2$ cách sắp xếp.\nXếp ba khối (khối mẹ và hai chị em, khối ông bà, bố) vào hàng ghế có $3!$ cách.\nTổng số cách là $2\\cdot2\\cdot3!=24$.\nKết luận: chọn C.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_06",
  "sourceQuestionIndex": 25
 },
 {
  "id": 916026,
  "type": "true_false",
  "content": "Cho $M=2+2^2+2^3+2^4+\\ldots+2^{2024}$.<br>Xét tính đúng sai của các khẳng định sau:",
  "options": [],
  "propositions": [
   "1) $M$ chia hết cho 3.",
   "2) $M$ chia hết cho 4.",
   "3) $M$ chia hết cho 15."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false",
   "2": "true"
  },
  "explanation": "Tổng cấp số nhân: $M=2^{2025}-2$.\n1) $M=2^{2025}-2\\equiv2-2=0\\pmod{3}$ nên $M$ chia hết cho $3$: Đúng.\n2) Các số hạng từ $2^2$ trở đi đều chia hết cho $4$, còn số hạng đầu bằng $2$ nên $M\\equiv2\\pmod{4}$, không chia hết cho $4$: Sai.\n3) $2^{2025}=2^{4\\cdot506+1}\\equiv2\\pmod{5}$ nên $M\\equiv0\\pmod{5}$; kết hợp với $M$ chia hết cho $3$ và $\\gcd(3,5)=1$ suy ra $M$ chia hết cho $15$: Đúng.\nKết luận: 1) Đúng; 2) Sai; 3) Đúng.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_06",
  "sourceQuestionIndex": 26
 },
 {
  "id": 916027,
  "type": "drag_drop",
  "content": "Trong mặt phẳng tọa độ $Oxy$, có một sợi dây với một đầu buộc vào điểm $I(3;2)$, đầu còn lại buộc vào một vật nặng. Dưới tác động của lực hướng tâm, vật nặng chuyển động tròn đều ngược chiều kim đồng hồ trên đường tròn tâm $I$, bán kính $R=5$.<br>Kéo ô thích hợp thả vào vị trí tương ứng để hoàn thành các câu sau:<br>1) Quỹ đạo chuyển động của vật có phương trình [1].<br>2) Một vật khác có tọa độ $A\\left(-\\dfrac{9}{5};-\\dfrac{22}{5}\\right)$. Khoảng cách ngắn nhất giữa hai vật bằng [2].<br>3) Giả sử khi vật chuyển động tới điểm $M(-2;2)$ thì dây căng bị đứt. Sau khi dây bị đứt, quỹ đạo chuyển động của vật có phương trình [3].",
  "options": [],
  "choices": [
   "$(x+3)^2+(y+2)^2=25$",
   "$x-2=0$",
   "8",
   "3",
   "$(x-3)^2+(y-2)^2=25$",
   "$x+2=0$"
  ],
  "correctAnswer": [
   "$(x-3)^2+(y-2)^2=25$",
   "3",
   "$x+2=0$"
  ],
  "explanation": "1) Quỹ đạo là đường tròn tâm $I(3;2)$, bán kính $5$: $(x-3)^2+(y-2)^2=25$.\n2) $IA=\\sqrt{\\left(-\\dfrac{9}{5}-3\\right)^2+\\left(-\\dfrac{22}{5}-2\\right)^2}=\\sqrt{\\left(\\dfrac{24}{5}\\right)^2+\\left(\\dfrac{32}{5}\\right)^2}=8$. Khoảng cách ngắn nhất từ $A$ tới đường tròn bằng $IA-R=8-5=3$.\n3) Tại $M(-2;2)$, điểm trái nhất của đường tròn, vật chuyển động ngược chiều kim đồng hồ nên vận tốc hướng thẳng xuống; sau khi dây đứt vật chuyển động thẳng theo tiếp tuyến tại $M$, là đường thẳng đứng $x=-2$, tức $x+2=0$.\nKết luận: [1] là $(x-3)^2+(y-2)^2=25$; [2] là $3$; [3] là $x+2=0$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_06",
  "sourceQuestionIndex": 27
 },
 {
  "id": 916028,
  "type": "fill_blank",
  "content": "Điền số nguyên thích hợp vào chỗ trống.<br>Một hình lập phương cạnh bằng 1 bị một mặt phẳng cắt theo thiết diện là một hình lục giác đều. Biết rằng diện tích của thiết diện đó là $\\dfrac{a\\sqrt{3}}{b}$ với $\\dfrac{a}{b}$ là phân số tối giản và $a,b\\in\\mathbb{N}^*$. Giá trị của biểu thức $a+b=$___.",
  "options": [],
  "correctAnswer": "7",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"80,200 215,200 215,65 80,65\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\"/><polygon points=\"215,200 270,165 270,30 215,65\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\"/><polygon points=\"80,65 215,65 270,30 135,30\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\"/><line x1=\"80\" y1=\"200\" x2=\"135\" y2=\"165\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"135\" y1=\"165\" x2=\"270\" y2=\"165\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"135\" y1=\"165\" x2=\"135\" y2=\"30\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"80\" y1=\"200\" x2=\"215\" y2=\"200\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"215\" y1=\"200\" x2=\"215\" y2=\"65\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"215\" y1=\"65\" x2=\"80\" y2=\"65\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"80\" y1=\"65\" x2=\"80\" y2=\"200\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"215\" y1=\"200\" x2=\"270\" y2=\"165\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"215\" y1=\"65\" x2=\"270\" y2=\"30\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"80\" y1=\"65\" x2=\"135\" y2=\"30\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"270\" y1=\"165\" x2=\"270\" y2=\"30\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"270\" y1=\"30\" x2=\"135\" y2=\"30\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"242,182 270,98 202,30 107,48 80,132 147,200\" fill=\"rgba(217,119,6,.13)\" stroke=\"none\"/><polygon points=\"242,182 270,98 202,30 107,48 80,132 147,200\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2.5\"/><line x1=\"238.5\" y1=\"185.5\" x2=\"246.5\" y2=\"179.5\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"266.0\" y1=\"100.5\" x2=\"274.0\" y2=\"94.5\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"198.5\" y1=\"33.0\" x2=\"206.5\" y2=\"27.0\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"103.5\" y1=\"50.5\" x2=\"111.5\" y2=\"44.5\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"76.0\" y1=\"135.5\" x2=\"84.0\" y2=\"129.5\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"143.5\" y1=\"203.0\" x2=\"151.5\" y2=\"197.0\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><circle cx=\"242\" cy=\"182\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"270\" cy=\"98\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"202\" cy=\"30\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"107\" cy=\"48\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"80\" cy=\"132\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"147\" cy=\"200\" r=\"3.2\" fill=\"#d97706\"/><text x=\"128\" y=\"120\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\">cạnh lục giác = √2/2</text><text x=\"128\" y=\"222\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">cạnh lập phương = 1</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Thiết diện lục giác đều qua trung điểm sáu cạnh của lập phương cạnh 1, cạnh lục giác √2/2</div></div>Thiết diện lục giác đều của hình lập phương cạnh $1$ có các đỉnh là trung điểm của sáu cạnh của hình lập phương.\nCạnh của lục giác đều bằng khoảng cách giữa hai trung điểm kề nhau: $\\sqrt{\\left(\\dfrac{1}{2}\\right)^2+\\left(\\dfrac{1}{2}\\right)^2}=\\dfrac{\\sqrt{2}}{2}$.\nDiện tích lục giác đều cạnh $s$ là $\\dfrac{3\\sqrt{3}}{2}s^2=\\dfrac{3\\sqrt{3}}{2}\\cdot\\dfrac{1}{2}=\\dfrac{3\\sqrt{3}}{4}$.\nVậy $a=3$, $b=4$ và $a+b=7$.\nKết luận: điền $7$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_06",
  "sourceQuestionIndex": 28
 },
 {
  "id": 916029,
  "type": "fill_blank",
  "content": "Điền số nguyên dương thích hợp vào chỗ trống.<br>Có ___ giá trị nguyên của tham số thực $m$ để đồ thị hàm số $y=\\dfrac{x+2}{x+\\sqrt{mx^2+1}}$ có đúng một đường tiệm cận ngang.",
  "options": [],
  "correctAnswer": "2",
  "explanation": "Nếu $m<0$ thì $mx^2+1\\ge0$ chỉ trên một đoạn hữu hạn, đồ thị không có tiệm cận ngang.\nNếu $m=0$ thì $y=\\dfrac{x+2}{x+1}$, có đúng một tiệm cận ngang $y=1$.\nNếu $m>0$, $m\\ne1$: khi $x\\to+\\infty$, $y\\to\\dfrac{1}{1+\\sqrt{m}}$; khi $x\\to-\\infty$, $y\\to\\dfrac{1}{1-\\sqrt{m}}$; hai giới hạn khác nhau nên có hai tiệm cận ngang.\nNếu $m=1$: khi $x\\to+\\infty$, $y\\to\\dfrac{1}{2}$; khi $x\\to-\\infty$, mẫu số tiến tới $0^+$ còn tử số âm nên $y\\to-\\infty$; đồ thị có đúng một tiệm cận ngang.\nCác giá trị nguyên thỏa mãn là $m=0$ và $m=1$, gồm $2$ giá trị.\nKết luận: điền $2$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_06",
  "sourceQuestionIndex": 29
 },
 {
  "id": 916030,
  "type": "multiple_choice",
  "content": "Tốc độ tiêu thụ dầu của nước Mỹ trong thập niên 1980 (tính theo đơn vị tỉ thùng/năm) được mô tả bởi hàm $f(t)=27,08\\cdot e^{\\frac{t}{25}}$ (trong đó $t$ tính theo năm và thời điểm $t=0$ tương ứng với lúc bắt đầu năm 1980). Lượng dầu nước Mỹ đã tiêu thụ trong giai đoạn từ lúc bắt đầu năm 1980 đến hết năm 1989 nằm trong khoảng",
  "options": [
   "A. 350 tỉ thùng đến 550 tỉ thùng.",
   "B. 300 tỉ thùng đến 350 tỉ thùng.",
   "C. 0,35 tỉ thùng đến 0,55 tỉ thùng.",
   "D. 250 tỉ thùng đến 300 tỉ thùng."
  ],
  "correctAnswer": "B",
  "explanation": "Từ đầu năm 1980 đến hết năm 1989 ứng với $0\\le t\\le10$.\nLượng dầu tiêu thụ là $\\int_0^{10}27,08e^{t/25}\\,dt=27,08\\cdot25\\left(e^{10/25}-1\\right)=677\\left(e^{0,4}-1\\right)\\approx333$ tỉ thùng.\nGiá trị này nằm trong khoảng $300$ đến $350$ tỉ thùng.\nKết luận: chọn B.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_06",
  "sourceQuestionIndex": 30
 },
 {
  "id": 916031,
  "type": "true_false",
  "content": "Cho hàm số $y=f(x)$ xác định và liên tục trên $[0;+\\infty)$ thỏa mãn $\\int_0^1[f(x^2)]^2dx=2\\int_0^1xf(x^2)dx-\\dfrac{1}{3}$.<br>Xét tính đúng sai cho các phát biểu sau:",
  "options": [],
  "propositions": [
   "1) $\\int_0^1x^2dx=\\dfrac{1}{3}$.",
   "2) $f(4)=2$."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false"
  },
  "explanation": "1) $\\int_0^1x^2\\,dx=\\left[\\dfrac{x^3}{3}\\right]_0^1=\\dfrac{1}{3}$: Đúng.\nXét $\\int_0^1[f(x^2)-x]^2\\,dx=\\int_0^1[f(x^2)]^2\\,dx-2\\int_0^1xf(x^2)\\,dx+\\int_0^1x^2\\,dx$.\nTheo giả thiết và kết quả ở 1), tích phân này bằng $\\left(2\\int_0^1xf(x^2)\\,dx-\\dfrac{1}{3}\\right)-2\\int_0^1xf(x^2)\\,dx+\\dfrac{1}{3}=0$.\nDo $f$ liên tục nên $f(x^2)=x$ với mọi $x\\in[0;1]$, tức $f(t)=\\sqrt{t}$ với $t\\in[0;1]$.\n2) Giả thiết chỉ xác định $f$ trên đoạn $[0;1]$, không cho thông tin về $f(4)$ nên không thể khẳng định $f(4)=2$: Sai.\nKết luận: 1) Đúng; 2) Sai.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_06",
  "sourceQuestionIndex": 31
 },
 {
  "id": 916032,
  "type": "multiple_choice",
  "content": "Đường cong trong hình vẽ là đồ thị của hàm số $y=f(x)$ trên đoạn $[a;b]$. Có bao nhiêu giá trị nguyên của tham số $m\\in[-40;40]$ để hàm số $g(x)=\\ln\\left((f(x))^2-2mf(x)\\right)$ có 3 điểm cực trị trên đoạn $[a;b]$?<br><img src='file/vlcma-toan06-cau32.png' class='mt-3 mb-3 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'>",
  "options": [
   "A. 38.",
   "B. 37.",
   "C. 36.",
   "D. 39."
  ],
  "correctAnswer": "A",
  "explanation": "Đặt $h(x)=(f(x))^2-2mf(x)$. Ta có $g'(x)=\\dfrac{2(f(x)-m)f'(x)}{h(x)}$ trên miền xác định $h(x)>0$.\nNếu $f(x)=m$ thì $h(x)=-m^2\\le0$, không thuộc miền xác định; vậy các điểm cực trị của $g$ chỉ có thể là các điểm cực trị của $f$ nằm trong miền xác định của $g$.\nTừ đồ thị, $f$ có $5$ điểm cực trị trong $(a;b)$ với các giá trị lần lượt là $3; -4; 3; -10; 8$.\nMột điểm cực trị có giá trị $v$ thuộc miền xác định khi $v^2-2mv>0$: với $v=3$ cần $m<\\dfrac{3}{2}$ (hai điểm), với $v=-4$ cần $m>-2$, với $v=-10$ cần $m>-5$, với $v=8$ cần $m<4$.\nĐếm số điểm thỏa mãn: $m\\le-5$ được $3$ điểm; $-5&lt;m\\le-2$ được $4$ điểm; $-2&lt;m<\\dfrac{3}{2}$ được $5$ điểm; $\\dfrac{3}{2}\\le m<4$ được $3$ điểm; $m\\ge4$ được $2$ điểm.\nVậy $g$ có đúng $3$ điểm cực trị khi $m\\le-5$ hoặc $\\dfrac{3}{2}\\le m<4$.\nVới $m$ nguyên thuộc $[-40;40]$: $m\\in\\{-40;\\ldots;-5\\}$ có $36$ giá trị, thêm $m=2;3$ được tổng cộng $38$ giá trị.\nKết luận: chọn A.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_06",
  "sourceQuestionIndex": 32
 },
 {
  "id": 916033,
  "type": "multiple_choice",
  "content": "Một chiếc thuyền đồ chơi đang dao động trên mặt nước. Gọi $D(t)$ (tính theo mét) là khoảng cách từ thuyền đến đáy hồ ở thời điểm $t$ (giây) thì $D(t)$ được cho bởi công thức $D(t)=a\\sin(bt)+d$. Tại thời điểm $t=0$, thuyền ở vị trí cân bằng và cách đáy hồ 1 m. Sau đó $\\dfrac{\\pi}{4}$ giây, chiếc thuyền đạt tới điểm cao nhất và cách đáy hồ 1,2 m. Khi đó $D(t)$ được xác định bởi công thức sau<br><img src='file/vlcma-toan06-cau33.png' class='mt-3 mb-3 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'>",
  "options": [
   "A. $D(t)=0,2\\sin(\\pi t)+1$.",
   "B. $D(t)=0,2\\sin(2t)+1$.",
   "C. $D(t)=\\sin(\\pi t)+0,2$.",
   "D. $D(t)=\\sin(2t)+0,2$."
  ],
  "correctAnswer": "B",
  "explanation": "Tại $t=0$, $D(0)=d=1$.\nĐiểm cao nhất cách đáy hồ $1,2$ m nên $d+a=1,2$, suy ra $a=0,2$.\nThuyền đạt điểm cao nhất lần đầu tại $t=\\dfrac{\\pi}{4}$ nên $b\\cdot\\dfrac{\\pi}{4}=\\dfrac{\\pi}{2}$, suy ra $b=2$.\nVậy $D(t)=0,2\\sin(2t)+1$.\nKết luận: chọn B.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_06",
  "sourceQuestionIndex": 33
 },
 {
  "id": 916034,
  "type": "multiple_choice",
  "content": "Sắp đến ngày Quốc tế Phụ nữ, bạn Nam được lớp giao cho nhiệm vụ chuẩn bị các dây nơ trang trí cho hộp quà để tặng cô giáo chủ nhiệm và 12 bạn nữ của lớp. Bạn Nam cần cắt từ một sợi dây dài 30 dm thành 10 đoạn dây có độ dài 2 dm, 2 đoạn dây có độ dài 3 dm và 1 đoạn dây có độ dài 4 dm (dây màu cầu vồng, phần đầu dây và cuối dây có các màu sắc khác nhau). Bạn Nam có bao nhiêu cách để cắt đoạn dây đó theo đúng mục tiêu của bạn?<br><img src='file/vlcma-toan06-cau34.png' class='mt-3 mb-3 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'>",
  "options": [
   "A. 1 716.",
   "B. 858.",
   "C. 80.",
   "D. 290."
  ],
  "correctAnswer": "B",
  "explanation": "Sau khi cắt được $10+2+1=13$ đoạn, thứ tự các đoạn dọc theo sợi dây quyết định cách cắt (đầu dây và cuối dây khác màu nên hai chiều ngược nhau là hai cách khác nhau).\nSố dãy thứ tự gồm $10$ đoạn $2$ dm, $2$ đoạn $3$ dm và $1$ đoạn $4$ dm là $\\dfrac{13!}{10!\\,2!\\,1!}=858$.\nKết luận: chọn B.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_06",
  "sourceQuestionIndex": 34
 },
 {
  "id": 916035,
  "type": "fill_blank",
  "content": "Điền các số nguyên dương thích hợp vào chỗ trống.<br>Cho hàm số $y=f(x)$ liên tục trên $\\mathbb{R}$ và thỏa mãn các điều kiện $f(2)=4$, đồng thời tồn tại giá trị thực của $\\lim\\limits_{x\\to2}\\dfrac{x^3f(x)-m}{x-2}=72$. Giá trị của $m$ bằng ___. Kết quả của các giới hạn $\\lim\\limits_{x\\to2}\\dfrac{f(x)-4}{x-2}$, $\\lim\\limits_{x\\to2}\\dfrac{f^3(x)+x^3-4x-64}{x^2-4}$ lần lượt là ___ và ___.",
  "options": [],
  "correctAnswer": "32; 3; 38",
  "explanation": "Vì giới hạn $\\lim\\limits_{x\\to2}\\dfrac{x^3f(x)-m}{x-2}$ tồn tại hữu hạn và mẫu số tiến tới $0$ nên tử số phải tiến tới $0$: $2^3f(2)-m=0$, tức $m=8\\cdot4=32$.\nĐặt $L=\\lim\\limits_{x\\to2}\\dfrac{f(x)-4}{x-2}$. Ta có $x^3f(x)-32=x^3[f(x)-4]+4(x^3-8)$.\nChia cho $x-2$ rồi lấy giới hạn: $72=8L+4\\cdot12=8L+48$, suy ra $L=3$.\nTiếp theo, $f^3(x)-64=[f(x)-4][f^2(x)+4f(x)+16]$ và $x^3-4x=x(x^2-4)$.\nDo đó $\\lim\\limits_{x\\to2}\\dfrac{f^3(x)+x^3-4x-64}{x^2-4}=\\lim\\limits_{x\\to2}\\left(\\dfrac{f(x)-4}{x-2}\\cdot\\dfrac{f^2(x)+4f(x)+16}{x+2}+x\\right)=3\\cdot\\dfrac{48}{4}+2=38$.\nKết luận: điền $32$; $3$; $38$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_06",
  "sourceQuestionIndex": 35
 },
 {
  "id": 916036,
  "type": "fill_blank",
  "content": "Điền số nguyên thích hợp vào chỗ trống để hoàn thành câu sau:<br>Cần tung một con xúc xắc tối thiểu ___ lần để xác suất xuất hiện ít nhất một lần mặt 6 chấm không nhỏ hơn 50%.",
  "options": [],
  "correctAnswer": "4",
  "explanation": "Gọi $n$ là số lần tung. Xác suất không xuất hiện mặt $6$ chấm lần nào là $\\left(\\dfrac{5}{6}\\right)^n$.\nCần $1-\\left(\\dfrac{5}{6}\\right)^n\\ge\\dfrac{1}{2}$, tức $\\left(\\dfrac{5}{6}\\right)^n\\le\\dfrac{1}{2}$.\nLấy logarit: $n\\ge\\dfrac{\\ln(1/2)}{\\ln(5/6)}\\approx3,80$.\nSố lần tung tối thiểu là $4$.\nKết luận: điền $4$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_06",
  "sourceQuestionIndex": 36
 },
 {
  "id": 916037,
  "type": "fill_blank",
  "content": "Điền số nguyên dương thích hợp vào chỗ trống.<br>Bạn Nguyên có 2 hộp đựng kẹo. Hộp thứ nhất có 4 viên kẹo màu đỏ và 2 viên kẹo màu xanh. Hộp thứ hai có 3 viên kẹo màu đỏ và 5 viên kẹo màu xanh. Nguyên lấy ngẫu nhiên một viên kẹo từ hộp thứ nhất bỏ sang hộp thứ hai, sau đó lấy ra ngẫu nhiên một viên kẹo từ hộp thứ hai. Biết xác suất để viên kẹo lấy ra ở hộp thứ hai có màu đỏ là $\\dfrac{a}{b}$ với $\\dfrac{a}{b}$ là phân số tối giản, $a,b\\in\\mathbb{N}^*$. Giá trị của biểu thức $a+b$ là ___.",
  "options": [],
  "correctAnswer": "38",
  "explanation": "Trường hợp viên kẹo chuyển sang màu đỏ (xác suất $\\dfrac{4}{6}=\\dfrac{2}{3}$): hộp thứ hai có $4$ viên đỏ trong $9$ viên, xác suất lấy được viên đỏ là $\\dfrac{4}{9}$.\nTrường hợp viên kẹo chuyển sang màu xanh (xác suất $\\dfrac{2}{6}=\\dfrac{1}{3}$): hộp thứ hai có $3$ viên đỏ trong $9$ viên, xác suất lấy được viên đỏ là $\\dfrac{3}{9}=\\dfrac{1}{3}$.\nXác suất cần tìm là $\\dfrac{2}{3}\\cdot\\dfrac{4}{9}+\\dfrac{1}{3}\\cdot\\dfrac{1}{3}=\\dfrac{8}{27}+\\dfrac{3}{27}=\\dfrac{11}{27}$.\nVậy $a=11$, $b=27$ và $a+b=38$.\nKết luận: điền $38$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_06",
  "sourceQuestionIndex": 37
 },
 {
  "id": 916038,
  "type": "multiple_choice",
  "content": "Số chính phương là số bằng bình phương của một số tự nhiên, chẳng hạn các số 0; 1; 4; 9; … (Sách giáo khoa Toán 6, Tập một).<br>Gọi $S=\\{x\\in\\mathbb{Q}:x^2+x+5\\text{ là một số chính phương}\\}$. Tổng tất cả các phần tử của $S$ là",
  "options": [
   "A. 4.",
   "B. 2.",
   "C. $-1$.",
   "D. 9."
  ],
  "correctAnswer": "C",
  "explanation": "Đặt $x^2+x+5=n^2$ với $n$ là số tự nhiên.\nPhương trình $x^2+x+(5-n^2)=0$ có nghiệm hữu tỉ nên biệt thức $\\Delta=1-4(5-n^2)=4n^2-19$ phải là bình phương của một số hữu tỉ, do đó là bình phương của một số nguyên $k\\ge0$.\nTa có $4n^2-k^2=19$, tức $(2n-k)(2n+k)=19$.\nVì $19$ là số nguyên tố và $2n-k\\le2n+k$ nên $2n-k=1$, $2n+k=19$, suy ra $n=5$, $k=9$.\nKhi đó $x=\\dfrac{-1\\pm9}{2}$, tức $x=4$ hoặc $x=-5$.\nTổng các phần tử của $S$ bằng $4+(-5)=-1$.\nKết luận: chọn C.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_06",
  "sourceQuestionIndex": 38
 },
 {
  "id": 916039,
  "type": "multiple_choice",
  "content": "Cho hai đường tròn $(C_1)$ có tâm $I_1$, bán kính $4R$ (với $R$ là số nguyên dương) và đường tròn $(C_2)$ có tâm $I_2$, bán kính $k$ thay đổi (với $k$ là số nguyên dương). Khoảng cách $I_1I_2=R$. Gọi $\\tau(k)$ là số tiếp tuyến chung của hai đường tròn $(C_1)$ và $(C_2)$. Biết $\\sum\\limits_{k=1}^{100}\\tau(k)=36$. Giá trị của $R$ là",
  "options": [
   "A. 8.",
   "B. 9.",
   "C. 10.",
   "D. 18."
  ],
  "correctAnswer": "B",
  "explanation": "So sánh khoảng cách hai tâm $d=R$ với hiệu hai bán kính $|4R-k|$.\nNếu $k<3R$ hoặc $k>5R$ thì một đường tròn nằm hẳn trong đường tròn kia, không có tiếp tuyến chung: $\\tau(k)=0$.\nNếu $k=3R$ hoặc $k=5R$ thì hai đường tròn tiếp xúc trong, có đúng $1$ tiếp tuyến chung.\nNếu $3R&lt;k<5R$ thì hai đường tròn cắt nhau tại hai điểm, có đúng $2$ tiếp tuyến chung.\nThử các giá trị ở các phương án: $R=8$ cho tổng $4R=32$; $R=9$ cho tổng $36$ (vì $5R=45\\le100$ nên mọi $k$ có tiếp tuyến chung đều được tính); $R=10$ cho tổng $40$; $R=18$ cho tổng lớn hơn $36$.\nVậy $R=9$.\nKết luận: chọn B.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_06",
  "sourceQuestionIndex": 39
 },
 {
  "id": 916040,
  "type": "drag_drop",
  "content": "Dùng font chữ dưới đây để viết các số tự nhiên có hai chữ số hoặc ba chữ số, với khoảng cách giữa các chữ số đều nhau:<br><img src='file/vlcma-toan06-cau40.png' class='mt-3 mb-3 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Kéo số thích hợp thả vào vị trí tương ứng để hoàn thành các câu sau:<br>1) Trong các số có hai chữ số, có đúng [1] số là hình đối xứng tâm; [2] số là hình đối xứng trục.<br>2) Trong các số có ba chữ số, có đúng [3] số là hình đối xứng tâm.",
  "options": [],
  "choices": [
   "25",
   "69",
   "5",
   "20",
   "10",
   "14"
  ],
  "correctAnswer": [
   "5",
   "14",
   "20"
  ],
  "explanation": "Quay một chữ số $180^\\circ$ trong font này: $0\\to0$, $2\\to2$, $5\\to5$, $6\\to9$, $8\\to8$, $9\\to6$, còn $1,3,4,7$ quay thành hình không phải chữ số.\n1) Số có hai chữ số đối xứng tâm khi chữ số hàng đơn vị là hình quay $180^\\circ$ của chữ số hàng chục: được $22; 55; 69; 88; 96$, gồm $5$ số.\nĐối xứng trục: theo trục dọc, ảnh gương trái-phải đổi $2\\leftrightarrow5$ và giữ nguyên $8$ (chữ số hàng chục khác $0$) nên được $25; 52; 88$; theo trục ngang, các chữ số tự đối xứng là $0;1;3;8$ nên chữ số hàng chục có $3$ cách chọn ($1;3;8$), chữ số hàng đơn vị có $4$ cách chọn, được $12$ số. Hai nhóm trùng nhau ở số $88$ nên tổng cộng có $3+12-1=14$ số.\n2) Số có ba chữ số đối xứng tâm khi chữ số hàng đơn vị là hình quay của chữ số hàng trăm ($5$ cách chọn chữ số hàng trăm: $2;5;6;8;9$) và chữ số hàng chục (ở giữa) tự đối xứng tâm ($4$ cách chọn: $0;2;5;8$), được $5\\cdot4=20$ số.\nKết luận: [1] là $5$; [2] là $14$; [3] là $20$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_06",
  "sourceQuestionIndex": 40
 },
 {
  "id": 916041,
  "type": "multiple_choice",
  "content": "<div class='reading-passage'><div class='reading-intro'>Đọc văn bản sau và trả lời các câu hỏi từ 1 đến 10:</div><div class='reading-title'>VẤN ĐỀ BẢN QUYỀN TRÊN MÔI TRƯỜNG SỐ</div><p><span class='reading-para-num'>[1]</span> Quá trình phát hiện ra đối tượng xâm phạm bản quyền cho đến khi áp dụng thành công biện pháp trừng phạt luôn là một quãng đường dài. Chẳng hạn như trường hợp của Công ty Văn hóa sáng tạo T.V-F.N, trong giai đoạn 2011-2014, họ liên tục kiện cơ sở gia công sau in H.T vì đã in lậu nhiều đầu sách nổi tiếng của họ. Cơ quan chức năng đã khám xét và thu giữ gần 10.000 cuốn sách lậu tại cơ sở này, nhưng kết quả là T.V-F.N vẫn bị thua kiện. Nhiều người bất ngờ khi thấy bằng chứng rõ ràng mà phần thắng lại nghiêng về kẻ vi phạm. “Do cơ sở vi phạm cho rằng mình chỉ là cơ sở gia công nhận đơn hàng qua điện thoại, bây giờ không biết chủ đơn hàng là ai. Một khi cơ quan điều tra chưa xác định được ai là chủ thì chưa thể luận tội được. Thứ hai là lô hàng trên mới chỉ ở dạng gia công, chưa được đưa ra thị trường nên khó xác định được thiệt hại về mặt thương mại”, luật sư Lê Quang Vinh giải thích.</p><p><span class='reading-para-num'>[2]</span> Trên môi trường số, con đường trở nên gập ghềnh hơn rất nhiều, ngay từ những bước đầu tiên như lập vi bằng. Thông thường, nếu một người phát hiện ra có đối tượng đang thực hiện các hành vi xâm phạm quyền đối với tác phẩm của mình, bước đầu tiên họ cần làm là thu thập các tài liệu, chứng cứ cần thiết, sau đó nộp đơn yêu cầu xử lý lên các cơ quan có thẩm quyền (bao gồm tòa án, thanh tra, quản lý thị trường, hải quan, công an, ủy ban nhân dân các cấp có thẩm quyền xử lý hành vi xâm phạm quyền sở hữu trí tuệ). Các tài liệu này sẽ dùng để lập vi bằng, làm căn cứ để giải quyết tranh chấp, yêu cầu chấm dứt hành vi vi phạm hoặc bồi thường thiệt hại... Tính linh hoạt của internet khiến việc thu thập chứng cứ trở thành một bài toán khó. “Quá trình lập vi bằng rất tốn kém thời gian và nguồn lực, đặc biệt là trên môi trường số, các bên vi phạm có thể nhanh chóng xóa dấu vết và lẩn trốn”, ông Hoàng Đình Chung, Giám đốc Trung tâm Bản quyền số nhận định.</p><p><span class='reading-para-num'>[3]</span> Chẳng hạn để khởi tố hình sự trang web phim lậu nổi tiếng PM.net vào năm 2021, Văn phòng Luật Phan Law phải thu thập chứng cứ từ năm 2014 dưới sự ủy quyền từ các bên sở hữu quyền phân phối phim. Đến năm năm sau, họ mới hoàn thiện và gửi toàn bộ tài liệu chứng cứ vi phạm của PM.net, đề nghị cơ quan điều tra vào cuộc. Đã hai năm trôi qua kể từ khi có quyết định khởi tố, nhưng PM.net vẫn tồn tại. “Chúng tôi sử dụng đủ kiểu ngăn chặn tấn công, thậm chí Cục Điều tra Liên bang Mỹ FBI, ICANN và nhiều tổ chức quốc tế khác cũng vào cuộc, nhưng PM.net vẫn ‘lẩn trốn’ rất nhanh, dù khi họ đổi tên miền mới, gần như tất cả mọi người đều biết”, luật sư Phan Vũ Tuấn cho biết.</p><p><span class='reading-para-num'>[4]</span> Ngoài thay đổi tên miền thường xuyên, các đối tượng xâm phạm còn ứng dụng nhiều kỹ thuật “lẩn trốn” khác như đường dẫn gián tiếp (redirect), thay đổi máy chủ hoặc sử dụng máy chủ ảo có cơ chế thay đổi địa chỉ IP (Cloudflare), chặn IP truy cập đối với quốc gia Việt Nam để tránh sự theo dõi của các cơ quan chức năng. “Do vậy, nhiều đối tượng tại Việt Nam đã từng bị cơ quan chức năng xử lý vi phạm hành chính liên quan đến hành vi xâm phạm quyền tác giả, quyền liên quan nói riêng và quyền sở hữu trí tuệ nói chung vẫn có xu hướng tái phạm trên các website, ứng dụng di động tại thị trường quốc tế nhưng chủ động chặn IP truy cập từ người dùng Việt Nam”, Thiếu tá Lê Hồng Giang cho biết.</p><p><span class='reading-para-num'>[5]</span> Một trong những yếu tố quan trọng nhất để hạn chế được xâm phạm trên môi trường số là truy dấu (tracking) được hành vi xâm phạm. Hiểu một cách đơn giản là “phải tìm ra hành vi xâm phạm bắt nguồn từ đâu thì tắt ở đó. Để làm được điều đó thì chúng ta phải cá nhân hóa bất cứ nội dung nào đưa lên internet, như chúng tôi đang dùng công nghệ finger printing chống việc đăng tải trái phép các trận bóng đá. Khi các bạn xem bóng đá sẽ thấy có dòng chữ nhỏ chạy trên màn hình, giúp chúng tôi truy vết nếu có người quay lén”, theo luật sư Phan Vũ Tuấn.</p><p><span class='reading-para-num'>[6]</span> Tuy nhiên, những công nghệ bảo vệ bản quyền như trên đang bị bỏ lại đằng sau trong cuộc đua với mánh lới xâm phạm. “Mỗi lần chúng ta chế ra một giải pháp gì đó chống xâm phạm thì ngay lập tức, họ sẽ chế ra một thứ ngược lại”, luật sư Phan Vũ Tuấn nói. “Để chống lại công nghệ finger printing, những người xâm phạm lại áp dụng công nghệ AI để nhận diện kí tự và che khuất dòng chữ đó. Hoặc khi chúng tôi áp dụng công nghệ so sánh các màn hình với nhau để phát hiện ra đối tượng xâm phạm, họ tìm cách cắt bớt màn hình lại, hoặc chèn hình vào để bớt giống, nhưng chúng tôi vẫn so được. Vậy nên họ tìm cách lật ngược hình từ trái qua phải, và chế ra một cái hộp có gương để xem qua đó cho xuôi lại”.</p><p><span class='reading-para-num'>[7]</span> Xâm phạm bản quyền là chuyện không mới nhưng chưa bao giờ mất đi tính thời sự ở Việt Nam. Môi trường kỹ thuật số ngày càng phát triển, mở ra nhiều thách thức trong vấn đề bảo vệ bản quyền, đòi hỏi các nhà phát triển công nghệ phải liên tục nghiên cứu các giải pháp bảo vệ bản quyền mới.</p><p>(Theo Thanh An, Báo Khoa học và Phát Triển, #1237, số 17/2023)</p></div>Câu 1. Mục đích chính của bài viết là gì?",
  "options": [
   "A. Các kỹ thuật xâm phạm bản quyền phổ biến trong thời đại số.",
   "B. Những khó khăn trong việc phát hiện và xử lý xâm phạm bản quyền.",
   "C. Quy trình pháp lý để xác định quyền sở hữu và xử lý xâm phạm bản quyền.",
   "D. Tầm quan trọng của việc thu thập bằng chứng khi xử lý xâm phạm bản quyền."
  ],
  "correctAnswer": "B",
  "explanation": "Bài viết mở đầu bằng nhận định quá trình từ phát hiện đối tượng xâm phạm đến trừng phạt là “một quãng đường dài” [1], rồi lần lượt kể khó khăn lập vi bằng trên môi trường số [2], vụ PM.net kéo dài nhiều năm vẫn tồn tại [3], các kỹ thuật lẩn trốn [4] và cuộc đua công nghệ chống xâm phạm [5], [6].\nA chỉ là một phần ở đoạn [4], C và D chỉ ứng với đoạn [2].\nMục đích chính là nêu những khó khăn trong việc phát hiện và xử lý xâm phạm bản quyền.\nĐáp án B.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_06",
  "sourceQuestionIndex": 1
 },
 {
  "id": 916042,
  "type": "multiple_choice",
  "content": "Câu 2. Theo đoạn [1], cơ sở gia công H.T bị kết tội vi phạm bản quyền và phải bồi thường thiệt hại cho công ty T.V – F.N. Đúng hay sai?",
  "options": [
   "A. Đúng.",
   "B. Sai"
  ],
  "correctAnswer": "B",
  "explanation": "Đoạn [1] kể Công ty Văn hóa sáng tạo T.V-F.N kiện cơ sở gia công H.T giai đoạn 2011-2014, cơ quan chức năng thu giữ gần 10.000 cuốn sách lậu, “nhưng kết quả là T.V-F.N vẫn bị thua kiện”.\nVì chưa xác định được chủ đơn hàng và chưa xác định được thiệt hại thương mại nên chưa thể luận tội; cơ sở H.T không bị kết tội hay bồi thường.\nĐáp án B. Sai.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_06",
  "sourceQuestionIndex": 2
 },
 {
  "id": 916043,
  "type": "drag_drop",
  "content": "Câu 3. Kéo thả cụm từ phù hợp vào chỗ trống để hoàn thành thông tin về đoạn 1:<br>Vụ kiện giữa Công ty T.V – F.N và một cơ sở gia công in ấn cho thấy việc [1] và xử lý xâm phạm bản quyền là một quá trình dài và phức tạp, đặc biệt là khi cơ quan chức năng chưa [2] được chủ sở hữu và thiệt hại thương mại.",
  "choices": [
   "xác định",
   "khám xét",
   "bắt giữ",
   "phát hiện"
  ],
  "correctAnswer": [
   "phát hiện",
   "xác định"
  ],
  "explanation": "Ô [1]: đoạn [1] mở đầu bằng “Quá trình phát hiện ra đối tượng xâm phạm bản quyền cho đến khi áp dụng thành công biện pháp trừng phạt luôn là một quãng đường dài”, nên điền “phát hiện”.\nÔ [2]: luật sư Lê Quang Vinh giải thích cơ quan điều tra “chưa xác định được ai là chủ thì chưa thể luận tội được” và khó xác định thiệt hại thương mại, nên điền “xác định”.\n“Khám xét” và “bắt giữ” không khớp với hai vị trí này.\nThứ tự điền: phát hiện; xác định.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_06",
  "sourceQuestionIndex": 3
 },
 {
  "id": 916044,
  "type": "fill_blank",
  "content": "Câu 4. Điền một cụm từ không quá ba tiếng trong đoạn [2] vào chỗ trống:<br>Quá trình phát hiện và xử lý các vụ việc xâm phạm bản quyền hiện nay gặp nhiều khó khăn do ___ của môi trường số.",
  "correctAnswer": "tính linh hoạt",
  "explanation": "Đoạn [2] viết: “Tính linh hoạt của internet khiến việc thu thập chứng cứ trở thành một bài toán khó”, các bên vi phạm có thể nhanh chóng xóa dấu vết và lẩn trốn.\nCụm từ ba tiếng lấy nguyên văn từ đoạn [2] là “tính linh hoạt”.\nĐáp án: tính linh hoạt.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_06",
  "sourceQuestionIndex": 4
 },
 {
  "id": 916045,
  "type": "multiple_choice",
  "content": "Câu 5. Theo đoạn [2], nhận định nào sau đây là KHÔNG chính xác về việc thu thập chứng cứ xâm phạm bản quyền?",
  "options": [
   "A. Quá trình thu thập chứng cứ tốn nhiều thời gian và nguồn lực.",
   "B. Trong môi trường kỹ thuật số, việc thu thập chứng cứ khó khăn hơn.",
   "C. Internet giúp cho việc truy vết và phát hiện vi phạm dễ dàng hơn.",
   "D. Chứng cứ thu thập dùng để giải quyết tranh chấp, yêu cầu bồi thường."
  ],
  "correctAnswer": "C",
  "explanation": "A đúng: đoạn [2] trích ông Hoàng Đình Chung nói lập vi bằng “rất tốn kém thời gian và nguồn lực”.\nB đúng: đoạn [2] nói trên môi trường số con đường gập ghềnh hơn rất nhiều, tính linh hoạt của internet khiến thu thập chứng cứ thành bài toán khó.\nD đúng: đoạn [2] nói tài liệu chứng cứ dùng để lập vi bằng, làm căn cứ giải quyết tranh chấp, yêu cầu chấm dứt vi phạm hoặc bồi thường thiệt hại.\nC không chính xác vì ngược với văn bản: internet khiến bên vi phạm dễ xóa dấu vết, lẩn trốn, việc truy vết khó hơn chứ không dễ hơn.\nĐáp án C.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_06",
  "sourceQuestionIndex": 5
 },
 {
  "id": 916046,
  "type": "multiple_select",
  "content": "Câu 6. Theo đoạn [3], Văn phòng Luật Phan Law đã tiến hành hoạt động nào sau đây để khởi tố trang web PM.net? Chọn hai đáp án đúng:",
  "options": [
   "A. Gửi các tài liệu chứng cứ vi phạm cho cơ quan điều tra.",
   "B. Thu thập bằng chứng từ dữ liệu người sử dụng của trang web.",
   "C. Thu thập bằng chứng dưới sự uỷ quyền của chủ sở hữu bản quyền.",
   "D. Đề nghị các tổ chức quốc tế hỗ trợ quá trình khởi tố các vi phạm."
  ],
  "correctAnswer": [
   "A",
   "C"
  ],
  "explanation": "Đoạn [3]: Văn phòng Luật Phan Law “thu thập chứng cứ từ năm 2014 dưới sự ủy quyền từ các bên sở hữu quyền phân phối phim”, nên C đúng.\nCũng đoạn [3]: năm năm sau họ “hoàn thiện và gửi toàn bộ tài liệu chứng cứ vi phạm của PM.net, đề nghị cơ quan điều tra vào cuộc”, nên A đúng.\nB không được nhắc tới; D sai vì FBI, ICANN và các tổ chức quốc tế vào cuộc ngăn chặn tấn công sau khi đã khởi tố, không phải do Phan Law đề nghị hỗ trợ khởi tố.\nĐáp án A, C.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_06",
  "sourceQuestionIndex": 6
 },
 {
  "id": 916047,
  "type": "multiple_select",
  "content": "Câu 7. Theo thiếu tá Lê Hồng Giang, nhận định nào sau đây về hoạt động né tránh phát hiện và xử lý xâm phạm bản quyền là chính xác? Chọn hai đáp án đúng.",
  "options": [
   "A. Website và ứng dụng quốc tế ít được giám sát và kiểm duyệt, nên nội dung xâm phạm có thể được đăng tải dễ dàng.",
   "B. Nhiều đối tượng đăng tải nội dung xâm phạm bản quyền trên website, ứng dụng quốc tế nhưng chặn truy cập từ Việt Nam.",
   "C. Các đối tượng xâm phạm bản quyền sử dụng nhiều kỹ thuật để trốn tránh sự giám sát của cơ quan chức năng.",
   "D. Việt Nam chặn IP truy cập các website, ứng dụng trong nước chứa nội dung xâm phạm bản quyền."
  ],
  "correctAnswer": [
   "B",
   "C"
  ],
  "explanation": "B đúng: đoạn [4] trích Thiếu tá Lê Hồng Giang nói nhiều đối tượng tái phạm trên website, ứng dụng di động tại thị trường quốc tế nhưng chủ động chặn IP truy cập từ người dùng Việt Nam.\nC đúng: đoạn [4] liệt kê nhiều kỹ thuật “lẩn trốn” như đổi tên miền, đường dẫn gián tiếp, thay đổi máy chủ, máy chủ ảo đổi IP, chặn IP để tránh sự theo dõi của cơ quan chức năng.\nA không được nêu trong văn bản; D sai vì chính các đối tượng xâm phạm chặn IP từ Việt Nam, không phải Việt Nam chặn IP.\nĐáp án B, C.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_06",
  "sourceQuestionIndex": 7
 },
 {
  "id": 916048,
  "type": "fill_blank",
  "content": "Câu 8. Điền một cụm từ không quá hai tiếng trong đoạn [4] vào chỗ trống:<br>Mặc dù cơ quan chức năng ở Việt Nam đã có biện pháp xử lý các hành vi xâm phạm quyền tác giả, nhiều đối tượng vẫn ___ trên các nền tảng số ở nước ngoài.",
  "correctAnswer": "tái phạm",
  "explanation": "Đoạn [4] trích Thiếu tá Lê Hồng Giang: nhiều đối tượng đã bị xử lý vi phạm hành chính “vẫn có xu hướng tái phạm trên các website, ứng dụng di động tại thị trường quốc tế”.\nCụm từ hai tiếng lấy nguyên văn từ đoạn [4] là “tái phạm”.\nĐáp án: tái phạm.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_06",
  "sourceQuestionIndex": 8
 },
 {
  "id": 916049,
  "type": "true_false",
  "content": "Câu 9. Theo đoạn [5] và [6], quá trình ngăn chặn vi phạm bản quyền đang được áp dụng có những đặc điểm nào? Các nhận định sau ĐÚNG hay SAI?",
  "options": [],
  "propositions": [
   "1. Truy dấu hành vi xâm phạm là yếu tố quan trọng để hạn chế xâm phạm trên môi trường số.",
   "2. Cá nhân hóa nội dung đưa lên internet là phương tiện duy nhất để truy dấu hành vi xâm phạm.",
   "3. Các công nghệ bảo vệ bản quyền đang gặp khó khăn trong việc chống lại các mánh lới xâm phạm.",
   "4. Chỉ có công nghệ finger printing được sử dụng để ngăn chặn đăng tải trái phép các trận bóng đá."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false",
   "2": "true",
   "3": "false"
  },
  "explanation": "1. Đúng: đoạn [5] nói truy dấu được hành vi xâm phạm là “một trong những yếu tố quan trọng nhất” để hạn chế xâm phạm trên môi trường số.\n2. Sai: đoạn [5] đưa cá nhân hóa nội dung và finger printing như một cách truy dấu, đoạn [6] còn nhắc công nghệ so sánh các màn hình; văn bản không nói đó là phương tiện duy nhất.\n3. Đúng: đoạn [6] nói công nghệ bảo vệ bản quyền “đang bị bỏ lại đằng sau trong cuộc đua với mánh lới xâm phạm”.\n4. Sai: finger printing là ví dụ được nêu ở đoạn [5], nhưng từ “chỉ có” là tuyệt đối hoá; đoạn [6] cho thấy còn các giải pháp khác như so sánh màn hình để phát hiện xâm phạm.\nVậy nhận định 1 và 3 đúng, nhận định 2 và 4 sai.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_06",
  "sourceQuestionIndex": 9
 },
 {
  "id": 916050,
  "type": "fill_blank",
  "content": "Câu 10. Điền một cụm từ không quá hai tiếng trong đoạn [7] vào chỗ trống:<br>Việc bảo vệ bản quyền trong sự phát triển của môi trường kỹ thuật số là ___ cho các nhà phát triển công nghệ tiếp tục nghiên cứu.",
  "correctAnswer": "thách thức",
  "explanation": "Đoạn [7]: môi trường kỹ thuật số phát triển “mở ra nhiều thách thức trong vấn đề bảo vệ bản quyền, đòi hỏi các nhà phát triển công nghệ phải liên tục nghiên cứu các giải pháp bảo vệ bản quyền mới”.\nCụm từ hai tiếng lấy nguyên văn từ đoạn [7] khớp với chỗ trống là “thách thức”.\nĐáp án: thách thức.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_06",
  "sourceQuestionIndex": 10
 },
 {
  "id": 916051,
  "type": "multiple_select",
  "content": "<div class='reading-passage'><div class='reading-intro'>Đọc văn bản sau và trả lời các câu hỏi từ 11 đến 20:</div><div class='reading-title'>Sao sáng lấp lánh</div><p><span class='reading-para-num'>[1]</span> Đó là năm 1972.<br>Tiểu đội trinh sát của tôi được bổ sung một lính mới, rất trẻ, vừa tròn mười tám tuổi.<br>Cậu ta tên là Minh, người Hà Nội. Tuổi trẻ mà, chúng tôi quý nhau ngay như anh em ruột thịt.<br>Một đêm mưa rừng, cánh lính trẻ chúng tôi mắc võng nằm tán gẫu… Tôi lấy tấm hình vợ chưa cưới của mình ra cho đồng đội xem. Đến lượt Minh, cậu ta cầm tấm ảnh trên tay bỗng cười cười cất tiếng:<br>- Vợ chưa cưới của tiểu đội trưởng rất đẹp… Nhưng chưa đẹp bằng người yêu của em.<br>Cả tiểu đội nhao nhao:<br>- Ảnh đâu! … Đưa ra đây xem nào?<br>Minh gãi đầu buồn bã:<br>- Các vị quên à? … Trước khi đi B, cấp trên chẳng thu hết các giấy tờ, các tấm ảnh của người thân rồi còn gì.<br>- Sao mày không cố giấu lấy tấm hình của người yêu?<br>- Ngày đó không biết, nghe lời cấp trên mới ngốc chứ!<br>- Người yêu làm nghề gì?<br>- Học sinh trường múa Việt Nam.<br>- Trời!<br>Tất cả trầm trồ xuýt xoa. Bởi chắc chắn rằng học sinh trường múa phải đẹp hớp hồn.<br>Có tiếng nói lại vang lên:<br>- Tên là gì?<br>- Tên là Hạnh.<br>- Làm quen… Và yêu như thế nào, kể cho bọn tao nghe đi.<br>Minh lại cười cười.<br>- Ờ thì kể. Nhưng cấm mọi người được cười đấy.<br>Rồi cậu ta nhìn vào ngọn lửa bập bùng cất tiếng nói: “Hồi còn đóng quân ở gần Hà Nội, có một hôm, tớ được tranh thủ về thăm nhà. Bước chân lên chuyến xe buýt Cầu Giấy - Bờ Hồ, tớ vô tình đứng sau một cô gái mặc áo hoa. Tò mò muốn xem cô có đẹp không, nên tớ cố len lên. Chưa kịp nhìn đã va phải cô ấy. Cô gái lườm rồi đứng tránh ra. Tớ ngượng quá, ấp úng:<br>- Xin lỗi! … Tôi không có tiền mua vé. Bạn có thể mua giùm tôi được không?<br>Cô gái nhìn nghi ngờ. Anh bán vé tiến lại. Cô lấy tiền mua hai chiếc vé. Rồi đưa cho tớ một chiếc nhưng không nói một lời. Tớ vẫn đứng như trời trồng, thỉnh thoảng lại nhìn trộm…<br>Một cô gái mắt to và sáng lấp lánh như sao. Xe đỗ cạnh Bờ Hồ. Cô gái bước xuống. Không hiểu sao tớ cũng bị bước theo như sắt gặp nam châm. Tớ đi sau cô khoảng mười lăm bước chân. Cô gái rẽ trái, tớ cũng rẽ trái. Cô rẽ phải, tớ cũng rẽ phải. Bỗng cô gái quay lại, cất tiếng:<br>- Anh bộ đội… Tại sao anh lại đi theo em?<br>Tớ cười, gãi đầu, ấp úng:<br>- Tôi… tôi… muốn biết nhà… để trả tiền.<br>Cô gái cười giòn:<br>- Không… không phải trả tiền đâu.<br>Rồi cô chạy vụt vào sau một cái cổng sắt. Mặt tớ đỏ bừng, bước đi như người say rượu.<br>Chiều hôm sau, tớ quay lại để trả tiền vé xe buýt. Gặp cô gái, tớ liều lĩnh mời cô đi xem phim. Cô đã nhận lời… Và chúng tớ yêu nhau…”.</p><p><span class='reading-para-num'>[2]</span> Đêm đó, khi cơn mưa rừng vừa tạnh, những người lính chúng tôi cứ nhìn những vì sao lấp lánh trên bầu trời… mà không ngủ được.<br>Sáu tháng sau, một đêm tháng Mười, tôi và Minh được phái đi trinh sát cảng Cửa Việt.<br>Sau ba tiếng đồng hồ tiếp cận mục tiêu, hai đứa rút ra ngoài. Ba giờ sáng, chúng tôi cố gắng băng ngang qua những đồi cát trắng mênh mông để trở về cứ. Bỗng một loạt pháo dàn từ biển bắn vào. Tôi bò xoài lăn mình trên cát để tránh. Sau loạt đạn, tôi chồm dậy cất tiếng gọi. Không có tiếng trả lời. Tôi vùng dậy chạy ngay đến chỗ Minh. Cậu ta nằm úp sấp. Một mảnh pháo đã cắm vào ổ bụng. Máu trào qua lớp áo. Tôi băng bó rồi cõng Minh đi thật nhanh. Máu từ vết thương trào ra thấm ướt lưng tôi rồi nhiễu xuống cát trắng. Bỗng Minh tỉnh lại thều thào:<br>- Anh! … Để em xuống đi… Em không sống được nữa đâu.<br>Tôi khẽ đặt Minh nằm xuống đồi cát. Minh nhìn tôi, giọng đứt đoạn:<br>- Anh chôn em tại đây… Cố về đơn vị nhanh kẻo trời sáng.<br>Gió biển thổi vù vù. Người Minh lạnh toát. Tôi nắm lấy tay Minh cuống cuồng:<br>- Thế! … Thế! Em có nhắn gì cho Hạnh?<br>Minh cố cười:<br>- Chuyện… chuyện đó em tưởng tượng đấy! Em chưa được cô gái nào yêu cả. Cũng tại em mồ côi cha mẹ nên không còn người thân nào hết…<br>Nước mắt tôi trào ra. Bỗng Minh lại lên tiếng:<br>- Em có một lá thư… ở trong túi áo ngực. Bao giờ hoà bình, anh đem bỏ vào thùng thư hộ em…<br>Một cơn gió thổi đến. Người đồng đội của tôi theo gió ra đi. Tôi sờ túi áo ngực của Minh, thấy một mảnh giấy gấp làm tư. Tôi vội vã bấm đèn pin để đọc. Trong tờ giấy chỉ có mỗi một dòng chữ liêu xiêu: “Hạnh ơi! Anh cô đơn lắm!”. Và kí tên.</p><p><span class='reading-para-num'>[3]</span> Ngày 30 tháng 4 năm 1975, tôi theo đoàn quân ào ạt tiến về giải phóng Sài Gòn.<br>Năm giờ chiều, thành phố tràn ngập cờ hoa. Tôi thẫn thờ ra chợ mua một cái phong bì. Rồi bỏ lá thư bị vương máu vào trong. Bên ngoài bì thư tôi viết: Gửi Hạnh - Học sinh trường múa Việt Nam - Khu Cầu Giấy, Hà Nội.<br>Những người lính trong tiểu đội của tôi tin rằng… Lá thư đó đã đến tay cô gái có đôi mắt như vì sao sáng lấp lánh.<br>Nguyễn Thị Ấm</p><p>(100 truyện ngắn hay cực ngắn, NXB Văn nghệ Thành phố Hồ Chí Minh, 1999)</p></div>Câu 11. Theo đoạn [1], những thông tin nào về nhân vật Minh là đúng?",
  "options": [
   "A. Sinh năm 1972",
   "B. Vừa tròn mười tám tuổi",
   "C. Nhập ngũ tại Cửa Việt",
   "D. Là lính mới gia nhập tiểu đội trinh sát"
  ],
  "correctAnswer": [
   "B",
   "D"
  ],
  "explanation": "Đoạn [1] mở đầu: “Đó là năm 1972. Tiểu đội trinh sát của tôi được bổ sung một lính mới, rất trẻ, vừa tròn mười tám tuổi. Cậu ta tên là Minh, người Hà Nội”.\nB đúng vì Minh vừa tròn mười tám tuổi; D đúng vì Minh là lính mới gia nhập tiểu đội trinh sát.\nA sai vì 1972 là thời điểm câu chuyện, không phải năm sinh của Minh; C sai vì Cửa Việt là nơi Minh đi trinh sát ở đoạn [2], không phải nơi nhập ngũ.\nĐáp án B, D.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_06",
  "sourceQuestionIndex": 11
 },
 {
  "id": 916052,
  "type": "true_false",
  "content": "Câu 12. Trong đoạn [1], thông tin về Hạnh qua lời kể của Minh dưới đây là đúng hay sai?",
  "options": [],
  "propositions": [
   "1. Hạnh là một học sinh của trường múa Việt Nam.",
   "2. Minh và Hạnh gặp nhau lần đầu tại trường múa.",
   "3. Hạnh mua vé xe buýt cho Minh khi họ gặp nhau lần đầu.",
   "4. Minh giữ một tấm hình của Hạnh trong suốt thời gian chiến đấu."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false",
   "2": "true",
   "3": "false"
  },
  "explanation": "1. Đúng theo lời kể của Minh ở đoạn [1]: người yêu của Minh là “Học sinh trường múa Việt Nam”, tên là Hạnh.\n2. Sai: theo lời kể, Minh và Hạnh gặp nhau lần đầu trên chuyến xe buýt Cầu Giấy - Bờ Hồ, không phải tại trường múa.\n3. Đúng: Minh nói không có tiền mua vé, cô gái lấy tiền mua hai chiếc vé rồi đưa cho Minh một chiếc.\n4. Sai: Minh nói trước khi đi B cấp trên đã thu hết giấy tờ, tấm ảnh của người thân nên Minh không có tấm hình nào của Hạnh; đoạn [2] còn cho biết chuyện tình ấy là do Minh tưởng tượng.\nVậy nhận định 1 và 3 đúng, nhận định 2 và 4 sai.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_06",
  "sourceQuestionIndex": 12
 },
 {
  "id": 916053,
  "type": "multiple_choice",
  "content": "Câu 13. Truyện “Sao sáng lấp lánh” chọn bối cảnh cuộc chiến tranh giải phóng miền Nam. Nhận định này đúng hay sai?",
  "options": [
   "A. Đúng",
   "B. Sai"
  ],
  "correctAnswer": "A",
  "explanation": "Truyện diễn ra từ năm 1972, khi Minh cùng tiểu đội trinh sát đi B [1], trinh sát cảng Cửa Việt và hi sinh [2], đến ngày 30 tháng 4 năm 1975 nhân vật “tôi” theo đoàn quân tiến về giải phóng Sài Gòn [3].\nĐó là bối cảnh cuộc chiến tranh giải phóng miền Nam.\nĐáp án A. Đúng.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_06",
  "sourceQuestionIndex": 13
 },
 {
  "id": 916054,
  "type": "drag_drop",
  "content": "Câu 14. Chọn kéo từ ngữ phù hợp vào mỗi chỗ trống để hoàn thành nhận định về chi tiết Minh tưởng tượng ra mối quan hệ với Hạnh.<br>Chi tiết phản ánh sâu sắc tác động của chiến tranh đối với đời sống [1] của con người. Những người lính trẻ như Minh phải tìm cách xoa dịu cảm giác [2] bằng [3] của mình. Chi tiết này cũng cho thấy ngay cả trong hoàn cảnh [4] nhất, con người vẫn luôn tìm kiếm [5] và tình yêu.",
  "choices": [
   "chán nản",
   "tâm hồn",
   "hạnh phúc",
   "cô đơn",
   "ảo giác",
   "trí tưởng tượng",
   "khắc nghiệt",
   "thể chất"
  ],
  "correctAnswer": [
   "tâm hồn",
   "cô đơn",
   "trí tưởng tượng",
   "khắc nghiệt",
   "hạnh phúc"
  ],
  "explanation": "Ô [1]: chi tiết tưởng tượng phản ánh tác động của chiến tranh đối với đời sống tâm hồn, không phải thể chất.\nÔ [2]: Minh mồ côi cha mẹ, không còn người thân, lá thư chỉ có dòng “Hạnh ơi! Anh cô đơn lắm!” [2], nên cảm giác cần xoa dịu là cô đơn.\nÔ [3]: Minh tự thú “chuyện đó em tưởng tượng đấy” [2], nên phương tiện xoa dịu là trí tưởng tượng.\nÔ [4]: hoàn cảnh chiến tranh là khắc nghiệt nhất.\nÔ [5]: con người vẫn tìm kiếm hạnh phúc và tình yêu.\nThứ tự điền: tâm hồn; cô đơn; trí tưởng tượng; khắc nghiệt; hạnh phúc.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_06",
  "sourceQuestionIndex": 14
 },
 {
  "id": 916055,
  "type": "true_false",
  "content": "Câu 15. Những nhận định sau về tính cách của nhân vật Minh là đúng hay sai?",
  "options": [],
  "propositions": [
   "1. Dũng cảm, sẵn sàng hi sinh",
   "2. Ngây thơ, mơ mộng, chân thành",
   "3. Yếu đuối, bạc nhược, dễ tổn thương",
   "4. Luôn vui vẻ và lạc quan",
   "5. Quan tâm, bảo vệ đồng đội"
  ],
  "correctAnswer": {
   "0": "true",
   "1": "true",
   "2": "false",
   "3": "false",
   "4": "true"
  },
  "explanation": "1. Đúng: Minh đi trinh sát cảng Cửa Việt cùng nhân vật “tôi”, khi bị thương nặng vẫn dặn “Anh chôn em tại đây… Cố về đơn vị nhanh kẻo trời sáng” [2].\n2. Đúng: Minh vừa tròn mười tám tuổi, tưởng tượng ra mối tình với Hạnh và chân thành thú nhận trước lúc hi sinh [1], [2].\n3. Sai: Minh cô đơn nhưng không yếu đuối, bạc nhược; cậu vẫn làm nhiệm vụ trinh sát và bình tĩnh dặn dò đồng đội khi sắp hi sinh [2].\n4. Sai: Minh có lúc cười cười kể chuyện nhưng cũng gãi đầu buồn bã [1] và mang nỗi cô đơn sâu sắc [2], không phải luôn vui vẻ, lạc quan.\n5. Đúng: khi bị thương, Minh bảo đồng đội để mình xuống, cố về đơn vị nhanh kẻo trời sáng, tức nghĩ cho sự an toàn của đồng đội [2].\nVậy nhận định 1, 2, 5 đúng; nhận định 3, 4 sai.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_06",
  "sourceQuestionIndex": 15
 },
 {
  "id": 916056,
  "type": "fill_blank",
  "content": "Câu 16. Trong tác phẩm, chi tiết “sao sáng lấp lánh” được nhắc đến ___ lần (không tính tiêu đề)",
  "correctAnswer": "3",
  "explanation": "Hình ảnh sao sáng lấp lánh xuất hiện ba lần trong truyện, không tính tiêu đề.\nLần thứ nhất ở đoạn [1], khi Minh tả cô gái trong câu chuyện tưởng tượng: “Một cô gái mắt to và sáng lấp lánh như sao”.\nLần thứ hai ở đầu đoạn [2]: những người lính “cứ nhìn những vì sao lấp lánh trên bầu trời… mà không ngủ được”.\nLần thứ ba ở đoạn [3]: lá thư được tin là đã đến tay “cô gái có đôi mắt như vì sao sáng lấp lánh”.\nĐáp án: 3.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_06",
  "sourceQuestionIndex": 16
 },
 {
  "id": 916057,
  "type": "multiple_select",
  "content": "Câu 17. Chi tiết nhân vật “tôi” quyết định gửi lá thư mà Minh đã để lại có ý nghĩa gì? Chọn hai đáp án đúng.",
  "options": [
   "A. Thể hiện lòng biết ơn, tôn trọng đối với người đã khuất",
   "B. Bộc lộ sự dằn vặt của nhân vật “tôi” vì không thể cứu Minh",
   "C. Phản ánh mong muốn quay trở lại quá khứ và thay đổi nó",
   "D. Nhấn mạnh giá trị của tình đồng đội và trách nhiệm với hiện tại"
  ],
  "correctAnswer": [
   "A",
   "D"
  ],
  "explanation": "Đoạn [2]: trước lúc hi sinh, Minh nhờ “Bao giờ hoà bình, anh đem bỏ vào thùng thư hộ em…”. Đoạn [3]: ngày 30 tháng 4 năm 1975, nhân vật “tôi” mua phong bì, bỏ lá thư vương máu vào và gửi cho Hạnh, thực hiện lời hứa với đồng đội đã khuất.\nA đúng vì hành động thể hiện sự trân trọng, biết ơn đối với người đã khuất.\nD đúng vì chi tiết nhấn mạnh tình đồng đội và trách nhiệm thực hiện lời hứa trong hiện tại hoà bình.\nB và C không có căn cứ trong văn bản: nhân vật “tôi” không dằn vặt vì không cứu được Minh, cũng không mong quay lại quá khứ.\nĐáp án A, D.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_06",
  "sourceQuestionIndex": 17
 },
 {
  "id": 916058,
  "type": "true_false",
  "content": "Câu 18. Dưới đây là những nhận định về nội dung của truyện “Sao sáng lấp lánh”. Mỗi nhận định đúng hay sai?",
  "options": [],
  "propositions": [
   "1. Truyện phản ánh góc khuất tâm hồn người lính trong chiến tranh.",
   "2. Truyện thể hiện tình đồng đội gắn bó sâu sắc giữa những người lính.",
   "3. Truyện khẳng định tình yêu cá nhân vượt lên trên tất cả giá trị khác.",
   "4. Truyện tố cáo chiến tranh tàn khốc, thể hiện khát vọng hoà bình.",
   "5. Truyện nhấn mạnh vai trò của trí tưởng tượng trong nghệ thuật."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "true",
   "2": "false",
   "3": "true",
   "4": "false"
  },
  "explanation": "1. Đúng: truyện hé mở nỗi cô đơn, khát khao yêu thương thầm kín của người lính trẻ Minh qua mối tình tưởng tượng [1], [2].\n2. Đúng: đồng đội quý nhau như anh em ruột thịt, nhân vật “tôi” cõng Minh, giữ và gửi lá thư của Minh sau hoà bình [1], [2], [3].\n3. Sai: tình yêu của Minh chỉ là tưởng tượng để xoa dịu cô đơn, truyện không khẳng định tình yêu cá nhân vượt lên trên tất cả giá trị khác.\n4. Đúng: cái chết của Minh vì mảnh pháo và lời dặn “Bao giờ hoà bình…” tố cáo chiến tranh tàn khốc, thể hiện khát vọng hoà bình [2].\n5. Sai: trí tưởng tượng trong truyện là chỗ dựa tinh thần của người lính, không phải vai trò của trí tưởng tượng trong nghệ thuật.\nVậy nhận định 1, 2, 4 đúng; nhận định 3, 5 sai.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_06",
  "sourceQuestionIndex": 18
 },
 {
  "id": 916059,
  "type": "drag_drop",
  "content": "Câu 19. Chọn kéo từ ngữ phù hợp thả mỗi chỗ trống trong nhận định sau:<br>Các nhân vật trong truyện, đặc biệt là nhân vật Minh, được miêu tả với góc nhìn [1], đặc biệt khắc hoạ sâu sắc ở phương diện [2]. Cấu trúc thời gian kể chuyện [3], kết hợp quá khứ và hiện tại. Các nhân vật vừa là các [4] với câu chuyện và số phận của mình, vừa là đại diện thế hệ [5] thời kì chống Mĩ cứu nước.",
  "choices": [
   "thanh niên",
   "tâm lí",
   "đa chiều",
   "lồng ghép",
   "tuyến tính",
   "cá nhân",
   "tương hợp",
   "văn nghệ sĩ"
  ],
  "correctAnswer": [
   "đa chiều",
   "tâm lí",
   "lồng ghép",
   "cá nhân",
   "thanh niên"
  ],
  "explanation": "Ô [1] và [2]: Minh được khắc hoạ nhiều mặt, sâu nhất ở phương diện tâm lí (cô đơn, mơ mộng, tưởng tượng ra mối tình), nên điền “đa chiều” và “tâm lí”.\nÔ [3]: truyện lồng câu chuyện Minh kể về quá khứ trong hiện tại đêm mưa rừng [1], rồi nối tới sáu tháng sau [2] và năm 1975 [3], nên cấu trúc thời gian là “lồng ghép”, kết hợp quá khứ và hiện tại.\nÔ [4]: mỗi nhân vật là một cá nhân với câu chuyện và số phận riêng.\nÔ [5]: họ đại diện cho thế hệ thanh niên thời kì chống Mĩ cứu nước.\nThứ tự điền: đa chiều; tâm lí; lồng ghép; cá nhân; thanh niên.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_06",
  "sourceQuestionIndex": 19
 },
 {
  "id": 916060,
  "type": "multiple_choice",
  "content": "Câu 20. Dòng nào nêu đúng về ý nghĩa của biểu tượng “sao sáng lấp lánh” trong tác phẩm?",
  "options": [
   "A. Sự mong manh và tạm bợ của cuộc sống",
   "B. Nỗi cô đơn, xa cách giữa con người trong chiến tranh",
   "C. Tính vĩnh cửu của tình bạn trong chiến đấu",
   "D. Niềm hi vọng và ước mơ về tình yêu và hòa bình"
  ],
  "correctAnswer": "D",
  "explanation": "Biểu tượng sao sáng lấp lánh gắn với đôi mắt cô gái trong mối tình tưởng tượng của Minh [1], những vì sao trên bầu trời đêm mưa rừng [2] và niềm tin lá thư đã đến tay cô gái có đôi mắt như vì sao sáng lấp lánh sau ngày giải phóng [3].\nHình ảnh ấy nâng đỡ khát khao yêu thương của người lính trẻ và còn sáng lên trong hoà bình, nên biểu tượng cho niềm hi vọng và ước mơ về tình yêu và hòa bình.\nB là chủ đề của truyện nhưng không phải ý nghĩa của biểu tượng; A và C không có căn cứ trực tiếp.\nĐáp án D.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_06",
  "sourceQuestionIndex": 20
 },
 {
  "id": 916061,
  "type": "multiple_choice",
  "content": "<div class='p-4 mb-5 bg-slate-50 border-l-4 border-purple-500 rounded-r-xl text-sm text-gray-700 leading-relaxed'><b>Đọc văn bản sau và trả lời các câu hỏi từ 1 đến 5:</b><br>Bảng 1 liệt kê tên, công thức hóa học, khối lượng phân tử (khối lượng của 1 phân tử tính theo đơn vị khối lượng nguyên tử, amu) và nhiệt độ sôi ở áp suất khí quyển của các hợp chất khác nhau. Hợp chất đầu tiên chỉ chứa 2 nguyên tố là carbon (C) and hydrogen (H). Các hợp chất khác bao gồm carbon (C), hydrogen (H) và fluorine (F) hoặc chlorine (Cl) hoặc bromine (Br) hoặc iodine (I). Các nguyên tố F, Cl, Br và I thuộc nhóm halogen.<br><i>Bảng 1. Công thức phân tử, khối lượng phân tử và nhiệt độ sôi của một số hợp chất</i><table class='w-full text-center border-collapse border border-gray-300 mt-2 mb-3 text-xs bg-white'><tr><th class='border border-gray-300 p-1.5'>Tên hợp chất</th><th class='border border-gray-300 p-1.5'>Công thức phân tử</th><th class='border border-gray-300 p-1.5'>Khối lượng phân tử (amu)</th><th class='border border-gray-300 p-1.5'>Nhiệt độ sôi (°C)</th></tr><tr><td class='border border-gray-300 p-1.5'>Methane</td><td class='border border-gray-300 p-1.5'>$\\text{CH}_4$</td><td class='border border-gray-300 p-1.5'>16</td><td class='border border-gray-300 p-1.5'>–162</td></tr><tr><td class='border border-gray-300 p-1.5'>Fluoromethane</td><td class='border border-gray-300 p-1.5'>$\\text{CH}_3\\text{F}$</td><td class='border border-gray-300 p-1.5'>34</td><td class='border border-gray-300 p-1.5'>–78</td></tr><tr><td class='border border-gray-300 p-1.5'>Difluoromethane</td><td class='border border-gray-300 p-1.5'>$\\text{CH}_2\\text{F}_2$</td><td class='border border-gray-300 p-1.5'>52</td><td class='border border-gray-300 p-1.5'>–52</td></tr><tr><td class='border border-gray-300 p-1.5'>Trifluoromethane</td><td class='border border-gray-300 p-1.5'>$\\text{CHF}_3$</td><td class='border border-gray-300 p-1.5'>70</td><td class='border border-gray-300 p-1.5'>–82</td></tr><tr><td class='border border-gray-300 p-1.5'>Chloromethane</td><td class='border border-gray-300 p-1.5'>$\\text{CH}_3\\text{Cl}$</td><td class='border border-gray-300 p-1.5'>51</td><td class='border border-gray-300 p-1.5'>–24</td></tr><tr><td class='border border-gray-300 p-1.5'>Dichloromethane</td><td class='border border-gray-300 p-1.5'>$\\text{CH}_2\\text{Cl}_2$</td><td class='border border-gray-300 p-1.5'>85</td><td class='border border-gray-300 p-1.5'>40</td></tr><tr><td class='border border-gray-300 p-1.5'>Trichloromethane</td><td class='border border-gray-300 p-1.5'>$\\text{CHCl}_3$</td><td class='border border-gray-300 p-1.5'>119</td><td class='border border-gray-300 p-1.5'>61</td></tr><tr><td class='border border-gray-300 p-1.5'>Bromomethane</td><td class='border border-gray-300 p-1.5'>$\\text{CH}_3\\text{Br}$</td><td class='border border-gray-300 p-1.5'>95</td><td class='border border-gray-300 p-1.5'>4</td></tr><tr><td class='border border-gray-300 p-1.5'>Dibromomethane</td><td class='border border-gray-300 p-1.5'>$\\text{CH}_2\\text{Br}_2$</td><td class='border border-gray-300 p-1.5'>174</td><td class='border border-gray-300 p-1.5'>97</td></tr><tr><td class='border border-gray-300 p-1.5'>Tribromomethane</td><td class='border border-gray-300 p-1.5'>$\\text{CHBr}_3$</td><td class='border border-gray-300 p-1.5'>253</td><td class='border border-gray-300 p-1.5'>149</td></tr><tr><td class='border border-gray-300 p-1.5'>Iodomethane</td><td class='border border-gray-300 p-1.5'>$\\text{CH}_3\\text{I}$</td><td class='border border-gray-300 p-1.5'>142</td><td class='border border-gray-300 p-1.5'>42</td></tr><tr><td class='border border-gray-300 p-1.5'>Diiodomethane</td><td class='border border-gray-300 p-1.5'>$\\text{CH}_2\\text{I}_2$</td><td class='border border-gray-300 p-1.5'>268</td><td class='border border-gray-300 p-1.5'>182</td></tr><tr><td class='border border-gray-300 p-1.5'>Triiodomethane</td><td class='border border-gray-300 p-1.5'>$\\text{CHI}_3$</td><td class='border border-gray-300 p-1.5'>394</td><td class='border border-gray-300 p-1.5'>218</td></tr></table><i>(Số liệu theo W. M. Haynes trong “CRC Handbook of Chemistry and Physics”)</i><br>Hình 1 biểu diễn nhiệt độ sôi so với khối lượng phân tử cho 3 nhóm hợp chất (Nhóm 1-3). Mỗi hợp chất trong mỗi nhóm bao gồm C và 1 hoặc nhiều nguyên tử halogen.<img src='file/vlcma-kh06-cau01.png' class='mt-3 mb-3 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><i>Hình 1. Mối quan hệ giữa nhiệt độ sôi và khối lượng phân tử của 3 nhóm hợp chất</i><br><i>(Số liệu theo Michael Laing, “Boiling Points of the Family of Small Molecules, $\\text{CH}_w\\text{F}_x\\text{Cl}_y\\text{Br}_z$: How Are They Related to Molecular Mass?”, 2001 trên American Chemical Society)</i></div>Phát biểu sau đúng hay sai?<br>Diiodomethane có nhiệt độ sôi là $268^\\circ\\text{C}$.",
  "options": [
   "A. Đúng",
   "B. Sai"
  ],
  "correctAnswer": "B",
  "explanation": "Tra Bảng 1, diiodomethane ($\\text{CH}_2\\text{I}_2$) có khối lượng phân tử là 268 amu.\nNhiệt độ sôi của diiodomethane là $182^\\circ\\text{C}$, không phải $268^\\circ\\text{C}$ (268 là khối lượng phân tử).\nKết luận: Chọn B (Sai).",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_06",
  "sourceQuestionIndex": 1
 },
 {
  "id": 916062,
  "type": "true_false",
  "content": "Các phát biểu sau đây đúng hay sai?",
  "options": [],
  "propositions": [
   "1) Khối lượng phân tử của hợp chất có nhiệt độ sôi $80^\\circ\\text{C}$ là 150 amu.",
   "2) Trong số các hợp chất sau: iodomethane, bromomethane, trichloromethane, diiodomethane. Khối lượng phân tử của dichlorodifluoromethane gần nhất với khối lượng phân tử của dibromomethane.",
   "3) Hợp chất có nhiệt độ sôi $190^\\circ\\text{C}$ có khối lượng phân tử lớn hơn hợp chất có nhiệt độ sôi $-30^\\circ\\text{C}$."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false",
   "2": "true"
  },
  "explanation": "1) Đúng: trên Hình 1, tại nhiệt độ sôi khoảng $80^\\circ\\text{C}$ (gần điểm $\\text{CCl}_4$), khối lượng phân tử đọc được xấp xỉ 150 amu.\n2) Sai: dichlorodifluoromethane là $\\text{CF}_2\\text{Cl}_2$, khối lượng phân tử khoảng $12+2\\times19+2\\times35{,}5=121$ amu; trong các chất đã liệt kê, trichloromethane (119 amu) mới gần nhất, còn dibromomethane là 174 amu.\n3) Đúng: theo Bảng 1 và Hình 1, hợp chất sôi ở $190^\\circ\\text{C}$ có khối lượng phân tử lớn (trên 250 amu), lớn hơn hẳn hợp chất sôi ở $-30^\\circ\\text{C}$ (khối lượng phân tử nhỏ hơn nhiều).\nKết luận: 1) Đúng; 2) Sai; 3) Đúng.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_06",
  "sourceQuestionIndex": 2
 },
 {
  "id": 916063,
  "type": "multiple_choice",
  "content": "Hợp chất $\\text{CH}_2\\text{Cl}_2$ có tên gọi là",
  "options": [
   "A. Difluoromethane.",
   "B. Chloromethane.",
   "C. Dichloromethane.",
   "D. Diiodomethane."
  ],
  "correctAnswer": "C",
  "explanation": "Tra Bảng 1, công thức $\\text{CH}_2\\text{Cl}_2$ ứng với tên dichloromethane.\nKết luận: Chọn C.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_06",
  "sourceQuestionIndex": 3
 },
 {
  "id": 916064,
  "type": "multiple_choice",
  "content": "Khối lượng phân tử của trifluoromethane là",
  "options": [
   "A. 253 amu.",
   "B. 119 amu.",
   "C. 70 amu.",
   "D. 394 amu."
  ],
  "correctAnswer": "C",
  "explanation": "Tra Bảng 1, trifluoromethane ($\\text{CHF}_3$) có khối lượng phân tử 70 amu.\nKết luận: Chọn C.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_06",
  "sourceQuestionIndex": 4
 },
 {
  "id": 916065,
  "type": "multiple_choice",
  "content": "Theo Bảng 1, mối quan hệ giữa khối lượng phân tử và nhiệt độ sôi giữa các hợp chất $\\text{CHCl}_3$, $\\text{CHBr}_3$ và $\\text{CHI}_3$, được biểu diễn tốt nhất bằng đồ thị nào sau đây?<img src='file/vlcma-kh06-cau05.png' class='mt-3 mb-3 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'>",
  "options": [
   "A. Đồ thị A.",
   "B. Đồ thị B.",
   "C. Đồ thị C.",
   "D. Đồ thị D."
  ],
  "correctAnswer": "A",
  "explanation": "Từ Bảng 1: $\\text{CHCl}_3$ có khối lượng phân tử 119 amu, nhiệt độ sôi $61^\\circ\\text{C}$.\n$\\text{CHBr}_3$ có khối lượng phân tử 253 amu, nhiệt độ sôi $149^\\circ\\text{C}$.\n$\\text{CHI}_3$ có khối lượng phân tử 394 amu, nhiệt độ sôi $218^\\circ\\text{C}$.\nKhối lượng phân tử tăng thì nhiệt độ sôi tăng đều, đồ thị đi lên từ trái sang phải, đó là đồ thị A.\nKết luận: Chọn A.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_06",
  "sourceQuestionIndex": 5
 },
 {
  "id": 916066,
  "type": "fill_blank",
  "content": "<div class='p-4 mb-5 bg-slate-50 border-l-4 border-purple-500 rounded-r-xl text-sm text-gray-700 leading-relaxed'><b>Đọc văn bản sau và trả lời các câu hỏi từ 6 đến 10:</b><br>Hệ Mặt Trời gồm một ngôi sao (Mặt Trời), 8 hành tinh, 5 hành tinh lùn, ít nhất 290 mặt trăng, hơn 1,3 triệu thiên thạch, và khoảng 3900 sao chổi. Chuyển động của các hành tinh và các thiên thể khác trong hệ Mặt Trời đều chịu tác dụng của lực hấp dẫn. Độ lớn của lực hấp dẫn phụ thuộc vào khối lượng của các vật và khoảng cách giữa chúng. Khoảng cách giữa các hành tinh càng nhỏ thì lực hấp dẫn giữa chúng càng lớn.<br>Bảng 1 cho biết thông tin của một số hành tinh trong hệ Mặt Trời.<br><i>Bảng 1. Thông số của một số hành tinh trong hệ Mặt Trời</i><table class='w-full text-center border-collapse border border-gray-300 mt-2 mb-3 text-xs bg-white'><tr><th class='border border-gray-300 p-1.5'></th><th class='border border-gray-300 p-1.5'>Thuỷ Tinh</th><th class='border border-gray-300 p-1.5'>Kim Tinh</th><th class='border border-gray-300 p-1.5'>Trái Đất</th><th class='border border-gray-300 p-1.5'>Hoả Tinh</th><th class='border border-gray-300 p-1.5'>Mộc Tinh</th><th class='border border-gray-300 p-1.5'>Hải Vương Tinh</th></tr><tr><td class='border border-gray-300 p-1.5'>Khối lượng ($10^{24}$ kg)</td><td class='border border-gray-300 p-1.5'>0,330</td><td class='border border-gray-300 p-1.5'>4,87</td><td class='border border-gray-300 p-1.5'>5,97</td><td class='border border-gray-300 p-1.5'>0,642</td><td class='border border-gray-300 p-1.5'>1898</td><td class='border border-gray-300 p-1.5'>102</td></tr><tr><td class='border border-gray-300 p-1.5'>Khoảng cách trung bình tới Mặt Trời ($10^6$ km)</td><td class='border border-gray-300 p-1.5'>57,9</td><td class='border border-gray-300 p-1.5'>108,2</td><td class='border border-gray-300 p-1.5'>149,6</td><td class='border border-gray-300 p-1.5'>228,0</td><td class='border border-gray-300 p-1.5'>778,5</td><td class='border border-gray-300 p-1.5'>4515,0</td></tr><tr><td class='border border-gray-300 p-1.5'>Đường kính (km)</td><td class='border border-gray-300 p-1.5'>4879</td><td class='border border-gray-300 p-1.5'>12140</td><td class='border border-gray-300 p-1.5'>12756</td><td class='border border-gray-300 p-1.5'>6792</td><td class='border border-gray-300 p-1.5'>142984</td><td class='border border-gray-300 p-1.5'>49528</td></tr><tr><td class='border border-gray-300 p-1.5'>Tốc độ trung bình trên quỹ đạo (km/s)</td><td class='border border-gray-300 p-1.5'>47,4</td><td class='border border-gray-300 p-1.5'>35,0</td><td class='border border-gray-300 p-1.5'>29,8</td><td class='border border-gray-300 p-1.5'>24,1</td><td class='border border-gray-300 p-1.5'>13,1</td><td class='border border-gray-300 p-1.5'>5,4</td></tr></table>Năm 1619, Kepler - nhà thiên văn học người Đức - đã tìm ra ba định luật mô tả chính xác quy luật chuyển động của các hành tinh dựa trên những số liệu quan sát về vị trí của các hành tinh trong nhiều năm. Nội dung các định luật như sau:<br>- <i>Định luật I</i>: Các hành tinh chuyển động xung quanh Mặt Trời theo những quỹ đạo hình elip với Mặt Trời là một trong hai tiêu điểm.<br>- <i>Định luật II</i>: Đoạn thẳng nối Mặt Trời và một hành tinh bất kì quét những diện tích bằng nhau trong những khoảng thời gian như nhau.<br>- <i>Định luật III</i>: Tỉ số giữa lập phương bán trục lớn và bình phương chu kì quay là giống nhau cho mọi hành tinh quay quanh Mặt Trời.<br>$\\dfrac{a_1^3}{T_1^2}=\\dfrac{a_2^3}{T_2^2}=\\dots=\\dfrac{a_i^3}{T_i^2}=\\dots$<br>Cho biết chu kì quay của hành tinh là thời gian hành tinh chuyển động hết một vòng quỹ đạo quanh Mặt Trời.<br>Hình 1 mô tả các yếu tố liên quan tới quỹ đạo chuyển động của một hành tinh xung quanh Mặt Trời. Trên quỹ đạo của mỗi hành tinh đều có một điểm gần Mặt Trời nhất, được gọi là điểm cận nhật (perihelion), và một điểm xa Mặt Trời nhất, được gọi là điểm viễn nhật (aphelion). Khoảng cách trung bình tới Mặt Trời của các hành tinh bằng trung bình cộng của hai giá trị khoảng cách này.<img src='file/vlcma-kh06-cau06.png' class='mt-3 mb-3 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><i>Hình 1. Mô phỏng quỹ đạo của một hành tinh trong hệ Mặt Trời</i></div>Điền số nguyên thích hợp vào chỗ trống.<br>Trong các hành tinh được liệt kê ở Bảng 1, có ___ hành tinh có kích thước lớn hơn kích thước của Trái Đất.",
  "options": [],
  "correctAnswer": "2",
  "explanation": "Đường kính Trái Đất là 12756 km.\nSo sánh đường kính các hành tinh còn lại: Thuỷ Tinh 4879 km, Kim Tinh 12140 km, Hoả Tinh 6792 km đều nhỏ hơn Trái Đất.\nMộc Tinh 142984 km và Hải Vương Tinh 49528 km lớn hơn Trái Đất.\nVậy có 2 hành tinh lớn hơn Trái Đất.\nKết luận: Điền 2.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_06",
  "sourceQuestionIndex": 6
 },
 {
  "id": 916067,
  "type": "drag_drop",
  "content": "Trong thiên văn học, 1 AU (còn gọi là đơn vị thiên văn) có chiều dài bằng khoảng cách trung bình từ Trái Đất đến Mặt Trời. Khoảng cách trung bình từ Hải Vương Tinh đến Mặt Trời xấp xỉ bằng [1] AU.",
  "choices": [
   "0,03",
   "4515,0",
   "30,18"
  ],
  "correctAnswer": [
   "30,18"
  ],
  "explanation": "1 AU bằng khoảng cách trung bình Trái Đất – Mặt Trời, tức $149{,}6\\times10^6$ km.\nKhoảng cách trung bình Hải Vương Tinh – Mặt Trời là $4515{,}0\\times10^6$ km.\nTỉ số: $\\dfrac{4515{,}0}{149{,}6}\\approx30{,}18$.\nKết luận: Kéo ô 30,18.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_06",
  "sourceQuestionIndex": 7
 },
 {
  "id": 916068,
  "type": "true_false",
  "content": "Mỗi phát biểu sau là đúng hay sai?",
  "options": [],
  "propositions": [
   "1) Các hành tinh càng xa Mặt Trời thì có tốc độ trung bình trên quỹ đạo càng nhỏ và khối lượng càng lớn.",
   "2) Tốc độ tức thời tại mọi điểm trên quỹ đạo là như nhau."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "false"
  },
  "explanation": "1) Sai: càng xa Mặt Trời tốc độ trung bình trên quỹ đạo càng nhỏ là đúng (47,4 → 5,4 km/s), nhưng khối lượng không tăng đều theo khoảng cách (ví dụ Hoả Tinh 0,642 nhỏ hơn Trái Đất 5,97; Hải Vương Tinh 102 nhỏ hơn Mộc Tinh 1898).\n2) Sai: theo định luật II Kepler và Hình 2 ở câu 10, tốc độ của hành tinh thay đổi trên quỹ đạo, lớn nhất tại điểm cận nhật.\nKết luận: 1) Sai; 2) Sai.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_06",
  "sourceQuestionIndex": 8
 },
 {
  "id": 916069,
  "type": "drag_drop",
  "content": "Kéo ô thích hợp thả vào vị trí tương ứng để hoàn thành câu sau:<br>Gọi $T_1$ và $T_2$ lần lượt là thời gian mà Trái Đất và Mộc Tinh hoàn thành một vòng quay quanh Mặt Trời. Tỉ số $\\dfrac{T_1}{T_2}$ xấp xỉ bằng [1].",
  "choices": [
   "0,007",
   "0,084",
   "11,871"
  ],
  "correctAnswer": [
   "0,084"
  ],
  "explanation": "Theo định luật III Kepler: $\\dfrac{a_1^3}{T_1^2}=\\dfrac{a_2^3}{T_2^2}$ nên $\\dfrac{T_1}{T_2}=\\left(\\dfrac{a_1}{a_2}\\right)^{3/2}$.\nBán trục lớn lấy bằng khoảng cách trung bình tới Mặt Trời: Trái Đất $a_1=149{,}6$, Mộc Tinh $a_2=778{,}5$ (đơn vị $10^6$ km).\n$\\dfrac{T_1}{T_2}=\\left(\\dfrac{149{,}6}{778{,}5}\\right)^{3/2}\\approx0{,}084$.\nKết luận: Kéo ô 0,084.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_06",
  "sourceQuestionIndex": 9
 },
 {
  "id": 916070,
  "type": "drag_drop",
  "content": "Hình 2 mô tả sự thay đổi tốc độ của ba hành tinh khi chuyển động qua điểm cận nhật với quy ước khoảng cách có giá trị âm khi hành tinh tiến lại gần điểm cận nhật và khoảng cách có giá trị dương khi hành tinh đi ra xa điểm cận nhật.<img src='file/vlcma-kh06-cau10.png' class='mt-3 mb-3 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><i>Hình 2</i><br>Nếu một hành tinh mới được tìm thấy trong hệ Mặt Trời có khối lượng là $6{,}5\\cdot10^{23}$ kg, đường kính là 4123 km và chu kì quay quanh Mặt Trời là 4 tháng (thời gian quan sát trên Trái Đất) thì dựa trên thông tin được cung cấp trong đoạn văn, tốc độ của nó tại điểm cận nhật có thể là [1] km/s.",
  "choices": [
   "25",
   "45",
   "75"
  ],
  "correctAnswer": [
   "45"
  ],
  "explanation": "Chu kì 4 tháng bằng $\\dfrac{1}{3}$ năm, ngắn hơn chu kì của Trái Đất nên theo định luật III Kepler hành tinh mới ở gần Mặt Trời hơn Trái Đất, xa hơn Thuỷ Tinh (chu kì khoảng 3 tháng).\nTrên Hình 2, tốc độ tại điểm cận nhật của Thuỷ Tinh khoảng 59 km/s, Kim Tinh khoảng 35 km/s, Trái Đất khoảng 30 km/s.\nHành tinh mới nằm giữa Thuỷ Tinh và Kim Tinh về khoảng cách nên tốc độ tại điểm cận nhật nằm giữa 35 và 59 km/s, gần với 45 km/s nhất trong các ô cho sẵn.\nKết luận: Kéo ô 45.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_06",
  "sourceQuestionIndex": 10
 },
 {
  "id": 916071,
  "type": "multiple_choice",
  "content": "<div class='p-4 mb-5 bg-slate-50 border-l-4 border-purple-500 rounded-r-xl text-sm text-gray-700 leading-relaxed'><b>Đọc văn bản sau và trả lời các câu hỏi từ 11 đến 15:</b><br>Cây sung ta (<i>Ficus racemosa</i>) mọc tự nhiên nhiều ở Ấn Độ, các nước Nam Á và Đông Nam Á, trong đó có Việt Nam. Quả sung chín (đạt ẩm độ 80,2%) có thành phần dinh dưỡng đa dạng, bao gồm: protein, chất xơ, vitamin C, khoáng chất (K, Na, Ca, Mg, Fe…) và các hợp chất có hoạt tính sinh học (chất gây ra phản ứng trong mô sống) như polyphenol, lycopene, anthocyanin… Trong đó, hàm lượng chất xơ và pectin (một hợp chất tạo đặc) có sẵn trong quả sung là cơ chất nền phù hợp cho việc chế biến sản phẩm mứt nhuyễn.<br>Nghiên cứu chế biến mứt quả sung được thực hiện như sau: Nguyên liệu quả sung chín được lựa chọn có màu đỏ đậm, mùi thơm đặc trưng, không bị sâu, không bị tổn thương cơ học và hư hỏng. Quả sung có đường kính trung bình 2 – 3 cm. Nguyên liệu được loại bỏ cuống, rửa sạch, sau đó được bổ đôi và chần 15 giây trong dung dịch NaCl nồng độ 1% ở nhiệt độ sôi nhằm hạn chế phản ứng hoá nâu, đồng thời giữ được màu sắc tự nhiên của quả. Nguyên liệu sau khi để ráo được nghiền nhỏ bằng máy xay cho đến khi thu được dịch quả có cấu trúc mịn đồng nhất. Dịch nghiền được phối trộn thêm đường và pectin nhằm tạo vị hài hoà, tăng độ sệt và tăng khả năng bảo quản cho sản phẩm. Hỗn hợp sau khi phối trộn được đem cô đặc bằng phương pháp gia nhiệt nhằm loại bỏ bớt lượng nước để sản phẩm cuối cùng đạt đến độ sệt của mứt. Kết quả nghiên cứu ảnh hưởng của nhiệt độ cô đặc đến chất lượng sản phẩm mứt quả sung được thể hiện ở bảng dưới đây:<table class='w-full text-center border-collapse border border-gray-300 mt-2 mb-3 text-xs bg-white'><tr><th class='border border-gray-300 p-1.5'>Nhiệt độ cô đặc (°C)</th><th class='border border-gray-300 p-1.5'>Vitamin C (g)</th><th class='border border-gray-300 p-1.5'>Lycopene (g)</th><th class='border border-gray-300 p-1.5'>Polyphenol (g)</th><th class='border border-gray-300 p-1.5'>Chất xơ (g)</th></tr><tr><td class='border border-gray-300 p-1.5'>60</td><td class='border border-gray-300 p-1.5'>0,004</td><td class='border border-gray-300 p-1.5'>0,089</td><td class='border border-gray-300 p-1.5'>1,133</td><td class='border border-gray-300 p-1.5'>0,653</td></tr><tr><td class='border border-gray-300 p-1.5'>70</td><td class='border border-gray-300 p-1.5'>0,003</td><td class='border border-gray-300 p-1.5'>0,089</td><td class='border border-gray-300 p-1.5'>1,107</td><td class='border border-gray-300 p-1.5'>0,633</td></tr><tr><td class='border border-gray-300 p-1.5'>80</td><td class='border border-gray-300 p-1.5'>0,003</td><td class='border border-gray-300 p-1.5'>0,087</td><td class='border border-gray-300 p-1.5'>1,132</td><td class='border border-gray-300 p-1.5'>0,633</td></tr><tr><td class='border border-gray-300 p-1.5'>90</td><td class='border border-gray-300 p-1.5'>0,001</td><td class='border border-gray-300 p-1.5'>0,073</td><td class='border border-gray-300 p-1.5'>1,025</td><td class='border border-gray-300 p-1.5'>0,598</td></tr></table><i>Bảng 1. Ảnh hưởng của nhiệt độ cô đặc đến các thành phần dinh dưỡng quan trọng trong sản phẩm mứt quả sung (chỉ tiêu tính trên 100 gam sản phẩm)</i><br><i>(Nguồn: Trần Nghĩa Khang, Trịnh Thanh Duy (2021), Nghiên cứu chế biến mứt quả sung, Tạp chí Dinh dưỡng &amp; Thực phẩm, Tập 167 Số 4.)</i></div>Trong thí nghiệm trên, dịch nghiền quả sung được bổ sung đường và pectin nhằm mục đích nào sau đây?",
  "options": [
   "A. Tạo mùi thơm, tăng độ dẻo và tăng khả năng bảo quản cho sản phẩm.",
   "B. Tạo vị đậm, tăng độ lỏng và tăng khả năng bảo quản cho sản phẩm.",
   "C. Tạo vị hài hoà, tăng độ sệt và tăng khả năng bảo quản sản phẩm.",
   "D. Tạo vị ngọt, tăng độ trong và tăng khả năng bảo quản cho sản phẩm."
  ],
  "correctAnswer": "C",
  "explanation": "Bài đọc nêu rõ: dịch nghiền được phối trộn thêm đường và pectin nhằm tạo vị hài hoà, tăng độ sệt và tăng khả năng bảo quản cho sản phẩm.\nKết luận: Chọn C.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_06",
  "sourceQuestionIndex": 11
 },
 {
  "id": 916072,
  "type": "drag_drop",
  "content": "Kéo ô thích hợp thả vào vị trí tương ứng để hoàn thành các câu sau:<br>Trong quả sung có sẵn cơ chất nền phù hợp cho việc chế biến [1] là chất xơ và [2] (một hợp chất tạo đặc).",
  "choices": [
   "pectin",
   "mứt nhuyễn",
   "vitamin C",
   "sung muối",
   "anthocyanin"
  ],
  "correctAnswer": [
   "mứt nhuyễn",
   "pectin"
  ],
  "explanation": "Bài đọc nêu: hàm lượng chất xơ và pectin (một hợp chất tạo đặc) có sẵn trong quả sung là cơ chất nền phù hợp cho việc chế biến sản phẩm mứt nhuyễn.\nKết luận: Ô [1] là mứt nhuyễn; ô [2] là pectin.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_06",
  "sourceQuestionIndex": 12
 },
 {
  "id": 916073,
  "type": "multiple_choice",
  "content": "Dựa vào Bảng 1, nhận định nào sau đây là chính xác về sự biến đổi của các hợp chất có hoạt tính sinh học trong quá trình cô đặc mứt quả sung?",
  "options": [
   "A. Hàm lượng polyphenol và lycopene đều giảm khi nhiệt độ cô đặc tăng.",
   "B. Lycopene bền nhiệt hơn polyphenol trong khoảng nhiệt độ từ $60^\\circ\\text{C}$ đến $90^\\circ\\text{C}$.",
   "C. Ở $80^\\circ\\text{C}$, hàm lượng lycopene bị suy giảm đáng kể so với ở $70^\\circ\\text{C}$.",
   "D. Mứt cô đặc ở $60^\\circ\\text{C}$ đem lại hiệu quả cao nhất vì hàm lượng các chất là cao nhất."
  ],
  "correctAnswer": "D",
  "explanation": "A sai: polyphenol không giảm đều (1,133 → 1,107 → 1,132 → 1,025 g).\nB sai: từ 60°C đến 90°C lycopene giảm từ 0,089 xuống 0,073 g (khoảng 18%), giảm mạnh hơn polyphenol (1,133 xuống 1,025 g, khoảng 10%).\nC sai: ở 80°C lycopene là 0,087 g, chỉ giảm rất ít so với 0,089 g ở 70°C.\nD đúng: ở 60°C cả vitamin C, lycopene, polyphenol và chất xơ đều đạt hàm lượng cao nhất.\nKết luận: Chọn D.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_06",
  "sourceQuestionIndex": 13
 },
 {
  "id": 916074,
  "type": "multiple_select",
  "content": "Để chế biến mứt sung, <b>những hành động nào</b> dưới đây là không phù hợp?",
  "options": [
   "A. Xử lí hỗn hợp sung và đường (sau khi phối trộn) qua nhiệt để loại bỏ bớt nước, tăng độ sệt của mứt.",
   "B. Dùng dung dịch NaCl nồng độ 1% để mứt sung giữ được màu sắc tự nhiên và tăng khả năng bảo quản.",
   "C. Lựa chọn kĩ càng quả sung đạt chất lượng ở đầu vào.",
   "D. Thái sung thành các lát mỏng để tăng diện tích tiếp xúc với các hợp chất và dung dịch."
  ],
  "correctAnswer": [
   "B",
   "D"
  ],
  "explanation": "A phù hợp: cô đặc bằng gia nhiệt để loại bỏ bớt nước, tăng độ sệt đúng quy trình trong bài.\nB không phù hợp: dung dịch NaCl 1% dùng để chần nhằm hạn chế phản ứng hoá nâu, giữ màu sắc tự nhiên; việc tăng khả năng bảo quản là nhờ đường và pectin phối trộn, không phải nhờ NaCl.\nC phù hợp: nguyên liệu phải được lựa chọn kĩ (màu đỏ đậm, thơm, không sâu, không hư hỏng).\nD không phù hợp: quy trình chỉ bổ đôi quả rồi nghiền nhỏ, không thái thành lát mỏng.\nKết luận: Chọn B và D.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_06",
  "sourceQuestionIndex": 14
 },
 {
  "id": 916075,
  "type": "true_false",
  "content": "Theo kết quả nghiên cứu ở Bảng 1, xét tính đúng sai cho các khẳng định sau.",
  "options": [],
  "propositions": [
   "1) Hàm lượng lycopene trong mứt quả sung giảm dần khi tăng nhiệt độ cô đặc.",
   "2) Hàm lượng vitamin C trong mứt sung có thể bị ảnh hưởng bởi nhiệt độ cô đặc hơn so với các thành phần dinh dưỡng khác.",
   "3) Hàm lượng chất xơ trong mứt quả sung ở mức cao nhất khi cô đặc ở nhiệt độ $90^\\circ\\text{C}$.",
   "4) Nhiệt độ cô đặc trong khoảng $70-80^\\circ\\text{C}$ là khoảng nhiệt độ phù hợp để làm mứt quả sung có hiệu quả và có hàm lượng các chất dinh dưỡng tối ưu."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "true",
   "2": "false",
   "3": "false"
  },
  "explanation": "1) Đúng: lycopene không tăng khi nhiệt độ cô đặc tăng (0,089 → 0,089 → 0,087 → 0,073 g), giảm dần về cuối.\n2) Đúng: vitamin C giảm từ 0,004 xuống 0,001 g (giảm 75%), mức giảm tương đối lớn hơn hẳn các thành phần còn lại.\n3) Sai: chất xơ ở 90°C là 0,598 g, thấp nhất; cao nhất ở 60°C (0,653 g).\n4) Sai: hàm lượng các chất dinh dưỡng cao nhất khi cô đặc ở 60°C, không phải khoảng 70 – 80°C.\nKết luận: 1) Đúng; 2) Đúng; 3) Sai; 4) Sai.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_06",
  "sourceQuestionIndex": 15
 },
 {
  "id": 916076,
  "type": "multiple_choice",
  "content": "<div class='p-4 mb-5 bg-slate-50 border-l-4 border-purple-500 rounded-r-xl text-sm text-gray-700 leading-relaxed'><b>Đọc văn bản sau và trả lời các câu hỏi từ 16 đến 20:</b><br>Các kim loại chuyển tiếp có khả năng tạo thành phân tử phức chất và ion phức chất có màu. Dung dịch copper (II) sulfate ($\\text{CuSO}_4$) chứa ion phức hexaaquacopper (II) $[\\text{Cu}(\\text{H}_2\\text{O})_6]^{2+}$ có màu xanh lam. Khi thêm vào dung dịch $\\text{CuSO}_4$ vài giọt dung dịch sodium hydroxide thấy xuất hiện kết tủa copper (II) hydroxide màu xanh lam nhạt. Nếu thêm dần dần lượng dư dung dịch ammonia đậm đặc vào dung dịch $\\text{CuSO}_4$ thấy xuất hiện kết tủa màu xanh lam nhạt, sau đó kết tủa tan dần tạo thành ion phức $[\\text{Cu}(\\text{NH}_3)_4(\\text{H}_2\\text{O})_2]^{2+}$ màu xanh lam thẫm.<br>Nếu thêm dung dịch potassium iodide vào dung dịch copper (II) sulfate thì xảy ra phản ứng oxi hoá khử, tạo thành kết tủa trắng copper (I) iodide ($\\text{CuI}$) và dung dịch iodine ($\\text{I}_2$) màu nâu. Phản ứng oxi hoá khử cuối cùng này chính là cơ sở của phương pháp chuẩn độ iodometry, một kĩ thuật phân tích định lượng dùng để xác định nồng độ ion Cu (II).</div>Cu thuộc chu kì 4, nhóm IB, ô 29 của bảng tuần hoàn. Cấu hình electron của ion $\\text{Cu}^{2+}$ là",
  "options": [
   "A. $1s^22s^22p^63s^23p^63d^94s^2$.",
   "B. $1s^22s^22p^63s^23p^63d^{10}4s^1$.",
   "C. $1s^22s^22p^63s^23p^63d^9$.",
   "D. $1s^22s^22p^63s^23p^63d^74s^2$."
  ],
  "correctAnswer": "C",
  "explanation": "Nguyên tử Cu (Z = 29) có cấu hình electron $1s^22s^22p^63s^23p^63d^{10}4s^1$.\nKhi tạo ion $\\text{Cu}^{2+}$, nguyên tử mất 1 electron $4s$ và 1 electron $3d$.\nCấu hình của $\\text{Cu}^{2+}$ là $1s^22s^22p^63s^23p^63d^9$.\nKết luận: Chọn C.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_06",
  "sourceQuestionIndex": 16
 },
 {
  "id": 916077,
  "type": "drag_drop",
  "content": "Kéo ô thích hợp thả vào vị trí tương ứng để hoàn thành các câu sau:<br>Phương trình phản ứng giữa dung dịch copper (II) sulfate và dung dịch potassium iodide là [1]. Trong phản ứng này chất oxi hoá là [2] và chất khử là [3].",
  "choices": [
   "$2\\text{CuSO}_4 + 4\\text{KI} \\to 2\\text{CuI} + 2\\text{K}_2\\text{SO}_4 + \\text{I}_2$",
   "$\\text{I}^-$",
   "$\\text{Cu}^{2+}$",
   "$\\text{I}_2$",
   "$\\text{CuSO}_4 + 2\\text{KI} \\to \\text{Cu} + \\text{K}_2\\text{SO}_4 + \\text{I}_2$"
  ],
  "correctAnswer": [
   "$2\\text{CuSO}_4 + 4\\text{KI} \\to 2\\text{CuI} + 2\\text{K}_2\\text{SO}_4 + \\text{I}_2$",
   "$\\text{Cu}^{2+}$",
   "$\\text{I}^-$"
  ],
  "explanation": "Bài đọc nêu sản phẩm là kết tủa trắng $\\text{CuI}$ và $\\text{I}_2$ màu nâu, nên phương trình là $2\\text{CuSO}_4+4\\text{KI}\\to2\\text{CuI}+2\\text{K}_2\\text{SO}_4+\\text{I}_2$.\nSố oxi hoá của Cu giảm từ +2 xuống +1 nên $\\text{Cu}^{2+}$ là chất oxi hoá.\nSố oxi hoá của I tăng từ $-1$ lên 0 nên $\\text{I}^-$ là chất khử.\nKết luận: Ô [1] là phương trình trên; chất oxi hoá là $\\text{Cu}^{2+}$; chất khử là $\\text{I}^-$.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_06",
  "sourceQuestionIndex": 17
 },
 {
  "id": 916078,
  "type": "true_false",
  "content": "Biết rằng dạng hình học bát diện và dạng hình học tứ diện của phức chất có thể được biểu diễn như sau:<img src='file/vlcma-kh06-cau18.png' class='mt-3 mb-3 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'>Xét tính đúng sai cho các phát biểu sau về cấu trúc hình học của ion phức $[\\text{Cu}(\\text{H}_2\\text{O})_6]^{2+}$ và ion phức $[\\text{Cu}(\\text{NH}_3)_4(\\text{H}_2\\text{O})_2]^{2+}$, biết 4 nguyên tử N của các phối tử $\\text{NH}_3$ nằm trên cùng mặt phẳng với ion trung tâm $\\text{Cu}^{2+}$:",
  "options": [],
  "propositions": [
   "1) Cả hai ion phức $[\\text{Cu}(\\text{H}_2\\text{O})_6]^{2+}$ và $[\\text{Cu}(\\text{NH}_3)_4(\\text{H}_2\\text{O})_2]^{2+}$ có dạng hình học bát diện. Cấu trúc của chúng lần lượt như sau (khi không xét đến các nguyên tử H):<img src='file/vlcma-kh06-cau18-1.png' class='mt-3 mb-3 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'>",
   "2) Ion phức $[\\text{Cu}(\\text{H}_2\\text{O})_6]^{2+}$ có dạng hình học bát diện còn ion $[\\text{Cu}(\\text{NH}_3)_4(\\text{H}_2\\text{O})_2]^{2+}$ có dạng tứ diện. Cấu trúc của chúng lần lượt như sau (khi không xét đến các nguyên tử H):<img src='file/vlcma-kh06-cau18-2.png' class='mt-3 mb-3 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'>",
   "3) Cả hai ion phức hexaaquacopper (II) và $[\\text{Cu}(\\text{NH}_3)_4(\\text{H}_2\\text{O})_2]^{2+}$ có dạng hình học tứ diện. Cấu trúc của chúng lần lượt như sau (khi không xét đến các nguyên tử H):<img src='file/vlcma-kh06-cau18-3.png' class='mt-3 mb-3 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'>"
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false",
   "2": "false"
  },
  "explanation": "Cả hai ion phức đều có 6 phối tử quanh ion trung tâm $\\text{Cu}^{2+}$ (6 phân tử $\\text{H}_2\\text{O}$, hoặc 4 phân tử $\\text{NH}_3$ cùng mặt phẳng với 2 phân tử $\\text{H}_2\\text{O}$ ở hai đỉnh còn lại) nên đều có dạng hình học bát diện.\n1) Đúng: hình vẽ cho thấy cả hai cấu trúc đều có 6 nguyên tử phối trí quanh Cu theo dạng bát diện.\n2) Sai: ion $[\\text{Cu}(\\text{NH}_3)_4(\\text{H}_2\\text{O})_2]^{2+}$ có 6 phối tử nên không thể là tứ diện (tứ diện chỉ có 4 phối tử).\n3) Sai: cả hai ion đều là bát diện, không phải tứ diện.\nKết luận: 1) Đúng; 2) Sai; 3) Sai.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_06",
  "sourceQuestionIndex": 18
 },
 {
  "id": 916079,
  "type": "multiple_choice",
  "content": "Các phương trình phản ứng tạo thành kết tủa copper (II) hydroxide và ion phức chất $[\\text{Cu}(\\text{NH}_3)_4(\\text{H}_2\\text{O})_2]^{2+}$ từ ion phức chất hexaaquacopper (II) là",
  "options": [
   "A. Phương trình 1: $[\\text{Cu}(\\text{H}_2\\text{O})_6]^{2+} + 2\\text{OH}^- \\to \\text{Cu}(\\text{OH})_2\\downarrow + 6\\text{H}_2\\text{O}$<br>Phương trình 2: $\\text{Cu}(\\text{OH})_2\\downarrow + 4\\text{NH}_3 \\to [\\text{Cu}(\\text{NH}_3)_4(\\text{H}_2\\text{O})_2]^{2+} + 2\\text{OH}^-$",
   "B. Phương trình 1: $[\\text{Cu}(\\text{H}_2\\text{O})_4]^{2+} + 2\\text{OH}^- \\to \\text{Cu}(\\text{OH})_2\\downarrow + 4\\text{H}_2\\text{O}$<br>Phương trình 2: $\\text{Cu}(\\text{OH})_2\\downarrow + 4\\text{NH}_3 \\to [\\text{Cu}(\\text{NH}_3)_4]^{2+} + 2\\text{OH}^-$",
   "C. Phương trình 1: $[\\text{Cu}(\\text{H}_2\\text{O})_6]^{2+} + 2\\text{OH}^- \\to [\\text{Cu}(\\text{OH})_2(\\text{H}_2\\text{O})_6]\\downarrow$<br>Phương trình 2: $[\\text{Cu}(\\text{OH})_2(\\text{H}_2\\text{O})_6]\\downarrow + 4\\text{NH}_3 \\to [\\text{Cu}(\\text{NH}_3)_4(\\text{H}_2\\text{O})_2]^{2+} + 2\\text{OH}^-$",
   "D. Phương trình 1: $\\text{Cu}^{2+} + 2\\text{OH}^- \\to \\text{Cu}(\\text{OH})_2\\downarrow$<br>Phương trình 2: $\\text{Cu}(\\text{OH})_2\\downarrow + 4\\text{NH}_3 \\to [\\text{Cu}(\\text{NH}_3)_4]^{2+} + 2\\text{OH}^-$"
  ],
  "correctAnswer": "A",
  "explanation": "Xuất phát từ ion hexaaquacopper (II) $[\\text{Cu}(\\text{H}_2\\text{O})_6]^{2+}$, thêm $\\text{OH}^-$ tạo kết tủa $\\text{Cu}(\\text{OH})_2$ và giải phóng $6\\text{H}_2\\text{O}$.\nSau đó kết tủa tan trong ammonia dư tạo ion phức $[\\text{Cu}(\\text{NH}_3)_4(\\text{H}_2\\text{O})_2]^{2+}$ màu xanh lam thẫm như bài đọc mô tả.\nChỉ phương án A viết đúng cả hai chất đầu và sản phẩm phức chất này (các phương án còn lại viết sai số phối tử hoặc sai công thức ion phức).\nKết luận: Chọn A.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_06",
  "sourceQuestionIndex": 19
 },
 {
  "id": 916080,
  "type": "fill_blank",
  "content": "Điền số thích hợp (làm tròn đến chữ số thập phân thứ hai, ngăn cách phần nguyên và phần thập phân bằng dấu “,”) vào ô trống:<br>Một thí nghiệm chuẩn độ theo phương pháp iodometry được thực hiện như sau: Lấy chính xác 10 mL dung dịch $\\text{CuSO}_4$ cần xác định nồng độ vào bình nón. Thêm 10 mL dung dịch $\\text{KI}$ nồng độ 0,1 mol/L vào bình nón (lượng $\\text{KI}$ dư). Phản ứng xảy ra, màu xanh đậm của dung dịch $\\text{CuSO}_4$ biến mất, dung dịch có màu nâu vàng (do $\\text{I}_2$ sinh ra) và kết tủa trắng $\\text{CuI}$. Dùng burette chứa dung dịch chuẩn $\\text{Na}_2\\text{S}_2\\text{O}_3$ có nồng độ 0,1 mol/L, nhỏ từ từ vào bình nón và lắc đều. Dung dịch sẽ nhạt màu dần từ nâu vàng chuyển sang màu vàng rơm. Khi dung dịch có màu vàng rơm, thêm vài giọt chỉ thị hồ tinh bột, dung dịch chuyển sang màu xanh đen. Tiếp tục nhỏ từng giọt dung dịch $\\text{Na}_2\\text{S}_2\\text{O}_3$ và lắc bình tam giác. Khi dung dịch chuẩn $\\text{Na}_2\\text{S}_2\\text{O}_3$ phản ứng vừa đủ với lượng $\\text{I}_2$ theo phương trình $\\text{I}_2 + 2\\text{Na}_2\\text{S}_2\\text{O}_3 \\to \\text{Na}_2\\text{S}_4\\text{O}_6$ (không màu) $+ 2\\text{NaI}$ (không màu), thì thể tích dung dịch $\\text{Na}_2\\text{S}_2\\text{O}_3$ đã dùng là 11 mL (dung dịch mất màu xanh đen).<br>Nồng độ mol/L của dung dịch $\\text{CuSO}_4$ ban đầu là ___ mol/L.",
  "options": [],
  "correctAnswer": "0,11",
  "explanation": "Số mol $\\text{Na}_2\\text{S}_2\\text{O}_3$ đã dùng: $n=0{,}011\\times0{,}1=0{,}0011$ mol.\nTheo phương trình $\\text{I}_2+2\\text{Na}_2\\text{S}_2\\text{O}_3\\to\\dots$, số mol $\\text{I}_2$ sinh ra là $0{,}0011:2=0{,}00055$ mol.\nTheo phương trình $2\\text{CuSO}_4+4\\text{KI}\\to2\\text{CuI}+2\\text{K}_2\\text{SO}_4+\\text{I}_2$, số mol $\\text{CuSO}_4$ gấp đôi số mol $\\text{I}_2$: $n_{\\text{CuSO}_4}=0{,}0011$ mol.\nNồng độ ban đầu: $C=\\dfrac{0{,}0011}{0{,}010}=0{,}11$ mol/L.\nKết luận: Điền 0,11.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_06",
  "sourceQuestionIndex": 20
 },
 {
  "id": 916081,
  "type": "multiple_choice",
  "content": "<div class='p-4 mb-5 bg-slate-50 border-l-4 border-purple-500 rounded-r-xl text-sm text-gray-700 leading-relaxed'><b>Đọc văn bản sau và trả lời các câu hỏi từ 21 đến 25:</b><br>Hiện tượng giao thoa là một ví dụ cụ thể chứng minh tính chất sóng của ánh sáng. Khi ánh sáng đi qua khe hẹp, nó tương tác và kết hợp với nhau tạo thành một mẫu giao thoa trên màn quan sát. Mẫu giao thoa này thể hiện sự tương tác của các điểm sáng và điểm tối, tạo ra các vạch sáng và tối xen kẽ song song và cách đều nhau trên màn. Một nhóm sinh viên vật lí đã thực hiện 3 thí nghiệm với khe hẹp để hiểu rõ hơn sự ảnh hưởng của các thông số khác nhau đến khoảng cách giữa các vạch trên màn quan sát.<br><b><i>Thí nghiệm 1</i></b><br>Một nguồn sáng đơn sắc có bước sóng 625 nm được đặt trên một tấm nền. Dùng kéo cắt 2 khe thẳng đứng song song cách nhau một khoảng $d=0{,}1$ cm xuyên qua một tờ giấy phẳng. Tờ giấy này được đặt sao cho 2 khe hẹp ở cùng độ cao với nguồn sáng để chùm ánh sáng phát ra chiếu thẳng vào cả 2 khe. Một mảnh giấy khác được đặt phía sau mảnh giấy có 2 khe, cách 2 khe một khoảng $L=10$ m để làm màn quan sát (xem Hình 1).<img src='file/vlcma-kh06-cau21.png' class='mt-3 mb-3 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><i>Hình 1</i><br>Bố trí phòng thí nghiệm đảm bảo tất cả các nguồn ánh sáng bên ngoài đều bị chặn và không lọt vào bên trong. Nguồn sáng đơn sắc được bật lên, trên màn quan sát thu được hình ảnh một dải các vạch sáng tối (Hình 2). Các sinh viên tô màu các vạch sáng bằng bút chì, sau đó đo khoảng cách $x$ giữa vạch sáng trung tâm ($n=0$) và vạch sáng thứ 4 ($n=4$) đồng thời ghi lại số liệu vào bảng. Thí nghiệm được lặp lại với các giá trị khác nhau của $d$, kết quả thể hiện trong Bảng 1.<img src='file/vlcma-kh06-cau21-2.png' class='mt-3 mb-3 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><i>Hình 2</i><br><i>Bảng 1</i><table class='w-full text-center border-collapse border border-gray-300 mt-2 mb-3 text-xs bg-white'><tr><th class='border border-gray-300 p-1.5'>Thử nghiệm</th><th class='border border-gray-300 p-1.5'>$d$ (cm)</th><th class='border border-gray-300 p-1.5'>$x$ (cm)</th></tr><tr><td class='border border-gray-300 p-1.5'>1</td><td class='border border-gray-300 p-1.5'>0,1</td><td class='border border-gray-300 p-1.5'>2,50</td></tr><tr><td class='border border-gray-300 p-1.5'>2</td><td class='border border-gray-300 p-1.5'>0,2</td><td class='border border-gray-300 p-1.5'>1,25</td></tr><tr><td class='border border-gray-300 p-1.5'>3</td><td class='border border-gray-300 p-1.5'>0,3</td><td class='border border-gray-300 p-1.5'>0,83</td></tr></table><b><i>Thí nghiệm 2</i></b><br>Lặp lại quy trình như ở Thí nghiệm 1 với các giá trị khác nhau của $L$. Giá trị của $d$ và bước sóng của ánh sáng trong mỗi thử nghiệm lần lượt là 0,1 cm và 625 nm. Kết quả các thử nghiệm thể hiện trong Bảng 2.<br><i>Bảng 2</i><table class='w-full text-center border-collapse border border-gray-300 mt-2 mb-3 text-xs bg-white'><tr><th class='border border-gray-300 p-1.5'>Thử nghiệm</th><th class='border border-gray-300 p-1.5'>$L$ (m)</th><th class='border border-gray-300 p-1.5'>$x$ (cm)</th></tr><tr><td class='border border-gray-300 p-1.5'>4</td><td class='border border-gray-300 p-1.5'>20</td><td class='border border-gray-300 p-1.5'>5,0</td></tr><tr><td class='border border-gray-300 p-1.5'>5</td><td class='border border-gray-300 p-1.5'>30</td><td class='border border-gray-300 p-1.5'>7,5</td></tr><tr><td class='border border-gray-300 p-1.5'>6</td><td class='border border-gray-300 p-1.5'>40</td><td class='border border-gray-300 p-1.5'>10,0</td></tr></table><b><i>Thí nghiệm 3</i></b><br>ánh sáng đơn sắc có bước sóng khác nhau. Giá trị của $d$ và $L$ trong mỗi thử nghiệm lần lượt là 0,1 cm và 10 m. Kết quả các thử nghiệm được thể hiện trong Bảng 3.<br><i>Bảng 3</i><table class='w-full text-center border-collapse border border-gray-300 mt-2 mb-3 text-xs bg-white'><tr><th class='border border-gray-300 p-1.5'>Thử nghiệm</th><th class='border border-gray-300 p-1.5'>$\\lambda$ (nm)</th><th class='border border-gray-300 p-1.5'>$x$ (cm)</th></tr><tr><td class='border border-gray-300 p-1.5'>7</td><td class='border border-gray-300 p-1.5'>650</td><td class='border border-gray-300 p-1.5'>2,6</td></tr><tr><td class='border border-gray-300 p-1.5'>8</td><td class='border border-gray-300 p-1.5'>700</td><td class='border border-gray-300 p-1.5'>2,8</td></tr><tr><td class='border border-gray-300 p-1.5'>9</td><td class='border border-gray-300 p-1.5'>750</td><td class='border border-gray-300 p-1.5'>3,0</td></tr></table></div>Việc bố trí phòng thí nghiệm cần đảm bảo tất cả các nguồn ánh sáng bên ngoài không được lọt vào bên trong nhằm mục đích nào sau đây?",
  "options": [
   "A. Để tránh các nguồn ánh sáng khả kiến khác gây nhiễu không cần thiết.",
   "B. Để ngăn chặn bức xạ cực tím và tia gamma làm xáo trộn mô hình thí nghiệm.",
   "C. Để loại bỏ nhiệt dư thừa ra khỏi phòng.",
   "D. Để đảm bảo việc bố trí các thiết bị thí nghiệm không bị xáo trộn."
  ],
  "correctAnswer": "A",
  "explanation": "Hệ vân giao thoa trên màn rất mờ; ánh sáng khả kiến từ bên ngoài lọt vào sẽ chồng lên màn, làm nhiễu và che mất các vạch sáng tối.\nChặn ánh sáng ngoài giúp chỉ còn ánh sáng đơn sắc của nguồn thí nghiệm tạo vân giao thoa.\nKết luận: Chọn A.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_06",
  "sourceQuestionIndex": 21
 },
 {
  "id": 916082,
  "type": "multiple_choice",
  "content": "Nếu trong Thí nghiệm 2, một thử nghiệm khác được tiến hành trong đó $L$ bằng 60 m, thì $x$ có thể nhận giá trị nào sau đây?",
  "options": [
   "A. 8,75 cm.",
   "B. 10,0 cm.",
   "C. 12,5 cm.",
   "D. 15,0 cm."
  ],
  "correctAnswer": "D",
  "explanation": "Từ Bảng 2: $L=20$ m cho $x=5{,}0$ cm; $L=30$ m cho $x=7{,}5$ cm; $L=40$ m cho $x=10{,}0$ cm.\n$x$ tỉ lệ thuận với $L$ ($x=0{,}25L$ với $x$ tính bằng cm, $L$ tính bằng m).\nKhi $L=60$ m: $x=0{,}25\\times60=15{,}0$ cm.\nKết luận: Chọn D.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_06",
  "sourceQuestionIndex": 22
 },
 {
  "id": 916083,
  "type": "fill_blank",
  "content": "Điền số thích hợp vào chỗ trống<br>Khoảng vân được định nghĩa là khoảng cách giữa hai vạch sáng, hoặc hai vạch tối liên tiếp. Khi đó, trong:<br>Thử nghiệm 4, khoảng vân bằng ___ cm<br>Thử nghiệm 5, khoảng vân bằng ___ cm<br>Thử nghiệm 6, khoảng vân bằng ___ cm.",
  "options": [],
  "correctAnswer": "1,25; 1,875; 2,5",
  "explanation": "$x$ là khoảng cách từ vạch sáng trung tâm ($n=0$) đến vạch sáng thứ 4 ($n=4$) nên $x$ bằng 4 khoảng vân, khoảng vân $i=\\dfrac{x}{4}$.\nThử nghiệm 4: $i=\\dfrac{5{,}0}{4}=1{,}25$ cm.\nThử nghiệm 5: $i=\\dfrac{7{,}5}{4}=1{,}875$ cm.\nThử nghiệm 6: $i=\\dfrac{10{,}0}{4}=2{,}5$ cm.\nKết luận: Điền lần lượt 1,25; 1,875; 2,5.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_06",
  "sourceQuestionIndex": 23
 },
 {
  "id": 916084,
  "type": "true_false",
  "content": "Mỗi phát biểu sau đây là đúng hay sai?<br>Từ kết quả thu được ở 3 thí nghiệm, nhóm sinh viên đã thực hiện phân tích và rút ra các phát biểu dưới đây.",
  "options": [],
  "propositions": [
   "1) Nếu giữ nguyên $d$ và $L$, khi $\\lambda$ tăng thì $x$ giảm.",
   "2) Nếu giữ nguyên $d$ và $\\lambda$, khi $L$ tăng thì $x$ tăng.",
   "3) Nếu giữ nguyên $L$ và $\\lambda$, khi $d$ tăng thì $x$ tăng.",
   "4) Nếu giữ nguyên $d$, tăng đồng thời cả $L$ và $\\lambda$ thì $x$ giảm."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "true",
   "2": "false",
   "3": "false"
  },
  "explanation": "1) Sai: Bảng 3 cho thấy $\\lambda$ tăng (650 → 750 nm) thì $x$ tăng (2,6 → 3,0 cm).\n2) Đúng: Bảng 2 cho thấy $L$ tăng (20 → 40 m) thì $x$ tăng (5,0 → 10,0 cm).\n3) Sai: Bảng 1 cho thấy $d$ tăng (0,1 → 0,3 cm) thì $x$ giảm (2,50 → 0,83 cm).\n4) Sai: $x$ tỉ lệ thuận với cả $L$ và $\\lambda$ nên tăng đồng thời cả hai thì $x$ tăng, không giảm.\nKết luận: 1) Sai; 2) Đúng; 3) Sai; 4) Sai.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_06",
  "sourceQuestionIndex": 24
 },
 {
  "id": 916085,
  "type": "multiple_choice",
  "content": "Dựa trên quy trình được sử dụng trong thử nghiệm 3 và Hình 2, góc $\\theta$ được đo từ tâm của hai khe tới vạch sáng thứ 4 ($n=4$) trên hình ảnh giao thoa được xác định theo biểu thức nào sau đây?",
  "options": [
   "A. $\\theta = \\sin^{-1}\\dfrac{0{,}83}{10}$.",
   "B. $\\theta = \\sin^{-1}\\dfrac{0{,}83}{1000}$.",
   "C. $\\theta = \\tan^{-1}\\dfrac{0{,}83}{10}$.",
   "D. $\\theta = \\tan^{-1}\\dfrac{0{,}83}{1000}$."
  ],
  "correctAnswer": "D",
  "explanation": "Trong thử nghiệm 3 (Bảng 1), $x=0{,}83$ cm và khoảng cách từ hai khe tới màn $L=10$ m $=1000$ cm.\nGóc $\\theta$ thỏa mãn $\\tan\\theta=\\dfrac{x}{L}=\\dfrac{0{,}83}{1000}$ (hai độ dài cùng đơn vị cm).\nVậy $\\theta=\\tan^{-1}\\dfrac{0{,}83}{1000}$.\nKết luận: Chọn D.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_06",
  "sourceQuestionIndex": 25
 },
 {
  "id": 916086,
  "type": "fill_blank",
  "content": "<div class='p-4 mb-5 bg-slate-50 border-l-4 border-purple-500 rounded-r-xl text-sm text-gray-700 leading-relaxed'><b>Đọc văn bản sau và trả lời các câu hỏi từ 26 đến 30:</b><br>Hai nhà khoa học dưới đây đưa ra quan điểm của họ về hai cách thức mà tiến hóa xảy ra.<br><i>Nhà khoa học 1</i><br>Sự tiến hóa xảy ra nhờ chọn lọc tự nhiên. Các đột biến ngẫu nhiên liên tục xảy ra trong quần thể, một trong số này dẫn đến hình thành các đặc điểm thích nghi, giúp cho loài có thể sống sót trước những sự thay đổi cụ thể của môi trường. Điều này có nghĩa là những cá thể nào có kiểu gen quy định kiểu hình giúp tăng khả năng sống sót và khả năng sinh sản thì cá thể đó sẽ có nhiều cơ hội đóng góp các gen của mình cho thế hệ sau. Ngược lại, những cá thể có kiểu gen quy định kiểu hình kém thích nghi và khả năng sinh sản kém thì tần số alen quy định các kiểu hình này sẽ ngày một giảm ở các thế hệ sau.<br>Một ví dụ điển hình ở hươu cao cổ như sau. tổ tiên của hươu cao cổ có nhiều kích cỡ cổ khác nhau, tuy nhiên chiều dài cổ trung bình của chúng ngắn hơn nhiều so với chiều dài cổ trung bình của hươu cao cổ ngày nay. Nhưng vì nguồn cung cấp thức ăn cho chúng bị hạn chế, nên những cá thể có cổ dài có khả năng lấy thức ăn tốt hơn, chính vì thế mà tăng khả năng sống sót của chúng, và đặc điểm cổ dài này được truyền lại cho các thế hệ sau. Do đó mà tỉ lệ cá thể có cổ dài lớn dần qua các thế hệ tiếp theo.<br><i>Nhà khoa học 2</i><br>Sự tiến hóa xảy ra nhờ sự kế thừa các đặc điểm có được. Các đặc điểm mà một thành viên riêng lẻ của một loài có được trong suốt cuộc đời của nó sẽ được truyền lại cho con cái của nó. Do đó, các đặc điểm của mỗi thế hệ phải được giải thích bởi tất cả những thay đổi xảy ra ở các thế hệ trước. Điều này bao gồm cả nguyên nhân do sự thay đổi môi trường, hoạt động quá sức của cơ thể, hay một chấn thương từ các thế hệ trước...<br>Vẫn xét đến ví dụ về hươu cao cổ. Tổ tiên của hươu cao cổ có cổ ngắn và do đó chúng phải vươn cổ để vươn tới lá cây là nguồn thức ăn chính của chúng. Việc phải vươn cổ mỗi ngày để tìm kiếm thức ăn lặp đi lặp lại khiến cổ chúng dài ra thêm mỗi ngày. Và các đặc điểm này được truyền lại dần cho các cá thể của các thế hệ tiếp theo, và sự kiếm ăn liên tục làm cho mỗi thế hệ hươu cao cổ đều có cổ dài hơn một chút, cho đến thế hệ bây giờ.</div>Điền từ/cụm từ thích hợp vào chỗ trống dưới đây:<br>Nhà khoa học 1 cho rằng tiến hóa xảy ra nhờ ___.",
  "options": [],
  "correctAnswer": "chọn lọc tự nhiên",
  "explanation": "Ngay câu đầu phần của nhà khoa học 1: “Sự tiến hóa xảy ra nhờ chọn lọc tự nhiên.”\nKết luận: Điền “chọn lọc tự nhiên”.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_06",
  "sourceQuestionIndex": 26
 },
 {
  "id": 916087,
  "type": "multiple_choice",
  "content": "Cho các đặc điểm sau đây:<br>(1) Tầm nhìn kém.<br>(2) Những vết sẹo trên cơ thể.<br>(3) Màu lông.<br>Theo quan điểm của nhà khoa học 2 thì đặc điểm nào có thể di truyền được?",
  "options": [
   "A. Chỉ đặc điểm (1).",
   "B. Chỉ đặc điểm (2).",
   "C. Đặc điểm (1) và (3).",
   "D. Cả ba đặc điểm (1), (2), (3)."
  ],
  "correctAnswer": "D",
  "explanation": "Nhà khoa học 2 cho rằng mọi đặc điểm cá thể có được trong đời, kể cả do môi trường, hoạt động quá sức hay chấn thương, đều được truyền lại cho con cái.\nTầm nhìn kém, vết sẹo trên cơ thể và màu lông đều thuộc các đặc điểm như vậy theo quan điểm này.\nKết luận: Chọn D.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_06",
  "sourceQuestionIndex": 27
 },
 {
  "id": 916088,
  "type": "multiple_choice",
  "content": "Nhà khoa học 1 cho rằng sự tiến hóa của hươu cao cổ về chiếc cổ dài là",
  "options": [
   "A. một đặc điểm thích nghi do sử dụng quá mức các cơ ở cổ qua nhiều thế hệ.",
   "B. là tính trạng có lợi do đột biến ngẫu nhiên trong quần thể.",
   "C. là sự thích ứng của cơ thể bằng cách hình thành đột biến trước sự thay đổi của môi trường.",
   "D. là đặc điểm kém thích nghi do đột biến ngẫu nhiên trong quần thể."
  ],
  "correctAnswer": "B",
  "explanation": "Nhà khoa học 1 giải thích bằng đột biến ngẫu nhiên và chọn lọc tự nhiên: cá thể cổ dài lấy thức ăn tốt hơn, sống sót và sinh sản nhiều hơn nên tỉ lệ cổ dài tăng dần.\nCổ dài là tính trạng có lợi xuất phát từ biến dị/đột biến ngẫu nhiên trong quần thể, không phải do vươn cổ quá mức.\nKết luận: Chọn B.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_06",
  "sourceQuestionIndex": 28
 },
 {
  "id": 916089,
  "type": "true_false",
  "content": "Đặc điểm tiến hóa nào sau đây là phù hợp với sự tiến hóa theo quan điểm của nhà khoa học 2?",
  "options": [],
  "propositions": [
   "1) Diễn ra một cách nhanh chóng và liên tục.",
   "2) Cơ quan nào hoạt động nhiều thì liên tục phát triển.",
   "3) Các cá thể có đột biến sẽ giúp chúng thích nghi tốt hơn dẫn đến tăng khả năng sống sót."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "true",
   "2": "false"
  },
  "explanation": "1) Sai: theo nhà khoa học 2, đặc điểm có được tích lũy dần qua từng thế hệ (mỗi thế hệ cổ dài hơn một chút), tiến hóa diễn ra chậm và dần dần, không nhanh chóng.\n2) Đúng: cơ quan hoạt động nhiều (vươn cổ tìm thức ăn) thì phát triển liên tục và đặc điểm này được kế thừa, đúng quan điểm nhà khoa học 2.\n3) Sai: đột biến giúp thích nghi, tăng khả năng sống sót là quan điểm chọn lọc tự nhiên của nhà khoa học 1.\nKết luận: 1) Sai; 2) Đúng; 3) Sai.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_06",
  "sourceQuestionIndex": 29
 },
 {
  "id": 916090,
  "type": "multiple_choice",
  "content": "Chiều cao trung bình của một người trưởng thành ngày nay cao hơn đáng kể so với chiều cao trung bình của một người trưởng thành cách đây 1000 năm. Nếu chứng minh được sự gia tăng chiều cao ở người là do tiến hóa, thì quan điểm của nhà khoa học 1 sẽ có thể tương đương với quan điểm nào sau đây?",
  "options": [
   "A. Những người có xu hướng cao hơn về mặt di truyền thì có khả năng sinh sản lớn hơn.",
   "B. Sự cải tiến về mặt dinh dưỡng và y học đã làm gia tăng chiều cao trung bình, và mức tăng trưởng này được di truyền qua các thế hệ.",
   "C. Sự chênh lệch chiều cao không phải là một tính trạng có được do đột biến.",
   "D. Chiều cao được tích lũy dần qua từng thế hệ để phù hợp với sự tiến hóa đứng thẳng của người."
  ],
  "correctAnswer": "A",
  "explanation": "Theo nhà khoa học 1, tiến hóa do chọn lọc tự nhiên: cá thể có kiểu gen quy định kiểu hình có lợi sẽ sinh sản nhiều hơn và truyền gen cho thế hệ sau.\nÁp dụng cho chiều cao: người có xu hướng cao hơn về mặt di truyền có khả năng sinh sản lớn hơn nên chiều cao trung bình tăng dần.\nCác phương án còn lại nói về đặc điểm có được do dinh dưỡng/y học hoặc tích lũy dần, thuộc quan điểm nhà khoa học 2.\nKết luận: Chọn A.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_06",
  "sourceQuestionIndex": 30
 },
 {
  "id": 916091,
  "type": "multiple_choice",
  "content": "<div class='p-4 mb-5 bg-slate-50 border-l-4 border-purple-500 rounded-r-xl text-sm text-gray-700 leading-relaxed'><b>Đọc văn bản sau và trả lời các câu hỏi từ 31 đến 35:</b><br>Máy đo khúc xạ mắt là thiết bị y tế chuyên dụng dùng để xác định các tật khúc xạ của mắt nhằm xác định xem mắt thuộc loại bình thường, cận thị, viễn thị hay loạn thị. Việc đo khúc xạ sẽ giúp phát hiện sớm và chính xác các bệnh lí về tật khúc xạ. Đây là một bước quan trọng trong quá trình thăm khám để có biện pháp xử lí phù hợp.<br>Máy đo khúc xạ mắt hoạt động dựa trên nguyên lí chụp ảnh võng mạc thông qua khu vực đồng tử (Pupil Zone Imaging Method), phương pháp này thông thường sử dụng diode siêu phát quang (SLD) và thiết bị CCD để thu được hình ảnh chất lượng cao của võng mạc.<br>Dưới đây là thí nghiệm mô tả nguyên lí hoạt động của máy đo khúc xạ.<br>Mô hình mắt đơn giản có thể được tạo ra bằng cách sử dụng quả bóng bàn với đường kính 40 mm. Bằng cách sơn bên trong màu đen để đại diện cho nhãn cầu và thêm một thấu kính nhựa, mô hình sẽ mô phỏng được khả năng khúc xạ ánh sáng của mắt. Một miếng giấy màu đỏ có thể được gắn vào phía đối diện để đại diện cho “võng mạc”.<br>Để mô tả 3 loại mắt cận thị, viễn thị và mắt bình thường, người ta sử dụng 3 quả bóng bàn giống nhau gắn 3 thấu kính nhựa có tiêu cự 3 cm như nhau, chỉ khác vị trí đặt miếng giấy màu đỏ (võng mạc) cách thấu kính nhựa các khoảng 3 cm (với mắt thường); 2,5 cm với mắt viễn thị và 3,5 cm với mắt cận thị (Hình 1).<img src='file/vlcma-kh06-cau31.png' class='mt-3 mb-3 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><i>Hình 1. Mô hình mắt được làm bằng quả bóng bàn và thấu kính nhựa</i><br>Đặt một điện thoại thông minh cách mô hình 0,5 m và chụp ảnh võng mạc từng trường hợp ở chế độ bật flash ta thu được 3 ảnh tương ứng (Hình 2).<img src='file/vlcma-kh06-cau31-2.png' class='mt-3 mb-3 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><i>Hình 2. Ảnh chụp “võng mạc” từ ba mô hình mắt</i><br>Mô hình này có hạn chế đó là không thể điều tiết được do thấu kính bằng nhựa trong mô hình này không thể thay đổi tiêu cự được. Điều này cũng tương tự với mắt người bị lão hoá. Một mô hình mắt diễn tả tốt hơn nguyên tắc hoạt động của mắt đó là mô hình thấu kính nước. Công thức tính tiêu cự thấu kính theo chiết suất tỉ đối giữa thấu kính và môi trường ngoài $n$ và bán kính cong của thấu kính $R_1$, $R_2$ là<br>$\\dfrac{1}{f}=(n-1).\\left(\\dfrac{1}{R_1}+\\dfrac{1}{R_2}\\right)$<br>Khi dùng thấu kính nước được bao bởi màng cao su trong suốt, bằng cách thay đổi bán kính cong ta có thể thay đổi tiêu cự của thấu kính.<br>Công thức thấu kính: $d$ là giá trị đại số khoảng cách từ vật tới thấu kính, $d'$ là giá trị đại số khoảng cách từ ảnh tới thấu kính, $f$ là tiêu cự của thấu kính tuân theo công thức và quy ước sau:<br>$\\dfrac{1}{f}=\\dfrac{1}{d}+\\dfrac{1}{d'}$; $d'=\\dfrac{df}{d-f}$ ($d'&gt;0$: ảnh thật; $d'&lt;0$: ảnh ảo); $d=\\dfrac{d'f}{d'-f}$ ($d&gt;0$: vật thật; $d&lt;0$: vật ảo); $f=\\dfrac{dd'}{d+d'}$ ($f&gt;0$: thấu kính hội tụ; $f&lt;0$: thấu kính phân kì).</div>Phương pháp chụp ảnh khu vực đồng tử (Pupil Zone Imaging Method) bản chất là chụp ảnh",
  "options": [
   "A. vùng đồng tử.",
   "B. võng mạc.",
   "C. hình dạng mắt.",
   "D. võng mạc và đồng tử."
  ],
  "correctAnswer": "B",
  "explanation": "Bài đọc nêu máy hoạt động dựa trên nguyên lí chụp ảnh võng mạc thông qua khu vực đồng tử.\nĐồng tử chỉ là đường đi của ánh sáng, đối tượng được chụp là võng mạc.\nKết luận: Chọn B.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_06",
  "sourceQuestionIndex": 31
 },
 {
  "id": 916092,
  "type": "multiple_choice",
  "content": "Mô hình mắt thường được mô tả ở trên giống với mắt người trong thực tế nào nhất?",
  "options": [
   "A. Mắt người bình thường có thể điều tiết được.",
   "B. Mắt người bình thường về già không điều tiết được.",
   "C. Mắt người cận thị, điều tiết được.",
   "D. Mắt người viễn thị, điều tiết được."
  ],
  "correctAnswer": "B",
  "explanation": "Mô hình mắt thường có võng mạc cách thấu kính 3 cm, bằng tiêu cự, giống mắt bình thường.\nNhưng thấu kính nhựa không thay đổi được tiêu cự nên mô hình không điều tiết được, giống mắt người bình thường về già bị lão hoá.\nKết luận: Chọn B.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_06",
  "sourceQuestionIndex": 32
 },
 {
  "id": 916093,
  "type": "fill_blank",
  "content": "<i>Điền số tự nhiên thích hợp vào chỗ trống:</i><br>Để sửa tật viễn thị của mô hình mắt viễn thị: Một vật AB ở rất xa sẽ cho ảnh A'B' nằm ở cách thấu kính mắt viễn thị ___ cm. Nếu đặt trước mô hình mắt viễn thị một thấu kính hội tụ K, A'B' trở thành vật ảo ($d&lt;0$) đối với thấu kính K, thì tạo ra ảnh thật nằm trên võng mạc của mô hình này. Độ lớn tiêu cự là ___ cm.",
  "options": [],
  "correctAnswer": "3; 15",
  "explanation": "Vật ở rất xa cho ảnh tại tiêu điểm của thấu kính mắt, cách thấu kính một khoảng bằng tiêu cự $f=3$ cm (võng mạc mắt viễn thị chỉ cách thấu kính 2,5 cm nên ảnh nằm sau võng mạc).\nĐặt thấu kính K sát trước mắt: A'B' là vật ảo đối với K với $d=-3$ cm, ảnh thật cần tạo trên võng mạc nên $d'=2{,}5$ cm.\nTiêu cự của K: $f_K=\\dfrac{dd'}{d+d'}=\\dfrac{(-3)(2{,}5)}{-3+2{,}5}=15$ cm.\nKết luận: Điền lần lượt 3; 15.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_06",
  "sourceQuestionIndex": 33
 },
 {
  "id": 916094,
  "type": "true_false",
  "content": "Khi chụp ảnh “võng mạc”, vệt sáng trên “võng mạc” sẽ trở thành vật sáng đối với thấu kính mắt rồi được máy ảnh chụp lại thành Hình 2. Dựa vào vị trí của vệt sáng trong các ảnh, xét tính đúng sai của các nhận định về ảnh chụp “võng mạc” của các mô hình mắt dưới đây:",
  "options": [],
  "propositions": [
   "1) Hình 2c là ảnh chụp võng mạc mô hình mắt bình thường.<img src='file/vlcma-kh06-cau34-1.png' class='mt-3 mb-3 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'>",
   "2) Hình 2b là ảnh chụp võng mạc mô hình mắt viễn thị.<img src='file/vlcma-kh06-cau34-2.png' class='mt-3 mb-3 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'>",
   "3) Hình 2a là ảnh chụp võng mạc mô hình mắt cận thị.<img src='file/vlcma-kh06-cau34-3.png' class='mt-3 mb-3 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'>"
  ],
  "correctAnswer": {
   "0": "true",
   "1": "true",
   "2": "true"
  },
  "explanation": "Ở mắt bình thường, vệt sáng phản xạ từ võng mạc lấp đầy đồng tử, ảnh chụp cho vệt đỏ đều ở giữa như Hình 2c.\nỞ mắt viễn thị, vệt sáng trong ảnh chụp lệch lên phía trên (nửa trên đỏ, nửa dưới trắng) như Hình 2b và sơ đồ kèm theo.\nỞ mắt cận thị, vệt sáng lệch xuống phía dưới (nửa dưới đỏ, nửa trên sáng trắng) như Hình 2a và sơ đồ kèm theo.\nCả ba nhận định đều khớp với vị trí vệt sáng trong Hình 2.\nKết luận: 1) Đúng; 2) Đúng; 3) Đúng.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_06",
  "sourceQuestionIndex": 34
 },
 {
  "id": 916095,
  "type": "fill_blank",
  "content": "<i>Điền số thập phân thích hợp vào ô trống (làm tròn đến chữ số thập phân thứ nhất, ngăn cách giữa phần nguyên và phần thập phân bằng dấu “,”):</i><br>Nếu thay thấu kính trong mô hình mắt bằng một thấu kính làm từ cao su trong suốt có chứa nước, bán kính cong bằng nhau. Để mô hình mắt này có thể điều tiết với cả 3 vị trí võng mạc kể trên, tỉ số giữa bán kính cong cực đại chia cho bán kính cực tiểu tối thiểu phải bằng ___ lần.",
  "options": [],
  "correctAnswer": "1,4",
  "explanation": "Để ảnh của vật ở xa nằm trên võng mạc, tiêu cự thấu kính phải bằng khoảng cách từ thấu kính tới võng mạc: cần điều tiết được $f$ từ 2,5 cm (viễn thị) đến 3,5 cm (cận thị).\nVới $R_1=R_2=R$: $\\dfrac{1}{f}=(n-1)\\dfrac{2}{R}$ nên $f$ tỉ lệ thuận với $R$.\nTỉ số bán kính cong cực đại trên cực tiểu bằng tỉ số tiêu cự cực đại trên cực tiểu: $\\dfrac{3{,}5}{2{,}5}=1{,}4$.\nKết luận: Điền 1,4.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_06",
  "sourceQuestionIndex": 35
 },
 {
  "id": 916096,
  "type": "multiple_select",
  "content": "<div class='p-4 mb-5 bg-slate-50 border-l-4 border-purple-500 rounded-r-xl text-sm text-gray-700 leading-relaxed'><b>Đọc văn bản sau và trả lời các câu hỏi từ 36 đến 40:</b><br>Ếch cây Brasil (<i>Hyla faber</i>) trao đổi khí qua cả da và phổi. Sự trao đổi khí của ếch phụ thuộc vào nhiệt độ môi trường xung quanh. Một số thí nghiệm được thực hiện để xác định sự phụ thuộc này.<br><i>Thí nghiệm 1</i><br>Năm mươi con ếch được đặt trong một môi trường nhân tạo, mô phỏng môi trường sống tự nhiên của chúng. Nhiệt độ có sự thay đổi từ $5^\\circ\\text{C}$ đến $25^\\circ\\text{C}$ và giữ ổn định trong một khoảng thời gian trước mỗi lần thay đổi nhiệt độ liên tiếp. Lượng oxygen hấp thụ bởi phổi và da của ếch mỗi giờ được đo và kết quả thu được tính trung bình và ghi lại, thể hiện trong bảng 1.<table class='w-full text-center border-collapse border border-gray-300 mt-2 mb-3 text-xs bg-white'><tr><th class='border border-gray-300 p-1.5'>Nhiệt độ (°C)</th><th class='border border-gray-300 p-1.5'>Số mol khí $\\text{O}_2$ hấp thụ/giờ qua da</th><th class='border border-gray-300 p-1.5'>Số mol khí $\\text{O}_2$ hấp thụ/giờ qua phổi</th></tr><tr><td class='border border-gray-300 p-1.5'>5</td><td class='border border-gray-300 p-1.5'>15,4</td><td class='border border-gray-300 p-1.5'>8,3</td></tr><tr><td class='border border-gray-300 p-1.5'>10</td><td class='border border-gray-300 p-1.5'>22,7</td><td class='border border-gray-300 p-1.5'>35,1</td></tr><tr><td class='border border-gray-300 p-1.5'>15</td><td class='border border-gray-300 p-1.5'>43,6</td><td class='border border-gray-300 p-1.5'>64,9</td></tr><tr><td class='border border-gray-300 p-1.5'>20</td><td class='border border-gray-300 p-1.5'>42,1</td><td class='border border-gray-300 p-1.5'>73,5</td></tr><tr><td class='border border-gray-300 p-1.5'>25</td><td class='border border-gray-300 p-1.5'>40,4</td><td class='border border-gray-300 p-1.5'>78,7</td></tr></table><i>Thí nghiệm 2</i><br>Năm mươi con ếch tương tự được đặt trong cùng điều kiện như thí nghiệm 1. Đối với thí nghiệm này, đo lượng carbon dioxide loại bỏ qua da và phổi. Các kết quả được ghi chép lại trong bảng 2.<table class='w-full text-center border-collapse border border-gray-300 mt-2 mb-3 text-xs bg-white'><tr><th class='border border-gray-300 p-1.5'>Nhiệt độ (°C)</th><th class='border border-gray-300 p-1.5'>Số mol khí $\\text{CO}_2$ giải phóng/giờ qua da</th><th class='border border-gray-300 p-1.5'>Số mol khí $\\text{CO}_2$ giải phóng/giờ qua phổi</th></tr><tr><td class='border border-gray-300 p-1.5'>5</td><td class='border border-gray-300 p-1.5'>18,9</td><td class='border border-gray-300 p-1.5'>2,1</td></tr><tr><td class='border border-gray-300 p-1.5'>10</td><td class='border border-gray-300 p-1.5'>43,8</td><td class='border border-gray-300 p-1.5'>12,7</td></tr><tr><td class='border border-gray-300 p-1.5'>15</td><td class='border border-gray-300 p-1.5'>79,2</td><td class='border border-gray-300 p-1.5'>21,3</td></tr><tr><td class='border border-gray-300 p-1.5'>20</td><td class='border border-gray-300 p-1.5'>91,6</td><td class='border border-gray-300 p-1.5'>21,9</td></tr><tr><td class='border border-gray-300 p-1.5'>25</td><td class='border border-gray-300 p-1.5'>96,5</td><td class='border border-gray-300 p-1.5'>21,4</td></tr></table></div>Ếch cây Brasil trao đổi khí thông qua",
  "options": [
   "A. bề mặt da.",
   "B. hệ thống ống khí.",
   "C. phổi.",
   "D. mang."
  ],
  "correctAnswer": [
   "A",
   "C"
  ],
  "explanation": "Bài đọc nêu ngay từ đầu: ếch cây Brasil trao đổi khí qua cả da và phổi.\nẾch không trao đổi khí qua hệ thống ống khí (côn trùng) hay mang (cá, ấu trùng).\nKết luận: Chọn A và C.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_06",
  "sourceQuestionIndex": 36
 },
 {
  "id": 916097,
  "type": "multiple_choice",
  "content": "Kết quả thí nghiệm 1 cho biết tổng lượng oxygen hấp thụ trong 1 giờ",
  "options": [
   "A. bị ảnh hưởng bởi nhiệt độ.",
   "B. không phụ thuộc vào nhiệt độ.",
   "C. là một dấu hiệu cho thấy sự khỏe mạnh của ếch cây Brasil.",
   "D. luôn nhỏ hơn tổng hợp carbon dioxide bị loại bỏ mỗi giờ."
  ],
  "correctAnswer": "A",
  "explanation": "Cộng lượng $\\text{O}_2$ hấp thụ qua da và qua phổi: ở $5^\\circ\\text{C}$ là $15{,}4+8{,}3=23{,}7$ mol/giờ; ở $15^\\circ\\text{C}$ là $43{,}6+64{,}9=108{,}5$ mol/giờ; ở $25^\\circ\\text{C}$ là $40{,}4+78{,}7=119{,}1$ mol/giờ.\nTổng lượng oxygen hấp thụ thay đổi rõ theo nhiệt độ.\nKết luận: Chọn A.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_06",
  "sourceQuestionIndex": 37
 },
 {
  "id": 916098,
  "type": "multiple_choice",
  "content": "Trong thí nghiệm 2, tổng lượng $\\text{CO}_2$ bị loại bỏ mỗi giờ ở nhiệt độ $17^\\circ\\text{C}$ gần nhất với",
  "options": [
   "A. 21 mol/giờ.",
   "B. 85 mol/giờ.",
   "C. 106 mol/giờ.",
   "D. 115 mol/giờ."
  ],
  "correctAnswer": "C",
  "explanation": "Tổng $\\text{CO}_2$ loại bỏ ở $15^\\circ\\text{C}$: $79{,}2+21{,}3=100{,}5$ mol/giờ.\nỞ $20^\\circ\\text{C}$: $91{,}6+21{,}9=113{,}5$ mol/giờ.\nNội suy tuyến tính tại $17^\\circ\\text{C}$: $100{,}5+\\dfrac{2}{5}(113{,}5-100{,}5)\\approx105{,}7$ mol/giờ, gần nhất với 106 mol/giờ.\nKết luận: Chọn C.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_06",
  "sourceQuestionIndex": 38
 },
 {
  "id": 916099,
  "type": "multiple_choice",
  "content": "Trên cơ sở kết quả của các thí nghiệm, người ta có thể đưa ra kết luận khi nhiệt độ tăng thì",
  "options": [
   "A. $\\text{O}_2$ do phổi hấp thụ tăng, $\\text{CO}_2$ do da thải ra giảm.",
   "B. $\\text{O}_2$ do phổi hấp thụ tăng, $\\text{CO}_2$ do da thải ra tăng.",
   "C. $\\text{O}_2$ do phổi hấp thụ giảm, $\\text{CO}_2$ do phổi thải ra tăng.",
   "D. $\\text{O}_2$ do phổi hấp thụ giảm, $\\text{CO}_2$ do phổi thải ra giảm."
  ],
  "correctAnswer": "B",
  "explanation": "Bảng 1: $\\text{O}_2$ hấp thụ qua phổi tăng từ 8,3 lên 78,7 mol/giờ khi nhiệt độ tăng từ $5^\\circ\\text{C}$ đến $25^\\circ\\text{C}$.\nBảng 2: $\\text{CO}_2$ thải ra qua da tăng từ 18,9 lên 96,5 mol/giờ.\nVậy khi nhiệt độ tăng, $\\text{O}_2$ do phổi hấp thụ tăng và $\\text{CO}_2$ do da thải ra tăng.\nKết luận: Chọn B.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_06",
  "sourceQuestionIndex": 39
 },
 {
  "id": 916100,
  "type": "drag_drop",
  "content": "Bộ phận cho [1] từ môi trường ngoài khuếch tán vào trong tế bào (hoặc máu) và [2] khuếch tán từ tế bào (hoặc máu) ra ngoài gọi là [3].",
  "choices": [
   "$\\text{CO}_2$",
   "$\\text{O}_2$",
   "bề mặt trao đổi khí",
   "bề mặt da"
  ],
  "correctAnswer": [
   "$\\text{O}_2$",
   "$\\text{CO}_2$",
   "bề mặt trao đổi khí"
  ],
  "explanation": "Trao đổi khí là quá trình $\\text{O}_2$ từ môi trường ngoài khuếch tán vào tế bào (hoặc máu) và $\\text{CO}_2$ khuếch tán từ tế bào (hoặc máu) ra ngoài.\nBộ phận thực hiện quá trình này gọi là bề mặt trao đổi khí.\nKết luận: Ô [1] là $\\text{O}_2$; ô [2] là $\\text{CO}_2$; ô [3] là bề mặt trao đổi khí.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_06",
  "sourceQuestionIndex": 40
 }
];
