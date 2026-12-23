// ============================================================
// PHÂN TÍCH ĐIỂM YẾU + THỬ THÁCH MỖI NGÀY / BẢNG XẾP HẠNG TUẦN
// - Điểm yếu: tái dùng buildLearningAssessment() của js/history.js
//   (lịch sử làm bài + thống kê chuyên đề suy từ từ khóa nội dung câu hỏi,
//   vì ngân hàng câu hỏi chưa gắn thẻ chương). Không bịa số liệu:
//   chuyên đề chỉ kết luận khi có >= 3 câu đã làm thuộc chuyên đề đó.
// - Thử thách: 5 câu/ngày chọn cố định theo tuần ISO (giờ Việt Nam) nên
//   mọi học sinh cùng bộ câu và không trùng câu trong cùng tuần.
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
    // Ngân hàng câu trắc nghiệm 4 phương án, tự chứa (không phụ thuộc ngữ liệu):
    // Toán TSA/HSA + THPT Toán/Lí/Hóa/Sinh. Sắp xếp cố định trước khi xáo để
    // mọi máy ra cùng một bộ câu.
    function dailyQuestionPool() {
        var metaById = {};
        (typeof examsMeta !== 'undefined' ? examsMeta : []).forEach(function (e) { metaById[e.id] = e; });
        var pool = [];
        Object.keys(window.allExamsData || {}).sort().forEach(function (examId) {
            var meta = metaById[examId];
            if (!meta || meta.hideFromList) return;
            var ok = (meta.type === 'TSA' && meta.category === 'math') ||
                     (meta.type === 'HSA' && meta.category === 'math') ||
                     (meta.type === 'THPT' && ['math', 'physics', 'chemistry', 'biology'].includes(meta.subject || meta.category));
            if (!ok) return;
            (window.allExamsData[examId] || []).forEach(function (q) {
                if (q && q.type === 'multiple_choice' && Array.isArray(q.options) && q.options.length === 4 &&
                    q.options.every(function (o) { return String(o || '').trim(); }) &&
                    ['A', 'B', 'C', 'D'].includes(q.correctAnswer) &&
                    String(q.content || '').length >= 10 && String(q.content || '').length <= 900) {
                    pool.push({ examId: examId, examTitle: meta.title, examType: meta.type, question: q });
                }
            });
        });
        pool.sort(function (a, b) {
            return (a.examId + '|' + a.question.id).localeCompare(b.examId + '|' + b.question.id);
        });
        return pool;
    }
    function pickDailyQuestions(pool, weekInfo) {
        if (!pool.length) return [];
        var shuffled = seededShuffle(pool, 'vlcm-daily-' + weekInfo.weekId);
        var start = (weekInfo.dayIndex * 5) % shuffled.length;
        var picked = [];
        for (var i = 0; i < Math.min(5, shuffled.length); i++) {
            picked.push(shuffled[(start + i) % shuffled.length]);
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

    // Mở đúng bài tập về nhà của bài Tổng ôn liên quan (khóa TSA, phần Khoa học).
    window.openWeaknessHomework = function (topicId) {
        var hint = TOPIC_LESSON_HINTS.find(function (h) { return h.topic === topicId; });
        if (!hint || typeof switchView !== 'function') { if (typeof openWrongNotebook === 'function') openWrongNotebook(); return; }
        switchView('course-tsa-list');
        if (typeof openTsaCourseModule !== 'function') return;
        openTsaCourseModule('science', 'review-methods');
        // Tìm vị trí bài trong danh sách phẳng của module rồi mở phần Bài tập về nhà.
        try {
            var section = (typeof tsaCourseSections !== 'undefined' ? tsaCourseSections : []).find(function (s) { return s.id === 'science'; });
            var module = section && (section.modules || []).find(function (m) { return m.id === 'review-methods'; });
            var entries = (typeof tsaModuleLessonEntries === 'function' && module) ? tsaModuleLessonEntries(module) : [];
            var entry = entries.find(function (e) {
                return e.subgroupId === hint.subject && String(e.lesson.title || '').includes(hint.lesson);
            }) || entries.find(function (e) { return e.subgroupId === hint.subject; });
            if (entry) {
                if (typeof currentTsaLessonGroupOpen !== 'undefined') currentTsaLessonGroupOpen[entry.groupId] = true;
                if (typeof selectTsaCourseLessonPart === 'function') selectTsaCourseLessonPart(entry.index, 'homework');
            }
        } catch (e) {}
    };

    function barColor(percent) { return percent < 50 ? '#ef4444' : percent < 70 ? '#f59e0b' : '#22c55e'; }
    function barRow(label, sub, percent, rightText) {
        var p = Math.max(0, Math.min(100, percent));
        return '<div class="wd-bar-row">' +
            '<div class="wd-bar-head"><span class="wd-bar-label">' + esc(label) +
            (sub ? ' <span class="wd-bar-sub">' + esc(sub) + '</span>' : '') + '</span>' +
            '<span class="wd-bar-value" style="color:' + barColor(p) + '">' + esc(rightText) + '</span></div>' +
            '<div class="wd-bar-track"><div class="wd-bar-fill" style="width:' + p.toFixed(1) + '%;background:' + barColor(p) + '"></div></div></div>';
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

    function drawWeakness(host, history, u) {
        var assessment = (typeof buildLearningAssessment === 'function')
            ? buildLearningAssessment(history, u) : null;
        if (!assessment || !assessment.totalEntries) {
            host.innerHTML = '<div class="wd-empty">' +
                '<div class="wd-empty-icon">📊</div>' +
                '<h3>Chưa có dữ liệu để phân tích</h3>' +
                '<p>Em làm xong đề đầu tiên, VLCM sẽ chỉ ra ngay mảng kiến thức nào đang yếu nhất và gợi ý bài tập đúng chương đó.</p>' +
                '<button type="button" class="wd-btn wd-btn-primary" onclick="switchView(\'exam-list\')">Làm đề đầu tiên 🚀</button>' +
                '<button type="button" class="wd-btn" onclick="switchView(\'daily\')">Hoặc thử thách 5 câu hôm nay 🎯</button></div>';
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

        var judgedTopics = (assessment.topics || []).filter(function (t) { return t.total >= 3; });
        var weakest3 = judgedTopics.slice(0, 3);
        var wrongCount = 0;
        try { wrongCount = (JSON.parse(localStorage.getItem('vlcm_wrong_local') || '[]') || []).length; } catch (e) {}

        var trendHtml = subjects.filter(function (s) { return s.trend; }).map(function (s) {
            var d = s.trend.delta;
            var icon = d >= 3 ? '📈' : d <= -3 ? '📉' : '➖';
            var text = d >= 3 ? 'đang tiến bộ +' + Math.round(d) + '%'
                : d <= -3 ? 'đang giảm ' + Math.round(d) + '% — cần ôn lại mảng yếu'
                : 'đang giữ ổn định';
            return '<li>' + icon + ' <strong>' + esc(s.label) + '</strong> (' + esc(s.type) + '): ' + text +
                ' <span class="wd-muted">(' + esc(s.trend.basis) + ')</span></li>';
        }).join('');

        host.innerHTML =
            '<p class="wd-intro">Dựa trên <strong>' + assessment.totalEntries + ' bài đã làm</strong>' +
            (assessment.topicBasedOn ? ' và ' + assessment.topicBasedOn + ' bài có dữ liệu từng câu' : '') +
            '. Chuyên đề được nhận diện từ nội dung câu hỏi (ngân hàng chưa gắn thẻ chương) nên mang tính tham khảo; chỉ kết luận khi đã làm từ 3 câu thuộc chuyên đề.</p>' +

            '<section class="wd-card"><h3>🎯 Tỉ lệ đúng theo môn / phần thi <span class="wd-muted">(yếu nhất lên đầu)</span></h3>' +
            subjects.map(function (s) {
                return barRow(s.label, s.type + ' · ' + s.count + ' bài · ' + s.correctSum + '/' + s.totalSum + ' câu',
                    s.percent, Math.round(s.percent) + '% đúng');
            }).join('') + '</section>' +

            (judgedTopics.length
                ? '<section class="wd-card"><h3>🧩 Tỉ lệ đúng theo chuyên đề</h3>' +
                  judgedTopics.slice(0, 10).map(function (t) {
                      return barRow(t.label, (t.subjectLabel || '') + ' · ' + t.correct + '/' + t.total + ' câu',
                          t.percent, Math.round(t.percent) + '% đúng');
                  }).join('') + '</section>'
                : '<section class="wd-card"><h3>🧩 Chuyên đề</h3><p class="wd-muted">Chưa đủ dữ liệu từng câu (cần từ 3 câu mỗi chuyên đề) để kết luận chuyên đề yếu. Làm thêm đề nhé!</p></section>') +

            (trendHtml ? '<section class="wd-card"><h3>📈 Xu hướng điểm gần đây</h3><ul class="wd-trend">' + trendHtml + '</ul></section>' : '') +

            '<section class="wd-card wd-weak-card"><h3>🔥 3 điểm yếu nhất — ôn ngay</h3>' +
            (weakest3.length ? weakest3.map(function (t, i) {
                var hasHomework = TOPIC_LESSON_HINTS.some(function (h) { return h.topic === t.id; });
                return '<div class="wd-weak-item"><div class="wd-weak-rank">' + (i + 1) + '</div><div class="wd-weak-body">' +
                    '<strong>' + esc(t.label) + '</strong> — đúng ' + Math.round(t.percent) + '% (' + t.correct + '/' + t.total + ' câu)' +
                    (t.tip ? '<p>' + esc(t.tip) + '</p>' : '') +
                    '<div class="wd-actions">' +
                    (hasHomework ? '<button type="button" class="wd-btn wd-btn-primary" onclick="openWeaknessHomework(\'' + esc(t.id) + '\')">📚 Làm bài tập về nhà chương này</button>' : '') +
                    '<button type="button" class="wd-btn" onclick="openWrongNotebook()">📕 Ôn sổ câu sai' + (wrongCount ? ' (' + wrongCount + ' câu)' : '') + '</button>' +
                    (typeof goToAssessmentTarget === 'function'
                        ? '<button type="button" class="wd-btn" onclick="goToAssessmentTarget(\'' + esc(t.type || '') + '\',\'' + esc(t.subject || '') + '\')">⚔️ Luyện đề cùng mảng</button>' : '') +
                    '</div></div></div>';
            }).join('')
            : '<p class="wd-muted">Chưa xác định được điểm yếu theo chuyên đề. Em cứ làm thêm đề, phần này sẽ tự cập nhật.</p>' +
              '<div class="wd-actions"><button type="button" class="wd-btn wd-btn-primary" onclick="openWrongNotebook()">📕 Ôn sổ câu sai</button></div>') +
            '</section>';
    }

    // ============================================================
    // 2) THỬ THÁCH MỖI NGÀY + BẢNG XẾP HẠNG TUẦN
    // ============================================================
    var dailyState = null; // {week, questions, index, answers, startedAt, finished, practice}

    window.renderDailyChallenge = function () {
        var host = document.getElementById('daily-content');
        if (!host) return;
        var week = isoWeekInfo(vnNow());
        var done = localDailyRecord(week.today);
        host.innerHTML =
            '<div class="wd-daily-head"><div><h3>🎯 Thử thách hôm nay</h3>' +
            '<p>5 câu · chấm ngay từng câu · hoàn thành là giữ chuỗi học tập 🔥<br>' +
            '<span class="wd-muted">Tuần ' + esc(week.weekId) + ' · mọi học viên cùng bộ câu, mỗi ngày chỉ tính điểm lần đầu.</span></p></div>' +
            (done
                ? '<div class="wd-daily-done">✅ Đã hoàn thành hôm nay<br><strong>' + done.score + ' điểm</strong> · đúng ' + done.correct + '/5 · ' + formatTime(done.timeSec) + '</div>'
                : '<div class="wd-daily-done wd-daily-todo">⏳ Chưa làm hôm nay</div>') +
            '</div>' +
            '<div class="wd-actions">' +
            '<button type="button" class="wd-btn wd-btn-primary wd-btn-big" onclick="startDailyChallenge()">' +
            (done ? '🔁 Luyện tập lại (không tính xếp hạng)' : '🚀 Bắt đầu thử thách') + '</button>' +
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
                    : '<p class="wd-my-rank">Em chưa có điểm tuần này — làm thử thách hôm nay để vào bảng nhé!</p>';
            host.innerHTML = rows + mine;
        });
    }

    window.startDailyChallenge = function () {
        var play = document.getElementById('daily-play');
        if (!play) return;
        var week = isoWeekInfo(vnNow());
        play.innerHTML = '<p class="wd-muted">Đang chuẩn bị 5 câu của hôm nay...</p>';
        var load = (typeof ensureAllExamQuestions === 'function') ? ensureAllExamQuestions() : Promise.resolve();
        load.then(function () {
            var questions = pickDailyQuestions(dailyQuestionPool(), week);
            if (!questions.length) {
                play.innerHTML = '<p class="wd-muted">Chưa tải được ngân hàng câu hỏi, em thử lại sau ít phút nhé.</p>';
                return;
            }
            dailyState = {
                week: week, questions: questions, index: 0, answers: [],
                startedAt: Date.now(), finished: false,
                practice: !!localDailyRecord(week.today)
            };
            drawDailyQuestion();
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
            '<span class="wd-muted">' + esc(item.examType) + ' · ' + esc(item.examTitle) + '</span>' +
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
        if (!dailyState || dailyState.answers[dailyState.index]) return;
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
        var correct = dailyState.questions.filter(function (item, i) {
            return dailyState.answers[i] === item.question.correctAnswer;
        }).length;
        var score = correct * 100;
        var timeSec = Math.max(1, Math.round((Date.now() - dailyState.startedAt) / 1000));
        var week = dailyState.week;
        var alreadyDone = !!localDailyRecord(week.today);

        play.innerHTML = '<section class="wd-card wd-daily-result">' +
            '<div class="wd-empty-icon">' + (correct === 5 ? '🏆' : correct >= 3 ? '🎉' : '💪') + '</div>' +
            '<h3>Hoàn thành thử thách hôm nay!</h3>' +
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
            '<span class="wd-home-icon">🎯</span><span class="wd-home-body">' +
            '<strong>Thử thách hôm nay — 5 câu</strong>' +
            '<span>' + (done
                ? '✅ Đã hoàn thành · ' + done.score + ' điểm · đúng ' + done.correct + '/5. Bấm để xem bảng xếp hạng tuần 🏆'
                : 'Làm 5 câu, chấm ngay, giữ chuỗi học tập và leo bảng xếp hạng tuần!') + '</span></span>' +
            '<span class="wd-home-cta">' + (done ? 'Xem bảng 🏆' : 'Làm ngay →') + '</span></button>';
    };

    // Xuất logic thuần để kiểm tra bằng stub.
    window.__vlcmWeaknessDaily = {
        isoWeekInfo: isoWeekInfo, pickDailyQuestions: pickDailyQuestions,
        dailyQuestionPool: dailyQuestionPool, rankWeekly: rankWeekly, hashSeed: hashSeed
    };

    document.addEventListener('DOMContentLoaded', function () { renderDailyHomeCard(); });
    // Trang chủ vẽ lại mỗi lần vào: cập nhật thẻ sau khi dashboard render.
    var origRenderHome = window.renderHomeDashboard;
    if (typeof origRenderHome === 'function') {
        window.renderHomeDashboard = function () { origRenderHome(); renderDailyHomeCard(); };
    }
})();
