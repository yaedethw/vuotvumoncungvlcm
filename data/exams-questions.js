const allExamsData = {
    hsa_toan_01: [
        {
            id: 1001,
            type: "multiple_choice",
            content:
                "Một chiếc cổng hình parabol có phương trình $y=-3x^2$ và có chiều rộng $d=8\\text{ m}$. Hãy tính chiều cao $h$ của chiếc cổng. <!-- -->",
            options: ["A. $h=45\\text{ m}$.", "B. $h=48\\text{ m}$.", "C. $h=50\\text{ m}$.", "D. $h=40\\text{ m}$."],
            correctAnswer: "B",
        },
        {
            id: 1002,
            type: "fill_blank",
            content:
                "Cho hàm số $y=f(x)$ có đồ thị như hình vẽ.<br><img src='https://i.postimg.cc/J4cxxXzn/C2.png' class='mt-4 mb-4 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Hàm số $g(x)=f\\left(\\frac{2x+3}{x+1}\\right)$ có bao nhiêu điểm cực trị? <!--[cite: 84] -->",
            correctAnswer: "1",
        },
        {
            id: 1003,
            type: "multiple_choice",
            content: "Cho hàm số $f(x)=\\log_2(x^2+1)$. Tính $f'(1)$. <!--[cite: 85] -->",
            options: [
                "A. $f'(1)=\\frac{1}{2\\ln 2}$.",
                "B. $f'(1)=\\frac{1}{\\ln 2}$.",
                "C. $f'(1)=\\frac{1}{2}$.",
                "D. $f'(1)=1$.",
            ],
            correctAnswer: "B",
        },
        {
            id: 1004,
            type: "multiple_choice",
            content: "Họ nguyên hàm của hàm số $f(x)=e^{2x}$ là <!--[cite: 85] -->",
            options: ["A. $\\frac{1}{2}e^x+C$.", "B. $\\frac{1}{2}e^{2x}+C$.", "C. $2e^{2x}+C$.", "D. $2e^x+C$."],
            correctAnswer: "B",
        },
        {
            id: 1005,
            type: "multiple_choice",
            content:
                "Cho hình chóp tứ giác $S.ABCD$ có tất cả các cạnh đều bằng $a$. Khoảng cách từ $D$ đến đường thẳng $SB$ bằng <!--[cite: 85] -->",
            options: ["A. $a$.", "B. $\\frac{a}{2}$.", "C. $\\frac{a}{3}$.", "D. $\\frac{a\\sqrt{3}}{2}$."],
            correctAnswer: "A",
        },
        {
            id: 1006,
            type: "multiple_choice",
            content: "Trong các mệnh đề sau, mệnh đề nào sai? <!--[cite: 85, 86] -->",
            options: [
                "A. Hai đường thẳng cùng vuông góc với một mặt phẳng thì song song.",
                "B. Hai mặt phẳng phân biệt cùng vuông góc với một đường thẳng thì song song.",
                "C. Hai đường thẳng phân biệt cùng vuông góc với một đường thẳng thì song song.",
                "D. Hai mặt phẳng phân biệt cùng vuông góc với một mặt phẳng thì song song.",
            ],
            correctAnswer: "C",
        },
        {
            id: 1007,
            type: "multiple_choice",
            content:
                "Trong không gian $Oxyz$, điểm $A(1;2;3)$ thuộc mặt phẳng có phương trình nào dưới đây? <!--[cite: 86] -->",
            options: ["A. $x-2y+z=0$.", "B. $x+2y+3z=0$.", "C. $x-2y+3z=0$.", "D. $x+2y+3z=1$."],
            correctAnswer: "A",
        },
        {
            id: 1008,
            type: "multiple_choice",
            content:
                "Cho tứ diện $ABCD$. Gọi $M$ là trung điểm của $AB$. Cắt tứ diện $ABCD$ bởi mặt phẳng đi qua $M$ và song song với $BC$ và $AD$, thiết diện thu được là hình gì? <!--[cite: 86] -->",
            options: ["A. Tam giác đều.", "B. Tam giác vuông.", "C. Hình bình hành.", "D. Ngũ giác."],
            correctAnswer: "C",
        },
        {
            id: 1009,
            type: "multiple_choice",
            content:
                "Cấp số cộng $(u_n)$ có số hạng đầu $u_1=1$ và công sai $d=2$. Công thức số hạng tổng quát của dãy số $(u_n)$ là <!-- -->",
            options: ["A. $u_n=2n-3$.", "B. $u_n=2n+1$.", "C. $u_n=2n-1$.", "D. $u_n=2n+3$."],
            correctAnswer: "C",
        },
        {
            id: 1010,
            type: "multiple_choice",
            content:
                "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông tâm $O$, cạnh $a$. Đường thẳng $SO$ vuông góc với mặt phẳng đáy và $SO=\\frac{a\\sqrt{3}}{2}$. Tính góc giữa $(SCD)$ và $(ABCD)$. <!--[cite: 87] -->",
            options: ["A. $90^\\circ$.", "B. $45^\\circ$.", "C. $60^\\circ$.", "D. $30^\\circ$."],
            correctAnswer: "C",
        },
        {
            id: 1011,
            type: "fill_blank",
            content:
                "Hình phẳng $(H)$ được giới hạn bởi đồ thị $(C)$ của hàm số đa thức bậc ba và parabol $(P)$ có trục đối xứng vuông góc với trục hoành. Phần tô đậm như hình vẽ có diện tích bằng $\\frac{a}{b}$ ($a, b \\in \\mathbb{Z}; (a,b)=1$). Giá trị của biểu thức $a-3b$ bằng bao nhiêu?<br><img src='https://i.postimg.cc/pdyBP1Yr/C11.png' class='mt-4 mb-4 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'><!--[cite: 87, 88] -->",
            correctAnswer: "1",
        },
        {
            id: 1012,
            type: "multiple_choice",
            content:
                "Trong năm đầu tiên đi làm, anh A được nhận lương là 10 triệu đồng mỗi tháng. Cứ hết một năm, anh A lại được tăng lương, mỗi tháng năm sau tăng 12% so với mỗi tháng năm trước. Mỗi khi lĩnh lương anh A đều cất đi phần lương tăng so với năm ngay trước để tiết kiệm mua ô tô. Hỏi sau ít nhất bao nhiêu năm thì anh A mua được ô tô giá 500 triệu biết rằng anh A được gia đình hỗ trợ 32% giá trị chiếc xe? <!--[cite: 88, 89] -->",
            options: ["A. 11 năm.", "B. 12 năm.", "C. 13 năm.", "D. 10 năm."],
            correctAnswer: "C",
        },
        {
            id: 1013,
            type: "multiple_choice",
            content:
                "Trong một buổi giao lưu, có 7 học sinh trường A và 7 học sinh trường B ngồi vào 2 bàn dài đối diện nhau. Hỏi có bao nhiêu cách xếp sao cho 2 người ngồi đối diện và ngồi cạnh nhau thì không cùng trường? <!-- -->",
            options: ["A. $2 \\cdot 7!$.", "B. $2 \\cdot 7!7!$.", "C. $7!7!$.", "D. $7!$."],
            correctAnswer: "B",
        },
        {
            id: 1014,
            type: "fill_blank",
            content:
                "Cho hàm số $y=f(x)$. Hàm số $y=f'(x)$ liên tục trên $\\mathbb{R}$ và có đồ thị như hình vẽ. Biết $f(-1)=\\frac{13}{4}, f(2)=6$. Giá trị nhỏ nhất của hàm số $g(x)=f^3(x)-3f(x)$ trên đoạn $[-1;2]$ bằng bao nhiêu? (Nhập kết quả dưới dạng phân số tối giản a/b)<br><img src='https://i.postimg.cc/GtnPJ30y/C14.png' class='mt-4 mb-4 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'><!--[cite: 89, 90] -->",
            correctAnswer: "1573/64",
        },
        {
            id: 1015,
            type: "multiple_choice",
            content:
                "Số sản phẩm một công nhân làm được trong một ngày được cho như sau:<br>18, 25, 39, 12, 54, 27, 46, 25, 19, 8, 36, 22, 20, 19, 17, 44, 5, 18, 23, 28, 25, 34, 46, 27, 16.<br>Hãy chuyển mẫu số liệu sang dạng ghép nhóm với sáu nhóm có độ dài bằng nhau: $[1;10), [10;19), [19;28), [28;37), [37;46), [46;55)$. Sau đó tính mốt của mẫu số liệu ghép nhóm trên. <!--[cite: 90, 91] -->",
            options: ["A. 24.", "B. 22,75.", "C. 19.", "D. 23,5."],
            correctAnswer: "B",
        },
        {
            id: 1016,
            type: "multiple_choice",
            content:
                "Một thư viện có 9 quyển sách Văn học, 10 quyển sách Khoa học tự nhiên và 12 quyển sách Kinh tế học, các quyển sách đôi một khác nhau. Có 10 học sinh muốn mượn mỗi bạn 1 quyển sách. Hỏi nếu thư viện yêu cầu sau khi họ mượn xong mỗi thể loại còn ít nhất 1 quyển thì họ có bao nhiêu cách mượn sách? <!--[cite: 91] -->",
            options: [
                "A. $A_{31}^{10}-9!-10!-12!$.",
                "B. $22 \\cdot 9!+10!+A_{12}^{10}$.",
                "C. $A_{31}^{10}-22 \\cdot 9!-10!$.",
                "D. $A_{31}^{10}-9!-22 \\cdot 10!$.",
            ],
            correctAnswer: "C",
        },
        {
            id: 1017,
            type: "fill_blank",
            content:
                "Cho tam giác vuông $ABC$ vuông tại $A$ có tích độ dài hai cạnh góc vuông bằng 15. Khi chu vi tam giác $ABC$ nhỏ nhất thì độ dài cạnh $BC$ bằng bao nhiêu? (Làm tròn đến chữ số thập phân thứ nhất, dùng dấu chấm) <!--[cite: 91, 92] -->",
            correctAnswer: "5.5",
        },
        {
            id: 1018,
            type: "multiple_choice",
            content:
                "Biểu đồ bên dưới thể hiện giá trị sản phẩm trung bình thu được trên một hecta đất trồng cao su và đất trồng cà phê của cả nước từ năm 2018 đến năm 2022 (đơn vị: triệu đồng).<br><img src='https://i.postimg.cc/dQGjQCd7/C18.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Phát biểu nào sau đây là sai? <!--[cite: 92, 93] -->",
            options: [
                "A. Giá trị sản phẩm trung bình thu được trên một hecta đất trồng cà phê cao hơn trên một hecta đất trồng cao su.",
                "B. Giá trị sản phẩm thu được trên cả đất trồng cao su và đất trồng cà phê đều có xu hướng tăng từ năm 2018 đến năm 2022.",
                "C. Tổng giá trị sản phẩm trung bình thu được trên một hecta đất trồng cà phê cao gấp khoảng 1,1 lần trên một hecta đất trồng cao su.",
                "D. Giá trị sản phẩm thu được trên đất trồng cao su từ năm 2020 đến năm 2022 không tăng nhanh bằng từ năm 2018 đến năm 2020.",
            ],
            correctAnswer: "C",
        },
        {
            id: 1019,
            type: "multiple_choice",
            content:
                "Cho tam giác $ABC$ thỏa mãn điều kiện $\\sin B = 2\\sin C \\cdot \\cos A$. Mệnh đề nào sau đây đúng? <!-- -->",
            options: [
                "A. Tam giác $ABC$ vuông tại $A$.",
                "B. Tam giác $ABC$ vuông tại $B$.",
                "C. Tam giác $ABC$ cân tại $A$.",
                "D. Tam giác $ABC$ cân tại $B$.",
            ],
            correctAnswer: "D",
        },
        {
            id: 1020,
            type: "multiple_choice",
            content: "Giá trị của tổng $P=C_4^0-2C_4^1+4C_4^2-8C_4^3+16C_4^4$ là <!--[cite: 93] -->",
            options: ["A. 1.", "B. -1.", "C. 81.", "D. 0."],
            correctAnswer: "A",
        },
        {
            id: 1021,
            type: "multiple_choice",
            content:
                "Cho hàm số $y=ax^3+bx^2+cx+d$ ($a,b,c,d \\in \\mathbb{R}$) có đồ thị là đường cong trong hình bên. Có bao nhiêu số dương trong các số $a,b,c,d$?<br><img src='https://i.postimg.cc/QxskFMJC/C21.png' class='mt-4 mb-4 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'><!--[cite: 93, 94] -->",
            options: ["A. 1.", "B. 3.", "C. 2.", "D. 4."],
            correctAnswer: "A",
        },
        {
            id: 1022,
            type: "multiple_choice",
            content:
                "Một hộp đựng 10 chiếc thẻ được đánh số từ 0 đến 9. Lấy ngẫu nhiên ra 3 chiếc thẻ, tính xác suất để 3 chữ số trên 3 chiếc thẻ được lấy ra có thể ghép thành một số chia hết cho 5. <!--[cite: 94] -->",
            options: ["A. $\\frac{2}{5}$.", "B. $\\frac{3}{5}$.", "C. $\\frac{8}{15}$.", "D. $\\frac{7}{15}$."],
            correctAnswer: "C",
        },
        {
            id: 1023,
            type: "multiple_choice",
            content:
                "Cho $\\Delta ABC$ có $AB=4, AC=7, \\widehat{A}=55^\\circ$. Độ lớn của góc $B$ gần nhất với số nào sau đây? <!--[cite: 94, 95] -->",
            options: ["A. $70,6^\\circ$.", "B. $64,31^\\circ$.", "C. $55^\\circ$.", "D. $90,15^\\circ$."],
            correctAnswer: "D",
        },
        {
            id: 1024,
            type: "multiple_choice",
            content:
                "Một chất điểm A xuất phát từ O, chuyển động thẳng với vận tốc biến thiên theo thời gian bởi quy luật $v(t)=\\frac{1}{150}t^2+\\frac{59}{75}t\\text{ (m/s)}$, trong đó $t$ là khoảng thời gian tính từ lúc A bắt đầu chuyển động. Từ trạng thái nghỉ, một chất điểm B cũng xuất phát từ O, chuyển động thẳng cùng hướng với A nhưng chậm hơn 3 giây so với A và có gia tốc bằng $a\\text{ (m/s}^2\\text{)}$ ($a$ là hằng số). Sau khi B xuất phát được 12 giây thì đuổi kịp A. Vận tốc của B tại thời điểm đuổi kịp A bằng: <!--[cite: 95] -->",
            options: [
                "A. $20\\text{ (m/s)}$.",
                "B. $16\\text{ (m/s)}$.",
                "C. $13\\text{ (m/s)}$.",
                "D. $15\\text{ (m/s)}$.",
            ],
            correctAnswer: "B",
        },
        {
            id: 1025,
            type: "multiple_choice",
            content:
                "Cho hình thang $ABCD$ vuông tại $A$ và $D$ có $AB=6a, AD=CD=\\frac{1}{2}AB$, $M$ thuộc cạnh $AD$ sao cho $AM=\\frac{1}{3}AD$. Tính $T=(\\overrightarrow{MB}+2\\overrightarrow{MC})\\cdot(\\overrightarrow{CD}-\\overrightarrow{BD})$. <!--[cite: 95, 96] -->",
            options: ["A. $T=27a$.", "B. $T=\\frac{1}{27}a$.", "C. $T=27a^2$.", "D. $T=\\frac{1}{27}a^2$."],
            correctAnswer: "C",
        },
        {
            id: 1026,
            type: "multiple_choice",
            content:
                "Xác định các giá trị của tham số $m$ để hàm số $y=x^3-3mx^2-m$ nghịch biến trên khoảng $(0;1)$? <!--[cite: 96] -->",
            options: ["A. $m \\ge 0$.", "B. $m < \\frac{1}{2}$.", "C. $m \\le 0$.", "D. $m \\ge \\frac{1}{2}$."],
            correctAnswer: "D",
        },
        {
            id: 1027,
            type: "fill_blank",
            content:
                "Cho hình lập phương $ABCD.A'B'C'D'$ cạnh bằng $a$. Lấy điểm $M$ thuộc đoạn $AD'$, điểm $N$ thuộc đoạn $BD$ sao cho $AM=DN=x$ ($0 < x < \\frac{a\\sqrt{2}}{2}$). Khi độ dài đoạn $MN$ đạt giá trị nhỏ nhất thì $x=ka$. Giá trị của biểu thức $T=9k^2+1$ bằng bao nhiêu? <!--[cite: 96, 97] -->",
            correctAnswer: "3",
        },
        {
            id: 1028,
            type: "fill_blank",
            content:
                "Gọi $S_n$ là tổng $n$ số hạng đầu tiên trong cấp số cộng $(a_n)$ với $a_1 \\neq 0$. Biết $S_8=S_{11}$, tỉ số $\\frac{a_4}{a_6}$ bằng bao nhiêu? (Nhập kết quả dưới dạng phân số tối giản a/b) <!--[cite: 97] -->",
            correctAnswer: "3/2",
        },
        {
            id: 1029,
            type: "multiple_choice",
            content:
                "Cho hàm số $f(x)$ là hàm đa thức bậc 3 và có đồ thị như hình vẽ.<br><img src='https://i.postimg.cc/bwVQV9X5/C29.png' class='mt-4 mb-4 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Xét hàm số $g(x)=f(2x^3+x-1)+m$. Với giá trị nào của $m$ thì giá trị nhỏ nhất của $g(x)$ trên đoạn $[0;1]$ bằng $-20$? <!-- -->",
            options: ["A. -19.", "B. 2.", "C. -21.", "D. 11."],
            correctAnswer: "A",
        },
        {
            id: 1030,
            type: "multiple_choice",
            content:
                "Tất cả các giá trị thực của tham số $m$ để hàm số $y=-x^3-6x^2+(4m-9)x+4$ nghịch biến trên khoảng $(-\\infty;-1)$ là <!--[cite: 98, 99] -->",
            options: [
                "A. $(-\\infty;-\\frac{3}{4}]$.",
                "B. $[-\\frac{3}{4};+\\infty)$.",
                "C. $[0;+\\infty)$.",
                "D. $(-\\infty;0]$.",
            ],
            correctAnswer: "A",
        },
        {
            id: 1031,
            type: "multiple_choice",
            content:
                "Đường tròn $x^2+y^2-1=0$ tiếp xúc đường thẳng nào trong các đường thẳng dưới đây? <!--[cite: 99] -->",
            options: ["A. $x+y=0$.", "B. $3x+4y-1=0$.", "C. $3x-4y+5=0$.", "D. $x+y-1=0$."],
            correctAnswer: "C",
        },
        {
            id: 1032,
            type: "multiple_choice",
            content: "Phương trình $\\sqrt{x-2}+\\sqrt{4-x}=x^2-6x+11$ có bao nhiêu nghiệm nguyên? <!--[cite: 99] -->",
            options: ["A. 3.", "B. 2.", "C. 1.", "D. 0."],
            correctAnswer: "C",
        },
        {
            id: 1033,
            type: "fill_blank",
            content:
                "Cho hàm số $f(x)$ có đạo hàm $f'(x)=-x^{2027}(x+1)^{2028}(2x+7)^{2029}, \\forall x \\in \\mathbb{R}$. Số điểm cực trị của hàm số đã cho là <!--[cite: 100] -->",
            correctAnswer: "2",
        },
        {
            id: 1034,
            type: "multiple_choice",
            content:
                "Một cơ sở in ấn mua máy in với giá 100 triệu đồng. Trong 5 năm tiếp theo, mỗi năm giá trị máy in giảm 5% so với năm trước và từ năm thứ 6 trở đi, mỗi năm giá trị máy in giảm 10% so với năm trước. Sau 10 năm kể từ khi mua máy in, cơ sở đã thanh lí máy in bằng với giá trị của máy. Cơ sở in ấn đã thanh lí máy in với giá bao nhiêu? (Lấy kết quả gần nhất) <!--[cite: 100] -->",
            options: ["A. 50,2 triệu đồng.", "B. 46,9 triệu đồng.", "C. 49,5 triệu đồng.", "D. 45,7 triệu đồng."],
            correctAnswer: "D",
        },
        {
            id: 1035,
            type: "multiple_choice",
            content:
                "Số nghiệm phương trình $\\sin x \\cos\\left(2x+\\frac{\\pi}{6}\\right)-\\frac{1}{2}\\sin 2x=0$ trong khoảng $(0;\\pi]$ là <!--[cite: 100, 101] -->",
            options: ["A. 4.", "B. 1.", "C. 2.", "D. 3."],
            correctAnswer: "C",
        },
        {
            id: 1036,
            type: "multiple_choice",
            content:
                "Cho hàm số $y=x^3+\\frac{3}{2}(m+1)x^2+3(m+1)x+2022$. Tìm điều kiện của $m$ để hàm số không có cực trị? <!--[cite: 101] -->",
            options: [
                "A. $m < -1$ hoặc $m > 3$.",
                "B. $m \\le -1$ hoặc $m \\ge 3$.",
                "C. $m \\in (-1;3)$.",
                "D. $m \\in [-1;3]$.",
            ],
            correctAnswer: "D",
        },
        {
            id: 1037,
            type: "fill_blank",
            content:
                "Một khu rừng có trữ lượng gỗ là $8 \\cdot 10^6\\text{ (m}^3\\text{)}$. Giả sử tốc độ sinh trưởng của các cây ở khu rừng đó không đổi và bằng $3,05\\%$ mỗi năm và lượng gỗ thu được sau $n$ năm xác định bởi công thức $S_n=Ae^{nr}$ với $A$ là trữ lượng gỗ ban đầu, $r$ là tốc độ sinh trưởng của các cây trong khu rừng sau một năm. Sau 20 năm, khu rừng đó sẽ có trữ lượng gỗ là bao nhiêu triệu $\\text{m}^3$? Coi như rừng cây không bị khai thác và kết quả làm tròn đến hàng đơn vị. <!--[cite: 101] -->",
            correctAnswer: "15",
        },
        {
            id: 1038,
            type: "fill_blank",
            content:
                "Mái của một căn nhà nghiêng đều một góc $\\alpha$ so với mặt đất được minh họa như hình vẽ. Biết rằng nếu đặt trong không gian $Oxyz$ thì mặt đất nằm tương ứng với mặt phẳng $(Oxy)$, đoạn $AB$ là một cạnh của mái nhà với $A(2;-4;3)$ và $B(-3;1;4)$. Góc $\\alpha$ bằng bao nhiêu độ? (Kết quả làm tròn đến hàng đơn vị)<br><img src='https://i.postimg.cc/LXLLXdqP/C38.png' class='mt-4 mb-4 w-full max-w-xs mx-auto rounded-lg border border-gray-200 shadow-sm'><!-- -->",
            correctAnswer: "8",
        },
        {
            id: 1039,
            type: "fill_blank",
            content:
                "Gọi $S$ là tập nghiệm của phương trình $(2^{x^2-x}-4)\\sqrt{2-\\log_2 x}=0$. Số phần tử của $S$ là <!--[cite: 102] -->",
            correctAnswer: "2",
        },
        {
            id: 1040,
            type: "multiple_choice",
            content:
                "Cho hình chóp $S.ABCD$ đáy $ABCD$ là hình vuông cạnh bằng $a$; cạnh bên $SA$ vuông góc với đáy, góc giữa $SC$ và đáy bằng $45^\\circ$. Khoảng cách giữa hai đường thẳng $SC$ và $BD$ bằng? <!--[cite: 102, 103] -->",
            options: ["A. $\\frac{a}{2}$.", "B. $\\frac{3a}{2}$.", "C. $a$.", "D. $2a$."],
            correctAnswer: "A",
        },
        {
            id: 1041,
            type: "multiple_choice",
            content:
                "Cho hình chóp tam giác đều $S.ABC$ có cạnh đáy bằng $a$, góc giữa mặt bên và mặt đáy bằng $60^\\circ$. Tính diện tích xung quanh của hình nón đỉnh $S$, đáy là hình tròn ngoại tiếp tam giác $ABC$. <!--[cite: 103] -->",
            options: [
                "A. $\\frac{\\pi a^2\\sqrt{3}}{3}$.",
                "B. $\\frac{\\pi a^2\\sqrt{7}}{6}$.",
                "C. $\\frac{\\pi a^2\\sqrt{7}}{4}$.",
                "D. $\\frac{\\pi a^2\\sqrt{10}}{8}$.",
            ],
            correctAnswer: "B",
        },
        {
            id: 1042,
            type: "fill_blank",
            content:
                "Từ các số $7, 8, 9$ lập được bao nhiêu số tự nhiên gồm 6 chữ số thỏa mãn đồng thời hai điều kiện sau: Mỗi chữ số xuất hiện đúng hai lần và hai chữ số giống nhau không đứng cạnh nhau? <!-- -->",
            correctAnswer: "76",
        },
        {
            id: 1043,
            type: "fill_blank",
            content:
                "Cho hàm số $y=f(x)$ có đồ thị hàm số $y=f'(x)$ trên đoạn $[-1;3]$ như hình vẽ sau:<br><img src='https://i.postimg.cc/5NxLxRfd/C43.png' class='mt-4 mb-4 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Giá trị của biểu thức $f(3)-f(-1)$ là <!--[cite: 104, 105] -->",
            correctAnswer: "6",
        },
        {
            id: 1044,
            type: "multiple_choice",
            content:
                "Trong không gian $Oxyz$, cho điểm $I(2;-3;1)$ và mặt phẳng $(P): 2x-y+2z-3=0$. Mặt cầu tâm $I$ và tiếp xúc với $(P)$ có phương trình là <!--[cite: 105] -->",
            options: [
                "A. $(x-2)^2+(y+3)^2+(z-1)^2=9$.",
                "B. $(x-2)^2+(y+3)^2+(z-1)^2=3$.",
                "C. $(x+2)^2+(y-3)^2+(z+1)^2=9$.",
                "D. $(x+2)^2+(y-3)^2+(z+1)^2=3$.",
            ],
            correctAnswer: "A",
        },
        {
            id: 1045,
            type: "fill_blank",
            content:
                "Kết quả khảo sát 100 khán giả trường quay và cho điểm tiết mục biểu diễn X theo thang điểm 100 được thống kê dưới bảng sau đây:<br><table class='w-full text-center border-collapse border border-gray-300 mt-2 text-sm'><tr><th class='border border-gray-300 p-2'>Số điểm</th><td class='border border-gray-300 p-2'>[50;60)</td><td class='border border-gray-300 p-2'>[60;70)</td><td class='border border-gray-300 p-2'>[70;80)</td><td class='border border-gray-300 p-2'>[80;90)</td><td class='border border-gray-300 p-2'>[90;100)</td></tr><tr><th class='border border-gray-300 p-2'>Số người</th><td class='border border-gray-300 p-2'>3</td><td class='border border-gray-300 p-2'>25</td><td class='border border-gray-300 p-2'>32</td><td class='border border-gray-300 p-2'>18</td><td class='border border-gray-300 p-2'>22</td></tr></table><br>Phương sai của mẫu số liệu ghép nhóm trên bằng bao nhiêu? (làm tròn đến hàng đơn vị) <!--[cite: 105] -->",
            correctAnswer: "133",
        },
        {
            id: 1046,
            type: "fill_blank",
            content:
                "Trong không gian $Oxyz$, cho ba điểm $A(1;-2;1), B(0;3;3), C(2;-1;5)$ và điểm $M$ thuộc mặt phẳng $(\\alpha): x+2y+2z+1=0$. Biểu thức $P=|2\\overrightarrow{MA}+5\\overrightarrow{MB}-\\overrightarrow{MC}|$ đạt giá trị nhỏ nhất bằng bao nhiêu? <!--[cite: 106] -->",
            correctAnswer: "18",
        },
        {
            id: 1047,
            type: "fill_blank",
            content:
                "Hình phẳng giới hạn bởi các đường $y=4+2x-x^2, y=x^2, x=-1, x=2$ có diện tích là bao nhiêu? <!--[cite: 106] -->",
            correctAnswer: "9",
        },
        {
            id: 1048,
            type: "multiple_choice",
            content:
                "Cho hình chóp $S.ABC$ có $SA \\perp (ABC), AB \\perp BC, SA=AB=a, AC=a\\sqrt{3}$.<br><img src='https://i.postimg.cc/Z5nNNv9V/C48.png' class='mt-4 mb-4 w-full max-w-xs mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Góc giữa đường thẳng $SC$ và mặt phẳng $(SAB)$ là góc <!-- -->",
            options: ["A. $\\widehat{CSA}$.", "B. $\\widehat{SCA}$.", "C. $\\widehat{CSB}$.", "D. $\\widehat{SCB}$."],
            correctAnswer: "C",
        },
        {
            id: 1049,
            type: "multiple_choice",
            content:
                "Cho hình chóp $S.ABC$ có $SA \\perp (ABC), AB \\perp BC, SA=AB=a, AC=a\\sqrt{3}$. Giá trị $\\tan \\widehat{CSB}$ bằng bao nhiêu? <!--[cite: 107] -->",
            options: ["A. 0.", "B. $\\sqrt{3}$.", "C. $\\frac{\\sqrt{3}}{3}$.", "D. 1."],
            correctAnswer: "D",
        },
        {
            id: 1050,
            type: "multiple_choice",
            content:
                "Cho hình chóp $S.ABC$ có $SA \\perp (ABC), AB \\perp BC, SA=AB=a, AC=a\\sqrt{3}$. Góc giữa đường thẳng $SC$ và mặt phẳng $(SAB)$ bằng <!--[cite: 107] -->",
            options: ["A. $30^\\circ$.", "B. $45^\\circ$.", "C. $60^\\circ$.", "D. $90^\\circ$."],
            correctAnswer: "B",
        },
    ],
    tsa_toan_01: [
        {
            id: 1,
            type: "multiple_choice",
            content: "Phương trình lượng giác $2\\sin x=1$ có tập nghiệm là",
            options: [
                "A. $\\left\\{\\frac{\\pi}{6}+k2\\pi\\mid k\\in\\mathbb{Z}\\right\\}$.",
                "B. $\\left\\{\\frac{\\pi}{6}+k2\\pi\\mid k\\in\\mathbb{Z}\\right\\}\\cup\\left\\{\\frac{5\\pi}{6}+k2\\pi\\mid k\\in\\mathbb{Z}\\right\\}$.",
                "C. $\\left\\{\\frac{\\pi}{6}+k\\pi\\mid k\\in\\mathbb{Z}\\right\\}$.",
                "D. $\\left\\{\\frac{\\pi}{6}+k\\pi\\mid k\\in\\mathbb{Z}\\right\\}\\cup\\left\\{\\frac{5\\pi}{6}+k\\pi\\mid k\\in\\mathbb{Z}\\right\\}$.",
            ],
            correctAnswer: "B",
            explanation: "",
        },
        {
            id: 2,
            type: "drag_drop",
            content:
                "Cho hàm số $y=f(x)$ có bảng biến thiên như sau:<br><img src='https://i.postimg.cc/BvhyP9Zw/2.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>1) Hàm số đã cho đồng biến trên khoảng [1].<br>2) Hàm số đã cho nghịch biến trên khoảng [2].",
            choices: ["$(-\\infty;-1)$", "$(1;+\\infty)$", "$(-3;1)$", "$(0;1)$"],
            correctAnswer: ["$(1;+\\infty)$", "$(0;1)$"],
            explanation: "",
        },
        {
            id: 3,
            type: "true_false",
            content:
                "Cho hình chóp $S.ABCD$ có đáy là hình vuông $ABCD$, cạnh bên $SA$ vuông góc với mặt phẳng đáy.<br><img src='https://i.postimg.cc/KjTsW1PT/3.png' class='mt-4 mb-4 w-full max-w-xs mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Xét tính đúng sai của các khẳng định sau:",
            options: [],
            propositions: ["a) $BC\\perp SA$.", "b) $SC\\perp SA$.", "c) $SC\\perp SB$.", "d) $BC\\perp SB$."],
            correctAnswer: { 0: "true", 1: "false", 2: "false", 3: "true" },
            explanation: "",
        },
        {
            id: 4,
            type: "true_false",
            content: "Cho $a, b$ là hai số dương khác $1$. Xét tính đúng sai của các khẳng định sau:",
            options: [],
            propositions: ["a) $a^{\\log_a b}=ab$.", "b) $\\log_a b=\\frac{1}{\\log_b a}$."],
            correctAnswer: { 0: "false", 1: "true" },
            explanation: "",
        },
        {
            id: 5,
            type: "true_false",
            content:
                "Từ xa xưa, các nhà triết học cho rằng vật chất được tạo thành từ 5 nguyên tố cơ bản tương ứng với 5 khối đa diện lồi đều của Plato:<br><img src='https://i.postimg.cc/hPFYd0ns/5.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Xét tính đúng sai của các khẳng định sau:",
            options: [],
            propositions: [
                "a) Khối bát diện đều có số đỉnh là $8$.",
                "b) Khối lập phương có số mặt là $6$.",
                "c) Khối hai mươi mặt đều có số cạnh là $20$.",
            ],
            correctAnswer: { 0: "false", 1: "true", 2: "false" },
            explanation: "",
        },
        {
            id: 6,
            type: "multiple_choice",
            content: "Tập xác định của hàm số $y=\\sqrt{-x^2+2x+15}+\\sqrt{-16+x^2}$ là",
            options: ["A. $D=[4;5]$.", "B. $D=[-3;4]$.", "C. $D=(-\\infty;-4]\\cup[-3;+\\infty)$.", "D. $D=[-4;5]$."],
            correctAnswer: "A",
            explanation: "",
        },
        {
            id: 7,
            type: "multiple_choice",
            content:
                "Minh có $5$ vé đi xem bóng đá và muốn mời thêm các bạn đi xem cùng. Tuy nhiên, Minh có tới $10$ người bạn cũng thích xem bóng đá. Minh có bao nhiêu cách mời $4$ bạn đi xem cùng mình?",
            options: ["A. $C_{10}^4$.", "B. $A_{10}^4$.", "C. $C_{10}^5$.", "D. $A_{10}^5$."],
            correctAnswer: "A",
            explanation: "",
        },
        {
            id: 8,
            type: "fill_blank",
            content:
                "Đạo hàm của hàm số $f(x)=\\log_5(2x+1)^3$ tại $x=1$ bằng $\\frac{a}{\\ln b}$ với $a, b$ là các số nguyên dương. Giá trị của $a+b$ bằng ________.",
            options: [],
            correctAnswer: "7",
            explanation: "",
        },
        {
            id: 9,
            type: "true_false",
            content: "Cho $\\lim u_n=-\\infty$ và $\\lim v_n=L$ với $L>0$. Xét tính đúng sai của các khẳng định sau:",
            options: [],
            propositions: [
                "a) $\\lim(u_n v_n)=-\\infty$.",
                "b) $\\lim\\frac{v_n}{u_n}=0$.",
                "c) $\\lim\\frac{u_n}{v_n}=+\\infty$.",
            ],
            correctAnswer: { 0: "true", 1: "true", 2: "false" },
            explanation: "",
        },
        {
            id: 10,
            type: "multiple_choice",
            content:
                "Cho hàm số $y=f(x)$ liên tục trên $[a;b]$ và $f(x)\\le 0, \\forall x\\in[a;b]$. Diện tích hình phẳng giới hạn bởi đồ thị hàm số $y=f(x)$, trục $Ox$ và hai đường thẳng $x=a, x=b$ ($a<b$) được tính bằng công thức nào sau đây?",
            options: [
                "A. $S=\\int_a^b f(x)\\,dx$.",
                "B. $S=-\\int_a^b f(x)\\,dx$.",
                "C. $S=\\pi\\int_a^b f(x)\\,dx$.",
                "D. $S=\\pi\\int_a^b [f(x)]^2\\,dx$.",
            ],
            correctAnswer: "B",
            explanation: "",
        },
        {
            id: 11,
            type: "multiple_choice",
            content:
                "Giáo viên chủ nhiệm lớp 12A khảo sát thời gian sử dụng điện thoại một ngày của học sinh trong lớp:<br><table class='w-full text-center border-collapse border border-gray-300 mt-2 text-sm'><tr><th class='border border-gray-300 p-2'>Thời gian (phút)</th><td class='border border-gray-300 p-2'>[30;60)</td><td class='border border-gray-300 p-2'>[60;90)</td><td class='border border-gray-300 p-2'>[90;120)</td><td class='border border-gray-300 p-2'>[120;150)</td></tr><tr><th class='border border-gray-300 p-2'>Số học sinh</th><td class='border border-gray-300 p-2'>12</td><td class='border border-gray-300 p-2'>8</td><td class='border border-gray-300 p-2'>10</td><td class='border border-gray-300 p-2'>15</td></tr></table><br>Làm tròn kết quả đến hàng phần trăm, độ lệch chuẩn của mẫu số liệu ghép nhóm trên là",
            options: ["A. $100,32$.", "B. $10,06$.", "C. $1291,56$.", "D. $35,94$."],
            correctAnswer: "D",
            explanation: "",
        },
        {
            id: 12,
            type: "multiple_choice",
            content: "Họ tất cả các nguyên hàm của hàm số $f(x)=\\frac{1}{x+2}$ là",
            options: [
                "A. $F(x)=\\frac{1}{2}\\ln(x+2)+C$.",
                "B. $F(x)=\\frac{1}{(x+2)^2}+C$.",
                "C. $F(x)=\\ln|x+2|+C$.",
                "D. $F(x)=-\\frac{1}{(x+2)^2}+C$.",
            ],
            correctAnswer: "C",
            explanation: "",
        },
        {
            id: 13,
            type: "drag_drop",
            content:
                "Trong không gian $Oxyz$, cho hai điểm $A(1;2;-4)$, $B(3;0;0)$.<br>1) Toạ độ của điểm $M$ thoả mãn điều kiện $\\overrightarrow{AM}=\\frac{1}{2}\\overrightarrow{AB}$ là [1].<br>2) Toạ độ của điểm $N$ thoả mãn điều kiện $\\overrightarrow{NA}=2\\overrightarrow{AB}$ là [2].",
            choices: ["$(2;1;-2)$", "$(4;2;-4)$", "$(-1;4;8)$", "$(-3;6;-12)$"],
            correctAnswer: ["$(2;1;-2)$", "$(-3;6;-12)$"],
            explanation: "",
        },
        {
            id: 14,
            type: "multiple_choice",
            content:
                "Cho mặt cầu $(S)$ có tâm $I$ và bán kính $R=7$. Đường thẳng $d$ cắt mặt cầu tại hai điểm $A, B$ thỏa mãn $AB=6$. Khoảng cách từ tâm $I$ đến đường thẳng $d$ bằng",
            options: ["A. $\\sqrt{31}$.", "B. $2\\sqrt{10}$.", "C. $\\sqrt{13}$.", "D. $\\sqrt{58}$."],
            correctAnswer: "B",
            explanation: "",
        },
        {
            id: 15,
            type: "drag_drop",
            content:
                "Trong một câu lạc bộ thiếu nhi có $40$ thành viên: có $14$ thành viên thích đá bóng, $13$ thành viên thích bơi lội, và $5$ thành viên vừa thích đá bóng vừa thích bơi lội. Chọn ngẫu nhiên một thành viên từ câu lạc bộ.<br>1) Xác suất thành viên đó thích đá bóng là [1].<br>2) Xác suất thành viên đó thích đá bóng hoặc thích bơi lội là [2].",
            choices: ["$\\frac{11}{20}$", "$\\frac{7}{20}$", "$\\frac{27}{40}$", "$\\frac{19}{40}$"],
            correctAnswer: ["$\\frac{7}{20}$", "$\\frac{11}{20}$"],
            explanation: "",
        },
        {
            id: 16,
            type: "multiple_choice",
            content:
                "Biết bán kính bánh xe BMW 520i là $23\\text{ cm}$. Giữa bánh xe có logo của hãng. Giả sử tại vị trí $A$ logo bánh xe đang như hình vẽ:<br><img src='https://i.postimg.cc/rwMYhFKP/16a.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Bánh xe lăn đến vị trí $B$ cách $A$ một khoảng $80,57\\text{ m}$ thì tại $B$ logo bánh xe ở vị trí nào trong các hình ảnh dưới đây?<br><img src='https://i.postimg.cc/ydgfJDrG/16b.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'>",
            options: ["A. Hình A.", "B. Hình B.", "C. Hình C.", "D. Hình D."],
            correctAnswer: "D",
            explanation: "",
        },
        {
            id: 17,
            type: "fill_blank",
            content: "Giới hạn $L=\\lim\\frac{1+3+5+\\dots+(2n-1)}{n^2+1}$ bằng ________.",
            options: [],
            correctAnswer: "1",
            explanation: "",
        },
        {
            id: 18,
            type: "multiple_choice",
            content:
                "Trong không gian $Oxyz$, cho điểm $M(2;3;-4)$. Phương trình của mặt phẳng $(P)$ chứa trục $Oz$ và đi qua điểm $M$ là",
            options: ["A. $3x-2y=0$.", "B. $4y+3z=0$.", "C. $3x+2y+3z=0$.", "D. $4x-3y+1=0$."],
            correctAnswer: "A",
            explanation: "",
        },
        {
            id: 19,
            type: "true_false",
            content:
                "Vận tốc (đơn vị: km/h) của $20$ ô tô khi đi qua một trạm kiểm tra tốc độ được thống kê theo thứ tự không giảm:<br>$42; 43; 43; 46; 46; 47; 48; 50; 50; 52; 54; 54; 55; 55; 56; 57; 58; 60; 62; 62$.<br>Xét tính đúng sai của các khẳng định sau:",
            options: [],
            propositions: [
                "a) Khoảng biến thiên của mẫu số liệu là $20$.",
                "b) Khoảng tứ phân vị của mẫu số liệu là $53$.",
                "c) Độ lệch chuẩn của mẫu số liệu (làm tròn đến hàng phần trăm) là $6,12$.",
            ],
            correctAnswer: { 0: "true", 1: "false", 2: "true" },
            explanation: "",
        },
        {
            id: 20,
            type: "fill_blank",
            content:
                "Bác An gửi tiết kiệm ngân hàng theo hình thức góp hàng quý, với lãi suất $0,55\\%$/quý. Lần đầu tiên bác An gửi $2$ triệu đồng; cứ sau mỗi quý bác An gửi nhiều hơn số tiền đã gửi quý trước là $200$ nghìn đồng. Giả sử lãi suất không đổi trong suốt thời gian gửi. Sau $1$ năm bác An nhận được tổng số tiền là ________ đồng (làm tròn đến hàng đơn vị).",
            options: [],
            correctAnswer: "9321637",
            explanation: "",
        },
        {
            id: 21,
            type: "fill_blank",
            content:
                "Cho tập hợp $A=\\{1;2;3;\\dots;42\\}$. Số cách chọn ra hai phần tử của $A$ sao cho tích của chúng chia hết cho $4$ bằng ________.",
            options: [],
            correctAnswer: "420",
            explanation: "",
        },
        {
            id: 22,
            type: "multiple_choice",
            content:
                "Gọi $S$ là tập hợp tất cả các giá trị nguyên của $m$ thuộc đoạn $[-2025;2025]$ để hàm số $y=\\ln(x^2-2x-m+1)$ có tập xác định là $\\mathbb{R}$. Số phần tử của tập hợp $S$ là",
            options: ["A. $2026$.", "B. $2025$.", "C. $2024$.", "D. $2023$."],
            correctAnswer: "B",
            explanation: "",
        },
        {
            id: 23,
            type: "true_false",
            content:
                "Cho phương trình $25^x-m\\cdot 5^{x+1}+7m^2-7=0$. Đặt $5^x=t$ ($t>0$). Gọi $S$ là tập hợp tất cả các giá trị nguyên của tham số $m$ để phương trình đã cho có hai nghiệm phân biệt. Xét tính đúng sai của các khẳng định sau:",
            options: [],
            propositions: [
                "a) Phương trình đã cho tương đương $t^2-5mt+7m^2-7=0$ (*).",
                "b) Với mỗi nghiệm $t$ dương của phương trình (*) cho ta một nghiệm $x$ của phương trình ban đầu.",
                "c) Tổng tất cả các phần tử của $S$ bằng $0$.",
            ],
            correctAnswer: { 0: "true", 1: "true", 2: "false" },
            explanation: "",
        },
        {
            id: 24,
            type: "fill_blank",
            content:
                "Biết đồ thị hàm số $y=f(x)=ax^4+bx^2+c$ có hai điểm cực trị là $A(0;-3)$ và $B(1;-5)$. Khi đó, giá trị $f(2)$ bằng ________.",
            options: [],
            correctAnswer: "13",
            explanation: "",
        },
        {
            id: 25,
            type: "true_false",
            content: "Xét tính đúng sai của các khẳng định sau:",
            options: [],
            propositions: [
                "a) Diện tích của hình phẳng được giới hạn bởi đường cong $y=3x^2+1$, trục hoành và hai đường thẳng $x=0, x=2$ là $10$ (đơn vị diện tích).",
                "b) Cho hình phẳng $D$ giới hạn bởi đường cong $y=\\sqrt{x^2+1}$, trục hoành và các đường thẳng $x=0, x=1$. Khối tròn xoay được tạo thành khi quay $D$ quanh $Ox$ có thể tích là $V=\\frac{4}{3}$ (đơn vị thể tích).",
            ],
            correctAnswer: { 0: "true", 1: "false" },
            explanation: "",
        },
        {
            id: 26,
            type: "true_false",
            content:
                "Trong mặt phẳng tọa độ $Oxy$, cho tam giác $ABC$ có $B(2;-1)$, phương trình đường thẳng chứa đường cao $AH: x+2y+10=0$, phương trình đường thẳng chứa trung tuyến $CM: 3x-2y+5=0$. Xét tính đúng sai của các khẳng định sau:",
            options: [],
            propositions: [
                "a) Phương trình đường thẳng $BC: 2x-y-5=0$.",
                "b) Toạ độ của điểm $C$ là $(-15;-25)$.",
                "c) Toạ độ của điểm $A$ là $\\left(-7;-\\frac{3}{2}\\right)$.",
            ],
            correctAnswer: { 0: "true", 1: "false", 2: "true" },
            explanation: "",
        },
        {
            id: 27,
            type: "true_false",
            content:
                "Một chiếc hộp kín chứa $2$ quả bóng đỏ và $18$ quả bóng vàng có cùng kích thước. Ba bạn Nhi, Phương, Quân lần lượt chọn ngẫu nhiên một quả bóng từ hộp và không hoàn trả lại. Người nào lấy được quả bóng đỏ trước là người thắng cuộc. Xét tính đúng sai của các khẳng định sau:",
            options: [],
            propositions: [
                "a) Trong một lần chơi, người chơi đầu tiên có xác suất thắng lớn nhất.",
                "b) Trong một lần chơi, xác suất thắng của người chơi thứ hai là $0,09$.",
            ],
            correctAnswer: { 0: "true", 1: "false" },
            explanation: "",
        },
        {
            id: 28,
            type: "fill_blank",
            content:
                "Khoa Công nghệ thông tin sử dụng hệ thang điểm gồm $8$ bậc ($A, B^+, B, C^+, C, D^+, D, F$). Theo nguyên lý Dirichlet, để chắc chắn có một thang điểm có ít nhất $10$ sinh viên cùng đạt trong một học phần thì cần tối thiểu ________ sinh viên đăng ký vào lớp học phần đó.",
            options: [],
            correctAnswer: "73",
            explanation: "",
        },
        {
            id: 29,
            type: "multiple_choice",
            content:
                "Cho $a$ là số tự nhiên sao cho $B=a^4\\cdot(a+1)^5$ có đúng $60$ ước là số nguyên. Tổng các ước là số nguyên tố của $B$ bằng",
            options: ["A. $18$.", "B. $9$.", "C. $10$.", "D. $5$."],
            correctAnswer: "D",
            explanation: "",
        },
        {
            id: 30,
            type: "true_false",
            content:
                "Chi phí để sản xuất $x$ cuốn sách được cho bởi $C(x)=0,0001x^2-0,2x+10000$ (đơn vị: vạn đồng). Mỗi cuốn sách khi phát hành có thêm chi phí là $5000$ đồng. Gọi $T(x)$ là tổng chi phí và $M(x)=\\frac{T(x)}{x}$ là chi phí trung bình để sản xuất và phát hành $x$ cuốn sách (biết $1$ vạn đồng $= 10\\,000$ đồng). Mỗi phát biểu sau đây là đúng hay sai?",
            options: [],
            propositions: [
                "a) Sản xuất $1000$ cuốn sách sẽ tiết kiệm chi phí sản xuất nhất.",
                "b) $M(x)=\\frac{0,0001x^2+4,8x+10000}{x}$ (vạn đồng).",
                "c) Chi phí trung bình để sản xuất và phát hành $x$ cuốn sách đạt giá trị nhỏ nhất là $23$ nghìn đồng/1 cuốn sách.",
            ],
            correctAnswer: { 0: "true", 1: "false", 2: "true" },
            explanation: "",
        },
        {
            id: 31,
            type: "multiple_choice",
            content:
                "Cửa hàng bánh của chị Mai bán bánh Trung thu theo cách: bán cho người đầu tiên $\\frac{1}{2}$ số bánh và tặng thêm $2$ chiếc, bán cho người thứ hai $\\frac{1}{2}$ số bánh còn lại và tặng thêm $2$ chiếc. Tiếp tục như vậy, sau khi bán cho người thứ bảy thì cửa hàng chỉ còn $1$ chiếc bánh. Số bánh nhân đặc biệt mà cửa hàng chị Mai đã bán trong tết Trung thu năm nay là bao nhiêu?",
            options: ["A. $507$.", "B. $508$.", "C. $636$.", "D. $635$."],
            correctAnswer: "D",
            explanation: "",
        },
        {
            id: 32,
            type: "drag_drop",
            content:
                "Cho khai triển $(1+x+x^2+x^3)^5=a_0+a_1x+a_2x^2+\\dots+a_{15}x^{15}$.<br>1) Giá trị của $S=a_0+a_1+\\dots+a_{15}$ bằng [1].<br>2) Giá trị của $a_{10}$ bằng [2].",
            choices: ["$1024$", "$100$", "$101$", "$128$"],
            correctAnswer: ["$1024$", "$101$"],
            explanation: "",
        },
        {
            id: 33,
            type: "true_false",
            content:
                "Với mỗi số nguyên dương $n$, đặt $u_n=\\frac{n}{\\sqrt{4n^4+1}}+\\frac{n}{\\sqrt{4n^4+2}}+\\dots+\\frac{n}{\\sqrt{4n^4+n}}$. Mỗi phát biểu sau đây là đúng hay sai?",
            options: [],
            propositions: [
                "a) $\\lim_{n\\to+\\infty}\\frac{n}{\\sqrt{4n^4+1}}=0$.",
                "b) $\\lim_{n\\to+\\infty}u_n=0$.",
                "c) Tồn tại vô số số nguyên dương $n$ để $u_n>\\frac{10^{90}}{2\\cdot 10^{90}+1}$.",
            ],
            correctAnswer: { 0: "true", 1: "false", 2: "true" },
            explanation: "",
        },
        {
            id: 34,
            type: "multiple_choice",
            content:
                "Cho hàm số $y=f(x)$ là hàm đa thức bậc bốn, có đồ thị $y=f'(x)$ như hình vẽ dưới đây.<br><img src='https://i.postimg.cc/dQCHwTC5/34.png' class='mt-4 mb-4 w-full max-w-xs mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Phương trình $f(x)=0$ có $4$ nghiệm thực phân biệt khi và chỉ khi",
            options: ["A. $f(0)<0$.", "B. $f(0)<0<f(n)$.", "C. $f(0)>0$.", "D. $f(0)<0<f(m)$."],
            correctAnswer: "D",
            explanation: "",
        },
        {
            id: 35,
            type: "drag_drop",
            content:
                "Hình bên là bản mô phỏng một đường trượt ván bằng bê tông, phần đường cong là đồ thị hàm bậc ba $y=f(x)=ax^3+bx^2+cx+d$ nhận điểm $O$ làm tâm đối xứng và nối liền tiếp tuyến ngang với hai đầu (chiều cao $3\\text{ m}$, chiều ngang $4\\text{ m}$).<br><img src='https://i.postimg.cc/jdQMJ0Zh/35.png' class='mt-4 mb-4 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'><br>1) Giá trị $2f(-2)$ bằng [1].<br>2) Giá trị $8f'(0)$ bằng [2].<br>3) Giá trị của $4a-5c$ bằng [3].",
            choices: ["$-3$", "$-9$", "$6$", "$3$"],
            correctAnswer: ["$3$", "$-9$", "$6$"],
            explanation: "",
        },
        {
            id: 36,
            type: "multiple_choice",
            content:
                "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình thang vuông tại $A$ và $D$ với $AB=AD=2CD=2a$. Hình chiếu vuông góc của $S$ trên mặt phẳng $(ABCD)$ là trung điểm $M$ của $AD$ (như hình vẽ).<br><img src='https://i.postimg.cc/CKd7tZYD/36.png' class='mt-4 mb-4 w-full max-w-xs mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Biết khoảng cách từ $D$ đến $(SBC)$ bằng $\\frac{a\\sqrt{15}}{5}$. Số đo của góc nhị diện $[S,BC,A]$ là",
            options: ["A. $30^\\circ$.", "B. $90^\\circ$.", "C. $60^\\circ$.", "D. $45^\\circ$."],
            correctAnswer: "C",
            explanation: "",
        },
        {
            id: 37,
            type: "true_false",
            content:
                "Trong không gian $Oxyz$, cho điểm $A(1;2;-3)$ và đường thẳng $d:\\frac{x-2}{1}=\\frac{y+1}{-2}=\\frac{z}{3}$. Gọi $(P)$ là mặt phẳng chứa đường thẳng $d$ sao cho khoảng cách từ điểm $A$ đến $(P)$ là lớn nhất. Gọi $H, K$ lần lượt là chân đường vuông góc kẻ từ $A$ xuống $d$ và $(P)$. Mỗi phát biểu sau đây là đúng hay sai?",
            options: [],
            propositions: [
                "a) Tọa độ điểm $H$ là $\\left(\\frac{6}{7};\\frac{9}{7};\\frac{24}{7}\\right)$.",
                "b) $AH\\le AK$.",
                "c) Khoảng cách từ $A$ đến đường thẳng $d$ là $\\frac{\\sqrt{35}}{7}$.",
                "d) Phương trình mặt phẳng $(P)$ là $x+5y+3z+3=0$.",
            ],
            correctAnswer: { 0: "false", 1: "false", 2: "true", 3: "true" },
            explanation: "",
        },
        {
            id: 38,
            type: "multiple_choice",
            content:
                "Trong không gian $Oxyz$, cho điểm $K(1;1;-2)$ và mặt cầu $(S): (x-1)^2+(y-1)^2+(z+1)^2=100$. Cho hai điểm $A, B$ thay đổi trên mặt cầu $(S)$ nhưng luôn thoả mãn điều kiện $AB=16$. Giá trị nhỏ nhất của biểu thức $KA^2-KB^2$ là",
            options: ["A. $0$.", "B. $-256$.", "C. $-32\\sqrt{17}$.", "D. $-32$."],
            correctAnswer: "D",
            explanation: "",
        },
        {
            id: 39,
            type: "fill_blank",
            content:
                "Trong một cuộc thi nấu ăn, xác suất làm xong bánh đúng thời gian quy định của Mai, Nga, Phương lần lượt là $x, y$ và $0,18$ ($x<y$). Biết xác suất để ít nhất một người làm xong bánh đúng giờ là $0,7991$ và xác suất để cả ba đều làm xong đúng giờ là $0,0351$. Xác suất để có đúng hai người làm xong bánh đúng thời gian là ________. <i>(Dùng dấu phẩy phân cách phần thập phân)</i>",
            options: [],
            correctAnswer: "0,2607",
            explanation: "",
        },
        {
            id: 40,
            type: "multiple_choice",
            content:
                "Trong một buổi tập sút penalty của một câu lạc bộ có $85\\%$ cầu thủ lựa chọn sút bóng về phía bên trái của khung thành. Nếu đá về bên trái thì xác suất ghi bàn là $0,7$, còn nếu không đá về bên trái thì xác suất ghi bàn là $0,6$. Chọn ngẫu nhiên một cầu thủ, biết rằng cầu thủ này ghi bàn. Xác suất để cầu thủ đó đá bóng về phía bên trái khung thành là",
            options: [
                "A. $\\frac{119}{200}$.",
                "B. $\\frac{51}{100}$.",
                "C. $\\frac{34}{41}$.",
                "D. $\\frac{119}{137}$.",
            ],
            correctAnswer: "D",
            explanation: "",
        },
    ],
    tsa_toan_02: [
        {
            id: 1,
            type: "multiple_choice",
            content:
                "Phần nguyên của số thực $x$ là số nguyên lớn nhất không vượt quá $x$, kí hiệu là $[x]$ (ví dụ: $\\left[2\\frac{1}{2}\\right]=[2,5]=2; [-7,2]=-8$). Biết số $x=\\sqrt{2+\\sqrt{2+\\sqrt{2+\\dots}}}$ với $n$ dấu căn. Giá trị của $[x]$ bằng bao nhiêu?",
            options: ["A. $1$.", "B. $2$.", "C. $0$.", "D. $-1$."],
            correctAnswer: "A",
            explanation: "",
        },
        {
            id: 2,
            type: "drag_drop",
            content:
                "Cho hàm số $y=\\frac{x+\\sqrt{x}}{\\sqrt{x^2-1}}$.<br>- Tổng số đường tiệm cận đứng và tiệm cận ngang của đồ thị hàm số bằng [1].<br>- Khoảng cách từ $A(2;3)$ đến tiệm cận đứng của đồ thị hàm số bằng [2].",
            choices: ["$3$", "$4$", "$1$", "$2$"],
            correctAnswer: ["$2$", "$1$"],
            explanation: "",
        },
        {
            id: 3,
            type: "multiple_choice",
            content: "Cho đa giác lồi $n$ đỉnh ($n>3$). Số tam giác có $3$ đỉnh là $3$ đỉnh của đa giác đã cho là",
            options: ["A. $A_n^3$.", "B. $C_n^3$.", "C. $\\frac{C_n^3}{3!}$.", "D. $n!$."],
            correctAnswer: "B",
            explanation: "",
        },
        {
            id: 4,
            type: "true_false",
            content: "Cho hàm số $f(x)=x^3-\\frac{1}{2}x^2-4x$. Mỗi phát biểu sau đây là đúng hay sai?",
            options: [],
            propositions: [
                "a) Đạo hàm của hàm số $y=f(x)$ tại $x=4$ là $f'(4)=3$.",
                "b) Nghiệm của bất phương trình $f'(x)<0$ là $T=\\left(1;\\frac{4}{3}\\right)$.",
            ],
            correctAnswer: { 0: "false", 1: "false" },
            explanation: "",
        },
        {
            id: 5,
            type: "fill_blank",
            content:
                "Trong không gian $Oxyz$, cho mặt cầu $(S): x^2+y^2+z^2-2x+4y-4z-27=0$. Bán kính $R$ của mặt cầu $(S)$ bằng ________.",
            options: [],
            correctAnswer: "6",
            explanation: "",
        },
        {
            id: 6,
            type: "drag_drop",
            content:
                "Cho dãy số $(u_n)$ là một cấp số cộng có $u_1=3$ và công sai $d=4$.<br>- Tổng của [1] số hạng đầu của dãy số $(u_n)$ là $S_n=253$.<br>- Số hạng thứ $10$ của dãy số $(u_n)$ là $u_{10}=$ [2].",
            choices: ["$39$", "$40$", "$10$", "$11$"],
            correctAnswer: ["$11$", "$39$"],
            explanation: "",
        },
        {
            id: 7,
            type: "multiple_choice",
            content:
                "Trong không gian $Oxyz$, cho hai điểm $A(1;3;-1)$, $B(3;-1;5)$. Tọa độ của điểm $M$ thỏa mãn hệ thức $\\overrightarrow{MA}=3\\overrightarrow{MB}$ là",
            options: [
                "A. $M\\left(\\frac{5}{3};\\frac{13}{3};1\\right)$.",
                "B. $M\\left(\\frac{7}{3};\\frac{1}{3};3\\right)$.",
                "C. $M\\left(\\frac{7}{3};\\frac{1}{3};-3\\right)$.",
                "D. $M(4;-3;8)$.",
            ],
            correctAnswer: "D",
            explanation: "",
        },
        {
            id: 8,
            type: "true_false",
            content:
                'Một lớp học có $40$ học sinh, trong đó có $18$ học sinh tham gia môn bóng đá và $10$ học sinh tham gia môn bóng chuyền, trong đó có $6$ học sinh tham gia cả hai môn. Chọn ngẫu nhiên một học sinh, gọi $A$ là biến cố "Chọn được học sinh tham gia bóng đá", $B$ là biến cố "Chọn được học sinh tham gia bóng chuyền". Mỗi phát biểu sau đây là đúng hay sai?',
            options: [],
            propositions: [
                "a) $P(A)=\\frac{9}{20}$.",
                "b) $P(AB)=\\frac{7}{20}$.",
                "c) Xác suất để học sinh được chọn có tham gia ít nhất một trong hai môn thể thao bằng $\\frac{13}{20}$.",
            ],
            correctAnswer: { 0: "true", 1: "false", 2: "false" },
            explanation: "",
        },
        {
            id: 9,
            type: "fill_blank",
            content: "Có ________ cặp số nguyên $(x;y)$ thỏa mãn phương trình: $x^2+5y^2+4xy+2x+4y-3=0$.",
            options: [],
            correctAnswer: "4",
            explanation: "",
        },
        {
            id: 10,
            type: "drag_drop",
            content:
                "Cho phương trình $\\log_4(x+1)^2+2=\\log_{\\sqrt{2}}\\sqrt{4-x}+\\log_8(4+x)^3$.<br>- Số nghiệm của phương trình đã cho là [1].<br>- Tổng của các nghiệm của phương trình đã cho là [2].",
            choices: ["$1$", "$2-\\sqrt{6}$", "$2$", "$4-2\\sqrt{6}$"],
            correctAnswer: ["$2$", "$4-2\\sqrt{6}$"],
            explanation: "",
        },
        {
            id: 11,
            type: "multiple_choice",
            content:
                "Phương trình $\\sin\\left(3x+\\frac{\\pi}{3}\\right)=-\\frac{\\sqrt{3}}{2}$ có bao nhiêu nghiệm thuộc khoảng $\\left(0;\\frac{\\pi}{2}\\right)$?",
            options: ["A. $3$.", "B. $4$.", "C. $1$.", "D. $2$."],
            correctAnswer: "D",
            explanation: "",
        },
        {
            id: 12,
            type: "drag_drop",
            content:
                "Cho hai hàm số $F(x)=(x^2+ax+b)e^{-x}$ và $f(x)=(-x^2+3x+6)e^{-x}$. Để $F(x)$ là một nguyên hàm của hàm số $f(x)$ thì $a=$ [1]; $b=$ [2].",
            choices: ["$5$", "$3$", "$-7$", "$-1$"],
            correctAnswer: ["$-1$", "$-7$"],
            explanation: "",
        },
        {
            id: 13,
            type: "true_false",
            content:
                "Cho hàm số $y=f(x)=\\begin{cases} \\frac{\\sqrt{1-x}-\\sqrt{1+x}}{x} & \\text{khi } x<0 \\\\ m+\\frac{1-x}{1+x} & \\text{khi } x\\ge 0 \\end{cases}$. Mỗi phát biểu sau đây là đúng hay sai?",
            options: [],
            propositions: [
                "a) Hàm số $y=f(x)$ gián đoạn tại $x=0$ khi $m=-1$.",
                "b) Hàm số $y=f(x)$ liên tục trên $\\mathbb{R}$ khi $m\\ne -2$.",
            ],
            correctAnswer: { 0: "true", 1: "false" },
            explanation: "",
        },
        {
            id: 14,
            type: "fill_blank",
            content:
                "Trong thời gian liên tục $25$ năm, một người lao động luôn gửi đúng $4\\,000\\,000$ đồng vào một ngày cố định của tháng ở ngân hàng $M$ với lãi suất không đổi $0,6\\%$/tháng. Số tiền người đó có được sau $25$ năm là ________ triệu đồng. <i>(Làm tròn đến chữ số thập phân thứ ba)</i>",
            options: [],
            correctAnswer: "3364,867",
            explanation: "",
        },
        {
            id: 15,
            type: "drag_drop",
            content:
                "- Ước chung của hai số $n+3$ và $2n+5$ là [1], với mọi $n\\in\\mathbb{N}$.<br>- Có [2] bộ số thỏa mãn hai số có tổng bằng $224$ và ước chung lớn nhất bằng $28$.",
            choices: ["$7$", "$2$", "$1$", "$5$"],
            correctAnswer: ["$1$", "$2$"],
            explanation: "",
        },
        {
            id: 16,
            type: "multiple_choice",
            content:
                "Cho dãy số $(a_n)$ thỏa mãn $a_1=1$ và $a_n=10a_{n-1}-1$, $\\forall n\\ge 2$. Giá trị nhỏ nhất của $n$ để $\\log a_n > 100$ là",
            options: ["A. $100$.", "B. $101$.", "C. $102$.", "D. $103$."],
            correctAnswer: "C",
            explanation: "",
        },
        {
            id: 17,
            type: "fill_blank",
            content:
                "Hai người ngang tài ngang sức tranh chức vô địch của một cuộc thi cờ tướng. Người giành chiến thắng là người đầu tiên thắng được năm ván cờ. Tại thời điểm người chơi thứ nhất đã thắng $4$ ván và người chơi thứ hai mới thắng $2$ ván, xác suất để người chơi thứ nhất giành chiến thắng là ________. <i>(Viết dưới dạng số thập phân)</i>",
            options: [],
            correctAnswer: "0,875",
            explanation: "",
        },
        {
            id: 18,
            type: "multiple_choice",
            content:
                "Cho hàm số $y=\\frac{1-m\\sin x}{\\cos x+2}$. Có bao nhiêu giá trị nguyên của tham số $m$ thuộc đoạn $[0;10]$ để giá trị nhỏ nhất của hàm số nhỏ hơn $-2$?",
            options: ["A. $1$.", "B. $9$.", "C. $3$.", "D. $6$."],
            correctAnswer: "D",
            explanation: "",
        },
        {
            id: 19,
            type: "drag_drop",
            content:
                "Người ta đo đường kính của $61$ cây gỗ được trồng sau $12$ năm (đơn vị: cm) và thu được bảng tần số ghép nhóm sau:<br><table class='w-full text-center border-collapse border border-gray-300 mt-2 mb-3 text-sm'><tr><th class='border border-gray-300 p-2'>Đường kính</th><td class='border border-gray-300 p-2'>[20;25)</td><td class='border border-gray-300 p-2'>[25;30)</td><td class='border border-gray-300 p-2'>[30;35)</td><td class='border border-gray-300 p-2'>[35;40)</td><td class='border border-gray-300 p-2'>[40;45)</td></tr><tr><th class='border border-gray-300 p-2'>Số cây</th><td class='border border-gray-300 p-2'>4</td><td class='border border-gray-300 p-2'>12</td><td class='border border-gray-300 p-2'>26</td><td class='border border-gray-300 p-2'>13</td><td class='border border-gray-300 p-2'>6</td></tr></table>- Tứ phân vị thứ nhất của mẫu số liệu ghép nhóm bằng [1].<br>- Tứ phân vị thứ hai của mẫu số liệu ghép nhóm bằng [2].<br>- Tứ phân vị thứ ba của mẫu số liệu ghép nhóm bằng [3]. <i>(Làm tròn đến chữ số thập phân thứ hai)</i>",
            choices: ["$32,79$", "$29,69$", "$32,59$", "$36,44$"],
            correctAnswer: ["$29,69$", "$32,79$", "$36,44$"],
            explanation: "",
        },
        {
            id: 20,
            type: "fill_blank",
            content:
                "Cổng trường Đại học Bách Khoa Hà Nội có hình dạng Parabol, chiều rộng $8\\text{ m}$, chiều cao $12,5\\text{ m}$. Diện tích của cổng là ________ $\\text{m}^2$. <i>(Nhập phân số tối giản a/b)</i>",
            options: [],
            correctAnswer: "200/3",
            explanation: "",
        },
        {
            id: 21,
            type: "multiple_choice",
            content:
                "Cho tam giác $ABC$ có $b=7, c=5, \\cos A=\\frac{3}{5}$. Độ dài đường cao $h_a$ của $\\Delta ABC$ bằng",
            options: ["A. $2\\sqrt{2}$.", "B. $7\\sqrt{2}$.", "C. $4\\sqrt{2}$.", "D. $\\frac{7\\sqrt{2}}{2}$."],
            correctAnswer: "D",
            explanation: "",
        },
        {
            id: 22,
            type: "fill_blank",
            content:
                "Khi gắn hệ tọa độ $Oxyz$ (đơn vị: km) vào một sân bay, mặt phẳng $(Oxy)$ trùng với mặt sân bay. Một máy bay bay theo đường thẳng từ vị trí $A(5;0;5)$ đến vị trí $B(10;10;3)$ và hạ cánh tại vị trí $M(a;b;0)$. Giá trị của $2a-b$ bằng ________.",
            options: [],
            correctAnswer: "10",
            explanation: "",
        },
        {
            id: 23,
            type: "fill_blank",
            content:
                "Cho hàm số $y=\\frac{2x+1}{x+1}$ có đồ thị $(C)$. Có ________ tiếp tuyến của đồ thị $(C)$ song song với đường thẳng $\\Delta: y=x+1$.",
            options: [],
            correctAnswer: "1",
            explanation: "",
        },
        {
            id: 24,
            type: "true_false",
            content: "Cho hàm số $y=x^2\\cdot e^{-x}$. Mỗi phát biểu sau đây là đúng hay sai?",
            options: [],
            propositions: [
                "a) Hàm số không có giá trị lớn nhất và giá trị nhỏ nhất.",
                "b) Hàm số đạt cực đại tại $x=0$ và đạt cực tiểu tại $x=2$.",
                "c) Giá trị nhỏ nhất của hàm số bằng $0$.",
            ],
            correctAnswer: { 0: "false", 1: "false", 2: "true" },
            explanation: "",
        },
        {
            id: 25,
            type: "multiple_choice",
            content:
                "Cho tập $A=\\{1;2;3;\\dots;2023;2024\\}$. Có bao nhiêu cách chọn $5$ số từ tập hợp $A$ sao cho các số được chọn lập thành một cấp số nhân tăng có công bội là một số nguyên dương?",
            options: ["A. $126$.", "B. $161$.", "C. $111$.", "D. $150$."],
            correctAnswer: "B",
            explanation: "",
        },
        {
            id: 26,
            type: "drag_drop",
            content:
                "Cho hàm số bậc hai $y=f(x)$ có đồ thị $(P)$ và đường thẳng $d$ cắt $(P)$ tại hai điểm như trong hình vẽ. Biết rằng hình phẳng giới hạn bởi $(P)$ và $d$ có diện tích $S=\\frac{125}{9}$.<br><img src='https://i.postimg.cc/Sx9NGdYV/26.png' class='mt-4 mb-4 w-full max-w-xs mx-auto rounded-lg border border-gray-200 shadow-sm'><br>- Phương trình đường thẳng $d$ là [1].<br>- $\\int_1^6 f'(x)\\,dx$ bằng [2].<br>- $\\int_1^6 f(x)\\,dx$ bằng [3].",
            choices: ["$y=2x+1$", "$\\frac{245}{18}$", "$5$", "$8$", "$y=x+2$", "$\\frac{745}{18}$"],
            correctAnswer: ["$y=x+2$", "$5$", "$\\frac{245}{18}$"],
            explanation: "",
        },
        {
            id: 27,
            type: "multiple_choice",
            content:
                "Trong không gian $Oxyz$, cho điểm $A(2;-1;-2)$ và đường thẳng $(d):\\frac{x-1}{1}=\\frac{y-1}{-1}=\\frac{z-1}{1}$. Gọi $(P)$ là mặt phẳng đi qua điểm $A$, song song với đường thẳng $(d)$ và khoảng cách từ đường thẳng $(d)$ tới mặt phẳng $(P)$ là lớn nhất. Mặt phẳng $(P)$ vuông góc với mặt phẳng nào sau đây?",
            options: ["A. $x-y-6=0$.", "B. $x+3y+2z+10=0$.", "C. $x-2y-3z-1=0$.", "D. $3x+z+2=0$."],
            correctAnswer: "D",
            explanation: "",
        },
        {
            id: 28,
            type: "multiple_choice",
            content:
                "Cho hình chóp $S.ABCD$ có $ABCD$ là hình chữ nhật tâm $O$ với $AB=a, BC=a\\sqrt{3}$. Hình chiếu vuông góc của $S$ lên mặt phẳng $(ABCD)$ là trung điểm $AO$. Biết góc giữa hai mặt phẳng $(SAC)$ và $(SBC)$ là $60^\\circ$. Thể tích khối chóp $S.ABCD$ là",
            options: [
                "A. $\\frac{a^3\\sqrt{3}}{3}$.",
                "B. $\\frac{a^3\\sqrt{3}}{2}$.",
                "C. $\\frac{a^3}{2}$.",
                "D. $\\frac{a^3\\sqrt{6}}{8}$.",
            ],
            correctAnswer: "D",
            explanation: "",
        },
        {
            id: 29,
            type: "true_false",
            content: "Cho hàm số $y=x^4-4x^3+(m-2)x^2+8x+4$ có đồ thị $(C)$. Mỗi phát biểu sau đây là đúng hay sai?",
            options: [],
            propositions: [
                "a) Với $m=2$ thì đồ thị hàm số $(C)$ đã cho cắt trục hoành tại $3$ điểm phân biệt.",
                "b) Có tất cả $10$ giá trị nguyên của $m$ để đồ thị hàm số $(C)$ đã cho cắt trục hoành tại đúng hai điểm có hoành độ lớn hơn $1$.",
            ],
            correctAnswer: { 0: "false", 1: "false" },
            explanation: "",
        },
        {
            id: 30,
            type: "multiple_choice",
            content:
                "Cho hình lăng trụ đứng $ABC.A'B'C'$. Biết rằng góc giữa hai mặt phẳng $(A'BC)$ và $(ABC)$ là $30^\\circ$, tam giác $A'BC$ đều và có diện tích bằng $\\sqrt{3}$. Thể tích khối lăng trụ $ABC.A'B'C'$ bằng",
            options: ["A. $2\\sqrt{3}$.", "B. $6$.", "C. $\\frac{3\\sqrt{3}}{4}$.", "D. $\\frac{\\sqrt{3}}{4}$."],
            correctAnswer: "C",
            explanation: "",
        },
        {
            id: 31,
            type: "fill_blank",
            content:
                "Một người thống kê lại thời gian thực hiện các cuộc gọi điện thoại (đơn vị: giây) của người đó trong một tuần ở bảng sau:<br><table class='w-full text-center border-collapse border border-gray-300 mt-2 mb-3 text-sm'><tr><th class='border border-gray-300 p-2'>Thời gian</th><td class='border border-gray-300 p-2'>[0;60)</td><td class='border border-gray-300 p-2'>[60;120)</td><td class='border border-gray-300 p-2'>[120;180)</td><td class='border border-gray-300 p-2'>[180;240)</td><td class='border border-gray-300 p-2'>[240;300)</td><td class='border border-gray-300 p-2'>[300;360)</td></tr><tr><th class='border border-gray-300 p-2'>Số cuộc gọi</th><td class='border border-gray-300 p-2'>8</td><td class='border border-gray-300 p-2'>10</td><td class='border border-gray-300 p-2'>7</td><td class='border border-gray-300 p-2'>5</td><td class='border border-gray-300 p-2'>2</td><td class='border border-gray-300 p-2'>1</td></tr></table>Khoảng tứ phân vị của mẫu số liệu ghép nhóm trên bằng ________.",
            options: [],
            correctAnswer: "116,3",
            explanation: "",
        },
        {
            id: 32,
            type: "fill_blank",
            content:
                "Một đống đất được vun thành hình một khối chóp cụt tứ giác đều có cạnh đáy lớn bằng $2\\text{ m}$, cạnh đáy nhỏ bằng $1\\text{ m}$ và chiều cao bằng $2\\text{ m}$.<br><img src='https://i.postimg.cc/SsgyKt3t/32.png' class='mt-4 mb-4 w-full max-w-xs mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Thể tích đống đất có giá trị gần nhất bằng ________ $\\text{m}^3$. <i>(Làm tròn đến chữ số thập phân thứ hai)</i>",
            options: [],
            correctAnswer: "4,67",
            explanation: "",
        },
        {
            id: 33,
            type: "multiple_choice",
            content:
                "Gọi $S$ là tập hợp tất cả các giá trị của tham số $m$ để bất phương trình $\\log_3(x^2-5x+m)>\\log_3(x-2)$ có tập nghiệm chứa khoảng $(2;+\\infty)$. Khẳng định nào sau đây là đúng?",
            options: ["A. $S=(7;+\\infty)$.", "B. $S=[6;+\\infty)$.", "C. $S=(-\\infty;4)$.", "D. $S=(-\\infty;5]$."],
            correctAnswer: "A",
            explanation: "",
        },
        {
            id: 34,
            type: "true_false",
            content:
                "Cho hình chóp $S.ABCD$ có đáy là hình thoi tâm $O$, đường thẳng $SO$ vuông góc với mặt phẳng $(ABCD)$. Biết $AB=SB=a$, $SO=\\frac{a\\sqrt{6}}{3}$. Gọi $M$ là trung điểm của $SA$. Mỗi phát biểu sau đây là đúng hay sai?",
            options: [],
            propositions: [
                "a) Góc giữa hai mặt phẳng $(SAB)$ và $(SAD)$ là góc $\\widehat{BMD}$.",
                "b) Số đo góc $\\widehat{BMO}=60^\\circ$.",
                "c) Số đo góc giữa hai mặt phẳng $(SAB)$ và $(SAD)$ là $60^\\circ$.",
            ],
            correctAnswer: { 0: "true", 1: "false", 2: "false" },
            explanation: "",
        },
        {
            id: 35,
            type: "multiple_choice",
            content:
                "An và Bình cùng tham gia kì thi thử Tốt nghiệp THPT. Ngoài ba môn bắt buộc, An và Bình đều đăng kí thi thêm đúng hai môn tự chọn trong ba môn Vật lí, Hóa học và Sinh học. Mỗi môn tự chọn có $8$ mã đề thi khác nhau. Xác suất để An và Bình có chung đúng một môn thi tự chọn và chung một mã đề là",
            options: ["A. $\\frac{1}{9}$.", "B. $\\frac{1}{10}$.", "C. $\\frac{1}{12}$.", "D. $\\frac{1}{24}$."],
            correctAnswer: "C",
            explanation: "",
        },
        {
            id: 36,
            type: "multiple_choice",
            content:
                "Cho hình lăng trụ $ABC.A'B'C'$ có đáy $ABC$ là tam giác đều cạnh $a$. Hình chiếu của $A'$ lên mặt phẳng $(ABC)$ trùng với trung điểm $BC$. Biết góc giữa hai mặt phẳng $(ABB'A')$ và $(A'B'C')$ bằng $60^\\circ$. Khoảng cách $d$ giữa hai đường thẳng $B'C'$ và $AA'$ bằng bao nhiêu?",
            options: [
                "A. $d=\\frac{3a\\sqrt{7}}{14}$.",
                "B. $d=\\frac{a\\sqrt{21}}{14}$.",
                "C. $d=\\frac{3a}{4}$.",
                "D. $d=\\frac{a\\sqrt{3}}{4}$.",
            ],
            correctAnswer: "A",
            explanation: "",
        },
        {
            id: 37,
            type: "fill_blank",
            content:
                "Trong không gian $Oxyz$, cho đường thẳng $d:\\frac{x}{2}=\\frac{y-1}{-1}=\\frac{z+1}{-1}$ và điểm $A(1;1;1)$. Hai điểm $B, C$ di động trên đường thẳng $d$ sao cho mặt phẳng $(OAB)$ vuông góc với mặt phẳng $(OAC)$. Gọi điểm $B'$ là hình chiếu vuông góc của điểm $B$ lên đường thẳng $AC$. Quỹ tích các điểm $B'$ là đường tròn cố định có bán kính $r$ bằng ________. <i>(Làm tròn đến chữ số thập phân thứ hai)</i>",
            options: [],
            correctAnswer: "0,67",
            explanation: "",
        },
        {
            id: 38,
            type: "fill_blank",
            content:
                "Một khối lập phương lớn tạo bởi $27$ khối lập phương đơn vị. Một mặt phẳng vuông góc với đường chéo của khối lập phương lớn tại trung điểm của nó. Mặt phẳng này cắt ngang (không đi qua đỉnh) ________ khối lập phương đơn vị.",
            options: [],
            correctAnswer: "19",
            explanation: "",
        },
        {
            id: 39,
            type: "multiple_choice",
            content:
                "Giả sử tỉ lệ người nghiện thuốc lào tại khu vực du lịch $X$ là $10\\%$; tỉ lệ người bị bệnh phổi trong số người nghiện thuốc lào là $70\\%$, trong số người không nghiện thuốc lào là $15\\%$. Xác suất gặp ngẫu nhiên một người mà người đó nghiện thuốc lào khi biết họ bị bệnh phổi bằng",
            options: ["A. $\\frac{14}{41}$.", "B. $\\frac{6}{13}$.", "C. $\\frac{4}{13}$.", "D. $\\frac{41}{200}$."],
            correctAnswer: "A",
            explanation: "",
        },
        {
            id: 40,
            type: "fill_blank",
            content:
                'Một cửa hàng điện máy có doanh số bán lẻ tivi mỗi năm là $2500$ chiếc. Chi phí lưu kho là $200$ nghìn đồng/chiếc/năm. Mỗi lần đặt hàng cần đặt cọc cố định $10$ triệu đồng và sau khi nhập hàng trả thêm $3$ triệu đồng/chiếc. Biết số lượng tivi trung bình trong kho bằng một nửa số tivi mỗi lần đặt. Cửa hàng nên đặt hàng nhà sản xuất [1] lần mỗi năm và mỗi lần đặt [2] chiếc tivi để chi phí hàng tồn kho là thấp nhất. <i>(Nhập các đáp án cách nhau bởi dấu "; ")</i>',
            options: [],
            correctAnswer: "5; 500",
            explanation: "",
        },
    ],
    tsa_khoahoc_01: [
        {
            id: 1,
            type: "multiple_choice",
            content:
                "<div class='p-4 mb-5 bg-slate-50 border-l-4 border-purple-500 rounded-r-xl text-sm text-gray-700 leading-relaxed'><b>Đọc văn bản sau và trả lời các câu hỏi từ 1 đến 5:</b><br>Không khí trong một phòng tắm hơi được làm nóng và giữ luôn ở nhiệt độ $90^\\circ\\text{C}$ làm cho người trong phòng tắm hơi đổ nhiều mồ hôi. Bộ phận làm nóng có tác dụng làm tăng nhiệt độ không khí trong phòng tắm hơi. Nhiệt dung của không khí có hơi nước trong phòng tắm hơi là $47\\text{ kJ/K}$.<br>Bộ điều khiển nhiệt độ có chức năng đo nhiệt độ và điều khiển đóng, ngắt bộ phận làm nóng để giữ nhiệt độ trong phòng tắm không đổi. Để đo nhiệt độ, có thể sử dụng một trong hai cảm biến nhiệt độ có đường đặc trưng điện áp $U$ theo nhiệt độ $t$ như đồ thị Hình 1.<br><img src='https://i.postimg.cc/rpMPrf2N/1.png' class='mt-3 mb-3 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Biểu thức liên hệ áp suất $p$ ($\\text{N/m}^2$), nhiệt độ tuyệt đối $T$ (K), thể tích $V$ ($\\text{m}^3$) của $n$ mol khí: $pV = nRT = \\frac{m}{\\mu}RT$, với $m$ (g), $\\mu$ (g/mol), $R = 8,31\\text{ J/(mol}\\cdot\\text{K)}$.<br>Nhiệt dung $C$ của vật: $C = \\frac{Q}{\\Delta T}$. Độ ẩm tương đối $f(\\%)$ ở nhiệt độ $T$: $f = \\frac{p}{p_{bh}}$ (với $p$ là áp suất hơi nước, $p_{bh}$ là áp suất hơi nước bão hoà ở nhiệt độ $T$).</div>Các quá trình truyền nhiệt từ bộ phận làm nóng sang người trong phòng tắm hơi bao gồm:<br>1. Truyền nhiệt từ bộ phận làm nóng sang không khí.<br>2. Truyền nhiệt trong không khí.<br>3. Truyền nhiệt từ không khí sang người trong phòng tắm hơi.<br>Các hình thức truyền nhiệt chủ yếu tương ứng với các quá trình 1-2-3 là",
            options: [
                "A. bức xạ – đối lưu – dẫn nhiệt.",
                "B. dẫn nhiệt – đối lưu – đối lưu.",
                "C. dẫn nhiệt – đối lưu – dẫn nhiệt.",
                "D. bức xạ – đối lưu – đối lưu.",
            ],
            correctAnswer: "C",
            explanation: "",
        },
        {
            id: 2,
            type: "multiple_choice",
            content:
                "Chọn phương án thích hợp điền vào chỗ trống để phát biểu sau đúng:<br>Khi người ở trong môi trường nhiệt độ cao ($90^\\circ\\text{C}$) của phòng tắm hơi, da người đổ nhiều mồ hôi là bởi vì ________ nên người không bị quá nóng.",
            options: [
                "A. mồ hôi trên da sẽ bay hơi, thu nhiệt và làm giảm nhiệt độ của không khí",
                "B. mồ hôi thu nhiệt và bay hơi làm giảm nhiệt độ của da",
                "C. mồ hôi tạo thành lớp nước cách nhiệt với không khí nóng",
                "D. mồ hôi trên da sẽ bay hơi và cân bằng với nhiệt độ của không khí",
            ],
            correctAnswer: "B",
            explanation: "",
        },
        {
            id: 3,
            type: "fill_blank",
            content:
                "Một phòng tắm hơi có thể tích $34\\text{ m}^3$. Không khí trong phòng tắm hơi có độ ẩm tương đối là $3,5\\%$. Khối lượng mol của nước là $18\\text{ g/mol}$. Áp suất hơi nước bão hoà ở nhiệt độ $90^\\circ\\text{C}$ là $70\\text{ kPa}$. Khối lượng hơi nước trong phòng tắm hơi là ________ kg. <i>(Làm tròn đến chữ số thập phân thứ nhất)</i>",
            options: [],
            correctAnswer: "0,5",
            explanation: "",
        },
        {
            id: 4,
            type: "drag_drop",
            content:
                "Dựa vào đồ thị Hình 1 ở bài đọc Câu 1, hoàn thành nhận định sau:<br>Để duy trì nhiệt độ trong phòng tắm hơi ổn định và chính xác ở mức $90^\\circ\\text{C}$, nên chọn [1] vì ở gần $90^\\circ\\text{C}$ điện áp $U$ tăng [2] theo nhiệt độ.",
            choices: ["chậm", "cảm biến B", "nhanh", "cảm biến A", "cảm biến A và B"],
            correctAnswer: ["cảm biến B", "nhanh"],
            explanation: "",
        },
        {
            id: 5,
            type: "fill_blank",
            content:
                "Bộ phận làm nóng dùng điện trở nhiệt có công suất nhiệt là $32,6\\text{ kW}$, làm tăng nhiệt độ của không khí chứa hơi nước và các đồ vật trong phòng tắm hơi thêm $0,27^\\circ\\text{C}$ mỗi giây. Nhiệt dung của các vật (không bao gồm không khí và hơi nước) trong phòng tắm hơi xấp xỉ là ________ $\\text{kJ/K}$. <i>(Điền số tự nhiên)</i>",
            options: [],
            correctAnswer: "74",
            explanation: "",
        },
        {
            id: 6,
            type: "multiple_choice",
            content:
                "<div class='p-4 mb-5 bg-slate-50 border-l-4 border-purple-500 rounded-r-xl text-sm text-gray-700 leading-relaxed'><b>Đọc văn bản sau và trả lời các câu hỏi từ 6 đến 10:</b><br><b>Bảng 1. Nhiệt độ sôi của một số chất</b><table class='w-full text-center border-collapse border border-gray-300 mt-2 mb-3 text-xs bg-white'><tr><th class='border border-gray-300 p-1.5'>Chất</th><th class='border border-gray-300 p-1.5'>Tên gọi</th><th class='border border-gray-300 p-1.5'>PTK</th><th class='border border-gray-300 p-1.5'>Nhiệt độ sôi ($^\\circ\\text{C}$)</th></tr><tr><td class='border border-gray-300 p-1.5'>$(\\text{CH}_3)_3\\text{N}$</td><td class='border border-gray-300 p-1.5'>Trimethylamine</td><td class='border border-gray-300 p-1.5'>59</td><td class='border border-gray-300 p-1.5'>3,0</td></tr><tr><td class='border border-gray-300 p-1.5'>$\\text{CH}_3\\text{-O-CH}_2\\text{CH}_3$</td><td class='border border-gray-300 p-1.5'>Ethylmethyl ether</td><td class='border border-gray-300 p-1.5'>60</td><td class='border border-gray-300 p-1.5'>8,0</td></tr><tr><td class='border border-gray-300 p-1.5'>$\\text{CH}_3\\text{-NH-CH}_2\\text{CH}_3$</td><td class='border border-gray-300 p-1.5'>Ethylmethylamine</td><td class='border border-gray-300 p-1.5'>59</td><td class='border border-gray-300 p-1.5'>37,0</td></tr><tr><td class='border border-gray-300 p-1.5'>$\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{-NH}_2$</td><td class='border border-gray-300 p-1.5'>Propylamine</td><td class='border border-gray-300 p-1.5'>59</td><td class='border border-gray-300 p-1.5'>48,0</td></tr><tr><td class='border border-gray-300 p-1.5'>$\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{-OH}$</td><td class='border border-gray-300 p-1.5'>Propan-1-ol</td><td class='border border-gray-300 p-1.5'>60</td><td class='border border-gray-300 p-1.5'>97,0</td></tr><tr><td class='border border-gray-300 p-1.5'>$\\text{CH}_3\\text{CH}_2\\text{-NH}_2$</td><td class='border border-gray-300 p-1.5'>Ethylamine</td><td class='border border-gray-300 p-1.5'>45</td><td class='border border-gray-300 p-1.5'>16,6</td></tr><tr><td class='border border-gray-300 p-1.5'>$\\text{CH}_3\\text{CH}_2\\text{-OH}$</td><td class='border border-gray-300 p-1.5'>Ethanol</td><td class='border border-gray-300 p-1.5'>46</td><td class='border border-gray-300 p-1.5'>78,3</td></tr><tr><td class='border border-gray-300 p-1.5'>$\\text{H-O-H}$</td><td class='border border-gray-300 p-1.5'>Nước</td><td class='border border-gray-300 p-1.5'>18</td><td class='border border-gray-300 p-1.5'>100</td></tr><tr><td class='border border-gray-300 p-1.5'>$\\text{H-S-H}$</td><td class='border border-gray-300 p-1.5'>Hydrogen sulfide</td><td class='border border-gray-300 p-1.5'>34</td><td class='border border-gray-300 p-1.5'>-60,7</td></tr></table>Nhiệt độ sôi của chất phụ thuộc vào hai yếu tố chính: (1) Khối lượng phân tử càng lớn thì nhiệt độ sôi càng cao; (2) Liên kết giữa các phân tử càng nhiều và càng mạnh thì nhiệt độ sôi càng cao. Liên kết hydrogen hình thành khi nguyên tử $\\text{H}$ đã liên kết với một nguyên tử có độ âm điện lớn (như $\\text{N, O, F}$) tương tác với một nguyên tử khác có độ âm điện lớn và còn cặp electron chưa liên kết. Khi ethanol hoà tan trong nước, các phân tử ethanol tạo liên kết hydrogen không chỉ với chính nó mà còn với các phân tử nước. Thông thường, nguyên tử có độ âm điện càng lớn thì liên kết của nguyên tử $\\text{H}$ với nguyên tử đó càng phân cực, vì vậy tạo được liên kết hydrogen mạnh hơn.</div>Trong bảng trên, số chất không tạo được liên kết hydrogen là",
            options: ["A. $1$.", "B. $2$.", "C. $3$.", "D. $4$."],
            correctAnswer: "C",
            explanation: "",
        },
        {
            id: 7,
            type: "multiple_choice",
            content: "Phân tử propylamine có bao nhiêu nguyên tử $\\text{H}$ có khả năng tạo liên kết hydrogen?",
            options: ["A. $2$.", "B. $4$.", "C. $6$.", "D. $9$."],
            correctAnswer: "A",
            explanation: "",
        },
        {
            id: 8,
            type: "multiple_choice",
            content: "Chất tạo được liên kết hydrogen mạnh nhất là",
            options: ["A. ethylmethyl ether.", "B. ethylmethylamine.", "C. propylamine.", "D. ethanol."],
            correctAnswer: "D",
            explanation: "",
        },
        {
            id: 9,
            type: "true_false",
            content:
                "Cho nguyên tử khối của $\\text{O}=16\\text{ amu}$; $\\text{H}=1\\text{ amu}$ và $\\text{C}=12\\text{ amu}$. Xét tính đúng sai của các phát biểu sau:",
            options: [],
            propositions: [
                "a) Các nguyên tử trong phân tử ethanol liên kết với nhau bằng liên kết hydrogen.",
                "b) $\\text{CH}_3\\text{OH}$ có nhiệt độ sôi cao hơn $\\text{HCH=O}$.",
                "c) Thứ tự tăng dần nhiệt độ sôi từ trái sang phải là $\\text{CH}_4$, $\\text{CH}_3\\text{-CH}_3$, $\\text{CH}_3\\text{OH}$.",
            ],
            correctAnswer: { 0: "false", 1: "true", 2: "true" },
            explanation: "",
        },
        {
            id: 10,
            type: "fill_blank",
            content: "Số kiểu liên kết hydrogen trong dung dịch ethanol là ________. <i>(Điền số tự nhiên)</i>",
            options: [],
            correctAnswer: "4",
            explanation: "",
        },
        {
            id: 11,
            type: "multiple_choice",
            content:
                "<div class='p-4 mb-5 bg-slate-50 border-l-4 border-purple-500 rounded-r-xl text-sm text-gray-700 leading-relaxed'><b>Đọc văn bản sau và trả lời các câu hỏi từ 11 đến 15:</b><br>Virus SARS-CoV-2 là virus đường hô hấp mới gây bệnh viêm đường hô hấp cấp (Covid-19) ở người, xuất hiện lần đầu tiên vào tháng 12 năm 2019 tại Vũ Hán (Trung Quốc). Virus SARS-CoV-2 có dạng hình cầu, đường kính xấp xỉ $125\\text{ nm}$, cấu tạo gồm lõi nucleic acid chứa ARN sợi đơn, lớp vỏ capsid và lớp vỏ ngoài chứa các thụ thể glycoprotein làm nhiệm vụ kháng nguyên. Ở nhiệt độ cao bên ngoài cơ thể (đặc biệt trên $25^\\circ\\text{C}$), có nắng và môi trường thông thoáng sẽ làm virus yếu đi và giảm khả năng lây bệnh. Ngược lại, trong điều kiện nhiệt độ thấp, độ ẩm cao, không khí không lưu thông tốt thì virus sẽ phát tán và lây lan rất nhanh.<br><img src='https://i.postimg.cc/MTG3sXTz/11.png' class='mt-3 mb-2 w-full max-w-2xl mx-auto rounded-lg border border-gray-200 shadow-sm'></div>Dựa vào biểu đồ trên, cho biết ngày nào sau đây có số ca mắc mới ở cộng đồng cao nhất thành phố Hà Nội đợt 4?",
            options: ["A. $14/01/2022$.", "B. $23/01/2022$.", "C. $20/01/2022$.", "D. $08/01/2022$."],
            correctAnswer: "B",
            explanation: "",
        },
        {
            id: 12,
            type: "multiple_choice",
            content:
                "Nguyên nhân nào sau đây có thể làm tăng nguy cơ lây lan dịch bệnh Covid-19 một cách nhanh chóng?<br>(1) Chỉ cần đeo khẩu trang khi tiếp xúc với người đã nhiễm virus SARS-CoV-2.<br>(2) Luôn rửa tay sau khi chạm vào các vật nơi công cộng.<br>(3) Tổ chức các cuộc gặp mặt đầu xuân.<br>(4) Sử dụng chung các đồ dùng nơi công cộng.<br>(5) Làm việc trong không gian hẹp, thiếu sự lưu thông khí.",
            options: [
                "A. (1), (2), (3), (4).",
                "B. (1), (3), (4), (5).",
                "C. (2), (3), (4), (5).",
                "D. (1), (3), (5).",
            ],
            correctAnswer: "B",
            explanation: "",
        },
        {
            id: 13,
            type: "multiple_choice",
            content:
                "Số lượng ca mắc trong cộng đồng tăng cao gây khó khăn cho công tác phòng chống dịch hơn các ca mắc mới trong khu vực đã cách ly vì",
            options: [
                "A. khó khăn trong việc truy vết, dễ dàng lây lan chéo tạo thành các ổ dịch.",
                "B. tạo ra các chủng đột biến mới gây nguy hiểm hơn các chủng đột biến cũ.",
                "C. làm giảm hiệu quả phòng bệnh của vắc xin.",
                "D. cơ thể không đáp ứng miễn dịch.",
            ],
            correctAnswer: "A",
            explanation: "",
        },
        {
            id: 14,
            type: "multiple_choice",
            content:
                "Phát biểu sau đây đúng hay sai?<br><i>Thuốc kháng sinh có khả năng điều trị các bệnh về virus.</i>",
            options: ["A. Đúng.", "B. Sai."],
            correctAnswer: "B",
            explanation: "",
        },
        {
            id: 15,
            type: "fill_blank",
            content:
                "Điền từ/cụm từ thích hợp vào chỗ trống sau đây:<br>Kháng nguyên là những chất khi xâm nhập vào cơ thể người thì được hệ thống miễn dịch nhận biết và sinh ra các ________ tương ứng.",
            options: [],
            correctAnswer: "kháng thể",
            explanation: "",
        },
        {
            id: 16,
            type: "multiple_select",
            content:
                "<div class='p-4 mb-5 bg-slate-50 border-l-4 border-purple-500 rounded-r-xl text-sm text-gray-700 leading-relaxed'><b>Đọc văn bản sau và trả lời các câu hỏi từ 16 đến 20:</b><br>Dung dịch là sự đồng nhất của dung môi và chất tan. Dung môi thường gặp là nước. Ở một nhiệt độ xác định, dung dịch phân thành: <i>chưa bão hòa</i> (có thể hòa tan thêm chất tan), <i>bão hòa</i> (không thể hòa tan thêm chất tan), <i>quá bão hòa</i> (chứa lượng chất tan nhiều hơn dung dịch bão hòa, thường kém bền và dễ tách chất tan ở dạng rắn gọi là quá trình kết tinh).<br>Độ tan $S$ của một chất là số gam chất đó hòa tan trong $100\\text{ g}$ nước để tạo thành dung dịch bão hoà ở một nhiệt độ xác định: $S = \\frac{m_{ct}}{m_{H_2O}}\\cdot 100\\text{ (gam/100 gam H}_2\\text{O)}$.<br><img src='https://i.postimg.cc/nzwRNZ9J/16.png' class='mt-3 mb-2 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><div class='text-center text-xs italic'>Hình 3. Độ tan của một số chất</div></div>Dựa vào Hình 3, trong các chất sau đây, những chất có độ tan giảm khi nhiệt độ tăng là",
            options: [
                "<b class='text-blue-700'>A.</b> $\\text{NH}_3$.",
                "<b class='text-blue-700'>B.</b> $\\text{KClO}_3$.",
                "<b class='text-blue-700'>C.</b> $\\text{NH}_4\\text{Cl}$.",
                "<b class='text-blue-700'>D.</b> $\\text{HCl}$.",
            ],
            correctAnswer: ["A", "D"],
            explanation: "",
        },
        {
            id: 17,
            type: "true_false",
            content: "Xét tính đúng sai cho các phát biểu sau:",
            options: [],
            propositions: [
                "a) Độ tan là khối lượng chất tan tối đa có thể hòa tan trong $100\\text{ gam}$ nước ở một nhiệt độ xác định.",
                "b) Ở một nhiệt độ xác định, dung dịch quá bão hòa rất bền và ổn định.",
                "c) Nước là dung môi phổ biến để hòa tan các chất tan.",
            ],
            correctAnswer: { 0: "true", 1: "false", 2: "true" },
            explanation: "",
        },
        {
            id: 18,
            type: "drag_drop",
            content:
                "Dựa vào Hình 3 ở bài đọc Câu 16, kéo ô thích hợp thả vào vị trí tương ứng:<br>Tiến hành thí nghiệm hòa tan $225\\text{ gam}$ $\\text{NaNO}_3$ rắn, tinh khiết bằng $250\\text{ gam}$ nước ở nhiệt độ $30^\\circ\\text{C}$ sẽ thu được dung dịch $\\text{NaNO}_3$ [1]. Điều này được giải thích là do dựa vào đường cong biểu diễn sự phụ thuộc độ tan của $\\text{NaNO}_3$ vào nhiệt độ, $250\\text{ gam}$ nước có thể hòa tan tối đa khoảng [2] gam $\\text{NaNO}_3$.",
            choices: ["225", "238", "chưa bão hòa", "95", "bão hòa", "quá bão hòa"],
            correctAnswer: ["chưa bão hòa", "238"],
            explanation: "",
        },
        {
            id: 19,
            type: "fill_blank",
            content:
                "Một mẫu $\\text{CuSO}_4$ thực tế nặng $46\\text{ gam}$, trong đó có $80\\%$ là $\\text{CuSO}_4$ và còn lại là các chất rắn không tan trong nước. Hòa tan hoàn toàn mẫu chất rắn trong $50\\text{ ml}$ nước tinh khiết ở $100^\\circ\\text{C}$, lọc lấy dung dịch rồi để nguội dần đến $20^\\circ\\text{C}$ thì xuất hiện các tinh thể $\\text{CuSO}_4$ rắn. Lọc lấy chất rắn rồi sấy ở $100^\\circ\\text{C}$ đến khối lượng không đổi thu được $\\text{CuSO}_4$ khan.<br>Biết ở $20^\\circ\\text{C}$ độ tan của $\\text{CuSO}_4$ là $32\\text{ gam/100 gam H}_2\\text{O}$, khối lượng riêng của nước là $1\\text{ g/ml}$. Khối lượng của $\\text{CuSO}_4$ khan thu được là ________ gam. <i>(Làm tròn đến chữ số thập phân thứ nhất)</i>",
            options: [],
            correctAnswer: "20,8",
            explanation: "",
        },
        {
            id: 20,
            type: "multiple_choice",
            content:
                "Phèn chua có công thức $\\text{KAl(SO}_4)_2\\cdot 12\\text{H}_2\\text{O}$. Ở $50^\\circ\\text{C}$, để tạo dung dịch bão hòa phèn chua, tiến hành hòa tan hoàn toàn $42,53\\text{ gam}$ mẫu phèn chua (độ tinh khiết $80\\%$) trong $V\\text{ ml}$ nước tinh khiết. Biết ở $50^\\circ\\text{C}$ độ tan của $\\text{KAl(SO}_4)_2$ là $36,8\\text{ gam/100 gam H}_2\\text{O}$, $D_{\\text{H}_2\\text{O}}=1\\text{ g/ml}$, $M_{\\text{KAl(SO}_4)_2}=258\\text{ g/mol}$, $M_{\\text{H}_2\\text{O}}=18\\text{ g/mol}$. $V$ có giá trị gần đúng nào sau đây?",
            options: [
                "A. $34,83\\text{ ml}$.",
                "B. $43,52\\text{ ml}$.",
                "C. $50,33\\text{ ml}$.",
                "D. $62,90\\text{ ml}$.",
            ],
            correctAnswer: "A",
            explanation: "",
        },
        {
            id: 21,
            type: "multiple_choice",
            content:
                "<div class='p-4 mb-5 bg-slate-50 border-l-4 border-purple-500 rounded-r-xl text-sm text-gray-700 leading-relaxed'><b>Đọc văn bản sau và trả lời các câu hỏi từ 21 đến 25:</b><br>Các virus thiếu enzyme chuyển hóa và bộ máy sản xuất protein. Chúng là các dạng sống ký sinh nội bào bắt buộc. Virus nhận ra các tế bào chủ của nó theo nguyên tắc \"chìa và khóa\" giữa các protein bề mặt của virus với các phân tử thụ thể đặc hiệu trên bề mặt ngoài của tế bào chủ.<br><img src='https://i.postimg.cc/x8wsTRPN/21.png' class='mt-3 mb-2 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><div class='text-center text-xs italic mb-2'>Hình 1. Chu trình nhân lên của virus trong tế bào chủ</div>Khi hệ gene của virus đã ở trong tế bào chủ, tế bào chủ cung cấp các nucleotide, enzyme, ribosome, tRNA, amino acid, ATP và các thành phần khác cần thiết để tổng hợp nucleic acid và protein của virus. Phần lớn virus DNA dùng DNA polymerase của tế bào chủ; ngược lại, các virus RNA thường mã hóa các enzyme polymerase sử dụng RNA làm mạch khuôn. Sau khi các phân tử nucleic acid và capsomer được tạo ra, chúng tự đóng gói thành virus thế hệ con và thoát khỏi tế bào chủ.</div>Virus nhận ra các tế bào chủ của nó theo nguyên tắc \"chìa và khóa\" nghĩa là",
            options: [
                "A. protein bề mặt của virus có thể kết hợp được với nhiều thụ thể khác nhau của nhiều loại tế bào khác nhau.",
                "B. protein bề mặt của virus liên kết đặc hiệu với từng loại thụ thể trên bề mặt tế bào.",
                "C. protein bề mặt của virus mã hóa được mọi loại thụ thể tế bào.",
                "D. protein bề mặt của virus liên kết không đặc hiệu với thụ thể trên bề mặt tế bào.",
            ],
            correctAnswer: "B",
            explanation: "",
        },
        {
            id: 22,
            type: "drag_drop",
            content:
                "Sắp xếp các giai đoạn sau đây cho đúng chu trình nhân lên của virus:<br>[1] $\\rightarrow$ [2] $\\rightarrow$ [3] $\\rightarrow$ [4] $\\rightarrow$ [5]",
            choices: ["Sinh tổng hợp", "Xâm nhập", "Hấp phụ", "Lắp ráp", "Giải phóng"],
            correctAnswer: ["Hấp phụ", "Xâm nhập", "Sinh tổng hợp", "Lắp ráp", "Giải phóng"],
            explanation: "",
        },
        {
            id: 23,
            type: "multiple_choice",
            content: "Điều nào sau đây không đúng khi nói về virus?",
            options: [
                "A. Chỉ trong tế bào chủ, virus mới hoạt động như một thể sống.",
                "B. Hệ gene của virus chỉ chứa một trong hai loại nucleic acid: DNA, RNA.",
                "C. Kích thước của virus vô cùng nhỏ, chỉ có thể thấy được dưới kính hiển vi điện tử.",
                "D. Ở bên ngoài môi trường, virus chỉ sinh trưởng chứ không sinh sản được mặc dù có cả phức hợp gồm nucleic acid và protein.",
            ],
            correctAnswer: "D",
            explanation: "",
        },
        {
            id: 24,
            type: "multiple_choice",
            content: "Các virus cần tự mã hóa một số enzyme nhất định vì",
            options: [
                "A. tế bào chủ thiếu các enzyme có thể sao chép hệ gene virus.",
                "B. những enzyme này không tổng hợp được trong tế bào chủ.",
                "C. tế bào chủ nhanh chóng phá hủy các virus.",
                "D. những enzyme này dịch mã mRNA virus thành các protein.",
            ],
            correctAnswer: "A",
            explanation: "",
        },
        {
            id: 25,
            type: "true_false",
            content: "Các phát biểu sau đây đúng hay sai?",
            options: [],
            propositions: [
                "a) Virus bám được vào tế bào chủ là nhờ các thụ thể thích hợp có sẵn trên bề mặt tế bào chủ.",
                "b) Kết quả của quá trình nhân lên là từ một virus ban đầu tạo ra vô số virus mới có độc tính tăng gấp nhiều lần.",
                "c) Virus sử dụng nguyên liệu của tế bào chủ trong quá trình nhân lên của mình.",
            ],
            correctAnswer: { 0: "true", 1: "false", 2: "true" },
            explanation: "",
        },
        {
            id: 26,
            type: "drag_drop",
            content:
                "<div class='p-4 mb-5 bg-slate-50 border-l-4 border-purple-500 rounded-r-xl text-sm text-gray-700 leading-relaxed'><b>Đọc văn bản sau và trả lời các câu hỏi từ 26 đến 30:</b><br>Điện trở nhiệt (thermistor) là linh kiện có điện trở thay đổi rõ rệt theo nhiệt độ, được ứng dụng rộng rãi trong kĩ thuật điện tử, làm cảm biến nhiệt.<br><div class='flex flex-wrap justify-center gap-4 my-3'><img src='https://i.postimg.cc/jqBK7YgX/26a.png' class='h-36 rounded-lg border border-gray-200 shadow-sm'><img src='https://i.postimg.cc/6pXXMLNc/26b.png' class='h-36 rounded-lg border border-gray-200 shadow-sm'></div>Khảo sát điện trở nhiệt NTC (Negative Temperature Coefficient) thu được kết quả ở Bảng 1:<table class='w-full text-center border-collapse border border-gray-300 mt-2 mb-3 text-xs bg-white'><tr><th class='border border-gray-300 p-1'>Nhiệt độ ($^\\circ\\text{C}$)</th><th class='border border-gray-300 p-1'>Điện trở ($\\Omega$)</th><th class='border border-gray-300 p-1'>Nhiệt độ ($^\\circ\\text{C}$)</th><th class='border border-gray-300 p-1'>Điện trở ($\\Omega$)</th></tr><tr><td class='border border-gray-300 p-1'>5</td><td class='border border-gray-300 p-1'>121951,2</td><td class='border border-gray-300 p-1'>49</td><td class='border border-gray-300 p-1'>16077,2</td></tr><tr><td class='border border-gray-300 p-1'>9</td><td class='border border-gray-300 p-1'>99206,3</td><td class='border border-gray-300 p-1'>53</td><td class='border border-gray-300 p-1'>13661,2</td></tr><tr><td class='border border-gray-300 p-1'>15</td><td class='border border-gray-300 p-1'>73529,4</td><td class='border border-gray-300 p-1'>58</td><td class='border border-gray-300 p-1'>11160,7</td></tr><tr><td class='border border-gray-300 p-1'>19</td><td class='border border-gray-300 p-1'>60532,7</td><td class='border border-gray-300 p-1'>62</td><td class='border border-gray-300 p-1'>9542,0</td></tr><tr><td class='border border-gray-300 p-1'>26</td><td class='border border-gray-300 p-1'>43478,3</td><td class='border border-gray-300 p-1'>68</td><td class='border border-gray-300 p-1'>7564,3</td></tr><tr><td class='border border-gray-300 p-1'>32</td><td class='border border-gray-300 p-1'>33333,3</td><td class='border border-gray-300 p-1'>74</td><td class='border border-gray-300 p-1'>6016,8</td></tr><tr><td class='border border-gray-300 p-1'>37</td><td class='border border-gray-300 p-1'>26595,7</td><td class='border border-gray-300 p-1'>80</td><td class='border border-gray-300 p-1'>4807,7</td></tr><tr><td class='border border-gray-300 p-1'>41</td><td class='border border-gray-300 p-1'>22522,5</td><td class='border border-gray-300 p-1'></td><td class='border border-gray-300 p-1'></td></tr></table>Ngoài điện trở nhiệt NTC, trong thực tế còn có loại điện trở nhiệt PTC (Positive Temperature Coefficient) có điện trở tăng khi nhiệt độ tăng.</div>Kéo thả các từ/cụm từ sau vào vị trí thích hợp:<br>- Loại điện trở nhiệt khi nhiệt độ tăng thì điện trở giảm gọi là [1], ký hiệu là [2].<br>- Loại điện trở nhiệt khi nhiệt độ tăng thì điện trở tăng gọi là [3], ký hiệu là [4].",
            choices: ["NTC", "PTC", "nghịch điện trở nhiệt", "thuận điện trở nhiệt"],
            correctAnswer: ["nghịch điện trở nhiệt", "NTC", "thuận điện trở nhiệt", "PTC"],
            explanation: "",
        },
        {
            id: 27,
            type: "multiple_choice",
            content: "Điện trở nhiệt được sử dụng chủ yếu trong lĩnh vực nào sau đây?",
            options: ["A. Nông nghiệp.", "B. Năng lượng tái tạo.", "C. Điện tử.", "D. Y tế."],
            correctAnswer: "C",
            explanation: "",
        },
        {
            id: 28,
            type: "multiple_choice",
            content:
                "Trong bảng kết quả thí nghiệm ở bài đọc Câu 26, khi nhiệt độ tăng từ $5^\\circ\\text{C}$ đến $41^\\circ\\text{C}$ thì giá trị điện trở của điện trở nhiệt NTC",
            options: [
                "A. tăng lên $36\\ \\Omega$.",
                "B. giảm đi $36\\ \\Omega$.",
                "C. tăng lên $99428,7\\ \\Omega$.",
                "D. giảm đi $99428,7\\ \\Omega$.",
            ],
            correctAnswer: "D",
            explanation: "",
        },
        {
            id: 29,
            type: "multiple_choice",
            content: "Trong khoảng nhiệt độ nào dưới đây, giá trị điện trở của điện trở nhiệt biến đổi chậm nhất?",
            options: [
                "A. $9^\\circ\\text{C} - 15^\\circ\\text{C}$.",
                "B. $26^\\circ\\text{C} - 32^\\circ\\text{C}$.",
                "C. $41^\\circ\\text{C} - 49^\\circ\\text{C}$.",
                "D. $74^\\circ\\text{C} - 80^\\circ\\text{C}$.",
            ],
            correctAnswer: "D",
            explanation: "",
        },
        {
            id: 30,
            type: "drag_drop",
            content:
                "Đồ thị sau đây biểu diễn sự phụ thuộc của giá trị điện trở theo nhiệt độ đối với hai loại điện trở nhiệt NTC và PTC.<br><img src='https://i.postimg.cc/5tPW9hQX/30.png' class='mt-3 mb-3 w-full max-w-xs mx-auto rounded-lg border border-gray-200 shadow-sm'><br>- Đường màu xanh thể hiện sự phụ thuộc của giá trị điện trở theo nhiệt độ đối với điện trở nhiệt [1].<br>- Đường màu đỏ thể hiện sự phụ thuộc của giá trị điện trở theo nhiệt độ đối với điện trở nhiệt [2].",
            choices: ["PTC", "NTC"],
            correctAnswer: ["NTC", "PTC"],
            explanation: "",
        },
        {
            id: 31,
            type: "multiple_choice",
            content:
                "<div class='p-4 mb-5 bg-slate-50 border-l-4 border-purple-500 rounded-r-xl text-sm text-gray-700 leading-relaxed'><b>Đọc văn bản sau và trả lời các câu hỏi từ 31 đến 35:</b><br>Potassium dichromate ($\\text{K}_2\\text{Cr}_2\\text{O}_7$) là chất rắn màu da cam của ion dichromate ($\\text{Cr}_2\\text{O}_7^{2-}$), có tính oxi hóa mạnh trong môi trường acid: $\\text{Cr}_2\\text{O}_7^{2-} + 14\\text{H}^+ + 6e \\rightarrow 2\\text{Cr}^{3+} + 7\\text{H}_2\\text{O}$. Trong dung dịch luôn có cân bằng giữa $\\text{Cr}_2\\text{O}_7^{2-}$ (màu da cam) và $\\text{CrO}_4^{2-}$ (màu vàng): $\\text{Cr}_2\\text{O}_7^{2-} + \\text{H}_2\\text{O} \\rightleftharpoons 2\\text{CrO}_4^{2-} + 2\\text{H}^+$.<br>Ưu điểm của phương pháp dichromate: dễ tinh chế nên có thể pha dung dịch chuẩn $\\text{K}_2\\text{Cr}_2\\text{O}_7$ từ lượng cân chính xác, dung dịch rất bền khi bảo quản. Chất chỉ thị thường dùng là diphenylamine. Khi chuẩn độ $\\text{Fe}^{2+}$ bằng $\\text{K}_2\\text{Cr}_2\\text{O}_7$, người ta thêm $\\text{H}_3\\text{PO}_4$ để tạo phức bền $[\\text{Fe(PO}_4)_2]^{3+}$ tránh sai số chỉ thị chuyển màu sớm.<br><b>Thí nghiệm xác định nồng độ $\\text{FeSO}_4$ bằng $\\text{K}_2\\text{Cr}_2\\text{O}_7$:</b><br>- Bước 1: Cho vào bình nón $5\\text{ ml}$ dung dịch $\\text{FeSO}_4$; $1\\text{ ml}$ $\\text{H}_3\\text{PO}_4$ $1\\text{ M}$; $5\\text{ ml}$ $\\text{HCl}$ $0,5\\text{ M}$ và $2$ giọt chất chỉ thị diphenylamine.<br>- Bước 2: Nạp dung dịch chuẩn $\\text{K}_2\\text{Cr}_2\\text{O}_7$ $0,05\\text{ N}$ vào burette.<br>- Bước 3: Thêm từ từ $\\text{K}_2\\text{Cr}_2\\text{O}_7$ vào bình nón, dung dịch xuất hiện màu xanh lá mạ (của $\\text{Cr}^{3+}$), chuẩn độ đến khi chuyển sang màu xanh tím thì dừng, ghi lại thể tích.<br>- Bước 4: Lặp lại thí nghiệm thêm hai lần, lấy giá trị trung bình.</div>Phát biểu sau đúng hay sai?<br><i>Trong chuẩn độ ion $\\text{Fe}^{2+}$ bằng $\\text{K}_2\\text{Cr}_2\\text{O}_7$ ngoài môi trường acid là $\\text{HCl}$ người ta còn phải cho thêm $\\text{H}_3\\text{PO}_4$.</i>",
            options: ["A. Đúng.", "B. Sai."],
            correctAnswer: "A",
            explanation: "",
        },
        {
            id: 32,
            type: "true_false",
            content: "Các phát biểu sau đúng hay sai?",
            options: [],
            propositions: [
                "a) Có thể pha dung dịch chuẩn $\\text{K}_2\\text{Cr}_2\\text{O}_7$ bằng cách cân chính xác.",
                "b) Phương pháp chuẩn độ bằng dichromate không cần chất chỉ thị.",
                "c) Trong môi trường thích hợp, các muối chromate (màu da cam) và dichromate (màu vàng) chuyển hoá lẫn nhau theo cân bằng: $\\text{Cr}_2\\text{O}_7^{2-} + \\text{H}_2\\text{O} \\rightleftharpoons 2\\text{CrO}_4^{2-} + 2\\text{H}^+$.",
            ],
            correctAnswer: { 0: "true", 1: "false", 2: "false" },
            explanation: "",
        },
        {
            id: 33,
            type: "fill_blank",
            content:
                "Thể tích của dung dịch $\\text{K}_2\\text{Cr}_2\\text{O}_7$ $0,05\\text{ M}$ vừa đủ phản ứng với dung dịch chứa $0,06\\text{ mol}$ $\\text{FeSO}_4$ trong môi trường $\\text{H}_2\\text{SO}_4$ dư là ________ $\\text{mL}$. <i>(Điền số nguyên)</i>",
            options: [],
            correctAnswer: "200",
            explanation: "",
        },
        {
            id: 34,
            type: "multiple_choice",
            content:
                "Trong thí nghiệm ở bài đọc Câu 31, trước khi chuẩn độ, trong bình chuẩn độ chứa bao nhiêu dung dịch khác nhau?",
            options: ["A. $2$.", "B. $3$.", "C. $4$.", "D. $5$."],
            correctAnswer: "C",
            explanation: "",
        },
        {
            id: 35,
            type: "drag_drop",
            content:
                "Trong thí nghiệm chuẩn độ dung dịch [1] bằng [2], khi thêm từ từ dung dịch $\\text{K}_2\\text{Cr}_2\\text{O}_7$ từ burette vào bình, chuẩn độ đến khi dung dịch xuất hiện [3] thì dừng chuẩn độ.",
            choices: [
                "$\\text{FeSO}_4$",
                "$\\text{K}_2\\text{Cr}_2\\text{O}_7$",
                "màu xanh lá mạ",
                "màu vàng",
                "màu xanh tím",
                "$\\text{H}_3\\text{PO}_4$",
            ],
            correctAnswer: ["$\\text{FeSO}_4$", "$\\text{K}_2\\text{Cr}_2\\text{O}_7$", "màu xanh tím"],
            explanation: "",
        },
        {
            id: 36,
            type: "fill_blank",
            content:
                "<div class='p-4 mb-5 bg-slate-50 border-l-4 border-purple-500 rounded-r-xl text-sm text-gray-700 leading-relaxed'><b>Đọc văn bản sau và trả lời các câu hỏi từ 36 đến 40:</b><br>Sét là hiện tượng phóng điện trong khí quyển giữa các vùng mang điện tích trái dấu. Hai lý thuyết sau giải thích cơ chế tích điện của đám mây dông:<br><b>1. Lý thuyết hấp dẫn:</b> Ban đầu (Giai đoạn I), đám mây chứa các hạt mưa, tuyết hoặc tinh thể băng trung hòa. Các hạt lớn hơn ở phía trên rơi xuống do trọng lực, cọ xát với các hạt nhỏ hơn (Giai đoạn II). Ma sát làm các hạt lớn tích điện âm rơi xuống đáy mây, các hạt nhỏ tích điện dương di chuyển lên đỉnh mây (Giai đoạn III).<br><img src='https://i.postimg.cc/SsJFngW0/36.png' class='mt-3 mb-3 w-full max-w-lg mx-auto rounded-lg border border-gray-200 shadow-sm'><br><b>2. Lý thuyết đối lưu:</b> Gần mặt đất có các phân tử không khí tích điện dương. Luồng khí thăng lên mang điện tích dương tới đám mây trung hòa (Giai đoạn I), làm toàn bộ đám mây tích điện dương (Giai đoạn II). Các hạt tích điện âm trong khí quyển bị hút về tạo lớp điện tích âm quanh rìa mây (Giai đoạn III). Mưa rơi xuống kéo theo lớp điện tích âm ở rìa xuống đáy mây, còn luồng khí mới đẩy điện tích dương lên đỉnh mây (Giai đoạn IV).<br><img src='https://i.postimg.cc/fLp4mYKt/36b.png' class='mt-3 mb-2 w-full max-w-lg mx-auto rounded-lg border border-gray-200 shadow-sm'></div>Theo lý thuyết hấp dẫn, sự phân tách điện tích trong đám mây dông xảy ra qua ________ giai đoạn.",
            options: [],
            correctAnswer: "3",
            explanation: "",
        },
        {
            id: 37,
            type: "multiple_choice",
            content: "Theo lý thuyết hấp dẫn, nồng độ điện tích âm ở chân mây sẽ lớn nhất khi",
            options: [
                "A. những hạt mưa lớn bên trong đám mây.",
                "B. những hạt mưa nhỏ bên trong đám mây.",
                "C. không có mưa rơi vào trong đám mây.",
                "D. sau khi bị sét đánh.",
            ],
            correctAnswer: "A",
            explanation: "",
        },
        {
            id: 38,
            type: "multiple_choice",
            content:
                "Một máy bay nghiên cứu bay qua tâm của một đám mây dông ở giai đoạn hoàn chỉnh tại độ cao không đổi và phát hiện hầu hết các hạt trong vùng đó đều tích điện âm. Cả hai lý thuyết đều đồng ý rằng",
            options: [
                "A. không có hoàn lưu gió để mang các hạt tích điện dương lên khỏi mặt đất.",
                "B. hầu hết các hạt tích điện dương lơ lửng phía trên vùng được khảo sát.",
                "C. hoàn lưu gió chỉ xảy ra ở các mức trên của khu vực được khảo sát.",
                "D. toàn bộ đám mây mang điện tích âm.",
            ],
            correctAnswer: "B",
            explanation: "",
        },
        {
            id: 39,
            type: "multiple_choice",
            content:
                "Nếu một đám mây được tạo thành hoàn toàn từ tinh thể băng, theo lý thuyết hấp dẫn, nhận định nào sau đây là đúng?",
            options: [
                "A. Chỉ những tinh thể băng mang điện tích dương mới rơi xuống và tạo ra sự phân tách điện tích.",
                "B. Các tinh thể băng tích điện dương sẽ hút các tinh thể băng tích điện âm từ khí quyển.",
                "C. Các tinh thể băng lớn hơn sẽ rơi nhanh hơn các tinh thể băng nhỏ hơn và trở nên tích điện âm.",
                "D. Dòng khí đi xuống làm cho các tinh thể băng rơi xuống và do đó mang điện tích âm.",
            ],
            correctAnswer: "C",
            explanation: "",
        },
        {
            id: 40,
            type: "multiple_choice",
            content:
                "Sét thường xảy ra khi dòng điện chạy từ vùng mang điện tích âm đến vùng mang điện tích dương. Dựa trên lý thuyết đối lưu, đường đi nào của tia sét không thể xảy ra?",
            options: [
                "A. Trong đám mây từ chân tới đỉnh.",
                "B. Từ chân đám mây này đến đỉnh đám mây khác.",
                "C. Từ chân mây xuống mặt đất.",
                "D. Từ chân mây đến vùng tích điện dương của khí quyển.",
            ],
            correctAnswer: "C",
            explanation: "",
        },
    ],
    // --- KSCL định kỳ Toán 12 - Nguyễn Khuyến TP.HCM (Mã 011) ---
    thpt_nk_011: [
        {
            id: 1101,
            type: "multiple_choice",
            content: "Phần I - Câu 1. Cho cấp số cộng $(u_n)$, biết số hạng đầu $u_1 = 1$ và công sai $d = 2$. Số hạng $u_{15}$ là",
            options: [
                "A. 31.",
                "B. 29.",
                "C. 35.",
                "D. 27.",
            ],
            correctAnswer: "B",
        },
        {
            id: 1102,
            type: "multiple_choice",
            content: "Phần I - Câu 2. Trong không gian $Oxyz$, cho mặt phẳng $(P)$ có phương trình $-2x + 2y - z - 3 = 0$. Một trong các vectơ pháp tuyến của mặt phẳng $(P)$ là",
            options: [
                "A. $(-2; 2; -1)$.",
                "B. $(-2; 2; -3)$.",
                "C. $(-4; 4; 2)$.",
                "D. $(0; 0; -3)$.",
            ],
            correctAnswer: "A",
        },
        {
            id: 1103,
            type: "multiple_choice",
            content: "Phần I - Câu 3. Cho hàm số $y = f(x)$ có đồ thị như hình vẽ. Đường thẳng nào dưới đây là tiệm cận ngang của đồ thị hàm số đã cho?<br><img src='file/nk011-cau-03.png' class='mt-4 mb-4 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'>",
            options: [
                "A. $x = 1$.",
                "B. $x = -1$.",
                "C. $y = 1$.",
                "D. $y = -1$.",
            ],
            correctAnswer: "D",
        },
        {
            id: 1104,
            type: "multiple_choice",
            content: "Phần I - Câu 4. Hàm số $F(x) = 5x^4$ là một nguyên hàm của hàm số nào sau đây?",
            options: [
                "A. $f_1(x) = x^5$.",
                "B. $f_2(x) = 20x^3$.",
                "C. $f_3(x) = 5x^3$.",
                "D. $f_4(x) = 20x^5$.",
            ],
            correctAnswer: "B",
        },
        {
            id: 1105,
            type: "multiple_choice",
            content: "Phần I - Câu 5. Số đặc trưng nào dưới đây không đo mức độ phân tán của mẫu số liệu ghép nhóm?",
            options: [
                "A. Khoảng biến thiên.",
                "B. Phương sai.",
                "C. Số trung bình.",
                "D. Khoảng tứ phân vị.",
            ],
            correctAnswer: "C",
        },
        {
            id: 1106,
            type: "multiple_choice",
            content: "Phần I - Câu 6. Hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $a$, cạnh bên $SA$ vuông góc với mặt đáy $(ABCD)$ và $SA = a\\sqrt{2}$. Góc giữa đường thẳng $SC$ và mặt phẳng $(ABCD)$ bằng<br><img src='file/nk011-cau-06.png' class='mt-4 mb-4 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'>",
            options: [
                "A. $30^\\circ$.",
                "B. $45^\\circ$.",
                "C. $60^\\circ$.",
                "D. $90^\\circ$.",
            ],
            correctAnswer: "B",
        },
        {
            id: 1107,
            type: "multiple_choice",
            content: "Phần I - Câu 7. Cho $\\int f(x)\\,dx = \\cos x + C$. Phát biểu nào dưới đây là đúng?",
            options: [
                "A. $\\int [3 + f(x)]\\,dx = 3x + \\sin x + C$.",
                "B. $\\int [3 + f(x)]\\,dx = 3x - \\sin x + C$.",
                "C. $\\int [3 + f(x)]\\,dx = 3x - \\cos x + C$.",
                "D. $\\int [3 + f(x)]\\,dx = 3x + \\cos x + C$.",
            ],
            correctAnswer: "D",
        },
        {
            id: 1108,
            type: "multiple_choice",
            content: "Phần I - Câu 8. Tập nghiệm của bất phương trình $\\log_5(x + 1) > 2$ là",
            options: [
                "A. $(9; +\\infty)$.",
                "B. $(25; +\\infty)$.",
                "C. $(-\\infty; 31)$.",
                "D. $(24; +\\infty)$.",
            ],
            correctAnswer: "D",
        },
        {
            id: 1109,
            type: "multiple_choice",
            content: "Phần I - Câu 9. Cho hàm số $y = f(x)$ xác định và liên tục trên $\\mathbb{R}$, có bảng biến thiên như hình bên. Chọn khẳng định đúng.<br><img src='file/nk011-cau-09.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'>",
            options: [
                "A. Giá trị nhỏ nhất của hàm số đã cho là $-1$.",
                "B. Đồ thị hàm số $f(x)$ có đúng hai điểm cực trị.",
                "C. Giá trị lớn nhất của hàm số đã cho là $0$.",
                "D. Đồ thị hàm số $f(x)$ có đúng 1 điểm cực tiểu.",
            ],
            correctAnswer: "A",
        },
        {
            id: 1110,
            type: "multiple_choice",
            content: "Phần I - Câu 10. Hình phẳng giới hạn bởi hai đồ thị hàm số (phần gạch chéo) như hình vẽ bên có diện tích bằng<br><img src='file/nk011-cau-10.png' class='mt-4 mb-4 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'>",
            options: [
                "A. $\\dfrac{55}{12}$.",
                "B. $\\dfrac{37}{12}$.",
                "C. $\\dfrac{9}{4}$.",
                "D. $\\dfrac{15}{4}$.",
            ],
            correctAnswer: "B",
        },
        {
            id: 1111,
            type: "multiple_choice",
            content: "Phần I - Câu 11. Tính thể tích của khối tròn xoay khi cho hình phẳng giới hạn bởi đường thẳng $y = 2$, đồ thị hàm số $y = x^2$ và trục hoành khi quay xung quanh trục $Oy$.",
            options: [
                "A. $\\dfrac{32\\pi}{5}$.",
                "B. $2\\pi$.",
                "C. $4\\pi$.",
                "D. $\\dfrac{8\\pi}{3}$.",
            ],
            correctAnswer: "B",
        },
        {
            id: 1112,
            type: "multiple_choice",
            content: "Phần I - Câu 12. Trong một trò chơi, thầy giáo yêu cầu học sinh đặt 5 quả bóng được đánh số từ 1 đến 5 vào 5 chiếc túi cũng được đánh số từ 1 đến 5 (mỗi túi 1 quả) sao cho không quả bóng nào trùng số với túi đựng nó. Hỏi có bao nhiêu cách đặt thỏa mãn?<br><img src='file/nk011-cau-12.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'>",
            options: [
                "A. 9.",
                "B. 24.",
                "C. 120.",
                "D. 44.",
            ],
            correctAnswer: "D",
        },
        {
            id: 1113,
            type: "true_false",
            content: "Phần II - Câu 1. Trong không gian $Oxyz$, cho hình hộp $OABC.O'A'B'C'$ có $A(1; 1; -1)$, $B(0; 3; 0)$ và vectơ $\\overrightarrow{BC'} = (2; -6; 6)$. Gọi $H$ là trọng tâm của tam giác $OA'O'$, $K$ là trọng tâm của tam giác $CB'C'$ và $M$ là một điểm thuộc mặt phẳng $(Oxy)$.<br><img src='file/nk011-p2-cau-01.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'>",
            propositions: [
                "a) $\\overrightarrow{OA} = \\vec{i} - \\vec{j} + \\vec{k}$.",
                "b) Tọa độ điểm $C'$ là $(2; -3; 6)$.",
                "c) Độ dài đoạn thẳng $AM$ ngắn nhất khi $M(1; 1; 0)$.",
                "d) Tọa độ vectơ $\\overrightarrow{HK} = (-1; 2; -1)$.",
            ],
            correctAnswer: { 0: "false", 1: "true", 2: "true", 3: "false" },
        },
        {
            id: 1114,
            type: "true_false",
            content: "Phần II - Câu 2. Bảng thống kê tổng lượng mưa (đơn vị: mm) đo được vào tháng 7 từ năm 2007 đến năm 2026 tại một trạm quan trắc đặt ở Khánh Hòa như sau:<br><table class='mx-auto my-4 border-collapse text-center'><tbody><tr><td class='border border-gray-400 px-2 py-1'>341,4</td><td class='border border-gray-400 px-2 py-1'>187,1</td><td class='border border-gray-400 px-2 py-1'>242,2</td><td class='border border-gray-400 px-2 py-1'>522,9</td><td class='border border-gray-400 px-2 py-1'>251,4</td><td class='border border-gray-400 px-2 py-1'>432,2</td><td class='border border-gray-400 px-2 py-1'>200,7</td><td class='border border-gray-400 px-2 py-1'>388,6</td><td class='border border-gray-400 px-2 py-1'>258,4</td><td class='border border-gray-400 px-2 py-1'>288,5</td></tr><tr><td class='border border-gray-400 px-2 py-1'>298,1</td><td class='border border-gray-400 px-2 py-1'>413,5</td><td class='border border-gray-400 px-2 py-1'>413,5</td><td class='border border-gray-400 px-2 py-1'>332</td><td class='border border-gray-400 px-2 py-1'>421</td><td class='border border-gray-400 px-2 py-1'>475</td><td class='border border-gray-400 px-2 py-1'>400</td><td class='border border-gray-400 px-2 py-1'>305</td><td class='border border-gray-400 px-2 py-1'>520</td><td class='border border-gray-400 px-2 py-1'>147</td></tr></tbody></table>",
            propositions: [
                "a) Khoảng biến thiên của mẫu số liệu trên là $R = 375,9$.",
                "b) Tứ phân vị thứ nhất của mẫu số liệu là $Q_1 = 254,9$.",
                "c) Tứ phân vị thứ ba của mẫu số liệu là $Q_3 = 420,25$.",
                "d) Chia mẫu số liệu trên thành 4 nhóm với nhóm đầu tiên là $[140; 240)$, các nhóm có độ dài bằng nhau và lập bảng tần số ghép nhóm ta được bảng bên dưới. Khi đó khoảng tứ phân vị của mẫu số liệu ghép nhóm trên thấp hơn khoảng tứ phân vị của mẫu số liệu gốc ban đầu.<br><table class='mx-auto my-4 border-collapse text-center'><tbody><tr><td class='border border-gray-400 px-2 py-1'>Nhóm lượng mưa (mm)</td><td class='border border-gray-400 px-2 py-1'>[140; 240)</td><td class='border border-gray-400 px-2 py-1'>[240; 340)</td><td class='border border-gray-400 px-2 py-1'>[340; 440)</td><td class='border border-gray-400 px-2 py-1'>[440; 540)</td></tr><tr><td class='border border-gray-400 px-2 py-1'>Tần số</td><td class='border border-gray-400 px-2 py-1'>3</td><td class='border border-gray-400 px-2 py-1'>7</td><td class='border border-gray-400 px-2 py-1'>7</td><td class='border border-gray-400 px-2 py-1'>3</td></tr></tbody></table>",
            ],
            correctAnswer: { 0: "true", 1: "true", 2: "false", 3: "true" },
        },
        {
            id: 1115,
            type: "true_false",
            content: "Phần II - Câu 3. Hộp thứ nhất chứa 5 viên bi vàng, 3 viên bi xanh. Hộp thứ hai chứa 4 viên bi vàng, 5 viên bi xanh và 3 viên bi đỏ. Lấy ngẫu nhiên 1 viên bi từ hộp thứ nhất bỏ vào hộp thứ hai, sau đó lấy ra 2 viên bi bất kỳ từ hộp thứ hai.",
            propositions: [
                "a) Xác suất để lấy được bi xanh từ hộp thứ nhất là $\\dfrac{3}{8}$.",
                "b) Xác suất để lấy được bi vàng từ hộp thứ nhất là $\\dfrac{5}{7}$.",
                "c) Biết rằng lấy được bi màu xanh từ hộp thứ nhất. Xác suất để lấy được 2 viên bi khác màu từ hộp thứ hai là $\\dfrac{9}{13}$.",
                "d) Xác suất để lấy được 2 bi vàng từ hộp thứ hai là $\\dfrac{5}{32}$.",
            ],
            correctAnswer: { 0: "true", 1: "false", 2: "true", 3: "false" },
        },
        {
            id: 1116,
            type: "true_false",
            content: "Phần II - Câu 4. Cho hàm số $y = f(x)$ có đạo hàm trên $\\mathbb{R}$ và hàm số $y = f'(x)$ là hàm số bậc ba có đồ thị là đường cong như hình vẽ bên.<br><img src='file/nk011-p2-cau-04.png' class='mt-4 mb-4 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'>",
            propositions: [
                "a) Hàm số $y = f(x)$ nghịch biến trên khoảng $(-\\infty; -1)$.",
                "b) Hàm số $y = f(x)$ có ba điểm cực trị.",
                "c) $f'(-2) = 0$.",
                "d) Hàm số $y = f(x) - \\dfrac{1}{2}x^2 + x$ đồng biến trên khoảng $\\left(-\\dfrac{5}{2}; -\\dfrac{3}{2}\\right)$.",
            ],
            correctAnswer: { 0: "true", 1: "false", 2: "true", 3: "true" },
        },
        {
            id: 1117,
            type: "fill_blank",
            content: "Phần III - Câu 1. Trên Đảo Rắn (Ilha da Queimada Grande) ngoài khơi bờ biển Brasil, loài rắn độc Lancehead sinh trưởng với tốc độ biến thiên quần thể được mô hình hóa bởi hàm số $N'(t) = \\dfrac{1}{30}(23 - 2t)$, trong đó: $t$ tính bằng năm kể từ mốc khảo sát ban đầu $(t = 0)$; $N'(t)$ tính bằng nghìn con/năm. Giả sử tại thời điểm bắt đầu khảo sát $(t = 0)$, quần thể có 2000 con. Hỏi sau bao nhiêu năm kể từ thời điểm ban đầu, số lượng rắn trên đảo quay trở lại đúng bằng mức số lượng ban đầu?",
            correctAnswer: "23",
        },
        {
            id: 1118,
            type: "fill_blank",
            content: "Phần III - Câu 2. Một nắp cửa giếng trời hình chữ nhật $ABCD$ có kích thước $13,5\\text{ dm} \\times 18\\text{ dm}$ của một ngôi nhà được lắp sát bức tường thẳng đứng. Nắp cửa giếng trời có thể quay quanh cạnh bản lề $AD$ nằm ngang trên mặt sàn phẳng. Để cố định nắp cửa ở một độ mở nhất định nhằm đón gió và ánh sáng, người ta dùng một dây cáp dài $22,5\\text{ dm}$ căng thẳng nối từ đỉnh $C$ của nắp cửa đến điểm $M$ nằm trên bức tường vuông góc với mặt sàn, sao cho $AM = 13,5\\text{ dm}$ và đoạn thẳng $AM$ vuông góc với mặt sàn. Chọn hệ trục tọa độ $Oxyz$ như hình vẽ (đơn vị trên các trục tính bằng đề-xi-mét). Khi nắp cửa giếng trời mở và tạo với mặt sàn một góc $\\alpha$ (coi nắp cửa là tấm phẳng mỏng, bỏ qua bề dày), mặt phẳng chứa nắp cửa có phương trình dạng $x + by + cz + d = 0$. Tính giá trị của biểu thức $27b - 11c^2 - 26d$.<br><img src='file/nk011-p3-cau-02.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'>",
            correctAnswer: "-33",
        },
        {
            id: 1119,
            type: "fill_blank",
            content: "Phần III - Câu 3. Trong một đợt khảo sát khí quyển, một khinh khí cầu bắt đầu rời bệ phóng ở độ cao $350\\text{ m}$ so với mực nước biển với vận tốc theo phương thẳng đứng $v(t)$ được mô tả bởi đồ thị ở hình bên. Hỏi sau 200 giây, khinh khí cầu đang ở độ cao bao nhiêu mét so với mực nước biển?<br><img src='file/nk011-p3-cau-03.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'>",
            correctAnswer: "400",
        },
        {
            id: 1120,
            type: "fill_blank",
            content: "Phần III - Câu 4. Trong một xưởng chế tạo cơ khí, người ta đang lắp ráp một mô hình khung giàn không gian dạng hình lăng trụ đứng $ABC.A'B'C'$ với phần đáy $ABC$ là tam giác đều cạnh $5\\text{ dm}$ và độ dài thanh giàn nối $BA' = 5\\sqrt{2}\\text{ dm}$. Để bố trí đường dây cảm biến đi qua hai thanh giàn $A'B$ và $B'C$, kỹ thuật viên cần xác định khoảng cách ngắn nhất giữa hai thanh kim loại này để đảm bảo kỹ thuật và an toàn (đơn vị tính là decimet, làm tròn kết quả đến hàng phần trăm).",
            correctAnswer: "2,24",
        },
        {
            id: 1121,
            type: "fill_blank",
            content: "Phần III - Câu 5. Trong một chương trình truyền hình thực tế, ban tổ chức bố trí 20 bóng đèn LED màu sắc cách đều nhau trên một vòng tròn sân khấu. Trong mỗi lượt chơi, hệ thống máy tính chọn ngẫu nhiên 3 bóng đèn để bật sáng. Người chơi sẽ giành được một “Điểm vàng” nếu tam giác tạo bởi 3 bóng đèn được thắp sáng không chứa tâm của vòng tròn sân khấu bên trong nó. Một người chơi thực hiện liên tiếp 4 lượt chơi độc lập. Tính xác suất để người chơi đó giành được ít nhất 2 “Điểm vàng” (không làm tròn kết quả ở các phép tính trung gian, chỉ làm tròn kết quả cuối cùng đến hàng phần trăm).<br><img src='file/nk011-p3-cau-05.png' class='mt-4 mb-4 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'>",
            correctAnswer: "0,97",
        },
        {
            id: 1122,
            type: "fill_blank",
            content: "Phần III - Câu 6. Trên cùng một hệ trục tọa độ $Oxy$, cho đồ thị $(C): y = f(x) = \\dfrac{ax^2 + bx + c}{4x - d}$ và parabol $(P): y = g(x)$ như hình vẽ bên. Đồ thị $(C)$ có đường tiệm cận đứng là $x = 1$ và đường tiệm cận xiên cắt parabol $(P)$ tại hai điểm phân biệt $A$ với $B(3; 1)$. Ký hiệu $S_1, S_2$ lần lượt là diện tích của phần hình phẳng tô đậm và phần hình phẳng không tô màu. Biết rằng $S_1 + S_2 = \\dfrac{32}{9}$ và $f(4) = \\dfrac{7}{4}$. Tính giá trị của $S_2$ (kết quả làm tròn đến hàng phần trăm).<br><img src='file/nk011-p3-cau-06.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'>",
            correctAnswer: "0,94",
        },
    ],
    // --- Khảo sát Toán 12 lần 2 - Sở GD&ĐT Thanh Hóa 2025-2026 (Mã đề 1102) ---
    thpt_thanhhoa_01: [
        {
            id: 1201,
            type: "multiple_choice",
            content: "Phần I - Câu 1. Cho hàm số $y = f(x)$ liên tục trên $\\mathbb{R} \\setminus \\{1\\}$ và có bảng xét dấu của đạo hàm $f'(x)$ như hình vẽ dưới đây. Số điểm cực trị của hàm số $y = f(x)$ là<br><img src='file/th12-cau-01.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'>",
            options: ["A. 1.", "B. 2.", "C. 4.", "D. 3."],
            correctAnswer: "D",
        },
        {
            id: 1202,
            type: "multiple_choice",
            content: "Phần I - Câu 2. Họ nguyên hàm của hàm số $f(x) = x^3$ là",
            options: ["A. $\\dfrac{x^4}{4} + C$.", "B. $3x^2 + C$.", "C. $x^4 + C$.", "D. $4x^4 + C$."],
            correctAnswer: "A",
        },
        {
            id: 1203,
            type: "multiple_choice",
            content: "Phần I - Câu 3. Khi thống kê chiều cao (đơn vị: cm) của 100 học sinh lớp 12 trường trung học phổ thông X, người ta thu được mẫu số liệu ghép nhóm sau:<br><table class='mx-auto my-4 border-collapse text-center'><tr><th class='border border-gray-400 px-3 py-1'>Nhóm</th><td class='border border-gray-400 px-3 py-1'>[150;156)</td><td class='border border-gray-400 px-3 py-1'>[156;162)</td><td class='border border-gray-400 px-3 py-1'>[162;168)</td><td class='border border-gray-400 px-3 py-1'>[168;174)</td><td class='border border-gray-400 px-3 py-1'>[174;180)</td><td class='border border-gray-400 px-3 py-1'>[180;186)</td></tr><tr><th class='border border-gray-400 px-3 py-1'>Tần số</th><td class='border border-gray-400 px-3 py-1'>5</td><td class='border border-gray-400 px-3 py-1'>18</td><td class='border border-gray-400 px-3 py-1'>40</td><td class='border border-gray-400 px-3 py-1'>26</td><td class='border border-gray-400 px-3 py-1'>8</td><td class='border border-gray-400 px-3 py-1'>3</td></tr></table>Nhóm chứa mốt của mẫu số liệu đã cho là",
            options: ["A. $[180; 186)$.", "B. 40.", "C. $[162; 168)$.", "D. $[168; 174)$."],
            correctAnswer: "C",
        },
        {
            id: 1204,
            type: "multiple_choice",
            content: "Phần I - Câu 4. Đường tiệm cận ngang của đồ thị hàm số $y = \\dfrac{2x + 1}{x + 1}$ là",
            options: ["A. $y = 2$.", "B. $x = -1$.", "C. $y = -1$.", "D. $x = 2$."],
            correctAnswer: "A",
        },
        {
            id: 1205,
            type: "multiple_choice",
            content: "Phần I - Câu 5. Trong không gian với hệ trục tọa độ $Oxyz$, cho mặt phẳng $(P): 3x + 2y - z + 2 = 0$. Một vectơ pháp tuyến của $(P)$ là",
            options: ["A. $\\vec{n} = (2; -1; 2)$.", "B. $\\vec{n} = (3; 2; 1)$.", "C. $\\vec{n} = (3; 2; 2)$.", "D. $\\vec{n} = (3; 2; -1)$."],
            correctAnswer: "D",
        },
        {
            id: 1206,
            type: "multiple_choice",
            content: "Phần I - Câu 6. Cho hình lăng trụ đứng $ABCD.A'B'C'D'$ có đáy $ABCD$ là hình vuông cạnh $a$, $AA' = 2a$. Thể tích khối lăng trụ đã cho bằng<br><img src='file/th12-cau-06.png' class='mt-4 mb-4 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'>",
            options: ["A. $\\dfrac{4a^3}{3}$.", "B. $4a^3$.", "C. $2a^3$.", "D. $\\dfrac{2a^3}{3}$."],
            correctAnswer: "C",
        },
        {
            id: 1207,
            type: "multiple_choice",
            content: "Phần I - Câu 7. Nghiệm của phương trình $\\log_5(2x - 1) = 1$ là",
            options: ["A. $x = \\dfrac{1}{2}$.", "B. $x = 2$.", "C. $x = 3$.", "D. $x = 1$."],
            correctAnswer: "C",
        },
        {
            id: 1208,
            type: "multiple_choice",
            content: "Phần I - Câu 8. Cho hình hộp $ABCD.A'B'C'D'$. Khẳng định nào sau đây đúng?<br><img src='file/th12-cau-08.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'>",
            options: [
                "A. $\\overrightarrow{BA} + \\overrightarrow{BC} + \\overrightarrow{BB'} = \\overrightarrow{BD'}$.",
                "B. $\\overrightarrow{C'A} = \\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA'}$.",
                "C. $\\overrightarrow{BA} + \\overrightarrow{BC} + \\overrightarrow{BB'} = \\overrightarrow{D'B}$.",
                "D. $\\overrightarrow{AB} + \\overrightarrow{BC} + \\overrightarrow{CC'} = \\overrightarrow{C'A}$.",
            ],
            correctAnswer: "A",
        },
        {
            id: 1209,
            type: "multiple_choice",
            content: "Phần I - Câu 9. Phương trình $\\sin x = \\dfrac{1}{2}$ có các nghiệm là:",
            options: [
                "A. $x = \\dfrac{\\pi}{6} + k2\\pi;\\ x = \\dfrac{5\\pi}{6} + k2\\pi, k \\in \\mathbb{Z}$.",
                "B. $x = \\dfrac{\\pi}{6} + k\\pi;\\ x = \\dfrac{5\\pi}{6} + k\\pi, k \\in \\mathbb{Z}$.",
                "C. $x = \\dfrac{\\pi}{3} + k2\\pi;\\ x = \\dfrac{2\\pi}{3} + k2\\pi, k \\in \\mathbb{Z}$.",
                "D. $x = \\dfrac{\\pi}{3} + k\\pi;\\ x = \\dfrac{-\\pi}{3} + k\\pi, k \\in \\mathbb{Z}$.",
            ],
            correctAnswer: "A",
        },
        {
            id: 1210,
            type: "multiple_choice",
            content: "Phần I - Câu 10. Cho cấp số cộng $(u_n)$ có số hạng đầu $u_1 = 2$ và công sai $d = 3$. Tính $u_5$.",
            options: ["A. $u_5 = 6$.", "B. $u_5 = 32$.", "C. $u_5 = 17$.", "D. $u_5 = 14$."],
            correctAnswer: "D",
        },
        {
            id: 1211,
            type: "multiple_choice",
            content: "Phần I - Câu 11. Trong không gian với hệ trục tọa độ $Oxyz$, cho $\\vec{a} = -\\vec{i} + 3\\vec{j} - 5\\vec{k}$. Tọa độ của vectơ $\\vec{a}$ là",
            options: ["A. $(1; -3; 5)$.", "B. $(-5; 3; -1)$.", "C. $(5; -3; 1)$.", "D. $(-1; 3; -5)$."],
            correctAnswer: "D",
        },
        {
            id: 1212,
            type: "multiple_choice",
            content: "Phần I - Câu 12. Cho hình phẳng $(H)$ được giới hạn bởi đồ thị hàm số $y = \\sqrt{4x - x^2}$ và trục hoành. Tính thể tích khối tròn xoay sinh ra khi quay hình phẳng $(H)$ xung quanh trục $Ox$.",
            options: ["A. $\\dfrac{32}{3}$.", "B. $\\dfrac{32\\pi}{3}$.", "C. $\\dfrac{32\\pi^2}{3}$.", "D. $\\dfrac{31\\pi}{3}$."],
            correctAnswer: "B",
        },
        {
            id: 1213,
            type: "true_false",
            content: "Phần II - Câu 1. Chi đoàn X dự định dựng một lều trại dã ngoại hình chóp tứ giác đều $S.ABCD$ có cạnh $SB = 5$, $CD = 3\\sqrt{2}$. Chọn hệ trục tọa độ $Oxyz$ như hình vẽ.<br><img src='file/th12-p2-cau-01.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'>",
            propositions: [
                "a) $C(0; 3; 0); D(-3; 0; 0)$.",
                "b) Phương trình mặt cầu đường kính $SC$ là $x^2 + \\left(y - \\dfrac{3}{2}\\right)^2 + (z - 2)^2 = 25$.",
                "c) Gọi $M$ là trung điểm cạnh $SD$ thì $BM = 2\\sqrt{6}$.",
                "d) Gọi $G$ là trọng tâm tam giác $SCD$. Nếu chi đoàn muốn treo hệ thống đèn led trang trí nối từ một điểm $E$ trên mặt phẳng $(SBD)$ đến hai điểm $G, A$ sao cho $|EG - EA|$ là lớn nhất thì $E\\left(-\\dfrac{3}{2}; 0; 2\\right)$.",
            ],
            correctAnswer: { 0: "true", 1: "false", 2: "false", 3: "true" },
        },
        {
            id: 1214,
            type: "true_false",
            content: "Phần II - Câu 2. Cho hàm số $f(x) = x^3 - 3x$.",
            propositions: [
                "a) Tập xác định của hàm số đã cho là $\\mathbb{R}$.",
                "b) Hàm số $f(x)$ có đạo hàm là $f'(x) = 3x^2 - 3$.",
                "c) Hàm số $f(x)$ đồng biến trên khoảng $(-1; 1)$.",
                "d) Hàm số $f(x)$ đạt giá trị nhỏ nhất trên đoạn $[-3; 2]$ tại $x = 1$.",
            ],
            correctAnswer: { 0: "true", 1: "true", 2: "false", 3: "false" },
        },
        {
            id: 1215,
            type: "true_false",
            content: "Phần II - Câu 3. Một vận động viên điền kinh đang chạy trên một đoạn đường thẳng thì thấy một vận động viên đua xe đạp ở phía trước với khoảng cách $40\\text{ m}$. Từ thời điểm này, vận động viên điền kinh và vận động viên đua xe đạp chuyển động cùng chiều với hàm vận tốc theo thời gian lần lượt là $v_1(t) = 8e^{-0,1t}\\text{ m/s}$ và $v_2(t) = 12 - 12e^{-0,1t}\\text{ m/s}$ ($t$ được tính bằng giây với $0 \\le t \\le 60$).<br><img src='file/th12-p2-cau-03.png' class='mt-4 mb-4 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'>",
            propositions: [
                "a) Tại thời điểm ban đầu $t = 0$ giây, vận tốc vận động viên đua xe đạp là $12\\text{ m/s}$.",
                "b) Tốc độ của vận động viên điền kinh giảm dần theo thời gian, trong khi tốc độ của vận động viên đua xe đạp tăng dần theo thời gian.",
                "c) Hai vận động viên gần nhau nhất ở thời điểm 8 giây kể từ thời điểm ban đầu $t = 0$ giây.",
                "d) Vận động viên điền kinh sẽ không bắt kịp được vận động viên đua xe đạp và khoảng cách ngắn nhất giữa họ là $21,3\\text{ m}$ (làm tròn đến hàng phần mười theo đơn vị mét).",
            ],
            correctAnswer: { 0: "false", 1: "true", 2: "false", 3: "true" },
        },
        {
            id: 1216,
            type: "true_false",
            content: "Phần II - Câu 4. Khi điều tra sức khỏe nhiều người cao tuổi ở một địa phương, người ta thấy rằng có 40% người cao tuổi bị bệnh tiểu đường. Bên cạnh đó, tỉ lệ người bị bệnh huyết áp cao trong những người bị bệnh tiểu đường là 70% và trong những người không bị bệnh tiểu đường là 25%. Chọn ngẫu nhiên một người cao tuổi để kiểm tra sức khỏe.",
            propositions: [
                "a) Xác suất chọn được người bị bệnh tiểu đường là 0,4.",
                "b) Xác suất chọn được người bị bệnh huyết áp cao, biết người đó bị bệnh tiểu đường là 0,7.",
                "c) Xác suất chọn được người bị bệnh huyết áp cao, biết người đó không bị bệnh tiểu đường là 0,75.",
                "d) Xác suất chọn được người bị bệnh huyết áp cao là 0,8.",
            ],
            correctAnswer: { 0: "true", 1: "true", 2: "false", 3: "false" },
        },
        {
            id: 1217,
            type: "fill_blank",
            content: "Phần III - Câu 1. Một vật chuyển động theo quy luật $s(t) = \\dfrac{1}{3}t^3 - \\dfrac{3}{2}t^2 + 10t$; với $t$ (giây) là khoảng thời gian tính từ lúc vật bắt đầu chuyển động và $s$ (mét) là vị trí của vật tại thời điểm $t$. Tính quãng đường mà vật đi được từ khi bắt đầu chuyển động đến thời điểm vận tốc của nó đạt $20\\text{ m/s}$ (kết quả làm tròn đến hàng phần mười).",
            correctAnswer: "54,2",
        },
        {
            id: 1218,
            type: "fill_blank",
            content: "Phần III - Câu 2. Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình chữ nhật có $AB = 6$, $AD = 4\\sqrt{3}$, tam giác $SAB$ cân tại $S$ và nằm trong mặt phẳng vuông góc với đáy, khoảng cách giữa $AB$ và $SC$ bằng 6. Tính thể tích $V$ của khối chóp $S.ABCD$ (kết quả làm tròn đến hàng đơn vị).",
            correctAnswer: "166",
        },
        {
            id: 1219,
            type: "fill_blank",
            content: "Phần III - Câu 3. Một doanh nghiệp chuyên sản xuất ô tô hạng sang, biết nhu cầu của thị trường và chi phí của loại sản phẩm này lần lượt là $Q = 5000 - \\dfrac{P}{3}$, $C(Q) = Q^2 + 2200Q + 500$, trong đó $Q$ là số sản phẩm và $P$ là giá bán của một sản phẩm. Giả sử Nhà nước đánh thuế đặc biệt $t$ (triệu đồng) trên mỗi đơn vị sản phẩm. Với mỗi mức thuế $t$, doanh nghiệp lựa chọn sản lượng $Q$ để lợi nhuận đạt lớn nhất. Hãy xác định mức sản lượng $Q$ mà doanh nghiệp sẽ sản xuất nếu Nhà nước chọn mức thuế $t$ sao cho số tiền thuế thu được là lớn nhất.",
            correctAnswer: "800",
        },
        {
            id: 1220,
            type: "fill_blank",
            content: "Phần III - Câu 4. Trong không gian với hệ trục tọa độ $Oxyz$, cho hai điểm $A(0; 2; 2)$, $B(2; -2; 0)$. Gọi $I_1(1; 1; -1)$ và $I_2(3; 1; 1)$ lần lượt là tâm của hai đường tròn thuộc hai mặt phẳng phân biệt và cùng nhận $AB$ làm dây cung. Biết rằng tồn tại một mặt cầu $(S)$ qua cả hai đường tròn đó. Tính bán kính $R$ của mặt cầu $(S)$ (kết quả làm tròn đến hàng phần trăm).",
            correctAnswer: "3,79",
        },
        {
            id: 1221,
            type: "fill_blank",
            content: "Phần III - Câu 5. Ông nội của bạn Kiên là cựu chiến binh, ông từng trực tiếp tham gia trận đánh 30/4/1975 và tiếp quản Dinh Độc Lập. Năm nay ông được đơn vị tặng quà lưu niệm là một chiếc đồng hồ treo tường rất đẹp.<br>- Phần trong của mặt đồng hồ là hình vuông có tâm $O$ cạnh bằng $2\\text{ dm}$, nơi đây lưu giữ hình ảnh chiếc xe tăng 390 của bộ đội Việt Nam tiến vào Dinh Độc Lập.<br>- Phần ngoài của mặt đồng hồ là đường tròn có bán kính bằng $2\\text{ dm}$.<br>- Đường cong trung gian có tên $(L)$ là tập hợp tất cả điểm $P$ sao cho nếu kẻ tia $Ot$ bất kỳ cắt hình vuông và đường tròn lần lượt tại $M, N$ thì $P$ là trung điểm $MN$ ($O$ là tâm đường tròn). Phần diện tích hình phẳng giới hạn bởi đường cong $(L)$ và hình vuông bên trong mặt đồng hồ được mạ vàng 18K. Bạn Kiên rất muốn biết xem diện tích của phần này là bao nhiêu theo đơn vị $\\text{dm}^2$. Em hãy tính giúp bạn (kết quả làm tròn đến hàng phần trăm).<br><img src='file/th12-p3-cau-05.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'>",
            correctAnswer: "3,67",
        },
        {
            id: 1222,
            type: "fill_blank",
            content: "Phần III - Câu 6. Một công ty tổ chức sự kiện tổng kết cuối năm. Trong buổi dự tiệc có 4320 người tham gia. Để làm tăng tính thú vị hấp dẫn của buổi tiệc, người ta đã tạo ra các lá thăm ghi các số tự nhiên gồm 6 chữ số khác nhau có dạng $\\overline{a_1a_2a_3a_4a_5a_6}$ được lập từ các chữ số $0; 1; 2; 3; 4; 5; 6$. Mỗi người tham gia dự tiệc sẽ chọn cho mình một lá thăm và tất cả các lá thăm được bốc hết. Gần cuối buổi tiệc, ban tổ chức công bố những người chọn được số thỏa mãn điều kiện $a_1 + a_2 = a_3 + a_4 = a_5 + a_6$ sẽ được nhận phần thưởng đặc biệt từ công ty. Anh Huy là nhân viên công ty có tham gia dự tiệc và bốc thăm trúng thưởng. Hỏi anh Huy có xác suất trúng thưởng là bao nhiêu? (kết quả làm tròn đến hàng phần trăm).",
            correctAnswer: "0,03",
        },
    ],
    thpt_lhp_01: [
        {
            id: 1301,
            type: "multiple_choice",
            content: "Phần I - Câu 1. Cân nặng của một số quả mít trong một khu vườn được thống kê ở bảng sau:<br><table class='mx-auto my-4 border-collapse text-center'><tr><th class='border px-3 py-2'>Cân nặng (kg)</th><th class='border px-3 py-2'>[4; 6)</th><th class='border px-3 py-2'>[6; 8)</th><th class='border px-3 py-2'>[8; 10)</th><th class='border px-3 py-2'>[10; 12)</th><th class='border px-3 py-2'>[12; 14)</th></tr><tr><td class='border px-3 py-2'>Số quả mít</td><td class='border px-3 py-2'>6</td><td class='border px-3 py-2'>12</td><td class='border px-3 py-2'>19</td><td class='border px-3 py-2'>9</td><td class='border px-3 py-2'>4</td></tr></table>Phương sai của mẫu số liệu ghép nhóm trên gần nhất với giá trị nào dưới đây?",
            options: ["A. 4,9.", "B. 4,8.", "C. 4,7.", "D. 4,6."],
            correctAnswer: "B",
        },
        {
            id: 1302,
            type: "multiple_choice",
            content: "Phần I - Câu 2. Biết $F(x)$ là một nguyên hàm của hàm số $f(x) = \\sin x + \\cos x$ thỏa mãn $F(0) = 1$. Hàm số $F(x)$ là",
            options: ["A. $\\cos x - \\sin x + 1$.", "B. $-\\cos x + \\sin x + 2$.", "C. $-\\cos x + \\sin x + 1$.", "D. $-\\cos x + \\sin x - 2$."],
            correctAnswer: "B",
        },
        {
            id: 1303,
            type: "multiple_choice",
            content: "Phần I - Câu 3. Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình chữ nhật, $AB = a$, $AD = 2a$, $SA$ vuông góc với đáy và $SA = a\\sqrt{3}$. Thể tích của khối chóp $S.ABCD$ bằng",
            options: ["A. $\\dfrac{4\\sqrt{3}a^3}{3}$.", "B. $2\\sqrt{3}a^3$.", "C. $4\\sqrt{3}a^3$.", "D. $\\dfrac{2\\sqrt{3}a^3}{3}$."],
            correctAnswer: "D",
        },
        {
            id: 1304,
            type: "multiple_choice",
            content: "Phần I - Câu 4. Cho hình chóp $S.ABC$ có $SA, AB, AC$ đôi một vuông góc với nhau và $SA = AB = AC$.<br><img src='file/lhp-cau-04.png' class='mt-4 mb-4 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'>Tính số đo góc giữa đường thẳng $SC$ và mặt phẳng $(ABC)$.",
            options: ["A. $135^\\circ$.", "B. $90^\\circ$.", "C. $60^\\circ$.", "D. $45^\\circ$."],
            correctAnswer: "D",
        },
        {
            id: 1305,
            type: "multiple_choice",
            content: "Phần I - Câu 5. Diện tích phần gạch sọc trong hình vẽ bằng<br><img src='file/lhp-cau-05.png' class='mt-4 mb-4 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'>",
            options: ["A. $\\displaystyle\\int_{-3}^{1} \\left|-x^2 - 2x - 3\\right| dx$.", "B. $\\displaystyle\\int_{-3}^{1} \\left(x^2 - 2x - 3\\right) dx$.", "C. $\\displaystyle\\int_{-3}^{1} \\left(-x^2 - 2x + 3\\right) dx$.", "D. $\\displaystyle\\int_{-3}^{1} \\left(x^2 + 2x - 3\\right) dx$."],
            correctAnswer: "C",
        },
        {
            id: 1306,
            type: "multiple_choice",
            content: "Phần I - Câu 6. Bảng biến thiên sau là của một trong bốn hàm số sau. Hỏi hàm số đó là hàm số nào?<br><img src='file/lhp-cau-06.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'>",
            options: ["A. $y = \\dfrac{x^2 - 2x + 1}{x + 4}$.", "B. $y = \\dfrac{x^2 - 3x + 2}{-x - 4}$.", "C. $y = \\dfrac{x^2 - 4x + 2}{x + 4}$.", "D. $y = \\dfrac{x^2 - x + 2}{-x - 4}$."],
            correctAnswer: "A",
        },
        {
            id: 1307,
            type: "multiple_choice",
            content: "Phần I - Câu 7. Cho cấp số cộng $(u_n)$ có công sai $d = -2$ và tổng của 8 số hạng đầu tiên $S_8 = 72$. Tìm số hạng đầu $u_1$.",
            options: ["A. $u_1 = -\\dfrac{1}{16}$.", "B. $u_1 = -16$.", "C. $u_1 = \\dfrac{1}{16}$.", "D. $u_1 = 16$."],
            correctAnswer: "D",
        },
        {
            id: 1308,
            type: "multiple_choice",
            content: "Phần I - Câu 8. Tìm tập nghiệm $S$ của phương trình: $\\log_3(2x + 1) - \\log_3(x - 1) = 1$.",
            options: ["A. $S = \\{1\\}$.", "B. $S = \\{3\\}$.", "C. $S = \\{4\\}$.", "D. $S = \\{2\\}$."],
            correctAnswer: "C",
        },
        {
            id: 1309,
            type: "multiple_choice",
            content: "Phần I - Câu 9. Tìm tất cả các nghiệm của phương trình $\\sin\\left(x + \\dfrac{\\pi}{6}\\right) = 1$.",
            options: ["A. $x = \\dfrac{5\\pi}{6} + k2\\pi\\ (k \\in \\mathbb{Z})$.", "B. $x = \\dfrac{\\pi}{3} + k2\\pi\\ (k \\in \\mathbb{Z})$.", "C. $x = -\\dfrac{\\pi}{6} + k2\\pi\\ (k \\in \\mathbb{Z})$.", "D. $x = \\dfrac{\\pi}{3} + k\\pi\\ (k \\in \\mathbb{Z})$."],
            correctAnswer: "B",
        },
        {
            id: 1310,
            type: "multiple_choice",
            content: "Phần I - Câu 10. Biết đường tiệm cận xiên của đồ thị hàm số $y = \\dfrac{x^3 + 2}{x^2 - 2x}$ cắt các trục tọa độ tại hai điểm $A$ và $B$. Khi đó diện tích tam giác $OAB$ bằng",
            options: ["A. 8.", "B. 4.", "C. 2.", "D. 3."],
            correctAnswer: "C",
        },
        {
            id: 1311,
            type: "multiple_choice",
            content: "Phần I - Câu 11. Cho hình lập phương $ABCD.EFGH$. Hãy xác định số đo góc giữa hai véctơ $\\overline{FH}$ và $\\overline{CA}$.<br><img src='file/lhp-cau-11.png' class='mt-4 mb-4 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'>",
            options: ["A. $90^\\circ$.", "B. $60^\\circ$.", "C. $120^\\circ$.", "D. $45^\\circ$."],
            correctAnswer: "A",
        },
        {
            id: 1312,
            type: "multiple_choice",
            content: "Phần I - Câu 12. Trong không gian $Oxyz$, cho đường thẳng $d: \\dfrac{x}{1} = \\dfrac{y + 1}{2} = \\dfrac{z + 2}{3}$ và mặt phẳng $(P): x + 2y - 2z + 3 = 0$. Gọi $M$ là điểm thuộc đường thẳng $d$ sao cho khoảng cách từ $M$ đến mặt phẳng $(P)$ bằng 2. Nếu điểm $M$ có hoành độ âm thì tung độ của điểm $M$ bằng",
            options: ["A. 3.", "B. $-1$.", "C. $-3$.", "D. $-21$."],
            correctAnswer: "C",
        },
        {
            id: 1313,
            type: "true_false",
            content: "Phần II - Câu 1. Cho hàm số $y = \\dfrac{2x^2 - 2x + 2}{-x + 1}$ có đồ thị $(C)$.",
            propositions: [
                "a) Cực tiểu của hàm số là $y = -6$.",
                "b) Tọa độ giao điểm của tiệm cận đứng và tiệm cận xiên của $(C)$ là $I(1; -2)$.",
                "c) Hàm số nghịch biến trên khoảng $(-\\infty; 0) \\cup (2; +\\infty)$.",
                "d) Từ điểm $M$ kẻ hai tiếp tuyến vuông góc với đồ thị $(C)$. Khi đó $M$ nằm trên đường tròn tâm $I$ có bán kính $R = 4$.",
            ],
            correctAnswer: { 0: "false", 1: "true", 2: "false", 3: "true" },
        },
        {
            id: 1314,
            type: "true_false",
            content: "Phần II - Câu 2. Một hệ thống lọc thư điện tử phân loại thư điện tử bằng cách đánh dấu các thư điện tử mà hệ thống cho là thư rác. Sau thời gian sử dụng có 80% các thư rác bị hệ thống đánh dấu và 10% số thư không phải thư rác bị hệ thống đánh dấu nhầm. Cho biết rằng 30% tổng số thư điện tử là thư rác.",
            propositions: [
                "a) Xác suất để một thư điện tử bị đánh dấu là 0,9.",
                "b) Xác suất để một thư điện tử không phải thư rác là 0,7.",
                "c) Xác suất để một thư điện tử là thư rác, biết rằng nó bị đánh dấu là $\\dfrac{24}{31}$.",
                "d) Xác suất để một thư điện tử không phải thư rác, biết rằng nó không bị đánh dấu là $\\dfrac{21}{23}$.",
            ],
            correctAnswer: { 0: "false", 1: "true", 2: "true", 3: "true" },
        },
        {
            id: 1315,
            type: "true_false",
            content: "Phần II - Câu 3. Một công ty TNHH trong một đợt quảng cáo và bán hàng khuyến mại hàng hóa (một sản phẩm mới của công ty) cần thuê xe để chở 140 người và 9 tấn hàng. Nơi thuê chỉ có hai loại xe A và B. Trong đó xe loại A có 10 chiếc, xe loại B có 9 chiếc. Một chiếc xe loại A cho thuê với giá 4 triệu, loại B giá 3 triệu. Biết rằng xe A chỉ chở tối đa 20 người và 0,6 tấn hàng; xe B chở tối đa 10 người và 1,5 tấn hàng. Gọi $x, y$ lần lượt là số xe loại A và loại B mà công ty thuê. Khi đó các mệnh đề sau đúng hay sai?",
            propositions: [
                "a) Số tiền thuê xe là $4x + 3y$ (triệu đồng).",
                "b) $2x + y < 14$.",
                "c) $2x + 5y \\ge 30$.",
                "d) Số tiền thuê xe thấp nhất là 32 triệu.",
            ],
            correctAnswer: { 0: "true", 1: "false", 2: "true", 3: "true" },
        },
        {
            id: 1316,
            type: "true_false",
            content: "Phần II - Câu 4. Trong không gian $Oxyz$ thuộc hệ thống định vị GPS, bề mặt Trái Đất được mô hình hoá bởi mặt cầu $(x - 1)^2 + (y - 2)^2 + (z - 2)^2 = 9$. Hai vệ tinh truyền tín hiệu ở vị trí có tọa độ $M(4; -4; 2)$, $N(6; 0; 6)$. Xét tính đúng sai các mệnh đề sau:",
            propositions: [
                "a) Vệ tinh ở vị trí $M$ gần tâm mặt cầu hơn so với vệ tinh ở vị trí $N$.",
                "b) Mặt phẳng đi qua tâm Trái Đất và hai điểm $M, N$ có phương trình $2x + y - 2z = 0$.",
                "c) Tín hiệu được truyền đi từ vệ tinh ở $M$ đến vệ tinh ở $N$ theo đường thẳng có phương trình chính tắc $\\dfrac{x - 4}{1} = \\dfrac{y + 4}{2} = \\dfrac{z - 2}{2}$.",
                "d) Giả sử đơn vị trên mỗi trục là 2100 km, một tín hiệu có tốc độ $3 \\cdot 10^5$ km/s được truyền từ vệ tinh $M$ đến điểm gần nhất thuộc bề mặt Trái Đất mất khoảng 0,026 giây (kết quả làm tròn đến hàng phần nghìn của giây).",
            ],
            correctAnswer: { 0: "false", 1: "true", 2: "true", 3: "true" },
        },
        {
            id: 1317,
            type: "fill_blank",
            content: "Phần III - Câu 1. Người ta bơm nước vào một cái thùng nhựa đựng nước như hình 1 với hai đáy là hai đường tròn có bán kính $30\\text{ cm}$, $15\\text{ cm}$, chiều cao thùng là $30\\text{ cm}$. Mặt phẳng cắt đi qua trục của chậu nước chứa đường kính bất kỳ hai đáy có thiết diện như hình 2 với phần đường cong là một parabol. Biết vận tốc bơm nước vào thùng là 20 lít/phút. Tính vận tốc nước dâng ở bề mặt cong của thùng nhựa khi độ cao mực nước là $10\\text{ cm}$? (Kết quả làm tròn đến hàng đơn vị)<br><img src='file/lhp-p3-cau-01.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'>",
            correctAnswer: "14",
        },
        {
            id: 1318,
            type: "fill_blank",
            content: "Phần III - Câu 2. Một công ty dự định sản xuất không quá 600 sản phẩm. Nếu công ty sản xuất $x$ sản phẩm ($1 \\le x \\le 600$) thì doanh thu nhận được khi bán hết số sản phẩm đó là $F(x) = 0,001x^3 - 1,999x^2 + 1006x + 250$ (đơn vị nghìn đồng), trong khi chi phí sản xuất bình quân cho mỗi sản phẩm là $G(x) = 0,001x + \\dfrac{250}{x} + 1$ (nghìn đồng). Ngoài ra, công ty còn phải nộp thuế bổ sung cho mỗi sản phẩm được bán ra là 5 nghìn đồng. Khoản thuế này được gọi là thuế phụ thu. Công ty cần sản xuất bao nhiêu sản phẩm để lợi nhuận thu được là lớn nhất?",
            correctAnswer: "333",
        },
        {
            id: 1319,
            type: "fill_blank",
            content: "Phần III - Câu 3. Một mô hình khối tròn xoay có trục là đường thẳng $MN$, khi ta cắt khối tròn xoay đó bởi một mặt phẳng đi qua trục của khối tròn xoay thì ta được mặt cắt có dạng như hình vẽ dưới đây.<br><img src='file/lhp-p3-cau-03.png' class='mt-4 mb-4 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'>Biết rằng $MN = 24\\text{ cm}$, $ABCD$ là hình chữ nhật có $AB = 18\\text{ cm}$, $AD = 36\\text{ cm}$, hai cung $APD$ và $BQC$ là một phần của các đường parabol với đỉnh lần lượt là $P, Q$ và $PQ = 10\\text{ cm}$. Thể tích mô hình đó bằng bao nhiêu xentimét khối (kết quả làm tròn đến hàng đơn vị)?",
            correctAnswer: "3679",
        },
        {
            id: 1320,
            type: "fill_blank",
            content: "Phần III - Câu 4. Cho tập hợp $X = \\{1, 2, 3, 4, 5, 6, 7, 8\\}$. Gọi $S$ là tập hợp tất cả các số tự nhiên có 4 chữ số được lập từ các chữ số thuộc tập $X$. Chọn ngẫu nhiên một số từ tập hợp $S$. Xác suất để chọn được một số chia hết cho 3 bằng $\\dfrac{a}{b}$ (với $a, b \\in \\mathbb{N}^*$, $\\dfrac{a}{b}$ là phân số tối giản). Tính $T = b - a$.",
            correctAnswer: "1365",
        },
        {
            id: 1321,
            type: "fill_blank",
            content: "Phần III - Câu 5. Có 11 thí sinh, mỗi thí sinh ngồi vào một ô trong phòng thi như hình vẽ. Giám thị có 4 mã đề khác nhau (giả sử số lượng đề mỗi mã là nhiều tùy ý). Số cách phát đề cho các thí sinh, mỗi thí sinh 1 đề sao cho 2 thí sinh ngồi ở 2 ô kề nhau (2 ô có chung một cạnh) thì khác mã đề là $p$. Tính $\\dfrac{p}{49}$.<br><img src='file/lhp-p3-cau-05.png' class='mt-4 mb-4 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'>",
            correctAnswer: "1764",
        },
        {
            id: 1322,
            type: "fill_blank",
            content: "Phần III - Câu 6. Cho hình chóp $S.ABC$ có đáy là tam giác vuông cân tại $A$, $SH \\perp (ABC)$ với $H$ là trung điểm $BC$. Biết $AB = SC = 1$. Tính khoảng cách từ $B$ đến mặt phẳng $(SAC)$ (làm tròn kết quả đến hàng phần trăm).",
            correctAnswer: "0,82",
        },
    ],
    thpt_nq_1201: [
        {
            id: 1401,
            type: "multiple_choice",
            content: "Phần I - Câu 1. Mệnh đề nào sau đây sai?",
            options: ["A. $\\int \\sin x\\,dx = -\\cos x + C$.", "B. $\\int -\\sin x\\,dx = \\cos x + C$.", "C. $\\int \\cos x\\,dx = -\\sin x + C$.", "D. $\\int -\\cos x\\,dx = -\\sin x + C$."],
            correctAnswer: "C",
        },
        {
            id: 1402,
            type: "multiple_choice",
            content: "Phần I - Câu 2. Cho $\\displaystyle\\int_0^2 f(x)\\,dx = 3$ và $\\displaystyle\\int_0^2 g(x)\\,dx = -2$. Tính $I = \\displaystyle\\int_0^2 \\left[2f(x) - 3g(x) + 1\\right] dx$.",
            options: ["A. $I = 8$.", "B. $I = 12$.", "C. $I = 10$.", "D. $I = 14$."],
            correctAnswer: "D",
        },
        {
            id: 1403,
            type: "multiple_choice",
            content: "Phần I - Câu 3. Kết quả đo chiều cao của 45 học sinh lớp 12A được thống kê như sau:<br><table class='mx-auto my-4 border-collapse text-center'><tr><th class='border px-3 py-2'>Chiều cao (cm)</th><th class='border px-3 py-2'>[155; 160)</th><th class='border px-3 py-2'>[160; 165)</th><th class='border px-3 py-2'>[165; 170)</th><th class='border px-3 py-2'>[170; 175)</th><th class='border px-3 py-2'>[175; 180)</th></tr><tr><td class='border px-3 py-2'>Số học sinh</td><td class='border px-3 py-2'>10</td><td class='border px-3 py-2'>18</td><td class='border px-3 py-2'>9</td><td class='border px-3 py-2'>5</td><td class='border px-3 py-2'>3</td></tr></table>Khoảng biến thiên của mẫu số liệu ghép nhóm trên bằng:",
            options: ["A. 25.", "B. 20.", "C. 35.", "D. 30."],
            correctAnswer: "A",
        },
        {
            id: 1404,
            type: "multiple_choice",
            content: "Phần I - Câu 4. Cho hình hộp $ABCD.A'B'C'D'$, $O$ là trung điểm $A'C$. Khi đó $\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA'}$ bằng:",
            options: ["A. $\\overrightarrow{AB'}$.", "B. $3\\overrightarrow{AC'}$.", "C. $2\\overrightarrow{AC'}$.", "D. $2\\overrightarrow{AO}$."],
            correctAnswer: "D",
        },
        {
            id: 1405,
            type: "multiple_choice",
            content: "Phần I - Câu 5. Cho hàm số $y = \\dfrac{ax + 2}{x + c}$ có đồ thị như hình sau đây:<br><img src='file/nq-cau-05.png' class='mt-4 mb-4 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'>Tính giá trị của biểu thức $P = 2a - c$.",
            options: ["A. 4.", "B. -4.", "C. -5.", "D. 5."],
            correctAnswer: "A",
        },
        {
            id: 1406,
            type: "multiple_choice",
            content: "Phần I - Câu 6. Nghiệm của phương trình $2\\cos x = -\\sqrt{2}$ là:",
            options: ["A. $x = \\dfrac{\\pi}{4} + k2\\pi,\\ k \\in \\mathbb{Z}$.", "B. $x = \\pm\\dfrac{\\pi}{6} + k\\pi,\\ k \\in \\mathbb{Z}$.", "C. $x = \\dfrac{3\\pi}{4} + k\\pi,\\ k \\in \\mathbb{Z}$.", "D. $x = \\pm\\dfrac{3\\pi}{4} + k2\\pi,\\ k \\in \\mathbb{Z}$."],
            correctAnswer: "D",
        },
        {
            id: 1407,
            type: "multiple_choice",
            content: "Phần I - Câu 7. Trong không gian $Oxyz$, mặt phẳng qua $A(1; 2; -1)$ và vuông góc với các mặt phẳng $(P): 2x - y + 3z - 2 = 0$; $(Q): x + y + z - 1 = 0$ có phương trình là:",
            options: ["A. $x + y + 2z - 1 = 0$.", "B. $4x - y + z - 1 = 0$.", "C. $4x - y - 3z - 5 = 0$.", "D. $x - y + z + 2 = 0$."],
            correctAnswer: "C",
        },
        {
            id: 1408,
            type: "multiple_choice",
            content: "Phần I - Câu 8. Cho hình chóp $S.ABCD$ có đáy là hình chữ nhật, $AB = a$, $BC = \\sqrt{2}a$, $SA \\perp (ABCD)$, $SA = a\\sqrt{3}$. Thể tích khối chóp $S.ABCD$ bằng:",
            options: ["A. $V = \\dfrac{\\sqrt{3}}{3}a^3$.", "B. $V = \\dfrac{\\sqrt{3}}{6}a^3$.", "C. $V = \\sqrt{3}a^3$.", "D. $V = \\dfrac{\\sqrt{6}}{3}a^3$."],
            correctAnswer: "D",
        },
        {
            id: 1409,
            type: "multiple_choice",
            content: "Phần I - Câu 9. Nghiệm của phương trình $\\log_2(1 - x) = 3$ là:",
            options: ["A. 7.", "B. -7.", "C. -5.", "D. -9."],
            correctAnswer: "B",
        },
        {
            id: 1410,
            type: "multiple_choice",
            content: "Phần I - Câu 10. Cho cấp số cộng $(u_n)$ thỏa mãn $u_1 = 4$, $u_2 = 10$. Công sai của cấp số cộng bằng:",
            options: ["A. 4.", "B. 10.", "C. 6.", "D. $\\dfrac{5}{2}$."],
            correctAnswer: "C",
        },
        {
            id: 1411,
            type: "multiple_choice",
            content: "Phần I - Câu 11. Trong không gian với hệ tọa độ $Oxyz$, cho đường thẳng $\\Delta$ đi qua điểm $M(2; 0; -1)$ và có vectơ chỉ phương $\\vec{a} = (4; -6; 2)$. Phương trình tham số của $\\Delta$ là:",
            options: ["A. $\\begin{cases} x = -2 + 2t \\\\ y = -3t \\\\ z = 1 + t \\end{cases}$.", "B. $\\begin{cases} x = 2 + 2t \\\\ y = -3t \\\\ z = -1 + t \\end{cases}$.", "C. $\\begin{cases} x = 4 + 2t \\\\ y = -6 - 3t \\\\ z = 2 + t \\end{cases}$.", "D. $\\begin{cases} x = -2 + 4t \\\\ y = -6t \\\\ z = 1 + 2t \\end{cases}$."],
            correctAnswer: "B",
        },
        {
            id: 1412,
            type: "multiple_choice",
            content: "Phần I - Câu 12. Cho hàm số $y = f(x)$ có đồ thị như hình vẽ:<br><img src='file/nq-cau-12.png' class='mt-4 mb-4 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'>Điểm cực đại của hàm số đã cho là:",
            options: ["A. $x = 1$.", "B. $x = 2$.", "C. $x = 0$.", "D. $x = -2$."],
            correctAnswer: "C",
        },
        {
            id: 1413,
            type: "true_false",
            content: "Phần II - Câu 1. Để kỷ niệm 70 năm ngày thành lập trường THPT Việt Đức, các cựu học sinh tổ chức phát hành áo kỷ niệm gây quỹ học bổng. Giả sử doanh số (tính bằng số áo bán được) tuân theo quy luật logistic được mô hình hóa bằng hàm số $f(t) = \\dfrac{7000}{1 + 69e^{-t}}$, $t \\geq 0$, trong đó thời gian $t$ được tính theo đơn vị ngày, kể từ thời điểm ngày phát hành đầu tiên (ngày 11/8/2025).",
            propositions: [
                "a) Sau ba ngày kể từ thời điểm ngày phát hành đầu tiên, số áo bán ra vượt quá 2000 chiếc.",
                "b) Tổng số áo được bán ra không vượt quá 7000 chiếc.",
                "c) Ngay tại thời điểm ngày phát hành đầu tiên, số áo được bán ra đã đạt 100 chiếc.",
                "d) Đạo hàm $f'(t)$ sẽ biểu thị tốc độ phát hành. Sau 360 giờ kể từ thời điểm phát hành đầu tiên thì tốc độ phát hành là lớn nhất.",
            ],
            correctAnswer: { 0: "false", 1: "true", 2: "true", 3: "false" },
        },
        {
            id: 1414,
            type: "true_false",
            content: "Phần II - Câu 2. Trong không gian $Oxyz$, cho mặt phẳng $(P)$ có phương trình $2x + y + 2z - 3 = 0$.",
            propositions: [
                "a) Mặt phẳng $(P)$ có một vectơ pháp tuyến là $\\vec{n} = (2; 1; 2)$.",
                "b) Điểm $M(1; -1; -1)$ thuộc mặt phẳng $(P)$.",
                "c) Phương trình mặt phẳng $(Q)$ đi qua $A(2; 3; -1)$ và song song với mặt phẳng $(P)$ là $2x + y + 2z - 7 = 0$.",
                "d) Mặt phẳng $(\\alpha)$ chứa trục $Ox$ và vuông góc với $(P)$ có phương trình dạng $ax + by - 2z + d = 0$, khi đó $T = a - 3b + d = -12$.",
            ],
            correctAnswer: { 0: "true", 1: "false", 2: "true", 3: "true" },
        },
        {
            id: 1415,
            type: "true_false",
            content: "Phần II - Câu 3. Khi kiểm tra sức khoẻ tổng quát của bệnh nhân ở một bệnh viện A, người ta được kết quả như sau:<br>- Có 40% bệnh nhân bị đau dạ dày.<br>- Có 30% bệnh nhân thường xuyên bị stress.<br>- Trong số các bệnh nhân bị stress có 80% bệnh nhân bị đau dạ dày.<br>Chọn ngẫu nhiên 1 bệnh nhân.",
            propositions: [
                "a) Xác suất chọn được bệnh nhân thường xuyên bị stress là 0,3.",
                "b) Xác suất chọn được bệnh nhân bị đau dạ dày, biết bệnh nhân đó thường xuyên bị stress là 0,7.",
                "c) Xác suất chọn được bệnh nhân vừa thường xuyên bị stress vừa bị đau dạ dày là 0,24.",
                "d) Xác suất chọn được bệnh nhân thường xuyên bị stress, biết bệnh nhân đó bị đau dạ dày là 0,6.",
            ],
            correctAnswer: { 0: "true", 1: "false", 2: "true", 3: "true" },
        },
        {
            id: 1416,
            type: "true_false",
            content: "Phần II - Câu 4. Trong không gian $Oxyz$, cho hai điểm $A(2; 1; 3)$, $B(-4; 7; 5)$. Gọi $(S)$ là mặt cầu có đường kính $AB$.",
            propositions: [
                "a) Tâm của mặt cầu $(S)$ có tọa độ là $(-3; 4; 4)$.",
                "b) Bán kính của mặt cầu $(S)$ là $2\\sqrt{19}$.",
                "c) Phương trình của mặt cầu $(S)$ là $(x + 1)^2 + (y - 4)^2 + (z - 4)^2 = 19$.",
                "d) Điểm $M$ bất kỳ thuộc mặt cầu $(S)$ thì $\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = 0$.",
            ],
            correctAnswer: { 0: "false", 1: "false", 2: "true", 3: "true" },
        },
        {
            id: 1417,
            type: "fill_blank",
            content: "Phần III - Câu 1. Để xây dựng các cột điện đường dây 220 KV, người ta phải đổ bê tông những cột chân đế cột điện. Biết rằng các chân đế cột điện là các hình chóp cụt tứ giác đều có cạnh trên 4 mét, cạnh dưới 6 mét và các cạnh bên 4 mét. Giá bê tông tươi là 1.400.000 đồng trên 1 mét khối. Hỏi cần bao nhiêu tiền (đơn vị triệu đồng, kết quả làm tròn đến hàng đơn vị) để mua bê tông tươi làm một chân đế cột điện?",
            correctAnswer: "133",
        },
        {
            id: 1418,
            type: "fill_blank",
            content: "Phần III - Câu 2. Một người đưa thư xuất phát từ bưu điện (vị trí A) và phải đi qua các địa điểm B, C, D để phát thư rồi quay trở lại bưu điện. Sơ đồ các địa điểm và thời gian di chuyển giữa các địa điểm được mô tả như hình bên dưới (đơn vị phút). Tính thời gian ít nhất mà người đưa thư cần để hoàn thành công việc.<br><img src='file/nq-p3-cau-02.png' class='mt-4 mb-4 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'>",
            correctAnswer: "99",
        },
        {
            id: 1419,
            type: "fill_blank",
            content: "Phần III - Câu 3. Trong không gian với hệ trục $Oxyz$, cho điểm $A(1; 1; 2)$, $B(-1; 2; 1)$, $E(-3; 3; 1)$. Gọi $M$ là điểm thuộc mặt phẳng $(P): x + y + z - 1 = 0$ sao cho $MA = \\sqrt{2}MB$. Tính giá trị lớn nhất của $EM$ (kết quả làm tròn đến phần mười).",
            correctAnswer: "4,2",
        },
        {
            id: 1420,
            type: "fill_blank",
            content: "Phần III - Câu 4. Một chiếc lều mái vòm có hình dạng như hình dưới đây. Nếu cắt lều bằng mặt phẳng song song với mặt đáy một khoảng $x$ (mét) ($0 \\leq x \\leq 3$) thì được hình chữ nhật có các kích thước lần lượt là $x$ và $\\sqrt{9 - x^2}$. Thể tích cái lều bằng bao nhiêu (đơn vị $m^3$)?<br><img src='file/nq-p3-cau-04.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'>",
            correctAnswer: "9",
        },
        {
            id: 1421,
            type: "fill_blank",
            content: "Phần III - Câu 5. Một doanh nghiệp vận tải muốn đóng các thùng gỗ để chứa hàng hóa trong quá trình vận chuyển. Mỗi thùng được thiết kế theo dạng hình hộp chữ nhật không có nắp đậy có thể tích $1\\text{ m}^3$. Để đảm bảo phù hợp với thiết bị xếp dỡ, thùng được thiết kế sao cho chiều dài của đáy gấp 1,5 lần chiều rộng. Biết chi phí vật liệu làm mặt đáy là 240.000 đồng/m², chi phí vật liệu làm mặt bên là 180.000 đồng/m² (bỏ qua các chi phí khác như công lắp ráp, vận chuyển, hao hụt vật liệu, …). Hỏi với số tiền là 200 triệu đồng, doanh nghiệp có thể sản xuất tối đa bao nhiêu thùng gỗ?",
            correctAnswer: "209",
        },
        {
            id: 1422,
            type: "fill_blank",
            content: "Phần III - Câu 6. Trước khi đưa ra thị trường một sản phẩm, công ty phỏng vấn 800 khách hàng và được kết quả là 550 người nói sẽ mua, còn 250 người nói sẽ không mua. Theo kinh nghiệm của nhà sản xuất thì trong những người nói mua sẽ có 60% số người chắc chắn mua, còn trong những người nói sẽ không mua lại có 1% người chắc chắn mua. Chọn ngẫu nhiên một khách hàng. Xác suất chọn được khách hàng chắc chắn mua là bao nhiêu? (Kết quả làm tròn đến hàng phần trăm).",
            correctAnswer: "0,42",
        },
    ],
};
// --- DANH SÁCH KHÓA HỌC (KHÓA HỌC CỦA TÔI) ---
// Thêm khóa học bằng cách thêm một dòng vào mảng dưới đây, ví dụ:
// { id: "course_tsa_01", type: "TSA", title: "Khóa TSA nền tảng", lessons: 12, img: "", isVip: false },
// type nhận 1 trong 3 giá trị: "TSA", "HSA", "THPT".
