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
    tsa_vlcma001: [
        {
                    "id": 6101,
                    "type": "multiple_choice",
                    "content": "Có bao nhiêu cách xếp 4 bạn nam, 2 bạn nữ và 1 giáo viên ngồi vào một bàn tròn có 7 chỗ sao cho giáo viên ngồi giữa 2 bạn nữ?",
                    "options": [
                                "A. 36.",
                                "B. 48.",
                                "C. 72.",
                                "D. 120."
                    ],
                    "correctAnswer": "B"
        },
        {
                    "id": 6102,
                    "type": "fill_blank",
                    "content": "Điền các số nguyên thích hợp vào các chỗ trống.<br>Cho hàm số $y=-2\\sin\\dfrac{\\pi}{2}\\cos x+\\cos\\dfrac{\\pi}{2}\\sin x+1$.<br>Giá trị nhỏ nhất của hàm số bằng ________. Giá trị lớn nhất của hàm số bằng ________.",
                    "correctAnswer": "-1; 3"
        },
        {
                    "id": 6103,
                    "type": "drag_drop",
                    "content": "Cho $a$ là số thực dương khác 1 và $b,c$ là các số thực dương thoả mãn $\\log_a b=3$; $\\log_a c=6$.<br>Kéo ô thích hợp thả vào vị trí tương ứng để hoàn thành các câu sau:<br>Giá trị của biểu thức $\\log_a(bc)$ là [1].<br>Giá trị của biểu thức $\\log_a\\left(\\dfrac{c}{b}\\right)$ là [2].",
                    "choices": [
                                "9",
                                "18",
                                "3",
                                "2"
                    ],
                    "correctAnswer": [
                                "9",
                                "3"
                    ]
        },
        {
                    "id": 6104,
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
                    }
        },
        {
                    "id": 6105,
                    "type": "fill_blank",
                    "content": "Điền số nguyên dương thích hợp vào các chỗ trống.<br>Cho $f(x)$ là một hàm số liên tục trên $\\mathbb{R}$ và thoả mãn $\\int_1^3 2f(x)\\,dx=10$.<br>Giá trị của $I=\\int_1^3 f(x)\\,dx$ bằng ________.<br>Giá trị của $J=\\int_1^3\\left[f(x)+3\\right]dx$ bằng ________.",
                    "correctAnswer": "5; 11"
        },
        {
                    "id": 6106,
                    "type": "fill_blank",
                    "content": "Điền số nguyên dương thích hợp vào chỗ trống.<br>Cho $F(x)$ là một nguyên hàm của hàm số $f(x)=5x^4$ và thoả mãn $F(2)=2024$. Giá trị của hàm số $F(x)$ tại $x=1$ bằng ________.",
                    "correctAnswer": "1993"
        },
        {
                    "id": 6107,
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
                    ]
        },
        {
                    "id": 6108,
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
                    }
        },
        {
                    "id": 6109,
                    "type": "drag_drop",
                    "content": "Cho hình chóp tứ giác đều $S.ABCD$ có độ dài cạnh đáy bằng 4 và chiều cao $SO=6$. Chọn hệ trục tọa độ $Oxyz$ sao cho $Ox\\perp AD$, $Oy\\perp AB$ như hình vẽ bên.<br><img src='vlcma001-cau09.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Kéo ô thích hợp thả vào vị trí tương ứng để hoàn thành các câu sau:<br>Cao độ của điểm $S$ bằng [1].<br>Tung độ của điểm $B$ bằng [2].",
                    "choices": [
                                "6",
                                "-2",
                                "2"
                    ],
                    "correctAnswer": [
                                "6",
                                "2"
                    ]
        },
        {
                    "id": 6110,
                    "type": "multiple_choice",
                    "content": "Trong không gian $Oxyz$, cho mặt cầu $(S)$ có phương trình $x^2+y^2+z^2-2x+4y-4z-m=0$ có bán kính $R=5$. Khẳng định nào sau đây là đúng?",
                    "options": [
                                "A. $m=4$.",
                                "B. $m=-4$.",
                                "C. $m=16$.",
                                "D. $m=-16$."
                    ],
                    "correctAnswer": "C"
        },
        {
                    "id": 6111,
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
                    ]
        },
        {
                    "id": 6112,
                    "type": "multiple_choice",
                    "content": "Trong hệ tọa độ $Oxyz$, cho hình bình hành $ABCD$ có $\\overrightarrow{AB}=(2;1;-4)$, $\\overrightarrow{AD}=(-2;4;-4)$. Độ dài đường chéo $BD$ bằng",
                    "options": [
                                "A. $13$.",
                                "B. $7$.",
                                "C. $\\sqrt{89}$.",
                                "D. $5$."
                    ],
                    "correctAnswer": "D"
        },
        {
                    "id": 6113,
                    "type": "fill_blank",
                    "content": "<i>Điền số thập phân thích hợp vào chỗ trống và dùng dấu phẩy phân cách giữa phần nguyên và phần thập phân.</i><br>Cho mẫu số liệu có bảng tần số như sau:<br><table class='w-full max-w-xl mx-auto my-4 border-collapse text-center'><tr><td class='border border-gray-300 px-3 py-2'>Giá trị ($x_i$)</td><td class='border border-gray-300 px-3 py-2'>12</td><td class='border border-gray-300 px-3 py-2'>13</td><td class='border border-gray-300 px-3 py-2'>14</td><td class='border border-gray-300 px-3 py-2'>15</td><td class='border border-gray-300 px-3 py-2'>16</td></tr><tr><td class='border border-gray-300 px-3 py-2'>Tần số ($n_i$)</td><td class='border border-gray-300 px-3 py-2'>3</td><td class='border border-gray-300 px-3 py-2'>5</td><td class='border border-gray-300 px-3 py-2'>7</td><td class='border border-gray-300 px-3 py-2'>3</td><td class='border border-gray-300 px-3 py-2'>2</td></tr></table>Số trung bình của mẫu số liệu trên bằng ________.<br><i>Làm tròn kết quả đến hàng phần mười (nếu cần).</i>",
                    "correctAnswer": "13,8"
        },
        {
                    "id": 6114,
                    "type": "multiple_choice",
                    "content": "Số liệu về chiều cao của các cây giống sau khi trồng hai tháng được ghi lại ở bảng sau:<br><table class='w-full max-w-xl mx-auto my-4 border-collapse text-center'><tr><td class='border border-gray-300 px-3 py-2 font-bold'>Chiều cao (cm)</td><td class='border border-gray-300 px-3 py-2 font-bold'>[0;10)</td><td class='border border-gray-300 px-3 py-2 font-bold'>[10;20)</td><td class='border border-gray-300 px-3 py-2 font-bold'>[20;30)</td><td class='border border-gray-300 px-3 py-2 font-bold'>[30;40)</td><td class='border border-gray-300 px-3 py-2 font-bold'>[40;50)</td><td class='border border-gray-300 px-3 py-2 font-bold'>[50;60)</td></tr><tr><td class='border border-gray-300 px-3 py-2 font-bold'>Số cây</td><td class='border border-gray-300 px-3 py-2 font-bold'>3</td><td class='border border-gray-300 px-3 py-2 font-bold'>4</td><td class='border border-gray-300 px-3 py-2 font-bold'>10</td><td class='border border-gray-300 px-3 py-2 font-bold'>5</td><td class='border border-gray-300 px-3 py-2 font-bold'>4</td><td class='border border-gray-300 px-3 py-2 font-bold'>2</td></tr></table>Trung vị của mẫu số liệu trên là",
                    "options": [
                                "A. $20$.",
                                "B. $30$.",
                                "C. $27$.",
                                "D. $25$."
                    ],
                    "correctAnswer": "C"
        },
        {
                    "id": 6115,
                    "type": "fill_blank",
                    "content": "<i>Điền số nguyên dương thích hợp vào chỗ trống.</i><br>Dự án chung cư Green C có tổng cộng 200 căn hộ. Nhà thầu muốn đánh giá hiệu quả công việc của đội ngũ thi công nội thất nên họ đã thu thập dữ liệu về thời gian (tính bằng ngày) để hoàn thành nội thất của từng căn hộ và lập được bảng kết quả như sau:<br><table class='w-full max-w-xl mx-auto my-4 border-collapse text-center'><tr><td class='border border-gray-300 px-3 py-2 font-bold'>Khoảng thời gian hoàn thành nội thất (ngày)</td><td class='border border-gray-300 px-3 py-2 font-bold'>Số căn hộ</td></tr><tr><td class='border border-gray-300 px-3 py-2'>[10;15)</td><td class='border border-gray-300 px-3 py-2'>30</td></tr><tr><td class='border border-gray-300 px-3 py-2'>[15;20)</td><td class='border border-gray-300 px-3 py-2'>60</td></tr><tr><td class='border border-gray-300 px-3 py-2'>[20;25)</td><td class='border border-gray-300 px-3 py-2'>80</td></tr><tr><td class='border border-gray-300 px-3 py-2'>[25;30)</td><td class='border border-gray-300 px-3 py-2'>30</td></tr></table>Khoảng biến thiên của mẫu số liệu ghép nhóm này là ________.",
                    "correctAnswer": "20"
        },
        {
                    "id": 6116,
                    "type": "multiple_choice",
                    "content": "Cho hàm số $f(x)$ liên tục trên $[-1;2]$ và $\\int_{-1}^{1} f(x)\\,\\mathrm{d}x=2$. Hàm số $F(x)$ là một nguyên hàm của hàm số $f(x)$ sao cho $F(-1)-F(2)=3$. Giá trị của $\\int_{1}^{2} f(x)\\,\\mathrm{d}x$ bằng",
                    "options": [
                                "A. $-5$.",
                                "B. $1$.",
                                "C. $-1$.",
                                "D. $5$."
                    ],
                    "correctAnswer": "A"
        },
        {
                    "id": 6117,
                    "type": "true_false",
                    "content": "Cho $b$ là số thực dương và khác $1$. Cho $A$ là điểm nằm trên trục tung và có tung độ bằng $a$ lớn hơn $1$. Gọi $d$ là đường thẳng đi qua $A$ và song song với trục hoành. Biết rằng đường thẳng $d$ cắt hai đồ thị hàm số $y=4^x$, $y=b^x$ lần lượt tại $M(x_1;y_1)$, $N(x_2;y_2)$ sao cho $AN=2AM$ (như hình vẽ).<br><img src='vlcma001-cau17.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Mỗi phát biểu sau đây là <b>đúng</b> hay <b>sai</b>?",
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
                    }
        },
        {
                    "id": 6118,
                    "type": "fill_blank",
                    "content": "Bánh xe của người đi xe đạp quay được $12$ vòng trong $5$ giây. Biết rằng đường kính bánh xe đạp là $680\\,\\mathrm{mm}$. Quãng đường mà người đi xe đã đi được trong $1$ phút là ________ mét. (Kết quả làm tròn tới hàng đơn vị)",
                    "correctAnswer": "308"
        },
        {
                    "id": 6119,
                    "type": "fill_blank",
                    "content": "<i>Điền số nguyên thích hợp vào chỗ trống.</i><br>Mức cường độ âm $L$ được tính theo công thức $L=10\\cdot[\\log I-\\log I_0]$ (đơn vị là decibel, viết tắt là dB), trong đó $I$ là cường độ âm, tức là năng lượng truyền đi bởi sóng âm trong một đơn vị thời gian và qua một đơn vị diện tích bề mặt vuông góc với phương truyền sóng (đơn vị là $\\mathrm{W/m^2}$), $I_0=10^{-12}\\ \\mathrm{W/m^2}$ là cường độ của âm ở ngưỡng nghe. Hai cây đàn nhị giống nhau, cùng hòa tấu một bản nhạc. Tại một thời điểm mỗi cây đàn nhị phát ra âm thanh có mức cường độ âm là $51\\,\\mathrm{dB}$.<br>Tổng cộng mức cường độ âm do hai cây đàn nhị cùng phát ra tại thời điểm đó bằng ________ dB.<br><i>(Kết quả làm tròn đến hàng đơn vị).</i>",
                    "correctAnswer": "54"
        },
        {
                    "id": 6120,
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
                    }
        },
        {
                    "id": 6121,
                    "type": "drag_drop",
                    "content": "Cho hàm số $y=\\dfrac{x-2}{2\\sqrt{2}x+1}$ có đồ thị $(C)$.<br><b>Kéo ô thích hợp thả vào vị trí tương ứng để hoàn thành các câu sau.</b><br>Biết tâm đối xứng của đồ thị hàm số $(C)$ thuộc đường tròn $x^2+y^2=R^2$. Giá trị của $R$ bằng [1].<br>Gọi $A,B$ lần lượt là giao điểm của đồ thị hàm số $(C)$ với trục $Ox$ và trục $Oy$. Diện tích tam giác $OAB$ bằng [2] đvdt.",
                    "choices": [
                                "$2$",
                                "$4$",
                                "$\\dfrac{1}{4}$",
                                "$\\dfrac{1}{2}$"
                    ],
                    "correctAnswer": [
                                "$\\dfrac{1}{2}$",
                                "$2$"
                    ]
        },
        {
                    "id": 6122,
                    "type": "multiple_choice",
                    "content": "Cho hàm số $f(x)=\\begin{cases}\\dfrac{x^3+1}{x^2}, & x\\ge 1\\\\ 4x+m, & x<1\\end{cases}$, với $m$ là hằng số. Biết hàm số $f(x)$ liên tục trên $\\mathbb{R}$. Giá trị của $\\int_{-1}^{2}f(x)\\mathrm{d}x$ bằng",
                    "options": [
                                "A. $2+2m$.",
                                "B. $-2$.",
                                "C. $-3$.",
                                "D. $\\dfrac{-15}{4}$."
                    ],
                    "correctAnswer": "B"
        },
        {
                    "id": 6123,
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
                    }
        },
        {
                    "id": 6124,
                    "type": "multiple_choice",
                    "content": "Một công ty điện lực đang có kế hoạch xây dựng một đường dây điện cao áp đi qua khu vực gần một sân bay. Người ta mô phỏng địa hình xây dựng này lên một mặt phẳng toạ độ $Oxy$, đơn vị trên hai trục là kilômét. Đường dây điện cao áp được biểu diễn bởi đường thẳng $d$ có phương trình $3x-4y+k=0$, $k$ là tham số. Khu vực sân bay được xác định bởi đường tròn $(C)$ có phương trình $x^2+y^2-6x+2y-15=0$. Để đảm bảo an toàn cho các chuyến bay, đường dây điện không được chạm vào khu vực biên của sân bay. Điều kiện của $k$ để đảm bảo an toàn cho các chuyến bay là",
                    "options": [
                                "A. $k<-38$ hoặc $k>12$.",
                                "B. $-38<k<12$.",
                                "C. $k<-12$ hoặc $k>38$.",
                                "D. $-12<k<38$."
                    ],
                    "correctAnswer": "A"
        },
        {
                    "id": 6125,
                    "type": "multiple_choice",
                    "content": "Cho khối lăng trụ tam giác đều $ABC.A'B'C'$ có chiều cao bằng $2a$ và hai đường thẳng $AB',BC'$ vuông góc với nhau. Thể tích $V$ của khối lăng trụ đã cho là",
                    "options": [
                                "A. $4a^3\\sqrt{3}$.",
                                "B. $\\dfrac{5}{2}a^3$.",
                                "C. $2a^3\\sqrt{3}$.",
                                "D. $\\dfrac{9}{2}a^3$."
                    ],
                    "correctAnswer": "A"
        },
        {
                    "id": 6126,
                    "type": "multiple_choice",
                    "content": "Trong hệ tọa độ $Oxyz$, cho $A(2;3;5)$, $B(-1;1;-7)$ và điểm $M$ thay đổi trên mặt phẳng $(Oxz)$. Giá trị nhỏ nhất của biểu thức $T=MA+MB$ bằng",
                    "options": [
                                "A. $\\sqrt{157}$.",
                                "B. $13$.",
                                "C. $17$.",
                                "D. $19$."
                    ],
                    "correctAnswer": "B"
        },
        {
                    "id": 6127,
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
                    }
        },
        {
                    "id": 6128,
                    "type": "drag_drop",
                    "content": "Trong lĩnh vực kiến trúc, việc tính toán số giờ có ánh sáng mặt trời trong một ngày vô cùng quan trọng, giúp các kiến trúc sư thiết kế các tòa nhà một cách khoa học, hiệu quả, tận dụng tối đa lợi ích của ánh sáng tự nhiên, giảm thiểu nhu cầu sử dụng điện cho chiếu sáng và hạn chế được tác động tiêu cực đến môi trường. Năm 2018 tại thành phố Bình Yên, các kiến trúc sư đã tìm ra được hàm số lượng giác $y=f(x)=3\\sin\\left[\\dfrac{\\pi}{180}(t-60)\\right]+15$ với $t\\in\\mathbb{R}$, $0<t\\le365$ ($t$ là số ngày tính từ ngày 1 tháng 1) để mô tả sự biến thiên của số giờ có ánh sáng mặt trời theo thời gian.<br><b>Kéo ô thích hợp thả vào vị trí tương ứng để hoàn thành các câu sau:</b><br>Chu kì của hàm số $f(x)$ là [1].<br>Thành phố Bình Yên có ánh sáng mặt trời nhiều giờ nhất vào ngày thứ [2] của năm 2018.<br>Thành phố Bình Yên có ánh sáng mặt trời đúng 15 giờ lần đầu tiên vào ngày thứ [3] của năm 2018.",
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
                    ]
        },
        {
                    "id": 6129,
                    "type": "fill_blank",
                    "content": "<i>Điền số nguyên dương thích hợp vào mỗi chỗ trống:</i><br>Một xưởng in có $10$ máy in và trung bình mỗi máy in của xưởng in được $3\\,600$ tờ quảng cáo trong một giờ. Biết rằng chi phí hao mòn cho mỗi lần khởi động một máy là $50$ nghìn đồng (mỗi máy in chỉ khởi động một lần cho đến khi hoàn thành đơn hàng) và chi phí để $x$ máy in hoạt động trong một giờ là $60x+100$ nghìn đồng.<br>Với đơn đặt hàng in $45\\,000$ tờ quảng cáo, để chi phí xưởng bỏ ra là thấp nhất thì số lượng máy in xưởng nên sử dụng là ________ máy và chi phí xưởng phải bỏ ra là ________ nghìn đồng.",
                    "correctAnswer": "5; 1250"
        },
        {
                    "id": 6130,
                    "type": "fill_blank",
                    "content": "<i>Điền số nguyên thích hợp vào mỗi chỗ trống.</i><br>Cho hai hàm số $f(x)=\\dfrac{4^x}{4^x+2}$ và $g(x)=e^x-ex$.<br>a) Giá trị nhỏ nhất của hàm số $g(x)$ trên $\\mathbb{R}$ bằng ________.<br>b) Gọi $a,b$ là các số thực thoả mãn $e^{a+b}\\le e(a+b)$. Khi đó, giá trị của biểu thức $2025f(a+b)$ bằng ________.",
                    "correctAnswer": "0; 1350"
        },
        {
                    "id": 6131,
                    "type": "fill_blank",
                    "content": "Điền số nguyên thích hợp vào chỗ trống.<br>Cho $(2\\sin a-3\\sin b)^2=1$ và $(2\\cos a+3\\cos b)^2=5$. Biết rằng $\\cos(a+b)=-\\dfrac{m}{n}$ trong đó $\\dfrac{m}{n}$ là phân số tối giản và $m,\\ n$ là các số nguyên. Giá trị của biểu thức $n^2-m^2$ bằng ________.",
                    "correctAnswer": "95"
        },
        {
                    "id": 6132,
                    "type": "fill_blank",
                    "content": "Điền số tự nhiên thích hợp vào chỗ trống:<br>Gọi $S$ là tập hợp tất cả các số nguyên tố có ba chữ số, có dạng $\\overline{abc}$ thỏa mãn các chữ số $a,\\ b,\\ c$ theo thứ tự lập thành một cấp số nhân. Tổng các phần tử của $S$ bằng ________.",
                    "correctAnswer": "560"
        },
        {
                    "id": 6133,
                    "type": "true_false",
                    "content": "Trong không gian tọa độ $Oxyz$, cho điểm $K(0;0;-2)$ và mặt cầu $(S)$ có phương trình là $(x-2)^2+(y-2)^2+(z+1)^2=100$. Cho hai điểm $A,B$ thay đổi trên mặt cầu $(S)$ nhưng luôn thoả mãn điều kiện $AB=16$.<br><i>Xét tính đúng sai của các khẳng định sau:</i>",
                    "options": [],
                    "propositions": [
                                "1) $KA^2-KB^2=2\\overrightarrow{KI}\\cdot\\overrightarrow{BA}$ với $I$ là tâm mặt cầu $(S)$.",
                                "2) Giá trị nhỏ nhất của biểu thức $KA^2-KB^2$ là $-96$."
                    ],
                    "correctAnswer": {
                                "0": "true",
                                "1": "true"
                    }
        },
        {
                    "id": 6134,
                    "type": "fill_blank",
                    "content": "Điền số tự nhiên thích hợp vào chỗ trống.<br>Một khách sạn ở Hà Nội đang cần thiết kế một tấm kính nghệ thuật để trang trí cho sảnh chính. Họ muốn lắp đặt tấm kính này trên một bức tường hình chữ nhật có chiều rộng $18$ mét và chiều cao $9$ mét. Phần thiết kế chính là một tấm kính mờ (phần tô đậm trong hình) được đặt ở giữa bức tường, với phần đáy rộng $6$ mét và phần trên là một phần của đường parabol có đỉnh $I$ là trung điểm của cạnh $AB$ và đi qua hai điểm $C,D$.<br><img src='vlcma001-cau34.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Kinh phí làm tấm kính này là $1,5$ (triệu đồng/$\\text{m}^2$). Số tiền khách sạn cần phải trả để làm tấm kính nghệ thuật trên là ________ (triệu đồng).",
                    "correctAnswer": "78"
        },
        {
                    "id": 6135,
                    "type": "fill_blank",
                    "content": "Điền số thập phân thích hợp vào chỗ trống, dùng dấu phẩy phân cách giữa phần nguyên và phần thập phân.<br>Một chiếc đèn có mặt cắt ngang là một phần của một parabol có đỉnh $O$ và tiêu điểm $S$ như hình dưới đây. Biết $AB=30$ cm và chiều sâu $h=20$ cm ($h$ bằng khoảng cách từ đỉnh đèn $O$ đến $AB$). Bóng đèn nằm ở tiêu điểm $S$. Khoảng cách từ vị trí đặt bóng đèn đến đỉnh đèn bằng ________ cm. (<i>Kết quả làm tròn đến hàng phần mười</i>)<br><img src='vlcma001-cau35.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>",
                    "correctAnswer": "2,8"
        },
        {
                    "id": 6136,
                    "type": "true_false",
                    "content": "Cho lăng trụ $ABC.A'B'C'$ có đáy $ABC$ là tam giác vuông tại $B$, $AB=2$ cm, $BC=6$ cm. Hình chiếu vuông góc của điểm $A'$ trên mặt phẳng $(ABC)$ là điểm $H$ thuộc đoạn $AC$ sao cho $AH=\\dfrac{1}{3}AC$. Mặt phẳng $(ABB'A')$ tạo với đáy một góc $45^\\circ$.<br><i>Xét tính đúng sai cho các khẳng định sau:</i>",
                    "options": [],
                    "propositions": [
                                "1) Chiều cao của lăng trụ $ABC.A'B'C'$ bằng $2$ cm.",
                                "2) Khoảng cách từ điểm $C$ đến mặt phẳng $(ABB'A')$ bằng $6$ cm.",
                                "3) Thể tích khối tứ diện $ACC'B'$ bằng $4\\text{cm}^3$."
                    ],
                    "correctAnswer": {
                                "0": "true",
                                "1": "false",
                                "2": "true"
                    }
        },
        {
                    "id": 6137,
                    "type": "multiple_choice",
                    "content": "Trong cuộc thi “Trạng Nguyên Tiếng Việt” ở trường, Minh và một bạn khác đã được lọt vào vòng thi “Xâu chuỗi”. Luật chơi như sau: Hai người chơi giành điểm bằng cách sắp xếp các chuỗi từ thành câu có nghĩa đúng như đáp án. Có $5$ câu hỏi, tương ứng với $5$ chuỗi từ. Người chơi giành quyền trả lời bằng cách bấm chuông. Khi có người trả lời đúng $3$ câu hỏi thì vòng thi sẽ dừng lại và đó là người chiến thắng. Biết rằng xác suất Minh giành điểm ở mỗi câu là $0,4$ và câu nào cũng có bạn giành điểm. Xác suất để Minh giành chiến thắng là",
                    "options": [
                                "A. $0,24064$.",
                                "B. $0,4096$.",
                                "C. $0,31744$.",
                                "D. $0,12544$."
                    ],
                    "correctAnswer": "C"
        },
        {
                    "id": 6138,
                    "type": "multiple_choice",
                    "content": "Có bao nhiêu số nguyên $a\\in(-2025;2025)$ để phương trình $\\dfrac{1}{\\log_3(x+8)}+\\dfrac{1}{7^x-1}=x+a$ có hai nghiệm phân biệt?",
                    "options": [
                                "A. $2019$.",
                                "B. $2031$.",
                                "C. $2032$.",
                                "D. $2018$."
                    ],
                    "correctAnswer": "D"
        },
        {
                    "id": 6139,
                    "type": "fill_blank",
                    "content": "Điền số thập phân thích hợp vào chỗ trống, dùng dấu phẩy ngăn cách giữa phần nguyên và phần thập phân.<br>Trong một nghiên cứu về sinh đôi tại một bệnh viện lớn, các nhà khoa học ghi nhận hai dạng sinh đôi: sinh đôi cùng trứng có xác suất $100\\%$ cùng giới tính và sinh đôi khác trứng có xác suất $50\\%$ cùng giới tính. Thống kê cho thấy trong tất cả các cặp sinh đôi có $36\\%$ là cặp sinh đôi một trai một gái. Chọn ngẫu nhiên một cặp sinh đôi và thấy rằng họ cùng giới tính. Xác suất để cặp sinh đôi cùng trứng là ________.",
                    "correctAnswer": "0,4375"
        },
        {
                    "id": 6140,
                    "type": "multiple_choice",
                    "content": "Một hình sao đơn $n$ cánh được vẽ thành công theo cách sau đây:<br>• Chia đường tròn thành $n$ phần bằng nhau bởi các điểm đánh số liên tiếp $A_1,A_2,\\ldots,A_n$.<br>• Nối liên tiếp theo chiều kim đồng hồ, bắt đầu từ $A_1$, mỗi lần đi tiếp đúng $k$ cung ($k>1$) cho đến khi nào gặp lại được $A_1$ (chẳng hạn với $k=2$ thì ta nối $A_1A_3,A_3A_5,A_5A_7,\\ldots$ và cứ tiếp tục như vậy) mà tất cả các điểm chia $A_1,A_2,\\ldots,A_n$ đều đã được đi qua.<br>Chẳng hạn, ở hình dưới (từ trái sang phải) là ba trường hợp:<br>$n=5,k=2$, hình sao đơn $5$ cánh được vẽ thành công;<br>$n=8,k=3$, hình sao đơn $8$ cánh được vẽ thành công;<br>nhưng $n=8,k=2$ thì không có hình sao $8$ cánh được vẽ thành công vì lúc quay lại được $A_1$, vẫn còn các đỉnh $A_2,A_4,A_6,A_8$ chưa được nối.<br><img src='vlcma001-cau40.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Nếu dùng các đỉnh của một đa giác đều $20$ cạnh cho trước nội tiếp một đường tròn thì có tất cả bao nhiêu hình sao đơn $20$ cánh được vẽ thành công?<br>(<i>Hai hình sao đơn được vẽ theo các cách khác nhau nhưng ra cùng một hình dạng thì chỉ được tính một lần</i>).",
                    "options": [
                                "A. $3$.",
                                "B. $7$.",
                                "C. $5$.",
                                "D. $6$."
                    ],
                    "correctAnswer": "A"
        },
    ],
    tsa_vlcmbt001: [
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
                    "explanation": "Chọn vị trí cho giáo viên trên bàn tròn, có 1 cách chọn. Vì 2 bạn nữ ngồi hai bên của giáo viên nên có $2!$ cách xếp. Còn lại 4 bạn nam xếp vào 4 chỗ còn lại, vậy có $4!$ cách. Vậy ta có $2!.4!=48$ cách xếp."
        },
        {
                    "id": 6202,
                    "type": "fill_blank",
                    "content": "Điền các số nguyên thích hợp vào các chỗ trống.<br>Cho hàm số $y=-2\\sin\\dfrac{\\pi}{2}\\cos x+\\cos\\dfrac{\\pi}{2}\\sin x+1$.<br>Giá trị nhỏ nhất của hàm số bằng ________. Giá trị lớn nhất của hàm số bằng ________.",
                    "correctAnswer": "-1; 3",
                    "explanation": "Vì $\\sin\\dfrac{\\pi}{2}=1$; $\\cos\\dfrac{\\pi}{2}=0$ nên $y=-2\\cos x+1$. Vì $-1\\le\\cos x\\le 1$ nên $-1\\le -2\\cos x+1\\le 3$. Vậy giá trị nhỏ nhất của hàm số bằng $-1$, giá trị lớn nhất của hàm số bằng $3$."
        },
        {
                    "id": 6203,
                    "type": "drag_drop",
                    "content": "Cho $a$ là số thực dương khác 1 và $b,c$ là các số thực dương thoả mãn $\\log_a b=3$; $\\log_a c=6$.<br>Kéo ô thích hợp thả vào vị trí tương ứng để hoàn thành các câu sau:<br>Giá trị của biểu thức $\\log_a(bc)$ là [1].<br>Giá trị của biểu thức $\\log_a\\left(\\dfrac{c}{b}\\right)$ là [2].",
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
                    "explanation": "Ta có $\\log_a(bc)=\\log_a b+\\log_a c=3+6=9$. Ta có $\\log_a\\left(\\dfrac{c}{b}\\right)=\\log_a c-\\log_a b=6-3=3$."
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
                    "explanation": "Ta có $f'(x)=(x+2)(x-1)^{2023}(x-2)^{2024}=0\\Leftrightarrow x=-2$ hoặc $x=1$ hoặc $x=2$. Xét $f'(x)\\ge 0\\Leftrightarrow x\\le -2$ hoặc $x\\ge 1$. Vậy: Hàm số đồng biến trên các khoảng $(-\\infty;-2)$, $(1;+\\infty)$; hàm số nghịch biến trên khoảng $(-2;1)$. Hàm số có hai điểm cực trị, hàm số đạt cực đại tại điểm $x=-2$ và cực tiểu tại điểm $x=1$."
        },
        {
                    "id": 6205,
                    "type": "fill_blank",
                    "content": "Điền số nguyên dương thích hợp vào các chỗ trống.<br>Cho $f(x)$ là một hàm số liên tục trên $\\mathbb{R}$ và thoả mãn $\\int_1^3 2f(x)\\,dx=10$.<br>Giá trị của $I=\\int_1^3 f(x)\\,dx$ bằng ________.<br>Giá trị của $J=\\int_1^3\\left[f(x)+3\\right]dx$ bằng ________.",
                    "correctAnswer": "5; 11",
                    "explanation": "Ta có: $10=\\int_1^3 2f(x)\\,dx=2\\int_1^3 f(x)\\,dx=2I$, suy ra $I=5$. Từ đó ta có: $J=\\int_1^3 f(x)\\,dx+3x\\big|_1^3=5+3\\cdot(3-1)=11$."
        },
        {
                    "id": 6206,
                    "type": "fill_blank",
                    "content": "Điền số nguyên dương thích hợp vào chỗ trống.<br>Cho $F(x)$ là một nguyên hàm của hàm số $f(x)=5x^4$ và thoả mãn $F(2)=2024$. Giá trị của hàm số $F(x)$ tại $x=1$ bằng ________.",
                    "correctAnswer": "1993",
                    "explanation": "Ta có: $\\int f(x)\\,dx=\\int 5x^4\\,dx=x^5+C$, suy ra $F(x)=x^5+C$ ($C$ là hằng số). Từ giả thiết $F(2)=2024$, ta suy ra $C=F(2)-2^5=2024-32=1992$. Do đó $F(1)=1^5+1992=1993$."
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
                    "explanation": "Giả sử vị trí Duy đứng là điểm $A$, vị trí hai cây nhãn lần lượt là $B$ và $C$. Khi đó ta có $AB=2$; $AC=3$ và $\\widehat{BAC}=60^\\circ$. Áp dụng định lí côsin trong tam giác $ABC$ ta có: $BC^2=AB^2+AC^2-2.AB.AC.\\cos\\widehat{BAC}=2^2+3^2-2.2.3.\\cos 60^\\circ=7$. Khi đó $BC=\\sqrt{7}$, hay khoảng cách giữa hai cây nhãn là $\\sqrt{7}\\approx 2,65$ (m). Khoảng cách cần tìm là bán kính đường tròn ngoại tiếp tam giác tạo bởi vị trí hai cây và vị trí của Duy. Áp dụng định lí sin trong tam giác $ABC$ ta có: $\\dfrac{BC}{\\sin\\widehat{BAC}}=2R\\Rightarrow R=\\dfrac{BC}{2\\sin\\widehat{BAC}}=\\dfrac{\\sqrt{7}}{2.\\sin 60^\\circ}=\\dfrac{\\sqrt{21}}{3}$. Hay khoảng cách cần tìm là $\\dfrac{\\sqrt{21}}{3}\\approx 1,53$ (m)."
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
                    "explanation": "Vì $BB'$ song song và bằng $DD'$, suy ra $BB'D'D$ là hình bình hành, do đó $B'D'$ song song với $BD$. Vì $(AC,B'D')=(AC,BD)=90^\\circ$ (do $AD=AB=6$ nên $ABCD$ là hình thoi, suy ra $AC$ vuông góc với $BD$)."
        },
        {
                    "id": 6209,
                    "type": "drag_drop",
                    "content": "Cho hình chóp tứ giác đều $S.ABCD$ có độ dài cạnh đáy bằng 4 và chiều cao $SO=6$. Chọn hệ trục tọa độ $Oxyz$ sao cho $Ox\\perp AD$, $Oy\\perp AB$ như hình vẽ bên.<br><img src='vlcma001-cau09.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Kéo ô thích hợp thả vào vị trí tương ứng để hoàn thành các câu sau:<br>Cao độ của điểm $S$ bằng [1].<br>Tung độ của điểm $B$ bằng [2].",
                    "choices": [
                                "6",
                                "-2",
                                "2"
                    ],
                    "correctAnswer": [
                                "6",
                                "2"
                    ],
                    "explanation": "Vì $SO=6$, $S\\in Oz$ nên $S(0;0;6)$. Suy ra $z_S=6$. Vì $BC=4$ nên $d(B;Ox)=2$. Do $AB=4$ nên $d(B;Oy)=2$. Lại có $B\\in(Oxy)$ suy ra $B(-2;2;0)$ (do $x_B<0$). Vậy $y_B=2$."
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
                    "explanation": "Mặt cầu $(S)$ có tâm $I(1;-2;2)$. Theo đề bài ta có: $R=\\sqrt{1+4+4+m}=5\\Leftrightarrow m=16$."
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
                    "explanation": "Mặt phẳng $(Oxz)$ có phương trình $y=0$ nên khoảng cách từ điểm $M$ đến mặt phẳng $(Oxz)$ là $2$.<br>Mặt phẳng $(Oyz)$ có phương trình $x=0$ nên khoảng cách từ điểm $M$ đến mặt phẳng $(Oyz)$ là $1$.<br>Khoảng cách từ điểm $M$ đến mặt phẳng $(P)$ là: $\\dfrac{|1-2\\cdot 2+2\\cdot(-3)-3|}{\\sqrt{1+2^2+2^2}}=4$."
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
                    "explanation": "Ta có $\\overrightarrow{DB}=\\overrightarrow{AB}-\\overrightarrow{AD}$ nên $\\overrightarrow{DB}=(4;-3;0)$. Do đó $BD=\\left|\\overrightarrow{DB}\\right|=\\sqrt{16+9}=5$."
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
                    "explanation": "Cỡ mẫu là $n=3+4+10+5+4+2=28$. Gọi $x_1,x_2,\\dots,x_{28}$ là chiều cao của các cây giống và đã được sắp xếp theo thứ tự không giảm. Khi đó, trung vị là $\\dfrac{x_{14}+x_{15}}{2}$. Do cả hai giá trị $x_{14},x_{15}$ cùng thuộc nhóm $[20;30)$ nên ta có: $M_e=20+\\dfrac{\\dfrac{28}{2}-(3+4)}{10}\\cdot(30-20)=27$."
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
                    "explanation": "Ta có: $\\int_{-1}^{2} f(x)\\,\\mathrm{d}x=F(2)-F(-1)=-3$.<br>Do đó $\\int_{1}^{2} f(x)\\,\\mathrm{d}x=\\int_{-1}^{2} f(x)\\,\\mathrm{d}x-\\int_{-1}^{1} f(x)\\,\\mathrm{d}x=-3-2=-5$."
        },
        {
                    "id": 6217,
                    "type": "true_false",
                    "content": "Cho $b$ là số thực dương và khác $1$. Cho $A$ là điểm nằm trên trục tung và có tung độ bằng $a$ lớn hơn $1$. Gọi $d$ là đường thẳng đi qua $A$ và song song với trục hoành. Biết rằng đường thẳng $d$ cắt hai đồ thị hàm số $y=4^x$, $y=b^x$ lần lượt tại $M(x_1;y_1)$, $N(x_2;y_2)$ sao cho $AN=2AM$ (như hình vẽ).<br><img src='vlcma001-cau17.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Mỗi phát biểu sau đây là <b>đúng</b> hay <b>sai</b>?",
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
                    "explanation": "Vì $AN=|x_2|=-x_2$, $AM=|x_1|=x_1$. Do đó, $-x_2=2x_1\\Leftrightarrow x_2=-2x_1$.<br>Ta có: $a=y_2=b^{x_2}$.<br>Vì $b^{x_2}=a=4^{x_1}\\Leftrightarrow b^{-2x_1}=4^{x_1}\\Leftrightarrow b^{-2}=4\\Leftrightarrow b=\\dfrac{1}{2}$, nên $b\\notin\\left(0;\\dfrac{2}{5}\\right)$."
        },
        {
                    "id": 6218,
                    "type": "fill_blank",
                    "content": "Bánh xe của người đi xe đạp quay được $12$ vòng trong $5$ giây. Biết rằng đường kính bánh xe đạp là $680\\,\\mathrm{mm}$. Quãng đường mà người đi xe đã đi được trong $1$ phút là ________ mét. (Kết quả làm tròn tới hàng đơn vị)",
                    "correctAnswer": "308",
                    "explanation": "Trong $1$ giây bánh xe quay được $\\dfrac{12}{5}$ vòng.<br>Ta có: $1$ phút $=60$ giây. Trong $60$ giây, bánh xe quay được số vòng: $\\dfrac{12}{5}\\cdot 60=144$ (vòng).<br>Độ dài quãng đường người đó đi trong $1$ phút là: $144\\cdot 2\\pi\\cdot\\dfrac{680}{2}=97920\\pi\\ (\\mathrm{mm})\\approx 308\\ (\\mathrm{m})$."
        },
        {
                    "id": 6219,
                    "type": "fill_blank",
                    "content": "<i>Điền số nguyên thích hợp vào chỗ trống.</i><br>Mức cường độ âm $L$ được tính theo công thức $L=10\\cdot[\\log I-\\log I_0]$ (đơn vị là decibel, viết tắt là dB), trong đó $I$ là cường độ âm, tức là năng lượng truyền đi bởi sóng âm trong một đơn vị thời gian và qua một đơn vị diện tích bề mặt vuông góc với phương truyền sóng (đơn vị là $\\mathrm{W/m^2}$), $I_0=10^{-12}\\ \\mathrm{W/m^2}$ là cường độ của âm ở ngưỡng nghe. Hai cây đàn nhị giống nhau, cùng hòa tấu một bản nhạc. Tại một thời điểm mỗi cây đàn nhị phát ra âm thanh có mức cường độ âm là $51\\,\\mathrm{dB}$.<br>Tổng cộng mức cường độ âm do hai cây đàn nhị cùng phát ra tại thời điểm đó bằng ________ dB.<br><i>(Kết quả làm tròn đến hàng đơn vị).</i>",
                    "correctAnswer": "54",
                    "explanation": "Mức cường độ âm do một cây đàn nhị phát ra là $L=10[\\log I-\\log I_0]=51$.<br>Mức cường độ âm do hai cây đàn nhị phát ra là: $L=10[\\log(I+I)-\\log I_0]=10[\\log 2+\\log I-\\log I_0]=10\\log 2+10(\\log I-\\log I_0)\\approx 54\\ (\\mathrm{dB})$."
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
                    "explanation": "Ta có: $T(20)=20+17\\cdot(20-1)=343$.<br>Khi $x\\in(0;1]$ ta có $T(x)=20$.<br>Khi $x\\in(1;20]$ ta có $T(x)=20+17\\cdot(x-1)=17x+3$.<br>Khi $x\\in(20;+\\infty)$ có $T(x)=20+17\\cdot 19+14\\cdot(x-20)=14x+63$.<br>Vì $\\lim\\limits_{x\\to 20^-}T(x)=17\\cdot 20+3=343$, $\\lim\\limits_{x\\to 20^+}T(x)=14\\cdot 20+63=343$, suy ra $\\lim\\limits_{x\\to 20}T(x)=343=T(20)$. Vậy hàm số $T(x)$ liên tục tại $x_0=20$."
        },
        {
                    "id": 6221,
                    "type": "drag_drop",
                    "content": "Cho hàm số $y=\\dfrac{x-2}{2\\sqrt{2}x+1}$ có đồ thị $(C)$.<br><b>Kéo ô thích hợp thả vào vị trí tương ứng để hoàn thành các câu sau.</b><br>Biết tâm đối xứng của đồ thị hàm số $(C)$ thuộc đường tròn $x^2+y^2=R^2$. Giá trị của $R$ bằng [1].<br>Gọi $A,B$ lần lượt là giao điểm của đồ thị hàm số $(C)$ với trục $Ox$ và trục $Oy$. Diện tích tam giác $OAB$ bằng [2] đvdt.",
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
                    "explanation": "Tâm đối xứng của đồ thị hàm số $(C)$ là điểm $I\\left(\\dfrac{-1}{2\\sqrt{2}};\\dfrac{1}{2\\sqrt{2}}\\right)$. Thay tọa độ điểm $I$ vào phương trình đường tròn $x^2+y^2=R^2$ ta được $R^2=\\left(\\dfrac{-1}{2\\sqrt{2}}\\right)^2+\\left(\\dfrac{1}{2\\sqrt{2}}\\right)^2=\\dfrac{1}{4}\\Rightarrow R=\\dfrac{1}{2}$.<br>Gọi $A,B$ lần lượt là giao điểm của đồ thị hàm số $(C)$ với trục $Ox,Oy$. Ta tìm được $A(2;0)$ và $B(0;-2)$. Khi đó $OA=2$, $OB=2$, suy ra $S_{OAB}=2$ (đvdt)."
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
                    "explanation": "Vì $f(x)$ liên tục tại $x=1$ nên $2=4+m$ hay $m=-2$.<br>Ta có: $\\int_{-1}^{2}f(x)\\mathrm{d}x=\\int_{-1}^{1}f(x)\\mathrm{d}x+\\int_{1}^{2}f(x)\\mathrm{d}x=\\int_{-1}^{1}(4x-2)\\mathrm{d}x+\\int_{1}^{2}\\dfrac{x^3+1}{x^2}\\mathrm{d}x=-2$."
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
                    "explanation": "Vì $D=\\mathbb{R}\\setminus\\{2\\}$ và $\\lim_{x\\to2^+}f(x)=+\\infty$, $\\lim_{x\\to2^-}f(x)=-\\infty$ nên $(C)$ có một tiệm cận đứng là đường thẳng $x=2$.<br>Ta có: $f(x)=x-1+\\dfrac{1}{x-2}$. Suy ra $\\lim_{x\\to\\infty}[f(x)-(x-1)]=\\lim_{x\\to\\infty}\\dfrac{1}{x-2}=0$ nên $y=x-1$ là đường tiệm cận xiên của $(C)$.<br>Vì $I(2;1)$ là giao điểm hai đường tiệm cận của $(C)$, suy ra $I(2;1)$ là tâm đối xứng của $(C)$. Do đó $M'\\in(C)$, nghĩa là ta có $y_2=f(x_2)=\\dfrac{x_2^2-3x_2+3}{x_2-2}$."
        },
        {
                    "id": 6224,
                    "type": "multiple_choice",
                    "content": "Một công ty điện lực đang có kế hoạch xây dựng một đường dây điện cao áp đi qua khu vực gần một sân bay. Người ta mô phỏng địa hình xây dựng này lên một mặt phẳng toạ độ $Oxy$, đơn vị trên hai trục là kilômét. Đường dây điện cao áp được biểu diễn bởi đường thẳng $d$ có phương trình $3x-4y+k=0$, $k$ là tham số. Khu vực sân bay được xác định bởi đường tròn $(C)$ có phương trình $x^2+y^2-6x+2y-15=0$. Để đảm bảo an toàn cho các chuyến bay, đường dây điện không được chạm vào khu vực biên của sân bay. Điều kiện của $k$ để đảm bảo an toàn cho các chuyến bay là",
                    "options": [
                                "A. $k<-38$ hoặc $k>12$.",
                                "B. $-38<k<12$.",
                                "C. $k<-12$ hoặc $k>38$.",
                                "D. $-12<k<38$."
                    ],
                    "correctAnswer": "A",
                    "explanation": "Đường tròn $(C):x^2+y^2-6x+2y-15=0$ có tâm $I(3;-1)$, $R=5$.<br>Để đảm bảo an toàn cho các chuyến bay thì đường thẳng $d$ và đường tròn $(C)$ không có điểm chung. Khi đó: $d(I;d)>R\\Leftrightarrow\\dfrac{|3\\cdot3-4\\cdot(-1)+k|}{\\sqrt{3^2+(-4)^2}}>5\\Leftrightarrow|13+k|>25\\Leftrightarrow\\begin{cases}13+k>25\\\\13+k<-25\\end{cases}\\Leftrightarrow\\begin{cases}k>12\\\\k<-38\\end{cases}$."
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
                    "explanation": "Dựng hình hộp $ABCD.A'B'C'D'$. Ta có $BC'\\parallel AD'$ và $A'B'C'D'$ là hình thoi.<br>Gọi $A'B'=x\\Rightarrow B'D'=x\\sqrt{3}$ (vì $A'B'C'$ là tam giác đều).<br>Vì $BC'\\parallel AD'$ và $AB'\\perp BC'\\Rightarrow AB'\\perp AD'$ và $AB'^2=AA'^2+A'B'^2=x^2+4a^2$.<br>Vì $\\triangle AA'D'=\\triangle AA'B'\\Rightarrow AB'=AD'=\\sqrt{x^2+4a^2}$.<br>Ta có: $B'D'^2=AB'^2+AD'^2=2x^2+8a^2=3x^2\\Leftrightarrow x^2=8a^2\\Leftrightarrow x=2a\\sqrt{2}$.<br>Khi đó, $S_{\\triangle ABC}=\\dfrac{(2a\\sqrt{2})^2\\sqrt{3}}{4}=2a^2\\sqrt{3}\\Rightarrow V_{ABC.A'B'C'}=2a^2\\sqrt{3}\\cdot2a=4a^3\\sqrt{3}$."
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
                    "explanation": "Vì tung độ của hai điểm $A,B$ lần lượt bằng $3$ và $1$ đều dương nên $A,B$ nằm cùng phía đối với mặt phẳng $(Oxz)$.<br>Điểm $C(-1;-1;-7)$ là điểm đối xứng của $B$ qua mặt phẳng $(Oxz)$.<br>Ta có: $T=MA+MB=MA+MC\\ge AC=\\sqrt{9+16+144}=13$. Dấu bằng xảy ra khi $M$ là giao điểm của $AC$ với mặt phẳng $(Oxz)$. Vậy giá trị nhỏ nhất của biểu thức $T=MA+MB$ bằng $13$."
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
                    "explanation": "Ta có: $n(\\Omega)=14$, $n(A)=6\\Rightarrow P(A)=\\dfrac{6}{14}=\\dfrac{3}{7}$.<br>Bạn Thảo lấy được viên bi màu đen và không trả lại vào hộp nên số viên bi còn lại trong hộp là $8$ viên bi màu xanh và $5$ viên bi màu đen. Do đó xác suất để bạn Hanh lấy được viên bi màu xanh là $\\dfrac{8}{13}$. Vậy $P(B\\mid A)=\\dfrac{8}{13}$.<br>Ta có $C=AB$. Áp dụng công thức nhân xác suất, ta có: $P(C)=P(AB)=P(A)\\cdot P(B\\mid A)=\\dfrac{3}{7}\\cdot\\dfrac{8}{13}=\\dfrac{24}{91}$."
        },
        {
                    "id": 6228,
                    "type": "drag_drop",
                    "content": "Trong lĩnh vực kiến trúc, việc tính toán số giờ có ánh sáng mặt trời trong một ngày vô cùng quan trọng, giúp các kiến trúc sư thiết kế các tòa nhà một cách khoa học, hiệu quả, tận dụng tối đa lợi ích của ánh sáng tự nhiên, giảm thiểu nhu cầu sử dụng điện cho chiếu sáng và hạn chế được tác động tiêu cực đến môi trường. Năm 2018 tại thành phố Bình Yên, các kiến trúc sư đã tìm ra được hàm số lượng giác $y=f(x)=3\\sin\\left[\\dfrac{\\pi}{180}(t-60)\\right]+15$ với $t\\in\\mathbb{R}$, $0<t\\le365$ ($t$ là số ngày tính từ ngày 1 tháng 1) để mô tả sự biến thiên của số giờ có ánh sáng mặt trời theo thời gian.<br><b>Kéo ô thích hợp thả vào vị trí tương ứng để hoàn thành các câu sau:</b><br>Chu kì của hàm số $f(x)$ là [1].<br>Thành phố Bình Yên có ánh sáng mặt trời nhiều giờ nhất vào ngày thứ [2] của năm 2018.<br>Thành phố Bình Yên có ánh sáng mặt trời đúng 15 giờ lần đầu tiên vào ngày thứ [3] của năm 2018.",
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
                    "explanation": "Chu kì của hàm số lượng giác trên là $T=\\dfrac{2\\pi}{\\dfrac{\\pi}{180}}=360$.<br>Hàm số lượng giác $y=3\\sin\\left[\\dfrac{\\pi}{180}(t-60)\\right]+15$ đạt giá trị lớn nhất khi $\\sin\\left[\\dfrac{\\pi}{180}(t-60)\\right]=1\\Leftrightarrow\\dfrac{\\pi}{180}(t-60)=\\dfrac{\\pi}{2}+k2\\pi\\Leftrightarrow t=360k+150$. Mà $0<t\\le365$ nên $k=0$, khi đó $t=150$.<br>Giải phương trình lượng giác $3\\sin\\left[\\dfrac{\\pi}{180}(t-60)\\right]+15=15\\Leftrightarrow\\sin\\left[\\dfrac{\\pi}{180}(t-60)\\right]=0\\Leftrightarrow\\dfrac{\\pi}{180}(t-60)=k\\pi\\Leftrightarrow t=180k+60$. Mà $0<t\\le365$ nên lần đầu tiên ứng với $k=0$, khi đó $t=60$."
        },
        {
                    "id": 6229,
                    "type": "fill_blank",
                    "content": "<i>Điền số nguyên dương thích hợp vào mỗi chỗ trống:</i><br>Một xưởng in có $10$ máy in và trung bình mỗi máy in của xưởng in được $3\\,600$ tờ quảng cáo trong một giờ. Biết rằng chi phí hao mòn cho mỗi lần khởi động một máy là $50$ nghìn đồng (mỗi máy in chỉ khởi động một lần cho đến khi hoàn thành đơn hàng) và chi phí để $x$ máy in hoạt động trong một giờ là $60x+100$ nghìn đồng.<br>Với đơn đặt hàng in $45\\,000$ tờ quảng cáo, để chi phí xưởng bỏ ra là thấp nhất thì số lượng máy in xưởng nên sử dụng là ________ máy và chi phí xưởng phải bỏ ra là ________ nghìn đồng.",
                    "correctAnswer": "5; 1250",
                    "explanation": "Gọi $x$ là số máy in xưởng nên sử dụng cho đơn đặt hàng in $45\\,000$ tờ quảng cáo ($x\\in\\mathbb{N}$, $0<x\\le10$).<br>Tổng chi phí xưởng phải bỏ ra khi sử dụng $x$ máy in cho đơn hàng này là $f(x)=50x+\\dfrac{45000}{3600x}(60x+100)=50x+\\dfrac{1250}{x}+750$.<br>Ta có $f'(x)=50-\\dfrac{1250}{x^2}=0\\Leftrightarrow x=5$ hoặc $x=-5<0$ (loại).<br>Lập bảng biến thiên của hàm số $f(x)$ trên nửa khoảng $(0;10]$, ta thấy hàm số đạt giá trị nhỏ nhất tại $x=5$ và giá trị nhỏ nhất của hàm số khi đó là $f(5)=1\\,250$."
        },
        {
                    "id": 6230,
                    "type": "fill_blank",
                    "content": "<i>Điền số nguyên thích hợp vào mỗi chỗ trống.</i><br>Cho hai hàm số $f(x)=\\dfrac{4^x}{4^x+2}$ và $g(x)=e^x-ex$.<br>a) Giá trị nhỏ nhất của hàm số $g(x)$ trên $\\mathbb{R}$ bằng ________.<br>b) Gọi $a,b$ là các số thực thoả mãn $e^{a+b}\\le e(a+b)$. Khi đó, giá trị của biểu thức $2025f(a+b)$ bằng ________.",
                    "correctAnswer": "0; 1350",
                    "explanation": "Xét hàm số $g(x)=e^x-ex$ trên $\\mathbb{R}$. Ta có $g'(x)=e^x-e=0\\Leftrightarrow x=1$.<br>Từ bảng biến thiên của hàm số $g(x)$, ta thấy $g(x)\\ge g(1)=0$, $\\forall x\\in\\mathbb{R}$. Do đó $e^x\\ge ex$, $\\forall x\\in\\mathbb{R}$.<br>Bất đẳng thức $e^{a+b}\\le e(a+b)$ xảy ra khi và chỉ khi $a+b=1$.<br>Khi đó, $2025f(a+b)=2025f(1)=1\\,350$."
        },
        {
                    "id": 6231,
                    "type": "fill_blank",
                    "content": "Điền số nguyên thích hợp vào chỗ trống.<br>Cho $(2\\sin a-3\\sin b)^2=1$ và $(2\\cos a+3\\cos b)^2=5$. Biết rằng $\\cos(a+b)=-\\dfrac{m}{n}$ trong đó $\\dfrac{m}{n}$ là phân số tối giản và $m,\\ n$ là các số nguyên. Giá trị của biểu thức $n^2-m^2$ bằng ________.",
                    "correctAnswer": "95",
                    "explanation": "$(2\\sin a-3\\sin b)^2=1 \\Leftrightarrow 4\\sin^2 a+9\\sin^2 b-12\\sin a\\sin b=1$ (1).<br>$(2\\cos a+3\\cos b)^2=5 \\Leftrightarrow 4\\cos^2 a+9\\cos^2 b+12\\cos a\\cos b=5$ (2).<br>Cộng vế tương ứng (1) và (2) suy ra $4(\\sin^2 a+\\cos^2 a)+9(\\sin^2 b+\\cos^2 b)+12(\\cos a\\cos b-\\sin a\\sin b)=6$, tức là $4+9+12\\cos(a+b)=6$.<br>Do đó $\\cos(a+b)=-\\dfrac{7}{12}$, nên $m=7,\\ n=12$ và $n^2-m^2=95$."
        },
        {
                    "id": 6232,
                    "type": "fill_blank",
                    "content": "Điền số tự nhiên thích hợp vào chỗ trống:<br>Gọi $S$ là tập hợp tất cả các số nguyên tố có ba chữ số, có dạng $\\overline{abc}$ thỏa mãn các chữ số $a,\\ b,\\ c$ theo thứ tự lập thành một cấp số nhân. Tổng các phần tử của $S$ bằng ________.",
                    "correctAnswer": "560",
                    "explanation": "Với $q$ là công bội của cấp số nhân, ta có $b=aq,\\ c=aq^2$ là các số tự nhiên nhỏ hơn $10$ và $c$ là số lẻ (do số nguyên tố có ba chữ số phải là số lẻ).<br>Nếu $q=1$ thì $a=b=c$ và $\\overline{abc}$ chia hết cho $3$, nên nó không là số nguyên tố. Do đó $q\\ne 1$. Từ những điều kiện trên ta có $\\overline{abc}\\in\\{139;\\ 931;\\ 421\\}$. Vì $931$ chia hết cho $19$ nên nó không phải là số nguyên tố.<br>Vậy $S=\\{139;\\ 421\\}$ và tổng các phần tử của $S$ là $560$."
        },
        {
                    "id": 6233,
                    "type": "true_false",
                    "content": "Trong không gian tọa độ $Oxyz$, cho điểm $K(0;0;-2)$ và mặt cầu $(S)$ có phương trình là $(x-2)^2+(y-2)^2+(z+1)^2=100$. Cho hai điểm $A,B$ thay đổi trên mặt cầu $(S)$ nhưng luôn thoả mãn điều kiện $AB=16$.<br><i>Xét tính đúng sai của các khẳng định sau:</i>",
                    "options": [],
                    "propositions": [
                                "1) $KA^2-KB^2=2\\overrightarrow{KI}\\cdot\\overrightarrow{BA}$ với $I$ là tâm mặt cầu $(S)$.",
                                "2) Giá trị nhỏ nhất của biểu thức $KA^2-KB^2$ là $-96$."
                    ],
                    "correctAnswer": {
                                "0": "true",
                                "1": "true"
                    },
                    "explanation": "1) Đúng vì mặt cầu $(S)$ có tâm $I(2;2;-1)$. Ta có $KA^2-KB^2=(\\overrightarrow{KA})^2-(\\overrightarrow{KB})^2=(\\overrightarrow{KI}+\\overrightarrow{IA})^2-(\\overrightarrow{KI}+\\overrightarrow{IB})^2=2\\overrightarrow{KI}\\cdot(\\overrightarrow{IA}-\\overrightarrow{IB})=2\\overrightarrow{KI}\\cdot\\overrightarrow{BA}=2\\cdot KI\\cdot BA\\cdot\\cos\\varphi$, với $\\varphi=(\\overrightarrow{KI},\\overrightarrow{BA})$.<br>2) Đúng vì biểu thức $KA^2-KB^2$ đạt giá trị nhỏ nhất khi $\\varphi=180^\\circ$. Vậy $\\min(KA^2-KB^2)=2\\cdot3\\cdot16\\cdot\\cos180^\\circ=-96$."
        },
        {
                    "id": 6234,
                    "type": "fill_blank",
                    "content": "Điền số tự nhiên thích hợp vào chỗ trống.<br>Một khách sạn ở Hà Nội đang cần thiết kế một tấm kính nghệ thuật để trang trí cho sảnh chính. Họ muốn lắp đặt tấm kính này trên một bức tường hình chữ nhật có chiều rộng $18$ mét và chiều cao $9$ mét. Phần thiết kế chính là một tấm kính mờ (phần tô đậm trong hình) được đặt ở giữa bức tường, với phần đáy rộng $6$ mét và phần trên là một phần của đường parabol có đỉnh $I$ là trung điểm của cạnh $AB$ và đi qua hai điểm $C,D$.<br><img src='vlcma001-cau34.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Kinh phí làm tấm kính này là $1,5$ (triệu đồng/$\\text{m}^2$). Số tiền khách sạn cần phải trả để làm tấm kính nghệ thuật trên là ________ (triệu đồng).",
                    "correctAnswer": "78",
                    "explanation": "Gọi $O$ là trung điểm cạnh $MN$ và trùng với gốc tọa độ, suy ra $M(-3;0),\\ N(3;0)$.<br>Phương trình parabol đỉnh $I(0;9)$ và đi qua hai điểm $D(-9;0),\\ C(9;0)$ là $(P):y=-\\dfrac{1}{9}x^2+9$.<br>Diện tích giới hạn bởi $(P):y=-\\dfrac{1}{9}x^2+9$; $y=0$; $x=-3$; $x=3$ là $S=\\int_{-3}^{3}\\left|-\\dfrac{1}{9}x^2+9\\right|dx=52\\ (\\text{m}^2)$.<br>Vậy kinh phí để làm tấm kính đó là $52\\cdot1,5=78$ (triệu đồng)."
        },
        {
                    "id": 6235,
                    "type": "fill_blank",
                    "content": "Điền số thập phân thích hợp vào chỗ trống, dùng dấu phẩy phân cách giữa phần nguyên và phần thập phân.<br>Một chiếc đèn có mặt cắt ngang là một phần của một parabol có đỉnh $O$ và tiêu điểm $S$ như hình dưới đây. Biết $AB=30$ cm và chiều sâu $h=20$ cm ($h$ bằng khoảng cách từ đỉnh đèn $O$ đến $AB$). Bóng đèn nằm ở tiêu điểm $S$. Khoảng cách từ vị trí đặt bóng đèn đến đỉnh đèn bằng ________ cm. (<i>Kết quả làm tròn đến hàng phần mười</i>)<br><img src='vlcma001-cau35.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>",
                    "correctAnswer": "2,8",
                    "explanation": "Gắn hình parabol vào hệ trục tọa độ $Oxy$ sao cho $O$ là gốc, trục $Ox$ qua $S$, trục $Oy$ vuông góc với $Ox$ sao cho $A$ có tung độ dương; dựa vào giả thiết bài toán ta có tọa độ điểm $A(20;15)$.<br>Parabol $(P):y^2=2px$ (với $p>0$) đi qua điểm $A$ nên $15^2=2p\\cdot20 \\Leftrightarrow p=\\dfrac{45}{8}$ (thỏa mãn điều kiện).<br>Tọa độ tiêu điểm $S\\left(\\dfrac{45}{16};0\\right)$. Khoảng cách từ vị trí đặt bóng đèn $S$ đến đỉnh đèn $O$ là $\\dfrac{45}{16}\\approx2,8$ (cm)."
        },
        {
                    "id": 6236,
                    "type": "true_false",
                    "content": "Cho lăng trụ $ABC.A'B'C'$ có đáy $ABC$ là tam giác vuông tại $B$, $AB=2$ cm, $BC=6$ cm. Hình chiếu vuông góc của điểm $A'$ trên mặt phẳng $(ABC)$ là điểm $H$ thuộc đoạn $AC$ sao cho $AH=\\dfrac{1}{3}AC$. Mặt phẳng $(ABB'A')$ tạo với đáy một góc $45^\\circ$.<br><i>Xét tính đúng sai cho các khẳng định sau:</i>",
                    "options": [],
                    "propositions": [
                                "1) Chiều cao của lăng trụ $ABC.A'B'C'$ bằng $2$ cm.",
                                "2) Khoảng cách từ điểm $C$ đến mặt phẳng $(ABB'A')$ bằng $6$ cm.",
                                "3) Thể tích khối tứ diện $ACC'B'$ bằng $4\\text{cm}^3$."
                    ],
                    "correctAnswer": {
                                "0": "true",
                                "1": "false",
                                "2": "true"
                    },
                    "explanation": "1) Đúng vì kẻ $HE$ vuông góc với $AB$ thì góc giữa mặt phẳng $(ABB'A')$ và đáy là $\\widehat{A'EH}=45^\\circ$. Và $HE=\\dfrac{BC}{3}=2$ cm. Do đó $A'H=HE\\cdot\\tan45^\\circ=2$ cm, tức chiều cao của lăng trụ bằng $2$ cm.<br>2) Sai vì $d(C,(ABB'A'))=3d(H,(ABB'A'))=3\\sqrt{2}$ cm $\\ne 6$ cm (không phải $CB=6$ cm).<br>3) Đúng vì $V_{ACC'B'}=\\dfrac{1}{3}V_{ABC.A'B'C'}=\\dfrac{1}{3}\\cdot\\left(\\dfrac{1}{2}\\cdot2\\cdot6\\right)\\cdot2=4\\text{cm}^3$."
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
                    "explanation": "Gọi $A$ là biến cố: “Minh giành chiến thắng”. Ta xét các trường hợp sau của $A$.<br>Trường hợp 1: Vòng thi đến câu thứ $3$, Minh trả lời đúng cả $3$ câu. Xác suất thắng trong trường hợp này là $P_1=0,4^3=0,064$.<br>Trường hợp 2: Vòng thi đến câu thứ $4$, Minh không trả lời được một trong $3$ câu số $1,2,3$ và trả lời được câu thứ $4$. Xác suất thắng trong trường hợp này là $P_2=C_3^1\\cdot0,4^3\\cdot0,6=0,1152$.<br>Trường hợp 3: Vòng thi đến câu thứ $5$, Minh không trả lời được $2$ câu và trả lời được câu thứ $5$. Xác suất thắng trong trường hợp này là $P_3=C_4^2\\cdot0,4^3\\cdot0,6^2=0,13824$.<br>Vậy xác suất để Minh thắng chung cuộc là $P(A)=0,064+0,1152+0,13824=0,31744$."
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
                    "explanation": "Điều kiện xác định: $\\begin{cases}x+8>0\\\\\\log_3(x+8)\\ne0\\\\7^x-1\\ne0\\end{cases} \\Leftrightarrow \\begin{cases}x>-8\\\\x\\ne-7\\\\x\\ne0\\end{cases}$, suy ra $D=(-8;-7)\\cup(-7;0)\\cup(0;+\\infty)$.<br>Phương trình đã cho tương đương với $a=\\dfrac{1}{\\log_3(x+8)}+\\dfrac{1}{7^x-1}-x$ (*). Xét hàm số $f(x)=\\dfrac{1}{\\log_3(x+8)}+\\dfrac{1}{7^x-1}-x$. Ta có $f'(x)=\\dfrac{-1}{(x+8)\\ln3\\cdot\\log_3^2(x+8)}-\\dfrac{7^x\\ln7}{(7^x-1)^2}-1<0$ với mọi $x\\in D$, nên $f$ nghịch biến trên từng khoảng xác định.<br>Trên $(-8;-7)$, $f$ giảm từ $\\lim_{x\\to(-8)^+}f(x)\\approx6,9999998$ xuống $-\\infty$; trên mỗi khoảng $(-7;0)$ và $(0;+\\infty)$, $f$ giảm từ $+\\infty$ xuống $-\\infty$. Do đó phương trình (*) có hai nghiệm phân biệt khi $a\\ge\\lim_{x\\to(-8)^+}f(x)\\approx6,9999998$.<br>Mà $a\\in\\mathbb{Z}$ và $a\\in(-2025;2025)$ nên $a\\in\\{7;8;9;10;11;\\ldots;2023;2024\\}$. Vậy có $2018$ giá trị của $a$ thỏa mãn bài toán."
        },
        {
                    "id": 6239,
                    "type": "fill_blank",
                    "content": "Điền số thập phân thích hợp vào chỗ trống, dùng dấu phẩy ngăn cách giữa phần nguyên và phần thập phân.<br>Trong một nghiên cứu về sinh đôi tại một bệnh viện lớn, các nhà khoa học ghi nhận hai dạng sinh đôi: sinh đôi cùng trứng có xác suất $100\\%$ cùng giới tính và sinh đôi khác trứng có xác suất $50\\%$ cùng giới tính. Thống kê cho thấy trong tất cả các cặp sinh đôi có $36\\%$ là cặp sinh đôi một trai một gái. Chọn ngẫu nhiên một cặp sinh đôi và thấy rằng họ cùng giới tính. Xác suất để cặp sinh đôi cùng trứng là ________.",
                    "correctAnswer": "0,4375",
                    "explanation": "Kí hiệu $B_1$: “Cặp sinh đôi là cùng trứng”; $B_2$: “Cặp sinh đôi là khác trứng”; $A$: “Cặp sinh đôi cùng giới tính”.<br>Theo giả thiết $P(A)=1-0,36=0,64$. Ta có $P(A|B_1)=1,\\ P(A|B_2)=\\dfrac{1}{2}$. Đặt $P(B_1)=x,\\ P(B_2)=1-x$.<br>Theo công thức xác suất toàn phần ta có $P(A)=P(B_1)P(A|B_1)+P(B_2)P(A|B_2) \\Leftrightarrow 0,64=x+\\dfrac{1-x}{2} \\Rightarrow x=0,28$.<br>Theo công thức Bayes, ta có $P(B_1|A)=\\dfrac{P(B_1)P(A|B_1)}{P(A)}=\\dfrac{0,28}{0,64}=0,4375$."
        },
        {
                    "id": 6240,
                    "type": "multiple_choice",
                    "content": "Một hình sao đơn $n$ cánh được vẽ thành công theo cách sau đây:<br>• Chia đường tròn thành $n$ phần bằng nhau bởi các điểm đánh số liên tiếp $A_1,A_2,\\ldots,A_n$.<br>• Nối liên tiếp theo chiều kim đồng hồ, bắt đầu từ $A_1$, mỗi lần đi tiếp đúng $k$ cung ($k>1$) cho đến khi nào gặp lại được $A_1$ (chẳng hạn với $k=2$ thì ta nối $A_1A_3,A_3A_5,A_5A_7,\\ldots$ và cứ tiếp tục như vậy) mà tất cả các điểm chia $A_1,A_2,\\ldots,A_n$ đều đã được đi qua.<br>Chẳng hạn, ở hình dưới (từ trái sang phải) là ba trường hợp:<br>$n=5,k=2$, hình sao đơn $5$ cánh được vẽ thành công;<br>$n=8,k=3$, hình sao đơn $8$ cánh được vẽ thành công;<br>nhưng $n=8,k=2$ thì không có hình sao $8$ cánh được vẽ thành công vì lúc quay lại được $A_1$, vẫn còn các đỉnh $A_2,A_4,A_6,A_8$ chưa được nối.<br><img src='vlcma001-cau40.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Nếu dùng các đỉnh của một đa giác đều $20$ cạnh cho trước nội tiếp một đường tròn thì có tất cả bao nhiêu hình sao đơn $20$ cánh được vẽ thành công?<br>(<i>Hai hình sao đơn được vẽ theo các cách khác nhau nhưng ra cùng một hình dạng thì chỉ được tính một lần</i>).",
                    "options": [
                                "A. $3$.",
                                "B. $7$.",
                                "C. $5$.",
                                "D. $6$."
                    ],
                    "correctAnswer": "A",
                    "explanation": "Đáp án $3$ là số những giá trị $k$ không vượt quá $\\left\\lfloor\\dfrac{n}{2}\\right\\rfloor=10$ mà $(k,n)=1$ (với $k>1$). Ta vẽ thành công $3$ hình sao với những giá trị $k$ thuộc tập hợp $\\{3;\\ 7;\\ 9\\}$."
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
    thpt_hn_01: [
        {
            id: 1501,
            type: "multiple_choice",
            content: "Phần I - Câu 1. Kết quả kiểm tra Toán của 40 học sinh lớp 12A được cho bởi bảng sau:<br><table class='mx-auto my-4 border-collapse text-center'><tr><th class='border px-3 py-2'>Khoảng điểm</th><th class='border px-3 py-2'>[0; 2)</th><th class='border px-3 py-2'>[2; 4)</th><th class='border px-3 py-2'>[4; 6)</th><th class='border px-3 py-2'>[6; 8)</th><th class='border px-3 py-2'>[8; 10]</th></tr><tr><td class='border px-3 py-2'>Số học sinh</td><td class='border px-3 py-2'>0</td><td class='border px-3 py-2'>8</td><td class='border px-3 py-2'>15</td><td class='border px-3 py-2'>10</td><td class='border px-3 py-2'>7</td></tr></table>Mốt của mẫu số liệu ghép nhóm trên thuộc khoảng điểm nào sau đây?",
            options: ["A. $[2; 4)$.", "B. $[6; 8)$.", "C. $[4; 6)$.", "D. $[8; 10)$."],
            correctAnswer: "C",
        },
        {
            id: 1502,
            type: "multiple_choice",
            content: "Phần I - Câu 2. Cho hàm số $y = f(x)$ liên tục và không âm trên đoạn $[0; 2]$. Thể tích khối tròn xoay sinh ra khi quay quanh trục $Ox$ hình phẳng giới hạn bởi đồ thị hàm số $y = f(x)$, trục hoành và hai đường thẳng $x = 0, x = 2$ là",
            options: ["A. $\\displaystyle\\int_0^2 \\left[f(x)\\right]^2 dx$.", "B. $\\pi\\displaystyle\\int_0^2 \\left[f(x)\\right]^2 dx$.", "C. $\\pi\\displaystyle\\int_0^2 f(x)\\,dx$.", "D. $\\displaystyle\\int_0^2 f(x)\\,dx$."],
            correctAnswer: "B",
        },
        {
            id: 1503,
            type: "multiple_choice",
            content: "Phần I - Câu 3. Tập nghiệm của bất phương trình $\\log_2(x - 1) \\le 3$ là",
            options: ["A. $[1; 9]$.", "B. $(1; 9]$.", "C. $(-\\infty; 9]$.", "D. $(1; 9)$."],
            correctAnswer: "B",
        },
        {
            id: 1504,
            type: "multiple_choice",
            content: "Phần I - Câu 4. Cho hàm số $y = f(x)$ có đạo hàm trên $\\mathbb{R}$ và có bảng xét dấu của $f'(x)$ như sau:<br><table class='mx-auto my-4 border-collapse text-center'><tr><th class='border px-3 py-2'>$x$</th><td class='border px-3 py-2'>$-\\infty$</td><td class='border px-3 py-2'>$-3$</td><td class='border px-3 py-2'>$1$</td><td class='border px-3 py-2'>$2$</td><td class='border px-3 py-2'>$+\\infty$</td></tr><tr><th class='border px-3 py-2'>$f'(x)$</th><td class='border px-3 py-2'>$-$</td><td class='border px-3 py-2'>$0$</td><td class='border px-3 py-2'>$+$ $0$ $+$</td><td class='border px-3 py-2'>$0$</td><td class='border px-3 py-2'>$-$</td></tr></table>Số điểm cực trị của hàm số $y = f(x)$ là",
            options: ["A. 2.", "B. 1.", "C. 3.", "D. 0."],
            correctAnswer: "A",
        },
        {
            id: 1505,
            type: "multiple_choice",
            content: "Phần I - Câu 5. Trong không gian với hệ trục tọa độ $Oxyz$, cho mặt phẳng $(P): x - 2y + 2z - 1 = 0$. Một vectơ pháp tuyến của mặt phẳng $(P)$ có tọa độ là",
            options: ["A. $(1; -2; 2)$.", "B. $(-1; -2; 2)$.", "C. $(1; 2; 2)$.", "D. $(-1; 1; 2)$."],
            correctAnswer: "A",
        },
        {
            id: 1506,
            type: "multiple_choice",
            content: "Phần I - Câu 6. Cho cấp số nhân $(u_n)$ có số hạng đầu tiên $u_1 = 3$ và công bội $q = -2$. Số hạng thứ tư của cấp số nhân đã cho là",
            options: ["A. $u_4 = -48$.", "B. $u_4 = -24$.", "C. $u_4 = -4$.", "D. $u_4 = 48$."],
            correctAnswer: "B",
        },
        {
            id: 1507,
            type: "multiple_choice",
            content: "Phần I - Câu 7. Cho hình hộp $ABCD.A'B'C'D'$ (tham khảo hình vẽ). Khi đó, tổng $\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{DD'}$ bằng<br><img src='file/hn-cau-07.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'>",
            options: ["A. $\\overrightarrow{AD'}$.", "B. $\\overrightarrow{C'A}$.", "C. $\\overrightarrow{AC'}$.", "D. $\\overrightarrow{D'A}$."],
            correctAnswer: "C",
        },
        {
            id: 1508,
            type: "multiple_choice",
            content: "Phần I - Câu 8. Họ nguyên hàm của hàm số $f(x) = x^7$ là",
            options: ["A. $\\dfrac{x^8}{8} + C$.", "B. $7x^6 + C$.", "C. $8x^8 + C$.", "D. $\\dfrac{x^7}{7} + C$."],
            correctAnswer: "A",
        },
        {
            id: 1509,
            type: "multiple_choice",
            content: "Phần I - Câu 9. Cho hình chóp $O.ABC$ có $OA, OB, OC$ đôi một vuông góc với nhau và $OA = a, OB = b, OC = c$. Thể tích của khối chóp $O.ABC$ bằng",
            options: ["A. $abc$.", "B. $\\dfrac{abc}{3}$.", "C. $\\dfrac{abc}{2}$.", "D. $\\dfrac{abc}{6}$."],
            correctAnswer: "D",
        },
        {
            id: 1510,
            type: "multiple_choice",
            content: "Phần I - Câu 10. Tập xác định của hàm số $y = \\tan x$ là",
            options: ["A. $\\mathbb{R} \\setminus \\left\\{\\dfrac{\\pi}{2} + k2\\pi \\mid k \\in \\mathbb{Z}\\right\\}$.", "B. $\\mathbb{R} \\setminus \\{k\\pi \\mid k \\in \\mathbb{Z}\\}$.", "C. $\\mathbb{R} \\setminus \\{k2\\pi \\mid k \\in \\mathbb{Z}\\}$.", "D. $\\mathbb{R} \\setminus \\left\\{\\dfrac{\\pi}{2} + k\\pi \\mid k \\in \\mathbb{Z}\\right\\}$."],
            correctAnswer: "D",
        },
        {
            id: 1511,
            type: "multiple_choice",
            content: "Phần I - Câu 11. Trong không gian với hệ trục tọa độ $Oxyz$, cho vectơ $\\vec{u} = 3\\vec{i} - 2\\vec{j} + \\vec{k}$. Tọa độ của vectơ $\\vec{u}$ là",
            options: ["A. $(1; 3; -2)$.", "B. $(3; 1; -2)$.", "C. $(3; -2; 1)$.", "D. $(-2; 3; 1)$."],
            correctAnswer: "C",
        },
        {
            id: 1512,
            type: "multiple_choice",
            content: "Phần I - Câu 12. Cho hàm số $y = f(x)$ có đồ thị như hình vẽ. Tổng của giá trị lớn nhất và giá trị nhỏ nhất của hàm số đã cho trên đoạn $[-2; 2]$ bằng<br><img src='file/hn-cau-12.png' class='mt-4 mb-4 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'>",
            options: ["A. 0.", "B. $-1$.", "C. $-5$.", "D. $-6$."],
            correctAnswer: "D",
        },
        {
            id: 1513,
            type: "true_false",
            content: "Phần II - Câu 1. Một người đang điều khiển ô tô chạy trên đường cao tốc. Khi cách trạm thu phí 1000 m, tốc độ của ô tô là 90 km/h. Sau đó 20 giây, người điều khiển ô tô bắt đầu giảm tốc với tốc độ $v(t) = at + b$ (m/s), trong đó $t$ là thời gian tính bằng giây kể từ khi bắt đầu giảm tốc và $v(t) > 0$ với mọi $t \\in [0; 30]$. Sau 30 giây kể từ khi bắt đầu giảm tốc, ô tô đến trạm thu phí.",
            propositions: [
                "a) Quãng đường từ vị trí ô tô bắt đầu giảm tốc đến trạm thu phí là 500 m.",
                "b) Giá trị của $b$ là 90.",
                "c) Giá trị của $a$ là $-\\dfrac{5}{9}$.",
                "d) Tốc độ tối đa cho phép của phương tiện khi qua trạm thu phí là 30 km/h. Người điều khiển ô tô đó đã tuân thủ đúng tốc độ quy định khi đi qua trạm thu phí.",
            ],
            correctAnswer: { 0: "true", 1: "false", 2: "true", 3: "true" },
        },
        {
            id: 1514,
            type: "true_false",
            content: "Phần II - Câu 2. Cho hàm số $y = \\dfrac{ax^2 + bx + c}{x + d}$ ($a \\ne 0$) có đồ thị là đường cong $(C)$. Các đường thẳng $d_1, d_2$ lần lượt là tiệm cận đứng và tiệm cận xiên của đường cong $(C)$ như hình vẽ.<br><img src='file/hn-p2-cau-02.png' class='mt-4 mb-4 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'>",
            propositions: [
                "a) Đồ thị $(C)$ đi qua điểm có tọa độ là $(0; 2)$.",
                "b) Đồ thị $(C)$ có tiệm cận đứng là đường thẳng $x = -1$.",
                "c) Đồ thị $(C)$ có tiệm cận xiên là đường thẳng $y = x$.",
                "d) Giá trị của tổng $a + b + c + d$ là một số âm.",
            ],
            correctAnswer: { 0: "false", 1: "true", 2: "true", 3: "true" },
        },
        {
            id: 1515,
            type: "true_false",
            content: "Phần II - Câu 3. Cho hình hộp chữ nhật $ABCD.A'B'C'D'$ có $AB = 4, AD = 3$ và $AA' = 12$. Chọn hệ trục tọa độ $Oxyz$ với gốc $O$ trùng với điểm $A'$; các tia $A'B', A'D', A'A$ lần lượt trùng với các tia $Ox, Oy, Oz$ (tham khảo hình vẽ). Gọi $M$ là trung điểm của đoạn thẳng $AB$.<br><img src='file/hn-p2-cau-03.png' class='mt-4 mb-4 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'>",
            propositions: [
                "a) Tọa độ của điểm $D$ là $(0; 3; 12)$.",
                "b) Tọa độ của vectơ $\\overrightarrow{MD}$ là $(2; -3; 0)$.",
                "c) Một vectơ pháp tuyến của mặt phẳng $(MDC')$ có tọa độ là $(3; 2; 1)$.",
                "d) Khoảng cách từ điểm $A'$ đến mặt phẳng $(MDC')$ lớn hơn 5.",
            ],
            correctAnswer: { 0: "true", 1: "false", 2: "true", 3: "false" },
        },
        {
            id: 1516,
            type: "true_false",
            content: "Phần II - Câu 4. Trong vòng chung kết của cuộc thi ĐƯỜNG ĐẾN VINH QUANG có 4 thí sinh An, Bình, Toàn và Phương tham gia thi đấu. Sau khi An, Bình và Toàn hoàn thành phần thi cuối của mình, điểm số của ba bạn đạt được lần lượt là 180 điểm, 200 điểm và 170 điểm. Bạn Phương là thí sinh cuối cùng bước vào phần thi cuối với điểm số hiện có là 190 điểm.<br>Tại phần thi cuối, mỗi thí sinh phải trả lời 3 câu hỏi thuộc ba lĩnh vực: Tự nhiên, Xã hội và Tiếng Anh. Mỗi câu trả lời đúng được 20 điểm, trả lời sai hoặc không trả lời bị trừ 10 điểm. Thí sinh có quyền sử dụng “Ngôi sao hy vọng” tối đa một lần cho một trong ba câu hỏi, nếu trả lời đúng nhận được 40 điểm, trả lời sai hoặc không trả lời bị trừ 20 điểm.<br>Biết xác suất Phương trả lời đúng câu hỏi thuộc lĩnh vực Tự nhiên, Xã hội và Tiếng Anh lần lượt là 0,7; 0,4 và 0,3. Giả thiết rằng việc trả lời đúng mỗi câu hỏi không làm thay đổi xác suất trả lời đúng hoặc sai các câu hỏi còn lại.",
            propositions: [
                "a) Xác suất để Phương trả lời sai câu hỏi thuộc lĩnh vực Tự nhiên là 0,3.",
                "b) Xác suất để Phương trả lời đúng cả ba câu hỏi là 0,084.",
                "c) Xác suất để Phương trả lời đúng ít nhất một trong ba câu hỏi là 0,916.",
                "d) Nếu Phương chọn “Ngôi sao hy vọng” ở câu hỏi thuộc lĩnh vực Tự nhiên thì xác suất để Phương trở thành quán quân của cuộc thi này là 0,736.",
            ],
            correctAnswer: { 0: "true", 1: "true", 2: "false", 3: "true" },
        },
        {
            id: 1517,
            type: "fill_blank",
            content: "Phần III - Câu 1. Anh Tú vay ngân hàng 300 triệu đồng để mua xe ô tô với lãi suất cố định 7,2%/năm theo hình thức trả góp hằng tháng, trong thời hạn 12 tháng (ứng với 12 kì trả nợ). Trong thời hạn đó, cuối mỗi kì trả nợ, anh Tú phải trả 25 triệu đồng tiền gốc (ứng với 300 triệu đồng chia đều cho 12 tháng) và một khoản tiền lãi được tính theo số tiền dư nợ còn lại. Sau 12 tháng, tổng số tiền lãi anh Tú phải trả ngân hàng là bao nhiêu triệu đồng (kết quả làm tròn đến hàng phần mười)?",
            correctAnswer: "11,7",
        },
        {
            id: 1518,
            type: "fill_blank",
            content: "Phần III - Câu 2. Cho hình vuông $ABCD$ có độ dài cạnh bằng 1. Cung $AC$ là một phần tư đường tròn tâm $D$, bán kính $DA$ (tham khảo hình vẽ). Giả sử $P$ là điểm thay đổi trên cung $AC$ ($P$ khác $A$ và $C$). Tiếp tuyến tại điểm $P$ của cung $AC$ cắt các đoạn thẳng $AB, BC$ theo thứ tự tại các điểm $M, N$. Diện tích lớn nhất của tam giác $BMN$ bằng bao nhiêu (kết quả làm tròn đến hàng phần trăm)?<br><img src='file/hn-p3-cau-02.png' class='mt-4 mb-4 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'>",
            correctAnswer: "0,17",
        },
        {
            id: 1519,
            type: "fill_blank",
            content: "Phần III - Câu 3. Người ta trang trí một bảng ô vuông $4 \\times 4$ (như hình 1) bởi các ngôi sao và các bông hoa giống nhau. Mỗi ô vuông nhỏ được dán một ngôi sao hoặc một bông hoa, sao cho trong mỗi hàng hoặc mỗi cột của bảng ô vuông đều có 2 ngôi sao và 2 bông hoa (tham khảo một cách dán trong hình 2). Có tất cả bao nhiêu cách trang trí bảng ô vuông thỏa mãn yêu cầu trên?<br><img src='file/hn-p3-cau-03.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'>",
            correctAnswer: "90",
        },
        {
            id: 1520,
            type: "fill_blank",
            content: "Phần III - Câu 4. Cho hình chóp tứ giác $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh bằng 2. Biết rằng $SA$ vuông góc với mặt phẳng $(ABCD)$ và $SA = \\sqrt{6}$ (tham khảo hình vẽ). Góc phẳng nhị diện $[S, BD, C]$ có số đo bằng bao nhiêu độ?<br><img src='file/hn-p3-cau-04.png' class='mt-4 mb-4 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'>",
            correctAnswer: "120",
        },
        {
            id: 1521,
            type: "fill_blank",
            content: "Phần III - Câu 5. Trong lưới ô vuông có hai đường parabol như hình vẽ. Biết rằng mỗi ô vuông nhỏ có cạnh bằng 1 cm. Diện tích của hình phẳng trong lưới ô vuông được giới hạn bởi hai đường parabol (phần gạch chéo) bằng bao nhiêu centimet vuông (kết quả làm tròn đến hàng phần trăm)?<br><img src='file/hn-p3-cau-05.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'>",
            correctAnswer: "9,76",
        },
        {
            id: 1522,
            type: "fill_blank",
            content: "Phần III - Câu 6. Sau khi một loại thuốc kháng sinh được tiêm vào cơ thể thì nồng độ của thuốc trong máu sẽ giảm dần theo thời gian do quá trình chuyển hóa. Nồng độ thuốc trong máu sau $t$ giờ kể từ khi tiêm được mô hình hóa bởi công thức $C(t) = C_0 e^{-rt}$ (mg/lít).<br>Trong đó:<br>* $C_0$ là nồng độ thuốc trong máu ngay sau khi tiêm.<br>* $r$ là hằng số dương đo tốc độ phân hủy của thuốc.<br>* $e \\approx 2{,}718$.<br>Biết rằng ngay sau khi tiêm, nồng độ thuốc trong máu là 15 mg/lít và sau đó 4 giờ nồng độ thuốc giảm còn 10 mg/lít. Để đạt hiệu quả điều trị, bác sĩ sẽ tiêm lại một liều mới khi nồng độ thuốc trong máu của bệnh nhân giảm xuống và còn ít nhất 6 mg/lít. Theo mô hình trên, để đạt hiệu quả điều trị thì khoảng thời gian nhiều nhất giữa hai lần tiêm thuốc là bao nhiêu giờ (kết quả làm tròn đến hàng đơn vị)?",
            correctAnswer: "9",
        },
    ],
    thpt_bn_01: [
        {"id": 1601, "type": "multiple_choice", "content": "Phần I - Câu 1. Saccharose hoà tan $Cu(OH)_2$ trong môi trường kiềm tạo thành:", "options": ["A. Phức $Cu(C_{12}H_{21}O_{11})_2$ màu xanh lam thẫm.", "B. Phức $Cu(C_{12}H_{21}O_{11})_2$ màu đỏ gạch.", "C. Phức $Cu(C_{12}H_{21}O_{11})_2$ màu xanh tím.", "D. Phức $Cu(C_{12}H_{22}O_{11})_2$ màu xanh lam thẫm."], "correctAnswer": "A"},
        {"id": 1602, "type": "multiple_choice", "content": "Phần I - Câu 2. Khi xà phòng hóa tripalmitin ta thu được sản phẩm là:", "options": ["A. $C_{17}H_{35}COOH$ và glycerol.", "B. $C_{17}H_{35}COONa$ và glycerol.", "C. $C_{15}H_{31}COONa$ và ethanol.", "D. $C_{15}H_{31}COONa$ và glycerol."], "correctAnswer": "D"},
        {"id": 1603, "type": "multiple_choice", "content": "Phần I - Câu 3. Ở nhiệt độ thường, chất nào sau đây tồn tại ở trạng thái rắn?", "options": ["A. Tristearin.", "B. Methyl formate.", "C. Triolein.", "D. Ethyl acetate."], "correctAnswer": "A"},
        {"id": 1604, "type": "multiple_choice", "content": "Phần I - Câu 4. Cho vào ống nghiệm 3 - 4 giọt dung dịch $CuSO_4$ 2% và 2 - 3 giọt dung dịch $NaOH$ 10%. Tiếp tục nhỏ 2 - 3 giọt dung dịch chất X vào ống nghiệm, đun nhẹ thu được kết tủa đỏ gạch. Chất X không thể là:", "options": ["A. glucose.", "B. acetaldehyde.", "C. fructose.", "D. saccharose."], "correctAnswer": "D"},
        {"id": 1605, "type": "multiple_choice", "content": "Phần I - Câu 5. Benzyl acetate có mùi thơm của loại hoa nhài. Công thức cấu tạo của benzyl acetate là:", "options": ["A. $CH_3COOC_6H_5$.", "B. $CH_3COOCH_2C_6H_5$.", "C. $CH_3COOC_6H_4CH_3$.", "D. $C_6H_5COOCH_3$."], "correctAnswer": "B"},
        {"id": 1606, "type": "multiple_choice", "content": "Phần I - Câu 6. Cho $CH_3COOCH_3$ vào dung dịch $NaOH$ (đun nóng), sinh ra các sản phẩm là:", "options": ["A. $CH_3COONa$ và $CH_3OH$.", "B. $CH_3OH$ và $CH_3COOH$.", "C. $CH_3COOH$ và $CH_3ONa$.", "D. $CH_3COONa$ và $CH_3COOH$."], "correctAnswer": "A"},
        {"id": 1607, "type": "multiple_choice", "content": "Phần I - Câu 7. Trong công nghiệp thực phẩm, để tạo hương dứa cho bánh kẹo người ta dùng ester X có công thức cấu tạo $CH_3CH_2COOCH_2CH_3$. Tên gọi của X là:", "options": ["A. methyl acetate.", "B. methyl propionate.", "C. ethyl propionate.", "D. propyl acetate."], "correctAnswer": "C"},
        {"id": 1608, "type": "multiple_choice", "content": "Phần I - Câu 8. Cho dãy các chất sau: (a) $CH_3OOCCH_2COOC_6H_5$; (b) $CH_3COOCH_2COOCH_3$; (c) $HOCH_2COOCH_3$; (d) $HOOCCH_2COOCH_3$; (e) $CH_3COOCH_2C_6H_5$; (f) $HCOOC_6H_5$. Với gốc $-C_6H_5$ là gốc phenyl. Số chất trong dãy tác dụng với $NaOH$ theo tỉ lệ mol $1:2$ là:", "options": ["A. 6.", "B. 4.", "C. 5.", "D. 3."], "correctAnswer": "D"},
        {"id": 1609, "type": "multiple_choice", "content": "Phần I - Câu 9. Carbohydrate chỉ chứa hai đơn vị glucose trong phân tử là:", "options": ["A. tinh bột.", "B. maltose.", "C. saccharose.", "D. cellulose."], "correctAnswer": "B"},
        {"id": 1610, "type": "multiple_choice", "content": "Phần I - Câu 10. Kết quả thí nghiệm của các dung dịch X, Y, Z, T với thuốc thử được ghi ở bảng sau:<br><table class='w-full max-w-xl mx-auto my-4 border-collapse text-center'><tr><th class='border border-gray-300 px-3 py-2'>Chất</th><th class='border border-gray-300 px-3 py-2'>Thuốc thử</th><th class='border border-gray-300 px-3 py-2'>Hiện tượng</th></tr><tr><td class='border border-gray-300 px-3 py-2'>T</td><td class='border border-gray-300 px-3 py-2'>Quỳ tím</td><td class='border border-gray-300 px-3 py-2'>Quỳ tím chuyển màu xanh</td></tr><tr><td class='border border-gray-300 px-3 py-2'>Y</td><td class='border border-gray-300 px-3 py-2'>Dung dịch $[Ag(NH_3)_2]OH$</td><td class='border border-gray-300 px-3 py-2'>Kết tủa Ag trắng sáng</td></tr><tr><td class='border border-gray-300 px-3 py-2'>X, Y, T</td><td class='border border-gray-300 px-3 py-2'>$Cu(OH)_2$</td><td class='border border-gray-300 px-3 py-2'>Dung dịch xanh lam</td></tr><tr><td class='border border-gray-300 px-3 py-2'>Z</td><td class='border border-gray-300 px-3 py-2'>Nước bromine</td><td class='border border-gray-300 px-3 py-2'>Kết tủa trắng</td></tr></table>X, Y, Z, T lần lượt là:", "options": ["A. Ethylamine, glucose, saccharose, aniline.", "B. Saccharose, glucose, aniline, ethylamine.", "C. Aniline, ethylamine, saccharose, glucose.", "D. Saccharose, aniline, glucose, ethylamine."], "correctAnswer": "B"},
        {"id": 1611, "type": "multiple_choice", "content": "Phần I - Câu 11. Ester nào sau đây được tạo thành từ carboxylic acid và alcohol tương ứng?", "options": ["A. $HCOOC_2H_5$.", "B. $HCOOCH=CH_2$.", "C. $CH_3COOCH=CH_2$.", "D. $CH_3COOC(CH_3)=CH_2$."], "correctAnswer": "A"},
        {"id": 1612, "type": "multiple_choice", "content": "Phần I - Câu 12. Chất X ở dạng sợi, màu trắng, không có mùi vị và không tan trong nước. Thủy phân hoàn toàn chất X, thu được chất Y. Chất Y có nhiều trong quả nho chín nên được gọi là đường nho. Tên gọi của X và Y lần lượt là", "options": ["A. Cellulose và fructose.", "B. Cellulose và glucose.", "C. Saccharose và fructose.", "D. Tinh bột và glucose."], "correctAnswer": "B"},
        {"id": 1613, "type": "multiple_choice", "content": "Phần I - Câu 13. Từ tinh bột, điều chế ethyl alcohol theo sơ đồ sau: Tinh bột $\\rightarrow$ glucose $\\rightarrow C_2H_5OH$. Biết hiệu suất của 2 quá trình lần lượt là 80% và 75%. Để điều chế được 200 lít rượu $34{,}5^\\circ$ (khối lượng riêng của $C_2H_5OH$ bằng 0,8 gam/mL) thì cần dùng m kg gạo chứa 90% tinh bột. Giá trị của m là", "options": ["A. 180,0.", "B. 135,0.", "C. 232,5.", "D. 90,0."], "correctAnswer": "A"},
        {"id": 1614, "type": "multiple_choice", "content": "Phần I - Câu 14. Amine có công thức $CH_3NH_2$ có tên thay thế và tên gốc – chức lần lượt là", "options": ["A. methanamine và methylamine.", "B. methylamine và methanamine.", "C. methanamine và ethylamine.", "D. ethanamine và methylamine."], "correctAnswer": "A"},
        {"id": 1615, "type": "multiple_choice", "content": "Phần I - Câu 15. Ester no, đơn chức, mạch hở có công thức chung là", "options": ["A. $C_nH_{2n}O_2$ ($n \\geq 2$).", "B. $C_nH_{2n}O_2$ ($n \\geq 1$).", "C. $C_nH_{2n+2}O_2$ ($n \\geq 2$).", "D. $C_nH_{2n-2}O_2$ ($n \\geq 2$)."], "correctAnswer": "A"},
        {"id": 1616, "type": "multiple_choice", "content": "Phần I - Câu 16. Thủy phân hoàn toàn một triglyceride X thì thu được glycerol, sodium oleate và sodium palmitate (có tỉ lệ mol tương ứng là 1 : 1 : 2). Công thức phân tử của X là", "options": ["A. $C_{53}H_{100}O_6$.", "B. $C_{53}H_{102}O_6$.", "C. $C_{55}H_{106}O_6$.", "D. $C_{57}H_{104}O_6$."], "correctAnswer": "A"},
        {"id": 1617, "type": "multiple_choice", "content": "Phần I - Câu 17. Kết luận nào dưới đây đúng?", "options": ["A. Glucose là chất rắn, không màu, không tan trong nước.", "B. Saccharose là chất rắn kết tinh màu trắng, vị ngọt, ít tan trong nước nóng.", "C. Cellulose là chất rắn hình sợi, màu trắng, không tan trong nước.", "D. Tinh bột là chất rắn vô định hình, màu trắng, tan trong nước lạnh."], "correctAnswer": "C"},
        {"id": 1618, "type": "multiple_choice", "content": "Phần I - Câu 18. Tiến hành thí nghiệm theo các bước sau:<br><b>Bước 1:</b> Cho vào hai ống nghiệm mỗi ống 2 mL ethyl acetate.<br><b>Bước 2:</b> Thêm 2 mL dung dịch $H_2SO_4$ 20% vào ống thứ nhất; 4 mL dung dịch $NaOH$ 30% vào ống thứ hai.<br><b>Bước 3:</b> Lắc đều cả hai ống nghiệm, lắp ống sinh hàn, đun sôi nhẹ trong khoảng 5 phút, để nguội.<br>Cho các phát biểu sau:<br>(1) Sau bước 2, chất lỏng trong cả hai ống nghiệm đều phân thành hai lớp.<br>(2) Sau bước 3, chất lỏng trong cả hai ống nghiệm đều đồng nhất.<br>(3) Sau bước 3, ở hai ống nghiệm đều thu được các sản phẩm giống nhau.<br>(4) Ở bước 3, có thể thay việc đun sôi nhẹ bằng đun cách thủy (ngâm trong nước nóng).<br>(5) Ống sinh hàn có tác dụng hạn chế sự thất thoát của các chất lỏng trong ống nghiệm.<br>Số phát biểu đúng là", "options": ["A. 2.", "B. 3.", "C. 4.", "D. 5."], "correctAnswer": "B"},
        {"id": 1619, "type": "true_false", "content": "Phần II - Câu 1. Cho sơ đồ chuyển hóa sau:<br>Saccharose $\\xrightarrow{H_2O,\\ H^+,\\ t^\\circ}$ X $\\xrightarrow{enzyme}$ Y $\\xrightarrow{men\\ giấm}$ Z $\\xrightarrow{+Y,\\ H_2SO_4\\ đặc}$ T", "options": [], "propositions": ["a) Chất Y và Z đều có thể hoà tan $Cu(OH)_2$ trong điều kiện thích hợp.", "b) Chất X có thể là glucose hoặc fructose.", "c) Thủy phân chất T bằng dung dịch $NaOH$ vừa đủ thu được hai chất có cùng số nguyên tử carbon.", "d) Có thể dùng chất T để tách chiết như tách caffein khỏi cà phê."], "correctAnswer": {"0": "false", "1": "true", "2": "true", "3": "true"}},
        {"id": 1620, "type": "true_false", "content": "Phần II - Câu 2. Cho hai chất X và Y có công thức khung phân tử như sau:<br><img src='file/bn-p2-cau-02.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'>", "options": [], "propositions": ["a) Khử amine X bằng nitrous acid ở nhiệt độ thường tạo thành ethanol và giải phóng khí nitrogen.", "b) Ở điều kiện thường, X tồn tại ở trạng thái khí, Y tồn tại ở trạng thái lỏng và đều tan tốt trong nước.", "c) X và Y đều là amine bậc một, có tên thay thế lần lượt là ethylamine (alkylamine) và aniline (arylamine).", "d) Cho Y tác dụng với nước bromine 3% (khối lượng riêng là 1,3 g.mL$^{-1}$). Thể tích nước bromine tối thiểu cần để điều chế 33 gam 2,4,6-tribromoaniline là 1,23 L."], "correctAnswer": {"0": "true", "1": "false", "2": "false", "3": "true"}},
        {"id": 1621, "type": "true_false", "content": "Phần II - Câu 3. Cho phản ứng ester hóa sau từ carboxylic acid X và alcohol Y:<br>$X + Y \\rightleftharpoons C_2H_5OCOCH_3 + H_2O$ ($H_2SO_4$ đặc, $t^\\circ$)", "options": [], "propositions": ["a) Từ một phản ứng hóa học, có thể điều chế chất X từ chất Y.", "b) Ester $C_2H_5OCOCH_3$ có tên là ethyl acetate.", "c) Chất Y có tên gốc - chức là ethanol.", "d) Chất X có tên thay thế là acetic acid."], "correctAnswer": {"0": "true", "1": "true", "2": "false", "3": "false"}},
        {"id": 1622, "type": "true_false", "content": "Phần II - Câu 4. Methyl cinnamate là một ester có công thức cấu tạo dưới đây và có mùi thơm của dâu tây (strawberry) được sử dụng trong ngành công nghiệp hương liệu và nước hoa. Để điều chế 16,2 gam ester methyl cinnamate người ta cho 29,6 gam cinnamic acid ($C_6H_5CH=CH-COOH$) phản ứng với lượng dư methyl alcohol ($CH_3OH$).<br><img src='file/bn-p2-cau-04.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'>", "options": [], "propositions": ["a) Methyl cinnamate có đồng phân hình học.", "b) Methyl cinnamate phản ứng với dung dịch $NaOH$, khi đun nóng theo tỉ lệ mol $1:1$.", "c) Methyl cinnamate có công thức phân tử là $C_{10}H_{10}O_2$.", "d) Hiệu suất phản ứng ester hóa theo cinnamic acid trong trường hợp này là 60%."], "correctAnswer": {"0": "true", "1": "true", "2": "true", "3": "false"}},
        {"id": 1623, "type": "fill_blank", "content": "Phần III - Câu 1. Methyl salicylate dùng làm thuốc xoa bóp giảm đau, được điều chế theo phản ứng sau:<br>$HOC_6H_4COOH + CH_3OH$ ($H_2SO_4$ đặc, $t^\\circ$) $\\rightleftharpoons HOC_6H_4COOCH_3 + H_2O$.<br>Để sản xuất 7,6 triệu tuýp thuốc xoa bóp giảm đau cần tối thiểu m tấn salixylic acid. Biết mỗi tuýp thuốc chứa 2,7 gam methyl salixylate và hiệu suất phản ứng tính theo salixylic acid là 80%. Giá trị của m là bao nhiêu? (Kết quả làm tròn tới hàng phần chục).", "correctAnswer": "23,3"},
        {"id": 1624, "type": "fill_blank", "content": "Phần III - Câu 2. Có 4 lọ mất nhãn (1), (2), (3), (4) chứa các dung dịch: ethanal, glucose, ethanol, saccharose. Biết rằng:<br>- Dung dịch (1), (2) tác dụng $Cu(OH)_2$ ở điều kiện thường tạo dung dịch xanh thẫm.<br>- Dung dịch (2), (4) tác dụng với $Cu(OH)_2$ đun nóng tạo kết tủa đỏ gạch.<br>Xác định thứ tự các chất ethanal, glucose, ethanol, saccharose. (học sinh ghi các số (1), (2), (3), (4) tương ứng với thứ tự các chất trong câu hỏi).", "correctAnswer": "4231"},
        {"id": 1625, "type": "fill_blank", "content": "Phần III - Câu 3. Xà phòng hóa hoàn toàn triglyceride X trong dung dịch NaOH dư, thu được glycerol, sodium linoleate, sodium stearate và sodium palmitate. Phân tử khối của X bằng bao nhiêu amu?", "correctAnswer": "858"},
        {"id": 1626, "type": "fill_blank", "content": "Phần III - Câu 4. Khi con người sử dụng đồ uống có cồn như rượu, bia, … (có chứa ethanol), dưới tác dụng của hai loại enzyme alcohol dehydrogenase (ADH) và aldehyde dehydrogenase (ALDH) trong gan, có chuyển hóa như sau:<br>$CH_3CH_2OH$ (ADH) $\\rightarrow CH_3CHO$ (ALDH) $\\rightarrow CH_3COOH$<br>Thông thường, khi một người sử dụng đồ uống có cồn, có 10% ethanol được thải ra ngoài qua mồ hôi, hơi thở và nước tiểu; 90% ethanol được hấp thụ, chuyển hóa hết thành acetaldehyde ($CH_3CHO$) tại gan nhờ hệ thống enzyme. Nếu một người uống hai lon bia, mỗi lon dung tích 330 mL và nồng độ cồn của bia là 5% thì khối lượng $CH_3CHO$ sinh ra tại gan là bao nhiêu gam? Biết khối lượng riêng của $C_2H_5OH$ là 0,789 g/mL và nồng độ cồn của bia được tính theo số mL ethanol trong 100 mL bia. (chỉ làm tròn ở phép tính cuối cùng, kết quả làm tròn đến hàng phần mười).", "correctAnswer": "22,4"},
        {"id": 1627, "type": "fill_blank", "content": "Phần III - Câu 5. Có bao nhiêu amine cùng công thức phân tử $C_4H_{11}N$ tác dụng với nitrous acid ở nhiệt độ thường sinh ra alcohol?", "correctAnswer": "4"},
        {"id": 1628, "type": "fill_blank", "content": "Phần III - Câu 6. Cho các ester: ethyl formate, vinyl acetate, triolein, methyl acrylate, phenyl acetate. Có bao nhiêu chất trong dãy khi thủy phân trong dung dịch $NaOH$ (dư), đun nóng sinh ra alcohol?", "correctAnswer": "3"},
    ],
    thpt_hy_01: [
        {"id": 1701, "type": "multiple_choice", "content": "Phần I - Câu 1. Phổ khối lượng (MS) là phương pháp hiện đại để xác định phân tử khối của các hợp chất hữu cơ. Kết quả phân tích phổ khối lượng cho thấy phân tử khối của hợp chất hữu cơ X là 74. Chất X có thể là", "options": ["A. acetic acid.", "B. methyl acetate.", "C. acetone.", "D. trimethylamine."], "correctAnswer": "B"},
        {"id": 1702, "type": "multiple_choice", "content": "Phần I - Câu 2. Tơ nào sau đây thuộc loại tơ bán tổng hợp?", "options": ["A. Tơ tằm.", "B. Tơ olon.", "C. Tơ visco.", "D. Tơ capron."], "correctAnswer": "C"},
        {"id": 1703, "type": "multiple_choice", "content": "Phần I - Câu 3. Trong quá trình luyện gang, ngoài các phản ứng khử $Fe_2O_3$ để thành $Fe$ còn có một số phản ứng khác theo hai sơ đồ:<br>$C \\xrightarrow{+O_2,\\ t^\\circ} CO_2 \\xrightarrow{+C,\\ t^\\circ} CO$ (1)<br>$CaCO_3 \\xrightarrow{t^\\circ} CaO \\xrightarrow{+SiO_2,\\ t^\\circ} CaSiO_3$ (2)<br>Số phản ứng oxi hóa - khử xảy ra trong hai sơ đồ trên là", "options": ["A. 2.", "B. 4.", "C. 1.", "D. 3."], "correctAnswer": "A"},
        {"id": 1704, "type": "multiple_choice", "content": "Phần I - Câu 4. Adrenaline và Noradrenaline là 2 hormone quan trọng, đóng vai trò không thể phủ nhận trong cách cơ thể chúng ta phản ứng trước những tình huống căng thẳng và nguy hiểm. Adrenaline và Norepinephrine có công thức cấu tạo như sau:<br><img src='file/hy-cau-04.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Hãy cho biết phát biểu sau đây là đúng?", "options": ["A. Adrenaline và Noradrenaline là đồng phân của nhau.", "B. Adrenaline và Noradrenaline đều có 14 nguyên tử hydrogen trong phân tử.", "C. Adrenaline và Norepinephrine đều là hợp chất hữu cơ tạp chức.", "D. Adrenaline và Noradrenaline đều có nhóm chức alcohol cùng bậc với nhóm chức amine."], "correctAnswer": "C"},
        {"id": 1705, "type": "multiple_choice", "content": "Phần I - Câu 5. Đun nóng ester $CH_2=CHCOOCH_3$ với một lượng vừa đủ dung dịch $NaOH$, sản phẩm thu được là", "options": ["A. $CH_3COONa$ và $CH_2=CHOH$.", "B. $C_2H_5COONa$ và $CH_3OH$.", "C. $CH_3COONa$ và $CH_3CHO$.", "D. $CH_2=CHCOONa$ và $CH_3OH$."], "correctAnswer": "D"},
        {"id": 1706, "type": "multiple_choice", "content": "Phần I - Câu 6. Amylopectin chiếm 70 – 80% khối lượng của tinh bột. Phân tử amylopectin được cấu tạo từ các đơn vị", "options": ["A. fructose.", "B. saccharose.", "C. glucose.", "D. cellulose."], "correctAnswer": "C"},
        {"id": 1707, "type": "multiple_choice", "content": "Phần I - Câu 7. Cho peptide Y có công thức cấu tạo sau:<br><img src='file/hy-cau-07.png' class='mt-4 mb-4 w-full max-w-lg mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Tên viết tắt của Y là", "options": ["A. Val-Gly-Ala.", "B. Glu-Ala-Gly.", "C. Gly-Val-Gly.", "D. Ala-Gly-Val."], "correctAnswer": "D"},
        {"id": 1708, "type": "multiple_choice", "content": "Phần I - Câu 8. Pin điện hóa Zn–C đã được sử dụng từ lâu. Pin Zn–C có giá rẻ phù hợp cho các thiết bị tiêu thụ ít điện năng như điều khiển tivi, đồng hồ treo tường, đèn pin, đồ chơi, … Tuy nhiên, điện trở trong của loại pin này lớn, không phù hợp cho các thiết bị như máy ảnh. Phát biểu nào sau đây là đúng?", "options": ["A. Khi pin này hoạt động thì không phát sinh dòng điện.", "B. Khi pin này hoạt động thì dòng electron chuyển từ cực dương sang cực âm.", "C. Khi pin này hoạt động thì Zn đóng vai trò cực âm, C đóng vai trò cực dương.", "D. Khi pin này hoạt động thì ở điện cực âm, anode xảy ra quá trình khử Zn."], "correctAnswer": "C"},
        {"id": 1709, "type": "multiple_choice", "content": "Phần I - Câu 9. Cationite là một loại nhựa trao đổi cation được sử dụng để loại bỏ ion $Ca^{2+}$, $Mg^{2+}$. Khi nước cứng đi qua cột nhựa, các ion $Ca^{2+}$, $Mg^{2+}$ (kí hiệu chung là $M^{2+}$) sẽ được giữ lại và thay thế bằng các ion $H^+$, $Na^+$ theo sơ đồ sau: $M^{2+} + 2\\ R\\text{-}SO_3X \\rightarrow (R\\text{-}SO_3)_2M + 2X^+$ (trong đó $X^+$ là $H^+$ hoặc $Na^+$). Một loại cationite có % khối lượng sulfur là 7,94% được sử dụng để loại bỏ các ion $Mg^{2+}$, $Ca^{2+}$ trong nước cứng. Nếu một cột nhựa trao đổi ion trong thiết bị lọc nước gia đình có chứa 1,00 kg cationite trên thì tổng số mol $Mg^{2+}$, $Ca^{2+}$ tối đa có thể được loại bỏ là (làm tròn đến hàng phần trăm):", "options": ["A. 1,24 mol.", "B. 0,6 mol.", "C. 5 mol.", "D. 2,5 mol."], "correctAnswer": "A"},
        {"id": 1710, "type": "multiple_choice", "content": "Phần I - Câu 10. Tính dẻo, tính dẫn điện, tính dẫn nhiệt và ánh kim của kim loại đều do thành phần nào sau đây gây ra?", "options": ["A. Cation kim loại.", "B. Hạt electron tự do.", "C. Hạt neutron tự do.", "D. Hạt proton tự do."], "correctAnswer": "B"},
        {"id": 1711, "type": "multiple_choice", "content": "Phần I - Câu 11. Chất nào sau đây không tan trong nước?", "options": ["A. Glucose.", "B. Fructose.", "C. Saccharose.", "D. Cellulose."], "correctAnswer": "D"},
        {"id": 1712, "type": "multiple_choice", "content": "Phần I - Câu 12. Tiến hành tách kim loại Ag bằng phương pháp cyanide như sau: Nghiền nhỏ quặng silver sulfide (chứa $Ag_2S$, Ag) rồi hoà tan bằng dung dịch $NaCN$, lọc lấy phần dung dịch chứa phức $Na[Ag(CN)_2]$. Sau đó dùng Zn (dư) để khử ion $Ag^+$ trong phức thu được dung dịch chứa $Na_2[Zn(CN)_4]$ và chất rắn chứa Ag và Zn. Cuối cùng dùng dung dịch $H_2SO_4$ (loãng, dư) để hoà tan Zn dư và thu được Ag. Nếu sử dụng 1,50 kg Zn thì sau khi các phản ứng xảy ra hoàn toàn, thu được 4,52 kg chất rắn gồm Ag và Zn dư. Lượng Ag thu được trong quá trình này là bao nhiêu kg?", "options": ["A. 2,75.", "B. 2,16.", "C. 3,24.", "D. 4,32."], "correctAnswer": "D"},
        {"id": 1713, "type": "multiple_choice", "content": "Phần I - Câu 13. Cho khối lượng riêng của các chất:<br><table class='w-full max-w-2xl mx-auto my-4 border-collapse text-center'><tr><th class='border border-gray-300 px-3 py-2'>Chất</th><th class='border border-gray-300 px-3 py-2'>Li</th><th class='border border-gray-300 px-3 py-2'>Na</th><th class='border border-gray-300 px-3 py-2'>K</th><th class='border border-gray-300 px-3 py-2'>Ca</th><th class='border border-gray-300 px-3 py-2'>Dầu hỏa</th></tr><tr><td class='border border-gray-300 px-3 py-2'>Khối lượng riêng (g/cm³)</td><td class='border border-gray-300 px-3 py-2'>0,53</td><td class='border border-gray-300 px-3 py-2'>0,97</td><td class='border border-gray-300 px-3 py-2'>0,86</td><td class='border border-gray-300 px-3 py-2'>1,54</td><td class='border border-gray-300 px-3 py-2'>0,80</td></tr></table>Để bảo quản một số kim loại mạnh, người ta ngâm chìm các kim loại đó vào trong dầu hỏa. Hãy cho biết kim loại nào không bảo quản được bằng cách cho vào dầu hỏa?", "options": ["A. Na.", "B. Ca.", "C. Li.", "D. K."], "correctAnswer": "C"},
        {"id": 1714, "type": "multiple_choice", "content": "Phần I - Câu 14. Amine nào sau đây ở trạng thái lỏng ở nhiệt độ phòng?", "options": ["A. Aniline.", "B. Dimethylamine.", "C. Methylamine.", "D. Ethylamine."], "correctAnswer": "A"},
        {"id": 1715, "type": "multiple_choice", "content": "Phần I - Câu 15. Giá trị pH mà khi đó amino acid có nồng độ ion lưỡng cực là cực đại được gọi là điểm đẳng điện (kí hiệu là pI). Khi pH &lt; pI thì amino acid đó tồn tại chủ yếu ở dạng cation, còn khi pH &gt; pI thì amino acid đó tồn tại chủ yếu ở dạng anion. Khi đặt trong một điện trường dạng anion sẽ di chuyển về cực (+) còn dạng cation sẽ di chuyển về cực (-). Tính chất này được gọi là tính điện di và được dùng để tách, tinh chế amino acid ra khỏi hỗn hợp của chúng. Cho các giá trị pI của các chất sau:<br><table class='w-full max-w-2xl mx-auto my-4 border-collapse text-center'><tr><th class='border border-gray-300 px-3 py-2'>Chất</th><th class='border border-gray-300 px-3 py-2'>$H_2NCH_2COOH$ (glycine)</th><th class='border border-gray-300 px-3 py-2'>$HOOCCH_2CH_2CH(NH_2)COOH$ (glutamic acid)</th><th class='border border-gray-300 px-3 py-2'>$H_2N[CH_2]_4CH(NH_2)COOH$ (lysine)</th></tr><tr><td class='border border-gray-300 px-3 py-2'>pI</td><td class='border border-gray-300 px-3 py-2'>6,0</td><td class='border border-gray-300 px-3 py-2'>3,2</td><td class='border border-gray-300 px-3 py-2'>9,7</td></tr></table>Trong các giá trị pH cho dưới đây, giá trị nào là tối ưu nhất để tách ba chất trên ra khỏi dung dịch hỗn hợp của chúng?", "options": ["A. pH = 14,0.", "B. pH = 9,7.", "C. pH = 3,2.", "D. pH = 6,0."], "correctAnswer": "D"},
        {"id": 1716, "type": "multiple_choice", "content": "Phần I - Câu 16. Chất béo là nguồn cung cấp năng lượng đáng kể cho cơ thể người. Trung bình 1 gam chất béo cung cấp 38 kJ và năng lượng từ chất béo đóng góp 20% tổng năng lượng cần thiết trong ngày. Một ngày, một học sinh trung học phổ thông cần năng lượng 9120 kJ thì cần ăn bao nhiêu gam chất béo cho phù hợp?", "options": ["A. 24 gam.", "B. 48 gam.", "C. 76 gam.", "D. 38 gam."], "correctAnswer": "B"},
        {"id": 1717, "type": "multiple_choice", "content": "Phần I - Câu 17. Cho 9,48 gam phèn chua ($K_2SO_4.Al_2(SO_4)_3.24H_2O$) vào nước thu được 500 mL dung dịch. Nồng độ ion $K^+$ có trong dung dịch thu được là", "options": ["A. 0,02.", "B. 0,01.", "C. 0,04.", "D. 0,05."], "correctAnswer": "C"},
        {"id": 1718, "type": "multiple_choice", "content": "Phần I - Câu 18. Cho $E^\\circ_{Al^{3+}/Al} = -1,676V$; $E^\\circ_{Fe^{2+}/Fe} = -0,440V$; $E^\\circ_{Cu^{2+}/Cu} = +0,340V$. Sự sắp xếp nào đúng với tính oxi hóa của các cation $Al^{3+}$, $Fe^{2+}$ và $Cu^{2+}$?", "options": ["A. $Cu^{2+} > Fe^{2+} > Al^{3+}$.", "B. $Fe^{2+} > Cu^{2+} > Al^{3+}$.", "C. $Cu^{2+} > Al^{3+} > Fe^{2+}$.", "D. $Al^{3+} > Fe^{2+} > Cu^{2+}$."], "correctAnswer": "A"},
        {"id": 1719, "type": "true_false", "content": "Phần II - Câu 1. Cho biết giá trị thế điện cực của các cặp oxi hóa khử sau:<br><table class='w-full max-w-2xl mx-auto my-4 border-collapse text-center'><tr><th class='border border-gray-300 px-3 py-2'>Cặp oxi hóa - khử</th><th class='border border-gray-300 px-3 py-2'>$X^+/X$</th><th class='border border-gray-300 px-3 py-2'>$Y^{2+}/Y$</th><th class='border border-gray-300 px-3 py-2'>$Z^{2+}/Z$</th><th class='border border-gray-300 px-3 py-2'>$T^{2+}/T$</th></tr><tr><td class='border border-gray-300 px-3 py-2'>Thế điện cực chuẩn, V</td><td class='border border-gray-300 px-3 py-2'>+0,799</td><td class='border border-gray-300 px-3 py-2'>-0,257</td><td class='border border-gray-300 px-3 py-2'>-0,44</td><td class='border border-gray-300 px-3 py-2'>+0,340</td></tr></table>Phát biểu sau đây đúng hay sai?", "options": [], "propositions": ["a) Pin Galvani Z–X có sức điện động lớn nhất trong các pin Galvani tạo từ 4 kim loại trên.", "b) Kim loại Z có tính khử mạnh nhất nên có thể đẩy các kim loại còn lại ra khỏi dung dịch muối của chúng.", "c) Pin Galvani được thiết lập bởi 2 cặp điện cực: $Y^{2+}/Y$ và $T^{2+}/T$ với anode là T và cathode là Y.", "d) Tính oxi hóa được xếp theo thứ tự: $Z^{2+} > Y^{2+} > T^{2+} > X^+$."], "correctAnswer": {"0": "true", "1": "true", "2": "false", "3": "false"}},
        {"id": 1720, "type": "true_false", "content": "Phần II - Câu 2. Điện phân có nhiều ứng dụng trong thực tiễn sản xuất và đời sống như luyện kim, tinh chế kim loại, mạ điện, sản xuất hóa chất…", "options": [], "propositions": ["a) Để ngăn chặn hiện tượng gỉ sét và mài mòn của một chi tiết máy, người ta phủ lớp đồng (Cu) dày 0,2 mm lên bề mặt của chi tiết máy bằng phương pháp mạ điện. Dung dịch điện phân chứa $CuSO_4$, cực dương là Cu kim loại, cực âm là chi tiết máy có hình trụ (r = 1,7 cm và h = 10 cm). Sự điện phân với dòng điện một chiều I = 6A. Biết hiệu suất điện phân đạt 100%; khối lượng riêng của Cu là 8,96 g/cm³, $\\pi = 3,14$, F = 96500 C/mol. Thời gian của quá trình mạ điện là 4,12 giờ (kết quả làm tròn đến phần trăm).", "b) Điện phân dung dịch muối $NaCl$ với điện cực trơ, không có màng ngăn xốp thì thu được sản phẩm là nước Javel và khí $H_2$.", "c) Muốn tinh luyện Cu bằng phương pháp điện phân thì khối Cu không tinh khiết phải được nối vào cathode, còn thanh Cu tinh khiết được nối vào anode, khi đó khối lượng Cu tan ra từ anode bằng khối lượng Cu bám vào cathode.", "d) Điện phân nóng chảy hỗn hợp gồm aluminium oxide ($Al_2O_3$) và cryolite ($Na_3AlF_6$) để sản xuất nhôm (Al) trong công nghiệp. Để điều chế khoảng 400 kg Al cần dùng khoảng 1,7094 tấn quặng bauxite (chứa 52% $Al_2O_3$, phần còn lại là $Fe_2O_3$, $SiO_2$ và tạp chất trơ) với hiệu suất cả quá trình đạt 85%."], "correctAnswer": {"0": "false", "1": "true", "2": "false", "3": "true"}},
        {"id": 1721, "type": "true_false", "content": "Phần II - Câu 3. Cho phản ứng tổng quát tổng hợp polymer sau:<br><img src='file/hy-p2-cau-03.png' class='mt-4 mb-4 w-full max-w-lg mx-auto rounded-lg border border-gray-200 shadow-sm'>", "options": [], "propositions": ["a) Polymer trên được tổng hợp theo phương pháp trùng hợp.", "b) Khi -R lần lượt là các gốc -H, -$CH_3$, -Cl, -$C_6H_5$ (phenyl), các polymer dùng làm chất dẻo lần lượt là polyethylene, polypropylene, poly(vinyl chloride), polystyrene.", "c) Khi -R là gốc -CN (cyanide), polymer tạo thành ứng dụng để dệt vải may quần áo ấm, vải bạt, mái hiên ngoài trời, vải làm cánh buồm, sợi gia cường, …", "d) Khi gốc -R là gốc -$OCOCH_3$, polymer có khả năng bị thủy phân trong dung dịch $NaOH$ tạo thành một phân tử polymer khác."], "correctAnswer": {"0": "true", "1": "true", "2": "true", "3": "true"}},
        {"id": 1722, "type": "true_false", "content": "Phần II - Câu 4. Một nhóm học sinh nghiên cứu khoa học, khảo sát sự ảnh hưởng của pH môi trường đến khả năng hoạt động của enzyme trong quá trình tiêu hóa ở người. Một trong số thí nghiệm, nhóm học sinh đã khảo sát sự thủy phân albumin (protein có trong lòng trắng trứng) bằng enzyme pepsin được trình bày dưới bảng sau:<br><table class='w-full max-w-2xl mx-auto my-4 border-collapse text-center'><tr><th class='border border-gray-300 px-3 py-2'>Ống nghiệm</th><th class='border border-gray-300 px-3 py-2'>Thành phần</th><th class='border border-gray-300 px-3 py-2'>Thời điểm t = 0 (phút)</th><th class='border border-gray-300 px-3 py-2'>Thời điểm t = 20 (phút)</th></tr><tr><td class='border border-gray-300 px-3 py-2'>1</td><td class='border border-gray-300 px-3 py-2'>Albumin + Pepsin + $HCl$ 0,01M</td><td class='border border-gray-300 px-3 py-2'>Đục</td><td class='border border-gray-300 px-3 py-2'>Trong</td></tr><tr><td class='border border-gray-300 px-3 py-2'>2</td><td class='border border-gray-300 px-3 py-2'>Albumin + Pepsin + $H_2O$</td><td class='border border-gray-300 px-3 py-2'>Đục</td><td class='border border-gray-300 px-3 py-2'>Đục</td></tr><tr><td class='border border-gray-300 px-3 py-2'>3</td><td class='border border-gray-300 px-3 py-2'>Albumin + Pepsin + $NaHCO_3$ 0,01M</td><td class='border border-gray-300 px-3 py-2'>Đục</td><td class='border border-gray-300 px-3 py-2'>Đục</td></tr></table>Tiến hành thí nghiệm tương tự đối với chymotrypsin (một loại enzyme), thu được đồ thị sau:<br><img src='file/hy-p2-cau-04.png' class='mt-4 mb-4 w-full max-w-lg mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Cho các phát biểu sau:", "options": [], "propositions": ["a) Albumin là protein dạng sợi, không tan trong nước nên ban đầu dung dịch bị đục.", "b) Pepsin hoạt động tốt nhất ở pH = 2.", "c) Từ kết quả thí nghiệm thì enzyme pepsin và chymotrypsin đều hoạt động tốt trong môi trường acid.", "d) Ở ống nghiệm 3, nếu thay Pepsin thành Chymotrypsin thì hiện tượng quan sát được là “từ đục thành trong” sau thí nghiệm."], "correctAnswer": {"0": "false", "1": "true", "2": "false", "3": "true"}},
        {"id": 1723, "type": "fill_blank", "content": "Phần III - Câu 1. Trên nhãn chai dịch truyền tĩnh mạch sodium chloride và glucose (dung dịch X) ghi các thông tin như hình bên.<br>Cứ 500 mL dung dịch chứa: $NaCl$ 4,5 gam; Glucose 25 gam; Nước cất pha tiêm vừa đủ.<br>Nếu thêm b (L) dung dịch $HCl$ aM vào 500 mL dung dịch X thu được dung dịch Y (trong đó nồng độ của $HCl$ là 0,01M, biết nồng độ ion $Cl^-$ trong X và Y bằng nhau). Thể tích dung dịch $HCl$ đã dùng (mL) là bao nhiêu? (làm tròn đến hàng phần mười).", "correctAnswer": "34,8"},
        {"id": 1724, "type": "fill_blank", "content": "Phần III - Câu 2. Trong công nghiệp, giấm ăn được sản xuất bằng phương pháp lên men theo sơ đồ sau:<br>$(C_6H_{10}O_5)_n \\xrightarrow{H_1=60\\%} C_6H_{12}O_6 \\xrightarrow{H_2=50\\%} 2C_2H_5OH \\xrightarrow{H_3=50\\%} 2CH_3COOH$<br>Từ 16,875 tấn bột sắn (chứa 80% tinh bột, còn lại là tạp chất trơ) sản xuất được 30 tấn dung dịch acetic acid có nồng độ a%. Tính giá trị của a? (Làm tròn kết quả đến hàng phần trăm).", "correctAnswer": "5"},
        {"id": 1725, "type": "fill_blank", "content": "Phần III - Câu 3. Độ cứng tạm thời của nước máy là 5 milimol ($Ca^{2+}$, $Mg^{2+}$) trong 1 lít nước. Biết rằng tổng số gam muối calcium hydrogencarbonate và magnesium hydrogencarbonate trong 1 m³ nước máy trên là 0,77 kg. Để làm kết tủa hết các ion calcium và magnesium có trong 1 lít nước máy này thì cần tối đa bao nhiêu gam calcium hydroxide? (Làm tròn kết quả đến hàng phần trăm).", "correctAnswer": "0,56"},
        {"id": 1726, "type": "fill_blank", "content": "Phần III - Câu 4. Amine X no, đơn chức, mạch hở, trong phân tử có phần trăm khối lượng nitrogen bằng 23,73%. Có bao nhiêu đồng phân cấu tạo của X?", "correctAnswer": "4"},
        {"id": 1727, "type": "fill_blank", "content": "Phần III - Câu 5. Chất béo không bão hòa A có công thức dạng khung phân tử như hình dưới đây:<br><img src='file/hy-p3-cau-05.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Thủy phân chất béo A trong môi trường acid, thu được bao nhiêu acid béo khác nhau?", "correctAnswer": "3"},
        {"id": 1728, "type": "fill_blank", "content": "Phần III - Câu 6. Nescafe đã sản xuất thành công lon coffee tự làm nóng. Để làm nóng coffee, chỉ cần ấn nút (trên lon) để trộn nguyên liệu gồm dung dịch $KOH$ hoặc $NaOH$ rất loãng và $CaO$; 210 mL coffee trong lon sẽ được hâm nóng đến khoảng 40°C. Giả sử nhiệt dung riêng của coffee là 4,18 J/g.K (Nhiệt dung riêng là nhiệt lượng cần cung cấp để 1 gam chất tăng lên 1°C). Cho $\\Delta_fH^\\circ_{298}$ (kJ/mol) của $CaO$, $H_2O(l)$, $Ca(OH)_2$ lần lượt là -635; -286; -985; các giá trị này không đổi trong khoảng nhiệt độ đang xét. Nhiệt tỏa ra từ phản ứng thất thoát vào sản phẩm, vỏ hộp và môi trường là 20%. Tính khối lượng $CaO$ theo gam cần cung cấp để làm nóng 210 mL coffee từ 10°C đến 40°C (d = 1,0 g/mL). (làm tròn kết quả đến hàng phần chục).", "correctAnswer": "28,8"},
    ],
    thpt_cva_01: [
        {"id": 1801, "type": "multiple_choice", "content": "Phần I - Câu 1. Trong công nghiệp, sodium hydroxide được sản xuất bằng phương pháp điện phân dung dịch sodium chloride có màng ngăn xốp. Bằng phương pháp này, người ta cũng thu được khí chlorine. Chất khí này được làm khô (loại bỏ hơi nước) rồi hóa lỏng để làm nguyên liệu quan trọng cho nhiều ngành công nghiệp chế biến và sản xuất hóa chất. Chất nào sau đây phù hợp để làm khô khí chlorine?", "options": ["A. Dung dịch nước vôi trong.", "B. Sulfuric acid 98%.", "C. Calcium oxide khan.", "D. Sodium hydroxide khan."], "correctAnswer": "B"},
        {"id": 1802, "type": "multiple_choice", "content": "Phần I - Câu 2. Sulfur dioxide là hóa chất có nhiều ứng dụng trong công nghiệp (sản xuất sulfuric acid, tẩy trắng bột giấy, đường). Ở điều kiện chuẩn, 1 mol sulfur phản ứng hết với oxygen theo phương trình $S(r) + O_2(g) \\rightarrow SO_2(g)$ tỏa ra một lượng nhiệt là 296,9 kJ.<br>(a) Biến thiên enthalpy chuẩn của phản ứng là 296,9 kJ.<br>(b) Enthalpy tạo thành chuẩn của sulfur dioxide bằng -296,9 kJ/mol.<br>(c) Sulfur dioxide vừa có thể là chất khử, vừa có thể là chất oxi hóa tùy thuộc phản ứng.<br>(d) 0,5 mol sulfur tác dụng hết với oxygen giải phóng 148,45 kJ năng lượng dưới dạng nhiệt.<br>Trong các phát biểu trên đây, có bao nhiêu phát biểu đúng?", "options": ["A. 1.", "B. 3.", "C. 4.", "D. 2."], "correctAnswer": "B"},
        {"id": 1803, "type": "multiple_choice", "content": "Phần I - Câu 3. Đem giã nát củ nghệ rồi ngâm với ethanol nóng, sau đó lọc bỏ phần bã, lấy dung dịch nước lọc cô để làm bay hơi bớt dung môi, phần dung dịch còn lại được làm lạnh, để yên một thời gian rồi lọc lấy kết tủa màu vàng là curcumin. Hãy cho biết trong các quá trình trên người ta đã sử dụng kĩ thuật tinh chế nào để lấy được curcumin từ củ nghệ tươi?", "options": ["A. Chiết, chưng cất và sắc kí.", "B. Chiết và kết tinh.", "C. Chiết và chưng cất.", "D. Chiết, chưng cất và kết tinh."], "correctAnswer": "B"},
        {"id": 1804, "type": "multiple_choice", "content": "Phần I - Câu 4. Chất X có công thức phân tử $C_4H_8O_2$. Khi X tác dụng với dung dịch NaOH sinh ra chất Y có công thức $C_2H_3O_2Na$. Công thức cấu tạo của X là", "options": ["A. $HCOOC_3H_7$.", "B. $HCOOC_3H_5$.", "C. $CH_3COOC_2H_5$.", "D. $C_2H_5COOCH_3$."], "correctAnswer": "C"},
        {"id": 1805, "type": "multiple_choice", "content": "Phần I - Câu 5. R-45B là một chất làm lạnh thế hệ mới sẽ thay thế các chất làm lạnh không thân thiện với môi trường, ảnh hưởng đến tầng ozone. R-45B chứa hỗn hợp gồm difluoromethane và 2,3,3,3-tetrafluoropropene. Công thức của các dẫn xuất halogen có trong R-45B là:", "options": ["A. $CH_2F_2$, $C_3H_2F_6$.", "B. $CH_4F_2$, $C_3H_2F_4$.", "C. $CH_4F_2$, $C_3H_4F_4$.", "D. $CH_2F_2$, $C_3H_2F_4$."], "correctAnswer": "D"},
        {"id": 1806, "type": "multiple_choice", "content": "Phần I - Câu 6. Từ tinh dầu quế, người ta tách được hợp chất cinnamaldehyde có mùi thơm đặc trưng tồn tại dạng trans. Cinnamaldehyde có phản ứng với thuốc thử Tollens, làm mất màu dung dịch $Br_2/CCl_4$, khi bị oxi hoá bằng dung dịch $KMnO_4/H_2SO_4$ đun nóng thu được benzoic acid. Cho các cấu tạo:<br><img src='file/cva-cau-06.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Công thức của cinnamaldehyde là", "options": ["A. (1).", "B. (2).", "C. (3).", "D. (4)."], "correctAnswer": "D"},
        {"id": 1807, "type": "multiple_choice", "content": "Phần I - Câu 7. Hợp chất A là một amino acid. Phổ MS của ester B (được điều chế từ A và methanol) xuất hiện peak của ion phân tử $[M^+]$ có giá trị m/z = 89. Công thức cấu tạo thu gọn của A là", "options": ["A. $H_2NCH(CH_3)COOH$.", "B. $H_2NCH_2COOH$.", "C. $H_2NCH(CH_3)COOCH_3$.", "D. $H_2NCH_2COOCH_3$."], "correctAnswer": "B"},
        {"id": 1808, "type": "multiple_choice", "content": "Phần I - Câu 8. Chất X có màu trắng, dạng sợi, không mùi vị, không tan trong nước, là thành phần chính tạo nên màng tế bào thực vật. Chất X là", "options": ["A. glucose.", "B. saccharose.", "C. tinh bột.", "D. cellulose."], "correctAnswer": "D"},
        {"id": 1809, "type": "multiple_choice", "content": "Phần I - Câu 9. Trong công nghiệp, sulfuric acid được sản xuất từ quặng pyrite sắt có thành phần chính là $FeS_2$ theo sơ đồ sau: $FeS_2 \\rightarrow SO_2 \\rightarrow SO_3 \\rightarrow H_2SO_4$. Trong sơ đồ này, số phản ứng oxi hóa khử là", "options": ["A. 1.", "B. 2.", "C. 0.", "D. 3."], "correctAnswer": "B"},
        {"id": 1810, "type": "multiple_choice", "content": "Phần I - Câu 10. Trong các phản ứng hữu cơ thường có sự tạo thành các tiểu phân trung gian hoạt động như gốc tự do, carbanion, carbocation. Carbocation là ion mang điện tích dương trên nguyên tử carbon. Có bao nhiêu carbocation trong số các tiểu phân $(CH_3)_3C^+$; $(CH_3)_2C^-H$, $\\bullet CH_3$ và $(CH_3)_2C^+H$?", "options": ["A. 3.", "B. 2.", "C. 1.", "D. 4."], "correctAnswer": "B"},
        {"id": 1811, "type": "multiple_choice", "content": "Phần I - Câu 11. Cho bảng thông tin về tính chất vật lí của một số alcohol như sau<br><table class='w-full max-w-2xl mx-auto my-4 border-collapse text-center'><tr><th class='border border-gray-300 px-3 py-2'>Alcohol</th><th class='border border-gray-300 px-3 py-2'>D (g/mL)</th><th class='border border-gray-300 px-3 py-2'>Độ tan trong nước ở 25°C (g/100g $H_2O$)</th></tr><tr><td class='border border-gray-300 px-3 py-2'>$CH_3OH$</td><td class='border border-gray-300 px-3 py-2'>0,701</td><td class='border border-gray-300 px-3 py-2'>$\\infty$</td></tr><tr><td class='border border-gray-300 px-3 py-2'>$CH_3CH_2OH$</td><td class='border border-gray-300 px-3 py-2'>0,789</td><td class='border border-gray-300 px-3 py-2'>$\\infty$</td></tr><tr><td class='border border-gray-300 px-3 py-2'>$CH_3CH_2CH_2OH$</td><td class='border border-gray-300 px-3 py-2'>0,804</td><td class='border border-gray-300 px-3 py-2'>$\\infty$</td></tr><tr><td class='border border-gray-300 px-3 py-2'>$CH_3[CH_2]_3OH$</td><td class='border border-gray-300 px-3 py-2'>0,809</td><td class='border border-gray-300 px-3 py-2'>7,4</td></tr><tr><td class='border border-gray-300 px-3 py-2'>$HOCH_2CH_2OH$</td><td class='border border-gray-300 px-3 py-2'>1,114</td><td class='border border-gray-300 px-3 py-2'>$\\infty$</td></tr><tr><td class='border border-gray-300 px-3 py-2'>$HOCH_2CHOHCH_2OH$</td><td class='border border-gray-300 px-3 py-2'>1,261</td><td class='border border-gray-300 px-3 py-2'>$\\infty$</td></tr></table>Theo bảng trên, số alcohol nhẹ hơn nước đồng thời tan vô hạn trong nước là", "options": ["A. 3.", "B. 4.", "C. 5.", "D. 2."], "correctAnswer": "A"},
        {"id": 1812, "type": "multiple_choice", "content": "Phần I - Câu 12. Poly(ethylene terephthalate) (viết tắt là PET) là một polymer được điều chế từ terephthalic acid và ethylene glycol. PET được sử dụng để sản xuất tơ, chai đựng nước uống, hộp đựng thực phẩm. Cho các phát biểu sau:<br>a) Tơ được chế tạo từ PET thuộc loại tơ tổng hợp.<br>b) PET thuộc loại polyester.<br>c) Poly(ethylene terephthalate) được điều chế bằng phản ứng trùng hợp các monomer tương ứng.<br>d) Trong một mắt xích PET, phần trăm khối lượng carbon là 62,5%.<br>Số phát biểu đúng là", "options": ["A. 2.", "B. 4.", "C. 1.", "D. 3."], "correctAnswer": "D"},
        {"id": 1813, "type": "multiple_choice", "content": "Phần I - Câu 13. Chất giặt rửa tự nhiên như bồ hòn, bồ kết có đặc điểm chủ yếu nào sau đây", "options": ["A. Lành tính, không gây kích ứng da, không gây ô nhiễm môi trường.", "B. Gây ô nhiễm môi trường đáng kể.", "C. Giá thành cao.", "D. Rẻ tiền, dễ kiếm nên dễ sản xuất ở quy mô công nghiệp."], "correctAnswer": "A"},
        {"id": 1814, "type": "multiple_choice", "content": "Phần I - Câu 14. Bảng dưới đây ghi lại hiện tượng khi làm thí nghiệm với các chất glucose, fructose, saccharose, amylose ở dạng dung dịch với dung môi nước được kí hiệu ngẫu nhiên không theo thứ tự là X, Y, Z, T:<br>Các chất X, Y, Z, T lần lượt là:<br><table class='w-full max-w-2xl mx-auto my-4 border-collapse text-center'><tr><th class='border border-gray-300 px-3 py-2'>Thuốc thử</th><th class='border border-gray-300 px-3 py-2'>X</th><th class='border border-gray-300 px-3 py-2'>Y</th><th class='border border-gray-300 px-3 py-2'>Z</th><th class='border border-gray-300 px-3 py-2'>T</th></tr><tr><td class='border border-gray-300 px-3 py-2'>$AgNO_3/NH_3$</td><td class='border border-gray-300 px-3 py-2'>Không hiện tượng</td><td class='border border-gray-300 px-3 py-2'>$Ag\\downarrow$</td><td class='border border-gray-300 px-3 py-2'>Không hiện tượng</td><td class='border border-gray-300 px-3 py-2'>$Ag\\downarrow$</td></tr><tr><td class='border border-gray-300 px-3 py-2'>$Cu(OH)_2$</td><td class='border border-gray-300 px-3 py-2'>Không tan</td><td class='border border-gray-300 px-3 py-2'>Xanh lam</td><td class='border border-gray-300 px-3 py-2'>Xanh lam</td><td class='border border-gray-300 px-3 py-2'>Xanh lam</td></tr><tr><td class='border border-gray-300 px-3 py-2'>Nước bromine</td><td class='border border-gray-300 px-3 py-2'>Không mất màu</td><td class='border border-gray-300 px-3 py-2'>Mất màu</td><td class='border border-gray-300 px-3 py-2'>Không mất màu</td><td class='border border-gray-300 px-3 py-2'>Không mất màu</td></tr><tr><td class='border border-gray-300 px-3 py-2'>$I_2$</td><td class='border border-gray-300 px-3 py-2'>Chuyển xanh tím</td><td class='border border-gray-300 px-3 py-2'>Không hiện tượng</td><td class='border border-gray-300 px-3 py-2'>Không hiện tượng</td><td class='border border-gray-300 px-3 py-2'>Không hiện tượng</td></tr></table>", "options": ["A. saccharose, amylose, glucose, fructose.", "B. amylose, glucose, saccharose, fructose.", "C. glucose, fructose, saccharose, amylose.", "D. amylose, fructose, saccharose, glucose."], "correctAnswer": "B"},
        {"id": 1815, "type": "multiple_choice", "content": "Phần I - Câu 15. Liên kết trong phân tử nào dưới đây không được hình thành do sự xen phủ giữa các orbital cùng loại (ví dụ cùng là orbital s, hoặc cùng là orbital p)?", "options": ["A. $Cl_2$.", "B. $H_2$.", "C. $N_2$.", "D. $NH_3$."], "correctAnswer": "D"},
        {"id": 1816, "type": "multiple_choice", "content": "Phần I - Câu 16. Nồng độ carbon dioxide trong khí quyển đã tăng khoảng 20% trong thế kỉ qua. Giả sử đại dương của Trái đất tiếp xúc với khí carbon dioxide trong khí quyển, lượng carbon dioxide tăng lên có thể ảnh hưởng như thế nào đến pH của các đại dương trên thế giới?", "options": ["A. pH tăng sau đó giữ nguyên.", "B. pH tăng.", "C. pH giảm.", "D. pH giữ nguyên."], "correctAnswer": "C"},
        {"id": 1817, "type": "multiple_choice", "content": "Phần I - Câu 17. Histamine là một amine tự nhiên được tìm thấy trong cơ thể người và nhiều loài động vật. Histamine tồn tại một trong hai dạng, dạng dự trữ ở khắp các mô trong cơ thể hoặc dạng tự do. Một trong những tác động của histamine là gây viêm, dị ứng. Khi cơ thể gặp tình huống gây kích thích (dị ứng thời tiết, thực phẩm, hoá chất,…), histamine chuyển thành dạng tự do, gây ra các triệu chứng sưng, đỏ, ngứa. Điều này giúp cơ thể chống lại các tác nhân gây hại bằng cách kích thích hệ thống miễn dịch của cơ thể.<br><img src='file/cva-cau-17.png' class='mt-4 mb-4 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Công thức phân tử của histamine là", "options": ["A. $C_5H_9N_3$.", "B. $C_5H_{11}N_3$.", "C. $C_5H_6N_3$.", "D. $C_7H_9N_3$."], "correctAnswer": "A"},
        {"id": 1818, "type": "multiple_choice", "content": "Phần I - Câu 18. Polystyrene (PS) là chất nhiệt dẻo thường được sử dụng để sản xuất đồ nhựa như: cốc, chén dùng một lần hoặc hộp đựng thức ăn mang về tại các cửa hàng. Monomer được dùng để điều chế PS là", "options": ["A. $CH_2=CH_2$.", "B. $CH_2=CH-CH=CH_2$.", "C. $C_6H_5CH=CH_2$.", "D. $CH_2=CH-CH_3$."], "correctAnswer": "C"},
        {"id": 1819, "type": "true_false", "content": "Phần II - Câu 1. Trong phòng thí nghiệm, học sinh tiến hành chuẩn độ dung dịch NaOH chưa biết chính xác nồng độ (x M) bằng dung dịch chuẩn HCl 0,10M với chất chỉ thị phenolphthalein.<br><b>Bước 1:</b> Burette (loại 25 ml) đã được đổ đầy đến vạch 0 bằng dung dịch NaOH và chắc chắn không còn bọt khí trong burette. Cho 10 ml dung dịch chuẩn HCl vào bình tam giác (loại 100 mL), thêm 2 giọt chỉ thị phenolphthalein (loại 1% pha trong cồn).<br><b>Bước 2:</b> Mở khóa burette để dung dịch NaOH trong burette chảy từ từ vào bình tam giác, đồng thời lắc đều bình. Đến khi dung dịch ở bình tam giác chuyển từ không màu sang màu hồng nhạt bền trong ít nhất 20 giây thì kết thúc chuẩn độ (khóa burette). Ghi lại thể tích dung dịch NaOH đã dùng, lặp lại thí nghiệm ít nhất 3 lần.<br><img src='file/cva-p2-cau-01.png' class='mt-4 mb-4 w-full max-w-xs mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Kết quả như sau:<br><table class='w-full max-w-2xl mx-auto my-4 border-collapse text-center'><tr><th class='border border-gray-300 px-3 py-2'>Thí nghiệm</th><th class='border border-gray-300 px-3 py-2'>Lần 1</th><th class='border border-gray-300 px-3 py-2'>Lần 2</th><th class='border border-gray-300 px-3 py-2'>Lần 3</th></tr><tr><td class='border border-gray-300 px-3 py-2'>Thể tích dung dịch NaOH (mL)</td><td class='border border-gray-300 px-3 py-2'>9,1</td><td class='border border-gray-300 px-3 py-2'>9,0</td><td class='border border-gray-300 px-3 py-2'>9,2</td></tr></table>Cho các phát biểu sau:", "options": [], "propositions": ["a) Ở bước 2, pH của dung dịch trong bình tam giác tăng dần trong quá trình chuẩn độ.", "b) Ở bước 2, dung dịch trong bình tam giác chuyển từ không màu sang màu hồng nhạt là do phản ứng chuẩn độ sinh ra sản phẩm NaCl tạo màu hồng nhạt.", "c) Khi chuẩn độ, dung dịch NaOH được nhỏ trực tiếp vào bình tam giác từ dụng cụ kí hiệu là (B) được minh họa ở hình bên.", "d) Giá trị của x là 0,11. (Kết quả các phép tính trung gian không được làm tròn, chỉ kết quả cuối cùng được làm tròn đến hàng phần trăm)."], "correctAnswer": {"0": "true", "1": "false", "2": "false", "3": "true"}},
        {"id": 1820, "type": "true_false", "content": "Phần II - Câu 2. Thủy phân hoàn toàn một hexapeptide M thu được Ala, Arg, Glu, Ile, Phe và Tyr. Các peptide E (chứa Phe, Arg) và G (chứa Arg, Ile, Phe) được tạo thành trong số các sản phẩm thủy phân không hoàn toàn M. Dùng 2,4-dinitrofluorobenzene xác định được amino acid Ala. Thủy phân M nhờ trypsine thu được tripeptide X (chứa Ala, Arg, Tyr) và một tripeptide Y. Biết thuốc thử 2,4-dinitrofluorobenzene dùng để xác định amino acid đầu N, trypsine là enzyme đặc hiệu xúc tác cho phản ứng thủy phân liên kết peptide bằng cách tác động lên đầu các nhóm carboxyl của các amino acid cơ bản như Lys và Arg. Cho các phát biểu sau:", "options": [], "propositions": ["a) Thứ tự liên kết của các amino acid trong M là Ala-Tyr-Arg-Phe-Ile-Glu.", "b) Amino acid đầu N của hexapeptide M là Ala.", "c) Tripeptide Y chứa Glu, Ile, Phe.", "d) Amino acid đầu C của hexapeptide M là Arg."], "correctAnswer": {"0": "true", "1": "true", "2": "true", "3": "false"}},
        {"id": 1821, "type": "true_false", "content": "Phần II - Câu 3. Trong công nghiệp, acetone được điều chế bằng cách oxi hóa cumene nhờ oxygen, sau đó thuỷ phân trong dung dịch $H_2SO_4$ loãng:<br><img src='file/cva-p2-cau-03.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Để thu được 87 gam acetone thì lượng cumene cần dùng (giả sử hiệu suất điều chế $H = 80\\%$) là m gam. Cho các phát biểu sau:", "options": [], "propositions": ["a) Cumene còn có tên gọi khác là propylbenzene.", "b) Trong phản ứng trên, cumene đóng vai trò là chất khử.", "c) Ngoài sản phẩm là acetone, còn thu được chất hữu cơ là benzyl alcohol.", "d) Giá trị của m = 225."], "correctAnswer": {"0": "false", "1": "true", "2": "false", "3": "true"}},
        {"id": 1822, "type": "true_false", "content": "Phần II - Câu 4. Limonene là một monoterpene lỏng không màu, là thành phần chính (chiếm khoảng 67 - 80%) trong tinh dầu bưởi. Limonene có tác dụng giảm đau đầu, tăng cường hệ miễn dịch, khử trùng, bảo quản thực phẩm… Một nhóm học sinh thực hiện tách tinh dầu bưởi trong phòng thí nghiệm theo các bước như sau:<br><img src='file/cva-p2-cau-04.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br><b>Bước 1:</b> Lấy 300 gam phần màu xanh của vỏ bưởi, cắt nhỏ, cho vào bình cầu có nhánh (không quá 2/3 dung tích bình). Cho nước vào bình cấp hơi nước và lắp dụng cụ như hình bên.<br><b>Bước 2:</b> Thực hiện chưng cất lôi cuốn hơi nước trong 2,5 giờ bằng cách đun sôi bình cấp hơi nước để hơi nước đi qua bình chứa vỏ bưởi, cuốn theo tinh dầu và ngưng tụ ở ống sinh hàn.<br><b>Bước 3:</b> Cho toàn bộ chất lỏng trong bình tam giác vào phễu chiết, thêm dung dịch NaCl bão hòa vào phễu chiết, lắc đều. Đặt phễu chiết lên giá đỡ 10 phút, tách lấy lớp tinh dầu phía trên vào bình tam giác khô.<br><b>Bước 4:</b> Cho vào bình tam giác chứa tinh dầu một lượng vừa đủ $MgSO_4$ khan, lắc đều đến khi chất lỏng trong suốt, gạn lấy tinh dầu bưởi.<br>Cho các phát biểu sau:", "options": [], "propositions": ["a) $MgSO_4$ khan sử dụng trong bước 4 có tác dụng hút nước để làm khô tinh dầu bưởi.", "b) Ở bước 3, thêm dung dịch NaCl bão hòa vào phễu chiết là để làm tăng khả năng hòa tan của tinh dầu bưởi trong nước.", "c) Phương pháp chưng cất lôi cuốn hơi nước dùng để tách tinh dầu bưởi ra khỏi hỗn hợp do tinh dầu bưởi không tan trong nước và dễ bay hơi với hơi nước.", "d) Ở bước 3, đặt phễu chiết lên giá đỡ 10 phút nhằm mục đích để phần tinh dầu bưởi còn phân bố trong nước di chuyển xuống lớp tinh dầu ở phía dưới."], "correctAnswer": {"0": "true", "1": "false", "2": "true", "3": "false"}},
        {"id": 1823, "type": "fill_blank", "content": "Phần III - Câu 1. Methyl salicylate dùng làm thuốc xoa bóp giảm đau, được điều chế theo phản ứng sau:<br><img src='file/cva-p3-cau-01.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Để sản xuất 1 triệu tuýp thuốc xoa bóp giảm đau cần tối thiểu m tấn salicylic acid. Biết mỗi tuýp thuốc chứa 2,7 gam methyl salicylate và hiệu suất phản ứng tính theo salicylic acid là 75%. Giá trị của m là bao nhiêu? (chỉ làm tròn kết quả cuối cùng đến hàng phần mười).", "correctAnswer": "3,3"},
        {"id": 1824, "type": "fill_blank", "content": "Phần III - Câu 2. Cho 3 carbohydrate sau: saccharose, amylose và cellulose. Có bao nhiêu carbohydrate trong số 3 chất trên được tạo thành chỉ từ các đơn vị glucose?.", "correctAnswer": "2"},
        {"id": 1825, "type": "fill_blank", "content": "Phần III - Câu 3. Formaldehyde là một hoá chất quan trọng, có thể điều chế bằng phương pháp dehydrogen hoá methanol:<br>$CH_3OH(g)$ (700°C, xt) $\\rightarrow HCH=O(g) + H_2(g)$ $\\Delta_rH^0_{298} = 84,2$ kJ (1).<br>Không khí được dẫn vào hệ và sau phản ứng (1) xảy ra phản ứng sau:<br>$H_2(g) + \\dfrac{1}{2}O_2(g) \\rightarrow H_2O(g)$ $\\Delta_rH^0_{298} = -241,8$ kJ (2).<br>Tính tỉ lệ mol (methanol: oxygen) đưa vào để nhiệt độ hệ phản ứng được duy trì ở 700°C. (chỉ làm tròn kết quả cuối cùng đến hàng phần trăm).", "correctAnswer": "5,74"},
        {"id": 1826, "type": "fill_blank", "content": "Phần III - Câu 4. Mùi tanh của cá là do hỗn hợp các amine (nhiều nhất là trimethylamine) gây nên. Trimethylamine là amine bậc mấy?.", "correctAnswer": "3"},
        {"id": 1827, "type": "fill_blank", "content": "Phần III - Câu 5. Cho công thức của các polymer được đánh số thứ tự từ 1 tới 4 dưới đây: $[-CH_2-CHCl-]_n$ (1); $[-C_6H_3(OH)-CH_2-]_n$ (2); $[-CH_2-CH_2-]_n$ (3); $[-CH_2-C(COOCH_3)(CH_3)-]_n$ (4).<br>Gán số thứ tự các polymer theo thứ tự kí hiệu: PPF, PMMA, PVC, PE và sắp xếp theo trình tự thành dãy bốn số (Ví dụ: 1234, 4321…).", "correctAnswer": "2413"},
        {"id": 1828, "type": "fill_blank", "content": "Phần III - Câu 6. Hỗn hợp X gồm $N_2$ và $H_2$ có tỉ lệ mol tương ứng là 1: 4. Nung nóng X trong bình kín ở nhiệt độ khoảng 450°C có bột Fe xúc tác, thu được hỗn hợp khí Y có tỉ khối so với $H_2$ bằng 4. Hiệu suất của phản ứng tổng hợp $NH_3$ là x %, giá trị của x là bao nhiêu?", "correctAnswer": "25"},
    ],
    thpt_lthn_01: [
        {"id": 1901, "type": "multiple_choice", "content": "Phần I - Câu 1. Số oxi hóa của nguyên tử S trong phân tử $SO_2$ là:", "options": ["A. -2.", "B. +4.", "C. +2.", "D. +6."], "correctAnswer": "B"},
        {"id": 1902, "type": "multiple_choice", "content": "Phần I - Câu 2. Liên kết giữa hai nguyên tử nitrogen trong phân tử $N_2$ là:", "options": ["A. liên kết đơn.", "B. liên kết xích ma.", "C. liên kết ba.", "D. liên kết đôi."], "correctAnswer": "C"},
        {"id": 1903, "type": "multiple_choice", "content": "Phần I - Câu 3. Xà phòng hóa hoàn toàn ester X có công thức phân tử $C_4H_8O_2$ bằng dung dịch NaOH dư thu được muối Y và alcohol Z. Từ Z có thể điều chế trực tiếp ra acetic acid nhờ xúc tác men giấm, ở 25°C đến 30°C. Công thức cấu tạo thu gọn của X là:", "options": ["A. $HCOOCH_2CH_2CH_3$.", "B. $HCOOCH(CH_3)_2$.", "C. $CH_3COOC_2H_5$.", "D. $CH_3CH_2COOCH_3$."], "correctAnswer": "C"},
        {"id": 1904, "type": "multiple_choice", "content": "Phần I - Câu 4. Acetic acid được sử dụng rộng rãi để điều chế polymer, tổng hợp hương liệu,… Trong công nghiệp, acetic acid được tổng hợp từ nguồn khí than theo các phản ứng hóa học sau:<br>(1) $CO + 2H_2$ (xt, t°) $\\rightarrow CH_3OH$<br>(2) $CH_3OH + CO$ (xt, t°) $\\rightarrow CH_3COOH$<br>Hiệu suất của mỗi phản ứng đều đạt 90%. Cần sử dụng a kg khí CO và b kg khí $H_2$ để sản xuất được 2430 lít acetic acid (D = 1,05 kg/L). Tổng (a + b) bằng bao nhiêu?", "options": ["A. 3094.", "B. 3821.", "C. 2432.", "D. 3003."], "correctAnswer": "D"},
        {"id": 1905, "type": "multiple_choice", "content": "Phần I - Câu 5. Cho các phát biểu sau:<br>(a) Nước quả chanh khử được mùi tanh của cá.<br>(b) Đậu phụ (đậu hũ) là sản phẩm của quá trình đông tụ protein có trong sữa hạt đậu nành.<br>(c) Lòng trắng trứng tác dụng với $Cu(OH)_2$ tạo dung dịch màu xanh.<br>(d) Aniline có tính base nên làm chuyển màu quỳ tím.<br>(e) Dùng phản ứng màu biuret phân biệt được Gly–Ala với Gly–Ala–Gly.<br>Số phát biểu đúng là:", "options": ["A. 2.", "B. 3.", "C. 5.", "D. 4."], "correctAnswer": "B"},
        {"id": 1906, "type": "multiple_choice", "content": "Phần I - Câu 6. Biogas (khí sinh học) là hỗn hợp khí được tạo ra từ quá trình phân hủy các chất hữu cơ như phân động vật, chất thải thực vật trong môi trường kị khí (không có oxygen). Thành phần chủ yếu của biogas là methane. Công thức phân tử của methane là:", "options": ["A. $CH_4$.", "B. $C_3H_6$.", "C. $C_2H_4$.", "D. $C_2H_2$."], "correctAnswer": "A"},
        {"id": 1907, "type": "multiple_choice", "content": "Phần I - Câu 7. Hợp chất nào sau đây là amino acid?", "options": ["A. $H_2NCH(CH_3)COOH$.", "B. $CH_3NHCH_2CH_3$.", "C. $H_2NCH_2COOCH_3$.", "D. $HOCH_2COOH$."], "correctAnswer": "A"},
        {"id": 1908, "type": "multiple_choice", "content": "Phần I - Câu 8. Tại các tế bào trong cơ thể, glucose sẽ được oxi hóa nhờ oxygen, quá trình này giải phóng $CO_2$, $H_2O$ đồng thời giải phóng năng lượng để cung cấp cho cơ thể hoạt động. Khi vận động mạnh và không đủ oxygen thì cơ thể sẽ chuyển hóa glucose thành lactic acid từ các tế bào (lactic acid tạo thành từ quá trình này sẽ gây mỏi cơ) theo phương trình sau: $C_6H_{12}O_6(aq) \\rightarrow 2C_3H_6O_3(aq)$ (1) $\\Delta_rH^0_{298} = -150$ kJ. Phản ứng (1) là phản ứng:", "options": ["A. thu nhiệt.", "B. có sự hấp thụ nhiệt từ môi trường.", "C. tỏa nhiệt.", "D. không có sự thay đổi năng lượng."], "correctAnswer": "C"},
        {"id": 1909, "type": "multiple_choice", "content": "Phần I - Câu 9. Chất nào dưới đây không phản ứng với dung dịch NaOH?", "options": ["A. Ethanol.", "B. Chloroethane.", "C. Ethanoic acid.", "D. Phenol."], "correctAnswer": "A"},
        {"id": 1910, "type": "multiple_choice", "content": "Phần I - Câu 10. Pha loãng dung dịch $H_2SO_4$ đặc bằng cách nào sau đây là đúng?", "options": ["A. Rót nhanh acid vào nước và khuấy đều.", "B. Rót nhanh nước vào acid và khuấy đều.", "C. Rót từ từ acid vào nước và khuấy đều.", "D. Rót từ từ nước vào acid và khuấy đều."], "correctAnswer": "C"},
        {"id": 1911, "type": "multiple_choice", "content": "Phần I - Câu 11. Hợp chất nào sau đây thuộc loại dẫn xuất halogen của hydrocarbon?", "options": ["A. $C_2H_7N$.", "B. $C_6H_6O$.", "C. $HIO_4$.", "D. $C_2H_5Cl$."], "correctAnswer": "D"},
        {"id": 1912, "type": "multiple_choice", "content": "Phần I - Câu 12. Một hộ gia đình sử dụng m kg gạo tẻ (chứa 70% tinh bột) để nấu rượu theo phương pháp truyền thống. Sau các công đoạn của quá trình sản xuất thu được 16,1 lít rượu 40°. Biết hiệu suất của cả quá trình là 72% và khối lượng riêng của ethyl alcohol là 0,8 g/mL. Giá trị của m là", "options": ["A. 12,96.", "B. 20,00.", "C. 14,40.", "D. 18,00."], "correctAnswer": "D"},
        {"id": 1913, "type": "multiple_choice", "content": "Phần I - Câu 13. Carbohydrate nào sau đây có trong hoa quả, rau, củ, đặc biệt có nhiều trong thân cây mía, củ cải đường và hoa thốt nốt?", "options": ["A. Cellulose.", "B. Fructose.", "C. Glucose.", "D. Saccharose."], "correctAnswer": "D"},
        {"id": 1914, "type": "multiple_choice", "content": "Phần I - Câu 14. Ở điều kiện chuẩn, biến thiên enthalpy của phản ứng $SO_2(g) + \\dfrac{1}{2}O_2(g) \\rightarrow SO_3(l)$ là bao nhiêu? Biết $\\Delta_fH^0_{298}$ của $SO_2(g)$ là $-296,8$ kJ/mol, của $SO_3(l)$ là $-441,0$ kJ/mol.", "options": ["A. +144,2 kJ.", "B. $-155,2$ kJ.", "C. +155,2 kJ.", "D. $-144,2$ kJ."], "correctAnswer": "D"},
        {"id": 1915, "type": "multiple_choice", "content": "Phần I - Câu 15. Trong cơ thể người, hemoglobin (Hb) kết hợp oxygen theo phản ứng thuận nghịch được biểu diễn như sau: $Hb + O_2 \\rightleftharpoons HbO_2$ (1). Phát biểu nào sau đây không đúng?", "options": ["A. Khi đến các mô, nồng độ oxygen thấp, cân bằng (1) theo chiều nghịch.", "B. Ở trạng thái cân bằng, nồng độ các chất trong cân bằng (1) không thay đổi.", "C. Khi lên núi cao, không khí loãng hơn nên lượng $HbO_2$ tăng lên.", "D. Ở phổi, nồng độ oxygen lớn, cân bằng (1) dịch chuyển theo chiều thuận."], "correctAnswer": "C"},
        {"id": 1916, "type": "multiple_choice", "content": "Phần I - Câu 16. Amine nào sau đây là amine bậc hai?", "options": ["A. N-methylethanamine.", "B. Propane-2-amine.", "C. Trimethylamine.", "D. Propan-1-amine."], "correctAnswer": "A"},
        {"id": 1917, "type": "multiple_choice", "content": "Phần I - Câu 17. Cho cân bằng hóa học sau: $N_2(g) + 3H_2(g) \\rightleftharpoons 2NH_3(g)$ (1) $\\Delta_rH^0_{298} < 0$. Biện pháp nào sau đây không làm cân bằng hoá học (1) dịch chuyển?", "options": ["A. Giảm nồng độ $NH_3$.", "B. Tăng nhiệt độ.", "C. Dùng thêm chất xúc tác.", "D. Tăng áp suất chung của hệ phản ứng."], "correctAnswer": "C"},
        {"id": 1918, "type": "multiple_choice", "content": "Phần I - Câu 18. Ester X là hợp chất chính tạo mùi thơm của quả anh đào (cherry), X có công thức cấu tạo thu gọn là $C_6H_5$-$COO$-$C_2H_5$ (với gốc $C_6H_5$- là gốc phenyl). Tên của X là", "options": ["A. phenyl acetate.", "B. benzyl acetate.", "C. phenyl propionate.", "D. ethyl benzoate."], "correctAnswer": "D"},
        {"id": 1919, "type": "true_false", "content": "Phần II - Câu 1. Cho công thức cấu tạo dạng mạch vòng của $\\alpha$-glucose và $\\alpha$-fructose:<br><img src='file/lthn-p2-cau-01.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Cho các phát biểu sau:", "options": [], "propositions": ["a) Có thể phân biệt glucose và fructose bằng dung dịch nước bromine.", "b) Cho 18 gam glucose hoặc 18 gam fructose tác dụng hoàn toàn với dung dịch $AgNO_3/NH_3$ dư, đun nóng đều thu được 21,6 gam Ag.", "c) Glucose và fructose là các monosaccharide.", "d) Thuỷ phân hoàn toàn saccharose trong môi trường acid thu được glucose và fructose, glucose và fructose là đồng phân của nhau."], "correctAnswer": {"0": "true", "1": "true", "2": "true", "3": "true"}},
        {"id": 1920, "type": "true_false", "content": "Phần II - Câu 2. Cho các dung dịch X, Y, Z, T là các dung dịch trong số bốn dung dịch sau: $HCOOH$; $C_2H_5OH$; $HCl$; $C_6H_5OH$. Giá trị pH của các dung dịch được ghi ở bảng dưới đây:<table class='w-full max-w-2xl mx-auto my-4 border-collapse text-center'><tr><th class='border border-gray-300 px-3 py-2'>Dung dịch (Nồng độ 0,01M, 25°C)</th><th class='border border-gray-300 px-3 py-2'>X</th><th class='border border-gray-300 px-3 py-2'>Y</th><th class='border border-gray-300 px-3 py-2'>Z</th><th class='border border-gray-300 px-3 py-2'>T</th></tr><tr><td class='border border-gray-300 px-3 py-2'>pH</td><td class='border border-gray-300 px-3 py-2'>6,48</td><td class='border border-gray-300 px-3 py-2'>3,22</td><td class='border border-gray-300 px-3 py-2'>2,00</td><td class='border border-gray-300 px-3 py-2'>7,00</td></tr></table>Cho các phát biểu sau:", "options": [], "propositions": ["a) Trong 4 dung dịch, có 3 dung dịch có khả năng làm đổi màu quì tím thành đỏ.", "b) Trong 4 chất, có 1 chất có thể tham gia phản ứng tráng gương với thuốc thử Tollens.", "c) X là phenol, Y là formic acid, Z là hydrochloric acid, T là ethanol.", "d) Chất X có thể được điều chế từ cumene và nhựa than đá."], "correctAnswer": {"0": "false", "1": "true", "2": "true", "3": "true"}},
        {"id": 1921, "type": "true_false", "content": "Phần II - Câu 3. Aspartic acid ($HOOC$-$CH_2$-$CH(NH_2)$-$COOH$) là amino acid tham gia vào quá trình điều chỉnh hormone cũng như tạo ra protein trong cơ thể hỗ trợ một loạt các chức năng cơ thể cần thiết. Aspartic acid là một amino acid không thiết yếu, có pI = 2,98 (pI là giá trị pH mà tại đó amino acid có nồng độ ion lưỡng cực là cực đại. Khi pH &lt; pI thì amino acid đó tồn tại chủ yếu ở dạng cation, còn khi pH &gt; pI thì amino acid đó tồn tại chủ yếu ở dạng anion). Cho các phát biểu sau:", "options": [], "propositions": ["a) Aspartic acid là amino acid thiết yếu thuộc loại hợp chất hữu cơ tạp chức, trong phân tử chứa hai loại nhóm chức.", "b) Từ aspartic acid có thể điều chế được aspartame có công thức cấu tạo như sau:<br><img src='file/lthn-p2-cau-03.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Aspartame là một dipeptide có vị ngọt và ít calo nên được sử dụng trong thực phẩm không đường dành cho người bị tiểu đường.", "c) Trong dung dịch có pH = 2, aspartic acid tồn tại chủ yếu ở dạng $HOOC$-$CH_2$-$CH(NH_3^+)$-$COOH$.", "d) Trong dung dịch có pH = 6, có thể tách hỗn hợp gồm aspartic acid và glycine (pI = 5,97) bằng phương pháp điện di."], "correctAnswer": {"0": "false", "1": "false", "2": "true", "3": "true"}},
        {"id": 1922, "type": "true_false", "content": "Phần II - Câu 4. Chất béo X có công thức cấu tạo như hình sau:<br><img src='file/lthn-p2-cau-04.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Cho các phát biểu sau:", "options": [], "propositions": ["a) X là triester của glycerol và acid béo, gọi chung là triglyceride.", "b) X tác dụng hoàn toàn với dung dịch NaOH dư thu được acid béo omega-3, omega-6, omega-9.", "c) Các gốc của acid béo không no trong phân tử X đều có cấu hình cis.", "d) Trung bình 1 mol chất béo X cung cấp 33364 kJ và chất béo X cung cấp 20% năng lượng cho cơ thể. Một học sinh mỗi ngày cần 2000 kcal thì học sinh đó cần 44 gam chất béo X trong 1 ngày. (1 cal = 4,18 J)."], "correctAnswer": {"0": "true", "1": "false", "2": "true", "3": "true"}},
        {"id": 1923, "type": "fill_blank", "content": "Phần III - Câu 1. Cho công thức cấu tạo dạng mạch vòng $\\alpha$-glucose như sau:<br><img src='file/lthn-p3-cau-01.png' class='mt-4 mb-4 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Nhóm $-OH$ hemiacetal trong $\\alpha$-glucose liên kết với nguyên tử carbon số mấy?", "correctAnswer": "1"},
        {"id": 1924, "type": "fill_blank", "content": "Phần III - Câu 2. Có bao nhiêu công thức cấu tạo của ester ứng với công thức phân tử $C_4H_8O_2$?", "correctAnswer": "4"},
        {"id": 1925, "type": "fill_blank", "content": "Phần III - Câu 3. Tiến hành điều chế bột ngọt (mì chính) từ tinh bột theo các giai đoạn sau:<br><img src='file/lthn-p3-cau-03.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>- Giai đoạn 1: Thuỷ phân tinh bột thành glucose.<br>- Giai đoạn 2: Lên men glucose thành glutamic acid.<br>- Giai đoạn 3: Tinh chế glutamic acid rồi chuyển glutamic acid thành monosodium glutamate (mì chính) bằng dung dịch NaOH 40%.<br>- Giai đoạn 4: Kết tinh, sấy khô bột ngọt<br>Ở giai đoạn (3): Bột ngọt thu được có độ tinh khiết là 98%. Hiệu suất của giai đoạn (3) tính theo glutamic acid là 80%. Để thu được 1 tấn bột ngọt cần m kg glutamic acid. Giá trị của m là bao nhiêu? (Kết quả các phép tính trung gian không được làm tròn, chỉ kết quả cuối cùng được làm tròn đến hàng đơn vị).", "correctAnswer": "1066"},
        {"id": 1926, "type": "fill_blank", "content": "Phần III - Câu 4. Phân tử chất Y có cấu tạo như sau:<br><img src='file/lthn-p3-cau-04.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Cho các phát biểu sau:<br>a) Y là một polysaccharide.<br>b) Y có thể viết dưới dạng $[C_6H_7O_2(OH)_3]_n$.<br>c) Thuỷ phân hoàn toàn Y trong môi trường acid thu được glucose.<br>d) Phân tử Y có cấu tạo mạch phân nhánh.<br>Có bao nhiêu phát biểu đúng trong các phát biểu trên?", "correctAnswer": "3"},
        {"id": 1927, "type": "fill_blank", "content": "Phần III - Câu 5. Tiến hành thí nghiệm về phản ứng của protein:<br><b>Bước 1:</b> Ống nghiệm 1: cho khoảng 1 mL dung dịch $HNO_3$ đặc vào ống nghiệm.<br><b>Bước 2:</b> Ống nghiệm 2: cho khoảng 1 mL dung dịch NaOH 30% vào ống nghiệm, nhỏ thêm 3-4 giọt dung dịch $CuSO_4$ 2%, lắc đều.<br><b>Bước 3:</b> Cho khoảng 1 mL lòng trắng trứng vào ống nghiệm 1; cho khoảng 1 mL dung dịch lòng trắng trứng vào ống nghiệm 2, khuấy đều.<br>Cho các phát biểu sau:<br>1) Sau bước 3, ở ống nghiệm 1 xuất hiện kết tủa màu vàng.<br>2) Sau bước 3, ở ống nghiệm 2 có dung dịch màu tím được tạo thành.<br>3) Thí nghiệm ở ống nghiệm 1 thay dung dịch $HNO_3$ đặc bằng dung dịch HCl đặc thì hiện tượng quan sát được sau bước 3 là như nhau.<br>4) Thí nghiệm ở ống nghiệm 2 có thể dùng để phân biệt dung dịch lòng trắng trứng với dung dịch đường saccharose.<br>Liệt kê các phát biểu đúng theo thứ tự tăng dần (giả sử các phát biểu đúng là (2), (3), (4) thì ghi là 234).", "correctAnswer": "124"},
        {"id": 1928, "type": "fill_blank", "content": "Phần III - Câu 6. Số nguyên tử hydrogen trong một phân tử ethyl acetate là bao nhiêu?", "correctAnswer": "8"},
    ],
    thpt_ltna_01: [
        {"id": 2001, "type": "multiple_choice", "content": "Phần I - Câu 1. Liên kết trong phân tử hợp chất hữu cơ chủ yếu là liên kết", "options": ["A. Cho nhận.", "B. Cộng hoá trị.", "C. Hydrogen.", "D. Ion."], "correctAnswer": "B"},
        {"id": 2002, "type": "multiple_choice", "content": "Phần I - Câu 2. Cho phản ứng tổng hợp ammonia từ nitrogen và hydrogen:<br>$N_2(g) + 3H_2(g) \\rightleftharpoons 2NH_3(g)$ (xt, $t^\\circ$, p) $\\Delta H < 0$.<br>Để tăng hiệu suất tạo $NH_3$ ta thực hiện đồng thời biện pháp nào sau đây", "options": ["A. Tăng áp suất, thực hiện ở nhiệt độ phù hợp.", "B. Giảm áp suất, thực hiện ở nhiệt độ cao.", "C. Giảm áp suất, thực hiện ở nhiệt độ phù hợp.", "D. Tăng áp suất thực hiện ở nhiệt độ cao."], "correctAnswer": "A"},
        {"id": 2003, "type": "multiple_choice", "content": "Phần I - Câu 3. Khí X làm đục nước vôi trong và được dùng làm chất tẩy trắng bột gỗ trong công nghiệp giấy, khử màu trong sản xuất đường, chống thấm mốc cho sản phẩm mây tre đan. Khí X là", "options": ["A. $NH_3$.", "B. $Cl_2$.", "C. $SO_2$.", "D. $CO_2$."], "correctAnswer": "C"},
        {"id": 2004, "type": "multiple_choice", "content": "Phần I - Câu 4. <b>Sử dụng thông tin cho dưới đây để trả lời các câu 4 – 5:</b><br>Carbohydrate là nhóm chất dinh dưỡng đa lượng gồm đường, tinh bột và chất xơ, cung cấp năng lượng chính cho cơ thể thông qua việc chuyển hóa thành glucose. Chúng được cấu tạo từ các nguyên tố carbon, hydrogen và oxygen, và có thể được chia thành ba loại chính dựa trên cấu trúc: đường đơn (monosaccharide), đường đôi (disaccharide) và đường đa (polysaccharide). Chúng có rất nhiều ứng dụng trong thực tiễn, có thể dùng để điều chế các chất như: rượu, tơ, thuốc súng…<br>Carbohydrate nào sau đây thuộc loại đường đôi?", "options": ["A. Fructose.", "B. Glucose.", "C. Saccharose.", "D. Tinh bột."], "correctAnswer": "C"},
        {"id": 2005, "type": "multiple_choice", "content": "Phần I - Câu 5. Tiến hành sản xuất rượu vang bằng phương pháp lên men rượu với nguyên liệu là 36,0 kg quả nho tươi (chứa 18% glucose về khối lượng), thu được V lít rượu vang 14,0°. Biết khối lượng riêng của ethyl alcohol là 0,8 g/mL. Giả thiết trong thành phần quả nho tươi chỉ có glucose bị lên men rượu; hiệu suất toàn bộ quá trình sản xuất là 75%. Giá trị gần đúng của V là", "options": ["A. 29,6.", "B. 23,6.", "C. 14,8.", "D. 22,2."], "correctAnswer": "D"},
        {"id": 2006, "type": "multiple_choice", "content": "Phần I - Câu 6. Cho các polymer sau: cellulose, nylon – 6, PVC, tơ visco, cao su buna. Số chất thuộc loại polymer tổng hợp là", "options": ["A. 5.", "B. 2.", "C. 3.", "D. 4."], "correctAnswer": "C"},
        {"id": 2007, "type": "multiple_choice", "content": "Phần I - Câu 7. Chất phenol có nhiều ứng dụng, chủ yếu trong công nghiệp sản xuất nhựa phenol formaldehyde và tơ polyamide, cũng như là nguyên liệu để điều chế phẩm nhuộm, thuốc nổ (picric acid) và các sản phẩm nông nghiệp như chất diệt cỏ (2,4-D),…. Đo phổ khối lượng (MS) của phân tử phenol ta được giá trị", "options": ["A. 60.", "B. 94.", "C. 102.", "D. 88."], "correctAnswer": "B"},
        {"id": 2008, "type": "multiple_choice", "content": "Phần I - Câu 8. Cho tripeptide mạch hở X là Gly – Ala – Val. Lấy 0,02 mol X cho phản ứng hoàn toàn với 200 mL dung dịch NaOH 0,5M. Cô cạn dung dịch sau phản ứng ta thu được m gam chất rắn khan. Giá trị của m là", "options": ["A. 9,26.", "B. 7,66.", "C. 6,94.", "D. 8,54."], "correctAnswer": "D"},
        {"id": 2009, "type": "multiple_choice", "content": "Phần I - Câu 9. Hợp chất nào sau đây là chất khí (ở điều kiện thường)?", "options": ["A. Aniline.", "B. Ethylamine.", "C. Acetic acid.", "D. Ethyl alcohol."], "correctAnswer": "B"},
        {"id": 2010, "type": "multiple_choice", "content": "Phần I - Câu 10. Hợp chất hữu cơ chỉ có carbon và hydrogen trong thành phần phân tử thuộc loại", "options": ["A. Dẫn xuất hydrocarbon.", "B. Carbonate.", "C. Hydrocarbon.", "D. Carbohydrate."], "correctAnswer": "C"},
        {"id": 2011, "type": "multiple_choice", "content": "Phần I - Câu 11. Dầu chuối là một loại ester có tên gọi là isoamyl acetate, được sử dụng chủ yếu làm hương liệu trong thực phẩm (chè, bánh, kẹo) và mỹ phẩm (chăm sóc da, tóc). Nó còn có các ứng dụng công nghiệp như dung môi cho sơn, mực in và phụ gia sản xuất nhựa, cũng như được dùng trong các phương pháp massage hoặc trị nứt gót chân. Để điều chế dầu chuối người ta cho isoamyl alcohol tác dụng với", "options": ["A. Acetic acid.", "B. Sodium ethylate.", "C. Ethyl alcohol.", "D. Sodium acetate."], "correctAnswer": "A"},
        {"id": 2012, "type": "multiple_choice", "content": "Phần I - Câu 12. Phương pháp truyền thống để nấu rượu, trước khi ủ người ta cho thêm vào cơm ít bột thuốc màu trắng với mục đích làm tăng nhanh tốc độ phản ứng thủy phân, phản ứng lên men. Vậy người ta đã áp dụng yếu tố nào để làm tăng tốc độ phản ứng", "options": ["A. Dùng men xúc tác.", "B. Tăng nhiệt độ cho phản ứng.", "C. Tăng nồng độ chất phản ứng.", "D. Tăng độ nồng cho rượu."], "correctAnswer": "A"},
        {"id": 2013, "type": "multiple_choice", "content": "Phần I - Câu 13. Phản ứng của acetic acid với sodium hydrocarbonate<br><b>Chuẩn bị:</b> Dung dịch $CH_3COOH$ 1M, dung dịch $NaHCO_3$ 1M; ống nghiệm, diêm.<br><b>Tiến hành:</b> Cho 1 – 2 mL dung dịch $NaHCO_3$ 1M vào ống nghiệm. Nhỏ tiếp vào ống nghiệm 1 – 2 mL dung dịch acetic acid 1M. Đưa que diêm đang cháy vào miệng ống nghiệm.<br>Nêu hiện tượng quan sát được", "options": ["A. Có sủi bọt khí, que diêm bị tắt.", "B. Không sủi bọt khí, que diêm cháy bình thường.", "C. Có kết tủa trắng, que diêm cháy bình thường.", "D. Có sủi bọt khí, que diêm bùng cháy."], "correctAnswer": "A"},
        {"id": 2014, "type": "multiple_choice", "content": "Phần I - Câu 14. Quá trình han gỉ của các đồ dùng làm bằng thép (hợp kim của iron, carbon,…) chủ yếu là do", "options": ["A. Sự oxi hóa kim loại iron trong hợp kim.", "B. Sự khử hợp chất $Fe_2O_3$ trong hợp kim.", "C. Sự khử kim loại iron trong hợp kim.", "D. Sự oxi hóa carbon trong hợp kim."], "correctAnswer": "A"},
        {"id": 2015, "type": "multiple_choice", "content": "Phần I - Câu 15. Có các nhận xét sau về chlorine và hợp chất của Chlorine<br>(a) Nước javel có khả năng tẩy màu và sát khuẩn.<br>(b) Cho giấy quỳ tím vào dung dịch nước Chlorine thì quỳ tím chuyển màu hồng sau đó lại mất màu.<br>(c) Trong phản ứng của HCl với $MnO_2$ thì HCl đóng vai trò vừa là chất bị khử vừa là môi trường.<br>(d) Trong công nghiệp, $Cl_2$ được điều chế bằng cách điện phân dung dịch NaCl (màng ngăn, điện cực trơ).<br>Trong các nhận xét trên, số nhận xét đúng là", "options": ["A. 4.", "B. 1.", "C. 3.", "D. 2."], "correctAnswer": "C"},
        {"id": 2016, "type": "multiple_choice", "content": "Phần I - Câu 16. Chất béo có nhiều ứng dụng trong thực tiễn như: làm thực phẩm, sản xuất xà phòng. Chất béo tripalmitin phản ứng được với dãy các chất nào sau đây khi đun nóng?", "options": ["A. Dung dịch NaOH, khí $H_2$.", "B. Dung dịch HCl, $Cu(OH)_2$.", "C. Dung dịch $Br_2$, khí $H_2$.", "D. Dung dịch NaOH, dung dịch HCl."], "correctAnswer": "D"},
        {"id": 2017, "type": "multiple_choice", "content": "Phần I - Câu 17. Quá trình nung vôi được người ta thực hiện bằng việc nung đá vôi ở nhiệt độ cao (khoảng 1000°C) theo PTHH sau:<br>$CaCO_3 \\xrightarrow{t^\\circ} CaO + CO_2$ ($\\Delta H > 0$).<br>Phản ứng hóa học này thuộc loại", "options": ["A. Phản ứng giải phóng năng lượng.", "B. Phản ứng oxi hóa – khử.", "C. Phản ứng tỏa nhiệt.", "D. Phản ứng thu nhiệt."], "correctAnswer": "D"},
        {"id": 2018, "type": "multiple_choice", "content": "Phần I - Câu 18. Một học sinh tiến hành thí nghiệm như sau: Lấy một ít mẫu nhỏ kim loại Na cho vào cốc chứa ethanol dư, thấy mẫu Na tan dần và có sủi bọt khí. Sau khi kết thúc phản ứng thì thấy có kết tủa trắng xuất hiện trong cốc, thêm một lượng nước vào cốc thấy kết tủa tan hết. Để thử tính chất của dung dịch thu được, học sinh đó nhỏ vào cốc vài giọt phenolphtalein. Hiện tượng quan sát được là", "options": ["A. Dung dịch chuyển sang màu xanh.", "B. Dung dịch không chuyển màu.", "C. Dung dịch chuyển sang màu tím.", "D. Dung dịch chuyển sang màu hồng."], "correctAnswer": "D"},
        {"id": 2019, "type": "true_false", "content": "Phần II - Câu 1. Học sinh X tiến hành thí nghiệm pha loãng 10 mL dung dịch $H_2SO_4$ 98% (d = 1,84 g/mL) bằng 60 mL $H_2O$ (d = 1 g/mL) với các dụng cụ hoá chất sau:<br><img src='file/ltna-p2-cau-01.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Cho các phát biểu sau:", "options": [], "propositions": ["a) Khi pha loãng acid, học sinh rót từ từ acid vào nước và dùng đũa thủy tinh khuấy đều.", "b) Quá trình pha loãng acid là quá trình tỏa nhiều nhiệt.", "c) Sulfuric acid đặc, nguội làm thụ động các kim loại Fe, Al, Cu.", "d) Nồng độ phần trăm của dung dịch $H_2SO_4$ sau khi pha loãng là 23,0%."], "correctAnswer": {"0": "true", "1": "true", "2": "false", "3": "true"}},
        {"id": 2020, "type": "true_false", "content": "Phần II - Câu 2. Trong phòng thí nghiệm, benzoic acid được điều chế từ toluene theo sơ đồ gồm hai giai đoạn được đánh số (1) và (2) như sau:<br>$C_6H_5CH_3 \\xrightarrow{+KMnO_4\\ (aq),\\ t^\\circ} C_6H_5COOK \\xrightarrow{+HCl\\ (aq)} C_6H_5COOH$<br>Trong một thí nghiệm tổng hợp benzoic acid theo sơ đồ trên, từ 2,0 mL toluene (khối lượng riêng bằng 0,867 g.mL$^{-1}$) thu được 1,40 gam benzoic acid. Biết $KMnO_4$ và HCl được lấy dư. Hiệu suất của quá trình tổng hợp benzoic acid từ toluene là h%.<br>Cho biết sóng hấp thụ đặc trưng của một số liên kết trên phổ hồng ngoại như sau:<table class='w-full max-w-2xl mx-auto my-4 border-collapse text-center'><tr><th class='border border-gray-300 px-3 py-2'>Liên kết</th><th class='border border-gray-300 px-3 py-2'>O–H<br>(alcohol)</th><th class='border border-gray-300 px-3 py-2'>O–H<br>(carboxylic acid)</th><th class='border border-gray-300 px-3 py-2'>C=O<br>(ester, carboxylic acid)</th></tr><tr><td class='border border-gray-300 px-3 py-2'>Số sóng (cm$^{-1}$)</td><td class='border border-gray-300 px-3 py-2'>3650 – 3200</td><td class='border border-gray-300 px-3 py-2'>3300 – 2500</td><td class='border border-gray-300 px-3 py-2'>1780 – 1650</td></tr></table>", "options": [], "propositions": ["a) Trên phổ hồng ngoại của benzoic acid, tín hiệu (peak) ở 2840 cm$^{-1}$ đặc trưng cho liên kết O–H.", "b) Trong phản ứng với $KMnO_4$ (aq) ở giai đoạn (1), toluene đóng vai trò là bị khử.", "c) Trong phản ứng ở giai đoạn (2), anion $C_6H_5COO^-$ là một base theo thuyết Bronsted–Lowry.", "d) Giá trị của h là 60,9. (Kết quả các phép tính trung gian không được làm tròn, chỉ kết quả cuối cùng được làm tròn đến hàng phần mười)."], "correctAnswer": {"0": "true", "1": "false", "2": "true", "3": "true"}},
        {"id": 2021, "type": "true_false", "content": "Phần II - Câu 3. Tiến hành điều chế ethyl acetate theo các bước như hình sau:<br><img src='file/ltna-p2-cau-03.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br><b>Bước 1:</b> Cho 10 mL $C_2H_5OH$ (D = 0,8 g/cm$^3$) cùng với 10 mL $CH_3COOH$ (D = 1,05 g/cm$^3$), vài giọt dung dịch $H_2SO_4$ đặc và lắc đều bình cầu.<br><b>Bước 2:</b> Đun nóng bình cầu đến 70°C trong khoảng từ 5 đến 6 phút.<br><b>Bước 3:</b> Các chất thu được ở bình nón được thêm tiếp vào 2 mL dung dịch NaCl bão hòa.", "options": [], "propositions": ["a) Ở bước 3, dung dịch NaCl bão hòa có vai trò làm tăng hiệu suất phản ứng ester hóa.", "b) Ở bước 1, trong bình cầu có phản ứng ester hóa sau: $CH_3COOH + HOCH_2CH_3 \\rightleftharpoons CH_3COOCH_2CH_3 + H_2O$ ($H_2SO_4$ đặc, $t^\\circ$).", "c) Sau bước 2, chất lỏng trong bình nón tách thành 2 lớp.", "d) Trong thí nghiệm trên, hiệu suất phản ứng 60% thì khối lượng ester thu được là 9,2 gam. (Kết quả làm tròn đến hàng phần mười)."], "correctAnswer": {"0": "false", "1": "true", "2": "true", "3": "true"}},
        {"id": 2022, "type": "true_false", "content": "Phần II - Câu 4. Khi con người sử dụng thức ăn chứa tinh bột, enzyme $\\alpha$–amylase có trong nước bọt thúc đẩy quá trình thủy phân tinh bột thành các phân tử nhỏ hơn gồm dextrin và maltose. Quá trình này tiếp tục ở ruột non, nơi phần lớn tinh bột bị thủy phân thành glucose. Glucose được hấp thụ vào máu và di chuyển đến các tế bào trong khắp cơ thể. Glucose có thể được sử dụng cho nhu cầu năng lượng hoặc có thể được chuyển đổi thành glycogen lưu trữ trong gan và cơ.", "options": [], "propositions": ["a) Khi ăn cơm, nếu nhai kĩ sẽ thấy vị ngọt vì tinh bột bị thủy phân thành glucose.", "b) Tinh bột bị thủy phân bởi enzyme $\\alpha$–amylase hoặc môi trường acid.", "c) Glucose chủ yếu đóng vai trò cung cấp năng lượng cho tế bào.", "d) Glycogen lưu trữ trong gan và cơ, khi cần thiết có thể chuyển hóa thành glucose để cung cấp năng lượng cho cơ thể."], "correctAnswer": {"0": "false", "1": "true", "2": "true", "3": "true"}},
        {"id": 2023, "type": "fill_blank", "content": "Phần III - Câu 1. Cho các chất: Fe, Cu, $H_2$, MgO, $CaCO_3$. Số chất phản ứng được với dung dịch HCl là", "correctAnswer": "3"},
        {"id": 2024, "type": "fill_blank", "content": "Phần III - Câu 2. Một số hợp chất hữu cơ quen thuộc như: ethanol, acetic acid, ethylene, acetaldehyde là những chất có nhiều ứng dụng trong thực tiễn. Một học sinh đã xác định được nhiệt độ sôi của 4 chất đó có giá trị là 78,3°C; -105°C; 20°C; 118°C và lập thành bảng sau:<table class='w-full max-w-2xl mx-auto my-4 border-collapse text-center'><tr><th class='border border-gray-300 px-3 py-2'>Chất</th><th class='border border-gray-300 px-3 py-2'>Ethanol</th><th class='border border-gray-300 px-3 py-2'>Acetic acid</th><th class='border border-gray-300 px-3 py-2'>Ethylene</th><th class='border border-gray-300 px-3 py-2'>Acetaldehyde</th></tr><tr><td class='border border-gray-300 px-3 py-2'>Nhiệt độ sôi (°C)</td><td class='border border-gray-300 px-3 py-2'>78,3</td><td class='border border-gray-300 px-3 py-2'>118</td><td class='border border-gray-300 px-3 py-2'></td><td class='border border-gray-300 px-3 py-2'>?</td></tr></table>Do quá trình làm học sinh đã quên ghi giá trị của hai chất. Bạn hãy giúp học sinh đó bằng cách tìm ra giá trị trong dấu chấm hỏi (?) ở bảng trên.", "correctAnswer": "20"},
        {"id": 2025, "type": "fill_blank", "content": "Phần III - Câu 3. Formaldehyde là hợp chất được ứng dụng rộng rãi trong nhiều ngành công nghiệp như sản xuất nhựa, gỗ công nghiệp (ván ép, ván dăm), dệt may, và làm chất bảo quản trong y học, nông nghiệp cũng như hóa chất tẩy uế. Khi cho 1,5 gam formaldehyde tác dụng với lượng dư thuốc thử Tollens, khối lượng (gam) Ag kim loại tạo thành là?", "correctAnswer": "21,6"},
        {"id": 2026, "type": "fill_blank", "content": "Phần III - Câu 4. Cho các phát biểu về nitrogen và hợp chất của nó:<br>(1) Trong phân tử $N_2$ có một liên kết ba bền vững.<br>(2) Ammonia vừa có tính khử vừa có tính base mạnh.<br>(3) Nitric acid vừa có tính acid mạnh vừa có tính oxi hóa mạnh.<br>(4) Nitrogen có các ứng dụng: tạo khí quyển trơ, tác nhân làm lạnh, sản xuất ammonia,…<br>Liệt kê các phát biểu đúng (theo thứ tự tăng dần)", "correctAnswer": "134"},
        {"id": 2027, "type": "fill_blank", "content": "Phần III - Câu 5. Nylon–6 có nhiều ứng dụng trong các ngành công nghiệp khác nhau, bao gồm dệt may (quần áo, đồ thể thao), linh kiện ô tô (vỏ động cơ, bình nhiên liệu), linh kiện điện tử (cách điện cáp, đầu nối, công tắc) và ứng dụng công nghiệp (bánh răng, băng tải). Ngoài ra, nó còn được dùng trong sản xuất bao bì (màng, tấm, hộp đựng) và các sản phẩm tiêu dùng khác như khóa kéo, lược. Một đoạn mạch phân tử nylon-6 có khối lượng 228825 (amu). Tính số mắt xích của đoạn mạch nylon-6 đó?", "correctAnswer": "2025"},
        {"id": 2028, "type": "fill_blank", "content": "Phần III - Câu 6. Glutamic acid là một chất có tính lưỡng tính và có vai trò quan trọng trong quá trình xây dựng cấu trúc tế bào của con người. Ngoài ra, muối monosodium glutamate còn được dùng chế biến gia vị thức ăn (bột ngọt hay mì chính). Glutamic acid có cấu trúc như hình vẽ bên dưới.<br><img src='file/ltna-p3-cau-06.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Tính khối lượng (kg) mì chính thu được (chứa 90% khối lượng monosodium glutamate) khi ta lấy 2,94 kg glutamic acid phản ứng hoàn toàn với lượng dung dịch chứa 0,8 kg NaOH. (Kết quả làm tròn đến hàng phần mười)", "correctAnswer": "3,8"},
    ],
    thpt_tq_01: [
        {"id": 2101, "type": "multiple_choice", "content": "Phần I - Câu 1. Cho biết $\\pi = 3,14$; $R = 8,31$ (J/mol); $N_A = 6,02.10^{23}$ (mol$^{-1}$).<br>Gọi $p_1$, $V_1$, $T_1$ và $p_2$, $V_2$, $T_2$ lần lượt là áp suất, thể tích và nhiệt độ tuyệt đối của một lượng khí nhất định ở hai trạng thái (1) và (2). Công thức nào sau đây phù hợp với định luật Boyle?", "options": ["A. $\\dfrac{p_1}{T_1} = \\dfrac{p_2}{T_2}$.", "B. $p_1V_2 = p_2V_1$.", "C. $\\dfrac{V_1}{T_1} = \\dfrac{V_2}{T_2}$.", "D. $p_1V_1 = p_2V_2$."], "correctAnswer": "D"},
        {"id": 2102, "type": "multiple_choice", "content": "Phần I - Câu 2. Một mạch điện gồm nguồn điện có suất điện động $E$, mạch ngoài có biến trở con chạy $R_b$ mắc nối tiếp với ống dây $L$. Khung dây kín hình tròn đặt gần ống dây. Nhận định nào sau đây về dòng điện cảm ứng trong khung dây là đúng?<br><img src='file/tq-cau-02.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>", "options": ["A. Khi cố định con chạy thì dòng điện cảm ứng không đổi.", "B. Khi dịch chuyển con chạy trên biến trở sang phía M hoặc N thì không có dòng điện cảm ứng trong khung dây.", "C. Khi dịch chuyển con chạy sang N dòng điện cảm ứng cùng chiều với I trong cuộn dây.", "D. Khi dịch chuyển con chạy sang M dòng điện cảm ứng cùng chiều với I trong cuộn dây."], "correctAnswer": "C"},
        {"id": 2103, "type": "multiple_choice", "content": "Phần I - Câu 3. Hình bên mô tả thí nghiệm về hiện tượng cảm ứng điện từ, trong đó thanh nam châm thẳng có thể dịch chuyển dọc theo trục của một cuộn dây dẫn theo hướng ra xa hay lại gần cuộn dây dẫn. Khi tăng tốc độ dịch chuyển thanh nam châm, dòng điện cảm ứng chạy trong cuộn dây<br><img src='file/tq-cau-03.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>", "options": ["A. có độ lớn tăng lên.", "B. có độ lớn không đổi.", "C. có độ lớn giảm đi.", "D. đảo chiều."], "correctAnswer": "A"},
        {"id": 2104, "type": "multiple_choice", "content": "Phần I - Câu 4. Hình ảnh từ phổ ống dây (hình bên) cho thấy từ trường đều tồn tại ở<br><img src='file/tq-cau-04.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>", "options": ["A. mọi điểm xung quanh ống dây.", "B. bên ngoài ống dây.", "C. trong lòng ống dây.", "D. hai đầu ống dây."], "correctAnswer": "C"},
        {"id": 2105, "type": "multiple_choice", "content": "Phần I - Câu 5. Người ta coi nhiệt độ là đại lượng đặc trưng cho động năng trung bình của chuyển động nhiệt của phân tử. Động năng trung bình của các phân tử cấu tạo nên vật càng lớn thì", "options": ["A. thể tích của vật càng bé.", "B. nhiệt độ của vật càng cao.", "C. thể tích của vật càng lớn.", "D. nhiệt độ của vật càng thấp."], "correctAnswer": "B"},
        {"id": 2106, "type": "multiple_choice", "content": "Phần I - Câu 6. Một dây dẫn thẳng có dòng điện $I$ đặt nằm ngang trong vùng không gian có từ trường đều như hình vẽ. Lực từ tác dụng lên dây có<br><img src='file/tq-cau-06.png' class='mt-4 mb-4 w-full max-w-xs mx-auto rounded-lg border border-gray-200 shadow-sm'><br>", "options": ["A. phương thẳng đứng hướng từ dưới lên trên.", "B. phương thẳng đứng hướng từ trên xuống dưới.", "C. phương ngang hướng từ phải sang trái.", "D. phương ngang hướng từ trái sang phải."], "correctAnswer": "C"},
        {"id": 2107, "type": "multiple_choice", "content": "Phần I - Câu 7. Đặc điểm nào dưới đây là của chất rắn vô định hình?", "options": ["A. Có tính dị hướng.", "B. Không có nhiệt độ nóng chảy xác định.", "C. Có dạng hình học xác định.", "D. Có cấu trúc tinh thể."], "correctAnswer": "B"},
        {"id": 2108, "type": "multiple_choice", "content": "Phần I - Câu 8. Khi nói về các phân tử khí, phát biểu nào sau đây là sai?", "options": ["A. Các phân tử khí chuyển động càng nhanh thì nhiệt độ càng cao.", "B. Chất khí luôn chiếm toàn bộ thể tích của bình chứa nó.", "C. Khoảng cách giữa các phân tử rất nhỏ, các phân tử xếp sát nhau.", "D. Lực tương tác giữa các phân tử rất yếu."], "correctAnswer": "C"},
        {"id": 2109, "type": "multiple_choice", "content": "Phần I - Câu 9. Cho hai dòng điện $I_1$ và $I_2$ có chiều như hình vẽ. Vùng nào từ trường do hai dòng điện gây ra ngược hướng?<br><img src='file/tq-cau-09.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>", "options": ["A. Vùng (2) và (4).", "B. Vùng (1) và (3).", "C. Vùng (1) và (2).", "D. Vùng (3) và (4)."], "correctAnswer": "A"},
        {"id": 2110, "type": "multiple_choice", "content": "Phần I - Câu 10. Khi truyền nhiệt cho một khối khí thì nó sẽ", "options": ["A. tăng nội năng và thực hiện công.", "B. giảm nội năng và nhận công.", "C. nhận công.", "D. giảm nội năng."], "correctAnswer": "A"},
        {"id": 2111, "type": "multiple_choice", "content": "Phần I - Câu 11. Biết nhôm có nhiệt dung riêng là $880$ J/(kg.K) và nhiệt nóng chảy riêng là $3,9.10^5$ J/kg. Nhiệt lượng cần cung cấp cho miếng nhôm khối lượng $200$ g ở nhiệt độ $58^\\circ$C để nó hóa lỏng hoàn toàn ở nhiệt độ $658^\\circ$C là", "options": ["A. 183600 J.", "B. 183600 kJ.", "C. 78000 kJ.", "D. 107520 J."], "correctAnswer": "A"},
        {"id": 2112, "type": "multiple_choice", "content": "Phần I - Câu 12. Khoảng nhiệt độ ngày 15/01/2026 của Tuyên Quang từ $15^\\circ$C đến $22^\\circ$C. Nhiệt độ trên tương ứng với nhiệt độ nào trong thang nhiệt độ Kelvin?", "options": ["A. Từ 288 K đến 295 K.", "B. Từ 15 K đến 22 K.", "C. Từ $-258$ K đến $-251$ K.", "D. Từ 273 K đến 280 K."], "correctAnswer": "A"},
        {"id": 2113, "type": "multiple_choice", "content": "Phần I - Câu 13. Sơ đồ nguyên lí hoạt động của hệ thống làm mát bằng nước được mô tả như hình bên. Nước được dẫn đến thiết bị cần làm mát (thân máy), hấp thụ nhiệt từ thiết bị đó và tăng nhiệt độ. Nước nóng được đưa đến két nước rồi đưa qua dàn làm lạnh để giảm nhiệt độ rồi được đưa trở lại thiết bị cần làm mát để tiếp tục quá trình hấp thụ nhiệt. Phát biểu nào dưới đây sai?<br><img src='file/tq-cau-13.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>", "options": ["A. Nhiệt độ của nước trước và sau khi đi qua thân máy khác nhau.", "B. Nhiệt độ của nước khi vừa ra khỏi thân máy cao hơn nhiệt độ của thân máy khi đó.", "C. Nước từ két nước qua dàn lạnh đã truyền nhiệt lượng cho dàn lạnh.", "D. Thân máy truyền nhiệt lượng cho nước khi nước chảy qua nó."], "correctAnswer": "B"},
        {"id": 2114, "type": "multiple_choice", "content": "Phần I - Câu 14. Một khối khí có khối lượng $m$ (khối lượng của một phân tử), mật độ phân tử là $\\mu$, trung bình của các bình phương tốc độ phân tử là $\\overline{v^2}$. Áp suất chất khí theo mô hình động học phân tử là", "options": ["A. $p = m\\mu\\overline{v^2}$.", "B. $p = \\dfrac{3}{2}m\\mu\\overline{v^2}$.", "C. $p = \\dfrac{1}{3}m\\mu\\overline{v^2}$.", "D. $p = \\dfrac{2}{3}m\\mu\\overline{v^2}$."], "correctAnswer": "C"},
        {"id": 2115, "type": "multiple_choice", "content": "Phần I - Câu 15. Khối lượng riêng của một chất khí bằng $6.10^{-2}$ kg/m$^3$, vận tốc căn quân phương của chúng là $500$ m/s. Áp suất mà khí đó tác dụng lên thành bình là", "options": ["A. $10$ Pa.", "B. $10$ N/m$^2$.", "C. $5.10^3$ Pa.", "D. $10^4$ Pa."], "correctAnswer": "C"},
        {"id": 2116, "type": "multiple_choice", "content": "Phần I - Câu 16. Trong thang nhiệt độ Celsius, nhiệt độ đóng băng của nước tinh khiết là $0^\\circ$C (ở điều kiện áp suất chuẩn). Trong thang nhiệt độ Kelvin thì nhiệt độ trên bằng bao nhiêu?", "options": ["A. 173 K.", "B. 273 K.", "C. 100 K.", "D. 0 K."], "correctAnswer": "B"},
        {"id": 2117, "type": "multiple_choice", "content": "Phần I - Câu 17. Trường hợp nào sau đây không liên quan đến sự đông đặc?", "options": ["A. Đúc tượng đồng.", "B. Rèn thép trong lò rèn.", "C. Làm đá trong tủ lạnh.", "D. Nước đóng băng trên mặt hồ."], "correctAnswer": "B"},
        {"id": 2118, "type": "multiple_choice", "content": "Phần I - Câu 18. Gọi $Q$ là nhiệt lượng cần truyền cho vật có khối lượng $m$ để làm vật nóng chảy hoàn toàn ở nhiệt độ nóng chảy mà không thay đổi nhiệt độ của vật. Thì nhiệt nóng chảy riêng $\\lambda$ của chất đã được tính theo công thức", "options": ["A. $\\lambda = Q/m$.", "B. $\\lambda = Q + m$.", "C. $\\lambda = Q.m$.", "D. $\\lambda = Q - m$."], "correctAnswer": "A"},
        {"id": 2119, "type": "true_false", "content": "Phần II - Câu 1. Hình bên mô phỏng một thiết bị báo động nhiệt độ đơn giản. Một xi lanh dẫn nhiệt tốt được cố định trên mặt phẳng nằm ngang. Nhiệt độ trong xi lanh và môi trường bằng nhau. Piston mỏng khối lượng $m = 1$ kg và tiết diện ngang $10$ cm$^2$ bịt kín một lượng khí lí tưởng. Vật nặng $M = 2$ kg được treo phía trên piston bằng sợi dây nhẹ, không dãn. Ban đầu, nhiệt độ trong xi lanh là $27^\\circ$C, khoảng cách giữa piston và đáy xi lanh là $H = 10$ cm, khoảng cách giữa đáy vật $M$ và piston là $h = 1$ cm. Nung nóng chậm khí trong xi lanh, piston dịch chuyển đi lên. Khi piston chạm vào vật $M$ và đẩy vật làm lực căng dây treo giảm đi một nửa so với ban đầu thì còi báo động phát âm thanh. Bỏ qua ma sát giữa piston với xi lanh. Áp suất khí quyển là $p_0 = 10^5$ Pa và gia tốc rơi tự do là $10$ m/s$^2$.<br><img src='file/tq-p2-cau-01.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Cho các phát biểu sau:", "options": [], "propositions": ["a) Áp suất khí trong xi lanh khi còi bắt đầu phát ra âm thanh báo động là $1,3.10^5$ Pa.", "b) Nhiệt độ trong xi lanh khi còi bắt đầu phát ra âm thanh báo động là $87^\\circ$C.", "c) Ban đầu áp suất khí trong xi lanh là $1,1.10^5$ Pa.", "d) Nhiệt độ trong xi lanh khi piston vừa tiếp xúc với vật nặng $M$ là $47^\\circ$C."], "correctAnswer": {"0": "false", "1": "true", "2": "true", "3": "false"}},
        {"id": 2120, "type": "true_false", "content": "Phần II - Câu 2. Máy quang phổ khối là thiết bị tách các ion theo tỷ lệ điện tích trên khối lượng của chúng. Một phiên bản cụ thể là máy quang phổ khối Bainbridge được minh họa như hình dưới. Các ion được tạo ra từ nguồn trước tiên được tăng tốc và đưa qua khu vực chọn vận tốc, là khu vực tồn tại đồng thời điện trường đều có cường độ điện trường $\\vec{E}$ và từ trường đều có cảm ứng từ $\\vec{B}$, trong khu vực này lực điện và lực từ tác dụng lên ion cân bằng nhau. Lực từ tác dụng lên ion mang điện tích $q$ có độ lớn $F = Bv|q|$, có phương vuông góc với cảm ứng từ $\\vec{B}$ và với vận tốc $\\vec{v}$ của nó. Tiếp theo, các ion đi vào trong vùng có từ trường đều có cảm ứng từ $\\overrightarrow{B_0}$, trong vùng này chúng chuyển động theo quỹ đạo là đường tròn bán kính $R$. Người ta dùng máy dò hạt để xác định bán kính quỹ đạo $R$ này.<br><img src='file/tq-p2-cau-02.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Cho các phát biểu sau:", "options": [], "propositions": ["a) Mối quan hệ giữa tỉ lệ độ lớn điện tích trên khối lượng $\\dfrac{|q|}{m}$ và bán kính $R$ là $\\dfrac{|q|}{m} = \\dfrac{E}{BB_0R}$.", "b) Trong khu vực chọn vận tốc, ion chuyển động thẳng đều.", "c) Trong vùng từ trường đều $\\overrightarrow{B_0}$, lực từ làm ion chuyển động theo quỹ đạo tròn.", "d) Các ion thoát ra được khỏi khu vực chọn vận tốc đều có tốc độ $v = \\dfrac{B}{E}$."], "correctAnswer": {"0": "true", "1": "true", "2": "true", "3": "false"}},
        {"id": 2121, "type": "true_false", "content": "Phần II - Câu 3. Để hàn các linh kiện bị đứt trong mạch điện tử, người thợ sửa chữa thường sử dụng mỏ hàn điện để làm nóng chảy dây thiếc hàn. Biết rằng loại thiếc hàn sử dụng là hỗn hợp của thiếc và chì với tỉ lệ khối lượng là $63:37$, khối lượng một cuộn dây thiếc hàn là $50$ g. Biết thiếc và chì có nhiệt nóng chảy riêng lần lượt là: $0,61.10^5$ J/kg và $0,25.10^5$ J/kg. Mỏ hàn làm việc ở hiệu điện thế $12$ V, điện trở của mối hàn là $2,4$ $\\Omega$, hiệu suất của mỏ hàn là $80\\%$.<br><img src='file/tq-p2-cau-03.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Cho các phát biểu sau:", "options": [], "propositions": ["a) Ở nhiệt độ nóng chảy, để hàn hết 50 g trước thì cần thời gian xấp xỉ 49,67 (s).", "b) Khi hàn, người ta dùng nhựa thông chấm vào mỏ hàn để tăng tính dẫn nhiệt của mỏ hàn.", "c) Khi hàn, mỏ hàn sẽ phóng ra tia lửa để làm nóng chảy thiếc hàn.", "d) Nhiệt lượng mỏ hàn cần cung cấp để làm nóng chảy hết một cuộn dây thiếc hàn ở nhiệt độ nóng chảy là 2384 J."], "correctAnswer": {"0": "true", "1": "false", "2": "false", "3": "true"}},
        {"id": 2122, "type": "true_false", "content": "Phần II - Câu 4. Một nhóm học sinh chế tạo máy phát điện gió mini dùng cho chiếu sáng khẩn cấp, họ sử dụng một khung kim loại hình tròn gồm $40$ vòng dây có đường kính $5$ cm đặt cố định trong vùng từ trường đều tạo bởi một nam châm điện. Các đường sức từ vuông góc với mặt phẳng khung dây. Hai đầu của khung kim loại được nối với một bóng đèn LED công suất nhỏ, tạo thành một mạch điện kín. Khi cường độ dòng điện qua nam châm điện được điều chỉnh, độ lớn cảm ứng từ trong vùng khung dây thay đổi theo thời gian như đồ thị hình bên, làm xuất hiện dòng điện cảm ứng trong mạch khiến bóng đèn có thể sáng lên trong một khoảng thời gian ngắn. Biết điện trở của khung kim loại và bóng đèn lần lượt là $R_1 = 2$ $\\Omega$ và $R_2 = 1$ $\\Omega$.<br><img src='file/tq-p2-cau-04.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Cho các phát biểu sau:", "options": [], "propositions": ["a) Trong khoảng thời gian từ $t = 3$ s đến $t = 4$ s đèn sáng nhất vì từ trường tăng đến giá trị lớn nhất.", "b) Trong khoảng thời gian từ $t = 1$ s đến $t = 3$ s đèn không sáng vì từ thông qua khung không biến thiên.", "c) Độ sáng của đèn trong khoảng thời gian từ $t = 0$ s đến $t = 1$ s sáng yếu hơn trong khoảng thời gian từ $t = 3$ s đến $t = 4$ s.", "d) Trong khoảng thời gian từ $t = 4$ s đến $t = 5$ s dòng điện cảm ứng chạy qua đèn có độ lớn xấp xỉ $13,1$ mA."], "correctAnswer": {"0": "false", "1": "true", "2": "true", "3": "true"}},
        {"id": 2123, "type": "fill_blank", "content": "Phần III - Câu 1. Một thí nghiệm khảo sát sự thay đổi nhiệt độ của một lượng rượu Ethylic theo nhiệt lượng cung cấp thu được đồ thị có dạng như hình bên. Biết nhiệt dung riêng của rượu Etylic là $c = 2500$ J/(kg.K). Nhiệt hóa hơi riêng của rượu Ethylic xác định được trong thí nghiệm trên là bao nhiêu kJ/kg (Làm tròn kết quả đến chữ số hàng đơn vị).<br><img src='file/tq-p3-cau-01.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>", "correctAnswer": "900"},
        {"id": 2124, "type": "fill_blank", "content": "Phần III - Câu 2. Một bánh xe máy được bơm căng không khí ở nhiệt độ $20^\\circ$C và áp suất $2$ atm. Coi thể tích khí trong lốp bánh xe không đổi. Khi để ngoài nắng nhiệt độ $42^\\circ$C, thì áp suất khí trong bánh xe bằng bao nhiêu atm? (Làm tròn kết quả đến chữ số hàng phần trăm).", "correctAnswer": "2,15"},
        {"id": 2125, "type": "fill_blank", "content": "Phần III - Câu 3. Động năng tịnh tiến trung bình của các phân tử khí bằng 0,5 eV thì nhiệt độ của khối khí đó bằng bao nhiêu Kelvin (Làm tròn kết quả đến chữ số hàng đơn vị).", "correctAnswer": "3865"},
        {"id": 2126, "type": "fill_blank", "content": "Phần III - Câu 4. Một lượng khí lí tưởng lưỡng nguyên tử thực hiện một quá trình biến đổi trạng thái trên hệ tọa độ $(T, p)$, quá trình này được biểu diễn bằng đoạn $1-2$ của một parabol mà đỉnh của nó trùng với gốc tọa độ như hình bên. Biết nội năng của $n$ mol khí lưỡng nguyên tử tính theo công thức $U = \\dfrac{5}{2}nRT$. Gọi $\\Delta U$ là độ biến thiên nội năng của khí và $A$ là độ lớn công do khí thực hiện. Tỉ số $\\dfrac{A}{\\Delta U}$ bằng bao nhiêu? (Làm tròn kết quả đến chữ số hàng phần mười)<br><img src='file/tq-p3-cau-04.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>", "correctAnswer": "0,2"},
        {"id": 2127, "type": "fill_blank", "content": "Phần III - Câu 5. Một dây dẫn có khối lượng phân bố đều bằng đồng $AB$ dài $30$ cm được treo bằng hai lò xo giống hệt nhau có độ cứng $k = 20$ N/m, $AB$ đặt trong từ trường đều có cảm ứng từ $\\vec{B}$ vuông góc với thanh và chiều từ ngoài vào trong như hình, độ lớn $B = 30$ mT. Cho dòng điện $I = 15$ A theo chiều từ $B$ đến $A$. So với khi chưa có dòng điện, độ biến dạng của lò xo khi thanh cân bằng sau khi cho dòng điện vào thay đổi bao nhiêu mm? (Làm tròn kết quả đến chữ số hàng phần trăm).<br><img src='file/tq-p3-cau-05.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>", "correctAnswer": "3,38"},
        {"id": 2128, "type": "fill_blank", "content": "Phần III - Câu 6. Một dây dẫn có chiều dài $l = 2$ m, điện trở $R = 4$ $\\Omega$ được uốn thành một khung dây hình vuông. Khung được đặt cố định trong một từ trường đều sao cho các đường sức từ vuông góc với mặt phẳng khung. Một nguồn điện có suất điện động $E = 2,7$ V và điện trở trong $r = 0$ được mắc vào một cạnh của khung dây như hình dưới. Cho cảm ứng từ tăng đều từ $0,02$ T đến $0,08$ T trong thời gian $0,05$ s, khung dây không bị biến dạng. Cường độ của dòng điện chạy trong mạch bằng bao nhiêu ampe (Làm tròn kết quả đến chữ số hàng phần trăm)<br><img src='file/tq-p3-cau-06.png' class='mt-4 mb-4 w-full max-w-xs mx-auto rounded-lg border border-gray-200 shadow-sm'><br>", "correctAnswer": "0,75"},
    ],
    thpt_pbc_01: [
        {"id": 2201, "type": "multiple_choice", "content": "Phần I - Câu 1. Cốc bia lạnh để trong không khí, ta thấy mặt ngoài của cốc có nước bám vào là vì<br><img src='file/pbc-cau-01.png' class='mt-4 mb-4 w-full max-w-xs mx-auto rounded-lg border border-gray-200 shadow-sm'><br>", "options": ["A. Hơi nước trong không khí ngưng tụ bám vào thành cốc.", "B. Hơi nước trong không khí đóng đặc bám vào thành cốc.", "C. Nước trong cốc thấm qua thành cốc.", "D. Hơi của cốc bia tỏa ra bám vào thành cốc."], "correctAnswer": "A"},
        {"id": 2202, "type": "multiple_choice", "content": "Phần I - Câu 2. Khi hàn điện, người thợ hàn phải đeo mặt nạ che mặt. Đeo mặt nạ che mắt mục đích là không cho tia nào sau đây tiếp xúc với da mặt và mắt?<br><img src='file/pbc-cau-02.png' class='mt-4 mb-4 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'><br>", "options": ["A. Rơn-ghen (X).", "B. Hồng ngoại (IR).", "C. Gamma ($\\gamma$).", "D. Tử ngoại (UV)."], "correctAnswer": "D"},
        {"id": 2203, "type": "multiple_choice", "content": "Phần I - Câu 3. Biết k là hằng số Boltzmann, động năng trung bình của phân tử khí lí tưởng phụ thuộc vào nhiệt độ tuyệt đối T được xác định bằng công thức nào sau đây?", "options": ["A. $E_đ = \\dfrac{3}{2kT}$.", "B. $E_đ = \\dfrac{3}{2}kT$.", "C. $E_đ = \\dfrac{2}{3}kT$.", "D. $E_đ = \\dfrac{2}{3kT}$."], "correctAnswer": "B"},
        {"id": 2204, "type": "multiple_choice", "content": "Phần I - Câu 4. Một mol khí lí tưởng, có nhiệt độ tuyệt đối T, có thể tích V. Hằng số $R = 8,31$ J/mol.K. Áp suất khí tác dụng lên thành bình là", "options": ["A. $p = \\dfrac{V}{RT}$.", "B. $p = \\dfrac{VR}{T}$.", "C. $p = \\dfrac{RT}{V}$.", "D. $p = \\dfrac{VT}{R}$."], "correctAnswer": "C"},
        {"id": 2205, "type": "multiple_choice", "content": "Phần I - Câu 5. Tác dụng khử mùi của viên long não là nhờ sự chuyển thể nào sau đây?<br><img src='file/pbc-cau-05.png' class='mt-4 mb-4 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'><br>", "options": ["A. Sự thăng hoa.", "B. Sự ngưng kết.", "C. Sự nóng chảy.", "D. Sự bay hơi."], "correctAnswer": "A"},
        {"id": 2206, "type": "multiple_choice", "content": "Phần I - Câu 6. Khi nguồn điện đang phát điện, bên trong nguồn điện các điện tích chuyển động như thế nào?<br><img src='file/pbc-cau-06.png' class='mt-4 mb-4 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'><br>", "options": ["A. Điện tích dương chuyển động cùng chiều điện trường, điện tích âm chuyển động ngược chiều điện trường.", "B. Các điện tích đều chuyển động cùng chiều điện trường.", "C. Các điện tích đều chuyển động ngược chiều điện trường.", "D. Điện tích dương chuyển động ngược chiều điện trường, điện tích âm chuyển động cùng chiều điện trường."], "correctAnswer": "D"},
        {"id": 2207, "type": "multiple_choice", "content": "Phần I - Câu 7. Hai điện tích điểm có cùng độ lớn, trái dấu nhau đặt gần nhau trong không khí tại hai điểm M và N (như hình vẽ bên). Tại điểm A cách đều hai điện tích điểm, vectơ cường độ điện trường tổng hợp có hướng<br><img src='file/pbc-cau-07.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>", "options": ["A. cùng hướng với vectơ $\\overrightarrow{MA}$.", "B. cùng hướng với vectơ $\\overrightarrow{MN}$.", "C. ngược hướng với vectơ $\\overrightarrow{MA}$.", "D. ngược hướng với vectơ $\\overrightarrow{MN}$."], "correctAnswer": "B"},
        {"id": 2208, "type": "multiple_choice", "content": "Phần I - Câu 8. Nhiệt lượng cung cấp cho một khối khí xác định, chỉ làm tăng nội năng của nó ($\\Delta U = Q$). Quá trình biến đổi này gọi là quá trình", "options": ["A. đẳng tích.", "B. đẳng nhiệt.", "C. tăng thể tích, giảm áp suất.", "D. đẳng áp."], "correctAnswer": "A"},
        {"id": 2209, "type": "multiple_choice", "content": "Phần I - Câu 9. Sản xuất muối là một nghề phổ biến của diêm dân ở các vùng ven biển nước ta. Sau khi cho nước biển chảy vào ruộng, nhờ ánh nắng mặt trời mà nước cạn dần để lại các hạt muối trắng tinh. Quá trình nước biển trong các ruộng muối cạn dần dưới tác dụng của ánh nắng mặt trời là sự<br><img src='file/pbc-cau-09.png' class='mt-4 mb-4 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'><br>", "options": ["A. ngưng tụ.", "B. nóng chảy.", "C. bay hơi.", "D. đông đặc."], "correctAnswer": "C"},
        {"id": 2210, "type": "multiple_choice", "content": "Phần I - Câu 10. Một lượng khí lí tưởng thực hiện một quá trình biến đổi trạng thái theo đồ thị như hình vẽ bên. Quá trình biến đổi trạng thái này là quá trình nào sau đây?<br><img src='file/pbc-cau-10.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>", "options": ["A. đẳng nhiệt.", "B. đẳng áp.", "C. áp suất tỷ lệ thuận với thể tích.", "D. đẳng tích."], "correctAnswer": "B"},
        {"id": 2211, "type": "multiple_choice", "content": "Phần I - Câu 11. Sử dụng thông tin ở bảng bên cho câu 11 và câu 12:<br><img src='file/pbc-cau-11.png' class='mt-4 mb-4 w-full max-w-lg mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Một miếng đồng có khối lượng 400 g được nung nóng, rồi cho vào một chậu nước lạnh. Khi nhiệt độ của miếng đồng giảm $2^\\circ$C thì nước nhận được một nhiệt lượng bằng", "options": ["A. 304 J.", "B. 352 J.", "C. 3520 J.", "D. 3040 J."], "correctAnswer": "A"},
        {"id": 2212, "type": "multiple_choice", "content": "Phần I - Câu 12. Sử dụng thông tin ở bảng bên cho câu 11 và câu 12:<br><img src='file/pbc-cau-11.png' class='mt-4 mb-4 w-full max-w-lg mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Có 4 miếng Sắt, Đồng, Thủy tinh và Đất có cùng khối lượng. Nếu lần lượt cung cấp cùng cho 4 miếng này một nhiệt lượng như nhau thì độ tăng nhiệt độ của miếng nào lớn nhất?", "options": ["A. Đồng.", "B. Đất.", "C. Thủy tinh.", "D. Sắt."], "correctAnswer": "A"},
        {"id": 2213, "type": "multiple_choice", "content": "Phần I - Câu 13. Sử dụng thông tin sau cho câu 13 và câu 14: Một nhóm học sinh lớp 12 trường THPT Chuyên Phan Bội Châu tiến hành thí nghiệm tạo sóng dừng trên một sợi dây đàn hồi có hai đầu AB cố định (với AB = 60 cm) thu được hình ảnh sóng dừng trên dây như hình vẽ bên.<br><img src='file/pbc-cau-13.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Khoảng thời gian ngắn nhất để dây duỗi thẳng hai lần liên tiếp là 0,05 s. Tần số của sóng dừng này bằng", "options": ["A. 20 Hz.", "B. 5 Hz.", "C. 10 Hz.", "D. 40 Hz."], "correctAnswer": "C"},
        {"id": 2214, "type": "multiple_choice", "content": "Phần I - Câu 14. Sử dụng thông tin sau cho câu 13 và câu 14: Một nhóm học sinh lớp 12 trường THPT Chuyên Phan Bội Châu tiến hành thí nghiệm tạo sóng dừng trên một sợi dây đàn hồi có hai đầu AB cố định (với AB = 60 cm) thu được hình ảnh sóng dừng trên dây như hình vẽ bên.<br><img src='file/pbc-cau-13.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Bước sóng trên dây có giá trị bằng", "options": ["A. 30 cm.", "B. 20 cm.", "C. 40 cm.", "D. 15 cm."], "correctAnswer": "A"},
        {"id": 2215, "type": "multiple_choice", "content": "Phần I - Câu 15. Sử dụng thông tin cho ở bảng bên cho các câu 15 và câu 16: Một nhóm học sinh lớp 12 trường THPT chuyên Phan Bội Châu sử dụng cảm biến điện thế để đo điện áp xoay chiều đặt vào hai đầu điện trở $R = 12$ $\\Omega$ vẽ được đồ thị điện áp như hình bên.<br><img src='file/pbc-cau-15.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Tần số của điện áp xoay chiều đặt vào hai đầu R là", "options": ["A. 50 Hz.", "B. 100 Hz.", "C. 12,5 Hz.", "D. 25 Hz."], "correctAnswer": "D"},
        {"id": 2216, "type": "multiple_choice", "content": "Phần I - Câu 16. Sử dụng thông tin cho ở bảng bên cho các câu 15 và câu 16: Một nhóm học sinh lớp 12 trường THPT chuyên Phan Bội Châu sử dụng cảm biến điện thế để đo điện áp xoay chiều đặt vào hai đầu điện trở $R = 12$ $\\Omega$ vẽ được đồ thị điện áp như hình bên.<br><img src='file/pbc-cau-15.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Điện áp hiệu dụng hai đầu R có giá trị là", "options": ["A. $1,5\\sqrt{2}$ V.", "B. 1,5 V.", "C. $3\\sqrt{2}$ V.", "D. 3 V."], "correctAnswer": "A"},
        {"id": 2217, "type": "multiple_choice", "content": "Phần I - Câu 17. Sử dụng thông tin sau cho câu 17 và câu 18: Hình vẽ bên biểu diễn sự phụ thuộc của nhiệt độ vào thời gian của 400 g nước khi được nung nóng.<br><img src='file/pbc-cau-17.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Trong thời gian từ thời điểm $T_1$ đến thời điểm $T_2$ ứng với quá trình chuyển thể nào sau đây?", "options": ["A. Đông đặc.", "B. Hóa hơi.", "C. nóng chảy.", "D. ngưng tụ."], "correctAnswer": "B"},
        {"id": 2218, "type": "multiple_choice", "content": "Phần I - Câu 18. Sử dụng thông tin sau cho câu 17 và câu 18: Hình vẽ bên biểu diễn sự phụ thuộc của nhiệt độ vào thời gian của 400 g nước khi được nung nóng.<br><img src='file/pbc-cau-17.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Biết nhiệt dung riêng của nước là 4180 J/kg.K. Trong thời gian từ $t_0 = 0$ đến thời điểm $T_1$, nhiệt lượng cần cung cấp cho nước là", "options": ["A. 108,68 kJ.", "B. 16720 kJ.", "C. 10868 kJ.", "D. 167,2 kJ."], "correctAnswer": "A"},
        {"id": 2219, "type": "true_false", "content": "Phần II - Câu 1. Trong ô tô, người ta thường đặt ở hệ thống tay lái một thiết bị nhằm bảo vệ người lái xe khi xe gặp tai nạn, gọi là “túi khí”. Trong túi khí thường chứa 87 g chất $\\mathrm{NaN_3}$, khi va chạm mạnh vào vật cản thì hệ thống cảm biến của xe sẽ kích thích chất rắn này làm nó phân hủy tạo thành Na và khí Nitơ. Khí Nitơ được tạo thành sẽ làm túi khí phồng lên, giúp người lái xe không va chạm trực tiếp vào hệ thống lái<br><img src='file/pbc-p2-cau-01.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Cho các phát biểu sau:", "options": [], "propositions": ["a) Túi khí được chế tạo bằng vật liệu co dãn, chịu được áp suất lớn.", "b) Phương trình phân hủy của chất $\\mathrm{NaN_3}$ là: $\\mathrm{NaN_3 \\rightarrow Na + N_3}$.", "c) Biết Na = 23; N = 14. Ở nhiệt độ sau khi $\\mathrm{NaN_3}$ phân hủy, 1 mol khí Nitơ có thể tích 24,0 lít/mol. Khi phân hủy hết $\\mathrm{NaN_3}$ thể tích khí Nitơ tạo thành là 48 lít.", "d) Bỏ qua thể tích khí trong túi trước khi phồng lên, bỏ qua thể tích của Na tạo thành. Nhiệt độ khí Nitơ sau khi phân hủy hết 87 g $\\mathrm{NaN_3}$ là $37^\\circ$C. Áp suất khí Nitơ sau khi túi khí phồng lên là 107,34 kPa."], "correctAnswer": {"0": "true", "1": "false", "2": "true", "3": "true"}},
        {"id": 2220, "type": "true_false", "content": "Phần II - Câu 2. Đua xe đạp rèn luyện thân thể đang là xu hướng thể thao được nhiều người ưa thích. Một chiếc xe đạp thể thao có giá từ vài triệu đến vài chục triệu VND. Líp xe gắn với trục của bánh xe sau là loại líp nhiều tầng có thể thay đổi tốc độ xe tùy thuộc vào địa hình đường chạy.<br><img src='file/pbc-p2-cau-02.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Cho các phát biểu sau:", "options": [], "propositions": ["a) Khi xe chạy trên đường (bánh xe lăn không trượt) thì lực ma sát nghỉ giữa bánh xe và mặt đường đóng vai trò lực phát động.", "b) Người đạp xe làm quay đĩa, nhờ dây xích truyền động cho líp làm bánh xe quay. Sự chuyển hóa năng lượng ở đây là từ năng lượng cơ bắp của người phần lớn thành động năng của hệ “xe + người”.", "c) Bán kính của đĩa gấp 3 lần bán kính nhỏ nhất của líp. Bánh xe có bán kính 30 cm. Vận động viên có thể đạp vào pê-đan làm đĩa quay với tốc độ 2,5 vòng/s. Tốc độ tối đa của xe là 50,9 km/h.", "d) Một hôm, vừa dắt xe ra để tập luyện thì vận động viên thấy bánh xe vẫn căng nhưng hơi non, sử dụng áp kế để đo áp suất khí trong lốp xe, áp kế chỉ 1,8 atm. Thể tích của xăm khi căng là V. Vận động viên này dùng bơm tay để bơm không khí vào xăm, mỗi lần bơm đưa vào xăm một thể tích 0,15 V không khí có áp suất 1 atm. Coi nhiệt độ không khí trong và ngoài xe như nhau và không đổi. Để áp suất khí trong lốp xe đạt chuẩn là 2,4 atm thì vẫn phải bơm đến 8 lần."], "correctAnswer": {"0": "true", "1": "true", "2": "true", "3": "false"}},
        {"id": 2221, "type": "true_false", "content": "Phần II - Câu 3. Máy lọc không khí trong gia đình có sơ đồ cấu tạo như hình bên. Quạt (5) có chức năng hút không khí ở ngoài vào máy để lọc không khí. Không khí đi qua các lưới lọc từ (1) đến (4) sẽ được “làm sạch”. Khoảng cách giữa lưới (2) và (3) là 10 cm (được xem là rất nhỏ so với kích thước của các lưới). Điện áp đặt vào hai lưới này là $U_{23} = 24$ V.<br><img src='file/pbc-p2-cau-03.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>1: Lớp lọc bụi có kích thước lớn.<br>2, 3: Lớp lọc tĩnh điện. &nbsp;&nbsp; 4: Lớp lọc vi khuẩn, mùi.<br>5: Quạt. &nbsp;&nbsp; 6: Nguồn điện.<br>Cho các phát biểu sau:", "options": [], "propositions": ["a) Trong không khí có bụi bẩn như tóc, lông thú, bụi vải khi đi qua lưới (1) thì sẽ bị giữ lại.", "b) Các hạt bụi mịn khi đi qua lưới (2) sẽ nhiễm điện dương và bị lưới (3) giữ lại. Còn màng lọc (4) được cấu tạo bởi than hoạt tính để loại bỏ mùi hôi, khói thuốc và khí độc hại; màng (4) còn có bộ phận phát tia UV để khử khuẩn.", "c) Cường độ điện trường giữa hai lưới (2) và (3) là 2,4 V/m.", "d) Một hạt bụi có khối lượng 1 mg, khi đi qua lưới (2) thì nhiễm điện tích 3 nC và có động năng 0,032 $\\mu$J. Hạt bụi này lúc chạm với lưới (3) nó có động năng 0,04 $\\mu$J."], "correctAnswer": {"0": "true", "1": "true", "2": "false", "3": "false"}},
        {"id": 2222, "type": "true_false", "content": "Phần II - Câu 4. Một nhóm học sinh ở một trường THPT tại Nghệ An đã tiến hành thí nghiệm đo nhiệt nóng chảy riêng của nước đá. Bố trí thí nghiệm, số liệu đo được và vẽ được đồ thị như hình dưới đây.<br><img src='file/pbc-p2-cau-04.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Cho các phát biểu sau:", "options": [], "propositions": ["a) Đo công suất tỏa nhiệt của điện trở là dụng cụ (2) trong sơ đồ bên.", "b) Oát kế đo công suất trong thí nghiệm có độ chính xác 0,01 W.", "c) Các bước tiến hành thí nghiệm là như sau: Đầu tiên bật biến thế nguồn, tiếp đến cho nước đá vào nhiệt lượng kế và hứng nước chảy ra bằng một chiếc cốc, tiến hành đo thời gian và đo công suất nhiệt, cân khối lượng nước chảy vào cốc.", "d) Khối lượng nước đá dùng trong thí nghiệm là $m = 25$ g. Nhiệt nóng chảy riêng đo được trong thí nghiệm này có giá trị trung bình là $\\lambda = 3,42.10^5$ J/kg."], "correctAnswer": {"0": "true", "1": "true", "2": "false", "3": "true"}},
        {"id": 2223, "type": "fill_blank", "content": "Phần III - Câu 1. Một nhóm học sinh THPT dùng một ấm điện đun sôi 1 kg nước ở áp suất khí quyển $10^5$ Pa, dùng nhiệt kế đo nhiệt độ của nước theo thời gian thì thu được đồ thị như hình bên. Nhiệt dung riêng của nước là 4180 J/kg.K. Cho rằng có 18,4% nhiệt lượng của ấm tỏa ra môi trường. Coi sự bay hơi ở nhiệt độ thường của nước trong ấm là không đáng kể. Công suất của ấm là bao nhiêu kW? (kết quả lấy đến một con số sau dấu phẩy)<br><img src='file/pbc-p3-cau-01.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>", "correctAnswer": "1,6"},
        {"id": 2224, "type": "fill_blank", "content": "Phần III - Câu 2. Trà đá vỉa hè đã là một nét đặc trưng của phố phường Hà Nội. Khi có khách gọi trà, người bán hàng rót nước trà từ ấm vào cốc, sau đó bỏ ít viên nước đá vào cốc, du khách sẽ được thưởng thức một cốc trà đá thơm mát. Mỗi viên nước đá trước khi bỏ vào cốc trà có khối lượng 30 g, nhiệt độ $-3^\\circ$C. Nhiệt dung riêng của nước đá là 1800 J/kg.K; nhiệt nóng chảy riêng của nước đá là $3,4.10^5$ J/kg. Mỗi cốc nước trà có khối lượng 250 g, nhiệt độ của nước trà trước khi rót vào cốc là $95^\\circ$C, nhiệt dung riêng của nước là 4200 J/kg.K; nhiệt dung riêng của nước trà là 4090 J/kg.K. Nếu bỏ qua sự mất nhiệt cho thành cốc và không khí xung quanh, sau khi đá tan hoàn toàn để có một cốc nước trà có nhiệt độ $19,7^\\circ$C thì người bán nước phải bỏ vào cốc mấy viên nước đá? (kết quả làm tròn đến hàng đơn vị)<br><img src='file/pbc-p3-cau-02.png' class='mt-4 mb-4 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'><br>", "correctAnswer": "6"},
        {"id": 2225, "type": "fill_blank", "content": "Phần III - Câu 3. Tiến hành thí nghiệm giao thoa ánh sáng với hai khe $S_1$ và $S_2$ với khoảng cách giữa hai khe là $a = 0,4$ mm, khoảng cách từ màn quan sát đến hai khe là $D = 2$m. Nguồn sáng phát ra đồng thời hai bức xạ đơn sắc có bước sóng $\\lambda_1 = 0,48$ $\\mu$m và $\\lambda_2$ chưa biết. Trên màn quan sát, trong đoạn $MN = 2,4$ cm (MN đo vuông góc với hệ vân, vân trung tâm là trung trực của đoạn MN) có 17 vân sáng, trong đó có 3 vân là kết quả trùng nhau của hai hệ vân bao gồm vân trung tâm và hai vân ngoài cùng ở M, N. Bước sóng $\\lambda_2$ bằng bao nhiêu $\\mu$m? (lấy đến 2 con số sau dấu phẩy)", "correctAnswer": "0,60"},
        {"id": 2226, "type": "fill_blank", "content": "Phần III - Câu 4. Một học sinh THPT Chuyên Phan Bội Châu tự làm một nhiệt kế gồm một cái ống thủy tinh thành mỏng nối với một cái bình nhỏ chứa chất lỏng. Dọc theo ống có gắn một thang đo có các vạch chia đều nhau. Khi bạn này nhúng nhiệt kế vào cốc nước đá đang tan thì nhiệt kế chỉ $t_0 = 5^\\circ$C, còn khi nhúng vào một nồi nước đang sôi thì nhiệt kế chỉ $t_1 = 95^\\circ$C. Khi đặt nhiệt kế này trong phòng thì nó chỉ $t = 25^\\circ$C. Nhiệt độ đúng trong phòng lúc đó là bao nhiêu $^\\circ$C? (kết quả lấy đến một con số sau dấu phẩy)", "correctAnswer": "22,2"},
        {"id": 2227, "type": "fill_blank", "content": "Phần III - Câu 5. Thuốc súng có khối lượng riêng $d = 1$ g/cm$^3$. Khi cháy thì biến thành khí chiếm thể tích gấp 100 lần thể tích thuốc và có khối lượng mol là 30 g/mol, có nhiệt độ 1000 K (xét lúc đạn sắp ra khỏi nòng). Biết hằng số khí $R = 8,31$ J/mol.K, $1$ atm $= 10^5$ Pa. Áp suất của thuốc súng khi đó bằng bao nhiêu atm? (kết quả lấy đến 1 con số sau dấu phẩy)", "correctAnswer": "27,7"},
        {"id": 2228, "type": "fill_blank", "content": "Phần III - Câu 6. Một lượng khí bị nén đã nhận một công có độ lớn 75 kJ. Khi nóng lên và đã tỏa ra môi trường một nhiệt lượng là 23 kJ. Độ biến thiên nội năng của khí là bao nhiêu kJ?(kết quả lấy đến một con số sau dấu phẩy)", "correctAnswer": "52"},
    ],
    thpt_pt_01: [
        {"id": 2301, "type": "multiple_choice", "content": "Phần I - Câu 1. Cho biết: $\\pi = 3,14$; $T\\ (K) = t\\ (^\\circ C) + 273$; $R = 8,31$ J.mol$^{-1}$.K$^{-1}$; $N_A = 6,02.10^{23}$ hạt/mol. Không làm tròn kết quả các phép tính trung gian.<br>Theo mô hình động học phân tử, khi tăng nhiệt độ của khí trong bình kín thì", "options": ["A. các phân tử khí chuyển động càng chậm.", "B. các phân tử khí chuyển động càng nhanh.", "C. áp suất khí trong bình giảm.", "D. áp suất khí trong bình không thay đổi."], "correctAnswer": "B"},
        {"id": 2302, "type": "multiple_choice", "content": "Phần I - Câu 2. Khi nói về nội năng của vật thì phát biểu nào sau đây là sai?", "options": ["A. Nội năng của một vật phụ thuộc vào nhiệt độ và thể tích của vật.", "B. Nội năng chính là nhiệt lượng của vật.", "C. Nội năng là một dạng năng lượng nên có thể chuyển hóa thành các dạng năng lượng khác.", "D. Nội năng của vật có thể tăng hoặc giảm."], "correctAnswer": "B"},
        {"id": 2303, "type": "multiple_choice", "content": "Phần I - Câu 3. Trong hệ toạ độ $(V, T)$, đường biểu diễn nào sau đây là đường đẳng áp?", "options": ["A. Đường thẳng song song với trục hoành.", "B. Đường thẳng song song với trục tung.", "C. Đường hypebol.", "D. Đường thẳng kéo dài đi qua gốc toạ độ."], "correctAnswer": "D"},
        {"id": 2304, "type": "multiple_choice", "content": "Phần I - Câu 4. Khi ấn pittông từ từ xuống để nén khí trong một xilanh kín thì", "options": ["A. áp suất khí tăng.", "B. áp suất khí giảm.", "C. nhiệt độ khí giảm.", "D. khối lượng khí tăng."], "correctAnswer": "A"},
        {"id": 2305, "type": "multiple_choice", "content": "Phần I - Câu 5. Nhiệt độ không tuyệt đối ứng với nhiệt độ là", "options": ["A. $0$ K.", "B. $0^\\circ$F.", "C. $273$ K.", "D. $0^\\circ$C."], "correctAnswer": "A"},
        {"id": 2306, "type": "multiple_choice", "content": "Phần I - Câu 6. Phương trình trạng thái khí lí tưởng cho biết mối liên hệ giữa các đại lượng nào sau đây?", "options": ["A. Nhiệt độ và áp suất.", "B. Nhiệt độ và thể tích.", "C. Thể tích và áp suất.", "D. Nhiệt độ, thể tích và áp suất."], "correctAnswer": "D"},
        {"id": 2307, "type": "multiple_choice", "content": "Phần I - Câu 7. Nội dung nào dưới đây không phải là tính chất của các phân tử khí?", "options": ["A. Chuyển động hỗn loạn xung quanh các vị trí cân bằng cố định.", "B. Chuyển động hỗn loạn, không ngừng.", "C. Nhiệt độ càng cao, các phân tử khí chuyển động càng nhanh.", "D. Các phân tử khí va chạm vào thành bình gây ra áp suất."], "correctAnswer": "A"},
        {"id": 2308, "type": "multiple_choice", "content": "Phần I - Câu 8. Trong các hiện tượng sau đây, hiện tượng nào không phải là sự bay hơi?", "options": ["A. Quần áo sau khi giặt được phơi khô.", "B. Mực khô sau khi viết.", "C. Lau ướt bảng, một lúc sau bảng sẽ khô.", "D. Sự tạo thành giọt nước đọng trên lá cây."], "correctAnswer": "D"},
        {"id": 2309, "type": "multiple_choice", "content": "Phần I - Câu 9. Đơn vị của nhiệt nóng chảy riêng trong hệ đo lường quốc tế SI là", "options": ["A. $\\dfrac{J}{K}$.", "B. $\\dfrac{J}{kg}$.", "C. $\\dfrac{J}{kg.K}$.", "D. $\\dfrac{J}{kg.^\\circ C}$."], "correctAnswer": "B"},
        {"id": 2310, "type": "multiple_choice", "content": "Phần I - Câu 10. Trong động học phân tử chất khí, gọi $R$ là hằng số của chất khí lí tưởng, $N_A$ là số Avogadro, $k$ là hằng số Boltzmann. Hệ thức đúng là", "options": ["A. $k = \\dfrac{R}{N_A}$.", "B. $k = R.N_A$.", "C. $k = R + N_A$.", "D. $k = \\sqrt{\\dfrac{R}{N_A}}$."], "correctAnswer": "A"},
        {"id": 2311, "type": "multiple_choice", "content": "Phần I - Câu 11. Động năng trung bình của chuyển động tịnh tiến phân tử khí lí tưởng liên hệ với hằng số Boltzmann và nhiệt độ tuyệt đối $T$ là", "options": ["A. $\\dfrac{1}{3}kT^2$.", "B. $\\dfrac{3}{2}kT$.", "C. $\\dfrac{3}{2}kT^2$.", "D. $\\dfrac{1}{3}kT$."], "correctAnswer": "B"},
        {"id": 2312, "type": "multiple_choice", "content": "Phần I - Câu 12. Quả bóng bay dù được buộc chặt để lâu ngày vẫn bị xẹp vì", "options": ["A. khi mới thổi, không khí từ miệng vào bóng còn nóng, sau đó lạnh dần nên co lại.", "B. cao su là chất đàn hồi nên sau khi bị thổi căng nó tự động co lại.", "C. giữa các phân tử của không khí có khoảng cách nên chúng có thể thoát qua vỏ bóng ra ngoài.", "D. giữa các phân tử của chất làm vỏ bóng có khoảng cách nên các phân tử khí có thể qua đó thoát ra."], "correctAnswer": "D"},
        {"id": 2313, "type": "multiple_choice", "content": "Phần I - Câu 13. Ở thang nhiệt độ Celsius nhiệt độ của vật là $27^\\circ$C thì ở thang đo nhiệt độ Kelvin nhiệt độ của vật (làm tròn đến hàng đơn vị) tương ứng là", "options": ["A. 27 K.", "B. 327 K.", "C. 246 K.", "D. 300 K."], "correctAnswer": "D"},
        {"id": 2314, "type": "multiple_choice", "content": "Phần I - Câu 14. Trong đồ thị (p,V), một lượng khí xác định biến đổi từ trạng thái (1) sang trạng thái (3) bằng hai đẳng quá trình: (1) $\\rightarrow$ (2) và (2) $\\rightarrow$ (3) như hình vẽ. Biết nhiệt độ của chất khí ở trạng thái (1) là $T_1 = 200$ K. Nhiệt độ của chất khí ở trạng thái (3) bằng<br><img src='file/pt-cau-14.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>", "options": ["A. 200 K.", "B. 400 K.", "C. 600 K.", "D. 300 K."], "correctAnswer": "B"},
        {"id": 2315, "type": "multiple_choice", "content": "Phần I - Câu 15. Một bình kín chứa khí Helium ở nhiệt độ $37^\\circ$C. Động năng trung bình của chuyển động tịnh tiến mỗi phân tử khí Helium xấp xỉ là", "options": ["A. $4,28.10^{-21}$ J.", "B. $7,66.10^{-22}$ J.", "C. $6,42.10^{-21}$ J.", "D. $2,07.10^{-23}$ J."], "correctAnswer": "C"},
        {"id": 2316, "type": "multiple_choice", "content": "Phần I - Câu 16. Một bóng thám không (coi như hình cầu lí tưởng) được chế tạo để có thể tăng bán kính lên tới $10$ m bay ở tầng khí quyển có áp suất $0,03$ atm và nhiệt độ $200$ K. Nếu bóng được bơm khí ở áp suất $1$ atm và nhiệt độ $300$ K thì bán kính của bóng khi bơm bằng", "options": ["A. 2,12 m.", "B. 2,71 m.", "C. 3,56 m.", "D. 1,78 m."], "correctAnswer": "C"},
        {"id": 2317, "type": "multiple_choice", "content": "Phần I - Câu 17. Chất ở thể nào dễ bị nén nhất?", "options": ["A. nước ở nhiệt độ $27^\\circ$C.", "B. Sắt ở nhiệt độ $27^\\circ$C.", "C. Khí.", "D. Lỏng."], "correctAnswer": "C"},
        {"id": 2318, "type": "multiple_choice", "content": "Phần I - Câu 18. Theo mô hình động học phân tử chất khí, áp suất khí trong bình kín", "options": ["A. tăng khi nhiệt độ giảm.", "B. không đổi khi nhiệt độ tăng.", "C. tăng khi nhiệt độ tăng.", "D. không đổi khi nhiệt độ giảm."], "correctAnswer": "C"},
        {"id": 2319, "type": "true_false", "content": "Phần II - Câu 1. Một khí cầu có thể tích luôn không đổi là $498,6$ m$^3$, khối lượng vỏ $145$ kg được bơm không khí từ ngoài vào đến áp suất bằng áp suất khí quyển bên ngoài. Biết: Không khí bên ngoài có nhiệt độ $27^\\circ$C, áp suất $10^5$ Pa; trước khi bơm, trong khí cầu chưa có khí; phía dưới của khí cầu có chế tạo một lỗ thông hơi với bên ngoài, lỗ này cũng là lỗ cấp nhiệt khi nung nóng không khí bên trong khí cầu; khối lượng mol của không khí là $29$ g/mol.<br>Cho các phát biểu sau:", "options": [], "propositions": ["a) Quá trình bơm không khí từ bên ngoài vào khí cầu là quá trình đẳng nhiệt.", "b) Các phân tử khí va chạm lên thành khí cầu gây nên áp suất chất khí.", "c) Khi nung nóng không khí bên trong khí cầu thì khối lượng riêng không khí trong khí cầu giảm.", "d) Để khí cầu bắt đầu bay lên thì cần nung nóng khối không khí bên trong khí cầu đến nhiệt độ là $127^\\circ$C."], "correctAnswer": {"0": "false", "1": "true", "2": "true", "3": "true"}},
        {"id": 2320, "type": "true_false", "content": "Phần II - Câu 2. Một hệ thống tản nhiệt cho CPU, có cấu trúc như hình bên. Bộ làm mát tiếp xúc trực tiếp với CPU, giúp hấp thụ nhiệt từ CPU. Chất lỏng làm mát sẽ chảy qua bộ làm mát, hấp thụ nhiệt và nóng lên. Các ống dẫn giúp lưu thông chất lỏng từ bộ làm mát đến bộ tản nhiệt và ngược lại. Tại bộ tản nhiệt, nhiệt lượng được giải phóng ra ngoài không khí nhờ luồng không khí mát được quạt thổi liên tục. Hệ thống này có các thông số sau:<br>+ Lưu lượng chất lỏng: $0,4$ lít/phút.<br>+ Nhiệt dung riêng chất lỏng: $4200$ J/kg.K.<br>+ Khối lượng riêng chất lỏng: $1000$ kg/m$^3$.<br>+ Công suất tỏa nhiệt của CPU khi hoạt động bình thường là $21$ W.<br>+ Hiệu suất làm mát của hệ thống là $80\\%$ (tức là $80\\%$ nhiệt lượng tỏa ra từ CPU được chất lỏng hấp thụ).<br><img src='file/pt-p2-cau-02.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Cho các phát biểu sau:", "options": [], "propositions": ["a) Bộ làm mát hấp thụ nhiệt từ CPU làm giảm nhiệt độ của CPU.", "b) Nhiệt lượng CPU tỏa ra trong một giờ khi hoạt động bình thường là $75$ kJ.", "c) Nếu coi nội năng của chất lỏng bằng tổng động năng của các phân tử. Trong thời gian $10$ phút thì lượng chất lỏng làm mát chạy qua CPU có nội năng tăng $10,8$ J.", "d) Chênh lệch nhiệt độ của chất lỏng đầu vào và đầu ra ở bộ làm mát là $0,6^\\circ$C."], "correctAnswer": {"0": "true", "1": "false", "2": "false", "3": "true"}},
        {"id": 2321, "type": "true_false", "content": "Phần II - Câu 3. Một người đi biển tìm thấy một cái chai kín có nút. Nút chai có mặt cắt ngang diện tích $2,3$ cm$^2$. Không khí trong chai có áp suất bằng áp suất khí quyển, nhiệt độ $30^\\circ$C và thể tích là $0,5$ lít. Người đi biển đặt cái chai lên trên một nguồn nhiệt, ở nhiệt độ $99^\\circ$C nút chai được đẩy ra ngoài. Cho biết áp suất khí quyển là $1,01.10^5$ Pa. Bỏ qua mọi thay đổi về thể tích của chai và trọng lượng của nút chai.<br>Cho các phát biểu sau:", "options": [], "propositions": ["a) Số mol khí trong chai là $0,02$ mol.", "b) Nhiệt độ của khí lúc nút chai được đẩy ra là $372$ K.", "c) Áp suất trong chai ngay trước khi nút chai là $1,14.10^5$ Pa.", "d) Lực ma sát nghỉ cực đại giữ nút chai đứng yên có độ lớn bằng $2,59$ N."], "correctAnswer": {"0": "true", "1": "true", "2": "false", "3": "false"}},
        {"id": 2322, "type": "true_false", "content": "Phần II - Câu 4. Ở điều kiện áp suất khí quyển là $p_1 = 1$ Bar $= 10^5$ Pa và nhiệt độ $t_1 = 27^\\circ$C người A trung bình mỗi nhịp hít không khí vào phổi sẽ thu được $m = 0,87$ g không khí, lượng khí hít vào này đủ để đi nuôi các tế bào chức năng trong cơ thể, các nhịp hít không khí vào cách nhau đều đặn với chu kỳ $\\tau_1 = 2,9$ s. Biết khối lượng mol không khí là $\\mu_K = 29$ g/mol và thể tích khoang phổi không đổi nên phần thể tích không khí hít vào trong mỗi nhịp là bằng nhau. Khi người A lên núi cao, áp suất khí quyển tại đó là $p_2 = 0,8$ Bar, nhiệt độ $t_2 = 17^\\circ$C thì người A phải hít vào với nhịp hít ngắn hơn, chu kỳ hít khí lúc này là $\\tau_2$ cũng nhỏ hơn thì mới lấy đủ không khí để nuôi các tế bào trong cơ thể.<br>Cho các phát biểu sau:", "options": [], "propositions": ["a) Động năng tịnh tiến trung bình chuyển động nhiệt của phân tử khí có đơn vị là W (Oát).", "b) Tốc độ căn quân phương của khí ở nhiệt độ $t_2$ là $30\\sqrt{277}$ m/s.", "c) Thể tích khí mỗi lần hít vào bằng $0,7479$ dm$^3$.", "d) Khi ở trên núi cao, chu kỳ hít khí lúc này là $\\tau_2 = 2,4$ s."], "correctAnswer": {"0": "false", "1": "true", "2": "true", "3": "true"}},
        {"id": 2323, "type": "fill_blank", "content": "Phần III - Câu 1. Nồi áp suất có van là 1 lỗ tròn có diện tích $1$ cm$^2$ luôn được ép chặt bởi 1 lò xo có độ cứng $390$ N/m và luôn bị nén $1$ cm. Ban đầu khí trong nồi ở áp suất khí quyển $10^5$ N/m$^2$ và nhiệt độ $27^\\circ$C. Để van bắt đầu mở ra thì nhiệt độ trong nồi bằng bao nhiêu $^\\circ$C (kết quả lấy đến hàng đơn vị)?", "correctAnswer": "144"},
        {"id": 2324, "type": "fill_blank", "content": "Phần III - Câu 2. Biết khối lượng mol của khí Nitrogen ($N_2$) là $28$ g/mol. Coi các phân tử khí $N_2$ là khí lí tưởng. Tính tốc độ căn quân phương của phân tử khí $N_2$ tại $200$ K ra đơn vị m/s (làm tròn kết quả đến hàng đơn vị).", "correctAnswer": "422"},
        {"id": 2325, "type": "fill_blank", "content": "Phần III - Câu 3. Dùng thông tin sau cho câu 3 và câu 4: Dùng bếp điện để đun một ấm nhôm khối lượng $600$ g đựng $1,5$ lít nước ở nhiệt độ $20^\\circ$C. Sau $35$ phút đã có $20\\%$ lượng nước trong ấm đã hoá hơi ở nhiệt độ sôi $100^\\circ$C. Biết chỉ có $75\\%$ nhiệt lượng mà bếp toả ra được dùng vào việc đun ấm nước; nhiệt dung riêng của nhôm $880$ J/kg.K; nhiệt dung riêng của nước là $4200$ J/kg.K; nhiệt hoá hơi riêng của nước ở nhiệt độ sôi $100^\\circ$C là $2,26.10^6$ J/kg; khối lượng riêng của nước là $1$ kg/lít.<br>Nhiệt lượng mà $1,5$ lít nước nhận được để tăng từ $20^\\circ$C đến sôi ở $100^\\circ$C là bao nhiêu kJ (làm tròn kết quả đến hàng đơn vị)?", "correctAnswer": "504"},
        {"id": 2326, "type": "fill_blank", "content": "Phần III - Câu 4. Dùng thông tin sau cho câu 3 và câu 4: Dùng bếp điện để đun một ấm nhôm khối lượng $600$ g đựng $1,5$ lít nước ở nhiệt độ $20^\\circ$C. Sau $35$ phút đã có $20\\%$ lượng nước trong ấm đã hoá hơi ở nhiệt độ sôi $100^\\circ$C. Biết chỉ có $75\\%$ nhiệt lượng mà bếp toả ra được dùng vào việc đun ấm nước; nhiệt dung riêng của nhôm $880$ J/kg.K; nhiệt dung riêng của nước là $4200$ J/kg.K; nhiệt hoá hơi riêng của nước ở nhiệt độ sôi $100^\\circ$C là $2,26.10^6$ J/kg; khối lượng riêng của nước là $1$ kg/lít.<br>Công suất trung bình của bếp điện là bao nhiêu Oát (W) (làm tròn kết quả đến hàng đơn vị)?", "correctAnswer": "777"},
        {"id": 2327, "type": "fill_blank", "content": "Phần III - Câu 5. Dùng thông tin sau cho câu 5 và câu 6: Một bình kín hình trụ, đặt thẳng đứng có chiều dài $L$ được chia thành hai phần nhờ pit-tông mỏng cách nhiệt có khối lượng $m = 600$ g. Phần 1 chứa khí He, phần 2 chứa khí $H_2$ có cùng khối lượng và ở cùng nhiệt độ là $27^\\circ$C. Pit-tông cân bằng và cách đáy dưới một đoạn $0,6L$. Tiết diện bình là $S = 1$ dm$^2$; lấy $g = 10$ m/s$^2$. Khối lượng mol của He và $H_2$ lần lượt là $4$ g/mol, $2$ g/mol. Bỏ qua ma sát giữa pit-tông và xi lanh.<br><img src='file/pt-p3-cau-05.png' class='mt-4 mb-4 w-full max-w-xs mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Áp suất khí trong phần 2 khi nhiệt độ $27^\\circ$C bằng bao nhiêu kPa (làm tròn kết quả đến chữ số hàng phần mười)?", "correctAnswer": "2,4"},
        {"id": 2328, "type": "fill_blank", "content": "Phần III - Câu 6. Dùng thông tin sau cho câu 5 và câu 6: Một bình kín hình trụ, đặt thẳng đứng có chiều dài $L$ được chia thành hai phần nhờ pit-tông mỏng cách nhiệt có khối lượng $m = 600$ g. Phần 1 chứa khí He, phần 2 chứa khí $H_2$ có cùng khối lượng và ở cùng nhiệt độ là $27^\\circ$C. Pit-tông cân bằng và cách đáy dưới một đoạn $0,6L$. Tiết diện bình là $S = 1$ dm$^2$; lấy $g = 10$ m/s$^2$. Khối lượng mol của He và $H_2$ lần lượt là $4$ g/mol, $2$ g/mol. Bỏ qua ma sát giữa pit-tông và xi lanh.<br><img src='file/pt-p3-cau-05.png' class='mt-4 mb-4 w-full max-w-xs mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Giữ nhiệt độ ở phần 2 không đổi, nung nóng phần 1 đến nhiệt độ $600$ K thì pit-tông cách đáy dưới khoảng là $h$. Tìm tỉ số $\\dfrac{h}{L}$ (làm tròn kết quả đến chữ số hàng phần trăm).", "correctAnswer": "0,45"},
    ],
    thpt_nb_01: [
        {"id": 2401, "type": "multiple_choice", "content": "Phần I - Câu 1. Cho biết: $T\\ (K) = t\\ (^\\circ C) + 273$; $R = 8,31$ J.mol$^{-1}$.K$^{-1}$; $N_A = 6,02.10^{23}$ hạt/mol.<br>Trong hệ đơn vị SI, nhiệt nóng chảy riêng có đơn vị là", "options": ["A. J.K.", "B. J.s.", "C. J/kg.", "D. J/(kg.K)."], "correctAnswer": "C"},
        {"id": 2402, "type": "multiple_choice", "content": "Phần I - Câu 2. Người ta thực hiện thay đổi nhiệt độ đối với một khối khí lí tưởng xác định. Nếu tăng nhiệt độ của khối khí này với áp suất không đổi thì khối lượng riêng của nó sẽ", "options": ["A. giảm.", "B. có thể tăng hoặc giảm.", "C. tăng.", "D. không thay đổi."], "correctAnswer": "A"},
        {"id": 2403, "type": "multiple_choice", "content": "Phần I - Câu 3. Một khí cầu có lỗ hở phía dưới để áp suất khí trong và ngoài khí cầu như nhau; khi chưa được làm nóng thì không khí trong khí cầu có nhiệt độ bằng nhiệt độ bên ngoài là $28^\\circ$C; để khí cầu có thể bay lên người ta làm nóng không khí trong khí cầu lên $51^\\circ$C. So với số mol khí trong khí cầu khi chưa làm nóng, phần trăm số mol khí đã thoát ra khỏi khí cầu gần nhất với giá trị nào sau đây?", "options": ["A. 45,1%.", "B. 7,1%.", "C. 82,1%.", "D. 7,6%."], "correctAnswer": "B"},
        {"id": 2404, "type": "multiple_choice", "content": "Phần I - Câu 4. Gọi $A$ và $Q$ lần lượt là công và nhiệt lượng mà vật nhận được. Độ biến thiên nội năng ($\\Delta U$) của vật là", "options": ["A. $\\Delta U = A + Q$.", "B. $\\Delta U = \\dfrac{Q}{A}$.", "C. $\\Delta U = A.Q$.", "D. $\\Delta U = \\dfrac{A}{Q}$."], "correctAnswer": "A"},
        {"id": 2405, "type": "multiple_choice", "content": "Phần I - Câu 5. Hình bên là đường đẳng áp của cùng một khối khí lí tưởng ứng với áp suất $p_1$, $p_2$. Nhận xét nào sau đây là đúng?<br><img src='file/nb-cau-05.png' class='mt-4 mb-4 w-full max-w-xs mx-auto rounded-lg border border-gray-200 shadow-sm'><br>", "options": ["A. $p_1 < p_2$.", "B. $p_1 \\le p_2$.", "C. $p_1 > p_2$.", "D. $p_1 \\ge p_2$."], "correctAnswer": "C"},
        {"id": 2406, "type": "multiple_choice", "content": "Phần I - Câu 6. Nhiệt dung riêng của đồng là $380$ J/(kg.K). Thông tin đó cho biết", "options": ["A. nhiệt lượng cần truyền cho $1$ kg đồng để làm cho nhiệt độ của nó tăng thêm $1$ K là $380$ J.", "B. khi truyền cho $1$ kg đồng nhiệt lượng $1$ J thì nhiệt độ của nó tăng thêm $380$ K.", "C. nhiệt lượng cần truyền cho một lượng đồng bất kì để nhiệt độ của nó tăng thêm $1$ K là $380$ J.", "D. khi truyền cho $380$ kg đồng nhiệt lượng $1$ J thì nhiệt độ của nó tăng thêm $1$ K."], "correctAnswer": "A"},
        {"id": 2407, "type": "multiple_choice", "content": "Phần I - Câu 7. Gọi $p$, $V$ và $T$ lần lượt là áp suất, thể tích và nhiệt độ tuyệt đối của một khối khí lí tưởng xác định. Công thức nào sau đây mô tả đúng định luật Charles?", "options": ["A. $VT =$ hằng số.", "B. $\\dfrac{V}{T} =$ hằng số.", "C. $\\dfrac{p}{T} =$ hằng số.", "D. $pV =$ hằng số."], "correctAnswer": "B"},
        {"id": 2408, "type": "multiple_choice", "content": "Phần I - Câu 8. Vào ban đêm, hơi nước trong không khí chuyển thành các giọt sương. Đó là quá trình", "options": ["A. hóa hơi.", "B. nóng chảy.", "C. ngưng tụ.", "D. đông đặc."], "correctAnswer": "C"},
        {"id": 2409, "type": "multiple_choice", "content": "Phần I - Câu 9. Khi nói về khí lí tưởng, phát biểu nào sau đây không đúng?", "options": ["A. Khí lí tưởng là khí tuân theo đúng các định luật Boyle và Charles.", "B. Khí lí tưởng là chất khí gồm các phân tử có kích thước rất nhỏ, có thể bỏ qua.", "C. Va chạm của các phân tử khí lí tưởng với nhau và với thành bình là va chạm hoàn toàn đàn hồi.", "D. Khí lí tưởng là chất khí gồm các phân tử có khối lượng rất nhỏ có thể bỏ qua."], "correctAnswer": "D"},
        {"id": 2410, "type": "multiple_choice", "content": "Phần I - Câu 10. Nội năng của một vật", "options": ["A. phụ thuộc cả vào nhiệt độ và thể tích của vật.", "B. phụ thuộc vào thể tích của vật, không phụ thuộc vào nhiệt độ của vật.", "C. phụ thuộc vào nhiệt độ của vật, không phụ thuộc vào thể tích của vật.", "D. không phụ thuộc vào nhiệt độ và cũng không phụ thuộc vào thể tích của vật."], "correctAnswer": "A"},
        {"id": 2411, "type": "multiple_choice", "content": "Phần I - Câu 11. Nhiệt nóng chảy riêng ở nhiệt độ nóng chảy dưới áp suất tiêu chuẩn của nước đá là $3,3.10^5$ J/kg. Nhiệt lượng cần cung cấp cho $500$ g nước đá nóng chảy hoàn toàn ở nhiệt độ nóng chảy dưới áp suất tiêu chuẩn là", "options": ["A. 165 kJ.", "B. 660 kJ.", "C. 165 J.", "D. 660 J."], "correctAnswer": "A"},
        {"id": 2412, "type": "multiple_choice", "content": "Phần I - Câu 12. Trong các nhóm thông số dưới đây, nhóm thông số nào là nhóm các thông số trạng thái của một lượng khí xác định?", "options": ["A. Áp suất, nhiệt độ, thể tích.", "B. Khối lượng, nhiệt độ, thể tích.", "C. Khối lượng, áp suất, thể tích.", "D. Áp suất, nhiệt độ, khối lượng."], "correctAnswer": "A"},
        {"id": 2413, "type": "multiple_choice", "content": "Phần I - Câu 13. Một nhóm học sinh liệt kê các bước để thực hiện phép đo nhiệt độ của vật như sau:<br>(1) Đọc và ghi kết quả đo.<br>(2) Thực hiện phép đo nhiệt độ.<br>(3) Ước lượng nhiệt độ của vật cần đo.<br>(4) Hiệu chỉnh nhiệt kế.<br>(5) Lựa chọn nhiệt kế phù hợp.<br>Sắp xếp đúng thứ tự các bước khi tiến hành đo nhiệt độ của vật?", "options": ["A. (4) $\\rightarrow$ (3) $\\rightarrow$ (5) $\\rightarrow$ (2) $\\rightarrow$ (1).", "B. (3) $\\rightarrow$ (5) $\\rightarrow$ (4) $\\rightarrow$ (2) $\\rightarrow$ (1).", "C. (5) $\\rightarrow$ (2) $\\rightarrow$ (4) $\\rightarrow$ (3) $\\rightarrow$ (1).", "D. (3) $\\rightarrow$ (5) $\\rightarrow$ (2) $\\rightarrow$ (4) $\\rightarrow$ (1)."], "correctAnswer": "B"},
        {"id": 2414, "type": "multiple_choice", "content": "Phần I - Câu 14. Gọi $p$ là áp suất chất khí, $\\mu$ là mật độ của phân tử khí, $m$ là khối lượng của phân tử khí, $\\overline{v^2}$ là trung bình của các bình phương tốc độ phân tử khí lí tưởng. Hệ thức đúng là", "options": ["A. $p = \\dfrac{2}{3}\\mu m\\overline{v^2}$.", "B. $p = \\dfrac{3}{2}\\mu m\\overline{v^2}$.", "C. $p = \\mu m\\overline{v^2}$.", "D. $p = \\dfrac{1}{3}\\mu m\\overline{v^2}$."], "correctAnswer": "D"},
        {"id": 2415, "type": "multiple_choice", "content": "Phần I - Câu 15. Trong các thí nghiệm đo nhiệt dung riêng, nhiệt nóng chảy riêng, nhiệt hóa hơi riêng cần sử dụng bình nhiệt lượng kế có vỏ làm bằng vật liệu", "options": ["A. cách nhiệt tốt.", "B. dẫn nhiệt tốt.", "C. có khối lượng riêng lớn.", "D. có nhiều màu."], "correctAnswer": "A"},
        {"id": 2416, "type": "multiple_choice", "content": "Phần I - Câu 16. Quá trình các chất chuyển từ thể rắn sang thể lỏng được gọi là", "options": ["A. sự hóa hơi.", "B. sự nóng chảy.", "C. sự ngưng tụ.", "D. chuyển động Brown."], "correctAnswer": "B"},
        {"id": 2417, "type": "multiple_choice", "content": "Phần I - Câu 17. Công thức chuyển nhiệt độ từ thang Kelvin sang thang Celsius là", "options": ["A. $t\\ (^\\circ C) = T\\ (K) - 273$.", "B. $t\\ (^\\circ C) = T\\ (K)/273$.", "C. $t\\ (^\\circ C) = T\\ (K).273$.", "D. $t\\ (^\\circ C) = T\\ (K) + 273$."], "correctAnswer": "A"},
        {"id": 2418, "type": "multiple_choice", "content": "Phần I - Câu 18. Trong thí nghiệm kiểm chứng định luật Boyle, việc dịch chuyển pit-tông từ từ nhằm đảm bảo<br><img src='file/nb-cau-18.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>", "options": ["A. khối lượng khí trong xi lanh không đổi.", "B. thể tích khí trong xi lanh không đổi.", "C. áp suất khí trong xi lanh không đổi.", "D. nhiệt độ khí trong xi lanh không đổi."], "correctAnswer": "D"},
        {"id": 2419, "type": "true_false", "content": "Phần II - Câu 1. Một chiếc cốc được làm bằng kim loại đựng nước nguội, cốc không có nắp đậy. Người ta làm cho nước trong cốc chuyển từ thể lỏng thành thể khí qua 3 bước sau:<br>Bước 1: Để cốc nước ở nơi có nắng và gió, lượng nước trong cốc giảm đi.<br>Bước 2: Đặt cốc nước lên trên ngọn lửa đèn cồn để đun tới khi nước sôi.<br>Bước 3: Tiếp tục đun sôi nước tới khi cạn hết thì dừng lại.<br>Cho các phát biểu sau:", "options": [], "propositions": ["a) Quá trình nước chuyển từ thể lỏng thành thể khí được gọi là sự hóa hơi.", "b) Ở bước 2, sự hóa hơi của nước chỉ diễn ra ở trong lòng chất lỏng.", "c) Ở bước 3, nhiệt độ của nước trong cốc tăng liên tục.", "d) Ở bước 1, lượng nước trong cốc giảm đi do có sự bay hơi."], "correctAnswer": {"0": "true", "1": "false", "2": "false", "3": "true"}},
        {"id": 2420, "type": "true_false", "content": "Phần II - Câu 2. Một lượng khí lí tưởng xác định biến đổi theo ba giai đoạn từ trạng thái 1 đến trạng thái 2 đến trạng thái 3 rồi về trạng thái 1 như Hình a<br><img src='file/nb-p2-cau-02.png' class='mt-4 mb-4 w-full max-w-2xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Cho các phát biểu sau:", "options": [], "propositions": ["a) Quá trình biến đổi từ trạng thái 2 đến trạng thái 3 là quá trình đẳng nhiệt, thể tích tăng và áp suất giảm.", "b) Trong hệ trục toạ độ $OpT$ thì quá trình biến đổi trạng thái của lượng khí đã cho có dạng như Hình b.", "c) Quá trình biến đổi từ trạng thái 1 đến trạng thái 2 là quá trình đẳng áp, thể tích tăng và nhiệt độ tăng.", "d) Trong hệ trục toạ độ $OpV$ thì quá trình biến đổi trạng thái của lượng khí đã cho có dạng như Hình c."], "correctAnswer": {"0": "false", "1": "true", "2": "true", "3": "false"}},
        {"id": 2421, "type": "true_false", "content": "Phần II - Câu 3. Một bình đựng $2$ kg nước có nhiệt độ $30^\\circ$C. Thả một miếng đồng nặng $200$ g có nhiệt độ $500^\\circ$C vào bình nước. Nhiệt dung riêng của nước là $4200$ J/(kg.K) và nhiệt dung riêng của đồng là $380$ J/(kg.K).<br>Cho các phát biểu sau:", "options": [], "propositions": ["a) Nội năng của miếng đồng không thay đổi.", "b) Khi cân bằng nhiệt thì nhiệt độ của hệ là $115^\\circ$C.", "c) Miếng đồng và nước luôn ở trạng thái cân bằng nhiệt.", "d) Nhiệt năng truyền từ miếng đồng sang nước."], "correctAnswer": {"0": "false", "1": "false", "2": "false", "3": "true"}},
        {"id": 2422, "type": "true_false", "content": "Phần II - Câu 4. Hình vẽ bên mô tả sơ đồ một chiếc ghế nâng hạ bằng khí thông qua chuyển động lên xuống của xi lanh nối với mặt ghế. Thanh nén khí cố định trên đế bịt kín một lượng khí lí tưởng trong xi lanh. Bỏ qua ma sát giữa thanh nén và xi lanh. Tổng khối lượng của mặt ghế và xi lanh là $6$ kg, tiết diện của thanh nén là $30$ cm$^2$. Một học sinh nặng $54$ kg ngồi lên ghế (hai chân để lơ lửng không chạm mặt sàn) thì ghế hạ xuống $12$ cm khi ổn định. Coi nhiệt độ của khí trong xi lanh không đổi, áp suất khí quyển là $10^5$ Pa và lấy $g = 10$ m/s$^2$.<br><img src='file/nb-p2-cau-04.png' class='mt-4 mb-4 w-full max-w-xs mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Cho các phát biểu sau:", "options": [], "propositions": ["a) Khi ghế để trống, áp suất của khí trong xi lanh bằng áp suất khí quyển.", "b) Khi ghế để trống, cột khí trong xi lanh dài $20$ cm.", "c) Khi học sinh ngồi trên ghế, áp suất của khí trong xi lanh là $2.10^5$ Pa.", "d) Quá trình ghế hạ xuống, khí trong xi lanh sinh công."], "correctAnswer": {"0": "false", "1": "true", "2": "false", "3": "false"}},
        {"id": 2423, "type": "fill_blank", "content": "Phần III - Câu 1. Người ta dùng ấm điện có công suất $1000$ W để đun một lượng nước có khối lượng $m$ từ $20^\\circ$C lên tới $100^\\circ$C. Thời gian đun là $7$ phút; coi hiệu suất là $100\\%$, bỏ qua lượng nước hoá hơi; biết nhiệt dung riêng của nước là $4200$ J/(kg.K). Giá trị $m$ bằng bao nhiêu kg (kết quả làm tròn đến chữ số hàng phần trăm)?", "correctAnswer": "1,25"},
        {"id": 2424, "type": "fill_blank", "content": "Phần III - Câu 2. Một bình có dung tích $10$ lít chứa một lượng khí hydrogen có khối lượng mol là $2$ g/mol bị nén ở áp suất $5.10^6$ Pa và nhiệt độ $7^\\circ$C. Khi nung nóng bình, do bình hở nên có một phần khí thoát ra; phần khí còn lại có nhiệt độ $17^\\circ$C và vẫn dưới áp suất như cũ. Khối lượng khí đã thoát ra khỏi bình là bao nhiêu gam (kết quả làm tròn đến chữ số hàng phần chục)?", "correctAnswer": "1,5"},
        {"id": 2425, "type": "fill_blank", "content": "Phần III - Câu 3. Một vật nhận nhiệt lượng $200$ J, nó dãn nở và thực hiện công $40$ J. Độ biến thiên nội năng của vật đó bằng bao nhiêu J?", "correctAnswer": "160"},
        {"id": 2426, "type": "fill_blank", "content": "Phần III - Câu 4. Trong thí nghiệm xác định nhiệt hoá hơi riêng của nước, người ta dùng một nguồn điện ổn định cung cấp công suất $500$ W để đun nước chứa trong một nhiệt lượng kế mở nắp. Để xác định khối lượng của nước còn lại trong nhiệt lượng kế, người ta đặt nhiệt lượng kế lên cân điện tử để đo rồi lấy kết quả hiển thị trên cân điện tử trừ đi khối lượng của nhiệt lượng kế. Sau khi đun được một thời gian thì nước bắt đầu sôi, khối lượng nước còn lại trong nhiệt lượng kế được xác định là $165$ g. Đun tiếp cho nước sôi trong $5$ phút nữa thì khối lượng nước còn lại trong nhiệt lượng kế là $100$ g. Coi hiệu suất của quá trình đun là $100\\%$. Nhiệt hóa hơi riêng của nước được xác định thông qua thí nghiệm này là $x.10^6$ J/kg. Tìm $x$ (kết quả làm tròn đến chữ số hàng phần chục).", "correctAnswer": "2,3"},
        {"id": 2427, "type": "fill_blank", "content": "Phần III - Câu 5. Khi thở ra, dung tích của phổi là $2,40$ lít và áp suất của không khí trong phổi là $101,70.10^3$ Pa. Cho biết khi hít vào, áp suất này có giá trị $101,01.10^3$ Pa. Nhiệt độ của cơ thể người không thay đổi. Dung tích của phổi khi hít vào là bao nhiêu lít (kết quả làm tròn đến chữ số hàng phần trăm)?", "correctAnswer": "2,42"},
        {"id": 2428, "type": "fill_blank", "content": "Phần III - Câu 6. Coi không khí là một khí đồng nhất có khối lượng mol $29$ g/mol. Nếu không khí ở nhiệt độ $17^\\circ$C thì tốc độ căn quân phương của phân tử khí (căn bậc hai của trung bình các bình phương tốc độ) bằng bao nhiêu m/s (kết quả làm tròn đến chữ số hàng đơn vị)?", "correctAnswer": "499"},
    ],
    thpt_cp_01: [
        {"id": 2501, "type": "multiple_choice", "content": "Phần I - Câu 1. Khi trung bình của các bình phương tốc độ của phân tử khí tăng gấp 2 lần thì nhiệt độ tuyệt đối của khối khí sẽ", "options": ["A. tăng 2 lần.", "B. tăng 4 lần.", "C. giảm 2 lần.", "D. giảm 4 lần."], "correctAnswer": "A"},
        {"id": 2502, "type": "multiple_choice", "content": "Phần I - Câu 2. Trong thời tiết mùa đông giá lạnh ở trong phòng học nếu sờ tay vào song sắt cửa sổ ta có cảm giác lạnh nhưng sờ tay vào bàn gỗ ta có cảm giác đỡ lạnh hơn. Gọi $T_1$, $T_2$ và $T_3$ lần lượt là nhiệt độ của bàn tay, song sắt cửa sổ và bàn gỗ. Phát biểu nào sau đây đúng?", "options": ["A. $T_1 < T_2 = T_3$.", "B. $T_1 > T_2 = T_3$.", "C. $T_3 = T_1 > T_2$.", "D. $T_3 = T_1 < T_2$."], "correctAnswer": "B"},
        {"id": 2503, "type": "multiple_choice", "content": "Phần I - Câu 3. Hãy sắp xếp các bước sau theo đúng thứ tự tiến hành <b>Thí nghiệm đo nhiệt dung riêng của nước</b>.<br><img src='file/cp-cau-03.png' class='mt-4 mb-4 w-full max-w-2xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>", "options": ["A. 6–5–4–3–2–1.", "B. 2–3–4–5–6–1.", "C. 6–4–3–5–2–1.", "D. 1–2–4–5–6–3."], "correctAnswer": "C"},
        {"id": 2504, "type": "multiple_choice", "content": "Phần I - Câu 4. Một lượng khí lí tưởng xác định biến đổi trạng thái theo đồ thị như hình vẽ, quá trình biến đổi từ trạng thái từ 1 đến trạng thái 2 là quá trình<br><img src='file/cp-cau-04.png' class='mt-4 mb-4 w-full max-w-xs mx-auto rounded-lg border border-gray-200 shadow-sm'><br>", "options": ["A. dãn đẳng nhiệt.", "B. dãn đẳng áp.", "C. làm nóng đẳng tích.", "D. nén đẳng áp."], "correctAnswer": "B"},
        {"id": 2505, "type": "multiple_choice", "content": "Phần I - Câu 5. Với mô hình động học phân tử, sự khác biệt về độ lớn của lực tương tác giữa các phân tử trong chất rắn, chất lỏng, chất khí dẫn đến sự", "options": ["A. khác biệt về cấu trúc của chúng.", "B. đồng nhất về cấu trúc của chúng.", "C. đồng nhất về khối lượng của chúng.", "D. khác biệt về khối lượng của chúng."], "correctAnswer": "A"},
        {"id": 2506, "type": "multiple_choice", "content": "Phần I - Câu 6. Phát biểu nào sau đây là sai khi nói về chất khí?", "options": ["A. Chất khí không có hình dạng và thể tích riêng.", "B. Lực tương tác giữa các nguyên tử, phân tử rất yếu.", "C. Các phân tử khí ở rất gần nhau.", "D. Chất khí luôn chiếm toàn bộ thể tích bình chứa và có thể nén được dễ dàng."], "correctAnswer": "C"},
        {"id": 2507, "type": "multiple_choice", "content": "Phần I - Câu 7. Câu nào sau đây nói về truyền nhiệt và thực hiện công là không đúng?", "options": ["A. Trong thực hiện công có sự chuyển hóa từ nội năng thành cơ năng và ngược lại.", "B. Trong truyền nhiệt có sự chuyển hóa từ cơ năng sang nội năng và ngược lại.", "C. Trong truyền nhiệt có sự truyền động năng từ phân tử này sang phân tử khác.", "D. Thực hiện công là quá trình có thể làm thay đổi nội năng của vật."], "correctAnswer": "B"},
        {"id": 2508, "type": "multiple_choice", "content": "Phần I - Câu 8. Một chất lỏng có khối lượng $m$, nhiệt hoá hơi riêng là $L$, nhiệt nóng chảy riêng là $\\lambda$, nhiệt dung riêng $c$. Nhiệt hóa hơi được xác định bằng công thức", "options": ["A. $Q = \\lambda m$.", "B. $Q = mc.\\Delta t$.", "C. $Q = \\Delta U - A$.", "D. $Q = Lm$."], "correctAnswer": "D"},
        {"id": 2509, "type": "multiple_choice", "content": "Phần I - Câu 9. Để xác định nhiệt nóng chảy riêng của một chất bằng thực nghiệm, người ta cần phải đo các đại lượng nào?", "options": ["A. nhiệt lượng cần cung cấp để vật nóng chảy.", "B. khối lượng chất cần đo trong thí nghiệm.", "C. nhiệt lượng cần cung cấp, khối lượng và độ tăng nhiệt độ của vật cần đo trong thí nghiệm.", "D. nhiệt lượng cần cung cấp để vật nóng chảy và khối lượng vật cần đo trong thí nghiệm."], "correctAnswer": "D"},
        {"id": 2510, "type": "multiple_choice", "content": "Phần I - Câu 10. Trong công nghệ sản xuất nhôm, người ta làm cho quặng nhôm chuyển từ dạng rắn sang dạng lỏng trước khi điện phân. Quá trình chuyển thể này gọi là", "options": ["A. nóng chảy.", "B. hóa hơi.", "C. đông đặc.", "D. ngưng tụ."], "correctAnswer": "A"},
        {"id": 2511, "type": "multiple_choice", "content": "Phần I - Câu 11. Trong động học phân tử chất khí, gọi $R$ là hằng số của chất khí lí tưởng, $N_A$ là số Avogadro, $k$ là hằng số Boltzmann. Hệ thức đúng là", "options": ["A. $k = R + N_A$.", "B. $k = \\sqrt{\\dfrac{R}{N_A}}$.", "C. $k = R.N_A$.", "D. $k = \\dfrac{R}{N_A}$."], "correctAnswer": "D"},
        {"id": 2512, "type": "multiple_choice", "content": "Phần I - Câu 12. Quá trình biến đổi trạng thái của một lượng khí nhất định khi thể tích không đổi gọi là", "options": ["A. quá trình đẳng tích.", "B. quá trình đẳng nhiệt.", "C. quá trình đoạn nhiệt.", "D. quá trình đẳng áp."], "correctAnswer": "A"},
        {"id": 2513, "type": "multiple_choice", "content": "Phần I - Câu 13. Cảm biến lốp ô tô là thiết bị điện tử được thiết kế để giám sát các thông số bên trong lốp xe. Một ô tô được trang bị bộ cảm biến gồm bốn cảm biến (CB) và một màn hình hiển thị. Khi ô tô đang đứng yên, màn hình hiển thị chỉ số các thông số được cho ở bảng dưới đây:<br><img src='file/cp-cau-13.png' class='mt-4 mb-4 w-full max-w-2xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Coi lượng khí và thể tích khí trong lốp không thay đổi. Khi ô tô chuyển động, màn hình hiển thị nhiệt của lốp trước bên phải chỉ $42^\\circ$C thì chỉ số của áp suất lốp lúc đó là:", "options": ["A. 2,5.", "B. 2,8.", "C. 2,7.", "D. 2,6."], "correctAnswer": "D"},
        {"id": 2514, "type": "multiple_choice", "content": "Phần I - Câu 14. Đơn vị đo nhiệt độ trong hệ đo lường SI là", "options": ["A. độ Celsius (kí hiệu $^\\circ$C).", "B. độ Fahrenheit (kí hiệu $^\\circ$F).", "C. độ Kelvin (kí hiệu K) và độ Celsius (kí hiệu $^\\circ$C).", "D. độ Kelvin (kí hiệu K)."], "correctAnswer": "D"},
        {"id": 2515, "type": "multiple_choice", "content": "Phần I - Câu 15. Trong quá trình đẳng nhiệt của một lượng khí nhất định, mật độ phân tử khí (số phân tử khí trong một đơn vị thể tích) thay đổi như thế nào?", "options": ["A. Luôn không đổi.", "B. Chưa đủ dữ kiện để kết luận.", "C. Tỉ lệ thuận với áp suất.", "D. Giảm tỉ lệ nghịch với áp suất."], "correctAnswer": "C"},
        {"id": 2516, "type": "multiple_choice", "content": "Phần I - Câu 16. Hình bên dưới là các dụng cụ để đo nhiệt dung riêng của nước. Dụng cụ số (3) là<br><img src='file/cp-cau-16.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>", "options": ["A. Nhiệt kế điện tử.", "B. Nhiệt lượng kế.", "C. Cân điện tử.", "D. Biến thế nguồn."], "correctAnswer": "A"},
        {"id": 2517, "type": "multiple_choice", "content": "Phần I - Câu 17. Khi hai vật có nhiệt độ khác nhau tiếp xúc với nhau thì xảy ra quá trình truyền nhiệt. Quá trình này làm thay đổi", "options": ["A. nội năng của các vật.", "B. trọng lượng của các vật.", "C. nhiệt dung riêng của các vật.", "D. khối lượng của các vật."], "correctAnswer": "A"},
        {"id": 2518, "type": "multiple_choice", "content": "Phần I - Câu 18. Một lượng khí xác định biến đổi theo các quá trình (1)–(2)–(3)–(4) như hình vẽ. Biết nhiệt độ của chất khí ở trạng thái (1) là $T_1 = 300$ K. Nhiệt độ của chất khí này ở trạng thái (4) là<br><img src='file/cp-cau-18.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>", "options": ["A. 600 K.", "B. 450 K.", "C. 900 K.", "D. 1200 K."], "correctAnswer": "A"},
        {"id": 2519, "type": "true_false", "content": "Phần II - Câu 1. (I). Trong thực tế, khi đun nước nếu bỏ thêm một ít muối vào nước thì nước nóng nhanh hơn.<br>(II). Một nhóm học sinh thảo luận và đưa ra dự đoán: &quot;Nhiệt dung riêng của nước muối nhỏ hơn nhiệt dung riêng của nước nguyên chất&quot;.<br>(III). Để kiểm tra dự đoán nhóm thiết kế bộ thí nghiệm gồm: 1 biến áp nguồn; 2 nhiệt kế điện tử có thang đo từ $20^\\circ$C đến $110^\\circ$C độ phân giải $\\pm 0,1^\\circ$C; 2 nhiệt lượng kế giống nhau; cân điện tử, các dây nối.<br>(IV). Nhóm thực hiện thí nghiệm theo các bước:<br>Bước 1: Rót vào hai cốc của nhiệt lượng kế cùng một khối lượng nước, một cốc chứa nước nguyên chất và một cốc chứa nước muối, sao cho dây đốt của nhiệt lượng kế chìm hoàn toàn trong nước.<br>Bước 2: Lắp ráp thí nghiệm sao cho hai nhiệt lượng kế cùng chung một điện áp nguồn, để điện năng tiêu thụ ở hai nhiệt lượng kế bằng nhau ở mỗi thời điểm. Bật công tắc nguồn, khuấy đều nước trong hai cốc, đọc nhiệt độ trong hai nhiệt lượng kế ở cùng một thời điểm và ghi vào bảng.<br>Bước 3: Vẽ đồ thị đường tăng nhiệt độ theo thời gian của nước trong hai nhiệt lượng kế trên cùng một hệ trục tọa độ, thu được kết quả như hình vẽ.<br><img src='file/cp-p2-cau-01.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Những phát biểu sau đây là đúng hay sai?", "options": [], "propositions": ["a) (I) là quan sát từ thực tiễn, (II) là giả thuyết của nhóm học sinh,", "b) Đồ thị đường tăng nhiệt độ của nước muối và nước nguyên chất hợp với trục thời gian các góc $\\alpha$ và $\\beta$. Tỉ số nhiệt dung riêng của nước muối ($C_m$) so với nước nguyên chất ($C_n$) thỏa mãn: $\\dfrac{C_m}{C_n} = \\dfrac{\\tan\\alpha}{\\tan\\beta}$.", "c) Coi rằng chỉ có cốc nhiệt lượng kế và chất lỏng hấp thụ nhiệt. Đến cùng một thời điểm, nước muối đã hấp thụ một nhiệt lượng nhỏ hơn nước nguyên chất.", "d) Việc lựa chọn bộ thí nghiệm là một phần trong trong kế hoạch nghiên cứu của học sinh."], "correctAnswer": {"0": "true", "1": "false", "2": "true", "3": "true"}},
        {"id": 2520, "type": "true_false", "content": "Phần II - Câu 2. Một cylinder thẳng đứng một đầu kín và một đầu hở, bên trong có chứa một lượng khí Hidro. Cylinder được đậy kín nhờ một piston, phía trên piston có một cột chất lỏng như hình vẽ. Hidro được cấp nhiệt chậm, giãn nở đẩy piston di chuyển từ từ. Khi toàn bộ chất lỏng bị tràn ra ngoài thì nhiệt lượng mà Hidro đã nhận được là $Q = 119$ J. Biết rằng thể tích ban đầu của chất lỏng bằng một nửa thể tích của khí Hidro và bằng thể tích không khí chiếm trong cylinder. Áp suất phụ gây bởi cột chất lỏng này là $\\dfrac{p_0}{9}$ với $p_0 = 10^5\\ \\left(\\dfrac{\\text{N}}{\\text{m}^2}\\right)$ là áp suất khí quyển. Bỏ qua mọi ma sát. Biết nội năng của $n$ mol khí Hidro ở nhiệt độ $T$ là $U = \\dfrac{5}{2}nRT$, với $R$ là hằng số chất khí.<br><img src='file/cp-p2-cau-02.png' class='mt-4 mb-4 w-full max-w-xs mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Cho các phát biểu sau:", "options": [], "propositions": ["a) Độ biến thiên nội năng của chất khí trong quá trình trên là 100 J.", "b) Quá trình biến đổi trạng thái của chất khí gồm đẳng áp và áp suất giảm.", "c) Thể tích ban đầu của chất khí là 3,6 lít.", "d) Công mà chất khí thực hiện trong quá trình trên có độ lớn là 39 J."], "correctAnswer": {"0": "false", "1": "true", "2": "false", "3": "true"}},
        {"id": 2521, "type": "true_false", "content": "Phần II - Câu 3. Quan sát hình ảnh mô tả Chuyển động Brown trong chất khí.<br><img src='file/cp-p2-cau-03.png' class='mt-4 mb-4 w-full max-w-2xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Cho các phát biểu sau:", "options": [], "propositions": ["a) Ánh sáng chiếu vào làm các hạt khói di chuyển và chuyển động theo quỹ đạo ziczac.", "b) Kính hiển vi được dùng để quan sát chuyển động của phân tử khói.", "c) Quỹ đạo của hạt khói là ngẫu nhiên.", "d) Ánh sáng trong thí nghiệm có công dụng quan sát rõ hơn chuyển động của hạt khói."], "correctAnswer": {"0": "false", "1": "true", "2": "true", "3": "true"}},
        {"id": 2522, "type": "true_false", "content": "Phần II - Câu 4. Một lượng khí lí tưởng có quá trình biến đổi trạng thái được mô tả trên hệ tọa độ $(p, V)$ như hình a. Biết ở trạng thái (1) khối khí có nhiệt độ $27^\\circ$C.<br><img src='file/cp-p2-cau-04.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Cho các phát biểu sau:", "options": [], "propositions": ["a) Thể tích khí ở trạng thái (2) là $4$ m$^3$.", "b) Quá trình biến đổi trạng thái khí được biểu diễn sang hệ tọa độ $(V, T)$ như hình b", "c) Quá trình biến đổi trạng thái từ (1) sang (2) là quá trình dãn đẳng nhiệt.", "d) Nhiệt độ khí ở trạng thái (3) là 927K"], "correctAnswer": {"0": "false", "1": "true", "2": "true", "3": "false"}},
        {"id": 2523, "type": "fill_blank", "content": "Phần III - Câu 1. Có $12$ g khí lý tưởng chiếm thể tích $4$ lít ở $7^\\circ$C. Sau khi nung nóng đẳng áp khối lượng riêng của khí là $1,2$ g/lít. Nhiệt độ của khí sau khi nung nóng bằng bao nhiêu độ Kenvin?", "correctAnswer": "700"},
        {"id": 2524, "type": "fill_blank", "content": "Phần III - Câu 2. Một thợ lặn khi lặn sâu xuống đáy biển thì làm nổi lên những bọt khí. Biết khi nổi lên đến mặt nước thể tích bọt khí lớn gấp 16 lần lúc nó vừa hình thành ở đáy biển. Cho khối lượng riêng của nước là $\\rho = 10^3$ kg/m$^3$, áp suất khí quyển $p_0 = 10^5$ N/m$^2$, lấy $g = 10$ m/s$^2$. Coi nhiệt độ không đổi. Độ sâu đáy biển tại nơi người thợ lặn đang lặn là bao nhiêu mét (làm tròn kết quả đến chữ số hàng đơn vị)?", "correctAnswer": "150"},
        {"id": 2525, "type": "fill_blank", "content": "Phần III - Câu 3. Bản tin dự báo thời tiết khu vực Đông Bắc Bộ có đoạn như sau: nhiệt độ thấp nhất trong ngày là $12^\\circ$C nhiệt độ cao nhất trong ngày là $20^\\circ$C. Độ chênh lệch giữa nhiệt độ cao nhất và nhiệt độ thấp nhất trong ngày ở khu vực này bằng bao nhiêu Kelvin?", "correctAnswer": "8"},
        {"id": 2526, "type": "fill_blank", "content": "Phần III - Câu 4. Một khối khí được cung cấp nhiệt lượng $4,98$ kJ, khi giãn nở làm tăng thể tích một lượng $\\Delta V$ (dm$^3$). Trong quá trình này, nội năng của khối khí tăng $1,23$ kJ nhưng áp suất của khối khí không đổi và $p = 2,5.10^5$ Pa. Giá trị của $\\Delta V$ là bao nhiêu dm$^3$?", "correctAnswer": "15"},
        {"id": 2527, "type": "fill_blank", "content": "Phần III - Câu 5. Hai lít nước được đun trong một chiếc bình đun nước có công suất $500$ W. Một phần nhiệt tỏa ra môi trường xung quanh. Sự phụ thuộc của công suất tỏa nhiệt ra môi trường theo thời gian đun được biểu diễn trên đồ thị như hình vẽ. Cho nhiệt độ ban đầu của nước là $20^\\circ$C, cho nhiệt dung riêng của nước là $c = 4200$ J/kg.K. Sau thời gian bao nhiêu giây thì nước trong bình có nhiệt độ là $30^\\circ$C. (Kết quả làm tròn phần nguyên).<br><img src='file/cp-p3-cau-05.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>", "correctAnswer": "249"},
        {"id": 2528, "type": "fill_blank", "content": "Phần III - Câu 6. Một căn phòng hở có kích thước $8$ m $\\times$ $5$ m $\\times$ $4$ m. Ban đầu không khí trong phòng ở điều kiện tiêu chuẩn (nhiệt độ ở $0^\\circ$C; áp suất $1,013.10^5$ Pa). Người ta tăng nhiệt độ không khí trong phòng lên tới $20^\\circ$C. Cho biết khối lượng mol của không khí bằng $29$ g/mol. Khối lượng không khí đã ra khỏi phòng khi được tăng nhiệt độ là bao nhiêu kg? (Kết quả làm tròn đến phần nguyên).", "correctAnswer": "14"},
    ],
    tsa_dochieu_01: [
        {"id": 3101, "type": "multiple_choice", "content": "<div class='reading-passage'><div class='reading-intro'>Đọc văn bản sau và trả lời các câu hỏi từ 1 đến 10:</div><div class='reading-title'>TRỊ LIỆU MIỄN DỊCH TRONG ĐIỀU TRỊ DỊ ỨNG</div><p><span class='reading-para-num'>[0]</span> Phương pháp trị liệu miễn dịch, đặc biệt là miễn dịch dị nguyên đặc hiệu (allergen specific immunotherapy - AIT) đang được đẩy mạnh nghiên cứu, ứng dụng trong điều trị dị ứng và cho thấy nhiều kết quả tích cực.</p><p><span class='reading-para-num'>[1]</span> Bệnh dị ứng đang gia tăng và trở nên phổ biến ở nhóm các nước phát triển, đang phát triển nói chung và Việt Nam nói riêng; tuy nhiên, lâu nay, hầu hết các thuốc chữa trị các bệnh dị ứng mới chỉ tập trung vào điều trị triệu chứng, chỉ có tác dụng chữa trị trong một thời gian nhất định. Các biện pháp chữa trị can thiệp dựa vào cơ chế hình thành và phát triển của bệnh hiện đang được tập trung nghiên cứu và ứng dụng, trong đó, trị liệu miễn dịch là một phương pháp được nghiên cứu sâu rộng và hứa hẹn nhiều tiềm năng trong tương lai gần.</p><p><span class='reading-para-num'>[2]</span> Dị ứng là sự phản ứng quá mức của cơ thể chúng ta trước những dị nguyên vô hại như: phấn hoa, lông chó mèo, bụi nhà... Các loại bệnh dị ứng thường gặp là hen suyễn, viêm mũi, viêm da, dị ứng thực phẩm, sốc phản vệ... Bốn nhóm nguyên nhân chính gây dị ứng là: Tiếp xúc qua da, qua hệ tiêu hóa, qua tiêm chích và qua hô hấp. Theo cơ chế phản ứng miễn dịch và sự tham gia khác nhau giữa các thành phần của hệ miễn dịch, người ta phân ra 4 loại phản ứng dị ứng khác nhau. Tuy nhiên, các bệnh dị ứng phổ biến thường gặp và trị liệu miễn dịch nhắm vào là loại 1 (phản ứng quá mẫn tức thì) và loại 4 (phản ứng quá mẫn muộn). Cơ chế miễn dịch của dị ứng về cơ bản được chia thành 2 giai đoạn: 1 - Mẫn cảm; 2 - Phản ứng dị ứng. Khi chúng ta tiếp xúc lần thứ 2 với dị nguyên sẽ gây ra phản ứng cấp tính dẫn đến các triệu chứng dị ứng như giãn mạch, co thắt phế quản, tiêu chảy, buồn nôn. Phản ứng dị ứng muộn thường xảy ra trong 4 - 6 tiếng sau khi tiếp xúc dị nguyên và thường gây ra các triệu chứng như khó thở, ho, đờm, phù nề. Nếu bệnh nhân tiếp xúc với các dị nguyên trong thời gian dài có thể gây ra phản ứng mạn tính với các triệu chứng như: xơ hóa đường hô hấp, tăng sản tế bào đờm. Trên thực tế, bệnh nhân có thể biểu hiện các bệnh cảnh khác nhau khi tiếp xúc với dị nguyên, như: mắt (viêm kết mạc dị ứng), đường hô hấp trên (viêm mũi dị ứng), đường hô hấp dưới (hen suyễn), da (viêm da cơ địa)... Đối với mỗi bệnh cảnh dị ứng, bệnh nhân có thể được chỉ định dùng thuốc kháng histamine hoặc corticosteroids dạng hít hoặc dạng bôi.</p><p><span class='reading-para-num'>[3]</span> Trong phần lớn các trường hợp, triệu chứng dị ứng sẽ được kiểm soát, tuy nhiên, có một nhóm bệnh nhân vẫn sẽ tiềm ẩn nguy cơ tái phát khi tiếp xúc lại với dị nguyên, do vẫn tồn tại những tế bào T ghi nhớ trong cơ thể. AIT có thể được áp dụng để thay đổi cách hệ miễn dịch đáp ứng với dị nguyên. Các nhà khoa học cũng phát hiện ra rằng, hệ miễn dịch của con người có thể được huấn luyện để nhận biết các dị nguyên có hại và vô hại, từ đó ghi nhớ và những lần tiếp xúc sau không gây ra phản ứng miễn dịch. Đó cũng chính là cơ chế cơ bản của trị liệu miễn dịch và dẫn tới áp dụng phương pháp AIT. Nguyên tắc của AIT là đưa vào cơ thể người bệnh một lượng dị nguyên với liều lượng tăng dần từ thấp đến cao, đến khi đạt một nồng độ nhất định hiệu quả trong việc tạo ra hiện tượng dung nạp miễn dịch của cơ thể đối với loại dị nguyên đó, AIT giúp làm giảm triệu chứng, ngăn ngừa tái phát về sau, kể cả khi tiếp xúc với dị nguyên. Hiện nay, AIT được dùng bằng đường tiêm, viên ngậm dưới lưỡi, tiêm hạch bạch huyết, miếng dán ngoài da. Điều trị miễn dịch dưới da (subcutaneous immunotherapy treatment - SCIT) và điều trị miễn dịch dưới lưỡi (sublingual immunotherapy treatment - SLIT) là hai phương pháp phổ biến nhất thường được sử dụng. Khi được chỉ định áp dụng SCIT, bệnh nhân sau khi được tiêm dị nguyên cần được theo dõi tại cơ sở y tế có khả năng xử lí khi có sốc phản vệ.</p><p><span class='reading-para-num'>[4]</span> Những dữ liệu từ các thử nghiệm lâm sàng cho thấy hiệu quả của AIT trong việc cải thiện chất lượng sống, chức năng phổi, giảm liều dùng corticosteroid, tần suất cơn kịch phát, số lần đo chức năng phổi. Mặc dù tương đối an toàn, AIT vẫn có nguy cơ gây phản ứng phản vệ cho bệnh nhân, do đó nên cân nhắc đối với từng bệnh nhân, tùy theo độ nặng của triệu chứng, liều đang sử dụng để kiểm soát triệu chứng, tác dụng phụ do thuốc và theo mong muốn của bệnh nhân. AIT nên được thực hiện bởi các chuyên gia y tế đã được huấn luyện về dị ứng, tại các cơ sở y tế có trang thiết bị đầy đủ (đối với SCIT) và bệnh nhân đã được cung cấp đầy đủ thông tin về các tác dụng phụ (đối với SLIT).</p><p><span class='reading-para-num'>[5]</span> Hiện nay, với tỉ lệ tăng dần của các bệnh lý hen suyễn, dị ứng tại Việt Nam, AIT sẽ là một phương pháp điều trị cần thiết và khả thi đối với bệnh nhân. Bên cạnh đó, chúng ta cần thực hiện khảo sát về tần suất dị nguyên, các nghiên cứu thử nghiệm lâm sàng đánh giá hiệu quả, tác dụng phụ của AIT trên bệnh nhân ở Việt Nam; cũng như nghiên cứu để sản xuất các kháng nguyên tinh sạch, đảm bảo chất lượng. (TS.BS Trịnh Hoàng Kim Tú, TS Lê Đức Dũng, Tạp chí Khoa học và Đời sống Việt Nam, Số 12 năm 2018)</p></div>Câu 1. Bài viết đề cập tới vấn đề gì?", "options": ["A. Nguyên nhân khiến số người mắc bệnh dị ứng ngày càng cao.", "B. Hiệu quả của phương pháp trị liệu mới trong điều trị bệnh dị ứng.", "C. Ứng dụng phương pháp trị liệu miễn dịch trong điều trị dị ứng.", "D. Các nghiên cứu điều trị bệnh dị ứng đạt hiệu quả cao hiện nay."], "correctAnswer": "C"},
        {"id": 3102, "type": "multiple_choice", "content": "Câu 2. Câu nào sau đây phản ánh KHÔNG chính xác thực trạng bệnh dị ứng?", "options": ["A. Nhóm nước đang phát triển có tỉ lệ người mắc bệnh dị ứng gia tăng theo thời gian.", "B. Dị ứng có nguyên nhân và triệu chứng khác nhau phụ thuộc vào nguồn gốc bệnh.", "C. Ở Việt Nam, việc điều trị bệnh dị ứng chủ yếu giải quyết ở mức độ giảm triệu chứng bệnh.", "D. Khu vực châu Á có tỉ lệ người bị dị ứng cao do ảnh hưởng của môi trường và khí hậu."], "correctAnswer": "D"},
        {"id": 3103, "type": "multiple_choice", "content": "Câu 3. Theo bài viết, trị liệu miễn dịch là phương pháp điều trị lâu dài, không làm giảm triệu chứng nhanh như các thuốc điều trị dị ứng đang được sử dụng nhưng sẽ có tác dụng và hiệu quả lâu dài do giải quyết được gốc rễ vấn đề. Đúng hay sai?", "options": ["A. Đúng.", "B. Sai."], "correctAnswer": "A"},
        {"id": 3104, "type": "fill_blank", "content": "Câu 4. Hãy điền một cụm từ không quá hai tiếng để hoàn thành câu sau:<br>Đa số trường hợp mắc bệnh dị ứng đều có biểu hiện: hắt hơi, sổ mũi, khó thở, mắt đỏ, buồn nôn... nhưng có sự khác biệt về mức độ tùy thuộc vào nguyên nhân gây dị ứng và hệ ___ của mỗi người.", "correctAnswer": "miễn dịch"},
        {"id": 3105, "type": "multiple_choice", "content": "Câu 5. Theo bài viết, phản ứng dị ứng diễn ra do hệ thống miễn dịch của cơ thể phản ứng với một dị nguyên vô hại, nhầm lẫn nó thành sự nguy hiểm và từ đó tạo ra các kháng thể chống lại dị nguyên ấy. Đúng hay sai?", "options": ["A. Đúng.", "B. Sai."], "correctAnswer": "A"},
        {"id": 3106, "type": "drag_drop", "content": "Câu 6. Hãy hoàn thành câu sau bằng cách kéo thả các từ vào đúng vị trí:<br>Liệu pháp AIT bao gồm việc sử dụng liều cao và lặp lại các chất gây [1], thường là tiêm dưới da hoặc dùng ngậm dưới lưỡi để tạo ra trạng thái dung nạp [2] lâu dài sau khi ngừng [3].", "choices": ["sử dụng", "điều trị", "dị ứng", "miễn dịch", "dị nguyên"], "correctAnswer": ["dị nguyên", "miễn dịch", "điều trị"]},
        {"id": 3107, "type": "fill_blank", "content": "Câu 7. Hãy điền một cụm từ không quá hai tiếng để hoàn thành câu sau:<br>Liệu pháp miễn dịch dị nguyên đặc hiệu làm thay đổi biểu hiện của bệnh dị ứng, bảo vệ cơ thể chống lại sự tiến triển của bệnh và cải thiện triệu chứng với ___ đáng kinh ngạc.", "correctAnswer": "hiệu quả"},
        {"id": 3108, "type": "multiple_choice", "content": "Câu 8. Theo bài viết, liệu pháp miễn dịch đặc hiệu với dị nguyên có thể giảm thiểu các nguy cơ rủi ro bằng cách thực hiện trong điều kiện kiểm soát tốt, trên bệnh nhân được lựa chọn cẩn thận theo đúng tiêu chuẩn. Đúng hay sai?", "options": ["A. Đúng.", "B. Sai."], "correctAnswer": "A"},
        {"id": 3109, "type": "drag_drop", "content": "Câu 9. Hãy hoàn thành câu sau bằng cách kéo thả các từ vào đúng vị trí:<br>Để [1] và [2] rộng rãi phương pháp trị liệu miễn dịch dị nguyên đặc hiệu trong tương lai, yêu cầu các chuyên gia phải [3] nhằm đánh giá tác dụng của liệu pháp này cũng như xác định tính chất đặc thù của kháng nguyên gây dị ứng tại Việt Nam.", "choices": ["thử nghiệm", "duy trì", "ứng dụng", "cải tiến", "nghiên cứu"], "correctAnswer": ["nghiên cứu", "ứng dụng", "thử nghiệm"]},
        {"id": 3110, "type": "true_false", "content": "Câu 10. Theo nội dung bài viết, những nhận định sau đây đúng hay sai?", "options": [], "propositions": ["1. AIT là một phương pháp trị liệu hiệu quả trong điều trị bệnh dị ứng, đang tiếp tục được phát triển với các hướng nghiên cứu mới.", "2. Các bệnh dị ứng làm suy giảm đáng kể chất lượng cuộc sống của bệnh nhân với tỉ lệ mắc bệnh đang ngày một gia tăng.", "3. Trị liệu miễn dịch dị ứng được nghiên cứu theo yêu cầu loại bỏ các tác dụng phụ và các nguy cơ gây phản ứng phản vệ cho bệnh nhân.", "4. Việc nghiên cứu các loại dị nguyên mới là yếu tố quyết định trong sản xuất kháng nguyên để xét nghiệm miễn dịch."], "correctAnswer": {"0": "true", "1": "true", "2": "false", "3": "false"}},
        {"id": 3111, "type": "fill_blank", "content": "<div class='reading-passage'><div class='reading-intro'>Đọc văn bản sau và trả lời các câu hỏi từ 11 đến 20:</div><div class='reading-title'>MỘT CƠN GIẬN</div><p><span class='reading-para-num'>[1]</span> Một buổi tối mùa đông, chúng tôi ngồi trước lò sưởi, trong một căn buồng ấm áp. Tự nhiên trong câu chuyện, một người nói đến những cơn giận tự nhiên đến tràn ngập cả tâm hồn ta và có khi gây nên nhiều cái kết quả không hay. […] Anh Thanh, từ nãy đến giờ vẫn lặng yên có vẻ trầm ngâm, cất tiếng nói: - Sự giận dữ có thể sai khiến ta làm những việc nhỏ nhen không ai ngờ. […] Tôi sẽ kể các anh nghe một câu chuyện mà cái kỉ niệm còn in sâu trong trí nhớ tôi. Cũng một buổi chiều mùa đông như hôm nay, tôi ở tòa báo ra về, trong lòng chán nản và buồn bực.[…] Tôi đi vài bước trên con đường phố vắng người. Một cái xe tay đằng xa đi lại, anh phu xe co ro vì rét, hai tay giấu dưới manh áo tơi tàn. Theo lệ như mọi khi, tôi mặc cả: - Xe đi không? Bốn xu về gần nhà bò Yên Phụ. - Thầy cho sáu xu. - Không, bốn xu là đúng giá rồi. Tôi vừa nói vừa bước đi. Người phu xe đã có tuổi, cứ kéo cái xe theo sau tôi mà lẩm bẩm: &quot;Bốn đồng xu từ đây về nhà bò&quot;. […] - Lại đây mà đi. […]</p><p><span class='reading-para-num'>[2]</span> Người phu xe khẽ thở dài, yên lặng nhấc xe lên. Lúc bấy giờ tôi mới ngả mình ra phía sau, nhưng thấy cái đệm cứng như gỗ đập vào lưng, tôi cúi xuống bên nhìn cái tay xe. Tôi đoán không sai, chính là một cái xe hiệu &quot;con lợn&quot; - cái tên hiệu cũng xứng đáng - một hạng xe tàng ở ngoại ô mà tôi vẫn phải đi. Anh xe này đã vào đây kéo trộm, vì xe ngoại ô không được phép vào thành phố đón khách, nếu không tuân lệnh thì bị phạt từ ba đến bốn đồng bạc. Sự tồi tàn của cái xe làm tôi càng ghét anh xe nữa.[…] Xe đi khỏi nhà máy nước thì gặp một người đội xếp Tây đi xe đạp lại, theo sau một người đội xếp ta.[…] - Ê! Đứng lại! Người kéo xe dừng chân... Anh ta quay lại tôi, hớt hải van xin: - Lạy thầy... thầy nói giúp con... thầy làm ơn... […] Người cảnh sát Tây đến nói bằng tiếng ta hơi sõi: - […] Mày sẽ bị phạt. Người phu xe ấp úng nói thì ông ta khoát tay bảo im, rồi quay lại tôi hỏi, lần này bằng tiếng Pháp: - Người này kéo ông từ trong phố ra hay ông đi khứ hồi? Tôi liếc mắt nhìn anh kéo xe. Trong bóng tối của vành nón qua ngang mặt, tôi thấy hai mắt anh ta long lanh nhìn tôi, như cầu khẩn van xin yên lặng. Tôi biết lời nói của tôi sẽ làm anh ta bị bắt hay không. Những khi nói chuyện với các phu xe khác, tôi được biết rằng nếu người khách nói là đi khứ hồi từ ngoại ô, thì người xe không việc gì. Nhưng lúc ấy, lời van xin của anh xe kia không làm cho tôi động lòng, mà lại làm cho tôi ghét anh thêm. Tôi trả lời người đội xếp: - Tôi đi từ phố Hàng Bún. […] Rồi anh ta nhìn anh phu xe, cười một cách tinh quái: - Allez! Đi về bót!</p><p><span class='reading-para-num'>[3]</span> Khi anh phu xe run sợ và hai người cảnh sát đã khuất đầu phố, tôi mới quay đi thong thả bên bờ hè. Cơn giận của tôi đã hết rồi. […] Tôi rùng mình nghĩ đến số phận của anh xe khốn nạn. […] Những ngày hôm sau thực là những ngày khổ sở cho tôi. Lòng hối hận không để tôi yên. […] Tôi nhất định đem tiền đến cho người xe kia để chuộc tội lỗi của mình. Đến phố hàng Bột hỏi dò những người chung quanh xưởng xe, tôi biết được anh xe bị phạt đêm hôm ấy là tên Dư và ở trong một dãy nhà quá ngã tư Khâm Thiên. Lần ấy là lần đầu tôi bước vào một chỗ nghèo nàn khổ sở như thế. […] Có tiếng người đàn bà sẽ hỏi: - Bẩm thầy muốn gì? […] - Bác Dư có nhà không? […] Bà cụ nhìn tôi nghĩ ngợi một lát rồi nói: - Thế thầy đã biết việc chú nó bị bắt xe hôm nọ? Tôi gật đầu ra hiệu cho bà cụ cứ nói: - Hôm ấy cai nói phải đem tiền lên nộp phạt để chuộc xe về. Chú nó đã xin khất với cai để rồi trả dần số tiền đó. Nhưng nó nhất định không nghe, bắt phải trả một nửa ngay. Khốn nạn, thì lấy đâu ra mà trả. Thế là bị nó lột quần áo đánh một trận thừa sống thiếu chết thầy ạ. Khi về đây lê đi không được nữa.Thế mà nó còn bắt mai phải trả ngay. […] - Thế giờ bác ta đâu? Bà cụ trả lời: - Đi ngay từ hôm ấy, mà không biết đi đâu. Đã ba hôm nay chúng tôi dò mà không thấy. Chắc là sợ cai không dám về nữa, dù có về mà không có tiền cũng chết với nó. Thật cũng là cái vạ; nghe đâu chú nó nói hôm ấy tại người khách đi xe không biết nói với người đội xếp thế nào mới bị bắt, chớ không cũng chẳng việc gì. […] Bà cụ chép miệng, chỉ người đàn bà ngồi sau: - Tội cho vợ con chú đây, ốm đã mấy ngày hôm nay không có thuốc.Đứa cháu không biết có qua khỏi được không. […] Một cảm giác nghẹn ngào đưa lên chẹn lấy cổ. Tôi lấy tờ giấy bạc năm đồng đưa cho người mẹ, rồi vội vàng bước ra cửa, để mặc hai người nhìn theo ngờ vực. […] Đến bên đường, tôi nghe thấy trong căn nhà lụp xụp đưa ra tiếng khóc của hai người đàn bà. Đứa bé con đã chết. […] (Trích Một cơn giận, Thạch Lam, Tuyển tập Thạch Lam, NXB Văn học, 2018, tr.46-54)</p></div>Câu 11. Tìm từ ngữ không quá hai tiếng trong đoạn [1] điền vào mỗi chỗ trống sau (nhập các từ theo thứ tự, cách nhau bằng dấu chấm phẩy):<br>- Khi kể lại câu chuyện của mình, nhân vật Thanh tự nhận thấy hành động mình đã làm rất ___.<br>- Anh Thanh trả người phu xe ___ xu để đi từ tòa báo về gần nhà bò ___.", "correctAnswer": "nhỏ nhen; bốn; Yên Phụ"},
        {"id": 3112, "type": "drag_drop", "content": "Câu 12. Hoàn thành câu sau bằng cách kéo thả các từ vào vị trí thích hợp:<br>- Thái độ, cảm xúc của nhân vật Thanh trước lời van xin của anh xe: [1]<br>- Thái độ, cảm xúc của nhân vật Thanh vào những ngày sau khi xảy ra sự việc của anh xe: [2]<br>- Thái độ, cảm xúc của nhân vật Thanh khi chứng kiến hoàn cảnh của gia đình anh xe: [3]", "choices": ["xúc động", "dằn vặt", "lo lắng", "động lòng", "thờ ơ", "tiếc nuối"], "correctAnswer": ["thờ ơ", "dằn vặt", "xúc động"]},
        {"id": 3113, "type": "fill_blank", "content": "Câu 13. Tìm từ ngữ không quá hai tiếng trong đoạn [2] và [3] điền vào mỗi chỗ trống sau (nhập các từ theo thứ tự, cách nhau bằng dấu chấm phẩy):<br>- Sự ___ của cái xe khiến anh Thanh càng thêm ghét người phu xe.<br>- Anh Thanh đã đến nhà người phu xe ở gần ngã tư ___ và đưa cho bà mẹ anh xe ___ đồng.", "correctAnswer": "tồi tàn; Khâm Thiên; năm"},
        {"id": 3114, "type": "drag_drop", "content": "Câu 14. Hoàn thành nhận định sau bằng cách kéo thả các từ vào vị trí thích hợp:<br>- Nhân vật người phu xe được tập trung khắc họa ở phương diện [1]<br>- Nhân vật Thanh được tập trung khắc họa ở phương diện [2]", "choices": ["tính cách", "cảnh ngộ", "tâm hồn", "xuất thân", "suy nghĩ"], "correctAnswer": ["cảnh ngộ", "tâm hồn"]},
        {"id": 3115, "type": "true_false", "content": "Câu 15. Dựa vào thông tin trong văn bản, xét tính đúng sai cho mỗi nhận định sau:", "options": [], "propositions": ["1. Khi ngồi lên xe, Thanh đã biết anh kéo xe vi phạm quy định về đón khách.", "2. Anh kéo xe đã van xin Thanh giúp đỡ mình trong tình huống khó khăn."], "correctAnswer": {"0": "true", "1": "true"}},
        {"id": 3116, "type": "drag_drop", "content": "Câu 16. Hoàn thành nhận định sau bằng cách kéo thả các từ vào vị trí thích hợp:<br>- Đặc điểm của nhân vật Thanh trong đoạn [2] của văn bản: [1]<br>- Đặc điểm của nhân vật Thanh trong đoạn [3] của văn bản: [2]", "choices": ["bao dung vị tha", "day dứt hối lỗi", "ích kỉ", "thực dụng"], "correctAnswer": ["ích kỉ", "day dứt hối lỗi"]},
        {"id": 3117, "type": "multiple_select", "content": "Câu 17. Theo văn bản, những thông tin nào dưới đây là đúng? Chọn nhiều đáp án.", "options": ["A. Mẹ anh xe biết Thanh chính là người khách đi xe vào ngày con trai bị bắt.", "B. Mẹ và vợ của anh xe băn khoăn, nghi ngờ khi Thanh cho họ tiền.", "C. Mẹ anh xe căm ghét người khách đi xe - kẻ đã khiến con trai bị bắt.", "D. Hành động của Thanh đã vô tình đẩy gia đình anh xe vào bi kịch."], "correctAnswer": ["B", "D"]},
        {"id": 3118, "type": "drag_drop", "content": "Câu 18. Hoàn thành nhận định sau bằng cách kéo thả các từ vào vị trí thích hợp:<br>Khi đứng trước sự lựa chọn giữa thỏa mãn cảm xúc cá nhân và lòng bao dung, nhân vật Thanh đã vô tình có hành động [1] để rồi [2] về những điều mình gây ra. Thạch Lam đã để cho nhân vật của mình [3] lương tri từ đó nêu lên những bài học nhân văn cho độc giả.", "choices": ["thức tỉnh", "ân hận", "sửng sốt", "tàn nhẫn", "ích kỉ"], "correctAnswer": ["ích kỉ", "ân hận", "thức tỉnh"]},
        {"id": 3119, "type": "multiple_select", "content": "Câu 19. Chi tiết “đứa bé con đã chết” ở cuối văn bản có ý nghĩa gì? Chọn nhiều đáp án.", "options": ["A. Tô đậm bi kịch mà một hành động nóng giận tức thời đã gián tiếp gây ra.", "B. Xót thương cho số phận những con người nghèo khổ trong xã hội đương thời.", "C. Cho thấy người phu xe vốn yếu đuối, không đủ khả năng nuôi nấng gia đình.", "D. Làm giảm nhẹ tội lỗi của nhân vật “tôi” vì cái chết vốn do bệnh tật và nghèo đói."], "correctAnswer": ["A", "B"]},
        {"id": 3120, "type": "multiple_choice", "content": "Câu 20. Điều nào sau đây KHÔNG phải là thông điệp mà văn bản gửi gắm đến người đọc?", "options": ["A. Con người cần kiểm soát cảm xúc nóng giận để không gây hậu quả nghiêm trọng.", "B. Sống nhân ái, biết cảm thông sẻ chia giúp tâm hồn mỗi người được thanh thản.", "C. Tuân thủ pháp luật khắt khe luôn đảm bảo công bằng tuyệt đối cho mọi tầng lớp.", "D. Một hành động nhỏ nhen, thiếu suy nghĩ có thể dẫn đến bi kịch lớn lao ngoài ý muốn."], "correctAnswer": "C"},
    ],
    tsa_dochieu_02: [
        {"id": 3201, "type": "true_false", "content": "<div class='reading-passage'><div class='reading-intro'>Đọc văn bản sau và trả lời các câu hỏi từ 1 đến 10:</div><div class='reading-title'>Đôi điều nhận định về ChatGPT</div><p><span class='reading-para-num'>[1]</span> Khi được hỏi ChatGPT có thể giải quyết vấn đề gì, Mira Murati, Giám đốc kỹ thuật của OpenAI, chỉ nhắc đến một ví dụ, không phải quảng cáo hay viết lách mà là cá nhân hóa giáo dục.“Tôi thấy rằng ChatGPT có tiềm năng cách mạng hóa cách chúng ta học. Ngày nay, có những lớp học 30 người, mọi người có cách học khác nhau nhưng nhận được cùng một chương trình giảng dạy”, Murati trả lời phỏng vấn Times. “Với các công cụ như ChatGPT, chúng ta có thể trò chuyện với AI và nó sẽ giải thích cho chúng ta hiểu một khái niệm theo cách phù hợp với mức độ hiểu biết của mình. Công cụ này có tiềm năng lớn trong việc giúp chúng ta cá nhân hóa giáo dục”.</p><p><span class='reading-para-num'>[2]</span> Tầm nhìn này đi kèm một lưu ý. “Hiện tại, ChatGPT vẫn đang trong giai đoạn thử nghiệm, vì vậy tôi không muốn nói quá chắc chắn về những vấn đề mà nó có thể giải quyết”, theo Murati, người đứng đầu nhóm phát triển nền tảng GPT-3 và các sản phẩm AI tạo sinh văn bản ChatGPT và AI tạo sinh hình ảnh DALL-E.</p><p><span class='reading-para-num'>[3]</span> ChatGPT không trả lời người dùng giống như cách hai người trò chuyện với nhau – một người đặt câu hỏi và người còn lại phản hồi bằng thông tin họ biết. Thay vào đó, khi nhận được một từ hoặc một đoạn văn bản đầu vào, dựa trên xác suất thống kê, nó sẽ chọn ra những từ có thể tiếp nối vào văn bản đó một cách trôi chảy và trông giống ngôn ngữ của con người nhất có thể.</p><p><span class='reading-para-num'>[4]</span> Trong một nghiên cứu năm 2021, các nhà nghiên cứu OpenAI chỉ ra một vấn đề với các LLM (mô hình ngôn ngữ lớn) là chúng không phản hồi đúng theo hướng mà người dùng mong muốn và đưa ra hướng khắc phục là kỹ thuật Học tăng cường với phản hồi của con người, hay Reinforcement learning with human feedback. Kỹ thuật này, cùng với mô hình GPT-3, đã tạo ra ChatGPT.</p><p><span class='reading-para-num'>[5]</span> “Câu trả lời AI đưa ra sẽ nhận được phản hồi từ người dùng, có thể là huấn luyện viên của OpenAI và phản hồi này được đưa vào để cải thiện mô hình. Về lí thuyết, kỹ thuật này có thể làm cho ChatGPT ‘hiểu ý’ người dùng hơn và tạo ra câu trả lời thỏa mãn yêu cầu hơn so với các LLM đã có”, TS Xuân Hoài cho biết. Ngoài các nền tảng cơ bản này, OpenAI có nhiều bí quyết kỹ thuật và công nghệ tích lũy sau nhiều năm nghiên cứu để có thể tạo ra mô hình với kích thước lớn, chuyên gia lưu ý.</p><p><span class='reading-para-num'>[6]</span> OpenAI tạo ra mô hình GPT đầu tiên vào năm 2018 bằng cách kết hợp kiến trúc Transformer với kỹ thuật self-supervised hay tự giám sát. Theo đó, mô hình tự lấy một văn bản, bỏ đi một phần và dựa vào phần còn lại để dự đoán phần bị lược bỏ. GPT-3 ra đời vào năm 2020, không thay đổi về nền tảng công nghệ so với hai thế hệ GPT và GPT-2, mà chỉ “phóng đại” nhiều lần lượng dữ liệu và tham số, hay số giá trị trong mạng được điều chỉnh trong quá trình đào tạo, theo Will Douglas Heaven, nhà khoa học máy tính tại MIT Technology Review. GPT-3 gây sốc trong giới công nghệ vì có hơn 175 tỉ tham số, so với 1,5 tỉ của GPT-2 ra đời trước nó một năm, và “tự học” trên 570 GB dữ liệu văn bản từ Internet.</p><p><span class='reading-para-num'>[7]</span> Công nghệ đằng sau ChatGPT gây ấn tượng, nhưng nội dung mà nó đem đến cho người học, nếu AI này được đưa vào sử dụng trong giáo dục, thì hoàn toàn ngược lại. “Tôi rất hào hứng trong vài phút đầu tiên, nhưng nhanh chóng thất vọng. ChatGPT đưa ra câu trả lời thuận tai nhưng thông tin và nội hàm không đáp ứng được câu hỏi, do các hạn chế về dữ liệu, đặc biệt là khi giao tiếp bằng tiếng Việt”, TS Tạ Hải Tùng, Hiệu trưởng Trường Công nghệ Thông tin và Truyền thông, Đại học Bách khoa Hà Nội, chia sẻ trải nghiệm sử dụng chatbot.</p><p><span class='reading-para-num'>[8]</span> Theo sau cơ chế đoán từ là thông tin sai. Các LLM lặp lại những cách dùng từ và câu có trong dữ liệu dùng để huấn luyện mô hình, còn giá trị thông tin hoàn toàn không liên quan. 570 GB văn bản dùng trong đào tạo GPT-3 được đảm bảo về chất lượng kỹ thuật theo nhiều khía cạnh, nhưng nội dung có thể đến từ bất kì đâu trên Internet - từ những trang đáng tin như Encyclopedia Britannica đến những nguồn ngẫu nhiên như bài đăng Wikipedia, Reddit hay bình luận trên một diễn đàn bất kì.</p><p><span class='reading-para-num'>[9]</span> Từ góc độ khoa học xã hội, TS Hoàng Anh Tuấn, Hiệu trưởng Trường Đại học Khoa học xã hội và Nhân văn thuộc Đại học Quốc gia Hà Nội, nói về trải nghiệm gây thất vọng tương tự. “Khi đặt một số câu hỏi mang tính đại cương, chatbot trả lời tốt, nhưng không thể trả lời một cách có ý nghĩa khi được hỏi sâu hơn hoặc lật lại vấn đề, cho thấy nó bị hạn chế ở những dữ liệu và thông tin phổ biến.”<br><br></p><p><span class='reading-para-num'>[10]</span> Với việc Việt Nam gần như không có khả năng xây dựng các mô hình với quy mô như GPT-3 hay ChatGPT, thì kịch bản sử dụng AI trong giáo dục khả thi nhất là huấn luyện các mô hình đã có dựa trên dữ liệu giáo dục Việt. “Công việc phát triển các mô hình AI tạo sinh không dành cho ‘nhà nghèo’ và tôi vẫn khẳng định chúng ta không có cơ hội để cạnh tranh, thay vào đó nên tìm cách tạo ra các ứng dụng dựa trên nền tảng đã có, như cách OpenAI tạo ra GPT dựa trên công nghệ của Google”, TS Xuân Hoài nói. Chẳng hạn, “Nếu được huấn luyện dựa trên nguồn dữ liệu mà Bộ GD&amp;ĐT kiểm chứng, ChatGPT sẽ trở thành một gia sư hữu ích.”, TS Hải Tùng chia sẻ với VietnamNet. (Hoàng Nam, Báo Khoa học và phát triển, 2023, https://khoahocphattrien.vn/)</p></div>Câu 1. Dựa vào thông tin trong đoạn [1] và [2], xét tính đúng sai của các nhận định sau:", "options": [], "propositions": ["1. ChatGPT được nhắc đến như một giải pháp để cá nhân hóa kĩ năng viết.", "2. ChatGPT tỏ ra là một công cụ hữu ích trong giáo dục dù chưa thực sự hoàn thiện."], "correctAnswer": {"0": "false", "1": "true"}},
        {"id": 3202, "type": "fill_blank", "content": "Câu 2. Điền một cụm từ không quá bốn tiếng từ văn bản vào chỗ trống.<br>Theo đoạn [3], cơ chế hoạt động của ChatGPT là dự đoán dần từng phần của câu trả lời. ChatGPT làm được điều này là nhờ vào ___.", "correctAnswer": "xác suất thống kê"},
        {"id": 3203, "type": "drag_drop", "content": "Câu 3. Hoàn thành nhận định sau bằng cách kéo thả các từ vào vị trí thích hợp:<br>[1] giải thích cơ chế tự hoàn thiện của ChatGPT.<br>[2] đưa ra sự so sánh giữa các phiên bản GPT.<br>[3] cho rằng còn sớm để đánh giá ChatGPT.", "choices": ["TS Hoàng Anh Tuấn", "TS Xuân Hoài", "TS Tạ Hải Tùng", "Mira Murati", "Will Douglas Heaven"], "correctAnswer": ["TS Xuân Hoài", "Will Douglas Heaven", "Mira Murati"]},
        {"id": 3204, "type": "multiple_choice", "content": "Câu 4. Điều nào sau đây đúng về GPT-3?", "options": ["A. GPT-3 được phát triển mạnh mẽ nhất vào năm 2020.", "B. GPT-3 chứa lượng thông tin khổng lồ.", "C. GPT-3 có tiền thân là mô hình “Học tăng cường”.", "D. GPT-3 có nhiều đột phá về kỹ thuật so với thế hệ trước."], "correctAnswer": "B"},
        {"id": 3205, "type": "multiple_select", "content": "Câu 5. Những nhận định nào sau đây không đúng về ChatGPT? Chọn nhiều đáp án.", "options": ["A. ChatGPT được các chuyên gia thích sau vài phút trải nghiệm.", "B. ChatGPT rất hạn chế khi đối đáp bằng tiếng Việt.", "C. ChatGPT ghi điểm với chuyên gia về nội dung trả lời.", "D. ChatGPT thường khai thác những thông tin đơn giản."], "correctAnswer": ["A", "C"]},
        {"id": 3206, "type": "true_false", "content": "Câu 6. Theo đoạn [8], xét tính đúng sai của các nhận định sau:", "options": [], "propositions": ["1. ChatGPT không có khả năng chọn lọc nguồn dữ liệu tin cậy.", "2. Cách LLM đưa ra phản hồi cho người dùng dựa trên giá trị thông tin."], "correctAnswer": {"0": "true", "1": "false"}},
        {"id": 3207, "type": "fill_blank", "content": "Câu 7. Điền một cụm từ không quá hai tiếng từ đoạn [9] vào chỗ trống.<br>Theo TS Hoàng Anh Tuấn, ChatGPT chưa thật sự thông thái. Nó chỉ có thể đưa ra câu trả lời hợp lí cho những vấn đề ___.", "correctAnswer": "đại cương"},
        {"id": 3208, "type": "drag_drop", "content": "Câu 8. Hoàn thành nhận định sau bằng cách kéo thả các từ vào vị trí thích hợp:<br>Theo các chuyên gia, tiềm năng ứng dụng ChatGPT trong giáo dục Việt Nam không nằm ở việc xây dựng kho trí tuệ nhân tạo [1], mà nên dựa vào nguồn dữ liệu [2] có sẵn trong nước. Bằng cách này, ChatGPT sẽ mang tính [3] hơn và thiết thực hơn với người dùng.", "choices": ["hữu ích", "tạo sinh", "đáng tin", "phong phú", "địa phương"], "correctAnswer": ["tạo sinh", "địa phương", "hữu ích"]},
        {"id": 3209, "type": "true_false", "content": "Câu 9. Dựa vào thông tin trong văn bản, xét tính đúng sai cho mỗi nhận định sau:", "options": [], "propositions": ["1. Nửa đầu văn bản tác giả chủ yếu giải thích công nghệ cốt lõi của ChatGPT.", "2. Nửa sau văn bản tác giả tập trung phân tích các điểm yếu của ChatGPT.", "3. Việt Nam có thể mang tính địa phương vào trong mô hình ChatGPT và khiến nó trở nên tốt hơn."], "correctAnswer": {"0": "true", "1": "true", "2": "true"}},
        {"id": 3210, "type": "multiple_choice", "content": "Câu 10. Chủ đề chính của bài viết là gì?", "options": ["A. Tiềm năng tăng trưởng của ChatGPT", "B. Cách thức hoạt động của ChatGPT", "C. Quá trình phát triển của ChatGPT", "D. Tính ứng dụng của ChatGPT"], "correctAnswer": "D"},
        {"id": 3211, "type": "multiple_choice", "content": "<div class='reading-passage'><div class='reading-intro'>Đọc văn bản sau và trả lời các câu hỏi từ 11 đến 20:</div><div class='reading-title'>VÌ SAO TIẾNG VIỆT KHÔNG CÙNG NGUỒN GỐC VỚI TIẾNG HÁN?</div><p><span class='reading-para-num'>[0]</span> Mối quan hệ giữa tiếng Việt với tiếng Hán là mối quan tâm lớn xưa nay của người Việt và là đối tượng nghiên cứu của giới ngôn ngữ học Việt Nam cũng như quốc tế trong gần 150 năm nay. Nhiều kết quả nghiên cứu liên quan đã được công bố đưa ra lí giải vì sao tiếng Việt không cùng nguồn gốc với tiếng Hán.</p><p><span class='reading-para-num'>[1]</span> Khi nghiên cứu nguồn gốc ngôn ngữ, cần định vị ngôn ngữ đó thuộc vào nhóm, nhánh nào, cuối cùng thuộc ngữ hệ nào. Ngữ hệ là tên gọi chung một tập hợp các ngôn ngữ có cùng nguồn gốc; như vậy các ngôn ngữ khác ngữ hệ thì không có chung nguồn gốc. Sách “Lịch sử ngôn ngữ người Việt” có nêu vấn đề mà cha cố J. S. Theurel từng đưa ra nhận xét “tiếng Việt phần lớn bắt nguồn từ tiếng Hán” – được ghi trong cuốn Dictionarium Anamitico – Latinum (Từ điển Annam-Latin) của Theurel, ấn hành tại Kẻ Sở năm 1872. Nhận xét này dựa trên chứng cớ hiển nhiên là trong tiếng Việt có rất nhiều từ gốc Hán và có một số hiện tượng ngữ pháp rất giống tiếng Hán, vì thế được một số người tán đồng, hình thành quan điểm cho rằng ngôn ngữ của người Việt có nguồn gốc từ tiếng Hán, tiếng Việt thuộc ngữ hệ Hán-Tạng, nghĩa là tiếng Việt, tiếng Hán có chung ngữ hệ, tức chung nguồn gốc. Từ đó suy ra người Việt có nguồn gốc ở phương Bắc, về sau di cư xuống miền Nam.</p><p><span class='reading-para-num'>[2]</span> Năm 1912, nhà khoa học người Pháp ở Viện Viễn Đông Bác cổ Henri Maspéro (1883-1945) nhận định tiếng Việt có nguồn gốc nhóm tiếng Thái (Taic). Căn cứ vào những chứng cớ mới rất chi tiết và có tính hệ thống chủ yếu về ngữ âm, dựa trên lập luận chặt chẽ, Maspero đưa ra những kết luận thuyết phục được giới ngôn ngữ học suốt nửa thế kỷ sau đó, thậm chí sang thế kỷ XXI vẫn có người ủng hộ. Hiện nay ta biết, tiếng Thái thuộc ngữ hệ Tai-Kadai, khác với ngữ hệ của Hán ngữ, như vậy nghĩa là Maspéro cho rằng tiếng Việt không cùng nguồn gốc với tiếng Hán. Nhưng đến các năm 1953, 1954 và 1966, một nhà ngôn ngữ học người Pháp rất nổi tiếng là Andre-Georges Haudricourt (1911-1996) công bố mấy bài báo phản bác quan điểm nói trên, cho rằng tiếng Việt có nguồn gốc Môn-Khmer, thuộc ngữ hệ Nam Á (Austroasiatic), nghĩa là không cùng nguồn gốc với tiếng Thái hoặc tiếng Hán. Lập luận của Haudricourt rất vững chắc và có nhiều chứng minh đầy sức thuyết phục, được nhiều nhà ngôn ngữ học Việt Nam và nước ngoài tán thành.</p><p><span class='reading-para-num'>[3]</span> Trong nghiên cứu, các học giả đều xem xét mối quan hệ đối ứng từ vựng giữa tiếng Việt với các ngôn ngữ đối chiếu và chia từ vựng làm hai lớp: từ cơ bản và từ văn hóa. “Từ cơ bản” là những từ vựng thông dụng nhất, như từ mô tả các bộ phận cơ thể con người (chân, tay, mắt, mũi), từ nhân xưng (bố, mẹ, con, tôi, tao, mày), tên các vật xung quanh (nhà, cửa, trời, đất, trăng, sao), số đếm (một, hai, ba), tên gia súc (chó, mèo, trâu, bò, lợn), nhu cầu sống (ăn, uống, bú, ỉa, đái), cảm nhận (đau, giận, vui, buồn), v.v…, là những từ liên quan tới nguồn gốc con người, nguồn gốc ngôn ngữ, là những từ con trẻ nói được khi bắt đầu biết nói, chưa bị ảnh hưởng của ngôn ngữ khác. Từ thuần Việt trong tiếng Việt hoặc từ thuần Hán trong tiếng Hán đều thuộc loại từ cơ bản. Những từ ngữ có được sau khi tiếp xúc với một nền văn hóa khác thì thuộc loại “từ văn hóa”, thường là những từ có tính chất trừu tượng, khái niệm thuộc lĩnh vực văn hóa, ví dụ: đông, tây, đạo, lý. Từ văn hóa thường xuất hiện sau từ cơ bản hàng nghìn năm, vì thế nó không có liên quan đến nguồn gốc ngôn ngữ. Khi xác định nguồn gốc ngôn ngữ, nhất thiết phải dựa vào các từ cơ bản mà không dựa vào các từ văn hóa.</p><p><span class='reading-para-num'>[4]</span> Từ Hán-Việt là từ vay mượn của chữ Hán. Nhờ mượn thêm từ ngoại nên kho từ vựng tiếng Việt tăng lên nhiều và ngày càng tăng. Năm 1912 Maspéro nói từ Hán-Việt chiếm 60% tổng số từ tiếng Việt. Năm 2001 Cao Xuân Hạo nói tỷ lệ này là 70%. Nghĩa là chữ Hán vào Việt Nam đã làm số lượng từ tiếng Việt tăng 2,5-3 lần. Trong thực tế, người Việt dùng từ rất linh hoạt, như ghép với từ thuần Việt (tái đàn, cận nghèo) hoặc ghép từ Hán-Việt với nhau không theo quy tắc giữ gốc Hán (bán dẫn, giải ngân), cho nên kho từ vựng tiếng Việt có khả năng tăng vô hạn. Từ Hán-Việt còn giúp người Việt thuận lợi chuyển ngữ các từ vựng ngoại văn: khi ấy chỉ cần đọc âm Hán-Việt của từ Hán hoặc từ Kanji mà người Trung Quốc hoặc người Nhật chuyển ngữ từ ngoại văn đó, là được kết quả. Ví dụ từ tiếng Anh “pragmatism”, người Nhật chuyển sang chữ Kanji là 用主義, ta đọc Hán-Việt là “thực dụng chủ nghĩa”, được ngay kết quả cần tìm. Tóm lại sáng kiến phiên âm chữ Hán thành từ Hán-Việt đã giúp người Việt thuận lợi tiếp nhận chữ Hán mà hoàn toàn không nói tiếng Hán, đồng thời làm cho kho từ vựng tiếng Việt có khả năng phát triển hầu như vô hạn. Đây là một thành tựu kiệt xuất về ngôn ngữ học của tổ tiên ta.</p><p><span class='reading-para-num'>[5]</span> Thế nhưng không thể vì tiếng Việt có nhiều từ gốc Hán mà cho rằng tiếng Việt có nguồn gốc ở tiếng Hán, bởi lẽ từ Hán-Việt không phải là từ cơ bản, mà thuộc lớp từ văn hóa, chỉ xuất hiện sau khi người Việt tiếp xúc văn hóa Trung Hoa, tức khi nước ta bị Triệu Đà thôn tính và người Việt bắt đầu học Hán ngữ, nghĩa là sau từ thuần Việt nhiều nghìn năm, do đó từ Hán-Việt dù nhiều đến đâu cũng không ảnh hưởng gì đến nguồn gốc tiếng Việt. Khi so sánh các từ thuần Việt với các từ thuần Hán, cũng không thấy từ thuần Việt nào có âm đọc giống với từ thuần Hán tương ứng. Sự khác nhau về từ cơ bản chứng tỏ tiếng Việt không cùng nguồn gốc với tiếng Hán. Điều đó còn được chứng tỏ ở chỗ tiếng Việt có ngữ âm phong phú (gấp 14 lần tiếng Hán) và ngữ pháp khác tiếng Hán. Từ Hán-Việt được dùng theo ngữ pháp tiếng Việt, do đó người Trung Quốc không thể nghe hiểu câu tiếng Việt có nhiều từ Hán-Việt, tuy rằng nhìn chữ thì hiểu. Nói cách khác, tiếng Việt tuyệt đối không phải là một phương ngữ của tiếng Hán. (Theo Nguyễn Hải Hoành, Vì sao Tiếng Việt không cùng nguồn gốc với tiếng Hán, đăng trên https://tiasang.com.vn/van-hoa/, ngày 28/10/2023)</p></div>Câu 11. Bài viết đã đề cập tới nhiệm vụ gì của ngành ngôn ngữ học Việt Nam?", "options": ["A. Đưa ra căn cứ về nguồn gốc của ngôn ngữ tiếng Việt.", "B. Tìm ra điểm khác biệt của tiếng Việt và tiếng Hán.", "C. Chỉ ra sự đồng nhất giữa tiếng Việt và tiếng Hán.", "D. Nêu lên mối quan hệ về ngôn ngữ và lịch sử dân tộc."], "correctAnswer": "A"},
        {"id": 3212, "type": "multiple_choice", "content": "Câu 12. Theo bài viết, phương pháp được các nhà ngôn ngữ học sử dụng để xác định nguồn gốc của một ngôn ngữ là gì?", "options": ["A. Xác định nhóm ngôn ngữ mà ngôn ngữ đó thuộc vào.", "B. Phân tích đặc điểm và xác định ngữ hệ ngôn ngữ.", "C. Phân vùng địa lý và phân nhóm, nhánh ngôn ngữ.", "D. Đối chiếu ngôn ngữ tương đồng và xác định ngữ hệ."], "correctAnswer": "B"},
        {"id": 3213, "type": "multiple_choice", "content": "Câu 13. “Theo nhận xét của cha cố J. S. Theurel, ngôn ngữ của người Việt có nguồn gốc từ tiếng Hán do người Việt có nguồn gốc từ phương Bắc sau đó di cư xuống phía Nam của sông Dương Tử” là đúng hay sai?", "options": ["A. Đúng.", "B. Sai."], "correctAnswer": "B"},
        {"id": 3214, "type": "drag_drop", "content": "Câu 14. Hoàn thành câu sau bằng cách kéo thả các từ vào đúng vị trí:<br>Quan điểm của cha cố J. S. Theurel về nguồn gốc của tiếng Việt dựa trên một số hiện tượng [1] tương đồng với tiếng Hán được đưa ra vào năm [2] nhận được sự tán đồng của nhiều người, nhưng đến năm [3], học giả Henri Maspéro đã cung cấp thêm nhiều chứng cớ mới trong việc nghiên cứu [4] để khẳng định tiếng Việt có nguồn gốc từ tiếng Thái.", "choices": ["1912", "tiếng Việt", "ngữ âm", "1872", "ngữ pháp"], "correctAnswer": ["ngữ pháp", "1872", "1912", "ngữ âm"]},
        {"id": 3215, "type": "fill_blank", "content": "Câu 15. Tìm từ thích hợp (không quá hai tiếng) để hoàn thành nhận định sau:<br>Những căn cứ khoa học và giả thuyết về nguồn gốc của tiếng Việt do học giả Henri Maspéro (1883-1945) đưa ra vào năm 1912 đã ___ được giới ngôn ngữ học suốt thế kỷ XX, thậm chí, sang cả thế kỷ XXI vẫn có nhiều người ủng hộ.", "correctAnswer": "thuyết phục"},
        {"id": 3216, "type": "drag_drop", "content": "Câu 16. Hoàn thành câu sau bằng cách kéo thả các từ vào đúng vị trí:<br>Có rất nhiều lí giải khác nhau về nguồn gốc của tiếng Việt: [1] cho rằng tiếng Việt có nguồn gốc từ tiếng Hán, [2] lại đưa ra lập luận dựa trên nguyên tắc ngữ âm để khẳng định tiếng Việt thuộc ngữ hệ Tai-Kadai, còn [3] lại cho rằng tiếng Việt thuộc ngữ hệ Nam Á.", "choices": ["học giả", "cha cố", "Henri Maspéro", "Theurel", "Haudricourt"], "correctAnswer": ["Theurel", "Henri Maspéro", "Haudricourt"]},
        {"id": 3217, "type": "multiple_choice", "content": "Câu 17. Trong việc xác định nguồn gốc của ngôn ngữ, các nhà nghiên cứu xem xét dựa trên việc phân loại từ ngữ như thế nào?", "options": ["A. Từ cơ bản và từ văn hóa.", "B. Từ cơ bản và từ thường dùng.", "C. Từ Hán-Việt và từ thuần Việt.", "D. Từ thuần Việt và từ ngoại lai."], "correctAnswer": "A"},
        {"id": 3218, "type": "multiple_choice", "content": "Câu 18. Theo bài viết, vì sao từ Hán-Việt không được coi là từ cơ bản?", "options": ["A. Nhóm từ này xuất hiện sau khi người Việt tiếp xúc với văn hóa Trung Hoa.", "B. Nhóm từ này chỉ chiếm một phần nhỏ trong số từ được sử dụng của tiếng Việt.", "C. Nhóm từ này được dùng phổ biến trong đời sống xã hội phong kiến Việt Nam.", "D. Nhóm từ này có xu hướng bị thay thế bằng những từ vay mượn của tiếng Pháp."], "correctAnswer": "A"},
        {"id": 3219, "type": "multiple_choice", "content": "Câu 19. Theo bài viết, từ Hán-Việt thường được dùng theo cách nào trong tiếng Việt?", "options": ["A. Các từ Hán-Việt luôn được sử dụng theo nghĩa gốc Hán.", "B. Các từ Hán-Việt thường được ghép với từ thuần Việt.", "C. Các từ Hán-Việt thường được dùng với ngữ pháp tiếng Hán.", "D. Các từ Hán-Việt chỉ được dùng trong lĩnh vực văn hóa."], "correctAnswer": "B"},
        {"id": 3220, "type": "multiple_choice", "content": "Câu 20. Khi so sánh các từ thuần Việt với các từ tiếng Hán, điều gì chứng tỏ tiếng Việt không cùng nguồn gốc với tiếng Hán?", "options": ["A. Sự khác biệt về từ vựng.", "B. Sự khác biệt về ngữ âm.", "C. Sự khác biệt về từ cơ bản.", "D. Sự khác biệt về lịch sử."], "correctAnswer": "C"},
    ],
    hsa_dinhluong_02: [
        {"id": 4101, "type": "multiple_choice", "content": "Câu 1. Có bao nhiêu giá trị nguyên của tham số $m$ thuộc $[-7;7]$ để $f(x)=(m^2-1)x^2-2(m+1)x+2\\ge 0$ với mọi giá trị của $x$?", "options": ["A. $10$.", "B. $11$.", "C. $12$.", "D. $13$."], "correctAnswer": "C"},
        {"id": 4102, "type": "multiple_choice", "content": "Câu 2. Cho hàm số $f(x)=\\sqrt{x-2}+\\sqrt{2x+3}$. Biết $f'(4)=\\dfrac{a}{\\sqrt{2}}+\\dfrac{b}{\\sqrt{11}}$, với $a,b\\in\\mathbb{Q}$. Khi đó, $2a+b$ bằng bao nhiêu?", "options": ["A. $1$.", "B. $\\dfrac{1}{2}$.", "C. $\\dfrac{3}{2}$.", "D. $2$."], "correctAnswer": "D"},
        {"id": 4103, "type": "multiple_choice", "content": "Câu 3. Cho hàm số $f(x)=x^3-2x^2+(m^2+8)x-3m+9$ và các số thực $a,b,c$ thỏa mãn $a<c<b$. Khẳng định nào dưới đây là đúng?", "options": ["A. $f(b)<f(c)<f(a)$.", "B. $f(c)<f(a)<f(b)$.", "C. $f(a)<f(b)<f(c)$.", "D. $f(a)<f(c)<f(b)$."], "correctAnswer": "D"},
        {"id": 4104, "type": "multiple_choice", "content": "Câu 4. Có bao nhiêu giá trị nguyên của tham số $k$ để hàm số $y=(k+6)x-(2k-9)\\cos x+2k-7$ đồng biến trên $\\mathbb{R}$?", "options": ["A. $13$.", "B. $15$.", "C. $16$.", "D. $11$."], "correctAnswer": "B"},
        {"id": 4105, "type": "fill_blank", "content": "Câu 5. Cho cấp số cộng $(u_n)$ thỏa mãn: $u_1+u_2+u_3=27$. Tổng của $u_1$ và công sai bằng bao nhiêu?", "correctAnswer": "9"},
        {"id": 4106, "type": "multiple_choice", "content": "Câu 6. Phương trình $\\cos x+\\sqrt{3}\\sin x=\\cos 3x$ có bao nhiêu nghiệm thuộc $[0;\\pi]$?", "options": ["A. $3$.", "B. $6$.", "C. $5$.", "D. $4$."], "correctAnswer": "D"},
        {"id": 4107, "type": "fill_blank", "content": "Câu 7. Biết rằng $\\lim\\limits_{x\\to\\infty}\\left(\\dfrac{4x^2-3x+1}{x+2}-ax-b\\right)=0$. Khi đó, $a-2b$ bằng bao nhiêu?", "correctAnswer": "26"},
        {"id": 4108, "type": "fill_blank", "content": "Câu 8. Cho hàm số $f(x)=\\sin x+\\tan x-2x+31$ với $0\\le x<\\dfrac{\\pi}{2}$. Giá trị nhỏ nhất của hàm số bằng bao nhiêu?", "correctAnswer": "31"},
        {"id": 4109, "type": "fill_blank", "content": "Câu 9. Lớp 12A có 2 tổ, tổ I có 15 nam, 14 nữ và tổ II có 12 nam, 15 nữ. Thầy chủ nhiệm lớp tung con xúc xắc, nếu xuất hiện mặt 5 chấm thầy chọn tổ I, ngược lại thầy chọn tổ II. Từ tổ được chọn thầy gọi ngẫu nhiên một bạn. Biết bạn đó là nữ. Xác suất bạn đó thuộc tổ II bằng bao nhiêu? (Nhập đáp án dưới dạng phân số tối giản a/b)", "correctAnswer": "725/851"},
        {"id": 4110, "type": "multiple_choice", "content": "Câu 10. Có bao nhiêu giá trị nguyên của tham số $k$ để hàm số $y=3x^4+8kx^3+12(k^2-2k)x^2-3k+1$ có đúng 3 điểm cực trị?", "options": ["A. $2$.", "B. $3$.", "C. $4$.", "D. $1$."], "correctAnswer": "A"},
        {"id": 4111, "type": "multiple_choice", "content": "Câu 11. Một nhà máy định sản xuất $x$ siêu xe với chi phí sản xuất $C(x)=\\dfrac{23}{36}x^3+x^2+200$ nghìn USD ($1\\le x\\le 30$). Giả sử nhà máy bán hết số xe đã sản xuất với giá 300 nghìn USD/xe. Nhà máy lãi lớn nhất là bao nhiêu?", "options": ["A. $2162$ nghìn USD.", "B. $2152$ nghìn USD.", "C. $2042$ nghìn USD.", "D. $2148$ nghìn USD."], "correctAnswer": "B"},
        {"id": 4112, "type": "multiple_choice", "content": "Câu 12. Gọi $x_0$ là nghiệm của phương trình $x^{\\log_2 9}=x^2\\cdot 3^{\\log_2 x}-x^{\\log_2 3}$. Khẳng định nào dưới đây là đúng?", "options": ["A. $x_0\\in(-1;0)$.", "B. $x_0\\in(0;2)$.", "C. $x_0\\in(1;3)$.", "D. $x_0\\in(3;8)$."], "correctAnswer": "C"},
        {"id": 4113, "type": "multiple_choice", "content": "Câu 13. Có bao nhiêu giá trị nguyên của tham số $m$ để hàm số $y=x^8+(m-1)x^5-(m^2+2m-3)x^4-m+17$ đạt cực tiểu tại $x=0$?", "options": ["A. $3$.", "B. $4$.", "C. $5$.", "D. $8$."], "correctAnswer": "B"},
        {"id": 4114, "type": "multiple_choice", "content": "Câu 14. $\\int\\dfrac{\\cos 2x}{\\sin x-\\cos x}\\,dx$ là", "options": ["A. $\\cos x-\\sin x+C$.", "B. $\\cos x+\\sin x+C$.", "C. $-\\cos x-\\sin x+C$.", "D. $2\\sin x+C$."], "correctAnswer": "A"},
        {"id": 4115, "type": "fill_blank", "content": "Câu 15. Một mảnh đất hình vuông cạnh $40\\text{ m}$ (minh họa như hình vẽ). Gọi $E$ là điểm trên cạnh $AB$ thỏa mãn $AE=3EB$. Diện tích phần gạch sọc bằng bao nhiêu $\\text{m}^2$, biết đường cong trong hình vẽ là hàm số bậc ba?<br><img src='file/hsa26a-cau-15.png' class='mt-4 mb-4 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'>", "correctAnswer": "450"},
        {"id": 4116, "type": "multiple_choice", "content": "Câu 16. Cho hàm số $f(x)$ thỏa mãn $f'(x)=(x-2)(x+2)+1$ và $f(0)=17$. Khẳng định nào sau đây là đúng?", "options": ["A. $f(x)=x^2-3x+17$.", "B. $f(x)=\\dfrac{1}{3}x^3-3x-17$.", "C. $f(x)=\\dfrac{2}{3}x^3-3x+17$.", "D. $f(x)=\\dfrac{1}{3}x^3-3x+17$."], "correctAnswer": "D"},
        {"id": 4117, "type": "fill_blank", "content": "Câu 17. Cho hàm số $f(x)$ thỏa mãn: $(f'(x))^2+f(x)\\cdot f''(x)=x^3-2x\\ \\forall x\\in\\mathbb{R}$ và $f(0)=f'(0)=1$. Khi đó, $30\\cdot f^2(2)$ bằng bao nhiêu?", "correctAnswer": "86"},
        {"id": 4118, "type": "fill_blank", "content": "Câu 18. Giá trị của tham số $a$ thỏa mãn: $M=\\int\\limits_0^{\\pi/2}\\sin^3x(1-\\sin^2x)\\cos x\\,dx=a-\\dfrac{59}{12}$ bằng bao nhiêu?", "correctAnswer": "5"},
        {"id": 4119, "type": "multiple_choice", "content": "Câu 19. Một máy bay bay ở độ cao $10\\text{ km}$ so với mặt đất, thu phát tín hiệu qua ra đa (như hình vẽ). Khi máy bay cách ra đa $16\\text{ km}$, ra đa (tại vị trí điểm $O$) phát hiện khoảng cách giữa máy bay và ra đa thay đổi với vận tốc $546\\text{ km/h}$. Vận tốc của máy bay bằng bao nhiêu? (làm tròn kết quả đến hàng đơn vị)<br><img src='file/hsa26a-cau-19.png' class='mt-4 mb-4 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'>", "options": ["A. $672\text{ km/h}$.", "B. $658\text{ km/h}$.", "C. $699\text{ km/h}$.", "D. $721\text{ km/h}$."], "correctAnswer": "C"},
        {"id": 4120, "type": "multiple_choice", "content": "Câu 20. Trong mặt phẳng $Oxy$, cho $\\triangle ABC$ có $A(1;-3)$, $B(4;1)$, $C(7;5)$. Kẻ phân giác $AD$ ($D\\in BC$). Gọi $D(a;b)$. Khi đó, $a+3b$ bằng bao nhiêu?", "options": ["A. $12$.", "B. $15$.", "C. $8$.", "D. $11$."], "correctAnswer": "A"},
        {"id": 4121, "type": "multiple_choice", "content": "Câu 21. Cho hình chóp $S.ABCD$, đáy $ABCD$ là hình bình hành tâm $O$. Gọi $E$ là trung điểm của $OD$ và $F\\in SD$ sao cho $EF$ song song với mặt phẳng $(SBC)$. Biết $SD=36\\text{ cm}$. Độ dài đoạn $SF$ bằng bao nhiêu?", "options": ["A. $26\text{ cm}$.", "B. $28\text{ cm}$.", "C. $30\text{ cm}$.", "D. $27\text{ cm}$."], "correctAnswer": "D"},
        {"id": 4122, "type": "fill_blank", "content": "Câu 22. Trong mặt phẳng $Oxy$, cho $A(0;4)$, $B(10;14)$, $M(a;b)$ thuộc đường thẳng $d:x-y=0$. Khi $MA+MB$ đạt giá trị nhỏ nhất thì $a+b$ bằng bao nhiêu?", "correctAnswer": "14"},
        {"id": 4123, "type": "multiple_choice", "content": "Câu 23. Cho hình chóp $S.ABCD$, đáy $ABCD$ là hình vuông cạnh $8\\sqrt{21}$. Mặt phẳng $(SAB)$ vuông góc với mặt phẳng đáy và tam giác $SAB$ đều. Khoảng cách từ $C$ đến mặt phẳng $(SBD)$ bằng bao nhiêu?", "options": ["A. $24$.", "B. $12$.", "C. $26$.", "D. $18$."], "correctAnswer": "A"},
        {"id": 4124, "type": "multiple_choice", "content": "Câu 24. Cho khối chóp $S.ABC$ có $E,F,I$ lần lượt là trung điểm các cạnh $AB,BC,CA$ thỏa mãn: $IF=SE$, $IE=SF$, $EF=SI$. Biết $SA=36a$, $SB=40a$, $SC=23a$, thể tích khối chóp $SIEF$ bằng", "options": ["A. $690a^3$.", "B. $1380a^3$.", "C. $1368a^3$.", "D. $1280a^3$."], "correctAnswer": "B"},
        {"id": 4125, "type": "multiple_choice", "content": "Câu 25. Cho hình chóp $S.ABC$ có $SA=SB=SC=16a$, $\\widehat{ASB}=60^\\circ$, $\\widehat{BSC}=90^\\circ$, $\\widehat{CSA}=120^\\circ$. Mặt phẳng $(\\alpha)$ thay đổi cắt hình cầu ngoại tiếp hình chóp $SABC$ theo đường tròn có đường kính lớn nhất bằng", "options": ["A. $36a$.", "B. $28a$.", "C. $30a$.", "D. $32a$."], "correctAnswer": "D"},
        {"id": 4126, "type": "multiple_choice", "content": "Câu 26. Trong không gian tọa độ $Oxyz$, cho mặt cầu $(S):x^2+y^2+z^2-8x+8y-4z+35=0$. Gọi $M$ là điểm di động trên mặt cầu. Độ dài đoạn $OM$ đạt giá trị nhỏ nhất bằng bao nhiêu?", "options": ["A. $7$.", "B. $6$.", "C. $5$.", "D. $8$."], "correctAnswer": "C"},
        {"id": 4127, "type": "multiple_choice", "content": "Câu 27. Trong không gian tọa độ $Oxyz$, cho các điểm $E(1;-1;0)$, $F(-2;-1;3)$. Gọi $M$ là điểm thỏa mãn $MF=2ME$ và $N(a;b;c)$ là điểm thay đổi trên mặt phẳng $(P):x-2y+2z+7=0$ sao cho độ dài đoạn thẳng $MN$ nhỏ nhất. Khi đó, $a+5b-2c$ bằng bao nhiêu?", "options": ["A. $12$.", "B. $10$.", "C. $13$.", "D. $11$."], "correctAnswer": "A"},
        {"id": 4128, "type": "fill_blank", "content": "Câu 28. Trong không gian $Oxyz$, cho các điểm $E(-3;7;2)$, $F(4;-3;0)$, $K(2;5;4)$. Gọi $M$ là điểm di động trên mặt phẳng $(\\alpha):2x-2y+z-10=0$. Giá trị nhỏ nhất của $\\left|\\overrightarrow{ME}+\\overrightarrow{MF}+\\overrightarrow{MK}\\right|$ bằng bao nhiêu?", "correctAnswer": "12"},
        {"id": 4129, "type": "multiple_choice", "content": "Câu 29. Trong không gian $Oxyz$, cho đường thẳng $\\Delta:\\begin{cases}x=1-t\\\\y=3+3t\\\\z=3+2t\\end{cases}$ và các điểm $E(-1;3;2)$, $F(0;2;1)$. Mặt phẳng $(P)$ chứa đường thẳng $\\Delta$ và song song với $EF$ có phương trình là", "options": ["A. $x-y+2z+4=0$.", "B. $x+y+2z-4=0$.", "C. $x-y+2z-4=0$.", "D. $x-y+z-4=0$."], "correctAnswer": "C"},
        {"id": 4130, "type": "multiple_choice", "content": "Câu 30. Trong không gian $Oxyz$, cho các đường thẳng $d:\\begin{cases}x=1+t\\\\y=2-t\\\\z=t\\end{cases}$ và $d':\\begin{cases}x=2t'\\\\y=1+t'\\\\z=2+t'\\end{cases}$. Đường vuông góc chung của $d$ và $d'$ có phương trình là", "options": ["A. $\\dfrac{x-2}{2}=\\dfrac{y-1}{-1}=\\dfrac{z-1}{-3}$.", "B. $\\dfrac{x-4}{-2}=\\dfrac{y}{-1}=\\dfrac{z-2}{3}$.", "C. $\\dfrac{x}{2}=\\dfrac{y}{-1}=\\dfrac{z+1}{3}$.", "D. $\\dfrac{x-1}{-2}=\\dfrac{y-2}{1}=\\dfrac{z}{3}$."], "correctAnswer": "A"},
        {"id": 4131, "type": "multiple_choice", "content": "Câu 31. Một quả bóng được khâu bởi 32 miếng da gồm hai loại. Loại thứ nhất là các miếng ngũ giác đều màu đen, loại thứ hai gồm các miếng lục giác đều màu trắng. Tất cả các miếng da có độ dài cạnh bằng nhau. Mỗi ngũ giác đều màu đen có các cạnh là cạnh chung với các lục giác đều màu trắng, mỗi lục giác đều màu trắng có đúng 3 cạnh chung với các ngũ giác đều màu đen. Gọi $m,n$ lần lượt là số ngũ giác đều màu đen và lục giác đều màu trắng. Khi đó, $2m+3n$ bằng", "options": ["A. $80$.", "B. $84$.", "C. $86$.", "D. $92$."], "correctAnswer": "B"},
        {"id": 4132, "type": "multiple_choice", "content": "Câu 32. Có hai đội bóng bàn $A$ và $B$, mỗi vận động viên của đội $A$ thi đấu với mỗi vận động viên của đội $B$ một trận. Tổng số trận đấu bằng 2 lần tổng số vận động viên của hai đội. Số vận động viên của đội $A$ nhiều hơn số vận động viên của đội $B$. Tổng số vận động viên của hai đội thuộc khoảng nào dưới đây?", "options": ["A. $(7;9)$.", "B. $(9;15)$.", "C. $(8;10)$.", "D. $(12;30)$."], "correctAnswer": "C"},
        {"id": 4133, "type": "multiple_choice", "content": "Câu 33. Minh và Cường gọi điện đến bạn của mình (bạn của Minh và Cường là khác nhau). Nhưng cả hai đều quên chữ số cuối số điện thoại của bạn mình. Họ đều thử ngẫu nhiên các chữ số từ 0 đến 9 và không lặp lại các chữ số đã thử. Xác suất để ít nhất một trong hai người gọi đúng số điện thoại của bạn mình mà không cần thử quá hai lần bằng bao nhiêu?", "options": ["A. $\\dfrac{9}{25}$.", "B. $\\dfrac{16}{25}$.", "C. $\\dfrac{11}{30}$.", "D. $\\dfrac{2}{3}$."], "correctAnswer": "A"},
        {"id": 4134, "type": "multiple_choice", "content": "Câu 34. Trong không gian $Oxyz$, cho mặt cầu $(S)$ có tâm $I(a;b;c)$, bán kính $R$ thỏa mãn $I$ thuộc đường thẳng $d:\\begin{cases}x=1+4t\\\\y=2-t\\\\z=-1+2t\\end{cases}$. Khi $(S)$ tiếp xúc với các mặt phẳng $(Oxy)$, $(Oyz)$, $(Ozx)$ thì $a+b-c+R$ bằng bao nhiêu?", "options": ["A. $9$.", "B. $6$.", "C. $5$.", "D. $12$."], "correctAnswer": "B"},
        {"id": 4135, "type": "multiple_choice", "content": "Câu 35. Trong không gian $Oxyz$, giả sử đài quan sát được đặt ở vị trí $I(-3;4;2)$ và có tầm quan sát với khoảng cách $50\\text{ km}$. Một vật thể chuyển động theo đường thẳng qua điểm $A(1;-7;16)$ và điểm $B(-6;7;2)$. Biết mỗi đơn vị dài trên hệ tọa độ $Oxyz$ ứng với $10\\text{ km}$, độ dài đoạn thẳng mà đài quan sát quan sát được vật thể là", "options": ["A. $80\text{ km}$.", "B. $76\text{ km}$.", "C. $86\text{ km}$.", "D. $92\text{ km}$."], "correctAnswer": "A"},
        {"id": 4136, "type": "fill_blank", "content": "Câu 36. Điểm tổng kết năm học của Nam được cho ở bảng dưới đây:<br><table class='w-full text-center border-collapse my-3'><tr><th class='border px-2 py-1'>Môn</th><th class='border px-2 py-1'>Toán</th><th class='border px-2 py-1'>Lý</th><th class='border px-2 py-1'>Hóa</th><th class='border px-2 py-1'>Sinh</th><th class='border px-2 py-1'>Văn</th><th class='border px-2 py-1'>Sử</th><th class='border px-2 py-1'>Địa</th><th class='border px-2 py-1'>Giáo dục kinh tế và pháp luật</th></tr><tr><td class='border px-2 py-1'><b>Điểm</b></td><td class='border px-2 py-1'></td><td class='border px-2 py-1'></td><td class='border px-2 py-1'></td><td class='border px-2 py-1'>9,3</td><td class='border px-2 py-1'>8,2</td><td class='border px-2 py-1'>9,5</td><td class='border px-2 py-1'>9,1</td><td class='border px-2 py-1'>8,6</td></tr></table>Biết rằng điểm trung bình của Nam là 8,8. Điểm Toán, Văn nhân hệ số 2, các môn còn lại hệ số 1. Điểm Toán cao hơn điểm Lý là 0,2 và cao hơn điểm Hóa là 0,3. Điểm Toán của Nam là bao nhiêu?", "correctAnswer": "8,9"},
        {"id": 4137, "type": "multiple_choice", "content": "Câu 37. Cho một đa giác đều có 24 đỉnh, chọn ngẫu nhiên 3 đỉnh. Xác suất để các đỉnh được chọn là ba đỉnh của tam giác vuông hoặc cân là", "options": ["A. $0,18$.", "B. $0,21$.", "C. $0,36$.", "D. $0,24$."], "correctAnswer": "D"},
        {"id": 4138, "type": "multiple_choice", "content": "Câu 38. Bảng dưới đây cho biết số phút tự học Toán ở nhà của các bạn học sinh của trường A trong ngày như sau:<br><table class='w-full text-center border-collapse my-3'><tr><th class='border px-2 py-1'>Số phút</th><th class='border px-2 py-1'>[70;80)</th><th class='border px-2 py-1'>[80;90)</th><th class='border px-2 py-1'>[90;100)</th><th class='border px-2 py-1'>[100;110)</th><th class='border px-2 py-1'>[110;120)</th><th class='border px-2 py-1'>[120;130)</th></tr><tr><td class='border px-2 py-1'><b>Số học sinh</b></td><td class='border px-2 py-1'>300</td><td class='border px-2 py-1'>680</td><td class='border px-2 py-1'>1420</td><td class='border px-2 py-1'>1500</td><td class='border px-2 py-1'>980</td><td class='border px-2 py-1'>520</td></tr></table>Trung vị của mẫu số liệu là", "options": ["A. $100$.", "B. $102$.", "C. $103$.", "D. $105$."], "correctAnswer": "B"},
        {"id": 4139, "type": "multiple_choice", "content": "Câu 39. Cho các biến cố $A$ và $B$ thỏa mãn: $P(A)=0,55$; $P(B)=0,65$; $P(A\\cap\\overline{B})=0,25$. Khi đó, $P(A\\mid B)$ bằng", "options": ["A. $\\dfrac{6}{13}$.", "B. $\\dfrac{6}{17}$.", "C. $\\dfrac{5}{13}$.", "D. $\\dfrac{7}{17}$."], "correctAnswer": "A"},
        {"id": 4140, "type": "multiple_choice", "content": "Câu 40. Học sinh lớp 12A được ngồi theo hai dãy: dãy trong và dãy ngoài. Dãy trong có 6 nam, 4 nữ; dãy ngoài có 5 nam, 5 nữ. Cô chủ nhiệm chuyển ngẫu nhiên 3 bạn ở dãy trong ra dãy ngoài, sau đó cô gọi ngẫu nhiên một bạn ở dãy ngoài lên bảng. Xác suất cô gọi được bạn nữ lên bảng là bao nhiêu?", "options": ["A. $\\dfrac{1}{2}$.", "B. $\\dfrac{31}{66}$.", "C. $\\dfrac{31}{65}$.", "D. $\\dfrac{37}{65}$."], "correctAnswer": "C"},
        {"id": 4141, "type": "fill_blank", "content": "Câu 41. Ở một bên đường của một con đường thẳng người ta trồng cây và các cây đó được đánh số $1;2;3;\\ldots;10000$. Có bao nhiêu bộ gồm 5 cây, mà số thứ tự của các cây đó là các số nguyên tố, chúng lập thành cấp số cộng có công sai $d=6$?", "correctAnswer": "1"},
        {"id": 4142, "type": "fill_blank", "content": "Câu 42. Cho hàm số $f(x)=x^3-3x^2+(m-1)x+5m-17$. Tổng các giá trị nguyên của tham số $m$ sao cho hàm số $f(|x|)$ có 5 điểm cực trị bằng bao nhiêu?", "correctAnswer": "5"},
        {"id": 4143, "type": "multiple_choice", "content": "Câu 43. Gọi $x_0$ là hoành độ giao điểm của parabol $y=x^2+2(m+1)x+m-9$ với trục $Ox$. Với $m\\ge -3$, giá trị lớn nhất của $x_0$ thuộc khoảng nào dưới đây?", "options": ["A. $(5;2)$.", "B. $(2;4)$.", "C. $(4;7)$.", "D. $(7;12)$."], "correctAnswer": "C"},
        {"id": 4144, "type": "multiple_choice", "content": "Câu 44. Cho hàm số $f(x)=ax^3+bx^2+cx+d$ có đồ thị như hình vẽ. Khẳng định nào dưới đây là đúng?<br><img src='file/hsa26a-cau-44.png' class='mt-4 mb-4 w-full max-w-sm mx-auto rounded-lg border border-gray-200 shadow-sm'>", "options": ["A. $a>0,\\ b>0,\\ c<0,\\ d<0$.", "B. $a>0,\\ b<0,\\ c<0,\\ d<0$.", "C. $a<0,\\ b>0,\\ c>0,\\ d<0$.", "D. $a<0,\\ b>0,\\ c>0,\\ d>0$."], "correctAnswer": "A"},
        {"id": 4145, "type": "fill_blank", "content": "Câu 45. Để đồ thị hàm số $y=2x^3-3(m+2)x^2+18(m-1)x-8$ tiếp xúc với trục $Ox$ thì tổng các giá trị của tham số $m$ bằng bao nhiêu? (Nhập đáp án dưới dạng phân số tối giản a/b)", "correctAnswer": "386/27"},
        {"id": 4146, "type": "fill_blank", "content": "Câu 46. Trong không gian $Oxyz$, cho các điểm $P(2;2;4)$, $Q(8;10;2)$. Gọi $M,N$ là các điểm di động trên mặt phẳng $(Oxy)$ sao cho độ dài $MN=2$. Tổng $PM+QN$ đạt giá trị nhỏ nhất bằng bao nhiêu? (Nhập đáp án dưới dạng 2√17)", "correctAnswer": "2√17"},
        {"id": 4147, "type": "multiple_choice", "content": "Câu 47. Bảng dưới đây cho biết số giờ tự học Toán của các bạn lớp 12A trong 1 ngày:<br><table class='w-full text-center border-collapse my-3'><tr><th class='border px-2 py-1'>Thời gian (giờ)</th><th class='border px-2 py-1'>[0;1)</th><th class='border px-2 py-1'>[1;2)</th><th class='border px-2 py-1'>[2;3)</th><th class='border px-2 py-1'>[3;4)</th><th class='border px-2 py-1'>[4;5)</th></tr><tr><td class='border px-2 py-1'><b>Số học sinh</b></td><td class='border px-2 py-1'>1</td><td class='border px-2 py-1'>9</td><td class='border px-2 py-1'>10</td><td class='border px-2 py-1'>9</td><td class='border px-2 py-1'>1</td></tr></table>Khoảng tứ phân vị của mẫu số liệu trên bằng bao nhiêu? (Kết quả làm tròn đến chữ số thập phân thứ tư)", "options": ["A. $1,5556$.", "B. $1,3256$.", "C. $1,6554$.", "D. $1,7000$."], "correctAnswer": "A"},
        {"id": 4148, "type": "fill_blank", "content": "Câu 48. Cho hàm số $f(x)=\\log_2\\dfrac{x^2+x+2}{2x^2-x+1}$. Giá trị của $f(1)$ bằng bao nhiêu?", "correctAnswer": "1"},
        {"id": 4149, "type": "multiple_choice", "content": "Câu 49. Cho hàm số $f(x)=\\log_2\\dfrac{x^2+x+2}{2x^2-x+1}$. Giá trị của $f'(2)$ bằng bao nhiêu?", "options": ["A. $\\dfrac{3}{8\\ln 2}$.", "B. $-\\dfrac{2}{7\\ln 2}$.", "C. $-\\dfrac{1}{2\\ln 2}$.", "D. $-\\dfrac{3}{8\\ln 2}$."], "correctAnswer": "D"},
        {"id": 4150, "type": "multiple_choice", "content": "Câu 50. Cho hàm số $f(x)=\\log_2\\dfrac{x^2+x+2}{2x^2-x+1}$. Nếu $g(x)=2x^2-4x-2$, tổng các nghiệm của phương trình $f(x)=g(x)$ bằng bao nhiêu?", "options": ["A. $1$.", "B. $2$.", "C. $5-\\sqrt{2}$.", "D. $3$."], "correctAnswer": "B"},
    ],
    thpt_hl_0401: [
        {"id": 5101, "type": "multiple_choice", "content": "Phần I - Câu 1. Một số gene gây bệnh trong cơ thể người có thể được thay thế bằng các gene lành là nội dung của", "options": ["A. phương pháp gây đột biến.", "B. kĩ thuật chọc dò dịch ối.", "C. liệu pháp tế bào gốc.", "D. liệu pháp gene."], "correctAnswer": "D"},
        {"id": 5102, "type": "multiple_choice", "content": "Phần I - Câu 2. Cánh chim tương đồng với cơ quan nào sau đây?", "options": ["A. Vây cá chép.", "B. Cánh ong.", "C. Cánh bướm.", "D. Cánh dơi."], "correctAnswer": "D"},
        {"id": 5103, "type": "multiple_choice", "content": "Phần I - Câu 3. Hình 2 mô tả một quá trình sinh học diễn ra trong tế bào, biết rằng kí hiệu mạch [1] chính là mạch [3]. Có bao nhiêu nhận định sau đây sai?<br><img src='file/hl-cau-03.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>I. Chiều (a) $\\rightarrow$ (b) là 3' $\\rightarrow$ 5'; Chiều (d) $\\rightarrow$ (c) là 5' $\\rightarrow$ 3'.<br>II. Hình 2 mô tả sự tái bản DNA ở sinh vật nhân sơ.<br>III. Nếu mạch [3] có tỉ lệ (A+G)/(T+C) = 0,4 thì mạch [5] sẽ có tỉ lệ (A+G)/(T+C) = 2,5.<br>IV. Trình tự nucleotide trên mạch [6] bổ sung với trình tự nucleotide mạch [2].", "options": ["A. 1.", "B. 3.", "C. 2.", "D. 4."], "correctAnswer": "A"},
        {"id": 5104, "type": "multiple_choice", "content": "Phần I - Câu 4. Trong chọn, tạo giống vật nuôi, cây trồng, phương pháp lai hữu tính <b>không</b> có ưu điểm nào sau đây?", "options": ["A. Tạo ra nguồn biến dị tổ hợp phong phú.", "B. Đơn giản, dễ thực hiện.", "C. Chi phí rẻ, hiệu quả cao.", "D. Tạo ra đột biến theo hướng mong muốn."], "correctAnswer": "D"},
        {"id": 5105, "type": "multiple_choice", "content": "Phần I - Câu 5. Phép lai P: $\\dfrac{Ab}{aB} \\times \\dfrac{Ab}{aB}$ thu được $F_1$. Cho biết quá trình giảm phân bình thường và không xảy ra hoán vị gene. Theo lí thuyết, $F_1$ có tối đa bao nhiêu loại kiểu gene?", "options": ["A. 3.", "B. 8.", "C. 4.", "D. 1."], "correctAnswer": "A"},
        {"id": 5106, "type": "multiple_choice", "content": "Phần I - Câu 6. Trong hình bên, hình nào mô tả đúng trình tự các gene (X, Y, Z) nằm trên cặp nhiễm sắc thể tương đồng của tế bào sinh dưỡng bình thường?<br><img src='file/hl-cau-06.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'>", "options": ["A. (2).", "B. (3).", "C. (1).", "D. (4)."], "correctAnswer": "D"},
        {"id": 5107, "type": "multiple_choice", "content": "Phần I - Câu 7. Hãy sắp xếp mỗi ví dụ sau đây tương ứng với một đặc trưng di truyền quần thể.<br><table class='w-full max-w-xl mx-auto my-4 border-collapse'><tr><th class='border border-gray-300 px-3 py-2'>Ví dụ</th><th class='border border-gray-300 px-3 py-2'>Đặc trưng về</th></tr><tr><td class='border border-gray-300 px-3 py-2'>1. Khoảng 1 trong 2500 người gốc Đông Âu sinh ra bị bệnh xơ nang.</td><td class='border border-gray-300 px-3 py-2'>a. Tần số allele.</td></tr><tr><td class='border border-gray-300 px-3 py-2'>2. Tỉ lệ người mang allele hồng cầu hình liềm ở Đông Nam Á khoảng 10%</td><td class='border border-gray-300 px-3 py-2'>b. Tần số kiểu gene.</td></tr><tr><td class='border border-gray-300 px-3 py-2'>3. Tỉ lệ gene đột biến mới sinh gây ra chứng loạn sản sụn xấp xỉ $5\\times10^{-5}$.</td><td class='border border-gray-300 px-3 py-2'>c. Tần số kiểu hình</td></tr></table>", "options": ["A. 1c, 2a, 3b.", "B. 1c, 2b, 3a.", "C. 1a, 2b, 3c.", "D. 1a, 2c, 3b."], "correctAnswer": "B"},
        {"id": 5108, "type": "multiple_choice", "content": "Phần I - Câu 8. Một quần thể thực vật tự thụ phấn, xét 1 gene có 2 allele là H và h. Theo lí thuyết, quần thể có cấu trúc di truyền nào sau đây có tần số các kiểu gene không đổi qua các thế hệ?", "options": ["A. 50% HH: 50% Hh.", "B. 25% Hh: 75% hh.", "C. 100% hh.", "D. 100% Hh."], "correctAnswer": "C"},
        {"id": 5109, "type": "multiple_choice", "content": "Phần I - Câu 9. Ở một quần thể cà chua, xét một gen có hai alen (B, b), tần số alen b là 0,20. Theo lí thuyết, tần số alen B của quần thể này là", "options": ["A. 0,64.", "B. 0,80.", "C. 0,40.", "D. 0,04."], "correctAnswer": "B"},
        {"id": 5110, "type": "multiple_choice", "content": "Phần I - Câu 10. Ở người, tính trạng thuận tay phải là trội hoàn toàn so với tính trạng thuận tay trái. Một gia đình có bố, mẹ thuận tay phải sinh ra hai người con, trong đó có một người con trai thuận tay trái. Phả hệ nào sau đây phản ánh đúng sự di truyền tính trạng tay thuận ở gia đình này?<br>Ghi chú:<br><img src='file/hl-cau-10.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'>", "options": ["A. Phả hệ 1.", "B. Phả hệ 3.", "C. Phả hệ 4.", "D. Phả hệ 2."], "correctAnswer": "A"},
        {"id": 5111, "type": "multiple_choice", "content": "Phần I - Câu 11. Công nghệ DNA có nhiều ứng dụng trong y học để điều trị các bệnh di truyền ở người. Hiện nay, việc nào sau đây không được thực hiện vì vi phạm đạo đức sinh học?", "options": ["A. Chỉnh sửa hệ gene bằng hệ thống CRISPR-Cas9 trên mô phôi còn sống của người, điều trị bệnh di truyền ở người.", "B. Sản xuất hormone insulin để điều trị bệnh tiểu đường.", "C. Chẩn đoán một số bệnh di truyền cho thai nhi trước khi sinh.", "D. Phân tích biểu hiện gene để cung cấp thêm các thông tin, xác định thuốc đích điều trị bệnh ung thư hiệu quả hơn."], "correctAnswer": "A"},
        {"id": 5112, "type": "multiple_choice", "content": "Phần I - Câu 12. Bốn ống nghiệm được thiết lập như trong sơ đồ bên dưới và để dưới ánh sáng mặt trời đầy đủ. Sau 1 giờ, ống nghiệm nào chứa nhiều carbon dioxide ($CO_2$) hoà tan nhất?<br><img src='file/hl-cau-12.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'>", "options": ["A. Ống B.", "B. Ống A.", "C. Ống D.", "D. Ống C."], "correctAnswer": "B"},
        {"id": 5113, "type": "multiple_choice", "content": "Phần I - Câu 13. Phả hệ bên ghi lại sự di truyền một bệnh ở người. Biết bệnh do 1 trong 2 allele của 1 gene quy định, không phát sinh đột biến mới. Gene gây bệnh là gene<br><img src='file/hl-cau-13.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'>", "options": ["A. trội nằm trên NST thường.", "B. nằm trong tế bào chất.", "C. trội nằm trên NST giới tính X.", "D. lặn nằm trên NST thường."], "correctAnswer": "D"},
        {"id": 5114, "type": "multiple_choice", "content": "Phần I - Câu 14. Ở ruồi giấm, allele A quy định thân xám trội hoàn toàn so với allele a quy định thân đen; allele B quy định cánh dài trội hoàn toàn so với allele b quy định cánh cụt. Kiểu gene nào sau đây quy định kiểu hình thân xám, cánh cụt?", "options": ["A. $\\dfrac{ab}{ab}$.", "B. $\\dfrac{AB}{AB}$.", "C. $\\dfrac{aB}{aB}$.", "D. $\\dfrac{Ab}{Ab}$."], "correctAnswer": "D"},
        {"id": 5115, "type": "multiple_choice", "content": "Phần I - Câu 15. Hình 1 thể hiện một cơ chế di truyền ở cấp phân tử. Tên gọi cơ chế di truyền và chú thích X lần lượt là:<br><img src='file/hl-cau-15.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'>", "options": ["A. dịch mã và liên kết peptide.", "B. tái bản DNA và các nucleotide.", "C. dịch mã và các amino acid.", "D. phiên mã và các nucleotide."], "correctAnswer": "C"},
        {"id": 5116, "type": "multiple_choice", "content": "Phần I - Câu 16. Bằng chứng nào sau đây được xem là bằng chứng tiến hóa trực tiếp?", "options": ["A. Chi trước của mèo và cánh của dơi có các xương phân bố theo thứ tự tương tự nhau.", "B. Dấu tích của thực vật sống ở các thời đại trước đã được tìm thấy trong các lớp than đá ở Quảng Ninh.", "C. Tất cả sinh vật từ đơn bào đến đa bào đều được cấu tạo từ tế bào.", "D. Các amino acid trong chuỗi $\\beta$-hemoglobin của người và tinh tinh giống nhau."], "correctAnswer": "B"},
        {"id": 5117, "type": "multiple_choice", "content": "Phần I - Câu 17. Trong các tế bào sinh dưỡng của người mắc hội chứng Klinfelter có số lượng NST là:", "options": ["A. 46.", "B. 45.", "C. 44.", "D. 47."], "correctAnswer": "D"},
        {"id": 5118, "type": "multiple_choice", "content": "Phần I - Câu 18. Ở thực vật, pha tối của quá trình quang hợp diễn ra ở", "options": ["A. màng ngoài lục lạp.", "B. nhân tế bào.", "C. chất nền lục lạp.", "D. màng thylakoid."], "correctAnswer": "C"},
        {"id": 5119, "type": "true_false", "content": "Phần II - Câu 1. Dựa trên cơ sở các thí nghiệm về di truyền của Morgan, một nhóm sinh viên đã thực hiện các phép lai trên ruồi giấm và thu được kết quả trong bảng dưới đây:<br><table class='w-full max-w-xl mx-auto my-4 border-collapse text-center'><tr><th class='border border-gray-300 px-3 py-2' rowspan='2'>Phép lai</th><th class='border border-gray-300 px-3 py-2' rowspan='2'>Kiểu hình mẹ</th><th class='border border-gray-300 px-3 py-2' rowspan='2'>Kiểu hình bố</th><th class='border border-gray-300 px-3 py-2' colspan='3'>Tỉ lệ biểu hiện kiểu hình mắt trắng (%)</th></tr><tr><th class='border border-gray-300 px-3 py-2'>Trong tổng số đời con</th><th class='border border-gray-300 px-3 py-2'>Con đực/Tổng số con đực</th><th class='border border-gray-300 px-3 py-2'>Con cái/Tổng số con cái</th></tr><tr><td class='border border-gray-300 px-3 py-2'><b>1</b></td><td class='border border-gray-300 px-3 py-2'>Mắt đỏ</td><td class='border border-gray-300 px-3 py-2'>Mắt trắng</td><td class='border border-gray-300 px-3 py-2'>0</td><td class='border border-gray-300 px-3 py-2'>0</td><td class='border border-gray-300 px-3 py-2'>0</td></tr><tr><td class='border border-gray-300 px-3 py-2'><b>2</b></td><td class='border border-gray-300 px-3 py-2'>Mắt trắng</td><td class='border border-gray-300 px-3 py-2'>Mắt đỏ</td><td class='border border-gray-300 px-3 py-2'>50</td><td class='border border-gray-300 px-3 py-2'>100</td><td class='border border-gray-300 px-3 py-2'>0</td></tr><tr><td class='border border-gray-300 px-3 py-2'><b>3</b></td><td class='border border-gray-300 px-3 py-2'>Mắt đỏ</td><td class='border border-gray-300 px-3 py-2'>Mắt đỏ</td><td class='border border-gray-300 px-3 py-2'>25</td><td class='border border-gray-300 px-3 py-2'>50</td><td class='border border-gray-300 px-3 py-2'>0</td></tr><tr><td class='border border-gray-300 px-3 py-2'><b>4</b></td><td class='border border-gray-300 px-3 py-2'>Mắt trắng</td><td class='border border-gray-300 px-3 py-2'>Mắt trắng</td><td class='border border-gray-300 px-3 py-2'>100</td><td class='border border-gray-300 px-3 py-2'>100</td><td class='border border-gray-300 px-3 py-2'>100</td></tr></table>Biết rằng tính trạng màu mắt do một gene có 2 allele trội lặn hoàn toàn quy định.", "options": [], "propositions": ["a) Kết quả các phép lai phủ nhận kiểu hình màu mắt được quy định bởi một gene nằm trong ti thể.", "b) Phép lai 3 và phép lai 4 là phép lai thuận và phép lai nghịch.", "c) Phép lai 1, ruồi mẹ có kiểu gene dị hợp tử.", "d) Nếu phép lai giữa ruồi mẹ có kiểu hình mắt đỏ và ruồi bố có kiểu hình mắt trắng thì đời con không thể xuất hiện kiểu hình mắt trắng."], "correctAnswer": {"0": "true", "1": "false", "2": "false", "3": "false"}},
        {"id": 5120, "type": "true_false", "content": "Phần II - Câu 2. Nghiên cứu enzyme E ở hai loài trong cùng một chi, người ta xác định được hai biến thể enzyme $E_1$ và $E_2$, chúng cùng xúc tác cho một phản ứng trong tế bào. Hai biến thể này không chỉ có cùng số lượng amino acid trong chuỗi polypeptide mà trình tự các amino acid cũng giống nhau ở hầu hết các đoạn, ngoại trừ một đoạn kí hiệu là $S_1$ ở biến thể $E_1$ và $S_2$ ở biến thể $E_2$. Trình tự amino acid và trình tự nucleotide của các biến thể như sau:<br>Đoạn DNA ở mạch khuôn của $E_1$: 3'-CAG- GTA- TAA- GTT- TTT- GGA- AGT- CGA- 5'.<br>Đoạn $S_1$ của biến thể $E_1$: Val - His - Ile - Gln - Lys - Pro - Ser - Ala.<br>Đoạn $S_2$ của biến thể $E_2$: Val - Leu - Ile - Gln - Asn - Pro - Ser - Ala.<br>Biết gene mã hóa biến thể $E_2$ được hình thành từ gene mã hóa biến thể $E_1$ do xuất hiện hai đột biến điểm. Một số loại amino acid và các codon tương ứng có thể có trên phân tử mRNA thể hiện ở bảng sau:<br><table class='w-full max-w-xl mx-auto my-4 border-collapse text-center'><tr><th class='border border-gray-300 px-3 py-2'>Amino acid</th><th class='border border-gray-300 px-3 py-2'>Các codon tương ứng</th><th class='border border-gray-300 px-3 py-2'>Amino acid</th><th class='border border-gray-300 px-3 py-2'>Các codon tương ứng</th></tr><tr><td class='border border-gray-300 px-3 py-2'>Ala</td><td class='border border-gray-300 px-3 py-2'>5'-GCU, GCC, GCA, GCG-3'</td><td class='border border-gray-300 px-3 py-2'>Lys</td><td class='border border-gray-300 px-3 py-2'>5'-AAA, AAG-3'</td></tr><tr><td class='border border-gray-300 px-3 py-2'>Asn</td><td class='border border-gray-300 px-3 py-2'>5'-AAU, AAC-3'</td><td class='border border-gray-300 px-3 py-2'>Pro</td><td class='border border-gray-300 px-3 py-2'>5'-CCU, CCC, CCA, CCG-3'</td></tr><tr><td class='border border-gray-300 px-3 py-2'>His</td><td class='border border-gray-300 px-3 py-2'>5'-CAU, CAC-3'</td><td class='border border-gray-300 px-3 py-2'>Val</td><td class='border border-gray-300 px-3 py-2'>5'-GUU, GUC, GUA, GUG-3'</td></tr><tr><td class='border border-gray-300 px-3 py-2'>Ile</td><td class='border border-gray-300 px-3 py-2'>5'-AUU, AUC, AUA-3'</td><td class='border border-gray-300 px-3 py-2'>Gln</td><td class='border border-gray-300 px-3 py-2'>5'-CAA, CAG-3'</td></tr><tr><td class='border border-gray-300 px-3 py-2'>Leu</td><td class='border border-gray-300 px-3 py-2'>5'-UUA, UUG, CUU-3'</td><td class='border border-gray-300 px-3 py-2'>Ser</td><td class='border border-gray-300 px-3 py-2'>5'-UCU, UCC, UCA-3'</td></tr></table>", "options": [], "propositions": ["a) Trong cùng điều kiện phản ứng, người ta nhận thấy hiệu quả xúc tác của biến thể $E_2$ thấp hơn $E_1$, chứng tỏ đột biến này đã làm thay đổi cấu trúc, chức năng của protein nên hiệu quả xúc tác phản ứng của $E_2$ kém hơn.", "b) Nếu thực hiện giải xoắn và tách hoàn toàn 2 mạch của đoạn gene mã hóa $S_1$ và $S_2$, sau đó trộn lẫn và cho hạ nhiệt độ để các mạch đơn liên kết bổ sung trở lại, số loại phân tử DNA kép tối đa có thể tạo ra là 4 loại.", "c) Đoạn gene mã hóa $S_1$ đã xảy ra đột biến thay thế cặp nucleotide T - A bằng cặp A - T ở hai vị trí để tạo ra $S_2$.", "d) Tỉ lệ A/G của đoạn gene mã hóa $S_1$ là 5/3."], "correctAnswer": {"0": "true", "1": "true", "2": "false", "3": "true"}},
        {"id": 5121, "type": "true_false", "content": "Phần II - Câu 3. Hình bên mô tả cấu trúc tim và hệ dẫn truyền tim ở người với các thành phần được kí hiệu từ (1) đến (5).<br><img src='file/hl-p2-cau-03.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'>", "options": [], "propositions": ["a) Người bị hẹp van động mạch chủ có tần số phát nhịp của nút xoang nhĩ giảm so với bình thường.", "b) Một bệnh nhân bị bệnh tim được lắp máy trợ tim có chức năng phát xung điện cho tim, máy trợ tim này có chức năng tương tự cấu trúc (3).", "c) Khi tâm thất co, mỏm tim co trước do xung thần kinh được truyền đến mỏm tim trước.", "d) Các kí hiệu (1), (2), (3) lần lượt là nút xoang nhĩ, mạng Purkinje, nút nhĩ thất."], "correctAnswer": {"0": "false", "1": "false", "2": "true", "3": "false"}},
        {"id": 5122, "type": "true_false", "content": "Phần II - Câu 4. Ở một loài thực vật giao phối ngẫu nhiên, xét một gene có 2 allele: allele A quy định hoa đỏ trội hoàn toàn so với allele a quy định hoa trắng. Giả sử có 4 quần thể của loài trên được kí hiệu từ I, II, III, IV có số lượng cá thể thuộc mỗi loại kiểu gene như hình dưới.<br><img src='file/hl-p2-cau-04.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'>", "options": [], "propositions": ["a) Quần thể II là quần thể đang ở trạng thái cân bằng.", "b) Nếu cho các cây hoa đỏ ở quần thể I giao phối ngẫu nhiên với các cây hoa đỏ ở quần thể IV thì đời con phân li tỉ lệ kiểu hình 23 hoa đỏ: 1 hoa trắng.", "c) Tần số allele a giảm dần theo thứ tự quần thể II &gt; I &gt; IV &gt; III.", "d) Nếu những cây có kiểu gene AA trong loài không ra hoa nên không tham gia sinh sản thì khi cho quần thể II giao phối ngẫu nhiên với quần thể III thì ở đời con tỉ lệ hoa đỏ là 9/21."], "correctAnswer": {"0": "false", "1": "true", "2": "true", "3": "false"}},
        {"id": 5123, "type": "fill_blank", "content": "Phần III - Câu 1. Ở người, sự hình thành nhóm máu ABO do hoạt động phối hợp của 2 gene H và I, được thể hiện trong sơ đồ sau đây:<br><img src='file/hl-p3-cau-01.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Allele lặn h và allele lặn $I^O$ đều không tổng hợp được enzyme tương ứng. Gene H và gene I nằm trên hai NST khác nhau. Khi trên bề mặt hồng cầu có cả kháng nguyên A và kháng nguyên B thì biểu hiện nhóm máu AB, khi không có cả hai loại kháng nguyên thì biểu hiện nhóm máu O. Theo lý thuyết, có tối đa bao nhiêu loại kiểu gene quy định nhóm máu O?", "correctAnswer": "8"},
        {"id": 5124, "type": "fill_blank", "content": "Phần III - Câu 2. Ở một quần thể thực vật giao phấn ngẫu nhiên, allele quy định thân cao trội hoàn toàn so với allele quy định thân thấp. Ở thế hệ xuất phát (P), số cây thân thấp chiếm tỉ lệ 10%. Ở $F_1$, số cây thân thấp chiếm tỉ lệ 9%. Biết rằng quần thể không chịu tác động của các nhân tố tiến hóa. Theo lí thuyết, trong tổng số cây thân cao ở P, số cây không mang allele lặn chiếm tỉ lệ bao nhiêu? (Hãy thể hiện kết quả làm tròn sau dấu phẩy 2 chữ số)", "correctAnswer": "0,56"},
        {"id": 5125, "type": "fill_blank", "content": "Phần III - Câu 3. Để xác định quan hệ họ hàng giữa loài người và một số loài linh trưởng, các nhà khoa học đã phân tích một đoạn trình tự nucleotide trên mạch khuôn của một gene mã hoá cấu trúc nhóm enzyme dehydrogenase như trong bảng sau.<br><table class='w-full max-w-xl mx-auto my-4 border-collapse text-center'><tr><th class='border border-gray-300 px-3 py-2'>Loài sinh vật</th><th class='border border-gray-300 px-3 py-2'>Trình tự các nucleotide</th></tr><tr><td class='border border-gray-300 px-3 py-2'>(1) Người</td><td class='border border-gray-300 px-3 py-2'>CAG - TGT - TGG - GTT - TGT - TGG</td></tr><tr><td class='border border-gray-300 px-3 py-2'>(2) Gorilla</td><td class='border border-gray-300 px-3 py-2'>CTG - TGT - TGG - GTT - TGT - TAT</td></tr><tr><td class='border border-gray-300 px-3 py-2'>(3) Đười ươi</td><td class='border border-gray-300 px-3 py-2'>TGT - TGT - TGG - GTC - TGT - GAT</td></tr><tr><td class='border border-gray-300 px-3 py-2'>(4) Tinh tinh</td><td class='border border-gray-300 px-3 py-2'>CGT - TGT - TGG - GTT - TGT - TGG</td></tr></table>Xác định thứ tự các loài (gồm 4 số) thể hiện sự giảm dần mức độ gần gũi về nguồn gốc giữa người với một số loài thuộc bộ Linh trưởng?", "correctAnswer": "1423"},
        {"id": 5126, "type": "fill_blank", "content": "Phần III - Câu 4. Ở vi khuẩn <i>E. coli</i> kiểu dại, sự biểu hiện của gene lacZ (mã hóa $\\beta$-galactosidase), gene lacY (mã hóa permease) thuộc operon Lac phụ thuộc vào sự có mặt của lactose trong môi trường nuôi cấy. Bằng kỹ thuật gây đột biến nhân tạo, người ta đã tạo ra được các chủng vi khuẩn khác nhau và được nuôi cấy trong hai môi trường: không có lactose và có lactose. Sự biểu hiện gene của các chủng vi khuẩn được thể hiện ở bảng bên. Biết dấu (+) gene biểu hiện, dấu (-) gene không biểu hiện.<br><table class='w-full max-w-xl mx-auto my-4 border-collapse text-center'><tr><th class='border border-gray-300 px-3 py-2' rowspan='2'>Chủng vi khuẩn</th><th class='border border-gray-300 px-3 py-2' colspan='2'>Môi trường không có lactose</th><th class='border border-gray-300 px-3 py-2' colspan='2'>Môi trường có lactose</th></tr><tr><th class='border border-gray-300 px-3 py-2'>$\\beta$-galactosidase</th><th class='border border-gray-300 px-3 py-2'>Permase</th><th class='border border-gray-300 px-3 py-2'>$\\beta$-galactosidase</th><th class='border border-gray-300 px-3 py-2'>Permase</th></tr><tr><td class='border border-gray-300 px-3 py-2'>A</td><td class='border border-gray-300 px-3 py-2'>-</td><td class='border border-gray-300 px-3 py-2'>-</td><td class='border border-gray-300 px-3 py-2'>+</td><td class='border border-gray-300 px-3 py-2'>+</td></tr><tr><td class='border border-gray-300 px-3 py-2'>B</td><td class='border border-gray-300 px-3 py-2'>-</td><td class='border border-gray-300 px-3 py-2'>-</td><td class='border border-gray-300 px-3 py-2'>-</td><td class='border border-gray-300 px-3 py-2'>+</td></tr><tr><td class='border border-gray-300 px-3 py-2'>C</td><td class='border border-gray-300 px-3 py-2'>-</td><td class='border border-gray-300 px-3 py-2'>-</td><td class='border border-gray-300 px-3 py-2'>-</td><td class='border border-gray-300 px-3 py-2'>-</td></tr><tr><td class='border border-gray-300 px-3 py-2'>D</td><td class='border border-gray-300 px-3 py-2'>+</td><td class='border border-gray-300 px-3 py-2'>+</td><td class='border border-gray-300 px-3 py-2'>+</td><td class='border border-gray-300 px-3 py-2'>+</td></tr></table><br>Dựa vào kết quả, có bao nhiêu phát biểu sau đây đúng?<br>I. Chủng A là chủng vi khuẩn <i>E. coli</i> kiểu dại (chủng bình thường).<br>II. Chủng <i>E. coli</i> kiểu dại bị đột biến ở gene Lac Y tạo ra chủng B.<br>III. Chủng C tạo ra do đột biến ở vùng promoter hoặc đột biến ở cả gene lacZ và gene lacY của chủng <i>E. coli</i> kiểu dại.<br>IV. Chủng D tạo ra do đột biến gene điều hòa hoặc đột biến vùng operator ở chủng <i>E. coli</i> kiểu dại.", "correctAnswer": "3"},
        {"id": 5127, "type": "fill_blank", "content": "Phần III - Câu 5. Ở một loài ruồi, các gene 1, 2, 3, 4 nằm trên cùng một vai của NST số 2 nhưng chưa biết thứ tự, trong đó gene 2 gần tâm động hơn gene 4. Người ta đã phát hiện ra ba dòng đột biến mất các đoạn khác nhau: dòng A mất các gene 1, 3, dòng B mất các gene 3, 4, dòng C mất các gene 1, 2, 3. Hãy viết thứ tự đúng của các gene trên theo hướng từ tâm động đến đầu mút.", "correctAnswer": "2134"},
        {"id": 5128, "type": "fill_blank", "content": "Phần III - Câu 6. Ở người, gene quy định dạng tóc nằm trên nhiễm sắc thể thường có 2 allele, allele A quy định tóc quăn trội hoàn toàn so với allele a quy định tóc thẳng. Bệnh mù màu đỏ - xanh lục do allele lặn b nằm trên vùng không tương đồng của nhiễm sắc thể giới tính X quy định, allele trội B quy định mắt nhìn màu bình thường. Cho sơ đồ phả hệ như hình bên:<br><img src='file/hl-p3-cau-06.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Biết rằng không phát sinh các đột biến mới ở tất cả các cá thể trong phả hệ. Cặp vợ chồng (10) - (11) trong phả hệ này sinh con, xác suất đứa con đầu lòng có tóc quăn và không bị mù màu là bao nhiêu? (Hãy thể hiện kết quả làm tròn sau dấu phẩy 2 chữ số)", "correctAnswer": "0,78"},
    ],
    thpt_hn_sinh_2205: [
        {"id": 5201, "type": "multiple_choice", "content": "Phần I - Câu 1. Trong quá trình hình thành các loài lúa mì, loài <i>Triticum turgidum</i> được hình thành từ loài <i>Triticum urartu</i> ($2n = 14$) và loài <i>Aegilops speltoides</i> ($2n = 14$) nhờ lai xa và đa bội hóa. Trong tế bào sinh dưỡng của loài <i>Triticum turgidum</i> có bao nhiêu nhiễm sắc thể?", "options": ["A. 42.", "B. 28.", "C. 21.", "D. 14."], "correctAnswer": "B"},
        {"id": 5202, "type": "multiple_choice", "content": "Phần I - Câu 2. Đặc trưng nào sau đây là một trong những đặc trưng cơ bản của quần xã sinh vật?", "options": ["A. Tỉ lệ giới tính.", "B. Mật độ cá thể.", "C. Nhóm tuổi.", "D. Thành phần loài."], "correctAnswer": "D"},
        {"id": 5203, "type": "multiple_choice", "content": "Phần I - Câu 3. Theo lí thuyết, trong quá trình giảm phân, tại kì nào sau đây bộ nhiễm sắc thể của tế bào chỉ chứa các nhiễm sắc thể đơn?", "options": ["A. Kì sau giảm phân I.", "B. Kì cuối giảm phân I.", "C. Kì cuối giảm phân II.", "D. Kì đầu giảm phân II."], "correctAnswer": "C"},
        {"id": 5204, "type": "multiple_choice", "content": "Phần I - Câu 4. Hình bên mô tả một giai đoạn trong công nghệ gene. Quan sát hình và cho biết nhận định nào sau đây chưa chính xác?<br><img src='file/shn-cau-04.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'>", "options": ["A. Quá trình (T) cần sử dụng enzyme restrictase.", "B. Quá trình (T) cần sử dụng enzyme ligase.", "C. (B) là DNA tái tổ hợp.", "D. (A) là thể truyền."], "correctAnswer": "D"},
        {"id": 5205, "type": "multiple_choice", "content": "Phần I - Câu 5. Theo ghi chép nghiên cứu của một sinh viên, quần thể cá tra trong một ao nuôi có 15 - 20 con/m². Số liệu này thể hiện đặc trưng nào của quần thể?", "options": ["A. Kiểu phân bố.", "B. Kích thước quần thể.", "C. Tỉ lệ giới tính.", "D. Mật độ cá thể."], "correctAnswer": "D"},
        {"id": 5206, "type": "multiple_choice", "content": "Phần I - Câu 6. Nhân tố tiến hóa nào sau đây làm xuất hiện các allele mới hoặc biến đổi allele này thành allele khác, từ đó làm thay đổi tần số allele của quần thể?", "options": ["A. Đột biến.", "B. Phiêu bạt di truyền.", "C. Chọn lọc tự nhiên.", "D. Giao phối không ngẫu nhiên."], "correctAnswer": "A"},
        {"id": 5207, "type": "multiple_choice", "content": "Phần I - Câu 7. Trong tế bào chủ, quá trình nào sau đây giúp HIV tổng hợp DNA dựa trên mạch khuôn là RNA hệ gene virus?", "options": ["A. Phiên mã.", "B. Phiên mã ngược.", "C. Dịch mã.", "D. Tái bản DNA."], "correctAnswer": "B"},
        {"id": 5208, "type": "multiple_choice", "content": "Phần I - Câu 8. Sinh vật nào sau đây thuộc nhóm sinh vật đẳng nhiệt (hằng nhiệt)?", "options": ["A. Cá hồi.", "B. Chuột.", "C. Cây ngô.", "D. Rùa."], "correctAnswer": "B"},
        {"id": 5209, "type": "multiple_choice", "content": "Phần I - Câu 9. Trong lịch sử tiến hóa, loài người (<i>Homo sapiens</i>) xuất hiện vào giai đoạn nào sau đây?", "options": ["A. Kì Phấn trắng, đại Trung sinh.", "B. Kì Tam điệp, đại Trung sinh.", "C. Kì Đệ tứ, đại Tân sinh.", "D. Kì Đệ tam, đại Tân sinh."], "correctAnswer": "C"},
        {"id": 5210, "type": "multiple_choice", "content": "Phần I - Câu 10. Trên vòm lá của một cây nhãn, dây tơ hồng đang sinh trưởng lan rộng dần che phủ tán cây nhãn nhờ hút chất dinh dưỡng từ cây nhãn. Mối quan hệ sinh thái giữa cây tơ hồng và cây nhãn được gọi là quan hệ gì?", "options": ["A. Kí sinh.", "B. Cộng sinh.", "C. Hợp tác.", "D. Cạnh tranh."], "correctAnswer": "A"},
        {"id": 5211, "type": "multiple_choice", "content": "Phần I - Câu 11. Sơ đồ ở hình bên mô tả sự biến động số lượng cá thể của quần thể thỏ và quần thể linh miêu. Đây là ví dụ minh họa cho kiểu biến động số lượng cá thể nào sau đây?<br><img src='file/shn-cau-11.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'>", "options": ["A. Biến động theo chu kì nhiều năm.", "B. Biến động theo chu kì mùa.", "C. Biến động không theo chu kì.", "D. Biến động theo chu kì tuần trăng."], "correctAnswer": "A"},
        {"id": 5212, "type": "multiple_choice", "content": "Phần I - Câu 12. Ở Đảo cò Chi Lăng Nam có khoảng 18000 con cò (cò trắng, cò nhạn và 1 số loài cò khác) chung sống với hơn 8000 con vạc và nhiều loài sinh vật khác. Nhân tố nào sau đây tác động lên quần thể cò trắng không phụ thuộc mật độ cá thể cò?", "options": ["A. Thực vật.", "B. Quần thể vạc.", "C. Đất đá trên đảo.", "D. Con người."], "correctAnswer": "C"},
        {"id": 5213, "type": "multiple_choice", "content": "Phần I - Câu 13. Ở cây mía, chu trình C3 tạo ra G3P, từ đó hình thành glucose diễn ra tại bào quan nào sau đây?", "options": ["A. Lục lạp của tế bào mô xốp.", "B. Lục lạp của tế bào mô giậu.", "C. Không bào của tế bào bao bó mạch.", "D. Lục lạp của tế bào bao bó mạch."], "correctAnswer": "D"},
        {"id": 5214, "type": "multiple_choice", "content": "Phần I - Câu 14. Khi nói về cơ chế phát sinh đột biến gene, phát biểu nào sau đây chưa chính xác?", "options": ["A. Tia UV có thể làm hai T trên cùng một mạch liên kết với nhau, thường dẫn đến đột biến thêm hoặc mất một cặp nucleotide.", "B. Chất độc màu cam (acridine orange) và dioxin có thể chèn vào DNA gây nên đột biến thêm hoặc mất một cặp nucleotide.", "C. Trong tái bản DNA, khi một nucleotide không được sử dụng làm khuôn, mạch mới được tổng hợp sẽ bị mất một nucleotide.", "D. Chất 5-bromouracil có thể bắt cặp với T dẫn đến đột biến thay thế cặp A - T bằng cặp G - C."], "correctAnswer": "D"},
        {"id": 5215, "type": "multiple_choice", "content": "Phần I - Câu 15. Ở thực vật trên cạn, loại tế bào nào sau đây chuyên hóa với chức năng hấp thụ nước và ion khoáng từ đất?", "options": ["A. Tế bào mạch gỗ.", "B. Tế bào lông hút.", "C. Tế bào mạch rây.", "D. Tế bào nội bì."], "correctAnswer": "B"},
        {"id": 5216, "type": "multiple_choice", "content": "Phần I - Câu 16. Bảng sau thể hiện số lượng loài và độ phong phú của các loài trong bốn quần xã sinh vật (Q1, Q2, Q3, Q4). Quần xã sinh vật nào có độ đa dạng cao nhất?<br><i>Độ phong phú của các loài:</i><br><table class='w-full max-w-xl mx-auto my-4 border-collapse text-center'><tr><th class='border border-gray-300 px-3 py-2'>Quần xã sinh vật</th><th class='border border-gray-300 px-3 py-2'>Loài 1</th><th class='border border-gray-300 px-3 py-2'>Loài 2</th><th class='border border-gray-300 px-3 py-2'>Loài 3</th><th class='border border-gray-300 px-3 py-2'>Loài 4</th><th class='border border-gray-300 px-3 py-2'>Loài 5</th></tr><tr><td class='border border-gray-300 px-3 py-2'>Q1</td><td class='border border-gray-300 px-3 py-2'>20%</td><td class='border border-gray-300 px-3 py-2'>10%</td><td class='border border-gray-300 px-3 py-2'>30%</td><td class='border border-gray-300 px-3 py-2'>40%</td><td class='border border-gray-300 px-3 py-2'></td></tr><tr><td class='border border-gray-300 px-3 py-2'>Q2</td><td class='border border-gray-300 px-3 py-2'>25%</td><td class='border border-gray-300 px-3 py-2'>25%</td><td class='border border-gray-300 px-3 py-2'>25%</td><td class='border border-gray-300 px-3 py-2'>25%</td><td class='border border-gray-300 px-3 py-2'></td></tr><tr><td class='border border-gray-300 px-3 py-2'>Q3</td><td class='border border-gray-300 px-3 py-2'>20%</td><td class='border border-gray-300 px-3 py-2'>20%</td><td class='border border-gray-300 px-3 py-2'>20%</td><td class='border border-gray-300 px-3 py-2'>20%</td><td class='border border-gray-300 px-3 py-2'>20%</td></tr><tr><td class='border border-gray-300 px-3 py-2'>Q4</td><td class='border border-gray-300 px-3 py-2'>5%</td><td class='border border-gray-300 px-3 py-2'>3%</td><td class='border border-gray-300 px-3 py-2'>80%</td><td class='border border-gray-300 px-3 py-2'>10%</td><td class='border border-gray-300 px-3 py-2'>2%</td></tr></table>", "options": ["A. Quần xã sinh vật Q2.", "B. Quần xã sinh vật Q1.", "C. Quần xã sinh vật Q4.", "D. Quần xã sinh vật Q3."], "correctAnswer": "D"},
        {"id": 5217, "type": "multiple_choice", "content": "Phần I - Câu 17. Ở người, chứng loạn sản sụn Leri Weill (LWD) do một allele đột biến của gene SHOX gây nên. Gene này gồm 2 allele, trội - lặn hoàn toàn, nằm trong vùng PAR 1 của nhiễm sắc thể (NST) X và Y. Người mắc LWD thường có tầm vóc thấp do biến dạng xương chân; xương tay cũng có thể bị biến dạng.<br><br>Sơ đồ phả hệ dưới đây mô tả sự di truyền của LWD trong một gia đình. Qua phân tích, người ta thấy rằng trong quá trình giảm phân hình thành giao tử ở người II.3 đã xảy ra hiện tượng trao đổi đoạn NST nhưng không ảnh hưởng đến gene SRY. Hiện tượng này không xảy ra đối với những người khác trong phả hệ và không xuất hiện các đột biến khác.<br><img src='file/shn-cau-17.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Nhận định nào sau đây chưa chính xác về sự di truyền của LWD trong gia đình này?", "options": ["A. Có thể xác định chính xác kiểu gene của 17 người trong phả hệ.", "B. Gene SHOX nằm trên vùng PAR 1 nên di truyền tương tự gene nằm trên NST thường, vùng NST này có thể bắt cặp và trao đổi chéo trong giảm phân.", "C. Người III.5 và người III.6 đã nhận được NST chuyển đoạn từ bố.", "D. Allele SHOX gây ra LWD là allele lặn nằm trên vùng tương đồng của NST X và NST Y."], "correctAnswer": "D"},
        {"id": 5218, "type": "multiple_choice", "content": "Phần I - Câu 18. Aluminum (Al) là nguyên tố khoáng không thiết yếu và thường cần một lượng rất nhỏ cho sinh trưởng của cây. Khi được hấp thụ nhiều, ion $Al^{3+}$ có thể làm rễ tổn thương, ức chế các quá trình sinh trưởng, phát triển và làm giảm năng suất cây trồng. Thực vật có thể chống chịu aluminum thông qua sự bài tiết các acid hữu cơ (như malic acid) ở rễ. Malic acid liên kết với ion $Al^{3+}$ tự do làm giảm nồng độ ion này trong dung dịch đất.<br><br>Trong một thí nghiệm, hai dòng lúa mì (X và Y) 2 tuần tuổi được trồng trong các bình chứa dung dịch dinh dưỡng có bổ sung 50 mM $AlCl_3$.<br><br>Đường X và Y thể hiện sự tiết malic acid ra bình nuôi trồng của 2 dòng lúa mì thí nghiệm (Hình bên). Nhận định nào dưới đây là đúng?<br><img src='file/shn-cau-18.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'>", "options": ["A. pH của đất không ảnh hưởng tới mức độ hấp thụ $Al^{3+}$ của cây.", "B. Dòng X có tốc độ bài tiết malic acid cao gấp đôi dòng Y.", "C. Dòng X có khả năng chống chịu độc tính của $Al^{3+}$ tốt hơn dòng Y.", "D. Dòng X tăng cường quang hợp tạo malic acid để tiết ra bình dung dịch dinh dưỡng."], "correctAnswer": "C"},
        {"id": 5219, "type": "true_false", "content": "Phần II - Câu 1. Hình bên mô tả hiện tượng trao đổi chéo xảy ra giữa 2 chromatid trong một cặp nhiễm sắc thể kép tương đồng ở một loài côn trùng lưỡng bội; 2 chromatid còn lại của cặp nhiễm sắc thể này không xảy ra trao đổi chéo. Trong đó (A; a), (B; b) và (D; d) là các locus gene khác nhau.<br><img src='file/shn-p2-cau-01.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'>", "options": [], "propositions": ["a) Hai chromatid đang xảy ra trao đổi chéo trong hình là 2 chromatid khác nguồn.", "b) Trong phép lai: $\\frac{ABD}{abd} \\times \\frac{ABD}{abd}$ (P), hoán vị gene chỉ xảy ra giữa A và a với tần số bằng 20% ở cả quá trình phát sinh giao tử đực và phát sinh giao tử cái, thu được F1 có số cá thể mang kiểu gene đồng hợp trội về cả 3 cặp gene chiếm tỉ lệ 16%.", "c) Hiện tượng này thường diễn ra ở kì đầu giảm phân II.", "d) Hai chromatid này đã xảy ra trao đổi chéo đồng thời tại 2 điểm."], "correctAnswer": {"0": "true", "1": "true", "2": "false", "3": "true"}},
        {"id": 5220, "type": "true_false", "content": "Phần II - Câu 2. Trên một số loài cây keo thuộc chi <i>Acacia</i> ở châu Mỹ Latinh, lá kèm được biến đổi thành các gai rỗng phình to, mọc thành từng cặp. Những gai này là nơi sinh sống duy nhất của loài kiến có nọc độc thuộc chi <i>Pseudomyrmex</i> có tác dụng ngăn chặn động vật ăn cỏ. Ở đầu lá chét của cây có những cấu trúc độc đáo, giàu protein (thể Beltian), là nguồn thức ăn chính cho kiến (thể Beltian không xuất hiện ở các loài <i>Acacia</i> không có kiến sinh sống). Cây còn tiết ra mật từ các tuyến gần gốc lá làm thức ăn cho kiến. Đàn kiến thường tấn công và ăn thịt những côn trùng ăn thực vật đậu trên cây keo; chúng cũng cắt bỏ các cành xâm lấn từ cây loài khác giúp keo lấy được ánh sáng. Khi một đàn kiến được tách ra khỏi cây trong một thí nghiệm, cây keo không thể cạnh tranh ánh sáng thành công. Thức ăn thừa và chất thải của kiến cũng cung cấp cho cây keo một nguồn nitrogen dồi dào.<br><br>Ở châu Phi, tại Kenya, cũng có một số loài kiến sống trên cây keo tương tự như vậy, chỉ khác là có một loài duy nhất được tìm thấy trên mỗi cây. Loài kiến <i>Crematogaster nigriceps</i> có khả năng cạnh tranh kém hơn các loài kiến khác. Để ngăn chặn sự xâm nhập của các loài kiến khác, <i>C. nigriceps</i> tỉa cành cây keo, ngăn không cho nó tiếp xúc với cành của các cây khác. Việc này gây hại cho cây vì nó phá hủy mô tạo ra hoa, về cơ bản làm cho cây keo bị giảm khả năng sinh sản.", "options": [], "propositions": ["a) Mối quan hệ sinh thái giữa kiến <i>C. nigriceps</i> và cây keo ở Kenya, châu Phi là quan hệ hợp tác.", "b) Mối quan hệ sinh thái giữa kiến chi <i>Pseudomyrmex</i> và cây keo ở châu Mỹ Latinh là quan hệ cộng sinh.", "c) Kiến chỉ tiêu hóa được đường và protein thực vật do cây keo tiết ra.", "d) Kiến được bảo vệ bên trong cây, được cây cung cấp thức ăn bao gồm mật giàu đường và các thể Beltian giàu protein."], "correctAnswer": {"0": "false", "1": "true", "2": "false", "3": "true"}},
        {"id": 5221, "type": "true_false", "content": "Phần II - Câu 3. Hàm lượng insulin và glucagon trong máu chịu ảnh hưởng bởi các chất dinh dưỡng được cơ thể tiêu hóa và hấp thu. Tiêu hóa và hấp thu protein làm thay đổi hàm lượng insulin và glucagon trong khi tiêu hóa và hấp thu lipid ít ảnh hưởng đến 2 hormone này.<br><br>Một nghiên cứu được tiến hành trên chuột nhằm tìm hiểu ảnh hưởng của các chất dinh dưỡng đến hàm lượng glucose, insulin và glucagon trong máu. Chuột khỏe mạnh được chia thành 3 nhóm đồng đều về tuổi, giới tính và khối lượng cơ thể. Mỗi nhóm được cho uống một loại dung dịch chỉ chứa một trong các chất dinh dưỡng: glucose, protein, lipid. Sau đó, hàm lượng glucose, insulin và glucagon trong máu được phân tích tại các thời điểm khác nhau (30, 60, 90, 120 phút) kể từ thời điểm uống dung dịch dinh dưỡng (0 phút).<br><br>Hình S.1, S.2 và S.3 thể hiện hàm lượng glucose, insulin và glucagon trong máu của chuột thí nghiệm. Các đường đồ thị [kí hiệu (a), (b), (c)] biểu thị một nhóm chuột uống một loại dung dịch dinh dưỡng.<br><br>Dấu * thể hiện sự khác biệt có ý nghĩa thống kê giữa giá trị tại mỗi thời điểm phân tích so với thời điểm 0 phút trên cùng một đường đồ thị.<br><img src='file/shn-p2-cau-03.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'>", "options": [], "propositions": ["a) Đường đồ thị (a) biểu diễn nhóm chuột uống dung dịch glucose.", "b) Hình S.1 biểu diễn hàm lượng glucagon trong máu.", "c) Hình S.3 biểu diễn hàm lượng glucose trong máu.", "d) Tiêu hóa và hấp thu protein làm tăng hàm lượng insulin và glucagon trong máu."], "correctAnswer": {"0": "true", "1": "false", "2": "true", "3": "true"}},
        {"id": 5222, "type": "true_false", "content": "Phần II - Câu 4. Phân tích thành phần kiểu gene của một quần thể thực vật qua các thế hệ thu được số liệu như ở bảng bên.<br><i>Tần số các kiểu gene:</i><br><table class='w-full max-w-xl mx-auto my-4 border-collapse text-center'><tr><th class='border border-gray-300 px-3 py-2'>Thế hệ</th><th class='border border-gray-300 px-3 py-2'>AA</th><th class='border border-gray-300 px-3 py-2'>Aa</th><th class='border border-gray-300 px-3 py-2'>aa</th></tr><tr><td class='border border-gray-300 px-3 py-2'>P</td><td class='border border-gray-300 px-3 py-2'>0,8</td><td class='border border-gray-300 px-3 py-2'>0,2</td><td class='border border-gray-300 px-3 py-2'>0</td></tr><tr><td class='border border-gray-300 px-3 py-2'>F1</td><td class='border border-gray-300 px-3 py-2'>0,81</td><td class='border border-gray-300 px-3 py-2'>0,18</td><td class='border border-gray-300 px-3 py-2'>0,01</td></tr><tr><td class='border border-gray-300 px-3 py-2'>F2</td><td class='border border-gray-300 px-3 py-2'>$\\frac{100}{121}$</td><td class='border border-gray-300 px-3 py-2'>$\\frac{20}{121}$</td><td class='border border-gray-300 px-3 py-2'>$\\frac{1}{121}$</td></tr><tr><td class='border border-gray-300 px-3 py-2'>F3</td><td class='border border-gray-300 px-3 py-2'>$\\frac{121}{144}$</td><td class='border border-gray-300 px-3 py-2'>$\\frac{22}{144}$</td><td class='border border-gray-300 px-3 py-2'>$\\frac{1}{144}$</td></tr></table>", "options": [], "propositions": ["a) Tần số tương đối của allele A ở thế hệ P và thế hệ F1 đều bằng 0,9.", "b) Quần thể này luôn cân bằng di truyền về tính trạng đang xét qua các thế hệ.", "c) Cây có kiểu gene aa không có khả năng sinh sản hoặc chết trước khi ra hoa.", "d) Đây là một quần thể tự thụ phấn."], "correctAnswer": {"0": "true", "1": "false", "2": "true", "3": "false"}},
        {"id": 5223, "type": "fill_blank", "content": "Phần III - Câu 1. Hình dưới đây mô tả một cây phát sinh chủng loại gồm bốn loài sinh vật (E1, E2, E3, E4) và một loài ngoài nhóm. Sự khác nhau về trình tự nucleotide của một gene ở các loài này thể hiện trong bảng kèm theo. Các thẻ ký hiệu (M), (N), (P), (Q) chưa ghi rõ đặc điểm phát sinh.<br><i>Trình tự nucleotide:</i><br><table class='w-full max-w-xl mx-auto my-4 border-collapse text-center'><tr><th class='border border-gray-300 px-3 py-2'>Vị trí</th><th class='border border-gray-300 px-3 py-2'>1</th><th class='border border-gray-300 px-3 py-2'>2</th><th class='border border-gray-300 px-3 py-2'>3</th><th class='border border-gray-300 px-3 py-2'>4</th><th class='border border-gray-300 px-3 py-2'>5</th><th class='border border-gray-300 px-3 py-2'>6</th><th class='border border-gray-300 px-3 py-2'>7</th><th class='border border-gray-300 px-3 py-2'>8</th><th class='border border-gray-300 px-3 py-2'>9</th><th class='border border-gray-300 px-3 py-2'>10</th></tr><tr><td class='border border-gray-300 px-3 py-2'>Loài E1</td><td class='border border-gray-300 px-3 py-2'>G</td><td class='border border-gray-300 px-3 py-2'>C</td><td class='border border-gray-300 px-3 py-2'>A</td><td class='border border-gray-300 px-3 py-2'>T</td><td class='border border-gray-300 px-3 py-2'>A</td><td class='border border-gray-300 px-3 py-2'>G</td><td class='border border-gray-300 px-3 py-2'>G</td><td class='border border-gray-300 px-3 py-2'>C</td><td class='border border-gray-300 px-3 py-2'>G</td><td class='border border-gray-300 px-3 py-2'>T</td></tr><tr><td class='border border-gray-300 px-3 py-2'>Loài E2</td><td class='border border-gray-300 px-3 py-2'>A</td><td class='border border-gray-300 px-3 py-2'>C</td><td class='border border-gray-300 px-3 py-2'>A</td><td class='border border-gray-300 px-3 py-2'>G</td><td class='border border-gray-300 px-3 py-2'>C</td><td class='border border-gray-300 px-3 py-2'>C</td><td class='border border-gray-300 px-3 py-2'>G</td><td class='border border-gray-300 px-3 py-2'>C</td><td class='border border-gray-300 px-3 py-2'>A</td><td class='border border-gray-300 px-3 py-2'>T</td></tr><tr><td class='border border-gray-300 px-3 py-2'>Loài E3</td><td class='border border-gray-300 px-3 py-2'>G</td><td class='border border-gray-300 px-3 py-2'>C</td><td class='border border-gray-300 px-3 py-2'>A</td><td class='border border-gray-300 px-3 py-2'>T</td><td class='border border-gray-300 px-3 py-2'>A</td><td class='border border-gray-300 px-3 py-2'>G</td><td class='border border-gray-300 px-3 py-2'>G</td><td class='border border-gray-300 px-3 py-2'>T</td><td class='border border-gray-300 px-3 py-2'>G</td><td class='border border-gray-300 px-3 py-2'>T</td></tr><tr><td class='border border-gray-300 px-3 py-2'>Loài E4</td><td class='border border-gray-300 px-3 py-2'>A</td><td class='border border-gray-300 px-3 py-2'>C</td><td class='border border-gray-300 px-3 py-2'>A</td><td class='border border-gray-300 px-3 py-2'>T</td><td class='border border-gray-300 px-3 py-2'>C</td><td class='border border-gray-300 px-3 py-2'>G</td><td class='border border-gray-300 px-3 py-2'>T</td><td class='border border-gray-300 px-3 py-2'>G</td><td class='border border-gray-300 px-3 py-2'>G</td><td class='border border-gray-300 px-3 py-2'>G</td></tr><tr><td class='border border-gray-300 px-3 py-2'>Ngoài nhóm</td><td class='border border-gray-300 px-3 py-2'>A</td><td class='border border-gray-300 px-3 py-2'>T</td><td class='border border-gray-300 px-3 py-2'>A</td><td class='border border-gray-300 px-3 py-2'>T</td><td class='border border-gray-300 px-3 py-2'>C</td><td class='border border-gray-300 px-3 py-2'>G</td><td class='border border-gray-300 px-3 py-2'>T</td><td class='border border-gray-300 px-3 py-2'>A</td><td class='border border-gray-300 px-3 py-2'>T</td><td class='border border-gray-300 px-3 py-2'>T</td></tr></table><br><img src='file/shn-p3-cau-01.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Theo thông tin từ cây phát sinh chủng loại và bằng chứng sinh học phân tử này, có bao nhiêu phát biểu sau đây đúng?<br>(I). Loài E1 và loài E3 khác nhau ở nucleotide số 8, thẻ (P) có nội dung là “8: C --&gt; T”.<br>(II). Thẻ (Q) có nội dung là “5: C --&gt; A” nên loài tổ tiên chung gần nhất của loài E1 và loài E3 có nucleotide ở vị trí số 5 là C.<br>(III). Thẻ (M) có nội dung là “4: T --&gt; G”, thẻ (N) có nội dung là “10: T --&gt; G”.<br>(IV). Trong trình tự nucleotide này, loài E3 và loài E4 khác nhau 3 nucleotide.", "correctAnswer": "2"},
        {"id": 5224, "type": "fill_blank", "content": "Phần III - Câu 2. Một quần thể thực vật thân thảo có khu vực phân bố liên tục rộng 840 m². Người ta ước tính kích thước của quần thể này bằng phương pháp ô vuông, diện tích của một ô vuông là 1m². Số lượng cá thể ở các ô nghiên cứu được thể hiện trong bảng sau:<br><table class='w-full max-w-xl mx-auto my-4 border-collapse text-center'><tr><th class='border border-gray-300 px-3 py-2'>Thứ tự ô</th><th class='border border-gray-300 px-3 py-2'>1</th><th class='border border-gray-300 px-3 py-2'>2</th><th class='border border-gray-300 px-3 py-2'>3</th><th class='border border-gray-300 px-3 py-2'>4</th><th class='border border-gray-300 px-3 py-2'>5</th><th class='border border-gray-300 px-3 py-2'>6</th><th class='border border-gray-300 px-3 py-2'>7</th><th class='border border-gray-300 px-3 py-2'>8</th></tr><tr><td class='border border-gray-300 px-3 py-2'>Số cây</td><td class='border border-gray-300 px-3 py-2'>15</td><td class='border border-gray-300 px-3 py-2'>12</td><td class='border border-gray-300 px-3 py-2'>7</td><td class='border border-gray-300 px-3 py-2'>18</td><td class='border border-gray-300 px-3 py-2'>10</td><td class='border border-gray-300 px-3 py-2'>9</td><td class='border border-gray-300 px-3 py-2'>13</td><td class='border border-gray-300 px-3 py-2'>6</td></tr></table><br>Theo lí thuyết, kích thước của quần thể thực vật này bằng bao nhiêu?", "correctAnswer": "9450"},
        {"id": 5225, "type": "fill_blank", "content": "Phần III - Câu 3. Ở người, trong quá trình giảm phân hình thành giao tử của tế bào (A) có chứa nhiễm sắc thể chuyển đoạn (14q21q), đã tạo ra giao tử như hình (B). Trong thụ tinh, giao tử này kết hợp với giao tử bình thường tạo ra hợp tử có thể phát triển thành đứa trẻ bị hội chứng Down. Trong tế bào sinh dưỡng của đứa trẻ này có bao nhiêu nhiễm sắc thể?<br><img src='file/shn-p3-cau-03.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'>", "correctAnswer": "46"},
        {"id": 5226, "type": "fill_blank", "content": "Phần III - Câu 4. Hình bên dưới mô tả một tế bào vi khuẩn <i>E. coli</i> có Operon Lac bị đột biến vùng vận hành O (O<sup>c</sup> không có khả năng liên kết với protein ức chế <i>lacI</i>). Tế bào này đã được chuyển thêm một plasmid chứa <i>lacI</i><sup>+</sup>, O<sup>+</sup>, <i>lacZ</i><sup>-</sup>, <i>lacY</i><sup>+</sup>. Các thành phần kí hiệu dấu (+) có chức năng bình thường, các thành phần có dấu (-) là bị đột biến, đã mất đi chức năng vốn có. Những nhận định nào sau đây đúng về hoạt động của các gene trong tế bào vi khuẩn này? (Hãy viết liền các số tương ứng với các nhận định đúng theo thứ tự từ nhỏ đến lớn).<br><img src='file/shn-p3-cau-04.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>(1). Khi môi trường không có lactose, gene <i>lacZ</i> vẫn phiên mã, dịch mã tạo ra $\\beta$-galactosidase.<br>(2). Gene <i>lacY</i> chỉ tạo ra sản phẩm permease khi được cảm ứng bởi lactose có trong môi trường.<br>(3). Gene <i>lacI</i> luôn phiên mã, dịch mã tạo ra sản phẩm của nó ngay cả khi môi trường không có lactose.<br>(4). Cả 2 bản sao của gene <i>lacY</i> đều có khả năng phiên mã khi môi trường có lactose.", "correctAnswer": "123"},
        {"id": 5227, "type": "fill_blank", "content": "Phần III - Câu 5. Hình bên mô tả một tế bào sinh dưỡng bình thường của một loài sinh vật lưỡng bội đang phân bào. Bộ nhiễm sắc thể đơn bội (n) của loài này có bao nhiêu nhiễm sắc thể?<br><img src='file/shn-p3-cau-05.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'>", "correctAnswer": "2"},
        {"id": 5228, "type": "fill_blank", "content": "Phần III - Câu 6. Một loài thực vật có bộ nhiễm sắc thể lưỡng bội là $2n = 16$. Trong một quần thể của loài này, do tác động của các tác nhân đột biến đã xuất hiện đầy đủ các dạng thể ba tạo nên một quần thể đa hình về kiểu gene. Nếu trên mỗi cặp nhiễm sắc thể chỉ xét một gene có 2 allele thì mỗi dạng thể ba có tối đa bao nhiêu loại kiểu gene?", "correctAnswer": "8748"},
    ],
    thpt_tq_sinh_0414: [
        {"id": 5301, "type": "multiple_choice", "content": "Phần I - Câu 1. Khi nói về hệ sinh thái nông nghiệp, có bao nhiêu phát biểu <b>không đúng</b>?<br>(1) Có tính đa dạng thấp hơn hệ sinh thái tự nhiên.<br>(2) Có tính ổn định thấp, dễ bị biến đổi trước các tác động của môi trường.<br>(3) Chuỗi thức ăn có nhiều mắt xích và có nhiều chuỗi thức ăn được bắt đầu bằng động vật ăn mùn hữu cơ.<br>(4) Có tính đa dạng thấp, cấu trúc mạng lưới dinh dưỡng đơn giản.", "options": ["A. 3.", "B. 2.", "C. 1.", "D. 4."], "correctAnswer": "C"},
        {"id": 5302, "type": "multiple_choice", "content": "Phần I - Câu 2. Bốn ống nghiệm được thiết lập như hình bên và để dưới ánh sáng mặt trời đầy đủ. Sau 1 giờ, ống nghiệm nào chứa nhiều carbon dioxide ($CO_2$) hoà tan nhất?<br><img src='file/tqs-cau-02.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'>", "options": ["A. Ống 2.", "B. Ống 1.", "C. Ống 3.", "D. Ống 4."], "correctAnswer": "B"},
        {"id": 5303, "type": "multiple_choice", "content": "Phần I - Câu 3. Dạng đột biến điểm nào sau đây làm giảm số liên kết hydrogen của gene?", "options": ["A. Thêm 1 cặp A - T.", "B. Thêm 1 cặp G - C.", "C. Thay thế cặp A - T bằng G - C.", "D. Mất 1 cặp G - C."], "correctAnswer": "D"},
        {"id": 5304, "type": "multiple_choice", "content": "Phần I - Câu 4. Trong quá trình giảm phân, sự tiếp hợp và trao đổi chéo giữa các chromatid trong cặp nhiễm sắc thể tương đồng xảy ra ở", "options": ["A. kì cuối I.", "B. kì trung gian.", "C. kì đầu I.", "D. kì giữa I."], "correctAnswer": "C"},
        {"id": 5305, "type": "multiple_choice", "content": "Phần I - Câu 5. Đặc trưng nào sau đây là đặc trưng cơ bản của quần xã sinh vật?", "options": ["A. Tỉ lệ giới tính.", "B. Nhóm tuổi.", "C. Thành phần loài.", "D. Mật độ cá thể."], "correctAnswer": "C"},
        {"id": 5306, "type": "multiple_choice", "content": "Phần I - Câu 6. Bản đồ di truyền là sơ đồ thể hiện vị trí gene (locus) trên NST, được xây dựng dựa vào tần số trao đổi chéo (tần số hoán vị) giữa hai gene. Thomas Hunt Morgan và cộng sự đã lập bản đồ di truyền của 2 gene màu sắc thân (B, b) và chiều dài cánh (V, v) ở ruồi giấm như hình bên. Theo lí thuyết, cơ thể ruồi giấm cái có kiểu gene $\\dfrac{BV}{bv}$ giảm phân tạo giao tử $Bv$ chiếm tỉ lệ bao nhiêu?<br><table class='w-full max-w-md mx-auto my-4 border-collapse text-center'><tr><td class='border border-gray-400 px-3 py-2 font-bold'>B</td><td class='border border-gray-400 px-3 py-2'>17 cM</td><td class='border border-gray-400 px-3 py-2 font-bold'>V</td></tr></table>", "options": ["A. 34%.", "B. 17%.", "C. 41,5%.", "D. 8,5%."], "correctAnswer": "D"},
        {"id": 5307, "type": "multiple_choice", "content": "Phần I - Câu 7. Ruột tịt ở chó, cánh của chim đà điểu, xương cụt ở người là các cơ quan thoái hóa. Đây là ví dụ về bằng chứng tiến hóa nào?", "options": ["A. Giải phẫu so sánh.", "B. Sinh học phân tử.", "C. Tế bào học.", "D. Hóa thạch."], "correctAnswer": "A"},
        {"id": 5308, "type": "multiple_choice", "content": "Phần I - Câu 8. Nghiên cứu số lượng cá thể của một quần thể động vật trong 26 năm, kết quả được mô tả như hình bên. Trong các nhận định sau, có bao nhiêu nhận định <b>sai</b>?<br><img src='file/tqs-cau-08.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>(1) Kích thước tối đa của quần thể đạt được vào năm thứ 13 của nghiên cứu.<br>(2) Sự biến động số lượng cá thể của quần thể theo chu kì biến động hằng năm.<br>(3) Tốc độ tăng trưởng của quần thể ở năm thứ 3, 4 lớn hơn tốc độ tăng trưởng ở năm thứ 6, 7 của nghiên cứu.<br>(4) Có những năm kiểu tăng trưởng của quần thể là theo tiềm năng sinh học.", "options": ["A. 1.", "B. 2.", "C. 3.", "D. 4."], "correctAnswer": "B"},
        {"id": 5309, "type": "multiple_choice", "content": "Phần I - Câu 9. Bệnh mù màu đỏ và lục do đột biến gene lặn nằm trên đoạn không tương đồng của NST X. Bố bị bệnh, mẹ bình thường nhưng mang gene gây bệnh, khả năng sinh con gái mắc bệnh này là bao nhiêu %?", "options": ["A. 25%.", "B. 50%.", "C. 75%.", "D. 12,5%."], "correctAnswer": "A"},
        {"id": 5310, "type": "multiple_choice", "content": "Phần I - Câu 10. Cho các thành tựu sau:<br>(1) Chuột chuyển gene AAP của người để nghiên cứu bệnh Alzheimer.<br>(2) Tạo giống dưa hấu 3n không hạt, có hàm lượng đường cao.<br>(3) Tạo giống bông và giống đậu tương mang gene kháng thuốc diệt cỏ của thuốc lá cảnh Petunia.<br>(4) Bò chuyển gene mã hóa fibrinogene của người.<br>Có bao nhiêu thành tựu được tạo ra từ ứng dụng của <b>công nghệ gene</b>?", "options": ["A. 1.", "B. 2.", "C. 4.", "D. 3."], "correctAnswer": "D"},
        {"id": 5311, "type": "multiple_choice", "content": "Phần I - Câu 11. Sự giống nhau về trình tự amino acid trong protein Hemoglobin giữa người và các loài vượn người phản ánh điều gì?", "options": ["A. Mối quan hệ họ hàng và thời gian phân ly giữa các loài này.", "B. Sự tiến hóa đồng quy do cùng môi trường sống của các loài này.", "C. Các loài này sống trong cùng một điều kiện khí hậu.", "D. Các loài này đều có chế độ dinh dưỡng giống nhau."], "correctAnswer": "A"},
        {"id": 5312, "type": "multiple_choice", "content": "Phần I - Câu 12. Một cánh đồng ngô chỉ trồng giống ngô vàng nằm cạnh một cánh đồng trồng giống ngô trắng. Đến khi ra hoa, gió thổi hạt phấn từ cánh đồng ngô vàng sang cánh đồng ngô trắng và thụ phấn cho chúng. Đây là ví dụ về tác động của", "options": ["A. dòng gene.", "B. đột biến.", "C. phiêu bạt di truyền.", "D. chọn lọc tự nhiên."], "correctAnswer": "A"},
        {"id": 5313, "type": "multiple_choice", "content": "Phần I - Câu 13. Để tìm hiểu quá trình hô hấp ở thực vật, một nhóm học sinh đã bố trí thí nghiệm như hình bên. Dự đoán nào sau đây đúng về kết quả của thí nghiệm này?<br><img src='file/tqs-cau-13.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'>", "options": ["A. Ống nghiệm chứa nước vôi xuất hiện nhiều khói trắng.", "B. Ống nghiệm chứa nước vôi trong bị vẩn đục sau một thời gian tiến hành thí nghiệm.", "C. Nước vôi ở ống nghiệm bị hút vào bình chứa hạt.", "D. Nút cao su của bình chứa hạt nảy mầm bị bật ra."], "correctAnswer": "B"},
        {"id": 5314, "type": "multiple_choice", "content": "Phần I - Câu 14. Thú có túi sống phổ biến ở khắp châu Úc, cừu được nhập vào châu Úc, thích ứng với môi trường sống mới dễ dàng và phát triển mạnh, giành lấy những nơi ở tốt, làm cho nơi ở của thú có túi bị thu hẹp lại. Quan hệ giữa cừu và thú có túi trong trường hợp này là mối quan hệ", "options": ["A. động vật ăn thịt và con mồi.", "B. hội sinh.", "C. cạnh tranh khác loài.", "D. hợp tác."], "correctAnswer": "C"},
        {"id": 5315, "type": "multiple_choice", "content": "Phần I - Câu 15. Ở người, kĩ thuật chữa trị các bệnh di truyền bằng cách thay thế gene bệnh bằng gene lành hoặc chỉnh sửa gene bị bệnh được gọi là", "options": ["A. công nghệ tế bào.", "B. liệu pháp gene.", "C. công nghệ gene.", "D. công nghệ di truyền."], "correctAnswer": "B"},
        {"id": 5316, "type": "multiple_choice", "content": "Phần I - Câu 16. Phả hệ bên mô tả sự di truyền của một bệnh do một gene có 2 allele quy định, trong một dòng họ. Biết các thành viên trong phả hệ không phát sinh đột biến gene gây bệnh và người số 10 không mang allele gây bệnh. Nhận định nào sau đây là <b>sai</b>?<br><img src='file/tqs-cau-16.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'>", "options": ["A. Có ít nhất 5 người trong phả hệ có kiểu gen dị hợp về tính trạng nghiên cứu.", "B. Có thể biết chính xác kiểu gene của 9 người trong phả hệ.", "C. Bệnh do gene đồng trội nằm trên NST X quy định.", "D. Bệnh do gene lặn nằm trên NST thường quy định."], "correctAnswer": "C"},
        {"id": 5317, "type": "multiple_choice", "content": "Phần I - Câu 17. Nhân tố sinh thái nào sau đây <b>không</b> phải là nhân tố sinh thái hữu sinh?", "options": ["A. Động vật.", "B. Ánh sáng.", "C. Cạnh tranh khác loài.", "D. Cạnh tranh cùng loài."], "correctAnswer": "B"},
        {"id": 5318, "type": "multiple_choice", "content": "Phần I - Câu 18. Các đặc điểm sinh học ngăn cản các cá thể sống cùng nhau nhưng không giao phối với nhau hoặc có giao phối cũng không sinh ra đời con hữu thụ. Đây là đặc điểm của cơ chế cách ly nào?", "options": ["A. cách li tập tính.", "B. cách li sinh sản.", "C. cách li địa lí.", "D. cách li sinh thái."], "correctAnswer": "B"},
        {"id": 5319, "type": "true_false", "content": "Phần II - Câu 1. Một loài thực vật, xét 2 cặp allele A, a; B, b quy định 2 tính trạng; các allele trội là trội hoàn toàn. Phép lai (P) giữa hai cây thuần chủng có kiểu hình khác nhau về 2 tính trạng, thu được $F_1$. Cho $F_1$ giao phối với cây M cùng loài, thu được đời con ($F_2$) có tỉ lệ kiểu hình là: 3:3:1:1. Theo lý thuyết, nhận định nào sau đây đúng, nhận định nào sai?", "options": [], "propositions": ["a) Nếu $F_2$ có 4 loại kiểu gene thì cây M phải có kiểu gene đồng hợp lặn về 2 cặp allele.", "b) Nếu $F_2$ có 6 loại kiểu gene thì sẽ có 3 loại kiểu gene quy định kiểu hình trội về 2 tính trạng.", "c) Nếu $F_2$ có 7 loại kiểu gene thì $F_1$ khi giảm phân đã xảy ra hoán vị gene với tần số 50%.", "d) Hai cặp allele A, a; B, b quy định 2 tính trạng phải nằm trên 2 cặp NST khác nhau."], "correctAnswer": {"0": "true", "1": "false", "2": "true", "3": "false"}},
        {"id": 5320, "type": "true_false", "content": "Phần II - Câu 2. Các nhà khoa học đã xác định rằng mRNA nhân tạo có trình tự gồm toàn nucleotide loại A (polyA) sẽ mã hóa cho amino acid lysine. Một thí nghiệm được tiến hành như sau. (biết CCC quy định amino acid loại Pro).<br>(1) Chuẩn bị hai ống nghiệm chứa dịch chiết tế bào vi khuẩn, đánh số 1 và 2. Dịch chiết có đầy đủ các thành phần cần thiết cho quá trình dịch mã nhưng không có mRNA.<br>(2) Bổ sung lysine có đánh dấu phóng xạ vào cả hai ống nghiệm.<br>(3) Thêm mRNA polyA vào ống nghiệm 1, thêm nước cất vào ống nghiệm 2.<br>(4) Đo hoạt độ phóng xạ trong protein thu được theo thời gian. Kiểm tra hoạt độ phóng xạ trong các mẫu protein thu được ở mỗi ống nghiệm theo thời gian.<br>Kết quả thu được biểu diễn theo đường A và B như đồ thị hình bên.<br><img src='file/tqs-p2-cau-02.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Theo lý thuyết, nhận định nào sau đây đúng, nhận định nào sai?", "options": [], "propositions": ["a) Mục đích thí nghiệm là kiểm tra vai trò của mRNA trong quá trình dịch mã.", "b) Quá trình tổng hợp protein vẫn xảy ra ở ống nghiệm 2 vì đã có đủ amino acid.", "c) Nếu thay mRNA polyA ở ống nghiệm 1 bằng mRNA polyC thì kết quả vẫn tương tự đều là mRNA nhân tạo.", "d) Đường A trên đồ thị biểu diễn kết quả của ống nghiệm 1."], "correctAnswer": {"0": "true", "1": "false", "2": "false", "3": "true"}},
        {"id": 5321, "type": "true_false", "content": "Phần II - Câu 3. Một nhóm học sinh thực hiện thí nghiệm tìm hiểu ảnh hưởng của vận động đến nhịp tim ở người. Thí nghiệm được thực hiện như sau:<br><b><i>Chuẩn bị:</i></b> Đồng hồ bấm giây; Một học sinh tình nguyện; Bài tập vận động nhảy tại chỗ hoặc chạy nâng cao đùi tại chỗ; Bảng ghi chép kết quả.<br><b><i>Các bước thực hiện:</i></b><br>1. Cho học sinh ngồi nghỉ ngơi trong 5 phút.<br>2. Đếm nhịp tim trong 1 phút ở mạch cổ tay.<br>3. Học sinh vận động tại chỗ trong 1 phút.<br>4. Đo nhịp tim ngay sau vận động.<br>5. Tiếp tục đo nhịp tim mỗi phút sau đó (2–4 phút) để theo dõi tốc độ hồi phục.<br>6. Ghi chép kết quả và rút ra kết luận.<br>Kết quả được ghi nhận ở bảng bên. Hãy cho biết nhận định nào sau đây đúng, nhận định nào sai?<br><table class='w-full max-w-xl mx-auto my-4 border-collapse text-center'><tr><th class='border border-gray-300 px-3 py-2'>Giai đoạn đo</th><th class='border border-gray-300 px-3 py-2'>Nhịp tim (lần/phút)</th></tr><tr><td class='border border-gray-300 px-3 py-2'>Trước vận động (nghỉ ngơi)</td><td class='border border-gray-300 px-3 py-2'>70</td></tr><tr><td class='border border-gray-300 px-3 py-2'>Ngay sau vận động</td><td class='border border-gray-300 px-3 py-2'>130</td></tr><tr><td class='border border-gray-300 px-3 py-2'>1 phút sau vận động</td><td class='border border-gray-300 px-3 py-2'>110</td></tr><tr><td class='border border-gray-300 px-3 py-2'>2 phút sau vận động</td><td class='border border-gray-300 px-3 py-2'>92</td></tr><tr><td class='border border-gray-300 px-3 py-2'>3 phút sau vận động</td><td class='border border-gray-300 px-3 py-2'>78</td></tr><tr><td class='border border-gray-300 px-3 py-2'>4 phút sau vận động</td><td class='border border-gray-300 px-3 py-2'>72</td></tr></table>", "options": [], "propositions": ["a) Ngay sau vận động là thời điểm tim đập nhanh nhất, ghi nhận để đánh giá mức thay đổi rõ nhất.", "b) Đo nhịp tim mỗi phút sau vận động trong vài phút tiếp theo để kéo dài thời gian thí nghiệm.", "c) Việc cho học sinh ngồi nghỉ ngơi trong 5 phút trước khi thực hiện vận động giúp nhịp tim ở ổn định và có trạng thái sinh lý bình thường.", "d) Bước 3 trong thí nghiệm đóng vai trò là thu thập số liệu đối chứng."], "correctAnswer": {"0": "true", "1": "false", "2": "true", "3": "false"}},
        {"id": 5322, "type": "true_false", "content": "Phần II - Câu 4. Nai sừng xám (một loại hươu) và bò Bison (một loại bò rừng hoang dã lớn) đều là động vật ăn cỏ tìm kiếm thức ăn trong cùng một khu vực. Hình bên mô tả những thay đổi trong quần thể của hai loài này trước và sau khi xuất hiện loài sói (loài săn mồi) trong môi trường sống của chúng. Hãy cho biết nhận định nào sau đây đúng, nhận định nào sai?<br><img src='file/tqs-p2-cau-04.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'>", "options": [], "propositions": ["a) Sự biến động kích thước quần thể nai và bò rừng cho thấy những con sói chủ yếu ăn thịt nai sừng xám.", "b) Sự giảm kích thước của quần thể nai là kết quả của sự cạnh tranh thức ăn (cỏ) với bò rừng.", "c) Ổ sinh thái về dinh dưỡng của quần thể nai và bò rừng không trùng nhau.", "d) Trong những năm đầu tiên có sự xuất hiện của sói, sự săn mồi cao của những con sói tập trung vào quần thể nai, do đó làm giảm áp lực cạnh tranh về thức ăn ở quần thể bò và làm tăng tỷ lệ bò rừng."], "correctAnswer": {"0": "true", "1": "false", "2": "false", "3": "true"}},
        {"id": 5323, "type": "fill_blank", "content": "Phần III - Câu 1. Ở đậu Hà lan, allele A quy định thân cao trội hoàn toàn so với allele a quy định thân thấp. Quần thể ban đầu có cấu trúc di truyền 0,4AA : 0,4Aa : 0,2aa. Để tạo dòng thuần, Mendel đã tiến hành cho quần thể này tự thụ phấn qua 7 thế hệ. Cho rằng tỉ lệ thụ tinh của các giao tử là ngang nhau, các cá thể sinh ra đều có sức sống tương đương nhau. Hãy xác định tần số allele A ở thế hệ $F_7$ (làm tròn kết quả cuối cùng đến hàng phần mười).", "correctAnswer": "0,6"},
        {"id": 5324, "type": "fill_blank", "content": "Phần III - Câu 2. Ở ruồi giấm, allele A quy định thân xám trội hoàn toàn so với allele a quy định thân đen; allele B quy định cánh dài trội hoàn toàn so với allele b quy định cánh cụt; allele D quy định mắt đỏ trội hoàn toàn so với allele d quy định mắt trắng. Thực hiện phép lai P: $\\dfrac{AB}{ab}X^DX^d \\times \\dfrac{AB}{ab}X^DY$ thu được $F_1$. Trong tổng số các ruồi ở $F_1$, ruồi thân xám, cánh dài, mắt đỏ chiếm tỉ lệ là 48,75%. Biết rằng không xảy ra đột biến, theo lí thuyết, ở $F_1$ tỉ lệ ruồi đực thân xám, cánh cụt, mắt đỏ là bao nhiêu % (làm tròn kết quả cuối cùng đến hàng phần mười)?", "correctAnswer": "2,5"},
        {"id": 5325, "type": "fill_blank", "content": "Phần III - Câu 3. Giả sử có bốn loài được kí hiệu là 2,3,4,5 đều được hình thành từ loài 1. Loài 1, 2, 5 phân bố ở vùng ôn đới; loài 3 phân bố ở vùng nhiệt đới; loài 4 phân bố ở vùng cận nhiệt đới. Theo suy luận lý thuyết, loài nào có thể được hình thành bằng con đường cách ly địa lý (viết kết quả thứ tự loài theo thứ tự tăng dần)?", "correctAnswer": "34"},
        {"id": 5326, "type": "fill_blank", "content": "Phần III - Câu 4. Khi nghiên cứu DNA của 4 chủng vi khuẩn thu được số liệu theo bảng bên. Hãy xác định số liên kết hidrogen của phân tử DNA kém bền nhiệt nhất là bao nhiêu?<br><table class='w-full max-w-xl mx-auto my-4 border-collapse text-center'><tr><th class='border border-gray-300 px-3 py-2' rowspan='2'>Chủng</th><th class='border border-gray-300 px-3 py-2' colspan='4'>Số lượng nitrogenous base (đơn vị: nucleotide)</th></tr><tr><th class='border border-gray-300 px-3 py-2'>A</th><th class='border border-gray-300 px-3 py-2'>T</th><th class='border border-gray-300 px-3 py-2'>G</th><th class='border border-gray-300 px-3 py-2'>C</th></tr><tr><td class='border border-gray-300 px-3 py-2'>I</td><td class='border border-gray-300 px-3 py-2'>600</td><td class='border border-gray-300 px-3 py-2'>600</td><td class='border border-gray-300 px-3 py-2'>900</td><td class='border border-gray-300 px-3 py-2'>900</td></tr><tr><td class='border border-gray-300 px-3 py-2'>II</td><td class='border border-gray-300 px-3 py-2'>900</td><td class='border border-gray-300 px-3 py-2'>900</td><td class='border border-gray-300 px-3 py-2'>600</td><td class='border border-gray-300 px-3 py-2'>600</td></tr><tr><td class='border border-gray-300 px-3 py-2'>III</td><td class='border border-gray-300 px-3 py-2'>500</td><td class='border border-gray-300 px-3 py-2'>500</td><td class='border border-gray-300 px-3 py-2'>700</td><td class='border border-gray-300 px-3 py-2'>700</td></tr><tr><td class='border border-gray-300 px-3 py-2'>IV</td><td class='border border-gray-300 px-3 py-2'>700</td><td class='border border-gray-300 px-3 py-2'>700</td><td class='border border-gray-300 px-3 py-2'>800</td><td class='border border-gray-300 px-3 py-2'>800</td></tr></table>", "correctAnswer": "3100"},
        {"id": 5327, "type": "fill_blank", "content": "Phần III - Câu 5. Một nghiên cứu về bốn quần thể của một loài thú được kí hiệu là 1, 2, 3, 4. Bốn quần thể này có diện tích khu phân bố và mật độ cá thể được thể hiện ở bảng bên. Giả sử, diện tích khu phân bố của bốn quần thể đều không thay đổi, không có hiện tượng xuất cư và nhập cư, kích thước tối đa của loài là khoảng 4800 cá thể. Trong bốn quần thể trên, quần thể nào đang có sự cạnh tranh cùng loài gay gắt nhất?<br><table class='w-full max-w-xl mx-auto my-4 border-collapse text-center'><tr><th class='border border-gray-300 px-3 py-2'>Quần thể</th><th class='border border-gray-300 px-3 py-2'>1</th><th class='border border-gray-300 px-3 py-2'>2</th><th class='border border-gray-300 px-3 py-2'>3</th><th class='border border-gray-300 px-3 py-2'>4</th></tr><tr><td class='border border-gray-300 px-3 py-2'>Diện tích khu phân bố (ha)</td><td class='border border-gray-300 px-3 py-2'>25</td><td class='border border-gray-300 px-3 py-2'>240</td><td class='border border-gray-300 px-3 py-2'>195</td><td class='border border-gray-300 px-3 py-2'>193</td></tr><tr><td class='border border-gray-300 px-3 py-2'>Mật độ (cá thể/ha)</td><td class='border border-gray-300 px-3 py-2'>10</td><td class='border border-gray-300 px-3 py-2'>15</td><td class='border border-gray-300 px-3 py-2'>25</td><td class='border border-gray-300 px-3 py-2'>20</td></tr></table>", "correctAnswer": "3"},
        {"id": 5328, "type": "fill_blank", "content": "Phần III - Câu 6. Một loài động vật có $2n = 8$. Quan sát quá trình giảm phân của 1000 tế bào sinh tinh người ta thấy có 10 tế bào có cặp NST số 1 không phân ly trong giảm phân I, tất cả các cặp NST khác và các tế bào khác thực hiện giảm phân bình thường. Tỷ lệ giao tử đột biến thừa 1 NST là bao nhiêu % (làm tròn kết quả cuối cùng đến hàng phần mười)?", "correctAnswer": "0,5"},
    ],
    thpt_hp_sinh_101: [
        {"id": 5401, "type": "multiple_choice", "content": "Phần I - Câu 1. Cho hai cây phát sinh chủng loại như hình dưới đây, các chữ cái (A-F) đại diện cho các loài.<br><img src='file/hp-cau-01.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Hai loài nào được biểu thị là loài cùng 1 chi trong Cây 2 nhưng không được biểu thị là loài cùng 1 chi trong Cây 1?", "options": ["A. C và D.", "B. A và B.", "C. D và E.", "D. B và C."], "correctAnswer": "A"},
        {"id": 5402, "type": "multiple_choice", "content": "Phần I - Câu 2. Cánh của chim với cánh của chuồn chuồn đều có chức năng giúp các con vật bay lượn. Theo lý thuyết tiến hóa, các cấu trúc này là", "options": ["A. cấu trúc tương đối.", "B. cấu trúc thoái hoá.", "C. cấu trúc tương tự.", "D. cấu trúc tương đồng."], "correctAnswer": "C"},
        {"id": 5403, "type": "multiple_choice", "content": "Phần I - Câu 3. Ở một loài động vật, có một gene được tìm thấy với 5 allele khác nhau. Đoạn trình tự quan tâm của các allele này được mô tả như hình bên, trong đó vị trí gạch chân là vị trí có sự khác biệt với gene nguyên thủy (allele α). Sự khác biệt là không nhiều, do đó giả thuyết được ủng hộ là mỗi allele này tạo ra do các đột biến thay thế một cặp nucleotide. Sơ đồ nào sau đây mô tả chính xác nhất sự xuất hiện của các allele này phù hợp với giả thuyết?<table class='w-full max-w-xl mx-auto my-4 border-collapse text-center'><tr><th class='border border-gray-300 px-3 py-2'>Allele</th><th class='border border-gray-300 px-3 py-2'>Trình tự trên mạch làm khuôn</th></tr><tr><td class='border border-gray-300 px-3 py-2'>α</td><td class='border border-gray-300 px-3 py-2'>3'...ATAGTAGXXAGT...5'</td></tr><tr><td class='border border-gray-300 px-3 py-2'>β</td><td class='border border-gray-300 px-3 py-2'>3'...ATAATAGXXAGT...5'</td></tr><tr><td class='border border-gray-300 px-3 py-2'>γ</td><td class='border border-gray-300 px-3 py-2'>3'...ATAGTAGXGAGT...5'</td></tr><tr><td class='border border-gray-300 px-3 py-2'>δ</td><td class='border border-gray-300 px-3 py-2'>3'...ATAATAAXXAGT...5'</td></tr><tr><td class='border border-gray-300 px-3 py-2'>ε</td><td class='border border-gray-300 px-3 py-2'>3'...ATGGTAGXGAGT...5'</td></tr></table><br><img src='file/hp-cau-03.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'>", "options": ["A. Sơ đồ 4.", "B. Sơ đồ 2.", "C. Sơ đồ 3.", "D. Sơ đồ 1."], "correctAnswer": "D"},
        {"id": 5404, "type": "multiple_choice", "content": "Phần I - Câu 4. Cá chép (A) có giới hạn chịu đựng đối với nhiệt độ tương ứng là 2°C đến 44°C. Cá rô phi (B) có giới hạn chịu đựng đối với nhiệt độ tương ứng là 5,6°C đến 42°C. Sơ đồ nào dưới đây mô tả đúng sự phân bố của hai loài cá trên theo nhiệt độ?<br><img src='file/hp-cau-04.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'>", "options": ["A. Hình II.", "B. Hình IV.", "C. Hình III.", "D. Hình I."], "correctAnswer": "D"},
        {"id": 5405, "type": "multiple_choice", "content": "Phần I - Câu 5. Theo dõi sự di truyền của hai bệnh P và Q trong một gia đình. Cho biết không xảy ra đột biến và bệnh P do gene P có 2 allele là P<sub>1</sub> và P<sub>2</sub> quy định; Bệnh Q do gene Q có 2 allele là Q<sub>1</sub> và Q<sub>2</sub> quy định. Mẫu DNA của mỗi cá thể trong gia đình được xử lí để cắt locus gene P và Q ra khỏi hệ gene, sau đó khuếch đại bằng phương pháp PCR. Các sản phẩm PCR được tinh sạch và tiến hành phân tích bằng phương pháp điện di. Sơ đồ phả hệ và kết quả điện di được mô tả ở Hình 9.<br><img src='file/hp-cau-05.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Có bao nhiêu nhận định sau đây đúng?<br>I. Người số 4 bị bệnh Q và chỉ mang allele Q<sub>2</sub>.<br>II. Bệnh Q do gene lặn trên NST giới tính X quy định, không có allele tương ứng trên Y.<br>III. Người số 11 sẽ tạo ra giao tử không mang allele bệnh với xác suất 1/3.<br>IV. Theo lí thuyết, xác suất sinh con trai không mang allele bệnh của cặp vợ chồng 7 - 8 là 0,1.", "options": ["A. 2.", "B. 3.", "C. 4.", "D. 1."], "correctAnswer": "B"},
        {"id": 5406, "type": "multiple_choice", "content": "Phần I - Câu 6. Các bộ ba 5'CUA3' và 5'UUG3' đều mã hoá amino acid leucine, điều này thể hiện đặc điểm nào sau đây của mã di truyền?", "options": ["A. Tính đặc hiệu.", "B. Tính thoái hoá.", "C. Tính phổ biến.", "D. Tính liên tục."], "correctAnswer": "B"},
        {"id": 5407, "type": "multiple_choice", "content": "Phần I - Câu 7. Cá <i>Perca fluviatilis</i> ăn thịt các con cá cùng loài có kích thước nhỏ hơn, thậm chí là con của mình để tồn tại. Đây là ví dụ về mối quan hệ sinh thái nào trong quần thể?", "options": ["A. Kí sinh.", "B. Cạnh tranh cùng loài.", "C. Hội sinh.", "D. Hỗ trợ cùng loài."], "correctAnswer": "B"},
        {"id": 5408, "type": "multiple_choice", "content": "Phần I - Câu 8. Các quần thể của cùng một loài có mật độ và diện tích môi trường sống tương ứng như sau:<table class='w-full max-w-xl mx-auto my-4 border-collapse text-center'><tr><th class='border border-gray-300 px-3 py-2'>Quần thể</th><th class='border border-gray-300 px-3 py-2'>Diện tích môi trường sống (m<sup>2</sup>)</th><th class='border border-gray-300 px-3 py-2'>Mật độ (cá thể/m<sup>2</sup>)</th></tr><tr><td class='border border-gray-300 px-3 py-2'>I</td><td class='border border-gray-300 px-3 py-2'>2987</td><td class='border border-gray-300 px-3 py-2'>12</td></tr><tr><td class='border border-gray-300 px-3 py-2'>II</td><td class='border border-gray-300 px-3 py-2'>3475</td><td class='border border-gray-300 px-3 py-2'>8</td></tr><tr><td class='border border-gray-300 px-3 py-2'>III</td><td class='border border-gray-300 px-3 py-2'>3573</td><td class='border border-gray-300 px-3 py-2'>9</td></tr><tr><td class='border border-gray-300 px-3 py-2'>IV</td><td class='border border-gray-300 px-3 py-2'>3500</td><td class='border border-gray-300 px-3 py-2'>7</td></tr></table>Biết rằng diện tích khu phân bố của mỗi quần thể đều không thay đổi, không có hiện tượng xuất nhập cư. Kích thước quần thể tăng dần từ thấp đến cao theo thứ tự", "options": ["A. IV → II → III → I.", "B. IV → III → II → I.", "C. IV → II → I → III.", "D. IV → I → III → II."], "correctAnswer": "A"},
        {"id": 5409, "type": "multiple_choice", "content": "Phần I - Câu 9. Tập hợp kiểu hình của các cá thể có cùng một kiểu gene tương ứng với phạm vi biến đổi của các điều kiện môi trường sống khác nhau được gọi là", "options": ["A. biến dị tổ hợp.", "B. mức phản ứng.", "C. thể đột biến.", "D. thường biến."], "correctAnswer": "B"},
        {"id": 5410, "type": "multiple_choice", "content": "Phần I - Câu 10. Ở ruồi giấm (<i>Drosophila melanogaster</i>), mắt dẹt là kiểu hình đột biến do allele B quy định, trội hoàn toàn so với mắt bình thường (mắt kiểu dại) được quy định bởi allele B<sup>+</sup>; allele I<sup>+</sup> quy định phôi phát triển bình thường trội hoàn toàn so với allele I làm phôi chết sớm. Hai locus gene này liên kết với nhau ở vùng không tương đồng của nhiễm sắc thể giới tính X. Cho phép lai sau:<br><img src='file/hp-cau-10.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Kết luận nào sau đây đúng?", "options": ["A. Ruồi cái giảm phân tạo giao tử $X^{I^+B}$ chiếm tỉ lệ 20%.", "B. Ruồi cái giảm phân tạo giao tử $I^+B$ chiếm tỉ lệ 20%.", "C. Ruồi đực giảm phân tạo giao tử $X^{I^+B}$ chiếm tỉ lệ 40%.", "D. Ruồi cái giảm phân tạo giao tử $X^{I^+B}$ chiếm tỉ lệ 40%."], "correctAnswer": "D"},
        {"id": 5411, "type": "multiple_choice", "content": "Phần I - Câu 11. Hình bên được chụp từ tiêu bản hiển vi tạm thời của mô rễ ở một loài thực vật lưỡng bội (2n). Mỗi tế bào được đánh dấu bằng các chữ cái (A, B, C, D) đang trong một giai đoạn khác nhau của quá trình phân chia nhân trong phân bào. Nhận định nào sau đây là <b>sai</b> khi quan sát tiêu bản này?<br><img src='file/hp-cau-11.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'>", "options": ["A. Số lượng nhiễm sắc thể ở tế bào A gấp đôi số lượng nhiễm sắc thể trong tế bào D.", "B. Các nhiễm sắc thể ở tế bào D tồn tại ở trạng kép, còn các nhiễm sắc thể ở tế bào A và C tồn tại ở trạng thái đơn.", "C. Các tế bào được đánh dấu đang trong các giai đoạn của quá trình nguyên phân.", "D. Các giai đoạn tương ứng trong quá trình phân chia của các tế bào A, B, C và D lần lượt là kì đầu, kì giữa, kì sau và kì cuối."], "correctAnswer": "D"},
        {"id": 5412, "type": "multiple_choice", "content": "Phần I - Câu 12. Quan sát sơ đồ mô tả giới hạn sinh thái của sinh vật và cho biết mức hoạt động sinh lí cao nhất của sinh vật nằm trong khoảng nào?<br><img src='file/hp-cau-12.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'>", "options": ["A. Khoảng ức chế.", "B. Khoảng chống chịu.", "C. Khoảng thuận lợi.", "D. Giới hạn trên."], "correctAnswer": "C"},
        {"id": 5413, "type": "multiple_choice", "content": "Phần I - Câu 13. Gió bão phát tán một số ít cá thể bọ rùa (không phân biệt kiểu gene của chúng) từ đất liền ra một đảo xa thành lập nên quần thể mới. Sau đó, một vụ hỏa hoạn xảy ra làm giảm mạnh số lượng cá thể của quần thể này, chỉ còn lại một số ít cá thể sống sót. Kết quả là cấu trúc di truyền của quần thể sau hỏa hoạn khác với trước đó. Quần thể bọ rùa trên đảo đã chịu tác động của nhân tố tiến hóa nào?", "options": ["A. Giao phối không ngẫu nhiên.", "B. Phiêu bạt di truyền.", "C. Giao phối ngẫu nhiên.", "D. Đột biến."], "correctAnswer": "B"},
        {"id": 5414, "type": "multiple_choice", "content": "Phần I - Câu 14. Khảo sát mối quan hệ giữa các loài trong một quần xã sinh vật, người ta thu được bảng số liệu như sau:<table class='w-full max-w-xl mx-auto my-4 border-collapse text-center'><tr><th class='border border-gray-300 px-3 py-2'>Mối quan hệ</th><th class='border border-gray-300 px-3 py-2'>Loài 1</th><th class='border border-gray-300 px-3 py-2'>Loài 2</th></tr><tr><td class='border border-gray-300 px-3 py-2'>1</td><td class='border border-gray-300 px-3 py-2'>+</td><td class='border border-gray-300 px-3 py-2'>+</td></tr><tr><td class='border border-gray-300 px-3 py-2'>2</td><td class='border border-gray-300 px-3 py-2'>0</td><td class='border border-gray-300 px-3 py-2'>+</td></tr><tr><td class='border border-gray-300 px-3 py-2'>3</td><td class='border border-gray-300 px-3 py-2'>-</td><td class='border border-gray-300 px-3 py-2'>-</td></tr><tr><td class='border border-gray-300 px-3 py-2'>4</td><td class='border border-gray-300 px-3 py-2'>-</td><td class='border border-gray-300 px-3 py-2'>+</td></tr><tr><td class='border border-gray-300 px-3 py-2'>5</td><td class='border border-gray-300 px-3 py-2'>0</td><td class='border border-gray-300 px-3 py-2'>-</td></tr></table>(Ghi chú: +: Loài được lợi; -: Loài bị hại; 0: Loài không được lợi cũng không bị hại)<br>Có bao nhiêu mối quan hệ sinh thái là quan hệ đối kháng?", "options": ["A. 1.", "B. 4.", "C. 3.", "D. 2."], "correctAnswer": "C"},
        {"id": 5415, "type": "multiple_choice", "content": "Phần I - Câu 15. Amino acid là đơn phân cấu tạo nên phân tử sinh học nào sau đây?", "options": ["A. Protein.", "B. Nucleic acid.", "C. Lipid.", "D. Carbohydrate."], "correctAnswer": "A"},
        {"id": 5416, "type": "multiple_choice", "content": "Phần I - Câu 16. Hình sau mô tả quá trình đồng hóa nitrogen trong cơ thể thực vật. Các chữ cái (A), (B), (C), (D), (E) chú thích cho các ion hoặc các chất; các chữ số (1), (2) chú thích cho các giai đoạn của quá trình này.<br><img src='file/hp-cau-16.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Kết luận nào sau đây đúng?", "options": ["A. (2) là quá trình chuyển hóa nitrogen vô cơ thành nitrogen hữu cơ.", "B. (A), (B) và (C) lần lượt là $NO_2^-$, $NO_3^-$ và $NH_4^+$.", "C. (1) là quá trình đồng hóa ammonium và (2) là quá trình khử nitrate.", "D. (D) và (E) lần lượt là amino dicarboxylic và keto acid."], "correctAnswer": "A"},
        {"id": 5417, "type": "multiple_choice", "content": "Phần I - Câu 17. Động vật nào sau đây có túi tiêu hoá?", "options": ["A. Trâu.", "B. Mực ống.", "C. Thủy tức.", "D. Giun đất."], "correctAnswer": "C"},
        {"id": 5418, "type": "multiple_choice", "content": "Phần I - Câu 18. Cho sơ đồ minh hoạ về sự truyền năng lượng qua các bậc dinh dưỡng như sau: Mặt Trời → Sinh vật a → Sinh vật b → Sinh vật c → Sinh vật d. Sinh vật nào sau đây thuộc bậc dinh dưỡng cấp 1?", "options": ["A. Sinh vật d.", "B. Sinh vật a.", "C. Sinh vật c.", "D. Sinh vật b."], "correctAnswer": "B"},
        {"id": 5419, "type": "true_false", "content": "Phần II - Câu 1. Hình 1 mô tả một phần cấu trúc giải phẫu tim và mạch ở người. Các chữ số 4, 5, 6, 7 chú thích cho các buồng tim (gồm các tâm nhĩ và các tâm thất), các chữ số 1, 2, 3, 8 chú thích cho các mạch máu (gồm các động mạch và các tĩnh mạch). Hình 2 biểu thị giá trị áp lực tâm thất trái ghi được ở trạng thái nghỉ ngơi của 3 người: người bình thường khỏe mạnh, người I và người II.<br><img src='file/hp-p2-cau-01.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'>", "options": [], "propositions": ["a) Vị trí số (4), (5), (6), (7) lần lượt là tâm thất phải, tâm nhĩ phải, tâm thất trái, tâm nhĩ trái.", "b) Máu ở vị trí (5) và (6) của người bình thường là máu giàu O<sub>2</sub>.", "c) Người I có huyết áp cao hơn người bình thường, người II có thể bị dị tật hở van tim giữa (4) và (5).", "d) Vòng tuần hoàn lớn đi nuôi cơ thể xuất phát từ (8) → (3) → (8) → (6)."], "correctAnswer": {"0": "false", "1": "false", "2": "true", "3": "false"}},
        {"id": 5420, "type": "true_false", "content": "Phần II - Câu 2. Ở người, sự biểu hiện nhóm máu ABO do hoạt động phối hợp của 2 gene H và I được thể hiện trong sơ đồ hình bên. Allele lặn h và allele lặn I<sup>O</sup> đều không tổng hợp được enzyme tương ứng. Gene H và gene I nằm trên hai NST khác nhau. Khi trên bề mặt hồng cầu có cả kháng nguyên A và kháng nguyên B thì biểu hiện nhóm máu AB, khi không có cả hai loại kháng nguyên thì biểu hiện nhóm máu O. Trong một gia đình, cả người vợ và người chồng đều có nhóm máu O, sinh đứa con thứ nhất có nhóm máu A, đứa con thứ 2 có nhóm máu B. Trong trường hợp không phát sinh đột biến mới:<br><img src='file/hp-p2-cau-02.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'>", "options": [], "propositions": ["a) Kiểu gene của người nhóm máu O luôn chứa allele h.", "b) Người con thứ 2 nhóm máu B nếu kết hôn với một người nhóm máu A ở trạng thái dị hợp tử về tất cả các gene khả năng sinh con nhóm máu O là $\\dfrac{1}{4}$.", "c) Nếu người con thứ nhất kết hôn với người có nhóm máu AB thì những đứa con của họ sinh ra có thể có bất kì nhóm máu nào.", "d) Người con thứ nhất trong gia đình nói trên có kiểu gene là Hh I<sup>A</sup>I<sup>O</sup>."], "correctAnswer": {"0": "false", "1": "false", "2": "true", "3": "true"}},
        {"id": 5421, "type": "true_false", "content": "Phần II - Câu 3. Ở một loài vi khuẩn, gene M mã hóa cho một loại enzyme hoạt động trong tế bào chất. Có ba đột biến điểm khác nhau xảy ra trên các exon của gene M tạo ra các allele M1, M2 và M3. Để xác định dạng đột biến tạo ra các allele trên, người ta tiến hành chiết mRNA trưởng thành và protein của mỗi allele, sau đó điện di và so sánh với mRNA và protein của allele M. Kết quả điện di thu được như sau:<br><img src='file/hp-p2-cau-03a.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Giả sử hình dưới mô tả một giai đoạn phiên mã của dòng đột biến M1. Vị trí nucleotide 1-2-3 là bộ ba mở đầu; các nucleotide còn lại của gene không được thể hiện trên hình.<br><img src='file/hp-p2-cau-03b.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'>", "options": [], "propositions": ["a) Nếu nucleotide “?” trên hình là U thì phân tử mRNA này khi làm khuôn để dịch mã sẽ tạo ra chuỗi polypeptide có 5 amino acid (không kể amino acid mở đầu).", "b) Allele M2 là đột biến thay thế một cặp nucleotide dẫn đến có thể sai khác một amino acid trong protein.", "c) Allele M3 là đột biến thêm cặp nucleotide.", "d) Cả 3 đột biến đều làm thay đổi số liên kết hydrogen trong phân tử DNA."], "correctAnswer": {"0": "false", "1": "true", "2": "true", "3": "false"}},
        {"id": 5422, "type": "true_false", "content": "Phần II - Câu 4. Hình dưới đây biểu thị sự biến động về nhiệt độ giả định cao nhất và thấp nhất theo tháng ở một vùng. Thời gian sinh trưởng từ khi bắt đầu nuôi trong môi trường tự nhiên đến khi xuất chuồng của các giống vật nuôi A, B, C và D tối thiểu là 160 ngày. Bảng dưới đây cho biết giới hạn sinh thái về nhiệt độ của bốn giống vật nuôi này. Giả sử các điều kiện sinh thái khác của môi trường không ảnh hưởng đến sức sống của các giống vật nuôi đang nghiên cứu. Khi nhiệt độ môi trường thấp hơn giới hạn dưới hoặc cao hơn giới hạn trên của mỗi giống vật nuôi thì chúng sẽ bị chết.<br><img src='file/hp-p2-cau-04.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><table class='w-full max-w-xl mx-auto my-4 border-collapse text-center'><tr><th class='border border-gray-300 px-3 py-2'>Giống vật nuôi</th><th class='border border-gray-300 px-3 py-2'>Giới hạn sinh thái (°C)</th></tr><tr><td class='border border-gray-300 px-3 py-2'>Giống A</td><td class='border border-gray-300 px-3 py-2'>12 – 32</td></tr><tr><td class='border border-gray-300 px-3 py-2'>Giống B</td><td class='border border-gray-300 px-3 py-2'>8 – 26</td></tr><tr><td class='border border-gray-300 px-3 py-2'>Giống C</td><td class='border border-gray-300 px-3 py-2'>14 – 40</td></tr><tr><td class='border border-gray-300 px-3 py-2'>Giống D</td><td class='border border-gray-300 px-3 py-2'>5 – 25</td></tr></table>", "options": [], "propositions": ["a) Có thể nuôi giống D từ tháng hai để đảm bảo năng suất khi xuất chuồng là cao nhất.", "b) Để đảm bảo đủ thời gian xuất chuồng, giống C là phù hợp nhất chăn thả ở vùng này.", "c) Không thể nuôi được giống B trong 160 ngày để xuất chuồng ở vùng này.", "d) Giống A phù hợp để chăn thả ở vùng này."], "correctAnswer": {"0": "false", "1": "true", "2": "true", "3": "false"}},
        {"id": 5423, "type": "fill_blank", "content": "Phần III - Câu 1. Hình sau đây mô tả hoạt động của Operon lac ở vi khuẩn <i>E.coli</i> trong môi trường nuôi cấy:<br><img src='file/hp-p3-cau-01.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Khi phân tích hình, một nhóm học sinh đã đưa ra một số nhận định sau:<br>(1) E<sub>1</sub>, E<sub>2</sub>, E<sub>3</sub> là 3 loại enzyme cùng tham gia chuyển hóa lactose.<br>(2) Vi khuẩn được nuôi cấy trong môi trường có đường lactose.<br>(3) Chất X là lactose.<br>(4) Operon lac của vi khuẩn <i>E.coli</i> đang ở trạng thái cảm ứng.<br>Hãy viết liền các nhận định đúng theo thứ tự từ nhỏ đến lớn.", "correctAnswer": "124"},
        {"id": 5424, "type": "fill_blank", "content": "Phần III - Câu 2. Ở một loài thực vật, allele B quy định hoa đỏ trội hoàn toàn so với allele b quy định hoa vàng. Tần số allele B được biểu diễn qua biểu đồ dưới đây:<br><img src='file/hp-p3-cau-02.png' class='mt-4 mb-4 w-full max-w-md mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Biết các quần thể trong biểu đồ đã cân bằng di truyền, các quần thể này có chung nguồn gốc. Cho các nhận định sau:<br>(1) Quần thể 2 có tần số kiểu gene dị hợp cao nhất.<br>(2) Tỉ lệ cây hoa đỏ của quần thể 4 là 32%.<br>(3) Cho tất cả các cây hoa đỏ ở quần thể 3 giao phấn ngẫu nhiên, tỉ lệ cây hoa đỏ ở F<sub>1</sub> là $\\dfrac{12}{14}$.<br>(4) Các quần thể này có sự khác nhau về cấu trúc di truyền.<br>Hãy viết liền các nhận định đúng theo thứ tự từ nhỏ đến lớn.", "correctAnswer": "14"},
        {"id": 5425, "type": "fill_blank", "content": "Phần III - Câu 3. Một loài thực vật lưỡng bội sinh sản hữu tính, xét cặp NST số 1 chứa các cặp gen M, m; N, n; O, o; P, p; Q, q. Giả sử quá trình giảm phân ở một số tế bào của cây A xảy ra hiện tượng đột biến được mô tả như hình sau:<br><img src='file/hp-p3-cau-03.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Cây A tự thụ phấn thu được đời con F<sub>1</sub>. Biết rằng các gen liên kết hoàn toàn và không xảy ra các đột biến khác; các loại giao tử, hợp tử được tạo thành đều có khả năng sống sót. Theo lí thuyết, xét cặp NST số 1, trong tổng số các loại kiểu gen ở F<sub>1</sub> loại kiểu gen mang đột biến về NST số 1 chiếm tỉ lệ bao nhiêu phần trăm?", "correctAnswer": "70"},
        {"id": 5426, "type": "fill_blank", "content": "Phần III - Câu 4. Hình sau mô tả một giai đoạn phiên mã và dịch mã xảy ra ở vùng mã hóa của một gene ở sinh vật nhân sơ. Các kí hiệu (a), (b), (c) tương ứng với mạch của gene; (d) là sản phẩm của quá trình phiên mã; (e) là sản phẩm của quá trình dịch mã.<br><img src='file/hp-p3-cau-04.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Cho các nhận định sau:<br>(1) Quá trình dịch mã của gene có xuất hiện polyribosome.<br>(2) Vị trí (b) được dùng là mạch khuôn để tổng hợp nên mRNA.<br>(3) Khi quá trình dịch mã hoàn thành trên phân tử (d), các sản phẩm (e) được tạo ra giống nhau về cấu trúc.<br>(4) RNA polymerase tạo thành chuỗi (d) được kéo dài theo chiều từ 5' đến 3' theo nguyên tắc bổ sung.<br>Hãy viết liền các nhận định đúng theo thứ tự từ nhỏ đến lớn.", "correctAnswer": "124"},
        {"id": 5427, "type": "fill_blank", "content": "Phần III - Câu 5. Dưới đây là các trình tự amino acid (dùng kiểu viết tắt một chữ cái) thuộc một trong bốn phân đoạn ngắn của protein FOXP2 ở 6 loài: tinh tinh, đười ươi, Gorilla, Khỉ Rhesus, chuột và người. Đây chính là những đoạn chứa tất cả các amino acid khác nhau của FOXP2 khi so sánh giữa những loài này. Ký hiệu của các amino acid là: A là Alanine, T là Threonine; E là Glutamate, V là Valine, D là Aspartate, N là Aparagine, S là Serine, I là Isoleucine, P là Proline, K là Lysine, R là Arginine.<table class='w-full max-w-xl mx-auto my-4 border-collapse text-center'><tr><td class='border border-gray-300 px-3 py-2'>1. ATETI…PKSSD…TSSTT…NARRD</td><td class='border border-gray-300 px-3 py-2'>4. ATETI…PKSSD…TSSNT…SARRD</td></tr><tr><td class='border border-gray-300 px-3 py-2'>2. ATETI…PKSSE…TSSTT…NARRD</td><td class='border border-gray-300 px-3 py-2'>5. ATETI…PKSSD…TSSTT…NARRD</td></tr><tr><td class='border border-gray-300 px-3 py-2'>3. ATETI…PKSSD…TSSTT…NARRD</td><td class='border border-gray-300 px-3 py-2'>6. VTETI…PKSSD…TSSTT…NARRD</td></tr></table>Biết trình tự FOXP2 của 3 loài tinh tinh (I), Gorilla (II), Khỉ Rhesus (III) giống hệt nhau; trình tự FOXP2 của ba loài I/II/III khác của người hai amino acid. Trong các trình tự FOXP2 trên, trình tự nào là của loài người?", "correctAnswer": "4"},
        {"id": 5428, "type": "fill_blank", "content": "Phần III - Câu 6. Hình dưới đây mô tả quy trình công nghệ tạo ra cây Pomato từ cây khoai tây và cây cà chua:<br><img src='file/hp-p3-cau-06.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'><br>Khi phân tích hình, một học sinh đã đưa ra những kết luận sau:<br>(1) Quy trình công nghệ được mô tả là kỹ thuật lai tế bào sinh dưỡng.<br>(2) Dung hợp tế bào trần là giai đoạn tạo ra tế bào trần từ các tế bào bình thường ban đầu.<br>(3) Enzyme có thể được sử dụng trong quy trình công nghệ này là restrictase.<br>(4) Cây Pomato mang vật chất di truyền của 2 loài khác nhau.<br>Có bao nhiêu kết luận đúng?", "correctAnswer": "2"},
    ],

    thpt_pt_sinh_0428: [
        {"id": 5501, "type": "multiple_choice", "content": "Phần I - Câu 1. Nhân tố tiến hóa nào sau đây có thể loại bỏ hoàn toàn một allele có lợi ra khỏi quần thể một cách nhanh chóng?", "options": ["A. Đột biến.", "B. Chọn lọc tự nhiên.", "C. Dòng gene.", "D. Phiêu bạt di truyền."], "correctAnswer": "D"},
        {"id": 5502, "type": "multiple_choice", "content": "Phần I - Câu 2. Hội chứng MERRF ở người (một dạng động kinh giật cơ) do gene nằm trong ti thể quy định. Theo lí thuyết, nếu không có đột biến mới phát sinh, những cặp bố mẹ nào sau đây sinh con có khả năng bị bệnh?<br>(1) Bố bị bệnh x mẹ bị bệnh.<br>(2) Bố bị bệnh x mẹ bình thường.<br>(3) Bố bình thường x mẹ bị bệnh.", "options": ["A. (1), (2) và (3).", "B. (2) và (3).", "C. (1) và (2).", "D. (1) và (3)."], "correctAnswer": "D"},
        {"id": 5503, "type": "multiple_choice", "content": "Phần I - Câu 3. Cho biết các codon mã hóa các amino acid tương ứng như sau:<br>GGG – Gly; UAC – Tyr; GCU – Ala; CGA – Arg; GUU – Val; AGC – Ser; GAG – Glu.<br>Một đoạn mạch gốc của một gene ở vi khuẩn mang thông tin mã hóa cho đoạn polipeptide có 6 amino acid có trình tự các nucleotide là:<table class='w-full max-w-xl mx-auto my-4 border-collapse text-center'><tr><th class='border border-gray-300 px-3 py-2'>Thứ tự nucleotide</th><th class='border border-gray-300 px-3 py-2'>1 2 3... ...18</th></tr><tr><td class='border border-gray-300 px-3 py-2'>Mạch gốc</td><td class='border border-gray-300 px-3 py-2'>3'...CCC – CAA – TCG – CGA – ATG – CTC...5'</td></tr></table>Theo lí thuyết, có bao nhiêu phát biểu sau đây đúng?<br>I. Trình tự của 6 amino acid do đoạn gene này quy định tổng hợp là: Gly – Val – Ser – Ala – Tyr – Glu.<br>II. Nếu cặp A–T ở vị trí thứ 5 bị thay thế bằng cặp G–C thì chuỗi polipeptide mới sẽ có 2 amino acid Ala.<br>III. Nếu đột biến thay thế cặp nucleotide G–C vị trí 15 thành cặp C–G thì sẽ làm cho đoạn polipeptide mới có 5 amino acid.<br>IV. Nếu đột biến thêm cặp G–C vào sau cặp nucleotide A–T ở vị trí thứ 12 thì amino acid thứ 6 Glu được thay thế bằng amino acid Arg.", "options": ["A. 1.", "B. 4.", "C. 3.", "D. 2."], "correctAnswer": "C"},
        {"id": 5504, "type": "multiple_choice", "content": "Phần I - Câu 4. Ở một địa phương, người ta có ý định nhập nội ba loài cá (A, B, C) về nuôi. Nhiệt độ trung bình trong năm tại đây dao động từ 15°C đến 30°C. Dựa vào thông tin về giới hạn sinh thái về nhiệt độ của mỗi loài cá (hình bên), hãy cho biết nên nhập loại cá nào để nuôi tại đây?<br><img src='file/pts-cau-04.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'>", "options": ["A. Loài A và loài C.", "B. Loài B và loài C.", "C. Loài B.", "D. Loài A."], "correctAnswer": "C"},
        {"id": 5505, "type": "multiple_choice", "content": "Phần I - Câu 5. Cơ thể nào sau đây có kiểu gene đồng hợp tử về tất cả các cặp gene?", "options": ["A. AaBbdd.", "B. AaBBdd.", "C. aaBBdd.", "D. aaBBDd."], "correctAnswer": "C"},
        {"id": 5506, "type": "multiple_choice", "content": "Phần I - Câu 6. Trong giảm phân, hai thành viên của cặp nhiễm sắc thể tương đồng phân li về 2 cực của tế bào ở", "options": ["A. kì sau giảm phân II.", "B. kì sau giảm phân I.", "C. kì cuối giảm phân II.", "D. kì cuối giảm phân I."], "correctAnswer": "B"},
        {"id": 5507, "type": "multiple_choice", "content": "Phần I - Câu 7. Rừng mưa nhiệt đới thường phân thành nhiều tầng, thực vật phân tầng theo nhu cầu ánh sáng của mỗi nhóm loài. Sự phân tầng của thực vật dẫn tới sự phân tầng của các loài động vật như chim, côn trùng sống trên tán lá, linh trưởng, sóc leo trèo trên cành cây, một số loài bò sát, giun tròn,... sống trên mặt đất hay trong các tầng đất khác nhau. Sự phân tầng của các loài thực vật và động vật ở rừng mưa nhiệt đới", "options": ["A. để giảm bớt mức độ cạnh tranh giữa các loài sinh vật.", "B. là kiểu phân bố các loài trong không gian theo chiều ngang.", "C. do sự phân bố đồng đều của các nhân tố sinh thái.", "D. giúp mở rộng ổ sinh thái của mỗi loài trong quần xã."], "correctAnswer": "A"},
        {"id": 5508, "type": "multiple_choice", "content": "Phần I - Câu 8. So sánh hệ gene của người với một số loài khác, người ta thu được kết quả thể hiện trong bảng sau:<table class='w-full max-w-xl mx-auto my-4 border-collapse text-center'><tr><th class='border border-gray-300 px-3 py-2'></th><th class='border border-gray-300 px-3 py-2' colspan='7'>Tỉ lệ % giống nhau về hệ gene với người</th></tr><tr><td class='border border-gray-300 px-3 py-2'></td><td class='border border-gray-300 px-3 py-2'>Mèo</td><td class='border border-gray-300 px-3 py-2'>Gà</td><td class='border border-gray-300 px-3 py-2'>Bò</td><td class='border border-gray-300 px-3 py-2'>Tinh tinh</td><td class='border border-gray-300 px-3 py-2'>Chuột</td><td class='border border-gray-300 px-3 py-2'>Vịt</td><td class='border border-gray-300 px-3 py-2'>Ruồi quả</td></tr><tr><td class='border border-gray-300 px-3 py-2'>Người</td><td class='border border-gray-300 px-3 py-2'>90%</td><td class='border border-gray-300 px-3 py-2'>60%</td><td class='border border-gray-300 px-3 py-2'>80%</td><td class='border border-gray-300 px-3 py-2'>98%</td><td class='border border-gray-300 px-3 py-2'>85%</td><td class='border border-gray-300 px-3 py-2'>60%</td><td class='border border-gray-300 px-3 py-2'>61%</td></tr></table>Phát biểu nào sau đây sai?", "options": ["A. Tỉ lệ giống nhau về hệ gene chứng tỏ các loài có chung nguồn gốc.", "B. Hệ gene của gà và vịt hầu như không khác nhau.", "C. Sự khác biệt hệ gene giữa mèo với người ít hơn chuột với người.", "D. Tinh tinh là loài có họ hàng gần với người nhất."], "correctAnswer": "B"},
        {"id": 5509, "type": "multiple_choice", "content": "Phần I - Câu 9. Ở vườn quốc gia Cát Bà, quần thể chim Chào mào trung bình có khoảng 15 cá thể/ha. Đây là ví dụ minh họa cho đặc trưng nào của quần thể?", "options": ["A. Mật độ cá thể.", "B. Nhóm tuổi.", "C. Sự phân bố cá thể.", "D. Tỉ lệ giới tính."], "correctAnswer": "A"},
        {"id": 5510, "type": "multiple_choice", "content": "Phần I - Câu 10. Khi cho giao phấn các cây lúa mì hạt đỏ (P) với nhau, đời F1 thu được tỉ lệ 9/16 cây hạt màu đỏ; 6/16 cây hạt màu nâu; 1/16 cây hạt màu trắng. Biết rằng các gene quy định tính trạng nằm trên nhiễm sắc thể thường. Tính trạng màu hạt lúa mì chịu sự chi phối của quy luật di truyền nào sau đây?", "options": ["A. Tương tác cộng gộp.", "B. Di truyền liên kết.", "C. Tương tác bổ sung.", "D. Gene đa hiệu."], "correctAnswer": "C"},
        {"id": 5511, "type": "multiple_choice", "content": "Phần I - Câu 11. Khoảng xác định của một nhân tố sinh thái, ở đó loài có thể sống tồn tại và phát triển theo thời gian gọi là", "options": ["A. ổ sinh thái.", "B. nơi ở.", "C. giới hạn sinh thái.", "D. sinh cảnh."], "correctAnswer": "C"},
        {"id": 5512, "type": "multiple_choice", "content": "Phần I - Câu 12. Bản đồ di truyền là sơ đồ thể hiện vị trí của gene (locus) trên nhiễm sắc thể, được xây dựng dựa vào tần số trao đổi chéo (hoán vị gene) giữa hai gene. Thomas Hunt Morgan và cộng sự đã lập bản đồ của 2 gene màu sắc thân (B, b) và chiều dài cánh (V, v) ở ruồi giấm cách nhau 17 cM.<br>Theo lí thuyết, phép lai P: ♀ $\\\\dfrac{BV}{bv}$ × ♂ $\\\\dfrac{bv}{bv}$ tạo ra F1 có biến dị tổ hợp chiếm tỉ lệ bao nhiêu?", "options": ["A. 17%.", "B. 41,5%.", "C. 8,5%.", "D. 34%."], "correctAnswer": "A"},
        {"id": 5513, "type": "multiple_choice", "content": "Phần I - Câu 13. Trong quá trình phát sinh sự sống trên Trái Đất, kết quả của giai đoạn tiến hóa hóa học là hình thành nên", "options": ["A. tế bào nhân thực.", "B. đại phân tử hữu cơ.", "C. tế bào sơ khai.", "D. sinh vật đa bào."], "correctAnswer": "B"},
        {"id": 5514, "type": "multiple_choice", "content": "Phần I - Câu 14. Loại phân tử sinh học nào sau đây đóng vai trò là vật chất di truyền ở sinh vật?", "options": ["A. Lipid.", "B. Protein.", "C. DNA.", "D. Carbohydrate."], "correctAnswer": "C"},
        {"id": 5515, "type": "multiple_choice", "content": "Phần I - Câu 15. So sánh thành phần amino acid ở chuỗi β-Hb để xác định mối quan hệ họ hàng giữa người và tinh tinh là bằng chứng tiến hóa nào sau đây?", "options": ["A. Sinh học phân tử.", "B. Giải phẫu so sánh.", "C. Địa lí sinh học.", "D. Phôi sinh học."], "correctAnswer": "A"},
        {"id": 5516, "type": "multiple_choice", "content": "Phần I - Câu 16. Trong điều kiện khí hậu khô nóng, thực vật nào sau đây xảy ra quá trình hô hấp sáng?", "options": ["A. Thanh long.", "B. Xương rồng.", "C. Lúa nước.", "D. Rau rền."], "correctAnswer": "C"},
        {"id": 5517, "type": "multiple_choice", "content": "Phần I - Câu 17. Phân tử được dùng làm khuôn cho quá trình phiên mã là", "options": ["A. mRNA.", "B. rRNA.", "C. tRNA.", "D. DNA."], "correctAnswer": "D"},
        {"id": 5518, "type": "multiple_choice", "content": "Phần I - Câu 18. Trong quá trình quang hợp, oxygen được tạo ra có nguồn gốc từ chất nào sau đây?", "options": ["A. $C_6H_{12}O_6$.", "B. $H_2O$.", "C. CO.", "D. $CO_2$."], "correctAnswer": "B"},
        {"id": 5519, "type": "true_false", "content": "Phần II - Câu 1. Cacbon monoxit (CO) là loại khí độc có thể xâm nhập vào máu qua phổi làm ảnh hưởng đến quá trình vận chuyển O<sub>2</sub> trong máu. Hình bên mô tả đường cong phân li O<sub>2</sub> của hemoglobin trong điều kiện không có CO hoặc có 0,33 mmHg CO.<br><img src='file/pts-p2-cau-01.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'>", "options": [], "propositions": ["a) Tại phân áp O<sub>2</sub> là 40 mmHg thì phần trăm độ bão hòa O<sub>2</sub> của Hb trong hai điều kiện là tương đương.", "b) Nếu phân áp O<sub>2</sub> ở phế nang là 100 mmHg, trong điều kiện có CO thì 40% Hb ở trạng thái tự do.", "c) CO liên kết vào Hb với ái lực cao hơn và ngăn cản O<sub>2</sub> liên kết với Hb.", "d) Hàm lượng O<sub>2</sub> hòa tan trong huyết tương không đổi, khi có mặt CO."], "correctAnswer": {"0": "true", "1": "false", "2": "true", "3": "true"}},
        {"id": 5520, "type": "true_false", "content": "Phần II - Câu 2. Một loài thực vật lưỡng bội, xét 2 tính trạng, mỗi tính trạng đều do một gene có 2 allele nằm trên nhiễm sắc thể thường quy định, allele trội là trội hoàn toàn. Phép lai (P): 2 cây giao phấn với nhau, tạo ra F1. Theo lí thuyết, phát biểu nào sau đây đúng?", "options": [], "propositions": ["a) Nếu F1 có 4 loại kiểu gene và tỉ lệ kiểu gene giống tỉ lệ kiểu hình thì 2 cây ở thế hệ P có thể có kiểu gene giống nhau.", "b) Nếu F1 có tỉ lệ kiểu hình là 3 : 3 : 1 : 1 thì 2 cây ở thế hệ P có thể có kiểu gene giống nhau.", "c) Nếu F1 có 3 loại kiểu hình thì tỉ lệ kiểu hình trội về 2 tính trạng ở F1 lớn hơn 50%.", "d) Nếu F1 có 7 loại kiểu gene thì F1 có thể có tối đa 5 loại kiểu hình về 2 tính trạng."], "correctAnswer": {"0": "false", "1": "false", "2": "false", "3": "true"}},
        {"id": 5521, "type": "true_false", "content": "Phần II - Câu 3. Trên một đồng cỏ ở Nam Mỹ, khi nghiên cứu về sự tăng trưởng của quần thể (1) – chuột nhảy (<i>Zapus hudsonius</i>) và quần thể (2) – hươu đồng cỏ (<i>Ozotoceros bezoarticus</i>), các nhà khoa học đã thu thập số liệu và vẽ được biểu đồ tăng trưởng quần thể như hình bên. Biết thời gian nghiên cứu và thu thập mẫu là không giống nhau.<br><img src='file/pts-p2-cau-03.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'>", "options": [], "propositions": ["a) Đường (3) thể hiện giá trị về giới hạn sức chứa của môi trường của cả quần thể (1) và quần thể (2).", "b) Đường (1) biểu thị kiểu tăng trưởng theo tiềm năng sinh học, đường (2) mô tả kiểu tăng trưởng trong điều kiện môi trường có giới hạn.", "c) Khi quần thể chuột tăng trưởng mạnh đã phá hoại mùa màng của trang trại ở vùng gần đồng cỏ, các biện pháp làm giảm nơi ở của chuột có hiệu quả lớn trong việc bảo vệ mùa màng.", "d) Điểm uốn trên đường cong (2) thể hiện thời điểm quần thể bắt đầu chịu tác động của các yếu tố giới hạn sinh trưởng trong đó tốc độ tăng trưởng tỉ lệ nghịch với kích thước quần thể."], "correctAnswer": {"0": "false", "1": "true", "2": "true", "3": "false"}},
        {"id": 5522, "type": "true_false", "content": "Phần II - Câu 4. Khi phân tích cấu trúc của tế bào lúa nước (<i>Oryza sativa</i>) phát hiện 4 phân tử sinh học A, B, C, D, thông tin được ghi trong bảng sau:<table class='w-full max-w-xl mx-auto my-4 border-collapse text-center'><tr><th class='border border-gray-300 px-3 py-2'></th><th class='border border-gray-300 px-3 py-2' colspan='8'>Đơn vị cấu tạo (Số lượng đơn phân)</th><th class='border border-gray-300 px-3 py-2'>Tổng</th></tr><tr><td class='border border-gray-300 px-3 py-2'></td><td class='border border-gray-300 px-3 py-2'>Glucose</td><td class='border border-gray-300 px-3 py-2'>Amino acid</td><td class='border border-gray-300 px-3 py-2'>Adenine</td><td class='border border-gray-300 px-3 py-2'>Thymine</td><td class='border border-gray-300 px-3 py-2'>Uracil</td><td class='border border-gray-300 px-3 py-2'>Cytocine</td><td class='border border-gray-300 px-3 py-2'>Guanine</td><td class='border border-gray-300 px-3 py-2'></td></tr><tr><td class='border border-gray-300 px-3 py-2'>A</td><td class='border border-gray-300 px-3 py-2'>1241</td><td class='border border-gray-300 px-3 py-2'>-</td><td class='border border-gray-300 px-3 py-2'>-</td><td class='border border-gray-300 px-3 py-2'>-</td><td class='border border-gray-300 px-3 py-2'>-</td><td class='border border-gray-300 px-3 py-2'>-</td><td class='border border-gray-300 px-3 py-2'>-</td><td class='border border-gray-300 px-3 py-2'>1241</td></tr><tr><td class='border border-gray-300 px-3 py-2'>B</td><td class='border border-gray-300 px-3 py-2'>-</td><td class='border border-gray-300 px-3 py-2'>49</td><td class='border border-gray-300 px-3 py-2'>-</td><td class='border border-gray-300 px-3 py-2'>-</td><td class='border border-gray-300 px-3 py-2'>-</td><td class='border border-gray-300 px-3 py-2'>-</td><td class='border border-gray-300 px-3 py-2'>-</td><td class='border border-gray-300 px-3 py-2'>49</td></tr><tr><td class='border border-gray-300 px-3 py-2'>C</td><td class='border border-gray-300 px-3 py-2'>-</td><td class='border border-gray-300 px-3 py-2'>-</td><td class='border border-gray-300 px-3 py-2'>812</td><td class='border border-gray-300 px-3 py-2'>(I)</td><td class='border border-gray-300 px-3 py-2'>-</td><td class='border border-gray-300 px-3 py-2'>624</td><td class='border border-gray-300 px-3 py-2'>624</td><td class='border border-gray-300 px-3 py-2'>(III)</td></tr><tr><td class='border border-gray-300 px-3 py-2'>D</td><td class='border border-gray-300 px-3 py-2'>-</td><td class='border border-gray-300 px-3 py-2'>-</td><td class='border border-gray-300 px-3 py-2'>52</td><td class='border border-gray-300 px-3 py-2'>-</td><td class='border border-gray-300 px-3 py-2'>91</td><td class='border border-gray-300 px-3 py-2'>70</td><td class='border border-gray-300 px-3 py-2'>(II)</td><td class='border border-gray-300 px-3 py-2'>295</td></tr></table>", "options": [], "propositions": ["a) Số lượng đơn phân ở vị trí (II) là 84 đơn phân.", "b) Phân tử sinh học A có thể là vật chất di truyền trong nhân tế bào.", "c) Nếu (I) là 812 thì phân tử sinh học C có thể tìm thấy trong ti thể, lục lạp và nhân tế bào.", "d) Phân tử sinh học C có thể được tạo thành từ phân tử D."], "correctAnswer": {"0": "false", "1": "false", "2": "true", "3": "false"}},
        {"id": 5523, "type": "fill_blank", "content": "Phần III - Câu 1. Sơ đồ phân nhánh sau cho thấy mối quan hệ phát sinh loài của một số loài động vật có xương sống. Các đặc điểm phát sinh được đánh số thứ tự từ 1 đến 6 trên sơ đồ. Phân tích sơ đồ và cho biết voi có những đặc điểm phát sinh nào? (điền số theo thứ tự từ nhỏ đến lớn)<br><img src='file/pts-p3-cau-01.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'>", "correctAnswer": "1235"},
        {"id": 5524, "type": "fill_blank", "content": "Phần III - Câu 2. Dưới đây là tháp sinh khối của 3 hệ sinh thái khác nhau:<br><img src='file/pts-p3-cau-02.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'>Viết liền các số tương ứng theo thứ tự từ hệ sinh thái có mức ổn định cao đến hệ sinh thái có mức ổn định thấp.", "correctAnswer": "132"},
        {"id": 5525, "type": "fill_blank", "content": "Phần III - Câu 3. Hai loài động vật không xương sống A và B cùng sinh sống ở vực nước biển ôn đới, chúng có giai đoạn trưởng thành sống cố định, ăn các mảnh vụn hữu cơ. Hằng năm, chúng bắt đầu sinh trưởng từ cuối tháng 3 khi nhiệt độ nước tăng lên và chết từ cuối tháng 9 khi nhiệt độ nước giảm xuống. Cá săn mồi xuất hiện ở một vài nơi trong khu vực này và ăn động vật không xương sống trong đó có 2 loài A và B. Độ che phủ của 2 loài A và B được nghiên cứu ở một số địa điểm khi các loài động vật không xương sống được bảo vệ khỏi cá săn mồi (Hình a) và không được bảo vệ khỏi cá săn mồi (Hình b).<br><img src='file/pts-p3-cau-03.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'>Hãy viết liền các số ứng với các nhận định đúng trong số các nhận định dưới đây.<br>1. Khi không có cá săn mồi, loài A đạt độ che phủ lớn nhất vào tháng 7 hằng năm.<br>2. Loài B có khả năng thích nghi ở nhiệt độ thấp tốt hơn loài A.<br>3. Cá săn mồi khai thác mạnh loài B hơn loài A.<br>4. Quan hệ sinh thái giữa hai loài động vật không xương sống A, B là quan hệ cạnh tranh.", "correctAnswer": "14"},
        {"id": 5526, "type": "fill_blank", "content": "Phần III - Câu 4. Ở một loài ngẫu phối, xét 1 gene có 5 allele. Tần số allele thứ nhất bằng 0,6; các allele còn lại có tần số bằng nhau. Giả sử quần thể cân bằng di truyền, tổng tần số kiểu gene đồng hợp trong quần thể bằng bao nhiêu phần trăm?", "correctAnswer": "40"},
        {"id": 5527, "type": "fill_blank", "content": "Phần III - Câu 5. Một phân tử DNA của sinh vật nhân thực trong quá trình tái bản đã tạo nên được 3 đơn vị tái bản. Đơn vị tái bản 1 có 9 đoạn okazaki, đơn vị tái bản 2 có 12 đoạn okazaki và đơn vị tái bản 3 có 15 đoạn okazaki. Số đoạn RNA mồi cần cho quá trình tái bản trên là bao nhiêu?", "correctAnswer": "42"},
        {"id": 5528, "type": "fill_blank", "content": "Phần III - Câu 6. Cho sơ đồ phả hệ sau:<br><img src='file/pts-p3-cau-06.png' class='mt-4 mb-4 w-full max-w-xl mx-auto rounded-lg border border-gray-200 shadow-sm'>Ở người, kiểu gene HH quy định bệnh hói đầu, hh quy định không hói đầu; những người đàn ông có kiểu gene dị hợp Hh bị hói đầu, người nữ không bị hói đầu. Biết không xảy ra đột biến ở tất cả những người trong phả hệ, người phụ nữ II.8 đến từ một quần thể cân bằng di truyền có 80% người không bị hói đầu. Theo lí thuyết, xác suất sinh con trai mắc bệnh hói đầu của cặp vợ chồng II.7 và II.8 là bao nhiêu phần trăm? (làm tròn sau dấu phẩy một chữ số)", "correctAnswer": "72,2"},
    ],

};
// --- DANH SÁCH KHÓA HỌC (KHÓA HỌC CỦA TÔI) ---
// Thêm khóa học bằng cách thêm một dòng vào mảng dưới đây, ví dụ:
// { id: "course_tsa_01", type: "TSA", title: "Khóa TSA nền tảng", lessons: 12, img: "", isVip: false },
// type nhận 1 trong 3 giá trị: "TSA", "HSA", "THPT".
