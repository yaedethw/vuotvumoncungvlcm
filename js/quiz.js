// ============================================================
// QUIZ LÝ THUYẾT THEO CHỦ ĐỀ — Flashcard + Quiz
// Phục vụ các môn lý thuyết: Vật lí, Hóa học, Sinh học.
// Luồng học: chọn môn -> chọn chủ đề -> lật thẻ ghi nhớ lý
// thuyết (Chưa thuộc / Đã thuộc) -> làm quiz 10 câu đúng chủ
// đề lấy từ ngân hàng đề THPT + Khoa học TSA sẵn có của VLCM,
// chấm ngay từng câu kèm đáp án và lời giải.
// Không lấy câu từ đề khảo thí (VLCMA021) và đề tổng hợp
// VLCMTH (câu trùng với đề gốc).
// ============================================================
(function () {
    'use strict';

    var SUBJECTS = {
        physics:   { name: 'Vật lí',   color: '#2563eb', desc: 'Công thức, hiện tượng và bản chất' },
        chemistry: { name: 'Hóa học',  color: '#0f766e', desc: 'Tính chất, phản ứng và nhận biết chất' },
        biology:   { name: 'Sinh học', color: '#65a30d', desc: 'Khái niệm, cơ chế và quy luật sống' }
    };

    // keywords: từ khóa đã bỏ dấu, dùng để gắn câu hỏi trong ngân
    // hàng đề vào đúng chủ đề (cùng cách phân loại chuyên đề của
    // mục Phân tích điểm yếu).
    // cards: thẻ ghi nhớ lý thuyết [câu hỏi gợi nhớ, đáp án ghi nhớ].
    var TOPICS = [
        // ---------- VẬT LÍ ----------
        { id: 'vat-li-nhiet', priority: 1, subject: 'physics', label: 'Vật lí nhiệt',
          desc: 'Khí lí tưởng, nội năng, chuyển thể',
          keywords: ['nhiet luong', 'nhiet dung', 'noi nang', 'khi li tuong', 'khi ly tuong', 'chuyen the', 'nong chay', 'hoa hoi', 'ngung tu', 'dang nhiet', 'dang ap', 'dang tich', 'nhiet dong', 'ap suat khi', 'nhiet hoa hoi', 'nhiet nong chay'],
          tip: 'Ôn phương trình trạng thái khí lí tưởng, nguyên lí I nhiệt động lực học và Q = mcΔt; chú ý đổi nhiệt độ sang Kelvin khi dùng pV = nRT.',
          cards: [
            ['Phương trình trạng thái khí lí tưởng viết thế nào, nhiệt độ phải đổi sang thang nào?',
             'pV = nRT. Nhiệt độ T phải tính theo Kelvin: T(K) = t(°C) + 273. Đẳng nhiệt: pV = hằng số; đẳng áp: V/T = hằng số; đẳng tích: p/T = hằng số.'],
            ['Nguyên lí I nhiệt động lực học phát biểu ra sao?',
             'ΔU = A + Q: độ biến thiên nội năng bằng tổng công và nhiệt lượng hệ nhận được. Hệ nhận nhiệt Q > 0, hệ sinh công thì A < 0 theo quy ước này.']
          ] },
        { id: 'dao-dong-song', subject: 'physics', label: 'Dao động – Sóng',
          desc: 'Con lắc, giao thoa, sóng dừng',
          keywords: ['dao dong', 'con lac', 'song co', 'buoc song', 'tan so song', 'giao thoa', 'song dung', 'chu ki dao'],
          tip: 'Ôn chu kì, tần số, bước sóng λ = v/f và điều kiện giao thoa/sóng dừng; vẽ hình sóng trước khi tính.',
          cards: [
            ['Chu kì con lắc đơn và con lắc lò xo phụ thuộc vào gì?',
             'Con lắc đơn: T = 2π√(l/g) — chỉ phụ thuộc chiều dài dây và g. Con lắc lò xo: T = 2π√(m/k) — phụ thuộc khối lượng vật và độ cứng lò xo.'],
            ['Điều kiện để có sóng dừng trên dây hai đầu cố định?',
             'Chiều dài dây bằng số nguyên lần nửa bước sóng: l = kλ/2 (k = 1, 2, 3...). Hai đầu cố định là hai nút sóng.']
          ] },
        { id: 'dien', subject: 'physics', label: 'Điện trường – Dòng điện',
          desc: 'Ohm, mạch điện, tụ điện',
          keywords: ['dien truong', 'cuong do dong dien', 'dien tro', 'mach dien', 'tu dien', 'dien the', 'hieu dien the', 'cong suat dien', 'dinh luat om'],
          tip: 'Ôn định luật Ohm, ghép điện trở nối tiếp/song song và công suất điện; vẽ lại mạch trước khi tính.',
          cards: [
            ['Ghép điện trở nối tiếp và song song khác nhau thế nào?',
             'Nối tiếp: R = R1 + R2, cường độ dòng điện như nhau, hiệu điện thế chia theo R. Song song: 1/R = 1/R1 + 1/R2, hiệu điện thế như nhau, dòng điện chia theo tỉ lệ nghịch với R.'],
            ['Điện dung của tụ điện được định nghĩa ra sao?',
             'C = Q/U: điện dung bằng tỉ số điện tích của một bản tụ và hiệu điện thế giữa hai bản. Năng lượng điện trường trong tụ: W = CU²/2.']
          ] },
        { id: 'tu-truong', subject: 'physics', label: 'Từ trường – Cảm ứng điện từ',
          desc: 'Từ thông, suất điện động cảm ứng',
          keywords: ['tu truong', 'cam ung tu', 'cam ung dien tu', 'tu thong', 'luc lo-ren-xo', 'luc lorentz', 'suat dien dong cam ung'],
          tip: 'Ôn lực từ, từ thông Φ = BScosα và suất điện động cảm ứng; chú ý hướng của vectơ cảm ứng từ.',
          cards: [
            ['Từ thông qua một khung dây phụ thuộc vào những yếu tố nào?',
             'Φ = B·S·cosα, với α là góc giữa vectơ cảm ứng từ B và pháp tuyến của mặt khung. Từ thông cực đại khi B vuông góc mặt khung (α = 0).'],
            ['Khi nào xuất hiện dòng điện cảm ứng trong mạch kín?',
             'Khi từ thông qua mạch biến thiên. Suất điện động cảm ứng tỉ lệ với tốc độ biến thiên từ thông; chiều dòng cảm ứng chống lại nguyên nhân sinh ra nó (định luật Lenz).']
          ] },
        { id: 'co-hoc', subject: 'physics', label: 'Cơ học',
          desc: 'Động lượng, cơ năng, lực ma sát',
          keywords: ['van toc', 'gia toc', 'dong luong', 'dong nang', 'the nang', 'dinh luat bao toan', 'luc ma sat', 'chuyen dong thang', 'roi tu do', 'cong cua luc'],
          tip: 'Ôn chuyển động thẳng biến đổi đều, định luật II Newton và bảo toàn động lượng/cơ năng; chọn hệ quy chiếu rõ ràng.',
          cards: [
            ['Động lượng được bảo toàn khi nào?',
             'Khi hệ kín: không có ngoại lực, hoặc tổng ngoại lực bằng 0 (va chạm, nổ trong thời gian ngắn coi như hệ kín). Động lượng p = mv là đại lượng vectơ.'],
            ['Cơ năng được bảo toàn khi nào?',
             'Khi vật chỉ chịu tác dụng của lực thế (trọng lực, lực đàn hồi) và không có ma sát/lực cản. Khi đó W = Wđ + Wt không đổi.']
          ] },
        { id: 'hat-nhan', subject: 'physics', label: 'Vật lí hạt nhân',
          desc: 'Phóng xạ, chu kì bán rã',
          keywords: ['hat nhan', 'phong xa', 'chu ki ban ra', 'phan ra', 'nang luong lien ket', 'phan ung hat nhan'],
          tip: 'Ôn định luật phóng xạ, chu kì bán rã và bảo toàn số khối/điện tích trong phản ứng hạt nhân.',
          cards: [
            ['Sau mỗi chu kì bán rã, lượng chất phóng xạ thay đổi thế nào?',
             'Giảm đi một nửa: N = N0·(1/2)^(t/T). Sau 1 chu kì còn 50%, sau 2 chu kì còn 25%, sau 3 chu kì còn 12,5%.'],
            ['Trong phản ứng hạt nhân, những đại lượng nào được bảo toàn?',
             'Số khối (số nuclôn) và điện tích được bảo toàn; năng lượng toàn phần và động lượng cũng bảo toàn. Khối lượng nghỉ không bảo toàn (hụt khối chuyển thành năng lượng).']
          ] },

        // ---------- HÓA HỌC ----------
        { id: 'este-lipid', priority: 2, subject: 'chemistry', label: 'Este – Lipid',
          desc: 'Thủy phân, xà phòng hóa',
          keywords: ['este', 'lipid', 'chat beo', 'xa phong', 'thuy phan este', 'triolein', 'tristearin'],
          tip: 'Ôn thủy phân este, xà phòng hóa và tính khối lượng muối/glixerol; este đơn chức tác dụng NaOH theo tỉ lệ 1:1.',
          cards: [
            ['Este đơn chức tác dụng với NaOH theo tỉ lệ nào?',
             'Thủy phân este đơn chức trong NaOH theo tỉ lệ 1:1, tạo muối của carboxylic acid và alcohol. Riêng este của phenol cần 2 NaOH.'],
            ['Xà phòng hóa chất béo thu được những chất nào?',
             'Muối natri (hoặc kali) của axit béo — chính là xà phòng — và glixerol. Ví dụ triolein + 3NaOH → 3 muối natri oleat + glixerol.']
          ] },
        { id: 'carbohydrate', priority: 1, subject: 'chemistry', label: 'Carbohydrate',
          desc: 'Glucose, saccharose, tinh bột, cellulose',
          keywords: ['glucose', 'saccharose', 'saccarozo', 'tinh bot', 'cellulose', 'xenlulozo', 'fructose', 'maltose', 'carbohydrate'],
          tip: 'Ôn tính chất glucose, saccharose, tinh bột, cellulose và phản ứng tráng bạc/thủy phân.',
          cards: [
            ['Chất nào trong nhóm carbohydrate có phản ứng tráng bạc?',
             'Glucose và fructose (monosaccharide) có phản ứng tráng bạc. Saccharose không tráng bạc nhưng thủy phân cho glucose + fructose nên sau thủy phân thì có.'],
            ['Tinh bột và cellulose giống và khác nhau ở điểm nào?',
             'Đều là polysaccharide (C6H10O5)n, thủy phân đều cho glucose. Tinh bột cho màu xanh tím với iodine, cellulose thì không; cơ thể người tiêu hóa được tinh bột nhưng không tiêu hóa được cellulose.']
          ] },
        { id: 'hop-chat-nitrogen', priority: 1, subject: 'chemistry', label: 'Hợp chất chứa nitrogen',
          desc: 'Amine, amino acid, peptide, protein',
          keywords: ['amine', 'amin', 'amino acid', 'amino axit', 'peptide', 'peptit', 'protein', 'anilin'],
          tip: 'Ôn tính bazơ của amine, tính lưỡng tính của amino acid và thủy phân peptide/protein.',
          cards: [
            ['Vì sao amino acid có tính lưỡng tính?',
             'Phân tử amino acid chứa cả nhóm -NH2 (tính bazơ) và nhóm -COOH (tính axit) nên tác dụng được với cả axit và bazơ.'],
            ['Liên kết peptide được hình thành như thế nào?',
             'Nhóm -COOH của amino acid này kết hợp với nhóm -NH2 của amino acid kia, loại một phân tử nước, tạo liên kết -CO-NH-. Thủy phân peptide/protein thu lại các amino acid.']
          ] },
        { id: 'polymer', priority: 1, subject: 'chemistry', label: 'Polymer',
          desc: 'Trùng hợp, trùng ngưng, monome',
          keywords: ['polymer', 'polime', 'monome', 'trung hop', 'trung ngung', 'cao su', 'to nilon', 'pvc'],
          tip: 'Ôn phản ứng trùng hợp/trùng ngưng và cách xác định monome từ polymer.',
          cards: [
            ['Trùng hợp và trùng ngưng khác nhau ở điểm nào?',
             'Trùng hợp: monome có liên kết bội cộng hợp với nhau, không tạo sản phẩm phụ. Trùng ngưng: monome có ít nhất hai nhóm chức, khi kết hợp loại ra phân tử nhỏ như H2O.'],
            ['PVC và tơ nilon được tạo thành bằng phản ứng nào?',
             'PVC trùng hợp từ vinyl chloride. Tơ nilon-6,6 trùng ngưng từ hexamethylenediamine và adipic acid, loại nước.']
          ] },
        { id: 'pin-dien-phan', priority: 1, subject: 'chemistry', label: 'Pin điện – Điện phân',
          desc: 'Anot, catot, định luật Faraday',
          keywords: ['pin dien', 'dien phan', 'cuc duong', 'cuc am', 'anot', 'catot', 'the dien cuc'],
          tip: 'Ôn thứ tự điện cực, phản ứng ở anot/catot và định luật Faraday khi điện phân.',
          cards: [
            ['Khi điện phân, cation và anion di chuyển về điện cực nào?',
             'Cation (ion dương) về catot (cực âm) và nhận electron — quá trình khử. Anion (ion âm) về anot (cực dương) và nhường electron — quá trình oxi hóa.'],
            ['Trong pin điện hóa, anot là cực nào?',
             'Anot là cực âm, nơi xảy ra quá trình oxi hóa (kim loại nhường electron). Catot là cực dương, nơi xảy ra quá trình khử. Chú ý ngược dấu với điện phân.']
          ] },
        { id: 'kim-loai', subject: 'chemistry', label: 'Kim loại',
          desc: 'Dãy điện hóa, tính chất kim loại',
          keywords: ['kim loai', 'day dien hoa', 'kim loai kiem', 'kim loai kiem tho', 'phuc chat', 'ion kim loai', 'muoi sat', 'hop kim'],
          tip: 'Ôn dãy điện hóa, tính chất kim loại kiềm/kiềm thổ/nhôm/sắt và phản ứng với axit, dung dịch muối.',
          cards: [
            ['Dãy điện hóa cho biết điều gì về tính khử của kim loại?',
             'Kim loại đứng trước (K, Na, Ca, Mg, Al, Zn, Fe...) có tính khử mạnh hơn kim loại đứng sau (Cu, Ag, Au). Kim loại mạnh đẩy được kim loại yếu hơn ra khỏi dung dịch muối.'],
            ['Vì sao nhôm bền trong không khí dù là kim loại hoạt động?',
             'Nhôm tạo lớp oxide Al2O3 mỏng, bền và bám chặt trên bề mặt, ngăn nhôm bên trong tiếp xúc với không khí và nước.']
          ] },
        { id: 'can-bang-ph', subject: 'chemistry', label: 'Cân bằng hóa học – pH',
          desc: 'Chuyển dịch cân bằng, axit – bazơ',
          keywords: ['can bang hoa hoc', 'hang so can bang', 'ph cua', 'dung dich dem', 'axit manh', 'bazo manh', 'chat dien li'],
          tip: 'Ôn nguyên lí Le Chatelier và cách tính pH của axit/bazơ mạnh, yếu.',
          cards: [
            ['Nguyên lí chuyển dịch cân bằng Le Chatelier phát biểu thế nào?',
             'Khi hệ cân bằng chịu tác động bên ngoài (nồng độ, áp suất, nhiệt độ), cân bằng chuyển dịch theo chiều làm giảm tác động đó.'],
            ['pH của dung dịch cho biết điều gì?',
             'pH = -log[H+]. pH < 7: môi trường axit; pH = 7: trung tính; pH > 7: môi trường bazơ (ở 25°C). pH giảm 1 đơn vị nghĩa là [H+] tăng 10 lần.']
          ] },
        { id: 'lien-ket-nguyen-tu', subject: 'chemistry', label: 'Cấu tạo nguyên tử – Liên kết',
          desc: 'Bảng tuần hoàn, cấu hình electron',
          keywords: ['cau tao nguyen tu', 'bang tuan hoan', 'lien ket hoa hoc', 'lien ket hydrogen', 'lien ket hidro', 'cau hinh electron', 'nguyen to hoa hoc', 'so hieu nguyen tu', 'dong vi', 'lien ket ion', 'lien ket cong hoa tri', 'do am dien', 'electron hoa tri', 'hat nhan nguyen tu', 'lop electron', 'phan lop', 'nguyen tu cua'],
          tip: 'Ôn cấu hình electron, xu hướng biến đổi tính chất trong bảng tuần hoàn và các loại liên kết.',
          cards: [
            ['Trong một chu kì, tính kim loại và phi kim biến đổi thế nào?',
             'Đi từ trái sang phải trong chu kì: tính kim loại giảm dần, tính phi kim tăng dần, bán kính nguyên tử giảm dần.'],
            ['Liên kết hydrogen hình thành giữa những nguyên tử nào?',
             'Giữa nguyên tử H đã liên kết với nguyên tử có độ âm điện lớn (F, O, N) và nguyên tử F/O/N còn cặp electron chưa liên kết của phân tử khác. Đây là lí do nước có nhiệt độ sôi cao bất thường.']
          ] },
        { id: 'phi-kim', subject: 'chemistry', label: 'Halogen – Nitrogen – Sulfur',
          desc: 'Tính chất phi kim quan trọng',
          keywords: ['halogen', 'clo', 'brom', 'iot', 'nitrogen', 'ammoniac', 'amoniac', 'sulfur', 'luu huynh', 'axit nitric', 'axit sunfuric'],
          tip: 'Ôn tính chất halogen, ammoniac, axit nitric và axit sunfuric đặc.',
          cards: [
            ['Tính oxi hóa của các halogen biến đổi thế nào?',
             'Giảm dần từ F2 > Cl2 > Br2 > I2. Halogen mạnh hơn đẩy được halogen yếu hơn ra khỏi dung dịch muối halogenua.'],
            ['Axit sunfuric đặc có những tính chất đặc biệt nào?',
             'Tính oxi hóa mạnh (tác dụng với nhiều kim loại kể cả Cu, giải phóng SO2) và tính háo nước mạnh (làm than hóa đường, gây bỏng nặng).']
          ] },
        { id: 'huu-co-co-ban', subject: 'chemistry', label: 'Hydrocarbon – Alcohol – Carbonyl',
          desc: 'Ankan, anken, alcohol, andehit, axit',
          keywords: ['hydrocarbon', 'hidrocacbon', 'ankan', 'anken', 'ankin', 'benzen', 'etilen', 'axetilen', 'alcohol', 'ancol', 'phenol', 'etanol', 'andehit', 'xeton', 'axit cacboxylic', 'carboxylic'],
          tip: 'Ôn phản ứng cộng/thế/cháy của hydrocarbon, phản ứng của alcohol và tráng bạc của andehit.',
          cards: [
            ['Ankan, anken, ankin khác nhau ở phản ứng đặc trưng nào?',
             'Ankan chỉ có liên kết đơn: phản ứng thế. Anken (một liên kết đôi) và ankin (một liên kết ba): phản ứng cộng, làm mất màu nước bromine.'],
            ['Andehit có phản ứng đặc trưng nào để nhận biết?',
             'Phản ứng tráng bạc với thuốc thử Tollens và phản ứng với Cu(OH)2/NaOH đun nóng tạo kết tủa đỏ gạch Cu2O — andehit thể hiện tính khử.']
          ] },
        { id: 'toc-do-nang-luong', subject: 'chemistry', label: 'Năng lượng – Tốc độ phản ứng',
          desc: 'Enthalpy, xúc tác, yếu tố ảnh hưởng',
          keywords: ['toc do phan ung', 'nang luong hoa hoc', 'bien thien enthalpy', 'nhiet phan ung', 'chat xuc tac'],
          tip: 'Ôn yếu tố ảnh hưởng tốc độ phản ứng và tính biến thiên enthalpy từ năng lượng liên kết.',
          cards: [
            ['Những yếu tố nào làm tăng tốc độ phản ứng?',
             'Tăng nồng độ chất phản ứng, tăng nhiệt độ, tăng diện tích bề mặt tiếp xúc, tăng áp suất (với chất khí) và dùng chất xúc tác.'],
            ['Chất xúc tác làm thay đổi điều gì trong phản ứng?',
             'Xúc tác làm giảm năng lượng hoạt hóa nên phản ứng nhanh hơn, nhưng không làm thay đổi biến thiên enthalpy và vị trí cân bằng; xúc tác không bị tiêu hao sau phản ứng.']
          ] },

        // ---------- SINH HỌC ----------
        { id: 'di-truyen', priority: 1, subject: 'biology', label: 'Di truyền học',
          desc: 'Kiểu gen, phép lai, phả hệ',
          keywords: ['kieu gen', 'kieu hinh', 'alen', 'allele', 'phep lai', 'nhiem sac the', 'dot bien gen', 'di truyen', 'pha he', 'quy luat phan li', 'lien ket gen', 'hoan vi gen'],
          tip: 'Ôn quy luật phân li, phân li độc lập, liên kết gen và viết sơ đồ lai; bài phả hệ xác định gen trội/lặn và vị trí gen trước.',
          cards: [
            ['Quy luật phân li của Mendel nói điều gì?',
             'Mỗi tính trạng do một cặp alen quy định; khi tạo giao tử, hai alen phân li đồng đều về các giao tử nên mỗi giao tử chỉ chứa một alen của cặp.'],
            ['Hoán vị gen xảy ra khi nào và có ý nghĩa gì?',
             'Xảy ra ở kì đầu giảm phân I do trao đổi chéo giữa các cromatit không chị em. Hoán vị tạo tổ hợp gen mới, làm tăng biến dị tổ hợp; tần số hoán vị phản ánh khoảng cách giữa các gen.']
          ] },
        { id: 'te-bao-phan-tu', subject: 'biology', label: 'Tế bào – Sinh học phân tử',
          desc: 'DNA, phiên mã, dịch mã, phân bào',
          keywords: ['te bao', 'bao quan', 'dna', 'rna', 'arn', 'phien ma', 'dich ma', 'nhan doi', 'nguyen phan', 'giam phan'],
          tip: 'Ôn cấu trúc tế bào, nhân đôi DNA, phiên mã, dịch mã và nguyên phân/giảm phân.',
          cards: [
            ['Phiên mã và dịch mã khác nhau ở đâu?',
             'Phiên mã: tổng hợp mRNA từ mạch khuôn DNA, diễn ra trong nhân. Dịch mã: ribosome đọc mRNA để tổng hợp chuỗi polypeptide, diễn ra ở tế bào chất.'],
            ['Nguyên phân và giảm phân khác nhau cơ bản thế nào?',
             'Nguyên phân: 1 tế bào mẹ (2n) tạo 2 tế bào con giống hệt (2n). Giảm phân: 1 tế bào mẹ (2n) tạo 4 tế bào con (n), là cơ sở tạo giao tử và biến dị tổ hợp.']
          ] },
        { id: 'sinh-thai', subject: 'biology', label: 'Sinh thái học',
          desc: 'Quần thể, quần xã, chuỗi thức ăn',
          keywords: ['sinh thai', 'quan the', 'quan xa', 'he sinh thai', 'chuoi thuc an', 'luoi thuc an', 'mat do ca the'],
          tip: 'Ôn đặc trưng quần thể, quan hệ trong quần xã và dòng năng lượng trong hệ sinh thái.',
          cards: [
            ['Quần thể và quần xã khác nhau thế nào?',
             'Quần thể: tập hợp cá thể cùng loài, cùng sống trong một khoảng không gian và thời gian. Quần xã: tập hợp nhiều quần thể khác loài cùng sống trong một sinh cảnh.'],
            ['Năng lượng truyền qua các bậc dinh dưỡng thay đổi ra sao?',
             'Năng lượng giảm dần qua mỗi bậc dinh dưỡng (hiệu suất sinh thái khoảng 10%): phần lớn bị mất dưới dạng nhiệt, hô hấp và chất thải không được sử dụng.']
          ] },
        { id: 'tien-hoa', subject: 'biology', label: 'Tiến hóa',
          desc: 'Chọn lọc tự nhiên, hình thành loài',
          keywords: ['tien hoa', 'chon loc tu nhien', 'hoc thuyet', 'phat sinh loai', 'cach li'],
          tip: 'Ôn chọn lọc tự nhiên, các nhân tố tiến hóa và cơ chế hình thành loài.',
          cards: [
            ['Chọn lọc tự nhiên tác động lên đối tượng nào?',
             'Chọn lọc tự nhiên tác động trực tiếp lên kiểu hình của cá thể, qua đó gián tiếp làm thay đổi tần số alen và thành phần kiểu gen của quần thể theo hướng thích nghi.'],
            ['Loài mới hình thành cần điều kiện cốt lõi nào?',
             'Cần cách li sinh sản giữa các quần thể: khi chúng không còn giao phối được với nhau hoặc con lai bất thụ, hai quần thể được coi là hai loài khác nhau.']
          ] },
        { id: 'trao-doi-chat', subject: 'biology', label: 'Trao đổi chất – Năng lượng',
          desc: 'Quang hợp, hô hấp, cân bằng nội môi',
          keywords: ['trao doi chat', 'quang hop', 'ho hap te bao', 'ho hap o', 'dieu hoa than nhiet', 'can bang noi moi'],
          tip: 'Ôn quang hợp, hô hấp ở thực vật và động vật, cân bằng nội môi.',
          cards: [
            ['Quang hợp và hô hấp tế bào đối ngược nhau ở điểm nào?',
             'Quang hợp tích lũy năng lượng: CO2 + H2O → chất hữu cơ + O2 (dùng ánh sáng). Hô hấp tế bào giải phóng năng lượng: chất hữu cơ + O2 → CO2 + H2O + ATP.'],
            ['Cân bằng nội môi là gì?',
             'Là khả năng cơ thể duy trì môi trường trong ổn định (nhiệt độ, pH, áp suất thẩm thấu, đường huyết...) nhờ hệ thần kinh và hệ nội tiết điều hòa.']
          ] },
        { id: 'sinh-truong-cam-ung', subject: 'biology', label: 'Sinh trưởng – Phát triển – Cảm ứng',
          desc: 'Hormone, sinh sản, cảm ứng',
          keywords: ['sinh truong', 'phat trien o', 'sinh san', 'cam ung', 'hormone', 'hoocmon'],
          tip: 'Ôn hormone thực vật, sinh trưởng/phát triển và cảm ứng ở thực vật, động vật.',
          cards: [
            ['Auxin và gibberellin có vai trò gì ở thực vật?',
             'Auxin kích thích kéo dài tế bào, hướng sáng/hướng trọng lực và tạo quả không hạt. Gibberellin kích thích nảy mầm, kéo dài thân và ra hoa.'],
            ['Cảm ứng ở động vật có hệ thần kinh diễn ra theo cung phản xạ nào?',
             'Kích thích → thụ thể → dây thần kinh hướng tâm → trung ương thần kinh → dây li tâm → cơ quan đáp ứng. Phản xạ giúp cơ thể phản ứng nhanh với môi trường.']
          ] }
    ];

    var EXCLUDED_EXAMS = ['tsa_toan_21', 'tsa_dochieu_21', 'tsa_khoahoc_21'];
    var state = {
        subject: 'physics',
        topicId: 'vat-li-nhiet',
        deck: [], cardIndex: 0, flipped: false,
        poolCache: {}, loading: false,
        session: null, timerId: null
    };

    function esc(s) {
        return String(s == null ? '' : s)
            .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }
    function normalizeText(v) {
        return String(v || '')
            .replace(/<[^>]*>/g, ' ')
            .toLowerCase()
            .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
            .replace(/đ/g, 'd')
            .replace(/\s+/g, ' ');
    }
    function shuffle(arr) {
        var a = arr.slice();
        for (var i = a.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1));
            var t = a[i]; a[i] = a[j]; a[j] = t;
        }
        return a;
    }
    function topicById(id) {
        for (var i = 0; i < TOPICS.length; i++) if (TOPICS[i].id === id) return TOPICS[i];
        return TOPICS[0];
    }
    function topicsOfSubject(subject) {
        return TOPICS.filter(function (t) { return t.subject === subject; });
    }
    function storageKey(name) {
        var email = (typeof currentSessionEmail !== 'undefined' && currentSessionEmail) ? currentSessionEmail : '';
        return 'vlcm_quiz_' + name + (email ? '_' + String(email).toLowerCase().replace(/[^a-z0-9]+/g, '_') : '');
    }
    function loadJson(key, fallback) {
        try { var v = JSON.parse(localStorage.getItem(key) || 'null'); return v == null ? fallback : v; }
        catch (e) { return fallback; }
    }
    function saveJson(key, value) {
        try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
    }
    function typeset(el) {
        if (window.MathJax && typeof MathJax.typesetPromise === 'function') {
            MathJax.typesetPromise(el ? [el] : undefined).catch(function () {});
        }
    }
    function fmtTime(sec) {
        sec = Math.max(0, Math.floor(sec || 0));
        var m = Math.floor(sec / 60), s = sec % 60;
        return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
    }

    // ---------- Gắn câu hỏi vào chủ đề ----------
    function questionText(q) {
        var parts = [q.content || ''];
        if (Array.isArray(q.options)) parts.push(q.options.join(' '));
        if (Array.isArray(q.propositions)) {
            parts.push(q.propositions.map(function (p) { return (p && (p.text || p.content)) || p; }).join(' '));
        }
        if (Array.isArray(q.choices)) parts.push(q.choices.join(' '));
        return normalizeText(parts.join(' '));
    }
    function classifyTopic(q, subject) {
        var text = questionText(q);
        if (!text) return null;
        var best = null;
        topicsOfSubject(subject).forEach(function (topic) {
            var score = 0;
            topic.keywords.forEach(function (kw) {
                if (text.indexOf(kw) !== -1) score += kw.length >= 8 ? 2 : 1;
            });
            if (score > 0) score += topic.priority || 0;
            if (score > 0 && (!best || score > best.score)) best = { id: topic.id, score: score };
        });
        return best ? best.id : null;
    }
    // Tách khối ngữ liệu ở đầu câu hỏi (Đọc hiểu/Khoa học TSA) khỏi
    // phần câu hỏi, giống cách phòng thi hiển thị hai cột.
    function splitPassage(content) {
        var raw = String(content || '');
        var trimmed = raw.replace(/^\s+/, '');
        if (!/^<div[\s>]/i.test(trimmed)) return { passage: '', stem: raw };
        var head = trimmed.slice(0, 400);
        if (!/reading-passage/.test(trimmed.slice(0, trimmed.indexOf('>') + 1)) && head.indexOf('Đọc văn bản sau') === -1) {
            return { passage: '', stem: raw };
        }
        var tagRe = /<\/?div\b[^>]*>/gi, depth = 0, match;
        while ((match = tagRe.exec(trimmed)) !== null) {
            if (match[0].indexOf('</') === 0) depth--;
            else if (!/\/>$/.test(match[0])) depth++;
            if (depth === 0) {
                var end = match.index + match[0].length;
                return { passage: trimmed.slice(0, end), stem: trimmed.slice(end).replace(/^\s+/, '') };
            }
        }
        return { passage: '', stem: raw };
    }
    function sourceExams(subject) {
        if (typeof examsMeta === 'undefined' || !Array.isArray(examsMeta)) return [];
        return examsMeta.filter(function (meta) {
            if (!meta || meta.hideFromList) return false;
            if (EXCLUDED_EXAMS.indexOf(meta.id) !== -1) return false;
            if (String(meta.id).indexOf('vlcmth') === 0) return false;
            if (meta.type === 'THPT' && meta.subject === subject) return true;
            if (meta.type === 'TSA' && meta.category === 'science') return true;
            return false;
        });
    }
    function loadPool(subject, topicId) {
        var cacheKey = subject + ':' + topicId;
        if (state.poolCache[cacheKey]) return Promise.resolve(state.poolCache[cacheKey]);
        var metas = sourceExams(subject);
        var load = (typeof ensureExamQuestions === 'function')
            ? Promise.all(metas.map(function (m) { return ensureExamQuestions(m.id); }))
            : Promise.resolve([]);
        return load.then(function () {
            var pool = [], seen = {};
            metas.forEach(function (meta) {
                var questions = (window.allExamsData && window.allExamsData[meta.id]) || [];
                var passage = '';
                questions.forEach(function (q, idx) {
                    var split = splitPassage(q.content);
                    if (split.passage) passage = split.passage;
                    if (classifyTopic(q, subject) !== topicId) return;
                    var key = normalizeText(split.stem).slice(0, 180);
                    if (!key || seen[key]) return;
                    seen[key] = true;
                    pool.push({
                        q: q, stem: split.stem,
                        passage: (meta.type === 'TSA' ? passage : ''),
                        source: meta.title, sourceIndex: idx + 1
                    });
                });
            });
            state.poolCache[cacheKey] = pool;
            return pool;
        });
    }

    // ---------- Chấm bài ----------
    function normAnswer(v) {
        return normalizeText(v).replace(/,/g, '.').replace(/\s+/g, ' ').trim();
    }
    function grade(item, ans) {
        var q = item.q;
        if (q.type === 'multiple_choice') {
            var okMc = ans === q.correctAnswer;
            return { correct: okMc, partial: okMc ? 1 : 0, total: 1 };
        }
        if (q.type === 'multiple_select') {
            var want = (Array.isArray(q.correctAnswer) ? q.correctAnswer : []).slice().sort().join(',');
            var got = (Array.isArray(ans) ? ans : []).slice().sort().join(',');
            var okMs = want !== '' && want === got;
            return { correct: okMs, partial: okMs ? 1 : 0, total: 1 };
        }
        if (q.type === 'true_false') {
            var props = Array.isArray(q.propositions) ? q.propositions : [];
            var right = 0;
            props.forEach(function (_, i) {
                var expected = q.correctAnswer && q.correctAnswer[i];
                var mine = ans && ans[i];
                if (mine != null && String(mine) === String(expected)) right++;
            });
            return { correct: props.length > 0 && right === props.length, partial: right, total: props.length };
        }
        if (q.type === 'drag_drop') {
            var slots = Array.isArray(q.correctAnswer) ? q.correctAnswer : [];
            var rightDd = 0;
            slots.forEach(function (expected, i) {
                if (ans && normAnswer(ans[i]) === normAnswer(expected)) rightDd++;
            });
            return { correct: slots.length > 0 && rightDd === slots.length, partial: rightDd, total: slots.length };
        }
        // fill_blank và các dạng còn lại
        var parts = String(q.correctAnswer == null ? '' : q.correctAnswer).split(';');
        var mineParts = Array.isArray(ans) ? ans : [ans];
        var rightFb = 0;
        parts.forEach(function (expected, i) {
            if (normAnswer(mineParts[i]) !== '' && normAnswer(mineParts[i]) === normAnswer(expected)) rightFb++;
        });
        return { correct: parts.length > 0 && rightFb === parts.length, partial: rightFb, total: parts.length };
    }
    function correctAnswerText(item) {
        var q = item.q;
        if (q.type === 'multiple_choice') {
            var idx = 'ABCD'.indexOf(q.correctAnswer);
            var opt = (q.options && q.options[idx]) || '';
            return q.correctAnswer + (opt ? '. ' + String(opt).replace(/^[A-D][.)]\s*/, '') : '');
        }
        if (q.type === 'multiple_select') {
            return (Array.isArray(q.correctAnswer) ? q.correctAnswer : []).join(', ');
        }
        if (q.type === 'true_false') {
            var props = Array.isArray(q.propositions) ? q.propositions : [];
            return props.map(function (_, i) {
                return String.fromCharCode(97 + i) + ') ' + (String(q.correctAnswer && q.correctAnswer[i]) === 'true' ? 'Đúng' : 'Sai');
            }).join(' · ');
        }
        if (q.type === 'drag_drop') {
            return (Array.isArray(q.correctAnswer) ? q.correctAnswer : []).join(' → ');
        }
        return String(q.correctAnswer == null ? '' : q.correctAnswer);
    }
    function isAnswered(item, ans) {
        var q = item.q;
        if (q.type === 'multiple_choice') return !!ans;
        if (q.type === 'multiple_select') return Array.isArray(ans) && ans.length > 0;
        if (q.type === 'true_false') {
            var props = Array.isArray(q.propositions) ? q.propositions : [];
            return !!ans && props.every(function (_, i) { return ans[i] != null; });
        }
        if (Array.isArray(ans)) return ans.some(function (v) { return String(v || '').trim() !== ''; });
        return String(ans || '').trim() !== '';
    }

    // ---------- Màn hình chính: Flashcard ----------
    function resetDeck() {
        var topic = topicById(state.topicId);
        state.deck = shuffle(topic.cards.map(function (card, i) {
            return { front: card[0], back: card[1], index: i };
        }));
        state.cardIndex = 0;
        state.flipped = false;
    }
    function knownCards() { return loadJson(storageKey('known_cards'), {}); }
    function bestScore(topicId) {
        var history = loadJson(storageKey('history'), []);
        var best = null;
        history.forEach(function (h) {
            if (h.topicId === topicId && (best === null || h.percent > best)) best = h.percent;
        });
        return best;
    }

    function renderQuiz() {
        stopTimer();
        state.session = null;
        if (!state.deck.length) resetDeck();
        var container = document.getElementById('quiz-content');
        if (!container) return;
        var subject = SUBJECTS[state.subject];
        var topic = topicById(state.topicId);
        var card = state.deck[state.cardIndex % state.deck.length];
        var known = knownCards();
        var knownCount = topic.cards.filter(function (_, i) { return known[topic.id + ':' + i]; }).length;

        var subjectsHtml = Object.keys(SUBJECTS).map(function (key) {
            var s = SUBJECTS[key];
            return '<button type="button" class="vlcm-quiz-subject' + (state.subject === key ? ' on' : '') +
                '" style="--sc:' + s.color + '" onclick="vlcmQuizSetSubject(\'' + key + '\')">' + esc(s.name) + '</button>';
        }).join('');

        var topicsHtml = topicsOfSubject(state.subject).map(function (t) {
            var best = bestScore(t.id);
            return '<button type="button" class="vlcm-quiz-topic' + (state.topicId === t.id ? ' on' : '') +
                '" onclick="vlcmQuizSetTopic(\'' + t.id + '\')"><strong>' + esc(t.label) + '</strong><span>' +
                esc(t.desc) + '</span>' + (best !== null ? '<em>Điểm cao nhất: ' + best + '%</em>' : '<em>Chưa làm lượt nào</em>') + '</button>';
        }).join('');

        container.innerHTML =
            '<div class="vlcm-quiz" style="--qcolor:' + subject.color + '">' +
            '<div class="vlcm-quiz-head"><div class="vlcm-quiz-kicker">Học tập · Quiz lý thuyết</div>' +
            '<h1 class="vlcm-quiz-title">Lật thẻ nhớ trước, làm quiz sau</h1>' +
            '<p class="vlcm-quiz-sub">Quiz theo chủ đề cho các môn lý thuyết ' + esc(subject.name) +
            ' — ' + esc(subject.desc.toLowerCase()) + '. Ôn thẻ ghi nhớ của chủ đề <b>' + esc(topic.label) +
            '</b>, rồi kiểm tra ngay bằng 10 câu đúng chủ đề đó.</p></div>' +
            '<div class="vlcm-quiz-subjects">' + subjectsHtml + '</div>' +
            '<div class="vlcm-quiz-topics">' + topicsHtml + '</div>' +
            '<button type="button" class="vlcm-quiz-flash" onclick="vlcmQuizFlip()">' +
            '<small>' + esc(subject.name) + ' · ' + esc(topic.label) + (state.flipped ? ' · Đáp án ghi nhớ' : ' · Câu hỏi ghi nhớ') + '</small>' +
            '<h4>' + esc(state.flipped ? 'Ghi nhớ chính' : card.front) + '</h4>' +
            '<p>' + esc(state.flipped ? card.back : 'Tự trả lời trong đầu trước, rồi bấm vào thẻ để lật xem đáp án.') + '</p>' +
            '<span class="flip">' + (state.flipped ? 'Bấm để quay lại câu hỏi' : 'Bấm để lật thẻ') + '</span></button>' +
            '<div class="vlcm-quiz-flash-actions">' +
            '<button type="button" class="vlcm-quiz-no" onclick="vlcmQuizMarkCard(false)">Chưa thuộc</button>' +
            '<button type="button" class="vlcm-quiz-yes" onclick="vlcmQuizMarkCard(true)">Đã thuộc</button></div>' +
            '<div class="vlcm-quiz-card-meta"><span>Thẻ ' + (state.cardIndex % state.deck.length + 1) + '/' + state.deck.length +
            ' của chủ đề này</span><span>Đã thuộc ' + knownCount + '/' + topic.cards.length + ' thẻ</span></div>' +
            '<button type="button" class="vlcm-quiz-start" id="vlcm-quiz-start-btn" onclick="vlcmQuizStart()">' +
            'Bắt đầu Quiz 10 câu · ' + esc(topic.label) + '</button>' +
            '<div class="vlcm-quiz-tip"><b>Mẹo ôn chủ đề này:</b> ' + esc(topic.tip) + '</div>' +
            '</div>';
        typeset(container);
    }

    // ---------- Màn làm quiz ----------
    function startTimer() {
        stopTimer();
        state.timerId = setInterval(function () {
            var el = document.getElementById('vlcm-quiz-timer');
            if (el && state.session) el.textContent = fmtTime((Date.now() - state.session.startedAt) / 1000);
        }, 1000);
    }
    function stopTimer() {
        if (state.timerId) { clearInterval(state.timerId); state.timerId = null; }
    }
    function currentItem() {
        return state.session ? state.session.items[state.session.index] : null;
    }

    function renderSession() {
        var container = document.getElementById('quiz-content');
        if (!container || !state.session) return;
        var session = state.session;
        var subject = SUBJECTS[session.subject];
        var topic = topicById(session.topicId);
        var item = currentItem();
        var q = item.q;
        var ans = session.answers[session.index];
        var result = session.results[session.index];
        var checked = !!result;
        var correctCount = session.results.filter(function (r) { return r && r.correct; }).length;

        var body = '';
        if (item.passage) {
            body += '<details class="vlcm-quiz-passage" open><summary>Ngữ liệu của câu hỏi</summary><div>' + item.passage + '</div></details>';
        }
        body += '<div class="vlcm-quiz-stem">' + item.stem + '</div>';

        if (q.type === 'multiple_choice' || q.type === 'multiple_select') {
            body += '<div class="vlcm-quiz-opts">' + (q.options || []).map(function (opt, i) {
                var letter = 'ABCD'[i] || String(i + 1);
                var picked = q.type === 'multiple_choice' ? ans === letter : (Array.isArray(ans) && ans.indexOf(letter) !== -1);
                var cls = 'vlcm-quiz-opt' + (picked ? ' picked' : '');
                if (checked) {
                    var isCorrectOpt = q.type === 'multiple_choice'
                        ? letter === q.correctAnswer
                        : (Array.isArray(q.correctAnswer) && q.correctAnswer.indexOf(letter) !== -1);
                    if (isCorrectOpt) cls += ' good';
                    else if (picked) cls += ' bad';
                }
                return '<button type="button" class="' + cls + '"' + (checked ? ' disabled' : '') +
                    ' onclick="vlcmQuizPickOption(\'' + letter + '\')"><b>' + letter + '</b><span>' +
                    String(opt).replace(/^[A-D][.)]\s*/, '') + '</span></button>';
            }).join('') + '</div>';
            if (q.type === 'multiple_select' && !checked) {
                body += '<p class="vlcm-quiz-source">Câu chọn nhiều đáp án — bấm chọn tất cả phương án đúng rồi kiểm tra.</p>';
            }
        } else if (q.type === 'true_false') {
            body += (q.propositions || []).map(function (prop, i) {
                var text = (prop && (prop.text || prop.content)) || prop;
                var mine = ans && ans[i];
                return '<div class="vlcm-quiz-tf-row"><div class="vlcm-quiz-tf-text">' + text + '</div>' +
                    '<div class="vlcm-quiz-tf-btns">' +
                    '<button type="button" class="' + (String(mine) === 'true' ? 'picked-true' : '') + '"' +
                    (checked ? ' disabled' : '') + ' onclick="vlcmQuizPickTf(' + i + ',true)">Đúng</button>' +
                    '<button type="button" class="' + (String(mine) === 'false' ? 'picked-false' : '') + '"' +
                    (checked ? ' disabled' : '') + ' onclick="vlcmQuizPickTf(' + i + ',false)">Sai</button>' +
                    '</div></div>';
            }).join('');
        } else if (q.type === 'drag_drop' && Array.isArray(q.choices) && q.choices.length) {
            var slots = Array.isArray(q.correctAnswer) ? q.correctAnswer : [];
            var filled = Array.isArray(ans) ? ans : [];
            body += '<div class="vlcm-quiz-slots">' + slots.map(function (_, i) {
                return '<button type="button" class="vlcm-quiz-slot' + (filled[i] ? ' filled' : '') + '"' +
                    (checked ? ' disabled' : '') + ' onclick="vlcmQuizClearSlot(' + i + ')">[' + (i + 1) + '] ' +
                    esc(filled[i] || 'chọn từ bên dưới') + '</button>';
            }).join('') + '</div><div class="vlcm-quiz-choices">' + q.choices.map(function (choice) {
                var used = filled.indexOf(choice) !== -1;
                return '<button type="button" class="vlcm-quiz-choice' + (used ? ' used' : '') + '"' +
                    (checked ? ' disabled' : '') + ' onclick="vlcmQuizPickChoice(this)" data-choice="' + esc(choice) + '">' +
                    esc(choice) + '</button>';
            }).join('') + '</div>';
        } else {
            var parts = String(q.correctAnswer == null ? '' : q.correctAnswer).split(';');
            var values = Array.isArray(ans) ? ans : [];
            body += parts.map(function (_, i) {
                return '<input class="vlcm-quiz-input" type="text" autocomplete="off" ' +
                    'placeholder="Đáp án' + (parts.length > 1 ? ' ý ' + (i + 1) : ' của em') + '" value="' + esc(values[i] || '') + '"' +
                    (checked ? ' disabled' : '') + ' oninput="vlcmQuizTypeAnswer(' + i + ',this.value)">';
            }).join('');
        }

        if (checked) {
            var partialText = result.total > 1 ? ' (' + result.partial + '/' + result.total + ' ý đúng)' : '';
            body += '<div class="vlcm-quiz-feed ' + (result.correct ? 'good' : 'bad') + '"><b>' +
                (result.correct ? 'Đúng rồi!' : 'Chưa đúng.') + '</b>' + partialText +
                '<br><b>Đáp án đúng:</b> ' + correctAnswerText(item) +
                (q.explanation ? '<br><b>Lời giải:</b> ' + String(q.explanation).replace(/\n/g, '<br>') : '') +
                '</div>';
        }

        var isLast = session.index === session.items.length - 1;
        body += '<div class="vlcm-quiz-actions">' +
            '<button type="button" class="vlcm-quiz-btn ghost" onclick="vlcmQuizBackToCards()">Về thẻ ghi nhớ</button>' +
            (checked
                ? '<button type="button" class="vlcm-quiz-btn" onclick="vlcmQuizNext()">' +
                  (isLast ? 'Xem kết quả' : 'Câu tiếp theo') + '</button>'
                : '<button type="button" class="vlcm-quiz-btn" onclick="vlcmQuizCheck()">Kiểm tra đáp án</button>') +
            '</div>' +
            '<p class="vlcm-quiz-source">Nguồn câu hỏi: ' + esc(item.source) + ' · Câu ' + item.sourceIndex + '</p>';

        container.innerHTML =
            '<div class="vlcm-quiz" style="--qcolor:' + subject.color + '">' +
            '<div class="vlcm-quiz-session-head"><span class="pill">' + esc(subject.name) + ' · ' + esc(topic.label) + '</span>' +
            '<span class="pill">Câu ' + (session.index + 1) + '/' + session.items.length + '</span>' +
            '<span class="pill">Đúng ' + correctCount + ' câu</span>' +
            '<span class="pill" id="vlcm-quiz-timer">' + fmtTime((Date.now() - session.startedAt) / 1000) + '</span></div>' +
            '<div class="vlcm-quiz-bar"><i style="width:' + Math.round(session.index / session.items.length * 100) + '%"></i></div>' +
            '<section class="vlcm-quiz-card">' + body + '</section></div>';
        typeset(container);
    }

    function renderSummary() {
        stopTimer();
        var container = document.getElementById('quiz-content');
        if (!container || !state.session) return;
        var session = state.session;
        var subject = SUBJECTS[session.subject];
        var topic = topicById(session.topicId);
        var correct = session.results.filter(function (r) { return r && r.correct; }).length;
        var total = session.items.length;
        var percent = total ? Math.round(correct / total * 100) : 0;
        var seconds = Math.round((Date.now() - session.startedAt) / 1000);
        var wrongCount = total - correct;

        if (!session.saved) {
            session.saved = true;
            var history = loadJson(storageKey('history'), []);
            history.unshift({
                subject: session.subject, topicId: session.topicId,
                correct: correct, total: total, percent: percent,
                seconds: seconds, at: new Date().toISOString()
            });
            saveJson(storageKey('history'), history.slice(0, 60));
        }

        var message = percent >= 80 ? 'Rất vững chủ đề này rồi!'
            : percent >= 50 ? 'Khá ổn, ôn lại các câu sai là lên điểm ngay.'
            : 'Chưa vững lắm — lật lại thẻ ghi nhớ rồi làm lượt mới nhé.';

        container.innerHTML =
            '<div class="vlcm-quiz" style="--qcolor:' + subject.color + '">' +
            '<section class="vlcm-quiz-card vlcm-quiz-summary">' +
            '<div class="vlcm-quiz-kicker">' + esc(subject.name) + ' · ' + esc(topic.label) + '</div>' +
            '<div class="vlcm-quiz-score"><div>' + correct + '/' + total + '<small>' + percent + '% · ' + fmtTime(seconds) + '</small></div></div>' +
            '<h4>' + message + '</h4>' +
            '<p>' + esc(topic.tip) + '</p>' +
            '<div class="vlcm-quiz-actions">' +
            (wrongCount > 0
                ? '<button type="button" class="vlcm-quiz-btn" onclick="vlcmQuizRetryWrong()">Làm lại ' + wrongCount + ' câu sai</button>'
                : '') +
            '<button type="button" class="vlcm-quiz-btn' + (wrongCount > 0 ? ' ghost' : '') + '" onclick="vlcmQuizStart()">Lượt mới cùng chủ đề</button>' +
            '<button type="button" class="vlcm-quiz-btn ghost" onclick="vlcmQuizBackToCards()">Chọn chủ đề khác</button>' +
            '</div></section></div>';
        typeset(container);
    }

    // ---------- Thao tác của học sinh ----------
    window.vlcmQuizSetSubject = function (subject) {
        if (!SUBJECTS[subject]) return;
        state.subject = subject;
        state.topicId = topicsOfSubject(subject)[0].id;
        resetDeck();
        renderQuiz();
    };
    window.vlcmQuizSetTopic = function (topicId) {
        state.topicId = topicById(topicId).id;
        resetDeck();
        renderQuiz();
    };
    window.vlcmQuizFlip = function () {
        state.flipped = !state.flipped;
        renderQuiz();
    };
    window.vlcmQuizMarkCard = function (known) {
        var topic = topicById(state.topicId);
        var card = state.deck[state.cardIndex % state.deck.length];
        var knownMap = knownCards();
        if (known) knownMap[topic.id + ':' + card.index] = true;
        else delete knownMap[topic.id + ':' + card.index];
        saveJson(storageKey('known_cards'), knownMap);
        state.cardIndex++;
        state.flipped = false;
        renderQuiz();
    };
    window.vlcmQuizStart = function () {
        if (state.loading) return;
        state.loading = true;
        var btn = document.getElementById('vlcm-quiz-start-btn');
        if (btn) { btn.disabled = true; btn.textContent = 'Đang lấy câu hỏi đúng chủ đề...'; }
        var subject = state.subject, topicId = state.topicId;
        loadPool(subject, topicId).then(function (pool) {
            state.loading = false;
            var container = document.getElementById('quiz-content');
            if (!pool.length) {
                if (container) {
                    container.innerHTML = '<div class="vlcm-quiz"><div class="vlcm-quiz-loading">' +
                        'Chủ đề này chưa có câu hỏi trong ngân hàng đề. Em chọn chủ đề khác giúp thầy/cô nhé.' +
                        '<div class="vlcm-quiz-actions"><button type="button" class="vlcm-quiz-btn" onclick="vlcmQuizBackToCards()">Quay lại chọn chủ đề</button></div></div></div>';
                }
                return;
            }
            var items = shuffle(pool).slice(0, Math.min(10, pool.length));
            state.session = {
                subject: subject, topicId: topicId, items: items,
                index: 0, answers: [], results: [],
                startedAt: Date.now(), saved: false
            };
            renderSession();
            startTimer();
        }).catch(function () {
            state.loading = false;
            renderQuiz();
        });
    };
    window.vlcmQuizBackToCards = function () {
        stopTimer();
        state.session = null;
        renderQuiz();
    };
    window.vlcmQuizPickOption = function (letter) {
        if (!state.session) return;
        var item = currentItem();
        if (item.q.type === 'multiple_select') {
            var ans = Array.isArray(state.session.answers[state.session.index])
                ? state.session.answers[state.session.index].slice() : [];
            var at = ans.indexOf(letter);
            if (at === -1) ans.push(letter); else ans.splice(at, 1);
            state.session.answers[state.session.index] = ans;
        } else {
            state.session.answers[state.session.index] = letter;
        }
        renderSession();
    };
    window.vlcmQuizPickTf = function (i, value) {
        if (!state.session) return;
        var ans = state.session.answers[state.session.index] || {};
        ans[i] = value;
        state.session.answers[state.session.index] = ans;
        renderSession();
    };
    window.vlcmQuizPickChoice = function (el) {
        if (!state.session || !el) return;
        var item = currentItem();
        var slots = Array.isArray(item.q.correctAnswer) ? item.q.correctAnswer : [];
        var ans = Array.isArray(state.session.answers[state.session.index])
            ? state.session.answers[state.session.index].slice() : [];
        var choice = el.getAttribute('data-choice');
        if (ans.indexOf(choice) !== -1) return;
        for (var i = 0; i < slots.length; i++) {
            if (!ans[i]) { ans[i] = choice; break; }
        }
        state.session.answers[state.session.index] = ans;
        renderSession();
    };
    window.vlcmQuizClearSlot = function (i) {
        if (!state.session) return;
        var ans = Array.isArray(state.session.answers[state.session.index])
            ? state.session.answers[state.session.index].slice() : [];
        ans[i] = '';
        state.session.answers[state.session.index] = ans;
        renderSession();
    };
    window.vlcmQuizTypeAnswer = function (i, value) {
        if (!state.session) return;
        var ans = Array.isArray(state.session.answers[state.session.index])
            ? state.session.answers[state.session.index].slice() : [];
        ans[i] = value;
        state.session.answers[state.session.index] = ans;
    };
    window.vlcmQuizCheck = function () {
        if (!state.session) return;
        var item = currentItem();
        var ans = state.session.answers[state.session.index];
        if (!isAnswered(item, ans)) {
            if (typeof showToast === 'function') showToast('Em chọn đáp án trước rồi bấm Kiểm tra nhé!');
            return;
        }
        state.session.results[state.session.index] = grade(item, ans);
        renderSession();
    };
    window.vlcmQuizNext = function () {
        if (!state.session) return;
        if (state.session.index >= state.session.items.length - 1) renderSummary();
        else { state.session.index++; renderSession(); }
    };
    window.vlcmQuizRetryWrong = function () {
        if (!state.session) return;
        var wrongItems = state.session.items.filter(function (_, i) {
            var r = state.session.results[i];
            return !r || !r.correct;
        });
        if (!wrongItems.length) return;
        state.session = {
            subject: state.session.subject, topicId: state.session.topicId,
            items: shuffle(wrongItems), index: 0, answers: [], results: [],
            startedAt: Date.now(), saved: false
        };
        renderSession();
        startTimer();
    };

    // ---------- Gắn vào điều hướng chung của web ----------
    // Bọc switchView giống mục Thống kê truy cập: vào 'quiz' thì
    // hiện view-quiz, sang màn khác thì ẩn đi và dừng đồng hồ.
    function wrapSwitchView() {
        if (typeof switchView !== 'function' || switchView.__vlcmQuizWrapped) return;
        var orig = switchView;
        var wrapped = function (viewName) {
            var quizView = document.getElementById('view-quiz');
            if (viewName === 'quiz') {
                var result = orig.call(this, viewName);
                document.querySelectorAll('#view-home, #view-practice-hub, #view-exam-list, #view-exam-hsa-list, #view-exam-school-list, #view-course-tsa-list, #view-course-hsa-list, #view-course-thpt-list, #view-realtime-exam, #view-campfire, #view-documents, #view-settings, #view-history, #view-timetable, #view-weakness, #view-daily, #view-khao-thi, #view-analytics, #view-search-results')
                    .forEach(function (el) { el.classList.add('hidden'); el.classList.remove('block', 'flex', 'animate-view'); });
                document.querySelectorAll('.nav-item').forEach(function (item) { item.classList.remove('active'); });
                var nav = document.getElementById('nav-quiz');
                if (nav) nav.classList.add('active');
                if (quizView) {
                    quizView.classList.remove('hidden');
                    quizView.classList.add('block');
                    void quizView.offsetWidth;
                    quizView.classList.add('animate-view');
                }
                renderQuiz();
                return result;
            }
            stopTimer();
            if (quizView) { quizView.classList.add('hidden'); quizView.classList.remove('block', 'animate-view'); }
            return orig.apply(this, arguments);
        };
        wrapped.__vlcmQuizWrapped = true;
        window.switchView = wrapped;
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wrapSwitchView);
    else wrapSwitchView();

    window.renderQuiz = renderQuiz;
    // Lộ ra cho kiểm thử
    window.__vlcmQuiz = {
        SUBJECTS: SUBJECTS, TOPICS: TOPICS,
        classifyTopic: classifyTopic, grade: grade,
        correctAnswerText: correctAnswerText, splitPassage: splitPassage
    };
})();
