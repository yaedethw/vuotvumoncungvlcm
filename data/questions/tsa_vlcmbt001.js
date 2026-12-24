// Câu hỏi của đề tsa_vlcmbt001 — tách riêng để web chỉ tải khi học sinh mở đề này.
(window.allExamsData = window.allExamsData || {})["tsa_vlcmbt001"] = [
 {
  "id": 6201,
  "type": "multiple_choice",
  "content": "Có bao nhiêu cách xếp 4 bạn nam, 2 bạn nữ và 1 giáo viên ngồi vào một bàn tròn có 7 chỗ sao cho giáo viên ngồi giữa 2 bạn nữ?",
  "options": [
   "A. 36.",
   "B. 48.",
   "C. 72.",
   "D. 120."
  ],
  "correctAnswer": "B",
  "explanation": "Chọn vị trí cho giáo viên trên bàn tròn, có 1 cách chọn.\nVì 2 bạn nữ ngồi hai bên của giáo viên nên có $2!$ cách xếp.\nCòn lại 4 bạn nam xếp vào 4 chỗ còn lại, vậy có $4!$ cách.\nVậy ta có $2!\\cdot4!=48$ cách xếp."
 },
 {
  "id": 6202,
  "type": "fill_blank",
  "content": "Điền các số nguyên thích hợp vào các chỗ trống.<br>Cho hàm số $y=-2\\sin\\left(\\dfrac{\\pi}{2}\\right)\\cos x+\\cos\\left(\\dfrac{\\pi}{2}\\right)\\sin x+1$.<br>Giá trị nhỏ nhất của hàm số bằng ________. Giá trị lớn nhất của hàm số bằng ________.",
  "correctAnswer": "-1; 3",
  "explanation": "Vì $\\sin\\dfrac{\\pi}{2}=1$; $\\cos\\dfrac{\\pi}{2}=0$ nên $y=-2\\cos x+1$.\nVì $-1\\le\\cos x\\le 1$ nên $-1\\le -2\\cos x+1\\le 3$.\nVậy giá trị nhỏ nhất của hàm số bằng $-1$, giá trị lớn nhất của hàm số bằng $3$."
 },
 {
  "id": 6203,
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
  "explanation": "Ta có $\\log_a(bc)=\\log_a b+\\log_a c=3+6=9$.\nTa có $\\log_a\\left(\\dfrac{c}{b}\\right)=\\log_a c-\\log_a b=6-3=3$."
 },
 {
  "id": 6204,
  "type": "true_false",
  "content": "Cho hàm số $y=f(x)$ liên tục trên $\\mathbb{R}$ và có đạo hàm $f'(x)=(x+2)(x-1)^{2023}(x-2)^{2024}$.<br>Mỗi phát biểu sau đây là đúng hay sai?",
  "options": [],
  "propositions": [
   "Hàm số đạt cực đại tại điểm $x=-2$.",
   "Hàm số có ba điểm cực trị.",
   "Hàm số đồng biến trên mỗi khoảng $(1;2)$ và $(2;+\\infty)$."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false",
   "2": "true"
  },
  "explanation": "Ta có $f'(x)=(x+2)(x-1)^{2023}(x-2)^{2024}=0\\Leftrightarrow x=-2$ hoặc $x=1$ hoặc $x=2$.\nXét $f'(x)\\ge 0\\Leftrightarrow x\\le -2$ hoặc $x\\ge 1$.\nVậy: Hàm số đồng biến trên các khoảng $(-\\infty;-2)$, $(1;+\\infty)$; hàm số nghịch biến trên khoảng $(-2;1)$.\nHàm số có hai điểm cực trị, hàm số đạt cực đại tại điểm $x=-2$ và cực tiểu tại điểm $x=1$."
 },
 {
  "id": 6205,
  "type": "fill_blank",
  "content": "Điền số nguyên dương thích hợp vào các chỗ trống.<br>Cho $f(x)$ là một hàm số liên tục trên $\\mathbb{R}$ và thỏa mãn $\\int_1^3 2f(x)\\,dx=10$.<br>Giá trị của $I=\\int_1^3 f(x)\\,dx$ bằng ________.<br>Giá trị của $J=\\int_1^3\\left[f(x)+3\\right]dx$ bằng ________.",
  "correctAnswer": "5; 11",
  "explanation": "Ta có: $10=\\int_1^3 2f(x)\\,dx=2\\int_1^3 f(x)\\,dx=2I$, suy ra $I=5$.\nTừ đó ta có: $J=\\int_1^3 f(x)\\,dx+3x\\big|_1^3=5+3\\cdot(3-1)=11$."
 },
 {
  "id": 6206,
  "type": "fill_blank",
  "content": "Điền số nguyên dương thích hợp vào chỗ trống.<br>Cho $F(x)$ là một nguyên hàm của hàm số $f(x)=5x^4$ và thỏa mãn $F(2)=2024$. Giá trị của hàm số $F(x)$ tại $x=1$ bằng ________.",
  "correctAnswer": "1993",
  "explanation": "Ta có: $\\int f(x)\\,dx=\\int 5x^4\\,dx=x^5+C$, suy ra $F(x)=x^5+C$ ($C$ là hằng số).\nTừ giả thiết $F(2)=2024$, ta suy ra $C=F(2)-2^5=2024-32=1992$.\nDo đó $F(1)=1^5+1992=1993$."
 },
 {
  "id": 6207,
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
  "explanation": "Giả sử vị trí Duy đứng là điểm $A$, vị trí hai cây nhãn lần lượt là $B$ và $C$.\nKhi đó ta có $AB=2$; $AC=3$ và $\\widehat{BAC}=60^\\circ$.\nÁp dụng định lí côsin trong tam giác $ABC$ ta có: $BC^2=AB^2+AC^2-2\\cdot AB\\cdot AC\\cdot\\cos\\widehat{BAC}=2^2+3^2-2\\cdot2\\cdot3\\cdot\\cos 60^\\circ=7$.\nKhi đó $BC=\\sqrt{7}$, hay khoảng cách giữa hai cây nhãn là $\\sqrt{7}\\approx 2,65$ (m).\nKhoảng cách cần tìm là bán kính đường tròn ngoại tiếp tam giác tạo bởi vị trí hai cây và vị trí của Duy.\nÁp dụng định lí sin trong tam giác $ABC$ ta có: $\\dfrac{BC}{\\sin\\widehat{BAC}}=2R\\Rightarrow R=\\dfrac{BC}{2\\sin\\widehat{BAC}}=\\dfrac{\\sqrt{7}}{2\\sin 60^\\circ}=\\dfrac{\\sqrt{21}}{3}$.\nHay khoảng cách cần tìm là $\\dfrac{\\sqrt{21}}{3}\\approx 1,53$ (m)."
 },
 {
  "id": 6208,
  "type": "true_false",
  "content": "Cho hình hộp $ABCD.A'B'C'D'$ có $AB=6$, $A'D'=6$.<br>Mỗi phát biểu sau đây là đúng hay sai?",
  "options": [],
  "propositions": [
   "$B'D'$ song song với $BD$.",
   "Góc giữa hai đường thẳng $AC$ và $B'D'$ bằng $60^\\circ$."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false"
  },
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"65,195 185,195 185,75 65,75\" fill=\"rgba(37,99,235,.07)\" stroke=\"none\" stroke-width=\"2\"/><polygon points=\"185,195 240,150 240,30 185,75\" fill=\"rgba(37,99,235,.07)\" stroke=\"none\" stroke-width=\"2\"/><polygon points=\"65,75 185,75 240,30 120,30\" fill=\"rgba(37,99,235,.07)\" stroke=\"none\" stroke-width=\"2\"/><line x1=\"65\" y1=\"195\" x2=\"120\" y2=\"150\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"120\" y1=\"150\" x2=\"240\" y2=\"150\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"120\" y1=\"150\" x2=\"120\" y2=\"30\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"65\" y1=\"195\" x2=\"185\" y2=\"195\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"185\" y1=\"195\" x2=\"240\" y2=\"150\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"65\" y1=\"195\" x2=\"65\" y2=\"75\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"185\" y1=\"195\" x2=\"185\" y2=\"75\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"240\" y1=\"150\" x2=\"240\" y2=\"30\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"65\" y1=\"75\" x2=\"185\" y2=\"75\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"185\" y1=\"75\" x2=\"240\" y2=\"30\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"240\" y1=\"30\" x2=\"120\" y2=\"30\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"120\" y1=\"30\" x2=\"65\" y2=\"75\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"65\" y1=\"195\" x2=\"240\" y2=\"150\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"185\" y1=\"195\" x2=\"120\" y2=\"150\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"185\" y1=\"75\" x2=\"120\" y2=\"30\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><polyline points=\"141.4,174.8 150.4,181.1 161.0,178.3\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><text x=\"103\" y=\"215\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\">AB = 6</text><text x=\"68\" y=\"28\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\">A′D′ = 6</text><circle cx=\"65\" cy=\"195\" r=\"3.2\" fill=\"#d97706\"/><text x=\"49\" y=\"211\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><circle cx=\"185\" cy=\"195\" r=\"3.2\" fill=\"#d97706\"/><text x=\"191\" y=\"211\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><circle cx=\"240\" cy=\"150\" r=\"3.2\" fill=\"#d97706\"/><text x=\"247\" y=\"157\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text><circle cx=\"120\" cy=\"150\" r=\"3.2\" fill=\"#d97706\"/><text x=\"103\" y=\"152\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">D</text><circle cx=\"65\" cy=\"75\" r=\"3.2\" fill=\"#d97706\"/><text x=\"46\" y=\"73\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A′</text><circle cx=\"185\" cy=\"75\" r=\"3.2\" fill=\"#d97706\"/><text x=\"191\" y=\"70\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B′</text><circle cx=\"240\" cy=\"30\" r=\"3.2\" fill=\"#d97706\"/><text x=\"247\" y=\"25\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C′</text><circle cx=\"120\" cy=\"30\" r=\"3.2\" fill=\"#d97706\"/><text x=\"113\" y=\"21\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">D′</text><circle cx=\"152\" cy=\"172\" r=\"3.2\" fill=\"#d97706\"/><text x=\"152\" y=\"172\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\"></text><text x=\"160\" y=\"166\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\">90°</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Hộp đáy thoi AB = AD = 6: AC ⊥ BD, B′D′ ∥ BD nên góc (AC, B′D′) = 90°</div></div>Vì $BB'$ song song và bằng $DD'$, suy ra $BB'D'D$ là hình bình hành, do đó $B'D'$ song song với $BD$.\nVì $(AC,B'D')=(AC,BD)=90^\\circ$ (do $AD=AB=6$ nên $ABCD$ là hình thoi, suy ra $AC$ vuông góc với $BD$).<br><b>Cách thuần túy:</b> a) Trong hình hộp, $BB'$ song song và bằng $DD'$ nên $BB'D'D$ là hình bình hành, do đó $B'D'\\parallel BD$. Phát biểu a) đúng.<br>b) Vì $B'D'\\parallel BD$ nên góc giữa $AC$ và $B'D'$ bằng góc giữa $AC$ và $BD$. Mặt $ADD'A'$ là hình bình hành nên $AD=A'D'=6=AB$; vậy $ABCD$ là hình bình hành có hai cạnh kề bằng nhau, tức là hình thoi, nên hai đường chéo của nó vuông góc: $AC\\perp BD$. Góc cần tìm bằng $90^\\circ$, không phải $60^\\circ$. Phát biểu b) sai."
 },
 {
  "id": 6209,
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
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><line x1=\"160\" y1=\"185\" x2=\"285\" y2=\"190\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"285,190 273,185 273,195\" fill=\"#1e3a8a\" stroke=\"none\" stroke-width=\"2\"/><text x=\"290\" y=\"205\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">x</text><line x1=\"160\" y1=\"185\" x2=\"185\" y2=\"135\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"185,135 173,137 179,147\" fill=\"#1e3a8a\" stroke=\"none\" stroke-width=\"2\"/><text x=\"191\" y=\"132\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">y</text><line x1=\"160\" y1=\"185\" x2=\"90\" y2=\"30\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"90,30 85,42 95,42\" fill=\"#1e3a8a\" stroke=\"none\" stroke-width=\"2\"/><text x=\"74\" y=\"27\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">z</text><circle cx=\"160\" cy=\"185\" r=\"3.2\" fill=\"#d97706\"/><text x=\"143\" y=\"201\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">O</text><polygon points=\"160,45 95,215 110,150\" fill=\"rgba(37,99,235,.07)\" stroke=\"none\" stroke-width=\"2\"/><polygon points=\"160,45 110,150 225,150\" fill=\"rgba(37,99,235,.07)\" stroke=\"none\" stroke-width=\"2\"/><line x1=\"95\" y1=\"215\" x2=\"210\" y2=\"215\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"210\" y1=\"215\" x2=\"225\" y2=\"150\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"160\" y1=\"45\" x2=\"210\" y2=\"215\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"160\" y1=\"45\" x2=\"160\" y2=\"185\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"95\" y1=\"215\" x2=\"110\" y2=\"150\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"110\" y1=\"150\" x2=\"225\" y2=\"150\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"160\" y1=\"45\" x2=\"95\" y2=\"215\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"160\" y1=\"45\" x2=\"110\" y2=\"150\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"160\" y1=\"45\" x2=\"225\" y2=\"150\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"95\" y1=\"215\" x2=\"225\" y2=\"150\" stroke=\"#93c5fd\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"110\" y1=\"150\" x2=\"210\" y2=\"215\" stroke=\"#93c5fd\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><polyline points=\"160.0,174.0 151.0,167.7 151.0,178.7\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><text x=\"168\" y=\"115\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\">SO = 6</text><text x=\"137\" y=\"142\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\">cạnh đáy 4</text><text x=\"22\" y=\"142\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\">B(−2; 2; 0)</text><circle cx=\"160\" cy=\"45\" r=\"3.2\" fill=\"#d97706\"/><text x=\"168\" y=\"41\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">S(0;0;6)</text><circle cx=\"95\" cy=\"215\" r=\"3.2\" fill=\"#d97706\"/><text x=\"79\" y=\"229\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><circle cx=\"110\" cy=\"150\" r=\"3.2\" fill=\"#d97706\"/><text x=\"94\" y=\"154\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><circle cx=\"225\" cy=\"150\" r=\"3.2\" fill=\"#d97706\"/><text x=\"232\" y=\"154\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text><circle cx=\"210\" cy=\"215\" r=\"3.2\" fill=\"#d97706\"/><text x=\"217\" y=\"229\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">D</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Chóp tứ giác đều trong Oxyz: S(0;0;6), B(−2;2;0), SO = 6, cạnh đáy 4</div></div>Vì $SO=6$, $S\\in Oz$ nên $S(0;0;6)$.\nSuy ra $z_S=6$.\nVì $BC=4$ nên $d(B;Ox)=2$.\nDo $AB=4$ nên $d(B;Oy)=2$.\nLại có $B\\in(Oxy)$ suy ra $B(-2;2;0)$ (do $x_B&lt;0$).\nVậy $y_B=2$.<br><b>Cách thuần túy:</b> [1] $S.ABCD$ là hình chóp tứ giác đều nên $O$ là tâm của đáy và $SO$ vuông góc với mặt đáy, tức $S$ nằm trên trục $Oz$ về phía dương. Cao độ của $S$ là khoảng cách từ $S$ tới mặt phẳng đáy $(Oxy)$, bằng $SO=6$.<br>[2] Trong mặt đáy là hình vuông, $Ox\\perp AD$ và $AB\\perp AD$ nên $Ox$ song song với $AB$; trục $Ox$ đi qua tâm $O$ và song song với $AB$ nên khoảng cách từ $B$ tới trục $Ox$ bằng nửa cạnh $AD$, tức $\\dfrac42=2$. Tung độ của $B$ là khoảng cách có dấu từ $B$ tới trục $Ox$, và theo hình vẽ $B$ nằm ở phía dương của trục $Oy$, nên tung độ của $B$ bằng $2$.<br>Các ô lần lượt là $6$; $2$."
 },
 {
  "id": 6210,
  "type": "multiple_choice",
  "content": "Trong không gian $Oxyz$, cho mặt cầu $(S)$ có phương trình $x^2+y^2+z^2-2x+4y-4z-m=0$ có bán kính $R=5$. Khẳng định nào sau đây là đúng?",
  "options": [
   "A. $m=4$.",
   "B. $m=-4$.",
   "C. $m=16$.",
   "D. $m=-16$."
  ],
  "correctAnswer": "C",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><line x1=\"70\" y1=\"200\" x2=\"285\" y2=\"190\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"285,190 273,185 273,195\" fill=\"#1e3a8a\" stroke=\"none\" stroke-width=\"2\"/><text x=\"290\" y=\"205\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">x</text><line x1=\"70\" y1=\"200\" x2=\"185\" y2=\"135\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"185,135 173,137 179,147\" fill=\"#1e3a8a\" stroke=\"none\" stroke-width=\"2\"/><text x=\"191\" y=\"132\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">y</text><line x1=\"70\" y1=\"200\" x2=\"90\" y2=\"30\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"90,30 85,42 95,42\" fill=\"#1e3a8a\" stroke=\"none\" stroke-width=\"2\"/><text x=\"74\" y=\"27\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">z</text><circle cx=\"70\" cy=\"200\" r=\"3.2\" fill=\"#d97706\"/><text x=\"53\" y=\"216\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">O</text><circle cx=\"180\" cy=\"105\" r=\"78\" fill=\"rgba(37,99,235,.07)\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><ellipse cx=\"180\" cy=\"105\" rx=\"78\" ry=\"23\" fill=\"none\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><line x1=\"180\" y1=\"105\" x2=\"235\" y2=\"50\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><circle cx=\"235\" cy=\"50\" r=\"3.2\" fill=\"#d97706\"/><text x=\"211\" y=\"71\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\">R = 5</text><line x1=\"180\" y1=\"105\" x2=\"180\" y2=\"200\" stroke=\"#93c5fd\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><circle cx=\"180\" cy=\"105\" r=\"3.2\" fill=\"#d97706\"/><text x=\"85\" y=\"93\" font-size=\"14\" font-weight=\"700\" fill=\"#d97706\">I(1; −2; 2)</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Mặt cầu tâm I(1;−2;2), bán kính R = 5 nên m = 16</div></div>Mặt cầu $(S)$ có tâm $I(1;-2;2)$.\nTheo đề bài ta có: $R=\\sqrt{1+4+4+m}=5\\Leftrightarrow m=16$.<br><b>Cách thuần túy:</b> Hoàn thiện bình phương để đưa phương trình về dạng khoảng cách tới tâm: $x^2+y^2+z^2-2x+4y-4z-m=0$ tương đương với $(x-1)^2+(y+2)^2+(z-2)^2=m+1+4+4=m+9$.<br>Vế trái là bình phương khoảng cách từ điểm $(x;y;z)$ tới điểm cố định $I(1;-2;2)$, nên $(S)$ là mặt cầu tâm $I$ với $R^2=m+9$. Vì $R=5$ nên $m+9=25$, tức $m=16$. Chọn C."
 },
 {
  "id": 6211,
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
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><line x1=\"95\" y1=\"190\" x2=\"285\" y2=\"190\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"285,190 273,185 273,195\" fill=\"#1e3a8a\" stroke=\"none\" stroke-width=\"2\"/><text x=\"290\" y=\"205\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">x</text><line x1=\"95\" y1=\"190\" x2=\"185\" y2=\"135\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"185,135 173,137 179,147\" fill=\"#1e3a8a\" stroke=\"none\" stroke-width=\"2\"/><text x=\"191\" y=\"132\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">y</text><line x1=\"95\" y1=\"190\" x2=\"90\" y2=\"30\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><polygon points=\"90,30 85,42 95,42\" fill=\"#1e3a8a\" stroke=\"none\" stroke-width=\"2\"/><text x=\"74\" y=\"27\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">z</text><circle cx=\"95\" cy=\"190\" r=\"3.2\" fill=\"#d97706\"/><text x=\"78\" y=\"206\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">O</text><polygon points=\"95,190 280,190 280,70 95,70\" fill=\"rgba(37,99,235,.08)\" stroke=\"#93c5fd\" stroke-width=\"1.6\"/><text x=\"252\" y=\"82\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">(Oxz)</text><polygon points=\"150,215 295,160 255,55 110,110\" fill=\"rgba(217,119,6,.13)\" stroke=\"#d97706\" stroke-width=\"2\"/><text x=\"262\" y=\"72\" font-size=\"14\" font-weight=\"700\" fill=\"#d97706\">(P)</text><line x1=\"205\" y1=\"105\" x2=\"175\" y2=\"122\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><polyline points=\"183.7,117.1 193.7,117.1 185.0,122.0\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><text x=\"176\" y=\"109\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\">2</text><line x1=\"205\" y1=\"105\" x2=\"120\" y2=\"150\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><text x=\"162\" y=\"119\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\">1</text><line x1=\"205\" y1=\"105\" x2=\"232\" y2=\"140\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><polyline points=\"225.9,132.1 233.7,125.9 239.8,133.8\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><text x=\"226\" y=\"130\" font-size=\"13\" font-weight=\"600\" fill=\"#d97706\">d(M,(P)) = 4</text><circle cx=\"205\" cy=\"105\" r=\"3.2\" fill=\"#d97706\"/><text x=\"167\" y=\"93\" font-size=\"14\" font-weight=\"700\" fill=\"#d97706\">M(1; 2; −3)</text><circle cx=\"175\" cy=\"122\" r=\"3.2\" fill=\"#d97706\"/><circle cx=\"232\" cy=\"140\" r=\"3.2\" fill=\"#d97706\"/></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: M(1;2;−3): cách (Oxz) 2, cách (Oyz) 1, cách (P) 4</div></div>Mặt phẳng $(Oxz)$ có phương trình $y=0$ nên khoảng cách từ điểm $M$ đến mặt phẳng $(Oxz)$ là $2$.\nMặt phẳng $(Oyz)$ có phương trình $x=0$ nên khoảng cách từ điểm $M$ đến mặt phẳng $(Oyz)$ là $1$.\nKhoảng cách từ điểm $M$ đến mặt phẳng $(P)$ là: $\\dfrac{|1-2\\cdot 2+2\\cdot(-3)-3|}{\\sqrt{1+2^2+2^2}}=4$.<br><b>Cách thuần túy:</b> [1] Hình chiếu vuông góc của $M$ lên mặt phẳng $(Oxz)$ là điểm có cùng hoành độ và cao độ với $M$ nhưng tung độ bằng $0$; đoạn nối hai điểm này vuông góc với $(Oxz)$ và dài bằng trị tuyệt đối của tung độ của $M$, tức $2$. Vậy khoảng cách từ $M$ tới $(Oxz)$ bằng $2$.<br>[2] Tương tự, hình chiếu vuông góc của $M$ lên $(Oyz)$ cách $M$ một đoạn bằng trị tuyệt đối của hoành độ của $M$, tức $1$. Vậy khoảng cách từ $M$ tới $(Oyz)$ bằng $1$.<br>[3] Gọi $H$ là chân đường vuông góc hạ từ $M$ xuống $(P)$. Đường thẳng $MH$ vuông góc với $(P)$ nên các hình chiếu của nó lên ba trục tỉ lệ với các hệ số $1;-2;2$ của phương trình $(P)$; viết các độ lệch tọa độ từ $M$ tới $H$ là $(t;-2t;2t)$. Vì $H$ thuộc $(P)$ nên $(1+t)-2(2-2t)+2(-3+2t)-3=0$, tức $9t-12=0$ và $t=\\dfrac43$. Theo Pythagore trong không gian, $MH^2=t^2+(2t)^2+(2t)^2=9t^2$ nên $MH=3|t|=4$. Vậy khoảng cách từ $M$ tới $(P)$ bằng $4$.<br>Các ô lần lượt là $2$; $1$; $4$."
 },
 {
  "id": 6212,
  "type": "multiple_choice",
  "content": "Trong hệ tọa độ $Oxyz$, cho hình bình hành $ABCD$ có $\\overrightarrow{AB}=(2;1;-4)$, $\\overrightarrow{AD}=(-2;4;-4)$. Độ dài đường chéo $BD$ bằng",
  "options": [
   "A. $13$.",
   "B. $7$.",
   "C. $\\sqrt{89}$.",
   "D. $5$."
  ],
  "correctAnswer": "D",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"70,185 215,150 240,40 95,75\" fill=\"rgba(37,99,235,.07)\" stroke=\"none\" stroke-width=\"2\"/><line x1=\"70\" y1=\"185\" x2=\"215\" y2=\"150\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"215\" y1=\"150\" x2=\"240\" y2=\"40\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"240\" y1=\"40\" x2=\"95\" y2=\"75\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"95\" y1=\"75\" x2=\"70\" y2=\"185\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"70\" y1=\"185\" x2=\"215\" y2=\"150\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><polygon points=\"215,150 198,143 202,158\" fill=\"#d97706\" stroke=\"none\" stroke-width=\"2\"/><text x=\"100\" y=\"191\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\">AB = (2;1;−4)</text><line x1=\"70\" y1=\"185\" x2=\"95\" y2=\"75\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><polygon points=\"95,75 88,92 101,90\" fill=\"#d97706\" stroke=\"none\" stroke-width=\"2\"/><text x=\"4\" y=\"130\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\">AD = (−2;4;−4)</text><line x1=\"95\" y1=\"75\" x2=\"215\" y2=\"150\" stroke=\"#d97706\" stroke-width=\"3\" stroke-linecap=\"round\"/><text x=\"97\" y=\"100\" font-size=\"13\" font-weight=\"600\" fill=\"#d97706\">DB = (4;−3;0), BD = 5</text><circle cx=\"70\" cy=\"185\" r=\"3.2\" fill=\"#d97706\"/><text x=\"54\" y=\"199\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><circle cx=\"215\" cy=\"150\" r=\"3.2\" fill=\"#d97706\"/><text x=\"222\" y=\"162\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><circle cx=\"240\" cy=\"40\" r=\"3.2\" fill=\"#d97706\"/><text x=\"247\" y=\"36\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text><circle cx=\"95\" cy=\"75\" r=\"3.2\" fill=\"#d97706\"/><text x=\"78\" y=\"71\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">D</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Hình bình hành: DB = AB − AD = (4;−3;0) nên BD = 5</div></div>Ta có $\\overrightarrow{DB}=\\overrightarrow{AB}-\\overrightarrow{AD}$ nên $\\overrightarrow{DB}=(4;-3;0)$.\nDo đó $BD=\\left|\\overrightarrow{DB}\\right|=\\sqrt{16+9}=5$.<br><b>Cách thuần túy:</b> Các thành phần đã cho là độ dài có dấu của hình chiếu của $AB$ và $AD$ lên ba trục, nên theo Pythagore $AB^2=2^2+1^2+(-4)^2=21$ và $AD^2=(-2)^2+4^2+(-4)^2=36$.<br>Đường chéo $AC$ là cạnh thứ ba của tam giác tạo bởi đường gấp khúc $A\\to B\\to C$, trong đó đoạn $BC$ song song và bằng $AD$; cộng các hình chiếu lên từng trục được hình chiếu của $AC$ là $(2+(-2);\\,1+4;\\,-4+(-4))=(0;5;-8)$, nên $AC^2=0^2+5^2+(-8)^2=89$.<br>Trong hình bình hành $ABCD$, hệ thức hình bình hành (hệ quả của định lí Pythagore qua đường trung tuyến) cho $AC^2+BD^2=2(AB^2+AD^2)$, tức $89+BD^2=2(21+36)=114$. Vậy $BD^2=25$ và $BD=5$. Chọn D."
 },
 {
  "id": 6213,
  "type": "fill_blank",
  "content": "<i>Điền số thập phân thích hợp vào chỗ trống và dùng dấu phẩy phân cách giữa phần nguyên và phần thập phân.</i><br>Cho mẫu số liệu có bảng tần số như sau:<br><table class='w-full max-w-xl mx-auto my-4 border-collapse text-center'><tr><td class='border border-gray-300 px-3 py-2'>Giá trị ($x_i$)</td><td class='border border-gray-300 px-3 py-2'>12</td><td class='border border-gray-300 px-3 py-2'>13</td><td class='border border-gray-300 px-3 py-2'>14</td><td class='border border-gray-300 px-3 py-2'>15</td><td class='border border-gray-300 px-3 py-2'>16</td></tr><tr><td class='border border-gray-300 px-3 py-2'>Tần số ($n_i$)</td><td class='border border-gray-300 px-3 py-2'>3</td><td class='border border-gray-300 px-3 py-2'>5</td><td class='border border-gray-300 px-3 py-2'>7</td><td class='border border-gray-300 px-3 py-2'>3</td><td class='border border-gray-300 px-3 py-2'>2</td></tr></table><br>Số trung bình của mẫu số liệu trên bằng ________.<br><i>Làm tròn kết quả đến hàng phần mười (nếu cần).</i>",
  "correctAnswer": "13,8",
  "explanation": "Số trung bình của mẫu số liệu là $\\overline{x}=\\dfrac{3\\cdot 12+5\\cdot 13+7\\cdot 14+3\\cdot 15+2\\cdot 16}{20}=13{,}8$."
 },
 {
  "id": 6214,
  "type": "multiple_choice",
  "content": "Số liệu về chiều cao của các cây giống sau khi trồng hai tháng được ghi lại ở bảng sau:<br><table class='w-full max-w-xl mx-auto my-4 border-collapse text-center'><tr><td class='border border-gray-300 px-3 py-2 font-bold'>Chiều cao (cm)</td><td class='border border-gray-300 px-3 py-2 font-bold'>[0;10)</td><td class='border border-gray-300 px-3 py-2 font-bold'>[10;20)</td><td class='border border-gray-300 px-3 py-2 font-bold'>[20;30)</td><td class='border border-gray-300 px-3 py-2 font-bold'>[30;40)</td><td class='border border-gray-300 px-3 py-2 font-bold'>[40;50)</td><td class='border border-gray-300 px-3 py-2 font-bold'>[50;60)</td></tr><tr><td class='border border-gray-300 px-3 py-2 font-bold'>Số cây</td><td class='border border-gray-300 px-3 py-2 font-bold'>3</td><td class='border border-gray-300 px-3 py-2 font-bold'>4</td><td class='border border-gray-300 px-3 py-2 font-bold'>10</td><td class='border border-gray-300 px-3 py-2 font-bold'>5</td><td class='border border-gray-300 px-3 py-2 font-bold'>4</td><td class='border border-gray-300 px-3 py-2 font-bold'>2</td></tr></table><br>Trung vị của mẫu số liệu trên là",
  "options": [
   "A. $20$.",
   "B. $30$.",
   "C. $27$.",
   "D. $25$."
  ],
  "correctAnswer": "C",
  "explanation": "Cỡ mẫu là $n=3+4+10+5+4+2=28$.\nGọi $x_1,x_2,\\dots,x_{28}$ là chiều cao của các cây giống và đã được sắp xếp theo thứ tự không giảm.\nKhi đó, trung vị là $\\dfrac{x_{14}+x_{15}}{2}$.\nDo cả hai giá trị $x_{14},x_{15}$ cùng thuộc nhóm $[20;30)$ nên ta có: $M_e=20+\\dfrac{\\dfrac{28}{2}-(3+4)}{10}\\cdot(30-20)=27$."
 },
 {
  "id": 6215,
  "type": "fill_blank",
  "content": "<i>Điền số nguyên dương thích hợp vào chỗ trống.</i><br>Dự án chung cư Green C có tổng cộng 200 căn hộ. Nhà thầu muốn đánh giá hiệu quả công việc của đội ngũ thi công nội thất nên họ đã thu thập dữ liệu về thời gian (tính bằng ngày) để hoàn thành nội thất của từng căn hộ và lập được bảng kết quả như sau:<br><table class='w-full max-w-xl mx-auto my-4 border-collapse text-center'><tr><td class='border border-gray-300 px-3 py-2 font-bold'>Khoảng thời gian hoàn thành nội thất (ngày)</td><td class='border border-gray-300 px-3 py-2 font-bold'>Số căn hộ</td></tr><tr><td class='border border-gray-300 px-3 py-2'>[10;15)</td><td class='border border-gray-300 px-3 py-2'>30</td></tr><tr><td class='border border-gray-300 px-3 py-2'>[15;20)</td><td class='border border-gray-300 px-3 py-2'>60</td></tr><tr><td class='border border-gray-300 px-3 py-2'>[20;25)</td><td class='border border-gray-300 px-3 py-2'>80</td></tr><tr><td class='border border-gray-300 px-3 py-2'>[25;30)</td><td class='border border-gray-300 px-3 py-2'>30</td></tr></table><br>Khoảng biến thiên của mẫu số liệu ghép nhóm này là ________.",
  "correctAnswer": "20",
  "explanation": "Khoảng biến thiên của mẫu số liệu ghép nhóm này là $30-10=20$."
 },
 {
  "id": 6216,
  "type": "multiple_choice",
  "content": "Cho hàm số $f(x)$ liên tục trên $[-1;2]$ và $\\int_{-1}^{1} f(x)\\,\\mathrm{d}x=2$. Hàm số $F(x)$ là một nguyên hàm của hàm số $f(x)$ sao cho $F(-1)-F(2)=3$. Giá trị của $\\int_{1}^{2} f(x)\\,\\mathrm{d}x$ bằng",
  "options": [
   "A. $-5$.",
   "B. $1$.",
   "C. $-1$.",
   "D. $5$."
  ],
  "correctAnswer": "A",
  "explanation": "Ta có: $\\int_{-1}^{2} f(x)\\,\\mathrm{d}x=F(2)-F(-1)=-3$.\nDo đó $\\int_{1}^{2} f(x)\\,\\mathrm{d}x=\\int_{-1}^{2} f(x)\\,\\mathrm{d}x-\\int_{-1}^{1} f(x)\\,\\mathrm{d}x=-3-2=-5$."
 },
 {
  "id": 6217,
  "type": "true_false",
  "content": "Cho $b$ là số thực dương và khác $1$. Cho $A$ là điểm nằm trên trục tung và có tung độ bằng $a$ ($a>1$). Gọi $d$ là đường thẳng đi qua $A$ và song song với trục hoành. Biết rằng đường thẳng $d$ cắt hai đồ thị hàm số $y=4^x$, $y=b^x$ lần lượt tại $M(x_1;y_1)$, $N(x_2;y_2)$ sao cho $AN=2AM$ (như hình vẽ).<br><img src='file/vlcma001-cau17.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Mỗi phát biểu sau đây là <b>đúng</b> hay <b>sai</b>?",
  "options": [],
  "propositions": [
   "$x_2=2x_1$.",
   "$a=b^{x_2}$.",
   "$b\\in\\left(0;\\dfrac{2}{5}\\right)$."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "true",
   "2": "false"
  },
  "explanation": "Vì $AN=|x_2|=-x_2$, $AM=|x_1|=x_1$.\nDo đó, $-x_2=2x_1\\Leftrightarrow x_2=-2x_1$.\nTa có: $a=y_2=b^{x_2}$.\nVì $b^{x_2}=a=4^{x_1}\\Leftrightarrow b^{-2x_1}=4^{x_1}\\Leftrightarrow b^{-2}=4\\Leftrightarrow b=\\dfrac{1}{2}$, nên $b\\notin\\left(0;\\dfrac{2}{5}\\right)$."
 },
 {
  "id": 6218,
  "type": "fill_blank",
  "content": "Bánh xe của người đi xe đạp quay được $12$ vòng trong $5$ giây. Biết rằng đường kính bánh xe đạp là $680\\,\\mathrm{mm}$. Quãng đường mà người đi xe đã đi được trong $1$ phút là ________ mét. (Kết quả làm tròn tới hàng đơn vị)",
  "correctAnswer": "308",
  "explanation": "Trong $1$ giây bánh xe quay được $\\dfrac{12}{5}$ vòng.\nTa có: $1$ phút $=60$ giây.\nTrong $60$ giây, bánh xe quay được số vòng: $\\dfrac{12}{5}\\cdot 60=144$ (vòng).\nĐộ dài quãng đường người đó đi trong $1$ phút là: $144\\cdot 2\\pi\\cdot\\dfrac{680}{2}=97920\\pi\\ (\\mathrm{mm})\\approx 308\\ (\\mathrm{m})$."
 },
 {
  "id": 6219,
  "type": "fill_blank",
  "content": "<i>Điền số nguyên thích hợp vào chỗ trống.</i><br>Mức cường độ âm $L$ được tính theo công thức $L=10\\cdot[\\log I-\\log I_0]$ (đơn vị là decibel, viết tắt là dB), trong đó $I$ là cường độ âm, tức là năng lượng truyền đi bởi sóng âm trong một đơn vị thời gian và qua một đơn vị diện tích bề mặt vuông góc với phương truyền sóng (đơn vị là $\\mathrm{W/m^2}$), $I_0=10^{-12}\\ \\mathrm{W/m^2}$ là cường độ của âm ở ngưỡng nghe. Hai cây đàn nhị giống nhau, cùng hòa tấu một bản nhạc. Tại một thời điểm mỗi cây đàn nhị phát ra âm thanh có mức cường độ âm là $51\\,\\mathrm{dB}$.<br>Tổng cộng mức cường độ âm do hai cây đàn nhị cùng phát ra tại thời điểm đó bằng ________ dB.<br><i>(Kết quả làm tròn đến hàng đơn vị).</i>",
  "correctAnswer": "54",
  "explanation": "Mức cường độ âm do một cây đàn nhị phát ra là $L=10[\\log I-\\log I_0]=51$.\nMức cường độ âm do hai cây đàn nhị phát ra là: $L=10[\\log(I+I)-\\log I_0]=10[\\log 2+\\log I-\\log I_0]=10\\log 2+10(\\log I-\\log I_0)\\approx 54\\ (\\mathrm{dB})$."
 },
 {
  "id": 6220,
  "type": "true_false",
  "content": "Một bảng giá cước của hãng taxi $X$ được cho như sau:<br><table class='w-full max-w-xl mx-auto my-4 border-collapse text-center'><tr><td class='border border-gray-300 px-3 py-2'>Giá mở cửa (1 km đầu)</td><td class='border border-gray-300 px-3 py-2'>Giá cước các km tiếp theo đến km thứ 20</td><td class='border border-gray-300 px-3 py-2'>Giá cước từ km thứ 21</td></tr><tr><td class='border border-gray-300 px-3 py-2'>20 000 đồng</td><td class='border border-gray-300 px-3 py-2'>17 000 đồng</td><td class='border border-gray-300 px-3 py-2'>14 000 đồng</td></tr></table><br>Gọi $T(x)$ (đơn vị: nghìn đồng) là giá cước cho $x$ (km) của hãng taxi $X$.<br>Mỗi phát biểu sau đây là <b>đúng</b> hay <b>sai</b>?",
  "options": [],
  "propositions": [
   "$T(20)=360$ (nghìn đồng).",
   "$T(x)=\\begin{cases}20 & \\text{khi } x\\in(0;1]\\\\ 3+17x & \\text{khi } x\\in(1;20]\\\\ 63+14x & \\text{khi } x\\in(20;+\\infty)\\end{cases}$.",
   "Hàm số $T(x)$ liên tục tại $x_0=20$."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "true",
   "2": "true"
  },
  "explanation": "Ta có: $T(20)=20+17\\cdot(20-1)=343$.\nKhi $x\\in(0;1]$ ta có $T(x)=20$.\nKhi $x\\in(1;20]$ ta có $T(x)=20+17\\cdot(x-1)=17x+3$.\nKhi $x\\in(20;+\\infty)$ có $T(x)=20+17\\cdot 19+14\\cdot(x-20)=14x+63$.\nVì $\\lim\\limits_{x\\to 20^-}T(x)=17\\cdot 20+3=343$, $\\lim\\limits_{x\\to 20^+}T(x)=14\\cdot 20+63=343$, suy ra $\\lim\\limits_{x\\to 20}T(x)=343=T(20)$.\nVậy hàm số $T(x)$ liên tục tại $x_0=20$."
 },
 {
  "id": 6221,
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
  "explanation": "Tâm đối xứng của đồ thị hàm số $(C)$ là điểm $I\\left(\\dfrac{-1}{2\\sqrt{2}};\\dfrac{1}{2\\sqrt{2}}\\right)$.\nThay tọa độ điểm $I$ vào phương trình đường tròn $x^2+y^2=R^2$ ta được $R^2=\\left(\\dfrac{-1}{2\\sqrt{2}}\\right)^2+\\left(\\dfrac{1}{2\\sqrt{2}}\\right)^2=\\dfrac{1}{4}\\Rightarrow R=\\dfrac{1}{2}$.\nGọi $A,B$ lần lượt là giao điểm của đồ thị hàm số $(C)$ với trục $Ox,Oy$.\nTa tìm được $A(2;0)$ và $B(0;-2)$.\nKhi đó $OA=2$, $OB=2$, suy ra $S_{OAB}=2$ (đơn vị diện tích)."
 },
 {
  "id": 6222,
  "type": "multiple_choice",
  "content": "Cho hàm số $f(x)=\\begin{cases}\\dfrac{x^3+1}{x^2}, & x\\ge 1\\\\ 4x+m, & x&lt;1\\end{cases}$, với $m$ là hằng số. Biết hàm số $f(x)$ liên tục trên $\\mathbb{R}$. Giá trị của $\\int_{-1}^{2}f(x)\\mathrm{d}x$ bằng",
  "options": [
   "A. $2+2m$.",
   "B. $-2$.",
   "C. $-3$.",
   "D. $\\dfrac{-15}{4}$."
  ],
  "correctAnswer": "B",
  "explanation": "Vì $f(x)$ liên tục tại $x=1$ nên $2=4+m$ hay $m=-2$.\nTa có: $\\int_{-1}^{2}f(x)\\mathrm{d}x=\\int_{-1}^{1}f(x)\\mathrm{d}x+\\int_{1}^{2}f(x)\\mathrm{d}x=\\int_{-1}^{1}(4x-2)\\mathrm{d}x+\\int_{1}^{2}\\dfrac{x^3+1}{x^2}\\mathrm{d}x=-2$."
 },
 {
  "id": 6223,
  "type": "true_false",
  "content": "Cho hàm số $f(x)=\\dfrac{x^2-3x+3}{x-2}$ có đồ thị $(C)$ và điểm $I(2;1)$. Lấy $M(x_1;y_1)$ là một điểm bất kì thuộc $(C)$. Gọi $M'(x_2;y_2)$ là điểm đối xứng của $M(x_1;y_1)$ qua $I$.<br>Mỗi phát biểu sau đây là <b>đúng</b> hay <b>sai</b>?",
  "options": [],
  "propositions": [
   "Đường tiệm cận đứng của $(C)$ là $x=-2$.",
   "Đường tiệm cận xiên của $(C)$ là $y=x-1$.",
   "Gọi $M'(x_2;y_2)$ là điểm đối xứng của $M(x_1;y_1)$ qua $I(2;1)$, ta có: $y_2=\\dfrac{x_2^2-3x_2+3}{x_2-2}$."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "true",
   "2": "true"
  },
  "explanation": "Vì $D=\\mathbb{R}\\setminus\\{2\\}$ và $\\lim_{x\\to2^+}f(x)=+\\infty$, $\\lim_{x\\to2^-}f(x)=-\\infty$ nên $(C)$ có một tiệm cận đứng là đường thẳng $x=2$.\nTa có: $f(x)=x-1+\\dfrac{1}{x-2}$.\nSuy ra $\\lim_{x\\to\\infty}[f(x)-(x-1)]=\\lim_{x\\to\\infty}\\dfrac{1}{x-2}=0$ nên $y=x-1$ là đường tiệm cận xiên của $(C)$.\nVì $I(2;1)$ là giao điểm hai đường tiệm cận của $(C)$, suy ra $I(2;1)$ là tâm đối xứng của $(C)$.\nDo đó $M'\\in(C)$, nghĩa là ta có $y_2=f(x_2)=\\dfrac{x_2^2-3x_2+3}{x_2-2}$."
 },
 {
  "id": 6224,
  "type": "multiple_choice",
  "content": "Một công ty điện lực đang có kế hoạch xây dựng một đường dây điện cao áp đi qua khu vực gần một sân bay. Người ta mô phỏng địa hình xây dựng này lên một mặt phẳng tọa độ $Oxy$, đơn vị trên hai trục là kilômét. Đường dây điện cao áp được biểu diễn bởi đường thẳng $d$ có phương trình $3x-4y+k=0$, $k$ là tham số. Khu vực sân bay được xác định bởi đường tròn $(C)$ có phương trình $x^2+y^2-6x+2y-15=0$. Để đảm bảo an toàn cho các chuyến bay, đường dây điện không được chạm vào khu vực biên của sân bay. Điều kiện của $k$ để đảm bảo an toàn cho các chuyến bay là",
  "options": [
   "A. $k&lt;-38$ hoặc $k>12$.",
   "B. $-38&lt;k&lt;12$.",
   "C. $k&lt;-12$ hoặc $k>38$.",
   "D. $-12&lt;k&lt;38$."
  ],
  "correctAnswer": "A",
  "explanation": "Đường tròn $(C):x^2+y^2-6x+2y-15=0$ có tâm $I(3;-1)$, $R=5$.\nĐể đảm bảo an toàn cho các chuyến bay thì đường thẳng $d$ và đường tròn $(C)$ không có điểm chung.\nKhi đó: $d(I;d)>R\\Leftrightarrow\\dfrac{|3\\cdot3-4\\cdot(-1)+k|}{\\sqrt{3^2+(-4)^2}}>5\\Leftrightarrow|13+k|>25\\Leftrightarrow 13+k>25$ hoặc $13+k&lt;-25\\Leftrightarrow k>12$ hoặc $k&lt;-38$."
 },
 {
  "id": 6225,
  "type": "multiple_choice",
  "content": "Cho khối lăng trụ tam giác đều $ABC.A'B'C'$ có chiều cao bằng $2a$ và hai đường thẳng $AB',BC'$ vuông góc với nhau. Thể tích $V$ của khối lăng trụ đã cho là",
  "options": [
   "A. $4a^3\\sqrt{3}$.",
   "B. $\\dfrac{5}{2}a^3$.",
   "C. $2a^3\\sqrt{3}$.",
   "D. $\\dfrac{9}{2}a^3$."
  ],
  "correctAnswer": "A",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"55,200 165,200 165,80 55,80\" fill=\"rgba(37,99,235,.07)\" stroke=\"none\" stroke-width=\"2\"/><polygon points=\"165,200 215,160 215,40 165,80\" fill=\"rgba(37,99,235,.07)\" stroke=\"none\" stroke-width=\"2\"/><polygon points=\"55,80 165,80 215,40 105,40\" fill=\"rgba(217,119,6,.10)\" stroke=\"none\" stroke-width=\"2\"/><line x1=\"55\" y1=\"200\" x2=\"105\" y2=\"160\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"105\" y1=\"160\" x2=\"215\" y2=\"160\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"105\" y1=\"160\" x2=\"105\" y2=\"40\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"55\" y1=\"200\" x2=\"165\" y2=\"200\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"165\" y1=\"200\" x2=\"215\" y2=\"160\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"55\" y1=\"200\" x2=\"55\" y2=\"80\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"165\" y1=\"200\" x2=\"165\" y2=\"80\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"215\" y1=\"160\" x2=\"215\" y2=\"40\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"55\" y1=\"80\" x2=\"165\" y2=\"80\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"165\" y1=\"80\" x2=\"215\" y2=\"40\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"215\" y1=\"40\" x2=\"105\" y2=\"40\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"105\" y1=\"40\" x2=\"55\" y2=\"80\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"55\" y1=\"200\" x2=\"165\" y2=\"80\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"55\" y1=\"200\" x2=\"105\" y2=\"40\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"165\" y1=\"80\" x2=\"105\" y2=\"40\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"165\" y1=\"200\" x2=\"215\" y2=\"40\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><polyline points=\"63.8,190.4 67.7,178.0 58.9,187.6\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><text x=\"7\" y=\"140\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\">AA′ = 2a</text><text x=\"82\" y=\"70\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\">x = 2a√2</text><text x=\"105\" y=\"44\" font-size=\"13\" font-weight=\"600\" fill=\"#d97706\">B′D′ = x√3</text><circle cx=\"55\" cy=\"200\" r=\"3.2\" fill=\"#d97706\"/><text x=\"39\" y=\"215\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><circle cx=\"165\" cy=\"200\" r=\"3.2\" fill=\"#d97706\"/><text x=\"171\" y=\"215\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><circle cx=\"215\" cy=\"160\" r=\"3.2\" fill=\"#d97706\"/><text x=\"222\" y=\"167\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text><circle cx=\"105\" cy=\"160\" r=\"3.2\" fill=\"#d97706\"/><text x=\"88\" y=\"162\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">D</text><circle cx=\"55\" cy=\"80\" r=\"3.2\" fill=\"#d97706\"/><text x=\"36\" y=\"78\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A′</text><circle cx=\"165\" cy=\"80\" r=\"3.2\" fill=\"#d97706\"/><text x=\"171\" y=\"75\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B′</text><circle cx=\"215\" cy=\"40\" r=\"3.2\" fill=\"#d97706\"/><text x=\"222\" y=\"35\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C′</text><circle cx=\"105\" cy=\"40\" r=\"3.2\" fill=\"#d97706\"/><text x=\"98\" y=\"31\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">D′</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Dựng hộp ABCD.A′B′C′D′: BC′ ∥ AD′ nên AB′ ⊥ AD′, AA′ = 2a, cạnh đáy x = 2a√2</div></div>Dựng hình hộp $ABCD.A'B'C'D'$.\nTa có $BC'\\parallel AD'$ và $A'B'C'D'$ là hình thoi.\nGọi $A'B'=x\\Rightarrow B'D'=x\\sqrt{3}$ (vì $A'B'C'$ là tam giác đều).\nVì $BC'\\parallel AD'$ và $AB'\\perp BC'\\Rightarrow AB'\\perp AD'$ và $AB'^2=AA'^2+A'B'^2=x^2+4a^2$.\nVì $\\triangle AA'D'=\\triangle AA'B'\\Rightarrow AB'=AD'=\\sqrt{x^2+4a^2}$.\nTa có: $B'D'^2=AB'^2+AD'^2=2x^2+8a^2=3x^2\\Leftrightarrow x^2=8a^2\\Leftrightarrow x=2a\\sqrt{2}$.\nKhi đó, $S_{\\triangle ABC}=\\dfrac{(2a\\sqrt{2})^2\\sqrt{3}}{4}=2a^2\\sqrt{3}\\Rightarrow V_{ABC.A'B'C'}=2a^2\\sqrt{3}\\cdot2a=4a^3\\sqrt{3}$.<br><b>Cách thuần túy:</b> Gọi cạnh đáy của lăng trụ tam giác đều là $x$; chiều cao $AA'=2a$ và $AA'$ vuông góc với hai mặt đáy.<br>Dựng điểm $D$ sao cho $ABCD$ là hình bình hành và $D'$ là điểm tương ứng ở mặt đáy trên, được hình hộp $ABCD.A'B'C'D'$. Vì $AD$ song song và bằng $BC$ còn $DD'$ song song và bằng $CC'$ nên $AD'$ song song và bằng $BC'$. Giả thiết $AB'\\perp BC'$ do đó cho $AB'\\perp AD'$, tức tam giác $AB'D'$ vuông tại $A$.<br>Mặt trên $A'B'C'D'$ là hình thoi cạnh $x$ có góc tại $A'$ bằng $120^\\circ$ (bù với góc $60^\\circ$ của tam giác đều), nên theo định lí cosin $B'D'^2=x^2+x^2-2x^2\\cos120^\\circ=3x^2$.<br>Mặt khác, tam giác $AA'B'$ vuông tại $A'$ (vì $AA'$ vuông góc với mặt đáy trên) nên $AB'^2=AA'^2+A'B'^2=4a^2+x^2$; tương tự tam giác $AA'D'$ vuông tại $A'$ và $A'D'=x$ nên $AD'^2=4a^2+x^2$. Vì tam giác $AB'D'$ vuông tại $A$, Pythagore cho $B'D'^2=AB'^2+AD'^2=2x^2+8a^2$.<br>So sánh hai biểu thức của $B'D'^2$: $3x^2=2x^2+8a^2$, nên $x^2=8a^2$. Diện tích đáy tam giác đều cạnh $x$ là $\\dfrac{x^2\\sqrt3}{4}=2a^2\\sqrt3$, nhân với chiều cao $2a$ được $V=4a^3\\sqrt3$. Chọn A."
 },
 {
  "id": 6226,
  "type": "multiple_choice",
  "content": "Trong hệ tọa độ $Oxyz$, cho $A(2;3;5)$, $B(-1;1;-7)$ và điểm $M$ thay đổi trên mặt phẳng $(Oxz)$. Giá trị nhỏ nhất của biểu thức $T=MA+MB$ bằng",
  "options": [
   "A. $\\sqrt{157}$.",
   "B. $13$.",
   "C. $17$.",
   "D. $19$."
  ],
  "correctAnswer": "B",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"60,160 300,160 250,205 10,205\" fill=\"rgba(37,99,235,.09)\" stroke=\"#93c5fd\" stroke-width=\"1.8\"/><text x=\"262\" y=\"196\" font-size=\"13\" font-weight=\"700\" fill=\"#475569\">(Oxz)</text><line x1=\"225\" y1=\"95\" x2=\"225\" y2=\"205\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"231.0\" y1=\"122.5\" x2=\"219.0\" y2=\"122.5\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"231.0\" y1=\"177.5\" x2=\"219.0\" y2=\"177.5\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><polyline points=\"225.0,140.0 235.0,140.0 235.0,150.0\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><line x1=\"95\" y1=\"55\" x2=\"168\" y2=\"160\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"168\" y1=\"160\" x2=\"225\" y2=\"95\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"168\" y1=\"160\" x2=\"225\" y2=\"205\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"95\" y1=\"55\" x2=\"225\" y2=\"205\" stroke=\"#93c5fd\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><text x=\"96\" y=\"130\" font-size=\"13\" font-weight=\"600\" fill=\"#d97706\">AC = 13</text><circle cx=\"95\" cy=\"55\" r=\"3.2\" fill=\"#d97706\"/><text x=\"65\" y=\"45\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">A(2;3;5)</text><circle cx=\"225\" cy=\"95\" r=\"3.2\" fill=\"#d97706\"/><text x=\"219\" y=\"85\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">B(−1;1;−7)</text><circle cx=\"225\" cy=\"205\" r=\"3.2\" fill=\"#d97706\"/><text x=\"219\" y=\"225\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">C(−1;−1;−7)</text><circle cx=\"168\" cy=\"160\" r=\"3.2\" fill=\"#d97706\"/><text x=\"162\" y=\"150\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">M</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: C đối xứng B qua (Oxz): MA + MB = MA + MC ≥ AC = 13, M = AC ∩ (Oxz)</div></div>Vì tung độ của hai điểm $A,B$ lần lượt bằng $3$ và $1$ đều dương nên $A,B$ nằm cùng phía đối với mặt phẳng $(Oxz)$.\nĐiểm $C(-1;-1;-7)$ là điểm đối xứng của $B$ qua mặt phẳng $(Oxz)$.\nTa có: $T=MA+MB=MA+MC\\ge AC=\\sqrt{9+16+144}=13$.\nDấu bằng xảy ra khi $M$ là giao điểm của $AC$ với mặt phẳng $(Oxz)$.\nVậy giá trị nhỏ nhất của biểu thức $T=MA+MB$ bằng $13$.<br><b>Cách thuần túy:</b> Hai điểm $A,B$ có tung độ dương nên nằm cùng một phía đối với mặt phẳng $(Oxz)$. Lấy $C$ là điểm đối xứng của $B$ qua mặt phẳng $(Oxz)$; khi đó $C$ có cùng hoành độ và cao độ với $B$ nhưng tung độ đổi dấu, và $(Oxz)$ là mặt phẳng trung trực của đoạn $BC$.<br>Với mọi điểm $M$ thuộc $(Oxz)$, tính đối xứng qua mặt phẳng cho $MB=MC$. Do đó $T=MA+MB=MA+MC\\ge AC$ theo bất đẳng thức tam giác, và dấu bằng xảy ra khi $M$ là giao điểm của đoạn $AC$ với $(Oxz)$ (đoạn này cắt $(Oxz)$ vì $A$ và $C$ nằm khác phía).<br>Độ dài $AC$ tính bằng Pythagore từ các hình chiếu lên ba trục: các hiệu tọa độ là $3$, $4$, $12$ nên $AC=\\sqrt{3^2+4^2+12^2}=\\sqrt{169}=13$. Vậy giá trị nhỏ nhất của $T$ bằng $13$. Chọn B."
 },
 {
  "id": 6227,
  "type": "true_false",
  "content": "Trong một hộp kín có $8$ viên bi màu xanh và $6$ viên bi màu đen, các viên bi có cùng kích thước và khối lượng. Bạn Thảo lấy ngẫu nhiên một viên bi từ trong hộp, không trả lại vào hộp. Sau đó bạn Hanh lấy ngẫu nhiên một trong $13$ viên bi còn lại trong hộp. Gọi $A$ là biến cố “Bạn Thảo lấy được viên bi màu đen”, $B$ là biến cố “Bạn Hanh lấy được viên bi màu xanh” và $C$ là biến cố “Bạn Thảo lấy được viên bi màu đen và bạn Hanh lấy được viên bi màu xanh”.<br>Mỗi phát biểu sau đây là <b>đúng</b> hay <b>sai</b>?",
  "options": [],
  "propositions": [
   "$P(A)=\\dfrac{3}{7}$.",
   "$P(B\\mid A)=\\dfrac{4}{7}$.",
   "$P(C)=\\dfrac{24}{91}$."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false",
   "2": "true"
  },
  "explanation": "Ta có: $n(\\Omega)=14$, $n(A)=6\\Rightarrow P(A)=\\dfrac{6}{14}=\\dfrac{3}{7}$.\nBạn Thảo lấy được viên bi màu đen và không trả lại vào hộp nên số viên bi còn lại trong hộp là $8$ viên bi màu xanh và $5$ viên bi màu đen.\nDo đó xác suất để bạn Hanh lấy được viên bi màu xanh là $\\dfrac{8}{13}$.\nVậy $P(B\\mid A)=\\dfrac{8}{13}$.\nTa có $C=AB$.\nÁp dụng công thức nhân xác suất, ta có: $P(C)=P(AB)=P(A)\\cdot P(B\\mid A)=\\dfrac{3}{7}\\cdot\\dfrac{8}{13}=\\dfrac{24}{91}$."
 },
 {
  "id": 6228,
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
  "explanation": "Chu kỳ của hàm số lượng giác trên là $T=\\dfrac{2\\pi}{\\dfrac{\\pi}{180}}=360$.\nHàm số lượng giác $y=3\\sin\\left[\\dfrac{\\pi}{180}(t-60)\\right]+15$ đạt giá trị lớn nhất khi $\\sin\\left[\\dfrac{\\pi}{180}(t-60)\\right]=1\\Leftrightarrow\\dfrac{\\pi}{180}(t-60)=\\dfrac{\\pi}{2}+k2\\pi\\Leftrightarrow t=360k+150$.\nMà $0&lt;t\\le365$ nên $k=0$, khi đó $t=150$.\nGiải phương trình lượng giác $3\\sin\\left[\\dfrac{\\pi}{180}(t-60)\\right]+15=15\\Leftrightarrow\\sin\\left[\\dfrac{\\pi}{180}(t-60)\\right]=0\\Leftrightarrow\\dfrac{\\pi}{180}(t-60)=k\\pi\\Leftrightarrow t=180k+60$.\nMà $0&lt;t\\le365$ nên lần đầu tiên ứng với $k=0$, khi đó $t=60$."
 },
 {
  "id": 6229,
  "type": "fill_blank",
  "content": "<i>Điền số nguyên dương thích hợp vào mỗi chỗ trống:</i><br>Một xưởng in có $10$ máy in và trung bình mỗi máy in của xưởng in được $3\\,600$ tờ quảng cáo trong một giờ. Biết rằng chi phí hao mòn cho mỗi lần khởi động một máy là $50$ nghìn đồng (mỗi máy in chỉ khởi động một lần cho đến khi hoàn thành đơn hàng) và chi phí để $x$ máy in hoạt động trong một giờ là $60x+100$ nghìn đồng.<br>Với đơn đặt hàng in $45\\,000$ tờ quảng cáo, để chi phí xưởng bỏ ra là thấp nhất thì số lượng máy in xưởng nên sử dụng là ________ máy và chi phí xưởng phải bỏ ra là ________ nghìn đồng.",
  "correctAnswer": "5; 1250",
  "explanation": "Gọi $x$ là số máy in xưởng nên sử dụng cho đơn đặt hàng in $45\\,000$ tờ quảng cáo ($x\\in\\mathbb{N}$, $0&lt;x\\le10$).\nTổng chi phí xưởng phải bỏ ra khi sử dụng $x$ máy in cho đơn hàng này là $f(x)=50x+\\dfrac{45000}{3600x}(60x+100)=50x+\\dfrac{1250}{x}+750$.\nTa có $f'(x)=50-\\dfrac{1250}{x^2}=0\\Leftrightarrow x=5$ hoặc $x=-5&lt;0$ (loại).\nLập bảng biến thiên của hàm số $f(x)$ trên nửa khoảng $(0;10]$, ta thấy hàm số đạt giá trị nhỏ nhất tại $x=5$ và giá trị nhỏ nhất của hàm số khi đó là $f(5)=1\\,250$."
 },
 {
  "id": 6230,
  "type": "fill_blank",
  "content": "<i>Điền số nguyên thích hợp vào mỗi chỗ trống.</i><br>Cho hai hàm số $f(x)=\\dfrac{4^x}{4^x+2}$ và $g(x)=e^x-ex$.<br>a) Giá trị nhỏ nhất của hàm số $g(x)$ trên $\\mathbb{R}$ bằng ________.<br>b) Gọi $a,b$ là các số thực thỏa mãn $e^{a+b}\\le e(a+b)$. Khi đó, giá trị của biểu thức $2025f(a+b)$ bằng ________.",
  "correctAnswer": "0; 1350",
  "explanation": "Xét hàm số $g(x)=e^x-ex$ trên $\\mathbb{R}$.\nTa có $g'(x)=e^x-e=0\\Leftrightarrow x=1$.\nTừ bảng biến thiên của hàm số $g(x)$, ta thấy $g(x)\\ge g(1)=0$, $\\forall x\\in\\mathbb{R}$.\nDo đó $e^x\\ge ex$, $\\forall x\\in\\mathbb{R}$.\nBất đẳng thức $e^{a+b}\\le e(a+b)$ xảy ra khi và chỉ khi $a+b=1$.\nKhi đó, $2025f(a+b)=2025f(1)=1\\,350$."
 },
 {
  "id": 6231,
  "type": "fill_blank",
  "content": "Điền số nguyên thích hợp vào chỗ trống.<br>Cho $(2\\sin a-3\\sin b)^2=1$ và $(2\\cos a+3\\cos b)^2=5$. Biết rằng $\\cos(a+b)=-\\dfrac{m}{n}$ trong đó $\\dfrac{m}{n}$ là phân số tối giản và $m,\\ n$ là các số nguyên. Giá trị của biểu thức $n^2-m^2$ bằng ________.",
  "correctAnswer": "95",
  "explanation": "$(2\\sin a-3\\sin b)^2=1 \\Leftrightarrow 4\\sin^2 a+9\\sin^2 b-12\\sin a\\sin b=1$ (1).\n$(2\\cos a+3\\cos b)^2=5 \\Leftrightarrow 4\\cos^2 a+9\\cos^2 b+12\\cos a\\cos b=5$ (2).\nCộng vế tương ứng (1) và (2) suy ra $4(\\sin^2 a+\\cos^2 a)+9(\\sin^2 b+\\cos^2 b)+12(\\cos a\\cos b-\\sin a\\sin b)=6$, tức là $4+9+12\\cos(a+b)=6$.\nDo đó $\\cos(a+b)=-\\dfrac{7}{12}$, nên $m=7,\\ n=12$ và $n^2-m^2=95$."
 },
 {
  "id": 6232,
  "type": "fill_blank",
  "content": "Điền số tự nhiên thích hợp vào chỗ trống:<br>Gọi $S$ là tập hợp tất cả các số nguyên tố có ba chữ số, có dạng $\\overline{abc}$ thỏa mãn các chữ số $a,\\ b,\\ c$ theo thứ tự lập thành một cấp số nhân. Tổng các phần tử của $S$ bằng ________.",
  "correctAnswer": "560",
  "explanation": "Với $q$ là công bội của cấp số nhân, ta có $b=aq,\\ c=aq^2$ là các số tự nhiên nhỏ hơn $10$ và $c$ là số lẻ (do số nguyên tố có ba chữ số phải là số lẻ).\nNếu $q=1$ thì $a=b=c$ và $\\overline{abc}$ chia hết cho $3$, nên nó không là số nguyên tố.\nDo đó $q\\ne 1$.\nTừ những điều kiện trên (kể cả khi công bội là phân số, chẳng hạn $4,6,9$ với $q=\\dfrac{3}{2}$) ta có $\\overline{abc}\\in\\{139;\\ 421;\\ 469;\\ 931\\}$.\nVì $469=7\\cdot 67$ và $931$ chia hết cho $19$ nên chúng không phải là số nguyên tố.\nVậy $S=\\{139;\\ 421\\}$ và tổng các phần tử của $S$ là $560$."
 },
 {
  "id": 6233,
  "type": "true_false",
  "content": "Trong không gian tọa độ $Oxyz$, cho điểm $K(0;0;-2)$ và mặt cầu $(S)$ có phương trình là $(x-2)^2+(y-2)^2+(z+1)^2=100$. Cho hai điểm $A,B$ thay đổi trên mặt cầu $(S)$ nhưng luôn thỏa mãn điều kiện $AB=16$.<br><i>Xét tính đúng sai của các khẳng định sau:</i>",
  "options": [],
  "propositions": [
   "$KA^2-KB^2=2\\overrightarrow{KI}\\cdot\\overrightarrow{BA}$ với $I$ là tâm mặt cầu $(S)$.",
   "Giá trị nhỏ nhất của biểu thức $KA^2-KB^2$ là $-96$."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "true"
  },
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><circle cx=\"175\" cy=\"110\" r=\"88\" fill=\"rgba(37,99,235,.07)\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><ellipse cx=\"175\" cy=\"110\" rx=\"88\" ry=\"25\" fill=\"none\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><line x1=\"120\" y1=\"45\" x2=\"245\" y2=\"150\" stroke=\"#d97706\" stroke-width=\"3\" stroke-linecap=\"round\"/><text x=\"164\" y=\"85\" font-size=\"13\" font-weight=\"600\" fill=\"#d97706\">AB = 16</text><line x1=\"70\" y1=\"190\" x2=\"175\" y2=\"110\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><polygon points=\"175,110 158,112 164,124\" fill=\"#d97706\" stroke=\"none\" stroke-width=\"2\"/><text x=\"80\" y=\"154\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\">KI = 3</text><line x1=\"175\" y1=\"110\" x2=\"120\" y2=\"45\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"175\" y1=\"110\" x2=\"245\" y2=\"150\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"70\" y1=\"190\" x2=\"120\" y2=\"45\" stroke=\"#1e3a8a\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"70\" y1=\"190\" x2=\"245\" y2=\"150\" stroke=\"#1e3a8a\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><text x=\"118\" y=\"205\" font-size=\"13\" font-weight=\"600\" fill=\"#d97706\">φ = 180° khi min = −96</text><circle cx=\"175\" cy=\"110\" r=\"3.2\" fill=\"#d97706\"/><text x=\"145\" y=\"96\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">I(2;2;−1)</text><circle cx=\"70\" cy=\"190\" r=\"3.2\" fill=\"#d97706\"/><text x=\"12\" y=\"208\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">K(0;0;−2)</text><circle cx=\"120\" cy=\"45\" r=\"3.2\" fill=\"#d97706\"/><text x=\"104\" y=\"41\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">A</text><circle cx=\"245\" cy=\"150\" r=\"3.2\" fill=\"#d97706\"/><text x=\"252\" y=\"158\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">B</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: Cầu tâm I(2;2;−1) R = 10, dây AB = 16, KI = 3, min khi φ = 180°</div></div>a) Đúng vì mặt cầu $(S)$ có tâm $I(2;2;-1)$.\nTa có $KA^2-KB^2=(\\overrightarrow{KA})^2-(\\overrightarrow{KB})^2=(\\overrightarrow{KI}+\\overrightarrow{IA})^2-(\\overrightarrow{KI}+\\overrightarrow{IB})^2=2\\overrightarrow{KI}\\cdot(\\overrightarrow{IA}-\\overrightarrow{IB})=2\\overrightarrow{KI}\\cdot\\overrightarrow{BA}=2\\cdot KI\\cdot BA\\cdot\\cos\\varphi$, với $\\varphi=(\\overrightarrow{KI},\\overrightarrow{BA})$.\nb) Đúng vì biểu thức $KA^2-KB^2$ đạt giá trị nhỏ nhất khi $\\varphi=180^\\circ$.\nVậy $\\min(KA^2-KB^2)=2\\cdot3\\cdot16\\cdot\\cos180^\\circ=-96$.<br><b>Cách thuần túy:</b> Mặt cầu $(S)$ có tâm $I(2;2;-1)$ và bán kính $R=10$; độ dài $KI$ tính bằng Pythagore từ các hình chiếu lên ba trục là $\\sqrt{2^2+2^2+1^2}=3$.<br>a) Gọi $M$ là trung điểm của $AB$ (nên $MA=MB=8$) và $H$ là hình chiếu vuông góc của $K$ lên đường thẳng $AB$. Vì $IA=IB$ nên hình chiếu vuông góc của $I$ lên $AB$ cũng là $M$. Theo Pythagore, $KA^2=KH^2+HA^2$ và $KB^2=KH^2+HB^2$, nên $KA^2-KB^2=HA^2-HB^2$. Đặt $t$ là độ dài có dấu của $MH$ theo chiều từ $B$ tới $A$; khi đó $HA^2=(8-t)^2$ và $HB^2=(8+t)^2$, nên $KA^2-KB^2=(8-t)^2-(8+t)^2=-32t$.<br>Mặt khác, hình chiếu có dấu của đoạn $KI$ lên hướng $BA$ bằng $-t$, vì $K$ chiếu thành $H$, $I$ chiếu thành $M$ và đoạn từ $H$ tới $M$ có độ dài có dấu $-t$ theo chiều $BA$. Theo định nghĩa hình học của tích vô hướng, $\\overrightarrow{KI}\\cdot\\overrightarrow{BA}=BA\\cdot(-t)=-16t$, nên $2\\overrightarrow{KI}\\cdot\\overrightarrow{BA}=-32t=KA^2-KB^2$. Phát biểu a) đúng.<br>b) Từ a), $KA^2-KB^2=2\\cdot BA$ nhân với hình chiếu có dấu của $KI$ lên hướng $BA$, mà hình chiếu này không nhỏ hơn $-KI=-3$. Do đó $KA^2-KB^2\\ge2\\cdot16\\cdot(-3)=-96$.<br>Dấu bằng đạt được thật: lấy điểm $M$ cách $I$ một khoảng $6$ trong mặt phẳng qua $I$ vuông góc với $KI$, và dựng qua $M$ đường thẳng song song với $KI$; đường thẳng này cắt mặt cầu tại hai điểm cách $M$ một khoảng $\\sqrt{10^2-6^2}=8$, gọi chúng là $A,B$ với chiều $BA$ ngược chiều $KI$. Khi đó $AB=16$ và hình chiếu của $KI$ lên hướng $BA$ bằng $-3$, nên $KA^2-KB^2=-96$. Vậy giá trị nhỏ nhất bằng $-96$. Phát biểu b) đúng."
 },
 {
  "id": 6234,
  "type": "fill_blank",
  "content": "Điền số tự nhiên thích hợp vào chỗ trống.<br>Một khách sạn ở Hà Nội đang cần thiết kế một tấm kính nghệ thuật để trang trí cho sảnh chính. Họ muốn lắp đặt tấm kính này trên một bức tường hình chữ nhật có chiều rộng $18$ mét và chiều cao $9$ mét. Phần thiết kế chính là một tấm kính mờ (phần tô đậm trong hình) được đặt ở giữa bức tường, với phần đáy rộng $6$ mét và phần trên là một phần của đường parabol có đỉnh $I$ là trung điểm của cạnh $AB$ và đi qua hai điểm $C,D$.<br><img src='file/vlcma001-cau34.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Kinh phí làm tấm kính này là $1,5$ (triệu đồng/$\\text{m}^2$). Số tiền khách sạn cần phải trả để làm tấm kính nghệ thuật trên là ________ (triệu đồng).",
  "correctAnswer": "78",
  "explanation": "Gọi $O$ là trung điểm cạnh $MN$ và trùng với gốc tọa độ, suy ra $M(-3;0),\\ N(3;0)$.\nPhương trình parabol đỉnh $I(0;9)$ và đi qua hai điểm $D(-9;0),\\ C(9;0)$ là $(P):y=-\\dfrac{1}{9}x^2+9$.\nDiện tích giới hạn bởi $(P):y=-\\dfrac{1}{9}x^2+9$;\n$y=0$; $x=-3$; $x=3$ là $S=\\int_{-3}^{3}\\left|-\\dfrac{1}{9}x^2+9\\right|dx=52\\ (\\text{m}^2)$.\nVậy kinh phí để làm tấm kính đó là $52\\cdot1,5=78$ (triệu đồng)."
 },
 {
  "id": 6235,
  "type": "fill_blank",
  "content": "Điền số thập phân thích hợp vào chỗ trống, dùng dấu phẩy phân cách giữa phần nguyên và phần thập phân.<br>Một chiếc đèn có mặt cắt ngang là một phần của một parabol có đỉnh $O$ và tiêu điểm $S$ như hình dưới đây. Biết $AB=30\\text{ cm}$ và chiều sâu $h=20\\text{ cm}$ ($h$ bằng khoảng cách từ đỉnh đèn $O$ đến $AB$). Bóng đèn nằm ở tiêu điểm $S$. Khoảng cách từ vị trí đặt bóng đèn đến đỉnh đèn bằng ________ $\\text{cm}$. (<i>Kết quả làm tròn đến hàng phần mười</i>)<br><img src='file/vlcma001-cau35.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'>",
  "correctAnswer": "2,8",
  "explanation": "Gắn hình parabol vào hệ trục tọa độ $Oxy$ sao cho $O$ là gốc, trục $Ox$ qua $S$, trục $Oy$ vuông góc với $Ox$ sao cho $A$ có tung độ dương;\ndựa vào giả thiết bài toán ta có tọa độ điểm $A(20;15)$.\nParabol $(P):y^2=2px$ (với $p>0$) đi qua điểm $A$ nên $15^2=2p\\cdot20 \\Leftrightarrow p=\\dfrac{45}{8}$ (thỏa mãn điều kiện).\nTọa độ tiêu điểm $S\\left(\\dfrac{45}{16};0\\right)$.\nKhoảng cách từ vị trí đặt bóng đèn $S$ đến đỉnh đèn $O$ là $\\dfrac{45}{16}\\approx2,8$ (cm)."
 },
 {
  "id": 6236,
  "type": "true_false",
  "content": "Cho lăng trụ $ABC.A'B'C'$ có đáy $ABC$ là tam giác vuông tại $B$, $AB=2$ cm, $BC=6$ cm. Hình chiếu vuông góc của điểm $A'$ trên mặt phẳng $(ABC)$ là điểm $H$ thuộc đoạn $AC$ sao cho $AH=\\dfrac{1}{3}AC$. Mặt phẳng $(ABB'A')$ tạo với đáy một góc $45^\\circ$.<br><i>Xét tính đúng sai cho các khẳng định sau:</i>",
  "options": [],
  "propositions": [
   "Chiều cao của lăng trụ $ABC.A'B'C'$ bằng $2$ cm.",
   "Khoảng cách từ điểm $C$ đến mặt phẳng $(ABB'A')$ bằng $6$ cm.",
   "Thể tích khối tứ diện $ACC'B'$ bằng $4\\text{ cm}^3$."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false",
   "2": "true"
  },
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"60,200 170,200 205,95 95,95\" fill=\"rgba(217,119,6,.10)\" stroke=\"none\" stroke-width=\"2\"/><polygon points=\"170,200 255,130 290,25 205,95\" fill=\"rgba(37,99,235,.07)\" stroke=\"none\" stroke-width=\"2\"/><line x1=\"60\" y1=\"200\" x2=\"255\" y2=\"130\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"60\" y1=\"200\" x2=\"170\" y2=\"200\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"170\" y1=\"200\" x2=\"255\" y2=\"130\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"60\" y1=\"200\" x2=\"95\" y2=\"95\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"170\" y1=\"200\" x2=\"205\" y2=\"95\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"255\" y1=\"130\" x2=\"290\" y2=\"25\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"95\" y1=\"95\" x2=\"205\" y2=\"95\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"205\" y1=\"95\" x2=\"290\" y2=\"25\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"290\" y1=\"25\" x2=\"95\" y2=\"95\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><polyline points=\"158.0,200.0 167.3,192.4 179.3,192.4\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><line x1=\"125\" y1=\"177\" x2=\"125\" y2=\"200\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><polyline points=\"125.0,190.0 135.0,190.0 135.0,200.0\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><line x1=\"95\" y1=\"95\" x2=\"125\" y2=\"177\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><polyline points=\"121.6,167.6 121.6,177.6 125.0,187.0\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><line x1=\"95\" y1=\"95\" x2=\"125\" y2=\"200\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"73.89325935046965\" y1=\"188.38202493458573\" x2=\"78.10674064953035\" y2=\"199.61797506541427\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"106.60263340389898\" y1=\"176.8079002116969\" x2=\"110.39736659610102\" y2=\"188.1920997883031\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"95\" y=\"220\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\">AB = 2</text><text x=\"220\" y=\"169\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\">BC = 6</text><text x=\"73\" y=\"186\" font-size=\"13\" font-weight=\"600\" fill=\"#d97706\">HE = 2</text><text x=\"54\" y=\"136\" font-size=\"13\" font-weight=\"600\" fill=\"#d97706\">A′H = 2</text><text x=\"135\" y=\"192\" font-size=\"13\" font-weight=\"700\" fill=\"#d97706\">45°</text><circle cx=\"60\" cy=\"200\" r=\"3.2\" fill=\"#d97706\"/><text x=\"44\" y=\"214\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><circle cx=\"170\" cy=\"200\" r=\"3.2\" fill=\"#d97706\"/><text x=\"176\" y=\"215\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><circle cx=\"255\" cy=\"130\" r=\"3.2\" fill=\"#d97706\"/><text x=\"262\" y=\"137\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text><circle cx=\"125\" cy=\"177\" r=\"3.2\" fill=\"#d97706\"/><text x=\"121\" y=\"168\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">H</text><circle cx=\"125\" cy=\"200\" r=\"3.2\" fill=\"#d97706\"/><text x=\"121\" y=\"218\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">E</text><circle cx=\"95\" cy=\"95\" r=\"3.2\" fill=\"#d97706\"/><text x=\"76\" y=\"92\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A′</text><circle cx=\"205\" cy=\"95\" r=\"3.2\" fill=\"#d97706\"/><text x=\"211\" y=\"90\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B′</text><circle cx=\"290\" cy=\"25\" r=\"3.2\" fill=\"#d97706\"/><text x=\"297\" y=\"21\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C′</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: H trên AC (AH = AC/3), HE ⊥ AB, góc A′EH = 45°, HE = A′H = 2 cm</div></div>a) Đúng vì kẻ $HE$ vuông góc với $AB$ thì góc giữa mặt phẳng $(ABB'A')$ và đáy là $\\widehat{A'EH}=45^\\circ$.\nVà $HE=\\dfrac{BC}{3}=2$ cm.\nDo đó $A'H=HE\\cdot\\tan45^\\circ=2$ cm, tức chiều cao của lăng trụ bằng $2$ cm.\nb) Sai vì $d(C,(ABB'A'))=3d(H,(ABB'A'))=3\\sqrt{2}$ cm $\\ne 6$ cm (không phải $CB=6$ cm).\nc) Đúng vì $V_{ACC'B'}=\\dfrac{1}{3}V_{ABC.A'B'C'}=\\dfrac{1}{3}\\cdot\\left(\\dfrac{1}{2}\\cdot2\\cdot6\\right)\\cdot2=4\\text{ cm}^3$.<br><b>Cách thuần túy:</b> Kẻ $HE\\perp AB$ tại $E$. Vì $HE$ và $BC$ cùng vuông góc với $AB$ nên $HE\\parallel BC$; hai tam giác $AHE$ và $ACB$ đồng dạng với tỉ số $\\dfrac{AH}{AC}=\\dfrac13$, nên $HE=\\dfrac{BC}{3}=2$ cm.<br>a) Vì $A'H\\perp(ABC)$ nên $A'H\\perp AB$; cùng với $HE\\perp AB$ suy ra $AB\\perp(A'HE)$, do đó $A'E\\perp AB$. Vậy góc giữa mặt phẳng $(ABB'A')$ và đáy là góc giữa hai đường thẳng $A'E$ và $HE$ cùng vuông góc với giao tuyến $AB$ tại $E$, tức $\\widehat{A'EH}=45^\\circ$. Tam giác $A'HE$ vuông tại $H$ nên $A'H=HE\\tan45^\\circ=2$ cm. Đây là khoảng cách từ $A'$ tới mặt đáy, tức chiều cao của lăng trụ. Phát biểu a) đúng.<br>b) Trong tam giác vuông cân $A'HE$, kẻ $HK\\perp A'E$ tại $K$. Vì $AB\\perp(A'HE)$ nên $AB\\perp HK$; cùng với $HK\\perp A'E$ suy ra $HK\\perp(ABB'A')$, tức $HK$ là khoảng cách từ $H$ tới mặt phẳng $(ABB'A')$. Ta có $A'E=2\\sqrt2$ cm và $HK=\\dfrac{HE\\cdot A'H}{A'E}=\\dfrac{2\\cdot2}{2\\sqrt2}=\\sqrt2$ cm. Đường thẳng $CA$ gặp mặt phẳng $(ABB'A')$ tại $A$ và $\\dfrac{CA}{HA}=3$, nên khoảng cách từ $C$ tới mặt phẳng này gấp $3$ lần khoảng cách từ $H$, bằng $3\\sqrt2$ cm, khác $6$ cm. Phát biểu b) sai.<br>c) Thể tích lăng trụ bằng diện tích đáy nhân chiều cao: $V_{ABC.A'B'C'}=\\left(\\dfrac12\\cdot2\\cdot6\\right)\\cdot2=12\\text{ cm}^3$. Mặt phẳng $(B'AC)$ chia lăng trụ thành tứ diện $B'ABC$ và khối chóp tứ giác $B'.ACC'A'$ có đáy là mặt bên $ACC'A'$. Tứ diện $B'ABC$ có đáy $ABC$ và chiều cao bằng chiều cao lăng trụ nên thể tích của nó bằng $\\dfrac13$ thể tích lăng trụ; phần còn lại chiếm $\\dfrac23$. Đường chéo $AC'$ chia hình bình hành $ACC'A'$ thành hai tam giác bằng nhau $ACC'$ và $AA'C'$, nên tứ diện $ACC'B'$ chiếm một nửa khối chóp tứ giác đó, tức $\\dfrac13$ thể tích lăng trụ. Vậy $V_{ACC'B'}=\\dfrac13\\cdot12=4\\text{ cm}^3$. Phát biểu c) đúng."
 },
 {
  "id": 6237,
  "type": "multiple_choice",
  "content": "Trong cuộc thi “Trạng Nguyên Tiếng Việt” ở trường, Minh và một bạn khác đã được lọt vào vòng thi “Xâu chuỗi”. Luật chơi như sau: Hai người chơi giành điểm bằng cách sắp xếp các chuỗi từ thành câu có nghĩa đúng như đáp án. Có $5$ câu hỏi, tương ứng với $5$ chuỗi từ. Người chơi giành quyền trả lời bằng cách bấm chuông. Khi có người trả lời đúng $3$ câu hỏi thì vòng thi sẽ dừng lại và đó là người chiến thắng. Biết rằng xác suất Minh giành điểm ở mỗi câu là $0,4$ và câu nào cũng có bạn giành điểm. Xác suất để Minh giành chiến thắng là",
  "options": [
   "A. $0,24064$.",
   "B. $0,4096$.",
   "C. $0,31744$.",
   "D. $0,12544$."
  ],
  "correctAnswer": "C",
  "explanation": "Gọi $A$ là biến cố: “Minh giành chiến thắng”.\nTa xét các trường hợp sau của $A$.\nTrường hợp 1: Vòng thi đến câu thứ $3$, Minh trả lời đúng cả $3$ câu.\nXác suất thắng trong trường hợp này là $P_1=0,4^3=0,064$.\nTrường hợp 2: Vòng thi đến câu thứ $4$, Minh không trả lời được một trong $3$ câu số $1,2,3$ và trả lời được câu thứ $4$.\nXác suất thắng trong trường hợp này là $P_2=C_3^1\\cdot0,4^3\\cdot0,6=0,1152$.\nTrường hợp 3: Vòng thi đến câu thứ $5$, Minh không trả lời được $2$ câu và trả lời được câu thứ $5$.\nXác suất thắng trong trường hợp này là $P_3=C_4^2\\cdot0,4^3\\cdot0,6^2=0,13824$.\nVậy xác suất để Minh thắng chung cuộc là $P(A)=0,064+0,1152+0,13824=0,31744$."
 },
 {
  "id": 6238,
  "type": "multiple_choice",
  "content": "Có bao nhiêu số nguyên $a\\in(-2025;2025)$ để phương trình $\\dfrac{1}{\\log_3(x+8)}+\\dfrac{1}{7^x-1}=x+a$ có hai nghiệm phân biệt?",
  "options": [
   "A. $2019$.",
   "B. $2031$.",
   "C. $2032$.",
   "D. $2018$."
  ],
  "correctAnswer": "D",
  "explanation": "Điều kiện xác định: $\\begin{cases}x+8>0\\\\\\log_3(x+8)\\ne0\\\\7^x-1\\ne0\\end{cases} \\Leftrightarrow \\begin{cases}x>-8\\\\x\\ne-7\\\\x\\ne0\\end{cases}$, suy ra $D=(-8;-7)\\cup(-7;0)\\cup(0;+\\infty)$.\nPhương trình đã cho tương đương với $a=\\dfrac{1}{\\log_3(x+8)}+\\dfrac{1}{7^x-1}-x$ (*).\nXét hàm số $f(x)=\\dfrac{1}{\\log_3(x+8)}+\\dfrac{1}{7^x-1}-x$.\nTa có $f'(x)=\\dfrac{-1}{(x+8)\\ln3\\cdot\\log_3^2(x+8)}-\\dfrac{7^x\\ln7}{(7^x-1)^2}-1&lt;0$ với mọi $x\\in D$, nên $f$ nghịch biến trên từng khoảng xác định.\nTrên $(-8;-7)$, $f$ giảm từ $\\lim_{x\\to(-8)^+}f(x)\\approx6,9999998$ xuống $-\\infty$;\ntrên mỗi khoảng $(-7;0)$ và $(0;+\\infty)$, $f$ giảm từ $+\\infty$ xuống $-\\infty$.\nDo đó phương trình (*) có hai nghiệm phân biệt khi $a\\ge\\lim_{x\\to(-8)^+}f(x)\\approx6,9999998$.\nMà $a\\in\\mathbb{Z}$ và $a\\in(-2025;2025)$ nên $a\\in\\{7;8;9;10;11;\\ldots;2023;2024\\}$.\nVậy có $2018$ giá trị của $a$ thỏa mãn bài toán."
 },
 {
  "id": 6239,
  "type": "fill_blank",
  "content": "Điền số thập phân thích hợp vào chỗ trống, dùng dấu phẩy ngăn cách giữa phần nguyên và phần thập phân.<br>Trong một nghiên cứu về sinh đôi tại một bệnh viện lớn, các nhà khoa học ghi nhận hai dạng sinh đôi: sinh đôi cùng trứng có xác suất $100\\%$ cùng giới tính và sinh đôi khác trứng có xác suất $50\\%$ cùng giới tính. Thống kê cho thấy trong tất cả các cặp sinh đôi có $36\\%$ là cặp sinh đôi một trai một gái. Chọn ngẫu nhiên một cặp sinh đôi và thấy rằng họ cùng giới tính. Xác suất để cặp sinh đôi cùng trứng là ________.",
  "correctAnswer": "0,4375",
  "explanation": "Kí hiệu $B_1$: “Cặp sinh đôi là cùng trứng”; $B_2$: “Cặp sinh đôi là khác trứng”; $A$: “Cặp sinh đôi cùng giới tính”.\nTheo giả thiết $P(A)=1-0,36=0,64$.\nTa có $P(A|B_1)=1,\\ P(A|B_2)=\\dfrac{1}{2}$.\nĐặt $P(B_1)=x,\\ P(B_2)=1-x$.\nTheo công thức xác suất toàn phần ta có $P(A)=P(B_1)P(A|B_1)+P(B_2)P(A|B_2) \\Leftrightarrow 0,64=x+\\dfrac{1-x}{2} \\Rightarrow x=0,28$.\nTheo công thức Bayes, ta có $P(B_1|A)=\\dfrac{P(B_1)P(A|B_1)}{P(A)}=\\dfrac{0,28}{0,64}=0,4375$."
 },
 {
  "id": 6240,
  "type": "multiple_choice",
  "content": "Một hình sao đơn $n$ cánh được vẽ thành công theo cách sau đây:<br>• Chia đường tròn thành $n$ phần bằng nhau bởi các điểm đánh số liên tiếp $A_1,A_2,\\ldots,A_n$.<br>• Nối liên tiếp theo chiều kim đồng hồ, bắt đầu từ $A_1$, mỗi lần đi tiếp đúng $k$ cung ($k>1$) cho đến khi nào gặp lại được $A_1$ (chẳng hạn với $k=2$ thì ta nối $A_1A_3,A_3A_5,A_5A_7,\\ldots$ và cứ tiếp tục như vậy) mà tất cả các điểm chia $A_1,A_2,\\ldots,A_n$ đều đã được đi qua.<br>Chẳng hạn, ở hình dưới (từ trái sang phải) là ba trường hợp:<br>$n=5,k=2$, hình sao đơn $5$ cánh được vẽ thành công;<br>$n=8,k=3$, hình sao đơn $8$ cánh được vẽ thành công;<br>nhưng $n=8,k=2$ thì không có hình sao $8$ cánh được vẽ thành công vì lúc quay lại được $A_1$, vẫn còn các đỉnh $A_2,A_4,A_6,A_8$ chưa được nối.<br><img src='file/vlcma001-cau40.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Nếu dùng các đỉnh của một đa giác đều $20$ cạnh cho trước nội tiếp một đường tròn thì có tất cả bao nhiêu hình sao đơn $20$ cánh được vẽ thành công?<br>(<i>Hai hình sao đơn được vẽ theo các cách khác nhau nhưng ra cùng một hình dạng thì chỉ được tính một lần</i>).",
  "options": [
   "A. $3$.",
   "B. $7$.",
   "C. $5$.",
   "D. $6$."
  ],
  "correctAnswer": "A",
  "explanation": "Đáp án $3$ là số những giá trị $k$ không vượt quá $\\left\\lfloor\\dfrac{n}{2}\\right\\rfloor=10$ mà $(k,n)=1$ (với $k>1$).\nTa vẽ thành công $3$ hình sao với những giá trị $k$ thuộc tập hợp $\\{3;\\ 7;\\ 9\\}$."
 }
];
