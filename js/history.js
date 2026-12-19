        // --- LỊCH SỬ LÀM BÀI: THPT / HSA / TSA + MÔN CON ---
        let historyFilterType = null;
        let historyFilterSubject = 'all';
        let historyLastSeenEntryId = null;
        let historyLastSeenEmail = null;
        // Một khối duy nhất, hai phần riêng: Đánh giá lực học / Lịch sử làm bài.
        let historyMainTab = 'assessment';
        let assessmentChartSubjectKey = null;
        let assessmentChartPointIndex = null;
        function setHistoryMainTab(tab) {
            const nextTab = tab === 'history' ? 'history' : 'assessment';
            // Mỗi lần mở tab Lịch sử, bỏ bộ lọc môn cũ và nhảy tới loại
            // kỳ thi của bài mới nhất để bài vừa làm không bị che mất.
            if (nextTab === 'history' && historyMainTab !== 'history') {
                historyFilterType = null;
                historyFilterSubject = 'all';
                historyLastSeenEntryId = null;
            }
            historyMainTab = nextTab;
            renderExamHistory();
            if (historyMainTab === 'history' && typeof refreshExamHistoryFromFirebase === 'function') {
                refreshExamHistoryFromFirebase(true);
            }
        }
        function setAssessmentChartSubject(key) {
            assessmentChartSubjectKey = key;
            assessmentChartPointIndex = null;
            renderExamHistory();
        }
        function setAssessmentChartPoint(key, index) {
            assessmentChartSubjectKey = key;
            assessmentChartPointIndex = Number(index);
            renderExamHistory();
        }

        // Lịch sử có thể nằm ở máy (bản cũ chỉ lưu localStorage) và trên
        // Firebase. Gộp cả hai theo id bài, không để bản nào ghi đè mất
        // bài của bản kia.
        function normalizeExamHistoryList(value) {
            if (Array.isArray(value)) return value.filter(Boolean);
            if (value && typeof value === 'object') return Object.values(value).filter(Boolean);
            return [];
        }
        function mergeExamHistories() {
            const map = new Map();
            [...arguments].forEach(list => {
                normalizeExamHistoryList(list).forEach(entry => {
                    if (!entry || typeof entry !== 'object') return;
                    const key = String(entry.id || '') + '|' + String(entry.examId || '') + '|' + String(entry.date || '');
                    const old = map.get(key);
                    // Bản có đáp án đã lưu thắng bản tóm tắt.
                    if (!old || (!old.savedAnswers && entry.savedAnswers)) map.set(key, entry);
                });
            });
            return [...map.values()].sort((a, b) => (Number(b.id) || 0) - (Number(a.id) || 0));
        }
        function examHistoryAccountKey(email) {
            return String(email || '').trim().toLowerCase().replace(/[.#$\[\]]/g, '_');
        }
        function localExamHistoriesForCurrentAccount() {
            if (!currentSessionEmail) return [];
            const wanted = examHistoryAccountKey(currentSessionEmail);
            const lists = [];
            try {
                const users = JSON.parse(localStorage.getItem('yaecute_users') || '{}') || {};
                Object.entries(users).forEach(([key, user]) => {
                    // Chỉ lấy bản của đúng tài khoản đang đăng nhập. Chấp
                    // nhận khác hoa/thường hoặc khóa an toàn của bản cũ,
                    // tuyệt đối không lấy lịch sử của tài khoản khác.
                    if (user && examHistoryAccountKey(key) === wanted) lists.push(user.examHistory);
                });
            } catch (e) {}
            return lists;
        }
        function saveExamHistoryLocally() {
            if (!currentUser || !currentSessionEmail) return;
            try {
                const users = JSON.parse(localStorage.getItem('yaecute_users') || '{}') || {};
                const existing = users[currentSessionEmail] || {};
                users[currentSessionEmail] = Object.assign({}, existing, currentUser, {
                    examHistory: normalizeExamHistoryList(currentUser.examHistory)
                });
                localStorage.setItem('yaecute_users', JSON.stringify(users));
            } catch (e) { /* Máy đầy bộ nhớ: vẫn giữ trong phiên + Firebase */ }
        }
        function rehydrateExamHistoryFromLocal() {
            if (!currentUser || !currentSessionEmail) return normalizeExamHistoryList(currentUser && currentUser.examHistory);
            const before = normalizeExamHistoryList(currentUser.examHistory);
            const merged = mergeExamHistories(before, ...localExamHistoriesForCurrentAccount());
            currentUser.examHistory = merged;
            if (merged.length !== before.length) saveExamHistoryLocally();
            return merged;
        }
        function mergeComboExamRecords() {
            const map = new Map();
            [...arguments].forEach(list => {
                normalizeExamHistoryList(list).forEach(record => {
                    if (!record || typeof record !== 'object') return;
                    const partIds = Array.isArray(record.perSubject)
                        ? record.perSubject.map(x => x && x.examId).filter(Boolean).join(',')
                        : '';
                    const key = String(record.id || '') || (String(record.finishedAt || '') + '|' + partIds);
                    if (key && !map.has(key)) map.set(key, record);
                });
            });
            return [...map.values()].sort((a, b) => (Number(b.finishedAt) || 0) - (Number(a.finishedAt) || 0));
        }
        let examHistoryCloudRefreshInFlight = null;
        let examHistoryCloudRefreshAt = 0;
        let examHistoryCloudRefreshEmail = null;
        async function refreshExamHistoryFromFirebase(force) {
            if (!currentUser || !currentSessionEmail) return false;
            if (typeof FIREBASE_DB_URL === 'undefined' || FIREBASE_DB_URL.includes('DAN_LINK')) return false;
            const emailAtStart = currentSessionEmail;
            const now = Date.now();
            if (examHistoryCloudRefreshInFlight && examHistoryCloudRefreshEmail === emailAtStart) {
                return examHistoryCloudRefreshInFlight;
            }
            if (!force && examHistoryCloudRefreshEmail === emailAtStart && now - examHistoryCloudRefreshAt < 30000) return false;
            examHistoryCloudRefreshEmail = emailAtStart;
            examHistoryCloudRefreshAt = now;
            const key = typeof vlcmSafeKey === 'function'
                ? vlcmSafeKey(emailAtStart)
                : emailAtStart.replace(/[.#$\[\]]/g, '_');
            examHistoryCloudRefreshInFlight = (async () => {
                try {
                    const [historyRes, comboRes] = await Promise.all([
                        fetch(`${FIREBASE_DB_URL}/users/${encodeURIComponent(key)}/examHistory.json`),
                        fetch(`${FIREBASE_DB_URL}/users/${encodeURIComponent(key)}/comboExams.json`)
                    ]);
                    if (!historyRes.ok) return false;
                    const cloudHistory = await historyRes.json();
                    const cloudCombo = comboRes.ok ? await comboRes.json() : null;
                    // Đã đổi tài khoản trong lúc chờ mạng thì không trộn dữ liệu.
                    if (!currentUser || currentSessionEmail !== emailAtStart) return false;
                    const beforeIds = normalizeExamHistoryList(currentUser.examHistory)
                        .map(e => String(e.id || '') + '|' + String(e.examId || '')).join(',');
                    rehydrateExamHistoryFromLocal();
                    currentUser.examHistory = mergeExamHistories(currentUser.examHistory, cloudHistory);
                    currentUser.comboExams = mergeComboExamRecords(currentUser.comboExams, cloudCombo);
                    const afterIds = normalizeExamHistoryList(currentUser.examHistory)
                        .map(e => String(e.id || '') + '|' + String(e.examId || '')).join(',');
                    saveExamHistoryLocally();
                    if (beforeIds !== afterIds) {
                        historyFilterType = null;
                        historyFilterSubject = 'all';
                        historyLastSeenEntryId = null;
                        renderExamHistory();
                    }
                    return true;
                } catch (e) {
                    return false;
                } finally {
                    if (examHistoryCloudRefreshEmail === emailAtStart) examHistoryCloudRefreshInFlight = null;
                }
            })();
            return examHistoryCloudRefreshInFlight;
        }
        async function persistExamHistoryToFirebase() {
            if (!currentUser || !currentSessionEmail) return false;
            const emailAtStart = currentSessionEmail;
            try {
                if (typeof FIREBASE_DB_URL === 'undefined' || FIREBASE_DB_URL.includes('DAN_LINK')) return false;
                const key = typeof vlcmSafeKey === 'function'
                    ? vlcmSafeKey(emailAtStart)
                    : emailAtStart.replace(/[.#$\[\]]/g, '_');
                rehydrateExamHistoryFromLocal();
                // BẮT BUỘC đọc bản cloud và gộp trước khi ghi. Bản cũ ghi
                // thẳng lịch sử trong phiên; nếu phiên đang rỗng/cũ do
                // mạng lỗi, nó xóa mất lịch sử thật trên Firebase.
                const cloudRes = await fetch(`${FIREBASE_DB_URL}/users/${encodeURIComponent(key)}/examHistory.json`);
                if (!cloudRes.ok) return false;
                const cloudHistory = await cloudRes.json();
                if (!currentUser || currentSessionEmail !== emailAtStart) return false;
                const merged = mergeExamHistories(currentUser.examHistory, cloudHistory).slice(0, 200);
                currentUser.examHistory = merged;
                saveExamHistoryLocally();
                const res = await fetch(`${FIREBASE_DB_URL}/users/${encodeURIComponent(key)}.json`, {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ examHistory: merged, streak: currentUser.streak || 0, lastExamDate: currentUser.lastExamDate || null })
                });
                return res.ok;
            } catch (e) {
                /* Mạng lỗi: không ghi đè, bản trên máy vẫn còn để gộp sau */
                return false;
            }
        }
        const HISTORY_TYPE_OPTIONS = [
            { type: 'THPT', label: 'THPT', desc: 'Toán · Vật lí · Hóa học · Sinh học', icon: 'fa-school' },
            { type: 'HSA', label: 'HSA', desc: 'Định lượng · Định tính · Khoa học', icon: 'fa-chart-line' },
            { type: 'TSA', label: 'TSA', desc: 'Tư duy Toán học · Khoa học · Đọc hiểu', icon: 'fa-brain' }
        ];
        const HISTORY_SUBJECT_OPTIONS = {
            THPT: [
                { id: 'all', label: 'Tất cả môn' },
                { id: 'math', label: 'Toán học' },
                { id: 'physics', label: 'Vật lí' },
                { id: 'chemistry', label: 'Hóa học' },
                { id: 'biology', label: 'Sinh học' }
            ],
            HSA: [
                { id: 'all', label: 'Tất cả phần thi' },
                { id: 'quantitative', label: 'Định lượng' },
                { id: 'qualitative', label: 'Định tính' },
                { id: 'science', label: 'Khoa học' }
            ],
            TSA: [
                { id: 'all', label: 'Tất cả phần thi' },
                { id: 'math', label: 'Tư duy Toán học' },
                { id: 'science', label: 'Tư duy Khoa học' },
                { id: 'reading', label: 'Tư duy Đọc hiểu' }
            ]
        };

        function classifyHistoryEntry(hist) {
            const meta = (typeof examsMeta !== 'undefined' ? examsMeta : []).find(e => e.id === hist.examId) || {};
            const examId = String(hist.examId || meta.id || '').toLowerCase();
            const title = String(hist.examName || meta.title || '').toLowerCase();
            const category = String(meta.category || '').toLowerCase();
            let type = String(meta.type || hist.type || '').toUpperCase();
            // Đề cũ đã bị xóa khỏi data.js vẫn phải xếp đúng mục theo mã đề,
            // kể cả khi lịch sử cũ lưu sai type.
            if (!meta.type) {
                if (examId.startsWith('hsa_')) type = 'HSA';
                else if (examId.startsWith('tsa_')) type = 'TSA';
                else if (examId.startsWith('thpt_')) type = 'THPT';
            }
            if (!['THPT', 'HSA', 'TSA'].includes(type)) {
                if (examId.startsWith('hsa_') || title.includes('hsa') || title.includes('đgnl')) type = 'HSA';
                else if (examId.startsWith('tsa_') || title.includes('tsa')) type = 'TSA';
                else type = 'THPT';
            }

            let subject = 'other';
            let subjectLabel = 'Khác';
            if (type === 'THPT' && ['math', 'physics', 'chemistry', 'biology'].includes(meta.subject || hist.subject)) {
                subject = meta.subject || hist.subject;
                subjectLabel = { math: 'Toán học', physics: 'Vật lí', chemistry: 'Hóa học', biology: 'Sinh học' }[subject];
            } else if (type === 'THPT') {
                if (examId.includes('_ly_') || title.includes('vật lí') || title.includes('vật lý') || title.includes('nhiệt động') || title.includes('chuyển thể') || title.includes('nhiệt độ')) {
                    subject = 'physics'; subjectLabel = 'Vật lí';
                } else if (examId.includes('_hoa_') || title.includes('hóa học') || title.includes('hóa 12')) {
                    subject = 'chemistry'; subjectLabel = 'Hóa học';
                } else if (examId.includes('_sinh_') || title.includes('sinh học')) {
                    subject = 'biology'; subjectLabel = 'Sinh học';
                } else if (category === 'math' || examId.includes('toan') || title.includes('toán')) {
                    subject = 'math'; subjectLabel = 'Toán học';
                }
            } else if (type === 'HSA') {
                if (category === 'math' || examId.includes('hsa_toan') || title.includes('định lượng')) {
                    subject = 'quantitative'; subjectLabel = 'Định lượng';
                } else if (category === 'language' || examId.includes('hsa_van') || title.includes('định tính')) {
                    subject = 'qualitative'; subjectLabel = 'Định tính';
                } else if (category === 'science' || examId.includes('khoahoc') || title.includes('khoa học')) {
                    subject = 'science'; subjectLabel = 'Khoa học';
                }
            } else if (type === 'TSA') {
                if (category === 'math' || examId.includes('tsa_toan') || title.includes('môn toán') || title.includes('tư duy toán')) {
                    subject = 'math'; subjectLabel = 'Tư duy Toán học';
                } else if (category === 'science' || examId.includes('khoahoc') || title.includes('khoa học')) {
                    subject = 'science'; subjectLabel = 'Tư duy Khoa học';
                } else if (category === 'language' || category === 'reading' || examId.includes('doc_hieu') || examId.includes('_van_') || title.includes('đọc hiểu')) {
                    subject = 'reading'; subjectLabel = 'Tư duy Đọc hiểu';
                } else if (category === 'comprehensive') {
                    subject = 'comprehensive'; subjectLabel = 'Tổng hợp';
                }
            }
            return { ...hist, historyType: type, historySubject: subject, historySubjectLabel: subjectLabel };
        }

        function setHistoryType(type) {
            historyFilterType = ['THPT', 'HSA', 'TSA'].includes(type) ? type : 'THPT';
            historyFilterSubject = 'all';
            renderExamHistory();
        }
        function setHistorySubject(subject) {
            historyFilterSubject = subject || 'all';
            renderExamHistory();
        }

        // --- ĐÁNH GIÁ LỰC HỌC TỪ LỊCH SỬ LÀM BÀI ---
        const ASSESSMENT_PART_LABELS = {
            multiple_choice: 'Trắc nghiệm',
            true_false: 'Đúng / Sai',
            fill_blank: 'Điền đáp án / Trả lời ngắn',
            drag_drop: 'Kéo thả',
            multiple_select: 'Chọn nhiều đáp án'
        };
        const ASSESSMENT_PART_TIPS = {
            multiple_choice: 'Ôn chắc kiến thức nền của môn này, đọc kỹ từng dữ kiện trong đề và tập loại trừ phương án sai trước khi chọn.',
            true_false: 'Xét riêng từng ý một, gạch chân từ khóa như "luôn", "chỉ", "tất cả" và đối chiếu điều kiện của đề trước khi kết luận Đúng hay Sai.',
            fill_blank: 'Luyện tính toán cẩn thận từng bước, chú ý đơn vị và yêu cầu làm tròn, tính xong nên thay đáp số kiểm tra lại một lần.',
            drag_drop: 'Đọc kỹ yêu cầu ghép nối, làm các ô chắc chắn trước rồi dùng loại trừ cho các ô còn lại.',
            multiple_select: 'Xét từng phương án độc lập, đừng chọn theo cảm tính; chỉ chọn phương án thật sự đúng với dữ kiện đề cho.'
        };

        function assessmentEntryPercent(entry) {
            const total = Number(entry && entry.total) || 0;
            const correct = Number(entry && entry.correct) || 0;
            if (entry && entry.historyType === 'THPT' && Number.isFinite(Number(entry.score))) {
                return Math.max(0, Math.min(100, Number(entry.score) * 10));
            }
            if (entry && entry.historyType === 'TSA' && Number(entry.scoreScale) > 0 && Number.isFinite(Number(entry.score))) {
                return Math.max(0, Math.min(100, (Number(entry.score) / Number(entry.scoreScale)) * 100));
            }
            return total > 0 ? Math.max(0, Math.min(100, (correct / total) * 100)) : null;
        }

        function assessmentNativeScore(entry) {
            // Điểm theo thang gốc: THPT /10, TSA /100, HSA /50 cho một phần thi.
            const percent = assessmentEntryPercent(entry);
            if (percent === null) return null;
            if (entry.historyType === 'THPT') return { value: percent / 10, max: 10, unit: 'điểm' };
            if (entry.historyType === 'HSA') return { value: percent / 2, max: 50, unit: 'điểm phần thi' };
            if (entry.historyType === 'TSA' && Number(entry.scoreScale) > 0) return { value: Number(entry.score) || 0, max: Number(entry.scoreScale), unit: 'điểm phần thi' };
            return { value: percent, max: 100, unit: 'điểm' };
        }

        function assessmentQuestionCorrect(question, answers) {
            const ans = answers ? answers[question.id] : undefined;
            if (ans === undefined || ans === null || ans === '') return false;
            if (question.type === 'multiple_choice') return ans === question.correctAnswer;
            if (question.type === 'fill_blank') {
                return typeof isFillBlankMatch === 'function'
                    ? isFillBlankMatch(ans, question.correctAnswer)
                    : String(ans).trim().toLowerCase() === String(question.correctAnswer).trim().toLowerCase();
            }
            if (question.type === 'true_false') {
                if (!Array.isArray(ans) || !Array.isArray(question.correctAnswer)) return false;
                return question.correctAnswer.every((value, i) => ans[i] === value);
            }
            if (question.type === 'drag_drop') {
                if (!Array.isArray(ans) || !Array.isArray(question.correctAnswer)) return false;
                return question.correctAnswer.every((value, i) => ans[i] === value);
            }
            if (question.type === 'multiple_select') {
                return typeof isMultipleSelectCorrect === 'function'
                    ? isMultipleSelectCorrect(ans, question.correctAnswer)
                    : false;
            }
            return false;
        }

        function assessmentPartStatsOfEntry(entry) {
            if (entry && entry.partStats && typeof entry.partStats === 'object') return entry.partStats;
            const questions = (typeof allExamsData !== 'undefined' && entry) ? allExamsData[entry.examId] : null;
            if (!Array.isArray(questions) || !questions.length || !entry.savedAnswers) return null;
            const stats = {};
            questions.forEach(q => {
                if (!stats[q.type]) stats[q.type] = { correct: 0, total: 0 };
                stats[q.type].total++;
                if (assessmentQuestionCorrect(q, entry.savedAnswers)) stats[q.type].correct++;
            });
            return stats;
        }

        // --- CHUYÊN ĐỀ KIẾN THỨC: nhận xét cụ thể, không chung chung ---
        // Gắn chuyên đề cho từng câu bằng từ khóa trong nội dung/phương án,
        // theo đúng môn của đề để tránh nhận nhầm (ví dụ "nhiệt" ở Vật lí
        // khác "năng lượng phản ứng" ở Hóa học). Câu không khớp từ khóa
        // nào thì không gắn chuyên đề, không bịa nhận xét.
        const ASSESSMENT_TOPIC_RULES = [
            // Toán / Định lượng
            { id: 'ham-so', label: 'Hàm số và đồ thị', scopes: ['math', 'quantitative'], keywords: ['ham so', 'dong bien', 'nghich bien', 'cuc tri', 'tiem can', 'bang bien thien', 'do thi ham', 'gia tri lon nhat', 'gia tri nho nhat', "f'(x)", 'f(x)'], tip: 'Ôn lại khảo sát hàm số: đạo hàm, xét dấu, cực trị, tiệm cận và đọc bảng biến thiên/đồ thị trước khi luyện đề tính giờ.' },
            { id: 'nguyen-ham-tich-phan', priority: 1, label: 'Nguyên hàm – Tích phân', scopes: ['math', 'quantitative'], keywords: ['nguyen ham', 'tich phan', 'dien tich hinh phang', 'the tich khoi tron xoay'], tip: 'Luyện bảng nguyên hàm cơ bản, đổi biến và từng phần; mỗi bài tích phân nên kiểm tra lại bằng cách lấy đạo hàm kết quả.' },
            { id: 'mu-logarit', priority: 1, label: 'Mũ – Logarit', scopes: ['math', 'quantitative'], keywords: ['logarit', 'log_', 'ln ', 'luy thua', 'phuong trinh mu', 'bat phuong trinh mu'], tip: 'Ôn tính chất lũy thừa, logarit và điều kiện xác định; biến đổi về cùng cơ số trước khi giải.' },
            { id: 'luong-giac', priority: 1, label: 'Lượng giác', scopes: ['math', 'quantitative'], keywords: ['luong giac', 'sin x', 'cos x', 'tan x', 'sinx', 'cosx'], tip: 'Ôn công thức lượng giác cơ bản và cách đưa phương trình về dạng tích hoặc cùng một hàm số.' },
            { id: 'day-so-gioi-han', label: 'Dãy số – Giới hạn', scopes: ['math', 'quantitative'], keywords: ['day so', 'cap so cong', 'cap so nhan', 'gioi han', 'lim '], tip: 'Ôn công thức số hạng tổng quát, tổng cấp số và các dạng giới hạn cơ bản.' },
            { id: 'to-hop-xac-suat', label: 'Tổ hợp – Xác suất', scopes: ['math', 'quantitative'], keywords: ['xac suat', 'to hop', 'chinh hop', 'hoan vi', 'bien co', 'khong gian mau'], tip: 'Tập đếm bằng quy tắc cộng/nhân và phân biệt chỉnh hợp với tổ hợp; xác suất luôn tính qua biến cố đối khi đề có chữ "ít nhất".' },
            { id: 'thong-ke', label: 'Thống kê', scopes: ['math', 'quantitative'], keywords: ['thong ke', 'so trung binh', 'trung vi', 'tu phan vi', 'phuong sai', 'do lech chuan', 'mau so lieu', 'tan so'], tip: 'Ôn các số đặc trưng của mẫu số liệu ghép nhóm và cách đọc bảng tần số.' },
            { id: 'hinh-khong-gian', label: 'Hình học không gian', scopes: ['math', 'quantitative'], keywords: ['the tich', 'khoi chop', 'khoi lang tru', 'hinh chop', 'lang tru', 'mat cau', 'hinh tru', 'hinh non', 'goc giua', 'khoang cach tu'], tip: 'Vẽ hình, xác định đúng chiều cao và đáy trước khi tính thể tích; ôn góc và khoảng cách trong không gian.' },
            { id: 'toa-do-oxyz', label: 'Tọa độ trong không gian (Oxyz)', scopes: ['math', 'quantitative'], keywords: ['oxyz', 'mat phang', 'duong thang d', 'vecto phap tuyen', 'vecto chi phuong', 'toa do diem'], tip: 'Ôn phương trình mặt phẳng, đường thẳng, mặt cầu và tích vô hướng của hai vectơ.' },
            { id: 'phuong-trinh', label: 'Phương trình – Bất phương trình', scopes: ['math', 'quantitative'], keywords: ['phuong trinh', 'bat phuong trinh', 'he phuong trinh', 'nghiem nguyen', 'tap nghiem'], tip: 'Đặt điều kiện trước, biến đổi tương đương từng bước và thử lại nghiệm vào đề bài.' },
            { id: 'so-hoc', label: 'Số học', scopes: ['math', 'quantitative'], keywords: ['so nguyen to', 'uoc chung', 'boi chung', 'chia het', 'so du', 'chu so'], tip: 'Ôn tính chia hết, ước/bội và cách xét chữ số tận cùng.' },
            // Vật lí
            { id: 'vat-li-nhiet', priority: 1, label: 'Vật lí nhiệt', scopes: ['physics', 'science'], keywords: ['nhiet do', 'nhiet luong', 'nhiet dung', 'noi nang', 'khi li tuong', 'khi ly tuong', 'chuyen the', 'nong chay', 'hoa hoi', 'ngung tu', 'dang nhiet', 'dang ap', 'dang tich', 'nhiet dong'], tip: 'Ôn phương trình trạng thái khí lí tưởng, nguyên lí I nhiệt động lực học và công thức nhiệt lượng Q = mcΔt, chú ý đổi đơn vị nhiệt độ sang Kelvin.' },
            { id: 'dao-dong-song', label: 'Dao động – Sóng', scopes: ['physics', 'science'], keywords: ['dao dong', 'con lac', 'song co', 'buoc song', 'tan so song', 'giao thoa', 'song dung', 'chu ki dao'], tip: 'Ôn chu kì, tần số, bước sóng và điều kiện giao thoa/sóng dừng; vẽ hình sóng trước khi tính.' },
            { id: 'dien', label: 'Điện trường – Dòng điện', scopes: ['physics', 'science'], keywords: ['dien truong', 'cuong do dong dien', 'dien tro', 'mach dien', 'tu dien', 'dien the', 'hieu dien the', 'cong suat dien', 'dinh luat om'], tip: 'Ôn định luật Ohm, ghép điện trở nối tiếp/song song và công suất điện; vẽ lại mạch trước khi tính.' },
            { id: 'tu-truong', label: 'Từ trường – Cảm ứng điện từ', scopes: ['physics', 'science'], keywords: ['tu truong', 'cam ung tu', 'cam ung dien tu', 'tu thong', 'luc lo-ren-xo', 'luc lorentz', 'suat dien dong cam ung'], tip: 'Ôn công thức lực từ, từ thông và suất điện động cảm ứng, chú ý hướng của vectơ cảm ứng từ.' },
            { id: 'co-hoc', label: 'Động học – Động lực học', scopes: ['physics', 'science'], keywords: ['van toc', 'gia toc', 'dong luong', 'dong nang', 'the nang', 'dinh luat bao toan', 'luc ma sat', 'chuyen dong thang', 'roi tu do', 'cong cua luc'], tip: 'Ôn các công thức chuyển động, định luật II Newton và bảo toàn động lượng/cơ năng; chọn hệ quy chiếu rõ ràng.' },
            { id: 'hat-nhan', label: 'Vật lí hạt nhân', scopes: ['physics', 'science'], keywords: ['hat nhan', 'phong xa', 'chu ki ban ra', 'phan ra', 'nang luong lien ket', 'phan ung hat nhan'], tip: 'Ôn định luật phóng xạ, chu kì bán rã và bảo toàn số khối/điện tích trong phản ứng hạt nhân.' },
            // Hóa học
            { id: 'este-lipid', priority: 1, label: 'Este – Lipid', scopes: ['chemistry', 'science'], keywords: ['este', 'lipid', 'chat beo', 'xa phong', 'thuy phan este', 'triolein', 'tristearin'], tip: 'Ôn phản ứng thủy phân este, xà phòng hóa và cách tính khối lượng muối/glixerol; nhớ este đơn chức tác dụng NaOH theo tỉ lệ 1:1.' },
            { id: 'carbohydrate', label: 'Carbohydrate', scopes: ['chemistry', 'science'], keywords: ['glucose', 'saccharose', 'saccarozo', 'tinh bot', 'cellulose', 'xenlulozo', 'fructose', 'maltose', 'carbohydrate'], tip: 'Ôn tính chất glucose, saccharose, tinh bột, cellulose và phản ứng tráng bạc/thủy phân.' },
            { id: 'hop-chat-nitrogen', label: 'Hợp chất chứa nitrogen', scopes: ['chemistry', 'science'], keywords: ['amine', 'amin', 'amino acid', 'amino axit', 'peptide', 'peptit', 'protein', 'anilin'], tip: 'Ôn tính bazơ của amine, tính lưỡng tính của amino acid và phản ứng thủy phân peptide/protein.' },
            { id: 'polymer', label: 'Polymer', scopes: ['chemistry', 'science'], keywords: ['polymer', 'polime', 'monome', 'trung hop', 'trung ngung', 'cao su', 'to nilon', 'pvc'], tip: 'Ôn phản ứng trùng hợp/trùng ngưng và cách xác định monome từ polymer.' },
            { id: 'pin-dien-phan', label: 'Pin điện – Điện phân', scopes: ['chemistry', 'science'], keywords: ['pin dien', 'dien phan', 'cuc duong', 'cuc am', 'anot', 'catot', 'the dien cuc'], tip: 'Ôn thứ tự điện cực, phản ứng ở anot/catot và định luật Faraday khi điện phân.' },
            { id: 'kim-loai', label: 'Kim loại', scopes: ['chemistry', 'science'], keywords: ['kim loai', 'day dien hoa', 'kim loai kiem', 'kim loai kiem tho', 'nhom', 'sat', 'dong', 'kem', 'phuc chat'], tip: 'Ôn dãy điện hóa, tính chất kim loại kiềm/kiềm thổ/nhôm/sắt và phản ứng với axit, dung dịch muối.' },
            { id: 'can-bang-ph', label: 'Cân bằng hóa học – pH', scopes: ['chemistry', 'science'], keywords: ['can bang hoa hoc', 'hang so can bang', 'ph cua', 'dung dich dem', 'axit manh', 'bazo manh', 'chat dien li'], tip: 'Ôn nguyên lí chuyển dịch cân bằng Le Chatelier và cách tính pH của axit/bazơ mạnh, yếu.' },
            { id: 'lien-ket-nguyen-tu', label: 'Cấu tạo nguyên tử – Liên kết hóa học', scopes: ['chemistry', 'science'], keywords: ['cau tao nguyen tu', 'bang tuan hoan', 'lien ket hoa hoc', 'lien ket hydrogen', 'lien ket hidro', 'cau hinh electron', 'nguyen to hoa hoc'], tip: 'Ôn cấu hình electron, xu hướng biến đổi tính chất trong bảng tuần hoàn và các loại liên kết.' },
            { id: 'halogen-nitrogen-sulfur', label: 'Halogen – Nitrogen – Sulfur', scopes: ['chemistry', 'science'], keywords: ['halogen', 'clo', 'brom', 'iot', 'nitrogen', 'ammoniac', 'amoniac', 'sulfur', 'luu huynh', 'axit nitric', 'axit sunfuric'], tip: 'Ôn tính chất halogen, ammoniac, axit nitric và axit sunfuric đặc.' },
            { id: 'hydrocarbon', label: 'Hydrocarbon', scopes: ['chemistry', 'science'], keywords: ['hydrocarbon', 'hidrocacbon', 'ankan', 'anken', 'ankin', 'benzen', 'etilen', 'axetilen'], tip: 'Ôn phản ứng cộng, thế, cháy của ankan/anken/ankin và benzen.' },
            { id: 'alcohol-phenol', label: 'Dẫn xuất halogen – Alcohol – Phenol', scopes: ['chemistry', 'science'], keywords: ['alcohol', 'ancol', 'phenol', 'dan xuat halogen', 'etanol', 'glixerol'], tip: 'Ôn phản ứng của alcohol với Na, oxi hóa alcohol và tính axit yếu của phenol.' },
            { id: 'carbonyl-carboxylic', label: 'Hợp chất carbonyl – Carboxylic acid', scopes: ['chemistry', 'science'], keywords: ['andehit', 'xeton', 'axit cacboxylic', 'carboxylic', 'axit axetic', 'formandehit'], tip: 'Ôn phản ứng tráng bạc của andehit và tính axit, phản ứng este hóa của carboxylic acid.' },
            { id: 'toc-do-nang-luong', label: 'Năng lượng – Tốc độ phản ứng', scopes: ['chemistry', 'science'], keywords: ['toc do phan ung', 'nang luong hoa hoc', 'bien thien enthalpy', 'nhiet phan ung', 'chat xuc tac'], tip: 'Ôn yếu tố ảnh hưởng tốc độ phản ứng và cách tính biến thiên enthalpy từ năng lượng liên kết.' },
            // Sinh học
            { id: 'di-truyen', priority: 1, label: 'Di truyền học', scopes: ['biology', 'science'], keywords: ['kieu gen', 'kieu hinh', 'alen', 'allele', 'phep lai', 'nhiem sac the', 'dot bien gen', 'di truyen', 'pha he', 'quy luat phan li', 'lien ket gen', 'hoan vi gen'], tip: 'Ôn quy luật phân li, phân li độc lập, liên kết gen và cách viết sơ đồ lai; bài phả hệ nên xác định gen trội/lặn và nằm trên NST thường hay giới tính trước.' },
            { id: 'tien-hoa', label: 'Tiến hóa', scopes: ['biology', 'science'], keywords: ['tien hoa', 'chon loc tu nhien', 'hoc thuyet', 'phat sinh loai', 'cach li'], tip: 'Ôn chọn lọc tự nhiên, các nhân tố tiến hóa và cơ chế hình thành loài.' },
            { id: 'sinh-thai', label: 'Sinh thái học', scopes: ['biology', 'science'], keywords: ['sinh thai', 'quan the', 'quan xa', 'he sinh thai', 'chuoi thuc an', 'luoi thuc an', 'mat do ca the'], tip: 'Ôn đặc trưng quần thể, quan hệ trong quần xã và dòng năng lượng trong hệ sinh thái.' },
            { id: 'te-bao-phan-tu', label: 'Tế bào – Sinh học phân tử', scopes: ['biology', 'science'], keywords: ['te bao', 'bao quan', 'dna', 'rna', 'arn', 'phien ma', 'dich ma', 'nhan doi', 'nguyen phan', 'giam phan'], tip: 'Ôn cấu trúc tế bào, nhân đôi DNA, phiên mã, dịch mã và nguyên phân/giảm phân.' },
            { id: 'trao-doi-chat', label: 'Trao đổi chất – Năng lượng', scopes: ['biology', 'science'], keywords: ['trao doi chat', 'quang hop', 'ho hap te bao', 'ho hap o', 'dieu hoa than nhiet', 'can bang noi moi'], tip: 'Ôn quang hợp, hô hấp ở thực vật và động vật, cân bằng nội môi.' },
            { id: 'sinh-truong-cam-ung', label: 'Sinh trưởng – Phát triển – Cảm ứng', scopes: ['biology', 'science'], keywords: ['sinh truong', 'phat trien o', 'sinh san', 'cam ung', 'hormone', 'hoocmon'], tip: 'Ôn hormone thực vật, sinh trưởng/phát triển và cảm ứng ở thực vật, động vật.' },
            // Đọc hiểu / Định tính
            { id: 'doc-suy-luan', label: 'Đọc hiểu – Suy luận', scopes: ['reading', 'qualitative', 'language'], keywords: ['suy ra', 'suy luan', 'co the hieu', 'ngam y', 'ham y', 'rut ra', 'ket luan nao', 'y nghia gi', 'thai do', 'cam xuc cua nhan vat', 'dac diem cua nhan vat'], tip: 'Khi suy luận phải bám vào chi tiết trong bài, loại phương án nói quá hoặc thêm thông tin ngoài văn bản.' },
            { id: 'doc-chi-tiet', label: 'Đọc hiểu – Tìm chi tiết', scopes: ['reading', 'qualitative', 'language'], keywords: ['theo bai', 'theo doan', 'chi tiet nao', 'thong tin nao', 'duoc nhac den', 'theo tac gia', 'trong bai viet', 'van ban tren', 'y nao sau day', 'phat bieu nao sau day', 'trong doan van', 'theo bai viet', 'theo noi dung', 'dua vao thong tin', 'theo van ban', 'thong tin nao duoi day', 'nhan dinh sau day', 'dung hay sai'], tip: 'Gạch chân từ khóa trong câu hỏi rồi dò đúng đoạn chứa từ khóa đó, đối chiếu từng phương án với nguyên văn.' },
            { id: 'doc-y-chinh', label: 'Đọc hiểu – Ý chính', scopes: ['reading', 'qualitative', 'language'], keywords: ['y chinh', 'noi dung chinh', 'chu de', 'tieu de', 'muc dich cua tac gia', 'noi dung cua doan', 'doan van tren noi ve', 'de cap toi van de', 'thong diep'], tip: 'Đọc câu đầu/cuối mỗi đoạn để nắm mạch ý, ý chính phải bao quát toàn bài chứ không chỉ một chi tiết.' },
            { id: 'doc-nghia-tu', label: 'Đọc hiểu – Nghĩa của từ', scopes: ['reading', 'qualitative', 'language'], keywords: ['nghia cua tu', 'tu nao', 'cum tu', 'dien vao cho trong', 'tu con thieu', 'hoan thanh cau', 'keo tha cac tu', 'hoan thanh nhan dinh', 'cho trong'], tip: 'Thay từng phương án vào câu gốc và đọc cả câu trước/sau để chọn từ hợp ngữ cảnh nhất.' },
            { id: 'doc-cau-truc', label: 'Đọc hiểu – Cấu trúc đoạn văn', scopes: ['reading', 'qualitative', 'language'], keywords: ['cau truc', 'doan van', 'lien ket giua', 'vai tro cua doan'], tip: 'Xác định chức năng từng đoạn: mở vấn đề, dẫn chứng, phản biện hay kết luận.' },
            // Khoa học TSA: phương pháp xử lí ngữ liệu
            { id: 'khoa-hoc-du-lieu', label: 'Biểu diễn dữ liệu', scopes: ['science'], keywords: ['bang so lieu', 'bieu do', 'do thi', 'so lieu', 'ti le phan tram'], tip: 'Đọc kỹ đơn vị, trục và chú thích của bảng/biểu đồ trước khi tính; kiểm tra lại phép chia tỉ lệ.' },
            { id: 'khoa-hoc-nghien-cuu', label: 'Tóm tắt nghiên cứu', scopes: ['science'], keywords: ['nghien cuu', 'thi nghiem', 'gia thuyet', 'ket luan cua'], tip: 'Tách rõ giả thuyết, cách làm thí nghiệm và kết quả; kết luận chỉ được rút ra từ dữ kiện đã cho.' },
            { id: 'khoa-hoc-quan-diem', label: 'Quan điểm xung đột', scopes: ['science'], keywords: ['quan diem', 'nha khoa hoc', 'tranh luan', 'ung ho', 'phan doi'], tip: 'Lập bảng quan điểm của từng nhà khoa học và bằng chứng họ dùng, rồi mới đối chiếu câu hỏi.' }
        ];

        function assessmentNormalizeText(value) {
            return String(value || '')
                .replace(/<[^>]*>/g, ' ')
                .toLowerCase()
                .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
                .replace(/đ/g, 'd')
                .replace(/\s+/g, ' ');
        }

        function assessmentQuestionText(question) {
            if (!question) return '';
            const parts = [question.content || ''];
            if (Array.isArray(question.options)) parts.push(question.options.join(' '));
            if (Array.isArray(question.propositions)) {
                parts.push(question.propositions.map(p => (p && (p.text || p.content)) || p).join(' '));
            }
            return assessmentNormalizeText(parts.join(' '));
        }

        function classifyQuestionTopic(question, context) {
            const ctx = context || {};
            let scope = String(ctx.subject || ctx.historySubject || ctx.category || '').toLowerCase();
            if (scope === 'language') scope = ctx.type === 'HSA' ? 'qualitative' : 'reading';
            const text = assessmentQuestionText(question);
            if (!text) return null;
            let best = null;
            ASSESSMENT_TOPIC_RULES.forEach(rule => {
                if (scope && !rule.scopes.includes(scope)) return;
                let score = 0;
                rule.keywords.forEach(keyword => {
                    if (text.includes(keyword)) score += keyword.length >= 8 ? 2 : 1;
                });
                if (score > 0) score += rule.priority || 0;
                if (score > 0 && (!best || score > best.score)) best = { ...rule, score };
            });
            return best ? { id: best.id, label: best.label, tip: best.tip } : null;
        }

        function assessmentTopicStatsOfEntry(entry) {
            if (entry && entry.topicStats && typeof entry.topicStats === 'object') return entry.topicStats;
            const questions = (typeof allExamsData !== 'undefined' && entry) ? allExamsData[entry.examId] : null;
            if (!Array.isArray(questions) || !questions.length || !entry.savedAnswers) return null;
            const stats = {};
            questions.forEach(q => {
                const topic = classifyQuestionTopic(q, entry);
                if (!topic) return;
                if (!stats[topic.id]) {
                    stats[topic.id] = {
                        label: topic.label, tip: topic.tip, correct: 0, total: 0,
                        type: entry.historyType, subject: entry.historySubject, subjectLabel: entry.historySubjectLabel
                    };
                }
                stats[topic.id].total++;
                if (assessmentQuestionCorrect(q, entry.savedAnswers)) stats[topic.id].correct++;
            });
            return Object.keys(stats).length ? stats : null;
        }

        function buildLearningAssessment(entries, user) {
            const classified = (entries || []).map(e => e.historyType ? e : classifyHistoryEntry(e));
            const eligible = classified.filter(entry => {
                if (assessmentEntryPercent(entry) === null) return false;
                if (typeof isPendingComboHistoryEntry === 'function' && isPendingComboHistoryEntry(entry, user)) return false;
                return true;
            });
            const pendingCount = classified.length - eligible.length;

            const groupsMap = {};
            eligible.forEach(entry => {
                const key = entry.historyType + '|' + entry.historySubject;
                if (!groupsMap[key]) {
                    groupsMap[key] = {
                        type: entry.historyType,
                        subject: entry.historySubject,
                        label: entry.historySubjectLabel,
                        entries: []
                    };
                }
                groupsMap[key].entries.push(entry);
            });

            const subjects = Object.values(groupsMap).map(group => {
                // Xếp theo thời gian làm bài (id là mốc nộp bài) để vẽ biểu đồ
                // qua từng bài và tính xu hướng.
                const hasTimeIds = group.entries.every(e => e.id !== null && e.id !== undefined && e.id !== '' && Number.isFinite(Number(e.id)));
                const chronological = hasTimeIds
                    ? [...group.entries].sort((a, b) => Number(a.id) - Number(b.id))
                    : [...group.entries].reverse();
                const percents = chronological.map(assessmentEntryPercent);
                const natives = chronological.map(assessmentNativeScore);
                const avgPercent = percents.reduce((sum, p) => sum + p, 0) / percents.length;
                const avgNative = natives.reduce((sum, n) => sum + n.value, 0) / natives.length;
                let trend = null;
                if (percents.length >= 4) {
                    const recent = percents.slice(-3);
                    const before = percents.slice(-6, -3);
                    const recentAvg = recent.reduce((s, p) => s + p, 0) / recent.length;
                    const beforeAvg = before.reduce((s, p) => s + p, 0) / before.length;
                    trend = { delta: recentAvg - beforeAvg, basis: '3 đề gần nhất so với các đề trước' };
                } else if (percents.length >= 2) {
                    trend = { delta: percents[percents.length - 1] - percents[percents.length - 2], basis: 'đề gần nhất so với đề trước' };
                }
                return {
                    ...group,
                    points: chronological.map((entry, index) => {
                        const native = assessmentNativeScore(entry);
                        return {
                            index,
                            id: entry.id,
                            examName: entry.examName || 'Bài thi',
                            date: entry.date || '',
                            percent: assessmentEntryPercent(entry),
                            native: native ? native.value : null,
                            nativeMax: native ? native.max : null,
                            correct: Number(entry.correct) || 0,
                            total: Number(entry.total) || 0
                        };
                    }),
                    count: group.entries.length,
                    avgPercent,
                    avgNative,
                    nativeMax: natives[0].max,
                    nativeUnit: natives[0].unit,
                    latestNative: natives[natives.length - 1].value,
                    latestPercent: percents[percents.length - 1],
                    trend
                };
            }).sort((a, b) => b.avgPercent - a.avgPercent);

            const partTotals = {};
            let partBasedOn = 0;
            eligible.forEach(entry => {
                const stats = assessmentPartStatsOfEntry(entry);
                if (!stats) return;
                partBasedOn++;
                Object.entries(stats).forEach(([part, value]) => {
                    if (!partTotals[part]) partTotals[part] = { part, correct: 0, total: 0 };
                    partTotals[part].correct += Number(value.correct) || 0;
                    partTotals[part].total += Number(value.total) || 0;
                });
            });
            const parts = Object.values(partTotals)
                .filter(p => p.total > 0)
                .map(p => ({ ...p, label: ASSESSMENT_PART_LABELS[p.part] || p.part, percent: (p.correct / p.total) * 100 }))
                .sort((a, b) => b.percent - a.percent);

            // Thống kê chuyên đề: gộp mọi bài đã chấm, giữ ngữ cảnh môn/loại
            // thi xuất hiện nhiều nhất để nút dẫn tới đúng nơi ôn.
            const topicTotals = {};
            let topicBasedOn = 0;
            eligible.forEach(entry => {
                const stats = assessmentTopicStatsOfEntry(entry);
                if (!stats) return;
                topicBasedOn++;
                Object.entries(stats).forEach(([topicId, value]) => {
                    if (!topicTotals[topicId]) {
                        topicTotals[topicId] = {
                            id: topicId, label: value.label, tip: value.tip,
                            correct: 0, total: 0, contexts: {}
                        };
                    }
                    const topic = topicTotals[topicId];
                    topic.correct += Number(value.correct) || 0;
                    topic.total += Number(value.total) || 0;
                    const ctxKey = (value.type || entry.historyType) + '|' + (value.subject || entry.historySubject);
                    if (!topic.contexts[ctxKey]) {
                        topic.contexts[ctxKey] = {
                            type: value.type || entry.historyType,
                            subject: value.subject || entry.historySubject,
                            subjectLabel: value.subjectLabel || entry.historySubjectLabel,
                            total: 0
                        };
                    }
                    topic.contexts[ctxKey].total += Number(value.total) || 0;
                });
            });
            const topics = Object.values(topicTotals)
                .filter(t => t.total > 0)
                .map(t => {
                    const mainContext = Object.values(t.contexts).sort((a, b) => b.total - a.total)[0] || {};
                    return {
                        ...t,
                        percent: (t.correct / t.total) * 100,
                        type: mainContext.type,
                        subject: mainContext.subject,
                        subjectLabel: mainContext.subjectLabel
                    };
                })
                .sort((a, b) => a.percent - b.percent || b.total - a.total);
            // Chỉ kết luận yếu/mạnh khi đã có ít nhất 3 câu thuộc chuyên đề.
            const judgedTopics = topics.filter(t => t.total >= 3);
            const weakestTopic = judgedTopics.length ? judgedTopics[0] : null;
            const strongestTopic = judgedTopics.length
                ? [...judgedTopics].sort((a, b) => b.percent - a.percent || b.total - a.total)[0]
                : null;
            const latestEntry = eligible.length
                ? [...eligible].sort((a, b) => (Number(b.id) || 0) - (Number(a.id) || 0))[0]
                : null;

            return {
                totalEntries: eligible.length,
                pendingCount,
                topics,
                topicBasedOn,
                weakestTopic,
                strongestTopic,
                latestSubjectKey: latestEntry ? latestEntry.historyType + '|' + latestEntry.historySubject : null,
                subjects,
                strongest: subjects.length ? subjects[0] : null,
                weakest: subjects.length ? subjects[subjects.length - 1] : null,
                parts,
                partBasedOn,
                weakestPart: parts.length ? parts[parts.length - 1] : null,
                strongestPart: parts.length ? parts[0] : null
            };
        }

        function assessmentLevel(percent) {
            if (percent >= 80) return { label: 'Tốt', className: 'assess-level-good' };
            if (percent >= 65) return { label: 'Khá', className: 'assess-level-ok' };
            if (percent >= 50) return { label: 'Trung bình', className: 'assess-level-mid' };
            return { label: 'Cần cải thiện', className: 'assess-level-weak' };
        }

        function assessmentFormat(value, digits) {
            return Number(value || 0).toFixed(digits === undefined ? 1 : digits).replace('.', ',').replace(/,0$/, '');
        }

        function goToAssessmentTarget(type, subject) {
            if (type === 'TSA' && ['math', 'science', 'reading'].includes(subject)) {
                switchView('course-tsa-list');
                if (typeof openTsaCourseModule === 'function') {
                    openTsaCourseModule(subject, subject === 'math' ? 'review' : 'review-methods');
                }
                return;
            }
            if (type === 'THPT') {
                switchView('exam-school-list');
                if (typeof filterTHPT === 'function' && ['math', 'physics', 'chemistry', 'biology'].includes(subject)) filterTHPT(subject);
                return;
            }
            if (type === 'HSA') { switchView('exam-hsa-list'); return; }
            switchView('exam-list');
        }

        function assessmentTargetLabel(subject) {
            if (!subject) return 'Vào phòng luyện';
            if (subject.type === 'TSA') return 'Vào Tổng ôn ' + subject.label.replace('Tư duy ', '');
            if (subject.type === 'THPT') return 'Luyện đề ' + subject.label + ' THPT';
            return 'Luyện đề HSA ' + subject.label;
        }

        function assessmentSubjectKey(subject) {
            return subject.type + '|' + subject.subject;
        }

        function renderAssessmentChartHTML(assessment) {
            if (!assessment.subjects.length) return '';
            const selected = assessment.subjects.find(s => assessmentSubjectKey(s) === assessmentChartSubjectKey)
                || assessment.subjects.find(s => assessmentSubjectKey(s) === assessment.latestSubjectKey)
                || assessment.subjects[0];
            const selectedKey = assessmentSubjectKey(selected);
            const chips = assessment.subjects.map(subject => {
                const key = assessmentSubjectKey(subject);
                return `<button type="button" class="assess-chart-chip ${key === selectedKey ? 'active' : ''}" onclick="setAssessmentChartSubject('${key}')" aria-pressed="${key === selectedKey ? 'true' : 'false'}">${escapeHtml(subject.label)} <span>${subject.type} · ${subject.count} bài</span></button>`;
            }).join('');

            const points = selected.points || [];
            // Khung giãn theo số bài: mỗi điểm cách nhau tối thiểu 72px
            // để nhãn điểm/Bài/ngày không chồng nhau khi có nhiều bài;
            // khung cuộn ngang trong .assess-chart-svg-wrap.
            const padL = 52, padR = 24, padT = 26, padB = 46, height = 300;
            const width = Math.max(720, padL + padR + Math.max(0, points.length - 1) * 72);
            const innerW = width - padL - padR, innerH = height - padT - padB;
            const xAt = i => points.length <= 1 ? padL + innerW / 2 : padL + (i / (points.length - 1)) * innerW;
            const yAt = percent => padT + (1 - Math.max(0, Math.min(100, percent)) / 100) * innerH;
            const color = selected.type === 'THPT' ? '#3b82f6' : selected.type === 'HSA' ? '#10b981' : '#ef4444';
            const grid = [0, 25, 50, 75, 100].map(value => `
                <line x1="${padL}" y1="${yAt(value)}" x2="${width - padR}" y2="${yAt(value)}" class="assess-chart-grid"></line>
                <text x="${padL - 10}" y="${yAt(value) + 5}" text-anchor="end" class="assess-chart-axis">${value}%</text>`).join('');
            const linePoints = points.map((point, i) => `${xAt(i).toFixed(1)},${yAt(point.percent).toFixed(1)}`).join(' ');
            const areaPath = points.length > 1
                ? `M ${xAt(0).toFixed(1)} ${yAt(points[0].percent).toFixed(1)} ` +
                  points.slice(1).map((point, i) => `L ${xAt(i + 1).toFixed(1)} ${yAt(point.percent).toFixed(1)}`).join(' ') +
                  ` L ${xAt(points.length - 1).toFixed(1)} ${yAt(0).toFixed(1)} L ${xAt(0).toFixed(1)} ${yAt(0).toFixed(1)} Z`
                : '';
            const selectedIndex = assessmentChartPointIndex !== null && points[assessmentChartPointIndex]
                ? assessmentChartPointIndex : points.length - 1;
            const dots = points.map((point, i) => `
                <g class="assess-chart-dot ${i === selectedIndex ? 'selected' : ''}" onclick="setAssessmentChartPoint('${selectedKey}', ${i})" role="button" aria-label="Bài ${i + 1}">
                    <title>${escapeHtml(point.examName)} — ${escapeHtml(point.date)} — ${assessmentFormat(point.native, selected.type === 'THPT' ? 2 : 1)}/${point.nativeMax} điểm</title>
                    <circle cx="${xAt(i).toFixed(1)}" cy="${yAt(point.percent).toFixed(1)}" r="${i === selectedIndex ? 10 : 7.5}" fill="${color}"></circle>
                    <text x="${xAt(i).toFixed(1)}" y="${(yAt(point.percent) - 16).toFixed(1)}" text-anchor="middle" class="assess-chart-value">${assessmentFormat(point.native, selected.type === 'THPT' ? 2 : 1)}</text>
                    <text x="${xAt(i).toFixed(1)}" y="${height - 22}" text-anchor="middle" class="assess-chart-axis">Bài ${i + 1}</text>
                    <text x="${xAt(i).toFixed(1)}" y="${height - 5}" text-anchor="middle" class="assess-chart-axis assess-chart-date">${escapeHtml(String(point.date || '').split(' ')[0])}</text>
                </g>`).join('');
            const current = points[selectedIndex];
            const first = points[0], last = points[points.length - 1];
            const changeText = points.length > 1
                ? (last.percent - first.percent >= 3
                    ? `Từ bài đầu đến bài gần nhất, em tăng ${assessmentFormat(last.percent - first.percent)}% — đang tiến bộ rõ.`
                    : last.percent - first.percent <= -3
                        ? `Từ bài đầu đến bài gần nhất, em giảm ${assessmentFormat(first.percent - last.percent)}% — cần xem lại chuyên đề yếu bên dưới và luyện chậm lại cho chắc.`
                        : 'Điểm các bài đang giữ ổn định, chưa bứt phá. Luyện đúng chuyên đề yếu bên dưới sẽ giúp điểm nhích lên.')
                : 'Em mới có 1 bài ở môn này, làm thêm bài nữa để thấy đường tiến bộ.';
            return `
            <div class="assess-chart assess-type-${selected.type.toLowerCase()}">
                <div class="assess-chart-head">
                    <div>
                        <h3>Biểu đồ điểm qua từng bài làm</h3>
                        <p>Chọn môn để xem. Bấm vào từng điểm trên biểu đồ để xem tên đề, ngày làm và điểm của bài đó.${points.length > 10 ? ' Biểu đồ dài, kéo ngang để xem các bài cũ hơn.' : ''}</p>
                    </div>
                </div>
                <div class="assess-chart-chips">${chips}</div>
                <div class="assess-chart-svg-wrap">
                    <svg class="assess-chart-svg" style="width:${width}px;min-width:${width}px" viewBox="0 0 ${width} ${height}" role="img" aria-label="Biểu đồ điểm ${escapeHtml(selected.label)} qua ${points.length} bài">
                        ${grid}
                        ${areaPath ? `<path d="${areaPath}" fill="${color}" opacity="0.16"></path>` : ''}
                        ${points.length > 1 ? `<polyline points="${linePoints}" fill="none" stroke="${color}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"></polyline>` : ''}
                        ${dots}
                    </svg>
                </div>
                ${current ? `<div class="assess-chart-detail">
                    <strong>Bài ${selectedIndex + 1}: ${escapeHtml(current.examName)}</strong>
                    <span>${escapeHtml(current.date)} · Điểm <strong>${assessmentFormat(current.native, selected.type === 'THPT' ? 2 : 1)}/${current.nativeMax}</strong> · Đúng ${current.correct}/${current.total} câu (${assessmentFormat(current.percent)}%)</span>
                </div>` : ''}
                <p class="assess-chart-change">${changeText}</p>
            </div>`;
        }

        function renderAssessmentTopicsHTML(assessment) {
            if (!assessment.topics || !assessment.topics.length) {
                return `
                <div class="assess-topics">
                    <h3>Nhận xét theo chuyên đề</h3>
                    <p class="assess-parts-note">Chưa đủ dữ liệu từng câu để chỉ ra chuyên đề yếu/mạnh. Em làm thêm đề, phần này sẽ nêu cụ thể kiểu "yếu Hàm số", "yếu Este – Lipid", "yếu Vật lí nhiệt" kèm tỉ lệ đúng từng chuyên đề.</p>
                </div>`;
            }
            const shown = assessment.topics.filter(t => t.total >= 2).slice(0, 6);
            const rows = (shown.length ? shown : assessment.topics.slice(0, 6)).map(topic => {
                const level = assessmentLevel(topic.percent);
                return `
                <div class="assess-topic-row">
                    <div class="assess-topic-main">
                        <span class="assess-topic-name">${escapeHtml(topic.label)}</span>
                        <span class="assess-topic-context">${escapeHtml(topic.subjectLabel || '')}${topic.type ? ' · ' + topic.type : ''}</span>
                    </div>
                    <span class="assess-part-bar assess-topic-bar"><span class="${topic.percent < 50 ? 'assess-topic-fill-weak' : topic.percent < 65 ? 'assess-topic-fill-mid' : 'assess-topic-fill-good'}" style="width:${Math.max(2, Math.min(100, topic.percent))}%"></span></span>
                    <span class="assess-part-value">${topic.correct}/${topic.total} câu · ${assessmentFormat(topic.percent)}%</span>
                    <span class="assess-level ${level.className}">${level.label}</span>
                </div>`;
            }).join('');
            const note = assessment.weakestTopic
                ? `Tính từ ${assessment.topicBasedOn} bài có dữ liệu từng câu. Chỉ kết luận yếu/mạnh ở chuyên đề đã gặp ít nhất 3 câu.`
                : `Tính từ ${assessment.topicBasedOn} bài có dữ liệu từng câu. Chưa chuyên đề nào đủ 3 câu nên đây là đánh giá sơ bộ, em làm thêm đề để nhận xét chắc chắn hơn.`;
            return `
            <div class="assess-topics">
                <h3>Nhận xét theo chuyên đề</h3>
                <p class="assess-parts-note">${note}</p>
                ${rows}
            </div>`;
        }

        function renderLearningAssessmentHTML(assessment) {
            if (!assessment || assessment.totalEntries === 0) {
                return `
                <section class="assess-panel" aria-label="Đánh giá lực học">
                    <div class="assess-head">
                        <span class="assess-head-icon"><i class="fa-solid fa-chart-line"></i></span>
                        <div>
                            <h2>Đánh giá lực học</h2>
                            <p>${assessment && assessment.pendingCount > 0
                                ? 'Bài ghép đề của em đang được chấm. Sau 15 phút, khi có điểm, phần đánh giá sẽ hiện ở đây.'
                                : 'Em làm xong một đề, phần này sẽ chỉ rõ môn nào đang mạnh, môn nào cần cải thiện và nên luyện phần nào tiếp theo.'}</p>
                        </div>
                    </div>
                    <div class="assess-empty-actions">
                        <button type="button" class="assess-action-btn" onclick="switchView('exam-school-list')"><i class="fa-solid fa-school"></i> Luyện đề THPT</button>
                        <button type="button" class="assess-action-btn assess-action-btn-tsa" onclick="switchView('exam-list')"><i class="fa-solid fa-brain"></i> Luyện đề TSA</button>
                        <button type="button" class="assess-action-btn assess-action-btn-hsa" onclick="switchView('exam-hsa-list')"><i class="fa-solid fa-chart-line"></i> Luyện đề HSA</button>
                    </div>
                </section>`;
            }

            const subjectBars = assessment.subjects.map(subject => {
                const level = assessmentLevel(subject.avgPercent);
                const trendHTML = subject.trend
                    ? (subject.trend.delta >= 3
                        ? `<span class="assess-trend assess-trend-up"><i class="fa-solid fa-arrow-trend-up"></i> Đang tiến bộ (+${assessmentFormat(subject.trend.delta)}%)</span>`
                        : subject.trend.delta <= -3
                            ? `<span class="assess-trend assess-trend-down"><i class="fa-solid fa-arrow-trend-down"></i> Đang giảm (${assessmentFormat(subject.trend.delta)}%)</span>`
                            : `<span class="assess-trend assess-trend-flat"><i class="fa-solid fa-minus"></i> Ổn định</span>`)
                    : '<span class="assess-trend assess-trend-flat">Chưa đủ đề để xem xu hướng</span>';
                return `
                <div class="assess-subject assess-type-${subject.type.toLowerCase()}">
                    <div class="assess-subject-top">
                        <div>
                            <span class="assess-subject-name">${escapeHtml(subject.label)}</span>
                            <span class="assess-subject-type">${subject.type}</span>
                        </div>
                        <span class="assess-level ${level.className}">${level.label}</span>
                    </div>
                    <div class="assess-bar" role="img" aria-label="${escapeHtml(subject.label)} đạt ${assessmentFormat(subject.avgPercent)} phần trăm">
                        <span style="width:${Math.max(2, Math.min(100, subject.avgPercent))}%"></span>
                    </div>
                    <div class="assess-subject-meta">
                        <span>Trung bình <strong>${assessmentFormat(subject.avgNative, subject.type === 'THPT' ? 2 : 1)}/${subject.nativeMax}</strong></span>
                        <span>Gần nhất <strong>${assessmentFormat(subject.latestNative, subject.type === 'THPT' ? 2 : 1)}/${subject.nativeMax}</strong></span>
                        <span>${subject.count} đề</span>
                        ${trendHTML}
                    </div>
                </div>`;
            }).join('');

            const partBars = assessment.parts.length ? `
                <div class="assess-parts">
                    <h3>Tỉ lệ đúng theo phần câu hỏi</h3>
                    <p class="assess-parts-note">Tính từ ${assessment.partBasedOn} bài có dữ liệu từng câu.</p>
                    ${assessment.parts.map(part => `
                    <div class="assess-part-row">
                        <span class="assess-part-label">${escapeHtml(part.label)}</span>
                        <span class="assess-part-bar"><span style="width:${Math.max(2, Math.min(100, part.percent))}%"></span></span>
                        <span class="assess-part-value">${part.correct}/${part.total} · ${assessmentFormat(part.percent)}%</span>
                    </div>`).join('')}
                </div>` : '';

            const weakest = assessment.weakest;
            const strongest = assessment.strongest;
            const suggestions = [];
            if (assessment.weakestTopic) {
                const topic = assessment.weakestTopic;
                suggestions.push(`
                    <div class="assess-suggestion assess-suggestion-weak">
                        <span class="assess-suggestion-icon"><i class="fa-solid fa-crosshairs"></i></span>
                        <div class="assess-suggestion-body">
                            <strong>Bạn đang yếu phần ${escapeHtml(topic.label)}${topic.subjectLabel ? ' (' + escapeHtml(topic.subjectLabel) + (topic.type ? ' ' + topic.type : '') + ')' : ''}</strong>
                            <p>Đúng ${topic.correct}/${topic.total} câu, đạt ${assessmentFormat(topic.percent)}%. ${escapeHtml(topic.tip || 'Ôn lại chuyên đề này rồi luyện đề có nhiều câu thuộc chuyên đề.')}</p>
                            ${topic.type && topic.subject ? `<button type="button" class="assess-action-btn" onclick="goToAssessmentTarget('${topic.type}', '${topic.subject}')">Ôn ngay: ${escapeHtml(assessmentTargetLabel({ type: topic.type, subject: topic.subject, label: topic.subjectLabel || topic.label }))} <i class="fa-solid fa-arrow-right"></i></button>` : ''}
                        </div>
                    </div>`);
            }
            if (assessment.strongestTopic && (!assessment.weakestTopic || assessment.strongestTopic.id !== assessment.weakestTopic.id) && assessment.strongestTopic.percent >= 65) {
                const topic = assessment.strongestTopic;
                suggestions.push(`
                    <div class="assess-suggestion assess-suggestion-strong">
                        <span class="assess-suggestion-icon"><i class="fa-solid fa-medal"></i></span>
                        <div class="assess-suggestion-body">
                            <strong>Chuyên đề mạnh: ${escapeHtml(topic.label)}</strong>
                            <p>Đúng ${topic.correct}/${topic.total} câu, đạt ${assessmentFormat(topic.percent)}%. Em giữ nhịp phần này, dành thời gian nhiều hơn cho chuyên đề yếu ở trên.</p>
                        </div>
                    </div>`);
            }
            if (weakest) {
                const weakAdvice = weakest.avgPercent < 50
                    ? 'Em nên học lại phần Tổng ôn/kiến thức nền của môn này trước, rồi mới luyện đề tính giờ.'
                    : weakest.avgPercent < 65
                        ? 'Em nên luyện theo từng chuyên đề của môn này, làm xong xem kỹ đáp án chi tiết ở câu sai.'
                        : 'Môn này đã khá ổn, em luyện thêm đề tính giờ để giữ phong độ và nâng điểm số.';
                suggestions.push(`
                    <div class="assess-suggestion assess-suggestion-weak">
                        <span class="assess-suggestion-icon"><i class="fa-solid fa-triangle-exclamation"></i></span>
                        <div class="assess-suggestion-body">
                            <strong>Cần cải thiện nhất: ${escapeHtml(weakest.label)} (${weakest.type})</strong>
                            <p>Điểm trung bình ${assessmentFormat(weakest.avgNative, weakest.type === 'THPT' ? 2 : 1)}/${weakest.nativeMax} qua ${weakest.count} đề. ${weakAdvice}</p>
                            <button type="button" class="assess-action-btn" onclick="goToAssessmentTarget('${weakest.type}', '${weakest.subject}')">${escapeHtml(assessmentTargetLabel(weakest))} <i class="fa-solid fa-arrow-right"></i></button>
                        </div>
                    </div>`);
            }
            if (assessment.weakestPart && assessment.parts.length > 1) {
                const part = assessment.weakestPart;
                suggestions.push(`
                    <div class="assess-suggestion assess-suggestion-part">
                        <span class="assess-suggestion-icon"><i class="fa-solid fa-bullseye"></i></span>
                        <div class="assess-suggestion-body">
                            <strong>Phần câu hỏi yếu nhất: ${escapeHtml(part.label)} (${assessmentFormat(part.percent)}% đúng)</strong>
                            <p>${escapeHtml(ASSESSMENT_PART_TIPS[part.part] || 'Luyện thêm dạng câu này và xem kỹ đáp án chi tiết sau mỗi đề.')}</p>
                        </div>
                    </div>`);
            }
            if (strongest && assessment.subjects.length > 1) {
                suggestions.push(`
                    <div class="assess-suggestion assess-suggestion-strong">
                        <span class="assess-suggestion-icon"><i class="fa-solid fa-trophy"></i></span>
                        <div class="assess-suggestion-body">
                            <strong>Điểm mạnh: ${escapeHtml(strongest.label)} (${strongest.type})</strong>
                            <p>Trung bình ${assessmentFormat(strongest.avgNative, strongest.type === 'THPT' ? 2 : 1)}/${strongest.nativeMax} qua ${strongest.count} đề. Em giữ nhịp luyện môn này, dành thêm thời gian cho môn yếu hơn ở trên.</p>
                        </div>
                    </div>`);
            }

            const basisNote = assessment.totalEntries < 3
                ? `Đánh giá sơ bộ dựa trên ${assessment.totalEntries} bài đã chấm. Em làm thêm đề, nhất là mỗi môn vài đề, để đánh giá chính xác hơn.`
                : `Dựa trên ${assessment.totalEntries} bài đã chấm${assessment.pendingCount > 0 ? ' (bài đang chờ chấm chưa tính vào)' : ''}.`;

            return `
            <section class="assess-panel" aria-label="Đánh giá lực học">
                <div class="assess-head">
                    <span class="assess-head-icon"><i class="fa-solid fa-chart-line"></i></span>
                    <div>
                        <h2>Đánh giá lực học</h2>
                        <p>${basisNote}</p>
                    </div>
                </div>
                ${renderAssessmentChartHTML(assessment)}
                ${renderAssessmentTopicsHTML(assessment)}
                <div class="assess-subjects">${subjectBars}</div>
                ${partBars}
                <div class="assess-suggestions">${suggestions.join('')}</div>
            </section>`;
        }

        function renderExamHistory() {
            const container = document.getElementById('exam-history-container');
            if (!container) return;

            if (currentUser) {
                rehydrateExamHistoryFromLocal();
                // Tự tải bản Firebase khi mở khu lịch sử; nếu có bài mới
                // hơn bản trong phiên, hàm này gộp và vẽ lại danh sách.
                refreshExamHistoryFromFirebase(false);
            }
            const entries = ((currentUser && currentUser.examHistory) || []).map(classifyHistoryEntry);
            // Bài mới nhất thuộc loại nào thì mở đúng loại đó, kể cả khi
            // lần xem trước đang lọc loại khác hoặc vừa đổi tài khoản.
            const newestId = entries.length ? String(entries[0].id || '') : null;
            const sessionEmail = typeof currentSessionEmail !== 'undefined' ? currentSessionEmail : null;
            if (!historyFilterType || newestId !== historyLastSeenEntryId || sessionEmail !== historyLastSeenEmail) {
                historyFilterType = entries.length ? entries[0].historyType : 'THPT';
                historyFilterSubject = 'all';
                historyLastSeenEntryId = newestId;
                historyLastSeenEmail = sessionEmail;
            }
            if (!['THPT', 'HSA', 'TSA'].includes(historyFilterType)) historyFilterType = 'THPT';

            const typeCounts = { THPT: 0, HSA: 0, TSA: 0 };
            entries.forEach(entry => { typeCounts[entry.historyType] = (typeCounts[entry.historyType] || 0) + 1; });
            const entriesInType = entries.filter(entry => entry.historyType === historyFilterType);

            let subjectOptions = [...HISTORY_SUBJECT_OPTIONS[historyFilterType]];
            entriesInType.forEach(entry => {
                if (!subjectOptions.some(option => option.id === entry.historySubject)) {
                    subjectOptions.push({ id: entry.historySubject, label: entry.historySubjectLabel });
                }
            });
            if (!subjectOptions.some(option => option.id === historyFilterSubject)) historyFilterSubject = 'all';
            const filtered = historyFilterSubject === 'all'
                ? entriesInType
                : entriesInType.filter(entry => entry.historySubject === historyFilterSubject);
            const activeSubject = subjectOptions.find(option => option.id === historyFilterSubject);

            const typeCards = HISTORY_TYPE_OPTIONS.map(option => `
                <button type="button" onclick="setHistoryType('${option.type}')" class="history-type-card history-type-${option.type.toLowerCase()} ${historyFilterType === option.type ? 'active' : ''}" aria-pressed="${historyFilterType === option.type ? 'true' : 'false'}">
                    <span class="flex items-start justify-between gap-3">
                        <span class="history-type-icon"><i class="fa-solid ${option.icon}"></i></span>
                        <span class="text-right">
                            <span class="block text-2xl font-black leading-none">${typeCounts[option.type] || 0}</span>
                            <span class="block text-[11px] font-bold opacity-80 mt-1">bài đã làm</span>
                        </span>
                    </span>
                    <span class="block text-xl font-black mt-4">${option.label}</span>
                    <span class="block text-xs font-semibold opacity-85 mt-1">${option.desc}</span>
                </button>
            `).join('');

            const subjectChips = subjectOptions.map(option => {
                const count = option.id === 'all'
                    ? entriesInType.length
                    : entriesInType.filter(entry => entry.historySubject === option.id).length;
                return `
                    <button type="button" onclick="setHistorySubject('${option.id}')" class="history-subject-chip ${historyFilterSubject === option.id ? 'active' : ''}" aria-pressed="${historyFilterSubject === option.id ? 'true' : 'false'}">
                        ${option.label}<span class="history-subject-count">${count}</span>
                    </button>
                `;
            }).join('');

            let listHTML = '';
            if (filtered.length === 0) {
                listHTML = `
                    <div class="history-empty">
                        <i class="fa-solid fa-clock-rotate-left text-4xl mb-3 opacity-60"></i>
                        <p class="font-extrabold text-base">Chưa có bài ${historyFilterType}${historyFilterSubject !== 'all' && activeSubject ? ' · ' + escapeHtml(activeSubject.label) : ''} nào.</p>
                        <p class="text-sm mt-1">Khi bạn hoàn thành một bài thuộc mục này, lịch sử sẽ hiện ở đây.</p>
                    </div>`;
            } else {
                listHTML = '<div class="history-list">' + filtered.map(hist => {
                    const total = Math.max(0, Math.round(Number(hist.total) || 0));
                    const correct = Math.min(total, Math.max(0, Math.round(Number(hist.correct) || 0)));
                    const accuracy = total > 0 ? ((correct / total) * 100).toFixed(1).replace(/\.0$/, '') : '0';
                    const progressPercent = total > 0 ? Math.max(0, Math.min(100, (correct / total) * 100)) : 0;
                    const comboPending = typeof isPendingComboHistoryEntry === 'function' && isPendingComboHistoryEntry(hist, currentUser);
                    const scoreThemeClass = 'history-score-' + String(hist.historyType || 'thpt').toLowerCase();
                    const scoreDisplay = comboPending
                        ? `<span class="history-score ${scoreThemeClass}">Đang chấm</span>`
                        : hist.historyType === 'THPT'
                        ? `<span class="history-score ${scoreThemeClass}">${Number(hist.score || 0).toFixed(2)}</span><span class="history-score-unit">/ 10 điểm</span>`
                        : hist.historyType === 'TSA' && Number(hist.scoreScale) > 0
                        ? `<span class="history-score ${scoreThemeClass}">${Number(hist.score || 0).toFixed(1).replace('.', ',')}</span><span class="history-score-unit">/ ${hist.scoreScale} điểm</span>`
                        : `<span class="history-score ${scoreThemeClass}">${correct}/${total}</span><span class="history-score-unit">câu</span>`;
                    return `
                        <div class="history-row">
                            <span class="history-row-badge history-badge-${hist.historyType.toLowerCase()}">${escapeHtml(hist.historySubjectLabel)}</span>
                            <div class="flex-1 min-w-0">
                                <div class="history-row-title">${escapeHtml(hist.examName || 'Bài thi')}</div>
                                <div class="history-row-meta">
                                    ${hist.date ? `<span><i class="fa-regular fa-calendar mr-1"></i>${escapeHtml(hist.date)}</span>` : ''}
                                    ${hist.timeSpent ? `<span><i class="fa-regular fa-clock mr-1"></i>${escapeHtml(hist.timeSpent)}</span>` : ''}
                                    ${comboPending ? '<span><i class="fa-solid fa-hourglass-half mr-1"></i>Đang chấm điểm, tra cứu sau 15 phút</span>' : `<span><i class="fa-solid fa-bullseye mr-1"></i>Độ chính xác ${accuracy}%</span>`}
                                </div>
                                ${comboPending ? '' : `<div class="history-progress" role="img" aria-label="Đúng ${correct} trên ${total} câu"><span class="history-progress-fill history-progress-${hist.historyType.toLowerCase()}" style="width:${progressPercent}%"></span></div>`}
                            </div>
                            <div class="history-row-actions flex items-center gap-4 shrink-0">
                                <div class="text-right">
                                    <div>${scoreDisplay}</div>
                                    <div class="history-correct">${comboPending ? 'Chưa có điểm' : correct + '/' + total + ' câu đúng'}</div>
                                </div>
                                ${comboPending ? '' : `<button type="button" onclick="openReviewFromHistory(${hist.id})" class="px-3.5 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold rounded-lg text-xs transition-colors whitespace-nowrap">
                                    Xem đáp án
                                </button>`}
                            </div>
                        </div>
                    `;
                }).join('') + '</div>';
            }

            const assessment = buildLearningAssessment(entries, currentUser);
            const mainTabs = `
                <div class="history-main-tabs" role="tablist" aria-label="Đánh giá lực học và lịch sử làm bài">
                    <button type="button" role="tab" aria-selected="${historyMainTab === 'assessment' ? 'true' : 'false'}"
                        class="history-main-tab history-main-tab-assess ${historyMainTab === 'assessment' ? 'active' : ''}"
                        onclick="setHistoryMainTab('assessment')">
                        <i class="fa-solid fa-chart-line"></i>
                        <span>Đánh giá lực học</span>
                        <small>Biểu đồ từng bài · chuyên đề yếu/mạnh</small>
                    </button>
                    <button type="button" role="tab" aria-selected="${historyMainTab === 'history' ? 'true' : 'false'}"
                        class="history-main-tab history-main-tab-list ${historyMainTab === 'history' ? 'active' : ''}"
                        onclick="setHistoryMainTab('history')">
                        <i class="fa-solid fa-clock-rotate-left"></i>
                        <span>Lịch sử làm bài</span>
                        <small>${entries.length} bài đã làm · xem lại đáp án</small>
                    </button>
                </div>`;
            container.innerHTML = mainTabs + (historyMainTab === 'assessment'
                ? renderLearningAssessmentHTML(assessment)
                : `
                <div class="history-type-grid">${typeCards}</div>
                <div class="history-panel">
                    <div class="flex flex-wrap items-end justify-between gap-3 mb-4">
                        <div>
                            <h2 class="text-lg font-extrabold text-navy">Bài đã làm · ${historyFilterType}</h2>
                            <p class="text-sm text-gray-500 mt-0.5">Đang xem: ${activeSubject ? escapeHtml(activeSubject.label) : 'Tất cả'} · ${filtered.length} bài</p>
                        </div>
                        <span class="text-xs font-bold text-gray-500">${currentUser && currentUser.sbd ? 'Số báo danh <span class="vlcm-sbd-badge">' + escapeHtml(currentUser.sbd) + '</span> · ' : ''}Mới nhất ở trên</span>
                    </div>
                    <div class="history-subject-row">${subjectChips}</div>
                    ${listHTML}
                </div>
            `);
            const chartWrap = container.querySelector('.assess-chart-svg-wrap');
            if (chartWrap) chartWrap.scrollLeft = chartWrap.scrollWidth;
        }

