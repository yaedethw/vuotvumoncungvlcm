// Câu hỏi của đề tsa_toan_16
(window.allExamsData = window.allExamsData || {})["tsa_toan_16"] = [
 {
  "id": 1,
  "content": "Họ nguyên hàm của hàm số $f(x)=\\dfrac1x+\\sin x$ là",
  "explanation": "$\\int\\left(\\dfrac1x+\\sin x\\right)dx=\\int\\dfrac1x\\,dx+\\int\\sin x\\,dx=\\ln|x|-\\cos x+C$ (vì $(\\cos x)'=-\\sin x$ nên nguyên hàm của $\\sin x$ là $-\\cos x$; nguyên hàm của $\\dfrac1x$ là $\\ln|x|$).\nChọn D.",
  "type": "multiple_choice",
  "options": [
   "A. $\\ln|x|+\\cos x+C$",
   "B. $\\ln x-\\cos x+C$",
   "C. $-\\dfrac1{x^2}-\\cos x+C$",
   "D. $\\ln|x|-\\cos x+C$"
  ],
  "correctAnswer": "D"
 },
 {
  "id": 2,
  "content": "Trong không gian với hệ tọa độ $Oxyz$, khoảng cách giữa hai mặt phẳng $(P):x+2y+2z+11=0$, $(Q):x+2y+2z+2=0$ bằng bao nhiêu?",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"55,165 185,125 255,160 125,200\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\"/><polygon points=\"55,95 185,55 255,90 125,130\" fill=\"rgba(217,119,6,.10)\" stroke=\"none\"/><line x1=\"55\" y1=\"165\" x2=\"185\" y2=\"125\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"185\" y1=\"125\" x2=\"255\" y2=\"160\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"255\" y1=\"160\" x2=\"125\" y2=\"200\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"125\" y1=\"200\" x2=\"55\" y2=\"165\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"55\" y1=\"95\" x2=\"185\" y2=\"55\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"185\" y1=\"55\" x2=\"255\" y2=\"90\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"255\" y1=\"90\" x2=\"125\" y2=\"130\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"125\" y1=\"130\" x2=\"55\" y2=\"95\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"150\" y1=\"162\" x2=\"150\" y2=\"92\" stroke=\"#dc2626\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><polygon points=\"150,82 144,96 156,96\" fill=\"#dc2626\"/><text x=\"263\" y=\"164\" font-size=\"15\" fill=\"#111827\">(P)</text><text x=\"263\" y=\"94\" font-size=\"15\" fill=\"#111827\">(Q)</text><text x=\"158\" y=\"125\" font-size=\"15\" fill=\"#dc2626\">n</text></svg></div>\nHai mặt phẳng có cùng vectơ pháp tuyến $\\vec n=(1;2;2)$ nên chúng song song (hoặc trùng nhau). Khoảng cách giữa hai mặt phẳng song song $ax+by+cz+d_1=0$ và $ax+by+cz+d_2=0$ là $\\dfrac{|d_1-d_2|}{\\sqrt{a^2+b^2+c^2}}$.\nỞ đây khoảng cách bằng $\\dfrac{|11-2|}{\\sqrt{1^2+2^2+2^2}}=\\dfrac93=3$.\nChọn D.",
  "type": "multiple_choice",
  "options": [
   "A. $1$",
   "B. $6$",
   "C. $9$",
   "D. $3$"
  ],
  "correctAnswer": "D"
 },
 {
  "id": 3,
  "type": "drag_drop",
  "content": "Cho $\\triangle ABC$ có $S=10\\sqrt3$, nửa chu vi $p=10$. Khi đó độ dài bán kính đường tròn nội tiếp $\\triangle ABC$ là [1].",
  "choices": [
   "$r=\\sqrt3$",
   "$r=3$",
   "$r=2$",
   "$r=\\sqrt2$"
  ],
  "correctAnswer": [
   "$r=\\sqrt3$"
  ],
  "explanation": "Diện tích tam giác liên hệ với bán kính đường tròn nội tiếp bởi $S=pr$, trong đó $p$ là nửa chu vi.\nVậy $r=\\dfrac{S}{p}=\\dfrac{10\\sqrt3}{10}=\\sqrt3$.\nÔ 1: $r=\\sqrt3$."
 },
 {
  "id": 4,
  "content": "Trong hình vẽ dưới đây, phần mặt phẳng không bị gạch (kể cả bờ) biểu diễn miền nghiệm của hệ bất phương trình nào sau đây?<br><img src='file/tsa16-cau04.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>",
  "explanation": "Hai đường bờ: đường thẳng qua $O$ và $(2;1)$ có phương trình $x-2y=0$; đường thẳng qua $(-2;0)$ và $\\left(0;-\\dfrac23\\right)$ có phương trình $x+3y=-2$.\nPhần không bị gạch là phần phía trên, chứa chẳng hạn điểm $(0;2)$. Thay $(0;2)$ vào: $0-2\\cdot2=-4\\le0$ và $0+3\\cdot2=6\\ge-2$. Vì miền nghiệm kể cả bờ nên dùng dấu $\\le,\\ge$ (không phải dấu chặt).\nVậy hệ là $\\begin{cases}x-2y\\le0\\\\x+3y\\ge-2\\end{cases}$.\nChọn C.",
  "type": "multiple_choice",
  "options": [
   "A. $\\begin{cases}x-2y\\ge0\\\\x+3y\\ge-2\\end{cases}$",
   "B. $\\begin{cases}x-2y\\le0\\\\x+3y\\le-2\\end{cases}$",
   "C. $\\begin{cases}x-2y\\le0\\\\x+3y\\ge-2\\end{cases}$",
   "D. $\\begin{cases}x-2y&lt;0\\\\x+3y>-2\\end{cases}$"
  ],
  "correctAnswer": "C"
 },
 {
  "id": 5,
  "content": "Cho tam giác $ABC$ có diện tích $S$. Nếu tăng độ dài mỗi cạnh $BC$ và $AC$ lên hai lần đồng thời giữ nguyên độ lớn của góc $C$ thì diện tích của tam giác mới được tạo nên là:",
  "explanation": "Diện tích tam giác $ABC$ là $S=\\dfrac12\\cdot BC\\cdot AC\\cdot\\sin C$.\nKhi $BC$ và $AC$ cùng gấp đôi, góc $C$ giữ nguyên, diện tích mới bằng $\\dfrac12\\cdot(2BC)\\cdot(2AC)\\cdot\\sin C=4\\cdot\\dfrac12 BC\\cdot AC\\cdot\\sin C=4S$.\nChọn D.",
  "type": "multiple_choice",
  "options": [
   "A. $3S$",
   "B. $5S$",
   "C. $2S$",
   "D. $4S$"
  ],
  "correctAnswer": "D"
 },
 {
  "id": 6,
  "content": "Cho hàm số $y=f(x)$ liên tục tại $x_0$ và có bảng biến thiên như hình vẽ.<br><img src='file/tsa16-cau06.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Xét tính đúng/sai của các mệnh đề sau.",
  "explanation": "Đọc bảng biến thiên: $f$ nghịch biến trên $(-\\infty;x_0)$, đồng biến trên $(x_0;0)$, nghịch biến trên $(0;x_2)$, đồng biến trên $(x_2;+\\infty)$; $f$ liên tục tại $x_0$ với $f(x_0)=-1$, $f(0)=0$, và $f(x)\\to-\\infty$ khi $x\\to x_2$ từ hai phía.\na) Sai. $f$ chỉ có một điểm cực tiểu là $x_0$ (đổi dấu $y'$ từ $-$ sang $+$) và một điểm cực đại là $x=0$ ($y'$ đổi dấu $+$ sang $-$); tại $x_2$ hàm gián đoạn, tiến tới $-\\infty$ nên không phải điểm cực trị.\nb) Sai. Tại $x_0$, hàng $y'$ để trống, tức $f'(x_0)$ không tồn tại (đồ thị có điểm góc tại điểm cực tiểu), nên tiếp tuyến tại đó không có hệ số góc $0$, không song song với $Ox$.\nc) Sai. Xét $g(x)=\\log_2\\dfrac{x-x_0}{(f(x))^2}$, xác định khi $x>x_0$ và $f(x)\\ne0$. Khi $x\\to x_0^+$: tử số $\\to0^+$, $f(x)\\to-1$ nên biểu thức trong logarit $\\to0^+$, $g(x)\\to-\\infty$: $x=x_0$ là tiệm cận đứng. Khi $x\\to0$: $f(x)\\to0$ nên biểu thức trong logarit $\\to+\\infty$, $g(x)\\to+\\infty$: $x=0$ là tiệm cận đứng. Khi $x\\to x_2$: $(f(x))^2\\to+\\infty$ nên biểu thức trong logarit $\\to0^+$, $g(x)\\to-\\infty$: $x=x_2$ cũng là tiệm cận đứng. Vậy có $3$ đường tiệm cận đứng, không phải $2$.\nd) Sai. Trên mỗi khoảng $(-\\infty;x_0)$, $(x_0;0)$, $(0;x_2)$, $(x_2;+\\infty)$ hàm đều nhận giá trị âm (tiến tới $0$ ở vô cực nhưng không đạt $0$), và $f(0)=0$. Vậy phương trình $f(x)=0$ có đúng $1$ nghiệm $x=0$.\nKết luận: a) Sai, b) Sai, c) Sai, d) Sai.",
  "type": "true_false",
  "options": [],
  "propositions": [
   "Hàm số có hai điểm cực tiểu và một điểm cực đại.",
   "Tiếp tuyến của đồ thị tại điểm có hoành độ $x=x_0$ song song với $Ox$.",
   "Đồ thị hàm số $y=\\log_2\\left(\\dfrac{x-x_0}{(f(x))^2}\\right)$ có $2$ đường tiệm cận đứng.",
   "Phương trình $f(x)=0$ có $3$ nghiệm phân biệt."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "false",
   "2": "false",
   "3": "false"
  }
 },
 {
  "id": 7,
  "content": "Với $a\\ne0$ là số thực tùy ý, $\\log_9 a^2$ bằng",
  "explanation": "$\\log_9 a^2=\\dfrac{\\log_3 a^2}{\\log_3 9}=\\dfrac{2\\log_3|a|}{2}=\\log_3|a|$. Chú ý phải có $|a|$ vì $a$ có thể âm (chỉ biết $a\\ne0$), nên $\\log_3 a$ hay $2\\log_9 a$ không xác định khi $a&lt;0$.\nChọn A.",
  "type": "multiple_choice",
  "options": [
   "A. $\\log_3|a|$",
   "B. $2\\log_3 a^2$",
   "C. $2\\log_9 a$",
   "D. $\\log_3 a$"
  ],
  "correctAnswer": "A"
 },
 {
  "id": 8,
  "content": "Cho hình lập phương $ABCD.EFGH$ (với $E,F,G,H$ lần lượt tương ứng với $A,B,C,D$). Góc giữa cặp véc-tơ nào bằng $60^\\circ$?",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"85,185 195,185 240,140 130,140\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\"/><polygon points=\"85,185 195,185 195,75 85,75\" fill=\"rgba(217,119,6,.06)\" stroke=\"none\"/><line x1=\"85\" y1=\"185\" x2=\"130\" y2=\"140\" stroke=\"#93c5fd\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"130\" y1=\"140\" x2=\"240\" y2=\"140\" stroke=\"#93c5fd\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"130\" y1=\"140\" x2=\"130\" y2=\"30\" stroke=\"#93c5fd\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"85\" y1=\"185\" x2=\"195\" y2=\"185\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"195\" y1=\"185\" x2=\"240\" y2=\"140\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"85\" y1=\"185\" x2=\"85\" y2=\"75\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"195\" y1=\"185\" x2=\"195\" y2=\"75\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"240\" y1=\"140\" x2=\"240\" y2=\"30\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"85\" y1=\"75\" x2=\"195\" y2=\"75\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"195\" y1=\"75\" x2=\"240\" y2=\"30\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"240\" y1=\"30\" x2=\"130\" y2=\"30\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"130\" y1=\"30\" x2=\"85\" y2=\"75\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"85\" y1=\"185\" x2=\"240\" y2=\"140\" stroke=\"#dc2626\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"130\" y1=\"140\" x2=\"240\" y2=\"30\" stroke=\"#059669\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"85\" cy=\"185\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"195\" cy=\"185\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"240\" cy=\"140\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"130\" cy=\"140\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"85\" cy=\"75\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"195\" cy=\"75\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"240\" cy=\"30\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"130\" cy=\"30\" r=\"3.2\" fill=\"#d97706\"/><text x=\"67\" y=\"190\" font-size=\"15\" fill=\"#111827\">A</text><text x=\"202\" y=\"190\" font-size=\"15\" fill=\"#111827\">B</text><text x=\"248\" y=\"145\" font-size=\"15\" fill=\"#111827\">C</text><text x=\"112\" y=\"142\" font-size=\"15\" fill=\"#111827\">D</text><text x=\"67\" y=\"77\" font-size=\"15\" fill=\"#111827\">E</text><text x=\"203\" y=\"77\" font-size=\"15\" fill=\"#111827\">F</text><text x=\"248\" y=\"32\" font-size=\"15\" fill=\"#111827\">G</text><text x=\"112\" y=\"30\" font-size=\"15\" fill=\"#111827\">H</text></svg></div>\nĐặt cạnh lập phương bằng $1$ và tọa độ $A(0;0;0)$, $B(1;0;0)$, $C(1;1;0)$, $D(0;1;0)$, $E(0;0;1)$, $F(1;0;1)$, $G(1;1;1)$, $H(0;1;1)$. Khi đó $\\overrightarrow{AC}=(1;1;0)$, $\\overrightarrow{AF}=(1;0;1)$, $\\overrightarrow{DG}=(1;0;1)$, $\\overrightarrow{BF}=(0;0;1)$, $\\overrightarrow{EH}=(0;1;0)$.\nA: $\\overrightarrow{AF}=\\overrightarrow{DG}$ nên góc bằng $0^\\circ$.\nB: $\\cos(\\overrightarrow{AC},\\overrightarrow{DG})=\\dfrac{1\\cdot1+1\\cdot0+0\\cdot1}{\\sqrt2\\cdot\\sqrt2}=\\dfrac12$ nên góc bằng $60^\\circ$.\nC: $\\overrightarrow{AC}\\cdot\\overrightarrow{BF}=0$ nên góc bằng $90^\\circ$.\nD: $\\cos(\\overrightarrow{AC},\\overrightarrow{EH})=\\dfrac1{\\sqrt2}$ nên góc bằng $45^\\circ$.\nChọn B.",
  "type": "multiple_choice",
  "options": [
   "A. $(\\overrightarrow{AF},\\overrightarrow{DG})$",
   "B. $(\\overrightarrow{AC},\\overrightarrow{DG})$",
   "C. $(\\overrightarrow{AC},\\overrightarrow{BF})$",
   "D. $(\\overrightarrow{AC},\\overrightarrow{EH})$"
  ],
  "correctAnswer": "B"
 },
 {
  "id": 9,
  "type": "drag_drop",
  "content": "Cho hình lăng trụ $ABC.A'B'C'$ có đường vuông góc chung của $AA'$ và $BC'$ là $AB$. Khi đó nhận xét sai là [1].",
  "choices": [
   "$\\widehat{ABC'}=90^\\circ$",
   "$\\widehat{A'B'B}=90^\\circ$",
   "$\\widehat{ABC}=90^\\circ$",
   "$\\widehat{A'C'B'}=90^\\circ$"
  ],
  "correctAnswer": [
   "$\\widehat{A'C'B'}=90^\\circ$"
  ],
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"70,190 200,190 245,140\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\"/><polygon points=\"70,190 200,190 235,75 105,75\" fill=\"rgba(217,119,6,.06)\" stroke=\"none\"/><line x1=\"70\" y1=\"190\" x2=\"245\" y2=\"140\" stroke=\"#93c5fd\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"245\" y1=\"140\" x2=\"280\" y2=\"25\" stroke=\"#93c5fd\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"200\" y1=\"190\" x2=\"245\" y2=\"140\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"200\" y1=\"190\" x2=\"235\" y2=\"75\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"105\" y1=\"75\" x2=\"235\" y2=\"75\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"235\" y1=\"75\" x2=\"280\" y2=\"25\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"105\" y1=\"75\" x2=\"280\" y2=\"25\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"70\" y1=\"190\" x2=\"200\" y2=\"190\" stroke=\"#dc2626\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"70\" y1=\"190\" x2=\"105\" y2=\"75\" stroke=\"#2563eb\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"200\" y1=\"190\" x2=\"280\" y2=\"25\" stroke=\"#059669\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"70\" cy=\"190\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"200\" cy=\"190\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"245\" cy=\"140\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"105\" cy=\"75\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"235\" cy=\"75\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"280\" cy=\"25\" r=\"3.2\" fill=\"#d97706\"/><text x=\"52\" y=\"195\" font-size=\"15\" fill=\"#111827\">A</text><text x=\"207\" y=\"198\" font-size=\"15\" fill=\"#111827\">B</text><text x=\"253\" y=\"145\" font-size=\"15\" fill=\"#111827\">C</text><text x=\"85\" y=\"75\" font-size=\"15\" fill=\"#111827\">A′</text><text x=\"243\" y=\"77\" font-size=\"15\" fill=\"#111827\">B′</text><text x=\"288\" y=\"27\" font-size=\"15\" fill=\"#111827\">C′</text></svg></div>\n$AB$ là đường vuông góc chung của $AA'$ và $BC'$ nghĩa là $AB\\perp AA'$ và $AB\\perp BC'$.\n$\\widehat{ABC'}=90^\\circ$ đúng vì $AB\\perp BC'$.\n$\\widehat{A'B'B}=90^\\circ$ đúng vì $\\overrightarrow{B'A'}$ song song với $\\overrightarrow{BA}$ và $\\overrightarrow{B'B}$ song song với $\\overrightarrow{A'A}$, mà $AB\\perp AA'$.\n$\\widehat{ABC}=90^\\circ$ đúng vì $\\overrightarrow{BC}=\\overrightarrow{BC'}-\\overrightarrow{CC'}$, trong đó $AB\\perp BC'$ và $AB\\perp CC'$ (do $CC'\\parallel AA'$), nên $AB\\perp BC$.\nCòn $\\widehat{A'C'B'}$ bằng góc $\\widehat{ACB}$ (vì $C'A'\\parallel CA$, $C'B'\\parallel CB$), góc này không bị ép bằng $90^\\circ$. Ví dụ $A(0;0;0)$, $B(1;0;0)$, $A'(0;1;1)$, $C(1;1;0)$ thỏa mãn giả thiết nhưng $\\widehat{ACB}=45^\\circ$.\nVậy nhận xét sai là $\\widehat{A'C'B'}=90^\\circ$.\nÔ 1: $\\widehat{A'C'B'}=90^\\circ$."
 },
 {
  "id": 10,
  "content": "Cho hình chóp $S.ABC$ có $SA\\perp(ABC)$, $AB=AC=a$, $BC=a\\sqrt3$. Tính số đo của góc nhị diện $[B,SA,C]$.<br><img src='file/tsa16-cau10.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"85,30 85,180 150,222\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\"/><polygon points=\"85,30 150,222 265,180\" fill=\"rgba(217,119,6,.07)\" stroke=\"none\"/><line x1=\"85\" y1=\"180\" x2=\"265\" y2=\"180\" stroke=\"#93c5fd\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"85\" y1=\"30\" x2=\"85\" y2=\"180\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"85\" y1=\"30\" x2=\"265\" y2=\"180\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"85\" y1=\"30\" x2=\"150\" y2=\"222\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"150\" y1=\"222\" x2=\"265\" y2=\"180\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"85\" y1=\"180\" x2=\"265\" y2=\"180\" stroke=\"#dc2626\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"85\" y1=\"180\" x2=\"150\" y2=\"222\" stroke=\"#dc2626\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M 113 180 A 28 28 0 0 1 104 200\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2\"/><polyline points=\"85,162 103,162 103,180\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><circle cx=\"85\" cy=\"30\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"85\" cy=\"180\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"265\" cy=\"180\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"150\" cy=\"222\" r=\"3.2\" fill=\"#d97706\"/><text x=\"79\" y=\"22\" font-size=\"15\" fill=\"#111827\">S</text><text x=\"65\" y=\"185\" font-size=\"15\" fill=\"#111827\">A</text><text x=\"273\" y=\"185\" font-size=\"15\" fill=\"#111827\">B</text><text x=\"152\" y=\"240\" font-size=\"15\" fill=\"#111827\">C</text></svg></div>\nGóc nhị diện $[B,SA,C]$ có cạnh là đường thẳng $SA$. Vì $SA\\perp(ABC)$ nên $SA\\perp AB$ và $SA\\perp AC$; hai tia $AB$, $AC$ lần lượt nằm trong hai mặt của nhị diện và cùng vuông góc với cạnh $SA$ tại $A$. Do đó số đo góc nhị diện bằng $\\widehat{BAC}$.\nTrong tam giác $ABC$, theo định lí cosin: $\\cos\\widehat{BAC}=\\dfrac{AB^2+AC^2-BC^2}{2\\cdot AB\\cdot AC}=\\dfrac{a^2+a^2-3a^2}{2a^2}=-\\dfrac12$, nên $\\widehat{BAC}=120^\\circ$.\nChọn C.",
  "type": "multiple_choice",
  "options": [
   "A. $60^\\circ$",
   "B. $45^\\circ$",
   "C. $120^\\circ$",
   "D. $135^\\circ$"
  ],
  "correctAnswer": "C"
 },
 {
  "id": 11,
  "content": "Trong không gian $Oxyz$, cho mặt cầu $(S)$ có tâm $I(1;0;2)$ và bán kính $R=3$. Phương trình của mặt cầu $(S)$ là",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><circle cx=\"160\" cy=\"118\" r=\"78\" fill=\"rgba(37,99,235,.08)\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><ellipse cx=\"160\" cy=\"118\" rx=\"78\" ry=\"24\" fill=\"none\" stroke=\"#93c5fd\" stroke-width=\"1.6\" stroke-dasharray=\"5 4\"/><line x1=\"160\" y1=\"118\" x2=\"228\" y2=\"82\" stroke=\"#dc2626\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><circle cx=\"160\" cy=\"118\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"228\" cy=\"82\" r=\"3.2\" fill=\"#dc2626\"/><text x=\"102\" y=\"140\" font-size=\"15\" fill=\"#111827\">I(1;0;2)</text><text x=\"190\" y=\"88\" font-size=\"15\" fill=\"#dc2626\">R = 3</text></svg></div>\nMặt cầu tâm $I(a;b;c)$, bán kính $R$ có phương trình $(x-a)^2+(y-b)^2+(z-c)^2=R^2$.\nVới $I(1;0;2)$, $R=3$: $(x-1)^2+y^2+(z-2)^2=9$.\nChọn A.",
  "type": "multiple_choice",
  "options": [
   "A. $(x-1)^2+y^2+(z-2)^2=9$",
   "B. $(x+1)^2+y^2+(z+2)^2=3$",
   "C. $(x+1)^2+y^2+(z-2)^2=9$",
   "D. $(x-1)^2+y^2+(z-2)^2=3$"
  ],
  "correctAnswer": "A"
 },
 {
  "id": 12,
  "content": "Một nhóm học sinh gồm có $4$ nam và $5$ nữ. Chọn ngẫu nhiên ra $2$ học sinh. Tính xác suất để $2$ học sinh được chọn có $1$ nam và $1$ nữ.",
  "explanation": "Số cách chọn $2$ học sinh từ $9$ học sinh là $C_9^2=36$. Số cách chọn $1$ nam và $1$ nữ là $C_4^1\\cdot C_5^1=4\\cdot5=20$.\nXác suất cần tìm là $\\dfrac{20}{36}=\\dfrac59$.\nChọn D.",
  "type": "multiple_choice",
  "options": [
   "A. $\\dfrac49$",
   "B. $\\dfrac79$",
   "C. $\\dfrac5{18}$",
   "D. $\\dfrac59$"
  ],
  "correctAnswer": "D"
 },
 {
  "id": 13,
  "content": "Cho hàm số $y=f(x)=\\cos2x+\\cos x$. Xét tính đúng/sai của các mệnh đề sau.",
  "explanation": "$f(x)=\\cos2x+\\cos x=2\\cos^2x+\\cos x-1$. Đặt $t=\\cos x\\in[-1;1]$, $f=2t^2+t-1$.\na) Đúng. $f(-x)=\\cos(-2x)+\\cos(-x)=\\cos2x+\\cos x=f(x)$ nên $f$ là hàm chẵn.\nb) Sai. Parabol $2t^2+t-1$ có đỉnh tại $t=-\\dfrac14$ với giá trị $2\\cdot\\dfrac1{16}-\\dfrac14-1=-\\dfrac98$, và $t=-\\dfrac14$ đạt được (có $x$ với $\\cos x=-\\dfrac14$). Vậy giá trị nhỏ nhất là $-\\dfrac98$, không phải $0$.\nc) Đúng. $f(x)=0\\iff2t^2+t-1=0\\iff t=\\dfrac12$ hoặc $t=-1$. Trên $[0;2\\pi]$: $\\cos x=\\dfrac12$ cho $x=\\dfrac\\pi3,\\dfrac{5\\pi}3$; $\\cos x=-1$ cho $x=\\pi$. Tổng cộng $3$ nghiệm.\nKết luận: a) Đúng, b) Sai, c) Đúng.",
  "type": "true_false",
  "options": [],
  "propositions": [
   "Hàm số trên là hàm số chẵn.",
   "Giá trị nhỏ nhất của hàm số trên là $0$.",
   "Phương trình $f(x)=0$ có $3$ nghiệm trên đoạn $[0;2\\pi]$."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false",
   "2": "true"
  }
 },
 {
  "id": 14,
  "content": "Trong không gian $Oxyz$, cho $A(-1;0;2)$ và $B(2;1;-5)$. Khi đó phương trình đường thẳng $AB$ là",
  "explanation": "Vectơ chỉ phương của đường thẳng $AB$ là $\\overrightarrow{AB}=(2-(-1);1-0;-5-2)=(3;1;-7)$. Đường thẳng qua $A(-1;0;2)$ có phương trình chính tắc $\\dfrac{x+1}{3}=\\dfrac{y}{1}=\\dfrac{z-2}{-7}$.\nChọn B.",
  "type": "multiple_choice",
  "options": [
   "A. $\\dfrac{x-1}{3}=\\dfrac{y}{1}=\\dfrac{z+2}{-7}$",
   "B. $\\dfrac{x+1}{3}=\\dfrac{y}{1}=\\dfrac{z-2}{-7}$",
   "C. $\\dfrac{x-1}{1}=\\dfrac{y}{1}=\\dfrac{z+2}{-3}$",
   "D. $\\dfrac{x+1}{1}=\\dfrac{y}{1}=\\dfrac{z-2}{3}$"
  ],
  "correctAnswer": "B"
 },
 {
  "id": 15,
  "content": "Cho $\\lim\\limits_{x\\to1}\\dfrac{f(x)+1}{x-1}=-1$. Tính $I=\\lim\\limits_{x\\to1}\\dfrac{xf(x)+1}{x-1}$.",
  "explanation": "Từ $\\lim\\limits_{x\\to1}\\dfrac{f(x)+1}{x-1}=-1$ suy ra $f(x)+1\\to0$, tức $f(x)\\to-1$ khi $x\\to1$.\nViết $xf(x)+1=x\\bigl(f(x)+1\\bigr)+(1-x)$. Chia cho $x-1$: $\\dfrac{xf(x)+1}{x-1}=x\\cdot\\dfrac{f(x)+1}{x-1}-1$.\nCho $x\\to1$: $I=1\\cdot(-1)-1=-2$.\nChọn B.",
  "type": "multiple_choice",
  "options": [
   "A. $I=2$",
   "B. $I=-2$",
   "C. $I=-5$",
   "D. $I=4$"
  ],
  "correctAnswer": "B"
 },
 {
  "id": 16,
  "content": "Cho hai đường thẳng song song $a$ và $b$. Trên đường thẳng $a$ lấy $6$ điểm phân biệt. Trên đường thẳng $b$ lấy $5$ điểm phân biệt. Chọn ngẫu nhiên $3$ điểm. Xác suất để ba điểm được chọn tạo thành một tam giác là",
  "explanation": "Chọn $3$ điểm từ $11$ điểm có $C_{11}^3=165$ cách. Ba điểm không tạo thành tam giác khi chúng thẳng hàng, tức cùng nằm trên $a$ ($C_6^3=20$ cách) hoặc cùng nằm trên $b$ ($C_5^3=10$ cách).\nSố cách tạo thành tam giác là $165-20-10=135$, xác suất bằng $\\dfrac{135}{165}=\\dfrac9{11}$.\nChọn D.",
  "type": "multiple_choice",
  "options": [
   "A. $\\dfrac5{11}$",
   "B. $\\dfrac2{11}$",
   "C. $\\dfrac{60}{169}$",
   "D. $\\dfrac9{11}$"
  ],
  "correctAnswer": "D"
 },
 {
  "id": 17,
  "type": "drag_drop",
  "content": "Cho hình lập phương $ABCD.HFGE$ có cạnh bằng $4$, có một hình trụ nằm bên trong hình lập phương này sao cho hai đường tròn đáy của nó nội tiếp với hai mặt đáy của hình lập phương, quan sát hình vẽ bên.<br><img src='file/tsa16-cau17.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Khi trải mặt xung quanh của hình trụ này ra một mặt phẳng thì diện tích bề mặt thu được là [1].",
  "choices": [
   "$8\\pi$",
   "$32\\pi$",
   "$16\\pi$",
   "$4\\pi$"
  ],
  "correctAnswer": [
   "$16\\pi$"
  ],
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 215\" width=\"320\" height=\"215\" style=\"max-width:100%;height:auto\"><rect x=\"70\" y=\"55\" width=\"180\" height=\"130\" fill=\"rgba(219,39,119,.10)\" stroke=\"#9d174d\" stroke-width=\"2\"/><line x1=\"70\" y1=\"55\" x2=\"250\" y2=\"55\" stroke=\"#9d174d\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"128\" y=\"45\" font-size=\"15\" fill=\"#111827\">4π</text><text x=\"258\" y=\"125\" font-size=\"15\" fill=\"#111827\">4</text></svg></div>\nĐường tròn đáy của hình trụ nội tiếp mặt đáy hình lập phương cạnh $4$ nên bán kính đáy trụ $r=2$; chiều cao trụ bằng cạnh lập phương, $h=4$.\nTrải mặt xung quanh ra ta được hình chữ nhật có một cạnh là chu vi đáy $2\\pi r=4\\pi$ và cạnh kia là $h=4$. Diện tích bằng $4\\pi\\cdot4=16\\pi$.\nÔ 1: $16\\pi$."
 },
 {
  "id": 18,
  "content": "Cho hình vẽ bên. Giá trị $M=\\sqrt{41}\\cos\\theta-5\\cot\\theta$ bằng<br><img src='file/tsa16-cau18.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>",
  "explanation": "Từ hình vẽ, tia cuối của góc $\\theta$ đi qua điểm $(4;-5)$. Do đó $\\cos\\theta=\\dfrac{4}{\\sqrt{4^2+(-5)^2}}=\\dfrac4{\\sqrt{41}}$ và $\\cot\\theta=\\dfrac{4}{-5}=-\\dfrac45$.\nVậy $M=\\sqrt{41}\\cdot\\dfrac4{\\sqrt{41}}-5\\cdot\\left(-\\dfrac45\\right)=4+4=8$.\nChọn B.",
  "type": "multiple_choice",
  "options": [
   "A. $10$",
   "B. $8$",
   "C. $2$",
   "D. $4$"
  ],
  "correctAnswer": "B"
 },
 {
  "id": 19,
  "content": "Một hộp chứa $20$ chiếc thẻ được đánh số từ $1$ đến $20$. Rút ngẫu nhiên đồng thời $3$ thẻ. Tính xác suất để rút được ít nhất $1$ thẻ mang số chia hết cho $5$.",
  "explanation": "Tổng số cách rút $3$ thẻ từ $20$ thẻ là $C_{20}^3=1140$. Các số chia hết cho $5$ là $5,10,15,20$ (4 số), còn $16$ số không chia hết cho $5$; số cách rút không có thẻ nào chia hết cho $5$ là $C_{16}^3=560$.\nXác suất có ít nhất $1$ thẻ chia hết cho $5$ là $1-\\dfrac{560}{1140}=\\dfrac{580}{1140}=\\dfrac{29}{57}$.\nChọn D.",
  "type": "multiple_choice",
  "options": [
   "A. $\\dfrac8{19}$",
   "B. $\\dfrac{11}{19}$",
   "C. $\\dfrac{28}{57}$",
   "D. $\\dfrac{29}{57}$"
  ],
  "correctAnswer": "D"
 },
 {
  "id": 20,
  "content": "Số dư của $2026^{2025}+2025^{2026}$ khi chia cho $36$ bằng ______.",
  "explanation": "Xét modulo $36$: $2026\\equiv10$ và $10^2=100\\equiv28$, $28\\cdot10=280\\equiv28\\pmod{36}$, nên $10^{2025}\\equiv28\\pmod{36}$.\n$2025\\equiv9$ và $9^2=81\\equiv9\\pmod{36}$, nên $2025^{2026}\\equiv9\\pmod{36}$.\nTổng đồng dư $28+9=37\\equiv1\\pmod{36}$. Số dư bằng $1$.\nĐáp án điền: $1$.",
  "type": "fill_blank",
  "options": [],
  "correctAnswer": "1"
 },
 {
  "id": 21,
  "type": "drag_drop",
  "content": "Cho hàm số $y=f(x)$ liên tục trên $\\mathbb R$ và có đồ thị như hình vẽ bên. Biết rằng các diện tích $S_1,S_2$ thỏa mãn $S_1=S_2=3$.<br><img src='file/tsa16-cau21.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Tích phân $\\int_0^4 f(x)\\,dx$ có giá trị bằng [1].",
  "choices": [
   "$\\dfrac32$",
   "$3$",
   "$\\dfrac92$",
   "$0$"
  ],
  "correctAnswer": [
   "$0$"
  ],
  "explanation": "Trên đoạn từ $0$ tới hoành độ giao điểm, đồ thị nằm dưới trục $Ox$ và phần diện tích $S_1=3$ đóng góp $-S_1$ vào tích phân; phần còn lại tới $x=4$ đồ thị nằm trên trục $Ox$ và đóng góp $+S_2$.\nVậy $\\int_0^4 f(x)\\,dx=-S_1+S_2=-3+3=0$.\nÔ 1: $0$."
 },
 {
  "id": 22,
  "content": "Cho dãy số $a_n$ thỏa mãn $a_{n+1}+a_{n-1}=2a_n$ và $a_{n+2}+a_n=2a_{n+1}$ và $a_3=\\dfrac32a_2=3a_1=9$, giá trị của $a_{2026}$ bằng ______.",
  "explanation": "Từ $a_{n+1}+a_{n-1}=2a_n$ dãy $(a_n)$ là cấp số cộng. Ta có $a_3=9$, $\\dfrac32a_2=9$ nên $a_2=6$, và $3a_1=9$ nên $a_1=3$. Công sai $d=a_2-a_1=3$.\nVậy $a_{2026}=a_1+2025d=3+2025\\cdot3=6078$.\nĐáp án điền: $6078$.",
  "type": "fill_blank",
  "options": [],
  "correctAnswer": "6078"
 },
 {
  "id": 23,
  "type": "drag_drop",
  "content": "Gọi $S$ là tập tất cả các giá trị nguyên của $m$ để hàm số $y=\\log_{2025}(mx+4m+10)$ xác định trên $(-\\infty;-2)$. Tổng tất cả các giá trị của $m$ bằng [1].",
  "choices": [
   "$-36$",
   "$-15$",
   "$-20$",
   "$-10$"
  ],
  "correctAnswer": [
   "$-15$"
  ],
  "explanation": "Hàm số xác định trên $(-\\infty;-2)$ khi $mx+4m+10>0$ với mọi $x&lt;-2$.\nNếu $m>0$, khi $x\\to-\\infty$ biểu thức $\\to-\\infty$, không thỏa mãn. Nếu $m=0$, biểu thức bằng $10>0$, thỏa mãn. Nếu $m&lt;0$, biểu thức giảm khi $x$ tăng, tiến tới $2m+10$ khi $x\\to-2^-$; cần $2m+10\\ge0$ (dấu bằng vẫn được vì $x&lt;-2$ chặt nên biểu thức vẫn dương), tức $m\\ge-5$.\nVậy $m\\in[-5;0]$, các giá trị nguyên là $-5,-4,-3,-2,-1,0$, tổng bằng $-15$.\nÔ 1: $-15$."
 },
 {
  "id": 24,
  "content": "Nhà thầy Đức có một chiếc đồng hồ bị hỏng, kim phút của chiếc đồng hồ này bị mất. Tính từ lúc gần nhất mà kim giờ ở vị trí số $4$, tại thời điểm mà thầy Đức nhìn đồng hồ và thấy kim giây ở vị trí số $12$ và góc giữa kim giờ và kim giây bằng $137^\\circ$, thời gian đã trôi qua bao nhiêu phút?<br><img src='file/tsa16-cau24.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>",
  "explanation": "Kim giây ở vị trí số $12$ nghĩa là thời gian đã trôi qua là một số nguyên phút, gọi là $t$ phút kể từ lúc $4$ giờ đúng. Trong một phút kim giờ quay $0{,}5^\\circ$, nên kim giờ đã quay $120^\\circ+0{,}5t$ độ kể từ vị trí số $12$ (lúc $4$ giờ kim giờ lệch $120^\\circ$), còn kim giây ở đúng vị trí số $12$.\nGóc giữa hai kim bằng $137^\\circ$ nên $120+0{,}5t=137$, suy ra $0{,}5t=17$, $t=34$ phút.\nChọn D.",
  "type": "multiple_choice",
  "options": [
   "A. $35$",
   "B. $36$",
   "C. $37$",
   "D. $34$"
  ],
  "correctAnswer": "D"
 },
 {
  "id": 25,
  "content": "Với mọi số thực $x$, cho $f(x)=\\dfrac{4^x}{25^{x+1}}+\\dfrac{5^x}{2^{x+1}}$. Khi đó $f\\left(\\dfrac{1}{1-\\log_{10}4}\\right)=\\dfrac{m}{n}$, trong đó $m,n$ là các số nguyên dương nguyên tố cùng nhau. Giá trị của $m+n$ bằng ______.",
  "explanation": "Đặt $x_0=\\dfrac1{1-\\log_{10}4}$. Ta có $\\dfrac1{x_0}=1-\\log_{10}4=\\log_{10}\\dfrac{10}{4}=\\log_{10}\\dfrac52$, nên $\\left(\\dfrac52\\right)^{x_0}=10$, tức $5^{x_0}=10\\cdot2^{x_0}$ và $\\left(\\dfrac25\\right)^{x_0}=\\dfrac1{10}$.\nSố hạng thứ hai: $\\dfrac{5^{x_0}}{2^{x_0+1}}=\\dfrac{10\\cdot2^{x_0}}{2\\cdot2^{x_0}}=5$.\nSố hạng thứ nhất: $\\dfrac{4^{x_0}}{25^{x_0+1}}=\\dfrac1{25}\\left(\\dfrac4{25}\\right)^{x_0}=\\dfrac1{25}\\left[\\left(\\dfrac25\\right)^{x_0}\\right]^2=\\dfrac1{25}\\cdot\\dfrac1{100}=\\dfrac1{2500}$.\nVậy $f(x_0)=5+\\dfrac1{2500}=\\dfrac{12501}{2500}$, phân số tối giản nên $m+n=12501+2500=15001$.\nĐáp án điền: $15001$.",
  "type": "fill_blank",
  "options": [],
  "correctAnswer": "15001"
 },
 {
  "id": 26,
  "content": "Cho hàm đa thức $y=f(x)$ có đồ thị như hình vẽ bên.<br><img src='file/tsa16-cau26.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Xét tính đúng/sai của các mệnh đề sau.",
  "explanation": "Đọc đồ thị: $f$ có $4$ điểm cực trị (cực tiểu, cực đại, cực tiểu chạm trục hoành, cực đại), cắt trục hoành tại $3$ điểm đơn (hai điểm có hoành độ âm và điểm $x=1$) và chạm trục hoành tại $1$ điểm có hoành độ âm (nghiệm kép, cũng là điểm cực tiểu).\na) Đúng. Lấy $|f|$ lật phần đồ thị dưới trục hoành lên trên: $4$ điểm cực trị cũ vẫn là cực trị của $|f|$, và $3$ nghiệm đơn trở thành $3$ điểm cực tiểu dạng góc nhọn của $|f|$ (nghiệm kép đã là một trong $4$ cực trị cũ). Tổng cộng $4+3=7$ điểm cực trị.\nb) Đúng. Trên nửa trục $x>0$, $f$ chỉ có một điểm cực đại; đồ thị $y=f(|x|)$ đối xứng qua trục $Oy$ nên có hai điểm cực đại đối xứng nhau, và tại $x=0$ có một điểm cực tiểu dạng góc nhọn (vì $f$ đang tăng ngay bên phải $0$). Tổng cộng $3$ điểm cực trị.\nc) Sai. Đặt $g(x)=(x-1)(x-2)\\cdots(x-2026)f(x)$. Các nghiệm phân biệt của $g$ gồm $2026$ nghiệm $1,2,\\ldots,2026$ và $3$ nghiệm âm phân biệt của $f$ (nghiệm dương $x=1$ của $f$ trùng với thừa số $(x-1)$ nên $x=1$ là nghiệm kép của $g$; $f$ còn một nghiệm kép âm), tổng cộng $2029$ nghiệm phân biệt. Từ đồ thị, $f$ là đa thức bậc $5$ ($4$ điểm cực trị và $5$ nghiệm kể cả bội) nên $g$ có bậc $2031$ và $g'$ có bậc $2030$; do đó $g$ có tối đa $2030$ điểm cực trị. Mặt khác, giữa hai nghiệm phân biệt liên tiếp của $g$ có ít nhất một điểm cực trị (hàm bằng $0$ tại hai đầu và khác $0$ ở giữa): được $2028$ điểm; cộng thêm hai điểm nghiệm kép $x=1$ và nghiệm kép âm của $f$ (tại đó $g$ chạm trục hoành và là cực trị) đã đủ $2030$ điểm. Vậy $g$ có đúng $2030$ điểm cực trị, không phải $2031$.\nKết luận: a) Đúng, b) Đúng, c) Sai.",
  "type": "true_false",
  "options": [],
  "propositions": [
   "Hàm số $y=2026|f(x)|+2025$ có $7$ điểm cực trị.",
   "Hàm số $y=f(|x|)+2026$ có $3$ điểm cực trị.",
   "Hàm số $y=(x-1)(x-2)\\cdots(x-2026)\\cdot f(x)$ có $2031$ điểm cực trị."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "true",
   "2": "false"
  }
 },
 {
  "id": 27,
  "content": "Thầy Đức viết $5$ số thực bất kì lên bảng, sau đó bạn Hà lên bảng tính tổng của từng cặp số được tạo ra từ $5$ số này, kết quả thu được cho như sau:<br><span style='display:block;text-align:center;margin:10px 0;'><span style='display:inline-block;border:1px solid #374151;padding:1px 8px;margin:2px 1px;text-align:center;'>1</span><span style='display:inline-block;border:1px solid #374151;padding:1px 8px;margin:2px 1px;text-align:center;'>2</span><span style='display:inline-block;border:1px solid #374151;padding:1px 8px;margin:2px 1px;text-align:center;'>3</span><span style='display:inline-block;border:1px solid #374151;padding:1px 8px;margin:2px 1px;text-align:center;'>5</span><span style='display:inline-block;border:1px solid #374151;padding:1px 8px;margin:2px 1px;text-align:center;'>5</span><span style='display:inline-block;border:1px solid #374151;padding:1px 8px;margin:2px 1px;text-align:center;'>6</span><span style='display:inline-block;border:1px solid #374151;padding:1px 8px;margin:2px 1px;text-align:center;'>7</span><span style='display:inline-block;border:1px solid #374151;padding:1px 8px;margin:2px 1px;text-align:center;'>8</span><span style='display:inline-block;border:1px solid #374151;padding:1px 8px;margin:2px 1px;text-align:center;'>9</span><span style='display:inline-block;border:1px solid #374151;padding:1px 8px;margin:2px 1px;text-align:center;'>10</span></span> Gọi $S$ là tích tất cả các số ban đầu mà thầy Đức viết, khi đó $S+2026$ bằng ______.",
  "explanation": "Gọi $5$ số là $x_1\\le x_2\\le x_3\\le x_4\\le x_5$. Tổng nhỏ nhất là $x_1+x_2=1$, tổng nhỏ thứ hai là $x_1+x_3=2$, tổng lớn nhất là $x_4+x_5=10$, tổng lớn thứ hai là $x_3+x_5=9$.\nCộng cả $10$ tổng từng cặp, mỗi số xuất hiện $4$ lần: $4(x_1+\\cdots+x_5)=1+2+3+5+5+6+7+8+9+10=56$, nên $x_1+\\cdots+x_5=14$.\nDo đó $x_3=14-(x_1+x_2)-(x_4+x_5)=14-1-10=3$. Từ $x_1+x_3=2$ được $x_1=-1$, rồi $x_2=2$; từ $x_3+x_5=9$ được $x_5=6$, rồi $x_4=4$. Năm số là $-1,2,3,4,6$ (kiểm tra lại đủ $10$ tổng).\nTích $S=(-1)\\cdot2\\cdot3\\cdot4\\cdot6=-144$, nên $S+2026=1882$.\nĐáp án điền: $1882$.",
  "type": "fill_blank",
  "options": [],
  "correctAnswer": "1882"
 },
 {
  "id": 28,
  "content": "Trong mỗi ô vuông của một lưới $3\\times3$, thầy Đức chọn một trong hai đường chéo để đánh dấu. Có bao nhiêu cách thầy Đức có thể làm như vậy sao cho một con kiến có thể đi từ điểm $A$ đến điểm $B$, chỉ sử dụng các đường chéo đã được thầy Đức đánh dấu? Hình bên phải là một cách vẽ các đường chéo sao cho con kiến không thể đi từ $A$ đến $B$ được.<br><img src='file/tsa16-cau28.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>",
  "explanation": "Đánh dấu các đỉnh lưới bằng tọa độ $(i;j)$, $0\\le i,j\\le3$, với $A(0;0)$, $B(3;3)$. Mỗi đường chéo nối hai đỉnh có $i+j$ cùng tính chẵn lẻ. Vì $A$ và $B$ đều có $i+j$ chẵn, kiến chỉ có thể đi qua các đỉnh chẵn $(0;0),(2;0),(1;1),(3;1),(0;2),(2;2),(1;3),(3;3)$, và trong mỗi ô vuông chỉ một trong hai đường chéo nối hai đỉnh chẵn (đường chéo còn lại nối hai đỉnh lẻ, vô ích cho hành trình này).\nCác cạnh chẵn khả thi là: $A\\!-\\!(1;1)$, $(1;1)\\!-\\!(2;0)$, $(2;0)\\!-\\!(3;1)$, $(3;1)\\!-\\!(2;2)$, $(1;1)\\!-\\!(0;2)$, $(0;2)\\!-\\!(1;3)$, $(1;3)\\!-\\!(2;2)$, $(1;1)\\!-\\!(2;2)$ (ô giữa) và $(2;2)\\!-\\!B$. Mỗi ô chọn đường chéo chẵn hay đường chéo lẻ là một lựa chọn độc lập.\nMuốn đi được từ $A$ tới $B$ bắt buộc phải chọn cạnh $A\\!-\\!(1;1)$ và cạnh $(2;2)\\!-\\!B$, và $(1;1)$ phải nối được tới $(2;2)$ qua $7$ cạnh còn lại: hoặc đi thẳng qua ô giữa, hoặc đi vòng dưới $(1;1)\\!-\\!(2;0)\\!-\\!(3;1)\\!-\\!(2;2)$, hoặc đi vòng trên $(1;1)\\!-\\!(0;2)\\!-\\!(1;3)\\!-\\!(2;2)$.\nSố cách chọn $7$ cạnh còn lại mà $(1;1)$ không nối được tới $(2;2)$ là: không chọn cạnh giữa ($1$ cách), vòng dưới không đủ cả $3$ cạnh ($2^3-1=7$ cách), vòng trên không đủ cả $3$ cạnh ($7$ cách), tổng $1\\cdot7\\cdot7=49$ cách. Vậy số cách nối được là $2^7-49=128-49=79$.\nChọn D.",
  "type": "multiple_choice",
  "options": [
   "A. $72$",
   "B. $69$",
   "C. $78$",
   "D. $79$"
  ],
  "correctAnswer": "D"
 },
 {
  "id": 29,
  "content": "Cho $P$ là một đa giác lồi có $2025$ cạnh. Dựng $2025$ đường tròn có cùng bán kính, mỗi đường tròn có tâm đặt tại một đỉnh của $P$, sao cho không có hai đường tròn nào chồng lên nhau và mỗi đường tròn được miền trong đa giác chia làm $2$ phần. Gọi $a$ là diện tích phần nằm trong $P$ được các đường tròn che phủ và $A$ là tổng diện tích của toàn bộ $2025$ đường tròn. Dưới đây là ví dụ cho tam giác.<br><img src='file/tsa16-cau29.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Giá trị của $\\dfrac{a}{A}$ có thể viết dưới dạng phân số tối giản $\\dfrac{m}{n}$. Giá trị của $m+n$ bằng ______.",
  "explanation": "Mỗi đường tròn tâm tại một đỉnh của đa giác lồi $P$ bị miền trong đa giác cắt thành một hình quạt có góc ở tâm bằng góc trong của đa giác tại đỉnh đó. Các đường tròn không chồng lên nhau nên diện tích phần được che phủ là tổng diện tích các hình quạt: $a=\\dfrac{r^2}{2}\\cdot(\\text{tổng các góc trong})$, với $r$ là bán kính chung.\nTổng các góc trong của đa giác $2025$ cạnh bằng $(2025-2)\\pi=2023\\pi$ (radian), nên $a=\\dfrac{r^2}{2}\\cdot2023\\pi$. Tổng diện tích $2025$ đường tròn là $A=2025\\pi r^2$.\nVậy $\\dfrac{a}{A}=\\dfrac{2023}{2\\cdot2025}=\\dfrac{2023}{4050}$, phân số tối giản, nên $m+n=2023+4050=6073$.\nĐáp án điền: $6073$.",
  "type": "fill_blank",
  "options": [],
  "correctAnswer": "6073"
 },
 {
  "id": 30,
  "type": "drag_drop",
  "content": "Số bộ ba số nguyên dương có thứ tự $(a,b,c)$ thỏa mãn $\\left(a^b\\right)^c=2025^{2025}$ là [1].",
  "choices": [
   "$270$",
   "$135$",
   "$405$",
   "$540$"
  ],
  "correctAnswer": [
   "$270$"
  ],
  "explanation": "$2025=3^4\\cdot5^2$ nên $(a^b)^c=a^{bc}=2025^{2025}=3^{8100}\\cdot5^{4050}$. Viết $a=3^x5^y$ với $x,y$ nguyên dương (a không có thừa số nguyên tố khác), ta cần $bc\\cdot x=8100$ và $bc\\cdot y=4050$, suy ra $x=2y$. Đặt $y=t$ thì $a=45^t$ và $bc=\\dfrac{4050}{t}$, với $t$ là ước của $4050$.\nVới mỗi ước $t$ của $4050$, số cặp có thứ tự $(b,c)$ nguyên dương thỏa mãn $bc=\\dfrac{4050}{t}$ bằng số ước $d\\!\\left(\\dfrac{4050}{t}\\right)$. Tổng cần đếm là $\\sum_{s\\mid4050}d(s)$ với $s=\\dfrac{4050}{t}$ chạy qua mọi ước của $4050=2\\cdot3^4\\cdot5^2$.\nHàm $s\\mapsto\\sum_{d\\mid s}1$ cộng dồn theo từng lũy thừa nguyên tố: với số mũ $e$, đóng góp là $1+2+\\cdots+(e+1)=\\dfrac{(e+1)(e+2)}2$. Vậy tổng bằng $\\dfrac{2\\cdot3}{2}\\cdot\\dfrac{5\\cdot6}{2}\\cdot\\dfrac{3\\cdot4}{2}=3\\cdot15\\cdot6=270$.\nÔ 1: $270$."
 },
 {
  "id": 31,
  "content": "Cho hàm số $y=f(x)$ liên tục trên đoạn $[1;2]$ thỏa mãn $f(1)=1,\\quad xf'(x)-f(x)=x^2,\\ \\forall x\\in[1;2]$. Khi đó $\\int_1^2 f(x)\\,dx$ bằng",
  "explanation": "Từ $xf'(x)-f(x)=x^2$ với $x\\in[1;2]$, chia hai vế cho $x^2$: $\\dfrac{xf'(x)-f(x)}{x^2}=1$, tức $\\left(\\dfrac{f(x)}{x}\\right)'=1$. Vậy $\\dfrac{f(x)}{x}=x+C$, và $f(1)=1$ cho $C=0$, nên $f(x)=x^2$.\nDo đó $\\int_1^2 f(x)\\,dx=\\int_1^2x^2dx=\\left[\\dfrac{x^3}{3}\\right]_1^2=\\dfrac83-\\dfrac13=\\dfrac73$.\nChọn A.",
  "type": "multiple_choice",
  "options": [
   "A. $\\dfrac73$",
   "B. $\\dfrac{10}{3}$",
   "C. $\\dfrac32$",
   "D. $\\dfrac52$"
  ],
  "correctAnswer": "A"
 },
 {
  "id": 32,
  "content": "Trong hình vẽ dưới đây, có bao nhiêu cách chọn ra $5$ viên gạch, mỗi hàng chọn đúng $1$ viên, sao cho bất kỳ hai viên gạch nào được chọn ở hai hàng kề nhau thì đều kề nhau?<br><img src='file/tsa16-cau32.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>",
  "explanation": "Đánh số các viên gạch trong hàng lẻ (hàng $1,3,5$) là $1,\\ldots,5$ và trong hàng chẵn (hàng $2,4$, lệch nửa viên) là $1,\\ldots,4$. Viên số $k$ ở hàng chẵn kề với viên $k$ và $k+1$ ở hàng lẻ kề bên; viên số $k$ ở hàng lẻ kề với viên $k-1$ và $k$ ở hàng chẵn kề bên.\nĐếm bằng quy hoạch động: gọi vectơ hàng là số cách chọn tới từng viên của hàng đó. Hàng $1$: $(1,1,1,1,1)$. Hàng $2$: mỗi viên nhận từ hai viên kề phía trên: $(2,2,2,2)$. Hàng $3$: $(2,4,4,4,2)$. Hàng $4$: $(6,8,8,6)$. Hàng $5$: $(6,14,16,14,6)$.\nTổng số cách là $6+14+16+14+6=56$.\nChọn C.",
  "type": "multiple_choice",
  "options": [
   "A. $61$",
   "B. $62$",
   "C. $56$",
   "D. $58$"
  ],
  "correctAnswer": "C"
 },
 {
  "id": 33,
  "content": "Cho $N=\\underbrace{11111111111111\\ldots1}_{2026\\text{ chữ số }1}$. Khi tính $N^2$ thì xét tính đúng/sai của các mệnh đề sau.",
  "explanation": "Viết $N=\\sum_{i=0}^{2025}10^i$. Khi bình phương, hệ số của $10^j$ trước khi nhớ là $c_j=j+1$ với $0\\le j\\le2025$ và $c_j=4051-j$ với $2026\\le j\\le4050$.\nXét phần $j\\le2025$ theo từng khối $9$: tại $j=9q$ ($q\\ge1$) số nhớ vào là $q-1$, tổng $c_j+(q-1)=(9q+1)+(q-1)=10q$ nên chữ số là $0$, nhớ ra $q$; tại $j=9q+r$ với $1\\le r\\le8$, tổng là $(9q+r+1)+q=10q+r+1$ nên chữ số là $r+1$, nhớ ra $q$. (Kiểm tra khối đầu: $j=0,\\ldots,8$ cho các chữ số $1,2,\\ldots,9$.)\na) Đúng. Vị trí thứ $2024$ từ bên phải ứng với $j=2023=9\\cdot224+7$, chữ số là $7+1=8$.\nb) Đúng. Vị trí thứ $2028$ ứng với $j=2027$. Tại $j=2025=9\\cdot225$: tổng $2026+224=2250$, chữ số $0$, nhớ ra $225$. Tại $j=2026$: $c_{2026}=2025$, tổng $2025+225=2250$, chữ số $0$, nhớ ra $225$. Tại $j=2027$: $c_{2027}=2024$, tổng $2024+225=2249$, chữ số là $9$.\nKết luận: a) Đúng, b) Đúng.",
  "type": "true_false",
  "options": [],
  "propositions": [
   "Chữ số ở vị trí thứ $2024$ tính từ bên phải sang là $8$.",
   "Chữ số ở vị trí thứ $2028$ tính từ bên phải sang là $9$."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "true"
  }
 },
 {
  "id": 34,
  "type": "drag_drop",
  "content": "Cho hai điểm $P$ và $Q$ nằm trên đồ thị hàm số $y=2^x$. Gọi $k$ là hệ số góc của đường thẳng $PQ$. Đường thẳng có hệ số góc là $(-k)$ đi qua $P$, cắt trục $Ox,Oy$ lần lượt tại hai điểm $A$ và $B$. Đường thẳng có hệ số góc là $(-k)$ đi qua $Q$, cắt trục $Ox$ tại điểm $C$. Quan sát hình vẽ mô tả bên phải. Biết rằng $AB=4PB,\\quad CQ=3AB$.<br><img src='file/tsa16-cau34.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Giá trị của biểu thức $36(x_P+x_Q)$ bằng [1] (trong đó $x_P$ là hoành độ điểm $P$ và $x_Q$ là hoành độ điểm $Q$).",
  "choices": [
   "$36$",
   "$72$",
   "$88$",
   "$54$"
  ],
  "correctAnswer": [
   "$88$"
  ],
  "explanation": "Đặt $P(p;2^p)$, $Q(q;2^q)$; từ hình vẽ $0&lt;p&lt;q$ và hệ số góc $k=\\dfrac{2^q-2^p}{q-p}>0$. Các đường thẳng có hệ số góc $-k$ nên độ dài đoạn trên chúng tỉ lệ với hình chiếu ngang (hệ số $\\sqrt{1+k^2}$ chung).\nĐường thẳng qua $P$ cắt $Ox$ tại $A$ với $x_A=p+\\dfrac{2^p}{k}$. Vì $AB=4PB$ và hình chiếu ngang của $PB$ là $p$, hình chiếu ngang của $AB$ là $x_A$, nên $x_A=4p$, tức $\\dfrac{2^p}{k}=3p$ (1).\nĐường thẳng qua $Q$ cắt $Ox$ tại $C$ với hình chiếu ngang của $CQ$ là $\\dfrac{2^q}{k}$. Vì $CQ=3AB$ nên $\\dfrac{2^q}{k}=3x_A=12p$ (2).\nTừ (1) $k=\\dfrac{2^p}{3p}$; thay vào (2): $2^q=12pk=4\\cdot2^p=2^{p+2}$, nên $q=p+2$. Khi đó $k=\\dfrac{2^{p+2}-2^p}{2}=\\dfrac{3\\cdot2^p}{2}$. So với $k=\\dfrac{2^p}{3p}$ được $\\dfrac1{3p}=\\dfrac32$, nên $p=\\dfrac29$, $q=\\dfrac{20}9$.\nVậy $36(x_P+x_Q)=36\\cdot\\dfrac{22}9=88$.\nÔ 1: $88$."
 },
 {
  "id": 35,
  "content": "Thầy Đức điền các số tự nhiên bắt đầu từ $1$ vào một bảng như hình vẽ bên dưới. Tiếp theo thầy loại bỏ các số là bội của $3$ và bội của $4$ rồi sắp xếp các số còn lại theo thứ tự tăng dần để tạo thành dãy số $\\{a_n\\}:1,2,5,7,10,11,13,14,\\ldots$<br><img src='file/tsa16-cau35.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Trong hình vẽ nếu $a_{2007}$ nằm ở hàng $i$, cột $j$, thì giá trị của $i+j$ bằng ______.",
  "explanation": "Dãy $(a_n)$ gồm các số không chia hết cho $3$ cũng không chia hết cho $4$. Trong mỗi khối $12$ số liên tiếp có đúng $6$ số như vậy, với các dư $1,2,5,7,10,11$ modulo $12$.\n$2007=6\\cdot334+3$ nên $a_{2007}$ là số thứ ba trong khối thứ $335$, tức $a_{2007}=12\\cdot334+5=4013$.\nBảng có $10$ cột, số $4013$ nằm ở hàng $\\left\\lceil\\dfrac{4013}{10}\\right\\rceil=402$, cột $3$ (vì $4013=402\\cdot10-7$, tức cột $10-7=3$). Vậy $i+j=402+3=405$.\nĐáp án điền: $405$.",
  "type": "fill_blank",
  "options": [],
  "correctAnswer": "405"
 },
 {
  "id": 36,
  "type": "drag_drop",
  "content": "Trong biểu thức sau mỗi dấu hỏi được thay thế ngẫu nhiên bởi dấu $+$ (cộng) hoặc dấu $-$ (trừ): $\\left(2\\ ?\\ 0\\ ?\\ 2\\ ?\\ 5\\right)\\left(2\\ ?\\ 0\\ ?\\ 2\\ ?\\ 5\\right)\\left(2\\ ?\\ 0\\ ?\\ 2\\ ?\\ 5\\right)\\left(2\\ ?\\ 0\\ ?\\ 2\\ ?\\ 5\\right)$. Xác suất để giá trị của biểu thức thu được bằng $2025$ có thể viết được dưới dạng phân số tối giản $\\dfrac{a}{b}$. Giá trị của $a+b$ bằng [1].",
  "choices": [
   "$63$",
   "$65$",
   "$67$",
   "$69$"
  ],
  "correctAnswer": [
   "$67$"
  ],
  "explanation": "Mỗi thừa số có dạng $2\\pm0\\pm2\\pm5$; dấu trước số $0$ không ảnh hưởng giá trị. Bốn giá trị có thể của một thừa số, mỗi giá trị ứng với $2$ trong $8$ cách chọn dấu nên đồng khả năng, là: $2+2+5=9$, $2+2-5=-1$, $2-2+5=5$, $2-2-5=-5$.\nTích của bốn thừa số bằng $2025=3^4\\cdot5^2$. Thừa số $9=3^2$ là thừa số duy nhất chứa thừa số $3$ nên cần đúng hai thừa số $9$; hai thừa số còn lại phải nhân thành $25$, tức cả hai bằng $5$ hoặc cả hai bằng $-5$.\nSố dãy giá trị thỏa mãn: chọn vị trí cho hai số $9$ có $C_4^2=6$ cách cho trường hợp $(9,9,5,5)$ và $6$ cách cho $(9,9,-5,-5)$, tổng $12$ trong $4^4=256$ dãy đồng khả năng. Xác suất bằng $\\dfrac{12}{256}=\\dfrac3{64}$, nên $a+b=3+64=67$.\nÔ 1: $67$."
 },
 {
  "id": 37,
  "content": "Bạn Hà gõ một số nào đó trên máy tính cầm tay và trên màn hình hiện ra một số có ba chữ số. Bạn Đức, ngồi đối diện với bạn Hà và nhận thấy rằng từ góc nhìn của mình (lật ngược máy tính), con số đó là một số có ba chữ số và lớn hơn số mà bạn Hà đã gõ đúng $369$ đơn vị. Hình vẽ dưới mô tả các số hiển thị trên màn hình máy tính của bạn Hà.<br><img src='file/tsa16-cau37.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Số mà bạn Hà đã gõ là ______.",
  "explanation": "Trên màn hình bảy đoạn, khi lật ngược máy tính: $0,2,5,8$ giữ nguyên, $6$ thành $9$, $9$ thành $6$, còn $1,3,4,7$ trở thành hình không phải chữ số. Gọi số Hà gõ là $\\overline{abc}$ và $\\varphi$ là phép biến đổi chữ số khi lật ngược; số Đức nhìn thấy là $\\overline{\\varphi(c)\\varphi(b)\\varphi(a)}$, lớn hơn số ban đầu $369$.\nXét hàng trăm: $\\varphi(c)-a$ bằng $3$ hoặc $4$. Nếu bằng $3$ thì phần còn lại phải bù $69$, nhưng $10(\\varphi(b)-b)+(\\varphi(a)-c)$ tối đa là $10\\cdot3+9=39$ (vì $\\varphi(b)-b\\in\\{-3,0,3\\}$), không thể. Vậy $\\varphi(c)-a=4$ và $10(\\varphi(b)-b)+(\\varphi(a)-c)=-31$, buộc $\\varphi(b)-b=-3$ (tức $b=9$) và $\\varphi(a)-c=-1$.\nCác cặp $(a,\\varphi(c))$ với hiệu $4$ và chữ số hợp lệ là $(2,6)$ và $(5,9)$, ứng với $c=9$ và $c=6$. Kiểm tra $\\varphi(a)-c=-1$: $a=2,c=9$ cho $2-9=-7$ (loại); $a=5,c=6$ cho $5-6=-1$ (nhận).\nSố Hà gõ là $596$ (lật ngược thành $965=596+369$).\nĐáp án điền: $596$.",
  "type": "fill_blank",
  "options": [],
  "correctAnswer": "596"
 },
 {
  "id": 38,
  "content": "Trong không gian, cho hai mặt phẳng $(\\alpha)$ và $(\\beta)$ hợp với nhau một góc $60^\\circ$. Trên mặt phẳng $(\\alpha)$ lấy điểm $A$, gọi $A'$ là hình chiếu của $A$ lên mặt phẳng $(\\beta)$. Trên mặt phẳng $(\\beta)$ lấy điểm $B$, gọi $B'$ là hình chiếu của $B$ lên mặt phẳng $(\\alpha)$. Biết rằng $AA'=\\sqrt3,\\quad BB'=\\sqrt3,\\quad A'B'=\\sqrt2$. Thể tích của tứ diện $AA'B'B$ bằng bao nhiêu?<br><img src='file/tsa16-cau38.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"45,150 190,35 300,35 155,150\" fill=\"rgba(219,39,119,.10)\" stroke=\"none\"/><polygon points=\"45,215 190,125 300,125 155,215\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\"/><line x1=\"35\" y1=\"158\" x2=\"305\" y2=\"108\" stroke=\"#dc2626\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"205\" y1=\"45\" x2=\"205\" y2=\"175\" stroke=\"#111827\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"85\" y1=\"205\" x2=\"125\" y2=\"95\" stroke=\"#111827\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"205\" y1=\"175\" x2=\"125\" y2=\"95\" stroke=\"#059669\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"205\" y1=\"45\" x2=\"85\" y2=\"205\" stroke=\"#93c5fd\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"205\" y1=\"45\" x2=\"125\" y2=\"95\" stroke=\"#93c5fd\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"205\" y1=\"175\" x2=\"85\" y2=\"205\" stroke=\"#93c5fd\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><polyline points=\"205,160 190,160 190,175\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><circle cx=\"205\" cy=\"45\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"205\" cy=\"175\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"85\" cy=\"205\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"125\" cy=\"95\" r=\"3.2\" fill=\"#d97706\"/><text x=\"213\" y=\"41\" font-size=\"15\" fill=\"#111827\">A</text><text x=\"213\" y=\"180\" font-size=\"15\" fill=\"#111827\">A′</text><text x=\"67\" y=\"213\" font-size=\"15\" fill=\"#111827\">B</text><text x=\"101\" y=\"91\" font-size=\"15\" fill=\"#111827\">B′</text><text x=\"282\" y=\"55\" font-size=\"15\" fill=\"#9d174d\">(α)</text><text x=\"282\" y=\"150\" font-size=\"15\" fill=\"#1e3a8a\">(β)</text></svg></div>\nĐặt hệ tọa độ với giao tuyến của $(\\alpha)$ và $(\\beta)$ là trục $Ox$, mặt phẳng $(\\beta)$ là $z=0$, và $(\\alpha)$ tạo góc $60^\\circ$ với $(\\beta)$ nên có hướng trong mặt phẳng $Oyz$ là $\\left(0;\\dfrac12;\\dfrac{\\sqrt3}{2}\\right)$.\nViết $A\\left(x_1;\\dfrac{s}{2};\\dfrac{s\\sqrt3}{2}\\right)$ thuộc $(\\alpha)$, khi đó hình chiếu của $A$ lên $(\\beta)$ là $A'\\left(x_1;\\dfrac{s}{2};0\\right)$ và $AA'=\\dfrac{|s|\\sqrt3}{2}=\\sqrt3$ nên $|s|=2$.\nViết $B(x_2;t;0)$ thuộc $(\\beta)$; khoảng cách từ $B$ tới $(\\alpha)$ là $|t|\\sin60^\\circ=\\sqrt3$ nên $|t|=2$, và hình chiếu $B'=\\left(x_2;\\dfrac{t}{4};\\dfrac{t\\sqrt3}{4}\\right)$.\nTừ $A'B'=\\sqrt2$: $(x_2-x_1)^2+\\left(\\dfrac{t}{4}-\\dfrac{s}{2}\\right)^2+\\dfrac{3t^2}{16}=2$. Nếu $s,t$ trái dấu thì $\\left(\\dfrac{t}{4}-\\dfrac{s}{2}\\right)^2+\\dfrac{3t^2}{16}=\\dfrac94+\\dfrac34=3>2$, không thể. Vậy $s,t$ cùng dấu, biểu thức đó bằng $\\dfrac14+\\dfrac34=1$ và $|x_2-x_1|=1$.\nLấy $s=t=2$, $x_1=0$, $x_2=1$ (các trường hợp còn lại đối xứng): $A(0;1;\\sqrt3)$, $A'(0;1;0)$, $B(1;2;0)$, $B'\\left(1;\\dfrac12;\\dfrac{\\sqrt3}{2}\\right)$. Thể tích tứ diện bằng $\\dfrac16\\left|\\det(\\overrightarrow{AA'},\\overrightarrow{AB},\\overrightarrow{AB'})\\right|=\\dfrac16\\cdot\\dfrac{3\\sqrt3}{2}=\\dfrac{\\sqrt3}{4}$.\nChọn C.",
  "type": "multiple_choice",
  "options": [
   "A. $\\dfrac{\\sqrt3}{2}$",
   "B. $\\dfrac{\\sqrt3}{3}$",
   "C. $\\dfrac{\\sqrt3}{4}$",
   "D. $\\dfrac{\\sqrt3}{5}$"
  ],
  "correctAnswer": "C"
 },
 {
  "id": 39,
  "content": "Cho hàm số $f(x)=(x-1)|x-a|$ có giá trị cực đại bằng $1$. Biết rằng $\\int_0^4 f(x)\\,dx$ có thể viết được dưới dạng phân số tối giản $\\dfrac{m}{n}$. Giá trị $m+n$ bằng ______.",
  "explanation": "Xét $f(x)=(x-1)|x-a|$.\nNếu $a&lt;1$: tại $x=a$, đạo hàm trái bằng $1-a>0$ và đạo hàm phải bằng $a-1&lt;0$, nên $x=a$ là điểm cực đại với giá trị $f(a)=0$; cực trị còn lại là cực tiểu. Giá trị cực đại bằng $0\\ne1$, loại. Nếu $a=1$, $f(x)=(x-1)|x-1|$ đơn điệu tăng, không có cực đại, loại.\nNếu $a>1$: trên $x&lt;a$, $f(x)=(x-1)(a-x)$ là parabol lõm có đỉnh tại $x=\\dfrac{a+1}{2}\\in(1;a)$, là điểm cực đại với giá trị $f\\left(\\dfrac{a+1}{2}\\right)=\\left(\\dfrac{a-1}{2}\\right)^2$. Đặt bằng $1$ được $a-1=2$, tức $a=3$.\nKhi đó $\\int_0^4(x-1)|x-3|dx=\\int_0^3(x-1)(3-x)dx+\\int_3^4(x-1)(x-3)dx$. Tích phân đầu: $\\int_0^3(-x^2+4x-3)dx=\\left[-\\dfrac{x^3}{3}+2x^2-3x\\right]_0^3=0$. Tích phân sau: $\\int_3^4(x^2-4x+3)dx=\\left[\\dfrac{x^3}{3}-2x^2+3x\\right]_3^4=\\dfrac43$.\nVậy tích phân bằng $\\dfrac43$, $m+n=4+3=7$.\nĐáp án điền: $7$.",
  "type": "fill_blank",
  "options": [],
  "correctAnswer": "7"
 },
 {
  "id": 40,
  "content": "Thầy Đức muốn thiết kế một chiếc bàn bằng cách sử dụng một tấm kính hình chữ nhật và ba trụ đỡ là ba khối nón giống hệt nhau có cùng bán kính bằng $5$. Các hình nón được đặt sao cho mặt đáy của chúng cùng nằm trên một mặt phẳng và tiếp xúc với nhau, đỉnh nón đỡ mặt dưới của tấm kính. Để trang trí cho chiếc bàn được đẹp hơn, thầy Đức muốn thiết kế một quả cầu đèn led bằng nhựa để đặt vào phần không gian ở dưới mặt kính đồng thời tiếp xúc với ba khối nón và tiếp xúc với cả mặt dưới của tấm kính. Biết rằng chiếc bàn có chiều cao bằng $12$ và giả sử rằng độ dày của tấm kính không đáng kể. Xét tính đúng/sai của các mệnh đề sau.<br><img src='file/tsa16-cau40.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 230\" width=\"320\" height=\"230\" style=\"max-width:100%;height:auto\"><line x1=\"25\" y1=\"35\" x2=\"300\" y2=\"35\" stroke=\"#111827\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"85,35 35,205 135,205\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\"/><line x1=\"85\" y1=\"35\" x2=\"35\" y2=\"205\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"85\" y1=\"35\" x2=\"135\" y2=\"205\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"35\" y1=\"205\" x2=\"135\" y2=\"205\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"85\" y1=\"35\" x2=\"85\" y2=\"205\" stroke=\"#93c5fd\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><circle cx=\"165\" cy=\"95\" r=\"60\" fill=\"rgba(219,39,119,.14)\" stroke=\"#9d174d\" stroke-width=\"2\"/><circle cx=\"165\" cy=\"95\" r=\"3.2\" fill=\"#9d174d\"/><line x1=\"165\" y1=\"95\" x2=\"165\" y2=\"35\" stroke=\"#9d174d\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"4 3\"/><text x=\"13\" y=\"27\" font-size=\"15\" fill=\"#111827\">đỉnh nón</text><text x=\"183\" y=\"27\" font-size=\"15\" fill=\"#111827\">mặt kính</text><text x=\"172\" y=\"70\" font-size=\"15\" fill=\"#9d174d\">R</text></svg></div>\nMỗi khối nón có bán kính đáy $r=5$, chiều cao bằng chiều cao bàn $h=12$, đường sinh $\\ell=\\sqrt{r^2+h^2}=\\sqrt{25+144}=13$.\na) Sai. Diện tích toàn phần một khối nón là $\\pi r^2+\\pi r\\ell=\\pi\\cdot5\\cdot(5+13)=90\\pi$; ba khối nón có tổng diện tích toàn phần $270\\pi$, không phải $130\\pi$.\nb) Đúng. Tâm ba đáy nón tạo thành tam giác đều cạnh $10$ (các đáy tiếp xúc nhau), quả cầu nằm giữa ba nón nên tâm của nó nằm trên trục đối xứng, cách mỗi trục nón một khoảng bằng bán kính đường tròn ngoại tiếp tam giác đều cạnh $10$, tức $d=\\dfrac{10}{\\sqrt3}$. Gọi bán kính quả cầu là $R$; quả cầu tiếp xúc mặt dưới tấm kính nên tâm nó thấp hơn mặt kính một khoảng $R$.\nNửa góc ở đỉnh nón $\\alpha$ thỏa mãn $\\tan\\alpha=\\dfrac5{12}$, nên $\\sin\\alpha=\\dfrac5{13}$, $\\cos\\alpha=\\dfrac{12}{13}$. Trong mặt phẳng qua trục một nón và tâm quả cầu, khoảng cách từ tâm quả cầu tới đường sinh của nón là $d\\cos\\alpha-R\\sin\\alpha$; quả cầu tiếp xúc nón nên khoảng cách này bằng $R$: $\\dfrac{12d}{13}-\\dfrac{5R}{13}=R$, suy ra $R=\\dfrac{12d}{18}=\\dfrac{2d}{3}=\\dfrac{20}{3\\sqrt3}=\\dfrac{20\\sqrt3}{9}$.\nVậy $a=20$, $b=3$, $c=9$ và $a+b+c=32$.\nKết luận: a) Sai, b) Đúng.",
  "type": "true_false",
  "options": [],
  "propositions": [
   "Tổng diện tích toàn phần của $3$ khối nón bằng $130\\pi$.",
   "Biết rằng bán kính quả cầu có thể viết được dưới dạng $\\dfrac{a\\sqrt b}{c}$ với $b$ là số nguyên tố đồng thời $\\dfrac{a}{c}$ là phân số tối giản. Giá trị của $a+b+c$ bằng $32$."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "true"
  }
 }
];
