// Câu hỏi của đề tsa_toan_17
(window.allExamsData = window.allExamsData || {})["tsa_toan_17"] = [
 {
  "id": 1,
  "type": "drag_drop",
  "content": "Trong không gian $Oxyz$, cho $A(1;-3;4)$, $B(-2;-5;-7)$, $C(6;-3;-1)$. Phương trình đường trung tuyến $AM$ của tam giác $ABC$ là [1].",
  "choices": [
   "$\\begin{cases}x=1+3t\\\\y=-3+4t\\\\z=4-t\\end{cases}$",
   "$\\begin{cases}x=1-3t\\\\y=-3-2t\\\\z=4-11t\\end{cases}$",
   "$\\begin{cases}x=1+t\\\\y=-1-3t\\\\z=-8-4t\\end{cases}$",
   "$\\begin{cases}x=1+t\\\\y=-3-t\\\\z=4-8t\\end{cases}$"
  ],
  "correctAnswer": [
   "$\\begin{cases}x=1+t\\\\y=-3-t\\\\z=4-8t\\end{cases}$"
  ],
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><line x1=\"160\" y1=\"45\" x2=\"65\" y2=\"195\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"160\" y1=\"45\" x2=\"260\" y2=\"195\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"65\" y1=\"195\" x2=\"260\" y2=\"195\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"160\" y1=\"45\" x2=\"162\" y2=\"195\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"6 4\"/><circle cx=\"160\" cy=\"45\" r=\"3.2\" fill=\"#d97706\"/><text x=\"156\" y=\"37\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><circle cx=\"65\" cy=\"195\" r=\"3.2\" fill=\"#d97706\"/><text x=\"47\" y=\"211\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><circle cx=\"260\" cy=\"195\" r=\"3.2\" fill=\"#d97706\"/><text x=\"268\" y=\"211\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text><circle cx=\"162\" cy=\"195\" r=\"3.2\" fill=\"#d97706\"/><text x=\"158\" y=\"215\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">M</text></svg></div>$M$ là trung điểm của $BC$ nên $M\\left(\\dfrac{-2+6}{2};\\dfrac{-5-3}{2};\\dfrac{-7-1}{2}\\right)=(2;-4;-4)$.\nVectơ chỉ phương của trung tuyến $AM$ là $\\overrightarrow{AM}=(1;-1;-8)$. Đường thẳng qua $A(1;-3;4)$ có phương trình tham số $\\begin{cases}x=1+t\\\\y=-3-t\\\\z=4-8t\\end{cases}$.\nKéo vào ô [1] phương trình $\\begin{cases}x=1+t\\\\y=-3-t\\\\z=4-8t\\end{cases}$."
 },
 {
  "id": 2,
  "content": "Trong không gian $Oxyz$, cho mặt phẳng $(P):x+2y-2z+3=0$ và đường thẳng $\\Delta:\\dfrac{x-1}{2}=\\dfrac{y+3}{-2}=\\dfrac{z+1}{1}$. Cô-sin của góc tạo bởi đường thẳng $\\Delta$ và mặt phẳng $(P)$ là",
  "explanation": "Mặt phẳng $(P)$ có vectơ pháp tuyến $\\vec n=(1;2;-2)$, đường thẳng $\\Delta$ có vectơ chỉ phương $\\vec u=(2;-2;1)$; $|\\vec n|=|\\vec u|=3$.\nGọi $\\varphi$ là góc giữa $\\Delta$ và $(P)$. Khi đó $\\sin\\varphi=\\dfrac{|\\vec n\\cdot\\vec u|}{|\\vec n||\\vec u|}=\\dfrac{|2-4-2|}{9}=\\dfrac49$.\nDo đó $\\cos\\varphi=\\sqrt{1-\\sin^2\\varphi}=\\sqrt{1-\\dfrac{16}{81}}=\\dfrac{\\sqrt{65}}9$.\nChọn C.",
  "type": "multiple_choice",
  "options": [
   "A. $\\dfrac59$",
   "B. $\\dfrac49$",
   "C. $\\dfrac{\\sqrt{65}}9$",
   "D. $\\dfrac{2\\sqrt3}9$"
  ],
  "correctAnswer": "C"
 },
 {
  "id": 3,
  "content": "Cho $f(x),g(x)$ là các hàm số xác định và liên tục trên $\\mathbb{R}$. Xét tính đúng/sai của các mệnh đề sau.",
  "explanation": "a) Đúng: nguyên hàm của $f'(x)$ là $f(x)+c$.\nb) Đúng: nguyên hàm của hiệu bằng hiệu các nguyên hàm.\nc) Sai: tính chất $\\int kf(x)\\,dx=k\\int f(x)\\,dx$ chỉ đúng với $k\\ne0$ (khi $k=0$, vế trái là $\\int0\\,dx=c$ còn vế phải bằng $0$).\nd) Đúng: nguyên hàm của tổng bằng tổng các nguyên hàm.\nKết luận: a) Đúng, b) Đúng, c) Sai, d) Đúng.",
  "type": "true_false",
  "options": [],
  "propositions": [
   "a) $\\int f'(x)\\,dx=f(x)+c$.",
   "b) $\\int [f(x)-g(x)]\\,dx=\\int f(x)\\,dx-\\int g(x)\\,dx$.",
   "c) $\\int kf(x)\\,dx=k\\int f(x)\\,dx$ với mọi $k\\in\\mathbb{R}$.",
   "d) $\\int [f(x)+g(x)]\\,dx=\\int f(x)\\,dx+\\int g(x)\\,dx$."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "true",
   "2": "false",
   "3": "true"
  }
 },
 {
  "id": 4,
  "content": "Cho hàm số $y=f(x)$ có bảng biến thiên như hình<br><img src='file/tsa17-cau04.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Giá trị lớn nhất của hàm số đã cho trên đoạn $[-3;3]$ bằng",
  "explanation": "Từ bảng biến thiên trên $[-3;3]$: $f(-3)=1$, hàm giảm tới $f(-2)=-3$, tăng tới $f(0)=0$, giảm tới $f(1)=-2$ rồi tăng tới $f(3)=8$.\nGiá trị lớn nhất trong các giá trị tại hai đầu mút và các điểm cực trị là $8$, đạt tại $x=3$.\nChọn A.",
  "type": "multiple_choice",
  "options": [
   "A. $8$",
   "B. $1$",
   "C. $3$",
   "D. $0$"
  ],
  "correctAnswer": "A"
 },
 {
  "id": 5,
  "content": "Cho hàm số $y=x^{2025}+\\sqrt{2026x}$. Có bao nhiêu giá trị nguyên của $x$ để $f(22x)>f(x^2)$?",
  "explanation": "Điều kiện xác định: $2026x\\ge0$, tức $x\\ge0$. Trên $[0;+\\infty)$, $f(x)=x^{2025}+\\sqrt{2026x}$ là tổng của hai hàm đồng biến nên $f$ đồng biến.\nVì vậy $f(22x)>f(x^2)\\iff 22x>x^2\\iff x(22-x)>0\\iff 0<x<22$ (kèm điều kiện $x\\ge0$).\nCác số nguyên thỏa mãn là $1,2,\\ldots,21$: có $21$ giá trị.\nChọn D.",
  "type": "multiple_choice",
  "options": [
   "A. $22$",
   "B. $23$",
   "C. $20$",
   "D. $21$"
  ],
  "correctAnswer": "D"
 },
 {
  "id": 6,
  "content": "Một xe ô tô đang chuyển động đều với vận tốc $16$ m/s thì người lái xe nhìn thấy một chướng ngại vật nên đạp phanh tại điểm đó, ô tô chuyển động chậm dần đều với vận tốc $v(t)=-2t+16$ trong đó $t$ là thời gian kể từ lúc đạp phanh. Quãng đường mà ô tô đi được trong $10$ giây cuối cùng bằng",
  "explanation": "Xe dừng khi $v(t)=0\\iff -2t+16=0\\iff t=8$ giây. Xe chỉ chuyển động trong $8$ giây đầu, ngắn hơn $10$ giây, nên quãng đường trong $10$ giây cuối (kể cả lúc đã dừng) chính là toàn bộ quãng đường từ lúc đạp phanh đến khi dừng:\n$s=\\int_0^8(-2t+16)\\,dt=\\left[-t^2+16t\\right]_0^8=-64+128=64$ m.\nChọn A.",
  "type": "multiple_choice",
  "options": [
   "A. $64$ m",
   "B. $96$ m",
   "C. $60$ m",
   "D. $160$ m"
  ],
  "correctAnswer": "A"
 },
 {
  "id": 7,
  "content": "Cho hàm số $f(x)$ có bảng xét dấu của $f'(x)$ như sau<br><img src='file/tsa17-cau07.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Hàm số $f(x)$ đạt cực đại tại điểm",
  "explanation": "Bảng xét dấu cho thấy $f'(x)$ đổi dấu từ dương sang âm khi qua $x=-1$ (dấu $+$ trên $(-3;-1)$, dấu $-$ trên $(-1;1)$), nên $f$ đạt cực đại tại $x=-1$. (Tại $x=-3$ và $x=1$, $f'$ đổi dấu từ âm sang dương nên đó là các điểm cực tiểu.)\nChọn A.",
  "type": "multiple_choice",
  "options": [
   "A. $x=-1$",
   "B. $x=-3$",
   "C. $x=1$",
   "D. $x=0$"
  ],
  "correctAnswer": "A"
 },
 {
  "id": 8,
  "type": "drag_drop",
  "content": "Nếu cấp số nhân $(u_n)$ có số hạng đầu $u_1=2$ và công bội $q=3$ thì giá trị của $u_2$ bằng [1].",
  "choices": [
   "$-1$",
   "$6$",
   "$\\dfrac23$",
   "$5$"
  ],
  "correctAnswer": [
   "$6$"
  ],
  "explanation": "Trong cấp số nhân, $u_2=u_1q=2\\cdot3=6$.\nKéo vào ô [1] số $6$."
 },
 {
  "id": 9,
  "content": "Cho cấp số cộng có các số hạng lần lượt là $-7;\\ a;\\ 11;\\ b$. Khi đó, giá trị của biểu thức $a+b$ bằng",
  "explanation": "Gọi công sai là $d$. Từ $-7$ đến $11$ qua hai bước nên $11=-7+2d$, suy ra $d=9$.\nVậy $a=-7+9=2$ và $b=11+9=20$, nên $a+b=22$.\nChọn B.",
  "type": "multiple_choice",
  "options": [
   "A. $28$",
   "B. $22$",
   "C. $18$",
   "D. $21$"
  ],
  "correctAnswer": "B"
 },
 {
  "id": 10,
  "content": "Chọn ngẫu nhiên một số trong $17$ số nguyên dương đầu tiên. Xác suất để chọn được số lẻ bằng?",
  "explanation": "Trong $17$ số nguyên dương đầu tiên có $9$ số lẻ là $1,3,5,\\ldots,17$. Xác suất chọn được số lẻ bằng $\\dfrac9{17}$.\nChọn D.",
  "type": "multiple_choice",
  "options": [
   "A. $\\dfrac12$",
   "B. $\\dfrac{10}{17}$",
   "C. $\\dfrac8{17}$",
   "D. $\\dfrac9{17}$"
  ],
  "correctAnswer": "D"
 },
 {
  "id": 11,
  "content": "Cho phương trình $9^x-3^{x+1}+2m-1=0$ (1). Xét tính đúng/sai của các mệnh đề sau.",
  "explanation": "a) Sai: hàm lũy thừa với số mũ $\\dfrac15$ xác định khi $9^x-3^{x+1}>0\\iff3^{2x}>3^{x+1}\\iff2x>x+1\\iff x>1$, nên tập xác định là $(1;+\\infty)$, không phải $(0;+\\infty)$.\nb) Đúng: khi $m=\\dfrac12$ thì $2m-1=0$; đặt $t=3^x>0$, phương trình (1) thành $t^2-3t=0$.\nc) Sai: với $t=3^x>0$, (1) thành $t^2-3t+2m-1=0$. Hai nghiệm $x$ phân biệt tương ứng với hai nghiệm $t$ dương phân biệt, cần $\\Delta=13-8m>0$, tổng hai nghiệm $3>0$ và tích $2m-1>0$, tức $\\dfrac12<m<\\dfrac{13}8$. Chỉ có một giá trị nguyên $m=1$, không phải hai.\nKết luận: a) Sai, b) Đúng, c) Sai.",
  "type": "true_false",
  "options": [],
  "propositions": [
   "a) Tập xác định của hàm số $y=(9^x-3^{x+1})^{\\frac15}$ là $\\mathscr{D}=(0;+\\infty)$.",
   "b) Khi $m=\\dfrac12$, đặt $t=3^x$ ($t>0$) thì (1) trở thành $t^2-3t=0$.",
   "c) Có hai giá trị $m$ nguyên để phương trình (1) có hai nghiệm phân biệt."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "true",
   "2": "false"
  }
 },
 {
  "id": 12,
  "content": "Chọn ngẫu nhiên một vé xổ số có năm chữ số. Tính xác suất để số của vé ấy không có chữ số $1$, hoặc không có chữ số $5$.",
  "explanation": "Vé có năm chữ số (kể cả chữ số $0$ ở đầu) nên mỗi vị trí có $10$ khả năng. Gọi $A$ là biến cố vé không có chữ số $1$, $B$ là biến cố vé không có chữ số $5$.\n$P(A)=P(B)=\\left(\\dfrac9{10}\\right)^5$ và $P(A\\cap B)=\\left(\\dfrac8{10}\\right)^5$ (không có cả $1$ lẫn $5$).\nTheo công thức cộng xác suất: $P(A\\cup B)=P(A)+P(B)-P(A\\cap B)=2\\left(\\dfrac9{10}\\right)^5-\\left(\\dfrac8{10}\\right)^5$.\nChọn C.",
  "type": "multiple_choice",
  "options": [
   "A. $2\\left(\\dfrac9{10}\\right)^5+\\left(\\dfrac8{10}\\right)^5$",
   "B. $\\left(\\dfrac9{10}\\right)^5-\\left(\\dfrac8{10}\\right)^5$",
   "C. $2\\left(\\dfrac9{10}\\right)^5-\\left(\\dfrac8{10}\\right)^5$",
   "D. $\\left(\\dfrac9{10}\\right)^5+\\left(\\dfrac8{10}\\right)^5$"
  ],
  "correctAnswer": "C"
 },
 {
  "id": 13,
  "content": "Hai chất điểm $P$ và $Q$ có đồ thị chuyển động như hình vẽ.<br><img src='file/tsa17-cau13.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Ta gọi $v_P$ và $v_Q$ lần lượt là vận tốc tại thời điểm hai chất điểm $P$ và $Q$ gặp nhau lần đầu tiên. Hãy so sánh $v_P$ và $v_Q$.",
  "explanation": "Trên đồ thị quãng đường – thời gian, vận tốc tại một thời điểm là hệ số góc của tiếp tuyến tại điểm đó. Chất điểm $P$ chuyển động theo đường thẳng, $Q$ theo đường cong.\nTại điểm gặp nhau đầu tiên, đường cong của $Q$ dốc hơn hẳn đường thẳng của $P$, tức tiếp tuyến của $Q$ có hệ số góc lớn hơn. Vậy $v_P<v_Q$.\nChọn B.",
  "type": "multiple_choice",
  "options": [
   "A. $v_P=v_Q$",
   "B. $v_P<v_Q$",
   "C. $v_P>v_Q$",
   "D. Chưa đủ giả thiết để kết luận"
  ],
  "correctAnswer": "B"
 },
 {
  "id": 14,
  "content": "Cho hệ bất phương trình bậc nhất hai ẩn có miền nghiệm là miền ngũ giác $OABCD$ kể cả các cạnh (miền không bị gạch) trong hình vẽ bên dưới.<br><img src='file/tsa17-cau14.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Biết $(x,y)$ là nghiệm của hệ bất phương trình đã cho. Tìm giá trị lớn nhất của $F(x,y)=5x+2y$.",
  "explanation": "Miền nghiệm là ngũ giác $OABCD$ với $O(0;0)$, $A(1;0)$, $B(4;3)$, $C(2;4)$, $D(0;4)$. Hàm tuyến tính $F(x,y)=5x+2y$ đạt giá trị lớn nhất tại một đỉnh của miền nghiệm.\nTính tại các đỉnh: $F(O)=0$, $F(A)=5$, $F(B)=20+6=26$, $F(C)=10+8=18$, $F(D)=8$.\nGiá trị lớn nhất là $26$, đạt tại $B(4;3)$.\nChọn C.",
  "type": "multiple_choice",
  "options": [
   "A. $28$",
   "B. $23$",
   "C. $26$",
   "D. $30$"
  ],
  "correctAnswer": "C"
 },
 {
  "id": 15,
  "content": "Tổng $T=C_n^0+C_n^1+C_n^2+C_n^3+\\cdots+C_n^n$ bằng",
  "explanation": "Theo khai triển nhị thức Newton, $(1+1)^n=\\sum_{k=0}^{n}C_n^k=C_n^0+C_n^1+\\cdots+C_n^n$. Vậy $T=2^n$.\nChọn B.",
  "type": "multiple_choice",
  "options": [
   "A. $T=2^n+1$",
   "B. $T=2^n$",
   "C. $T=2^n-1$",
   "D. $T=4^n$"
  ],
  "correctAnswer": "B"
 },
 {
  "id": 16,
  "content": "Một tổ có $9$ nam và $3$ nữ. Có bao nhiêu cách chọn $4$ học sinh thi văn nghệ trong đó có ít nhất $1$ nữ?",
  "explanation": "Số cách chọn $4$ học sinh bất kì từ $12$ học sinh là $C_{12}^4$. Số cách chọn không có nữ nào (toàn nam) là $C_9^4$.\nSố cách chọn có ít nhất $1$ nữ bằng $C_{12}^4-C_9^4$.\nChọn D.",
  "type": "multiple_choice",
  "options": [
   "A. $C_9^3C_3^1$",
   "B. $C_9^4$",
   "C. $C_{12}^4$",
   "D. $C_{12}^4-C_9^4$"
  ],
  "correctAnswer": "D"
 },
 {
  "id": 17,
  "content": "Hai máy bay cùng cất cánh từ một sân bay nhưng bay theo hai hướng khác nhau. Một chiếc di chuyển với tốc độ $450$ km/h theo hướng Tây và chiếc còn lại di chuyển theo hướng lệch so với hướng Bắc $25^\\circ$ về hướng Tây với tốc độ $630$ km/h. Sau $90$ phút, giả sử hai máy bay đang ở cùng độ cao, khoảng cách giữa chúng gần nhất với kết quả nào sau đây?",
  "explanation": "Sau $90$ phút $=1{,}5$ giờ, máy bay thứ nhất đi được $450\\cdot1{,}5=675$ km theo hướng Tây, máy bay thứ hai đi được $630\\cdot1{,}5=945$ km theo hướng lệch $25^\\circ$ về phía Tây so với hướng Bắc.\nGóc giữa hai hướng bay là $90^\\circ-25^\\circ=65^\\circ$. Theo định lí cô-sin, khoảng cách giữa hai máy bay là\n$d=\\sqrt{675^2+945^2-2\\cdot675\\cdot945\\cos65^\\circ}\\approx899{,}7$ km.\nChọn A.",
  "type": "multiple_choice",
  "options": [
   "A. $899{,}7$ km",
   "B. $599{,}8$ km",
   "C. $794{,}4$ km",
   "D. $529{,}6$ km"
  ],
  "correctAnswer": "A"
 },
 {
  "id": 18,
  "type": "drag_drop",
  "content": "Cho hình chóp $S.ABC$ có đáy là tam giác cân tại $A$, $AB=AC=a$, $\\widehat{BAC}=120^\\circ$. Tam giác $SAB$ là tam giác đều và nằm trong mặt phẳng vuông góc với mặt đáy. Thể tích $V$ của khối chóp $S.ABC$ là [1].",
  "choices": [
   "$\\dfrac{a^3}{9}$",
   "$\\dfrac{a^3}{10}$",
   "$\\dfrac{a^3}{4}$",
   "$\\dfrac{a^3}{8}$"
  ],
  "correctAnswer": [
   "$\\dfrac{a^3}{8}$"
  ],
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"70,195 195,195 270,140\" fill=\"rgba(37,99,235,.08)\"/><line x1=\"70\" y1=\"195\" x2=\"195\" y2=\"195\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"195\" y1=\"195\" x2=\"270\" y2=\"140\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"70\" y1=\"195\" x2=\"270\" y2=\"140\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"70\" y1=\"195\" x2=\"132\" y2=\"55\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"195\" y1=\"195\" x2=\"132\" y2=\"55\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"270\" y1=\"140\" x2=\"132\" y2=\"55\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"132\" y1=\"55\" x2=\"132\" y2=\"195\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"6 4\"/><polyline points=\"132,182 145,182 145,195\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.8\"/><circle cx=\"132\" cy=\"55\" r=\"3.2\" fill=\"#d97706\"/><text x=\"128\" y=\"47\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">S</text><circle cx=\"70\" cy=\"195\" r=\"3.2\" fill=\"#d97706\"/><text x=\"52\" y=\"211\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><circle cx=\"195\" cy=\"195\" r=\"3.2\" fill=\"#d97706\"/><text x=\"199\" y=\"215\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><circle cx=\"270\" cy=\"140\" r=\"3.2\" fill=\"#d97706\"/><text x=\"278\" y=\"144\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text><circle cx=\"132\" cy=\"195\" r=\"3.2\" fill=\"#d97706\"/><text x=\"116\" y=\"213\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">H</text></svg></div>Gọi $H$ là trung điểm của $AB$. Tam giác $SAB$ đều cạnh $a$ nên $SH\\perp AB$ và $SH=\\dfrac{a\\sqrt3}{2}$.\nVì $(SAB)\\perp(ABC)$ và giao tuyến là $AB$, đường thẳng $SH$ nằm trong $(SAB)$ và vuông góc với $AB$ nên $SH\\perp(ABC)$; $SH$ là chiều cao của hình chóp.\nDiện tích đáy: $S_{ABC}=\\dfrac12\\cdot AB\\cdot AC\\sin120^\\circ=\\dfrac12a^2\\cdot\\dfrac{\\sqrt3}{2}=\\dfrac{a^2\\sqrt3}{4}$.\nThể tích: $V=\\dfrac13S_{ABC}\\cdot SH=\\dfrac13\\cdot\\dfrac{a^2\\sqrt3}{4}\\cdot\\dfrac{a\\sqrt3}{2}=\\dfrac{a^3}{8}$.\nKéo vào ô [1] biểu thức $\\dfrac{a^3}{8}$."
 },
 {
  "id": 19,
  "content": "Trong không gian $Oxyz$, cho bốn điểm $A(0;1;1)$, $B(-1;0;2)$, $C(-1;1;0)$ và $D(2;1;-2)$. Thể tích khối tứ diện $ABCD$ bằng",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><line x1=\"80\" y1=\"190\" x2=\"215\" y2=\"200\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"215\" y1=\"200\" x2=\"265\" y2=\"120\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"80\" y1=\"190\" x2=\"265\" y2=\"120\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"150\" y1=\"50\" x2=\"80\" y2=\"190\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"150\" y1=\"50\" x2=\"215\" y2=\"200\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"150\" y1=\"50\" x2=\"265\" y2=\"120\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><circle cx=\"150\" cy=\"50\" r=\"3.2\" fill=\"#d97706\"/><text x=\"146\" y=\"42\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">D</text><circle cx=\"80\" cy=\"190\" r=\"3.2\" fill=\"#d97706\"/><text x=\"62\" y=\"204\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><circle cx=\"215\" cy=\"200\" r=\"3.2\" fill=\"#d97706\"/><text x=\"221\" y=\"216\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><circle cx=\"265\" cy=\"120\" r=\"3.2\" fill=\"#d97706\"/><text x=\"273\" y=\"124\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text></svg></div>Ta có $\\overrightarrow{AB}=(-1;-1;1)$, $\\overrightarrow{AC}=(-1;0;-1)$, $\\overrightarrow{AD}=(2;0;-3)$.\nTích có hướng $\\overrightarrow{AC}\\times\\overrightarrow{AD}=(0;-5;0)$, nên tích hỗn tạp $\\overrightarrow{AB}\\cdot(\\overrightarrow{AC}\\times\\overrightarrow{AD})=5$.\nThể tích tứ diện $V=\\dfrac16\\left|\\overrightarrow{AB}\\cdot(\\overrightarrow{AC}\\times\\overrightarrow{AD})\\right|=\\dfrac56$.\nChọn A.",
  "type": "multiple_choice",
  "options": [
   "A. $\\dfrac56$",
   "B. $\\dfrac53$",
   "C. $\\dfrac32$",
   "D. $\\dfrac65$"
  ],
  "correctAnswer": "A"
 },
 {
  "id": 20,
  "content": "Hiện nay, giá tiền điện sinh hoạt của $1$ kWh điện sẽ được tính theo bậc lũy tiến. Có tổng cộng $6$ bậc, mức sử dụng càng nhiều thì giá tiền $1$ kWh sẽ càng cao. Cụ thể:<br><img src='file/tsa17-cau20.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Gọi $x$ là lượng điện tiêu thụ (đơn vị kWh) và $y$ là số tiền phải trả tương ứng (đơn vị nghìn đồng). Công thức mô tả sự phụ thuộc của $y$ vào $x$ khi $200<x\\le 300$ là",
  "explanation": "Khi $200<x\\le300$, tiền điện gồm: $50$ kWh bậc 1, $50$ kWh bậc 2, $100$ kWh bậc 3 và $(x-200)$ kWh bậc 4. Đổi giá sang nghìn đồng/kWh:\n$y=50\\cdot1{,}806+50\\cdot1{,}866+100\\cdot2{,}167+2{,}729(x-200)=400{,}3+2{,}729x-545{,}8=2{,}729x-145{,}5$.\nChọn D.",
  "type": "multiple_choice",
  "options": [
   "A. $y=2{,}729x+400{,}3$",
   "B. $y=2{,}729x$",
   "C. $y=2{,}729x-253{,}85$",
   "D. $y=2{,}729x-145{,}5$"
  ],
  "correctAnswer": "D"
 },
 {
  "id": 21,
  "content": "Cho dãy số $(u_n)$ biết $\\begin{cases}u_1=3\\\\u_{n+1}=\\dfrac9{u_n}\\end{cases}$. Xét tính đúng/sai của các mệnh đề sau.",
  "explanation": "Ta có $u_1=3$, $u_2=\\dfrac93=3$, và cứ thế $u_n=3$ với mọi $n$.\na) Sai: $u_{10}=3$, không phải $1$.\nb) Đúng: dãy hằng nên không tăng cũng không giảm.\nc) Đúng: mọi số hạng đều bằng $3$ nên dãy bị chặn.\nd) Đúng: dãy hằng $3,3,3,\\ldots$ là cấp số nhân với công bội $q=1$.\nKết luận: a) Sai, b) Đúng, c) Đúng, d) Đúng.",
  "type": "true_false",
  "options": [],
  "propositions": [
   "a) Dãy số $(u_n)$ có số hạng thứ $10$ là $u_{10}=\\dfrac9{u_9}=1$.",
   "b) Dãy số $(u_n)$ là dãy không tăng không giảm.",
   "c) Dãy số $(u_n)$ là dãy bị chặn.",
   "d) Dãy số $(u_n)$ là cấp số nhân với công bội $q=1$."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "true",
   "2": "true",
   "3": "true"
  }
 },
 {
  "id": 22,
  "type": "drag_drop",
  "content": "Mực nước cao nhất tại một cảng biển là $14$ m khi thủy triều lên cao và sau $12$ giờ khi thủy triều xuống thấp thì mực nước thấp nhất là $10$ m. Biết chiều cao của mực nước $h$ (m) theo thời gian $t$ (giờ) ($0\\le t\\le 24$) được cho bởi công thức $h=a\\cos\\left(\\dfrac{\\pi}{12}t\\right)+b$ với $a,b$ là các số thực dương cho trước. Thời điểm trễ nhất trong ngày khi chiều cao của mực nước bằng $12$ m là [1].",
  "choices": [
   "18 giờ",
   "16 giờ",
   "21 giờ",
   "20 giờ"
  ],
  "correctAnswer": [
   "18 giờ"
  ],
  "explanation": "Mực nước cao nhất $14$ m tại $t=0$: $a+b=14$. Sau $12$ giờ mực nước thấp nhất $10$ m: $a\\cos\\pi+b=-a+b=10$. Giải hệ được $a=2$, $b=12$, nên $h=2\\cos\\left(\\dfrac{\\pi}{12}t\\right)+12$.\n$h=12\\iff\\cos\\left(\\dfrac{\\pi}{12}t\\right)=0\\iff\\dfrac{\\pi}{12}t=\\dfrac\\pi2+k\\pi\\iff t=6+12k$. Trong $[0;24]$ có $t=6$ và $t=18$; thời điểm trễ nhất là $18$ giờ.\nKéo vào ô [1] đáp án $18$ giờ."
 },
 {
  "id": 23,
  "content": "Gọi $S$ là tập hợp gồm $18$ điểm được đánh dấu trong bàn cờ ô ăn quan như hình dưới.<br><img src='file/tsa17-cau23.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Chọn ngẫu nhiên $2$ điểm thuộc $S$, xác suất để đường thẳng đi qua hai điểm được chọn không chứa cạnh của bất kì hình vuông nào trong ô bàn cờ là",
  "explanation": "$18$ điểm là các nút của lưới $6\\times3$ (6 cột, 3 hàng) trên bàn cờ. Số cách chọn $2$ điểm là $C_{18}^2=153$.\nĐường thẳng qua hai điểm chứa một cạnh của hình vuông khi và chỉ khi hai điểm nằm trên cùng một đường lưới ngang hoặc dọc. Đếm các cặp như vậy: $3$ hàng ngang, mỗi hàng $C_6^2=15$ cặp, được $45$ cặp; $6$ cột dọc, mỗi cột $C_3^2=3$ cặp, được $18$ cặp. Tổng cộng $63$ cặp \"xấu\".\nSố cặp thỏa mãn yêu cầu là $153-63=90$, xác suất bằng $\\dfrac{90}{153}=\\dfrac{10}{17}$.\nChọn B.",
  "type": "multiple_choice",
  "options": [
   "A. $\\dfrac7{17}$",
   "B. $\\dfrac{10}{17}$",
   "C. $\\dfrac23$",
   "D. $\\dfrac13$"
  ],
  "correctAnswer": "B"
 },
 {
  "id": 24,
  "content": "Cho hình chóp tứ giác đều $S.ABCD$ có $AB=2a$, $SA=4a$. Khoảng cách giữa hai đường thẳng $AC$ và $SD$ bằng",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 240\" width=\"320\" height=\"240\" style=\"max-width:100%;height:auto\"><polygon points=\"65,195 210,195 262,132 118,132\" fill=\"rgba(37,99,235,.08)\"/><line x1=\"65\" y1=\"195\" x2=\"210\" y2=\"195\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"210\" y1=\"195\" x2=\"262\" y2=\"132\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"262\" y1=\"132\" x2=\"118\" y2=\"132\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"118\" y1=\"132\" x2=\"65\" y2=\"195\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"65\" y1=\"195\" x2=\"262\" y2=\"132\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"210\" y1=\"195\" x2=\"118\" y2=\"132\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"164\" y1=\"38\" x2=\"65\" y2=\"195\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"164\" y1=\"38\" x2=\"210\" y2=\"195\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"164\" y1=\"38\" x2=\"262\" y2=\"132\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"164\" y1=\"38\" x2=\"118\" y2=\"132\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"164\" y1=\"164\" x2=\"164\" y2=\"38\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"6 4\"/><line x1=\"164\" y1=\"164\" x2=\"124\" y2=\"120\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"6 4\"/><circle cx=\"164\" cy=\"38\" r=\"3.2\" fill=\"#d97706\"/><text x=\"160\" y=\"30\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">S</text><circle cx=\"65\" cy=\"195\" r=\"3.2\" fill=\"#d97706\"/><text x=\"47\" y=\"211\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><circle cx=\"210\" cy=\"195\" r=\"3.2\" fill=\"#d97706\"/><text x=\"216\" y=\"211\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><circle cx=\"262\" cy=\"132\" r=\"3.2\" fill=\"#d97706\"/><text x=\"270\" y=\"136\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text><circle cx=\"118\" cy=\"132\" r=\"3.2\" fill=\"#d97706\"/><text x=\"100\" y=\"134\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">D</text><circle cx=\"164\" cy=\"164\" r=\"3.2\" fill=\"#d97706\"/><text x=\"170\" y=\"180\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">O</text><circle cx=\"124\" cy=\"120\" r=\"3.2\" fill=\"#d97706\"/><text x=\"106\" y=\"116\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">E</text></svg></div>Gọi $O$ là tâm hình vuông $ABCD$. Vì $S.ABCD$ là hình chóp tứ giác đều nên $SO\\perp(ABCD)$. Ta có $OA=\\dfrac{AC}{2}=a\\sqrt2$ nên $SO=\\sqrt{SA^2-OA^2}=\\sqrt{16a^2-2a^2}=a\\sqrt{14}$.\n$AC\\perp BD$ (hai đường chéo hình vuông) và $AC\\perp SO$ nên $AC\\perp(SBD)$. Đường thẳng $AC$ cắt mặt phẳng $(SBD)$ tại $O$, còn $SD$ nằm trong mặt phẳng đó, nên khoảng cách giữa $AC$ và $SD$ bằng khoảng cách từ $O$ đến $SD$ trong mặt phẳng $(SBD)$.\nKẻ $OE\\perp SD$ tại $E$. Tam giác $SOD$ vuông tại $O$ với $SO=a\\sqrt{14}$, $OD=a\\sqrt2$, $SD=4a$, nên $OE=\\dfrac{SO\\cdot OD}{SD}=\\dfrac{a\\sqrt{14}\\cdot a\\sqrt2}{4a}=\\dfrac{a\\sqrt7}{2}$.\nChọn D.",
  "type": "multiple_choice",
  "options": [
   "A. $\\dfrac{\\sqrt{14}a}{2}$",
   "B. $\\dfrac{\\sqrt{14}a}{4}$",
   "C. $\\dfrac{\\sqrt7a}{3}$",
   "D. $\\dfrac{\\sqrt7a}{2}$"
  ],
  "correctAnswer": "D"
 },
 {
  "id": 25,
  "content": "Trong mặt phẳng tọa độ $Oxy$, ở các góc phần tư ta lấy các điểm sao cho đoạn thẳng nối $2$ điểm bất kì không qua $O$, các điểm được biểu diễn như hình vẽ bên.<br><img src='file/tsa17-cau25.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Hỏi có bao nhiêu đoạn thẳng cắt hai trục tọa độ?",
  "explanation": "Đếm điểm ở mỗi góc phần tư: góc I có $2$ điểm ($A,B$), góc II có $3$ điểm ($C,D,E$), góc III có $4$ điểm ($F,G,H,I$), góc IV có $5$ điểm ($J,K,L,M,N$).\nĐoạn thẳng nối hai điểm cắt cả hai trục tọa độ khi và chỉ khi hai điểm nằm ở hai góc phần tư đối nhau (I–III hoặc II–IV): khi đó hai đầu mút trái dấu ở cả hai tọa độ nên đoạn thẳng cắt mỗi trục tại một điểm trong, và hai điểm cắt khác nhau vì đoạn thẳng không qua $O$. Hai điểm ở hai góc kề nhau chỉ cho đoạn thẳng cắt một trục.\nSố đoạn thẳng cần tìm là $2\\cdot4+3\\cdot5=8+15=23$.\nChọn A.",
  "type": "multiple_choice",
  "options": [
   "A. $23$",
   "B. $91$",
   "C. $42$",
   "D. $29$"
  ],
  "correctAnswer": "A"
 },
 {
  "id": 26,
  "content": "Giả sử $A,B$ là hai điểm phân biệt trên đồ thị của hàm số $y=\\log_3(5x-3)$ sao cho $A$ là trung điểm của đoạn $OB$. Xét tính đúng/sai của các mệnh đề sau.",
  "explanation": "Đặt $B\\left(x_0;\\log_3(5x_0-3)\\right)$ với $x_0>\\dfrac35$. Vì $A$ là trung điểm của $OB$ nên $A\\left(\\dfrac{x_0}{2};\\dfrac12\\log_3(5x_0-3)\\right)$, đồng thời $A$ nằm trên đồ thị nên $\\dfrac12\\log_3(5x_0-3)=\\log_3\\left(\\dfrac{5x_0}{2}-3\\right)$, với $\\dfrac{5x_0}{2}-3>0$.\nSuy ra $\\sqrt{5x_0-3}=\\dfrac{5x_0}{2}-3$. Bình phương hai vế: $5x_0-3=\\dfrac{25x_0^2}{4}-15x_0+9$, tức $25x_0^2-80x_0+48=0$, cho $x_0=\\dfrac{12}{5}$ hoặc $x_0=\\dfrac45$. Giá trị $x_0=\\dfrac45$ bị loại vì $\\dfrac{5x_0}{2}-3=-1<0$. Vậy $B\\left(\\dfrac{12}{5};2\\right)$ và $A\\left(\\dfrac65;1\\right)$.\na) Sai: hoành độ của $B$ là $\\dfrac{12}{5}$, không phải số nguyên.\nb) Sai: trung điểm của $OB$ là $A\\left(\\dfrac65;1\\right)$, không phải $\\left(\\dfrac{12}{5};1\\right)$.\nc) Đúng: $AB=OA=\\sqrt{\\left(\\dfrac65\\right)^2+1^2}=\\dfrac{\\sqrt{61}}5$.\nKết luận: a) Sai, b) Sai, c) Đúng.",
  "type": "true_false",
  "options": [],
  "propositions": [
   "a) Hoành độ của điểm $B$ là một số nguyên.",
   "b) Trung điểm của đoạn thẳng $OB$ có tọa độ $\\left(\\dfrac{12}{5};1\\right)$.",
   "c) Đoạn thẳng $AB$ có độ dài bằng $\\dfrac{\\sqrt{61}}5$."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "false",
   "2": "true"
  }
 },
 {
  "id": 27,
  "content": "Bảng dưới thống kê điểm trung bình cuối năm của các học sinh lớp 11A và 11B ở bảng sau<br><img src='file/tsa17-cau27.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Gọi $A,B$ lần lượt là khoảng biến thiên của lớp 11A và lớp 11B. Giá trị của $A^2-B^2$ bằng ......",
  "explanation": "Với dữ liệu ghép nhóm, khoảng biến thiên bằng đầu mút phải của nhóm cuối có dữ liệu trừ đầu mút trái của nhóm đầu có dữ liệu.\nLớp 11A có dữ liệu từ nhóm $[5;6)$ đến nhóm $[9;10)$ nên $A=10-5=5$. Lớp 11B có dữ liệu từ nhóm $[6;7)$ đến nhóm $[9;10)$ nên $B=10-6=4$.\nVậy $A^2-B^2=25-16=9$.\nĐáp án điền: $9$.",
  "type": "fill_blank",
  "options": [],
  "correctAnswer": "9"
 },
 {
  "id": 28,
  "type": "drag_drop",
  "content": "Cho một cái đèn với chụp bóng đèn có mặt cắt qua trục là Parabol với kích thước được thể hiện trên hình vẽ.<br><img src='file/tsa17-cau28.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Giả sử xem dây tóc bóng đèn là một điểm và được đặt ở vị trí tiêu điểm của Parabol. Khoảng cách từ dây tóc bóng đèn tới đỉnh của chụp bóng đèn bằng $\\dfrac{a}{b}$ với $\\dfrac{a}{b}$ là phân số tối giản và $a,b$ là các số nguyên dương. Giá trị của $2a+b$ bằng [1].",
  "choices": [
   "$105$",
   "$104$",
   "$106$",
   "$107$"
  ],
  "correctAnswer": [
   "$106$"
  ],
  "explanation": "Đặt hệ trục với đỉnh parabol tại gốc tọa độ, trục của parabol là trục $Ox$, phương trình mặt cắt là $y^2=2px$ ($p>0$), tiêu điểm là $\\left(\\dfrac p2;0\\right)$.\nChụp đèn sâu $20$ cm, miệng đèn có đường kính $30$ cm nên điểm ở mép miệng đèn có tọa độ $(20;15)$. Thay vào phương trình: $15^2=2p\\cdot20$, suy ra $p=\\dfrac{225}{40}=\\dfrac{45}{8}$.\nKhoảng cách từ dây tóc (tiêu điểm) tới đỉnh bằng $\\dfrac p2=\\dfrac{45}{16}$, tức $a=45$, $b=16$. Vậy $2a+b=90+16=106$.\nKéo vào ô [1] số $106$."
 },
 {
  "id": 29,
  "content": "Cho đa thức $P(x)=(x^3+x^2+x+2)^4$. Xét tính đúng/sai của các mệnh đề sau.",
  "explanation": "a) Sai: $P(x)$ là đa thức bậc $12$ và mọi hệ số đều dương (khai triển của $(x^3+x^2+x+2)^4$ với các hệ số dương), mỗi số mũ $0,1,\\ldots,12$ đều xuất hiện, nên khai triển có $13$ số hạng.\nb) Đúng: tổng hệ số các hạng tử mũ lẻ bằng $\\dfrac{P(1)-P(-1)}{2}$. Ta có $P(1)=(1+1+1+2)^4=5^4=625$ và $P(-1)=(-1+1-1+2)^4=1^4=1$, nên tổng cần tìm là $\\dfrac{625-1}{2}=312$.\nKết luận: a) Sai, b) Đúng.",
  "type": "true_false",
  "options": [],
  "propositions": [
   "a) Khai triển của $P(x)$ có $12$ số hạng.",
   "b) Tổng hệ số của các hạng tử có số mũ lẻ trong khai triển của $P(x)$ là $312$."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "true"
  }
 },
 {
  "id": 30,
  "content": "Với $a$ là tham số thực, cho hàm số $f(x)$ được xác định bởi $f(x)=\\begin{cases}\\dfrac{x^2}{2x-|x|},&\\text{nếu }x\\ne 0;\\\\a,&\\text{nếu }x=0.\\end{cases}$ Xét tính đúng/sai của các mệnh đề sau.",
  "explanation": "a) Sai: $f(-3)=\\dfrac{(-3)^2}{2(-3)-|-3|}=\\dfrac{9}{-9}=-1\\ne1$.\nb) Đúng: khi $x>0$, $|x|=x$ nên $f(x)=\\dfrac{x^2}{2x-x}=\\dfrac{x^2}{x}=x$.\nc) Đúng: khi $x<0$, $|x|=-x$ nên $f(x)=\\dfrac{x^2}{2x+x}=\\dfrac{x}{3}$. Do đó $\\lim_{x\\to0^-}f(x)=0$ và $\\lim_{x\\to0^+}f(x)=\\lim_{x\\to0^+}x=0$. Chọn $a=0$ thì $f$ liên tục tại $x=0$.\nKết luận: a) Sai, b) Đúng, c) Đúng.",
  "type": "true_false",
  "options": [],
  "propositions": [
   "a) Ta có $f(-3)=1$.",
   "b) Khi $x>0$ thì $f(x)=x$.",
   "c) Tồn tại giá trị của $a$ để hàm số $f(x)$ liên tục tại $x=0$."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "true",
   "2": "true"
  }
 },
 {
  "id": 31,
  "content": "Với số nguyên dương $k$, định nghĩa $f(k)$ là bốn lần tổng các chữ số thập phân của $k$. Ví dụ $f(36)=4(3+6)=36$. Cho dãy số xác định bởi $a_1=56$ và $a_{n+1}=f(a_n)$ với $n\\ge 1$. Giá trị của $a_{2026}$ bằng ......",
  "explanation": "Tính các số hạng đầu: $a_1=56$, $a_2=4(5+6)=44$, $a_3=4(4+4)=32$, $a_4=4(3+2)=20$, $a_5=4(2+0)=8$, $a_6=4\\cdot8=32$.\nTừ $a_3$ dãy lặp lại chu kì $32,20,8$ có độ dài $3$. Vì $2026-3=2023=3\\cdot674+1$ nên $a_{2026}$ là số hạng thứ hai trong chu kì tính từ $a_3$, tức $a_{2026}=20$.\nĐáp án điền: $20$.",
  "type": "fill_blank",
  "options": [],
  "correctAnswer": "20"
 },
 {
  "id": 32,
  "content": "Hàm số $y=f(x)$ liên tục trên $\\mathbb{R}$. Với mọi $x$ thỏa mãn $|x|\\ne 1$, đạo hàm $f'(x)$ được cho bởi $f'(x)=\\begin{cases}x^2,&\\text{nếu }|x|<1;\\\\-1,&\\text{nếu }|x|>1.\\end{cases}$ Xét tính đúng/sai của các mệnh đề sau.",
  "explanation": "a) Đúng: khi $x<-1$ thì $f'(x)=-1<0$; khi $-1<x<1$ thì $f'(x)=x^2\\ge0$ và $f'>0$ trừ tại $x=0$. Vậy $f'$ đổi dấu từ âm sang dương qua $x=-1$, hàm số đạt cực tiểu (cực trị) tại $x=-1$.\nb) Sai: trên $(-1;1)$, $f'(x)=x^2$ nên $f(x)=\\dfrac{x^3}{3}+C$; do đó $f(1)-f(0)=\\dfrac13$ còn $f(-1)-f(0)=-\\dfrac13$, tức $f(1)\\ne f(-1)$, hàm số không chẵn.\nc) Đúng: nếu $f(0)=0$ thì $f(1)=f(0)+\\int_0^1x^2\\,dx=\\dfrac13>0$ (dùng tính liên tục tại $x=1$).\nKết luận: a) Đúng, b) Sai, c) Đúng.",
  "type": "true_false",
  "options": [],
  "propositions": [
   "a) Hàm số $y=f(x)$ đạt cực trị tại $x=-1$.",
   "b) Với mọi số thực $x$, ta có $f(x)=f(-x)$.",
   "c) Nếu $f(0)=0$ thì $f(1)>0$."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false",
   "2": "true"
  }
 },
 {
  "id": 33,
  "content": "Cho số thực $0\\le b\\le 1$, biết rằng giá trị nhỏ nhất của diện tích phần hình phẳng giới hạn giữa hai đồ thị $y=x^2$ và $y=b$ trên đoạn từ $x=0$ đến $x=1$ có thể viết được dưới dạng phân số tối giản $\\dfrac{a}{b}$. Giá trị của $a+b$ bằng ......",
  "explanation": "Đặt $t=b\\in[0;1]$ để tránh trùng tên với mẫu số trong đề. Diện tích cần xét là $S(t)=\\int_0^1|x^2-t|\\,dx$. Với $c=\\sqrt t$:\n$S(t)=\\int_0^c(t-x^2)\\,dx+\\int_c^1(x^2-t)\\,dx=\\dfrac13-t+\\dfrac43t^{3/2}$.\nĐặt $u=\\sqrt t\\in[0;1]$ thì $S=\\dfrac13-u^2+\\dfrac43u^3$, đạo hàm theo $u$ là $-2u+4u^2=2u(2u-1)$, bằng $0$ tại $u=0$ và $u=\\dfrac12$. Giá trị tại các điểm này và tại $u=1$ lần lượt là $\\dfrac13$, $\\dfrac14$, $\\dfrac23$, nên giá trị nhỏ nhất là $\\dfrac14$ (khi $t=\\dfrac14$).\nPhân số tối giản $\\dfrac14$ cho $a+b=1+4=5$.\nĐáp án điền: $5$.",
  "type": "fill_blank",
  "options": [],
  "correctAnswer": "5"
 },
 {
  "id": 34,
  "type": "drag_drop",
  "content": "Với các số thực dương $a,b$ để đồ thị hàm số $y=\\dfrac{\\sqrt{a+bx}-\\sqrt2}{x-2}$ có đúng một tiệm cận, giá trị lớn nhất của biểu thức $P=\\log_{a+1}\\dfrac{b}{2}$ là [1].",
  "choices": [
   "$\\dfrac12$",
   "$-2$",
   "$-1$",
   "$2$"
  ],
  "correctAnswer": [
   "$-2$"
  ],
  "explanation": "Khi $x\\to+\\infty$, $\\dfrac{\\sqrt{a+bx}-\\sqrt2}{x-2}\\to0$, nên đường thẳng $y=0$ luôn là tiệm cận ngang.\nĐường thẳng $x=2$ là tiệm cận đứng trừ khi tử số cũng bằng $0$ tại $x=2$, tức $a+2b=2$, khi đó giới hạn tại $x=2$ hữu hạn (điểm gián đoạn bỏ được). Để đồ thị có đúng một tiệm cận, cần $a+2b=2$ với $a,b>0$, suy ra $0<b<1$ và $a+1=3-2b\\in(1;3)$.\nTa chứng minh $\\log_{a+1}\\dfrac b2\\le-2$, tức (cơ số lớn hơn $1$) $\\dfrac b2\\le(a+1)^{-2}=(3-2b)^{-2}$, hay $b(3-2b)^2\\le2$. Thật vậy, theo AM–GM: $4b(3-2b)^2\\le\\left(\\dfrac{4b+(3-2b)+(3-2b)}{3}\\right)^3=2^3=8$. Đẳng thức khi $4b=3-2b$, tức $b=\\dfrac12$, $a=1$.\nVậy giá trị lớn nhất của $P$ là $-2$.\nKéo vào ô [1] số $-2$."
 },
 {
  "id": 35,
  "content": "Cho hàm số $y=f(x)$ liên tục trên $\\mathbb{R}$ và có đồ thị $f'(x)$ như hình vẽ.<br><img src='file/tsa17-cau35.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Biết rằng $f(a)\\cdot f(b)<0$, hỏi đồ thị hàm số $y=f(x)$ cắt trục hoành tại bao nhiêu điểm?",
  "explanation": "Từ đồ thị $f'(x)$: $f'$ âm trên $(-\\infty;a)$, dương trên $(a;b)$, âm trên $(b;c)$, dương trên $(c;+\\infty)$. Do đó $f$ giảm, rồi tăng, rồi giảm, rồi tăng; $f$ đạt cực tiểu tại $a$ và $c$, cực đại tại $b$. Khi $x\\to\\pm\\infty$, $f(x)\\to+\\infty$.\nVì $f(a)$ là giá trị cực tiểu, $f(b)$ là giá trị cực đại và $f(a)\\cdot f(b)<0$ nên $f(a)<0<f(b)$.\nHơn nữa, diện tích phần đồ thị $f'$ nằm dưới trục hoành trên $(b;c)$ lớn hơn diện tích phần nằm trên trục hoành trên $(a;b)$ (phần lõm rộng và sâu hơn phần lồi), nên $f(c)=f(b)+\\int_b^cf'(x)\\,dx<f(a)<0$.\nVậy $f$ đổi dấu trên mỗi khoảng $(-\\infty;a)$, $(a;b)$, $(b;c)$, $(c;+\\infty)$ và đơn điệu trên từng khoảng, nên đồ thị $y=f(x)$ cắt trục hoành đúng $4$ điểm.\nChọn A.",
  "type": "multiple_choice",
  "options": [
   "A. $4$",
   "B. $1$",
   "C. $2$",
   "D. $3$"
  ],
  "correctAnswer": "A"
 },
 {
  "id": 36,
  "content": "Cho một hình chữ nhật được chia thành các đoạn thẳng bằng nhau bởi các điểm được đánh dấu như mô tả ở hình vẽ bên dưới.<br><img src='file/tsa17-cau36.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Khi nối các đường thẳng màu đỏ lại với nhau thì hình chữ nhật $ABCD$ được chia thành bao nhiêu phần?",
  "explanation": "Đặt $A(0;0)$, $B(7;0)$, $C(7;3)$, $D(0;3)$; các điểm đánh dấu trên $AB$ là $(1;0),\\ldots,(6;0)$ và trên $AD$ là $F(0;1)$, $E(0;2)$, $D(0;3)$. Các đoạn đỏ nối mỗi điểm trong $\\{D,E,F\\}$ với mỗi điểm $(i;0)$, $i=1,\\ldots,6$: tổng cộng $18$ đoạn.\nHai đoạn đỏ xuất phát từ hai điểm khác nhau trên $AD$ cắt nhau tại một điểm trong khi và chỉ khi đầu mút dưới của đoạn xuất phát thấp hơn nằm ở phía phải đầu mút dưới của đoạn xuất phát cao hơn. Số giao điểm trong là $\\binom32\\binom62=3\\cdot15=45$, và kiểm tra bằng tọa độ cho thấy không có giao điểm nào thuộc về một đoạn đỏ thứ ba.\nXét đồ thị phẳng tạo bởi biên hình chữ nhật và các đoạn đỏ. Số đỉnh $V=12$ (điểm đánh dấu trên biên) $+45=57$. Số cạnh: biên có $7+1+1+3=12$ cạnh; $18$ đoạn đỏ bị $45$ giao điểm chia thành $18+2\\cdot45=108$ cạnh. Tổng số cạnh $E=120$.\nTheo công thức Euler, số mặt kể cả mặt ngoài là $E-V+2=120-57+2=65$. Vậy hình chữ nhật được chia thành $65-1=64$ phần.\nChọn A.",
  "type": "multiple_choice",
  "options": [
   "A. $64$",
   "B. $65$",
   "C. $66$",
   "D. $62$"
  ],
  "correctAnswer": "A"
 },
 {
  "id": 37,
  "type": "drag_drop",
  "content": "Xét cấp số nhân lùi vô hạn $a_1,a_2,a_3,\\ldots$ Một con kiến bắt đầu tại gốc tọa độ sau đó lần lượt di chuyển các đoạn $a_1,a_2,a_3,a_4,a_5,a_6$ theo các hướng tương ứng: chiều dương trục $Ox$, chiều dương trục $Oy$, chiều dương trục $Oz$, chiều âm trục $Ox$, chiều âm trục $Oy$, chiều âm trục $Oz$. Nó tiếp tục như vậy, cứ sau mỗi $6$ bước thì chu kì hướng lặp lại (tức là con kiến sẽ di chuyển $a_7$ theo chiều dương trục $Ox$, $a_8$ theo chiều dương trục $Oy$, ...). Biết rằng khi quá trình diễn ra vô hạn thì con kiến sẽ kết thúc ở điểm $(75,30,k)$. Giá trị của $k$ bằng [1].",
  "choices": [
   "$10$",
   "$9$",
   "$12$",
   "$15$"
  ],
  "correctAnswer": [
   "$12$"
  ],
  "explanation": "Gọi cấp số nhân có số hạng đầu $a_1$ và công bội $q$, $|q|<1$. Cộng các bước theo từng trục, tọa độ điểm cuối là tổng các cấp số nhân lùi vô hạn:\n$x=a_1-a_4+a_7-\\cdots=a_1(1-q^3+q^6-\\cdots)=\\dfrac{a_1}{1+q^3}=75$,\n$y=a_2-a_5+\\cdots=\\dfrac{a_1q}{1+q^3}=30$,\n$z=a_3-a_6+\\cdots=\\dfrac{a_1q^2}{1+q^3}=k$.\nChia hai đẳng thức đầu: $q=\\dfrac{30}{75}=\\dfrac25$. Khi đó $k=75q^2=75\\cdot\\dfrac4{25}=12$.\nKéo vào ô [1] số $12$."
 },
 {
  "id": 38,
  "content": "Cho cái lều như hình vẽ bên phải, trong đó phần dưới là một hình lăng trụ lục giác đều có chiều cao bằng $1$ và tâm là $O$; phần trên là hình chóp lục giác đều có cạnh bên bằng $3$ và đỉnh là $O'$.<br><img src='file/tsa17-cau38.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Xét tính đúng/sai của các mệnh đề sau.",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 255\" width=\"320\" height=\"255\" style=\"max-width:100%;height:auto\"><polygon points=\"65,135 115,108 195,108 250,135 195,165 115,165\" fill=\"rgba(219,39,119,.10)\"/><line x1=\"65\" y1=\"135\" x2=\"115\" y2=\"108\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"65\" y1=\"135\" x2=\"65\" y2=\"203\" stroke=\"#64748b\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"155\" y1=\"42\" x2=\"65\" y2=\"135\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"115\" y1=\"108\" x2=\"195\" y2=\"108\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"115\" y1=\"108\" x2=\"115\" y2=\"176\" stroke=\"#64748b\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"155\" y1=\"42\" x2=\"115\" y2=\"108\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"195\" y1=\"108\" x2=\"250\" y2=\"135\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"195\" y1=\"108\" x2=\"195\" y2=\"176\" stroke=\"#64748b\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"155\" y1=\"42\" x2=\"195\" y2=\"108\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"250\" y1=\"135\" x2=\"195\" y2=\"165\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"250\" y1=\"135\" x2=\"250\" y2=\"203\" stroke=\"#64748b\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"155\" y1=\"42\" x2=\"250\" y2=\"135\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"195\" y1=\"165\" x2=\"115\" y2=\"165\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"195\" y1=\"165\" x2=\"195\" y2=\"233\" stroke=\"#64748b\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"155\" y1=\"42\" x2=\"195\" y2=\"165\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"115\" y1=\"165\" x2=\"65\" y2=\"135\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"115\" y1=\"165\" x2=\"115\" y2=\"233\" stroke=\"#64748b\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"155\" y1=\"42\" x2=\"115\" y2=\"165\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"65\" y1=\"203\" x2=\"115\" y2=\"176\" stroke=\"#64748b\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"115\" y1=\"176\" x2=\"195\" y2=\"176\" stroke=\"#64748b\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"195\" y1=\"176\" x2=\"250\" y2=\"203\" stroke=\"#64748b\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"250\" y1=\"203\" x2=\"195\" y2=\"233\" stroke=\"#64748b\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"195\" y1=\"233\" x2=\"115\" y2=\"233\" stroke=\"#64748b\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"115\" y1=\"233\" x2=\"65\" y2=\"203\" stroke=\"#64748b\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"155\" y1=\"42\" x2=\"155\" y2=\"170\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"6 4\"/><circle cx=\"155\" cy=\"42\" r=\"3.2\" fill=\"#d97706\"/><text x=\"149\" y=\"34\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">O'</text><circle cx=\"155\" cy=\"170\" r=\"3.2\" fill=\"#d97706\"/><text x=\"163\" y=\"184\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">O</text><text x=\"215\" y=\"82\" font-size=\"15\" font-weight=\"700\" fill=\"#d97706\">3</text><text x=\"38\" y=\"178\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">1</text></svg></div>Đặt $h$ là chiều cao của hình chóp lục giác đều (khoảng cách từ $O'$ đến mặt trên của lăng trụ) và $s$ là cạnh đáy lục giác. Bán kính đường tròn ngoại tiếp lục giác đều bằng $s$, cạnh bên của hình chóp bằng $3$ nên $s^2+h^2=9$.\nDiện tích đáy lục giác đều là $\\dfrac{3\\sqrt3}{2}s^2=\\dfrac{3\\sqrt3}{2}(9-h^2)$. Thể tích lều gồm lăng trụ cao $1$ và hình chóp cao $h$:\n$V=\\dfrac{3\\sqrt3}{2}(9-h^2)\\left(1+\\dfrac h3\\right)=\\dfrac{\\sqrt3}{2}(9-h^2)(3+h)$.\nĐạo hàm của $(9-h^2)(3+h)$ là $9-6h-3h^2=-3(h^2+2h-3)$, bằng $0$ khi $h=1$ (với $h>0$), và đây là điểm cực đại. Vậy thể tích lớn nhất khi $h=1$, lúc đó $s=\\sqrt{9-1}=2\\sqrt2$.\na) Sai: $OO'=1+h$ (chiều cao lăng trụ cộng chiều cao hình chóp), nên khi thể tích lớn nhất $OO'=1+1=2\\ne\\dfrac52$.\nb) Sai: khi $h=1$, trung đoạn của đáy lục giác (khoảng cách từ tâm đáy đến mỗi cạnh) bằng $\\dfrac{s\\sqrt3}{2}=\\sqrt6$. Mặt bên của hình chóp nghiêng so với mặt phẳng đáy một góc $\\alpha$ với $\\tan\\alpha=\\dfrac{h}{\\sqrt6}=\\dfrac1{\\sqrt6}$, còn mặt bên của lăng trụ thẳng đứng, nên góc giữa hai mặt bên bằng $90^\\circ-\\alpha=\\arctan\\sqrt6\\approx67{,}8^\\circ\\ne30^\\circ$.\nKết luận: a) Sai, b) Sai.",
  "type": "true_false",
  "options": [],
  "propositions": [
   "a) Khi $OO'=\\dfrac52$ thì thể tích cái lều là lớn nhất.",
   "b) Khi thể tích cái lều lớn nhất thì góc giữa mặt bên của hình chóp và mặt bên của hình lăng trụ bằng $30^\\circ$."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "false"
  }
 },
 {
  "id": 39,
  "content": "Hai hình vuông $3\\times 3$ được đặt cạnh nhau sao cho chúng chung một cạnh dài $1$ như hình vẽ bên.<br><img src='file/tsa17-cau39.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Số cách phủ kín toàn bộ $18$ ô vuông bằng các hình $\\mathcal{S}$ có kích thước $2\\times 1$ bằng?",
  "explanation": "Hai hình vuông $3\\times3$ chỉ tiếp xúc nhau qua một cạnh chung dài $1$ ở hàng giữa. Nếu không có hình $\\mathcal S$ nào phủ qua cạnh chung này thì mỗi hình vuông $3\\times3$ gồm $9$ ô (số lẻ) phải được phủ riêng, không thể phủ bằng các hình $2$ ô. Vậy hình $\\mathcal S$ phủ qua cạnh chung là bắt buộc và duy nhất.\nSau khi đặt hình đó, mỗi phía còn lại là hình $3\\times3$ bỏ đi một ô góc ($8$ ô), và hai phía đối xứng nhau. Đếm số cách phủ một phía: xét ô ở hàng dưới, cột giữa. Nếu nó ghép ngang với ô góc dưới còn lại thì phần còn lại là hình chữ nhật $2\\times3$, có $3$ cách phủ. Nếu nó ghép dọc lên trên thì các ô còn lại bị ép buộc hoàn toàn, có $1$ cách phủ. Vậy mỗi phía có $3+1=4$ cách.\nTổng số cách phủ là $4\\cdot4=16$.\nChọn B.",
  "type": "multiple_choice",
  "options": [
   "A. $15$",
   "B. $16$",
   "C. $18$",
   "D. $20$"
  ],
  "correctAnswer": "B"
 },
 {
  "id": 40,
  "content": "Cho $(a_1,a_2,\\ldots,a_{10})$ là một hoán vị của $(1,2,\\ldots,10)$. Ta định nghĩa $S_n=a_1+a_2+\\cdots+a_n$, $n=\\overline{1,10}$. Số bộ $(a_1,a_2,\\ldots,a_{10})$ sao cho trong các số $S_1,S_2,\\ldots,S_{10}$ có đúng $5$ số chẵn bằng ......",
  "explanation": "Chỉ tính chẵn lẻ của các $a_i$ mới ảnh hưởng đến tính chẵn lẻ của $S_n$. Có $5$ số lẻ và $5$ số chẵn trong $1,\\ldots,10$.\nChia dãy thành các khối theo số lượng số lẻ đã xuất hiện: gọi $g_k$ là số số chẵn đứng sau số lẻ thứ $k$ (với $g_0$ là số số chẵn trước số lẻ đầu tiên), $k=0,\\ldots,5$. Ta có $g_0+g_1+\\cdots+g_5=5$. Trong khối $k$, các tổng $S_n$ có tính chẵn lẻ bằng tính chẵn lẻ của $k$; khối $0$ đóng góp $g_0$ số chẵn, khối $2$ đóng góp $1+g_2$, khối $4$ đóng góp $1+g_4$ (số $1$ là chính số lẻ mở đầu khối). Số lượng $S_n$ chẵn bằng $2+g_0+g_2+g_4$, cần bằng $5$, tức $g_0+g_2+g_4=3$ và $g_1+g_3+g_5=2$.\nSố nghiệm nguyên không âm của hai phương trình lần lượt là $\\binom{3+3-1}{2}=10$ và $\\binom{2+3-1}{2}=6$, cho $10\\cdot6=60$ mẫu chẵn lẻ. Với mỗi mẫu, xếp $5$ số lẻ vào các vị trí lẻ có $5!$ cách và $5$ số chẵn vào các vị trí chẵn có $5!$ cách.\nTổng số bộ là $60\\cdot5!\\cdot5!=60\\cdot120\\cdot120=864000$.\nĐáp án điền: $864000$.",
  "type": "fill_blank",
  "options": [],
  "correctAnswer": "864000"
 }
];
