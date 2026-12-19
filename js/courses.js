        // --- KHÓA HỌC TSA: 3 THẺ LỚN ---
        // Toán học có 3 mục dạng danh sách; Khoa học và Đọc hiểu có 2 thẻ.
        let currentTsaCourseSectionId = null;
        let currentTsaCourseModuleId = null;
        let currentTsaCourseLessonIndex = null;
        let currentTsaLessonPart = 'lecture';
        let currentTsaLessonGroupOpen = {};

        const TSA_COURSE_FALLBACK_SECTIONS = [
            {
                id: 'math', title: 'Tư duy Toán học', layout: 'list',
                subtitle: 'Lộ trình học và luyện đề phần Tư duy Toán học trong kỳ thi TSA.',
                modules: [
                    { id: 'foundation', title: 'Nền tảng', subtitle: 'Củng cố kiến thức và kĩ năng cốt lõi trước khi bước vào luyện đề.', icon: 'fa-layer-group', lessons: [{ title: 'Ứng dụng đạo hàm để khảo sát và vẽ đồ thị của hàm số', lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: 'Tọa độ của vectơ trong không gian', lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: 'Các số đặc trưng đo mức độ phân tán cho mẫu số liệu ghép nhóm', lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: 'Kiểm tra', lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: 'Nguyên hàm - Tích phân', lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: 'Phương trình mặt phẳng, đường thẳng, mặt cầu trong không gian', lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: 'Một số yếu tố xác suất', lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: 'Kiểm tra', lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }] },
                    { id: 'review', title: 'Tổng ôn', subtitle: 'Hệ thống lại các dạng bài trọng tâm của Tư duy Toán học.', icon: 'fa-book-open', lessons: [{ title: 'Số học', lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: 'Hình học phẳng', lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: 'Hàm số và đồ thị', lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: 'Hình học không gian', lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: 'Một số yếu tố thống kê', lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: 'Nguyên hàm - Tích phân', lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: 'Phương trình - Bất phương trình - Hệ bất phương trình', lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: 'Đại số tổ hợp', lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: 'Lượng giác', lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: 'Dãy số - Cấp số cộng - Cấp số nhân - Đạo hàm - Giới hạn', lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: 'Lũy thừa, mũ và logarit', lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: 'Một số yếu tố xác suất', lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: 'Phương pháp tọa độ trong không gian', lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }] },
                    { id: 'practice', title: 'Luyện đề', subtitle: 'Làm các đề Tư duy Toán học theo cấu trúc TSA.', icon: 'fa-file-pen' }
                ]
            },
            {
                id: 'science', title: 'Tư duy Khoa học', layout: 'cards',
                subtitle: 'Lộ trình học và luyện đề phần Tư duy Khoa học trong kỳ thi TSA.',
                modules: [
                    { id: 'review-methods', title: 'Tổng ôn & phương pháp kĩ năng', subtitle: 'Phương pháp kĩ năng và tổng ôn Vật lí, Sinh học, Hóa học.', icon: 'fa-flask', lessonGroups: [{ id: 'methods', title: '1. Phương pháp kĩ năng', subtitle: 'Nhận diện ngữ liệu và xử lí các dạng câu hỏi Khoa học.', icon: 'fa-compass', lessons: [{ title: "Nhận diện các dạng ngữ liệu và chiến lược làm bài", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Phương pháp xử lí các dạng câu hỏi thuộc ngữ liệu Biểu diễn dữ liệu", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Phương pháp xử lí các dạng câu hỏi thuộc ngữ liệu Tóm tắt nghiên cứu", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Phương pháp xử lí các dạng câu hỏi thuộc ngữ liệu Quan điểm xung đột", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Kĩ năng xử lí dạng bài đúng sai", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Kĩ năng xử lí dạng bài điền đáp án", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Kĩ năng xử lí bài đọc", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }] }, { id: 'subjects', title: '2. Vật lí, Sinh học, Hóa học', subtitle: 'Tổng ôn kiến thức ba môn Khoa học theo từng bài.', icon: 'fa-flask', subgroups: [{ id: 'physics', title: 'Vật lí', icon: 'fa-atom', lessons: [{ title: "Đơn vị đo - Sai số và kĩ năng xử lí sai số trong đo lường các đại lượng", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Động học", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Động lực học chất điểm", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Các định luật bảo toàn", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Dao động", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Sóng", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Trường điện", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Dòng điện và mạch điện", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Vật lí nhiệt", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Khí lí tưởng", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Trường từ", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Hạt nhân nguyên tử", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }] }, { id: 'biology', title: 'Sinh học', icon: 'fa-dna', lessons: [{ title: "Các cấp độ tổ chức của thế giới sống", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Tế bào, đơn vị cấu tạo và chức năng của sự sống", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Khái quát chung về sinh học vi sinh vật", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Trao đổi chất và năng lượng ở thực vật", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Sinh trưởng, phát triển, sinh sản và cảm ứng ở thực vật", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Trao đổi chất và năng lượng ở động vật", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Cảm ứng ở động vật", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Sinh trưởng, phát triển, sinh sản ở động vật", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "DNA - Gene và sự biểu hiện gene", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Biến dị cấp độ phân tử và cấp độ tế bào", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Các quy luật di truyền và di truyền người - Phần 1", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Các quy luật di truyền và di truyền người - Phần 2", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Di truyền học quần thể", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Ứng dụng di truyền học", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Các học thuyết tiến hóa", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Phát sinh sự sống và phát sinh, phát triển loài người", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Sinh thái học cá thể và quần thể", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Sinh thái học quần xã và hệ sinh thái", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }] }, { id: 'chemistry', title: 'Hóa học', icon: 'fa-vial', lessons: [{ title: "Một số kiến thức cơ bản hóa học vô cơ", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Một số phương pháp giải toán cơ bản", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Cấu tạo nguyên tử và Bảng tuần hoàn các nguyên tố hóa học", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Liên kết hóa học và phản ứng oxi hóa - khử", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Năng lượng hóa học và Tốc độ phản ứng hóa học", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { questions: [{"content": "Năng lượng của một liên kết hóa học ($E_b$) là năng lượng cần thiết để", "correctAnswer": "C", "explanation": "Năng lượng của một liên kết hóa học ($E_b$) là năng lượng cần thiết để phá vỡ 1 mol liên kết đó ở thể khí, tạo thành các nguyên tử ở thể khí.", "options": ["phá vỡ 2 mol liên kết đó ở thể khí, tạo thành các nguyên tử ở thể khí.", "phá vỡ 2 mol liên kết đó ở thể khí, tạo thành các phân tử ở thể khí.", "phá vỡ 1 mol liên kết đó ở thể khí, tạo thành các nguyên tử ở thể khí.", "phá vỡ 1 mol liên kết đó ở thể khí, tạo thành các phân tử ở thể khí."]}, {"content": "Công thức tính nhiệt của phản ứng từ năng lượng liên kết là", "correctAnswer": "B", "explanation": "Công thức tính nhiệt của phản ứng từ năng lượng liên kết là $\\Delta_rH_{298}^\\circ = \\sum E_b(cđ) - \\sum E_b(sp)$.", "options": ["$\\Delta_rH_{298}^\\circ = \\sum E_b(sp) - \\sum E_b(cđ)$", "$\\Delta_rH_{298}^\\circ = \\sum E_b(cđ) - \\sum E_b(sp)$", "$\\Delta_rH_{298}^\\circ = -\\sum E_b(cđ) - \\sum E_b(sp)$", "$\\Delta_rH_{298}^\\circ = \\sum E_b(cđ) + \\sum E_b(sp)$"]}, {"content": "Cho phản ứng hóa học sau:<br>$3O_2(g) \\rightarrow 2O_3(g)$<br>Biết năng lượng liên kết của một số liên kết cộng hóa trị được cho trong bảng sau:<br><table border=\"1\" cellpadding=\"6\" cellspacing=\"0\"><tr><th>Liên kết</th><th>$E_b$ (kJ/mol)</th></tr><tr><td>O = O</td><td>498</td></tr><tr><td>O – O</td><td>204</td></tr></table><br>Biến thiên enthalpy (kJ) của phản ứng là", "correctAnswer": "A", "explanation": "Công thức cấu tạo của $O_3$ là O=O→O.<br>$\\Delta_rH_{298}^\\circ = 3E_b(O=O) - 2[E_b(O=O) + E_b(O-O)]$<br>$= 3.498 - 2(498 + 204)$<br>$= +90$ kJ.", "options": ["+90 kJ.", "−90 kJ.", "+80 kJ.", "−80 kJ."]}, {"content": "Cho hợp chất hữu cơ X có công thức cấu tạo $CH_3-CH_2-CHO$. Phản ứng đốt cháy X tạo sản phẩm $CO_2$ và $H_2O$. Biết năng lượng liên kết của một số liên kết cộng hóa trị được cho trong bảng sau:<br><table border=\"1\" cellpadding=\"6\" cellspacing=\"0\"><tr><th>Liên kết</th><th>$E_b$ (kJ/mol)</th><th>Liên kết</th><th>$E_b$ (kJ/mol)</th></tr><tr><td>O = O</td><td>498</td><td>O – H</td><td>467</td></tr><tr><td>C = O</td><td>745</td><td>C – H</td><td>413</td></tr><tr><td>C – C</td><td>347</td><td></td><td></td></tr></table><br>Biến thiên enthalpy (kJ) của phản ứng đốt cháy hợp chất hữu cơ X là", "correctAnswer": "C", "explanation": "Phản ứng đốt cháy hợp chất hữu cơ X:<br>$C_3H_6O(g) + 4O_2(g) \\xrightarrow{t^\\circ} 3CO_2(g) + 3H_2O(g)$<br>$\\Delta_rH_{298}^\\circ = 6E_b(C-H) + 2E_b(C-C) + E_b(C=O) + 4E_b(O=O) - 3[2E_b(C=O)] - 3[2E_b(O-H)]$<br>$= 6.413 + 2.347 + 745 + 4.498 - 3.2.745 - 3.2.467$<br>$= -1363$ kJ.", "options": ["+1363 kJ.", "−1734 kJ.", "−1363 kJ.", "+1784 kJ."]}, {"content": "Phản ứng đốt cháy chất hữu cơ X xảy ra như sau:<br>$X(g) + aO_2(g) \\rightarrow 2CO_2(g) + 3H_2O(l)$<br>$\\Delta_rH_{298}^\\circ = -1413$ kJ/mol<br>Biết nhiệt bay hơi của $H_2O$ ở 25°C là 44 kJ/mol, tổng năng lượng liên kết của tất cả các phân tử tham gia phản ứng là 4413 kJ/mol và năng lượng liên kết C=O là 745 kJ/mol. Năng lượng liên kết trung bình giữa O và H trong $H_2O(g)$ là", "correctAnswer": "B", "explanation": "Hướng dẫn giải:<br>Ta có:<br>$X(g) + aO_2(g) \\xrightarrow{\\Delta_1H} 2CO_2(g) + 3H_2O(l)$<br>$\\Delta_3H$ tương ứng với $2CO_2(g) + 3H_2O(g)$, với $\\Delta_2H$ là nhiệt bay hơi của nước.<br>$\\rightarrow \\Delta_3H = \\Delta_1H + \\Delta_2H = -1413 + 44 = -1369$ kJ<br>$\\Delta_3H = \\sum E_b(cđ) - [2.2.E_b(C=O)] - 3.2.E_b(O-H)$<br>$\\rightarrow -1369 = 4413 - 4.745 - 6.E_b(O-H)$<br>$\\rightarrow E_b(O-H) = 467$ kJ/mol.", "options": ["396 kJ/mol.", "467 kJ/mol.", "369 kJ/mol.", "784 kJ/mol."]}, {"content": "Phản ứng nào sau đây là phản ứng tỏa nhiệt?", "correctAnswer": "C", "explanation": "Phản ứng oxi hóa glucose trong cơ thể giải phóng nhiệt lượng → Phản ứng tỏa nhiệt.<br>Các phản ứng còn lại cần cung cấp nhiệt lượng để phản ứng xảy ra → Phản ứng thu nhiệt.", "options": ["Phản ứng nhiệt phân muối $KMnO_4$.", "Phản ứng phân hủy khí $NH_3$.", "Phản ứng oxi hóa glucose trong cơ thể.", "Phản ứng nhiệt phân muối $CaCO_3$."]}, {"content": "Chọn nội dung phù hợp nhất để điền vào chỗ trống sau:<br>Biến thiên enthalpy của phản ứng là……………", "correctAnswer": "A", "explanation": "Biến thiên enthalpy của phản ứng là nhiệt lượng tỏa ra hay thu vào của phản ứng ở điều kiện đẳng áp.", "options": ["nhiệt lượng tỏa ra hay thu vào của phản ứng ở điều kiện đẳng áp.", "nhiệt lượng tỏa ra của phản ứng ở điều kiện đẳng áp.", "nhiệt lượng thu vào của phản ứng ở điều kiện đẳng áp.", "nhiệt lượng tỏa ra hay thu vào của phản ứng ở điều kiện đẳng tích."]}, {"content": "Phản ứng nào sau đây là phản ứng thu nhiệt?", "correctAnswer": "B", "explanation": "Phản ứng có $\\Delta_rH > 0$ là phản ứng thu nhiệt<br>$\\rightarrow$ Chọn: $CaCO_3(s) \\xrightarrow{t^\\circ} CaO(s) + CO_2(g)$ &nbsp; $\\Delta_rH_{298}^\\circ = +176,0$ kJ.", "options": ["$2H_2(g) + O_2(g) \\rightarrow 2H_2O(l)$ &nbsp; $\\Delta_rH_{298}^\\circ = -571,6$ kJ", "$CaCO_3(s) \\xrightarrow{t^\\circ} CaO(s) + CO_2(g)$ &nbsp; $\\Delta_rH_{298}^\\circ = +176,0$ kJ", "$C_2H_4(g) + H_2(g) \\rightarrow C_2H_6(g)$ &nbsp; $\\Delta_rH_{298}^\\circ = -137,0$ kJ", "$2Na(s) + Cl_2(g) \\rightarrow 2NaCl(s)$ &nbsp; $\\Delta_rH_{298}^\\circ = -411,1$ kJ"]}, {"content": "Graphite (than chì) là một dạng thù hình của carbon, có ứng dụng làm ruột bút chì, lõi pin, điện cực trong bình điện phân... Cho phương trình nhiệt hóa học khi đốt cháy graphite:<br>$C(graphite) + O_2(g) \\xrightarrow{t^\\circ} CO_2(g)$ &nbsp; $\\Delta_rH_{298}^\\circ = -393,5$ kJ<br>Lượng nhiệt tỏa ra khi đốt cháy 6 gam graphite có giá trị là", "correctAnswer": "B", "explanation": "Từ phương trình nhiệt hóa học khi đốt cháy ta có:<br>Đốt cháy 12 gam graphite tỏa ra lượng nhiệt 393,5 kJ.<br>$\\rightarrow$ Lượng nhiệt tỏa ra khi đốt cháy 6 gam graphite là 196,75 kJ.", "options": ["176,34 kJ.", "196,75 kJ.", "128,64 kJ.", "393,50 kJ."]}, {"content": "Ở 25°C, đốt cháy hoàn toàn 3,6 gam hợp chất hữu cơ $C_5H_{12}$ ở thể khí bằng một lượng dư oxi trong một bom nhiệt lượng kế. Biết nhiệt cháy của $C_5H_{12}$ là −2080 kJ/mol. Sau phản ứng, nhiệt độ của hệ là 28°C. Khi đốt cháy gam 24 gam $CH_4$ trong bom nhiệt kế đó, nhiệt độ tăng thêm 34,7°C. Nhiệt cháy của $CH_4$ là", "correctAnswer": "C", "explanation": "Đốt 1 mol (72 gam) $C_5H_{12}$ tỏa ra lượng nhiệt là 2080 kJ.<br>Đốt 3,6 gam $C_5H_{12}$ tỏa ra lượng nhiệt là $\\dfrac{3,6.2080}{72} = 104$ kJ<br>Nhiệt dung của bom nhiệt lượng kế $C = \\dfrac{104}{3} = 34,667$ kJ/°C<br>Đốt 24 gam $CH_4$ tỏa ra lượng nhiệt là $34,667.34,7 \\approx 1203$ kJ<br>Đốt 1 mol (16 gam) $CH_4$ tỏa ra lượng nhiệt là $\\dfrac{16.1203}{24} = 802$ kJ<br>Nhiệt cháy của $CH_4$ là -802 kJ/mol.", "options": ["27,134 kJ/mol.", "34,667 kJ/mol.", "-802 kJ/mol.", "29,350 kJ/mol."]}, {"content": "Phát biểu nào sau đây đúng?", "correctAnswer": "A", "explanation": "Phát biểu đúng: Enthalpy tạo thành của một chất là nhiệt kèm theo phản ứng tạo thành 1 mol chất đó từ các đơn chất bền nhất.<br>Các phát biểu còn lại sai. Vì biến thiên enthalpy của phản ứng khác enthalpy tạo thành của một chất. Cụ thể:<br>- Biến thiên enthalpy của phản ứng là nhiệt lượng tỏa ra hay thu vào của một phản ứng hóa học trong quá trình đẳng áp (áp suất không đổi).<br>- Enthalpy tạo thành của một chất là nhiệt kèm theo phản ứng tạo thành 1 mol chất đó từ các đơn chất bền nhất.<br>- Đơn vị của biến thiên enthalpy (ví dụ kJ) khác đơn vị của enthalpy tạo thành (ví dụ kJ/mol).", "options": ["Enthalpy tạo thành của một chất là nhiệt kèm theo phản ứng tạo thành 1 mol chất đó từ các đơn chất bền nhất.", "Enthalpy tạo thành của một chất là nhiệt lượng tỏa ra hay thu vào của một phản ứng hóa học trong quá trình đẳng áp (áp suất không đổi).", "Biến thiên enthalpy của phản ứng là enthalpy tạo thành của một chất.", "Biến thiên enthalpy của phản ứng và enthalpy tạo thành của một chất có cùng đơn vị đo."]}, {"content": "Công thức tính nhiệt của phản ứng từ enthalpy tạo thành là", "correctAnswer": "A", "explanation": "Công thức tính nhiệt của phản ứng từ enthalpy tạo thành là $\\Delta_rH_{298}^\\circ = \\sum \\Delta_fH_{298}^\\circ(sp) - \\sum \\Delta_fH_{298}^\\circ(cđ)$.", "options": ["$\\Delta_rH_{298}^\\circ = \\sum \\Delta_fH_{298}^\\circ(sp) - \\sum \\Delta_fH_{298}^\\circ(cđ)$", "$\\Delta_rH_{298}^\\circ = \\sum \\Delta_fH_{298}^\\circ(cđ) - \\sum \\Delta_fH_{298}^\\circ(sp)$", "$\\Delta_rH_{298}^\\circ = \\sum \\Delta_fH_{298}^\\circ(sp) + \\sum \\Delta_fH_{298}^\\circ(cđ)$", "$\\Delta_rH_{298}^\\circ = -\\sum \\Delta_fH_{298}^\\circ(sp) - \\sum \\Delta_fH_{298}^\\circ(cđ)$"]}, {"content": "Biết nhiệt tạo thành chuẩn của $NH_3$ bằng -46 kJ/mol. Cho phản ứng:<br>$N_2(g) + 3H_2(g) \\rightarrow 2NH_3(g)$<br>Khi tổng hợp được 1,7 tấn $NH_3$ thì", "correctAnswer": "B", "explanation": "$\\Delta_rH_{298}^\\circ = 2\\Delta_fH_{298}^\\circ(NH_3(g)) - [\\Delta_fH_{298}^\\circ(N_2(g)) + 3\\Delta_fH_{298}^\\circ(H_2(g))]$<br>$= 2.(-46) - (0 + 3.0) = -92$ kJ.<br>Khi tổng hợp được 1,7 tấn $= 1,7.10^6$ g $NH_3$ thì nhiệt lượng tỏa ra là $\\dfrac{1,7.10^6}{2.17}.(-92) = 4,6.10^6$ kJ.", "options": ["toả ra nhiệt lượng $5,7.10^6$ kJ.", "toả ra nhiệt lượng $4,6.10^6$ kJ.", "thu vào nhiệt lượng $2,6.10^6$ kJ.", "thu vào nhiệt lượng $1,7.10^6$ kJ."]}, {"content": "Từ quặng sắt chứa $FeS_2$, người ta tạo ra $Fe_2O_3$ theo phản ứng sau:<br>$4FeS_2(s) + 11O_2(g) \\xrightarrow{t^\\circ} 2Fe_2O_3(s) + 8SO_2(g)$ &nbsp; $\\Delta_rH_{298}^\\circ = -3313,8$ kJ<br>Biết nhiệt tạo thành chuẩn của $FeS_2(s)$, $Fe_2O_3(s)$, $SO_2(g)$ lần lượt là -177,9 kJ/mol; -825,5 kJ/mol; -296,8 kJ/mol. Khi có 16 gam $Fe_2O_3$ tạo thành thì nhiệt lượng giải phóng ra là", "correctAnswer": "D", "explanation": "$\\Delta_rH_{298}^\\circ = 2\\Delta_fH_{298}^\\circ(Fe_2O_3(s)) + 8\\Delta_fH_{298}^\\circ(SO_2(g)) - 4\\Delta_fH_{298}^\\circ(FeS_2(s)) - 11\\Delta_fH_{298}^\\circ(O_2(g))$<br>$= 2.(-825,5) + 8.(-296,8) - 4.(-177,9) - 11.0$<br>$= -3313,8$ kJ/mol.<br>$n_{Fe_2O_3} = \\dfrac{16}{160} = 0,1$ mol<br>Khi có 16 gam $Fe_2O_3$ tạo thành thì nhiệt lượng giải phóng ra là $\\dfrac{3313,8}{2}.0,1 = 165,69$ kJ.", "options": ["237,24 kJ/mol.", "441,10 kJ/mol.", "331,38 kJ/mol.", "165,69 kJ/mol."]}, {"content": "So sánh tốc độ của 2 phản ứng sau (thực hiện ở cùng nhiệt độ):<br>Zn (bột) + dung dịch $CuSO_4$ 1M (1)<br>Zn (hạt) + dung dịch $CuSO_4$ 1M (2)<br>Kết quả thu được là", "correctAnswer": "A", "explanation": "Ở thí nghiệm (1) kẽm dùng ở dạng bột nên diện tích tiếp xúc lớn khi dùng kẽm ở dạng hạt nên tốc độ phản ứng (1) xảy ra nhanh hơn.", "options": ["tốc độ phản ứng (1) nhanh hơn tốc độ phản ứng (2).", "tốc độ phản ứng (2) nhanh hơn tốc độ phản ứng (1).", "tốc độ phản ứng xảy ra như nhau.", "không xác định được."]}, {"content": "Phát biểu nào sau đây là đúng về xúc tác?", "correctAnswer": "B", "explanation": "Chất xúc tác làm tăng tốc độ của phản ứng hóa học, nhưng vẫn bảo toàn về chất và lượng khi phản ứng kết thúc.", "options": ["Xúc tác giúp làm tăng năng lượng hoạt hóa của phản ứng.", "Khối lượng xúc tác không thay đổi sau phản ứng.", "Xúc tác không tương tác với các chất trong quá trình phản ứng.", "Xúc tác kết hợp với sản phẩm phản ứng tạo thành hợp chất bền."]}, {"content": "Các enzyme là chất xúc tác, có chức năng", "correctAnswer": "A", "explanation": "Chất xúc tác làm tăng tốc độ của phản ứng hóa học (cụ thể là làm giảm năng lượng hoạt hóa của phản ứng) nhưng vẫn bảo toàn về chất và lượng khi phản ứng kết thúc.", "options": ["giảm năng lượng hoạt hoá của phản ứng.", "tăng năng lượng hoạt hoá của phản ứng.", "tăng nhiệt độ của phản ứng.", "giảm nhiệt độ của phản ứng."]}, {"content": "Khi cho cùng một lượng nhôm vào cốc đựng dung dịch axit HCl 0,1M, tốc độ phản ứng sẽ lớn nhất khi dùng nhôm ở dạng nào sau đây?", "correctAnswer": "B", "explanation": "Khi cho cùng một lượng nhôm vào cốc đựng dung dịch axit HCl 0,1M, tốc độ phản ứng sẽ lớn nhất khi dùng nhôm ở dạng bột mịn, khuấy đều. Khi đó diện tích tiếp xúc của nhôm với axit là lớn nhất → Tốc độ phản ứng lớn nhất.", "options": ["Dạng viên nhỏ.", "Dạng bột mịn, khuấy đều.", "Dạng tấm mỏng.", "Dạng nhôm dây."]}, {"content": "Khi tăng nhiệt độ thì tốc độ phản ứng hóa học", "correctAnswer": "C", "explanation": "Khi tăng nhiệt độ thì tốc độ phản ứng hóa học tăng.", "options": ["giảm rồi tăng.", "tăng rồi giảm.", "tăng.", "giảm."]}, {"content": "Trong phòng thí nghiệm, khí $SO_2$ có thể được điều chế từ muối $Na_2SO_3$ với dung dịch $H_2SO_4$. Tốc độ thoát khí $SO_2$ sẽ nhanh hơn nếu áp dụng biện pháp nào sau đây?", "correctAnswer": "D", "explanation": "Tốc độ thoát khí sẽ nhanh hơn nếu: Đun nóng hỗn hợp (yếu tố nhiệt độ) và sử dụng dung dịch $H_2SO_4$ đặc (yếu tố nồng độ).", "options": ["Đun nóng hỗn hợp và sử dụng muối ở dạng hạt", "Làm lạnh hỗn hợp và sử dụng dung dịch $H_2SO_4$ đặc", "Sử dụng muối ở dạng bột và làm lạnh hỗn hợp", "Đun nóng hỗn hợp và sử dụng dung dịch $H_2SO_4$ đặc"]}, {"content": "Xét công thức Van't Hoff $\\dfrac{v_{t_2}}{v_{t_1}} = \\gamma^{\\frac{t_2-t_1}{10}}$<br>Trong công thức trên, $v_{t_2}$ là", "correctAnswer": "A", "explanation": "Xét công thức Van't Hoff $\\dfrac{v_{t_2}}{v_{t_1}} = \\gamma^{\\frac{t_2-t_1}{10}}$<br>Trong công thức trên, $v_{t_2}$ là tốc độ của phản ứng tại nhiệt độ $t_2$.", "options": ["tốc độ của phản ứng tại nhiệt độ $t_2$.", "tốc độ của phản ứng tại nhiệt độ $t_1$.", "kí hiệu nhiệt độ của phản ứng.", "hệ số nhiệt độ."]}, {"content": "Xét các phản ứng xảy ra trong bình kín:<br>$2CO(g) + O_2(g) \\rightarrow 2CO_2(g)$ (1)<br>$NH_4Cl(s) \\rightarrow NH_3(g) + HCl(g)$ (2)<br>$CaCO_3(s) \\rightarrow CaO(s) + CO_2(g)$ (3)<br>Yếu tố áp suất ảnh hưởng đến tốc độ của phản ứng", "correctAnswer": "B", "explanation": "Áp suất ảnh hưởng đến tốc độ phản ứng đối với chất phản ứng là chất khí, nên yếu tố áp suất sẽ ảnh hưởng đến tốc độ của phản ứng (1) vì CO và $O_2$ đều là chất khí.", "options": ["(2).", "(1).", "(1) và (2).", "(3)."]}, {"content": "Khi nhiệt độ phòng là 25 °C, cho 10 g đá vôi (dạng viên) vào cốc đựng 100 g dung dịch HCl loãng và nhanh chóng cho lên một cân điện tử. Đọc giá trị khối lượng cốc tại thời điểm ban đầu và sau 1 phút. Lặp lại thí nghiệm khi nhiệt độ phòng là 35 °C. Kết quả thí nghiệm được ghi trong bảng sau:<br><table border=\"1\" cellpadding=\"6\" cellspacing=\"0\"><tr><th rowspan=\"2\">STT</th><th rowspan=\"2\">Nhiệt độ (°C)</th><th colspan=\"2\">Khối lượng cốc (g)</th></tr><tr><th>Thời điểm đầu</th><th>Sau 1 phút</th></tr><tr><td>1</td><td>25</td><td>235,40</td><td>235,13</td></tr><tr><td>2</td><td>35</td><td>235,78</td><td>235,21</td></tr></table><br>Hệ số nhiệt độ của phản ứng là", "correctAnswer": "A", "explanation": "$CaCO_3 + 2HCl \\rightarrow CaCl_2 + CO_2 + H_2O$<br>x &nbsp;→&nbsp; x → x &nbsp;(mol)<br>- Tại thời điểm 25 °C:<br>+ Khối lượng cốc giảm $= m_{CO_2} = 44x = 235,40 - 235,13$<br>$\\rightarrow x = 6,14.10^{-3}$ mol<br>+ Tốc độ phản ứng ở 25 °C là $v_{tb} = \\dfrac{\\Delta n_{CO_2}}{\\Delta t} = \\dfrac{6,14.10^{-3}}{1} = 6,14.10^{-3}$ mol/min<br>- Tại thời điểm 35 °C<br>+ Khối lượng cốc giảm $= m_{CO_2} = 44x = 235,78 - 235,21$<br>$\\rightarrow x = 0,013$ mol<br>+ Tốc độ phản ứng ở 35 °C là $v_{tb} = \\dfrac{\\Delta n_{CO_2}}{\\Delta t} = \\dfrac{0,013}{1} = 0,013$ mol/min<br>- Hệ số nhiệt độ của phản ứng là $\\gamma = \\dfrac{v_{35}}{v_{25}} = \\dfrac{0,013}{6,14.10^{-3}} = 2,12$.", "options": ["2,12.", "4,24.", "1,01.", "3,02."]}, {"content": "Xét phản ứng: aA + bB → cC + dD<br>Biểu thức định luật tác dụng khối lượng của phản ứng có dạng $v = k.(C_A)^a.(C_B)^b$<br>Bậc của phản ứng có giá trị bằng", "correctAnswer": "C", "explanation": "Bậc của phản ứng có giá trị bằng a + b.", "options": ["a + b + c", "a + b + c + d", "a + b.", "a – b."]}, {"content": "Phosgen ($COCl_2$) là một chất độc hoá học được sử dụng trong chiến tranh thế giới thứ nhất. Phản ứng tổng hợp phosgen như sau: $CO + Cl_2 \\rightarrow COCl_2$.<br>Biểu thức tốc độ phản ứng có dạng: $v = k.C_{CO}.C_{Cl_2}^{\\frac{3}{2}}$<br>Nếu tăng nồng độ CO lên 8 lần thì tốc độ phản ứng", "correctAnswer": "A", "explanation": "- Dựa theo biểu thức tốc độ tức thời ta có:<br>$v = k.C_{CO}.C_{Cl_2}^{\\frac{3}{2}}$<br>- Khi nồng độ CO tăng 8 lần ta có:<br>$v' = k.8.C_{CO}.C_{Cl_2}^{\\frac{3}{2}} = 8v$<br>$\\rightarrow$ Tốc độ phản ứng tăng 8 lần.", "options": ["tăng 8 lần.", "tăng 4 lần.", "giảm 8 lần.", "giảm 4 lần."]}, {"content": "Tốc độ phản ứng là", "correctAnswer": "C", "explanation": "Tốc độ phản ứng là: đại lượng đặc trưng cho sự thay đổi nồng độ của chất đầu hoặc sản phẩm trong một đơn vị thời gian.", "options": ["đại lượng đặc trưng cho sự thay đổi nồng độ của sản phẩm trong một đơn vị thời gian.", "đại lượng đặc trưng cho sự thay đổi nồng độ của chất đầu trong một đơn vị thời gian.", "đại lượng đặc trưng cho sự thay đổi nồng độ của chất đầu hoặc sản phẩm trong một đơn vị thời gian.", "độ biến thiên lượng chất của các chất phản ứng trong một đơn vị thời gian."]}, {"content": "Cho phản ứng phân hủy:<br>$N_2O_5(g) \\rightarrow N_2O_4(g) + \\dfrac{1}{2}O_2(g)$<br>Biểu thức tính tốc độ trung bình của phản ứng là", "correctAnswer": "B", "explanation": "Biểu thức tốc độ trung bình của phản ứng:<br>$v_{tb} = -\\dfrac{\\Delta C_{N_2O_5}}{\\Delta t} = \\dfrac{\\Delta C_{N_2O_4}}{\\Delta t} = \\dfrac{2.\\Delta C_{O_2}}{\\Delta t}$.", "options": ["$v_{tb} = -\\dfrac{\\Delta C_{N_2O_5}}{\\Delta t} = -\\dfrac{\\Delta C_{N_2O_4}}{\\Delta t} = -\\dfrac{2.\\Delta C_{O_2}}{\\Delta t}$", "$v_{tb} = -\\dfrac{\\Delta C_{N_2O_5}}{\\Delta t} = \\dfrac{\\Delta C_{N_2O_4}}{\\Delta t} = \\dfrac{2.\\Delta C_{O_2}}{\\Delta t}$", "$v_{tb} = -\\dfrac{\\Delta C_{N_2O_5}}{\\Delta t} = \\dfrac{\\Delta C_{N_2O_4}}{\\Delta t} = \\dfrac{1}{2}.\\dfrac{\\Delta C_{O_2}}{\\Delta t}$", "$v_{tb} = \\dfrac{\\Delta C_{N_2O_5}}{\\Delta t} = -\\dfrac{\\Delta C_{N_2O_4}}{\\Delta t} = -\\dfrac{1}{2}.\\dfrac{\\Delta C_{O_2}}{\\Delta t}$"]}, {"content": "Thả 1 mảnh magnesium có khối lượng 0,1 g vào dung dịch HCl loãng. Tốc độ trung bình của phản ứng là 0,02 g/s. Sau bao lâu thì mảnh magnesium tan hết?", "correctAnswer": "C", "explanation": "Phản ứng: $Mg + 2HCl \\rightarrow MgCl_2 + H_2$<br>Ta có: $v_{tb} = -\\dfrac{0-0,1}{\\Delta t} \\leftrightarrow 0,02 = -\\dfrac{0-0,1}{\\Delta t} \\rightarrow \\Delta t = 5$ s.", "options": ["4 giây.", "3 giây.", "5 giây.", "6 giây."]}, {"content": "Hai phương trình hóa học xảy ra với cùng một lượng $Cl_2$ như sau:<br>$Mg(s) + Cl_2(g) \\rightarrow MgCl_2(s)$ (1)<br>$2Na(s) + Cl_2(g) \\rightarrow 2NaCl(s)$ (2)<br>Sau 1 phút lượng $MgCl_2$ được tạo ra là 2,85 gam. Nếu tốc độ trung bình phản ứng (2) tương đương phản ứng (1) thì lượng Na đã phản ứng sau 1 phút là", "correctAnswer": "B", "explanation": "$n_{MgCl_2} = 0,03$ mol.<br>$\\bar{v}_{(1)} = \\dfrac{\\Delta n_{MgCl_2}}{\\Delta t} = \\dfrac{0,03-0}{60} = 5.10^{-4}$ mol/s<br>$\\bar{v}_{(2)} = -\\dfrac{1}{2}.\\dfrac{\\Delta n_{Na}}{\\Delta t}$<br>$\\rightarrow -\\dfrac{1}{2}.\\dfrac{\\Delta n_{Na}}{\\Delta t} = 5.10^{-4} \\rightarrow \\Delta n_{Na} = -0,06$ mol<br>$\\rightarrow$ Lượng Na đã phản ứng sau 1 phút là $23.0,06 = 1,38$ gam.", "options": ["0,23 gam.", "1,38 gam.", "0,69 gam.", "2,76 gam."]}, {"content": "Cho phản ứng: $CO(g) + H_2O(g) \\rightarrow CO_2(g) + H_2(g)$<br>Biểu thức định luật tác dụng khối lượng của phản ứng có dạng $v = k.C_{CO}.C_{H_2O}$<br>Phản ứng có bậc", "correctAnswer": "A", "explanation": "Biểu thức định luật tác dụng khối lượng của phản ứng có dạng $v = k.C_{CO}.C_{H_2O}$<br>$\\rightarrow$ Phản ứng bậc 2.", "options": ["2.", "3.", "1.", "4."]}] } }, { title: "Nguyên tố nhóm halogen và hợp chất", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { questions: [{"content": "Phát biểu nào sau đây không đúng khi nói về phản ứng của đơn chất halogen với hydrogen?", "options": ["Các phản ứng đều phát nhiệt mạnh và kèm hiện tượng nổ.", "Phản ứng giữa fluorine với hydrogen diễn ra mãnh liệt nhất.", "Điều kiện và mức độ phản ứng phù hợp với xu hướng giảm dần tính oxi hóa từ fluorine đến iodine.", "Do hợp chất hydrogen iodide sinh ra kém bền (giá trị năng lượng liên kết nhỏ) nên phản ứng giữa iodine với hydrogen là phản ứng hai chiều."], "correctAnswer": "A", "explanation": "Phát biểu sai: Các phản ứng đều phát nhiệt mạnh và kèm hiện tượng nổ.<br>Vì chỉ có phản ứng giữa $F_2$ và $Cl_2$ với $H_2$ mới gây nổ. Còn phản ứng giữa $H_2$ và $Br_2$ cần đun nóng, phản ứng diễn ra chậm, không gây nổ; phản ứng giữa $I_2$ và $H_2$ cần đun nóng để diễn ra, phản ứng là thuận nghịch (theo 2 chiều)."}, {"content": "Cho phương trình phản ứng sau:<br>$Cl_2 + KOH \\xrightarrow{>70^\\circ C} KCl + KClO_3 + H_2O$<br>Sau khi cân bằng, tổng hệ số các chất trong phương trình trên là", "options": ["21.", "18.", "12.", "15."], "correctAnswer": "B", "explanation": "$\\overset{0}{Cl_2} + 2e \\rightarrow 2\\overset{-1}{Cl}$ (×5)<br>$\\overset{0}{Cl_2} \\rightarrow 2\\overset{+5}{Cl} + 10e$ (×1)<br>$3Cl_2 + 6KOH \\xrightarrow{>70^\\circ C} 5KCl + KClO_3 + 3H_2O$<br>Tổng hệ số các chất sau khi cân bằng là $3 + 6 + 5 + 1 + 3 = 18$."}, {"content": "Cho phương trình phản ứng điều chế $Cl_2$ như sau:<br>HCl đặc + $KMnO_4 \\rightarrow KCl + MnCl_2 + Cl_2 + H_2O$<br>Sau khi cân bằng phương trình với số nguyên, tối giản; hệ số của HCl là:", "options": ["4.", "8.", "10.", "16."], "correctAnswer": "D", "explanation": "$16HCl$ đặc $+ 2KMnO_4 \\rightarrow 2KCl + 2MnCl_2 + 5Cl_2 + 8H_2O$"}, {"content": "Trong bảng tuần hoàn các nguyên tố hóa học, nguyên tố chlorine nằm ở", "options": ["chu kì 2, nhóm VIIA.", "chu kì 3, nhóm VIIA.", "chu kì 2, nhóm VIA.", "chu kì 3, nhóm VIA."], "correctAnswer": "B", "explanation": "Trong bảng tuần hoàn, nguyên tố chlorine nằm ở chu kì 3, nhóm VIIA."}, {"content": "Iodine là nguyên tố vi lượng cần thiết cho dinh dưỡng của con người. Thiếu iodine có thể gây nên tác hại cho sức khỏe như gây bệnh bướu cổ, thiếu năng trí tuệ. Biết rằng iodine nằm ở chu kì 5, nhóm VIIA. Cấu hình electron lớp ngoài cùng của nguyên tử nguyên tố trên là", "options": ["$5p^7$.", "$5s^2 5p^5$.", "$[Kr]4d^{10}5s^2 5p^5$.", "$[Kr]\\ 4d^{10}5p^7$."], "correctAnswer": "B", "explanation": "Iodine nằm ở chu kì 5, nhóm VIIA nên có cấu hình electron lớp ngoài cùng là $5s^2 5p^5$.<br>Chú ý: cấu hình electron của nguyên tử iodine là $[Kr]4d^{10}5s^2 5p^5$."}, {"content": "Trong nhóm halogen, từ fluorine đến iodine, bán kính nguyên tử biến đổi như thế nào?", "options": ["Giảm dần.", "Không đổi.", "Tăng dần.", "Tuần hoàn."], "correctAnswer": "C", "explanation": "Trong cùng 1 nhóm, theo chiều tăng dần của điện tích hạt nhân, bán kính nguyên tử tăng dần.<br>Xét nhóm VIIA, đi từ trên xuống dưới theo thứ tự F, Cl, Br, I thì bán kính nguyên tử tăng dần."}, {"content": "Ở điều kiện thường, đơn chất halogen nào sau đây tồn tại ở trạng thái lỏng?", "options": ["fluorine.", "bromine.", "iodine.", "chlorine."], "correctAnswer": "B", "explanation": "Ở điều kiện thường:<br>- Fluorine và chlorine tồn tại ở trạng thái khí<br>- Bromine tồn tại ở trạng thái lỏng<br>- Iodine tồn tại ở trạng thái rắn."}, {"content": "Rong biển là một nguồn thực phẩm giàu dinh dưỡng, và là một trong những nguồn iodine tự nhiên tốt nhất. Theo Viện Y tế Quốc gia Mỹ, rong biển Kombu (hay tảo bẹ Kombu) có thể chứa tới 2984 µg iodine trên mỗi tấm rong biển nặng 1 g, đây là loại rong biển chứa hàm lượng iodine cao nhất. Biết 1 µg = $10^{-6}$g. Phần trăm khối lượng iodine trong loại rong biển trên là", "options": ["0,002984 %.", "0,2984%.", "2,984%.", "29,84%."], "correctAnswer": "B", "explanation": "Đổi 2984 µg $= 2984.10^{-6} = 0,002984$ g.<br>Phần trăm khối lượng iodine trong loại rong biển trên là:<br>$\\%m_I = 0,002984 : 1.100\\% = 0,2984\\%$."}, {"content": "Khi hình thành liên kết với kim loại, nguyên tử halogen (X) thường có xu hướng", "options": ["cho 2 electron để tạo ion âm ($X^{2-}$).", "nhận 2 electron để tạo ion âm ($X^{2-}$).", "cho 1 electron để tạo ion âm ($X^-$).", "nhận 1 electron để tạo ion âm ($X^-$)."], "correctAnswer": "D", "explanation": "Do mỗi nguyên tử halogen có 7 electron, nên có xu hướng nhận hoặc góp chung 1 electron để lớp vỏ bền vững chứa 8 electron.<br>Khi liên kết với kim loại, các nguyên tử halogen thường nhận 1 electron để tạo ion âm ($X^-$)."}, {"content": "Số oxi hoá cao nhất mà nguyên tử chlorine thể hiện được trong các hợp chất là", "options": ["−1.", "+7.", "+5.", "+1."], "correctAnswer": "B", "explanation": "Số oxi hoá cao nhất mà nguyên tử chlorine thể hiện được trong các hợp chất là +7."}, {"content": "Phương trình hóa học nào sau đây viết đúng?", "options": ["$Na + F_2 \\xrightarrow{t^\\circ} NaF$.", "$2Mg + Cl_2 \\xrightarrow{t^\\circ} 2MgCl$.", "$2Al + 3I_2 \\xrightarrow{H_2O} 2AlI_3$.", "$Fe + Br_2 \\xrightarrow{t^\\circ} FeBr_2$."], "correctAnswer": "C", "explanation": "Phương trình đúng: $2Al + 3I_2 \\xrightarrow{H_2O} 2AlI_3$<br>Các phương trình khác sai, vì đúng phải là:<br>$2Na + F_2 \\xrightarrow{t^\\circ} 2NaF$ (sai do chưa cân bằng)<br>$Mg + Cl_2 \\xrightarrow{t^\\circ} MgCl_2$ (sai sản phẩm)<br>$2Fe + 3Br_2 \\xrightarrow{t^\\circ} 2FeBr_3$ (sai sản phẩm)"}, {"content": "Hiện tượng xảy ra khi cho dung dịch $AgNO_3$ tác dụng với dung dịch NaBr là", "options": ["Có khí mùi hắc thoát ra.", "Dung dịch có màu vàng nhạt.", "Xuất hiện kết tủa màu vàng nhạt.", "Xuất hiện kết tủa trắng."], "correctAnswer": "C", "explanation": "$AgNO_3 + NaBr \\rightarrow AgBr$ (kết tủa vàng nhạt) $+ NaNO_3$"}, {"content": "Cho m gam X gồm Fe, FeO, $Fe_3O_4$, $Fe_2O_3$ vào 400 ml dung dịch HCl 2M, sau phản ứng thu được 2,479 lít $H_2$ (đkc), dung dịch Y và 2,8 gam Fe không tan. Biết rằng Fe có thể tác dụng với dung dịch $FeCl_3$ để tạo thành dung dịch $FeCl_2$. Giá trị của m là:", "options": ["27,2.", "25,2.", "22,4.", "30,0."], "correctAnswer": "D", "explanation": "Sơ đồ phản ứng: m g {Fe, FeO, $Fe_2O_3$, $Fe_3O_4$} $+ 0,8$ mol HCl $\\rightarrow$ dd Y {$FeCl_2$, $H_2O$} $+ 0,1$ mol $H_2$ + 2,8 g Fe.<br>Sản phẩm thu được có Fe dư nên dung dịch Y chỉ chứa $FeCl_2$.<br>$n_{HCl} = 0,8$ mol $\\rightarrow n_{FeCl_2} = 0,4$ mol.<br>Toàn bộ O trong oxide đi về $H_2O$ nên $n_O = n_{H_2O} = \\dfrac{0,8 - 0,1.2}{2} = 0,3$ mol.<br>Bảo toàn nguyên tố Fe: $\\sum n_{Fe}$(ban đầu) $= 0,4 + \\dfrac{2,8}{56} = 0,45$ mol.<br>$\\rightarrow m_X = m_{Fe} + m_O = 0,45.56 + 0,3.16 = 30$ gam."}, {"content": "Ở trạng thái lỏng, giữa các phân tử hydrogen halide nào sau đây tạo được liên kết hydrogen mạnh?", "options": ["HCl.", "HI.", "HF.", "HBr."], "correctAnswer": "C", "explanation": "Liên kết hydrogen là một loại liên kết yếu, được hình thành giữa nguyên tử H (đã liên kết với một nguyên tử có độ âm điện lớn, thường là F, O, N) với một nguyên tử khác có độ âm điện lớn (thường là F, O, N) còn cặp electron hóa trị chưa tham gia liên kết<br>$\\rightarrow$ HF tạo được liên kết hydrogen mạnh."}, {"content": "Tính acid của dung dịch hydrohalic acid tăng dần theo thứ tự", "options": ["HF < HCl < HBr < HI.", "HCl < HF < HI < HBr.", "HI < HCl < HBr < HF.", "HBr < HCl < HF < HI."], "correctAnswer": "A", "explanation": "Bán kính nguyên tử của nhóm halogen tăng dần từ fluorine đến iodine $\\rightarrow$ Khoảng cách giữa nguyên tử H và nguyên tử halogen tăng dần $\\rightarrow$ Nguyên tử H có độ linh động tăng dần $\\rightarrow$ Tính acid tăng dần theo thứ tự: HF < HCl < HBr < HI."}, {"content": "Đặt cốc thuỷ tinh lên cân, chỉnh cân về số 0, rót vào cốc dung dịch HCl 1 M đến khối lượng 100 g. Thêm tiếp 1 lượng bột magnesium vào cốc, khi không còn khí thoát ra, cân thể hiện giá trị 105,5 g. Số mol khí hydrogen được tạo ra là", "options": ["0,25 mol.", "0,35 mol.", "0,45 mol.", "0,15 mol."], "correctAnswer": "A", "explanation": "Đặt $n_{Mg} = x$ mol<br>$Mg + 2HCl \\rightarrow MgCl_2 + H_2$<br>x $\\rightarrow$ x mol<br>Áp dụng định luật bảo toàn khối lượng ta có: $24x + 100 = 105,5 + 2x$<br>$\\rightarrow x = 0,25$ mol.<br>Số mol khí hydrogen được tạo ra là 0,25 mol."}, {"content": "Hydrochloric acid được dùng để đánh sạch lớp gỉ đồng màu xanh gồm hydroxide và muối carbonate của một tấm đồng trước khi sơn.<br>Cho các phản ứng:<br>(1) $Cu(OH)_2 + 2HCl \\rightarrow CuCl_2 + H_2O$<br>(2) $CuCO_3 + 2HCl \\rightarrow CuCl_2 + CO_2 + H_2O$<br>(3) $CuO + 2HCl \\rightarrow CuCl_2 + H_2O$<br>(4) $2Cu + O_2 \\xrightarrow{t^\\circ} 2CuO$<br>Các phản ứng phù hợp với quá trình làm sạch lớp gỉ đồng bằng HCl là", "options": ["(1) và (2).", "(3) và (4).", "(1) và (3).", "(2) và (4)."], "correctAnswer": "A", "explanation": "Hydroxide và muối carbonate của đồng là $Cu(OH)_2$ và $CuCO_3$<br>$\\rightarrow$ Các phản ứng xảy ra là (1) và (2)."}, {"content": "Có 3 lọ mất nhãn chứa 3 chất riêng biệt HCl, NaCl, $HNO_3$. Để nhận biết các chất ta có thể", "options": ["dùng $AgNO_3$ trước và giấy quỳ sau.", "chỉ dùng $AgNO_3$.", "dùng phenolphtalein trước, $AgNO_3$ sau.", "chỉ dùng quỳ tím"], "correctAnswer": "A", "explanation": "- Khi dùng $AgNO_3$ trước, có hai ống nghiệm xuất hiện kết tủa trắng là HCl, NaCl nên nhận được $HNO_3$<br>$AgNO_3 + HCl \\rightarrow AgCl \\downarrow + HNO_3$<br>$AgNO_3 + NaCl \\rightarrow AgCl \\downarrow + NaNO_3$<br>- Nhúng quỳ tím vào hai ống nghiệm chứa HCl, NaCl, chất trong ống nghiệm làm quỳ tím hóa đỏ là HCl, không đổi màu là NaCl."}, {"content": "Hoà tan hoàn toàn 25,12 gam hỗn hợp Mg, Al, Fe trong dung dịch HCl dư thu được 1,2 gam khí $H_2$ và m gam muối. Giá trị của m là", "options": ["67,72.", "46,42.", "68,92.", "47,02."], "correctAnswer": "A", "explanation": "$Mg + 2HCl \\rightarrow MgCl_2 + H_2$<br>$2Al + 6HCl \\rightarrow 2AlCl_3 + 3H_2$<br>$Fe + 2HCl \\rightarrow FeCl_2 + H_2$<br>$n_{H_2} = 0,6$ mol $\\rightarrow n_{HCl} = 2n_{H_2} = 1,2$ mol<br>BTKL: $m_{KL} + m_{HCl} = m_{muối} + m_{H_2} \\rightarrow m_{muối} = 25,12 + 1,2.36,5 - 0,6.2 = 67,72$ gam."}, {"content": "Nung nóng 16,8 gam hỗn hợp gồm Cu, Fe, Zn với 1 lượng dư khí $O_2$, đến khi các phản ứng xảy ra hoàn toàn, thu được 23,2 gam chất rắn X. Thể tích dung dịch HCl 2M vừa đủ để phản ứng với chất rắn X là", "options": ["400 ml.", "200 ml.", "800 ml.", "600 ml."], "correctAnswer": "A", "explanation": "16,8 (gam) {Cu, Fe, Zn} $+ O_2 \\rightarrow$ 23,2 (gam) {CuO, $Fe_3O_4$, ZnO} $+ HCl \\rightarrow$ {$CuCl_2$, $FeCl_3$, $ZnCl_2$, $FeCl_2$} $+ H_2O$<br>BTKL: $m_{KL} + m_{O_2} = m_{oxide} \\rightarrow n_{O_2} = 0,2$ mol.<br>Nhận thấy lượng $O_2$ phản ứng chuyển hết vào oxide. Oxide tác dụng với HCl thì lượng oxygen được chuyển hết vào $H_2O$.<br>Bảo toàn nguyên tố O: $n_{H_2O} = 2n_{O_2} = 0,4$ mol.<br>Bảo toàn nguyên tố H: $n_{HCl} = 2n_{H_2O} = 0,8$ mol.<br>$V_{HCl} = \\dfrac{0,8}{2} = 0,4$ lít = 400 ml."}, {"content": "Cho một số ứng dụng sau:<br>(1) Xử lí môi trường.<br>(2) Điều chế khí chlorine trong phòng thí nghiệm.<br>(3) Làm giàu Uranium.<br>(4) Sản xuất dược phẩm.<br>Số ứng dụng của hydrogen fluoride là", "options": ["1.", "2.", "3.", "4."], "correctAnswer": "B", "explanation": "Các ứng dụng của hydrogen fluoride là: (3) và (4).<br>Các ứng dụng (1), (2) là của hydrogen chloride."}, {"content": "Phương trình phản ứng điều chế HF là", "options": ["$PF_3 + 3H_2O \\rightarrow H_3PO_3 + 3HF$", "$CaF_{2(s)} + H_2SO_{4(conc)} \\xrightarrow{t^\\circ} CaSO_4 + 2HF_{(g)}$", "$OF_2 + H_2O \\xrightarrow{t^\\circ} O_2 + 2HF$", "$SF_4 + 2H_2O \\xrightarrow{t^\\circ} SO_2 + 4HF$"], "correctAnswer": "B", "explanation": "Phương trình phản ứng điều chế HF là<br>$CaF_{2(s)} + H_2SO_{4(conc)} \\xrightarrow{t^\\circ} CaSO_4 + 2HF_{(g)}$"}, {"content": "Phương pháp sulfate dùng để điều chế các acid", "options": ["HF và HI.", "HCl và HBr.", "HBr và HI.", "HF và HCl."], "correctAnswer": "D", "explanation": "Phương pháp sulfate dùng để điều chế các acid HF và HCl. Các phản ứng:<br>$2NaCl_{(s)} + H_2SO_{4(conc)} \\xrightarrow{\\geq 400^\\circ C} Na_2SO_{4(aq)} + 2HCl_{(g)}$<br>$CaF_{2(s)} + H_2SO_{4(conc)} \\xrightarrow{t^\\circ} CaSO_4 + 2HF_{(g)}$<br>HBr và HI không được điều chế bằng phương pháp này, do chúng có phản ứng với $H_2SO_4$ đặc nên không thu được HBr và HI."}, {"content": "Cho 0,2 mol khí $H_2$ tác dụng với lượng dư khí $Cl_2$ sau phản ứng thu được hỗn hợp khí X. X tác dụng vừa đủ 300ml dung dịch KOH 2M. Biết các phản ứng xảy ra với hiệu suất 100%. Tổng số mol $Cl_2$ đã sử dụng là", "options": ["0,1 mol.", "0,2 mol.", "0,3 mol.", "0,4 mol."], "correctAnswer": "C", "explanation": "$H_2 + Cl_2 \\rightarrow 2HCl$<br>0,2 $\\rightarrow$ 0,2 mol<br>X {$Cl_2$ dư: y mol; HCl: 0,4 mol}<br>$Cl_2 + 2KOH \\rightarrow KCl + KClO + H_2O$<br>$HCl + KOH \\rightarrow KCl + H_2O$<br>$\\rightarrow 2y + 0,4 = 0,6 \\rightarrow y = 0,1$<br>$\\rightarrow \\sum n_{Cl_2} = 0,1 + 0,2 = 0,3$ mol."}, {"content": "Hỗn hợp X chứa hai muối KX và KY (X, Y là các halogen thuộc hai chu kỳ kế tiếp nhau; $M_X < M_Y$) tác dụng với lượng dư dung dịch $AgNO_3$, sau phản ứng thu được 16,575 gam kết tủa. Biết rằng khi phân hủy lượng kết tủa trên thu được 10,8 gam kết tủa. Công thức của muối KY là", "options": ["KCl", "KBr", "KI", "KF"], "correctAnswer": "B", "explanation": "Do AgF tan, nên ta phải chia làm 2 trường hợp:<br>+ Trường hợp 1: KF và KCl (do X, Y thuộc 2 chu kì liên tiếp). Kết tủa chỉ có AgCl<br>$2AgCl \\rightarrow 2Ag + Cl_2$<br>$n_{AgCl} = n_{Ag} = 0,1 \\rightarrow m_{AgCl} = 14,35 < 16,575$. Vậy trường hợp 1 không thỏa mãn.<br>+ Trường hợp 2: Hỗn hợp muối ban đầu không chứa KF. Gọi chung hỗn hợp muối là $K\\overline{X}$<br>$K\\overline{X} + AgNO_3 \\rightarrow Ag\\overline{X} + KNO_3$<br>$2Ag\\overline{X} \\rightarrow 2Ag + \\overline{X}_2$<br>0,1 $\\leftarrow$ 0,1<br>$\\rightarrow 0,1.(108 + M_{\\overline{X}}) = 16,575 \\rightarrow M_{\\overline{X}} = 57,75$.<br>Vậy KX là KCl, KY là KBr."}, {"content": "Hiện tượng xảy ra khi cho dung dịch sodium bromide tác dụng với dung dịch sulfuric acid đặc, đun nóng là", "options": ["Có khí mùi hắc và hơi màu tím.", "Có khí mùi trứng thối.", "Có khí mùi hắc và hơi màu nâu đỏ.", "Xuất hiện kết tủa vàng."], "correctAnswer": "C", "explanation": "$2NaBr + 2H_2SO_4 \\xrightarrow{t^\\circ} Na_2SO_4 + Br_2 + SO_2 + 2H_2O$<br>Khi cho dung dịch NaBr tác dụng với dung dịch $H_2SO_4$ đặc, đun nóng tạo ra khí $SO_2$ có mùi hắc và hơi $Br_2$ màu nâu đỏ."}, {"content": "“Natri clorid 0,9%” là nước muối sinh lí chứa sodium chloride (NaCl), nồng độ 0,9% tương đương các dịch trong cơ thể người như máu, nước mắt, ... và thường được sử dụng để súc miệng, sát khuẩn. Để pha chế được 500 ml nước muối sinh lí cần bao nhiêu gam sodium chloride?", "options": ["4,05g.", "5,45g.", "4,54g.", "4,25g."], "correctAnswer": "C", "explanation": "Gọi x (g) là khối lượng sodium chloride (NaCl) cần dùng<br>500 ml nước $\\Leftrightarrow$ 500 g nước<br>Áp dụng công thức: $C\\% = \\dfrac{m_{chất\\ tan}}{m_{dung\\ dịch}}.100\\%$<br>$\\Leftrightarrow 0,9\\% = \\dfrac{x}{500 + x}.100\\% \\Leftrightarrow x = 4,54$ gam."}, {"content": "Hiện tượng xảy ra khi cho dung dịch $AgNO_3$ tác dụng với dung dịch NaCl là", "options": ["Có khí không màu thoát ra.", "Dung dịch chuyển sang màu xanh.", "Xuất hiện kết tủa trắng.", "Xuất hiện kết tủa vàng."], "correctAnswer": "C", "explanation": "$AgNO_3 + NaCl \\rightarrow AgCl$ (kết tủa trắng) $+ NaNO_3$"}, {"content": "Ứng dụng nào sau đây không phải của NaCl?", "options": ["Làm gia vị.", "Điều chế NaOH, $Cl_2$ và $H_2$.", "Sát trùng vết thương ngoài da.", "Phòng chống bệnh bướu cổ."], "correctAnswer": "D", "explanation": "NaCl không dùng để phòng chống bệnh bướu cổ."}, {"content": "Hòa tan 24 gam hỗn hợp gồm Zn, Fe, Al vào dung dịch HCl thu được V lít $H_2$ (đkc) và dung dịch A. Cô cạn A thu được 70,15 gam hỗn hợp muối khan. Giá trị của V là", "options": ["12,40.", "16,11.", "24,80.", "32,22."], "correctAnswer": "B", "explanation": "{Zn, Fe, Al} 24 gam + HCl $\\rightarrow$ {$ZnCl_2$, $FeCl_2$, $AlCl_3$} 70,15 gam + $H_2$ a mol<br>Bảo toàn nguyên tố H: $n_{HCl} = 2n_{H_2} \\Rightarrow n_{HCl} = 2a$<br>Bảo toàn khối lượng: $24 + 36,5.2a = 70,15 + 2a \\Rightarrow a = 0,65$<br>Thể tích $H_2$ ở (đkc) là: $V_{H_2} = 0,65.24,79 = 16,11$ lít."}] } }, { title: "Cân bằng hóa học", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { questions: [{"content": "Phản ứng thuận nghịch là phản ứng", "options": ["chỉ xảy ra theo một chiều hướng nhất định.", "xảy ra theo hai chiều trái ngược nhau trong cùng điều kiện.", "xảy ra theo hai chiều trái ngược nhau trong điều kiện khác nhau.", "có thể xảy ra theo nhiều chiều hướng khác nhau."], "correctAnswer": "B", "explanation": "Phản ứng thuận nghịch là phản ứng xảy ra theo hai chiều trái ngược nhau trong cùng điều kiện."}, {"content": "Trong 200 ml dung dịch có hòa tan 16 gam NaOH. Tính nồng độ mol của dung dịch?", "options": ["1 M.", "2 M.", "3 M.", "4 M."], "correctAnswer": "B", "explanation": "Ta có: $n_{NaOH} = \\dfrac{16}{40} = 0,4$ mol $\\rightarrow C_M = \\dfrac{0,4}{0,2} = 2$ M."}, {"content": "Chọn phát biểu KHÔNG ĐÚNG trong các phát biểu sau?", "options": ["pH của máu người và động vật có giá trị gần như không đổi.", "Thực vật có thể sinh trưởng bình thường chỉ khi giá trị pH của dung dịch trong đất ở khoảng xác định đặc trưng cho mỗi loại cây.", "Tốc độ ăn mòn kim loại trong nước tự nhiên phụ thuộc rất nhiều vào pH của nước mà kim loại tiếp xúc.", "Nước tiểu bình thường ở người khỏe mạnh có tính acid nhẹ với độ pH nằm trong khoảng từ 2 – 8,5."], "correctAnswer": "D", "explanation": "D sai, vì: Nước tiểu bình thường ở người khỏe mạnh có tính acid nhẹ phải có độ pH nằm trong khoảng từ 4,8 – 8,5."}, {"content": "Trộn 10 gam dung dịch HCl 7,3% với 20 gam dung dịch $H_2SO_4$ 4,9% rồi thêm nước để được 100 ml dung dịch A. Tính pH của dung dịch A?", "options": ["1,0.", "4,2.", "2,8.", "0,4."], "correctAnswer": "D", "explanation": "Ta có:<br>$n_{HCl} = \\dfrac{10.7,3}{100.36,5} = 0,02$ mol<br>$n_{H_2SO_4} = \\dfrac{20.4,9}{100.98} = 0,01$ mol<br>Phương trình điện li:<br>$HCl \\rightarrow H^+ + Cl^-$<br>0,02...........0,02<br>$H_2SO_4 \\rightarrow 2H^+ + SO_4^{2-}$<br>0,01...........0,02<br>$\\rightarrow \\sum n_{H^+} = 0,04$ mol $\\rightarrow C_M(H^+) = \\dfrac{0,04}{0,1} = 0,4$M $\\rightarrow$ pH $\\approx$ 0,4."}, {"content": "Cho các cân bằng sau<br>(I) $2HI(g) \\rightleftharpoons H_2(g) + I_2(g)$;<br>(II) $CaCO_3(s) \\rightleftharpoons CaO(s) + CO_2(g)$;<br>(III) $FeO(s) + CO(g) \\rightleftharpoons Fe(s) + CO_2(g)$;<br>(IV) $2SO_2(g) + O_2(g) \\rightleftharpoons 2SO_3(g)$<br>Khi giảm áp suất của hệ, số cân bằng bị chuyển dịch theo chiều nghịch là", "options": ["4.", "3.", "2.", "1."], "correctAnswer": "D", "explanation": "Giảm áp suất cân bằng chuyển dịch theo chiều tăng áp suất của hệ (tăng tổng số mol khí):<br>(II) $CaCO_3(s) \\rightleftharpoons CaO(s) + CO_2(g)$: chiều thuận.<br>(IV) $2SO_2(g) + O_2(g) \\rightleftharpoons 2SO_3(g)$: chiều nghịch.<br>(I) $2HI(g) \\rightleftharpoons H_2(g) + I_2(g)$: số mol khí hai vế bằng nhau nên áp suất không ảnh hưởng.<br>(III) $FeO(s) + CO(g) \\rightleftharpoons Fe(s) + CO_2(g)$: không ảnh hưởng bởi áp suất.<br>Vậy chỉ có 1 cân bằng chuyển dịch theo chiều nghịch."}, {"content": "Phản ứng xảy ra khi cho $Cl_2$ tác dụng với nước là một phản ứng thuận nghịch. Phát biểu nào sau đây là đúng?", "options": ["Phương trình phản ứng là: $Cl_2 + H_2O \\rightarrow HCl + HClO$.", "Phản ứng nghịch tạo ra HCl và HClO.", "Phản ứng thuận tạo ra $Cl_2$ và $H_2O$.", "Dung dịch sau phản ứng luôn chứa $Cl_2$, $H_2O$, HCl, HClO."], "correctAnswer": "D", "explanation": "Phát biểu đúng: Dung dịch sau phản ứng luôn chứa $Cl_2$, $H_2O$, HCl, HClO.<br>Các phát biểu khác sai, vì đúng phải là:<br>- Phương trình phản ứng là: $Cl_2 + H_2O \\rightleftharpoons HCl + HClO$.<br>- Phản ứng thuận tạo ra HCl và HClO.<br>- Phản ứng nghịch tạo ra $Cl_2$ và $H_2O$."}, {"content": "Dung dịch formic acid 0,007 M có pH = 3. Độ điện li của formic acid trong dung dịch trên là", "options": ["28,57%.", "14,28%.", "25%.", "22,22%."], "correctAnswer": "B", "explanation": "Trong 1 lít dung dịch có 0,007 mol HCOOH, pH = 3 $\\rightarrow [H^+] = 10^{-3}$ M<br>$\\rightarrow$ Trong 1 lít dung dịch có $10^{-3}$ mol HCOOH phân li.<br>$\\alpha = \\dfrac{10^{-3}}{7.10^{-3}}.100 \\approx 14,28\\%$."}, {"content": "Cho 33,1 gam hỗn hợp X gồm $Fe_3O_4$, $Fe(NO_3)_2$, Al tan hoàn toàn trong dung dịch chứa 210,8 gam $KHSO_4$ loãng. Sau khi phản ứng xảy ra hoàn toàn thu được dung dịch Y chỉ chứa 233,3 gam muối sunfat trung hòa và 5,57775 lít hỗn hợp khí Z trong đó có 1 khí hóa nâu ngoài không khí. Biết tỉ khối của Z so với $H_2$ là 23/9. Khối lượng của Al trong hỗn hợp X là", "options": ["2,7 gam.", "2,0 gam.", "2,5 gam.", "5,4 gam."], "correctAnswer": "D", "explanation": "$M_Z = 5 \\Rightarrow$ có khí $H_2 \\Rightarrow \\begin{cases} n_{NO} = 0,025 \\\\ n_{H_2} = 0,2 \\end{cases}$; $m_Z = 1,15$g<br>+) BTKL: $33,1 + 210,8 = 233,3 + 0,225.46/9 + m_{H_2O}$<br>$\\Rightarrow m_{H_2O} = 9,45 \\Rightarrow n_{H_2O} = 0,525$ mol<br>+) Đặt $n_{NH_4^+} = x \\rightarrow 1,55 = 4x + 2.0,525 + 2.0,2$<br>$\\rightarrow x = 0,025$ mol (Bảo toàn nguyên tố H)<br>$\\rightarrow n_{NO_3^-} = 0,025 + 0,025 = 0,05 \\rightarrow n_{Fe(NO_3)_2} = 0,025$ mol<br>+) Đặt $n_{Fe_3O_4} = a$<br>Bảo toàn nguyên tố O: $4a + 0,025.6 = 0,525 + 0,025 \\rightarrow a = 0,1$ mol<br>$\\rightarrow m_{Al} = 33,1 - 0,1.232 - 180.0,025 = 5,4$ gam."}, {"content": "Trong số các chất sau: $HNO_2$, $CH_3COOH$, $KMnO_4$, $C_6H_6$, HCOOH, $HCOOCH_3$, $C_6H_{12}O_6$, $C_2H_5OH$, $SO_2$, $Cl_2$, NaClO, $CH_4$, NaOH, $NH_3$, $H_2S$. Số chất thuộc loại chất điện li là", "options": ["8.", "7.", "9.", "10."], "correctAnswer": "A", "explanation": "Các chất điện li là: $HNO_2$, $CH_3COOH$, $KMnO_4$, HCOOH, NaClO, NaOH, $NH_3$, $H_2S$."}, {"content": "Trong số các dung dịch cho dưới đây: $Na_2SO_3$, $K_2SO_4$, $NH_4NO_3$, $(CH_3COO)_2Ca$, $NaHSO_4$, $Na_2S$, $Na_3PO_4$, $K_2CO_3$. Có bao nhiêu dung dịch làm quỳ tím chuyển sang màu xanh?", "options": ["5.", "3.", "4.", "6."], "correctAnswer": "A", "explanation": "Dung dịch làm quỳ tím chuyển sang màu xanh là dung dịch có môi trường base: $Na_2SO_3$, $(CH_3COO)_2Ca$, $Na_2S$, $Na_3PO_4$, $K_2CO_3$."}, {"content": "Sự phá vỡ cân bằng cũ để chuyển sang một cân bằng mới do các yếu tố bên ngoài tác động được gọi là", "options": ["sự biến đổi chất", "sự chuyển dịch cân bằng.", "sự biến đổi vận tốc phản ứng.", "sự biến đổi hằng số cân bằng."], "correctAnswer": "B", "explanation": "Sự phá vỡ cân bằng cũ để chuyển sang một cân bằng mới do các yếu tố bên ngoài tác động được gọi là sự chuyển dịch cân bằng."}, {"content": "Cho 150 ml dung dịch NaOH 7 M tác dụng với 100 ml dung dịch $Al_2(SO_4)_3$ 1 M. Xác định nồng độ mol/l NaOH trong dung dịch sau phản ứng?", "options": ["1 M.", "2 M.", "3 M.", "4 M."], "correctAnswer": "A", "explanation": "$n_{NaOH} = 1,05$ mol, $n_{Al^{3+}} = 0,2$ mol<br>$Al^{3+} + 4OH^- \\rightarrow AlO_2^- + 2H_2O$<br>0,2&nbsp;&nbsp;&nbsp;&nbsp;0,8&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;0,2 mol<br>Số mol NaOH dư = 1,05 − 0,8 = 0,25 mol<br>$C_M NaOH = \\dfrac{0,25}{0,25} = 1$ M."}, {"content": "Cho phản ứng thuận nghịch: $H_2(g) + I_2(s) \\rightleftharpoons 2HI(g)$. Biểu thức tính hằng số $K_C$ cho phản ứng trên là", "options": ["$K_C = \\dfrac{[HI]^2}{[H_2].[I_2]}$", "$K_C = \\dfrac{[H_2].[I_2]}{[HI]^2}$", "$K_C = \\dfrac{[H_2]}{[HI]^2}$", "$K_C = \\dfrac{[HI]^2}{[H_2]}$"], "correctAnswer": "D", "explanation": "Nồng độ chất rắn không biểu diễn trong biểu thức của $K_C$.<br>Áp dụng công thức: $K_C = \\dfrac{[D]^d.[E]^e}{[A]^a.[B]^b}$ cho phản ứng tổng quát: $aA + bB \\rightleftharpoons dD + eE$.<br>Do đó phản ứng trên có $K_C = \\dfrac{[HI]^2}{[H_2]}$."}, {"content": "Khi cho một mẩu quỳ tím vào dung dịch $Na_2CO_3$, quỳ tím sẽ", "options": ["không đổi màu.", "chuyển sang màu đỏ.", "chuyển sang màu xanh.", "mất màu."], "correctAnswer": "C", "explanation": "Khi cho một mẩu quỳ tím vào dung dịch $Na_2CO_3$, quỳ tím sẽ chuyển sang màu xanh.<br>Do ion $CO_3^{2-}$ có phản ứng thủy phân: $CO_3^{2-} + H_2O \\rightleftharpoons HCO_3^- + OH^-$.<br>Do chứa ion $OH^-$ nên môi trường có tính base, làm quỳ tím chuyển màu xanh."}, {"content": "Hằng số cân bằng $K_C$ của phản ứng: $H_2(g) + Br_2(g) \\rightleftharpoons 2HBr(g)$ ở 730°C là $2,18.10^6$. Cho 3,2 mol HBr vào trong bình phản ứng dung tích 8 lít ở 730°C. Nồng độ của $H_2$, $Br_2$ và HBr ở trạng thái cân bằng lần lượt là", "options": ["$2,71.10^{-3}$ M, $2,71.10^{-4}$ M và 0,27 M.", "0,27 M, $2,71.10^{-4}$ M và $2,71.10^{-4}$ M.", "$2,71.10^{-4}$ M, $2,71.10^{-4}$ M và 0,4 M.", "$2,71.10^{-3}$ M, $2,71.10^{-3}$ M và 0,04 M."], "correctAnswer": "C", "explanation": "$C_{M_{HBr, ban đầu}} = \\dfrac{3,2}{8} = 0,4$ M<br>Gọi x là nồng độ của $H_2$ phản ứng.<br>$H_2(g) + Br_2(g) \\rightleftharpoons 2HBr(g)$<br>Bđ:&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;0,4<br>Pư:&nbsp;&nbsp;x&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;x&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;2x<br>Cb:&nbsp;&nbsp;x&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;x&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(0,4 − 2x)<br>Ta có: $K_C = \\dfrac{(0,4-2x)^2}{x^2} = 2,18.10^6 \\rightarrow x \\approx 2,71.10^{-4}$<br>Vậy ở trạng thái cân bằng: $[H_2] = [Br_2] = 2,71.10^{-4}$ M và $[HBr] = 0,4 - 2.2,71.10^{-4} \\approx 0,4$ M."}, {"content": "Acetic acid tác dụng với isopropyl alcohol theo phản ứng thuận nghịch: $CH_3COOH(l) + C_3H_7OH(l) \\rightleftharpoons CH_3COOC_3H_7(l) + H_2O(l)$<br>Nếu ban đầu người ta cho 1 mol acetic acid tác dụng với 1 mol isopropyl alcohol thì cân bằng sẽ đạt được khi có 0,6 mol isopropyl acetate được tạo thành. Lúc đó, người ta thêm 1 mol acetic acid vào hỗn hợp phản ứng, cân bằng sẽ bị phá vỡ và chuyển dịch đến trạng thái cân bằng mới. Khi cân bằng mới được thiết lập, số mol $CH_3COOH$; $C_3H_7OH$; $CH_3COOC_3H_7$ và $H_2O$ lần lượt là", "options": ["1,22 mol; 0,22 mol; 0,18 mol; 0,78 mol.", "1,22 mol; 0,22 mol; 0,78 mol; 0,78 mol.", "0,22 mol; 0,22 mol; 0,78 mol; 0,78 mol.", "0,22 mol; 0,22 mol; 0,18 mol; 0,18 mol."], "correctAnswer": "B", "explanation": "Ta có:<br>$CH_3COOH(l) + C_3H_7OH(l) \\rightleftharpoons CH_3COOC_3H_7(l) + H_2O(l)$<br>Bđ:&nbsp;&nbsp;1&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;1&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(mol)<br>Pư:&nbsp;&nbsp;0,6&nbsp;&nbsp;&nbsp;&nbsp;0,6&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;0,6&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;0,6&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(mol)<br>Cb:&nbsp;&nbsp;0,4&nbsp;&nbsp;&nbsp;&nbsp;0,4&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;0,6&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;0,6&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(mol)<br>Hằng số cân bằng: $K_C = \\dfrac{[CH_3COOC_3H_7][H_2O]}{[CH_3COOH][C_3H_7OH]} = \\dfrac{\\frac{0,6}{V}.\\frac{0,6}{V}}{\\frac{0,4}{V}.\\frac{0,4}{V}} = \\dfrac{0,36}{0,16} = 2,25$<br>Khi thêm 1 mol acetic acid vào hỗn hợp phản ứng:<br>$CH_3COOH(l) + C_3H_7OH(l) \\rightleftharpoons CH_3COOC_3H_7(l) + H_2O(l)$<br>Bđ:&nbsp;&nbsp;1,4&nbsp;&nbsp;&nbsp;&nbsp;0,4&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;0,6&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;0,6&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(mol)<br>Pư:&nbsp;&nbsp;x&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;x&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;x&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;x&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(mol)<br>Cb:&nbsp;&nbsp;(1,4 − x)&nbsp;&nbsp;(0,4 − x)&nbsp;&nbsp;(0,6 + x)&nbsp;&nbsp;(0,6 + x)&nbsp;&nbsp;(mol)<br>Ta có: $K_C = 2,25 = \\dfrac{(0,6+x)^2}{(1,4-x).(0,4-x)} \\rightarrow x = 0,18$ (do V bị triệt tiêu nên ta bỏ qua ở phương trình này)<br>Vậy khi cân bằng được thiết lập lại:<br>Số mol $CH_3COOH$ là: 1,4 − 0,18 = 1,22 mol<br>Số mol $C_3H_7OH$ là: 0,4 − 0,18 = 0,22 mol<br>Số mol $CH_3COOC_3H_7$ và $H_2O$ là: 0,6 + 0,18 = 0,78 mol."}, {"content": "Cho dung dịch X chứa các ion $Ba^{2+}$, $K^+$, $HSO_3^-$ và $NO_3^-$. Cho $\\dfrac{1}{2}$ dung dịch X phản ứng với dung dịch NaOH dư thu được 1,6275 gam kết tủa. Cho $\\dfrac{1}{2}$ dung dịch X còn lại phản ứng với dung dịch HCl dư sinh ra 0,31 lít $SO_2$ (đkc). Mặt khác, nếu cho dung dịch X tác dụng với 300 ml dung dịch $Ba(OH)_2$ có pH = 13 thì thu được 500 ml dung dịch có pH là", "options": ["10.", "13.", "12.", "8."], "correctAnswer": "C", "explanation": "Xét $\\dfrac{1}{2}$ dung dịch X + NaOH dư:<br>$Ba^{2+} + HSO_3^- + OH^- \\rightarrow BaSO_3 \\downarrow + H_2O$<br>$7,5.10^{-3} \\leftarrow 7,5.10^{-3}$<br>Xét $\\dfrac{1}{2}$ dung dịch X + HCl dư:<br>$HSO_3^- + H^+ \\rightarrow SO_2 \\uparrow + H_2O$<br>0,0125 $\\leftarrow$ 0,0125<br>Xét dung dịch X + $Ba(OH)_2$:<br>$n_{OH^-} = 0,03$ mol; $n_{HSO_3^-} = 0,015 + 2.0,0075 = 0,03$ mol<br>$Ba^{2+} + HSO_3^- + OH^- \\rightarrow BaSO_3 \\downarrow + H_2O$<br>0,025 $\\leftarrow$ 0,025 $\\rightarrow$ 0,025<br>$\\rightarrow n_{OH^-} = 0,03 - 0,025 = 0,005$ mol $\\rightarrow [OH^-] = \\dfrac{0,005}{0,5} = 0,01$ M<br>$\\rightarrow$ pOH = 2 $\\rightarrow$ pH = 14 − pOH = 12."}, {"content": "Cho dung dịch A là hỗn hợp $H_2SO_4$ $2.10^{-4}$M + HCl $6.10^{-4}$M. Cho dung dịch B là hỗn hợp NaOH $3.10^{-4}$M + $Ca(OH)_2$ $3,5.10^{-4}$M. Trộn 300 ml dung dịch A với 200 ml dung dịch B thì thu được dung dịch có pH là", "options": ["1,7.", "2,0.", "3,7.", "2,6."], "correctAnswer": "C", "explanation": "Ta có:<br>$n_{H^+} = 10^{-3}.0,3 = 3.10^{-4}$ mol<br>$n_{OH^-} = 10^{-3}.0,2 = 2.10^{-4}$ mol<br>Do vậy, $H^+$ dư sau phản ứng: $n_{H^+} = 3.10^{-4} - 2.10^{-4} = 10^{-4}$ mol $\\rightarrow [H^+] = \\dfrac{10^{-4}}{0,5} = 2.10^{-4} \\rightarrow$ pH = 3,7."}, {"content": "Trộn $V_1$ lít dung dịch $H_2SO_4$ có pH = 3 với $V_2$ lít dung dịch NaOH có pH = 12 để được dung dịch có pH = 11, thì tỷ lệ $V_1 : V_2$ có giá trị là", "options": ["9 : 11.", "11 : 9.", "9 : 2.", "2 : 9."], "correctAnswer": "C", "explanation": "pH = 3 $\\rightarrow [H^+] = 10^{-3} \\rightarrow n_{H^+} = 0,001.V_1$ (mol)<br>pH = 12 $\\rightarrow [OH^-] = 10^{-2} \\rightarrow n_{OH^-} = 0,01.V_2$ (mol)<br>dd thu được có pH = 11 $\\rightarrow$ môi trường base.<br>Hay $10^{-2}.V_2 - 10^{-3}.V_1 = (V_1 + V_2).10^{-3} \\rightarrow V_1 : V_2 = 9 : 2$."}, {"content": "Cho 100 ml dung dịch hỗn hợp gồm $Ba(OH)_2$ 0,1M và NaOH 0,1M với V ml dung dịch hỗn hợp gồm $H_2SO_4$ 0,0375M và HCl 0,0125M thu được dung dịch có pH = 2. Giá trị V là", "options": ["300 ml.", "400 ml.", "100 ml.", "600 ml."], "correctAnswer": "B", "explanation": "$n_{OH^-} = 0,03$ mol; $n_{H^+} = 0,0875V$ mol<br>Dung dịch sau khi trộn pH = 2 $\\rightarrow$ môi trường acid.<br>Ta có: $0,0875.V - 0,03 = 10^{-2}.(0,1 + V)$<br>$\\rightarrow V = 0,4$ lít = 400 ml."}] } }, { title: "Nitrogen - Sulfur", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { questions: [{"content": "Khi nói về muối ammonium, phát biểu <b>không đúng</b> là", "options": ["muối ammonium dễ tan trong nước.", "muối ammonium là chất điện li mạnh.", "muối ammonium kém bền với nhiệt.", "dung dịch muối ammonium có tính base."], "correctAnswer": "D", "explanation": "Dung dịch muối ammonium thủy phân tạo môi trường có tính acid."}, {"content": "Liên kết hóa học giữa các nguyên tử trong phân tử $NH_3$ là liên kết", "options": ["cộng hóa trị phân cực.", "ion.", "hydrogen.", "cộng hóa trị không cực."], "correctAnswer": "A", "explanation": "Nguyên tử N và nguyên tử H có độ âm điện khác nhau: Nitrogen có độ âm điện là 3,04 còn Hydrogen có độ âm điện 2,2.<br>$\\rightarrow$ Hiệu độ âm điện $= 3,04 - 2,2 = 0,84$.<br>Nhận thấy: $0,4 < 0,84 < 1,7 \\rightarrow$ Liên kết giữa các nguyên tử trong phân tử $NH_3$ là liên kết cộng hóa trị có cực."}, {"content": "Muối sulfate nào sau đây có các đặc điểm: tồn tại ở dạng tinh thể màu trắng, chủ yếu được dùng làm phân bón cung cấp đạm cho đất?", "options": ["Sodium sulfate.", "Potassium sulfate.", "Ammonium sulfate.", "Calcium sulfate."], "correctAnswer": "C", "explanation": "Ammonium sulfate $(NH_4)_2SO_4$ ở dạng tinh thể màu trắng, chủ yếu được dùng làm phân bón cung cấp đạm cho đất."}, {"content": "Cho một lượng Al phản ứng vừa đủ với 2 lít dung dịch $HNO_3$ nồng độ a M thu được 0,2 mol $N_2$ và dung dịch X. Cho NaOH dư vào dung dịch X, đun nóng thu được 0,1 mol khí. Giá trị của a là", "options": ["1,4 M.", "3,4 M.", "2,8 M.", "1,7 M."], "correctAnswer": "D", "explanation": "Dung dịch X + NaOH $\\rightarrow$ khí<br>$\\rightarrow$ Dung dịch X phải có $NH_4NO_3$<br>$NH_4NO_3 + NaOH \\rightarrow NaNO_3 + NH_3 + H_2O$<br>0,1 mol $\\leftarrow$ 0,1 mol<br>Quá trình nhận electron:<br>$10H^+ + NO_3^- + 8e \\rightarrow NH_4^+ + 3H_2O$<br>1 mol $\\leftarrow$ 0,1 mol<br>$12H^+ + 2NO_3^- + 10e \\rightarrow N_2 + 6H_2O$<br>2,4 mol $\\leftarrow$ 0,2 mol<br>$\\rightarrow n_{H^+} = 10n_{NH_4^+} + 12n_{N_2} = 10.0,1 + 12.0,2 = 3,4$ mol $= n_{HNO_3}$<br>$\\rightarrow a = 3,4 : 2 = 1,7$ M."}, {"content": "Hãy chọn phương án phù hợp để điền vào chỗ trống sau: Sulfur dioxide có thể điều chế trong phòng thí nghiệm bằng phản ứng của copper với ............ Khí này được thu vào lọ bằng cách............ Sulfur dioxide rất ............ trong nước, tính chất này có thể chứng minh bằng thí nghiệm ............", "options": ["sulfuric acid loãng/đẩy nước/khó tan/vòi phun.", "sulfuric acid đặc nóng/đẩy không khí/khó tan/vòi phun.", "sulfuric acid loãng/đẩy nước/dễ tan/vòi phun.", "sulfuric acid đặc nóng/đẩy không khí/dễ tan/vòi phun."], "correctAnswer": "D", "explanation": "Sulfur dioxide có thể điều chế trong phòng thí nghiệm bằng phản ứng của copper với sulfuric acid đặc nóng. Khí này được thu vào lọ bằng cách đẩy không khí. Sulfur dioxide rất dễ tan trong nước, tính chất này có thể chứng minh bằng thí nghiệm vòi phun."}, {"content": "Cho phương trình phản ứng: $S + 2H_2SO_4$ đặc, nóng $\\rightarrow 3SO_2 + 2H_2O$. Trong phản ứng trên, tỉ lệ giữa số nguyên tử S bị khử và số nguyên tử S bị oxi hóa là", "options": ["1 : 2.", "1 : 3.", "3 : 1.", "2 : 1."], "correctAnswer": "D", "explanation": "Nguyên tử S bị khử nằm trong chất oxi hóa ($\\overset{+6}{H_2SO_4} \\rightarrow \\overset{+4}{SO_2}$)<br>Nguyên tử S bị oxi hóa nằm trong chất khử ($\\overset{0}{S} \\rightarrow \\overset{+4}{SO_2}$)<br>$\\rightarrow$ Tỉ lệ giữa số nguyên tử S bị khử và số nguyên tử S bị oxi hóa là tỉ lệ giữa $H_2SO_4$ và S $= 2 : 1$."}, {"content": "Phân tử arginine (có chứa 4 nguyên tử N) là chất thiết yếu cho quá trình tổng hợp đại phân tử hữu cơ nào sau đây?", "options": ["Carbohydrate.", "Lipid.", "Protein.", "Nucleic acid."], "correctAnswer": "C", "explanation": "Phân tử arginine (có chứa 4 nguyên tử N) là chất thiết yếu cho quá trình tổng hợp protein."}, {"content": "Trong một bình kín chứa 10 lít nitrogen và 10 lít hydrogen ở nhiệt độ 0°C và 10 atm. Sau phản ứng đưa bình về 0°C. Biết rằng có 60% hydrogen tham gia phản ứng, áp suất trong bình sau phản ứng là", "options": ["8,5 atm.", "9 atm.", "8 atm.", "10 atm."], "correctAnswer": "C", "explanation": "Theo phương trình phản ứng: $N_2 + 3H_2 \\xrightleftharpoons{t^\\circ, xt, p} 2NH_3$<br>Ta có: $\\dfrac{n_{H_2}}{n_{N_2}} = \\dfrac{3}{1}$<br>Theo đề bài: $\\dfrac{n_{H_2}}{n_{N_2}} = \\dfrac{V_{H_2}}{V_{N_2}} = \\dfrac{1}{1}$<br>Vậy $H_2$ thiếu nên hiệu suất phản ứng tính theo $H_2$.<br>Thể tích $H_2$ phản ứng là: $10.60\\% = 6$ lít<br>$N_2 + 3H_2 \\xrightleftharpoons{t^\\circ, xt, p} 2NH_3$<br>Ban đầu: 10 &nbsp; 10 (lít)<br>Phản ứng: 2 $\\leftarrow$ 6 $\\rightarrow$ 4 (lít)<br>Cân bằng: 8 &nbsp; 4 &nbsp; 4 (lít)<br>Tổng thể tích ban đầu: $V_1 = 20$ lít<br>Tổng thể tích sau phản ứng là: $V_2 = 16$ lít<br>Vì trước và sau phản ứng, nhiệt độ không đổi nên:<br>$\\dfrac{n_1}{n_2} = \\dfrac{V_1}{V_2} = \\dfrac{p_1}{p_2} \\Leftrightarrow \\dfrac{20}{16} = \\dfrac{10}{p_2} \\rightarrow p_2 = 8$ atm."}, {"content": "Hiện tượng khi cho một thanh sắt vào dung dịch nitric acid loãng dư là", "options": ["thanh sắt tan dần và có khí không màu hóa nâu trong không khí thoát ra.", "thanh sắt tan dần và có khí màu nâu thoát ra.", "thanh sắt ban đầu không tan, sau một thời gian thì tan dần và có khí thoát ra.", "thanh sắt không tan và không có khí thoát ra."], "correctAnswer": "A", "explanation": "Phương trình: $Fe + 4HNO_3 \\rightarrow Fe(NO_3)_3 + NO + 2H_2O \\Rightarrow$ A đúng."}, {"content": "Dẫn 5,6 lít $SO_2$ (đktc) vào bình chứa 200 ml dung dịch NaOH nồng độ a M; dung dịch thu được có khả năng tác dụng tối đa 100 ml dung dịch KOH 1M. Giá trị của a là", "options": ["0,75 M.", "1,5 M.", "2 M.", "2,5 M."], "correctAnswer": "C", "explanation": "Dung dịch sau phản ứng hòa tan KOH tức là sản phẩm cuối cùng chỉ có muối $SO_3^{2-}$<br>$\\rightarrow n_{OH^-} = 2n_{SO_2} = 0,5$ mol $\\rightarrow 0,2a + 0,1 = 0,5 \\rightarrow a = 2$ M."}, {"content": "Nguồn nhân tạo phát sinh khí thải $NO_x$ là", "options": ["Hoạt động của núi lửa.", "Cháy rừng.", "Đốt cháy nhiên liệu.", "Phân hủy chất hữu cơ."], "correctAnswer": "C", "explanation": "Nguồn nhân tạo phát sinh khí thải $NO_x$ là đốt cháy nhiên liệu."}, {"content": "Tìm các tính chất <b>không thuộc</b> về khí nitrogen trong các tính chất sau:<br>(1) Hóa lỏng ở nhiệt độ rất thấp ($-196^\\circ$C).<br>(2) Cấu tạo phân tử của nitrogen là $N \\equiv N$.<br>(3) Tan nhiều trong nước.<br>(4) Nặng hơn oxygen.<br>(5) Kém bền, dễ bị phân hủy thành nitrogen nguyên tử.", "options": ["(1), (2), (4).", "(3), (4), (5).", "(3), (2), (4).", "(2), (4), (5)."], "correctAnswer": "B", "explanation": "Khí nitrogen có các tính chất sau:<br>(1) Hóa lỏng ở nhiệt độ rất thấp ($-196^\\circ$C).<br>(2) Cấu tạo phân tử của nitrogen là $N \\equiv N$.<br>(3) Tan ít trong nước.<br>(4) Nhẹ hơn oxygen.<br>(5) Rất bền, khá trơ về mặt hóa học."}, {"content": "Phương trình nào sau đây là đúng về hình thành mưa acid?", "options": ["$SO_2 + H_2O_2 \\xrightarrow{xt} H_2SO_4$", "$NO_2 + H_2O \\xrightarrow{xt} 2HNO_3$.", "$2NO_2 + O_2 + H_2O_2 \\xrightarrow{xt} 2HNO_3$.", "$2SO_2 + O_2 + 2H_2O \\xrightarrow{xt} 2H_2SO_4$."], "correctAnswer": "D", "explanation": "Phương trình đúng về sự hình thành mưa acid:<br>$2SO_2 + O_2 + 2H_2O \\xrightarrow{xt} 2H_2SO_4$<br>$4NO_2 + O_2 + 2H_2O \\xrightarrow{xt} 4HNO_3$."}, {"content": "Hòa tan hết 16 gam hỗn hợp Fe và C vào dung dịch $H_2SO_4$ đặc nóng dư thu được V lít khí ở đkc và dung dịch X. Cô cạn X thu được 40 gam muối. Giá trị của V là", "options": ["26,162 lít.", "33,467 lít.", "24,79 lít.", "37,185 lít."], "correctAnswer": "D", "explanation": "$m_{Fe_2(SO_4)_3} = 40$ gam $\\rightarrow n_{Fe} = 0,2$ mol, $n_C = 0,4$ mol $\\rightarrow 0,4$ mol $CO_2$<br>Bảo toàn electron: $0,2.3 + 0,4.4 = 2n_{SO_2} \\rightarrow n_{SO_2} = 1,1$ mol $\\rightarrow \\sum n_{khí} = 1,5$ mol<br>$\\rightarrow V = 1,5.24,79 = 37,185$ lít."}, {"content": "Trong các phản ứng hóa học dưới đây, ở phản ứng nào ammonia không thể hiện tính khử?", "options": ["$2NH_3 + 3CuO \\xrightarrow{t^\\circ} N_2 + 3H_2O + 3Cu$", "$NH_3 + HCl \\rightarrow NH_4Cl$", "$8NH_3 + 3Cl_2 \\rightarrow N_2 + 6NH_4Cl$", "$4NH_3 + 3O_2 \\xrightarrow{t^\\circ} 2N_2 + 6H_2O$"], "correctAnswer": "B", "explanation": "Phản ứng B không có sự thay đổi số oxi hóa, do đó không phải phản ứng oxi hóa khử, các chất tham gia không đóng vai trò oxi hóa, khử."}, {"content": "Chất nào sau đây không tan trong dung dịch ammonia?", "options": ["AgCl.", "$Zn(OH)_2$.", "$Al(OH)_3$.", "$Cu(OH)_2$."], "correctAnswer": "C", "explanation": "Đôi electron chưa liên kết của N trong $NH_3$ có thể tạo liên kết cho nhận với một số cation kim loại chuyển tiếp như Ag, Cu, Zn, Ni... tạo ra các phức chất tan.<br>$AgCl + 2NH_3 \\rightarrow [Ag(NH_3)_2]Cl$<br>$Zn(OH)_2 + 4NH_3 \\rightarrow [Zn(NH_3)_4](OH)_2$<br>$Cu(OH)_2 + 4NH_3 \\rightarrow [Cu(NH_3)_4](OH)_2$"}, {"content": "Cho m gam hỗn hợp X gồm Al, Cu vào dung dịch HCl (dư), sau khi kết thúc phản ứng sinh ra 3,7185 lít khí (ở đkc). Nếu cho m gam hỗn hợp X trên vào một lượng dư nitric acid (đặc, nguội), sau khi kết thúc phản ứng sinh ra 7,437 lít khí $NO_2$ (sản phẩm khử duy nhất, ở đkc). Giá trị của m là", "options": ["11,5 g.", "12,3 g.", "10,5 g.", "15,6 g."], "correctAnswer": "B", "explanation": "Gọi số mol Al và Cu lần lượt là x và y<br>Cu không phản ứng với HCl $\\rightarrow x = 0,1$ mol<br>Al không phản ứng với $HNO_3$ đặc nguội<br>Bảo toàn e $\\rightarrow y = 0,15$ mol<br>Vậy $m = 12,3$ gam."}, {"content": "Mỗi cốc chứa 1 trong các dung dịch sau: $Pb(NO_3)_2$, $NH_4Cl$, $(NH_4)_2CO_3$, $ZnSO_4$, $Na_3PO_4$ và $MgSO_4$. Thuốc thử dùng để nhận biết các dung dịch trên là", "options": ["dung dịch NaOH và HCl.", "dung dịch $BaCl_2$ và quỳ tím.", "dung dịch NaOH và KCl.", "dung dịch NaCl và $H_2SO_4$."], "correctAnswer": "A", "explanation": "Ta có bảng sau:<br><table border=\"1\" cellpadding=\"6\" cellspacing=\"0\"><tr><th></th><th>$Pb(NO_3)_2$</th><th>$NH_4Cl$</th><th>$(NH_4)_2CO_3$</th><th>$ZnSO_4$</th><th>$Na_3PO_4$</th><th>$MgSO_4$</th></tr><tr><td>NaOH</td><td>Xuất hiện kết tủa trắng $Pb(OH)_2$, kết tủa tan dần khi cho thêm NaOH</td><td>Có khí mùi khai thoát ra $NH_3$</td><td>Có khí mùi khai thoát ra $NH_3$</td><td>Xuất hiện kết tủa trắng $Zn(OH)_2$, kết tủa tan dần khi cho thêm NaOH</td><td>Không hiện tượng</td><td>Xuất hiện kết tủa trắng $Mg(OH)_2$</td></tr><tr><td>HCl</td><td>Xuất hiện kết tủa trắng $PbCl_2$</td><td>Không hiện tượng</td><td>Có khí không màu thoát ra $CO_2$</td><td>Không hiện tượng</td><td>Không hiện tượng</td><td>Không hiện tượng</td></tr></table>"}, {"content": "Vì có đặc tính háo nước nên $H_2SO_4$ có khả năng", "options": ["làm quỳ tím chuyển thành màu đỏ.", "tác dụng với kim loại đứng trước H.", "làm than hóa các hợp chất hữu cơ.", "tác dụng với kim loại tạo muối và nhiều sản phẩm oxi hóa khác."], "correctAnswer": "C", "explanation": "Vì có đặc tính háo nước nên $H_2SO_4$ có khả năng làm than hóa các hợp chất hữu cơ."}, {"content": "Hòa tan 33,8 gam oleum $H_2SO_4.nSO_3$ vào nước, sau đó cho tác dụng với lượng dư $BaCl_2$ thấy có 93,2 gam kết tủa. Công thức của oleum là", "options": ["$H_2SO_4.SO_3$.", "$H_2SO_4.2SO_3$.", "$H_2SO_4.3SO_3$.", "$H_2SO_4.4SO_3$."], "correctAnswer": "C", "explanation": "$n_{BaSO_4} = \\dfrac{93,2}{233} = 0,4$ mol<br>$H_2SO_4.nSO_3 + nH_2O \\rightarrow (n+1)H_2SO_4$<br>$H_2SO_4 + BaCl_2 \\rightarrow BaSO_4 + 2HCl$<br>0,4 mol $\\leftarrow$ 0,4 mol<br>$n_{oleum} = \\dfrac{1}{n+1}.n_{H_2SO_4} = \\dfrac{0,4}{n+1} \\Rightarrow \\dfrac{33,8}{98+80n} = \\dfrac{0,4}{n+1} \\Rightarrow n = 3$<br>Vậy công thức oleum là $H_2SO_4.3SO_3$"}] } }, { title: "Đại cương về hóa học hữu cơ và Hydrocarbon", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Dẫn xuất halogen - alcohol - phenol", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Hợp chất carbonyl - carboxylic acid", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Ester - Lipid", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Carbohydrate", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Hợp chất chứa nitrogen", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Polymer", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Pin điện và điện phân", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Đại cương về kim loại", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Kim loại kiềm và kiềm thổ", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Sơ lược về kim loại chuyển tiếp dãy thứ nhất và phức chất", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }] }] }] },
                    { id: 'practice', title: 'Luyện đề', subtitle: 'Làm các đề Tư duy Khoa học theo cấu trúc TSA.', icon: 'fa-file-pen' }
                ]
            },
            {
                id: 'reading', title: 'Tư duy Đọc hiểu', layout: 'cards',
                subtitle: 'Lộ trình học và luyện đề phần Tư duy Đọc hiểu trong kỳ thi TSA.',
                modules: [
                    { id: 'review-methods', title: 'Tổng ôn & phương pháp kĩ năng', subtitle: 'Rèn cách đọc, tìm ý chính và xử lí các dạng câu hỏi đọc hiểu.', icon: 'fa-magnifying-glass', lessonGroups: [{ id: 'dh-phuong-phap-doc', title: "1. Phương pháp đọc văn bản", subtitle: "Cách đọc để nắm ý chính, chi tiết và suy luận trong văn bản.", icon: 'fa-book-open', lessons: [{ title: "Đọc và xác định nội dung chính", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Đọc và tìm thông tin chi tiết trong văn bản", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Đọc và suy luận thông tin trong văn bản", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }] }, { id: 'dh-nhan-dien-van-ban', title: "2. Nhận diện văn bản thường gặp", subtitle: "Nhận diện các loại văn bản và cấu trúc đoạn văn thường gặp.", icon: 'fa-file-lines', lessons: [{ title: "Đọc hiểu văn bản khoa học - kỹ thuật", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Đọc hiểu văn bản xã hội - nhân văn", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Đọc hiểu văn bản báo chí - kinh tế", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Trả lời câu hỏi về ý chính và cấu trúc đoạn văn", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }] }, { id: 'dh-ky-nang-tra-loi', title: "3. Kỹ năng trả lời một số dạng câu hỏi", subtitle: "Xử lí câu hỏi chi tiết, suy luận, đúng - sai và nghĩa của từ.", icon: 'fa-circle-question', lessons: [{ title: "Trả lời câu hỏi về chi tiết và suy luận", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Xử lý câu hỏi đúng – sai trong văn bản", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Xác định nghĩa của từ trong văn bản", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }] }, { id: 'dh-chu-de', title: "4. Một số chủ đề thường gặp", subtitle: "Làm quen các chủ đề văn bản hay xuất hiện trong đề TSA.", icon: 'fa-layer-group', lessons: [{ title: "Giáo dục, công nghệ và đổi mới", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Tâm lý học, hành vi và xã hội", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Khoa học ứng dụng và nghiên cứu mới", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }] }, { id: 'dh-chien-thuat', title: "5. Phương pháp làm bài và chiến thuật làm bài", subtitle: "Chiến thuật loại trừ và chọn đáp án chính xác khi làm bài.", icon: 'fa-bullseye', lessons: [{ title: "Kỹ năng loại trừ và chọn đáp án chính xác", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }] }] },
                    { id: 'practice', title: 'Luyện đề', subtitle: 'Làm các đề Tư duy Đọc hiểu theo cấu trúc TSA.', icon: 'fa-file-pen' }
                ]
            }
        ];

        const TSA_COURSE_PRESENTATION = {
            math: {
                icon: 'fa-calculator',
                gradient: 'linear-gradient(135deg, #7c3aed, #4c1d95)',
                accent: '#c4b5fd', accentDark: '#6d28d9',
                soft: 'rgba(167, 139, 250, 0.18)'
            },
            science: {
                icon: 'fa-flask',
                gradient: 'linear-gradient(135deg, #0d9488, #134e4a)',
                accent: '#5eead4', accentDark: '#0f766e',
                soft: 'rgba(45, 212, 191, 0.16)'
            },
            reading: {
                icon: 'fa-book-open',
                gradient: 'linear-gradient(135deg, #d97706, #7c2d12)',
                accent: '#fbbf24', accentDark: '#b45309',
                soft: 'rgba(251, 191, 36, 0.16)'
            }
        };

        function getTsaCourseSections() {
            return (typeof tsaCourseSections !== 'undefined' && Array.isArray(tsaCourseSections) && tsaCourseSections.length > 0)
                ? tsaCourseSections
                : TSA_COURSE_FALLBACK_SECTIONS;
        }

        function findTsaCourseSection(sectionId) {
            return getTsaCourseSections().find(section => section.id === sectionId) || null;
        }

        function findTsaCourseModule(section, moduleId) {
            return section && Array.isArray(section.modules)
                ? section.modules.find(module => module.id === moduleId) || null
                : null;
        }

        // Bài học có thể nằm phẳng trong module.lessons (Toán) hoặc chia nhóm
        // module.lessonGroups (Khoa học: 2 mục; Đọc hiểu: 5 mục).
        function tsaModuleLessonEntries(module) {
            const entries = [];
            if (!module) return entries;
            if (Array.isArray(module.lessonGroups) && module.lessonGroups.length > 0) {
                module.lessonGroups.forEach(group => {
                    const pushAll = (lessons, subgroup) => (Array.isArray(lessons) ? lessons : []).forEach((lesson, i) => {
                        entries.push({ lesson, groupId: group.id, groupTitle: group.title,
                            subgroupId: subgroup ? subgroup.id : null,
                            subgroupTitle: subgroup ? subgroup.title : null,
                            numberInGroup: i + 1, index: entries.length });
                    });
                    pushAll(group.lessons, null);
                    (Array.isArray(group.subgroups) ? group.subgroups : []).forEach(sub => pushAll(sub.lessons, sub));
                });
                return entries;
            }
            (Array.isArray(module.lessons) ? module.lessons : []).forEach((lesson, i) => {
                entries.push({ lesson, groupId: null, groupTitle: null, subgroupId: null,
                    subgroupTitle: null, numberInGroup: i + 1, index: entries.length });
            });
            return entries;
        }
        function tsaModuleLessonCount(module) {
            return tsaModuleLessonEntries(module).length;
        }
        function toggleTsaLessonGroup(groupId) {
            currentTsaLessonGroupOpen[groupId] = !currentTsaLessonGroupOpen[groupId];
            renderTsaCourseModule();
        }

        function getTsaPracticeExams(sectionId) {
            return (typeof examsMeta !== 'undefined' ? examsMeta : [])
                .filter(exam => exam.type === 'TSA' && exam.category === sectionId);
        }

        function setTsaCourseSubtitle(text) {
            const subtitle = document.getElementById('course-tsa-subtitle');
            if (subtitle) subtitle.innerText = text;
        }

        function buildGenericCourseCardHTML(course) {
            return `
                <div class="bg-white rounded-2xl shadow-sm border border-gray-200 hover:border-blue-300 overflow-hidden flex flex-col hover:shadow-md transition">
                    <div class="relative h-40 bg-amber-50 flex items-center justify-center overflow-hidden">
                        <i class="fa-solid fa-book-open text-6xl text-amber-300"></i>
                        ${course.isVip ? '<div class="absolute top-3 right-3 bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1 shadow"><i class="fa-solid fa-lock"></i> Trả phí</div>' : ''}
                    </div>
                    <div class="p-5 flex flex-col flex-1">
                        <h3 class="text-lg font-bold text-gray-800 mb-4 mt-2 leading-snug">${course.title}</h3>
                        <div class="flex gap-4 mb-6 text-sm text-gray-600 mt-auto">
                            <div class="flex items-center gap-2">
                                <div class="w-8 h-8 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center"><i class="fa-regular fa-circle-play"></i></div>
                                <div><span class="block text-[10px] text-gray-400 uppercase">Bài học</span><span class="font-bold">${course.lessons || 0} bài</span></div>
                            </div>
                        </div>
                        <button onclick="showToast('Khóa học đang được cập nhật nội dung.')" class="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold py-2.5 rounded-lg transition-colors text-sm">Vào học</button>
                    </div>
                </div>`;
        }

        function renderTsaCourseHome() {
            const container = document.getElementById('course-tsa-container');
            if (!container) return;
            currentTsaCourseSectionId = null;
            currentTsaCourseModuleId = null;
            currentTsaCourseLessonIndex = null;
            setTsaCourseSubtitle('Chọn một trong 3 phần thi để xem lộ trình học.');

            const sectionsHTML = getTsaCourseSections().map(section => {
                const visual = TSA_COURSE_PRESENTATION[section.id] || TSA_COURSE_PRESENTATION.math;
                const isList = section.layout === 'list';
                const moduleChips = section.modules.map(module => `<span class="tsa-course-chip">${module.title}</span>`).join('');
                return `
                    <button type="button" class="tsa-course-card" style="--tsa-gradient:${visual.gradient};--tsa-accent:${visual.accent};--tsa-accent-dark:${visual.accentDark};--tsa-soft:${visual.soft}" onclick="openTsaCourseSection('${section.id}')" aria-label="Mở ${section.title}">
                        <span class="tsa-course-card-top">
                            <span class="tsa-course-icon"><i class="fa-solid ${visual.icon}"></i></span>
                            <span>
                                <span class="tsa-course-top-eyebrow block text-xs font-extrabold uppercase tracking-[0.18em]">Khóa học TSA</span>
                                <span class="tsa-course-top-title block text-2xl font-black leading-tight mt-1">${section.title}</span>
                            </span>
                        </span>
                        <span class="tsa-course-card-body block">
                            <span class="tsa-course-subtitle block text-sm leading-relaxed">${section.subtitle}</span>
                            <span class="flex flex-wrap gap-2 mt-5">${moduleChips}</span>
                            <span class="tsa-course-footer flex items-center justify-between gap-3 mt-6 pt-5 border-t">
                                <span class="tsa-course-count text-sm font-bold">${section.modules.length} ${isList ? 'mục học' : 'thẻ học'}</span>
                                <span class="tsa-course-action inline-flex items-center gap-2 text-sm font-black">${isList ? 'Xem các mục' : 'Xem các thẻ'} <i class="fa-solid fa-arrow-right"></i></span>
                            </span>
                        </span>
                    </button>`;
            }).join('');

            const genericCourses = (typeof coursesMeta !== 'undefined' ? coursesMeta : []).filter(course => course.type === 'TSA');
            const genericHTML = genericCourses.length > 0 ? `
                <div class="mt-10">
                    <h3 class="text-xl font-extrabold text-navy mb-4">Khóa học khác</h3>
                    <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">${genericCourses.map(buildGenericCourseCardHTML).join('')}</div>
                </div>` : '';

            container.innerHTML = `<div class="animate-view">
                <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">${sectionsHTML}</div>
                ${genericHTML}
            </div>`;
        }

        function openTsaCourseSection(sectionId) {
            const section = findTsaCourseSection(sectionId);
            if (!section) return;
            if (!isVipUnlocked('course-tsa-full') && !isVipUnlocked('course-tsa-review-' + sectionId)) {
                requirePurchaseScope('course-tsa-review-' + sectionId, () => openTsaCourseSection(sectionId));
                return;
            }
            currentTsaCourseSectionId = sectionId;
            currentTsaCourseModuleId = null;
            currentTsaCourseLessonIndex = null;
            renderTsaCourseSection();
        }

        function renderTsaCourseSection() {
            const container = document.getElementById('course-tsa-container');
            const section = findTsaCourseSection(currentTsaCourseSectionId);
            if (!container || !section) return;
            const visual = TSA_COURSE_PRESENTATION[section.id] || TSA_COURSE_PRESENTATION.math;
            const isList = section.layout === 'list';
            setTsaCourseSubtitle(section.subtitle);

            const moduleMeta = module => module.id === 'practice'
                ? `${getTsaPracticeExams(section.id).length} đề đang có`
                : (tsaModuleLessonCount(module) > 0
                    ? `${tsaModuleLessonCount(module)} bài học · Bài giảng · Bản viết tay · Bài tập về nhà`
                    : 'Bài giảng · Bản viết tay · Bài tập về nhà');

            const modulesHTML = isList
                ? `<div class="tsa-course-panel" style="--tsa-accent:${visual.accent};--tsa-accent-dark:${visual.accentDark};--tsa-soft:${visual.soft}">
                        ${section.modules.map((module, index) => `
                            <button type="button" class="tsa-course-list-item" onclick="openTsaCourseModule('${section.id}', '${module.id}')" aria-label="Mở mục ${module.title}">
                                <span class="tsa-course-number">${index + 1}</span>
                                <span class="flex-1 min-w-0">
                                    <span class="block text-lg font-extrabold leading-snug">${module.title}</span>
                                    <span class="tsa-course-subtitle block text-sm leading-relaxed mt-1">${module.subtitle}</span>
                                    <span class="tsa-course-meta block text-xs font-bold mt-2">${moduleMeta(module)}</span>
                                </span>
                                <i class="fa-solid fa-chevron-right tsa-course-chevron shrink-0"></i>
                            </button>`).join('')}
                    </div>`
                : `<div class="grid grid-cols-1 md:grid-cols-2 gap-6" style="--tsa-accent:${visual.accent};--tsa-accent-dark:${visual.accentDark};--tsa-soft:${visual.soft}">
                        ${section.modules.map(module => `
                            <button type="button" class="tsa-module-card" onclick="openTsaCourseModule('${section.id}', '${module.id}')" aria-label="Mở thẻ ${module.title}">
                                <span class="tsa-module-icon"><i class="fa-solid ${module.icon || 'fa-book-open'}"></i></span>
                                <span class="block text-xl font-black leading-snug">${module.title}</span>
                                <span class="tsa-course-subtitle block text-sm leading-relaxed mt-2">${module.subtitle}</span>
                                <span class="tsa-course-footer flex items-center justify-between gap-3 mt-7 pt-5 border-t">
                                    <span class="tsa-course-meta text-sm font-bold">${moduleMeta(module)}</span>
                                    <span class="inline-flex items-center gap-2 text-sm font-black">Vào học <i class="fa-solid fa-arrow-right"></i></span>
                                </span>
                            </button>`).join('')}
                    </div>`;

            container.innerHTML = `<div class="animate-view">
                <button type="button" class="tsa-course-back mb-6" style="--tsa-accent:${visual.accent};--tsa-accent-dark:${visual.accentDark}" onclick="renderTsaCourseHome()">
                    <i class="fa-solid fa-arrow-left"></i> Tất cả khóa học TSA
                </button>
                <div class="flex items-start gap-4 mb-6">
                    <div class="tsa-course-icon" style="background:${visual.gradient}"><i class="fa-solid ${visual.icon}"></i></div>
                    <div>
                        <p class="tsa-course-eyebrow text-xs font-extrabold uppercase tracking-[0.18em]" style="--tsa-accent:${visual.accent};--tsa-accent-dark:${visual.accentDark}">Khóa học TSA</p>
                        <h3 class="text-2xl font-black text-navy leading-tight mt-1">${section.title}</h3>
                        <p class="text-sm text-gray-500 mt-1">${isList ? 'Chọn một mục để bắt đầu học.' : 'Chọn một thẻ để bắt đầu học.'}</p>
                    </div>
                </div>
                ${modulesHTML}
                <button type="button" class="tsa-course-panel w-full text-left mt-6" style="--tsa-accent:#f87171;--tsa-accent-dark:#b91c1c;--tsa-soft:rgba(220,38,38,0.14)" onclick="openTsaLive('${section.id}')" aria-label="Vào phòng live trực tiếp ${section.title}">
                    <span class="tsa-course-list-item" style="border-bottom:0;">
                        <span class="tsa-course-number" style="background-color:rgba(220,38,38,0.14);color:#dc2626;"><i class="fa-solid fa-tower-broadcast"></i></span>
                        <span class="flex-1 min-w-0">
                            <span class="flex items-center gap-2 flex-wrap"><span class="block text-lg font-extrabold leading-snug">Live trực tiếp</span><span class="tsa-live-badge">LIVE</span></span>
                            <span class="tsa-course-subtitle block text-sm leading-relaxed mt-1">Vào phòng học trực tiếp với giáo viên: nghe giảng, bật mic hỏi bài, giơ tay và nhắn tin trong buổi live.</span>
                            <span class="tsa-course-meta block text-xs font-bold mt-2" style="color:#dc2626;">Bấm để vào phòng live ${section.title}</span>
                        </span>
                        <i class="fa-solid fa-chevron-right tsa-course-chevron shrink-0"></i>
                    </span>
                </button>
            </div>`;
        }

        let tsaLiveMeetUrl = '';
        let tsaLiveStartsAt = 0;
        let tsaLiveCountdownTimer = null;
        function tsaLiveCountdownText() {
            if (!tsaLiveStartsAt) return '';
            const diff = tsaLiveStartsAt - Date.now();
            if (diff <= 0) return 'Buổi live đã bắt đầu. Vào phòng học ngay nhé!';
            const totalSec = Math.floor(diff / 1000);
            const days = Math.floor(totalSec / 86400);
            const hours = Math.floor((totalSec % 86400) / 3600);
            const mins = Math.floor((totalSec % 3600) / 60);
            const secs = totalSec % 60;
            const pad = n => String(n).padStart(2, '0');
            return (days > 0 ? days + ' ngày ' : '') + pad(hours) + ':' + pad(mins) + ':' + pad(secs);
        }
        function startTsaLiveCountdown() {
            if (tsaLiveCountdownTimer) { clearInterval(tsaLiveCountdownTimer); tsaLiveCountdownTimer = null; }
            const tick = () => {
                const el = document.getElementById('tsa-live-countdown');
                if (!el) { clearInterval(tsaLiveCountdownTimer); tsaLiveCountdownTimer = null; return; }
                el.textContent = tsaLiveCountdownText();
            };
            tick();
            tsaLiveCountdownTimer = setInterval(tick, 1000);
        }
        function normalizeMeetUrl(raw) {
            const text = String(raw || '').trim();
            const match = text.match(/meet\.google\.com\/([a-z]{3}-[a-z]{4}-[a-z]{3})/i)
                || text.match(/^([a-z]{3}-[a-z]{4}-[a-z]{3})$/i);
            return match ? 'https://meet.google.com/' + match[1].toLowerCase() : '';
        }
        async function openTsaLive(sectionId) {
            const section = findTsaCourseSection(sectionId);
            const container = document.getElementById('course-tsa-container');
            if (!section || !container) return;
            currentTsaCourseSectionId = sectionId;
            currentTsaCourseModuleId = 'live';
            const visual = TSA_COURSE_PRESENTATION[section.id] || TSA_COURSE_PRESENTATION.math;
            setTsaCourseSubtitle('Phòng live trực tiếp ' + section.title + '.');
            container.innerHTML = `<div class="animate-view"><div class="community-empty">Đang tải phòng live...</div></div>`;
            tsaLiveMeetUrl = '';
            tsaLiveStartsAt = 0;
            try {
                const res = await fetch(`${FIREBASE_DB_URL}/liveRooms/${section.id}.json`);
                if (res.ok) {
                    const data = await res.json();
                    tsaLiveMeetUrl = normalizeMeetUrl(data && data.url);
                    tsaLiveStartsAt = Number(data && data.startsAt) || 0;
                }
            } catch (e) { /* chưa có link hoặc chưa mở quyền Firebase */ }
            if (currentTsaCourseModuleId !== 'live' || currentTsaCourseSectionId !== section.id) return;
            const admin = typeof isCommunityAdmin === 'function' && isCommunityAdmin();
            const joinHTML = tsaLiveMeetUrl
                ? `<a href="${tsaLiveMeetUrl}" target="_blank" rel="noopener" class="inline-flex items-center gap-3 px-8 py-4 rounded-2xl text-white text-lg font-black shadow-lg hover:brightness-110 transition" style="background:linear-gradient(135deg,#16a34a,#166534)">
                        <i class="fa-solid fa-video text-xl"></i> Vào phòng Google Meet
                   </a>
                   <p class="text-sm text-gray-500 mt-4">Phòng: <span class="font-black text-gray-700">${tsaLiveMeetUrl.replace('https://','')}</span> · Bấm nút là mở Meet ở tab mới, đăng nhập Gmail rồi bấm <strong>Tham gia ngay</strong>.</p>`
                : `<div class="inline-flex items-center gap-3 px-6 py-4 rounded-2xl bg-slate-100 text-slate-500 font-black">
                        <i class="fa-regular fa-clock text-xl"></i> Cô chưa mở phòng live môn này
                   </div>
                   <p class="text-sm text-gray-500 mt-4">Khi cô mở buổi live, nút vào phòng Google Meet sẽ hiện ở đây. Các em quay lại sau nhé.</p>`;
            const adminHTML = admin ? `
                <div class="mt-8 text-left rounded-2xl border border-blue-200 bg-blue-50 p-5">
                    <p class="font-black text-blue-900 mb-1"><i class="fa-solid fa-chalkboard-user mr-1.5"></i>Phần của cô giáo</p>
                    <p class="text-sm text-blue-900/80 leading-relaxed mb-4">Cô mở <strong>meet.google.com</strong> → <strong>Cuộc họp mới</strong> → <strong>Bắt đầu cuộc họp tức thì</strong>, copy link phòng (dạng meet.google.com/abc-defg-hij) rồi dán vào ô dưới, bấm <strong>Lưu link live</strong>. Học viên vào mục này sẽ thấy nút vào phòng ngay. Hết buổi, bấm <strong>Đóng phòng</strong> để ẩn nút.</p>
                    <label class="block text-sm font-black text-blue-900 mb-1.5">Giờ bắt đầu bài học (để hiện đếm ngược cho học viên)</label>
                    <div class="flex flex-wrap items-center gap-2 mb-3">
                        <input id="tsa-live-date-input" type="date" value="${(() => { const d = tsaLiveStartsAt ? new Date(tsaLiveStartsAt) : new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); })()}" class="px-4 py-3 rounded-xl border border-blue-200 bg-white text-sm font-bold text-slate-800">
                        <select id="tsa-live-hour-input" class="px-3 py-3 rounded-xl border border-blue-200 bg-white text-sm font-black text-slate-800" aria-label="Giờ bắt đầu">
                            ${Array.from({ length: 24 }, (_, h) => `<option value="${h}" ${h === (tsaLiveStartsAt ? new Date(tsaLiveStartsAt).getHours() : 20) ? 'selected' : ''}>${String(h).padStart(2, '0')} giờ</option>`).join('')}
                        </select>
                        <select id="tsa-live-minute-input" class="px-3 py-3 rounded-xl border border-blue-200 bg-white text-sm font-black text-slate-800" aria-label="Phút bắt đầu">
                            ${[0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55].map(m => `<option value="${m}" ${m === (tsaLiveStartsAt ? Math.round(new Date(tsaLiveStartsAt).getMinutes() / 5) * 5 % 60 : 0) ? 'selected' : ''}>${String(m).padStart(2, '0')} phút</option>`).join('')}
                        </select>
                        <span class="text-xs font-bold text-blue-900/70">Ví dụ: chọn ngày hôm nay, 20 giờ, 00 phút là 8 giờ tối nay.</span>
                    </div>
                    <div class="flex flex-col sm:flex-row gap-3">
                        <input id="tsa-live-meet-input" type="text" value="${escapeHtml(tsaLiveMeetUrl)}" placeholder="Dán link Google Meet vào đây..." class="flex-1 px-4 py-3 rounded-xl border border-blue-200 bg-white text-sm font-bold text-slate-800">
                        <button type="button" onclick="saveTsaLiveMeet('${section.id}')" class="px-5 py-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-black shadow">Lưu link live</button>
                        <button type="button" onclick="clearTsaLiveMeet('${section.id}')" class="px-5 py-3 rounded-xl bg-white border border-red-200 text-red-600 font-black hover:bg-red-50">Đóng phòng</button>
                    </div>
                </div>` : '';
            container.innerHTML = `<div class="animate-view">
                <button type="button" class="tsa-course-back mb-6" style="--tsa-accent:${visual.accent};--tsa-accent-dark:${visual.accentDark}" onclick="renderTsaCourseSection()">
                    <i class="fa-solid fa-arrow-left"></i> ${section.title}
                </button>
                <div class="flex items-start gap-4 mb-6">
                    <div class="tsa-course-icon" style="background:linear-gradient(135deg,#16a34a,#14532d)"><i class="fa-solid fa-video"></i></div>
                    <div>
                        <p class="flex items-center gap-2"><span class="tsa-live-badge">LIVE</span><span class="text-xs font-extrabold uppercase tracking-[0.18em] text-gray-500">Khóa học TSA</span></p>
                        <h3 class="text-2xl font-black text-navy leading-tight mt-1">Live trực tiếp · ${section.title}</h3>
                        <p class="text-sm text-gray-500 mt-1">Học trực tiếp với cô qua Google Meet: nghe giảng, bật mic hỏi bài, giơ tay và nhắn tin trong buổi live.</p>
                    </div>
                </div>
                <div class="rounded-3xl border border-gray-200 bg-white shadow-sm p-8 md:p-10 text-center">
                    <div class="mx-auto mb-5 w-20 h-20 rounded-full flex items-center justify-center text-3xl text-white shadow-lg" style="background:linear-gradient(135deg,#22c55e,#15803d)"><i class="fa-solid fa-video"></i></div>
                    ${tsaLiveStartsAt ? `<div class="mb-6">
                        <p class="text-xs font-black uppercase tracking-[0.18em] text-red-500"><i class="fa-solid fa-hourglass-half mr-1.5"></i>Đếm ngược bắt đầu bài học</p>
                        <p id="tsa-live-countdown" class="text-4xl md:text-5xl font-black text-slate-800 tabular-nums mt-2"></p>
                        <p class="text-sm text-gray-500 mt-2">Buổi live bắt đầu lúc <strong class="text-gray-700">${new Date(tsaLiveStartsAt).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric' })}</strong></p>
                    </div>` : ''}
                    ${joinHTML}
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-8 text-left">
                        <div class="rounded-2xl bg-slate-50 border border-slate-100 p-4"><p class="font-black text-slate-800 text-sm"><i class="fa-solid fa-microphone-slash text-green-600 mr-1.5"></i>Tắt mic khi vào</p><p class="text-xs text-slate-500 mt-1 leading-relaxed">Chỉ bật mic khi cô mời phát biểu để lớp đỡ ồn.</p></div>
                        <div class="rounded-2xl bg-slate-50 border border-slate-100 p-4"><p class="font-black text-slate-800 text-sm"><i class="fa-solid fa-hand text-green-600 mr-1.5"></i>Giơ tay hỏi bài</p><p class="text-xs text-slate-500 mt-1 leading-relaxed">Bấm nút giơ tay trong Meet hoặc nhắn tin ở khung trò chuyện.</p></div>
                        <div class="rounded-2xl bg-slate-50 border border-slate-100 p-4"><p class="font-black text-slate-800 text-sm"><i class="fa-solid fa-display text-green-600 mr-1.5"></i>Xem cô chia sẻ màn hình</p><p class="text-xs text-slate-500 mt-1 leading-relaxed">Cô trình chiếu bài giảng, các em theo dõi và ghi chép.</p></div>
                    </div>
                    ${adminHTML}
                </div>
            </div>`;
            startTsaLiveCountdown();
        }
        async function saveTsaLiveMeet(sectionId) {
            const input = document.getElementById('tsa-live-meet-input');
            const url = normalizeMeetUrl(input && input.value);
            const dateInput = document.getElementById('tsa-live-date-input');
            const hourInput = document.getElementById('tsa-live-hour-input');
            const minuteInput = document.getElementById('tsa-live-minute-input');
            let startsAt = 0;
            if (dateInput && dateInput.value) {
                const parts = dateInput.value.split('-').map(Number);
                startsAt = new Date(parts[0], parts[1] - 1, parts[2], Number(hourInput && hourInput.value) || 0, Number(minuteInput && minuteInput.value) || 0).getTime();
            }
            if (!url && !startsAt) { showToast('Cô dán link Google Meet hoặc chọn giờ bắt đầu bài học nhé. Link đúng dạng: meet.google.com/abc-defg-hij', 'error'); return; }
            if (input && input.value.trim() && !url) { showToast('Link chưa đúng dạng Google Meet. Ví dụ đúng: meet.google.com/abc-defg-hij', 'error'); return; }
            try {
                const res = await fetch(`${FIREBASE_DB_URL}/liveRooms/${sectionId}.json`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ url, startsAt, updatedAt: Date.now(), by: (currentUser && currentUser.email) || '' })
                });
                if (!res.ok) throw new Error('save live failed');
                showToast('Đã lưu buổi live. Học viên vào mục Live là thấy đếm ngược và nút vào phòng.');
                openTsaLive(sectionId);
            } catch (e) {
                showToast('Chưa lưu được. Cô kiểm tra quyền Firebase cho mục liveRooms nhé.', 'error');
            }
        }
        async function clearTsaLiveMeet(sectionId) {
            try {
                const res = await fetch(`${FIREBASE_DB_URL}/liveRooms/${sectionId}.json`, { method: 'DELETE' });
                if (!res.ok) throw new Error('clear live failed');
                showToast('Đã đóng phòng live.');
                openTsaLive(sectionId);
            } catch (e) {
                showToast('Chưa đóng được phòng. Cô kiểm tra quyền Firebase cho mục liveRooms nhé.', 'error');
            }
        }

        function openTsaCourseModule(sectionId, moduleId) {
            const section = findTsaCourseSection(sectionId);
            const module = findTsaCourseModule(section, moduleId);
            if (!section || !module) return;
            const isReviewModule = moduleId === 'review' || moduleId === 'review-methods';
            const neededScope = isReviewModule ? 'course-tsa-review-' + sectionId
                : (moduleId === 'practice' && !isVipUnlocked('course-tsa-full') && isVipUnlocked('practice-tsa') ? 'practice-tsa' : 'course-tsa-full');
            if (!isVipUnlocked(neededScope)) {
                requirePurchaseScope(neededScope, () => openTsaCourseModule(sectionId, moduleId));
                return;
            }
            currentTsaCourseSectionId = sectionId;
            currentTsaCourseModuleId = moduleId;
            currentTsaCourseLessonIndex = null;
            currentTsaLessonPart = 'lecture';
            // Không mở sẵn mục nào: học sinh thấy danh sách các mục tổng ôn
            // trước rồi tự bấm mở mục muốn học (Đọc hiểu và Khoa học).
            currentTsaLessonGroupOpen = {};
            renderTsaCourseModule();
        }

        const TSA_LESSON_PARTS = [
            { id: 'lecture', title: 'Video bài giảng', desc: 'Xem video và nghe cô giảng bài.', icon: 'fa-circle-play', gradient: 'linear-gradient(135deg,#7c3aed,#4c1d95)', color: '#7c3aed', soft: 'rgba(124,58,237,0.18)' },
            { id: 'handwritten', title: 'Bản viết tay', desc: 'Xem bản ghi chép, sơ đồ và ví dụ mẫu.', icon: 'fa-pen-nib', gradient: 'linear-gradient(135deg,#0d9488,#134e4a)', color: '#0d9488', soft: 'rgba(13,148,136,0.18)' },
            { id: 'homework', title: 'Bài tập về nhà', desc: 'Làm bài tập để củng cố kiến thức.', icon: 'fa-house-chimney', gradient: 'linear-gradient(135deg,#f59e0b,#b45309)', color: '#d97706', soft: 'rgba(245,158,11,0.2)' }
        ];
        function normalizeTsaLessonPart(lesson, partId) {
            const raw = (lesson && lesson[partId]) || {};
            const flatUrl = lesson ? (lesson[partId + 'Url'] || lesson[partId + 'Link'] || '') : '';
            const flatText = lesson ? (lesson[partId + 'Text'] || '') : '';
            if (typeof raw === 'string') return { url: raw, text: flatText, image: '', questions: [] };
            return {
                url: raw.url || raw.link || flatUrl || '',
                text: raw.text || raw.content || flatText || '',
                image: raw.image || raw.imageUrl || '',
                questions: Array.isArray(raw.questions) ? raw.questions : []
            };
        }
        function tsaLessonPartCardsHTML(activePart) {
            return `<div class="grid grid-cols-1 sm:grid-cols-3 gap-4">${TSA_LESSON_PARTS.map(part => `
                <button type="button" class="tsa-lesson-part ${activePart === part.id ? 'active' : ''}" style="--part-gradient:${part.gradient};--part-color:${part.color};--part-soft:${part.soft}" onclick="setTsaLessonPart('${part.id}')" aria-pressed="${activePart === part.id ? 'true' : 'false'}">
                    <span class="tsa-lesson-part-icon"><i class="fa-solid ${part.icon}"></i></span>
                    <span class="block text-base font-black">${part.title}</span>
                    <span class="tsa-lesson-part-desc block text-sm leading-relaxed mt-1">${part.desc}</span>
                </button>`).join('')}</div>`;
        }
        function tsaLessonPartContentHTML(lesson, partId) {
            const part = TSA_LESSON_PARTS.find(item => item.id === partId) || TSA_LESSON_PARTS[0];
            const data = normalizeTsaLessonPart(lesson, part.id);
            if (part.id === 'homework' && data.questions.length > 0) {
                tsaHomeworkPending = { lessonTitle: lesson ? lesson.title : '', questions: data.questions };
                return `<div class="tsa-lesson-panel mt-4">
                        <h4 class="text-lg font-black mb-3"><i class="fa-solid ${part.icon} mr-2" style="color:${part.color}"></i>${part.title}</h4>
                        <div class="text-center py-8">
                            <i class="fa-solid ${part.icon} text-5xl mb-4" style="color:${part.color}"></i>
                            <p class="text-xl font-black">${escapeHtml(lesson ? lesson.title : '')}</p>
                            <p class="tsa-lesson-panel-text text-sm mt-2">${data.questions.length} câu trắc nghiệm · Làm trực tiếp toàn màn hình như phòng luyện · Nộp bài xong xem đáp án và lời giải</p>
                            <button type="button" class="tsa-hw-start-btn" onclick="startTsaHomework()">Vào làm bài</button>
                        </div>
                    </div>`;
            }
            if (part.id === 'homework') {
                // Chưa có câu hỏi: trạng thái trống như cũ, không hiện file/tài liệu
                return `<div class="tsa-lesson-panel mt-4">
                        <h4 class="text-lg font-black mb-3"><i class="fa-solid ${part.icon} mr-2" style="color:${part.color}"></i>${part.title}</h4>
                        <div class="text-center py-8">
                            <i class="fa-solid ${part.icon} text-4xl mb-3" style="color:${part.color}"></i>
                            <p class="font-extrabold">Bài tập về nhà đang được cập nhật.</p>
                            <p class="tsa-lesson-panel-text text-sm mt-1">Cô sẽ bổ sung nội dung tại đây.</p>
                        </div>
                    </div>`;
            }
            let mediaHTML = '';
            const youtube = String(data.url || '').match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
            if (part.id === 'lecture' && youtube) {
                mediaHTML = `<iframe class="tsa-lesson-video mb-5" src="https://www.youtube.com/embed/${youtube[1]}" title="Video bài giảng" allowfullscreen loading="lazy"></iframe>`;
            } else if (data.image) {
                mediaHTML = `<img class="tsa-lesson-image mb-5" src="${escapeHtml(data.image)}" alt="${escapeHtml(part.title)}">`;
            } else if (part.id === 'handwritten' && /\.(png|jpe?g|webp)(\?.*)?$/i.test(data.url || '')) {
                mediaHTML = `<img class="tsa-lesson-image mb-5" src="${escapeHtml(resolveVlcmFile(data.url))}" alt="Bản viết tay">`;
            }
            const textHTML = data.text ? `<p class="tsa-lesson-panel-text">${escapeHtml(data.text)}</p>` : '';
            const downloadUrl = resolveVlcmFile(data.url || data.image || '');
            const isLocalFile = downloadUrl && !/^https?:\/\//i.test(downloadUrl);
            const fileName = isLocalFile ? downloadUrl.split('/').pop() : '';
            const linkHTML = downloadUrl && !youtube
                ? (isLocalFile
                    ? `<a class="tsa-lesson-open-btn mt-5" style="--part-gradient:${part.gradient}" href="${escapeHtml(downloadUrl)}" download="${escapeHtml(fileName)}"><i class="fa-solid fa-download"></i> Tải file ${part.title.toLowerCase()} xuống</a>`
                    : `<a class="tsa-lesson-open-btn mt-5" style="--part-gradient:${part.gradient}" href="${escapeHtml(downloadUrl)}" target="_blank" rel="noopener"><i class="fa-solid fa-arrow-up-right-from-square"></i> Mở file ${part.title.toLowerCase()}</a>`)
                : '';
            const emptyHTML = !mediaHTML && !textHTML && !linkHTML
                ? `<div class="text-center py-8">
                        <i class="fa-solid ${part.icon} text-4xl mb-3" style="color:${part.color}"></i>
                        <p class="font-extrabold">${part.title} đang được cập nhật.</p>
                        <p class="tsa-lesson-panel-text text-sm mt-1">Cô sẽ bổ sung nội dung tại đây.</p>
                   </div>`
                : '';
            return `<div class="tsa-lesson-panel mt-4">
                        <h4 class="text-lg font-black mb-3"><i class="fa-solid ${part.icon} mr-2" style="color:${part.color}"></i>${part.title}</h4>
                        ${mediaHTML}${textHTML}${linkHTML}${emptyHTML}
                    </div>`;
        }
        // --- Bài tập về nhà: vào phòng luyện toàn màn hình (tái dùng máy thi TSA) ---
        let tsaHomeworkPending = null;
        function startTsaHomework() {
            const hw = tsaHomeworkPending;
            if (!hw || !hw.questions.length) return;
            const examId = 'homework-tsa-' + Math.abs([...(hw.lessonTitle || '')].reduce((a, c) => ((a << 5) - a + c.charCodeAt(0)) | 0, 0));
            window.allExamsData = window.allExamsData || {};
            allExamsData[examId] = hw.questions.map((q, i) => ({
                id: 990000 + i,
                type: 'multiple_choice',
                content: q.content || '',
                options: q.options || [],
                correctAnswer: q.correctAnswer,
                explanation: q.explanation || ''
            }));
            const meta = { id: examId, title: 'Bài tập về nhà: ' + hw.lessonTitle, type: 'TSA', category: 'math', time: 60, questionsCount: hw.questions.length, isVip: false };
            const existing = examsMeta.findIndex(e => e.id === examId);
            if (existing >= 0) examsMeta[existing] = meta; else examsMeta.push(meta);
            currentExamId = examId;
            currentExamTime = 60;
            totalExamTime = 60 * 60;
            currentExamType = 'TSA';
            userAnswers = {};
            markedQuestions = new Set();
            window.__vlcmHomeworkMode = true;
            window.__vlcmIntroAt = 0;
            lastActiveViewBeforeExam = 'course-tsa-list';
            startActualExam();
        }
        function setTsaLessonPart(partId) {
            currentTsaLessonPart = TSA_LESSON_PARTS.some(part => part.id === partId) ? partId : 'lecture';
            renderTsaCourseModule();
        }
        function openTsaCourseLesson(index) {
            currentTsaCourseLessonIndex = index;
            currentTsaLessonPart = 'lecture';
            renderTsaCourseModule();
        }
        function selectTsaCourseLessonPart(index, partId) {
            currentTsaCourseLessonIndex = index;
            currentTsaLessonPart = TSA_LESSON_PARTS.some(part => part.id === partId) ? partId : 'lecture';
            renderTsaCourseModule();
        }
        function tsaLessonPartReady(lesson, partId) {
            const data = normalizeTsaLessonPart(lesson, partId);
            if (partId === 'homework') return data.questions.length > 0;
            return !!(data.url || data.text || data.image);
        }
        function renderTsaLessonViewerHTML(section, module, lesson, lessonIndex, visual, entry) {
            const part = TSA_LESSON_PARTS.find(item => item.id === currentTsaLessonPart) || TSA_LESSON_PARTS[0];
            const data = normalizeTsaLessonPart(lesson, part.id);
            const ready = tsaLessonPartReady(lesson, part.id);
            let bodyHTML = '';
            if (!ready) {
                bodyHTML = `<div class="tsa-lesson-viewer-empty">
                        <i class="fa-solid ${part.icon} text-5xl mb-4" style="color:${part.color}"></i>
                        <p class="text-xl font-black">${escapeHtml(part.title)} đang được cập nhật.</p>
                        <p class="text-sm mt-2">Cô sẽ bổ sung ${part.id === 'lecture' ? 'video bài giảng' : 'file'} cho bài này tại đây.</p>
                    </div>`;
            } else {
                bodyHTML = tsaLessonPartContentHTML(lesson, part.id).replace('tsa-lesson-panel mt-4', 'tsa-lesson-panel');
            }
            return `<section class="tsa-lesson-viewer">
                        <p class="tsa-course-eyebrow text-xs font-extrabold uppercase tracking-[0.18em]" style="--tsa-accent:${visual.accent};--tsa-accent-dark:${visual.accentDark}">${escapeHtml(section.title)} · ${escapeHtml(module.title)}${entry && entry.groupTitle ? ' · ' + escapeHtml(entry.groupTitle) : ''}${entry && entry.subgroupTitle ? ' · ' + escapeHtml(entry.subgroupTitle) : ''}</p>
                        <h4 class="text-2xl font-black leading-tight mt-1">Bài ${entry ? entry.numberInGroup : lessonIndex + 1}: ${escapeHtml(lesson.title || '')}</h4>
                        <p class="text-sm font-bold mt-1 mb-5" style="color:${part.color}"><i class="fa-solid ${part.icon} mr-2"></i>${escapeHtml(part.title)}</p>
                        ${bodyHTML}
                    </section>`;
        }
        function renderTsaLessonListHTML(section, module, visual) {
            const entries = tsaModuleLessonEntries(module);
            const lessons = entries.map(entry => entry.lesson);
            if (lessons.length === 0) {
                return `<div class="mb-4">
                            <h4 class="text-lg font-black text-navy">Mỗi bài học gồm 3 phần</h4>
                            <p class="text-sm text-gray-500 mt-1">Bấm vào từng thẻ nhỏ để xem trước cấu trúc bài học.</p>
                        </div>
                        ${tsaLessonPartCardsHTML(currentTsaLessonPart)}
                        ${tsaLessonPartContentHTML(null, currentTsaLessonPart)}
                        <div class="tsa-course-empty mt-5" style="padding:28px 24px;">
                            <i class="fa-solid ${module.icon || 'fa-book-open'} tsa-course-empty-icon text-3xl mb-3" style="--tsa-accent:${visual.accent};--tsa-accent-dark:${visual.accentDark}"></i>
                            <p class="text-base font-extrabold text-white">Chưa có bài học trong mục ${escapeHtml(module.title)}.</p>
                            <p class="text-sm mt-1">Bài học sẽ được bổ sung tại đây.</p>
                        </div>`;
            }
            const hasLessonGroups = Array.isArray(module.lessonGroups) && module.lessonGroups.length > 0;
            const hasLessonSelection = currentTsaCourseLessonIndex !== null && currentTsaCourseLessonIndex !== undefined;
            // Module chia mục (Đọc hiểu/Khoa học): chưa chọn bài thì không mở sẵn
            // bài nào, viewer hiện hướng dẫn chọn mục/bài ở danh sách bên phải.
            const selectedIndex = (hasLessonGroups && !hasLessonSelection)
                ? -1
                : Math.min(Math.max(currentTsaCourseLessonIndex || 0, 0), lessons.length - 1);
            const readyParts = lessons.reduce((sum, lesson) => sum + TSA_LESSON_PARTS.filter(part => tsaLessonPartReady(lesson, part.id)).length, 0);
            const progress = Math.round((readyParts / (lessons.length * TSA_LESSON_PARTS.length)) * 100);
            const lessonRowHTML = entry => {
                const index = entry.index;
                const lesson = entry.lesson;
                const expanded = index === selectedIndex;
                return `<div>
                            <button type="button" class="tsa-lesson-row ${expanded ? 'active' : ''}" onclick="openTsaCourseLesson(${index})" aria-expanded="${expanded ? 'true' : 'false'}" aria-label="Bài ${entry.numberInGroup}: ${escapeHtml(lesson.title || '')}">
                                <span class="tsa-lesson-row-badge">Bài ${entry.numberInGroup}</span>
                                <span class="tsa-lesson-row-title">${escapeHtml(lesson.title || ('Bài ' + entry.numberInGroup))}</span>
                                <span class="tsa-lesson-row-chevron"><i class="fa-solid fa-chevron-${expanded ? 'down' : 'right'}"></i></span>
                            </button>
                            ${expanded ? `<div class="tsa-lesson-sublist">
                                ${TSA_LESSON_PARTS.map(part => {
                                    const ready = tsaLessonPartReady(lesson, part.id);
                                    return `<button type="button" class="tsa-lesson-subitem ${currentTsaLessonPart === part.id ? 'active' : ''}" onclick="selectTsaCourseLessonPart(${index}, '${part.id}')" aria-pressed="${currentTsaLessonPart === part.id ? 'true' : 'false'}">
                                        <i class="fa-solid ${part.icon}" style="color:${part.color}"></i>
                                        <span>${part.title}</span>
                                        <span class="tsa-lesson-subitem-status ${ready ? 'ready' : ''}">${ready ? 'Đã có' : 'Chưa có'}</span>
                                        <i class="fa-solid fa-chevron-right text-xs opacity-60"></i>
                                    </button>`;
                                }).join('')}
                            </div>` : ''}
                        </div>`;
            };
            let listBodyHTML = '';
            if (Array.isArray(module.lessonGroups) && module.lessonGroups.length > 0) {
                const groupHeadHTML = (id, title, subtitle, icon, count, level) => {
                    const open = !!currentTsaLessonGroupOpen[id];
                    return `<button type="button" class="tsa-lesson-group-head ${level === 2 ? 'sub' : ''}" onclick="toggleTsaLessonGroup('${id}')" aria-expanded="${open ? 'true' : 'false'}">
                                <span class="tsa-lesson-group-icon"><i class="fa-solid ${icon || 'fa-book-open'}"></i></span>
                                <span class="flex-1 min-w-0">
                                    <span class="block font-black leading-snug">${escapeHtml(title)}</span>
                                    ${subtitle ? `<span class="tsa-lesson-group-subtitle block text-xs font-bold mt-0.5">${escapeHtml(subtitle)}</span>` : ''}
                                </span>
                                <span class="tsa-lesson-group-count">${count} bài</span>
                                <i class="fa-solid fa-chevron-${open ? 'down' : 'right'} tsa-lesson-group-chevron"></i>
                            </button>`;
                };
                listBodyHTML = module.lessonGroups.map(group => {
                    const groupEntries = entries.filter(entry => entry.groupId === group.id);
                    const open = !!currentTsaLessonGroupOpen[group.id];
                    let inner = '';
                    if (open) {
                        const direct = groupEntries.filter(entry => !entry.subgroupId);
                        inner += direct.length ? `<div class="grid grid-cols-1 gap-2.5 mt-2.5">${direct.map(lessonRowHTML).join('')}</div>` : '';
                        inner += (Array.isArray(group.subgroups) ? group.subgroups : []).map(sub => {
                            const subEntries = groupEntries.filter(entry => entry.subgroupId === sub.id);
                            const subOpen = !!currentTsaLessonGroupOpen[sub.id];
                            return `<div class="mt-2.5">
                                        ${groupHeadHTML(sub.id, sub.title, '', sub.icon, subEntries.length, 2)}
                                        ${subOpen ? `<div class="grid grid-cols-1 gap-2.5 mt-2.5">${subEntries.map(lessonRowHTML).join('')}</div>` : ''}
                                    </div>`;
                        }).join('');
                    }
                    return `<div class="tsa-lesson-group">
                                ${groupHeadHTML(group.id, group.title, group.subtitle, group.icon, groupEntries.length, 1)}
                                ${inner}
                            </div>`;
                }).join('');
            } else {
                listBodyHTML = `<div class="grid grid-cols-1 gap-2.5">${entries.map(lessonRowHTML).join('')}</div>`;
            }
            const sidebarHTML = `<aside class="tsa-lesson-sidebar">
                    <div class="tsa-lesson-course-head">
                        <span class="tsa-lesson-course-number">1</span>
                        <span class="flex-1 min-w-0">
                            <span class="block font-black leading-snug">${escapeHtml(module.title)} ${escapeHtml(section.title)}</span>
                            <span class="block text-xs font-bold opacity-70 mt-0.5">${lessons.length} bài học</span>
                        </span>
                        <span class="tsa-lesson-progress">${progress}%</span>
                    </div>
                    ${listBodyHTML}
                </aside>`;
            const viewerHTML = selectedIndex < 0
                ? `<section class="tsa-lesson-viewer">
                        <p class="tsa-course-eyebrow text-xs font-extrabold uppercase tracking-[0.18em]" style="--tsa-accent:${visual.accent};--tsa-accent-dark:${visual.accentDark}">${escapeHtml(section.title)} · ${escapeHtml(module.title)}</p>
                        <h4 class="text-2xl font-black leading-tight mt-1">Chọn mục tổng ôn để bắt đầu</h4>
                        <div class="tsa-lesson-viewer-empty mt-5">
                            <i class="fa-solid fa-hand-pointer text-5xl mb-4" style="color:${visual.accent}"></i>
                            <p class="text-xl font-black">Em bấm vào một mục ở danh sách bên phải nhé.</p>
                            <p class="text-sm mt-2">Mở mục muốn học, chọn bài, rồi xem Video bài giảng, Bản viết tay và Bài tập về nhà của bài đó.</p>
                        </div>
                    </section>`
                : renderTsaLessonViewerHTML(section, module, lessons[selectedIndex], selectedIndex, visual, entries[selectedIndex]);
            return `<div class="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_400px] gap-6 items-start">
                        ${viewerHTML}
                        ${sidebarHTML}
                    </div>`;
        }
        function renderTsaCourseModule() {
            const container = document.getElementById('course-tsa-container');
            const section = findTsaCourseSection(currentTsaCourseSectionId);
            const module = findTsaCourseModule(section, currentTsaCourseModuleId);
            if (!container || !section || !module) return;
            const visual = TSA_COURSE_PRESENTATION[section.id] || TSA_COURSE_PRESENTATION.math;
            setTsaCourseSubtitle(`${section.title} · ${module.title}`);

            let contentHTML = '';
            if (module.id === 'practice') {
                const exams = getTsaPracticeExams(section.id);
                contentHTML = exams.length > 0
                    ? `<div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">${exams.map(buildExamCardHTML).join('')}</div>`
                    : `<div class="tsa-course-empty">
                            <i class="fa-solid fa-file-pen tsa-course-empty-icon text-4xl mb-4" style="--tsa-accent:${visual.accent};--tsa-accent-dark:${visual.accentDark}"></i>
                            <p class="text-lg font-extrabold text-white">Chưa có đề luyện ${section.title}.</p>
                            <p class="text-sm mt-2">VLCM đang cập nhật đề cho phần này, quay lại sau nhé.</p>
                        </div>`;
            } else {
                contentHTML = renderTsaLessonListHTML(section, module, visual);
            }

            container.innerHTML = `<div class="animate-view tsa-section-${section.id}">
                <button type="button" class="tsa-course-back mb-6" style="--tsa-accent:${visual.accent};--tsa-accent-dark:${visual.accentDark}" onclick="openTsaCourseSection('${section.id}')">
                    <i class="fa-solid fa-arrow-left"></i> Quay lại ${section.title}
                </button>
                <div class="mb-6">
                    <p class="tsa-course-eyebrow text-xs font-extrabold uppercase tracking-[0.18em]" style="--tsa-accent:${visual.accent};--tsa-accent-dark:${visual.accentDark}">${section.title}</p>
                    <h3 class="text-2xl font-black text-navy leading-tight mt-1">${module.title}</h3>
                    <p class="text-sm text-gray-500 mt-1">${module.subtitle}</p>
                </div>
                ${contentHTML}
            </div>`;
        }

        // --- DANH SÁCH KHÓA HỌC (đọc từ coursesMeta trong data.js) ---
        function renderCourseList(type) {
            if (type === 'TSA') {
                renderTsaCourseHome();
                return;
            }
            const map = { 'HSA': 'course-hsa-container', 'THPT': 'course-thpt-container' };
            const container = document.getElementById(map[type]);
            if (!container) return;
            const list = (typeof coursesMeta !== 'undefined' ? coursesMeta : []).filter(c => c.type === type);
            if (list.length === 0) {
                container.innerHTML = `<div class="col-span-full bg-white rounded-2xl shadow-sm border border-dashed border-gray-300 p-10 text-center">
                    <div class="text-4xl mb-3">📚</div>
                    <p class="font-bold text-navy">Chưa có khóa học nào trong mục này.</p>
                    <p class="text-sm text-gray-500 mt-1">Khóa học đang được cập nhật, quay lại sau nhé.</p>
                </div>`;
                return;
            }
            container.innerHTML = list.map(buildGenericCourseCardHTML).join('');
        }

        // --- THANH ĐIỀU HƯỚNG LIQUID GLASS DƯỚI CÙNG ---
        function closeDockPopups() {
            ['dock-popup-practice', 'dock-popup-courses'].forEach(id => {
                const el = document.getElementById(id);
                if (el) el.classList.add('hidden');
            });
        }
        function toggleDockPopup(which, event) {
            if (event) event.stopPropagation();
            const popup = document.getElementById('dock-popup-' + which);
            const other = document.getElementById('dock-popup-' + (which === 'practice' ? 'courses' : 'practice'));
            if (other) other.classList.add('hidden');
            if (!popup) return;
            popup.classList.toggle('hidden');
        }
        function dockGo(viewName) {
            closeDockPopups();
            switchView(viewName);
        }
        function updateDockActive(viewName) {
            const map = {
                'exam-list': 'practice', 'exam-hsa-list': 'practice', 'exam-school-list': 'practice',
                'course-tsa-list': 'courses', 'course-hsa-list': 'courses', 'course-thpt-list': 'courses',
                'realtime-exam': 'realtime', 'documents': 'documents', 'settings': 'settings'
            };
            const key = viewName ? (map[viewName] || null) : null;
            document.querySelectorAll('.dock-btn').forEach(btn => {
                btn.classList.toggle('active', btn.dataset.dock === key);
            });
        }
        document.addEventListener('click', function (e) {
            if (!e.target.closest('#liquid-dock') && !e.target.closest('.dock-popup')) closeDockPopups();
        });

        function switchView(viewName) {
            if ((viewName === 'course-hsa-list' && !isVipUnlocked('course-hsa')) || (viewName === 'course-thpt-list' && !isVipUnlocked('course-thpt'))) {
                requirePurchaseScope(viewName === 'course-hsa-list' ? 'course-hsa' : 'course-thpt', () => switchView(viewName));
                return;
            }
            document.getElementById('profile-dropdown').classList.add('hidden');
            document.getElementById('view-search-results').classList.add('hidden');

            // Đóng sidebar mobile nếu đang mở
            const sidebar = document.getElementById('main-sidebar');
            const backdrop = document.getElementById('mobile-sidebar-backdrop');
            if (!backdrop.classList.contains('hidden')) {
                sidebar.classList.add('hidden');
                sidebar.classList.remove('flex');
                backdrop.classList.add('hidden');
            }

            const views = ['view-home', 'view-exam-list', 'view-exam-hsa-list', 'view-exam-school-list', 'view-course-tsa-list', 'view-course-hsa-list', 'view-course-thpt-list', 'view-realtime-exam', 'view-campfire', 'view-documents', 'view-settings', 'view-history'];
            
            if (viewName !== 'campfire' && typeof closeCampfire === 'function') closeCampfire();
            views.forEach(v => {
                let el = document.getElementById(v);
                if(el) { 
                    el.classList.add('hidden'); 
                    el.classList.remove('block', 'flex', 'animate-view'); 
                }
            });
            document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));

            let targetView = null;

            if (viewName === 'home') {
                targetView = document.getElementById('view-home');
                targetView.classList.add('block');
                document.getElementById('nav-home').classList.add('active');
                renderHomeDashboard();
            }
             else if (viewName === 'course-tsa-list') {
                targetView = document.getElementById('view-course-tsa-list');
                targetView.classList.add('block');
                document.getElementById('nav-course-tsa-list').classList.add('active');
                toggleCoursesMenu(true);
                renderCourseList('TSA');
            } else if (viewName === 'course-hsa-list') {
                targetView = document.getElementById('view-course-hsa-list');
                targetView.classList.add('block');
                document.getElementById('nav-course-hsa-list').classList.add('active');
                toggleCoursesMenu(true);
                renderCourseList('HSA');
            } else if (viewName === 'course-thpt-list') {
                targetView = document.getElementById('view-course-thpt-list');
                targetView.classList.add('block');
                document.getElementById('nav-course-thpt-list').classList.add('active');
                toggleCoursesMenu(true);
                renderCourseList('THPT');
            } else if (viewName === 'exam-list') {
                targetView = document.getElementById('view-exam-list');
                targetView.classList.add('block');
                document.getElementById('nav-exam-list').classList.add('active');
                togglePracticeMenu(true);
            } else if (viewName === 'exam-hsa-list') {
                targetView = document.getElementById('view-exam-hsa-list');
                targetView.classList.add('block');
                document.getElementById('nav-exam-hsa-list').classList.add('active');
                togglePracticeMenu(true);
            } else if (viewName === 'exam-school-list') {
                targetView = document.getElementById('view-exam-school-list');
                targetView.classList.add('block');
                document.getElementById('nav-exam-school-list').classList.add('active');
                togglePracticeMenu(true);
            } else if (viewName === 'realtime-exam') {
                targetView = document.getElementById('view-realtime-exam');
                targetView.classList.add('flex');
                document.getElementById('nav-campfire').classList.add('active');
                showRtLobbyInit();
            } else if (viewName === 'campfire') {
                targetView = document.getElementById('view-campfire');
                targetView.classList.add('block');
                document.getElementById('nav-campfire').classList.add('active');
                if (typeof openCampfire === 'function') openCampfire();
            } else if (viewName === 'documents') {
                targetView = document.getElementById('view-documents');
                targetView.classList.add('block');
                document.getElementById('nav-documents').classList.add('active');
                loadDocuments();
            } else if (viewName === 'settings') {
                targetView = document.getElementById('view-settings');
                targetView.classList.add('block');
                document.getElementById('nav-settings').classList.add('active');
                
                document.getElementById('profile-name').value = currentUser.name || '';
                document.getElementById('profile-email').value = currentSessionEmail || '';
                const sbdInput = document.getElementById('profile-sbd');
                if (sbdInput) sbdInput.value = currentUser.sbd || 'Đang cấp...';
                document.getElementById('profile-dob').value = currentUser.dob || '';
                document.getElementById('profile-phone').value = currentUser.phone || '';
                document.getElementById('profile-school').value = currentUser.school || '';
                document.getElementById('profile-class').value = currentUser.className || '';
                applyAppTheme(currentUser.theme || localStorage.getItem('vlcm_theme') || 'luxury');
                applyAppFont(currentUser.font || localStorage.getItem('vlcm_font') || 'be-vietnam');
                renderUserAvatar();
                if (typeof refreshVlcmWalletBalance === 'function') refreshVlcmWalletBalance();
            } else if (viewName === 'history') {
                targetView = document.getElementById('view-history');
                targetView.classList.add('block');
                document.getElementById('nav-history').classList.add('active');
                renderExamHistory();
                // Đánh giá lực học cần câu hỏi của các đề đã làm: tải đủ
                // (thường đã tải nền sau đăng nhập) rồi vẽ lại cho chính xác.
                if (typeof ensureAllExamQuestions === 'function') {
                    ensureAllExamQuestions().then(() => renderExamHistory());
                }
            }

            // ✅ Chuẩn
            if (targetView) {
                targetView.classList.remove('hidden');
                void targetView.offsetWidth; 
                targetView.classList.add('animate-view');
            }

            // Đồng bộ trạng thái thanh dock dưới cùng + đóng các hộp chọn nhanh
            closeDockPopups();
            updateDockActive(viewName);
            if (viewName !== 'realtime-exam') stopRtLobbyTimer();
        }

