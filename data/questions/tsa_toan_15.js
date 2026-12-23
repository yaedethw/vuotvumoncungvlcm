// Câu hỏi của đề tsa_toan_15
(window.allExamsData = window.allExamsData || {})["tsa_toan_15"] = [
 {
  "id": 1,
  "content": "Trong không gian tọa độ $Oxyz$, bán kính $R$ của mặt cầu $(S): x^2+y^2+z^2=\\dfrac14$ là",
  "explanation": "Mặt cầu tâm $O$ có phương trình $x^2+y^2+z^2=R^2$.\nỞ đây $R^2=\\dfrac14$ nên $R=\\dfrac12$ (bán kính dương).\nKết luận: chọn D.",
  "type": "multiple_choice",
  "options": [
   "A. $R=2$",
   "B. $R=\\dfrac14$",
   "C. $R=4$",
   "D. $R=\\dfrac12$"
  ],
  "correctAnswer": "D"
 },
 {
  "id": 2,
  "content": "Cho cấp số nhân $(u_n)$ có $u_3=4$ và $u_6=-32$. Giá trị của $u_{10}$ bằng?",
  "explanation": "Gọi $q$ là công bội. Ta có $u_6=u_3q^3$, tức $-32=4q^3$, suy ra $q^3=-8$ và $q=-2$.\nVậy $u_{10}=u_6q^4=-32\\cdot(-2)^4=-32\\cdot16=-512$.\nKết luận: chọn D.",
  "type": "multiple_choice",
  "options": [
   "A. 512",
   "B. -1024",
   "C. 256",
   "D. -512"
  ],
  "correctAnswer": "D"
 },
 {
  "id": 3,
  "content": "Bất phương trình $\\log_3 x&lt;2$ có tập nghiệm là",
  "explanation": "Điều kiện: $x>0$.\nVới cơ số $3>1$, $\\log_3x&lt;2\\iff x&lt;3^2=9$.\nKết hợp điều kiện được $0&lt;x&lt;9$, tập nghiệm là $(0;9)$.\nKết luận: chọn D.",
  "type": "multiple_choice",
  "options": [
   "A. $(0;8)$",
   "B. $(-\\infty;9)$",
   "C. $(-\\infty;8)$",
   "D. $(0;9)$"
  ],
  "correctAnswer": "D"
 },
 {
  "id": 4,
  "content": "Cho hàm số $f(x)$ và $g(x)$ liên tục và đồng biến trên $\\mathbb{R}$. Biết rằng $f(x)$ luôn nhận giá trị dương còn $g(x)$ luôn nhận giá trị âm. Xét tính đúng/sai của các mệnh đề sau:",
  "explanation": "Xét một ví dụ cụ thể thỏa giả thiết: $f(x)=e^{2x}>0$ và $g(x)=-e^{-x}&lt;0$, cả hai đều liên tục và đồng biến trên $\\mathbb{R}$ (vì $g'(x)=e^{-x}>0$).\na) Sai: $g(x)&lt;0$ nên $\\ln[g(x)]$ không xác định, vế phải không có nghĩa (dù vế trái $\\ln[g(x)]^{2k}$ xác định vì $[g(x)]^{2k}>0$). Công thức đúng phải là $\\ln[g(x)]^{2k}=2k\\ln|g(x)|$.\nb) Sai: với ví dụ trên $\\dfrac{f(x)}{g(x)}=\\dfrac{e^{2x}}{-e^{-x}}=-e^{3x}$ là hàm nghịch biến.\nc) Sai: với ví dụ trên $f(x)g(x)=-e^{x}$ là hàm nghịch biến, không đồng biến.\nKết luận: a) Sai; b) Sai; c) Sai.",
  "type": "true_false",
  "options": [],
  "propositions": [
   "Với mọi số nguyên dương $k$ ta luôn có $\\ln[g(x)]^{2k}=2k\\ln[g(x)]$.",
   "Hàm số $y=\\dfrac{f(x)}{g(x)}$ là một hàm đồng biến trên $\\mathbb{R}$.",
   "Hàm số $y=f(x)g(x)$ là một hàm đồng biến trên $\\mathbb{R}$."
  ],
  "correctAnswer": {
   "0": "false",
   "1": "false",
   "2": "false"
  }
 },
 {
  "id": 5,
  "content": "Cho hàm số $f(x)=e^{-x}-4x$. Khẳng định nào sau đây là đúng?",
  "explanation": "$\\int e^{-x}\\,dx=-e^{-x}+C$ và $\\int(-4x)\\,dx=-2x^2+C$.\nCộng lại: $\\int f(x)\\,dx=-e^{-x}-2x^2+C$.\nKết luận: chọn B.",
  "type": "multiple_choice",
  "options": [
   "A. $\\int f(x)\\,dx=e^{-x}-4+C$",
   "B. $\\int f(x)\\,dx=-e^{-x}-2x^2+C$",
   "C. $\\int f(x)\\,dx=e^{-x}-2x^2+C$",
   "D. $\\int f(x)\\,dx=-e^{-x}-4+C$"
  ],
  "correctAnswer": "B"
 },
 {
  "id": 6,
  "content": "Bảng dưới thống kê độ tuổi tập thể dục thể thao hàng ngày trong một cụm dân cư.<br><table style='border-collapse:collapse;margin:14px auto;font-size:1rem;'><tr><th style='border:1px solid #9ca3af;padding:6px 14px;text-align:center;background:#eff6ff;font-weight:600;'>Độ tuổi</th><td style='border:1px solid #9ca3af;padding:6px 14px;text-align:center;'>[10; 20)</td><td style='border:1px solid #9ca3af;padding:6px 14px;text-align:center;'>[20; 30)</td><td style='border:1px solid #9ca3af;padding:6px 14px;text-align:center;'>[30; 40)</td><td style='border:1px solid #9ca3af;padding:6px 14px;text-align:center;'>[40; 50)</td><td style='border:1px solid #9ca3af;padding:6px 14px;text-align:center;'>[50; 60)</td></tr><tr><th style='border:1px solid #9ca3af;padding:6px 14px;text-align:center;background:#eff6ff;font-weight:600;'>Số người</th><td style='border:1px solid #9ca3af;padding:6px 14px;text-align:center;'>10</td><td style='border:1px solid #9ca3af;padding:6px 14px;text-align:center;'>6</td><td style='border:1px solid #9ca3af;padding:6px 14px;text-align:center;'>15</td><td style='border:1px solid #9ca3af;padding:6px 14px;text-align:center;'>19</td><td style='border:1px solid #9ca3af;padding:6px 14px;text-align:center;'>25</td></tr></table>Tính độ lệch chuẩn của mẫu số liệu trên (kết quả làm tròn đến hàng phần trăm).",
  "explanation": "Lấy giá trị đại diện là trung điểm các nhóm: $15;25;35;45;55$ với tần số $10;6;15;19;25$, tổng số người $n=75$.\nSố trung bình: $\\bar x=\\dfrac{15\\cdot10+25\\cdot6+35\\cdot15+45\\cdot19+55\\cdot25}{75}=\\dfrac{3055}{75}\\approx40{,}73$.\nPhương sai: $s^2=\\dfrac{1}{75}\\sum f_i(x_i-\\bar x)^2\\approx187{,}13$.\nĐộ lệch chuẩn: $s=\\sqrt{s^2}\\approx\\sqrt{187{,}13}\\approx13{,}68$.\nKết luận: chọn B.",
  "type": "multiple_choice",
  "options": [
   "A. $187{,}13$",
   "B. $13{,}68$",
   "C. $189{,}66$",
   "D. $13{,}77$"
  ],
  "correctAnswer": "B"
 },
 {
  "id": 7,
  "content": "Cho hàm số $y=-x^3+3x^2+9x-2$. Giá trị lớn nhất và nhỏ nhất của hàm số trên $[0;4]$ lần lượt là $M,m$. Khi đó, giá trị của $M\\cdot m$ bằng?",
  "explanation": "$y'=-3x^2+6x+9=-3(x-3)(x+1)$; trên $[0;4]$, $y'=0$ tại $x=3$.\nTính các giá trị: $y(0)=-2$, $y(3)=-27+27+27-2=25$, $y(4)=-64+48+36-2=18$.\nVậy $M=25$ (tại $x=3$), $m=-2$ (tại $x=0$), nên $M\\cdot m=25\\cdot(-2)=-50$.\nKết luận: chọn C.",
  "type": "multiple_choice",
  "options": [
   "A. 50",
   "B. -27",
   "C. -50",
   "D. 23"
  ],
  "correctAnswer": "C"
 },
 {
  "id": 8,
  "type": "drag_drop",
  "content": "Có 4 đường thẳng song song cắt 5 đường thẳng song song khác tạo thành những hình bình hành.<br><img src='file/tsa15-cau08.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Số hình bình hành được tạo thành là [1].",
  "choices": [
   "20",
   "9",
   "240",
   "60"
  ],
  "correctAnswer": [
   "60"
  ],
  "explanation": "Một hình bình hành được xác định bởi hai đường thẳng trong nhóm 4 đường song song và hai đường thẳng trong nhóm 5 đường song song còn lại.\nSố cách chọn: $C_4^2\\cdot C_5^2=6\\cdot10=60$.\nKết luận: ô [1] điền $60$."
 },
 {
  "id": 9,
  "content": "Cho hình lập phương $ABCD.A'B'C'D'$. Véc-tơ nào dưới đây bằng với véc-tơ $\\overrightarrow{AC}$?<br><img src='file/tsa15-cau09.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 225\" width=\"320\" height=\"225\" style=\"max-width:100%;height:auto\"><polygon points=\"80,190 248,142 248,32 80,80\" fill=\"rgba(217,119,6,.10)\" stroke=\"none\"/><line x1=\"80\" y1=\"190\" x2=\"200\" y2=\"190\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"200\" y1=\"190\" x2=\"248\" y2=\"142\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"248\" y1=\"142\" x2=\"128\" y2=\"142\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"128\" y1=\"142\" x2=\"80\" y2=\"190\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"80\" y1=\"80\" x2=\"200\" y2=\"80\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"200\" y1=\"80\" x2=\"248\" y2=\"32\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"248\" y1=\"32\" x2=\"128\" y2=\"32\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"128\" y1=\"32\" x2=\"80\" y2=\"80\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"80\" y1=\"190\" x2=\"80\" y2=\"80\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"200\" y1=\"190\" x2=\"200\" y2=\"80\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"248\" y1=\"142\" x2=\"248\" y2=\"32\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"128\" y1=\"142\" x2=\"128\" y2=\"32\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"80\" y1=\"190\" x2=\"248\" y2=\"142\" stroke=\"#d97706\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"80\" y1=\"80\" x2=\"248\" y2=\"32\" stroke=\"#d97706\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"80\" cy=\"190\" r=\"3.2\" fill=\"#d97706\"/><text x=\"64\" y=\"206\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><circle cx=\"200\" cy=\"190\" r=\"3.2\" fill=\"#d97706\"/><text x=\"206\" y=\"206\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><circle cx=\"248\" cy=\"142\" r=\"3.2\" fill=\"#d97706\"/><text x=\"256\" y=\"148\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text><circle cx=\"128\" cy=\"142\" r=\"3.2\" fill=\"#d97706\"/><text x=\"110\" y=\"138\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">D</text><circle cx=\"80\" cy=\"80\" r=\"3.2\" fill=\"#d97706\"/><text x=\"60\" y=\"74\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A'</text><circle cx=\"200\" cy=\"80\" r=\"3.2\" fill=\"#d97706\"/><text x=\"204\" y=\"72\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B'</text><circle cx=\"248\" cy=\"32\" r=\"3.2\" fill=\"#d97706\"/><text x=\"256\" y=\"28\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C'</text><circle cx=\"128\" cy=\"32\" r=\"3.2\" fill=\"#d97706\"/><text x=\"108\" y=\"26\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">D'</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: hai đường chéo mặt AC và A'C' (màu cam) song song, bằng nhau và cùng hướng</div></div>Trong hình lập phương, $ACC'A'$ là hình bình hành nên $\\overrightarrow{AC}$ và $\\overrightarrow{A'C'}$ cùng hướng và có độ dài bằng nhau.\nDo đó $\\overrightarrow{AC}=\\overrightarrow{A'C'}$. (Các véc-tơ còn lại khác hướng hoặc khác độ dài: $\\overrightarrow{BD}$ khác hướng, $\\overrightarrow{C'A'}$ ngược hướng, $\\overrightarrow{AC'}$ là đường chéo không gian, dài hơn.)\nKết luận: chọn B.",
  "type": "multiple_choice",
  "options": [
   "A. $\\overrightarrow{BD}$",
   "B. $\\overrightarrow{A'C'}$",
   "C. $\\overrightarrow{C'A'}$",
   "D. $\\overrightarrow{AC'}$"
  ],
  "correctAnswer": "B"
 },
 {
  "id": 10,
  "content": "Trong không gian $Oxyz$, phương trình đường thẳng $d$ đi qua điểm $M(2;1;-1)$ và có một véc-tơ chỉ phương $\\vec u=(1;-2;3)$ là",
  "explanation": "Đường thẳng qua $M(2;1;-1)$ với véc-tơ chỉ phương $\\vec u=(1;-2;3)$ có phương trình chính tắc\n$\\dfrac{x-2}{1}=\\dfrac{y-1}{-2}=\\dfrac{z+1}{3}$.\nKết luận: chọn B.",
  "type": "multiple_choice",
  "options": [
   "A. $\\dfrac{x-1}{2}=\\dfrac{y+2}{1}=\\dfrac{z-3}{-1}$",
   "B. $\\dfrac{x-2}{1}=\\dfrac{y-1}{-2}=\\dfrac{z+1}{3}$",
   "C. $\\dfrac{x+1}{2}=\\dfrac{y-2}{1}=\\dfrac{z+3}{-1}$",
   "D. $\\dfrac{x+2}{1}=\\dfrac{y+1}{-2}=\\dfrac{z-1}{3}$"
  ],
  "correctAnswer": "B"
 },
 {
  "id": 11,
  "content": "Trong không gian $Oxyz$, mặt phẳng $(Oxy)$ có phương trình là",
  "explanation": "Mặt phẳng $(Oxy)$ gồm các điểm có cao độ bằng $0$, nên phương trình là $z=0$.\nKết luận: chọn C.",
  "type": "multiple_choice",
  "options": [
   "A. $y=0$",
   "B. $x=0$",
   "C. $z=0$",
   "D. $x+y=0$"
  ],
  "correctAnswer": "C"
 },
 {
  "id": 12,
  "content": "Ước nguyên tố lớn nhất của $12345678$ bằng ____ (điền số nguyên dương thích hợp vào chỗ trống).",
  "explanation": "Phân tích thừa số nguyên tố: $12345678=2\\cdot3^2\\cdot47\\cdot14593$, và $14593$ là số nguyên tố (không chia hết cho số nguyên tố nào $\\le\\sqrt{14593}\\approx120$).\nƯớc nguyên tố lớn nhất là $14593$.\nKết luận: điền $14593$.",
  "type": "fill_blank",
  "options": [],
  "correctAnswer": "14593"
 },
 {
  "id": 13,
  "content": "Cho số thực $a>0$. Biểu thức $\\log(100a)$ bằng biểu thức nào dưới đây?",
  "explanation": "$\\log(100a)=\\log100+\\log a=2+\\log a$ (vì $\\log$ là logarit cơ số $10$).\nKết luận: chọn B.",
  "type": "multiple_choice",
  "options": [
   "A. $100\\log a$",
   "B. $2+\\log a$",
   "C. $100+\\log a$",
   "D. $2\\log a$"
  ],
  "correctAnswer": "B"
 },
 {
  "id": 14,
  "content": "Cho hình chóp $S.ABCD$ có $SA\\perp(ABCD)$ và đồng thời đáy là hình chữ nhật. Khi đó tính chất nào sau đây là đúng?<br><img src='file/tsa15-cau14.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>",
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 225\" width=\"320\" height=\"225\" style=\"max-width:100%;height:auto\"><polygon points=\"80,42 80,192 126,146\" fill=\"rgba(37,99,235,.10)\" stroke=\"none\"/><line x1=\"80\" y1=\"192\" x2=\"218\" y2=\"192\" stroke=\"#d97706\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"218\" y1=\"192\" x2=\"264\" y2=\"146\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"264\" y1=\"146\" x2=\"126\" y2=\"146\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"126\" y1=\"146\" x2=\"80\" y2=\"192\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"80\" y1=\"42\" x2=\"80\" y2=\"192\" stroke=\"#d97706\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"80\" y1=\"42\" x2=\"218\" y2=\"192\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"80\" y1=\"42\" x2=\"264\" y2=\"146\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"80\" y1=\"42\" x2=\"126\" y2=\"146\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"80\" y1=\"192\" x2=\"126\" y2=\"146\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><circle cx=\"80\" cy=\"42\" r=\"3.2\" fill=\"#d97706\"/><text x=\"64\" y=\"38\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">S</text><circle cx=\"80\" cy=\"192\" r=\"3.2\" fill=\"#d97706\"/><text x=\"64\" y=\"208\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><circle cx=\"218\" cy=\"192\" r=\"3.2\" fill=\"#d97706\"/><text x=\"225\" y=\"208\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><circle cx=\"264\" cy=\"146\" r=\"3.2\" fill=\"#d97706\"/><text x=\"272\" y=\"152\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text><circle cx=\"126\" cy=\"146\" r=\"3.2\" fill=\"#d97706\"/><text x=\"108\" y=\"142\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">D</text><text x=\"30\" y=\"120\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\">SA ⊥ (ABCD)</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: AB vuông góc với SA và với AD (hai đường trong mặt phẳng (SAD))</div></div>Vì $SA\\perp(ABCD)$ nên $SA\\perp AB$. Đáy $ABCD$ là hình chữ nhật nên $AB\\perp AD$.\n$AB$ vuông góc với hai đường thẳng cắt nhau $SA, AD$ của mặt phẳng $(SAD)$, do đó $AB\\perp(SAD)$.\nKết luận: chọn A.",
  "type": "multiple_choice",
  "options": [
   "A. $AB\\perp(SAD)$",
   "B. $BD\\perp(SAC)$",
   "C. $AC\\perp(SBD)$",
   "D. $BC\\perp(SDC)$"
  ],
  "correctAnswer": "A"
 },
 {
  "id": 15,
  "type": "drag_drop",
  "content": "Cho hàm số $y=f(x)$ và $y=g(x)$ có đồ thị như hình vẽ.<br><img src='file/tsa15-cau15.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>1) Diện tích phần màu hồng là [1].<br>2) Diện tích phần màu xám là [2].",
  "choices": [
   "$\\int_a^b |g(x)|\\,dx$",
   "$\\int_b^c g(x)\\,dx$",
   "$\\int_c^b g(x)\\,dx$",
   "$\\int_a^b f(x)\\,dx$"
  ],
  "correctAnswer": [
   "$\\int_a^b |g(x)|\\,dx$",
   "$\\int_b^c g(x)\\,dx$"
  ],
  "explanation": "Phần màu hồng là miền giới hạn bởi đồ thị $y=g(x)$ và trục hoành trên đoạn $[a;b]$: trên $[a;b]$ đồ thị $g$ nằm cả phía trên lẫn phía dưới trục hoành, nên diện tích bằng $\\int_a^b|g(x)|\\,dx$.\nPhần màu xám là miền giới hạn bởi đồ thị $y=g(x)$ và trục hoành trên đoạn $[b;c]$, nơi $g(x)\\ge0$, nên diện tích bằng $\\int_b^c g(x)\\,dx$.\nKết luận: ô [1] điền $\\int_a^b|g(x)|\\,dx$; ô [2] điền $\\int_b^c g(x)\\,dx$."
 },
 {
  "id": 16,
  "content": "Hình vẽ bên là một phần của đồ thị hàm số nào?<br><img src='file/tsa15-cau16.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>",
  "explanation": "Từ đồ thị: khi $x&lt;0$ hàm hằng bằng $-1$; đồ thị cắt trục hoành tại $x=1$ và khi $x\\to+\\infty$ thì $y\\to1$.\nKiểm tra phương án A: $y=\\dfrac{x-1}{|x|+1}$. Với $x&lt;0$: $y=\\dfrac{x-1}{-x+1}=-1$ (hằng). Với $x\\ge0$: $y=\\dfrac{x-1}{x+1}$, bằng $0$ tại $x=1$ và tiến tới $1$ khi $x\\to+\\infty$. Đúng với đồ thị.\nCác phương án khác không thỏa: B không hằng khi $x&lt;0$; C bằng $0$ tại $x=0$; D bằng $0$ tại $x=-1$ và âm khi $x$ lớn.\nKết luận: chọn A.",
  "type": "multiple_choice",
  "options": [
   "A. $y=\\dfrac{x-1}{|x|+1}$",
   "B. $y=\\dfrac{x-1}{|x+1|}$",
   "C. $y=\\dfrac{x}{|x|+1}$",
   "D. $y=\\dfrac{-x-1}{|x|+1}$"
  ],
  "correctAnswer": "A"
 },
 {
  "id": 17,
  "content": "Số cách chia một hình chữ nhật $20\\times24$ thành các hình chữ nhật $4\\times5$ là ____ (điền số nguyên dương thích hợp vào chỗ trống).",
  "explanation": "Giả sử các hình chữ nhật $4\\times5$ đặt cạnh song song với hình $20\\times24$ (chiều cao $20$, chiều rộng $24$).\nXét các hình nhỏ chạm cạnh trái: chúng xếp chồng phủ hết chiều cao $20$, mỗi hình chiếm chiều cao $4$ (nằm ngang, rộng $5$) hoặc $5$ (dựng đứng, rộng $4$). Vì $4a+5b=20$ chỉ có nghiệm $(a,b)=(5,0)$ hoặc $(0,4)$, các hình chạm cạnh trái cùng một loại và lấp đầy một dải dọc có chiều rộng $5$ hoặc $4$.\nBỏ dải này đi, phần còn lại vẫn là hình chữ nhật cao $20$; lặp lại lập luận, toàn bộ hình được chia thành các dải dọc rộng $4$ hoặc $5$.\nVậy số cách chia bằng số cách viết $24$ thành tổng các số $4,5$ theo thứ tự: $24=5+5+5+5+4$ có $5$ vị trí cho dải rộng $4$, và $24=4+4+4+4+4+4$ có $1$ cách. Tổng cộng $5+1=6$ cách.\nKết luận: điền $6$.",
  "type": "fill_blank",
  "options": [],
  "correctAnswer": "6"
 },
 {
  "id": 18,
  "content": "Cho hàm số $y=f(x)$ có bảng biến thiên như sau<br><img src='file/tsa15-cau18.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Tổng số đường tiệm cận đứng và tiệm cận ngang của đồ thị hàm số bằng",
  "explanation": "Từ bảng biến thiên: khi $x\\to-\\infty$ thì $y\\to3$ nên đồ thị có tiệm cận ngang $y=3$.\nKhi $x\\to-1^-$ thì $y\\to+\\infty$ nên đồ thị có tiệm cận đứng $x=-1$.\nNgoài ra không còn tiệm cận nào khác (khi $x\\to+\\infty$, $y\\to+\\infty$).\nTổng số đường tiệm cận là $1+1=2$.\nKết luận: chọn C.",
  "type": "multiple_choice",
  "options": [
   "A. 4",
   "B. 1",
   "C. 2",
   "D. 3"
  ],
  "correctAnswer": "C"
 },
 {
  "id": 19,
  "content": "Một đội 20 thợ thủ công được chia đều vào 5 tổ. Trong mỗi ngày, mỗi người thợ làm được 4 hoặc 5 sản phẩm. Sản phẩm mỗi tổ trong một ngày được thể hiện bằng biểu đồ như hình vẽ bên. Biết rằng có một tổ đã thống kê chưa đúng. Hỏi tổ đó là tổ nào?<br><img src='file/tsa15-cau19.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>",
  "explanation": "Đội có $20$ thợ chia đều vào $5$ tổ nên mỗi tổ có $4$ người. Mỗi người làm $4$ hoặc $5$ sản phẩm nên một tổ làm được từ $4\\cdot4=16$ đến $4\\cdot5=20$ sản phẩm.\nBiểu đồ ghi tổ 1: $17$, tổ 2: $19$, tổ 3: $19$, tổ 4: $21$, tổ 5: $20$. Chỉ có tổ 4 ghi $21>20$, không thể xảy ra.\nKết luận: chọn C (Tổ 4).",
  "type": "multiple_choice",
  "options": [
   "A. Tổ 6",
   "B. Tổ 5",
   "C. Tổ 4",
   "D. Tổ 3"
  ],
  "correctAnswer": "C"
 },
 {
  "id": 20,
  "content": "Cho hàm số $y=f(x)$ có đạo hàm tại $x_0$ là $f'(x_0)$. Mệnh đề nào sau đây sai?",
  "explanation": "Theo định nghĩa đạo hàm, A, B, C đều đúng (C là trường hợp riêng của B với $h=\\Delta x$).\nPhương án D sai vì tử số phải là $f(x)-f(x_0)$, không phải $f(x+x_0)-f(x_0)$.\nKết luận: chọn D.",
  "type": "multiple_choice",
  "options": [
   "A. $f'(x_0)=\\lim\\limits_{x\\to x_0}\\dfrac{f(x)-f(x_0)}{x-x_0}$",
   "B. $f'(x_0)=\\lim\\limits_{\\Delta x\\to0}\\dfrac{f(x_0+\\Delta x)-f(x_0)}{\\Delta x}$",
   "C. $f'(x_0)=\\lim\\limits_{h\\to0}\\dfrac{f(x_0+h)-f(x_0)}{h}$",
   "D. $f'(x_0)=\\lim\\limits_{x\\to x_0}\\dfrac{f(x+x_0)-f(x_0)}{x-x_0}$"
  ],
  "correctAnswer": "D"
 },
 {
  "id": 21,
  "content": "Cho tam giác $ABC$ không là tam giác vuông. Kết quả nào dưới đây là sai?",
  "explanation": "$A,B,C$ là ba góc của tam giác nên $0&lt;A,B,C&lt;\\pi$, do đó $\\sin A,\\sin B,\\sin C>0$ và $\\sin A\\sin B\\sin C>0$. Mệnh đề B khẳng định tích này âm nên sai.\nCác mệnh đề còn lại đúng vì $\\dfrac A2,\\dfrac B2,\\dfrac C2$ là góc nhọn nên cosin, tang của chúng đều dương, và $\\sin A+\\sin B+\\sin C>0$.\nKết luận: chọn B.",
  "type": "multiple_choice",
  "options": [
   "A. $\\cos\\dfrac A2\\cdot\\cos\\dfrac B2\\cdot\\cos\\dfrac C2>0$",
   "B. $\\sin A\\cdot\\sin B\\cdot\\sin C&lt;0$",
   "C. $\\tan\\dfrac A2+\\tan\\dfrac B2+\\tan\\dfrac C2>0$",
   "D. $\\sin A+\\sin B+\\sin C>0$"
  ],
  "correctAnswer": "B"
 },
 {
  "id": 22,
  "content": "Xếp ngẫu nhiên 6 bạn Trang, Anh, Nam, Thúy, Dũng, Thành vào một dãy ghế có 6 chỗ ngồi. Tính xác suất để Trang và Anh luôn ngồi cạnh nhau?",
  "explanation": "Số cách xếp $6$ bạn: $6!=720$.\nCoi Trang và Anh là một khối: có $5!$ cách xếp khối này với $4$ bạn còn lại, và $2!$ cách xếp Trang, Anh trong khối, tức $2!\\cdot5!=240$ cách.\nXác suất cần tìm: $\\dfrac{240}{720}=\\dfrac13$.\nKết luận: chọn C.",
  "type": "multiple_choice",
  "options": [
   "A. $\\dfrac1{15}$",
   "B. $\\dfrac23$",
   "C. $\\dfrac13$",
   "D. $\\dfrac16$"
  ],
  "correctAnswer": "C"
 },
 {
  "id": 23,
  "content": "Số điểm biểu diễn góc $x=\\dfrac{3\\pi}{4}+\\dfrac{k\\pi}{7}$ với $k\\in\\mathbb{Z}$ trên đường tròn lượng giác là ____ (điền số nguyên dương thích hợp vào chỗ trống).",
  "explanation": "Hai góc $\\dfrac{3\\pi}{4}+\\dfrac{k\\pi}{7}$ và $\\dfrac{3\\pi}{4}+\\dfrac{k'\\pi}{7}$ biểu diễn cùng một điểm khi hiệu của chúng là bội của $2\\pi$, tức $\\dfrac{(k-k')\\pi}{7}=2m\\pi$, hay $k-k'=14m$.\nVậy các điểm phân biệt ứng với $k=0,1,\\ldots,13$: có $14$ điểm.\nKết luận: điền $14$.",
  "type": "fill_blank",
  "options": [],
  "correctAnswer": "14"
 },
 {
  "id": 24,
  "content": "Gieo một đồng tiền cân đối và đồng chất bốn lần. Xác suất để cả bốn lần xuất hiện mặt sấp là",
  "explanation": "Mỗi lần gieo có $2$ khả năng, bốn lần gieo có $2^4=16$ kết quả đồng khả năng, trong đó chỉ có $1$ kết quả cả bốn lần đều sấp.\nXác suất là $\\dfrac{1}{16}$.\nKết luận: chọn C.",
  "type": "multiple_choice",
  "options": [
   "A. $\\dfrac6{16}$",
   "B. $\\dfrac4{16}$",
   "C. $\\dfrac1{16}$",
   "D. $\\dfrac2{16}$"
  ],
  "correctAnswer": "C"
 },
 {
  "id": 25,
  "content": "Cho hàm số bậc ba $y=f(x)$ có đồ thị như hình vẽ bên.<br><img src='file/tsa15-cau25.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Xét tính đúng/sai của các mệnh đề sau:",
  "explanation": "Từ đồ thị: hàm bậc ba có cực đại tại $x\\approx0{,}4$ với giá trị khoảng $-0{,}6$, cực tiểu tại $x=2$ với giá trị khoảng $-1{,}7$, cắt trục tung tại $(0;-1)$ và cắt trục hoành tại $x=3$.\na) Đúng: đồ thị có một điểm cực đại và một điểm cực tiểu.\nb) Đúng: giao điểm với trục tung là $(0;-1)$.\nc) Sai: $g(x)=\\dfrac{1}{f(x)+1}$ có tiệm cận đứng tại các nghiệm của $f(x)=-1$. Đường thẳng $y=-1$ cắt đồ thị tại $3$ điểm ($x=0$, một điểm trong $(0{,}4;2)$, một điểm trong $(2;3)$) nên có $3$ tiệm cận đứng; thêm tiệm cận ngang $y=0$ khi $x\\to\\pm\\infty$. Tổng cộng $4$ đường tiệm cận, không phải $3$.\nd) Sai: $f(x)&lt;0$ khi $x&lt;3$ và $f(x)>0$ khi $x>3$, nên $x^2f(x)\\le0$ khi $x\\le3$ và $x^2f(x)$ tăng từ $0$ đến $+\\infty$ khi $x>3$ (cả $x^2$ và $f(x)$ đều tăng, dương). Phương trình $x^2f(x)=2025$ có đúng $1$ nghiệm, không phải $2$.\nKết luận: a) Đúng; b) Đúng; c) Sai; d) Sai.",
  "type": "true_false",
  "options": [],
  "propositions": [
   "Hàm số $f(x)$ có hai điểm cực trị.",
   "Giao điểm của đồ thị hàm số với trục tung là điểm có tọa độ $(0;-1)$.",
   "Đồ thị hàm số $g(x)=\\dfrac{1}{f(x)+1}$ có tất cả 3 đường tiệm cận.",
   "Phương trình $x^2\\cdot f(x)-2025=0$ có tất cả 2 nghiệm thực phân biệt."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "true",
   "2": "false",
   "3": "false"
  }
 },
 {
  "id": 26,
  "type": "drag_drop",
  "content": "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh bằng 1. Tam giác $SAB$ đều và nằm trong mặt phẳng vuông góc với đáy $(ABCD)$. Khoảng cách $d$ từ $A$ đến $(SCD)$ là [1].",
  "choices": [
   "$d=\\sqrt2$",
   "$d=1$",
   "$d=\\dfrac{\\sqrt{21}}{7}$",
   "$d=\\dfrac{2\\sqrt3}{3}$"
  ],
  "correctAnswer": [
   "$d=\\dfrac{\\sqrt{21}}{7}$"
  ],
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 232\" width=\"320\" height=\"232\" style=\"max-width:100%;height:auto\"><polygon points=\"116,82 116,198 186,160\" fill=\"rgba(217,119,6,.12)\" stroke=\"none\"/><polygon points=\"116,82 252,160 120,160\" fill=\"rgba(37,99,235,.08)\" stroke=\"none\"/><line x1=\"50\" y1=\"198\" x2=\"182\" y2=\"198\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"182\" y1=\"198\" x2=\"252\" y2=\"160\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"252\" y1=\"160\" x2=\"120\" y2=\"160\" stroke=\"#d97706\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"120\" y1=\"160\" x2=\"50\" y2=\"198\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"116\" y1=\"82\" x2=\"50\" y2=\"198\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"116\" y1=\"82\" x2=\"182\" y2=\"198\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"116\" y1=\"82\" x2=\"252\" y2=\"160\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"116\" y1=\"82\" x2=\"120\" y2=\"160\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"116\" y1=\"82\" x2=\"116\" y2=\"198\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"116\" y1=\"198\" x2=\"186\" y2=\"160\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"116\" y1=\"82\" x2=\"186\" y2=\"160\" stroke=\"#d97706\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"116\" y1=\"198\" x2=\"171\" y2=\"143\" stroke=\"#dc2626\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><circle cx=\"50\" cy=\"198\" r=\"3.2\" fill=\"#d97706\"/><text x=\"34\" y=\"214\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><circle cx=\"182\" cy=\"198\" r=\"3.2\" fill=\"#d97706\"/><text x=\"189\" y=\"214\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><circle cx=\"252\" cy=\"160\" r=\"3.2\" fill=\"#d97706\"/><text x=\"260\" y=\"168\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text><circle cx=\"120\" cy=\"160\" r=\"3.2\" fill=\"#d97706\"/><text x=\"102\" y=\"158\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">D</text><circle cx=\"116\" cy=\"198\" r=\"3.2\" fill=\"#d97706\"/><text x=\"112\" y=\"216\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">M</text><circle cx=\"186\" cy=\"160\" r=\"3.2\" fill=\"#d97706\"/><text x=\"192\" y=\"154\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">N</text><circle cx=\"116\" cy=\"82\" r=\"3.2\" fill=\"#d97706\"/><text x=\"110\" y=\"72\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">S</text><circle cx=\"171\" cy=\"143\" r=\"3.2\" fill=\"#d97706\"/><text x=\"149\" y=\"139\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">H</text><text x=\"58\" y=\"140\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\">SM = √3/2</text><text x=\"196\" y=\"196\" font-size=\"13\" font-weight=\"600\" fill=\"#475569\">MN = 1</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: M, N là trung điểm AB, CD; MH ⊥ SN là khoảng cách cần tìm (tam giác SMN vuông tại M)</div></div>Gọi $M,N$ lần lượt là trung điểm của $AB,CD$. Tam giác $SAB$ đều cạnh $1$ nên $SM=\\dfrac{\\sqrt3}{2}$; $MN=1$ và $MN\\perp CD$.\nVì $(SAB)\\perp(ABCD)$ và $SM\\perp AB$ nên $SM\\perp(ABCD)$, do đó $SM\\perp MN$: tam giác $SMN$ vuông tại $M$. Lại có $CD\\perp MN$ và $CD\\perp SM$ nên $CD\\perp(SMN)$, suy ra $(SCD)\\perp(SMN)$ theo giao tuyến $SN$.\nVì $AB\\parallel CD$ nên khoảng cách từ $A$ đến $(SCD)$ bằng khoảng cách từ $M$ đến $(SCD)$, tức độ dài đường cao $MH$ hạ từ $M$ xuống $SN$ trong tam giác vuông $SMN$:\n$d=MH=\\dfrac{SM\\cdot MN}{\\sqrt{SM^2+MN^2}}=\\dfrac{\\sqrt3/2}{\\sqrt{3/4+1}}=\\dfrac{\\sqrt3}{\\sqrt7}=\\dfrac{\\sqrt{21}}{7}$.\nKết luận: ô [1] điền $d=\\dfrac{\\sqrt{21}}{7}$."
 },
 {
  "id": 27,
  "content": "Số lớn nhất mà một bạn có thể tạo ra khi sử dụng mỗi chữ số $1,2,6$ không quá một lần cùng với các phép toán $+,-,\\times,/$ và dấu ngoặc là ____ (điền số nguyên dương thích hợp vào chỗ trống). Lưu ý rằng không được phép ghép các chữ số lại với nhau.",
  "explanation": "Ta xét các cách dùng cả ba chữ số $1,2,6$ (dùng ít hơn thì giá trị lớn nhất chỉ là $6\\cdot2=12$).\nCách đạt $18$: $(2+1)\\times6=18$.\nKhông thể lớn hơn: xét phép toán cuối cùng. Nếu là phép nhân của một số với tổng/hiệu của hai số còn lại thì giá trị lớn nhất là $(2+1)\\times6=18$ (các trường hợp khác như $(6+1)\\times2=14$, $(6+2)\\times1=8$ đều nhỏ hơn). Nếu là tích ba số thì bằng $12$; nếu có phép cộng/trừ ở ngoài cùng thì tối đa $6\\times2+1=13$; nếu có phép chia thì mẫu số (dạng hiệu hai số nguyên hoặc một chữ số) có trị tuyệt đối ít nhất $1$ khi tử số là tích/tổng lớn nhất, hoặc biểu thức có dạng $\\dfrac{x}{y/z}=\\dfrac{xz}{y}\\le\\dfrac{6\\cdot2}{1}=12$, đều không vượt $18$.\nVậy số lớn nhất tạo được là $18$.\nKết luận: điền $18$.",
  "type": "fill_blank",
  "options": [],
  "correctAnswer": "18"
 },
 {
  "id": 28,
  "content": "Một người có 10 đôi giày khác nhau và trong lúc đi du lịch vội quá nên đã lấy ngẫu nhiên 4 chiếc. Tính xác suất để trong 4 chiếc giày lấy ra có ít nhất một đôi.",
  "explanation": "Tổng số cách lấy $4$ chiếc từ $20$ chiếc giày: $C_{20}^4=4845$.\nSố cách lấy không được đôi nào: chọn $4$ đôi trong $10$ đôi rồi lấy $1$ chiếc từ mỗi đôi: $C_{10}^4\\cdot2^4=210\\cdot16=3360$.\nXác suất có ít nhất một đôi: $1-\\dfrac{3360}{4845}=\\dfrac{1485}{4845}=\\dfrac{99}{323}$.\nKết luận: chọn D.",
  "type": "multiple_choice",
  "options": [
   "A. $\\dfrac37$",
   "B. $\\dfrac{13}{64}$",
   "C. $\\dfrac{224}{323}$",
   "D. $\\dfrac{99}{323}$"
  ],
  "correctAnswer": "D"
 },
 {
  "id": 29,
  "type": "drag_drop",
  "content": "Số giá trị nguyên của $m\\in[0;2024]$ để hàm số $y=\\sin\\left(\\dfrac{2x}{x^2+2x+m^2+3}\\right)$ có tập xác định là $\\mathcal{D}=\\mathbb{R}$ bằng [1].",
  "choices": [
   "2024",
   "1",
   "2025",
   "0"
  ],
  "correctAnswer": [
   "2025"
  ],
  "explanation": "Hàm số xác định trên $\\mathbb{R}$ khi mẫu số khác $0$ với mọi $x$: $x^2+2x+m^2+3=(x+1)^2+m^2+2>0$ với mọi $x$ và mọi $m$.\nVậy mọi giá trị nguyên $m\\in[0;2024]$ đều thỏa, có $2025$ giá trị.\nKết luận: ô [1] điền $2025$."
 },
 {
  "id": 30,
  "content": "Cho hàm số $f(x)=\\dfrac{x^2}{1+x^2}$, đặt $A=\\sum\\limits_{i=1}^{36}f(i)$ và $B=\\sum\\limits_{i=1}^{36}f\\left(\\dfrac1i\\right)$, giá trị của $A+B$ bằng ____ (điền số nguyên dương thích hợp vào chỗ trống).",
  "explanation": "Với mỗi $i\\ge1$: $f(i)+f\\left(\\dfrac1i\\right)=\\dfrac{i^2}{1+i^2}+\\dfrac{1/i^2}{1+1/i^2}=\\dfrac{i^2}{1+i^2}+\\dfrac{1}{i^2+1}=1$.\nCộng theo $i=1,\\ldots,36$: $A+B=36\\cdot1=36$.\nKết luận: điền $36$.",
  "type": "fill_blank",
  "options": [],
  "correctAnswer": "36"
 },
 {
  "id": 31,
  "content": "Cho dãy số $\\{a_n\\}$ xác định bởi $\\begin{cases}a_1=\\dfrac12,\\ a_2=1\\\\ a_n=\\dfrac{1+a_{n-1}}{a_{n-2}}\\end{cases}$ (với $n\\ge3$). Tích $a_1a_2a_3\\cdots a_{2023}$ có thể viết dưới dạng $a^b\\cdot c^d\\cdot e^f$, trong đó $a,b,c,d,e,f$ là các số nguyên dương và $a,c,e$ là các số nguyên tố. Giá trị của $a+b+c+d+e+f$ bằng ____ (điền số nguyên dương thích hợp vào chỗ trống).",
  "explanation": "Tính các số hạng đầu: $a_1=\\dfrac12$, $a_2=1$, $a_3=\\dfrac{1+a_2}{a_1}=4$, $a_4=\\dfrac{1+a_3}{a_2}=5$, $a_5=\\dfrac{1+a_4}{a_3}=\\dfrac32$, $a_6=\\dfrac{1+a_5}{a_4}=\\dfrac12=a_1$, $a_7=\\dfrac{1+a_6}{a_5}=1=a_2$.\nVậy dãy tuần hoàn chu kì $5$. Tích một chu kì: $\\dfrac12\\cdot1\\cdot4\\cdot5\\cdot\\dfrac32=15$.\nVì $2023=5\\cdot404+3$ nên $a_1a_2\\cdots a_{2023}=15^{404}\\cdot(a_1a_2a_3)=15^{404}\\cdot2=2^1\\cdot3^{404}\\cdot5^{404}$.\nVậy $a+b+c+d+e+f=2+1+3+404+5+404=819$.\nKết luận: điền $819$.",
  "type": "fill_blank",
  "options": [],
  "correctAnswer": "819"
 },
 {
  "id": 32,
  "type": "drag_drop",
  "content": "Trên mặt phẳng tọa độ cho hai đường tròn có phương trình là $(C_1):(x-8)^2+(y-2)^2=4$, $(C_2):(x-3)^2+(y+4)^2=4$, và đường thẳng $y=x$. Điểm $A$ nằm trên đường tròn $(C_1)$, điểm $B$ nằm trên đường tròn $(C_2)$. Điểm $P$ nằm trên trục $Ox$, và điểm $Q$ nằm trên đường thẳng $y=x$.<br><img src='file/tsa15-cau32.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Giá trị nhỏ nhất của $AP+PQ+QB$ bằng [1].",
  "choices": [
   "8",
   "9",
   "10",
   "11"
  ],
  "correctAnswer": [
   "9"
  ],
  "explanation": "$(C_1)$ có tâm $I_1(8;2)$, $(C_2)$ có tâm $I_2(3;-4)$, cùng bán kính $2$.\nLấy đối xứng $(C_1)$ qua trục $Ox$ được đường tròn tâm $I_1'(8;-2)$; lấy đối xứng $(C_2)$ qua đường thẳng $y=x$ được đường tròn tâm $I_2'(-4;3)$, vẫn bán kính $2$. Khi đó $AP=A'P$ và $BQ=B'Q$ với $A',B'$ là ảnh của $A,B$, nên $AP+PQ+QB=A'P+PQ+QB'\\ge A'B'$ (đường gấp khúc không ngắn hơn đoạn thẳng), và $A'B'\\ge I_1'I_2'-2-2$.\n$I_1'I_2'=\\sqrt{(8+4)^2+(-2-3)^2}=\\sqrt{144+25}=13$, nên $AP+PQ+QB\\ge13-4=9$.\nDấu bằng đạt được khi $A',P,Q,B'$ thẳng hàng trên đoạn $I_1'I_2'$: đoạn này cắt $Ox$ tại $P\\left(\\dfrac{16}{5};0\\right)$ rồi cắt $y=x$ tại $Q\\left(\\dfrac{16}{17};\\dfrac{16}{17}\\right)$ đúng thứ tự, nên giá trị nhỏ nhất là $9$.\nKết luận: ô [1] điền $9$."
 },
 {
  "id": 33,
  "content": "Cho hai tập con của tập các số tự nhiên $A=\\{a,b,c\\}$, $B=\\{\\log_2 a,\\log_2 b,\\log_2 c\\}$. Biết rằng $a+b=24$ và tổng các phần tử của tập $B$ bằng 12. Khi đó tổng các phần tử của tập $A$ bằng ____ (điền số nguyên dương thích hợp vào chỗ trống).",
  "explanation": "Tổng các phần tử của $B$ bằng $12$ nên $\\log_2a+\\log_2b+\\log_2c=12$, tức $abc=2^{12}=4096$.\n$a,b$ là số tự nhiên dương với $a+b=24$ và $ab$ là ước của $4096=2^{12}$, nên $ab$ là lũy thừa của $2$, kéo theo $a,b$ đều là lũy thừa của $2$. Hai lũy thừa của $2$ có tổng $24$ chỉ có thể là $8$ và $16$.\nKhi đó $c=\\dfrac{4096}{8\\cdot16}=32$. Tổng các phần tử của $A$ là $8+16+32=56$.\nKết luận: điền $56$.",
  "type": "fill_blank",
  "options": [],
  "correctAnswer": "56"
 },
 {
  "id": 34,
  "content": "Với mỗi số tự nhiên $n$, xét phương trình $\\sin(\\pi x)=\\dfrac{(-1)^{n+1}}{n}$. Gọi $f(n)$ là tổng tất cả các nghiệm thực của phương trình trên đoạn $[0;4]$. Tính $\\sum\\limits_{i=1}^{5}f(i)$.",
  "explanation": "Trên $[0;4]$, đồ thị $y=\\sin(\\pi x)$ gồm hai chu kì. Với $0&lt;|c|&lt;1$, phương trình $\\sin(\\pi x)=c$ có $4$ nghiệm: hai nghiệm trong một khoảng độ dài $1$ đối xứng qua tâm khoảng, hai nghiệm còn lại ở khoảng cách đó $2$ đơn vị.\n$n=1$: $\\sin(\\pi x)=1$ có nghiệm $x=\\dfrac12,\\dfrac52$, tổng $f(1)=3$.\n$n=2$: $\\sin(\\pi x)=-\\dfrac12$ có $4$ nghiệm $\\dfrac76,\\dfrac{11}{6},\\dfrac{19}{6},\\dfrac{23}{6}$, tổng $f(2)=10$.\n$n=3,5$: $\\sin(\\pi x)=\\dfrac13$ (hoặc $\\dfrac15$) có hai nghiệm trong $[0;1]$ tổng bằng $1$ và hai nghiệm trong $[2;3]$ tổng bằng $5$, nên $f(3)=f(5)=6$.\n$n=4$: $\\sin(\\pi x)=-\\dfrac14$ có hai nghiệm trong $[1;2]$ tổng bằng $3$ và hai nghiệm trong $[3;4]$ tổng bằng $7$, nên $f(4)=10$.\nVậy $\\sum_{i=1}^{5}f(i)=3+10+6+10+6=35$.\nKết luận: chọn C.",
  "type": "multiple_choice",
  "options": [
   "A. 34",
   "B. 36",
   "C. 35",
   "D. 37"
  ],
  "correctAnswer": "C"
 },
 {
  "id": 35,
  "type": "drag_drop",
  "content": "Người ta điền các số lẻ vào các ô vuông như hình.<br><img src='file/tsa15-cau35.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>1) Số được tô màu ở hình thứ 20 là [1].<br>2) Từ hình thứ 1 đến hình thứ 50 số hình vuông ghi số 109 là [2].",
  "choices": [
   "$90$",
   "$91$",
   "$77$",
   "$76$"
  ],
  "correctAnswer": [
   "$77$",
   "$90$"
  ],
  "explanation": "Quan sát quy luật: hình thứ $n$ là hình chữ U, số tô màu ở góc dưới trái lần lượt là $1,5,9,\\ldots$ tăng thêm $4$ mỗi hình, tức bằng $4n-3$. Dọc theo chữ U, các số thay đổi từng $2$; số nhỏ nhất ở hai đầu trên và ở giữa đáy là $2n-1$, số lớn nhất $4n-3$ xuất hiện ở hai góc dưới, các số lẻ ở giữa xuất hiện $4$ lần.\n1) Hình thứ $20$: số tô màu là $4\\cdot20-3=77$.\n2) Số $109$ xuất hiện trong hình thứ $n$ khi $2n-1\\le109\\le4n-3$, tức $28\\le n\\le55$. Trong các hình $1$ đến $50$ đó là $n=28,\\ldots,50$. Với $n=28$, $109=4n-3$ là số lớn nhất nên xuất hiện $2$ lần; với $29\\le n\\le50$, $109$ là số ở giữa nên xuất hiện $4$ lần mỗi hình. Tổng số lần: $2+22\\cdot4=90$.\nKết luận: ô [1] điền $77$; ô [2] điền $90$."
 },
 {
  "id": 36,
  "content": "Gọi $f(n)$ là số bộ các số nguyên dương phân biệt $(a,b,c,d)$ được chọn từ tập các ước của $n$ và $a\\mid b,\\ a\\mid c,\\ b\\nmid c,\\ c\\nmid b,\\ c\\mid d,\\ b\\mid d$. Ở đây $a\\mid b$ nghĩa là $a$ là ước của $b$, ví dụ $2\\mid12$. Khi đó $f(6^5)$ bằng ____ (điền số nguyên dương thích hợp vào chỗ trống).",
  "explanation": "Mỗi ước của $6^5=2^53^5$ viết dạng $2^i3^j$ với $0\\le i,j\\le5$, tương ứng điểm $(i;j)$ trong lưới $6\\times6$; quan hệ ước là thứ tự từng tọa độ. Cần đếm các bộ phân biệt $(a,b,c,d)$ với $a\\mid b$, $a\\mid c$, $b,c$ không so sánh được (không cái nào là ước của cái kia), $b\\mid d$, $c\\mid d$.\nCố định $a,d$ và đặt $X,Y$ là hiệu hai tọa độ của $d$ và $a$ ($X,Y\\ge1$ vì $b,c$ không so sánh được nằm giữa). Số cách chọn vị trí của $a$ ứng với hiệu $X$ là $6-X$, tương tự $6-Y$ cho tọa độ còn lại.\nVới $a,d$ cố định, $b,c$ không so sánh được nghĩa là tọa độ thứ nhất của chúng khác nhau, tọa độ thứ hai cũng khác nhau và thứ tự ngược nhau. Chọn hai giá trị khác nhau cho tọa độ thứ nhất trong $X+1$ giá trị: $C_{X+1}^2$ cách; tương tự $C_{Y+1}^2$ cách cho tọa độ thứ hai; và $2$ cách gán ngược thứ tự cho $(b,c)$. Vậy có $2C_{X+1}^2C_{Y+1}^2$ cặp $(b,c)$.\nDo đó $f(6^5)=2\\left(\\sum_{X=1}^{5}(6-X)C_{X+1}^2\\right)^2$. Tổng trong ngoặc bằng $5\\cdot1+4\\cdot3+3\\cdot6+2\\cdot10+1\\cdot15=70$.\nVậy $f(6^5)=2\\cdot70^2=9800$.\nKết luận: điền $9800$.",
  "type": "fill_blank",
  "options": [],
  "correctAnswer": "9800"
 },
 {
  "id": 37,
  "content": "Cho hàm bậc ba $f(x)$ có giá trị cực đại bằng 1 như hình vẽ. Đặt $g(x)=\\int_x^{x+2}f(t)\\,dt$. Hàm số $g(x)$ có điểm cực đại $x=\\alpha$ và điểm cực tiểu $x=\\beta$.<br><img src='file/tsa15-cau37.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Xét tính đúng/sai của các mệnh đề sau:",
  "explanation": "Từ đồ thị, $f$ là hàm bậc ba có ba nghiệm $0,2,6$ và hệ số cao nhất dương, nên $f(x)=kx(x-2)(x-6)$ với $k>0$; giá trị cực đại bằng $1$.\n$g'(x)=f(x+2)-f(x)=k\\left[(x+2)x(x-4)-x(x-2)(x-6)\\right]=2kx(3x-10)$.\n$g'$ đổi dấu $+$ sang $-$ tại $x=0$ và $-$ sang $+$ tại $x=\\dfrac{10}{3}$, nên điểm cực đại $\\alpha=0$, điểm cực tiểu $\\beta=\\dfrac{10}{3}$.\na) Đúng: $\\alpha=0$.\nb) Sai: $g(0)=\\int_0^2f(t)\\,dt=k\\cdot\\dfrac{20}{3}$. Nếu $x_m$ là điểm cực đại của $f$ thì $1=f(x_m)=kx_m(2-x_m)(6-x_m)\\le k\\cdot1\\cdot6$ (vì $x_m(2-x_m)\\le1$), nên $k\\ge\\dfrac16$ và $g(0)\\ge\\dfrac{10}{9}>1$. Mặt khác $g(\\beta)=\\int_{10/3}^{16/3}f(t)\\,dt&lt;0$ vì $f&lt;0$ trên $(2;6)$, và $g(x)\\to-\\infty$ khi $x\\to-\\infty$, $g(x)\\to+\\infty$ khi $x\\to+\\infty$. Hàm $g$ tăng, rồi giảm, rồi tăng qua mức $1$ nên phương trình $g(x)=1$ có $3$ nghiệm phân biệt, không phải $2$.\nc) Đúng: tính trực tiếp, $g(\\alpha)=g(0)=\\dfrac{20k}{3}$, $g(\\beta)=g\\left(\\dfrac{10}{3}\\right)=-\\dfrac{820k}{27}$, nên $g(\\alpha)+g(\\beta)=\\dfrac{180k-820k}{27}=-\\dfrac{640k}{27}$. Còn $2f(\\beta)=2k\\cdot\\dfrac{10}{3}\\cdot\\dfrac{4}{3}\\cdot\\left(-\\dfrac{8}{3}\\right)=-\\dfrac{640k}{27}$. Hai vế bằng nhau.\nKết luận: a) Đúng; b) Sai; c) Đúng.",
  "type": "true_false",
  "options": [],
  "propositions": [
   "Ta có $\\alpha=0$.",
   "Ta có $g(x)=1$ có hai nghiệm thực phân biệt.",
   "Ta có $g(\\alpha)+g(\\beta)=2f(\\beta)$."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "false",
   "2": "true"
  }
 },
 {
  "id": 38,
  "content": "Trong trò chơi Minesweeper, con số ghi trên một ô cho biết số quả mìn nằm trong các ô có chung ít nhất một đỉnh với ô đó. Một ô có số thì không thể chứa mìn, còn các ô trống thì chưa xác định. Số cách đặt mìn cho cấu hình bên bằng?<br><img src='file/tsa15-cau38.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>",
  "explanation": "Bảng $3\\times6$, ba ô có số ở hàng giữa, cột $2,4,6$ lần lượt ghi $2,1,2$. Các ô trống còn lại đều kề ít nhất một ô có số.\nChia các ô trống thành: cột $3$ (kề cả ô $2$ đầu và ô $1$), cột $5$ (kề ô $1$ và ô $2$ cuối), $5$ ô chỉ kề ô $2$ đầu, $2$ ô chỉ kề ô $1$ (cột $4$ hàng trên/dưới), $2$ ô chỉ kề ô $2$ cuối.\nGọi $x$ là số mìn ở cột $3$, $y$ là số mìn ở cột $5$. Ô ghi $1$ cho $x+y\\le1$.\nTrường hợp $x=0,y=0$: cột $4$ chứa đúng $1$ mìn ($2$ cách), $5$ ô chỉ kề ô $2$ đầu chứa $2$ mìn ($C_5^2=10$ cách), $2$ ô chỉ kề ô $2$ cuối đều có mìn ($1$ cách): $2\\cdot10=20$ cách.\nTrường hợp $x=1,y=0$: cột $4$ không có mìn, cột $3$ có $C_3^1=3$ cách chọn, $5$ ô kia chứa $1$ mìn ($5$ cách), $2$ ô cuối đều có mìn: $3\\cdot5=15$ cách.\nTrường hợp $x=0,y=1$: cột $4$ không có mìn, cột $5$ có $C_3^1=3$ cách chọn, $5$ ô đầu chứa $2$ mìn ($10$ cách), $2$ ô cuối chứa $1$ mìn ($2$ cách): $3\\cdot10\\cdot2=60$ cách.\nTổng số cách đặt mìn: $20+15+60=95$.\nKết luận: chọn A.",
  "type": "multiple_choice",
  "options": [
   "A. 95",
   "B. 90",
   "C. 96",
   "D. 92"
  ],
  "correctAnswer": "A"
 },
 {
  "id": 39,
  "type": "drag_drop",
  "content": "Cho tứ diện đều $ABCD$ có thể tích $320$. Lấy điểm $P$ trên cạnh $AB$, điểm $Q$ trên cạnh $BC$, điểm $R$ trên cạnh $CD$, và điểm $S$ trên cạnh $DA$ sao cho $AP:PB=BQ:QC=CR:RD=DS:SA=1:3$.<br><img src='file/tsa15-cau39.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Khi đó thể tích của tứ diện $PQRS$ là [1].",
  "choices": [
   "136",
   "100",
   "144",
   "121"
  ],
  "correctAnswer": [
   "100"
  ],
  "explanation": "<div class=\"vlcm-figure\" style=\"text-align:center;margin:6px 0 12px\"><svg viewBox=\"0 0 320 245\" width=\"320\" height=\"245\" style=\"max-width:100%;height:auto\"><polygon points=\"133,69 94,199 233,196 249,103\" fill=\"rgba(219,39,119,.18)\" stroke=\"none\"/><line x1=\"160\" y1=\"28\" x2=\"52\" y2=\"192\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"52\" y1=\"192\" x2=\"218\" y2=\"218\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"218\" y1=\"218\" x2=\"278\" y2=\"128\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"278\" y1=\"128\" x2=\"160\" y2=\"28\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"160\" y1=\"28\" x2=\"218\" y2=\"218\" stroke=\"#1e3a8a\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"52\" y1=\"192\" x2=\"278\" y2=\"128\" stroke=\"#93c5fd\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><line x1=\"133\" y1=\"69\" x2=\"94\" y2=\"199\" stroke=\"#d97706\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"94\" y1=\"199\" x2=\"233\" y2=\"196\" stroke=\"#d97706\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"233\" y1=\"196\" x2=\"249\" y2=\"103\" stroke=\"#d97706\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"249\" y1=\"103\" x2=\"133\" y2=\"69\" stroke=\"#d97706\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"133\" y1=\"69\" x2=\"233\" y2=\"196\" stroke=\"#d97706\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"5 4\"/><circle cx=\"160\" cy=\"28\" r=\"3.2\" fill=\"#d97706\"/><text x=\"156\" y=\"18\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><circle cx=\"52\" cy=\"192\" r=\"3.2\" fill=\"#d97706\"/><text x=\"34\" y=\"200\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><circle cx=\"218\" cy=\"218\" r=\"3.2\" fill=\"#d97706\"/><text x=\"220\" y=\"236\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text><circle cx=\"278\" cy=\"128\" r=\"3.2\" fill=\"#d97706\"/><text x=\"286\" y=\"132\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">D</text><circle cx=\"133\" cy=\"69\" r=\"3.2\" fill=\"#d97706\"/><text x=\"113\" y=\"67\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">P</text><circle cx=\"94\" cy=\"199\" r=\"3.2\" fill=\"#d97706\"/><text x=\"88\" y=\"219\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">Q</text><circle cx=\"233\" cy=\"196\" r=\"3.2\" fill=\"#d97706\"/><text x=\"241\" y=\"206\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">R</text><circle cx=\"249\" cy=\"103\" r=\"3.2\" fill=\"#d97706\"/><text x=\"257\" y=\"99\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">S</text></svg><div style=\"font-size:12.5px;color:#64748b;font-style:italic;margin-top:2px\">Hình minh họa: P, Q, R, S chia các cạnh AB, BC, CD, DA theo tỉ lệ 1 : 3; tứ diện PQRS tô hồng</div></div>Tỉ lệ thể tích không đổi qua phép biến đổi affine, nên có thể thay tứ diện đều bằng tứ diện có các đỉnh $A(0;0;0)$, $B(4;0;0)$, $C(0;4;0)$, $D(0;0;4)$ (chọn cạnh $4$ để tỉ lệ $1:3$ cho tọa độ nguyên).\nKhi đó $P(1;0;0)$ trên $AB$, $Q(3;1;0)$ trên $BC$, $R(0;3;1)$ trên $CD$, $S(0;0;3)$ trên $DA$.\n$\\overrightarrow{PQ}=(2;1;0)$, $\\overrightarrow{PR}=(-1;3;1)$, $\\overrightarrow{PS}=(-1;0;3)$, định thức của chúng bằng $2(3\\cdot3-1\\cdot0)-1((-1)\\cdot3-1\\cdot(-1))=18+2=20$.\nThể tích $PQRS$ bằng $\\dfrac{20}{6}=\\dfrac{10}{3}$, còn thể tích $ABCD$ bằng $\\dfrac{4^3}{6}=\\dfrac{32}{3}$. Tỉ lệ là $\\dfrac{10/3}{32/3}=\\dfrac{5}{16}$.\nVậy thể tích tứ diện $PQRS$ trong đề bằng $320\\cdot\\dfrac{5}{16}=100$.\nKết luận: ô [1] điền $100$."
 },
 {
  "id": 40,
  "content": "Với số tự nhiên $n$, dãy $\\{a_n\\}$ được xác định bằng việc sắp xếp theo thứ tự tăng dần các số tự nhiên chỉ được tạo bởi các chữ số 1 và 2 như sau $\\{a_n\\}: 1,\\ 2,\\ 11,\\ 12,\\ 21,\\ 22,\\ 111,\\ 112,\\ \\ldots$ Ta kí hiệu $S_n$ là tổng của các số có $n$ chữ số. Xét tính đúng/sai của các mệnh đề sau:",
  "explanation": "Dãy gồm các số có $1$ chữ số ($2$ số), rồi $2$ chữ số ($4$ số), $3$ chữ số ($8$ số), $4$ chữ số ($16$ số), $5$ chữ số ($32$ số), mỗi nhóm xếp tăng dần.\na) Đúng: các số có $3$ chữ số bắt đầu từ $a_7$: $111,112,121,122,211,\\ldots$ nên $a_{11}=211$; các số có $4$ chữ số bắt đầu từ $a_{15}=1111$ nên $a_{16}=1112$.\nb) Đúng: số có $4$ chữ số bắt đầu bằng $1$ có $3$ chữ số còn lại mỗi chữ số $2$ cách chọn: $2^3=8$ số.\nc) Đúng: các số có $5$ chữ số bắt đầu từ $a_{31}$; trong nhóm này, $16$ số bắt đầu bằng $1$, tiếp theo là $21111,21112,21121$, nên $21121$ là số thứ $19$ của nhóm, tức $a_{30+19}=a_{49}$.\nd) Sai: $S_n$ là tổng của $2^n$ số có $n$ chữ số; ở mỗi hàng, một nửa số có chữ số $1$, một nửa có chữ số $2$, nên đóng góp của mỗi hàng là $2^{n-1}(1+2)10^k=3\\cdot2^{n-1}10^k$, chia hết cho $3$. Vậy $S_{2025}$ chia hết cho $3$, số dư bằng $0$, không phải $1$.\nKết luận: a) Đúng; b) Đúng; c) Đúng; d) Sai.",
  "type": "true_false",
  "options": [],
  "propositions": [
   "Ta có $a_{11}=211$ và $a_{16}=1112$.",
   "Trong dãy $\\{a_n\\}$ có 8 số có 4 chữ số mà chữ số hàng nghìn bằng 1.",
   "Nếu $a_n=21121$ thì $n=49$.",
   "Số dư của $S_{2025}$ khi chia cho 3 bằng 1."
  ],
  "correctAnswer": {
   "0": "true",
   "1": "true",
   "2": "true",
   "3": "false"
  }
 }
];
