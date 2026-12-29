// Câu hỏi của đề tsa_toan_02 — tách riêng để web chỉ tải khi học sinh mở đề này.
(window.allExamsData = window.allExamsData || {})["tsa_toan_02"] = [
 {
  "id": 1,
  "type": "multiple_choice",
  "content": "Phần nguyên của số thực $x$ là số nguyên lớn nhất không vượt quá $x$, ký hiệu là $[x]$ (ví dụ: $\\left[2\\frac{1}{2}\\right]=[2,5]=2; [-7,2]=-8$). Cho $x_n=\\sqrt{2+\\sqrt{2+\\sqrt{2+\\dots}}}$ là biểu thức có $n$ dấu căn. Giá trị của $[x_n]$ bằng bao nhiêu?",
  "options": [
   "A. $1$.",
   "B. $2$.",
   "C. $0$.",
   "D. $-1$."
  ],
  "correctAnswer": "A",
  "explanation": "Đặt $x_n$ là biểu thức có $n$ dấu căn.\nTa có $\\sqrt2\\le x_n&lt;2$ với mọi $n\\ge1$ (dấu bằng chỉ khi $n=1$) (kiểm tra bằng quy nạp: nếu biểu thức trong căn ngoài cùng nhỏ hơn $2$ thì $x_n&lt;\\sqrt{2+2}=2$).\nDo đó $[x_n]=1$.\nChọn A."
 },
 {
  "id": 2,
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
  "explanation": "Tập xác định: $x\\ge0$ và $x^2-1>0$ nên $x>1$.\nKhi $x\\to1^+$ thì $y\\to+\\infty$ nên $x=1$ là tiệm cận đứng; khi $x\\to+\\infty$, $y=\\dfrac{x+\\sqrt{x}}{\\sqrt{x^2-1}}\\to1$ nên $y=1$ là tiệm cận ngang.\nTổng số tiệm cận là $2$.\nKhoảng cách từ $A(2;3)$ đến đường thẳng $x=1$ bằng $|2-1|=1$.\nVậy [1] $=2$, [2] $=1$."
 },
 {
  "id": 3,
  "type": "multiple_choice",
  "content": "Cho đa giác lồi $n$ đỉnh ($n>3$). Số tam giác có $3$ đỉnh là $3$ đỉnh của đa giác đã cho là",
  "options": [
   "A. $A_n^3$.",
   "B. $C_n^3$.",
   "C. $\\frac{C_n^3}{3!}$.",
   "D. $n!$."
  ],
  "correctAnswer": "B",
  "explanation": "Một tam giác được xác định bởi bộ $3$ đỉnh không thứ tự chọn từ $n$ đỉnh, nên số tam giác là $C_n^3$.\nChọn B."
 },
 {
  "id": 4,
  "type": "true_false",
  "content": "Cho hàm số $f(x)=x^3-\\frac{1}{2}x^2-4x$. Mỗi phát biểu sau đây là đúng hay sai?",
  "options": [],
  "propositions": [
   "Đạo hàm của hàm số $y=f(x)$ tại $x=4$ là $f'(4)=3$.",
   "Nghiệm của bất phương trình $f'(x)&lt;0$ là $T=\\left(1;\\frac{4}{3}\\right)$."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "false"
  },
  "explanation": "$f'(x)=3x^2-x-4$.\na) $f'(4)=3\\cdot16-4-4=40\\ne3$ nên a) Sai.\nb) $f'(x)&lt;0\\iff3x^2-x-4&lt;0\\iff-1&lt;x&lt;\\dfrac43$, tức $T=\\left(-1;\\dfrac43\\right)$, không phải $\\left(1;\\dfrac43\\right)$ nên b) Sai."
 },
 {
  "id": 5,
  "type": "fill_blank",
  "content": "Trong không gian $Oxyz$, cho mặt cầu $(S): x^2+y^2+z^2-2x+4y-4z-27=0$. Bán kính $R$ của mặt cầu $(S)$ bằng ________.",
  "options": [],
  "correctAnswer": "6",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><circle cx=\"160\" cy=\"118\" r=\"88\" fill=\"rgba(37,99,235,.08)\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><ellipse cx=\"160\" cy=\"118\" rx=\"88\" ry=\"25\" fill=\"none\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><line x1=\"160\" y1=\"118\" x2=\"222\" y2=\"56\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><circle cx=\"160\" cy=\"118\" r=\"3.2\" fill=\"#d97706\"/><text x=\"102\" y=\"142\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">I(1;-2;2)</text><circle cx=\"222\" cy=\"56\" r=\"3.2\" fill=\"#d97706\"/><text x=\"170\" y=\"44\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">R = 6</text><text x=\"160\" y=\"30\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"middle\">(x-1)²+(y+2)²+(z-2)²=36</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Mặt cầu tâm I(1;-2;2), bán kính R = 6</div></div>Viết lại: $(x-1)^2+(y+2)^2+(z-2)^2=36$.\nVậy bán kính $R=\\sqrt{36}=6$.<br><b>Cách thuần túy:</b> Hoàn thành bình phương từng biến: $x^2-2x=(x-1)^2-1$, $y^2+4y=(y+2)^2-4$, $z^2-4z=(z-2)^2-4$. Phương trình trở thành $(x-1)^2+(y+2)^2+(z-2)^2=27+1+4+4=36$. Đây là mặt cầu tâm $(1;-2;2)$ với $R^2=36$, nên $R=6$."
 },
 {
  "id": 6,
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
  "explanation": "$S_n=\\dfrac{n}{2}\\left[2u_1+(n-1)d\\right]=\\dfrac{n}{2}(6+4(n-1))=n(2n+1)$.\nTừ $n(2n+1)=253$ được $2n^2+n-253=0$, nghiệm dương $n=11$.\nNgoài ra $u_{10}=u_1+9d=3+9\\cdot4=39$.\nVậy [1] $=11$, [2] $=39$."
 },
 {
  "id": 7,
  "type": "multiple_choice",
  "content": "Trong không gian $Oxyz$, cho hai điểm $A(1;3;-1)$, $B(3;-1;5)$. Tọa độ của điểm $M$ thỏa mãn hệ thức $\\overrightarrow{MA}=3\\overrightarrow{MB}$ là",
  "options": [
   "A. $M\\left(\\frac{5}{3};\\frac{13}{3};1\\right)$.",
   "B. $M\\left(\\frac{7}{3};\\frac{1}{3};3\\right)$.",
   "C. $M\\left(\\frac{7}{3};\\frac{1}{3};-3\\right)$.",
   "D. $M(4;-3;8)$."
  ],
  "correctAnswer": "D",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><line x1=\"40\" y1=\"205\" x2=\"285\" y2=\"190\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"285,190 273,185 273,195\" fill=\"#1e3a8a\" stroke=\"none\" stroke-width=\"2\"/><text x=\"289\" y=\"206\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">x</text><line x1=\"40\" y1=\"205\" x2=\"165\" y2=\"140\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"165,140 153,141 159,151\" fill=\"#1e3a8a\" stroke=\"none\" stroke-width=\"2\"/><text x=\"170\" y=\"137\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">y</text><line x1=\"40\" y1=\"205\" x2=\"70\" y2=\"30\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"70,30 65,42 75,42\" fill=\"#1e3a8a\" stroke=\"none\" stroke-width=\"2\"/><text x=\"55\" y=\"27\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">z</text><circle cx=\"40\" cy=\"205\" r=\"3.2\" fill=\"#d97706\"/><text x=\"24\" y=\"221\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">O</text><line x1=\"45\" y1=\"185\" x2=\"270\" y2=\"65\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"195\" y1=\"105\" x2=\"270\" y2=\"65\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"117.17647058823529\" y1=\"139.7058823529412\" x2=\"122.82352941176471\" y2=\"150.2941176470588\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"154.6764705882353\" y1=\"119.70588235294117\" x2=\"160.3235294117647\" y2=\"130.2941176470588\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><circle cx=\"45\" cy=\"185\" r=\"3.2\" fill=\"#d97706\"/><text x=\"37\" y=\"207\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A(1;3;-1)</text><circle cx=\"195\" cy=\"105\" r=\"3.2\" fill=\"#d97706\"/><text x=\"177\" y=\"93\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">B(3;-1;5)</text><circle cx=\"270\" cy=\"65\" r=\"3.2\" fill=\"#d97706\"/><text x=\"240\" y=\"53\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">M(4;-3;8)</text><text x=\"150\" y=\"165\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"middle\">MA = 3MB</text><text x=\"120\" y=\"120\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"middle\">AB = 2MB</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: A, B, M thẳng hàng, M nằm ngoài đoạn AB với MA = 3MB</div></div>$\\overrightarrow{MA}=3\\overrightarrow{MB}\\iff A-M=3(B-M)\\iff2M=3B-A=(8;-6;16)$, nên $M(4;-3;8)$.\nChọn D.<br><b>Cách thuần túy:</b> Hệ thức cho thấy $M,B,A$ thẳng hàng theo đúng thứ tự đó và $MA=3MB$, nên $AB=MA-MB=2MB$: điểm $M$ nằm ngoài đoạn $AB$ về phía $B$ và $BM=\\dfrac12AB$. Hiệu tọa độ $B-A$ là $(2;-4;6)$; đi từ $B$ tiếp theo hướng $A\\to B$ một nửa hiệu đó được $M=B+(1;-2;3)=(4;-3;8)$. Chọn D."
 },
 {
  "id": 8,
  "type": "true_false",
  "content": "Một lớp học có $40$ học sinh, trong đó có $18$ học sinh tham gia môn bóng đá và $10$ học sinh tham gia môn bóng chuyền, trong đó có $6$ học sinh tham gia cả hai môn. Chọn ngẫu nhiên một học sinh, gọi $A$ là biến cố \"Chọn được học sinh tham gia bóng đá\", $B$ là biến cố \"Chọn được học sinh tham gia bóng chuyền\". Mỗi phát biểu sau đây là đúng hay sai?",
  "options": [],
  "propositions": [
   "$P(A)=\\frac{9}{20}$.",
   "$P(AB)=\\frac{7}{20}$.",
   "Xác suất để học sinh được chọn có tham gia ít nhất một trong hai môn thể thao bằng $\\frac{13}{20}$."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false",
   "2": "false"
  },
  "explanation": "a) $P(A)=\\dfrac{18}{40}=\\dfrac{9}{20}$ nên a) đúng.\nb) $P(AB)=\\dfrac{6}{40}=\\dfrac{3}{20}\\ne\\dfrac{7}{20}$ nên b) sai.\nc) Số học sinh tham gia ít nhất một môn là $18+10-6=22$, xác suất bằng $\\dfrac{22}{40}=\\dfrac{11}{20}\\ne\\dfrac{13}{20}$ nên c) sai."
 },
 {
  "id": 9,
  "type": "fill_blank",
  "content": "Có ________ cặp số nguyên $(x;y)$ thỏa mãn phương trình: $x^2+5y^2+4xy+2x+4y-3=0$.",
  "options": [],
  "correctAnswer": "4",
  "explanation": "Biến đổi: $x^2+5y^2+4xy+2x+4y-3=(x+2y+1)^2+y^2-4=0$, tức $(x+2y+1)^2+y^2=4$.\nVới $y\\in\\mathbb{Z}$: $y=0$ cho $x=1$ hoặc $x=-3$; $y=2$ cho $x=-5$; $y=-2$ cho $x=3$; $y=\\pm1$ cho $(x+2y+1)^2=3$, không có $x$ nguyên.\nCó $4$ cặp nguyên."
 },
 {
  "id": 10,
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
  "explanation": "Điều kiện: $-4&lt;x&lt;4$, $x\\ne-1$.\nTa có $\\log_4(x+1)^2=\\log_2|x+1|$, $\\log_{\\sqrt2}\\sqrt{4-x}=\\log_2(4-x)$ và $\\log_8(4+x)^3=\\log_2(4+x)$, nên phương trình thành $\\log_2|x+1|+2=\\log_2(16-x^2)$, tức $4|x+1|=16-x^2$.\nNếu $x\\ge-1$: $x^2+4x-12=0$, nhận $x=2$.\nNếu $x&lt;-1$: $x^2-4x-20=0$, nhận $x=2-2\\sqrt6$.\nVậy có $2$ nghiệm, tổng bằng $4-2\\sqrt6$. [1] $=2$, [2] $=4-2\\sqrt6$."
 },
 {
  "id": 11,
  "type": "multiple_choice",
  "content": "Phương trình $\\sin\\left(3x+\\frac{\\pi}{3}\\right)=-\\frac{\\sqrt{3}}{2}$ có bao nhiêu nghiệm thuộc khoảng $\\left(0;\\frac{\\pi}{2}\\right)$?",
  "options": [
   "A. $3$.",
   "B. $4$.",
   "C. $1$.",
   "D. $2$."
  ],
  "correctAnswer": "D",
  "explanation": "Đặt $t=3x+\\dfrac{\\pi}{3}$; khi $x\\in\\left(0;\\dfrac{\\pi}{2}\\right)$ thì $t\\in\\left(\\dfrac{\\pi}{3};\\dfrac{11\\pi}{6}\\right)$.\nTrên khoảng này $\\sin t=-\\dfrac{\\sqrt3}{2}$ tại $t=\\dfrac{4\\pi}{3}$ và $t=\\dfrac{5\\pi}{3}$, ứng với $2$ giá trị của $x$.\nChọn D."
 },
 {
  "id": 12,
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
  "explanation": "$F'(x)=(2x+a)e^{-x}-(x^2+ax+b)e^{-x}=\\left[-x^2+(2-a)x+(a-b)\\right]e^{-x}$.\nĐồng nhất với $f(x)=(-x^2+3x+6)e^{-x}$: $2-a=3$ và $a-b=6$, suy ra $a=-1$, $b=-7$.\nVậy [1] $=-1$, [2] $=-7$."
 },
 {
  "id": 13,
  "type": "true_false",
  "content": "Cho hàm số $y=f(x)=\\begin{cases} \\frac{\\sqrt{1-x}-\\sqrt{1+x}}{x} & \\text{khi } x&lt;0 \\\\ m+\\frac{1-x}{1+x} & \\text{khi } x\\ge 0 \\end{cases}$. Mỗi phát biểu sau đây là đúng hay sai?",
  "options": [],
  "propositions": [
   "Hàm số $y=f(x)$ gián đoạn tại $x=0$ khi $m=-1$.",
   "Hàm số $y=f(x)$ liên tục trên $\\mathbb{R}$ khi $m\\ne -2$."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false"
  },
  "explanation": "Với $x&lt;0$: $\\dfrac{\\sqrt{1-x}-\\sqrt{1+x}}{x}=\\dfrac{-2}{\\sqrt{1-x}+\\sqrt{1+x}}\\to-1$ khi $x\\to0^-$.\nMà $f(0)=m+1$, nên liên tục tại $0$ khi và chỉ khi $m+1=-1$, tức $m=-2$.\na) Khi $m=-1$ hàm gián đoạn tại $0$: đúng.\nb) Khẳng định liên tục trên $\\mathbb{R}$ khi $m\\ne-2$ là sai (chưa kể biểu thức nhánh trái chỉ xác định khi $x\\ge-1$)."
 },
 {
  "id": 14,
  "type": "fill_blank",
  "content": "Trong thời gian liên tục $25$ năm, một người lao động luôn gửi đúng $4\\,000\\,000$ đồng vào đầu mỗi tháng ở ngân hàng $M$ với lãi suất không đổi $0,6\\%$/tháng. Số tiền người đó có được sau $25$ năm là ________ triệu đồng. <i>(Làm tròn đến chữ số thập phân thứ ba)</i>",
  "options": [],
  "correctAnswer": "3364,867",
  "explanation": "Gửi đầu mỗi tháng $4$ triệu đồng trong $25\\cdot12=300$ tháng, lãi suất $0,6\\%$/tháng, số tiền sau $25$ năm là $4(1+0,006)\\cdot\\dfrac{(1+0,006)^{300}-1}{0,006}\\approx3364,867$ triệu đồng."
 },
 {
  "id": 15,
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
  "explanation": "Ước chung $d$ của $n+3$ và $2n+5$ chia hết $2(n+3)-(2n+5)=1$ nên $d=1$; vậy [1] $=1$.\nHai số có tổng $224$ và ƯCLN $28$ viết là $28u,28v$ với $u+v=8$, $\\gcd(u,v)=1$; các cặp không thứ tự là $(u,v)=(1,7),(3,5)$, tức $(28,196)$ và $(84,140)$: có $2$ bộ.\nVậy [2] $=2$."
 },
 {
  "id": 16,
  "type": "multiple_choice",
  "content": "Cho dãy số $(a_n)$ thỏa mãn $a_1=1$ và $a_n=10a_{n-1}-1$, $\\forall n\\ge 2$. Giá trị nhỏ nhất của $n$ để $\\log a_n > 100$ là",
  "options": [
   "A. $100$.",
   "B. $101$.",
   "C. $102$.",
   "D. $103$."
  ],
  "correctAnswer": "C",
  "explanation": "Từ $a_n-\\dfrac19=10\\left(a_{n-1}-\\dfrac19\\right)$ và $a_1=1$ suy ra $a_n=\\dfrac19+\\dfrac89\\cdot10^{\\,n-1}$.\nĐiều kiện $\\log a_n>100$ (cơ số $10$) thỏa lần đầu khi $n=102$: với $n=101$, $a_n&lt;\\dfrac89\\cdot10^{100}+1&lt;10^{100}$;\nvới $n=102$, $a_n>\\dfrac89\\cdot10^{101}>10^{100}$.\nChọn C."
 },
 {
  "id": 17,
  "type": "fill_blank",
  "content": "Hai người ngang tài ngang sức tranh chức vô địch của một cuộc thi cờ tướng. Người giành chiến thắng là người đầu tiên thắng được năm ván cờ. Tại thời điểm người chơi thứ nhất đã thắng $4$ ván và người chơi thứ hai mới thắng $2$ ván, xác suất để người chơi thứ nhất giành chiến thắng là ________. <i>(Viết dưới dạng số thập phân)</i>",
  "options": [],
  "correctAnswer": "0,875",
  "explanation": "Người thứ nhất cần thắng thêm $1$ ván, người thứ hai cần thắng thêm $3$ ván.\nNgười thứ hai chỉ vô địch nếu thắng $3$ ván liên tiếp ngay từ lúc này, xác suất $\\left(\\dfrac12\\right)^3=\\dfrac18$.\nVậy xác suất người thứ nhất vô địch là $1-\\dfrac18=0,875$."
 },
 {
  "id": 18,
  "type": "multiple_choice",
  "content": "Cho hàm số $y=\\frac{1-m\\sin x}{\\cos x+2}$. Có bao nhiêu giá trị nguyên của tham số $m$ thuộc đoạn $[0;10]$ để giá trị nhỏ nhất của hàm số nhỏ hơn $-2$?",
  "options": [
   "A. $1$.",
   "B. $9$.",
   "C. $3$.",
   "D. $6$."
  ],
  "correctAnswer": "D",
  "explanation": "Vì $\\cos x+2>0$, bất đẳng thức $y&lt;-2$ tương đương $1-m\\sin x&lt;-2(\\cos x+2)$, tức $2\\cos x-m\\sin x+5&lt;0$.\nGiá trị nhỏ nhất của $2\\cos x-m\\sin x$ là $-\\sqrt{m^2+4}$, nên tồn tại $x$ thỏa mãn khi $5-\\sqrt{m^2+4}&lt;0\\iff m^2>21\\iff m\\ge5$ (với $m\\in[0;10]$).\nCác giá trị nguyên $m=5,6,7,8,9,10$: có $6$ giá trị.\nChọn D."
 },
 {
  "id": 19,
  "type": "drag_drop",
  "content": "Người ta đo đường kính của $61$ cây gỗ được trồng sau $12$ năm (đơn vị: cm) và thu được bảng tần số ghép nhóm sau:<br><table class='w-full text-center border-collapse border border-gray-300 mt-2 mb-3 text-sm'><tr><th class='border border-gray-300 p-2'>Đường kính</th><td class='border border-gray-300 p-2'>[20;25)</td><td class='border border-gray-300 p-2'>[25;30)</td><td class='border border-gray-300 p-2'>[30;35)</td><td class='border border-gray-300 p-2'>[35;40)</td><td class='border border-gray-300 p-2'>[40;45)</td></tr><tr><th class='border border-gray-300 p-2'>Số cây</th><td class='border border-gray-300 p-2'>4</td><td class='border border-gray-300 p-2'>12</td><td class='border border-gray-300 p-2'>26</td><td class='border border-gray-300 p-2'>13</td><td class='border border-gray-300 p-2'>6</td></tr></table><br>- Tứ phân vị thứ nhất của mẫu số liệu ghép nhóm bằng [1].<br>- Tứ phân vị thứ hai của mẫu số liệu ghép nhóm bằng [2].<br>- Tứ phân vị thứ ba của mẫu số liệu ghép nhóm bằng [3]. <i>(Làm tròn đến chữ số thập phân thứ hai)</i>",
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
  "explanation": "$n=61$, tần số tích lũy: $4,16,42,55,61$.\n$Q_1$ ở vị trí $\\dfrac{61}{4}=15,25$, thuộc nhóm $[25;30)$: $Q_1=25+\\dfrac{15,25-4}{12}\\cdot5\\approx29,69$.\n$Q_2$ ở vị trí $30,5$, thuộc nhóm $[30;35)$: $Q_2=30+\\dfrac{30,5-16}{26}\\cdot5\\approx32,79$.\n$Q_3$ ở vị trí $45,75$, thuộc nhóm $[35;40)$: $Q_3=35+\\dfrac{45,75-42}{13}\\cdot5\\approx36,44$.\nVậy [1] $=29,69$, [2] $=32,79$, [3] $=36,44$."
 },
 {
  "id": 20,
  "type": "fill_blank",
  "content": "Cổng trường Đại học Bách Khoa Hà Nội có hình dạng parabol, chiều rộng $8\\text{ m}$, chiều cao $12,5\\text{ m}$. Diện tích của cổng là ________ $\\text{m}^2$. <i>(Nhập phân số tối giản a/b)</i>",
  "options": [],
  "correctAnswer": "200/3",
  "explanation": "Diện tích hình phẳng giới hạn bởi parabol và đường thẳng nối hai chân cổng bằng $\\dfrac23$ diện tích hình chữ nhật bao quanh: $S=\\dfrac23\\cdot8\\cdot12,5=\\dfrac{200}{3}\\ \\text{m}^2$."
 },
 {
  "id": 21,
  "type": "multiple_choice",
  "content": "Cho tam giác $ABC$ có $b=7, c=5, \\cos A=\\frac{3}{5}$. Độ dài đường cao $h_a$ của $\\Delta ABC$ bằng",
  "options": [
   "A. $2\\sqrt{2}$.",
   "B. $7\\sqrt{2}$.",
   "C. $4\\sqrt{2}$.",
   "D. $\\frac{7\\sqrt{2}}{2}$."
  ],
  "correctAnswer": "D",
  "explanation": "Theo định lí côsin: $a^2=b^2+c^2-2bc\\cos A=7^2+5^2-2\\cdot7\\cdot5\\cdot\\dfrac{3}{5}=32$, nên $a=4\\sqrt{2}$.\nVì $\\sin A=\\sqrt{1-\\cos^2A}=\\dfrac{4}{5}$ nên diện tích $S=\\dfrac{1}{2}bc\\sin A=\\dfrac{1}{2}\\cdot7\\cdot5\\cdot\\dfrac{4}{5}=14$.\nDo đó $h_a=\\dfrac{2S}{a}=\\dfrac{28}{4\\sqrt{2}}=\\dfrac{7\\sqrt{2}}{2}$.\nChọn D."
 },
 {
  "id": 22,
  "type": "fill_blank",
  "content": "Khi gắn hệ tọa độ $Oxyz$ (đơn vị: km) vào một sân bay, mặt phẳng $(Oxy)$ trùng với mặt sân bay. Một máy bay bay theo đường thẳng từ vị trí $A(5;0;5)$ đến vị trí $B(10;10;3)$ và hạ cánh tại vị trí $M(a;b;0)$. Giá trị của $2a-b$ bằng ________.",
  "options": [],
  "correctAnswer": "10",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"35,195 215,195 290,140 110,140\" fill=\"rgba(37,99,235,.08)\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><line x1=\"70\" y1=\"80\" x2=\"70\" y2=\"175\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"165\" y1=\"112\" x2=\"165\" y2=\"160\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"70\" y1=\"80\" x2=\"165\" y2=\"112\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"165\" y1=\"112\" x2=\"278\" y2=\"150\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><polyline points=\"81.0,175.0 81.0,164.0 70.0,164.0\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><polyline points=\"176.0,160.0 176.0,149.0 165.0,149.0\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><circle cx=\"70\" cy=\"80\" r=\"3.2\" fill=\"#d97706\"/><text x=\"36\" y=\"70\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A(5;0;5)</text><circle cx=\"165\" cy=\"112\" r=\"3.2\" fill=\"#d97706\"/><text x=\"157\" y=\"100\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">B(10;10;3)</text><circle cx=\"278\" cy=\"150\" r=\"3.2\" fill=\"#d97706\"/><text x=\"182\" y=\"174\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">M(35/2;25;0)</text><text x=\"52\" y=\"132\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">5</text><text x=\"172\" y=\"140\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">3</text><text x=\"270\" y=\"132\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">(Oxy)</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Đường bay AB kéo dài cắt mặt sân bay (Oxy) tại M, z = 0</div></div>Đường thẳng $AB$ có vectơ chỉ phương $\\overrightarrow{AB}=(5;10;-2)$ nên điểm trên $AB$ có dạng $(5+5t;\\,10t;\\,5-2t)$.\nKhi hạ cánh, $z=0$ nên $5-2t=0$, tức $t=\\dfrac{5}{2}$.\nSuy ra $M\\left(\\dfrac{35}{2};25;0\\right)$, vậy $2a-b=35-25=10$.<br><b>Cách thuần túy:</b> Gọi $A',B'$ là hình chiếu của $A,B$ lên mặt sân bay $(Oxy)$; độ cao $AA'=5$, $BB'=3$. Đường bay kéo dài qua $B$ gặp mặt sân tại $M$. Trong mặt phẳng đứng $ABB'A'$, hai tam giác đồng dạng tạo bởi các đường cao $AA',BB'$ cho $\\dfrac{MB}{MA}=\\dfrac{BB'}{AA'}=\\dfrac35$, suy ra $MB=\\dfrac32AB$. Hình chiếu ngang cũng theo tỉ lệ ấy: $M'$ nằm ngoài đoạn $A'B'$ về phía $B'$ và $B'M'=\\dfrac32A'B'$ và $M'$ nằm trên tia $A'B'$ kéo dài qua $B'$. Với $A'(5;0)$, $B'(10;10)$ ta được $M'=(10;10)+\\dfrac32(5;10)=\\left(\\dfrac{35}{2};25\\right)$, tức $a=\\dfrac{35}{2}$, $b=25$ và $2a-b=35-25=10$."
 },
 {
  "id": 23,
  "type": "fill_blank",
  "content": "Cho hàm số $y=\\frac{2x+1}{x+1}$ có đồ thị $(C)$. Có ________ tiếp tuyến của đồ thị $(C)$ song song với đường thẳng $\\Delta: y=x+1$.",
  "options": [],
  "correctAnswer": "1",
  "explanation": "$y'=\\dfrac{1}{(x+1)^2}$.\nTiếp tuyến song song với $\\Delta:y=x+1$ phải có hệ số góc bằng $1$, tức $\\dfrac{1}{(x+1)^2}=1$, cho $x=0$ hoặc $x=-2$.\nTại $x=0$, tiếp tuyến là $y=x+1$, trùng với $\\Delta$ nên loại.\nTại $x=-2$, tiếp tuyến là $y=x+5$, song song với $\\Delta$.\nVậy có $1$ tiếp tuyến."
 },
 {
  "id": 24,
  "type": "true_false",
  "content": "Cho hàm số $y=x^2\\cdot e^{-x}$. Mỗi phát biểu sau đây là đúng hay sai?",
  "options": [],
  "propositions": [
   "Hàm số không có giá trị lớn nhất và giá trị nhỏ nhất.",
   "Hàm số đạt cực đại tại $x=0$ và đạt cực tiểu tại $x=2$.",
   "Giá trị nhỏ nhất của hàm số bằng $0$."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "false",
   "2": "true"
  },
  "explanation": "$y'=2xe^{-x}-x^2e^{-x}=x(2-x)e^{-x}$, nên $y'=0$ tại $x=0$ và $x=2$.\nDấu của $y'$ đổi từ âm sang dương tại $x=0$ và từ dương sang âm tại $x=2$, do đó hàm số đạt cực tiểu tại $x=0$, cực đại tại $x=2$: ý b) sai.\nVì $y=x^2e^{-x}\\ge 0$ và $y(0)=0$ nên giá trị nhỏ nhất bằng $0$: ý c) đúng.\nKhi $x\\to-\\infty$, $y\\to+\\infty$ nên hàm số không có giá trị lớn nhất nhưng có giá trị nhỏ nhất: ý a) sai."
 },
 {
  "id": 25,
  "type": "multiple_choice",
  "content": "Cho tập $A=\\{1;2;3;\\dots;2023;2024\\}$. Có bao nhiêu cách chọn $5$ số từ tập hợp $A$ sao cho các số được chọn lập thành một cấp số nhân tăng có công bội là một số nguyên dương?",
  "options": [
   "A. $126$.",
   "B. $161$.",
   "C. $111$.",
   "D. $150$."
  ],
  "correctAnswer": "B",
  "explanation": "Gọi cấp số nhân là $a,aq,aq^2,aq^3,aq^4$ với $q$ nguyên dương; vì dãy tăng nên $q\\ge 2$ và cần $aq^4\\le 2024$.\nVới $q=2$: $a\\le\\dfrac{2024}{16}$ cho $126$ cách; $q=3$: $a\\le\\dfrac{2024}{81}$ cho $24$ cách;\n$q=4$: $a\\le\\dfrac{2024}{256}$ cho $7$ cách; $q=5$: $a\\le\\dfrac{2024}{625}$ cho $3$ cách; $q=6$: $a\\le\\dfrac{2024}{1296}$ cho $1$ cách;\n$q\\ge7$ không có cách nào.\nTổng số cách là $126+24+7+3+1=161$.\nChọn B."
 },
 {
  "id": 26,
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
  "explanation": "Từ hình vẽ, $d$ cắt $(P)$ tại hai điểm có hoành độ $1$ và $6$, với tung độ tương ứng $3$ và $8$, và $(P)$ nằm dưới $d$ trên $[1;6]$.\nĐường thẳng qua $(1;3)$ và $(6;8)$ là [1] $y=x+2$.\nTheo định lí cơ bản của giải tích, [2] $\\int_1^6 f'(x)\\,dx=f(6)-f(1)=8-3=5$.\nDiện tích hình phẳng là $\\int_1^6\\big[(x+2)-f(x)\\big]dx=\\dfrac{125}{9}$, mà $\\int_1^6(x+2)\\,dx=\\dfrac{55}{2}$, nên [3] $\\int_1^6 f(x)\\,dx=\\dfrac{55}{2}-\\dfrac{125}{9}=\\dfrac{245}{18}$."
 },
 {
  "id": 27,
  "type": "multiple_choice",
  "content": "Trong không gian $Oxyz$, cho điểm $A(2;-1;-2)$ và đường thẳng $(d):\\frac{x-1}{1}=\\frac{y-1}{-1}=\\frac{z-1}{1}$. Gọi $(P)$ là mặt phẳng đi qua điểm $A$, song song với đường thẳng $(d)$ và khoảng cách từ đường thẳng $(d)$ tới mặt phẳng $(P)$ là lớn nhất. Mặt phẳng $(P)$ vuông góc với mặt phẳng nào sau đây?",
  "options": [
   "A. $x-y-6=0$.",
   "B. $x+3y+2z+10=0$.",
   "C. $x-2y-3z-1=0$.",
   "D. $3x+z+2=0$."
  ],
  "correctAnswer": "D",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"90,200 250,200 300,120 140,120\" fill=\"rgba(217,119,6,.13)\" stroke=\"#d97706\" stroke-width=\"2\"/><line x1=\"45\" y1=\"95\" x2=\"215\" y2=\"28\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"221\" y=\"32\" font-size=\"14\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">(d)</text><circle cx=\"105\" cy=\"70\" r=\"3.2\" fill=\"#d97706\"/><text x=\"35\" y=\"62\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">M(1;1;1)</text><line x1=\"105\" y1=\"70\" x2=\"170\" y2=\"160\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><polyline points=\"176.4,151.1 187.4,151.1 181.0,160.0\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><circle cx=\"170\" cy=\"160\" r=\"3.2\" fill=\"#d97706\"/><text x=\"178\" y=\"180\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A(2;-1;-2)</text><text x=\"255\" y=\"185\" font-size=\"15\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">(P)</text><text x=\"105\" y=\"105\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">AM ⟂ (P)</text><line x1=\"215\" y1=\"28\" x2=\"238\" y2=\"20\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><text x=\"242\" y=\"24\" font-size=\"14\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">u⃗</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: (P) qua A song song (d); AM vuông góc (P) nên khoảng cách lớn nhất</div></div>$(d)$ qua $M(1;1;1)$ và có vectơ chỉ phương $\\vec u=(1;-1;1)$.\nVì $(P)$ qua $A(2;-1;-2)$ và song song với $(d)$, vectơ pháp tuyến $\\vec n$ của $(P)$ vuông góc với $\\vec u$, và khoảng cách từ $(d)$ tới $(P)$ bằng khoảng cách từ $M$ tới $(P)$, tỉ lệ với $|\\overrightarrow{AM}\\cdot\\vec n|$ với $\\overrightarrow{AM}=(-1;2;3)$.\nTa có $\\overrightarrow{AM}\\cdot\\vec u=0$ nên khoảng cách lớn nhất khi $\\vec n$ cùng phương với $\\overrightarrow{AM}$, tức $\\vec n=(1;-2;-3)$ (hoặc vectơ đối).\nMặt phẳng ở phương án D có pháp tuyến $(3;0;1)$, vuông góc với $\\vec n$ vì $3\\cdot1+0\\cdot(-2)+1\\cdot(-3)=0$.\nChọn D.<br><b>Cách thuần túy:</b> Lấy $M(1;1;1)$ và $N(2;0;2)$ trên $(d)$. Ta có $AM^2=14$, $MN^2=3$, $AN^2=17=AM^2+MN^2$, nên theo Pythagore đảo $AM\\perp(d)$; vậy $M$ là chân đường vuông góc từ $A$ xuống $(d)$. Mặt phẳng $(P)$ qua $A$ song song $(d)$ chứa đường thẳng qua $A$ song song $(d)$; khoảng cách từ $(d)$ tới $(P)$ bằng khoảng cách từ $M$ tới $(P)$. Gọi $K$ là chân đường vuông góc từ $M$ xuống $(P)$; vì $A\\in(P)$, tam giác $MKA$ vuông tại $K$ nên $MK\\le MA$, đẳng thức khi $K\\equiv A$. Vậy $(P)$ xa nhất là mặt phẳng qua $A$ vuông góc với $AM$. Một mặt phẳng vuông góc với $(P)$ khi và chỉ khi nó chứa hướng $AM$, tức $AM$ song song với nó. Hướng $A\\to M$ có hiệu tọa độ $(-1;2;3)$; thay vào phần tuyến tính của bốn phương án lần lượt được $-3$, $11$, $-14$, $0$, chỉ phương án D cho $0$ (và $A$ không nằm trên mặt phẳng D), nên $AM$ song song mặt phẳng D và D vuông góc với $(P)$. Chọn D."
 },
 {
  "id": 28,
  "type": "multiple_choice",
  "content": "Cho hình chóp $S.ABCD$ có $ABCD$ là hình chữ nhật tâm $O$ với $AB=a, BC=a\\sqrt{3}$. Hình chiếu vuông góc của $S$ lên mặt phẳng $(ABCD)$ là trung điểm của đoạn $AO$. Biết góc giữa hai mặt phẳng $(SAC)$ và $(SBC)$ là $60^\\circ$. Thể tích khối chóp $S.ABCD$ là",
  "options": [
   "A. $\\frac{a^3\\sqrt{3}}{3}$.",
   "B. $\\frac{a^3\\sqrt{3}}{2}$.",
   "C. $\\frac{a^3}{2}$.",
   "D. $\\frac{a^3\\sqrt{6}}{8}$."
  ],
  "correctAnswer": "D",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"107,45 55,195 265,140\" fill=\"rgba(217,119,6,.13)\" stroke=\"none\" stroke-width=\"2\"/><polygon points=\"107,45 205,195 265,140\" fill=\"rgba(37,99,235,.10)\" stroke=\"none\" stroke-width=\"2\"/><line x1=\"55\" y1=\"195\" x2=\"115\" y2=\"140\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"115\" y1=\"140\" x2=\"265\" y2=\"140\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"107\" y1=\"45\" x2=\"115\" y2=\"140\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"55\" y1=\"195\" x2=\"265\" y2=\"140\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"55\" y1=\"195\" x2=\"205\" y2=\"195\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"205\" y1=\"195\" x2=\"265\" y2=\"140\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"107\" y1=\"45\" x2=\"55\" y2=\"195\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"107\" y1=\"45\" x2=\"205\" y2=\"195\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"107\" y1=\"45\" x2=\"265\" y2=\"140\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"107\" y1=\"181\" x2=\"107\" y2=\"45\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><polyline points=\"118.0,181.0 118.0,170.0 107.0,170.0\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><line x1=\"79.44015915931277\" y1=\"182.20630544887598\" x2=\"82.55984084068723\" y2=\"193.79369455112402\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"131.96765326297782\" y1=\"168.1989730669874\" x2=\"135.03234673702218\" y2=\"179.8010269330126\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><circle cx=\"107\" cy=\"45\" r=\"3.2\" fill=\"#d97706\"/><text x=\"103\" y=\"37\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">S</text><circle cx=\"55\" cy=\"195\" r=\"3.2\" fill=\"#d97706\"/><text x=\"39\" y=\"211\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A</text><circle cx=\"205\" cy=\"195\" r=\"3.2\" fill=\"#d97706\"/><text x=\"212\" y=\"211\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">B</text><circle cx=\"265\" cy=\"140\" r=\"3.2\" fill=\"#d97706\"/><text x=\"273\" y=\"148\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">C</text><circle cx=\"115\" cy=\"140\" r=\"3.2\" fill=\"#d97706\"/><text x=\"97\" y=\"142\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">D</text><circle cx=\"160\" cy=\"167\" r=\"3.2\" fill=\"#d97706\"/><text x=\"164\" y=\"183\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">O</text><circle cx=\"107\" cy=\"181\" r=\"3.2\" fill=\"#d97706\"/><text x=\"89\" y=\"197\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">H</text><text x=\"130\" y=\"212\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"middle\">AB = a</text><text x=\"248\" y=\"182\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">BC = a√3</text><text x=\"158\" y=\"80\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">∠((SAC),(SBC)) = 60°</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: H là trung điểm AO, SH vuông góc đáy; góc giữa (SAC) và (SBC) bằng 60°</div></div>Đặt $A(0;0;0)$, $B(a;0;0)$, $C(a;a\\sqrt{3};0)$; tâm $O\\left(\\dfrac{a}{2};\\dfrac{a\\sqrt{3}}{2};0\\right)$ nên trung điểm của $AO$ là $H\\left(\\dfrac{a}{4};\\dfrac{a\\sqrt{3}}{4};0\\right)$ và $S$ có dạng $\\left(\\dfrac{a}{4};\\dfrac{a\\sqrt{3}}{4};h\\right)$.\nVì $H$ nằm trên $AC$ nên $(SAC)$ là mặt phẳng đứng chứa $AC$, có pháp tuyến cùng phương $(\\sqrt{3};-1;0)$.\nMặt phẳng $(SBC)$ có pháp tuyến cùng phương $\\left(h;0;\\dfrac{3a}{4}\\right)$.\nGóc giữa hai mặt phẳng bằng $60^\\circ$ cho $\\dfrac{\\sqrt{3}h/2}{\\sqrt{h^2+9a^2/16}}=\\dfrac{1}{2}$, suy ra $h=\\dfrac{3a\\sqrt{2}}{8}$.\nThể tích $V=\\dfrac{1}{3}\\cdot AB\\cdot BC\\cdot h=\\dfrac{1}{3}\\cdot a\\cdot a\\sqrt{3}\\cdot\\dfrac{3a\\sqrt{2}}{8}=\\dfrac{a^3\\sqrt{6}}{8}$.\nChọn D.<br><b>Cách thuần túy:</b> Gọi $H$ là trung điểm của $AO$ (hình chiếu của $S$), $SH=h$. Vì $ABCD$ là hình chữ nhật với $AB=a$, $BC=a\\sqrt3$ nên $AC=2a$, $AH=\\dfrac a2$, $HC=\\dfrac{3a}{2}$, và góc $\\widehat{BAC}=60^\\circ$ (tam giác vuông $ABC$ có cạnh huyền gấp đôi cạnh $AB$). Hai mặt phẳng $(SAC)$ và $(SBC)$ cắt nhau theo $SC$. Gọi $E$ là chân đường vuông góc từ $B$ xuống $AC$; vì $BE\\perp AC$ và $BE\\perp SH$ (đường $SH$ vuông góc mặt đáy) nên $BE\\perp(SAC)$, và $BE=\\dfrac{AB\\cdot BC}{AC}=\\dfrac{a\\sqrt3}{2}$ theo diện tích tam giác $ABC$. Gọi $X$ là chân đường vuông góc từ $B$ xuống $SC$; theo định lí ba đường vuông góc, $EX\\perp SC$, nên góc $\\widehat{BXE}$ là góc phẳng của góc giữa hai mặt phẳng (hoặc góc bù), thành thử $BE=BX\\sin60^\\circ$, suy ra $BX=a$. Trong tam giác $ABH$, định lí cosin cho $HB^2=a^2+\\dfrac{a^2}{4}-2\\cdot a\\cdot\\dfrac a2\\cos60^\\circ=\\dfrac{3a^2}{4}$. Do đó $SB^2=h^2+\\dfrac{3a^2}{4}$ và $SC^2=h^2+\\dfrac{9a^2}{4}$, nên $SC^2-SB^2=\\dfrac{3a^2}{2}$. Trong tam giác $SBC$, góc tại $C$ nhọn vì $SC^2+BC^2-SB^2=\\dfrac{9a^2}{2}>0$, nên $X$ nằm trên tia $CS$ và $CX=\\sqrt{BC^2-BX^2}=a\\sqrt2$, $SX=SC-a\\sqrt2$. Pythagore trong tam giác $SBX$: $SB^2=a^2+(SC-a\\sqrt2)^2$; kết hợp với $SC^2-SB^2=\\dfrac{3a^2}{2}$ được $2\\sqrt2\\,a\\cdot SC=\\dfrac{9a^2}{2}$, tức $SC=\\dfrac{9a\\sqrt2}{8}$. Vậy $h^2=SC^2-HC^2=\\dfrac{81a^2}{32}-\\dfrac{9a^2}{4}=\\dfrac{9a^2}{32}$, $h=\\dfrac{3a\\sqrt2}{8}$. Thể tích $V=\\dfrac13\\cdot AB\\cdot BC\\cdot h=\\dfrac13\\cdot a\\cdot a\\sqrt3\\cdot\\dfrac{3a\\sqrt2}{8}=\\dfrac{a^3\\sqrt6}{8}$. Chọn D."
 },
 {
  "id": 29,
  "type": "true_false",
  "content": "Cho hàm số $y=x^4-4x^3+(m-2)x^2+8x+4$ có đồ thị $(C)$. Mỗi phát biểu sau đây là đúng hay sai?",
  "options": [],
  "propositions": [
   "Với $m=2$ thì đồ thị hàm số $(C)$ đã cho cắt trục hoành tại $3$ điểm phân biệt.",
   "Có tất cả $10$ giá trị nguyên của $m$ để đồ thị hàm số $(C)$ đã cho cắt trục hoành tại đúng hai điểm có hoành độ lớn hơn $1$."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "false"
  },
  "explanation": "Viết lại $y=(x^2-2x-2)^2+(m-2)x^2$.\na) Với $m=2$, $y=(x^2-2x-2)^2\\ge0$, bằng $0$ chỉ tại $x=1\\pm\\sqrt{3}$, tức đồ thị cắt trục hoành tại $2$ điểm phân biệt, không phải $3$: ý a) sai.\nb) Đặt $u=x-1$ thì $y=(u^2-3)^2+(m-2)(u+1)^2$; cần đúng hai nghiệm $u>0$.\nNếu $m\\ge2$ thì có tối đa một nghiệm $u>0$.\nNếu $m&lt;2$, đặt $t=2-m>0$ thì $y=\\big[u^2-\\sqrt{t}(u+1)-3\\big]\\big[u^2+\\sqrt{t}(u+1)-3\\big]$;\nthừa số thứ nhất luôn có đúng một nghiệm dương, thừa số thứ hai có đúng một nghiệm dương khi và chỉ khi $t&lt;9$.\nVậy cần $0&lt;2-m&lt;9$, tức $-7&lt;m&lt;2$, có $8$ giá trị nguyên $m\\in\\{-6;\\dots;1\\}$, không phải $10$: ý b) sai."
 },
 {
  "id": 30,
  "type": "multiple_choice",
  "content": "Cho hình lăng trụ đứng $ABC.A'B'C'$. Biết rằng góc giữa hai mặt phẳng $(A'BC)$ và $(ABC)$ là $30^\\circ$, tam giác $A'BC$ đều và có diện tích bằng $\\sqrt{3}$. Thể tích khối lăng trụ $ABC.A'B'C'$ bằng",
  "options": [
   "A. $2\\sqrt{3}$.",
   "B. $6$.",
   "C. $\\frac{3\\sqrt{3}}{4}$.",
   "D. $\\frac{\\sqrt{3}}{4}$."
  ],
  "correctAnswer": "C",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"70,80 180,195 265,145\" fill=\"rgba(217,119,6,.13)\" stroke=\"#d97706\" stroke-width=\"2\"/><line x1=\"70\" y1=\"195\" x2=\"265\" y2=\"145\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"70\" y1=\"195\" x2=\"180\" y2=\"195\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"180\" y1=\"195\" x2=\"265\" y2=\"145\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"70\" y1=\"195\" x2=\"70\" y2=\"80\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"180\" y1=\"195\" x2=\"180\" y2=\"80\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"265\" y1=\"145\" x2=\"265\" y2=\"30\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"70\" y1=\"80\" x2=\"180\" y2=\"80\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"180\" y1=\"80\" x2=\"265\" y2=\"30\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"70\" y1=\"80\" x2=\"265\" y2=\"30\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"70\" y1=\"195\" x2=\"222\" y2=\"170\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"70\" y1=\"80\" x2=\"222\" y2=\"170\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><circle cx=\"70\" cy=\"195\" r=\"3.2\" fill=\"#d97706\"/><text x=\"54\" y=\"211\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A</text><circle cx=\"180\" cy=\"195\" r=\"3.2\" fill=\"#d97706\"/><text x=\"184\" y=\"213\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">B</text><circle cx=\"265\" cy=\"145\" r=\"3.2\" fill=\"#d97706\"/><text x=\"273\" y=\"155\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">C</text><circle cx=\"70\" cy=\"80\" r=\"3.2\" fill=\"#d97706\"/><text x=\"50\" y=\"76\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A'</text><circle cx=\"180\" cy=\"80\" r=\"3.2\" fill=\"#d97706\"/><text x=\"184\" y=\"72\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">B'</text><circle cx=\"265\" cy=\"30\" r=\"3.2\" fill=\"#d97706\"/><text x=\"271\" y=\"26\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">C'</text><circle cx=\"222\" cy=\"170\" r=\"3.2\" fill=\"#d97706\"/><text x=\"224\" y=\"188\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">H</text><text x=\"150\" y=\"158\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"middle\">BC = 2</text><text x=\"30\" y=\"140\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">AA' = √3/2</text><text x=\"150\" y=\"120\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">∠A'HA = 30°</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Tam giác A'BC đều cạnh 2; góc giữa (A'BC) và đáy là góc A'HA = 30°</div></div>Tam giác đều $A'BC$ có diện tích $\\sqrt{3}$ nên cạnh của nó bằng $2$ (vì $\\dfrac{s^2\\sqrt{3}}{4}=\\sqrt{3}$), tức $BC=2$.\nHình chiếu của $A'BC$ lên $(ABC)$ là $ABC$ và góc giữa hai mặt phẳng bằng $30^\\circ$, nên $S_{ABC}=S_{A'BC}\\cos30^\\circ=\\sqrt{3}\\cdot\\dfrac{\\sqrt{3}}{2}=\\dfrac{3}{2}$.\nKhoảng cách từ $A$ tới $BC$ là $\\dfrac{2S_{ABC}}{BC}=\\dfrac{3}{2}$, và chiều cao lăng trụ $AA'=\\dfrac{3}{2}\\tan30^\\circ=\\dfrac{\\sqrt{3}}{2}$.\nThể tích $V=S_{ABC}\\cdot AA'=\\dfrac{3}{2}\\cdot\\dfrac{\\sqrt{3}}{2}=\\dfrac{3\\sqrt{3}}{4}$.\nChọn C.<br><b>Cách thuần túy:</b> Tam giác đều $A'BC$ có diện tích $\\sqrt3$ nên cạnh của nó bằng $2$ (vì $\\dfrac{s^2\\sqrt3}{4}=\\sqrt3$), tức $BC=2$ và đường cao từ $A'$ xuống $BC$ bằng $\\sqrt3$. Gọi $H$ là chân đường vuông góc từ $A$ xuống $BC$; vì $AA'$ vuông góc mặt đáy, định lí ba đường vuông góc cho $A'H\\perp BC$, nên góc $\\widehat{A'HA}$ là góc giữa hai mặt phẳng $(A'BC)$ và $(ABC)$, bằng $30^\\circ$. Trong tam giác $AA'H$ vuông tại $A$ với cạnh huyền $A'H=\\sqrt3$: $AH=\\sqrt3\\cos30^\\circ=\\dfrac32$ và $AA'=\\sqrt3\\sin30^\\circ=\\dfrac{\\sqrt3}{2}$. Diện tích đáy $S_{ABC}=\\dfrac12\\cdot BC\\cdot AH=\\dfrac32$, nên thể tích lăng trụ đứng $V=S_{ABC}\\cdot AA'=\\dfrac32\\cdot\\dfrac{\\sqrt3}{2}=\\dfrac{3\\sqrt3}{4}$. Chọn C."
 },
 {
  "id": 31,
  "type": "fill_blank",
  "content": "Một người thống kê lại thời gian thực hiện các cuộc gọi điện thoại (đơn vị: giây) của người đó trong một tuần ở bảng sau:<br><table class='w-full text-center border-collapse border border-gray-300 mt-2 mb-3 text-sm'><tr><th class='border border-gray-300 p-2'>Thời gian</th><td class='border border-gray-300 p-2'>[0;60)</td><td class='border border-gray-300 p-2'>[60;120)</td><td class='border border-gray-300 p-2'>[120;180)</td><td class='border border-gray-300 p-2'>[180;240)</td><td class='border border-gray-300 p-2'>[240;300)</td><td class='border border-gray-300 p-2'>[300;360)</td></tr><tr><th class='border border-gray-300 p-2'>Số cuộc gọi</th><td class='border border-gray-300 p-2'>8</td><td class='border border-gray-300 p-2'>10</td><td class='border border-gray-300 p-2'>7</td><td class='border border-gray-300 p-2'>5</td><td class='border border-gray-300 p-2'>2</td><td class='border border-gray-300 p-2'>1</td></tr></table><br>Khoảng tứ phân vị của mẫu số liệu ghép nhóm trên bằng ________.",
  "options": [],
  "correctAnswer": "116,36",
  "explanation": "Mẫu có $n=8+10+7+5+2+1=33$ cuộc gọi.\nTứ phân vị thứ nhất nằm ở nhóm $[60;120)$: $Q_1=60+\\dfrac{33/4-8}{10}\\cdot60=61{,}5$.\nTứ phân vị thứ ba nằm ở nhóm $[120;180)$: $Q_3=120+\\dfrac{3\\cdot33/4-18}{7}\\cdot60=\\dfrac{1245}{7}\\approx177{,}86$.\nKhoảng tứ phân vị là $Q_3-Q_1=\\dfrac{1629}{14}\\approx116{,}36$."
 },
 {
  "id": 32,
  "type": "fill_blank",
  "content": "Một đống đất được vun thành hình một khối chóp cụt tứ giác đều có cạnh đáy lớn bằng $2\\text{ m}$, cạnh đáy nhỏ bằng $1\\text{ m}$ và chiều cao bằng $2\\text{ m}$.<br><img src='https://i.postimg.cc/SsgyKt3t/32.png' class='mt-4 mb-4 w-full max-w-xs mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Thể tích đống đất có giá trị gần nhất bằng ________ $\\text{m}^3$. <i>(Làm tròn đến chữ số thập phân thứ hai)</i>",
  "options": [],
  "correctAnswer": "4,67",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"55,200 235,200 205,80 105,80\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\" stroke-width=\"2\"/><polygon points=\"105,80 205,80 235,55 135,55\" fill=\"rgba(217,119,6,.13)\" stroke=\"#d97706\" stroke-width=\"2\"/><line x1=\"55\" y1=\"200\" x2=\"105\" y2=\"160\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"105\" y1=\"160\" x2=\"285\" y2=\"160\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"105\" y1=\"80\" x2=\"135\" y2=\"55\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"135\" y1=\"55\" x2=\"235\" y2=\"55\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"55\" y1=\"200\" x2=\"235\" y2=\"200\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"235\" y1=\"200\" x2=\"285\" y2=\"160\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"55\" y1=\"200\" x2=\"105\" y2=\"80\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"235\" y1=\"200\" x2=\"205\" y2=\"80\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"285\" y1=\"160\" x2=\"235\" y2=\"55\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"105\" y1=\"80\" x2=\"205\" y2=\"80\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"205\" y1=\"80\" x2=\"235\" y2=\"55\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"170\" y1=\"180\" x2=\"170\" y2=\"67\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><polyline points=\"181.0,180.0 181.0,169.0 170.0,169.0\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><circle cx=\"170\" cy=\"180\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"170\" cy=\"67\" r=\"3.2\" fill=\"#d97706\"/><text x=\"145\" y=\"222\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"middle\">cạnh đáy lớn 2 m, S₁ = 4</text><text x=\"170\" y=\"42\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"middle\">cạnh đáy nhỏ 1 m, S₂ = 1</text><text x=\"178\" y=\"128\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">h = 2 m</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Chóp cụt tứ giác đều: đáy lớn 2 m, đáy nhỏ 1 m, chiều cao 2 m</div></div>Đống đất là khối chóp cụt tứ giác đều có diện tích hai đáy $S_1=2^2=4\\ \\text{m}^2$, $S_2=1^2=1\\ \\text{m}^2$ và chiều cao $h=2\\ \\text{m}$.\nThể tích $V=\\dfrac{h}{3}\\left(S_1+S_2+\\sqrt{S_1S_2}\\right)=\\dfrac{2}{3}(4+1+2)=\\dfrac{14}{3}\\approx4{,}67\\ \\text{m}^3$.<br><b>Cách thuần túy:</b> Bổ sung khối chóp cụt thành khối chóp tứ giác đều đầy đủ. Đáy nhỏ cạnh $1$ m bằng một nửa đáy lớn cạnh $2$ m nên theo tính đồng dạng, chiều cao của phần chóp nhỏ bị cắt bằng chiều cao của khối cụt, tức $2$ m, và chiều cao khối chóp đầy đủ bằng $4$ m. Thể tích khối cụt bằng hiệu hai thể tích: $V=\\dfrac13\\cdot2^2\\cdot4-\\dfrac13\\cdot1^2\\cdot2=\\dfrac{16}{3}-\\dfrac23=\\dfrac{14}{3}\\approx4{,}67\\ \\text{m}^3$."
 },
 {
  "id": 33,
  "type": "multiple_choice",
  "content": "Gọi $S$ là tập hợp tất cả các giá trị của tham số $m$ để bất phương trình $\\log_3(x^2-5x+m)>\\log_3(x-2)$ có tập nghiệm chứa khoảng $(2;+\\infty)$. Khẳng định nào sau đây là đúng?",
  "options": [
   "A. $S=(7;+\\infty)$.",
   "B. $S=[6;+\\infty)$.",
   "C. $S=(-\\infty;4)$.",
   "D. $S=(-\\infty;5]$."
  ],
  "correctAnswer": "A",
  "explanation": "Để bất phương trình đúng với mọi $x>2$, cần $x^2-5x+m>x-2$ với mọi $x>2$ (khi đó biểu thức trong logarit tự động dương).\nĐiều này tương đương $x^2-6x+m+2>0$ với mọi $x>2$.\nHàm $x^2-6x+m+2$ đạt giá trị nhỏ nhất tại $x=3$ bằng $m-7$, nên cần $m-7>0$, tức $m>7$.\nVậy $S=(7;+\\infty)$.\nChọn A."
 },
 {
  "id": 34,
  "type": "true_false",
  "content": "Cho hình chóp $S.ABCD$ có đáy là hình thoi tâm $O$, đường thẳng $SO$ vuông góc với mặt phẳng $(ABCD)$. Biết $AB=SB=a$, $SO=\\frac{a\\sqrt{6}}{3}$. Gọi $M$ là trung điểm của $SA$. Mỗi phát biểu sau đây là đúng hay sai?",
  "options": [],
  "propositions": [
   "Góc giữa hai mặt phẳng $(SAB)$ và $(SAD)$ là góc $\\widehat{BMD}$.",
   "Số đo góc $\\widehat{BMO}=60^\\circ$.",
   "Số đo góc giữa hai mặt phẳng $(SAB)$ và $(SAD)$ là $60^\\circ$."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false",
   "2": "false"
  },
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"160,35 45,175 160,205\" fill=\"rgba(217,119,6,.13)\" stroke=\"none\" stroke-width=\"2\"/><polygon points=\"160,35 45,175 160,140\" fill=\"rgba(37,99,235,.10)\" stroke=\"none\" stroke-width=\"2\"/><line x1=\"45\" y1=\"175\" x2=\"275\" y2=\"175\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"160\" y1=\"205\" x2=\"160\" y2=\"140\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"45\" y1=\"175\" x2=\"160\" y2=\"205\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"160\" y1=\"205\" x2=\"275\" y2=\"175\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"275\" y1=\"175\" x2=\"160\" y2=\"140\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"160\" y1=\"140\" x2=\"45\" y2=\"175\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"160\" y1=\"35\" x2=\"45\" y2=\"175\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"160\" y1=\"35\" x2=\"160\" y2=\"205\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"160\" y1=\"35\" x2=\"275\" y2=\"175\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"160\" y1=\"35\" x2=\"160\" y2=\"140\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"160\" y1=\"35\" x2=\"160\" y2=\"172\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><polyline points=\"171.0,172.0 171.0,161.0 160.0,161.0\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><line x1=\"160\" y1=\"205\" x2=\"102\" y2=\"105\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"160\" y1=\"140\" x2=\"102\" y2=\"105\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"135.62012936543337\" y1=\"73.82810718850193\" x2=\"126.37987063456663\" y2=\"66.17189281149807\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"78.15261516049155\" y1=\"143.7885580592574\" x2=\"68.84738483950845\" y2=\"136.2114419407426\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><circle cx=\"160\" cy=\"35\" r=\"3.2\" fill=\"#d97706\"/><text x=\"156\" y=\"27\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">S</text><circle cx=\"45\" cy=\"175\" r=\"3.2\" fill=\"#d97706\"/><text x=\"29\" y=\"189\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A</text><circle cx=\"160\" cy=\"205\" r=\"3.2\" fill=\"#d97706\"/><text x=\"156\" y=\"225\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">B</text><circle cx=\"275\" cy=\"175\" r=\"3.2\" fill=\"#d97706\"/><text x=\"283\" y=\"189\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">C</text><circle cx=\"160\" cy=\"140\" r=\"3.2\" fill=\"#d97706\"/><text x=\"166\" y=\"136\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">D</text><circle cx=\"160\" cy=\"172\" r=\"3.2\" fill=\"#d97706\"/><text x=\"166\" y=\"188\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">O</text><circle cx=\"102\" cy=\"105\" r=\"3.2\" fill=\"#d97706\"/><text x=\"84\" y=\"101\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">M</text><text x=\"196\" y=\"120\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">AB = SB = a</text><text x=\"168\" y=\"105\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">SO = a√6/3</text><text x=\"70\" y=\"150\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">∠BMD = 90°</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: SO vuông góc đáy thoi, M trung điểm SA; BM, DM vuông góc SA, góc BMD = 90°</div></div>Từ $SB=a$ và $SO=\\dfrac{a\\sqrt{6}}{3}$ được $OB=\\sqrt{SB^2-SO^2}=\\dfrac{a}{\\sqrt{3}}$, rồi $OA=\\sqrt{AB^2-OB^2}=a\\sqrt{\\dfrac{2}{3}}$ và $SA=\\sqrt{SO^2+OA^2}=\\dfrac{2a}{\\sqrt{3}}$.\na) Vì $SB=AB=a$ và $M$ là trung điểm của $SA$ nên $BM\\perp SA$; tương tự $SD=AD=a$ nên $DM\\perp SA$.\nDo đó góc giữa $(SAB)$ và $(SAD)$ là góc $\\widehat{BMD}$: ý a) đúng.\nTa có $BM=DM=\\sqrt{a^2-SA^2/4}=a\\sqrt{\\dfrac{2}{3}}$ và $BD=2OB=\\dfrac{2a}{\\sqrt{3}}$, nên $BM^2+DM^2=BD^2$, tức $\\widehat{BMD}=90^\\circ$: ý c) sai.\nb) Với hệ trục tại $O$ (trục hoành dọc $OA$, trục tung dọc $OB$, trục cao dọc $OS$), $M\\left(\\dfrac{a\\sqrt{6}}{6};0;\\dfrac{a\\sqrt{6}}{6}\\right)$ và $B\\left(0;\\dfrac{a}{\\sqrt{3}};0\\right)$ cho $\\cos\\widehat{BMO}=\\dfrac{1}{\\sqrt{2}}$, tức $\\widehat{BMO}=45^\\circ\\ne60^\\circ$: ý b) sai.<br><b>Cách thuần túy:</b> Vì $SO\\perp(ABCD)$ nên $OB=\\sqrt{SB^2-SO^2}=\\sqrt{a^2-\\dfrac{6a^2}{9}}=\\dfrac{a}{\\sqrt3}$; hai đường chéo hình thoi vuông góc nhau nên $OA=\\sqrt{AB^2-OB^2}=a\\sqrt{\\dfrac23}$ và $SA=\\sqrt{SO^2+OA^2}=\\dfrac{2a}{\\sqrt3}$. a) Đúng: tam giác $SAB$ cân tại $B$ ($SB=AB=a$) và $M$ là trung điểm $SA$ nên $BM\\perp SA$; tương tự $SD=SB=a=AD$ (hai tam giác vuông $SOD$, $SOB$ bằng nhau) nên $DM\\perp SA$. Hai mặt phẳng $(SAB)$, $(SAD)$ cắt nhau theo $SA$ và $BM,DM$ cùng vuông góc $SA$ tại $M$, vậy góc giữa chúng là $\\widehat{BMD}$. b) Sai: $BM=\\sqrt{a^2-\\dfrac{SA^2}{4}}=a\\sqrt{\\dfrac23}$. Đoạn $MO$ là đường trung bình trong tam giác $SAC$ ($M$ trung điểm $SA$, $O$ trung điểm $AC$) nên $MO=\\dfrac{SC}{2}=\\dfrac{SA}{2}=\\dfrac{a}{\\sqrt3}=OB$. Vì $BM^2=\\dfrac{2a^2}{3}=MO^2+OB^2$, tam giác $BMO$ vuông cân tại $O$, do đó $\\widehat{BMO}=45^\\circ\\ne60^\\circ$. c) Sai: $DM=BM=a\\sqrt{\\dfrac23}$ và $BD=2OB=\\dfrac{2a}{\\sqrt3}$; vì $BM^2+DM^2=\\dfrac{4a^2}{3}=BD^2$ nên $\\widehat{BMD}=90^\\circ\\ne60^\\circ$."
 },
 {
  "id": 35,
  "type": "multiple_choice",
  "content": "An và Bình cùng tham gia kỳ thi thử Tốt nghiệp THPT. Ngoài ba môn bắt buộc, An và Bình đều đăng ký thi thêm đúng hai môn tự chọn trong ba môn Vật lí, Hóa học và Sinh học. Mỗi môn tự chọn có $8$ mã đề thi khác nhau. Xác suất để An và Bình có chung đúng một môn thi tự chọn và chung một mã đề là",
  "options": [
   "A. $\\frac{1}{9}$.",
   "B. $\\frac{1}{10}$.",
   "C. $\\frac{1}{12}$.",
   "D. $\\frac{1}{24}$."
  ],
  "correctAnswer": "C",
  "explanation": "Cố định hai môn tự chọn của An.\nBình chọn $2$ trong $3$ môn: có $2$ cách chọn chung đúng một môn với An (chọn $1$ trong $2$ môn của An và môn còn lại) trên tổng số $C_3^2=3$ cách, nên xác suất chung đúng một môn là $\\dfrac{2}{3}$.\nVới môn chung đó, xác suất hai người trùng mã đề là $\\dfrac{1}{8}$.\nHai việc này độc lập nên xác suất cần tìm là $\\dfrac{2}{3}\\cdot\\dfrac{1}{8}=\\dfrac{1}{12}$.\nChọn C."
 },
 {
  "id": 36,
  "type": "multiple_choice",
  "content": "Cho hình lăng trụ $ABC.A'B'C'$ có đáy $ABC$ là tam giác đều cạnh $a$. Hình chiếu của $A'$ lên mặt phẳng $(ABC)$ trùng với trung điểm $BC$. Biết góc giữa hai mặt phẳng $(ABB'A')$ và $(A'B'C')$ bằng $60^\\circ$. Khoảng cách $d$ giữa hai đường thẳng $B'C'$ và $AA'$ bằng bao nhiêu?",
  "options": [
   "A. $d=\\frac{3a\\sqrt{7}}{14}$.",
   "B. $d=\\frac{a\\sqrt{21}}{14}$.",
   "C. $d=\\frac{3a}{4}$.",
   "D. $d=\\frac{a\\sqrt{3}}{4}$."
  ],
  "correctAnswer": "A",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"60,195 230,195 230,110 60,110\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\" stroke-width=\"2\"/><line x1=\"60\" y1=\"195\" x2=\"230\" y2=\"195\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"230\" y1=\"195\" x2=\"145\" y2=\"130\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"145\" y1=\"130\" x2=\"60\" y2=\"195\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"60\" y1=\"195\" x2=\"60\" y2=\"110\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"230\" y1=\"195\" x2=\"230\" y2=\"110\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"145\" y1=\"130\" x2=\"145\" y2=\"45\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"60\" y1=\"110\" x2=\"230\" y2=\"110\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"145\" y1=\"45\" x2=\"60\" y2=\"110\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"145\" y1=\"45\" x2=\"230\" y2=\"110\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"145\" y1=\"195\" x2=\"145\" y2=\"45\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><polyline points=\"156.0,195.0 156.0,184.0 145.0,184.0\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><line x1=\"102.5\" y1=\"189.0\" x2=\"102.5\" y2=\"201.0\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"187.5\" y1=\"189.0\" x2=\"187.5\" y2=\"201.0\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"145\" y1=\"110\" x2=\"145\" y2=\"88\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><circle cx=\"145\" cy=\"130\" r=\"3.2\" fill=\"#d97706\"/><text x=\"127\" y=\"134\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A</text><circle cx=\"60\" cy=\"195\" r=\"3.2\" fill=\"#d97706\"/><text x=\"44\" y=\"211\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">B</text><circle cx=\"230\" cy=\"195\" r=\"3.2\" fill=\"#d97706\"/><text x=\"238\" y=\"211\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">C</text><circle cx=\"145\" cy=\"195\" r=\"3.2\" fill=\"#d97706\"/><text x=\"139\" y=\"215\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">M</text><circle cx=\"145\" cy=\"45\" r=\"3.2\" fill=\"#d97706\"/><text x=\"141\" y=\"35\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A'</text><circle cx=\"60\" cy=\"110\" r=\"3.2\" fill=\"#d97706\"/><text x=\"38\" y=\"114\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">B'</text><circle cx=\"230\" cy=\"110\" r=\"3.2\" fill=\"#d97706\"/><text x=\"238\" y=\"114\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">C'</text><text x=\"152\" y=\"100\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">d</text><text x=\"152\" y=\"150\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">h = 3a/4</text><text x=\"145\" y=\"228\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"middle\">ABC đều cạnh a, M trung điểm BC</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Hình chiếu của A' là trung điểm M của BC; khoảng cách giữa B'C' và AA' là d</div></div>Đặt $B\\left(-\\dfrac{a}{2};0;0\\right)$, $C\\left(\\dfrac{a}{2};0;0\\right)$, $A\\left(0;\\dfrac{a\\sqrt{3}}{2};0\\right)$ và $A'(0;0;h)$ vì hình chiếu của $A'$ là trung điểm $BC$.\nMặt phẳng $(A'B'C')$ song song với $(ABC)$ nên nằm ngang; mặt phẳng $(ABB'A')$ có pháp tuyến cùng phương với $\\overrightarrow{AB}\\times\\overrightarrow{AA'}=\\left(-\\dfrac{a\\sqrt{3}h}{2};\\dfrac{ah}{2};\\dfrac{a^2\\sqrt{3}}{4}\\right)$.\nGóc giữa hai mặt phẳng bằng $60^\\circ$ cho $\\dfrac{a\\sqrt{3}/4}{\\sqrt{h^2+3a^2/16}}=\\dfrac{1}{2}$, suy ra $h=\\dfrac{3a}{4}$.\nĐường thẳng $B'C'$ có hướng $(1;0;0)$, đường thẳng $AA'$ có hướng $\\left(0;-\\dfrac{a\\sqrt{3}}{2};h\\right)$;\ncông thức khoảng cách hai đường thẳng chéo nhau cho $d=\\dfrac{a\\sqrt{3}h/2}{\\sqrt{h^2+3a^2/4}}=\\dfrac{3a\\sqrt{7}}{14}$ khi $h=\\dfrac{3a}{4}$.\nChọn A.<br><b>Cách thuần túy:</b> Gọi $M$ là trung điểm $BC$; $A'M$ vuông góc mặt đáy, đặt $A'M=h$, và $AM=\\dfrac{a\\sqrt3}{2}$. Mặt phẳng $(A'B'C')$ song song $(ABC)$ nên góc đã cho bằng góc giữa $(ABB'A')$ và $(ABC)$, hai mặt cắt nhau theo $AB$. Gọi $E$ là chân đường vuông góc từ $M$ xuống $AB$; theo định lí ba đường vuông góc $A'E\\perp AB$, nên góc $\\widehat{A'EM}=60^\\circ$. Vì $M$ là trung điểm $BC$, khoảng cách $ME$ bằng nửa khoảng cách từ $C$ tới $AB$, tức $ME=\\dfrac12\\cdot\\dfrac{a\\sqrt3}{2}=\\dfrac{a\\sqrt3}{4}$. Trong tam giác $A'ME$ vuông tại $M$: $h=ME\\tan60^\\circ=\\dfrac{a\\sqrt3}{4}\\cdot\\sqrt3=\\dfrac{3a}{4}$. Nay xét khoảng cách giữa $B'C'$ và $AA'$. Vì $BC\\perp AM$ và $BC\\perp A'M$ nên $BC\\perp(AMA')$, mà $B'C'\\parallel BC$ nên $B'C'\\perp(AMA')$. Gọi $N$ là trung điểm $B'C'$; $N$ nằm trong mặt phẳng $(AMA')$ (vì $A'N\\parallel AM$ và $MN\\parallel AA'$), nên đoạn vuông góc chung của hai đường thẳng là đoạn kẻ từ $N$ vuông góc với $AA'$ trong mặt phẳng $(AMA')$, và độ dài của nó bằng khoảng cách từ $M$ tới $AA'$ (hai đường $MN$, $AA'$ song song). Tam giác $AMA'$ vuông tại $M$ có $AA'=\\sqrt{AM^2+h^2}=\\sqrt{\\dfrac{3a^2}{4}+\\dfrac{9a^2}{16}}=\\dfrac{a\\sqrt{21}}{4}$; đường cao từ $M$ xuống cạnh huyền bằng $\\dfrac{AM\\cdot A'M}{AA'}=\\dfrac{\\frac{a\\sqrt3}{2}\\cdot\\frac{3a}{4}}{\\frac{a\\sqrt{21}}{4}}=\\dfrac{3a\\sqrt7}{14}$. Vậy $d=\\dfrac{3a\\sqrt7}{14}$. Chọn A."
 },
 {
  "id": 37,
  "type": "fill_blank",
  "content": "Trong không gian $Oxyz$, cho đường thẳng $d:\\frac{x}{2}=\\frac{y-1}{-1}=\\frac{z+1}{-1}$ và điểm $A(1;1;1)$. Hai điểm $B, C$ di động trên đường thẳng $d$ sao cho mặt phẳng $(OAB)$ vuông góc với mặt phẳng $(OAC)$. Gọi điểm $B'$ là hình chiếu vuông góc của điểm $B$ lên đường thẳng $AC$. Quỹ tích các điểm $B'$ nằm trên một đường tròn cố định có bán kính $r$ bằng ________. <i>(Làm tròn đến chữ số thập phân thứ hai)</i>",
  "options": [],
  "correctAnswer": "0,67",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"45,205 240,205 300,120 105,120\" fill=\"rgba(37,99,235,.08)\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><line x1=\"70\" y1=\"185\" x2=\"285\" y2=\"95\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"291\" y=\"99\" font-size=\"14\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">d</text><line x1=\"120\" y1=\"175\" x2=\"120\" y2=\"55\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"120\" y1=\"175\" x2=\"205\" y2=\"150\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"120\" y1=\"175\" x2=\"270\" y2=\"105\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polyline points=\"130.6,171.9 130.6,160.9 120.0,164.0\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><line x1=\"120\" y1=\"55\" x2=\"270\" y2=\"105\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"205\" y1=\"150\" x2=\"228\" y2=\"124\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><polyline points=\"238.0,119.5 230.7,127.7 220.7,132.2\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><ellipse cx=\"228\" cy=\"124\" rx=\"34\" ry=\"13\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\" stroke-dasharray=\"5 4\" transform=\"rotate(-24 228 124)\"/><circle cx=\"120\" cy=\"175\" r=\"3.2\" fill=\"#d97706\"/><text x=\"104\" y=\"191\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">O</text><circle cx=\"120\" cy=\"55\" r=\"3.2\" fill=\"#d97706\"/><text x=\"90\" y=\"45\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A(1;1;1)</text><circle cx=\"205\" cy=\"150\" r=\"3.2\" fill=\"#d97706\"/><text x=\"191\" y=\"168\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">B</text><circle cx=\"270\" cy=\"105\" r=\"3.2\" fill=\"#d97706\"/><text x=\"278\" y=\"109\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">C</text><circle cx=\"228\" cy=\"124\" r=\"3.2\" fill=\"#d97706\"/><text x=\"234\" y=\"116\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">B'</text><text x=\"52\" y=\"228\" font-size=\"12\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">d ⊂ (x+y+z=0), OA ⟂ OB, OC; OB ⟂ OC</text><text x=\"210\" y=\"70\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">r ≈ 0,67</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: B, C trên d với OB vuông góc OC; B' là hình chiếu của B lên AC, quỹ tích là đường tròn r ≈ 0,67</div></div>Mọi điểm của $d$ có dạng $(2t;1-t;-1-t)$ và thỏa mãn $x+y+z=0$, nên $d$ nằm trong mặt phẳng qua $O$ vuông góc với $OA$ (vì $\\overrightarrow{OA}=(1;1;1)$);\ndo đó $OA\\perp OB$ và $OA\\perp OC$.\nĐiều kiện $(OAB)\\perp(OAC)$ tương đương $(\\overrightarrow{OA}\\times\\overrightarrow{OB})\\cdot(\\overrightarrow{OA}\\times\\overrightarrow{OC})=0$, rút gọn thành $\\overrightarrow{OB}\\cdot\\overrightarrow{OC}=0$.\nChọn hệ trục trực chuẩn với hai trục đầu nằm trong mặt phẳng $x+y+z=0$ sao cho $d$ là đường thẳng $\\eta=\\sqrt{2}$ (khoảng cách từ $O$ tới $d$ bằng $\\sqrt{2}$, đạt tại $(0;1;-1)$) và trục thứ ba dọc $OA$;\nkhi đó $A(0;0;\\sqrt{3})$, $B(b;\\sqrt{2};0)$, $C(c;\\sqrt{2};0)$ với $bc+2=0$.\nHình chiếu của $B$ lên $AC$ là $B'=A+\\lambda(C-A)$ với $\\lambda=\\dfrac{(B-A)\\cdot(C-A)}{|C-A|^2}=\\dfrac{3}{c^2+5}$, tức $B'=\\left(\\dfrac{3c}{c^2+5};\\dfrac{3\\sqrt{2}}{c^2+5};\\dfrac{\\sqrt{3}(c^2+2)}{c^2+5}\\right)$.\nCác điểm này nằm trong mặt phẳng $z=\\sqrt{3}-\\sqrt{\\dfrac{3}{2}}\\,y$ và thỏa mãn $x^2=\\dfrac{3}{\\sqrt{2}}y-\\dfrac{5}{2}y^2$;\nđo khoảng cách trong mặt phẳng đó (hệ số $\\sqrt{5/2}$ theo hướng $y$) cho đường tròn $x^2+Y^2=\\dfrac{9}{20}$, bán kính $r=\\dfrac{3}{2\\sqrt{5}}\\approx0{,}67$.<br><b>Cách thuần túy:</b> Lấy $P(0;1;-1)$ và $Q(2;0;-2)$ trên $d$. Từ tọa độ cho sẵn, $OA=\\sqrt3$, $OP=\\sqrt2$, $AP=\\sqrt5$ nên $OA\\perp OP$; $PQ=\\sqrt6$, $OQ=\\sqrt8=OP^2+PQ^2$ nên $OP\\perp d$; $AQ=\\sqrt{11}=AP^2+PQ^2$ nên $AP\\perp d$. Vậy $d\\perp(OAP)$, đặc biệt $d\\perp OA$, $P$ là chân đường vuông góc từ $A$ xuống $d$ với $AP=\\sqrt5$, và $d$ nằm trong mặt phẳng $\\Pi$ qua $O$ vuông góc với $OA$. Do đó $OA\\perp OB$, $OA\\perp OC$; hai mặt phẳng $(OAB)$, $(OAC)$ cắt nhau theo $OA$ với $OB,OC$ cùng vuông góc $OA$, nên chúng vuông góc nhau khi và chỉ khi $OB\\perp OC$. Theo Pythagore: $AB^2=OA^2+OB^2$, $AC^2=OA^2+OC^2$, $BC^2=OB^2+OC^2$. Vì $B'$ là chân đường vuông góc từ $B$ xuống $AC$, $AB^2-BC^2=AB'^2-CB'^2$; vế trái bằng $OA^2-OC^2=3-OC^2$, còn $AC^2=3+OC^2$, nên đặt $x=AB'$ có dấu theo hướng $A\\to C$ ta được $x^2-(AC-x)^2=3-OC^2$, rút gọn thành $AB'\\cdot AC=3=OA^2$ và $B'$ nằm trên tia $AC$. Vậy $B'$ là ảnh của $C$ qua phép nghịch đảo tâm $A$ bán kính $OA=\\sqrt3$. Điểm $C$ chạy trên đường thẳng $d$ (trừ điểm $P$, tại đó không tồn tại $B$ vì đường qua $O$ vuông góc $OP$ song song $d$; mọi $C\\ne P$ đều cho một $B$ duy nhất). Phép nghịch đảo biến đường thẳng $d$ không qua tâm $A$ thành đường tròn qua $A$ có đường kính bằng $\\dfrac{OA^2}{d(A,d)}=\\dfrac{3}{\\sqrt5}$, nên bán kính $r=\\dfrac{3}{2\\sqrt5}=\\dfrac{3\\sqrt5}{10}\\approx0{,}67$ (quỹ tích là đường tròn này bỏ đi điểm $A$ và ảnh nghịch đảo của $P$)."
 },
 {
  "id": 38,
  "type": "fill_blank",
  "content": "Một khối lập phương lớn tạo bởi $27$ khối lập phương đơn vị. Một mặt phẳng vuông góc với đường chéo của khối lập phương lớn tại trung điểm của nó. Mặt phẳng này cắt ngang (không đi qua đỉnh) ________ khối lập phương đơn vị.",
  "options": [],
  "correctAnswer": "19",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"120,85 185,117 227,172 195,215 120,215 80,150\" fill=\"rgba(217,119,6,.13)\" stroke=\"#d97706\" stroke-width=\"2.5\"/><line x1=\"55\" y1=\"215\" x2=\"185\" y2=\"215\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"185\" y1=\"215\" x2=\"185\" y2=\"85\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"185\" y1=\"85\" x2=\"55\" y2=\"85\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"55\" y1=\"85\" x2=\"55\" y2=\"215\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"130\" y1=\"170\" x2=\"260\" y2=\"170\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"260\" y1=\"170\" x2=\"260\" y2=\"40\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"260\" y1=\"40\" x2=\"130\" y2=\"40\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"130\" y1=\"40\" x2=\"130\" y2=\"170\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"55\" y1=\"215\" x2=\"130\" y2=\"170\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"185\" y1=\"215\" x2=\"260\" y2=\"170\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"185\" y1=\"85\" x2=\"260\" y2=\"40\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"55\" y1=\"85\" x2=\"130\" y2=\"40\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"98.33333333333334\" y1=\"85\" x2=\"98.33333333333334\" y2=\"215\" stroke=\"#93c5fd\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"55\" y1=\"128.33333333333334\" x2=\"185\" y2=\"128.33333333333334\" stroke=\"#93c5fd\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"98.33333333333334\" y1=\"85\" x2=\"173.33333333333334\" y2=\"40\" stroke=\"#93c5fd\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"185\" y1=\"128.33333333333334\" x2=\"260\" y2=\"83.33333333333334\" stroke=\"#93c5fd\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"141.66666666666669\" y1=\"85\" x2=\"141.66666666666669\" y2=\"215\" stroke=\"#93c5fd\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"55\" y1=\"171.66666666666669\" x2=\"185\" y2=\"171.66666666666669\" stroke=\"#93c5fd\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"141.66666666666669\" y1=\"85\" x2=\"216.66666666666669\" y2=\"40\" stroke=\"#93c5fd\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"185\" y1=\"171.66666666666669\" x2=\"260\" y2=\"126.66666666666669\" stroke=\"#93c5fd\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><line x1=\"55\" y1=\"215\" x2=\"260\" y2=\"40\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><circle cx=\"157\" cy=\"150\" r=\"3.2\" fill=\"#d97706\"/><text x=\"165\" y=\"166\" font-size=\"12\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">tâm</text><text x=\"160\" y=\"30\" font-size=\"14\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"middle\">x + y + z = 9/2</text><text x=\"160\" y=\"234\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"middle\">6 + 7 + 6 = 19 khối bị cắt</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Mặt phẳng x+y+z=9/2 vuông góc đường chéo tại tâm, cắt 19 khối lập phương đơn vị</div></div>Đặt khối lập phương lớn là $[0;3]^3$; mặt phẳng vuông góc với đường chéo tại trung điểm của nó là $x+y+z=\\dfrac{9}{2}$.\nKhối lập phương đơn vị $[i;i+1]\\times[j;j+1]\\times[k;k+1]$ với $i,j,k\\in\\{0;1;2\\}$ bị mặt phẳng cắt qua phần trong khi và chỉ khi $i+j+k&lt;\\dfrac{9}{2}&lt;i+j+k+3$, tức $i+j+k\\in\\{2;3;4\\}$.\nSố bộ $(i;j;k)$ có tổng bằng $2$ là $6$, tổng bằng $3$ là $7$, tổng bằng $4$ là $6$ (đối xứng với tổng $2$).\nTổng cộng có $6+7+6=19$ khối bị cắt ngang.<br><b>Cách thuần túy:</b> Xét tâm của mỗi khối lập phương đơn vị so với tâm khối lớn. Gọi độ lệch của tâm một khối nhỏ theo ba hướng cạnh là $i,j,k$, mỗi số thuộc $\\{-1;0;1\\}$ (đơn vị là cạnh khối nhỏ). Đường chéo khối lớn nghiêng như nhau đối với ba hướng cạnh, nên hình chiếu của độ lệch tâm lên hướng đường chéo tỉ lệ với $i+j+k$: khoảng cách có dấu từ tâm khối nhỏ tới mặt phẳng cắt bằng $\\dfrac{i+j+k}{\\sqrt3}$. Mặt phẳng cắt qua phần trong của khối nhỏ khi và chỉ khi khoảng cách này nhỏ hơn nửa bề rộng của khối nhỏ theo hướng đường chéo, tức $\\dfrac{\\sqrt3}{2}$; điều kiện là $|i+j+k|&lt;\\dfrac32$, hay $i+j+k\\in\\{-1;0;1\\}$. Đếm theo loại vị trí: khối tâm $(0;0;0)$: $1$ khối; khối giữa mặt, loại $(\\pm1;0;0)$ và hoán vị: $6$ khối, tổng $\\pm1$; khối giữa cạnh, loại $(\\pm1;\\mp1;0)$ và hoán vị: $3$ cách chọn vị trí số $0$ nhân $2$ cách chọn dấu đối nhau được $6$ khối, tổng $0$; khối góc có hai dấu một loại, một dấu loại kia: $3$ cách chọn vị trí dấu thiểu số nhân $2$ cách chọn loại dấu được $6$ khối, tổng $\\pm1$. Tổng cộng $1+6+6+6=19$ khối bị cắt ngang."
 },
 {
  "id": 39,
  "type": "multiple_choice",
  "content": "Giả sử tỉ lệ người nghiện thuốc lào tại khu vực du lịch $X$ là $10\\%$; tỉ lệ người bị bệnh phổi trong số người nghiện thuốc lào là $70\\%$, trong số người không nghiện thuốc lào là $15\\%$. Xác suất gặp ngẫu nhiên một người mà người đó nghiện thuốc lào khi biết họ bị bệnh phổi bằng",
  "options": [
   "A. $\\frac{14}{41}$.",
   "B. $\\frac{6}{13}$.",
   "C. $\\frac{4}{13}$.",
   "D. $\\frac{41}{200}$."
  ],
  "correctAnswer": "A",
  "explanation": "Gọi $A$ là biến cố nghiện thuốc lào và $B$ là biến cố bị bệnh phổi.\nTheo công thức Bayes, $P(A\\mid B)=\\dfrac{P(A)P(B\\mid A)}{P(A)P(B\\mid A)+P(\\overline{A})P(B\\mid\\overline{A})}=\\dfrac{0{,}1\\cdot0{,}7}{0{,}1\\cdot0{,}7+0{,}9\\cdot0{,}15}=\\dfrac{0{,}07}{0{,}205}=\\dfrac{14}{41}$.\nChọn A."
 },
 {
  "id": 40,
  "type": "fill_blank",
  "content": "Một cửa hàng điện máy có doanh số bán lẻ tivi mỗi năm là $2500$ chiếc. Chi phí lưu kho là $200$ nghìn đồng/chiếc/năm. Mỗi lần đặt hàng cần đặt cọc cố định $10$ triệu đồng và sau khi nhập hàng trả thêm $3$ triệu đồng/chiếc. Biết số lượng tivi trung bình trong kho bằng một nửa số tivi mỗi lần đặt. Cửa hàng nên đặt hàng nhà sản xuất ________ lần mỗi năm và mỗi lần đặt ________ chiếc tivi để chi phí hàng tồn kho là thấp nhất. <i>(Điền vào từng ô trống bên dưới theo thứ tự)</i>",
  "options": [],
  "correctAnswer": "5; 500",
  "explanation": "Gọi $n$ là số lần đặt hàng mỗi năm, mỗi lần đặt $q=\\dfrac{2500}{n}$ chiếc.\nTiền trả theo số chiếc ($3$ triệu đồng/chiếc) là cố định theo năm nên không ảnh hưởng việc tối ưu.\nChi phí còn lại (triệu đồng) gồm phí cố định mỗi lần đặt $10n$ và chi phí lưu kho $\\dfrac{q}{2}\\cdot0{,}2=0{,}1q=\\dfrac{250}{n}$, tổng cộng $C(n)=10n+\\dfrac{250}{n}$.\nTheo bất đẳng thức AM–GM, $C(n)\\ge2\\sqrt{10n\\cdot\\dfrac{250}{n}}=100$, đạt dấu bằng khi $10n=\\dfrac{250}{n}$, tức $n=5$.\nKhi đó mỗi lần đặt $q=\\dfrac{2500}{5}=500$ chiếc.\nĐáp án: ô thứ nhất $5$ lần mỗi năm; ô thứ hai $500$ chiếc mỗi lần."
 }
];
