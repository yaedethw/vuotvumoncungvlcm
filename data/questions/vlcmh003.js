// Câu hỏi của đề vlcmh003 — tách riêng để web chỉ tải khi học sinh mở đề này.
(window.allExamsData = window.allExamsData || {})["vlcmh003"] = [
 {
  "id": 6301,
  "type": "multiple_choice",
  "content": "Câu 1. Có bao nhiêu số nguyên dương $m \\le 10$ thỏa mãn $f(x)=x^2-2x+m^2-3m-4 \\ge 0$ với mọi $x \\in [2;+\\infty)$?",
  "options": [
   "A. $6$.",
   "B. $7$.",
   "C. $8$.",
   "D. $5$."
  ],
  "correctAnswer": "B",
  "explanation": "Parabol có đỉnh tại $x=1$ nên $f$ đồng biến trên $[2;+\\infty)$, giá trị nhỏ nhất là $f(2)=m^2-3m-4$. Cần $m^2-3m-4\\ge 0$, tức $m\\le -1$ hoặc $m\\ge 4$. Với $m$ nguyên dương, $m\\le 10$ ta được $m\\in\\{4;5;\\dots;10\\}$, gồm $7$ số."
 },
 {
  "id": 6302,
  "type": "fill_blank",
  "content": "Câu 2. Cho tam giác $ABC$ không là tam giác vuông. Giá trị của $P=\\dfrac{\\tan A+\\tan B+\\tan C}{\\tan A \\cdot \\tan B \\cdot \\tan C}$ bằng bao nhiêu?",
  "correctAnswer": "1",
  "explanation": "Vì $A+B+C=\\pi$ nên $\\tan(A+B)=-\\tan C$, suy ra $\\tan A+\\tan B=-\\tan C(1-\\tan A\\tan B)$, tức $\\tan A+\\tan B+\\tan C=\\tan A\\tan B\\tan C$. Do đó $P=1$."
 },
 {
  "id": 6303,
  "type": "fill_blank",
  "content": "Câu 3. Trong các dãy số dưới đây, có bao nhiêu dãy số bị chặn? 1) Dãy số $(u_n)$ với $u_n=\\dfrac{1}{1.2}+\\dfrac{1}{2.3}+\\cdots+\\dfrac{1}{n(n+1)}$. 2) Dãy số $(v_n)$ với $v_n=\\dfrac{1}{2^2}+\\dfrac{1}{3^2}+\\cdots+\\dfrac{1}{(n+1)^2}$. 3) Dãy số $(x_n)$ với $x_n=\\dfrac{n^2+4}{n-1}$. 4) Dãy số $(y_n)$ với $y_n=\\dfrac{1}{\\sqrt{n^2+1}}+\\dfrac{1}{\\sqrt{n^2+2}}+\\cdots+\\dfrac{1}{\\sqrt{n^2+n}}$ (với $n\\ge 2$ ở dãy 3).",
  "correctAnswer": "3",
  "explanation": "Dãy 1: $u_n=1-\\dfrac{1}{n+1}&lt;1$ nên bị chặn. Dãy 2: các số hạng dương và $v_n&lt;\\sum \\dfrac{1}{k(k-1)}$ nên bị chặn. Dãy 3: $x_n\\to +\\infty$ nên không bị chặn. Dãy 4: mỗi số hạng nằm giữa $\\dfrac{1}{\\sqrt{n^2+n}}$ và $\\dfrac{1}{\\sqrt{n^2+1}}$, có $n$ số hạng nên $y_n$ bị chặn (tiến tới $1$). Vậy có $3$ dãy bị chặn."
 },
 {
  "id": 6304,
  "type": "multiple_choice",
  "content": "Câu 4. Cho hàm số $y=\\sqrt{1+x^2}$. Khẳng định nào dưới đây là đúng?",
  "options": [
   "A. $y'y=2x$.",
   "B. $y'y=3x$.",
   "C. $y'y=x$.",
   "D. $y'y=x^2$."
  ],
  "correctAnswer": "C",
  "explanation": "$y'=\\dfrac{x}{\\sqrt{1+x^2}}=\\dfrac{x}{y}$ nên $y'y=x$."
 },
 {
  "id": 6305,
  "type": "fill_blank",
  "content": "Câu 5. Cho hàm số $y=-x^3-3x^2+(m^2-12m)x-7$. Có bao nhiêu giá trị nguyên của tham số $m$ sao cho giá trị lớn nhất của $y'$ trên $[0;15]$ nhỏ hơn $-20$?",
  "correctAnswer": "7",
  "explanation": "$y'=-3x^2-6x+m^2-12m$ có đạo hàm $-6x-6&lt;0$ trên $[0;15]$ nên $y'$ giảm, lớn nhất tại $x=0$: $m^2-12m$. Cần $m^2-12m&lt;-20$, tức $2&lt;m&lt;10$. Các số nguyên là $3;4;\\dots;9$, gồm $7$ giá trị."
 },
 {
  "id": 6306,
  "type": "multiple_choice",
  "content": "Câu 6. Cho hàm số $f(x)=\\dfrac{1}{3}x^3-x^2+(m^2+5)x-m+7$ và các số thực $a,b,c$ thỏa mãn $a&lt;c&lt;b$. Khẳng định nào dưới đây là đúng?",
  "options": [
   "A. $f(a)&lt;f(b)&lt;f(c)$.",
   "B. $f(b)&lt;f(c)&lt;f(a)$.",
   "C. $f(c)&lt;f(a)&lt;f(b)$.",
   "D. $f(a)&lt;f(c)&lt;f(b)$."
  ],
  "correctAnswer": "D",
  "explanation": "$f'(x)=x^2-2x+m^2+5=(x-1)^2+m^2+4&gt;0$ với mọi $x$ nên $f$ đồng biến trên $\\mathbb{R}$. Từ $a&lt;c&lt;b$ suy ra $f(a)&lt;f(c)&lt;f(b)$."
 },
 {
  "id": 6307,
  "type": "multiple_choice",
  "content": "Câu 7. Để hàm số $y=\\dfrac{1}{3}x^3-\\dfrac{1}{2}(m+2)x^2-(m+3)x+m-19$ nghịch biến trên khoảng $(0;5)$ thì tập hợp tất cả các giá trị của tham số $m$ là",
  "options": [
   "A. $[2;+\\infty)$.",
   "B. $(2;+\\infty)$.",
   "C. $(-\\infty;2)$.",
   "D. $(-1;5)$."
  ],
  "correctAnswer": "A",
  "explanation": "$y'=x^2-(m+2)x-(m+3)=(x+1)(x-m-3)$. Hàm nghịch biến trên $(0;5)$ khi $y'\\le 0$ trên khoảng này, tức nghiệm $m+3\\ge 5$, hay $m\\ge 2$."
 },
 {
  "id": 6308,
  "type": "fill_blank",
  "content": "Câu 8. Cho hàm số $y=f(x)$ liên tục trên $\\mathbb{R}$ có bảng biến thiên với các dữ kiện: $y'=0$ tại $x=-1$, $x=3$, $x=5$; dấu của $y'$ lần lượt là $+$, $+$, $-$, $+$ trên các khoảng $(-\\infty;-1)$, $(-1;3)$, $(3;5)$, $(5;+\\infty)$; $f(-1)=-5$, $f(3)=1$, $f(5)=-4$ và $\\lim_{x\\to+\\infty}f(x)=7$. Hàm số $y=|f(x)|$ có bao nhiêu điểm cực trị?",
  "correctAnswer": "5",
  "explanation": "$f$ chỉ đổi chiều biến thiên tại $x=3$ (cực đại, $f(3)=1$) và $x=5$ (cực tiểu, $f(5)=-4$); tại $x=-1$ đạo hàm không đổi dấu. Đồ thị $f$ cắt trục $Ox$ tại $3$ điểm (một điểm trên $(-1;3)$, một điểm trên $(3;5)$, một điểm trên $(5;+\\infty)$). Hàm $|f|$ có cực trị tại $3$ điểm cắt đó và tại $x=3$, $x=5$, tổng cộng $5$ điểm cực trị."
 },
 {
  "id": 6309,
  "type": "multiple_choice",
  "content": "Câu 9. Cho hàm số $y=3x^4+8kx^3+12(k^2-8k)x^2+3k-7$. Có bao nhiêu giá trị nguyên của tham số $k$ để hàm số có đúng $3$ điểm cực trị?",
  "options": [
   "A. $16$.",
   "B. $15$.",
   "C. $14$.",
   "D. $13$."
  ],
  "correctAnswer": "C",
  "explanation": "$y'=12x^3+24kx^2+24(k^2-8k)x=12x\\left[x^2+2kx+2k^2-16k\\right]$. Cần tam thức trong ngoặc có hai nghiệm phân biệt khác $0$: $\\Delta'=k^2-(2k^2-16k)=16k-k^2&gt;0$ và $2k^2-16k\\ne 0$, tức $0&lt;k&lt;16$, $k\\ne 8$. Các số nguyên thỏa mãn là $1;\\dots;15$ trừ $8$, gồm $14$ giá trị."
 },
 {
  "id": 6310,
  "type": "multiple_choice",
  "content": "Câu 10. Biết rằng tiệm cận xiên của đồ thị hàm số $y=mx-m-5+\\dfrac{4}{x-3}$ luôn đi qua điểm $I(a;b)$ cố định. Giá trị của $a+b$ bằng bao nhiêu?",
  "options": [
   "A. $3$.",
   "B. $4$.",
   "C. $-4$.",
   "D. $-3$."
  ],
  "correctAnswer": "C",
  "explanation": "Tiệm cận xiên là đường thẳng $y=mx-m-5=m(x-1)-5$, luôn đi qua điểm cố định $I(1;-5)$ với mọi $m$. Vậy $a+b=1-5=-4$."
 },
 {
  "id": 6311,
  "type": "multiple_choice",
  "content": "Câu 11. Cho hàm số $y=x^3-3x+m^2-6m+15$. Giá trị cực đại của hàm số đạt giá trị nhỏ nhất bằng",
  "options": [
   "A. $7$.",
   "B. $8$.",
   "C. $9$.",
   "D. $-7$."
  ],
  "correctAnswer": "B",
  "explanation": "$y'=3x^2-3=0$ tại $x=\\pm 1$; hàm đạt cực đại tại $x=-1$ với giá trị $y(-1)=m^2-6m+17=(m-3)^2+8\\ge 8$. Giá trị nhỏ nhất của giá trị cực đại là $8$."
 },
 {
  "id": 6312,
  "type": "fill_blank",
  "content": "Câu 12. Gọi $x_0$ là một nghiệm của phương trình $\\log_2\\left(x+3^{\\log_6 x}\\right)=\\log_6 x$. Giá trị của $12x_0$ bằng bao nhiêu?",
  "correctAnswer": "2",
  "explanation": "Đặt $t=\\log_6 x$ thì $x=6^t$ và phương trình cho $x+3^t=2^t$, tức $6^t+3^t=2^t$. Chia hai vế cho $2^t$: $3^t+\\left(\\dfrac{3}{2}\\right)^t=1$. Vế trái tăng nghiêm ngặt và bằng $1$ khi $t=-1$, nên $x_0=6^{-1}=\\dfrac{1}{6}$. Vậy $12x_0=2$."
 },
 {
  "id": 6313,
  "type": "fill_blank",
  "content": "Câu 13. Đồ thị hàm số $f(x)=\\left(k^2-3x+7\\right)\\left(x^2-9\\right)(x-2)-x^2+x+5$ (với $k$ là tham số thỏa mãn $|k|\\ge 2$) cắt trục $Ox$ tại bao nhiêu điểm?",
  "correctAnswer": "4",
  "explanation": "Ta có $f(-3)=-7$, $f(2)=3$, $f(3)=-1$ và $f(x)\\to -\\infty$ khi $x\\to\\pm\\infty$ (hệ số bậc bốn là $-3$). Theo tính liên tục, đồ thị cắt $Ox$ tại một điểm trong mỗi khoảng $(-\\infty;-3)$, $(-3;2)$, $(2;3)$, $(3;+\\infty)$; với $|k|\\ge2$ có đúng $4$ giao điểm."
 },
 {
  "id": 6314,
  "type": "multiple_choice",
  "content": "Câu 14. Cho $0&lt;a&lt;1$. Đồ thị hàm số $f(x)=\\left(\\dfrac{1+a^2}{2a}\\right)^x-\\left(\\dfrac{1-a^2}{2a}\\right)^x-1$ cắt trục $Ox$ tại điểm có hoành độ $x_0$ thuộc khoảng nào dưới đây?",
  "options": [
   "A. $(-\\infty;-1)$.",
   "B. $(-1;2)$.",
   "C. $(1;3)$.",
   "D. $(3;+\\infty)$."
  ],
  "correctAnswer": "C",
  "explanation": "Đặt $u=\\dfrac{1+a^2}{2a}$, $v=\\dfrac{1-a^2}{2a}$; ta có $u^2-v^2=1$ nên $f(2)=u^2-v^2-1=0$. Vậy hoành độ giao điểm là $x_0=2\\in(1;3)$."
 },
 {
  "id": 6315,
  "type": "multiple_choice",
  "content": "Câu 15. Cho hàm số bậc ba $f(x)=ax^3+bx^2+cx+d$ có đồ thị như hình vẽ: đồ thị đi lên ở phía phải, cắt trục $Oy$ tại điểm có tung độ dương, đạt cực đại tại $x_1&lt;0$ (gần $0$), đạt cực tiểu tại $x_2&gt;1$, với $|x_1|&lt;x_2$. Khẳng định nào dưới đây là đúng?",
  "options": [
   "A. $a&gt;0,\\ b&lt;0,\\ c&lt;0,\\ d&gt;0$.",
   "B. $a&gt;0,\\ b&gt;0,\\ c&lt;0,\\ d&gt;0$.",
   "C. $a&lt;0,\\ b&lt;0,\\ c&lt;0,\\ d&gt;0$.",
   "D. $a&gt;0,\\ b&gt;0,\\ c&gt;0,\\ d&gt;0$."
  ],
  "correctAnswer": "A",
  "explanation": "Đồ thị đi lên phía phải nên $a&gt;0$; giao điểm với $Oy$ có tung độ dương nên $d&gt;0$. Hai điểm cực trị $x_1&lt;0&lt;x_2$ là nghiệm của $f'(x)=3ax^2+2bx+c$ nên $x_1x_2=\\dfrac{c}{3a}&lt;0$, suy ra $c&lt;0$; đồng thời $x_1+x_2=-\\dfrac{2b}{3a}&gt;0$ (vì $|x_1|&lt;x_2$) nên $b&lt;0$."
 },
 {
  "id": 6316,
  "type": "fill_blank",
  "content": "Câu 16. Trên parabol $y=x^2+x+2$ có bao nhiêu điểm mà đồ thị hàm số $(C_m): y=2x^3-3(m+3)x^2+(18m+1)x-6$ không thể đi qua dù $m$ lấy bất kì giá trị nào?",
  "correctAnswer": "2",
  "explanation": "Điểm của parabol có hoành độ $x$ thuộc $(C_m)$ khi $2x^3-3(m+3)x^2+(18m+1)x-6=x^2+x+2$, tức $3x(6-x)m+2x^3-10x^2-8=0$. Phương trình này vô nghiệm theo $m$ khi hệ số của $m$ bằng $0$ nhưng hệ số tự do khác $0$: $x=0$ (hệ số tự do $-8$) hoặc $x=6$ (hệ số tự do $64$). Vậy có $2$ điểm như vậy."
 },
 {
  "id": 6317,
  "type": "multiple_choice",
  "content": "Câu 17. Khẳng định nào dưới đây là đúng?",
  "options": [
   "A. $\\int \\dfrac{dx}{x}=\\ln x+C$ với mọi $x\\ne 0$.",
   "B. $\\int \\dfrac{dx}{x^a}=\\dfrac{x^{1-a}}{1-a}$ với $a$ là số thực.",
   "C. $\\int \\dfrac{dx}{(x+a)(x+b)}=\\dfrac{1}{a-b}\\ln\\left|\\dfrac{x+b}{x+a}\\right|+C$ với mọi $a,b\\in\\mathbb{R}$.",
   "D. $\\int \\dfrac{dx}{x}=\\ln|x|+C\\ (x\\ne 0)$."
  ],
  "correctAnswer": "D",
  "explanation": "Công thức chuẩn là $\\int \\dfrac{dx}{x}=\\ln|x|+C$ với $x\\ne 0$. Phương án A thiếu dấu giá trị tuyệt đối nên sai khi $x&lt;0$, phương án B sai khi $a=1$, phương án C sai khi $a=b$."
 },
 {
  "id": 6318,
  "type": "multiple_choice",
  "content": "Câu 18. Hàm số $y=\\dfrac{1}{2\\sin^2 x\\cos^2 x}$ có họ nguyên hàm là",
  "options": [
   "A. $\\tan 2x+C$.",
   "B. $-\\cot 2x+C$.",
   "C. $2\\cot 2x+C$.",
   "D. $\\cot 2x+C$."
  ],
  "correctAnswer": "B",
  "explanation": "Vì $\\sin 2x=2\\sin x\\cos x$ nên $y=\\dfrac{2}{\\sin^2 2x}$. Do đó $\\int y\\,dx=2\\int \\dfrac{dx}{\\sin^2 2x}=-\\cot 2x+C$."
 },
 {
  "id": 6319,
  "type": "fill_blank",
  "content": "Câu 19. Cho hàm số $y=f(x)$ liên tục trên $\\mathbb{R}$ thỏa mãn điều kiện: $f(x)+f(-x)=\\sqrt{2+2\\cos 2x}$. Giá trị của $I=\\int_{-\\pi/2}^{\\pi/2} f(x)\\,dx$ bằng bao nhiêu?",
  "correctAnswer": "2",
  "explanation": "Đổi biến $x\\to -x$ cho thấy $\\int_{-\\pi/2}^{\\pi/2} f(-x)\\,dx=I$, nên $2I=\\int_{-\\pi/2}^{\\pi/2}\\sqrt{2+2\\cos 2x}\\,dx=\\int_{-\\pi/2}^{\\pi/2}2|\\cos x|\\,dx=2\\int_{-\\pi/2}^{\\pi/2}\\cos x\\,dx=4$. Vậy $I=2$."
 },
 {
  "id": 6320,
  "type": "fill_blank",
  "content": "Câu 20. Biết $I=\\int_{-n}^{n} \\dfrac{3^{x^2+1}}{3^{x^2+1}}\\,dx=222$. Giá trị của tham số $n$ bằng bao nhiêu?",
  "correctAnswer": "111",
  "explanation": "Hàm dưới dấu tích phân bằng $1$ với mọi $x$, nên $I=\\int_{-n}^{n}1\\,dx=2n=222$, suy ra $n=111$."
 },
 {
  "id": 6321,
  "type": "fill_blank",
  "content": "Câu 21. Cổng cơ quan $X$ làm bằng sắt, có kích thước: $AB=5$ m, $BC=2{,}5$ m, $MN=3$ m. Đường cong $CMD$ là một phần của parabol đỉnh $M$. (Hình vẽ: $A$, $B$ là hai chân cổng, $N$ là trung điểm của $AB$, $M$ nằm trên đường trung trực của $AB$ với $MN=3$ m, $C$ và $D$ là hai điểm ở độ cao $2{,}5$ m phía trên $B$ và $A$.) Giá sắt làm $1$ m$^2$ cửa là $2$ triệu đồng. Tổng số tiền làm cổng sắt là bao nhiêu triệu đồng? (Nhập đáp án dưới dạng phân số tối giản.)",
  "correctAnswer": "85/3",
  "explanation": "Đặt hệ tọa độ với $N$ là gốc, $AB$ nằm trên trục hoành: $M(0;3)$, $C(2{,}5;2{,}5)$. Parabol đỉnh $M$ có dạng $y=3-\\dfrac{0{,}5}{2{,}5^2}x^2=3-0{,}08x^2$. Diện tích cổng là $\\int_{-2{,}5}^{2{,}5}(3-0{,}08x^2)\\,dx=15-\\dfrac{5}{6}=\\dfrac{85}{6}$ m$^2$. Số tiền là $2\\cdot\\dfrac{85}{6}=\\dfrac{85}{3}$ triệu đồng."
 },
 {
  "id": 6322,
  "type": "multiple_choice",
  "content": "Câu 22. Lớp 12A dựng một chiếc lều đáy là hình vuông $ABCD$ cạnh $2\\sqrt{2}$ m, chiều cao của lều là $2$ m. Lều được tạo bởi $2$ parabol giống nhau thuộc $2$ mặt phẳng giống nhau $AIC$ và $BID$ (hình vẽ: $I$ là đỉnh lều nằm trên đường thẳng đứng qua tâm $O$ của đáy, các parabol đi qua các cặp đỉnh đối diện của đáy). Thể tích của chiếc lều bằng bao nhiêu?",
  "options": [
   "A. $7$ m$^3$.",
   "B. $8$ m$^3$.",
   "C. $8{,}5$ m$^3$.",
   "D. $6\\sqrt{2}$ m$^3$."
  ],
  "correctAnswer": "B",
  "explanation": "Đường chéo đáy bằng $4$ m. Ở độ cao $z$, parabol qua hai đỉnh đối diện cho nửa đường chéo của thiết diện ngang là $r=2\\sqrt{1-\\dfrac{z}{2}}$, thiết diện là hình vuông có đường chéo $2r$ nên diện tích $S(z)=2r^2=8\\left(1-\\dfrac{z}{2}\\right)$. Thể tích $V=\\int_0^2 8\\left(1-\\dfrac{z}{2}\\right)dz=8$ m$^3$."
 },
 {
  "id": 6323,
  "type": "multiple_choice",
  "content": "Câu 23. Cho tam giác $ABC$, $M$ là điểm thuộc cạnh $BC$ thỏa mãn: $\\overrightarrow{BM}=\\dfrac{3}{8}\\overrightarrow{BC}$. Gọi $I$ là trung điểm của $AM$. Khẳng định nào dưới đây là đúng?",
  "options": [
   "A. $\\overrightarrow{IM}=\\dfrac{5}{16}\\overrightarrow{AB}+\\dfrac{3}{16}\\overrightarrow{AC}$.",
   "B. $\\overrightarrow{IM}=\\dfrac{5}{8}\\overrightarrow{AB}+\\dfrac{3}{8}\\overrightarrow{AC}$.",
   "C. $\\overrightarrow{IM}=\\dfrac{3}{16}\\overrightarrow{AB}+\\dfrac{5}{16}\\overrightarrow{AC}$.",
   "D. $\\overrightarrow{IM}=\\dfrac{5}{12}\\overrightarrow{AB}+\\dfrac{4}{15}\\overrightarrow{AC}$."
  ],
  "correctAnswer": "A",
  "explanation": "$\\overrightarrow{AM}=\\overrightarrow{AB}+\\dfrac{3}{8}\\overrightarrow{BC}=\\overrightarrow{AB}+\\dfrac{3}{8}\\left(\\overrightarrow{AC}-\\overrightarrow{AB}\\right)=\\dfrac{5}{8}\\overrightarrow{AB}+\\dfrac{3}{8}\\overrightarrow{AC}$. Vì $I$ là trung điểm của $AM$ nên $\\overrightarrow{IM}=\\dfrac{1}{2}\\overrightarrow{AM}=\\dfrac{5}{16}\\overrightarrow{AB}+\\dfrac{3}{16}\\overrightarrow{AC}$."
 },
 {
  "id": 6324,
  "type": "fill_blank",
  "content": "Câu 24. Trên mặt phẳng $Oxy$, cho đường tròn $(C): x^2+y^2=100$ và điểm $H\\left(-5;\\sqrt{11}\\right)$. Dây $MN$ của $(C)$ đi qua $H$, có độ dài là số tự nhiên. Độ dài của dây $MN$ có thể nhận bao nhiêu giá trị?",
  "correctAnswer": "5",
  "explanation": "Bán kính $R=10$, $OH=\\sqrt{25+11}=6$. Khoảng cách từ $O$ đến dây $MN$ qua $H$ nhận mọi giá trị từ $0$ đến $6$, nên độ dài dây $MN=2\\sqrt{100-d^2}$ nhận mọi giá trị từ $16$ đến $20$. Các giá trị tự nhiên có thể là $16;17;18;19;20$, gồm $5$ giá trị."
 },
 {
  "id": 6325,
  "type": "multiple_choice",
  "content": "Câu 25. Cho hình chóp tứ giác đều $S.ABCD$ có cạnh đáy bằng $8\\sqrt{2}$ (cm). Gọi $M$, $N$ lần lượt là trung điểm các cạnh $SB$, $SD$. Biết cạnh bên $SA$ tạo với đáy góc $45^\\circ$, khoảng cách giữa hai đường thẳng $MN$ và $BC$ bằng bao nhiêu?",
  "options": [
   "A. $4$ cm.",
   "B. $4\\sqrt{2}$ cm.",
   "C. $5$ cm.",
   "D. $3\\sqrt{2}$ cm."
  ],
  "correctAnswer": "A",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"160,28 58,198 215,198\" fill=\"rgba(37,99,235,.07)\" stroke=\"none\"/><polygon points=\"160,28 215,198 267,150\" fill=\"rgba(37,99,235,.07)\" stroke=\"none\"/><line x1=\"58\" y1=\"198\" x2=\"110\" y2=\"150\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"110\" y1=\"150\" x2=\"267\" y2=\"150\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"160\" y1=\"28\" x2=\"110\" y2=\"150\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"58\" y1=\"198\" x2=\"215\" y2=\"198\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"160\" y1=\"28\" x2=\"58\" y2=\"198\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"160\" y1=\"28\" x2=\"215\" y2=\"198\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"160\" y1=\"28\" x2=\"267\" y2=\"150\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"160\" y1=\"28\" x2=\"162\" y2=\"174\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"58\" y1=\"198\" x2=\"162\" y2=\"174\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"58\" y1=\"198\" x2=\"267\" y2=\"150\" stroke=\"#93c5fd\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"187.5\" y1=\"113.0\" x2=\"135.0\" y2=\"89.0\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"215\" y1=\"198\" x2=\"267\" y2=\"150\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"179.45866711132646\" y1=\"68.65307828751203\" x2=\"168.04133288867354\" y2=\"72.34692171248797\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"206.95866711132646\" y1=\"153.65307828751202\" x2=\"195.54133288867354\" y2=\"157.34692171248798\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"153.05183083196403\" y1=\"60.77534050490329\" x2=\"141.94816916803597\" y2=\"56.22465949509671\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"128.05183083196403\" y1=\"121.7753405049033\" x2=\"116.94816916803597\" y2=\"117.2246594950967\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M92 188 A36 36 0 0 0 84 160\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\"/><text x=\"90\" y=\"180\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"start\">45°</text><text x=\"122.5\" y=\"218.0\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"start\">8√2</text><text x=\"169.0\" y=\"101.0\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"start\">8</text><circle cx=\"160\" cy=\"28\" r=\"3.2\" fill=\"#d97706\"/><text x=\"156\" y=\"20\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">S</text><circle cx=\"58\" cy=\"198\" r=\"3.2\" fill=\"#d97706\"/><text x=\"41\" y=\"213\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A</text><circle cx=\"215\" cy=\"198\" r=\"3.2\" fill=\"#d97706\"/><text x=\"222\" y=\"213\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">B</text><circle cx=\"267\" cy=\"150\" r=\"3.2\" fill=\"#d97706\"/><text x=\"274\" y=\"157\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">C</text><circle cx=\"110\" cy=\"150\" r=\"3.2\" fill=\"#d97706\"/><text x=\"92\" y=\"153\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">D</text><circle cx=\"162\" cy=\"174\" r=\"3.2\" fill=\"#d97706\"/><text x=\"169\" y=\"189\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">O</text><circle cx=\"187.5\" cy=\"113.0\" r=\"3.2\" fill=\"#d97706\"/><text x=\"195.5\" y=\"110.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">M</text><circle cx=\"135.0\" cy=\"89.0\" r=\"3.2\" fill=\"#d97706\"/><text x=\"117.0\" y=\"86.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">N</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Chóp đều S.ABCD: M, N trung điểm SB, SD; góc SA với đáy 45°, SO = 8</div></div>Nửa đường chéo đáy bằng $8$ cm; góc giữa $SA$ và đáy bằng $45^\\circ$ nên chiều cao hình chóp bằng $8$ cm. Đặt hệ tọa độ với tâm đáy là gốc, $A(8;0;0)$, $B(0;8;0)$, $C(-8;0;0)$, $D(0;-8;0)$, $S(0;0;8)$; khi đó $M(0;4;4)$, $N(0;-4;4)$, đường thẳng $MN$ nằm trong mặt phẳng $z=4$ còn $BC$ nằm trong mặt phẳng $z=0$ và hướng của chúng không song song, khoảng cách giữa hai đường thẳng bằng $4$ cm."
 },
 {
  "id": 6326,
  "type": "multiple_choice",
  "content": "Câu 26. Cho lăng trụ đứng $ABC.A'B'C'$, đáy $ABC$ là tam giác cân tại $A$ và $AB=5a$, $BC=6a$. Mặt phẳng $(P)$ đi qua $A$ và vuông góc với $CA'$ và cắt các cạnh $CC'$, $BB'$ lần lượt tại $M$ và $N$. Biết $\\triangle AMN$ có diện tích bằng $8\\sqrt{3}a^2$. Thể tích khối lăng trụ $ABCA'B'C'$ bằng",
  "options": [
   "A. $60\\sqrt{2}a^3$.",
   "B. $62\\sqrt{3}a^3$.",
   "C. $58\\sqrt{3}a^3$.",
   "D. $60\\sqrt{3}a^3$."
  ],
  "correctAnswer": "D",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"62,202 198,202 198,62 62,62\" fill=\"rgba(37,99,235,.07)\" stroke=\"none\"/><polygon points=\"198,202 256,158 256,18 198,62\" fill=\"rgba(37,99,235,.07)\" stroke=\"none\"/><polygon points=\"62,202 256,112 198,178\" fill=\"rgba(217,119,6,.13)\" stroke=\"none\"/><line x1=\"62\" y1=\"202\" x2=\"256\" y2=\"158\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"62\" y1=\"202\" x2=\"198\" y2=\"202\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"198\" y1=\"202\" x2=\"256\" y2=\"158\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"62\" y1=\"202\" x2=\"62\" y2=\"62\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"198\" y1=\"202\" x2=\"198\" y2=\"62\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"256\" y1=\"158\" x2=\"256\" y2=\"18\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"62\" y1=\"62\" x2=\"198\" y2=\"62\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"198\" y1=\"62\" x2=\"256\" y2=\"18\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"256\" y1=\"18\" x2=\"62\" y2=\"62\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"256\" y1=\"158\" x2=\"62\" y2=\"62\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"62\" y1=\"202\" x2=\"256\" y2=\"112\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"256\" y1=\"112\" x2=\"198\" y2=\"178\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"198\" y1=\"178\" x2=\"62\" y2=\"202\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><text x=\"122.0\" y=\"222.0\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"start\">5a</text><text x=\"235.0\" y=\"194.0\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"start\">6a</text><circle cx=\"62\" cy=\"202\" r=\"3.2\" fill=\"#d97706\"/><text x=\"45\" y=\"216\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A</text><circle cx=\"198\" cy=\"202\" r=\"3.2\" fill=\"#d97706\"/><text x=\"204\" y=\"219\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">B</text><circle cx=\"256\" cy=\"158\" r=\"3.2\" fill=\"#d97706\"/><text x=\"264\" y=\"166\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">C</text><circle cx=\"62\" cy=\"62\" r=\"3.2\" fill=\"#d97706\"/><text x=\"42\" y=\"58\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A'</text><circle cx=\"198\" cy=\"62\" r=\"3.2\" fill=\"#d97706\"/><text x=\"205\" y=\"58\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">B'</text><circle cx=\"256\" cy=\"18\" r=\"3.2\" fill=\"#d97706\"/><text x=\"263\" y=\"15\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">C'</text><circle cx=\"256\" cy=\"112\" r=\"3.2\" fill=\"#d97706\"/><text x=\"264\" y=\"116\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">M</text><circle cx=\"198\" cy=\"178\" r=\"3.2\" fill=\"#d97706\"/><text x=\"206\" y=\"183\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">N</text><text x=\"150\" y=\"128\" font-size=\"14\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">(P)</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Lăng trụ đứng: mặt phẳng (P) qua A, vuông góc CA′, cắt BB′, CC′ tại N, M</div></div>Đặt $B(-3a;0;0)$, $C(3a;0;0)$, $A(0;4a;0)$ và chiều cao lăng trụ là $h$. Mặt phẳng qua $A$ vuông góc với $CA'$ cắt $CC'$, $BB'$ tại $M\\left(3a;0;\\dfrac{25a^2}{h}\\right)$, $N\\left(-3a;0;\\dfrac{7a^2}{h}\\right)$. Diện tích tam giác $AMN$ bằng $12a^2\\sqrt{\\dfrac{25a^2}{h^2}+1}=8\\sqrt{3}a^2$ cho $h=5\\sqrt{3}a$. Diện tích đáy là $\\dfrac{1}{2}\\cdot 6a\\cdot 4a=12a^2$ nên thể tích bằng $12a^2\\cdot 5\\sqrt{3}a=60\\sqrt{3}a^3$."
 },
 {
  "id": 6327,
  "type": "fill_blank",
  "content": "Câu 27. Trong không gian $Oxyz$, cho tứ diện $ABCD$ có $A(-3;4;7)$, $B(5;-2;0)$, $C(1;4;-9)$, $D(5;6;-2)$. Gọi $M$ là điểm di động trên mặt phẳng $y=-1$. Giá trị nhỏ nhất của $\\left|\\overrightarrow{AM}+\\overrightarrow{BM}+\\overrightarrow{CM}+\\overrightarrow{DM}\\right|$ bằng bao nhiêu?",
  "correctAnswer": "16",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><line x1=\"70\" y1=\"195\" x2=\"295\" y2=\"185\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"295,185 283,180 283,190\" fill=\"#1e3a8a\"/><text x=\"299\" y=\"201\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">x</text><line x1=\"70\" y1=\"195\" x2=\"170\" y2=\"128\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"170,128 159,130 165,139\" fill=\"#1e3a8a\"/><text x=\"175\" y=\"125\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">y</text><line x1=\"70\" y1=\"195\" x2=\"85\" y2=\"28\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"85,28 80,40 90,40\" fill=\"#1e3a8a\"/><text x=\"70\" y=\"30\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">z</text><circle cx=\"70\" cy=\"195\" r=\"3.2\" fill=\"#d97706\"/><text x=\"53\" y=\"211\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">O</text><polygon points=\"120,150 255,118 300,168 165,202\" fill=\"rgba(217,119,6,.13)\" stroke=\"none\"/><line x1=\"120\" y1=\"150\" x2=\"255\" y2=\"118\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"255\" y1=\"118\" x2=\"300\" y2=\"168\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"300\" y1=\"168\" x2=\"165\" y2=\"202\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"165\" y1=\"202\" x2=\"120\" y2=\"150\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"262\" y=\"112\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"start\">y = −1</text><line x1=\"118\" y1=\"42\" x2=\"258\" y2=\"58\" stroke=\"#1e3a8a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"258\" y1=\"58\" x2=\"150\" y2=\"132\" stroke=\"#1e3a8a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"150\" y1=\"132\" x2=\"118\" y2=\"42\" stroke=\"#1e3a8a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"118\" y1=\"42\" x2=\"240\" y2=\"126\" stroke=\"#1e3a8a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"258\" y1=\"58\" x2=\"240\" y2=\"126\" stroke=\"#1e3a8a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"150\" y1=\"132\" x2=\"240\" y2=\"126\" stroke=\"#1e3a8a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><line x1=\"192\" y1=\"90\" x2=\"208\" y2=\"152\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><polyline points=\"204.8,139.4 217.4,136.5 220.7,149.0\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><text x=\"209.0\" y=\"123.0\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"start\">GM = 4</text><circle cx=\"118\" cy=\"42\" r=\"3.2\" fill=\"#d97706\"/><text x=\"102\" y=\"38\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A</text><circle cx=\"258\" cy=\"58\" r=\"3.2\" fill=\"#d97706\"/><text x=\"265\" y=\"54\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">B</text><circle cx=\"150\" cy=\"132\" r=\"3.2\" fill=\"#d97706\"/><text x=\"133\" y=\"144\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">C</text><circle cx=\"240\" cy=\"126\" r=\"3.2\" fill=\"#d97706\"/><text x=\"248\" y=\"136\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">D</text><circle cx=\"192\" cy=\"90\" r=\"3.2\" fill=\"#d97706\"/><text x=\"200\" y=\"85\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">G</text><circle cx=\"208\" cy=\"152\" r=\"3.2\" fill=\"#d97706\"/><text x=\"216\" y=\"165\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">M</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Trọng tâm G của tứ diện, M là hình chiếu của G lên mặt phẳng y = −1, GM = 4</div></div>$\\overrightarrow{AM}+\\overrightarrow{BM}+\\overrightarrow{CM}+\\overrightarrow{DM}=4\\overrightarrow{GM}$ với $G$ là trọng tâm tứ diện, $G(2;3;-1)$. Giá trị nhỏ nhất đạt khi $M$ là hình chiếu của $G$ lên mặt phẳng $y=-1$, khi đó $GM=4$ và biểu thức bằng $4\\cdot 4=16$."
 },
 {
  "id": 6328,
  "type": "multiple_choice",
  "content": "Câu 28. Trong không gian $Oxyz$, mặt phẳng $(\\alpha)$ cắt các trục $Ox$, $Oy$, $Oz$ lần lượt tại $M$, $N$, $E$ sao cho $K(2;3;-5)$ là trực tâm $\\triangle MNE$. Mặt phẳng $(\\alpha)$ có phương trình là",
  "options": [
   "A. $2x-3y-5z-38=0$.",
   "B. $2x+3y+5z-38=0$.",
   "C. $2x+3y-5z-38=0$.",
   "D. $x+3y-5z-38=0$."
  ],
  "correctAnswer": "C",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><line x1=\"30\" y1=\"150\" x2=\"300\" y2=\"150\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"300,150 288,145 288,155\" fill=\"#1e3a8a\"/><text x=\"303\" y=\"166\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">x</text><line x1=\"105\" y1=\"150\" x2=\"215\" y2=\"82\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"215,82 204,84 210,93\" fill=\"#1e3a8a\"/><text x=\"220\" y=\"79\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">y</text><line x1=\"105\" y1=\"225\" x2=\"105\" y2=\"30\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"105,30 100,42 110,42\" fill=\"#1e3a8a\"/><text x=\"90\" y=\"32\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">z</text><polygon points=\"268,150 200,92 105,218\" fill=\"rgba(217,119,6,.13)\" stroke=\"none\"/><line x1=\"268\" y1=\"150\" x2=\"200\" y2=\"92\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"200\" y1=\"92\" x2=\"105\" y2=\"218\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"105\" y1=\"218\" x2=\"268\" y2=\"150\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"188\" y1=\"142\" x2=\"228\" y2=\"121\" stroke=\"#d97706\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"188\" y1=\"142\" x2=\"150\" y2=\"160\" stroke=\"#d97706\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"188\" y1=\"142\" x2=\"188\" y2=\"150\" stroke=\"#d97706\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"105\" y1=\"150\" x2=\"188\" y2=\"142\" stroke=\"#1e3a8a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><polygon points=\"188,142 175,141 178,150\" fill=\"#1e3a8a\"/><circle cx=\"105\" cy=\"150\" r=\"3.2\" fill=\"#d97706\"/><text x=\"88\" y=\"166\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">O</text><circle cx=\"268\" cy=\"150\" r=\"3.2\" fill=\"#d97706\"/><text x=\"272\" y=\"168\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">M</text><circle cx=\"200\" cy=\"92\" r=\"3.2\" fill=\"#d97706\"/><text x=\"207\" y=\"87\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">N</text><circle cx=\"105\" cy=\"218\" r=\"3.2\" fill=\"#d97706\"/><text x=\"88\" y=\"226\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">E</text><circle cx=\"188\" cy=\"142\" r=\"3.2\" fill=\"#d97706\"/><text x=\"180\" y=\"132\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">K(2;3;−5)</text><text x=\"238\" y=\"196\" font-size=\"15\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">(α)</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Mặt phẳng (α) cắt Ox, Oy, Oz tại M, N, E; K là trực tâm, OK là pháp tuyến</div></div>Với $M(m;0;0)$, $N(0;n;0)$, $E(0;0;e)$, điều kiện $K$ là trực tâm cho mặt phẳng có vectơ pháp tuyến cùng phương với $\\overrightarrow{OK}=(2;3;-5)$ và phương trình $2x+3y-5z=2^2+3^2+(-5)^2=38$."
 },
 {
  "id": 6329,
  "type": "multiple_choice",
  "content": "Câu 29. Trong không gian $Oxyz$, cho các mặt phẳng $(\\alpha): x-y-z+10=0$, $(\\beta): x-y-z+28=0$. Biết mặt phẳng $(\\gamma)$ thỏa mãn: a) $(\\gamma)$ song song với $(\\alpha)$ và $(\\beta)$. b) $(\\gamma)$ “nằm giữa” $(\\alpha)$ và $(\\beta)$. c) Khoảng cách từ $(\\gamma)$ đến $(\\beta)$ bằng $2$ lần khoảng cách từ $(\\gamma)$ đến $(\\alpha)$. Phương trình mặt phẳng $(\\gamma)$ là",
  "options": [
   "A. $x-y-z+15=0$.",
   "B. $x-y-z+16=0$.",
   "C. $x+y-z+16=0$.",
   "D. $x-y+z+20=0$."
  ],
  "correctAnswer": "B",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><line x1=\"55\" y1=\"205\" x2=\"295\" y2=\"185\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"295,185 283,180 283,190\" fill=\"#1e3a8a\"/><text x=\"299\" y=\"201\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">x</text><line x1=\"55\" y1=\"205\" x2=\"170\" y2=\"128\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"170,128 159,130 165,139\" fill=\"#1e3a8a\"/><text x=\"175\" y=\"125\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">y</text><line x1=\"55\" y1=\"205\" x2=\"85\" y2=\"28\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"85,28 80,40 90,40\" fill=\"#1e3a8a\"/><text x=\"70\" y=\"30\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">z</text><circle cx=\"55\" cy=\"205\" r=\"3.2\" fill=\"#d97706\"/><text x=\"38\" y=\"221\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">O</text><polygon points=\"105,42 245,14 290,64 150,92\" fill=\"rgba(217,119,6,.13)\" stroke=\"none\"/><line x1=\"105\" y1=\"42\" x2=\"245\" y2=\"14\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"245\" y1=\"14\" x2=\"290\" y2=\"64\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"290\" y1=\"64\" x2=\"150\" y2=\"92\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"150\" y1=\"92\" x2=\"105\" y2=\"42\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"253\" y=\"15\" font-size=\"15\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">(β)</text><polygon points=\"105,98 245,70 290,120 150,148\" fill=\"rgba(217,119,6,.13)\" stroke=\"none\"/><line x1=\"105\" y1=\"98\" x2=\"245\" y2=\"70\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"245\" y1=\"70\" x2=\"290\" y2=\"120\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"290\" y1=\"120\" x2=\"150\" y2=\"148\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"150\" y1=\"148\" x2=\"105\" y2=\"98\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"253\" y=\"66\" font-size=\"15\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">(γ)</text><polygon points=\"105,140 245,112 290,162 150,190\" fill=\"rgba(217,119,6,.13)\" stroke=\"none\"/><line x1=\"105\" y1=\"140\" x2=\"245\" y2=\"112\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"245\" y1=\"112\" x2=\"290\" y2=\"162\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"290\" y1=\"162\" x2=\"150\" y2=\"190\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"150\" y1=\"190\" x2=\"105\" y2=\"140\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"253\" y=\"108\" font-size=\"15\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">(α)</text><line x1=\"205\" y1=\"86\" x2=\"205\" y2=\"126\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"205,84 200,94 210,94\" fill=\"#1e3a8a\"/><polygon points=\"205,128 200,118 210,118\" fill=\"#1e3a8a\"/><text x=\"213\" y=\"112\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"start\">2d</text><line x1=\"205\" y1=\"126\" x2=\"205\" y2=\"152\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"205,154 200,144 210,144\" fill=\"#1e3a8a\"/><text x=\"213\" y=\"146\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"start\">d</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Ba mặt phẳng song song: (γ) nằm giữa, cách (β) gấp đôi khoảng cách tới (α)</div></div>$(\\gamma)$ có dạng $x-y-z+c=0$ với $10&lt;c&lt;28$. Điều kiện khoảng cách cho $28-c=2(c-10)$, suy ra $c=16$."
 },
 {
  "id": 6330,
  "type": "multiple_choice",
  "content": "Câu 30. Trong không gian $Oxyz$, cho $M(1;3;2)$ và $d_1: \\dfrac{x}{1}=\\dfrac{y}{2}=\\dfrac{z}{1}$, $d_2: \\dfrac{x-2}{3}=\\dfrac{y}{1}=\\dfrac{z}{2}$. Đường thẳng $\\Delta$ đi qua $M$ vuông góc với $d_1$ và cắt $d_2$. Điểm nào dưới đây thuộc $\\Delta$?",
  "options": [
   "A. $(5;1;2)$.",
   "B. $(-3;4;2)$.",
   "C. $(5;1;3)$.",
   "D. $(8;-1;2)$."
  ],
  "correctAnswer": "A",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><line x1=\"60\" y1=\"195\" x2=\"295\" y2=\"185\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"295,185 283,180 283,190\" fill=\"#1e3a8a\"/><text x=\"299\" y=\"201\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">x</text><line x1=\"60\" y1=\"195\" x2=\"170\" y2=\"128\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"170,128 159,130 165,139\" fill=\"#1e3a8a\"/><text x=\"175\" y=\"125\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">y</text><line x1=\"60\" y1=\"195\" x2=\"85\" y2=\"28\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"85,28 80,40 90,40\" fill=\"#1e3a8a\"/><text x=\"70\" y=\"30\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">z</text><circle cx=\"60\" cy=\"195\" r=\"3.2\" fill=\"#d97706\"/><text x=\"43\" y=\"211\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">O</text><line x1=\"60\" y1=\"195\" x2=\"235\" y2=\"95\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"241\" y=\"91\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">d₁</text><line x1=\"120\" y1=\"215\" x2=\"300\" y2=\"80\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"298\" y=\"76\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">d₂</text><line x1=\"95\" y1=\"165\" x2=\"245\" y2=\"132\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><text x=\"77\" y=\"169\" font-size=\"15\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">Δ</text><polyline points=\"189.3,139.5 202.0,136.8 190.7,143.3\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><circle cx=\"150\" cy=\"105\" r=\"3.2\" fill=\"#d97706\"/><text x=\"138\" y=\"95\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">M(1;3;2)</text><circle cx=\"245\" cy=\"132\" r=\"3.2\" fill=\"#d97706\"/><text x=\"227\" y=\"152\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">P(5;1;2)</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Đường Δ qua M, vuông góc d₁ và cắt d₂ tại P(5;1;2)</div></div>Gọi $P(2+3t;t;2t)$ là giao điểm của $\\Delta$ với $d_2$. Vectơ $\\overrightarrow{MP}=(1+3t;t-3;2t-2)$ vuông góc với vectơ chỉ phương $(1;2;1)$ của $d_1$ nên $(1+3t)+2(t-3)+(2t-2)=0$, tức $t=1$ và $P(5;1;2)$ thuộc $\\Delta$."
 },
 {
  "id": 6331,
  "type": "multiple_choice",
  "content": "Câu 31. Cho lăng trụ $ABCA'B'C'$ có thể tích $360a^3$. Gọi $E=BC'\\cap CB'$, $F=AC'\\cap A'C$. Thể tích của khối đa diện $ABB'A'EF$ là",
  "options": [
   "A. $136a^3$.",
   "B. $148a^3$.",
   "C. $150a^3$.",
   "D. $172a^3$."
  ],
  "correctAnswer": "C",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"52,202 182,202 211.0,111.0 146.0,111.0\" fill=\"rgba(217,119,6,.13)\" stroke=\"none\"/><polygon points=\"52,202 146.0,111.0 52,66\" fill=\"rgba(217,119,6,.13)\" stroke=\"none\"/><polygon points=\"182,202 182,66 211.0,111.0\" fill=\"rgba(217,119,6,.13)\" stroke=\"none\"/><line x1=\"52\" y1=\"202\" x2=\"240\" y2=\"156\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"52\" y1=\"202\" x2=\"182\" y2=\"202\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"182\" y1=\"202\" x2=\"240\" y2=\"156\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"52\" y1=\"202\" x2=\"52\" y2=\"66\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"182\" y1=\"202\" x2=\"182\" y2=\"66\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"240\" y1=\"156\" x2=\"240\" y2=\"20\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"52\" y1=\"66\" x2=\"182\" y2=\"66\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"182\" y1=\"66\" x2=\"240\" y2=\"20\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"240\" y1=\"20\" x2=\"52\" y2=\"66\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"182\" y1=\"202\" x2=\"240\" y2=\"20\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"240\" y1=\"156\" x2=\"182\" y2=\"66\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"52\" y1=\"202\" x2=\"240\" y2=\"20\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"240\" y1=\"156\" x2=\"52\" y2=\"66\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"211.0\" y1=\"111.0\" x2=\"146.0\" y2=\"111.0\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"52\" y1=\"202\" x2=\"146.0\" y2=\"111.0\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"182\" y1=\"202\" x2=\"211.0\" y2=\"111.0\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><circle cx=\"52\" cy=\"202\" r=\"3.2\" fill=\"#d97706\"/><text x=\"35\" y=\"216\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A</text><circle cx=\"182\" cy=\"202\" r=\"3.2\" fill=\"#d97706\"/><text x=\"188\" y=\"219\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">B</text><circle cx=\"240\" cy=\"156\" r=\"3.2\" fill=\"#d97706\"/><text x=\"248\" y=\"164\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">C</text><circle cx=\"52\" cy=\"66\" r=\"3.2\" fill=\"#d97706\"/><text x=\"32\" y=\"62\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A'</text><circle cx=\"182\" cy=\"66\" r=\"3.2\" fill=\"#d97706\"/><text x=\"189\" y=\"62\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">B'</text><circle cx=\"240\" cy=\"20\" r=\"3.2\" fill=\"#d97706\"/><text x=\"247\" y=\"17\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">C'</text><circle cx=\"211.0\" cy=\"111.0\" r=\"3.2\" fill=\"#d97706\"/><text x=\"219.0\" y=\"115.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">E</text><circle cx=\"146.0\" cy=\"111.0\" r=\"3.2\" fill=\"#d97706\"/><text x=\"130.0\" y=\"105.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">F</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: E = BC′ ∩ CB′, F = AC′ ∩ A′C; khối đa diện ABB′A′EF tô cam</div></div>Đặt hệ tọa độ affine với $A(0;0;0)$, $B(1;0;0)$, $C(0;1;0)$, $A'(0;0;1)$; khi đó $E\\left(\\dfrac{1}{2};\\dfrac{1}{2};\\dfrac{1}{2}\\right)$, $F\\left(0;\\dfrac{1}{2};\\dfrac{1}{2}\\right)$. Thể tích khối $ABB'A'EF$ bằng $\\dfrac{5}{12}$ thể tích lăng trụ, tức $\\dfrac{5}{12}\\cdot 360a^3=150a^3$."
 },
 {
  "id": 6332,
  "type": "multiple_choice",
  "content": "Câu 32. Cho hình chóp $S.EFP$ có chiều cao bằng $30a$, diện tích $\\triangle EFP$ bằng $50a^2$. Gọi $ABCD$ là hình chữ nhật thay đổi, nội tiếp trong $\\triangle EFP$ với $A\\in EF$, $B\\in PF$, $C$ và $D\\in PE$. Biết $M\\in SB$, $N\\in SD$ thỏa mãn: $\\dfrac{SM}{SB}=\\dfrac{SN}{SD}=\\dfrac{2}{5}$. Mặt phẳng $(AMN)$ cắt $SC$ ở $K$. Thể tích $S.AMKN$ đạt giá trị lớn nhất bằng",
  "options": [
   "A. $25a^3$.",
   "B. $27a^3$.",
   "C. $16\\sqrt{2}a^3$.",
   "D. $24a^3$."
  ],
  "correctAnswer": "A",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"160,24 42,206 282,206\" fill=\"rgba(37,99,235,.07)\" stroke=\"none\"/><polygon points=\"104,206 187.2,96.8 171.5,59.0 128.8,80.0\" fill=\"rgba(217,119,6,.13)\" stroke=\"none\"/><line x1=\"42\" y1=\"206\" x2=\"282\" y2=\"206\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"282\" y1=\"206\" x2=\"228\" y2=\"148\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"228\" y1=\"148\" x2=\"42\" y2=\"206\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"160\" y1=\"24\" x2=\"42\" y2=\"206\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"160\" y1=\"24\" x2=\"282\" y2=\"206\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"160\" y1=\"24\" x2=\"228\" y2=\"148\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"104\" y1=\"206\" x2=\"228\" y2=\"206\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"228\" y1=\"206\" x2=\"206\" y2=\"164\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"206\" y1=\"164\" x2=\"82\" y2=\"164\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"82\" y1=\"164\" x2=\"104\" y2=\"206\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"160\" y1=\"24\" x2=\"228\" y2=\"206\" stroke=\"#93c5fd\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"160\" y1=\"24\" x2=\"82\" y2=\"164\" stroke=\"#93c5fd\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"160\" y1=\"24\" x2=\"206\" y2=\"164\" stroke=\"#93c5fd\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"104\" y1=\"206\" x2=\"187.2\" y2=\"96.8\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"187.2\" y1=\"96.8\" x2=\"171.5\" y2=\"59.0\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"171.5\" y1=\"59.0\" x2=\"128.8\" y2=\"80.0\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"128.8\" y1=\"80.0\" x2=\"104\" y2=\"206\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><text x=\"179.6\" y=\"58.4\" font-size=\"12\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"start\">2/5</text><text x=\"139.75\" y=\"39.5\" font-size=\"12\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"start\">1/4</text><circle cx=\"160\" cy=\"24\" r=\"3.2\" fill=\"#d97706\"/><text x=\"156\" y=\"16\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">S</text><circle cx=\"42\" cy=\"206\" r=\"3.2\" fill=\"#d97706\"/><text x=\"25\" y=\"220\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">E</text><circle cx=\"282\" cy=\"206\" r=\"3.2\" fill=\"#d97706\"/><text x=\"289\" y=\"220\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">F</text><circle cx=\"228\" cy=\"148\" r=\"3.2\" fill=\"#d97706\"/><text x=\"236\" y=\"152\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">P</text><circle cx=\"104\" cy=\"206\" r=\"3.2\" fill=\"#d97706\"/><text x=\"98\" y=\"224\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A</text><circle cx=\"228\" cy=\"206\" r=\"3.2\" fill=\"#d97706\"/><text x=\"230\" y=\"224\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">B</text><circle cx=\"206\" cy=\"164\" r=\"3.2\" fill=\"#d97706\"/><text x=\"214\" y=\"167\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">C</text><circle cx=\"82\" cy=\"164\" r=\"3.2\" fill=\"#d97706\"/><text x=\"65\" y=\"167\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">D</text><circle cx=\"187.2\" cy=\"96.8\" r=\"3.2\" fill=\"#d97706\"/><text x=\"195.2\" y=\"93.8\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">M</text><circle cx=\"128.8\" cy=\"80.0\" r=\"3.2\" fill=\"#d97706\"/><text x=\"111.80000000000001\" y=\"77.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">N</text><circle cx=\"171.5\" cy=\"59.0\" r=\"3.2\" fill=\"#d97706\"/><text x=\"179.5\" y=\"54.0\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">K</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Hình chữ nhật ABCD nội tiếp △EFP; SM/SB = SN/SD = 2/5, SK/SC = 1/4</div></div>Đặt $AB=s\\cdot PE$ với $0&lt;s&lt;1$; diện tích hình chữ nhật $ABCD$ bằng $100a^2s(1-s)$ nên thể tích $S.ABCD$ bằng $1000a^3s(1-s)$. Mặt phẳng $(AMN)$ cắt $SC$ tại $K$ với $\\dfrac{SK}{SC}=\\dfrac{1}{4}$, do đó $V_{S.AMKN}=\\dfrac{1}{10}V_{S.ABCD}=100a^3s(1-s)\\le 25a^3$, đạt được khi $s=\\dfrac{1}{2}$."
 },
 {
  "id": 6333,
  "type": "multiple_choice",
  "content": "Câu 33. Trong không gian $Oxyz$, cho điểm $M(4;-3;2)$ và đường thẳng $d: \\dfrac{x+2}{3}=\\dfrac{y+2}{2}=\\dfrac{z}{-1}$. Gọi $N(a;b;c)$ là điểm đối xứng với $M$ qua $d$. Giá trị của $a+b+c$ bằng",
  "options": [
   "A. $-2$.",
   "B. $-3$.",
   "C. $1$.",
   "D. $2$."
  ],
  "correctAnswer": "B",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><line x1=\"55\" y1=\"200\" x2=\"295\" y2=\"185\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"295,185 283,180 283,190\" fill=\"#1e3a8a\"/><text x=\"299\" y=\"201\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">x</text><line x1=\"55\" y1=\"200\" x2=\"170\" y2=\"128\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"170,128 159,130 165,139\" fill=\"#1e3a8a\"/><text x=\"175\" y=\"125\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">y</text><line x1=\"55\" y1=\"200\" x2=\"85\" y2=\"28\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"85,28 80,40 90,40\" fill=\"#1e3a8a\"/><text x=\"70\" y=\"30\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">z</text><circle cx=\"55\" cy=\"200\" r=\"3.2\" fill=\"#d97706\"/><text x=\"38\" y=\"216\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">O</text><line x1=\"95\" y1=\"218\" x2=\"285\" y2=\"55\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"292\" y=\"52\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">d</text><line x1=\"105\" y1=\"80\" x2=\"275\" y2=\"194\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><polyline points=\"179.2,129.8 189.1,121.3 199.9,128.6\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><line x1=\"150.8417181792509\" y1=\"103.51673604848548\" x2=\"144.1582818207491\" y2=\"113.48326395151452\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"235.8417181792509\" y1=\"160.51673604848548\" x2=\"229.1582818207491\" y2=\"170.48326395151452\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><circle cx=\"105\" cy=\"80\" r=\"3.2\" fill=\"#d97706\"/><text x=\"75\" y=\"70\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">M(4;−3;2)</text><circle cx=\"190\" cy=\"137\" r=\"3.2\" fill=\"#d97706\"/><text x=\"138\" y=\"157\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">H(1;0;−1)</text><circle cx=\"275\" cy=\"194\" r=\"3.2\" fill=\"#d97706\"/><text x=\"217\" y=\"214\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">N(−2;3;−4)</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: H là hình chiếu của M lên d; N đối xứng với M qua d nên MH = HN</div></div>Hình chiếu của $M$ lên $d$ là điểm $H(-2+3t;-2+2t;-t)$ thỏa mãn $\\overrightarrow{MH}$ vuông góc với vectơ chỉ phương $(3;2;-1)$, cho $t=1$ và $H(1;0;-1)$. Điểm đối xứng $N=2H-M=(-2;3;-4)$ nên $a+b+c=-3$."
 },
 {
  "id": 6334,
  "type": "multiple_choice",
  "content": "Câu 34. Trong không gian $Oxyz$, mặt cầu $(S): x^2+y^2+z^2-2x+4y-6z-m^2+2m+9=0$. Bán kính mặt cầu đạt giá trị nhỏ nhất bằng",
  "options": [
   "A. $1$.",
   "B. $\\sqrt{2}$.",
   "C. $2$.",
   "D. $3$."
  ],
  "correctAnswer": "C",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><circle cx=\"150\" cy=\"122\" r=\"92\" fill=\"rgba(37,99,235,.07)\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><ellipse cx=\"150\" cy=\"122\" rx=\"92\" ry=\"27\" fill=\"none\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><line x1=\"150\" y1=\"122\" x2=\"232\" y2=\"64\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><text x=\"199.0\" y=\"89.0\" font-size=\"14\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">R</text><circle cx=\"150\" cy=\"122\" r=\"3.2\" fill=\"#d97706\"/><text x=\"92\" y=\"144\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">I(1;−2;3)</text><circle cx=\"232\" cy=\"64\" r=\"3.2\" fill=\"#d97706\"/><text x=\"160\" y=\"232\" font-size=\"14\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">R² = (m−1)² + 4 ≥ 4  →  Rmin = 2 khi m = 1</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Mặt cầu tâm I(1;−2;3), R² = (m−1)² + 4 nên bán kính nhỏ nhất bằng 2</div></div>Mặt cầu có tâm $(1;-2;3)$ và $R^2=1+4+9-(-m^2+2m+9)=m^2-2m+5=(m-1)^2+4\\ge 4$. Bán kính nhỏ nhất bằng $2$."
 },
 {
  "id": 6335,
  "type": "multiple_choice",
  "content": "Câu 35. Trong không gian $Oxyz$, cho mặt cầu $(S): (x-1)^2+(y+2)^2+(z-3)^2=25$ và điểm $H(3;-4;4)$. Mặt phẳng $(P)$ qua $H$, cắt $(S)$ theo đường tròn có đường kính nhỏ nhất bằng",
  "options": [
   "A. $8$.",
   "B. $6$.",
   "C. $10$.",
   "D. $9$."
  ],
  "correctAnswer": "A",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><circle cx=\"132\" cy=\"126\" r=\"98\" fill=\"rgba(37,99,235,.07)\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><ellipse cx=\"132\" cy=\"126\" rx=\"98\" ry=\"28\" fill=\"none\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><polygon points=\"128,58 268,42 292,128 152,146\" fill=\"rgba(217,119,6,.13)\" stroke=\"none\"/><line x1=\"128\" y1=\"58\" x2=\"268\" y2=\"42\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"268\" y1=\"42\" x2=\"292\" y2=\"128\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"292\" y1=\"128\" x2=\"152\" y2=\"146\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"152\" y1=\"146\" x2=\"128\" y2=\"58\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"274\" y=\"38\" font-size=\"15\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">(P)</text><ellipse cx=\"188\" cy=\"96\" rx=\"58\" ry=\"19\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2.5\" transform=\"rotate(-8 188 96)\"/><line x1=\"132\" y1=\"126\" x2=\"188\" y2=\"96\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><text x=\"154.0\" y=\"99.0\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"start\">IH = 3</text><line x1=\"188\" y1=\"96\" x2=\"244\" y2=\"82\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><text x=\"216\" y=\"78\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"start\">r = 4</text><line x1=\"132\" y1=\"126\" x2=\"66\" y2=\"52\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"82\" y=\"76\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"start\">R = 5</text><circle cx=\"132\" cy=\"126\" r=\"3.2\" fill=\"#d97706\"/><text x=\"68\" y=\"150\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">I(1;−2;3)</text><circle cx=\"188\" cy=\"96\" r=\"3.2\" fill=\"#d97706\"/><text x=\"164\" y=\"120\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">H(3;−4;4)</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: (P) qua H vuông góc IH: giao tuyến nhỏ nhất, IH = 3, r = 4, đường kính 8</div></div>Mặt cầu có tâm $I(1;-2;3)$, bán kính $5$ và $IH=3$. Đường tròn giao tuyến nhỏ nhất khi khoảng cách từ $I$ đến $(P)$ lớn nhất, bằng $IH=3$; khi đó bán kính giao tuyến bằng $\\sqrt{25-9}=4$ nên đường kính bằng $8$."
 },
 {
  "id": 6336,
  "type": "fill_blank",
  "content": "Câu 36. Trong không gian $Oxyz$, cho mặt cầu $(S): x^2+y^2+z^2-8x-4y-8z+32=0$ và các điểm $A(4;-1;1)$, $B(2;-2;3)$, $C(6;-12;3)$. Gọi $M$ và $N(a;b;c)$ là các điểm di động trên $(S)$. Đặt $P=\\left|2\\overrightarrow{MA}+3\\overrightarrow{MB}-\\overrightarrow{MC}\\right|$, $Q=2a+2b+c$. Giá trị lớn nhất của $P+Q$ bằng bao nhiêu?",
  "correctAnswer": "42",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><circle cx=\"148\" cy=\"128\" r=\"74\" fill=\"rgba(37,99,235,.07)\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><ellipse cx=\"148\" cy=\"128\" rx=\"74\" ry=\"22\" fill=\"none\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><line x1=\"258\" y1=\"58\" x2=\"84\" y2=\"168\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><text x=\"196\" y=\"72\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"start\">IG = 3</text><text x=\"96\" y=\"142\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"start\">MG = 5</text><line x1=\"148\" y1=\"128\" x2=\"222\" y2=\"128\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"178\" y=\"120\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"start\">R = 2</text><circle cx=\"148\" cy=\"128\" r=\"3.2\" fill=\"#d97706\"/><text x=\"124\" y=\"154\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">I(4;2;4)</text><circle cx=\"258\" cy=\"58\" r=\"3.2\" fill=\"#d97706\"/><text x=\"244\" y=\"48\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">G(2;1;2)</text><circle cx=\"84\" cy=\"168\" r=\"3.2\" fill=\"#d97706\"/><text x=\"66\" y=\"180\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">M</text><circle cx=\"198\" cy=\"74\" r=\"3.2\" fill=\"#d97706\"/><text x=\"206\" y=\"69\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">N</text><text x=\"160\" y=\"232\" font-size=\"14\" font-weight=\"600\" fill=\"#475569\" text-anchor=\"middle\">P ≤ 20,  Q ≤ 22  →  max(P + Q) = 42</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: I(4;2;4), R = 2, IG = 3; M xa G nhất cho MG = 5, N cho Q lớn nhất</div></div>Mặt cầu có tâm $I(4;2;4)$, bán kính $2$. Ta có $2\\overrightarrow{MA}+3\\overrightarrow{MB}-\\overrightarrow{MC}=4\\overrightarrow{MG}$ với $G(2;1;2)$; $IG=3$ nên $MG\\le 5$ và $P\\le 20$. Đồng thời $Q=2a+2b+c\\le 2\\cdot4+2\\cdot2+4+2\\sqrt{2^2+2^2+1^2}=22$. Vậy giá trị lớn nhất của $P+Q$ là $20+22=42$."
 },
 {
  "id": 6337,
  "type": "fill_blank",
  "content": "Câu 37. Cho $\\triangle ABC$ có $3$ cạnh $a$, $b$, $c$ theo thứ tự lập thành cấp số cộng. Giá trị của $\\cot\\dfrac{A}{2}\\cot\\dfrac{C}{2}$ bằng bao nhiêu?",
  "correctAnswer": "3",
  "explanation": "Theo công thức nửa góc, $\\cot\\dfrac{A}{2}\\cot\\dfrac{C}{2}=\\dfrac{s}{s-b}$ với $s$ là nửa chu vi. Vì $a+c=2b$ nên $s=\\dfrac{3b}{2}$ và $s-b=\\dfrac{b}{2}$, do đó tích bằng $3$."
 },
 {
  "id": 6338,
  "type": "fill_blank",
  "content": "Câu 38. Bảng dưới đây cho biết kết quả thi thử THPT môn Toán của một khối học sinh lớp 12: <table><tr><th>Số học sinh</th><td>6</td><td>9</td><td>15</td><td>33</td><td>30</td><td>18</td><td>9</td></tr><tr><th>Điểm</th><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td></tr></table> Điểm trung bình của mỗi học sinh bằng bao nhiêu?",
  "correctAnswer": "7.35",
  "explanation": "Tổng số học sinh là $6+9+15+33+30+18+9=120$. Tổng điểm là $6\\cdot4+9\\cdot5+15\\cdot6+33\\cdot7+30\\cdot8+18\\cdot9+9\\cdot10=882$. Điểm trung bình bằng $\\dfrac{882}{120}=7{,}35$."
 },
 {
  "id": 6339,
  "type": "multiple_choice",
  "content": "Câu 39. Trong một trường học, tỉ lệ học sinh học tiếng Anh là $0{,}5$; tiếng Pháp là $0{,}4$; tiếng Đức là $0{,}3$. Tỉ lệ các em vừa học tiếng Anh, vừa học tiếng Pháp là $0{,}25$; tỉ lệ các em vừa học tiếng Anh vừa học tiếng Đức là $0{,}2$; tỉ lệ các em vừa học tiếng Pháp vừa học tiếng Đức là $0{,}15$; tỉ lệ các em học cả ba thứ tiếng nói trên là $0{,}1$. Chọn ngẫu nhiên một em, xác suất để em đó không học bất kì thứ tiếng nào trong $3$ thứ tiếng nói trên là",
  "options": [
   "A. $0{,}4$.",
   "B. $0{,}3$.",
   "C. $0{,}29$.",
   "D. $0{,}36$."
  ],
  "correctAnswer": "B",
  "explanation": "Theo nguyên lí bao hàm – loại trừ, tỉ lệ học ít nhất một thứ tiếng là $0{,}5+0{,}4+0{,}3-0{,}25-0{,}2-0{,}15+0{,}1=0{,}7$. Xác suất không học thứ tiếng nào là $1-0{,}7=0{,}3$."
 },
 {
  "id": 6340,
  "type": "multiple_choice",
  "content": "Câu 40. Nhà kho của một cửa hàng có $4$ ngăn hàng: - Ngăn I có $4$ hộp hàng, mỗi hộp có $6$ chính phẩm, $4$ phế phẩm; - Ngăn II có $2$ hộp hàng, mỗi hộp có $3$ chính phẩm, $7$ phế phẩm; - Ngăn III có $1$ hộp hàng, mỗi hộp có chứa $7$ chính phẩm, $3$ phế phẩm; - Ngăn IV có $3$ hộp hàng, mỗi hộp có chứa $4$ chính phẩm, $6$ phế phẩm. Chọn ngẫu nhiên $1$ hộp hàng, rồi lấy ra ngẫu nhiên $2$ sản phẩm. Xác suất để có duy nhất $1$ loại sản phẩm là",
  "options": [
   "A. $\\dfrac{73}{150}$.",
   "B. $\\dfrac{72}{151}$.",
   "C. $\\dfrac{77}{150}$.",
   "D. $\\dfrac{2}{5}$."
  ],
  "correctAnswer": "A",
  "explanation": "Có $10$ hộp. Xác suất lấy $2$ sản phẩm cùng loại ở các ngăn I, II, III, IV lần lượt là $\\dfrac{\\binom{6}{2}+\\binom{4}{2}}{\\binom{10}{2}}=\\dfrac{7}{15}$, $\\dfrac{8}{15}$, $\\dfrac{8}{15}$, $\\dfrac{7}{15}$. Xác suất cần tìm là $\\dfrac{4\\cdot\\dfrac{7}{15}+2\\cdot\\dfrac{8}{15}+1\\cdot\\dfrac{8}{15}+3\\cdot\\dfrac{7}{15}}{10}=\\dfrac{73}{150}$."
 },
 {
  "id": 6341,
  "type": "multiple_choice",
  "content": "Câu 41. Lúc $3$ giờ, kim giờ và kim phút vuông góc với nhau. Biết rằng sau ít nhất $x$ phút nữa, kim giờ và kim phút lại vuông góc với nhau. Khi đó, $x$ gần nhất với giá trị nào dưới đây?",
  "options": [
   "A. $32{,}9$.",
   "B. $32{,}7$.",
   "C. $31{,}3$.",
   "D. $31{,}4$."
  ],
  "correctAnswer": "B",
  "explanation": "Kim phút quay nhanh hơn kim giờ $6-0{,}5=5{,}5$ độ mỗi phút. Để lại vuông góc, góc giữa hai kim phải thay đổi $180^\\circ$, cần $\\dfrac{180}{5{,}5}\\approx 32{,}7$ phút."
 },
 {
  "id": 6342,
  "type": "multiple_choice",
  "content": "Câu 42. Trên mặt bàn có $2025$ đồng xu như nhau, mỗi đồng xu có một mặt xanh, một mặt đỏ, ban đầu các đồng xu đều có mặt xanh ngửa lên trên. Thực hiện trò chơi sau đây: mỗi lượt chơi phải đổi mặt $4$ đồng xu nào đó trên bàn. Sau một số hữu hạn lần chơi khác nhau, khả năng nào có thể xảy ra?",
  "options": [
   "A. Tất cả các đồng xu trên bàn đều ngửa mặt đỏ lên trên.",
   "B. Có đúng $71$ đồng xu ngửa mặt đỏ lên.",
   "C. Có đúng $1$ đồng xu ngửa mặt đỏ lên.",
   "D. Có đúng $35$ đồng xu ngửa mặt xanh lên."
  ],
  "correctAnswer": "D",
  "explanation": "Mỗi lượt đổi mặt $4$ đồng xu làm số đồng xu mặt đỏ thay đổi một lượng chẵn, nên số đồng xu mặt đỏ luôn là số chẵn. Các phương án A ($2025$), B ($71$), C ($1$) đều là số lẻ nên không thể xảy ra; phương án D ứng với $2025-35=1990$ đồng xu mặt đỏ, là số chẵn và có thể đạt được."
 },
 {
  "id": 6343,
  "type": "multiple_choice",
  "content": "Câu 43. Tổ I có $7$ nữ, $3$ nam và tổ II có $8$ nữ, $2$ nam. Cô chủ nhiệm gọi ngẫu nhiên $2$ bạn ở tổ I, $3$ bạn ở tổ II đi làm công tác từ thiện. Từ $5$ bạn đã chọn, cô cử ngẫu nhiên $2$ bạn tham gia nấu cháo cho bệnh viện. Xác suất để trong $2$ bạn này có ít nhất $1$ nữ gần nhất với kết quả nào dưới đây?",
  "options": [
   "A. $0{,}85$.",
   "B. $0{,}97$.",
   "C. $0{,}95$.",
   "D. $0{,}91$."
  ],
  "correctAnswer": "C",
  "explanation": "Gọi $M$ là số nam trong $5$ bạn đã chọn. Xác suất cả $2$ bạn được cử đều là nam bằng $\\dfrac{\\mathbb{E}[M(M-1)]}{20}\\approx 0{,}049$. Vậy xác suất có ít nhất $1$ nữ xấp xỉ $1-0{,}049=0{,}951$, gần nhất với $0{,}95$."
 },
 {
  "id": 6344,
  "type": "multiple_choice",
  "content": "Câu 44. An và Bình chơi một trò chơi: Trong hộp của An có $8$ số $\\{1;2;3;4;5;6;7;8\\}$, trong hộp của Bình có $7$ số $\\{1;2;3;4;5;6;7\\}$. Mỗi bạn bốc trong hộp của mình ra $4$ chữ số bất kỳ rồi sắp xếp $4$ chữ số đó để được số lớn nhất. Xác suất để số của An lớn hơn số của Bình là",
  "options": [
   "A. $\\dfrac{26}{35}$.",
   "B. $\\dfrac{5}{7}$.",
   "C. $\\dfrac{27}{35}$.",
   "D. $\\dfrac{24}{35}$."
  ],
  "correctAnswer": "A",
  "explanation": "Số của mỗi bạn được quyết định bởi bộ $4$ chữ số bốc được xếp giảm dần. Có $\\binom{8}{4}\\binom{7}{4}=2450$ cặp kết quả đồng khả năng; đếm theo chữ số lớn nhất rồi lần lượt các chữ số tiếp theo, số cặp mà số của An lớn hơn số của Bình là $1820$. Xác suất bằng $\\dfrac{1820}{2450}=\\dfrac{26}{35}$."
 },
 {
  "id": 6345,
  "type": "multiple_choice",
  "content": "Câu 45. Trong hộp có $27$ tấm thẻ được đánh số từ $1$ đến $27$. Minh rút ra $1$ thẻ không hoàn lại rồi Hà rút ra $1$ thẻ. Xác suất cả $2$ bạn đều rút được thẻ ghi số nguyên tố là",
  "options": [
   "A. $\\dfrac{5}{39}$.",
   "B. $\\dfrac{4}{39}$.",
   "C. $\\dfrac{6}{39}$.",
   "D. $\\dfrac{7}{39}$."
  ],
  "correctAnswer": "B",
  "explanation": "Từ $1$ đến $27$ có $9$ số nguyên tố: $2;3;5;7;11;13;17;19;23$. Xác suất cần tìm là $\\dfrac{9}{27}\\cdot\\dfrac{8}{26}=\\dfrac{4}{39}$."
 },
 {
  "id": 6346,
  "type": "multiple_choice",
  "content": "Câu 46. Bảng dưới đây ghi lại thu nhập của một số gia đình ở một khu phố: <table><tr><th>Thu nhập (triệu VNĐ)</th><td>[200;250)</td><td>[250;300)</td><td>[300;350)</td><td>[350;400)</td><td>[450;500)</td></tr><tr><th>Số hộ</th><td>24</td><td>62</td><td>34</td><td>21</td><td>9</td></tr></table> $Q_3-Q_1$ gần nhất với kết quả nào dưới đây?",
  "options": [
   "A. $78{,}1$.",
   "B. $78{,}6$.",
   "C. $77{,}3$.",
   "D. $78{,}5$."
  ],
  "correctAnswer": "A",
  "explanation": "Tổng số hộ là $150$. Tứ phân vị thứ nhất nằm trong nhóm $[250;300)$: $Q_1=250+\\dfrac{37{,}5-24}{62}\\cdot 50\\approx 260{,}9$. Tứ phân vị thứ ba nằm trong nhóm $[300;350)$: $Q_3=300+\\dfrac{112{,}5-86}{34}\\cdot 50\\approx 339{,}0$. Vậy $Q_3-Q_1\\approx 78{,}1$."
 },
 {
  "id": 6347,
  "type": "multiple_choice",
  "content": "Câu 47. Cho các biến cố $A$, $B$, $C$ thỏa mãn: $P(A\\cap B)=0{,}45$; $P(C)=0{,}60$ và $P(A\\cap B\\cap \\overline{C})=0{,}3$. Khi đó, $P((A\\cap B)\\mid C)$ bằng bao nhiêu?",
  "options": [
   "A. $\\dfrac{2}{5}$.",
   "B. $\\dfrac{1}{3}$.",
   "C. $\\dfrac{1}{5}$.",
   "D. $\\dfrac{1}{4}$."
  ],
  "correctAnswer": "D",
  "explanation": "$P(A\\cap B\\cap C)=P(A\\cap B)-P(A\\cap B\\cap\\overline{C})=0{,}45-0{,}3=0{,}15$. Do đó $P((A\\cap B)\\mid C)=\\dfrac{0{,}15}{0{,}60}=\\dfrac{1}{4}$."
 },
 {
  "id": 6348,
  "type": "multiple_choice",
  "content": "Câu 48. Cho hàm số $f(x)=x^3-3x^2+(m-1)x+m-1$. Để $f'(x)$ đạt giá trị nhỏ nhất bằng $7$ thì giá trị của $m$ bằng",
  "options": [
   "A. $11$.",
   "B. $12$.",
   "C. $9$.",
   "D. $13$."
  ],
  "correctAnswer": "A",
  "explanation": "$f'(x)=3x^2-6x+m-1=3(x-1)^2+m-4$, đạt giá trị nhỏ nhất $m-4$ tại $x=1$. Cần $m-4=7$, tức $m=11$."
 },
 {
  "id": 6349,
  "type": "multiple_choice",
  "content": "Câu 49. Cho hàm số $f(x)=x^3-3x^2+(m-1)x+m-1$. Để hàm số $f(x)$ đạt cực trị tại $x_1$, $x_2$ thỏa mãn $x_1^2+x_2^2-4x_1x_2=12$ thì giá trị của $m$ là",
  "options": [
   "A. $3$.",
   "B. $-3$.",
   "C. $-4$.",
   "D. $-2$."
  ],
  "correctAnswer": "B",
  "explanation": "$x_1$, $x_2$ là nghiệm của $f'(x)=3x^2-6x+m-1=0$ nên $x_1+x_2=2$, $x_1x_2=\\dfrac{m-1}{3}$. Khi đó $x_1^2+x_2^2-4x_1x_2=(x_1+x_2)^2-6x_1x_2=4-2(m-1)=6-2m=12$, suy ra $m=-3$."
 },
 {
  "id": 6350,
  "type": "multiple_choice",
  "content": "Câu 50. Cho hàm số $f(x)=x^3-3x^2+(m-1)x+m-1$. Đồ thị hàm số $f(x)$ cắt trục $Ox$ tại $3$ điểm có hoành độ lập thành cấp số cộng thì $m$ thuộc khoảng nào dưới đây?",
  "options": [
   "A. $(-\\infty;-5)$.",
   "B. $(-5;-1)$.",
   "C. $(-1;2)$.",
   "D. $(1;5)$."
  ],
  "correctAnswer": "D",
  "explanation": "Gọi ba hoành độ giao điểm là $r-d$, $r$, $r+d$; tổng của chúng bằng $3$ theo Viète nên $r=1$, tức $f(1)=0$. Mà $f(1)=2m-4$ nên $m=2$, thuộc khoảng $(1;5)$. Kiểm tra lại: với $m=2$, $f(x)=(x-1)(x^2-2x-1)$ có ba nghiệm $1-\\sqrt{2}$, $1$, $1+\\sqrt{2}$ lập thành cấp số cộng."
 }
];
