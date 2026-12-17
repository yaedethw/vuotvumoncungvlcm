// Câu hỏi của đề vlcmh002 — tách riêng để web chỉ tải khi học sinh mở đề này.
(window.allExamsData = window.allExamsData || {})["vlcmh002"] = [
 {
  "id": 6201,
  "type": "fill_blank",
  "content": "Câu 1. Cho dãy số $(u_n)$ xác định bởi $\\begin{cases}u_1=11\\\\u_{n+1}=10(u_n+1)-9n\\end{cases}$, $n\\ge 1$. Giá trị $u_6$ bằng bao nhiêu?",
  "correctAnswer": "1100005",
  "explanation": "Thay lần lượt: $u_2=10(11+1)-9=111$, $u_3=10(111+1)-18=1102$, $u_4=11003$, $u_5=110004$. Vậy $u_6=10(110004+1)-45=1100005$."
 },
 {
  "id": 6202,
  "type": "multiple_choice",
  "content": "Câu 2. Có bao nhiêu giá trị nguyên dương của tham số $m\\le 10$, để mọi $x$ thuộc $[0;5]$ là nghiệm của bất phương trình $x^2-mx-(m+1)\\le 0$?",
  "options": [
   "A. 6.",
   "B. 7.",
   "C. 8.",
   "D. 5."
  ],
  "correctAnswer": "B",
  "explanation": "Parabol $y=x^2-mx-(m+1)$ có hệ số $x^2$ dương nên giá trị lớn nhất trên $[0;5]$ đạt tại một đầu mút. Cần $f(0)=-m-1\\le 0$ và $f(5)=24-6m\\le 0$, tức $m\\ge 4$. Với $m$ nguyên dương, $m\\le 10$ được $m\\in\\{4;5;\\dots;10\\}$, có 7 giá trị."
 },
 {
  "id": 6203,
  "type": "fill_blank",
  "content": "Câu 3. Cho $\\tan x=3$. Giá trị của biểu thức $P=\\dfrac{\\sin^3x-3\\sin^2x\\cos x+54\\cos^3x}{\\sin x-3\\cos^3x}$ bằng bao nhiêu?",
  "correctAnswer": "2",
  "explanation": "Chia cả tử và mẫu cho $\\cos^3x$: tử số thành $\\tan^3x-3\\tan^2x+54=27-27+54=54$; mẫu số thành $\\tan x(1+\\tan^2x)-3=3\\cdot10-3=27$. Vậy $P=\\dfrac{54}{27}=2$."
 },
 {
  "id": 6204,
  "type": "fill_blank",
  "content": "Câu 4. Cho $m$, $n$ là các số thực thỏa mãn $\\lim_{x\\to3}\\dfrac{x^2+(m-1)x+n+2}{x-3}=8$. Khi đó, $2m+n$ bằng bao nhiêu?",
  "correctAnswer": "-11",
  "explanation": "Giới hạn hữu hạn nên tử số phải bằng 0 tại $x=3$: $9+3(m-1)+n+2=0$, tức $3m+n+8=0$. Khi đó giới hạn bằng đạo hàm của tử số tại $x=3$: $6+m-1=m+5=8$ nên $m=3$, suy ra $n=-17$. Vậy $2m+n=-11$."
 },
 {
  "id": 6205,
  "type": "multiple_choice",
  "content": "Câu 5. Cho hàm số $f(x)=\\dfrac13x^3-6x^2+20x-m+7$. Có bao nhiêu giá trị nguyên của $x$ để $f'(x)\\le 0$?",
  "options": [
   "A. 7.",
   "B. 8.",
   "C. 9.",
   "D. 10."
  ],
  "correctAnswer": "C",
  "explanation": "$f'(x)=x^2-12x+20=(x-2)(x-10)\\le 0$ khi $2\\le x\\le 10$. Các số nguyên thỏa mãn là $2;3;\\dots;10$, có 9 số."
 },
 {
  "id": 6206,
  "type": "fill_blank",
  "content": "Câu 6. Biết rằng hàm số $f(x)=\\begin{cases}2ax+1,&x\\le 0\\\\x^2+ax+1,&x>0\\end{cases}$ có đạo hàm tại $x=0$. Khi đó, $a$ bằng bao nhiêu?",
  "correctAnswer": "0",
  "explanation": "Hàm số liên tục tại $x=0$ với mọi $a$ (hai nhánh cùng cho giá trị 1). Đạo hàm trái tại 0 bằng $2a$, đạo hàm phải bằng $a$. Có đạo hàm tại 0 nên $2a=a$, tức $a=0$."
 },
 {
  "id": 6207,
  "type": "multiple_choice",
  "content": "Câu 7. Cho hàm số $y=f(x)$ đồng biến trên $(a;b)$, $y=g(x)$ nghịch biến trên $(a;b)$. Khẳng định nào dưới đây là đúng?",
  "options": [
   "A. $y=f(x)+g(x)$ tăng trên $(a;b)$.",
   "B. $y=k.g(x)$ giảm trên $(a;b)$, $k$ bất kỳ thuộc $\\mathbb{R}$.",
   "C. $y=f(x)-g(x)$ tăng trên $(a;b)$.",
   "D. $y=k.f(x)+l.g(x)$ giảm trên $(a;b)$, $k,l$ bất kỳ thuộc $\\mathbb{R}$."
  ],
  "correctAnswer": "C",
  "explanation": "$-g(x)$ đồng biến trên $(a;b)$ nên $f(x)-g(x)=f(x)+(-g(x))$ là tổng của hai hàm đồng biến, do đó đồng biến (tăng) trên $(a;b)$. Các khẳng định còn lại sai vì dấu của $k,l$ tùy ý."
 },
 {
  "id": 6208,
  "type": "multiple_choice",
  "content": "Câu 8. Cho hàm số $f(x)$ bậc bốn có đồ thị hàm số $f'(x)$ như hình vẽ (đồ thị $f'(x)$ đi qua $(-2;-2)$ và $(0;0)$, đạt cực đại tại $(-1;2)$, cực tiểu tại $(1;-2)$). Hàm số $g(x)=f(x)+\\dfrac13x^3-3x^2+11x-5$ đồng biến trên khoảng nào dưới đây?",
  "options": [
   "A. $(-1;1)$.",
   "B. $(-\\infty,-8)$.",
   "C. $(-8,-1)$.",
   "D. $(-8;-3)$."
  ],
  "correctAnswer": "A",
  "explanation": "$g'(x)=f'(x)+x^2-6x+11=f'(x)+(x-3)^2+2$. Trên $(-1;1)$, từ đồ thị $f'(x)\\ge -2$ còn $(x-3)^2+2&gt;2$ nên $g'(x)&gt;0$; vậy $g$ đồng biến trên $(-1;1)$."
 },
 {
  "id": 6209,
  "type": "fill_blank",
  "content": "Câu 9. Cho hàm số $y=-x^3+6x^2-9x+5$. Gọi $d$, $d'$ lần lượt là các đường thẳng đi qua các điểm cực trị của đồ thị hàm số và song song với trục $Ox$. Khoảng cách giữa hai đường $d$ và $d'$ bằng bao nhiêu?",
  "correctAnswer": "4",
  "explanation": "$y'=-3x^2+12x-9=-3(x-1)(x-3)$ nên hai điểm cực trị có hoành độ $x=1$ và $x=3$, tung độ tương ứng $y(1)=1$, $y(3)=5$. Hai đường thẳng ngang qua chúng là $y=1$ và $y=5$, khoảng cách bằng $|5-1|=4$."
 },
 {
  "id": 6210,
  "type": "multiple_choice",
  "content": "Câu 10. Cho hàm số $y=3x^4+8(k-3)x^3+12(k^2-8k+15)x^2+7k-1$. Tích các giá trị nguyên của $k$ thuộc đoạn $[0;6]$ để hàm số có đúng ba điểm cực trị bằng bao nhiêu?",
  "options": [
   "A. 18.",
   "B. 24.",
   "C. 28.",
   "D. 30."
  ],
  "correctAnswer": "B",
  "explanation": "$y'=12x\\left[x^2+2(k-3)x+k^2-8k+15\\right]$. Hàm số có đúng ba điểm cực trị khi phương trình bậc hai trong ngoặc có hai nghiệm phân biệt khác $0$, tức biệt thức $8(k-3)&gt;0$ và $k^2-8k+15\\ne0$, hay $k&gt;3$, $k\\ne5$. Với $k$ nguyên thuộc $[0;6]$ ta được $k=4$ và $k=6$, tích bằng $4\\cdot6=24$."
 },
 {
  "id": 6211,
  "type": "multiple_choice",
  "content": "Câu 11. Cho hàm số $y=x^6+(1-x^2)^3$ với $x\\in[-1;1]$. Biết giá trị lớn nhất của hàm số bằng $a^2-6a+10$. Khi đó, giá trị của $a$ bằng bao nhiêu?",
  "options": [
   "A. $a=2$.",
   "B. $a=-3$.",
   "C. $a=3$.",
   "D. $a=4$."
  ],
  "correctAnswer": "C",
  "explanation": "Đặt $t=x^2\\in[0;1]$ thì $y=t^3+(1-t)^3=3t^2-3t+1$, parabol đạt giá trị lớn nhất trên $[0;1]$ tại hai đầu mút, bằng 1. Vậy $a^2-6a+10=1$, tức $(a-3)^2=0$, nên $a=3$."
 },
 {
  "id": 6212,
  "type": "fill_blank",
  "content": "Câu 12. Cho 4 số nguyên dương, trong đó 3 số đầu lập thành cấp số cộng, 3 số sau lập thành cấp số nhân. Tổng của số hạng đầu và số hạng cuối bằng 37, tổng của hai số hạng giữa bằng 36. Tích của 4 số hạng đó bằng bao nhiêu?",
  "correctAnswer": "96000",
  "explanation": "Gọi 4 số là $a,b,c,d$. Ta có $a+c=2b$, $c^2=bd$, $a+d=37$, $b+c=36$. Giải hệ với $a,b,c,d$ nguyên dương được $a=12$, $b=16$, $c=20$, $d=25$ (kiểm tra: $12,16,20$ là cấp số cộng; $16,20,25$ là cấp số nhân). Tích bằng $12\\cdot16\\cdot20\\cdot25=96000$."
 },
 {
  "id": 6213,
  "type": "fill_blank",
  "content": "Câu 13. Phương trình $12.4^x+2(3x-7)2^x+2-x=0$ có bao nhiêu nghiệm?",
  "correctAnswer": "2",
  "explanation": "Xét hàm số $f(x)=12.4^x+2(3x-7)2^x+2-x$. Ta có $f(-3)=1{,}1875&gt;0$, $f(-2)=-1{,}75&lt;0$ nên có một nghiệm trong $(-3;-2)$; $f(0)=0$ nên $x=0$ là nghiệm. Khảo sát đạo hàm cho thấy $f$ giảm rồi tăng với một điểm cực tiểu duy nhất trên khoảng liên quan và $f(x)&gt;0$ khi $x\\le-3$ cũng như khi $x&gt;0$, nên phương trình có đúng 2 nghiệm."
 },
 {
  "id": 6214,
  "type": "fill_blank",
  "content": "Câu 14. Cho hình hộp đứng $ABCD.A'B'C'D'$ có $AA'=12$, $AB=25$, $BC=12$, $\\widehat{BAD}=120^\\circ$. Giá trị của $\\left(\\overrightarrow{AB}+\\overrightarrow{B'C'}+\\overrightarrow{DD'}\\right)^2$ bằng bao nhiêu?",
  "correctAnswer": "613",
  "explanation": "$\\overrightarrow{B'C'}=\\overrightarrow{BC}$ và $\\overrightarrow{DD'}=\\overrightarrow{AA'}$ vuông góc với mặt đáy. Góc giữa $\\overrightarrow{AB}$ và $\\overrightarrow{BC}$ bằng $120^\\circ$ nên bình phương độ dài tổng bằng $25^2+12^2+12^2+2\\cdot25\\cdot12\\cos120^\\circ=625+144+144-300=613$."
 },
 {
  "id": 6215,
  "type": "multiple_choice",
  "content": "Câu 15. Trong không gian $Oxyz$, cho mặt cầu $(S):x^2+y^2+z^2+6x-4y-14z+37=0$ và điểm $M(-5;4;6)$. Gọi $(\\alpha)$ là mặt phẳng thay đổi đi qua $M$ và $(\\alpha)$ cắt $(S)$ theo giao tuyến là đường tròn có bán kính $r$. Tổng các giá trị nguyên dương của $r$ bằng bao nhiêu?",
  "options": [
   "A. 9.",
   "B. 8.",
   "C. 12.",
   "D. 11."
  ],
  "correctAnswer": "A",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><circle cx=\"145\" cy=\"118\" r=\"90\" fill=\"rgba(37,99,235,.06)\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><ellipse cx=\"145\" cy=\"118\" rx=\"90\" ry=\"25\" fill=\"none\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><polygon points=\"92,112 205,48 272,88 160,154\" fill=\"rgba(217,119,6,.13)\" stroke=\"#d97706\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><ellipse cx=\"180\" cy=\"98\" rx=\"52\" ry=\"19\" transform=\"rotate(-18 180 98)\" fill=\"rgba(217,119,6,.10)\" stroke=\"#d97706\" stroke-width=\"2.5\"/><line x1=\"132\" y1=\"128\" x2=\"224\" y2=\"76\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"132\" y1=\"128\" x2=\"180\" y2=\"98\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"180\" y1=\"98\" x2=\"224\" y2=\"76\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"132\" y1=\"128\" x2=\"205\" y2=\"82\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M188 99 L196 88 L205 94\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\"/><circle cx=\"132\" cy=\"128\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"180\" cy=\"98\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"205\" cy=\"82\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"224\" cy=\"76\" r=\"3.2\" fill=\"#d97706\"/><text x=\"116\" y=\"145\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">I</text><text x=\"176\" y=\"120\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">H</text><text x=\"212\" y=\"76\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">M</text><text x=\"231\" y=\"73\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A</text><text x=\"150\" y=\"88\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">R = 5</text><text x=\"153\" y=\"122\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">d</text><text x=\"202\" y=\"76\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">r</text><text x=\"176\" y=\"116\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">IM = 3</text><text x=\"250\" y=\"62\" font-size=\"15\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">(α)</text><text x=\"48\" y=\"52\" font-size=\"15\" font-weight=\"700\" fill=\"#1e3a8a\" text-anchor=\"start\">(S)</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Mặt phẳng (α) qua M cắt (S); H là tâm thiết diện, IH = d, HA = r, IA = R = 5, IM = 3.</div></div>Mặt cầu có tâm $I(-3;2;7)$, bán kính $R=5$; $IM=3$. Khoảng cách $d$ từ $I$ đến $(\\alpha)$ thỏa $0\\le d\\le3$ nên $r=\\sqrt{R^2-d^2}$ nhận mọi giá trị trong $[4;5]$. Các giá trị nguyên dương của $r$ là 4 và 5, tổng bằng 9."
 },
 {
  "id": 6216,
  "type": "multiple_choice",
  "content": "Câu 16. Gọi $M(a;b;c)$ là điểm thay đổi trên mặt cầu $(S):x^2+y^2+z^2-14x-4y+6z+50=0$. Giá trị lớn nhất của $a+b+c$ bằng bao nhiêu?",
  "options": [
   "A. 10.",
   "B. 11.",
   "C. 12.",
   "D. 16."
  ],
  "correctAnswer": "C",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><circle cx=\"145\" cy=\"118\" r=\"90\" fill=\"rgba(37,99,235,.06)\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><ellipse cx=\"145\" cy=\"118\" rx=\"90\" ry=\"25\" fill=\"none\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><polygon points=\"150,22 268,52 232,132 118,100\" fill=\"rgba(217,119,6,.13)\" stroke=\"#d97706\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><line x1=\"132\" y1=\"132\" x2=\"205\" y2=\"58\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><circle cx=\"132\" cy=\"132\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"205\" cy=\"58\" r=\"3.2\" fill=\"#d97706\"/><text x=\"124\" y=\"156\" font-size=\"14\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">I(7;2;-3)</text><text x=\"213\" y=\"53\" font-size=\"14\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">M(a;b;c)</text><text x=\"142\" y=\"88\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">R = 2√3</text><text x=\"238\" y=\"42\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">tiếp diện</text><path d=\"M176 104 A42 42 0 0 1 190 82\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\"/><text x=\"8\" y=\"210\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">a + b + c lớn nhất khi M theo hướng (1;1;1) từ I</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: M trên mặt cầu theo hướng (1;1;1) từ tâm I(7;2;-3), IM = R = 2√3, tại đó a+b+c lớn nhất.</div></div>Mặt cầu có tâm $I(7;2;-3)$, bán kính $R=\\sqrt{49+4+9-50}=2\\sqrt3$. Theo bất đẳng thức Cauchy, $(a-7)+(b-2)+(c+3)\\le\\sqrt3\\cdot R=6$, nên $a+b+c\\le6+6=12$. Giá trị lớn nhất bằng 12."
 },
 {
  "id": 6217,
  "type": "multiple_choice",
  "content": "Câu 17. Trong không gian $Oxyz$, cho điểm $M(3;5;2)$ và đường thẳng $\\Delta:\\dfrac{x-4}{2}=\\dfrac{y-1}{1}=\\dfrac{z-3}{2}$. Gọi $(P)$ là mặt phẳng chứa $\\Delta$ sao cho khoảng cách từ $M$ đến $(P)$ lớn nhất. Phương trình mặt phẳng $(P)$ có dạng $ax+by+cz-3=0$. Khi đó $a.b.c$ bằng bao nhiêu?",
  "options": [
   "A. $-3$.",
   "B. 4.",
   "C. $-5$.",
   "D. $-4$."
  ],
  "correctAnswer": "D",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><line x1=\"62\" y1=\"198\" x2=\"292\" y2=\"198\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"292,198 280,193 280,203\" fill=\"#1e3a8a\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\"/><text x=\"296\" y=\"214\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">x</text><line x1=\"62\" y1=\"198\" x2=\"150\" y2=\"140\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"150,140 139,142 145,151\" fill=\"#1e3a8a\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\"/><text x=\"155\" y=\"137\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">y</text><line x1=\"62\" y1=\"198\" x2=\"62\" y2=\"28\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"62,28 57,40 67,40\" fill=\"#1e3a8a\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\"/><text x=\"47\" y=\"25\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">z</text><circle cx=\"62\" cy=\"198\" r=\"3.2\" fill=\"#1e3a8a\"/><text x=\"45\" y=\"215\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">O</text><polygon points=\"82,178 214,196 282,92 150,72\" fill=\"rgba(217,119,6,.13)\" stroke=\"#d97706\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><line x1=\"92\" y1=\"176\" x2=\"248\" y2=\"104\" stroke=\"#1e3a8a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"150\" y1=\"142\" x2=\"222\" y2=\"72\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M154 143 L166 132 L170 124\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\"/><circle cx=\"150\" cy=\"142\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"222\" cy=\"72\" r=\"3.2\" fill=\"#d97706\"/><text x=\"142\" y=\"166\" font-size=\"14\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A(4;1;3)</text><text x=\"229\" y=\"67\" font-size=\"14\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">M(3;5;2)</text><text x=\"245\" y=\"110\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">Δ</text><text x=\"252\" y=\"80\" font-size=\"15\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">(P)</text><text x=\"176\" y=\"96\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">AM ⊥ Δ</text><text x=\"92\" y=\"214\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">d(M,(P)) lớn nhất = AM</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: (P) chứa Δ, A thuộc Δ và AM vuông góc Δ nên khoảng cách từ M đến (P) lớn nhất bằng AM.</div></div>Điểm $A(4;1;3)$ thuộc $\\Delta$ và $\\overrightarrow{AM}=(-1;4;-1)$ vuông góc với vectơ chỉ phương $(2;1;2)$ của $\\Delta$. Khoảng cách từ $M$ đến mặt phẳng chứa $\\Delta$ lớn nhất khi $(P)$ có vectơ pháp tuyến cùng phương $\\overrightarrow{AM}$, tức $(P):(x-4)-4(y-1)+(z-3)=0$ hay $x-4y+z-3=0$. Vậy $a.b.c=1\\cdot(-4)\\cdot1=-4$."
 },
 {
  "id": 6218,
  "type": "multiple_choice",
  "content": "Câu 18. Trong không gian $Oxyz$, cho điểm $I(2;4;3)$. Mặt phẳng $(\\alpha)$ đi qua $I$ cắt các trục $Ox$, $Oy$, $Oz$ lần lượt tại các điểm $M$, $N$, $E$ sao cho $I$ là trực tâm $\\triangle MNE$. Phương trình mặt phẳng $(\\alpha)$ là",
  "options": [
   "A. $3x+4y+2z-29=0$.",
   "B. $2x+4y+3z-29=0$.",
   "C. $2x-4y+3z-29=0$.",
   "D. $2x+4y+3z-27=0$."
  ],
  "correctAnswer": "B",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><line x1=\"62\" y1=\"198\" x2=\"292\" y2=\"198\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"292,198 280,193 280,203\" fill=\"#1e3a8a\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\"/><text x=\"296\" y=\"214\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">x</text><line x1=\"62\" y1=\"198\" x2=\"150\" y2=\"140\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"150,140 139,142 145,151\" fill=\"#1e3a8a\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\"/><text x=\"155\" y=\"137\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">y</text><line x1=\"62\" y1=\"198\" x2=\"62\" y2=\"28\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"62,28 57,40 67,40\" fill=\"#1e3a8a\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\"/><text x=\"47\" y=\"25\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">z</text><circle cx=\"62\" cy=\"198\" r=\"3.2\" fill=\"#1e3a8a\"/><text x=\"45\" y=\"215\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">O</text><polygon points=\"262,198 166,128 62,42\" fill=\"rgba(217,119,6,.13)\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linejoin=\"round\"/><line x1=\"150\" y1=\"132\" x2=\"262\" y2=\"198\" stroke=\"#d97706\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"150\" y1=\"132\" x2=\"166\" y2=\"128\" stroke=\"#d97706\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"150\" y1=\"132\" x2=\"62\" y2=\"42\" stroke=\"#d97706\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"62\" y1=\"198\" x2=\"150\" y2=\"132\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M72 190 L86 184 L92 172\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\"/><circle cx=\"262\" cy=\"198\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"166\" cy=\"128\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"62\" cy=\"42\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"150\" cy=\"132\" r=\"3.2\" fill=\"#d97706\"/><text x=\"267\" y=\"215\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">M</text><text x=\"173\" y=\"123\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">N</text><text x=\"69\" y=\"38\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">E</text><text x=\"158\" y=\"150\" font-size=\"14\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">I(2;4;3)</text><text x=\"92\" y=\"158\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">OI ⊥ (MNE)</text><text x=\"196\" y=\"96\" font-size=\"15\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">(α)</text><text x=\"112\" y=\"226\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">I là trực tâm của tam giác MNE</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: (α) cắt Ox, Oy, Oz tại M, N, E; I là trực tâm tam giác MNE nên OI vuông góc (MNE).</div></div>Vì $OM,ON,OE$ đôi một vuông góc và $I$ là trực tâm tam giác $MNE$ nên $OI\\perp(MNE)$. Vậy $(\\alpha)$ qua $I(2;4;3)$ với vectơ pháp tuyến $\\overrightarrow{OI}=(2;4;3)$: $2(x-2)+4(y-4)+3(z-3)=0$, tức $2x+4y+3z-29=0$."
 },
 {
  "id": 6219,
  "type": "multiple_choice",
  "content": "Câu 19. Trong hệ tọa độ $Oxy$, cho $\\triangle ABC$ có $A(4;1)$, $B(2;7)$, $C(9;-5)$ và đường tròn $(C):(x-1)^2+(y+2)^2=4$. Gọi $M$ là điểm thuộc đường tròn $(C)$, giá trị nhỏ nhất của $\\left|\\overrightarrow{AM}+\\overrightarrow{BM}+\\overrightarrow{CM}\\right|$ bằng bao nhiêu?",
  "options": [
   "A. 9.",
   "B. 8.",
   "C. 12.",
   "D. 3."
  ],
  "correctAnswer": "A",
  "explanation": "Trọng tâm tam giác $ABC$ là $G(5;1)$ và $\\overrightarrow{AM}+\\overrightarrow{BM}+\\overrightarrow{CM}=3\\overrightarrow{GM}$. Đường tròn có tâm $I(1;-2)$, bán kính 2; $GI=5$ nên $GM$ nhỏ nhất bằng $5-2=3$. Giá trị cần tìm bằng $3\\cdot3=9$."
 },
 {
  "id": 6220,
  "type": "fill_blank",
  "content": "Câu 20. Biết rằng hàm số $y=\\dfrac{2x^2+2x-m+7}{x+2}$ đạt cực trị tại các điểm $x_1$, $x_2$. Giá trị của $\\left|\\dfrac{y(x_1)-y(x_2)}{x_1-x_2}\\right|$ bằng bao nhiêu?",
  "correctAnswer": "4",
  "explanation": "$y'=\\dfrac{2x^2+8x+m-3}{(x+2)^2}$ nên $x_1,x_2$ là hai nghiệm của $2x^2+8x+m-3=0$, do đó $x_1+x_2=-4$, $x_1x_2=\\dfrac{m-3}{2}$. Viết $y=2x-2+\\dfrac{11-m}{x+2}$ thì $\\dfrac{y(x_1)-y(x_2)}{x_1-x_2}=2-\\dfrac{11-m}{(x_1+2)(x_2+2)}=2-\\dfrac{11-m}{(m-11)/2}=4$. Giá trị tuyệt đối bằng 4."
 },
 {
  "id": 6221,
  "type": "multiple_choice",
  "content": "Câu 21. Để đồ thị hàm số $y=x^3-3x^2+(m-2)x+3$ cắt đường thẳng $y=2$ tại 3 điểm phân biệt có hoành độ lập thành cấp số cộng thì $m$ thuộc khoảng nào dưới đây?",
  "options": [
   "A. $(-\\infty,2)$.",
   "B. $(2;4)$.",
   "C. $(3;5)$.",
   "D. $(5;12)$."
  ],
  "correctAnswer": "B",
  "explanation": "Phương trình hoành độ giao điểm: $x^3-3x^2+(m-2)x+1=0$. Ba nghiệm lập thành cấp số cộng và tổng ba nghiệm bằng 3 nên nghiệm giữa bằng 1. Thay $x=1$ được $m-3=0$, tức $m=3$; khi đó phương trình thành $(x-1)(x^2-2x-1)=0$ có ba nghiệm phân biệt lập thành cấp số cộng. Vậy $m=3\\in(2;4)$."
 },
 {
  "id": 6222,
  "type": "multiple_choice",
  "content": "Câu 22. Cho hàm số $y=\\dfrac{5x-21}{x+4}$. Gọi $(H)$ là hình phẳng giới hạn bởi các trục $Ox$, $Oy$ và các đường tiệm cận của đồ thị hàm số. Diện tích hình $(H)$ bằng bao nhiêu?",
  "options": [
   "A. 18.",
   "B. 22.",
   "C. 20.",
   "D. 16."
  ],
  "correctAnswer": "C",
  "explanation": "Đồ thị có tiệm cận đứng $x=-4$ và tiệm cận ngang $y=5$. Cùng với hai trục tọa độ $x=0$, $y=0$ chúng giới hạn hình chữ nhật có hai cạnh 4 và 5, diện tích bằng $4\\cdot5=20$."
 },
 {
  "id": 6223,
  "type": "fill_blank",
  "content": "Câu 23. Biết rằng đồ thị hàm số $f(x)=\\log_5\\dfrac{x^2+x+2}{2x^2-x+1}-2x^2+4x+2$ cắt trục $Ox$ tại các điểm có hoành độ $x_1$, $x_2$. Giá trị $x_1+x_2$ bằng bao nhiêu?",
  "correctAnswer": "2",
  "explanation": "Đặt $t=x-1$, phương trình $f(x)=0$ trở thành $\\log_5\\dfrac{t^2+3t+4}{2t^2+3t+2}=2t^2-4$. Hiệu tử số trừ mẫu số của phân số trong logarit bằng $2-t^2$: nếu $t^2&lt;2$ thì vế trái dương còn vế phải âm; nếu $t^2&gt;2$ thì ngược lại. Vậy phải có $t^2=2$, hai nghiệm $x=1\\pm\\sqrt2$, tổng bằng 2."
 },
 {
  "id": 6224,
  "type": "multiple_choice",
  "content": "Câu 24. Nguyên hàm của hàm số $y=x\\sin x$ là",
  "options": [
   "A. $x^2\\sin x+C$.",
   "B. $x\\cos x+\\sin x+C$.",
   "C. $x\\sin x+\\cos x+C$.",
   "D. $-x\\cos x+\\sin x+C$."
  ],
  "correctAnswer": "D",
  "explanation": "Tích phân từng phần: $\\int x\\sin x\\,dx=-x\\cos x+\\int\\cos x\\,dx=-x\\cos x+\\sin x+C$."
 },
 {
  "id": 6225,
  "type": "multiple_choice",
  "content": "Câu 25. $\\int\\dfrac{3x^2+3x+3}{x^3-3x+2}dx$ là",
  "options": [
   "A. $\\dfrac{-3}{x-1}+\\ln\\left|(x-1)^2.(x+2)\\right|+C$.",
   "B. $\\dfrac{3}{x-1}\\ln\\left|(x-1)^2(x+2)\\right|+C$.",
   "C. $\\dfrac{-3}{x-1}+\\ln\\left|(x-1)(x+2)\\right|+C$.",
   "D. $\\dfrac{-1}{x-1}\\ln\\left|(x-1)^2(x+2)\\right|+C$."
  ],
  "correctAnswer": "A",
  "explanation": "Vì $x^3-3x+2=(x-1)^2(x+2)$ nên phân tích phân thức: $\\dfrac{3x^2+3x+3}{(x-1)^2(x+2)}=\\dfrac{2}{x-1}+\\dfrac{3}{(x-1)^2}+\\dfrac{1}{x+2}$. Nguyên hàm bằng $2\\ln|x-1|-\\dfrac{3}{x-1}+\\ln|x+2|+C=\\dfrac{-3}{x-1}+\\ln\\left|(x-1)^2(x+2)\\right|+C$."
 },
 {
  "id": 6226,
  "type": "multiple_choice",
  "content": "Câu 26. Hình hộp chữ nhật có diện tích toàn phần bằng 36 và độ dài đường chéo của hình hộp bằng 6. Thể tích hình hộp chữ nhật đạt giá trị lớn nhất bằng bao nhiêu?",
  "options": [
   "A. $8\\sqrt2$.",
   "B. 18.",
   "C. $16\\sqrt2$.",
   "D. $21\\sqrt2$."
  ],
  "correctAnswer": "A",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"82,202 202,202 202,42 82,42\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\"/><polygon points=\"202,202 248,166 248,6 202,42\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\"/><polygon points=\"82,42 202,42 248,6 128,6\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\"/><line x1=\"82\" y1=\"202\" x2=\"128\" y2=\"166\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"128\" y1=\"166\" x2=\"248\" y2=\"166\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"128\" y1=\"166\" x2=\"128\" y2=\"6\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"82\" y1=\"202\" x2=\"202\" y2=\"202\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"202\" y1=\"202\" x2=\"248\" y2=\"166\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"82\" y1=\"202\" x2=\"82\" y2=\"42\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"202\" y1=\"202\" x2=\"202\" y2=\"42\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"248\" y1=\"166\" x2=\"248\" y2=\"6\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"82\" y1=\"42\" x2=\"202\" y2=\"42\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"202\" y1=\"42\" x2=\"248\" y2=\"6\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"248\" y1=\"6\" x2=\"128\" y2=\"6\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"128\" y1=\"6\" x2=\"82\" y2=\"42\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"82\" y1=\"202\" x2=\"248\" y2=\"6\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><circle cx=\"82\" cy=\"202\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"202\" cy=\"202\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"248\" cy=\"166\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"128\" cy=\"166\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"82\" cy=\"42\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"202\" cy=\"42\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"248\" cy=\"6\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"128\" cy=\"6\" r=\"3.2\" fill=\"#d97706\"/><text x=\"66\" y=\"218\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A</text><text x=\"208\" y=\"218\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">B</text><text x=\"255\" y=\"174\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">C</text><text x=\"111\" y=\"169\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">D</text><text x=\"63\" y=\"40\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A'</text><text x=\"208\" y=\"38\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">B'</text><text x=\"255\" y=\"14\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">C'</text><text x=\"119\" y=\"12\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">D'</text><text x=\"128\" y=\"224\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">a = √2</text><text x=\"222\" y=\"196\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">b = √2</text><text x=\"48\" y=\"126\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">c = 4√2</text><text x=\"150\" y=\"104\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">AC' = 6</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Hình hộp tối ưu có hai kích thước bằng nhau a = b = √2, chiều cao c = 4√2, đường chéo AC′ = 6.</div></div>Gọi ba kích thước là $a,b,c$. Ta có $ab+bc+ca=18$ và $a^2+b^2+c^2=36$ nên $(a+b+c)^2=72$. Với tổng và tổng từng cặp cố định, tích $abc$ lớn nhất khi hai kích thước bằng nhau; đặt $b=a$ giải được bộ kích thước $(\\sqrt2;\\sqrt2;4\\sqrt2)$ (bộ còn lại cho thể tích 0). Thể tích lớn nhất bằng $\\sqrt2\\cdot\\sqrt2\\cdot4\\sqrt2=8\\sqrt2$."
 },
 {
  "id": 6227,
  "type": "fill_blank",
  "content": "Câu 27. Gọi $(H)$ là hình phẳng giới hạn bởi đồ thị các hàm số $y=\\sqrt{x}$, $x=0$, $y=2$. Khi quay $(H)$ quanh trục $Ox$, thể tích khối tạo thành có dạng $V=a\\pi$ với $a$ là số tự nhiên. Giá trị $a$ bằng bao nhiêu?",
  "correctAnswer": "8",
  "explanation": "Hai đường $y=\\sqrt{x}$ và $y=2$ cắt nhau tại $x=4$. Quay quanh $Ox$ được khối tròn xoay dạng vành khăn: $V=\\pi\\int_0^4\\left(2^2-(\\sqrt{x})^2\\right)dx=\\pi\\int_0^4(4-x)dx=8\\pi$. Vậy $a=8$."
 },
 {
  "id": 6228,
  "type": "multiple_choice",
  "content": "Câu 28. Một chiếc mũ có dạng khối tròn xoay. Cắt chiếc mũ theo thiết diện qua trục của mũ ta được $OB=20cm$, $OA=10cm$, $OI=5cm$, trong đó $O$ là tâm đường tròn vành mũ, $A$ là điểm trên vành mũ, $B$ là đỉnh mũ, $I$ là tâm đáy dưới của phần vành trụ. Biết $AB$ là một phần của parabol có đỉnh là $A$. Thể tích chiếc mũ là bao nhiêu $cm^3$? (Kết quả làm tròn đến hàng đơn vị)",
  "options": [
   "A. 2618.",
   "B. 2608.",
   "C. 2538.",
   "D. 2688."
  ],
  "correctAnswer": "A",
  "explanation": "Phần vành dưới là hình trụ bán kính 10, chiều cao 5: thể tích $500\\pi$. Phần trên: đặt $y$ là chiều cao tính từ $O$ ($0\\le y\\le20$), bán kính thiết diện $r$ thỏa parabol đỉnh $A$ cho $y=\\dfrac{(r-10)^2}{5}$, tức $r=10-\\sqrt{5y}$. Thể tích phần trên $\\pi\\int_0^{20}(10-\\sqrt{5y})^2dy=\\dfrac{1000\\pi}{3}$. Tổng thể tích $\\dfrac{2500\\pi}{3}\\approx2618\\ cm^3$."
 },
 {
  "id": 6229,
  "type": "fill_blank",
  "content": "Câu 29. Biết rằng $\\int_0^{\\frac{\\pi}{2}}\\dfrac{\\sin2x\\cos x}{1+\\cos x}dx=a\\ln4+b$ với $a,b\\in\\mathbb{Z}$. Khi đó, $5a+b$ bằng bao nhiêu?",
  "correctAnswer": "4",
  "explanation": "$\\sin2x=2\\sin x\\cos x$ nên tích phân bằng $\\int_0^{\\pi/2}\\dfrac{2\\sin x\\cos^2x}{1+\\cos x}dx$. Đặt $t=\\cos x$ được $\\int_0^1\\dfrac{2t^2}{1+t}dt=\\int_0^1\\left(2t-2+\\dfrac{2}{1+t}\\right)dt=2\\ln2-1=\\ln4-1$. Vậy $a=1$, $b=-1$, $5a+b=4$."
 },
 {
  "id": 6230,
  "type": "fill_blank",
  "content": "Câu 30. Cho hàm số $f(x)$ có đạo hàm liên tục trên $[1;5]$ và $f(x)&gt;0$, $\\forall x\\in[1;5]$ thỏa mãn $\\int_1^5f'(x)dx=50$ và $\\int_1^5\\dfrac{f'(x)}{f(x)}dx=\\ln6$. Giá trị $f(5)+f(1)$ bằng bao nhiêu?",
  "correctAnswer": "70",
  "explanation": "$\\int_1^5f'(x)dx=f(5)-f(1)=50$ và $\\int_1^5\\dfrac{f'(x)}{f(x)}dx=\\ln\\dfrac{f(5)}{f(1)}=\\ln6$ nên $f(5)=6f(1)$. Suy ra $5f(1)=50$, $f(1)=10$, $f(5)=60$. Vậy $f(5)+f(1)=70$."
 },
 {
  "id": 6231,
  "type": "multiple_choice",
  "content": "Câu 31. Một hình vuông có độ dài cạnh $15cm$. Người ta vẽ một “đường đi” sao cho con kiến bò trên “đường đi” đó xuất phát từ một đỉnh có thể đến được đỉnh bất kỳ còn lại của hình vuông. “Đường đi” đó có tổng độ dài nhỏ nhất (tính bằng cm) thuộc khoảng nào dưới đây?",
  "options": [
   "A. $(0;15)$.",
   "B. $(15;21)$.",
   "C. $(21;42)$.",
   "D. $(42;60)$."
  ],
  "correctAnswer": "C",
  "explanation": "Mạng nối ngắn nhất bốn đỉnh hình vuông (cây Steiner) gồm hai điểm Steiner trên trục đối xứng, các đoạn gặp nhau dưới góc $120^\\circ$, có tổng độ dài $15(1+\\sqrt3)\\approx40{,}98$ cm. Giá trị này thuộc khoảng $(21;42)$."
 },
 {
  "id": 6232,
  "type": "multiple_choice",
  "content": "Câu 32. Trong mặt phẳng tọa độ $Oxy$, $ABC$ là tam giác có tọa độ các đỉnh là các số nguyên. Điều nào dưới đây không thể xảy ra?",
  "options": [
   "A. Tam giác $ABC$ vuông.",
   "B. Tam giác $ABC$ cân (không đều).",
   "C. Tam giác $ABC$ đều.",
   "D. Tam giác $ABC$ có độ dài cạnh là các số nguyên."
  ],
  "correctAnswer": "C",
  "explanation": "Diện tích tam giác có đỉnh nguyên luôn là bội của $\\dfrac12$ (công thức tọa độ), trong khi tam giác đều cạnh $s$ có diện tích $\\dfrac{\\sqrt3}{4}s^2$ với $s^2$ nguyên, là số vô tỉ. Vậy không tồn tại tam giác đều có các đỉnh nguyên."
 },
 {
  "id": 6233,
  "type": "multiple_choice",
  "content": "Câu 33. Thời gian xem chương trình thời sự của các bạn lớp 12A trong một ngày được cho ở bảng dưới đây:<br><table border='1' cellspacing='0' cellpadding='4'><tr><th>Thời gian (phút)</th><td>[18; 20)</td><td>[20; 22)</td><td>[22; 24)</td><td>[24; 26)</td><td>[26; 28)</td></tr><tr><th>Số học sinh</th><td>5</td><td>8</td><td>13</td><td>7</td><td>7</td></tr></table>Độ lệch chuẩn của mẫu số liệu là bao nhiêu? (Kết quả làm tròn đến hàng phần trăm)",
  "options": [
   "A. $3,21$.",
   "B. $2,51$.",
   "C. $2,47$.",
   "D. $2,63$."
  ],
  "correctAnswer": "B",
  "explanation": "Giá trị đại diện các nhóm là $19;21;23;25;27$ với tần số $5;8;13;7;7$ (tổng 40). Số trung bình $\\bar{x}=23{,}15$; phương sai $\\dfrac{5(19-\\bar{x})^2+8(21-\\bar{x})^2+13(23-\\bar{x})^2+7(25-\\bar{x})^2+7(27-\\bar{x})^2}{40}=6{,}2775$. Độ lệch chuẩn $\\sqrt{6{,}2775}\\approx2{,}51$."
 },
 {
  "id": 6234,
  "type": "fill_blank",
  "content": "Câu 34. Để ủng hộ đồng bào bị lũ lụt, các đơn vị trên khu dân phố đã đóng góp số tiền cho ở bảng dưới đây:<br><table border='1' cellspacing='0' cellpadding='4'><tr><th>Số tiền (triệu đồng)</th><td>8</td><td>10</td><td>12</td><td>14</td><td>16</td><td>18</td><td>20</td></tr><tr><th>Số đơn vị</th><td>2</td><td>3</td><td>5</td><td>11</td><td>10</td><td>6</td><td>3</td></tr></table>Trung bình mỗi đơn vị ủng hộ đồng bào lũ lụt bao nhiêu triệu đồng?",
  "correctAnswer": "14.7",
  "explanation": "Tổng số đơn vị là $2+3+5+11+10+6+3=40$; tổng số tiền $8\\cdot2+10\\cdot3+12\\cdot5+14\\cdot11+16\\cdot10+18\\cdot6+20\\cdot3=588$ triệu đồng. Trung bình mỗi đơn vị ủng hộ $\\dfrac{588}{40}=14{,}7$ triệu đồng."
 },
 {
  "id": 6235,
  "type": "multiple_choice",
  "content": "Câu 35. Trong các số tự nhiên có 4 chữ số, chọn ngẫu nhiên một số. Xác suất để số đó có đúng hai chữ số giống nhau là",
  "options": [
   "A. $0,234$.",
   "B. $0,623$.",
   "C. $0,41$.",
   "D. $0,432$."
  ],
  "correctAnswer": "D",
  "explanation": "Có 9000 số có 4 chữ số. Đếm số có đúng một cặp chữ số giống nhau: cặp là chữ số 0 có $3\\cdot9\\cdot8=216$ số; cặp là chữ số khác 0: nếu cặp chứa vị trí đầu có $3\\cdot9\\cdot9\\cdot8=1944$ số, nếu không có $3\\cdot9\\cdot8\\cdot8=1728$ số. Tổng $3888$ số, xác suất $\\dfrac{3888}{9000}=0{,}432$."
 },
 {
  "id": 6236,
  "type": "multiple_choice",
  "content": "Câu 36. Gieo đồng thời 4 con xúc xắc cân đối đồng chất. Xác suất của biến cố có ít nhất 1 con xúc xắc xuất hiện mặt 5 chấm là",
  "options": [
   "A. $\\dfrac{671}{1396}$.",
   "B. $\\dfrac{721}{1369}$.",
   "C. $\\dfrac{671}{1296}$.",
   "D. $\\dfrac{673}{1296}$."
  ],
  "correctAnswer": "C",
  "explanation": "Xác suất không con nào ra mặt 5 chấm là $\\left(\\dfrac56\\right)^4=\\dfrac{625}{1296}$. Vậy xác suất có ít nhất một con ra mặt 5 chấm bằng $1-\\dfrac{625}{1296}=\\dfrac{671}{1296}$."
 },
 {
  "id": 6237,
  "type": "multiple_choice",
  "content": "Câu 37. An, Bình, Cường cùng thi vào Đại học Quốc gia. Xác suất để An, Bình, Cường đỗ lần lượt là: $0,6$; $0,7$; $0,9$. Xác suất có đúng 2 bạn đỗ bằng bao nhiêu?",
  "options": [
   "A. $0,162$.",
   "B. $0,252$.",
   "C. $0,042$.",
   "D. $0,456$."
  ],
  "correctAnswer": "D",
  "explanation": "Cộng ba trường hợp đúng hai bạn đỗ: $0{,}6\\cdot0{,}7\\cdot0{,}1+0{,}6\\cdot0{,}3\\cdot0{,}9+0{,}4\\cdot0{,}7\\cdot0{,}9=0{,}042+0{,}162+0{,}252=0{,}456$."
 },
 {
  "id": 6238,
  "type": "multiple_choice",
  "content": "Câu 38. Một cặp trẻ sinh đôi có thể cùng một trứng sinh ra (cặp sinh đôi cùng trứng) hoặc khác trứng. Cặp sinh đôi cùng trứng luôn cùng giới tính, cặp sinh đôi khác trứng có xác suất cùng giới là $\\dfrac12$. Thống kê cho thấy $34\\%$ cặp song sinh là trai, $30\\%$ cặp song sinh là gái. Chọn một cặp sinh đôi cùng giới tính. Xác suất cặp sinh đôi đó cùng trứng bằng bao nhiêu?",
  "options": [
   "A. $0,4068$.",
   "B. $0,4375$.",
   "C. $0,4168$.",
   "D. $0,6129$."
  ],
  "correctAnswer": "B",
  "explanation": "Tỉ lệ cặp cùng giới là $34\\%+30\\%=64\\%$. Gọi $p$ là tỉ lệ cặp cùng trứng thì $0{,}64=p+(1-p)\\cdot\\dfrac12$, suy ra $p=0{,}28$. Xác suất cặp cùng giới là cùng trứng bằng $\\dfrac{0{,}28}{0{,}64}=0{,}4375$."
 },
 {
  "id": 6239,
  "type": "multiple_choice",
  "content": "Câu 39. Trong một trò chơi cá ngựa, con ngựa đứng ở vị trí xuất phát. Người chơi gieo con xúc xắc 3 lần. Ở lần 1, con ngựa di chuyển đến ô có số thứ tự bằng số dấu chấm của con xúc xắc. Từ các lần sau nếu tổng số dấu chấm của con xúc xắc và số thứ tự ngựa đang đứng lớn hơn 6 thì ngựa đứng yên. Nếu tổng đó $\\le 6$ thì ngựa di chuyển đến ô có số thứ tự bằng tổng số dấu chấm của xúc xắc và số thứ tự hiện tại ngựa đang đứng. Xác suất ngựa về đích (ô số 6) nhiều nhất là 3 lần gieo bằng bao nhiêu?",
  "options": [
   "A. $\\dfrac{91}{216}$.",
   "B. $\\dfrac{67}{216}$.",
   "C. $\\dfrac{51}{216}$.",
   "D. $\\dfrac{58}{215}$."
  ],
  "correctAnswer": "A",
  "explanation": "Có $6^3=216$ kết quả. Về đích ngay lần 1: 36 kết quả. Về đích ở lần 2: lần đầu ra $a\\in\\{1;\\dots;5\\}$, lần hai ra $6-a$, lần ba tùy ý: $5\\cdot6=30$ kết quả. Chưa về đích sau 2 lần mà về đích ở lần 3 có 25 kết quả. Tổng $36+30+25=91$ kết quả thuận lợi, xác suất $\\dfrac{91}{216}$."
 },
 {
  "id": 6240,
  "type": "multiple_choice",
  "content": "Câu 40. Bác Linh định làm một bể cá hình hộp chữ nhật có chu vi đáy là $480\\ cm$, chiều cao là $110\\ cm$. Bể cá của bác Linh có thể tích lớn nhất là bao nhiêu?",
  "options": [
   "A. $2136000\\ cm^3$.",
   "B. $1584000\\ cm^3$.",
   "C. $15864000\\ cm^3$.",
   "D. $1548000\\ cm^3$."
  ],
  "correctAnswer": "B",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"62,196 222,196 268,154 108,154\" fill=\"rgba(56,189,248,.18)\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\"/><polygon points=\"62,196 222,196 222,66 62,66\" fill=\"rgba(56,189,248,.10)\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\"/><polygon points=\"222,196 268,154 268,24 222,66\" fill=\"rgba(56,189,248,.14)\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\"/><line x1=\"62\" y1=\"196\" x2=\"108\" y2=\"154\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"108\" y1=\"154\" x2=\"268\" y2=\"154\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"108\" y1=\"154\" x2=\"108\" y2=\"24\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"62\" y1=\"196\" x2=\"222\" y2=\"196\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"222\" y1=\"196\" x2=\"268\" y2=\"154\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"62\" y1=\"196\" x2=\"62\" y2=\"66\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"222\" y1=\"196\" x2=\"222\" y2=\"66\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"268\" y1=\"154\" x2=\"268\" y2=\"24\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"62\" y1=\"66\" x2=\"222\" y2=\"66\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"222\" y1=\"66\" x2=\"268\" y2=\"24\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"268\" y1=\"24\" x2=\"108\" y2=\"24\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"108\" y1=\"24\" x2=\"62\" y2=\"66\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><circle cx=\"62\" cy=\"196\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"222\" cy=\"196\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"268\" cy=\"154\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"108\" cy=\"154\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"62\" cy=\"66\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"222\" cy=\"66\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"268\" cy=\"24\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"108\" cy=\"24\" r=\"3.2\" fill=\"#d97706\"/><text x=\"46\" y=\"212\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A</text><text x=\"228\" y=\"212\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">B</text><text x=\"275\" y=\"162\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">C</text><text x=\"91\" y=\"157\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">D</text><text x=\"43\" y=\"64\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A'</text><text x=\"228\" y=\"62\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">B'</text><text x=\"275\" y=\"22\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">C'</text><text x=\"99\" y=\"18\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">D'</text><line x1=\"138\" y1=\"201\" x2=\"146\" y2=\"191\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"241\" y1=\"180\" x2=\"249\" y2=\"170\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><text x=\"112\" y=\"220\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">x = 120 cm</text><text x=\"238\" y=\"184\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">y = 120 cm</text><text x=\"8\" y=\"134\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">110 cm</text><text x=\"92\" y=\"44\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">đáy vuông: x = y, x + y = 240</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Bể có đáy vuông 120 × 120 cm (chu vi đáy 480 cm) và chiều cao 110 cm để thể tích lớn nhất.</div></div>Gọi hai cạnh đáy là $x,y$ thì $x+y=240$. Diện tích đáy $xy$ lớn nhất khi $x=y=120$, bằng $14400\\ cm^2$. Thể tích lớn nhất bằng $14400\\cdot110=1584000\\ cm^3$."
 },
 {
  "id": 6241,
  "type": "fill_blank",
  "content": "Câu 41. Bác Linh làm bể cá hình hộp chữ nhật có chu vi đáy là $480\\ cm$, chiều cao là $110\\ cm$. Bác đặt một vòi bơm nước vào bể. Khi mở vòi tốc độ nước qua vòi trong $t$ giây đầu là $10t\\ (cm^3/s)$ cho đến khi nó đạt tốc độ tối đa là $500cm^3/s$. Nếu mở vòi trong 30 phút thì lượng nước chảy vào bể bằng bao nhiêu $cm^3$?",
  "correctAnswer": "887500",
  "explanation": "Tốc độ đạt $500\\ cm^3/s$ khi $10t=500$, tức sau 50 giây. Lượng nước trong 50 giây đầu: $\\int_0^{50}10t\\,dt=12500\\ cm^3$. Trong $1800-50=1750$ giây còn lại: $500\\cdot1750=875000\\ cm^3$. Tổng cộng $887500\\ cm^3$."
 },
 {
  "id": 6242,
  "type": "multiple_choice",
  "content": "Câu 42. Bác Linh làm bể cá hình hộp chữ nhật có chu vi đáy là $480\\ cm$, chiều cao là $110\\ cm$ và thể tích lớn nhất (đáy là hình vuông). Giả sử đáy bể là $ABCD$. Gọi $E$ là điểm nằm ở đáy bể. Khoảng cách từ $E$ đến cạnh $AB$, $AD$ lần lượt là $30cm$ và $20cm$. Bác Linh ngăn bể làm 2 phần bởi thiết diện $MNPQ$ là hình chữ nhật, $MN$ qua $E$, $MQ\\parallel AA'$, trong đó $M$ thuộc $AB$, $N$ thuộc $AD$. Thể tích khối lăng trụ $AMNA'QP$ nhỏ nhất bằng bao nhiêu?",
  "options": [
   "A. $132000\\ cm^3$.",
   "B. $123000\\ cm^3$.",
   "C. $162000\\ cm^3$.",
   "D. $136000\\ cm^3$."
  ],
  "correctAnswer": "A",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"62,202 232,202 232,72 62,72\" fill=\"rgba(56,189,248,.07)\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\"/><polygon points=\"232,202 276,160 276,30 232,72\" fill=\"rgba(56,189,248,.10)\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\"/><line x1=\"62\" y1=\"202\" x2=\"106\" y2=\"160\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"106\" y1=\"160\" x2=\"276\" y2=\"160\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"106\" y1=\"160\" x2=\"106\" y2=\"30\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"62\" y1=\"202\" x2=\"232\" y2=\"202\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"232\" y1=\"202\" x2=\"276\" y2=\"160\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"62\" y1=\"202\" x2=\"62\" y2=\"72\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"232\" y1=\"202\" x2=\"232\" y2=\"72\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"276\" y1=\"160\" x2=\"276\" y2=\"30\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"62\" y1=\"72\" x2=\"232\" y2=\"72\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"232\" y1=\"72\" x2=\"276\" y2=\"30\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"276\" y1=\"30\" x2=\"106\" y2=\"30\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"106\" y1=\"30\" x2=\"62\" y2=\"72\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"119,202 84,181 84,51 119,72\" fill=\"rgba(217,119,6,.20)\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><line x1=\"100\" y1=\"192\" x2=\"100\" y2=\"202\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"100\" y1=\"192\" x2=\"79\" y2=\"186\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><path d=\"M100 202 L100 192 L90 192\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\"/><circle cx=\"62\" cy=\"202\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"232\" cy=\"202\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"276\" cy=\"160\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"106\" cy=\"160\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"62\" cy=\"72\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"232\" cy=\"72\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"276\" cy=\"30\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"106\" cy=\"30\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"119\" cy=\"202\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"84\" cy=\"181\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"100\" cy=\"192\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"119\" cy=\"72\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"84\" cy=\"51\" r=\"3.2\" fill=\"#d97706\"/><text x=\"46\" y=\"218\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A</text><text x=\"238\" y=\"218\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">B</text><text x=\"283\" y=\"168\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">C</text><text x=\"89\" y=\"163\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">D</text><text x=\"43\" y=\"70\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A'</text><text x=\"238\" y=\"68\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">B'</text><text x=\"283\" y=\"28\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">C'</text><text x=\"97\" y=\"24\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">D'</text><text x=\"121\" y=\"220\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">M</text><text x=\"67\" y=\"186\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">N</text><text x=\"107\" y=\"187\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">E</text><text x=\"126\" y=\"68\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">Q</text><text x=\"68\" y=\"48\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">P</text><text x=\"72\" y=\"226\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">AM = 40</text><text x=\"112\" y=\"222\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">30</text><text x=\"42\" y=\"176\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">AN = 60</text><text x=\"58\" y=\"196\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">20</text><text x=\"150\" y=\"116\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">MNPQ</text><text x=\"238\" y=\"120\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">110 cm</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Đáy ABCD vuông, E cách AB 30 cm và AD 20 cm; MN qua E với AM = 40, AN = 60, thiết diện đứng MNPQ.</div></div>Đặt hệ tọa độ ở đáy với $A$ là gốc, $AB,AD$ là hai trục; khi đó $E(20;30)$. Đặt $M(p;0)$, $N(0;q)$; đường $MN$ qua $E$ cho $\\dfrac{20}{p}+\\dfrac{30}{q}=1$. Diện tích tam giác $AMN$ bằng $\\dfrac{pq}{2}$ nhỏ nhất khi $\\dfrac{20}{p}=\\dfrac{30}{q}=\\dfrac12$, tức $p=40$, $q=60$, diện tích $1200\\ cm^2$. Thể tích lăng trụ nhỏ nhất bằng $1200\\cdot110=132000\\ cm^3$."
 },
 {
  "id": 6243,
  "type": "multiple_choice",
  "content": "Câu 43. Cho các biến cố $A$ và $B$ với $P(B)=0,7$, $P(A|B)=0,6$, $P(A|\\overline{B})=0,35$. Khi đó, $P(A)$ bằng bao nhiêu?",
  "options": [
   "A. $0,538$.",
   "B. $0,425$.",
   "C. $0,525$.",
   "D. $0,336$."
  ],
  "correctAnswer": "C",
  "explanation": "Theo công thức xác suất toàn phần: $P(A)=P(B)P(A|B)+P(\\overline{B})P(A|\\overline{B})=0{,}7\\cdot0{,}6+0{,}3\\cdot0{,}35=0{,}42+0{,}105=0{,}525$."
 },
 {
  "id": 6244,
  "type": "fill_blank",
  "content": "Câu 44. Trong mặt phẳng tọa độ $Oxy$, cho đường tròn $(C):x^2+y^2-4x+2y+4=0$ và đường thẳng $d:3x-4y+15=0$. Đường tròn $(C')$ đối xứng với $(C)$ qua $d$ có tâm $J(a;b)$ bán kính $R$. Giá trị của $a+b+R$ bằng bao nhiêu?",
  "correctAnswer": "4",
  "explanation": "$(C)$ có tâm $I(2;-1)$, bán kính $R=1$. Tâm $J$ của $(C')$ là điểm đối xứng của $I$ qua $d$: thay $I$ vào vế trái của $d$ được $6+4+15=25$ nên $J=I-\\dfrac{2\\cdot25}{3^2+(-4)^2}(3;-4)=(-4;7)$. Vậy $a+b+R=-4+7+1=4$."
 },
 {
  "id": 6245,
  "type": "multiple_choice",
  "content": "Câu 45. Cho hình chóp $SABCD$ có $M$ là trung điểm cạnh $AB$. Mặt phẳng $(\\alpha)$ qua $M$ song song với $SA$ và $BD$, $(\\alpha)$ cắt hình chóp theo thiết diện là",
  "options": [
   "A. tam giác.",
   "B. tứ giác.",
   "C. ngũ giác.",
   "D. lục giác."
  ],
  "correctAnswer": "B",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"158,28 52,202 222,202\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\"/><polygon points=\"158,28 222,202 268,156\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\"/><line x1=\"52\" y1=\"202\" x2=\"98\" y2=\"156\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"98\" y1=\"156\" x2=\"268\" y2=\"156\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"158\" y1=\"28\" x2=\"98\" y2=\"156\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"222\" y1=\"202\" x2=\"98\" y2=\"156\" stroke=\"#d97706\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"52\" y1=\"202\" x2=\"222\" y2=\"202\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"222\" y1=\"202\" x2=\"268\" y2=\"156\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"158\" y1=\"28\" x2=\"52\" y2=\"202\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"158\" y1=\"28\" x2=\"222\" y2=\"202\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"158\" y1=\"28\" x2=\"268\" y2=\"156\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"137,202 190,115 128,92 75,179\" fill=\"rgba(217,119,6,.20)\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><line x1=\"90.5\" y1=\"207\" x2=\"98.5\" y2=\"197\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"175.5\" y1=\"207\" x2=\"183.5\" y2=\"197\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"59.5\" y1=\"195.5\" x2=\"67.5\" y2=\"185.5\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"82.5\" y1=\"172.5\" x2=\"90.5\" y2=\"162.5\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"170\" y1=\"76.5\" x2=\"178\" y2=\"66.5\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"202\" y1=\"163.5\" x2=\"210\" y2=\"153.5\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"139\" y1=\"65\" x2=\"147\" y2=\"55\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"109\" y1=\"129\" x2=\"117\" y2=\"119\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><circle cx=\"158\" cy=\"28\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"52\" cy=\"202\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"222\" cy=\"202\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"268\" cy=\"156\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"98\" cy=\"156\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"137\" cy=\"202\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"75\" cy=\"179\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"190\" cy=\"115\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"128\" cy=\"92\" r=\"3.2\" fill=\"#d97706\"/><text x=\"154\" y=\"20\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">S</text><text x=\"36\" y=\"218\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A</text><text x=\"228\" y=\"218\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">B</text><text x=\"275\" y=\"164\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">C</text><text x=\"81\" y=\"159\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">D</text><text x=\"133\" y=\"221\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">M</text><text x=\"58\" y=\"185\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">N</text><text x=\"198\" y=\"112\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">P</text><text x=\"111\" y=\"88\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">Q</text><text x=\"196\" y=\"176\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">BD</text><text x=\"72\" y=\"104\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">SA</text><text x=\"92\" y=\"226\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">MN ∥ BD,  MP ∥ NQ ∥ SA</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: M, N, P, Q lần lượt là trung điểm AB, AD, SB, SD; thiết diện MPNQ là tứ giác, MN ∥ BD và MP ∥ SA.</div></div>Qua $M$ kẻ đường song song $BD$ cắt $AD$ tại trung điểm $N$ của $AD$; qua $M$ kẻ đường song song $SA$ cắt $SB$ tại trung điểm của $SB$; qua $N$ kẻ đường song song $SA$ cắt $SD$ tại trung điểm của $SD$. Bốn điểm này tạo thành thiết diện là một tứ giác (hình bình hành)."
 },
 {
  "id": 6246,
  "type": "multiple_choice",
  "content": "Câu 46. Cho hình chóp $S.ABCD$ có đáy là hình vuông cạnh $8\\sqrt{21}$. Mặt phẳng $(SAB)$ vuông góc với mặt phẳng đáy và $\\triangle SAB$ đều. Khoảng cách từ $C$ đến mặt phẳng $(SBD)$ bằng",
  "options": [
   "A. 24.",
   "B. 12.",
   "C. $12\\sqrt3$.",
   "D. 18."
  ],
  "correctAnswer": "A",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"142,48 58,202 226,202\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\"/><polygon points=\"142,48 226,202 272,156\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\"/><line x1=\"58\" y1=\"202\" x2=\"104\" y2=\"156\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"104\" y1=\"156\" x2=\"272\" y2=\"156\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"142\" y1=\"48\" x2=\"104\" y2=\"156\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><polygon points=\"142,48 226,202 104,156\" fill=\"rgba(217,119,6,.16)\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linejoin=\"round\"/><line x1=\"58\" y1=\"202\" x2=\"226\" y2=\"202\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"226\" y1=\"202\" x2=\"272\" y2=\"156\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"142\" y1=\"48\" x2=\"58\" y2=\"202\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"142\" y1=\"48\" x2=\"226\" y2=\"202\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"142\" y1=\"48\" x2=\"272\" y2=\"156\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"142\" y1=\"48\" x2=\"142\" y2=\"202\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"272\" y1=\"156\" x2=\"188\" y2=\"142\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><path d=\"M130 190 L142 190 L130 202\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\"/><path d=\"M190 150 L200 140 L202 152\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\"/><circle cx=\"142\" cy=\"48\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"58\" cy=\"202\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"226\" cy=\"202\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"272\" cy=\"156\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"104\" cy=\"156\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"142\" cy=\"202\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"188\" cy=\"142\" r=\"3.2\" fill=\"#d97706\"/><text x=\"138\" y=\"40\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">S</text><text x=\"42\" y=\"218\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A</text><text x=\"232\" y=\"218\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">B</text><text x=\"279\" y=\"164\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">C</text><text x=\"87\" y=\"159\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">D</text><text x=\"138\" y=\"221\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">H</text><text x=\"194\" y=\"136\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">K</text><line x1=\"96\" y1=\"207\" x2=\"104\" y2=\"197\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"180\" y1=\"207\" x2=\"188\" y2=\"197\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"96\" y1=\"130\" x2=\"104\" y2=\"120\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"138\" y1=\"207\" x2=\"146\" y2=\"197\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><text x=\"104\" y=\"226\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">AB = 8√21</text><text x=\"150\" y=\"126\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">SH ⊥ đáy</text><text x=\"222\" y=\"132\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">CK ⊥ (SBD)</text><text x=\"238\" y=\"96\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">(SBD)</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Tam giác SAB đều và vuông góc đáy, H là trung điểm AB, SH vuông góc đáy; CK là khoảng cách từ C đến (SBD).</div></div>Đặt hệ tọa độ với $A(0;0;0)$, $B(s;0;0)$, $D(0;s;0)$, $C(s;s;0)$, $s=8\\sqrt{21}$; vì $(SAB)$ vuông góc đáy và tam giác $SAB$ đều nên $S\\left(\\dfrac{s}{2};0;\\dfrac{s\\sqrt3}{2}\\right)$. Tính khoảng cách từ $C$ đến mặt phẳng $(SBD)$ bằng công thức tọa độ được 24."
 },
 {
  "id": 6247,
  "type": "multiple_choice",
  "content": "Câu 47. Cho lăng trụ đứng $ABC.A'B'C'$ có đáy $ABC$ là tam giác đều cạnh $a$, $A'C$ tạo với $(ABB'A')$ góc $30^\\circ$. Khi đó, $V_{ABC.A'B'C'}$ bằng bao nhiêu?",
  "options": [
   "A. $\\dfrac{\\sqrt3a^3}{4}$.",
   "B. $\\dfrac{\\sqrt6a^3}{2}$.",
   "C. $\\dfrac{\\sqrt6a^3}{4}$.",
   "D. $2a^3$."
  ],
  "correctAnswer": "C",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"58,204 232,204 232,74 58,74\" fill=\"rgba(217,119,6,.12)\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\"/><line x1=\"58\" y1=\"204\" x2=\"145\" y2=\"158\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"145\" y1=\"158\" x2=\"145\" y2=\"28\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"58\" y1=\"204\" x2=\"232\" y2=\"204\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"232\" y1=\"204\" x2=\"145\" y2=\"158\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"58\" y1=\"204\" x2=\"58\" y2=\"74\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"232\" y1=\"204\" x2=\"232\" y2=\"74\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"58\" y1=\"74\" x2=\"232\" y2=\"74\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"232\" y1=\"74\" x2=\"145\" y2=\"28\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"145\" y1=\"28\" x2=\"58\" y2=\"74\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"145\" y1=\"158\" x2=\"145\" y2=\"204\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"58\" y1=\"74\" x2=\"145\" y2=\"204\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"58\" y1=\"74\" x2=\"145\" y2=\"158\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M133 192 L145 192 L133 204\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\"/><path d=\"M92 96 A42 42 0 0 1 98 82\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\"/><circle cx=\"58\" cy=\"204\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"232\" cy=\"204\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"145\" cy=\"158\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"58\" cy=\"74\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"232\" cy=\"74\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"145\" cy=\"28\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"145\" cy=\"204\" r=\"3.2\" fill=\"#d97706\"/><text x=\"42\" y=\"220\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A</text><text x=\"238\" y=\"220\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">B</text><text x=\"152\" y=\"162\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">C</text><text x=\"38\" y=\"71\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A'</text><text x=\"238\" y=\"70\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">B'</text><text x=\"152\" y=\"25\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">C'</text><text x=\"141\" y=\"223\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">H</text><line x1=\"141\" y1=\"209\" x2=\"149\" y2=\"199\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"184.5\" y1=\"186\" x2=\"192.5\" y2=\"176\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"97.5\" y1=\"209\" x2=\"105.5\" y2=\"199\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"184.5\" y1=\"209\" x2=\"192.5\" y2=\"199\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><text x=\"124\" y=\"226\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">AB = a</text><text x=\"152\" y=\"186\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">CH = a√3/2</text><text x=\"100\" y=\"92\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">30°</text><text x=\"18\" y=\"140\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">AA' = a√2</text><text x=\"196\" y=\"126\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">(ABB'A')</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: H là trung điểm AB, CH vuông góc mặt (ABB′A′); góc giữa A′C và hình chiếu A′H bằng 30°.</div></div>Khoảng cách từ $C$ đến mặt phẳng $(ABB'A')$ bằng đường cao tam giác đều, $\\dfrac{a\\sqrt3}{2}$. Gọi $h=AA'$ thì $A'C=\\sqrt{h^2+a^2}$ và $\\sin30^\\circ=\\dfrac{a\\sqrt3/2}{\\sqrt{h^2+a^2}}=\\dfrac12$ cho $h=a\\sqrt2$. Thể tích bằng $\\dfrac{\\sqrt3}{4}a^2\\cdot a\\sqrt2=\\dfrac{\\sqrt6}{4}a^3$."
 },
 {
  "id": 6248,
  "type": "multiple_choice",
  "content": "Câu 48. Trong không gian $Oxyz$, cho đường thẳng $d$ và mặt phẳng $(\\alpha)$ có phương trình $d:\\dfrac{x+2}{1}=\\dfrac{y}{-1}=\\dfrac{z-2}{1}$; $(\\alpha):x-3y+2z+4=0$. Đường thẳng $\\Delta$ nằm trong $(\\alpha)$, cắt $d$ và vuông góc với $d$ có phương trình",
  "options": [
   "A. $\\dfrac{x+3}{1}=\\dfrac{y-1}{1}=\\dfrac{z-1}{2}$.",
   "B. $\\dfrac{x+3}{1}=\\dfrac{y-1}{-1}=\\dfrac{z-1}{-2}$.",
   "C. $\\dfrac{x-3}{1}=\\dfrac{y-1}{1}=\\dfrac{z-1}{1}$.",
   "D. $\\dfrac{x+3}{1}=\\dfrac{y-1}{-1}=\\dfrac{z-1}{-3}$."
  ],
  "correctAnswer": "B",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><line x1=\"62\" y1=\"198\" x2=\"292\" y2=\"198\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"292,198 280,193 280,203\" fill=\"#1e3a8a\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\"/><text x=\"296\" y=\"214\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">x</text><line x1=\"62\" y1=\"198\" x2=\"150\" y2=\"140\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"150,140 139,142 145,151\" fill=\"#1e3a8a\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\"/><text x=\"155\" y=\"137\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">y</text><line x1=\"62\" y1=\"198\" x2=\"62\" y2=\"28\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"62,28 57,40 67,40\" fill=\"#1e3a8a\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\"/><text x=\"47\" y=\"25\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">z</text><circle cx=\"62\" cy=\"198\" r=\"3.2\" fill=\"#1e3a8a\"/><text x=\"45\" y=\"215\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">O</text><polygon points=\"92,184 238,204 292,96 146,72\" fill=\"rgba(217,119,6,.13)\" stroke=\"#d97706\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><line x1=\"92\" y1=\"178\" x2=\"258\" y2=\"82\" stroke=\"#1e3a8a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"104\" y1=\"104\" x2=\"248\" y2=\"168\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M170 132 L182 120 L184 134\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\"/><circle cx=\"168\" cy=\"132\" r=\"3.2\" fill=\"#d97706\"/><text x=\"160\" y=\"158\" font-size=\"14\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">A(-3;1;1)</text><text x=\"259\" y=\"73\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">d</text><text x=\"249\" y=\"184\" font-size=\"15\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">Δ</text><text x=\"262\" y=\"104\" font-size=\"15\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">(α)</text><text x=\"104\" y=\"226\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">Δ ⊂ (α),  Δ cắt d tại A,  Δ ⊥ d</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: d cắt (α) tại A(-3;1;1); Δ nằm trong (α), qua A và vuông góc với d.</div></div>Giao điểm của $d$ với $(\\alpha)$: điểm $(-2+t;-t;2+t)$ thuộc $(\\alpha)$ khi $6t+6=0$, tức $t=-1$, được điểm $(-3;1;1)$. Vectơ chỉ phương của $\\Delta$ vuông góc với vectơ chỉ phương $(1;-1;1)$ của $d$ và vectơ pháp tuyến $(1;-3;2)$ của $(\\alpha)$ nên cùng phương $(1;-1;-2)$. Vậy $\\Delta:\\dfrac{x+3}{1}=\\dfrac{y-1}{-1}=\\dfrac{z-1}{-2}$."
 },
 {
  "id": 6249,
  "type": "multiple_choice",
  "content": "Câu 49. Trong không gian $Oxyz$, cho đường thẳng $d$ và mặt phẳng $(P)$ lần lượt có phương trình $d:\\dfrac{x-5}{2}=\\dfrac{y}{1}=\\dfrac{z-3}{-1}$, $(P):x-2y+z-5=0$. Gọi $I$ là giao điểm của $d$ và $(P)$, $M\\in d$ thỏa mãn $MI=24$. Khoảng cách từ $M$ đến $(P)$ bằng bao nhiêu?",
  "options": [
   "A. 24.",
   "B. 6.",
   "C. 8.",
   "D. 4."
  ],
  "correctAnswer": "D",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><line x1=\"62\" y1=\"198\" x2=\"292\" y2=\"198\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"292,198 280,193 280,203\" fill=\"#1e3a8a\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\"/><text x=\"296\" y=\"214\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">x</text><line x1=\"62\" y1=\"198\" x2=\"150\" y2=\"140\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"150,140 139,142 145,151\" fill=\"#1e3a8a\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\"/><text x=\"155\" y=\"137\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">y</text><line x1=\"62\" y1=\"198\" x2=\"62\" y2=\"28\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"62,28 57,40 67,40\" fill=\"#1e3a8a\" stroke=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\"/><text x=\"47\" y=\"25\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">z</text><circle cx=\"62\" cy=\"198\" r=\"3.2\" fill=\"#1e3a8a\"/><text x=\"45\" y=\"215\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">O</text><polygon points=\"92,196 252,210 300,116 140,98\" fill=\"rgba(217,119,6,.13)\" stroke=\"#d97706\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><line x1=\"66\" y1=\"64\" x2=\"252\" y2=\"176\" stroke=\"#1e3a8a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"104\" y1=\"86\" x2=\"190\" y2=\"142\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"104\" y1=\"86\" x2=\"132\" y2=\"158\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"132\" y1=\"158\" x2=\"190\" y2=\"142\" stroke=\"#d97706\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><path d=\"M132 140 L142 150 L150 156\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\"/><path d=\"M164 128 A30 30 0 0 1 158 146\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\"/><circle cx=\"190\" cy=\"142\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"104\" cy=\"86\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"132\" cy=\"158\" r=\"3.2\" fill=\"#d97706\"/><text x=\"197\" y=\"158\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">I</text><text x=\"86\" y=\"81\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">M</text><text x=\"128\" y=\"178\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">H</text><text x=\"253\" y=\"189\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">d</text><text x=\"268\" y=\"112\" font-size=\"15\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">(P)</text><text x=\"112\" y=\"102\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">MI = 24</text><text x=\"88\" y=\"130\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\" text-anchor=\"start\">MH = 4</text><text x=\"126\" y=\"226\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">sin góc(d,(P)) = 1/6</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: d cắt (P) tại I, M thuộc d với MI = 24; H là hình chiếu của M lên (P), MH = 4.</div></div>Vectơ chỉ phương của $d$ là $(2;1;-1)$, vectơ pháp tuyến của $(P)$ là $(1;-2;1)$. Sin góc giữa $d$ và $(P)$ bằng $\\dfrac{|2-2-1|}{\\sqrt6\\cdot\\sqrt6}=\\dfrac16$. Khoảng cách từ $M$ đến $(P)$ bằng $MI\\cdot\\dfrac16=24\\cdot\\dfrac16=4$."
 },
 {
  "id": 6250,
  "type": "fill_blank",
  "content": "Câu 50. Trong không gian $Oxyz$ cho mặt cầu $(S):x^2+y^2+z^2-4x+2y-6z-42=0$. Gọi $M(a;b;c)$, $N(a';b';c')$, $K$ là các điểm thuộc $(S)$ thỏa mãn $a+3b+2c$ đạt giá trị lớn nhất, $a'+3b'+2c'$ đạt giá trị nhỏ nhất. Giá trị lớn nhất của $T=\\left|\\overrightarrow{OM}+\\overrightarrow{ON}+\\overrightarrow{OK}\\right|=m\\sqrt{14}$, $m\\in\\mathbb{N}$. Khi đó, $m$ bằng bao nhiêu?",
  "correctAnswer": "5",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><circle cx=\"150\" cy=\"118\" r=\"88\" fill=\"rgba(37,99,235,.06)\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><ellipse cx=\"150\" cy=\"118\" rx=\"88\" ry=\"25\" fill=\"none\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><line x1=\"74\" y1=\"74\" x2=\"226\" y2=\"162\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"42\" y1=\"208\" x2=\"222\" y2=\"64\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><circle cx=\"42\" cy=\"208\" r=\"3.2\" fill=\"#1e3a8a\"/><circle cx=\"150\" cy=\"118\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"222\" cy=\"64\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"226\" cy=\"162\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"74\" cy=\"74\" r=\"3.2\" fill=\"#d97706\"/><text x=\"25\" y=\"225\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">O</text><text x=\"140\" y=\"142\" font-size=\"14\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">I(2;-1;3)</text><text x=\"229\" y=\"59\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">K</text><text x=\"233\" y=\"170\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">M</text><text x=\"57\" y=\"70\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"start\">N</text><text x=\"178\" y=\"104\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">R = 2√14</text><text x=\"70\" y=\"226\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\" text-anchor=\"start\">OM + ON = 2OI;  O, I, K thẳng hàng</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: M, N là hai đầu đường kính nên OM + ON = 2OI; K nằm trên tia OI, O, I, K thẳng hàng, R = 2√14.</div></div>Mặt cầu có tâm $I(2;-1;3)$, bán kính $R=2\\sqrt{14}$. $M$ và $N$ là hai đầu đường kính theo hướng $(1;3;2)$ nên $\\overrightarrow{OM}+\\overrightarrow{ON}=2\\overrightarrow{OI}$, có độ dài $2\\sqrt{14}$. $|\\overrightarrow{OK}|$ lớn nhất bằng $OI+R=3\\sqrt{14}$ và đạt được khi $\\overrightarrow{OK}$ cùng hướng $\\overrightarrow{OI}$, khi đó $T$ lớn nhất bằng $2\\sqrt{14}+3\\sqrt{14}=5\\sqrt{14}$. Vậy $m=5$."
 }
];
