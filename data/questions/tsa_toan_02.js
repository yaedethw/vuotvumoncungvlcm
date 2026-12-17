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
  "explanation": "Đặt $x_n$ là biểu thức có $n$ dấu căn.\nTa có $\\sqrt2&lt;x_n<2$ với mọi $n\\ge1$ (kiểm tra bằng quy nạp: nếu biểu thức trong căn ngoài cùng nhỏ hơn $2$ thì $x_n<\\sqrt{2+2}=2$).\nDo đó $[x_n]=1$.\nChọn A."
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
   "a) Đạo hàm của hàm số $y=f(x)$ tại $x=4$ là $f'(4)=3$.",
   "b) Nghiệm của bất phương trình $f'(x)<0$ là $T=\\left(1;\\frac{4}{3}\\right)$."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "false"
  },
  "explanation": "$f'(x)=3x^2-x-4$.\na) $f'(4)=3\\cdot16-4-4=40\\ne3$ nên a) Sai.\nb) $f'(x)<0\\iff3x^2-x-4<0\\iff-1&lt;x<\\dfrac43$, tức $T=\\left(-1;\\dfrac43\\right)$, không phải $\\left(1;\\dfrac43\\right)$ nên b) Sai."
 },
 {
  "id": 5,
  "type": "fill_blank",
  "content": "Trong không gian $Oxyz$, cho mặt cầu $(S): x^2+y^2+z^2-2x+4y-4z-27=0$. Bán kính $R$ của mặt cầu $(S)$ bằng ________.",
  "options": [],
  "correctAnswer": "6",
  "explanation": "Viết lại: $(x-1)^2+(y+2)^2+(z-2)^2=36$.\nVậy bán kính $R=\\sqrt{36}=6$."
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
  "explanation": "$\\overrightarrow{MA}=3\\overrightarrow{MB}\\iff A-M=3(B-M)\\iff2M=3B-A=(8;-6;16)$, nên $M(4;-3;8)$.\nChọn D."
 },
 {
  "id": 8,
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
  "explanation": "a) $P(A)=\\dfrac{18}{40}=\\dfrac{9}{20}$ nên a) đúng.\nb) $P(AB)=\\dfrac{6}{40}=\\dfrac{3}{20}\\ne\\dfrac{7}{20}$ nên b) sai.\nc) Số học sinh tham gia ít nhất một môn là $18+10-6=22$, xác suất bằng $\\dfrac{22}{40}=\\dfrac{11}{20}\\ne\\dfrac{13}{20}$ nên c) sai."
 },
 {
  "id": 9,
  "type": "fill_blank",
  "content": "Có ________ cặp số nguyên $(x;y)$ thỏa mãn phương trình: $x^2+5y^2+4xy+2x+4y-3=0$.",
  "options": [],
  "correctAnswer": "4",
  "explanation": "Biến đổi: $x^2+5y^2+4xy+2x+4y-3=(x+2y+1)^2+y^2-4=0$, tức $(x+2y+1)^2+y^2=4$.\nVới $y\\in\\mathbb{Z}$: $y=0$ cho $x=1$ hoặc $x=-3$; $y=2$ cho $x=-5$; $y=-2$ cho $x=3$.\nCó $4$ cặp nguyên."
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
  "explanation": "Điều kiện: $-4&lt;x<4$, $x\\ne-1$.\nTa có $\\log_4(x+1)^2=\\log_2|x+1|$, $\\log_{\\sqrt2}\\sqrt{4-x}=\\log_2(4-x)$ và $\\log_8(4+x)^3=\\log_2(4+x)$, nên phương trình thành $\\log_2|x+1|+2=\\log_2(16-x^2)$, tức $4|x+1|=16-x^2$.\nNếu $x\\ge-1$: $x^2+4x-12=0$, nhận $x=2$.\nNếu $x<-1$: $x^2-4x-20=0$, nhận $x=2-2\\sqrt6$.\nVậy có $2$ nghiệm, tổng bằng $4-2\\sqrt6$. [1] $=2$, [2] $=4-2\\sqrt6$."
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
  "explanation": "Với $x<0$: $\\dfrac{\\sqrt{1-x}-\\sqrt{1+x}}{x}=\\dfrac{-2}{\\sqrt{1-x}+\\sqrt{1+x}}\\to-1$ khi $x\\to0^-$.\nMà $f(0)=m+1$, nên liên tục tại $0$ khi và chỉ khi $m+1=-1$, tức $m=-2$.\na) Khi $m=-1$ hàm gián đoạn tại $0$: đúng.\nb) Khẳng định liên tục trên $\\mathbb{R}$ khi $m\\ne-2$ là sai (chưa kể biểu thức nhánh trái chỉ xác định khi $x\\ge-1$)."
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
  "explanation": "Từ $a_n-\\dfrac19=10\\left(a_{n-1}-\\dfrac19\\right)$ và $a_1=1$ suy ra $a_n=\\dfrac19+\\dfrac89\\cdot10^{\\,n-1}$.\nĐiều kiện $\\log a_n>100$ (cơ số $10$) thỏa lần đầu khi $n=102$: với $n=101$, $a_n<\\dfrac89\\cdot10^{100}+1<10^{100}$;\nvới $n=102$, $a_n>\\dfrac89\\cdot10^{101}>10^{100}$.\nChọn C."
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
  "explanation": "Vì $\\cos x+2>0$, bất đẳng thức $y<-2$ tương đương $1-m\\sin x<-2(\\cos x+2)$, tức $2\\cos x-m\\sin x+5<0$.\nGiá trị nhỏ nhất của $2\\cos x-m\\sin x$ là $-\\sqrt{m^2+4}$, nên tồn tại $x$ thỏa mãn khi $5-\\sqrt{m^2+4}<0\\iff m^2>21\\iff m\\ge5$ (với $m\\in[0;10]$).\nCác giá trị nguyên $m=5,6,7,8,9,10$: có $6$ giá trị.\nChọn D."
 },
 {
  "id": 19,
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
  "explanation": "Đường thẳng $AB$ có vectơ chỉ phương $\\overrightarrow{AB}=(5;10;-2)$ nên điểm trên $AB$ có dạng $(5+5t;\\,10t;\\,5-2t)$.\nKhi hạ cánh, $z=0$ nên $5-2t=0$, tức $t=\\dfrac{5}{2}$.\nSuy ra $M\\left(\\dfrac{35}{2};25;0\\right)$, vậy $2a-b=35-25=10$."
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
   "a) Hàm số không có giá trị lớn nhất và giá trị nhỏ nhất.",
   "b) Hàm số đạt cực đại tại $x=0$ và đạt cực tiểu tại $x=2$.",
   "c) Giá trị nhỏ nhất của hàm số bằng $0$."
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
  "explanation": "$(d)$ qua $M(1;1;1)$ và có vectơ chỉ phương $\\vec u=(1;-1;1)$.\nVì $(P)$ qua $A(2;-1;-2)$ và song song với $(d)$, vectơ pháp tuyến $\\vec n$ của $(P)$ vuông góc với $\\vec u$, và khoảng cách từ $(d)$ tới $(P)$ bằng khoảng cách từ $M$ tới $(P)$, tỉ lệ với $|\\overrightarrow{AM}\\cdot\\vec n|$ với $\\overrightarrow{AM}=(-1;2;3)$.\nTa có $\\overrightarrow{AM}\\cdot\\vec u=0$ nên khoảng cách lớn nhất khi $\\vec n$ cùng phương với $\\overrightarrow{AM}$, tức $\\vec n=(1;-2;-3)$ (hoặc vectơ đối).\nMặt phẳng ở phương án D có pháp tuyến $(3;0;1)$, vuông góc với $\\vec n$ vì $3\\cdot1+0\\cdot(-2)+1\\cdot(-3)=0$.\nChọn D."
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
  "explanation": "Đặt $A(0;0;0)$, $B(a;0;0)$, $C(a;a\\sqrt{3};0)$; tâm $O\\left(\\dfrac{a}{2};\\dfrac{a\\sqrt{3}}{2};0\\right)$ nên trung điểm của $AO$ là $H\\left(\\dfrac{a}{4};\\dfrac{a\\sqrt{3}}{4};0\\right)$ và $S$ có dạng $\\left(\\dfrac{a}{4};\\dfrac{a\\sqrt{3}}{4};h\\right)$.\nVì $H$ nằm trên $AC$ nên $(SAC)$ là mặt phẳng đứng chứa $AC$, có pháp tuyến cùng phương $(\\sqrt{3};-1;0)$.\nMặt phẳng $(SBC)$ có pháp tuyến cùng phương $\\left(h;0;\\dfrac{3a}{4}\\right)$.\nGóc giữa hai mặt phẳng bằng $60^\\circ$ cho $\\dfrac{\\sqrt{3}h/2}{\\sqrt{h^2+9a^2/16}}=\\dfrac{1}{2}$, suy ra $h=\\dfrac{3a\\sqrt{2}}{8}$.\nThể tích $V=\\dfrac{1}{3}\\cdot AB\\cdot BC\\cdot h=\\dfrac{1}{3}\\cdot a\\cdot a\\sqrt{3}\\cdot\\dfrac{3a\\sqrt{2}}{8}=\\dfrac{a^3\\sqrt{6}}{8}$.\nChọn D."
 },
 {
  "id": 29,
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
  "explanation": "Viết lại $y=(x^2-2x-2)^2+(m-2)x^2$.\na) Với $m=2$, $y=(x^2-2x-2)^2\\ge0$, bằng $0$ chỉ tại $x=1\\pm\\sqrt{3}$, tức đồ thị cắt trục hoành tại $2$ điểm phân biệt, không phải $3$: ý a) sai.\nb) Đặt $u=x-1$ thì $y=(u^2-3)^2+(m-2)(u+1)^2$; cần đúng hai nghiệm $u>0$.\nNếu $m\\ge2$ thì có tối đa một nghiệm $u>0$.\nNếu $m<2$, đặt $t=2-m>0$ thì $y=\\big[u^2-\\sqrt{t}(u+1)-3\\big]\\big[u^2+\\sqrt{t}(u+1)-3\\big]$;\nthừa số thứ nhất luôn có đúng một nghiệm dương, thừa số thứ hai có đúng một nghiệm dương khi và chỉ khi $t<9$.\nVậy cần $0<2-m<9$, tức $-7&lt;m<2$, có $8$ giá trị nguyên $m\\in\\{-6;\\dots;1\\}$, không phải $10$: ý b) sai."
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
  "explanation": "Tam giác đều $A'BC$ có diện tích $\\sqrt{3}$ nên cạnh của nó bằng $2$ (vì $\\dfrac{s^2\\sqrt{3}}{4}=\\sqrt{3}$), tức $BC=2$.\nHình chiếu của $A'BC$ lên $(ABC)$ là $ABC$ và góc giữa hai mặt phẳng bằng $30^\\circ$, nên $S_{ABC}=S_{A'BC}\\cos30^\\circ=\\sqrt{3}\\cdot\\dfrac{\\sqrt{3}}{2}=\\dfrac{3}{2}$.\nKhoảng cách từ $A$ tới $BC$ là $\\dfrac{2S_{ABC}}{BC}=\\dfrac{3}{2}$, và chiều cao lăng trụ $AA'=\\dfrac{3}{2}\\tan30^\\circ=\\dfrac{\\sqrt{3}}{2}$.\nThể tích $V=S_{ABC}\\cdot AA'=\\dfrac{3}{2}\\cdot\\dfrac{\\sqrt{3}}{2}=\\dfrac{3\\sqrt{3}}{4}$.\nChọn C."
 },
 {
  "id": 31,
  "type": "fill_blank",
  "content": "Một người thống kê lại thời gian thực hiện các cuộc gọi điện thoại (đơn vị: giây) của người đó trong một tuần ở bảng sau:<br><table class='w-full text-center border-collapse border border-gray-300 mt-2 mb-3 text-sm'><tr><th class='border border-gray-300 p-2'>Thời gian</th><td class='border border-gray-300 p-2'>[0;60)</td><td class='border border-gray-300 p-2'>[60;120)</td><td class='border border-gray-300 p-2'>[120;180)</td><td class='border border-gray-300 p-2'>[180;240)</td><td class='border border-gray-300 p-2'>[240;300)</td><td class='border border-gray-300 p-2'>[300;360)</td></tr><tr><th class='border border-gray-300 p-2'>Số cuộc gọi</th><td class='border border-gray-300 p-2'>8</td><td class='border border-gray-300 p-2'>10</td><td class='border border-gray-300 p-2'>7</td><td class='border border-gray-300 p-2'>5</td><td class='border border-gray-300 p-2'>2</td><td class='border border-gray-300 p-2'>1</td></tr></table>Khoảng tứ phân vị của mẫu số liệu ghép nhóm trên bằng ________.",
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
  "explanation": "Đống đất là khối chóp cụt tứ giác đều có diện tích hai đáy $S_1=2^2=4\\ \\text{m}^2$, $S_2=1^2=1\\ \\text{m}^2$ và chiều cao $h=2\\ \\text{m}$.\nThể tích $V=\\dfrac{h}{3}\\left(S_1+S_2+\\sqrt{S_1S_2}\\right)=\\dfrac{2}{3}(4+1+2)=\\dfrac{14}{3}\\approx4{,}67\\ \\text{m}^3$."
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
   "a) Góc giữa hai mặt phẳng $(SAB)$ và $(SAD)$ là góc $\\widehat{BMD}$.",
   "b) Số đo góc $\\widehat{BMO}=60^\\circ$.",
   "c) Số đo góc giữa hai mặt phẳng $(SAB)$ và $(SAD)$ là $60^\\circ$."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false",
   "2": "false"
  },
  "explanation": "Từ $SB=a$ và $SO=\\dfrac{a\\sqrt{6}}{3}$ được $OB=\\sqrt{SB^2-SO^2}=\\dfrac{a}{\\sqrt{3}}$, rồi $OA=\\sqrt{AB^2-OB^2}=a\\sqrt{\\dfrac{2}{3}}$ và $SA=\\sqrt{SO^2+OA^2}=\\dfrac{2a}{\\sqrt{3}}$.\na) Vì $SB=AB=a$ và $M$ là trung điểm của $SA$ nên $BM\\perp SA$; tương tự $SD=AD=a$ nên $DM\\perp SA$.\nDo đó góc giữa $(SAB)$ và $(SAD)$ là góc $\\widehat{BMD}$: ý a) đúng.\nTa có $BM=DM=\\sqrt{a^2-SA^2/4}=a\\sqrt{\\dfrac{2}{3}}$ và $BD=2OB=\\dfrac{2a}{\\sqrt{3}}$, nên $BM^2+DM^2=BD^2$, tức $\\widehat{BMD}=90^\\circ$: ý c) sai.\nb) Với hệ trục tại $O$ (trục hoành dọc $OA$, trục tung dọc $OB$, trục cao dọc $OS$), $M\\left(\\dfrac{a\\sqrt{6}}{6};0;\\dfrac{a\\sqrt{6}}{6}\\right)$ và $B\\left(0;\\dfrac{a}{\\sqrt{3}};0\\right)$ cho $\\cos\\widehat{BMO}=\\dfrac{1}{\\sqrt{2}}$, tức $\\widehat{BMO}=45^\\circ\\ne60^\\circ$: ý b) sai."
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
  "explanation": "Đặt $B\\left(-\\dfrac{a}{2};0;0\\right)$, $C\\left(\\dfrac{a}{2};0;0\\right)$, $A\\left(0;\\dfrac{a\\sqrt{3}}{2};0\\right)$ và $A'(0;0;h)$ vì hình chiếu của $A'$ là trung điểm $BC$.\nMặt phẳng $(A'B'C')$ song song với $(ABC)$ nên nằm ngang; mặt phẳng $(ABB'A')$ có pháp tuyến cùng phương với $\\overrightarrow{AB}\\times\\overrightarrow{AA'}=\\left(-\\dfrac{a\\sqrt{3}h}{2};\\dfrac{ah}{2};\\dfrac{a^2\\sqrt{3}}{4}\\right)$.\nGóc giữa hai mặt phẳng bằng $60^\\circ$ cho $\\dfrac{a\\sqrt{3}/4}{\\sqrt{h^2+3a^2/16}}=\\dfrac{1}{2}$, suy ra $h=\\dfrac{3a}{4}$.\nĐường thẳng $B'C'$ có hướng $(1;0;0)$, đường thẳng $AA'$ có hướng $\\left(0;-\\dfrac{a\\sqrt{3}}{2};h\\right)$;\ncông thức khoảng cách hai đường thẳng chéo nhau cho $d=\\dfrac{a\\sqrt{3}h/2}{\\sqrt{h^2+3a^2/4}}=\\dfrac{3a\\sqrt{7}}{14}$ khi $h=\\dfrac{3a}{4}$.\nChọn A."
 },
 {
  "id": 37,
  "type": "fill_blank",
  "content": "Trong không gian $Oxyz$, cho đường thẳng $d:\\frac{x}{2}=\\frac{y-1}{-1}=\\frac{z+1}{-1}$ và điểm $A(1;1;1)$. Hai điểm $B, C$ di động trên đường thẳng $d$ sao cho mặt phẳng $(OAB)$ vuông góc với mặt phẳng $(OAC)$. Gọi điểm $B'$ là hình chiếu vuông góc của điểm $B$ lên đường thẳng $AC$. Quỹ tích các điểm $B'$ là đường tròn cố định có bán kính $r$ bằng ________. <i>(Làm tròn đến chữ số thập phân thứ hai)</i>",
  "options": [],
  "correctAnswer": "0,67",
  "explanation": "Mọi điểm của $d$ có dạng $(2t;1-t;-1-t)$ và thỏa mãn $x+y+z=0$, nên $d$ nằm trong mặt phẳng qua $O$ vuông góc với $OA$ (vì $\\overrightarrow{OA}=(1;1;1)$);\ndo đó $OA\\perp OB$ và $OA\\perp OC$.\nĐiều kiện $(OAB)\\perp(OAC)$ tương đương $(\\overrightarrow{OA}\\times\\overrightarrow{OB})\\cdot(\\overrightarrow{OA}\\times\\overrightarrow{OC})=0$, rút gọn thành $\\overrightarrow{OB}\\cdot\\overrightarrow{OC}=0$.\nChọn hệ trục trực chuẩn với hai trục đầu nằm trong mặt phẳng $x+y+z=0$ sao cho $d$ là đường thẳng $\\eta=\\sqrt{2}$ (khoảng cách từ $O$ tới $d$ bằng $\\sqrt{2}$, đạt tại $(0;1;-1)$) và trục thứ ba dọc $OA$;\nkhi đó $A(0;0;\\sqrt{3})$, $B(b;\\sqrt{2};0)$, $C(c;\\sqrt{2};0)$ với $bc+2=0$.\nHình chiếu của $B$ lên $AC$ là $B'=A+\\lambda(C-A)$ với $\\lambda=\\dfrac{(B-A)\\cdot(C-A)}{|C-A|^2}=\\dfrac{3}{c^2+5}$, tức $B'=\\left(\\dfrac{3c}{c^2+5};\\dfrac{3\\sqrt{2}}{c^2+5};\\dfrac{\\sqrt{3}(c^2+2)}{c^2+5}\\right)$.\nCác điểm này nằm trong mặt phẳng $z=\\sqrt{3}-\\sqrt{\\dfrac{3}{2}}\\,y$ và thỏa mãn $x^2=\\dfrac{3}{\\sqrt{2}}y-\\dfrac{5}{2}y^2$;\nđo khoảng cách trong mặt phẳng đó (hệ số $\\sqrt{5/2}$ theo hướng $y$) cho đường tròn $x^2+Y^2=\\dfrac{9}{20}$, bán kính $r=\\dfrac{3}{2\\sqrt{5}}\\approx0{,}67$."
 },
 {
  "id": 38,
  "type": "fill_blank",
  "content": "Một khối lập phương lớn tạo bởi $27$ khối lập phương đơn vị. Một mặt phẳng vuông góc với đường chéo của khối lập phương lớn tại trung điểm của nó. Mặt phẳng này cắt ngang (không đi qua đỉnh) ________ khối lập phương đơn vị.",
  "options": [],
  "correctAnswer": "19",
  "explanation": "Đặt khối lập phương lớn là $[0;3]^3$; mặt phẳng vuông góc với đường chéo tại trung điểm của nó là $x+y+z=\\dfrac{9}{2}$.\nKhối lập phương đơn vị $[i;i+1]\\times[j;j+1]\\times[k;k+1]$ với $i,j,k\\in\\{0;1;2\\}$ bị mặt phẳng cắt qua phần trong khi và chỉ khi $i+j+k<\\dfrac{9}{2}&lt;i+j+k+3$, tức $i+j+k\\in\\{2;3;4\\}$.\nSố bộ $(i;j;k)$ có tổng bằng $2$ là $6$, tổng bằng $3$ là $7$, tổng bằng $4$ là $6$ (đối xứng với tổng $2$).\nTổng cộng có $6+7+6=19$ khối bị cắt ngang."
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
  "content": "Một cửa hàng điện máy có doanh số bán lẻ tivi mỗi năm là $2500$ chiếc. Chi phí lưu kho là $200$ nghìn đồng/chiếc/năm. Mỗi lần đặt hàng cần đặt cọc cố định $10$ triệu đồng và sau khi nhập hàng trả thêm $3$ triệu đồng/chiếc. Biết số lượng tivi trung bình trong kho bằng một nửa số tivi mỗi lần đặt. Cửa hàng nên đặt hàng nhà sản xuất [1] lần mỗi năm và mỗi lần đặt [2] chiếc tivi để chi phí hàng tồn kho là thấp nhất. <i>(Nhập các đáp án cách nhau bởi dấu \"; \")</i>",
  "options": [],
  "correctAnswer": "5; 500",
  "explanation": "Gọi $n$ là số lần đặt hàng mỗi năm, mỗi lần đặt $q=\\dfrac{2500}{n}$ chiếc.\nTiền trả theo số chiếc ($3$ triệu đồng/chiếc) là cố định theo năm nên không ảnh hưởng việc tối ưu.\nChi phí còn lại (triệu đồng) gồm phí cố định mỗi lần đặt $10n$ và chi phí lưu kho $\\dfrac{q}{2}\\cdot0{,}2=0{,}1q=\\dfrac{250}{n}$, tổng cộng $C(n)=10n+\\dfrac{250}{n}$.\nTheo bất đẳng thức AM–GM, $C(n)\\ge2\\sqrt{10n\\cdot\\dfrac{250}{n}}=100$, đạt dấu bằng khi $10n=\\dfrac{250}{n}$, tức $n=5$.\nKhi đó mỗi lần đặt $q=\\dfrac{2500}{5}=500$ chiếc.\nĐáp án: [1] $5$ lần mỗi năm; [2] $500$ chiếc mỗi lần."
 }
];
