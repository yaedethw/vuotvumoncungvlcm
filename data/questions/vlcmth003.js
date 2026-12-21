// Đề tổng hợp TSA VLCMTH003: Toán 003 + Đọc hiểu 003 + Khoa học 003 (100 câu, 150 phút).
// Tạo tự động từ 3 đề thành phần cùng số thứ tự; câu hỏi/đáp án/lời giải giữ nguyên đề gốc.
(window.allExamsData = window.allExamsData || {})["vlcmth003"] = [
 {
  "id": 913001,
  "type": "multiple_choice",
  "content": "Có bao nhiêu cách xếp 4 bạn nam, 2 bạn nữ và 1 giáo viên ngồi vào một bàn tròn có 7 chỗ sao cho giáo viên ngồi giữa 2 bạn nữ?",
  "options": [
   "A. 36.",
   "B. 48.",
   "C. 72.",
   "D. 120."
  ],
  "correctAnswer": "B",
  "explanation": "Chọn vị trí cho giáo viên trên bàn tròn, có 1 cách chọn.\nVì 2 bạn nữ ngồi hai bên của giáo viên nên có $2!$ cách xếp.\nCòn lại 4 bạn nam xếp vào 4 chỗ còn lại, vậy có $4!$ cách.\nVậy ta có $2!\\cdot4!=48$ cách xếp.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_vlcmbt001",
  "sourceQuestionIndex": 1
 },
 {
  "id": 913002,
  "type": "fill_blank",
  "content": "Điền các số nguyên thích hợp vào các chỗ trống.<br>Cho hàm số $y=-2\\sin\\dfrac{\\pi}{2}\\cos x+\\cos\\dfrac{\\pi}{2}\\sin x+1$.<br>Giá trị nhỏ nhất của hàm số bằng ________. Giá trị lớn nhất của hàm số bằng ________.",
  "correctAnswer": "-1; 3",
  "explanation": "Vì $\\sin\\dfrac{\\pi}{2}=1$; $\\cos\\dfrac{\\pi}{2}=0$ nên $y=-2\\cos x+1$.\nVì $-1\\le\\cos x\\le 1$ nên $-1\\le -2\\cos x+1\\le 3$.\nVậy giá trị nhỏ nhất của hàm số bằng $-1$, giá trị lớn nhất của hàm số bằng $3$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_vlcmbt001",
  "sourceQuestionIndex": 2
 },
 {
  "id": 913003,
  "type": "drag_drop",
  "content": "Cho $a$ là số thực dương khác 1 và $b,c$ là các số thực dương thỏa mãn $\\log_a b=3$; $\\log_a c=6$.<br>Kéo ô thích hợp thả vào vị trí tương ứng để hoàn thành các câu sau:<br>Giá trị của biểu thức $\\log_a(bc)$ là [1].<br>Giá trị của biểu thức $\\log_a\\left(\\dfrac{c}{b}\\right)$ là [2].",
  "choices": [
   "9",
   "18",
   "3",
   "2"
  ],
  "correctAnswer": [
   "9",
   "3"
  ],
  "explanation": "Ta có $\\log_a(bc)=\\log_a b+\\log_a c=3+6=9$.\nTa có $\\log_a\\left(\\dfrac{c}{b}\\right)=\\log_a c-\\log_a b=6-3=3$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_vlcmbt001",
  "sourceQuestionIndex": 3
 },
 {
  "id": 913004,
  "type": "true_false",
  "content": "Cho hàm số $y=f(x)$ liên tục trên $\\mathbb{R}$ và có đạo hàm $f'(x)=(x+2)(x-1)^{2023}(x-2)^{2024}$.<br>Mỗi phát biểu sau đây là đúng hay sai?",
  "options": [],
  "propositions": [
   "a) Hàm số đạt cực đại tại điểm $x=-2$.",
   "b) Hàm số có ba điểm cực trị.",
   "c) Hàm số đồng biến trên mỗi khoảng $(1;2)$ và $(2;+\\infty)$."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false",
   "2": "true"
  },
  "explanation": "Ta có $f'(x)=(x+2)(x-1)^{2023}(x-2)^{2024}=0\\Leftrightarrow x=-2$ hoặc $x=1$ hoặc $x=2$.\nXét $f'(x)\\ge 0\\Leftrightarrow x\\le -2$ hoặc $x\\ge 1$.\nVậy: Hàm số đồng biến trên các khoảng $(-\\infty;-2)$, $(1;+\\infty)$; hàm số nghịch biến trên khoảng $(-2;1)$.\nHàm số có hai điểm cực trị, hàm số đạt cực đại tại điểm $x=-2$ và cực tiểu tại điểm $x=1$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_vlcmbt001",
  "sourceQuestionIndex": 4
 },
 {
  "id": 913005,
  "type": "fill_blank",
  "content": "Điền số nguyên dương thích hợp vào các chỗ trống.<br>Cho $f(x)$ là một hàm số liên tục trên $\\mathbb{R}$ và thỏa mãn $\\int_1^3 2f(x)\\,dx=10$.<br>Giá trị của $I=\\int_1^3 f(x)\\,dx$ bằng ________.<br>Giá trị của $J=\\int_1^3\\left[f(x)+3\\right]dx$ bằng ________.",
  "correctAnswer": "5; 11",
  "explanation": "Ta có: $10=\\int_1^3 2f(x)\\,dx=2\\int_1^3 f(x)\\,dx=2I$, suy ra $I=5$.\nTừ đó ta có: $J=\\int_1^3 f(x)\\,dx+3x\\big|_1^3=5+3\\cdot(3-1)=11$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_vlcmbt001",
  "sourceQuestionIndex": 5
 },
 {
  "id": 913006,
  "type": "fill_blank",
  "content": "Điền số nguyên dương thích hợp vào chỗ trống.<br>Cho $F(x)$ là một nguyên hàm của hàm số $f(x)=5x^4$ và thỏa mãn $F(2)=2024$. Giá trị của hàm số $F(x)$ tại $x=1$ bằng ________.",
  "correctAnswer": "1993",
  "explanation": "Ta có: $\\int f(x)\\,dx=\\int 5x^4\\,dx=x^5+C$, suy ra $F(x)=x^5+C$ ($C$ là hằng số).\nTừ giả thiết $F(2)=2024$, ta suy ra $C=F(2)-2^5=2024-32=1992$.\nDo đó $F(1)=1^5+1992=1993$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_vlcmbt001",
  "sourceQuestionIndex": 6
 },
 {
  "id": 913007,
  "type": "drag_drop",
  "content": "Hai chị em Dương và Duy chơi trò chơi truy tìm kho báu trong vườn cây. Chị Dương đã cất kho báu tại một vị trí gần với hai cây nhãn. Sau một thời gian tìm kiếm, Duy đã đến được một vị trí cách cây nhãn thứ nhất 2 mét, cách cây nhãn thứ hai 3 mét và góc tạo bởi hai hướng nhìn là $60^\\circ$.<br>Kéo ô thích hợp thả vào vị trí tương ứng để hoàn thành các câu sau:<br>Khoảng cách giữa hai cây nhãn là [1] mét.<br>Biết rằng kho báu được cất đúng tại vị trí cách đều hai cây nhãn và vị trí hiện tại của Duy. Khoảng cách từ vị trí hiện tại của Duy đến kho báu là [2] mét.<br>(Các kết quả làm tròn đến hàng phần trăm)",
  "choices": [
   "2,65",
   "1,53",
   "3,06",
   "4,36"
  ],
  "correctAnswer": [
   "2,65",
   "1,53"
  ],
  "explanation": "Giả sử vị trí Duy đứng là điểm $A$, vị trí hai cây nhãn lần lượt là $B$ và $C$.\nKhi đó ta có $AB=2$; $AC=3$ và $\\widehat{BAC}=60^\\circ$.\nÁp dụng định lí côsin trong tam giác $ABC$ ta có: $BC^2=AB^2+AC^2-2\\cdot AB\\cdot AC\\cdot\\cos\\widehat{BAC}=2^2+3^2-2\\cdot2\\cdot3\\cdot\\cos 60^\\circ=7$.\nKhi đó $BC=\\sqrt{7}$, hay khoảng cách giữa hai cây nhãn là $\\sqrt{7}\\approx 2,65$ (m).\nKhoảng cách cần tìm là bán kính đường tròn ngoại tiếp tam giác tạo bởi vị trí hai cây và vị trí của Duy.\nÁp dụng định lí sin trong tam giác $ABC$ ta có: $\\dfrac{BC}{\\sin\\widehat{BAC}}=2R\\Rightarrow R=\\dfrac{BC}{2\\sin\\widehat{BAC}}=\\dfrac{\\sqrt{7}}{2\\sin 60^\\circ}=\\dfrac{\\sqrt{21}}{3}$.\nHay khoảng cách cần tìm là $\\dfrac{\\sqrt{21}}{3}\\approx 1,53$ (m).",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_vlcmbt001",
  "sourceQuestionIndex": 7
 },
 {
  "id": 913008,
  "type": "true_false",
  "content": "Cho hình hộp $ABCD.A'B'C'D'$ có $AB=6$, $A'D'=6$.<br>Mỗi phát biểu sau đây là đúng hay sai?",
  "options": [],
  "propositions": [
   "a) $B'D'$ song song với $BD$.",
   "b) Góc giữa hai đường thẳng $AC$ và $B'D'$ bằng $60^\\circ$."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false"
  },
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"65,195 185,195 185,75 65,75\" fill=\"rgba(37,99,235,.07)\" stroke=\"none\" stroke-width=\"2\"/><polygon points=\"185,195 240,150 240,30 185,75\" fill=\"rgba(37,99,235,.07)\" stroke=\"none\" stroke-width=\"2\"/><polygon points=\"65,75 185,75 240,30 120,30\" fill=\"rgba(37,99,235,.07)\" stroke=\"none\" stroke-width=\"2\"/><line x1=\"65\" y1=\"195\" x2=\"120\" y2=\"150\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"120\" y1=\"150\" x2=\"240\" y2=\"150\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"120\" y1=\"150\" x2=\"120\" y2=\"30\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"65\" y1=\"195\" x2=\"185\" y2=\"195\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"185\" y1=\"195\" x2=\"240\" y2=\"150\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"65\" y1=\"195\" x2=\"65\" y2=\"75\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"185\" y1=\"195\" x2=\"185\" y2=\"75\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"240\" y1=\"150\" x2=\"240\" y2=\"30\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"65\" y1=\"75\" x2=\"185\" y2=\"75\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"185\" y1=\"75\" x2=\"240\" y2=\"30\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"240\" y1=\"30\" x2=\"120\" y2=\"30\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"120\" y1=\"30\" x2=\"65\" y2=\"75\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"65\" y1=\"195\" x2=\"240\" y2=\"150\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"185\" y1=\"195\" x2=\"120\" y2=\"150\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"185\" y1=\"75\" x2=\"120\" y2=\"30\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><polyline points=\"141.4,174.8 150.4,181.1 161.0,178.3\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><text x=\"103\" y=\"215\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\">AB = 6</text><text x=\"68\" y=\"28\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\">A′D′ = 6</text><circle cx=\"65\" cy=\"195\" r=\"3.2\" fill=\"#d97706\"/><text x=\"49\" y=\"211\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><circle cx=\"185\" cy=\"195\" r=\"3.2\" fill=\"#d97706\"/><text x=\"191\" y=\"211\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><circle cx=\"240\" cy=\"150\" r=\"3.2\" fill=\"#d97706\"/><text x=\"247\" y=\"157\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text><circle cx=\"120\" cy=\"150\" r=\"3.2\" fill=\"#d97706\"/><text x=\"103\" y=\"152\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">D</text><circle cx=\"65\" cy=\"75\" r=\"3.2\" fill=\"#d97706\"/><text x=\"46\" y=\"73\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A′</text><circle cx=\"185\" cy=\"75\" r=\"3.2\" fill=\"#d97706\"/><text x=\"191\" y=\"70\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B′</text><circle cx=\"240\" cy=\"30\" r=\"3.2\" fill=\"#d97706\"/><text x=\"247\" y=\"25\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C′</text><circle cx=\"120\" cy=\"30\" r=\"3.2\" fill=\"#d97706\"/><text x=\"113\" y=\"21\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">D′</text><circle cx=\"152\" cy=\"172\" r=\"3.2\" fill=\"#d97706\"/><text x=\"152\" y=\"172\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\"></text><text x=\"160\" y=\"166\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\">90°</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Hộp đáy thoi AB = AD = 6: AC ⊥ BD, B′D′ ∥ BD nên góc (AC, B′D′) = 90°</div></div>Vì $BB'$ song song và bằng $DD'$, suy ra $BB'D'D$ là hình bình hành, do đó $B'D'$ song song với $BD$.\nVì $(AC,B'D')=(AC,BD)=90^\\circ$ (do $AD=AB=6$ nên $ABCD$ là hình thoi, suy ra $AC$ vuông góc với $BD$).",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_vlcmbt001",
  "sourceQuestionIndex": 8
 },
 {
  "id": 913009,
  "type": "drag_drop",
  "content": "Cho hình chóp tứ giác đều $S.ABCD$ có độ dài cạnh đáy bằng 4 và chiều cao $SO=6$. Chọn hệ trục tọa độ $Oxyz$ sao cho $Ox\\perp AD$, $Oy\\perp AB$ như hình vẽ bên.<br><img src='file/vlcma001-cau09.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Kéo ô thích hợp thả vào vị trí tương ứng để hoàn thành các câu sau:<br>Cao độ của điểm $S$ bằng [1].<br>Tung độ của điểm $B$ bằng [2].",
  "choices": [
   "6",
   "-2",
   "2"
  ],
  "correctAnswer": [
   "6",
   "2"
  ],
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><line x1=\"160\" y1=\"185\" x2=\"285\" y2=\"190\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"285,190 273,185 273,195\" fill=\"#1e3a8a\" stroke=\"none\" stroke-width=\"2\"/><text x=\"290\" y=\"205\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">x</text><line x1=\"160\" y1=\"185\" x2=\"185\" y2=\"135\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"185,135 173,137 179,147\" fill=\"#1e3a8a\" stroke=\"none\" stroke-width=\"2\"/><text x=\"191\" y=\"132\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">y</text><line x1=\"160\" y1=\"185\" x2=\"90\" y2=\"30\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"90,30 85,42 95,42\" fill=\"#1e3a8a\" stroke=\"none\" stroke-width=\"2\"/><text x=\"74\" y=\"27\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">z</text><circle cx=\"160\" cy=\"185\" r=\"3.2\" fill=\"#d97706\"/><text x=\"143\" y=\"201\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">O</text><polygon points=\"160,45 95,215 110,150\" fill=\"rgba(37,99,235,.07)\" stroke=\"none\" stroke-width=\"2\"/><polygon points=\"160,45 110,150 225,150\" fill=\"rgba(37,99,235,.07)\" stroke=\"none\" stroke-width=\"2\"/><line x1=\"95\" y1=\"215\" x2=\"210\" y2=\"215\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"210\" y1=\"215\" x2=\"225\" y2=\"150\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"160\" y1=\"45\" x2=\"210\" y2=\"215\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"160\" y1=\"45\" x2=\"160\" y2=\"185\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"95\" y1=\"215\" x2=\"110\" y2=\"150\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"110\" y1=\"150\" x2=\"225\" y2=\"150\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"160\" y1=\"45\" x2=\"95\" y2=\"215\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"160\" y1=\"45\" x2=\"110\" y2=\"150\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"160\" y1=\"45\" x2=\"225\" y2=\"150\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"95\" y1=\"215\" x2=\"225\" y2=\"150\" stroke=\"#93c5fd\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"110\" y1=\"150\" x2=\"210\" y2=\"215\" stroke=\"#93c5fd\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><polyline points=\"160.0,174.0 151.0,167.7 151.0,178.7\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><text x=\"168\" y=\"115\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\">SO = 6</text><text x=\"137\" y=\"142\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\">cạnh đáy 4</text><text x=\"22\" y=\"142\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\">B(−2; 2; 0)</text><circle cx=\"160\" cy=\"45\" r=\"3.2\" fill=\"#d97706\"/><text x=\"168\" y=\"41\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">S(0;0;6)</text><circle cx=\"95\" cy=\"215\" r=\"3.2\" fill=\"#d97706\"/><text x=\"79\" y=\"229\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><circle cx=\"110\" cy=\"150\" r=\"3.2\" fill=\"#d97706\"/><text x=\"94\" y=\"154\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><circle cx=\"225\" cy=\"150\" r=\"3.2\" fill=\"#d97706\"/><text x=\"232\" y=\"154\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text><circle cx=\"210\" cy=\"215\" r=\"3.2\" fill=\"#d97706\"/><text x=\"217\" y=\"229\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">D</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Chóp tứ giác đều trong Oxyz: S(0;0;6), B(−2;2;0), SO = 6, cạnh đáy 4</div></div>Vì $SO=6$, $S\\in Oz$ nên $S(0;0;6)$.\nSuy ra $z_S=6$.\nVì $BC=4$ nên $d(B;Ox)=2$.\nDo $AB=4$ nên $d(B;Oy)=2$.\nLại có $B\\in(Oxy)$ suy ra $B(-2;2;0)$ (do $x_B<0$).\nVậy $y_B=2$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_vlcmbt001",
  "sourceQuestionIndex": 9
 },
 {
  "id": 913010,
  "type": "multiple_choice",
  "content": "Trong không gian $Oxyz$, cho mặt cầu $(S)$ có phương trình $x^2+y^2+z^2-2x+4y-4z-m=0$ có bán kính $R=5$. Khẳng định nào sau đây là đúng?",
  "options": [
   "A. $m=4$.",
   "B. $m=-4$.",
   "C. $m=16$.",
   "D. $m=-16$."
  ],
  "correctAnswer": "C",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><line x1=\"70\" y1=\"200\" x2=\"285\" y2=\"190\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"285,190 273,185 273,195\" fill=\"#1e3a8a\" stroke=\"none\" stroke-width=\"2\"/><text x=\"290\" y=\"205\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">x</text><line x1=\"70\" y1=\"200\" x2=\"185\" y2=\"135\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"185,135 173,137 179,147\" fill=\"#1e3a8a\" stroke=\"none\" stroke-width=\"2\"/><text x=\"191\" y=\"132\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">y</text><line x1=\"70\" y1=\"200\" x2=\"90\" y2=\"30\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"90,30 85,42 95,42\" fill=\"#1e3a8a\" stroke=\"none\" stroke-width=\"2\"/><text x=\"74\" y=\"27\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">z</text><circle cx=\"70\" cy=\"200\" r=\"3.2\" fill=\"#d97706\"/><text x=\"53\" y=\"216\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">O</text><circle cx=\"180\" cy=\"105\" r=\"78\" fill=\"rgba(37,99,235,.07)\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><ellipse cx=\"180\" cy=\"105\" rx=\"78\" ry=\"23\" fill=\"none\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><line x1=\"180\" y1=\"105\" x2=\"235\" y2=\"50\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><circle cx=\"235\" cy=\"50\" r=\"3.2\" fill=\"#d97706\"/><text x=\"211\" y=\"71\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\">R = 5</text><line x1=\"180\" y1=\"105\" x2=\"180\" y2=\"200\" stroke=\"#93c5fd\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><circle cx=\"180\" cy=\"105\" r=\"3.2\" fill=\"#d97706\"/><text x=\"85\" y=\"93\" font-size=\"14\" font-weight=\"700\" fill=\"#d97706\">I(1; −2; 2)</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Mặt cầu tâm I(1;−2;2), bán kính R = 5 nên m = 16</div></div>Mặt cầu $(S)$ có tâm $I(1;-2;2)$.\nTheo đề bài ta có: $R=\\sqrt{1+4+4+m}=5\\Leftrightarrow m=16$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_vlcmbt001",
  "sourceQuestionIndex": 10
 },
 {
  "id": 913011,
  "type": "drag_drop",
  "content": "Trong không gian $Oxyz$, cho điểm $M(1;2;-3)$ và mặt phẳng $(P): x-2y+2z-3=0$.<br><b>Kéo số ở các ô vuông thả vào vị trí thích hợp trong các câu sau:</b><br>Khoảng cách từ điểm $M$ đến mặt phẳng $(Oxz)$ là [1].<br>Khoảng cách từ điểm $M$ đến mặt phẳng $(Oyz)$ là [2].<br>Khoảng cách từ điểm $M$ đến mặt phẳng $(P)$ là [3].",
  "choices": [
   "1",
   "2",
   "3",
   "4"
  ],
  "correctAnswer": [
   "2",
   "1",
   "4"
  ],
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><line x1=\"95\" y1=\"190\" x2=\"285\" y2=\"190\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"285,190 273,185 273,195\" fill=\"#1e3a8a\" stroke=\"none\" stroke-width=\"2\"/><text x=\"290\" y=\"205\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">x</text><line x1=\"95\" y1=\"190\" x2=\"185\" y2=\"135\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"185,135 173,137 179,147\" fill=\"#1e3a8a\" stroke=\"none\" stroke-width=\"2\"/><text x=\"191\" y=\"132\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">y</text><line x1=\"95\" y1=\"190\" x2=\"90\" y2=\"30\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"90,30 85,42 95,42\" fill=\"#1e3a8a\" stroke=\"none\" stroke-width=\"2\"/><text x=\"74\" y=\"27\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">z</text><circle cx=\"95\" cy=\"190\" r=\"3.2\" fill=\"#d97706\"/><text x=\"78\" y=\"206\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">O</text><polygon points=\"95,190 280,190 280,70 95,70\" fill=\"rgba(37,99,235,.08)\" stroke=\"#93c5fd\" stroke-width=\"1.6\"/><text x=\"252\" y=\"82\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">(Oxz)</text><polygon points=\"150,215 295,160 255,55 110,110\" fill=\"rgba(217,119,6,.13)\" stroke=\"#d97706\" stroke-width=\"2\"/><text x=\"262\" y=\"72\" font-size=\"14\" font-weight=\"700\" fill=\"#d97706\">(P)</text><line x1=\"205\" y1=\"105\" x2=\"175\" y2=\"122\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><polyline points=\"183.7,117.1 193.7,117.1 185.0,122.0\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><text x=\"176\" y=\"109\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\">2</text><line x1=\"205\" y1=\"105\" x2=\"120\" y2=\"150\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><text x=\"162\" y=\"119\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\">1</text><line x1=\"205\" y1=\"105\" x2=\"232\" y2=\"140\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><polyline points=\"225.9,132.1 233.7,125.9 239.8,133.8\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><text x=\"226\" y=\"130\" font-size=\"13\" font-weight=\"600\" fill=\"#d97706\">d(M,(P)) = 4</text><circle cx=\"205\" cy=\"105\" r=\"3.2\" fill=\"#d97706\"/><text x=\"167\" y=\"93\" font-size=\"14\" font-weight=\"700\" fill=\"#d97706\">M(1; 2; −3)</text><circle cx=\"175\" cy=\"122\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"232\" cy=\"140\" r=\"3.2\" fill=\"#d97706\"/></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: M(1;2;−3): cách (Oxz) 2, cách (Oyz) 1, cách (P) 4</div></div>Mặt phẳng $(Oxz)$ có phương trình $y=0$ nên khoảng cách từ điểm $M$ đến mặt phẳng $(Oxz)$ là $2$.\nMặt phẳng $(Oyz)$ có phương trình $x=0$ nên khoảng cách từ điểm $M$ đến mặt phẳng $(Oyz)$ là $1$.\nKhoảng cách từ điểm $M$ đến mặt phẳng $(P)$ là: $\\dfrac{|1-2\\cdot 2+2\\cdot(-3)-3|}{\\sqrt{1+2^2+2^2}}=4$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_vlcmbt001",
  "sourceQuestionIndex": 11
 },
 {
  "id": 913012,
  "type": "multiple_choice",
  "content": "Trong hệ tọa độ $Oxyz$, cho hình bình hành $ABCD$ có $\\overrightarrow{AB}=(2;1;-4)$, $\\overrightarrow{AD}=(-2;4;-4)$. Độ dài đường chéo $BD$ bằng",
  "options": [
   "A. $13$.",
   "B. $7$.",
   "C. $\\sqrt{89}$.",
   "D. $5$."
  ],
  "correctAnswer": "D",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"70,185 215,150 240,40 95,75\" fill=\"rgba(37,99,235,.07)\" stroke=\"none\" stroke-width=\"2\"/><line x1=\"70\" y1=\"185\" x2=\"215\" y2=\"150\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"215\" y1=\"150\" x2=\"240\" y2=\"40\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"240\" y1=\"40\" x2=\"95\" y2=\"75\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"95\" y1=\"75\" x2=\"70\" y2=\"185\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"70\" y1=\"185\" x2=\"215\" y2=\"150\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><polygon points=\"215,150 198,143 202,158\" fill=\"#d97706\" stroke=\"none\" stroke-width=\"2\"/><text x=\"100\" y=\"191\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\">AB = (2;1;−4)</text><line x1=\"70\" y1=\"185\" x2=\"95\" y2=\"75\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><polygon points=\"95,75 88,92 101,90\" fill=\"#d97706\" stroke=\"none\" stroke-width=\"2\"/><text x=\"4\" y=\"130\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\">AD = (−2;4;−4)</text><line x1=\"95\" y1=\"75\" x2=\"215\" y2=\"150\" stroke=\"#d97706\" stroke-width=\"3\" stroke-linecap=\"round\"/><text x=\"97\" y=\"100\" font-size=\"13\" font-weight=\"600\" fill=\"#d97706\">DB = (4;−3;0), BD = 5</text><circle cx=\"70\" cy=\"185\" r=\"3.2\" fill=\"#d97706\"/><text x=\"54\" y=\"199\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><circle cx=\"215\" cy=\"150\" r=\"3.2\" fill=\"#d97706\"/><text x=\"222\" y=\"162\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><circle cx=\"240\" cy=\"40\" r=\"3.2\" fill=\"#d97706\"/><text x=\"247\" y=\"36\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text><circle cx=\"95\" cy=\"75\" r=\"3.2\" fill=\"#d97706\"/><text x=\"78\" y=\"71\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">D</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Hình bình hành: DB = AB − AD = (4;−3;0) nên BD = 5</div></div>Ta có $\\overrightarrow{DB}=\\overrightarrow{AB}-\\overrightarrow{AD}$ nên $\\overrightarrow{DB}=(4;-3;0)$.\nDo đó $BD=\\left|\\overrightarrow{DB}\\right|=\\sqrt{16+9}=5$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_vlcmbt001",
  "sourceQuestionIndex": 12
 },
 {
  "id": 913013,
  "type": "fill_blank",
  "content": "<i>Điền số thập phân thích hợp vào chỗ trống và dùng dấu phẩy phân cách giữa phần nguyên và phần thập phân.</i><br>Cho mẫu số liệu có bảng tần số như sau:<br><table class='w-full max-w-xl mx-auto my-4 border-collapse text-center'><tr><td class='border border-gray-300 px-3 py-2'>Giá trị ($x_i$)</td><td class='border border-gray-300 px-3 py-2'>12</td><td class='border border-gray-300 px-3 py-2'>13</td><td class='border border-gray-300 px-3 py-2'>14</td><td class='border border-gray-300 px-3 py-2'>15</td><td class='border border-gray-300 px-3 py-2'>16</td></tr><tr><td class='border border-gray-300 px-3 py-2'>Tần số ($n_i$)</td><td class='border border-gray-300 px-3 py-2'>3</td><td class='border border-gray-300 px-3 py-2'>5</td><td class='border border-gray-300 px-3 py-2'>7</td><td class='border border-gray-300 px-3 py-2'>3</td><td class='border border-gray-300 px-3 py-2'>2</td></tr></table>Số trung bình của mẫu số liệu trên bằng ________.<br><i>Làm tròn kết quả đến hàng phần mười (nếu cần).</i>",
  "correctAnswer": "13,8",
  "explanation": "Số trung bình của mẫu số liệu là $\\overline{x}=\\dfrac{3\\cdot 12+5\\cdot 13+7\\cdot 14+3\\cdot 15+2\\cdot 16}{20}=13{,}8$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_vlcmbt001",
  "sourceQuestionIndex": 13
 },
 {
  "id": 913014,
  "type": "multiple_choice",
  "content": "Số liệu về chiều cao của các cây giống sau khi trồng hai tháng được ghi lại ở bảng sau:<br><table class='w-full max-w-xl mx-auto my-4 border-collapse text-center'><tr><td class='border border-gray-300 px-3 py-2 font-bold'>Chiều cao (cm)</td><td class='border border-gray-300 px-3 py-2 font-bold'>[0;10)</td><td class='border border-gray-300 px-3 py-2 font-bold'>[10;20)</td><td class='border border-gray-300 px-3 py-2 font-bold'>[20;30)</td><td class='border border-gray-300 px-3 py-2 font-bold'>[30;40)</td><td class='border border-gray-300 px-3 py-2 font-bold'>[40;50)</td><td class='border border-gray-300 px-3 py-2 font-bold'>[50;60)</td></tr><tr><td class='border border-gray-300 px-3 py-2 font-bold'>Số cây</td><td class='border border-gray-300 px-3 py-2 font-bold'>3</td><td class='border border-gray-300 px-3 py-2 font-bold'>4</td><td class='border border-gray-300 px-3 py-2 font-bold'>10</td><td class='border border-gray-300 px-3 py-2 font-bold'>5</td><td class='border border-gray-300 px-3 py-2 font-bold'>4</td><td class='border border-gray-300 px-3 py-2 font-bold'>2</td></tr></table>Trung vị của mẫu số liệu trên là",
  "options": [
   "A. $20$.",
   "B. $30$.",
   "C. $27$.",
   "D. $25$."
  ],
  "correctAnswer": "C",
  "explanation": "Cỡ mẫu là $n=3+4+10+5+4+2=28$.\nGọi $x_1,x_2,\\dots,x_{28}$ là chiều cao của các cây giống và đã được sắp xếp theo thứ tự không giảm.\nKhi đó, trung vị là $\\dfrac{x_{14}+x_{15}}{2}$.\nDo cả hai giá trị $x_{14},x_{15}$ cùng thuộc nhóm $[20;30)$ nên ta có: $M_e=20+\\dfrac{\\dfrac{28}{2}-(3+4)}{10}\\cdot(30-20)=27$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_vlcmbt001",
  "sourceQuestionIndex": 14
 },
 {
  "id": 913015,
  "type": "fill_blank",
  "content": "<i>Điền số nguyên dương thích hợp vào chỗ trống.</i><br>Dự án chung cư Green C có tổng cộng 200 căn hộ. Nhà thầu muốn đánh giá hiệu quả công việc của đội ngũ thi công nội thất nên họ đã thu thập dữ liệu về thời gian (tính bằng ngày) để hoàn thành nội thất của từng căn hộ và lập được bảng kết quả như sau:<br><table class='w-full max-w-xl mx-auto my-4 border-collapse text-center'><tr><td class='border border-gray-300 px-3 py-2 font-bold'>Khoảng thời gian hoàn thành nội thất (ngày)</td><td class='border border-gray-300 px-3 py-2 font-bold'>Số căn hộ</td></tr><tr><td class='border border-gray-300 px-3 py-2'>[10;15)</td><td class='border border-gray-300 px-3 py-2'>30</td></tr><tr><td class='border border-gray-300 px-3 py-2'>[15;20)</td><td class='border border-gray-300 px-3 py-2'>60</td></tr><tr><td class='border border-gray-300 px-3 py-2'>[20;25)</td><td class='border border-gray-300 px-3 py-2'>80</td></tr><tr><td class='border border-gray-300 px-3 py-2'>[25;30)</td><td class='border border-gray-300 px-3 py-2'>30</td></tr></table>Khoảng biến thiên của mẫu số liệu ghép nhóm này là ________.",
  "correctAnswer": "20",
  "explanation": "Khoảng biến thiên của mẫu số liệu ghép nhóm này là $30-10=20$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_vlcmbt001",
  "sourceQuestionIndex": 15
 },
 {
  "id": 913016,
  "type": "multiple_choice",
  "content": "Cho hàm số $f(x)$ liên tục trên $[-1;2]$ và $\\int_{-1}^{1} f(x)\\,\\mathrm{d}x=2$. Hàm số $F(x)$ là một nguyên hàm của hàm số $f(x)$ sao cho $F(-1)-F(2)=3$. Giá trị của $\\int_{1}^{2} f(x)\\,\\mathrm{d}x$ bằng",
  "options": [
   "A. $-5$.",
   "B. $1$.",
   "C. $-1$.",
   "D. $5$."
  ],
  "correctAnswer": "A",
  "explanation": "Ta có: $\\int_{-1}^{2} f(x)\\,\\mathrm{d}x=F(2)-F(-1)=-3$.\nDo đó $\\int_{1}^{2} f(x)\\,\\mathrm{d}x=\\int_{-1}^{2} f(x)\\,\\mathrm{d}x-\\int_{-1}^{1} f(x)\\,\\mathrm{d}x=-3-2=-5$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_vlcmbt001",
  "sourceQuestionIndex": 16
 },
 {
  "id": 913017,
  "type": "true_false",
  "content": "Cho $b$ là số thực dương và khác $1$. Cho $A$ là điểm nằm trên trục tung và có tung độ bằng $a$ ($a>1$). Gọi $d$ là đường thẳng đi qua $A$ và song song với trục hoành. Biết rằng đường thẳng $d$ cắt hai đồ thị hàm số $y=4^x$, $y=b^x$ lần lượt tại $M(x_1;y_1)$, $N(x_2;y_2)$ sao cho $AN=2AM$ (như hình vẽ).<br><img src='file/vlcma001-cau17.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Mỗi phát biểu sau đây là <b>đúng</b> hay <b>sai</b>?",
  "options": [],
  "propositions": [
   "a) $x_2=2x_1$.",
   "b) $a=b^{x_2}$.",
   "c) $b\\in\\left(0;\\dfrac{2}{5}\\right)$."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "true",
   "2": "false"
  },
  "explanation": "Vì $AN=|x_2|=-x_2$, $AM=|x_1|=x_1$.\nDo đó, $-x_2=2x_1\\Leftrightarrow x_2=-2x_1$.\nTa có: $a=y_2=b^{x_2}$.\nVì $b^{x_2}=a=4^{x_1}\\Leftrightarrow b^{-2x_1}=4^{x_1}\\Leftrightarrow b^{-2}=4\\Leftrightarrow b=\\dfrac{1}{2}$, nên $b\\notin\\left(0;\\dfrac{2}{5}\\right)$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_vlcmbt001",
  "sourceQuestionIndex": 17
 },
 {
  "id": 913018,
  "type": "fill_blank",
  "content": "Bánh xe của người đi xe đạp quay được $12$ vòng trong $5$ giây. Biết rằng đường kính bánh xe đạp là $680\\,\\mathrm{mm}$. Quãng đường mà người đi xe đã đi được trong $1$ phút là ________ mét. (Kết quả làm tròn tới hàng đơn vị)",
  "correctAnswer": "308",
  "explanation": "Trong $1$ giây bánh xe quay được $\\dfrac{12}{5}$ vòng.\nTa có: $1$ phút $=60$ giây.\nTrong $60$ giây, bánh xe quay được số vòng: $\\dfrac{12}{5}\\cdot 60=144$ (vòng).\nĐộ dài quãng đường người đó đi trong $1$ phút là: $144\\cdot 2\\pi\\cdot\\dfrac{680}{2}=97920\\pi\\ (\\mathrm{mm})\\approx 308\\ (\\mathrm{m})$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_vlcmbt001",
  "sourceQuestionIndex": 18
 },
 {
  "id": 913019,
  "type": "fill_blank",
  "content": "<i>Điền số nguyên thích hợp vào chỗ trống.</i><br>Mức cường độ âm $L$ được tính theo công thức $L=10\\cdot[\\log I-\\log I_0]$ (đơn vị là decibel, viết tắt là dB), trong đó $I$ là cường độ âm, tức là năng lượng truyền đi bởi sóng âm trong một đơn vị thời gian và qua một đơn vị diện tích bề mặt vuông góc với phương truyền sóng (đơn vị là $\\mathrm{W/m^2}$), $I_0=10^{-12}\\ \\mathrm{W/m^2}$ là cường độ của âm ở ngưỡng nghe. Hai cây đàn nhị giống nhau, cùng hòa tấu một bản nhạc. Tại một thời điểm mỗi cây đàn nhị phát ra âm thanh có mức cường độ âm là $51\\,\\mathrm{dB}$.<br>Tổng cộng mức cường độ âm do hai cây đàn nhị cùng phát ra tại thời điểm đó bằng ________ dB.<br><i>(Kết quả làm tròn đến hàng đơn vị).</i>",
  "correctAnswer": "54",
  "explanation": "Mức cường độ âm do một cây đàn nhị phát ra là $L=10[\\log I-\\log I_0]=51$.\nMức cường độ âm do hai cây đàn nhị phát ra là: $L=10[\\log(I+I)-\\log I_0]=10[\\log 2+\\log I-\\log I_0]=10\\log 2+10(\\log I-\\log I_0)\\approx 54\\ (\\mathrm{dB})$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_vlcmbt001",
  "sourceQuestionIndex": 19
 },
 {
  "id": 913020,
  "type": "true_false",
  "content": "Một bảng giá cước của hãng taxi $X$ được cho như sau:<br><table class='w-full max-w-xl mx-auto my-4 border-collapse text-center'><tr><td class='border border-gray-300 px-3 py-2'>Giá mở cửa (1 km đầu)</td><td class='border border-gray-300 px-3 py-2'>Giá cước các km tiếp theo đến km thứ 20</td><td class='border border-gray-300 px-3 py-2'>Giá cước từ km thứ 21</td></tr><tr><td class='border border-gray-300 px-3 py-2'>20 000 đồng</td><td class='border border-gray-300 px-3 py-2'>17 000 đồng</td><td class='border border-gray-300 px-3 py-2'>14 000 đồng</td></tr></table>Gọi $T(x)$ (đơn vị: nghìn đồng) là giá cước cho $x$ (km) của hãng taxi $X$.<br>Mỗi phát biểu sau đây là <b>đúng</b> hay <b>sai</b>?",
  "options": [],
  "propositions": [
   "a) $T(20)=360$ (nghìn đồng).",
   "b) $T(x)=\\begin{cases}20 & \\text{khi } x\\in(0;1]\\\\ 3+17x & \\text{khi } x\\in(1;20]\\\\ 63+14x & \\text{khi } x\\in(20;+\\infty)\\end{cases}$.",
   "c) Hàm số $T(x)$ liên tục tại $x_0=20$."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "true",
   "2": "true"
  },
  "explanation": "Ta có: $T(20)=20+17\\cdot(20-1)=343$.\nKhi $x\\in(0;1]$ ta có $T(x)=20$.\nKhi $x\\in(1;20]$ ta có $T(x)=20+17\\cdot(x-1)=17x+3$.\nKhi $x\\in(20;+\\infty)$ có $T(x)=20+17\\cdot 19+14\\cdot(x-20)=14x+63$.\nVì $\\lim\\limits_{x\\to 20^-}T(x)=17\\cdot 20+3=343$, $\\lim\\limits_{x\\to 20^+}T(x)=14\\cdot 20+63=343$, suy ra $\\lim\\limits_{x\\to 20}T(x)=343=T(20)$.\nVậy hàm số $T(x)$ liên tục tại $x_0=20$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_vlcmbt001",
  "sourceQuestionIndex": 20
 },
 {
  "id": 913021,
  "type": "drag_drop",
  "content": "Cho hàm số $y=\\dfrac{x-2}{2\\sqrt{2}x+1}$ có đồ thị $(C)$.<br><b>Kéo ô thích hợp thả vào vị trí tương ứng để hoàn thành các câu sau.</b><br>Biết tâm đối xứng của đồ thị hàm số $(C)$ thuộc đường tròn $x^2+y^2=R^2$. Giá trị của $R$ bằng [1].<br>Gọi $A,B$ lần lượt là giao điểm của đồ thị hàm số $(C)$ với trục $Ox$ và trục $Oy$. Diện tích tam giác $OAB$ bằng [2] đơn vị diện tích.",
  "choices": [
   "$2$",
   "$4$",
   "$\\dfrac{1}{4}$",
   "$\\dfrac{1}{2}$"
  ],
  "correctAnswer": [
   "$\\dfrac{1}{2}$",
   "$2$"
  ],
  "explanation": "Tâm đối xứng của đồ thị hàm số $(C)$ là điểm $I\\left(\\dfrac{-1}{2\\sqrt{2}};\\dfrac{1}{2\\sqrt{2}}\\right)$.\nThay tọa độ điểm $I$ vào phương trình đường tròn $x^2+y^2=R^2$ ta được $R^2=\\left(\\dfrac{-1}{2\\sqrt{2}}\\right)^2+\\left(\\dfrac{1}{2\\sqrt{2}}\\right)^2=\\dfrac{1}{4}\\Rightarrow R=\\dfrac{1}{2}$.\nGọi $A,B$ lần lượt là giao điểm của đồ thị hàm số $(C)$ với trục $Ox,Oy$.\nTa tìm được $A(2;0)$ và $B(0;-2)$.\nKhi đó $OA=2$, $OB=2$, suy ra $S_{OAB}=2$ (đơn vị diện tích).",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_vlcmbt001",
  "sourceQuestionIndex": 21
 },
 {
  "id": 913022,
  "type": "multiple_choice",
  "content": "Cho hàm số $f(x)=\\begin{cases}\\dfrac{x^3+1}{x^2}, & x\\ge 1\\\\ 4x+m, & x<1\\end{cases}$, với $m$ là hằng số. Biết hàm số $f(x)$ liên tục trên $\\mathbb{R}$. Giá trị của $\\int_{-1}^{2}f(x)\\mathrm{d}x$ bằng",
  "options": [
   "A. $2+2m$.",
   "B. $-2$.",
   "C. $-3$.",
   "D. $\\dfrac{-15}{4}$."
  ],
  "correctAnswer": "B",
  "explanation": "Vì $f(x)$ liên tục tại $x=1$ nên $2=4+m$ hay $m=-2$.\nTa có: $\\int_{-1}^{2}f(x)\\mathrm{d}x=\\int_{-1}^{1}f(x)\\mathrm{d}x+\\int_{1}^{2}f(x)\\mathrm{d}x=\\int_{-1}^{1}(4x-2)\\mathrm{d}x+\\int_{1}^{2}\\dfrac{x^3+1}{x^2}\\mathrm{d}x=-2$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_vlcmbt001",
  "sourceQuestionIndex": 22
 },
 {
  "id": 913023,
  "type": "true_false",
  "content": "Cho hàm số $f(x)=\\dfrac{x^2-3x+3}{x-2}$ có đồ thị $(C)$ và điểm $I(2;1)$. Lấy $M(x_1;y_1)$ là một điểm bất kì thuộc $(C)$. Gọi $M'(x_2;y_2)$ là điểm đối xứng của $M(x_1;y_1)$ qua $I$.<br>Mỗi phát biểu sau đây là <b>đúng</b> hay <b>sai</b>?",
  "options": [],
  "propositions": [
   "a) Đường tiệm cận đứng của $(C)$ là $x=-2$.",
   "b) Đường tiệm cận xiên của $(C)$ là $y=x-1$.",
   "c) Gọi $M'(x_2;y_2)$ là điểm đối xứng của $M(x_1;y_1)$ qua $I(2;1)$, ta có: $y_2=\\dfrac{x_2^2-3x_2+3}{x_2-2}$."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "true",
   "2": "true"
  },
  "explanation": "Vì $D=\\mathbb{R}\\setminus\\{2\\}$ và $\\lim_{x\\to2^+}f(x)=+\\infty$, $\\lim_{x\\to2^-}f(x)=-\\infty$ nên $(C)$ có một tiệm cận đứng là đường thẳng $x=2$.\nTa có: $f(x)=x-1+\\dfrac{1}{x-2}$.\nSuy ra $\\lim_{x\\to\\infty}[f(x)-(x-1)]=\\lim_{x\\to\\infty}\\dfrac{1}{x-2}=0$ nên $y=x-1$ là đường tiệm cận xiên của $(C)$.\nVì $I(2;1)$ là giao điểm hai đường tiệm cận của $(C)$, suy ra $I(2;1)$ là tâm đối xứng của $(C)$.\nDo đó $M'\\in(C)$, nghĩa là ta có $y_2=f(x_2)=\\dfrac{x_2^2-3x_2+3}{x_2-2}$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_vlcmbt001",
  "sourceQuestionIndex": 23
 },
 {
  "id": 913024,
  "type": "multiple_choice",
  "content": "Một công ty điện lực đang có kế hoạch xây dựng một đường dây điện cao áp đi qua khu vực gần một sân bay. Người ta mô phỏng địa hình xây dựng này lên một mặt phẳng tọa độ $Oxy$, đơn vị trên hai trục là kilômét. Đường dây điện cao áp được biểu diễn bởi đường thẳng $d$ có phương trình $3x-4y+k=0$, $k$ là tham số. Khu vực sân bay được xác định bởi đường tròn $(C)$ có phương trình $x^2+y^2-6x+2y-15=0$. Để đảm bảo an toàn cho các chuyến bay, đường dây điện không được chạm vào khu vực biên của sân bay. Điều kiện của $k$ để đảm bảo an toàn cho các chuyến bay là",
  "options": [
   "A. $k<-38$ hoặc $k>12$.",
   "B. $-38&lt;k<12$.",
   "C. $k<-12$ hoặc $k>38$.",
   "D. $-12&lt;k<38$."
  ],
  "correctAnswer": "A",
  "explanation": "Đường tròn $(C):x^2+y^2-6x+2y-15=0$ có tâm $I(3;-1)$, $R=5$.\nĐể đảm bảo an toàn cho các chuyến bay thì đường thẳng $d$ và đường tròn $(C)$ không có điểm chung.\nKhi đó: $d(I;d)>R\\Leftrightarrow\\dfrac{|3\\cdot3-4\\cdot(-1)+k|}{\\sqrt{3^2+(-4)^2}}>5\\Leftrightarrow|13+k|>25\\Leftrightarrow\\begin{cases}13+k>25\\\\13+k<-25\\end{cases}\\Leftrightarrow\\begin{cases}k>12\\\\k<-38\\end{cases}$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_vlcmbt001",
  "sourceQuestionIndex": 24
 },
 {
  "id": 913025,
  "type": "multiple_choice",
  "content": "Cho khối lăng trụ tam giác đều $ABC.A'B'C'$ có chiều cao bằng $2a$ và hai đường thẳng $AB',BC'$ vuông góc với nhau. Thể tích $V$ của khối lăng trụ đã cho là",
  "options": [
   "A. $4a^3\\sqrt{3}$.",
   "B. $\\dfrac{5}{2}a^3$.",
   "C. $2a^3\\sqrt{3}$.",
   "D. $\\dfrac{9}{2}a^3$."
  ],
  "correctAnswer": "A",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"55,200 165,200 165,80 55,80\" fill=\"rgba(37,99,235,.07)\" stroke=\"none\" stroke-width=\"2\"/><polygon points=\"165,200 215,160 215,40 165,80\" fill=\"rgba(37,99,235,.07)\" stroke=\"none\" stroke-width=\"2\"/><polygon points=\"55,80 165,80 215,40 105,40\" fill=\"rgba(217,119,6,.10)\" stroke=\"none\" stroke-width=\"2\"/><line x1=\"55\" y1=\"200\" x2=\"105\" y2=\"160\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"105\" y1=\"160\" x2=\"215\" y2=\"160\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"105\" y1=\"160\" x2=\"105\" y2=\"40\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"55\" y1=\"200\" x2=\"165\" y2=\"200\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"165\" y1=\"200\" x2=\"215\" y2=\"160\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"55\" y1=\"200\" x2=\"55\" y2=\"80\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"165\" y1=\"200\" x2=\"165\" y2=\"80\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"215\" y1=\"160\" x2=\"215\" y2=\"40\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"55\" y1=\"80\" x2=\"165\" y2=\"80\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"165\" y1=\"80\" x2=\"215\" y2=\"40\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"215\" y1=\"40\" x2=\"105\" y2=\"40\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"105\" y1=\"40\" x2=\"55\" y2=\"80\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"55\" y1=\"200\" x2=\"165\" y2=\"80\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"55\" y1=\"200\" x2=\"105\" y2=\"40\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"165\" y1=\"80\" x2=\"105\" y2=\"40\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"165\" y1=\"200\" x2=\"215\" y2=\"40\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><polyline points=\"63.8,190.4 67.7,178.0 58.9,187.6\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><text x=\"7\" y=\"140\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\">AA′ = 2a</text><text x=\"82\" y=\"70\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\">x = 2a√2</text><text x=\"105\" y=\"44\" font-size=\"13\" font-weight=\"600\" fill=\"#d97706\">B′D′ = x√3</text><circle cx=\"55\" cy=\"200\" r=\"3.2\" fill=\"#d97706\"/><text x=\"39\" y=\"215\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><circle cx=\"165\" cy=\"200\" r=\"3.2\" fill=\"#d97706\"/><text x=\"171\" y=\"215\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><circle cx=\"215\" cy=\"160\" r=\"3.2\" fill=\"#d97706\"/><text x=\"222\" y=\"167\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text><circle cx=\"105\" cy=\"160\" r=\"3.2\" fill=\"#d97706\"/><text x=\"88\" y=\"162\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">D</text><circle cx=\"55\" cy=\"80\" r=\"3.2\" fill=\"#d97706\"/><text x=\"36\" y=\"78\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A′</text><circle cx=\"165\" cy=\"80\" r=\"3.2\" fill=\"#d97706\"/><text x=\"171\" y=\"75\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B′</text><circle cx=\"215\" cy=\"40\" r=\"3.2\" fill=\"#d97706\"/><text x=\"222\" y=\"35\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C′</text><circle cx=\"105\" cy=\"40\" r=\"3.2\" fill=\"#d97706\"/><text x=\"98\" y=\"31\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">D′</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Dựng hộp ABCD.A′B′C′D′: BC′ ∥ AD′ nên AB′ ⊥ AD′, AA′ = 2a, cạnh đáy x = 2a√2</div></div>Dựng hình hộp $ABCD.A'B'C'D'$.\nTa có $BC'\\parallel AD'$ và $A'B'C'D'$ là hình thoi.\nGọi $A'B'=x\\Rightarrow B'D'=x\\sqrt{3}$ (vì $A'B'C'$ là tam giác đều).\nVì $BC'\\parallel AD'$ và $AB'\\perp BC'\\Rightarrow AB'\\perp AD'$ và $AB'^2=AA'^2+A'B'^2=x^2+4a^2$.\nVì $\\triangle AA'D'=\\triangle AA'B'\\Rightarrow AB'=AD'=\\sqrt{x^2+4a^2}$.\nTa có: $B'D'^2=AB'^2+AD'^2=2x^2+8a^2=3x^2\\Leftrightarrow x^2=8a^2\\Leftrightarrow x=2a\\sqrt{2}$.\nKhi đó, $S_{\\triangle ABC}=\\dfrac{(2a\\sqrt{2})^2\\sqrt{3}}{4}=2a^2\\sqrt{3}\\Rightarrow V_{ABC.A'B'C'}=2a^2\\sqrt{3}\\cdot2a=4a^3\\sqrt{3}$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_vlcmbt001",
  "sourceQuestionIndex": 25
 },
 {
  "id": 913026,
  "type": "multiple_choice",
  "content": "Trong hệ tọa độ $Oxyz$, cho $A(2;3;5)$, $B(-1;1;-7)$ và điểm $M$ thay đổi trên mặt phẳng $(Oxz)$. Giá trị nhỏ nhất của biểu thức $T=MA+MB$ bằng",
  "options": [
   "A. $\\sqrt{157}$.",
   "B. $13$.",
   "C. $17$.",
   "D. $19$."
  ],
  "correctAnswer": "B",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"60,160 300,160 250,205 10,205\" fill=\"rgba(37,99,235,.09)\" stroke=\"#93c5fd\" stroke-width=\"1.8\"/><text x=\"262\" y=\"196\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">(Oxz)</text><line x1=\"225\" y1=\"95\" x2=\"225\" y2=\"205\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"231.0\" y1=\"122.5\" x2=\"219.0\" y2=\"122.5\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"231.0\" y1=\"177.5\" x2=\"219.0\" y2=\"177.5\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><polyline points=\"225.0,140.0 235.0,140.0 235.0,150.0\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><line x1=\"95\" y1=\"55\" x2=\"168\" y2=\"160\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"168\" y1=\"160\" x2=\"225\" y2=\"95\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"168\" y1=\"160\" x2=\"225\" y2=\"205\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"95\" y1=\"55\" x2=\"225\" y2=\"205\" stroke=\"#93c5fd\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><text x=\"96\" y=\"130\" font-size=\"13\" font-weight=\"600\" fill=\"#d97706\">AC = 13</text><circle cx=\"95\" cy=\"55\" r=\"3.2\" fill=\"#d97706\"/><text x=\"65\" y=\"45\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">A(2;3;5)</text><circle cx=\"225\" cy=\"95\" r=\"3.2\" fill=\"#d97706\"/><text x=\"219\" y=\"85\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">B(−1;1;−7)</text><circle cx=\"225\" cy=\"205\" r=\"3.2\" fill=\"#d97706\"/><text x=\"219\" y=\"225\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">C(−1;−1;−7)</text><circle cx=\"168\" cy=\"160\" r=\"3.2\" fill=\"#d97706\"/><text x=\"162\" y=\"150\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">M</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: C đối xứng B qua (Oxz): MA + MB = MA + MC ≥ AC = 13, M = AC ∩ (Oxz)</div></div>Vì tung độ của hai điểm $A,B$ lần lượt bằng $3$ và $1$ đều dương nên $A,B$ nằm cùng phía đối với mặt phẳng $(Oxz)$.\nĐiểm $C(-1;-1;-7)$ là điểm đối xứng của $B$ qua mặt phẳng $(Oxz)$.\nTa có: $T=MA+MB=MA+MC\\ge AC=\\sqrt{9+16+144}=13$.\nDấu bằng xảy ra khi $M$ là giao điểm của $AC$ với mặt phẳng $(Oxz)$.\nVậy giá trị nhỏ nhất của biểu thức $T=MA+MB$ bằng $13$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_vlcmbt001",
  "sourceQuestionIndex": 26
 },
 {
  "id": 913027,
  "type": "true_false",
  "content": "Trong một hộp kín có $8$ viên bi màu xanh và $6$ viên bi màu đen, các viên bi có cùng kích thước và khối lượng. Bạn Thảo lấy ngẫu nhiên một viên bi từ trong hộp, không trả lại vào hộp. Sau đó bạn Hanh lấy ngẫu nhiên một trong $13$ viên bi còn lại trong hộp. Gọi $A$ là biến cố “Bạn Thảo lấy được viên bi màu đen”, $B$ là biến cố “Bạn Hanh lấy được viên bi màu xanh” và $C$ là biến cố “Bạn Thảo lấy được viên bi màu đen và bạn Hanh lấy được viên bi màu xanh”.<br>Mỗi phát biểu sau đây là <b>đúng</b> hay <b>sai</b>?",
  "options": [],
  "propositions": [
   "a) $P(A)=\\dfrac{3}{7}$.",
   "b) $P(B\\mid A)=\\dfrac{4}{7}$.",
   "c) $P(C)=\\dfrac{24}{91}$."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false",
   "2": "true"
  },
  "explanation": "Ta có: $n(\\Omega)=14$, $n(A)=6\\Rightarrow P(A)=\\dfrac{6}{14}=\\dfrac{3}{7}$.\nBạn Thảo lấy được viên bi màu đen và không trả lại vào hộp nên số viên bi còn lại trong hộp là $8$ viên bi màu xanh và $5$ viên bi màu đen.\nDo đó xác suất để bạn Hanh lấy được viên bi màu xanh là $\\dfrac{8}{13}$.\nVậy $P(B\\mid A)=\\dfrac{8}{13}$.\nTa có $C=AB$.\nÁp dụng công thức nhân xác suất, ta có: $P(C)=P(AB)=P(A)\\cdot P(B\\mid A)=\\dfrac{3}{7}\\cdot\\dfrac{8}{13}=\\dfrac{24}{91}$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_vlcmbt001",
  "sourceQuestionIndex": 27
 },
 {
  "id": 913028,
  "type": "drag_drop",
  "content": "Trong lĩnh vực kiến trúc, việc tính toán số giờ có ánh sáng mặt trời trong một ngày vô cùng quan trọng, giúp các kiến trúc sư thiết kế các tòa nhà một cách khoa học, hiệu quả, tận dụng tối đa lợi ích của ánh sáng tự nhiên, giảm thiểu nhu cầu sử dụng điện cho chiếu sáng và hạn chế được tác động tiêu cực đến môi trường. Năm 2018 tại thành phố Bình Yên, các kiến trúc sư đã tìm ra được hàm số lượng giác $y=f(t)=3\\sin\\left[\\dfrac{\\pi}{180}(t-60)\\right]+15$ với $t\\in\\mathbb{R}$, $0&lt;t\\le365$ ($t$ là số ngày tính từ ngày 1 tháng 1) để mô tả sự biến thiên của số giờ có ánh sáng mặt trời theo thời gian.<br><b>Kéo ô thích hợp thả vào vị trí tương ứng để hoàn thành các câu sau:</b><br>Chu kỳ của hàm số $f(t)$ là [1].<br>Thành phố Bình Yên có ánh sáng mặt trời nhiều giờ nhất vào ngày thứ [2] của năm 2018.<br>Thành phố Bình Yên có ánh sáng mặt trời đúng 15 giờ lần đầu tiên vào ngày thứ [3] của năm 2018.",
  "choices": [
   "$360$",
   "$150$",
   "$2\\pi$",
   "$60$",
   "$240$"
  ],
  "correctAnswer": [
   "$360$",
   "$150$",
   "$60$"
  ],
  "explanation": "Chu kỳ của hàm số lượng giác trên là $T=\\dfrac{2\\pi}{\\dfrac{\\pi}{180}}=360$.\nHàm số lượng giác $y=3\\sin\\left[\\dfrac{\\pi}{180}(t-60)\\right]+15$ đạt giá trị lớn nhất khi $\\sin\\left[\\dfrac{\\pi}{180}(t-60)\\right]=1\\Leftrightarrow\\dfrac{\\pi}{180}(t-60)=\\dfrac{\\pi}{2}+k2\\pi\\Leftrightarrow t=360k+150$.\nMà $0&lt;t\\le365$ nên $k=0$, khi đó $t=150$.\nGiải phương trình lượng giác $3\\sin\\left[\\dfrac{\\pi}{180}(t-60)\\right]+15=15\\Leftrightarrow\\sin\\left[\\dfrac{\\pi}{180}(t-60)\\right]=0\\Leftrightarrow\\dfrac{\\pi}{180}(t-60)=k\\pi\\Leftrightarrow t=180k+60$.\nMà $0&lt;t\\le365$ nên lần đầu tiên ứng với $k=0$, khi đó $t=60$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_vlcmbt001",
  "sourceQuestionIndex": 28
 },
 {
  "id": 913029,
  "type": "fill_blank",
  "content": "<i>Điền số nguyên dương thích hợp vào mỗi chỗ trống:</i><br>Một xưởng in có $10$ máy in và trung bình mỗi máy in của xưởng in được $3\\,600$ tờ quảng cáo trong một giờ. Biết rằng chi phí hao mòn cho mỗi lần khởi động một máy là $50$ nghìn đồng (mỗi máy in chỉ khởi động một lần cho đến khi hoàn thành đơn hàng) và chi phí để $x$ máy in hoạt động trong một giờ là $60x+100$ nghìn đồng.<br>Với đơn đặt hàng in $45\\,000$ tờ quảng cáo, để chi phí xưởng bỏ ra là thấp nhất thì số lượng máy in xưởng nên sử dụng là ________ máy và chi phí xưởng phải bỏ ra là ________ nghìn đồng.",
  "correctAnswer": "5; 1250",
  "explanation": "Gọi $x$ là số máy in xưởng nên sử dụng cho đơn đặt hàng in $45\\,000$ tờ quảng cáo ($x\\in\\mathbb{N}$, $0&lt;x\\le10$).\nTổng chi phí xưởng phải bỏ ra khi sử dụng $x$ máy in cho đơn hàng này là $f(x)=50x+\\dfrac{45000}{3600x}(60x+100)=50x+\\dfrac{1250}{x}+750$.\nTa có $f'(x)=50-\\dfrac{1250}{x^2}=0\\Leftrightarrow x=5$ hoặc $x=-5<0$ (loại).\nLập bảng biến thiên của hàm số $f(x)$ trên nửa khoảng $(0;10]$, ta thấy hàm số đạt giá trị nhỏ nhất tại $x=5$ và giá trị nhỏ nhất của hàm số khi đó là $f(5)=1\\,250$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_vlcmbt001",
  "sourceQuestionIndex": 29
 },
 {
  "id": 913030,
  "type": "fill_blank",
  "content": "<i>Điền số nguyên thích hợp vào mỗi chỗ trống.</i><br>Cho hai hàm số $f(x)=\\dfrac{4^x}{4^x+2}$ và $g(x)=e^x-ex$.<br>a) Giá trị nhỏ nhất của hàm số $g(x)$ trên $\\mathbb{R}$ bằng ________.<br>b) Gọi $a,b$ là các số thực thỏa mãn $e^{a+b}\\le e(a+b)$. Khi đó, giá trị của biểu thức $2025f(a+b)$ bằng ________.",
  "correctAnswer": "0; 1350",
  "explanation": "Xét hàm số $g(x)=e^x-ex$ trên $\\mathbb{R}$.\nTa có $g'(x)=e^x-e=0\\Leftrightarrow x=1$.\nTừ bảng biến thiên của hàm số $g(x)$, ta thấy $g(x)\\ge g(1)=0$, $\\forall x\\in\\mathbb{R}$.\nDo đó $e^x\\ge ex$, $\\forall x\\in\\mathbb{R}$.\nBất đẳng thức $e^{a+b}\\le e(a+b)$ xảy ra khi và chỉ khi $a+b=1$.\nKhi đó, $2025f(a+b)=2025f(1)=1\\,350$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_vlcmbt001",
  "sourceQuestionIndex": 30
 },
 {
  "id": 913031,
  "type": "fill_blank",
  "content": "Điền số nguyên thích hợp vào chỗ trống.<br>Cho $(2\\sin a-3\\sin b)^2=1$ và $(2\\cos a+3\\cos b)^2=5$. Biết rằng $\\cos(a+b)=-\\dfrac{m}{n}$ trong đó $\\dfrac{m}{n}$ là phân số tối giản và $m,\\ n$ là các số nguyên. Giá trị của biểu thức $n^2-m^2$ bằng ________.",
  "correctAnswer": "95",
  "explanation": "$(2\\sin a-3\\sin b)^2=1 \\Leftrightarrow 4\\sin^2 a+9\\sin^2 b-12\\sin a\\sin b=1$ (1).\n$(2\\cos a+3\\cos b)^2=5 \\Leftrightarrow 4\\cos^2 a+9\\cos^2 b+12\\cos a\\cos b=5$ (2).\nCộng vế tương ứng (1) và (2) suy ra $4(\\sin^2 a+\\cos^2 a)+9(\\sin^2 b+\\cos^2 b)+12(\\cos a\\cos b-\\sin a\\sin b)=6$, tức là $4+9+12\\cos(a+b)=6$.\nDo đó $\\cos(a+b)=-\\dfrac{7}{12}$, nên $m=7,\\ n=12$ và $n^2-m^2=95$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_vlcmbt001",
  "sourceQuestionIndex": 31
 },
 {
  "id": 913032,
  "type": "fill_blank",
  "content": "Điền số tự nhiên thích hợp vào chỗ trống:<br>Gọi $S$ là tập hợp tất cả các số nguyên tố có ba chữ số, có dạng $\\overline{abc}$ thỏa mãn các chữ số $a,\\ b,\\ c$ theo thứ tự lập thành một cấp số nhân. Tổng các phần tử của $S$ bằng ________.",
  "correctAnswer": "560",
  "explanation": "Với $q$ là công bội của cấp số nhân, ta có $b=aq,\\ c=aq^2$ là các số tự nhiên nhỏ hơn $10$ và $c$ là số lẻ (do số nguyên tố có ba chữ số phải là số lẻ).\nNếu $q=1$ thì $a=b=c$ và $\\overline{abc}$ chia hết cho $3$, nên nó không là số nguyên tố.\nDo đó $q\\ne 1$.\nTừ những điều kiện trên ta có $\\overline{abc}\\in\\{139;\\ 931;\\ 421\\}$.\nVì $931$ chia hết cho $19$ nên nó không phải là số nguyên tố.\nVậy $S=\\{139;\\ 421\\}$ và tổng các phần tử của $S$ là $560$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_vlcmbt001",
  "sourceQuestionIndex": 32
 },
 {
  "id": 913033,
  "type": "true_false",
  "content": "Trong không gian tọa độ $Oxyz$, cho điểm $K(0;0;-2)$ và mặt cầu $(S)$ có phương trình là $(x-2)^2+(y-2)^2+(z+1)^2=100$. Cho hai điểm $A,B$ thay đổi trên mặt cầu $(S)$ nhưng luôn thỏa mãn điều kiện $AB=16$.<br><i>Xét tính đúng sai của các khẳng định sau:</i>",
  "options": [],
  "propositions": [
   "1) $KA^2-KB^2=2\\overrightarrow{KI}\\cdot\\overrightarrow{BA}$ với $I$ là tâm mặt cầu $(S)$.",
   "2) Giá trị nhỏ nhất của biểu thức $KA^2-KB^2$ là $-96$."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "true"
  },
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><circle cx=\"175\" cy=\"110\" r=\"88\" fill=\"rgba(37,99,235,.07)\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><ellipse cx=\"175\" cy=\"110\" rx=\"88\" ry=\"25\" fill=\"none\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><line x1=\"120\" y1=\"45\" x2=\"245\" y2=\"150\" stroke=\"#d97706\" stroke-width=\"3\" stroke-linecap=\"round\"/><text x=\"164\" y=\"85\" font-size=\"13\" font-weight=\"600\" fill=\"#d97706\">AB = 16</text><line x1=\"70\" y1=\"190\" x2=\"175\" y2=\"110\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><polygon points=\"175,110 158,112 164,124\" fill=\"#d97706\" stroke=\"none\" stroke-width=\"2\"/><text x=\"80\" y=\"154\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\">KI = 3</text><line x1=\"175\" y1=\"110\" x2=\"120\" y2=\"45\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"175\" y1=\"110\" x2=\"245\" y2=\"150\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"70\" y1=\"190\" x2=\"120\" y2=\"45\" stroke=\"#1e3a8a\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"70\" y1=\"190\" x2=\"245\" y2=\"150\" stroke=\"#1e3a8a\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><text x=\"118\" y=\"205\" font-size=\"13\" font-weight=\"600\" fill=\"#d97706\">φ = 180° khi min = −96</text><circle cx=\"175\" cy=\"110\" r=\"3.2\" fill=\"#d97706\"/><text x=\"145\" y=\"96\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">I(2;2;−1)</text><circle cx=\"70\" cy=\"190\" r=\"3.2\" fill=\"#d97706\"/><text x=\"12\" y=\"208\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">K(0;0;−2)</text><circle cx=\"120\" cy=\"45\" r=\"3.2\" fill=\"#d97706\"/><text x=\"104\" y=\"41\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">A</text><circle cx=\"245\" cy=\"150\" r=\"3.2\" fill=\"#d97706\"/><text x=\"252\" y=\"158\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">B</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Cầu tâm I(2;2;−1) R = 10, dây AB = 16, KI = 3, min khi φ = 180°</div></div>1) Đúng vì mặt cầu $(S)$ có tâm $I(2;2;-1)$.\nTa có $KA^2-KB^2=(\\overrightarrow{KA})^2-(\\overrightarrow{KB})^2=(\\overrightarrow{KI}+\\overrightarrow{IA})^2-(\\overrightarrow{KI}+\\overrightarrow{IB})^2=2\\overrightarrow{KI}\\cdot(\\overrightarrow{IA}-\\overrightarrow{IB})=2\\overrightarrow{KI}\\cdot\\overrightarrow{BA}=2\\cdot KI\\cdot BA\\cdot\\cos\\varphi$, với $\\varphi=(\\overrightarrow{KI},\\overrightarrow{BA})$.\n2) Đúng vì biểu thức $KA^2-KB^2$ đạt giá trị nhỏ nhất khi $\\varphi=180^\\circ$.\nVậy $\\min(KA^2-KB^2)=2\\cdot3\\cdot16\\cdot\\cos180^\\circ=-96$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_vlcmbt001",
  "sourceQuestionIndex": 33
 },
 {
  "id": 913034,
  "type": "fill_blank",
  "content": "Điền số tự nhiên thích hợp vào chỗ trống.<br>Một khách sạn ở Hà Nội đang cần thiết kế một tấm kính nghệ thuật để trang trí cho sảnh chính. Họ muốn lắp đặt tấm kính này trên một bức tường hình chữ nhật có chiều rộng $18$ mét và chiều cao $9$ mét. Phần thiết kế chính là một tấm kính mờ (phần tô đậm trong hình) được đặt ở giữa bức tường, với phần đáy rộng $6$ mét và phần trên là một phần của đường parabol có đỉnh $I$ là trung điểm của cạnh $AB$ và đi qua hai điểm $C,D$.<br><img src='file/vlcma001-cau34.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Kinh phí làm tấm kính này là $1,5$ (triệu đồng/$\\text{m}^2$). Số tiền khách sạn cần phải trả để làm tấm kính nghệ thuật trên là ________ (triệu đồng).",
  "correctAnswer": "78",
  "explanation": "Gọi $O$ là trung điểm cạnh $MN$ và trùng với gốc tọa độ, suy ra $M(-3;0),\\ N(3;0)$.\nPhương trình parabol đỉnh $I(0;9)$ và đi qua hai điểm $D(-9;0),\\ C(9;0)$ là $(P):y=-\\dfrac{1}{9}x^2+9$.\nDiện tích giới hạn bởi $(P):y=-\\dfrac{1}{9}x^2+9$;\n$y=0$; $x=-3$; $x=3$ là $S=\\int_{-3}^{3}\\left|-\\dfrac{1}{9}x^2+9\\right|dx=52\\ (\\text{m}^2)$.\nVậy kinh phí để làm tấm kính đó là $52\\cdot1,5=78$ (triệu đồng).",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_vlcmbt001",
  "sourceQuestionIndex": 34
 },
 {
  "id": 913035,
  "type": "fill_blank",
  "content": "Điền số thập phân thích hợp vào chỗ trống, dùng dấu phẩy phân cách giữa phần nguyên và phần thập phân.<br>Một chiếc đèn có mặt cắt ngang là một phần của một parabol có đỉnh $O$ và tiêu điểm $S$ như hình dưới đây. Biết $AB=30\\text{ cm}$ và chiều sâu $h=20\\text{ cm}$ ($h$ bằng khoảng cách từ đỉnh đèn $O$ đến $AB$). Bóng đèn nằm ở tiêu điểm $S$. Khoảng cách từ vị trí đặt bóng đèn đến đỉnh đèn bằng ________ $\\text{cm}$. (<i>Kết quả làm tròn đến hàng phần mười</i>)<br><img src='file/vlcma001-cau35.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'>",
  "correctAnswer": "2,8",
  "explanation": "Gắn hình parabol vào hệ trục tọa độ $Oxy$ sao cho $O$ là gốc, trục $Ox$ qua $S$, trục $Oy$ vuông góc với $Ox$ sao cho $A$ có tung độ dương;\ndựa vào giả thiết bài toán ta có tọa độ điểm $A(20;15)$.\nParabol $(P):y^2=2px$ (với $p>0$) đi qua điểm $A$ nên $15^2=2p\\cdot20 \\Leftrightarrow p=\\dfrac{45}{8}$ (thỏa mãn điều kiện).\nTọa độ tiêu điểm $S\\left(\\dfrac{45}{16};0\\right)$.\nKhoảng cách từ vị trí đặt bóng đèn $S$ đến đỉnh đèn $O$ là $\\dfrac{45}{16}\\approx2,8$ (cm).",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_vlcmbt001",
  "sourceQuestionIndex": 35
 },
 {
  "id": 913036,
  "type": "true_false",
  "content": "Cho lăng trụ $ABC.A'B'C'$ có đáy $ABC$ là tam giác vuông tại $B$, $AB=2$ cm, $BC=6$ cm. Hình chiếu vuông góc của điểm $A'$ trên mặt phẳng $(ABC)$ là điểm $H$ thuộc đoạn $AC$ sao cho $AH=\\dfrac{1}{3}AC$. Mặt phẳng $(ABB'A')$ tạo với đáy một góc $45^\\circ$.<br><i>Xét tính đúng sai cho các khẳng định sau:</i>",
  "options": [],
  "propositions": [
   "1) Chiều cao của lăng trụ $ABC.A'B'C'$ bằng $2$ cm.",
   "2) Khoảng cách từ điểm $C$ đến mặt phẳng $(ABB'A')$ bằng $6$ cm.",
   "3) Thể tích khối tứ diện $ACC'B'$ bằng $4\\text{ cm}^3$."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false",
   "2": "true"
  },
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"60,200 170,200 205,95 95,95\" fill=\"rgba(217,119,6,.10)\" stroke=\"none\" stroke-width=\"2\"/><polygon points=\"170,200 255,130 290,25 205,95\" fill=\"rgba(37,99,235,.07)\" stroke=\"none\" stroke-width=\"2\"/><line x1=\"60\" y1=\"200\" x2=\"255\" y2=\"130\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"60\" y1=\"200\" x2=\"170\" y2=\"200\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"170\" y1=\"200\" x2=\"255\" y2=\"130\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"60\" y1=\"200\" x2=\"95\" y2=\"95\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"170\" y1=\"200\" x2=\"205\" y2=\"95\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"255\" y1=\"130\" x2=\"290\" y2=\"25\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"95\" y1=\"95\" x2=\"205\" y2=\"95\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"205\" y1=\"95\" x2=\"290\" y2=\"25\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"290\" y1=\"25\" x2=\"95\" y2=\"95\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><polyline points=\"158.0,200.0 167.3,192.4 179.3,192.4\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><line x1=\"125\" y1=\"177\" x2=\"125\" y2=\"200\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><polyline points=\"125.0,190.0 135.0,190.0 135.0,200.0\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><line x1=\"95\" y1=\"95\" x2=\"125\" y2=\"177\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><polyline points=\"121.6,167.6 121.6,177.6 125.0,187.0\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><line x1=\"95\" y1=\"95\" x2=\"125\" y2=\"200\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"73.89325935046965\" y1=\"188.38202493458573\" x2=\"78.10674064953035\" y2=\"199.61797506541427\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"106.60263340389898\" y1=\"176.8079002116969\" x2=\"110.39736659610102\" y2=\"188.1920997883031\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"95\" y=\"220\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\">AB = 2</text><text x=\"220\" y=\"169\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\">BC = 6</text><text x=\"73\" y=\"186\" font-size=\"13\" font-weight=\"600\" fill=\"#d97706\">HE = 2</text><text x=\"54\" y=\"136\" font-size=\"13\" font-weight=\"600\" fill=\"#d97706\">A′H = 2</text><text x=\"135\" y=\"192\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\">45°</text><circle cx=\"60\" cy=\"200\" r=\"3.2\" fill=\"#d97706\"/><text x=\"44\" y=\"214\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><circle cx=\"170\" cy=\"200\" r=\"3.2\" fill=\"#d97706\"/><text x=\"176\" y=\"215\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><circle cx=\"255\" cy=\"130\" r=\"3.2\" fill=\"#d97706\"/><text x=\"262\" y=\"137\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text><circle cx=\"125\" cy=\"177\" r=\"3.2\" fill=\"#d97706\"/><text x=\"121\" y=\"168\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">H</text><circle cx=\"125\" cy=\"200\" r=\"3.2\" fill=\"#d97706\"/><text x=\"121\" y=\"218\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">E</text><circle cx=\"95\" cy=\"95\" r=\"3.2\" fill=\"#d97706\"/><text x=\"76\" y=\"92\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A′</text><circle cx=\"205\" cy=\"95\" r=\"3.2\" fill=\"#d97706\"/><text x=\"211\" y=\"90\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B′</text><circle cx=\"290\" cy=\"25\" r=\"3.2\" fill=\"#d97706\"/><text x=\"297\" y=\"21\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C′</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: H trên AC (AH = AC/3), HE ⊥ AB, góc A′EH = 45°, HE = A′H = 2 cm</div></div>1) Đúng vì kẻ $HE$ vuông góc với $AB$ thì góc giữa mặt phẳng $(ABB'A')$ và đáy là $\\widehat{A'EH}=45^\\circ$.\nVà $HE=\\dfrac{BC}{3}=2$ cm.\nDo đó $A'H=HE\\cdot\\tan45^\\circ=2$ cm, tức chiều cao của lăng trụ bằng $2$ cm.\n2) Sai vì $d(C,(ABB'A'))=3d(H,(ABB'A'))=3\\sqrt{2}$ cm $\\ne 6$ cm (không phải $CB=6$ cm).\n3) Đúng vì $V_{ACC'B'}=\\dfrac{1}{3}V_{ABC.A'B'C'}=\\dfrac{1}{3}\\cdot\\left(\\dfrac{1}{2}\\cdot2\\cdot6\\right)\\cdot2=4\\text{ cm}^3$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_vlcmbt001",
  "sourceQuestionIndex": 36
 },
 {
  "id": 913037,
  "type": "multiple_choice",
  "content": "Trong cuộc thi “Trạng Nguyên Tiếng Việt” ở trường, Minh và một bạn khác đã được lọt vào vòng thi “Xâu chuỗi”. Luật chơi như sau: Hai người chơi giành điểm bằng cách sắp xếp các chuỗi từ thành câu có nghĩa đúng như đáp án. Có $5$ câu hỏi, tương ứng với $5$ chuỗi từ. Người chơi giành quyền trả lời bằng cách bấm chuông. Khi có người trả lời đúng $3$ câu hỏi thì vòng thi sẽ dừng lại và đó là người chiến thắng. Biết rằng xác suất Minh giành điểm ở mỗi câu là $0,4$ và câu nào cũng có bạn giành điểm. Xác suất để Minh giành chiến thắng là",
  "options": [
   "A. $0,24064$.",
   "B. $0,4096$.",
   "C. $0,31744$.",
   "D. $0,12544$."
  ],
  "correctAnswer": "C",
  "explanation": "Gọi $A$ là biến cố: “Minh giành chiến thắng”.\nTa xét các trường hợp sau của $A$.\nTrường hợp 1: Vòng thi đến câu thứ $3$, Minh trả lời đúng cả $3$ câu.\nXác suất thắng trong trường hợp này là $P_1=0,4^3=0,064$.\nTrường hợp 2: Vòng thi đến câu thứ $4$, Minh không trả lời được một trong $3$ câu số $1,2,3$ và trả lời được câu thứ $4$.\nXác suất thắng trong trường hợp này là $P_2=C_3^1\\cdot0,4^3\\cdot0,6=0,1152$.\nTrường hợp 3: Vòng thi đến câu thứ $5$, Minh không trả lời được $2$ câu và trả lời được câu thứ $5$.\nXác suất thắng trong trường hợp này là $P_3=C_4^2\\cdot0,4^3\\cdot0,6^2=0,13824$.\nVậy xác suất để Minh thắng chung cuộc là $P(A)=0,064+0,1152+0,13824=0,31744$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_vlcmbt001",
  "sourceQuestionIndex": 37
 },
 {
  "id": 913038,
  "type": "multiple_choice",
  "content": "Có bao nhiêu số nguyên $a\\in(-2025;2025)$ để phương trình $\\dfrac{1}{\\log_3(x+8)}+\\dfrac{1}{7^x-1}=x+a$ có hai nghiệm phân biệt?",
  "options": [
   "A. $2019$.",
   "B. $2031$.",
   "C. $2032$.",
   "D. $2018$."
  ],
  "correctAnswer": "D",
  "explanation": "Điều kiện xác định: $\\begin{cases}x+8>0\\\\\\log_3(x+8)\\ne0\\\\7^x-1\\ne0\\end{cases} \\Leftrightarrow \\begin{cases}x>-8\\\\x\\ne-7\\\\x\\ne0\\end{cases}$, suy ra $D=(-8;-7)\\cup(-7;0)\\cup(0;+\\infty)$.\nPhương trình đã cho tương đương với $a=\\dfrac{1}{\\log_3(x+8)}+\\dfrac{1}{7^x-1}-x$ (*).\nXét hàm số $f(x)=\\dfrac{1}{\\log_3(x+8)}+\\dfrac{1}{7^x-1}-x$.\nTa có $f'(x)=\\dfrac{-1}{(x+8)\\ln3\\cdot\\log_3^2(x+8)}-\\dfrac{7^x\\ln7}{(7^x-1)^2}-1<0$ với mọi $x\\in D$, nên $f$ nghịch biến trên từng khoảng xác định.\nTrên $(-8;-7)$, $f$ giảm từ $\\lim_{x\\to(-8)^+}f(x)\\approx6,9999998$ xuống $-\\infty$;\ntrên mỗi khoảng $(-7;0)$ và $(0;+\\infty)$, $f$ giảm từ $+\\infty$ xuống $-\\infty$.\nDo đó phương trình (*) có hai nghiệm phân biệt khi $a\\ge\\lim_{x\\to(-8)^+}f(x)\\approx6,9999998$.\nMà $a\\in\\mathbb{Z}$ và $a\\in(-2025;2025)$ nên $a\\in\\{7;8;9;10;11;\\ldots;2023;2024\\}$.\nVậy có $2018$ giá trị của $a$ thỏa mãn bài toán.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_vlcmbt001",
  "sourceQuestionIndex": 38
 },
 {
  "id": 913039,
  "type": "fill_blank",
  "content": "Điền số thập phân thích hợp vào chỗ trống, dùng dấu phẩy ngăn cách giữa phần nguyên và phần thập phân.<br>Trong một nghiên cứu về sinh đôi tại một bệnh viện lớn, các nhà khoa học ghi nhận hai dạng sinh đôi: sinh đôi cùng trứng có xác suất $100\\%$ cùng giới tính và sinh đôi khác trứng có xác suất $50\\%$ cùng giới tính. Thống kê cho thấy trong tất cả các cặp sinh đôi có $36\\%$ là cặp sinh đôi một trai một gái. Chọn ngẫu nhiên một cặp sinh đôi và thấy rằng họ cùng giới tính. Xác suất để cặp sinh đôi cùng trứng là ________.",
  "correctAnswer": "0,4375",
  "explanation": "Kí hiệu $B_1$: “Cặp sinh đôi là cùng trứng”; $B_2$: “Cặp sinh đôi là khác trứng”; $A$: “Cặp sinh đôi cùng giới tính”.\nTheo giả thiết $P(A)=1-0,36=0,64$.\nTa có $P(A|B_1)=1,\\ P(A|B_2)=\\dfrac{1}{2}$.\nĐặt $P(B_1)=x,\\ P(B_2)=1-x$.\nTheo công thức xác suất toàn phần ta có $P(A)=P(B_1)P(A|B_1)+P(B_2)P(A|B_2) \\Leftrightarrow 0,64=x+\\dfrac{1-x}{2} \\Rightarrow x=0,28$.\nTheo công thức Bayes, ta có $P(B_1|A)=\\dfrac{P(B_1)P(A|B_1)}{P(A)}=\\dfrac{0,28}{0,64}=0,4375$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_vlcmbt001",
  "sourceQuestionIndex": 39
 },
 {
  "id": 913040,
  "type": "multiple_choice",
  "content": "Một hình sao đơn $n$ cánh được vẽ thành công theo cách sau đây:<br>• Chia đường tròn thành $n$ phần bằng nhau bởi các điểm đánh số liên tiếp $A_1,A_2,\\ldots,A_n$.<br>• Nối liên tiếp theo chiều kim đồng hồ, bắt đầu từ $A_1$, mỗi lần đi tiếp đúng $k$ cung ($k>1$) cho đến khi nào gặp lại được $A_1$ (chẳng hạn với $k=2$ thì ta nối $A_1A_3,A_3A_5,A_5A_7,\\ldots$ và cứ tiếp tục như vậy) mà tất cả các điểm chia $A_1,A_2,\\ldots,A_n$ đều đã được đi qua.<br>Chẳng hạn, ở hình dưới (từ trái sang phải) là ba trường hợp:<br>$n=5,k=2$, hình sao đơn $5$ cánh được vẽ thành công;<br>$n=8,k=3$, hình sao đơn $8$ cánh được vẽ thành công;<br>nhưng $n=8,k=2$ thì không có hình sao $8$ cánh được vẽ thành công vì lúc quay lại được $A_1$, vẫn còn các đỉnh $A_2,A_4,A_6,A_8$ chưa được nối.<br><img src='file/vlcma001-cau40.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Nếu dùng các đỉnh của một đa giác đều $20$ cạnh cho trước nội tiếp một đường tròn thì có tất cả bao nhiêu hình sao đơn $20$ cánh được vẽ thành công?<br>(<i>Hai hình sao đơn được vẽ theo các cách khác nhau nhưng ra cùng một hình dạng thì chỉ được tính một lần</i>).",
  "options": [
   "A. $3$.",
   "B. $7$.",
   "C. $5$.",
   "D. $6$."
  ],
  "correctAnswer": "A",
  "explanation": "Đáp án $3$ là số những giá trị $k$ không vượt quá $\\left\\lfloor\\dfrac{n}{2}\\right\\rfloor=10$ mà $(k,n)=1$ (với $k>1$).\nTa vẽ thành công $3$ hình sao với những giá trị $k$ thuộc tập hợp $\\{3;\\ 7;\\ 9\\}$.",
  "section": "math",
  "sectionLabel": "Tư duy Toán học",
  "sourceExamId": "tsa_vlcmbt001",
  "sourceQuestionIndex": 40
 },
 {
  "id": 913041,
  "type": "true_false",
  "content": "<div class='reading-passage'><div class='reading-intro'>Đọc văn bản sau và trả lời các câu hỏi từ 1 đến 10:</div><div class='reading-title'>Ô NHIỄM KHÔNG KHÍ Ở THÀNH PHỐ HÀ NỘI</div><p><span class='reading-para-num'>[1]</span> Trong số các thành phố nhiệt đới, Hà Nội vẫn được xem là một trong những thành phố ô nhiễm không khí bậc nhất. Từ tháng 10 năm trước đến tháng 4 năm sau là giai đoạn ô nhiễm không khí ở Hà Nội lên tới đỉnh điểm. Tình trạng ô nhiễm không khí ở Hà Nội gia tăng trong khoảng 10 năm trở lại đây. Theo kết quả quan trắc của Bộ Tài nguyên và Môi trường, ô nhiễm không khí ở Hà Nội bắt đầu từ khoảng tháng 10 và kéo dài đến tháng 4 năm sau, tập trung tại một số điểm có mật độ giao thông lớn và nhiều cơ sở sản xuất. Trong ngày có hai khung giờ ô nhiễm nghiêm trọng là 6-8h và 17-19h. Hạt bụi PM2.5, yếu tố góp phần làm suy giảm chất lượng không khí đến từ nhiều nguồn khác nhau. Một nghiên cứu của các nhà khoa học đại học Khoa học và Công nghệ Hà Nội và các đồng nghiệp Pháp giúp chúng ta hình dung một phần thông tin quan trọng. Là một trung tâm chính trị kinh tế văn hóa của đất nước, Hà Nội có những khu công nghiệp tập trung, giao thông vận tải phát triển, tốc độ đô thị hóa cao, mật độ dân số lớn… Đặc biệt, giao thông đường bộ, các nguồn đốt rơm rạ, chất thải, các hoạt động công nghiệp và hoạt động của nhà máy nhiệt điện than đã phát thải một lượng lớn ô nhiễm vào bầu không khí của thành phố.</p><p><span class='reading-para-num'>[2]</span> Sự kết hợp của vị trí địa lí và chế độ khí hậu gió mùa cận nhiệt đới càng làm khuếch đại những vấn đề về chất lượng không khí của Hà Nội. Rất nhiều nghiên cứu đã cho thấy, mùa đông và mùa xuân thường gắn liền với giai đoạn chất lượng không khí xấu nhất trong năm. Do hạt bụi PM2.5 đã được cảnh báo là có hại cho sức khỏe con người nên ở Việt Nam, những năm qua đã có nhiều nghiên cứu về hạt bụi này. Tuy nhiên, nhóm nghiên cứu cho rằng vẫn cần những thông tin mới về đặc điểm của hạt bụi để nhận diện các nguồn chính gây ô nhiễm không khí.</p><p><span class='reading-para-num'>[3]</span> Trong nghiên cứu này, họ đã sử dụng mô hình nhân tố ma trận dương (Positive Matrix Factorization PMF), một mô hình toán học để phân tích dữ liệu là các mẫu bụi thu được từ tháng 9/2019 và tháng 12/2020 rồi đánh giá sự đóng góp của các nguồn phát thải khác nhau. Kết quả cho thấy, nồng độ bụi PM2.5 dao động từ 8,3 đến 148 μg/m³, trung bình hằng năm từ 40,2 ± 26,3 μg/m³. Như vậy nồng độ bụi trung bình của PM2.5 cao gấp đôi ngưỡng trung bình quốc gia về chất lượng không khí quốc gia QCVN/02 (2013) và vượt qua mức hướng dẫn của WHO.</p><p><span class='reading-para-num'>[4]</span> Có chín nhân tố ảnh hưởng đến chất lượng không khí ở Hà Nội: giao thông trực tiếp, đốt sinh khối, đốt than, sản xuất công nghiệp, tiêu thụ dầu mazut/dầu FO (nhiên liệu đốt lò trong công nghiệp nồi hơi, lò nung, lò đốt dạng bay hơi, dạng ống khói…), vận chuyển đường xa, sản xuất công nghiệp giàu clo đường xa, bụi sinh học và bụi khoáng sơ cấp và thứ cấp. Trong số này, các nguồn nhân sinh đóng góp vào nồng độ hạt bụi nhiều nhất, bao gồm sử dụng dầu FO 25,3%, đốt sinh khối 20%, giao thông 7,6% và sol khí[1] vận chuyển tầm xa[2] 10,6%.</p><p><span class='reading-para-num'>[5]</span> Tuy đóng góp trung bình của đốt sinh khối – liên quan đến đốt rơm rạ sau mùa vụ ở một số vùng sản xuất nông nghiệp là 20% nhưng trong những tháng mùa đông, con số này lên tới 51%. Trong khi đó, lượng ô nhiễm từ các nhà máy nhiệt điện than (có nhiều nhà máy nhiệt điện than cách Hà Nội 200 km) cũng gia tăng theo mùa, với phát thải cao hơn trong mùa đông và thấp hơn trong mùa hè do liên quan đến nhu cầu năng lượng trong những tháng mùa đông. Phần đóng góp vào ô nhiễm của giao thông tại chỗ cũng ổn định, thông thường có nồng độ cao hơn vào tháng 8 và 9, trong đó thành phần ô nhiễm chủ yếu là đồng.</p><p><span class='reading-para-num'>[6]</span> Một trong những phát hiện quan trọng của nghiên cứu này là lần đầu tiên xác định tiềm năng tạo ra chất chống oxy hóa của hạt bụi (OP). Kết quả chứng tỏ các nguồn liên quan đến OP của hạt bụi đều liên quan đến hoạt động nhân sinh, đó là đốt dầu FO, đốt sinh khối và giao thông tại chỗ. Các nhà nghiên cứu cho rằng, tác động của các nguồn nhân sinh đến sự hình thành hạt bụi PM2.5 cho thấy cần có những chiến lược cải thiện chất lượng không khí ở Hà Nội để đem lại những lợi ích sức khỏe dài hạn cho cư dân thông qua giảm thiểu các nguồn đốt nhiên liệu hóa thạch (giao thông), đốt nhiên liệu rắn (nhiệt điện than), đốt sinh khối (đốt rơm rạ, chất thải), đốt dầu FO…</p><p>(Theo Tô Vân, Báo Tia sáng, đăng ngày 25 tháng 11 năm 2024, https://tiasang.com.vn)</p><p>Chú thích:<br>[1] Sol khí: là các hạt nhỏ hoặc giọt chất lỏng lơ lửng trong không khí, có nguồn gốc tự nhiên (bụi đất, phấn hoa, muối biển, khói từ cháy rừng…) hoặc nhân tạo (khói từ giao thông, công nghiệp, đốt nhiên liệu…).<br>[2] Sol khí vận chuyển tầm xa: là các sol khí không phát sinh tại địa phương, mà bị gió và các dòng khí trong khí quyển đưa đến từ những khu vực khác.</p></div>Câu 1. Theo đoạn [1], thông tin sau đúng hay sai?",
  "options": [],
  "propositions": [
   "1. Ô nhiễm không khí ở thành phố Hà Nội diễn ra ở mức đỉnh điểm vào hầu hết các tháng trong năm.",
   "2. 9 – 16h là khung giờ nồng độ ô nhiễm không khí bớt nghiêm trọng trong ngày ở thành phố Hà Nội.",
   "3. Ô nhiễm không khí nghiêm trọng diễn ra ở tất cả các địa điểm trên thành phố Hà Nội."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "true",
   "2": "false"
  },
  "explanation": "Ý 1 sai: đoạn [1] nói giai đoạn đỉnh điểm chỉ từ tháng 10 năm trước đến tháng 4 năm sau, không phải hầu hết các tháng trong năm.\nÝ 2 đúng: đoạn [1] nêu hai khung giờ ô nhiễm nghiêm trọng là 6-8h và 17-19h, nên khung 9-16h nằm ngoài hai khung đó, mức ô nhiễm bớt nghiêm trọng hơn.\nÝ 3 sai: đoạn [1] nói ô nhiễm tập trung tại một số điểm có mật độ giao thông lớn và nhiều cơ sở sản xuất, không phải tất cả các địa điểm.\nKết luận: Sai – Đúng – Sai.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_03",
  "sourceQuestionIndex": 1
 },
 {
  "id": 913042,
  "type": "drag_drop",
  "content": "Câu 2. Đọc đoạn 1 và 2, kéo thả cụm từ phù hợp vào chỗ trống để hoàn thành các nhận định sau:<br>1. Tình trạng ô nhiễm không khí ở Hà Nội những năm gần đây trở nên [1].<br>2. Một số [2] đã chỉ ra ô nhiễm không khí ở Hà Nội do nhiều nguyên nhân khác nhau.<br>3. Chất lượng không khí ở Hà Nội suy giảm nhiều nhất vào thời điểm [3].",
  "choices": [
   "khô nóng",
   "trầm trọng",
   "lạnh ẩm",
   "tồi tệ",
   "thông tin",
   "nghiên cứu"
  ],
  "correctAnswer": [
   "trầm trọng",
   "nghiên cứu",
   "lạnh ẩm"
  ],
  "explanation": "Chỗ trống 1: đoạn [1] nói tình trạng ô nhiễm gia tăng trong khoảng 10 năm trở lại đây, nên điền “trầm trọng”.\nChỗ trống 2: đoạn [1] nhắc một nghiên cứu của các nhà khoa học, đoạn [2] nhắc rất nhiều nghiên cứu đã cho thấy..., nên điền “nghiên cứu”.\nChỗ trống 3: đoạn [2] nói mùa đông và mùa xuân gắn liền với giai đoạn chất lượng không khí xấu nhất, tức thời điểm lạnh ẩm.\nKết luận: trầm trọng – nghiên cứu – lạnh ẩm.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_03",
  "sourceQuestionIndex": 2
 },
 {
  "id": 913043,
  "type": "fill_blank",
  "content": "Câu 3. Điền từ/cụm từ không quá hai tiếng từ đoạn [3] và [4] để hoàn thành nhận định sau (nhập các từ theo thứ tự, cách nhau bằng dấu chấm phẩy):<br>Trên cơ sở phân tích ___, kết quả nghiên cứu cho thấy nồng độ hạt bụi PM2.5 vượt mức cho phép. Nghiên cứu đã chỉ ra nguồn nhân sinh là ___ chính gây ra ô nhiễm không khí nghiêm trọng đối với thành phố Hà Nội.",
  "correctAnswer": "mẫu bụi; nhân tố",
  "explanation": "Chỗ trống 1: đoạn [3] nói mô hình PMF phân tích dữ liệu là các mẫu bụi thu được từ tháng 9/2019 và tháng 12/2020, từ đó thấy nồng độ PM2.5 vượt ngưỡng QCVN/02 và mức hướng dẫn của WHO, nên điền “mẫu bụi”.\nChỗ trống 2: đoạn [4] liệt kê chín nhân tố ảnh hưởng đến chất lượng không khí và khẳng định các nguồn nhân sinh đóng góp vào nồng độ hạt bụi nhiều nhất, nên điền “nhân tố”.\nKết luận: mẫu bụi; nhân tố.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_03",
  "sourceQuestionIndex": 3
 },
 {
  "id": 913044,
  "type": "multiple_choice",
  "content": "Câu 4. Số liệu trong đoạn [4] có ý nghĩa như thế nào đối với việc cung cấp thông tin trong văn bản?",
  "options": [
   "A. Cho biết chính xác tỉ lệ các nguồn chính đóng góp nhiều nhất vào nồng độ hạt bụi PM2.5.",
   "B. Cho biết mức độ vượt ngưỡng cho phép của nồng độ hạt bụi PM2.5 trong không khí.",
   "C. Cho thấy hạt bụi PM2.5 là yếu tố chính gây ra tình trạng suy giảm chất lượng không khí.",
   "D. Cho thấy sử dụng dầu FO có mức độ đóng góp nhiều nhất vào nồng độ hạt bụi PM2.5."
  ],
  "correctAnswer": "A",
  "explanation": "Đoạn [4] đưa ra tỉ lệ cụ thể của từng nguồn đóng góp nhiều nhất: dầu FO 25,3%, đốt sinh khối 20%, sol khí vận chuyển tầm xa 10,6%, giao thông 7,6%.\nPhương án B là nội dung đoạn [3] (so sánh với ngưỡng QCVN/02 và WHO), phương án C là ý đoạn [1], còn D chỉ nêu một nguồn riêng lẻ chứ chưa bao quát ý nghĩa của toàn bộ số liệu.\nKết luận: đáp án A.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_03",
  "sourceQuestionIndex": 4
 },
 {
  "id": 913045,
  "type": "fill_blank",
  "content": "Câu 5. Điền một từ không quá hai tiếng từ đoạn [4] và [5] vào mỗi chỗ trống (nhập các từ theo thứ tự, cách nhau bằng dấu chấm phẩy):<br>Nghiên cứu của các nhà khoa học đã cho thấy tỉ trọng của một số nguồn nhân sinh ___ vào nồng độ hạt bụi PM2.5 là khác nhau. Một số nguồn có sự thay đổi mức độ đóng góp theo ___ trong khi một số nguồn khác tương đối ổn định.",
  "correctAnswer": "đóng góp; mùa",
  "explanation": "Chỗ trống 1: đoạn [4] dùng cụm “đóng góp vào nồng độ hạt bụi” khi nêu tỉ lệ của dầu FO, đốt sinh khối, giao thông..., nên điền “đóng góp”.\nChỗ trống 2: đoạn [5] cho thấy đốt sinh khối và nhiệt điện than thay đổi theo mùa (mùa đông cao hơn), trong khi giao thông tại chỗ ổn định, nên điền “mùa”.\nKết luận: đóng góp; mùa.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_03",
  "sourceQuestionIndex": 5
 },
 {
  "id": 913046,
  "type": "drag_drop",
  "content": "Câu 6. Kéo thả ý chính phù hợp với các đoạn 1, 2, 3, 4 trong văn bản:<br>- Đoạn 1: [1]<br>- Đoạn 2: [2]<br>- Đoạn 3: [3]<br>- Đoạn 4: [4]",
  "choices": [
   "Sự cần thiết của nghiên cứu về nguồn gốc hạt bụi PM2.5 ở Việt Nam.",
   "Tình trạng ô nhiễm không khí ở Hà Nội.",
   "Kết quả nghiên cứu về sự thay đổi mức độ ô nhiễm theo mùa.",
   "Phương pháp nghiên cứu và kết quả sơ bộ.",
   "Kết quả nghiên cứu về nguồn gốc hạt bụi PM2.5."
  ],
  "correctAnswer": [
   "Tình trạng ô nhiễm không khí ở Hà Nội.",
   "Sự cần thiết của nghiên cứu về nguồn gốc hạt bụi PM2.5 ở Việt Nam.",
   "Phương pháp nghiên cứu và kết quả sơ bộ.",
   "Kết quả nghiên cứu về nguồn gốc hạt bụi PM2.5."
  ],
  "explanation": "Đoạn [1] giới thiệu tình trạng, thời gian và các khung giờ ô nhiễm ở Hà Nội.\nĐoạn [2] nêu lí do vẫn cần thông tin mới về đặc điểm hạt bụi để nhận diện nguồn gây ô nhiễm, tức sự cần thiết của nghiên cứu.\nĐoạn [3] trình bày mô hình PMF và kết quả sơ bộ về nồng độ PM2.5 vượt ngưỡng.\nĐoạn [4] trình bày chín nhân tố và tỉ lệ đóng góp của các nguồn, tức kết quả về nguồn gốc hạt bụi; ý về sự thay đổi theo mùa thuộc đoạn [5].\nKết luận: Tình trạng ô nhiễm – Sự cần thiết của nghiên cứu – Phương pháp và kết quả sơ bộ – Kết quả về nguồn gốc hạt bụi.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_03",
  "sourceQuestionIndex": 6
 },
 {
  "id": 913047,
  "type": "multiple_select",
  "content": "Câu 7. Theo đoạn [4], những nguyên nhân nào sau đây đóng góp nhiều vào nồng độ hạt bụi PM2.5?",
  "options": [
   "A. Do đốt sinh khối.",
   "B. Do sử dụng dầu FO.",
   "C. Do bụi sinh học.",
   "D. Do bụi khoáng sơ cấp và thứ cấp."
  ],
  "correctAnswer": [
   "A",
   "B"
  ],
  "explanation": "Đoạn [4] khẳng định các nguồn nhân sinh đóng góp vào nồng độ hạt bụi nhiều nhất, gồm sử dụng dầu FO 25,3%, đốt sinh khối 20%, giao thông 7,6% và sol khí vận chuyển tầm xa 10,6%.\nBụi sinh học và bụi khoáng chỉ nằm trong danh sách chín nhân tố, không được xếp vào nhóm đóng góp nhiều nhất.\nKết luận: đáp án A và B.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_03",
  "sourceQuestionIndex": 7
 },
 {
  "id": 913048,
  "type": "true_false",
  "content": "Câu 8. Đọc đoạn [5] và [6], cho biết nhận định sau đúng hay sai?",
  "options": [],
  "propositions": [
   "1. Nghiên cứu đã cho thấy tất cả các nguồn gây ô nhiễm đều có sự thay đổi mức đóng góp vào nồng độ hạt bụi PM2.5 theo mùa.",
   "2. Mùa đông và mùa xuân là thời điểm tỉ trọng đóng góp của một số nguồn gây ô nhiễm ở mức cao nhất.",
   "3. OP là một hoạt chất nguy hại đối với sức khỏe con người được các nhà nghiên cứu phát hiện trong hạt bụi."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "false",
   "2": "false"
  },
  "explanation": "Ý 1 sai: đoạn [5] nói phần đóng góp của giao thông tại chỗ ổn định, không phải mọi nguồn đều thay đổi theo mùa.\nÝ 2 sai: đoạn [5] chỉ khẳng định đóng góp của đốt sinh khối và nhiệt điện than cao hơn trong mùa đông, không nói mùa xuân là thời điểm tỉ trọng đóng góp cao nhất.\nÝ 3 sai: đoạn [6] nói OP là tiềm năng tạo ra chất chống oxy hóa của hạt bụi, không gọi OP là một hoạt chất nguy hại được phát hiện trong hạt bụi.\nKết luận: Sai – Sai – Sai.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_03",
  "sourceQuestionIndex": 8
 },
 {
  "id": 913049,
  "type": "multiple_choice",
  "content": "Câu 9. Mục đích chính của văn bản trên là gì?",
  "options": [
   "A. Thông tin về các nguồn phát thải chủ yếu và đề xuất định hướng giảm thiểu ô nhiễm không khí ở Hà Nội dựa trên một số nghiên cứu.",
   "B. Thông tin về ô nhiễm không khí và các nguồn chủ đạo gây ô nhiễm không khí ở Hà Nội từ các nghiên cứu khoa học.",
   "C. Thông tin về mức độ ô nhiễm và tỉ lệ của các nguồn gây ô nhiễm không khí ở Hà Nội trên cơ sở tổng hợp các nghiên cứu.",
   "D. Thông tin về tình trạng và các hậu quả của ô nhiễm không khí ở Hà Nội từ các bằng chứng khoa học."
  ],
  "correctAnswer": "A",
  "explanation": "Văn bản đi từ tình trạng ô nhiễm (đoạn [1], [2]) đến kết quả nghiên cứu về các nguồn phát thải chủ yếu và tỉ lệ đóng góp (đoạn [3], [4], [5]).\nĐoạn [6] kết lại bằng đề xuất chiến lược cải thiện chất lượng không khí thông qua giảm thiểu các nguồn đốt nhiên liệu hóa thạch, nhiên liệu rắn, sinh khối và dầu FO.\nPhương án B, C thiếu phần đề xuất định hướng, phương án D lệch sang hậu quả mà văn bản không tập trung.\nKết luận: đáp án A.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_03",
  "sourceQuestionIndex": 9
 },
 {
  "id": 913050,
  "type": "multiple_choice",
  "content": "Câu 10. Dựa trên những phát hiện chính của nghiên cứu, biện pháp nào dưới đây hiệu quả nhất trong việc cải thiện chất lượng không khí ở Hà Nội?",
  "options": [
   "A. Giảm đồng bộ các nguồn phát thải nhân sinh: nhiên liệu hóa thạch, đốt sinh khối, và các nguồn tạo OP.",
   "B. Xử lí ô nhiễm vào mùa đông xuân bằng cách cấm đốt rơm rạ và phát thải do nhiệt điện.",
   "C. Hạn chế khai thác nhiệt điện than, thay thế bằng nguyên liệu thân thiện với môi trường.",
   "D. Kiểm soát giao thông ổn định để hạn chế nguồn phát thải gây ô nhiễm không khí do khói bụi."
  ],
  "correctAnswer": "A",
  "explanation": "Đoạn [4] và [6] cho thấy các nguồn nhân sinh (dầu FO, đốt sinh khối, giao thông) đóng góp nhiều nhất và cũng là các nguồn liên quan đến OP.\nĐoạn [6] đề xuất giảm thiểu đồng thời các nguồn đốt nhiên liệu hóa thạch, đốt nhiên liệu rắn, đốt sinh khối và đốt dầu FO để đem lại lợi ích sức khỏe dài hạn.\nCác phương án B, C, D chỉ xử lí một nguồn hoặc một thời điểm riêng lẻ.\nKết luận: đáp án A.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_03",
  "sourceQuestionIndex": 10
 },
 {
  "id": 913051,
  "type": "fill_blank",
  "content": "<div class='reading-passage'><div class='reading-intro'>Đọc văn bản sau và trả lời các câu hỏi từ 11 đến 20:</div><div class='reading-title'>ANH BÉO VÀ ANH GẦY</div><p><span class='reading-para-num'>[1]</span> Trên sân ga của tuyến đường sắt Nikôlai có hai người bạn cũ gặp nhau: một người béo, một người gầy. Anh béo vừa ăn ở nhà ga xong, môi láng nhẫy bơ như quả đào chín. Người anh ta toát ra mùi rượu nho loại nặng, mùi nước hoa cam. Còn anh gầy thì mới xuống tàu, hai tay lỉnh kỉnh nào va li, nào hộp, nào túi. Người anh ta toát ra mùi thịt ướp, mùi bã cà phê. Sau lưng anh ta là một người đàn bà gầy gò, cằm dài – đó là vợ anh ta và một cậu học sinh cao lêu đêu mắt nhíu lại – đó là con trai anh ta.<br>- Porphiri đấy à! – Anh béo kêu lên, khi vừa nhác thấy anh gầy. – Đúng là cậu ư? Ôi, ông bạn thân mến của tôi! Bao nhiêu đông qua hè lại chúng mình không gặp nhau rồi!<br>- Trời! – Anh gầy sửng sốt. – Misa! Bạn từ thuở nhỏ của tôi! Cậu ở đâu ra thế?</p><p><span class='reading-para-num'>[2]</span> Hai người bạn ôm hôn nhau đến ba lần, mắt rưng rưng chăm chăm nhìn nhau. Cả hai đều kinh ngạc một cách đầy thú vị.<br>- Cậu ạ. - Anh gầy bắt đầu nói sau khi hôn xong – Mình quả không ngờ! Đột ngột quá! Nào, cậu nhìn thẳng vào mình xem nào! Ô, trông cậu vẫn đẹp trai như xưa, vẫn lịch thiệp, sang trọng như xưa! Chà, hay thật! À, mà cậu bây giờ thế nào rồi? Giàu không? Lấy vợ chưa? Mình thì có vợ rồi, cậu thấy đấy... Đây, vợ mình đây, Luida, nguyên họ là Vaxenbac, theo đạo Luyte. Còn đây là con trai mình, Naphanain, học sinh lớp ba. Này con, bác đây là bạn hồi nhỏ của bố đấy! Cùng học phổ thông với nhau.<br>Naphanain ngập ngừng một lát rồi bỏ chiếc mũ mềm xuống.<br>- Cùng học phổ thông với bố đấy con ạ. – Anh gầy nói tiếp. – À này, cậu còn nhớ cậu bị chúng nó trêu chọc thế nào không? Chúng nó gọi cậu là Gêxôxtrat vì cậu lấy thuốc lá châm cháy một cuốn sách của thư viện, còn mình thì chúng nó gọi là Ephian vì mình hay mách. Hô…hô... Dạo ấy bọn mình trẻ con thật! Đừng sợ con, Naphanain! Con lại gần bác chút nữa nào... Còn đây là vợ mình, nguyên họ là Vaxenbac, theo đạo Luyte...<br>Naphanain suy nghĩ một lát rồi nép vào sau lưng bố.<br>- Này anh bạn, bây giờ sống ra sao? – Anh béo hỏi, nhìn bạn mình với vẻ đầy hoan hỉ. - Làm ở đâu? Thành đạt rồi chứ?<br>- Ừ, mình cũng có đi làm, anh bạn ạ! Hai năm nay mình là viên chức bậc tám, cũng được mề đay “Xtanixlap”. Lương lậu chẳng đáng là bao... nhưng mà thôi, thây kệ nó! Vợ mình dạy nhạc, mình thì làm thêm tẩu thuốc bằng gỗ. Tẩu đẹp lắm cậu ạ! Mình bán một rúp một cái cơ đấy. Nếu ai mua cả chục hay nhiều hơn thì cậu biết đấy, có bớt chút ít. Cũng cố sống qua loa thế nào xong thôi. Cậu biết không, trước mình làm ở cục, bây giờ thì mình được chuyển về đây, thăng lên bậc bẩy cũng trong ngành đó thôi... Mình sẽ làm ở đây. Còn cậu sao rồi? Chắc là cỡ viên chức bậc năm rồi chứ? Phải không?<br>- Không đâu, anh bạn ạ, cao hơn thế nữa đấy, - Anh béo nói. – Mình là viên chức bậc ba rồi... có hai mề đay của Nhà nước.</p><p><span class='reading-para-num'>[3]</span> Anh gầy bỗng dưng tái mét mặt, ngây ra như phỗng đá, nhưng lát sau thì anh toét miệng cười, mặt mày nhăn nhúm, dường như mắt anh ta sáng hẳn lên. Toàn thân anh ta rúm ró, so vai rụt cổ khúm núm... Cả mấy thứ vali, hộp, túi của anh ta cũng như co rúm lại, nhăn nhó... Chiếc cằm dài của bà vợ như dài thêm ra, thằng Naphanain thì rụt chân vào và gài hết cúc áo lại...<br>- Dạ, bẩm quan trên, tôi... tôi rất lấy làm hân hạnh ạ. Bạn… nghĩa là bạn... từ thuở nhỏ, thế rồi bỗng nhiên làm chức to thế. Hì hì hì...<br>- Thôi, cậu đừng nói thế đi! – Anh béo cau mặt. – Sao cậu lại giở giọng thế? Mình với cậu là bạn từ thuở nhỏ việc gì cậu lại giở giọng quan cách thế.<br>- Dạ bẩm quan... Quan lớn dạy gì kia ạ... – Anh gầy cười hì hì, người càng rúm ró hơn. – Quan lớn chiếu cố cho thế này là đội ơn mưa móc cho kẻ bần hàn đấy ạ... Dạ bẩm quan trên, thưa đây là con trai tôi Naphanain... và vợ tôi là Luida, theo đạo Luyte đấy ạ...<br>Anh béo định quở trách điều gì thêm, nhưng gương mặt anh gầy toát ra vẻ kính cẩn, lâng lâng hoan hỉ đến mức anh béo cảm thấy buồn nôn. Anh béo ngoảnh mặt đi và đưa tay từ biệt anh gầy.<br>Anh gầy nắm ba ngón tay anh béo, cúi gập mình xuống chào và cười lên như một chú tẫu: “Hì hì hì”. Bà vợ mỉm cười. Naphanain kéo chân lại và buông thõng chiếc mũ xuống. Cả ba người đều sững sờ một cách đầy thú vị.</p><p>(Truyện ngắn A.S.P. Sê khốp, NXB Hội Nhà văn, 2006, tr.10-13, Phan Hồng Giang dịch)</p></div>Câu 11. Điền từ không quá hai tiếng vào mỗi chỗ trống trong nhận xét sau đây (nhập các từ theo thứ tự, cách nhau bằng dấu chấm phẩy):<br>Truyện \"Anh béo và anh gầy\" được kể bằng ngôi kể ___, với điểm nhìn trần thuật chủ yếu đặt vào nhân vật ___, qua đó bộc lộ rõ sự chênh lệch về địa vị và tâm thế của hai người bạn cũ.",
  "correctAnswer": "thứ ba; anh gầy",
  "explanation": "Người kể chuyện đứng ngoài câu chuyện, gọi hai nhân vật là “anh béo”, “anh gầy” ở cả ba đoạn [1], [2], [3], nên đây là ngôi kể thứ ba.\nDiễn biến chính của truyện là sự thay đổi thái độ của anh gầy: từ vui mừng, cởi mở ở đoạn [2] sang khúm núm, sợ hãi ở đoạn [3] khi biết bạn là viên chức bậc ba.\nVì vậy điểm nhìn trần thuật chủ yếu đặt vào nhân vật anh gầy.\nKết luận: thứ ba; anh gầy.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_03",
  "sourceQuestionIndex": 11
 },
 {
  "id": 913052,
  "type": "multiple_choice",
  "content": "Câu 12. Anh béo và anh gầy có mối quan hệ thế nào?",
  "options": [
   "A. Là bạn cũ, từng thân thiết nhưng địa vị xã hội khiến họ dần xa cách.",
   "B. Là bạn học thuở nhỏ, gắn bó với nhau qua nhiều kỉ niệm tuổi học trò.",
   "C. Là người quen từ phổ thông, lâu không gặp nên chỉ nhớ biệt danh.",
   "D. Là bạn đồng nghiệp cũ, tình cờ gặp lại trên sân ga đợi tàu Nikôlai."
  ],
  "correctAnswer": "B",
  "explanation": "Đoạn [1] giới thiệu họ là hai người bạn cũ gặp nhau trên sân ga, anh gầy gọi anh béo là “Bạn từ thuở nhỏ của tôi!”.\nĐoạn [2] anh gầy nhắc hai người cùng học phổ thông, nhớ rõ biệt danh Gêxôxtrat và Ephian cùng những trò trêu chọc thời học trò.\nHọ không phải đồng nghiệp, cũng không chỉ nhớ biệt danh; sự xa cách chỉ bộc lộ trong khoảnh khắc gặp lại ở đoạn [3], không phải quá trình dần xa cách.\nKết luận: đáp án B.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_03",
  "sourceQuestionIndex": 12
 },
 {
  "id": 913053,
  "type": "multiple_choice",
  "content": "Câu 13. Trong đoạn [1], sự đối lập đầu tiên giữa anh béo và anh gầy được miêu tả qua chi tiết nào?",
  "options": [
   "A. Số lượng hành lí mang theo và biểu hiện cảm xúc khi gặp lại.",
   "B. Tình trạng hôn nhân và cách xưng hô khi chào hỏi nhau.",
   "C. Địa điểm xuất hiện và phản ứng đầu tiên khi nhận ra nhau.",
   "D. Dáng vẻ bên ngoài và mùi riêng toả ra từ cơ thể mỗi người."
  ],
  "correctAnswer": "D",
  "explanation": "Ngay đầu đoạn [1], nhà văn đối lập một người béo với một người gầy.\nAnh béo môi láng nhẫy bơ, toát ra mùi rượu nho loại nặng, mùi nước hoa cam; anh gầy lỉnh kỉnh va li, hộp, túi, toát ra mùi thịt ướp, mùi bã cà phê.\nĐó là đối lập về dáng vẻ bên ngoài và mùi riêng tỏa ra từ cơ thể mỗi người.\nKết luận: đáp án D.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_03",
  "sourceQuestionIndex": 13
 },
 {
  "id": 913054,
  "type": "true_false",
  "content": "Câu 14. Những nhận định sau về nhân vật trong truyện Anh béo và anh gầy là đúng hay sai?",
  "options": [],
  "propositions": [
   "1. Ở đoạn [1], hai nhân vật chính đều được khắc họa ở phương diện ngoại hình.",
   "2. Ở đoạn [2], nhân vật anh béo chủ yếu được miêu tả ở phương diện suy nghĩ.",
   "3. Ở đoạn [2], nhân vật anh gầy chủ yếu được miêu tả ở phương diện lời nói.",
   "4. Ở đoạn [3], hai nhân vật chính tương đồng về tính cách, khác biệt về cảnh ngộ."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false",
   "2": "true",
   "3": "false"
  },
  "explanation": "Ý 1 đúng: đoạn [1] khắc họa ngoại hình, dáng vẻ và mùi của cả anh béo lẫn anh gầy.\nÝ 2 sai: ở đoạn [2] anh béo chủ yếu xuất hiện qua lời hỏi han bạn, không được miêu tả ở phương diện suy nghĩ.\nÝ 3 đúng: đoạn [2] phần lớn là lời anh gầy nói liên tục giới thiệu vợ con, kể kỉ niệm và hoàn cảnh của mình.\nÝ 4 sai: đoạn [3] hai nhân vật đối lập cả về cảnh ngộ, địa vị lẫn tính cách, tâm thế: anh gầy khúm núm còn anh béo khó chịu, cau mặt.\nKết luận: Đúng – Sai – Đúng – Sai.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_03",
  "sourceQuestionIndex": 14
 },
 {
  "id": 913055,
  "type": "drag_drop",
  "content": "Câu 15. Kéo từ ngữ phù hợp thả vào chỗ trống để hoàn thành nhận định về nhân vật anh gầy.<br>Nhà văn A.S.P. Sê khốp đã khắc họa thành công [1] của nhân vật anh gầy trong cuộc gặp gỡ chóng vánh. Khi mới gặp lại anh béo, anh gầy có thái độ [2], cách trò chuyện [3]. Khi biết anh béo có địa vị xã hội cao, anh gầy tỏ thái độ [4], cách xưng hô [5]. Lúc này, anh gầy coi anh béo như một [6] mà anh ta muốn kết thân.",
  "choices": [
   "bước ngoặt thời cơ",
   "quan chức cấp cao",
   "xã giao, kiểu cách",
   "sợ hãi, khúm núm",
   "người bạn tâm giao",
   "vui mừng, cởi mở",
   "diễn biến tâm lí",
   "xấu hổ, ngượng ngùng",
   "thân mật, tự nhiên"
  ],
  "correctAnswer": [
   "diễn biến tâm lí",
   "vui mừng, cởi mở",
   "thân mật, tự nhiên",
   "sợ hãi, khúm núm",
   "xã giao, kiểu cách",
   "quan chức cấp cao"
  ],
  "explanation": "Truyện khắc họa diễn biến tâm lí của anh gầy trong cuộc gặp ngắn ngủi.\nỞ đoạn [2], khi mới gặp lại, anh gầy sửng sốt, vui mừng, cởi mở, trò chuyện thân mật, tự nhiên bằng cách xưng hô “cậu – mình”.\nỞ đoạn [3], khi biết anh béo là viên chức bậc ba, anh gầy tái mặt, rúm ró, tỏ thái độ sợ hãi, khúm núm, xưng hô xã giao, kiểu cách “dạ, bẩm quan trên”.\nLúc này anh béo trong mắt anh gầy không còn là bạn cũ mà là một quan chức cấp cao.\nKết luận: diễn biến tâm lí – vui mừng, cởi mở – thân mật, tự nhiên – sợ hãi, khúm núm – xã giao, kiểu cách – quan chức cấp cao.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_03",
  "sourceQuestionIndex": 15
 },
 {
  "id": 913056,
  "type": "multiple_choice",
  "content": "Câu 16. Trong đoạn [3], cảm giác buồn nôn của anh béo xảy ra ngay sau hành động nào của anh gầy?",
  "options": [
   "A. Anh gầy cúi rạp mình, cười biết ơn và nhấn mạnh việc “được quan lớn chiếu cố”.",
   "B. Anh gầy tiếp tục khoe khoang, kể khổ để kêu gọi lòng thương hại của anh béo.",
   "C. Anh gầy nhắc lại quá khứ nghèo khổ và những kỉ niệm hai người cùng bị trêu chọc.",
   "D. Anh gầy đổi giọng xưng hô, hạ mình khúm núm và tiếp tục giới thiệu người nhà."
  ],
  "correctAnswer": "D",
  "explanation": "Đoạn [3] cho thấy anh gầy đổi giọng sang “dạ, bẩm quan trên”, người càng rúm ró, nói “Quan lớn chiếu cố cho thế này là đội ơn mưa móc cho kẻ bần hàn” rồi tiếp tục giới thiệu con trai Naphanain và vợ Luida.\nNgay sau đó nhà văn viết gương mặt anh gầy toát ra vẻ kính cẩn, lâng lâng hoan hỉ đến mức anh béo cảm thấy buồn nôn.\nHành động cúi gập mình chào ở phương án A xảy ra sau khi anh béo đã đưa tay từ biệt.\nKết luận: đáp án D.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_03",
  "sourceQuestionIndex": 16
 },
 {
  "id": 913057,
  "type": "true_false",
  "content": "Câu 17. Dưới đây là những nhận định về nội dung tư tưởng của truyện Anh béo và anh gầy. Mỗi nhận định đúng hay sai?",
  "options": [],
  "propositions": [
   "1. Truyện lên án thái độ coi thường người yếu thế của một bộ phận có địa vị cao trong xã hội.",
   "2. Truyện nhắc nhở con người chọn cách ứng xử linh hoạt để thích nghi với hoàn cảnh thay đổi.",
   "3. Truyện phê phán tâm lí sợ hãi trước quyền lực dẫn đến mặc cảm thấp kém của bản thân.",
   "4. Truyện phản ánh sự chênh lệch về địa vị xã hội có thể làm rạn nứt những quan hệ thân thiết."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "false",
   "2": "true",
   "3": "true"
  },
  "explanation": "Ý 1 sai: anh béo ở đoạn [2] và [3] thân thiện, hoan hỉ, còn cau mặt ngăn bạn giở giọng quan cách, không hề coi thường người yếu thế.\nÝ 2 sai: truyện không cổ vũ ứng xử linh hoạt để thích nghi; thái độ khúm núm của anh gầy bị đặt dưới ánh sáng phê phán.\nÝ 3 đúng: đoạn [3] anh gầy tái mặt, rúm ró, tự hạ mình trước địa vị của bạn, thể hiện tâm lí sợ hãi trước quyền lực và mặc cảm thấp kém.\nÝ 4 đúng: chỉ vì biết bạn là viên chức bậc ba, tình bạn thuở nhỏ lập tức biến thành quan hệ quan trên – kẻ bần hàn, anh béo ngoảnh mặt từ biệt.\nKết luận: Sai – Sai – Đúng – Đúng.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_03",
  "sourceQuestionIndex": 17
 },
 {
  "id": 913058,
  "type": "multiple_choice",
  "content": "Câu 18. Đặc điểm nào dưới đây thể hiện chính xác nhất bản chất tiếng cười trong truyện Anh béo và anh gầy?",
  "options": [
   "A. Tiếng cười tự trào - khẳng định vai trò quan trọng của tầng lớp tinh hoa có địa vị cao trong xã hội.",
   "B. Tiếng cười châm biếm – phản ánh tâm lí mặc cảm của những người yếu thế khi bị bỏ lại phía sau.",
   "C. Tiếng cười bi hài – nỗ lực cứu tình bạn bất thành trong tình huống quan hệ quyền lực bất bình đẳng.",
   "D. Tiếng cười trào phúng – đan xen sắc thái hài hước và chua chát trước thân phận và phẩm giá con người."
  ],
  "correctAnswer": "D",
  "explanation": "Tình huống truyện gây cười: anh gầy đang cởi mở bỗng rúm ró, xưng “dạ, bẩm quan trên”, cười “hì hì hì” ở đoạn [3].\nNhưng tiếng cười ấy chua chát vì phơi bày sự tự đánh mất phẩm giá của con người trước địa vị, quyền lực.\nĐó là tiếng cười trào phúng đặc trưng của Sê khốp, không phải tự trào khẳng định tầng lớp tinh hoa hay chỉ là châm biếm tâm lí mặc cảm.\nKết luận: đáp án D.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_03",
  "sourceQuestionIndex": 18
 },
 {
  "id": 913059,
  "type": "multiple_choice",
  "content": "Câu 19. Dòng nào dưới đây nêu KHÔNG đúng về nghệ thuật truyện Anh béo và anh gầy?",
  "options": [
   "A. Truyện có kết cấu đơn tuyến, phát triển qua chuỗi đối thoại mang tính kịch tính.",
   "B. Tình huống hài kịch được vận dụng để bộc lộ mâu thuẫn trong ứng xử xã hội.",
   "C. Tâm lí nhân vật thể hiện sinh động qua giọng kể chuyện mang màu sắc chủ quan.",
   "D. Thủ pháp đối lập trong khắc hoạ nhân vật là thủ pháp nổi bật nhất trong truyện."
  ],
  "correctAnswer": "C",
  "explanation": "Truyện phát triển theo một tuyến duy nhất là cuộc gặp trên sân ga, chủ yếu qua đối thoại, đúng như phương án A.\nTình huống hài kịch và thủ pháp đối lập béo – gầy, địa vị cao – thấp, cởi mở – khúm núm là nổi bật, đúng như B và D.\nGiọng kể của Sê khốp khách quan, lạnh lùng, để nhân vật tự bộc lộ qua lời nói và cử chỉ, không mang màu sắc chủ quan.\nKết luận: đáp án C.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_03",
  "sourceQuestionIndex": 19
 },
 {
  "id": 913060,
  "type": "multiple_choice",
  "content": "Câu 20. Dưới góc nhìn nghệ thuật trào phúng, nhân vật anh gầy trong truyện tiêu biểu cho kiểu người nào trong xã hội?",
  "options": [
   "A. Kiểu người biết hạ mình đúng lúc để giữ thể diện và duy trì mối quan hệ xã hội.",
   "B. Kiểu người nhạy cảm, hành xử theo cảm tính trong tình huống bất bình đẳng quyền lực.",
   "C. Kiểu người từng chịu thiệt thòi, hành xử mềm mỏng để thích nghi và tránh tổn thương.",
   "D. Kiểu người bị tha hóa, đánh mất phẩm giá của bản thân bởi tâm thế phục tùng địa vị."
  ],
  "correctAnswer": "D",
  "explanation": "Ở đoạn [2] anh gầy còn là người bạn cởi mở, tự nhiên, nhưng vừa nghe bạn là viên chức bậc ba ở đoạn [3] đã tái mặt, rúm ró, tự xưng “kẻ bần hàn” và đội ơn “mưa móc”.\nSự thay đổi ấy không phải khéo léo giữ thể diện hay mềm mỏng thích nghi, mà là tự hạ thấp, đánh mất phẩm giá trước địa vị.\nĐó là kiểu người bị tha hóa bởi tâm thế phục tùng quyền lực mà nghệ thuật trào phúng của Sê khốp phê phán.\nKết luận: đáp án D.",
  "section": "reading",
  "sectionLabel": "Tư duy Đọc hiểu",
  "sourceExamId": "tsa_dochieu_03",
  "sourceQuestionIndex": 20
 },
 {
  "id": 913061,
  "type": "drag_drop",
  "content": "<div class='p-4 mb-5 bg-slate-50 border-l-4 border-purple-500 rounded-r-xl text-sm text-gray-700 leading-relaxed'><b>Đọc văn bản sau và trả lời các câu hỏi từ 1 đến 5:</b><br>Nhân đôi DNA (tái bản DNA) là quá trình sao chép các phân tử DNA xoắn kép trước mỗi lần phân bào, tạo ra hai phân tử DNA giống nhau hoàn toàn và giống với DNA mẹ.<br>Có ba mô hình nhân đôi của DNA được đưa ra:<br>1. Mô hình bảo toàn: hai mạch làm khuôn kết hợp trở lại với nhau sau quá trình sao chép; sợi xoắn kép mẹ được khôi phục lại như ban đầu.<br>2. Mô hình bán bảo toàn: hai mạch của sợi xoắn kép mẹ tách nhau ra; mỗi mạch được dùng làm khuôn để tổng hợp nên một sợi kép mới.<br>3. Mô hình phân tán: mỗi mạch của hai phân tử DNA sợi kép con đều là hỗn hợp của các phân tử đoạn cũ xen lẫn với các phân tử đoạn mới tổng hợp.<br>Meselson – Stahl đã tiến hành thí nghiệm trên vi khuẩn <i>E. coli</i> với thiết kế như sau: Vi khuẩn sẽ được nuôi cấy qua nhiều thế hệ trên môi trường có chứa nitrogen đồng vị nặng $^{15}\\text{N}$ và nitrogen thường $^{14}\\text{N}$. Nguyên tắc của thí nghiệm dựa trên khả năng phân biệt tỉ trọng của hai đồng vị $^{15}\\text{N}$ và $^{14}\\text{N}$ có mặt trong các loại DNA khi li tâm tỉ trọng cùng với muối CsCl để tạo gradient nồng độ.<br><img src='file/vlcma-kh03-cau01.png' class='mt-3 mb-3 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'><div class='text-center text-xs italic'>Hình 1. Quá trình thí nghiệm của Meselson – Stahl</div>– Thế hệ đầu (thế hệ 0): Vi khuẩn được nuôi trên môi trường chứa $^{15}\\text{N}$, các nguyên tử nitrogen trong DNA của vi khuẩn sẽ là $^{15}\\text{N}$. Sau khi nuôi, tiến hành tách DNA và đem li tâm trên thang nồng độ CsCl, nhận thấy ở thế hệ 0 chỉ chứa một dải đơn có tỉ trọng cao. Như vậy, tất cả DNA của thế hệ cha mẹ đều chứa hai sợi với nitrogen nặng.<br>– Thế hệ 1: Chuyển vi khuẩn ở thế hệ 0 sang nuôi trên môi trường chứa $^{14}\\text{N}$. Thời gian và điều kiện nuôi tương tự như ở thế hệ 0. Sau khi tách DNA và đem li tâm, thấy ở thế hệ 1 chỉ chứa một dải đơn có tỉ trọng trung bình. Như vậy, mỗi phân tử con ở thế hệ 1 có một sợi chứa nitrogen nặng của bố mẹ và một sợi bổ sung mới tổng hợp có cấu tạo từ nitrogen nhẹ $^{14}\\text{N}$, gọi là sợi DNA lai.<br>– Thế hệ 2: Tiếp tục chuyển vi khuẩn của thế hệ 1 sang thế hệ 2 và nuôi trên môi trường chứa $^{14}\\text{N}$. Quá trình thí nghiệm tiến hành tương tự như ở các thế hệ trên. Sau khi tách DNA và li tâm, quan sát thấy có một nửa số lượng phân tử DNA là phân tử lai giống thế hệ 1 và một nửa số lượng còn lại là phân tử DNA với cả hai sợi đều mang $^{14}\\text{N}$.<br>Kết quả thực nghiệm là bằng chứng cho thấy quá trình sao chép DNA đã diễn ra theo cơ chế bán bảo toàn.</div>Tiếp tục thực hiện thí nghiệm của Meselson – Stahl, sau 2 thế hệ nuôi cấy, tiến hành tách DNA và đem li tâm trên thang nồng độ CsCl sẽ thu được hai loại DNA: [1], chứa cả $^{15}\\text{N}$ và $^{14}\\text{N}$; và không thể thu được loại DNA [2] vì DNA được sao chép theo cơ chế [3].",
  "choices": [
   "bán bảo toàn",
   "phân tán",
   "bảo toàn",
   "chứa toàn bộ $^{14}\\text{N}$",
   "chứa toàn bộ $^{15}\\text{N}$"
  ],
  "correctAnswer": [
   "chứa toàn bộ $^{14}\\text{N}$",
   "chứa toàn bộ $^{15}\\text{N}$",
   "bán bảo toàn"
  ],
  "explanation": "Ở thế hệ 2 (nuôi trên $^{14}\\text{N}$), văn bản cho biết một nửa phân tử DNA là phân tử lai (một mạch $^{15}\\text{N}$ cũ, một mạch $^{14}\\text{N}$ mới) và một nửa còn lại có cả hai mạch đều mang $^{14}\\text{N}$.\nKhông còn phân tử nào gồm hai mạch $^{15}\\text{N}$ như thế hệ 0, vì hai mạch mẹ đã tách ra làm khuôn cho hai phân tử con — đúng cơ chế bán bảo toàn.\nVậy [1] chứa toàn bộ $^{14}\\text{N}$, [2] chứa toàn bộ $^{15}\\text{N}$, [3] bán bảo toàn.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_03",
  "sourceQuestionIndex": 1
 },
 {
  "id": 913062,
  "type": "multiple_choice",
  "content": "Nhận định nào về thí nghiệm của Meselson – Stahl là chính xác?",
  "options": [
   "A. Vi khuẩn <i>E. coli</i> được nuôi cấy đồng thời trong môi trường chứa $^{14}\\text{N}$ và $^{15}\\text{N}$.",
   "B. DNA được sao chép theo ba cơ chế bán bảo toàn, bảo toàn và phân tán.",
   "C. Sợi bổ sung mới tổng hợp sau thế hệ 1 gọi là DNA lai vì chứa cả $^{15}\\text{N}$ và $^{14}\\text{N}$.",
   "D. Từ thế hệ thứ 2 trở đi, sẽ thu được phân tử DNA với cả hai mạch đều mang $^{14}\\text{N}$."
  ],
  "correctAnswer": "D",
  "explanation": "A sai vì vi khuẩn được nuôi lần lượt: trước trên $^{15}\\text{N}$, sau chuyển sang $^{14}\\text{N}$, không nuôi đồng thời.\nB sai vì kết quả chỉ chứng minh cơ chế bán bảo toàn.\nC sai vì sợi mới tổng hợp ở thế hệ 1 chỉ chứa $^{14}\\text{N}$; chính phân tử DNA con (gồm một mạch cũ $^{15}\\text{N}$ và một mạch mới $^{14}\\text{N}$) mới là DNA lai.\nD đúng: từ thế hệ 2 đã xuất hiện phân tử DNA có cả hai mạch đều mang $^{14}\\text{N}$ và các thế hệ sau vẫn có loại này.\nĐáp án D.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_03",
  "sourceQuestionIndex": 2
 },
 {
  "id": 913063,
  "type": "true_false",
  "content": "Xét tính đúng sai của những nhận định về điều sẽ xảy ra trước khi một sợi polynucleotide được tổng hợp trong cả ba mô hình nhân đôi phân tử DNA:",
  "options": [],
  "propositions": [
   "1) Phân tử DNA bố mẹ phải được loại bỏ.",
   "2) Các base nitrogen trên 2 mạch đơn phải được tách nhau ra.",
   "3) Sợi DNA mẹ phải được cắt thành các mảnh nhỏ."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "true",
   "2": "false"
  },
  "explanation": "1) Sai: DNA mẹ không bị loại bỏ; các mạch của nó được dùng làm khuôn (ở mô hình bảo toàn còn được khôi phục).\n2) Đúng: ở cả ba mô hình, hai mạch của DNA mẹ phải tách nhau ra để lộ các base làm khuôn tổng hợp mạch mới.\n3) Sai: việc cắt thành các mảnh nhỏ chỉ gắn với mô hình phân tán, không phải điều kiện chung của cả ba mô hình.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_03",
  "sourceQuestionIndex": 3
 },
 {
  "id": 913064,
  "type": "fill_blank",
  "content": "Điền số tự nhiên thích hợp vào chỗ trống:<br>Nếu ban đầu nuôi cấy vi khuẩn <i>E. coli</i> trong môi trường có chứa phân tử $^{14}\\text{N}$ (nhẹ), sau đó đưa sang nuôi trong môi trường $^{15}\\text{N}$ (nặng). Sau 3 thế hệ, tiến hành tách DNA và đem li tâm trên thang nồng độ CsCl thì tỉ lệ DNA chỉ chứa $^{14}\\text{N}$ là ________ %, DNA chứa $^{15}\\text{N}$ là ________ %.",
  "options": [],
  "correctAnswer": "0; 100",
  "explanation": "DNA ban đầu có hai mạch $^{14}\\text{N}$.\nTheo cơ chế bán bảo toàn, sau 3 thế hệ trong môi trường $^{15}\\text{N}$ có $2^3=8$ phân tử DNA: 2 phân tử lai (mỗi phân tử giữ một mạch $^{14}\\text{N}$ gốc và một mạch $^{15}\\text{N}$ mới) và 6 phân tử có cả hai mạch $^{15}\\text{N}$.\nKhông còn phân tử nào chỉ chứa $^{14}\\text{N}$ (0%), còn mọi phân tử đều chứa ít nhất một mạch $^{15}\\text{N}$ nên tỉ lệ DNA chứa $^{15}\\text{N}$ là 100%.\nĐáp án: 0; 100.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_03",
  "sourceQuestionIndex": 4
 },
 {
  "id": 913065,
  "type": "true_false",
  "content": "Xét tính đúng sai của các phát biểu dưới đây khi vi khuẩn <i>E. coli</i> nuôi trong môi trường chỉ có nitrogen đồng vị nặng $^{15}\\text{N}$, sau đó chuyển sang môi trường chỉ có nitrogen đồng vị nhẹ $^{14}\\text{N}$?",
  "options": [],
  "propositions": [
   "1) Sau 1 thế hệ, tất cả phân tử DNA đều chứa $^{14}\\text{N}$.",
   "2) Tỉ lệ % số mạch chứa $^{15}\\text{N}$ giảm dần qua các thế hệ nuôi cấy.",
   "3) Khi khối lượng DNA tăng lên 64 lần thì <i>E. coli</i> đã được nuôi cấy qua 5 thế hệ."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "true",
   "2": "false"
  },
  "explanation": "1) Đúng: sau 1 thế hệ mọi phân tử DNA đều là DNA lai, mỗi phân tử có một mạch mới $^{14}\\text{N}$ nên đều chứa $^{14}\\text{N}$.\n2) Đúng: số mạch $^{15}\\text{N}$ gốc không đổi (2 mạch) trong khi tổng số mạch tăng gấp đôi mỗi thế hệ, nên tỉ lệ % mạch chứa $^{15}\\text{N}$ giảm dần.\n3) Sai: khối lượng DNA tăng $64=2^6$ lần ứng với 6 thế hệ, không phải 5.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_03",
  "sourceQuestionIndex": 5
 },
 {
  "id": 913066,
  "type": "multiple_choice",
  "content": "<div class='p-4 mb-5 bg-slate-50 border-l-4 border-purple-500 rounded-r-xl text-sm text-gray-700 leading-relaxed'><b>Đọc văn bản sau và trả lời các câu hỏi từ 6 đến 10:</b><br>Xăng dùng cho các loại động cơ thông dụng như ô tô, xe máy là hỗn hợp các hydrocarbon no ở thể lỏng (từ $\\text{C}_5\\text{H}_{12}$ đến $\\text{C}_{12}\\text{H}_{26}$). Chất lượng xăng được đánh giá qua chỉ số octane. Chỉ số octane (hoặc số octane, trị số octane) là một đại lượng đặc trưng dùng để đo lường hiệu năng của nhiên liệu. Nó đặc trưng cho khả năng chống kích nổ của nhiên liệu. Khi giá trị octane càng cao thì khả năng chịu nén của nhiên liệu trước khi phát nổ (đốt cháy) càng lớn và ngược lại.<br>Những nhiên liệu có chỉ số octane cao thường được dùng cho các động cơ xăng hiệu suất cao, có tỉ số nén lớn. Những nhiên liệu có chỉ số octane thấp hơn (với chỉ số cetane cao hơn) thích hợp với động cơ diesel. Các tỷ lệ khác nhau của heptane và isooctane được trộn lẫn để thu được các hỗn hợp có chỉ số octane nằm trong khoảng từ 0 đến 100 (xem bảng 1).<br><b>Bảng 1</b><table class='w-full text-center border-collapse border border-gray-300 mt-2 mb-3 text-xs bg-white'><tr><th class='border border-gray-300 p-1.5'>Thể tích của heptane (ml)</th><th class='border border-gray-300 p-1.5'>Thể tích của isooctane (ml)</th><th class='border border-gray-300 p-1.5'>Chỉ số octane</th></tr><tr><td class='border border-gray-300 p-1.5'>0</td><td class='border border-gray-300 p-1.5'>100</td><td class='border border-gray-300 p-1.5'>100</td></tr><tr><td class='border border-gray-300 p-1.5'>10</td><td class='border border-gray-300 p-1.5'>90</td><td class='border border-gray-300 p-1.5'>90</td></tr><tr><td class='border border-gray-300 p-1.5'>25</td><td class='border border-gray-300 p-1.5'>75</td><td class='border border-gray-300 p-1.5'>75</td></tr><tr><td class='border border-gray-300 p-1.5'>50</td><td class='border border-gray-300 p-1.5'>50</td><td class='border border-gray-300 p-1.5'>50</td></tr><tr><td class='border border-gray-300 p-1.5'>90</td><td class='border border-gray-300 p-1.5'>10</td><td class='border border-gray-300 p-1.5'>10</td></tr><tr><td class='border border-gray-300 p-1.5'>100</td><td class='border border-gray-300 p-1.5'>0</td><td class='border border-gray-300 p-1.5'>0</td></tr></table><i>Thí nghiệm 1</i><br>Các mẫu của mỗi hỗn hợp nhiên liệu liệt kê trong bảng 1 được đốt cháy trong động cơ thử nghiệm ở tốc độ động cơ là 600 vòng/phút. Số lần gõ mỗi phút được xác định cho mỗi hỗn hợp. Điều này được thực hiện để có thể chỉ định chỉ số octane cho bất kỳ loại nhiên liệu nào bằng cách đo tốc độ gõ của nó.<br><i>Thí nghiệm 2</i><br>Tetraethyllead (TEL) là một chất phụ gia, khi thêm vào nhiên liệu sẽ làm thay đổi chỉ số octane của nó. Các lượng TEL khác nhau đã được thêm vào 1000 ml mẫu isooctane. Mỗi hỗn hợp nhiên liệu được thử nghiệm trong điều kiện giống thí nghiệm 1 và tốc độ gõ đo được được sử dụng để xác định chỉ số octane (xem hình 1).<br><img src='file/vlcma-kh03-cau06.png' class='mt-3 mb-3 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'><div class='text-center text-xs italic'>Hình 1. Mối quan hệ giữa lượng TEL thêm vào hỗn hợp nhiên liệu và chỉ số octane</div><i>Thí nghiệm 3</i><br>Chỉ số octane của động cơ (EOR) là chỉ số octane tối thiểu của nhiên liệu để động cơ hoạt động mà không bị hỏng. Nhiên liệu A và B được đốt cháy riêng biệt trong một động cơ ở các tốc độ khác nhau. Bảng 2 cho thấy chỉ số octane được xác định cho từng loại nhiên liệu ở từng tốc độ động cơ và EOR của động cơ ở từng tốc độ.<br><b>Bảng 2</b><table class='w-full text-center border-collapse border border-gray-300 mt-2 mb-3 text-xs bg-white'><tr><th class='border border-gray-300 p-1.5'>Tốc độ động cơ (vòng/phút)</th><th class='border border-gray-300 p-1.5'>EOR</th><th class='border border-gray-300 p-1.5'>Chỉ số octane trong động cơ của nhiên liệu A</th><th class='border border-gray-300 p-1.5'>Chỉ số octane trong động cơ của nhiên liệu B</th></tr><tr><td class='border border-gray-300 p-1.5'>1500</td><td class='border border-gray-300 p-1.5'>97,4</td><td class='border border-gray-300 p-1.5'>98,4</td><td class='border border-gray-300 p-1.5'>96,7</td></tr><tr><td class='border border-gray-300 p-1.5'>2000</td><td class='border border-gray-300 p-1.5'>95,3</td><td class='border border-gray-300 p-1.5'>96,6</td><td class='border border-gray-300 p-1.5'>96,1</td></tr><tr><td class='border border-gray-300 p-1.5'>2500</td><td class='border border-gray-300 p-1.5'>93,5</td><td class='border border-gray-300 p-1.5'>95,0</td><td class='border border-gray-300 p-1.5'>95,4</td></tr><tr><td class='border border-gray-300 p-1.5'>3000</td><td class='border border-gray-300 p-1.5'>91,9</td><td class='border border-gray-300 p-1.5'>92,3</td><td class='border border-gray-300 p-1.5'>93,8</td></tr><tr><td class='border border-gray-300 p-1.5'>3500</td><td class='border border-gray-300 p-1.5'>90,6</td><td class='border border-gray-300 p-1.5'>90,9</td><td class='border border-gray-300 p-1.5'>92,5</td></tr></table></div>Phát biểu sau đúng hay sai?<br>Octane là một hydrocarbon thuộc họ alkane có công thức hóa học là $\\text{C}_8\\text{H}_{18}$, là chất lỏng không màu, có tính chống nổ kém, không tan trong nước và có trong dầu mỏ.",
  "options": [
   "A. Đúng.",
   "B. Sai."
  ],
  "correctAnswer": "A",
  "explanation": "Octane ($\\text{C}_8\\text{H}_{18}$) là alkane mạch thẳng, chất lỏng không màu, không tan trong nước, có trong dầu mỏ và khả năng chống kích nổ kém (khác với đồng phân nhánh isooctane có chỉ số octane chuẩn 100).\nPhát biểu đúng.\nĐáp án A.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_03",
  "sourceQuestionIndex": 6
 },
 {
  "id": 913067,
  "type": "true_false",
  "content": "Các phát biểu sau đúng hay sai?",
  "options": [],
  "propositions": [
   "1) Nếu 2 ml heptane được trộn với 8 ml isooctane thì chỉ số octane của hỗn hợp này là 80.",
   "2) Xăng RON 92 có chỉ số octane là 92 là hỗn hợp chỉ chứa 92% isooctane và 8% heptane.",
   "3) Đồng phân của octane có công thức 2,2,4-trimethylhexane (isooctane) là một thành phần của xăng, có tính chống nổ, được dùng làm chất chuẩn để đánh giá tính chống nổ của xăng qua chỉ số octane.",
   "4) Cách làm tăng chỉ số octane của xăng hoặc các nhiên liệu khác là bổ sung các chất phụ gia như: toluene, ethanol, MTBE (methyl tert-butyl ether), ETBE (ethyl tert-butyl ether), TEL (tetraethyllead). Trong đó, ethanol là chất phụ gia gây nên những tác động xấu đến con người và môi trường."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false",
   "2": "false",
   "3": "false"
  },
  "explanation": "1) Đúng: 2 ml heptane + 8 ml isooctane tức 80% isooctane, theo quy luật bảng 1 chỉ số octane là 80.\n2) Sai: RON 92 chỉ có khả năng chống kích nổ tương đương hỗn hợp chuẩn 92% isooctane + 8% heptane, bản thân xăng không chỉ chứa hai chất đó.\n3) Sai: isooctane là 2,2,4-trimethylpentane, không phải 2,2,4-trimethylhexane (chất này có 9 carbon, không phải đồng phân của octane).\n4) Sai: phụ gia gây tác động xấu nổi bật đến con người và môi trường là TEL (chứa chì độc), không phải ethanol.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_03",
  "sourceQuestionIndex": 7
 },
 {
  "id": 913068,
  "type": "drag_drop",
  "content": "Dựa trên bảng 1 và thí nghiệm 2, nếu thêm 3 ml TEL vào hỗn hợp gồm 100 ml heptane và 900 ml isooctane thì chỉ số octane của nhiên liệu thu được có giá trị [1].",
  "choices": [
   "dưới 55",
   "nằm trong khoảng từ 90 đến 125",
   "lớn hơn 125",
   "nằm trong khoảng từ 55 đến 90"
  ],
  "correctAnswer": [
   "nằm trong khoảng từ 90 đến 125"
  ],
  "explanation": "Hỗn hợp 100 ml heptane + 900 ml isooctane chứa 90% isooctane nên theo bảng 1 có chỉ số octane 90.\nHình 1 cho thấy thêm TEL vào 1000 ml isooctane làm chỉ số octane tăng từ 100 lên khoảng 125 và bão hòa từ khoảng 2 ml TEL;\nthêm 3 ml TEL vào 1000 ml hỗn hợp trên sẽ nâng chỉ số octane lên trên 90 nhưng không vượt mức bão hòa khoảng 125.\nVậy giá trị nằm trong khoảng từ 90 đến 125.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_03",
  "sourceQuestionIndex": 8
 },
 {
  "id": 913069,
  "type": "multiple_choice",
  "content": "Giả sử một thử nghiệm được thực hiện trong thí nghiệm 3 ở tốc độ động cơ là 2200 vòng/phút, chỉ số octane có nhiều khả năng nhất được xác định cho nhiên liệu A và nhiên liệu B lần lượt là",
  "options": [
   "A. 95,0 và 95,4.",
   "B. 96,1 và 95,8.",
   "C. 96,6 và 96,1.",
   "D. 97,6 và 96,4."
  ],
  "correctAnswer": "B",
  "explanation": "Nội suy tuyến tính giữa 2000 và 2500 vòng/phút (2200 nằm ở 2/5 khoảng): nhiên liệu A: $96{,}6-\\frac{200}{500}(96{,}6-95{,}0)=96{,}6-0{,}64\\approx96{,}0$;\nnhiên liệu B: $96{,}1-\\frac{200}{500}(96{,}1-95{,}4)=96{,}1-0{,}28\\approx95{,}8$.\nCặp giá trị gần nhất trong các phương án là 96,1 và 95,8.\nĐáp án B.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_03",
  "sourceQuestionIndex": 9
 },
 {
  "id": 913070,
  "type": "multiple_choice",
  "content": "Dựa vào thí nghiệm 3, khi tốc độ động cơ tăng lên, chỉ số octane tối thiểu của nhiên liệu cần thiết để động cơ hoạt động mà không bị hỏng",
  "options": [
   "A. chỉ tăng.",
   "B. chỉ giảm.",
   "C. tăng rồi giảm.",
   "D. giảm rồi tăng."
  ],
  "correctAnswer": "B",
  "explanation": "Chỉ số octane tối thiểu cần thiết chính là EOR.\nTheo bảng 2, khi tốc độ tăng từ 1500 đến 3500 vòng/phút, EOR giảm đều: 97,4 → 95,3 → 93,5 → 91,9 → 90,6.\nVậy chỉ số này chỉ giảm.\nĐáp án B.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_03",
  "sourceQuestionIndex": 10
 },
 {
  "id": 913071,
  "type": "multiple_choice",
  "content": "<div class='p-4 mb-5 bg-slate-50 border-l-4 border-purple-500 rounded-r-xl text-sm text-gray-700 leading-relaxed'><b>Đọc văn bản sau và trả lời các câu hỏi từ 11 đến 15:</b><br>Sao Diêm Vương, được phát hiện vào năm 1930 và là vật thể trực tiếp quay quanh Mặt Trời. Đây là hành tinh nhỏ nhất trong Hệ Mặt Trời, với diện tích bề mặt nhỏ hơn Trái Đất hơn 300 lần. Gần đây, việc phân loại Sao Diêm Vương là một hành tinh gây ra những tranh luận. Hai nhà khoa học thảo luận vấn đề Sao Diêm Vương là một hành tinh hay là một thiên thể khác?<br><b>Nhà khoa học 1</b><br>Sao Diêm Vương chắc chắn là một hành tinh. Một số nhà thiên văn học cho rằng Sao Diêm Vương bị tước bỏ tư cách hành tinh, lập luận cho rằng nó chính xác hơn là một tiểu hành tinh hoặc sao chổi. Tuy nhiên, với đường kính xấp xỉ 1477 Mile, Sao Diêm Vương lớn hơn gần 1000 lần so với một sao chổi trung bình và nó không có đuôi bụi và khí như sao chổi. Một hành tinh có thể được mô tả như một vật thể không quay quanh Mặt Trăng, quay quanh Mặt Trời, không tạo ra phản ứng tổng hợp hạt nhân và đủ lớn để bị lực hấp dẫn của chính nó kéo thành hình cầu. Theo đúng định nghĩa, Sao Diêm Vương là một hành tinh. Sao Diêm Vương rõ ràng không phải là một Mặt Trăng, vì nó không quay quanh hành tinh khác. Mặc dù quỹ đạo của Sao Diêm Vương không đều so với các hành tinh khác trong Hệ Mặt Trời, nhưng rõ ràng là nó quay quanh Mặt Trời. Sao Diêm Vương không tạo ra nhiệt bằng phản ứng phân hạch hạt nhân, giúp phân biệt nó với một ngôi sao. Nó đủ lớn để bị lực hấp dẫn của chính nó kéo thành hình cầu, giúp phân biệt nó với sao chổi hoặc tiểu hành tinh.<br><b>Nhà khoa học 2</b><br>Có nhiều sự thật về Sao Diêm Vương cho thấy rằng nó thực sự không phải là một hành tinh mà là một thành viên của Vành đai Kuiper, một nhóm sao chổi khá lớn quay quanh Mặt Trời bên ngoài Sao Hải Vương. Đầu tiên, Sao Diêm Vương được tạo thành chủ yếu từ đá với băng, cũng như các sao chổi trong Vành đai Kuiper, trong khi các hành tinh khác của Hệ Mặt Trời thuộc một trong hai loại: đá hoặc khí. Bốn hành tinh bên trong, Sao Thủy, Sao Kim, Trái Đất và Sao Hỏa là những hành tinh đá; Sao Mộc, Sao Thổ, Sao Thiên Vương và Sao Hải Vương đều là hành tinh khí. Sao Diêm Vương không phải là đá hay khí mà có sông băng khổng lồ trên bề mặt nhưng sông băng này được tạo thành từ loại băng kỳ lạ. Chúng không phải băng nước như trên Trái Đất mà là băng được tạo ra từ nitrogen và methan, những thứ ở dạng khí trong bầu khí quyển của chúng ta. Ngoài ra, Sao Diêm Vương quá nhỏ để trở thành một hành tinh. Nó nhỏ hơn một nửa đường kính của hành tinh nhỏ nhất trong Hệ Mặt Trời - Sao Thủy. Mặt Trăng và Trái Đất thậm chí còn lớn hơn Sao Diêm Vương. Cuối cùng, quỹ đạo lệch tâm của Sao Diêm Vương chỉ ra rằng nó không phải là một hành tinh. Sao Diêm Vương thường được coi là hành tinh thứ chín, nhưng trong hai mươi năm trên quỹ đạo 249 năm của nó, nó thực sự ở gần Mặt Trời hơn so với Sao Hải Vương, khiến nó trở thành hành tinh thứ tám trong khoảng thời gian đó. Quỹ đạo lệch tâm của Sao Diêm Vương cũng tương tự như hơn 70 sao chổi của Vành đai Kuiper.</div>Sao Diêm Vương được phát hiện vào",
  "options": [
   "A. năm 1900.",
   "B. năm 1920.",
   "C. năm 1930.",
   "D. năm 1945."
  ],
  "correctAnswer": "C",
  "explanation": "Ngay câu đầu văn bản: Sao Diêm Vương được phát hiện vào năm 1930.\nĐáp án C.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_03",
  "sourceQuestionIndex": 11
 },
 {
  "id": 913072,
  "type": "fill_blank",
  "content": "Điền số thích hợp vào chỗ trống.<br>Sao Diêm Vương có thể được coi là hành tinh nhỏ nhất trong Hệ Mặt Trời với diện tích bề mặt nhỏ hơn Trái Đất hơn ________ lần.",
  "options": [],
  "correctAnswer": "300",
  "explanation": "Văn bản mở đầu nêu diện tích bề mặt của Sao Diêm Vương nhỏ hơn Trái Đất hơn 300 lần.\nĐáp án: 300.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_03",
  "sourceQuestionIndex": 12
 },
 {
  "id": 913073,
  "type": "drag_drop",
  "content": "Cả hai nhà khoa học rất có thể đồng ý với phát biểu: [1] của sao Diêm Vương khác với tất cả các hành tinh khác trong Hệ Mặt Trời.",
  "choices": [
   "Quỹ đạo",
   "Cấu tạo",
   "Diện tích bề mặt"
  ],
  "correctAnswer": [
   "Quỹ đạo"
  ],
  "explanation": "Nhà khoa học 1 thừa nhận quỹ đạo của Sao Diêm Vương không đều so với các hành tinh khác, nhà khoa học 2 nhấn mạnh quỹ đạo lệch tâm bất thường của nó (có lúc gần Mặt Trời hơn Sao Hải Vương).\nCấu tạo đá-băng và kích thước nhỏ là luận điểm riêng của nhà khoa học 2 để phủ nhận tư cách hành tinh.\nVậy điểm cả hai cùng đồng ý là quỹ đạo khác biệt.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_03",
  "sourceQuestionIndex": 13
 },
 {
  "id": 913074,
  "type": "multiple_choice",
  "content": "Theo Nhà khoa học 2, hành tinh nào sau đây không thuộc Hệ Mặt Trời?",
  "options": [
   "A. Sao Thiên Vương.",
   "B. Sao Diêm Vương.",
   "C. Sao Hải Vương.",
   "D. Trái Đất."
  ],
  "correctAnswer": "B",
  "explanation": "Nhà khoa học 2 cho rằng Sao Diêm Vương không phải hành tinh mà là thành viên của Vành đai Kuiper;\nSao Thiên Vương, Sao Hải Vương và Trái Đất đều được ông liệt kê là các hành tinh của Hệ Mặt Trời.\nĐáp án B.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_03",
  "sourceQuestionIndex": 14
 },
 {
  "id": 913075,
  "type": "true_false",
  "content": "Phát biểu nào sau đây là đúng hoặc sai?",
  "options": [],
  "propositions": [
   "Sao Diêm Vương có đuôi bụi và khí.",
   "Sao Diêm Vương là hành tinh nhỏ nhất trong hệ Mặt Trời.",
   "Bốn hành tinh bên trong Hệ Mặt Trời bao gồm Sao Thủy, Sao Kim, Trái Đất và Sao Hỏa là những hành tinh khí."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "true",
   "2": "false"
  },
  "explanation": "1) Sai: nhà khoa học 1 nêu rõ Sao Diêm Vương không có đuôi bụi và khí như sao chổi.\n2) Đúng theo văn bản mở đầu: Sao Diêm Vương là hành tinh nhỏ nhất trong Hệ Mặt Trời.\n3) Sai: bốn hành tinh bên trong (Sao Thủy, Sao Kim, Trái Đất, Sao Hỏa) là hành tinh đá, không phải hành tinh khí.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_03",
  "sourceQuestionIndex": 15
 },
 {
  "id": 913076,
  "type": "true_false",
  "content": "<div class='p-4 mb-5 bg-slate-50 border-l-4 border-purple-500 rounded-r-xl text-sm text-gray-700 leading-relaxed'><b>Đọc văn bản sau và trả lời các câu hỏi từ 16 đến 20:</b><br>Sắt (Fe) là một kim loại chuyển tiếp nằm ở ô số 26, chu kì 4, nhóm VIIIB trong Bảng tuần hoàn các nguyên tố hoá học, đóng vai trò quan trọng trong nhiều lĩnh vực công nghiệp. Sắt có khối lượng nguyên tử xấp xỉ 56 amu, là nguyên tố phổ biến thứ tư và chiếm khoảng 5% khối lượng của vỏ Trái Đất. Sắt nguyên chất có cấu trúc tinh thể lập phương tâm khối ở nhiệt độ phòng và chuyển sang cấu trúc lập phương tâm diện khi đun nóng trên $912^\\circ\\text{C}$.<br>Sắt là thành phần chính trong quá trình chế tạo thép, hợp kim quan trọng nhất trong công nghiệp hiện đại. Quá trình sản xuất thép bắt đầu từ việc khai thác và chuẩn bị quặng sắt, chủ yếu là quặng hematite ($\\text{Fe}_2\\text{O}_3$) và quặng magnetite ($\\text{Fe}_3\\text{O}_4$). Sau đó, quặng sắt được nung chảy trong lò cao (quá trình nhiệt luyện), trong quá trình này, oxide bị khử bởi carbon tạo ra gang lỏng chứa khoảng 2 - 5% carbon. Gang sau đó được chuyển sang lò thổi hơi chứa oxygen để loại bỏ tạp chất và làm hàm lượng carbon giảm xuống dưới 2%, tạo thành thép lỏng. Tuỳ thuộc vào loại thép cần sản xuất, các nguyên tố kim loại như manganese, nickel, và chromium có thể được thêm vào để tạo ra thép hợp kim với các tính chất cơ học và hoá học khác nhau. Ví dụ như: carbon giúp tăng độ cứng và tăng khả năng chịu lực của thép, nhưng khi hàm lượng carbon quá cao (lớn hơn 0,8%) sẽ làm cho thép giòn hơn; manganese và nickel giúp tăng độ bền và độ dẻo cho thép,…<br>Một trong những loại thép thường được sử dụng trong đời sống là thép không gỉ hay còn gọi là inox. Inox là hợp kim của sắt chứa ít nhất 10,5% chromium, có khả năng chống oxi hoá tốt. Inox có được đặc tính này là do chromium tiếp xúc với không khí tạo thành chromium(III) oxide, lớp oxide này rất mỏng, bền như một lớp màng bao bọc ngăn cản thép tiếp xúc với không khí, nước. Do đó, tính linh hoạt và chi phí sản xuất tương đối thấp khiến thép trở thành vật liệu lí tưởng cho các công trình xây dựng, chế tạo máy móc, và các ứng dụng trong ngành công nghiệp ô tô.</div>Xét tính đúng sai cho các phát biểu sau:",
  "options": [],
  "propositions": [
   "1) Ở nhiệt độ phòng, sắt nguyên chất có cấu trúc lập phương tâm diện.",
   "2) Sắt nằm ở ô số 26, chu kì 4, nhóm VIIIA.",
   "3) Sắt là thành phần chính trong gang và thép."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "false",
   "2": "true"
  },
  "explanation": "1) Sai: ở nhiệt độ phòng sắt nguyên chất có cấu trúc lập phương tâm khối, chỉ chuyển sang tâm diện khi đun nóng trên $912^\\circ\\text{C}$.\n2) Sai: sắt ở ô 26, chu kì 4, nhóm VIIIB (không phải VIIIA).\n3) Đúng: sắt là thành phần chính của cả gang và thép.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_03",
  "sourceQuestionIndex": 16
 },
 {
  "id": 913077,
  "type": "multiple_choice",
  "content": "Hợp chất nào dưới đây được sử dụng làm nguyên liệu chính trong quá trình sản xuất thép?",
  "options": [
   "A. Siderite ($\\text{FeCO}_3$).",
   "B. Hematite ($\\text{Fe}_2\\text{O}_3$).",
   "C. Pyrite ($\\text{FeS}_2$).",
   "D. Geothite ($\\text{FeO(OH)}$)."
  ],
  "correctAnswer": "B",
  "explanation": "Văn bản nêu quặng sắt chủ yếu là hematite ($\\text{Fe}_2\\text{O}_3$) và magnetite ($\\text{Fe}_3\\text{O}_4$);\ntrong các phương án chỉ có hematite.\nĐáp án B.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_03",
  "sourceQuestionIndex": 17
 },
 {
  "id": 913078,
  "type": "multiple_select",
  "content": "Những đặc tính nào sau đây mô tả đúng về thép?",
  "options": [
   "A. Thép có độ cứng thấp hơn sắt nguyên chất.",
   "B. Thép có đặc tính cơ học khác nhau phụ thuộc vào quá trình nhiệt luyện và thành phần của hợp kim.",
   "C. Thép có khả năng chống ăn mòn tốt khi trong thành phần có thêm chromium.",
   "D. Hàm lượng carbon trong thép cao hơn trong gang."
  ],
  "correctAnswer": [
   "B",
   "C"
  ],
  "explanation": "A sai: carbon trong thép giúp tăng độ cứng so với sắt nguyên chất.\nB đúng: tính chất cơ học của thép thay đổi theo thành phần hợp kim và quá trình nhiệt luyện.\nC đúng: thêm chromium (ít nhất 10,5% trong inox) tạo lớp chromium(III) oxide bảo vệ, chống ăn mòn.\nD sai: hàm lượng carbon trong thép (dưới 2%) thấp hơn trong gang (2 - 5%).\nĐáp án B, C.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_03",
  "sourceQuestionIndex": 18
 },
 {
  "id": 913079,
  "type": "fill_blank",
  "content": "Điền số nguyên thích hợp vào ô trống.<br>Để sản xuất được 600 tấn gang có hàm lượng carbon là 5% thì cần bao nhiêu tấn quặng magnetite chứa 80% $\\text{Fe}_3\\text{O}_4$. Biết rằng trong quá trình sản xuất, lượng sắt bị hao hụt là 0,8% và trong gang chỉ chứa sắt và carbon. Nguyên tử khối của iron và oxygen có giá trị lần lượt là 56 amu và 16 amu.<br>Khối lượng quặng magnetite (chứa 80% $\\text{Fe}_3\\text{O}_4$) cần dùng là: ________ tấn.<br><i>Lưu ý: Làm tròn đến chữ số thập phân thứ hai trong các bước tính toán.</i>",
  "options": [],
  "correctAnswer": "992",
  "explanation": "Khối lượng sắt trong 600 tấn gang: $600\\times95\\%=570$ tấn.\nHao hụt 0,8% nên sắt cần có trong quặng: $570:(1-0{,}008)\\approx574{,}60$ tấn.\nTrong $\\text{Fe}_3\\text{O}_4$ ($M=3\\times56+4\\times16=232$), sắt chiếm $168/232$ nên khối lượng $\\text{Fe}_3\\text{O}_4$ cần: $574{,}60\\times232/168\\approx793{,}50$ tấn.\nQuặng chứa 80% $\\text{Fe}_3\\text{O}_4$ nên khối lượng quặng: $793{,}50:0{,}8\\approx991{,}9$ tấn, tức khoảng 992 tấn.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_03",
  "sourceQuestionIndex": 19
 },
 {
  "id": 913080,
  "type": "drag_drop",
  "content": "Kéo ô thích hợp thả vào vị trí tương ứng để hoàn thành đoạn văn bản sau:<br>Trong quá trình kiểm tra chất lượng của thép thành phẩm, một nhà máy đã gặp vấn đề là thép dễ bị vỡ vụn khi bị lực tác dụng và bị gỉ sét khi để trong không khí ẩm. Nếu bạn là chuyên gia chịu trách nhiệm về kĩ thuật trong quy trình sản xuất thép, bạn hãy chỉ ra nguyên nhân và cách khắc phục hiện tượng trên bằng cách kéo ô thích hợp thả vào vị trí tương ứng.<br>Thép bị giòn là do hàm lượng [1] vượt quá [2] về khối lượng, do đó cần tăng lượng [3] khi thổi vào gang lỏng. Để tăng khả năng chống ăn mòn thì cần bổ sung thêm [4] vào thép lỏng.",
  "choices": [
   "nickel",
   "0,8%",
   "carbon",
   "oxygen",
   "10,5%",
   "2%",
   "chromium"
  ],
  "correctAnswer": [
   "carbon",
   "0,8%",
   "oxygen",
   "chromium"
  ],
  "explanation": "Theo văn bản, hàm lượng carbon lớn hơn 0,8% làm thép giòn hơn; thổi oxygen vào gang lỏng để oxi hóa, giảm carbon xuống dưới 2% tạo thép.\nBổ sung chromium (ít nhất 10,5% như inox) tạo lớp chromium(III) oxide mỏng bền, chống gỉ sét.\nVậy [1] carbon, [2] 0,8%, [3] oxygen, [4] chromium.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_03",
  "sourceQuestionIndex": 20
 },
 {
  "id": 913081,
  "type": "true_false",
  "content": "<div class='p-4 mb-5 bg-slate-50 border-l-4 border-purple-500 rounded-r-xl text-sm text-gray-700 leading-relaxed'><b>Đọc văn bản sau và trả lời các câu hỏi từ 21 đến 25:</b><br>Máy biến áp là thiết bị có khả năng biến đổi điện áp xoay chiều có cấu tạo gồm cuộn dây sơ cấp (nối với nguồn điện) và cuộn dây thứ cấp (nối với tải tiêu thụ điện) được cuốn trên một lõi thép (Hình 1). Khi nối hai đầu dây của cuộn sơ cấp với nguồn điện, dòng điện xoay chiều trong cuộn sơ cấp tạo ra từ trường biến thiên trong lõi thép và làm xuất hiện điện áp ở hai đầu dây của cuộn thứ cấp.<br><img src='file/vlcma-kh03-cau21.png' class='mt-3 mb-3 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'><div class='text-center text-xs italic'>Hình 1. Sơ đồ cấu tạo của máy biến áp (a) và kí hiệu máy biến áp trong mạch điện (b); Hình 2. Sơ đồ truyền tải điện</div>Khi bỏ qua hao phí điện năng của máy biến áp, biểu thức biến đổi điện áp và dòng điện là $\\dfrac{U_1}{U_2}=\\dfrac{I_2}{I_1}=\\dfrac{N_1}{N_2}$ trong đó:<br>– $U_1, I_1, N_1$ tương ứng là điện áp, cường độ dòng điện và số vòng dây của cuộn sơ cấp;<br>– $U_2, I_2, N_2$ tương ứng là điện áp, cường độ dòng điện và số vòng dây của cuộn thứ cấp.<br>Biết điện trở của một đoạn dây dẫn phụ thuộc vào chiều dài $\\ell$ (m), tiết diện $S$ ($\\text{m}^2$) và điện trở suất của chất làm dây dẫn $\\rho$ ($\\Omega\\cdot\\text{m}$), được xác định bằng: $R=\\dfrac{\\rho\\ell}{S}$.<br>Khi truyền tải điện năng bằng dây dẫn điện, xảy ra hiện tượng điện áp ở cuối nguồn thấp hơn điện áp ở đầu nguồn. Nguyên nhân của hiện tượng điện áp sụt giảm thường do trong quá trình truyền tải, một phần năng lượng điện bị mất đi do điện trở trên dây dẫn. Phần điện áp sụt giảm $\\Delta U$ (V) trên dây dẫn có điện trở $R$ ($\\Omega$) được xác định bằng: $\\Delta U=I\\cdot R$. Công suất toả nhiệt $\\Delta P$ (W) trên dây dẫn có điện trở $R$ ($\\Omega$) được xác định bằng: $\\Delta P=I^2\\cdot R$, với $I$ (A) là cường độ dòng điện chạy qua dây dẫn đó.<br>Một đường dây tải điện 500 kV gồm hai dây dẫn điện có chiều dài 1487 km và hai máy biến áp được biểu diễn trên Hình 2.<br>Đường dây tải điện cung cấp công suất trung bình là 700 MW cho nơi tiêu thụ. Dây dẫn điện bằng nhôm, tiết diện $760\\text{ mm}^2$. Do có dòng điện lớn chạy qua nên nhiệt độ của dây dẫn điện là $50^\\circ\\text{C}$. Ở nhiệt độ này, điện trở suất của nhôm là $2{,}96\\cdot10^{-8}\\ \\Omega\\cdot\\text{m}$.</div>Xét tính đúng sai cho các khẳng định giải thích lí do vì sao đường dây tải điện chỉ hoạt động với dòng điện xoay chiều:",
  "options": [],
  "propositions": [
   "1) Vì dòng điện xoay chiều có tác dụng nhiệt.",
   "2) Vì dòng điện xoay chiều tạo ra từ trường biến thiên.",
   "3) Vì dòng điện xoay chiều được sử dụng phổ biến.",
   "4) Vì dòng điện xoay chiều dễ sản xuất ở nhà máy điện."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "true",
   "2": "false",
   "3": "false"
  },
  "explanation": "Máy biến áp chỉ hoạt động khi từ thông qua lõi thép biến thiên, tức dòng điện sơ cấp phải là dòng xoay chiều tạo từ trường biến thiên để cảm ứng điện áp ở cuộn thứ cấp — phát biểu 2 đúng.\nTác dụng nhiệt (1), tính phổ biến (3) hay dễ sản xuất (4) không phải lí do kĩ thuật khiến đường dây truyền tải phải dùng dòng xoay chiều.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_03",
  "sourceQuestionIndex": 21
 },
 {
  "id": 913082,
  "type": "multiple_choice",
  "content": "Nếu cuộn thứ cấp của máy biến áp 1 có $11\\cdot10^3$ vòng dây thì cuộn sơ cấp của máy biến áp này có bao nhiêu vòng dây?",
  "options": [
   "A. $25\\cdot10^6$.",
   "B. 4840.",
   "C. $25\\cdot10^3$.",
   "D. $484\\cdot10^4$."
  ],
  "correctAnswer": "B",
  "explanation": "Theo Hình 2, máy biến áp 1 tăng áp từ $U_1=220\\text{ kV}$ lên $U_2=500\\text{ kV}$.\nTừ $\\dfrac{N_1}{N_2}=\\dfrac{U_1}{U_2}$ suy ra $N_1=N_2\\cdot\\dfrac{220}{500}=11\\cdot10^3\\times0{,}44=4840$ vòng.\nĐáp án B.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_03",
  "sourceQuestionIndex": 22
 },
 {
  "id": 913083,
  "type": "fill_blank",
  "content": "Điền số thích hợp vào ô trống (làm tròn đến chữ số thập phân thứ nhất, ngăn cách giữa phần nguyên và phần thập phân bằng dấu “,”):<br>Khối lượng của đường dây tải điện bằng nhôm (không tính vỏ bọc) gồm hai dây dẫn điện đề cập ở văn bản trên có giá trị xấp xỉ ________ tấn. Biết khối lượng riêng của nhôm là $2700\\text{ kg/m}^3$.",
  "options": [],
  "correctAnswer": "6102,6",
  "explanation": "Thể tích hai dây: $V=2\\ell S=2\\times1487\\cdot10^3\\times760\\cdot10^{-6}=2260{,}24\\text{ m}^3$.\nKhối lượng: $m=DV=2700\\times2260{,}24=6\\,102\\,648\\text{ kg}\\approx6102{,}6$ tấn.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_03",
  "sourceQuestionIndex": 23
 },
 {
  "id": 913084,
  "type": "fill_blank",
  "content": "Điền số thích hợp vào ô trống (làm tròn đến chữ số thập phân thứ hai, ngăn cách giữa phần nguyên và phần thập phân bằng dấu “,”):<br>Phần điện áp sụt giảm trên đường dây tải điện chiếm tỉ lệ xấp xỉ ________ % so với điện áp truyền tải.",
  "options": [],
  "correctAnswer": "32,43",
  "explanation": "Điện trở tổng của hai dây: $R=\\dfrac{\\rho\\cdot2\\ell}{S}=\\dfrac{2{,}96\\cdot10^{-8}\\times2\\times1487\\cdot10^3}{760\\cdot10^{-6}}\\approx115{,}83\\ \\Omega$.\nCường độ dòng điện: $I=\\dfrac{P}{U}=\\dfrac{700\\cdot10^6}{500\\cdot10^3}=1400\\text{ A}$.\nĐiện áp sụt giảm: $\\Delta U=IR\\approx1400\\times115{,}83\\approx162\\,161\\text{ V}$, chiếm $\\dfrac{162\\,161}{500\\,000}\\times100\\%\\approx32{,}43\\%$ điện áp truyền tải.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_03",
  "sourceQuestionIndex": 24
 },
 {
  "id": 913085,
  "type": "fill_blank",
  "content": "Điền số thích hợp vào ô trống (làm tròn đến chữ số thập phân thứ hai, ngăn cách giữa phần nguyên và phần thập phân bằng dấu “,”):<br>Tỉ lệ công suất hao phí trên đường dây so với công suất truyền tải xấp xỉ là ________%.",
  "options": [],
  "correctAnswer": "32,43",
  "explanation": "Công suất hao phí: $\\Delta P=I^2R=1400^2\\times115{,}83\\approx227{,}0\\text{ MW}$.\nTỉ lệ so với công suất truyền tải 700 MW: $\\dfrac{227{,}0}{700}\\times100\\%\\approx32{,}43\\%$ (bằng tỉ lệ sụt áp vì $\\Delta P/P=\\Delta U/U$ khi $P=UI$).",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_03",
  "sourceQuestionIndex": 25
 },
 {
  "id": 913086,
  "type": "drag_drop",
  "content": "<div class='p-4 mb-5 bg-slate-50 border-l-4 border-purple-500 rounded-r-xl text-sm text-gray-700 leading-relaxed'><b>Đọc văn bản sau và trả lời các câu hỏi từ 26 đến 30:</b><br>“Chỉ thị sinh thái” được sử dụng để đánh giá hiện trạng môi trường, đưa ra các tín hiệu cảnh báo về sự thay đổi của môi trường hoặc chẩn đoán nguyên nhân gây ra các vấn đề môi trường. Sinh vật chỉ thị là những cá thể, quần thể hay quần xã có khả năng thích ứng hoặc rất nhạy cảm với môi trường nhất định. Một số tiêu chí quan trọng để lựa chọn sinh vật chỉ thị bao gồm:<br>1. Vật chỉ thị phải dễ dàng theo dõi, thu mẫu, định loại.<br>2. Có tính nhạy cảm với sự thay đổi điều kiện môi trường.<br>3. Các loài có độ thích ứng hẹp thường là vật chỉ thị tốt hơn loài thích ứng rộng.<br>4. Khả năng phản ánh mức độ môi trường.<br>Hai nhà nghiên cứu dưới đây thảo luận về hiệu quả của việc sử dụng chim biển làm sinh vật chỉ thị cho hệ sinh thái ở một vùng biển.<br><b>Nhà nghiên cứu 1</b><br>Lựa chọn chim biển làm sinh vật chỉ thị là rất có giá trị vì chúng là loài săn mồi hàng đầu trong hệ sinh thái của chúng. Quần thể chim biển và tỉ lệ sinh sản của chúng được điều chỉnh bởi sự đa dạng phong phú của con mồi, do đó sẽ phản ánh những thay đổi do môi trường gây ra ảnh hưởng tới số lượng con mồi. Chẳng hạn như sự giảm số lượng con mồi, sẽ dẫn tới sự giảm nhanh chóng số lượng chim biển, do chuỗi thức ăn này thường ngắn. Tương tự như vậy, một số loài cá nhỏ là loài quan trọng trong hệ sinh thái, có ảnh hưởng lớn đến toàn bộ hệ sinh thái. Các loài chim biển ăn chủ yếu những loài cá này, góp phần tạo nên những chỉ số tốt cho hệ sinh thái nói chung.<br>Các thông số có thể dễ dàng theo dõi ở loài chim biển là quy mô quần thể, thời gian của các chuyến đi kiếm ăn, những thay đổi về khối lượng cơ thể và tốc độ tăng trưởng của con cái. Nhìn chung, chim biển là sinh vật chỉ thị hiệu quả về chi phí, hữu ích và có ý nghĩa đối với những thay đổi môi trường trong hệ sinh thái đại dương.<br><b>Nhà nghiên cứu 2</b><br>Loài chim biển không thích hợp để sử dụng làm sinh vật chỉ thị môi trường ở vùng biển. Trước hết, không phải tất cả các hệ sinh thái biển đều tuân theo chuỗi thức ăn từ trên xuống. Một số lưới thức ăn ở biển rất năng động và có thể xen kẽ từ dưới lên, hoặc từ trên xuống. Ngoài ra, sự thay đổi số lượng chim biển do khan hiếm thức ăn có độ trễ vài tháng hoặc thậm chí vài năm. Do đó, loài chim biển này không thích hợp làm vật chỉ thị cho hệ sinh thái vùng biển.<br>Nói chung, ảnh hưởng của thay đổi môi trường đối với quần thể chim biển phải mất rất nhiều năm mới có thể quan sát một cách rõ ràng. Nhưng cũng không thể phân biệt chính xác nguyên nhân gây nên những sự thay đổi đó, là từ môi trường hay từ các tác động vật lí, hóa học trong quá trình theo dõi chúng của con người.</div>Theo nhà nghiên cứu 1, yếu tố [1] không thể theo dõi một cách dễ dàng ở loài chim biển.",
  "choices": [
   "tốc độ sinh trưởng",
   "tỉ lệ sinh sản/tử vong",
   "quy mô quần thể",
   "thời gian kiếm ăn"
  ],
  "correctAnswer": [
   "tỉ lệ sinh sản/tử vong"
  ],
  "explanation": "Nhà nghiên cứu 1 liệt kê các thông số dễ theo dõi ở chim biển: quy mô quần thể, thời gian các chuyến đi kiếm ăn, thay đổi khối lượng cơ thể và tốc độ tăng trưởng của con cái.\nTỉ lệ sinh sản/tử vong không nằm trong danh sách này.\nVậy yếu tố cần điền là tỉ lệ sinh sản/tử vong.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_03",
  "sourceQuestionIndex": 26
 },
 {
  "id": 913087,
  "type": "multiple_choice",
  "content": "Cá mòi có rất nhiều ở vịnh Chiriqui và sự hiện diện của chúng ảnh hưởng đến toàn bộ hệ sinh thái của vịnh. Chim bói cá chủ yếu ăn cá mòi. Sự suy giảm số lượng của chim bói cá làm các nhà khoa học lo ngại vấn đề môi trường của vịnh Chiriqui. Lo ngại này có phù hợp quan điểm của nhà nghiên cứu 1 không?",
  "options": [
   "A. Không, bởi vì nhà nghiên cứu 1 cho rằng những thay đổi trong chuỗi thức ăn không phải chỉ số đầy đủ về sức khỏe môi trường của một vùng biển.",
   "B. Không, bởi vì nhà nghiên cứu 1 cho rằng chỉ những thay đổi về khối lượng cơ thể và tốc độ tăng trưởng của con cái mới là những chỉ thị có giá trị về sự thay đổi của môi trường.",
   "C. Có, bởi vì nhà nghiên cứu 1 cho rằng tác động của những thay đổi môi trường đối với các loài chim biển sẽ chậm lại do chuỗi thức ăn ngắn của hệ sinh thái biển.",
   "D. Có, bởi vì nhà nghiên cứu 1 cho rằng sự suy giảm số lượng của loài săn mồi do sự suy giảm số lượng con mồi phản ánh tình trạng môi trường của vùng biển."
  ],
  "correctAnswer": "D",
  "explanation": "Nhà nghiên cứu 1 cho rằng quần thể chim biển (loài săn mồi hàng đầu) bị điều chỉnh bởi sự phong phú của con mồi, nên suy giảm chim ăn cá mòi phản ánh suy giảm con mồi và tình trạng môi trường.\nLo ngại trên phù hợp quan điểm này.\nĐáp án D.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_03",
  "sourceQuestionIndex": 27
 },
 {
  "id": 913088,
  "type": "multiple_choice",
  "content": "Một nghiên cứu cho thấy rằng trong vòng hai tháng sau khi xảy ra sự cố tràn dầu ở vịnh, số lượng cá nhỏ tìm thấy trong nước đã giảm đáng kể và số lượng chim biển trong khu vực cũng giảm mạnh. Nhà nghiên cứu nào rất có thể sẽ sử dụng nghiên cứu này để hỗ trợ cho quan điểm của mình?",
  "options": [
   "A. Nhà nghiên cứu 1, bởi vì nó sẽ chứng minh sự tác động nhanh chóng của môi trường đến chuỗi thức ăn môi trường biển.",
   "B. Nhà nghiên cứu 1, vì nó sẽ chứng minh tầm quan trọng của loài chim biển đối với hệ sinh thái.",
   "C. Nhà nghiên cứu 2, vì nó sẽ chứng minh sự tác động nhanh chóng của môi trường đến chuỗi thức ăn môi trường biển.",
   "D. Nhà nghiên cứu 2, vì nó sẽ chứng minh tầm quan trọng của loài chim biển đối với hệ sinh thái."
  ],
  "correctAnswer": "A",
  "explanation": "Chim biển giảm mạnh chỉ trong hai tháng sau khi cá nhỏ (con mồi) giảm chứng tỏ phản ứng nhanh qua chuỗi thức ăn ngắn — đúng luận điểm của nhà nghiên cứu 1 và trái với ý kiến độ trễ nhiều tháng/năm của nhà nghiên cứu 2.\nĐáp án A.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_03",
  "sourceQuestionIndex": 28
 },
 {
  "id": 913089,
  "type": "multiple_choice",
  "content": "Biểu đồ nào sau đây phù hợp với quan điểm của nhà nghiên cứu 1 về mối quan hệ giữa số lượng con mồi với quần thể chim biển?<br><img src='file/vlcma-kh03-cau29.png' class='mt-3 mb-3 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'>",
  "options": [
   "A. Biểu đồ A.",
   "B. Biểu đồ B.",
   "C. Biểu đồ C.",
   "D. Biểu đồ D."
  ],
  "correctAnswer": "A",
  "explanation": "Theo nhà nghiên cứu 1, quần thể chim biển được điều chỉnh bởi sự phong phú của con mồi: con mồi càng nhiều thì chim biển càng nhiều và ngược lại — quan hệ đồng biến.\nBiểu đồ A thể hiện đường đi lên (số con mồi tăng theo quần thể chim biển); B không đổi, C và D nghịch biến.\nĐáp án A.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_03",
  "sourceQuestionIndex": 29
 },
 {
  "id": 913090,
  "type": "fill_blank",
  "content": "Điền số thích hợp vào chỗ trống<br>Cây đước là một loài thực vật ngập mặn, phát triển tốt trong môi trường rừng ngập mặn nên được chọn làm sinh vật chỉ thị cho môi trường ngập mặn. Ngược lại, cây cỏ hôi có độ rộng nồng độ muối lớn thì không có khả năng làm chỉ thị cho môi trường ngập mặn. Ví dụ này tương ứng với chỉ tiêu số ________ trong việc chọn lựa sinh vật chỉ thị.",
  "options": [],
  "correctAnswer": "3",
  "explanation": "Cây đước thích ứng hẹp với môi trường ngập mặn nên làm vật chỉ thị tốt, cây cỏ hôi chịu được khoảng nồng độ muối rộng (thích ứng rộng) nên không chỉ thị được.\nĐây là tiêu chí 3: các loài có độ thích ứng hẹp thường là vật chỉ thị tốt hơn loài thích ứng rộng.\nĐáp án: 3.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_03",
  "sourceQuestionIndex": 30
 },
 {
  "id": 913091,
  "type": "multiple_choice",
  "content": "<div class='p-4 mb-5 bg-slate-50 border-l-4 border-purple-500 rounded-r-xl text-sm text-gray-700 leading-relaxed'><b>Đọc văn bản sau và trả lời các câu hỏi từ 31 đến 35:</b><br>Alcohol là những hợp chất hữu cơ trong phân tử có nhóm hydroxy (–OH) liên kết trực tiếp với nguyên tử carbon no. Trong phân tử alcohol, nguyên tử oxygen có độ âm điện lớn hơn carbon và hydrogen nên liên kết C–OH và liên kết O–H là các liên kết cộng hóa trị phân cực, trong đó nguyên tử oxygen mang một phần điện tích âm. Do vậy, nguyên tử hydrogen hoặc nhóm hydroxy dễ bị tách ra trong các phản ứng hóa học.<br>Khi đun alcohol với dung dịch sulfuric acid đặc ở nhiệt độ thích hợp thì tạo thành ether (hai phân tử alcohol phản ứng sẽ tách ra một phân tử $\\text{H}_2\\text{O}$) hoặc tách nước thành hợp chất có nối đôi (nhóm –OH và nguyên tử H ở C bên cạnh tách ra một phân tử $\\text{H}_2\\text{O}$). Ví dụ: Khi đun ethanol ($\\text{C}_2\\text{H}_5\\text{OH}$) với dung dịch sulfuric acid đặc, ở $140^\\circ\\text{C}$ thì tạo thành $\\text{C}_2\\text{H}_5\\text{–O–C}_2\\text{H}_5$ và $\\text{H}_2\\text{O}$, ở $170^\\circ\\text{C}$ thì tạo thành $\\text{CH}_2=\\text{CH}_2$ và $\\text{H}_2\\text{O}$.<br>Các alcohol cháy đều tỏa nhiệt. Ví dụ:<br>$\\text{C}_2\\text{H}_5\\text{OH}(l)+3\\text{O}_2(g)\\xrightarrow{t^\\circ}2\\text{CO}_2(g)+3\\text{H}_2\\text{O}(g)\\quad\\Delta_r H^\\circ_{298}=-1\\,365\\text{ kJ}$<br>Ethanol có rất nhiều ứng dụng trong thực tế: Do phản ứng đốt cháy ethanol tỏa nhiều nhiệt nên ethanol được dùng làm nhiên liệu cho đèn cồn trong các phòng thí nghiệm hoặc được pha vào xăng dùng cho động cơ đốt trong. Xăng E5 bán ngoài thị trường là xăng có 5% ethanol theo thể tích. Một lượng lớn ethanol được sử dụng làm dung môi trong pha chế nước hoa, sơn và vecni,... do có khả năng hòa tan được nhiều chất. Ethanol còn được dùng làm nguyên liệu để tổng hợp các hợp chất hữu cơ khác có nhiều ứng dụng trong công nghiệp và đời sống như ethyl acetate, acetic acid, diethyl ether,... Ethanol còn được sử dụng làm chất khử trùng trong y tế và hầu hết các loại gel rửa tay diệt khuẩn phổ biến. Ethanol diệt các sinh vật bằng cách làm biến tính protein và hòa tan màng lipid của chúng, đồng thời có hiệu quả chống lại hầu hết vi khuẩn, nấm và nhiều loại virus.<br>Ethanol có nhiều trong đồ uống có cồn, ethanol được điều chế phổ biến bằng phương pháp lên men các nguyên liệu chứa nhiều tinh bột hoặc đường như ngũ cốc (gạo, ngô, khoai, sắn,...), quả chín (nho, anh đào,...). Quá trình lên men gồm 2 giai đoạn: ban đầu tinh bột ($(\\text{C}_6\\text{H}_{10}\\text{O}_5)_n$), dưới tác dụng của enzyme sẽ thủy phân thành glucose ($\\text{C}_6\\text{H}_{12}\\text{O}_6$), sau đó glucose dưới tác dụng của enzyme tạo thành $\\text{C}_2\\text{H}_5\\text{OH}$ và $\\text{CO}_2$.</div>Nhận định nào sau đây không đúng về ethanol?",
  "options": [
   "A. Đốt cháy ethanol sinh ra khí $\\text{CO}_2$ và tỏa nhiệt.",
   "B. $\\text{CH}_2=\\text{CH}_2$ được tạo thành khi đun ethanol với dung dịch sulfuric acid đặc ở $170^\\circ\\text{C}$.",
   "C. $\\text{C}_2\\text{H}_5\\text{–O–C}_2\\text{H}_5$ được tạo thành khi đun ethanol với dung dịch sulfuric acid đặc ở $140^\\circ\\text{C}$.",
   "D. Các liên kết C–O và O–H trong ethanol là liên kết cộng hóa trị không phân cực."
  ],
  "correctAnswer": "D",
  "explanation": "A, B, C đều đúng theo văn bản (đốt cháy tỏa nhiệt sinh $\\text{CO}_2$; $170^\\circ\\text{C}$ tạo $\\text{CH}_2=\\text{CH}_2$;\n$140^\\circ\\text{C}$ tạo $\\text{C}_2\\text{H}_5\\text{–O–C}_2\\text{H}_5$).\nD sai vì liên kết C–O và O–H là liên kết cộng hóa trị phân cực do oxygen có độ âm điện lớn.\nĐáp án D.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_03",
  "sourceQuestionIndex": 31
 },
 {
  "id": 913092,
  "type": "true_false",
  "content": "Hãy xét tính đúng, sai cho các phát biểu sau:",
  "options": [],
  "propositions": [
   "1) Ethanol được dùng làm nhiên liệu cho đèn cồn trong các phòng thí nghiệm hoặc được pha vào xăng dùng cho động cơ đốt trong do phản ứng đốt cháy của ethanol tỏa nhiều nhiệt.",
   "2) Một lượng lớn ethanol được sử dụng làm dung môi trong pha chế nước hoa, sơn và vecni, ... do ethanol tan rất tốt trong nước.",
   "3) Ethanol có khả năng diệt các sinh vật bằng cách làm biến tính protein và hòa tan màng lipid của chúng và có khả năng chống lại hầu hết vi khuẩn, nấm và nhiều loại virus hiệu quả nên được sử dụng làm hầu hết các loại gel rửa tay diệt khuẩn phổ biến."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false",
   "2": "true"
  },
  "explanation": "1) Đúng: ethanol làm nhiên liệu đèn cồn và pha vào xăng vì đốt cháy tỏa nhiều nhiệt.\n2) Sai: văn bản nói ethanol làm dung môi pha chế nước hoa, sơn, vecni do có khả năng hòa tan được nhiều chất, không phải do tan rất tốt trong nước.\n3) Đúng: ethanol biến tính protein, hòa tan màng lipid, chống hầu hết vi khuẩn, nấm và nhiều virus nên dùng trong gel rửa tay diệt khuẩn.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_03",
  "sourceQuestionIndex": 32
 },
 {
  "id": 913093,
  "type": "multiple_select",
  "content": "Những chất nào sau đây thuộc loại alcohol?<br><img src='file/vlcma-kh03-cau33.png' class='mt-3 mb-3 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'>",
  "options": [
   "A. $\\text{CH}_2\\text{OH–CH(OH)–CH}_3$",
   "B. $\\text{CH}_3\\text{–CH}_2\\text{–CH=CH–OH}$",
   "C. $\\text{C}_6\\text{H}_5\\text{–CH}_2\\text{OH}$ (hình trên)",
   "D. $\\text{C}_6\\text{H}_5\\text{–OH}$ (phenol, hình dưới)"
  ],
  "correctAnswer": [
   "A",
   "C"
  ],
  "explanation": "Alcohol là hợp chất có nhóm –OH liên kết trực tiếp với nguyên tử carbon no.\nA: $\\text{CH}_2\\text{OH–CH(OH)–CH}_3$ có hai nhóm –OH gắn với carbon no nên là alcohol.\nB: nhóm –OH gắn trực tiếp với carbon của nối đôi C=C (enol) nên không phải alcohol.\nC: $\\text{C}_6\\text{H}_5\\text{–CH}_2\\text{OH}$ có –OH gắn với carbon no $\\text{CH}_2$ nên là alcohol.\nD: phenol có –OH gắn trực tiếp với vòng benzene nên không phải alcohol.\nĐáp án A, C.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_03",
  "sourceQuestionIndex": 33
 },
 {
  "id": 913094,
  "type": "true_false",
  "content": "Hãy xét tính đúng, sai cho các phát biểu sau:",
  "options": [],
  "propositions": [
   "1) Khi đun hỗn hợp methanol ($\\text{CH}_3\\text{OH}$) và ethanol với dung dịch $\\text{H}_2\\text{SO}_4$ đặc ở nhiệt độ phù hợp để tạo ra ether thì chỉ thu được các ether là: $\\text{CH}_3\\text{–O–CH}_3$ và $\\text{C}_2\\text{H}_5\\text{–O–C}_2\\text{H}_5$.",
   "2) Đốt cháy 92 gam $\\text{C}_2\\text{H}_5\\text{OH}$ lỏng ở điều kiện chuẩn thì sinh ra lượng nhiệt là 1 365 kJ.",
   "3) Khi đun $\\text{CH}_3\\text{–CH(OH)–CH}_2\\text{–CH}_3$ với dung dịch $\\text{H}_2\\text{SO}_4$ đặc ở nhiệt độ phù hợp để tạo tách nước thành hợp chất có nối đôi thì sản phẩm hữu cơ thu được là $\\text{CH}_2=\\text{CH–CH}_2\\text{–CH}_3$ và $\\text{CH}_3\\text{–CH=CH–CH}_3$."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "false",
   "2": "true"
  },
  "explanation": "1) Sai: đun hỗn hợp methanol và ethanol tạo ether còn thu được ether hỗn hợp $\\text{CH}_3\\text{–O–C}_2\\text{H}_5$ ngoài hai ether đối xứng.\n2) Sai: 92 gam $\\text{C}_2\\text{H}_5\\text{OH}$ là $92/46=2$ mol, nhiệt tỏa ra $2\\times1365=2730$ kJ.\n3) Đúng: butan-2-ol tách nước cho hai alkene but-1-ene $\\text{CH}_2=\\text{CH–CH}_2\\text{–CH}_3$ và but-2-ene $\\text{CH}_3\\text{–CH=CH–CH}_3$ (đề in sản phẩm thứ hai dạng $\\text{CH}_3\\text{–CH}_2=\\text{CH–CH}_3$, hiểu là but-2-ene).",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_03",
  "sourceQuestionIndex": 34
 },
 {
  "id": 913095,
  "type": "fill_blank",
  "content": "Điền số thích hợp vào ô trống.<br>Thực hiện lên men rượu từ 8,1 kg tinh bột, với hiệu suất của cả quá trình là 72% và khối lượng riêng của ethanol nguyên chất là 0,8 g/ml, thì thu được ________ lít dung dịch ethanol $46^\\circ$. Biết nguyên tử khối của C, H, O, S lần lượt là 12; 1; 16; 32 amu.",
  "options": [],
  "correctAnswer": "9",
  "explanation": "Sơ đồ: $(\\text{C}_6\\text{H}_{10}\\text{O}_5)_n\\to n\\text{C}_6\\text{H}_{12}\\text{O}_6\\to2n\\text{C}_2\\text{H}_5\\text{OH}$.\nMột mắt xích tinh bột 162 gam cho 2 mol ethanol (92 gam).\nTừ 8,1 kg tinh bột, khối lượng ethanol lí thuyết: $8{,}1\\times\\dfrac{92}{162}=4{,}6$ kg; với hiệu suất 72% thu $4{,}6\\times0{,}72=3{,}312$ kg.\nThể tích ethanol nguyên chất: $3312:0{,}8=4140$ ml $=4{,}14$ lít.\nDung dịch $46^\\circ$ chứa 46% thể tích ethanol nên thể tích dung dịch: $4{,}14:0{,}46=9$ lít.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_03",
  "sourceQuestionIndex": 35
 },
 {
  "id": 913096,
  "type": "multiple_choice",
  "content": "<div class='p-4 mb-5 bg-slate-50 border-l-4 border-purple-500 rounded-r-xl text-sm text-gray-700 leading-relaxed'><b>Đọc văn bản sau và trả lời các câu hỏi từ 36 đến 40:</b><br><div class='text-center text-xs italic'>Hình 1. Cân bưu phẩm (trên) và Hình 2. Sơ đồ cân bưu phẩm (dưới)</div><img src='file/vlcma-kh03-cau36.png' class='mt-3 mb-3 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'>Hình 1 là ảnh chụp một chiếc cân bưu phẩm (theo thiết kế từ thế kỉ IXX) gồm các bộ phận:<br>(1) Đĩa cân có khối lượng 50 g;<br>(2) Quả cân có khối lượng 80 g;<br>(3) Các trục quay cố định;<br>(4) Các trục quay động;<br>(5) Thang đo 0 – 250 g (gồm các vạch chia từ 0 đến 250 g);<br>(6) Thang đo 0 – 50 g (gồm các vạch chia từ 0 đến 50 g);<br>(7) Thanh chỉ thị (chỉ thị giá trị đo trên thang đo);<br>(8) Vít chân đế.<br>Hình 2 là sơ đồ của chiếc cân. Đòn cân BAC có trục quay A cố định. Khi đặt bưu phẩm lên đĩa cân, trọng lực tổng cộng của bưu phẩm và đĩa cân ($\\vec{P_1}$) làm quay đòn cân cùng chiều kim đồng hồ. Trọng lượng $\\vec{P_2}$ của quả cân làm quay đòn cân ngược chiều kim đồng hồ. Khi đòn cân cân bằng thì tác dụng làm quay của $\\vec{P_1}$ bằng tác dụng làm quay của $\\vec{P_2}$, tức là: $P_1\\cdot d_1=P_2\\cdot d_2$ với $d_1$ (m); $d_2$ (m) lần lượt là cánh tay đòn của các lực $\\vec{P_1}$ (N); $\\vec{P_2}$ (N). Người ta có thể sử dụng điều kiện cân bằng của đòn cân để xác định giới hạn đo của cân.<br>Cho biết, đòn cân BAC có $AC=35\\text{ mm}$, $AB=145\\text{ mm}$, $\\widehat{BAC}=138{,}6^\\circ$. Ban đầu, điều chỉnh vít chân đế để thanh chỉ thị trùng với vạch 0.</div>Cánh tay đòn của lực là khoảng cách từ trục quay đến giá của lực. Trong Hình 2, cánh tay đòn của $\\vec{P_1}$ và $\\vec{P_2}$ lần lượt là",
  "options": [
   "A. AC và AB.",
   "B. AE và AD.",
   "C. CE và BD.",
   "D. BD và CE."
  ],
  "correctAnswer": "C",
  "explanation": "Giá của $\\vec{P_1}$ là đường thẳng đứng qua C, khoảng cách từ trục quay A đến giá này là đoạn nằm ngang CE.\nGiá của $\\vec{P_2}$ là đường thẳng đứng qua B, khoảng cách từ A đến giá này là đoạn nằm ngang BD.\nVậy cánh tay đòn của $\\vec{P_1}$ và $\\vec{P_2}$ lần lượt là CE và BD.\nĐáp án C.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_03",
  "sourceQuestionIndex": 36
 },
 {
  "id": 913097,
  "type": "fill_blank",
  "content": "Điền số thích hợp vào ô trống.<br>Đặt bưu phẩm lên đĩa cân sao cho khi đòn cân cân bằng thì đoạn CA có phương nằm ngang. Khi đó, đoạn BA sẽ lệch khỏi phương thẳng đứng một góc $\\alpha=$ ________ $^\\circ$.",
  "options": [],
  "correctAnswer": "48,6",
  "explanation": "Khi CA nằm ngang, góc giữa BA và phương ngang bằng $180^\\circ-\\widehat{BAC}=180^\\circ-138{,}6^\\circ=41{,}4^\\circ$ (góc bù ở phía dưới).\nGóc lệch khỏi phương thẳng đứng là $\\alpha=90^\\circ-41{,}4^\\circ=48{,}6^\\circ$.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_03",
  "sourceQuestionIndex": 37
 },
 {
  "id": 913098,
  "type": "multiple_choice",
  "content": "Xác định biểu thức liên hệ giữa góc $\\alpha$ (xem Hình 2) với khối lượng $m$ của bưu phẩm.",
  "options": [
   "A. $m=\\dfrac{11{,}6\\sin\\alpha}{35\\cos(48{,}6^\\circ-\\alpha)}-0{,}05$ (kg).",
   "B. $m=\\dfrac{11{,}6\\sin\\alpha}{35\\sin(48{,}6^\\circ-\\alpha)}$ (kg).",
   "C. $m=\\dfrac{11{,}6\\cos\\alpha}{35\\cos(48{,}6^\\circ-\\alpha)}$ (kg).",
   "D. $m=\\dfrac{11{,}6\\cos\\alpha}{35\\sin(48{,}6^\\circ-\\alpha)}-0{,}05$ (kg)."
  ],
  "correctAnswer": "A",
  "explanation": "Cánh tay đòn của $\\vec{P_2}$: $d_2=AB\\sin\\alpha=145\\sin\\alpha$ (mm).\nGóc giữa CA và phương ngang là $48{,}6^\\circ-\\alpha$ nên cánh tay đòn của $\\vec{P_1}$: $d_1=AC\\cos(48{,}6^\\circ-\\alpha)=35\\cos(48{,}6^\\circ-\\alpha)$ (mm).\nCân bằng mômen: $(m+0{,}05)g\\cdot35\\cos(48{,}6^\\circ-\\alpha)=0{,}08g\\cdot145\\sin\\alpha$, suy ra $m=\\dfrac{11{,}6\\sin\\alpha}{35\\cos(48{,}6^\\circ-\\alpha)}-0{,}05$ (kg), trong đó 0,05 kg là khối lượng đĩa cân và 0,08 kg là quả cân.\nĐáp án A.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_03",
  "sourceQuestionIndex": 38
 },
 {
  "id": 913099,
  "type": "drag_drop",
  "content": "Giả sử ban đầu thang đo 0 – 50 g chưa có các vạch và giá trị mỗi vạch. Việc xây dựng thang đo (đánh dấu vị trí và ghi giá trị của mỗi vạch trên thang đo) có thể được thực hiện theo một số thao tác sau:<br>– Thao tác A: Lần lượt đặt các quả cân mẫu có khối lượng 1 g, 2 g,..., 50 g lên đĩa cân.<br>– Thao tác B: Bỏ các quả cân ra khỏi đĩa cân, khi đòn cân cân bằng, đánh dấu vị trí thanh chỉ thị trên thang đo và ghi giá trị 0.<br>– Thao tác C: Chia đoạn cung tròn giữa vạch 0 và vạch 50 thành 50 đoạn ngắn có cùng độ dài và ghi các giá trị 5, 10,... 45 tương ứng lần lượt với mỗi 5 đoạn ngắn.<br>– Thao tác D: Khi đòn cân cân bằng, đánh dấu và ghi lên thang đo vị trí thanh chỉ thị và giá trị khối lượng tương ứng của quả cân mẫu.<br>Kéo các ô cho sẵn thả vào chỗ trống thích hợp dưới đây để được thứ tự thực hiện các thao tác xây dựng thang đo đúng:<br>Bước 1: [1].<br>Bước 2: [2].<br>Bước 3: [3].",
  "choices": [
   "Thao tác D",
   "Thao tác C",
   "Thao tác A",
   "Thao tác B"
  ],
  "correctAnswer": [
   "Thao tác B",
   "Thao tác A",
   "Thao tác D"
  ],
  "explanation": "Trước hết phải xác định vạch 0 khi đĩa cân trống (thao tác B).\nSau đó lần lượt đặt các quả cân mẫu 1 g đến 50 g (thao tác A) và tại mỗi vị trí cân bằng đánh dấu, ghi giá trị tương ứng (thao tác D).\nKhông thể chia đều cung tròn giữa vạch 0 và vạch 50 (thao tác C) vì quan hệ giữa khối lượng và góc lệch $\\alpha$ là phi tuyến (xem câu 38) nên các vạch chia không cách đều nhau.\nThứ tự đúng: B – A – D.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_03",
  "sourceQuestionIndex": 39
 },
 {
  "id": 913100,
  "type": "multiple_choice",
  "content": "Khi sử dụng thang đo 0 – 250 g, giới hạn đo 250 g ban đầu của cân bưu phẩm ở Hình 1 tương ứng với đặt bưu phẩm 250 g lên đĩa cân. Nếu thay quả cân 80 g bằng quả cân 100 g thì giới hạn đo của cân là",
  "options": [
   "A. 270,0 g.",
   "B. 312,5 g.",
   "C. 325,0 g.",
   "D. 375,0 g."
  ],
  "correctAnswer": "C",
  "explanation": "Ở giới hạn đo, đòn cân ở cùng một vị trí biên nên tỉ lệ cánh tay đòn không đổi: $(m+m_{\\text{đĩa}})$ tỉ lệ thuận với khối lượng quả cân.\nBan đầu: $250+50=300$ g ứng với quả cân 80 g.\nVới quả cân 100 g: $m+50=300\\times\\dfrac{100}{80}=375$ g, suy ra $m=325{,}0$ g.\nĐáp án C.",
  "section": "science",
  "sectionLabel": "Tư duy Khoa học",
  "sourceExamId": "tsa_khoahoc_03",
  "sourceQuestionIndex": 40
 }
];
