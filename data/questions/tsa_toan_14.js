// Câu hỏi của đề tsa_toan_14
(window.allExamsData = window.allExamsData || {})["tsa_toan_14"] = [
 {
  "id": 1,
  "content": "Cho hàm số $y=f(x)$ có bảng biến thiên như hình vẽ dưới.<br><img src='file/tsa14-cau01.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Số điểm cực trị của đồ thị $y=f(x)$ là",
  "explanation": "Từ bảng biến thiên, $f'$ đổi dấu tại ba điểm $x=-1$, $x=0$, $x=1$:\n$f'$ đổi dấu $-\\to+$ tại $x=-1$ (cực tiểu, $f(-1)=1$), $+\\to-$ tại $x=0$ (cực đại, $f(0)=2$), $-\\to+$ tại $x=1$ (cực tiểu, $f(1)=1$).\nVậy đồ thị có $3$ điểm cực trị.\nChọn B.",
  "type": "multiple_choice",
  "options": [
   "A. $2$",
   "B. $3$",
   "C. $6$",
   "D. $1$"
  ],
  "correctAnswer": "B"
 },
 {
  "id": 2,
  "content": "Trong không gian $Oxyz$, tìm tất cả các giá trị của $m$ để phương trình $x^2+y^2+z^2-2x-2y-4z+m=0$ là phương trình của một mặt cầu.",
  "explanation": "Viết lại phương trình: $(x-1)^2+(y-1)^2+(z-2)^2=1+1+4-m=6-m$.\nĐây là phương trình mặt cầu khi và chỉ khi vế phải dương: $6-m>0$, tức $m&lt;6$ (khi đó tâm $(1;1;2)$, bán kính $\\sqrt{6-m}$).\nChọn B.",
  "type": "multiple_choice",
  "options": [
   "A. $m\\ge 6$",
   "B. $m&lt;6$",
   "C. $m\\le 6$",
   "D. $m>6$"
  ],
  "correctAnswer": "B"
 },
 {
  "id": 3,
  "type": "drag_drop",
  "content": "Hệ thống giao thông nối các tỉnh $A,B,C,D,E,F$ và $G$ như hình vẽ, trong đó chữ số ghi trên mỗi đoạn là số con đường đi giữa hai tỉnh. Số cách di chuyển từ tỉnh $A$ đến tỉnh $G$ mà qua các tỉnh khác chỉ một lần bằng [1].<br><img src='file/tsa14-cau03.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>",
  "choices": [
   "$1890$",
   "$2538$",
   "$1680$",
   "$2718$"
  ],
  "correctAnswer": [
   "$2538$"
  ],
  "explanation": "Mọi đường đi từ $A$ đến $G$ không lặp lại tỉnh đều phải qua $D$ (điểm nối duy nhất giữa hai nửa sơ đồ).\nTừ $A$ đến $D$: qua $B$ có $2\\cdot3=6$ cách, qua $C$ có $8\\cdot6=48$ cách, tổng $54$ cách.\nTừ $D$ đến $G$: qua $E$ có $5\\cdot7=35$ cách, qua $F$ có $3\\cdot4=12$ cách, tổng $47$ cách.\nTheo quy tắc nhân, số cách đi là $54\\cdot47=2538$.\nĐiền vào ô [1]: $2538$."
 },
 {
  "id": 4,
  "content": "Trong không gian $Oxyz$, cho hai điểm $A(-1;0;1)$, $B(-2;1;1)$. Phương trình mặt phẳng trung trực của đoạn $AB$ là",
  "explanation": "Trung điểm của $AB$ là $I\\left(-\\dfrac32;\\dfrac12;1\\right)$ và $\\overrightarrow{AB}=(-1;1;0)$ là vectơ pháp tuyến của mặt phẳng trung trực.\nPhương trình: $-1\\left(x+\\dfrac32\\right)+1\\left(y-\\dfrac12\\right)+0(z-1)=0$, tức $-x+y-2=0$, hay $x-y+2=0$.\nChọn B.",
  "type": "multiple_choice",
  "options": [
   "A. $-x+y+2=0$",
   "B. $x-y+2=0$",
   "C. $x-y-2=0$",
   "D. $x-y+1=0$"
  ],
  "correctAnswer": "B"
 },
 {
  "id": 5,
  "content": "Trong không gian $Oxyz$, đường thẳng $d:\\begin{cases}x=2+3t\\\\y=-1-4t\\\\z=5t\\end{cases}$ đi qua điểm nào sau đây?",
  "explanation": "Với $t=0$ ta được điểm $(2;-1;0)$ thuộc $d$.\nKiểm tra các điểm còn lại: $M(8;9;10)$ cho $t=2$ từ hoành độ nhưng $y=-1-8=-9\\ne9$; $M(5;5;5)$ cho $t=1$ nhưng $y=-5\\ne5$; $(3;-4;5)$ là vectơ chỉ phương, không phải điểm của $d$ (từ $z=5t$ được $t=1$ thì $x=5\\ne3$).\nChọn D.",
  "type": "multiple_choice",
  "options": [
   "A. $M(8;9;10)$",
   "B. $M(5;5;5)$",
   "C. $M(3;-4;5)$",
   "D. $M(2;-1;0)$"
  ],
  "correctAnswer": "D"
 },
 {
  "id": 6,
  "content": "Cho cấp số nhân $(u_n)$ với $u_1=2$ và $u_8=256$. Công bội của cấp số nhân đã cho bằng",
  "explanation": "$u_8=u_1q^7$ nên $256=2q^7$, suy ra $q^7=128=2^7$, vậy $q=2$.\nChọn A.",
  "type": "multiple_choice",
  "options": [
   "A. $2$",
   "B. $6$",
   "C. $4$",
   "D. $\\dfrac14$"
  ],
  "correctAnswer": "A"
 },
 {
  "id": 7,
  "content": "Cho hàm số $y=\\cot(\\sin x)$ có đồ thị $(C)$. Xét tính đúng/sai của các mệnh đề sau:",
  "explanation": "Tập xác định: $\\cot(\\sin x)$ xác định khi $\\sin x\\ne k\\pi$; vì $|\\sin x|\\le1$ nên chỉ cần $\\sin x\\ne0$, tập này đối xứng qua $0$.\na) $f(-x)=\\cot(\\sin(-x))=\\cot(-\\sin x)=-\\cot(\\sin x)=-f(x)$, nên $f$ là hàm lẻ, không phải hàm chẵn. Mệnh đề a) Sai.\nb) $\\cot(\\sin x)=0$ khi $\\sin x=\\dfrac\\pi2+k\\pi$, nhưng $|\\sin x|\\le1&lt;\\dfrac\\pi2$ nên không có $x$ nào thỏa mãn; đồ thị không cắt trục hoành. Mệnh đề b) Đúng.\nVậy a) Sai, b) Đúng.",
  "type": "true_false",
  "options": [],
  "propositions": [
   "Hàm số đã cho là hàm số chẵn.",
   "Số giao điểm của $(C)$ và trục hoành là $0$."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "true"
  }
 },
 {
  "id": 8,
  "content": "Cho hàm số $f(x)=\\sqrt{x-8}$. Chọn ngẫu nhiên một số nguyên $y$ từ $1$ đến $100$. Tính xác suất để $f(f(y))>0$.",
  "explanation": "$f(f(y))=\\sqrt{\\sqrt{y-8}-8}$ xác định và dương khi $\\sqrt{y-8}>8$ (nếu $\\sqrt{y-8}=8$ thì $f(f(y))=0$, không thỏa mãn dấu $>$).\n$\\sqrt{y-8}>8\\iff y-8>64\\iff y>72$.\nVới $y$ nguyên từ $1$ đến $100$, các giá trị thỏa mãn là $73,74,\\ldots,100$: có $28$ số.\nXác suất bằng $\\dfrac{28}{100}=\\dfrac7{25}$.\nChọn C.",
  "type": "multiple_choice",
  "options": [
   "A. $\\dfrac15$",
   "B. $\\dfrac{3}{10}$",
   "C. $\\dfrac{7}{25}$",
   "D. $\\dfrac25$"
  ],
  "correctAnswer": "C"
 },
 {
  "id": 9,
  "type": "drag_drop",
  "content": "Cho hình chóp $S.ABC$ có $SA\\perp(ABC)$ và $AB\\perp BC$. Số các mặt của $S.ABC$ là tam giác vuông bằng [1].",
  "choices": [
   "$1$",
   "$4$",
   "$2$",
   "$3$"
  ],
  "correctAnswer": [
   "$4$"
  ],
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"90,60 90,190 230,190\" fill=\"rgba(37,99,235,.08)\"/><polygon points=\"90,60 230,190 275,140\" fill=\"rgba(217,119,6,.10)\"/><line x1=\"90\" y1=\"190\" x2=\"275\" y2=\"140\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><line x1=\"90\" y1=\"190\" x2=\"230\" y2=\"190\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><line x1=\"230\" y1=\"190\" x2=\"275\" y2=\"140\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><line x1=\"90\" y1=\"60\" x2=\"230\" y2=\"190\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><line x1=\"90\" y1=\"60\" x2=\"275\" y2=\"140\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><line x1=\"90\" y1=\"60\" x2=\"90\" y2=\"190\" stroke=\"#d97706\" stroke-width=\"2.5\"/><polyline points=\"90,176 104,176 104,190\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><circle cx=\"90\" cy=\"60\" r=\"3.2\" fill=\"#d97706\"/><text x=\"76\" y=\"54\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">S</text><circle cx=\"90\" cy=\"190\" r=\"3.2\" fill=\"#d97706\"/><text x=\"74\" y=\"206\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><circle cx=\"230\" cy=\"190\" r=\"3.2\" fill=\"#d97706\"/><text x=\"236\" y=\"206\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><circle cx=\"275\" cy=\"140\" r=\"3.2\" fill=\"#d97706\"/><text x=\"283\" y=\"138\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text></svg></div>\nHình chóp có $4$ mặt: $ABC$, $SAB$, $SAC$, $SBC$. Ta chứng minh cả $4$ mặt đều vuông:\n- $ABC$ vuông tại $B$ vì $AB\\perp BC$ (giả thiết).\n- $SAB$ vuông tại $A$ và $SAC$ vuông tại $A$ vì $SA\\perp(ABC)$ nên $SA\\perp AB$, $SA\\perp AC$.\n- $SBC$ vuông tại $B$: $BC\\perp AB$ và $BC\\perp SA$ (do $SA\\perp(ABC)$) nên $BC\\perp(SAB)$, suy ra $BC\\perp SB$.\nVậy cả $4$ mặt là tam giác vuông.\nĐiền vào ô [1]: $4$."
 },
 {
  "id": 10,
  "content": "Cho hàm số $y=f(x)$ liên tục trên $\\mathbb{R}$ thỏa mãn $\\begin{cases}f(x)&lt;f(0),\\ \\forall x\\in(-1;1)\\setminus\\{0\\};\\\\f(x)>f(2),\\ \\forall x\\in(1;3)\\setminus\\{2\\}.\\end{cases}$ Phát biểu nào sau đây đúng? (Kí hiệu $x_{CT}$ là điểm cực tiểu, $x_{CĐ}$ là điểm cực đại.)",
  "explanation": "Điều kiện thứ nhất nói $f(x)&lt;f(0)$ với mọi $x$ gần $0$, $x\\ne0$: $x=0$ là điểm cực đại.\nĐiều kiện thứ hai nói $f(x)>f(2)$ với mọi $x$ gần $2$, $x\\ne2$: $x=2$ là điểm cực tiểu.\nVậy $x_{CT}=2$, $x_{CĐ}=0$.\nChọn B.",
  "type": "multiple_choice",
  "options": [
   "A. $x_{CT}=3,\\ x_{CĐ}=-1$",
   "B. $x_{CT}=2,\\ x_{CĐ}=0$",
   "C. $x_{CT}=-1,\\ x_{CĐ}=3$",
   "D. $x_{CT}=0,\\ x_{CĐ}=2$"
  ],
  "correctAnswer": "B"
 },
 {
  "id": 11,
  "content": "Cho hàm số $y=f(x)$ có đồ thị như hình vẽ bên. Phương trình $2f(x)=17$ có bao nhiêu nghiệm phân biệt?<br><img src='file/tsa14-cau11.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>",
  "explanation": "$2f(x)=17\\iff f(x)=\\dfrac{17}2=8{,}5$.\nTừ đồ thị, giá trị cực đại là $2$ (tại $x=-1$) và giá trị cực tiểu là $1$ (tại $x=1$); đồ thị đi từ $-\\infty$ lên $2$, xuống $1$, rồi lên $+\\infty$.\nĐường thẳng ngang $y=8{,}5$ chỉ cắt nhánh phải đang đi lên (sau $x=1$) tại đúng một điểm.\nVậy phương trình có $1$ nghiệm phân biệt.\nChọn A.",
  "type": "multiple_choice",
  "options": [
   "A. $1$",
   "B. $0$",
   "C. $3$",
   "D. $2$"
  ],
  "correctAnswer": "A"
 },
 {
  "id": 12,
  "content": "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $a$. Biết $SA\\perp (ABCD)$ và $SA=a\\sqrt3$. Thể tích của khối chóp $S.ABCD$ là",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 340 250\" width=\"340\" height=\"250\" style=\"max-width:100%;height:auto\"><polygon points=\"80,70 80,205 225,205\" fill=\"rgba(37,99,235,.08)\"/><polygon points=\"80,205 225,205 275,152 130,152\" fill=\"rgba(217,119,6,.08)\"/><line x1=\"80\" y1=\"205\" x2=\"130\" y2=\"152\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><line x1=\"130\" y1=\"152\" x2=\"275\" y2=\"152\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><line x1=\"80\" y1=\"70\" x2=\"130\" y2=\"152\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><line x1=\"80\" y1=\"205\" x2=\"225\" y2=\"205\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><line x1=\"225\" y1=\"205\" x2=\"275\" y2=\"152\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><line x1=\"80\" y1=\"70\" x2=\"225\" y2=\"205\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><line x1=\"80\" y1=\"70\" x2=\"275\" y2=\"152\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><line x1=\"80\" y1=\"70\" x2=\"80\" y2=\"205\" stroke=\"#d97706\" stroke-width=\"2.5\"/><polyline points=\"80,191 94,191 94,205\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><text x=\"38\" y=\"142\" font-size=\"14\" fill=\"#b45309\">a√3</text><text x=\"140\" y=\"224\" font-size=\"14\" fill=\"#1e3a8a\">a</text><circle cx=\"80\" cy=\"70\" r=\"3.2\" fill=\"#d97706\"/><text x=\"66\" y=\"64\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">S</text><circle cx=\"80\" cy=\"205\" r=\"3.2\" fill=\"#d97706\"/><text x=\"64\" y=\"221\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><circle cx=\"225\" cy=\"205\" r=\"3.2\" fill=\"#d97706\"/><text x=\"232\" y=\"221\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><circle cx=\"275\" cy=\"152\" r=\"3.2\" fill=\"#d97706\"/><text x=\"283\" y=\"150\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text><circle cx=\"130\" cy=\"152\" r=\"3.2\" fill=\"#d97706\"/><text x=\"112\" y=\"146\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">D</text></svg></div>\nVì $SA\\perp(ABCD)$ nên $SA$ là chiều cao của hình chóp, $SA=a\\sqrt3$.\nDiện tích đáy hình vuông cạnh $a$ là $S_{ABCD}=a^2$.\nThể tích: $V=\\dfrac13\\cdot S_{ABCD}\\cdot SA=\\dfrac13\\cdot a^2\\cdot a\\sqrt3=\\dfrac{a^3\\sqrt3}{3}$.\nChọn A.",
  "type": "multiple_choice",
  "options": [
   "A. $\\dfrac{a^3\\sqrt3}{3}$",
   "B. $\\dfrac{a^3\\sqrt3}{12}$",
   "C. $\\dfrac{a^3}{4}$",
   "D. $a^3\\sqrt3$"
  ],
  "correctAnswer": "A"
 },
 {
  "id": 13,
  "content": "Trong không gian $Oxyz$, cho mặt cầu $(S):x^2+y^2+z^2-2x+4y-6z-11=0$ cắt mặt phẳng $(P):2x+2y-z-4=0$ theo giao tuyến là một đường tròn $(C)$. Tính thể tích khối nón tròn xoay có đỉnh là tâm mặt cầu $(S)$, đáy là đường tròn $(C)$.",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><circle cx=\"150\" cy=\"120\" r=\"95\" fill=\"rgba(37,99,235,.06)\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><polygon points=\"150,120 92,196 208,196\" fill=\"rgba(217,119,6,.14)\"/><line x1=\"92\" y1=\"196\" x2=\"208\" y2=\"196\" stroke=\"#d97706\" stroke-width=\"2.5\"/><line x1=\"150\" y1=\"120\" x2=\"150\" y2=\"196\" stroke=\"#d97706\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><line x1=\"150\" y1=\"120\" x2=\"208\" y2=\"196\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><polyline points=\"150,184 162,184 162,196\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><circle cx=\"150\" cy=\"120\" r=\"3.2\" fill=\"#d97706\"/><text x=\"138\" y=\"112\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">I</text><circle cx=\"150\" cy=\"196\" r=\"3.2\" fill=\"#d97706\"/><text x=\"142\" y=\"216\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">H</text><text x=\"158\" y=\"162\" font-size=\"14\" fill=\"#b45309\">h=3</text><text x=\"166\" y=\"190\" font-size=\"14\" fill=\"#b45309\">r=4</text><text x=\"196\" y=\"150\" font-size=\"14\" fill=\"#1e3a8a\">R=5</text><text x=\"216\" y=\"200\" font-size=\"14\" fill=\"#0f172a\">(P)</text></svg></div>\nMặt cầu $(S)$ có tâm $I(1;-2;3)$ và bán kính $R=\\sqrt{1+4+9+11}=5$.\nKhoảng cách từ $I$ đến $(P)$ là $d=\\dfrac{|2\\cdot1+2\\cdot(-2)-3-4|}{\\sqrt{2^2+2^2+(-1)^2}}=\\dfrac9{3}=3$. Đây chính là chiều cao $h=3$ của khối nón (đỉnh $I$, đáy nằm trong $(P)$).\nBán kính đáy nón là bán kính đường tròn giao tuyến: $r=\\sqrt{R^2-d^2}=\\sqrt{25-9}=4$.\nThể tích khối nón: $V=\\dfrac13\\pi r^2h=\\dfrac13\\pi\\cdot16\\cdot3=16\\pi$.\nChọn C.",
  "type": "multiple_choice",
  "options": [
   "A. $V=75\\pi$",
   "B. $V=25\\pi$",
   "C. $V=16\\pi$",
   "D. $V=\\dfrac{80\\pi}{3}$"
  ],
  "correctAnswer": "C"
 },
 {
  "id": 14,
  "content": "Ký hiệu $S$ là diện tích hình phẳng giới hạn bởi đồ thị hàm số $y=f(x)$, trục hoành, đường thẳng $x=a$, $x=b$ (như hình vẽ). Khi đó $S$ bằng<br><img src='file/tsa14-cau14.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>",
  "explanation": "Từ hình vẽ, trên $[a;c]$ đồ thị nằm dưới trục hoành ($f(x)\\le0$) còn trên $[c;b]$ đồ thị nằm trên trục hoành ($f(x)\\ge0$).\nDiện tích hình phẳng là $S=\\int_a^b|f(x)|\\,dx=-\\int_a^c f(x)\\,dx+\\int_c^b f(x)\\,dx$.\nChọn B.",
  "type": "multiple_choice",
  "options": [
   "A. $\\left|\\int_a^c f(x)\\,dx+\\int_c^b f(x)\\,dx\\right|$",
   "B. $-\\int_a^c f(x)\\,dx+\\int_c^b f(x)\\,dx$",
   "C. $\\int_a^c f(x)\\,dx+\\int_c^b f(x)\\,dx$",
   "D. $\\int_a^b f(x)\\,dx$"
  ],
  "correctAnswer": "B"
 },
 {
  "id": 15,
  "type": "drag_drop",
  "content": "Cho hàm số $y=\\ln\\dfrac{1}{1+x}$. Hệ thức giữa $y$ và $y'$ không phụ thuộc vào biến số $x$ là [1].",
  "choices": [
   "$y'+e^y=0$",
   "$y'-2y=1$",
   "$yy'-2=0$",
   "$y'-4e^y=0$"
  ],
  "correctAnswer": [
   "$y'+e^y=0$"
  ],
  "explanation": "$y=\\ln\\dfrac1{1+x}=-\\ln(1+x)$ nên $y'=-\\dfrac1{1+x}$.\nMặt khác $e^y=\\dfrac1{1+x}$.\nDo đó $y'+e^y=-\\dfrac1{1+x}+\\dfrac1{1+x}=0$, hệ thức không còn chứa $x$.\nĐiền vào ô [1]: $y'+e^y=0$."
 },
 {
  "id": 16,
  "content": "Cho hàm số $y=x^2+mx+1$ có đồ thị $C_m$. Xác định $m$ sao cho tiếp tuyến với đồ thị $(C_m)$ tại điểm có hoành độ $x=1$ song song với đường thẳng $y=3x-17$.",
  "explanation": "$y'=2x+m$, hệ số góc của tiếp tuyến tại điểm có hoành độ $x=1$ là $y'(1)=2+m$.\nTiếp tuyến song song với đường thẳng $y=3x-17$ (hệ số góc $3$) khi $2+m=3$, tức $m=1$.\nChọn B.",
  "type": "multiple_choice",
  "options": [
   "A. $m=3$",
   "B. $m=1$",
   "C. $m=0$",
   "D. $m=-1$"
  ],
  "correctAnswer": "B"
 },
 {
  "id": 17,
  "content": "Một xạ thủ bắn liên tục $4$ phát đạn vào bia. Gọi $A_k$ là biến cố 'xạ thủ bắn trúng lần thứ $k$' với $k=1,2,3,4$. Gọi $B$ là biến cố 'Bắn trúng bia ít nhất một lần'. Hãy biểu diễn biến cố $B$ qua các biến cố $A_1,A_2,A_3,A_4$.",
  "explanation": "Biến cố \"bắn trúng ít nhất một lần\" xảy ra khi ít nhất một trong các biến cố $A_1,A_2,A_3,A_4$ xảy ra, đó là hợp của chúng: $B=A_1\\cup A_2\\cup A_3\\cup A_4$.\nChọn A.",
  "type": "multiple_choice",
  "options": [
   "A. $B=A_1\\cup A_2\\cup A_3\\cup A_4$",
   "B. $B=A_1\\cap A_2\\cup A_3\\cup A_4$",
   "C. $B=A_1\\cup A_2\\cap A_3\\cup A_4$",
   "D. $B=A_1\\cup A_2\\cup A_3\\cap A_4$"
  ],
  "correctAnswer": "A"
 },
 {
  "id": 18,
  "content": "Cho hàm số $f(x)=\\dfrac{2x^m-3x+2}{3x^n+5}$ với $m,n\\in\\mathbb{N}$. Xét tính đúng/sai của các mệnh đề sau:",
  "explanation": "Xét bậc của tử và mẫu khi $x\\to+\\infty$:\na) $m=n=2$: $f(x)=\\dfrac{2x^2-3x+2}{3x^2+5}\\to\\dfrac23\\ne+\\infty$. Mệnh đề a) Sai.\nb) $m=2,n=3$: bậc tử nhỏ hơn bậc mẫu nên $f(x)\\to0$. Mệnh đề b) Đúng.\nc) $1&lt;m&lt;n$: bậc tử vẫn nhỏ hơn bậc mẫu nên $f(x)\\to0$, không phải $+\\infty$. Mệnh đề c) Sai.\nVậy a) Sai, b) Đúng, c) Sai.",
  "type": "true_false",
  "options": [],
  "propositions": [
   "Khi $m=n=2$ thì $\\lim\\limits_{x\\to+\\infty}f(x)=+\\infty$.",
   "Khi $m=2,n=3$ thì $\\lim\\limits_{x\\to+\\infty}f(x)=0$.",
   "Khi $1&lt;m&lt;n$ thì $\\lim\\limits_{x\\to+\\infty}f(x)=+\\infty$."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "true",
   "2": "false"
  }
 },
 {
  "id": 19,
  "content": "Phần không tô đậm trong hình vẽ bên (không kể các đường thẳng), biểu diễn tập nghiệm của hệ bất phương trình nào sau đây?<br><img src='file/tsa14-cau19.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>",
  "explanation": "Hai đường thẳng biên: đường đi xuống qua $(-1;0)$, $(0;-1)$ có phương trình $x+y+1=0$; đường đi lên qua $(1;0)$, $\\left(0;-\\dfrac13\\right)$ có phương trình $x-3y-1=0$.\nPhần không tô đậm là miền trắng phía trên, chứa điểm thử $(0;1)$: tại điểm này $x-3y-1=-4&lt;0$ và $x+y+1=2>0$.\nVậy hệ bất phương trình là $\\begin{cases}x-3y-1&lt;0\\\\x+y+1>0\\end{cases}$ (không kể các đường thẳng nên dấu bất phương trình là dấu chặt).\nChọn B.",
  "type": "multiple_choice",
  "options": [
   "A. $\\begin{cases}x-3y-1\\ge 0\\\\x+y+1>0\\end{cases}$",
   "B. $\\begin{cases}x-3y-1&lt;0\\\\x+y+1>0\\end{cases}$",
   "C. $\\begin{cases}4x+3y-3&lt;0\\\\2x-y+2>0\\end{cases}$",
   "D. $\\begin{cases}x-3y-1&lt;0\\\\x+y+1\\le 0\\end{cases}$"
  ],
  "correctAnswer": "B"
 },
 {
  "id": 20,
  "content": "Cho tam giác $ABC$. Mệnh đề nào sau đây đúng?",
  "explanation": "Trong tam giác $ABC$: $A+B=\\pi-C$.\nDo đó $\\sin(A+B)=\\sin(\\pi-C)=\\sin C$.\n(Các phương án còn lại sai vì $\\cos(A+B)=-\\cos C$, $\\sin\\dfrac{A+B}{2}=\\cos\\dfrac{C}{2}$, $\\cos\\dfrac{A+B}{2}=\\sin\\dfrac{C}{2}$.)\nChọn D.",
  "type": "multiple_choice",
  "options": [
   "A. $\\cos\\dfrac{A+B}{2}=\\cos\\dfrac{C}{2}$",
   "B. $\\cos(A+B)=\\cos C$",
   "C. $\\sin\\dfrac{A+B}{2}=\\sin\\dfrac{C}{2}$",
   "D. $\\sin(A+B)=\\sin C$"
  ],
  "correctAnswer": "D"
 },
 {
  "id": 21,
  "type": "drag_drop",
  "content": "Số có dạng $\\overline{9AB5}$ chia hết cho $99$. Khi đó $A^2+B^2$ bằng [1].",
  "choices": [
   "$16$",
   "$13$",
   "$15$",
   "$9$"
  ],
  "correctAnswer": [
   "$16$"
  ],
  "explanation": "Số $\\overline{9AB5}$ chia hết cho $99=9\\cdot11$ nên chia hết cho $9$ và cho $11$.\nChia hết cho $9$: $9+A+B+5=14+A+B$ chia hết cho $9$, nên $A+B=4$ hoặc $A+B=13$.\nChia hết cho $11$: hiệu tổng các chữ số ở vị trí lẻ và chẵn $(5+A)-(B+9)=A-B-4$ chia hết cho $11$, nên $A-B=4$ hoặc $A-B=-7$.\nKết hợp hai điều kiện, chỉ có $A+B=4$ và $A-B=4$ cho nghiệm nguyên hợp lệ: $A=4$, $B=0$ (số $9405=99\\cdot95$).\nVậy $A^2+B^2=16+0=16$.\nĐiền vào ô [1]: $16$."
 },
 {
  "id": 22,
  "content": "Tập xác định của hàm số $y=(x-1)^{\\frac{2028}{13}}$ là",
  "explanation": "Chú ý $\\dfrac{2028}{13}=156$ là số nguyên, nên $y=(x-1)^{156}$ là hàm đa thức, xác định với mọi $x\\in\\mathbb{R}$.\nChọn D.",
  "type": "multiple_choice",
  "options": [
   "A. $\\mathbb{R}\\setminus\\{1\\}$",
   "B. $[1;+\\infty)$",
   "C. $(1;+\\infty)$",
   "D. $\\mathbb{R}$"
  ],
  "correctAnswer": "D"
 },
 {
  "id": 23,
  "content": "Xét tam giác $ABC$ tùy ý, đường tròn ngoại tiếp tam giác có bán kính $R$, $AC=b$. Mệnh đề nào dưới đây đúng?",
  "explanation": "Theo định lí sin trong tam giác $ABC$: $\\dfrac{a}{\\sin A}=\\dfrac{b}{\\sin B}=\\dfrac{c}{\\sin C}=2R$ (cạnh $b=AC$ đối diện góc $B$).\nVậy $\\dfrac{b}{\\sin B}=2R$.\nChọn A.",
  "type": "multiple_choice",
  "options": [
   "A. $\\dfrac{b}{\\sin B}=2R$",
   "B. $\\dfrac{b}{\\sin B}=R$",
   "C. $\\dfrac{b}{\\sin B}=3R$",
   "D. $\\dfrac{b}{\\sin B}=4R$"
  ],
  "correctAnswer": "A"
 },
 {
  "id": 24,
  "content": "Cho $a,b$ là các số dương thỏa mãn $\\log_4 a=\\log_{25} b=\\log\\dfrac{4b-a}{2}$. Giá trị của $\\dfrac{a}{b}$ là",
  "explanation": "Đặt $\\log_4 a=\\log_{25}b=\\log\\dfrac{4b-a}{2}=t$. Khi đó $a=4^t$, $b=25^t$ và $\\dfrac{4b-a}{2}=10^t$.\nChia hai vế cho $b$: $\\dfrac{4-\\frac{a}{b}}{2}=\\left(\\dfrac{10}{25}\\right)^t=\\left(\\dfrac25\\right)^t$.\nĐặt $r=\\dfrac{a}{b}=\\left(\\dfrac4{25}\\right)^t$; chú ý $\\left(\\dfrac25\\right)^t=\\sqrt{r}$ vì $\\left(\\dfrac25\\right)^2=\\dfrac4{25}$.\nPhương trình trở thành $\\dfrac{4-r}{2}=\\sqrt{r}$, tức $r+2\\sqrt{r}-4=0$. Giải ra $\\sqrt{r}=-1+\\sqrt5$ (loại nghiệm âm $-1-\\sqrt5$), nên $r=(-1+\\sqrt5)^2=6-2\\sqrt5$.\nChọn A.",
  "type": "multiple_choice",
  "options": [
   "A. $6-2\\sqrt5$",
   "B. $\\dfrac{3+\\sqrt5}{8}$",
   "C. $6+2\\sqrt5$",
   "D. $\\dfrac{3-\\sqrt5}{8}$"
  ],
  "correctAnswer": "A"
 },
 {
  "id": 25,
  "content": "Cho dãy số $(u_n)$ xác định bởi $\\begin{cases}u_1=12\\\\u_n=\\dfrac{u_{n-1}}{3}\\end{cases}$. Tính tổng vô hạn $S=u_1+u_2+\\cdots$",
  "explanation": "Dãy số là cấp số nhân lùi vô hạn với $u_1=12$ và công bội $q=\\dfrac13$ (vì $u_n=\\dfrac{u_{n-1}}3$).\nTổng vô hạn: $S=\\dfrac{u_1}{1-q}=\\dfrac{12}{1-\\frac13}=\\dfrac{12}{\\frac23}=18$.\nChọn C.",
  "type": "multiple_choice",
  "options": [
   "A. $16$",
   "B. $9$",
   "C. $18$",
   "D. $8$"
  ],
  "correctAnswer": "C"
 },
 {
  "id": 26,
  "content": "Cho phương trình $|\\sin x-\\cos x|+4\\sin 2x=1$. Xét tính đúng/sai của các mệnh đề sau:",
  "explanation": "a) $t=|\\sin x-\\cos x|$ thì $t^2=(\\sin x-\\cos x)^2=1-2\\sin x\\cos x=1-\\sin2x$, nên $\\sin2x=1-t^2$.\nPhương trình trở thành $t+4(1-t^2)=1$, tức $-4t^2+t+3=0$, không phải $-2t^2+t-1=0$. Mệnh đề a) Sai.\nb) Từ $-4t^2+t+3=0$ được $t=1$ (loại $t=-\\dfrac34$ vì $t\\ge0$), tức $|\\sin x-\\cos x|=1$, tương đương $\\sin2x=0$, hay $x=\\dfrac{k\\pi}2$. Kiểm tra lại: với $x=\\dfrac{k\\pi}2$: $\\sin2x=\\sin k\\pi=0$ và $|\\sin x-\\cos x|=1$ (vì một trong hai số $\\sin x,\\cos x$ bằng $0$, số còn lại bằng $\\pm1$), nên vế trái bằng $1+0=1$. Đây là nghiệm. Mệnh đề b) Đúng.\nVậy a) Sai, b) Đúng.",
  "type": "true_false",
  "options": [],
  "propositions": [
   "Đặt $t=|\\sin x-\\cos x|$ thì phương trình trở thành $-2t^2+t-1=0$.",
   "Phương trình có nghiệm là $x=\\dfrac{k\\pi}{2}$, $k\\in\\mathbb{Z}$."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "true"
  }
 },
 {
  "id": 27,
  "content": "Cho hai số tự nhiên $x,y$ thỏa mãn $x\\log_{28}2+y\\log_{28}7=2$. Giá trị của $x+y$ là ......",
  "explanation": "$x\\log_{28}2+y\\log_{28}7=2\\iff\\log_{28}\\left(2^x\\cdot7^y\\right)=2\\iff2^x\\cdot7^y=28^2=2^4\\cdot7^2$.\nTheo tính duy nhất của phân tích thừa số nguyên tố: $x=4$, $y=2$.\nVậy $x+y=6$.\nĐáp án điền: $6$.",
  "type": "fill_blank",
  "options": [],
  "correctAnswer": "6"
 },
 {
  "id": 28,
  "content": "Tính xác suất để một ước số được chọn ngẫu nhiên của $2025$ là một số chính phương.",
  "explanation": "$2025=45^2=3^4\\cdot5^2$ có $(4+1)(2+1)=15$ ước số.\nƯớc là số chính phương khi số mũ của $3$ thuộc $\\{0;2;4\\}$ ($3$ cách) và số mũ của $5$ thuộc $\\{0;2\\}$ ($2$ cách): có $3\\cdot2=6$ ước chính phương.\nXác suất bằng $\\dfrac6{15}=\\dfrac25$.\nChọn B.",
  "type": "multiple_choice",
  "options": [
   "A. $\\dfrac13$",
   "B. $\\dfrac25$",
   "C. $\\dfrac12$",
   "D. $\\dfrac35$"
  ],
  "correctAnswer": "B"
 },
 {
  "id": 29,
  "type": "drag_drop",
  "content": "Cho hàm số $f(x)$ nghịch biến trên $(0;+\\infty)$ và $f(1)=2025$. Khi đó tập nghiệm của bất phương trình $f(x)+\\log_{\\frac12}x&lt;2025$ là [1].",
  "choices": [
   "$(0;1)$",
   "$[1;+\\infty)$",
   "$\\mathbb{R}\\setminus[0;1]$",
   "$(1;+\\infty)$"
  ],
  "correctAnswer": [
   "$(1;+\\infty)$"
  ],
  "explanation": "Xét $g(x)=f(x)+\\log_{\\frac12}x$ trên $(0;+\\infty)$. Cả $f$ (giả thiết) và $\\log_{\\frac12}x$ (cơ số $\\dfrac12&lt;1$) đều nghịch biến, nên $g$ nghịch biến.\n$g(1)=f(1)+0=2025$, do đó $g(x)&lt;2025\\iff g(x)&lt;g(1)\\iff x>1$.\nTập nghiệm là $(1;+\\infty)$.\nĐiền vào ô [1]: $(1;+\\infty)$."
 },
 {
  "id": 30,
  "content": "Với mỗi số nguyên dương $x$, kí hiệu $f(x)$ là hai chữ số cuối của $x$. Tính $\\sum\\limits_{n=1}^{2026} f\\left(7^{7^n}\\right)$.",
  "explanation": "Hai chữ số cuối của $7^k$ tuần hoàn theo $k$ với chu kì $4$: $7^1\\to07$, $7^2\\to49$, $7^3\\to43$, $7^4\\to01$, rồi lặp lại.\nSố mũ là $7^n$: vì $7\\equiv-1\\pmod4$ nên $7^n\\equiv(-1)^n\\pmod4$.\n- $n$ lẻ: số mũ $\\equiv3\\pmod4$ nên $f\\left(7^{7^n}\\right)=43$.\n- $n$ chẵn: số mũ $\\equiv1\\pmod4$ nên $f\\left(7^{7^n}\\right)=07=7$.\nTừ $n=1$ đến $2026$ có $1013$ số lẻ và $1013$ số chẵn, tổng bằng $1013\\cdot43+1013\\cdot7=1013\\cdot50=50650$.\nChọn C.",
  "type": "multiple_choice",
  "options": [
   "A. $50493$",
   "B. $50500$",
   "C. $50650$",
   "D. $50700$"
  ],
  "correctAnswer": "C"
 },
 {
  "id": 31,
  "content": "Cho $A,B,C,D$ là các chữ số duy nhất (đôi một khác nhau) thỏa mãn điều kiện $A\\times\\overline{BA}\\times\\overline{BA}=\\overline{CDC3}$. Khi đó giá trị của $A^2+B^2+C^2+D^2$ bằng ......",
  "explanation": "Chữ số tận cùng của $A\\cdot\\overline{BA}^2$ là chữ số tận cùng của $A^3$, phải bằng $3$ nên $A=7$ (vì $7^3=343$).\nKhi đó $7\\cdot\\overline{B7}^2=\\overline{CDC3}$ với $B\\ne7$. Thử các giá trị của $B$ sao cho tích là số có $4$ chữ số dạng $\\overline{CDC3}$: chỉ $B=1$ thỏa mãn, vì $7\\cdot17^2=7\\cdot289=2023$, cho $C=2$, $D=0$ (bốn chữ số $7,1,2,0$ đôi một khác nhau).\nVậy $A^2+B^2+C^2+D^2=49+1+4+0=54$.\nĐáp án điền: $54$.",
  "type": "fill_blank",
  "options": [],
  "correctAnswer": "54"
 },
 {
  "id": 32,
  "type": "drag_drop",
  "content": "Trong một ma phương ta luôn có tổng các số trên mỗi hàng, mỗi cột và mỗi đường chéo chính đều bằng nhau. Giả sử tất cả các logarit trong ma phương ở hình bên đều xác định, biết rằng $xyz=a^mb^nc^p$, trong đó $m,n,p$ là các số hữu tỉ. Lúc này giá trị của biểu thức $m+n+p$ là [1].<br><img src='file/tsa14-cau32.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>",
  "choices": [
   "$3$",
   "$4$",
   "$5$",
   "$6$"
  ],
  "correctAnswer": [
   "$3$"
  ],
  "explanation": "Đặt $A=\\log a$, $B=\\log b$, $C=\\log c$, $X=\\log x$, $Y=\\log y$, $Z=\\log z$ và gọi tổng chung của mỗi hàng, cột, đường chéo là $S$.\nCộng hai đường chéo, hàng giữa và cột giữa được $4S$; trong tổng này mỗi ô được tính một lần, riêng ô giữa $Y$ tính $4$ lần, nên $4S=3S+3Y$, tức $S=3Y$.\nĐường chéo phụ cho $X+Y+Z=S=3Y$, tức $\\log(xyz)=3\\log y$.\nMặt khác, hàng trên cho $A+B+Z=3Y$; cột phải và đường chéo chính cho $Z+C+F=3Y$ và $A+Y+F=3Y$ (với $F$ là ô dưới-phải), trừ nhau được $Z=Y+A-C$.\nThay vào hàng trên: $A+B+Y+A-C=3Y$, tức $2A+B-C=2Y$. Nhân hai vế với $\\dfrac32$: $3A+\\dfrac32B-\\dfrac32C=3Y=\\log(xyz)$.\nVậy $xyz=a^3\\cdot b^{3/2}\\cdot c^{-3/2}$, tức $m=3$, $n=\\dfrac32$, $p=-\\dfrac32$ và $m+n+p=3$.\nĐiền vào ô [1]: $3$."
 },
 {
  "id": 33,
  "content": "Cho hàm số $f(x)$ có đạo hàm trên $\\mathbb{R}$ và $f(x)>0$. Biết rằng $\\int xe^x\\,dx=e^x(x-1)+C$ và đồng thời $f(x)=1+\\int_0^x e^t(1+t)f(t)\\,dt$. Xét tính đúng/sai của các mệnh đề sau:",
  "explanation": "Đạo hàm hai vế: $f'(x)=e^x(1+x)f(x)$, và $f(0)=1$.\nVì $f(x)>0$, $\\dfrac{f'(x)}{f(x)}=e^x(1+x)$. Chú ý $\\left(xe^x\\right)'=e^x+xe^x=e^x(1+x)$, nên $\\ln f(x)-\\ln f(0)=xe^x$, tức $\\ln f(x)=xe^x$ và $f(x)=e^{xe^x}$.\na) $\\ln f(3)=3e^3\\ne3e^9$. Mệnh đề a) Sai.\nb) Đặt $u=xe^x$; bất đẳng thức $e^u\\ge1+u$ đúng với mọi $u$ (dấu bằng chỉ khi $u=0$), nên $f(x)=e^{xe^x}\\ge xe^x+1$, ngược chiều với mệnh đề (chẳng hạn tại $x=1$: $f(1)=e^e>e+1$). Mệnh đề b) Sai.\nVậy a) Sai, b) Sai.",
  "type": "true_false",
  "options": [],
  "propositions": [
   "Ta có $\\ln f(3)=3e^9$.",
   "Ta có $f(x)\\le xe^x+1$, $\\forall x\\in\\mathbb{R}$."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "false"
  }
 },
 {
  "id": 34,
  "content": "Gọi một số nguyên không âm là dễ thương nếu tổng các chữ số trong biểu diễn thập phân của nó bằng $8$. Hỏi có bao nhiêu cách để viết ra tất cả các số dễ thương không vượt quá $2024$?",
  "explanation": "Đếm các số không vượt quá $2024$ có tổng các chữ số bằng $8$ theo chữ số hàng nghìn:\n- Từ $0$ đến $999$: ba chữ số (kể cả chữ số $0$ ở đầu) có tổng $8$: $C_{8+3-1}^{2}=C_{10}^{2}=45$ số.\n- Từ $1000$ đến $1999$: ba chữ số còn lại có tổng $7$: $C_{9}^{2}=36$ số.\n- Từ $2000$ đến $2024$: hàng trăm bằng $0$, hai chữ số cuối có tổng $6$ và số không vượt quá $2024$: được $2006$, $2015$, $2024$: $3$ số.\nTổng cộng $45+36+3=84$ số dễ thương.\nChọn A.",
  "type": "multiple_choice",
  "options": [
   "A. $84$",
   "B. $86$",
   "C. $82$",
   "D. $88$"
  ],
  "correctAnswer": "A"
 },
 {
  "id": 35,
  "type": "drag_drop",
  "content": "Cho đồ thị của hai hàm số $y=\\dfrac{k_1}{x}$ và $y=\\dfrac{k_2}{x}$ như hình vẽ bên. Biết rằng $A,B,C,D$ là các điểm nằm trên đồ thị của hai hàm số này sao cho $ABCD$ là hình thoi. Giá trị của biểu thức $\\left|\\dfrac{k_1}{k_2}\\right|$ bằng [1].<br><img src='file/tsa14-cau35.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>",
  "choices": [
   "$4$",
   "$5$",
   "$6$",
   "$3$"
  ],
  "correctAnswer": [
   "$3$"
  ],
  "explanation": "Từ hình vẽ, $A,C$ nằm trên $y=\\dfrac{k_2}{x}$ còn $B,D$ nằm trên $y=\\dfrac{k_1}{x}$; $ABCD$ là hình thoi có góc tại $C$ bằng $120^\\circ$ (nên góc tại $A$ cũng $120^\\circ$, tại $B,D$ bằng $60^\\circ$).\nGọi $M(h;l)$ là tâm hình thoi, $2p=AC$, $2q=BD$. Trong hình thoi, tam giác $ABC$ có $AB=BC$ và góc $B=60^\\circ$ nên là tam giác đều, $AC$ bằng cạnh; còn $BD$ bằng $\\sqrt3$ lần cạnh. Vậy $q=\\sqrt3\\,p$.\nĐặt $\\vec u,\\vec v$ là vectơ đơn vị theo hai đường chéo $AC,BD$ (vuông góc nhau). Vì $A=M+p\\vec u$ và $C=M-p\\vec u$ cùng thỏa mãn $xy=k_2$, trừ hai đẳng thức cho $hu_y+lu_x=0$; tương tự từ $B,D$ trên $xy=k_1$ được $hv_y+lv_x=0$. Hai đẳng thức này buộc $h=l=0$: tâm hình thoi là gốc tọa độ $O$.\nKhi đó $k_2=p^2u_xu_y$ và, vì $\\vec v$ là $\\vec u$ quay $90^\\circ$ nên $v_xv_y=-u_xu_y$, $k_1=q^2v_xv_y=-q^2u_xu_y$.\nVậy $\\left|\\dfrac{k_1}{k_2}\\right|=\\dfrac{q^2}{p^2}=3$.\nĐiền vào ô [1]: $3$."
 },
 {
  "id": 36,
  "content": "Một hộp có $9$ viên bi, mỗi viên được ghi một số khác nhau từ $1$ đến $9$. Từ hộp đó, lần lượt lấy ra $3$ viên bi, mỗi lần lấy ra $1$ viên và không hoàn lại viên bi đã lấy. Gọi các số ghi trên ba viên bi theo thứ tự lấy ra lần lượt là $a,b,c$. Xác suất để $|(a-b)(b-c)(c-a)|=2$ bằng",
  "explanation": "Số cách lấy có thứ tự là $9\\cdot8\\cdot7=504$.\nĐặt $x&lt;y&lt;z$ là ba số đã lấy xếp tăng dần, với các hiệu $d_1=y-x\\ge1$, $d_2=z-y\\ge1$. Khi đó $|(a-b)(b-c)(c-a)|=d_1d_2(d_1+d_2)$ (tích ba hiệu đôi một, không phụ thuộc thứ tự lấy).\nĐiều kiện $d_1d_2(d_1+d_2)=2$ buộc $d_1=d_2=1$: ba số là ba số nguyên liên tiếp.\nCó $7$ bộ ba liên tiếp $\\{1,2,3\\},\\ldots,\\{7,8,9\\}$, mỗi bộ có $3!=6$ thứ tự lấy, tổng $42$ cách thuận lợi.\nXác suất bằng $\\dfrac{42}{504}=\\dfrac1{12}$.\nChọn B.",
  "type": "multiple_choice",
  "options": [
   "A. $\\dfrac{5}{48}$",
   "B. $\\dfrac{1}{12}$",
   "C. $\\dfrac16$",
   "D. $\\dfrac{7}{96}$"
  ],
  "correctAnswer": "B"
 },
 {
  "id": 37,
  "content": "Cho các số thực $a_1,\\ldots,a_6$ và $b_1,\\ldots,b_6$. Giả sử số giao điểm giữa các đồ thị là hữu hạn (không có hai đồ thị nào trùng nhau trên một khoảng). Số giao điểm lớn nhất giữa các đồ thị của các hàm số $y=\\big||x-a_i|+b_i\\big|$ với $i=1,\\ldots,6$ bằng ......",
  "explanation": "Xét hai đồ thị bất kì; theo giả thiết chúng không trùng nhau trên một khoảng nên chỉ cắt nhau tại hữu hạn điểm. Đặt $g(x)=\\big||x-a_i|+b_i\\big|-\\big||x-a_j|+b_j\\big|$.\nMỗi hàm $\\big||x-a|+b\\big|$ là đường gấp khúc có hệ số góc lần lượt $-1,+1,-1,+1$ (khi $b&lt;0$; khi $b\\ge0$ chỉ còn $-1,+1$), nên hệ số góc của $g$ chỉ nhận các giá trị $-2,0,2$, bằng $0$ ở hai đầu $x\\to\\pm\\infty$, và mỗi lần đổi hệ số góc nó thay đổi đúng $\\pm2$. Tổng số lần đổi hệ số góc của $g$ không quá $6$.\nMột \"đoạn đơn điệu\" của $g$ (nơi hệ số góc giữ nguyên dấu khác $0$) cần ít nhất $2$ lần đổi hệ số góc để chuyển sang đoạn đơn điệu tiếp theo có dấu ngược lại; với tối đa $6$ lần đổi, $g$ có tối đa $3$ đoạn đơn điệu, nên $g$ triệt tiêu tại tối đa $3$ điểm: hai đồ thị cắt nhau tối đa $3$ điểm.\nVới $6$ đồ thị có $C_6^2=15$ cặp, tổng số giao điểm tối đa là $15\\cdot3=45$.\nĐạt được $45$: chẳng hạn lấy $a_i=\\dfrac{i}{10}$, $b_i=-3-\\dfrac{i}{100}$ với $i=0,1,\\ldots,5$. Với $i&lt;j$, hiệu hai hàm âm khi $x\\to-\\infty$, dương tại $x=a_i$, âm tại $x=a_j$, dương khi $x\\to+\\infty$ (kiểm tra trực tiếp từ công thức), nên mỗi cặp cắt nhau đúng $3$ điểm; nhiễu nhẹ các $b_i$ nếu cần để không có ba đồ thị đồng quy, được $45$ giao điểm phân biệt.\nĐáp án điền: $45$.",
  "type": "fill_blank",
  "options": [],
  "correctAnswer": "45"
 },
 {
  "id": 38,
  "content": "Cho cấp số cộng $\\{a_n\\}$ có số hạng đầu là $2$ và công sai là $3$. Ta chia dãy số này thành các nhóm: nhóm $1$ gồm $a_1$; nhóm $2$ gồm $a_2,a_3,a_4$; nhóm $3$ gồm $a_5,a_6,a_7,a_8,a_9$; và cứ tiếp tục như vậy (số phần tử của các nhóm là các số lẻ liên tiếp). Xét tính đúng/sai của các mệnh đề sau:",
  "explanation": "Cấp số cộng có $a_n=2+3(n-1)=3n-1$. Nhóm thứ $k$ có $2k-1$ phần tử, nên trước nhóm thứ $k$ có $1+3+\\cdots+(2k-3)=(k-1)^2$ phần tử.\na) Trước nhóm $12$ có $11^2=121$ phần tử, phần tử thứ $4$ của nhóm $12$ là $a_{125}=3\\cdot125-1=374$. Mệnh đề a) Đúng.\nb) $a_n>1000\\iff3n-1>1000\\iff n\\ge334$; số hạng đầu tiên lớn hơn $1000$ là $a_{334}=1001$. Trước nhóm $19$ có $18^2=324$ phần tử, nên $a_{334}$ là phần tử thứ $334-324=10$ của nhóm $19$, không phải thứ $9$. Mệnh đề b) Sai.\nVậy a) Đúng, b) Sai.",
  "type": "true_false",
  "options": [],
  "propositions": [
   "Số hạng thứ $4$ của nhóm thứ $12$ là $374$.",
   "Số hạng đầu tiên lớn hơn $1000$ nằm trong nhóm thứ $19$ và là số hạng thứ $9$ trong nhóm đó."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false"
  }
 },
 {
  "id": 39,
  "type": "drag_drop",
  "content": "Cho một khối đa diện được ghép bởi $5$ khối tứ diện đều; hình chiếu vuông góc của khối đa diện này được cho như hình vẽ bên, các tam giác bằng nhau và đều là tam giác cân, và góc hở còn lại giữa hai khối tứ diện ngoài cùng là $\\alpha$. Biết rằng $\\tan^2\\alpha=\\dfrac{a}{b}$ với $a,b$ là các số nguyên dương nguyên tố cùng nhau. Số các ước nguyên tố của $a+b$ bằng [1].<br><img src='file/tsa14-cau39.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>",
  "choices": [
   "$1$",
   "$2$",
   "$45$",
   "$44$"
  ],
  "correctAnswer": [
   "$1$"
  ],
  "explanation": "Năm khối tứ diện đều ghép quanh một cạnh chung; hình chiếu vuông góc dọc theo cạnh chung cho năm tam giác cân bằng nhau, góc ở đỉnh của mỗi tam giác là góc nhị diện $\\theta$ của tứ diện đều, và góc hở còn lại là $\\alpha=2\\pi-5\\theta$.\nTính $\\theta$: lấy cạnh chung $AB$ của hai mặt $ABC,ABD$ của tứ diện đều cạnh $1$, $M$ là trung điểm $AB$. Khi đó $CM=DM=\\dfrac{\\sqrt3}2$, $CD=1$ và góc $CMD$ là góc nhị diện, nên $\\cos\\theta=\\dfrac{\\frac34+\\frac34-1}{2\\cdot\\frac34}=\\dfrac13$, $\\sin\\theta=\\dfrac{2\\sqrt2}3$, $\\tan\\theta=2\\sqrt2$.\nDùng công thức nhân đôi: $\\tan2\\theta=\\dfrac{2\\cdot2\\sqrt2}{1-8}=-\\dfrac{4\\sqrt2}7$; $\\tan4\\theta=\\dfrac{2\\cdot\\left(-\\frac{4\\sqrt2}7\\right)}{1-\\frac{32}{49}}=-\\dfrac{56\\sqrt2}{17}$; $\\tan5\\theta=\\dfrac{\\tan4\\theta+\\tan\\theta}{1-\\tan4\\theta\\tan\\theta}=\\dfrac{-\\frac{22\\sqrt2}{17}}{\\frac{241}{17}}=-\\dfrac{22\\sqrt2}{241}$.\nVì $\\alpha=2\\pi-5\\theta$ nên $\\tan\\alpha=-\\tan5\\theta=\\dfrac{22\\sqrt2}{241}$ và $\\tan^2\\alpha=\\dfrac{968}{58081}$ với $968,58081$ nguyên tố cùng nhau.\n$a+b=968+58081=59049=3^{10}$, chỉ có một ước nguyên tố là $3$.\nĐiền vào ô [1]: $1$."
 },
 {
  "id": 40,
  "content": "Một hình được tạo thành từ các hình vuông đơn vị bằng cách ghép nối liên tiếp các bản sao của nó, quan sát hình bên. Độ dài của đường in đậm ở lần $10$ là ......<br><img src='file/tsa14-cau40.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>",
  "explanation": "Quan sát hình: hình ở lần sau gồm $3$ bản sao của hình lần trước ghép thành chữ L (một bản ở góc dưới-trái, một bản ở dưới-phải, một bản ở trên-trái), và đường in đậm là toàn bộ biên của hình, kể cả biên các lỗ hổng.\nGọi $P_n$ là độ dài đường in đậm ở lần $n$; $P_1=4$.\nHình lần $n$ nằm trong hình vuông cạnh $2^{n-1}$; cột phải nhất chỉ có $1$ ô (ở hàng dưới cùng), hàng trên cùng chỉ có $1$ ô (ở cột trái nhất), trong khi cột trái nhất và hàng dưới cùng đều đầy ô (chứng minh bằng quy nạp theo cách ghép).\nKhi ghép $3$ bản sao, bản dưới-trái chạm bản dưới-phải dọc theo đúng $1$ cạnh đơn vị và chạm bản trên-trái dọc theo đúng $1$ cạnh đơn vị; mỗi chỗ chạm làm mất $2$ đơn vị biên. Do đó $P_{n+1}=3P_n-4$.\nSuy ra $P_n-2=3^{n-1}(P_1-2)=2\\cdot3^{n-1}$, tức $P_n=2\\cdot3^{n-1}+2$.\nỞ lần $10$: $P_{10}=2\\cdot3^9+2=2\\cdot19683+2=39368$.\nĐáp án điền: $39368$.",
  "type": "fill_blank",
  "options": [],
  "correctAnswer": "39368"
 }
];
