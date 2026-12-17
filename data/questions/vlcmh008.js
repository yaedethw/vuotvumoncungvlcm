// Câu hỏi của đề vlcmh008 — tách riêng để web chỉ tải khi học sinh mở đề này.
(window.allExamsData = window.allExamsData || {})["vlcmh008"] = [
 {
  "id": 6801,
  "type": "multiple_choice",
  "content": "Câu 1. Cho hàm số $f(x)=\\dfrac13x^3-6x^2-13x+41$. Có bao nhiêu giá trị nguyên của $x$ để $f'(x)\\le 0$?",
  "options": [
   "A. $13$.",
   "B. $14$.",
   "C. $15$.",
   "D. $16$."
  ],
  "correctAnswer": "C",
  "explanation": "$f'(x)=x^2-12x-13=(x+1)(x-13)\\le0$ khi $-1\\le x\\le13$. Các số nguyên trong đoạn này là $-1,0,\\dots,13$, gồm $15$ giá trị."
 },
 {
  "id": 6802,
  "type": "fill_blank",
  "content": "Câu 2. Hàm số $y=3\\sin\\left(x-\\dfrac{\\pi}{4}\\right)-4\\cos\\left(x-\\dfrac{\\pi}{4}\\right)+16$ đạt giá trị lớn nhất bằng bao nhiêu?",
  "correctAnswer": "21",
  "explanation": "Đặt $t=x-\\dfrac{\\pi}{4}$. Ta có $|3\\sin t-4\\cos t|\\le\\sqrt{3^2+4^2}=5$ nên $y\\le5+16=21$, dấu bằng đạt được. Giá trị lớn nhất là $21$."
 },
 {
  "id": 6803,
  "type": "fill_blank",
  "content": "Câu 3. Cho dãy số $(u_n)$ với $u_n=\\dfrac{1}{1\\cdot2\\cdot3}+\\dfrac{1}{2\\cdot3\\cdot4}+\\cdots+\\dfrac{1}{n(n+1)(n+2)}$. Để $\\lim u_n=a-\\dfrac74$ thì giá trị của $a$ bằng bao nhiêu?",
  "correctAnswer": "2",
  "explanation": "$\\dfrac{1}{k(k+1)(k+2)}=\\dfrac12\\left(\\dfrac{1}{k(k+1)}-\\dfrac{1}{(k+1)(k+2)}\\right)$ nên $u_n=\\dfrac12\\left(\\dfrac12-\\dfrac{1}{(n+1)(n+2)}\\right)\\to\\dfrac14$. Vậy $a-\\dfrac74=\\dfrac14$, suy ra $a=2$."
 },
 {
  "id": 6804,
  "type": "multiple_choice",
  "content": "Câu 4. Cho hình chữ nhật $ABCD$ có kích thước $9\\times4$ (gồm $9\\times4$ ô hình vuông cạnh $1$ đơn vị, $A$ ở góc dưới trái, $B$ góc dưới phải, $C$ góc trên phải, $D$ góc trên trái). Một con kiến bò từ $A$ đến $C$ theo các cạnh của hình vuông đơn vị theo nguyên tắc: chỉ được bò từ trái sang phải hoặc từ dưới lên trên. Xác suất con kiến bò từ $A$ đến $C$ sao cho giữa hai cạnh bò lên liên tiếp phải có ít nhất $2$ cạnh bò ngang bằng bao nhiêu?",
  "options": [
   "A. $\\dfrac{6}{143}$.",
   "B. $\\dfrac{7}{143}$.",
   "C. $\\dfrac{8}{143}$.",
   "D. $\\dfrac{7}{145}$."
  ],
  "correctAnswer": "B",
  "explanation": "Mỗi đường đi gồm $9$ bước ngang và $4$ bước lên: có $\\binom{13}{4}=715$ đường. Ba khoảng giữa các bước lên cần ít nhất $2$ bước ngang, còn $9-6=3$ bước ngang chia vào $5$ khoảng (trước, giữa, sau) có $\\binom{7}{4}=35$ cách. Xác suất bằng $\\dfrac{35}{715}=\\dfrac{7}{143}$."
 },
 {
  "id": 6805,
  "type": "multiple_choice",
  "content": "Câu 5. Cho hai mặt cầu $(S):(x-1)^2+(y-2)^2+(z-3)^2=1$ và $(S'):(x+1)^2+(y-3)^2+(z+2)^2=9$. Mặt phẳng $(\\alpha)$ qua $O$, cắt $(S)$, $(S')$ theo các giao tuyến là các đường tròn có bán kính $r$, $r'$ sao cho $r+r'$ lớn nhất. Phương trình $(\\alpha)$ là",
  "options": [
   "A. $13x-y-5z=0$.",
   "B. $12x+y-5z=0$.",
   "C. $13x+y-4z=0$.",
   "D. $13x+y-5z=0$."
  ],
  "correctAnswer": "D",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"18,178 168,218 308,88 158,38\" fill=\"rgba(217,119,6,.13)\" stroke=\"#d97706\" stroke-width=\"2\"/><circle cx=\"222\" cy=\"88\" r=\"57\" fill=\"rgba(37,99,235,.07)\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><ellipse cx=\"222\" cy=\"88\" rx=\"57\" ry=\"19\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2.5\" transform=\"rotate(-24 222 88)\"/><circle cx=\"92\" cy=\"148\" r=\"30\" fill=\"rgba(37,99,235,.07)\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><ellipse cx=\"92\" cy=\"148\" rx=\"30\" ry=\"10\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2.5\" transform=\"rotate(-24 92 148)\"/><line x1=\"152\" y1=\"182\" x2=\"92\" y2=\"148\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"152\" y1=\"182\" x2=\"222\" y2=\"88\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"92\" y1=\"148\" x2=\"119\" y2=\"136\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"222\" y1=\"88\" x2=\"274\" y2=\"64\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><circle cx=\"152\" cy=\"182\" r=\"3.2\" fill=\"#d97706\"/><text x=\"148\" y=\"202\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">O</text><circle cx=\"92\" cy=\"148\" r=\"3.2\" fill=\"#d97706\"/><text x=\"77\" y=\"165\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">I</text><circle cx=\"222\" cy=\"88\" r=\"3.2\" fill=\"#d97706\"/><text x=\"216\" y=\"24\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">I'</text><text x=\"104\" y=\"132\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">r = 1</text><text x=\"244\" y=\"58\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">r' = 3</text><text x=\"30\" y=\"205\" font-size=\"14\" font-weight=\"700\" fill=\"#d97706\">(α) qua O, I, I′</text><text x=\"52\" y=\"108\" font-size=\"14\" font-weight=\"700\" fill=\"#0f172a\">(S)</text><text x=\"282\" y=\"150\" font-size=\"14\" font-weight=\"700\" fill=\"#0f172a\">(S')</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: (α) qua O và hai tâm I, I′ nên cắt hai mặt cầu theo đường tròn lớn, r + r′ = 1 + 3 lớn nhất.</div></div>Tâm hai mặt cầu là $I(1;2;3)$, $I'(-1;3;-2)$, bán kính $1$ và $3$. $r\\le1$, $r'\\le3$, tổng lớn nhất khi $(\\alpha)$ qua cả $I,I'$ (khoảng cách từ tâm tới mặt phẳng bằng $0$). Mặt phẳng qua $O,I,I'$ có vectơ pháp tuyến $\\overrightarrow{OI}\\times\\overrightarrow{OI'}=(-13;-1;5)$ nên phương trình $13x+y-5z=0$."
 },
 {
  "id": 6806,
  "type": "multiple_choice",
  "content": "Câu 6. Để hàm số $f(x)=x^3-3x^2+mx-17$ đồng biến trên $(3;+\\infty)$ thì tập hợp các giá trị của tham số $m$ là",
  "options": [
   "A. $(-\\infty;-8]$.",
   "B. $(-\\infty;-9]$.",
   "C. $(-9;9)$.",
   "D. $[-9;+\\infty)$."
  ],
  "correctAnswer": "D",
  "explanation": "$f'(x)=3x^2-6x+m$. Trên $(3;+\\infty)$, $f'$ tăng nên cần $f'(3)=27-18+m\\ge0$, tức $m\\ge-9$."
 },
 {
  "id": 6807,
  "type": "multiple_choice",
  "content": "Câu 7. Cho hàm số $f(x)$ bậc bốn có bảng biến thiên của $f'(x)$ như sau: khi $x$ tăng từ $-\\infty$ đến $1$ thì $f'(x)$ tăng từ $-\\infty$ đến $1$ (và $f'(-2)=-3$); từ $1$ đến $3$, $f'(x)$ giảm từ $1$ xuống $-2$; từ $3$ đến $+\\infty$, $f'(x)$ tăng từ $-2$ lên $+\\infty$. Hàm số $g(x)=f(x)+3x-17$ đồng biến trên khoảng nào dưới đây?",
  "options": [
   "A. $(-1;1)$.",
   "B. $(-3;3)$.",
   "C. $(-\\infty;-2)$.",
   "D. $(-4;+\\infty)$."
  ],
  "correctAnswer": "A",
  "explanation": "$g'(x)=f'(x)+3$. Từ bảng biến thiên, $f'(x)&gt;-3$ khi $x&gt;-2$ nên $g'(x)&gt;0$ trên $(-2;+\\infty)$, đặc biệt $g$ đồng biến trên $(-1;1)$. Các khoảng còn lại đều chứa điểm có $x&lt;-2$ tại đó $g'(x)&lt;0$."
 },
 {
  "id": 6808,
  "type": "multiple_choice",
  "content": "Câu 8. Cho hình chóp $OABC$ với $ABC$ là tam giác đều cạnh $a$. Gọi $M,N,P$ là các điểm lần lượt di động trên các đoạn $AB,BC,CA$ thỏa mãn $AM=BN=CP=x$ ($0\\le x\\le a$). Gọi $V=V_{O.MNP}$, $S=AM^2+BM^2+BN^2+CN^2+CP^2+AP^2$. Khẳng định nào dưới đây là đúng?",
  "options": [
   "A. $V_{\\max}\\Leftrightarrow S_{\\min}$.",
   "B. $V_{\\min}\\Leftrightarrow S_{\\min}$.",
   "C. $V_{\\max}\\Leftrightarrow S_{\\max}$.",
   "D. $V$ và $S$ không có sự liên quan về min và max."
  ],
  "correctAnswer": "A",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"42,198 232,208 288,112\" fill=\"rgba(37,99,235,.07)\"/><polygon points=\"137,203 260,160 165,155\" fill=\"rgba(217,119,6,.13)\" stroke=\"#d97706\" stroke-width=\"2\"/><line x1=\"158\" y1=\"24\" x2=\"42\" y2=\"198\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"158\" y1=\"24\" x2=\"232\" y2=\"208\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"158\" y1=\"24\" x2=\"288\" y2=\"112\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"42\" y1=\"198\" x2=\"232\" y2=\"208\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"232\" y1=\"208\" x2=\"288\" y2=\"112\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"288\" y1=\"112\" x2=\"42\" y2=\"198\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"42\" y1=\"198\" x2=\"137\" y2=\"203\" stroke=\"#d97706\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"232\" y1=\"208\" x2=\"260\" y2=\"160\" stroke=\"#d97706\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"288\" y1=\"112\" x2=\"165\" y2=\"155\" stroke=\"#d97706\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"137\" y1=\"203\" x2=\"260\" y2=\"160\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"260\" y1=\"160\" x2=\"165\" y2=\"155\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"165\" y1=\"155\" x2=\"137\" y2=\"203\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><circle cx=\"158\" cy=\"24\" r=\"3.2\" fill=\"#d97706\"/><text x=\"153\" y=\"16\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">O</text><circle cx=\"42\" cy=\"198\" r=\"3.2\" fill=\"#d97706\"/><text x=\"25\" y=\"214\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><circle cx=\"232\" cy=\"208\" r=\"3.2\" fill=\"#d97706\"/><text x=\"239\" y=\"224\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><circle cx=\"288\" cy=\"112\" r=\"3.2\" fill=\"#d97706\"/><text x=\"296\" y=\"117\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text><circle cx=\"137\" cy=\"203\" r=\"3.2\" fill=\"#d97706\"/><text x=\"132\" y=\"223\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">M</text><circle cx=\"260\" cy=\"160\" r=\"3.2\" fill=\"#d97706\"/><text x=\"268\" y=\"164\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">N</text><circle cx=\"165\" cy=\"155\" r=\"3.2\" fill=\"#d97706\"/><text x=\"149\" y=\"149\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">P</text><text x=\"78\" y=\"190\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">x</text><text x=\"252\" y=\"192\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">x</text><text x=\"222\" y=\"124\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">x</text><text x=\"176\" y=\"196\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">a − x</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: M, N, P chia các cạnh đáy với AM = BN = CP = x; diện tích MNP lớn nhất khi x = a/2.</div></div>$S=3\\left[x^2+(a-x)^2\\right]$ nhỏ nhất khi $x=\\dfrac a2$. Diện tích tam giác $MNP$ bằng diện tích $ABC$ trừ ba tam giác góc, mỗi tam giác có diện tích tỉ lệ với $x(a-x)$ nên diện tích $MNP$ lớn nhất khi $x=\\dfrac a2$; $V$ tỉ lệ với diện tích đó. Vậy $V$ lớn nhất khi $S$ nhỏ nhất. (Lưu ý: phương án B thực chất cũng đúng vì cả hai cùng xảy ra tại $x=0$ hoặc $x=a$; đề gốc có hai phương án đúng.)"
 },
 {
  "id": 6809,
  "type": "multiple_choice",
  "content": "Câu 9. Một quả bóng đá thi đấu của FIFA được khâu bởi $32$ hình đa giác đều có độ dài cạnh các đa giác bằng nhau, gồm một số lục giác đều và một số ngũ giác đều. Các ngũ giác đều này được bao quanh bởi các lục giác đều (nghĩa là mỗi cạnh của ngũ giác là cạnh chung với một lục giác). Quả bóng được khâu bởi $90$ cạnh chung. Mỗi miếng da ngũ giác giá $10$ USD, mỗi miếng da lục giác giá $12$ USD. Tiền mua da để khâu quả bóng đó là bao nhiêu USD?",
  "options": [
   "A. $360$.",
   "B. $372$.",
   "C. $380$.",
   "D. $352$."
  ],
  "correctAnswer": "A",
  "explanation": "Gọi số ngũ giác, lục giác là $p,h$: $p+h=32$ và tổng số cạnh $5p+6h=2\\cdot90=180$. Giải được $p=12$, $h=20$. Tiền da là $12\\cdot10+20\\cdot12=360$ USD."
 },
 {
  "id": 6810,
  "type": "multiple_choice",
  "content": "Câu 10. Năm bạn An, Bình, Chi, Dung, Mạnh chơi trò đóng vai thần thật thà, thần dối trá (thần thật thà luôn nói thật, thần dối trá luôn nói sai). An nói: “Bình là thần thật thà.” Bình nói: “Chi không là thần thật thà.” Chi nói: “Dung là thần dối trá.” Dung nói: “An và Mạnh là hai vị thần khác nhau.” Mạnh nói: “An không phải thần dối trá.” Vậy có mấy người đóng thần dối trá?",
  "options": [
   "A. $1$.",
   "B. $2$.",
   "C. $3$.",
   "D. $4$."
  ],
  "correctAnswer": "D",
  "explanation": "Xét các trường hợp theo An: nếu An thật thà thì Bình thật thà, Chi dối trá, Dung thật thà, nhưng Dung nói An và Mạnh khác nhau trong khi Mạnh nói An không phải thần dối trá (đúng) nên Mạnh thật thà, mâu thuẫn. Vậy An dối trá, kéo theo Bình dối trá, Chi thật thà, Dung dối trá, Mạnh dối trá: có $4$ thần dối trá."
 },
 {
  "id": 6811,
  "type": "fill_blank",
  "content": "Câu 11. Trong không gian $Oxyz$, cho hình chóp $S.OAB$ với $A$ là điểm trên tia $Ox$, $B$ là điểm trên tia $Oy$ sao cho $OA=OB=6$, còn $S$ là điểm di động trên mặt cầu $(x-1)^2+(y+3)^2+(z-10)^2=9$. Thể tích khối chóp $S.OAB$ đạt giá trị nhỏ nhất bằng bao nhiêu?",
  "correctAnswer": "42",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><line x1=\"78\" y1=\"196\" x2=\"292\" y2=\"196\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"292,196 280,191 280,201\" fill=\"#1e3a8a\"/><text x=\"296\" y=\"212\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">x</text><line x1=\"78\" y1=\"196\" x2=\"150\" y2=\"148\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"150,148 138,149 143,159\" fill=\"#1e3a8a\"/><text x=\"155\" y=\"146\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">y</text><line x1=\"78\" y1=\"196\" x2=\"78\" y2=\"22\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"78,22 73,34 83,34\" fill=\"#1e3a8a\"/><text x=\"63\" y=\"24\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">z</text><circle cx=\"78\" cy=\"196\" r=\"3.2\" fill=\"#d97706\"/><text x=\"62\" y=\"213\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">O</text><polygon points=\"78,196 212,196 140,152\" fill=\"rgba(217,119,6,.13)\" stroke=\"#d97706\" stroke-width=\"2\"/><circle cx=\"218\" cy=\"66\" r=\"45\" fill=\"rgba(37,99,235,.07)\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><ellipse cx=\"218\" cy=\"66\" rx=\"45\" ry=\"14\" fill=\"none\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><line x1=\"218\" y1=\"66\" x2=\"218\" y2=\"111\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"218\" y1=\"111\" x2=\"218\" y2=\"196\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><path d=\"M204,196 L204,182 L218,182\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\"/><circle cx=\"212\" cy=\"196\" r=\"3.2\" fill=\"#d97706\"/><text x=\"216\" y=\"214\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><circle cx=\"140\" cy=\"152\" r=\"3.2\" fill=\"#d97706\"/><text x=\"123\" y=\"148\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><circle cx=\"218\" cy=\"66\" r=\"3.2\" fill=\"#d97706\"/><text x=\"184\" y=\"14\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">I(1;−3;10)</text><circle cx=\"218\" cy=\"111\" r=\"3.2\" fill=\"#d97706\"/><text x=\"226\" y=\"116\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">S</text><circle cx=\"218\" cy=\"196\" r=\"3.2\" fill=\"#d97706\"/><text x=\"224\" y=\"213\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">H</text><text x=\"128\" y=\"216\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">OA = 6</text><text x=\"92\" y=\"166\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">OB = 6</text><text x=\"226\" y=\"92\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">R = 3</text><text x=\"228\" y=\"158\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\">z_S = 7 nhỏ nhất</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Đáy OAB vuông tại O, OA = OB = 6; S ở điểm thấp nhất của mặt cầu nên z_S = 10 − 3 = 7.</div></div>Tam giác $OAB$ vuông tại $O$ nên $S_{OAB}=\\dfrac{6\\cdot6}{2}=18$. Thể tích $V=\\dfrac13\\cdot18\\cdot z_S=6z_S$, trong đó $z_S$ là cao độ của $S$. Mặt cầu có tâm $(1;-3;10)$, bán kính $3$ nên $z_S\\ge10-3=7$. Vậy $V$ nhỏ nhất bằng $6\\cdot7=42$."
 },
 {
  "id": 6812,
  "type": "multiple_choice",
  "content": "Câu 12. Cho hàm số $y=f(x)$ có bảng biến thiên: $f'(x)$ đổi dấu $+$ sang $-$ tại $x=-1$ (cực đại $f(-1)=4$), $-$ sang $+$ tại $x=0$ (cực tiểu $f(0)=-1$), $+$ sang $-$ tại $x=1$ (cực đại $f(1)=4$); $f(x)\\to-\\infty$ khi $x\\to\\pm\\infty$. Số nghiệm của phương trình $f\\left(f^2(x)\\right)-4=0$ là",
  "options": [
   "A. $5$.",
   "B. $6$.",
   "C. $7$.",
   "D. $8$."
  ],
  "correctAnswer": "C",
  "explanation": "$f(t)=4$ khi $t=-1$ hoặc $t=1$. Cần $f^2(x)=1$ (trường hợp $f^2(x)=-1$ vô nghiệm), tức $f(x)=1$ hoặc $f(x)=-1$. Từ bảng biến thiên, $f(x)=1$ có $4$ nghiệm và $f(x)=-1$ có $3$ nghiệm ($x=0$ và hai nghiệm ở hai nhánh ngoài). Tổng cộng $7$ nghiệm."
 },
 {
  "id": 6813,
  "type": "multiple_choice",
  "content": "Câu 13. Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình thoi cạnh $a$, $\\widehat{ABC}=60^\\circ$. Biết $SA\\perp(ABCD)$, $\\widehat{SBA}=60^\\circ$. Khoảng cách giữa hai đường thẳng $AC$ và $SB$ bằng",
  "options": [
   "A. $\\dfrac{a\\sqrt{13}}{5}$.",
   "B. $\\dfrac{a\\sqrt{15}}{5}$.",
   "C. $\\dfrac{a\\sqrt{15}}{6}$.",
   "D. $\\dfrac{a\\sqrt2}{2}$."
  ],
  "correctAnswer": "B",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"58,198 192,198 248,150 114,150\" fill=\"rgba(37,99,235,.07)\"/><polygon points=\"58,52 58,198 192,198\" fill=\"rgba(217,119,6,.13)\"/><line x1=\"58\" y1=\"198\" x2=\"114\" y2=\"150\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"114\" y1=\"150\" x2=\"248\" y2=\"150\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"58\" y1=\"52\" x2=\"114\" y2=\"150\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"58\" y1=\"198\" x2=\"192\" y2=\"198\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"192\" y1=\"198\" x2=\"248\" y2=\"150\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"58\" y1=\"52\" x2=\"248\" y2=\"150\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"58\" y1=\"52\" x2=\"58\" y2=\"198\" stroke=\"#d97706\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"58\" y1=\"52\" x2=\"192\" y2=\"198\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"58\" y1=\"198\" x2=\"248\" y2=\"150\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><path d=\"M72,198 L72,184 L58,184\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\"/><path d=\"M158,198 A34 34 0 0 1 168,174\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2.5\"/><circle cx=\"58\" cy=\"52\" r=\"3.2\" fill=\"#d97706\"/><text x=\"42\" y=\"48\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">S</text><circle cx=\"58\" cy=\"198\" r=\"3.2\" fill=\"#d97706\"/><text x=\"41\" y=\"214\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><circle cx=\"192\" cy=\"198\" r=\"3.2\" fill=\"#d97706\"/><text x=\"199\" y=\"214\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><circle cx=\"248\" cy=\"150\" r=\"3.2\" fill=\"#d97706\"/><text x=\"256\" y=\"156\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text><circle cx=\"114\" cy=\"150\" r=\"3.2\" fill=\"#d97706\"/><text x=\"97\" y=\"152\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">D</text><text x=\"112\" y=\"218\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">AB = a</text><text x=\"8\" y=\"128\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\">SA = a√3</text><text x=\"138\" y=\"182\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\">60°</text><text x=\"150\" y=\"158\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\">AC</text><text x=\"104\" y=\"104\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\">SB</text><text x=\"196\" y=\"222\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">d(AC, SB) = a√15/5</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Đáy thoi, SA vuông góc đáy, góc SBA = 60° nên SA = a√3; hai đường chéo nhau AC và SB tô cam.</div></div>$SA=AB\\tan60^\\circ=a\\sqrt3$. Đặt $A(0;0;0)$, $B(a;0;0)$, $C\\left(\\dfrac a2;\\dfrac{a\\sqrt3}{2};0\\right)$, $S(0;0;a\\sqrt3)$. Dùng công thức khoảng cách hai đường thẳng chéo nhau $AC$ và $SB$ được $d=\\dfrac{a\\sqrt{15}}{5}$."
 },
 {
  "id": 6814,
  "type": "multiple_choice",
  "content": "Câu 14. Khẳng định nào dưới đây là sai?",
  "options": [
   "A. $\\int\\cos(ax+b)\\,dx=\\dfrac1a\\sin(ax+b)+C$ với $a\\ne0$.",
   "B. $\\int e^x\\,dx=e^x+C$.",
   "C. $\\int\\left[f(x)-3g(x)\\right]dx=\\int f(x)\\,dx-3\\int g(x)\\,dx+C$.",
   "D. $\\int(2k-1)f(x)\\,dx=(2k-1)\\int f(x)\\,dx$."
  ],
  "correctAnswer": "D",
  "explanation": "Phương án D viết cho nguyên hàm không xác định nên chưa chặt: khi $2k-1=0$, vế trái là hằng số tùy ý còn vế phải bằng $0$; hai vế chỉ bằng nhau sai khác một hằng số. Các phương án còn lại đúng theo công thức nguyên hàm cơ bản."
 },
 {
  "id": 6815,
  "type": "fill_blank",
  "content": "Câu 15. Cho các hàm số $f(x)$, $g(x)$ có đạo hàm liên tục trên $[0;1]$ thỏa mãn $\\int_0^1 f'(x)g(x)\\,dx=3$, $\\int_0^1 f(x)g'(x)\\,dx=4$. Giá trị của $\\int_0^1\\left[f(x)g(x)\\right]'dx$ bằng bao nhiêu?",
  "correctAnswer": "7",
  "explanation": "$\\left[f(x)g(x)\\right]'=f'(x)g(x)+f(x)g'(x)$ nên tích phân cần tính bằng $3+4=7$."
 },
 {
  "id": 6816,
  "type": "multiple_choice",
  "content": "Câu 16. Cho hàm số bậc ba $f(x)=ax^3+bx^2+cx+d$ có đồ thị như hình vẽ: đồ thị đi xuống từ trái, đạt cực tiểu tại $x=1$ với $f(1)=1$, đạt cực đại tại $x=3$, cắt trục tung tại điểm có tung độ dương rồi đi xuống. Khẳng định nào dưới đây là đúng?",
  "options": [
   "A. $a&gt;0$, $b&gt;0$, $c&lt;0$, $d&gt;0$.",
   "B. $a&lt;0$, $b&gt;0$, $c&gt;0$, $d&lt;0$.",
   "C. $a&lt;0$, $b&gt;0$, $c&lt;0$, $d&gt;0$.",
   "D. $a&lt;0$, $b&lt;0$, $c&lt;0$, $d&gt;0$."
  ],
  "correctAnswer": "C",
  "explanation": "Nhánh phải đi xuống nên $a&lt;0$; $d=f(0)&gt;0$. $f'(x)=3ax^2+2bx+c=3a(x-1)(x-3)$ nên $2b=-12a&gt;0$ và $c=9a&lt;0$. Vậy $a&lt;0$, $b&gt;0$, $c&lt;0$, $d&gt;0$."
 },
 {
  "id": 6817,
  "type": "multiple_choice",
  "content": "Câu 17. Cho hàm số $f(x)=-x^3+3x^2+3(m^2-1)x-3m^2-1$. Để hàm số đạt cực trị tại $M$, $N$ và $OM=ON$ thì tổng các giá trị của tham số $m$ bằng",
  "options": [
   "A. $0$.",
   "B. $\\dfrac32$.",
   "C. $1$.",
   "D. $-1$."
  ],
  "correctAnswer": "A",
  "explanation": "$f'(x)=-3x^2+6x+3(m^2-1)=0$ cho $x=1\\pm m$ ($m\\ne0$). Đặt $t=x-1$ thì $f=-t^3+3m^2t-2$ nên hai điểm cực trị là $M(1+m;2m^3-2)$, $N(1-m;-2m^3-2)$. $OM=ON$ cho $4m-16m^3=0$, tức $m=\\pm\\dfrac12$. Tổng các giá trị bằng $0$."
 },
 {
  "id": 6818,
  "type": "multiple_choice",
  "content": "Câu 18. Ở một khu du lịch có một hồ nước và một con đường. Xét trên hệ trục tọa độ $Oxy$ thì bờ hồ có phương trình $y=\\dfrac{1}{10}\\left(-x^3+9x^2-15x+56\\right)$, $d$ là đường đi có phương trình $y=-1{,}5x+18$ (mỗi đơn vị trên trục $=100$ m). Người ta xây dựng một bến thuyền nhỏ ở bờ hồ sao cho từ bến thuyền đó đến đường đi là ngắn nhất. Hoành độ của điểm xây bến thuyền thuộc khoảng nào dưới đây?",
  "options": [
   "A. $(3;5)$.",
   "B. $(4;6)$.",
   "C. $(5;7)$.",
   "D. $(7;8)$."
  ],
  "correctAnswer": "C",
  "explanation": "Khoảng cách từ điểm $(x;y)$ trên bờ hồ tới $d:1{,}5x+y-18=0$ tỉ lệ với $|1{,}5x+y-18|$; bờ hồ nằm dưới đường đi nên cần cực đại hóa $h(x)=1{,}5x+\\dfrac{1}{10}(-x^3+9x^2-15x+56)$. $h'(x)=0{,}3x(6-x)$ nên $h$ lớn nhất tại $x=6\\in(5;7)$."
 },
 {
  "id": 6819,
  "type": "multiple_choice",
  "content": "Câu 19. Cho hàm số $y=f(x)$ có đồ thị của $y=f'(x)$ như hình vẽ: $f'(-3)=3$, đồ thị đi xuống cắt trục hoành, đạt cực tiểu $f'(-1)=-5$, đi lên qua $f'(1)=-1$ tới cực đại khoảng $-0{,}7$ rồi đi xuống qua $f'(3)=-3$. Xét hàm số $g(x)=f(1-x)+\\dfrac12x^2-x+7$. Với $a$, $b$, $c$ là các số thực thỏa mãn $-2&lt;a&lt;c&lt;b&lt;0$. Khẳng định nào dưới đây là đúng?",
  "options": [
   "A. $g(a)&lt;g(b)&lt;g(c)$.",
   "B. $g(a)&lt;g(c)&lt;g(b)$.",
   "C. $g(c)&lt;g(b)&lt;g(a)$.",
   "D. $g(b)&lt;g(c)&lt;g(a)$."
  ],
  "correctAnswer": "D",
  "explanation": "$g'(x)=-f'(1-x)+x-1$. Với $x\\in(-2;0)$ đặt $t=1-x\\in(1;3)$; từ đồ thị $f'(t)&gt;-t$ trên $(1;3)$ nên $g'(x)=-f'(t)-t&lt;0$. Vậy $g$ nghịch biến trên $(-2;0)$ và $a&lt;c&lt;b$ cho $g(b)&lt;g(c)&lt;g(a)$."
 },
 {
  "id": 6820,
  "type": "fill_blank",
  "content": "Câu 20. Trong hệ tọa độ $Oxy$, cho $\\triangle ABC$ có $M(2;0)$ là trung điểm cạnh $AB$. Đường trung tuyến và đường cao tại $A$ lần lượt là $7x-2y-3=0$ và $6x-y-4=0$. Đường thẳng $AC$ có dạng $3x+by+c=0$. Tổng $b+c$ bằng bao nhiêu?",
  "correctAnswer": "1",
  "explanation": "$A$ là giao của hai đường thẳng: $A(1;2)$. $M$ là trung điểm $AB$ nên $B(3;-2)$. $BC$ vuông góc đường cao nên có hướng $(6;-1)$; trung điểm của $BC$ nằm trên đường trung tuyến cho $C(-3;-1)$. Đường thẳng $AC$ là $3x-4y+5=0$ nên $b+c=-4+5=1$."
 },
 {
  "id": 6821,
  "type": "fill_blank",
  "content": "Câu 21. Có bao nhiêu giá trị nguyên của tham số $k$ để bất phương trình $\\log_3^2x-2(k+3)\\log_3x+k^2+6k\\le0$ đúng với mọi $x\\in[3;27]$?",
  "correctAnswer": "5",
  "explanation": "Đặt $t=\\log_3x\\in[1;3]$. Bất phương trình trở thành $(t-k-3)^2\\le9$, tức $k\\le t\\le k+6$. Cần $[1;3]\\subset[k;k+6]$, tức $-3\\le k\\le1$: có $5$ giá trị nguyên."
 },
 {
  "id": 6822,
  "type": "fill_blank",
  "content": "Câu 22. Thời gian hoàn thành một bài tập (đơn vị: phút) của $20$ học sinh được cho ở bảng dưới đây: <table><tr><th>Thời gian</th><td>[0;4)</td><td>[4;8)</td><td>[8;12)</td><td>[12;16)</td><td>[16;20)</td></tr><tr><th>Số học sinh</th><td>2</td><td>4</td><td>7</td><td>4</td><td>3</td></tr></table> Khoảng tứ phân vị của mẫu số liệu ghép nhóm trên bằng bao nhiêu?",
  "correctAnswer": "7",
  "explanation": "$Q_1$ nằm ở nhóm $[4;8)$: $Q_1=4+\\dfrac{5-2}{4}\\cdot4=7$. $Q_3$ nằm ở nhóm $[12;16)$: $Q_3=12+\\dfrac{15-13}{4}\\cdot4=14$. Khoảng tứ phân vị $Q_3-Q_1=7$."
 },
 {
  "id": 6823,
  "type": "multiple_choice",
  "content": "Câu 23. Gieo $3$ con xúc xắc cân đối đồng chất. Xét các biến cố: $M$: “Số dấu chấm trên $3$ con xúc xắc là khác nhau.” $N$: “Có ít nhất một con xúc xắc xuất hiện mặt $3$ chấm.” Khẳng định nào dưới đây là đúng?",
  "options": [
   "A. $M$ và $N$ là hai biến cố độc lập.",
   "B. $M$ và $N$ là hai biến cố không độc lập.",
   "C. $P(N)&gt;P(M)$.",
   "D. $P(N)=P(M)$."
  ],
  "correctAnswer": "B",
  "explanation": "$P(M)=\\dfrac{6\\cdot5\\cdot4}{216}=\\dfrac59$, $P(N)=1-\\left(\\dfrac56\\right)^3=\\dfrac{91}{216}$, $P(M\\cap N)=\\dfrac{3\\cdot5\\cdot4}{216}=\\dfrac{5}{18}\\ne P(M)P(N)$. Vậy $M,N$ không độc lập."
 },
 {
  "id": 6824,
  "type": "multiple_choice",
  "content": "Câu 24. Có $12$ học sinh trong đội tuyển học sinh giỏi của trường, trong đó có $1$ bạn khối $10$, $5$ em khối $11$ và $6$ em khối $12$. Các em ngồi ngẫu nhiên vào $2$ dãy ghế, mỗi dãy $6$ em. Xác suất em khối $10$ ngồi giữa $2$ em khối $11$ (hai ghế kề trái, phải cùng dãy) bằng bao nhiêu? (Kết quả làm tròn đến hàng phần trăm)",
  "options": [
   "A. $0{,}12$.",
   "B. $0{,}21$.",
   "C. $0{,}18$.",
   "D. $0{,}26$."
  ],
  "correctAnswer": "A",
  "explanation": "Em khối $10$ phải ngồi ở một trong $8$ ghế giữa (không ở đầu dãy): xác suất $\\dfrac{8}{12}$. Khi đó hai ghế kề đều là khối $11$ với xác suất $\\dfrac{5}{11}\\cdot\\dfrac{4}{10}=\\dfrac{2}{11}$. Xác suất cần tìm $\\dfrac23\\cdot\\dfrac{2}{11}=\\dfrac{4}{33}\\approx0{,}12$."
 },
 {
  "id": 6825,
  "type": "fill_blank",
  "content": "Câu 25. Trong không gian $Oxyz$, cho $M(1;1;3)$, $N(3;3;-1)$. Gọi $E$ là điểm thuộc trục $Oz$ sao cho $P=\\left|\\overrightarrow{EM}+\\overrightarrow{EN}\\right|$ nhỏ nhất. Gọi $E(a;b;c)$. Tổng $a+b+5c$ bằng bao nhiêu?",
  "correctAnswer": "5",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><line x1=\"104\" y1=\"202\" x2=\"292\" y2=\"202\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"292,202 280,197 280,207\" fill=\"#1e3a8a\"/><text x=\"296\" y=\"218\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">x</text><line x1=\"104\" y1=\"202\" x2=\"176\" y2=\"154\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"176,154 164,155 169,165\" fill=\"#1e3a8a\"/><text x=\"181\" y=\"152\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">y</text><line x1=\"104\" y1=\"202\" x2=\"104\" y2=\"22\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"104,22 99,34 109,34\" fill=\"#1e3a8a\"/><text x=\"89\" y=\"24\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">z</text><circle cx=\"104\" cy=\"202\" r=\"3.2\" fill=\"#d97706\"/><text x=\"88\" y=\"219\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">O</text><line x1=\"196\" y1=\"100\" x2=\"196\" y2=\"202\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"258\" y1=\"168\" x2=\"258\" y2=\"202\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"104\" y1=\"138\" x2=\"196\" y2=\"100\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><polygon points=\"196,100 187.7419250807087,108.82066883106785 183.92432353651077,99.5780545661676\" fill=\"#d97706\"/><line x1=\"104\" y1=\"138\" x2=\"258\" y2=\"168\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><polygon points=\"258,168 246.24690693391378,170.80442567737416 248.15901535030522,160.98893580656463\" fill=\"#d97706\"/><line x1=\"104\" y1=\"138\" x2=\"292\" y2=\"104\" stroke=\"#1e3a8a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><polygon points=\"292,104 282.0654139492378,110.8777903428354 280.285772612431,101.03742059813939\" fill=\"#1e3a8a\"/><line x1=\"196\" y1=\"100\" x2=\"292\" y2=\"104\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><line x1=\"258\" y1=\"168\" x2=\"292\" y2=\"104\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><circle cx=\"104\" cy=\"138\" r=\"3.2\" fill=\"#d97706\"/><text x=\"30\" y=\"142\" font-size=\"14\" font-weight=\"700\" fill=\"#0f172a\">E(0;0;1)</text><circle cx=\"196\" cy=\"100\" r=\"3.2\" fill=\"#d97706\"/><text x=\"178\" y=\"88\" font-size=\"14\" font-weight=\"700\" fill=\"#0f172a\">M(1;1;3)</text><circle cx=\"258\" cy=\"168\" r=\"3.2\" fill=\"#d97706\"/><text x=\"224\" y=\"192\" font-size=\"14\" font-weight=\"700\" fill=\"#0f172a\">N(3;3;−1)</text><text x=\"150\" y=\"104\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\">EM</text><text x=\"196\" y=\"140\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\">EN</text><text x=\"196\" y=\"86\" font-size=\"13\" font-weight=\"700\" fill=\"#1e3a8a\">EM + EN</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: E nằm trên trục Oz; tổng vectơ EM + EN nhỏ nhất khi E(0;0;1).</div></div>$E(0;0;c)$ thì $\\overrightarrow{EM}+\\overrightarrow{EN}=(4;4;2-2c)$, độ dài nhỏ nhất khi $c=1$. Vậy $a+b+5c=5$."
 },
 {
  "id": 6826,
  "type": "multiple_choice",
  "content": "Câu 26. Trong không gian $Oxyz$, mặt phẳng $(Q)$ song song với $(P):2x-2y+z-5=0$ và $(Q)$ cắt trục $Ox$ tại điểm có hoành độ dương, khoảng cách giữa $(P)$ và $(Q)$ bằng $3$. Phương trình mặt phẳng $(Q)$ là",
  "options": [
   "A. $2x+2y-z-14=0$.",
   "B. $2x-2y+z-14=0$.",
   "C. $2x-2y+z+4=0$.",
   "D. $2x-2y+z=0$."
  ],
  "correctAnswer": "B",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"38,168 178,196 238,92 98,64\" fill=\"rgba(37,99,235,.07)\"/><polygon points=\"86,196 226,224 286,120 146,92\" fill=\"rgba(217,119,6,.13)\" stroke=\"#d97706\" stroke-width=\"2\"/><line x1=\"38\" y1=\"168\" x2=\"178\" y2=\"196\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"178\" y1=\"196\" x2=\"238\" y2=\"92\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"238\" y1=\"92\" x2=\"98\" y2=\"64\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"98\" y1=\"64\" x2=\"38\" y2=\"168\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"86\" y1=\"196\" x2=\"226\" y2=\"224\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"226\" y1=\"224\" x2=\"286\" y2=\"120\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"286\" y1=\"120\" x2=\"146\" y2=\"92\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"146\" y1=\"92\" x2=\"86\" y2=\"196\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"16\" y1=\"210\" x2=\"306\" y2=\"210\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"306,210 294,205 294,215\" fill=\"#1e3a8a\"/><text x=\"310\" y=\"226\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">x</text><line x1=\"150\" y1=\"140\" x2=\"196\" y2=\"104\" stroke=\"#1e3a8a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><polygon points=\"196,104 190.4189862972071,114.71691588327714 184.255903680626,106.84186587320129\" fill=\"#1e3a8a\"/><text x=\"188\" y=\"96\" font-size=\"13\" font-weight=\"700\" fill=\"#1e3a8a\">n = (2;−2;1)</text><line x1=\"206\" y1=\"150\" x2=\"240\" y2=\"170\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"226.04212075938037\" y1=\"154.82839470905338\" x2=\"219.95787924061963\" y2=\"165.17160529094662\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><text x=\"246\" y=\"168\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\">d = 3</text><circle cx=\"196\" cy=\"210\" r=\"3.2\" fill=\"#d97706\"/><text x=\"180\" y=\"234\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">(7;0;0)</text><text x=\"52\" y=\"92\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">(P)</text><text x=\"252\" y=\"104\" font-size=\"15\" font-weight=\"700\" fill=\"#d97706\">(Q)</text><text x=\"30\" y=\"232\" font-size=\"12.5\" font-weight=\"700\" fill=\"#475569\">(P): 2x − 2y + z − 5 = 0   (Q): 2x − 2y + z − 14 = 0</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: (Q) song song (P), cách (P) một khoảng 3 và cắt trục Ox tại điểm hoành độ dương 7.</div></div>$(Q)$ có dạng $2x-2y+z+m=0$. Khoảng cách tới $(P)$ là $\\dfrac{|m+5|}{3}=3$ nên $m=4$ hoặc $m=-14$. Giao với $Ox$ có hoành độ $-\\dfrac m2&gt;0$ nên $m=-14$."
 },
 {
  "id": 6827,
  "type": "multiple_choice",
  "content": "Câu 27. Trong không gian $Oxyz$, cho $\\triangle ABC$ có $A(-2;-3;0)$, $B(-4;-1;1)$, $C(-4;1;-4)$. Gọi $E$ là chân đường phân giác trong góc $A$ của $\\triangle ABC$. Giả sử $E(a;b;c)$. Tổng $S=a+6b+3c$ bằng",
  "options": [
   "A. $20$.",
   "B. $-7$.",
   "C. $-8$.",
   "D. $4$."
  ],
  "correctAnswer": "C",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"54,182 196,54 282,190\" fill=\"rgba(37,99,235,.07)\"/><line x1=\"54\" y1=\"182\" x2=\"196\" y2=\"54\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"196\" y1=\"54\" x2=\"282\" y2=\"190\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"282\" y1=\"190\" x2=\"54\" y2=\"182\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"54\" y1=\"182\" x2=\"225\" y2=\"99\" stroke=\"#d97706\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M84,174 A31 31 0 0 0 78,162\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2.5\"/><path d=\"M96,171 A43 43 0 0 0 87,154\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2.5\"/><circle cx=\"54\" cy=\"182\" r=\"3.2\" fill=\"#d97706\"/><text x=\"26\" y=\"206\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">A(−2;−3;0)</text><circle cx=\"196\" cy=\"54\" r=\"3.2\" fill=\"#d97706\"/><text x=\"166\" y=\"42\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">B(−4;−1;1)</text><circle cx=\"282\" cy=\"190\" r=\"3.2\" fill=\"#d97706\"/><text x=\"224\" y=\"214\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">C(−4;1;−4)</text><circle cx=\"225\" cy=\"99\" r=\"3.2\" fill=\"#d97706\"/><text x=\"233\" y=\"95\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">E</text><text x=\"104\" y=\"104\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">AB = 3</text><text x=\"176\" y=\"206\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">AC = 6</text><text x=\"150\" y=\"128\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\">phân giác AE</text><text x=\"232\" y=\"82\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\">EB</text><text x=\"258\" y=\"146\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\">EC = 2EB</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: AE là phân giác góc A; AB = 3, AC = 6 nên EB/EC = 1/2, E gần B hơn.</div></div>$AB=3$, $AC=6$ nên $\\dfrac{EB}{EC}=\\dfrac{AB}{AC}=\\dfrac12$, suy ra $E=\\dfrac{2B+C}{3}=\\left(-4;-\\dfrac13;-\\dfrac23\\right)$. Vậy $S=-4+6\\left(-\\dfrac13\\right)+3\\left(-\\dfrac23\\right)=-8$."
 },
 {
  "id": 6828,
  "type": "multiple_choice",
  "content": "Câu 28. Trong một khu du lịch, người ta làm một dây cáp treo theo đường thẳng nối từ $A(3;12{,}5;15)$ đến $B(21;27{,}5;10)$ (đơn vị: mét). Khi một hành khách ở trên cáp treo có độ cao $12$ m thì tọa độ của du khách đó là",
  "options": [
   "A. $(12{,}8;21{,}5;12)$.",
   "B. $(13{,}3;21;12)$.",
   "C. $(11{,}8;21;12)$.",
   "D. $(13{,}8;21{,}5;12)$."
  ],
  "correctAnswer": "D",
  "explanation": "Điểm trên $AB$ có dạng $A+t\\overrightarrow{AB}=(3+18t;12{,}5+15t;15-5t)$. Cao độ $12$ cho $t=\\dfrac35$, tọa độ là $(13{,}8;21{,}5;12)$."
 },
 {
  "id": 6829,
  "type": "multiple_choice",
  "content": "Câu 29. Gọi $M(a;b;c)$ là điểm di động trên mặt cầu $(S):x^2+y^2+z^2-8x-2y+4z-6=0$. Giá trị nhỏ nhất của $P=a+b+c$ là",
  "options": [
   "A. $-5$.",
   "B. $-6$.",
   "C. $-7$.",
   "D. $-8$."
  ],
  "correctAnswer": "B",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"34,196 150,224 238,168 122,140\" fill=\"rgba(217,119,6,.13)\" stroke=\"#d97706\" stroke-width=\"2\"/><circle cx=\"176\" cy=\"102\" r=\"82\" fill=\"rgba(37,99,235,.07)\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><ellipse cx=\"176\" cy=\"102\" rx=\"82\" ry=\"25\" fill=\"none\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><line x1=\"176\" y1=\"102\" x2=\"118\" y2=\"164\" stroke=\"#d97706\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"118\" y1=\"164\" x2=\"62\" y2=\"214\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><polygon points=\"62,214 66.8752354313408,202.94413822947305 73.53539312442933,210.4035148457322\" fill=\"#d97706\"/><circle cx=\"176\" cy=\"102\" r=\"3.2\" fill=\"#d97706\"/><text x=\"146\" y=\"12\" font-size=\"14\" font-weight=\"700\" fill=\"#0f172a\">I(4;1;−2)</text><circle cx=\"118\" cy=\"164\" r=\"3.2\" fill=\"#d97706\"/><text x=\"100\" y=\"180\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">M</text><text x=\"128\" y=\"122\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">R = 3√3</text><text x=\"36\" y=\"232\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\">mặt phẳng a + b + c = −6 tiếp xúc tại M</text><text x=\"238\" y=\"60\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">hướng (1;1;1)</text><line x1=\"232\" y1=\"72\" x2=\"196\" y2=\"52\" stroke=\"#1e3a8a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><polygon points=\"196,52 208.04394469323006,52.97128586235726 203.18751538144375,61.71285862357264\" fill=\"#1e3a8a\"/></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: M ở điểm của mặt cầu theo hướng ngược (1;1;1); mặt phẳng a + b + c = −6 tiếp xúc tại M.</div></div>Mặt cầu có tâm $I(4;1;-2)$, bán kính $R=\\sqrt{16+1+4+6}=3\\sqrt3$. $a+b+c$ nhỏ nhất bằng $(4+1-2)-\\sqrt3\\cdot R=3-9=-6$."
 },
 {
  "id": 6830,
  "type": "multiple_choice",
  "content": "Câu 30. Cho điểm $K(2;3;4)$ và đường thẳng $d:\\dfrac{x-1}{2}=\\dfrac{y-2}{2}=\\dfrac{z+1}{1}$. Mặt phẳng $(\\alpha)$ chứa $d$ sao cho khoảng cách từ $K$ đến $(\\alpha)$ là lớn nhất. Khi đó $(\\alpha)$ có dạng $x+by+cz+d=0$. Tổng $b+c+d$ bằng",
  "options": [
   "A. $-10$.",
   "B. $-9$.",
   "C. $10$.",
   "D. $-7$."
  ],
  "correctAnswer": "A",
  "explanation": "Lấy $A(1;2;-1)\\in d$. Khoảng cách từ $K$ tới mặt phẳng chứa $d$ lớn nhất khi vectơ pháp tuyến song song thành phần của $\\overrightarrow{AK}=(1;1;5)$ vuông góc với $d$, tức $(-1;-1;4)$. Mặt phẳng là $x+y-4z-7=0$ nên $b+c+d=1-4-7=-10$."
 },
 {
  "id": 6831,
  "type": "fill_blank",
  "content": "Câu 31. Cho hàm số $y=f(x)$ có bảng biến thiên: $f$ giảm từ $+\\infty$ xuống cực tiểu $f(-3)=-7$, tăng lên cực đại $f(1)=5$, giảm xuống cực tiểu $f(5)=2$, rồi tăng lên $+\\infty$. Hàm số $y=|f(x)|$ có bao nhiêu điểm cực trị?",
  "correctAnswer": "5",
  "explanation": "$|f|$ có cực trị tại ba điểm cực trị của $f$ ($x=-3,1,5$) và tại các nghiệm của $f(x)=0$. Từ bảng biến thiên $f$ cắt trục hoành tại $2$ điểm. Tổng cộng $3+2=5$ điểm cực trị."
 },
 {
  "id": 6832,
  "type": "fill_blank",
  "content": "Câu 32. Ở vùng cao có hai chợ phiên. Chợ $A$ họp hôm mùng $3$ Tết và cách $5$ ngày họp một phiên. Chợ $B$ họp hôm mùng $5$ Tết và cách $6$ ngày họp một phiên. Trong năm đó có $360$ ngày thì bao nhiêu ngày chợ $A$ và $B$ cùng họp?",
  "correctAnswer": "12",
  "explanation": "Ngày họp chung đầu tiên thỏa $3+5k=5+6l$, nhỏ nhất là ngày $23$. Sau đó cứ $30$ ngày (bội chung của $5$ và $6$) lại họp chung: $23,53,\\dots,353$, gồm $12$ ngày."
 },
 {
  "id": 6833,
  "type": "fill_blank",
  "content": "Câu 33. Một cấp số cộng tăng có $5$ số hạng, tổng các số hạng bằng $15$, tổng các bình phương của $5$ số hạng này bằng $85$. Tổng $u_1+d$ bằng bao nhiêu?",
  "correctAnswer": "1",
  "explanation": "Năm số hạng là $3-2d,3-d,3,3+d,3+2d$ (số hạng giữa bằng $15:5=3$). Tổng bình phương $45+10d^2=85$ nên $d=2$ (cấp số tăng), $u_1=-1$. Vậy $u_1+d=1$."
 },
 {
  "id": 6834,
  "type": "multiple_choice",
  "content": "Câu 34. Có bao nhiêu giá trị nguyên dương của $x\\le10$ thỏa mãn $(x-5)\\sqrt{x^2-3x+2}\\ge0$?",
  "options": [
   "A. $7$.",
   "B. $8$.",
   "C. $6$.",
   "D. $5$."
  ],
  "correctAnswer": "B",
  "explanation": "Điều kiện $x\\le1$ hoặc $x\\ge2$. Với $x$ nguyên dương $\\le10$: $x=1,2$ làm căn bằng $0$; $x=3,4$ không thỏa; $x=5$ làm thừa số đầu bằng $0$; $x=6,7,8,9,10$ thỏa. Tổng cộng $8$ giá trị."
 },
 {
  "id": 6835,
  "type": "fill_blank",
  "content": "Câu 35. Cho hàm số $f(x)$ có bảng biến thiên: $f$ giảm từ $+\\infty$ xuống cực tiểu $f(-1)=-1$, tăng lên cực đại $f(0)=1$, giảm xuống cực tiểu $f(1)=-1$, rồi tăng lên $+\\infty$. Phương trình $f'\\left[f(x)\\right]=0$ có bao nhiêu nghiệm?",
  "correctAnswer": "9",
  "explanation": "$f'(t)=0$ khi $t\\in\\{-1;0;1\\}$. Từ bảng biến thiên: $f(x)=-1$ có $2$ nghiệm, $f(x)=0$ có $4$ nghiệm, $f(x)=1$ có $3$ nghiệm. Tổng cộng $9$ nghiệm."
 },
 {
  "id": 6836,
  "type": "multiple_choice",
  "content": "Câu 36. Cho hai hình bình hành $ABCD$, $ABEF$ không cùng nằm trong một mặt phẳng. Gọi $G$, $K$ lần lượt là trọng tâm các tam giác $ABC$, $ABE$. Nếu $GK=9$ cm thì độ dài đoạn $DF$ bằng",
  "options": [
   "A. $18$ cm.",
   "B. $26$ cm.",
   "C. $36$ cm.",
   "D. $27$ cm."
  ],
  "correctAnswer": "D",
  "explanation": "Đặt $A$ làm gốc, $\\overrightarrow{AB}=\\vec b$, $\\overrightarrow{AC}=\\vec c$, $\\overrightarrow{AE}=\\vec e$. Khi đó $\\overrightarrow{GK}=\\dfrac{\\vec e-\\vec c}{3}$ còn $\\overrightarrow{DF}=\\vec e-\\vec c$ nên $DF=3GK=27$ cm."
 },
 {
  "id": 6837,
  "type": "fill_blank",
  "content": "Câu 37. Cho hình chóp $SABC$ có $SA=12$, $SB=13$, $SC=16$. Gọi $M,N,P$ lần lượt là trung điểm các cạnh $AB,BC,CA$ thỏa mãn $SM=NP$, $SN=MP$, $SP=MN$. Thể tích khối tứ diện $SMNP$ bằng bao nhiêu?",
  "correctAnswer": "104",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"66,42 50,202 238,208\" fill=\"rgba(37,99,235,.07)\"/><polygon points=\"144,205 264,158 170,155\" fill=\"rgba(217,119,6,.13)\" stroke=\"#d97706\" stroke-width=\"2\"/><line x1=\"50\" y1=\"202\" x2=\"290\" y2=\"108\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"50\" y1=\"202\" x2=\"238\" y2=\"208\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"238\" y1=\"208\" x2=\"290\" y2=\"108\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"66\" y1=\"42\" x2=\"50\" y2=\"202\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"66\" y1=\"42\" x2=\"238\" y2=\"208\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"66\" y1=\"42\" x2=\"290\" y2=\"108\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"66\" y1=\"42\" x2=\"144\" y2=\"205\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"66\" y1=\"42\" x2=\"264\" y2=\"158\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"66\" y1=\"42\" x2=\"170\" y2=\"155\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"144\" y1=\"205\" x2=\"264\" y2=\"158\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"264\" y1=\"158\" x2=\"170\" y2=\"155\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"170\" y1=\"155\" x2=\"144\" y2=\"205\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"97.19139191439406\" y1=\"197.5030533489863\" x2=\"96.80860808560594\" y2=\"209.4969466510137\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"191.19139191439405\" y1=\"200.5030533489863\" x2=\"190.80860808560595\" y2=\"212.4969466510137\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"245.67669919259242\" y1=\"180.23188358014806\" x2=\"256.3233008074076\" y2=\"185.76811641985194\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"271.6766991925924\" y1=\"130.23188358014806\" x2=\"282.3233008074076\" y2=\"135.76811641985194\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"232.1881513893007\" y1=\"137.08676950459756\" x2=\"227.8118486106993\" y2=\"125.91323049540243\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"112.18815138930071\" y1=\"184.08676950459756\" x2=\"107.81184861069929\" y2=\"172.91323049540244\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M67.3,55 L80.3,56.3 L79,43.3\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\"/><path d=\"M79,43.3 L91.09,38.62 L78.09,37.32\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\"/><circle cx=\"66\" cy=\"42\" r=\"3.2\" fill=\"#d97706\"/><text x=\"49\" y=\"38\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">S</text><circle cx=\"50\" cy=\"202\" r=\"3.2\" fill=\"#d97706\"/><text x=\"33\" y=\"218\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><circle cx=\"238\" cy=\"208\" r=\"3.2\" fill=\"#d97706\"/><text x=\"245\" y=\"224\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><circle cx=\"290\" cy=\"108\" r=\"3.2\" fill=\"#d97706\"/><text x=\"298\" y=\"113\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text><circle cx=\"144\" cy=\"205\" r=\"3.2\" fill=\"#d97706\"/><text x=\"139\" y=\"225\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">M</text><circle cx=\"264\" cy=\"158\" r=\"3.2\" fill=\"#d97706\"/><text x=\"272\" y=\"162\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">N</text><circle cx=\"170\" cy=\"155\" r=\"3.2\" fill=\"#d97706\"/><text x=\"154\" y=\"149\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">P</text><text x=\"18\" y=\"128\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">SA = 12</text><text x=\"128\" y=\"112\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">SB = 13</text><text x=\"196\" y=\"62\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">SC = 16</text><text x=\"196\" y=\"232\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\">SA ⊥ SB ⊥ SC</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: SA, SB, SC đôi một vuông góc; M, N, P là trung điểm, tứ diện SMNP tô cam có thể tích 1/4 SABC.</div></div>$NP=\\dfrac{AB}{2}$ nên $SM=\\dfrac{AB}{2}$, tức tam giác $SAB$ vuông tại $S$; tương tự $SB\\perp SC$, $SC\\perp SA$. Thể tích $SABC$ bằng $\\dfrac{12\\cdot13\\cdot16}{6}=416$. Tứ diện $SMNP$ có thể tích bằng $\\dfrac14$ thể tích $SABC$ (định thức các vectơ trung điểm), tức $104$."
 },
 {
  "id": 6838,
  "type": "multiple_choice",
  "content": "Câu 38. Cho hàm số $f(x)$ thỏa mãn $f'(x)=3(x+3)(x-3)$ và $f(1)=5$. Tìm $f(x)$.",
  "options": [
   "A. $f(x)=x^3-27x$.",
   "B. $f(x)=\\dfrac13x^3-9x+31$.",
   "C. $f(x)=x^3-27x+31$.",
   "D. $f(x)=3x^3-27x$."
  ],
  "correctAnswer": "C",
  "explanation": "$f'(x)=3x^2-27$ nên $f(x)=x^3-27x+C$. $f(1)=5$ cho $1-27+C=5$, tức $C=31$."
 },
 {
  "id": 6839,
  "type": "fill_blank",
  "content": "Câu 39. Cho hàm số $f(x)$ thỏa mãn $\\left(f'(x)\\right)^2+f(x)f''(x)=15x^4+12x$ với mọi $x\\in\\mathbb{R}$ và $f(0)=f'(0)=1$. Tính $f^2(1)$.",
  "correctAnswer": "8",
  "explanation": "Vế trái là $\\left(f(x)f'(x)\\right)'$ nên $f(x)f'(x)=3x^5+6x^2+C$; tại $x=0$ được $C=1$. Do đó $\\left(f^2(x)\\right)'=6x^5+12x^2+2$, tích phân cho $f^2(x)=x^6+4x^3+2x+1$. Vậy $f^2(1)=8$."
 },
 {
  "id": 6840,
  "type": "fill_blank",
  "content": "Câu 40. Gọi $(H)$ là hình phẳng được giới hạn bởi các đường $y=x^2$ ($x\\ge0$), $y=10-3x$, $y=1$. Gọi $V$ là thể tích khối tròn xoay khi quay $(H)$ quanh trục $Ox$. Giá trị của biểu thức $Q=\\dfrac{5V}{\\pi}$ bằng bao nhiêu?",
  "correctAnswer": "56",
  "explanation": "Các giao điểm là $(1;1)$, $(2;4)$, $(3;1)$. $V=\\pi\\int_1^2(x^4-1)dx+\\pi\\int_2^3\\left[(10-3x)^2-1\\right]dx=\\pi\\left(\\dfrac{26}{5}+6\\right)=\\dfrac{56\\pi}{5}$. Vậy $Q=56$."
 },
 {
  "id": 6841,
  "type": "multiple_choice",
  "content": "Câu 41. Cho hàm số $y=\\dfrac{x-m^2}{x+1}$ ($m$ là tham số $\\ne0$) có đồ thị là $(C)$. Gọi $S$ là diện tích hình phẳng giới hạn bởi đồ thị $(C)$ và hai trục tọa độ. Có bao nhiêu giá trị thực của $m$ để $S=1$?",
  "options": [
   "A. $1$.",
   "B. $2$.",
   "C. $5$.",
   "D. Vô số."
  ],
  "correctAnswer": "B",
  "explanation": "Đặt $a=m^2&gt;0$. Đồ thị cắt hai trục tại $(a;0)$ và $(0;-a)$ nên $S=\\int_0^a\\dfrac{a-x}{x+1}dx=(a+1)\\ln(a+1)-a$. Hàm này tăng nghiêm ngặt theo $a$ nên $S=1$ cho duy nhất một $a&gt;0$, tức hai giá trị $m=\\pm\\sqrt a$."
 },
 {
  "id": 6842,
  "type": "fill_blank",
  "content": "Câu 42. Cho hàm số $y=f(x)$ liên tục trên $[-3;4]$ có đồ thị của $y=f'(x)$ như hình vẽ: $f'(-3)=2$, đồ thị đi xuống đạt cực tiểu $f'(-1)=-4$, đi lên qua $f'(1)=-2$ tới cực đại khoảng $-1$ rồi đi xuống qua $f'(3)=-4$, $f'(4)=-6$. Hàm số $g(x)=2f(x)+(x+1)^2-3+2m$ xác định trên $[-3;4]$. Khi đó, $g(x)$ đạt giá trị lớn nhất trên đoạn $[1;4]$ tại giá trị nào của $x$?",
  "correctAnswer": "3",
  "explanation": "$g'(x)=2f'(x)+2(x+1)=2\\left[f'(x)+x+1\\right]$. Trên $[1;4]$, từ đồ thị $f'(x)&gt;-(x+1)$ khi $1&lt;x&lt;3$ và $f'(x)&lt;-(x+1)$ khi $3&lt;x&lt;4$ (bằng nhau tại $x=1$ và $x=3$). Vậy $g$ tăng rồi giảm, đạt giá trị lớn nhất tại $x=3$."
 },
 {
  "id": 6843,
  "type": "multiple_choice",
  "content": "Câu 43. Trong mặt phẳng $Oxy$, cho các điểm $A(1;-3)$, $B(2;4)$, $C(-2;1)$. Gọi $M$ là điểm di động trên trục $Ox$. Giá trị nhỏ nhất của $\\left|\\overrightarrow{MA}-2\\overrightarrow{MB}+2\\overrightarrow{MC}\\right|$ bằng",
  "options": [
   "A. $9$.",
   "B. $7$.",
   "C. $8$.",
   "D. $16$."
  ],
  "correctAnswer": "A",
  "explanation": "Đặt $M(x;0)$. $\\overrightarrow{MA}-2\\overrightarrow{MB}+2\\overrightarrow{MC}=(-7-x;-9)$ nên độ dài bằng $\\sqrt{(x+7)^2+81}\\ge9$, nhỏ nhất bằng $9$ khi $x=-7$."
 },
 {
  "id": 6844,
  "type": "multiple_choice",
  "content": "Câu 44. Cho các hàm số bậc ba $f(x)=x^3-3x^2+(m-2)x+6$ và $g(x)=ax^3+bx^2+cx+d$. Đồ thị của $g(x)$ đi lên, đạt cực đại tại $x=1$, đi xuống cắt trục hoành tại $x=3$, đạt cực tiểu giữa $3$ và $4$, cắt trục hoành tại $x=4$ rồi đi lên; miền $P$ là miền giới hạn bởi đồ thị $g$ và trục hoành phía trên trục hoành (tới $x=3$), miền $Q$ là miền phía dưới trục hoành từ $x=3$ đến $x=4$. Hàm số $g(x)\\ge0$ trên khoảng nào dưới đây?",
  "options": [
   "A. $(-1;3)$.",
   "B. $(1;4)$.",
   "C. $(0;1)$.",
   "D. $(-\\infty;+\\infty)$."
  ],
  "correctAnswer": "C",
  "explanation": "Từ đồ thị, $g(x)&gt;0$ trên khoảng từ nghiệm âm tới $x=3$, đặc biệt trên $(0;1)$; các khoảng còn lại đều chứa điểm mà $g(x)&lt;0$."
 },
 {
  "id": 6845,
  "type": "multiple_choice",
  "content": "Câu 45. Cho các hàm số bậc ba $f(x)=x^3-3x^2+(m-2)x+6$ và $g(x)=ax^3+bx^2+cx+d$. Đồ thị của $g(x)$ đi lên, đạt cực đại tại $x=1$, đi xuống cắt trục hoành tại $x=3$, đạt cực tiểu giữa $3$ và $4$, cắt trục hoành tại $x=4$ rồi đi lên; miền $P$ là miền giới hạn bởi đồ thị $g$ và trục hoành phía trên trục hoành (tới $x=3$), miền $Q$ là miền phía dưới trục hoành từ $x=3$ đến $x=4$. Biết diện tích miền $P$ bằng $39$, diện tích miền $Q$ bằng $14$. Giá trị của $\\int_0^{\\pi/2}\\cos x\\cdot g(5\\sin x-1)\\,dx$ bằng",
  "options": [
   "A. $\\dfrac72$.",
   "B. $4$.",
   "C. $5$.",
   "D. $6$."
  ],
  "correctAnswer": "C",
  "explanation": "Đặt $t=5\\sin x-1$ thì $dt=5\\cos x\\,dx$, tích phân bằng $\\dfrac15\\int_{-1}^{4}g(t)\\,dt$. Tích phân có dấu bằng diện tích $P$ trừ diện tích $Q$: $\\dfrac{39-14}{5}=5$."
 },
 {
  "id": 6846,
  "type": "multiple_choice",
  "content": "Câu 46. Cho các hàm số bậc ba $f(x)=x^3-3x^2+(m-2)x+6$ và $g(x)=ax^3+bx^2+cx+d$. Đồ thị của $g(x)$ đi lên, đạt cực đại tại $x=1$, đi xuống cắt trục hoành tại $x=3$, đạt cực tiểu giữa $3$ và $4$, cắt trục hoành tại $x=4$ rồi đi lên; miền $P$ là miền giới hạn bởi đồ thị $g$ và trục hoành phía trên trục hoành (tới $x=3$), miền $Q$ là miền phía dưới trục hoành từ $x=3$ đến $x=4$. Để đồ thị hàm số $f(x)$ cắt đường thẳng $y=5$ tại $3$ điểm phân biệt có hoành độ lập thành cấp số cộng thì $m$ thuộc khoảng nào dưới đây?",
  "options": [
   "A. $(-\\infty,-1)$.",
   "B. $(-1;2)$.",
   "C. $(2;3)$.",
   "D. $\\left(\\dfrac32;5\\right)$."
  ],
  "correctAnswer": "D",
  "explanation": "Phương trình hoành độ giao điểm $x^3-3x^2+(m-2)x+1=0$ có ba nghiệm phân biệt lập thành cấp số cộng; tổng ba nghiệm bằng $3$ nên nghiệm giữa bằng $1$. Thay $x=1$ được $m=3$ (khi đó ba nghiệm là $1-\\sqrt2,1,1+\\sqrt2$). Vậy $m=3\\in\\left(\\dfrac32;5\\right)$."
 },
 {
  "id": 6847,
  "type": "multiple_choice",
  "content": "Câu 47. Cho đường thẳng $d:\\dfrac{x+2}{1}=\\dfrac{y}{-1}=\\dfrac{z-2}{1}$ và mặt phẳng $(P):x-3y+2z+4=0$. Mặt phẳng $(Q)$ đi qua giao điểm của $d$ và $(P)$ có phương trình $x+ay+bz+c=0$. Biết $(Q)$ vuông góc với $d$. Tổng $a+b+c$ bằng bao nhiêu?",
  "options": [
   "A. $-2$.",
   "B. $2$.",
   "C. $0$.",
   "D. $3$."
  ],
  "correctAnswer": "D",
  "explanation": "Điểm trên $d$ là $(-2+t;-t;2+t)$; thay vào $(P)$ được $6t+6=0$, giao điểm $(-3;1;1)$. $(Q)\\perp d$ nên vectơ pháp tuyến song song $(1;-1;1)$: $(Q):x-y+z+c=0$, qua giao điểm cho $c=3$. Vậy $a+b+c=-1+1+3=3$."
 },
 {
  "id": 6848,
  "type": "multiple_choice",
  "content": "Câu 48. Nhân dịp ngày thành lập Đoàn 26/3, tổ I có $13$ em gồm $8$ nam và $5$ nữ đi cắm trại gồm $3$ chiếc trại $A$, $B$, $C$. Ban đầu các em đứng tất cả ở trại $A$. Chị phụ trách điều ngẫu nhiên $3$ em sang trại $C$, $4$ em sang trại $B$, sau đó chị lại điều ngẫu nhiên $3$ em từ trại $B$ sang trại $C$. Xác suất để có đúng $4$ bạn nam được điều động sang trại $C$ bằng bao nhiêu? (Kết quả làm tròn đến hàng phần nghìn)",
  "options": [
   "A. $0{,}503$.",
   "B. $0{,}408$.",
   "C. $0{,}508$.",
   "D. $0{,}429$."
  ],
  "correctAnswer": "B",
  "explanation": "Cuối cùng trại $C$ có $6$ em và mọi tập $6$ em đều đồng khả năng. Xác suất đúng $4$ nam là $\\dfrac{\\binom84\\binom52}{\\binom{13}{6}}=\\dfrac{700}{1716}\\approx0{,}408$."
 },
 {
  "id": 6849,
  "type": "multiple_choice",
  "content": "Câu 49. Trong đợt thi đấu bóng bàn có $16$ vận động viên gồm $3$ hạng: hạng $A$ có $5$ VĐV, hạng $B$ có $7$ VĐV, hạng $C$ có $4$ VĐV. Minh là VĐV hạng $B$. Xác suất để Minh thắng VĐV hạng $A$ là $0{,}2$, thua là $0{,}5$. Xác suất để Minh thắng VĐV hạng $B$ là $0{,}4$, thua là $0{,}4$. Xác suất để Minh thắng VĐV hạng $C$ là $0{,}6$, thua là $0{,}2$. Ban tổ chức cho bốc thăm ván đấu đầu tiên. Xác suất Minh hòa ván đấu này là bao nhiêu, biết rằng Minh có thể đấu với VĐV bất kỳ?",
  "options": [
   "A. $\\dfrac{7}{30}$.",
   "B. $\\dfrac{7}{31}$.",
   "C. $\\dfrac15$.",
   "D. $\\dfrac{8}{31}$."
  ],
  "correctAnswer": "A",
  "explanation": "Đối thủ là một trong $15$ VĐV còn lại: $5$ hạng $A$ (hòa $0{,}3$), $6$ hạng $B$ khác (hòa $0{,}2$), $4$ hạng $C$ (hòa $0{,}2$). Xác suất hòa bằng $\\dfrac{5\\cdot0{,}3+6\\cdot0{,}2+4\\cdot0{,}2}{15}=\\dfrac{7}{30}$."
 },
 {
  "id": 6850,
  "type": "multiple_choice",
  "content": "Câu 50. Lớp $12$ có $2$ tổ I và II. Tổ I có $12$ bạn nam, $13$ bạn nữ. Tổ II có $14$ bạn nam, $11$ bạn nữ. Tung một con xúc xắc, nếu xuất hiện mặt là số nguyên tố $\\ne2$ thì chọn tổ I, ngược lại ta chọn tổ II. Từ tổ được chọn chọn ngẫu nhiên một bạn. Giả sử bạn được chọn là nam. Xác suất bạn đó thuộc tổ II là",
  "options": [
   "A. $0{,}68$.",
   "B. $0{,}79$.",
   "C. $0{,}70$.",
   "D. $0{,}62$."
  ],
  "correctAnswer": "C",
  "explanation": "Mặt nguyên tố khác $2$ là $3,5$ nên $P(\\text{tổ I})=\\dfrac13$, $P(\\text{tổ II})=\\dfrac23$. Theo Bayes, xác suất thuộc tổ II khi bạn được chọn là nam bằng $\\dfrac{\\frac23\\cdot\\frac{14}{25}}{\\frac23\\cdot\\frac{14}{25}+\\frac13\\cdot\\frac{12}{25}}=\\dfrac{28}{40}=0{,}70$."
 }
];
