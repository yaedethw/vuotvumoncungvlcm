// Câu hỏi của đề tsa_toan_06 — tách riêng để web chỉ tải khi học sinh mở đề này.
(window.allExamsData = window.allExamsData || {})["tsa_toan_06"] = [
 {
  "id": 9301,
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
  "explanation": "Cấp số cộng có hiệu $u_{n+1}-u_n$ không đổi.\nA: $u_n=\\dfrac{n^3+3}{3}$, hiệu phụ thuộc vào $n$ nên không phải cấp số cộng.\nB: $u_n=n^2+n$, $u_{n+1}-u_n=2n+2$ phụ thuộc vào $n$ nên không phải cấp số cộng.\nC: với $n\\in\\mathbb{N}^*$, $u_n=|2n+1|=2n+1$, hiệu hai số hạng liên tiếp bằng $2$ nên là cấp số cộng.\nD: $u_n=\\dfrac{2n-3}{5}$, hiệu hai số hạng liên tiếp bằng $\\dfrac{2}{5}$ nên là cấp số cộng.\nKết luận: chọn C và D."
 },
 {
  "id": 9302,
  "type": "multiple_choice",
  "content": "Tuổi của một nhóm học viên tham gia câu lạc bộ múa truyền thống được khảo sát ngẫu nhiên như sau:<br>19&nbsp;&nbsp;27&nbsp;&nbsp;22&nbsp;&nbsp;19&nbsp;&nbsp;21&nbsp;&nbsp;27&nbsp;&nbsp;27&nbsp;&nbsp;22.<br>Trung vị của mẫu số liệu trên là",
  "options": [
   "A. 20.",
   "B. 21.",
   "C. 23.",
   "D. 22."
  ],
  "correctAnswer": "D",
  "explanation": "Sắp xếp mẫu số liệu theo thứ tự không giảm: $19; 19; 21; 22; 22; 27; 27; 27$.\nMẫu có $8$ số liệu nên trung vị là trung bình cộng của số liệu thứ $4$ và thứ $5$.\nTrung vị bằng $\\dfrac{22+22}{2}=22$.\nKết luận: chọn D."
 },
 {
  "id": 9303,
  "type": "fill_blank",
  "content": "Điền số thích hợp vào chỗ trống:<br>Giá trị của $\\lim\\limits_{x\\to2}\\dfrac{x^2-4}{x-2}$ bằng ___.",
  "options": [],
  "correctAnswer": "4",
  "explanation": "Ta có $x^2-4=(x-2)(x+2)$.\nVới $x\\ne2$, $\\dfrac{x^2-4}{x-2}=x+2$.\nDo đó $\\lim\\limits_{x\\to2}\\dfrac{x^2-4}{x-2}=\\lim\\limits_{x\\to2}(x+2)=4$.\nKết luận: điền $4$."
 },
 {
  "id": 9304,
  "type": "multiple_choice",
  "content": "Cho $a, b$ là hai số thực dương bất kì. Mệnh đề nào sau đây là đúng?",
  "options": [
   "A. $\\log\\left(\\dfrac{a^2}{b}\\right)=2\\log a-\\log b$.",
   "B. $\\log\\left(\\dfrac{a^2}{b}\\right)=\\dfrac{1}{2}\\log a-\\log b$.",
   "C. $\\log\\left(\\dfrac{a^2}{b}\\right)=\\dfrac{1}{2}\\log a+\\log b$.",
   "D. $\\log\\left(\\dfrac{a^2}{b}\\right)=2\\log a+\\log b$."
  ],
  "correctAnswer": "A",
  "explanation": "Áp dụng tính chất logarit của một thương và của một lũy thừa:\n$\\log\\left(\\dfrac{a^2}{b}\\right)=\\log(a^2)-\\log b=2\\log a-\\log b$.\nĐây chính là mệnh đề ở phương án A.\nKết luận: chọn A."
 },
 {
  "id": 9305,
  "type": "fill_blank",
  "content": "Điền số tự nhiên thích hợp vào chỗ trống:<br>Cho hàm số $y=f(x)$ xác định trên $\\mathbb{R}$, liên tục tại $x=1$ và $\\lim\\limits_{x\\to1}[2f(x)+1]=15$. Giá trị $f(1)$ bằng ___.",
  "options": [],
  "correctAnswer": "7",
  "explanation": "Từ giả thiết, $\\lim\\limits_{x\\to1}f(x)=\\dfrac{15-1}{2}=7$.\nHàm số liên tục tại $x=1$ nên $f(1)=\\lim\\limits_{x\\to1}f(x)=7$.\nKết luận: điền $7$."
 },
 {
  "id": 9306,
  "type": "multiple_choice",
  "content": "Hàm số nào có đồ thị như đường cong ở hình vẽ dưới đây?<br><img src='file/vlcma-toan06-cau06.png' class='mt-3 mb-3 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'>",
  "options": [
   "A. $y=3^x$.",
   "B. $y=\\left(\\dfrac{1}{3}\\right)^x$.",
   "C. $y=\\log_3x$.",
   "D. $y=\\log_{\\frac{1}{3}}x$."
  ],
  "correctAnswer": "B",
  "explanation": "Đồ thị đi qua điểm $(0;1)$, giảm dần và đi qua điểm $(-1;3)$.\nKiểm tra hàm $y=\\left(\\dfrac{1}{3}\\right)^x$: tại $x=0$, $y=1$; tại $x=-1$, $y=3$, và hàm nghịch biến, khớp với đồ thị.\nCác hàm còn lại không thỏa mãn đồng thời các đặc điểm trên.\nKết luận: chọn B."
 },
 {
  "id": 9307,
  "type": "fill_blank",
  "content": "Điền số thập phân thích hợp vào chỗ trống và dùng dấu phẩy phân cách giữa phần nguyên và phần thập phân.<br>Một vật thể được giới hạn bởi hai mặt phẳng $x=0$, $x=2$ và thiết diện của vật thể bị cắt bởi mặt phẳng vuông góc với trục $Ox$ tại điểm có hoành độ $x$ ($0\\le x\\le2$) là một tam giác có diện tích bằng $\\sqrt{3}(12-3x^2)$.<br>Thể tích của vật thể này là ___ (đvtt). (Kết quả làm tròn đến hàng phần mười)",
  "options": [],
  "correctAnswer": "27,7",
  "explanation": "Diện tích thiết diện tại hoành độ $x$ là $S(x)=\\sqrt{3}(12-3x^2)$.\nThể tích $V=\\int_0^2 S(x)\\,dx=\\sqrt{3}\\int_0^2(12-3x^2)\\,dx$.\n$V=\\sqrt{3}\\left[12x-x^3\\right]_0^2=\\sqrt{3}(24-8)=16\\sqrt{3}\\approx27{,}7$.\nKết luận: điền $27,7$."
 },
 {
  "id": 9308,
  "type": "multiple_choice",
  "content": "Trong không gian với hệ trục tọa độ $Oxyz$, đường thẳng $\\Delta$ đi qua điểm $A(2;-1;2)$ và nhận vectơ $\\vec{u}(-1;2;-1)$ làm vectơ chỉ phương có phương trình chính tắc là",
  "options": [
   "A. $\\dfrac{x-1}{2}=\\dfrac{y+2}{-1}=\\dfrac{z-1}{2}$.",
   "B. $\\dfrac{x+1}{2}=\\dfrac{y-2}{-1}=\\dfrac{z+1}{2}$.",
   "C. $\\dfrac{x+2}{-1}=\\dfrac{y-1}{2}=\\dfrac{z+2}{-1}$.",
   "D. $\\dfrac{x-2}{-1}=\\dfrac{y+1}{2}=\\dfrac{z-2}{-1}$."
  ],
  "correctAnswer": "D",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><line x1=\"85\" y1=\"185\" x2=\"285\" y2=\"185\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"285,185 273,180 273,190\" fill=\"#1e3a8a\"/><text x=\"291\" y=\"200\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">x</text><line x1=\"85\" y1=\"185\" x2=\"185\" y2=\"128\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"185,128 173,130 179,140\" fill=\"#1e3a8a\"/><text x=\"191\" y=\"125\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">y</text><line x1=\"85\" y1=\"185\" x2=\"85\" y2=\"30\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"85,30 80,42 90,42\" fill=\"#1e3a8a\"/><text x=\"70\" y=\"27\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">z</text><circle cx=\"85\" cy=\"185\" r=\"3.2\" fill=\"#d97706\"/><text x=\"68\" y=\"201\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">O</text><line x1=\"105\" y1=\"118\" x2=\"268\" y2=\"66\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"185\" y1=\"92\" x2=\"238\" y2=\"75\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><polygon points=\"238,75 224,74 230,85\" fill=\"#d97706\"/><text x=\"250\" y=\"60\" font-size=\"17\" font-weight=\"700\" fill=\"#d97706\">Δ</text><text x=\"205\" y=\"105\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">u⃗ = (−1; 2; −1)</text><line x1=\"185\" y1=\"92\" x2=\"185\" y2=\"185\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"185\" y1=\"185\" x2=\"85\" y2=\"185\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><circle cx=\"185\" cy=\"92\" r=\"3.2\" fill=\"#d97706\"/><text x=\"127\" y=\"80\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A(2; −1; 2)</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Đường thẳng Δ qua A(2; −1; 2) với vectơ chỉ phương u⃗ = (−1; 2; −1) trong Oxyz</div></div>Đường thẳng qua $A(2;-1;2)$ với vectơ chỉ phương $\\vec{u}(-1;2;-1)$ có phương trình chính tắc:\n$\\dfrac{x-2}{-1}=\\dfrac{y-(-1)}{2}=\\dfrac{z-2}{-1}$, tức $\\dfrac{x-2}{-1}=\\dfrac{y+1}{2}=\\dfrac{z-2}{-1}$.\nKết luận: chọn D.<br><b>Cách thuần túy:</b> Câu này hỏi phương trình trong hệ trục nên không thể bỏ hẳn tọa độ; phần hình học là: $\\Delta$ là đường thẳng duy nhất qua $A$ và song song với hướng có các độ dời theo ba trục tỉ lệ $-1:2:-1$. Do đó khi đi từ $A(2;-1;2)$ tới một điểm $(x;y;z)$ trên $\\Delta$, ba độ dời $x-2$, $y+1$, $z-2$ phải tỉ lệ với $-1,2,-1$, tức $\\dfrac{x-2}{-1}=\\dfrac{y+1}{2}=\\dfrac{z-2}{-1}$. Chọn D."
 },
 {
  "id": 9309,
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
  "explanation": "Đạo hàm: $y'=3\\cos x-7\\sin x$.\n1) Khẳng định $y'=3\\cos x+7\\sin x$ là Sai.\n2) $y'(\\pi)=3\\cos\\pi-7\\sin\\pi=-3$, khẳng định là Đúng.\nKết luận: 1) Sai; 2) Đúng."
 },
 {
  "id": 9310,
  "type": "multiple_choice",
  "content": "Cho các hàm số $y=f(x)$, $y=g(x)$, hai đường thẳng $x=a$, $x=c$ và hoành độ giao điểm $x=b$ của hai đồ thị như hình vẽ.<br><img src='file/vlcma-toan06-cau10.png' class='mt-3 mb-3 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Diện tích của hình phẳng giới hạn bởi các đồ thị hàm số $y=f(x)$, $y=g(x)$ và hai đường thẳng $x=a$, $x=c$ được tính bởi công thức nào sau đây?",
  "options": [
   "A. $S=\\int_a^b[f(x)-g(x)]dx+\\int_b^c[g(x)-f(x)]dx$.",
   "B. $S=\\left|\\int_a^c[g(x)-f(x)]dx\\right|$.",
   "C. $S=\\int_a^c[g(x)-f(x)]dx$.",
   "D. $S=\\int_a^c[f(x)-g(x)]dx$."
  ],
  "correctAnswer": "A",
  "explanation": "Hai đồ thị cắt nhau tại hoành độ $x=b$.\nTrên đoạn $[a;b]$, đồ thị $y=f(x)$ nằm trên đồ thị $y=g(x)$ nên phần diện tích là $\\int_a^b[f(x)-g(x)]\\,dx$.\nTrên đoạn $[b;c]$, đồ thị $y=g(x)$ nằm trên đồ thị $y=f(x)$ nên phần diện tích là $\\int_b^c[g(x)-f(x)]\\,dx$.\nCộng hai phần được công thức ở phương án A.\nKết luận: chọn A."
 },
 {
  "id": 9311,
  "type": "fill_blank",
  "content": "Điền số thích hợp vào chỗ trống:<br>Một căn phòng dạng hình hộp chữ nhật với chiều dài 8 m, chiều rộng 6 m và chiều cao 3 m. Người ta dự định đóng cố định hai chiếc đinh để treo hai bức tranh. Chiếc đinh A ở vị trí chính giữa bức tường 8 m và cách trần 1 m, chiếc đinh B ở vị trí chính giữa bức tường 6 m và cách trần 1 m. Chọn hệ trục tọa độ $Oxyz$ như hình vẽ sau (đơn vị: mét).<br><img src='file/vlcma-toan06-cau11.png' class='mt-3 mb-3 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Khoảng cách giữa hai chiếc đinh là ___ mét.",
  "options": [],
  "correctAnswer": "5",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"65,200 173,200 173,128 65,128\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\"/><polygon points=\"173,200 261,144 261,72 173,128\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\"/><polygon points=\"65,128 173,128 261,72 153,72\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\"/><line x1=\"65\" y1=\"200\" x2=\"153\" y2=\"144\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"153\" y1=\"144\" x2=\"261\" y2=\"144\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"153\" y1=\"144\" x2=\"153\" y2=\"72\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"65\" y1=\"200\" x2=\"173\" y2=\"200\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"173\" y1=\"200\" x2=\"261\" y2=\"144\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"65\" y1=\"200\" x2=\"65\" y2=\"128\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"173\" y1=\"200\" x2=\"173\" y2=\"128\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"261\" y1=\"144\" x2=\"261\" y2=\"72\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"65\" y1=\"128\" x2=\"173\" y2=\"128\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"173\" y1=\"128\" x2=\"261\" y2=\"72\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"261\" y1=\"72\" x2=\"153\" y2=\"72\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"153\" y1=\"72\" x2=\"65\" y2=\"128\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"109\" y1=\"124\" x2=\"119\" y2=\"152\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><text x=\"130\" y=\"132\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\">AB = 5 m</text><line x1=\"109\" y1=\"124\" x2=\"109\" y2=\"100\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"119\" y1=\"152\" x2=\"119\" y2=\"128\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><text x=\"62\" y=\"112\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">1 m</text><line x1=\"84.0\" y1=\"118.0\" x2=\"90.0\" y2=\"110.0\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"128.0\" y1=\"90.0\" x2=\"134.0\" y2=\"82.0\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"89.0\" y1=\"132.0\" x2=\"95.0\" y2=\"124.0\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"143.0\" y1=\"132.0\" x2=\"149.0\" y2=\"124.0\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><circle cx=\"109\" cy=\"124\" r=\"3.2\" fill=\"#d97706\"/><text x=\"37\" y=\"116\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A(0; 4; 2)</text><circle cx=\"119\" cy=\"152\" r=\"3.2\" fill=\"#d97706\"/><text x=\"127\" y=\"170\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B(3; 0; 2)</text><text x=\"112\" y=\"214\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">6 m</text><text x=\"92\" y=\"178\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">8 m</text><text x=\"38\" y=\"168\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">3 m</text><circle cx=\"65\" cy=\"200\" r=\"3.2\" fill=\"#d97706\"/><text x=\"49\" y=\"216\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">O</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Phòng hộp 8×6×3 m, đinh A(0; 4; 2) và B(3; 0; 2) cách trần 1 m, AB = 5 m</div></div>Theo hệ trục trong hình, đinh $A$ nằm giữa bức tường dài $8$ m và cách trần $1$ m nên $A(0;4;2)$.\nĐinh $B$ nằm giữa bức tường rộng $6$ m và cách trần $1$ m nên $B(3;0;2)$.\nKhoảng cách $AB=\\sqrt{(3-0)^2+(0-4)^2+(2-2)^2}=\\sqrt{9+16}=5$ m.\nKết luận: điền $5$.<br><b>Cách thuần túy:</b> Hai đinh cùng cách trần $1$ m nên đoạn $AB$ song song với mặt phẳng trần (và mặt sàn); khoảng cách cần tìm bằng khoảng cách giữa hai hình chiếu vuông góc của chúng lên mặt sàn. Hai hình chiếu này là trung điểm của hai cạnh kề nhau của hình chữ nhật sàn $8\\text{ m}\\times6\\text{ m}$: một cạnh của tam giác vuông tạo bởi hai trung điểm và góc chung của hai bức tường dài $\\dfrac{8}{2}=4$ m, cạnh kia dài $\\dfrac{6}{2}=3$ m. Theo định lí Pythagore, $AB=\\sqrt{4^2+3^2}=5$ m. Điền $5$."
 },
 {
  "id": 9312,
  "type": "fill_blank",
  "content": "Điền số nguyên thích hợp vào chỗ trống:<br>Cho hàm số $y=x^4-2mx^3+m^2x^2+5$ với $m$ là tham số thực, có đồ thị $(C_m)$. Tổng các giá trị của $m$ để đồ thị $(C_m)$ có một điểm cực trị $P(1;6)$ bằng ___.",
  "options": [],
  "correctAnswer": "2",
  "explanation": "Điểm $P(1;6)$ thuộc đồ thị nên $1-2m+m^2+5=6$, tức $m^2-2m=0$, suy ra $m=0$ hoặc $m=2$.\nĐạo hàm $y'=4x^3-6mx^2+2m^2x$; tại điểm cực trị $x=1$ phải có $y'(1)=0$, tức $4-6m+2m^2=0$, suy ra $m=1$ hoặc $m=2$.\nGiá trị chung là $m=2$; khi đó $y'=4x(x-1)(x-2)$ đổi dấu tại $x=1$ nên $P$ đúng là điểm cực trị.\nTổng các giá trị của $m$ bằng $2$.\nKết luận: điền $2$."
 },
 {
  "id": 9313,
  "type": "multiple_choice",
  "content": "Có bao nhiêu mặt phẳng song song với cả hai đường thẳng chéo nhau cho trước?",
  "options": [
   "A. 0.",
   "B. 1.",
   "C. 2.",
   "D. Vô số."
  ],
  "correctAnswer": "D",
  "explanation": "Hai đường thẳng chéo nhau xác định hai phương không song song với nhau.\nMọi mặt phẳng có hai phương đó làm phương của mặt phẳng đều song song với cả hai đường thẳng.\nCó vô số mặt phẳng như vậy (chỉ cần tịnh tiến mặt phẳng theo phương vuông góc với nó).\nKết luận: chọn D."
 },
 {
  "id": 9314,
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
  "explanation": "Tổng số học sinh là $2+3+4+6+5=20$, vị trí trung vị là $\\dfrac{20}{2}=10$.\nTần số tích lũy đến hết nhóm $[4;6)$ là $2+3+4=9$, đến hết nhóm $[6;8)$ là $15$, nên nhóm chứa trung vị là $[6;8)$.\nTrung vị $M_e=6+\\dfrac{10-9}{6}\\cdot2=6+\\dfrac{1}{3}\\approx6,33$.\nKết luận: [1] là $[6;8)$; [2] là $6,33$."
 },
 {
  "id": 9315,
  "type": "fill_blank",
  "content": "Điền số nguyên thích hợp vào chỗ trống:<br>Trong hệ tọa độ $Oxy$, cho hai điểm $A(m;3)$ và $B(6;m+2)$ cùng nằm bên phải đối với trục tung (với $m$ là tham số). Biết độ dài đoạn $AB=25$. Giá trị của $m$ bằng ___.",
  "options": [],
  "correctAnswer": "21",
  "explanation": "$AB^2=(6-m)^2+(m+2-3)^2=(m-6)^2+(m-1)^2$.\nTừ $AB=25$: $(m-6)^2+(m-1)^2=625$, rút gọn được $m^2-7m-294=0$.\nGiải phương trình: $m=21$ hoặc $m=-14$.\nHai điểm cùng nằm bên phải trục tung nên hoành độ của $A$ là $m>0$, do đó $m=21$.\nKết luận: điền $21$."
 },
 {
  "id": 9316,
  "type": "multiple_choice",
  "content": "Cho hàm số $f(x)=x^2-3ax+2a^2$, trong đó $a>0$ là tham số. Diện tích $S$ của hình phẳng giới hạn bởi đồ thị hàm số $f(x)$ và trục hoành trên đoạn $[0;3a]$ bằng",
  "options": [
   "A. $\\dfrac{3}{2}a^3$.",
   "B. $\\dfrac{5}{6}a^3$.",
   "C. $\\dfrac{7}{3}a^2$.",
   "D. $\\dfrac{11}{6}a^3$."
  ],
  "correctAnswer": "D",
  "explanation": "$f(x)=(x-a)(x-2a)$, đồ thị cắt trục hoành tại $x=a$ và $x=2a$.\nMột nguyên hàm của $f$ là $F(x)=\\dfrac{x^3}{3}-\\dfrac{3a}{2}x^2+2a^2x$.\n$F(0)=0$, $F(a)=\\dfrac{5a^3}{6}$, $F(2a)=\\dfrac{2a^3}{3}$, $F(3a)=\\dfrac{3a^3}{2}$.\nDiện tích $S=\\left|F(a)-F(0)\\right|+\\left|F(2a)-F(a)\\right|+\\left|F(3a)-F(2a)\\right|=\\dfrac{5a^3}{6}+\\dfrac{a^3}{6}+\\dfrac{5a^3}{6}=\\dfrac{11}{6}a^3$.\nKết luận: chọn D."
 },
 {
  "id": 9317,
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
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"162,62 60,195 215,195\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\"/><polygon points=\"162,62 215,195 265,150\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\"/><polygon points=\"162,172 60,195 215,195\" fill=\"rgba(37,99,235,.16)\" stroke=\"none\"/><line x1=\"60\" y1=\"195\" x2=\"110\" y2=\"150\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"110\" y1=\"150\" x2=\"265\" y2=\"150\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"162\" y1=\"62\" x2=\"110\" y2=\"150\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"60\" y1=\"195\" x2=\"265\" y2=\"150\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"215\" y1=\"195\" x2=\"110\" y2=\"150\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"60\" y1=\"195\" x2=\"215\" y2=\"195\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"215\" y1=\"195\" x2=\"265\" y2=\"150\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"162\" y1=\"62\" x2=\"60\" y2=\"195\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"162\" y1=\"62\" x2=\"215\" y2=\"195\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"162\" y1=\"62\" x2=\"265\" y2=\"150\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"162,62 162,172 240,172\" fill=\"rgba(217,119,6,.13)\" stroke=\"none\"/><line x1=\"162\" y1=\"62\" x2=\"162\" y2=\"172\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"162\" y1=\"172\" x2=\"240\" y2=\"172\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"162\" y1=\"62\" x2=\"240\" y2=\"172\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><polyline points=\"162,158 176,158 176,172\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\"/><path d=\"M 222 172 A 18 18 0 0 1 228 158\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\"/><text x=\"198\" y=\"166\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\">45°</text><line x1=\"223.5\" y1=\"180.5\" x2=\"231.5\" y2=\"186.5\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"248.5\" y1=\"158.0\" x2=\"256.5\" y2=\"164.0\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><circle cx=\"162\" cy=\"62\" r=\"3.2\" fill=\"#d97706\"/><text x=\"157\" y=\"53\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">S</text><circle cx=\"60\" cy=\"195\" r=\"3.2\" fill=\"#d97706\"/><text x=\"44\" y=\"211\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><circle cx=\"215\" cy=\"195\" r=\"3.2\" fill=\"#d97706\"/><text x=\"221\" y=\"211\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><circle cx=\"265\" cy=\"150\" r=\"3.2\" fill=\"#d97706\"/><text x=\"273\" y=\"158\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text><circle cx=\"110\" cy=\"150\" r=\"3.2\" fill=\"#d97706\"/><text x=\"93\" y=\"153\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">D</text><circle cx=\"162\" cy=\"172\" r=\"3.2\" fill=\"#d97706\"/><text x=\"146\" y=\"188\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">O</text><circle cx=\"240\" cy=\"172\" r=\"3.2\" fill=\"#d97706\"/><text x=\"248\" y=\"186\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">M</text><text x=\"122\" y=\"214\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">AB = 4 cm</text><text x=\"186\" y=\"186\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">OM = 2</text><text x=\"128\" y=\"120\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">SO = 2</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Chóp tứ giác đều cạnh đáy 4 cm, M trung điểm BC, OM = SO = 2 cm, góc SMO = 45°</div></div>1) Đáy là hình vuông cạnh $4$ cm nên diện tích đáy bằng $4^2=16\\ \\text{cm}^2$: Đúng.\nGọi $M$ là trung điểm một cạnh đáy, $OM=2$ cm và góc giữa mặt bên với mặt đáy là $\\widehat{SMO}=45^\\circ$ nên chiều cao $SO=OM\\tan45^\\circ=2$ cm.\nDiện tích tam giác $OAB$ bằng một phần tư diện tích đáy, tức $4\\ \\text{cm}^2$.\n2) Thể tích khối chóp $S.OAB$ bằng $\\dfrac{1}{3}\\cdot SO\\cdot S_{OAB}=\\dfrac{1}{3}\\cdot2\\cdot4=\\dfrac{8}{3}\\ \\text{cm}^3$, không phải $\\dfrac{32}{3}\\ \\text{cm}^3$: Sai.\nKết luận: 1) Đúng; 2) Sai.<br><b>Cách thuần túy:</b> 1) Đáy $ABCD$ là hình vuông cạnh $4$ cm nên $S_{ABCD}=4^2=16\\text{ cm}^2$: Đúng.<br>2) Gọi $M$ là trung điểm của một cạnh đáy. Vì chóp đều, $OM\\perp$ cạnh đáy đó và $SM\\perp$ cạnh đáy đó, nên góc giữa mặt bên với mặt đáy là $\\widehat{SMO}=45^\\circ$. Lại có $OM=\\dfrac{4}{2}=2$ cm và tam giác $SOM$ vuông tại $O$, nên chiều cao $SO=OM\\tan45^\\circ=2$ cm. Hai đường chéo của hình vuông chia đáy thành bốn tam giác bằng nhau nên $S_{OAB}=\\dfrac{16}{4}=4\\text{ cm}^2$. Vậy $V_{S.OAB}=\\dfrac13\\cdot SO\\cdot S_{OAB}=\\dfrac13\\cdot2\\cdot4=\\dfrac83\\text{ cm}^3\\ne\\dfrac{32}{3}\\text{ cm}^3$: Sai."
 },
 {
  "id": 9318,
  "type": "fill_blank",
  "content": "Điền số nguyên dương thích hợp vào chỗ trống:<br>Biết rằng trong khai triển của $(ax+b)^n$, số hạng chứa $x^k$ có dạng $C_n^{\\,n-k}(ax)^kb^{\\,n-k}$ hay $C_n^{\\,n-k}a^kb^{\\,n-k}x^k$ với $k\\in\\mathbb{N}$, $k\\le n$.<br>Hệ số của $x^4$ trong khai triển $\\left(x+\\dfrac{1}{x^3}\\right)^{20}$ là ___.",
  "options": [],
  "correctAnswer": "4845",
  "explanation": "Số hạng tổng quát của khai triển là $C_{20}^{k}x^k\\left(\\dfrac{1}{x^3}\\right)^{20-k}=C_{20}^{k}x^{4k-60}$.\nĐể được $x^4$ cần $4k-60=4$, tức $k=16$.\nHệ số cần tìm là $C_{20}^{16}=C_{20}^{4}=4845$.\nKết luận: điền $4845$."
 },
 {
  "id": 9319,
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
  "explanation": "1) Lần thứ nhất có $4$ cách, lần thứ hai còn $3$ cách nên không gian mẫu có $4\\cdot3=12$ phần tử: Đúng.\n2) Nếu thẻ thứ nhất ghi số lẻ thì còn lại $1$ thẻ lẻ trong $3$ thẻ, xác suất thẻ thứ hai ghi số lẻ là $\\dfrac{1}{3}$, không phải $\\dfrac{1}{6}$: Sai.\n3) Nếu thẻ thứ nhất ghi số chẵn thì còn lại $2$ thẻ lẻ trong $3$ thẻ, xác suất thẻ thứ hai ghi số lẻ là $\\dfrac{2}{3}$, không phải $\\dfrac{1}{2}$: Sai.\nKết luận: 1) Đúng; 2) Sai; 3) Sai."
 },
 {
  "id": 9320,
  "type": "fill_blank",
  "content": "Điền số nguyên thích hợp vào chỗ trống.<br>Cho hàm số $y=f(x)$ liên tục trên $\\mathbb{R}$. Gọi $G(x)$, $F(x)$ lần lượt là nguyên hàm của $f(x)$ và $f(x)-6x+4$ trên $\\mathbb{R}$. Biết $F(x)=G(x)+H(x)$ và đồ thị hai hàm số $y=F(x)$ và $y=G(x)$ cắt nhau tại một điểm có hoành độ bằng 1. Giá trị của biểu thức $H(2)$ bằng ___.",
  "options": [],
  "correctAnswer": "-5",
  "explanation": "$H(x)=F(x)-G(x)$ nên $H'(x)=[f(x)-6x+4]-f(x)=-6x+4$.\nDo đó $H(x)=-3x^2+4x+C$ với $C$ là hằng số.\nĐồ thị $y=F(x)$ và $y=G(x)$ cắt nhau tại hoành độ $x=1$ nên $H(1)=0$, tức $-3+4+C=0$, suy ra $C=-1$.\nVậy $H(2)=-3\\cdot4+4\\cdot2-1=-5$.\nKết luận: điền $-5$."
 },
 {
  "id": 9321,
  "type": "multiple_choice",
  "content": "Cho hàm số $y=f(x)$ có đồ thị như hình vẽ dưới đây:<br><img src='file/vlcma-toan06-cau21.png' class='mt-3 mb-3 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Biết $\\int_{-2}^{-1}f(x)dx=\\int_{1}^{2}f(x)dx=\\dfrac{-3}{2}$ và $\\int_{-1}^{0}f(x)dx=\\dfrac{4}{3}$. Diện tích phần hình phẳng được gạch chéo trong hình vẽ trên là",
  "options": [
   "A. $S=\\dfrac{13}{3}$.",
   "B. $S=\\dfrac{17}{3}$.",
   "C. $S=-\\dfrac{5}{3}$.",
   "D. $S=\\dfrac{7}{6}$."
  ],
  "correctAnswer": "B",
  "explanation": "Phần gạch chéo gồm bốn phần trên các đoạn $[-2;-1]$, $[-1;0]$, $[0;1]$, $[1;2]$.\nTrên $[-2;-1]$ và $[1;2]$ đồ thị nằm dưới trục hoành, diện tích mỗi phần bằng $\\left|\\dfrac{-3}{2}\\right|=\\dfrac{3}{2}$.\nĐồ thị đối xứng qua trục tung nên $\\int_0^1f(x)\\,dx=\\int_{-1}^0f(x)\\,dx=\\dfrac{4}{3}$; diện tích mỗi phần trên $[-1;0]$ và $[0;1]$ bằng $\\dfrac{4}{3}$.\nTổng diện tích $S=2\\cdot\\dfrac{3}{2}+2\\cdot\\dfrac{4}{3}=3+\\dfrac{8}{3}=\\dfrac{17}{3}$.\nKết luận: chọn B."
 },
 {
  "id": 9322,
  "type": "fill_blank",
  "content": "Điền số nguyên hoặc phân số tối giản vào vị trí thích hợp<br>Bảng số liệu sau cho biết khối lượng hải sản (đơn vị: $kg$) mỗi ngày ngư dân đã đánh bắt được trong vòng 30 ngày:<br><table class='w-full text-center border-collapse border border-gray-300 mt-2 mb-3 text-sm'><tr><th class='border border-gray-300 px-2 py-1'>Khối lượng</th><td class='border border-gray-300 px-2 py-1'>$[90;100)$</td><td class='border border-gray-300 px-2 py-1'>$[100;110)$</td><td class='border border-gray-300 px-2 py-1'>$[110;120)$</td><td class='border border-gray-300 px-2 py-1'>$[120;130)$</td><td class='border border-gray-300 px-2 py-1'>$[130;140)$</td><td class='border border-gray-300 px-2 py-1'>$[140;150)$</td></tr><tr><th class='border border-gray-300 px-2 py-1'>Số ngày</th><td class='border border-gray-300 px-2 py-1'>6</td><td class='border border-gray-300 px-2 py-1'>7</td><td class='border border-gray-300 px-2 py-1'>4</td><td class='border border-gray-300 px-2 py-1'>6</td><td class='border border-gray-300 px-2 py-1'>4</td><td class='border border-gray-300 px-2 py-1'>3</td></tr></table>Mẫu số liệu trên có trung vị bằng ___ và khoảng tứ phân vị bằng ___.",
  "options": [],
  "correctAnswer": "115; 1135/42",
  "explanation": "Cỡ mẫu $n=30$. Tần số tích lũy các nhóm lần lượt là $6; 13; 17; 23; 27; 30$.\nVị trí trung vị $\\dfrac{n}{2}=15$ thuộc nhóm $[110;120)$ nên trung vị $M_e=110+\\dfrac{15-13}{4}\\cdot10=115$.\nTứ phân vị thứ nhất ở vị trí $\\dfrac{n}{4}=7,5$, thuộc nhóm $[100;110)$: $Q_1=100+\\dfrac{7,5-6}{7}\\cdot10=\\dfrac{715}{7}$.\nTứ phân vị thứ ba ở vị trí $\\dfrac{3n}{4}=22,5$, thuộc nhóm $[120;130)$: $Q_3=120+\\dfrac{22,5-17}{6}\\cdot10=\\dfrac{775}{6}$.\nKhoảng tứ phân vị $Q_3-Q_1=\\dfrac{775}{6}-\\dfrac{715}{7}=\\dfrac{1135}{42}$.\nKết luận: điền $115$ và $\\dfrac{1135}{42}$."
 },
 {
  "id": 9323,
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
  "explanation": "Hàm số xác định khi $\\dfrac{x+1}{x-2}>0$, tức $x&lt;-1$ hoặc $x>2$.\nKhi $x\\to-1^-$ hoặc $x\\to2^+$ thì $\\dfrac{x+1}{x-2}\\to0^+$ nên $y\\to-\\infty$: đồ thị có hai tiệm cận đứng $x=-1$ và $x=2$.\nKhi $x\\to\\pm\\infty$ thì $\\dfrac{x+1}{x-2}\\to1$ nên $y\\to0$: đồ thị có một tiệm cận ngang $y=0$.\nKết luận: [1] là tiệm cận ngang; [2] là $y=0$; [3] là tiệm cận đứng."
 },
 {
  "id": 9324,
  "type": "fill_blank",
  "content": "Điền số nguyên dương thích hợp vào chỗ trống.<br>Có ___ cặp số nguyên dương $(x;y)$ thỏa mãn $4^x-3^{2y+2}=295$.",
  "options": [],
  "correctAnswer": "1",
  "explanation": "Viết lại phương trình: $(2^x)^2-(3^{y+1})^2=295$, tức $(2^x-3^{y+1})(2^x+3^{y+1})=295=5\\cdot59$.\nHai thừa số đều dương và thừa số thứ hai lớn hơn thừa số thứ nhất nên chỉ có hai khả năng: $(1;295)$ hoặc $(5;59)$.\nTrường hợp $(1;295)$ cho $2^x=\\dfrac{1+295}{2}=148$, không phải lũy thừa của $2$.\nTrường hợp $(5;59)$ cho $2^x=\\dfrac{5+59}{2}=32$ và $3^{y+1}=\\dfrac{59-5}{2}=27$, tức $x=5$, $y=2$.\nVậy có đúng $1$ cặp số nguyên dương thỏa mãn.\nKết luận: điền $1$."
 },
 {
  "id": 9325,
  "type": "multiple_choice",
  "content": "Gia đình Dương gồm 6 người: ông bà, bố mẹ và hai chị em Dương, cùng nhau đi xem phim. Vị trí ngồi của gia đình trong rạp chiếu phim là 6 ghế ngồi liền nhau. Vì hai chị em Dương còn bé nên mẹ muốn ngồi giữa hai chị em để dễ dàng quan sát. Ông và bà muốn ngồi cạnh nhau. Bố thì không có yêu cầu gì. Có bao nhiêu cách sắp xếp để thỏa mãn hết yêu cầu của mọi thành viên trong gia đình Dương?",
  "options": [
   "A. 72.",
   "B. 15.",
   "C. 24.",
   "D. 80."
  ],
  "correctAnswer": "C",
  "explanation": "Coi khối gồm hai chị em và mẹ ngồi giữa là một khối: hai chị em đổi chỗ cho nhau được $2$ cách.\nCoi ông và bà là một khối: trong khối có $2$ cách sắp xếp.\nXếp ba khối (khối mẹ và hai chị em, khối ông bà, bố) vào hàng ghế có $3!$ cách.\nTổng số cách là $2\\cdot2\\cdot3!=24$.\nKết luận: chọn C."
 },
 {
  "id": 9326,
  "type": "true_false",
  "content": "Cho $M=2+2^2+2^3+2^4+\\ldots+2^{2024}$.<br>Xét tính đúng sai của các khẳng định sau:",
  "options": [],
  "propositions": [
   "$M$ chia hết cho 3.",
   "$M$ chia hết cho 4.",
   "$M$ chia hết cho 15."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false",
   "2": "true"
  },
  "explanation": "Tổng cấp số nhân: $M=2^{2025}-2$.\n1) $M=2^{2025}-2\\equiv2-2=0\\pmod{3}$ nên $M$ chia hết cho $3$: Đúng.\n2) Các số hạng từ $2^2$ trở đi đều chia hết cho $4$, còn số hạng đầu bằng $2$ nên $M\\equiv2\\pmod{4}$, không chia hết cho $4$: Sai.\n3) $2^{2025}=2^{4\\cdot506+1}\\equiv2\\pmod{5}$ nên $M\\equiv0\\pmod{5}$; kết hợp với $M$ chia hết cho $3$ và $\\gcd(3,5)=1$ suy ra $M$ chia hết cho $15$: Đúng.\nKết luận: 1) Đúng; 2) Sai; 3) Đúng."
 },
 {
  "id": 9327,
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
  "explanation": "1) Quỹ đạo là đường tròn tâm $I(3;2)$, bán kính $5$: $(x-3)^2+(y-2)^2=25$.\n2) $IA=\\sqrt{\\left(-\\dfrac{9}{5}-3\\right)^2+\\left(-\\dfrac{22}{5}-2\\right)^2}=\\sqrt{\\left(\\dfrac{24}{5}\\right)^2+\\left(\\dfrac{32}{5}\\right)^2}=8$. Khoảng cách ngắn nhất từ $A$ tới đường tròn bằng $IA-R=8-5=3$.\n3) Tại $M(-2;2)$, điểm trái nhất của đường tròn, vật chuyển động ngược chiều kim đồng hồ nên vận tốc hướng thẳng xuống; sau khi dây đứt vật chuyển động thẳng theo tiếp tuyến tại $M$, là đường thẳng đứng $x=-2$, tức $x+2=0$.\nKết luận: [1] là $(x-3)^2+(y-2)^2=25$; [2] là $3$; [3] là $x+2=0$."
 },
 {
  "id": 9328,
  "type": "fill_blank",
  "content": "Điền số nguyên thích hợp vào chỗ trống.<br>Một hình lập phương cạnh bằng 1 bị một mặt phẳng cắt theo thiết diện là một hình lục giác đều. Biết rằng diện tích của thiết diện đó là $\\dfrac{a\\sqrt{3}}{b}$ với $\\dfrac{a}{b}$ là phân số tối giản và $a,b\\in\\mathbb{N}^*$. Giá trị của biểu thức $a+b=$___.",
  "options": [],
  "correctAnswer": "7",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"80,200 215,200 215,65 80,65\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\"/><polygon points=\"215,200 270,165 270,30 215,65\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\"/><polygon points=\"80,65 215,65 270,30 135,30\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\"/><line x1=\"80\" y1=\"200\" x2=\"135\" y2=\"165\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"135\" y1=\"165\" x2=\"270\" y2=\"165\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"135\" y1=\"165\" x2=\"135\" y2=\"30\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"80\" y1=\"200\" x2=\"215\" y2=\"200\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"215\" y1=\"200\" x2=\"215\" y2=\"65\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"215\" y1=\"65\" x2=\"80\" y2=\"65\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"80\" y1=\"65\" x2=\"80\" y2=\"200\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"215\" y1=\"200\" x2=\"270\" y2=\"165\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"215\" y1=\"65\" x2=\"270\" y2=\"30\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"80\" y1=\"65\" x2=\"135\" y2=\"30\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"270\" y1=\"165\" x2=\"270\" y2=\"30\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"270\" y1=\"30\" x2=\"135\" y2=\"30\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"242,182 270,98 202,30 107,48 80,132 147,200\" fill=\"rgba(217,119,6,.13)\" stroke=\"none\"/><polygon points=\"242,182 270,98 202,30 107,48 80,132 147,200\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2.5\"/><line x1=\"238.5\" y1=\"185.5\" x2=\"246.5\" y2=\"179.5\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"266.0\" y1=\"100.5\" x2=\"274.0\" y2=\"94.5\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"198.5\" y1=\"33.0\" x2=\"206.5\" y2=\"27.0\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"103.5\" y1=\"50.5\" x2=\"111.5\" y2=\"44.5\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"76.0\" y1=\"135.5\" x2=\"84.0\" y2=\"129.5\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"143.5\" y1=\"203.0\" x2=\"151.5\" y2=\"197.0\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><circle cx=\"242\" cy=\"182\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"270\" cy=\"98\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"202\" cy=\"30\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"107\" cy=\"48\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"80\" cy=\"132\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"147\" cy=\"200\" r=\"3.2\" fill=\"#d97706\"/><text x=\"128\" y=\"120\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\">cạnh lục giác = √2/2</text><text x=\"128\" y=\"222\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">cạnh lập phương = 1</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Thiết diện lục giác đều qua trung điểm sáu cạnh của lập phương cạnh 1, cạnh lục giác √2/2</div></div>Thiết diện lục giác đều của hình lập phương cạnh $1$ có các đỉnh là trung điểm của sáu cạnh của hình lập phương.\nCạnh của lục giác đều bằng khoảng cách giữa hai trung điểm kề nhau: $\\sqrt{\\left(\\dfrac{1}{2}\\right)^2+\\left(\\dfrac{1}{2}\\right)^2}=\\dfrac{\\sqrt{2}}{2}$.\nDiện tích lục giác đều cạnh $s$ là $\\dfrac{3\\sqrt{3}}{2}s^2=\\dfrac{3\\sqrt{3}}{2}\\cdot\\dfrac{1}{2}=\\dfrac{3\\sqrt{3}}{4}$.\nVậy $a=3$, $b=4$ và $a+b=7$.\nKết luận: điền $7$.<br><b>Cách thuần túy:</b> Thiết diện lục giác đều có tâm trùng tâm hình lập phương và sáu đỉnh là trung điểm của sáu cạnh của hình lập phương (các cạnh đối của lục giác nằm trên hai mặt đối song song của lập phương nên song song với nhau; tính đều buộc các đỉnh chia đều các cạnh bị cắt). Hai đỉnh kề nhau là trung điểm của hai cạnh kề nhau trên cùng một mặt vuông cạnh $1$, nên cạnh lục giác là cạnh huyền của tam giác vuông cân có hai cạnh góc vuông $\\dfrac12$: $s=\\sqrt{\\left(\\dfrac12\\right)^2+\\left(\\dfrac12\\right)^2}=\\dfrac{\\sqrt2}{2}$. Lục giác đều cạnh $s$ gồm sáu tam giác đều cạnh $s$, diện tích $6\\cdot\\dfrac{\\sqrt3}{4}s^2=\\dfrac{3\\sqrt3}{2}\\cdot\\dfrac12=\\dfrac{3\\sqrt3}{4}$. Vậy $a=3$, $b=4$, $a+b=7$. Điền $7$."
 },
 {
  "id": 9329,
  "type": "fill_blank",
  "content": "Điền số nguyên dương thích hợp vào chỗ trống.<br>Có ___ giá trị nguyên của tham số thực $m$ để đồ thị hàm số $y=\\dfrac{x+2}{x+\\sqrt{mx^2+1}}$ có đúng một đường tiệm cận ngang.",
  "options": [],
  "correctAnswer": "2",
  "explanation": "Nếu $m&lt;0$ thì $mx^2+1\\ge0$ chỉ trên một đoạn hữu hạn, đồ thị không có tiệm cận ngang.\nNếu $m=0$ thì $y=\\dfrac{x+2}{x+1}$, có đúng một tiệm cận ngang $y=1$.\nNếu $m>0$, $m\\ne1$: khi $x\\to+\\infty$, $y\\to\\dfrac{1}{1+\\sqrt{m}}$; khi $x\\to-\\infty$, $y\\to\\dfrac{1}{1-\\sqrt{m}}$; hai giới hạn khác nhau nên có hai tiệm cận ngang.\nNếu $m=1$: khi $x\\to+\\infty$, $y\\to\\dfrac{1}{2}$; khi $x\\to-\\infty$, mẫu số tiến tới $0^+$ còn tử số âm nên $y\\to-\\infty$; đồ thị có đúng một tiệm cận ngang.\nCác giá trị nguyên thỏa mãn là $m=0$ và $m=1$, gồm $2$ giá trị.\nKết luận: điền $2$."
 },
 {
  "id": 9330,
  "type": "multiple_choice",
  "content": "Tốc độ tiêu thụ dầu của nước Mỹ trong thập niên 1980 (tính theo đơn vị tỉ thùng/năm) được mô tả bởi hàm $f(t)=27,08\\cdot e^{\\frac{t}{25}}$ (trong đó $t$ tính theo năm và thời điểm $t=0$ tương ứng với lúc bắt đầu năm 1980). Lượng dầu nước Mỹ đã tiêu thụ trong giai đoạn từ lúc bắt đầu năm 1980 đến hết năm 1989 nằm trong khoảng",
  "options": [
   "A. 350 tỉ thùng đến 550 tỉ thùng.",
   "B. 300 tỉ thùng đến 350 tỉ thùng.",
   "C. 0,35 tỉ thùng đến 0,55 tỉ thùng.",
   "D. 250 tỉ thùng đến 300 tỉ thùng."
  ],
  "correctAnswer": "B",
  "explanation": "Từ đầu năm 1980 đến hết năm 1989 ứng với $0\\le t\\le10$.\nLượng dầu tiêu thụ là $\\int_0^{10}27,08e^{t/25}\\,dt=27,08\\cdot25\\left(e^{10/25}-1\\right)=677\\left(e^{0,4}-1\\right)\\approx333$ tỉ thùng.\nGiá trị này nằm trong khoảng $300$ đến $350$ tỉ thùng.\nKết luận: chọn B."
 },
 {
  "id": 9331,
  "type": "true_false",
  "content": "Cho hàm số $y=f(x)$ xác định và liên tục trên $[0;+\\infty)$ thỏa mãn $\\int_0^1[f(x^2)]^2dx=2\\int_0^1xf(x^2)dx-\\dfrac{1}{3}$.<br>Xét tính đúng sai cho các phát biểu sau:",
  "options": [],
  "propositions": [
   "$\\int_0^1x^2dx=\\dfrac{1}{3}$.",
   "$f(4)=2$."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false"
  },
  "explanation": "1) $\\int_0^1x^2\\,dx=\\left[\\dfrac{x^3}{3}\\right]_0^1=\\dfrac{1}{3}$: Đúng.\nXét $\\int_0^1[f(x^2)-x]^2\\,dx=\\int_0^1[f(x^2)]^2\\,dx-2\\int_0^1xf(x^2)\\,dx+\\int_0^1x^2\\,dx$.\nTheo giả thiết và kết quả ở 1), tích phân này bằng $\\left(2\\int_0^1xf(x^2)\\,dx-\\dfrac{1}{3}\\right)-2\\int_0^1xf(x^2)\\,dx+\\dfrac{1}{3}=0$.\nDo $f$ liên tục nên $f(x^2)=x$ với mọi $x\\in[0;1]$, tức $f(t)=\\sqrt{t}$ với $t\\in[0;1]$.\n2) Giả thiết chỉ xác định $f$ trên đoạn $[0;1]$, không cho thông tin về $f(4)$ nên không thể khẳng định $f(4)=2$: Sai.\nKết luận: 1) Đúng; 2) Sai."
 },
 {
  "id": 9332,
  "type": "multiple_choice",
  "content": "Đường cong trong hình vẽ là đồ thị của hàm số $y=f(x)$ trên đoạn $[a;b]$. Có bao nhiêu giá trị nguyên của tham số $m\\in[-40;40]$ để hàm số $g(x)=\\ln\\left((f(x))^2-2mf(x)\\right)$ có 3 điểm cực trị trên đoạn $[a;b]$?<br><img src='file/vlcma-toan06-cau32.png' class='mt-3 mb-3 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'>",
  "options": [
   "A. 38.",
   "B. 37.",
   "C. 36.",
   "D. 39."
  ],
  "correctAnswer": "A",
  "explanation": "Đặt $h(x)=(f(x))^2-2mf(x)$. Ta có $g'(x)=\\dfrac{2(f(x)-m)f'(x)}{h(x)}$ trên miền xác định $h(x)>0$.\nNếu $f(x)=m$ thì $h(x)=-m^2\\le0$, không thuộc miền xác định; vậy các điểm cực trị của $g$ chỉ có thể là các điểm cực trị của $f$ nằm trong miền xác định của $g$.\nTừ đồ thị, $f$ có $5$ điểm cực trị trong $(a;b)$ với các giá trị lần lượt là $3; -4; 3; -10; 8$.\nMột điểm cực trị có giá trị $v$ thuộc miền xác định khi $v^2-2mv>0$: với $v=3$ cần $m&lt;\\dfrac{3}{2}$ (hai điểm), với $v=-4$ cần $m>-2$, với $v=-10$ cần $m>-5$, với $v=8$ cần $m&lt;4$.\nĐếm số điểm thỏa mãn: $m\\le-5$ được $3$ điểm; $-5&lt;m\\le-2$ được $4$ điểm; $-2&lt;m&lt;\\dfrac{3}{2}$ được $5$ điểm; $\\dfrac{3}{2}\\le m&lt;4$ được $3$ điểm; $m\\ge4$ được $2$ điểm.\nVậy $g$ có đúng $3$ điểm cực trị khi $m\\le-5$ hoặc $\\dfrac{3}{2}\\le m&lt;4$.\nVới $m$ nguyên thuộc $[-40;40]$: $m\\in\\{-40;\\ldots;-5\\}$ có $36$ giá trị, thêm $m=2;3$ được tổng cộng $38$ giá trị.\nKết luận: chọn A."
 },
 {
  "id": 9333,
  "type": "multiple_choice",
  "content": "Một chiếc thuyền đồ chơi đang dao động trên mặt nước. Gọi $D(t)$ (tính theo mét) là khoảng cách từ thuyền đến đáy hồ ở thời điểm $t$ (giây) thì $D(t)$ được cho bởi công thức $D(t)=a\\sin(bt)+d$. Tại thời điểm $t=0$, thuyền ở vị trí cân bằng và cách đáy hồ 1 m. Sau đó $\\dfrac{\\pi}{4}$ giây, chiếc thuyền đạt tới điểm cao nhất và cách đáy hồ 1,2 m. Khi đó $D(t)$ được xác định bởi công thức sau<br><img src='file/vlcma-toan06-cau33.png' class='mt-3 mb-3 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'>",
  "options": [
   "A. $D(t)=0,2\\sin(\\pi t)+1$.",
   "B. $D(t)=0,2\\sin(2t)+1$.",
   "C. $D(t)=\\sin(\\pi t)+0,2$.",
   "D. $D(t)=\\sin(2t)+0,2$."
  ],
  "correctAnswer": "B",
  "explanation": "Tại $t=0$, $D(0)=d=1$.\nĐiểm cao nhất cách đáy hồ $1,2$ m nên $d+a=1,2$, suy ra $a=0,2$.\nThuyền đạt điểm cao nhất lần đầu tại $t=\\dfrac{\\pi}{4}$ nên $b\\cdot\\dfrac{\\pi}{4}=\\dfrac{\\pi}{2}$, suy ra $b=2$.\nVậy $D(t)=0,2\\sin(2t)+1$.\nKết luận: chọn B."
 },
 {
  "id": 9334,
  "type": "multiple_choice",
  "content": "Sắp đến ngày Quốc tế Phụ nữ, bạn Nam được lớp giao cho nhiệm vụ chuẩn bị các dây nơ trang trí cho hộp quà để tặng cô giáo chủ nhiệm và 12 bạn nữ của lớp. Bạn Nam cần cắt từ một sợi dây dài 30 dm thành 10 đoạn dây có độ dài 2 dm, 2 đoạn dây có độ dài 3 dm và 1 đoạn dây có độ dài 4 dm (dây màu cầu vồng, phần đầu dây và cuối dây có các màu sắc khác nhau). Bạn Nam có bao nhiêu cách để cắt đoạn dây đó theo đúng mục tiêu của bạn?<br><img src='file/vlcma-toan06-cau34.png' class='mt-3 mb-3 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'>",
  "options": [
   "A. 1 716.",
   "B. 858.",
   "C. 80.",
   "D. 290."
  ],
  "correctAnswer": "B",
  "explanation": "Sau khi cắt được $10+2+1=13$ đoạn, thứ tự các đoạn dọc theo sợi dây quyết định cách cắt (đầu dây và cuối dây khác màu nên hai chiều ngược nhau là hai cách khác nhau).\nSố dãy thứ tự gồm $10$ đoạn $2$ dm, $2$ đoạn $3$ dm và $1$ đoạn $4$ dm là $\\dfrac{13!}{10!\\,2!\\,1!}=858$.\nKết luận: chọn B."
 },
 {
  "id": 9335,
  "type": "fill_blank",
  "content": "Điền các số nguyên dương thích hợp vào chỗ trống.<br>Cho hàm số $y=f(x)$ liên tục trên $\\mathbb{R}$ và thỏa mãn các điều kiện $f(2)=4$, đồng thời tồn tại giá trị thực của $\\lim\\limits_{x\\to2}\\dfrac{x^3f(x)-m}{x-2}=72$. Giá trị của $m$ bằng ___. Kết quả của các giới hạn $\\lim\\limits_{x\\to2}\\dfrac{f(x)-4}{x-2}$, $\\lim\\limits_{x\\to2}\\dfrac{f^3(x)+x^3-4x-64}{x^2-4}$ lần lượt là ___ và ___.",
  "options": [],
  "correctAnswer": "32; 3; 38",
  "explanation": "Vì giới hạn $\\lim\\limits_{x\\to2}\\dfrac{x^3f(x)-m}{x-2}$ tồn tại hữu hạn và mẫu số tiến tới $0$ nên tử số phải tiến tới $0$: $2^3f(2)-m=0$, tức $m=8\\cdot4=32$.\nĐặt $L=\\lim\\limits_{x\\to2}\\dfrac{f(x)-4}{x-2}$. Ta có $x^3f(x)-32=x^3[f(x)-4]+4(x^3-8)$.\nChia cho $x-2$ rồi lấy giới hạn: $72=8L+4\\cdot12=8L+48$, suy ra $L=3$.\nTiếp theo, $f^3(x)-64=[f(x)-4][f^2(x)+4f(x)+16]$ và $x^3-4x=x(x^2-4)$.\nDo đó $\\lim\\limits_{x\\to2}\\dfrac{f^3(x)+x^3-4x-64}{x^2-4}=\\lim\\limits_{x\\to2}\\left(\\dfrac{f(x)-4}{x-2}\\cdot\\dfrac{f^2(x)+4f(x)+16}{x+2}+x\\right)=3\\cdot\\dfrac{48}{4}+2=38$.\nKết luận: điền $32$; $3$; $38$."
 },
 {
  "id": 9336,
  "type": "fill_blank",
  "content": "Điền số nguyên thích hợp vào chỗ trống để hoàn thành câu sau:<br>Cần tung một con xúc xắc tối thiểu ___ lần để xác suất xuất hiện ít nhất một lần mặt 6 chấm không nhỏ hơn 50%.",
  "options": [],
  "correctAnswer": "4",
  "explanation": "Gọi $n$ là số lần tung. Xác suất không xuất hiện mặt $6$ chấm lần nào là $\\left(\\dfrac{5}{6}\\right)^n$.\nCần $1-\\left(\\dfrac{5}{6}\\right)^n\\ge\\dfrac{1}{2}$, tức $\\left(\\dfrac{5}{6}\\right)^n\\le\\dfrac{1}{2}$.\nLấy logarit: $n\\ge\\dfrac{\\ln(1/2)}{\\ln(5/6)}\\approx3,80$.\nSố lần tung tối thiểu là $4$.\nKết luận: điền $4$."
 },
 {
  "id": 9337,
  "type": "fill_blank",
  "content": "Điền số nguyên dương thích hợp vào chỗ trống.<br>Bạn Nguyên có 2 hộp đựng kẹo. Hộp thứ nhất có 4 viên kẹo màu đỏ và 2 viên kẹo màu xanh. Hộp thứ hai có 3 viên kẹo màu đỏ và 5 viên kẹo màu xanh. Nguyên lấy ngẫu nhiên một viên kẹo từ hộp thứ nhất bỏ sang hộp thứ hai, sau đó lấy ra ngẫu nhiên một viên kẹo từ hộp thứ hai. Biết xác suất để viên kẹo lấy ra ở hộp thứ hai có màu đỏ là $\\dfrac{a}{b}$ với $\\dfrac{a}{b}$ là phân số tối giản, $a,b\\in\\mathbb{N}^*$. Giá trị của biểu thức $a+b$ là ___.",
  "options": [],
  "correctAnswer": "38",
  "explanation": "Trường hợp viên kẹo chuyển sang màu đỏ (xác suất $\\dfrac{4}{6}=\\dfrac{2}{3}$): hộp thứ hai có $4$ viên đỏ trong $9$ viên, xác suất lấy được viên đỏ là $\\dfrac{4}{9}$.\nTrường hợp viên kẹo chuyển sang màu xanh (xác suất $\\dfrac{2}{6}=\\dfrac{1}{3}$): hộp thứ hai có $3$ viên đỏ trong $9$ viên, xác suất lấy được viên đỏ là $\\dfrac{3}{9}=\\dfrac{1}{3}$.\nXác suất cần tìm là $\\dfrac{2}{3}\\cdot\\dfrac{4}{9}+\\dfrac{1}{3}\\cdot\\dfrac{1}{3}=\\dfrac{8}{27}+\\dfrac{3}{27}=\\dfrac{11}{27}$.\nVậy $a=11$, $b=27$ và $a+b=38$.\nKết luận: điền $38$."
 },
 {
  "id": 9338,
  "type": "multiple_choice",
  "content": "Số chính phương là số bằng bình phương của một số tự nhiên, chẳng hạn các số 0; 1; 4; 9; … (Sách giáo khoa Toán 6, Tập một).<br>Gọi $S=\\{x\\in\\mathbb{Q}:x^2+x+5\\text{ là một số chính phương}\\}$. Tổng tất cả các phần tử của $S$ là",
  "options": [
   "A. 4.",
   "B. 2.",
   "C. $-1$.",
   "D. 9."
  ],
  "correctAnswer": "C",
  "explanation": "Đặt $x^2+x+5=n^2$ với $n$ là số tự nhiên.\nPhương trình $x^2+x+(5-n^2)=0$ có nghiệm hữu tỉ nên biệt thức $\\Delta=1-4(5-n^2)=4n^2-19$ phải là bình phương của một số hữu tỉ, do đó là bình phương của một số nguyên $k\\ge0$.\nTa có $4n^2-k^2=19$, tức $(2n-k)(2n+k)=19$.\nVì $19$ là số nguyên tố và $2n-k\\le2n+k$ nên $2n-k=1$, $2n+k=19$, suy ra $n=5$, $k=9$.\nKhi đó $x=\\dfrac{-1\\pm9}{2}$, tức $x=4$ hoặc $x=-5$.\nTổng các phần tử của $S$ bằng $4+(-5)=-1$.\nKết luận: chọn C."
 },
 {
  "id": 9339,
  "type": "multiple_choice",
  "content": "Cho hai đường tròn $(C_1)$ có tâm $I_1$, bán kính $4R$ (với $R$ là số nguyên dương) và đường tròn $(C_2)$ có tâm $I_2$, bán kính $k$ thay đổi (với $k$ là số nguyên dương). Khoảng cách $I_1I_2=R$. Gọi $\\tau(k)$ là số tiếp tuyến chung của hai đường tròn $(C_1)$ và $(C_2)$. Biết $\\sum\\limits_{k=1}^{100}\\tau(k)=36$. Giá trị của $R$ là",
  "options": [
   "A. 8.",
   "B. 9.",
   "C. 10.",
   "D. 18."
  ],
  "correctAnswer": "B",
  "explanation": "So sánh khoảng cách hai tâm $d=R$ với hiệu hai bán kính $|4R-k|$.\nNếu $k&lt;3R$ hoặc $k>5R$ thì một đường tròn nằm hẳn trong đường tròn kia, không có tiếp tuyến chung: $\\tau(k)=0$.\nNếu $k=3R$ hoặc $k=5R$ thì hai đường tròn tiếp xúc trong, có đúng $1$ tiếp tuyến chung.\nNếu $3R&lt;k&lt;5R$ thì hai đường tròn cắt nhau tại hai điểm, có đúng $2$ tiếp tuyến chung.\nThử các giá trị ở các phương án: $R=8$ cho tổng $4R=32$; $R=9$ cho tổng $36$ (vì $5R=45\\le100$ nên mọi $k$ có tiếp tuyến chung đều được tính); $R=10$ cho tổng $40$; $R=18$ cho tổng lớn hơn $36$.\nVậy $R=9$.\nKết luận: chọn B."
 },
 {
  "id": 9340,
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
  "explanation": "Quay một chữ số $180^\\circ$ trong font này: $0\\to0$, $2\\to2$, $5\\to5$, $6\\to9$, $8\\to8$, $9\\to6$, còn $1,3,4,7$ quay thành hình không phải chữ số.\n1) Số có hai chữ số đối xứng tâm khi chữ số hàng đơn vị là hình quay $180^\\circ$ của chữ số hàng chục: được $22; 55; 69; 88; 96$, gồm $5$ số.\nĐối xứng trục: theo trục dọc, ảnh gương trái-phải đổi $2\\leftrightarrow5$ và giữ nguyên $8$ (chữ số hàng chục khác $0$) nên được $25; 52; 88$; theo trục ngang, các chữ số tự đối xứng là $0;1;3;8$ và ảnh gương đổi $2\\leftrightarrow5$; các số tự đối xứng qua trục ngang gồm $3\\cdot4=12$ số với hàng chục thuộc $\\{1;3;8\\}$ và hàng đơn vị thuộc $\\{0;1;3;8\\}$, cộng thêm $25$ và $52$. Gộp hai nhóm: $25;52$ đã có ở nhóm trục dọc và $88$ thuộc cả hai nhóm, nên tổng cộng có $12+2=14$ số.\n2) Số có ba chữ số đối xứng tâm khi chữ số hàng đơn vị là hình quay của chữ số hàng trăm ($5$ cách chọn chữ số hàng trăm: $2;5;6;8;9$) và chữ số hàng chục (ở giữa) tự đối xứng tâm ($4$ cách chọn: $0;2;5;8$), được $5\\cdot4=20$ số.\nKết luận: [1] là $5$; [2] là $14$; [3] là $20$."
 }
];
