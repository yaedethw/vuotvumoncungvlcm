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
  "content": "Điền các số nguyên thích hợp vào các chỗ trống.<br>Cho hàm số $y=-2\\sin\\dfrac{\\pi}{2}\\cos x+\\cos\\dfrac{\\pi}{2}\\sin x+1$.<br>Giá trị nhỏ nhất của hàm số bằng ________. Giá trị lớn nhất của hàm số bằng ________.",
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
   "a) Hàm số đạt cực đại tại điểm $x=-2$.",
   "b) Hàm số có ba điểm cực trị.",
   "c) Hàm số đồng biến trên mỗi khoảng $(1;2)$ và $(2;+\\infty)$."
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
   "a) $B'D'$ song song với $BD$.",
   "b) Góc giữa hai đường thẳng $AC$ và $B'D'$ bằng $60^\\circ$."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false"
  },
  "explanation": "Vì $BB'$ song song và bằng $DD'$, suy ra $BB'D'D$ là hình bình hành, do đó $B'D'$ song song với $BD$.\nVì $(AC,B'D')=(AC,BD)=90^\\circ$ (do $AD=AB=6$ nên $ABCD$ là hình thoi, suy ra $AC$ vuông góc với $BD$)."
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
  "explanation": "Vì $SO=6$, $S\\in Oz$ nên $S(0;0;6)$.\nSuy ra $z_S=6$.\nVì $BC=4$ nên $d(B;Ox)=2$.\nDo $AB=4$ nên $d(B;Oy)=2$.\nLại có $B\\in(Oxy)$ suy ra $B(-2;2;0)$ (do $x_B<0$).\nVậy $y_B=2$."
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
  "explanation": "Mặt cầu $(S)$ có tâm $I(1;-2;2)$.\nTheo đề bài ta có: $R=\\sqrt{1+4+4+m}=5\\Leftrightarrow m=16$."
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
  "explanation": "Mặt phẳng $(Oxz)$ có phương trình $y=0$ nên khoảng cách từ điểm $M$ đến mặt phẳng $(Oxz)$ là $2$.\nMặt phẳng $(Oyz)$ có phương trình $x=0$ nên khoảng cách từ điểm $M$ đến mặt phẳng $(Oyz)$ là $1$.\nKhoảng cách từ điểm $M$ đến mặt phẳng $(P)$ là: $\\dfrac{|1-2\\cdot 2+2\\cdot(-3)-3|}{\\sqrt{1+2^2+2^2}}=4$."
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
  "explanation": "Ta có $\\overrightarrow{DB}=\\overrightarrow{AB}-\\overrightarrow{AD}$ nên $\\overrightarrow{DB}=(4;-3;0)$.\nDo đó $BD=\\left|\\overrightarrow{DB}\\right|=\\sqrt{16+9}=5$."
 },
 {
  "id": 6213,
  "type": "fill_blank",
  "content": "<i>Điền số thập phân thích hợp vào chỗ trống và dùng dấu phẩy phân cách giữa phần nguyên và phần thập phân.</i><br>Cho mẫu số liệu có bảng tần số như sau:<br><table class='w-full max-w-xl mx-auto my-4 border-collapse text-center'><tr><td class='border border-gray-300 px-3 py-2'>Giá trị ($x_i$)</td><td class='border border-gray-300 px-3 py-2'>12</td><td class='border border-gray-300 px-3 py-2'>13</td><td class='border border-gray-300 px-3 py-2'>14</td><td class='border border-gray-300 px-3 py-2'>15</td><td class='border border-gray-300 px-3 py-2'>16</td></tr><tr><td class='border border-gray-300 px-3 py-2'>Tần số ($n_i$)</td><td class='border border-gray-300 px-3 py-2'>3</td><td class='border border-gray-300 px-3 py-2'>5</td><td class='border border-gray-300 px-3 py-2'>7</td><td class='border border-gray-300 px-3 py-2'>3</td><td class='border border-gray-300 px-3 py-2'>2</td></tr></table>Số trung bình của mẫu số liệu trên bằng ________.<br><i>Làm tròn kết quả đến hàng phần mười (nếu cần).</i>",
  "correctAnswer": "13,8",
  "explanation": "Số trung bình của mẫu số liệu là $\\overline{x}=\\dfrac{3\\cdot 12+5\\cdot 13+7\\cdot 14+3\\cdot 15+2\\cdot 16}{20}=13{,}8$."
 },
 {
  "id": 6214,
  "type": "multiple_choice",
  "content": "Số liệu về chiều cao của các cây giống sau khi trồng hai tháng được ghi lại ở bảng sau:<br><table class='w-full max-w-xl mx-auto my-4 border-collapse text-center'><tr><td class='border border-gray-300 px-3 py-2 font-bold'>Chiều cao (cm)</td><td class='border border-gray-300 px-3 py-2 font-bold'>[0;10)</td><td class='border border-gray-300 px-3 py-2 font-bold'>[10;20)</td><td class='border border-gray-300 px-3 py-2 font-bold'>[20;30)</td><td class='border border-gray-300 px-3 py-2 font-bold'>[30;40)</td><td class='border border-gray-300 px-3 py-2 font-bold'>[40;50)</td><td class='border border-gray-300 px-3 py-2 font-bold'>[50;60)</td></tr><tr><td class='border border-gray-300 px-3 py-2 font-bold'>Số cây</td><td class='border border-gray-300 px-3 py-2 font-bold'>3</td><td class='border border-gray-300 px-3 py-2 font-bold'>4</td><td class='border border-gray-300 px-3 py-2 font-bold'>10</td><td class='border border-gray-300 px-3 py-2 font-bold'>5</td><td class='border border-gray-300 px-3 py-2 font-bold'>4</td><td class='border border-gray-300 px-3 py-2 font-bold'>2</td></tr></table>Trung vị của mẫu số liệu trên là",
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
  "content": "<i>Điền số nguyên dương thích hợp vào chỗ trống.</i><br>Dự án chung cư Green C có tổng cộng 200 căn hộ. Nhà thầu muốn đánh giá hiệu quả công việc của đội ngũ thi công nội thất nên họ đã thu thập dữ liệu về thời gian (tính bằng ngày) để hoàn thành nội thất của từng căn hộ và lập được bảng kết quả như sau:<br><table class='w-full max-w-xl mx-auto my-4 border-collapse text-center'><tr><td class='border border-gray-300 px-3 py-2 font-bold'>Khoảng thời gian hoàn thành nội thất (ngày)</td><td class='border border-gray-300 px-3 py-2 font-bold'>Số căn hộ</td></tr><tr><td class='border border-gray-300 px-3 py-2'>[10;15)</td><td class='border border-gray-300 px-3 py-2'>30</td></tr><tr><td class='border border-gray-300 px-3 py-2'>[15;20)</td><td class='border border-gray-300 px-3 py-2'>60</td></tr><tr><td class='border border-gray-300 px-3 py-2'>[20;25)</td><td class='border border-gray-300 px-3 py-2'>80</td></tr><tr><td class='border border-gray-300 px-3 py-2'>[25;30)</td><td class='border border-gray-300 px-3 py-2'>30</td></tr></table>Khoảng biến thiên của mẫu số liệu ghép nhóm này là ________.",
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
   "a) $x_2=2x_1$.",
   "b) $a=b^{x_2}$.",
   "c) $b\\in\\left(0;\\dfrac{2}{5}\\right)$."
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
  "content": "Cho hàm số $f(x)=\\begin{cases}\\dfrac{x^3+1}{x^2}, & x\\ge 1\\\\ 4x+m, & x<1\\end{cases}$, với $m$ là hằng số. Biết hàm số $f(x)$ liên tục trên $\\mathbb{R}$. Giá trị của $\\int_{-1}^{2}f(x)\\mathrm{d}x$ bằng",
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
   "a) Đường tiệm cận đứng của $(C)$ là $x=-2$.",
   "b) Đường tiệm cận xiên của $(C)$ là $y=x-1$.",
   "c) Gọi $M'(x_2;y_2)$ là điểm đối xứng của $M(x_1;y_1)$ qua $I(2;1)$, ta có: $y_2=\\dfrac{x_2^2-3x_2+3}{x_2-2}$."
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
   "A. $k<-38$ hoặc $k>12$.",
   "B. $-38&lt;k<12$.",
   "C. $k<-12$ hoặc $k>38$.",
   "D. $-12&lt;k<38$."
  ],
  "correctAnswer": "A",
  "explanation": "Đường tròn $(C):x^2+y^2-6x+2y-15=0$ có tâm $I(3;-1)$, $R=5$.\nĐể đảm bảo an toàn cho các chuyến bay thì đường thẳng $d$ và đường tròn $(C)$ không có điểm chung.\nKhi đó: $d(I;d)>R\\Leftrightarrow\\dfrac{|3\\cdot3-4\\cdot(-1)+k|}{\\sqrt{3^2+(-4)^2}}>5\\Leftrightarrow|13+k|>25\\Leftrightarrow\\begin{cases}13+k>25\\\\13+k<-25\\end{cases}\\Leftrightarrow\\begin{cases}k>12\\\\k<-38\\end{cases}$."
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
  "explanation": "Dựng hình hộp $ABCD.A'B'C'D'$.\nTa có $BC'\\parallel AD'$ và $A'B'C'D'$ là hình thoi.\nGọi $A'B'=x\\Rightarrow B'D'=x\\sqrt{3}$ (vì $A'B'C'$ là tam giác đều).\nVì $BC'\\parallel AD'$ và $AB'\\perp BC'\\Rightarrow AB'\\perp AD'$ và $AB'^2=AA'^2+A'B'^2=x^2+4a^2$.\nVì $\\triangle AA'D'=\\triangle AA'B'\\Rightarrow AB'=AD'=\\sqrt{x^2+4a^2}$.\nTa có: $B'D'^2=AB'^2+AD'^2=2x^2+8a^2=3x^2\\Leftrightarrow x^2=8a^2\\Leftrightarrow x=2a\\sqrt{2}$.\nKhi đó, $S_{\\triangle ABC}=\\dfrac{(2a\\sqrt{2})^2\\sqrt{3}}{4}=2a^2\\sqrt{3}\\Rightarrow V_{ABC.A'B'C'}=2a^2\\sqrt{3}\\cdot2a=4a^3\\sqrt{3}$."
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
  "explanation": "Vì tung độ của hai điểm $A,B$ lần lượt bằng $3$ và $1$ đều dương nên $A,B$ nằm cùng phía đối với mặt phẳng $(Oxz)$.\nĐiểm $C(-1;-1;-7)$ là điểm đối xứng của $B$ qua mặt phẳng $(Oxz)$.\nTa có: $T=MA+MB=MA+MC\\ge AC=\\sqrt{9+16+144}=13$.\nDấu bằng xảy ra khi $M$ là giao điểm của $AC$ với mặt phẳng $(Oxz)$.\nVậy giá trị nhỏ nhất của biểu thức $T=MA+MB$ bằng $13$."
 },
 {
  "id": 6227,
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
  "explanation": "Gọi $x$ là số máy in xưởng nên sử dụng cho đơn đặt hàng in $45\\,000$ tờ quảng cáo ($x\\in\\mathbb{N}$, $0&lt;x\\le10$).\nTổng chi phí xưởng phải bỏ ra khi sử dụng $x$ máy in cho đơn hàng này là $f(x)=50x+\\dfrac{45000}{3600x}(60x+100)=50x+\\dfrac{1250}{x}+750$.\nTa có $f'(x)=50-\\dfrac{1250}{x^2}=0\\Leftrightarrow x=5$ hoặc $x=-5<0$ (loại).\nLập bảng biến thiên của hàm số $f(x)$ trên nửa khoảng $(0;10]$, ta thấy hàm số đạt giá trị nhỏ nhất tại $x=5$ và giá trị nhỏ nhất của hàm số khi đó là $f(5)=1\\,250$."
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
  "explanation": "Với $q$ là công bội của cấp số nhân, ta có $b=aq,\\ c=aq^2$ là các số tự nhiên nhỏ hơn $10$ và $c$ là số lẻ (do số nguyên tố có ba chữ số phải là số lẻ).\nNếu $q=1$ thì $a=b=c$ và $\\overline{abc}$ chia hết cho $3$, nên nó không là số nguyên tố.\nDo đó $q\\ne 1$.\nTừ những điều kiện trên ta có $\\overline{abc}\\in\\{139;\\ 931;\\ 421\\}$.\nVì $931$ chia hết cho $19$ nên nó không phải là số nguyên tố.\nVậy $S=\\{139;\\ 421\\}$ và tổng các phần tử của $S$ là $560$."
 },
 {
  "id": 6233,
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
  "explanation": "1) Đúng vì mặt cầu $(S)$ có tâm $I(2;2;-1)$.\nTa có $KA^2-KB^2=(\\overrightarrow{KA})^2-(\\overrightarrow{KB})^2=(\\overrightarrow{KI}+\\overrightarrow{IA})^2-(\\overrightarrow{KI}+\\overrightarrow{IB})^2=2\\overrightarrow{KI}\\cdot(\\overrightarrow{IA}-\\overrightarrow{IB})=2\\overrightarrow{KI}\\cdot\\overrightarrow{BA}=2\\cdot KI\\cdot BA\\cdot\\cos\\varphi$, với $\\varphi=(\\overrightarrow{KI},\\overrightarrow{BA})$.\n2) Đúng vì biểu thức $KA^2-KB^2$ đạt giá trị nhỏ nhất khi $\\varphi=180^\\circ$.\nVậy $\\min(KA^2-KB^2)=2\\cdot3\\cdot16\\cdot\\cos180^\\circ=-96$."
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
   "1) Chiều cao của lăng trụ $ABC.A'B'C'$ bằng $2$ cm.",
   "2) Khoảng cách từ điểm $C$ đến mặt phẳng $(ABB'A')$ bằng $6$ cm.",
   "3) Thể tích khối tứ diện $ACC'B'$ bằng $4\\text{ cm}^3$."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false",
   "2": "true"
  },
  "explanation": "1) Đúng vì kẻ $HE$ vuông góc với $AB$ thì góc giữa mặt phẳng $(ABB'A')$ và đáy là $\\widehat{A'EH}=45^\\circ$.\nVà $HE=\\dfrac{BC}{3}=2$ cm.\nDo đó $A'H=HE\\cdot\\tan45^\\circ=2$ cm, tức chiều cao của lăng trụ bằng $2$ cm.\n2) Sai vì $d(C,(ABB'A'))=3d(H,(ABB'A'))=3\\sqrt{2}$ cm $\\ne 6$ cm (không phải $CB=6$ cm).\n3) Đúng vì $V_{ACC'B'}=\\dfrac{1}{3}V_{ABC.A'B'C'}=\\dfrac{1}{3}\\cdot\\left(\\dfrac{1}{2}\\cdot2\\cdot6\\right)\\cdot2=4\\text{ cm}^3$."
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
  "explanation": "Điều kiện xác định: $\\begin{cases}x+8>0\\\\\\log_3(x+8)\\ne0\\\\7^x-1\\ne0\\end{cases} \\Leftrightarrow \\begin{cases}x>-8\\\\x\\ne-7\\\\x\\ne0\\end{cases}$, suy ra $D=(-8;-7)\\cup(-7;0)\\cup(0;+\\infty)$.\nPhương trình đã cho tương đương với $a=\\dfrac{1}{\\log_3(x+8)}+\\dfrac{1}{7^x-1}-x$ (*).\nXét hàm số $f(x)=\\dfrac{1}{\\log_3(x+8)}+\\dfrac{1}{7^x-1}-x$.\nTa có $f'(x)=\\dfrac{-1}{(x+8)\\ln3\\cdot\\log_3^2(x+8)}-\\dfrac{7^x\\ln7}{(7^x-1)^2}-1<0$ với mọi $x\\in D$, nên $f$ nghịch biến trên từng khoảng xác định.\nTrên $(-8;-7)$, $f$ giảm từ $\\lim_{x\\to(-8)^+}f(x)\\approx6,9999998$ xuống $-\\infty$;\ntrên mỗi khoảng $(-7;0)$ và $(0;+\\infty)$, $f$ giảm từ $+\\infty$ xuống $-\\infty$.\nDo đó phương trình (*) có hai nghiệm phân biệt khi $a\\ge\\lim_{x\\to(-8)^+}f(x)\\approx6,9999998$.\nMà $a\\in\\mathbb{Z}$ và $a\\in(-2025;2025)$ nên $a\\in\\{7;8;9;10;11;\\ldots;2023;2024\\}$.\nVậy có $2018$ giá trị của $a$ thỏa mãn bài toán."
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
