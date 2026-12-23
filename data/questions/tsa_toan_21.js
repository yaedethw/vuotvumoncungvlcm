// Đề TSA Tư duy Toán học 21 — soạn mới bởi VLCM (chưa đưa lên web)
(window.allExamsData = window.allExamsData || {})["tsa_toan_21"] = 
[
 {
  "id": 21001,
  "content": "Một drone giao hàng bay theo độ cao $h(t)=-2t^2+12t+5$ (mét) sau $t$ giây kể từ lúc cất cánh. Vận tốc tức thời của drone tại thời điểm $t=2$ giây bằng bao nhiêu?",
  "type": "multiple_choice",
  "options": [
   "A. $2$ m/s.",
   "B. $4$ m/s.",
   "C. $6$ m/s.",
   "D. $8$ m/s."
  ],
  "correctAnswer": "B",
  "explanation": "Vận tốc tức thời là đạo hàm của độ cao theo thời gian: $h'(t)=-4t+12$. Tại $t=2$: $h'(2)=-8+12=4$ m/s. Chọn B."
 },
 {
  "id": 21002,
  "content": "Nghiệm của phương trình $3^{x+1}+3^{x-1}=30$ là",
  "type": "multiple_choice",
  "options": [
   "A. $x=2$.",
   "B. $x=3$.",
   "C. $x=\\log_3 30$.",
   "D. $x=1$."
  ],
  "correctAnswer": "A",
  "explanation": "Viết lại vế trái: $3^{x+1}+3^{x-1}=3^x\\left(3+\\dfrac13\\right)=\\dfrac{10}{3}\\cdot 3^x$. Phương trình trở thành $\\dfrac{10}{3}\\cdot 3^x=30$, tức $3^x=9=3^2$, nên $x=2$. Chọn A."
 },
 {
  "id": 21003,
  "content": "Cho hàm số $y=x^4-2(m-1)x^2+m$ với $m$ là tham số thực. Biết đồ thị hàm số có ba điểm cực trị tạo thành một tam giác vuông. Giá trị của $m$ bằng",
  "type": "multiple_choice",
  "options": [
   "A. $m=0$.",
   "B. $m=2$.",
   "C. $m=3$.",
   "D. $m=\\dfrac32$."
  ],
  "correctAnswer": "B",
  "explanation": "$y'=4x^3-4(m-1)x=4x\\big(x^2-(m-1)\\big)$. Ba điểm cực trị tồn tại khi $m&gt;1$, gồm $A(0;m)$ và $B\\big(-\\sqrt{m-1};-(m-1)^2+m\\big)$, $C\\big(\\sqrt{m-1};-(m-1)^2+m\\big)$. Do tính đối xứng qua trục $Oy$, tam giác $ABC$ cân tại $A$ nên góc vuông phải ở $A$. Ta có $\\overrightarrow{AB}\\cdot\\overrightarrow{AC}=-(m-1)+(m-1)^4=(m-1)\\big((m-1)^3-1\\big)$. Cho biểu thức bằng $0$ và dùng $m&gt;1$ được $(m-1)^3=1$, tức $m=2$. Chọn B."
 },
 {
  "id": 21004,
  "content": "Một khán giả tích điểm xem phim: ngày đầu được $2$ điểm, mỗi ngày sau được nhiều hơn ngày trước $3$ điểm. Tổng số điểm tích được sau $20$ ngày đầu tiên là",
  "type": "multiple_choice",
  "options": [
   "A. $620$.",
   "B. $590$.",
   "C. $600$.",
   "D. $610$."
  ],
  "correctAnswer": "D",
  "explanation": "Số điểm mỗi ngày lập thành cấp số cộng với $u_1=2$, công sai $d=3$. Số hạng thứ $20$: $u_{20}=2+19\\cdot3=59$. Tổng $S_{20}=\\dfrac{20}{2}(u_1+u_{20})=10(2+59)=610$. Chọn D."
 },
 {
  "id": 21005,
  "content": "Kéo thả đáp án đúng vào mỗi ô: $\\displaystyle\\int_0^2(3x^2-4x+1)\\,dx=$ [1]; $\\displaystyle\\lim_{x\\to3}\\dfrac{x^2-9}{x-3}=$ [2].",
  "type": "drag_drop",
  "choices": [
   "$2$",
   "$6$",
   "$3$",
   "$9$"
  ],
  "correctAnswer": [
   "$2$",
   "$6$"
  ],
  "explanation": "Tích phân: $\\int_0^2(3x^2-4x+1)dx=\\left[x^3-2x^2+x\\right]_0^2=8-8+2=2$.<br>Giới hạn: $\\dfrac{x^2-9}{x-3}=x+3$ với $x\\ne3$, nên khi $x\\to3$ giới hạn bằng $6$."
 },
 {
  "id": 21006,
  "content": "Một hộp chứa $5$ thẻ QR màu đỏ và $4$ thẻ QR màu xanh. Rút ngẫu nhiên đồng thời $2$ thẻ. Xác suất để hai thẻ rút được khác màu là",
  "type": "multiple_choice",
  "options": [
   "A. $\\dfrac49$.",
   "B. $\\dfrac59$.",
   "C. $\\dfrac{20}{81}$.",
   "D. $\\dfrac12$."
  ],
  "correctAnswer": "B",
  "explanation": "Số cách rút $2$ thẻ từ $9$ thẻ: $C_9^2=36$. Số cách rút một đỏ một xanh: $5\\cdot4=20$. Xác suất cần tìm: $\\dfrac{20}{36}=\\dfrac59$. Chọn B."
 },
 {
  "id": 21007,
  "content": "Trong không gian $Oxyz$, mặt phẳng đi qua ba điểm $A(1;0;0)$, $B(0;2;0)$, $C(0;0;3)$ có phương trình là",
  "type": "multiple_choice",
  "options": [
   "A. $x+y+z-6=0$.",
   "B. $x+2y+3z-6=0$.",
   "C. $6x+3y+2z-6=0$.",
   "D. $6x+3y+2z+6=0$."
  ],
  "correctAnswer": "C",
  "explanation": "Mặt phẳng cắt ba trục tọa độ tại $A,B,C$ nên có phương trình đoạn chắn $\\dfrac{x}{1}+\\dfrac{y}{2}+\\dfrac{z}{3}=1$. Nhân hai vế với $6$: $6x+3y+2z-6=0$. Chọn C."
 },
 {
  "id": 21008,
  "content": "Cho hàm số $f(x)=x^3-3x$. Xét tính đúng/sai của các mệnh đề sau:",
  "type": "true_false",
  "options": [],
  "propositions": [
   "Hàm số đạt cực đại tại $x=-1$.",
   "Hàm số đạt cực tiểu tại $x=-1$.",
   "$f(2)=2$.",
   "Hàm số đồng biến trên khoảng $(-\\infty;-1)$."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false",
   "2": "true",
   "3": "true"
  },
  "explanation": "$f'(x)=3x^2-3=3(x-1)(x+1)$; $f'$ đổi dấu từ dương sang âm khi qua $x=-1$ nên $x=-1$ là điểm cực đại, không phải cực tiểu.<br>a) <b>Đúng</b>.<br>b) <b>Sai</b>.<br>c) $f(2)=8-6=2$: <b>Đúng</b>.<br>d) Trên $(-\\infty;-1)$, $f'(x)&gt;0$ nên hàm số đồng biến: <b>Đúng</b>."
 },
 {
  "id": 21009,
  "content": "Số dư khi chia $3^{2026}$ cho $7$ bằng",
  "type": "multiple_choice",
  "options": [
   "A. $1$.",
   "B. $2$.",
   "C. $4$.",
   "D. $6$."
  ],
  "correctAnswer": "C",
  "explanation": "Ta có $3^6=729=7\\cdot104+1$ nên $3^6\\equiv1\\pmod 7$. Vì $2026=6\\cdot337+4$ nên $3^{2026}=(3^6)^{337}\\cdot3^4\\equiv1^{337}\\cdot81\\equiv4\\pmod 7$ (do $81=7\\cdot11+4$). Vậy số dư bằng $4$. Chọn C."
 },
 {
  "id": 21010,
  "content": "Chọn ngẫu nhiên một tập con gồm $4$ phần tử của tập $\\{1;2;\\ldots;10\\}$. Xác suất để tập được chọn không chứa hai số nguyên liên tiếp nào bằng",
  "type": "multiple_choice",
  "options": [
   "A. $\\dfrac{1}{12}$.",
   "B. $\\dfrac{1}{6}$.",
   "C. $\\dfrac{5}{42}$.",
   "D. $\\dfrac{2}{15}$."
  ],
  "correctAnswer": "B",
  "explanation": "Tổng số tập con $4$ phần tử là $C_{10}^{4}=210$. Gọi các phần tử được chọn là $a_1&lt;a_2&lt;a_3&lt;a_4$ với $a_{i+1}\\ge a_i+2$. Đặt $b_i=a_i-(i-1)$ thì $1\\le b_1&lt;b_2&lt;b_3&lt;b_4\\le7$, số cách chọn là $C_7^4=35$. Xác suất bằng $\\dfrac{35}{210}=\\dfrac16$. Chọn B."
 },
 {
  "id": 21011,
  "content": "Diện tích hình phẳng giới hạn bởi parabol $y=x^2$ và đường thẳng $y=2x$ bằng",
  "type": "multiple_choice",
  "options": [
   "A. $\\dfrac43$.",
   "B. $\\dfrac83$.",
   "C. $\\dfrac23$.",
   "D. $1$."
  ],
  "correctAnswer": "A",
  "explanation": "Hoành độ giao điểm thỏa mãn $x^2=2x$, tức $x=0$ hoặc $x=2$. Trên $[0;2]$, $2x\\ge x^2$ nên diện tích $S=\\int_0^2(2x-x^2)dx=\\left[x^2-\\dfrac{x^3}{3}\\right]_0^2=4-\\dfrac83=\\dfrac43$. Chọn A."
 },
 {
  "id": 21012,
  "content": "Cho hình lập phương $ABCD.A'B'C'D'$ (đáy $ABCD$, đáy trên $A'B'C'D'$). Chọn tất cả các mệnh đề đúng.",
  "type": "multiple_select",
  "options": [
   "A. $AC\\parallel BD$.",
   "B. $AC\\parallel A'C'$.",
   "C. $AC\\perp B'D'$.",
   "D. $AA'\\perp (ABCD)$."
  ],
  "correctAnswer": [
   "B",
   "C",
   "D"
  ],
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"80,195 205,195 262,143 137,143\" fill=\"rgba(37,99,235,.07)\"/><line x1=\"137\" y1=\"143\" x2=\"262\" y2=\"143\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><line x1=\"80\" y1=\"195\" x2=\"137\" y2=\"143\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><line x1=\"137\" y1=\"143\" x2=\"137\" y2=\"23\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><line x1=\"80\" y1=\"195\" x2=\"205\" y2=\"195\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><line x1=\"205\" y1=\"195\" x2=\"262\" y2=\"143\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><line x1=\"80\" y1=\"195\" x2=\"80\" y2=\"75\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><line x1=\"205\" y1=\"195\" x2=\"205\" y2=\"75\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><line x1=\"262\" y1=\"143\" x2=\"262\" y2=\"23\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><line x1=\"80\" y1=\"75\" x2=\"205\" y2=\"75\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><line x1=\"205\" y1=\"75\" x2=\"262\" y2=\"23\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><line x1=\"262\" y1=\"23\" x2=\"137\" y2=\"23\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><line x1=\"137\" y1=\"23\" x2=\"80\" y2=\"75\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><line x1=\"80\" y1=\"195\" x2=\"262\" y2=\"143\" stroke=\"#d97706\" stroke-width=\"2.6\"/><line x1=\"80\" y1=\"75\" x2=\"262\" y2=\"23\" stroke=\"#d97706\" stroke-width=\"2.6\"/><line x1=\"205\" y1=\"75\" x2=\"137\" y2=\"23\" stroke=\"#d97706\" stroke-width=\"2.2\" stroke-dasharray=\"5 4\"/><circle cx=\"80\" cy=\"195\" r=\"3\" fill=\"#1e3a8a\"/><text x=\"62\" y=\"211\" font-size=\"16\" font-weight=\"700\" fill=\"#111827\">A</text><circle cx=\"205\" cy=\"195\" r=\"3\" fill=\"#1e3a8a\"/><text x=\"201\" y=\"215\" font-size=\"16\" font-weight=\"700\" fill=\"#111827\">B</text><circle cx=\"262\" cy=\"143\" r=\"3\" fill=\"#1e3a8a\"/><text x=\"270\" y=\"149\" font-size=\"16\" font-weight=\"700\" fill=\"#111827\">C</text><circle cx=\"137\" cy=\"143\" r=\"3\" fill=\"#1e3a8a\"/><text x=\"119\" y=\"139\" font-size=\"16\" font-weight=\"700\" fill=\"#111827\">D</text><circle cx=\"80\" cy=\"75\" r=\"3\" fill=\"#1e3a8a\"/><text x=\"56\" y=\"79\" font-size=\"16\" font-weight=\"700\" fill=\"#111827\">A'</text><circle cx=\"205\" cy=\"75\" r=\"3\" fill=\"#1e3a8a\"/><text x=\"179\" y=\"95\" font-size=\"16\" font-weight=\"700\" fill=\"#111827\">B'</text><circle cx=\"262\" cy=\"23\" r=\"3\" fill=\"#1e3a8a\"/><text x=\"270\" y=\"27\" font-size=\"16\" font-weight=\"700\" fill=\"#111827\">C'</text><circle cx=\"137\" cy=\"23\" r=\"3\" fill=\"#1e3a8a\"/><text x=\"113\" y=\"19\" font-size=\"16\" font-weight=\"700\" fill=\"#111827\">D'</text></svg></div>Hai đáy của hình lập phương song song và bằng nhau nên $AC\\parallel A'C'$ . Trong hình vuông $A'B'C'D'$, hai đường chéo vuông góc: $A'C'\\perp B'D'$; mà $AC\\parallel A'C'$ nên $AC\\perp B'D'$ . Cạnh bên $AA'$ vuông góc với mặt đáy . $AC$ và $BD$ là hai đường chéo của hình vuông $ABCD$, chúng cắt nhau chứ không song song . Chọn B, C, D."
 },
 {
  "id": 21013,
  "content": "Một quần thể vi khuẩn có số lượng $N(t)=500\\cdot 2^{t/3}$ cá thể sau $t$ giờ. Sau bao nhiêu giờ số lượng vi khuẩn đạt $16000$ cá thể?",
  "type": "multiple_choice",
  "options": [
   "A. $18$ giờ.",
   "B. $32$ giờ.",
   "C. $12$ giờ.",
   "D. $15$ giờ."
  ],
  "correctAnswer": "D",
  "explanation": "Giải $500\\cdot2^{t/3}=16000$, tức $2^{t/3}=32=2^5$. Vậy $\\dfrac{t}{3}=5$, suy ra $t=15$ giờ. Chọn D."
 },
 {
  "id": 21014,
  "content": "Thời gian chờ xe buýt (phút) của $7$ hành khách là: $2;4;4;6;8;10;12$. Khoảng tứ phân vị của mẫu số liệu này bằng",
  "type": "multiple_choice",
  "options": [
   "A. $4$.",
   "B. $6$.",
   "C. $8$.",
   "D. $10$."
  ],
  "correctAnswer": "B",
  "explanation": "Mẫu đã sắp xếp tăng dần, trung vị là số ở giữa: $6$. Nửa dưới $2;4;4$ có trung vị $Q_1=4$; nửa trên $8;10;12$ có trung vị $Q_3=10$. Khoảng tứ phân vị: $Q_3-Q_1=10-4=6$. Chọn B."
 },
 {
  "id": 21015,
  "content": "Kéo thả giá trị đúng vào mỗi ô: $\\displaystyle\\lim_{x\\to+\\infty}x\\big(\\sqrt{x^2+3}-x\\big)=$ [1]; $\\displaystyle\\int_0^{\\pi}\\sin^4x\\,dx=$ [2]; $\\displaystyle\\sum_{k=1}^{+\\infty}\\dfrac{k}{2^k}=$ [3].",
  "type": "drag_drop",
  "choices": [
   "$\\dfrac32$",
   "$\\dfrac{3\\pi}{8}$",
   "$2$",
   "$\\dfrac{\\pi}{2}$",
   "$1$"
  ],
  "correctAnswer": [
   "$\\dfrac32$",
   "$\\dfrac{3\\pi}{8}$",
   "$2$"
  ],
  "explanation": "Nhân liên hợp: $x\\big(\\sqrt{x^2+3}-x\\big)=\\dfrac{3x}{\\sqrt{x^2+3}+x}\\to\\dfrac32$. Hạ bậc: $\\sin^4x=\\dfrac{3-4\\cos2x+\\cos4x}{8}$ nên tích phân từ $0$ đến $\\pi$ bằng $\\dfrac{3\\pi}{8}$. Đặt $S=\\sum k/2^k$; $S-\\dfrac12S=\\sum 1/2^k=1$ nên $S=2$."
 },
 {
  "id": 21016,
  "content": "Một chiếc nón lá có bán kính đáy $3$ dm và chiều cao $4$ dm. Thể tích của khối nón tương ứng bằng",
  "type": "multiple_choice",
  "options": [
   "A. $36\\pi$ dm$^3$.",
   "B. $16\\pi$ dm$^3$.",
   "C. $9\\pi$ dm$^3$.",
   "D. $12\\pi$ dm$^3$."
  ],
  "correctAnswer": "D",
  "explanation": "Thể tích khối nón: $V=\\dfrac13\\pi r^2h=\\dfrac13\\pi\\cdot3^2\\cdot4=12\\pi$ dm$^3$. Chọn D."
 },
 {
  "id": 21017,
  "content": "Xét phương trình và bất phương trình logarit với cơ số $2$. Xét tính đúng/sai của các mệnh đề sau:",
  "type": "true_false",
  "options": [],
  "propositions": [
   "Tập xác định của hàm số $y=\\log_2(x-2)$ là $(2;+\\infty)$.",
   "Bất phương trình $\\log_2 x&gt;3$ có nghiệm $x&gt;8$.",
   "$\\log_2 8+\\log_2 4=5$.",
   "Phương trình $\\log_2(x^2)=4$ chỉ có nghiệm $x=4$."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "true",
   "2": "true",
   "3": "false"
  },
  "explanation": "a) Điều kiện $x-2&gt;0$, tức $x&gt;2$: <b>Đúng</b>.<br>b) $\\log_2x&gt;3=\\log_28$ và cơ số $2&gt;1$ nên $x&gt;8$: <b>Đúng</b>.<br>c) $\\log_28=3$, $\\log_24=2$, tổng bằng $5$: <b>Đúng</b>.<br>d) $\\log_2(x^2)=4$ cho $x^2=16$, tức $x=4$ hoặc $x=-4$: <b>Sai</b>."
 },
 {
  "id": 21018,
  "content": "Tiếp tuyến của đồ thị hàm số $y=x^3-2x+1$ tại điểm có hoành độ $x=1$ có phương trình là",
  "type": "multiple_choice",
  "options": [
   "A. $y=x+1$.",
   "B. $y=-x+1$.",
   "C. $y=2x-2$.",
   "D. $y=x-1$."
  ],
  "correctAnswer": "D",
  "explanation": "Tại $x=1$: $y=1-2+1=0$. Đạo hàm $y'=3x^2-2$, tại $x=1$ bằng $1$. Phương trình tiếp tuyến: $y-0=1(x-1)$, tức $y=x-1$. Chọn D."
 },
 {
  "id": 21019,
  "content": "Biết $\\displaystyle\\sum_{k=1}^{2025}\\dfrac{1}{k^2+3k+2}=\\dfrac{a}{b}$ với $a,b$ là các số nguyên dương và phân số tối giản. Giá trị của $a+b$ bằng ..........",
  "type": "fill_blank",
  "options": [],
  "correctAnswer": "6079",
  "explanation": "Ta có $\\dfrac{1}{k^2+3k+2}=\\dfrac{1}{(k+1)(k+2)}=\\dfrac{1}{k+1}-\\dfrac{1}{k+2}$. Tổng triệt tiêu còn $\\dfrac12-\\dfrac{1}{2027}=\\dfrac{2025}{4054}$, phân số tối giản vì $4054=2\\cdot2027$ và $2025$ không chia hết cho $2027$. Vậy $a+b=2025+4054=6079$."
 },
 {
  "id": 21020,
  "content": "Trong hộp thư của một người dùng, $20\\%$ thư là thư rác. Bộ lọc gắn cờ $95\\%$ thư rác và gắn cờ nhầm $10\\%$ thư thường. Một thư bị gắn cờ; xác suất để thư đó thực sự là thư rác gần nhất với giá trị nào?",
  "type": "multiple_choice",
  "options": [
   "A. $95\\%$.",
   "B. $50\\%$.",
   "C. $70\\%$.",
   "D. $85\\%$."
  ],
  "correctAnswer": "C",
  "explanation": "Gọi $R$ là biến cố thư là thư rác, $F$ là biến cố thư bị gắn cờ. $P(R)=0{,}2$, $P(F\\mid R)=0{,}95$, $P(F\\mid \\overline{R})=0{,}10$. Theo công thức Bayes: $P(R\\mid F)=\\dfrac{0{,}2\\cdot0{,}95}{0{,}2\\cdot0{,}95+0{,}8\\cdot0{,}10}=\\dfrac{0{,}19}{0{,}27}=\\dfrac{19}{27}\\approx70{,}4\\%$. Chọn C."
 },
 {
  "id": 21021,
  "content": "Cho hàm số $f$ liên tục trên $[0;3]$ thỏa mãn $\\displaystyle\\int_0^1f(x)dx=2$ và $\\displaystyle\\int_1^3f(x)dx=5$. Chọn tất cả các mệnh đề đúng.",
  "type": "multiple_select",
  "options": [
   "A. $\\displaystyle\\int_0^32f(x)dx=14$.",
   "B. $\\displaystyle\\int_0^1\\big(f(x)+1\\big)dx=4$.",
   "C. $\\displaystyle\\int_0^3f(x)dx=7$.",
   "D. $\\displaystyle\\int_3^1f(x)dx=-5$."
  ],
  "correctAnswer": [
   "A",
   "C",
   "D"
  ],
  "explanation": "$\\int_0^3f=\\int_0^1f+\\int_1^3f=2+5=7$ đúng. đổi cận thì đổi dấu, $\\int_3^1f=-5$ đúng. $\\int_0^32f=2\\cdot7=14$ đúng. $\\int_0^1(f+1)=2+1=3\\ne4$ sai. Chọn A, C, D."
 },
 {
  "id": 21022,
  "content": "Trong không gian $Oxyz$, mặt cầu $x^2+y^2+z^2-2x+4y-6z-2=0$ có bán kính bằng",
  "type": "multiple_choice",
  "options": [
   "A. $2$.",
   "B. $4$.",
   "C. $\\sqrt{14}$.",
   "D. $16$."
  ],
  "correctAnswer": "B",
  "explanation": "Hoàn thành bình phương: $(x-1)^2+(y+2)^2+(z-3)^2=2+1+4+9=16$. Vậy mặt cầu có tâm $(1;-2;3)$ và bán kính $R=4$. Chọn B."
 },
 {
  "id": 21023,
  "content": "Cho số nguyên dương $n$ chia cho $5$ dư $3$. Xét tính đúng/sai của các mệnh đề sau:",
  "type": "true_false",
  "options": [],
  "propositions": [
   "$n^2$ chia cho $5$ dư $4$.",
   "$n+2$ chia hết cho $5$.",
   "$n^2+n$ là số chẵn.",
   "$n$ chia hết cho $3$."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "true",
   "2": "true",
   "3": "false"
  },
  "explanation": "Viết $n=5k+3$ với $k$ là số nguyên không âm.<br>a) $n^2=(5k+3)^2=25k^2+30k+9=5(5k^2+6k+1)+4$, chia cho $5$ dư $4$: <b>Đúng</b>.<br>b) $n+2=5k+5=5(k+1)$ chia hết cho $5$: <b>Đúng</b>.<br>c) $n^2+n=n(n+1)$ là tích của hai số nguyên liên tiếp nên luôn chẵn: <b>Đúng</b>.<br>d) Lấy $n=8$ (chia cho $5$ dư $3$) thì $n$ không chia hết cho $3$: <b>Sai</b>."
 },
 {
  "id": 21024,
  "content": "Một bác nông dân có $40$ m lưới để rào một mảnh vườn hình chữ nhật dựa vào một bức tường thẳng có sẵn (tường làm một cạnh, lưới rào ba cạnh còn lại). Diện tích lớn nhất của mảnh vườn là",
  "type": "multiple_choice",
  "options": [
   "A. $200$ m$^2$.",
   "B. $400$ m$^2$.",
   "C. $160$ m$^2$.",
   "D. $100$ m$^2$."
  ],
  "correctAnswer": "A",
  "explanation": "Gọi $x$ là chiều rộng (cạnh vuông góc với tường), chiều dài song song tường là $40-2x$ với $0&lt;x&lt;20$. Diện tích $S=x(40-2x)=-2x^2+40x$, là parabol đạt cực đại tại $x=10$. Khi đó chiều dài bằng $20$ m và $S_{max}=10\\cdot20=200$ m$^2$. Chọn A."
 },
 {
  "id": 21025,
  "content": "Kéo thả giá trị đúng vào mỗi ô: đạo hàm cấp mười của $f(x)=e^x\\sin x$ tại $x=0$ là $f^{(10)}(0)=$ [1]; $\\displaystyle\\int_0^1\\dfrac{\\ln(1+x)}{1+x^2}\\,dx=$ [2]; $\\displaystyle\\lim_{x\\to0}\\dfrac{e^{2x}-1-2x}{x^2}=$ [3].",
  "type": "drag_drop",
  "choices": [
   "$32$",
   "$\\dfrac{\\pi\\ln2}{8}$",
   "$2$",
   "$-32$",
   "$\\dfrac{\\pi\\ln2}{4}$"
  ],
  "correctAnswer": [
   "$32$",
   "$\\dfrac{\\pi\\ln2}{8}$",
   "$2$"
  ],
  "explanation": "Viết $e^x\\sin x=\\operatorname{Im}e^{(1+i)x}$ nên $f^{(10)}(0)=\\operatorname{Im}(1+i)^{10}=\\operatorname{Im}\\big((2i)^5\\big)=\\operatorname{Im}(32i)=32$. Với tích phân, đặt $x=\\tan t$ được $\\int_0^{\\pi/4}\\ln(1+\\tan t)\\,dt$; dùng tính đối xứng $t\\mapsto\\dfrac{\\pi}{4}-t$ và $(1+\\tan t)\\big(1+\\tan\\big(\\dfrac{\\pi}{4}-t\\big)\\big)=2$ suy ra tích phân bằng $\\dfrac{\\pi\\ln2}{8}$. Giới hạn cuối dùng khai triển $e^{2x}=1+2x+2x^2+o(x^2)$ nên bằng $2$."
 },
 {
  "id": 21026,
  "content": "Số nghiệm của phương trình $\\sin 2x=\\dfrac12$ trên đoạn $[0;2\\pi]$ là",
  "type": "multiple_choice",
  "options": [
   "A. $3$.",
   "B. $4$.",
   "C. $6$.",
   "D. $2$."
  ],
  "correctAnswer": "B",
  "explanation": "$\\sin2x=\\dfrac12$ cho $2x=\\dfrac{\\pi}{6}+2k\\pi$ hoặc $2x=\\dfrac{5\\pi}{6}+2k\\pi$, tức $x=\\dfrac{\\pi}{12}+k\\pi$ hoặc $x=\\dfrac{5\\pi}{12}+k\\pi$. Trên $[0;2\\pi]$ ta được $x\\in\\left\\{\\dfrac{\\pi}{12};\\dfrac{5\\pi}{12};\\dfrac{13\\pi}{12};\\dfrac{17\\pi}{12}\\right\\}$: có $4$ nghiệm. Chọn B."
 },
 {
  "id": 21027,
  "content": "Biết $a&gt;0$ và $\\displaystyle\\int_0^a2x\\,dx=9$. Giá trị của $a$ bằng ..........",
  "type": "fill_blank",
  "options": [],
  "correctAnswer": "3",
  "explanation": "$\\int_0^a2x\\,dx=\\left[x^2\\right]_0^a=a^2$. Điều kiện $a^2=9$ với $a&gt;0$ cho $a=3$."
 },
 {
  "id": 21028,
  "content": "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $a$, cạnh bên $SA$ vuông góc với mặt phẳng đáy và $SA=a\\sqrt2$. Góc giữa đường thẳng $SC$ và mặt phẳng $(ABCD)$ bằng",
  "type": "multiple_choice",
  "options": [
   "A. $90^\\circ$.",
   "B. $30^\\circ$.",
   "C. $45^\\circ$.",
   "D. $60^\\circ$."
  ],
  "correctAnswer": "C",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"85,198 218,198 274,146 141,146\" fill=\"rgba(37,99,235,.07)\"/><line x1=\"141\" y1=\"146\" x2=\"274\" y2=\"146\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><line x1=\"85\" y1=\"198\" x2=\"141\" y2=\"146\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><line x1=\"85\" y1=\"42\" x2=\"141\" y2=\"146\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><line x1=\"85\" y1=\"198\" x2=\"218\" y2=\"198\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><line x1=\"218\" y1=\"198\" x2=\"274\" y2=\"146\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><line x1=\"85\" y1=\"42\" x2=\"218\" y2=\"198\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><line x1=\"85\" y1=\"198\" x2=\"85\" y2=\"42\" stroke=\"#d97706\" stroke-width=\"2.8\"/><line x1=\"85\" y1=\"198\" x2=\"274\" y2=\"146\" stroke=\"#d97706\" stroke-width=\"2.6\"/><line x1=\"85\" y1=\"42\" x2=\"274\" y2=\"146\" stroke=\"#dc2626\" stroke-width=\"2.8\"/><path d=\"M85 182 L101 182 L101 198\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\"/><path d=\"M248 153 A27 27 0 0 1 254 129\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"216\" y=\"140\" font-size=\"14\" font-weight=\"700\" fill=\"#dc2626\">45°</text><text x=\"38\" y=\"124\" font-size=\"14\" font-weight=\"700\" fill=\"#b45309\">a√2</text><text x=\"168\" y=\"190\" font-size=\"14\" font-weight=\"700\" fill=\"#b45309\">a√2</text><text x=\"146\" y=\"220\" font-size=\"14\" font-weight=\"700\" fill=\"#334155\">a</text><circle cx=\"85\" cy=\"198\" r=\"3\" fill=\"#1e3a8a\"/><text x=\"67\" y=\"214\" font-size=\"16\" font-weight=\"700\" fill=\"#111827\">A</text><circle cx=\"218\" cy=\"198\" r=\"3\" fill=\"#1e3a8a\"/><text x=\"214\" y=\"218\" font-size=\"16\" font-weight=\"700\" fill=\"#111827\">B</text><circle cx=\"274\" cy=\"146\" r=\"3\" fill=\"#1e3a8a\"/><text x=\"282\" y=\"152\" font-size=\"16\" font-weight=\"700\" fill=\"#111827\">C</text><circle cx=\"141\" cy=\"146\" r=\"3\" fill=\"#1e3a8a\"/><text x=\"123\" y=\"142\" font-size=\"16\" font-weight=\"700\" fill=\"#111827\">D</text><circle cx=\"85\" cy=\"42\" r=\"3\" fill=\"#1e3a8a\"/><text x=\"67\" y=\"46\" font-size=\"16\" font-weight=\"700\" fill=\"#111827\">S</text></svg></div>Vì $SA\\perp(ABCD)$ nên hình chiếu của $SC$ lên mặt đáy là $AC$; góc cần tìm là góc $\\widehat{SCA}$. Đường chéo hình vuông $AC=a\\sqrt2$. Trong tam giác vuông $SAC$: $\\tan\\widehat{SCA}=\\dfrac{SA}{AC}=\\dfrac{a\\sqrt2}{a\\sqrt2}=1$, nên góc bằng $45^\\circ$. Chọn C."
 },
 {
  "id": 21029,
  "content": "Gieo đồng thời hai con xúc xắc cân đối. Chọn tất cả các mệnh đề đúng.",
  "type": "multiple_select",
  "options": [
   "A. Xác suất để có ít nhất một con ra mặt $6$ là $\\dfrac{11}{36}$.",
   "B. Xác suất để tổng số chấm lớn hơn $10$ là $\\dfrac16$.",
   "C. Xác suất để tổng số chấm bằng $7$ là $\\dfrac16$.",
   "D. Xác suất để cả hai con đều ra mặt chẵn là $\\dfrac14$."
  ],
  "correctAnswer": [
   "A",
   "C",
   "D"
  ],
  "explanation": "Không gian mẫu có $36$ kết quả. các cặp tổng $7$ là $(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)$: $6$ kết quả, xác suất $\\dfrac{6}{36}=\\dfrac16$ đúng. mỗi con có $3$ mặt chẵn nên $3\\cdot3=9$ kết quả, xác suất $\\dfrac{9}{36}=\\dfrac14$ đúng. biến cố đối là không con nào ra $6$: $25$ kết quả, nên xác suất cần tìm $1-\\dfrac{25}{36}=\\dfrac{11}{36}$ đúng. tổng lớn hơn $10$ gồm $(5,6),(6,5),(6,6)$: $3$ kết quả, xác suất $\\dfrac{3}{36}=\\dfrac{1}{12}\\ne\\dfrac16$ sai. Chọn A, C, D."
 },
 {
  "id": 21030,
  "content": "Cho dãy số $(u_n)$ với $u_n=\\dfrac{2n+1}{n+1}$ ($n\\ge1$). Khẳng định nào sau đây đúng?",
  "type": "multiple_choice",
  "options": [
   "A. $\\displaystyle\\lim_{n\\to\\infty}u_n=2$ và dãy số tăng.",
   "B. $\\displaystyle\\lim_{n\\to\\infty}u_n=1$ và dãy số giảm.",
   "C. $u_n&gt;2$ với mọi $n\\ge1$.",
   "D. $u_1=2$."
  ],
  "correctAnswer": "A",
  "explanation": "Viết $u_n=2-\\dfrac{1}{n+1}$. Khi $n\\to\\infty$, $\\dfrac{1}{n+1}\\to0$ nên giới hạn bằng $2$; $\\dfrac{1}{n+1}$ giảm dần nên $u_n$ tăng dần và luôn nhỏ hơn $2$. Ngoài ra $u_1=\\dfrac32\\ne2$. Chọn A."
 },
 {
  "id": 21031,
  "content": "Cho hàm số $f(x)=x^3-3mx+1$ với $m$ là tham số. Hàm số đồng biến trên $\\mathbb{R}$ khi và chỉ khi",
  "type": "multiple_choice",
  "options": [
   "A. $m&lt;0$.",
   "B. $m&gt;0$.",
   "C. $m\\ge0$.",
   "D. $m\\le0$."
  ],
  "correctAnswer": "D",
  "explanation": "$f'(x)=3x^2-3m$. Hàm số đồng biến trên $\\mathbb{R}$ khi $f'(x)\\ge0$ với mọi $x$, tức $3x^2\\ge3m$ với mọi $x$. Vì $3x^2$ nhận giá trị nhỏ nhất $0$ tại $x=0$, điều kiện là $m\\le0$. Chọn D."
 },
 {
  "id": 21032,
  "content": "Trong không gian $Oxyz$, cho $A(1;2;3)$ và $B(3;0;1)$. Kéo thả đáp án đúng: trung điểm của đoạn $AB$ là [1]; vectơ $\\overrightarrow{AB}$ bằng [2].",
  "type": "drag_drop",
  "choices": [
   "$(2;1;2)$",
   "$(2;-2;-2)$",
   "$(4;2;4)$",
   "$(-2;2;2)$"
  ],
  "correctAnswer": [
   "$(2;1;2)$",
   "$(2;-2;-2)$"
  ],
  "explanation": "Trung điểm của $AB$: $\\left(\\dfrac{1+3}{2};\\dfrac{2+0}{2};\\dfrac{3+1}{2}\\right)=(2;1;2)$. Vectơ $\\overrightarrow{AB}=(3-1;0-2;1-3)=(2;-2;-2)$."
 },
 {
  "id": 21033,
  "content": "Quần thể tảo trong một hồ nuôi trồng phát triển theo mô hình $P(t)=\\dfrac{1000}{1+9e^{-0{,}4t}}$ (nghìn cá thể) sau $t$ ngày. Tốc độ tăng trưởng của quần thể lớn nhất vào khoảng thời điểm nào?",
  "type": "multiple_choice",
  "options": [
   "A. $t\\approx2{,}5$ ngày.",
   "B. $t\\approx5{,}5$ ngày.",
   "C. $t\\approx9$ ngày.",
   "D. $t\\approx11$ ngày."
  ],
  "correctAnswer": "B",
  "explanation": "Với mô hình logistic, tốc độ tăng trưởng $P'(t)$ lớn nhất khi quần thể đạt một nửa sức chứa, tức $P(t)=500$. Giải $\\dfrac{1000}{1+9e^{-0{,}4t}}=500$ cho $1+9e^{-0{,}4t}=2$, tức $e^{-0{,}4t}=\\dfrac19$, nên $t=\\dfrac{\\ln9}{0{,}4}\\approx5{,}49$ ngày. Chọn B."
 },
 {
  "id": 21034,
  "content": "Hệ số của $x^3$ trong khai triển của $(1+2x)^7$ bằng ..........",
  "type": "fill_blank",
  "options": [],
  "correctAnswer": "280",
  "explanation": "Số hạng chứa $x^3$ trong khai triển nhị thức là $C_7^3(2x)^3=35\\cdot8x^3=280x^3$. Vậy hệ số cần tìm là $280$."
 },
 {
  "id": 21035,
  "content": "Giá trị của tích phân $\\displaystyle\\int_0^1xe^{x^2}\\,dx$ bằng",
  "type": "multiple_choice",
  "options": [
   "A. $\\dfrac{e}{2}$.",
   "B. $2(e-1)$.",
   "C. $e-1$.",
   "D. $\\dfrac{e-1}{2}$."
  ],
  "correctAnswer": "D",
  "explanation": "Đặt $u=x^2$ thì $du=2x\\,dx$. Khi $x=0$ thì $u=0$, khi $x=1$ thì $u=1$. Tích phân bằng $\\dfrac12\\int_0^1e^u\\,du=\\dfrac12(e-1)$. Chọn D."
 },
 {
  "id": 21036,
  "content": "Trong không gian $Oxyz$, cho mặt phẳng $(P):x+2y-z-3=0$ và đường thẳng $d$ có phương trình tham số $x=1+t,\\ y=1-t,\\ z=1$ ($t\\in\\mathbb{R}$). Xét tính đúng/sai của các mệnh đề sau:",
  "type": "true_false",
  "options": [],
  "propositions": [
   "Điểm $M(1;1;1)$ thuộc đường thẳng $d$.",
   "Vectơ pháp tuyến của $(P)$ là $\\vec{n}=(1;2;-1)$.",
   "Đường thẳng $d$ song song với mặt phẳng $(P)$.",
   "Điểm $M(1;1;1)$ thuộc mặt phẳng $(P)$."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "true",
   "2": "false",
   "3": "false"
  },
  "explanation": "a) Với $t=0$ ta được điểm $(1;1;1)$ trên $d$: <b>Đúng</b>.<br>b) Từ phương trình mặt phẳng, vectơ pháp tuyến là $(1;2;-1)$: <b>Đúng</b>.<br>c) Vectơ chỉ phương của $d$ là $\\vec{u}=(1;-1;0)$; Thay điểm của $d$ vào $(P)$: $(1+t)+2(1-t)-1-3=-1-t$, bằng $0$ khi $t=-1$, nên $d$ cắt $(P)$ tại một điểm, không song song: mệnh đề này <b>Sai</b>.<br>d) Thay $M$ vào $(P)$: $1+2-1-3=-1\\ne0$ nên $M\\notin(P)$: <b>Sai</b>."
 },
 {
  "id": 21037,
  "content": "Cho hàm số $f$ khả vi trên $\\mathbb{R}$ và có đạo hàm thỏa mãn: $f'(x)&gt;0$ trên $(-\\infty;-1)$, $f'(x)&lt;0$ trên $(-1;2)$, $f'(x)&gt;0$ trên $(2;+\\infty)$, $f'(-1)=f'(2)=0$. Chọn tất cả các mệnh đề đúng.",
  "type": "multiple_select",
  "options": [
   "A. Hàm số đồng biến trên khoảng $(2;+\\infty)$.",
   "B. $f(-1)&lt;f(2)$.",
   "C. Hàm số đạt cực đại tại $x=-1$.",
   "D. Hàm số đạt cực tiểu tại $x=2$."
  ],
  "correctAnswer": [
   "A",
   "C",
   "D"
  ],
  "explanation": "$f'$ đổi dấu từ dương sang âm qua $x=-1$ nên $x=-1$ là điểm cực đại ; đổi dấu từ âm sang dương qua $x=2$ nên $x=2$ là điểm cực tiểu . Trên $(2;+\\infty)$, $f'&gt;0$ nên hàm số đồng biến . Trên $[-1;2]$ hàm số nghịch biến nên $f(-1)&gt;f(2)$, mệnh đề còn lại sai. Chọn A, C, D."
 },
 {
  "id": 21038,
  "content": "Giá trị nhỏ nhất của biểu thức $F(x)=\\sqrt{(x-1)^2+9}+\\sqrt{(x-4)^2+16}$ với $x\\in\\mathbb{R}$ bằng",
  "type": "multiple_choice",
  "options": [
   "A. $7$.",
   "B. $\\sqrt{58}$.",
   "C. $\\sqrt{50}$.",
   "D. $8$."
  ],
  "correctAnswer": "B",
  "explanation": "Viết $F(x)=\\sqrt{(x-1)^2+(0-3)^2}+\\sqrt{(x-4)^2+(0+4)^2}=MA+MB$ với $M(x;0)$ chạy trên trục hoành, $A(1;3)$, $B(4;-4)$. Vì $A,B$ nằm khác phía so với trục hoành, $MA+MB$ nhỏ nhất khi $M$ nằm trên đoạn $AB$, giá trị nhỏ nhất bằng $AB=\\sqrt{(4-1)^2+(-4-3)^2}=\\sqrt{9+49}=\\sqrt{58}$. Chọn B."
 },
 {
  "id": 21039,
  "content": "Biết $\\displaystyle\\sum_{k=1}^{99}\\dfrac{1}{k(k+1)}=\\dfrac{a}{b}$ với $a,b$ là các số nguyên dương và phân số tối giản. Giá trị của $a+b$ bằng ..........",
  "type": "fill_blank",
  "options": [],
  "correctAnswer": "199",
  "explanation": "Ta có $\\dfrac{1}{k(k+1)}=\\dfrac1k-\\dfrac{1}{k+1}$. Tổng triệt tiêu liên tiếp: $\\sum_{k=1}^{99}\\left(\\dfrac1k-\\dfrac{1}{k+1}\\right)=1-\\dfrac{1}{100}=\\dfrac{99}{100}$. Phân số đã tối giản nên $a=99$, $b=100$, $a+b=199$."
 },
 {
  "id": 21040,
  "content": "Số cặp số nguyên dương $(x;y)$ thỏa mãn $\\dfrac{1}{x}+\\dfrac{1}{y}=\\dfrac{1}{12}$ là",
  "type": "multiple_choice",
  "options": [
   "A. $9$.",
   "B. $11$.",
   "C. $13$.",
   "D. $15$."
  ],
  "correctAnswer": "D",
  "explanation": "Quy đồng: $12(x+y)=xy$, suy ra $xy-12x-12y=0$, tức $(x-12)(y-12)=144$. Vì $\\dfrac1x&lt;\\dfrac1{12}$ nên $x&gt;12$; tương tự $y&gt;12$, do đó $x-12$ và $y-12$ là các ước nguyên dương của $144$. Mà $144=2^4\\cdot3^2$ có $(4+1)(2+1)=15$ ước nguyên dương, mỗi ước cho đúng một cặp $(x;y)$. Vậy có $15$ cặp. Chọn D."
 }
];
