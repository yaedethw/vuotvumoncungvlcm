// Câu hỏi của đề tsa_toan_19
(window.allExamsData = window.allExamsData || {})["tsa_toan_19"] = [
 {
  "id": 1,
  "content": "Cho cấp số cộng $(u_n)$ có $u_4=-12$, $u_{14}=18$. Công sai của cấp số cộng đó là",
  "explanation": "$u_{14}-u_4=(14-4)d$ nên $18-(-12)=10d$, suy ra $d=3$.\nChọn B.",
  "type": "multiple_choice",
  "options": [
   "A. $d=\\dfrac13$.",
   "B. $d=3$.",
   "C. $d=\\dfrac53$.",
   "D. $d=\\dfrac35$."
  ],
  "correctAnswer": "B"
 },
 {
  "id": 2,
  "content": "Trong không gian $Oxyz$, cho $\\vec a=(2;1;-2)$ và $\\vec b=(0;\\sqrt2;-\\sqrt2)$. Số đo góc giữa hai vectơ $\\vec a$ và $\\vec b$ bằng",
  "explanation": "$\\vec a\\cdot\\vec b=2\\cdot0+1\\cdot\\sqrt2+(-2)(-\\sqrt2)=3\\sqrt2$; $|\\vec a|=\\sqrt{4+1+4}=3$, $|\\vec b|=\\sqrt{0+2+2}=2$.\n$\\cos(\\vec a,\\vec b)=\\dfrac{3\\sqrt2}{3\\cdot2}=\\dfrac{\\sqrt2}{2}$ nên góc bằng $45^\\circ$.\nChọn D.",
  "type": "multiple_choice",
  "options": [
   "A. $60^\\circ$.",
   "B. $90^\\circ$.",
   "C. $30^\\circ$.",
   "D. $45^\\circ$."
  ],
  "correctAnswer": "D"
 },
 {
  "id": 3,
  "content": "Cho hàm số $y=f(x)$ có bảng biến thiên như hình vẽ:<br><img src='file/tsa19-cau03.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Số nghiệm của phương trình $2f(x)-5=0$ là",
  "explanation": "Phương trình tương đương $f(x)=\\dfrac52$. Từ bảng biến thiên, $f$ đạt cực đại $2$ tại $x=0$ và cực tiểu $1$ tại $x=\\pm1$.\nĐường thẳng $y=\\dfrac52>2$ cắt nhánh $(-\\infty;-1)$ (đi từ $+\\infty$ xuống $1$) một lần và nhánh $(1;+\\infty)$ (đi từ $1$ lên $+\\infty$) một lần; hai nhánh giữa chỉ nhận giá trị trong $[1;2]$ nên không cắt.\nVậy phương trình có $2$ nghiệm. Chọn A.",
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
  "id": 4,
  "content": "Cho tam giác $ABC$ có độ dài cạnh $AB=8$ cm, $AC=18$ cm và có diện tích $S=64$ cm$^2$. Khi đó, giá trị $\\sin A$ là",
  "explanation": "$S=\\dfrac12\\cdot AB\\cdot AC\\cdot\\sin A=\\dfrac12\\cdot8\\cdot18\\sin A=72\\sin A$.\n$72\\sin A=64$ nên $\\sin A=\\dfrac{64}{72}=\\dfrac89$.\nChọn A.",
  "type": "multiple_choice",
  "options": [
   "A. $\\dfrac89$.",
   "B. $\\dfrac45$.",
   "C. $\\dfrac49$.",
   "D. $\\dfrac{\\sqrt3}{2}$."
  ],
  "correctAnswer": "A"
 },
 {
  "id": 5,
  "content": "Trong không gian $Oxyz$, cho mặt phẳng $(\\alpha):2x-3y-z+5=0$. Phương trình nào sau đây là phương trình đường thẳng song song với $(\\alpha)$?",
  "explanation": "$(\\alpha)$ có vectơ pháp tuyến $\\vec n=(2;-3;-1)$. Đường thẳng song song với $(\\alpha)$ phải có vectơ chỉ phương vuông góc với $\\vec n$ và không nằm trong $(\\alpha)$.\nA, D: vectơ chỉ phương $(-2;3;1)$ có tích vô hướng với $\\vec n$ bằng $-4-9-1=-14\\ne0$, loại.\nB, C: vectơ chỉ phương $(-1;-1;1)$ có tích vô hướng $ -2+3-1=0$. Điểm $(-1;-1;0)$ của B thay vào $(\\alpha)$ được $-2+3+5=6\\ne0$ nên B song song với $(\\alpha)$; điểm $(-1;1;0)$ của C cho $-2-3+5=0$ nên C nằm trong $(\\alpha)$.\nChọn B.",
  "type": "multiple_choice",
  "options": [
   "A. $\\dfrac{x+1}{-2}=\\dfrac{y+1}{3}=\\dfrac{z}{1}$.",
   "B. $\\dfrac{x+1}{-1}=\\dfrac{y+1}{-1}=\\dfrac{z}{1}$.",
   "C. $\\dfrac{x+1}{-1}=\\dfrac{y-1}{-1}=\\dfrac{z}{1}$.",
   "D. $\\dfrac{x+1}{-2}=\\dfrac{y-1}{3}=\\dfrac{z}{1}$."
  ],
  "correctAnswer": "B"
 },
 {
  "id": 6,
  "content": "Tìm nguyên hàm của hàm số $f(x)=5^x\\cdot 7^x$.",
  "explanation": "$f(x)=5^x\\cdot7^x=35^x$. Nguyên hàm của $a^x$ ($a>0$, $a\\ne1$) là $\\dfrac{a^x}{\\ln a}+C$.\nVậy $\\int f(x)\\,dx=\\dfrac{35^x}{\\ln35}+C$. Chọn B.",
  "type": "multiple_choice",
  "options": [
   "A. $\\int f(x)\\,dx=\\dfrac{35^{x+1}}{x+1}+C$.",
   "B. $\\int f(x)\\,dx=\\dfrac{35^x}{\\ln 35}+C$.",
   "C. $\\int f(x)\\,dx=35^{x+1}+C$.",
   "D. $\\int f(x)\\,dx=35^x\\ln 35+C$."
  ],
  "correctAnswer": "B"
 },
 {
  "id": 7,
  "content": "Trong không gian $Oxyz$, cho mặt cầu $(S):x^2+y^2+z^2=16$ cắt mặt phẳng $(Oxy)$ theo giao tuyến là đường tròn $(C)$. Một hình nón có đỉnh $I(0;0;3)$ và đáy là hình tròn $(C)$ có đường sinh bằng bao nhiêu?",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><ellipse cx=\"160\" cy=\"172\" rx=\"108\" ry=\"27\" fill=\"rgba(37,99,235,.08)\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><text x=\"168\" y=\"112\" font-size=\"14\" fill=\"#0f172a\">3</text><text x=\"100\" y=\"164\" font-size=\"14\" fill=\"#0f172a\">4</text><text x=\"92\" y=\"100\" font-size=\"14\" font-weight=\"700\" fill=\"#d97706\">ℓ</text><line x1=\"160\" y1=\"42\" x2=\"52\" y2=\"172\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"160\" y1=\"42\" x2=\"268\" y2=\"172\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"160\" y1=\"42\" x2=\"160\" y2=\"172\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"160\" y1=\"172\" x2=\"52\" y2=\"172\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><circle cx=\"160\" cy=\"42\" r=\"3.2\" fill=\"#d97706\"/><text x=\"156\" y=\"34\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">I</text><circle cx=\"160\" cy=\"172\" r=\"3.2\" fill=\"#d97706\"/><text x=\"167\" y=\"188\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">O</text><circle cx=\"52\" cy=\"172\" r=\"3.2\" fill=\"#d97706\"/><text x=\"36\" y=\"178\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><circle cx=\"268\" cy=\"172\" r=\"3.2\" fill=\"#d97706\"/><text x=\"276\" y=\"178\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text></svg></div>Mặt cầu $(S)$ có tâm $O$ và bán kính $R=4$. Giao tuyến với $(Oxy)$ là đường tròn tâm $O$ bán kính $r=4$.\nHình nón có đỉnh $I(0;0;3)$, đáy là hình tròn đó nên chiều cao $h=IO=3$. Đường sinh $\\ell$ thỏa $\\ell^2=r^2+h^2=16+9=25$, tức $\\ell=5$.\nChọn A.",
  "type": "multiple_choice",
  "options": [
   "A. 5.",
   "B. $\\sqrt7$.",
   "C. 4.",
   "D. 3."
  ],
  "correctAnswer": "A"
 },
 {
  "id": 8,
  "content": "Tiếp tuyến đồ thị hàm số $y=x^3-3x^2+1$ tại điểm $A(3;1)$ là đường thẳng",
  "explanation": "$y'=3x^2-6x$ nên hệ số góc tiếp tuyến tại $A(3;1)$ là $y'(3)=27-18=9$.\nPhương trình tiếp tuyến: $y-1=9(x-3)$, tức $y=9x-26$.\nChọn A.",
  "type": "multiple_choice",
  "options": [
   "A. $y=9x-26$.",
   "B. $y=-9x-26$.",
   "C. $y=-9x-3$.",
   "D. $y=9x-2$."
  ],
  "correctAnswer": "A"
 },
 {
  "id": 9,
  "content": "Cho hàm số $y=f(x)$ xác định trên đoạn $[-\\sqrt3;\\sqrt5]$ và có bảng biến thiên như hình vẽ<br><img src='file/tsa19-cau09.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Xét tính đúng/sai của các mệnh đề sau.",
  "explanation": "Từ bảng biến thiên, $f$ đạt cực đại $2$ tại $x=-1$ và cực tiểu $-2$ tại $x=1$.\na) Sai: giá trị cực tiểu là $-2$, không phải $1$.\nb) Đúng: trên $[-\\sqrt3;\\sqrt5)$ giá trị nhỏ nhất là $-2$, đạt tại $x=1$ (các giá trị còn lại đều lớn hơn $-2$).\nVậy a) Sai, b) Đúng.",
  "type": "true_false",
  "options": [],
  "propositions": [
   "Giá trị cực tiểu của hàm số là $1$.",
   "Ta có $\\min\\limits_{[-\\sqrt3;\\sqrt5)}y=-2$."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "true"
  }
 },
 {
  "id": 10,
  "content": "Chu kì của hàm số $y=\\sin\\left(\\dfrac25x\\right)\\cdot\\cos\\left(\\dfrac25x\\right)$ là $T=\\dfrac{a\\pi}{b}$, với $a,b$ là các số nguyên tố. Giá trị của biểu thức $a+b$ bằng ...........",
  "explanation": "$y=\\sin\\dfrac{2x}{5}\\cos\\dfrac{2x}{5}=\\dfrac12\\sin\\dfrac{4x}{5}$.\nChu kì $T=\\dfrac{2\\pi}{4/5}=\\dfrac{5\\pi}{2}$, nên $a=5$, $b=2$ (đều là số nguyên tố) và $a+b=7$.\nĐáp án điền: 7.",
  "type": "fill_blank",
  "options": [],
  "correctAnswer": "7"
 },
 {
  "id": 11,
  "content": "Cho hình lăng trụ đứng $ABCD.A'B'C'D'$ có đáy $ABCD$ là hình chữ nhật, $AB=a$, $AD=a\\sqrt2$, $AB'=a\\sqrt5$. Thể tích khối lăng trụ đã cho là",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"58,202 178,202 178,92 58,92\" fill=\"rgba(217,119,6,.14)\" stroke=\"none\"/><polygon points=\"58,202 178,202 240,156 120,156\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\"/><text x=\"104\" y=\"220\" font-size=\"14\" fill=\"#0f172a\">a</text><text x=\"66\" y=\"172\" font-size=\"14\" fill=\"#0f172a\">a√2</text><text x=\"186\" y=\"150\" font-size=\"14\" font-weight=\"700\" fill=\"#d97706\">2a</text><line x1=\"58\" y1=\"202\" x2=\"178\" y2=\"202\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"178\" y1=\"202\" x2=\"240\" y2=\"156\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"240\" y1=\"156\" x2=\"120\" y2=\"156\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"120\" y1=\"156\" x2=\"58\" y2=\"202\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"58\" y1=\"92\" x2=\"178\" y2=\"92\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"178\" y1=\"92\" x2=\"240\" y2=\"46\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"240\" y1=\"46\" x2=\"120\" y2=\"46\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"120\" y1=\"46\" x2=\"58\" y2=\"92\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"58\" y1=\"202\" x2=\"58\" y2=\"92\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"178\" y1=\"202\" x2=\"178\" y2=\"92\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"240\" y1=\"156\" x2=\"240\" y2=\"46\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"120\" y1=\"156\" x2=\"120\" y2=\"46\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"58\" y1=\"202\" x2=\"178\" y2=\"92\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><circle cx=\"58\" cy=\"202\" r=\"3.2\" fill=\"#d97706\"/><text x=\"42\" y=\"210\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><circle cx=\"178\" cy=\"202\" r=\"3.2\" fill=\"#d97706\"/><text x=\"184\" y=\"216\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><circle cx=\"240\" cy=\"156\" r=\"3.2\" fill=\"#d97706\"/><text x=\"248\" y=\"164\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text><circle cx=\"120\" cy=\"156\" r=\"3.2\" fill=\"#d97706\"/><text x=\"116\" y=\"174\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">D</text><circle cx=\"58\" cy=\"92\" r=\"3.2\" fill=\"#d97706\"/><text x=\"40\" y=\"88\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A′</text><circle cx=\"178\" cy=\"92\" r=\"3.2\" fill=\"#d97706\"/><text x=\"184\" y=\"86\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B′</text><circle cx=\"240\" cy=\"46\" r=\"3.2\" fill=\"#d97706\"/><text x=\"248\" y=\"44\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C′</text><circle cx=\"120\" cy=\"46\" r=\"3.2\" fill=\"#d97706\"/><text x=\"114\" y=\"38\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">D′</text></svg></div>Lăng trụ đứng nên $BB'\\perp(ABCD)$, đặc biệt $BB'\\perp AB$. Tam giác $ABB'$ vuông tại $B$:\n$BB'=\\sqrt{AB'^2-AB^2}=\\sqrt{5a^2-a^2}=2a$.\nDiện tích đáy $S_{ABCD}=AB\\cdot AD=a\\cdot a\\sqrt2=a^2\\sqrt2$.\nThể tích $V=S_{ABCD}\\cdot BB'=a^2\\sqrt2\\cdot2a=2\\sqrt2\\,a^3$.\nChọn A.",
  "type": "multiple_choice",
  "options": [
   "A. $2a^3\\sqrt2$.",
   "B. $a^3\\sqrt2$.",
   "C. $\\dfrac{2a^3\\sqrt2}{3}$.",
   "D. $a^3\\sqrt{10}$."
  ],
  "correctAnswer": "A"
 },
 {
  "id": 12,
  "content": "Xếp $10$ người thành một hàng ngang từ trái sang phải. Hỏi có bao nhiêu cách xếp để hai anh $A$ và $B$ đứng không cạnh nhau?",
  "explanation": "Tổng số cách xếp $10$ người là $10!$. Đếm cách xếp mà $A$, $B$ đứng cạnh nhau: coi cặp $AB$ là một khối, có $2!$ cách xếp trong khối và $9!$ cách xếp khối này cùng $8$ người còn lại, tức $9!\\cdot2!$ cách.\nSố cách $A$, $B$ không cạnh nhau là $10!-9!\\cdot2!$.\nChọn B.",
  "type": "multiple_choice",
  "options": [
   "A. $10!-9!$.",
   "B. $10!-9!\\cdot2!$.",
   "C. $9!\\cdot2!$.",
   "D. $10!+9!\\cdot2!$."
  ],
  "correctAnswer": "B"
 },
 {
  "id": 13,
  "type": "drag_drop",
  "content": "Trên đường tròn lượng giác, ta lấy điểm $M$ sao cho góc lượng giác $(OA;OM)$ có số đo $\\alpha+k2\\pi$ như hình bên.<br><img src='file/tsa19-cau13.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Khi đó, giá trị của $\\tan\\alpha$ là [1].",
  "choices": [
   "$-\\dfrac{\\sqrt{11}}{4}$",
   "$-\\dfrac{\\sqrt{11}}{\\sqrt5}$",
   "$-\\dfrac{\\sqrt5}{\\sqrt{11}}$",
   "$\\dfrac{\\sqrt5}{4}$"
  ],
  "correctAnswer": [
   "$-\\dfrac{\\sqrt{11}}{\\sqrt5}$"
  ],
  "explanation": "Điểm $M\\left(\\dfrac{\\sqrt5}{4};-\\dfrac{\\sqrt{11}}{4}\\right)$ trên đường tròn lượng giác cho $\\cos\\alpha=\\dfrac{\\sqrt5}{4}$, $\\sin\\alpha=-\\dfrac{\\sqrt{11}}{4}$.\n$\\tan\\alpha=\\dfrac{\\sin\\alpha}{\\cos\\alpha}=\\dfrac{-\\sqrt{11}/4}{\\sqrt5/4}=-\\dfrac{\\sqrt{11}}{\\sqrt5}$.\nÔ kéo thả: $-\\dfrac{\\sqrt{11}}{\\sqrt5}$."
 },
 {
  "id": 14,
  "content": "Tứ giác có bốn góc trong tạo thành một cấp số nhân với công bội bằng $2$. Số đo góc nhỏ nhất của tứ giác là",
  "explanation": "Gọi góc nhỏ nhất là $x$ (độ); bốn góc là $x$, $2x$, $4x$, $8x$.\nTổng bốn góc trong của tứ giác bằng $360^\\circ$: $15x=360$ nên $x=24^\\circ$.\nChọn C.",
  "type": "multiple_choice",
  "options": [
   "A. $25^\\circ$.",
   "B. $21^\\circ$.",
   "C. $24^\\circ$.",
   "D. $23^\\circ$."
  ],
  "correctAnswer": "C"
 },
 {
  "id": 15,
  "content": "Cho dãy $\\{u_n\\}$ với $u_n=\\dfrac{n+a}{n}$, $a$ là số thực. Tìm một giá trị của $a$ để $\\{u_n\\}$ là dãy giảm.",
  "explanation": "$u_n=1+\\dfrac{a}{n}$ nên $u_{n+1}-u_n=\\dfrac{a}{n+1}-\\dfrac{a}{n}=-\\dfrac{a}{n(n+1)}$.\nDãy giảm khi hiệu này âm với mọi $n$, tức $a>0$. Trong các phương án chỉ $a=1$ thỏa mãn.\nChọn C.",
  "type": "multiple_choice",
  "options": [
   "A. 0.",
   "B. $-\\dfrac12$.",
   "C. 1.",
   "D. $-1$."
  ],
  "correctAnswer": "C"
 },
 {
  "id": 16,
  "content": "Số giá trị nguyên $x\\le 10$ là nghiệm của bất phương trình $\\left(\\dfrac13\\right)^{\\sqrt{x+2}}\\ge 3^{-x}$ bằng ...........",
  "explanation": "Điều kiện $x\\ge-2$. Bất phương trình tương đương $3^{-\\sqrt{x+2}}\\ge3^{-x}$, tức $-\\sqrt{x+2}\\ge-x$, hay $x\\ge\\sqrt{x+2}$.\nVế phải không âm nên $x\\ge0$; bình phương hai vế: $x^2\\ge x+2\\iff x\\ge2$ (kết hợp $x\\ge0$).\nSố nguyên $x\\le10$ thỏa mãn là $x=2,3,\\ldots,10$: có $9$ số.\nĐáp án điền: 9.",
  "type": "fill_blank",
  "options": [],
  "correctAnswer": "9"
 },
 {
  "id": 17,
  "content": "Tập xác định của hàm số $y=\\tan\\left(3x-\\dfrac{\\pi}{4}\\right)$ là",
  "explanation": "$\\tan u$ xác định khi $u\\ne\\dfrac{\\pi}{2}+k\\pi$ ($k\\in\\mathbb Z$).\n$3x-\\dfrac{\\pi}{4}\\ne\\dfrac{\\pi}{2}+k\\pi\\iff3x\\ne\\dfrac{3\\pi}{4}+k\\pi\\iff x\\ne\\dfrac{\\pi}{4}+\\dfrac{k\\pi}{3}$.\nVậy $\\mathcal D=\\mathbb R\\setminus\\left\\{\\dfrac{\\pi}{4}+\\dfrac{k\\pi}{3},k\\in\\mathbb Z\\right\\}$. Chọn B.",
  "type": "multiple_choice",
  "options": [
   "A. $\\mathcal D=\\mathbb R\\setminus\\left\\{\\dfrac{\\pi}{12}+k\\pi,k\\in\\mathbb Z\\right\\}$.",
   "B. $\\mathcal D=\\mathbb R\\setminus\\left\\{\\dfrac{\\pi}{4}+\\dfrac{k\\pi}{3},k\\in\\mathbb Z\\right\\}$.",
   "C. $\\mathcal D=\\mathbb R\\setminus\\left\\{\\dfrac{\\pi}{4}+\\dfrac{k2\\pi}{3},k\\in\\mathbb Z\\right\\}$.",
   "D. $\\mathcal D=\\mathbb R\\setminus\\left\\{\\dfrac{\\pi}{2}+k\\pi,k\\in\\mathbb Z\\right\\}$."
  ],
  "correctAnswer": "B"
 },
 {
  "id": 18,
  "content": "Cho giới hạn $L=\\lim\\left(\\sqrt{n^2+a^2n}-\\sqrt{n^2+(a+2)n+1}\\right)$. Xét tính đúng/sai của các mệnh đề sau.",
  "explanation": "Nhân liên hợp:\n$L=\\lim\\dfrac{(n^2+a^2n)-\\left(n^2+(a+2)n+1\\right)}{\\sqrt{n^2+a^2n}+\\sqrt{n^2+(a+2)n+1}}=\\lim\\dfrac{(a^2-a-2)n-1}{\\sqrt{n^2+a^2n}+\\sqrt{n^2+(a+2)n+1}}=\\dfrac{a^2-a-2}{2}$.\na) Đúng: $a=0$ cho $L=\\dfrac{-2}{2}=-1$.\nb) Đúng: $L=0\\iff a^2-a-2=0\\iff a=2$ hoặc $a=-1$, có $2$ giá trị.\nVậy a) Đúng, b) Đúng.",
  "type": "true_false",
  "options": [],
  "propositions": [
   "Nếu $a=0$ thì $L=-1$.",
   "Có $2$ giá trị của $a$ để $L=0$."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "true"
  }
 },
 {
  "id": 19,
  "content": "Trong mặt phẳng với hệ tọa độ $Oxy$, phần nửa mặt phẳng không tô đậm (kể cả bờ) trong hình vẽ dưới đây là biểu diễn hình học tập nghiệm của hệ bất phương trình nào?<br><img src='file/tsa19-cau19.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>",
  "explanation": "Ba đường bờ trong hình lần lượt là: đường qua $(0;1)$, $(1;0)$: $x+y=1$; đường qua $(-1;0)$, $(2;-1)$: $x+3y=-1$; đường còn lại qua $(2;0)$ với hệ số góc $\\dfrac13$: $x-3y=2$.\nPhần không tô đậm chứa điểm $(0;0)$ ở phía trong (gần gốc tọa độ) nên các bất phương trình phải đúng tại $(0;0)$: $x+y\\le1$, $x+3y\\ge-1$, $x-3y\\le2$.\nĐó là hệ ở phương án B. Chọn B.",
  "type": "multiple_choice",
  "options": [
   "A. $\\begin{cases}7x-7y\\le2\\\\-3x+3y\\ge2\\\\7x+3y\\ge4\\end{cases}$.",
   "B. $\\begin{cases}x-3y\\le2\\\\x+y\\le1\\\\x+3y\\ge-1\\end{cases}$.",
   "C. $\\begin{cases}2x+4y\\le4\\\\4x+5y\\le7\\\\4x+4y\\le7\\end{cases}$.",
   "D. $\\begin{cases}3x-5y\\ge1\\\\7x-y\\le5\\\\3x-y\\ge1\\end{cases}$."
  ],
  "correctAnswer": "B"
 },
 {
  "id": 20,
  "content": "Số giờ có ánh sáng mặt trời của một thành phố $X$ ở vĩ độ $40^\\circ$ bắc trong ngày thứ $t$ của một năm không nhuận được cho bởi hàm số $d(t)=3\\sin\\left(\\dfrac{\\pi}{182}(t-80)\\right)+12$, $t\\in\\mathbb Z$, $0\\lt t\\le365$. Vào ngày nào trong năm thì thành phố $X$ có nhiều giờ có ánh sáng mặt trời nhất?",
  "explanation": "$d(t)$ lớn nhất khi $\\sin\\left(\\dfrac{\\pi}{182}(t-80)\\right)=1$, tức $\\dfrac{\\pi}{182}(t-80)=\\dfrac{\\pi}{2}+2k\\pi$.\nSuy ra $t-80=91+364k$, $t=171+364k$. Với $0\\lt t\\le365$ chỉ có $t=171$.\nChọn A.",
  "type": "multiple_choice",
  "options": [
   "A. 171.",
   "B. 364.",
   "C. 193.",
   "D. 11."
  ],
  "correctAnswer": "A"
 },
 {
  "id": 21,
  "content": "Cho hình chóp đều $S.ABC$ có $ABC$ là tam giác đều cạnh $a$, cạnh bên $SA=\\dfrac{a\\sqrt{21}}{6}$. Gọi $G$ là trọng tâm của $\\triangle ABC$ và kẻ $AM\\perp BC$. Xét tính đúng/sai của các mệnh đề sau.",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"168,42 268,204 192,128\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\"/><polygon points=\"168,42 230,166 168,179\" fill=\"rgba(217,119,6,.14)\" stroke=\"none\"/><line x1=\"52\" y1=\"204\" x2=\"268\" y2=\"204\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"268\" y1=\"204\" x2=\"192\" y2=\"128\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"192\" y1=\"128\" x2=\"52\" y2=\"204\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"168\" y1=\"42\" x2=\"52\" y2=\"204\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"168\" y1=\"42\" x2=\"268\" y2=\"204\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"168\" y1=\"42\" x2=\"192\" y2=\"128\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"52\" y1=\"204\" x2=\"230\" y2=\"166\" stroke=\"#1e3a8a\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"168\" y1=\"42\" x2=\"230\" y2=\"166\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"168\" y1=\"42\" x2=\"168\" y2=\"179\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><circle cx=\"168\" cy=\"42\" r=\"3.2\" fill=\"#d97706\"/><text x=\"164\" y=\"34\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">S</text><circle cx=\"52\" cy=\"204\" r=\"3.2\" fill=\"#d97706\"/><text x=\"36\" y=\"212\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><circle cx=\"268\" cy=\"204\" r=\"3.2\" fill=\"#d97706\"/><text x=\"276\" y=\"212\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><circle cx=\"192\" cy=\"128\" r=\"3.2\" fill=\"#d97706\"/><text x=\"200\" y=\"124\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text><circle cx=\"230\" cy=\"166\" r=\"3.2\" fill=\"#d97706\"/><text x=\"238\" y=\"170\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">M</text><circle cx=\"168\" cy=\"179\" r=\"3.2\" fill=\"#d97706\"/><text x=\"150\" y=\"193\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">G</text></svg></div>a) Đúng: hình chóp đều nên hình chiếu của $S$ lên $(ABC)$ là tâm của tam giác đều $ABC$, chính là trọng tâm $G$; vậy $SG\\perp(ABC)$.\nb) Đúng: $M$ là trung điểm $BC$ nên $AM\\perp BC$; tam giác $SBC$ cân tại $S$ nên $SM\\perp BC$. Góc giữa $(SBC)$ và $(ABC)$ là góc giữa $SM$ và $AM$, tức $\\widehat{SMA}$.\nc) Đúng: $AM=\\dfrac{a\\sqrt3}{2}$, $GM=\\dfrac13AM=\\dfrac{a\\sqrt3}{6}$, $AG=\\dfrac{a\\sqrt3}{3}$. $SG=\\sqrt{SA^2-AG^2}=\\sqrt{\\dfrac{21a^2}{36}-\\dfrac{3a^2}{9}}=\\dfrac{a}{2}$.\n$\\tan\\widehat{SMG}=\\dfrac{SG}{GM}=\\dfrac{a/2}{a\\sqrt3/6}=\\sqrt3$ nên góc bằng $60^\\circ$.\nVậy a) Đúng, b) Đúng, c) Đúng.",
  "type": "true_false",
  "options": [],
  "propositions": [
   "Đường thẳng $SG$ vuông góc với mặt phẳng $(ABC)$.",
   "Góc giữa hai mặt phẳng $(SBC)$ và $(ABC)$ là $\\widehat{SMA}$.",
   "Giá trị góc $\\alpha$ giữa hai mặt phẳng $(SBC)$ và $(ABC)$ bằng $60^\\circ$."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "true",
   "2": "true"
  }
 },
 {
  "id": 22,
  "content": "Tìm tất cả các giá trị của tham số $a$ để hàm số $y=x^3+3\\sqrt3\\,ax$ có cực đại, cực tiểu và đường thẳng đi qua các điểm cực đại, cực tiểu của đồ thị hàm số đi qua gốc tọa độ.",
  "explanation": "$y'=3x^2+3\\sqrt3\\,a$. Hàm số có cực đại, cực tiểu khi $y'=0$ có hai nghiệm phân biệt, tức $a<0$.\nTại điểm cực trị, $x^3+3\\sqrt3\\,ax=\\dfrac{x}{3}(3x^2+3\\sqrt3\\,a)+2\\sqrt3\\,ax=2\\sqrt3\\,ax$, nên hai điểm cực trị nằm trên đường thẳng $y=2\\sqrt3\\,ax$, đường này luôn đi qua gốc tọa độ.\nVậy điều kiện là $a<0$. Chọn C.",
  "type": "multiple_choice",
  "options": [
   "A. $a>0$.",
   "B. $a<-1$.",
   "C. $a<0$.",
   "D. $-1\\lt a<0$."
  ],
  "correctAnswer": "C"
 },
 {
  "id": 23,
  "content": "Thầy Đức viết lên bảng $7$ chữ số như hình bên dưới.<br><table class='mx-auto my-4 border-collapse text-center'><tr><td class='border border-gray-300 px-3 py-2'>1</td><td class='border border-gray-300 px-3 py-2'>1</td><td class='border border-gray-300 px-3 py-2'>2</td><td class='border border-gray-300 px-3 py-2'>2</td><td class='border border-gray-300 px-3 py-2'>2</td><td class='border border-gray-300 px-3 py-2'>2</td><td class='border border-gray-300 px-3 py-2'>3</td></tr></table>Thầy yêu cầu một học sinh chèn một số dấu nhân $(\\times)$ vào giữa các chữ số đó sao cho tích của các số thu được bằng $2024$. Số dấu $(\\times)$ cần điền là ...........",
  "explanation": "$2024=2^3\\cdot11\\cdot23$. Khối số cuối cùng chứa chữ số $3$ phải là ước của $2024$: các khả năng $3$, $23$, $223$, $2223$ chỉ có $23$ là ước của $2024$, nên khối cuối là $23$ và phần còn lại $11222$ có tích $2024:23=88$.\nKhối đầu tiên là $1$, $11$ hoặc $\\ge112>88$. Nếu là $1$ thì khối tiếp theo là $1$, $12$ hoặc $\\ge122$; chỉ $1$ là ước của $88$ nên khối sau buộc là $1$ và còn $222$ phải có tích $88$, nhưng các cách tách $222$ cho tích $222$, $44$, $44$, $8$ đều khác $88$. Vậy khối đầu là $11$, phần giữa $222$ có tích $88:11=8=2\\cdot2\\cdot2$.\nTa được $11\\times2\\times2\\times2\\times23=2024$, cần $4$ dấu nhân.\nĐáp án điền: 4.",
  "type": "fill_blank",
  "options": [],
  "correctAnswer": "4"
 },
 {
  "id": 24,
  "content": "Cho hàm số $y=\\log_2(9x-5)$. Xét tính đúng/sai của các mệnh đề sau.",
  "explanation": "a) Đúng: hàm số xác định khi $9x-5>0$, tức $x>\\dfrac59$; khi $x\\to\\dfrac59^+$ thì $y\\to-\\infty$ nên đồ thị có tiệm cận đứng $x=\\dfrac59$.\nb) Đúng: $y'=\\dfrac{9}{(9x-5)\\ln2}$ nên $y'(1)=\\dfrac{9}{4\\ln2}$. Mặt khác $\\dfrac14\\log_2 e^9=\\dfrac94\\log_2e=\\dfrac{9}{4\\ln2}$, khớp nhau.\nVậy a) Đúng, b) Đúng.",
  "type": "true_false",
  "options": [],
  "propositions": [
   "Đồ thị hàm số có một đường tiệm cận đứng.",
   "Đồ thị hàm số $y'$ cắt đường thẳng $x=1$ tại điểm $\\left(1;\\dfrac14\\log_2 e^9\\right)$."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "true"
  }
 },
 {
  "id": 25,
  "content": "Có bao nhiêu người tham gia vào cuộc đấu cờ theo thể thức vòng tròn một lượt, biết rằng cuộc đấu có tất cả $84$ ván và có hai người bỏ cuộc sau khi mỗi người đã đấu đúng ba ván?",
  "explanation": "Gọi $n$ là số người tham gia. Hai người bỏ cuộc mỗi người đã đấu $3$ ván; $n-2$ người còn lại đấu vòng tròn với nhau $\\binom{n-2}{2}$ ván. Số ván có mặt ít nhất một trong hai người bỏ cuộc tối đa là $3+3=6$.\nNếu $n\\le14$ thì tổng số ván $\\le\\binom{12}{2}+6=72<84$; nếu $n\\ge16$ thì riêng $\\binom{14}{2}=91>84$ ván giữa những người còn lại. Vậy $n=15$ (khi đó $\\binom{13}{2}+6=78+6=84$, hai người bỏ cuộc chưa đấu với nhau).\nChọn A.",
  "type": "multiple_choice",
  "options": [
   "A. 15.",
   "B. 14.",
   "C. 13.",
   "D. 16."
  ],
  "correctAnswer": "A"
 },
 {
  "id": 26,
  "type": "drag_drop",
  "content": "Thầy Đức điền các số nguyên vào mỗi hình tròn trong sơ đồ ở hình bên sao cho tổng các số ghi trên ba hình tròn tiếp xúc với nhau thì luôn bằng nhau.<br><img src='file/tsa19-cau26.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Ở hình bên đã được ghi một vài số trước, khi đó tổng tất cả các số ở hàng giữa bằng [1].",
  "choices": [
   "3",
   "8",
   "13",
   "18"
  ],
  "correctAnswer": [
   "13"
  ],
  "explanation": "Kí hiệu hàng trên $t_1,t_2,t_3,t_4$ ($t_2=4$), hàng giữa $m_1,\\ldots,m_5$ ($m_5=2$), hàng dưới $b_1,b_2,b_3,b_4$ ($b_1=1$); gọi tổng chung của mỗi bộ ba hình tròn đôi một tiếp xúc là $S$.\nBộ ba $t_i,m_i,m_{i+1}$ và bộ ba $b_i,m_i,m_{i+1}$ cho $t_i=b_i$; bộ ba $t_i,t_{i+1},m_{i+1}$ so với $t_i,m_i,m_{i+1}$ cho $m_i=t_{i+1}$.\nDo đó $m_1=t_2=4$ và $t_1=b_1=1$. Các bộ ba $t_i,m_i,m_{i+1}$ với $i=1,2,3,4$ cho lần lượt: $1+4+m_2=S$; $4+m_2+m_3=S$ nên $m_3=1$; $m_2+1+m_4=S$ nên $m_4=4$; $t_4+m_4+m_5=m_3+4+2=7=S$, suy ra $m_2=2$.\nHàng giữa là $4,2,1,4,2$, tổng bằng $13$.\nÔ kéo thả: 13."
 },
 {
  "id": 27,
  "content": "Cho hàm số $f(x)=\\begin{cases}\\dfrac{\\sqrt x-1}{x-1}&\\text{khi }x>1\\\\ax+3&\\text{khi }x\\le1\\end{cases}$. Giá trị của $-2a$ để hàm số $f(x)$ liên tục tại điểm $x_0=1$ bằng ...........",
  "explanation": "Khi $x>1$: $\\dfrac{\\sqrt x-1}{x-1}=\\dfrac{1}{\\sqrt x+1}\\to\\dfrac12$ khi $x\\to1^+$.\n$f(1)=a+3$. Liên tục tại $x_0=1$ khi $a+3=\\dfrac12$, tức $a=-\\dfrac52$, nên $-2a=5$.\nĐáp án điền: 5.",
  "type": "fill_blank",
  "options": [],
  "correctAnswer": "5"
 },
 {
  "id": 28,
  "content": "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $a\\sqrt2$, $SA$ vuông góc với đáy, $SA=2a$. Một mặt phẳng đi qua $A$ vuông góc với $SC$ cắt $SB$, $SD$, $SC$ lần lượt tại $B'$, $D'$, $C'$. Xét tính đúng/sai của các mệnh đề sau.",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"66,204 161,153 169,127 109,118\" fill=\"rgba(217,119,6,.14)\" stroke=\"none\"/><polygon points=\"66,204 208,204 272,152 130,152\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\"/><line x1=\"66\" y1=\"204\" x2=\"208\" y2=\"204\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"208\" y1=\"204\" x2=\"272\" y2=\"152\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"272\" y1=\"152\" x2=\"130\" y2=\"152\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"130\" y1=\"152\" x2=\"66\" y2=\"204\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"66\" y1=\"50\" x2=\"66\" y2=\"204\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"66\" y1=\"50\" x2=\"208\" y2=\"204\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"66\" y1=\"50\" x2=\"272\" y2=\"152\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"66\" y1=\"50\" x2=\"130\" y2=\"152\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"66\" y1=\"204\" x2=\"161\" y2=\"153\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"161\" y1=\"153\" x2=\"169\" y2=\"127\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"169\" y1=\"127\" x2=\"109\" y2=\"118\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"109\" y1=\"118\" x2=\"66\" y2=\"204\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><circle cx=\"66\" cy=\"50\" r=\"3.2\" fill=\"#d97706\"/><text x=\"50\" y=\"46\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">S</text><circle cx=\"66\" cy=\"204\" r=\"3.2\" fill=\"#d97706\"/><text x=\"50\" y=\"214\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><circle cx=\"208\" cy=\"204\" r=\"3.2\" fill=\"#d97706\"/><text x=\"214\" y=\"216\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><circle cx=\"272\" cy=\"152\" r=\"3.2\" fill=\"#d97706\"/><text x=\"280\" y=\"158\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text><circle cx=\"130\" cy=\"152\" r=\"3.2\" fill=\"#d97706\"/><text x=\"126\" y=\"172\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">D</text><circle cx=\"161\" cy=\"153\" r=\"3.2\" fill=\"#d97706\"/><text x=\"167\" y=\"169\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B′</text><circle cx=\"169\" cy=\"127\" r=\"3.2\" fill=\"#d97706\"/><text x=\"177\" y=\"123\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C′</text><circle cx=\"109\" cy=\"118\" r=\"3.2\" fill=\"#d97706\"/><text x=\"85\" y=\"116\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">D′</text></svg></div>Đặt hệ tọa độ $A(0;0;0)$, $B(a\\sqrt2;0;0)$, $D(0;a\\sqrt2;0)$, $C(a\\sqrt2;a\\sqrt2;0)$, $S(0;0;2a)$. Mặt phẳng qua $A$ vuông góc với $SC$ có phương trình $x+y-\\sqrt2\\,z=0$ (vì $\\overrightarrow{SC}=(a\\sqrt2;a\\sqrt2;-2a)$).\na) Sai: điểm trên $SB$ dạng $(a\\sqrt2\\,t;0;2a(1-t))$ thuộc mặt phẳng khi $t-2(1-t)=0$, tức $t=\\dfrac23$, nên $\\dfrac{SB'}{SB}=\\dfrac23$; tương tự $\\dfrac{SD'}{SD}=\\dfrac23$. Điểm trên $SC$ dạng $(a\\sqrt2\\,t;a\\sqrt2\\,t;2a(1-t))$ thuộc mặt phẳng khi $2t-1=0$, tức $\\dfrac{SC'}{SC}=\\dfrac12$. Tổng bằng $\\dfrac23+\\dfrac12+\\dfrac23=\\dfrac{11}{6}\\ne\\dfrac43$.\nb) Đúng: $B'\\left(\\dfrac{2a\\sqrt2}{3};0;\\dfrac{2a}{3}\\right)$ và mặt phẳng $(SCD)$ có phương trình $\\sqrt2\\,y+z-2a=0$. Khoảng cách từ $B'$ là $\\dfrac{\\left|\\frac{2a}{3}-2a\\right|}{\\sqrt{2+1}}=\\dfrac{4a}{3\\sqrt3}=\\dfrac{4\\sqrt3}{9}a$.\nVậy a) Sai, b) Đúng.",
  "type": "true_false",
  "options": [],
  "propositions": [
   "Ta có $\\dfrac{SB'}{SB}+\\dfrac{SC'}{SC}+\\dfrac{SD'}{SD}=\\dfrac43$.",
   "Khoảng cách từ $B'$ đến mặt phẳng $(SCD)$ bằng $\\dfrac{4\\sqrt3}{9}a$."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "true"
  }
 },
 {
  "id": 29,
  "content": "Cho hàm số $f(x)$ dương và có đạo hàm liên tục trên đoạn $[1;2]$. Biết rằng $\\int_1^2 f'(x)\\,dx=10$, $\\int_1^2\\dfrac{f'(x)}{f(x)}\\,dx=\\ln2$. Tính giá trị của $f(2)$.",
  "explanation": "$\\int_1^2 f'(x)\\,dx=f(2)-f(1)=10$.\n$\\int_1^2\\dfrac{f'(x)}{f(x)}\\,dx=\\ln f(2)-\\ln f(1)=\\ln\\dfrac{f(2)}{f(1)}=\\ln2$ (do $f$ dương) nên $f(2)=2f(1)$.\nTừ đó $f(1)=10$ và $f(2)=20$. Chọn D.",
  "type": "multiple_choice",
  "options": [
   "A. $f(2)=10$.",
   "B. $f(2)=-20$.",
   "C. $f(2)=-10$.",
   "D. $f(2)=20$."
  ],
  "correctAnswer": "D"
 },
 {
  "id": 30,
  "content": "Trong tam giác $ABC$ ta có $\\cos A+\\cos(B+C)+\\tan\\dfrac{A+B}{2}=k\\cot\\dfrac{C}{2}$. Khi đó $k$ bằng ...........",
  "explanation": "$B+C=\\pi-A$ nên $\\cos(B+C)=-\\cos A$, hai số hạng đầu triệt tiêu nhau.\n$\\dfrac{A+B}{2}=\\dfrac{\\pi-C}{2}=\\dfrac{\\pi}{2}-\\dfrac{C}{2}$ nên $\\tan\\dfrac{A+B}{2}=\\cot\\dfrac{C}{2}$.\nVậy vế trái bằng $\\cot\\dfrac{C}{2}$, suy ra $k=1$.\nĐáp án điền: 1.",
  "type": "fill_blank",
  "options": [],
  "correctAnswer": "1"
 },
 {
  "id": 31,
  "content": "Cho hàm số $y=f(x)$ có bảng biến thiên như hình bên. Số nghiệm của phương trình $f(x)-x^2+2x-1=0$ bằng bao nhiêu?<br><img src='file/tsa19-cau31.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>",
  "explanation": "Phương trình tương đương $f(x)=(x-1)^2$. Với $x>1$, bảng biến thiên cho $f(x)<-1$ trong khi $(x-1)^2\\ge0$, nên không có nghiệm.\nVới $x<1$, $f$ đồng biến từ $-1$ lên $+\\infty$ còn $(x-1)^2$ nghịch biến từ $+\\infty$ xuống $0$; hiệu $f(x)-(x-1)^2$ tăng nghiêm ngặt từ $-\\infty$ lên $+\\infty$ nên có đúng một nghiệm.\nVậy phương trình có $1$ nghiệm. Chọn A.",
  "type": "multiple_choice",
  "options": [
   "A. 1.",
   "B. vô số.",
   "C. 2.",
   "D. 0."
  ],
  "correctAnswer": "A"
 },
 {
  "id": 32,
  "content": "Cho cấp số cộng $\\{a_n\\}$ có công sai $d$ ($d\\ne0$). Xét dãy số $\\{T_n\\}$ được định nghĩa bởi $T_n=a_1-a_2+a_3-a_4+\\cdots+(-1)^{n-1}a_n$, $n\\in\\mathbb Z^+$. Xét tính đúng/sai của các mệnh đề sau.",
  "explanation": "a) Sai: $T_4=(a_1-a_2)+(a_3-a_4)=(-d)+(-d)=-2d\\ne2d$ vì $d\\ne0$.\nb) Đúng: $T_{2n}$ gồm $n$ cặp $(a_{2k-1}-a_{2k})=-d$ nên $T_{2n}=-nd$; dãy $\\{T_{2n}\\}$ theo $n$ là cấp số cộng với công sai $-d$.\nVậy a) Sai, b) Đúng.",
  "type": "true_false",
  "options": [],
  "propositions": [
   "Ta có $T_4=2d$.",
   "Dãy số $\\{T_{2n}\\}$ là một cấp số cộng."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "true"
  }
 },
 {
  "id": 33,
  "content": "Cho các số thực dương $a$, $b$ thỏa mãn $\\sqrt{\\log a}+\\sqrt{\\log b}+\\log\\sqrt a+\\log\\sqrt b=100$ và $\\sqrt{\\log a}$, $\\sqrt{\\log b}$, $\\log\\sqrt a$, $\\log\\sqrt b$ đều là các số nguyên dương. Giá trị của $\\log(ab)$ bằng ...........",
  "explanation": "Đặt $x=\\sqrt{\\log a}$, $y=\\sqrt{\\log b}$ là các số nguyên dương. Khi đó $\\log\\sqrt a=\\dfrac{x^2}{2}$ và $\\log\\sqrt b=\\dfrac{y^2}{2}$ là số nguyên dương nên $x$, $y$ chẵn; đặt $x=2u$, $y=2v$ với $u,v\\ge1$.\nPhương trình thành $2u+2v+2u^2+2v^2=100$, tức $(u^2+u)+(v^2+v)=50$. Các giá trị $u^2+u$ với $u=1,2,3,4,5,6$ là $2,6,12,20,30,42$; chỉ có $20+30=50$ nên $\\{u,v\\}=\\{4,5\\}$, $\\{x,y\\}=\\{8,10\\}$.\n$\\log(ab)=\\log a+\\log b=x^2+y^2=64+100=164$.\nĐáp án điền: 164.",
  "type": "fill_blank",
  "options": [],
  "correctAnswer": "164"
 },
 {
  "id": 34,
  "type": "drag_drop",
  "content": "Gọi $P$ là một điểm bắt đầu chuyển động từ gốc tọa độ trên trục số. Với vị trí $f(t)$ của điểm $P$ tại thời điểm $t$, đồ thị của hàm bậc hai $y=f'(t)$ được cho như trong hình bên phải.<br><img src='file/tsa19-cau34.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Gọi $d$ là quãng đường mà điểm $P$ chuyển động theo chiều ngược lại so với hướng chuyển động ban đầu của nó. Giá trị của $12d$ bằng [1].",
  "choices": [
   "18",
   "16",
   "15",
   "12"
  ],
  "correctAnswer": [
   "16"
  ],
  "explanation": "Đồ thị $y=f'(t)$ là parabol cắt trục hoành tại $t=1$, $t=3$ và $f'(0)=3$ nên $f'(t)=(t-1)(t-3)=t^2-4t+3$.\nBan đầu $f'(0)=3>0$, điểm $P$ chuyển động theo chiều dương; nó chuyển động ngược lại khi $f'(t)<0$, tức $1\\lt t<3$.\nQuãng đường ngược chiều $d=-\\int_1^3(t^2-4t+3)\\,dt=-\\left[\\dfrac{t^3}{3}-2t^2+3t\\right]_1^3=-\\left(0-\\dfrac43\\right)=\\dfrac43$.\nVậy $12d=16$. Ô kéo thả: 16."
 },
 {
  "id": 35,
  "content": "Số nguyên dương nhỏ nhất $N$ thỏa mãn đúng $8$ trong $9$ điều kiện sau là ............ :<br><table class='w-full max-w-xl mx-auto my-4 border-collapse text-center'><tr><td class='border border-gray-300 px-3 py-2'>○ $N$ chia hết cho $2$;</td><td class='border border-gray-300 px-3 py-2'>○ $N$ chia hết cho $5$;</td><td class='border border-gray-300 px-3 py-2'>○ $N$ chia hết cho $8$;</td></tr><tr><td class='border border-gray-300 px-3 py-2'>○ $N$ chia hết cho $3$;</td><td class='border border-gray-300 px-3 py-2'>○ $N$ chia hết cho $6$;</td><td class='border border-gray-300 px-3 py-2'>○ $N$ chia hết cho $9$;</td></tr><tr><td class='border border-gray-300 px-3 py-2'>○ $N$ chia hết cho $4$;</td><td class='border border-gray-300 px-3 py-2'>○ $N$ chia hết cho $7$;</td><td class='border border-gray-300 px-3 py-2'>○ $N$ chia hết cho $10$.</td></tr></table>",
  "explanation": "Đúng một điều kiện bị vi phạm. Nếu $N$ không chia hết cho $2$ thì cũng không chia hết cho $4,6,8,10$; không chia hết cho $3$ thì cũng không chia hết cho $6,9$; không chia hết cho $4$ thì không chia hết cho $8$; không chia hết cho $5$ thì không chia hết cho $10$; không chia hết cho $6$ thì phải không chia hết cho $2$ hoặc $3$; không chia hết cho $10$ thì phải không chia hết cho $2$ hoặc $5$. Các trường hợp này đều vi phạm ít nhất hai điều kiện.\nVậy điều kiện duy nhất bị vi phạm chỉ có thể là chia hết cho $7$, cho $8$ hoặc cho $9$.\nVi phạm $7$: $N$ là bội của $\\operatorname{lcm}(2,3,4,5,6,8,9,10)=360$, nhỏ nhất $360$ và $360$ không chia hết cho $7$.\nVi phạm $8$: $N$ là bội của $\\operatorname{lcm}(4,5,7,9)=1260>360$. Vi phạm $9$: $N$ là bội của $\\operatorname{lcm}(8,3,5,7)=840>360$.\nVậy $N$ nhỏ nhất là $360$. Đáp án điền: 360.",
  "type": "fill_blank",
  "options": [],
  "correctAnswer": "360"
 },
 {
  "id": 36,
  "content": "Cho dãy số nguyên dương $a_1,a_2,\\ldots,a_{10}$ thỏa mãn $a_1=20$, $a_{10}=30$ và với mọi số nguyên $n\\in[1;8]$ thì $(-1)^n a_{n+1}<(-1)^n a_n<(-1)^n a_{n+2}$. Xét tính đúng/sai của các mệnh đề sau.",
  "explanation": "Với $n$ lẻ, bất đẳng thức cho $a_{n+1}>a_n>a_{n+2}$; với $n$ chẵn cho $a_{n+1}\\lt a_n\\lt a_{n+2}$. Gộp lại: $a_1>a_3>a_5>a_7>a_9$, $a_2\\lt a_4\\lt a_6\\lt a_8\\lt a_{10}$ và $a_2>a_1$; do đó mọi số hạng chẵn đều lớn hơn mọi số hạng lẻ.\na) Sai: $a_3\\lt a_1$ nên dãy không tăng.\nb) Đúng: chọn $a_3>a_5>a_7>a_9$ là $4$ số nguyên dương phân biệt nhỏ hơn $a_1=20$: $\\binom{19}{4}=3876$ cách. Chọn $a_2\\lt a_4\\lt a_6\\lt a_8$ là $4$ số phân biệt trong $\\{21,\\ldots,29\\}$: $\\binom{9}{4}=126$ cách. Hai lựa chọn độc lập nên có $3876\\cdot126=488376$ dãy.\nVậy a) Sai, b) Đúng.",
  "type": "true_false",
  "options": [],
  "propositions": [
   "Dãy đã cho là dãy tăng.",
   "Số dãy thỏa mãn yêu cầu bài toán là $488376$."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "true"
  }
 },
 {
  "id": 37,
  "content": "Cho số có $4$ chữ số $N=\\overline{pqrs}$, biết rằng nếu ta đặt một dấu phẩy thập phân giữa $q$ và $r$ thì $\\overline{pq},\\overline{rs}=\\dfrac{\\overline{pq}+\\overline{rs}}{2}$. Tổng các chữ số của $N$ bằng?",
  "explanation": "Đặt $X=\\overline{pq}$ ($10\\le X\\le99$) và $Y=\\overline{rs}$ ($0\\le Y\\le99$). Số thập phân $\\overline{pq},\\overline{rs}=X+\\dfrac{Y}{100}$ và điều kiện cho $X+\\dfrac{Y}{100}=\\dfrac{X+Y}{2}$, tức $50X=49Y$.\nVậy $X$ là bội của $49$ và $Y$ là bội của $50$: khả năng duy nhất trong miền giá trị là $X=49$, $Y=50$, tức $N=4950$.\nTổng các chữ số là $4+9+5+0=18$. Chọn B.",
  "type": "multiple_choice",
  "options": [
   "A. 14.",
   "B. 18.",
   "C. 21.",
   "D. 25."
  ],
  "correctAnswer": "B"
 },
 {
  "id": 38,
  "type": "drag_drop",
  "content": "Thầy Đức có một máy tính điện tử, nhưng do bị hỏng nên máy tính sẽ chỉ hiển thị được các đoạn ngang như mô tả ở bảng dưới đây. Như ở hình 1, khi màn hình hiển thị số tự nhiên có hai chữ số $A$, ta lần lượt nhấn các nút $\\times$, $5$, $=$ thì màn hình hiển thị một số có ba chữ số như ở hình 2.<br><img src='file/tsa19-cau38.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Tổng của tất cả các giá trị có thể có của $A$ là [1].",
  "choices": [
   "179",
   "165",
   "177",
   "169"
  ],
  "correctAnswer": [
   "177"
  ],
  "explanation": "Khi màn hình hỏng, chỉ còn ba đoạn ngang (trên, giữa, dưới). Các chữ số hiển thị cả ba đoạn ngang là $2,3,5,6,8,9$; cả hai chữ số của $A$ (hình 1) và cả ba chữ số của $5A$ (hình 2) đều thuộc tập này.\nChữ số hàng đơn vị của $A$ nếu chẵn ($2,6,8$) thì $5A$ tận cùng bằng $0$, không thuộc tập trên; vậy hàng đơn vị thuộc $\\{3,5,9\\}$ và hàng chục thuộc $\\{2,3,5,6,8,9\\}$.\nKiểm tra $18$ khả năng: $23\\cdot5=115$, $25\\cdot5=125$, $29\\cdot5=145$, $33\\cdot5=165$, $35\\cdot5=175$, $39\\cdot5=195$, $53\\cdot5=265$, $55\\cdot5=275$, $59\\cdot5=295$, $63\\cdot5=315$, $65\\cdot5=325$, $69\\cdot5=345$, $83\\cdot5=415$, $85\\cdot5=425$, $89\\cdot5=445$, $93\\cdot5=465$, $95\\cdot5=475$, $99\\cdot5=495$. Chỉ $265$, $295$, $325$ có mọi chữ số thuộc $\\{2,3,5,6,8,9\\}$.\nVậy $A\\in\\{53,59,65\\}$, tổng bằng $53+59+65=177$.\nÔ kéo thả: 177."
 },
 {
  "id": 39,
  "content": "Cho lăng trụ đứng $ABC.EFG$ (các cạnh bên là $AE$, $BF$, $CG$) có $\\widehat{ABC}=90^\\circ$, $AB=6$, $BC=BF=\\sqrt2$. Gọi $M$ là một điểm di động trên $CF$, biết rằng giá trị nhỏ nhất của $EM+MB$ có thể viết được dưới dạng $a\\sqrt b$, với $a$, $b$ là các số nguyên tố. Giá trị của $a+b$ bằng ...........",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"88,206 232,206 232,112 88,112\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\"/><text x=\"102\" y=\"172\" font-size=\"14\" fill=\"#0f172a\">6</text><text x=\"150\" y=\"224\" font-size=\"14\" fill=\"#0f172a\">√2</text><text x=\"60\" y=\"162\" font-size=\"14\" fill=\"#d97706\">√2</text><line x1=\"88\" y1=\"206\" x2=\"232\" y2=\"206\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"232\" y1=\"206\" x2=\"168\" y2=\"144\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"168\" y1=\"144\" x2=\"88\" y2=\"206\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"88\" y1=\"112\" x2=\"232\" y2=\"112\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"232\" y1=\"112\" x2=\"168\" y2=\"50\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"168\" y1=\"50\" x2=\"88\" y2=\"112\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"88\" y1=\"206\" x2=\"88\" y2=\"112\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"232\" y1=\"206\" x2=\"232\" y2=\"112\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"168\" y1=\"144\" x2=\"168\" y2=\"50\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"232\" y1=\"206\" x2=\"88\" y2=\"112\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"168\" y1=\"50\" x2=\"150\" y2=\"152\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"150\" y1=\"152\" x2=\"88\" y2=\"206\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><circle cx=\"88\" cy=\"206\" r=\"3.2\" fill=\"#d97706\"/><text x=\"72\" y=\"216\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><circle cx=\"232\" cy=\"206\" r=\"3.2\" fill=\"#d97706\"/><text x=\"240\" y=\"216\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text><circle cx=\"168\" cy=\"144\" r=\"3.2\" fill=\"#d97706\"/><text x=\"148\" y=\"142\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><circle cx=\"88\" cy=\"112\" r=\"3.2\" fill=\"#d97706\"/><text x=\"72\" y=\"110\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">F</text><circle cx=\"232\" cy=\"112\" r=\"3.2\" fill=\"#d97706\"/><text x=\"240\" y=\"110\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">G</text><circle cx=\"168\" cy=\"50\" r=\"3.2\" fill=\"#d97706\"/><text x=\"164\" y=\"42\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">E</text><circle cx=\"150\" cy=\"152\" r=\"3.2\" fill=\"#d97706\"/><text x=\"160\" y=\"154\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">M</text></svg></div>Đặt $x=CM$ ($0\\le x\\le CF=2$). Tam giác $BCF$ vuông cân tại $B$ ($BC=BF=\\sqrt2$, $BF\\perp BC$ vì lăng trụ đứng) nên hình chiếu của $B$ lên $CF$ là trung điểm $H$ của $CF$, với $CH=1$, $BH=1$; do đó $MB=\\sqrt{(x-1)^2+1}$.\n$EF\\parallel AB$ nên $EF=6$ và $EF\\perp CF$ (vì $CF$ nằm trong mặt phẳng $(BCGF)$ còn $EF\\parallel AB\\perp(BCGF)$), nên $ME=\\sqrt{(x-2)^2+36}$.\nTheo bất đẳng thức Minkowski: $EM+MB=\\sqrt{(2-x)^2+6^2}+\\sqrt{(x-1)^2+1^2}\\ge\\sqrt{\\big((2-x)+(x-1)\\big)^2+(6+1)^2}=\\sqrt{50}=5\\sqrt2$, dấu bằng khi $\\dfrac{2-x}{6}=\\dfrac{x-1}{1}$, tức $x=\\dfrac87\\in[0;2]$.\nGiá trị nhỏ nhất là $5\\sqrt2$ nên $a=5$, $b=2$ và $a+b=7$.\nĐáp án điền: 7.",
  "type": "fill_blank",
  "options": [],
  "correctAnswer": "7"
 },
 {
  "id": 40,
  "content": "Gieo một con xúc xắc cân đối và đồng chất ba lần, các số xuất hiện lần lượt là $a$, $b$, $c$. Xét đa thức $f(x)=(x^2-ax+b)(x-c)$. Xét tính đúng/sai của các mệnh đề sau.",
  "explanation": "$f(x)=0$ luôn có nghiệm $x=c$; số nghiệm thực phân biệt còn phụ thuộc vào tam thức $x^2-ax+b$ với biệt thức $\\Delta=a^2-4b$.\na) Đúng: đúng một nghiệm thực khi $\\Delta<0$, hoặc $\\Delta=0$ và nghiệm kép $\\dfrac{a}{2}=c$. Đếm $\\Delta<0$: $a=1$ có $6$ giá trị $b$; $a=2$ có $5$; $a=3$ có $4$; $a=4$ có $2$; $a=5,6$ có $0$; tổng $17$ cặp $(a,b)$, với $6$ giá trị $c$ được $102$ bộ. Trường hợp $\\Delta=0$, $\\dfrac{a}{2}=c$: $(a,b,c)=(2,1,1)$ và $(4,4,2)$, thêm $2$ bộ. Xác suất là $\\dfrac{104}{216}=\\dfrac{13}{27}$.\nb) Đúng: cần tam thức có hai nghiệm tự nhiên phân biệt $r\\lt s$, khác $c$, với $r+s=a\\le6$, $rs=b\\le6$. Các cặp $(r,s)$ thỏa mãn: $(1,2),(1,3),(1,4),(1,5),(2,3)$, tức $5$ cặp $(a,b)$. Mỗi cặp có $4$ cách chọn $c\\in\\{1,\\ldots,6\\}\\setminus\\{r,s\\}$, được $20$ bộ. Xác suất là $\\dfrac{20}{216}=\\dfrac{5}{54}$.\nVậy a) Đúng, b) Đúng.",
  "type": "true_false",
  "options": [],
  "propositions": [
   "Xác suất để phương trình $f(x)=0$ có đúng $1$ nghiệm thực là $\\dfrac{13}{27}$.",
   "Xác suất để phương trình $f(x)=0$ có đúng $3$ nghiệm tự nhiên là $\\dfrac{5}{54}$."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "true"
  }
 }
];
