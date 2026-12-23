// ============================================================
// VLCM PLUS — 3 tính năng thêm (2026-12-17)
// 1. Xem đề mẫu không cần đăng nhập (khách xem thử, VIP xem 3 câu)
// 2. Chuỗi học tập theo ngày địa phương + Sổ câu sai để ôn lại
// 3. Thông báo API key của Gia sư AI gọn gàng, không chặn ngay khi mở
// File này tự chứa giao diện (modal riêng), không sửa luồng thi/đăng
// nhập cũ nên gỡ ra là web quay về như trước.
// ============================================================
(function () {
    'use strict';

    var LS_GUEST_DAYS = 'vlcm_guest_study_days';
    var LS_WRONG_LOCAL = 'vlcm_wrong_local';
    var LS_WRONG_MASTERED = 'vlcm_wrong_mastered';
    var LS_REVIEW_SCHEDULE = 'vlcm_review_schedule';
    var LS_REMINDER = 'vlcm_study_reminder';
    // Mốc thời gian học sinh bấm "Xóa tất cả câu sai": câu sai trước mốc
    // này (kể cả trong lịch sử làm bài) không hiện lại trong sổ nữa.
    var LS_WRONG_CLEARED = 'vlcm_wrong_cleared_at';
    // Ôn lặp lại ngắt quãng: sai -> mai ôn lại, đúng thì giãn dần
    // 1 -> 3 -> 7 -> 14 -> 30 ngày, qua mốc 7 ngày coi như đã thuộc.
    var REVIEW_INTERVALS = [1, 3, 7, 14, 30];

    var state = {
        mode: null,            // 'preview-list' | 'preview-exam' | 'wrong'
        filter: 'ALL',         // ALL | TSA | HSA | THPT
        search: '',
        examId: null,
        answered: {},          // qid -> true/false (đề mẫu đang xem)
        wrongTab: 'due',       // due | todo | mastered | all
        lastSeenEmail: null
    };

    // ---------- tiện ích ----------
    function esc(text) {
        return String(text == null ? '' : text)
            .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }
    function lsGet(key, fallback) {
        try {
            var raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch (e) { return fallback; }
    }
    function lsSet(key, value) {
        try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* máy đầy bộ nhớ: bỏ qua */ }
    }
    function toast(msg) {
        if (typeof showToast === 'function') showToast(msg);
    }
    function getExamsMeta() {
        return (typeof examsMeta !== 'undefined' && Array.isArray(examsMeta)) ? examsMeta : [];
    }
    function getQuestions(examId) {
        if (typeof allExamsData === 'undefined' || !allExamsData) return [];
        return Array.isArray(allExamsData[examId]) ? allExamsData[examId] : [];
    }
    function getCurrentUser() {
        return (typeof currentUser !== 'undefined' && currentUser) ? currentUser : null;
    }
    function typeset(el) {
        if (window.MathJax && typeof MathJax.typesetPromise === 'function') {
            MathJax.typesetPromise(el ? [el] : undefined).catch(function () {});
        }
    }

    // Ngày theo giờ địa phương của học sinh (không dùng UTC, tránh lệch
    // ngày khi học lúc 0h-7h sáng ở Việt Nam).
    function localDateStr(date) {
        var d = date || new Date();
        var m = String(d.getMonth() + 1).padStart(2, '0');
        var day = String(d.getDate()).padStart(2, '0');
        return d.getFullYear() + '-' + m + '-' + day;
    }
    function shiftDateStr(dateStr, deltaDays) {
        var p = String(dateStr).split('-').map(Number);
        var d = new Date(p[0], p[1] - 1, p[2] + deltaDays);
        return localDateStr(d);
    }
    // Chuỗi ngày liên tiếp tính đến hôm nay; hôm nay chưa học thì chuỗi
    // vẫn còn nguyên đến hết ngày (tính từ hôm qua).
    function calcStreak(daySet, todayStr) {
        var cursor = todayStr || localDateStr();
        if (!daySet.has(cursor)) cursor = shiftDateStr(cursor, -1);
        var streak = 0;
        while (daySet.has(cursor)) {
            streak++;
            cursor = shiftDateStr(cursor, -1);
        }
        return streak;
    }
    function recordGuestStudyDay() {
        var days = lsGet(LS_GUEST_DAYS, []);
        var today = localDateStr();
        if (!days.includes(today)) {
            days.push(today);
            lsSet(LS_GUEST_DAYS, days.slice(-366));
        }
        return calcStreak(new Set(days), today);
    }
    function guestStreak() {
        return calcStreak(new Set(lsGet(LS_GUEST_DAYS, [])), localDateStr());
    }

    // ---------- đáp án ----------
    function normalizeTextAnswer(value) {
        return String(value == null ? '' : value).trim().toLowerCase()
            .replace(/\s+/g, '').replace(/,/g, '.');
    }
    function isAnswered(value) {
        if (value == null || value === '') return false;
        if (Array.isArray(value)) return value.length > 0;
        if (typeof value === 'object') return Object.keys(value).length > 0;
        return true;
    }
    function isCorrect(question, answer) {
        if (!isAnswered(answer)) return false;
        if (typeof assessmentQuestionCorrect === 'function') {
            try { return !!assessmentQuestionCorrect(question, makeAnswerMap(question, answer)); }
            catch (e) { /* rơi xuống cách chấm đơn giản bên dưới */ }
        }
        if (question.type === 'multiple_choice') return answer === question.correctAnswer;
        if (question.type === 'fill_blank') {
            return normalizeTextAnswer(answer) === normalizeTextAnswer(question.correctAnswer);
        }
        if (question.type === 'multiple_select' && Array.isArray(answer) && Array.isArray(question.correctAnswer)) {
            var a = answer.slice().sort().join(',');
            var b = question.correctAnswer.slice().sort().join(',');
            return a === b;
        }
        return false;
    }
    function makeAnswerMap(question, answer) {
        var map = {};
        map[question.id] = answer;
        return map;
    }
    function formatAnswer(value) {
        if (!isAnswered(value)) return '(chưa trả lời)';
        if (Array.isArray(value)) return value.map(formatAnswer).join(', ');
        if (typeof value === 'object') {
            return Object.keys(value).sort().map(function (k) {
                var label = String.fromCharCode(97 + Number(k));
                var v = value[k];
                if (v === 'true' || v === true) v = 'Đúng';
                if (v === 'false' || v === false) v = 'Sai';
                return label + ') ' + v;
            }).join(' · ');
        }
        if (value === 'true') return 'Đúng';
        if (value === 'false') return 'Sai';
        return String(value);
    }
    function optionLetter(option, index) {
        var match = String(option).trim().match(/^([A-D])\s*[.)]/);
        return match ? match[1] : String.fromCharCode(65 + index);
    }

    // ---------- sổ câu sai: dữ liệu ----------
    function wrongKey(examId, qid) { return examId + '::' + qid; }
    function masteredSet() { return new Set(lsGet(LS_WRONG_MASTERED, [])); }
    function setMastered(key, mastered) {
        var set = masteredSet();
        if (mastered) set.add(key); else set.delete(key);
        lsSet(LS_WRONG_MASTERED, Array.from(set));
        updateWrongBadge();
    }
    function recordLocalWrong(examId, examTitle, question, yourAnswer) {
        var list = lsGet(LS_WRONG_LOCAL, []);
        var key = wrongKey(examId, question.id);
        list = list.filter(function (item) { return item.key !== key; });
        list.unshift({
            key: key, examId: examId, examTitle: examTitle,
            qid: question.id, yourAnswer: yourAnswer, at: Date.now()
        });
        lsSet(LS_WRONG_LOCAL, list.slice(0, 200));
        setMastered(key, false);
        updateWrongBadge();
    }
    // Gộp câu sai từ: (a) làm đề mẫu khi chưa đăng nhập (lưu trên máy),
    // (b) lịch sử làm bài của tài khoản đang đăng nhập.
    function collectWrongAnswers() {
        var clearedAt = Number(lsGet(LS_WRONG_CLEARED, 0)) || 0;
        var map = new Map();
        lsGet(LS_WRONG_LOCAL, []).slice().reverse().forEach(function (item) {
            if (clearedAt && (item.at || 0) <= clearedAt) return;
            var q = getQuestions(item.examId).find(function (x) { return String(x.id) === String(item.qid); });
            if (!q) return;
            map.set(item.key, {
                key: item.key, examId: item.examId, examTitle: item.examTitle || item.examId,
                question: q, yourAnswer: item.yourAnswer, source: 'local', at: item.at || 0
            });
        });
        var user = getCurrentUser();
        var history = (user && Array.isArray(user.examHistory)) ? user.examHistory : [];
        history.slice().reverse().forEach(function (entry) {
            if (!entry || !entry.examId || !entry.savedAnswers) return;
            if (clearedAt && (Number(entry.id) || 0) <= clearedAt) return;
            getQuestions(entry.examId).forEach(function (q) {
                var answer = entry.savedAnswers[q.id];
                if (!isAnswered(answer) || isCorrect(q, answer)) return;
                var key = wrongKey(entry.examId, q.id);
                map.set(key, {
                    key: key, examId: entry.examId,
                    examTitle: entry.examName || entry.examId,
                    question: q, yourAnswer: answer, source: 'history',
                    at: Number(entry.id) || 0
                });
            });
        });
        return Array.from(map.values()).sort(function (a, b) { return b.at - a.at; });
    }
    function reviewSchedule() { return lsGet(LS_REVIEW_SCHEDULE, {}); }
    function saveReviewSchedule(schedule) { lsSet(LS_REVIEW_SCHEDULE, schedule); }
    // Câu chưa có lịch (sai từ trước khi có tính năng này) coi như đến hạn ngay.
    function isDue(item, schedule, todayStr) {
        var entry = (schedule || reviewSchedule())[item.key];
        if (!entry || !entry.due) return true;
        return entry.due <= (todayStr || localDateStr());
    }
    function dueWrongAnswers() {
        var mastered = masteredSet();
        var schedule = reviewSchedule();
        var today = localDateStr();
        return collectWrongAnswers().filter(function (item) {
            return !mastered.has(item.key) && isDue(item, schedule, today);
        });
    }
    function updateReviewSchedule(key, correct) {
        var schedule = reviewSchedule();
        var entry = schedule[key] || { stage: 0, due: localDateStr(), reviews: 0 };
        entry.reviews = (entry.reviews || 0) + 1;
        entry.lastReviewed = localDateStr();
        if (correct) {
            entry.stage = Math.min((entry.stage || 0) + 1, REVIEW_INTERVALS.length - 1);
            entry.due = shiftDateStr(localDateStr(), REVIEW_INTERVALS[entry.stage]);
            // Đúng ở mốc giãn 7 ngày trở lên: coi như đã thuộc hẳn.
            if (REVIEW_INTERVALS[entry.stage] >= 7) setMastered(key, true);
        } else {
            entry.stage = 0;
            entry.due = shiftDateStr(localDateStr(), REVIEW_INTERVALS[0]);
            setMastered(key, false);
        }
        schedule[key] = entry;
        saveReviewSchedule(schedule);
        return entry;
    }
    function updateWrongBadge() {
        var badge = document.getElementById('wrong-notebook-badge');
        if (!badge) return;
        // Số trên menu là số câu ĐẾN HẠN ôn hôm nay, không phải tổng câu sai,
        // để học sinh không bị ngợp.
        var due = dueWrongAnswers().length;
        badge.textContent = due > 99 ? '99+' : String(due);
        badge.classList.toggle('hidden', due === 0);
        renderStudyReminder(due);
    }

    // ---------- modal dùng chung ----------
    function ensureOverlay() {
        var overlay = document.getElementById('vlcm-plus-overlay');
        if (overlay) return overlay;
        overlay = document.createElement('div');
        overlay.id = 'vlcm-plus-overlay';
        overlay.className = 'vlp-overlay hidden';
        overlay.innerHTML =
            '<div class="vlp-panel" role="dialog" aria-modal="true" aria-labelledby="vlp-title">' +
                '<div class="vlp-head">' +
                    '<div class="vlp-head-text">' +
                        '<h3 id="vlp-title"></h3>' +
                        '<p id="vlp-subtitle"></p>' +
                    '</div>' +
                    '<button type="button" class="vlp-close" data-action="close" aria-label="Đóng">' +
                        '<i class="fa-solid fa-xmark"></i></button>' +
                '</div>' +
                '<div id="vlp-body" class="vlp-body"></div>' +
            '</div>';
        document.body.appendChild(overlay);
        overlay.addEventListener('click', onOverlayClick);
        overlay.addEventListener('input', onOverlayInput);
        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && !overlay.classList.contains('hidden')) closeOverlay();
        });
        return overlay;
    }
    function openOverlay(title, subtitle) {
        var overlay = ensureOverlay();
        document.getElementById('vlp-title').textContent = title;
        document.getElementById('vlp-subtitle').textContent = subtitle || '';
        overlay.classList.remove('hidden');
        document.body.classList.add('vlp-locked');
        return document.getElementById('vlp-body');
    }
    function closeOverlay() {
        var overlay = document.getElementById('vlcm-plus-overlay');
        if (overlay) overlay.classList.add('hidden');
        document.body.classList.remove('vlp-locked');
        state.mode = null;
    }
    window.closeVlcmPlus = closeOverlay;

    // ---------- 1. Xem đề mẫu không cần đăng nhập ----------
    function categoryLabel(meta) {
        var labels = {
            math: 'Toán', reading: 'Đọc hiểu', science: 'Khoa học',
            chemistry: 'Hóa học', physics: 'Vật lí', biology: 'Sinh học'
        };
        return meta.subjectLabel || labels[meta.category] || meta.subject || '';
    }
    function filteredExams() {
        var keyword = state.search.trim().toLowerCase();
        return getExamsMeta().filter(function (meta) {
            if (meta.hideFromList) return false;
            if (state.filter !== 'ALL' && meta.type !== state.filter) return false;
            if (keyword && String(meta.title || '').toLowerCase().indexOf(keyword) === -1) return false;
            return true; // câu hỏi chỉ tải khi học sinh bấm mở đề
        });
    }
    function renderPreviewList() {
        state.mode = 'preview-list';
        var streak = guestStreak();
        var body = openOverlay(
            'Xem đề mẫu — không cần đăng nhập',
            'Làm thử vài câu đầu của mỗi đề, chấm ngay tại chỗ. Đăng nhập để làm trọn đề và lưu điểm.' +
            (streak > 0 ? ' Chuỗi học trên máy này: ' + streak + ' ngày 🔥' : '')
        );
        var filters = ['ALL', 'TSA', 'HSA', 'THPT'].map(function (f) {
            return '<button type="button" class="vlp-chip' + (state.filter === f ? ' active' : '') +
                '" data-action="filter" data-filter="' + f + '">' +
                (f === 'ALL' ? 'Tất cả' : f) + '</button>';
        }).join('');
        var exams = filteredExams();
        var cards = exams.map(function (meta) {
            var sampleCount = 5;
            return '<button type="button" class="vlp-exam-card" data-action="open-exam" data-exam="' + esc(meta.id) + '">' +
                '<span class="vlp-exam-top">' +
                    '<span class="vlp-badge vlp-badge-' + esc(String(meta.type || '').toLowerCase()) + '">' + esc(meta.type || '') + '</span>' +
                    '<span class="vlp-badge vlp-badge-free">Miễn phí · xem ' + sampleCount + ' câu</span>' +
                '</span>' +
                '<span class="vlp-exam-title">' + esc(meta.title || meta.id) + '</span>' +
                '<span class="vlp-exam-meta">' +
                    (categoryLabel(meta) ? esc(categoryLabel(meta)) + ' · ' : '') +
                    (meta.questionsCount || getQuestions(meta.id).length) + ' câu' +
                    (meta.time ? ' · ' + meta.time + ' phút' : '') +
                '</span>' +
            '</button>';
        }).join('');
        body.innerHTML =
            '<div class="vlp-toolbar">' +
                '<div class="vlp-chips">' + filters + '</div>' +
                '<input id="vlp-search" type="search" class="vlp-search" placeholder="Tìm đề theo tên trường, môn..." value="' + esc(state.search) + '">' +
            '</div>' +
            (exams.length
                ? '<div class="vlp-exam-grid">' + cards + '</div>'
                : '<div class="vlp-empty">Chưa thấy đề nào khớp. Bạn thử xóa từ khóa tìm kiếm nhé.</div>');
        var search = document.getElementById('vlp-search');
        if (search && state.search) {
            search.focus();
            search.setSelectionRange(search.value.length, search.value.length);
        }
    }
    window.openGuestPreview = function (filter) {
        state.filter = ['TSA', 'HSA', 'THPT'].includes(filter) ? filter : 'ALL';
        state.search = '';
        renderPreviewList();
    };

    function sampleQuestions(meta) {
        var questions = getQuestions(meta.id);
        var limit = 5;
        var interactive = questions
            .map(function (q, index) { return { q: q, index: index }; })
            .filter(function (item) {
                return ['multiple_choice', 'fill_blank', 'multiple_select'].includes(item.q.type);
            });
        var picked = (interactive.length >= limit ? interactive : questions.map(function (q, index) {
            return { q: q, index: index };
        })).slice(0, limit);
        return picked;
    }
    function renderQuestion(item, context) {
        var q = item.q;
        var html = '<article class="vlp-question" data-qid="' + esc(q.id) + '">' +
            '<div class="vlp-question-head">Câu ' + (item.index + 1) +
                (context === 'wrong' ? ' · ' + esc(item.examTitle || '') : '') + '</div>' +
            '<div class="vlp-question-content">' + (q.content || '') + '</div>';
        if (Array.isArray(q.propositions) && q.propositions.length) {
            html += '<ol class="vlp-propositions">' + q.propositions.map(function (p) {
                return '<li>' + p + '</li>';
            }).join('') + '</ol>';
        }
        if ((q.type === 'multiple_choice' || q.type === 'multiple_select') && Array.isArray(q.options)) {
            html += '<div class="vlp-options">' + q.options.map(function (option, i) {
                var letter = optionLetter(option, i);
                return '<button type="button" class="vlp-option" data-action="option" ' +
                    'data-letter="' + letter + '">' + option + '</button>';
            }).join('') + '</div>';
            if (q.type === 'multiple_select') {
                html += '<button type="button" class="vlp-btn vlp-btn-primary" data-action="check-multi">Kiểm tra đáp án</button>';
            }
        } else if (q.type === 'fill_blank') {
            html += '<div class="vlp-fill-row">' +
                '<input type="text" class="vlp-fill-input" placeholder="Nhập đáp án của bạn" autocomplete="off">' +
                '<button type="button" class="vlp-btn vlp-btn-primary" data-action="check-fill">Kiểm tra</button>' +
            '</div>';
        } else {
            html += '<button type="button" class="vlp-btn" data-action="reveal">Hiện đáp án</button>';
        }
        html += '<div class="vlp-feedback hidden" aria-live="polite"></div>' +
            '<button type="button" class="vlp-report-btn" onclick="vlcmReportQuestion(\'' +
                esc(item.examId || state.examId || '') + '\', ' + esc(q.id) + ', ' + (item.index + 1) +
                ')">⚑ Báo lỗi câu này</button></article>';
        return html;
    }
    async function renderPreviewExam(examId) {
        var meta = getExamsMeta().find(function (e) { return e.id === examId; });
        if (!meta) return;
        if (!getQuestions(examId).length && typeof ensureExamQuestions === 'function') {
            openOverlay(meta.title || 'Đề mẫu', 'Đang tải câu hỏi của đề này...');
            document.getElementById('vlp-body').innerHTML =
                '<div class="vlp-empty">Đang tải đề, bạn chờ một chút nhé...</div>';
            await ensureExamQuestions(examId);
            if (state.mode !== 'preview-list' && state.mode !== null && state.examId && state.examId !== examId) return;
        }
        state.mode = 'preview-exam';
        state.examId = examId;
        state.answered = {};
        var picked = sampleQuestions(meta);
        var user = getCurrentUser();
        var body = openOverlay(
            meta.title || 'Đề mẫu',
            (meta.type || '') + ' · ' + (meta.questionsCount || getQuestions(meta.id).length) + ' câu' +
            (meta.time ? ' · ' + meta.time + ' phút' : '') +
            (' · Bạn đang xem thử ' + picked.length + ' câu đầu, đăng nhập để làm trọn đề miễn phí')
        );
        body.innerHTML =
            '<button type="button" class="vlp-back" data-action="back-list">← Chọn đề khác</button>' +
            '<div id="vlp-preview-score" class="vlp-score">Đã làm 0/' + picked.length + ' câu mẫu</div>' +
            picked.map(function (item) { return renderQuestion(item, 'preview'); }).join('') +
            '<div class="vlp-cta">' +
                '<p>' + (user
                    ? 'Muốn làm trọn đề này tính giờ như thi thật?'
                    : 'Đăng nhập (miễn phí) để làm trọn đề, lưu điểm và giữ chuỗi học tập của bạn.') + '</p>' +
                '<button type="button" class="vlp-btn vlp-btn-primary" data-action="cta-full" data-type="' + esc(meta.type || '') + '">' +
                    (user ? 'Vào phòng luyện đề' : 'Đăng nhập để làm trọn đề') + '</button>' +
            '</div>';
        body.scrollTop = 0;
        typeset(body);
    }
    function updatePreviewScore() {
        var el = document.getElementById('vlp-preview-score');
        if (!el) return;
        var values = Object.values(state.answered);
        var correct = values.filter(Boolean).length;
        var total = document.querySelectorAll('#vlp-body .vlp-question').length;
        el.textContent = 'Đã làm ' + values.length + '/' + total + ' câu mẫu · Đúng ' + correct + ' câu' +
            (values.length === total && total > 0 ? ' · Xong phần xem thử rồi, đăng nhập để làm trọn đề nhé!' : '');
    }
    function showFeedback(article, question, answer, correct) {
        var feedback = article.querySelector('.vlp-feedback');
        if (!feedback) return;
        var explanation = question.explanation
            ? '<div class="vlp-explanation">' + question.explanation + '</div>' : '';
        feedback.className = 'vlp-feedback ' + (correct ? 'is-correct' : 'is-wrong');
        feedback.innerHTML =
            '<strong>' + (correct ? 'Đúng rồi! 🎉' : 'Chưa đúng.') + '</strong> ' +
            'Đáp án đúng: <strong>' + esc(formatAnswer(question.correctAnswer)) + '</strong>' +
            (!correct && isAnswered(answer)
                ? ' · Bạn chọn: ' + esc(formatAnswer(answer)) + '. Câu này đã được lưu vào Sổ câu sai để ôn lại.'
                : '') + explanation;
        typeset(feedback);
    }
    function handleAnswer(article, question, answer, examId, examTitle) {
        var correct = isCorrect(question, answer);
        showFeedback(article, question, answer, correct);
        recordGuestStudyDay();
        if (!correct) recordLocalWrong(examId, examTitle, question, answer);
        updateReviewSchedule(wrongKey(examId, question.id), correct);
        updateWrongBadge();
        return correct;
    }

    // ---------- 2. Sổ câu sai + chuỗi học tập ----------
    function renderWrongNotebook() {
        state.mode = 'wrong';
        var mastered = masteredSet();
        var schedule = reviewSchedule();
        var all = collectWrongAnswers();
        var todo = all.filter(function (item) { return !mastered.has(item.key); });
        var due = todo.filter(function (item) { return isDue(item, schedule); });
        var done = all.filter(function (item) { return mastered.has(item.key); });
        var shown = state.wrongTab === 'due' ? due
            : state.wrongTab === 'todo' ? todo
            : state.wrongTab === 'mastered' ? done : all;
        var user = getCurrentUser();
        var body = openOverlay(
            'Sổ câu sai',
            all.length
                ? 'Hôm nay đến hạn ôn ' + due.length + ' câu · Còn ' + todo.length + ' câu chưa thuộc · Đã thuộc ' + done.length +
                  ' câu. Ôn đúng thì câu được giãn lịch 1 → 3 → 7 ngày, đúng ở mốc 7 ngày là thuộc hẳn.'
                : 'Nơi gom các câu bạn làm sai để ôn lại đến khi thuộc.'
        );
        var tabs = [
            ['due', 'Đến hạn ôn (' + due.length + ')'],
            ['todo', 'Chưa thuộc (' + todo.length + ')'],
            ['mastered', 'Đã thuộc (' + done.length + ')'],
            ['all', 'Tất cả (' + all.length + ')']
        ].map(function (tab) {
            return '<button type="button" class="vlp-chip' + (state.wrongTab === tab[0] ? ' active' : '') +
                '" data-action="wrong-tab" data-tab="' + tab[0] + '">' + tab[1] + '</button>';
        }).join('');
        var listHtml;
        if (!shown.length) {
            listHtml = '<div class="vlp-empty">' +
                (state.wrongTab === 'due' && all.length
                    ? 'Hôm nay không còn câu nào đến hạn ôn. Giỏi lắm, mai quay lại nhé! 🎉'
                    : all.length
                    ? 'Mục này đang trống.'
                    : 'Chưa có câu sai nào. Làm một đề (hoặc xem đề mẫu) rồi các câu sai sẽ tự gom vào đây.' +
                      (user ? '' : ' Đăng nhập để sổ câu sai theo cả lịch sử làm bài của bạn.')) +
                '<div class="vlp-empty-actions"><button type="button" class="vlp-btn vlp-btn-primary" data-action="open-preview">Xem đề mẫu</button></div>' +
            '</div>';
        } else {
            listHtml = shown.map(function (item, i) {
                var isMastered = mastered.has(item.key);
                var questions = getQuestions(item.examId);
                var index = questions.findIndex(function (q) { return String(q.id) === String(item.question.id); });
                return '<div class="vlp-wrong-item" data-key="' + esc(item.key) + '">' +
                    renderQuestion({ q: item.question, index: index >= 0 ? index : i, examTitle: item.examTitle, examId: item.examId }, 'wrong') +
                    '<div class="vlp-wrong-meta">' +
                        '<span>Bạn đã chọn: <strong>' + esc(formatAnswer(item.yourAnswer)) + '</strong></span>' +
                        '<span>Đáp án đúng: <strong>' + esc(formatAnswer(item.question.correctAnswer)) + '</strong></span>' +
                        (isMastered ? '<span class="vlp-badge vlp-badge-free">Đã thuộc</span>'
                            : schedule[item.key] && schedule[item.key].due
                                ? '<span>Ôn lại: <strong>' + esc(schedule[item.key].due.split('-').reverse().join('/')) + '</strong></span>'
                                : '<span>Đến hạn ôn hôm nay</span>') +
                    '</div>' +
                    '<div class="vlp-wrong-actions">' +
                        '<button type="button" class="vlp-btn" data-action="toggle-mastered" data-key="' + esc(item.key) + '">' +
                            (isMastered ? 'Ôn lại câu này' : 'Đánh dấu đã thuộc') + '</button>' +
                        (item.source === 'local'
                            ? '<button type="button" class="vlp-btn vlp-btn-danger" data-action="delete-wrong" data-key="' + esc(item.key) + '">Xóa khỏi sổ</button>'
                            : '') +
                    '</div>' +
                '</div>';
            }).join('');
        }
        body.innerHTML = '<div class="vlp-toolbar"><div class="vlp-chips">' + tabs + '</div>' +
            (all.length
                ? '<button type="button" class="vlp-btn vlp-btn-danger" data-action="delete-all-wrong">🗑 Xóa tất cả câu sai</button>'
                : '') +
            '</div>' + listHtml +
            '<div id="vlp-question-reports"></div>';
        renderQuestionReportsForAdmin();
        typeset(body);
        updateWrongBadge();
    }
    window.openWrongNotebook = async function () {
        state.wrongTab = 'due';
        if (typeof ensureAllExamQuestions === 'function') {
            var user = getCurrentUser();
            var historyIds = (user && Array.isArray(user.examHistory) ? user.examHistory : [])
                .map(function (entry) { return entry && entry.examId; }).filter(Boolean);
            var localIds = lsGet(LS_WRONG_LOCAL, []).map(function (item) { return item.examId; });
            var ids = Array.from(new Set(historyIds.concat(localIds)));
            if (ids.length) {
                openOverlay('Sổ câu sai', 'Đang gom các câu bạn đã làm sai...');
                document.getElementById('vlp-body').innerHTML =
                    '<div class="vlp-empty">Đang tải sổ câu sai, bạn chờ một chút nhé...</div>';
                await ensureAllExamQuestions(ids);
            }
        }
        renderWrongNotebook();
    };

    function activityDaySet() {
        var days = new Set(lsGet(LS_GUEST_DAYS, []));
        var user = getCurrentUser();
        if (user) {
            if (user.lastExamDate) days.add(String(user.lastExamDate));
            (Array.isArray(user.examHistory) ? user.examHistory : []).forEach(function (entry) {
                var ts = Number(entry && entry.id);
                if (ts > 0) days.add(localDateStr(new Date(ts)));
            });
        }
        return days;
    }
    // Mốc màu lửa chuỗi: 1 cam, 7 đỏ, 14 hồng tím, 30 xanh dương, 60 xanh ngọc, 100 vàng kim
    var STREAK_TIERS = [
        { days: 100, color: '#f59e0b', name: 'Lửa vàng kim' },
        { days: 60, color: '#14b8a6', name: 'Lửa xanh ngọc' },
        { days: 30, color: '#2563eb', name: 'Lửa xanh dương' },
        { days: 14, color: '#d946ef', name: 'Lửa hồng tím' },
        { days: 7, color: '#dc2626', name: 'Lửa đỏ' },
        { days: 1, color: '#ea580c', name: 'Lửa cam' }
    ];
    window.vlcmStreakTier = function (days) {
        for (var i = 0; i < STREAK_TIERS.length; i++) if (days >= STREAK_TIERS[i].days) return STREAK_TIERS[i];
        return { days: 0, color: '#9ca3af', name: '' };
    };
    function mixHex(hex, target, ratio) {
        var n = parseInt(hex.slice(1), 16), m = parseInt(target.slice(1), 16);
        var ch = function (shift) {
            var a = (n >> shift) & 255, b = (m >> shift) & 255;
            return Math.round(a + (b - a) * ratio);
        };
        return '#' + [16, 8, 0].map(function (shift) { return ch(shift).toString(16).padStart(2, '0'); }).join('');
    }
    function flameSvg(color, big, days) {
        var light = mixHex(color, '#ffffff', .3);
        var dark = mixHex(color, '#000000', .28);
        var core = mixHex(color, '#ffffff', .82);
        var sparks = big
            ? '<circle cx="14" cy="46" r="2.6" fill="' + light + '"/><circle cx="88" cy="38" r="2.2" fill="' + light + '"/>' +
              '<circle cx="82" cy="72" r="1.8" fill="' + core + '"/><circle cx="18" cy="82" r="1.8" fill="' + core + '"/>'
            : '';
        var face = '';
        var blush = '<ellipse cx="35" cy="95" rx="4.4" ry="2.6" fill="#fb7185" opacity=".65"/><ellipse cx="65" cy="95" rx="4.4" ry="2.6" fill="#fb7185" opacity=".65"/>';
        if (days >= 100) { // mắt ngôi sao
            var star = function (cx) { return '<path d="M' + cx + ' 81 l2.2 4.6 5 .7 -3.6 3.5 .9 5 -4.5 -2.4 -4.5 2.4 .9 -5 -3.6 -3.5 5 -.7 Z" fill="#f59e0b" stroke="#92400e" stroke-width="1"/>'; };
            face = star(42) + star(58) + '<path d="M44 97 Q50 104 56 97 Q50 100 44 97" fill="#7f1d1d"/>' + blush;
        } else if (days >= 60) { // khóc hạnh phúc
            face = '<path d="M37 90 Q42 84 47 90" fill="none" stroke="#1f2937" stroke-width="3" stroke-linecap="round"/>' +
                '<path d="M53 90 Q58 84 63 90" fill="none" stroke="#1f2937" stroke-width="3" stroke-linecap="round"/>' +
                '<path d="M35 92 q-3 7 0 10 q3 -3 0 -10" fill="#38bdf8"/><path d="M65 92 q3 7 0 10 q-3 -3 0 -10" fill="#38bdf8"/>' +
                '<path d="M44 97 Q50 104 56 97 Q50 100 44 97" fill="#7f1d1d"/>' + blush;
        } else if (days >= 30) { // ngầu kính râm
            face = '<path d="M31 84 h38 l-3 11 a5 5 0 0 1 -5 4 h-4 a5 5 0 0 1 -5 -4 l-1 -3 h-2 l-1 3 a5 5 0 0 1 -5 4 h-4 a5 5 0 0 1 -5 -4 Z" fill="#111827"/>' +
                '<path d="M36 87 l6 0 M54 87 l6 0" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/>' +
                '<path d="M45 102 Q50 105 55 102" fill="none" stroke="#1f2937" stroke-width="2.6" stroke-linecap="round"/>';
        } else if (days >= 14) { // mắt trái tim
            var heart = function (cx) { return '<path d="M' + cx + ' 93 C' + (cx - 7) + ' 86 ' + (cx - 3) + ' 80 ' + cx + ' 85 C' + (cx + 3) + ' 80 ' + (cx + 7) + ' 86 ' + cx + ' 93 Z" fill="#e11d48"/>'; };
            face = heart(42) + heart(58) + '<path d="M45 97 Q50 102 55 97" fill="none" stroke="#1f2937" stroke-width="2.6" stroke-linecap="round"/>' + blush;
        } else if (days >= 7) { // tức giận quyết tâm
            face = '<path d="M36 82 L47 87 M64 82 L53 87" stroke="#1f2937" stroke-width="3.2" stroke-linecap="round"/>' +
                '<ellipse class="fl-eye" cx="42" cy="91" rx="3.2" ry="4.2" fill="#1f2937"/><ellipse class="fl-eye" cx="58" cy="91" rx="3.2" ry="4.2" fill="#1f2937"/>' +
                '<path d="M44 102 Q50 98 56 102" fill="none" stroke="#1f2937" stroke-width="2.8" stroke-linecap="round"/>' +
                '<path d="M70 74 l4 -4 M74 78 l5 -1" stroke="#dc2626" stroke-width="2.6" stroke-linecap="round"/>';
        } else { // đáng yêu mặc định
            face = '<ellipse class="fl-eye" cx="42" cy="88" rx="3.4" ry="4.6" fill="#1f2937"/><ellipse class="fl-eye" cx="58" cy="88" rx="3.4" ry="4.6" fill="#1f2937"/>' +
                '<circle cx="43.2" cy="86.4" r="1.2" fill="#fff"/><circle cx="59.2" cy="86.4" r="1.2" fill="#fff"/>' +
                '<path d="M45 96 Q50 101 55 96" fill="none" stroke="#1f2937" stroke-width="2.6" stroke-linecap="round"/>' + blush;
        }
        return '<svg class="vlp-flame-svg" viewBox="0 0 100 124" aria-hidden="true">' +
            '<defs><linearGradient id="vlpFlameGrad" x1="0" y1="0" x2="0" y2="1">' +
            '<stop offset="0%" stop-color="' + light + '"/><stop offset="55%" stop-color="' + color + '"/>' +
            '<stop offset="100%" stop-color="' + dark + '"/></linearGradient></defs>' + sparks +
            '<path class="fl-outer" fill="url(#vlpFlameGrad)" d="M50 0 C56 16 66 24 74 38 C86 54 92 70 88 90 C84 110 68 122 50 122 C32 122 16 110 12 90 C9 74 15 60 24 48 C25 58 29 64 34 66 C31 50 33 36 40 26 C41 36 44 42 47 44 C45 28 46 12 50 0 Z"/>' +
            '<path class="fl-mid" fill="' + light + '" opacity=".85" d="M50 30 C55 43 65 50 71 63 C77 76 76 94 67 105 C61 113 55 116 50 116 C39 116 29 106 27 91 C26 79 30 69 36 60 C37 67 40 71 43 72 C41 58 44 42 50 30 Z"/>' +
            '<path class="fl-inner" fill="' + core + '" d="M50 64 C54 73 60 79 61 90 C62 102 57 111 50 111 C43 111 38 102 39 90 C40 80 45 73 50 64 Z"/>' +
            '<g class="fl-face">' + face + '</g></svg>';
    }
    window.vlcmApplyStreakTier = function () {
        var user = getCurrentUser();
        var days = user ? (user.streak || 0) : guestStreak();
        var tier = window.vlcmStreakTier(days);
        var icon = document.getElementById('streak-icon');
        if (icon) {
            icon.style.color = tier.color;
            icon.innerHTML = days > 0 ? flameSvg(tier.color, false, days) : '<i class="fa-solid fa-fire-flame-curved"></i>';
            icon.title = tier.name ? tier.name + ' · chuỗi ' + days + ' ngày' : '';
        }
        var teacherBox = document.getElementById('vlcm-streak-teacher');
        if (teacherBox) {
            var showTeacher = isTeacherAccount();
            teacherBox.classList.toggle('hidden', !showTeacher);
            teacherBox.classList.toggle('flex', showTeacher);
        }
        var count = document.getElementById('streak-days-count');
        if (count && days > 0) count.parentElement.style.color = tier.color;
    };
    function isTeacherAccount() {
        var email = String((typeof currentSessionEmail !== 'undefined' && currentSessionEmail) || '').toLowerCase();
        var user = getCurrentUser();
        return email === 'trhuyvan270809@gmail.com' || !!(user && (user.isAdmin || user.role === 'admin' || user.role === 'teacher'));
    }
    window.vlcmTeacherSetStreak = function () {
        if (!isTeacherAccount()) return;
        var input = document.getElementById('vlcm-streak-input');
        var days = Math.max(0, Math.min(999, parseInt(input && input.value, 10) || 0));
        var user = getCurrentUser(); if (!user) return;
        user.streak = days;
        user.lastExamDate = days > 0 ? localDateStr() : null;
        if (typeof currentUser !== 'undefined' && currentUser) { currentUser.streak = days; currentUser.lastExamDate = user.lastExamDate; }
        var count = document.getElementById('streak-days-count');
        if (count) count.innerText = days;
        try {
            var users = JSON.parse(localStorage.getItem('yaecute_users') || '{}') || {};
            var email = (typeof currentSessionEmail !== 'undefined' && currentSessionEmail) || '';
            if (email) { users[email] = Object.assign({}, users[email] || {}, user); localStorage.setItem('yaecute_users', JSON.stringify(users)); }
            if (email && typeof FIREBASE_DB_URL !== 'undefined') {
                var key = typeof vlcmSafeKey === 'function' ? vlcmSafeKey(email) : email.replace(/[.#$\[\]]/g, '_');
                fetch(FIREBASE_DB_URL + '/users/' + encodeURIComponent(key) + '.json', {
                    method: 'PATCH', headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ streak: days, lastExamDate: user.lastExamDate })
                }).catch(function () {});
            }
        } catch (e) {}
        window.vlcmApplyStreakTier();
        renderStreakWeek();
        toast('Đã đặt chuỗi ' + days + ' ngày để test 🔥');
        window.vlcmStreakMilestone(days);
    };
    window.vlcmStreakMilestone = function (days) {
        var tier = STREAK_TIERS.find(function (t) { return t.days === days; });
        if (!tier) return;
        var old = document.getElementById('vlp-milestone'); if (old) old.remove();
        var sparks = '';
        for (var i = 0; i < 44; i++) {
            var angle = Math.random() * Math.PI * 2, dist = 150 + Math.random() * 260;
            sparks += '<span class="vlp-burst-spark" style="color:' + tier.color + ';background:' + tier.color + ';--bx:' + Math.round(Math.cos(angle) * dist) + 'px;--by:' + Math.round(Math.sin(angle) * dist - 70) + 'px;animation-delay:' + (0.25 + Math.random() * 0.35) + 's"></span>';
        }
        var el = document.createElement('div');
        el.id = 'vlp-milestone'; el.className = 'vlp-milestone';
        var embers = '';
        for (var j = 0; j < 34; j++) {
            var size = 4 + Math.random() * 8;
            embers += '<span class="vlp-ember" style="width:' + size + 'px;height:' + size + 'px;background:' + tier.color + ';box-shadow:0 0 10px ' + tier.color + ';--ex:' + Math.round(Math.random() * 180 - 90) + 'px;animation-delay:' + (Math.random() * 2.2) + 's;animation-duration:' + (1.7 + Math.random() * 1.4) + 's"></span>';
        }
        el.innerHTML = sparks + embers + '<div class="vlp-milestone-card">' +
            '<div class="vlp-milestone-flame" style="color:' + tier.color + ';--flame-glow:' + tier.color + '"><span class="vlp-milestone-glow"></span>' + flameSvg(tier.color, true, days) + '</div>' +
            '<div class="vlp-milestone-days">' + days + ' ngày</div>' +
            '<div class="vlp-milestone-text">Chuỗi học tập của bạn đã lên <strong>' + tier.name + '</strong>! Giữ lửa mỗi ngày nhé 🔥</div>' +
            '<button type="button" class="vlp-milestone-btn" onclick="document.getElementById(\'vlp-milestone\').remove()">Tuyệt vời!</button></div>';
        el.addEventListener('click', function (e) { if (e.target === el) el.remove(); });
        document.body.appendChild(el);
        setTimeout(function () { if (el.parentNode) el.remove(); }, 9000);
    };
    function renderStreakWeek() {
        var host = document.getElementById('vlcm-streak-week');
        if (!host) return;
        var days = activityDaySet();
        if (window.vlcmApplyStreakTier) window.vlcmApplyStreakTier();
        var today = localDateStr();
        var now = new Date();
        var mondayOffset = (now.getDay() + 6) % 7; // Thứ 2 = 0
        var monday = shiftDateStr(today, -mondayOffset);
        var labels = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
        var dots = labels.map(function (label, i) {
            var dateStr = shiftDateStr(monday, i);
            var cls = 'vlp-day' + (days.has(dateStr) ? ' done' : '') + (dateStr === today ? ' today' : '');
            return '<span class="' + cls + '" title="' + dateStr + '">' +
                '<span class="vlp-day-dot">' + (days.has(dateStr) ? '✓' : '') + '</span>' + label + '</span>';
        }).join('');
        host.innerHTML =
            '<div class="vlp-week">' + dots + '</div>' +
            '<div class="vlp-streak-note">' + (days.has(today)
                ? 'Hôm nay bạn đã học rồi, giữ lửa nhé! 🔥'
                : 'Hôm nay chưa làm bài — làm 1 đề mẫu cũng tính chuỗi.') + '</div>';
    }

    // ---------- báo lỗi câu hỏi ----------
    window.vlcmReportQuestion = async function (examId, questionId, questionNumber) {
        var reason = window.prompt(
            'Câu ' + questionNumber + ' có lỗi gì vậy bạn? (sai đáp án, thiếu lời giải, lỗi hiển thị...)',
            '');
        if (reason === null) return;
        reason = String(reason || '').trim().slice(0, 500) || 'Học sinh báo câu này có lỗi (không ghi chi tiết).';
        var email = (typeof currentSessionEmail !== 'undefined' && currentSessionEmail) || 'khach';
        try {
            if (typeof FIREBASE_DB_URL === 'undefined' || FIREBASE_DB_URL.includes('DAN_LINK')) throw new Error('no-db');
            var res = await fetch(FIREBASE_DB_URL + '/questionReports.json', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    examId: String(examId || ''), questionId: questionId,
                    questionNumber: questionNumber, reason: reason,
                    email: email, createdAt: Date.now(), status: 'new'
                })
            });
            if (!res.ok) throw new Error('report-' + res.status);
            toast('Đã gửi báo lỗi cho cô. Cảm ơn bạn nhiều! 💙');
        } catch (e) {
            toast('Chưa gửi được báo lỗi, bạn kiểm tra mạng rồi thử lại nhé.', 'error');
        }
    };
    async function renderQuestionReportsForAdmin() {
        var host = document.getElementById('vlp-question-reports');
        if (!host) return;
        var email = String((typeof currentSessionEmail !== 'undefined' && currentSessionEmail) || '').toLowerCase();
        if (email !== 'trhuyvan270809@gmail.com') { host.innerHTML = ''; return; }
        try {
            var result = await vlcmFetchJsonCached(FIREBASE_DB_URL + '/questionReports.json');
            var reports = Object.entries(result.data || {})
                .map(function (entry) { return Object.assign({ id: entry[0] }, entry[1]); })
                .sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); })
                .slice(0, 30);
            if (!reports.length) {
                host.innerHTML = '<div class="vlp-empty">Chưa có học sinh nào báo lỗi câu hỏi.</div>';
                return;
            }
            host.innerHTML = '<h3 class="vlp-reports-title">⚑ Báo lỗi câu hỏi (' + reports.length + ' mới nhất)</h3>' +
                reports.map(function (r) {
                    return '<div class="vlp-report-item"><strong>' + esc(r.examId) + ' · Câu ' +
                        esc(r.questionNumber || r.questionId) + '</strong> — ' + esc(r.reason) +
                        '<br><small>' + esc(r.email || '') + ' · ' +
                        new Date(r.createdAt || Date.now()).toLocaleString('vi-VN') + '</small></div>';
                }).join('');
        } catch (e) {
            host.innerHTML = '<div class="vlp-empty">Chưa tải được danh sách báo lỗi.</div>';
        }
    }

    // ---------- nhắc học mỗi ngày ----------
    function renderStudyReminder(dueCount) {
        var host = document.getElementById('vlcm-study-reminder');
        if (!host) return;
        var studiedToday = activityDaySet().has(localDateStr());
        // Sổ câu sai chỉ để ở Lịch sử làm bài, không hiện ở khối chuỗi.
        var due = 0;
        if (studiedToday) { host.innerHTML = ''; return; }
        var canNotify = 'Notification' in window && Notification.permission === 'default';
        host.innerHTML =
            '<div class="vlp-reminder">' +
                '<p>' + (due
                    ? '📚 Hôm nay có <strong>' + due + ' câu</strong> đến hạn ôn lại.'
                    : '🔥 Hôm nay bạn chưa học. Làm 1 đề mẫu cũng giữ được chuỗi!') + '</p>' +
                '<div class="vlp-reminder-actions">' +
                    (due
                        ? '<button type="button" class="vlp-btn vlp-btn-primary" onclick="openWrongNotebook()">Ôn ngay</button>'
                        : '<button type="button" class="vlp-btn vlp-btn-primary" onclick="openGuestPreview(\'ALL\')">Làm đề mẫu</button>') +
                    (canNotify
                        ? '<button type="button" class="vlp-btn" onclick="vlcmEnableStudyReminder()">Bật nhắc học</button>'
                        : '') +
                '</div>' +
            '</div>';
    }
    window.vlcmEnableStudyReminder = async function () {
        if (!('Notification' in window)) {
            toast('Trình duyệt này chưa hỗ trợ thông báo, bạn ghé web mỗi ngày nhé!');
            return;
        }
        var permission = await Notification.requestPermission();
        lsSet(LS_REMINDER, { enabled: permission === 'granted', at: Date.now() });
        if (permission === 'granted') {
            toast('Đã bật nhắc học! Mở web là mình nhắc câu đến hạn ôn.');
            maybeNotifyDueReviews(true);
        } else {
            toast('Chưa bật được thông báo, mình vẫn nhắc ngay trong web nhé.');
        }
        renderStudyReminder();
    };
    // Thông báo chỉ hiện khi học sinh mở web (web tĩnh không có máy chủ
    // đẩy thông báo lúc đóng trang) — mỗi ngày nhắc tối đa một lần.
    function maybeNotifyDueReviews(force) {
        try {
            if (!('Notification' in window) || Notification.permission !== 'granted') return;
            var reminder = lsGet(LS_REMINDER, {});
            if (!force && reminder.lastNotified === localDateStr()) return;
            var due = 0;
            var studiedToday = activityDaySet().has(localDateStr());
            if (studiedToday) return;
            new Notification('VLCM — đến giờ ôn bài rồi!', {
                body: due
                    ? 'Hôm nay có ' + due + ' câu đến hạn ôn lại trong Sổ câu sai.'
                    : 'Hôm nay bạn chưa học, làm một đề mẫu để giữ chuỗi nhé!',
                icon: 'icon-192.png'
            });
            reminder.lastNotified = localDateStr();
            lsSet(LS_REMINDER, reminder);
        } catch (e) {}
    }

    // ---------- Hộp công cụ nổi: bấm tỏa ra Gia sư AI + Vẽ đồ thị ----------
    window.toggleVlcmTools = function (event) {
        if (event) event.stopPropagation();
        var menu = document.getElementById('vlcm-tools-menu');
        var icon = document.getElementById('vlcm-tools-fab-icon');
        if (!menu) return;
        var open = menu.classList.toggle('open');
        menu.setAttribute('aria-hidden', open ? 'false' : 'true');
        if (icon) icon.className = 'fa-solid ' + (open ? 'fa-xmark' : 'fa-toolbox') + ' sparkle-icon';
    };
    window.vlcmToolChoose = function (tool) {
        var menu = document.getElementById('vlcm-tools-menu');
        var icon = document.getElementById('vlcm-tools-fab-icon');
        if (menu) { menu.classList.remove('open'); menu.setAttribute('aria-hidden', 'true'); }
        if (icon) icon.className = 'fa-solid fa-toolbox sparkle-icon';
        if (tool === 'ai' && typeof toggleGeminiChat === 'function') toggleGeminiChat();
        if (tool === 'graph' && typeof openGraphPlotter === 'function') openGraphPlotter();
        if (tool === 'lab' && typeof openLabToolbox === 'function') openLabToolbox();
    };
    document.addEventListener('click', function (event) {
        var menu = document.getElementById('vlcm-tools-menu');
        if (!menu || !menu.classList.contains('open')) return;
        if (menu.contains(event.target)) return;
        var fab = document.getElementById('vlcm-tools-fab');
        if (fab && fab.contains(event.target)) return;
        window.vlcmToolChoose('');
    });

    // ---------- 3. Gia sư AI: nhắc API key nhẹ nhàng ----------
    var aiNoticeDismissed = false;
    window.vlcmShowAiKeyNotice = function () {
        var panel = document.getElementById('gemini-chat-panel');
        if (!panel || aiNoticeDismissed) return;
        if (document.getElementById('vlcm-ai-key-notice')) return;
        var notice = document.createElement('div');
        notice.id = 'vlcm-ai-key-notice';
        notice.className = 'vlp-ai-notice';
        notice.innerHTML =
            '<p>Gia sư AI dùng <strong>Gemini API key miễn phí của riêng bạn</strong>. ' +
            'Key chỉ lưu trên máy này, VLCM không nhận được key của bạn.</p>' +
            '<div class="vlp-ai-notice-actions">' +
                '<button type="button" class="vlp-btn vlp-btn-primary" id="vlcm-ai-key-open">Nhập key</button>' +
                '<button type="button" class="vlp-btn" id="vlcm-ai-key-later">Để sau</button>' +
            '</div>';
        var messages = document.getElementById('gemini-messages');
        if (messages && messages.parentNode === panel) panel.insertBefore(notice, messages);
        else panel.appendChild(notice);
        document.getElementById('vlcm-ai-key-open').addEventListener('click', function () {
            notice.remove();
            if (typeof toggleGeminiKeyBox === 'function') toggleGeminiKeyBox(true);
        });
        document.getElementById('vlcm-ai-key-later').addEventListener('click', function () {
            aiNoticeDismissed = true;
            notice.remove();
        });
    };

    // ---------- sự kiện trong modal ----------
    function currentQuestionFromArticle(article) {
        var qid = article && article.getAttribute('data-qid');
        var examId = state.mode === 'preview-exam'
            ? state.examId
            : (article.closest('.vlp-wrong-item') || {}).dataset
                ? String(article.closest('.vlp-wrong-item').dataset.key || '').split('::')[0]
                : null;
        var question = getQuestions(examId).find(function (q) { return String(q.id) === String(qid); });
        return { examId: examId, question: question };
    }
    function examTitleOf(examId) {
        var meta = getExamsMeta().find(function (e) { return e.id === examId; });
        return meta ? (meta.title || examId) : examId;
    }
    function markOptions(article, question, chosenLetters) {
        article.querySelectorAll('.vlp-option').forEach(function (btn) {
            var letter = btn.getAttribute('data-letter');
            btn.classList.toggle('selected', chosenLetters.includes(letter));
            var correctLetters = Array.isArray(question.correctAnswer)
                ? question.correctAnswer : [question.correctAnswer];
            if (correctLetters.includes(letter)) btn.classList.add('correct');
            else if (chosenLetters.includes(letter)) btn.classList.add('wrong');
        });
    }
    function afterAnswer(article, question, answer) {
        var found = currentQuestionFromArticle(article);
        var correct = handleAnswer(article, question, answer, found.examId, examTitleOf(found.examId));
        if (state.mode === 'preview-exam') {
            state.answered[question.id] = correct;
            updatePreviewScore();
        }
        if (state.mode === 'wrong' && correct) {
            toast('Đúng rồi! Câu này đã chuyển sang “Đã thuộc”.');
        }
        renderStreakWeek();
        return correct;
    }
    function onOverlayClick(event) {
        if (event.target.id === 'vlcm-plus-overlay') { closeOverlay(); return; }
        var target = event.target.closest('[data-action]');
        if (!target) return;
        var action = target.getAttribute('data-action');
        var article = target.closest('.vlp-question');

        if (action === 'close') closeOverlay();
        else if (action === 'filter') { state.filter = target.getAttribute('data-filter'); renderPreviewList(); }
        else if (action === 'open-exam') renderPreviewExam(target.getAttribute('data-exam'));
        else if (action === 'back-list') renderPreviewList();
        else if (action === 'open-preview') window.openGuestPreview('ALL');
        else if (action === 'wrong-tab') { state.wrongTab = target.getAttribute('data-tab'); renderWrongNotebook(); }
        else if (action === 'toggle-mastered') {
            var key = target.getAttribute('data-key');
            setMastered(key, !masteredSet().has(key));
            renderWrongNotebook();
        }
        else if (action === 'delete-all-wrong') {
            if (!window.confirm('Xóa tất cả câu sai khỏi sổ?\n\nLịch sử làm bài và điểm số của bạn vẫn giữ nguyên, chỉ sổ câu sai được làm trống. Các câu sai từ nay về sau vẫn được gom lại như thường.')) return;
            lsSet(LS_WRONG_CLEARED, Date.now());
            lsSet(LS_WRONG_LOCAL, []);
            lsSet(LS_WRONG_MASTERED, []);
            lsSet(LS_REVIEW_SCHEDULE, {});
            renderWrongNotebook();
        }
        else if (action === 'delete-wrong') {
            var delKey = target.getAttribute('data-key');
            lsSet(LS_WRONG_LOCAL, lsGet(LS_WRONG_LOCAL, []).filter(function (item) { return item.key !== delKey; }));
            renderWrongNotebook();
        }
        else if (action === 'cta-full') {
            closeOverlay();
            if (getCurrentUser() && typeof switchView === 'function') {
                var type = target.getAttribute('data-type');
                switchView(type === 'HSA' ? 'exam-hsa-list' : type === 'THPT' ? 'exam-school-list' : 'exam-list');
            } else {
                if (typeof switchAuth === 'function') switchAuth('login');
                var email = document.getElementById('login-email');
                if (email) setTimeout(function () { email.focus(); }, 250);
            }
        }
        else if (action === 'option' && article) {
            var found = currentQuestionFromArticle(article);
            if (!found.question) return;
            if (found.question.type === 'multiple_select') {
                target.classList.toggle('selected');
                return;
            }
            if (article.dataset.done === '1') return;
            article.dataset.done = '1';
            var letter = target.getAttribute('data-letter');
            markOptions(article, found.question, [letter]);
            afterAnswer(article, found.question, letter);
        }
        else if (action === 'check-multi' && article) {
            if (article.dataset.done === '1') return;
            var foundMulti = currentQuestionFromArticle(article);
            if (!foundMulti.question) return;
            var chosen = Array.from(article.querySelectorAll('.vlp-option.selected'))
                .map(function (btn) { return btn.getAttribute('data-letter'); });
            if (!chosen.length) { toast('Bạn chọn ít nhất một đáp án trước nhé!'); return; }
            article.dataset.done = '1';
            markOptions(article, foundMulti.question, chosen);
            afterAnswer(article, foundMulti.question, chosen);
        }
        else if (action === 'check-fill' && article) {
            if (article.dataset.done === '1') return;
            var foundFill = currentQuestionFromArticle(article);
            var input = article.querySelector('.vlp-fill-input');
            if (!foundFill.question || !input) return;
            if (!input.value.trim()) { toast('Bạn nhập đáp án trước nhé!'); input.focus(); return; }
            article.dataset.done = '1';
            input.disabled = true;
            afterAnswer(article, foundFill.question, input.value.trim());
        }
        else if (action === 'reveal' && article) {
            var foundReveal = currentQuestionFromArticle(article);
            if (!foundReveal.question) return;
            article.dataset.done = '1';
            target.disabled = true;
            var feedback = article.querySelector('.vlp-feedback');
            feedback.className = 'vlp-feedback is-correct';
            feedback.innerHTML = 'Đáp án đúng: <strong>' + esc(formatAnswer(foundReveal.question.correctAnswer)) + '</strong>' +
                (foundReveal.question.explanation
                    ? '<div class="vlp-explanation">' + foundReveal.question.explanation + '</div>' : '');
            typeset(feedback);
            recordGuestStudyDay();
            renderStreakWeek();
        }
    }
    function onOverlayInput(event) {
        if (event.target.id !== 'vlp-search') return;
        state.search = event.target.value;
        renderPreviewList();
    }

    // ---------- khởi tạo ----------
    function init() {
        // Lời chào đúng người: máy đã từng đăng nhập mới là “quay lại”.
        var welcome = document.getElementById('auth-welcome-title');
        if (welcome) {
            var remembered = '';
            try { remembered = localStorage.getItem('vlcm_remember_email') || ''; } catch (e) {}
            welcome.textContent = remembered ? 'CHÀO MỪNG QUAY LẠI' : 'CHÀO MỪNG ĐẾN VỚI VLCM';
        }
        renderStreakWeek();
        updateWrongBadge();
        maybeNotifyDueReviews(false);
        if (window.location && window.location.hash === '#de-mau') {
            setTimeout(function () { window.openGuestPreview('ALL'); }, 350);
        }
        // Đăng nhập/đăng xuất không tải lại trang: theo dõi đổi tài khoản
        // để vẽ lại chuỗi học + số câu sai của đúng người. Câu hỏi tải nền
        // xong cũng cập nhật lại số câu đến hạn.
        var lastLoadedCount = -1;
        setInterval(function () {
            var email = (typeof currentSessionEmail !== 'undefined' && currentSessionEmail) || null;
            var loaded = typeof examQuestionsLoadedCount === 'function' ? examQuestionsLoadedCount() : 0;
            if (email !== state.lastSeenEmail || loaded !== lastLoadedCount) {
                state.lastSeenEmail = email;
                lastLoadedCount = loaded;
                renderStreakWeek();
                updateWrongBadge();
            }
        }, 3000);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();

    // Mở ra để kiểm thử logic (không ảnh hưởng giao diện).
    window.renderStreakWeek = renderStreakWeek;
    window.VLCMPlus = {
        localDateStr: localDateStr,
        shiftDateStr: shiftDateStr,
        calcStreak: calcStreak,
        isCorrect: isCorrect,
        formatAnswer: formatAnswer,
        collectWrongAnswers: collectWrongAnswers,
        sampleQuestions: sampleQuestions,
        updateReviewSchedule: updateReviewSchedule,
        dueWrongAnswers: dueWrongAnswers,
        REVIEW_INTERVALS: REVIEW_INTERVALS
    };
})();

