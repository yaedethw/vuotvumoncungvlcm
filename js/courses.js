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
                    { id: 'review-methods', title: 'Tổng ôn & phương pháp kĩ năng', subtitle: 'Phương pháp kĩ năng và tổng ôn Vật lí, Sinh học, Hóa học.', icon: 'fa-flask', lessonGroups: [{ id: 'methods', title: '1. Phương pháp kĩ năng', subtitle: 'Nhận diện ngữ liệu và xử lí các dạng câu hỏi Khoa học.', icon: 'fa-compass', lessons: [{ title: "Nhận diện các dạng ngữ liệu và chiến lược làm bài", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Phương pháp xử lí các dạng câu hỏi thuộc ngữ liệu Biểu diễn dữ liệu", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Phương pháp xử lí các dạng câu hỏi thuộc ngữ liệu Tóm tắt nghiên cứu", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Phương pháp xử lí các dạng câu hỏi thuộc ngữ liệu Quan điểm xung đột", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Kĩ năng xử lí dạng bài đúng sai", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Kĩ năng xử lí dạng bài điền đáp án", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Kĩ năng xử lí bài đọc", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }] }, { id: 'subjects', title: '2. Vật lí, Sinh học, Hóa học', subtitle: 'Tổng ôn kiến thức ba môn Khoa học theo từng bài.', icon: 'fa-flask', subgroups: [{ id: 'physics', title: 'Vật lí', icon: 'fa-atom', lessons: [{ title: "Đơn vị đo - Sai số và kĩ năng xử lí sai số trong đo lường các đại lượng", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Động học", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Động lực học chất điểm", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Các định luật bảo toàn", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Dao động", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Sóng", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Trường điện", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Dòng điện và mạch điện", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Vật lí nhiệt", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Khí lí tưởng", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Trường từ", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Hạt nhân nguyên tử", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }] }, { id: 'biology', title: 'Sinh học', icon: 'fa-dna', lessons: [{ title: "Các cấp độ tổ chức của thế giới sống", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Tế bào, đơn vị cấu tạo và chức năng của sự sống", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Khái quát chung về sinh học vi sinh vật", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Trao đổi chất và năng lượng ở thực vật", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Sinh trưởng, phát triển, sinh sản và cảm ứng ở thực vật", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Trao đổi chất và năng lượng ở động vật", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Cảm ứng ở động vật", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Sinh trưởng, phát triển, sinh sản ở động vật", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "DNA - Gene và sự biểu hiện gene", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Biến dị cấp độ phân tử và cấp độ tế bào", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Các quy luật di truyền và di truyền người - Phần 1", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Các quy luật di truyền và di truyền người - Phần 2", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Di truyền học quần thể", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Ứng dụng di truyền học", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Các học thuyết tiến hóa", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Phát sinh sự sống và phát sinh, phát triển loài người", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Sinh thái học cá thể và quần thể", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Sinh thái học quần xã và hệ sinh thái", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }] }, { id: 'chemistry', title: 'Hóa học', icon: 'fa-vial', lessons: [{ title: "Một số kiến thức cơ bản hóa học vô cơ", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Một số phương pháp giải toán cơ bản", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Cấu tạo nguyên tử và Bảng tuần hoàn các nguyên tố hóa học", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Liên kết hóa học và phản ứng oxi hóa - khử", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Năng lượng hóa học và Tốc độ phản ứng hóa học", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { questions: [{"content": "Năng lượng của một liên kết hóa học ($E_b$) là năng lượng cần thiết để", "correctAnswer": "C", "explanation": "Năng lượng của một liên kết hóa học ($E_b$) là năng lượng cần thiết để phá vỡ 1 mol liên kết đó ở thể khí, tạo thành các nguyên tử ở thể khí.", "options": ["phá vỡ 2 mol liên kết đó ở thể khí, tạo thành các nguyên tử ở thể khí.", "phá vỡ 2 mol liên kết đó ở thể khí, tạo thành các phân tử ở thể khí.", "phá vỡ 1 mol liên kết đó ở thể khí, tạo thành các nguyên tử ở thể khí.", "phá vỡ 1 mol liên kết đó ở thể khí, tạo thành các phân tử ở thể khí."]}, {"content": "Công thức tính nhiệt của phản ứng từ năng lượng liên kết là", "correctAnswer": "B", "explanation": "Công thức tính nhiệt của phản ứng từ năng lượng liên kết là $\\Delta_rH_{298}^\\circ = \\sum E_b(cđ) - \\sum E_b(sp)$.", "options": ["$\\Delta_rH_{298}^\\circ = \\sum E_b(sp) - \\sum E_b(cđ)$", "$\\Delta_rH_{298}^\\circ = \\sum E_b(cđ) - \\sum E_b(sp)$", "$\\Delta_rH_{298}^\\circ = -\\sum E_b(cđ) - \\sum E_b(sp)$", "$\\Delta_rH_{298}^\\circ = \\sum E_b(cđ) + \\sum E_b(sp)$"]}, {"content": "Cho phản ứng hóa học sau:<br>$3O_2(g) \\rightarrow 2O_3(g)$<br>Biết năng lượng liên kết của một số liên kết cộng hóa trị được cho trong bảng sau:<br><table border=\"1\" cellpadding=\"6\" cellspacing=\"0\"><tr><th>Liên kết</th><th>$E_b$ (kJ/mol)</th></tr><tr><td>O = O</td><td>498</td></tr><tr><td>O – O</td><td>204</td></tr></table><br>Biến thiên enthalpy (kJ) của phản ứng là", "correctAnswer": "A", "explanation": "Công thức cấu tạo của $O_3$ là O=O→O.<br>$\\Delta_rH_{298}^\\circ = 3E_b(O=O) - 2[E_b(O=O) + E_b(O-O)]$<br>$= 3.498 - 2(498 + 204)$<br>$= +90$ kJ.", "options": ["+90 kJ.", "−90 kJ.", "+80 kJ.", "−80 kJ."]}, {"content": "Cho hợp chất hữu cơ X có công thức cấu tạo $CH_3-CH_2-CHO$. Phản ứng đốt cháy X tạo sản phẩm $CO_2$ và $H_2O$. Biết năng lượng liên kết của một số liên kết cộng hóa trị được cho trong bảng sau:<br><table border=\"1\" cellpadding=\"6\" cellspacing=\"0\"><tr><th>Liên kết</th><th>$E_b$ (kJ/mol)</th><th>Liên kết</th><th>$E_b$ (kJ/mol)</th></tr><tr><td>O = O</td><td>498</td><td>O – H</td><td>467</td></tr><tr><td>C = O</td><td>745</td><td>C – H</td><td>413</td></tr><tr><td>C – C</td><td>347</td><td></td><td></td></tr></table><br>Biến thiên enthalpy (kJ) của phản ứng đốt cháy hợp chất hữu cơ X là", "correctAnswer": "C", "explanation": "Phản ứng đốt cháy hợp chất hữu cơ X:<br>$C_3H_6O(g) + 4O_2(g) \\xrightarrow{t^\\circ} 3CO_2(g) + 3H_2O(g)$<br>$\\Delta_rH_{298}^\\circ = 6E_b(C-H) + 2E_b(C-C) + E_b(C=O) + 4E_b(O=O) - 3[2E_b(C=O)] - 3[2E_b(O-H)]$<br>$= 6.413 + 2.347 + 745 + 4.498 - 3.2.745 - 3.2.467$<br>$= -1363$ kJ.", "options": ["+1363 kJ.", "−1734 kJ.", "−1363 kJ.", "+1784 kJ."]}, {"content": "Phản ứng đốt cháy chất hữu cơ X xảy ra như sau:<br>$X(g) + aO_2(g) \\rightarrow 2CO_2(g) + 3H_2O(l)$<br>$\\Delta_rH_{298}^\\circ = -1413$ kJ/mol<br>Biết nhiệt bay hơi của $H_2O$ ở 25°C là 44 kJ/mol, tổng năng lượng liên kết của tất cả các phân tử tham gia phản ứng là 4413 kJ/mol và năng lượng liên kết C=O là 745 kJ/mol. Năng lượng liên kết trung bình giữa O và H trong $H_2O(g)$ là", "correctAnswer": "B", "explanation": "Hướng dẫn giải:<br>Ta có:<br>$X(g) + aO_2(g) \\xrightarrow{\\Delta_1H} 2CO_2(g) + 3H_2O(l)$<br>$\\Delta_3H$ tương ứng với $2CO_2(g) + 3H_2O(g)$, với $\\Delta_2H$ là nhiệt bay hơi của nước.<br>$\\rightarrow \\Delta_3H = \\Delta_1H + \\Delta_2H = -1413 + 44 = -1369$ kJ<br>$\\Delta_3H = \\sum E_b(cđ) - [2.2.E_b(C=O)] - 3.2.E_b(O-H)$<br>$\\rightarrow -1369 = 4413 - 4.745 - 6.E_b(O-H)$<br>$\\rightarrow E_b(O-H) = 467$ kJ/mol.", "options": ["396 kJ/mol.", "467 kJ/mol.", "369 kJ/mol.", "784 kJ/mol."]}, {"content": "Phản ứng nào sau đây là phản ứng tỏa nhiệt?", "correctAnswer": "C", "explanation": "Phản ứng oxi hóa glucose trong cơ thể giải phóng nhiệt lượng → Phản ứng tỏa nhiệt.<br>Các phản ứng còn lại cần cung cấp nhiệt lượng để phản ứng xảy ra → Phản ứng thu nhiệt.", "options": ["Phản ứng nhiệt phân muối $KMnO_4$.", "Phản ứng phân hủy khí $NH_3$.", "Phản ứng oxi hóa glucose trong cơ thể.", "Phản ứng nhiệt phân muối $CaCO_3$."]}, {"content": "Chọn nội dung phù hợp nhất để điền vào chỗ trống sau:<br>Biến thiên enthalpy của phản ứng là……………", "correctAnswer": "A", "explanation": "Biến thiên enthalpy của phản ứng là nhiệt lượng tỏa ra hay thu vào của phản ứng ở điều kiện đẳng áp.", "options": ["nhiệt lượng tỏa ra hay thu vào của phản ứng ở điều kiện đẳng áp.", "nhiệt lượng tỏa ra của phản ứng ở điều kiện đẳng áp.", "nhiệt lượng thu vào của phản ứng ở điều kiện đẳng áp.", "nhiệt lượng tỏa ra hay thu vào của phản ứng ở điều kiện đẳng tích."]}, {"content": "Phản ứng nào sau đây là phản ứng thu nhiệt?", "correctAnswer": "B", "explanation": "Phản ứng có $\\Delta_rH > 0$ là phản ứng thu nhiệt<br>$\\rightarrow$ Chọn: $CaCO_3(s) \\xrightarrow{t^\\circ} CaO(s) + CO_2(g)$ &nbsp; $\\Delta_rH_{298}^\\circ = +176,0$ kJ.", "options": ["$2H_2(g) + O_2(g) \\rightarrow 2H_2O(l)$ &nbsp; $\\Delta_rH_{298}^\\circ = -571,6$ kJ", "$CaCO_3(s) \\xrightarrow{t^\\circ} CaO(s) + CO_2(g)$ &nbsp; $\\Delta_rH_{298}^\\circ = +176,0$ kJ", "$C_2H_4(g) + H_2(g) \\rightarrow C_2H_6(g)$ &nbsp; $\\Delta_rH_{298}^\\circ = -137,0$ kJ", "$2Na(s) + Cl_2(g) \\rightarrow 2NaCl(s)$ &nbsp; $\\Delta_rH_{298}^\\circ = -411,1$ kJ"]}, {"content": "Graphite (than chì) là một dạng thù hình của carbon, có ứng dụng làm ruột bút chì, lõi pin, điện cực trong bình điện phân... Cho phương trình nhiệt hóa học khi đốt cháy graphite:<br>$C(graphite) + O_2(g) \\xrightarrow{t^\\circ} CO_2(g)$ &nbsp; $\\Delta_rH_{298}^\\circ = -393,5$ kJ<br>Lượng nhiệt tỏa ra khi đốt cháy 6 gam graphite có giá trị là", "correctAnswer": "B", "explanation": "Từ phương trình nhiệt hóa học khi đốt cháy ta có:<br>Đốt cháy 12 gam graphite tỏa ra lượng nhiệt 393,5 kJ.<br>$\\rightarrow$ Lượng nhiệt tỏa ra khi đốt cháy 6 gam graphite là 196,75 kJ.", "options": ["176,34 kJ.", "196,75 kJ.", "128,64 kJ.", "393,50 kJ."]}, {"content": "Ở 25°C, đốt cháy hoàn toàn 3,6 gam hợp chất hữu cơ $C_5H_{12}$ ở thể khí bằng một lượng dư oxi trong một bom nhiệt lượng kế. Biết nhiệt cháy của $C_5H_{12}$ là −2080 kJ/mol. Sau phản ứng, nhiệt độ của hệ là 28°C. Khi đốt cháy gam 24 gam $CH_4$ trong bom nhiệt kế đó, nhiệt độ tăng thêm 34,7°C. Nhiệt cháy của $CH_4$ là", "correctAnswer": "C", "explanation": "Đốt 1 mol (72 gam) $C_5H_{12}$ tỏa ra lượng nhiệt là 2080 kJ.<br>Đốt 3,6 gam $C_5H_{12}$ tỏa ra lượng nhiệt là $\\dfrac{3,6.2080}{72} = 104$ kJ<br>Nhiệt dung của bom nhiệt lượng kế $C = \\dfrac{104}{3} = 34,667$ kJ/°C<br>Đốt 24 gam $CH_4$ tỏa ra lượng nhiệt là $34,667.34,7 \\approx 1203$ kJ<br>Đốt 1 mol (16 gam) $CH_4$ tỏa ra lượng nhiệt là $\\dfrac{16.1203}{24} = 802$ kJ<br>Nhiệt cháy của $CH_4$ là -802 kJ/mol.", "options": ["27,134 kJ/mol.", "34,667 kJ/mol.", "-802 kJ/mol.", "29,350 kJ/mol."]}, {"content": "Phát biểu nào sau đây đúng?", "correctAnswer": "A", "explanation": "Phát biểu đúng: Enthalpy tạo thành của một chất là nhiệt kèm theo phản ứng tạo thành 1 mol chất đó từ các đơn chất bền nhất.<br>Các phát biểu còn lại sai. Vì biến thiên enthalpy của phản ứng khác enthalpy tạo thành của một chất. Cụ thể:<br>- Biến thiên enthalpy của phản ứng là nhiệt lượng tỏa ra hay thu vào của một phản ứng hóa học trong quá trình đẳng áp (áp suất không đổi).<br>- Enthalpy tạo thành của một chất là nhiệt kèm theo phản ứng tạo thành 1 mol chất đó từ các đơn chất bền nhất.<br>- Đơn vị của biến thiên enthalpy (ví dụ kJ) khác đơn vị của enthalpy tạo thành (ví dụ kJ/mol).", "options": ["Enthalpy tạo thành của một chất là nhiệt kèm theo phản ứng tạo thành 1 mol chất đó từ các đơn chất bền nhất.", "Enthalpy tạo thành của một chất là nhiệt lượng tỏa ra hay thu vào của một phản ứng hóa học trong quá trình đẳng áp (áp suất không đổi).", "Biến thiên enthalpy của phản ứng là enthalpy tạo thành của một chất.", "Biến thiên enthalpy của phản ứng và enthalpy tạo thành của một chất có cùng đơn vị đo."]}, {"content": "Công thức tính nhiệt của phản ứng từ enthalpy tạo thành là", "correctAnswer": "A", "explanation": "Công thức tính nhiệt của phản ứng từ enthalpy tạo thành là $\\Delta_rH_{298}^\\circ = \\sum \\Delta_fH_{298}^\\circ(sp) - \\sum \\Delta_fH_{298}^\\circ(cđ)$.", "options": ["$\\Delta_rH_{298}^\\circ = \\sum \\Delta_fH_{298}^\\circ(sp) - \\sum \\Delta_fH_{298}^\\circ(cđ)$", "$\\Delta_rH_{298}^\\circ = \\sum \\Delta_fH_{298}^\\circ(cđ) - \\sum \\Delta_fH_{298}^\\circ(sp)$", "$\\Delta_rH_{298}^\\circ = \\sum \\Delta_fH_{298}^\\circ(sp) + \\sum \\Delta_fH_{298}^\\circ(cđ)$", "$\\Delta_rH_{298}^\\circ = -\\sum \\Delta_fH_{298}^\\circ(sp) - \\sum \\Delta_fH_{298}^\\circ(cđ)$"]}, {"content": "Biết nhiệt tạo thành chuẩn của $NH_3$ bằng -46 kJ/mol. Cho phản ứng:<br>$N_2(g) + 3H_2(g) \\rightarrow 2NH_3(g)$<br>Khi tổng hợp được 1,7 tấn $NH_3$ thì", "correctAnswer": "B", "explanation": "$\\Delta_rH_{298}^\\circ = 2\\Delta_fH_{298}^\\circ(NH_3(g)) - [\\Delta_fH_{298}^\\circ(N_2(g)) + 3\\Delta_fH_{298}^\\circ(H_2(g))]$<br>$= 2.(-46) - (0 + 3.0) = -92$ kJ.<br>Khi tổng hợp được 1,7 tấn $= 1,7.10^6$ g $NH_3$ thì nhiệt lượng tỏa ra là $\\dfrac{1,7.10^6}{2.17}.(-92) = 4,6.10^6$ kJ.", "options": ["toả ra nhiệt lượng $5,7.10^6$ kJ.", "toả ra nhiệt lượng $4,6.10^6$ kJ.", "thu vào nhiệt lượng $2,6.10^6$ kJ.", "thu vào nhiệt lượng $1,7.10^6$ kJ."]}, {"content": "Từ quặng sắt chứa $FeS_2$, người ta tạo ra $Fe_2O_3$ theo phản ứng sau:<br>$4FeS_2(s) + 11O_2(g) \\xrightarrow{t^\\circ} 2Fe_2O_3(s) + 8SO_2(g)$ &nbsp; $\\Delta_rH_{298}^\\circ = -3313,8$ kJ<br>Biết nhiệt tạo thành chuẩn của $FeS_2(s)$, $Fe_2O_3(s)$, $SO_2(g)$ lần lượt là -177,9 kJ/mol; -825,5 kJ/mol; -296,8 kJ/mol. Khi có 16 gam $Fe_2O_3$ tạo thành thì nhiệt lượng giải phóng ra là", "correctAnswer": "D", "explanation": "$\\Delta_rH_{298}^\\circ = 2\\Delta_fH_{298}^\\circ(Fe_2O_3(s)) + 8\\Delta_fH_{298}^\\circ(SO_2(g)) - 4\\Delta_fH_{298}^\\circ(FeS_2(s)) - 11\\Delta_fH_{298}^\\circ(O_2(g))$<br>$= 2.(-825,5) + 8.(-296,8) - 4.(-177,9) - 11.0$<br>$= -3313,8$ kJ/mol.<br>$n_{Fe_2O_3} = \\dfrac{16}{160} = 0,1$ mol<br>Khi có 16 gam $Fe_2O_3$ tạo thành thì nhiệt lượng giải phóng ra là $\\dfrac{3313,8}{2}.0,1 = 165,69$ kJ.", "options": ["237,24 kJ/mol.", "441,10 kJ/mol.", "331,38 kJ/mol.", "165,69 kJ/mol."]}, {"content": "So sánh tốc độ của 2 phản ứng sau (thực hiện ở cùng nhiệt độ):<br>Zn (bột) + dung dịch $CuSO_4$ 1M (1)<br>Zn (hạt) + dung dịch $CuSO_4$ 1M (2)<br>Kết quả thu được là", "correctAnswer": "A", "explanation": "Ở thí nghiệm (1) kẽm dùng ở dạng bột nên diện tích tiếp xúc lớn khi dùng kẽm ở dạng hạt nên tốc độ phản ứng (1) xảy ra nhanh hơn.", "options": ["tốc độ phản ứng (1) nhanh hơn tốc độ phản ứng (2).", "tốc độ phản ứng (2) nhanh hơn tốc độ phản ứng (1).", "tốc độ phản ứng xảy ra như nhau.", "không xác định được."]}, {"content": "Phát biểu nào sau đây là đúng về xúc tác?", "correctAnswer": "B", "explanation": "Chất xúc tác làm tăng tốc độ của phản ứng hóa học, nhưng vẫn bảo toàn về chất và lượng khi phản ứng kết thúc.", "options": ["Xúc tác giúp làm tăng năng lượng hoạt hóa của phản ứng.", "Khối lượng xúc tác không thay đổi sau phản ứng.", "Xúc tác không tương tác với các chất trong quá trình phản ứng.", "Xúc tác kết hợp với sản phẩm phản ứng tạo thành hợp chất bền."]}, {"content": "Các enzyme là chất xúc tác, có chức năng", "correctAnswer": "A", "explanation": "Chất xúc tác làm tăng tốc độ của phản ứng hóa học (cụ thể là làm giảm năng lượng hoạt hóa của phản ứng) nhưng vẫn bảo toàn về chất và lượng khi phản ứng kết thúc.", "options": ["giảm năng lượng hoạt hoá của phản ứng.", "tăng năng lượng hoạt hoá của phản ứng.", "tăng nhiệt độ của phản ứng.", "giảm nhiệt độ của phản ứng."]}, {"content": "Khi cho cùng một lượng nhôm vào cốc đựng dung dịch axit HCl 0,1M, tốc độ phản ứng sẽ lớn nhất khi dùng nhôm ở dạng nào sau đây?", "correctAnswer": "B", "explanation": "Khi cho cùng một lượng nhôm vào cốc đựng dung dịch axit HCl 0,1M, tốc độ phản ứng sẽ lớn nhất khi dùng nhôm ở dạng bột mịn, khuấy đều. Khi đó diện tích tiếp xúc của nhôm với axit là lớn nhất → Tốc độ phản ứng lớn nhất.", "options": ["Dạng viên nhỏ.", "Dạng bột mịn, khuấy đều.", "Dạng tấm mỏng.", "Dạng nhôm dây."]}, {"content": "Khi tăng nhiệt độ thì tốc độ phản ứng hóa học", "correctAnswer": "C", "explanation": "Khi tăng nhiệt độ thì tốc độ phản ứng hóa học tăng.", "options": ["giảm rồi tăng.", "tăng rồi giảm.", "tăng.", "giảm."]}, {"content": "Trong phòng thí nghiệm, khí $SO_2$ có thể được điều chế từ muối $Na_2SO_3$ với dung dịch $H_2SO_4$. Tốc độ thoát khí $SO_2$ sẽ nhanh hơn nếu áp dụng biện pháp nào sau đây?", "correctAnswer": "D", "explanation": "Tốc độ thoát khí sẽ nhanh hơn nếu: Đun nóng hỗn hợp (yếu tố nhiệt độ) và sử dụng dung dịch $H_2SO_4$ đặc (yếu tố nồng độ).", "options": ["Đun nóng hỗn hợp và sử dụng muối ở dạng hạt", "Làm lạnh hỗn hợp và sử dụng dung dịch $H_2SO_4$ đặc", "Sử dụng muối ở dạng bột và làm lạnh hỗn hợp", "Đun nóng hỗn hợp và sử dụng dung dịch $H_2SO_4$ đặc"]}, {"content": "Xét công thức Van't Hoff $\\dfrac{v_{t_2}}{v_{t_1}} = \\gamma^{\\frac{t_2-t_1}{10}}$<br>Trong công thức trên, $v_{t_2}$ là", "correctAnswer": "A", "explanation": "Xét công thức Van't Hoff $\\dfrac{v_{t_2}}{v_{t_1}} = \\gamma^{\\frac{t_2-t_1}{10}}$<br>Trong công thức trên, $v_{t_2}$ là tốc độ của phản ứng tại nhiệt độ $t_2$.", "options": ["tốc độ của phản ứng tại nhiệt độ $t_2$.", "tốc độ của phản ứng tại nhiệt độ $t_1$.", "kí hiệu nhiệt độ của phản ứng.", "hệ số nhiệt độ."]}, {"content": "Xét các phản ứng xảy ra trong bình kín:<br>$2CO(g) + O_2(g) \\rightarrow 2CO_2(g)$ (1)<br>$NH_4Cl(s) \\rightarrow NH_3(g) + HCl(g)$ (2)<br>$CaCO_3(s) \\rightarrow CaO(s) + CO_2(g)$ (3)<br>Yếu tố áp suất ảnh hưởng đến tốc độ của phản ứng", "correctAnswer": "B", "explanation": "Áp suất ảnh hưởng đến tốc độ phản ứng đối với chất phản ứng là chất khí, nên yếu tố áp suất sẽ ảnh hưởng đến tốc độ của phản ứng (1) vì CO và $O_2$ đều là chất khí.", "options": ["(2).", "(1).", "(1) và (2).", "(3)."]}, {"content": "Khi nhiệt độ phòng là 25 °C, cho 10 g đá vôi (dạng viên) vào cốc đựng 100 g dung dịch HCl loãng và nhanh chóng cho lên một cân điện tử. Đọc giá trị khối lượng cốc tại thời điểm ban đầu và sau 1 phút. Lặp lại thí nghiệm khi nhiệt độ phòng là 35 °C. Kết quả thí nghiệm được ghi trong bảng sau:<br><table border=\"1\" cellpadding=\"6\" cellspacing=\"0\"><tr><th rowspan=\"2\">STT</th><th rowspan=\"2\">Nhiệt độ (°C)</th><th colspan=\"2\">Khối lượng cốc (g)</th></tr><tr><th>Thời điểm đầu</th><th>Sau 1 phút</th></tr><tr><td>1</td><td>25</td><td>235,40</td><td>235,13</td></tr><tr><td>2</td><td>35</td><td>235,78</td><td>235,21</td></tr></table><br>Hệ số nhiệt độ của phản ứng là", "correctAnswer": "A", "explanation": "$CaCO_3 + 2HCl \\rightarrow CaCl_2 + CO_2 + H_2O$<br>x &nbsp;→&nbsp; x → x &nbsp;(mol)<br>- Tại thời điểm 25 °C:<br>+ Khối lượng cốc giảm $= m_{CO_2} = 44x = 235,40 - 235,13$<br>$\\rightarrow x = 6,14.10^{-3}$ mol<br>+ Tốc độ phản ứng ở 25 °C là $v_{tb} = \\dfrac{\\Delta n_{CO_2}}{\\Delta t} = \\dfrac{6,14.10^{-3}}{1} = 6,14.10^{-3}$ mol/min<br>- Tại thời điểm 35 °C<br>+ Khối lượng cốc giảm $= m_{CO_2} = 44x = 235,78 - 235,21$<br>$\\rightarrow x = 0,013$ mol<br>+ Tốc độ phản ứng ở 35 °C là $v_{tb} = \\dfrac{\\Delta n_{CO_2}}{\\Delta t} = \\dfrac{0,013}{1} = 0,013$ mol/min<br>- Hệ số nhiệt độ của phản ứng là $\\gamma = \\dfrac{v_{35}}{v_{25}} = \\dfrac{0,013}{6,14.10^{-3}} = 2,12$.", "options": ["2,12.", "4,24.", "1,01.", "3,02."]}, {"content": "Xét phản ứng: aA + bB → cC + dD<br>Biểu thức định luật tác dụng khối lượng của phản ứng có dạng $v = k.(C_A)^a.(C_B)^b$<br>Bậc của phản ứng có giá trị bằng", "correctAnswer": "C", "explanation": "Bậc của phản ứng có giá trị bằng a + b.", "options": ["a + b + c", "a + b + c + d", "a + b.", "a – b."]}, {"content": "Phosgen ($COCl_2$) là một chất độc hoá học được sử dụng trong chiến tranh thế giới thứ nhất. Phản ứng tổng hợp phosgen như sau: $CO + Cl_2 \\rightarrow COCl_2$.<br>Biểu thức tốc độ phản ứng có dạng: $v = k.C_{CO}.C_{Cl_2}^{\\frac{3}{2}}$<br>Nếu tăng nồng độ CO lên 8 lần thì tốc độ phản ứng", "correctAnswer": "A", "explanation": "- Dựa theo biểu thức tốc độ tức thời ta có:<br>$v = k.C_{CO}.C_{Cl_2}^{\\frac{3}{2}}$<br>- Khi nồng độ CO tăng 8 lần ta có:<br>$v' = k.8.C_{CO}.C_{Cl_2}^{\\frac{3}{2}} = 8v$<br>$\\rightarrow$ Tốc độ phản ứng tăng 8 lần.", "options": ["tăng 8 lần.", "tăng 4 lần.", "giảm 8 lần.", "giảm 4 lần."]}, {"content": "Tốc độ phản ứng là", "correctAnswer": "C", "explanation": "Tốc độ phản ứng là: đại lượng đặc trưng cho sự thay đổi nồng độ của chất đầu hoặc sản phẩm trong một đơn vị thời gian.", "options": ["đại lượng đặc trưng cho sự thay đổi nồng độ của sản phẩm trong một đơn vị thời gian.", "đại lượng đặc trưng cho sự thay đổi nồng độ của chất đầu trong một đơn vị thời gian.", "đại lượng đặc trưng cho sự thay đổi nồng độ của chất đầu hoặc sản phẩm trong một đơn vị thời gian.", "độ biến thiên lượng chất của các chất phản ứng trong một đơn vị thời gian."]}, {"content": "Cho phản ứng phân hủy:<br>$N_2O_5(g) \\rightarrow N_2O_4(g) + \\dfrac{1}{2}O_2(g)$<br>Biểu thức tính tốc độ trung bình của phản ứng là", "correctAnswer": "B", "explanation": "Biểu thức tốc độ trung bình của phản ứng:<br>$v_{tb} = -\\dfrac{\\Delta C_{N_2O_5}}{\\Delta t} = \\dfrac{\\Delta C_{N_2O_4}}{\\Delta t} = \\dfrac{2.\\Delta C_{O_2}}{\\Delta t}$.", "options": ["$v_{tb} = -\\dfrac{\\Delta C_{N_2O_5}}{\\Delta t} = -\\dfrac{\\Delta C_{N_2O_4}}{\\Delta t} = -\\dfrac{2.\\Delta C_{O_2}}{\\Delta t}$", "$v_{tb} = -\\dfrac{\\Delta C_{N_2O_5}}{\\Delta t} = \\dfrac{\\Delta C_{N_2O_4}}{\\Delta t} = \\dfrac{2.\\Delta C_{O_2}}{\\Delta t}$", "$v_{tb} = -\\dfrac{\\Delta C_{N_2O_5}}{\\Delta t} = \\dfrac{\\Delta C_{N_2O_4}}{\\Delta t} = \\dfrac{1}{2}.\\dfrac{\\Delta C_{O_2}}{\\Delta t}$", "$v_{tb} = \\dfrac{\\Delta C_{N_2O_5}}{\\Delta t} = -\\dfrac{\\Delta C_{N_2O_4}}{\\Delta t} = -\\dfrac{1}{2}.\\dfrac{\\Delta C_{O_2}}{\\Delta t}$"]}, {"content": "Thả 1 mảnh magnesium có khối lượng 0,1 g vào dung dịch HCl loãng. Tốc độ trung bình của phản ứng là 0,02 g/s. Sau bao lâu thì mảnh magnesium tan hết?", "correctAnswer": "C", "explanation": "Phản ứng: $Mg + 2HCl \\rightarrow MgCl_2 + H_2$<br>Ta có: $v_{tb} = -\\dfrac{0-0,1}{\\Delta t} \\leftrightarrow 0,02 = -\\dfrac{0-0,1}{\\Delta t} \\rightarrow \\Delta t = 5$ s.", "options": ["4 giây.", "3 giây.", "5 giây.", "6 giây."]}, {"content": "Hai phương trình hóa học xảy ra với cùng một lượng $Cl_2$ như sau:<br>$Mg(s) + Cl_2(g) \\rightarrow MgCl_2(s)$ (1)<br>$2Na(s) + Cl_2(g) \\rightarrow 2NaCl(s)$ (2)<br>Sau 1 phút lượng $MgCl_2$ được tạo ra là 2,85 gam. Nếu tốc độ trung bình phản ứng (2) tương đương phản ứng (1) thì lượng Na đã phản ứng sau 1 phút là", "correctAnswer": "B", "explanation": "$n_{MgCl_2} = 0,03$ mol.<br>$\\bar{v}_{(1)} = \\dfrac{\\Delta n_{MgCl_2}}{\\Delta t} = \\dfrac{0,03-0}{60} = 5.10^{-4}$ mol/s<br>$\\bar{v}_{(2)} = -\\dfrac{1}{2}.\\dfrac{\\Delta n_{Na}}{\\Delta t}$<br>$\\rightarrow -\\dfrac{1}{2}.\\dfrac{\\Delta n_{Na}}{\\Delta t} = 5.10^{-4} \\rightarrow \\Delta n_{Na} = -0,06$ mol<br>$\\rightarrow$ Lượng Na đã phản ứng sau 1 phút là $23.0,06 = 1,38$ gam.", "options": ["0,23 gam.", "1,38 gam.", "0,69 gam.", "2,76 gam."]}, {"content": "Cho phản ứng: $CO(g) + H_2O(g) \\rightarrow CO_2(g) + H_2(g)$<br>Biểu thức định luật tác dụng khối lượng của phản ứng có dạng $v = k.C_{CO}.C_{H_2O}$<br>Phản ứng có bậc", "correctAnswer": "A", "explanation": "Biểu thức định luật tác dụng khối lượng của phản ứng có dạng $v = k.C_{CO}.C_{H_2O}$<br>$\\rightarrow$ Phản ứng bậc 2.", "options": ["2.", "3.", "1.", "4."]}] } }, { title: "Nguyên tố nhóm halogen và hợp chất", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Cân bằng hóa học", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Nitrogen - Sulfur", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Đại cương về hóa học hữu cơ và Hydrocarbon", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Dẫn xuất halogen - alcohol - phenol", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Hợp chất carbonyl - carboxylic acid", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Ester - Lipid", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Carbohydrate", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Hợp chất chứa nitrogen", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Polymer", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Pin điện và điện phân", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Đại cương về kim loại", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Kim loại kiềm và kiềm thổ", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }, { title: "Sơ lược về kim loại chuyển tiếp dãy thứ nhất và phức chất", lecture: { url: '', text: '' }, handwritten: { url: '', text: '' }, homework: { url: '', text: '' } }] }] }] },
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
                const key = [currentTsaCourseSectionId, currentTsaCourseModuleId, currentTsaCourseLessonIndex, lesson ? lesson.title : ''].join('|');
                if (!tsaHomeworkState || tsaHomeworkState.key !== key) {
                    tsaHomeworkState = { key, questions: data.questions, idx: 0, answers: {}, done: false };
                }
                return `<div class="tsa-lesson-panel mt-4">
                        <h4 class="text-lg font-black mb-3"><i class="fa-solid ${part.icon} mr-2" style="color:${part.color}"></i>${part.title}</h4>
                        <div id="tsa-homework-box">${tsaHomeworkHTML()}</div>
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
        // --- Bài tập về nhà: làm trực tiếp trên máy, câu từ lesson.homework.questions ---
        let tsaHomeworkState = null;
        function tsaHomeworkHTML() {
            const w = tsaHomeworkState; if (!w) return '';
            const total = w.questions.length;
            const answered = Object.keys(w.answers).length;
            const correct = w.questions.reduce((sum, q, i) => sum + (w.answers[i] === q.correctAnswer ? 1 : 0), 0);
            const wrong = answered - correct;
            const name = (typeof currentUser !== 'undefined' && currentUser && currentUser.name) ? currentUser.name : '';
            const grid = w.questions.map((q, i) => {
                const a = w.answers[i];
                const cls = a === undefined ? '' : (a === q.correctAnswer ? ' is-correct' : ' is-wrong');
                return `<button type="button" class="tsa-hw-grid-btn${cls}${i === w.idx && !w.done ? ' is-current' : ''}" onclick="tsaHomeworkJump(${i})" aria-label="Câu ${i + 1}">${i + 1}</button>`;
            }).join('');
            const side = `<aside class="tsa-hw-side">
                    <p class="tsa-hw-side-title">Thông tin học sinh</p>
                    <div class="tsa-hw-student"><span>Họ tên</span><b>${escapeHtml(name)}</b></div>
                    <p class="tsa-hw-side-count">Đã làm ${answered}/${total} câu · Đúng ${correct} câu</p>
                    <div class="tsa-hw-progress"><div style="width:${Math.round(answered / total * 100)}%"></div></div>
                    <p class="tsa-hw-legend-title">Chỉ thị màu sắc</p>
                    <div class="tsa-hw-legend"><span class="tsa-hw-legend-dot is-unanswered">${total - answered}</span> Chưa làm</div>
                    <div class="tsa-hw-legend"><span class="tsa-hw-legend-dot is-correct">${correct}</span> Đã làm đúng</div>
                    <div class="tsa-hw-legend"><span class="tsa-hw-legend-dot is-wrong">${wrong}</span> Đã làm sai</div>
                    <div class="tsa-hw-grid">${grid}</div>
                </aside>`;
            if (w.done) {
                return `<div class="tsa-hw-layout"><div class="tsa-hw-main"><div class="tsa-hw-card tsa-hw-done">
                        <p class="tsa-hw-done-title">Hoàn thành bài tập về nhà!</p>
                        <p>Bạn đúng <b>${correct}/${total}</b> câu.</p>
                        <button type="button" class="tsa-hw-btn is-primary" onclick="tsaHomeworkRestart()">Làm lại</button>
                    </div></div>${side}</div>`;
            }
            const q = w.questions[w.idx];
            const picked = w.answers[w.idx];
            const locked = picked !== undefined;
            const opts = (q.options || []).map((op, i) => {
                const letter = 'ABCD'[i];
                const cls = locked ? (letter === q.correctAnswer ? ' is-correct' : (letter === picked ? ' is-wrong' : '')) : '';
                return `<button type="button" class="tsa-hw-opt${cls}" ${locked ? 'disabled' : ''} onclick="tsaHomeworkAnswer('${letter}')"><b>${letter}.</b> <span>${op}</span></button>`;
            }).join('');
            const feedback = locked
                ? `<div class="tsa-hw-feedback ${picked === q.correctAnswer ? 'is-ok' : 'is-bad'}">${picked === q.correctAnswer ? 'Đúng rồi!' : 'Chưa đúng. Đáp án đúng là ' + q.correctAnswer + '.'}${q.explanation ? `<div class="tsa-hw-explain">${q.explanation}</div>` : ''}</div>`
                : '';
            return `<div class="tsa-hw-layout"><div class="tsa-hw-main">
                <div class="tsa-hw-card">
                    <div class="tsa-hw-qrow">
                        <span class="tsa-hw-num">${w.idx + 1}</span>
                        <div class="tsa-hw-q">${q.content || ''}</div>
                    </div>
                    <div class="tsa-hw-opts">${opts}</div>
                    ${feedback}
                </div>
                <div class="tsa-hw-actions">
                    <button type="button" class="tsa-hw-btn is-nav" ${w.idx === 0 ? 'disabled' : ''} onclick="tsaHomeworkStep(-1)" aria-label="Câu trước">&lt;</button>
                    ${w.idx < total - 1
                        ? `<button type="button" class="tsa-hw-btn is-nav" onclick="tsaHomeworkStep(1)">Câu tiếp &gt;</button>`
                        : `<button type="button" class="tsa-hw-btn is-nav" onclick="tsaHomeworkFinish()">Xem kết quả</button>`}
                </div>
            </div>${side}</div>`;
        }
        function tsaHomeworkJump(i) {
            const w = tsaHomeworkState; if (!w) return;
            w.idx = i; w.done = false;
            tsaHomeworkRender();
        }
        function tsaHomeworkRender() {
            const box = document.getElementById('tsa-homework-box');
            if (box) box.innerHTML = tsaHomeworkHTML();
            if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([box]).catch(() => {});
        }
        function tsaHomeworkAnswer(letter) {
            const w = tsaHomeworkState; if (!w || w.done || w.answers[w.idx] !== undefined) return;
            w.answers[w.idx] = letter;
            tsaHomeworkRender();
        }
        function tsaHomeworkStep(d) {
            const w = tsaHomeworkState; if (!w) return;
            w.idx = Math.min(w.questions.length - 1, Math.max(0, w.idx + d));
            tsaHomeworkRender();
        }
        function tsaHomeworkFinish() { if (tsaHomeworkState) { tsaHomeworkState.done = true; tsaHomeworkRender(); } }
        function tsaHomeworkRestart() {
            if (!tsaHomeworkState) return;
            tsaHomeworkState.idx = 0; tsaHomeworkState.answers = {}; tsaHomeworkState.done = false;
            tsaHomeworkRender();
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

