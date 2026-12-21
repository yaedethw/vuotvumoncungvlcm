// Đề tổng hợp TSA VLCMTH002: Toán 002 + Đọc hiểu 002 + Khoa học 002 (100 câu, 150 phút).
// Tạo tự động từ 3 đề thành phần cùng số thứ tự; câu hỏi/đáp án/lời giải giữ nguyên đề gốc.
(window.allExamsData = window.allExamsData || {})["vlcmth002"] = [
 {
  "id": 912001,
  "type": "multiple_choice",
  "content": "Phần nguyên của số thực $x$ là số nguyên lớn nhất không vượt quá $x$, ký hiệu là $[x]$ (ví dụ: $\\left[2\\frac{1}{2}\\right]=[2,5]=2; [-7,2]=-8$). Cho $x_n=\\sqrt{2+\\sqrt{2+\\sqrt{2+\\dots}}}$ là biểu thức có $n$ dấu căn. Giá trị của $[x_n]$ bằng bao nhiêu?",
  "options": [
   "A. $1$.",
   "B. $2$.",
   "C. $0$.",
   "D. $-1$."
  ],
  "correctAnswer": "A",
  "explanation": "Đặt $x_n$ là biểu thức có $n$ dấu căn.\nTa có $\\sqrt2&lt;x_n<2$ với mọi $n\\ge1$ (kiểm tra bằng quy nạp: nếu biểu thức trong căn ngoài cùng nhỏ hơn $2$ thì $x_n<\\sqrt{2+2}=2$).\nDo đó $[x_n]=1$.\nChọn A.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_02",
  "sourceQuestionIndex": 1
 },
 {
  "id": 912002,
  "type": "drag_drop",
  "content": "Cho hàm số $y=\\frac{x+\\sqrt{x}}{\\sqrt{x^2-1}}$.<br>- Tổng số đường tiệm cận đứng và tiệm cận ngang của đồ thị hàm số bằng [1].<br>- Khoảng cách từ $A(2;3)$ đến tiệm cận đứng của đồ thị hàm số bằng [2].",
  "choices": [
   "$3$",
   "$4$",
   "$1$",
   "$2$"
  ],
  "correctAnswer": [
   "$2$",
   "$1$"
  ],
  "explanation": "Tập xác định: $x\\ge0$ và $x^2-1>0$ nên $x>1$.\nKhi $x\\to1^+$ thì $y\\to+\\infty$ nên $x=1$ là tiệm cận đứng; khi $x\\to+\\infty$, $y=\\dfrac{x+\\sqrt{x}}{\\sqrt{x^2-1}}\\to1$ nên $y=1$ là tiệm cận ngang.\nTổng số tiệm cận là $2$.\nKhoảng cách từ $A(2;3)$ đến đường thẳng $x=1$ bằng $|2-1|=1$.\nVậy [1] $=2$, [2] $=1$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_02",
  "sourceQuestionIndex": 2
 },
 {
  "id": 912003,
  "type": "multiple_choice",
  "content": "Cho đa giác lồi $n$ đỉnh ($n>3$). Số tam giác có $3$ đỉnh là $3$ đỉnh của đa giác đã cho là",
  "options": [
   "A. $A_n^3$.",
   "B. $C_n^3$.",
   "C. $\\frac{C_n^3}{3!}$.",
   "D. $n!$."
  ],
  "correctAnswer": "B",
  "explanation": "Một tam giác được xác định bởi bộ $3$ đỉnh không thứ tự chọn từ $n$ đỉnh, nên số tam giác là $C_n^3$.\nChọn B.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_02",
  "sourceQuestionIndex": 3
 },
 {
  "id": 912004,
  "type": "true_false",
  "content": "Cho hàm số $f(x)=x^3-\\frac{1}{2}x^2-4x$. Mỗi phát biểu sau đây là đúng hay sai?",
  "options": [],
  "propositions": [
   "a) Đạo hàm của hàm số $y=f(x)$ tại $x=4$ là $f'(4)=3$.",
   "b) Nghiệm của bất phương trình $f'(x)<0$ là $T=\\left(1;\\frac{4}{3}\\right)$."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "false"
  },
  "explanation": "$f'(x)=3x^2-x-4$.\na) $f'(4)=3\\cdot16-4-4=40\\ne3$ nên a) Sai.\nb) $f'(x)<0\\iff3x^2-x-4<0\\iff-1&lt;x<\\dfrac43$, tức $T=\\left(-1;\\dfrac43\\right)$, không phải $\\left(1;\\dfrac43\\right)$ nên b) Sai.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_02",
  "sourceQuestionIndex": 4
 },
 {
  "id": 912005,
  "type": "fill_blank",
  "content": "Trong không gian $Oxyz$, cho mặt cầu $(S): x^2+y^2+z^2-2x+4y-4z-27=0$. Bán kính $R$ của mặt cầu $(S)$ bằng ________.",
  "options": [],
  "correctAnswer": "6",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><circle cx=\"160\" cy=\"118\" r=\"88\" fill=\"rgba(37,99,235,.08)\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><ellipse cx=\"160\" cy=\"118\" rx=\"88\" ry=\"25\" fill=\"none\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><line x1=\"160\" y1=\"118\" x2=\"222\" y2=\"56\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><circle cx=\"160\" cy=\"118\" r=\"3.2\" fill=\"#d97706\"/><text x=\"102\" y=\"142\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">I(1;-2;2)</text><circle cx=\"222\" cy=\"56\" r=\"3.2\" fill=\"#d97706\"/><text x=\"170\" y=\"44\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">R = 6</text><text x=\"160\" y=\"30\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"middle\">(x-1)²+(y+2)²+(z-2)²=36</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Mặt cầu tâm I(1;-2;2), bán kính R = 6</div></div>Viết lại: $(x-1)^2+(y+2)^2+(z-2)^2=36$.\nVậy bán kính $R=\\sqrt{36}=6$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_02",
  "sourceQuestionIndex": 5
 },
 {
  "id": 912006,
  "type": "drag_drop",
  "content": "Cho dãy số $(u_n)$ là một cấp số cộng có $u_1=3$ và công sai $d=4$.<br>- Tổng của [1] số hạng đầu của dãy số $(u_n)$ là $S_n=253$.<br>- Số hạng thứ $10$ của dãy số $(u_n)$ là $u_{10}=$ [2].",
  "choices": [
   "$39$",
   "$40$",
   "$10$",
   "$11$"
  ],
  "correctAnswer": [
   "$11$",
   "$39$"
  ],
  "explanation": "$S_n=\\dfrac{n}{2}\\left[2u_1+(n-1)d\\right]=\\dfrac{n}{2}(6+4(n-1))=n(2n+1)$.\nTừ $n(2n+1)=253$ được $2n^2+n-253=0$, nghiệm dương $n=11$.\nNgoài ra $u_{10}=u_1+9d=3+9\\cdot4=39$.\nVậy [1] $=11$, [2] $=39$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_02",
  "sourceQuestionIndex": 6
 },
 {
  "id": 912007,
  "type": "multiple_choice",
  "content": "Trong không gian $Oxyz$, cho hai điểm $A(1;3;-1)$, $B(3;-1;5)$. Tọa độ của điểm $M$ thỏa mãn hệ thức $\\overrightarrow{MA}=3\\overrightarrow{MB}$ là",
  "options": [
   "A. $M\\left(\\frac{5}{3};\\frac{13}{3};1\\right)$.",
   "B. $M\\left(\\frac{7}{3};\\frac{1}{3};3\\right)$.",
   "C. $M\\left(\\frac{7}{3};\\frac{1}{3};-3\\right)$.",
   "D. $M(4;-3;8)$."
  ],
  "correctAnswer": "D",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><line x1=\"40\" y1=\"205\" x2=\"285\" y2=\"190\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"285,190 273,185 273,195\" fill=\"#1e3a8a\" stroke=\"none\" stroke-width=\"2\"/><text x=\"289\" y=\"206\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">x</text><line x1=\"40\" y1=\"205\" x2=\"165\" y2=\"140\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"165,140 153,141 159,151\" fill=\"#1e3a8a\" stroke=\"none\" stroke-width=\"2\"/><text x=\"170\" y=\"137\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">y</text><line x1=\"40\" y1=\"205\" x2=\"70\" y2=\"30\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"70,30 65,42 75,42\" fill=\"#1e3a8a\" stroke=\"none\" stroke-width=\"2\"/><text x=\"55\" y=\"27\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">z</text><circle cx=\"40\" cy=\"205\" r=\"3.2\" fill=\"#d97706\"/><text x=\"24\" y=\"221\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">O</text><line x1=\"45\" y1=\"185\" x2=\"270\" y2=\"65\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"195\" y1=\"105\" x2=\"270\" y2=\"65\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"117.17647058823529\" y1=\"139.7058823529412\" x2=\"122.82352941176471\" y2=\"150.2941176470588\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"154.6764705882353\" y1=\"119.70588235294117\" x2=\"160.3235294117647\" y2=\"130.2941176470588\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><circle cx=\"45\" cy=\"185\" r=\"3.2\" fill=\"#d97706\"/><text x=\"37\" y=\"207\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A(1;3;-1)</text><circle cx=\"195\" cy=\"105\" r=\"3.2\" fill=\"#d97706\"/><text x=\"177\" y=\"93\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">B(3;-1;5)</text><circle cx=\"270\" cy=\"65\" r=\"3.2\" fill=\"#d97706\"/><text x=\"240\" y=\"53\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">M(4;-3;8)</text><text x=\"150\" y=\"165\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"middle\">MA = 3MB</text><text x=\"120\" y=\"120\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"middle\">AB = 2MB</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: A, B, M thẳng hàng, M nằm ngoài đoạn AB với MA = 3MB</div></div>$\\overrightarrow{MA}=3\\overrightarrow{MB}\\iff A-M=3(B-M)\\iff2M=3B-A=(8;-6;16)$, nên $M(4;-3;8)$.\nChọn D.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_02",
  "sourceQuestionIndex": 7
 },
 {
  "id": 912008,
  "type": "true_false",
  "content": "Một lớp học có $40$ học sinh, trong đó có $18$ học sinh tham gia môn bóng đá và $10$ học sinh tham gia môn bóng chuyền, trong đó có $6$ học sinh tham gia cả hai môn. Chọn ngẫu nhiên một học sinh, gọi $A$ là biến cố \"Chọn được học sinh tham gia bóng đá\", $B$ là biến cố \"Chọn được học sinh tham gia bóng chuyền\". Mỗi phát biểu sau đây là đúng hay sai?",
  "options": [],
  "propositions": [
   "a) $P(A)=\\frac{9}{20}$.",
   "b) $P(AB)=\\frac{7}{20}$.",
   "c) Xác suất để học sinh được chọn có tham gia ít nhất một trong hai môn thể thao bằng $\\frac{13}{20}$."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false",
   "2": "false"
  },
  "explanation": "a) $P(A)=\\dfrac{18}{40}=\\dfrac{9}{20}$ nên a) đúng.\nb) $P(AB)=\\dfrac{6}{40}=\\dfrac{3}{20}\\ne\\dfrac{7}{20}$ nên b) sai.\nc) Số học sinh tham gia ít nhất một môn là $18+10-6=22$, xác suất bằng $\\dfrac{22}{40}=\\dfrac{11}{20}\\ne\\dfrac{13}{20}$ nên c) sai.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_02",
  "sourceQuestionIndex": 8
 },
 {
  "id": 912009,
  "type": "fill_blank",
  "content": "Có ________ cặp số nguyên $(x;y)$ thỏa mãn phương trình: $x^2+5y^2+4xy+2x+4y-3=0$.",
  "options": [],
  "correctAnswer": "4",
  "explanation": "Biến đổi: $x^2+5y^2+4xy+2x+4y-3=(x+2y+1)^2+y^2-4=0$, tức $(x+2y+1)^2+y^2=4$.\nVới $y\\in\\mathbb{Z}$: $y=0$ cho $x=1$ hoặc $x=-3$; $y=2$ cho $x=-5$; $y=-2$ cho $x=3$.\nCó $4$ cặp nguyên.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_02",
  "sourceQuestionIndex": 9
 },
 {
  "id": 912010,
  "type": "drag_drop",
  "content": "Cho phương trình $\\log_4(x+1)^2+2=\\log_{\\sqrt{2}}\\sqrt{4-x}+\\log_8(4+x)^3$.<br>- Số nghiệm của phương trình đã cho là [1].<br>- Tổng của các nghiệm của phương trình đã cho là [2].",
  "choices": [
   "$1$",
   "$2-\\sqrt{6}$",
   "$2$",
   "$4-2\\sqrt{6}$"
  ],
  "correctAnswer": [
   "$2$",
   "$4-2\\sqrt{6}$"
  ],
  "explanation": "Điều kiện: $-4&lt;x<4$, $x\\ne-1$.\nTa có $\\log_4(x+1)^2=\\log_2|x+1|$, $\\log_{\\sqrt2}\\sqrt{4-x}=\\log_2(4-x)$ và $\\log_8(4+x)^3=\\log_2(4+x)$, nên phương trình thành $\\log_2|x+1|+2=\\log_2(16-x^2)$, tức $4|x+1|=16-x^2$.\nNếu $x\\ge-1$: $x^2+4x-12=0$, nhận $x=2$.\nNếu $x<-1$: $x^2-4x-20=0$, nhận $x=2-2\\sqrt6$.\nVậy có $2$ nghiệm, tổng bằng $4-2\\sqrt6$. [1] $=2$, [2] $=4-2\\sqrt6$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_02",
  "sourceQuestionIndex": 10
 },
 {
  "id": 912011,
  "type": "multiple_choice",
  "content": "Phương trình $\\sin\\left(3x+\\frac{\\pi}{3}\\right)=-\\frac{\\sqrt{3}}{2}$ có bao nhiêu nghiệm thuộc khoảng $\\left(0;\\frac{\\pi}{2}\\right)$?",
  "options": [
   "A. $3$.",
   "B. $4$.",
   "C. $1$.",
   "D. $2$."
  ],
  "correctAnswer": "D",
  "explanation": "Đặt $t=3x+\\dfrac{\\pi}{3}$; khi $x\\in\\left(0;\\dfrac{\\pi}{2}\\right)$ thì $t\\in\\left(\\dfrac{\\pi}{3};\\dfrac{11\\pi}{6}\\right)$.\nTrên khoảng này $\\sin t=-\\dfrac{\\sqrt3}{2}$ tại $t=\\dfrac{4\\pi}{3}$ và $t=\\dfrac{5\\pi}{3}$, ứng với $2$ giá trị của $x$.\nChọn D.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_02",
  "sourceQuestionIndex": 11
 },
 {
  "id": 912012,
  "type": "drag_drop",
  "content": "Cho hai hàm số $F(x)=(x^2+ax+b)e^{-x}$ và $f(x)=(-x^2+3x+6)e^{-x}$. Để $F(x)$ là một nguyên hàm của hàm số $f(x)$ thì $a=$ [1]; $b=$ [2].",
  "choices": [
   "$5$",
   "$3$",
   "$-7$",
   "$-1$"
  ],
  "correctAnswer": [
   "$-1$",
   "$-7$"
  ],
  "explanation": "$F'(x)=(2x+a)e^{-x}-(x^2+ax+b)e^{-x}=\\left[-x^2+(2-a)x+(a-b)\\right]e^{-x}$.\nĐồng nhất với $f(x)=(-x^2+3x+6)e^{-x}$: $2-a=3$ và $a-b=6$, suy ra $a=-1$, $b=-7$.\nVậy [1] $=-1$, [2] $=-7$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_02",
  "sourceQuestionIndex": 12
 },
 {
  "id": 912013,
  "type": "true_false",
  "content": "Cho hàm số $y=f(x)=\\begin{cases} \\frac{\\sqrt{1-x}-\\sqrt{1+x}}{x} & \\text{khi } x<0 \\\\ m+\\frac{1-x}{1+x} & \\text{khi } x\\ge 0 \\end{cases}$. Mỗi phát biểu sau đây là đúng hay sai?",
  "options": [],
  "propositions": [
   "a) Hàm số $y=f(x)$ gián đoạn tại $x=0$ khi $m=-1$.",
   "b) Hàm số $y=f(x)$ liên tục trên $\\mathbb{R}$ khi $m\\ne -2$."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false"
  },
  "explanation": "Với $x<0$: $\\dfrac{\\sqrt{1-x}-\\sqrt{1+x}}{x}=\\dfrac{-2}{\\sqrt{1-x}+\\sqrt{1+x}}\\to-1$ khi $x\\to0^-$.\nMà $f(0)=m+1$, nên liên tục tại $0$ khi và chỉ khi $m+1=-1$, tức $m=-2$.\na) Khi $m=-1$ hàm gián đoạn tại $0$: đúng.\nb) Khẳng định liên tục trên $\\mathbb{R}$ khi $m\\ne-2$ là sai (chưa kể biểu thức nhánh trái chỉ xác định khi $x\\ge-1$).",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_02",
  "sourceQuestionIndex": 13
 },
 {
  "id": 912014,
  "type": "fill_blank",
  "content": "Trong thời gian liên tục $25$ năm, một người lao động luôn gửi đúng $4\\,000\\,000$ đồng vào đầu mỗi tháng ở ngân hàng $M$ với lãi suất không đổi $0,6\\%$/tháng. Số tiền người đó có được sau $25$ năm là ________ triệu đồng. <i>(Làm tròn đến chữ số thập phân thứ ba)</i>",
  "options": [],
  "correctAnswer": "3364,867",
  "explanation": "Gửi đầu mỗi tháng $4$ triệu đồng trong $25\\cdot12=300$ tháng, lãi suất $0,6\\%$/tháng, số tiền sau $25$ năm là $4(1+0,006)\\cdot\\dfrac{(1+0,006)^{300}-1}{0,006}\\approx3364,867$ triệu đồng.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_02",
  "sourceQuestionIndex": 14
 },
 {
  "id": 912015,
  "type": "drag_drop",
  "content": "- Ước chung lớn nhất của hai số $n+3$ và $2n+5$ là [1], với mọi $n\\in\\mathbb{N}$.<br>- Có [2] bộ số thỏa mãn hai số có tổng bằng $224$ và ước chung lớn nhất bằng $28$.",
  "choices": [
   "$7$",
   "$2$",
   "$1$",
   "$5$"
  ],
  "correctAnswer": [
   "$1$",
   "$2$"
  ],
  "explanation": "Ước chung $d$ của $n+3$ và $2n+5$ chia hết $2(n+3)-(2n+5)=1$ nên $d=1$; vậy [1] $=1$.\nHai số có tổng $224$ và ƯCLN $28$ viết là $28u,28v$ với $u+v=8$, $\\gcd(u,v)=1$; các cặp không thứ tự là $(u,v)=(1,7),(3,5)$, tức $(28,196)$ và $(84,140)$: có $2$ bộ.\nVậy [2] $=2$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_02",
  "sourceQuestionIndex": 15
 },
 {
  "id": 912016,
  "type": "multiple_choice",
  "content": "Cho dãy số $(a_n)$ thỏa mãn $a_1=1$ và $a_n=10a_{n-1}-1$, $\\forall n\\ge 2$. Giá trị nhỏ nhất của $n$ để $\\log a_n > 100$ là",
  "options": [
   "A. $100$.",
   "B. $101$.",
   "C. $102$.",
   "D. $103$."
  ],
  "correctAnswer": "C",
  "explanation": "Từ $a_n-\\dfrac19=10\\left(a_{n-1}-\\dfrac19\\right)$ và $a_1=1$ suy ra $a_n=\\dfrac19+\\dfrac89\\cdot10^{\\,n-1}$.\nĐiều kiện $\\log a_n>100$ (cơ số $10$) thỏa lần đầu khi $n=102$: với $n=101$, $a_n<\\dfrac89\\cdot10^{100}+1<10^{100}$;\nvới $n=102$, $a_n>\\dfrac89\\cdot10^{101}>10^{100}$.\nChọn C.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_02",
  "sourceQuestionIndex": 16
 },
 {
  "id": 912017,
  "type": "fill_blank",
  "content": "Hai người ngang tài ngang sức tranh chức vô địch của một cuộc thi cờ tướng. Người giành chiến thắng là người đầu tiên thắng được năm ván cờ. Tại thời điểm người chơi thứ nhất đã thắng $4$ ván và người chơi thứ hai mới thắng $2$ ván, xác suất để người chơi thứ nhất giành chiến thắng là ________. <i>(Viết dưới dạng số thập phân)</i>",
  "options": [],
  "correctAnswer": "0,875",
  "explanation": "Người thứ nhất cần thắng thêm $1$ ván, người thứ hai cần thắng thêm $3$ ván.\nNgười thứ hai chỉ vô địch nếu thắng $3$ ván liên tiếp ngay từ lúc này, xác suất $\\left(\\dfrac12\\right)^3=\\dfrac18$.\nVậy xác suất người thứ nhất vô địch là $1-\\dfrac18=0,875$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_02",
  "sourceQuestionIndex": 17
 },
 {
  "id": 912018,
  "type": "multiple_choice",
  "content": "Cho hàm số $y=\\frac{1-m\\sin x}{\\cos x+2}$. Có bao nhiêu giá trị nguyên của tham số $m$ thuộc đoạn $[0;10]$ để giá trị nhỏ nhất của hàm số nhỏ hơn $-2$?",
  "options": [
   "A. $1$.",
   "B. $9$.",
   "C. $3$.",
   "D. $6$."
  ],
  "correctAnswer": "D",
  "explanation": "Vì $\\cos x+2>0$, bất đẳng thức $y<-2$ tương đương $1-m\\sin x<-2(\\cos x+2)$, tức $2\\cos x-m\\sin x+5<0$.\nGiá trị nhỏ nhất của $2\\cos x-m\\sin x$ là $-\\sqrt{m^2+4}$, nên tồn tại $x$ thỏa mãn khi $5-\\sqrt{m^2+4}<0\\iff m^2>21\\iff m\\ge5$ (với $m\\in[0;10]$).\nCác giá trị nguyên $m=5,6,7,8,9,10$: có $6$ giá trị.\nChọn D.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_02",
  "sourceQuestionIndex": 18
 },
 {
  "id": 912019,
  "type": "drag_drop",
  "content": "Người ta đo đường kính của $61$ cây gỗ được trồng sau $12$ năm (đơn vị: cm) và thu được bảng tần số ghép nhóm sau:<br><table class='w-full text-center border-collapse border border-gray-300 mt-2 mb-3 text-sm'><tr><th class='border border-gray-300 p-2'>Đường kính</th><td class='border border-gray-300 p-2'>[20;25)</td><td class='border border-gray-300 p-2'>[25;30)</td><td class='border border-gray-300 p-2'>[30;35)</td><td class='border border-gray-300 p-2'>[35;40)</td><td class='border border-gray-300 p-2'>[40;45)</td></tr><tr><th class='border border-gray-300 p-2'>Số cây</th><td class='border border-gray-300 p-2'>4</td><td class='border border-gray-300 p-2'>12</td><td class='border border-gray-300 p-2'>26</td><td class='border border-gray-300 p-2'>13</td><td class='border border-gray-300 p-2'>6</td></tr></table>- Tứ phân vị thứ nhất của mẫu số liệu ghép nhóm bằng [1].<br>- Tứ phân vị thứ hai của mẫu số liệu ghép nhóm bằng [2].<br>- Tứ phân vị thứ ba của mẫu số liệu ghép nhóm bằng [3]. <i>(Làm tròn đến chữ số thập phân thứ hai)</i>",
  "choices": [
   "$32,79$",
   "$29,69$",
   "$32,59$",
   "$36,44$"
  ],
  "correctAnswer": [
   "$29,69$",
   "$32,79$",
   "$36,44$"
  ],
  "explanation": "$n=61$, tần số tích lũy: $4,16,42,55,61$.\n$Q_1$ ở vị trí $\\dfrac{61}{4}=15,25$, thuộc nhóm $[25;30)$: $Q_1=25+\\dfrac{15,25-4}{12}\\cdot5\\approx29,69$.\n$Q_2$ ở vị trí $30,5$, thuộc nhóm $[30;35)$: $Q_2=30+\\dfrac{30,5-16}{26}\\cdot5\\approx32,79$.\n$Q_3$ ở vị trí $45,75$, thuộc nhóm $[35;40)$: $Q_3=35+\\dfrac{45,75-42}{13}\\cdot5\\approx36,44$.\nVậy [1] $=29,69$, [2] $=32,79$, [3] $=36,44$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_02",
  "sourceQuestionIndex": 19
 },
 {
  "id": 912020,
  "type": "fill_blank",
  "content": "Cổng trường Đại học Bách Khoa Hà Nội có hình dạng parabol, chiều rộng $8\\text{ m}$, chiều cao $12,5\\text{ m}$. Diện tích của cổng là ________ $\\text{m}^2$. <i>(Nhập phân số tối giản a/b)</i>",
  "options": [],
  "correctAnswer": "200/3",
  "explanation": "Diện tích hình phẳng giới hạn bởi parabol và đường thẳng nối hai chân cổng bằng $\\dfrac23$ diện tích hình chữ nhật bao quanh: $S=\\dfrac23\\cdot8\\cdot12,5=\\dfrac{200}{3}\\ \\text{m}^2$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_02",
  "sourceQuestionIndex": 20
 },
 {
  "id": 912021,
  "type": "multiple_choice",
  "content": "Cho tam giác $ABC$ có $b=7, c=5, \\cos A=\\frac{3}{5}$. Độ dài đường cao $h_a$ của $\\Delta ABC$ bằng",
  "options": [
   "A. $2\\sqrt{2}$.",
   "B. $7\\sqrt{2}$.",
   "C. $4\\sqrt{2}$.",
   "D. $\\frac{7\\sqrt{2}}{2}$."
  ],
  "correctAnswer": "D",
  "explanation": "Theo định lí côsin: $a^2=b^2+c^2-2bc\\cos A=7^2+5^2-2\\cdot7\\cdot5\\cdot\\dfrac{3}{5}=32$, nên $a=4\\sqrt{2}$.\nVì $\\sin A=\\sqrt{1-\\cos^2A}=\\dfrac{4}{5}$ nên diện tích $S=\\dfrac{1}{2}bc\\sin A=\\dfrac{1}{2}\\cdot7\\cdot5\\cdot\\dfrac{4}{5}=14$.\nDo đó $h_a=\\dfrac{2S}{a}=\\dfrac{28}{4\\sqrt{2}}=\\dfrac{7\\sqrt{2}}{2}$.\nChọn D.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_02",
  "sourceQuestionIndex": 21
 },
 {
  "id": 912022,
  "type": "fill_blank",
  "content": "Khi gắn hệ tọa độ $Oxyz$ (đơn vị: km) vào một sân bay, mặt phẳng $(Oxy)$ trùng với mặt sân bay. Một máy bay bay theo đường thẳng từ vị trí $A(5;0;5)$ đến vị trí $B(10;10;3)$ và hạ cánh tại vị trí $M(a;b;0)$. Giá trị của $2a-b$ bằng ________.",
  "options": [],
  "correctAnswer": "10",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"35,195 215,195 290,140 110,140\" fill=\"rgba(37,99,235,.08)\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><line x1=\"70\" y1=\"80\" x2=\"70\" y2=\"175\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"165\" y1=\"112\" x2=\"165\" y2=\"160\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"70\" y1=\"80\" x2=\"165\" y2=\"112\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"165\" y1=\"112\" x2=\"278\" y2=\"150\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><polyline points=\"81.0,175.0 81.0,164.0 70.0,164.0\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><polyline points=\"176.0,160.0 176.0,149.0 165.0,149.0\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><circle cx=\"70\" cy=\"80\" r=\"3.2\" fill=\"#d97706\"/><text x=\"36\" y=\"70\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A(5;0;5)</text><circle cx=\"165\" cy=\"112\" r=\"3.2\" fill=\"#d97706\"/><text x=\"157\" y=\"100\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">B(10;10;3)</text><circle cx=\"278\" cy=\"150\" r=\"3.2\" fill=\"#d97706\"/><text x=\"182\" y=\"174\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">M(35/2;25;0)</text><text x=\"52\" y=\"132\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">5</text><text x=\"172\" y=\"140\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">3</text><text x=\"270\" y=\"132\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">(Oxy)</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Đường bay AB kéo dài cắt mặt sân bay (Oxy) tại M, z = 0</div></div>Đường thẳng $AB$ có vectơ chỉ phương $\\overrightarrow{AB}=(5;10;-2)$ nên điểm trên $AB$ có dạng $(5+5t;\\,10t;\\,5-2t)$.\nKhi hạ cánh, $z=0$ nên $5-2t=0$, tức $t=\\dfrac{5}{2}$.\nSuy ra $M\\left(\\dfrac{35}{2};25;0\\right)$, vậy $2a-b=35-25=10$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_02",
  "sourceQuestionIndex": 22
 },
 {
  "id": 912023,
  "type": "fill_blank",
  "content": "Cho hàm số $y=\\frac{2x+1}{x+1}$ có đồ thị $(C)$. Có ________ tiếp tuyến của đồ thị $(C)$ song song với đường thẳng $\\Delta: y=x+1$.",
  "options": [],
  "correctAnswer": "1",
  "explanation": "$y'=\\dfrac{1}{(x+1)^2}$.\nTiếp tuyến song song với $\\Delta:y=x+1$ phải có hệ số góc bằng $1$, tức $\\dfrac{1}{(x+1)^2}=1$, cho $x=0$ hoặc $x=-2$.\nTại $x=0$, tiếp tuyến là $y=x+1$, trùng với $\\Delta$ nên loại.\nTại $x=-2$, tiếp tuyến là $y=x+5$, song song với $\\Delta$.\nVậy có $1$ tiếp tuyến.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_02",
  "sourceQuestionIndex": 23
 },
 {
  "id": 912024,
  "type": "true_false",
  "content": "Cho hàm số $y=x^2\\cdot e^{-x}$. Mỗi phát biểu sau đây là đúng hay sai?",
  "options": [],
  "propositions": [
   "a) Hàm số không có giá trị lớn nhất và giá trị nhỏ nhất.",
   "b) Hàm số đạt cực đại tại $x=0$ và đạt cực tiểu tại $x=2$.",
   "c) Giá trị nhỏ nhất của hàm số bằng $0$."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "false",
   "2": "true"
  },
  "explanation": "$y'=2xe^{-x}-x^2e^{-x}=x(2-x)e^{-x}$, nên $y'=0$ tại $x=0$ và $x=2$.\nDấu của $y'$ đổi từ âm sang dương tại $x=0$ và từ dương sang âm tại $x=2$, do đó hàm số đạt cực tiểu tại $x=0$, cực đại tại $x=2$: ý b) sai.\nVì $y=x^2e^{-x}\\ge 0$ và $y(0)=0$ nên giá trị nhỏ nhất bằng $0$: ý c) đúng.\nKhi $x\\to-\\infty$, $y\\to+\\infty$ nên hàm số không có giá trị lớn nhất nhưng có giá trị nhỏ nhất: ý a) sai.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_02",
  "sourceQuestionIndex": 24
 },
 {
  "id": 912025,
  "type": "multiple_choice",
  "content": "Cho tập $A=\\{1;2;3;\\dots;2023;2024\\}$. Có bao nhiêu cách chọn $5$ số từ tập hợp $A$ sao cho các số được chọn lập thành một cấp số nhân tăng có công bội là một số nguyên dương?",
  "options": [
   "A. $126$.",
   "B. $161$.",
   "C. $111$.",
   "D. $150$."
  ],
  "correctAnswer": "B",
  "explanation": "Gọi cấp số nhân là $a,aq,aq^2,aq^3,aq^4$ với $q$ nguyên dương; vì dãy tăng nên $q\\ge 2$ và cần $aq^4\\le 2024$.\nVới $q=2$: $a\\le\\dfrac{2024}{16}$ cho $126$ cách; $q=3$: $a\\le\\dfrac{2024}{81}$ cho $24$ cách;\n$q=4$: $a\\le\\dfrac{2024}{256}$ cho $7$ cách; $q=5$: $a\\le\\dfrac{2024}{625}$ cho $3$ cách; $q=6$: $a\\le\\dfrac{2024}{1296}$ cho $1$ cách;\n$q\\ge7$ không có cách nào.\nTổng số cách là $126+24+7+3+1=161$.\nChọn B.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_02",
  "sourceQuestionIndex": 25
 },
 {
  "id": 912026,
  "type": "drag_drop",
  "content": "Cho hàm số bậc hai $y=f(x)$ có đồ thị $(P)$ và đường thẳng $d$ cắt $(P)$ tại hai điểm như trong hình vẽ. Biết rằng hình phẳng giới hạn bởi $(P)$ và $d$ có diện tích $S=\\frac{125}{9}$.<br><img src='https://i.postimg.cc/Sx9NGdYV/26.png' class='mt-4 mb-4 w-full max-w-xs mx-auto rounded-lg border border-gray-200 shadow-sm'><br>- Phương trình đường thẳng $d$ là [1].<br>- $\\int_1^6 f'(x)\\,dx$ bằng [2].<br>- $\\int_1^6 f(x)\\,dx$ bằng [3].",
  "choices": [
   "$y=2x+1$",
   "$\\frac{245}{18}$",
   "$5$",
   "$8$",
   "$y=x+2$",
   "$\\frac{745}{18}$"
  ],
  "correctAnswer": [
   "$y=x+2$",
   "$5$",
   "$\\frac{245}{18}$"
  ],
  "explanation": "Từ hình vẽ, $d$ cắt $(P)$ tại hai điểm có hoành độ $1$ và $6$, với tung độ tương ứng $3$ và $8$, và $(P)$ nằm dưới $d$ trên $[1;6]$.\nĐường thẳng qua $(1;3)$ và $(6;8)$ là [1] $y=x+2$.\nTheo định lí cơ bản của giải tích, [2] $\\int_1^6 f'(x)\\,dx=f(6)-f(1)=8-3=5$.\nDiện tích hình phẳng là $\\int_1^6\\big[(x+2)-f(x)\\big]dx=\\dfrac{125}{9}$, mà $\\int_1^6(x+2)\\,dx=\\dfrac{55}{2}$, nên [3] $\\int_1^6 f(x)\\,dx=\\dfrac{55}{2}-\\dfrac{125}{9}=\\dfrac{245}{18}$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_02",
  "sourceQuestionIndex": 26
 },
 {
  "id": 912027,
  "type": "multiple_choice",
  "content": "Trong không gian $Oxyz$, cho điểm $A(2;-1;-2)$ và đường thẳng $(d):\\frac{x-1}{1}=\\frac{y-1}{-1}=\\frac{z-1}{1}$. Gọi $(P)$ là mặt phẳng đi qua điểm $A$, song song với đường thẳng $(d)$ và khoảng cách từ đường thẳng $(d)$ tới mặt phẳng $(P)$ là lớn nhất. Mặt phẳng $(P)$ vuông góc với mặt phẳng nào sau đây?",
  "options": [
   "A. $x-y-6=0$.",
   "B. $x+3y+2z+10=0$.",
   "C. $x-2y-3z-1=0$.",
   "D. $3x+z+2=0$."
  ],
  "correctAnswer": "D",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"90,200 250,200 300,120 140,120\" fill=\"rgba(217,119,6,.13)\" stroke=\"#d97706\" stroke-width=\"2\"/><line x1=\"45\" y1=\"95\" x2=\"215\" y2=\"28\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"221\" y=\"32\" font-size=\"14\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">(d)</text><circle cx=\"105\" cy=\"70\" r=\"3.2\" fill=\"#d97706\"/><text x=\"35\" y=\"62\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">M(1;1;1)</text><line x1=\"105\" y1=\"70\" x2=\"170\" y2=\"160\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><polyline points=\"176.4,151.1 187.4,151.1 181.0,160.0\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><circle cx=\"170\" cy=\"160\" r=\"3.2\" fill=\"#d97706\"/><text x=\"178\" y=\"180\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A(2;-1;-2)</text><text x=\"255\" y=\"185\" font-size=\"15\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">(P)</text><text x=\"105\" y=\"105\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">AM ⟂ (P)</text><line x1=\"215\" y1=\"28\" x2=\"238\" y2=\"20\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><text x=\"242\" y=\"24\" font-size=\"14\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">u⃗</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: (P) qua A song song (d); AM vuông góc (P) nên khoảng cách lớn nhất</div></div>$(d)$ qua $M(1;1;1)$ và có vectơ chỉ phương $\\vec u=(1;-1;1)$.\nVì $(P)$ qua $A(2;-1;-2)$ và song song với $(d)$, vectơ pháp tuyến $\\vec n$ của $(P)$ vuông góc với $\\vec u$, và khoảng cách từ $(d)$ tới $(P)$ bằng khoảng cách từ $M$ tới $(P)$, tỉ lệ với $|\\overrightarrow{AM}\\cdot\\vec n|$ với $\\overrightarrow{AM}=(-1;2;3)$.\nTa có $\\overrightarrow{AM}\\cdot\\vec u=0$ nên khoảng cách lớn nhất khi $\\vec n$ cùng phương với $\\overrightarrow{AM}$, tức $\\vec n=(1;-2;-3)$ (hoặc vectơ đối).\nMặt phẳng ở phương án D có pháp tuyến $(3;0;1)$, vuông góc với $\\vec n$ vì $3\\cdot1+0\\cdot(-2)+1\\cdot(-3)=0$.\nChọn D.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_02",
  "sourceQuestionIndex": 27
 },
 {
  "id": 912028,
  "type": "multiple_choice",
  "content": "Cho hình chóp $S.ABCD$ có $ABCD$ là hình chữ nhật tâm $O$ với $AB=a, BC=a\\sqrt{3}$. Hình chiếu vuông góc của $S$ lên mặt phẳng $(ABCD)$ là trung điểm của đoạn $AO$. Biết góc giữa hai mặt phẳng $(SAC)$ và $(SBC)$ là $60^\\circ$. Thể tích khối chóp $S.ABCD$ là",
  "options": [
   "A. $\\frac{a^3\\sqrt{3}}{3}$.",
   "B. $\\frac{a^3\\sqrt{3}}{2}$.",
   "C. $\\frac{a^3}{2}$.",
   "D. $\\frac{a^3\\sqrt{6}}{8}$."
  ],
  "correctAnswer": "D",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"107,45 55,195 265,140\" fill=\"rgba(217,119,6,.13)\" stroke=\"none\" stroke-width=\"2\"/><polygon points=\"107,45 205,195 265,140\" fill=\"rgba(37,99,235,.10)\" stroke=\"none\" stroke-width=\"2\"/><line x1=\"55\" y1=\"195\" x2=\"115\" y2=\"140\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"115\" y1=\"140\" x2=\"265\" y2=\"140\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"107\" y1=\"45\" x2=\"115\" y2=\"140\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"55\" y1=\"195\" x2=\"265\" y2=\"140\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"55\" y1=\"195\" x2=\"205\" y2=\"195\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"205\" y1=\"195\" x2=\"265\" y2=\"140\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"107\" y1=\"45\" x2=\"55\" y2=\"195\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"107\" y1=\"45\" x2=\"205\" y2=\"195\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"107\" y1=\"45\" x2=\"265\" y2=\"140\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"107\" y1=\"181\" x2=\"107\" y2=\"45\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><polyline points=\"118.0,181.0 118.0,170.0 107.0,170.0\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><line x1=\"79.44015915931277\" y1=\"182.20630544887598\" x2=\"82.55984084068723\" y2=\"193.79369455112402\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"131.96765326297782\" y1=\"168.1989730669874\" x2=\"135.03234673702218\" y2=\"179.8010269330126\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><circle cx=\"107\" cy=\"45\" r=\"3.2\" fill=\"#d97706\"/><text x=\"103\" y=\"37\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">S</text><circle cx=\"55\" cy=\"195\" r=\"3.2\" fill=\"#d97706\"/><text x=\"39\" y=\"211\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A</text><circle cx=\"205\" cy=\"195\" r=\"3.2\" fill=\"#d97706\"/><text x=\"212\" y=\"211\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">B</text><circle cx=\"265\" cy=\"140\" r=\"3.2\" fill=\"#d97706\"/><text x=\"273\" y=\"148\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">C</text><circle cx=\"115\" cy=\"140\" r=\"3.2\" fill=\"#d97706\"/><text x=\"97\" y=\"142\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">D</text><circle cx=\"160\" cy=\"167\" r=\"3.2\" fill=\"#d97706\"/><text x=\"164\" y=\"183\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">O</text><circle cx=\"107\" cy=\"181\" r=\"3.2\" fill=\"#d97706\"/><text x=\"89\" y=\"197\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">H</text><text x=\"130\" y=\"212\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"middle\">AB = a</text><text x=\"248\" y=\"182\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">BC = a√3</text><text x=\"158\" y=\"80\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">∠((SAC),(SBC)) = 60°</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: H là trung điểm AO, SH vuông góc đáy; góc giữa (SAC) và (SBC) bằng 60°</div></div>Đặt $A(0;0;0)$, $B(a;0;0)$, $C(a;a\\sqrt{3};0)$; tâm $O\\left(\\dfrac{a}{2};\\dfrac{a\\sqrt{3}}{2};0\\right)$ nên trung điểm của $AO$ là $H\\left(\\dfrac{a}{4};\\dfrac{a\\sqrt{3}}{4};0\\right)$ và $S$ có dạng $\\left(\\dfrac{a}{4};\\dfrac{a\\sqrt{3}}{4};h\\right)$.\nVì $H$ nằm trên $AC$ nên $(SAC)$ là mặt phẳng đứng chứa $AC$, có pháp tuyến cùng phương $(\\sqrt{3};-1;0)$.\nMặt phẳng $(SBC)$ có pháp tuyến cùng phương $\\left(h;0;\\dfrac{3a}{4}\\right)$.\nGóc giữa hai mặt phẳng bằng $60^\\circ$ cho $\\dfrac{\\sqrt{3}h/2}{\\sqrt{h^2+9a^2/16}}=\\dfrac{1}{2}$, suy ra $h=\\dfrac{3a\\sqrt{2}}{8}$.\nThể tích $V=\\dfrac{1}{3}\\cdot AB\\cdot BC\\cdot h=\\dfrac{1}{3}\\cdot a\\cdot a\\sqrt{3}\\cdot\\dfrac{3a\\sqrt{2}}{8}=\\dfrac{a^3\\sqrt{6}}{8}$.\nChọn D.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_02",
  "sourceQuestionIndex": 28
 },
 {
  "id": 912029,
  "type": "true_false",
  "content": "Cho hàm số $y=x^4-4x^3+(m-2)x^2+8x+4$ có đồ thị $(C)$. Mỗi phát biểu sau đây là đúng hay sai?",
  "options": [],
  "propositions": [
   "a) Với $m=2$ thì đồ thị hàm số $(C)$ đã cho cắt trục hoành tại $3$ điểm phân biệt.",
   "b) Có tất cả $10$ giá trị nguyên của $m$ để đồ thị hàm số $(C)$ đã cho cắt trục hoành tại đúng hai điểm có hoành độ lớn hơn $1$."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "false"
  },
  "explanation": "Viết lại $y=(x^2-2x-2)^2+(m-2)x^2$.\na) Với $m=2$, $y=(x^2-2x-2)^2\\ge0$, bằng $0$ chỉ tại $x=1\\pm\\sqrt{3}$, tức đồ thị cắt trục hoành tại $2$ điểm phân biệt, không phải $3$: ý a) sai.\nb) Đặt $u=x-1$ thì $y=(u^2-3)^2+(m-2)(u+1)^2$; cần đúng hai nghiệm $u>0$.\nNếu $m\\ge2$ thì có tối đa một nghiệm $u>0$.\nNếu $m<2$, đặt $t=2-m>0$ thì $y=\\big[u^2-\\sqrt{t}(u+1)-3\\big]\\big[u^2+\\sqrt{t}(u+1)-3\\big]$;\nthừa số thứ nhất luôn có đúng một nghiệm dương, thừa số thứ hai có đúng một nghiệm dương khi và chỉ khi $t<9$.\nVậy cần $0<2-m<9$, tức $-7&lt;m<2$, có $8$ giá trị nguyên $m\\in\\{-6;\\dots;1\\}$, không phải $10$: ý b) sai.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_02",
  "sourceQuestionIndex": 29
 },
 {
  "id": 912030,
  "type": "multiple_choice",
  "content": "Cho hình lăng trụ đứng $ABC.A'B'C'$. Biết rằng góc giữa hai mặt phẳng $(A'BC)$ và $(ABC)$ là $30^\\circ$, tam giác $A'BC$ đều và có diện tích bằng $\\sqrt{3}$. Thể tích khối lăng trụ $ABC.A'B'C'$ bằng",
  "options": [
   "A. $2\\sqrt{3}$.",
   "B. $6$.",
   "C. $\\frac{3\\sqrt{3}}{4}$.",
   "D. $\\frac{\\sqrt{3}}{4}$."
  ],
  "correctAnswer": "C",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"70,80 180,195 265,145\" fill=\"rgba(217,119,6,.13)\" stroke=\"#d97706\" stroke-width=\"2\"/><line x1=\"70\" y1=\"195\" x2=\"265\" y2=\"145\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"70\" y1=\"195\" x2=\"180\" y2=\"195\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"180\" y1=\"195\" x2=\"265\" y2=\"145\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"70\" y1=\"195\" x2=\"70\" y2=\"80\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"180\" y1=\"195\" x2=\"180\" y2=\"80\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"265\" y1=\"145\" x2=\"265\" y2=\"30\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"70\" y1=\"80\" x2=\"180\" y2=\"80\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"180\" y1=\"80\" x2=\"265\" y2=\"30\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"70\" y1=\"80\" x2=\"265\" y2=\"30\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"70\" y1=\"195\" x2=\"222\" y2=\"170\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"70\" y1=\"80\" x2=\"222\" y2=\"170\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><circle cx=\"70\" cy=\"195\" r=\"3.2\" fill=\"#d97706\"/><text x=\"54\" y=\"211\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A</text><circle cx=\"180\" cy=\"195\" r=\"3.2\" fill=\"#d97706\"/><text x=\"184\" y=\"213\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">B</text><circle cx=\"265\" cy=\"145\" r=\"3.2\" fill=\"#d97706\"/><text x=\"273\" y=\"155\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">C</text><circle cx=\"70\" cy=\"80\" r=\"3.2\" fill=\"#d97706\"/><text x=\"50\" y=\"76\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A'</text><circle cx=\"180\" cy=\"80\" r=\"3.2\" fill=\"#d97706\"/><text x=\"184\" y=\"72\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">B'</text><circle cx=\"265\" cy=\"30\" r=\"3.2\" fill=\"#d97706\"/><text x=\"271\" y=\"26\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">C'</text><circle cx=\"222\" cy=\"170\" r=\"3.2\" fill=\"#d97706\"/><text x=\"224\" y=\"188\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">H</text><text x=\"150\" y=\"158\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"middle\">BC = 2</text><text x=\"30\" y=\"140\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">AA' = √3/2</text><text x=\"150\" y=\"120\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">∠A'HA = 30°</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Tam giác A'BC đều cạnh 2; góc giữa (A'BC) và đáy là góc A'HA = 30°</div></div>Tam giác đều $A'BC$ có diện tích $\\sqrt{3}$ nên cạnh của nó bằng $2$ (vì $\\dfrac{s^2\\sqrt{3}}{4}=\\sqrt{3}$), tức $BC=2$.\nHình chiếu của $A'BC$ lên $(ABC)$ là $ABC$ và góc giữa hai mặt phẳng bằng $30^\\circ$, nên $S_{ABC}=S_{A'BC}\\cos30^\\circ=\\sqrt{3}\\cdot\\dfrac{\\sqrt{3}}{2}=\\dfrac{3}{2}$.\nKhoảng cách từ $A$ tới $BC$ là $\\dfrac{2S_{ABC}}{BC}=\\dfrac{3}{2}$, và chiều cao lăng trụ $AA'=\\dfrac{3}{2}\\tan30^\\circ=\\dfrac{\\sqrt{3}}{2}$.\nThể tích $V=S_{ABC}\\cdot AA'=\\dfrac{3}{2}\\cdot\\dfrac{\\sqrt{3}}{2}=\\dfrac{3\\sqrt{3}}{4}$.\nChọn C.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_02",
  "sourceQuestionIndex": 30
 },
 {
  "id": 912031,
  "type": "fill_blank",
  "content": "Một người thống kê lại thời gian thực hiện các cuộc gọi điện thoại (đơn vị: giây) của người đó trong một tuần ở bảng sau:<br><table class='w-full text-center border-collapse border border-gray-300 mt-2 mb-3 text-sm'><tr><th class='border border-gray-300 p-2'>Thời gian</th><td class='border border-gray-300 p-2'>[0;60)</td><td class='border border-gray-300 p-2'>[60;120)</td><td class='border border-gray-300 p-2'>[120;180)</td><td class='border border-gray-300 p-2'>[180;240)</td><td class='border border-gray-300 p-2'>[240;300)</td><td class='border border-gray-300 p-2'>[300;360)</td></tr><tr><th class='border border-gray-300 p-2'>Số cuộc gọi</th><td class='border border-gray-300 p-2'>8</td><td class='border border-gray-300 p-2'>10</td><td class='border border-gray-300 p-2'>7</td><td class='border border-gray-300 p-2'>5</td><td class='border border-gray-300 p-2'>2</td><td class='border border-gray-300 p-2'>1</td></tr></table>Khoảng tứ phân vị của mẫu số liệu ghép nhóm trên bằng ________.",
  "options": [],
  "correctAnswer": "116,36",
  "explanation": "Mẫu có $n=8+10+7+5+2+1=33$ cuộc gọi.\nTứ phân vị thứ nhất nằm ở nhóm $[60;120)$: $Q_1=60+\\dfrac{33/4-8}{10}\\cdot60=61{,}5$.\nTứ phân vị thứ ba nằm ở nhóm $[120;180)$: $Q_3=120+\\dfrac{3\\cdot33/4-18}{7}\\cdot60=\\dfrac{1245}{7}\\approx177{,}86$.\nKhoảng tứ phân vị là $Q_3-Q_1=\\dfrac{1629}{14}\\approx116{,}36$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_02",
  "sourceQuestionIndex": 31
 },
 {
  "id": 912032,
  "type": "fill_blank",
  "content": "Một đống đất được vun thành hình một khối chóp cụt tứ giác đều có cạnh đáy lớn bằng $2\\text{ m}$, cạnh đáy nhỏ bằng $1\\text{ m}$ và chiều cao bằng $2\\text{ m}$.<br><img src='https://i.postimg.cc/SsgyKt3t/32.png' class='mt-4 mb-4 w-full max-w-xs mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Thể tích đống đất có giá trị gần nhất bằng ________ $\\text{m}^3$. <i>(Làm tròn đến chữ số thập phân thứ hai)</i>",
  "options": [],
  "correctAnswer": "4,67",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"55,200 235,200 205,80 105,80\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\" stroke-width=\"2\"/><polygon points=\"105,80 205,80 235,55 135,55\" fill=\"rgba(217,119,6,.13)\" stroke=\"#d97706\" stroke-width=\"2\"/><line x1=\"55\" y1=\"200\" x2=\"105\" y2=\"160\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"105\" y1=\"160\" x2=\"285\" y2=\"160\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"105\" y1=\"80\" x2=\"135\" y2=\"55\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"135\" y1=\"55\" x2=\"235\" y2=\"55\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"55\" y1=\"200\" x2=\"235\" y2=\"200\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"235\" y1=\"200\" x2=\"285\" y2=\"160\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"55\" y1=\"200\" x2=\"105\" y2=\"80\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"235\" y1=\"200\" x2=\"205\" y2=\"80\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"285\" y1=\"160\" x2=\"235\" y2=\"55\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"105\" y1=\"80\" x2=\"205\" y2=\"80\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"205\" y1=\"80\" x2=\"235\" y2=\"55\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"170\" y1=\"180\" x2=\"170\" y2=\"67\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><polyline points=\"181.0,180.0 181.0,169.0 170.0,169.0\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><circle cx=\"170\" cy=\"180\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"170\" cy=\"67\" r=\"3.2\" fill=\"#d97706\"/><text x=\"145\" y=\"222\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"middle\">cạnh đáy lớn 2 m, S₁ = 4</text><text x=\"170\" y=\"42\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"middle\">cạnh đáy nhỏ 1 m, S₂ = 1</text><text x=\"178\" y=\"128\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">h = 2 m</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Chóp cụt tứ giác đều: đáy lớn 2 m, đáy nhỏ 1 m, chiều cao 2 m</div></div>Đống đất là khối chóp cụt tứ giác đều có diện tích hai đáy $S_1=2^2=4\\ \\text{m}^2$, $S_2=1^2=1\\ \\text{m}^2$ và chiều cao $h=2\\ \\text{m}$.\nThể tích $V=\\dfrac{h}{3}\\left(S_1+S_2+\\sqrt{S_1S_2}\\right)=\\dfrac{2}{3}(4+1+2)=\\dfrac{14}{3}\\approx4{,}67\\ \\text{m}^3$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_02",
  "sourceQuestionIndex": 32
 },
 {
  "id": 912033,
  "type": "multiple_choice",
  "content": "Gọi $S$ là tập hợp tất cả các giá trị của tham số $m$ để bất phương trình $\\log_3(x^2-5x+m)>\\log_3(x-2)$ có tập nghiệm chứa khoảng $(2;+\\infty)$. Khẳng định nào sau đây là đúng?",
  "options": [
   "A. $S=(7;+\\infty)$.",
   "B. $S=[6;+\\infty)$.",
   "C. $S=(-\\infty;4)$.",
   "D. $S=(-\\infty;5]$."
  ],
  "correctAnswer": "A",
  "explanation": "Để bất phương trình đúng với mọi $x>2$, cần $x^2-5x+m>x-2$ với mọi $x>2$ (khi đó biểu thức trong logarit tự động dương).\nĐiều này tương đương $x^2-6x+m+2>0$ với mọi $x>2$.\nHàm $x^2-6x+m+2$ đạt giá trị nhỏ nhất tại $x=3$ bằng $m-7$, nên cần $m-7>0$, tức $m>7$.\nVậy $S=(7;+\\infty)$.\nChọn A.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_02",
  "sourceQuestionIndex": 33
 },
 {
  "id": 912034,
  "type": "true_false",
  "content": "Cho hình chóp $S.ABCD$ có đáy là hình thoi tâm $O$, đường thẳng $SO$ vuông góc với mặt phẳng $(ABCD)$. Biết $AB=SB=a$, $SO=\\frac{a\\sqrt{6}}{3}$. Gọi $M$ là trung điểm của $SA$. Mỗi phát biểu sau đây là đúng hay sai?",
  "options": [],
  "propositions": [
   "a) Góc giữa hai mặt phẳng $(SAB)$ và $(SAD)$ là góc $\\widehat{BMD}$.",
   "b) Số đo góc $\\widehat{BMO}=60^\\circ$.",
   "c) Số đo góc giữa hai mặt phẳng $(SAB)$ và $(SAD)$ là $60^\\circ$."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false",
   "2": "false"
  },
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"160,35 45,175 160,205\" fill=\"rgba(217,119,6,.13)\" stroke=\"none\" stroke-width=\"2\"/><polygon points=\"160,35 45,175 160,140\" fill=\"rgba(37,99,235,.10)\" stroke=\"none\" stroke-width=\"2\"/><line x1=\"45\" y1=\"175\" x2=\"275\" y2=\"175\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"160\" y1=\"205\" x2=\"160\" y2=\"140\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"45\" y1=\"175\" x2=\"160\" y2=\"205\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"160\" y1=\"205\" x2=\"275\" y2=\"175\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"275\" y1=\"175\" x2=\"160\" y2=\"140\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"160\" y1=\"140\" x2=\"45\" y2=\"175\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"160\" y1=\"35\" x2=\"45\" y2=\"175\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"160\" y1=\"35\" x2=\"160\" y2=\"205\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"160\" y1=\"35\" x2=\"275\" y2=\"175\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"160\" y1=\"35\" x2=\"160\" y2=\"140\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"160\" y1=\"35\" x2=\"160\" y2=\"172\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><polyline points=\"171.0,172.0 171.0,161.0 160.0,161.0\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><line x1=\"160\" y1=\"205\" x2=\"102\" y2=\"105\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"160\" y1=\"140\" x2=\"102\" y2=\"105\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"135.62012936543337\" y1=\"73.82810718850193\" x2=\"126.37987063456663\" y2=\"66.17189281149807\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"78.15261516049155\" y1=\"143.7885580592574\" x2=\"68.84738483950845\" y2=\"136.2114419407426\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><circle cx=\"160\" cy=\"35\" r=\"3.2\" fill=\"#d97706\"/><text x=\"156\" y=\"27\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">S</text><circle cx=\"45\" cy=\"175\" r=\"3.2\" fill=\"#d97706\"/><text x=\"29\" y=\"189\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A</text><circle cx=\"160\" cy=\"205\" r=\"3.2\" fill=\"#d97706\"/><text x=\"156\" y=\"225\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">B</text><circle cx=\"275\" cy=\"175\" r=\"3.2\" fill=\"#d97706\"/><text x=\"283\" y=\"189\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">C</text><circle cx=\"160\" cy=\"140\" r=\"3.2\" fill=\"#d97706\"/><text x=\"166\" y=\"136\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">D</text><circle cx=\"160\" cy=\"172\" r=\"3.2\" fill=\"#d97706\"/><text x=\"166\" y=\"188\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">O</text><circle cx=\"102\" cy=\"105\" r=\"3.2\" fill=\"#d97706\"/><text x=\"84\" y=\"101\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">M</text><text x=\"196\" y=\"120\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">AB = SB = a</text><text x=\"168\" y=\"105\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">SO = a√6/3</text><text x=\"70\" y=\"150\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">∠BMD = 90°</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: SO vuông góc đáy thoi, M trung điểm SA; BM, DM vuông góc SA, góc BMD = 90°</div></div>Từ $SB=a$ và $SO=\\dfrac{a\\sqrt{6}}{3}$ được $OB=\\sqrt{SB^2-SO^2}=\\dfrac{a}{\\sqrt{3}}$, rồi $OA=\\sqrt{AB^2-OB^2}=a\\sqrt{\\dfrac{2}{3}}$ và $SA=\\sqrt{SO^2+OA^2}=\\dfrac{2a}{\\sqrt{3}}$.\na) Vì $SB=AB=a$ và $M$ là trung điểm của $SA$ nên $BM\\perp SA$; tương tự $SD=AD=a$ nên $DM\\perp SA$.\nDo đó góc giữa $(SAB)$ và $(SAD)$ là góc $\\widehat{BMD}$: ý a) đúng.\nTa có $BM=DM=\\sqrt{a^2-SA^2/4}=a\\sqrt{\\dfrac{2}{3}}$ và $BD=2OB=\\dfrac{2a}{\\sqrt{3}}$, nên $BM^2+DM^2=BD^2$, tức $\\widehat{BMD}=90^\\circ$: ý c) sai.\nb) Với hệ trục tại $O$ (trục hoành dọc $OA$, trục tung dọc $OB$, trục cao dọc $OS$), $M\\left(\\dfrac{a\\sqrt{6}}{6};0;\\dfrac{a\\sqrt{6}}{6}\\right)$ và $B\\left(0;\\dfrac{a}{\\sqrt{3}};0\\right)$ cho $\\cos\\widehat{BMO}=\\dfrac{1}{\\sqrt{2}}$, tức $\\widehat{BMO}=45^\\circ\\ne60^\\circ$: ý b) sai.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_02",
  "sourceQuestionIndex": 34
 },
 {
  "id": 912035,
  "type": "multiple_choice",
  "content": "An và Bình cùng tham gia kỳ thi thử Tốt nghiệp THPT. Ngoài ba môn bắt buộc, An và Bình đều đăng ký thi thêm đúng hai môn tự chọn trong ba môn Vật lí, Hóa học và Sinh học. Mỗi môn tự chọn có $8$ mã đề thi khác nhau. Xác suất để An và Bình có chung đúng một môn thi tự chọn và chung một mã đề là",
  "options": [
   "A. $\\frac{1}{9}$.",
   "B. $\\frac{1}{10}$.",
   "C. $\\frac{1}{12}$.",
   "D. $\\frac{1}{24}$."
  ],
  "correctAnswer": "C",
  "explanation": "Cố định hai môn tự chọn của An.\nBình chọn $2$ trong $3$ môn: có $2$ cách chọn chung đúng một môn với An (chọn $1$ trong $2$ môn của An và môn còn lại) trên tổng số $C_3^2=3$ cách, nên xác suất chung đúng một môn là $\\dfrac{2}{3}$.\nVới môn chung đó, xác suất hai người trùng mã đề là $\\dfrac{1}{8}$.\nHai việc này độc lập nên xác suất cần tìm là $\\dfrac{2}{3}\\cdot\\dfrac{1}{8}=\\dfrac{1}{12}$.\nChọn C.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_02",
  "sourceQuestionIndex": 35
 },
 {
  "id": 912036,
  "type": "multiple_choice",
  "content": "Cho hình lăng trụ $ABC.A'B'C'$ có đáy $ABC$ là tam giác đều cạnh $a$. Hình chiếu của $A'$ lên mặt phẳng $(ABC)$ trùng với trung điểm $BC$. Biết góc giữa hai mặt phẳng $(ABB'A')$ và $(A'B'C')$ bằng $60^\\circ$. Khoảng cách $d$ giữa hai đường thẳng $B'C'$ và $AA'$ bằng bao nhiêu?",
  "options": [
   "A. $d=\\frac{3a\\sqrt{7}}{14}$.",
   "B. $d=\\frac{a\\sqrt{21}}{14}$.",
   "C. $d=\\frac{3a}{4}$.",
   "D. $d=\\frac{a\\sqrt{3}}{4}$."
  ],
  "correctAnswer": "A",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"60,195 230,195 230,110 60,110\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\" stroke-width=\"2\"/><line x1=\"60\" y1=\"195\" x2=\"230\" y2=\"195\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"230\" y1=\"195\" x2=\"145\" y2=\"130\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"145\" y1=\"130\" x2=\"60\" y2=\"195\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"60\" y1=\"195\" x2=\"60\" y2=\"110\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"230\" y1=\"195\" x2=\"230\" y2=\"110\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"145\" y1=\"130\" x2=\"145\" y2=\"45\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"60\" y1=\"110\" x2=\"230\" y2=\"110\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"145\" y1=\"45\" x2=\"60\" y2=\"110\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"145\" y1=\"45\" x2=\"230\" y2=\"110\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"145\" y1=\"195\" x2=\"145\" y2=\"45\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><polyline points=\"156.0,195.0 156.0,184.0 145.0,184.0\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><line x1=\"102.5\" y1=\"189.0\" x2=\"102.5\" y2=\"201.0\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"187.5\" y1=\"189.0\" x2=\"187.5\" y2=\"201.0\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"145\" y1=\"110\" x2=\"145\" y2=\"88\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><circle cx=\"145\" cy=\"130\" r=\"3.2\" fill=\"#d97706\"/><text x=\"127\" y=\"134\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A</text><circle cx=\"60\" cy=\"195\" r=\"3.2\" fill=\"#d97706\"/><text x=\"44\" y=\"211\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">B</text><circle cx=\"230\" cy=\"195\" r=\"3.2\" fill=\"#d97706\"/><text x=\"238\" y=\"211\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">C</text><circle cx=\"145\" cy=\"195\" r=\"3.2\" fill=\"#d97706\"/><text x=\"139\" y=\"215\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">M</text><circle cx=\"145\" cy=\"45\" r=\"3.2\" fill=\"#d97706\"/><text x=\"141\" y=\"35\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A'</text><circle cx=\"60\" cy=\"110\" r=\"3.2\" fill=\"#d97706\"/><text x=\"38\" y=\"114\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">B'</text><circle cx=\"230\" cy=\"110\" r=\"3.2\" fill=\"#d97706\"/><text x=\"238\" y=\"114\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">C'</text><text x=\"152\" y=\"100\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">d</text><text x=\"152\" y=\"150\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">h = 3a/4</text><text x=\"145\" y=\"228\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"middle\">ABC đều cạnh a, M trung điểm BC</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Hình chiếu của A' là trung điểm M của BC; khoảng cách giữa B'C' và AA' là d</div></div>Đặt $B\\left(-\\dfrac{a}{2};0;0\\right)$, $C\\left(\\dfrac{a}{2};0;0\\right)$, $A\\left(0;\\dfrac{a\\sqrt{3}}{2};0\\right)$ và $A'(0;0;h)$ vì hình chiếu của $A'$ là trung điểm $BC$.\nMặt phẳng $(A'B'C')$ song song với $(ABC)$ nên nằm ngang; mặt phẳng $(ABB'A')$ có pháp tuyến cùng phương với $\\overrightarrow{AB}\\times\\overrightarrow{AA'}=\\left(-\\dfrac{a\\sqrt{3}h}{2};\\dfrac{ah}{2};\\dfrac{a^2\\sqrt{3}}{4}\\right)$.\nGóc giữa hai mặt phẳng bằng $60^\\circ$ cho $\\dfrac{a\\sqrt{3}/4}{\\sqrt{h^2+3a^2/16}}=\\dfrac{1}{2}$, suy ra $h=\\dfrac{3a}{4}$.\nĐường thẳng $B'C'$ có hướng $(1;0;0)$, đường thẳng $AA'$ có hướng $\\left(0;-\\dfrac{a\\sqrt{3}}{2};h\\right)$;\ncông thức khoảng cách hai đường thẳng chéo nhau cho $d=\\dfrac{a\\sqrt{3}h/2}{\\sqrt{h^2+3a^2/4}}=\\dfrac{3a\\sqrt{7}}{14}$ khi $h=\\dfrac{3a}{4}$.\nChọn A.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_02",
  "sourceQuestionIndex": 36
 },
 {
  "id": 912037,
  "type": "fill_blank",
  "content": "Trong không gian $Oxyz$, cho đường thẳng $d:\\frac{x}{2}=\\frac{y-1}{-1}=\\frac{z+1}{-1}$ và điểm $A(1;1;1)$. Hai điểm $B, C$ di động trên đường thẳng $d$ sao cho mặt phẳng $(OAB)$ vuông góc với mặt phẳng $(OAC)$. Gọi điểm $B'$ là hình chiếu vuông góc của điểm $B$ lên đường thẳng $AC$. Quỹ tích các điểm $B'$ là đường tròn cố định có bán kính $r$ bằng ________. <i>(Làm tròn đến chữ số thập phân thứ hai)</i>",
  "options": [],
  "correctAnswer": "0,67",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"45,205 240,205 300,120 105,120\" fill=\"rgba(37,99,235,.08)\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><line x1=\"70\" y1=\"185\" x2=\"285\" y2=\"95\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"291\" y=\"99\" font-size=\"14\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">d</text><line x1=\"120\" y1=\"175\" x2=\"120\" y2=\"55\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"120\" y1=\"175\" x2=\"205\" y2=\"150\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"120\" y1=\"175\" x2=\"270\" y2=\"105\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polyline points=\"130.6,171.9 130.6,160.9 120.0,164.0\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><line x1=\"120\" y1=\"55\" x2=\"270\" y2=\"105\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"205\" y1=\"150\" x2=\"228\" y2=\"124\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><polyline points=\"238.0,119.5 230.7,127.7 220.7,132.2\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><ellipse cx=\"228\" cy=\"124\" rx=\"34\" ry=\"13\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\" stroke-dasharray=\"5 4\" transform=\"rotate(-24 228 124)\"/><circle cx=\"120\" cy=\"175\" r=\"3.2\" fill=\"#d97706\"/><text x=\"104\" y=\"191\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">O</text><circle cx=\"120\" cy=\"55\" r=\"3.2\" fill=\"#d97706\"/><text x=\"90\" y=\"45\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A(1;1;1)</text><circle cx=\"205\" cy=\"150\" r=\"3.2\" fill=\"#d97706\"/><text x=\"191\" y=\"168\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">B</text><circle cx=\"270\" cy=\"105\" r=\"3.2\" fill=\"#d97706\"/><text x=\"278\" y=\"109\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">C</text><circle cx=\"228\" cy=\"124\" r=\"3.2\" fill=\"#d97706\"/><text x=\"234\" y=\"116\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">B'</text><text x=\"52\" y=\"228\" font-size=\"12\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">d ⊂ (x+y+z=0), OA ⟂ OB, OC; OB ⟂ OC</text><text x=\"210\" y=\"70\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">r ≈ 0,67</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: B, C trên d với OB vuông góc OC; B' là hình chiếu của B lên AC, quỹ tích là đường tròn r ≈ 0,67</div></div>Mọi điểm của $d$ có dạng $(2t;1-t;-1-t)$ và thỏa mãn $x+y+z=0$, nên $d$ nằm trong mặt phẳng qua $O$ vuông góc với $OA$ (vì $\\overrightarrow{OA}=(1;1;1)$);\ndo đó $OA\\perp OB$ và $OA\\perp OC$.\nĐiều kiện $(OAB)\\perp(OAC)$ tương đương $(\\overrightarrow{OA}\\times\\overrightarrow{OB})\\cdot(\\overrightarrow{OA}\\times\\overrightarrow{OC})=0$, rút gọn thành $\\overrightarrow{OB}\\cdot\\overrightarrow{OC}=0$.\nChọn hệ trục trực chuẩn với hai trục đầu nằm trong mặt phẳng $x+y+z=0$ sao cho $d$ là đường thẳng $\\eta=\\sqrt{2}$ (khoảng cách từ $O$ tới $d$ bằng $\\sqrt{2}$, đạt tại $(0;1;-1)$) và trục thứ ba dọc $OA$;\nkhi đó $A(0;0;\\sqrt{3})$, $B(b;\\sqrt{2};0)$, $C(c;\\sqrt{2};0)$ với $bc+2=0$.\nHình chiếu của $B$ lên $AC$ là $B'=A+\\lambda(C-A)$ với $\\lambda=\\dfrac{(B-A)\\cdot(C-A)}{|C-A|^2}=\\dfrac{3}{c^2+5}$, tức $B'=\\left(\\dfrac{3c}{c^2+5};\\dfrac{3\\sqrt{2}}{c^2+5};\\dfrac{\\sqrt{3}(c^2+2)}{c^2+5}\\right)$.\nCác điểm này nằm trong mặt phẳng $z=\\sqrt{3}-\\sqrt{\\dfrac{3}{2}}\\,y$ và thỏa mãn $x^2=\\dfrac{3}{\\sqrt{2}}y-\\dfrac{5}{2}y^2$;\nđo khoảng cách trong mặt phẳng đó (hệ số $\\sqrt{5/2}$ theo hướng $y$) cho đường tròn $x^2+Y^2=\\dfrac{9}{20}$, bán kính $r=\\dfrac{3}{2\\sqrt{5}}\\approx0{,}67$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_02",
  "sourceQuestionIndex": 37
 },
 {
  "id": 912038,
  "type": "fill_blank",
  "content": "Một khối lập phương lớn tạo bởi $27$ khối lập phương đơn vị. Một mặt phẳng vuông góc với đường chéo của khối lập phương lớn tại trung điểm của nó. Mặt phẳng này cắt ngang (không đi qua đỉnh) ________ khối lập phương đơn vị.",
  "options": [],
  "correctAnswer": "19",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"120,85 185,117 227,172 195,215 120,215 80,150\" fill=\"rgba(217,119,6,.13)\" stroke=\"#d97706\" stroke-width=\"2.5\"/><line x1=\"55\" y1=\"215\" x2=\"185\" y2=\"215\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"185\" y1=\"215\" x2=\"185\" y2=\"85\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"185\" y1=\"85\" x2=\"55\" y2=\"85\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"55\" y1=\"85\" x2=\"55\" y2=\"215\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"130\" y1=\"170\" x2=\"260\" y2=\"170\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"260\" y1=\"170\" x2=\"260\" y2=\"40\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"260\" y1=\"40\" x2=\"130\" y2=\"40\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"130\" y1=\"40\" x2=\"130\" y2=\"170\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"55\" y1=\"215\" x2=\"130\" y2=\"170\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"185\" y1=\"215\" x2=\"260\" y2=\"170\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"185\" y1=\"85\" x2=\"260\" y2=\"40\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"55\" y1=\"85\" x2=\"130\" y2=\"40\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"98.33333333333334\" y1=\"85\" x2=\"98.33333333333334\" y2=\"215\" stroke=\"#93c5fd\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"55\" y1=\"128.33333333333334\" x2=\"185\" y2=\"128.33333333333334\" stroke=\"#93c5fd\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"98.33333333333334\" y1=\"85\" x2=\"173.33333333333334\" y2=\"40\" stroke=\"#93c5fd\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"185\" y1=\"128.33333333333334\" x2=\"260\" y2=\"83.33333333333334\" stroke=\"#93c5fd\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"141.66666666666669\" y1=\"85\" x2=\"141.66666666666669\" y2=\"215\" stroke=\"#93c5fd\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"55\" y1=\"171.66666666666669\" x2=\"185\" y2=\"171.66666666666669\" stroke=\"#93c5fd\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"141.66666666666669\" y1=\"85\" x2=\"216.66666666666669\" y2=\"40\" stroke=\"#93c5fd\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"185\" y1=\"171.66666666666669\" x2=\"260\" y2=\"126.66666666666669\" stroke=\"#93c5fd\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"55\" y1=\"215\" x2=\"260\" y2=\"40\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><circle cx=\"157\" cy=\"150\" r=\"3.2\" fill=\"#d97706\"/><text x=\"165\" y=\"166\" font-size=\"12\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">tâm</text><text x=\"160\" y=\"30\" font-size=\"14\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"middle\">x + y + z = 9/2</text><text x=\"160\" y=\"234\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"middle\">6 + 7 + 6 = 19 khối bị cắt</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Mặt phẳng x+y+z=9/2 vuông góc đường chéo tại tâm, cắt 19 khối lập phương đơn vị</div></div>Đặt khối lập phương lớn là $[0;3]^3$; mặt phẳng vuông góc với đường chéo tại trung điểm của nó là $x+y+z=\\dfrac{9}{2}$.\nKhối lập phương đơn vị $[i;i+1]\\times[j;j+1]\\times[k;k+1]$ với $i,j,k\\in\\{0;1;2\\}$ bị mặt phẳng cắt qua phần trong khi và chỉ khi $i+j+k<\\dfrac{9}{2}&lt;i+j+k+3$, tức $i+j+k\\in\\{2;3;4\\}$.\nSố bộ $(i;j;k)$ có tổng bằng $2$ là $6$, tổng bằng $3$ là $7$, tổng bằng $4$ là $6$ (đối xứng với tổng $2$).\nTổng cộng có $6+7+6=19$ khối bị cắt ngang.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_02",
  "sourceQuestionIndex": 38
 },
 {
  "id": 912039,
  "type": "multiple_choice",
  "content": "Giả sử tỉ lệ người nghiện thuốc lào tại khu vực du lịch $X$ là $10\\%$; tỉ lệ người bị bệnh phổi trong số người nghiện thuốc lào là $70\\%$, trong số người không nghiện thuốc lào là $15\\%$. Xác suất gặp ngẫu nhiên một người mà người đó nghiện thuốc lào khi biết họ bị bệnh phổi bằng",
  "options": [
   "A. $\\frac{14}{41}$.",
   "B. $\\frac{6}{13}$.",
   "C. $\\frac{4}{13}$.",
   "D. $\\frac{41}{200}$."
  ],
  "correctAnswer": "A",
  "explanation": "Gọi $A$ là biến cố nghiện thuốc lào và $B$ là biến cố bị bệnh phổi.\nTheo công thức Bayes, $P(A\\mid B)=\\dfrac{P(A)P(B\\mid A)}{P(A)P(B\\mid A)+P(\\overline{A})P(B\\mid\\overline{A})}=\\dfrac{0{,}1\\cdot0{,}7}{0{,}1\\cdot0{,}7+0{,}9\\cdot0{,}15}=\\dfrac{0{,}07}{0{,}205}=\\dfrac{14}{41}$.\nChọn A.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_02",
  "sourceQuestionIndex": 39
 },
 {
  "id": 912040,
  "type": "fill_blank",
  "content": "Một cửa hàng điện máy có doanh số bán lẻ tivi mỗi năm là $2500$ chiếc. Chi phí lưu kho là $200$ nghìn đồng/chiếc/năm. Mỗi lần đặt hàng cần đặt cọc cố định $10$ triệu đồng và sau khi nhập hàng trả thêm $3$ triệu đồng/chiếc. Biết số lượng tivi trung bình trong kho bằng một nửa số tivi mỗi lần đặt. Cửa hàng nên đặt hàng nhà sản xuất [1] lần mỗi năm và mỗi lần đặt [2] chiếc tivi để chi phí hàng tồn kho là thấp nhất. <i>(Nhập các đáp án cách nhau bởi dấu \"; \")</i>",
  "options": [],
  "correctAnswer": "5; 500",
  "explanation": "Gọi $n$ là số lần đặt hàng mỗi năm, mỗi lần đặt $q=\\dfrac{2500}{n}$ chiếc.\nTiền trả theo số chiếc ($3$ triệu đồng/chiếc) là cố định theo năm nên không ảnh hưởng việc tối ưu.\nChi phí còn lại (triệu đồng) gồm phí cố định mỗi lần đặt $10n$ và chi phí lưu kho $\\dfrac{q}{2}\\cdot0{,}2=0{,}1q=\\dfrac{250}{n}$, tổng cộng $C(n)=10n+\\dfrac{250}{n}$.\nTheo bất đẳng thức AM–GM, $C(n)\\ge2\\sqrt{10n\\cdot\\dfrac{250}{n}}=100$, đạt dấu bằng khi $10n=\\dfrac{250}{n}$, tức $n=5$.\nKhi đó mỗi lần đặt $q=\\dfrac{2500}{5}=500$ chiếc.\nĐáp án: [1] $5$ lần mỗi năm; [2] $500$ chiếc mỗi lần.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_toan_02",
  "sourceQuestionIndex": 40
 },
 {
  "id": 912041,
  "type": "true_false",
  "content": "<div class='reading-passage'><div class='reading-intro'>Đọc văn bản sau và trả lời các câu hỏi từ 1 đến 10:</div><div class='reading-title'>Đôi điều nhận định về ChatGPT</div><p><span class='reading-para-num'>[1]</span> Khi được hỏi ChatGPT có thể giải quyết vấn đề gì, Mira Murati, Giám đốc kỹ thuật của OpenAI, chỉ nhắc đến một ví dụ, không phải quảng cáo hay viết lách mà là cá nhân hóa giáo dục. “Tôi thấy rằng ChatGPT có tiềm năng cách mạng hóa cách chúng ta học. Ngày nay, có những lớp học 30 người, mọi người có cách học khác nhau nhưng nhận được cùng một chương trình giảng dạy”, Murati trả lời phỏng vấn Times. “Với các công cụ như ChatGPT, chúng ta có thể trò chuyện với AI và nó sẽ giải thích cho chúng ta hiểu một khái niệm theo cách phù hợp với mức độ hiểu biết của mình. Công cụ này có tiềm năng lớn trong việc giúp chúng ta cá nhân hóa giáo dục”.</p><p><span class='reading-para-num'>[2]</span> Tầm nhìn này đi kèm một lưu ý. “Hiện tại, ChatGPT vẫn đang trong giai đoạn thử nghiệm, vì vậy tôi không muốn nói quá chắc chắn về những vấn đề mà nó có thể giải quyết”, theo Murati, người đứng đầu nhóm phát triển nền tảng GPT-3 và các sản phẩm AI tạo sinh văn bản ChatGPT và AI tạo sinh hình ảnh DALL-E.</p><p><span class='reading-para-num'>[3]</span> ChatGPT không trả lời người dùng giống như cách hai người trò chuyện với nhau – một người đặt câu hỏi và người còn lại phản hồi bằng thông tin họ biết. Thay vào đó, khi nhận được một từ hoặc một đoạn văn bản đầu vào, dựa trên xác suất thống kê, nó sẽ chọn ra những từ có thể tiếp nối vào văn bản đó một cách trôi chảy và trông giống ngôn ngữ của con người nhất có thể.</p><p><span class='reading-para-num'>[4]</span> Trong một nghiên cứu năm 2021, các nhà nghiên cứu OpenAI chỉ ra một vấn đề với các LLM (mô hình ngôn ngữ lớn) là chúng không phản hồi đúng theo hướng mà người dùng mong muốn và đưa ra hướng khắc phục là kỹ thuật Học tăng cường với phản hồi của con người, hay Reinforcement learning with human feedback. Kỹ thuật này, cùng với mô hình GPT-3, đã tạo ra ChatGPT.</p><p><span class='reading-para-num'>[5]</span> “Câu trả lời AI đưa ra sẽ nhận được phản hồi từ người dùng, có thể là huấn luyện viên của OpenAI và phản hồi này được đưa vào để cải thiện mô hình. Về lí thuyết, kỹ thuật này có thể làm cho ChatGPT ‘hiểu ý’ người dùng hơn và tạo ra câu trả lời thỏa mãn yêu cầu hơn so với các LLM đã có”, TS Xuân Hoài cho biết. Ngoài các nền tảng cơ bản này, OpenAI có nhiều bí quyết kỹ thuật và công nghệ tích lũy sau nhiều năm nghiên cứu để có thể tạo ra mô hình với kích thước lớn, chuyên gia lưu ý.</p><p><span class='reading-para-num'>[6]</span> OpenAI tạo ra mô hình GPT đầu tiên vào năm 2018 bằng cách kết hợp kiến trúc Transformer với kỹ thuật self-supervised hay tự giám sát. Theo đó, mô hình tự lấy một văn bản, bỏ đi một phần và dựa vào phần còn lại để dự đoán phần bị lược bỏ. GPT-3 ra đời vào năm 2020, không thay đổi về nền tảng công nghệ so với hai thế hệ GPT và GPT-2, mà chỉ “phóng đại” nhiều lần lượng dữ liệu và tham số, hay số giá trị trong mạng được điều chỉnh trong quá trình đào tạo, theo Will Douglas Heaven, nhà khoa học máy tính tại MIT Technology Review. GPT-3 gây sốc trong giới công nghệ vì có hơn 175 tỉ tham số, so với 1,5 tỉ của GPT-2 ra đời trước nó một năm, và “tự học” trên 570 GB dữ liệu văn bản từ Internet.</p><p><span class='reading-para-num'>[7]</span> Công nghệ đằng sau ChatGPT gây ấn tượng, nhưng nội dung mà nó đem đến cho người học, nếu AI này được đưa vào sử dụng trong giáo dục, thì hoàn toàn ngược lại. “Tôi rất hào hứng trong vài phút đầu tiên, nhưng nhanh chóng thất vọng. ChatGPT đưa ra câu trả lời thuận tai nhưng thông tin và nội hàm không đáp ứng được câu hỏi, do các hạn chế về dữ liệu, đặc biệt là khi giao tiếp bằng tiếng Việt”, TS Tạ Hải Tùng, Hiệu trưởng Trường Công nghệ Thông tin và Truyền thông, Đại học Bách khoa Hà Nội, chia sẻ trải nghiệm sử dụng chatbot.</p><p><span class='reading-para-num'>[8]</span> Theo sau cơ chế đoán từ là thông tin sai. Các LLM lặp lại những cách dùng từ và câu có trong dữ liệu dùng để huấn luyện mô hình, còn giá trị thông tin hoàn toàn không liên quan. 570 GB văn bản dùng trong đào tạo GPT-3 được đảm bảo về chất lượng kỹ thuật theo nhiều khía cạnh, nhưng nội dung có thể đến từ bất kì đâu trên Internet - từ những trang đáng tin như Encyclopedia Britannica đến những nguồn ngẫu nhiên như bài đăng Wikipedia, Reddit hay bình luận trên một diễn đàn bất kì.</p><p><span class='reading-para-num'>[9]</span> Từ góc độ khoa học xã hội, TS Hoàng Anh Tuấn, Hiệu trưởng Trường Đại học Khoa học xã hội và Nhân văn thuộc Đại học Quốc gia Hà Nội, nói về trải nghiệm gây thất vọng tương tự. “Khi đặt một số câu hỏi mang tính đại cương, chatbot trả lời tốt, nhưng không thể trả lời một cách có ý nghĩa khi được hỏi sâu hơn hoặc lật lại vấn đề, cho thấy nó bị hạn chế ở những dữ liệu và thông tin phổ biến.”</p><p><span class='reading-para-num'>[10]</span> Với việc Việt Nam gần như không có khả năng xây dựng các mô hình với quy mô như GPT-3 hay ChatGPT, thì kịch bản sử dụng AI trong giáo dục khả thi nhất là huấn luyện các mô hình đã có dựa trên dữ liệu giáo dục Việt. “Công việc phát triển các mô hình AI tạo sinh không dành cho ‘nhà nghèo’ và tôi vẫn khẳng định chúng ta không có cơ hội để cạnh tranh, thay vào đó nên tìm cách tạo ra các ứng dụng dựa trên nền tảng đã có, như cách OpenAI tạo ra GPT dựa trên công nghệ của Google”, TS Xuân Hoài nói. Chẳng hạn, “Nếu được huấn luyện dựa trên nguồn dữ liệu mà Bộ GD&amp;ĐT kiểm chứng, ChatGPT sẽ trở thành một gia sư hữu ích”, TS Hải Tùng chia sẻ với VietnamNet. (Hoàng Nam, Báo Khoa học và phát triển, 2023, https://khoahocphattrien.vn/)</p></div>Câu 1. Dựa vào thông tin trong đoạn [1] và [2], xét tính đúng sai của các nhận định sau:",
  "options": [],
  "propositions": [
   "1. ChatGPT được nhắc đến như một giải pháp để cá nhân hóa kĩ năng viết.",
   "2. ChatGPT tỏ ra là một công cụ hữu ích trong giáo dục dù chưa thực sự hoàn thiện."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "true"
  },
  "explanation": "Nhận định 1 sai: đoạn [1] nói Mira Murati nhắc đến ví dụ “không phải quảng cáo hay viết lách mà là cá nhân hóa giáo dục”, tức ChatGPT được nhắc như giải pháp cá nhân hóa việc học, không phải cá nhân hóa kĩ năng viết.\nNhận định 2 đúng: đoạn [1] khẳng định ChatGPT có tiềm năng lớn giúp cá nhân hóa giáo dục, nhưng đoạn [2] lưu ý nó vẫn đang trong giai đoạn thử nghiệm, chưa nên nói quá chắc chắn.\nĐáp án: 1 Sai; 2 Đúng.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_02",
  "sourceQuestionIndex": 1
 },
 {
  "id": 912042,
  "type": "fill_blank",
  "content": "Câu 2. Điền một cụm từ không quá bốn tiếng từ văn bản vào chỗ trống.<br>Theo đoạn [3], cơ chế hoạt động của ChatGPT là dự đoán dần từng phần của câu trả lời. ChatGPT làm được điều này là nhờ vào ___.",
  "correctAnswer": "xác suất thống kê",
  "explanation": "Đoạn [3] giải thích ChatGPT không trả lời như con người trò chuyện, mà khi nhận văn bản đầu vào, “dựa trên xác suất thống kê, nó sẽ chọn ra những từ có thể tiếp nối vào văn bản đó một cách trôi chảy”.\nCụm từ cần điền là “xác suất thống kê”.\nĐáp án: xác suất thống kê.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_02",
  "sourceQuestionIndex": 2
 },
 {
  "id": 912043,
  "type": "drag_drop",
  "content": "Câu 3. Hoàn thành nhận định sau bằng cách kéo thả các từ vào vị trí thích hợp:<br>[1] giải thích cơ chế tự hoàn thiện của ChatGPT.<br>[2] đưa ra sự so sánh giữa các phiên bản GPT.<br>[3] cho rằng còn sớm để đánh giá ChatGPT.",
  "choices": [
   "TS Hoàng Anh Tuấn",
   "TS Xuân Hoài",
   "TS Tạ Hải Tùng",
   "Mira Murati",
   "Will Douglas Heaven"
  ],
  "correctAnswer": [
   "TS Xuân Hoài",
   "Will Douglas Heaven",
   "Mira Murati"
  ],
  "explanation": "Đoạn [5]: TS Xuân Hoài giải thích cơ chế phản hồi của người dùng được đưa vào để cải thiện mô hình, giúp ChatGPT “hiểu ý” người dùng hơn — cơ chế tự hoàn thiện.\nĐoạn [6]: Will Douglas Heaven nhận xét GPT-3 không thay đổi nền tảng công nghệ so với GPT và GPT-2 mà chỉ phóng đại dữ liệu, tham số — sự so sánh giữa các phiên bản GPT.\nĐoạn [2]: Mira Murati lưu ý ChatGPT vẫn đang thử nghiệm nên chưa muốn nói quá chắc chắn — còn sớm để đánh giá.\nĐáp án: TS Xuân Hoài; Will Douglas Heaven; Mira Murati.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_02",
  "sourceQuestionIndex": 3
 },
 {
  "id": 912044,
  "type": "multiple_choice",
  "content": "Câu 4. Điều nào sau đây đúng về GPT-3?",
  "options": [
   "A. GPT-3 được phát triển mạnh mẽ nhất vào năm 2020.",
   "B. GPT-3 chứa lượng thông tin khổng lồ.",
   "C. GPT-3 có tiền thân là mô hình “Học tăng cường”.",
   "D. GPT-3 có nhiều đột phá về kỹ thuật so với thế hệ trước."
  ],
  "correctAnswer": "B",
  "explanation": "Đoạn [6] cho biết GPT-3 có hơn 175 tỉ tham số, so với 1,5 tỉ của GPT-2, và “tự học” trên 570 GB dữ liệu văn bản từ Internet — tức chứa lượng thông tin/dữ liệu khổng lồ.\nPhương án D sai vì đoạn [6] nói GPT-3 không thay đổi nền tảng công nghệ so với hai thế hệ trước;\nphương án C sai vì Học tăng cường với phản hồi của con người kết hợp với GPT-3 tạo ra ChatGPT (đoạn [4]), không phải tiền thân của GPT-3.\nĐáp án: B.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_02",
  "sourceQuestionIndex": 4
 },
 {
  "id": 912045,
  "type": "multiple_select",
  "content": "Câu 5. Những nhận định nào sau đây không đúng về ChatGPT? Chọn nhiều đáp án.",
  "options": [
   "A. ChatGPT được các chuyên gia thích sau vài phút trải nghiệm.",
   "B. ChatGPT rất hạn chế khi đối đáp bằng tiếng Việt.",
   "C. ChatGPT ghi điểm với chuyên gia về nội dung trả lời.",
   "D. ChatGPT thường khai thác những thông tin đơn giản."
  ],
  "correctAnswer": [
   "A",
   "C"
  ],
  "explanation": "Câu hỏi yêu cầu chọn nhận định không đúng.\nPhương án A không đúng: đoạn [7], TS Tạ Hải Tùng chỉ hào hứng vài phút đầu rồi nhanh chóng thất vọng.\nPhương án C không đúng: đoạn [7] nói công nghệ gây ấn tượng nhưng nội dung ChatGPT đem đến cho người học thì “hoàn toàn ngược lại”, câu trả lời thuận tai nhưng thông tin không đáp ứng câu hỏi.\nPhương án B đúng vì đoạn [7] nêu hạn chế đặc biệt khi giao tiếp bằng tiếng Việt; phương án D đúng vì đoạn [9] nói chatbot chỉ trả lời tốt các câu hỏi đại cương, bị hạn chế ở dữ liệu phổ biến.\nĐáp án: A, C.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_02",
  "sourceQuestionIndex": 5
 },
 {
  "id": 912046,
  "type": "true_false",
  "content": "Câu 6. Theo đoạn [8], xét tính đúng sai của các nhận định sau:",
  "options": [],
  "propositions": [
   "1. ChatGPT không có khả năng chọn lọc nguồn dữ liệu tin cậy.",
   "2. Cách LLM đưa ra phản hồi cho người dùng dựa trên giá trị thông tin."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false"
  },
  "explanation": "Nhận định 1 đúng: đoạn [8] nói 570 GB văn bản huấn luyện GPT-3 có nội dung đến từ bất kì đâu trên Internet, từ Encyclopedia Britannica đến bài đăng Wikipedia, Reddit hay bình luận diễn đàn — mô hình không chọn lọc nguồn tin cậy.\nNhận định 2 sai: đoạn [8] khẳng định các LLM lặp lại cách dùng từ, câu trong dữ liệu huấn luyện, “còn giá trị thông tin hoàn toàn không liên quan”, nên phản hồi không dựa trên giá trị thông tin.\nĐáp án: 1 Đúng; 2 Sai.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_02",
  "sourceQuestionIndex": 6
 },
 {
  "id": 912047,
  "type": "fill_blank",
  "content": "Câu 7. Điền một cụm từ không quá hai tiếng từ đoạn [9] vào chỗ trống.<br>Theo TS Hoàng Anh Tuấn, ChatGPT chưa thật sự thông thái. Nó chỉ có thể đưa ra câu trả lời hợp lí cho những vấn đề ___.",
  "correctAnswer": "đại cương",
  "explanation": "Đoạn [9]: TS Hoàng Anh Tuấn nhận xét “Khi đặt một số câu hỏi mang tính đại cương, chatbot trả lời tốt, nhưng không thể trả lời một cách có ý nghĩa khi được hỏi sâu hơn hoặc lật lại vấn đề”.\nTừ cần điền là “đại cương”.\nĐáp án: đại cương.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_02",
  "sourceQuestionIndex": 7
 },
 {
  "id": 912048,
  "type": "drag_drop",
  "content": "Câu 8. Hoàn thành nhận định sau bằng cách kéo thả các từ vào vị trí thích hợp:<br>Theo các chuyên gia, tiềm năng ứng dụng ChatGPT trong giáo dục Việt Nam không nằm ở việc xây dựng kho trí tuệ nhân tạo [1], mà nên dựa vào nguồn dữ liệu [2] có sẵn trong nước. Bằng cách này, ChatGPT sẽ mang tính [3] hơn và thiết thực hơn với người dùng.",
  "choices": [
   "hữu ích",
   "tạo sinh",
   "đáng tin",
   "phong phú",
   "địa phương"
  ],
  "correctAnswer": [
   "tạo sinh",
   "địa phương",
   "hữu ích"
  ],
  "explanation": "Đoạn [10] cho rằng Việt Nam gần như không có khả năng xây dựng các mô hình quy mô như GPT-3 hay ChatGPT, nên kịch bản khả thi nhất là huấn luyện các mô hình đã có dựa trên dữ liệu giáo dục Việt;\nnếu được huấn luyện trên nguồn dữ liệu được Bộ GD&ĐT kiểm chứng, ChatGPT sẽ trở thành một gia sư hữu ích.\nVậy thứ tự đúng là: trí tuệ nhân tạo tạo sinh — nguồn dữ liệu địa phương — mang tính hữu ích hơn.\nĐáp án: tạo sinh; địa phương; hữu ích.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_02",
  "sourceQuestionIndex": 8
 },
 {
  "id": 912049,
  "type": "true_false",
  "content": "Câu 9. Dựa vào thông tin trong văn bản, xét tính đúng sai cho mỗi nhận định sau:",
  "options": [],
  "propositions": [
   "1. Nửa đầu văn bản tác giả chủ yếu giải thích công nghệ cốt lõi của ChatGPT.",
   "2. Nửa sau văn bản tác giả tập trung phân tích các điểm yếu của ChatGPT.",
   "3. Việt Nam có thể mang tính địa phương vào trong mô hình ChatGPT và khiến nó trở nên tốt hơn."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "true",
   "2": "true"
  },
  "explanation": "Nhận định 1 đúng: nửa đầu văn bản (đoạn [1]–[6]) chủ yếu giới thiệu tiềm năng giáo dục và giải thích công nghệ cốt lõi của ChatGPT: đoán từ theo xác suất thống kê, Học tăng cường với phản hồi của con người, nền tảng GPT-3.\nNhận định 2 đúng: nửa sau (đoạn [7]–[10]) tập trung vào hạn chế, điểm yếu: nội dung không đáp ứng, thông tin sai, chỉ trả lời tốt câu hỏi đại cương.\nNhận định 3 đúng: đoạn [10] đề xuất huấn luyện mô hình đã có dựa trên dữ liệu giáo dục Việt để ChatGPT trở thành gia sư hữu ích.\nĐáp án: 1 Đúng; 2 Đúng; 3 Đúng.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_02",
  "sourceQuestionIndex": 9
 },
 {
  "id": 912050,
  "type": "multiple_choice",
  "content": "Câu 10. Chủ đề chính của bài viết là gì?",
  "options": [
   "A. Tiềm năng tăng trưởng của ChatGPT",
   "B. Cách thức hoạt động của ChatGPT",
   "C. Quá trình phát triển của ChatGPT",
   "D. Tính ứng dụng của ChatGPT"
  ],
  "correctAnswer": "D",
  "explanation": "Toàn bài xoay quanh việc ChatGPT có thể ứng dụng đến đâu, đặc biệt trong giáo dục: tiềm năng cá nhân hóa giáo dục (đoạn [1]), những hạn chế khi dùng thật (đoạn [7]–[9]) và kịch bản ứng dụng khả thi ở Việt Nam (đoạn [10]).\nCách thức hoạt động và quá trình phát triển chỉ được nêu để lí giải cho khả năng ứng dụng đó.\nChủ đề chính là tính ứng dụng của ChatGPT.\nĐáp án: D.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_02",
  "sourceQuestionIndex": 10
 },
 {
  "id": 912051,
  "type": "multiple_choice",
  "content": "<div class='reading-passage'><div class='reading-intro'>Đọc văn bản sau và trả lời các câu hỏi từ 11 đến 20:</div><div class='reading-title'>VÌ SAO TIẾNG VIỆT KHÔNG CÙNG NGUỒN GỐC VỚI TIẾNG HÁN?</div><p><span class='reading-para-num'>[0]</span> Mối quan hệ giữa tiếng Việt với tiếng Hán là mối quan tâm lớn xưa nay của người Việt và là đối tượng nghiên cứu của giới ngôn ngữ học Việt Nam cũng như quốc tế trong gần 150 năm nay. Nhiều kết quả nghiên cứu liên quan đã được công bố đưa ra lí giải vì sao tiếng Việt không cùng nguồn gốc với tiếng Hán.</p><p><span class='reading-para-num'>[1]</span> Khi nghiên cứu nguồn gốc ngôn ngữ, cần định vị ngôn ngữ đó thuộc vào nhóm, nhánh nào, cuối cùng thuộc ngữ hệ nào. Ngữ hệ là tên gọi chung một tập hợp các ngôn ngữ có cùng nguồn gốc; như vậy các ngôn ngữ khác ngữ hệ thì không có chung nguồn gốc. Sách “Lịch sử ngôn ngữ người Việt” có nêu vấn đề mà cha cố J. S. Theurel từng đưa ra nhận xét “tiếng Việt phần lớn bắt nguồn từ tiếng Hán” – được ghi trong cuốn Dictionarium Anamitico – Latinum (Từ điển Annam-Latin) của Theurel, ấn hành tại Kẻ Sở năm 1872. Nhận xét này dựa trên chứng cớ hiển nhiên là trong tiếng Việt có rất nhiều từ gốc Hán và có một số hiện tượng ngữ pháp rất giống tiếng Hán, vì thế được một số người tán đồng, hình thành quan điểm cho rằng ngôn ngữ của người Việt có nguồn gốc từ tiếng Hán, tiếng Việt thuộc ngữ hệ Hán-Tạng, nghĩa là tiếng Việt, tiếng Hán có chung ngữ hệ, tức chung nguồn gốc. Từ đó suy ra người Việt có nguồn gốc ở phương Bắc, về sau di cư xuống miền Nam.</p><p><span class='reading-para-num'>[2]</span> Năm 1912, nhà khoa học người Pháp ở Viện Viễn Đông Bác cổ Henri Maspéro (1883-1945) nhận định tiếng Việt có nguồn gốc nhóm tiếng Thái (Taic). Căn cứ vào những chứng cớ mới rất chi tiết và có tính hệ thống chủ yếu về ngữ âm, dựa trên lập luận chặt chẽ, Maspero đưa ra những kết luận thuyết phục được giới ngôn ngữ học suốt nửa thế kỷ sau đó, thậm chí sang thế kỷ XXI vẫn có người ủng hộ. Hiện nay ta biết, tiếng Thái thuộc ngữ hệ Tai-Kadai, khác với ngữ hệ của Hán ngữ, như vậy nghĩa là Maspéro cho rằng tiếng Việt không cùng nguồn gốc với tiếng Hán. Nhưng đến các năm 1953, 1954 và 1966, một nhà ngôn ngữ học người Pháp rất nổi tiếng là Andre-Georges Haudricourt (1911-1996) công bố mấy bài báo phản bác quan điểm nói trên, cho rằng tiếng Việt có nguồn gốc Môn-Khmer, thuộc ngữ hệ Nam Á (Austroasiatic), nghĩa là không cùng nguồn gốc với tiếng Thái hoặc tiếng Hán. Lập luận của Haudricourt rất vững chắc và có nhiều chứng minh đầy sức thuyết phục, được nhiều nhà ngôn ngữ học Việt Nam và nước ngoài tán thành.</p><p><span class='reading-para-num'>[3]</span> Trong nghiên cứu, các học giả đều xem xét mối quan hệ đối ứng từ vựng giữa tiếng Việt với các ngôn ngữ đối chiếu và chia từ vựng làm hai lớp: từ cơ bản và từ văn hóa. “Từ cơ bản” là những từ vựng thông dụng nhất, như từ mô tả các bộ phận cơ thể con người (chân, tay, mắt, mũi), từ nhân xưng (bố, mẹ, con, tôi, tao, mày), tên các vật xung quanh (nhà, cửa, trời, đất, trăng, sao), số đếm (một, hai, ba), tên gia súc (chó, mèo, trâu, bò, lợn), nhu cầu sống (ăn, uống, bú, ỉa, đái), cảm nhận (đau, giận, vui, buồn), v.v…, là những từ liên quan tới nguồn gốc con người, nguồn gốc ngôn ngữ, là những từ con trẻ nói được khi bắt đầu biết nói, chưa bị ảnh hưởng của ngôn ngữ khác. Từ thuần Việt trong tiếng Việt hoặc từ thuần Hán trong tiếng Hán đều thuộc loại từ cơ bản. Những từ ngữ có được sau khi tiếp xúc với một nền văn hóa khác thì thuộc loại “từ văn hóa”, thường là những từ có tính chất trừu tượng, khái niệm thuộc lĩnh vực văn hóa, ví dụ: đông, tây, đạo, lý. Từ văn hóa thường xuất hiện sau từ cơ bản hàng nghìn năm, vì thế nó không có liên quan đến nguồn gốc ngôn ngữ. Khi xác định nguồn gốc ngôn ngữ, nhất thiết phải dựa vào các từ cơ bản mà không dựa vào các từ văn hóa.</p><p><span class='reading-para-num'>[4]</span> Từ Hán-Việt là từ vay mượn của chữ Hán. Nhờ mượn thêm từ ngoại nên kho từ vựng tiếng Việt tăng lên nhiều và ngày càng tăng. Năm 1912 Maspéro nói từ Hán-Việt chiếm 60% tổng số từ tiếng Việt. Năm 2001 Cao Xuân Hạo nói tỷ lệ này là 70%. Nghĩa là chữ Hán vào Việt Nam đã làm số lượng từ tiếng Việt tăng 2,5-3 lần. Trong thực tế, người Việt dùng từ rất linh hoạt, như ghép với từ thuần Việt (tái đàn, cận nghèo) hoặc ghép từ Hán-Việt với nhau không theo quy tắc giữ gốc Hán (bán dẫn, giải ngân), cho nên kho từ vựng tiếng Việt có khả năng tăng vô hạn. Từ Hán-Việt còn giúp người Việt thuận lợi chuyển ngữ các từ vựng ngoại văn: khi ấy chỉ cần đọc âm Hán-Việt của từ Hán hoặc từ Kanji mà người Trung Quốc hoặc người Nhật chuyển ngữ từ ngoại văn đó, là được kết quả. Ví dụ từ tiếng Anh “pragmatism”, người Nhật chuyển sang chữ Kanji là 用主義, ta đọc Hán-Việt là “thực dụng chủ nghĩa”, được ngay kết quả cần tìm. Tóm lại sáng kiến phiên âm chữ Hán thành từ Hán-Việt đã giúp người Việt thuận lợi tiếp nhận chữ Hán mà hoàn toàn không nói tiếng Hán, đồng thời làm cho kho từ vựng tiếng Việt có khả năng phát triển hầu như vô hạn. Đây là một thành tựu kiệt xuất về ngôn ngữ học của tổ tiên ta.</p><p><span class='reading-para-num'>[5]</span> Thế nhưng không thể vì tiếng Việt có nhiều từ gốc Hán mà cho rằng tiếng Việt có nguồn gốc ở tiếng Hán, bởi lẽ từ Hán-Việt không phải là từ cơ bản, mà thuộc lớp từ văn hóa, chỉ xuất hiện sau khi người Việt tiếp xúc văn hóa Trung Hoa, tức khi nước ta bị Triệu Đà thôn tính và người Việt bắt đầu học Hán ngữ, nghĩa là sau từ thuần Việt nhiều nghìn năm, do đó từ Hán-Việt dù nhiều đến đâu cũng không ảnh hưởng gì đến nguồn gốc tiếng Việt. Khi so sánh các từ thuần Việt với các từ thuần Hán, cũng không thấy từ thuần Việt nào có âm đọc giống với từ thuần Hán tương ứng. Sự khác nhau về từ cơ bản chứng tỏ tiếng Việt không cùng nguồn gốc với tiếng Hán. Điều đó còn được chứng tỏ ở chỗ tiếng Việt có ngữ âm phong phú (gấp 14 lần tiếng Hán) và ngữ pháp khác tiếng Hán. Từ Hán-Việt được dùng theo ngữ pháp tiếng Việt, do đó người Trung Quốc không thể nghe hiểu câu tiếng Việt có nhiều từ Hán-Việt, tuy rằng nhìn chữ thì hiểu. Nói cách khác, tiếng Việt tuyệt đối không phải là một phương ngữ của tiếng Hán. (Theo Nguyễn Hải Hoành, Vì sao Tiếng Việt không cùng nguồn gốc với tiếng Hán, đăng trên https://tiasang.com.vn/van-hoa/, ngày 28/10/2023)</p></div>Câu 11. Bài viết đã đề cập tới nhiệm vụ gì của ngành ngôn ngữ học Việt Nam?",
  "options": [
   "A. Đưa ra căn cứ về nguồn gốc của ngôn ngữ tiếng Việt.",
   "B. Tìm ra điểm khác biệt của tiếng Việt và tiếng Hán.",
   "C. Chỉ ra sự đồng nhất giữa tiếng Việt và tiếng Hán.",
   "D. Nêu lên mối quan hệ về ngôn ngữ và lịch sử dân tộc."
  ],
  "correctAnswer": "A",
  "explanation": "Đoạn [0] nêu mối quan hệ giữa tiếng Việt và tiếng Hán là đối tượng nghiên cứu của giới ngôn ngữ học trong gần 150 năm, và nhiều kết quả nghiên cứu đã đưa ra lí giải vì sao tiếng Việt không cùng nguồn gốc với tiếng Hán.\nTức nhiệm vụ được đề cập là đưa ra căn cứ về nguồn gốc của tiếng Việt, không phải chỉ ra sự đồng nhất giữa hai ngôn ngữ.\nĐáp án: A.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_02",
  "sourceQuestionIndex": 11
 },
 {
  "id": 912052,
  "type": "multiple_choice",
  "content": "Câu 12. Theo bài viết, phương pháp được các nhà ngôn ngữ học sử dụng để xác định nguồn gốc của một ngôn ngữ là gì?",
  "options": [
   "A. Xác định nhóm ngôn ngữ mà ngôn ngữ đó thuộc vào.",
   "B. Phân tích đặc điểm và xác định ngữ hệ ngôn ngữ.",
   "C. Phân vùng địa lý và phân nhóm, nhánh ngôn ngữ.",
   "D. Đối chiếu ngôn ngữ tương đồng và xác định ngữ hệ."
  ],
  "correctAnswer": "B",
  "explanation": "Đoạn [1] viết: “Khi nghiên cứu nguồn gốc ngôn ngữ, cần định vị ngôn ngữ đó thuộc vào nhóm, nhánh nào, cuối cùng thuộc ngữ hệ nào.\nNgữ hệ là tên gọi chung một tập hợp các ngôn ngữ có cùng nguồn gốc”.\nVậy phương pháp là phân tích đặc điểm và xác định ngữ hệ của ngôn ngữ.\nĐáp án: B.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_02",
  "sourceQuestionIndex": 12
 },
 {
  "id": 912053,
  "type": "multiple_choice",
  "content": "Câu 13. “Theo nhận xét của cha cố J. S. Theurel, ngôn ngữ của người Việt có nguồn gốc từ tiếng Hán do người Việt có nguồn gốc từ phương Bắc sau đó di cư xuống phía Nam của sông Dương Tử” là đúng hay sai?",
  "options": [
   "A. Đúng.",
   "B. Sai."
  ],
  "correctAnswer": "B",
  "explanation": "Đoạn [1] cho biết nhận xét của cha cố J.\nS.\nTheurel “tiếng Việt phần lớn bắt nguồn từ tiếng Hán” dựa trên chứng cớ trong tiếng Việt có nhiều từ gốc Hán và một số hiện tượng ngữ pháp giống tiếng Hán.\nViệc suy ra người Việt có nguồn gốc ở phương Bắc rồi di cư xuống miền Nam là hệ quả của quan điểm ấy, không phải nguyên nhân/căn cứ của nhận xét, và văn bản cũng không nhắc sông Dương Tử.\nNhận định nêu sai quan hệ nguyên nhân nên sai.\nĐáp án: B.\nSai.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_02",
  "sourceQuestionIndex": 13
 },
 {
  "id": 912054,
  "type": "drag_drop",
  "content": "Câu 14. Hoàn thành câu sau bằng cách kéo thả các từ vào đúng vị trí:<br>Quan điểm của cha cố J. S. Theurel về nguồn gốc của tiếng Việt dựa trên một số hiện tượng [1] tương đồng với tiếng Hán được đưa ra vào năm [2] nhận được sự tán đồng của nhiều người, nhưng đến năm [3], học giả Henri Maspéro đã cung cấp thêm nhiều chứng cớ mới trong việc nghiên cứu [4] để khẳng định tiếng Việt có nguồn gốc từ tiếng Thái.",
  "choices": [
   "1912",
   "tiếng Việt",
   "ngữ âm",
   "1872",
   "ngữ pháp"
  ],
  "correctAnswer": [
   "ngữ pháp",
   "1872",
   "1912",
   "ngữ âm"
  ],
  "explanation": "Đoạn [1]: nhận xét của Theurel ghi trong từ điển ấn hành năm 1872, dựa trên nhiều từ gốc Hán và một số hiện tượng ngữ pháp rất giống tiếng Hán.\nĐoạn [2]: năm 1912, Henri Maspéro căn cứ vào chứng cớ mới chủ yếu về ngữ âm để nhận định tiếng Việt có nguồn gốc nhóm tiếng Thái.\nVậy thứ tự đúng là: ngữ pháp — 1872 — 1912 — ngữ âm.\nĐáp án: ngữ pháp; 1872; 1912; ngữ âm.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_02",
  "sourceQuestionIndex": 14
 },
 {
  "id": 912055,
  "type": "fill_blank",
  "content": "Câu 15. Tìm từ thích hợp (không quá hai tiếng) để hoàn thành nhận định sau:<br>Những căn cứ khoa học và giả thuyết về nguồn gốc của tiếng Việt do học giả Henri Maspéro (1883-1945) đưa ra vào năm 1912 đã ___ được giới ngôn ngữ học suốt thế kỷ XX, thậm chí, sang cả thế kỷ XXI vẫn có nhiều người ủng hộ.",
  "correctAnswer": "thuyết phục",
  "explanation": "Đoạn [2] viết Maspéro đưa ra “những kết luận thuyết phục được giới ngôn ngữ học suốt nửa thế kỷ sau đó, thậm chí sang thế kỷ XXI vẫn có người ủng hộ”.\nTừ cần điền là “thuyết phục”.\nĐáp án: thuyết phục.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_02",
  "sourceQuestionIndex": 15
 },
 {
  "id": 912056,
  "type": "drag_drop",
  "content": "Câu 16. Hoàn thành câu sau bằng cách kéo thả các từ vào đúng vị trí:<br>Có rất nhiều lí giải khác nhau về nguồn gốc của tiếng Việt: [1] cho rằng tiếng Việt có nguồn gốc từ tiếng Hán, [2] lại đưa ra lập luận dựa trên nguyên tắc ngữ âm để khẳng định tiếng Việt thuộc ngữ hệ Tai-Kadai, còn [3] lại cho rằng tiếng Việt thuộc ngữ hệ Nam Á.",
  "choices": [
   "học giả",
   "cha cố",
   "Henri Maspéro",
   "Theurel",
   "Haudricourt"
  ],
  "correctAnswer": [
   "Theurel",
   "Henri Maspéro",
   "Haudricourt"
  ],
  "explanation": "Đoạn [1]: Theurel cho rằng tiếng Việt phần lớn bắt nguồn từ tiếng Hán.\nĐoạn [2]: Henri Maspéro dựa trên chứng cớ ngữ âm cho rằng tiếng Việt có nguồn gốc nhóm tiếng Thái — tiếng Thái thuộc ngữ hệ Tai-Kadai, khác ngữ hệ của Hán ngữ.\nCũng đoạn [2]: Haudricourt phản bác, cho rằng tiếng Việt có nguồn gốc Môn-Khmer, thuộc ngữ hệ Nam Á.\nĐáp án: Theurel; Henri Maspéro; Haudricourt.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_02",
  "sourceQuestionIndex": 16
 },
 {
  "id": 912057,
  "type": "multiple_choice",
  "content": "Câu 17. Trong việc xác định nguồn gốc của ngôn ngữ, các nhà nghiên cứu xem xét dựa trên việc phân loại từ ngữ như thế nào?",
  "options": [
   "A. Từ cơ bản và từ văn hóa.",
   "B. Từ cơ bản và từ thường dùng.",
   "C. Từ Hán-Việt và từ thuần Việt.",
   "D. Từ thuần Việt và từ ngoại lai."
  ],
  "correctAnswer": "A",
  "explanation": "Đoạn [3] nêu rõ các học giả chia từ vựng làm hai lớp: từ cơ bản và từ văn hóa; khi xác định nguồn gốc ngôn ngữ, nhất thiết phải dựa vào các từ cơ bản mà không dựa vào các từ văn hóa, vì từ văn hóa xuất hiện sau khi tiếp xúc với nền văn hóa khác và không liên quan đến nguồn gốc ngôn ngữ.\nĐáp án: A.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_02",
  "sourceQuestionIndex": 17
 },
 {
  "id": 912058,
  "type": "multiple_choice",
  "content": "Câu 18. Theo bài viết, vì sao từ Hán-Việt không được coi là từ cơ bản?",
  "options": [
   "A. Nhóm từ này xuất hiện sau khi người Việt tiếp xúc với văn hóa Trung Hoa.",
   "B. Nhóm từ này chỉ chiếm một phần nhỏ trong số từ được sử dụng của tiếng Việt.",
   "C. Nhóm từ này được dùng phổ biến trong đời sống xã hội phong kiến Việt Nam.",
   "D. Nhóm từ này có xu hướng bị thay thế bằng những từ vay mượn của tiếng Pháp."
  ],
  "correctAnswer": "A",
  "explanation": "Đoạn [5] giải thích từ Hán-Việt không phải từ cơ bản mà thuộc lớp từ văn hóa, chỉ xuất hiện sau khi người Việt tiếp xúc văn hóa Trung Hoa, khi nước ta bị Triệu Đà thôn tính và người Việt bắt đầu học Hán ngữ — tức sau từ thuần Việt nhiều nghìn năm.\nVì vậy dù nhiều đến đâu, từ Hán-Việt cũng không ảnh hưởng đến nguồn gốc tiếng Việt.\nĐáp án: A.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_02",
  "sourceQuestionIndex": 18
 },
 {
  "id": 912059,
  "type": "multiple_choice",
  "content": "Câu 19. Theo bài viết, từ Hán-Việt thường được dùng theo cách nào trong tiếng Việt?",
  "options": [
   "A. Các từ Hán-Việt luôn được sử dụng theo nghĩa gốc Hán.",
   "B. Các từ Hán-Việt thường được ghép với từ thuần Việt.",
   "C. Các từ Hán-Việt thường được dùng với ngữ pháp tiếng Hán.",
   "D. Các từ Hán-Việt chỉ được dùng trong lĩnh vực văn hóa."
  ],
  "correctAnswer": "B",
  "explanation": "Đoạn [4] cho biết người Việt dùng từ rất linh hoạt, như ghép từ Hán-Việt với từ thuần Việt (tái đàn, cận nghèo) hoặc ghép từ Hán-Việt với nhau không theo quy tắc giữ gốc Hán (bán dẫn, giải ngân).\nĐoạn [5] cũng nhấn mạnh từ Hán-Việt được dùng theo ngữ pháp tiếng Việt, nên các phương án A và C đều sai.\nĐáp án: B.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_02",
  "sourceQuestionIndex": 19
 },
 {
  "id": 912060,
  "type": "multiple_choice",
  "content": "Câu 20. Khi so sánh các từ thuần Việt với các từ tiếng Hán, điều gì chứng tỏ tiếng Việt không cùng nguồn gốc với tiếng Hán?",
  "options": [
   "A. Sự khác biệt về từ vựng.",
   "B. Sự khác biệt về ngữ âm.",
   "C. Sự khác biệt về từ cơ bản.",
   "D. Sự khác biệt về lịch sử."
  ],
  "correctAnswer": "C",
  "explanation": "Đoạn [5] viết: “Khi so sánh các từ thuần Việt với các từ thuần Hán, cũng không thấy từ thuần Việt nào có âm đọc giống với từ thuần Hán tương ứng.\nSự khác nhau về từ cơ bản chứng tỏ tiếng Việt không cùng nguồn gốc với tiếng Hán.” Vậy điều chứng tỏ là sự khác biệt về từ cơ bản.\nĐáp án: C.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_02",
  "sourceQuestionIndex": 20
 },
 {
  "id": 912061,
  "type": "fill_blank",
  "content": "<div class='p-4 mb-5 bg-slate-50 border-l-4 border-purple-500 rounded-r-xl text-sm text-gray-700 leading-relaxed'><b>Đọc văn bản sau và trả lời các câu hỏi từ 1 đến 5:</b><br>Vào một ngày hè đẹp trời, khi nhìn thấy chuồn chuồn bay lượn trên đồng cỏ xanh, bạn đã bao giờ tự hỏi tại sao chuồn chuồn lại có thể bay lơ lửng trong không trung. Trong bài này chúng ta sẽ xem xét một số khía cạnh động lực học trong chuyển động bay lơ lửng của chuồn chuồn để giải đáp bí ẩn đó. Giả thiết khối lượng của chuồn chuồn $m = 0{,}1\\text{ g}$. Giá trị gia tốc trọng trường $g = 9{,}8\\text{ m/s}^2$.<br>Khi bay, hai cánh của chuồn chuồn đập nhanh đến mức chúng có thể bay lơ lửng trên không trung ở một điểm cố định (Hình 1). Các chuyển động của cánh có tác dụng giữ ổn định ngang và tạo lực nâng cần thiết để thắng lực hấp dẫn. Lực nâng là kết quả của quá trình đập cánh xuống. Khi cánh đẩy không khí xung quanh xuống thì phản lực do không khí tác động lên cánh sẽ đẩy chuồn chuồn bay lên. Trong quá trình chuyển động vuốt cánh lên, lực hấp dẫn khiến chuồn chuồn rơi tự do một khoảng $h = 0{,}1\\text{ mm}$ so với vị trí ban đầu. Sau đó, chuyển động đập cánh xuống tạo ra một lực hướng lên để đưa chuồn chuồn trở lại vị trí ban đầu. Tổng thời gian đập cánh xuống và vuốt cánh lên là một chu kì đập cánh. Do đó, vị trí thẳng đứng của chuồn chuồn dao động lên xuống theo tần số của nhịp đập cánh.<br>Công thức tính quãng đường vật rơi tự do: $h = \\frac{1}{2}gt^2$ với $t$ là thời gian rơi.<br><img src='file/vlcma-kh02-cau01a.png' class='mt-3 mb-3 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'><i>Hình 1. Ảnh minh hoạ chuyển động bay lơ lửng của chuồn chuồn trong không khí</i><br>Trong quá trình chuyển động của cánh chuồn chuồn, một phần cơ năng của cánh được tích trữ dưới dạng thế năng đàn hồi qua một khối cơ có chức năng giống như cao su (chất resilin) ở khớp cánh (Hình 2).<br><img src='file/vlcma-kh02-cau01b.png' class='mt-3 mb-3 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'><i>Hình 2. Minh hoạ khối cơ đàn hồi của cánh chuồn chuồn</i><br>Trong quá trình đi lên của cánh, khối cơ bị kéo căng và động năng của cánh được chuyển thành thế năng đàn hồi tích trữ ở khối cơ. Một cách gần đúng có thể giả thiết rằng quá trình co giãn của lớp cơ đàn hồi này tuân theo định luật Hooke với hệ số đàn hồi $k = \\frac{E.S}{\\ell}$, trong đó $E$ là hệ số Young của khối cơ ($\\text{N/m}^2$), $\\ell$ là chiều dài (m) và $S$ là tiết diện khối cơ ($\\text{m}^2$).<br>Thế năng đàn hồi (đơn vị J) được tính theo công thức $W = \\frac{1}{2}k.(\\Delta\\ell)^2$, trong đó $\\Delta\\ell$ là độ biến dạng của khối cơ (m).<br>Để đơn giản, ta giả thiết trong quá trình đập cánh xuống của chuồn chuồn thì lực đập cánh là không đổi và bằng không khi vuốt cánh lên. Bỏ qua tác động của gió và lực đẩy Archimedes trong không khí.</div>Điền số tự nhiên thích hợp vào ô trống:<br>Giả thiết thời gian chuyển động vuốt cánh lên và chuyển động đập cánh xuống là gần bằng nhau. Tổng thời gian chuyển động trong một chu kì đập cánh của chuồn chuồn xấp xỉ bằng ___ (ms).",
  "options": [],
  "correctAnswer": "9",
  "explanation": "Khi vuốt cánh lên, chuồn chuồn rơi tự do $h=0{,}1\\text{ mm}=10^{-4}\\text{ m}$.\nTừ $h=\\frac{1}{2}gt^2$ suy ra thời gian vuốt lên $t=\\sqrt{\\frac{2h}{g}}=\\sqrt{\\frac{2\\cdot10^{-4}}{9{,}8}}\\approx4{,}5\\cdot10^{-3}\\text{ s}=4{,}5\\text{ ms}$.\nThời gian đập xuống gần bằng thời gian vuốt lên nên chu kì $T\\approx2t\\approx9{,}0\\text{ ms}$.\nĐáp án: 9.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_02",
  "sourceQuestionIndex": 1
 },
 {
  "id": 912062,
  "type": "multiple_choice",
  "content": "Khi vuốt cánh lên, lực tác dụng lên cơ gần bằng không, chuồn chuồn rơi tự do dưới tác dụng của trọng lực và chuồn chuồn đi xuống một đoạn $h$. Để giữ cho chuồn chuồn ở trạng thái bay lơ lửng trong không trung thì độ lớn lực trung bình mà cánh chuồn chuồn phải đập vào không khí trong quá trình đập cánh xuống là",
  "options": [
   "A. $1{,}96\\cdot10^{-3}\\text{ N}$.",
   "B. $0{,}98\\cdot10^{-3}\\text{ N}$.",
   "C. $1{,}96\\text{ N}$.",
   "D. $0{,}49\\cdot10^{-3}\\text{ N}$."
  ],
  "correctAnswer": "A",
  "explanation": "Trọng lượng chuồn chuồn $mg=10^{-4}.9{,}8=0{,}98\\cdot10^{-3}\\text{ N}$.\nTrong nửa chu kì vuốt lên lực nâng bằng 0, trong nửa chu kì đập xuống lực nâng trung bình là $F$.\nĐể lơ lửng, lực nâng trung bình trong cả chu kì phải cân bằng trọng lượng: $\\frac{0+F}{2}=mg$, suy ra $F=2mg=1{,}96\\cdot10^{-3}\\text{ N}$.\nChọn A.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_02",
  "sourceQuestionIndex": 2
 },
 {
  "id": 912063,
  "type": "true_false",
  "content": "Chuyển động của cánh chuồn chuồn được điều khiển bởi hai cơ đại diện là cơ A và cơ B. Giả thiết rằng lực do cơ A tạo ra được tác dụng lên cánh theo quy tắc đòn bẩy với điểm tựa là khớp cánh (có hình dạng như một vòng tròn nhỏ trong hình vẽ).<br><img src='file/vlcma-kh02-cau03.png' class='mt-3 mb-3 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'><i>Hình 3. Mô tả hoạt động của các khối cơ cánh khi vận động vuốt cánh lên và đập cánh xuống của chuồn chuồn</i><br>Xét tính đúng sai của các khẳng định sau:",
  "options": [],
  "propositions": [
   "1) Nếu điểm tác dụng lực của cơ A càng xa điểm tựa khớp cánh, thì lực cần thiết để nâng cánh sẽ càng lớn.",
   "2) Khi chuồn chuồn đập cánh xuống, cơ A co lại và cơ B thả lỏng."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "false"
  },
  "explanation": "1) Sai: theo quy tắc đòn bẩy, điểm tác dụng lực càng xa điểm tựa thì cánh tay đòn càng lớn, mômen lực tạo ra với cùng một lực càng lớn nên lực cần thiết để nâng cánh càng nhỏ, không phải càng lớn.\n2) Sai: nhìn Hình 3, khi đập cánh xuống cơ B phình to (co lại) còn cơ A dài ra (thả lỏng); ngược lại khi vuốt cánh lên cơ A co.\nVậy cả hai khẳng định đều sai.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_02",
  "sourceQuestionIndex": 3
 },
 {
  "id": 912064,
  "type": "multiple_choice",
  "content": "Giả sử chiều dài của cánh chuồn chuồn $L = 1\\text{ cm}$. Trong quá trình đập cánh thì góc mở giữa trường hợp vuốt cánh lên và đập cánh xuống bằng $70^\\circ$. Công suất cần thiết sinh ra bởi cơ cánh của chuồn chuồn để duy trì trạng thái lơ lửng bằng bao nhiêu?<br><img src='file/vlcma-kh02-cau04.png' class='mt-3 mb-3 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'><i>Hình 4. Mô tả góc mở cánh của chuồn chuồn trong một chu kì đập cánh khi bay lơ lửng</i><br>Giả thiết áp suất do cánh tác dụng được phân bố đều trên diện tích của cánh và do đó có lực do mỗi cánh tạo ra tác dụng thông qua một điểm duy nhất ở phần giữa của cánh. Tâm của cánh di chuyển theo phương thẳng đứng một khoảng là $d$.",
  "options": [
   "A. $1{,}24\\text{ mW}$.",
   "B. $0{,}0112\\text{ mW}$.",
   "C. $0{,}62\\text{ mW}$.",
   "D. $2{,}48\\text{ mW}$."
  ],
  "correctAnswer": "A",
  "explanation": "Tâm cánh ở giữa cánh, cách khớp $L/2$; cánh quét góc $70^\\circ$ đối xứng qua phương ngang nên độ dịch chuyển thẳng đứng của tâm cánh $d=2.\\frac{L}{2}\\sin35^\\circ=L\\sin35^\\circ\\approx0{,}01\\cdot0{,}574=5{,}74\\cdot10^{-3}\\text{ m}$.\nLực đập xuống tổng cộng (Câu 2) $F=1{,}96\\cdot10^{-3}\\text{ N}$, công sinh ra trong một lần đập xuống $A=F.d\\approx1{,}96\\cdot10^{-3}.5{,}74\\cdot10^{-3}\\approx1{,}12\\cdot10^{-5}\\text{ J}$.\nChu kì đập cánh $T\\approx9{,}0\\cdot10^{-3}\\text{ s}$ (Câu 1) nên công suất trung bình $P=\\frac{A}{T}\\approx\\frac{1{,}12\\cdot10^{-5}}{9{,}0\\cdot10^{-3}}\\approx1{,}24\\cdot10^{-3}\\text{ W}=1{,}24\\text{ mW}$.\nChọn A.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_02",
  "sourceQuestionIndex": 4
 },
 {
  "id": 912065,
  "type": "multiple_choice",
  "content": "Cho hệ số Young của khối cơ bằng $E = 1{,}8\\cdot10^6\\text{ N/m}^2$. Giả thiết khối cơ có cấu tạo hình trụ với chiều dài $\\ell = 2\\cdot10^{-2}\\text{ cm}$ và tiết diện $S = 4\\cdot10^{-4}\\text{ cm}^2$. Khi vuốt cánh, độ giãn cực đại $\\Delta\\ell$ của khối cơ đàn hồi bằng $50\\%$ so với chiều dài $\\ell$ ban đầu. Trong quá trình đập cánh của chuồn chuồn, phần động năng đã được chuyển hoá thành thế năng đàn hồi tích trữ ở 2 khối cơ bằng bao nhiêu?",
  "options": [
   "A. $3{,}6\\cdot10^{-6}\\text{ J}$.",
   "B. $1{,}8\\cdot10^{-6}\\text{ J}$.",
   "C. $7{,}2\\cdot10^{-6}\\text{ J}$.",
   "D. $14{,}4\\cdot10^{-6}\\text{ J}$."
  ],
  "correctAnswer": "A",
  "explanation": "Đổi đơn vị: $\\ell=2\\cdot10^{-4}\\text{ m}$, $S=4\\cdot10^{-8}\\text{ m}^2$.\nHệ số đàn hồi $k=\\frac{ES}{\\ell}=\\frac{1{,}8\\cdot10^6\\cdot4.10^{-8}}{2\\cdot10^{-4}}=360\\text{ N/m}$.\nĐộ giãn cực đại $\\Delta\\ell=0{,}5\\ell=10^{-4}\\text{ m}$.\nThế năng đàn hồi một khối cơ $W=\\frac{1}{2}k(\\Delta\\ell)^2=\\frac{1}{2}.360.(10^{-4})^2=1{,}8\\cdot10^{-6}\\text{ J}$.\nHai khối cơ tích trữ $2W=3{,}6\\cdot10^{-6}\\text{ J}$.\nChọn A.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_02",
  "sourceQuestionIndex": 5
 },
 {
  "id": 912066,
  "type": "multiple_choice",
  "content": "<div class='p-4 mb-5 bg-slate-50 border-l-4 border-purple-500 rounded-r-xl text-sm text-gray-700 leading-relaxed'><b>Đọc văn bản sau và trả lời các câu hỏi từ 6 đến 10:</b><br>Dạ dày, nằm ngay dưới cơ hoành, có hai vai trò chính trong quá trình tiêu hoá. Chức năng đầu tiên là lưu trữ. Với thành rất đàn hồi và các nếp gấp giống như đàn accordion (đàn phong cầm), dạ dày có thể căng ra để chứa khoảng $2\\text{ L}$ thức ăn và chất lỏng. Chức năng chính thứ hai là chế biến thực phẩm thành dạng huyền phù lỏng. Hỗn dịch của thức ăn và dịch dạ dày được gọi là nhũ trấp.<br>Hai thành phần của dịch vị giúp hoá lỏng thức ăn trong dạ dày. Đầu tiên, hydrochloric acid (HCl) phá vỡ chất nền ngoại bào. Nồng độ HCl cao đến mức dịch vị đủ acid để hoà tan đinh sắt (và tiêu diệt hầu hết vi khuẩn). Độ pH của dịch này làm biến tính (mở các nếp gấp) protein trong thực phẩm, làm tăng khả năng tiếp xúc của các liên kết peptide của chúng. Các liên kết lộ ra sau đó bị tác động bởi thành phần thứ hai của dịch vị – một protease, hoặc enzyme tiêu hoá protein, được gọi là pepsin. Không giống như hầu hết các enzyme, pepsin thích nghi để hoạt động tốt nhất trong môi trường có tính acid cao. Bằng cách phá vỡ các liên kết peptide, nó cắt protein thành các polypeptide nhỏ hơn và tiếp tục làm lộ ra thành phần bên trong của các mô được tiêu hoá. Tuy nhiên, HCl và pepsin không tiêu hoá niêm mạc dạ dày nhờ có chất nhầy và tốc độ phân chia tế bào niêm mạc nhanh.<br>Mặc dù được bảo vệ bởi nhiều cơ chế, những vùng thương tổn ở lớp niêm mạc dạ dày (ổ loét) vẫn có thể xuất hiện. Qua hàng thập kỉ, các nhà khoa học cho rằng, những ổ loét này được gây ra bởi căng thẳng tâm lí và do bài tiết thừa acid. Tuy nhiên đến năm 1982, Barry Marshall và Robin Warren đã tìm ra tác nhân gây ra loét dạ dày, đó chính là vi khuẩn <i>Helicobacter pylori</i>.<br><img src='file/vlcma-kh02-cau06.png' class='mt-3 mb-3 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'><i>Hình 1. Dạ dày và sự bài tiết của dạ dày (Nguồn: N.A. Campbell, Urry, Cain, Wasserman, Minorsky, Orr (2021). Biology. Pearson Education, Inc. Twelfth edition, pp.907.)</i></div>Môi trường nào dưới đây phù hợp nhất cho hoạt động của pepsin?",
  "options": [
   "A. Môi trường có pH = 2.",
   "B. Môi trường có pH = 5.",
   "C. Môi trường có pH = 7.",
   "D. Môi trường có pH = 12."
  ],
  "correctAnswer": "A",
  "explanation": "Bài đọc nêu pepsin thích nghi để hoạt động tốt nhất trong môi trường có tính acid cao, tức pH rất thấp như dịch vị dạ dày.\nTrong các lựa chọn, pH = 2 là môi trường acid mạnh nhất, phù hợp nhất.\nChọn A.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_02",
  "sourceQuestionIndex": 6
 },
 {
  "id": 912067,
  "type": "drag_drop",
  "content": "Kéo ô thích hợp thả vào vị trí tương ứng để hoàn thành nhận định sau:<br>Xét cơ chế gây ra bệnh viêm loét dạ dày, trong môi trường pH thấp, [1] <i>Helicobacter pylori</i> (HP) tiết ra chất phá huỷ [2], khiến khả năng bảo vệ niêm mạc dạ dày giảm.",
  "choices": [
   "liên kết peptide",
   "chất nhầy",
   "virus",
   "vi khuẩn"
  ],
  "correctAnswer": [
   "vi khuẩn",
   "chất nhầy"
  ],
  "explanation": "<i>Helicobacter pylori</i> là vi khuẩn gây loét dạ dày (bài đọc).\nLớp chất nhầy là hàng rào bảo vệ niêm mạc dạ dày khỏi HCl và pepsin; HP tiết chất phá huỷ lớp chất nhầy này nên niêm mạc mất khả năng bảo vệ.\nThứ tự điền: vi khuẩn; chất nhầy.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_02",
  "sourceQuestionIndex": 7
 },
 {
  "id": 912068,
  "type": "true_false",
  "content": "Xét tính đúng sai của các nhận định về dạ dày và sự bài tiết của dạ dày dưới đây:",
  "options": [],
  "propositions": [
   "1) Độ pH trong dạ dày thấp do có HCl.",
   "2) Pepsin là protease có khả năng tiêu hoá protein và có thể gây hại cho dạ dày."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "true"
  },
  "explanation": "1) Đúng: tế bào đỉnh tiết HCl làm dịch vị có tính acid mạnh, pH thấp.\n2) Đúng: pepsin là protease cắt liên kết peptide của protein; nếu lớp chất nhầy bảo vệ bị phá vỡ, pepsin (cùng HCl) có thể tiêu hoá, gây hại niêm mạc dạ dày.\nCả hai đều đúng.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_02",
  "sourceQuestionIndex": 8
 },
 {
  "id": 912069,
  "type": "drag_drop",
  "content": "Dựa vào Hình 1, kéo ô thích hợp thả vào vị trí tương ứng để hoàn thành nhận định sau:<br>[1]: Được tiết ra bởi [2], sau đó bị biến đổi.<br>[3]: Được tiết ra bởi [4], tham gia biến đổi chất ban đầu để hình thành enzyme tiêu hoá và giúp tiêu diệt vi khuẩn.",
  "choices": [
   "Pepsin",
   "tế bào đỉnh",
   "Hydrochloric acid",
   "tế bào chính",
   "Pepsinogen"
  ],
  "correctAnswer": [
   "Pepsinogen",
   "tế bào chính",
   "Hydrochloric acid",
   "tế bào đỉnh"
  ],
  "explanation": "Theo Hình 1: tế bào chính tiết pepsinogen (dạng bất hoạt), sau đó HCl biến pepsinogen thành pepsin hoạt động.\nTế bào đỉnh tiết hydrochloric acid (HCl); HCl vừa hoạt hoá pepsinogen thành enzyme pepsin, vừa giúp tiêu diệt vi khuẩn.\nThứ tự điền: Pepsinogen; tế bào chính; Hydrochloric acid; tế bào đỉnh.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_02",
  "sourceQuestionIndex": 9
 },
 {
  "id": 912070,
  "type": "true_false",
  "content": "Xét tính đúng sai của các khẳng định sau:",
  "options": [],
  "propositions": [
   "1) Bệnh nhân bị trào ngược acid (đang uống một loại thuốc làm tăng độ pH của dạ dày) không nên uống nhiều nước cam, nước chanh.",
   "2) Nhờ có lớp chất nhầy mà niêm mạc dạ dày không thể bị tổn thương bởi HCl, pepsin và các tác nhân khác.",
   "3) Pepsinogen không thể tiêu hoá niêm mạc dạ dày."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false",
   "2": "true"
  },
  "explanation": "1) Đúng: nước cam, nước chanh có tính acid, uống nhiều sẽ làm tăng acid dạ dày, đi ngược tác dụng của thuốc làm tăng pH và làm nặng trào ngược.\n2) Sai: chất nhầy chỉ bảo vệ một phần; bài đọc nêu ổ loét vẫn xuất hiện, ví dụ do vi khuẩn HP phá huỷ lớp nhầy, nên không thể khẳng định niêm mạc không thể bị tổn thương.\n3) Đúng: pepsinogen là dạng bất hoạt của pepsin nên không tiêu hoá được niêm mạc dạ dày.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_02",
  "sourceQuestionIndex": 10
 },
 {
  "id": 912071,
  "type": "multiple_select",
  "content": "<div class='p-4 mb-5 bg-slate-50 border-l-4 border-purple-500 rounded-r-xl text-sm text-gray-700 leading-relaxed'><b>Đọc văn bản sau và trả lời các câu hỏi từ 11 đến 15:</b><br>Độ pH đặc trưng cho tính acid, base và có thang đo từ 1 – 14; trong trường hợp pH = 7 môi trường ở trạng thái trung tính, độ pH &gt; 7 dung dịch có tính kiềm (base) còn độ pH &lt; 7 dung dịch có tính acid. Công thức tính độ pH như sau: $\\text{pH} = -\\log[\\text{H}^+]$. Khi pH = 7 có nghĩa là nồng độ ion hydrogen $[\\text{H}^+] = 10^{-7}\\text{ M}$.<br>Độ pH của đất ảnh hưởng lớn đến nồng độ của ion $\\text{Al}^{3+}$. Khi pH = 5,0 nồng độ của các ion $\\text{Al}^{3+}$ khoảng $0{,}14\\text{ mg/L}$, còn khi pH = 6,0 nồng độ $\\text{Al}^{3+}$ chỉ bằng $1{,}4\\cdot10^{-4}\\text{ mg/L}$. pH của đất có ảnh hưởng rất lớn đến sự sinh trưởng và phát triển của nhiều loại cây trồng.<br>Cây lúa nước sinh trưởng và phát triển tốt trong đất có pH khoảng 5 – 7. Nếu đất trồng lúa có pH &lt; 5, người ta khử chua bằng cách bón thêm vôi $\\text{Ca(OH)}_2$. Liều lượng bón vôi tuỳ thuộc vào độ pH hiện tại của đất và loại cây trồng. Dưới đây là hướng dẫn tham khảo:<br>– Đất chua nhẹ (pH 5,5 – 6,5): Bón khoảng 200 – 300 kg vôi/ha;<br>– Đất chua vừa (pH 4,5 – 5,5): Bón 400 – 600 kg vôi/ha;<br>– Đất chua nặng (pH dưới 4,5): Bón 800 – 1000 kg vôi/ha.<br>Đất chua thường không sử dụng phân đạm ammonium chloride vì sẽ làm tăng độ chua của đất.<br>Cẩm tú cầu là một chi thực vật có tên <i>Hydrangea</i> với 50 – 60 loài phổ biến trên khắp thế giới. Đặc biệt loài cẩm tú cầu lá to – <i>Hydrangea macrophylla</i>, hoa có thể có các màu đỏ, tím, trắng hoặc xanh lam. Điều thú vị là màu sắc của hoa cẩm tú cầu chủ yếu được quyết định bởi lượng ion $\\text{Al}^{3+}$ mà cây hấp thụ được. Ion $\\text{Al}^{3+}$ sẽ kết hợp với một số sắc tố trong cây và tạo ra hoa có màu sắc khác nhau. Độ pH của đất lại ảnh hưởng trực tiếp đến khả năng hấp thụ ion $\\text{Al}^{3+}$ của cây. Vì vậy, người làm vườn có thể điều chỉnh độ pH của đất và làm thay đổi màu sắc của hoa. Trong đất tương đối chua (pH &lt; 6), hoa cẩm tú cầu có màu xanh lam do trong môi trường đất chua, ion $\\text{Al}^{3+}$ dễ hoà tan và cây hấp thụ được nhiều ion $\\text{Al}^{3+}$ hơn, các ion $\\text{Al}^{3+}$ được cây hấp thụ tương tác với sắc tố anthocyanin trong cây. Trong đất trung tính pH = 7, hoa cẩm tú cầu có màu trắng sữa. Ngược lại, trong các loại đất mang tính kiềm, hoa cẩm tú cầu có màu đỏ.<br><i>(Nguồn: Nguyễn Thế Đặng, Nguyễn Thế Hùng (1999), Giáo trình đất, Chương 7: Giáo trình Khoa học đất – Các hợp chất nhôm và vấn đề độ chua, NXB Nông nghiệp.)</i></div>Độ pH của đất có ảnh hưởng lớn đến năng suất, chất lượng của cây trồng. Những nhận định nào sau đây là đúng?",
  "options": [
   "A. Cây lúa nước có thể sinh trưởng tốt trong đất có pH từ 5 – 7.",
   "B. Để cải tạo đất chua, người ta thường bón vôi $\\text{Ca(OH)}_2$ cho đất.",
   "C. Có thể bón phân đạm ammonium chloride $\\text{NH}_4\\text{Cl}$ cho đất trồng lúa bị chua.",
   "D. Để cải tạo đất kiềm, người ta thường bón vôi $\\text{Ca(OH)}_2$ cho đất."
  ],
  "correctAnswer": [
   "A",
   "B"
  ],
  "explanation": "A đúng: bài đọc nêu lúa nước sinh trưởng tốt ở pH 5 – 7.\nB đúng: bón vôi $\\text{Ca(OH)}_2$ để khử chua, nâng pH đất.\nC sai: ammonium chloride làm tăng độ chua nên đất chua thường không dùng phân này.\nD sai: vôi có tính base, chỉ dùng cải tạo đất chua, không dùng cho đất kiềm.\nChọn A và B.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_02",
  "sourceQuestionIndex": 11
 },
 {
  "id": 912072,
  "type": "multiple_choice",
  "content": "Một nhà vườn được đặt hàng 10 chậu hoa cẩm tú cầu màu xanh lam (loại 1), 10 chậu hoa cẩm tú cầu màu trắng sữa (loại 2) và 10 chậu hoa cẩm tú cầu màu hồng (loại 3). Phương án nào trồng cây nào sau đây là phù hợp?",
  "options": [
   "A. Loại 1 có $\\text{pH}_{\\text{đất}} < 6$, loại 2 có $\\text{pH}_{\\text{đất}} = 7$, loại 3 có $\\text{pH}_{\\text{đất}} > 7$.",
   "B. Loại 1 có $\\text{pH}_{\\text{đất}} = 7$, loại 2 và loại 3 có $\\text{pH}_{\\text{đất}} > 7$.",
   "C. Loại 1 và 2 có $\\text{pH}_{\\text{đất}} < 6$, loại 3 có $\\text{pH}_{\\text{đất}} > 7$.",
   "D. Loại 1 có $\\text{pH}_{\\text{đất}} < 6$, loại 2 và loại 3 có $\\text{pH}_{\\text{đất}} = 7$."
  ],
  "correctAnswer": "A",
  "explanation": "Theo bài đọc: đất chua pH &lt; 6 cho hoa xanh lam (loại 1); đất trung tính pH = 7 cho hoa trắng sữa (loại 2);\nđất kiềm pH &gt; 7 cho hoa đỏ/hồng (loại 3).\nPhương án A khớp cả ba.\nChọn A.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_02",
  "sourceQuestionIndex": 12
 },
 {
  "id": 912073,
  "type": "true_false",
  "content": "Xét tính đúng sai cho các phát biểu sau:",
  "options": [],
  "propositions": [
   "1) Độ chua của đất chỉ có ảnh hưởng gián tiếp đến màu hoa cẩm tú cầu.",
   "2) Để làm tăng độ pH của đất cần bón thêm vôi $\\text{Ca(OH)}_2$ cho đất.",
   "3) Bón phân đạm ammonium chloride cho đất chua sẽ làm nồng độ ion $\\text{Al}^{3+}$ trong đất giảm.",
   "4) Độ chua của đất không ảnh hưởng lớn đến năng suất, chất lượng của cây lúa nước."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "true",
   "2": "false",
   "3": "false"
  },
  "explanation": "1) Đúng: độ chua tác động qua trung gian nồng độ $\\text{Al}^{3+}$ cây hấp thụ được; $\\text{Al}^{3+}$ kết hợp sắc tố anthocyanin mới quyết định màu hoa, nên ảnh hưởng là gián tiếp.\n2) Đúng: vôi $\\text{Ca(OH)}_2$ là base, trung hoà acid làm pH đất tăng.\n3) Sai: ammonium chloride làm đất chua thêm (pH giảm) nên nồng độ $\\text{Al}^{3+}$ hoà tan tăng, không giảm.\n4) Sai: bài đọc khẳng định pH đất ảnh hưởng rất lớn đến sinh trưởng cây trồng, lúa chỉ tốt ở pH 5 – 7.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_02",
  "sourceQuestionIndex": 13
 },
 {
  "id": 912074,
  "type": "drag_drop",
  "content": "Kéo ô thích hợp thả vào vị trí tương ứng để hoàn thành các câu sau:<br>Một loại đất có chứa nhiều cation $\\text{Al}^{3+}$, đây là loại đất có môi trường [1]. Kết quả đo độ pH của loại đất này là từ 4,0 – 4,5. Loại đất này nếu trồng lúa thì cho năng suất [2]. Bón thêm vôi bột vào loại đất này, pH đã tăng lên 5,0 – 5,5. Nồng độ của cation hydrogen $\\text{H}^+$ trong đất sau khi bón vôi bột đã giảm khoảng [3] lần. Lượng vôi bón cho loại đất trên vào khoảng [4] kg trên 1 ha.",
  "choices": [
   "800 - 1000",
   "base",
   "thấp",
   "10",
   "100",
   "400 - 600",
   "cao",
   "acid"
  ],
  "correctAnswer": [
   "acid",
   "thấp",
   "10",
   "800 - 1000"
  ],
  "explanation": "Đất nhiều $\\text{Al}^{3+}$ hoà tan là đất chua, môi trường acid (pH 4,0 – 4,5 &lt; 5, ngoài khoảng tốt 5 – 7 của lúa) nên trồng lúa năng suất thấp. pH tăng 1 đơn vị (4,0–4,5 lên 5,0–5,5) thì $[\\text{H}^+]=10^{-\\text{pH}}$ giảm $10^1=10$ lần.\nĐất pH dưới 4,5 là đất chua nặng, hướng dẫn bón 800 – 1000 kg vôi/ha.\nThứ tự điền: acid; thấp; 10; 800 - 1000.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_02",
  "sourceQuestionIndex": 14
 },
 {
  "id": 912075,
  "type": "fill_blank",
  "content": "Điền số tự nhiên hoặc từ (không quá một tiếng) thích hợp vào ô trống:<br>Khi $\\text{pH}_{\\text{đất}} = 5{,}0$ nồng độ của các ion $\\text{Al}^{3+}$ khoảng $0{,}14\\text{ mg/L}$, còn khi $\\text{pH}_{\\text{đất}} = 6{,}0$ nồng độ $\\text{Al}^{3+}$ chỉ bằng $1{,}4\\cdot10^{-4}\\text{ mg/L}$. Sự thay đổi pH 1 đơn vị dẫn đến sự thay đổi nồng độ của $\\text{Al}^{3+}$ khoảng ___ lần. Cation $\\text{Al}^{3+}$ trong đất chua được cây hấp thụ tương tác với sắc tố anthocyanin tạo ra hoa cẩm tú cầu màu xanh lam. Độ pH của đất đã ảnh hưởng đến màu sắc của hoa cẩm tú cầu một cách ___ tiếp. Để làm giảm nồng độ cation $\\text{Al}^{3+}$ trong đất, cần bón ___ cho đất.",
  "options": [],
  "correctAnswer": "1000; gián; vôi",
  "explanation": "Tỉ số nồng độ $\\text{Al}^{3+}$: $\\frac{0{,}14}{1{,}4\\cdot10^{-4}}=1000$ lần khi pH thay đổi 1 đơn vị. pH ảnh hưởng màu hoa qua trung gian lượng $\\text{Al}^{3+}$ hấp thụ nên là ảnh hưởng gián tiếp.\nBón vôi nâng pH, làm $\\text{Al}^{3+}$ kết tủa, giảm nồng độ trong đất.\nĐáp án: 1000; gián; vôi.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_02",
  "sourceQuestionIndex": 15
 },
 {
  "id": 912076,
  "type": "multiple_choice",
  "content": "<div class='p-4 mb-5 bg-slate-50 border-l-4 border-purple-500 rounded-r-xl text-sm text-gray-700 leading-relaxed'><b>Đọc văn bản sau và trả lời các câu hỏi từ 16 đến 20:</b><br>Hải quỳ có hình dạng trông giống như thực vật, nhưng thực chất chúng là động vật săn mồi. Tên của chúng được đặt theo tên của một loài thực vật có hoa trên mặt đất. Chúng là động vật không xương sống. Để bảo vệ bản thân, chúng sẽ bám vào các vật thể chắc chắn dưới đáy biển, chẳng hạn như tảng đá lớn hoặc các rạn san hô. Hải quỳ có thể thay đổi hình dạng cơ thể của chúng để thích nghi được với những thay đổi trong môi trường sống của chúng. Ví dụ, khi dòng hải lưu mạnh, hải quỳ sẽ giảm thể tích bên trong của nó để giảm diện tích bề mặt tiếp xúc với dòng hải lưu. Chúng cũng lợi dụng dòng nước để lấy thức ăn và chất dinh dưỡng cũng như loại bỏ các chất thải.<br>Hầu hết các loài hải quỳ đều có mối quan hệ cộng sinh với loài tảo biển có tên khoa học là <i>Zooxanthellae</i>. Đây là những sinh vật quang dưỡng, chất thải của chúng làm nguồn thức ăn cho hải quỳ. Ngoài ra hải quỳ còn cộng sinh với cá hề – loài cá miễn nhiễm với các xúc tu của hải quỳ. Cá hề giúp hải quỳ làm sạch các xúc tu, và quá trình này đem lại nguồn thức ăn cho chúng. Hơn thế nữa, cá hề còn được bảo vệ khỏi những kẻ săn mồi tiềm ẩn nhờ các xúc tu chứa nọc độc của hải quỳ.<br>Hải quỳ sinh sản bằng cách giải phóng tinh trùng và trứng qua miệng xuống biển. Trứng thụ tinh sẽ phát triển thành ấu trùng planula. Hải quỳ cũng sinh sản vô tính, bằng cách mọc chồi.<br>Hình dưới đây cho thấy giải phẫu cắt ngang mặt bên trong của một con hải quỳ.<br><img src='file/vlcma-kh02-cau16.png' class='mt-3 mb-3 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'><i>Hình 1. Cấu tạo cắt dọc của hải quỳ</i></div>Miệng của hải quỳ nằm ở vị trí nào?",
  "options": [
   "A. Phía dưới hầu.",
   "B. Nằm dưới cùng.",
   "C. Bên trên xúc tu.",
   "D. Ở chính giữa."
  ],
  "correctAnswer": "D",
  "explanation": "Theo Hình 1, miệng nằm ở chính giữa đĩa miệng, phía trên hầu, được bao quanh bởi các xúc tu;\nkhông nằm dưới hầu, dưới cùng hay bên trên xúc tu.\nChọn D.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_02",
  "sourceQuestionIndex": 16
 },
 {
  "id": 912077,
  "type": "drag_drop",
  "content": "Sinh vật [1] là những sinh vật sử dụng nguồn năng lượng từ [2] và nguồn carbon từ [3]. Còn sinh vật [4] là những sinh vật sử dụng nguồn năng lượng và nguồn carbon từ [5].",
  "choices": [
   "hóa dị dưỡng",
   "hợp chất hữu cơ",
   "ánh sáng mặt trời",
   "carbon dioxide",
   "quang tự dưỡng"
  ],
  "correctAnswer": [
   "quang tự dưỡng",
   "ánh sáng mặt trời",
   "carbon dioxide",
   "hóa dị dưỡng",
   "hợp chất hữu cơ"
  ],
  "explanation": "Sinh vật quang tự dưỡng (như tảo <i>Zooxanthellae</i> trong bài) dùng năng lượng ánh sáng mặt trời và nguồn carbon từ carbon dioxide để quang hợp.\nSinh vật hóa dị dưỡng lấy cả năng lượng và carbon từ hợp chất hữu cơ.\nThứ tự điền: quang tự dưỡng; ánh sáng mặt trời; carbon dioxide; hóa dị dưỡng; hợp chất hữu cơ.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_02",
  "sourceQuestionIndex": 17
 },
 {
  "id": 912078,
  "type": "multiple_choice",
  "content": "Hình thức sinh sản của hải quỳ là gì?",
  "options": [
   "A. Chỉ sinh sản vô tính.",
   "B. Chỉ sinh sản hữu tính.",
   "C. Cả sinh sản vô tính và sinh sản hữu tính.",
   "D. Không sinh sản."
  ],
  "correctAnswer": "C",
  "explanation": "Bài đọc nêu hải quỳ sinh sản hữu tính bằng cách giải phóng tinh trùng và trứng (trứng thụ tinh thành ấu trùng planula), đồng thời cũng sinh sản vô tính bằng cách mọc chồi.\nVậy có cả hai hình thức.\nChọn C.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_02",
  "sourceQuestionIndex": 18
 },
 {
  "id": 912079,
  "type": "multiple_choice",
  "content": "Mối quan hệ cộng sinh giữa hải quỳ và cá hề được thể hiện như thế nào?",
  "options": [
   "A. Hải quỳ cung cấp thức ăn cho cá hề, còn cá hề giúp bảo vệ hải quỳ khỏi những kẻ thù tự nhiên.",
   "B. Hải quỳ bảo vệ cá hề khỏi những kẻ thù tự nhiên, còn cá hề giúp làm sạch các xúc tu và thu hút các con mồi đến cho hải quỳ.",
   "C. Hải quỳ sử dụng cá hề làm thức ăn, trứng của cá hề được hải quỳ nuôi dưỡng và bảo vệ.",
   "D. Hải quỳ và cá hề cùng nhau săn mồi, cá hề giúp hải quỳ di chuyển, hải quỳ giúp cá hề săn mồi."
  ],
  "correctAnswer": "B",
  "explanation": "Theo bài đọc, xúc tu chứa nọc độc của hải quỳ bảo vệ cá hề khỏi kẻ săn mồi; ngược lại cá hề giúp hải quỳ làm sạch xúc tu (quá trình này cũng đem lại thức ăn cho cá hề).\nPhương án B mô tả đúng chiều quan hệ này; A đảo ngược vai trò, C và D không có trong bài.\nChọn B.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_02",
  "sourceQuestionIndex": 19
 },
 {
  "id": 912080,
  "type": "multiple_choice",
  "content": "Xúc tu của hải quỳ có vai trò",
  "options": [
   "A. phòng thủ và tấn công con mồi hoặc kẻ thù.",
   "B. giúp thay đổi hình dạng cơ thể.",
   "C. bám vào đá, giữ cơ thể không chuyển động.",
   "D. tiêu hóa con mồi."
  ],
  "correctAnswer": "A",
  "explanation": "Hải quỳ là động vật săn mồi, xúc tu chứa nọc độc dùng để bắt/tấn công con mồi và phòng thủ trước kẻ thù (cũng là nơi cá hề được bảo vệ).\nBám vào đá là phần gốc cơ thể, tiêu hoá diễn ra ở khoang dạ dày.\nChọn A.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_02",
  "sourceQuestionIndex": 20
 },
 {
  "id": 912081,
  "type": "drag_drop",
  "content": "<div class='p-4 mb-5 bg-slate-50 border-l-4 border-purple-500 rounded-r-xl text-sm text-gray-700 leading-relaxed'><b>Đọc văn bản sau và trả lời các câu hỏi từ 21 đến 25:</b><br>Một sợi dây xích nặng được đặt trên mặt bàn không ma sát, một phần chiều dài của dây xích là $Y_0$ thòng xuống cạnh bàn như Hình 1.<br><img src='file/vlcma-kh02-cau21a.png' class='mt-3 mb-3 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'><i>Hình 1</i><br>Tổng chiều dài của sợi dây xích là $L$. Khi được thả ra, dây xích trượt khỏi bàn như Hình 2.<br><img src='file/vlcma-kh02-cau21b.png' class='mt-3 mb-3 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'><i>Hình 2</i><br>“Thời gian rơi” là thời gian cần thiết để sợi dây xích trượt hoàn toàn khỏi mặt bàn. Thời gian rơi được biểu thị trong hình 3 đối với $L$ cố định và $Y_0$ khác nhau khi ở trên bề mặt của Sao Mộc, Trái Đất và Mặt Trăng. Thời gian rơi được biểu thị trong hình 4 với $Y_0 = 20\\text{ cm}$ và $L$ khác nhau trên cùng ba bề mặt của Sao Mộc, Trái Đất và Mặt Trăng. Gia tốc trọng trường trên bề mặt của Sao Mộc, Trái Đất và Mặt Trăng được thể hiện trong Bảng 1.<br><b>Bảng 1</b><table class='w-full text-center border-collapse border border-gray-300 mt-2 mb-3 text-xs bg-white'><tr><th class='border border-gray-300 p-1.5'>Hành tinh hoặc Mặt Trăng</th><th class='border border-gray-300 p-1.5'>Gia tốc trọng trường trên bề mặt của hành tinh hoặc Mặt Trăng ($\\text{m/s}^2$)</th></tr><tr><td class='border border-gray-300 p-1.5'>Sao Mộc</td><td class='border border-gray-300 p-1.5'>24,9</td></tr><tr><td class='border border-gray-300 p-1.5'>Trái Đất</td><td class='border border-gray-300 p-1.5'>9,8</td></tr><tr><td class='border border-gray-300 p-1.5'>Mặt Trăng</td><td class='border border-gray-300 p-1.5'>1,6</td></tr></table><img src='file/vlcma-kh02-cau21c.png' class='mt-3 mb-3 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'><i>Hình 3</i><br><img src='file/vlcma-kh02-cau21d.png' class='mt-3 mb-3 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'><i>Hình 4</i></div>Gia tốc trọng trường trên bề mặt Trái Đất [1] gia tốc trọng trường trên bề mặt Mặt Trăng.<br>Gia tốc trọng trường trên bề mặt Trái Đất [2] gia tốc trọng trường trên bề mặt Sao Mộc.",
  "choices": [
   "nhỏ hơn",
   "lớn hơn",
   "bằng"
  ],
  "correctAnswer": [
   "lớn hơn",
   "nhỏ hơn"
  ],
  "explanation": "Theo Bảng 1: $g_{\\text{Trái Đất}}=9{,}8\\text{ m/s}^2$, $g_{\\text{Mặt Trăng}}=1{,}6\\text{ m/s}^2$, $g_{\\text{Sao Mộc}}=24{,}9\\text{ m/s}^2$.\nVậy $g$ Trái Đất lớn hơn $g$ Mặt Trăng và nhỏ hơn $g$ Sao Mộc.\nThứ tự điền: lớn hơn; nhỏ hơn.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_02",
  "sourceQuestionIndex": 21
 },
 {
  "id": 912082,
  "type": "multiple_choice",
  "content": "Dựa vào hình 3, hãy cho biết: Nếu $Y_0$ là $5\\text{ cm}$ thì thời gian rơi của sợi dây xích khi ở trên Mặt Trăng gần nhất với giá trị nào sau đây?",
  "options": [
   "A. $1{,}6\\text{ s}$.",
   "B. $1{,}9\\text{ s}$.",
   "C. $2{,}1\\text{ s}$.",
   "D. $2{,}3\\text{ s}$."
  ],
  "correctAnswer": "D",
  "explanation": "Trên Hình 3, đường Mặt Trăng (dấu +): $Y_0=10\\text{ cm}$ cho thời gian rơi khoảng $1{,}9\\text{ s}$, $Y_0=15\\text{ cm}$ khoảng $1{,}55\\text{ s}$, $Y_0=20\\text{ cm}$ khoảng $1{,}37\\text{ s}$;\n$Y_0$ càng nhỏ thời gian rơi càng tăng và mức tăng càng lớn khi $Y_0$ giảm.\nNgoại suy xu hướng này về $Y_0=5\\text{ cm}$ được thời gian rơi khoảng $2{,}3\\text{ s}$.\nChọn D.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_02",
  "sourceQuestionIndex": 22
 },
 {
  "id": 912083,
  "type": "multiple_choice",
  "content": "Theo Hình 4, sợi dây xích có $Y_0 = 20\\text{ cm}$ sẽ có thời gian rơi khi ở trên bề mặt Mặt Trăng là $2{,}0\\text{ s}$ nếu $L$ xấp xỉ bằng",
  "options": [
   "A. $75\\text{ cm}$.",
   "B. $94\\text{ cm}$.",
   "C. $113\\text{ cm}$.",
   "D. $135\\text{ cm}$."
  ],
  "correctAnswer": "C",
  "explanation": "Trên Hình 4, đường Mặt Trăng (dấu +): $L=105\\text{ cm}$ cho thời gian rơi khoảng $1{,}9\\text{ s}$, $L=120\\text{ cm}$ khoảng $2{,}15\\text{ s}$.\nNội suy, thời gian rơi $2{,}0\\text{ s}$ ứng với $L$ khoảng $111$–$113\\text{ cm}$, gần nhất với $113\\text{ cm}$.\nChọn C.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_02",
  "sourceQuestionIndex": 23
 },
 {
  "id": 912084,
  "type": "multiple_choice",
  "content": "Giả sử sợi dây xích trong Hình 3 có thời gian rơi là $0{,}7\\text{ s}$ khi ở trên bề mặt Trái Đất. Để sợi dây xích đó có thời gian rơi cũng là $0{,}7\\text{ s}$ khi ở trên bề mặt Mặt trăng, thì $Y_0$ khi ở trên bề mặt Mặt Trăng phải có giá trị",
  "options": [
   "A. lớn hơn $35\\text{ cm}$ so với bề mặt Trái Đất.",
   "B. nhỏ hơn $35\\text{ cm}$ so với bề mặt Trái Đất.",
   "C. lớn hơn $47\\text{ cm}$ so với bề mặt Trái Đất.",
   "D. nhỏ hơn $47\\text{ cm}$ so với bề mặt Trái Đất."
  ],
  "correctAnswer": "A",
  "explanation": "Đọc Hình 3 ở thời gian rơi $0{,}7\\text{ s}$: trên Trái Đất (ô vuông) $Y_0$ khoảng $12\\text{ cm}$ (giữa $10\\text{ cm}$ ứng $0{,}76\\text{ s}$ và $15\\text{ cm}$ ứng $0{,}68\\text{ s}$);\ntrên Mặt Trăng (dấu +) $Y_0$ khoảng $47$–$48\\text{ cm}$ (giữa $45\\text{ cm}$ ứng $0{,}76\\text{ s}$ và $50\\text{ cm}$ ứng $0{,}65\\text{ s}$).\nChênh lệch khoảng $47-12=35\\text{ cm}$, tức $Y_0$ trên Mặt Trăng lớn hơn trên Trái Đất khoảng $35\\text{ cm}$.\nChọn A.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_02",
  "sourceQuestionIndex": 24
 },
 {
  "id": 912085,
  "type": "true_false",
  "content": "Gia tốc trọng trường trên bề mặt của Sao Hải Vương xấp xỉ $11{,}7\\text{ m/s}^2$. Dựa vào Hình 3, với mỗi giá trị $Y_0$, hãy cho biết nhận định nào sau đây là đúng hoặc sai?",
  "options": [],
  "propositions": [
   "Thời gian rơi của sợi dây xích khi ở trên bề mặt của Sao Hải Vương nhỏ hơn thời gian rơi của nó khi ở trên bề mặt Sao Mộc.",
   "Thời gian rơi của sợi dây xích khi ở trên bề mặt của Sao Hải Vương nhỏ hơn thời gian rơi của nó khi ở trên bề mặt Trái Đất.",
   "Thời gian rơi của sợi dây xích bề mặt của Sao Hải Vương nhỏ hơn thời gian rơi của nó khi ở trên bề mặt Mặt Trăng."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "true",
   "2": "true"
  },
  "explanation": "Từ Hình 3 và Bảng 1: $g$ càng lớn thời gian rơi càng nhỏ (Sao Mộc $24{,}9$ nhanh nhất, Mặt Trăng $1{,}6$ chậm nhất).\nSao Hải Vương có $g=11{,}7\\text{ m/s}^2$, nằm giữa Trái Đất ($9{,}8$) và Sao Mộc ($24{,}9$).\nDo đó thời gian rơi trên Sao Hải Vương lớn hơn trên Sao Mộc (1 sai), nhỏ hơn trên Trái Đất (2 đúng) và nhỏ hơn trên Mặt Trăng (3 đúng).",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_02",
  "sourceQuestionIndex": 25
 },
 {
  "id": 912086,
  "type": "true_false",
  "content": "<div class='p-4 mb-5 bg-slate-50 border-l-4 border-purple-500 rounded-r-xl text-sm text-gray-700 leading-relaxed'><b>Đọc văn bản sau và trả lời các câu hỏi từ 26 đến 30:</b><br>Vitamin C, hay còn gọi là ascorbic acid (axit ascorbic), là hợp chất hữu cơ có công thức hóa học là $\\text{C}_6\\text{H}_8\\text{O}_6$. Đây là một trong 13 vitamin thiết yếu của cơ thể người, đóng vai trò quan trọng trong việc tăng cường hệ miễn dịch, chống lão hóa và cải thiện sức khỏe. Đặc tính chung của vitamin C là dễ bị oxi hóa, tan tốt trong nước, ít tan trong rượu và dung môi hữu cơ. Vitamin C có nhiều trong các loại rau, quả tươi. Bảng thông tin dưới đây cho biết hàm lượng vitamin C có trong một số loại thực phẩm.<br><i>Bảng 3. Hàm lượng vitamin C trong một số loại thực phẩm</i><table class='w-full text-center border-collapse border border-gray-300 mt-2 mb-3 text-xs bg-white'><tr><th class='border border-gray-300 p-1.5'>Vitamin C (mg/100 gam)</th><th class='border border-gray-300 p-1.5'>Thực phẩm</th></tr><tr><td class='border border-gray-300 p-1.5'>100 – 350</td><td class='border border-gray-300 p-1.5'>Ớt, ớt ngọt, bông cải xanh, cần tây.</td></tr><tr><td class='border border-gray-300 p-1.5'>25 – 100</td><td class='border border-gray-300 p-1.5'>Nước ép cam, quýt, chanh, nước ép cà chua, rau bina.</td></tr><tr><td class='border border-gray-300 p-1.5'>10 – 25</td><td class='border border-gray-300 p-1.5'>Đậu xanh, đậu hà lan, ngô ngọt, măng tây, dứa, dưa chuột, rau diếp.</td></tr><tr><td class='border border-gray-300 p-1.5'>&lt; 10</td><td class='border border-gray-300 p-1.5'>Trứng, sữa, cà rốt, củ cải đường.</td></tr></table><i>(Nguồn: https://med.libretexts.org/)</i><br>Để xác định hàm lượng vitamin C có thể sử dụng phương pháp chuẩn độ acid - base (axit - bazơ) hoặc phương pháp chuẩn độ oxi hóa - khử. Chuẩn độ là phương pháp dùng để xác định nồng độ của các chất bằng cách thêm vào từ từ một lượng chất chuẩn đã biết nồng độ chính xác đến khi phản ứng xảy vừa đủ.<br>Cụ thể, các phương pháp chuẩn độ được dùng để xác định hàm lượng của vitamin C có nguyên tắc như sau:<br><i>Phương pháp 1: Chuẩn độ acid - base</i><br>Vitamin C được xác định trực tiếp bằng cách chuẩn độ với dung dịch NaOH, sử dụng chỉ thị là phenolphthalein (phenolphtalein) theo phản ứng chuẩn độ sau:<br>$\\text{C}_6\\text{H}_8\\text{O}_6 + \\text{NaOH} \\rightarrow \\text{C}_6\\text{H}_7\\text{O}_6\\text{Na} + \\text{H}_2\\text{O}$ (1)<br>Dung dịch tạo thành sau phản ứng là sodium ascorbate (natri ascorbat - $\\text{C}_6\\text{H}_7\\text{O}_6\\text{Na}$) có môi trường base yếu nên khi có mặt chỉ thị phenolphthalein, dung dịch sẽ chuyển sang màu hồng. Do đó, dừng chuẩn độ khi dung dịch chuyển từ không màu sang màu hồng nhạt. Phương pháp này thường dùng để chuẩn độ các dung dịch không màu hoặc màu rất nhạt để không ảnh hưởng đến màu hồng nhạt khi dừng chuẩn độ.<br><i>Phương pháp 2: Chuẩn độ oxi hóa - khử</i><br>Vitamin C có tính khử nên được xác định bằng cách chuẩn độ trực tiếp bằng dung dịch iodine (iot) sử dụng hồ tinh bột làm chỉ thị. Phản ứng chuẩn độ như sau:<br>$\\text{C}_6\\text{H}_8\\text{O}_6 + \\text{I}_2 \\rightarrow \\text{C}_6\\text{H}_6\\text{O}_6 + 2\\text{HI}$ (2)<br>Khi ascorbic acid phản ứng hết với $\\text{I}_2$, một lượng dư rất nhỏ dung dịch $\\text{I}_2$ phản ứng với hồ tinh bột tạo phức có màu xanh. Do đó dừng chuẩn độ khi dung dịch chuyển sang màu xanh.<br>Trong thực tế, để xác định hàm lượng vitamin C trong một loại thuốc, các bước thí nghiệm được tiến hành như sau:<br><i>Bước 1.</i> Cân hai viên thuốc, ghi lại khối lượng là 1,1046 gam.<br><i>Bước 2.</i> Nghiền nhỏ, và hòa tan hai viên thuốc trong 100 mL nước tinh khiết, thu được hỗn hợp rắn phân tán trong dung dịch.<br><i>Bước 3.</i> Lọc bỏ phần chất rắn không tan, thu được phần dung dịch không màu.<br><i>Bước 4.</i> Chuẩn độ phần dung dịch để xác định hàm lượng vitamin C trong thuốc.<br>Cho biết: 100 mL nước tinh khiết có thể hòa tan hoàn toàn vitamin C có trong hai viên thuốc.</div>Xét tính đúng sai cho các khẳng định sau:",
  "options": [],
  "propositions": [
   "1) Khối lượng vitamin C tan trong 100 gam nước thấp hơn trong 100 gam rượu.",
   "2) Nước ép hoa quả giúp tăng hệ miễn dịch cho cơ thể và chống lão hóa.",
   "3) Số nguyên tử carbon (cacbon) và oxygen (oxi) trong phân tử vitamin C là bằng nhau."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "true",
   "2": "true"
  },
  "explanation": "1) Sai: bài đọc nêu vitamin C tan tốt trong nước, ít tan trong rượu, nên khối lượng tan trong 100 gam nước cao hơn trong 100 gam rượu.\n2) Đúng: vitamin C tăng cường hệ miễn dịch, chống lão hóa và nước ép hoa quả (cam, quýt, chanh...) chứa nhiều vitamin C.\n3) Đúng: công thức $\\text{C}_6\\text{H}_8\\text{O}_6$ có 6 nguyên tử carbon và 6 nguyên tử oxygen, bằng nhau.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_02",
  "sourceQuestionIndex": 26
 },
 {
  "id": 912087,
  "type": "drag_drop",
  "content": "Kéo ô thích hợp thả vào vị trí tương ứng để hoàn thành câu sau:<br>Trong 100 gam các thực phẩm thuộc các nhóm có hàm lượng vitamin C giảm dần theo thứ tự là: [1], [2], [3], [4].",
  "choices": [
   "củ cải đường",
   "dưa chuột",
   "rau bi na",
   "cần tây"
  ],
  "correctAnswer": [
   "cần tây",
   "rau bi na",
   "dưa chuột",
   "củ cải đường"
  ],
  "explanation": "Tra Bảng 3: cần tây thuộc nhóm 100 – 350 mg/100 gam; rau bina thuộc nhóm 25 – 100; dưa chuột thuộc nhóm 10 – 25;\ncủ cải đường thuộc nhóm &lt; 10.\nVậy thứ tự giảm dần: cần tây; rau bi na; dưa chuột; củ cải đường.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_02",
  "sourceQuestionIndex": 27
 },
 {
  "id": 912088,
  "type": "drag_drop",
  "content": "Kéo ô thích hợp thả vào vị trí tương ứng để mô tả đúng vị trí bố trí các hóa chất trong phép chuẩn độ oxi - hóa khử để xác định hàm lượng vitamin C trong mẫu thực phẩm.<br><img src='file/vlcma-kh02-cau28.png' class='mt-3 mb-3 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'><i>Sơ đồ chuẩn độ vitamin C</i><br>Vị trí 1: [1].<br>Vị trí 2: [2].",
  "choices": [
   "Phenolphthalein",
   "Hồ tinh bột",
   "NaOH",
   "$\\text{I}_2$",
   "Vitamin C"
  ],
  "correctAnswer": [
   "$\\text{I}_2$",
   "Vitamin C"
  ],
  "explanation": "Chuẩn độ oxi hóa - khử dùng dung dịch iodine ($\\text{I}_2$) là chất chuẩn, đựng trong burette ở vị trí 1 và nhỏ giọt xuống.\nBình tam giác ở vị trí 2 chứa mẫu vitamin C cần xác định (cùng chất chỉ thị hồ tinh bột đã ghi sẵn trong sơ đồ).\nThứ tự điền: $\\text{I}_2$; Vitamin C.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_02",
  "sourceQuestionIndex": 28
 },
 {
  "id": 912089,
  "type": "fill_blank",
  "content": "Điền số thích hợp (làm tròn đến chữ số thập phân thứ hai) vào chỗ trống để hoàn thành nhận xét sau:<br>Để chuẩn độ 200 gam nước ép cam, thì thể tích dung dịch $\\text{I}_2$ $0{,}1\\text{M}$ cần dùng xấp xỉ ___ mL. (Coi lượng $\\text{I}_2$ dư để đổi màu dung dịch là không đáng kể.)<br>Cho biết vitamin C chiếm $0{,}1\\%$ khối lượng nước cam. Phân tử khối của Vitamin C có giá trị là 176,14.",
  "options": [],
  "correctAnswer": "11,35",
  "explanation": "Khối lượng vitamin C trong 200 gam nước cam: $200\\cdot0{,}1\\%=0{,}2\\text{ gam}$, số mol $n=\\frac{0{,}2}{176{,}14}\\approx1{,}135\\cdot10^{-3}\\text{ mol}$.\nPhản ứng (2) tỉ lệ 1:1 nên $n_{\\text{I}_2}=n_{\\text{vitamin C}}$.\nThể tích dung dịch $\\text{I}_2$ $0{,}1\\text{M}$: $V=\\frac{1{,}135\\cdot10^{-3}}{0{,}1}\\approx0{,}01135\\text{ L}=11{,}35\\text{ mL}$.\nĐáp án: 11,35.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_02",
  "sourceQuestionIndex": 29
 },
 {
  "id": 912090,
  "type": "true_false",
  "content": "Dựa vào quy trình xác định hàm lượng vitamin C trong mẫu thuốc được mô tả trên văn bản dẫn. Xét tính đúng sai cho các phát biểu sau:",
  "options": [],
  "propositions": [
   "1) Có thể sử dụng cả hai phương pháp chuẩn độ acid - base và chuẩn độ oxi hóa - khử ở bước 4.",
   "2) Khối lượng vitamin C có trong hai viên thuốc là nhỏ hơn 1,1046 gam.",
   "3) Lượng vitamin C xác định theo phương pháp chuẩn độ oxi hóa - khử sẽ nhỏ hơn lượng vitamin C thực tế có trong viên thuốc."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "true",
   "2": "true"
  },
  "explanation": "1) Đúng: dung dịch thu được ở bước 3 không màu nên dùng được cả chuẩn độ acid - base (nhận biết màu hồng nhạt của phenolphthalein) và chuẩn độ oxi hóa - khử bằng $\\text{I}_2$/hồ tinh bột.\n2) Đúng: hai viên thuốc nặng 1,1046 gam gồm cả tá dược/chất rắn không tan bị lọc bỏ, nên khối lượng vitamin C nhỏ hơn 1,1046 gam.\n3) Đúng: vitamin C dễ bị oxi hóa bởi không khí trong quá trình nghiền, hòa tan, lọc nên lượng còn lại để chuẩn độ nhỏ hơn lượng thực tế ban đầu trong viên thuốc.\nCả ba đều đúng.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_02",
  "sourceQuestionIndex": 30
 },
 {
  "id": 912091,
  "type": "multiple_choice",
  "content": "<div class='p-4 mb-5 bg-slate-50 border-l-4 border-purple-500 rounded-r-xl text-sm text-gray-700 leading-relaxed'><b>Đọc văn bản sau và trả lời các câu hỏi từ 31 đến 35:</b><br>Để đánh giá các thông số về kích thước và mật độ trung bình của lá cây vạn tuế khi trồng trong các điều kiện khác nhau, các nhà nghiên cứu đã thực hiện các thí nghiệm được mô tả sau đây.<br><b><i>Thí nghiệm 1:</i></b><br>Năm nhóm gồm 25 cây vạn tuế, tất cả đều cao từ 2 – 3cm, được trồng trong 3 tháng, mỗi nhóm ở một mức độ ẩm khác nhau. Tất cả các nhóm đều được duy trì ở nhiệt độ $24^\\circ\\text{C}$ và nhận được 6 giờ ánh sáng mặt trời mỗi ngày. Chiều dài, chiều rộng và mật độ lá trung bình được đưa ra trong bảng 1.<table class='w-full text-center border-collapse border border-gray-300 mt-2 mb-3 text-xs bg-white'><tr><th class='border border-gray-300 p-1.5'>Độ ẩm (%)</th><th class='border border-gray-300 p-1.5'>Chiều dài trung bình (cm)</th><th class='border border-gray-300 p-1.5'>Chiều rộng trung bình (cm)</th><th class='border border-gray-300 p-1.5'>Mật độ trung bình (lá/cm)</th></tr><tr><td class='border border-gray-300 p-1.5'>15</td><td class='border border-gray-300 p-1.5'>5,6</td><td class='border border-gray-300 p-1.5'>1,6</td><td class='border border-gray-300 p-1.5'>0,13</td></tr><tr><td class='border border-gray-300 p-1.5'>35</td><td class='border border-gray-300 p-1.5'>7,1</td><td class='border border-gray-300 p-1.5'>1,8</td><td class='border border-gray-300 p-1.5'>0,25</td></tr><tr><td class='border border-gray-300 p-1.5'>55</td><td class='border border-gray-300 p-1.5'>11,2</td><td class='border border-gray-300 p-1.5'>2,0</td><td class='border border-gray-300 p-1.5'>0,56</td></tr><tr><td class='border border-gray-300 p-1.5'>75</td><td class='border border-gray-300 p-1.5'>14,6</td><td class='border border-gray-300 p-1.5'>2,6</td><td class='border border-gray-300 p-1.5'>0,61</td></tr><tr><td class='border border-gray-300 p-1.5'>95</td><td class='border border-gray-300 p-1.5'>7,5</td><td class='border border-gray-300 p-1.5'>1,7</td><td class='border border-gray-300 p-1.5'>0,52</td></tr><tr><td class='border border-gray-300 p-1.5'></td><td class='border border-gray-300 p-1.5'>Số lượng lá tính trên 1cm thân cây</td><td class='border border-gray-300 p-1.5'></td><td class='border border-gray-300 p-1.5'></td></tr></table><i>Bảng 1. Ảnh hưởng của độ ẩm tới kích thước và mật độ lá</i><br><b><i>Thí nghiệm 2:</i></b><br>Năm nhóm mới gồm 25 cây con, tất cả đều cao 2 – 3cm, được trồng trong 3 tháng, mỗi nhóm nhận được năng lượng ánh sáng mặt trời khác nhau ở độ ẩm không đổi là 55%. Tất cả các điều kiện khác giống như trong thí nghiệm 1. Kết quả được liệt kê trong bảng 2.<table class='w-full text-center border-collapse border border-gray-300 mt-2 mb-3 text-xs bg-white'><tr><th class='border border-gray-300 p-1.5'>Số giờ được chiếu sáng/ngày</th><th class='border border-gray-300 p-1.5'>Chiều dài trung bình (cm)</th><th class='border border-gray-300 p-1.5'>Chiều rộng trung bình (cm)</th><th class='border border-gray-300 p-1.5'>Mật độ trung bình (lá/cm)</th></tr><tr><td class='border border-gray-300 p-1.5'>0</td><td class='border border-gray-300 p-1.5'>5,3</td><td class='border border-gray-300 p-1.5'>1,5</td><td class='border border-gray-300 p-1.5'>0,32</td></tr><tr><td class='border border-gray-300 p-1.5'>3</td><td class='border border-gray-300 p-1.5'>12,4</td><td class='border border-gray-300 p-1.5'>2,4</td><td class='border border-gray-300 p-1.5'>0,59</td></tr><tr><td class='border border-gray-300 p-1.5'>6</td><td class='border border-gray-300 p-1.5'>11,2</td><td class='border border-gray-300 p-1.5'>2,0</td><td class='border border-gray-300 p-1.5'>0,56</td></tr><tr><td class='border border-gray-300 p-1.5'>9</td><td class='border border-gray-300 p-1.5'>8,4</td><td class='border border-gray-300 p-1.5'>1,8</td><td class='border border-gray-300 p-1.5'>0,26</td></tr><tr><td class='border border-gray-300 p-1.5'>12</td><td class='border border-gray-300 p-1.5'>7,7</td><td class='border border-gray-300 p-1.5'>1,7</td><td class='border border-gray-300 p-1.5'>0,19</td></tr><tr><td class='border border-gray-300 p-1.5'></td><td class='border border-gray-300 p-1.5'>Số lượng lá tính trên 1cm thân cây</td><td class='border border-gray-300 p-1.5'></td><td class='border border-gray-300 p-1.5'></td></tr></table><i>Bảng 2. Ảnh hưởng của ánh nắng mặt trời tới kích thước và mật độ lá</i><br><b><i>Thí nghiệm 3:</i></b><br>Năm nhóm mới gồm 25 cây con, tất cả đều cao từ 2 – 3 cm, được trồng ở độ ẩm không đổi là 55% trong 3 tháng ở các nhiệt độ ban ngày và ban đêm khác nhau. Tất cả các điều kiện khác giống như trong thí nghiệm 1. Kết quả được thể hiện trong bảng 3.<table class='w-full text-center border-collapse border border-gray-300 mt-2 mb-3 text-xs bg-white'><tr><th class='border border-gray-300 p-1.5'>Nhiệt độ ngày/đêm ($^\\circ\\text{C}$)</th><th class='border border-gray-300 p-1.5'>Chiều dài trung bình (cm)</th><th class='border border-gray-300 p-1.5'>Chiều rộng trung bình (cm)</th><th class='border border-gray-300 p-1.5'>Mật độ trung bình (lá/cm)</th></tr><tr><td class='border border-gray-300 p-1.5'>29/29</td><td class='border border-gray-300 p-1.5'>6,8</td><td class='border border-gray-300 p-1.5'>1,5</td><td class='border border-gray-300 p-1.5'>0,28</td></tr><tr><td class='border border-gray-300 p-1.5'>29/18</td><td class='border border-gray-300 p-1.5'>12,3</td><td class='border border-gray-300 p-1.5'>2,1</td><td class='border border-gray-300 p-1.5'>0,53</td></tr><tr><td class='border border-gray-300 p-1.5'>18/29</td><td class='border border-gray-300 p-1.5'>8,1</td><td class='border border-gray-300 p-1.5'>1,7</td><td class='border border-gray-300 p-1.5'>0,33</td></tr><tr><td class='border border-gray-300 p-1.5'>24/24</td><td class='border border-gray-300 p-1.5'>7,1</td><td class='border border-gray-300 p-1.5'>1,9</td><td class='border border-gray-300 p-1.5'>0,45</td></tr><tr><td class='border border-gray-300 p-1.5'>18/18</td><td class='border border-gray-300 p-1.5'>8,3</td><td class='border border-gray-300 p-1.5'>1,7</td><td class='border border-gray-300 p-1.5'>0,39</td></tr><tr><td class='border border-gray-300 p-1.5'></td><td class='border border-gray-300 p-1.5'>Số lượng lá tính trên 1cm thân cây</td><td class='border border-gray-300 p-1.5'></td><td class='border border-gray-300 p-1.5'></td></tr></table><i>Bảng 3. Ảnh hưởng của nhiệt độ tới kích thước và mật độ lá</i></div>Trong điều kiện độ ẩm 55%, nhiệt độ ngày/đêm nào sau đây làm cho lá có kích thước nhỏ nhất?",
  "options": [
   "A. 29/29.",
   "B. 29/18.",
   "C. 24/24.",
   "D. 18/18."
  ],
  "correctAnswer": "A",
  "explanation": "Thí nghiệm 3 (độ ẩm 55%, Bảng 3): 29/29 cho lá dài 6,8 cm, rộng 1,5 cm – nhỏ nhất trong các lựa chọn (29/18: 12,3 × 2,1 cm;\n24/24: 7,1 × 1,9 cm; 18/18: 8,3 × 1,7 cm).\nChọn A.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_02",
  "sourceQuestionIndex": 31
 },
 {
  "id": 912092,
  "type": "multiple_choice",
  "content": "Phát biểu sau đúng hay sai?<br>Cây vạn tuế trồng trong điều kiện độ ẩm thấp, nhiều nắng, với nhiệt độ cả ngày duy trì ở mức nhiệt cao thì lá cây vạn tuế sẽ to hơn và mật độ dày hơn.",
  "options": [
   "A. Đúng.",
   "B. Sai."
  ],
  "correctAnswer": "B",
  "explanation": "Các bảng đều cho kết quả ngược lại: độ ẩm thấp (15%) lá chỉ 5,6 × 1,6 cm, mật độ 0,13 lá/cm;\nnhiều nắng (12 giờ/ngày) lá 7,7 × 1,7 cm, mật độ 0,19 lá/cm; nhiệt độ cao cả ngày 29/29 lá nhỏ nhất 6,8 × 1,5 cm, mật độ 0,28 lá/cm.\nLá nhỏ hơn và thưa hơn, phát biểu sai.\nChọn B.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_02",
  "sourceQuestionIndex": 32
 },
 {
  "id": 912093,
  "type": "multiple_choice",
  "content": "Phát biểu sau đúng hay sai?<br>Mục đích của thí nghiệm 3 là tìm ra mối liên hệ giữa thời gian ngày/đêm ảnh hưởng tới sự sinh trưởng của lá cây vạn tuế.",
  "options": [
   "A. Đúng.",
   "B. Sai."
  ],
  "correctAnswer": "B",
  "explanation": "Thí nghiệm 3 thay đổi nhiệt độ ban ngày và ban đêm (29/29, 29/18, 18/29, 24/24, 18/18) ở độ ẩm cố định 55%, tức tìm mối liên hệ giữa nhiệt độ ngày/đêm với sự sinh trưởng của lá, không phải thời gian ngày/đêm.\nPhát biểu sai.\nChọn B.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_02",
  "sourceQuestionIndex": 33
 },
 {
  "id": 912094,
  "type": "multiple_choice",
  "content": "Nhóm cây nào trong thí nghiệm 1 và 2 có cùng điều kiện thí nghiệm?",
  "options": [
   "A. Nhóm cây trồng ở nhiệt độ $20^\\circ\\text{C}$, độ ẩm 55%, thời gian chiếu sáng 9 giờ/ngày.",
   "B. Nhóm cây trồng ở nhiệt độ $24^\\circ\\text{C}$, độ ẩm 55%, thời gian chiếu sáng 6 giờ/ngày.",
   "C. Nhóm cây trồng ở độ ẩm 95%, nhiệt độ ngày/đêm là 29/29.",
   "D. Nhóm cây trồng ở độ ẩm 55%, nhiệt độ ngày đêm là 18/18."
  ],
  "correctAnswer": "B",
  "explanation": "Thí nghiệm 1 giữ nhiệt độ $24^\\circ\\text{C}$, chiếu sáng 6 giờ/ngày, thay đổi độ ẩm – nhóm độ ẩm 55% cho lá 11,2 × 2,0 cm, mật độ 0,56 lá/cm.\nThí nghiệm 2 giữ độ ẩm 55%, các điều kiện khác như thí nghiệm 1 ($24^\\circ\\text{C}$), thay đổi giờ chiếu sáng – nhóm 6 giờ/ngày cho đúng cùng số liệu 11,2 × 2,0 cm, 0,56 lá/cm.\nĐó là nhóm chung: $24^\\circ\\text{C}$, độ ẩm 55%, 6 giờ/ngày.\nChọn B.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_02",
  "sourceQuestionIndex": 34
 },
 {
  "id": 912095,
  "type": "fill_blank",
  "content": "Điền từ/cụm từ vào chỗ trống sau cho phù hợp:<br>“Sự tăng kích thước (chiều dài, bề mặt, thể tích) của cơ thể do tăng số lượng và kích thước tế bào được gọi là sự ___ ở thực vật”.",
  "options": [],
  "correctAnswer": "sinh trưởng",
  "explanation": "Đó là định nghĩa sinh trưởng ở thực vật: cơ thể tăng kích thước nhờ tăng số lượng tế bào (phân chia) và kích thước tế bào (dãn dài).\nĐáp án: sinh trưởng.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_02",
  "sourceQuestionIndex": 35
 },
 {
  "id": 912096,
  "type": "multiple_choice",
  "content": "<div class='p-4 mb-5 bg-slate-50 border-l-4 border-purple-500 rounded-r-xl text-sm text-gray-700 leading-relaxed'><b>Đọc văn bản sau và trả lời các câu hỏi từ 36 đến 40:</b><br>Gas là một loại nhiên liệu được sử dụng khá phổ biến để đun nấu. Thành phần chính của khí trong bình gas sử dụng để đun nấu là hai ankan mạch thẳng, cụ thể là butan ($\\text{C}_4\\text{H}_{10}$) và propan ($\\text{C}_3\\text{H}_8$). Butan và propan đều là chất khí, không màu, không mùi, trong đó, butan có nhiệt độ sôi cao hơn propan do khối lượng phân tử lớn hơn.<br>Butan và propan đều dễ cháy và phản ứng là tỏa nhiệt nên được dùng làm nhiên liệu. Cụ thể khi đốt cháy 1 mol butan sẽ tỏa ra 5 014 kJ còn đốt cháy 1 mol propan sẽ tỏa ra 2 219 kJ.<br>Trên thực tế có hai loại bình gas thường được sử dụng ở các hộ gia đình là bình gas lớn (loại tiêu chuẩn có trọng lượng ruột là 12kg) và bình gas mini, gas được nén lỏng trong các bình nhỏ.<br>Cả hai loại bình gas này đều làm bằng thép, tuy nhiên thép làm bình gas lớn dày hơn nhiều so với bình gas mini. Để đảm bảo an toàn thì thành phần gas trong hai loại bình này phải khác nhau.<br>Cụ thể, trong bình gas mini, tỉ lệ % thể tích butan và propan lần lượt là 70% và 30%, còn trong bình gas lớn tỉ lệ này là 50% và 50%.<br>Trong thực tế khi nấu bếp gas, lúc vừa mới bật bếp, đặc biệt là mở bếp mà gas chưa cháy thường thấy có mùi rất khó chịu đó là do người ta đã thêm vào đó một chất gây mùi để phát hiện gas rò rỉ.</div>Phát biểu sau đúng hay sai?<br>Thành phần chính của khí trong bình gas sử dụng để đun nấu là hai ankan mạch thẳng có chứa 3 và 4 nguyên tử C trong phân tử.",
  "options": [
   "A. Đúng.",
   "B. Sai."
  ],
  "correctAnswer": "A",
  "explanation": "Bài đọc nêu thành phần chính là butan $\\text{C}_4\\text{H}_{10}$ (4 nguyên tử C) và propan $\\text{C}_3\\text{H}_8$ (3 nguyên tử C), đều là ankan mạch thẳng.\nPhát biểu đúng.\nChọn A.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_02",
  "sourceQuestionIndex": 36
 },
 {
  "id": 912097,
  "type": "drag_drop",
  "content": "Kéo ô thích hợp thả vào vị trí tương ứng để giải thích về thành phần khí gas trong bình gas mini trên.<br>Bình gas mini được làm bằng thép, tuy nhiên không dày như thép dùng làm bình gas lớn, do đó thành phần bình gas này được dùng là butan do có nhiệt độ sôi [1] so với [2], nén lỏng khí gas sẽ cần áp lực [3].",
  "choices": [
   "cao hơn",
   "propan",
   "butan",
   "thấp hơn"
  ],
  "correctAnswer": [
   "cao hơn",
   "propan",
   "thấp hơn"
  ],
  "explanation": "Butan có nhiệt độ sôi cao hơn propan (bài đọc) nên dễ hoá lỏng hơn, nén lỏng cần áp lực thấp hơn – an toàn hơn cho bình mini thành thép mỏng, vì vậy bình mini dùng tỉ lệ butan cao (70%).\nThứ tự điền: cao hơn; propan; thấp hơn.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_02",
  "sourceQuestionIndex": 37
 },
 {
  "id": 912098,
  "type": "multiple_choice",
  "content": "Khi sử dụng gas để đun nấu, việc rò rỉ gas có thể gây ra cháy nổ rất nguy hiểm. Nếu phát hiện có rò rỉ gas thì hành động nào sau đây gây nguy hiểm không được làm?",
  "options": [
   "A. Tắt ngay bếp và các nguồn lửa khác xung quanh khu vực đặt bình gas.",
   "B. Đóng/ngắt các công tắc, thiết bị điện gần bình gas và đóng ngay van bình gas.",
   "C. Mở các cửa, thông gió nhân tạo an toàn hoặc sử dụng bình khí $\\text{CO}_2$, $\\text{N}_2$ để làm loãng khí gas.",
   "D. Tìm chỗ rò bằng cách dùng nước xà phòng, có thể bịt chặt chỗ rò bằng cách trát xà phòng sau đó quấn băng keo, hoặc dùng dây cao su buộc chặt lại."
  ],
  "correctAnswer": "B",
  "explanation": "Đóng/ngắt công tắc, thiết bị điện có thể phát sinh tia lửa điện, làm cháy nổ hỗn hợp gas rò rỉ trong không khí – đây là hành động nguy hiểm không được làm.\nTắt nguồn lửa, mở cửa thông gió/làm loãng gas và kiểm tra chỗ rò bằng nước xà phòng là các biện pháp an toàn.\nChọn B.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_02",
  "sourceQuestionIndex": 38
 },
 {
  "id": 912099,
  "type": "multiple_choice",
  "content": "Một bình gas lớn có trọng lượng ruột là 12kg, trong đó chứa 85% là hỗn hợp butan và propan (có tỉ lệ mol như cung cấp trong văn bản dẫn). Bình gas mini có trọng lượng ruột là 120g, trong đó chứa 3,33% tạp chất, còn lại là hỗn hợp butan và propan (có tỉ lệ mol như cung cấp trong văn bản dẫn). Nếu giá thành trên thị trường của một bình gas loại lớn là 300 000 đồng. Giá thành trên thị trường của một bình gas mini là 15 000 đồng. Hỏi việc chọn bình gas lớn kinh tế hơn bình gas nhỏ bao nhiêu lần?",
  "options": [
   "A. Bình gas lớn kinh tế hơn khoảng 4 lần.",
   "B. Bình gas lớn kinh tế hơn khoảng 5 lần.",
   "C. Bình gas lớn kinh tế hơn khoảng 18 lần.",
   "D. Bình gas lớn kinh tế hơn khoảng 20 lần."
  ],
  "correctAnswer": "A",
  "explanation": "Bình lớn: khối lượng gas $12\\cdot85\\%=10{,}2\\text{ kg}$; tỉ lệ mol butan:propan 50:50, khối lượng mol trung bình $\\frac{58+44}{2}=51\\text{ g/mol}$ nên có $200\\text{ mol}$ hỗn hợp (100 mol butan + 100 mol propan), nhiệt toả ra $100\\cdot5014+100\\cdot2219=723\\,300\\text{ kJ}$ với giá 300 000 đồng.\nBình mini: khối lượng gas $120.(100-3{,}33)\\%\\approx116\\text{ g}$; tỉ lệ mol 70:30, khối lượng mol trung bình $0{,}7\\cdot58+0{,}3\\cdot44=53{,}8\\text{ g/mol}$ nên có khoảng $2{,}16\\text{ mol}$, nhiệt toả ra khoảng $2{,}16.(0{,}7\\cdot5014+0{,}3\\cdot2219)\\approx9\\,000\\text{ kJ}$ với giá 15 000 đồng.\nNhiệt thu được trên cùng một số tiền: bình lớn $\\frac{723300}{300000}\\approx2{,}41\\text{ kJ/đồng}$, bình mini $\\frac{9000}{15000}=0{,}60\\text{ kJ/đồng}$, tỉ số khoảng $4$ lần.\nChọn A.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_02",
  "sourceQuestionIndex": 39
 },
 {
  "id": 912100,
  "type": "multiple_choice",
  "content": "Nếu dùng propan $\\text{C}_3\\text{H}_8$ làm nhiên liệu đốt để giữ ấm trong nhà vào mùa đông thì số lít propan trong một tháng cần dùng gần nhất với con số nào dưới đây (kết quả cuối cùng chỉ lấy đến phần nguyên).<br>Tính ở điều kiện tiêu chuẩn, 1 mol khí có thể tích là 22,4 lít.<br>Biết lượng nhiệt cần cung cấp trong một tháng là 3 500 kWh (1kWh = 3 600kJ) và hiệu suất của lò gas là 89% (hiệu suất của lò gas là phần trăm nhiệt lượng do đốt cháy được chuyển thành nhiệt để giữ ấm cho nhà).",
  "options": [
   "A. 154 397 lít.",
   "B. 142 912 lít.",
   "C. 124 649 lít.",
   "D. 63 248 lít."
  ],
  "correctAnswer": "B",
  "explanation": "Nhiệt cần cấp cho nhà: $3500\\text{ kWh}=3500\\cdot3600=12\\,600\\,000\\text{ kJ}$.\nVới hiệu suất 89%, nhiệt đốt cháy phải toả ra $\\frac{12\\,600\\,000}{0{,}89}\\approx14\\,157\\,303\\text{ kJ}$.\nĐốt 1 mol propan toả 2 219 kJ nên cần $\\frac{14\\,157\\,303}{2219}\\approx6\\,380\\text{ mol}$ propan, thể tích ở điều kiện tiêu chuẩn $6380\\cdot22{,}4\\approx142\\,912\\text{ lít}$ (lấy phần nguyên).\nChọn B.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_02",
  "sourceQuestionIndex": 40
 }
];