// Trang trí Noel đã gỡ 23/12 theo yêu cầu Alice (vướng góc màn hình).
(function () { return;
    function initNoel() {
        if (document.getElementById('vlcm-noel-snow')) return;
        var snow = document.createElement('div'); snow.id = 'vlcm-noel-snow';
        var flakes = '';
        for (var i = 0; i < 26; i++) {
            var size = 3 + Math.random() * 6;
            flakes += '<i style="left:' + (Math.random() * 100) + '%;width:' + size + 'px;height:' + size +
                'px;--drift:' + Math.round(Math.random() * 60 - 30) + 'px;animation-duration:' +
                (9 + Math.random() * 7) + 's;animation-delay:-' + (Math.random() * 12) + 's;opacity:' +
                (0.45 + Math.random() * 0.55) + '"></i>';
        }
        snow.innerHTML = flakes;
        var colors = ['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#ec4899', '#facc15'];
        var lights = document.createElement('div'); lights.id = 'vlcm-noel-lights';
        var bulbs = '';
        for (var j = 0; j < 22; j++) {
            var c = colors[j % colors.length];
            bulbs += '<i style="background:' + c + ';box-shadow:0 0 7px ' + c + ';animation-delay:' + (j * 0.09) + 's"></i>';
        }
        lights.innerHTML = bulbs;
        var tree = document.createElement('div'); tree.id = 'vlcm-noel-tree'; tree.textContent = '🎄';
        var santa = document.createElement('div'); santa.id = 'vlcm-noel-santa'; santa.textContent = '🎅';
        document.body.appendChild(snow); document.body.appendChild(lights);
        document.body.appendChild(tree); document.body.appendChild(santa);
        // Tab ẩn thì dừng mọi animation trang trí cho đỡ tốn CPU.
        document.addEventListener('visibilitychange', function () {
            document.body.classList.toggle('vlcm-anim-paused', document.hidden);
        });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initNoel);
    else initNoel();
})();
