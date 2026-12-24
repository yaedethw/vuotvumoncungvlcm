// Câu hỏi của đề tsa_toan_20
(window.allExamsData = window.allExamsData || {})["tsa_toan_20"] = [
 {
  "id": 1,
  "content": "Cho cấp số cộng $(u_n)$ có các số hạng đầu lần lượt là $5;9;13;17;\\ldots$ Tìm số hạng tổng quát $u_n$ của cấp số cộng.",
  "explanation": "Cấp số cộng có số hạng đầu $u_1=5$ và công sai $d=9-5=4$. Số hạng tổng quát: $u_n=u_1+(n-1)d=5+4(n-1)=4n+1$. Chọn A.",
  "type": "multiple_choice",
  "options": [
   "A. $u_n=4n+1$.",
   "B. $u_n=4n-1$.",
   "C. $u_n=5n+1$.",
   "D. $u_n=5n-1$."
  ],
  "correctAnswer": "A"
 },
 {
  "id": 2,
  "content": "Cho số nguyên dương $M$ có tích các ước nguyên dương là $91125$. Xét tính đúng/sai của các mệnh đề sau:",
  "explanation": "Gọi $d$ là số ước nguyên dương của $M$. Ghép mỗi ước $x$ với ước $M/x$ ta được tích các ước bằng $M^{d/2}$. Vậy $M^{d/2}=91125=3^6\\cdot 5^3$, nên $M$ chỉ có thừa số nguyên tố $3$ và $5$: đặt $M=3^a5^b$ thì $d=(a+1)(b+1)$ và so sánh số mũ: $\\dfrac{ad}{2}=6$, $\\dfrac{bd}{2}=3$, suy ra $a=2b$ và $bd=6$. Với $b=1$ thì $a=2$, $d=6$, thỏa mãn; $b\\ge 2$ cho $bd\\ge 2\\cdot 15>6$. Vậy $M=3^2\\cdot 5=45$.<br>a) $45$ chia hết cho $3$: <b>Đúng</b>.<br>b) $M=45$ không có chữ số $0$ tận cùng nào, không phải $10$: <b>Sai</b>.",
  "type": "true_false",
  "options": [],
  "propositions": [
   "Ta có $M$ chia hết cho $3$.",
   "Số chữ số $0$ ở tận cùng của $M$ bằng $10$."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false"
  }
 },
 {
  "id": 3,
  "content": "Cho $\\sin^2\\alpha=\\dfrac{16}{25}$. Tính $\\cos^2\\alpha$.",
  "explanation": "Theo hệ thức lượng giác cơ bản $\\sin^2\\alpha+\\cos^2\\alpha=1$ nên $\\cos^2\\alpha=1-\\dfrac{16}{25}=\\dfrac{9}{25}$. Chọn B.",
  "type": "multiple_choice",
  "options": [
   "A. $\\cos^2\\alpha=\\dfrac{16}{25}$.",
   "B. $\\cos^2\\alpha=\\dfrac{9}{25}$.",
   "C. $\\cos^2\\alpha=\\dfrac45$.",
   "D. $\\cos^2\\alpha=\\dfrac35$."
  ],
  "correctAnswer": "B"
 },
 {
  "id": 4,
  "content": "Cho hàm số $y=f(x)$ xác định trên $\\mathbb R\\setminus\\{0;2\\}$, liên tục trên mỗi khoảng xác định và có bảng biến thiên như hình vẽ dưới đây.<br><img src='file/tsa20-cau04.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Đồ thị hàm số $y=f(x)$ có bao nhiêu điểm cực trị?",
  "explanation": "Từ bảng biến thiên: trên $(-\\infty;0)$, $f'$ đổi dấu từ $-$ sang $+$ tại $x=-1$ nên $x=-1$ là điểm cực tiểu; trên $(0;2)$, $f'$ đổi dấu từ $+$ sang $-$ tại $x=1$ nên $x=1$ là điểm cực đại. Hai điểm $x=0$ và $x=2$ không thuộc tập xác định (đồ thị có tiệm cận đứng) nên không phải điểm cực trị. Vậy có $2$ điểm cực trị. Chọn A.",
  "type": "multiple_choice",
  "options": [
   "A. 2.",
   "B. 1.",
   "C. 3.",
   "D. 4."
  ],
  "correctAnswer": "A"
 },
 {
  "id": 5,
  "type": "drag_drop",
  "content": "Biết $4^{x_1}=5,\\ 5^{x_2}=6,\\ 6^{x_3}=7,\\ \\ldots,\\ 63^{x_{60}}=64$, khi đó $x_1\\cdot x_2\\cdot x_3\\cdots x_{60}$ bằng [1].",
  "choices": [
   "$\\dfrac52$",
   "$4$",
   "$\\dfrac32$",
   "$3$"
  ],
  "correctAnswer": [
   "$3$"
  ],
  "explanation": "Từ $4^{x_1}=5$ ta có $x_1=\\log_4 5$; tương tự $x_2=\\log_5 6$, $x_3=\\log_6 7$, ..., $x_{60}=\\log_{63}64$. Nhân lại và đổi về cùng cơ số, các thừa số triệt tiêu liên tiếp: $x_1x_2\\cdots x_{60}=\\log_4 5\\cdot\\log_5 6\\cdots\\log_{63}64=\\log_4 64=3$ (vì $4^3=64$). Kéo thả số <b>3</b> vào ô."
 },
 {
  "id": 6,
  "content": "Có bao nhiêu số tự nhiên có bốn chữ số đôi một khác nhau và số đó chia hết cho $5$?",
  "explanation": "Số chia hết cho $5$ có chữ số tận cùng $0$ hoặc $5$, bốn chữ số đôi một khác nhau.<br>• Tận cùng $0$: chữ số đầu có $9$ cách (khác $0$), hai chữ số giữa có $8\\cdot 7$ cách: $9\\cdot 8\\cdot 7=504$ số.<br>• Tận cùng $5$: chữ số đầu có $8$ cách (khác $0$ và $5$), hai chữ số giữa có $8\\cdot 7$ cách: $8\\cdot 8\\cdot 7=448$ số.<br>Tổng cộng $504+448=952$ số. Chọn C.",
  "type": "multiple_choice",
  "options": [
   "A. 1008.",
   "B. 1620.",
   "C. 952.",
   "D. 1800."
  ],
  "correctAnswer": "C"
 },
 {
  "id": 7,
  "content": "Cho hàm số $y=\\dfrac{x^2}{2x+1}$. Biết rằng $y'=\\dfrac{ax^2+bx}{(2x+1)^2}$, giá trị của $a+b+ab$ bằng",
  "explanation": "$y'=\\dfrac{2x(2x+1)-x^2\\cdot 2}{(2x+1)^2}=\\dfrac{2x^2+2x}{(2x+1)^2}$, nên $a=2$, $b=2$. Vậy $a+b+ab=2+2+4=8$. Chọn C.",
  "type": "multiple_choice",
  "options": [
   "A. 6.",
   "B. 4.",
   "C. 8.",
   "D. 12."
  ],
  "correctAnswer": "C"
 },
 {
  "id": 8,
  "content": "Trong các hàm số sau, hàm số nào có đồ thị đối xứng qua trục tung?",
  "explanation": "Đồ thị đối xứng qua trục tung khi hàm số là hàm chẵn. Trong bốn hàm, chỉ $\\cos x$ là hàm chẵn ($\\cos(-x)=\\cos x$); $\\sin x$, $\\tan x$, $\\cot x$ đều là hàm lẻ. Chọn B.",
  "type": "multiple_choice",
  "options": [
   "A. $y=\\tan x$.",
   "B. $y=\\cos x$.",
   "C. $y=\\cot x$.",
   "D. $y=\\sin x$."
  ],
  "correctAnswer": "B"
 },
 {
  "id": 9,
  "content": "Ba chữ số đầu tiên của $36^{3636}$ là ..........",
  "explanation": "Lấy logarit thập phân: $\\log_{10}\\left(36^{3636}\\right)=3636\\log_{10}36\\approx 5658{,}7159$. Phần thập phân $0{,}7159$ cho phần định trị $10^{0{,}7159}\\approx 5{,}1987$, tức $36^{3636}\\approx 5{,}1987\\times 10^{5658}$. Ba chữ số đầu tiên là <b>519</b>.",
  "type": "fill_blank",
  "options": [],
  "correctAnswer": "519"
 },
 {
  "id": 10,
  "content": "Biết hàm số $y=\\dfrac13x^3-3x+2$ đạt giá trị nhỏ nhất trên $[1;3]$ bằng $m$ tại điểm $x_0$. Giá trị của biểu thức $m+2x_0$ bằng",
  "explanation": "$y'=x^2-3=0\\iff x=\\sqrt3$ trên $[1;3]$ (loại $-\\sqrt3$). So sánh $f(1)=-\\dfrac23$, $f(\\sqrt3)=2-2\\sqrt3\\approx-1{,}46$, $f(3)=2$: giá trị nhỏ nhất $m=2-2\\sqrt3$ đạt tại $x_0=\\sqrt3$. Vậy $m+2x_0=(2-2\\sqrt3)+2\\sqrt3=2$. Chọn D.",
  "type": "multiple_choice",
  "options": [
   "A. $\\dfrac43$.",
   "B. $4-3\\sqrt3$.",
   "C. 8.",
   "D. 2."
  ],
  "correctAnswer": "D"
 },
 {
  "id": 11,
  "content": "Giá trị của giới hạn $\\lim\\limits_{x\\to+\\infty}\\dfrac{(x^2+1)^{2026}+(x^2+1)^{2025}+\\cdots+(x^2+1)^1}{2x^{4052}+2x^{4050}+\\cdots+2x^2}$ bằng",
  "explanation": "Tử số là tổng các lũy thừa của $x^2+1$ tới bậc $2026$, số hạng bậc cao nhất là $(x^2)^{2026}=x^{4052}$; mẫu số có số hạng bậc cao nhất $2x^{4052}$. Chia cả tử và mẫu cho $x^{4052}$ rồi cho $x\\to+\\infty$, mọi số hạng còn lại tiến về $0$, giới hạn bằng $\\dfrac{1}{2}$. Chọn B.",
  "type": "multiple_choice",
  "options": [
   "A. 1.",
   "B. $\\dfrac12$.",
   "C. 2.",
   "D. 2026."
  ],
  "correctAnswer": "B"
 },
 {
  "id": 12,
  "content": "Cho hàm số $f(x)$ có bảng biến thiên như sau<br><img src='file/tsa20-cau12.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Xét $g(x)=f^2(x)-4f(x)$. Số nghiệm thực phân biệt của phương trình $g'(x)=0$ là",
  "explanation": "$g'(x)=2f(x)f'(x)-4f'(x)=2f'(x)\\big(f(x)-2\\big)$. Vậy $g'(x)=0\\iff f'(x)=0$ hoặc $f(x)=2$.<br>• $f'(x)=0$ tại $x=0$ và $x=2$ (bảng biến thiên): $2$ nghiệm.<br>• Đường thẳng $y=2$ cắt đồ thị $f$ tại $3$ điểm: một điểm trên nhánh giảm từ $+\\infty$ xuống $1$ ($x<0$), một điểm trên nhánh tăng từ $1$ lên $5$ ($0\\lt x<2$), một điểm trên nhánh giảm từ $5$ xuống $-\\infty$ ($x>2$).<br>Các nghiệm này khác $0$ và $2$ vì $f(0)=1$, $f(2)=5$. Tổng cộng $2+3=5$ nghiệm thực phân biệt. Chọn C.",
  "type": "multiple_choice",
  "options": [
   "A. 3.",
   "B. 4.",
   "C. 5.",
   "D. 6."
  ],
  "correctAnswer": "C"
 },
 {
  "id": 13,
  "type": "drag_drop",
  "content": "Cho hình chóp cụt tứ giác đều $ABCD.A'B'C'D'$ có cạnh đáy lớn $40$ cm, cạnh đáy nhỏ $15$ cm và cạnh bên $50$ cm.<br><img src='file/tsa20-cau13.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Độ dài đường cao hình chóp cụt đó có thể viết được dưới dạng $\\dfrac{a\\sqrt b}{c}$, với $c$ là số nguyên tố và $b$ có đúng hai ước nguyên tố và $a$ nguyên dương. Giá trị của $a+b+c$ bằng [1].",
  "choices": [
   "41",
   "40",
   "39",
   "38"
  ],
  "correctAnswer": [
   "41"
  ],
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 340 230\" width=\"340\" height=\"230\" style=\"max-width:100%;height:auto\"><polygon points=\"50,195 270,195 310,145 90,145\" fill=\"rgba(37,99,235,.07)\"/><polygon points=\"110,72 230,72 250,47 130,47\" fill=\"rgba(217,119,6,.12)\"/><line x1=\"90\" y1=\"145\" x2=\"310\" y2=\"145\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><line x1=\"50\" y1=\"195\" x2=\"310\" y2=\"145\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><line x1=\"90\" y1=\"145\" x2=\"130\" y2=\"47\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><line x1=\"180\" y1=\"170\" x2=\"180\" y2=\"60\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-dasharray=\"6 4\"/><line x1=\"180\" y1=\"170\" x2=\"270\" y2=\"195\" stroke=\"#059669\" stroke-width=\"2.5\"/><line x1=\"180\" y1=\"60\" x2=\"230\" y2=\"72\" stroke=\"#059669\" stroke-width=\"2.5\"/><line x1=\"50\" y1=\"195\" x2=\"270\" y2=\"195\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><line x1=\"270\" y1=\"195\" x2=\"310\" y2=\"145\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><line x1=\"50\" y1=\"195\" x2=\"110\" y2=\"72\" stroke=\"#d97706\" stroke-width=\"2.5\"/><line x1=\"270\" y1=\"195\" x2=\"230\" y2=\"72\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><line x1=\"310\" y1=\"145\" x2=\"250\" y2=\"47\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><line x1=\"110\" y1=\"72\" x2=\"230\" y2=\"72\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><line x1=\"230\" y1=\"72\" x2=\"250\" y2=\"47\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><line x1=\"250\" y1=\"47\" x2=\"130\" y2=\"47\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><line x1=\"130\" y1=\"47\" x2=\"110\" y2=\"72\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><circle cx=\"180\" cy=\"170\" r=\"3.5\" fill=\"#d97706\"/><circle cx=\"180\" cy=\"60\" r=\"3.5\" fill=\"#d97706\"/><text x=\"36\" y=\"212\" font-size=\"16\" fill=\"#1e3a8a\">B</text><text x=\"272\" y=\"212\" font-size=\"16\" fill=\"#1e3a8a\">C</text><text x=\"314\" y=\"148\" font-size=\"16\" fill=\"#1e3a8a\">D</text><text x=\"74\" y=\"142\" font-size=\"16\" fill=\"#1e3a8a\">A</text><text x=\"92\" y=\"70\" font-size=\"16\" fill=\"#1e3a8a\">B'</text><text x=\"232\" y=\"70\" font-size=\"16\" fill=\"#1e3a8a\">C'</text><text x=\"252\" y=\"44\" font-size=\"16\" fill=\"#1e3a8a\">D'</text><text x=\"122\" y=\"40\" font-size=\"16\" fill=\"#1e3a8a\">A'</text><text x=\"186\" y=\"120\" font-size=\"15\" fill=\"#d97706\">h</text><text x=\"158\" y=\"188\" font-size=\"15\" fill=\"#d97706\">O</text><text x=\"186\" y=\"56\" font-size=\"15\" fill=\"#d97706\">O'</text></svg></div>Gọi $O$, $O'$ là tâm hai đáy, $h=OO'$ là đường cao cần tìm (hình vẽ: $OC$, $O'C'$ là nửa đường chéo hai đáy, cạnh bên $CC'=50$ cm). Nửa đường chéo đáy lớn: $OC=\\dfrac{40\\sqrt2}{2}=20\\sqrt2$; nửa đường chéo đáy nhỏ: $O'C'=\\dfrac{15\\sqrt2}{2}$. Hạ đường vuông góc từ $C'$ xuống $OC$, đoạn nằm ngang chênh lệch là $20\\sqrt2-\\dfrac{15\\sqrt2}{2}=\\dfrac{25\\sqrt2}{2}$. Theo định lí Pythagore với cạnh bên $50$: $h^2=50^2-\\left(\\dfrac{25\\sqrt2}{2}\\right)^2=2500-\\dfrac{625}{2}=\\dfrac{4375}{2}$, nên $h=\\dfrac{25\\sqrt{14}}{2}$. Vậy $a=25$, $b=14$ (có hai ước nguyên tố $2$ và $7$), $c=2$ (nguyên tố), và $a+b+c=25+14+2=41$. Kéo thả số <b>41</b> vào ô."
 },
 {
  "id": 14,
  "content": "Cho hình chóp $S.ABC$ có $SA\\perp(ABC)$. Góc phẳng nhị diện $[B,SA,C]$ là?",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 330 235\" width=\"330\" height=\"235\" style=\"max-width:100%;height:auto\"><polygon points=\"90,195 245,195 285,140\" fill=\"rgba(37,99,235,.08)\"/><polygon points=\"90,42 90,195 245,195\" fill=\"rgba(217,119,6,.08)\"/><line x1=\"90\" y1=\"195\" x2=\"285\" y2=\"140\" stroke=\"#059669\" stroke-width=\"2.5\"/><line x1=\"90\" y1=\"195\" x2=\"245\" y2=\"195\" stroke=\"#059669\" stroke-width=\"2.5\"/><line x1=\"245\" y1=\"195\" x2=\"285\" y2=\"140\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><line x1=\"90\" y1=\"42\" x2=\"245\" y2=\"195\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><line x1=\"90\" y1=\"42\" x2=\"285\" y2=\"140\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><line x1=\"90\" y1=\"42\" x2=\"90\" y2=\"195\" stroke=\"#d97706\" stroke-width=\"3\"/><path d=\"M 128 195 A 38 38 0 0 0 126 185\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><text x=\"78\" y=\"36\" font-size=\"17\" fill=\"#1e3a8a\">S</text><text x=\"74\" y=\"214\" font-size=\"17\" fill=\"#1e3a8a\">A</text><text x=\"248\" y=\"214\" font-size=\"17\" fill=\"#1e3a8a\">B</text><text x=\"290\" y=\"142\" font-size=\"17\" fill=\"#1e3a8a\">C</text><text x=\"136\" y=\"190\" font-size=\"14\" fill=\"#dc2626\">BAC</text></svg></div>Góc phẳng nhị diện $[B,SA,C]$ là góc tạo bởi hai tia lần lượt nằm trong hai mặt phẳng $(SAB)$, $(SAC)$, cùng vuông góc với cạnh $SA$ tại một điểm. Vì $SA\\perp(ABC)$ nên $SA\\perp AB$ và $SA\\perp AC$; hai tia đó chính là $AB$ và $AC$ (hình vẽ). Vậy góc phẳng nhị diện là $\\widehat{BAC}$. Chọn D.",
  "type": "multiple_choice",
  "options": [
   "A. $\\widehat{SCA}$.",
   "B. $\\widehat{SBA}$.",
   "C. $\\widehat{CSB}$.",
   "D. $\\widehat{BAC}$."
  ],
  "correctAnswer": "D"
 },
 {
  "id": 15,
  "content": "Gọi $S$ là tập hợp tất cả các số tự nhiên có $6$ chữ số phân biệt được lập từ các số $1,2,3,4,5,6,7,8,9$. Chọn ngẫu nhiên một số từ $S$. Xác suất chọn được số chỉ chứa $3$ chữ số lẻ là",
  "explanation": "Trong các chữ số $1,\\dots,9$ có $5$ chữ số lẻ và $4$ chữ số chẵn. Số có $6$ chữ số phân biệt chứa đúng $3$ chữ số lẻ thì chứa đúng $3$ chữ số chẵn: chọn $3$ lẻ có $\\binom{5}{3}=10$ cách, chọn $3$ chẵn có $\\binom{4}{3}=4$ cách, rồi hoán vị $6$ chữ số có $6!$ cách. Tổng số phần tử của $S$ là $\\binom{9}{6}\\cdot 6!$. Xác suất $P=\\dfrac{10\\cdot 4}{\\binom{9}{6}}=\\dfrac{40}{84}=\\dfrac{10}{21}$. Chọn A.",
  "type": "multiple_choice",
  "options": [
   "A. $P=\\dfrac{10}{21}$.",
   "B. $P=\\dfrac{23}{42}$.",
   "C. $P=\\dfrac{16}{42}$.",
   "D. $P=\\dfrac{16}{21}$."
  ],
  "correctAnswer": "A"
 },
 {
  "id": 16,
  "content": "Với các số thực dương $x,y$. Ta có $8^x,\\ 4^4,\\ 2$ theo thứ tự lập thành một cấp số nhân và các số $\\log_2 45,\\ \\log_2 y,\\ \\log_2 x$ theo thứ tự lập thành cấp số cộng. Khi đó $y$ bằng",
  "explanation": "Ba số $8^x$, $4^4$, $2$ lập thành cấp số nhân nên $(4^4)^2=8^x\\cdot 2$, tức $2^{16}=2^{3x+1}$, suy ra $3x+1=16$, $x=5$. Ba số $\\log_2 45$, $\\log_2 y$, $\\log_2 x$ lập thành cấp số cộng nên $2\\log_2 y=\\log_2 45+\\log_2 5=\\log_2 225$, tức $y^2=225$. Vì $y>0$ nên $y=15$. Chọn B.",
  "type": "multiple_choice",
  "options": [
   "A. $\\sqrt{105}$.",
   "B. 15.",
   "C. 105.",
   "D. 225."
  ],
  "correctAnswer": "B"
 },
 {
  "id": 17,
  "content": "Số đường thẳng cắt hypebol $y=\\dfrac{3x-1}{x+2}$ tại hai điểm phân biệt mà cả hai điểm đó đều có tọa độ nguyên là ..........",
  "explanation": "Viết $y=\\dfrac{3x-1}{x+2}=3-\\dfrac{7}{x+2}$. Điểm có tọa độ nguyên khi $x+2$ là ước của $7$, tức $x+2\\in\\{\\pm1;\\pm7\\}$, cho $4$ điểm: $(-1;-4)$, $(-3;10)$, $(5;2)$, $(-9;4)$. Mỗi cặp hai điểm xác định một đường thẳng, và không có ba điểm nào thẳng hàng (kiểm tra hệ số góc các cặp đều khác nhau theo từng điểm), nên số đường thẳng là $\\binom{4}{2}=$ <b>6</b>.",
  "type": "fill_blank",
  "options": [],
  "correctAnswer": "6"
 },
 {
  "id": 18,
  "content": "Cho hàm số $y=\\dfrac{2}{x^2+2mx-2m+3}$, với $m$ là tham số, có đồ thị $(C)$. Xét tính đúng/sai của các mệnh đề sau:",
  "explanation": "a) Khi $x\\to\\pm\\infty$, $y=\\dfrac{2}{x^2+2mx-2m+3}\\to 0$ nên $(C)$ có đúng $1$ đường tiệm cận ngang $y=0$: <b>Đúng</b>.<br>b) Để $(C)$ có đúng $1$ đường tiệm cận (chính là tiệm cận ngang) thì không được có tiệm cận đứng, tức mẫu số $x^2+2mx-2m+3$ vô nghiệm: $\\Delta'=m^2+2m-3=(m+3)(m-1)<0\\iff -3\\lt m<1$. Không có giá trị nguyên dương nào của $m$ thỏa mãn, chứ không phải $3$ giá trị: <b>Sai</b>.",
  "type": "true_false",
  "options": [],
  "propositions": [
   "$(C)$ có $1$ đường tiệm cận ngang.",
   "Có $3$ giá trị nguyên dương của $m$ để $(C)$ có đúng $1$ đường tiệm cận."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false"
  }
 },
 {
  "id": 19,
  "content": "Trong không gian $Oxyz$, cho điểm $M(-2;3;-1)$, $N(-1;2;3)$ và $P(2;-1;1)$. Phương trình đường thẳng $d$ đi qua $M$ và song song với $NP$ là",
  "explanation": "Đường thẳng $d$ song song với $NP$ nên nhận $\\overrightarrow{NP}=(3;-3;-2)$ làm vectơ chỉ phương, và đi qua $M(-2;3;-1)$. Phương trình tham số: $\\begin{cases}x=-2+3t\\\\y=3-3t\\\\z=-1-2t\\end{cases}$. Chọn C.",
  "type": "multiple_choice",
  "options": [
   "A. $\\begin{cases}x=3-2t\\\\y=-3+3t\\\\z=-2-t\\end{cases}$",
   "B. $\\begin{cases}x=2+3t\\\\y=-1-3t\\\\z=1-2t\\end{cases}$",
   "C. $\\begin{cases}x=-2+3t\\\\y=3-3t\\\\z=-1-2t\\end{cases}$",
   "D. $\\begin{cases}x=-1+3t\\\\y=2-3t\\\\z=3-2t\\end{cases}$"
  ],
  "correctAnswer": "C"
 },
 {
  "id": 20,
  "content": "Trong không gian $Oxyz$ cho các điểm $A(2;0;0)$; $B(0;3;0)$; $C(0;0;1)$; $M(2;1;2)$. Khoảng cách từ $M$ đến mặt phẳng $(ABC)$ là",
  "explanation": "Mặt phẳng $(ABC)$ có phương trình đoạn chắn $\\dfrac{x}{2}+\\dfrac{y}{3}+\\dfrac{z}{1}=1$, tức $3x+2y+6z-6=0$. Khoảng cách từ $M(2;1;2)$: $d=\\dfrac{|3\\cdot2+2\\cdot1+6\\cdot2-6|}{\\sqrt{3^2+2^2+6^2}}=\\dfrac{14}{7}=2$. Chọn D.",
  "type": "multiple_choice",
  "options": [
   "A. $\\dfrac{15}{7}$.",
   "B. $\\dfrac{13}{7}$.",
   "C. 3.",
   "D. 2."
  ],
  "correctAnswer": "D"
 },
 {
  "id": 21,
  "type": "drag_drop",
  "content": "Từ các số $2,3,4,5,6$ có thể lập được [1] số tự nhiên bé hơn $500$. (Các chữ số có thể lặp lại.)",
  "choices": [
   "60",
   "105",
   "75",
   "120"
  ],
  "correctAnswer": [
   "105"
  ],
  "explanation": "Các chữ số lấy từ $\\{2,3,4,5,6\\}$, được lặp lại, số bé hơn $500$:<br>• Số có $1$ chữ số: $5$ số; số có $2$ chữ số: $5\\cdot5=25$ số.<br>• Số có $3$ chữ số bé hơn $500$: chữ số hàng trăm thuộc $\\{2,3,4\\}$ ($3$ cách), hai chữ số còn lại mỗi vị trí $5$ cách: $3\\cdot5\\cdot5=75$ số.<br>Tổng cộng $5+25+75=105$ số. Kéo thả số <b>105</b> vào ô."
 },
 {
  "id": 22,
  "content": "Phần không tô đậm trong hình vẽ dưới đây (không chứa biên), biểu diễn tập nghiệm của hệ bất phương trình nào trong các hệ bất phương trình sau?<br><img src='file/tsa20-cau22.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>",
  "explanation": "Hai đường biên là đường thẳng $y=x$ (qua gốc tọa độ) và đường thẳng qua $(1;1)$, $(0;-1)$ có phương trình $y=2x-1$. Phần không tô đậm là miền nằm phía dưới đường $y=x$ và phía dưới đường $y=2x-1$ (kiểm tra bằng điểm thử, chẳng hạn $(2;1)$ thuộc miền), tức $x-y>0$ và $2x-y>1$. Biên không thuộc miền (điểm rỗng tại $(1;1)$, $(0;-1)$) nên dùng dấu bất đẳng thức nghiêm ngặt. Chọn B.",
  "type": "multiple_choice",
  "options": [
   "A. $\\begin{cases}x-y<0\\\\2x-y<1\\end{cases}$",
   "B. $\\begin{cases}x-y>0\\\\2x-y>1\\end{cases}$",
   "C. $\\begin{cases}x-y\\geqslant0\\\\2x-y\\geqslant1\\end{cases}$",
   "D. $\\begin{cases}x-y<0\\\\2x-y>1\\end{cases}$"
  ],
  "correctAnswer": "B"
 },
 {
  "id": 23,
  "content": "Một nhóm gồm $10$ học sinh trong đó có An và Bình, đứng ngẫu nhiên thành một hàng. Xác suất để An và Bình đứng cạnh nhau là",
  "explanation": "Coi An và Bình như một khối: có $9!$ cách xếp khối này cùng $8$ bạn còn lại, và trong khối có $2$ thứ tự. Tổng số cách xếp $10$ học sinh là $10!$. Xác suất $P=\\dfrac{2\\cdot 9!}{10!}=\\dfrac{2}{10}=\\dfrac15$. Chọn B.",
  "type": "multiple_choice",
  "options": [
   "A. $\\dfrac14$.",
   "B. $\\dfrac15$.",
   "C. $\\dfrac25$.",
   "D. $\\dfrac1{10}$."
  ],
  "correctAnswer": "B"
 },
 {
  "id": 24,
  "content": "Hằng ngày mực nước của con kênh lên xuống theo thủy triều. Độ sâu $h$ (mét) của mực nước trong kênh được tính tại thời điểm $t$ (giờ) trong một ngày bởi công thức $h=4\\cos\\left(\\dfrac{\\pi t}{9}+\\dfrac{\\pi}{3}\\right)+14$. Mực nước của kênh cao nhất khi",
  "explanation": "$h$ lớn nhất khi $\\cos\\left(\\dfrac{\\pi t}{9}+\\dfrac{\\pi}{3}\\right)=1$, tức $\\dfrac{\\pi t}{9}+\\dfrac{\\pi}{3}=2k\\pi$, hay $t=18k-3$. Trong một ngày $0\\le t\\le 24$ chỉ có $k=1$ cho $t=15$ giờ. Chọn D.",
  "type": "multiple_choice",
  "options": [
   "A. $t=14$ (giờ).",
   "B. $t=12$ (giờ).",
   "C. $t=13$ (giờ).",
   "D. $t=15$ (giờ)."
  ],
  "correctAnswer": "D"
 },
 {
  "id": 25,
  "content": "Xét phương trình $\\sin 2x\\cos x=\\sin 7x\\cos 4x$ (1). Xét tính đúng/sai của các mệnh đề sau:",
  "explanation": "Dùng công thức tích thành tổng: $\\sin2x\\cos x=\\tfrac12(\\sin3x+\\sin x)$ và $\\sin7x\\cos4x=\\tfrac12(\\sin11x+\\sin3x)$. Phương trình (1) tương đương $\\sin x=\\sin11x$, tức $11x=x+2k\\pi$ hoặc $11x=\\pi-x+2k\\pi$, cho hai họ nghiệm $x=\\dfrac{k\\pi}{5}$ và $x=\\dfrac{\\pi}{12}+\\dfrac{k\\pi}{6}$ ($k\\in\\mathbb Z$); hai họ không trùng nhau (nếu bằng nhau thì $12k=5+10m$, vô lí vì vế trái chẵn, vế phải lẻ).<br>a) Trên $[-\\pi;3\\pi]$: họ thứ nhất có $k=-5,\\dots,15$ ($21$ nghiệm), tổng bằng $\\dfrac{\\pi}{5}\\cdot\\dfrac{(-5+15)\\cdot21}{2}=21\\pi$; họ thứ hai có $k=-6,\\dots,17$ ($24$ nghiệm), tổng bằng $24\\cdot\\dfrac{\\pi}{12}+\\dfrac{\\pi}{6}\\cdot\\dfrac{(-6+17)\\cdot24}{2}=2\\pi+22\\pi=24\\pi$. Tổng tất cả $21\\pi+24\\pi=45\\pi$: <b>Đúng</b>.<br>b) Họ $x=\\dfrac{k\\pi}{5}$ cho $10$ điểm trên đường tròn lượng giác, họ $x=\\dfrac{\\pi}{12}+\\dfrac{k\\pi}{6}$ cho $12$ điểm, hai họ rời nhau nên có $10+12=22$ điểm: <b>Đúng</b>.",
  "type": "true_false",
  "options": [],
  "propositions": [
   "Tổng các nghiệm của (1) trên $[-\\pi;3\\pi]$ là $45\\pi$.",
   "Có $22$ điểm biểu diễn họ nghiệm của (1) trên đường tròn lượng giác."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "true"
  }
 },
 {
  "id": 26,
  "content": "Cho đa giác đều $P$ gồm $16$ đỉnh. Chọn ngẫu nhiên một tam giác có ba đỉnh là đỉnh của $P$. Tính xác suất để tam giác chọn được là tam giác vuông.",
  "explanation": "Tam giác nội tiếp đường tròn là tam giác vuông khi và chỉ khi một cạnh của nó là đường kính. Đa giác đều $16$ đỉnh có $8$ cặp đỉnh đối xứng qua tâm (tức $8$ đường kính); với mỗi đường kính, đỉnh thứ ba chọn tùy ý trong $14$ đỉnh còn lại, được $8\\cdot14=112$ tam giác vuông (mỗi tam giác vuông chỉ có một cạnh huyền nên không đếm trùng). Tổng số tam giác là $\\binom{16}{3}=560$. Xác suất $P=\\dfrac{112}{560}=\\dfrac15$. Chọn C.",
  "type": "multiple_choice",
  "options": [
   "A. $\\dfrac{3}{14}$.",
   "B. $\\dfrac67$.",
   "C. $\\dfrac15$.",
   "D. $\\dfrac23$."
  ],
  "correctAnswer": "C"
 },
 {
  "id": 27,
  "content": "Chữ số tận cùng của $(2!+2)(3!+3)(4!+2)(5!+3)\\cdots(2025!+3)(2026!+2)$ là ..........",
  "explanation": "Xét chữ số tận cùng. Ba thừa số đầu: $(2!+2)(3!+3)(4!+2)=4\\cdot9\\cdot26$ tận cùng bằng $6$. Từ $5!$ trở đi, $n!$ tận cùng bằng $0$ nên thừa số $(n!+3)$ với $n$ lẻ tận cùng bằng $3$, thừa số $(n!+2)$ với $n$ chẵn tận cùng bằng $2$; mỗi cặp liên tiếp $(5!+3)(6!+2)$, $(7!+3)(8!+2)$, ... tận cùng bằng $3\\cdot2=6$. Tích của các số đều tận cùng bằng $6$ vẫn tận cùng bằng $6$. Vậy chữ số tận cùng là <b>6</b>.",
  "type": "fill_blank",
  "options": [],
  "correctAnswer": "6"
 },
 {
  "id": 28,
  "content": "Cho hai hàm số $y=f(x)$, $y=g(x)$ có đạo hàm và liên tục trên $[0;2]$ và $\\int_0^2 g(x)f'(x)\\,\\mathrm dx=2$, $\\int_0^2 g'(x)f(x)\\,\\mathrm dx=3$. Tính tích phân $I=\\int_0^2 [g(x)f(x)]'\\,\\mathrm dx$.",
  "explanation": "Theo quy tắc đạo hàm của tích, $[g(x)f(x)]'=g(x)f'(x)+g'(x)f(x)$. Do đó $I=\\int_0^2 g(x)f'(x)\\,dx+\\int_0^2 g'(x)f(x)\\,dx=2+3=5$. Chọn C.",
  "type": "multiple_choice",
  "options": [
   "A. $I=1$.",
   "B. $I=6$.",
   "C. $I=5$.",
   "D. $I=-1$."
  ],
  "correctAnswer": "C"
 },
 {
  "id": 29,
  "content": "Giả sử $a_n$ là số dư khi chia $7^n$ cho $11$. Giá trị của $a_1+a_2+a_3+\\cdots+a_{2026}$ là ..........",
  "explanation": "Tính $7^n\\bmod 11$ theo chu kì: $7,5,2,3,10,4,6,9,8,1$ rồi lặp lại (chu kì $10$), tổng một chu kì bằng $55$. Vì $2026=202\\cdot10+6$ nên $a_1+\\cdots+a_{2026}=202\\cdot55+(7+5+2+3+10+4)=11110+31=$ <b>11141</b>.",
  "type": "fill_blank",
  "options": [],
  "correctAnswer": "11141"
 },
 {
  "id": 30,
  "content": "Cho hàm số $f(x)=1$, $g(x)=|x|$. Xét tính đúng/sai của các mệnh đề sau:",
  "explanation": "a) $|x|=1\\iff x=\\pm1$ nên hai đồ thị cắt nhau tại hai điểm $(-1;1)$ và $(1;1)$: <b>Đúng</b>.<br>b) Trên $[0;1]$, $\\min\\{1;x\\}=x$; trên $[1;2]$, $\\min\\{1;x\\}=1$. Vậy $I=\\int_0^1 x\\,dx+\\int_1^2 1\\,dx=\\dfrac12+1=\\dfrac32\\ne2$: <b>Sai</b>.",
  "type": "true_false",
  "options": [],
  "propositions": [
   "Hai đồ thị của hai hàm số đã cho cắt nhau tại $2$ điểm phân biệt.",
   "Giá trị $I=\\int_0^2\\min\\{f(x);g(x)\\}\\,\\mathrm dx$ bằng $2$."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false"
  }
 },
 {
  "id": 31,
  "content": "Giỏ $A$ chứa $2$ bi trắng và $3$ bi đen; giỏ $B$ chứa $1$ bi trắng và $3$ bi đen. Chọn ngẫu nhiên một trong hai giỏ rồi lấy ngẫu nhiên một viên bi từ giỏ đó. Biết rằng viên bi lấy ra là bi trắng. Xác suất để giỏ được chọn là giỏ $A$ bằng bao nhiêu?",
  "explanation": "Dùng công thức Bayes. Xác suất lấy được bi trắng nếu chọn giỏ $A$ là $\\dfrac25$, nếu chọn giỏ $B$ là $\\dfrac14$; hai giỏ được chọn với xác suất $\\dfrac12$ như nhau. Vậy xác suất giỏ đã chọn là $A$ khi biết bi trắng bằng $\\dfrac{\\frac12\\cdot\\frac25}{\\frac12\\cdot\\frac25+\\frac12\\cdot\\frac14}=\\dfrac{2/5}{2/5+1/4}=\\dfrac{8}{13}$. Chọn D.",
  "type": "multiple_choice",
  "options": [
   "A. $\\dfrac12$.",
   "B. $\\dfrac{5}{13}$.",
   "C. $\\dfrac{7}{13}$.",
   "D. $\\dfrac{8}{13}$."
  ],
  "correctAnswer": "D"
 },
 {
  "id": 32,
  "content": "Cho lưới ô vuông có kích thước $5\\times5$ như hình vẽ.<br><img src='file/tsa20-cau32.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Có tất cả .......... hình vuông trong lưới này.",
  "explanation": "Hình vuông có các cạnh nằm trên lưới: cạnh dài $k$ ô ($k=1,\\dots,5$) có $(6-k)^2$ vị trí. Tổng số hình vuông: $5^2+4^2+3^2+2^2+1^2=25+16+9+4+1=$ <b>55</b>.",
  "type": "fill_blank",
  "options": [],
  "correctAnswer": "55"
 },
 {
  "id": 33,
  "content": "Cho một lưới các hình tròn được đánh số theo quy luật như ở hình vẽ bên. Ta kí hiệu $A_1,A_2,A_3,\\ldots,A_n,\\ldots$ là các ma trận (ma trận là một bảng gồm $m\\times n$ số thực được viết thành $m$ hàng và $n$ cột) biểu diễn các phần tử của lưới. Ví dụ $A_1=\\begin{pmatrix}1&2\\\\4&8\\end{pmatrix}$, $A_2=\\begin{pmatrix}3&7\\\\9&13\\end{pmatrix}$, $A_3=\\begin{pmatrix}8&12\\\\14&18\\end{pmatrix}$. Gọi $S_n$ là tổng các phần tử của $A_n$. Xét tính đúng/sai của các mệnh đề sau:<br><img src='file/tsa20-cau33.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>",
  "explanation": "Quan sát lưới: dọc theo mỗi hàng, số sau hơn số trước $2$ đơn vị; dọc theo mỗi cột, số dưới hơn số trên $3$ đơn vị (trừ hàng trên cùng). Các ma trận $A_n$ với $n\\ge2$ là các khối $2\\times2$ mà bốn phần tử cách nhau hai hàng, hai cột, và $A_{n+1}$ thu được từ $A_n$ bằng cách dịch khối đi một hàng xuống và một cột sang phải, nên mỗi phần tử tăng $2+3=5$ và $S_{n+1}=S_n+4\\cdot5=S_n+20$. Với $S_2=3+7+9+13=32$ ta có $S_n=32+20(n-2)=20n-8$ với $n\\ge2$ (kiểm tra: $S_3=52=8+12+14+18$).<br>a) $S_{3618}=20\\cdot3618-8=72352=4\\cdot18088$, chia hết cho $4$: <b>Đúng</b>.<br>b) $S_{36}=20\\cdot36-8=712\\ne5200$: <b>Sai</b>.",
  "type": "true_false",
  "options": [],
  "propositions": [
   "Ta có $S_{3618}$ chia hết cho $4$.",
   "Ta có $S_{36}=5200$."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false"
  }
 },
 {
  "id": 34,
  "content": "Số cách sắp xếp bốn chữ số $3$ và hai chữ số $5$ để tạo thành một số có $6$ chữ số chia hết cho $11$ là ..........",
  "explanation": "Số có $6$ chữ số gồm bốn chữ số $3$ và hai chữ số $5$. Gọi $k$ là số chữ số $5$ nằm ở các vị trí lẻ (vị trí $1,3,5$). Hiệu (tổng các chữ số ở vị trí lẻ) $-$ (tổng các chữ số ở vị trí chẵn) bằng: vị trí lẻ chứa $k$ số $5$ và $3-k$ số $3$, tổng $9+2k$; vị trí chẵn chứa $2-k$ số $5$ và $1+k$ số $3$, tổng $13-2k$. Hiệu bằng $4k-4$. Số chia hết cho $11$ khi hiệu này chia hết cho $11$, tức $k=1$. Khi đó chọn vị trí cho chữ số $5$ ở hàng lẻ: $3$ cách; chọn vị trí cho chữ số $5$ còn lại ở hàng chẵn: $3$ cách; các vị trí còn lại điền số $3$. Có $3\\cdot3=$ <b>9</b> số.",
  "type": "fill_blank",
  "options": [],
  "correctAnswer": "9"
 },
 {
  "id": 35,
  "content": "Trong không gian $Oxyz$, cho các điểm $A(0;0;-2)$, $B(4;0;0)$. Mặt cầu $(S)$ có bán kính nhỏ nhất, đi qua $O,A,B$ có tâm là",
  "explanation": "Tam giác $OAB$ vuông tại $O$ ($OA$ nằm trên trục $Oz$, $OB$ trên trục $Ox$) nên $AB$ là cạnh huyền, $AB=\\sqrt{4^2+2^2}=2\\sqrt5$. Mọi mặt cầu qua $A,B$ có bán kính ít nhất $\\dfrac{AB}{2}=\\sqrt5$, dấu bằng khi tâm là trung điểm của $AB$. Trung điểm của $AB$ là $I(2;0;-1)$, và $IO=\\sqrt{2^2+1^2}=\\sqrt5$ nên mặt cầu tâm $I$ bán kính $\\sqrt5$ cũng đi qua $O$. Vậy tâm cần tìm là $I(2;0;-1)$. Chọn D.",
  "type": "multiple_choice",
  "options": [
   "A. $I(2;0;0)$.",
   "B. $I\\left(\\dfrac43;0;-\\dfrac23\\right)$.",
   "C. $I(0;0;-1)$.",
   "D. $I(2;0;-1)$."
  ],
  "correctAnswer": "D"
 },
 {
  "id": 36,
  "type": "drag_drop",
  "content": "Số hạng thứ $2026$ của dãy $1,1,3,1,3,5,1,3,5,7,1,3,5,7,9,1,3,5,7,9,11,\\ldots$ là [1].",
  "choices": [
   "15",
   "9",
   "19",
   "11"
  ],
  "correctAnswer": [
   "19"
  ],
  "explanation": "Dãy được chia thành các khối: khối $1$: $1$; khối $2$: $1,3$; khối $3$: $1,3,5$; ... khối $k$ gồm $1,3,\\dots,2k-1$ ($k$ số hạng). Tổng số số hạng của $63$ khối đầu là $\\dfrac{63\\cdot64}{2}=2016$, của $64$ khối đầu là $\\dfrac{64\\cdot65}{2}=2080>2026$. Vậy số hạng thứ $2026$ nằm ở khối $64$, là số hạng thứ $2026-2016=10$ trong khối, có giá trị $2\\cdot10-1=19$. Kéo thả số <b>19</b> vào ô."
 },
 {
  "id": 37,
  "content": "Cho một mạng lưới được nối với nhau tạo thành dạng các hình vuông như hình bên phải.<br><img src='file/tsa20-cau37.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Số đường đi ngắn nhất từ $A$ đến $B$ là ..........",
  "explanation": "Đường đi ngắn nhất từ $A$ (góc trên-trái) đến $B$ (góc dưới-phải) gồm $5$ bước sang phải và $5$ bước xuống, tổng $10$ bước, và chỉ đi dọc các cạnh của lưới. Đếm số cách tới mỗi nút lưới bằng quy hoạch động (số cách tới một nút bằng tổng số cách tới nút bên trái và nút phía trên, nếu cạnh tương ứng tồn tại). Hàng trên cùng và cột trái nhất của phần lưới đều có $1$ cách; hàng thứ hai có $1,2,3,4,5,6$ cách. Từ hàng thứ ba, lưới chỉ còn ở phía phải: các nút ở cột thứ tư, thứ năm, thứ sáu có số cách lần lượt là $4,9,15$; xuống hàng tiếp theo cột thứ năm, thứ sáu có $9,24$; hàng tiếp theo $9,33$; hàng cuối $9$ và tại $B$ là $9+33=$ <b>42</b> đường đi ngắn nhất.",
  "type": "fill_blank",
  "options": [],
  "correctAnswer": "42"
 },
 {
  "id": 38,
  "content": "Cho tập $S=\\{3,4,5,6,7,8,9,0\\}$. Một số nguyên có $8$ chữ số phân biệt, các chữ số lấy từ tập $S$ có dạng $\\overline{ABCDEFGH}$. Biết rằng $\\overline{1ABC2}$ chia hết cho $\\overline{D}$ và thương của phép chia này là $\\overline{EFGH}$. Khi đó $\\overline{EFGH}$ bằng ..........",
  "explanation": "Các chữ số $A,\\dots,H$ phân biệt, lấy từ $\\{0,3,4,5,6,7,8,9\\}$ và $\\overline{1ABC2}=D\\cdot\\overline{EFGH}$. Vì $\\overline{1ABC2}<20000$ và $\\overline{EFGH}\\ge3000$ nên $D\\le6$; $D\\ne0$. Xét chữ số tận cùng: $D\\cdot H$ tận cùng bằng $2$.<br>• $D=5$: $5H$ tận cùng $0$ hoặc $5$, loại.<br>• $D=6$: $H=7$ và $\\overline{EFGH}\\le3332$ nên $E=3$, $F=0$; thử $G\\in\\{4,5,8,9\\}$: $3047\\cdot6=18282$, $3057\\cdot6=18342$, $3087\\cdot6=18522$, $3097\\cdot6=18582$, đều có chữ số trùng hoặc chứa $1,2$ ở vị trí $A,B,C$, loại.<br>• $D=4$: $H\\in\\{3,8\\}$ và $E=3$ (vì $\\overline{EFGH}\\le4998$, $E\\ne4$), nên $H=8$. $\\overline{3FG8}\\cdot4=12032+400F+40G$: $F=0$ cho $A=2\\notin$ tập; $F\\in\\{5,6,7\\}$ cho $A=4=D$; $F=9$ cho các tích $15632,15832,15872,15912$ (với $G=0,5,6,7$) đều vi phạm tính phân biệt hoặc chứa chữ số $1,2$. Loại.<br>• $D=3$: $H=4$, $E\\in\\{5,6\\}$. Nếu $E=6$ thì $\\overline{6FG4}\\cdot3=18012+300F+30G$ với $F\\in\\{0,5\\}$ ($F\\ge7$ cho tích vượt $19992$), thử các $G$ còn lại đều vi phạm. Nếu $E=5$ thì cần tích $\\ge16000$ (tránh $A=5=E$) nên $F\\in\\{6,7,8,9\\}$; thử lần lượt, chỉ $F=6$, $G=9$ thỏa mãn: $5694\\cdot3=17082$, tức $A=7,B=0,C=8$, tám chữ số $7,0,8,3,5,6,9,4$ phân biệt và thuộc tập đã cho.<br>Vậy $\\overline{EFGH}=$ <b>5694</b>.",
  "type": "fill_blank",
  "options": [],
  "correctAnswer": "5694"
 },
 {
  "id": 39,
  "content": "Thầy Đức có làm một bài tập để cho con trai của mình tập tô, thầy chuẩn bị một tờ giấy gồm các ô vuông nhỏ có viết rải rác các số $1$ và $2$, quan sát hình bên phải. Thầy yêu cầu con trai của mình vẽ một đường bao một nét dọc theo các cạnh của các ô vuông nhỏ sao cho tất cả các số $1$ nằm bên trong đường bao và tất cả các số $2$ nằm bên ngoài đường bao. Tuy nhiên, đường bao không được chạm hoặc dính vào chính nó trên đường đi. Hình dưới đây mô tả $2$ cách vẽ thỏa mãn.<br><img src='file/tsa20-cau39.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Khi đó số cách mà con trai thầy Đức có thể vẽ là ..........",
  "explanation": "Đường bao chia các ô thành phần trong (chứa mọi ô $1$, không chứa ô $2$) và phần ngoài; các ô trống có thể ở trong hoặc ngoài, nhưng phần trong phải là một miền liên thông theo cạnh, phần ngoài cũng vậy, và đường bao không tự chạm (không có đỉnh nào mà hai ô trong nằm chéo nhau). Sáu ô trống: góc trên-trái, góc trên-phải, ô giữa hàng hai, ô cuối hàng hai, ô thứ hai hàng cuối, góc dưới-phải.<br>• Ô trống góc dưới-phải kề cạnh với hai ô $2$ nên nếu nằm trong sẽ bị cô lập (chỉ chạm phần trong tại một điểm) — bắt buộc nằm ngoài.<br>• Ô trống góc trên-phải kề cạnh với một ô $2$ và ô trống cuối hàng hai; nếu nó nằm trong mà ô dưới nó nằm ngoài thì nó bị cô lập — vậy hoặc cả hai cùng ngoài, hoặc ô dưới trong (ô trên tùy ý): $3$ khả năng cho cặp này.<br>• Ba ô trống còn lại (góc trên-trái, giữa hàng hai, thứ hai hàng cuối) mỗi ô đều kề cạnh với vùng các ô $1$: mỗi ô có $2$ khả năng trong/ngoài.<br>• Tuy nhiên, nếu cả ba ô góc trên-trái, góc trên-phải và cuối hàng hai cùng nằm trong thì hai ô $2$ ở hàng trên bị phần trong bao kín, tách khỏi phần ngoài (mọi lối ra đều bị chặn bởi phần trong hoặc ô giữa hàng hai), nên các trường hợp này không vẽ được: có $4$ trường hợp như vậy (ô giữa hàng hai và ô thứ hai hàng cuối tùy ý). Các trường hợp còn lại đều vẽ được, phần trong và phần ngoài liên thông, đường bao không tự chạm.<br>Tổng số cách vẽ: $3\\cdot2^3-4=24-4=$ <b>20</b>.",
  "type": "fill_blank",
  "options": [],
  "correctAnswer": "20"
 },
 {
  "id": 40,
  "content": "Số cách chọn ra $3$ phần tử từ $\\{10^1+1,10^2+1,10^3+1,10^4+1,10^5+1,10^6+1,10^7+1\\}$ sao cho tích của $3$ số được chọn chỉ chứa các chữ số $0$ và $1$ là ..........",
  "explanation": "Chọn ba số $10^a+1<10^b+1<10^c+1$ với $1\\le a\\lt b\\lt c\\le7$. Tích bằng $10^{a+b+c}+10^{a+b}+10^{a+c}+10^{b+c}+10^a+10^b+10^c+1$, là tổng của $8$ lũy thừa của $10$ với các số mũ $0,a,b,c,a+b,a+c,b+c,a+b+c$. Tích chỉ chứa các chữ số $0$ và $1$ khi và chỉ khi $8$ số mũ này đôi một khác nhau (nếu hai số mũ trùng nhau, chữ số tại vị trí đó ít nhất bằng $2$). Trong các số mũ, sự trùng nhau duy nhất có thể xảy ra là $a+b=c$ (các cặp còn lại luôn có thứ tự nghiêm ngặt). Vậy điều kiện là $c\\ne a+b$. Tổng số cách chọn là $\\binom{7}{3}=35$; số bộ $(a,b,c)$ với $a\\lt b$, $a+b=c\\le7$ là $9$ bộ: $(1,2,3),(1,3,4),(1,4,5),(1,5,6),(1,6,7),(2,3,5),(2,4,6),(2,5,7),(3,4,7)$. Số cách thỏa mãn: $35-9=$ <b>26</b>.",
  "type": "fill_blank",
  "options": [],
  "correctAnswer": "26"
 }
];
