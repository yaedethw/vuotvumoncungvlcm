// ============================================================
// PHÂN TÍCH ĐIỂM YẾU + THỬ THÁCH GIỚI HẠN CỦA BẢN THÂN / BẢNG XẾP HẠNG TUẦN
// - Điểm yếu: tái dùng buildLearningAssessment() của js/history.js
//   (lịch sử làm bài + thống kê chuyên đề suy từ từ khóa nội dung câu hỏi,
//   vì ngân hàng câu hỏi chưa gắn thẻ chương). Không bịa số liệu:
//   chuyên đề chỉ kết luận khi có >= 3 câu đã làm thuộc chuyên đề đó.
// - Thử thách giới hạn của bản thân: 5 câu Toán siêu khó/ngày (câu trắc
//   nghiệm có lời giải ở 8 câu cuối đề Toán TSA/HSA — phần vận dụng cao,
//   mỗi câu một đề khác nhau), làm trong 10 phút đếm ngược, hết giờ tự nộp.
//   Chọn cố định theo tuần ISO (giờ Việt Nam) nên mọi học sinh cùng bộ câu.
//   Điểm tuần lưu ở publicScores/<khóa email>/dailyChallenge (node sẵn có,
//   Rules hiện tại cho phép) — chỉ tính lần làm đầu tiên mỗi ngày.
// ============================================================
(function () {
    'use strict';

    var LS_DAILY_PREFIX = 'vlcm_daily_done_';

    function esc(s) {
        return typeof escapeHtml === 'function' ? escapeHtml(s == null ? '' : String(s))
            : String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
                return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
            });
    }
    function user() { return (typeof currentUser !== 'undefined' && currentUser) ? currentUser : null; }
    function email() { return (typeof currentSessionEmail !== 'undefined' && currentSessionEmail) || (user() && user().email) || ''; }
    function typeset(el) {
        if (window.MathJax && typeof MathJax.typesetPromise === 'function') {
            MathJax.typesetPromise(el ? [el] : undefined).catch(function () {});
        }
    }

    // ---------- ngày / tuần theo giờ Việt Nam ----------
    function vnNow() {
        // Lấy ngày giờ hiện tại ở Asia/Bangkok bất kể máy học sinh đặt múi giờ nào.
        try {
            var parts = new Intl.DateTimeFormat('en-CA', {
                timeZone: 'Asia/Bangkok', year: 'numeric', month: '2-digit', day: '2-digit',
                hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
            }).formatToParts(new Date());
            var m = {};
            parts.forEach(function (p) { m[p.type] = p.value; });
            return new Date(+m.year, +m.month - 1, +m.day, +m.hour % 24, +m.minute, +m.second);
        } catch (e) { return new Date(); }
    }
    function dateStr(d) {
        return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    }
    // Tuần ISO: thứ Hai là đầu tuần. Trả {weekId:'2026-W52', monday:Date, dayIndex:0..6}
    function isoWeekInfo(d) {
        var date = new Date(d.getFullYear(), d.getMonth(), d.getDate());
        var dayIndex = (date.getDay() + 6) % 7; // 0 = thứ Hai
        var monday = new Date(date); monday.setDate(date.getDate() - dayIndex);
        var thursday = new Date(monday); thursday.setDate(monday.getDate() + 3);
        var yearStart = new Date(thursday.getFullYear(), 0, 1);
        var week = Math.ceil((((thursday - yearStart) / 86400000) + 1) / 7);
        return {
            weekId: thursday.getFullYear() + '-W' + String(week).padStart(2, '0'),
            monday: monday, dayIndex: dayIndex, today: dateStr(date)
        };
    }

    // ---------- chọn câu cố định theo tuần ----------
    function hashSeed(str) {
        var h = 2166136261;
        for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
        return h >>> 0;
    }
    function seededShuffle(arr, seedStr) {
        var a = arr.slice();
        var s = hashSeed(seedStr) || 1;
        function rnd() { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return (s >>> 0) / 4294967296; }
        for (var i = a.length - 1; i > 0; i--) {
            var j = Math.floor(rnd() * (i + 1));
            var t = a[i]; a[i] = a[j]; a[j] = t;
        }
        return a;
    }
    // Ngân hàng câu Toán siêu khó: ngân hàng chưa gắn mức độ khó, nên lấy
    // câu trắc nghiệm 4 phương án CÓ lời giải nằm ở 8 câu cuối mỗi đề Toán
    // TSA/HSA (phần vận dụng cao của đề). THPT Toán chưa có lời giải nên
    // không đưa vào, để chấm xong luôn xem được lời giải như cũ.
    var HARD_TAIL = 8;
    function dailyQuestionPool() {
        var metaById = {};
        (typeof examsMeta !== 'undefined' ? examsMeta : []).forEach(function (e) { metaById[e.id] = e; });
        var pool = [];
        Object.keys(window.allExamsData || {}).sort().forEach(function (examId) {
            var meta = metaById[examId];
            if (!meta || meta.hideFromList) return;
            if (!((meta.type === 'TSA' || meta.type === 'HSA') && meta.category === 'math')) return;
            var questions = window.allExamsData[examId] || [];
            questions.forEach(function (q, qi) {
                if (qi < questions.length - HARD_TAIL) return; // chỉ 8 câu cuối đề
                if (q && q.type === 'multiple_choice' && Array.isArray(q.options) && q.options.length === 4 &&
                    q.options.every(function (o) { return String(o || '').trim(); }) &&
                    ['A', 'B', 'C', 'D'].includes(q.correctAnswer) &&
                    String(q.content || '').length >= 10 &&
                    String(q.explanation || '').trim().length >= 10) {
                    pool.push({ examId: examId, examTitle: meta.title, examType: meta.type, question: q, position: qi + 1, total: questions.length });
                }
            });
        });
        pool.sort(function (a, b) {
            return (a.examId + '|' + a.position).localeCompare(b.examId + '|' + b.position);
        });
        return pool;
    }
    // 5 câu từ 5 đề khác nhau: xáo cố định danh sách đề theo tuần, mỗi ngày
    // lấy 5 đề liên tiếp; trong mỗi đề xáo cố định các câu cuối rồi lấy theo
    // thứ tự ngày nên đề lặp lại trong tuần cũng ra câu khác.
    function pickDailyQuestions(pool, weekInfo) {
        if (!pool.length) return [];
        var byExam = {};
        pool.forEach(function (item) { (byExam[item.examId] = byExam[item.examId] || []).push(item); });
        var examIds = seededShuffle(Object.keys(byExam).sort(), 'vlcm-limit-exams-' + weekInfo.weekId);
        var picked = [];
        for (var i = 0; i < Math.min(5, examIds.length); i++) {
            var examId = examIds[(weekInfo.dayIndex * 5 + i) % examIds.length];
            var candidates = seededShuffle(byExam[examId], 'vlcm-limit-q-' + weekInfo.weekId + '-' + examId);
            picked.push(candidates[weekInfo.dayIndex % candidates.length]);
        }
        return picked;
    }

    // ---------- streak (cùng logic nộp bài trong js/exam.js) ----------
    function markStudyDayToday() {
        var u = user(); if (!u) return;
        var now = vnNow();
        var today = dateStr(now);
        if (u.lastExamDate === today) return;
        var yesterday = new Date(now); yesterday.setDate(now.getDate() - 1);
        u.streak = u.lastExamDate === dateStr(yesterday) ? (u.streak || 0) + 1 : 1;
        u.lastExamDate = today;
        if (typeof showToast === 'function') showToast('🔥 Tuyệt vời! Bạn đã đạt chuỗi ' + u.streak + ' ngày!');
        if (typeof vlcmStreakMilestone === 'function') vlcmStreakMilestone(u.streak);
        if (typeof renderStreakUI === 'function') renderStreakUI();
        try {
            var users = JSON.parse(localStorage.getItem('yaecute_users') || '{}') || {};
            if (email()) {
                users[email()] = Object.assign({}, users[email()] || {}, u);
                localStorage.setItem('yaecute_users', JSON.stringify(users));
            }
        } catch (e) {}
        patchPublicScore({ streak: u.streak, lastExamDate: u.lastExamDate }, true);
    }

    // ---------- Firebase: publicScores ----------
    function safeKey() {
        return typeof vlcmSafeKey === 'function' ? vlcmSafeKey(email()) : email().replace(/[.#$[\]]/g, '_');
    }
    function patchPublicScore(fields, isUserNode) {
        if (!email() || typeof FIREBASE_DB_URL === 'undefined' || FIREBASE_DB_URL.includes('DAN_LINK')) return Promise.resolve(false);
        var url = isUserNode
            ? FIREBASE_DB_URL + '/users/' + encodeURIComponent(safeKey()) + '.json'
            : FIREBASE_DB_URL + '/publicScores/' + encodeURIComponent(safeKey()) + '.json';
        return fetch(url, {
            method: 'PATCH', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(fields)
        }).then(function (r) { return r.ok; }).catch(function () { return false; });
    }
    function fetchPublicScores() {
        if (typeof FIREBASE_DB_URL === 'undefined' || FIREBASE_DB_URL.includes('DAN_LINK')) return Promise.resolve({});
        return fetch(FIREBASE_DB_URL + '/publicScores.json')
            .then(function (r) { return r.ok ? r.json() : {}; })
            .then(function (d) { return d || {}; })
            .catch(function () { return {}; });
    }
    // Xếp hạng tuần: điểm cao trước, hòa thì tổng thời gian ít hơn đứng trước.
    function rankWeekly(data, weekId) {
        return Object.keys(data || {}).map(function (key) {
            var rec = data[key] && data[key].dailyChallenge;
            if (!rec || rec.weekId !== weekId) return null;
            return {
                key: key, name: (data[key].name || 'Học viên VLCM'),
                score: Number(rec.score) || 0, timeSec: Number(rec.timeSec) || 0,
                days: rec.days ? Object.keys(rec.days).length : 0
            };
        }).filter(Boolean).sort(function (a, b) {
            return b.score - a.score || a.timeSec - b.timeSec || a.name.localeCompare(b.name);
        });
    }

    function localDailyRecord(today) {
        try { return JSON.parse(localStorage.getItem(LS_DAILY_PREFIX + safeKey() + '_' + today) || 'null'); }
        catch (e) { return null; }
    }
    function saveLocalDailyRecord(today, rec) {
        try { localStorage.setItem(LS_DAILY_PREFIX + safeKey() + '_' + today, JSON.stringify(rec)); } catch (e) {}
    }

    // ============================================================
    // 1) PHÂN TÍCH ĐIỂM YẾU
    // ============================================================
    var TOPIC_LESSON_HINTS = [
        // [từ khóa trong tên bài Tổng ôn, môn subgroup] theo chuyên đề yếu
        { topic: 'este-lipid', subject: 'chemistry', lesson: 'Ester - Lipid' },
        { topic: 'carbohydrate', subject: 'chemistry', lesson: 'Carbohydrate' },
        { topic: 'hop-chat-nitrogen', subject: 'chemistry', lesson: 'Hợp chất chứa nitrogen' },
        { topic: 'polymer', subject: 'chemistry', lesson: 'Polymer' },
        { topic: 'pin-dien-phan', subject: 'chemistry', lesson: 'Pin điện và điện phân' },
        { topic: 'kim-loai', subject: 'chemistry', lesson: 'Đại cương về kim loại' },
        { topic: 'can-bang-ph', subject: 'chemistry', lesson: 'Cân bằng hóa học' },
        { topic: 'halogen-nitrogen-sulfur', subject: 'chemistry', lesson: 'Nguyên tố nhóm halogen' },
        { topic: 'hydrocarbon', subject: 'chemistry', lesson: 'Hydrocarbon' },
        { topic: 'alcohol-phenol', subject: 'chemistry', lesson: 'Dẫn xuất halogen' },
        { topic: 'carbonyl-carboxylic', subject: 'chemistry', lesson: 'Hợp chất carbonyl' },
        { topic: 'toc-do-nang-luong', subject: 'chemistry', lesson: 'Tốc độ phản ứng' },
        { topic: 'vat-li-nhiet', subject: 'physics', lesson: 'Vật lí nhiệt' },
        { topic: 'dao-dong-song', subject: 'physics', lesson: 'Dao động' },
        { topic: 'dien', subject: 'physics', lesson: 'Trường điện' },
        { topic: 'tu-truong', subject: 'physics', lesson: 'Trường từ' },
        { topic: 'co-hoc', subject: 'physics', lesson: 'Động lực học' },
        { topic: 'hat-nhan', subject: 'physics', lesson: 'Hạt nhân' },
        { topic: 'di-truyen', subject: 'biology', lesson: 'Các quy luật di truyền' },
        { topic: 'tien-hoa', subject: 'biology', lesson: 'Các học thuyết tiến hóa' },
        { topic: 'sinh-thai', subject: 'biology', lesson: 'Sinh thái học cá thể' },
        { topic: 'te-bao-phan-tu', subject: 'biology', lesson: 'DNA - Gene' },
        { topic: 'trao-doi-chat', subject: 'biology', lesson: 'Trao đổi chất và năng lượng ở động vật' },
        { topic: 'sinh-truong-cam-ung', subject: 'biology', lesson: 'Cảm ứng ở động vật' }
    ];

    // Mở bài tập về nhà phần Khoa học (khóa TSA): theo subgroup Hóa/Lí/Sinh,
    // ưu tiên đúng bài Tổng ôn của chuyên đề, không có thì bài đầu tiên có câu hỏi.
    function openScienceHomework(subgroupId, lessonTitlePart) {
        if (typeof switchView !== 'function') return;
        switchView('course-tsa-list');
        if (typeof openTsaCourseModule !== 'function') return;
        openTsaCourseModule('science', 'review-methods');
        try {
            var section = (typeof tsaCourseSections !== 'undefined' ? tsaCourseSections : []).find(function (s) { return s.id === 'science'; });
            var module = section && (section.modules || []).find(function (m) { return m.id === 'review-methods'; });
            var entries = (typeof tsaModuleLessonEntries === 'function' && module) ? tsaModuleLessonEntries(module) : [];
            var inSubgroup = subgroupId ? entries.filter(function (e) { return e.subgroupId === subgroupId; }) : entries;
            var entry = (lessonTitlePart && inSubgroup.find(function (e) {
                return String(e.lesson.title || '').includes(lessonTitlePart);
            })) || inSubgroup.find(function (e) {
                return e.lesson.homework && Array.isArray(e.lesson.homework.questions) && e.lesson.homework.questions.length;
            }) || inSubgroup[0];
            if (entry) {
                if (typeof currentTsaLessonGroupOpen !== 'undefined') currentTsaLessonGroupOpen[entry.groupId] = true;
                if (typeof selectTsaCourseLessonPart === 'function') selectTsaCourseLessonPart(entry.index, 'homework');
            }
        } catch (e) {}
    }

    // Mở đúng bài tập về nhà của bài Tổng ôn liên quan (khóa TSA, phần Khoa học).
    window.openWeaknessHomework = function (topicId) {
        var hint = TOPIC_LESSON_HINTS.find(function (h) { return h.topic === topicId; });
        if (!hint) { if (typeof openWrongNotebook === 'function') openWrongNotebook(); return; }
        openScienceHomework(hint.subject, hint.lesson);
    };

    // Môn nào có bài tập về nhà thật (Khoa học TSA + Lí/Hóa/Sinh THPT dùng
    // chung kho bài tập Tổng ôn Khoa học). Trả subgroup hoặc '' (cả phần), null nếu không có.
    function subjectHomeworkSubgroup(type, subject) {
        if (type === 'TSA' && subject === 'science') return '';
        if (type === 'THPT' && ['physics', 'chemistry', 'biology'].includes(subject)) return subject;
        return null;
    }
    window.openWeaknessSubjectHomework = function (type, subject) {
        var subgroup = subjectHomeworkSubgroup(type, subject);
        if (subgroup === null) { window.openWeaknessExam(type, subject); return; }
        openScienceHomework(subgroup || null, null);
    };

    // Nút "Làm đề": vào đúng phòng luyện + tab phần thi/môn tương ứng.
    window.openWeaknessExam = function (type, subject) {
        if (typeof switchView !== 'function') return;
        if (type === 'TSA') {
            switchView('exam-list');
            if (typeof filterTSA === 'function' && ['math', 'reading', 'science', 'comprehensive'].includes(subject)) filterTSA(subject);
        } else if (type === 'HSA') {
            switchView('exam-hsa-list');
            if (typeof filterHSA === 'function') filterHSA('math');
        } else if (type === 'THPT') {
            switchView('exam-school-list');
            if (typeof filterTHPT === 'function' && ['math', 'physics', 'chemistry', 'biology'].includes(subject)) filterTHPT(subject);
        } else {
            switchView('exam-list');
        }
    };

    function barColor(percent) { return percent < 50 ? '#ef4444' : percent < 70 ? '#f59e0b' : '#22c55e'; }
    // Một hàng gọn: tên + thanh mỏng + % + nút Làm bài tập/Làm đề ngay bên cạnh
    // khi điểm thấp (<70%). buttonsHtml rỗng thì không chiếm chỗ.
    function compactRow(label, sub, percent, buttonsHtml) {
        var p = Math.max(0, Math.min(100, percent));
        return '<div class="wd-row">' +
            '<div class="wd-row-main"><span class="wd-row-label">' + esc(label) +
            (sub ? ' <span class="wd-row-sub">' + esc(sub) + '</span>' : '') + '</span>' +
            '<div class="wd-row-track"><div class="wd-row-fill" style="width:' + p.toFixed(1) + '%;background:' + barColor(p) + '"></div></div></div>' +
            '<span class="wd-row-pct" style="color:' + barColor(p) + '">' + Math.round(p) + '%</span>' +
            (buttonsHtml ? '<span class="wd-row-btns">' + buttonsHtml + '</span>' : '') +
            '</div>';
    }
    function lowButtons(homeworkOnclick, examOnclick) {
        return (homeworkOnclick
            ? '<button type="button" class="wd-btn-sm wd-btn-sm-primary" onclick="' + homeworkOnclick + '">📚 Làm bài tập</button>' : '') +
            '<button type="button" class="wd-btn-sm" onclick="' + examOnclick + '">⚔️ Làm đề</button>';
    }

    window.renderWeaknessAnalysis = function () {
        var host = document.getElementById('weakness-content');
        if (!host) return;
        var u = user();
        var history = (u && Array.isArray(u.examHistory)) ? u.examHistory : [];
        if (typeof ensureAllExamQuestions === 'function' && history.length) {
            ensureAllExamQuestions(history.map(function (e) { return e && e.examId; }).filter(Boolean))
                .then(function () { if (document.getElementById('view-weakness') && !document.getElementById('view-weakness').classList.contains('hidden')) drawWeakness(host, history, u); });
        }
        drawWeakness(host, history, u);
    };

    // Cấp/XP tính thẳng từ lịch sử thật: mỗi câu đúng 10 XP, mỗi bài đã nộp 20 XP.
    // 1.000 XP lên 1 cấp. Không lưu thêm ở đâu nên không lệch với lịch sử.
    function xpInfo(correctTotal, entries) {
        var total = correctTotal * 10 + entries * 20;
        return { total: total, level: Math.floor(total / 1000) + 1, into: total % 1000, pct: (total % 1000) / 10 };
    }
    function taskReward(percent) {
        return percent >= 70 ? 30 : Math.max(40, Math.round((70 - percent) * 3 / 10) * 10);
    }
    function columnGradient(percent) {
        if (percent >= 70) return 'linear-gradient(180deg,#34d399,#059669)';
        if (percent >= 60) return 'linear-gradient(180deg,#a78bfa,#7c3aed)';
        if (percent >= 50) return 'linear-gradient(180deg,#fbbf24,#ea580c)';
        return 'linear-gradient(180deg,#fb7185,#e11d48)';
    }
    function journeyHead(xp, streak, wrongCount, entries) {
        return '<div class="wd-journey-top"><div class="wd-journey-titlewrap">' +
            '<h1 class="wd-journey-title">Hành trình vượt điểm yếu</h1>' +
            '<div class="wd-xp-pill" title="XP = câu đúng × 10 + bài đã làm × 20, tính từ lịch sử của em">' +
            '<span class="wd-xp-level">CẤP ' + xp.level + '</span>' +
            '<span class="wd-xp-track"><span class="wd-xp-fill" style="width:' + xp.pct.toFixed(1) + '%"></span></span>' +
            '<span class="wd-xp-num">' + xp.into.toLocaleString('vi-VN') + ' / 1.000 XP</span></div>' +
            '<p class="wd-journey-sub">Dựa trên ' + entries + ' bài đã làm · yếu nhất lên đầu · leo tới mốc 70% nhé.</p></div>' +
            '<div class="wd-journey-side">' +
            '<button type="button" class="wd-notebook-btn" onclick="openWrongNotebook()">Sổ câu sai' + (wrongCount ? ' (' + wrongCount + ')' : '') + '</button>' +
            '<span class="wd-streak">Chuỗi ' + streak + ' ngày</span></div></div>';
    }

    function drawWeakness(host, history, u) {
        var assessment = (typeof buildLearningAssessment === 'function')
            ? buildLearningAssessment(history, u) : null;
        var wrongCount = 0;
        try { wrongCount = (JSON.parse(localStorage.getItem('vlcm_wrong_local') || '[]') || []).length; } catch (e) {}
        var streak = (u && Number(u.streak)) || 0;
        if (!assessment || !assessment.totalEntries) {
            host.innerHTML = '<div class="wd-journey">' + journeyHead(xpInfo(0, 0), streak, wrongCount, 0) +
                '<div class="wd-empty wd-journey-empty"><div class="wd-empty-icon">📊</div>' +
                '<h3>Chưa có dữ liệu để phân tích</h3>' +
                '<p>Em làm xong đề đầu tiên, VLCM sẽ chỉ ra ngay mảng kiến thức nào đang yếu nhất và gợi ý bài tập đúng chương đó.</p>' +
                '<button type="button" class="wd-btn wd-btn-primary" onclick="switchView(\'exam-list\')">Làm đề đầu tiên 🚀</button>' +
                '<button type="button" class="wd-btn" onclick="switchView(\'daily\')">Hoặc thử thách giới hạn bản thân: 5 câu Toán siêu khó trong 10 phút 🔥</button></div></div>';
            return;
        }
        // Môn/phần: yếu nhất lên đầu, tỉ lệ đúng tính từ tổng câu đúng/tổng câu.
        var subjects = assessment.subjects.map(function (s) {
            var correct = s.points.reduce(function (a, p) { return a + (p.correct || 0); }, 0);
            var total = s.points.reduce(function (a, p) { return a + (p.total || 0); }, 0);
            return Object.assign({}, s, {
                correctSum: correct, totalSum: total,
                percent: total > 0 ? (correct / total) * 100 : s.avgPercent
            });
        }).sort(function (a, b) { return a.percent - b.percent; });
        var correctTotal = subjects.reduce(function (a, s) { return a + s.correctSum; }, 0);
        var xp = xpInfo(correctTotal, assessment.totalEntries);
        var judgedTopics = (assessment.topics || []).filter(function (t) { return t.total >= 3; });
        var tasks = judgedTopics.slice(0, 4);
        var extraTopics = judgedTopics.slice(4, 8);
        var first = tasks[0] || null;
        var firstHasHomework = first && TOPIC_LESSON_HINTS.some(function (h) { return h.topic === first.id; });

        var columns = subjects.map(function (s) {
            var p = Math.max(0, Math.min(100, s.percent));
            var remain = Math.max(0, Math.round(70 - p));
            var trend = (s.trend && Math.abs(s.trend.delta) >= 3)
                ? '<span class="wd-col-trend">' + (s.trend.delta > 0 ? '▲ +' : '▼ ') + Math.round(s.trend.delta) + '% gần đây</span>' : '';
            var homeworkBtn = (p < 70 && subjectHomeworkSubgroup(s.type, s.subject) !== null)
                ? '<button type="button" class="wd-col-homework" onclick="openWeaknessSubjectHomework(\'' + esc(s.type) + '\',\'' + esc(s.subject) + '\')">Làm bài tập</button>' : '';
            return '<div class="wd-col-wrap">' +
                '<button type="button" class="wd-col" title="' + esc(s.label) + ' · ' + s.count + ' bài · ' + s.correctSum + '/' + s.totalSum + ' câu đúng — bấm để vào phòng luyện" ' +
                'onclick="openWeaknessExam(\'' + esc(s.type) + '\',\'' + esc(s.subject) + '\')">' +
                (remain > 0 ? '<span class="wd-col-ghost" style="height:' + (remain * 2.6) + 'px"><span>còn ' + remain + '%</span></span>' : '') +
                '<span class="wd-col-fill" style="height:' + Math.max(34, p * 2.6) + 'px;background:' + columnGradient(p) + '"><strong>' + Math.round(p) + '%</strong></span>' +
                '</button>' +
                '<span class="wd-col-label">' + esc(s.label) + '</span>' +
                '<span class="wd-col-type">' + esc(s.type) + ' · ' + s.count + ' bài</span>' + trend + homeworkBtn + '</div>';
        }).join('');

        var taskRows = tasks.length ? tasks.map(function (t, i) {
            var hasHomework = TOPIC_LESSON_HINTS.some(function (h) { return h.topic === t.id; });
            var onclick = hasHomework
                ? "openWeaknessHomework('" + esc(t.id) + "')"
                : "openWeaknessExam('" + esc(t.type || '') + "','" + esc(t.subject || '') + "')";
            return '<div class="wd-task' + (i === 0 ? ' wd-task-first' : '') + '">' +
                '<span class="wd-task-num">' + (i + 1) + '</span>' +
                '<span class="wd-task-body"><strong>' + esc(t.label) + '</strong>' +
                '<small>' + Math.round(t.percent) + '% · ' + t.correct + '/' + t.total + ' câu · +' + taskReward(t.percent) + ' XP</small></span>' +
                '<button type="button" class="wd-task-btn" onclick="' + onclick + '">' + (i === 0 ? 'Ôn ngay' : 'Làm') + '</button></div>';
        }).join('')
            : '<p class="wd-muted">Chưa đủ dữ liệu từng câu (cần từ 3 câu mỗi chuyên đề) để giao nhiệm vụ. Làm thêm đề nhé!</p>';

        var banner = first
            ? '<section class="wd-journey-banner"><div><h3>Bắt đầu nhiệm vụ đầu tiên nhé!</h3>' +
              '<p>' + esc(first.label) + ' đang yếu nhất (' + Math.round(first.percent) + '%). Ôn ngay để nhận tới ' + taskReward(first.percent) + ' XP.' +
              (first.tip ? ' ' + esc(first.tip) : '') + '</p></div>' +
              '<span class="wd-banner-btns">' +
              (firstHasHomework
                  ? '<button type="button" class="wd-banner-btn" onclick="openWeaknessHomework(\'' + esc(first.id) + '\')">Làm bài tập</button>' +
                    '<button type="button" class="wd-banner-btn wd-banner-btn-ghost" onclick="openWeaknessExam(\'' + esc(first.type || '') + '\',\'' + esc(first.subject || '') + '\')">Làm đề</button>'
                  : '<button type="button" class="wd-banner-btn" onclick="openWeaknessExam(\'' + esc(first.type || '') + '\',\'' + esc(first.subject || '') + '\')">Làm đề</button>') +
              '</span></section>'
            : '<section class="wd-journey-banner"><div><h3>Làm thêm đề để mở nhiệm vụ ôn tập nhé!</h3>' +
              '<p>Đủ dữ liệu chuyên đề, VLCM sẽ giao nhiệm vụ đúng mảng em đang yếu nhất.</p></div>' +
              '<span class="wd-banner-btns"><button type="button" class="wd-banner-btn" onclick="switchView(\'exam-list\')">Làm đề</button></span></section>';

        host.innerHTML = '<div class="wd-journey">' + journeyHead(xp, streak, wrongCount, assessment.totalEntries) +
            '<div class="wd-journey-grid">' +
            '<section class="wd-journey-card"><h3>Cột càng cao càng gần mốc 70%</h3>' +
            '<div class="wd-chart"><div class="wd-goal-line"><span>MỐC 70%</span><i></i></div>' +
            '<div class="wd-cols" style="grid-template-columns:repeat(' + Math.max(1, subjects.length) + ',minmax(0,1fr))">' + columns + '</div></div></section>' +
            '<section class="wd-journey-card"><div class="wd-tasks-head"><h3>Nhiệm vụ ôn tập</h3><span>thưởng XP</span></div>' +
            taskRows +
            (first ? '<p class="wd-badge-note">Hoàn thành nhiệm vụ 1 để mở huy hiệu<br><strong>Huy hiệu: Phá đảo ' + esc(first.label) + '</strong></p>' : '') +
            '</section></div>' + banner +
            (extraTopics.length
                ? '<section class="wd-card wd-card-compact wd-extra-topics"><h3>🧩 Chuyên đề yếu tiếp theo' +
                  (judgedTopics.length > 8 ? ' <span class="wd-muted">(8/' + judgedTopics.length + ' chuyên đề)</span>' : '') + '</h3>' +
                  extraTopics.map(function (t) {
                      var hasHomework = TOPIC_LESSON_HINTS.some(function (h) { return h.topic === t.id; });
                      var buttons = t.percent < 70 ? lowButtons(
                          hasHomework ? "openWeaknessHomework('" + esc(t.id) + "')" : null,
                          "openWeaknessExam('" + esc(t.type || '') + "','" + esc(t.subject || '') + "')") : '';
                      return compactRow(t.label, (t.subjectLabel || '') + ' · ' + t.correct + '/' + t.total + ' câu', t.percent, buttons);
                  }).join('') + '</section>'
                : '') +
            '</div>';
    }

    // ============================================================
    // 2) THỬ THÁCH MỖI NGÀY + BẢNG XẾP HẠNG TUẦN
    // ============================================================
    var dailyState = null; // {week, questions, index, answers, startedAt, deadline, timerId, finished, practice, timedOut}
    var DAILY_TIME_LIMIT_SEC = 600; // 10 phút

    function stopDailyTimer() {
        if (dailyState && dailyState.timerId) { clearInterval(dailyState.timerId); dailyState.timerId = null; }
    }
    function dailyTimeLeftSec() {
        if (!dailyState) return DAILY_TIME_LIMIT_SEC;
        return Math.max(0, Math.ceil((dailyState.deadline - Date.now()) / 1000));
    }
    function tickDailyTimer() {
        if (!dailyState || dailyState.finished) { stopDailyTimer(); return; }
        var left = dailyTimeLeftSec();
        var el = document.getElementById('daily-timer');
        if (el) {
            el.textContent = '⏱ ' + formatTime(left);
            el.classList.toggle('wd-timer-low', left <= 60);
        }
        if (left <= 0) { dailyState.timedOut = true; finishDailyChallenge(); }
    }

    window.renderDailyChallenge = function () {
        var host = document.getElementById('daily-content');
        if (!host) return;
        var week = isoWeekInfo(vnNow());
        var done = localDailyRecord(week.today);
        host.innerHTML =
            '<div class="wd-daily-head"><div><h3>🔥 Thử thách giới hạn của bản thân</h3>' +
            '<p>5 câu Toán siêu khó · 10 phút đếm ngược, hết giờ tự nộp · chấm ngay kèm lời giải · hoàn thành là giữ chuỗi học tập 🔥<br>' +
            '<span class="wd-muted">Tuần ' + esc(week.weekId) + ' · câu lấy từ phần vận dụng cao cuối các đề Toán TSA/HSA trên web, mỗi câu một đề khác nhau, mọi học viên cùng bộ câu, mỗi ngày chỉ tính điểm lần đầu.</span></p></div>' +
            (done
                ? '<div class="wd-daily-done">✅ Đã hoàn thành hôm nay<br><strong>' + done.score + ' điểm</strong> · đúng ' + done.correct + '/5 · ' + formatTime(done.timeSec) + '</div>'
                : '<div class="wd-daily-done wd-daily-todo">⏳ Chưa làm hôm nay</div>') +
            '</div>' +
            '<div class="wd-actions">' +
            '<button type="button" class="wd-btn wd-btn-primary wd-btn-big" onclick="startDailyChallenge()">' +
            (done ? '🔁 Luyện tập lại (không tính xếp hạng)' : '🚀 Bắt đầu thử thách · 10 phút') + '</button>' +
            '</div>' +
            '<div id="daily-play"></div>' +
            '<section class="wd-card"><h3>🏆 Bảng xếp hạng tuần này</h3><div id="daily-leaderboard"><p class="wd-muted">Đang tải bảng xếp hạng...</p></div></section>';
        renderLeaderboard(week);
        renderDailyHomeCard();
    };

    function formatTime(sec) {
        sec = Math.max(0, Math.round(sec || 0));
        return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0');
    }

    function renderLeaderboard(week) {
        var host = document.getElementById('daily-leaderboard');
        if (!host) return;
        fetchPublicScores().then(function (data) {
            var ranked = rankWeekly(data, week.weekId);
            var myKey = safeKey();
            var myIndex = ranked.findIndex(function (r) { return r.key === myKey; });
            if (!ranked.length) {
                host.innerHTML = '<p class="wd-muted">Chưa ai có điểm tuần này. Em làm thử thách đầu tiên để đứng đầu bảng nhé! 🏆</p>';
                return;
            }
            var medals = ['🥇', '🥈', '🥉'];
            var rows = ranked.slice(0, 20).map(function (r, i) {
                return '<div class="wd-rank-row' + (r.key === myKey ? ' wd-rank-me' : '') + '">' +
                    '<span class="wd-rank-pos">' + (medals[i] || (i + 1)) + '</span>' +
                    '<span class="wd-rank-name">' + esc(r.name) + (r.key === myKey ? ' (em)' : '') + '</span>' +
                    '<span class="wd-muted">' + r.days + '/7 ngày</span>' +
                    '<span class="wd-rank-score">' + r.score + ' điểm</span>' +
                    '<span class="wd-muted">⏱ ' + formatTime(r.timeSec) + '</span></div>';
            }).join('');
            var mine = myIndex >= 20
                ? '<p class="wd-my-rank">Vị trí của em: <strong>#' + (myIndex + 1) + '</strong> · ' + ranked[myIndex].score + ' điểm</p>'
                : myIndex >= 0
                    ? '<p class="wd-my-rank">Em đang ở vị trí <strong>#' + (myIndex + 1) + '</strong> tuần này. Cố lên! 💪</p>'
                    : '<p class="wd-my-rank">Em chưa có điểm tuần này — làm thử thách giới hạn hôm nay để vào bảng nhé!</p>';
            host.innerHTML = rows + mine;
        });
    }

    window.startDailyChallenge = function () {
        var play = document.getElementById('daily-play');
        if (!play) return;
        var week = isoWeekInfo(vnNow());
        stopDailyTimer();
        play.innerHTML = '<p class="wd-muted">Đang chuẩn bị 5 câu Toán siêu khó của hôm nay...</p>';
        var load = (typeof ensureAllExamQuestions === 'function') ? ensureAllExamQuestions() : Promise.resolve();
        load.then(function () {
            var questions = pickDailyQuestions(dailyQuestionPool(), week);
            if (!questions.length) {
                play.innerHTML = '<p class="wd-muted">Chưa tải được ngân hàng câu hỏi, em thử lại sau ít phút nhé.</p>';
                return;
            }
            dailyState = {
                week: week, questions: questions, index: 0, answers: [],
                startedAt: Date.now(), deadline: Date.now() + DAILY_TIME_LIMIT_SEC * 1000,
                timerId: null, finished: false, timedOut: false,
                practice: !!localDailyRecord(week.today)
            };
            drawDailyQuestion();
            dailyState.timerId = setInterval(tickDailyTimer, 250);
            tickDailyTimer();
        });
    };

    function drawDailyQuestion() {
        var play = document.getElementById('daily-play');
        if (!play || !dailyState) return;
        var i = dailyState.index;
        var item = dailyState.questions[i];
        var q = item.question;
        var answered = dailyState.answers[i];
        play.innerHTML =
            '<section class="wd-card wd-daily-play">' +
            '<div class="wd-daily-progress"><span>Câu ' + (i + 1) + '/5</span>' +
            '<span id="daily-timer" class="wd-timer">⏱ ' + formatTime(dailyTimeLeftSec()) + '</span>' +
            '<span class="wd-muted">' + esc(item.examType) + ' · ' + esc(item.examTitle) + ' · câu ' + item.position + '/' + item.total + '</span>' +
            (dailyState.practice ? '<span class="wd-practice-tag">Luyện tập · không tính xếp hạng</span>' : '') + '</div>' +
            '<div class="wd-bar-track"><div class="wd-bar-fill" style="width:' + (i / 5 * 100) + '%;background:#f59e0b"></div></div>' +
            '<div class="wd-question">' + (q.content || '') + '</div>' +
            '<div class="wd-options">' + q.options.map(function (opt, oi) {
                var letter = 'ABCD'[oi];
                var cls = 'wd-option';
                if (answered) {
                    if (letter === q.correctAnswer) cls += ' wd-option-correct';
                    else if (letter === answered) cls += ' wd-option-wrong';
                }
                return '<button type="button" class="' + cls + '"' + (answered ? ' disabled' : '') +
                    ' onclick="answerDailyQuestion(\'' + letter + '\')"><span class="wd-option-letter">' + letter + '</span><span>' + opt + '</span></button>';
            }).join('') + '</div>' +
            (answered
                ? '<div class="wd-feedback ' + (answered === q.correctAnswer ? 'wd-feedback-ok' : 'wd-feedback-bad') + '">' +
                  (answered === q.correctAnswer ? '✅ Chính xác! +100 điểm' : '❌ Chưa đúng. Đáp án đúng là <strong>' + q.correctAnswer + '</strong>.') +
                  (q.explanation ? '<div class="wd-explanation">' + q.explanation + '</div>' : '') + '</div>' +
                  '<div class="wd-actions"><button type="button" class="wd-btn wd-btn-primary wd-btn-big" onclick="nextDailyQuestion()">' +
                  (i < 4 ? 'Câu tiếp theo →' : 'Xem kết quả 🏁') + '</button></div>'
                : '') +
            '</section>';
        typeset(play);
    }

    window.answerDailyQuestion = function (letter) {
        if (!dailyState || dailyState.finished || dailyState.answers[dailyState.index]) return;
        if (dailyTimeLeftSec() <= 0) { dailyState.timedOut = true; finishDailyChallenge(); return; }
        dailyState.answers[dailyState.index] = letter;
        drawDailyQuestion();
    };

    window.nextDailyQuestion = function () {
        if (!dailyState || !dailyState.answers[dailyState.index]) return; // chưa trả lời thì không nhảy câu
        if (dailyState.index < dailyState.questions.length - 1) {
            dailyState.index++;
            drawDailyQuestion();
        } else {
            finishDailyChallenge();
        }
    };

    function finishDailyChallenge() {
        var play = document.getElementById('daily-play');
        if (!play || !dailyState || dailyState.finished) return;
        dailyState.finished = true;
        stopDailyTimer();
        var correct = dailyState.questions.filter(function (item, i) {
            return dailyState.answers[i] === item.question.correctAnswer;
        }).length;
        var score = correct * 100;
        var timeSec = Math.min(DAILY_TIME_LIMIT_SEC, Math.max(1, Math.round((Date.now() - dailyState.startedAt) / 1000)));
        var week = dailyState.week;
        var alreadyDone = !!localDailyRecord(week.today);

        play.innerHTML = '<section class="wd-card wd-daily-result">' +
            '<div class="wd-empty-icon">' + (correct === 5 ? '🏆' : correct >= 3 ? '🎉' : '💪') + '</div>' +
            '<h3>' + (dailyState.timedOut ? '⏰ Hết 10 phút — đã tự nộp bài!' : 'Hoàn thành thử thách giới hạn của bản thân!') + '</h3>' +
            '<p class="wd-result-score">' + score + ' điểm</p>' +
            '<p>Đúng ' + correct + '/5 câu · Thời gian ' + formatTime(timeSec) + '</p>' +
            (alreadyDone
                ? '<p class="wd-muted">Đây là lượt luyện tập — điểm xếp hạng hôm nay giữ nguyên lần đầu tiên.</p>'
                : '<p>Điểm đã được cộng vào bảng xếp hạng tuần và chuỗi học tập 🔥</p>') +
            '<div class="wd-actions"><button type="button" class="wd-btn wd-btn-primary" onclick="renderDailyChallenge()">Xem bảng xếp hạng 🏆</button>' +
            '<button type="button" class="wd-btn" onclick="switchView(\'weakness\')">📊 Xem phân tích điểm yếu</button></div></section>';

        if (!alreadyDone) {
            var rec = { score: score, correct: correct, timeSec: timeSec, at: Date.now() };
            saveLocalDailyRecord(week.today, rec);
            markStudyDayToday();
            // Cộng dồn vào bản ghi tuần trên Firebase (đọc bản hiện tại trước,
            // tránh ghi đè mất các ngày trước trong tuần).
            fetchPublicScores().then(function (data) {
                var mine = (data[safeKey()] && data[safeKey()].dailyChallenge) || null;
                if (mine && mine.weekId === week.weekId && mine.days && mine.days[week.today]) {
                    renderLeaderboard(week); renderDailyHomeCard(); return; // máy khác đã tính điểm hôm nay
                }
                var days = (mine && mine.weekId === week.weekId && mine.days) ? mine.days : {};
                days[week.today] = rec;
                var totalScore = Object.values(days).reduce(function (a, d) { return a + (Number(d.score) || 0); }, 0);
                var totalTime = Object.values(days).reduce(function (a, d) { return a + (Number(d.timeSec) || 0); }, 0);
                patchPublicScore({
                    name: (user() && user().name) || '',
                    sbd: (user() && user().sbd) || '',
                    dailyChallenge: { weekId: week.weekId, score: totalScore, timeSec: totalTime, days: days, updatedAt: Date.now() }
                }).then(function () { renderLeaderboard(week); renderDailyHomeCard(); });
            });
        } else {
            renderDailyHomeCard();
        }
    }

    // Thẻ thử thách nổi bật ở trang chủ (nằm trong view-home nên tự ẩn khi thi).
    window.renderDailyHomeCard = function () {
        var host = document.getElementById('home-daily-challenge');
        if (!host) return;
        var week = isoWeekInfo(vnNow());
        var done = localDailyRecord(week.today);
        host.innerHTML = '<button type="button" class="wd-home-card" onclick="switchView(\'daily\')">' +
            '<span class="wd-home-body">' +
            '<strong>Thử thách giới hạn của bản thân — 5 câu Toán siêu khó</strong>' +
            '<span>' + (done
                ? 'Đã hoàn thành · ' + done.score + ' điểm · đúng ' + done.correct + '/5.'
                : '10 phút đếm ngược, hết giờ tự nộp, chấm ngay kèm lời giải, giữ chuỗi học tập.') + '</span></span>' +
            '<span class="wd-home-cta">' + (done ? 'Xem bảng' : 'Làm ngay') + '</span></button>';
    };

    // Xuất logic thuần để kiểm tra bằng stub.
    window.__vlcmWeaknessDaily = {
        isoWeekInfo: isoWeekInfo, pickDailyQuestions: pickDailyQuestions,
        dailyQuestionPool: dailyQuestionPool, rankWeekly: rankWeekly, hashSeed: hashSeed, DAILY_TIME_LIMIT_SEC: DAILY_TIME_LIMIT_SEC
    };

    document.addEventListener('DOMContentLoaded', function () { renderDailyHomeCard(); });
    // Trang chủ vẽ lại mỗi lần vào: cập nhật thẻ sau khi dashboard render.
    var origRenderHome = window.renderHomeDashboard;
    if (typeof origRenderHome === 'function') {
        window.renderHomeDashboard = function () { origRenderHome(); renderDailyHomeCard(); };
    }
})();
