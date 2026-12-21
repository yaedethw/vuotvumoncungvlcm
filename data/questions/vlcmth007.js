// Đề tổng hợp TSA VLCMTH007: Toán 007 + Đọc hiểu 007 + Khoa học 007 (100 câu, 150 phút).
// Tạo tự động từ 3 đề thành phần cùng số thứ tự; câu hỏi/đáp án/lời giải giữ nguyên đề gốc.
(window.allExamsData = window.allExamsData || {})["vlcmth007"] = [
 {
  "id": 917001,
  "type": "multiple_choice",
  "content": "Cho hàm số $y=f(x)$ có bảng biến thiên như sau:<br><img src='file/vlcma-toan07-cau01.png' class='mt-4 mb-4 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Khi đó, hàm số $f(x)$ là hàm số nào trong bốn hàm số sau?",
  "options": [
   "A. $f(x)=\\dfrac{2x-1}{x-1}$.",
   "B. $f(x)=\\dfrac{x-1}{x-2}$.",
   "C. $f(x)=\\dfrac{x-4}{x-2}$.",
   "D. $f(x)=\\dfrac{2x-4}{x-1}$."
  ],
  "correctAnswer": "C",
  "explanation": "Bảng biến thiên cho thấy tiệm cận đứng $x=2$, tiệm cận ngang $y=1$ và hàm số đồng biến trên từng khoảng xác định.\nHàm số $f(x)=\\dfrac{x-4}{x-2}$ có tiệm cận đứng $x=2$, tiệm cận ngang $y=1$ và $f'(x)=\\dfrac{2}{(x-2)^2}>0$ nên đồng biến, đồng thời $f(x)\\to+\\infty$ khi $x\\to2^-$ và $f(x)\\to-\\infty$ khi $x\\to2^+$, khớp với bảng biến thiên.\nKết luận: chọn C.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_07",
  "sourceQuestionIndex": 1
 },
 {
  "id": 917002,
  "type": "multiple_choice",
  "content": "Cho $a,b$ là hai số thực dương bất kì. Mệnh đề nào sau đây là đúng?",
  "options": [
   "A. $\\log\\left(a^2b\\right)=2\\log a+\\log b$.",
   "B. $\\log\\left(a^2b\\right)=\\dfrac{1}{2}\\log a+\\log b$.",
   "C. $\\log\\left(a^2b\\right)=2\\log a\\cdot\\log b$.",
   "D. $\\log\\left(a^2b\\right)=\\log^2a+\\log b$."
  ],
  "correctAnswer": "A",
  "explanation": "$\\log\\left(a^2b\\right)=\\log a^2+\\log b=2\\log a+\\log b$.\nKết luận: chọn A.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_07",
  "sourceQuestionIndex": 2
 },
 {
  "id": 917003,
  "type": "multiple_choice",
  "content": "Trong hệ trục tọa độ $Oxy$, cho điểm $I(1;1)$ và đường thẳng $(\\Delta):3x+4y-17=0$. Đường tròn tâm $I$ và tiếp xúc với đường thẳng $(\\Delta)$ có bán kính là",
  "options": [
   "A. $5\\sqrt{2}$.",
   "B. $50$.",
   "C. $2$.",
   "D. $4$."
  ],
  "correctAnswer": "C",
  "explanation": "Bán kính bằng khoảng cách từ $I$ đến $(\\Delta)$: $R=\\dfrac{|3\\cdot1+4\\cdot1-17|}{\\sqrt{3^2+4^2}}=\\dfrac{10}{5}=2$.\nKết luận: chọn C.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_07",
  "sourceQuestionIndex": 3
 },
 {
  "id": 917004,
  "type": "multiple_choice",
  "content": "Hàm số nào trong các hàm số sau liên tục tại điểm $x=1$?",
  "options": [
   "A. $f(x)=\\log(x-1)$.",
   "B. $g(x)=(x-1)^{-2}$.",
   "C. $h(x)=\\dfrac{x-1}{x}$.",
   "D. $k(x)=\\begin{cases}x+1 & \\text{khi } x\\ge 1\\\\2x-3 & \\text{khi } x<1\\end{cases}$."
  ],
  "correctAnswer": "C",
  "explanation": "$f$ và $g$ không xác định tại $x=1$ nên không liên tục tại điểm này.\nVới $k$: $\\lim\\limits_{x\\to1^-}k(x)=-1\\ne k(1)=2$ nên $k$ không liên tục tại $x=1$.\n$h(x)=\\dfrac{x-1}{x}$ xác định và liên tục tại $x=1$ (mẫu khác $0$).\nKết luận: chọn C.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_07",
  "sourceQuestionIndex": 4
 },
 {
  "id": 917005,
  "type": "true_false",
  "content": "Cho hàm số $f(x)=6$. Các khẳng định sau là đúng hay sai?",
  "options": [],
  "propositions": [
   "Đồ thị của hàm số $f(x)$ là một đường thẳng vuông góc với trục $Oy$.",
   "Đạo hàm của hàm số $f(x)$ bằng $6$."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false"
  },
  "explanation": "1) Đồ thị là đường thẳng $y=6$ nằm ngang, vuông góc với trục $Oy$. Đúng.\n2) $f$ là hàm hằng nên $f'(x)=0$, không phải $6$. Sai.\nKết luận: 1 Đúng, 2 Sai.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_07",
  "sourceQuestionIndex": 5
 },
 {
  "id": 917006,
  "type": "multiple_choice",
  "content": "Cho dãy số $(u_n)$ được xác định bởi công thức $u_n=(-1)^{n+1}\\cdot(-a)^{2n}$, với $a$ là hằng số. Tổng hai số hạng đầu tiên trong dãy là",
  "options": [
   "A. $-a^2+a^4$.",
   "B. $1+a^2$.",
   "C. $a^2-a^4$.",
   "D. $-1+a^2$."
  ],
  "correctAnswer": "C",
  "explanation": "$u_1=(-1)^2\\cdot(-a)^2=a^2$.\n$u_2=(-1)^3\\cdot(-a)^4=-a^4$.\nTổng hai số hạng đầu là $a^2-a^4$.\nKết luận: chọn C.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_07",
  "sourceQuestionIndex": 6
 },
 {
  "id": 917007,
  "type": "multiple_choice",
  "content": "Cân nặng (tính theo kg) của 10 em bé sơ sinh ở một trạm y tế địa phương trong một tháng được thống kê như sau:<br>$3{,}2\\quad 3{,}2\\quad 2{,}9\\quad 2{,}9\\quad 2{,}9\\quad 3{,}1\\quad 3{,}4\\quad 3\\quad 3{,}1\\quad 3{,}5$.<br>Trung vị của mẫu số liệu trên là",
  "options": [
   "A. $2{,}9$.",
   "B. $3{,}12$.",
   "C. $3$.",
   "D. $3{,}1$."
  ],
  "correctAnswer": "D",
  "explanation": "Sắp xếp tăng dần: $2{,}9;\\ 2{,}9;\\ 2{,}9;\\ 3;\\ 3{,}1;\\ 3{,}1;\\ 3{,}2;\\ 3{,}2;\\ 3{,}4;\\ 3{,}5$.\nMẫu có 10 số liệu nên trung vị là trung bình của số thứ 5 và thứ 6: $\\dfrac{3{,}1+3{,}1}{2}=3{,}1$.\nKết luận: chọn D.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_07",
  "sourceQuestionIndex": 7
 },
 {
  "id": 917008,
  "type": "multiple_choice",
  "content": "Cho dãy số $u_n=\\dfrac{1-2n}{2-3n}$. Khẳng định nào sau đây đúng?",
  "options": [
   "A. $\\lim\\limits_{n\\to\\infty}u_n=\\infty$.",
   "B. $\\lim\\limits_{n\\to\\infty}u_n=\\dfrac{2}{3}$.",
   "C. $\\lim\\limits_{n\\to\\infty}u_n=-\\infty$.",
   "D. $\\lim\\limits_{n\\to\\infty}u_n=\\dfrac{1}{2}$."
  ],
  "correctAnswer": "B",
  "explanation": "$\\lim\\limits_{n\\to\\infty}\\dfrac{1-2n}{2-3n}=\\dfrac{-2}{-3}=\\dfrac{2}{3}$.\nKết luận: chọn B.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_07",
  "sourceQuestionIndex": 8
 },
 {
  "id": 917009,
  "type": "multiple_choice",
  "content": "Một hình chóp có đáy là một đa giác lồi $n$ cạnh. Hình chóp có số cạnh là:",
  "options": [
   "A. $n$ cạnh.",
   "B. $3n$ cạnh.",
   "C. $2n$ cạnh.",
   "D. $n+1$ cạnh."
  ],
  "correctAnswer": "C",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"160.0,32.0 52.0,172.0 118.0,206.0\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\" stroke-width=\"2\"/><polygon points=\"160.0,32.0 118.0,206.0 218.0,202.0\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\" stroke-width=\"2\"/><polygon points=\"160.0,32.0 218.0,202.0 270.0,148.0\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\" stroke-width=\"2\"/><line x1=\"270.0\" y1=\"148.0\" x2=\"160.0\" y2=\"122.0\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"160.0\" y1=\"122.0\" x2=\"52.0\" y2=\"172.0\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"160.0\" y1=\"32.0\" x2=\"160.0\" y2=\"122.0\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"52.0\" y1=\"172.0\" x2=\"118.0\" y2=\"206.0\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"118.0\" y1=\"206.0\" x2=\"218.0\" y2=\"202.0\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"218.0\" y1=\"202.0\" x2=\"270.0\" y2=\"148.0\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"160.0\" y1=\"32.0\" x2=\"52.0\" y2=\"172.0\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"160.0\" y1=\"32.0\" x2=\"118.0\" y2=\"206.0\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"160.0\" y1=\"32.0\" x2=\"218.0\" y2=\"202.0\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"160.0\" y1=\"32.0\" x2=\"270.0\" y2=\"148.0\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><circle cx=\"160.0\" cy=\"32.0\" r=\"3.2\" fill=\"#d97706\"/><text x=\"155.0\" y=\"23.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">S</text><circle cx=\"52.0\" cy=\"172.0\" r=\"3.2\" fill=\"#d97706\"/><text x=\"35.0\" y=\"185.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A</text><circle cx=\"118.0\" cy=\"206.0\" r=\"3.2\" fill=\"#d97706\"/><text x=\"113.0\" y=\"226.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">B</text><circle cx=\"218.0\" cy=\"202.0\" r=\"3.2\" fill=\"#d97706\"/><text x=\"224.0\" y=\"220.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">C</text><circle cx=\"270.0\" cy=\"148.0\" r=\"3.2\" fill=\"#d97706\"/><text x=\"279.0\" y=\"154.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">D</text><circle cx=\"160.0\" cy=\"122.0\" r=\"3.2\" fill=\"#d97706\"/><text x=\"155.0\" y=\"112.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">E</text><text x=\"160.0\" y=\"228.0\" font-size=\"14\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"middle\">đáy: n cạnh  +  cạnh bên: n  =  2n cạnh</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Chóp đáy đa giác n cạnh: n cạnh đáy và n cạnh bên, tổng 2n cạnh</div></div>Đáy có $n$ cạnh và có $n$ cạnh bên nối đỉnh với $n$ đỉnh của đáy.\nTổng số cạnh là $n+n=2n$.\nKết luận: chọn C.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_07",
  "sourceQuestionIndex": 9
 },
 {
  "id": 917010,
  "type": "multiple_choice",
  "content": "Trong không gian với hệ tọa độ $Oxyz$, cho các điểm $A(1;1;0)$, $B(1;0;3)$. Phương trình mặt phẳng trung trực của đoạn thẳng $AB$ là",
  "options": [
   "A. $2x+y+3z-7=0$.",
   "B. $2x+y+3z+7=0$.",
   "C. $y-3z+4=0$.",
   "D. $y-3z-4=0$."
  ],
  "correctAnswer": "C",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><line x1=\"85.0\" y1=\"185.0\" x2=\"285.0\" y2=\"185.0\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"285.0,185.0 272.0,180.0 272.0,190.0\" fill=\"#1e3a8a\" stroke=\"none\" stroke-width=\"2\"/><text x=\"291.0\" y=\"201.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">x</text><line x1=\"85.0\" y1=\"185.0\" x2=\"190.0\" y2=\"125.0\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"190.0,125.0 178.0,126.0 184.0,136.0\" fill=\"#1e3a8a\" stroke=\"none\" stroke-width=\"2\"/><text x=\"197.0\" y=\"123.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">y</text><line x1=\"85.0\" y1=\"185.0\" x2=\"85.0\" y2=\"30.0\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"85.0,30.0 80.0,43.0 90.0,43.0\" fill=\"#1e3a8a\" stroke=\"none\" stroke-width=\"2\"/><text x=\"69.0\" y=\"28.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">z</text><circle cx=\"85.0\" cy=\"185.0\" r=\"3.2\" fill=\"#d97706\"/><text x=\"68.0\" y=\"202.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">O</text><polygon points=\"105.0,88.0 235.0,48.0 278.0,118.0 150.0,168.0\" fill=\"rgba(217,119,6,.13)\" stroke=\"#d97706\" stroke-width=\"2\"/><line x1=\"150.0\" y1=\"150.0\" x2=\"215.0\" y2=\"62.0\" stroke=\"#1e3a8a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"161.4\" y1=\"124.4\" x2=\"171.1\" y2=\"131.6\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"193.9\" y1=\"80.4\" x2=\"203.6\" y2=\"87.6\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M174.8 116.5 L162.1 113.5 L169.8 103.1\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\"/><line x1=\"150.0\" y1=\"150.0\" x2=\"150.0\" y2=\"185.0\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"215.0\" y1=\"62.0\" x2=\"215.0\" y2=\"185.0\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><circle cx=\"150.0\" cy=\"150.0\" r=\"3.2\" fill=\"#d97706\"/><text x=\"78.0\" y=\"170.0\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A(1;1;0)</text><circle cx=\"215.0\" cy=\"62.0\" r=\"3.2\" fill=\"#d97706\"/><text x=\"223.0\" y=\"56.0\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">B(1;0;3)</text><circle cx=\"182.5\" cy=\"106.0\" r=\"3.2\" fill=\"#d97706\"/><text x=\"164.5\" y=\"100.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">M</text><text x=\"210\" y=\"38.0\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">(P) trung trực</text><text x=\"160.0\" y=\"228.0\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">M(1; 1/2; 3/2),  (P) ⊥ AB tại M</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Mặt phẳng trung trực (P) qua trung điểm M của AB và vuông góc AB</div></div>Trung điểm của $AB$ là $M\\left(1;\\dfrac{1}{2};\\dfrac{3}{2}\\right)$ và mặt phẳng trung trực có vectơ pháp tuyến $\\overrightarrow{AB}=(0;-1;3)$.\nPhương trình: $-(y-\\dfrac{1}{2})+3(z-\\dfrac{3}{2})=0$, tức $-y+3z-4=0$, hay $y-3z+4=0$.\nKết luận: chọn C.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_07",
  "sourceQuestionIndex": 10
 },
 {
  "id": 917011,
  "type": "drag_drop",
  "content": "Mẫu số liệu dưới đây cho biết số lượng thư điện tử một công ty nhận được trong 50 ngày.<br><table border='1' cellpadding='6' cellspacing='0' style='border-collapse:collapse;margin:8px 0'><tr><th>Số lượng</th><th>[10;12)</th><th>[12;14)</th><th>[14;16)</th><th>[16;18)</th><th>[18;20)</th></tr><tr><td>Tần số</td><td>6</td><td>7</td><td>10</td><td>15</td><td>12</td></tr></table>Kéo ô vuông thích hợp thả vào vị trí tương ứng trong các câu sau:<br>1) Giá trị trung bình của mẫu số liệu trên là [1].<br>2) Độ lệch chuẩn của mẫu số liệu trên là [2].<br>(Các kết quả làm tròn đến hàng phần trăm)",
  "options": [],
  "choices": [
   "15,80",
   "2,62",
   "15,0",
   "6,88"
  ],
  "correctAnswer": [
   "15,80",
   "2,62"
  ],
  "explanation": "Giá trị đại diện các nhóm là $11;13;15;17;19$.\nTrung bình: $\\bar{x}=\\dfrac{11\\cdot6+13\\cdot7+15\\cdot10+17\\cdot15+19\\cdot12}{50}=\\dfrac{790}{50}=15{,}80$.\nPhương sai: $\\dfrac{11^2\\cdot6+13^2\\cdot7+15^2\\cdot10+17^2\\cdot15+19^2\\cdot12}{50}-15{,}8^2=256{,}52-249{,}64=6{,}88$.\nĐộ lệch chuẩn: $\\sqrt{6{,}88}\\approx2{,}62$.\nKết luận: [1] $15{,}80$, [2] $2{,}62$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_07",
  "sourceQuestionIndex": 11
 },
 {
  "id": 917012,
  "type": "fill_blank",
  "content": "Điền số nguyên thích hợp vào chỗ trống:<br>Biết rằng $S(t)$ là diện tích hình phẳng giới hạn bởi đồ thị hàm số $y=3x+2$, trục hoành và các đường thẳng $x=-1$; $x=t$ với $t<-1$. Để $S(t)=4$ thì giá trị của $t=\\dfrac{a}{b}$ với $\\dfrac{a}{b}$ là phân số tối giản, $a,b\\in\\mathbb{Z},b>0$. Giá trị của biểu thức $3b-a$ là ___.",
  "options": [],
  "correctAnswer": "16",
  "explanation": "Trên $[t;-1]$ với $t<-1$, $3x+2<0$ nên $S(t)=\\int_t^{-1}-(3x+2)\\,dx=\\dfrac{3}{2}t^2+2t+\\dfrac{1}{2}$.\n$S(t)=4$ cho $3t^2+4t-7=0$, tức $(3t+7)(t-1)=0$; vì $t<-1$ nên $t=-\\dfrac{7}{3}$.\nVậy $a=-7$, $b=3$ và $3b-a=9+7=16$.\nKết luận: điền $16$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_07",
  "sourceQuestionIndex": 12
 },
 {
  "id": 917013,
  "type": "true_false",
  "content": "Cho hàm số $y=(x-1)(x-2)$ có đồ thị là parabol $(P)$.<br>Các khẳng định sau là đúng hay sai?",
  "options": [],
  "propositions": [
   "Parabol $(P)$ cắt trục hoành tại hai điểm phân biệt.",
   "Đỉnh của parabol có tọa độ $(1;2)$ và parabol quay bề lõm lên trên.",
   "Giá trị nhỏ nhất của hàm số bằng $-0{,}25$."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false",
   "2": "true"
  },
  "explanation": "$y=x^2-3x+2=\\left(x-\\dfrac{3}{2}\\right)^2-\\dfrac{1}{4}$.\n1) $y=0$ khi $x=1$ hoặc $x=2$: cắt trục hoành tại hai điểm phân biệt. Đúng.\n2) Đỉnh là $\\left(\\dfrac{3}{2};-\\dfrac{1}{4}\\right)$, không phải $(1;2)$ (dù bề lõm quay lên trên). Sai.\n3) Giá trị nhỏ nhất là $-\\dfrac{1}{4}=-0{,}25$. Đúng.\nKết luận: 1 Đúng, 2 Sai, 3 Đúng.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_07",
  "sourceQuestionIndex": 13
 },
 {
  "id": 917014,
  "type": "fill_blank",
  "content": "Điền số nguyên thích hợp vào chỗ trống:<br>Cho đường hypebol $(H):\\dfrac{x^2}{81}-\\dfrac{y^2}{16}=1$. Biết hypebol $(H)$ có hai tiêu điểm $F_1(-c;0)$, $F_2(c;0)$, $c\\in\\mathbb{R}$, $c>0$. Khi đó giá trị của biểu thức $c^2$ là ___.",
  "options": [],
  "correctAnswer": "97",
  "explanation": "Với hypebol $\\dfrac{x^2}{a^2}-\\dfrac{y^2}{b^2}=1$ ta có $c^2=a^2+b^2$.\nỞ đây $a^2=81$, $b^2=16$ nên $c^2=81+16=97$.\nKết luận: điền $97$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_07",
  "sourceQuestionIndex": 14
 },
 {
  "id": 917015,
  "type": "true_false",
  "content": "Cho hàm số $f(x)=\\dfrac{1}{2}\\sin^2x+5\\sin x+4$.<br>Các khẳng định sau là đúng hay sai?",
  "options": [],
  "propositions": [
   "Hàm số $f(x)$ tuần hoàn với chu kỳ $2\\pi$.",
   "Hàm số $f(x)$ là hàm số lẻ.",
   "Hàm số $f(x)$ đồng biến trên $(0;\\pi)$."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false",
   "2": "false"
  },
  "explanation": "1) $\\sin^2x$ tuần hoàn chu kỳ $\\pi$, $5\\sin x$ tuần hoàn chu kỳ $2\\pi$ nên $f$ tuần hoàn với chu kỳ $2\\pi$. Đúng.\n2) $f(-x)=\\dfrac{1}{2}\\sin^2x-5\\sin x+4\\ne -f(x)$ nên $f$ không phải hàm lẻ. Sai.\n3) $f'(x)=\\sin x\\cos x+5\\cos x=\\cos x(\\sin x+5)$ đổi dấu tại $x=\\dfrac{\\pi}{2}$ nên $f$ không đồng biến trên toàn bộ $(0;\\pi)$. Sai.\nKết luận: 1 Đúng, 2 Sai, 3 Sai.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_07",
  "sourceQuestionIndex": 15
 },
 {
  "id": 917016,
  "type": "fill_blank",
  "content": "Điền số tự nhiên thích hợp vào chỗ trống:<br>Một số được gọi là số nguyên tố kết hợp nếu số đó biểu diễn được dưới dạng $pqr+1$, trong đó $p,q$ và $r$ là ba số nguyên tố khác nhau. Số nguyên tố kết hợp lớn nhất không vượt quá 433 là ___.",
  "options": [],
  "correctAnswer": "431",
  "explanation": "Cần $pqr+1\\le433$, tức $pqr\\le432$, với $p,q,r$ là ba số nguyên tố khác nhau, và $pqr$ lớn nhất có thể.\nThử các tích lớn nhất không vượt quá $432$: $431$ là số nguyên tố (không phải tích ba số nguyên tố), $432=2^4\\cdot3^3$ không có dạng tích ba số nguyên tố khác nhau.\n$430=2\\cdot5\\cdot43$ là tích của ba số nguyên tố khác nhau nên số cần tìm là $430+1=431$.\nKết luận: điền $431$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_07",
  "sourceQuestionIndex": 16
 },
 {
  "id": 917017,
  "type": "multiple_choice",
  "content": "Hàm số $f(x)$ có đạo hàm là $3\\cos x-4\\sin^2\\dfrac{x}{2}$. Biết rằng $f(\\pi)=-\\pi$. Tính $f(5\\pi)$.",
  "options": [
   "A. $5\\pi$.",
   "B. $-5\\pi$.",
   "C. $-10\\pi$.",
   "D. $-9\\pi$."
  ],
  "correctAnswer": "D",
  "explanation": "$f'(x)=3\\cos x-2(1-\\cos x)=5\\cos x-2$ nên $f(x)=5\\sin x-2x+C$.\n$f(\\pi)=-2\\pi+C=-\\pi$ cho $C=\\pi$.\n$f(5\\pi)=5\\sin5\\pi-10\\pi+\\pi=-9\\pi$.\nKết luận: chọn D.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_07",
  "sourceQuestionIndex": 17
 },
 {
  "id": 917018,
  "type": "drag_drop",
  "content": "Kéo ô vuông thích hợp thả vào vị trí tương ứng trong các câu sau:<br>1) Diện tích xung quanh của mặt tròn xoay tạo thành khi quay đường thẳng $y=x$ xung quanh trục hoành với $-1\\le x\\le1$ là $S=$ [1] (đơn vị diện tích).<br>2) Thể tích của khối tròn xoay tạo thành khi quay hình phẳng giới hạn bởi các đường $y=x$, trục hoành, $x=-1$, $x=1$ xung quanh trục hoành là $V=$ [2] (đơn vị thể tích).",
  "options": [],
  "choices": [
   "$\\dfrac{2\\pi}{3}$",
   "1",
   "$\\dfrac{2}{3}$",
   "$2\\sqrt{2}\\pi$"
  ],
  "correctAnswer": [
   "$2\\sqrt{2}\\pi$",
   "$\\dfrac{2\\pi}{3}$"
  ],
  "explanation": "1) $S=2\\pi\\int_{-1}^{1}|x|\\sqrt{1+(y')^2}\\,dx=2\\pi\\sqrt{2}\\int_{-1}^{1}|x|\\,dx=2\\pi\\sqrt{2}\\cdot1=2\\sqrt{2}\\pi$.\n2) $V=\\pi\\int_{-1}^{1}x^2\\,dx=\\pi\\left[\\dfrac{x^3}{3}\\right]_{-1}^{1}=\\dfrac{2\\pi}{3}$.\nKết luận: [1] $2\\sqrt{2}\\pi$, [2] $\\dfrac{2\\pi}{3}$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_07",
  "sourceQuestionIndex": 18
 },
 {
  "id": 917019,
  "type": "multiple_choice",
  "content": "Một khay đá tạo được 6 viên đá, mỗi viên đá có dạng khối chóp cụt tứ giác đều có đáy lớn bằng 3 cm, đáy nhỏ bằng $1{,}5$ cm và chiều cao 3 cm. Hỏi cần ít nhất bao nhiêu khay đá như vậy để chứa được $2{,}1$ lít nước?",
  "options": [
   "A. 23 khay.",
   "B. 22 khay.",
   "C. 7 khay.",
   "D. 8 khay."
  ],
  "correctAnswer": "A",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"62.0,192.0 205.0,192.0 182.0,82.0 105.0,82.0\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\" stroke-width=\"2\"/><polygon points=\"205.0,192.0 258.0,158.0 212.0,62.0 182.0,82.0\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\" stroke-width=\"2\"/><line x1=\"258.0\" y1=\"158.0\" x2=\"115.0\" y2=\"158.0\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"115.0\" y1=\"158.0\" x2=\"62.0\" y2=\"192.0\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"115.0\" y1=\"158.0\" x2=\"135.0\" y2=\"62.0\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"212.0\" y1=\"62.0\" x2=\"135.0\" y2=\"62.0\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"135.0\" y1=\"62.0\" x2=\"105.0\" y2=\"82.0\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"62.0\" y1=\"192.0\" x2=\"205.0\" y2=\"192.0\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"205.0\" y1=\"192.0\" x2=\"258.0\" y2=\"158.0\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"62.0\" y1=\"192.0\" x2=\"105.0\" y2=\"82.0\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"205.0\" y1=\"192.0\" x2=\"182.0\" y2=\"82.0\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"258.0\" y1=\"158.0\" x2=\"212.0\" y2=\"62.0\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"105.0\" y1=\"82.0\" x2=\"182.0\" y2=\"82.0\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"182.0\" y1=\"82.0\" x2=\"212.0\" y2=\"62.0\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"160.0\" y1=\"72.0\" x2=\"160.0\" y2=\"150.0\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><path d=\"M160.0 139.0 L171.0 139.0 L171.0 150.0\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\"/><text x=\"133.5\" y=\"212.0\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">đáy lớn 3 cm</text><text x=\"143.5\" y=\"70.0\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">đáy nhỏ 1,5 cm</text><text x=\"172.0\" y=\"115.0\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">h = 3 cm</text><text x=\"160.0\" y=\"228.0\" font-size=\"12\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">V = 15,75 cm³/viên; khay 6 viên = 94,5 cm³</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Viên đá chóp cụt tứ giác đều: đáy 3 cm, đáy nhỏ 1,5 cm, cao 3 cm</div></div>Diện tích hai đáy của một viên đá: $B=3^2=9$ cm$^2$, $b=1{,}5^2=2{,}25$ cm$^2$.\nThể tích một viên: $V=\\dfrac{3}{3}\\left(9+2{,}25+\\sqrt{9\\cdot2{,}25}\\right)=15{,}75$ cm$^3$; một khay 6 viên chứa $94{,}5$ cm$^3=0{,}0945$ lít.\n$\\dfrac{2{,}1}{0{,}0945}\\approx22{,}22$ nên cần ít nhất 23 khay.\nKết luận: chọn A.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_07",
  "sourceQuestionIndex": 19
 },
 {
  "id": 917020,
  "type": "fill_blank",
  "content": "Điền số nguyên thích hợp vào chỗ trống<br>Cho hàm số $y=\\dfrac{x-m}{x+1}$ có đồ thị $(C)$. Gọi $T$ là tập hợp tất cả các giá trị nguyên của $m$ thuộc khoảng $(-2024;2025)$ để đường thẳng $d$ có phương trình $y=x-1$ cắt đồ thị $(C)$ tại hai điểm phân biệt có hoành độ $x_1,x_2$. Tổng tất cả các phần tử của $T$ là ___.",
  "options": [],
  "correctAnswer": "-2047274",
  "explanation": "Phương trình hoành độ giao điểm: $\\dfrac{x-m}{x+1}=x-1$ ($x\\ne-1$), tức $x-m=x^2-1$, hay $x^2-x+m-1=0$.\nCần hai nghiệm phân biệt khác $-1$: $\\Delta=1-4(m-1)=5-4m>0$ và $1+1+m-1=m+1\\ne0$, tức $m<\\dfrac{5}{4}$ và $m\\ne-1$.\n$m$ nguyên trong $(-2024;2025)$ nên $m\\in\\{-2023;-2022;\\ldots;1\\}\\setminus\\{-1\\}$.\nTổng các phần tử: $\\sum_{m=-2023}^{1}m-(-1)=-2047275+1=-2047274$.\nKết luận: điền $-2047274$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_07",
  "sourceQuestionIndex": 20
 },
 {
  "id": 917021,
  "type": "true_false",
  "content": "Trong không gian $Oxyz$, cho tứ diện đều $ABCD$ có $A(1;2;3)$ và $A'(5;-2;-1)$ là hình chiếu vuông góc của $A$ trên mặt phẳng $(BCD)$. Gọi $G$ là điểm thỏa mãn điều kiện $\\overrightarrow{GA}+\\overrightarrow{GB}+\\overrightarrow{GC}+\\overrightarrow{GD}=\\overrightarrow{0}$.<br>Các khẳng định sau là đúng hay sai?",
  "options": [],
  "propositions": [
   "$A'$ là trọng tâm của tam giác $BCD$.",
   "$GA=2GA'$.",
   "$GB=GC=GD$."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false",
   "2": "true"
  },
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"160.0,30.0 52.0,192.0 238.0,202.0\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\" stroke-width=\"2\"/><polygon points=\"160.0,30.0 238.0,202.0 272.0,128.0\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\" stroke-width=\"2\"/><line x1=\"52.0\" y1=\"192.0\" x2=\"272.0\" y2=\"128.0\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"52.0\" y1=\"192.0\" x2=\"238.0\" y2=\"202.0\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"238.0\" y1=\"202.0\" x2=\"272.0\" y2=\"128.0\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"160.0\" y1=\"30.0\" x2=\"52.0\" y2=\"192.0\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"160.0\" y1=\"30.0\" x2=\"238.0\" y2=\"202.0\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"160.0\" y1=\"30.0\" x2=\"272.0\" y2=\"128.0\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"187.0\" y1=\"174.0\" x2=\"52.0\" y2=\"192.0\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"187.0\" y1=\"174.0\" x2=\"238.0\" y2=\"202.0\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"187.0\" y1=\"174.0\" x2=\"272.0\" y2=\"128.0\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"160.0\" y1=\"30.0\" x2=\"187.0\" y2=\"174.0\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><path d=\"M184.8 162.2 L195.3 168.0 L197.5 179.8\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\"/><circle cx=\"166.8\" cy=\"66.0\" r=\"3.2\" fill=\"#1e3a8a\"/><circle cx=\"173.5\" cy=\"102.0\" r=\"3.2\" fill=\"#1e3a8a\"/><circle cx=\"180.2\" cy=\"138.0\" r=\"3.2\" fill=\"#1e3a8a\"/><circle cx=\"160.0\" cy=\"30.0\" r=\"3.2\" fill=\"#d97706\"/><text x=\"155.0\" y=\"21.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A</text><circle cx=\"52.0\" cy=\"192.0\" r=\"3.2\" fill=\"#d97706\"/><text x=\"35.0\" y=\"205.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">B</text><circle cx=\"238.0\" cy=\"202.0\" r=\"3.2\" fill=\"#d97706\"/><text x=\"245.0\" y=\"218.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">C</text><circle cx=\"272.0\" cy=\"128.0\" r=\"3.2\" fill=\"#d97706\"/><text x=\"281.0\" y=\"133.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">D</text><circle cx=\"187.0\" cy=\"174.0\" r=\"3.2\" fill=\"#d97706\"/><text x=\"195.0\" y=\"190.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A'</text><circle cx=\"180.2\" cy=\"138.0\" r=\"3.2\" fill=\"#d97706\"/><text x=\"162.2\" y=\"134.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">G</text><text x=\"160.0\" y=\"230.0\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"middle\">A' trọng tâm BCD;  GA = 3GA'</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Tứ diện đều: A' trọng tâm mặt BCD, trọng tâm G trên AA' với GA = 3GA'</div></div>$G$ là trọng tâm của tứ diện đều $ABCD$.\n1) Hình chiếu của đỉnh $A$ của tứ diện đều lên mặt đối diện là trọng tâm của tam giác $BCD$, nên $A'$ là trọng tâm của $BCD$. Đúng.\n2) Trọng tâm $G$ nằm trên $AA'$ với $AG=\\dfrac{3}{4}AA'$ và $GA'=\\dfrac{1}{4}AA'$, nên $GA=3GA'$, không phải $2GA'$. Sai.\n3) Do tính đối xứng của tứ diện đều, $G$ cách đều $B,C,D$. Đúng.\nKết luận: 1 Đúng, 2 Sai, 3 Đúng.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_07",
  "sourceQuestionIndex": 21
 },
 {
  "id": 917022,
  "type": "true_false",
  "content": "Một cơ sở sản xuất kệ sách và bàn làm việc. Mỗi kệ sách cần 5 giờ chế biến gỗ và 4 giờ hoàn thiện. Mỗi bàn làm việc cần 10 giờ chế biến gỗ và 3 giờ hoàn thiện. Công nhân của cơ sở sản xuất đủ để đáp ứng mỗi tháng có tối đa 600 giờ lao động để chế biến gỗ và 240 giờ lao động để hoàn thiện. Lợi nhuận của mỗi kệ sách là 400 nghìn đồng và mỗi bàn làm việc là 750 nghìn đồng.<br>Gọi $x$ là số kệ sách và $y$ là số bàn làm việc mà cửa hàng sản xuất được mỗi tháng.<br>Các khẳng định sau là đúng hay sai?",
  "options": [],
  "propositions": [
   "Bất phương trình mô tả số giờ chế biến gỗ của hai loại sản phẩm là $5x+10y\\le600$.",
   "Bất phương trình mô tả số giờ hoàn thiện của hai loại sản phẩm là $4x+3y\\ge240$.",
   "Hệ bất phương trình mô tả số lượng kệ sách và bàn làm việc thỏa mãn yêu cầu bài toán là $\\begin{cases}x+2y\\le120\\\\4x+3y\\le240\\\\x\\ge0,\\ y\\ge0\\end{cases}$",
   "Lợi nhuận tối đa mỗi tháng cửa hàng thu được là $45{,}6$ triệu đồng."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false",
   "2": "true",
   "3": "true"
  },
  "explanation": "1) Số giờ chế biến gỗ là $5x+10y$, tối đa 600 giờ nên $5x+10y\\le600$. Đúng.\n2) Số giờ hoàn thiện là $4x+3y$ và tối đa 240 giờ nên phải là $4x+3y\\le240$, không phải $\\ge$. Sai.\n3) Chia bất phương trình thứ nhất cho 5 được $x+2y\\le120$; cùng với $4x+3y\\le240$, $x\\ge0$, $y\\ge0$ đúng là hệ cần tìm. Đúng.\n4) Lợi nhuận $F=0{,}4x+0{,}75y$ (triệu đồng) đạt lớn nhất tại một đỉnh của miền nghiệm: $(0;60)$ cho $45$; $(60;0)$ cho $24$; giao điểm $(24;48)$ cho $0{,}4\\cdot24+0{,}75\\cdot48=45{,}6$. Vậy lợi nhuận tối đa là $45{,}6$ triệu đồng. Đúng.\nKết luận: 1 Đúng, 2 Sai, 3 Đúng, 4 Đúng.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_07",
  "sourceQuestionIndex": 22
 },
 {
  "id": 917023,
  "type": "drag_drop",
  "content": "Kéo ô vuông thích hợp thả vào vị trí tương ứng trong các câu sau:<br>Một hộp đựng 15 chiếc bút kích thước giống nhau, chỉ khác nhau về màu sắc. Trong đó có 5 chiếc bút màu xanh, 8 chiếc bút màu đen và 2 chiếc bút màu đỏ. Chọn ngẫu nhiên 4 chiếc bút trong hộp đó.<br>1) Xác suất để trong 4 chiếc bút lấy ra có đủ 3 màu là [1].<br>2) Xác suất để trong 4 chiếc bút lấy ra có ít nhất 2 chiếc bút cùng màu là [2].<br>(Các kết quả (nếu có) làm tròn đến hàng phần trăm)",
  "options": [],
  "choices": [
   "1",
   "0,65",
   "0,35"
  ],
  "correctAnswer": [
   "0,35",
   "1"
  ],
  "explanation": "Tổng số cách chọn: $C_{15}^{4}=1365$.\n1) Đủ 3 màu nghĩa là một màu có 2 chiếc, hai màu còn lại mỗi màu 1 chiếc: $C_5^2\\cdot8\\cdot2+C_8^2\\cdot5\\cdot2+C_2^2\\cdot5\\cdot8=160+280+40=480$ cách. Xác suất bằng $\\dfrac{480}{1365}\\approx0{,}35$.\n2) Lấy 4 chiếc bút từ 3 màu thì theo nguyên lí Dirichlet luôn có ít nhất 2 chiếc cùng màu, nên xác suất bằng $1$.\nKết luận: [1] $0{,}35$, [2] $1$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_07",
  "sourceQuestionIndex": 23
 },
 {
  "id": 917024,
  "type": "true_false",
  "content": "Một công ty sản xuất một loại bút bi để bán ra thị trường. Ngày thứ nhất công ty sản xuất được 1000 cái. Trong 9 ngày sau đó, số lượng sản xuất được trong một ngày liên tục tăng lên. Ngày thứ hai sản xuất nhiều hơn ngày thứ nhất là $a_1=10$ cái. Ngày thứ ba sản xuất nhiều hơn ngày thứ hai $a_2$ cái. Tương tự, ngày thứ mười sản xuất nhiều hơn ngày thứ chín là $a_9$ cái. Biết dãy số $a_1,a_2,\\ldots,a_n$ lập thành một cấp số nhân với công bội $q=2$.<br>Các khẳng định sau là đúng hay sai?",
  "options": [],
  "propositions": [
   "Số lượng bút bi sản xuất được sau 2 ngày đầu là 2010 cái.",
   "Số lượng bút bi nhà máy sản xuất được ở ngày thứ 5 là 1160 cái.",
   "Tổng số bút bi sau 10 ngày sản xuất của nhà máy là 15110 cái."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false",
   "2": "false"
  },
  "explanation": "$a_k=10\\cdot2^{k-1}$; số bút ngày thứ $k$ ($k\\ge2$) là $1000+a_1+\\ldots+a_{k-1}=1000+10\\left(2^{k-1}-1\\right)$.\n1) Ngày 1: 1000, ngày 2: 1010, tổng 2010 cái. Đúng.\n2) Ngày thứ 5: $1000+10(2^4-1)=1150$ cái, không phải 1160. Sai.\n3) Tổng 10 ngày: $1000+1010+1030+1070+1150+1310+1630+2270+3550+6110=20130$ cái, không phải 15110. Sai.\nKết luận: 1 Đúng, 2 Sai, 3 Sai.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_07",
  "sourceQuestionIndex": 24
 },
 {
  "id": 917025,
  "type": "fill_blank",
  "content": "Điền số nguyên thích hợp vào chỗ trống:<br>Mật khẩu hợp lệ của một khóa cửa điện tử được yêu cầu thỏa mãn các tính chất sau:<br>• Mật khẩu theo thứ tự gồm 2 chữ cái viết hoa không dấu, 4 chữ số và 2 ký tự đặc biệt trong nhóm ba ký tự * # !;<br>• Các chữ số và chữ cái không trùng nhau, ký tự đặc biệt có thể trùng nhau;<br>• Không dùng chữ I và O để tránh nhầm với số 1 và số 0;<br>• Theo cách đọc từ trái sang phải, chữ số đầu tiên của mỗi mật khẩu khác 0.<br>Số mật khẩu hợp lệ thỏa mãn các yêu cầu trên là ___.",
  "options": [],
  "correctAnswer": "22534848",
  "explanation": "Chữ cái: còn $26-2=24$ chữ, chọn 2 chữ khác nhau có thứ tự: $24\\cdot23=552$ cách.\nChữ số: chữ số đầu có 9 cách (khác 0), ba chữ số sau lần lượt $9,8,7$ cách: $9\\cdot9\\cdot8\\cdot7=4536$ cách.\nKí tự đặc biệt: mỗi vị trí 3 cách, được trùng nhau: $3^2=9$ cách.\nTổng số mật khẩu: $552\\cdot4536\\cdot9=22534848$.\nKết luận: điền $22534848$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_07",
  "sourceQuestionIndex": 25
 },
 {
  "id": 917026,
  "type": "true_false",
  "content": "Cho bất phương trình $\\log_5\\left(2^{2x}-3\\cdot2^x+3\\right)>0$ (1). Đặt $t=2^x$, $t>0$.<br>Các khẳng định sau là đúng hay sai?",
  "options": [],
  "propositions": [
   "Bất phương trình (1) trở thành $\\log_5\\left(t^2-3t+3\\right)>0$ (2).",
   "Bất phương trình (1) có nghiệm khi và chỉ khi bất phương trình (2) có nghiệm.",
   "Tập nghiệm của bất phương trình (1) là $S=\\{x\\in\\mathbb{R}\\mid0&lt;x<1\\}$."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "true",
   "2": "false"
  },
  "explanation": "1) $2^{2x}=(2^x)^2=t^2$ nên (1) trở thành $\\log_5(t^2-3t+3)>0$. Đúng.\n2) Cả hai bất phương trình đều có nghiệm (chẳng hạn $x=-1$ thỏa mãn (1) và $t=\\dfrac{1}{2}$ thỏa mãn (2)), nên khẳng định hai chiều này đúng. Đúng.\n3) $\\log_5(t^2-3t+3)>0\\Leftrightarrow t^2-3t+3>1\\Leftrightarrow t<1$ hoặc $t>2$; với $t=2^x$ được $x<0$ hoặc $x>1$, không phải $0&lt;x<1$. Sai.\nKết luận: 1 Đúng, 2 Đúng, 3 Sai.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_07",
  "sourceQuestionIndex": 26
 },
 {
  "id": 917027,
  "type": "multiple_choice",
  "content": "Một cửa hàng tiện lợi có hai quầy thanh toán. Trong một ngày, cửa hàng thống kê lại được thông tin sau:<br>• Quầy 1 phục vụ 65% tổng số khách, trong đó 30% là khách hàng có thẻ thành viên.<br>• Quầy 2 phục vụ 35% tổng số khách, trong đó 55% là khách hàng có thẻ thành viên.<br>Chọn ngẫu nhiên một khách hàng đã thanh toán. Biết rằng khách hàng được chọn là khách hàng có thẻ thành viên. Xác suất người này đã thanh toán tại quầy 1 là",
  "options": [
   "A. $\\dfrac{26}{35}$.",
   "B. $\\dfrac{9}{35}$.",
   "C. $\\dfrac{77}{155}$.",
   "D. $\\dfrac{78}{155}$."
  ],
  "correctAnswer": "D",
  "explanation": "Xác suất khách có thẻ và thanh toán tại quầy 1: $0{,}65\\cdot0{,}30=0{,}195$.\nXác suất khách có thẻ: $0{,}65\\cdot0{,}30+0{,}35\\cdot0{,}55=0{,}195+0{,}1925=0{,}3875$.\nXác suất cần tìm: $\\dfrac{0{,}195}{0{,}3875}=\\dfrac{78}{155}$.\nKết luận: chọn D.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_07",
  "sourceQuestionIndex": 27
 },
 {
  "id": 917028,
  "type": "true_false",
  "content": "Một giải đấu đua xe chạy trên đường đua khép kín với chu vi là 3 km. Biết rằng, các xe đua đứng ngay trước vạch xuất phát và sau khi có hiệu lệnh bắt đầu, các xe cùng nhau vượt qua vạch xuất phát. Tại thời điểm $t_0$ (phút) khi xe A vượt qua vạch xuất phát lần thứ 3 thì thấy xe B đã qua vạch xuất phát lần thứ 3 và chạy trước xe A khoảng cách 500 m. Vận tốc trung bình của xe đua được tính bởi công thức $v=\\dfrac{S}{t}$ với $v$ là vận tốc trung bình, $S$ là quãng đường di chuyển, $t$ là thời gian xe di chuyển.<br>Các khẳng định sau là đúng hay sai?",
  "options": [],
  "propositions": [
   "Tổng quãng đường xe B đã chạy được từ khi xuất phát đến thời điểm $t_0$ là $9{,}5$ km.",
   "Tỉ lệ vận tốc của xe B so với xe A là $\\dfrac{13}{12}$.",
   "Để xe A đuổi kịp xe B trước khi vượt qua vạch xuất phát lần thứ 5 thì sau thời điểm $t_0$, xe A cần tăng tốc độ trung bình lên ít nhất $\\dfrac{13}{11}$ lần so với ban đầu."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false",
   "2": "false"
  },
  "explanation": "Đến lần qua vạch thứ 3, xe A đã chạy $3\\cdot3=9$ km.\n1) Xe B chạy trước A $0{,}5$ km nên đã chạy $9+0{,}5=9{,}5$ km. Đúng.\n2) Trong cùng thời gian $t_0$, tỉ lệ vận tốc bằng tỉ lệ quãng đường: $\\dfrac{v_B}{v_A}=\\dfrac{9{,}5}{9}=\\dfrac{19}{18}\\ne\\dfrac{13}{12}$. Sai.\n3) Từ $t_0$, xe A còn $6$ km nữa thì qua vạch lần thứ 5. Nếu A tăng tốc lên $k$ lần và B giữ nguyên tốc độ, A đuổi kịp B đúng lúc qua vạch lần thứ 5 khi $6=0{,}5+\\dfrac{19}{3k}$, tức $k=\\dfrac{38}{33}\\approx1{,}15<\\dfrac{13}{11}$. Vậy chỉ cần tăng hơn $\\dfrac{38}{33}$ lần là đủ, không cần tới $\\dfrac{13}{11}$ lần. Sai.\nKết luận: 1 Đúng, 2 Sai, 3 Sai.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_07",
  "sourceQuestionIndex": 28
 },
 {
  "id": 917029,
  "type": "fill_blank",
  "content": "Điền số nguyên thích hợp vào ô trống.<br>Cho hình chóp $S.ABCD$ có đáy là hình bình hành tâm $O$ và $SO=15$. Biết rằng tồn tại duy nhất điểm $I$ thỏa mãn $\\overrightarrow{IS}+\\overrightarrow{IA}+\\overrightarrow{IB}+\\overrightarrow{IC}+\\overrightarrow{ID}=\\overrightarrow{0}$. Giá trị của biểu thức $Q=\\overrightarrow{IS}\\cdot\\overrightarrow{SO}$ bằng ___.",
  "options": [],
  "correctAnswer": "-180",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"160.0,28.0 52.0,188.0 205.0,196.0\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\" stroke-width=\"2\"/><polygon points=\"160.0,28.0 205.0,196.0 268.0,142.0\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\" stroke-width=\"2\"/><line x1=\"268.0\" y1=\"142.0\" x2=\"112.0\" y2=\"132.0\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"112.0\" y1=\"132.0\" x2=\"52.0\" y2=\"188.0\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"160.0\" y1=\"28.0\" x2=\"112.0\" y2=\"132.0\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"52.0\" y1=\"188.0\" x2=\"205.0\" y2=\"196.0\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"205.0\" y1=\"196.0\" x2=\"268.0\" y2=\"142.0\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"160.0\" y1=\"28.0\" x2=\"52.0\" y2=\"188.0\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"160.0\" y1=\"28.0\" x2=\"205.0\" y2=\"196.0\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"160.0\" y1=\"28.0\" x2=\"268.0\" y2=\"142.0\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"52.0\" y1=\"188.0\" x2=\"268.0\" y2=\"142.0\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"205.0\" y1=\"196.0\" x2=\"112.0\" y2=\"132.0\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"160.0\" y1=\"28.0\" x2=\"160.0\" y2=\"165.0\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"160.0\" y1=\"137.6\" x2=\"160.0\" y2=\"28.0\" stroke=\"#d97706\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"160.0\" y1=\"137.6\" x2=\"160.0\" y2=\"165.0\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><circle cx=\"160.0\" cy=\"28.0\" r=\"3.2\" fill=\"#d97706\"/><text x=\"155.0\" y=\"19.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">S</text><circle cx=\"52.0\" cy=\"188.0\" r=\"3.2\" fill=\"#d97706\"/><text x=\"35.0\" y=\"201.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A</text><circle cx=\"205.0\" cy=\"196.0\" r=\"3.2\" fill=\"#d97706\"/><text x=\"211.0\" y=\"213.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">B</text><circle cx=\"268.0\" cy=\"142.0\" r=\"3.2\" fill=\"#d97706\"/><text x=\"277.0\" y=\"148.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">C</text><circle cx=\"112.0\" cy=\"132.0\" r=\"3.2\" fill=\"#d97706\"/><text x=\"94.0\" y=\"128.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">D</text><circle cx=\"160.0\" cy=\"165.0\" r=\"3.2\" fill=\"#d97706\"/><text x=\"156.0\" y=\"185.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">O</text><circle cx=\"160.0\" cy=\"137.6\" r=\"3.2\" fill=\"#d97706\"/><text x=\"170.0\" y=\"133.6\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">I</text><text x=\"205.0\" y=\"95.0\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"start\">SO = 15</text><text x=\"160.0\" y=\"230.0\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"middle\">I trên SO, IS : IO = 4 : 1</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Chóp S.ABCD đáy bình hành tâm O; I trên SO với IS : IO = 4 : 1, SO = 15</div></div>Vì $O$ là trung điểm của $AC$ và $BD$ nên $\\overrightarrow{IA}+\\overrightarrow{IC}=2\\overrightarrow{IO}$ và $\\overrightarrow{IB}+\\overrightarrow{ID}=2\\overrightarrow{IO}$.\nĐiều kiện cho $\\overrightarrow{IS}+4\\overrightarrow{IO}=\\overrightarrow{0}$, suy ra $I$ nằm trên đoạn $SO$ với $\\overrightarrow{IS}=\\dfrac{4}{5}\\overrightarrow{OS}$.\nDo đó $Q=\\overrightarrow{IS}\\cdot\\overrightarrow{SO}=\\dfrac{4}{5}\\overrightarrow{OS}\\cdot\\overrightarrow{SO}=-\\dfrac{4}{5}SO^2=-\\dfrac{4}{5}\\cdot225=-180$.\nKết luận: điền $-180$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_07",
  "sourceQuestionIndex": 29
 },
 {
  "id": 917030,
  "type": "drag_drop",
  "content": "Kéo ô thích hợp thả vào vị trí tương ứng để hoàn thành lời giải đúng của bài toán sau:<br>Đề bài: Cho hình nón có chiều cao $h$ và bán kính đáy $R$. Tìm diện tích lớn nhất của thiết diện khi cắt hình nón bởi một mặt phẳng đi qua đỉnh của hình nón.<br>Lời giải tóm tắt: Giả sử hình nón có đỉnh $S$, đường tròn đáy tâm $O$ bán kính $R$, chiều cao $SO=h$. Thiết diện khi cắt hình nón bởi một mặt phẳng đi qua đỉnh của nó luôn có dạng tam giác cân $SAB$, với $A,B$ là hai điểm nằm trên đường tròn đáy. Gọi $H$ là trung điểm của $AB$ và đặt $AH=x$, $0\\le x\\le R$.<br>Ta tính được $HO=$ [1] và $SH=\\sqrt{h^2+R^2-x^2}$.<br>Từ đó diện tích thiết diện $S=x\\sqrt{h^2+R^2-x^2}$. Ta đặt $t=x^2$, $0\\le t\\le R^2$ thì $y=S^2=t\\left(h^2+R^2-t\\right)$.<br>Sử dụng đạo hàm để khảo sát hàm số $y$ theo $t$ ta đi tới kết quả có hai trường hợp:<br>Nếu $h\\le R$ thì $S_{max}=$ [2];<br>Nếu $h>R$ thì $S_{max}=$ [3].",
  "options": [],
  "choices": [
   "$h^2+R^2$",
   "$\\sqrt{h^2+R^2}$",
   "$\\sqrt{R^2-x^2}$",
   "$\\dfrac{1}{2}\\left(h^2+R^2\\right)$",
   "$Rh$"
  ],
  "correctAnswer": [
   "$\\sqrt{R^2-x^2}$",
   "$\\dfrac{1}{2}\\left(h^2+R^2\\right)$",
   "$Rh$"
  ],
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"160.0,28.0 72.0,200.0 248.0,176.0\" fill=\"rgba(217,119,6,.13)\" stroke=\"none\" stroke-width=\"2\"/><ellipse cx=\"160\" cy=\"188\" rx=\"96\" ry=\"24\" fill=\"rgba(37,99,235,.08)\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><path d=\"M64 188 A96 24 0 0 1 256 188\" fill=\"none\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><line x1=\"160.0\" y1=\"28.0\" x2=\"72.0\" y2=\"200.0\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"160.0\" y1=\"28.0\" x2=\"248.0\" y2=\"176.0\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"72.0\" y1=\"200.0\" x2=\"248.0\" y2=\"176.0\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"160.0\" y1=\"28.0\" x2=\"160.0\" y2=\"188.0\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"160.0\" y1=\"28.0\" x2=\"160.0\" y2=\"188.0\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"160.0\" y1=\"188.0\" x2=\"72.0\" y2=\"200.0\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"160.0\" y1=\"188.0\" x2=\"160.0\" y2=\"188.0\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"115.2\" y1=\"188.1\" x2=\"116.8\" y2=\"199.9\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"203.2\" y1=\"176.1\" x2=\"204.8\" y2=\"187.9\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M148.1 189.6 L148.1 177.6 L160.0 176.0\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\"/><circle cx=\"160.0\" cy=\"28.0\" r=\"3.2\" fill=\"#d97706\"/><text x=\"155.0\" y=\"19.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">S</text><circle cx=\"160.0\" cy=\"188.0\" r=\"3.2\" fill=\"#d97706\"/><text x=\"144.0\" y=\"206.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">O</text><circle cx=\"72.0\" cy=\"200.0\" r=\"3.2\" fill=\"#d97706\"/><text x=\"56.0\" y=\"214.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A</text><circle cx=\"248.0\" cy=\"176.0\" r=\"3.2\" fill=\"#d97706\"/><text x=\"256.0\" y=\"184.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">B</text><circle cx=\"160.0\" cy=\"188.0\" r=\"3.2\" fill=\"#d97706\"/><text x=\"156.0\" y=\"178.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">H</text><text x=\"108.0\" y=\"214.0\" font-size=\"13\" font-weight=\"600\" fill=\"#d97706\" text-anchor=\"middle\">AH = x</text><text x=\"172.0\" y=\"110.0\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"start\">SO = h</text><text x=\"110.0\" y=\"214.0\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">OA = R</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Nón đỉnh S: thiết diện SAB cân, H trung điểm AB, AH = x, SO = h, OA = R</div></div>1) Tam giác $OHA$ vuông tại $H$ nên $HO=\\sqrt{OA^2-AH^2}=\\sqrt{R^2-x^2}$.\n$y=t(h^2+R^2-t)$ là parabol theo $t$ đạt đỉnh tại $t=\\dfrac{h^2+R^2}{2}$.\n2) Nếu $h\\le R$ thì $\\dfrac{h^2+R^2}{2}\\le R^2$ nên giá trị lớn nhất đạt tại đỉnh: $S_{max}=\\dfrac{h^2+R^2}{2}$.\n3) Nếu $h>R$ thì $y$ đồng biến trên $[0;R^2]$ nên giá trị lớn nhất đạt tại $t=R^2$: $S_{max}=R\\sqrt{h^2}=Rh$.\nKết luận: [1] $\\sqrt{R^2-x^2}$, [2] $\\dfrac{1}{2}\\left(h^2+R^2\\right)$, [3] $Rh$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_07",
  "sourceQuestionIndex": 30
 },
 {
  "id": 917031,
  "type": "true_false",
  "content": "Cho dãy số $(u_n)$ xác định bởi $\\begin{cases}u_1=2\\\\u_{n+1}=3u_n-5,\\ \\forall n\\ge1\\end{cases}$<br>Xét tính đúng/sai của các phát biểu sau:",
  "options": [],
  "propositions": [
   "1) Dãy $(u_n)$ là một cấp số cộng.",
   "2) Đặt $v_n=u_n+\\alpha$. Dãy số $(v_n)$ là một cấp số nhân khi và chỉ khi $\\alpha=\\dfrac{5}{2}$.",
   "3) Công thức số hạng tổng quát của $(u_n)$ là $\\dfrac{-3^{n-1}+5}{2}$."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "false",
   "2": "true"
  },
  "explanation": "$u_1=2$, $u_2=1$, $u_3=-2$, $u_4=-11$.\n1) Các hiệu $u_2-u_1=-1$, $u_3-u_2=-3$ khác nhau nên $(u_n)$ không phải cấp số cộng. Sai.\n2) $v_{n+1}=3u_n-5+\\alpha=3v_n-2\\alpha-5$; $(v_n)$ là cấp số nhân khi $-2\\alpha-5=0$, tức $\\alpha=-\\dfrac{5}{2}$, không phải $\\dfrac{5}{2}$. Sai.\n3) Với $\\alpha=-\\dfrac{5}{2}$, $v_n=u_n-\\dfrac{5}{2}$ là cấp số nhân công bội 3, $v_1=-\\dfrac{1}{2}$ nên $u_n=\\dfrac{5}{2}-\\dfrac{1}{2}\\cdot3^{n-1}=\\dfrac{-3^{n-1}+5}{2}$. Đúng.\nKết luận: 1 Sai, 2 Sai, 3 Đúng.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_07",
  "sourceQuestionIndex": 31
 },
 {
  "id": 917032,
  "type": "drag_drop",
  "content": "Sử dụng công thức nhị thức Newton $(a+b)^n=\\sum\\limits_{k=0}^{n}C_n^k a^{n-k}b^k$, xét khai triển $\\left(x-\\dfrac{2}{x^2}\\right)^{12}$.<br>Kéo ô thích hợp thả vào vị trí tương ứng để hoàn thành các câu sau:<br>1) Số các số hạng trong khai triển chứa lũy thừa cơ số $x$ với số mũ không âm bằng [1].<br>2) Tổng hệ số của các số hạng trong khai triển bằng [2].<br>3) Số hạng không phụ thuộc vào $x$ trong khai triển bằng [3].",
  "options": [],
  "choices": [
   "1",
   "4096",
   "5",
   "4",
   "7920"
  ],
  "correctAnswer": [
   "5",
   "1",
   "7920"
  ],
  "explanation": "Số hạng tổng quát: $C_{12}^{k}x^{12-k}\\left(-\\dfrac{2}{x^2}\\right)^k=C_{12}^{k}(-2)^k x^{12-3k}$ với $0\\le k\\le12$.\n1) Số mũ không âm khi $12-3k\\ge0$, tức $k\\le4$: có 5 số hạng ($k=0,1,2,3,4$).\n2) Tổng hệ số bằng giá trị khai triển tại $x=1$: $(1-2)^{12}=1$.\n3) Số hạng không phụ thuộc $x$ ứng với $12-3k=0$, tức $k=4$: $C_{12}^{4}(-2)^4=495\\cdot16=7920$.\nKết luận: [1] $5$, [2] $1$, [3] $7920$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_07",
  "sourceQuestionIndex": 32
 },
 {
  "id": 917033,
  "type": "multiple_choice",
  "content": "Với mỗi số nguyên dương $n$, đặt $u_n=\\left(1+\\dfrac{1}{3}\\right)\\cdot\\left(1+\\dfrac{1}{3^2}\\right)\\cdot\\ldots\\cdot\\left(1+\\dfrac{1}{3^n}\\right)$.<br>Trong các khẳng định sau, có bao nhiêu khẳng định đúng?<br>(I) Tồn tại vô số số nguyên dương $n$ sao cho $u_n>1{,}53$.<br>(II) $\\ln u_n=\\ln\\left(1+\\dfrac{1}{3}\\right)+\\ln\\left(1+\\dfrac{1}{3^2}\\right)+\\ldots+\\ln\\left(1+\\dfrac{1}{3^n}\\right)$.<br>(III) Tồn tại số nguyên dương $k$ sao cho $\\ln\\left(1+\\dfrac{1}{3^k}\\right)\\ge\\dfrac{1}{3^k}$.<br>(IV) Tồn tại số nguyên dương $n$ sao cho $u_n>1{,}65$.",
  "options": [
   "A. 4.",
   "B. 3.",
   "C. 1.",
   "D. 2."
  ],
  "correctAnswer": "D",
  "explanation": "(I) Dãy $(u_n)$ tăng và $u_3=\\dfrac{4}{3}\\cdot\\dfrac{10}{9}\\cdot\\dfrac{28}{27}\\approx1{,}54>1{,}53$ nên mọi $n\\ge3$ đều thỏa mãn: có vô số $n$. Đúng.\n(II) Logarit của tích bằng tổng các logarit. Đúng.\n(III) Với $x>0$, $\\ln(1+x)&lt;x$ nên $\\ln\\left(1+\\dfrac{1}{3^k}\\right)<\\dfrac{1}{3^k}$ với mọi $k$. Sai.\n(IV) $\\ln u_n=\\sum_{k=1}^{n}\\ln\\left(1+\\dfrac{1}{3^k}\\right)<\\sum_{k=1}^{n}\\dfrac{1}{3^k}<\\dfrac{1}{2}$ nên $u_n&lt;e^{1/2}\\approx1{,}649<1{,}65$ với mọi $n$. Sai.\nCó 2 khẳng định đúng. Kết luận: chọn D.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_07",
  "sourceQuestionIndex": 33
 },
 {
  "id": 917034,
  "type": "fill_blank",
  "content": "Điền số nguyên thích hợp vào ô trống.<br>Cho khối cầu $(S)$ có bán kính là 8 dm. Để làm một chiếc lu đựng nước, người ta cắt bỏ khối cầu $(S)$ bởi hai mặt phẳng song song và cùng vuông góc với một đường kính của $(S)$, đồng thời hai mặt phẳng này cùng cách tâm của $(S)$ một khoảng 4 dm. Chiếc lu chứa được nhiều nhất khoảng ___ lít nước (kết quả làm tròn đến hàng đơn vị).<br><img src='file/vlcma-toan07-cau34.png' class='mt-4 mb-4 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'>",
  "options": [],
  "correctAnswer": "1474",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><circle cx=\"160\" cy=\"118\" r=\"92\" fill=\"rgba(37,99,235,.08)\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><polygon points=\"118.0,36.0 202.0,36.0 202.0,200.0 118.0,200.0\" fill=\"rgba(217,119,6,.13)\" stroke=\"none\" stroke-width=\"2\"/><path d=\"M118 36 A92 92 0 0 1 202 36 L202 200 A92 92 0 0 1 118 200 Z\" fill=\"rgba(217,119,6,.13)\" stroke=\"none\"/><line x1=\"118.0\" y1=\"36.0\" x2=\"118.0\" y2=\"200.0\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"202.0\" y1=\"36.0\" x2=\"202.0\" y2=\"200.0\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"45.0\" y1=\"118.0\" x2=\"275.0\" y2=\"118.0\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"160.0\" y1=\"118.0\" x2=\"118.0\" y2=\"118.0\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"160.0\" y1=\"118.0\" x2=\"202.0\" y2=\"118.0\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"139.0\" y1=\"112.0\" x2=\"139.0\" y2=\"124.0\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"181.0\" y1=\"112.0\" x2=\"181.0\" y2=\"124.0\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M118.0 107.0 L129.0 107.0 L129.0 118.0\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\"/><path d=\"M202.0 107.0 L191.0 107.0 L191.0 118.0\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\"/><line x1=\"160.0\" y1=\"118.0\" x2=\"225.0\" y2=\"53.0\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><text x=\"198.5\" y=\"77.5\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"start\">R = 8 dm</text><circle cx=\"160.0\" cy=\"118.0\" r=\"3.2\" fill=\"#d97706\"/><text x=\"155.0\" y=\"138.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">O</text><text x=\"139.0\" y=\"106.0\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"middle\">4</text><text x=\"181.0\" y=\"106.0\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"middle\">4</text><text x=\"160.0\" y=\"230.0\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"middle\">hai mặt cắt cách tâm 4 dm; phần lu ở giữa</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Cầu R = 8 dm cắt bởi hai mặt phẳng song song cách tâm 4 dm, lu là phần giữa</div></div>Đặt trục $Ox$ dọc theo đường kính vuông góc với hai mặt phẳng cắt, gốc tại tâm cầu; phần lu ứng với $-4\\le x\\le4$ và thiết diện tại $x$ là hình tròn bán kính $\\sqrt{64-x^2}$.\nThể tích: $V=\\pi\\int_{-4}^{4}\\left(64-x^2\\right)dx=\\pi\\left[64x-\\dfrac{x^3}{3}\\right]_{-4}^{4}=\\dfrac{1408\\pi}{3}\\approx1474{,}45$ dm$^3$.\nVì $1$ dm$^3=1$ lít, chiếc lu chứa được khoảng $1474$ lít nước.\nKết luận: điền $1474$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_07",
  "sourceQuestionIndex": 34
 },
 {
  "id": 917035,
  "type": "multiple_choice",
  "content": "Cho hàm số $y=f(x)$ có đạo hàm $f'(x)=2x^2+8x-4$, $\\forall x\\in\\mathbb{R}$. Có bao nhiêu giá trị nguyên của tham số $m$ thuộc $(-2025;2025)$ để hàm số $h(x)=f(x)-(3m+4)x+5$ đồng biến trên khoảng $(-5;5)$?",
  "options": [
   "A. 1997.",
   "B. 1998.",
   "C. 2020.",
   "D. 2019."
  ],
  "correctAnswer": "D",
  "explanation": "$h'(x)=2x^2+8x-4-(3m+4)=2x^2+8x-8-3m$.\n$h$ đồng biến trên $(-5;5)$ khi $h'(x)\\ge0$ trên khoảng này; $h'$ là parabol đạt giá trị nhỏ nhất tại $x=-2$ với $h'(-2)=-16-3m$.\nCần $-16-3m\\ge0$, tức $m\\le-\\dfrac{16}{3}$; $m$ nguyên nên $m\\le-6$.\nKết hợp $m\\in(-2025;2025)$ được $m\\in\\{-2024;\\ldots;-6\\}$, gồm $2019$ giá trị.\nKết luận: chọn D.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_07",
  "sourceQuestionIndex": 35
 },
 {
  "id": 917036,
  "type": "fill_blank",
  "content": "Điền số thập phân thích hợp vào ô trống và dùng dấu phẩy phân cách giữa phần nguyên và phần thập phân.<br>Cho hình chóp tam giác $S.ABC$. Trên ba trung tuyến $SM,SN,SP$ của ba mặt bên $(SBC)$, $(SAC)$, $(SAB)$ lấy ba điểm $D,E,F$ sao cho $\\dfrac{SD}{SM}=\\dfrac{1}{2}$, $\\dfrac{SE}{SN}=\\dfrac{2}{3}$, $\\dfrac{SF}{SP}=\\dfrac{3}{5}$. Mặt phẳng $(DEF)$ chia hình chóp thành hai phần, có tỉ lệ thể tích phần lớn : phần nhỏ bằng ___. (Làm tròn kết quả đến hàng phần trăm).<br>Biết nếu trên ba cạnh bên $SA,SB,SC$ của hình chóp $S.ABC$ lần lượt lấy ba điểm $A',B',C'$ thì tỉ lệ thể tích được tính bởi $\\dfrac{V_{S.A'B'C'}}{V_{S.ABC}}=\\dfrac{SA'}{SA}\\cdot\\dfrac{SB'}{SB}\\cdot\\dfrac{SC'}{SC}$.",
  "options": [],
  "correctAnswer": "3,63",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"160.0,30.0 55.0,195.0 235.0,200.0\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\" stroke-width=\"2\"/><polygon points=\"160.0,30.0 235.0,200.0 265.0,130.0\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\" stroke-width=\"2\"/><polygon points=\"70.0,171.4 194.6,108.5 217.3,84.5\" fill=\"rgba(217,119,6,.13)\" stroke=\"none\" stroke-width=\"2\"/><line x1=\"55.0\" y1=\"195.0\" x2=\"265.0\" y2=\"130.0\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"55.0\" y1=\"195.0\" x2=\"235.0\" y2=\"200.0\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"235.0\" y1=\"200.0\" x2=\"265.0\" y2=\"130.0\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"160.0\" y1=\"30.0\" x2=\"55.0\" y2=\"195.0\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"160.0\" y1=\"30.0\" x2=\"235.0\" y2=\"200.0\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"160.0\" y1=\"30.0\" x2=\"265.0\" y2=\"130.0\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"160.0\" y1=\"30.0\" x2=\"250.0\" y2=\"165.0\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"160.0\" y1=\"30.0\" x2=\"160.0\" y2=\"162.5\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"160.0\" y1=\"30.0\" x2=\"145.0\" y2=\"197.5\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"237.0\" y1=\"180.1\" x2=\"248.0\" y2=\"184.9\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"252.0\" y1=\"145.1\" x2=\"263.0\" y2=\"149.9\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"216.7\" y1=\"151.2\" x2=\"213.1\" y2=\"139.8\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"211.9\" y1=\"152.7\" x2=\"208.3\" y2=\"141.3\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"111.7\" y1=\"183.7\" x2=\"108.1\" y2=\"172.3\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"106.9\" y1=\"185.2\" x2=\"103.3\" y2=\"173.8\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"95.2\" y1=\"190.1\" x2=\"94.8\" y2=\"202.1\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"100.2\" y1=\"190.3\" x2=\"99.8\" y2=\"202.2\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"105.2\" y1=\"190.4\" x2=\"104.8\" y2=\"202.4\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"185.2\" y1=\"192.6\" x2=\"184.8\" y2=\"204.6\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"190.2\" y1=\"192.8\" x2=\"189.8\" y2=\"204.7\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"195.2\" y1=\"192.9\" x2=\"194.8\" y2=\"204.9\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"70.0\" y1=\"171.4\" x2=\"194.6\" y2=\"108.5\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"194.6\" y1=\"108.5\" x2=\"217.3\" y2=\"84.5\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"217.3\" y1=\"84.5\" x2=\"70.0\" y2=\"171.4\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><circle cx=\"160.0\" cy=\"30.0\" r=\"3.2\" fill=\"#d97706\"/><text x=\"155.0\" y=\"21.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">S</text><circle cx=\"55.0\" cy=\"195.0\" r=\"3.2\" fill=\"#d97706\"/><text x=\"38.0\" y=\"208.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A</text><circle cx=\"235.0\" cy=\"200.0\" r=\"3.2\" fill=\"#d97706\"/><text x=\"242.0\" y=\"215.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">B</text><circle cx=\"265.0\" cy=\"130.0\" r=\"3.2\" fill=\"#d97706\"/><text x=\"274.0\" y=\"135.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">C</text><circle cx=\"250.0\" cy=\"165.0\" r=\"3.2\" fill=\"#d97706\"/><text x=\"258.0\" y=\"179.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">M</text><circle cx=\"160.0\" cy=\"162.5\" r=\"3.2\" fill=\"#d97706\"/><text x=\"142.0\" y=\"170.5\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">N</text><circle cx=\"145.0\" cy=\"197.5\" r=\"3.2\" fill=\"#d97706\"/><text x=\"139.0\" y=\"217.5\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">P</text><circle cx=\"205.0\" cy=\"97.5\" r=\"3.2\" fill=\"#d97706\"/><text x=\"214.0\" y=\"93.5\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">D</text><circle cx=\"160.0\" cy=\"118.3\" r=\"3.2\" fill=\"#d97706\"/><text x=\"142.0\" y=\"116.3\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">E</text><circle cx=\"151.0\" cy=\"130.5\" r=\"3.2\" fill=\"#d97706\"/><text x=\"133.0\" y=\"142.5\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">F</text><circle cx=\"70.0\" cy=\"171.4\" r=\"3.2\" fill=\"#d97706\"/><text x=\"50.0\" y=\"175.4\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A'</text><circle cx=\"194.6\" cy=\"108.5\" r=\"3.2\" fill=\"#d97706\"/><text x=\"202.6\" y=\"122.5\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">B'</text><circle cx=\"217.3\" cy=\"84.5\" r=\"3.2\" fill=\"#d97706\"/><text x=\"226.3\" y=\"78.5\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">C'</text><text x=\"160.0\" y=\"230.0\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"middle\">SD/SM=1/2, SE/SN=2/3, SF/SP=3/5</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Chóp S.ABC: D,E,F trên trung tuyến SM,SN,SP; mặt (DEF) cắt SA,SB,SC tại A',B',C'</div></div>Đặt $S$ làm gốc, gọi vectơ vị trí của $A,B,C$ là $\\vec{a},\\vec{b},\\vec{c}$; khi đó $D=\\dfrac{\\vec{b}+\\vec{c}}{4}$, $E=\\dfrac{\\vec{c}+\\vec{a}}{3}$, $F=\\dfrac{3(\\vec{a}+\\vec{b})}{10}$.\nMặt phẳng $(DEF)$ cắt $SA,SB,SC$ lần lượt tại $A',B',C'$ với $\\dfrac{SA'}{SA}=\\dfrac{6}{7}$, $\\dfrac{SB'}{SB}=\\dfrac{6}{13}$, $\\dfrac{SC'}{SC}=\\dfrac{6}{11}$ (kiểm tra được $D$ nằm trên $B'C'$, $E$ nằm trên $C'A'$, $F$ nằm trên $A'B'$).\nPhần nhỏ là tứ diện $S.A'B'C'$ có thể tích bằng $\\dfrac{6}{7}\\cdot\\dfrac{6}{13}\\cdot\\dfrac{6}{11}=\\dfrac{216}{1001}$ thể tích hình chóp.\nTỉ lệ phần lớn : phần nhỏ $=\\dfrac{1-\\dfrac{216}{1001}}{\\dfrac{216}{1001}}=\\dfrac{785}{216}\\approx3{,}63$.\nKết luận: điền $3{,}63$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_07",
  "sourceQuestionIndex": 36
 },
 {
  "id": 917037,
  "type": "multiple_choice",
  "content": "Trong không gian $Oxyz$, cho điểm $M(1;1;2)$. Có bao nhiêu mặt phẳng $(P)$ đi qua $M$ và cắt các trục $Ox,Oy,Oz$ lần lượt tại các điểm $A,B,C$ khác gốc tọa độ $O$ sao cho $OA=OB=OC$?",
  "options": [
   "A. 8.",
   "B. 1.",
   "C. 4.",
   "D. 3."
  ],
  "correctAnswer": "D",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><line x1=\"80.0\" y1=\"190.0\" x2=\"285.0\" y2=\"185.0\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"285.0,185.0 272.0,180.0 272.0,190.0\" fill=\"#1e3a8a\" stroke=\"none\" stroke-width=\"2\"/><text x=\"291.0\" y=\"201.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">x</text><line x1=\"80.0\" y1=\"190.0\" x2=\"190.0\" y2=\"125.0\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"190.0,125.0 178.0,126.0 184.0,136.0\" fill=\"#1e3a8a\" stroke=\"none\" stroke-width=\"2\"/><text x=\"197.0\" y=\"123.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">y</text><line x1=\"80.0\" y1=\"190.0\" x2=\"85.0\" y2=\"30.0\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"85.0,30.0 80.0,43.0 90.0,43.0\" fill=\"#1e3a8a\" stroke=\"none\" stroke-width=\"2\"/><text x=\"69.0\" y=\"28.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">z</text><circle cx=\"80.0\" cy=\"190.0\" r=\"3.2\" fill=\"#d97706\"/><text x=\"63.0\" y=\"207.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">O</text><polygon points=\"255.0,190.0 205.0,118.0 80.0,45.0\" fill=\"rgba(217,119,6,.13)\" stroke=\"#d97706\" stroke-width=\"2\"/><line x1=\"167.5\" y1=\"184.0\" x2=\"167.5\" y2=\"196.0\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"139.5\" y1=\"148.8\" x2=\"145.5\" y2=\"159.2\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"74.0\" y1=\"117.5\" x2=\"86.0\" y2=\"117.5\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"150.0\" y1=\"128.0\" x2=\"150.0\" y2=\"190.0\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><circle cx=\"255.0\" cy=\"190.0\" r=\"3.2\" fill=\"#d97706\"/><text x=\"261.0\" y=\"206.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A</text><circle cx=\"205.0\" cy=\"118.0\" r=\"3.2\" fill=\"#d97706\"/><text x=\"213.0\" y=\"114.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">B</text><circle cx=\"80.0\" cy=\"45.0\" r=\"3.2\" fill=\"#d97706\"/><text x=\"62.0\" y=\"41.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">C</text><circle cx=\"150.0\" cy=\"128.0\" r=\"3.2\" fill=\"#d97706\"/><text x=\"158.0\" y=\"144.0\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">M(1;1;2)</text><text x=\"160.0\" y=\"230.0\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"middle\">OA = OB = OC,  M ∈ (P): có 3 mặt phẳng</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Mặt phẳng (P) qua M(1;1;2) cắt Ox, Oy, Oz tại A, B, C với OA = OB = OC</div></div>Đặt $A(a;0;0)$, $B(0;b;0)$, $C(0;0;c)$ với $|a|=|b|=|c|=t>0$; phương trình $(P)$: $\\dfrac{x}{a}+\\dfrac{y}{b}+\\dfrac{z}{c}=1$.\n$M\\in(P)$ cho $\\dfrac{1}{a}+\\dfrac{1}{b}+\\dfrac{2}{c}=1$; viết $a=s_1t$, $b=s_2t$, $c=s_3t$ với $s_i=\\pm1$ thì $t=s_1+s_2+2s_3$.\nCần $t>0$: chỉ các bộ dấu $(1,1,1)$, $(1,-1,1)$, $(-1,1,1)$ thỏa mãn (cho $t=4,2,2$).\nVậy có 3 mặt phẳng. Kết luận: chọn D.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_07",
  "sourceQuestionIndex": 37
 },
 {
  "id": 917038,
  "type": "fill_blank",
  "content": "Điền số thập phân thích hợp vào ô trống và dùng dấu phẩy phân cách giữa phần nguyên và phần thập phân.<br><img src='file/vlcma-toan07-cau38.png' class='mt-4 mb-4 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Trong rạp chiếu phim, màn hình $BC=3$ mét được đặt cách mặt đất một khoảng $CD=1{,}5$ mét như hình vẽ. Để người xem tại điểm $A$ có thể nhìn được màn hình ở góc lớn nhất thì độ dài $AD$ bằng ___ mét (làm tròn kết quả đến hàng phần mười).",
  "options": [],
  "correctAnswer": "2,6",
  "explanation": "Đặt $AD=x>0$; góc nhìn màn hình là $\\widehat{BAC}=\\widehat{BAD}-\\widehat{CAD}$ với $\\tan\\widehat{BAD}=\\dfrac{4{,}5}{x}$, $\\tan\\widehat{CAD}=\\dfrac{1{,}5}{x}$.\n$\\tan\\widehat{BAC}=\\dfrac{\\dfrac{4{,}5}{x}-\\dfrac{1{,}5}{x}}{1+\\dfrac{4{,}5\\cdot1{,}5}{x^2}}=\\dfrac{3x}{x^2+6{,}75}$.\nGóc nhìn lớn nhất khi $\\tan\\widehat{BAC}$ lớn nhất, tức $x^2+6{,}75$ nhỏ nhất so với $x$: theo AM-GM, $\\dfrac{3x}{x^2+6{,}75}\\le\\dfrac{3}{2\\sqrt{6{,}75}}$, dấu bằng khi $x=\\sqrt{6{,}75}\\approx2{,}6$.\nKết luận: điền $2{,}6$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_07",
  "sourceQuestionIndex": 38
 },
 {
  "id": 917039,
  "type": "multiple_choice",
  "content": "Biết rằng một số tự nhiên $n$ có tận cùng là 3 thì $n^{20}$ có hai chữ số tận cùng là 01. Số dư của phép chia $P=3033^{2025}$ cho 50 là",
  "options": [
   "A. 93.",
   "B. 32.",
   "C. 1.",
   "D. 43."
  ],
  "correctAnswer": "D",
  "explanation": "$3033$ có tận cùng là 3 nên $3033^{20}$ có hai chữ số tận cùng là 01, tức $3033^{20}\\equiv1\\pmod{50}$.\n$2025=20\\cdot101+5$ nên $P\\equiv3033^5\\equiv33^5\\pmod{50}$.\n$33^2=1089\\equiv39$, $33^4\\equiv39^2=1521\\equiv21$, $33^5\\equiv21\\cdot33=693\\equiv43\\pmod{50}$.\nKết luận: chọn D.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_07",
  "sourceQuestionIndex": 39
 },
 {
  "id": 917040,
  "type": "true_false",
  "content": "Có ba chiếc hộp đựng bút màu.<br>Hộp 1: Có 20 cây bút chì màu đỏ và 5 cây bút chì màu xanh.<br>Hộp 2: Có 15 cây bút chì màu đỏ và 10 cây bút chì màu xanh.<br>Hộp 3: Có 10 cây bút chì màu đỏ và 15 cây bút chì màu xanh.<br>Bạn Thanh chọn ngẫu nhiên một hộp, từ hộp đó lấy ra ngẫu nhiên một cây bút chì.<br>Xét tính đúng sai của các phát biểu sau:",
  "options": [],
  "propositions": [
   "1) Xác suất để bạn Thanh chọn hộp 3 là $\\dfrac{1}{3}$.",
   "2) Xác suất để cây bút chì bạn Thanh lấy ra có màu đỏ là $\\dfrac{3}{5}$.",
   "3) Giả sử cây bút chì bạn Thanh lấy ra có màu đỏ. Xác suất để cây bút chì đó thuộc hộp 3 là $\\dfrac{4}{9}$."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "true",
   "2": "false"
  },
  "explanation": "1) Chọn ngẫu nhiên một trong ba hộp nên xác suất chọn hộp 3 là $\\dfrac{1}{3}$. Đúng.\n2) Xác suất lấy được bút đỏ: $\\dfrac{1}{3}\\left(\\dfrac{20}{25}+\\dfrac{15}{25}+\\dfrac{10}{25}\\right)=\\dfrac{1}{3}\\cdot\\dfrac{45}{25}=\\dfrac{3}{5}$. Đúng.\n3) Theo công thức Bayes: $\\dfrac{\\dfrac{1}{3}\\cdot\\dfrac{10}{25}}{\\dfrac{3}{5}}=\\dfrac{2}{9}\\ne\\dfrac{4}{9}$. Sai.\nKết luận: 1 Đúng, 2 Đúng, 3 Sai.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_07",
  "sourceQuestionIndex": 40
 },
 {
  "id": 917041,
  "type": "multiple_choice",
  "content": "<div class='reading-passage'><div class='reading-intro'>Đọc văn bản sau và trả lời các câu hỏi từ 1 đến 10:</div><div class='reading-title'>Cơ nhân tạo giúp vải \"cử động\"</div><p><span class='reading-para-num'>[1]</span> Trong vài năm trở lại đây, lĩnh vực nghiên cứu robot mềm (soft robots) đã trở thành một chủ đề hấp dẫn nhiều nhà khoa học trên khắp thế giới. Khác với robot “cứng” truyền thống, robot mềm sẽ sử dụng những sợi cơ nhân tạo làm từ vật liệu mềm và dẻo - được lập trình để co giãn, chuyển động mềm mại dưới tác động của tác nhân kích thích - nhằm trở thành các thiết bị mang được trên người và ứng dụng trong y học.</p><p><span class='reading-para-num'>[2]</span> Dù việc phát triển các vật liệu như vậy đã có nhiều tiến bộ, song các nghiên cứu trước đây đều có những điểm hạn chế nhất định. Chẳng hạn, “những sợi cơ nhân tạo được điều khiển bằng nhiệt thì có tốc độ phản ứng rất chậm; sợi dùng hóa chất lại tạo ra lực rất yếu. Những sợi dùng cơ chế hoạt động khác như nước lại có kích thước rất to và khó có thể đan, dệt thành vải để thực sự ứng dụng trong cuộc sống”, TS. Nhỏ cho biết. Thực tế này đã khiến cho nhóm của anh nhận ra, muốn khắc phục được các nhược điểm của những sợi cơ nhân tạo trước đây thì phải làm ra được sợi “giống cơ của con người nhất”. Trong hình dung của nhóm nghiên cứu, sợi cơ ấy sẽ có kích thước thật nhỏ và được dẫn động bằng nước để có tốc độ phản ứng nhanh và điều khiển dễ dàng. Từ ý tưởng đó, sợi cơ nhân tạo mới do nhóm TS. Nhỏ phát triển có cấu trúc gồm hai lớp: lớp bên trong là một ống silicone nhỏ cỡ micromet để chứa chất lỏng, và lớp bên ngoài là một lò xo y tế xoắn dài để giữ cho ống bên trong không nở rộng theo chiều ngang. Với cách thiết kế như vậy, các sợi cơ của nhóm sẽ có thể được lập trình để co giãn tùy theo mục đích khi điều chỉnh áp suất thủy lực vào sợi cơ.</p><p><span class='reading-para-num'>[3]</span> Trái với tưởng tượng của nhiều người, “phương pháp gia công này thực ra rất đơn giản”, TS. Nhỏ cho hay. “Tuy nhiên, cách kết hợp hai vật liệu trên là một cách rất mới, đó có thể là lý do mà nhiều nghiên cứu trước đây chưa nghĩ đến. Phương pháp này có thể dùng để sản xuất ra hàng loạt sợi cơ được điều khiển bằng thủy lực có chiều dài ít nhất vài mét và đường kính chỉ 0,5 milimet – có thể được xem là kích thước nhỏ nhất trên thế giới hiện nay”. Không chỉ vậy, một điểm khác biệt nữa là sợi cơ này có tốc độ phản ứng (thay đổi hình dạng) rất nhanh và có thể được lập trình để điều khiển lực tạo ra ngay từ khi bắt đầu chế tạo thông qua việc thay đổi tỷ lệ co giãn của ống silicone bên trong. “Công nghệ này cũng giúp cho miếng vải khi được đan, dệt bằng sợi cơ có thể co giãn đa hướng và cũng có thể chuyển từ hình dạng 2D thành bất cứ hình dạng 3D nào mong muốn”, anh nói thêm.</p><p><span class='reading-para-num'>[4]</span> Nhóm của TS. Nhỏ đã sử dụng sợi cơ nhân tạo để thử nghiệm sản xuất ra các mẫu vải thông minh theo hai phương pháp: cách thứ nhất là sử dụng các kỹ thuật truyền thống để bện, đan, dệt sợi cơ thành vải thông minh; và cách thứ hai là gắn trực tiếp sợi cơ vào các loại vải thông thường để tạo ra chuyển động mong muốn. Một trong những ứng dụng là những bộ quần áo thông minh có thể giúp cho người tàn tật phục hồi chức năng, “chẳng hạn như khi mang bộ đồ đó vào thì có thể đứng lên đi được hoặc có thể giúp tăng tuần hoàn máu cho người bệnh”, TS. Nhỏ cho biết. “Sản phẩm cũng có thể nâng cao sức mạnh cho người mặc, giúp cho một người bình thường chỉ có thể mang vác được khoảng 20 kg nay có thể mang được vật nặng 50 kg”. Trong một thí nghiệm gần đây, nhóm của TS. Nhỏ đã tạo ra một robot mềm làm từ sợi cơ nhân tạo có thể nâng các vật thể có trọng lượng gấp 346 lần so với trọng lượng của nó.</p><p><span class='reading-para-num'>[5]</span> Không chỉ vậy, công nghệ này còn có thể dùng để tạo ra các thiết bị mô phỏng cảm giác trong môi trường ảo, “giúp cho một người ở xa có thể cảm nhận được như mình đang chạm vào người thân ở phía bên kia màn hình hoặc bác sĩ phẫu thuật có thể điều khiển từ xa robot mổ mà cảm giác được như đang chạm trực tiếp vào bệnh nhân”, TS. Nhỏ kỳ vọng. Và thực tế là hai năm trước, nhóm nghiên cứu của anh đã tạo ra được chiếc găng tay thông minh có chức năng như vậy nhờ vào việc sử dụng sợi cơ nhân tạo.</p><p><span class='reading-para-num'>[6]</span> Sợi cơ này còn là một tiền đề để tạo ra những thiết bị y tế có thể cứu sống hàng ngàn người, chẳng hạn như một trái tim nhân tạo. Nhóm của TS. Nhỏ đã nhận được tài trợ của Quỹ tim mạch quốc gia Úc để nghiên cứu và phát triển một thiết bị vải y tế thông minh giúp cho trái tim của những người bị suy tim có thể bơm máu mà không bị đào thải trong quãng thời gian chờ đợi được ghép tạng.</p><p><span class='reading-para-num'>[7]</span> Nhóm nghiên cứu của anh đang phối hợp chặt chẽ với các bệnh viện ở Sydney, Úc để có các tư vấn về mặt lâm sàng. Bên cạnh đó, nhóm vẫn tiếp tục các nghiên cứu để nâng cao hiệu quả của sợi cơ nhân tạo. “Hiện nay, sợi cơ của chúng tôi đang có kích thước khoảng 0,5 milimet. Dù kích thước này đã đủ để làm vải thông minh rồi nhưng mục tiêu mà chúng tôi mong muốn là có thể giảm được kích thước xuống khoảng nhỏ hơn 0,1 milimet để tương đương với kích thước sợi cơ thực sự của con người”.</p><p>Nguồn: Theo Mỹ Hạnh, Cơ nhân tạo giúp vải \"cử động\", Tạp chí Khoa học phát triển, đăng ngày 19/08/2022.</p></div>Câu 1. Theo tác giả, kế thừa những đặc điểm của \"robot cứng\" truyền thống, \"robot mềm\" đã trở thành hướng nghiên cứu mũi nhọn thuộc lĩnh vực y tế trong vài năm gần đây. Đúng hay sai?",
  "options": [
   "A. Đúng",
   "B. Sai"
  ],
  "correctAnswer": "B",
  "explanation": "Đoạn [1] nói robot mềm “khác với robot cứng truyền thống”, không phải kế thừa đặc điểm của robot cứng.\nĐoạn [1] cũng chỉ nói robot mềm nhằm trở thành thiết bị mang được trên người và ứng dụng trong y học, không khẳng định đây là hướng nghiên cứu mũi nhọn thuộc riêng lĩnh vực y tế.\nKết luận: Sai – chọn B.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_07",
  "sourceQuestionIndex": 1
 },
 {
  "id": 917042,
  "type": "drag_drop",
  "content": "Câu 2. Kéo thả đáp án vào ô trống phù hợp để hoàn thành nhận định sau:<br>Các vật liệu nhân tạo trong robot hiện nay cần được [1] do còn tồn tại nhiều nhược điểm. Chẳng hạn như, trong may mặc, chúng ta không thể sử dụng sợi nhân tạo điều khiển bằng [2], hay loại sợi sử dụng [3] lại không đạt được yêu cầu về lực.",
  "choices": [
   "hoá chất",
   "cải thiện",
   "loại bỏ",
   "nhiệt",
   "nước"
  ],
  "correctAnswer": [
   "cải thiện",
   "nước",
   "hoá chất"
  ],
  "explanation": "Chỗ trống 1: đoạn [2] nêu các nghiên cứu trước đều có hạn chế, nhóm nghiên cứu muốn khắc phục nhược điểm, nên điền “cải thiện”.\nChỗ trống 2: đoạn [2] nói sợi dùng nước có kích thước rất to, khó đan dệt thành vải, nên trong may mặc không thể sử dụng sợi điều khiển bằng “nước”.\nChỗ trống 3: đoạn [2] nói sợi dùng hóa chất tạo ra lực rất yếu, nên điền “hoá chất”.\nKết luận: cải thiện – nước – hoá chất.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_07",
  "sourceQuestionIndex": 2
 },
 {
  "id": 917043,
  "type": "drag_drop",
  "content": "Câu 3. Kéo thả đáp án vào ô trống phù hợp để hoàn thành nhận định sau:<br>Theo nghiên cứu của nhóm TS. Nhỏ, bằng việc thiết kế hai lớp để tạo sợi và sử dụng cơ chế điều khiển [1], ống silicone nhân tạo mới có thể lập trình để co giãn mềm mại [2].",
  "choices": [
   "theo chiều dọc",
   "thuỷ lực",
   "đa chiều",
   "lò xo",
   "theo chiều ngang"
  ],
  "correctAnswer": [
   "thuỷ lực",
   "đa chiều"
  ],
  "explanation": "Chỗ trống 1: đoạn [2] nói sợi cơ được lập trình co giãn khi điều chỉnh áp suất thủy lực, đoạn [3] gọi là sợi cơ điều khiển bằng thủy lực, nên điền “thuỷ lực”.\nChỗ trống 2: đoạn [3] nói vải đan dệt bằng sợi cơ có thể co giãn đa hướng, chuyển từ 2D thành 3D, nên điền “đa chiều”.\nKết luận: thuỷ lực – đa chiều.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_07",
  "sourceQuestionIndex": 3
 },
 {
  "id": 917044,
  "type": "fill_blank",
  "content": "Câu 4. Tìm một cụm từ không quá hai tiếng trong văn bản điền vào chỗ trống:<br>Theo đoạn [3], nhờ tiếp cận điểm khó nhất trong nghiên cứu theo một hướng đi lạ, nhóm của TS. Nhỏ đã tạo ra được sợi cơ với nhiều điểm vượt trội, có thể sản xuất ___ mà gia công lại không khó.",
  "correctAnswer": "hàng loạt",
  "explanation": "Đoạn [3] nói phương pháp gia công “thực ra rất đơn giản” và có thể dùng để “sản xuất ra hàng loạt sợi cơ”.\nCụm từ hai tiếng lấy nguyên văn là “hàng loạt”.\nKết luận: hàng loạt.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_07",
  "sourceQuestionIndex": 4
 },
 {
  "id": 917045,
  "type": "multiple_select",
  "content": "Câu 5. Theo đoạn [3], những nhận định nào sau đây là ĐÚNG về sợi cơ nhân tạo mới?",
  "options": [
   "A. Cách chế tạo ống silicone quyết định lực tạo ra mạnh hay yếu.",
   "B. Cách đan, dệt sợi ảnh hưởng đến chất lượng của miếng vải.",
   "C. Độ phản ứng của sợi phụ thuộc vào đường kính ống silicone.",
   "D. Độ co giãn của ống silicone chi phối tốc độ phản ứng được lập trình."
  ],
  "correctAnswer": [
   "A"
  ],
  "explanation": "Ý A đúng: đoạn [3] nói sợi có thể được lập trình để điều khiển lực tạo ra ngay từ khi bắt đầu chế tạo thông qua thay đổi tỷ lệ co giãn của ống silicone bên trong.\nÝ B sai: đoạn [3] chỉ nói vải đan dệt bằng sợi cơ co giãn đa hướng, không nói cách đan dệt ảnh hưởng đến chất lượng vải.\nÝ C sai: đoạn [3] nêu đường kính 0,5 milimet và tốc độ phản ứng rất nhanh, nhưng không nói tốc độ phụ thuộc vào đường kính.\nÝ D sai: tỷ lệ co giãn của ống silicone dùng để điều khiển lực tạo ra, không phải chi phối tốc độ phản ứng.\nKết luận: chỉ chọn A.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_07",
  "sourceQuestionIndex": 5
 },
 {
  "id": 917046,
  "type": "fill_blank",
  "content": "Câu 6. Tìm một cụm từ không quá hai tiếng trong văn bản điền vào chỗ trống.<br>Ngoài phương pháp đưa sợi cơ nhân tạo vào vải thông thường, nhóm nghiên cứu còn có thể kết hợp với phương pháp dệt may ___ để sản xuất ra mẫu vải thông minh.",
  "correctAnswer": "truyền thống",
  "explanation": "Đoạn [4] nêu hai phương pháp: dùng các kỹ thuật truyền thống để bện, đan, dệt sợi cơ thành vải thông minh; và gắn trực tiếp sợi cơ vào vải thông thường.\nPhương pháp còn lại ngoài gắn vào vải thường là dệt may “truyền thống”.\nKết luận: truyền thống.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_07",
  "sourceQuestionIndex": 6
 },
 {
  "id": 917047,
  "type": "drag_drop",
  "content": "Câu 7. Kéo thả đáp án vào ô trống phù hợp để hoàn thành nhận định sau:<br>Trong y tế, quần áo được làm từ vải thông minh có khả năng [1] những bệnh nhân tàn tật, cũng như hỗ trợ con người [2] các vật có trọng lượng lớn.",
  "choices": [
   "cầm nắm",
   "trợ năng",
   "chữa trị",
   "di chuyển"
  ],
  "correctAnswer": [
   "trợ năng",
   "cầm nắm"
  ],
  "explanation": "Chỗ trống 1: đoạn [4] nói quần áo thông minh giúp người tàn tật phục hồi chức năng, đứng lên đi được, tăng tuần hoàn máu, tức có khả năng “trợ năng”.\nChỗ trống 2: đoạn [4] nói sản phẩm nâng cao sức mạnh, người thường mang vác khoảng 20 kg nay mang được vật 50kg, nên hỗ trợ con người “cầm nắm” các vật nặng.\nKết luận: trợ năng – cầm nắm.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_07",
  "sourceQuestionIndex": 7
 },
 {
  "id": 917048,
  "type": "fill_blank",
  "content": "Câu 8. Tìm một cụm từ không quá hai tiếng trong văn bản điền vào chỗ trống.<br>Theo đoạn [5], công nghệ sợi cơ nhân tạo thông minh cho phép các bác sĩ có thể phẫu thuật từ xa dựa vào ___ do găng tay thông minh mang lại.",
  "correctAnswer": "cảm giác",
  "explanation": "Đoạn [5] nói công nghệ dùng để tạo thiết bị mô phỏng cảm giác trong môi trường ảo, bác sĩ điều khiển từ xa robot mổ mà cảm giác như chạm trực tiếp vào bệnh nhân.\nCụm từ hai tiếng là “cảm giác”.\nKết luận: cảm giác.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_07",
  "sourceQuestionIndex": 8
 },
 {
  "id": 917049,
  "type": "multiple_choice",
  "content": "Câu 9. Theo đoạn [6] và [7], điều gì sau đây đúng về sợi cơ của nhóm TS. Nhỏ trong ứng dụng y tế?",
  "options": [
   "A. Được nhiều quốc gia hỗ trợ tài chính để nghiên cứu phát triển",
   "B. Đã phát triển thành công loại vải đặc biệt hỗ trợ chữa trị bệnh tim",
   "C. Có kích thước nhỏ bằng kích thước sợi cơ trong cơ thể người",
   "D. Đặt nền móng cho việc phát triển các thiết bị y tế thông minh"
  ],
  "correctAnswer": "D",
  "explanation": "Đoạn [6] gọi sợi cơ là “một tiền đề để tạo ra những thiết bị y tế” như trái tim nhân tạo, đúng với ý đặt nền móng ở phương án D.\nPhương án A sai vì đoạn [6] chỉ nhắc tài trợ của Quỹ tim mạch quốc gia Úc.\nPhương án B sai vì thiết bị vải y tế cho người suy tim mới đang được nghiên cứu, phát triển.\nPhương án C sai vì đoạn [7] nói sợi hiện khoảng 0,5 milimet, mục tiêu giảm xuống nhỏ hơn 0,1 milimet mới tương đương sợi cơ người.\nKết luận: chọn D.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_07",
  "sourceQuestionIndex": 9
 },
 {
  "id": 917050,
  "type": "multiple_choice",
  "content": "Câu 10. Mục đích chính của bài viết này là gì?",
  "options": [
   "A. Giới thiệu ứng dụng của sợi cơ nhân tạo hiện đại trong đa ngành.",
   "B. Phân biệt tính chất và ứng dụng của sợi cơ nhân tạo truyền thống và hiện đại.",
   "C. Phân tích đặc điểm và ứng dụng của sợi cơ nhân tạo thông minh.",
   "D. Chỉ ra hướng phát triển của sợi cơ nhân tạo thông minh trong y học."
  ],
  "correctAnswer": "C",
  "explanation": "Đoạn [2] và [3] phân tích cấu trúc hai lớp, cơ chế thủy lực, kích thước, tốc độ phản ứng và khả năng lập trình lực của sợi cơ mới.\nĐoạn [4] đến [7] trình bày ứng dụng vào vải thông minh, quần áo trợ năng, găng tay mô phỏng cảm giác và thiết bị y tế.\nBài viết vì thế vừa phân tích đặc điểm vừa nêu ứng dụng, không chỉ giới thiệu ứng dụng đa ngành hay chỉ hướng phát triển trong y học.\nKết luận: chọn C.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_07",
  "sourceQuestionIndex": 10
 },
 {
  "id": 917051,
  "type": "multiple_choice",
  "content": "<div class='reading-passage'><div class='reading-intro'>Đọc văn bản sau và trả lời các câu hỏi từ 11 đến 20:</div><div class='reading-title'>NẾP NHÀ</div><p><span class='reading-para-num'>[1]</span> Mùa xuân ở Hà Nội bao giờ cũng đẹp. Với tôi đã nhiều năm không được sống ở Hà Nội vào mùa xuân lại càng thấy đẹp. Một chút lạnh trong hơi gió tạt qua mặt. Một chút mưa bụi bay lây rây như có như không. Trời hơi tối, mặt đường hơi sẫm nhưng mặt người và quần áo rét họ mặc cứ sáng bừng lên những màu sắc tươi tắn. Đã có mùi son phấn và nước hoa bất chợt thoảng qua ở một góc phố, trong một đám đông. Nói nhỏ đi, cười nhỏ hơn, ít nghe những câu chửi tục, những tiếng đệm tục. Giàu hơn trước nhiều, sang hơn trước nhiều, cứ cho là bề ngoài thì cũng vẫn rất đáng mừng. Chỉ có nhà bà cô tôi là ít thay đổi, hầu như không thay đổi. Vẫn mấy chiếc xe máy đã cũ và cũng còn nhiều xe đạp, loại xe đạp cà tàng từ những năm nào. Trời nắng các em đi xe máy, trời mưa đi xe đạp, đỡ phải rửa xe. Ăn mặc của bà cụ, của các em cũng chả có gì sang hơn, như trước đây, ngày trước với Hà Nội đã là sang, bây giờ là quá thường. Bây giờ con gái Hà Nội mặc quần chẽn đen, gót xẻ, có dải buộc dưới bàn chân, mặc măng tô lửng, hoặc đi bít tất đen dài, quần cộc, áo vét trùm qua mông. Đàn ông cũng diện lắm, áo vét tông các kiểu, thắt cà vạt đủ màu, giầy đen, cứ như họ từ các đại sảnh bước ra. Không phải đâu, chỉ là quần áo thường ngày thôi, cũng giống như trước kia họ mặc áo bông xanh, quần ka ki vàng và đi dép nhựa. Chưa bao giờ tôi thấy người Hà Nội ăn mặc sang trọng như bây giờ. Chưa bao giờ tôi thấy phố xá chói lòa những tủ kính, những bảng hiệu và ánh sáng như bây giờ. Vậy mà một nhà giàu của Hà Nội có dư điều kiện để thay đổi lại không chịu thay đổi. Một đại gia đình gồm hai con trai, hai con dâu, một gái, một rể và những đứa con của họ vẫn sống chung dưới một mái nhà, ăn chung một bếp ăn. Thiên hạ thì chia ra, bà cụ lại gom vào. Vẫn rất êm thấm mới lạ chứ! Nếp nhà đã thắng được tự do của cá nhân sao? Phải nói thêm, cái nếp nhà này cũng ít ai theo kịp. Người con dâu cả vốn là con gái Hàng Bồ, đỗ đại học, là một cô gái kiêu hãnh, tự tin, không dễ nhân nhượng. Ai cũng nghĩ hai người đàn bà, một già một trẻ, cùng sắc sảo sẽ rất khó chấp nhận nhau. Vậy mà họ ăn ở với nhau đã mười lăm năm chả có điều tiếng gì. Người chị của cô con dâu đến nói với bà cô tôi: \"Bác chịu được tính nó thì con cũng phục thật đấy\". Bà cải chính: \"Đúng là tôi có phần phải chịu nó nhưng nó cũng có phần phải chịu tôi, mỗi bên chịu một nửa\". Bà bảo, con dâu là vàng trời cho, mình không có công đẻ ra nó, cũng không nuôi nó ăn học ngày nào, bỗng dưng nó về nhận mình là mẹ, sinh con đẻ cái cho dòng họ, cáng đáng mọi việc từ trẻ đến già, không lễ sống nó thì thôi còn hoạnh họe nỗi gì.</p><p><span class='reading-para-num'>[2]</span> Bà chiều quý và tôn trọng các con dâu thật lòng nên cả hai nàng dâu đều tâm sự với mẹ chồng: \"Con ở với mẹ còn thoải mái hơn ở nhà với mẹ con\". Con rể và con gái được nhận nhà ở một khu tập thể, nhà chật, lại xa, con còn nhỏ. Nhưng anh con rể không muốn nhờ vả mẹ vợ, tự mình cũng thấy không tiện mà người ngoài nhìn vào càng không tiện. Bà biết thế nên bảo con rể: \"Trong cái nhà của tôi có một phòng dành cho vợ anh. Của vợ anh tức là của anh. Cũng như mọi thứ của anh tức là của vợ anh. Chẳng lẽ anh bảo không phải\". Năm ngoái khu phố có yêu cầu bà cụ báo cáo về nếp sống gia đình cho hàng phố học tập. Bà từ chối, khi tôi lại thăm, bà nói riêng: \"Cái chuyện ấy ai cũng biết cả, chỉ khó học thôi\". Tôi cười: \"Lại khó đến thế sao?\". Bà cụ nói: \"Trong nhà này, ba đời nay, không một ai biết tới câu mày, câu tao. Anh có học được không?\". À, thế thì khó thật. Theo bà cụ, thời bây giờ có được vài trăm cây vàng không phải là khó, cũng không phải là lâu, nhưng có được một gia đình hạnh phúc phải mất vài đời người, phải được giáo dục vài đời. Hạnh phúc không bao giờ là món quà tặng bất ngờ, không thể đi tìm, mà cũng không nên cầu xin. Nó là cách sống, một quan niệm sống, là nếp nhà, ở trong tay mình, nhưng nhận được ra nó, có ý thức vun trồng nó, lại hoàn toàn không dễ.</p><p>Chú thích: Nếp - lối, cách sống đã trở thành thói quen, khó thay đổi.</p><p>(Trích Nếp nhà, Nguyễn Khải, Hà Nội trong mắt tôi, Tập truyện ngắn, NXB Văn hóa - Thông tin, 2014, tr.7-10)</p></div>Câu 11. Văn bản đề cập đến điều gì?",
  "options": [
   "A. Cuộc sống của người Hà Nội khi mùa xuân về.",
   "B. Vẻ đẹp trong tâm hồn của nhân vật “bà cô tôi”.",
   "C. Cách sống có phần \"lạc điệu\" của một gia đình Hà Nội.",
   "D. Quan niệm về hạnh phúc của “bà cô tôi”."
  ],
  "correctAnswer": "C",
  "explanation": "Đoạn [1] đối lập Hà Nội ngày càng giàu, sang, ăn mặc và phố xá thay đổi với nhà bà cô “ít thay đổi, hầu như không thay đổi”, đại gia đình vẫn sống chung một mái nhà, ăn chung một bếp.\nĐoạn [2] tiếp tục lí giải nếp sống ấy qua quan hệ mẹ chồng - nàng dâu, con rể và quan niệm hạnh phúc.\nTrọng tâm toàn văn bản là cách sống khác nhịp chung của gia đình bà cô, các phương án B và D chỉ là một khía cạnh.\nKết luận: chọn C.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_07",
  "sourceQuestionIndex": 11
 },
 {
  "id": 917052,
  "type": "multiple_choice",
  "content": "Câu 12. Trong đoạn [1], tác giả KHÔNG nhắc đến điều gì?",
  "options": [
   "A. Thời tiết của Hà Nội khi mùa xuân về.",
   "B. Sự thay đổi trong lối sống của người Hà Nội.",
   "C. Sự “không chịu thay đổi” trong “một nhà giàu của Hà Nội”.",
   "D. Cách sinh hoạt của gia đình “bà cô tôi” khi xuân về."
  ],
  "correctAnswer": "D",
  "explanation": "Đoạn [1] nhắc thời tiết xuân Hà Nội: chút lạnh, mưa bụi, trời hơi tối.\nĐoạn [1] nhắc người Hà Nội giàu hơn, sang hơn, ăn mặc và phố xá thay đổi.\nĐoạn [1] cũng nói rõ một nhà giàu Hà Nội có dư điều kiện lại không chịu thay đổi.\nSinh hoạt gia đình bà cô được kể như nếp sống thường xuyên, không gắn riêng với khi xuân về.\nKết luận: chọn D.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_07",
  "sourceQuestionIndex": 12
 },
 {
  "id": 917053,
  "type": "true_false",
  "content": "Câu 13. Theo đoạn [2], các thông tin sau là đúng hay sai?",
  "options": [],
  "propositions": [
   "1. “Bà cô tôi” từ chối báo cáo về nếp sống gia đình cho hàng phố học tập vì bà cho rằng mọi người không hiểu và không thể học theo lối sống của gia đình bà.",
   "2. Trong gia đình “bà cô tôi”, mọi người đều xưng hô với nhau đúng chuẩn mực.",
   "3. Người kể chuyện đồng tình với quan điểm của “bà cô tôi” về việc học theo nếp sống của gia đình bà."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "true",
   "2": "true"
  },
  "explanation": "Nhận định 1 sai: đoạn [2] bà nói “Cái chuyện ấy ai cũng biết cả, chỉ khó học thôi”, tức mọi người biết nhưng khó học, không phải không hiểu.\nNhận định 2 đúng: đoạn [2] bà nói ba đời nay trong nhà không một ai biết tới câu mày, câu tao.\nNhận định 3 đúng: nghe bà hỏi “Anh có học được không?”, người kể đáp trong lòng “À, thế thì khó thật”.\nKết luận: Sai – Đúng – Đúng.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_07",
  "sourceQuestionIndex": 13
 },
 {
  "id": 917054,
  "type": "drag_drop",
  "content": "Câu 14. Từ thông tin của văn bản, hãy hoàn thành các nhận định sau bằng cách kéo thả các từ/cụm từ vào đúng vị trí:<br>- [1] của gia đình “bà cô tôi” hầu như không có sự thay đổi so với trước đây.<br>- [2] đã giải thích lí do vì sao con dâu trong gia đình đáng được chiều quý, tôn trọng.<br>- [3] không phải ai cũng hiểu được hạnh phúc là gì và có ý thức vun trồng, dựng xây nó.",
  "choices": [
   "Theo tác giả",
   "Theo bà cô",
   "Lối sống",
   "Nhân vật bà cô",
   "Kinh tế"
  ],
  "correctAnswer": [
   "Lối sống",
   "Nhân vật bà cô",
   "Theo tác giả"
  ],
  "explanation": "Chỗ trống 1: đoạn [1] nói nhà bà cô ít thay đổi, vẫn xe cũ, ăn mặc không sang hơn, đại gia đình sống chung ăn chung, nên điền “Lối sống”.\nChỗ trống 2: đoạn [1] bà cô giải thích con dâu là vàng trời cho, về nhận mình là mẹ, sinh con cho dòng họ, cáng đáng mọi việc, nên điền “Nhân vật bà cô”.\nChỗ trống 3: cuối đoạn [2] người kể khái quát hạnh phúc là nếp nhà nhưng nhận ra và có ý thức vun trồng nó không dễ, nên điền “Theo tác giả”.\nKết luận: Lối sống – Nhân vật bà cô – Theo tác giả.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_07",
  "sourceQuestionIndex": 14
 },
 {
  "id": 917055,
  "type": "true_false",
  "content": "Câu 15. Sau đây là những nhận định về nội dung văn bản. Mỗi nhận định đúng hay sai?",
  "options": [],
  "propositions": [
   "1. Gia đình “bà cô tôi” không chạy theo cách sống của người Hà Nội ở mỗi thời kì.",
   "2. “Bà cô tôi” luôn kiên định với những giá trị mà mình đã lựa chọn.",
   "3. “Bà cô tôi” luôn muốn tạo ra sự khác biệt với mọi người.",
   "4. Quan điểm của “bà cô tôi” về lối sống của gia đình mình khiến người khác khó bác bỏ được."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "true",
   "2": "false",
   "3": "true"
  },
  "explanation": "Nhận định 1 đúng: đoạn [1] Hà Nội thay đổi sang trọng hơn còn nhà bà cô hầu như không thay đổi.\nNhận định 2 đúng: bà giữ nếp nhà, gom con cháu sống chung, giữ cách xưng hô và quan niệm hạnh phúc qua nhiều đời như đoạn [1] và [2].\nNhận định 3 sai: bà giữ nếp nhà vì giá trị gia đình, văn bản không nói bà muốn tạo sự khác biệt với mọi người.\nNhận định 4 đúng: lập luận của bà về con dâu, về phòng dành cho vợ con rể và về hạnh phúc đều chặt chẽ, người kể phải thừa nhận “khó thật” ở đoạn [2].\nKết luận: Đúng – Đúng – Sai – Đúng.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_07",
  "sourceQuestionIndex": 15
 },
 {
  "id": 917056,
  "type": "multiple_choice",
  "content": "Câu 16. Từ “cải chính” trong câu Bà cải chính: \"Đúng là tôi có phần phải chịu nó nhưng nó cũng có phần phải chịu tôi, mỗi bên chịu một nửa.\" cho thấy điều gì ở “bà cô tôi” trước quan điểm của người chị của cô con dâu?",
  "options": [
   "A. Bà hoàn toàn phủ nhận quan điểm của người chị.",
   "B. Bà hoàn toàn đồng tình với quan điểm của người chị.",
   "C. Bà cho rằng quan điểm của người chị không hoàn toàn đúng.",
   "D. Bà đưa ra một quan điểm khác với quan điểm của người chị."
  ],
  "correctAnswer": "C",
  "explanation": "Người chị ở đoạn [1] cho rằng bà phải chịu tính con dâu.\nBà thừa nhận “tôi có phần phải chịu nó” nhưng bổ sung “nó cũng có phần phải chịu tôi, mỗi bên chịu một nửa”.\nBà không phủ nhận hoàn toàn cũng không đồng tình hoàn toàn, mà sửa lại cho đúng một nửa.\nKết luận: chọn C.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_07",
  "sourceQuestionIndex": 16
 },
 {
  "id": 917057,
  "type": "drag_drop",
  "content": "Câu 17. Kéo từ ngữ phù hợp thả vào chỗ trống để hoàn thành nhận định về nhân vật bà cô.<br>Nhân vật bà cô trong cảm nhận của người kể chuyện là người phụ nữ [1], không chạy theo vẻ hào nhoáng bên ngoài. Trong ứng xử gia đình, bà giữ hoà khí vì luôn [2] lẽ đời khi cân nhắc lợi – hại. Khi bàn về quan hệ mẹ chồng – nàng dâu, bà lập luận chặt chẽ nên những nhận định của bà thường rất [3].",
  "choices": [
   "thấu hiểu",
   "sâu sắc",
   "khắt khe",
   "cảm tính",
   "kiên định",
   "bao dung"
  ],
  "correctAnswer": [
   "kiên định",
   "thấu hiểu",
   "sâu sắc"
  ],
  "explanation": "Chỗ trống 1: đoạn [1] bà giữ nếp nhà, không thay đổi theo vẻ sang trọng bên ngoài của Hà Nội, nên điền “kiên định”.\nChỗ trống 2: đoạn [1] và [2] bà hiểu con dâu, con rể, cân nhắc mỗi bên chịu một nửa để giữ hòa khí, nên điền “thấu hiểu”.\nChỗ trống 3: nhận định con dâu là vàng trời cho và hạnh phúc là nếp nhà ở đoạn [1], [2] cho thấy lập luận “sâu sắc”.\nKết luận: kiên định – thấu hiểu – sâu sắc.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_07",
  "sourceQuestionIndex": 17
 },
 {
  "id": 917058,
  "type": "multiple_choice",
  "content": "Câu 18. Cụm từ nào trong câu: “Bà bảo, con dâu là vàng trời cho, mình không có công đẻ ra nó, cũng không nuôi nó ăn học ngày nào, bỗng dưng nó về nhận mình là mẹ, sinh con đẻ cái cho dòng họ, cáng đáng mọi việc từ trẻ đến già, không lễ sống nó thì thôi còn hoạnh họe nỗi gì.” biểu đạt rõ nhất kết luận mang tính bác bỏ của “bà cô tôi” với người khác về \"con dâu\"?",
  "options": [
   "A. mình không có công đẻ ra nó",
   "B. (mình) cũng không nuôi nó ăn học ngày nào",
   "C. (nó) sinh con đẻ cái cho dòng họ",
   "D. (mình) không lễ sống nó thì thôi còn hoạnh họe nỗi gì"
  ],
  "correctAnswer": "D",
  "explanation": "Các cụm ở A, B, C trong đoạn [1] là lí do bà đưa ra để quý trọng con dâu.\nCụm D là câu kết luận mang tính bác bỏ: không lễ sống con dâu thì thôi, còn hoạnh họe nỗi gì.\nKết luận: chọn D.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_07",
  "sourceQuestionIndex": 18
 },
 {
  "id": 917059,
  "type": "multiple_choice",
  "content": "Câu 19. Nhận định nào cho thấy sự hòa thuận giữa mẹ chồng - nàng dâu là do nếp nhà?",
  "options": [
   "A. Hai nàng dâu nói ở với mẹ còn thoải mái hơn ở nhà mẹ đẻ.",
   "B. Con dâu cả đỗ đại học, tính kiêu hãnh, tự tin, khó nhân nhượng.",
   "C. Bà coi con dâu là vàng, mỗi bên chủ động chịu một nửa.",
   "D. Thiên hạ thì chia ra, còn bà gom các con về một nhà."
  ],
  "correctAnswer": "C",
  "explanation": "Đoạn [1] bà nói mỗi bên chịu một nửa và coi con dâu là vàng trời cho, phải lễ sống con dâu.\nĐó là cách ứng xử thành nếp khiến hai người đàn bà sắc sảo ăn ở mười lăm năm không điều tiếng.\nPhương án A là kết quả của hòa thuận, B là tính cách con dâu, D nói việc sống chung nói chung.\nKết luận: chọn C.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_07",
  "sourceQuestionIndex": 19
 },
 {
  "id": 917060,
  "type": "multiple_choice",
  "content": "Câu 20. Qua văn bản, tác giả chủ yếu thể hiện thái độ gì?",
  "options": [
   "A. Ca ngợi lối sống ngày càng văn minh của người Hà Nội.",
   "B. Ngưỡng mộ lối sống của mọi người trong nhà \"bà cô tôi\".",
   "C. Ca ngợi trí tuệ và bản lĩnh của nhân vật “bà cô tôi”.",
   "D. Tâm đắc với những câu nói và việc làm của \"bà cô tôi\"."
  ],
  "correctAnswer": "D",
  "explanation": "Người kể liên tục ghi lại lời bà cô ở đoạn [1] và [2]: mỗi bên chịu một nửa, con dâu là vàng trời cho, phòng của vợ anh tức là của anh, ba đời không ai biết câu mày câu tao.\nTrước lời bà, người kể cười hỏi rồi thừa nhận “À, thế thì khó thật”, cho thấy sự tâm đắc với câu nói và việc làm của bà.\nVăn bản không chủ yếu ca ngợi lối sống văn minh của Hà Nội nói chung.\nKết luận: chọn D.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_07",
  "sourceQuestionIndex": 20
 },
 {
  "id": 917061,
  "type": "fill_blank",
  "content": "<div class='p-4 mb-5 bg-slate-50 border-l-4 border-purple-500 rounded-r-xl text-sm text-gray-700 leading-relaxed'><b>Đọc văn bản sau và trả lời các câu hỏi từ 1 đến 5:</b><br>Trong bắp cải tím có chứa chất malvidin. Trong phân tử malvidin có nhiều nhóm OH liên kết trực tiếp với vòng benzene (được gọi là OH phenol). Những nhóm OH này có tính chất đặc trưng như: dễ dàng tạo liên kết hydrogen với nước nên tan tốt trong nước, có khả năng nhường $H^+$, có thể kết hợp với gốc tự do để chống lại quá trình oxi hoá trong cơ thể. Khả năng chống oxi hoá của malvidin có thể được đánh giá thông qua khả năng malvidin phản ứng với gốc tự do như 2,2-diphenyl-1-picrylhydrazyl (DPPH). Phần trăm DPPH phản ứng với malvidin sẽ được gọi là khả năng chống oxi hoá của malvidin (khả năng bắt gốc tự do).<br>Trong môi trường có nồng độ $H^+$ khác nhau, màu sắc của malvidin cũng thay đổi. Cấu trúc malvidin và sự biến đổi màu sắc trong các môi trường khác nhau được mô tả trên Hình 1.<img src='file/vlcma-kh07-cau01.png' class='mt-3 mb-3 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><i>Hình 1. Cấu trúc và sự đổi màu của malvidin trong các môi trường</i></div>Điền số tự nhiên thích hợp vào ô trống:<br>Số nguyên tử C trong malvidin là ___.",
  "options": [],
  "correctAnswer": "17",
  "explanation": "Đếm carbon trong khung malvidin ở Hình 1.\nHai vòng benzene và vòng chứa O ở giữa tạo khung 15 nguyên tử C.\nNgoài ra còn 2 nhóm $-OCH_3$, đóng góp thêm 2 nguyên tử C.\nTổng số nguyên tử C là $15+2=17$.\nKết luận: Điền 17.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_07",
  "sourceQuestionIndex": 1
 },
 {
  "id": 917062,
  "type": "multiple_choice",
  "content": "Cho malvidin vào một dung dịch muối không màu, thấy dung dịch chuyển sang màu đỏ. Đặt hai cực của nguồn điện một chiều ngập trong dung dịch trên. Hiện tượng quan sát được là",
  "options": [
   "A. màu đỏ di chuyển về điện cực âm rồi dừng lại.",
   "B. màu đỏ di chuyển về cực dương rồi dừng lại.",
   "C. màu đỏ di chuyển về điện cực âm rồi chuyển về cực dương.",
   "D. màu đỏ di chuyển về điện cực dương rồi chuyển về cực âm."
  ],
  "correctAnswer": "C",
  "explanation": "Dung dịch màu đỏ ứng với dạng A trong môi trường acid.\nỞ dạng A, nguyên tử O trong vòng mang điện tích dương, nên ion malvidin màu đỏ là cation.\nCation di chuyển về điện cực âm.\nTại điện cực âm, môi trường trở nên giàu $OH^-$ do điện phân nước, malvidin mất $H^+$ chuyển sang dạng trung tính/base mang điện tích âm, nên phần màu tiếp tục di chuyển về cực dương.\nKết luận: Chọn C.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_07",
  "sourceQuestionIndex": 2
 },
 {
  "id": 917063,
  "type": "true_false",
  "content": "Xét tính đúng sai cho các phát biểu sau:",
  "options": [],
  "propositions": [
   "1) Malvidin tan tốt trong nước ở cả trung tính, acid hoặc base.",
   "2) Ở dạng B, malvidin có thể phản ứng được với cả NaOH và HCl.",
   "3) Ở các môi trường có nồng độ $H^+$ khác nhau, màu sắc của malvidin khác nhau nhưng công thức phân tử không thay đổi.",
   "4) Malvidin có thể được dùng làm chất chỉ thị trong chuẩn độ acid – base."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "true",
   "2": "false",
   "3": "true"
  },
  "explanation": "1) Đúng: các nhóm OH phenol tạo liên kết hydrogen với nước; ở dạng base còn có $O^-$ nên malvidin tan tốt trong nước ở các môi trường.\n2) Đúng: dạng B còn nhóm OH phenol nên phản ứng được với NaOH, đồng thời $O^-$ nhận $H^+$ nên phản ứng được với HCl.\n3) Sai: khi chuyển giữa các dạng A, T, B, phân tử nhận hoặc nhường $H^+$ nên công thức phân tử thay đổi.\n4) Đúng: màu sắc thay đổi rõ theo nồng độ $H^+$ (đỏ, tím, xanh) nên có thể dùng làm chất chỉ thị acid – base.\nKết luận: 1) Đúng; 2) Đúng; 3) Sai; 4) Đúng.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_07",
  "sourceQuestionIndex": 3
 },
 {
  "id": 917064,
  "type": "multiple_choice",
  "content": "Khi ở dạng T, 1 mol malvidin có thể phản ứng với dung dịch chứa tối đa bao nhiêu mol NaOH?",
  "options": [
   "A. 1.",
   "B. 2.",
   "C. 4.",
   "D. 3."
  ],
  "correctAnswer": "D",
  "explanation": "Quan sát cấu trúc dạng T ở Hình 1.\nDạng T còn 3 nhóm OH phenol có khả năng nhường $H^+$ cho NaOH.\nMỗi nhóm OH phản ứng với 1 phân tử NaOH.\nVậy 1 mol malvidin dạng T phản ứng tối đa với 3 mol NaOH.\nKết luận: Chọn D.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_07",
  "sourceQuestionIndex": 4
 },
 {
  "id": 917065,
  "type": "multiple_choice",
  "content": "Trong một thí nghiệm, thêm 1 mL dung dịch malvidin có nồng độ 0,25 mg/mL vào 20 mL dung dịch DPPH có nồng độ 0,1 mM và ủ 30 phút để phản ứng xảy ra hoàn toàn. Đo lại nồng độ DPPH thấy còn 0,03 mM (coi thể tích dung dịch malvidin thêm vào rất nhỏ so với thể tích dung dịch DPPH). Khả năng bắt gốc tự do của malvidin là",
  "options": [
   "A. 70%.",
   "B. 30%.",
   "C. 17,5%.",
   "D. 7,5%."
  ],
  "correctAnswer": "A",
  "explanation": "Nồng độ DPPH ban đầu là 0,1 mM.\nNồng độ DPPH còn lại sau phản ứng là 0,03 mM.\nPhần DPPH đã phản ứng là $0{,}1-0{,}03=0{,}07$ mM.\nKhả năng bắt gốc tự do bằng $\\dfrac{0{,}07}{0{,}1}\\times 100\\%=70\\%$.\nKết luận: Chọn A.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_07",
  "sourceQuestionIndex": 5
 },
 {
  "id": 917066,
  "type": "multiple_choice",
  "content": "<div class='p-4 mb-5 bg-slate-50 border-l-4 border-purple-500 rounded-r-xl text-sm text-gray-700 leading-relaxed'><b>Đọc văn bản sau và trả lời các câu hỏi từ 6 đến 10:</b><br>Cây cỏ muối (Spartina patens) là loài thực vật ưu thế trong các vùng đầm lầy nước mặn, trong khi cây cỏ nến (Typha angustifolia) là loài ưu thế trong các vùng đầm lầy nước ngọt (Hình 1).<img src='file/vlcma-kh07-cau06-hinh1.png' class='mt-3 mb-3 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><i>Hình 1. Cây cỏ muối (Spartina patens, bên trái) và cây cỏ nến (Typha angustifolia, bên phải)</i><br>Nhằm xác định ảnh hưởng của yếu tố phi sinh vật (độ mặn) và yếu tố sinh vật (cạnh tranh) đến sự phân bố của hai loài thực vật này, các nhà nghiên cứu đã tiến hành trồng hai loài Spartina patens và Typha angustifolia trong các vùng đầm lầy nước mặn và nước ngọt ở hai điều kiện khác nhau là trồng riêng từng loài (không có loài lân cận) và trồng chung (có các loài lân cận khác). Sau hai mùa sinh trưởng (1,5 năm), họ đo lượng sinh khối của mỗi loài trong từng điều kiện. Số liệu từ thí nghiệm thực địa (trung bình của 16 mẫu lặp lại) được đề cập tại Bảng 1.<br><b>Sinh khối trung bình (g/100 cm³)</b><table class='w-full border-collapse my-3 text-center'><thead><tr><th class='border border-gray-300 px-2 py-1 bg-slate-100'>Loài thực vật</th><th class='border border-gray-300 px-2 py-1 bg-slate-100'>Spartina patens – Đầm lầy nước mặn</th><th class='border border-gray-300 px-2 py-1 bg-slate-100'>Spartina patens – Đầm lầy nước ngọt</th><th class='border border-gray-300 px-2 py-1 bg-slate-100'>Typha angustifolia – Đầm lầy nước mặn</th><th class='border border-gray-300 px-2 py-1 bg-slate-100'>Typha angustifolia – Đầm lầy nước ngọt</th></tr></thead><tbody><tr><td class='border border-gray-300 px-2 py-1'>Trồng chung với cây khác</td><td class='border border-gray-300 px-2 py-1'>8</td><td class='border border-gray-300 px-2 py-1'>3</td><td class='border border-gray-300 px-2 py-1'>0</td><td class='border border-gray-300 px-2 py-1'>18</td></tr><tr><td class='border border-gray-300 px-2 py-1'>Trồng riêng</td><td class='border border-gray-300 px-2 py-1'>10</td><td class='border border-gray-300 px-2 py-1'>20</td><td class='border border-gray-300 px-2 py-1'>0</td><td class='border border-gray-300 px-2 py-1'>33</td></tr></tbody></table><i>Bảng 1. Sinh khối trung bình (g/100 cm³) của loài Spartina patens và Typha angustifolia khi trồng riêng và trồng chung với các cây khác trong các vùng đầm lầy nước mặn và nước ngọt</i><br>Bên cạnh đó, các nhà nghiên cứu cũng trồng cả hai loài trong nhà kính ở các độ mặn khác nhau và tính toán lượng sinh khối sau 8 tuần thì thu được số liệu như Bảng 2.<table class='w-full border-collapse my-3 text-center'><thead><tr><th class='border border-gray-300 px-2 py-1 bg-slate-100'>Độ mặn (‰)</th><th class='border border-gray-300 px-2 py-1 bg-slate-100'>0</th><th class='border border-gray-300 px-2 py-1 bg-slate-100'>20</th><th class='border border-gray-300 px-2 py-1 bg-slate-100'>40</th><th class='border border-gray-300 px-2 py-1 bg-slate-100'>60</th><th class='border border-gray-300 px-2 py-1 bg-slate-100'>80</th><th class='border border-gray-300 px-2 py-1 bg-slate-100'>100</th></tr></thead><tbody><tr><td class='border border-gray-300 px-2 py-1'>% sinh khối tối đa (Spartina patens)</td><td class='border border-gray-300 px-2 py-1'>77</td><td class='border border-gray-300 px-2 py-1'>40</td><td class='border border-gray-300 px-2 py-1'>29</td><td class='border border-gray-300 px-2 py-1'>17</td><td class='border border-gray-300 px-2 py-1'>9</td><td class='border border-gray-300 px-2 py-1'>0</td></tr><tr><td class='border border-gray-300 px-2 py-1'>% sinh khối tối đa (Typha angustifolia)</td><td class='border border-gray-300 px-2 py-1'>80</td><td class='border border-gray-300 px-2 py-1'>20</td><td class='border border-gray-300 px-2 py-1'>10</td><td class='border border-gray-300 px-2 py-1'>0</td><td class='border border-gray-300 px-2 py-1'>0</td><td class='border border-gray-300 px-2 py-1'>0</td></tr></tbody></table><i>Bảng 2. Phần trăm sinh khối tối đa của loài Spartina patens và Typha angustifolia khi trồng ở các độ mặn khác nhau trong điều kiện nhà kính</i><br><i>(Nguồn: L.A Urry, M.L Cain, S.A Wasseman, P.V Minorsky, R.B Orr (2021), Biology 12th, NXB Pearson Benjamin Cummings, p.1186).</i></div>Dưới đây là biểu đồ thể hiện sinh khối của loài Typha angustifolia (cỏ nến) khi trồng trong điều kiện thực địa.<img src='file/vlcma-kh07-cau06.png' class='mt-3 mb-3 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'>Quan sát biểu đồ và số liệu Bảng 1, hãy cho biết nhận định nào sau đây là đúng nhất.",
  "options": [
   "A. Cỏ nến có thể sinh trưởng tốt ở cả đầm lầy nước ngọt và nước mặn, nhưng bị cạnh tranh khi trồng chung.",
   "B. Sinh khối của cỏ nến giảm mạnh trong môi trường nước mặn và giảm nhẹ khi có cạnh tranh ở vùng nước ngọt.",
   "C. Cỏ nến chỉ bị ảnh hưởng bởi yếu tố cạnh tranh sinh học, không phụ thuộc vào độ mặn của môi trường.",
   "D. Ở đầm lầy nước ngọt, sinh khối cỏ nến không thay đổi khi trồng riêng hay trồng chung."
  ],
  "correctAnswer": "B",
  "explanation": "Ở đầm lầy nước mặn, sinh khối cỏ nến bằng 0 cả khi trồng riêng và trồng chung.\nỞ đầm lầy nước ngọt, sinh khối giảm từ 33 khi trồng riêng xuống 18 khi trồng chung do cạnh tranh.\nNhư vậy độ mặn làm sinh khối giảm mạnh nhất, cạnh tranh ở nước ngọt cũng làm giảm sinh khối.\nKết luận: Chọn B.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_07",
  "sourceQuestionIndex": 6
 },
 {
  "id": 917067,
  "type": "drag_drop",
  "content": "Kéo ô thích hợp thả vào vị trí tương ứng để hoàn thành nhận định sau.<br>Theo Bảng 2, độ mặn tỉ lệ [1] với sinh khối. Cây Spartina patens chịu mặn [2] cây Typha angustifolia.",
  "choices": [
   "tốt hơn",
   "nghịch",
   "kém hơn",
   "thuận"
  ],
  "correctAnswer": [
   "nghịch",
   "tốt hơn"
  ],
  "explanation": "Trong Bảng 2, độ mặn tăng từ 0‰ đến 100‰ thì % sinh khối tối đa của cả hai loài đều giảm.\nVậy độ mặn tỉ lệ nghịch với sinh khối.\nỞ cùng độ mặn, Spartina patens luôn giữ % sinh khối cao hơn Typha angustifolia, ví dụ ở 40‰ là 29% so với 10%.\nVậy Spartina patens chịu mặn tốt hơn Typha angustifolia.\nKết luận: Điền nghịch; tốt hơn.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_07",
  "sourceQuestionIndex": 7
 },
 {
  "id": 917068,
  "type": "true_false",
  "content": "Khi nói về sự sinh trưởng của Spartina patens và Typha angustifolia trong thí nghiệm, xét tính đúng sai cho các khẳng định sau.",
  "options": [],
  "propositions": [
   "1) Typha angustifolia sinh trưởng tốt hơn trong môi trường nước ngọt so với nước mặn.",
   "2) Spartina patens sinh trưởng tốt hơn trong môi trường nước mặn, cả khi trồng chung và trồng riêng.",
   "3) Trong đầm lầy nước mặn, Typha angustifolia không sống được dù trồng riêng hay trồng chung.",
   "4) Spartina patens không phát triển tốt ở môi trường nước ngọt là do bị cạnh tranh từ loài khác."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false",
   "2": "true",
   "3": "true"
  },
  "explanation": "1) Đúng: Typha angustifolia có sinh khối 0 ở nước mặn nhưng đạt 18–33 ở nước ngọt.\n2) Sai: khi trồng riêng, Spartina patens ở nước ngọt đạt 20, cao hơn ở nước mặn là 10.\n3) Đúng: sinh khối Typha angustifolia ở đầm lầy nước mặn bằng 0 ở cả hai điều kiện trồng.\n4) Đúng: trồng riêng ở nước ngọt Spartina patens đạt 20, nhưng trồng chung chỉ còn 3 do bị cạnh tranh.\nKết luận: 1) Đúng; 2) Sai; 3) Đúng; 4) Đúng.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_07",
  "sourceQuestionIndex": 8
 },
 {
  "id": 917069,
  "type": "multiple_choice",
  "content": "Dựa trên dữ liệu từ cả thí nghiệm ngoài thực địa và trong nhà kính, hãy xác định tại sao cỏ muối Spartina patens có thể chiếm ưu thế trong các vùng nước mặn so với cỏ nến Typha angustifolia. Điều nào sau đây giải thích đúng nhất?",
  "options": [
   "A. Spartina patens có khả năng chịu mặn tốt hơn so với Typha angustifolia.",
   "B. Typha angustifolia hoàn toàn không thể phát triển trong nước mặn.",
   "C. Spartina patens chiếm ưu thế do sự cạnh tranh loại trừ Typha angustifolia trong môi trường nước mặn.",
   "D. Spartina patens có thể sinh trưởng tốt ở mọi độ mặn, do đó có khả năng thích nghi cao trong vùng đầm lầy nước mặn."
  ],
  "correctAnswer": "A",
  "explanation": "Ngoài thực địa, ở nước mặn Spartina patens vẫn có sinh khối 8–10 trong khi Typha angustifolia bằng 0.\nTrong nhà kính, ở mọi độ mặn dương Spartina patens giữ % sinh khối tối đa cao hơn Typha angustifolia.\nĐiều này cho thấy Spartina patens chịu mặn tốt hơn.\nKết luận: Chọn A.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_07",
  "sourceQuestionIndex": 9
 },
 {
  "id": 917070,
  "type": "multiple_choice",
  "content": "Các nhà sinh thái học muốn áp dụng kết quả thí nghiệm trên để cải thiện việc trồng cây trong vùng đất ngập mặn. Nếu họ muốn tăng cường khả năng phục hồi của hệ sinh thái thì phương án nào sau đây là lựa chọn phù hợp nhất?",
  "options": [
   "A. Trồng chung Spartina patens và Typha angustifolia trong vùng nước ngọt giai đoạn cây non, sau đó chuyển Spartina patens sang vùng nước mặn để tăng sinh khối nhanh chóng.",
   "B. Trồng Typha angustifolia trong vùng nước mặn để hạn chế sự xâm nhập mặn từ nước biển.",
   "C. Trồng Spartina patens trong vùng nước mặn để cải thiện hệ thực vật đặc hữu và ngăn xói mòn đất.",
   "D. Trồng cả Spartina patens và Typha angustifolia trong cùng khu vực để tận dụng sự đa dạng sinh thái."
  ],
  "correctAnswer": "C",
  "explanation": "Spartina patens là loài ưu thế và chịu mặn tốt ở đầm lầy nước mặn.\nTrồng loài này trong vùng nước mặn phù hợp với điều kiện sinh thái của nó, giúp phục hồi hệ thực vật đặc hữu và giữ đất, ngăn xói mòn.\nTypha angustifolia không sống được ở nước mặn ngoài thực địa nên không phù hợp để trồng ở đó.\nKết luận: Chọn C.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_07",
  "sourceQuestionIndex": 10
 },
 {
  "id": 917071,
  "type": "drag_drop",
  "content": "<div class='p-4 mb-5 bg-slate-50 border-l-4 border-purple-500 rounded-r-xl text-sm text-gray-700 leading-relaxed'><b>Đọc văn bản sau và trả lời các câu hỏi từ 11 đến 15:</b><br>Vào năm 1979, nhóm nghiên cứu của N. Wertheimer và E.D. Leeper đã công bố một báo cáo về mối liên hệ giữa cấu hình đường dây điện cao áp và tần suất ung thư của trẻ em ở bang Colorado (Mỹ) trên tạp chí dịch tễ học. Kết quả nghiên cứu của nhóm N. Wertheimer và E.D. Leeper vẫn còn gây tranh cãi trong cộng đồng khoa học do các thí nghiệm không được thực hiện trong các điều kiện nhất định và còn quá nhiều các yếu tố ảnh hưởng tới kết quả nghiên cứu chưa được loại bỏ.<br>Theo đề xuất của M. Markov và cộng sự, điều quan trọng khi nghiên cứu ảnh hưởng của điều kiện phơi nhiễm sóng điện từ với các sinh vật tiếp xúc không chỉ ở cấp độ tế bào hoặc mô mà phải phức hợp tác động lên toàn bộ cơ thể sinh vật. Chính vì vậy, các đối tượng sinh học là vi khuẩn, nấm men hay sinh vật đơn bào có thể phù hợp cho việc nghiên cứu các ảnh hưởng của điều kiện phơi nhiễm sóng điện từ.<br>Nguồn sóng điện từ được bức xạ chủ yếu từ các thiết bị điện dân dụng sử dụng mạng điện lưới tần số 50 Hz. Do đó, việc nghiên cứu ảnh hưởng của thời gian phơi nhiễm sóng điện từ tần số thấp đến đối tượng sinh học là điều hết sức cần thiết.<br>Thí nghiệm sau đây được thiết kế để khảo sát ảnh hưởng của thời gian phơi nhiễm sóng điện từ tần số 50 Hz lên một số đối tượng sinh học có hình thái học khác nhau.<br>Nguồn tạo từ trường (Hình 1): Ống dây có đường kính ngoài $2R_1 = 235$ mm, đường kính trong $2R_2 = 205$ mm, chiều dài L, được quấn xung quanh bởi các dây dẫn (L có giá trị lớn hơn rất nhiều đường kính ống dây). Các vòng dây được quấn sít nhau. Nguồn điện xoay chiều tần số $f = 50$ Hz, có cường độ có thể điều chỉnh được. Dòng điện cực đại $I_0$ có giá trị gấp $\\sqrt{2}$ lần giá trị cường độ dòng điện hiệu dụng.<br>Điện từ trường biến thiên trong không gian được tạo ra ở xung quanh các nguồn dòng điện biến thiên theo thời gian và lan truyền trong không gian. Tần số sóng điện từ bằng tần số của dòng điện chạy trong dây dẫn. Trong không khí, sóng điện từ lan truyền với bước sóng $\\lambda = \\dfrac{c}{f}$, trong đó:<br>$c \\approx 3\\cdot10^8$ m/s là tốc độ ánh sáng trong chân không;<br>f là tần số sóng điện từ.<br>Độ lớn cảm ứng từ B tại trục của ống dây điện hình trụ, ống dây đủ dài (chiều dài rất lớn so với đường kính của ống dây và cách ống), quấn một lớp dây mang cường độ I được xác định bởi công thức $B = \\mu_0 nI$, trong đó:<br>$\\mu_0 = 4\\pi.10^{-7}$ H/m gọi là hằng số từ;<br>n là số vòng dây quấn trên một đơn vị chiều dài. Khi các dây dẫn được quấn sít nhau thì số vòng dây quấn trên một đơn vị chiều dài n = tổng số vòng dây : độ dài hình trụ<img src='file/vlcma-kh07-cau11-hinh1.png' class='mt-3 mb-3 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><i>Hình 1. Sơ đồ hệ tạo từ trường tần số thấp</i><br>Đối tượng sinh học thử nghiệm (Hình 2): Vi khuẩn Escherichia coli (E. coli), Leclercia adecarboxylata (L. adecarboxylata), Staphylococcus aureus (S. aureus), Paracoccus denitrificans (P. denitrificans), Sphingomonas paucimobilis (S. paucimobilis), Rhodococcus erythropolis (R. erythropolis). Hình thái học của vi khuẩn được xác định thông qua các thanh thước chuẩn gán trên các hình tương ứng.<img src='file/vlcma-kh07-cau11.png' class='mt-3 mb-3 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><i>Hình 2. Ảnh hình thái học của một số chủng vi khuẩn được sử dụng trong thí nghiệm: (a) E. coli, (b) L. adecarboxylata, (c) S. aureus, (d) P. denitrificans, (e) S. paucimobilis, và (f) R. erythropolis</i></div>Kéo ô thích hợp thả vào vị trí tương ứng để hoàn thành các câu sau.<br>Hình 2 là ảnh chụp của hình thái học của một số chủng vi khuẩn được khảo sát ở các độ phân giải kích thước khác nhau. Chỉ có vi khuẩn [1] có dạng [2] tụ thành chùm đặc trưng, và các vi khuẩn còn lại dạng [3].",
  "choices": [
   "L. adecarboxylata",
   "hình que",
   "S. aureus",
   "hình cầu"
  ],
  "correctAnswer": [
   "S. aureus",
   "hình cầu",
   "hình que"
  ],
  "explanation": "Quan sát Hình 2, ảnh (c) S. aureus gồm các tế bào tròn tụ thành chùm.\nCác ảnh còn lại đều cho thấy tế bào dài dạng que.\nVậy vi khuẩn hình cầu tụ chùm là S. aureus, các vi khuẩn còn lại dạng hình que.\nKết luận: Điền S. aureus; hình cầu; hình que.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_07",
  "sourceQuestionIndex": 11
 },
 {
  "id": 917072,
  "type": "multiple_choice",
  "content": "Bước sóng điện từ $\\lambda$ lan truyền trong không khí khi ống dây có dòng điện tần số $f = 50$ Hz chạy qua bằng bao nhiêu?",
  "options": [
   "A. $6\\cdot10^{-6}$ m.",
   "B. $15\\cdot10^9$ m.",
   "C. $6\\cdot10^6$ m.",
   "D. $1{,}7\\cdot10^{-8}$ m."
  ],
  "correctAnswer": "C",
  "explanation": "Áp dụng công thức $\\lambda = \\dfrac{c}{f}$.\nThay $c \\approx 3\\cdot10^8$ m/s và $f = 50$ Hz.\n$\\lambda = \\dfrac{3\\cdot10^8}{50} = 6\\cdot10^6$ m.\nKết luận: Chọn C.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_07",
  "sourceQuestionIndex": 12
 },
 {
  "id": 917073,
  "type": "true_false",
  "content": "Xét tính đúng sai của các khẳng định sau.",
  "options": [],
  "propositions": [
   "1) Báo cáo của nhóm nghiên cứu N. Wertheimer và E.D. Leeper về mối liên hệ giữa số lượng trẻ bị ung thư ở khu vực có nhiều đường dây cao áp chạy qua đã đủ để kết luận về mối liên hệ giữa sự phơi nhiễm sóng điện từ và tỉ lệ ung thư ở trẻ em.",
   "2) Một học sinh tính toán bước sóng $\\lambda$ của trường điện từ phát ra từ nguồn điện dân dụng tần số $f = 50$ Hz và so sánh với cỡ kích thước của vi khuẩn nằm khoảng 0,5 – 30 µm sau đó dựa trên đề xuất nghiên cứu của M. Markov và cộng sự để kết luận rằng: “Trường điện từ gây ra bởi tần số này không ảnh hưởng tới tác nhân sinh học do bước sóng trường điện từ khác biệt hơn rất nhiều kích thước của tác nhân sinh học.”"
  ],
  "correctAnswer": {
   "0": "false",
   "1": "false"
  },
  "explanation": "1) Sai: bài đọc nêu kết quả của Wertheimer và Leeper còn gây tranh cãi vì còn nhiều yếu tố ảnh hưởng chưa được loại bỏ, chưa đủ để kết luận.\n2) Sai: theo đề xuất của Markov, tác động phải xét phức hợp lên toàn bộ cơ thể sinh vật; chỉ so sánh bước sóng với kích thước vi khuẩn thì chưa đủ để kết luận trường điện từ không ảnh hưởng.\nKết luận: 1) Sai; 2) Sai.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_07",
  "sourceQuestionIndex": 13
 },
 {
  "id": 917074,
  "type": "multiple_choice",
  "content": "Dựa trên sơ đồ hệ ống dây tạo từ trường trên Hình 1. Ống dây được quấn 2 lớp. Các dây dẫn được quấn sít nhau và có đường kính d = 2 mm, kích thước nhỏ không đáng kể so với đường kính của ống dây. Hỏi giá trị hiệu dụng của dòng điện xoay chiều trong mạch dự kiến điều chỉnh bằng bao nhiêu để độ lớn cảm ứng từ cực đại tại tâm của ống dây bằng 5 mT?",
  "options": [
   "A. 2,81 A.",
   "B. 3,98 A.",
   "C. 5,62 A.",
   "D. 7,96 A."
  ],
  "correctAnswer": "A",
  "explanation": "Mỗi lớp dây quấn sít nhau có số vòng trên một mét là $n_1 = \\dfrac{1}{d} = \\dfrac{1}{0{,}002} = 500$ vòng/m.\nQuấn 2 lớp nên $n = 2 \\times 500 = 1000$ vòng/m.\nTừ $B_{\\text{max}} = \\mu_0 n I_0$ suy ra $I_0 = \\dfrac{5\\cdot10^{-3}}{4\\pi.10^{-7} \\times 1000} \\approx 3{,}98$ A.\nGiá trị hiệu dụng $I = \\dfrac{I_0}{\\sqrt{2}} \\approx \\dfrac{3{,}98}{1{,}414} \\approx 2{,}81$ A.\nKết luận: Chọn A.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_07",
  "sourceQuestionIndex": 14
 },
 {
  "id": 917075,
  "type": "fill_blank",
  "content": "Điền số tự nhiên thích hợp vào chỗ trống.<br>Ống dây tạo từ trường được quấn bởi dây dẫn có đường kính d = 2 mm và quấn sít nhau. Dòng chịu tải hiệu dụng tối đa của dây dẫn bằng 5 A. Khi độ lớn cảm ứng từ cực đại tại trục ống dây bằng 20 mT thì số lớp dây dẫn tối thiểu phải quấn là ___ (lớp) để dây dẫn không quá tải dòng.",
  "options": [],
  "correctAnswer": "5",
  "explanation": "Dòng hiệu dụng tối đa 5 A nên dòng cực đại tối đa là $I_0 = 5\\sqrt{2} \\approx 7{,}07$ A.\nTừ $B_{\\text{max}} = \\mu_0 n I_0$ suy ra số vòng trên một mét cần thiết tối thiểu là $n = \\dfrac{20\\cdot10^{-3}}{4\\pi.10^{-7} \\times 7{,}07} \\approx 2251$ vòng/m.\nMỗi lớp có $\\dfrac{1}{0{,}002} = 500$ vòng/m.\nSố lớp cần thiết là $\\dfrac{2251}{500} \\approx 4{,}5$, làm tròn lên thành 5 lớp.\nKết luận: Điền 5.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_07",
  "sourceQuestionIndex": 15
 },
 {
  "id": 917076,
  "type": "multiple_choice",
  "content": "<div class='p-4 mb-5 bg-slate-50 border-l-4 border-purple-500 rounded-r-xl text-sm text-gray-700 leading-relaxed'><b>Đọc văn bản sau và trả lời các câu hỏi từ 16 đến 20:</b><br>Quy trình điều chế ethanol ($C_2H_5OH$) từ mía được tóm tắt qua các giai đoạn sau:<br>Chuẩn bị nguyên liệu: Mía sau khi thu hoạch được rửa sạch, cạo vỏ, ép để lấy nước. Nước mía được lọc để loại bỏ tạp chất.<br>Lên men: Nước mía được đưa vào bể lên men, nơi nấm men sẽ biến đổi đường thành ethanol và carbon dioxide.<br>$C_{12}H_{22}O_{11} + H_2O \\to 2C_6H_{12}O_6$<br>$C_6H_{12}O_6 \\xrightarrow{men,\\ t^\\circ} 2C_2H_5OH + 2CO_2$<br>Chưng cất: Sau quá trình lên men, hỗn hợp chứa ethanol được chưng cất để tách ethanol khỏi nước và các tạp chất để thu được ethanol có nồng độ cao hơn.<br>Trong số 3 giai đoạn kể trên thì giai đoạn lên men là giai đoạn quyết định đến hiệu suất của quá trình điều chế ethanol. Các nghiên cứu đã chỉ ra rằng: loại men, nhiệt độ ủ men, pH của dung dịch lên men có ảnh hưởng lớn đến nồng độ của ethanol được tổng hợp. Các thí nghiệm như sau:<br><b>Thí nghiệm 1:</b> Nghiên cứu khả năng lên men của một số loại nấm men<br>Tiến hành nuôi cấy 4 dòng nấm men với mật độ là $10^8$ tế bào/mL trong 4 đĩa petri chứa các dung dịch ethanol có nồng độ từ 3 – 9 %. Ủ 3 ngày trong điều kiện kị khí, sau đó đếm mật độ men còn lại trong các dung dịch thu được kết quả như Bảng 1.<table class='w-full border-collapse my-3 text-center'><thead><tr><th class='border border-gray-300 px-2 py-1 bg-slate-100'>Dòng nấm men (kí hiệu)</th><th class='border border-gray-300 px-2 py-1 bg-slate-100'>Logarit (lg) mật độ nấm men trong dung dịch ethanol 0%</th><th class='border border-gray-300 px-2 py-1 bg-slate-100'>3%</th><th class='border border-gray-300 px-2 py-1 bg-slate-100'>6%</th><th class='border border-gray-300 px-2 py-1 bg-slate-100'>9%</th></tr></thead><tbody><tr><td class='border border-gray-300 px-2 py-1'>HX1</td><td class='border border-gray-300 px-2 py-1'>7,09</td><td class='border border-gray-300 px-2 py-1'>6,97</td><td class='border border-gray-300 px-2 py-1'>6,07</td><td class='border border-gray-300 px-2 py-1'>5,66</td></tr><tr><td class='border border-gray-300 px-2 py-1'>T</td><td class='border border-gray-300 px-2 py-1'>7,21</td><td class='border border-gray-300 px-2 py-1'>6,98</td><td class='border border-gray-300 px-2 py-1'>6,49</td><td class='border border-gray-300 px-2 py-1'>4,41</td></tr><tr><td class='border border-gray-300 px-2 py-1'>MO</td><td class='border border-gray-300 px-2 py-1'>6,87</td><td class='border border-gray-300 px-2 py-1'>6,56</td><td class='border border-gray-300 px-2 py-1'>5,68</td><td class='border border-gray-300 px-2 py-1'>3,99</td></tr><tr><td class='border border-gray-300 px-2 py-1'>N1</td><td class='border border-gray-300 px-2 py-1'>7,03</td><td class='border border-gray-300 px-2 py-1'>6,63</td><td class='border border-gray-300 px-2 py-1'>5,78</td><td class='border border-gray-300 px-2 py-1'>4,48</td></tr></tbody></table><i>Bảng 1. Khả năng chịu ethanol của các loại nấm men</i><br><b>Thí nghiệm 2:</b> Nghiên cứu ảnh hưởng của nhiệt độ đến quá trình lên men<br>Chuẩn bị 4 bình tam giác, mỗi bình chứa 99 mL nước mía. Thêm vào mỗi bình 1 mL nấm men A (loại nấm men có khả năng chịu ethanol tốt nhất ở thí nghiệm 1). Ủ 5 ngày trong điều kiện kị khí ở các nhiệt độ 30 °C, 35 °C, 40 °C, 45 °C. Chưng cất và đo nồng độ ethanol thu được kết quả như Hình 1.<br><i>Hình 1. Ảnh hưởng của nhiệt độ ủ đến nồng độ ethanol được tổng hợp</i><br><b>Thí nghiệm 3:</b> Nghiên cứu ảnh hưởng của pH đến quá trình lên men<br>Chuẩn bị 5 bình tam giác, mỗi bình chứa 99 mL nước mía và có giá trị pH lần lượt là: 4,0; 4,5; 5,0; 5,5; 6,0. Thêm vào mỗi bình 1 mL nấm men A (loại nấm men có khả năng chịu ethanol tốt nhất ở thí nghiệm 1). Ủ 5 ngày trong điều kiện kị khí ở nhiệt độ được chọn ở thí nghiệm 2. Chưng cất và đo nồng độ ethanol. Kết quả thu được trong Bảng 2.<table class='w-full border-collapse my-3 text-center'><thead><tr><th class='border border-gray-300 px-2 py-1 bg-slate-100'>pH</th><th class='border border-gray-300 px-2 py-1 bg-slate-100'>4,0</th><th class='border border-gray-300 px-2 py-1 bg-slate-100'>4,5</th><th class='border border-gray-300 px-2 py-1 bg-slate-100'>5,0</th><th class='border border-gray-300 px-2 py-1 bg-slate-100'>5,5</th><th class='border border-gray-300 px-2 py-1 bg-slate-100'>6,0</th></tr></thead><tbody><tr><td class='border border-gray-300 px-2 py-1'>Nồng độ ethanol (%)</td><td class='border border-gray-300 px-2 py-1'>8,87</td><td class='border border-gray-300 px-2 py-1'>9,88</td><td class='border border-gray-300 px-2 py-1'>9,02</td><td class='border border-gray-300 px-2 py-1'>8,57</td><td class='border border-gray-300 px-2 py-1'>7,41</td></tr></tbody></table><i>Bảng 2. Ảnh hưởng của pH đến nồng độ ethanol được tổng hợp</i><br><i>(Nguồn tham khảo: Nguyễn Hữu Tường, Phạm Hồng Quang, Ngô Thị Phương Dung, Huỳnh Xuân Phong và Nguyễn Minh Đời, Thử nghiệm lên men ethanol ở nhiệt độ cao bằng nấm men chịu nhiệt, Tạp chí Khoa học Trường Đại học Cần Thơ, phần B: Nông nghiệp, Thuỷ sản và Công nghệ Sinh học: 27 (2013): 16-23)</i></div>Phát biểu nào sau đây là đúng?",
  "options": [
   "A. Chưng cất là giai đoạn đầu tiên trong quá trình tổng hợp ethanol.",
   "B. Lên men là giai đoạn quan trọng nhất trong quá trình tổng hợp ethanol.",
   "C. Chưng cất để tách tạp chất ra khỏi nước mía.",
   "D. Sản phẩm của quá trình lên men nước mía chỉ chứa ethanol."
  ],
  "correctAnswer": "B",
  "explanation": "Bài đọc nêu trong 3 giai đoạn, lên men là giai đoạn quyết định đến hiệu suất điều chế ethanol.\nChưng cất là giai đoạn cuối, dùng để tách ethanol khỏi nước và tạp chất sau lên men.\nSản phẩm lên men còn có $CO_2$ ngoài ethanol.\nKết luận: Chọn B.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_07",
  "sourceQuestionIndex": 16
 },
 {
  "id": 917077,
  "type": "fill_blank",
  "content": "Điền kí hiệu dòng nấm men thích hợp vào chỗ chấm.<br>Từ kết quả của thí nghiệm 1 cho thấy khi nồng độ của ethanol là 6%, dòng nấm men có khả năng chịu ethanol tốt nhất có kí hiệu là ___.",
  "options": [],
  "correctAnswer": "T",
  "explanation": "Ở nồng độ ethanol 6%, Bảng 1 cho lg mật độ nấm men: HX1 là 6,07; T là 6,49; MO là 5,68; N1 là 5,78.\nGiá trị lớn nhất là 6,49 của dòng T.\nVậy dòng chịu ethanol tốt nhất ở 6% là T.\nKết luận: Điền T.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_07",
  "sourceQuestionIndex": 17
 },
 {
  "id": 917078,
  "type": "true_false",
  "content": "Dựa vào kết quả nghiên cứu trong thí nghiệm 2, hãy xét tính đúng, sai cho các phát biểu sau:",
  "options": [],
  "propositions": [
   "1) Không có sự sai khác lớn (5 %) trong nồng độ % ethanol được tổng hợp ở nhiệt độ 30 °C và 35 °C.",
   "2) Nồng độ ethanol tổng hợp giảm khi nhiệt độ tăng.",
   "3) Nồng độ đường và men trong cả 4 bình tam giác là khác nhau."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "true",
   "2": "false"
  },
  "explanation": "1) Đúng: ở 30 °C và 35 °C, nồng độ ethanol tổng hợp đều ở mức cao nhất và chênh lệch nhau không quá 5%.\n2) Đúng: khi nhiệt độ ủ tăng từ 30 °C lên 45 °C, nồng độ ethanol tổng hợp giảm dần.\n3) Sai: cả 4 bình đều chứa 99 mL nước mía và 1 mL nấm men A, chỉ khác nhiệt độ ủ.\nKết luận: 1) Đúng; 2) Đúng; 3) Sai.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_07",
  "sourceQuestionIndex": 18
 },
 {
  "id": 917079,
  "type": "multiple_select",
  "content": "Những điều kiện nào sẽ làm giảm hiệu suất tổng hợp ethanol?",
  "options": [
   "A. Khả năng sống của men trong ethanol thấp.",
   "B. Nhiệt độ ủ men thấp hơn 45 °C.",
   "C. pH của dung dịch nước mía ngoài khoảng 4,5 – 5,0.",
   "D. Tăng nồng độ đường trong nước mía."
  ],
  "correctAnswer": [
   "A",
   "C"
  ],
  "explanation": "Men sống kém trong ethanol sẽ chết dần khi ethanol tích lũy, làm giảm hiệu suất lên men.\nBảng 2 cho thấy pH tối ưu khoảng 4,5; pH ngoài khoảng 4,5 – 5,0 cho nồng độ ethanol thấp hơn.\nNhiệt độ ủ thấp hơn 45 °C vẫn gồm nhiệt độ tối ưu 30 °C nên không phải điều kiện làm giảm hiệu suất.\nTăng nồng độ đường cung cấp thêm cơ chất cho lên men.\nKết luận: Chọn A và C.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_07",
  "sourceQuestionIndex": 19
 },
 {
  "id": 917080,
  "type": "drag_drop",
  "content": "Từ kết quả của thí nghiệm 2 và 3 cho thấy nồng độ cao nhất ethanol tổng hợp được là khoảng 9 – 10 %. Tại nồng độ này của ethanol, khả năng sống của men A, kí hiệu [1], là cao nhất với tỉ lệ sống xấp xỉ [2] %.<br>Từ kết quả của 3 thí nghiệm cho thấy điều kiện tối ưu trong quá trình lên men đường mía là: 1 mL men A trong 99 mL nước mía, nhiệt độ ủ men [3] °C, ở pH là [4].<br>Cho biết tỉ lệ sống (d) của men được tính theo công thức:<br>$d = \\dfrac{\\text{số lượng/khối lượng tế bào men còn sống}}{\\text{số lượng/khối lượng tế bào men ban đầu}} \\times 100\\%$.",
  "choices": [
   "70,75",
   "4,5",
   "30",
   "40",
   "0,46",
   "5,5",
   "MO",
   "HX1"
  ],
  "correctAnswer": [
   "HX1",
   "0,46",
   "30",
   "4,5"
  ],
  "explanation": "Ở nồng độ ethanol 9%, Bảng 1 cho lg mật độ cao nhất là 5,66 của dòng HX1, nên men A là HX1.\nMật độ ban đầu là $10^8$ tế bào/mL, mật độ còn sống là $10^{5{,}66}$ tế bào/mL.\nTỉ lệ sống $d = \\dfrac{10^{5{,}66}}{10^8} \\times 100\\% \\approx 0{,}46\\%$.\nThí nghiệm 2 cho nồng độ ethanol cao nhất ở nhiệt độ ủ 30 °C.\nBảng 2 cho nồng độ ethanol cao nhất 9,88% ở pH 4,5.\nKết luận: Điền HX1; 0,46; 30; 4,5.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_07",
  "sourceQuestionIndex": 20
 },
 {
  "id": 917081,
  "type": "multiple_choice",
  "content": "<div class='p-4 mb-5 bg-slate-50 border-l-4 border-purple-500 rounded-r-xl text-sm text-gray-700 leading-relaxed'><b>Đọc văn bản sau và trả lời các câu hỏi từ 21 đến 25:</b><br>Kỹ thuật nhân dòng gene là quá trình tạo ra nhiều bản sao của một gene được quan tâm. Những bản sao này có thể được dùng trong giải trình tự gene, trong sản xuất các protein do gene mã hóa, hoặc trong các nghiên cứu cơ bản và các ứng dụng khác của nó.<br>Trong ví dụ này, các gene của chim ruồi được cài vào plasmid có nguồn gốc từ E. coli. Ở đây chỉ vẽ ba plasmid và ba đoạn DNA của chim ruồi, nhưng trong thực tế hỗn hợp mẫu gồm hàng triệu bản sao plasmid và hàng triệu các phân đoạn DNA khác nhau của chim ruồi.<br>Plasmid của vi khuẩn được cải tiến mang hai gene: ampR – gene giúp tế bào E. coli kháng được ampecillin và lacZ – gene mã hóa cho enzyme beta-galactosidase xúc tác thủy phân đường lactose. Enzyme này đồng thời có thể thủy phân một hợp chất được tổng hợp hóa học tương tự có tên gọi là X-gal – thành một sản phẩm có màu xanh dương. Vị trí giới hạn được nhận biết bởi enzyme giới hạn nằm trong gene lacZ.<img src='file/vlcma-kh07-cau21.png' class='mt-3 mb-3 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'>Quy trình diễn ra như sau:<br>1. Phân lập DNA plasmid từ tế bào vi khuẩn và DNA từ tế bào chim ruồi. DNA chim ruồi chứa gene được quan tâm.<br>2. Cắt cả hai mẫu DNA bởi cùng một enzyme giới hạn, một vị trí cắt nằm trong gene lacZ và nhiều vị trí cắt trên DNA của chim ruồi.<br>3. Trộn các plasmid đã được mở vòng với các đoạn DNA. Một số đoạn nối với nhau bởi sự kết cặp giữa các base; DNA ligase nối chúng với nhau. Sản phẩm là plasmid tái tổ hợp và nhiều plasmid không tái tổ hợp.<br>4. Trộn DNA với các tế bào vi khuẩn có đột biến ở gene lacZ của riêng nó. Một số tế bào tiếp nhận plasmid tái tổ hợp hoặc phân tử DNA khác qua biến nạp.<br>5. Cấy rải vi khuẩn trên môi trường agar chứa ampicillin và X-gal. Nuôi vi khuẩn cho đến khi các khuẩn lạc hình thành.</div>Hợp chất X-gal tương tự với",
  "options": [
   "A. plasmid.",
   "B. kháng sinh ampicillin.",
   "C. lactose.",
   "D. enzyme beta-galactosidase."
  ],
  "correctAnswer": "C",
  "explanation": "Bài đọc nêu enzyme beta-galactosidase thủy phân đường lactose và đồng thời thủy phân hợp chất tổng hợp tương tự là X-gal.\nVậy X-gal tương tự với lactose.\nKết luận: Chọn C.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_07",
  "sourceQuestionIndex": 21
 },
 {
  "id": 917082,
  "type": "multiple_choice",
  "content": "Vai trò của enzyme cắt giới hạn ở bước 2 là gì?",
  "options": [
   "A. Mở vòng plasmid.",
   "B. Cắt chính xác đoạn gene đích.",
   "C. Nối DNA chim ruồi với plasmid của vi khuẩn.",
   "D. Chuyển plasmid vào các tế bào vi khuẩn."
  ],
  "correctAnswer": "A",
  "explanation": "Ở bước 2, enzyme giới hạn cắt plasmid tại một vị trí trong gene lacZ, làm plasmid mở vòng.\nEnzyme này cũng cắt DNA chim ruồi ở nhiều vị trí, không cắt chính xác riêng đoạn gene đích.\nViệc nối DNA do DNA ligase thực hiện ở bước 3.\nKết luận: Chọn A.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_07",
  "sourceQuestionIndex": 22
 },
 {
  "id": 917083,
  "type": "multiple_choice",
  "content": "Mục đích của việc bổ sung X-gal trong môi trường nuôi cấy vi khuẩn ở bước 5 của quy trình là",
  "options": [
   "A. phân biệt các khuẩn lạc mang plasmid tái tổ hợp với các khuẩn lạc mang plasmid không tái tổ hợp.",
   "B. phân biệt các khuẩn lạc mang plasmid với các khuẩn lạc không mang plasmid.",
   "C. tạo nguồn carbon cung cấp cho sự sinh trưởng của các nhóm khuẩn lạc.",
   "D. tạo nguồn nitrogen cung cấp cho sự sinh trưởng của các nhóm khuẩn lạc."
  ],
  "correctAnswer": "A",
  "explanation": "Plasmid không tái tổ hợp còn gene lacZ nguyên vẹn nên tạo enzyme thủy phân X-gal thành sản phẩm màu xanh dương.\nPlasmid tái tổ hợp có đoạn DNA lạ chèn vào lacZ nên lacZ bị phá vỡ, khuẩn lạc không có màu xanh.\nNhờ đó phân biệt được khuẩn lạc mang plasmid tái tổ hợp với khuẩn lạc mang plasmid không tái tổ hợp.\nKết luận: Chọn A.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_07",
  "sourceQuestionIndex": 23
 },
 {
  "id": 917084,
  "type": "multiple_choice",
  "content": "Trong điều kiện nuôi cấy chứa ampicillin thì nhóm tế bào nào sau đây <b>không</b> thể sinh trưởng được?",
  "options": [
   "A. Nhóm tế bào nhận được một plasmid mang gene ngoại lai.",
   "B. Nhóm tế bào nhận được các plasmid không tái tổ hợp.",
   "C. Nhóm tế bào không mang plasmid.",
   "D. Nhóm tế bào nhận được một plasmid nhưng mang đoạn DNA không mã hóa."
  ],
  "correctAnswer": "C",
  "explanation": "Gene ampR trên plasmid giúp tế bào kháng ampicillin.\nMọi tế bào nhận được plasmid, dù tái tổ hợp hay không, đều có ampR nên sống được trên môi trường chứa ampicillin.\nTế bào không mang plasmid không có gene kháng nên không sinh trưởng được.\nKết luận: Chọn C.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_07",
  "sourceQuestionIndex": 24
 },
 {
  "id": 917085,
  "type": "true_false",
  "content": "Các phát biểu sau đây đúng hay sai?",
  "options": [],
  "propositions": [
   "1) Các khuẩn lạc mang plasmid tái tổ hợp sẽ có màu xanh vì chúng có chứa enzyme thủy phân X-gal.",
   "2) Khuẩn lạc được định nghĩa là các tế bào vi khuẩn độc lập.",
   "3) Nếu môi trường ở bước 5 không chứa ampicillin thì không thể phân biệt được khuẩn lạc nào mang plasmid không tái tổ hợp."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "false",
   "2": "false"
  },
  "explanation": "1) Sai: plasmid tái tổ hợp có DNA lạ chèn vào lacZ nên không tạo enzyme thủy phân X-gal; khuẩn lạc màu xanh là khuẩn lạc mang plasmid không tái tổ hợp.\n2) Sai: khuẩn lạc là tập hợp nhiều tế bào vi khuẩn sinh ra từ một tế bào ban đầu, không phải các tế bào độc lập.\n3) Sai: nhờ X-gal, khuẩn lạc xanh vẫn nhận biết được là mang plasmid không tái tổ hợp ngay cả khi môi trường không có ampicillin.\nKết luận: 1) Sai; 2) Sai; 3) Sai.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_07",
  "sourceQuestionIndex": 25
 },
 {
  "id": 917086,
  "type": "fill_blank",
  "content": "<div class='p-4 mb-5 bg-slate-50 border-l-4 border-purple-500 rounded-r-xl text-sm text-gray-700 leading-relaxed'><b>Đọc văn bản sau và trả lời các câu hỏi từ 26 đến 30:</b><br>Thuyên tắc mạch do khí xảy ra khi có những bong bóng (bọt) khí xuất hiện trong mạch máu gây cản trở sự lưu thông máu trong động mạch hoặc tĩnh mạch. Những bong bóng khí này có thể đi đến não, tim hoặc phổi dẫn tới người bệnh bị đau tim, đột quỵ hoặc suy hô hấp. Máu là một chất lỏng có độ nhớt (độ đặc) khá cao nên sự di chuyển của các bong bóng khí gặp cản trở mạnh. Khi gặp mạch máu quá nhỏ và chịu sự cản trở của máu, bong bóng khí bị kẹt lại và gây nên tình trạng tắc nghẽn mạch máu. Khi bệnh nhân bị thuyên tắc mạch do khí, đôi khi bác sĩ yêu cầu bệnh nhân ngồi xuống để làm chậm hoặc làm dừng quá trình di chuyển của các bong bóng khí đến phổi, tim và não.<img src='file/vlcma-kh07-cau26.png' class='mt-3 mb-3 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><i>Hình 1. Minh hoạ thuyên tắc mạch do khí &nbsp;&nbsp; Hình 2. Ống đo tốc độ bong bóng khí</i><br>Sự di chuyển của bọt khí trong mạch máu tương tự như sự di chuyển của bọt khí trong một ống nhỏ chứa chất lỏng có độ nhớt xác định. Chất lỏng càng nhớt thì càng cản trở sự di chuyển của các bọt khí. Để hiểu rõ hơn về cách các bong bóng di chuyển trong mạch máu (động mạch và tĩnh mạch) và các yếu tố ảnh hưởng tới tốc độ di chuyển của chúng, một nhóm sinh viên y khoa đã tiến hành thí nghiệm với một ống đo tốc độ của bong bóng khí (Hình 2) bằng thuỷ tinh trong suốt, dài 55 cm, chứa chất lỏng. Trong ống có chứa một bong bóng khí. Khi đặt ống nghiêng một góc so với phương ngang, bong bóng khí sẽ di chuyển lên trên đồng thời chất lỏng trong ống di chuyển xuống dưới do tác dụng của trọng lực. Thay đổi góc nghiêng của ống, đo thời gian mà bong bóng khí di chuyển trên quãng đường (s) 0,4 m trong ống. Với mỗi góc nghiêng, nhóm sinh viên tiến hành đo ba lần và tính giá trị trung bình thời gian di chuyển t của bọt khí. Kết quả thí nghiệm được hiển thị trong Bảng 1.<br><b>Bảng 1. Kết quả thí nghiệm</b><table class='w-full border-collapse my-3 text-center'><thead><tr><th class='border border-gray-300 px-2 py-1 bg-slate-100'>Góc nghiêng (°)</th><th class='border border-gray-300 px-2 py-1 bg-slate-100'>t (s) – Lần 1</th><th class='border border-gray-300 px-2 py-1 bg-slate-100'>Lần 2</th><th class='border border-gray-300 px-2 py-1 bg-slate-100'>Lần 3</th><th class='border border-gray-300 px-2 py-1 bg-slate-100'>Trung bình</th></tr></thead><tbody><tr><td class='border border-gray-300 px-2 py-1'>20</td><td class='border border-gray-300 px-2 py-1'>5,56</td><td class='border border-gray-300 px-2 py-1'>5,69</td><td class='border border-gray-300 px-2 py-1'>5,65</td><td class='border border-gray-300 px-2 py-1'>5,63</td></tr><tr><td class='border border-gray-300 px-2 py-1'>30</td><td class='border border-gray-300 px-2 py-1'>4,97</td><td class='border border-gray-300 px-2 py-1'>4,93</td><td class='border border-gray-300 px-2 py-1'>4,97</td><td class='border border-gray-300 px-2 py-1'>4,96</td></tr><tr><td class='border border-gray-300 px-2 py-1'>45</td><td class='border border-gray-300 px-2 py-1'>4,69</td><td class='border border-gray-300 px-2 py-1'>4,75</td><td class='border border-gray-300 px-2 py-1'>4,73</td><td class='border border-gray-300 px-2 py-1'>4,69</td></tr><tr><td class='border border-gray-300 px-2 py-1'>60</td><td class='border border-gray-300 px-2 py-1'>4,59</td><td class='border border-gray-300 px-2 py-1'>4,66</td><td class='border border-gray-300 px-2 py-1'>4,68</td><td class='border border-gray-300 px-2 py-1'>4,64</td></tr><tr><td class='border border-gray-300 px-2 py-1'>80</td><td class='border border-gray-300 px-2 py-1'>5,55</td><td class='border border-gray-300 px-2 py-1'>5,51</td><td class='border border-gray-300 px-2 py-1'>5,54</td><td class='border border-gray-300 px-2 py-1'>5,53</td></tr><tr><td class='border border-gray-300 px-2 py-1'>90</td><td class='border border-gray-300 px-2 py-1'>5,75</td><td class='border border-gray-300 px-2 py-1'>5,72</td><td class='border border-gray-300 px-2 py-1'>5,69</td><td class='border border-gray-300 px-2 py-1'>5,72</td></tr></tbody></table><i>(Nguồn tham khảo: https://schoolworkhelper.net)</i><br>Cho biết tốc độ trung bình (v) của các bong bóng khí được tính theo công thức: $v = \\dfrac{s}{t}$.</div><b>Điền số thích hợp (số cần điền là số nguyên) vào chỗ trống để hoàn thành nhận xét sau:</b><br>Theo số liệu trong Bảng 1, bọt khí di chuyển quãng đường 0,4 m mất thời gian trung bình 5,72 s khi góc nghiêng của ống thí nghiệm là ___°.",
  "options": [],
  "correctAnswer": "90",
  "explanation": "Tra cột thời gian trung bình trong Bảng 1.\nGiá trị 5,72 s ứng với góc nghiêng 90°.\nKết luận: Điền 90.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_07",
  "sourceQuestionIndex": 26
 },
 {
  "id": 917087,
  "type": "drag_drop",
  "content": "Kéo ô thích hợp thả vào vị trí tương ứng để hoàn thành câu sau.<br>Ứng với góc nghiêng là 45° thì tốc độ trung bình của bọt khí xấp xỉ bằng [1].",
  "choices": [
   "0,12 m/s",
   "0,09 m/s"
  ],
  "correctAnswer": [
   "0,09 m/s"
  ],
  "explanation": "Ở góc nghiêng 45°, thời gian trung bình là $t = 4{,}69$ s.\nTốc độ trung bình $v = \\dfrac{s}{t} = \\dfrac{0{,}4}{4{,}69} \\approx 0{,}085$ m/s.\nGiá trị này xấp xỉ 0,09 m/s.\nKết luận: Điền 0,09 m/s.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_07",
  "sourceQuestionIndex": 27
 },
 {
  "id": 917088,
  "type": "drag_drop",
  "content": "Kéo ô thích hợp thả vào vị trí tương ứng để hoàn thành câu sau:<br>Trong thí nghiệm mà nhóm sinh viên thực hiện, nếu thay chất lỏng trong ống bằng một chất lỏng khác có độ nhớt lớn hơn và giữ nguyên các điều kiện khác thì với cùng một góc nghiêng của ống thí nghiệm, tốc độ trung bình của bọt khí [1].",
  "choices": [
   "tăng",
   "giảm"
  ],
  "correctAnswer": [
   "giảm"
  ],
  "explanation": "Bài đọc nêu chất lỏng càng nhớt thì càng cản trở sự di chuyển của các bọt khí.\nĐộ nhớt lớn hơn làm bọt khí di chuyển chậm hơn trên cùng quãng đường.\nVậy tốc độ trung bình của bọt khí giảm.\nKết luận: Điền giảm.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_07",
  "sourceQuestionIndex": 28
 },
 {
  "id": 917089,
  "type": "multiple_choice",
  "content": "Theo số liệu trong Bảng 1, khi góc nghiêng của ống thí nghiệm tăng gấp đôi và nhỏ hơn 90° thì tốc độ trung bình của bọt khí",
  "options": [
   "A. tăng thêm khoảng 0,01 m/s.",
   "B. tăng khoảng 0,02 m/s.",
   "C. tăng khoảng 0,32 m/s.",
   "D. tăng khoảng 1,03 m/s."
  ],
  "correctAnswer": "A",
  "explanation": "Xét góc nghiêng tăng gấp đôi từ 30° lên 60°.\nỞ 30°: $v = \\dfrac{0{,}4}{4{,}96} \\approx 0{,}081$ m/s.\nỞ 60°: $v = \\dfrac{0{,}4}{4{,}64} \\approx 0{,}086$ m/s.\nTốc độ tăng khoảng $0{,}086 - 0{,}081 = 0{,}005$ m/s, gần nhất với khoảng 0,01 m/s trong các phương án.\nKết luận: Chọn A.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_07",
  "sourceQuestionIndex": 29
 },
 {
  "id": 917090,
  "type": "true_false",
  "content": "<b>Dựa trên các thông tin được cung cấp trong văn bản, xét tính đúng sai của các phát biểu dưới đây.</b>",
  "options": [],
  "propositions": [
   "1) Một trong những nguyên nhân khiến tình trạng thuyên tắc mạch do khí của bệnh nhân giảm khi bệnh nhân được yêu cầu ngồi xuống có thể là khi ngồi góc nghiêng của mạch máu thay đổi, từ đó thay đổi tác dụng của trọng lực đối máu và bọt khí để làm chậm hoặc dừng chuyển động của các bọt khí tới phổi, tim và não.",
   "2) Tác dụng của trọng lực đối với chất lỏng và bọt khí trong ống khi góc nghiêng của ống thí nghiệm nhỏ (20°) hoặc ống thí nghiệm được đặt thẳng đứng (góc nghiêng 90°) là như nhau nên tốc độ chuyển động của các bọt khí là nhỏ hơn so với các trường hợp khác."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false"
  },
  "explanation": "1) Đúng: khi ngồi xuống, góc nghiêng của mạch máu thay đổi, làm thay đổi tác dụng của trọng lực lên máu và bọt khí, giúp làm chậm hoặc dừng bọt khí tới phổi, tim và não.\n2) Sai: thành phần trọng lực dọc theo ống ở góc 20° và 90° khác nhau; tốc độ nhỏ ở hai trường hợp này không phải do tác dụng của trọng lực như nhau.\nKết luận: 1) Đúng; 2) Sai.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_07",
  "sourceQuestionIndex": 30
 },
 {
  "id": 917091,
  "type": "multiple_choice",
  "content": "<div class='p-4 mb-5 bg-slate-50 border-l-4 border-purple-500 rounded-r-xl text-sm text-gray-700 leading-relaxed'><b>Đọc văn bản sau và trả lời các câu hỏi từ 31 đến 35:</b><br>Học sinh nghiên cứu ảnh hưởng của nhiệt độ đến tốc độ chuyển hóa hai acid hữu cơ (lactic acid (LA) và propionic acid (PA)) thành alcohol tương ứng. Mỗi acid được trộn với chất xúc tác Ru/C. Lactic acid được phát hiện có khả năng phân hủy thành propylene glycol (PG), nước và các sản phẩm phụ chứa carbon khác. Propionic acid được phát hiện có khả năng phân hủy thành 1-propanol (1-PrOH), nước và các sản phẩm phụ chứa cacbon khác. Đối với tất cả các thí nghiệm, nhiệt độ được đo bằng độ Kelvin (K).<br><b>Thí nghiệm 1</b><br>Học sinh trộn LA nồng độ 0,5 M vào 50 ml nước cùng với chất xúc tác Ru/C 5%. Sau đó, nhiệt độ được thay đổi để nghiên cứu ảnh hưởng của nhiệt độ đến tốc độ chuyển hoá từ lactic acid sang PG. Các kết quả được thể hiện trong Hình 1.<img src='file/vlcma-kh07-cau31-hinh1.png' class='mt-3 mb-3 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><i>Hình 1</i><br><b>Thí nghiệm 2</b><br>Học sinh trộn PA nồng độ 0,5 M vào 50 ml nước cùng với chất xúc tác Ru/C 5%. Sau đó, nhiệt độ được thay đổi để nghiên cứu ảnh hưởng của nhiệt độ đến tốc độ chuyển hoá từ propionic acid thành 1-PrOH. Kết quả được thể hiện trong Hình 2.<img src='file/vlcma-kh07-cau31-hinh2.png' class='mt-3 mb-3 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><i>Hình 2</i></div>Phát biểu sau đúng hay sai?<br>Dựa trên kết quả của Thí nghiệm 2, giả sử rằng quá trình chuyển hoá PA ở 423 K tiếp tục cho đến khi đạt 100%, người ta có thể dự đoán rằng 100% PA sẽ được chuyển hoá trong khoảng thời gian từ 12 giờ đến 14 giờ.",
  "options": [
   "A. Đúng.",
   "B. Sai."
  ],
  "correctAnswer": "B",
  "explanation": "Trên Hình 2, đường 423 K đạt khoảng 83% sau 11 giờ.\nTừ 9 giờ đến 11 giờ, phần trăm chuyển hóa chỉ tăng từ khoảng 79% lên 83%, tức khoảng 2% mỗi giờ và còn đang chậm dần.\nĐể tăng thêm 17% tới 100% cần hơn 8 giờ nữa, không thể đạt trong khoảng 12–14 giờ.\nKết luận: Chọn B (Sai).",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_07",
  "sourceQuestionIndex": 31
 },
 {
  "id": 917092,
  "type": "multiple_choice",
  "content": "Theo Hình 1, sau 2 giờ ở nhiệt độ 403 K, phần trăm LA chuyển hoá gần nhất với giá trị nào sau đây?",
  "options": [
   "A. 10%.",
   "B. 50%.",
   "C. 80%.",
   "D. 100%."
  ],
  "correctAnswer": "B",
  "explanation": "Trên Hình 1, đường 403 K là đường có kí hiệu vòng tròn.\nTại thời gian 2 giờ, điểm của đường này nằm ở mức khoảng 50% LA chuyển hóa.\nGiá trị gần nhất trong các phương án là 50%.\nKết luận: Chọn B.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_07",
  "sourceQuestionIndex": 32
 },
 {
  "id": 917093,
  "type": "true_false",
  "content": "Các phát biểu sau đúng hay sai?",
  "options": [],
  "propositions": [
   "1) Ở 383 K, lúc thời gian chuyển hóa là 6 giờ, phần trăm LA chuyển hóa thành PG và các sản phẩm phụ khác cao hơn phần trăm PA chuyển hóa thành 1-PrOH và các sản phẩm phụ khác.",
   "2) Nhìn chung, nhiệt độ càng cao thì tỉ lệ phần trăm LA và PA chuyển hóa càng lớn.",
   "3) Kết quả thí nghiệm 2 cho thấy tốc độ chuyển hoá propionic acid ở 403 K tăng đáng kể trong khoảng thời gian từ 8 giờ đến 12 giờ.",
   "4) Yếu tố được giữ không đổi trong mỗi thí nghiệm là nhiệt độ."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "true",
   "2": "false",
   "3": "false"
  },
  "explanation": "1) Đúng: ở 383 K và 6 giờ, Hình 1 cho khoảng 43% LA chuyển hóa, trong khi Hình 2 cho khoảng 16% PA chuyển hóa.\n2) Đúng: ở cả hai hình, đường nhiệt độ cao hơn luôn nằm trên đường nhiệt độ thấp hơn.\n3) Sai: đường 403 K trong Hình 2 chỉ có số liệu tới khoảng 7 giờ và tốc độ chuyển hóa giảm dần theo thời gian, không tăng đáng kể trong khoảng 8–12 giờ.\n4) Sai: nhiệt độ là yếu tố được thay đổi trong mỗi thí nghiệm; các yếu tố giữ không đổi là nồng độ acid, thể tích nước và chất xúc tác.\nKết luận: 1) Đúng; 2) Đúng; 3) Sai; 4) Sai.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_07",
  "sourceQuestionIndex": 33
 },
 {
  "id": 917094,
  "type": "fill_blank",
  "content": "<i>Điền từ/cụm từ thích hợp vào chỗ trống.</i><br>Dựa trên dữ liệu trong Bảng 1 và 2, khi thời gian chuyển hoá tăng lên, phần trăm acid chuyển hoá ___ ở mọi nhiệt độ cho đến khi quá trình chuyển hóa dừng lại.",
  "options": [],
  "correctAnswer": "tăng",
  "explanation": "Trên cả Hình 1 và Hình 2, mọi đường biểu diễn đều đi lên theo thời gian.\nThời gian chuyển hóa càng dài thì phần trăm acid chuyển hóa càng lớn, cho đến khi quá trình dừng lại.\nKết luận: Điền tăng.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_07",
  "sourceQuestionIndex": 34
 },
 {
  "id": 917095,
  "type": "drag_drop",
  "content": "Theo Hình 1, ở nhiệt độ 423 K, phần trăm chuyển hóa lớn nhất xảy ra trong khoảng thời gian từ [1] giờ đến [2] giờ.",
  "choices": [
   "2",
   "4",
   "0",
   "8",
   "6",
   "10"
  ],
  "correctAnswer": [
   "0",
   "2"
  ],
  "explanation": "Đường 423 K trong Hình 1 dốc nhất ở đoạn đầu.\nTừ 0 giờ đến 2 giờ, phần trăm LA chuyển hóa tăng từ khoảng 0% lên khoảng 72%.\nCác khoảng 2 giờ tiếp theo đều tăng ít hơn nhiều.\nVậy phần trăm chuyển hóa lớn nhất xảy ra từ 0 giờ đến 2 giờ.\nKết luận: Điền 0; 2.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_07",
  "sourceQuestionIndex": 35
 },
 {
  "id": 917096,
  "type": "fill_blank",
  "content": "<div class='p-4 mb-5 bg-slate-50 border-l-4 border-purple-500 rounded-r-xl text-sm text-gray-700 leading-relaxed'><b>Đọc văn bản sau và trả lời các câu hỏi từ 36 đến 40:</b><br>Một nhóm sinh viên nghiên cứu về quá trình tiến hóa giữa các quần thể rắn đuôi chuông ở sa mạc Mojave. Biết rằng bốn cơ chế chính của quá trình tiến hóa là đột biến, di nhập gen, các yếu tố ngẫu nhiên và chọn lọc tự nhiên.<br><b>Thí nghiệm 1</b><br>Nhóm sinh viên đã xác định được bảy quần thể rắn đuôi chuông riêng biệt và xác định lãnh thổ của chúng trên bản đồ của khu vực. Bản đồ này được thể hiện ở trong Hình 1. Sau đó, nhóm sắp xếp các đặc điểm của từng quần thể và liệt kê trong Bảng 1.<img src='file/vlcma-kh07-cau36-hinh1.png' class='mt-3 mb-3 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><i>Hình 1. Sự phân bố của bảy quần thể rắn đuôi chuông</i><br><b>Bảng 1</b><table class='w-full border-collapse my-3 text-center'><thead><tr><th class='border border-gray-300 px-2 py-1 bg-slate-100'>Quần thể</th><th class='border border-gray-300 px-2 py-1 bg-slate-100'>Chiều dài trung bình (cm)</th><th class='border border-gray-300 px-2 py-1 bg-slate-100'>Màu sắc</th><th class='border border-gray-300 px-2 py-1 bg-slate-100'>Hoa văn</th><th class='border border-gray-300 px-2 py-1 bg-slate-100'>Tiếng động</th></tr></thead><tbody><tr><td class='border border-gray-300 px-2 py-1'>A</td><td class='border border-gray-300 px-2 py-1'>53,2</td><td class='border border-gray-300 px-2 py-1'>Nâu xám</td><td class='border border-gray-300 px-2 py-1'>Có dải</td><td class='border border-gray-300 px-2 py-1'>Không</td></tr><tr><td class='border border-gray-300 px-2 py-1'>B</td><td class='border border-gray-300 px-2 py-1'>67,9</td><td class='border border-gray-300 px-2 py-1'>Nâu</td><td class='border border-gray-300 px-2 py-1'>Lốm đốm</td><td class='border border-gray-300 px-2 py-1'>Có</td></tr><tr><td class='border border-gray-300 px-2 py-1'>C</td><td class='border border-gray-300 px-2 py-1'>25,4</td><td class='border border-gray-300 px-2 py-1'>Xám</td><td class='border border-gray-300 px-2 py-1'>Trơn</td><td class='border border-gray-300 px-2 py-1'>Không</td></tr><tr><td class='border border-gray-300 px-2 py-1'>D</td><td class='border border-gray-300 px-2 py-1'>83,5</td><td class='border border-gray-300 px-2 py-1'>Vàng/xanh</td><td class='border border-gray-300 px-2 py-1'>Có sọc</td><td class='border border-gray-300 px-2 py-1'>Có</td></tr><tr><td class='border border-gray-300 px-2 py-1'>E</td><td class='border border-gray-300 px-2 py-1'>30,7</td><td class='border border-gray-300 px-2 py-1'>Xanh xám</td><td class='border border-gray-300 px-2 py-1'>Có dải</td><td class='border border-gray-300 px-2 py-1'>Không</td></tr><tr><td class='border border-gray-300 px-2 py-1'>F</td><td class='border border-gray-300 px-2 py-1'>42,2</td><td class='border border-gray-300 px-2 py-1'>Vàng/nâu</td><td class='border border-gray-300 px-2 py-1'>Có sọc</td><td class='border border-gray-300 px-2 py-1'>Không</td></tr><tr><td class='border border-gray-300 px-2 py-1'>G</td><td class='border border-gray-300 px-2 py-1'>84,9</td><td class='border border-gray-300 px-2 py-1'>Xanh/vàng</td><td class='border border-gray-300 px-2 py-1'>Có dải</td><td class='border border-gray-300 px-2 py-1'>Có</td></tr></tbody></table><b>Thí nghiệm 2</b><br>Sau khi thu thập thông tin, nhóm sinh viên tìm cách xác định các cơ chế tiến hóa đang diễn ra giữa bảy quần thể này. Sau khi so sánh kết quả nghiên cứu của mình với dữ liệu lịch sử trong khu vực, nhóm sinh viên này đã đưa ra kết luận hoạt động của con người là áp lực chính ảnh hưởng đến quá trình tiến hóa của rắn đuôi chuông ở sa mạc Mojave. Kết quả nghiên cứu được thể hiện ở hình 2 và 3.<img src='file/vlcma-kh07-cau36-hinh2.png' class='mt-3 mb-3 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><i>Hình 2</i><img src='file/vlcma-kh07-cau36-hinh3.png' class='mt-3 mb-3 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><i>Hình 3</i></div><i>Điền số thích hợp vào chỗ trống</i><br>Dựa vào Hình 2, số lượng rắn đuôi chuông đã tăng thêm ___ loài trong khoảng thời gian từ năm 1880 đến năm 1970.",
  "options": [],
  "correctAnswer": "3",
  "explanation": "Trên Hình 2, năm 1880 số loài rắn đuôi chuông là 2.\nĐến năm 1970, số loài đã tăng lên 5.\nSố loài tăng thêm là $5-2=3$ loài.\nKết luận: Điền 3.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_07",
  "sourceQuestionIndex": 36
 },
 {
  "id": 917097,
  "type": "true_false",
  "content": "Các phát biểu sau đây đúng hay sai?",
  "options": [],
  "propositions": [
   "1) Dựa theo xu hướng nghiên cứu ở Hình 3, một nhóm sinh viên khác dự đoán rằng tổng số rắn đuôi chuông ở Mojave sẽ vào khoảng 4000 con vào năm 2030.",
   "2) Đường ranh giới ít có tác động đến sự phân bố kiểu hình của các quần thể rắn đuôi chuông."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "true"
  },
  "explanation": "1) Sai: Hình 3 cho thấy tổng số rắn giảm dần xuống khoảng 2200 con vào khoảng năm 2010, nên dự đoán khoảng 4000 con vào năm 2030 không phù hợp với xu hướng.\n2) Đúng: các đường ranh giới nét đứt cắt qua lãnh thổ của nhiều quần thể và sự phân bố kiểu hình không tuân theo các đường ranh giới này.\nKết luận: 1) Sai; 2) Đúng.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_07",
  "sourceQuestionIndex": 37
 },
 {
  "id": 917098,
  "type": "drag_drop",
  "content": "Rắn đuôi chuông thích nghi với khí hậu [1].",
  "choices": [
   "lạnh và ẩm",
   "nóng và khô"
  ],
  "correctAnswer": [
   "nóng và khô"
  ],
  "explanation": "Các quần thể rắn đuôi chuông trong nghiên cứu sống ở sa mạc Mojave.\nSa mạc có khí hậu nóng và khô.\nVậy rắn đuôi chuông thích nghi với khí hậu nóng và khô.\nKết luận: Điền nóng và khô.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_07",
  "sourceQuestionIndex": 38
 },
 {
  "id": 917099,
  "type": "multiple_choice",
  "content": "Chiều hướng tiến hóa nào sau đây có thể sẽ được loài rắn đuôi chuông hướng đến để thích nghi với môi trường có sự tập trung đông dân cư của con người?",
  "options": [
   "A. Không phát ra tiếng động và chiều dài giảm.",
   "B. Phát ra tiếng động và có hoa văn xám.",
   "C. Tăng kích thước chiều dài và có hoa văn sọc.",
   "D. Da có nhiều dải và tăng độc tố của nọc độc."
  ],
  "correctAnswer": "A",
  "explanation": "Các quần thể sống gần nơi đông dân cư trên Hình 1 như C, E, F đều có chiều dài trung bình nhỏ và không phát ra tiếng động theo Bảng 1.\nRắn phát ra tiếng động và có kích thước lớn dễ bị con người phát hiện và tiêu diệt.\nChọn lọc tự nhiên vì vậy ưu tiên cá thể không phát ra tiếng động và có chiều dài giảm.\nKết luận: Chọn A.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_07",
  "sourceQuestionIndex": 39
 },
 {
  "id": 917100,
  "type": "fill_blank",
  "content": "<i>Điền số thích hợp vào chỗ trống</i><br>Có ___ quần thể rắn đuôi chuông sinh sống ở môi trường đồng bằng, ở nơi tập trung đông dân cư.",
  "options": [],
  "correctAnswer": "3",
  "explanation": "Trên Hình 1, môi trường đồng bằng là vùng lãnh thổ không có kí hiệu núi cao, nơi đông dân cư có chấm tròn mật độ dân số cao.\nQuần thể C có chấm dân số cao ở giữa lãnh thổ đồng bằng.\nQuần thể E có các chấm dân số cao trong lãnh thổ đồng bằng phía đông bắc.\nQuần thể F có các chấm dân số cao trong lãnh thổ đồng bằng phía đông nam.\nCác quần thể còn lại hoặc có núi cao trong lãnh thổ, hoặc không có nơi tập trung đông dân cư.\nKết luận: Điền 3.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_07",
  "sourceQuestionIndex": 40
 }
];
