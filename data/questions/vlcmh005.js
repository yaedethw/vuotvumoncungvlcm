// Câu hỏi của đề vlcmh005 — tách riêng để web chỉ tải khi học sinh mở đề này.
(window.allExamsData = window.allExamsData || {})["vlcmh005"] = [
 {
  "id": 6501,
  "type": "fill_blank",
  "content": "Câu 1. Cho hàm số $f(x)$ có đạo hàm liên tục trên $[0;1]$ thỏa mãn $f(0)=5$, $f(1)=7$. Biết rằng $\\int_0^1 e^x[f(x)+f'(x)]dx=a.e+b$. Giá trị của $3a+2b$ bằng bao nhiêu?",
  "correctAnswer": "11",
  "explanation": "Ta có $e^x[f(x)+f'(x)]=(e^x f(x))'$ nên tích phân bằng $e^1f(1)-e^0f(0)=7e-5$. Vậy $a=7$, $b=-5$ và $3a+2b=21-10=11$."
 },
 {
  "id": 6502,
  "type": "multiple_choice",
  "content": "Câu 2. Bảng dưới đây ghi số sách của thư viện cho mượn mỗi ngày trong một số ngày: <table><tr><th>Số sách</th><td>[16;20]</td><td>[21;25]</td><td>[26;30]</td><td>[31;35]</td><td>[36;40]</td><td>[41;45]</td><td>[46;50]</td></tr><tr><th>Số ngày</th><td>3</td><td>6</td><td>15</td><td>27</td><td>22</td><td>14</td><td>5</td></tr></table> Biết mỗi nhóm của mẫu số liệu ghép nhóm có độ dài là 5. Mốt của mẫu số liệu gần với giá trị nào dưới đây?",
  "options": [
   "A. $33,1$.",
   "B. $33,8$.",
   "C. $32,6$.",
   "D. $34,5$."
  ],
  "correctAnswer": "D",
  "explanation": "Nhóm chứa mốt là $[31;35]$ với tần số $27$, hai nhóm kề có tần số $15$ và $22$. Mốt $M_o=31+\\dfrac{27-15}{(27-15)+(27-22)}\\cdot5=31+\\dfrac{60}{17}\\approx34,5$."
 },
 {
  "id": 6503,
  "type": "multiple_choice",
  "content": "Câu 3. Cho các bất phương trình: $x^2-6x+5\\le0$ (1) và $2x-2a+4&gt;0$ (2). Có bao nhiêu số nguyên $a$ thỏa mãn $-12\\le a\\le12$ để (1) và (2) không có nghiệm chung?",
  "options": [
   "A. $5$.",
   "B. $7$.",
   "C. $6$.",
   "D. $8$."
  ],
  "correctAnswer": "C",
  "explanation": "(1) có tập nghiệm $[1;5]$, (2) tương đương $x&gt;a-2$. Hai bất phương trình không có nghiệm chung khi $a-2\\ge5$, tức $a\\ge7$. Với $a$ nguyên thuộc $[-12;12]$ có các giá trị $7,8,9,10,11,12$: $6$ giá trị."
 },
 {
  "id": 6504,
  "type": "multiple_choice",
  "content": "Câu 4. Cho hàm số $y=f(x)$ có đạo hàm liên tục trên $\\mathbb{R}$, đồ thị $y=f'(x)$ như hình vẽ (đồ thị $f'(x)$ đi qua các điểm $(-3;2)$, $(1;-2)$, $(3;-4)$; trên khoảng $(1;3)$ đồ thị $f'(x)$ nằm phía trên đường thẳng $y=-x-1$, còn trên khoảng $(-3;1)$ nằm phía dưới đường thẳng này). Hàm số $g(x)=2f(x)+(x+1)^2+2$ đồng biến trên khoảng nào dưới đây?",
  "options": [
   "A. $(-\\infty;3)$.",
   "B. $(3;+\\infty)$.",
   "C. $(1;3)$.",
   "D. $(-3;2)$."
  ],
  "correctAnswer": "C",
  "explanation": "$g'(x)=2f'(x)+2(x+1)=2[f'(x)+x+1]$. Trên $(1;3)$, đồ thị $f'(x)$ nằm trên đường thẳng $y=-x-1$ nên $f'(x)+x+1&gt;0$, tức $g'(x)&gt;0$; vậy $g$ đồng biến trên $(1;3)$."
 },
 {
  "id": 6505,
  "type": "fill_blank",
  "content": "Câu 5. Phương trình $\\dfrac{3}{\\sin^2x}+3\\tan^2x+4(\\tan x+\\cot x)-1=0$ có bao nhiêu nghiệm thuộc $[0;4\\pi]$?",
  "correctAnswer": "4",
  "explanation": "Đặt $t=\\tan x+\\cot x$. Vì $\\dfrac{3}{\\sin^2x}+3\\tan^2x=3(1+\\cot^2x)+3\\tan^2x=3(t^2-1)$ nên phương trình thành $3t^2+4t-4=0$, tức $t=\\dfrac23$ hoặc $t=-2$. Mà $t=\\dfrac{2}{\\sin2x}$ nên $|t|\\ge2$, chỉ nhận $t=-2$, suy ra $\\sin2x=-1$, $x=\\dfrac{3\\pi}{4}+k\\pi$. Thuộc $[0;4\\pi]$ có $4$ nghiệm."
 },
 {
  "id": 6506,
  "type": "multiple_choice",
  "content": "Câu 6. Cho hàm số $f(x)=\\sqrt{ax+b}$. Biết $f(1)=\\sqrt3$ và $f'(1)=\\dfrac{1}{\\sqrt3}$. Giá trị của $a-b$ bằng bao nhiêu?",
  "options": [
   "A. $0$.",
   "B. $1$.",
   "C. $3$.",
   "D. $2$."
  ],
  "correctAnswer": "B",
  "explanation": "$f(1)=\\sqrt{a+b}=\\sqrt3$ nên $a+b=3$. $f'(x)=\\dfrac{a}{2\\sqrt{ax+b}}$ nên $f'(1)=\\dfrac{a}{2\\sqrt3}=\\dfrac{1}{\\sqrt3}$, suy ra $a=2$, $b=1$. Vậy $a-b=1$."
 },
 {
  "id": 6507,
  "type": "fill_blank",
  "content": "Câu 7. Cho hàm số $f(x)=-x^3-3x^2+(m+1)x-1$. Để giá trị lớn nhất của $f'(x)$ trên $[0;1]$ bằng $10$ thì giá trị của tham số $m$ bằng bao nhiêu?",
  "correctAnswer": "9",
  "explanation": "$f'(x)=-3x^2-6x+m+1$ nghịch biến trên $[0;1]$ nên đạt giá trị lớn nhất tại $x=0$, bằng $m+1$. Để giá trị này bằng $10$ thì $m=9$."
 },
 {
  "id": 6508,
  "type": "fill_blank",
  "content": "Câu 8. Cho hàm số $f(x)$ có đồ thị của $f'(x)$ như hình vẽ (đồ thị $f'(x)$ cắt trục hoành tại ba điểm phân biệt, dấu của $f'(x)$ lần lượt là $-,+,-,+$ trên các khoảng tương ứng). Hàm số $f(x)$ có bao nhiêu điểm cực trị?",
  "correctAnswer": "3",
  "explanation": "$f'(x)$ đổi dấu tại cả ba nghiệm của nó (từ $-$ sang $+$, $+$ sang $-$, $-$ sang $+$) nên $f(x)$ có $3$ điểm cực trị."
 },
 {
  "id": 6509,
  "type": "multiple_choice",
  "content": "Câu 9. Có 8 thùng đựng các viên bi sắt trong đó có 7 thùng đựng các viên bi 1 kg, 1 thùng đựng các viên bi $0,9$ kg. Các viên bi trông bên ngoài giống nhau hoàn toàn và không ghi khối lượng. Dùng 1 chiếc cân, phải cân ít nhất bao nhiêu lần để xác định thùng nào chứa các viên bi $0,9$ kg?",
  "options": [
   "A. $9$.",
   "B. $8$.",
   "C. $3$.",
   "D. $1$."
  ],
  "correctAnswer": "D",
  "explanation": "Đánh số các thùng từ $1$ đến $8$, lấy từ thùng thứ $i$ ra $i$ viên bi rồi cân một lần tất cả. Nếu mọi viên đều $1$ kg thì tổng là $36$ kg; khối lượng thiếu hụt so với $36$ kg bằng $0,1$ kg nhân với số thứ tự của thùng bi nhẹ, từ đó xác định được thùng đó. Vậy chỉ cần cân $1$ lần."
 },
 {
  "id": 6510,
  "type": "multiple_choice",
  "content": "Câu 10. Cho hàm số $f(x)=x^3-x^2+(m^2+5)x+m-7$, $c&lt;a&lt;b$. Khẳng định nào dưới đây là đúng?",
  "options": [
   "A. $f(c)&lt;f(a)&lt;f(b)$.",
   "B. $f(a)&lt;f(b)&lt;f(c)$.",
   "C. $f(b)&lt;f(a)&lt;f(c)$.",
   "D. $f(b)&lt;f(c)&lt;f(a)$."
  ],
  "correctAnswer": "A",
  "explanation": "$f'(x)=3x^2-2x+m^2+5$ có biệt thức $4-12(m^2+5)&lt;0$ nên $f'(x)&gt;0$ với mọi $x$, $f$ đồng biến trên $\\mathbb{R}$. Vì $c&lt;a&lt;b$ nên $f(c)&lt;f(a)&lt;f(b)$."
 },
 {
  "id": 6511,
  "type": "multiple_choice",
  "content": "Câu 11. Cho các hàm số $y=f(x)$, $y=g(x)$ đồng biến trên $(a;b)$ và $f(x)&gt;0$, $g(x)&gt;0$ $\\forall x\\in(a;b)$. Khẳng định nào dưới đây là đúng?",
  "options": [
   "A. $y=(k+1)f(x)$ đồng biến trên $(a;b)$, $\\forall k\\in\\mathbb{R}$.",
   "B. $y=f(x)-g(x)$ đồng biến trên $(a;b)$.",
   "C. $y=\\dfrac{1}{f(x)}$ đồng biến trên $(a;b)$.",
   "D. $y=2f(x)+(k^2+1)g(x)$ đồng biến trên $(a;b)$, $\\forall k\\in\\mathbb{R}$."
  ],
  "correctAnswer": "D",
  "explanation": "Tổng của hai hàm đồng biến nhân với hệ số dương là hàm đồng biến: $2&gt;0$ và $k^2+1&gt;0$ nên $y=2f(x)+(k^2+1)g(x)$ đồng biến trên $(a;b)$ với mọi $k$. Các phương án còn lại sai (hệ số $k+1$ có thể âm, hiệu hai hàm đồng biến và nghịch đảo của hàm đồng biến không nhất thiết đồng biến)."
 },
 {
  "id": 6512,
  "type": "multiple_choice",
  "content": "Câu 12. Cho hàm số $y=f(x)=ax^3+bx^2+cx+d$ có đồ thị như hình vẽ (đồ thị đi lên ở hai đầu, đạt cực đại tại $x_1&gt;0$, cực tiểu tại $x_2&gt;x_1$ và cắt trục tung tại điểm có tung độ dương). Khẳng định nào dưới đây là đúng?",
  "options": [
   "A. $a&lt;0$, $b&lt;0$, $c&gt;0$, $d&lt;0$.",
   "B. $a&gt;0$, $b&lt;0$, $c&gt;0$, $d&gt;0$.",
   "C. $a&gt;0$, $b&gt;0$, $c&lt;0$, $d&gt;0$.",
   "D. $a&gt;0$, $b&gt;0$, $c&gt;0$, $d&gt;0$."
  ],
  "correctAnswer": "B",
  "explanation": "Đồ thị đi lên khi $x\\to+\\infty$ nên $a&gt;0$; giao điểm với trục tung có tung độ dương nên $d=f(0)&gt;0$. Hai điểm cực trị $x_1,x_2$ đều dương nên $x_1+x_2=-\\dfrac{2b}{3a}&gt;0$ cho $b&lt;0$ và $x_1x_2=\\dfrac{c}{3a}&gt;0$ cho $c&gt;0$."
 },
 {
  "id": 6513,
  "type": "multiple_choice",
  "content": "Câu 13. Giả sử mỗi điểm trên mặt phẳng được tô bởi một trong 3 màu xanh, trắng, đỏ. Có các khẳng định: 1) Luôn tồn tại 2 điểm cách nhau 1 cm cùng màu; 2) Luôn tồn tại 2 điểm cách nhau 2 cm cùng màu; 3) Luôn tồn tại 2 điểm cách nhau 3 cm cùng màu; 4) Với $d$ là số dương cho trước, luôn tồn tại 2 điểm cách nhau $d$ cm cùng màu. Có bao nhiêu khẳng định đúng?",
  "options": [
   "A. $0$.",
   "B. $1$.",
   "C. $3$.",
   "D. $4$."
  ],
  "correctAnswer": "D",
  "explanation": "Theo định lý Hadwiger–Nelson (sắc số của mặt phẳng ít nhất bằng $5$), không thể tô mặt phẳng bằng $3$ màu mà tránh được hai điểm cùng màu cách nhau một khoảng cho trước $d&gt;0$ bất kỳ. Do đó khẳng định 4 đúng, và các khẳng định 1, 2, 3 là trường hợp riêng nên cũng đúng: cả $4$ khẳng định đều đúng."
 },
 {
  "id": 6514,
  "type": "fill_blank",
  "content": "Câu 14. Các dãy số dưới đây, có bao nhiêu dãy số bị chặn? 1) $(u_n)$ với $u_n=\\dfrac{1}{\\sqrt{n+1}}+\\dfrac{1}{\\sqrt{n+2}}+\\cdots+\\dfrac{1}{\\sqrt{2n}}$. 2) $(v_n)$ với $v_n=\\dfrac{1}{1\\cdot3}+\\dfrac{1}{3\\cdot5}+\\cdots+\\dfrac{1}{(2n-1)(2n+1)}$. 3) $(x_n)$ với $x_n=\\dfrac{1}{3^2}+\\dfrac{1}{5^2}+\\cdots+\\dfrac{1}{(2n+1)^2}$. 4) $(y_n)$ với $y_n=\\dfrac{5n+7}{n+1}$.",
  "correctAnswer": "3",
  "explanation": "Dãy 1) có $n$ số hạng, mỗi số hạng ít nhất $\\dfrac{1}{\\sqrt{2n}}$ nên $u_n\\ge\\sqrt{\\dfrac{n}{2}}\\to\\infty$, không bị chặn. Dãy 2) rút gọn telescop: $v_n=\\dfrac12\\left(1-\\dfrac{1}{2n+1}\\right)&lt;\\dfrac12$. Dãy 3) bị chặn vì tổng các nghịch đảo bình phương hội tụ. Dãy 4) có $y_n\\to5$ nên bị chặn. Vậy có $3$ dãy bị chặn."
 },
 {
  "id": 6515,
  "type": "multiple_choice",
  "content": "Câu 15. Cho hình chóp $S.ABC$, có $AB=12a$, $BC=16a$, $AC=20a$. Các cạnh bên bằng nhau và tạo với mặt phẳng đáy góc $60^\\circ$. Thể tích của khối chóp $S.ABC$ bằng",
  "options": [
   "A. $320\\sqrt3a^3$.",
   "B. $320\\sqrt2a^3$.",
   "C. $640\\sqrt3a^3$.",
   "D. $316\\sqrt3a^3$."
  ],
  "correctAnswer": "A",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 300 220\" width=\"300\" height=\"220\" style=\"max-width:100%;height:auto\" role=\"img\" aria-label=\"Hình chóp S.ABC, đáy ABC vuông tại B, chân đường cao là trung điểm AC.\"><polygon points=\"150,25 55,185 215,185\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\"/><polygon points=\"150,25 215,185 245,125\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\"/><line x1=\"55\" y1=\"185\" x2=\"245\" y2=\"125\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"55\" y1=\"185\" x2=\"215\" y2=\"185\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"215\" y1=\"185\" x2=\"245\" y2=\"125\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"150\" y1=\"25\" x2=\"55\" y2=\"185\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"150\" y1=\"25\" x2=\"215\" y2=\"185\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"150\" y1=\"25\" x2=\"245\" y2=\"125\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><circle cx=\"150\" cy=\"25\" r=\"3.2\" fill=\"#d97706\"/><text x=\"146\" y=\"17\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" font-family=\"inherit\">S</text><circle cx=\"55\" cy=\"185\" r=\"3.2\" fill=\"#d97706\"/><text x=\"39\" y=\"201\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" font-family=\"inherit\">A</text><circle cx=\"215\" cy=\"185\" r=\"3.2\" fill=\"#d97706\"/><text x=\"222\" y=\"201\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" font-family=\"inherit\">B</text><circle cx=\"245\" cy=\"125\" r=\"3.2\" fill=\"#d97706\"/><text x=\"253\" y=\"129\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" font-family=\"inherit\">C</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Hình chóp S.ABC, đáy ABC vuông tại B, chân đường cao là trung điểm AC.</div></div>Tam giác $ABC$ vuông tại $B$ (vì $12^2+16^2=20^2$) nên diện tích đáy là $\\dfrac12\\cdot12a\\cdot16a=96a^2$ và tâm đường tròn ngoại tiếp là trung điểm của $AC$, bán kính $10a$. Các cạnh bên bằng nhau nên chân đường cao là tâm đó; chiều cao bằng $10a\\tan60^\\circ=10\\sqrt3a$. Thể tích $V=\\dfrac13\\cdot96a^2\\cdot10\\sqrt3a=320\\sqrt3a^3$."
 },
 {
  "id": 6516,
  "type": "multiple_choice",
  "content": "Câu 16. Cho $M$ là điểm nằm trong góc vuông $\\widehat{xOy}$ và khoảng cách từ $M$ đến tia $Ox$, $Oy$ lần lượt là $4$ và $3$. Đường thẳng $d$ thay đổi qua $M$ trong mặt phẳng $(xOy)$, $d$ cắt tia $Ox$, $Oy$ lần lượt tại $A$, $B$ sao cho diện tích $\\triangle AOB$ nhỏ nhất. Gọi $S$ là điểm thỏa mãn $SO\\perp(xOy)$ và $SO=4$. Khi đó, $S_{\\triangle SAB}^2$ bằng",
  "options": [
   "A. $968$.",
   "B. $769$.",
   "C. $978$.",
   "D. $976$."
  ],
  "correctAnswer": "D",
  "explanation": "$M(3;4)$. Đặt $A(p;0)$, $B(0;q)$; $M$ thuộc $AB$ cho $\\dfrac3p+\\dfrac4q=1$, diện tích $\\dfrac{pq}{2}$ nhỏ nhất khi $p=6$, $q=8$ (theo bất đẳng thức AM–GM). Với $S(0;0;4)$, $\\overrightarrow{SA}=(6;0;-4)$, $\\overrightarrow{SB}=(0;8;-4)$, tích có hướng là $(32;24;48)$ nên $S_{\\triangle SAB}^2=\\dfrac14(32^2+24^2+48^2)=976$."
 },
 {
  "id": 6517,
  "type": "multiple_choice",
  "content": "Câu 17. Ba bạn $M$, $N$, $K$ thi vào Đại học Quốc gia Hà Nội. Xác suất để $M$, $N$, $K$ đỗ lần lượt là $0,6$; $0,65$; $0,7$. Xác suất để $M$ và $N$ cùng đỗ là $0,3$; để $M$ và $K$ cùng đỗ là $0,35$; $N$ và $K$ cùng đỗ là $0,38$. Xác suất để cả 3 bạn cùng đỗ là $0,05$. Xác suất để ít nhất 1 trong 3 bạn $M$, $N$, $K$ đỗ vào Đại học Quốc gia Hà Nội là",
  "options": [
   "A. $0,97$.",
   "B. $0,9$.",
   "C. $0,85$.",
   "D. $0,88$."
  ],
  "correctAnswer": "A",
  "explanation": "Theo công thức bao hàm–loại trừ: $P=0,6+0,65+0,7-0,3-0,35-0,38+0,05=0,97$."
 },
 {
  "id": 6518,
  "type": "fill_blank",
  "content": "Câu 18. Cho hàm số $f(x)$ bậc 3 có đồ thị như hình vẽ (đồ thị đạt cực tiểu tại $(0;-2)$, cực đại tại $(2;2)$ và đi xuống khi $x\\to+\\infty$). Số nghiệm của phương trình $\\sqrt{f(x)-1}=3$ bằng bao nhiêu?",
  "correctAnswer": "1",
  "explanation": "Phương trình tương đương $f(x)=10$. Giá trị cực đại của $f$ là $2&lt;10$ và $f(x)\\to+\\infty$ khi $x\\to-\\infty$ nên đường thẳng $y=10$ cắt đồ thị đúng một lần, ở nhánh trái. Vậy phương trình có $1$ nghiệm."
 },
 {
  "id": 6519,
  "type": "multiple_choice",
  "content": "Câu 19. Để hàm số $y=-\\dfrac{x^4}{4}+x^3-2mx-7$ có 3 điểm cực trị thì điều kiện của tham số $m$ là",
  "options": [
   "A. $0&lt;m&lt;4$.",
   "B. $0&lt;m&lt;2$.",
   "C. $m&gt;2$.",
   "D. $\\begin{cases}m&lt;0\\\\m&gt;2\\end{cases}$."
  ],
  "correctAnswer": "B",
  "explanation": "$y'=-x^3+3x^2-2m$. Hàm số có 3 điểm cực trị khi $y'=0$ có ba nghiệm phân biệt, tức $x^3-3x^2+2m=0$ có ba nghiệm phân biệt. Xét $g(x)=x^3-3x^2+2m$ với $g(0)=2m$, $g(2)=2m-4$; cần $g(0)\\cdot g(2)&lt;0$, tức $0&lt;m&lt;2$."
 },
 {
  "id": 6520,
  "type": "multiple_choice",
  "content": "Câu 20. Một tấm nhôm hình vuông cạnh 20 cm. Người ta cắt ở 4 góc 4 hình vuông có cạnh bằng $x$ (cm) rồi gập tấm nhôm lại thành một cái hộp không nắp. Để thể tích khối hộp lớn nhất thì giá trị của $x$ là",
  "options": [
   "A. $\\dfrac{10}{3}$.",
   "B. $10$.",
   "C. $5$.",
   "D. $2,5$."
  ],
  "correctAnswer": "A",
  "explanation": "Thể tích hộp $V(x)=x(20-2x)^2$ với $0&lt;x&lt;10$. $V'(x)=(20-2x)(20-6x)=0$ cho $x=\\dfrac{10}{3}$ (nghiệm trong khoảng), và đây là điểm cực đại nên thể tích lớn nhất khi $x=\\dfrac{10}{3}$ cm."
 },
 {
  "id": 6521,
  "type": "fill_blank",
  "content": "Câu 21. Trong hệ tọa độ $Oxyz$, cho các điểm $A(1;2;0)$, $B(1;5;3)$. Gọi $M(a,b,c)$ là điểm thuộc mặt phẳng $(Oxy)$ sao cho $T=MA^2+2MB^2$ đạt giá trị nhỏ nhất. Tổng $a+b+c$ bằng bao nhiêu?",
  "correctAnswer": "5",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 300 220\" width=\"300\" height=\"220\" style=\"max-width:100%;height:auto\" role=\"img\" aria-label=\"Điểm M thuộc mặt phẳng Oxy, gần A và B nhất theo biểu thức T.\"><line x1=\"105\" y1=\"165\" x2=\"270\" y2=\"165\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"270,165 258,160 258,170\" fill=\"#1e3a8a\"/><text x=\"276\" y=\"179\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" font-family=\"inherit\">x</text><line x1=\"105\" y1=\"165\" x2=\"185\" y2=\"110\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"185,110 174,112 180,121\" fill=\"#1e3a8a\"/><text x=\"191\" y=\"108\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" font-family=\"inherit\">y</text><line x1=\"105\" y1=\"165\" x2=\"105\" y2=\"25\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"105,25 100,37 110,37\" fill=\"#1e3a8a\"/><text x=\"91\" y=\"23\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" font-family=\"inherit\">z</text><circle cx=\"105\" cy=\"165\" r=\"3.2\" fill=\"#d97706\"/><text x=\"89\" y=\"181\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" font-family=\"inherit\">O</text><line x1=\"215\" y1=\"80\" x2=\"215\" y2=\"165\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><circle cx=\"215\" cy=\"80\" r=\"3.2\" fill=\"#d97706\"/><text x=\"222\" y=\"76\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" font-family=\"inherit\">A</text><line x1=\"245\" y1=\"140\" x2=\"245\" y2=\"165\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><circle cx=\"245\" cy=\"140\" r=\"3.2\" fill=\"#d97706\"/><text x=\"252\" y=\"136\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" font-family=\"inherit\">B</text><line x1=\"150\" y1=\"55\" x2=\"150\" y2=\"165\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><circle cx=\"150\" cy=\"55\" r=\"3.2\" fill=\"#d97706\"/><text x=\"157\" y=\"51\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" font-family=\"inherit\">M</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Điểm M thuộc mặt phẳng Oxy, gần A và B nhất theo biểu thức T.</div></div>$M(a;b;0)$ nên $T=(a-1)^2+(b-2)^2+2[(a-1)^2+(b-5)^2+9]=3(a-1)^2+3(b-4)^2+30$. Giá trị nhỏ nhất khi $a=1$, $b=4$, $c=0$, tổng $a+b+c=5$."
 },
 {
  "id": 6522,
  "type": "multiple_choice",
  "content": "Câu 22. $\\int(\\sin^4x+\\cos^4x)dx$ là",
  "options": [
   "A. $-\\dfrac34x+\\dfrac{1}{16}\\sin4x+C$.",
   "B. $\\dfrac43x+\\dfrac18\\sin4x+C$.",
   "C. $\\dfrac34x+\\dfrac{1}{16}\\sin4x+C$.",
   "D. $\\dfrac34x-\\dfrac{1}{16}\\sin4x+C$."
  ],
  "correctAnswer": "C",
  "explanation": "$\\sin^4x+\\cos^4x=1-\\dfrac12\\sin^22x=\\dfrac34+\\dfrac14\\cos4x$. Nguyên hàm là $\\dfrac34x+\\dfrac{1}{16}\\sin4x+C$."
 },
 {
  "id": 6523,
  "type": "multiple_choice",
  "content": "Câu 23. $\\int x\\sin x\\,dx$ là",
  "options": [
   "A. $x\\cos x+\\sin x+C$.",
   "B. $-x\\cos x+\\cos x+C$.",
   "C. $x\\cos x-\\sin x+C$.",
   "D. $-x\\cos x+\\sin x+C$."
  ],
  "correctAnswer": "D",
  "explanation": "Tích phân từng phần với $u=x$, $dv=\\sin x\\,dx$: $\\int x\\sin x\\,dx=-x\\cos x+\\int\\cos x\\,dx=-x\\cos x+\\sin x+C$."
 },
 {
  "id": 6524,
  "type": "multiple_choice",
  "content": "Câu 24. Lớp 12A có 40 bạn, trong sổ điểm của lớp họ tên các bạn được đánh số từ 1 đến 40. Cô chủ nhiệm gọi ngẫu nhiên 3 bạn lên bảng. Xác suất để tổng số thứ tự của 3 bạn đó là một số chia hết cho 3 là",
  "options": [
   "A. $\\dfrac{126}{382}$.",
   "B. $\\dfrac{132}{389}$.",
   "C. $\\dfrac{126}{383}$.",
   "D. $\\dfrac{127}{380}$."
  ],
  "correctAnswer": "D",
  "explanation": "Trong các số $1,\\dots,40$ có $13$ số chia hết cho $3$, $14$ số dư $1$, $13$ số dư $2$. Tổng chia hết cho $3$ khi ba số cùng số dư hoặc đủ ba số dư khác nhau: số cách là $\\binom{13}{3}+\\binom{14}{3}+\\binom{13}{3}+13\\cdot14\\cdot13=3302$. Tổng số cách chọn là $\\binom{40}{3}=9880$, xác suất bằng $\\dfrac{3302}{9880}=\\dfrac{127}{380}$."
 },
 {
  "id": 6525,
  "type": "fill_blank",
  "content": "Câu 25. Hình phẳng giới hạn bởi các đường có phương trình $y=x^2+2x+2$, $y=x+4$ có diện tích bằng bao nhiêu? (Nhập đáp án dưới dạng phân số tối giản)",
  "correctAnswer": "9/2",
  "explanation": "Hai đường cắt nhau tại $x^2+2x+2=x+4$, tức $x=-2$ hoặc $x=1$. Diện tích $S=\\int_{-2}^{1}(-x^2-x+2)dx=\\dfrac92$."
 },
 {
  "id": 6526,
  "type": "multiple_choice",
  "content": "Câu 26. Cho các đường cong $(C_1):y=a^x$, $(C_2):y=a^{-x}$ ($a&gt;0$, $a\\ne1$), parabol $(P)$ và đường tròn $(C)$ như hình vẽ. Trong hình: $M(1;2)$ là giao điểm của $(C_1)$ và $(P)$, $N(-1;2)$ là giao điểm của $(C_2)$ và $(P)$, đỉnh của parabol là $I(0;4)$, đường tròn $(C)$ có tâm $I$ và đi qua $E(0;1)$; hình phẳng $(D)$ được tô màu là phần của hình tròn $(C)$ nằm ngoài miền giới hạn phía trên bởi parabol $(P)$ và phía dưới bởi hai đường cong $(C_1)$, $(C_2)$ giữa $N$ và $M$. Khi quay $(D)$ quanh trục $Ox$, thể tích khối tạo thành gần với kết quả nào dưới đây?",
  "options": [
   "A. $652$.",
   "B. $671$.",
   "C. $647$.",
   "D. $648$."
  ],
  "correctAnswer": "A",
  "explanation": "$M(1;2)$ thuộc $(C_1)$ nên $a=2$; parabol đỉnh $I(0;4)$ qua $M$ là $y=-2x^2+4$; đường tròn tâm $I(0;4)$ bán kính $IE=3$. Quay hình tròn quanh $Ox$ được khối xuyến thể tích $9\\pi\\cdot2\\pi\\cdot4=72\\pi^2$ (định lý Pappus). Miền trắng bị trừ đi khi quay có thể tích $\\pi\\int_{-1}^{1}\\left[(-2x^2+4)^2-(2^{|x|})^2\\right]dx\\approx58,5$. Vậy thể tích cần tìm $\\approx72\\pi^2-58,5\\approx652$."
 },
 {
  "id": 6527,
  "type": "multiple_choice",
  "content": "Câu 27. Trong mặt phẳng $Oxy$, cho tam giác $ABC$ có $A(-2;0)$, $B(-4;1)$, $C(-4;-4)$. Gọi $D(a;b)$ là chân đường phân giác trong góc $A$ của $\\triangle ABC$. Giá trị của $a+b$ bằng",
  "options": [
   "A. $-\\dfrac{13}{3}$.",
   "B. $-\\dfrac{14}{3}$.",
   "C. $-\\dfrac23$.",
   "D. $-4$."
  ],
  "correctAnswer": "B",
  "explanation": "$AB=\\sqrt5$, $AC=2\\sqrt5$ nên chân phân giác $D$ trên $BC$ thỏa $\\dfrac{DB}{DC}=\\dfrac{AB}{AC}=\\dfrac12$. Từ $B(-4;1)$, $C(-4;-4)$ suy ra $D\\left(-4;-\\dfrac23\\right)$, vậy $a+b=-4-\\dfrac23=-\\dfrac{14}{3}$."
 },
 {
  "id": 6528,
  "type": "multiple_choice",
  "content": "Câu 28. Trong không gian $Oxyz$, cho mặt cầu $(S):x^2+y^2+z^2-4x+2y-10z+21=0$. Gọi $M$ là điểm di động trên $(S)$. Khoảng cách từ $M$ đến mặt phẳng $z=1$ đạt giá trị lớn nhất bằng bao nhiêu?",
  "options": [
   "A. $5$.",
   "B. $6$.",
   "C. $7$.",
   "D. $8$."
  ],
  "correctAnswer": "C",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 300 220\" width=\"300\" height=\"220\" style=\"max-width:100%;height:auto\" role=\"img\" aria-label=\"Mặt cầu tâm I(2;-1;5), bán kính 3; M là điểm cao nhất trên cầu.\"><circle cx=\"150\" cy=\"110\" r=\"88\" fill=\"rgba(37,99,235,.08)\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><ellipse cx=\"150\" cy=\"110\" rx=\"88\" ry=\"26\" fill=\"none\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><line x1=\"150\" y1=\"110\" x2=\"238\" y2=\"110\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><circle cx=\"150\" cy=\"110\" r=\"3.2\" fill=\"#d97706\"/><text x=\"134\" y=\"126\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" font-family=\"inherit\">I</text><line x1=\"150\" y1=\"110\" x2=\"212\" y2=\"48\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><circle cx=\"212\" cy=\"48\" r=\"3.2\" fill=\"#d97706\"/><text x=\"219\" y=\"44\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" font-family=\"inherit\">M</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Mặt cầu tâm I(2;-1;5), bán kính 3; M là điểm cao nhất trên cầu.</div></div>Mặt cầu có tâm $(2;-1;5)$, bán kính $R=\\sqrt{4+1+25-21}=3$. Cao độ lớn nhất của $M$ là $5+3=8$ nên khoảng cách lớn nhất tới mặt phẳng $z=1$ bằng $8-1=7$."
 },
 {
  "id": 6529,
  "type": "multiple_choice",
  "content": "Câu 29. Trong không gian $Oxyz$, cho đường thẳng $d:\\begin{cases}x=1-t\\\\y=2+2t\\\\z=-1-t\\end{cases}$ và mặt phẳng $(P):x-y+z-1=0$. Hình chiếu của $d$ lên $(P)$ có phương trình là",
  "options": [
   "A. $\\begin{cases}x=1+t\\\\y=1+2t\\\\z=1+t\\end{cases}$.",
   "B. $\\begin{cases}x=2+t\\\\y=1+2t\\\\z=t\\end{cases}$.",
   "C. $\\begin{cases}x=2-t\\\\y=1+2t\\\\z=t\\end{cases}$.",
   "D. $\\begin{cases}x=1+t\\\\y=-1-2t\\\\z=1+t\\end{cases}$."
  ],
  "correctAnswer": "B",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 300 220\" width=\"300\" height=\"220\" style=\"max-width:100%;height:auto\" role=\"img\" aria-label=\"Hình chiếu vuông góc của đường thẳng d lên mặt phẳng (P).\"><polygon points=\"150,60 265,95 215,175 100,140\" fill=\"rgba(217,119,6,.12)\" stroke=\"none\"/><line x1=\"150\" y1=\"60\" x2=\"265\" y2=\"95\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"265\" y1=\"95\" x2=\"215\" y2=\"175\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"215\" y1=\"175\" x2=\"100\" y2=\"140\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"100\" y1=\"140\" x2=\"150\" y2=\"60\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"248\" y=\"82\" font-size=\"15\" font-weight=\"700\" fill=\"#d97706\">(P)</text><line x1=\"105\" y1=\"165\" x2=\"270\" y2=\"165\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"270,165 258,160 258,170\" fill=\"#1e3a8a\"/><text x=\"276\" y=\"179\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" font-family=\"inherit\">x</text><line x1=\"105\" y1=\"165\" x2=\"185\" y2=\"110\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"185,110 174,112 180,121\" fill=\"#1e3a8a\"/><text x=\"191\" y=\"108\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" font-family=\"inherit\">y</text><line x1=\"105\" y1=\"165\" x2=\"105\" y2=\"25\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"105,25 100,37 110,37\" fill=\"#1e3a8a\"/><text x=\"91\" y=\"23\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" font-family=\"inherit\">z</text><circle cx=\"105\" cy=\"165\" r=\"3.2\" fill=\"#d97706\"/><text x=\"89\" y=\"181\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" font-family=\"inherit\">O</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Hình chiếu vuông góc của đường thẳng d lên mặt phẳng (P).</div></div>Vectơ chỉ phương của $d$ là $(-1;2;-1)$, vectơ pháp tuyến của $(P)$ là $(1;-1;1)$; hình chiếu có vectơ chỉ phương $(-1;2;-1)-\\dfrac{-4}{3}(1;-1;1)$ cùng phương với $(1;2;1)$. Giao điểm của $d$ với $(P)$ là $\\left(\\dfrac74;\\dfrac12;-\\dfrac14\\right)$, thuộc đường thẳng ở phương án B (ứng với $t=-\\dfrac14$) và đường này nằm trong $(P)$. Vậy đáp án là B."
 },
 {
  "id": 6530,
  "type": "multiple_choice",
  "content": "Câu 30. Trong không gian $Oxyz$, cho điểm $M(1;2;3)$ và đường thẳng $d:\\dfrac{x-3}{2}=\\dfrac{y-1}{1}=\\dfrac{z+7}{-2}$. Đường thẳng đi qua $M$, vuông góc với $d$ và cắt trục $Ox$ có phương trình là",
  "options": [
   "A. $\\dfrac{x+1}{2}=\\dfrac{y}{2}=\\dfrac{z}{3}$.",
   "B. $\\dfrac{x+1}{2}=\\dfrac{y}{-2}=\\dfrac{z}{3}$.",
   "C. $\\dfrac{x}{-2}=\\dfrac{y+1}{2}=\\dfrac{z}{3}$.",
   "D. $\\dfrac{x}{2}=\\dfrac{y+1}{2}=\\dfrac{z}{-3}$."
  ],
  "correctAnswer": "A",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 300 220\" width=\"300\" height=\"220\" style=\"max-width:100%;height:auto\" role=\"img\" aria-label=\"Đường thẳng qua M, vuông góc với d và cắt trục Ox.\"><line x1=\"105\" y1=\"165\" x2=\"270\" y2=\"165\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"270,165 258,160 258,170\" fill=\"#1e3a8a\"/><text x=\"276\" y=\"179\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" font-family=\"inherit\">x</text><line x1=\"105\" y1=\"165\" x2=\"185\" y2=\"110\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"185,110 174,112 180,121\" fill=\"#1e3a8a\"/><text x=\"191\" y=\"108\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" font-family=\"inherit\">y</text><line x1=\"105\" y1=\"165\" x2=\"105\" y2=\"25\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"105,25 100,37 110,37\" fill=\"#1e3a8a\"/><text x=\"91\" y=\"23\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" font-family=\"inherit\">z</text><circle cx=\"105\" cy=\"165\" r=\"3.2\" fill=\"#d97706\"/><text x=\"89\" y=\"181\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" font-family=\"inherit\">O</text><line x1=\"215\" y1=\"80\" x2=\"215\" y2=\"165\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><circle cx=\"215\" cy=\"80\" r=\"3.2\" fill=\"#d97706\"/><text x=\"222\" y=\"76\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" font-family=\"inherit\">M</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Đường thẳng qua M, vuông góc với d và cắt trục Ox.</div></div>Gọi giao điểm với $Ox$ là $N(t;0;0)$. $\\overrightarrow{MN}=(t-1;-2;-3)$ vuông góc với vectơ chỉ phương $(2;1;-2)$ của $d$ khi $2(t-1)-2+6=0$, tức $t=-1$. Đường thẳng qua $N(-1;0;0)$ và $M$ có vectơ chỉ phương $(2;2;3)$, phương trình $\\dfrac{x+1}{2}=\\dfrac{y}{2}=\\dfrac{z}{3}$."
 },
 {
  "id": 6531,
  "type": "multiple_choice",
  "content": "Câu 31. Trong không gian $Oxyz$, cho điểm $I(3;1;0)$ và mặt phẳng $(\\alpha):x-y+2z+4=0$. Mặt cầu $(S)$ tâm $I$ cắt $(\\alpha)$ theo giao tuyến là đường tròn có chu vi là $6\\pi$. Gọi $R$, $r$ lần lượt là bán kính của $(S)$ và bán kính của đường tròn giao tuyến của $(S)$ và $(\\alpha)$. Tổng $R^2+r^2$ bằng",
  "options": [
   "A. $21$.",
   "B. $26$.",
   "C. $25$.",
   "D. $24$."
  ],
  "correctAnswer": "D",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 300 220\" width=\"300\" height=\"220\" style=\"max-width:100%;height:auto\" role=\"img\" aria-label=\"Mặt cầu tâm I cắt mặt phẳng (α) theo đường tròn bán kính r=3.\"><circle cx=\"150\" cy=\"110\" r=\"88\" fill=\"rgba(37,99,235,.08)\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><ellipse cx=\"150\" cy=\"110\" rx=\"88\" ry=\"26\" fill=\"none\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><line x1=\"150\" y1=\"110\" x2=\"238\" y2=\"110\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><circle cx=\"150\" cy=\"110\" r=\"3.2\" fill=\"#d97706\"/><text x=\"134\" y=\"126\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" font-family=\"inherit\">I</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Mặt cầu tâm I cắt mặt phẳng (α) theo đường tròn bán kính r=3.</div></div>Chu vi $2\\pi r=6\\pi$ nên $r=3$. Khoảng cách từ $I$ đến $(\\alpha)$ là $\\dfrac{|3-1+0+4|}{\\sqrt6}=\\sqrt6$, suy ra $R^2=r^2+6=15$. Vậy $R^2+r^2=15+9=24$."
 },
 {
  "id": 6532,
  "type": "multiple_choice",
  "content": "Câu 32. Trong không gian $Oxyz$, mặt phẳng $(P)$ cắt các trục $Ox$, $Oy$, $Oz$ lần lượt tại $A(a;0;0)$, $B(0;b;0)$, $C(0;0;c)$ với $abc\\ne0$. Biết $I(1;2;3)$ là tâm mặt cầu ngoại tiếp tứ diện $OABC$, phương trình mặt phẳng $(P)$ là",
  "options": [
   "A. $3x+6y+2z-12=0$.",
   "B. $6x-3y+2z+12=0$.",
   "C. $6x+3y+2z-12=0$.",
   "D. $6x+3y+z-8=0$."
  ],
  "correctAnswer": "C",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 300 220\" width=\"300\" height=\"220\" style=\"max-width:100%;height:auto\" role=\"img\" aria-label=\"Tứ diện OABC, mặt phẳng (P) cắt ba trục tọa độ tại A, B, C.\"><line x1=\"105\" y1=\"165\" x2=\"270\" y2=\"165\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"270,165 258,160 258,170\" fill=\"#1e3a8a\"/><text x=\"276\" y=\"179\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" font-family=\"inherit\">x</text><line x1=\"105\" y1=\"165\" x2=\"185\" y2=\"110\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"185,110 174,112 180,121\" fill=\"#1e3a8a\"/><text x=\"191\" y=\"108\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" font-family=\"inherit\">y</text><line x1=\"105\" y1=\"165\" x2=\"105\" y2=\"25\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"105,25 100,37 110,37\" fill=\"#1e3a8a\"/><text x=\"91\" y=\"23\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" font-family=\"inherit\">z</text><circle cx=\"105\" cy=\"165\" r=\"3.2\" fill=\"#d97706\"/><text x=\"89\" y=\"181\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" font-family=\"inherit\">O</text><line x1=\"215\" y1=\"80\" x2=\"215\" y2=\"165\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><circle cx=\"215\" cy=\"80\" r=\"3.2\" fill=\"#d97706\"/><text x=\"222\" y=\"76\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" font-family=\"inherit\">O</text><line x1=\"245\" y1=\"140\" x2=\"245\" y2=\"165\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><circle cx=\"245\" cy=\"140\" r=\"3.2\" fill=\"#d97706\"/><text x=\"252\" y=\"136\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" font-family=\"inherit\">A</text><line x1=\"150\" y1=\"55\" x2=\"150\" y2=\"165\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><circle cx=\"150\" cy=\"55\" r=\"3.2\" fill=\"#d97706\"/><text x=\"157\" y=\"51\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" font-family=\"inherit\">B</text><line x1=\"195\" y1=\"120\" x2=\"195\" y2=\"165\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><circle cx=\"195\" cy=\"120\" r=\"3.2\" fill=\"#d97706\"/><text x=\"202\" y=\"116\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" font-family=\"inherit\">C</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Tứ diện OABC, mặt phẳng (P) cắt ba trục tọa độ tại A, B, C.</div></div>Tâm mặt cầu ngoại tiếp tứ diện $OABC$ là $\\left(\\dfrac a2;\\dfrac b2;\\dfrac c2\\right)=(1;2;3)$ nên $a=2$, $b=4$, $c=6$. Phương trình đoạn chắn: $\\dfrac x2+\\dfrac y4+\\dfrac z6=1$, tức $6x+3y+2z-12=0$."
 },
 {
  "id": 6533,
  "type": "multiple_choice",
  "content": "Câu 33. Trong không gian $Oxyz$, cho mặt phẳng $(P):x-2y+2z+2=0$ và mặt cầu $(S):(x-1)^2+(y-2)^2+(z+1)^2=1$. Mặt phẳng $(Q)$ song song với $(P)$ và tiếp xúc với $(S)$ có phương trình dạng $x-by+cz+d=0$. Giá trị lớn nhất của $b+c+d$ bằng",
  "options": [
   "A. $11$.",
   "B. $12$.",
   "C. $13$.",
   "D. $10\\sqrt2$."
  ],
  "correctAnswer": "B",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 300 220\" width=\"300\" height=\"220\" style=\"max-width:100%;height:auto\" role=\"img\" aria-label=\"Mặt phẳng (Q) song song (P) và tiếp xúc mặt cầu tâm I, bán kính 1.\"><circle cx=\"150\" cy=\"110\" r=\"88\" fill=\"rgba(37,99,235,.08)\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><ellipse cx=\"150\" cy=\"110\" rx=\"88\" ry=\"26\" fill=\"none\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><line x1=\"150\" y1=\"110\" x2=\"238\" y2=\"110\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><circle cx=\"150\" cy=\"110\" r=\"3.2\" fill=\"#d97706\"/><text x=\"134\" y=\"126\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" font-family=\"inherit\">I</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Mặt phẳng (Q) song song (P) và tiếp xúc mặt cầu tâm I, bán kính 1.</div></div>$(Q)$ song song $(P)$ nên có dạng $x-2y+2z+d=0$, tức $b=2$, $c=2$. Tiếp xúc với mặt cầu tâm $(1;2;-1)$ bán kính $1$ khi $\\dfrac{|1-4-2+d|}{3}=1$, tức $d=8$ hoặc $d=2$. Với $d=8$ thì $b+c+d=12$, khớp phương án B."
 },
 {
  "id": 6534,
  "type": "fill_blank",
  "content": "Câu 34. Trong hệ tọa độ $Oxy$, cho $\\triangle ABC$ có $A(1;3)$. Trung tuyến $BM$ và $CN$ lần lượt có phương trình là $y-1=0$; $x-2y+1=0$. Gọi $B(a;b)$. Giá trị của $a+2b$ bằng bao nhiêu?",
  "correctAnswer": "7",
  "explanation": "$B$ thuộc $y=1$ nên $B(a;1)$; trung điểm $M$ của $AC$ thuộc $y=1$ nên tung độ của $C$ là $-1$, và $C$ thuộc $x-2y+1=0$ cho $C(-3;-1)$. Trung điểm $N$ của $AB$ là $\\left(\\dfrac{1+a}{2};2\\right)$ thuộc $x-2y+1=0$ nên $\\dfrac{1+a}{2}-4+1=0$, $a=5$. Vậy $B(5;1)$ và $a+2b=7$."
 },
 {
  "id": 6535,
  "type": "multiple_choice",
  "content": "Câu 35. Cho lăng trụ $ABCA'B'C'$ có $I$, $J$, $K$ lần lượt là trọng tâm các tam giác $ABC$, $ACC'$, $A'B'C'$. Mặt phẳng $(IJK)$ song song với mặt phẳng nào dưới đây?",
  "options": [
   "A. $(ABC)$.",
   "B. $(ABB'A')$.",
   "C. $(ACC'A')$.",
   "D. $(BCC'B')$."
  ],
  "correctAnswer": "D",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 300 220\" width=\"300\" height=\"220\" style=\"max-width:100%;height:auto\" role=\"img\" aria-label=\"Lăng trụ tam giác ABCA'B'C'; I, J, K là trọng tâm ba tam giác.\"><polygon points=\"60,185 195,185 195,65 60,65\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\"/><polygon points=\"195,185 240,140 240,20 195,65\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\"/><line x1=\"60\" y1=\"185\" x2=\"240\" y2=\"140\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"240\" y1=\"140\" x2=\"240\" y2=\"20\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"60\" y1=\"185\" x2=\"195\" y2=\"185\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"195\" y1=\"185\" x2=\"240\" y2=\"140\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"60\" y1=\"185\" x2=\"60\" y2=\"65\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"195\" y1=\"185\" x2=\"195\" y2=\"65\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"60\" y1=\"65\" x2=\"195\" y2=\"65\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"195\" y1=\"65\" x2=\"240\" y2=\"20\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"240\" y1=\"20\" x2=\"60\" y2=\"65\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><circle cx=\"60\" cy=\"185\" r=\"3.2\" fill=\"#d97706\"/><text x=\"46\" y=\"201\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" font-family=\"inherit\">A</text><circle cx=\"195\" cy=\"185\" r=\"3.2\" fill=\"#d97706\"/><text x=\"201\" y=\"201\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" font-family=\"inherit\">B</text><circle cx=\"240\" cy=\"140\" r=\"3.2\" fill=\"#d97706\"/><text x=\"248\" y=\"148\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" font-family=\"inherit\">C</text><circle cx=\"60\" cy=\"65\" r=\"3.2\" fill=\"#d97706\"/><text x=\"42\" y=\"63\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" font-family=\"inherit\">A'</text><circle cx=\"195\" cy=\"65\" r=\"3.2\" fill=\"#d97706\"/><text x=\"201\" y=\"61\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" font-family=\"inherit\">B'</text><circle cx=\"240\" cy=\"20\" r=\"3.2\" fill=\"#d97706\"/><text x=\"248\" y=\"16\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" font-family=\"inherit\">C'</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Lăng trụ tam giác ABCA'B'C'; I, J, K là trọng tâm ba tam giác.</div></div>Đặt $\\overrightarrow{AB}=\\vec b$, $\\overrightarrow{AC}=\\vec c$, $\\overrightarrow{AA'}=\\vec v$. Khi đó $\\overrightarrow{IK}=\\vec v$ và $\\overrightarrow{IJ}=\\dfrac{\\vec c+\\vec v-\\vec b}{3}$, nên mặt phẳng $(IJK)$ có hai phương $\\vec v$ và $\\vec c-\\vec b$, đúng hai phương của mặt phẳng $(BCC'B')$. Vậy $(IJK)\\parallel(BCC'B')$."
 },
 {
  "id": 6536,
  "type": "fill_blank",
  "content": "Câu 36. Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình thang vuông tại $A$ và $B$, $SA\\perp(ABCD)$. Gọi $M$ là trung điểm của $AD$. Khoảng cách từ $D$ đến mặt phẳng $(SBM)$ bằng bao nhiêu? Biết $SA=AB=BC=6\\sqrt3$, $AD=12\\sqrt3$.",
  "correctAnswer": "6",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 300 220\" width=\"300\" height=\"220\" style=\"max-width:100%;height:auto\" role=\"img\" aria-label=\"Hình chóp S.ABCD, SA vuông góc đáy hình thang vuông, M trung điểm AD.\"><polygon points=\"150,25 55,185 205,185\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\"/><polygon points=\"150,25 205,185 250,140\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\"/><line x1=\"55\" y1=\"185\" x2=\"100\" y2=\"140\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"100\" y1=\"140\" x2=\"250\" y2=\"140\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"150\" y1=\"25\" x2=\"100\" y2=\"140\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"150\" y1=\"25\" x2=\"152\" y2=\"163\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"55\" y1=\"185\" x2=\"205\" y2=\"185\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"205\" y1=\"185\" x2=\"250\" y2=\"140\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"150\" y1=\"25\" x2=\"55\" y2=\"185\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"150\" y1=\"25\" x2=\"205\" y2=\"185\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"150\" y1=\"25\" x2=\"250\" y2=\"140\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><circle cx=\"150\" cy=\"25\" r=\"3.2\" fill=\"#d97706\"/><text x=\"146\" y=\"17\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" font-family=\"inherit\">S</text><circle cx=\"55\" cy=\"185\" r=\"3.2\" fill=\"#d97706\"/><text x=\"39\" y=\"201\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" font-family=\"inherit\">A</text><circle cx=\"205\" cy=\"185\" r=\"3.2\" fill=\"#d97706\"/><text x=\"212\" y=\"201\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" font-family=\"inherit\">B</text><circle cx=\"250\" cy=\"140\" r=\"3.2\" fill=\"#d97706\"/><text x=\"258\" y=\"148\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" font-family=\"inherit\">C</text><circle cx=\"100\" cy=\"140\" r=\"3.2\" fill=\"#d97706\"/><text x=\"82\" y=\"142\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" font-family=\"inherit\">D</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Hình chóp S.ABCD, SA vuông góc đáy hình thang vuông, M trung điểm AD.</div></div>Đặt hệ tọa độ với $A(0;0;0)$, $B(6\\sqrt3;0;0)$, $D(0;12\\sqrt3;0)$, $M(0;6\\sqrt3;0)$, $S(0;0;6\\sqrt3)$. Mặt phẳng $(SBM)$ có phương trình $x+y+z=6\\sqrt3$. Khoảng cách từ $D$ đến mặt phẳng này bằng $\\dfrac{|12\\sqrt3-6\\sqrt3|}{\\sqrt3}=6$."
 },
 {
  "id": 6537,
  "type": "fill_blank",
  "content": "Câu 37. Cho cấp số nhân $(u_n)$ có công bội $q\\in\\mathbb{Z}$, thỏa mãn $\\begin{cases}u_1+u_2+u_3+u_4=15\\\\u_1^2+u_2^2+u_3^2+u_4^2=85\\end{cases}$. Khi đó, $u_1+q$ bằng bao nhiêu?",
  "correctAnswer": "3",
  "explanation": "Với $q=2$: $u_1(1+2+4+8)=15u_1=15$ cho $u_1=1$ và $u_1^2(1+4+16+64)=85$ thỏa mãn. Các giá trị nguyên khác của $q$ không thỏa mãn đồng thời hai đẳng thức (tỉ số $\\dfrac{(1+q+q^2+q^3)^2}{1+q^2+q^4+q^6}=\\dfrac{225}{85}$ chỉ đạt tại $q=2$). Vậy $u_1+q=1+2=3$."
 },
 {
  "id": 6538,
  "type": "fill_blank",
  "content": "Câu 38. Tổng các nghiệm của phương trình $x\\cdot2^x+x^2+2=2^{x+1}+3x$ bằng bao nhiêu?",
  "correctAnswer": "2",
  "explanation": "Chuyển vế: $(x-2)2^x+(x-1)(x-2)=(x-2)(2^x+x-1)=0$. Vậy $x=2$ hoặc $2^x=1-x$; phương trình sau có nghiệm duy nhất $x=0$ (vế trái tăng, vế phải giảm). Tổng các nghiệm bằng $2+0=2$."
 },
 {
  "id": 6539,
  "type": "fill_blank",
  "content": "Câu 39. Để hàm số $y=\\left|x^3-3x^2-9x-5+\\dfrac{k}{2}\\right|$ có 5 điểm cực trị thì tổng các giá trị nguyên của tham số $k$ bằng bao nhiêu?",
  "correctAnswer": "2016",
  "explanation": "Đặt $f(x)=x^3-3x^2-9x-5+\\dfrac k2$; $f$ có hai điểm cực trị tại $x=-1$ và $x=3$ với $f(-1)=\\dfrac k2$, $f(3)=\\dfrac k2-32$. Hàm $|f|$ có $5$ điểm cực trị khi $f$ cắt trục hoành tại ba điểm phân biệt, tức $f(-1)&gt;0&gt;f(3)$, hay $0&lt;k&lt;64$. Các giá trị nguyên $k=1,\\dots,63$ có tổng $\\dfrac{63\\cdot64}{2}=2016$."
 },
 {
  "id": 6540,
  "type": "multiple_choice",
  "content": "Câu 40. Cho tấm nhôm hình vuông cạnh 12 cm. Người ta cắt ở 4 góc tấm nhôm đó 4 hình vuông, mỗi hình vuông có cạnh bằng $x$ (cm), rồi gập tấm nhôm lại thành cái hộp không nắp. Khi đó, thể tích của hộp là $f(x)=ax^3+bx^2+cx$ (đơn vị: cm$^3$). Giá trị của $a+b+c$ là",
  "options": [
   "A. $100$.",
   "B. $104$.",
   "C. $97$.",
   "D. $96$."
  ],
  "correctAnswer": "A",
  "explanation": "$f(x)=x(12-2x)^2=4x^3-48x^2+144x$ nên $a=4$, $b=-48$, $c=144$ và $a+b+c=100$."
 },
 {
  "id": 6541,
  "type": "multiple_choice",
  "content": "Câu 41. Cho tấm nhôm hình vuông cạnh 12 cm. Người ta cắt ở 4 góc tấm nhôm đó 4 hình vuông, mỗi hình vuông có cạnh bằng $x$ (cm), rồi gập tấm nhôm lại thành cái hộp không nắp. Khi đó, thể tích của hộp là $f(x)=ax^3+bx^2+cx$ (đơn vị: cm$^3$). Thể tích hộp đạt giá trị lớn nhất là",
  "options": [
   "A. $132$ cm$^3$.",
   "B. $136$ cm$^3$.",
   "C. $128$ cm$^3$.",
   "D. $130$ cm$^3$."
  ],
  "correctAnswer": "C",
  "explanation": "$f(x)=x(12-2x)^2$ với $0&lt;x&lt;6$; $f'(x)=(12-2x)(12-6x)=0$ cho $x=2$. Thể tích lớn nhất $f(2)=2\\cdot8^2=128$ cm$^3$."
 },
 {
  "id": 6542,
  "type": "multiple_choice",
  "content": "Câu 42. Cho tấm nhôm hình vuông cạnh 12 cm. Người ta cắt ở 4 góc tấm nhôm đó 4 hình vuông, mỗi hình vuông có cạnh bằng $x$ (cm), rồi gập tấm nhôm lại thành cái hộp không nắp. Khi đó, thể tích của hộp là $f(x)=ax^3+bx^2+cx$ (đơn vị: cm$^3$). Giả sử hàm số $f(x)=ax^3+bx^2+cx$ được xác định với mọi $x$. Tham số $m$ thuộc khoảng nào dưới đây để đồ thị hàm số $f(x)$ cắt đường thẳng $y=m$ tại 3 điểm có hoành độ lập thành cấp số cộng?",
  "options": [
   "A. $(-30;1)$.",
   "B. $(1;64)$.",
   "C. $(63;68)$.",
   "D. $(68;100)$."
  ],
  "correctAnswer": "C",
  "explanation": "Ba hoành độ giao điểm là ba nghiệm của $4x^3-48x^2+144x-m=0$, tổng bằng $12$. Nếu chúng lập thành cấp số cộng thì số ở giữa bằng $\\dfrac{12}{3}=4$, nên $m=f(4)=256-768+576=64$, thuộc khoảng $(63;68)$."
 },
 {
  "id": 6543,
  "type": "fill_blank",
  "content": "Câu 43. Chiều cao của các bạn trong lớp 12A được cho ở bảng dưới đây: <table><tr><th>Chiều cao (cm)</th><td>148</td><td>153</td><td>157</td><td>160</td><td>164</td><td>170</td><td>173</td><td>177</td><td>180</td></tr><tr><th>Số học sinh</th><td>2</td><td>3</td><td>4</td><td>6</td><td>5</td><td>7</td><td>5</td><td>4</td><td>4</td></tr></table> Chiều cao trung bình của các bạn lớp 12A là bao nhiêu cm?",
  "correctAnswer": "166.15",
  "explanation": "Lớp có $40$ học sinh, tổng chiều cao là $148\\cdot2+153\\cdot3+157\\cdot4+160\\cdot6+164\\cdot5+170\\cdot7+173\\cdot5+177\\cdot4+180\\cdot4=6646$ cm. Chiều cao trung bình bằng $\\dfrac{6646}{40}=166,15$ cm."
 },
 {
  "id": 6544,
  "type": "fill_blank",
  "content": "Câu 44. Có bao nhiêu giá trị nguyên của tham số $k\\in[-5;5]$ để phương trình $\\dfrac{(3k^2-5k+7)x^3}{x^2-12x+20}=2026$ có nghiệm?",
  "correctAnswer": "11",
  "explanation": "Hệ số $3k^2-5k+7&gt;0$ với mọi $k$ (biệt thức $25-84&lt;0$). Phương trình tương đương $x^3-\\dfrac{2026}{3k^2-5k+7}(x^2-12x+20)=0$ với $x\\ne2$, $x\\ne10$; đây là phương trình bậc ba nên luôn có nghiệm thực, và nghiệm không thể bằng $2$ hay $10$ (thay vào cho vế trái khác $0$). Vậy mọi $k$ nguyên thuộc $[-5;5]$ đều thỏa mãn: $11$ giá trị."
 },
 {
  "id": 6545,
  "type": "multiple_choice",
  "content": "Câu 45. Đường từ nhà An đến nhà Bình phải đi 8 đoạn ngang và 5 đoạn đứng, $M$ là vị trí của cửa hàng sách (từ nhà An đến $M$ phải đi 4 đoạn ngang và 2 đoạn đứng). Ta gọi “đường đi” từ nhà An đến nhà Bình là đường chỉ đi từ trái sang phải hoặc từ dưới lên trên trên các đoạn ngang và đoạn đứng. Xác suất để An đi từ nhà An, qua cửa hàng sách $M$ rồi đến nhà Bình gần với số nào dưới đây?",
  "options": [
   "A. $0,41$.",
   "B. $0,38$.",
   "C. $0,43$.",
   "D. $0,29$."
  ],
  "correctAnswer": "A",
  "explanation": "Tổng số đường đi là $\\binom{13}{5}=1287$. Số đường qua $M$ là $\\binom{6}{2}\\cdot\\binom{7}{3}=15\\cdot35=525$ (từ An đến $M$: $4$ ngang, $2$ đứng; từ $M$ đến Bình: $4$ ngang, $3$ đứng). Xác suất bằng $\\dfrac{525}{1287}\\approx0,41$."
 },
 {
  "id": 6546,
  "type": "multiple_choice",
  "content": "Câu 46. Tổ I có 13 nam, 14 nữ. Tổ II có 15 nam, 12 nữ. Cô chủ nhiệm tung con xúc xắc, nếu xuất hiện mặt 1 chấm cô chọn tổ I, trái lại cô chọn tổ II. Từ tổ được chọn cô gọi 1 bạn lên bảng. Giả sử bạn đó là nam. Xác suất bạn đó thuộc tổ II gần với kết quả nào dưới đây?",
  "options": [
   "A. $0,85$.",
   "B. $0,89$.",
   "C. $0,78$.",
   "D. $0,88$."
  ],
  "correctAnswer": "A",
  "explanation": "Theo công thức Bayes: $P(\\text{II}\\mid\\text{nam})=\\dfrac{\\frac56\\cdot\\frac{15}{27}}{\\frac16\\cdot\\frac{13}{27}+\\frac56\\cdot\\frac{15}{27}}=\\dfrac{75}{13+75}=\\dfrac{75}{88}\\approx0,85$."
 },
 {
  "id": 6547,
  "type": "multiple_choice",
  "content": "Câu 47. Cho hai biến cố $A$, $B$ biết $P(A)=0,48$; $P(B)=0,7$; $P(A\\mid B)=0,6$. Khi đó, $P(A\\mid\\overline{B})$ bằng",
  "options": [
   "A. $0,4$.",
   "B. $0,06$.",
   "C. $0,6$.",
   "D. $0,2$."
  ],
  "correctAnswer": "D",
  "explanation": "$P(AB)=P(A\\mid B)P(B)=0,6\\cdot0,7=0,42$ nên $P(A\\overline{B})=0,48-0,42=0,06$. Vậy $P(A\\mid\\overline{B})=\\dfrac{0,06}{1-0,7}=0,2$."
 },
 {
  "id": 6548,
  "type": "fill_blank",
  "content": "Câu 48. Biết rằng $\\int_1^2\\dfrac{x^2+3x+1}{x^2+x}dx=a+b\\ln3$, ($a,b\\in\\mathbb{R}$). Giá trị của $2a+5b$ bằng bao nhiêu?",
  "correctAnswer": "7",
  "explanation": "$\\dfrac{x^2+3x+1}{x^2+x}=1+\\dfrac1x+\\dfrac{1}{x+1}$ nên tích phân bằng $\\left[x+\\ln x+\\ln(x+1)\\right]_1^2=1+\\ln3$. Vậy $a=1$, $b=1$ và $2a+5b=7$."
 },
 {
  "id": 6549,
  "type": "multiple_choice",
  "content": "Câu 49. Một công ty lương thực có 10 kho chứa gạo, trong đó có: 4 kho ở khu $A$, mỗi kho chứa 6 bao gạo nếp, 4 bao gạo tẻ; 2 kho ở khu $B$, mỗi kho chứa 3 bao gạo nếp, 7 bao gạo tẻ; 1 kho ở khu $C$, chứa 7 bao gạo nếp, 3 bao gạo tẻ; 3 kho ở khu $D$, mỗi kho chứa 4 bao gạo nếp, 6 bao gạo tẻ. Công ty chọn ngẫu nhiên một kho, rồi từ kho đó lấy ra 2 bao gạo. Xác suất để 2 bao gạo lấy ra cùng là gạo tẻ hoặc cùng là gạo nếp bằng",
  "options": [
   "A. $\\dfrac{71}{150}$.",
   "B. $\\dfrac{73}{150}$.",
   "C. $\\dfrac{74}{149}$.",
   "D. $\\dfrac12$."
  ],
  "correctAnswer": "B",
  "explanation": "Xác suất lấy 2 bao cùng loại ở kho khu $A$ hoặc $D$ là $\\dfrac{\\binom62+\\binom42}{\\binom{10}{2}}=\\dfrac{7}{15}$; ở kho khu $B$ hoặc $C$ là $\\dfrac{\\binom32+\\binom72}{\\binom{10}{2}}=\\dfrac{8}{15}$. Theo xác suất toàn phần: $\\dfrac{7}{10}\\cdot\\dfrac{7}{15}+\\dfrac{3}{10}\\cdot\\dfrac{8}{15}=\\dfrac{73}{150}$."
 },
 {
  "id": 6550,
  "type": "fill_blank",
  "content": "Câu 50. Trong không gian $Oxyz$, cho $E(1;0;2)$, $F(1;3;5)$ và mặt cầu $(S):x^2+(y-4)^2+(z-6)^2=4$. Gọi $M$ là điểm di động trên $(S)$. Giá trị lớn nhất của $T=ME^2+2MF^2$ bằng bao nhiêu?",
  "correctAnswer": "87",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 300 220\" width=\"300\" height=\"220\" style=\"max-width:100%;height:auto\" role=\"img\" aria-label=\"Mặt cầu tâm I(0;4;6), bán kính 2; M di động trên mặt cầu.\"><circle cx=\"150\" cy=\"110\" r=\"88\" fill=\"rgba(37,99,235,.08)\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><ellipse cx=\"150\" cy=\"110\" rx=\"88\" ry=\"26\" fill=\"none\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><line x1=\"150\" y1=\"110\" x2=\"238\" y2=\"110\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><circle cx=\"150\" cy=\"110\" r=\"3.2\" fill=\"#d97706\"/><text x=\"134\" y=\"126\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" font-family=\"inherit\">I</text><line x1=\"150\" y1=\"110\" x2=\"212\" y2=\"48\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><circle cx=\"212\" cy=\"48\" r=\"3.2\" fill=\"#d97706\"/><text x=\"219\" y=\"44\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" font-family=\"inherit\">E</text><circle cx=\"88\" cy=\"172\" r=\"3.2\" fill=\"#d97706\"/><text x=\"72\" y=\"186\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" font-family=\"inherit\">F</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Mặt cầu tâm I(0;4;6), bán kính 2; M di động trên mặt cầu.</div></div>Đặt $G$ là điểm thỏa $\\overrightarrow{GE}+2\\overrightarrow{GF}=\\vec0$, tức $G(1;2;4)$; khi đó $T=3MG^2+GE^2+2GF^2=3MG^2+12$. Mặt cầu có tâm $I(0;4;6)$, bán kính $2$ và $IG=3$ nên $MG$ lớn nhất bằng $3+2=5$. Vậy $T$ lớn nhất bằng $3\\cdot25+12=87$."
 }
];
