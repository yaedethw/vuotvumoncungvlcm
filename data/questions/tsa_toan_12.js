// Câu hỏi của đề tsa_toan_12
(window.allExamsData = window.allExamsData || {})["tsa_toan_12"] = [
  {
    "id": 1,
    "content": "Cho cấp số nhân $(u_n)$ có $u_1=-3$ và $q=-2$. Tính tổng $10$ số hạng đầu tiên của cấp số nhân.",
    "explanation": "Tổng $n$ số hạng đầu của cấp số nhân: $S_n=u_1\\dfrac{1-q^n}{1-q}$ ($q\\ne1$).\nThay $u_1=-3$, $q=-2$, $n=10$: $S_{10}=-3\\cdot\\dfrac{1-(-2)^{10}}{1-(-2)}=-3\\cdot\\dfrac{1-1024}{3}=1023$.\nChọn B.",
    "type": "multiple_choice",
    "options": [
      "A. $S_{10}=1025$",
      "B. $S_{10}=1023$",
      "C. $S_{10}=-1025$",
      "D. $S_{10}=-511$"
    ],
    "correctAnswer": "B"
  },
  {
    "id": 2,
    "content": "Cho $a$ là số thực khác $0$, mệnh đề nào sau đây là đúng?",
    "explanation": "Với $a\\ne0$: $\\log_2 a^2=2\\log_2|a|$ (phải có trị tuyệt đối vì $a$ có thể âm).\nBình phương hai vế: $\\log_2^2 a^2=\\left(2\\log_2|a|\\right)^2=4\\log_2^2|a|$.\nChọn D.",
    "type": "multiple_choice",
    "options": [
      "A. $\\log_2^2 a^2=\\dfrac14\\log_2^2|a|$",
      "B. $\\log_2^2 a^2=4\\log_2^2 a$",
      "C. $\\log_2^2 a^2=\\log_2^2 a$",
      "D. $\\log_2^2 a^2=4\\log_2^2|a|$"
    ],
    "correctAnswer": "D"
  },
  {
    "id": 3,
    "content": "Trong không gian $Oxyz$, cho $\\vec a=(2;3;1)$, $\\vec b=(5;7;0)$, $\\vec c=(3;-2;4)$ và $\\vec d=(4;12;-3)$. Xét tính đúng/sai của các mệnh đề sau:",
    "explanation": "a) $\\vec a\\cdot\\vec c=2\\cdot3+3\\cdot(-2)+1\\cdot4=4$; $|\\vec a|=\\sqrt{4+9+1}=\\sqrt{14}$, $|\\vec c|=\\sqrt{9+4+16}=\\sqrt{29}$.\n$\\cos(\\vec a,\\vec c)=\\dfrac{\\vec a\\cdot\\vec c}{|\\vec a||\\vec c|}=\\dfrac{4}{\\sqrt{14}\\sqrt{29}}=\\dfrac{4}{\\sqrt{406}}$: đúng.\nb) $\\vec a+\\vec b=(7;10;1)$ và $\\vec d+\\vec c=(7;10;1)$; hai vectơ bằng nhau nên độ dài bằng nhau: đúng.\nKết luận: a) Đúng, b) Đúng.",
    "type": "true_false",
    "options": [],
    "propositions": [
      "$\\cos(\\vec a,\\vec c)=\\dfrac{4}{\\sqrt{406}}$",
      "$|\\vec a+\\vec b|=|\\vec d+\\vec c|$"
    ],
    "correctAnswer": {
      "0": "true",
      "1": "true"
    }
  },
  {
    "id": 4,
    "content": "Có bao nhiêu số tự nhiên có ba chữ số dạng $\\overline{abc}$ với $a,b,c\\in\\{0;1;2;3;4;5;6\\}$ sao cho $a&lt;b&lt;c$?",
    "explanation": "Vì $a&lt;b&lt;c$ nên mỗi bộ ba chữ số phân biệt chọn từ $\\{0;1;\\dots;6\\}$ cho đúng một số thỏa mãn, nhưng chữ số đầu $a$ phải khác $0$.\nChọn 3 chữ số từ $\\{1;2;3;4;5;6\\}$ rồi xếp tăng dần: $C_6^3=20$ số (khi đó $a\\ge1$ tự động).\nChọn B.",
    "type": "multiple_choice",
    "options": [
      "A. 30",
      "B. 20",
      "C. 40",
      "D. 120"
    ],
    "correctAnswer": "B"
  },
  {
    "id": 5,
    "content": "Số cách xếp $4$ bạn học sinh $A,B,C,D$ vào $4$ chiếc ghế ngồi theo hàng ngang (mỗi người ngồi một ghế) là",
    "explanation": "Xếp 4 bạn vào 4 ghế theo hàng ngang là một hoán vị của 4 phần tử: $4!=4\\cdot3\\cdot2\\cdot1=24$ cách.\nChọn D.",
    "type": "multiple_choice",
    "options": [
      "A. 4",
      "B. 8",
      "C. 16",
      "D. 24"
    ],
    "correctAnswer": "D"
  },
  {
    "id": 6,
    "content": "Thể tích của khối hộp chữ nhật có chiều rộng, chiều dài, chiều cao lần lượt là $3$; $4$; $5$ bằng [1].",
    "explanation": "Thể tích khối hộp chữ nhật bằng tích ba kích thước: $V=3\\cdot4\\cdot5=60$.\nÔ [1] điền $60$.",
    "type": "drag_drop",
    "choices": [
      "$20$",
      "$60$",
      "$40$",
      "$10$"
    ],
    "correctAnswer": [
      "$60$"
    ]
  },
  {
    "id": 7,
    "content": "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $a$ và $SA$ vuông góc với mặt phẳng đáy. Khoảng cách từ $C$ đến mặt phẳng $(SAB)$ bằng",
    "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 340 240\" width=\"340\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"90,45 90,195 235,195\" fill=\"rgba(37,99,235,.10)\" stroke=\"none\"/><polygon points=\"90,195 235,195 290,145 145,145\" fill=\"rgba(148,163,184,.12)\" stroke=\"none\"/><line x1=\"145\" y1=\"145\" x2=\"90\" y2=\"195\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"145\" y1=\"145\" x2=\"290\" y2=\"145\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"290\" y1=\"145\" x2=\"235\" y2=\"195\" stroke=\"#dc2626\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"90\" y1=\"195\" x2=\"235\" y2=\"195\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"90\" y1=\"45\" x2=\"90\" y2=\"195\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"90\" y1=\"45\" x2=\"235\" y2=\"195\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"90\" y1=\"45\" x2=\"290\" y2=\"145\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"90\" y1=\"45\" x2=\"145\" y2=\"145\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/><circle cx=\"90\" cy=\"195\" r=\"3\" fill=\"#1e293b\"/><circle cx=\"235\" cy=\"195\" r=\"3\" fill=\"#1e293b\"/><circle cx=\"290\" cy=\"145\" r=\"3\" fill=\"#1e293b\"/><circle cx=\"145\" cy=\"145\" r=\"3\" fill=\"#1e293b\"/><circle cx=\"90\" cy=\"45\" r=\"3\" fill=\"#1e293b\"/><text x=\"78\" y=\"41\" font-size=\"16\" fill=\"#1e293b\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">S</text><text x=\"78\" y=\"211\" font-size=\"16\" fill=\"#1e293b\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"239\" y=\"215\" font-size=\"16\" fill=\"#1e293b\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"304\" y=\"149\" font-size=\"16\" fill=\"#1e293b\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"141\" y=\"135\" font-size=\"16\" fill=\"#1e293b\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">D</text><text x=\"278\" y=\"174\" font-size=\"16\" fill=\"#dc2626\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">a</text><text x=\"150\" y=\"120\" font-size=\"14\" fill=\"#2563eb\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">(SAB)</text></svg></div>Đáy $ABCD$ là hình vuông nên $CB\\perp AB$. Lại có $SA\\perp(ABCD)$ nên $SA\\perp CB$.\nDo đó $CB\\perp(SAB)$ (vuông góc với hai đường thẳng cắt nhau $AB,SA$ trong mặt phẳng đó), vậy khoảng cách từ $C$ đến $(SAB)$ chính là $CB=a$.\nChọn C.",
    "type": "multiple_choice",
    "options": [
      "A. $2a$",
      "B. $a\\sqrt2$",
      "C. $a$",
      "D. $\\dfrac a2$"
    ],
    "correctAnswer": "C"
  },
  {
    "id": 8,
    "content": "Cho hình lập phương $ABCD.A'B'C'D'$. Khi đó góc giữa hai mặt phẳng $(ABCD)$ và $(ACC'A')$ bằng bao nhiêu?",
    "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 340 240\" width=\"340\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"75,200 272,148 272,16 75,68\" fill=\"rgba(37,99,235,.14)\" stroke=\"none\"/><polygon points=\"75,200 215,200 272,148 132,148\" fill=\"rgba(148,163,184,.10)\" stroke=\"none\"/><line x1=\"132\" y1=\"148\" x2=\"75\" y2=\"200\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"132\" y1=\"148\" x2=\"272\" y2=\"148\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"272\" y1=\"148\" x2=\"215\" y2=\"200\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"75\" y1=\"200\" x2=\"215\" y2=\"200\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"75\" y1=\"200\" x2=\"75\" y2=\"68\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"215\" y1=\"200\" x2=\"215\" y2=\"68\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"272\" y1=\"148\" x2=\"272\" y2=\"16\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"132\" y1=\"148\" x2=\"132\" y2=\"16\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"75\" y1=\"68\" x2=\"215\" y2=\"68\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"215\" y1=\"68\" x2=\"272\" y2=\"16\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"272\" y1=\"16\" x2=\"132\" y2=\"16\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"132\" y1=\"16\" x2=\"75\" y2=\"68\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"75\" y1=\"200\" x2=\"272\" y2=\"148\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><circle cx=\"75\" cy=\"200\" r=\"3\" fill=\"#1e293b\"/><circle cx=\"215\" cy=\"200\" r=\"3\" fill=\"#1e293b\"/><circle cx=\"272\" cy=\"148\" r=\"3\" fill=\"#1e293b\"/><circle cx=\"132\" cy=\"148\" r=\"3\" fill=\"#1e293b\"/><circle cx=\"75\" cy=\"68\" r=\"3\" fill=\"#1e293b\"/><circle cx=\"215\" cy=\"68\" r=\"3\" fill=\"#1e293b\"/><circle cx=\"272\" cy=\"16\" r=\"3\" fill=\"#1e293b\"/><circle cx=\"132\" cy=\"16\" r=\"3\" fill=\"#1e293b\"/><text x=\"63\" y=\"216\" font-size=\"16\" fill=\"#1e293b\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"219\" y=\"220\" font-size=\"16\" fill=\"#1e293b\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"286\" y=\"154\" font-size=\"16\" fill=\"#1e293b\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"118\" y=\"152\" font-size=\"16\" fill=\"#1e293b\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">D</text><text x=\"61\" y=\"72\" font-size=\"16\" fill=\"#1e293b\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">A'</text><text x=\"219\" y=\"60\" font-size=\"16\" fill=\"#1e293b\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">B'</text><text x=\"286\" y=\"20\" font-size=\"16\" fill=\"#1e293b\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">C'</text><text x=\"126\" y=\"8\" font-size=\"16\" fill=\"#1e293b\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">D'</text></svg></div>Cạnh bên $AA'$ vuông góc với mặt đáy $(ABCD)$ và $AA'$ nằm trong mặt phẳng $(ACC'A')$.\nMột mặt phẳng chứa một đường thẳng vuông góc với mặt phẳng kia thì hai mặt phẳng vuông góc với nhau, nên góc giữa $(ABCD)$ và $(ACC'A')$ bằng $90^\\circ$.\nChọn D.",
    "type": "multiple_choice",
    "options": [
      "A. $45^\\circ$",
      "B. $30^\\circ$",
      "C. $60^\\circ$",
      "D. $90^\\circ$"
    ],
    "correctAnswer": "D"
  },
  {
    "id": 9,
    "content": "Đạo hàm của hàm số $f(x)=\\ln x^2$ trên $\\mathbb R\\setminus\\{0\\}$ là?",
    "explanation": "$\\ln x^2=2\\ln|x|$ với $x\\ne0$, nên $f'(x)=2\\cdot\\dfrac{1}{x}=\\dfrac2x$ (vì $(\\ln|x|)'=\\dfrac1x$).\nChọn C.",
    "type": "multiple_choice",
    "options": [
      "A. $\\dfrac{2}{|x|}$",
      "B. $\\dfrac{1}{|x|}$",
      "C. $\\dfrac2x$",
      "D. $\\dfrac1x$"
    ],
    "correctAnswer": "C"
  },
  {
    "id": 10,
    "content": "Trong không gian $Oxyz$, cho mặt cầu $(S):x^2+y^2+z^2+2x-2z-7=0$. Đường kính của mặt cầu đã cho bằng",
    "explanation": "Viết lại: $(x+1)^2+y^2+(z-1)^2=7+1+1=9$.\nVậy mặt cầu có tâm $(-1;0;1)$, bán kính $R=3$, đường kính bằng $2R=6$.\nChọn D.",
    "type": "multiple_choice",
    "options": [
      "A. 3",
      "B. $\\sqrt{15}$",
      "C. $\\sqrt7$",
      "D. 6"
    ],
    "correctAnswer": "D"
  },
  {
    "id": 11,
    "content": "Hàm số $f(x)=e^{3x}$ có họ các nguyên hàm là",
    "explanation": "$\\int e^{3x}\\,dx=\\dfrac13e^{3x}+C$ vì đạo hàm của $\\dfrac13e^{3x}$ là $\\dfrac13\\cdot3e^{3x}=e^{3x}$.\nChọn C.",
    "type": "multiple_choice",
    "options": [
      "A. $3e^x+C$",
      "B. $3e^{3x}+C$",
      "C. $\\dfrac13e^{3x}+C$",
      "D. $\\dfrac13e^x+C$"
    ],
    "correctAnswer": "C"
  },
  {
    "id": 12,
    "content": "Một vườn thú ghi lại tuổi thọ (theo đơn vị năm) của $20$ con hổ và thu được kết quả như bảng dưới đây.<br><img src='file/tsa12-cau12.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Tứ phân vị thứ ba thuộc nhóm nào?",
    "explanation": "Bảng tần số: $[14;15)$: 1, $[15;16)$: 3, $[16;17)$: 8, $[17;18)$: 6, $[18;19)$: 2; tổng $n=20$.\nTần số tích lũy đến hết nhóm $[16;17)$ là $1+3+8=12$, đến hết nhóm $[17;18)$ là $18$.\nTứ phân vị thứ ba ứng với vị trí $\\dfrac{3n}{4}=15$, nằm trong khoảng tích lũy $12$ đến $18$, tức thuộc nhóm $[17;18)$.\nChọn B.",
    "type": "multiple_choice",
    "options": [
      "A. $[16;17)$",
      "B. $[17;18)$",
      "C. $[15;16)$",
      "D. $[18;19)$"
    ],
    "correctAnswer": "B"
  },
  {
    "id": 13,
    "content": "Hệ số góc của tiếp tuyến của đồ thị hàm số $y=\\dfrac{x-1}{x+1}$ tại giao điểm với trục tung bằng ..........",
    "explanation": "Giao điểm với trục tung ứng với $x=0$. Đạo hàm $y'=\\dfrac{(x+1)-(x-1)}{(x+1)^2}=\\dfrac{2}{(x+1)^2}$.\nHệ số góc tiếp tuyến tại $x=0$ là $y'(0)=2$.\nĐáp án điền: $2$.",
    "type": "fill_blank",
    "options": [],
    "correctAnswer": "2"
  },
  {
    "id": 14,
    "content": "Cho $F(x)$ là một nguyên hàm của hàm số $f(x)$ trên $[-1;3]$ và thỏa mãn $F(-1)=2$, $F(3)=\\dfrac{11}{2}$. Giá trị của $\\int_3^{-1}[2f(x)-x]\\,dx$ bằng",
    "explanation": "$\\int_3^{-1}[2f(x)-x]\\,dx=2\\int_3^{-1}f(x)\\,dx-\\int_3^{-1}x\\,dx$.\n$\\int_3^{-1}f(x)\\,dx=F(-1)-F(3)=2-\\dfrac{11}{2}=-\\dfrac72$ và $\\int_3^{-1}x\\,dx=\\left[\\dfrac{x^2}{2}\\right]_3^{-1}=\\dfrac12-\\dfrac92=-4$.\nVậy biểu thức bằng $2\\cdot\\left(-\\dfrac72\\right)-(-4)=-7+4=-3$.\nChọn D.",
    "type": "multiple_choice",
    "options": [
      "A. 3",
      "B. 11",
      "C. $\\dfrac{19}{2}$",
      "D. -3"
    ],
    "correctAnswer": "D"
  },
  {
    "id": 15,
    "content": "Cho hàm số $y=f(x)$ có bảng biến thiên như hình vẽ dưới đây.<br><img src='file/tsa12-cau15.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Hỏi đồ thị của hàm số đã cho có bao nhiêu đường tiệm cận?",
    "explanation": "Đọc bảng biến thiên (hàm chỉ xác định khi $x>-2$, và có giá trị tại $x=0$):\n- Khi $x\\to-2^+$ thì $y\\to-\\infty$: tiệm cận đứng $x=-2$.\n- Khi $x\\to0^-$ thì $y\\to+\\infty$ (còn $y(0)=1$): tiệm cận đứng $x=0$.\n- Khi $x\\to+\\infty$ thì $y\\to0$: tiệm cận ngang $y=0$.\nTổng cộng có 3 đường tiệm cận. Chọn B.",
    "type": "multiple_choice",
    "options": [
      "A. 1",
      "B. 3",
      "C. 4",
      "D. 2"
    ],
    "correctAnswer": "B"
  },
  {
    "id": 16,
    "content": "Cho hình hộp chữ nhật $ABCD.A'B'C'D'$. Khoảng cách giữa hai đường thẳng $BD$ và $A'C'$ là [1].",
    "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 340 240\" width=\"340\" height=\"240\" style=\"max-width:100%;height:auto\"><line x1=\"130\" y1=\"148\" x2=\"70\" y2=\"200\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"130\" y1=\"148\" x2=\"275\" y2=\"148\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"275\" y1=\"148\" x2=\"215\" y2=\"200\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"70\" y1=\"200\" x2=\"215\" y2=\"200\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"70\" y1=\"200\" x2=\"70\" y2=\"68\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"215\" y1=\"200\" x2=\"215\" y2=\"68\" stroke=\"#dc2626\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"275\" y1=\"148\" x2=\"275\" y2=\"16\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"130\" y1=\"148\" x2=\"130\" y2=\"16\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"70\" y1=\"68\" x2=\"215\" y2=\"68\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"215\" y1=\"68\" x2=\"275\" y2=\"16\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"275\" y1=\"16\" x2=\"130\" y2=\"16\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"130\" y1=\"16\" x2=\"70\" y2=\"68\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"215\" y1=\"200\" x2=\"130\" y2=\"148\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"70\" y1=\"68\" x2=\"275\" y2=\"16\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"172\" y1=\"174\" x2=\"172\" y2=\"42\" stroke=\"#dc2626\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-dasharray=\"6 4\"/><circle cx=\"70\" cy=\"200\" r=\"3\" fill=\"#1e293b\"/><circle cx=\"215\" cy=\"200\" r=\"3\" fill=\"#1e293b\"/><circle cx=\"275\" cy=\"148\" r=\"3\" fill=\"#1e293b\"/><circle cx=\"130\" cy=\"148\" r=\"3\" fill=\"#1e293b\"/><circle cx=\"70\" cy=\"68\" r=\"3\" fill=\"#1e293b\"/><circle cx=\"215\" cy=\"68\" r=\"3\" fill=\"#1e293b\"/><circle cx=\"275\" cy=\"16\" r=\"3\" fill=\"#1e293b\"/><circle cx=\"130\" cy=\"16\" r=\"3\" fill=\"#1e293b\"/><circle cx=\"172\" cy=\"174\" r=\"3\" fill=\"#1e293b\"/><circle cx=\"172\" cy=\"42\" r=\"3\" fill=\"#1e293b\"/><text x=\"58\" y=\"216\" font-size=\"16\" fill=\"#1e293b\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"219\" y=\"220\" font-size=\"16\" fill=\"#1e293b\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"289\" y=\"154\" font-size=\"16\" fill=\"#1e293b\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"116\" y=\"152\" font-size=\"16\" fill=\"#1e293b\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">D</text><text x=\"56\" y=\"72\" font-size=\"16\" fill=\"#1e293b\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">A'</text><text x=\"221\" y=\"60\" font-size=\"16\" fill=\"#1e293b\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">B'</text><text x=\"289\" y=\"20\" font-size=\"16\" fill=\"#1e293b\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">C'</text><text x=\"124\" y=\"8\" font-size=\"16\" fill=\"#1e293b\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">D'</text><text x=\"158\" y=\"188\" font-size=\"16\" fill=\"#dc2626\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">O</text><text x=\"188\" y=\"38\" font-size=\"16\" fill=\"#dc2626\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">O'</text></svg></div>Gọi $O,O'$ lần lượt là tâm hai đáy $ABCD$ và $A'B'C'D'$. Khi đó $O\\in BD$, $O'\\in A'C'$ và $OO'$ vuông góc với cả hai mặt đáy, nên $OO'$ vuông góc với cả $BD$ lẫn $A'C'$: đó là đoạn vuông góc chung của hai đường thẳng chéo nhau này.\nVậy khoảng cách giữa $BD$ và $A'C'$ bằng $OO'=BB'$.\nÔ [1] điền $BB'$.",
    "type": "drag_drop",
    "choices": [
      "$BB'$",
      "$BA'$",
      "$BD'$",
      "$BC'$"
    ],
    "correctAnswer": [
      "$BB'$"
    ]
  },
  {
    "id": 17,
    "content": "Trong không gian $Oxyz$, cho hai đường thẳng $d_1:\\dfrac{x-1}{2}=\\dfrac{y}{1}=\\dfrac{z+2}{-2}$, $d_2:\\dfrac{x+2}{-2}=\\dfrac{y-1}{-1}=\\dfrac{z}{2}$. Xét vị trí tương đối của hai đường thẳng đã cho.",
    "explanation": "Vectơ chỉ phương của $d_1$ là $\\vec u_1=(2;1;-2)$, của $d_2$ là $\\vec u_2=(-2;-1;2)=-\\vec u_1$: hai đường thẳng song song hoặc trùng nhau.\nĐiểm $(1;0;-2)\\in d_1$ có thuộc $d_2$ không? Từ $\\dfrac{x+2}{-2}=\\dfrac{1+2}{-2}=-\\dfrac32$ suy ra $y=1+\\dfrac32=\\dfrac52\\ne0$, nên điểm này không nằm trên $d_2$.\nVậy $d_1$ và $d_2$ song song (phân biệt). Chọn D.",
    "type": "multiple_choice",
    "options": [
      "A. Chéo nhau",
      "B. Trùng nhau",
      "C. Cắt nhau",
      "D. Song song"
    ],
    "correctAnswer": "D"
  },
  {
    "id": 18,
    "content": "Cho khối chóp $S.ABCD$ có đáy $ABCD$ là hình chữ nhật, $AB=a$, $AD=a\\sqrt3$, $SA$ vuông góc với mặt phẳng đáy và mặt phẳng $(SBC)$ tạo với đáy một góc $60^\\circ$. Tính thể tích $V$ của khối chóp $S.ABCD$.",
    "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 340 240\" width=\"340\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"85,42 235,200 292,148\" fill=\"rgba(37,99,235,.12)\" stroke=\"none\"/><polygon points=\"85,200 235,200 292,148 142,148\" fill=\"rgba(148,163,184,.10)\" stroke=\"none\"/><line x1=\"142\" y1=\"148\" x2=\"85\" y2=\"200\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"142\" y1=\"148\" x2=\"292\" y2=\"148\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"292\" y1=\"148\" x2=\"235\" y2=\"200\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"85\" y1=\"200\" x2=\"235\" y2=\"200\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"85\" y1=\"42\" x2=\"85\" y2=\"200\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"85\" y1=\"42\" x2=\"235\" y2=\"200\" stroke=\"#dc2626\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"85\" y1=\"42\" x2=\"292\" y2=\"148\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"85\" y1=\"42\" x2=\"142\" y2=\"148\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M 205 200 A 30 30 0 0 1 214 179\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2\"/><circle cx=\"85\" cy=\"200\" r=\"3\" fill=\"#1e293b\"/><circle cx=\"235\" cy=\"200\" r=\"3\" fill=\"#1e293b\"/><circle cx=\"292\" cy=\"148\" r=\"3\" fill=\"#1e293b\"/><circle cx=\"142\" cy=\"148\" r=\"3\" fill=\"#1e293b\"/><circle cx=\"85\" cy=\"42\" r=\"3\" fill=\"#1e293b\"/><text x=\"73\" y=\"38\" font-size=\"16\" fill=\"#1e293b\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">S</text><text x=\"73\" y=\"216\" font-size=\"16\" fill=\"#1e293b\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"241\" y=\"220\" font-size=\"16\" fill=\"#1e293b\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"306\" y=\"152\" font-size=\"16\" fill=\"#1e293b\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"138\" y=\"138\" font-size=\"16\" fill=\"#1e293b\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">D</text><text x=\"160\" y=\"218\" font-size=\"15\" fill=\"#334155\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">a</text><text x=\"74\" y=\"168\" font-size=\"15\" fill=\"#334155\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">a√3</text><text x=\"186\" y=\"190\" font-size=\"14\" fill=\"#dc2626\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">60°</text></svg></div>Vì $ABCD$ là hình chữ nhật nên $BC\\perp AB$; lại có $SA\\perp(ABCD)$ nên $BC\\perp SA$. Do đó $BC\\perp(SAB)$, suy ra $BC\\perp SB$.\nVậy góc giữa $(SBC)$ và mặt đáy là góc giữa $SB$ và $AB$, tức $\\widehat{SBA}=60^\\circ$.\nTrong tam giác vuông $SAB$: $SA=AB\\tan60^\\circ=a\\sqrt3$.\nThể tích: $V=\\dfrac13\\cdot SA\\cdot S_{ABCD}=\\dfrac13\\cdot a\\sqrt3\\cdot a\\cdot a\\sqrt3=a^3$.\nChọn B.",
    "type": "multiple_choice",
    "options": [
      "A. $V=3a^3$",
      "B. $V=a^3$",
      "C. $V=\\dfrac{a^3}{3}$",
      "D. $V=\\dfrac{\\sqrt3a^3}{3}$"
    ],
    "correctAnswer": "B"
  },
  {
    "id": 19,
    "content": "Trong không gian $Oxyz$, cho ba điểm $A(1;0;0)$, $B(0;2;0)$, $C(0;0;3)$. Phương trình mặt phẳng $(ABC)$ là",
    "explanation": "Ba điểm $A,B,C$ nằm trên ba trục tọa độ tại các khoảng cách $1,2,3$ nên mặt phẳng $(ABC)$ có phương trình đoạn chắn $\\dfrac x1+\\dfrac y2+\\dfrac z3=1$.\nChọn B.",
    "type": "multiple_choice",
    "options": [
      "A. $\\dfrac x1+\\dfrac y2+\\dfrac z3=0$",
      "B. $\\dfrac x1+\\dfrac y2+\\dfrac z3=1$",
      "C. $\\dfrac x1+\\dfrac y3+\\dfrac z2=0$",
      "D. $y=0$"
    ],
    "correctAnswer": "B"
  },
  {
    "id": 20,
    "content": "Trong không gian $Oxyz$, cho đường thẳng $d$ có phương trình $\\dfrac{x-1}{2}=\\dfrac{y-1}{-2}=\\dfrac{1-z}{-1}$. Khi đó một véc-tơ chỉ phương của đường thẳng $d$ là",
    "explanation": "Chú ý $\\dfrac{1-z}{-1}=\\dfrac{z-1}{1}$, nên phương trình viết lại là $\\dfrac{x-1}{2}=\\dfrac{y-1}{-2}=\\dfrac{z-1}{1}$.\nMột vectơ chỉ phương là $\\vec u=(2;-2;1)$. Chọn D.",
    "type": "multiple_choice",
    "options": [
      "A. $\\vec u=(2;-2;-1)$",
      "B. $\\vec u=(2;2;-1)$",
      "C. $\\vec u=(-2;-2;-1)$",
      "D. $\\vec u=(2;-2;1)$"
    ],
    "correctAnswer": "D"
  },
  {
    "id": 21,
    "content": "Một tổ học sinh gồm có $5$ học sinh nữ và $7$ học sinh nam, chọn ngẫu nhiên $2$ học sinh. Tính xác suất để $2$ học sinh được chọn có cả học sinh nam và học sinh nữ?",
    "explanation": "Số cách chọn 2 học sinh từ 12 học sinh: $C_{12}^2=66$.\nSố cách chọn 1 nam và 1 nữ: $7\\cdot5=35$.\nXác suất cần tìm: $\\dfrac{35}{66}$. Chọn B.",
    "type": "multiple_choice",
    "options": [
      "A. $\\dfrac16$",
      "B. $\\dfrac{35}{66}$",
      "C. $\\dfrac13$",
      "D. $\\dfrac{3}{55}$"
    ],
    "correctAnswer": "B"
  },
  {
    "id": 22,
    "content": "Tập giá trị của hàm số $y=\\log_3(-x^2+8x-7)$ có chứa [1] số nguyên dương.",
    "explanation": "Đặt $t=-x^2+8x-7=-(x-4)^2+9$. Điều kiện xác định $t>0$ và $t\\le9$ (đạt $9$ tại $x=4$), nên $0&lt;t\\le9$.\nKhi đó $y=\\log_3 t\\le\\log_3 9=2$ và $y$ nhận mọi giá trị $\\le2$; tập giá trị là $(-\\infty;2]$.\nCác số nguyên dương trong tập này là $1,2$: có 2 số. Ô [1] điền $2$.",
    "type": "drag_drop",
    "choices": [
      "$2$",
      "$5$",
      "$8$",
      "$4$"
    ],
    "correctAnswer": [
      "$2$"
    ]
  },
  {
    "id": 23,
    "content": "Cho hàm số $y=\\dfrac{(a-1)x+b}{(c-1)x+d}$, $d<0$ có đồ thị như hình vẽ bên. Khẳng định nào dưới đây là đúng?<br><img src='file/tsa12-cau23.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>",
    "explanation": "Từ đồ thị: tiệm cận đứng nằm bên phải trục tung, tiệm cận ngang nằm trên trục hoành, và đồ thị cắt trục tung tại điểm có tung độ âm.\nTiệm cận đứng: $x=-\\dfrac{d}{c-1}>0$; vì $d<0$ nên $c-1>0$, tức $c>1$.\nTiệm cận ngang: $y=\\dfrac{a-1}{c-1}>0$; vì $c>1$ nên $a>1$.\nGiao với trục tung: $y=\\dfrac bd<0$; vì $d<0$ nên $b>0$.\nVậy $a>1,\\ b>0,\\ c>1$. Chọn A.",
    "type": "multiple_choice",
    "options": [
      "A. $a>1,\\ b>0,\\ c>1$",
      "B. $a>1,\\ b>0,\\ c<1$",
      "C. $a<1,\\ b>0,\\ c<1$",
      "D. $a>1,\\ b<0,\\ c>1$"
    ],
    "correctAnswer": "A"
  },
  {
    "id": 24,
    "content": "Nếu $\\sin x+\\cos x=\\dfrac12$ thì $\\sin 2x$ bằng",
    "explanation": "Bình phương hai vế: $(\\sin x+\\cos x)^2=\\sin^2x+\\cos^2x+2\\sin x\\cos x=1+\\sin2x=\\dfrac14$.\nVậy $\\sin2x=\\dfrac14-1=-\\dfrac34$. Chọn D.",
    "type": "multiple_choice",
    "options": [
      "A. $\\dfrac34$",
      "B. $\\dfrac{\\sqrt2}{2}$",
      "C. $\\dfrac38$",
      "D. $-\\dfrac34$"
    ],
    "correctAnswer": "D"
  },
  {
    "id": 25,
    "content": "Tập xác định của hàm số $y=x^{-6}$ là",
    "explanation": "Số mũ $-6$ là số nguyên âm nên $x^{-6}=\\dfrac{1}{x^6}$ xác định khi $x\\ne0$.\nTập xác định là $\\mathbb R\\setminus\\{0\\}$. Chọn B.",
    "type": "multiple_choice",
    "options": [
      "A. $\\mathbb R$",
      "B. $\\mathbb R\\setminus\\{0\\}$",
      "C. $(0;+\\infty)$",
      "D. $(2;+\\infty)$"
    ],
    "correctAnswer": "B"
  },
  {
    "id": 26,
    "content": "Có bao nhiêu giá trị nguyên của tham số $m$ để $2^{x^2+3}=9-m^2$ có nghiệm?",
    "explanation": "Vì $x^2+3\\ge3$ nên $2^{x^2+3}\\ge2^3=8$, và mọi giá trị $\\ge8$ đều đạt được.\nPhương trình có nghiệm khi và chỉ khi $9-m^2\\ge8$, tức $m^2\\le1$, hay $-1\\le m\\le1$.\nCác giá trị nguyên: $m\\in\\{-1;0;1\\}$, có 3 giá trị. Chọn D.",
    "type": "multiple_choice",
    "options": [
      "A. 1",
      "B. 7",
      "C. 5",
      "D. 3"
    ],
    "correctAnswer": "D"
  },
  {
    "id": 27,
    "content": "Saitama ở vị trí $A$ trên một lưới $4\\times4$ muốn di chuyển tới vị trí $B$; Saitama chỉ có thể di chuyển giữa các điểm kề nhau được nối bởi các đoạn thẳng. Tuy nhiên, Tatsumaki chặn hai trong số chín ô vuông để ngăn Saitama tới $B$ (Saitama không thể đi qua các đỉnh của những ô vuông mà Tatsumaki đã chọn). Khi đó số cách để Tatsumaki chặn hai ô vuông mà Saitama vẫn có thể đi từ $A$ tới $B$ là (hình bên là một ví dụ minh họa về một cách chặn hai ô vuông) ......<br><img src='file/tsa12-cau27.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>",
    "explanation": "Lưới có $4\\times4$ điểm, $A$ ở góc dưới-trái, $B$ ở góc trên-phải; chặn một ô vuông là xóa 4 đỉnh của ô đó. Đếm các cặp ô chặn mà vẫn còn đường đi từ $A$ tới $B$.\nHai ô góc chứa $A$ và chứa $B$ không được chọn (chọn là mất điểm đầu/cuối). Còn lại 7 ô: ô trung tâm, ba ô phía trên-trái (ô sát cạnh trái, ô góc trên-trái, ô sát cạnh trên) và ba ô phía dưới-phải (ô sát cạnh dưới, ô góc dưới-phải, ô sát cạnh phải).\n- Nếu một ô chặn là ô trung tâm: ô còn lại chỉ chắn được tối đa một trong hai đường biên (đường dưới-phải hoặc đường trái-trên), đường biên còn lại vẫn thông. Có 6 cách.\n- Nếu hai ô cùng thuộc một phía (cùng phía trên-trái hoặc cùng phía dưới-phải): đường biên phía đối diện vẫn nguyên vẹn nên đi được. Có $2\\cdot C_3^2=6$ cách.\n- Nếu hai ô thuộc hai phía khác nhau: các đỉnh bị xóa tạo thành một hàng rào nối cạnh trên/trái với cạnh dưới/phải, cắt đứt mọi đường từ $A$ tới $B$ (kiểm tra trực tiếp 9 cặp, dùng đối xứng của lưới để rút gọn).\nVậy số cách chặn mà Saitama vẫn đi được là $6+6=12$.\nĐáp án điền: $12$.",
    "type": "fill_blank",
    "options": [],
    "correctAnswer": "12"
  },
  {
    "id": 28,
    "content": "Cho hàm số $f(x)$ thỏa mãn điều kiện $f(x)=\\dfrac{12}{7}x^2-2x\\int_1^2f(t)\\,dt+\\left(\\int_1^2f(t)\\,dt\\right)^2$. Khi đó giá trị của $10\\int_1^2f(x)\\,dx$ bằng [1].",
    "explanation": "Đặt $I=\\int_1^2f(t)\\,dt$ (một hằng số). Khi đó $f(x)=\\dfrac{12}{7}x^2-2Ix+I^2$.\nLấy tích phân hai vế từ $1$ đến $2$: $I=\\dfrac{12}{7}\\cdot\\dfrac{2^3-1^3}{3}-2I\\cdot\\dfrac{2^2-1^2}{2}+I^2=4-3I+I^2$.\nVậy $I^2-4I+4=0$, tức $(I-2)^2=0$, nên $I=2$ và $10I=20$.\nÔ [1] điền $20$.",
    "type": "drag_drop",
    "choices": [
      "$20$",
      "$40$",
      "$30$",
      "$10$"
    ],
    "correctAnswer": [
      "$20$"
    ]
  },
  {
    "id": 29,
    "content": "Số hoán vị $a_1,a_2,a_3,\\dots,a_{10}$ của các số $1,2,3,\\dots,10$ để $\\sqrt{a_1a_2a_3}$, $\\sqrt{a_4a_5a_6}$, $\\sqrt{a_7a_8a_9}$ đều là các số nguyên bằng ..........",
    "explanation": "Tích ba số là số chính phương khi và chỉ khi mọi thừa số nguyên tố xuất hiện với số mũ chẵn. Xét tính chẵn lẻ của số mũ các nguyên tố $2,3,5$ (số $7$ chỉ xuất hiện ở chính số $7$).\nVì không số nào khác chứa thừa số $7$, số $7$ không thể nằm trong ba bộ ba, nên $a_{10}=7$.\nSố $5$ và $10=2\\cdot5$ phải cùng một bộ ba để khử thừa số $5$; số thứ ba phải có đúng một thừa số $2$ (và không có $3,5$), tức là $2$ hoặc $8$.\nSố $3$ phải đi cùng $6=2\\cdot3$ để khử thừa số $3$; số thứ ba cũng phải là $2$ hoặc $8$.\nVậy chỉ có hai cách chia thành ba bộ ba: $\\{(2,5,10),(3,6,8),(1,4,9)\\}$ và $\\{(5,8,10),(2,3,6),(1,4,9)\\}$ (kiểm tra: các tích là $100,144,36$ và $400,36,36$, đều là số chính phương).\nVới mỗi cách chia: xếp ba bộ ba vào ba vị trí $(a_1a_2a_3),(a_4a_5a_6),(a_7a_8a_9)$ có $3!$ cách, trong mỗi bộ ba có $3!$ cách xếp. Tổng số hoán vị: $2\\cdot3!\\cdot(3!)^3=2\\cdot6\\cdot216=2592$.\nĐáp án điền: $2592$.",
    "type": "fill_blank",
    "options": [],
    "correctAnswer": "2592"
  },
  {
    "id": 30,
    "content": "Cho đồ thị hàm số $y=f(x)$ và hai điểm phân biệt $P$ và $Q$ như hình vẽ. Giả sử hàm số $F(x)$ thỏa mãn $F'(x)=f(x)$.<br><img src='file/tsa12-cau30.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Xét tính đúng/sai của các mệnh đề sau:",
    "explanation": "Từ đồ thị: trên $[a,b]$, $f(x)>0$, $f$ giảm và đồ thị $y=f(x)$ nằm dưới đoạn thẳng $PQ$ (hàm lồi), với $P(a;f(a))$, $Q(b;f(b))$.\na) $F'(x)=f(x)>0$ trên $[a,b]$ nên $F$ đồng biến trên $[a,b]$: đúng.\nb) $F(b)-F(a)=\\int_a^bf(x)\\,dx>0$ và $b-a>0$ nên $\\dfrac{F(b)-F(a)}{b-a}>0$: đúng.\nc) Diện tích dưới đồ thị $f$ trên $[a,b]$ không vượt quá diện tích hình thang dưới đoạn $PQ$: $\\int_a^bf(x)\\,dx\\le\\dfrac{(b-a)(f(a)+f(b))}{2}$. Trừ hai vế cho $(b-a)f(b)$ được $\\int_a^b(f(x)-f(b))\\,dx\\le\\dfrac{(b-a)(f(a)-f(b))}{2}$: đúng.\nKết luận: a) Đúng, b) Đúng, c) Đúng.",
    "type": "true_false",
    "options": [],
    "propositions": [
      "$F(x)$ đồng biến trên đoạn $[a,b]$",
      "$\\dfrac{F(b)-F(a)}{b-a}>0$",
      "$\\int_a^b(f(x)-f(b))\\,dx\\le\\dfrac{(b-a)(f(a)-f(b))}{2}$"
    ],
    "correctAnswer": {
      "0": "true",
      "1": "true",
      "2": "true"
    }
  },
  {
    "id": 31,
    "content": "Cho $0^\\circ<\\alpha<90^\\circ$, biết rằng $\\log_{\\sin\\alpha}\\cos\\alpha$, $\\log_{\\cos\\alpha}\\tan\\alpha$, $\\log_{\\tan\\alpha}\\sin\\alpha$ lập thành một cấp số nhân theo thứ tự, giá trị của $\\sin\\alpha$ có thể viết được dưới dạng $\\dfrac{\\sqrt a-b}{c}$ với $a,b,c$ là các số nguyên dương và $c$ là số nguyên tố. Giá trị của $a+b+c$ bằng ..........",
    "explanation": "Đặt $s=\\sin\\alpha$, $c=\\cos\\alpha$ ($0&lt;s,c&lt;1$), $\\tan\\alpha=\\dfrac sc$.\nBa số $\\log_s c$, $\\log_c\\dfrac sc$, $\\log_{s/c}s$ lập thành cấp số nhân nên số giữa bình phương bằng tích hai số còn lại.\nĐổi sang logarit tự nhiên, đặt $u=\\ln s<0$, $v=\\ln c<0$: ba số là $\\dfrac vu$, $\\dfrac{u-v}{v}$, $\\dfrac{u}{u-v}$.\nĐặt $w=\\dfrac{u-v}{v}$; tích số đầu và số cuối là $\\dfrac{v}{u-v}=\\dfrac1w$. Điều kiện cấp số nhân: $w^2=\\dfrac1w$, tức $w^3=1$, nên $w=1$.\nVậy $u-v=v$, tức $u=2v$, hay $\\ln\\sin\\alpha=2\\ln\\cos\\alpha$, suy ra $\\sin\\alpha=\\cos^2\\alpha=1-\\sin^2\\alpha$.\nGiải $\\sin^2\\alpha+\\sin\\alpha-1=0$ với $\\sin\\alpha>0$: $\\sin\\alpha=\\dfrac{\\sqrt5-1}{2}$.\nVậy $a=5$, $b=1$, $c=2$ và $a+b+c=8$. Đáp án điền: $8$.",
    "type": "fill_blank",
    "options": [],
    "correctAnswer": "8"
  },
  {
    "id": 32,
    "content": "Cho dãy số thực $x_1,x_2,\\dots,x_{2026}$ thỏa mãn $x_1+x_2=1$, $x_2+x_3=2$, $\\dots$, $x_{2025}+x_{2026}=2025$. Biết rằng $x_1+x_{499}+x_{999}+x_{1501}=222$, giá trị của $x_{2026}$ bằng ..........",
    "explanation": "Ta có $x_i+x_{i+1}=i$ với $i=1,\\dots,2025$. Trừ hai đẳng thức liên tiếp: $x_{i+2}-x_i=(i+1)-i=1$.\nVậy các số hạng chỉ số lẻ lập thành cấp số cộng công sai $1$: $x_{2k+1}=x_1+k$.\nTừ đó $x_{499}=x_1+249$, $x_{999}=x_1+499$, $x_{1501}=x_1+750$.\nĐiều kiện $x_1+x_{499}+x_{999}+x_{1501}=222$ cho $4x_1+1498=222$, nên $x_1=-319$ và $x_2=1-x_1=320$.\nCác số hạng chỉ số chẵn cũng có công sai $1$ theo bước hai: $x_{2026}=x_2+1012=320+1012=1332$.\nĐáp án điền: $1332$.",
    "type": "fill_blank",
    "options": [],
    "correctAnswer": "1332"
  },
  {
    "id": 33,
    "content": "Trên mặt phẳng tọa độ cho hình vuông $ABCD$ với các đỉnh $A(1,0)$, $B(3,0)$, $C(3,2)$, $D(1,2)$. Xét một hình vuông khác có độ dài mỗi cạnh bằng $2$, sao cho giao điểm của hai đường chéo của hình vuông này nằm trên đường tròn $x^2+y^2=1$. Diện tích lớn nhất của phần giao nhau bên trong của hai hình vuông là [1] (biết tất cả các cạnh của các hình vuông đều song song với trục $Ox$ hoặc trục $Oy$).<br><img src='file/tsa12-cau33.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>",
    "explanation": "Gọi tâm hình vuông thứ hai là $(u;v)$ với $u^2+v^2=1$; hình vuông này là $[u-1;u+1]\\times[v-1;v+1]$, còn hình vuông $ABCD$ là $[1;3]\\times[0;2]$.\nVì $-1\\le u,v\\le1$ nên phần giao có chiều rộng $(u+1)-1=u$ (nếu $u>0$, ngược lại diện tích bằng $0$) và chiều cao $(v+1)-0=v+1$.\nDiện tích giao là $u(v+1)$ với $u=\\sqrt{1-v^2}$. Bình phương: $u^2(v+1)^2=(1-v)(v+1)^3$.\nTheo bất đẳng thức AM-GM, $(1-v)(v+1)^3=27(1-v)\\cdot\\dfrac{v+1}{3}\\cdot\\dfrac{v+1}{3}\\cdot\\dfrac{v+1}{3}\\le27\\left(\\dfrac{(1-v)+(v+1)}{4}\\right)^4=27\\cdot\\dfrac{1}{16}$, đạt khi $1-v=\\dfrac{v+1}{3}$, tức $v=\\dfrac12$, $u=\\dfrac{\\sqrt3}{2}$.\nDiện tích lớn nhất là $\\dfrac{\\sqrt3}{2}\\cdot\\dfrac32=\\dfrac{3\\sqrt3}{4}$.\nÔ [1] điền $\\dfrac{3\\sqrt3}{4}$.",
    "type": "drag_drop",
    "choices": [
      "$\\dfrac{1+\\sqrt2}{2}$",
      "$\\dfrac{2+\\sqrt2}{2}$",
      "$\\dfrac{3\\sqrt3}{4}$",
      "$\\dfrac{5\\sqrt2}{4}$"
    ],
    "correctAnswer": [
      "$\\dfrac{3\\sqrt3}{4}$"
    ]
  },
  {
    "id": 34,
    "content": "Thiết diện giữa một mặt phẳng và một hình lập phương là một ngũ giác lồi $ABCDE$ thỏa mãn $AB=BC=10$, $CD=AE=8$, $DE=\\dfrac{9\\sqrt2}{5}$. Diện tích toàn phần của hình lập phương là?<br><img src='file/tsa12-cau34.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>",
    "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 340 235\" width=\"340\" height=\"235\" style=\"max-width:100%;height:auto\"><line x1=\"70\" y1=\"190\" x2=\"250\" y2=\"190\" stroke=\"#cbd5e1\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"250\" y1=\"190\" x2=\"300\" y2=\"140\" stroke=\"#cbd5e1\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"300\" y1=\"140\" x2=\"120\" y2=\"140\" stroke=\"#cbd5e1\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"120\" y1=\"140\" x2=\"70\" y2=\"190\" stroke=\"#cbd5e1\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"70\" y1=\"60\" x2=\"250\" y2=\"60\" stroke=\"#cbd5e1\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"250\" y1=\"60\" x2=\"300\" y2=\"10\" stroke=\"#cbd5e1\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"300\" y1=\"10\" x2=\"120\" y2=\"10\" stroke=\"#cbd5e1\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"120\" y1=\"10\" x2=\"70\" y2=\"60\" stroke=\"#cbd5e1\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"70\" y1=\"190\" x2=\"70\" y2=\"60\" stroke=\"#cbd5e1\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"250\" y1=\"190\" x2=\"250\" y2=\"60\" stroke=\"#cbd5e1\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"300\" y1=\"140\" x2=\"300\" y2=\"10\" stroke=\"#cbd5e1\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"120\" y1=\"140\" x2=\"120\" y2=\"10\" stroke=\"#cbd5e1\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><polygon points=\"55,120 130,35 285,95 235,185 105,205\" fill=\"rgba(219,39,119,.14)\" stroke=\"none\"/><line x1=\"55\" y1=\"120\" x2=\"130\" y2=\"35\" stroke=\"#db2777\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"130\" y1=\"35\" x2=\"285\" y2=\"95\" stroke=\"#db2777\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"285\" y1=\"95\" x2=\"235\" y2=\"185\" stroke=\"#db2777\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"235\" y1=\"185\" x2=\"105\" y2=\"205\" stroke=\"#db2777\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"105\" y1=\"205\" x2=\"55\" y2=\"120\" stroke=\"#db2777\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><circle cx=\"55\" cy=\"120\" r=\"3\" fill=\"#db2777\"/><circle cx=\"130\" cy=\"35\" r=\"3\" fill=\"#db2777\"/><circle cx=\"285\" cy=\"95\" r=\"3\" fill=\"#db2777\"/><circle cx=\"235\" cy=\"185\" r=\"3\" fill=\"#db2777\"/><circle cx=\"105\" cy=\"205\" r=\"3\" fill=\"#db2777\"/><text x=\"41\" y=\"124\" font-size=\"16\" fill=\"#1e293b\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">A</text><text x=\"130\" y=\"25\" font-size=\"16\" fill=\"#1e293b\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">B</text><text x=\"299\" y=\"99\" font-size=\"16\" fill=\"#1e293b\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">C</text><text x=\"245\" y=\"201\" font-size=\"16\" fill=\"#1e293b\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">D</text><text x=\"99\" y=\"225\" font-size=\"16\" fill=\"#1e293b\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">E</text><text x=\"66\" y=\"72\" font-size=\"14\" fill=\"#db2777\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">10</text><text x=\"208\" y=\"47\" font-size=\"14\" fill=\"#db2777\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">10</text><text x=\"288\" y=\"142\" font-size=\"14\" fill=\"#db2777\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">8</text><text x=\"170\" y=\"220\" font-size=\"14\" fill=\"#db2777\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">9√2/5</text><text x=\"56\" y=\"172\" font-size=\"14\" fill=\"#db2777\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">8</text></svg></div>Mỗi cạnh của ngũ giác thiết diện nằm trên một mặt của hình lập phương; hai mặt đối diện song song nên các cạnh nằm trên chúng song song với nhau. Từ hình vẽ, $AB\\parallel CD$ và $BC\\parallel AE$, còn $DE$ nằm trên mặt còn lại.\nĐặt cạnh hình lập phương là $s$ và đặt hình lập phương là $[0;s]^3$ sao cho $AB$ nằm trên mặt $x=0$, $CD$ trên mặt $x=s$, $BC$ trên mặt $z=0$, $AE$ trên mặt $z=s$, $DE$ trên mặt $y=0$. Khi đó có thể viết $A=(0;a;s)$, $B=(0;b;0)$, $C=(s;c;0)$, $D=(s;0;d)$, $E=(e;0;s)$ với $0<a,b,c,d,e<s$.\nVì $CD\\parallel AB$, $AE\\parallel BC$ và $\\dfrac{CD}{AB}=\\dfrac{AE}{BC}=\\dfrac{8}{10}=\\dfrac45$, so sánh các thành phần tọa độ cho $d=\\dfrac45s$, $e=\\dfrac45s$ (đồng thời $c=a$ và $b=\\dfrac94a$; với $s=9$ ở dưới, $AB=10$ cho $a=\\dfrac{4\\sqrt{19}}5$, $b=\\dfrac{9\\sqrt{19}}5$, đều nằm trong $(0;9)$ nên thiết diện thật sự tồn tại).\nVậy $\\overrightarrow{DE}=(e-s;0;s-d)=\\left(-\\dfrac s5;0;\\dfrac s5\\right)$, nên $DE=\\dfrac{s\\sqrt2}{5}$. Theo giả thiết $DE=\\dfrac{9\\sqrt2}{5}$ nên $s=9$.\nDiện tích toàn phần: $6s^2=6\\cdot 81=486$. Chọn B.",
    "type": "multiple_choice",
    "options": [
      "A. 625",
      "B. 486",
      "C. 729",
      "D. 512"
    ],
    "correctAnswer": "B"
  },
  {
    "id": 35,
    "content": "Cho một hình bát diện $SMNPQR$ có các đỉnh là tâm các mặt của một hình hộp chữ nhật có kích thước được mô tả như hình vẽ dưới đây. Gọi thể tích của khối bát diện $SMNPQR$ là $V_1$; thể tích của khối tròn xoay thu được khi ta quay khối bát diện $SMNPQR$ quanh $MP$ là $V_2$. Khi đó<br><img src='file/tsa12-cau35.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>1) $V_1$ bằng [1];<br>2) $V_2$ bằng [2].",
    "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 340 248\" width=\"340\" height=\"248\" style=\"max-width:100%;height:auto\"><line x1=\"118\" y1=\"84\" x2=\"38\" y2=\"122\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"118\" y1=\"84\" x2=\"170\" y2=\"22\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"118\" y1=\"84\" x2=\"302\" y2=\"122\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"118\" y1=\"84\" x2=\"170\" y2=\"222\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"38\" y1=\"122\" x2=\"170\" y2=\"22\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"170\" y1=\"22\" x2=\"302\" y2=\"122\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"302\" y1=\"122\" x2=\"170\" y2=\"222\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"170\" y1=\"222\" x2=\"38\" y2=\"122\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"222\" y1=\"160\" x2=\"38\" y2=\"122\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"222\" y1=\"160\" x2=\"170\" y2=\"22\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"222\" y1=\"160\" x2=\"302\" y2=\"122\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"222\" y1=\"160\" x2=\"170\" y2=\"222\" stroke=\"#334155\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"38\" y1=\"122\" x2=\"302\" y2=\"122\" stroke=\"#2563eb\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-dasharray=\"6 4\"/><line x1=\"170\" y1=\"22\" x2=\"170\" y2=\"222\" stroke=\"#2563eb\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-dasharray=\"6 4\"/><line x1=\"118\" y1=\"84\" x2=\"222\" y2=\"160\" stroke=\"#dc2626\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"38\" cy=\"122\" r=\"3\" fill=\"#1e293b\"/><circle cx=\"302\" cy=\"122\" r=\"3\" fill=\"#1e293b\"/><circle cx=\"170\" cy=\"22\" r=\"3\" fill=\"#1e293b\"/><circle cx=\"170\" cy=\"222\" r=\"3\" fill=\"#1e293b\"/><circle cx=\"118\" cy=\"84\" r=\"3\" fill=\"#1e293b\"/><circle cx=\"222\" cy=\"160\" r=\"3\" fill=\"#1e293b\"/><text x=\"24\" y=\"126\" font-size=\"16\" fill=\"#1e293b\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">N</text><text x=\"316\" y=\"126\" font-size=\"16\" fill=\"#1e293b\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">Q</text><text x=\"170\" y=\"12\" font-size=\"16\" fill=\"#1e293b\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">R</text><text x=\"170\" y=\"242\" font-size=\"16\" fill=\"#1e293b\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">S</text><text x=\"104\" y=\"78\" font-size=\"16\" fill=\"#1e293b\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">M</text><text x=\"236\" y=\"174\" font-size=\"16\" fill=\"#1e293b\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">P</text><text x=\"170\" y=\"112\" font-size=\"14\" fill=\"#2563eb\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">8</text><text x=\"192\" y=\"70\" font-size=\"14\" fill=\"#2563eb\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">6</text><text x=\"222\" y=\"104\" font-size=\"13\" fill=\"#dc2626\" text-anchor=\"middle\" font-family=\"serif\" font-style=\"italic\">MP = 8</text></svg></div>Hình hộp có kích thước $8\\times8\\times6$ cm nên các cặp đỉnh đối diện của bát diện cách nhau: $NQ=8$, $MP=8$, $RS=6$ (ba đường chéo đôi một vuông góc, cắt nhau tại tâm hộp).\n1) Chia bát diện bởi mặt phẳng $(NQRS)$ thành hai hình chóp có đáy là hình thoi $NQRS$ với hai đường chéo $8$ và $6$, diện tích đáy $\\dfrac{8\\cdot6}{2}=24$; chiều cao mỗi hình chóp là $\\dfrac{MP}{2}=4$.\n$V_1=2\\cdot\\dfrac13\\cdot24\\cdot4=64$.\n2) Quay quanh $MP$: đặt trục $MP$ là trục $y$, tâm tại gốc; bát diện là $\\dfrac{|x|}{4}+\\dfrac{|y|}{4}+\\dfrac{|z|}{3}\\le1$. Tại vị trí $y$, thiết diện vuông góc với $MP$ là hình thoi $\\dfrac{|x|}{4}+\\dfrac{|z|}{3}\\le1-\\dfrac{|y|}{4}$, điểm xa trục nhất là đỉnh $(\\pm(4-|y|);0)$ nên bán kính quay là $r(y)=4-|y|$.\nVậy khối tròn xoay gồm hai khối nón chung đáy bán kính $4$, chiều cao $4$: $V_2=2\\cdot\\dfrac13\\pi\\cdot4^2\\cdot4=\\dfrac{128\\pi}{3}$.\nÔ [1] điền $64$; ô [2] điền $\\dfrac{128\\pi}{3}$.",
    "type": "drag_drop",
    "choices": [
      "$64$",
      "$128$",
      "$\\dfrac{128\\pi}{3}$",
      "$\\dfrac{124\\pi}{3}$"
    ],
    "correctAnswer": [
      "$64$",
      "$\\dfrac{128\\pi}{3}$"
    ]
  },
  {
    "id": 36,
    "content": "Cho hàm bậc ba $f(x)=x^3+ax^2+bx+c$ và hàm số $g(x)$ xác định trên $\\mathbb R$ thỏa mãn $(x-1)g(x)=|f(x)|$. Biết rằng hàm số $g(x)$ liên tục tại $x=1$ và $g(3)=0$. Khi đó $f(4)$ bằng ..........",
    "explanation": "Tại $x=3$: $(3-1)g(3)=|f(3)|$ và $g(3)=0$ nên $f(3)=0$.\nVới $x\\ne1$, $g(x)=\\dfrac{|f(x)|}{x-1}$. Vì $g$ liên tục tại $x=1$ nên giới hạn của $g(x)$ khi $x\\to1$ hữu hạn, buộc $f(1)=0$; hơn nữa $g(x)\\ge0$ khi $x>1$ và $g(x)\\le0$ khi $x<1$, nên giới hạn hai phía bằng nhau chỉ khi giới hạn đó bằng $0$, tức $\\dfrac{|f(x)|}{|x-1|}\\to0$, suy ra $f'(1)=0$.\nVậy $(x-1)^2$ là thừa số của $f$. Vì $f$ là đa thức bậc ba hệ số cao nhất bằng $1$ và $f(3)=0$ nên $f(x)=(x-1)^2(x-3)$.\nDo đó $f(4)=(4-1)^2(4-3)=9$. Đáp án điền: $9$.",
    "type": "fill_blank",
    "options": [],
    "correctAnswer": "9"
  },
  {
    "id": 37,
    "content": "Cho dãy số thực dương $\\{x_n\\}$ được xác định bởi $x_1=\\dfrac{\\sqrt[16]{3}+\\sqrt[16]{2}}{\\sqrt[16]{3}-\\sqrt[16]{2}}$, $x_{n+1}=\\dfrac{x_n}{2}+\\dfrac{1}{2x_n}$, $n\\in\\mathbb Z^+$. Biết rằng $x_n=\\dfrac{a_n}{b_n}$, với $\\gcd(a_n,b_n)=1$. Xét tính đúng/sai của các mệnh đề sau:",
    "explanation": "Nhận xét: nếu $x=\\coth t$ thì $\\dfrac12\\left(x+\\dfrac1x\\right)=\\coth 2t$. Với $x_1=\\dfrac{\\sqrt[16]{3}+\\sqrt[16]{2}}{\\sqrt[16]{3}-\\sqrt[16]{2}}$ ta có $\\dfrac{x_1+1}{x_1-1}=\\dfrac{\\sqrt[16]{3}}{\\sqrt[16]{2}}=\\left(\\dfrac32\\right)^{1/16}$, nên $x_1=\\coth t$ với $2t=\\dfrac1{16}\\ln\\dfrac32$ và $x_n=\\coth(2^{n-1}t)$.\nKhi $n=5$: $2^{4}t=\\dfrac12\\ln\\dfrac32$, nên $x_5=\\dfrac{\\frac32+1}{\\frac32-1}=5$.\nTừ đó $x_6=\\dfrac12\\left(5+\\dfrac15\\right)=\\dfrac{13}{5}$, $x_7=\\dfrac12\\left(\\dfrac{13}{5}+\\dfrac{5}{13}\\right)=\\dfrac{97}{65}$, $x_8=\\dfrac12\\left(\\dfrac{97}{65}+\\dfrac{65}{97}\\right)=\\dfrac{6817}{6305}$ (phân số tối giản).\na) $a_8+b_8=6817+6305=13122$: đúng.\nb) Từ $x_5=\\dfrac51$, nếu $x_n=\\dfrac{a_n}{b_n}$ tối giản với $a_n,b_n$ lẻ thì $x_{n+1}=\\dfrac{a_n^2+b_n^2}{2a_nb_n}=\\dfrac{(a_n^2+b_n^2)/2}{a_nb_n}$, và phân số này tối giản (ước nguyên tố chung của tử và mẫu phải chia hết cả $a_n$ lẫn $b_n$), với tử và mẫu đều lẻ. Hơn nữa $b_6=5$ và $b_{n+1}=a_nb_n$ nên $5\\mid b_n$ với mọi $n\\ge6$, trong khi $a_n$ không chia hết cho $5$. Vậy $a_{2026}b_{2026}$ là số lẻ chia hết cho $5$, chữ số tận cùng là $5$: đúng.\nKết luận: a) Đúng, b) Đúng.",
    "type": "true_false",
    "options": [],
    "propositions": [
      "Giá trị của $a_8+b_8=13122$",
      "Chữ số tận cùng của $a_{2026}\\times b_{2026}$ là $5$"
    ],
    "correctAnswer": {
      "0": "true",
      "1": "true"
    }
  },
  {
    "id": 38,
    "content": "Thầy Đức viết lên bảng các ước của $12$ theo thứ tự tăng dần $1,2,3,4,6,12$, sau đó bạn Hà ghi bên dưới các con số của thầy Đức các số $a_1,a_2,a_3,a_4,a_5,a_6$ là một hoán vị các số mà thầy Đức đã viết. Khi bạn Hà viết xong, thầy Đức đi tính giá trị của $\\gcd(a_1,2a_2,3a_3,4a_4,6a_5,12a_6)$ và thấy rằng kết quả ra lớn hơn $1$. Khi đó bạn Hà có tất cả .......... cách viết.",
    "explanation": "Các số $a_i$ và các hệ số $1,2,3,4,6,12$ chỉ có thừa số nguyên tố $2$ và $3$, nên $\\gcd(a_1,2a_2,3a_3,4a_4,6a_5,12a_6)>1$ khi và chỉ khi cả sáu số đều chẵn hoặc cả sáu số đều chia hết cho $3$.\nCả sáu số đều chẵn: cần $a_1$ chẵn (hệ số $1$) và $a_3$ chẵn (hệ số $3$), các vị trí còn lại có hệ số chẵn nên tự động. Chọn $a_1,a_3$ từ $\\{2;4;6;12\\}$ có $4\\cdot3$ cách, xếp 4 số còn lại có $4!$ cách: $4\\cdot3\\cdot24=288$ cách.\nCả sáu số đều chia hết cho $3$: cần $a_1,a_2,a_4$ chia hết cho $3$ (hệ số $1,2,4$ không chứa thừa số $3$), tức $\\{a_1,a_2,a_4\\}=\\{3;6;12\\}$: $3!$ cách; ba số còn lại xếp tùy ý: $3!$ cách. Tổng $36$ cách.\nCả hai điều kiện: $\\{a_1,a_2,a_4\\}=\\{3;6;12\\}$ với $a_1$ chẵn nên $a_1\\in\\{6;12\\}$ ($2$ cách), xếp $a_2,a_4$ có $2$ cách; các số còn lại $\\{1;2;4\\}$ xếp vào $a_3,a_5,a_6$ với $a_3$ chẵn: $2\\cdot2!=4$ cách. Tổng $2\\cdot2\\cdot4=16$ cách.\nTheo nguyên lí bao hàm-loại trừ: $288+36-16=308$ cách.\nĐáp án điền: $308$.",
    "type": "fill_blank",
    "options": [],
    "correctAnswer": "308"
  },
  {
    "id": 39,
    "content": "Ở hình vẽ bên các số được sắp xếp theo một quy luật nhất định. Ta thấy rằng số $9$ nằm ở hàng thứ $3$ tính từ trên xuống và cột thứ $2$ tính từ trái sang, nên ta biểu diễn $\\mathcal S(3,2)=9$.<br><img src='file/tsa12-cau39.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Khi đó<br>1) $\\mathcal S(5,4)$ bằng [1];<br>2) $\\mathcal S(12,1)$ bằng [2];<br>3) Biết rằng $\\mathcal S(a,b)=144$, giá trị của $ab$ bằng [3].",
    "explanation": "Quan sát bảng: các số được điền theo các đường chéo phụ $a+b=\\text{hằng số}$, đi zíc-zắc: với $s=a+b$ lẻ, điền theo $a$ tăng dần; với $s$ chẵn, điền theo $a$ giảm dần. Trước đường chéo $s$ có $1+2+\\dots+(s-2)=\\dfrac{(s-2)(s-1)}{2}$ số.\n1) $\\mathcal S(5,4)$: $s=9$ lẻ, trước đường chéo có $\\dfrac{7\\cdot8}{2}=28$ số, vị trí trong đường chéo là $a=5$ nên $\\mathcal S(5,4)=28+5=33$.\n2) $\\mathcal S(12,1)$: $s=13$ lẻ, trước đường chéo có $\\dfrac{11\\cdot12}{2}=66$ số, nên $\\mathcal S(12,1)=66+12=78$.\n3) $\\mathcal S(a,b)=144$: vì $\\dfrac{16\\cdot17}{2}=136<144\\le153=\\dfrac{17\\cdot18}{2}$ nên $s-2=16$, tức $a+b=18$ và $144$ là số thứ $144-136=8$ trên đường chéo. Đường chéo $s=18$ chẵn nên $a$ giảm dần từ $17$: số thứ $8$ ứng với $a=17-7=10$, $b=8$, vậy $ab=80$.\nÔ [1] điền $33$; ô [2] điền $78$; ô [3] điền $80$.",
    "type": "drag_drop",
    "choices": [
      "$80$",
      "$78$",
      "$33$",
      "$32$",
      "$34$",
      "$82$"
    ],
    "correctAnswer": [
      "$33$",
      "$78$",
      "$80$"
    ]
  },
  {
    "id": 40,
    "content": "Thầy Đức có $12$ đồng xu cân đối và đồng chất đang được xếp thành một hàng ngang. Bây giờ thầy tiến hành tung từng đồng xu một và vẫn để các đồng xu xếp thành hàng ngang, sau đó thầy loại bỏ tất cả các đồng xu mà mặt hiện ra giống với một hoặc cả hai đồng xu kề nó. Xác suất sao cho chỉ còn tối đa một đồng xu có thể viết được dưới dạng $\\dfrac{a}{b}$, với $a$ và $b$ là các số nguyên dương nguyên tố cùng nhau. Giá trị của $a+b$ bằng ..........",
    "explanation": "Xét các dãy mặt liên tiếp giống nhau (các \"đoạn\" cùng mặt). Một đồng xu còn lại sau khi loại bỏ khi và chỉ khi nó không có đồng xu kề nào cùng mặt, tức là đoạn chứa nó có độ dài $1$ (kể cả ở hai đầu hàng). Vậy số đồng xu còn lại bằng số đoạn có độ dài $1$, và ta đếm các dãy $12$ đồng xu có tối đa một đoạn độ dài $1$.\nKhông có đoạn độ dài $1$: mọi đoạn dài ít nhất $2$. Nếu có $k$ đoạn ($1\\le k\\le6$), số cách chia $12$ thành $k$ phần mỗi phần $\\ge2$ là $C_{11-k}^{k-1}$; cộng theo $k$: $1+9+28+35+15+1=89$.\nĐúng một đoạn độ dài $1$: nếu có $k$ đoạn ($2\\le k\\le6$), chọn vị trí của đoạn độ dài $1$ có $k$ cách, $k-1$ đoạn còn lại mỗi đoạn $\\ge2$ và tổng bằng $11$ có $C_{11-k}^{k-2}$ cách; cộng theo $k$: $2\\cdot1+3\\cdot8+4\\cdot21+5\\cdot20+6\\cdot5=240$.\nMỗi cách chia đoạn cho $2$ dãy mặt (đoạn đầu là sấp hoặc ngửa). Số dãy thỏa mãn: $2(89+240)=658$ trong tổng số $2^{12}=4096$ dãy.\nXác suất là $\\dfrac{658}{4096}=\\dfrac{329}{2048}$, nên $a+b=329+2048=2377$.\nĐáp án điền: $2377$.",
    "type": "fill_blank",
    "options": [],
    "correctAnswer": "2377"
  }
];
