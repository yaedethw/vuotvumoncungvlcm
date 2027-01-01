// Câu hỏi của đề vlcmh001 — tách riêng để web chỉ tải khi học sinh mở đề này.
(window.allExamsData = window.allExamsData || {})["vlcmh001"] = [
 {
  "id": 6101,
  "type": "multiple_choice",
  "content": "Câu 1. Có bao nhiêu giá trị nguyên của tham số $m$ thuộc $[-7;7]$ để $f(x)=(m^2-1)x^2-2(m+1)x+2\\ge 0$ với mọi giá trị của $x$?",
  "options": [
   "A. $10$.",
   "B. $11$.",
   "C. $12$.",
   "D. $13$."
  ],
  "correctAnswer": "C",
  "explanation": "Nếu $m=-1$ thì $f(x)=2\\ge 0$; $m=1$ bị loại. Với $|m|>1$, cần $m^2-1>0$ và $\\Delta'=(m+1)^2-2(m^2-1)=-m^2+2m+3\\le 0$, tức $m\\ge 3$ hoặc $m<-1$. Trong $[-7;7]$ có các số $-7,-6,-5,-4,-3,-2,-1,3,4,5,6,7$, tổng cộng $12$ giá trị. Chọn C."
 },
 {
  "id": 6102,
  "type": "multiple_choice",
  "content": "Câu 2. Cho hàm số $f(x)=\\sqrt{x-2}+\\sqrt{2x+3}$. Biết $f'(4)=\\dfrac{a}{\\sqrt{2}}+\\dfrac{b}{\\sqrt{11}}$, với $a,b\\in\\mathbb{Q}$. Khi đó, $2a+b$ bằng bao nhiêu?",
  "options": [
   "A. $1$.",
   "B. $\\dfrac{1}{2}$.",
   "C. $\\dfrac{3}{2}$.",
   "D. $2$."
  ],
  "correctAnswer": "D",
  "explanation": "$f'(x)=\\dfrac{1}{2\\sqrt{x-2}}+\\dfrac{1}{\\sqrt{2x+3}}$ nên $f'(4)=\\dfrac{1}{2\\sqrt2}+\\dfrac{1}{\\sqrt{11}}$. Vậy $a=\\dfrac12$, $b=1$ và $2a+b=2$. Chọn D."
 },
 {
  "id": 6103,
  "type": "multiple_choice",
  "content": "Câu 3. Cho hàm số $f(x)=x^3-2x^2+(m^2+8)x-3m+9$ và các số thực $a,b,c$ thỏa mãn $a&lt;c&lt;b$. Khẳng định nào dưới đây là đúng?",
  "options": [
   "A. $f(b)&lt;f(c)&lt;f(a)$.",
   "B. $f(c)&lt;f(a)&lt;f(b)$.",
   "C. $f(a)&lt;f(b)&lt;f(c)$.",
   "D. $f(a)&lt;f(c)&lt;f(b)$."
  ],
  "correctAnswer": "D",
  "explanation": "$f'(x)=3x^2-4x+m^2+8$ có biệt thức $16-12(m^2+8)<0$ nên $f'(x)>0$ với mọi $x$; $f$ đồng biến trên $\\mathbb{R}$. Từ $a&lt;c&lt;b$ suy ra $f(a)&lt;f(c)&lt;f(b)$. Chọn D."
 },
 {
  "id": 6104,
  "type": "multiple_choice",
  "content": "Câu 4. Có bao nhiêu giá trị nguyên của tham số $k$ để hàm số $y=(k+6)x-(2k-9)\\cos x+2k-7$ đồng biến trên $\\mathbb{R}$?",
  "options": [
   "A. $13$.",
   "B. $15$.",
   "C. $16$.",
   "D. $11$."
  ],
  "correctAnswer": "B",
  "explanation": "$y'=k+6+(2k-9)\\sin x$. Hàm đồng biến trên $\\mathbb{R}$ khi $k+6\\ge |2k-9|$, tương đương $1\\le k\\le 15$. Có $15$ giá trị nguyên. Chọn B."
 },
 {
  "id": 6105,
  "type": "fill_blank",
  "content": "Câu 5. Cho cấp số cộng $(u_n)$ thỏa mãn: $u_1+u_2+u_3=27$. Tổng của $u_1$ và công sai bằng bao nhiêu?",
  "correctAnswer": "9",
  "explanation": "Với cấp số cộng, $u_1+u_3=2u_2$ nên $u_1+u_2+u_3=3u_2=27$, suy ra $u_2=9$. Mà $u_2=u_1+d$, vậy tổng cần tìm bằng $9$."
 },
 {
  "id": 6106,
  "type": "multiple_choice",
  "content": "Câu 6. Phương trình $\\cos x+\\sqrt{3}\\sin x=\\cos 3x$ có bao nhiêu nghiệm thuộc $[0;\\pi]$?",
  "options": [
   "A. $3$.",
   "B. $6$.",
   "C. $5$.",
   "D. $4$."
  ],
  "correctAnswer": "D",
  "explanation": "Đặt $u=x-\\dfrac{\\pi}{3}$ thì vế trái bằng $2\\cos u$, còn $\\cos 3x=-\\cos 3u=3\\cos u-4\\cos^3u$. Phương trình trở thành $\\cos u(4\\cos^2u-1)=0$. Với $u\\in[-\\pi/3;2\\pi/3]$ được $x\\in\\{0;\\frac{2\\pi}{3};\\frac{5\\pi}{6};\\pi\\}$, tức $4$ nghiệm. Chọn D."
 },
 {
  "id": 6107,
  "type": "fill_blank",
  "content": "Câu 7. Biết rằng $\\lim\\limits_{x\\to\\infty}\\left(\\dfrac{4x^2-3x+1}{x+2}-ax-b\\right)=0$. Khi đó, $a-2b$ bằng bao nhiêu?",
  "correctAnswer": "26",
  "explanation": "Chia đa thức: $\\dfrac{4x^2-3x+1}{x+2}=4x-11+\\dfrac{23}{x+2}$. Để giới hạn bằng $0$ cần $a=4$, $b=-11$. Vậy $a-2b=4+22=26$."
 },
 {
  "id": 6108,
  "type": "fill_blank",
  "content": "Câu 8. Cho hàm số $f(x)=\\sin x+\\tan x-2x+31$ với $0\\le x<\\dfrac{\\pi}{2}$. Giá trị nhỏ nhất của hàm số bằng bao nhiêu?",
  "correctAnswer": "31",
  "explanation": "$f'(x)=\\cos x+\\dfrac{1}{\\cos^2x}-2$. Đặt $t=\\cos x\\in(0;1]$; hàm $t+\\dfrac1{t^2}$ giảm trên $(0;1]$ nên $f'(x)\\ge 1+1-2=0$. Do đó $f$ tăng và giá trị nhỏ nhất là $f(0)=31$."
 },
 {
  "id": 6109,
  "type": "fill_blank",
  "content": "Câu 9. Lớp 12A có 2 tổ, tổ I có 15 nam, 14 nữ và tổ II có 12 nam, 15 nữ. Thầy chủ nhiệm lớp tung con xúc xắc, nếu xuất hiện mặt 5 chấm thầy chọn tổ I, ngược lại thầy chọn tổ II. Từ tổ được chọn thầy gọi ngẫu nhiên một bạn. Biết bạn đó là nữ. Xác suất bạn đó thuộc tổ II bằng bao nhiêu? (Nhập đáp án dưới dạng phân số tối giản a/b)",
  "correctAnswer": "725/851",
  "explanation": "Xác suất chọn tổ I rồi gọi nữ là $\\dfrac16\\cdot\\dfrac{14}{29}=\\dfrac7{87}$; chọn tổ II rồi gọi nữ là $\\dfrac56\\cdot\\dfrac{15}{27}=\\dfrac{25}{54}$. Theo Bayes, xác suất cần tìm là $\\dfrac{25/54}{25/54+7/87}=\\dfrac{725}{851}$."
 },
 {
  "id": 6110,
  "type": "multiple_choice",
  "content": "Câu 10. Có bao nhiêu giá trị nguyên của tham số $k$ để hàm số $y=3x^4+8kx^3+12(k^2-2k)x^2-3k+1$ có đúng 3 điểm cực trị?",
  "options": [
   "A. $2$.",
   "B. $3$.",
   "C. $4$.",
   "D. $1$."
  ],
  "correctAnswer": "A",
  "explanation": "$y'=12x\\left[x^2+2kx+2k(k-2)\\right]$. Cần tam thức trong ngoặc có hai nghiệm phân biệt khác $0$: $\\Delta'=k^2-2k(k-2)=-k^2+4k>0$ và $k\\ne0,2$. Vậy $0&lt;k&lt;4$, $k\\ne2$; $k$ nguyên cho $k=1,3$, có $2$ giá trị. Chọn A."
 },
 {
  "id": 6111,
  "type": "multiple_choice",
  "content": "Câu 11. Một nhà máy định sản xuất $x$ siêu xe với chi phí sản xuất $C(x)=\\dfrac{23}{36}x^3+x^2+200$ nghìn USD ($1\\le x\\le 30$). Giả sử nhà máy bán hết số xe đã sản xuất với giá 300 nghìn USD/xe. Nhà máy lãi lớn nhất là bao nhiêu?",
  "options": [
   "A. $2162$ nghìn USD.",
   "B. $2152$ nghìn USD.",
   "C. $2042$ nghìn USD.",
   "D. $2148$ nghìn USD."
  ],
  "correctAnswer": "B",
  "explanation": "Lợi nhuận $P(x)=300x-C(x)=-\\dfrac{23}{36}x^3-x^2+300x-200$ (nghìn USD). $P'(x)=-\\dfrac{23}{12}x^2-2x+300=0$ cho $x=12$ (nghiệm dương duy nhất), được $P(12)=2152$. Lãi lớn nhất là $2152$ nghìn USD. Chọn B."
 },
 {
  "id": 6112,
  "type": "multiple_choice",
  "content": "Câu 12. Gọi $x_0$ là nghiệm của phương trình $x^{\\log_2 9}=x^2\\cdot 3^{\\log_2 x}-x^{\\log_2 3}$. Khẳng định nào dưới đây là đúng?",
  "options": [
   "A. $x_0\\in(-1;0)$.",
   "B. $x_0\\in(0;2)$.",
   "C. $x_0\\in(1;3)$.",
   "D. $x_0\\in(3;8)$."
  ],
  "correctAnswer": "C",
  "explanation": "Điều kiện $x>0$. Vì $3^{\\log_2x}=x^{\\log_2 3}$ và $x^{\\log_2 9}=\\left(x^{\\log_2 3}\\right)^2$, chia hai vế cho $x^{\\log_2 3}$ được $x^{\\log_2 3}=x^2-1$. Vế phải phải dương nên $x>1$; hàm $x^2-1-x^{\\log_2 3}$ lồi trên $(1;\\infty)$ và bằng $0$ tại $x=2$, nên nghiệm duy nhất $x_0=2\\in(1;3)$. Chọn C."
 },
 {
  "id": 6113,
  "type": "multiple_choice",
  "content": "Câu 13. Có bao nhiêu giá trị nguyên của tham số $m$ để hàm số $y=x^8+(m-1)x^5-(m^2+2m-3)x^4-m+17$ đạt cực tiểu tại $x=0$?",
  "options": [
   "A. $3$.",
   "B. $4$.",
   "C. $5$.",
   "D. $8$."
  ],
  "correctAnswer": "B",
  "explanation": "Gần $x=0$, $y-y(0)=-(m^2+2m-3)x^4+(m-1)x^5+x^8$. Nếu $-(m+3)(m-1)>0$, tức $-3&lt;m&lt;1$, thì $x=0$ là cực tiểu. Xét biên: $m=1$ cho $y-y(0)=x^8\\ge0$ (cực tiểu), $m=-3$ cho số hạng chính $-4x^5$ đổi dấu (không phải cực trị). Vậy $m\\in\\{-2,-1,0,1\\}$, có $4$ giá trị. Chọn B."
 },
 {
  "id": 6114,
  "type": "multiple_choice",
  "content": "Câu 14. $\\int\\dfrac{\\cos 2x}{\\sin x-\\cos x}\\,dx$ là",
  "options": [
   "A. $\\cos x-\\sin x+C$.",
   "B. $\\cos x+\\sin x+C$.",
   "C. $-\\cos x-\\sin x+C$.",
   "D. $2\\sin x+C$."
  ],
  "correctAnswer": "A",
  "explanation": "$\\cos 2x=\\cos^2x-\\sin^2x=(\\cos x-\\sin x)(\\cos x+\\sin x)$ nên biểu thức dưới dấu tích phân bằng $-(\\cos x+\\sin x)$. Nguyên hàm là $\\cos x-\\sin x+C$. Chọn A."
 },
 {
  "id": 6115,
  "type": "fill_blank",
  "content": "Câu 15. Một mảnh đất hình vuông cạnh $40\\text{ m}$ (minh họa như hình vẽ). Gọi $E$ là điểm trên cạnh $AB$ thỏa mãn $AE=3EB$. Diện tích phần gạch sọc bằng bao nhiêu $\\text{m}^2$, biết đường cong trong hình vẽ là hàm số bậc ba?<br><img src='file/hsa26a-cau-15.png' class='mt-4 mb-4 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'>",
  "correctAnswer": "450",
  "explanation": "Đặt gốc tọa độ tại tâm $O$ của hình vuông; khi đó $E$ có hoành độ $10$ và là điểm cực đại của đồ thị bậc ba. Do đối xứng tâm, đường cong có dạng $y=ax^3+bx$ với $y(10)=20$, $y'(10)=0$, suy ra $a=-\\dfrac1{100}$, $b=3$. Phần gạch sọc gồm hai miền đối xứng, diện tích $2\\int_0^{10\\sqrt3}\\left(3x-\\dfrac{x^3}{100}\\right)dx=2\\cdot225=450\\ \\text{m}^2$."
 },
 {
  "id": 6116,
  "type": "multiple_choice",
  "content": "Câu 16. Cho hàm số $f(x)$ thỏa mãn $f'(x)=(x-2)(x+2)+1$ và $f(0)=17$. Khẳng định nào sau đây là đúng?",
  "options": [
   "A. $f(x)=x^2-3x+17$.",
   "B. $f(x)=\\dfrac{1}{3}x^3-3x-17$.",
   "C. $f(x)=\\dfrac{2}{3}x^3-3x+17$.",
   "D. $f(x)=\\dfrac{1}{3}x^3-3x+17$."
  ],
  "correctAnswer": "D",
  "explanation": "$f'(x)=(x-2)(x+2)+1=x^2-3$ nên $f(x)=\\dfrac13x^3-3x+C$. Từ $f(0)=17$ được $C=17$, vậy $f(x)=\\dfrac13x^3-3x+17$. Chọn D."
 },
 {
  "id": 6117,
  "type": "fill_blank",
  "content": "Câu 17. Cho hàm số $f(x)$ thỏa mãn: $(f'(x))^2+f(x)\\cdot f''(x)=x^3-2x\\ \\forall x\\in\\mathbb{R}$ và $f(0)=f'(0)=1$. Khi đó, $30\\cdot f^2(2)$ bằng bao nhiêu?",
  "correctAnswer": "86",
  "explanation": "Nhận xét $(f(x)f'(x))'=(f'(x))^2+f(x)f''(x)=x^3-2x$. Đặt $g=f^2$ thì $g''=2x^3-4x$, $g(0)=1$, $g'(0)=2$. Tích phân hai lần từ $0$ đến $2$: $g'(x)=2+\\dfrac{x^4}{2}-2x^2$ và $g(2)=1+\\int_0^2g'(x)dx=\\dfrac{43}{15}$. Vậy $30f^2(2)=30\\cdot\\dfrac{43}{15}=86$."
 },
 {
  "id": 6118,
  "type": "fill_blank",
  "content": "Câu 18. Giá trị của tham số $a$ thỏa mãn: $M=\\int\\limits_0^{\\pi/2}\\sin^3x(1-\\sin^2x)\\cos x\\,dx=a-\\dfrac{59}{12}$ bằng bao nhiêu?",
  "correctAnswer": "5",
  "explanation": "Đặt $t=\\sin x$, $dt=\\cos x\\,dx$; khi $x:0\\to\\pi/2$ thì $t:0\\to1$. $M=\\int_0^1t^3(1-t^2)dt=\\dfrac14-\\dfrac16=\\dfrac1{12}$. Từ $a-\\dfrac{59}{12}=\\dfrac1{12}$ suy ra $a=5$."
 },
 {
  "id": 6119,
  "type": "multiple_choice",
  "content": "Câu 19. Một máy bay bay ở độ cao $10\\text{ km}$ so với mặt đất, thu phát tín hiệu qua ra đa (như hình vẽ). Khi máy bay cách ra đa $16\\text{ km}$, ra đa (tại vị trí điểm $O$) phát hiện khoảng cách giữa máy bay và ra đa thay đổi với vận tốc $546\\text{ km/h}$. Vận tốc của máy bay bằng bao nhiêu? (làm tròn kết quả đến hàng đơn vị)<br><img src='file/hsa26a-cau-19.png' class='mt-4 mb-4 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'>",
  "options": [
   "A. $672\\text{ km/h}$.",
   "B. $658\\text{ km/h}$.",
   "C. $699\\text{ km/h}$.",
   "D. $721\\text{ km/h}$."
  ],
  "correctAnswer": "C",
  "explanation": "Gọi $s$ là khoảng cách máy bay–ra đa, $d$ là khoảng cách hình chiếu ngang. Ta có $s^2=d^2+10^2$; khi $s=16$ thì $d=\\sqrt{156}$. Đạo hàm theo thời gian: $s\\cdot s'=d\\cdot v$ với $v$ là vận tốc máy bay, nên $v=\\dfrac{16\\cdot546}{\\sqrt{156}}\\approx699\\ \\text{km/h}$. Chọn C."
 },
 {
  "id": 6120,
  "type": "multiple_choice",
  "content": "Câu 20. Trong mặt phẳng $Oxy$, cho $\\triangle ABC$ có $A(1;-3)$, $B(4;1)$, $C(7;5)$. Kẻ phân giác $AD$ ($D\\in BC$). Gọi $D(a;b)$. Khi đó, $a+3b$ bằng bao nhiêu?",
  "options": [
   "A. $12$.",
   "B. $15$.",
   "C. $8$.",
   "D. $11$."
  ],
  "correctAnswer": "A",
  "explanation": "$AB=5$, $AC=10$ nên phân giác $AD$ chia $BC$ theo tỉ lệ $DB:DC=AB:AC=1:2$. Vậy $D=B+\\dfrac13\\overrightarrow{BC}=\\left(5;\\dfrac73\\right)$ và $a+3b=5+7=12$. Chọn A."
 },
 {
  "id": 6121,
  "type": "multiple_choice",
  "content": "Câu 21. Cho hình chóp $S.ABCD$, đáy $ABCD$ là hình bình hành tâm $O$. Gọi $E$ là trung điểm của $OD$ và $F\\in SD$ sao cho $EF$ song song với mặt phẳng $(SBC)$. Biết $SD=36\\text{ cm}$. Độ dài đoạn $SF$ bằng bao nhiêu?",
  "options": [
   "A. $26\\text{ cm}$.",
   "B. $28\\text{ cm}$.",
   "C. $30\\text{ cm}$.",
   "D. $27\\text{ cm}$."
  ],
  "correctAnswer": "D",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"152,32 208,198 258,152\" fill=\"rgba(217,119,6,.13)\"/><polygon points=\"152,32 60,198 208,198\" fill=\"rgba(37,99,235,.08)\"/><line x1=\"60\" y1=\"198\" x2=\"110\" y2=\"152\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"110\" y1=\"152\" x2=\"258\" y2=\"152\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"152\" y1=\"32\" x2=\"110\" y2=\"152\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"60\" y1=\"198\" x2=\"258\" y2=\"152\" stroke=\"#93c5fd\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"208\" y1=\"198\" x2=\"110\" y2=\"152\" stroke=\"#93c5fd\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"60\" y1=\"198\" x2=\"208\" y2=\"198\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"208\" y1=\"198\" x2=\"258\" y2=\"152\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"152\" y1=\"32\" x2=\"60\" y2=\"198\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"152\" y1=\"32\" x2=\"208\" y2=\"198\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"152\" y1=\"32\" x2=\"258\" y2=\"152\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"135\" y1=\"164\" x2=\"120\" y2=\"122\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"149.08327355246607\" y1=\"164.9546758855286\" x2=\"144.91672644753393\" y2=\"174.0453241144714\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"124.66365533792386\" y1=\"153.49238471265863\" x2=\"120.33634466207614\" y2=\"162.50761528734137\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><circle cx=\"152\" cy=\"32\" r=\"3.2\" fill=\"#d97706\"/><text x=\"148\" y=\"23\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">S</text><circle cx=\"60\" cy=\"198\" r=\"3.2\" fill=\"#d97706\"/><text x=\"43\" y=\"214\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><circle cx=\"208\" cy=\"198\" r=\"3.2\" fill=\"#d97706\"/><text x=\"215\" y=\"214\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><circle cx=\"258\" cy=\"152\" r=\"3.2\" fill=\"#d97706\"/><text x=\"266\" y=\"160\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text><circle cx=\"110\" cy=\"152\" r=\"3.2\" fill=\"#d97706\"/><text x=\"92\" y=\"155\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">D</text><circle cx=\"159\" cy=\"175\" r=\"3.2\" fill=\"#d97706\"/><text x=\"165\" y=\"190\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">O</text><circle cx=\"135\" cy=\"164\" r=\"3.2\" fill=\"#d97706\"/><text x=\"119\" y=\"160\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">E</text><circle cx=\"120\" cy=\"122\" r=\"3.2\" fill=\"#d97706\"/><text x=\"103\" y=\"119\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">F</text><text x=\"79\" y=\"77\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">SD = 36</text><text x=\"10\" y=\"169\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">EF ∥ (SBC)</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Chóp S.ABCD, O tâm đáy, E trung điểm OD, F trên SD sao cho EF song song mặt phẳng (SBC) tô cam</div></div>Dùng tọa độ afin: $A(0;0;0)$, $B(1;0;0)$, $C(1;1;0)$, $D(0;1;0)$, $S(0;0;1)$. Khi đó $E\\left(\\dfrac14;\\dfrac34;0\\right)$ và mặt phẳng $(SBC)$ có phương trình $x+z=1$. Điểm $F\\in SD$ viết $F(0;t;1-t)$; điều kiện $EF\\parallel(SBC)$ cho $-\\dfrac14+(1-t)=0$, tức $t=\\dfrac34$. Vậy $SF=\\dfrac34SD=27\\ \\text{cm}$. Chọn D."
 },
 {
  "id": 6122,
  "type": "fill_blank",
  "content": "Câu 22. Trong mặt phẳng $Oxy$, cho $A(0;4)$, $B(10;14)$, $M(a;b)$ thuộc đường thẳng $d:x-y=0$. Khi $MA+MB$ đạt giá trị nhỏ nhất thì $a+b$ bằng bao nhiêu?",
  "correctAnswer": "14",
  "explanation": "Phản chiếu $A(0;4)$ qua đường thẳng $y=x$ được $A'(4;0)$. Với $M\\in d$, $MA+MB=MA'+MB\\ge A'B$, nhỏ nhất khi $M$ là giao của $A'B$ với $y=x$. Đường $A'B$: $y=\\dfrac73(x-4)$ cắt $y=x$ tại $M(7;7)$, nên $a+b=14$."
 },
 {
  "id": 6123,
  "type": "multiple_choice",
  "content": "Câu 23. Cho hình chóp $S.ABCD$, đáy $ABCD$ là hình vuông cạnh $8\\sqrt{21}$. Mặt phẳng $(SAB)$ vuông góc với mặt phẳng đáy và tam giác $SAB$ đều. Khoảng cách từ $C$ đến mặt phẳng $(SBD)$ bằng bao nhiêu?",
  "options": [
   "A. $24$.",
   "B. $12$.",
   "C. $26$.",
   "D. $18$."
  ],
  "correctAnswer": "A",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"127,52 52,198 202,198\" fill=\"rgba(37,99,235,.08)\"/><polygon points=\"127,52 202,198 104,150\" fill=\"rgba(217,119,6,.13)\"/><line x1=\"52\" y1=\"198\" x2=\"104\" y2=\"150\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"104\" y1=\"150\" x2=\"254\" y2=\"150\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"127\" y1=\"52\" x2=\"104\" y2=\"150\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"52\" y1=\"198\" x2=\"202\" y2=\"198\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"202\" y1=\"198\" x2=\"254\" y2=\"150\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"127\" y1=\"52\" x2=\"52\" y2=\"198\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"127\" y1=\"52\" x2=\"202\" y2=\"198\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"127\" y1=\"52\" x2=\"254\" y2=\"150\" stroke=\"#93c5fd\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"127\" y1=\"52\" x2=\"127\" y2=\"198\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><polyline points=\"138,198 138,187 127,187\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><line x1=\"254\" y1=\"150\" x2=\"186\" y2=\"138\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><polyline points=\"176.87,131.95 182.92000000000002,122.82 192.05,128.87\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><circle cx=\"127\" cy=\"52\" r=\"3.2\" fill=\"#d97706\"/><text x=\"123\" y=\"43\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">S</text><circle cx=\"52\" cy=\"198\" r=\"3.2\" fill=\"#d97706\"/><text x=\"35\" y=\"214\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><circle cx=\"202\" cy=\"198\" r=\"3.2\" fill=\"#d97706\"/><text x=\"209\" y=\"214\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><circle cx=\"254\" cy=\"150\" r=\"3.2\" fill=\"#d97706\"/><text x=\"262\" y=\"158\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text><circle cx=\"104\" cy=\"150\" r=\"3.2\" fill=\"#d97706\"/><text x=\"86\" y=\"153\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">D</text><circle cx=\"127\" cy=\"198\" r=\"3.2\" fill=\"#d97706\"/><text x=\"122\" y=\"216\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">M</text><circle cx=\"186\" cy=\"138\" r=\"3.2\" fill=\"#d97706\"/><text x=\"170\" y=\"132\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">H</text><text x=\"111\" y=\"232\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">8√21</text><text x=\"214\" y=\"178\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">d(C,(SBD))</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Đáy vuông cạnh 8√21, tam giác SAB đều vuông góc đáy, CH là khoảng cách từ C đến mặt phẳng (SBD) tô cam</div></div>Đặt $A(-4\\sqrt{21};0;0)$, $B(4\\sqrt{21};0;0)$, $C(4\\sqrt{21};8\\sqrt{21};0)$, $D(-4\\sqrt{21};8\\sqrt{21};0)$; vì $(SAB)$ vuông góc đáy và $SAB$ đều nên $S(0;0;12\\sqrt7)$. Mặt phẳng $(SBD)$ có phương trình $\\sqrt3x+\\sqrt3y+z-12\\sqrt7=0$. Khoảng cách từ $C$ tới mặt phẳng này bằng $\\dfrac{|12\\sqrt7+24\\sqrt7-12\\sqrt7|}{\\sqrt{3+3+1}}=24$. Chọn A."
 },
 {
  "id": 6124,
  "type": "multiple_choice",
  "content": "Câu 24. Cho khối chóp $S.ABC$ có $E,F,I$ lần lượt là trung điểm các cạnh $AB,BC,CA$ thỏa mãn: $IF=SE$, $IE=SF$, $EF=SI$. Biết $SA=36a$, $SB=40a$, $SC=23a$, thể tích khối chóp $SIEF$ bằng",
  "options": [
   "A. $690a^3$.",
   "B. $1380a^3$.",
   "C. $1368a^3$.",
   "D. $1280a^3$."
  ],
  "correctAnswer": "B",
  "explanation": "$IF$ là đường trung bình nên $IF=\\dfrac{AB}{2}$; điều kiện $IF=SE$ (trung tuyến) cho $AB^2=SA^2+SB^2$, tức $SA\\perp SB$. Tương tự $SB\\perp SC$, $SC\\perp SA$. Thể tích $V_{SABC}=\\dfrac{36a\\cdot40a\\cdot23a}{6}=5520a^3$, và tứ diện $SIEF$ có thể tích bằng $\\dfrac14V_{SABC}=1380a^3$. Chọn B."
 },
 {
  "id": 6125,
  "type": "multiple_choice",
  "content": "Câu 25. Cho hình chóp $S.ABC$ có $SA=SB=SC=16a$, $\\widehat{ASB}=60^\\circ$, $\\widehat{BSC}=90^\\circ$, $\\widehat{CSA}=120^\\circ$. Mặt phẳng $(\\alpha)$ thay đổi cắt hình cầu ngoại tiếp hình chóp $SABC$ theo đường tròn có đường kính lớn nhất bằng",
  "options": [
   "A. $36a$.",
   "B. $28a$.",
   "C. $30a$.",
   "D. $32a$."
  ],
  "correctAnswer": "D",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><circle cx=\"160\" cy=\"122\" r=\"86\" fill=\"rgba(37,99,235,.08)\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><ellipse cx=\"160\" cy=\"122\" rx=\"86\" ry=\"25\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2.5\"/><line x1=\"235\" y1=\"79\" x2=\"85\" y2=\"165\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"98\" y1=\"48\" x2=\"85\" y2=\"165\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"98\" y1=\"48\" x2=\"235\" y2=\"79\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"98\" y1=\"48\" x2=\"226\" y2=\"176\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"235\" y1=\"79\" x2=\"226\" y2=\"176\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"226\" y1=\"176\" x2=\"85\" y2=\"165\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"160\" y1=\"122\" x2=\"98\" y2=\"48\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"160\" y1=\"122\" x2=\"235\" y2=\"79\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"160\" y1=\"122\" x2=\"226\" y2=\"176\" stroke=\"#93c5fd\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"160\" y1=\"122\" x2=\"85\" y2=\"165\" stroke=\"#93c5fd\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><circle cx=\"160\" cy=\"122\" r=\"3.2\" fill=\"#d97706\"/><text x=\"144\" y=\"138\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">O</text><circle cx=\"98\" cy=\"48\" r=\"3.2\" fill=\"#d97706\"/><text x=\"92\" y=\"39\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">S</text><circle cx=\"235\" cy=\"79\" r=\"3.2\" fill=\"#d97706\"/><text x=\"243\" y=\"83\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><circle cx=\"226\" cy=\"176\" r=\"3.2\" fill=\"#d97706\"/><text x=\"234\" y=\"188\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><circle cx=\"85\" cy=\"165\" r=\"3.2\" fill=\"#d97706\"/><text x=\"67\" y=\"177\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text><text x=\"95\" y=\"81\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">16a</text><text x=\"118\" y=\"166\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">đường tròn lớn</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Mặt cầu ngoại tiếp tâm O bán kính 16a, SA = SB = SC = 16a, thiết diện lớn nhất là đường tròn lớn</div></div>Đặt $\\vec{SA},\\vec{SB},\\vec{SC}$ có độ dài $16a$ và các tích vô hướng lần lượt $128a^2$, $0$, $-128a^2$. Điểm $O$ thỏa $\\overrightarrow{SO}=\\overrightarrow{SA}+\\overrightarrow{SC}$ có $OS=OA=OB=OC=16a$, nên là tâm mặt cầu ngoại tiếp, bán kính $16a$. Đường tròn thiết diện lớn nhất là đường tròn lớn, đường kính $32a$. Chọn D."
 },
 {
  "id": 6126,
  "type": "multiple_choice",
  "content": "Câu 26. Trong không gian tọa độ $Oxyz$, cho mặt cầu $(S):x^2+y^2+z^2-8x+8y-4z+35=0$. Gọi $M$ là điểm di động trên mặt cầu. Độ dài đoạn $OM$ đạt giá trị nhỏ nhất bằng bao nhiêu?",
  "options": [
   "A. $7$.",
   "B. $6$.",
   "C. $5$.",
   "D. $8$."
  ],
  "correctAnswer": "C",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><line x1=\"62\" y1=\"196\" x2=\"157\" y2=\"196\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"157,196 145,191 145,201\" fill=\"#1e3a8a\"/><text x=\"162\" y=\"210\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">x</text><line x1=\"62\" y1=\"196\" x2=\"114\" y2=\"158\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"114,158 103,159 107,169\" fill=\"#1e3a8a\"/><text x=\"119\" y=\"156\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">y</text><line x1=\"62\" y1=\"196\" x2=\"62\" y2=\"101\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"62,101 57,113 67,113\" fill=\"#1e3a8a\"/><text x=\"47\" y=\"99\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">z</text><circle cx=\"62\" cy=\"196\" r=\"3.2\" fill=\"#d97706\"/><text x=\"46\" y=\"212\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">O</text><circle cx=\"218\" cy=\"92\" r=\"29\" fill=\"rgba(217,119,6,.13)\" stroke=\"#d97706\" stroke-width=\"2.5\"/><ellipse cx=\"218\" cy=\"92\" rx=\"29\" ry=\"9\" fill=\"none\" stroke=\"#93c5fd\" stroke-width=\"1.8\" stroke-dasharray=\"5 4\"/><line x1=\"62\" y1=\"196\" x2=\"218\" y2=\"92\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"62\" y1=\"196\" x2=\"194\" y2=\"108\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"194\" y1=\"108\" x2=\"218\" y2=\"92\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><circle cx=\"218\" cy=\"92\" r=\"3.2\" fill=\"#d97706\"/><text x=\"194\" y=\"54\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">I(4;-4;2)</text><circle cx=\"194\" cy=\"108\" r=\"3.2\" fill=\"#d97706\"/><text x=\"176\" y=\"124\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">M</text><text x=\"120\" y=\"136\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">OI = 6</text><text x=\"214\" y=\"126\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">R = 1</text><text x=\"98\" y=\"174\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">OM nhỏ nhất = 5</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Mặt cầu tâm I(4;-4;2) bán kính R = 1, M gần O nhất nằm trên đoạn OI, OM = OI − R = 5</div></div>Mặt cầu có tâm $I(4;-4;2)$ và bán kính $R=\\sqrt{16+16+4-35}=1$. $OI=\\sqrt{16+16+4}=6$ nên $OM$ nhỏ nhất bằng $OI-R=5$. Chọn C."
 },
 {
  "id": 6127,
  "type": "multiple_choice",
  "content": "Câu 27. Trong không gian tọa độ $Oxyz$, cho các điểm $E(1;-1;0)$, $F(-2;-1;3)$. Gọi $M$ là điểm thỏa mãn $MF=2ME$ và $N(a;b;c)$ là điểm thay đổi trên mặt phẳng $(P):x-2y+2z+7=0$ sao cho độ dài đoạn thẳng $MN$ nhỏ nhất. Khi đó, $a+5b-2c$ bằng bao nhiêu?",
  "options": [
   "A. $12$.",
   "B. $10$.",
   "C. $13$.",
   "D. $11$."
  ],
  "correctAnswer": "A",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"120,196 292,196 262,146 92,146\" fill=\"rgba(217,119,6,.13)\"/><line x1=\"120\" y1=\"196\" x2=\"292\" y2=\"196\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"292\" y1=\"196\" x2=\"262\" y2=\"146\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"262\" y1=\"146\" x2=\"92\" y2=\"146\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"92\" y1=\"146\" x2=\"120\" y2=\"196\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"270\" y=\"142\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">(P)</text><circle cx=\"128\" cy=\"82\" r=\"46\" fill=\"rgba(37,99,235,.08)\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><ellipse cx=\"128\" cy=\"82\" rx=\"46\" ry=\"14\" fill=\"none\" stroke=\"#93c5fd\" stroke-width=\"1.8\" stroke-dasharray=\"5 4\"/><line x1=\"128\" y1=\"82\" x2=\"188\" y2=\"172\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"155\" y1=\"122\" x2=\"188\" y2=\"172\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><polyline points=\"181.95,162.87 192.95,162.87 199,172\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><line x1=\"128\" y1=\"82\" x2=\"155\" y2=\"122\" stroke=\"#93c5fd\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><circle cx=\"128\" cy=\"82\" r=\"3.2\" fill=\"#d97706\"/><text x=\"112\" y=\"76\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">I</text><circle cx=\"155\" cy=\"122\" r=\"3.2\" fill=\"#d97706\"/><text x=\"163\" y=\"118\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">M</text><circle cx=\"188\" cy=\"172\" r=\"3.2\" fill=\"#d97706\"/><text x=\"196\" y=\"186\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">N</text><circle cx=\"102\" cy=\"108\" r=\"3.2\" fill=\"#d97706\"/><text x=\"85\" y=\"120\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">E</text><circle cx=\"162\" cy=\"56\" r=\"3.2\" fill=\"#d97706\"/><text x=\"169\" y=\"50\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">F</text><text x=\"78\" y=\"86\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">R = 2√2</text><text x=\"180\" y=\"146\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">MN nhỏ nhất</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Quỹ tích M là mặt cầu Apollonius tâm I bán kính 2√2, N là hình chiếu của I lên (P), MN nhỏ nhất trên đường IN</div></div>Quỹ tích $M$ thỏa $MF=2ME$ là mặt cầu Apollonius tâm $I(2;-1;-1)$, bán kính $R=\\dfrac{2EF}{3}=2\\sqrt2$. Khoảng cách từ $I$ tới $(P)$ bằng $3>R$; cặp điểm gần nhất nằm trên đường vuông góc với $(P)$ qua $I$, và $N$ là hình chiếu của $I$ lên $(P)$: $N(1;1;-3)$. Vậy $a+5b-2c=1+5+6=12$. Chọn A."
 },
 {
  "id": 6128,
  "type": "fill_blank",
  "content": "Câu 28. Trong không gian $Oxyz$, cho các điểm $E(-3;7;2)$, $F(4;-3;0)$, $K(2;5;4)$. Gọi $M$ là điểm di động trên mặt phẳng $(\\alpha):2x-2y+z-10=0$. Giá trị nhỏ nhất của $\\left|\\overrightarrow{ME}+\\overrightarrow{MF}+\\overrightarrow{MK}\\right|$ bằng bao nhiêu?",
  "correctAnswer": "12",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"70,214 300,214 268,162 40,162\" fill=\"rgba(217,119,6,.13)\"/><line x1=\"70\" y1=\"214\" x2=\"300\" y2=\"214\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"300\" y1=\"214\" x2=\"268\" y2=\"162\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"268\" y1=\"162\" x2=\"40\" y2=\"162\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"40\" y1=\"162\" x2=\"70\" y2=\"214\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"276\" y=\"158\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">(α)</text><polygon points=\"66,64 256,78 162,34\" fill=\"rgba(37,99,235,.08)\"/><line x1=\"66\" y1=\"64\" x2=\"256\" y2=\"78\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"256\" y1=\"78\" x2=\"162\" y2=\"34\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"162\" y1=\"34\" x2=\"66\" y2=\"64\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"66\" y1=\"64\" x2=\"209\" y2=\"56\" stroke=\"#93c5fd\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"256\" y1=\"78\" x2=\"114\" y2=\"49\" stroke=\"#93c5fd\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"162\" y1=\"34\" x2=\"161\" y2=\"71\" stroke=\"#93c5fd\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"161\" y1=\"59\" x2=\"161\" y2=\"178\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><polyline points=\"172,178 172,167 161,167\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><circle cx=\"66\" cy=\"64\" r=\"3.2\" fill=\"#d97706\"/><text x=\"49\" y=\"74\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">E</text><circle cx=\"256\" cy=\"78\" r=\"3.2\" fill=\"#d97706\"/><text x=\"264\" y=\"86\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">F</text><circle cx=\"162\" cy=\"34\" r=\"3.2\" fill=\"#d97706\"/><text x=\"158\" y=\"24\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">K</text><circle cx=\"161\" cy=\"59\" r=\"3.2\" fill=\"#d97706\"/><text x=\"169\" y=\"55\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">G</text><circle cx=\"161\" cy=\"178\" r=\"3.2\" fill=\"#d97706\"/><text x=\"169\" y=\"192\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">M ≡ H</text><text x=\"171\" y=\"120\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">GH = 4</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: G là trọng tâm tam giác EFK, tổng vectơ bằng 3·MG nên nhỏ nhất khi M là hình chiếu H của G lên (α)</div></div>Gọi $G$ là trọng tâm tam giác $EFK$: $G(1;3;2)$. Ta có $\\overrightarrow{ME}+\\overrightarrow{MF}+\\overrightarrow{MK}=3\\overrightarrow{MG}$, nên độ dài nhỏ nhất bằng $3$ lần khoảng cách từ $G$ tới $(\\alpha)$: $3\\cdot\\dfrac{|2-6+2-10|}{3}=12$."
 },
 {
  "id": 6129,
  "type": "multiple_choice",
  "content": "Câu 29. Trong không gian $Oxyz$, cho đường thẳng $\\Delta:\\begin{cases}x=1-t\\\\y=3+3t\\\\z=3+2t\\end{cases}$ và các điểm $E(-1;3;2)$, $F(0;2;1)$. Mặt phẳng $(P)$ chứa đường thẳng $\\Delta$ và song song với $EF$ có phương trình là",
  "options": [
   "A. $x-y+2z+4=0$.",
   "B. $x+y+2z-4=0$.",
   "C. $x-y+2z-4=0$.",
   "D. $x-y+z-4=0$."
  ],
  "correctAnswer": "C",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><line x1=\"48\" y1=\"206\" x2=\"143\" y2=\"206\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"143,206 131,201 131,211\" fill=\"#1e3a8a\"/><text x=\"148\" y=\"220\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">x</text><line x1=\"48\" y1=\"206\" x2=\"100\" y2=\"168\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"100,168 89,169 93,179\" fill=\"#1e3a8a\"/><text x=\"105\" y=\"166\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">y</text><line x1=\"48\" y1=\"206\" x2=\"48\" y2=\"111\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"48,111 43,123 53,123\" fill=\"#1e3a8a\"/><text x=\"33\" y=\"109\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">z</text><circle cx=\"48\" cy=\"206\" r=\"3.2\" fill=\"#d97706\"/><text x=\"32\" y=\"222\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">O</text><polygon points=\"110,190 300,150 268,58 78,98\" fill=\"rgba(217,119,6,.13)\"/><line x1=\"110\" y1=\"190\" x2=\"300\" y2=\"150\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"300\" y1=\"150\" x2=\"268\" y2=\"58\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"268\" y1=\"58\" x2=\"78\" y2=\"98\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"78\" y1=\"98\" x2=\"110\" y2=\"190\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"276\" y=\"54\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">(P)</text><line x1=\"128\" y1=\"172\" x2=\"252\" y2=\"84\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><text x=\"260\" y=\"82\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">Δ</text><circle cx=\"190\" cy=\"128\" r=\"3.2\" fill=\"#d97706\"/><text x=\"198\" y=\"142\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">(1;3;3)</text><line x1=\"66\" y1=\"52\" x2=\"140\" y2=\"30\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><polygon points=\"140,30 128,28 133,38\" fill=\"#1e3a8a\"/><circle cx=\"66\" cy=\"52\" r=\"3.2\" fill=\"#d97706\"/><text x=\"49\" y=\"64\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">E</text><circle cx=\"140\" cy=\"30\" r=\"3.2\" fill=\"#d97706\"/><text x=\"147\" y=\"26\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">F</text><text x=\"79\" y=\"29\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">EF ∥ (P)</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Mặt phẳng (P) chứa đường thẳng Δ qua (1;3;3) và song song với EF</div></div>$\\Delta$ có vectơ chỉ phương $(-1;3;2)$ và $\\overrightarrow{EF}=(1;-1;-1)$; vectơ pháp tuyến của $(P)$ là tích có hướng $(-1;1;-2)$, lấy $(1;-1;2)$. Mặt phẳng qua điểm $(1;3;3)\\in\\Delta$ có phương trình $x-y+2z-4=0$. Chọn C."
 },
 {
  "id": 6130,
  "type": "multiple_choice",
  "content": "Câu 30. Trong không gian $Oxyz$, cho các đường thẳng $d:\\begin{cases}x=1+t\\\\y=2-t\\\\z=t\\end{cases}$ và $d':\\begin{cases}x=2t'\\\\y=1+t'\\\\z=2+t'\\end{cases}$. Đường vuông góc chung của $d$ và $d'$ có phương trình là",
  "options": [
   "A. $\\dfrac{x-2}{2}=\\dfrac{y-1}{-1}=\\dfrac{z-1}{-3}$.",
   "B. $\\dfrac{x-4}{-2}=\\dfrac{y}{-1}=\\dfrac{z-2}{3}$.",
   "C. $\\dfrac{x}{2}=\\dfrac{y}{-1}=\\dfrac{z+1}{3}$.",
   "D. $\\dfrac{x-1}{-2}=\\dfrac{y-2}{1}=\\dfrac{z}{3}$."
  ],
  "correctAnswer": "A",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><line x1=\"32\" y1=\"202\" x2=\"278\" y2=\"78\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"286\" y=\"76\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">d</text><line x1=\"52\" y1=\"42\" x2=\"288\" y2=\"162\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"296\" y=\"174\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">d'</text><line x1=\"140\" y1=\"147\" x2=\"216\" y2=\"125\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><polyline points=\"149.79,142.05 160.35,145.13000000000002 150.56,150.08\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><polyline points=\"206.21,129.95 195.65,126.86999999999999 205.44,121.92\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><circle cx=\"140\" cy=\"147\" r=\"3.2\" fill=\"#d97706\"/><text x=\"88\" y=\"167\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">(2;1;1)</text><circle cx=\"216\" cy=\"125\" r=\"3.2\" fill=\"#d97706\"/><text x=\"192\" y=\"113\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">(1; 3/2; 5/2)</text><text x=\"112\" y=\"162\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">đường vuông góc chung</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Đường vuông góc chung (cam) nối điểm (2;1;1) trên d với (1; 3/2; 5/2) trên d', vuông góc cả hai đường</div></div>Đường thẳng ở phương án A qua $(2;1;1)\\in d$, có vectơ chỉ phương $(2;-1;-3)$ vuông góc với cả hai vectơ chỉ phương $(1;-1;1)$ của $d$ và $(2;1;1)$ của $d'$, đồng thời cắt $d'$ tại $(1;\\frac32;\\frac52)$. Đó là đường vuông góc chung. Chọn A."
 },
 {
  "id": 6131,
  "type": "multiple_choice",
  "content": "Câu 31. Một quả bóng được khâu bởi 32 miếng da gồm hai loại. Loại thứ nhất là các miếng ngũ giác đều màu đen, loại thứ hai gồm các miếng lục giác đều màu trắng. Tất cả các miếng da có độ dài cạnh bằng nhau. Mỗi ngũ giác đều màu đen có các cạnh là cạnh chung với các lục giác đều màu trắng, mỗi lục giác đều màu trắng có đúng 3 cạnh chung với các ngũ giác đều màu đen. Gọi $m,n$ lần lượt là số ngũ giác đều màu đen và lục giác đều màu trắng. Khi đó, $2m+3n$ bằng",
  "options": [
   "A. $80$.",
   "B. $84$.",
   "C. $86$.",
   "D. $92$."
  ],
  "correctAnswer": "B",
  "explanation": "Đếm các cạnh chung giữa ngũ giác đen và lục giác trắng theo hai cách: $5m=3n$. Cùng với $m+n=32$ được $m=12$, $n=20$. Vậy $2m+3n=24+60=84$. Chọn B."
 },
 {
  "id": 6132,
  "type": "multiple_choice",
  "content": "Câu 32. Có hai đội bóng bàn $A$ và $B$, mỗi vận động viên của đội $A$ thi đấu với mỗi vận động viên của đội $B$ một trận. Tổng số trận đấu bằng 2 lần tổng số vận động viên của hai đội. Số vận động viên của đội $A$ nhiều hơn số vận động viên của đội $B$. Tổng số vận động viên của hai đội thuộc khoảng nào dưới đây?",
  "options": [
   "A. $(7;9)$.",
   "B. $(9;15)$.",
   "C. $(8;10)$.",
   "D. $(12;30)$."
  ],
  "correctAnswer": "C",
  "explanation": "Gọi số vận động viên hai đội là $a>b\\ge1$. Điều kiện $ab=2(a+b)$ tương đương $(a-2)(b-2)=4$. Các cặp nguyên dương với $a>b$ là $(a;b)=(6;3)$ và $(4;4)$ (loại vì $a>b$), nên tổng số vận động viên bằng $9\\in(8;10)$. Chọn C."
 },
 {
  "id": 6133,
  "type": "multiple_choice",
  "content": "Câu 33. Minh và Cường gọi điện đến bạn của mình (bạn của Minh và Cường là khác nhau). Nhưng cả hai đều quên chữ số cuối số điện thoại của bạn mình. Họ đều thử ngẫu nhiên các chữ số từ 0 đến 9 và không lặp lại các chữ số đã thử. Xác suất để ít nhất một trong hai người gọi đúng số điện thoại của bạn mình mà không cần thử quá hai lần bằng bao nhiêu?",
  "options": [
   "A. $\\dfrac{9}{25}$.",
   "B. $\\dfrac{16}{25}$.",
   "C. $\\dfrac{11}{30}$.",
   "D. $\\dfrac{2}{3}$."
  ],
  "correctAnswer": "A",
  "explanation": "Mỗi người gọi đúng trong tối đa hai lần thử với xác suất $\\dfrac{2}{10}=\\dfrac15$, độc lập với người kia. Xác suất ít nhất một người thành công là $1-\\left(\\dfrac45\\right)^2=\\dfrac9{25}$. Chọn A."
 },
 {
  "id": 6134,
  "type": "multiple_choice",
  "content": "Câu 34. Trong không gian $Oxyz$, cho mặt cầu $(S)$ có tâm $I(a;b;c)$, bán kính $R$ thỏa mãn $I$ thuộc đường thẳng $d:\\begin{cases}x=1+4t\\\\y=2-t\\\\z=-1+2t\\end{cases}$. Khi $(S)$ tiếp xúc với các mặt phẳng $(Oxy)$, $(Oyz)$, $(Ozx)$ thì $a+b-c+R$ bằng bao nhiêu?",
  "options": [
   "A. $9$.",
   "B. $6$.",
   "C. $5$.",
   "D. $12$."
  ],
  "correctAnswer": "B",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"92,196 272,196 322,158 142,158\" fill=\"rgba(37,99,235,.05)\"/><line x1=\"92\" y1=\"196\" x2=\"187\" y2=\"196\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"187,196 175,191 175,201\" fill=\"#1e3a8a\"/><text x=\"192\" y=\"210\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">x</text><line x1=\"92\" y1=\"196\" x2=\"144\" y2=\"158\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"144,158 133,159 137,169\" fill=\"#1e3a8a\"/><text x=\"149\" y=\"156\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">y</text><line x1=\"92\" y1=\"196\" x2=\"92\" y2=\"101\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"92,101 87,113 97,113\" fill=\"#1e3a8a\"/><text x=\"77\" y=\"99\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">z</text><circle cx=\"92\" cy=\"196\" r=\"3.2\" fill=\"#d97706\"/><text x=\"76\" y=\"212\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">O</text><text x=\"276\" y=\"212\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">(Oxy)</text><circle cx=\"196\" cy=\"96\" r=\"56\" fill=\"rgba(217,119,6,.13)\" stroke=\"#d97706\" stroke-width=\"2.5\"/><ellipse cx=\"196\" cy=\"96\" rx=\"56\" ry=\"16\" fill=\"none\" stroke=\"#93c5fd\" stroke-width=\"1.8\" stroke-dasharray=\"5 4\"/><line x1=\"120\" y1=\"196\" x2=\"272\" y2=\"44\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><text x=\"280\" y=\"42\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">d</text><line x1=\"196\" y1=\"96\" x2=\"196\" y2=\"152\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"196\" y1=\"96\" x2=\"140\" y2=\"96\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"196\" y1=\"96\" x2=\"236\" y2=\"64\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><circle cx=\"196\" cy=\"152\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"140\" cy=\"96\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"236\" cy=\"64\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"196\" cy=\"96\" r=\"3.2\" fill=\"#d97706\"/><text x=\"166\" y=\"32\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">I(-3;3;-3)</text><text x=\"204\" y=\"128\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">R = 3</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Tâm I(-3;3;-3) trên đường thẳng d, mặt cầu bán kính R = 3 tiếp xúc cả ba mặt phẳng tọa độ</div></div>Tâm $I(1+4t;2-t;-1+2t)$; tiếp xúc với ba mặt phẳng tọa độ nghĩa là $|1+4t|=|2-t|=|-1+2t|=R$. Giá trị chung thỏa cả ba là $t=-1$, cho $I(-3;3;-3)$, $R=3$. Vậy $a+b-c+R=-3+3+3+3=6$. Chọn B."
 },
 {
  "id": 6135,
  "type": "multiple_choice",
  "content": "Câu 35. Trong không gian $Oxyz$, giả sử đài quan sát được đặt ở vị trí $I(-3;4;2)$ và có tầm quan sát với khoảng cách $50\\text{ km}$. Một vật thể chuyển động theo đường thẳng qua điểm $A(1;-7;16)$ và điểm $B(-6;7;2)$. Biết mỗi đơn vị dài trên hệ tọa độ $Oxyz$ ứng với $10\\text{ km}$, độ dài đoạn thẳng mà đài quan sát quan sát được vật thể là",
  "options": [
   "A. $80\\text{ km}$.",
   "B. $76\\text{ km}$.",
   "C. $86\\text{ km}$.",
   "D. $92\\text{ km}$."
  ],
  "correctAnswer": "A",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><circle cx=\"160\" cy=\"124\" r=\"90\" fill=\"rgba(37,99,235,.08)\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><ellipse cx=\"160\" cy=\"124\" rx=\"90\" ry=\"26\" fill=\"none\" stroke=\"#93c5fd\" stroke-width=\"1.8\" stroke-dasharray=\"5 4\"/><line x1=\"28\" y1=\"70\" x2=\"292\" y2=\"70\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"12\" y=\"74\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"299\" y=\"74\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><line x1=\"88\" y1=\"70\" x2=\"232\" y2=\"70\" stroke=\"#d97706\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"160\" y1=\"124\" x2=\"160\" y2=\"70\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><polyline points=\"171,70 171,81 160,81\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><line x1=\"160\" y1=\"124\" x2=\"232\" y2=\"70\" stroke=\"#93c5fd\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><circle cx=\"160\" cy=\"124\" r=\"3.2\" fill=\"#d97706\"/><text x=\"145\" y=\"140\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">I</text><circle cx=\"160\" cy=\"70\" r=\"3.2\" fill=\"#d97706\"/><text x=\"166\" y=\"62\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">H</text><circle cx=\"88\" cy=\"70\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"232\" cy=\"70\" r=\"3.2\" fill=\"#d97706\"/><text x=\"168\" y=\"101\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">30 km</text><text x=\"200\" y=\"101\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">50 km</text><text x=\"140\" y=\"60\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">80 km</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Đài I tầm quan sát 50 km, đường bay AB cách I 30 km, đoạn quan sát được là dây cung dài 80 km</div></div>Khoảng cách từ $I(-3;4;2)$ tới đường thẳng $AB$ bằng $3$ đơn vị, tức $30$ km. Đài quan sát thấy vật thể trên dây cung của hình cầu bán kính $50$ km: độ dài $2\\sqrt{50^2-30^2}=80$ km. Chọn A."
 },
 {
  "id": 6136,
  "type": "fill_blank",
  "content": "Câu 36. Điểm tổng kết năm học của Nam được cho ở bảng dưới đây:<br><table class='w-full text-center border-collapse my-3'><tr><th class='border px-2 py-1'>Môn</th><th class='border px-2 py-1'>Toán</th><th class='border px-2 py-1'>Lý</th><th class='border px-2 py-1'>Hóa</th><th class='border px-2 py-1'>Sinh</th><th class='border px-2 py-1'>Văn</th><th class='border px-2 py-1'>Sử</th><th class='border px-2 py-1'>Địa</th><th class='border px-2 py-1'>Giáo dục kinh tế và pháp luật</th></tr><tr><td class='border px-2 py-1'><b>Điểm</b></td><td class='border px-2 py-1'></td><td class='border px-2 py-1'></td><td class='border px-2 py-1'></td><td class='border px-2 py-1'>9,3</td><td class='border px-2 py-1'>8,2</td><td class='border px-2 py-1'>9,5</td><td class='border px-2 py-1'>9,1</td><td class='border px-2 py-1'>8,6</td></tr></table>Biết rằng điểm trung bình của Nam là 8,8. Điểm Toán, Văn nhân hệ số 2, các môn còn lại hệ số 1. Điểm Toán cao hơn điểm Lý là 0,2 và cao hơn điểm Hóa là 0,3. Điểm Toán của Nam là bao nhiêu?",
  "correctAnswer": "8,9",
  "explanation": "Gọi điểm Toán là $x$ thì điểm Lý là $x-0,2$, điểm Hóa là $x-0,3$. Tổng hệ số là $10$ nên tổng điểm có hệ số bằng $88$: $2x+(x-0,2)+(x-0,3)+9,3+2\\cdot8,2+9,5+9,1+8,6=88$, tức $4x=35,6$. Vậy điểm Toán là $8,9$."
 },
 {
  "id": 6137,
  "type": "multiple_choice",
  "content": "Câu 37. Cho một đa giác đều có 24 đỉnh, chọn ngẫu nhiên 3 đỉnh. Xác suất để các đỉnh được chọn là ba đỉnh của tam giác vuông hoặc cân (làm tròn đến hàng phần trăm) là",
  "options": [
   "A. $0,18$.",
   "B. $0,21$.",
   "C. $0,36$.",
   "D. $0,24$."
  ],
  "correctAnswer": "D",
  "explanation": "Tổng số cách chọn là $\\binom{24}{3}=2024$. Tam giác vuông: chọn đường kính làm cạnh huyền ($12$ cách) và đỉnh thứ ba ($22$ cách), được $264$ tam giác. Tam giác cân: chọn đỉnh cân ($24$ cách) và một cặp đỉnh đối xứng qua đường kính qua đỉnh đó ($11$ cách), được $264$ lần đếm; nhưng $8$ tam giác đều bị đếm $3$ lần nên số tam giác cân là $264-2\\cdot8=248$. Tam giác vuông cân có $24$ tam giác. Vậy số tam giác vuông hoặc cân là $264+248-24=488$, xác suất $\\dfrac{488}{2024}\\approx0,24$. Chọn D."
 },
 {
  "id": 6138,
  "type": "multiple_choice",
  "content": "Câu 38. Bảng dưới đây cho biết số phút tự học Toán ở nhà của các bạn học sinh của trường A trong ngày như sau:<br><table class='w-full text-center border-collapse my-3'><tr><th class='border px-2 py-1'>Số phút</th><th class='border px-2 py-1'>[70;80)</th><th class='border px-2 py-1'>[80;90)</th><th class='border px-2 py-1'>[90;100)</th><th class='border px-2 py-1'>[100;110)</th><th class='border px-2 py-1'>[110;120)</th><th class='border px-2 py-1'>[120;130)</th></tr><tr><td class='border px-2 py-1'><b>Số học sinh</b></td><td class='border px-2 py-1'>300</td><td class='border px-2 py-1'>680</td><td class='border px-2 py-1'>1420</td><td class='border px-2 py-1'>1500</td><td class='border px-2 py-1'>980</td><td class='border px-2 py-1'>520</td></tr></table>Trung vị của mẫu số liệu là",
  "options": [
   "A. $100$.",
   "B. $102$.",
   "C. $103$.",
   "D. $105$."
  ],
  "correctAnswer": "B",
  "explanation": "Tổng số học sinh là $5400$, vị trí trung vị là $2700$. Tần số tích lũy trước nhóm $[100;110)$ là $300+680+1420=2400$, nhóm này có tần số $1500$. Trung vị $=100+10\\cdot\\dfrac{2700-2400}{1500}=102$. Chọn B."
 },
 {
  "id": 6139,
  "type": "multiple_choice",
  "content": "Câu 39. Cho các biến cố $A$ và $B$ thỏa mãn: $P(A)=0,55$; $P(B)=0,65$; $P(A\\cap\\overline{B})=0,25$. Khi đó, $P(A\\mid B)$ bằng",
  "options": [
   "A. $\\dfrac{6}{13}$.",
   "B. $\\dfrac{6}{17}$.",
   "C. $\\dfrac{5}{13}$.",
   "D. $\\dfrac{7}{17}$."
  ],
  "correctAnswer": "A",
  "explanation": "$P(A\\cap B)=P(A)-P(A\\cap\\overline{B})=0,55-0,25=0,30$. Vậy $P(A\\mid B)=\\dfrac{0,30}{0,65}=\\dfrac6{13}$. Chọn A."
 },
 {
  "id": 6140,
  "type": "multiple_choice",
  "content": "Câu 40. Học sinh lớp 12A được ngồi theo hai dãy: dãy trong và dãy ngoài. Dãy trong có 6 nam, 4 nữ; dãy ngoài có 5 nam, 5 nữ. Cô chủ nhiệm chuyển ngẫu nhiên 3 bạn ở dãy trong ra dãy ngoài, sau đó cô gọi ngẫu nhiên một bạn ở dãy ngoài lên bảng. Xác suất cô gọi được bạn nữ lên bảng là bao nhiêu?",
  "options": [
   "A. $\\dfrac{1}{2}$.",
   "B. $\\dfrac{31}{66}$.",
   "C. $\\dfrac{31}{65}$.",
   "D. $\\dfrac{37}{65}$."
  ],
  "correctAnswer": "C",
  "explanation": "Số nữ kì vọng được chuyển ra là $3\\cdot\\dfrac4{10}=1,2$; dãy ngoài sau khi chuyển có $13$ bạn, trong đó kì vọng $5+1,2=6,2$ nữ. Xác suất gọi được nữ là $\\dfrac{6,2}{13}=\\dfrac{31}{65}$. Chọn C."
 },
 {
  "id": 6141,
  "type": "fill_blank",
  "content": "Câu 41. Ở một bên đường của một con đường thẳng người ta trồng cây và các cây đó được đánh số $1;2;3;\\ldots;10000$. Có bao nhiêu bộ gồm 5 cây, mà số thứ tự của các cây đó là các số nguyên tố, chúng lập thành cấp số cộng có công sai $d=6$?",
  "correctAnswer": "1",
  "explanation": "Năm số $p,p+6,p+12,p+18,p+24$ modulo $5$ nhận đủ năm dư khác nhau (vì $6\\equiv1$), nên một số chia hết cho $5$; số nguyên tố đó phải bằng $5$. Bộ duy nhất là $5,11,17,23,29$, đều là số nguyên tố. Có $1$ bộ."
 },
 {
  "id": 6142,
  "type": "fill_blank",
  "content": "Câu 42. Cho hàm số $f(x)=x^3-3x^2+(m-1)x+5m-17$. Tổng các giá trị nguyên của tham số $m$ sao cho hàm số $f(|x|)$ có 5 điểm cực trị bằng bao nhiêu?",
  "correctAnswer": "5",
  "explanation": "$f'(x)=3x^2-6x+m-1$ có hai nghiệm $x=1\\pm\\sqrt{\\dfrac{4-m}{3}}$. Hàm $f(|x|)$ có $5$ điểm cực trị khi $f$ có hai điểm cực trị dương phân biệt (cộng điểm $x=0$ và hai điểm đối xứng): cần $m<4$ và tích hai nghiệm $\\dfrac{m-1}{3}>0$, tức $1&lt;m&lt;4$. Giá trị nguyên $m=2,3$, tổng bằng $5$."
 },
 {
  "id": 6143,
  "type": "multiple_choice",
  "content": "Câu 43. Gọi $x_0$ là hoành độ lớn hơn trong hai giao điểm của parabol $y=x^2+2(m+1)x+m-9$ với trục $Ox$. Với $m\\ge -3$, giá trị lớn nhất của $x_0$ thuộc khoảng nào dưới đây?",
  "options": [
   "A. $(0;2)$.",
   "B. $(2;4)$.",
   "C. $(4;7)$.",
   "D. $(7;12)$."
  ],
  "correctAnswer": "C",
  "explanation": "Hoành độ giao điểm lớn hơn là $x_0=-(m+1)+\\sqrt{m^2+m+10}$, giảm theo $m$ vì đạo hàm $-1+\\dfrac{2m+1}{2\\sqrt{m^2+m+10}}&lt;0$. Với $m\\ge-3$, giá trị lớn nhất đạt tại $m=-3$: $x_0=2+4=6\\in(4;7)$. Chọn C."
 },
 {
  "id": 6144,
  "type": "multiple_choice",
  "content": "Câu 44. Cho hàm số $f(x)=ax^3+bx^2+cx+d$ có đồ thị như hình vẽ. Khẳng định nào dưới đây là đúng?<br><img src='file/hsa26a-cau-44.png' class='mt-4 mb-4 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'>",
  "options": [
   "A. $a>0,\\ b>0,\\ c<0,\\ d<0$.",
   "B. $a>0,\\ b<0,\\ c<0,\\ d<0$.",
   "C. $a<0,\\ b>0,\\ c>0,\\ d<0$.",
   "D. $a<0,\\ b>0,\\ c>0,\\ d>0$."
  ],
  "correctAnswer": "A",
  "explanation": "Đồ thị đi lên ở phía phải nên $a>0$; cắt trục tung dưới gốc tọa độ nên $d=f(0)&lt;0$. Hai điểm cực trị $x=-3$ và $x=1$ là nghiệm của $f'(x)=3ax^2+2bx+c$: tổng $-2=-\\dfrac{2b}{3a}$ cho $b=3a>0$, tích $-3=\\dfrac{c}{3a}$ cho $c=-9a&lt;0$. Chọn A."
 },
 {
  "id": 6145,
  "type": "fill_blank",
  "content": "Câu 45. Để đồ thị hàm số $y=2x^3-3(m+2)x^2+18(m-1)x-8$ tiếp xúc với trục $Ox$ thì tổng các giá trị của tham số $m$ bằng bao nhiêu? (Nhập đáp án dưới dạng phân số tối giản a/b)",
  "correctAnswer": "386/27",
  "explanation": "$y'=6(x-3)(x-m+1)$ nên đồ thị tiếp xúc trục $Ox$ khi cực trị nằm trên trục hoành: $y(3)=27m-62=0$ hoặc $y(m-1)=-(m-2)(m^2-10m+1)=0$. Các giá trị $m$ là $\\dfrac{62}{27}$, $2$ và hai nghiệm của $m^2-10m+1=0$ (tổng $10$). Tổng tất cả bằng $\\dfrac{62}{27}+2+10=\\dfrac{386}{27}$."
 },
 {
  "id": 6146,
  "type": "fill_blank",
  "content": "Câu 46. Trong không gian $Oxyz$, cho các điểm $P(2;2;4)$, $Q(8;10;2)$. Gọi $M,N$ là các điểm di động trên mặt phẳng $(Oxy)$ sao cho độ dài $MN=2$. Tổng $PM+QN$ đạt giá trị nhỏ nhất bằng bao nhiêu?",
  "correctAnswer": "10",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"40,196 300,196 262,140 6,140\" fill=\"rgba(217,119,6,.13)\"/><line x1=\"40\" y1=\"196\" x2=\"300\" y2=\"196\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"300\" y1=\"196\" x2=\"262\" y2=\"140\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"262\" y1=\"140\" x2=\"6\" y2=\"140\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"6\" y1=\"140\" x2=\"40\" y2=\"196\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"270\" y=\"136\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">(Oxy)</text><line x1=\"92\" y1=\"58\" x2=\"92\" y2=\"214\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"87\" y1=\"97\" x2=\"97\" y2=\"97\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"87\" y1=\"175\" x2=\"97\" y2=\"175\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"92\" y1=\"58\" x2=\"152\" y2=\"162\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"92\" y1=\"214\" x2=\"152\" y2=\"162\" stroke=\"#93c5fd\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"258\" y1=\"64\" x2=\"190\" y2=\"154\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"152\" y1=\"162\" x2=\"190\" y2=\"154\" stroke=\"#d97706\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"92\" cy=\"58\" r=\"3.2\" fill=\"#d97706\"/><text x=\"76\" y=\"62\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">P</text><circle cx=\"92\" cy=\"214\" r=\"3.2\" fill=\"#d97706\"/><text x=\"72\" y=\"226\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">P'</text><circle cx=\"152\" cy=\"162\" r=\"3.2\" fill=\"#d97706\"/><text x=\"146\" y=\"182\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">M</text><circle cx=\"190\" cy=\"154\" r=\"3.2\" fill=\"#d97706\"/><text x=\"194\" y=\"174\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">N</text><circle cx=\"258\" cy=\"64\" r=\"3.2\" fill=\"#d97706\"/><text x=\"266\" y=\"68\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">Q</text><text x=\"155\" y=\"148\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">MN = 2</text><text x=\"4\" y=\"72\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">phản chiếu qua (Oxy)</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: P phản chiếu qua (Oxy) thành P', M và N trên (Oxy) với MN = 2, PM + QN nhỏ nhất bằng 10</div></div>Phản chiếu $P$ qua $(Oxy)$ được $P'(2;2;-4)$ thì $PM=P'M$. Đặt $\\vec v=\\overrightarrow{MN}$, $|\\vec v|=2$ nằm ngang. $PM+QN=|M-P'|+|M+\\vec v-Q|\\ge |(Q-\\vec v)-P'|$. Vectơ $\\overrightarrow{P'Q}=(6;8;6)$; chọn $\\vec v$ cùng hướng hình chiếu ngang $(6;8)$ với $|\\vec v|=2$ làm biểu thức dưới căn nhỏ nhất: $\\sqrt{(6-1,2)^2+(8-1,6)^2+6^2}=10$, và dấu bằng đạt được với $M$ trên đoạn nối tương ứng cắt $(Oxy)$. Giá trị nhỏ nhất bằng $10$."
 },
 {
  "id": 6147,
  "type": "multiple_choice",
  "content": "Câu 47. Bảng dưới đây cho biết số giờ tự học Toán của các bạn lớp 12A trong 1 ngày:<br><table class='w-full text-center border-collapse my-3'><tr><th class='border px-2 py-1'>Thời gian (giờ)</th><th class='border px-2 py-1'>[0;1)</th><th class='border px-2 py-1'>[1;2)</th><th class='border px-2 py-1'>[2;3)</th><th class='border px-2 py-1'>[3;4)</th><th class='border px-2 py-1'>[4;5)</th></tr><tr><td class='border px-2 py-1'><b>Số học sinh</b></td><td class='border px-2 py-1'>1</td><td class='border px-2 py-1'>9</td><td class='border px-2 py-1'>10</td><td class='border px-2 py-1'>9</td><td class='border px-2 py-1'>1</td></tr></table>Khoảng tứ phân vị của mẫu số liệu trên bằng bao nhiêu? (Kết quả làm tròn đến chữ số thập phân thứ tư)",
  "options": [
   "A. $1,5556$.",
   "B. $1,3256$.",
   "C. $1,6554$.",
   "D. $1,7000$."
  ],
  "correctAnswer": "A",
  "explanation": "Có $n=30$ học sinh. Tứ phân vị thứ nhất ở vị trí $7,5$, thuộc nhóm $[1;2)$: $Q_1=1+\\dfrac{7,5-1}{9}\\approx1,7222$. Tứ phân vị thứ ba ở vị trí $22,5$, thuộc nhóm $[3;4)$: $Q_3=3+\\dfrac{22,5-20}{9}\\approx3,2778$. Khoảng tứ phân vị $Q_3-Q_1\\approx1,5556$. Chọn A."
 },
 {
  "id": 6148,
  "type": "fill_blank",
  "content": "Câu 48. Cho hàm số $f(x)=\\log_2\\dfrac{x^2+x+2}{2x^2-x+1}$. Giá trị của $f(1)$ bằng bao nhiêu?",
  "correctAnswer": "1",
  "explanation": "$f(1)=\\log_2\\dfrac{1+1+2}{2-1+1}=\\log_2 2=1$."
 },
 {
  "id": 6149,
  "type": "multiple_choice",
  "content": "Câu 49. Cho hàm số $f(x)=\\log_2\\dfrac{x^2+x+2}{2x^2-x+1}$. Giá trị của $f'(2)$ bằng bao nhiêu?",
  "options": [
   "A. $\\dfrac{3}{8\\ln 2}$.",
   "B. $-\\dfrac{2}{7\\ln 2}$.",
   "C. $-\\dfrac{1}{2\\ln 2}$.",
   "D. $-\\dfrac{3}{8\\ln 2}$."
  ],
  "correctAnswer": "D",
  "explanation": "$f'(x)=\\dfrac{1}{\\ln2}\\left(\\dfrac{2x+1}{x^2+x+2}-\\dfrac{4x-1}{2x^2-x+1}\\right)$. Tại $x=2$: $f'(2)=\\dfrac1{\\ln2}\\left(\\dfrac58-\\dfrac77\\right)=\\dfrac1{\\ln2}\\left(-\\dfrac38\\right)=-\\dfrac{3}{8\\ln2}$. Chọn D."
 },
 {
  "id": 6150,
  "type": "multiple_choice",
  "content": "Câu 50. Cho hàm số $f(x)=\\log_2\\dfrac{x^2+x+2}{2x^2-x+1}$. Nếu $g(x)=2x^2-4x-2$, tổng các nghiệm của phương trình $f(x)=g(x)$ bằng bao nhiêu?",
  "options": [
   "A. $1$.",
   "B. $2$.",
   "C. $5-\\sqrt{2}$.",
   "D. $3$."
  ],
  "correctAnswer": "B",
  "explanation": "Đặt $A=x^2+x+2$, $B=2x^2-x+1$; ta có $B-A=x^2-2x-1=\\dfrac{g(x)}2$. Nếu $g(x)>0$ thì $B>A$ nên $f(x)=\\log_2\\dfrac{A}{B}&lt;0&lt;g(x)$; nếu $g(x)&lt;0$ thì $f(x)>0>g(x)$. Vậy phương trình chỉ có nghiệm khi $g(x)=0$, tức $x=1\\pm\\sqrt2$, tổng hai nghiệm bằng $2$. Chọn B."
 }
];
