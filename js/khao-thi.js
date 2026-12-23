// ============================================================
// KHẢO THÍ — ĐẠI HỘI THI THỬ TOÀN QUỐC VLCM
// Giáo viên tạo kỳ khảo thí (chọn đề từ ngân hàng TSA ghép 3 phần /
// HSA / THPT, lịch đăng ký + giờ thi), học sinh đăng ký, đến giờ vào
// thi bằng cơ chế thi hiện có, nộp bài ghi điểm vào bảng xếp hạng
// toàn quốc của kỳ đó.
// Dữ liệu Firebase: leaderboard/_mockExams/<id> {thông tin kỳ, registrations,
// results}; đăng ký quan tâm khi chưa có kỳ: leaderboard/_mockExamInterest.
// Rules hiện tại đang mở; database.rules.json đã bổ sung nhánh
// leaderboard/_mockExams và leaderboard/_mockExamInterest cho đợt khóa
// bảo mật sau này (đặt dưới leaderboard vì Rules live chỉ mở các nhánh
// đã liệt kê, node gốc mới sẽ bị Permission denied).
// Giới hạn: chấm điểm phía client như toàn bộ web tĩnh — học sinh
// sửa localStorage/Firebase trực tiếp thì không chặn được nếu Rules
// còn mở; kết quả chỉ ghi lần nộp đầu tiên để hạn chế cày lại.
// ============================================================
(function () {
    'use strict';

    var LS_CACHE = 'vlcm_mock_exams_cache';
    var state = { exams: null, selectedId: null, loading: false, timer: null, editingId: null, formOpen: false };

    function esc(s) {
        return typeof escapeHtml === 'function' ? escapeHtml(s == null ? '' : String(s))
            : String(s == null ? '' : s).replace(/[&<>\"]/g, function (c) {
                return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
            });
    }
    function user() { return (typeof currentUser !== 'undefined' && currentUser) ? currentUser : null; }
    function email() { return (typeof currentSessionEmail !== 'undefined' && currentSessionEmail) || (user() && user().email) || ''; }
    function myKey() {
        var e = email();
        return typeof vlcmSafeKey === 'function' ? vlcmSafeKey(e) : e.replace(/[.#$\[\]]/g, '_');
    }
    function isTeacher() {
        var u = user();
        return email().toLowerCase() === 'trhuyvan270809@gmail.com' ||
            !!(u && (u.isAdmin || u.role === 'admin' || u.role === 'teacher'));
    }
    // Duyệt đăng ký: đăng ký mới là 'pending', giáo viên duyệt mới
    // được vào thi. Đăng ký cũ không có status coi như đã duyệt.
    function regStatus(reg) {
        if (!reg) return null;
        return ['pending', 'approved', 'rejected'].indexOf(reg.status) >= 0 ? reg.status : 'approved';
    }
    function regStatusLabel(st) {
        return st === 'pending' ? 'Chờ duyệt' : st === 'rejected' ? 'Bị từ chối' : 'Đã duyệt';
    }
    function regStatusBadge(reg) {
        var st = regStatus(reg);
        return '<span class="kt-reg-badge kt-reg-' + st + '">' + regStatusLabel(st) + '</span>';
    }
    function toast(msg) { if (typeof showToast === 'function') showToast(msg); else alert(msg); }
    function fb(path) { return FIREBASE_DB_URL + '/' + path + '.json'; }
    function fbFetch(path, opts) {
        if (typeof FIREBASE_DB_URL === 'undefined' || FIREBASE_DB_URL.includes('DAN_LINK')) return Promise.reject(new Error('no-firebase'));
        return fetch(fb(path), opts || {}).then(function (r) {
            if (!r.ok) throw new Error('firebase-' + r.status);
            return r.json().catch(function () { return null; });
        });
    }
    function examTitle(id) {
        var m = (typeof examsMeta !== 'undefined' ? examsMeta : []).find(function (e) { return e.id === id; });
        return m ? m.title : (id || '—');
    }
    function fmtDT(ts) {
        if (!ts) return '—';
        var d = new Date(ts);
        return d.toLocaleDateString('vi-VN') + ' ' + d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
    }
    function fmtD(ts) {
        if (!ts) return '—';
        var d = new Date(ts), p = function (n) { return String(n).padStart(2, '0'); };
        return p(d.getDate()) + '/' + p(d.getMonth() + 1) + '/' + d.getFullYear();
    }
    function toLocalInput(ts) {
        if (!ts) return '';
        var d = new Date(ts), p = function (n) { return String(n).padStart(2, '0'); };
        return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + 'T' + p(d.getHours()) + ':' + p(d.getMinutes());
    }
    function dateTimeFields(id, label, ts, required) {
        var v = toLocalInput(ts), date = v ? v.slice(0, 10) : '', time = v ? v.slice(11) : '';
        var req = required === false ? '' : ' required';
        return '<label>' + label + '<span style="display:flex;gap:6px"><input id="' + id + '-date" type="date"' + req + ' value="' + date + '" style="flex:1"><input id="' + id + '-time" type="text"' + req + ' inputmode="numeric" placeholder="19:00" pattern="[0-9]{1,2}:[0-9]{2}" title="Giờ 24h, ví dụ 19:00" value="' + time + '" style="width:84px"></span></label>';
    }
    // Điểm khảo thí chỉ công bố sau khi chấm IRT: chưa đặt ngày hoặc
    // chưa tới ngày thì học sinh không thấy điểm/xếp hạng (giáo viên vẫn thấy).
    function resultsReleased(ex, now) {
        return !!(ex && ex.resultReleaseAt && (now || Date.now()) >= ex.resultReleaseAt);
    }
    function releaseText(ex) {
        return ex && ex.resultReleaseAt
            ? 'Điểm sẽ được công bố vào ' + fmtDT(ex.resultReleaseAt) + ' sau khi chấm IRT.'
            : 'Điểm sẽ được công bố sau khi chấm IRT (giáo viên sẽ thông báo ngày công bố).';
    }
    window.vlcmMockResultHidden = function (mock) {
        return !!(mock && mock.mockExamId &&
            !(mock.resultReleaseAt && Date.now() >= mock.resultReleaseAt));
    };
    function fmtDuration(sec) {
        sec = Math.max(0, Math.round(sec || 0));
        var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
        return (h ? h + ':' : '') + String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
    }
    // Đếm ngược dạng "2 ngày 03:04:05" / "03:04:05"
    function fmtCountdown(ms) {
        if (ms <= 0) return '00:00:00';
        var sec = Math.floor(ms / 1000);
        var d = Math.floor(sec / 86400), h = Math.floor((sec % 86400) / 3600),
            m = Math.floor((sec % 3600) / 60), s = sec % 60;
        var p = function (n) { return String(n).padStart(2, '0'); };
        return (d ? d + ' ngày ' : '') + p(h) + ':' + p(m) + ':' + p(s);
    }
    function typeLabel(t) {
        return t === 'TSA_COMBO' ? 'TSA ghép 3 phần' : t === 'HSA' ? 'HSA' : 'THPT';
    }
    // Giai đoạn của kỳ thi theo thời gian hiện tại
    function phaseOf(ex, now) {
        now = now || Date.now();
        if (!ex) return 'none';
        if (now < (ex.regStart || 0)) return 'upcoming';       // chưa mở đăng ký
        if (now < (ex.examStart || 0)) return 'registering';   // đang đăng ký / chờ thi
        if (now <= (ex.examStart || 0) + ((ex.durationMin || 150) + 30) * 60000) return 'live'; // đang thi (+30p ân hạn vào muộn)
        return 'finished';
    }
    function sortedExams() {
        var list = Object.keys(state.exams || {}).map(function (id) {
            return Object.assign({ id: id }, state.exams[id]);
        }).filter(function (e) { return e && e.name; });
        var rank = { live: 0, registering: 1, upcoming: 2, finished: 3 };
        list.sort(function (a, b) {
            var ra = rank[phaseOf(a)], rb = rank[phaseOf(b)];
            if (ra !== rb) return ra - rb;
            return (a.examStart || 0) - (b.examStart || 0);
        });
        return list;
    }
    function selectedExam() {
        var list = sortedExams();
        if (!list.length) return null;
        return list.find(function (e) { return e.id === state.selectedId; }) || list[0];
    }
    function leaderboard(ex) {
        return Object.keys(ex.results || {}).map(function (k) {
            return Object.assign({ key: k }, ex.results[k]);
        }).sort(function (a, b) {
            if ((b.score || 0) !== (a.score || 0)) return (b.score || 0) - (a.score || 0);
            return (a.timeSec || 1e9) - (b.timeSec || 1e9);
        }).slice(0, 50);
    }

    // ---------- tải dữ liệu ----------
    function loadExams() {
        // Trả cùng một promise đang tải: nếu trả Promise.resolve() ngay,
        // renderKhaoThi() gọi lần 2 trong lúc chờ mạng sẽ tự gọi lại
        // chính nó qua .then() vô hạn (vòng lặp microtask treo tab).
        if (state.loadingPromise) return state.loadingPromise;
        state.loading = true;
        state.loadingPromise = fbFetch('leaderboard/_mockExams').then(function (data) {
            state.exams = data || {};
            try { localStorage.setItem(LS_CACHE, JSON.stringify(state.exams)); } catch (e) {}
        }).catch(function () {
            // Mất mạng / Rules chặn: dùng bản lưu trên máy
            try { state.exams = JSON.parse(localStorage.getItem(LS_CACHE) || '{}') || {}; }
            catch (e) { state.exams = {}; }
        }).then(function () { state.loading = false; state.loadingPromise = null; });
        return state.loadingPromise;
    }
    // Gửi lại kết quả nộp bài bị kẹt trên máy (mất mạng lúc nộp):
    // chỉ ghi nếu bảng xếp hạng chưa có kết quả của thí sinh này.
    var pendingRetryBusy = false;
    function retryPendingResult() {
        if (pendingRetryBusy) return;
        var pending = null;
        try { pending = JSON.parse(localStorage.getItem('vlcm_mock_result_pending') || 'null'); } catch (e) {}
        if (!pending || !pending.path || !pending.record) return;
        pendingRetryBusy = true;
        fbFetch(pending.path).then(function (existing) {
            if (existing) return null;
            return fbFetch(pending.path, {
                method: 'PUT', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(pending.record)
            });
        }).then(function () {
            try { localStorage.removeItem('vlcm_mock_result_pending'); } catch (e) {}
            state.exams = null; // tải lại để thấy xếp hạng mới
            var view = document.getElementById('view-khao-thi');
            if (view && !view.classList.contains('hidden')) renderKhaoThi();
        }).catch(function () { /* vẫn mất mạng: giữ lại, lần mở trang sau thử tiếp */ })
          .then(function () { pendingRetryBusy = false; });
    }

    // ---------- render ----------
    window.renderKhaoThi = function () {
        var box = document.getElementById('khao-thi-content');
        if (!box) return;
        retryPendingResult();
        if (!state.exams) {
            box.innerHTML = '<div class="kt-loading">🏆 Đang tải thông tin khảo thí…</div>';
            loadExams().then(function () { renderKhaoThi(); });
            return;
        }
        renderPage(box);
        startTicker();
    };
    function startTicker() {
        if (state.timer) clearInterval(state.timer);
        state.timer = setInterval(function () {
            var view = document.getElementById('view-khao-thi');
            if (!view || view.classList.contains('hidden')) { clearInterval(state.timer); state.timer = null; return; }
            var ex = selectedExam();
            var cd = document.getElementById('kt-countdown');
            if (ex && cd) {
                var now = Date.now();
                var target = now < (ex.examStart || 0) ? ex.examStart : (ex.examStart || 0) + ((ex.durationMin || 150) + 30) * 60000;
                cd.textContent = fmtCountdown(target - now);
                // Đổi giai đoạn (tới giờ thi / hết giờ) thì vẽ lại để mở/khóa nút
                if (cd.dataset.phase && cd.dataset.phase !== phaseOf(ex, now)) renderKhaoThi();
            }
        }, 1000);
    }

    function renderPage(box) {
        var list = sortedExams();
        var ex = selectedExam();
        var html = '';
        if (!ex) {
            html += '<div class="kt-hero kt-hero-empty">'
                + '<div class="kt-hero-badge">🏆 KHẢO THÍ VLCM</div>'
                + '<h1>Sắp mở Đại hội Thi thử Toàn quốc</h1>'
                + '<p>Thi thử cùng học sinh cả nước theo đúng giờ thi thật, có bảng xếp hạng toàn quốc và giải thưởng cho thí sinh xuất sắc. Kỳ khảo thí đầu tiên sẽ được công bố tại đây.</p>'
                + (isTeacher() ? '' : '<button type="button" class="kt-btn kt-btn-gold" onclick="vlcmKhaoThiInterest()">🔔 Đăng ký nhận thông báo</button>')
                + '</div>';
        } else {
            html += renderExamDetail(ex, list);
        }
        if (isTeacher()) html += renderTeacherPanel(ex);
        box.innerHTML = html;
    }

    // Thẻ xem điểm kiểu mẫu: trắng viền mỏng, nhãn xám trái / giá trị phải
    function resultCardHtml(ex, myReg, myResult) {
        if (!myReg && !myResult) return '';
        return '<section class="kt-result-card">'
            + '<h2 class="kt-result-title">' + esc(ex.name) + '</h2>'
            + '<ul class="kt-result-list">'
            + '<li><span>Hình thức thi:</span><span class="kt-result-badge">Thi thử trực tuyến VLCM</span></li>'
            + '<li><span>Thời gian đăng ký:</span><b>' + fmtD(ex.regStart) + ' - ' + fmtD(ex.regEnd) + '</b></li>'
            + '<li><span>Thời gian thi:</span><b>' + fmtDT(ex.examStart) + '</b></li>'
            + '<li><span>Công bố điểm IRT:</span><b>' + (ex.resultReleaseAt ? fmtDT(ex.resultReleaseAt) : 'Chưa công bố') + '</b></li>'
            + (myReg ? '<li><span>Trạng thái đăng ký:</span>' + regStatusBadge(myReg) + '</li>' : '')
            + '</ul>'
            + '<div class="kt-result-foot">'
            + '<button type="button" class="kt-result-link" onclick="vlcmKhaoThiViewResult()">Xem kết quả</button>'
            + (myResult ? '<span class="kt-result-status">Đã nộp bài</span>'
                : regStatus(myReg) === 'pending' ? '<span class="kt-result-status kt-result-status-pending">Chờ duyệt</span>'
                : regStatus(myReg) === 'rejected' ? '<span class="kt-result-status kt-result-status-rejected">Bị từ chối</span>'
                : '<span class="kt-result-status">Đã đăng ký</span>')
            + '</div></section>';
    }
    function renderExamDetail(ex, list) {
        var now = Date.now();
        var phase = phaseOf(ex, now);
        var regs = ex.registrations || {};
        var regCount = Object.keys(regs).length;
        var myReg = regs[myKey()];
        var myResult = (ex.results || {})[myKey()];
        var phaseText = {
            upcoming: '⏳ Sắp mở đăng ký',
            registering: '📝 Đang mở đăng ký — chờ giờ thi',
            live: '🔴 ĐANG THI',
            finished: '✅ Đã kết thúc — xem bảng xếp hạng'
        }[phase];
        var cdLabel = phase === 'live' ? 'Thời gian còn lại để vào thi' : phase === 'finished' ? 'Kỳ thi đã kết thúc' : 'Đếm ngược tới giờ thi';
        var cdTarget = now < (ex.examStart || 0) ? ex.examStart : (ex.examStart || 0) + ((ex.durationMin || 150) + 30) * 60000;

        var html = '';
        if (list.length > 1) {
            html += '<div class="kt-exam-picker">' + list.map(function (e) {
                return '<button type="button" class="kt-chip' + (e.id === ex.id ? ' active' : '') + '" onclick="vlcmKhaoThiSelect(\'' + esc(e.id) + '\')">'
                    + esc(e.name) + '</button>';
            }).join('') + '</div>';
        }
        html += '<div class="kt-hero">'
            + '<div class="kt-hero-badge">🏆 ' + esc(typeLabel(ex.examType)) + ' · KHẢO THÍ TOÀN QUỐC</div>'
            + '<h1>' + esc(ex.name) + '</h1>'
            + '<p>' + esc(ex.description || 'Thi thử toàn quốc cùng VLCM — đúng giờ, đúng đề, xếp hạng công khai.') + '</p>'
            + '<div class="kt-hero-stats">'
            + '<div><b>' + regCount + '</b><span>thí sinh đã đăng ký</span></div>'
            + '<div><b>' + (ex.durationMin || '—') + ' phút</b><span>thời gian làm bài</span></div>'
            + '<div><b>' + esc(phaseText) + '</b><span>trạng thái</span></div>'
            + '</div>'
            + '<div class="kt-countdown-wrap"><span>' + cdLabel + '</span>'
            + '<div id="kt-countdown" data-phase="' + phase + '" class="kt-countdown">' + fmtCountdown(cdTarget - now) + '</div></div>'
            + '</div>';

        html += resultCardHtml(ex, myReg, myResult);

        // Lịch trình + thể lệ + giải thưởng
        html += '<div class="kt-grid">'
            + '<section class="kt-card"><h2>🗓️ Lịch trình</h2><ul class="kt-list">'
            + '<li><span>Mở đăng ký</span><b>' + fmtDT(ex.regStart) + '</b></li>'
            + '<li><span>Đóng đăng ký</span><b>' + fmtDT(ex.regEnd) + '</b></li>'
            + '<li><span>Giờ bắt đầu thi</span><b>' + fmtDT(ex.examStart) + '</b></li>'
            + '<li><span>Công bố điểm (chấm IRT)</span><b>' + (ex.resultReleaseAt ? fmtDT(ex.resultReleaseAt) : 'Giáo viên thông báo sau') + '</b></li>'
            + '<li><span>Thời gian làm bài</span><b>' + (ex.durationMin || '—') + ' phút</b></li>'
            + '<li><span>Đề thi</span><b>' + esc(examSummary(ex)) + '</b></li>'
            + '</ul></section>'
            + '<section class="kt-card"><h2>📜 Thể lệ</h2><div class="kt-text">' + esc(ex.rules || defaultRules()).replace(/\n/g, '<br>') + '</div></section>'
            + '<section class="kt-card"><h2>🎁 Giải thưởng</h2><div class="kt-text">' + esc(ex.prizes || 'Giải thưởng sẽ được công bố trước giờ thi.').replace(/\n/g, '<br>') + '</div></section>'
            + '</div>';

        // Đăng ký / vào thi
        html += '<section class="kt-card kt-action" id="kt-my-result">';
        if (myResult && !resultsReleased(ex)) {
            html += '<h2>🎉 Bạn đã nộp bài</h2><p class="kt-text">Bài thi của bạn đang chờ chấm IRT. '
                + esc(releaseText(ex)) + '</p>';
        } else if (myResult) {
            html += '<h2>🎉 Bạn đã nộp bài</h2><p class="kt-text">Điểm của bạn: <b>' + esc(myResult.score) + '</b>'
                + (myResult.total ? ' · Đúng ' + myResult.correct + '/' + myResult.total + ' câu' : '')
                + ' · Thời gian ' + fmtDuration(myResult.timeSec) + '. Xem vị trí của bạn ở bảng xếp hạng bên dưới.</p>';
        } else if (phase === 'live') {
            if (isTeacher() || regStatus(myReg) === 'approved') {
                html += '<h2>🔴 Đã tới giờ thi!</h2><p class="kt-text">Bấm nút dưới đây để vào phòng thi. Bài nộp đầu tiên sẽ được tính xếp hạng.</p>'
                    + '<button type="button" class="kt-btn kt-btn-red kt-btn-big" onclick="vlcmKhaoThiEnter()">▶️ Vào thi ngay</button>';
            } else if (regStatus(myReg) === 'pending') {
                html += '<h2>⏳ Đang chờ duyệt đăng ký</h2><p class="kt-text">Đăng ký của bạn đang chờ giáo viên duyệt. Được duyệt xong bạn mới vào thi được nhé.</p>'
                    + '<button type="button" class="kt-btn kt-btn-disabled" disabled>🔒 Vào thi (chờ duyệt)</button>';
            } else if (regStatus(myReg) === 'rejected') {
                html += '<h2>🚫 Đăng ký bị từ chối</h2><p class="kt-text">Đăng ký của bạn chưa được duyệt nên chưa vào thi được. Bạn kiểm tra lại thông tin rồi đăng ký lại nhé.</p>'
                    + registerFormHtml(ex);
            } else {
                html += '<h2>🔴 Kỳ thi đang diễn ra</h2><p class="kt-text">Bạn chưa đăng ký kỳ này. Đăng ký ở dưới và chờ giáo viên duyệt nhé.</p>'
                    + registerFormHtml(ex);
            }
        } else if (phase === 'registering' || phase === 'upcoming') {
            if (myReg && regStatus(myReg) === 'rejected') {
                html += '<h2>🚫 Đăng ký bị từ chối</h2><p class="kt-text">Đăng ký của bạn chưa được duyệt. Bạn kiểm tra lại thông tin rồi đăng ký lại nhé.</p>'
                    + registerFormHtml(ex);
            } else if (myReg) {
                var pending = regStatus(myReg) === 'pending';
                html += '<h2>' + (pending ? '⏳ Đang chờ duyệt đăng ký' : '✅ Bạn đã đăng ký') + '</h2><p class="kt-text">Thí sinh: <b>' + esc(myReg.name || '') + '</b>'
                    + (myReg.school ? ' · ' + esc(myReg.school) : '') + (myReg.province ? ' · ' + esc(myReg.province) : '')
                    + (pending ? '. Giáo viên duyệt xong, nút Vào thi sẽ mở đúng giờ <b>' + fmtDT(ex.examStart) + '</b>.</p>'
                        : '. Hẹn gặp bạn lúc <b>' + fmtDT(ex.examStart) + '</b> — nút Vào thi sẽ mở đúng giờ.</p>')
                    + '<button type="button" class="kt-btn kt-btn-disabled" disabled>🔒 Vào thi (' + (pending ? 'chờ duyệt' : 'mở lúc ' + fmtDT(ex.examStart)) + ')</button>';
            } else if (phase === 'upcoming') {
                html += '<h2>⏳ Chưa mở đăng ký</h2><p class="kt-text">Đăng ký mở lúc <b>' + fmtDT(ex.regStart) + '</b>. Bạn quay lại sau nhé.</p>';
            } else if (now > (ex.regEnd || Infinity)) {
                html += '<h2>📝 Đã đóng đăng ký</h2><p class="kt-text">Hẹn bạn ở kỳ khảo thí tiếp theo.</p>';
            } else {
                html += '<h2>📝 Đăng ký tham gia</h2>' + registerFormHtml(ex);
            }
            if (isTeacher() && !myResult) {
                html += '<div class="kt-teacher-enter"><button type="button" class="kt-btn kt-btn-outline" onclick="vlcmKhaoThiEnter()">👩‍🏫 Vào thi thử (giáo viên, không chờ giờ)</button></div>';
            }
        } else {
            html += '<h2>✅ Kỳ thi đã kết thúc</h2><p class="kt-text">Cảm ơn các thí sinh đã tham gia. Bảng xếp hạng toàn quốc ở bên dưới.</p>';
        }
        html += '</section>';

        // Bảng xếp hạng
        var board = leaderboard(ex);
        if (phase === 'live' || phase === 'finished' || board.length) {
            html += '<section class="kt-card" id="kt-leaderboard"><h2>🏆 Bảng xếp hạng toàn quốc</h2>';
            if (!board.length) {
                html += '<p class="kt-text">Chưa có thí sinh nào nộp bài.</p>';
            } else if (!resultsReleased(ex)) {
                var submitted = board.slice().sort(function (a, b) { return (a.at || 0) - (b.at || 0); });
                html += '<p class="kt-text">⏳ Chờ chấm IRT. ' + esc(releaseText(ex)) + '</p>'
                    + '<div class="kt-table-wrap"><table class="kt-table"><thead><tr>'
                    + '<th>Thí sinh</th><th>Trường / Tỉnh thành</th><th>Điểm</th>'
                    + '</tr></thead><tbody>'
                    + submitted.map(function (r) {
                        return '<tr' + (r.key === myKey() ? ' class="kt-me"' : '') + '>'
                            + '<td><b>' + esc(r.name || 'Thí sinh') + '</b>' + (r.key === myKey() ? ' (bạn)' : '') + '</td>'
                            + '<td>' + esc([r.school, r.province].filter(Boolean).join(' · ') || '—') + '</td>'
                            + '<td>Chờ chấm IRT</td></tr>';
                    }).join('')
                    + '</tbody></table></div>';
            } else {
                html += '<div class="kt-table-wrap"><table class="kt-table"><thead><tr>'
                    + '<th>Hạng</th><th>Thí sinh</th><th>Trường / Tỉnh thành</th><th>Điểm</th><th>Đúng</th><th>Thời gian</th>'
                    + '</tr></thead><tbody>'
                    + board.map(function (r, i) {
                        var medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : (i + 1);
                        return '<tr' + (r.key === myKey() ? ' class="kt-me"' : '') + '>'
                            + '<td>' + medal + '</td><td><b>' + esc(r.name || 'Thí sinh') + '</b>' + (r.key === myKey() ? ' (bạn)' : '') + '</td>'
                            + '<td>' + esc([r.school, r.province].filter(Boolean).join(' · ') || '—') + '</td>'
                            + '<td><b>' + esc(r.score) + '</b></td>'
                            + '<td>' + (r.total ? r.correct + '/' + r.total : '—') + '</td>'
                            + '<td>' + fmtDuration(r.timeSec) + '</td></tr>';
                    }).join('')
                    + '</tbody></table></div>';
            }
            html += '</section>';
        }
        return html;
    }
    function examSummary(ex) {
        if (ex.examType === 'TSA_COMBO') {
            return 'Thi Thử TSA VLCM';
        }
        return examTitle(ex.examId);
    }
    function defaultRules() {
        return '1. Thí sinh đăng ký trước giờ thi và vào thi đúng giờ; vào muộn quá 30 phút sẽ không được tính xếp hạng.\n'
            + '2. Làm bài độc lập, không trao đổi đáp án trong lúc thi.\n'
            + '3. Mỗi thí sinh chỉ tính kết quả lần nộp đầu tiên.\n'
            + '4. Xếp hạng theo điểm cao trước; bằng điểm thì thời gian làm bài ít hơn xếp trên.';
    }
    function registerFormHtml(ex) {
        var u = user() || {};
        return '<form class="kt-form" onsubmit="return vlcmKhaoThiRegister(event)">'
            + '<label>Họ và tên<input id="kt-reg-name" required maxlength="60" value="' + esc(u.name || '') + '" placeholder="Nguyễn Văn A"></label>'
            + '<label>Trường<input id="kt-reg-school" maxlength="80" value="' + esc(u.school || '') + '" placeholder="THPT …"></label>'
            + '<label>Lớp<input id="kt-reg-class" maxlength="20" value="' + esc(u.className || '') + '" placeholder="12A1"></label>'
            + '<label>Tỉnh / Thành phố<input id="kt-reg-province" maxlength="40" placeholder="Hà Nội"></label>'
            + '<button type="submit" class="kt-btn kt-btn-gold kt-btn-big">📝 Đăng ký tham gia</button>'
            + '</form>';
    }

    // ---------- giáo viên ----------
    function examOptions(type, category, selected) {
        return (typeof examsMeta !== 'undefined' ? examsMeta : [])
            .filter(function (e) { return e.type === type && (!category || e.category === category); })
            .map(function (e) {
                return '<option value="' + esc(e.id) + '"' + (e.id === selected ? ' selected' : '') + '>'
                    + esc(e.title) + ' · ' + e.questionsCount + ' câu · ' + e.time + ' phút</option>';
            }).join('');
    }
    function renderTeacherPanel(ex) {
        var editing = state.editingId && state.exams[state.editingId]
            ? Object.assign({ id: state.editingId }, state.exams[state.editingId]) : null;
        var d = editing || {
            name: 'Đại hội Thi thử Toàn quốc VLCM', examType: 'TSA_COMBO', examIds: [], examId: '',
            durationMin: 150, description: '', prizes: '', rules: defaultRules()
        };
        var ids = d.examIds || [];
        var html = '<section class="kt-card kt-teacher"><h2>👩‍🏫 Quản trị khảo thí (giáo viên)</h2>'
            + '<div class="kt-teacher-actions">'
            + '<button type="button" class="kt-btn kt-btn-outline" onclick="vlcmKhaoThiNewForm()">➕ Tạo kỳ khảo thí mới</button>'
            + (ex ? '<button type="button" class="kt-btn kt-btn-outline" onclick="vlcmKhaoThiEditForm()">✏️ Sửa kỳ đang xem</button>' : '')
            + (editing ? '<button type="button" class="kt-btn kt-btn-danger" onclick="vlcmKhaoThiDelete()">🗑️ Xóa kỳ này</button>' : '')
            + '</div>';
        if (!state.formOpen && !editing) {
            html += '<p class="kt-text">Bấm "Tạo kỳ khảo thí mới" để mở đại hội thi thử: chọn đề, đặt lịch đăng ký và giờ thi, học sinh sẽ đăng ký và thi đúng giờ.</p>'
                + teacherRegListHtml(ex) + '</section>';
            return html;
        }
        html += '<form class="kt-form kt-form-teacher" onsubmit="return vlcmKhaoThiSave(event)">'
            + '<label class="kt-wide">Tên kỳ khảo thí<input id="kt-f-name" required maxlength="120" value="' + esc(d.name) + '"></label>'
            + '<label>Loại đề<select id="kt-f-type" onchange="vlcmKhaoThiTypeChange()">'
            + '<option value="TSA_COMBO"' + (d.examType === 'TSA_COMBO' ? ' selected' : '') + '>TSA ghép 3 phần</option>'
            + '<option value="HSA"' + (d.examType === 'HSA' ? ' selected' : '') + '>HSA</option>'
            + '<option value="THPT"' + (d.examType === 'THPT' ? ' selected' : '') + '>THPT</option></select></label>'
            + '<label>Thời lượng làm bài (phút)<input id="kt-f-duration" type="number" min="10" max="300" value="' + (d.durationMin || 150) + '"></label>'
            + '<div id="kt-f-exam-pickers" class="kt-wide">' + examPickersHtml(d.examType, ids, d.examId) + '</div>'
            + dateTimeFields('kt-f-reg-start', 'Mở đăng ký', d.regStart)
            + dateTimeFields('kt-f-reg-end', 'Đóng đăng ký', d.regEnd)
            + dateTimeFields('kt-f-exam-start', 'Giờ bắt đầu thi', d.examStart)
            + dateTimeFields('kt-f-result-release', 'Công bố điểm IRT (để trống = chưa công bố)', d.resultReleaseAt, false)
            + '<label class="kt-wide">Giới thiệu<textarea id="kt-f-desc" rows="3" maxlength="1000" placeholder="Giới thiệu kỳ thi…">' + esc(d.description || '') + '</textarea></label>'
            + '<label class="kt-wide">Thể lệ<textarea id="kt-f-rules" rows="5" maxlength="3000">' + esc(d.rules || defaultRules()) + '</textarea></label>'
            + '<label class="kt-wide">Giải thưởng<textarea id="kt-f-prizes" rows="3" maxlength="1000" placeholder="🥇 Giải nhất: … (để trống thì hiện thông báo công bố sau)">' + esc(d.prizes || '') + '</textarea></label>'
            + '<button type="submit" class="kt-btn kt-btn-red kt-btn-big">' + (editing ? '💾 Lưu thay đổi' : '🏆 Mở kỳ khảo thí') + '</button>'
            + '</form>' + teacherRegListHtml(ex) + '</section>';
        return html;
    }
    // Danh sách đăng ký của kỳ đang xem để giáo viên duyệt / từ chối
    function teacherRegListHtml(ex) {
        if (!ex) return '';
        var regs = ex.registrations || {};
        var rank = { pending: 0, approved: 1, rejected: 2 };
        var list = Object.keys(regs).map(function (k) {
            return Object.assign({ key: k }, regs[k]);
        }).sort(function (a, b) {
            var ra = rank[regStatus(a)], rb = rank[regStatus(b)];
            if (ra !== rb) return ra - rb;
            return (a.at || 0) - (b.at || 0);
        });
        var pendingCount = list.filter(function (r) { return regStatus(r) === 'pending'; }).length;
        var approvedCount = list.filter(function (r) { return regStatus(r) === 'approved'; }).length;
        var rejectedCount = list.length - pendingCount - approvedCount;
        var html = '<div class="kt-reg-admin"><div class="kt-reg-admin-head">'
            + '<h3>Duyệt đăng ký thi</h3>'
            + '<span class="kt-reg-summary">' + pendingCount + ' chờ duyệt · ' + approvedCount + ' đã duyệt · ' + rejectedCount + ' bị từ chối</span>'
            + (pendingCount ? '<button type="button" class="kt-reg-btn kt-reg-btn-approve" onclick="vlcmKhaoThiApproveAll()">Duyệt tất cả (' + pendingCount + ')</button>' : '')
            + '</div>';
        if (!list.length) return html + '<p class="kt-text">Chưa có học sinh đăng ký kỳ này.</p></div>';
        html += '<div class="kt-table-wrap"><table class="kt-table kt-reg-table"><thead><tr>'
            + '<th>Thí sinh</th><th>Trường / Lớp / Tỉnh</th><th>Trạng thái</th><th>Thao tác</th>'
            + '</tr></thead><tbody>'
            + list.map(function (r) {
                var st = regStatus(r), key = encodeURIComponent(r.key);
                return '<tr><td><b>' + esc(r.name || 'Thí sinh') + '</b>'
                    + (r.email ? '<div class="kt-reg-email">' + esc(r.email) + '</div>' : '') + '</td>'
                    + '<td>' + esc([r.school, r.className, r.province].filter(Boolean).join(' · ') || '—') + '</td>'
                    + '<td>' + regStatusBadge(r) + '</td>'
                    + '<td><span class="kt-reg-actions">'
                    + (st !== 'approved' ? '<button type="button" class="kt-reg-btn kt-reg-btn-approve" onclick="vlcmKhaoThiSetRegStatus(\'' + key + '\',\'approved\')">Duyệt</button>' : '')
                    + (st !== 'rejected' ? '<button type="button" class="kt-reg-btn kt-reg-btn-reject" onclick="vlcmKhaoThiSetRegStatus(\'' + key + '\',\'rejected\')">Từ chối</button>' : '')
                    + '</span></td></tr>';
            }).join('')
            + '</tbody></table></div></div>';
        return html;
    }
    function examPickersHtml(type, ids, examId) {
        if (type === 'TSA_COMBO') {
            return '<div class="kt-pickers">'
                + '<label>Phần 1 · Tư duy Toán học<select id="kt-f-exam-math">' + examOptions('TSA', 'math', ids[0]) + '</select></label>'
                + '<label>Phần 2 · Tư duy Đọc hiểu<select id="kt-f-exam-reading">' + examOptions('TSA', 'reading', ids[1]) + '</select></label>'
                + '<label>Phần 3 · Tư duy Khoa học<select id="kt-f-exam-science">' + examOptions('TSA', 'science', ids[2]) + '</select></label>'
                + '</div>';
        }
        return '<label>Chọn đề<select id="kt-f-exam-single">' + examOptions(type, null, examId) + '</select></label>';
    }

    // ---------- modal kết quả kiểu mẫu ----------
    function fmtTimeDate(ts) {
        if (!ts) return '—';
        var d = new Date(ts), p = function (n) { return String(n).padStart(2, '0'); };
        return p(d.getHours()) + ':' + p(d.getMinutes()) + ' ' + fmtD(ts);
    }
    function partLabel(x) {
        var map = { math: 'Tư duy Toán học', reading: 'Tư duy Đọc hiểu', science: 'Tư duy Khoa học/Giải quyết vấn đề' };
        return map[x && x.key] || (x && x.label) || 'Phần thi';
    }
    function closeKtModal() {
        var m = document.getElementById('kt-result-modal');
        if (m) m.remove();
        document.removeEventListener('keydown', ktModalEsc);
    }
    function ktModalEsc(e) { if (e.key === 'Escape') closeKtModal(); }
    window.vlcmKhaoThiCloseResult = closeKtModal;
    function openKtModal(html) {
        closeKtModal();
        var wrap = document.createElement('div');
        wrap.id = 'kt-result-modal';
        wrap.className = 'kt-modal-overlay';
        wrap.innerHTML = html;
        wrap.addEventListener('click', function (e) { if (e.target === wrap) closeKtModal(); });
        document.body.appendChild(wrap);
        document.addEventListener('keydown', ktModalEsc);
    }
    window.vlcmKhaoThiViewResult = function () {
        var ex = selectedExam(); if (!ex) return;
        var myReg = (ex.registrations || {})[myKey()] || {};
        var myResult = (ex.results || {})[myKey()];
        var released = resultsReleased(ex);
        var showScore = released && myResult;
        var scoreLabel = ex.examType === 'TSA_COMBO' ? 'Điểm TSA' : ex.examType === 'HSA' ? 'Điểm HSA' : 'Điểm THPT';
        var partsHtml;
        if (!showScore) {
            partsHtml = '<p class="kt-modal-wait">⏳ ' + (myResult ? 'Bài thi đang chờ chấm IRT.' : 'Chưa có kết quả.') + '<br>' + esc(releaseText(ex)) + '</p>';
        } else if (Array.isArray(myResult.parts) && myResult.parts.length) {
            partsHtml = '<div class="kt-modal-parts"><b>Số câu đúng:</b>'
                + myResult.parts.map(function (x) {
                    return '<div>' + esc(partLabel(x)) + ': <b>' + esc(x.correct) + '</b></div>';
                }).join('') + '</div>';
        } else {
            partsHtml = '<div class="kt-modal-parts"><b>Số câu đúng:</b><div>'
                + (myResult.total ? esc(myResult.correct) + '/' + esc(myResult.total) + ' câu' : '—') + '</div></div>';
        }
        var sbd = (user() && user().sbd) || (myResult && myResult.sbd) || 'Chưa cập nhật';
        openKtModal('<div class="kt-modal" role="dialog" aria-modal="true">'
            + '<div class="kt-modal-head"><h2>' + esc(ex.name) + '</h2>'
            + '<button type="button" class="kt-modal-x" aria-label="Đóng" onclick="vlcmKhaoThiCloseResult()">✕</button></div>'
            + '<div class="kt-modal-body">'
            + '<div class="kt-modal-scorebox"><div class="kt-modal-score-row">'
            + '<div class="kt-modal-score"><span>' + scoreLabel + '</span><b>' + (showScore ? esc(myResult.score) : '—') + '</b></div>'
            + partsHtml + '</div>'
            + '<button type="button" class="kt-modal-cert"' + (showScore ? ' onclick="vlcmKhaoThiCertificate()"' : ' disabled') + '>XEM CHỨNG CHỈ</button>'
            + '</div>'
            + '<div class="kt-modal-info"><h3>Thông tin dự thi</h3>'
            + '<p>Hội đồng thi: VLCM</p>'
            + '<p>Thời gian làm thủ tục: ' + fmtTimeDate((ex.examStart || 0) - 30 * 60000) + '</p>'
            + '<p>Thời gian vào phòng thi: ' + fmtTimeDate((ex.examStart || 0) - 15 * 60000) + '</p>'
            + '<p>Thời gian bắt đầu thi: ' + fmtTimeDate(ex.examStart) + '</p>'
            + '<p>Phòng thi: Thi thử trực tuyến VLCM</p>'
            + '<p>Số báo danh: ' + esc(sbd) + '</p>'
            + '<p>Giấy báo dự thi: <button type="button" class="kt-modal-link" onclick="vlcmKhaoThiAdmission()">Xem tại đây</button></p>'
            + '</div></div></div>');
    };
    window.vlcmKhaoThiAdmission = function () {
        var ex = selectedExam(); if (!ex) return;
        var sbd = (user() && user().sbd) || 'Chưa cập nhật';
        toast('📄 Giấy báo dự thi VLCM — ' + ((user() && user().name) || 'Thí sinh') + ' · SBD ' + sbd + ' · Thi lúc ' + fmtTimeDate(ex.examStart) + ' · Thi thử trực tuyến VLCM');
    };
    // XEM CHỨNG CHỈ: mở đúng màn hình bảng điểm phòng luyện
    // (#view-exam-result) điền từ kết quả khảo thí đã lưu.
    window.vlcmKhaoThiCertificate = function () {
        var ex = selectedExam(); if (!ex) return;
        var myResult = (ex.results || {})[myKey()];
        if (!resultsReleased(ex) || !myResult) { toast('⏳ Chứng chỉ sẽ có sau khi công bố điểm IRT.'); return; }
        var view = document.getElementById('view-exam-result');
        if (!view) return;
        closeKtModal();
        var u = user() || {};
        var set = function (id, txt) { var el = document.getElementById(id); if (el) el.innerText = txt; };
        var show = function (id, on) { var el = document.getElementById(id); if (el) el.classList.toggle('hidden', !on); };
        set('result-exam-title', ex.name);
        set('result-student-name', myResult.name || u.name || '—');
        set('result-student-sbd', u.sbd || myResult.sbd || '—');
        set('result-student-account', email() || '—');
        set('result-exam-date', fmtD(myResult.at || ex.examStart));
        var rel = new Date(ex.resultReleaseAt);
        set('result-footer-date', 'VLCM, ngày ' + String(rel.getDate()).padStart(2, '0') + ' tháng ' + String(rel.getMonth() + 1).padStart(2, '0') + ' năm ' + rel.getFullYear());
        var avatarImg = document.getElementById('result-avatar-img');
        var avatarInitial = document.getElementById('result-avatar-initial');
        if (avatarImg && u.avatar && String(u.avatar).indexOf('data:image/') === 0) {
            avatarImg.src = u.avatar; avatarImg.classList.remove('hidden');
            if (avatarInitial) avatarInitial.classList.add('hidden');
        } else {
            if (avatarImg) avatarImg.classList.add('hidden');
            if (avatarInitial) {
                avatarInitial.classList.remove('hidden');
                avatarInitial.innerText = ((myResult.name || u.name || 'V').trim().charAt(0) || 'V').toUpperCase();
            }
        }
        var isHsa = ex.examType === 'HSA', isThpt = ex.examType === 'THPT';
        view.classList.remove('result-theme-tsa', 'result-theme-thpt', 'result-theme-hsa', 'tsa-combo-result-white');
        view.classList.add(isHsa ? 'result-theme-hsa' : isThpt ? 'result-theme-thpt' : 'result-theme-tsa');
        if (!isHsa && !isThpt) view.classList.add('tsa-combo-result-white');
        var paper = document.getElementById('result-paper');
        if (paper) { paper.classList.toggle('border-hsa-green', isHsa); paper.classList.toggle('border-blue-200', !isHsa); }
        var scoreBox = document.getElementById('result-score-box');
        if (scoreBox) {
            scoreBox.classList.remove('bg-vlcm-blue', 'bg-vlcm-red', 'bg-hsa-green');
            scoreBox.classList.add(isHsa ? 'bg-hsa-green' : isThpt ? 'bg-vlcm-blue' : 'bg-vlcm-red');
        }
        show('result-banner-hsa', isHsa);
        show('result-banner-tsa', !isHsa);
        show('result-banner-tsa-sub', !isHsa);
        show('hsa-detail-box', false);
        var banner = document.getElementById('result-banner-tsa');
        if (banner) { banner.classList.remove('bg-vlcm-blue', 'bg-vlcm-red'); banner.classList.add(isThpt ? 'bg-vlcm-blue' : 'bg-vlcm-red'); }
        var bannerSub = document.getElementById('result-banner-tsa-sub');
        if (bannerSub) {
            bannerSub.classList.remove('text-vlcm-blue', 'text-vlcm-red');
            bannerSub.classList.add(isThpt ? 'text-vlcm-blue' : 'text-vlcm-red');
            bannerSub.innerText = isThpt ? 'VLCM · TSA • HSA • THPT' : 'TEST REPORT FORM';
        }
        set('result-score-title', isHsa ? 'Tổng điểm' : 'Điểm bài thi');
        set('result-score-sub', isHsa ? 'TOTAL SCORE' : 'OVERALL SCORE');
        set('result-score-value', String(myResult.score));
        set('result-score-max', isHsa ? '/ 150' : isThpt ? '/ 10' : '| 0 - 100');
        set('result-exam-type-badge', isHsa ? 'Hệ số: Barem HSA (ĐHQGHN)'
            : isThpt ? 'Thang điểm 10 · Chuẩn cấu trúc Bộ GD&ĐT'
            : 'Thang điểm 100 · Toán 40 · Khoa học 40 · Đọc hiểu 20');
        if (!isHsa && !isThpt) {
            // TSA: 3 phần như bảng điểm ghép đề phòng luyện
            show('result-tsa-sections', true); show('result-parts-box', false);
            var secs = [
                { key: 'math', vi: 'Tư duy Toán học', en: 'Mathematical thinking skills', max: 40 },
                { key: 'reading', vi: 'Tư duy Đọc hiểu', en: 'Reading comprehension skills', max: 20 },
                { key: 'science', vi: 'Tư duy Khoa học/Giải quyết vấn đề', en: 'Scientific thinking skills/Problem-solving thinking skills', max: 40 }
            ];
            var parts = Array.isArray(myResult.parts) ? myResult.parts : [];
            var list = document.getElementById('result-tsa-sections-list');
            if (list) list.innerHTML = secs.map(function (sec) {
                var part = parts.find(function (x) { return x.key === sec.key; });
                return '<div class="tsa-section-row' + (part ? ' taken' : '') + '">'
                    + '<div class="tsa-section-count"><span>' + (part ? esc(part.correct) : '—') + '</span><small>| 0 - ' + sec.max + '</small></div>'
                    + '<div class="tsa-section-name"><b>' + sec.vi + '</b><i>' + sec.en + '</i>'
                    + (part ? '' : '<em>Chưa có số câu đúng từng phần</em>') + '</div></div>';
            }).join('');
        } else {
            show('result-tsa-sections', false); show('result-parts-box', true);
            set('result-parts-title', isHsa ? 'Điểm theo phần thi HSA' : 'Số câu đúng');
            var plist = document.getElementById('result-parts-list');
            if (plist) plist.innerHTML = '<div class="flex items-center gap-3 py-2.5">'
                + '<div class="w-11 h-11 shrink-0 ' + (isHsa ? 'bg-hsa-green' : 'bg-vlcm-blue') + ' text-white rounded-lg flex items-center justify-center text-lg font-black">' + esc(myResult.correct) + '</div>'
                + '<div class="flex-1 text-left"><div class="text-sm font-bold text-gray-800">Số câu đúng</div>'
                + '<div class="text-xs text-gray-400">' + esc(examSummary(ex)) + '</div></div>'
                + '<div class="text-sm font-bold text-gray-500">/ ' + esc(myResult.total || '—') + ' câu</div></div>';
        }
        // Không có bài làm nạp sẵn ở đây nên ẩn nút xem đáp án;
        // đóng bảng điểm quay về trang Khảo thí.
        show('result-review-btn', false);
        set('result-close-btn', 'Trở về Khảo thí');
        window.__vlcmResultAwaitingIrt = false;
        try { lastActiveViewBeforeExam = 'khao-thi'; } catch (e) {}
        view.classList.remove('hidden');
        view.scrollTop = 0;
    };
    // ---------- hành động ----------
    window.vlcmKhaoThiSelect = function (id) { state.selectedId = id; renderKhaoThi(); };
    window.vlcmKhaoThiInterest = function () {
        // Chưa đăng nhập thì khóa rỗng: PUT vào .../interest/.json sẽ
        // ghi đè cả nút dữ liệu của mọi người. Bắt đăng nhập trước.
        if (!myKey()) { toast('Bạn đăng nhập trước rồi đăng ký nhận thông báo nhé.'); return; }
        var u = user() || {};
        fbFetch('leaderboard/_mockExamInterest/' + encodeURIComponent(myKey()), {
            method: 'PUT', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: u.name || '', email: email(), at: Date.now() })
        }).then(function () { toast('🔔 Đã đăng ký! Mở đại hội thi thử, VLCM sẽ thông báo cho bạn.'); })
          .catch(function () { toast('Chưa gửi được đăng ký, bạn thử lại sau nhé.'); });
    };
    window.vlcmKhaoThiRegister = function (ev) {
        ev.preventDefault();
        if (!myKey()) { toast('Bạn đăng nhập trước rồi đăng ký khảo thí nhé.'); return false; }
        var ex = selectedExam(); if (!ex) return false;
        var val = function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; };
        var reg = {
            name: val('kt-reg-name') || (user() && user().name) || 'Thí sinh',
            school: val('kt-reg-school'), className: val('kt-reg-class'),
            province: val('kt-reg-province'), email: email(), at: Date.now(), status: 'pending'
        };
        fbFetch('leaderboard/_mockExams/' + ex.id + '/registrations/' + encodeURIComponent(myKey()), {
            method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(reg)
        }).then(function () {
            if (!state.exams[ex.id].registrations) state.exams[ex.id].registrations = {};
            state.exams[ex.id].registrations[myKey()] = reg;
            toast('🎉 Đăng ký thành công! Bạn chờ giáo viên duyệt nhé.');
            renderKhaoThi();
        }).catch(function () { toast('Chưa đăng ký được, bạn kiểm tra mạng rồi thử lại nhé.'); });
        return false;
    };
    window.vlcmKhaoThiEnter = function () {
        var ex = selectedExam(); if (!ex) return;
        var phase = phaseOf(ex);
        if (phase !== 'live' && !isTeacher()) { toast('Chưa tới giờ thi, bạn chờ đếm ngược nhé.'); return; }
        var reg = (ex.registrations || {})[myKey()];
        if (!isTeacher() && regStatus(reg) !== 'approved') {
            toast(regStatus(reg) === 'pending' ? '⏳ Đăng ký của bạn đang chờ giáo viên duyệt nhé.'
                : regStatus(reg) === 'rejected' ? '🚫 Đăng ký của bạn bị từ chối nên chưa vào thi được.'
                : 'Bạn đăng ký tham gia và chờ giáo viên duyệt trước nhé.');
            return;
        }
        reg = reg || {};
        var mock = {
            mockExamId: ex.id, examType: ex.examType, durationMin: ex.durationMin,
            name: reg.name || (user() && user().name) || '', school: reg.school || '',
            province: reg.province || '', startedAt: Date.now(), teacherTrial: isTeacher() && phase !== 'live',
            resultReleaseAt: ex.resultReleaseAt || 0
        };
        if (ex.examType === 'TSA_COMBO') {
            if (!Array.isArray(ex.examIds) || ex.examIds.length !== 3 || ex.examIds.some(function (id) { return !id; })) {
                toast('Kỳ khảo thí này chưa chọn đủ 3 đề, bạn báo cô giáo kiểm tra nhé.'); return;
            }
            // Ghép đề TSA mở tab trình duyệt mới như luồng ghép đề hiện tại;
            // thông tin kỳ khảo thí đi theo handoff sang tab mới.
            window.__vlcmMockExamPending = mock;
            if (typeof setTsaComboPick === 'function') {
                setTsaComboPick('math', ex.examIds[0]);
                setTsaComboPick('reading', ex.examIds[1]);
                setTsaComboPick('science', ex.examIds[2]);
            }
            if (typeof startTsaCombo === 'function') startTsaCombo();
            else toast('Chưa mở được phòng thi, bạn tải lại trang nhé.');
        } else {
            mock.examId = ex.examId;
            window.__vlcmMockExam = mock;
            if (typeof openConfirmModal === 'function') openConfirmModal(ex.examId);
        }
    };
    // exam.js gọi khi nộp bài: ghi kết quả lần đầu vào bảng xếp hạng
    window.vlcmMockExamRecordResult = function (payload) {
        var mock = window.__vlcmMockExam;
        if (!mock || !mock.mockExamId) return;
        if (mock.teacherTrial) { window.__vlcmMockExam = null; window.__vlcmMockExamPending = null; return; }
        window.__vlcmMockExam = null;
        window.__vlcmMockExamPending = null;
        var record = {
            name: mock.name || (user() && user().name) || 'Thí sinh',
            school: mock.school || '', province: mock.province || '',
            email: email(), score: payload.score, correct: payload.correct,
            total: payload.total, timeSec: payload.timeSec, at: Date.now(),
            sbd: (user() && user().sbd) || '',
            parts: Array.isArray(payload.parts) ? payload.parts.map(function (x) {
                return { key: x.key || '', label: x.label || '', correct: x.correct || 0, total: x.total || 0, score: x.score || 0 };
            }) : null
        };
        if (!myKey()) return; // khóa rỗng sẽ ghi đè cả nút results
        var path = 'leaderboard/_mockExams/' + mock.mockExamId + '/results/' + encodeURIComponent(myKey());
        var alreadyRecorded = false;
        fbFetch(path).then(function (existing) {
            if (existing) { alreadyRecorded = true; return null; } // chỉ tính lần nộp đầu tiên
            return fbFetch(path, {
                method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(record)
            });
        }).then(function () {
            state.exams = null; // tải lại khi mở trang Khảo thí để thấy xếp hạng mới
            toast(alreadyRecorded
                ? '🏆 Bảng xếp hạng giữ kết quả lần nộp đầu tiên của bạn nhé.'
                : (mock.resultReleaseAt && Date.now() >= mock.resultReleaseAt)
                    ? '🏆 Đã ghi điểm khảo thí của bạn vào bảng xếp hạng toàn quốc!'
                    : '🎉 Đã nộp bài! Điểm sẽ được công bố sau khi chấm IRT.');
        }).catch(function () {
            try { localStorage.setItem('vlcm_mock_result_pending', JSON.stringify({ path: path, record: record })); } catch (e) {}
        });
    };

    function setRegStatus(ex, key, status) {
        return fbFetch('leaderboard/_mockExams/' + ex.id + '/registrations/' + encodeURIComponent(key), {
            method: 'PATCH', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status: status, reviewedAt: Date.now() })
        }).then(function () {
            if (state.exams[ex.id] && state.exams[ex.id].registrations && state.exams[ex.id].registrations[key]) {
                state.exams[ex.id].registrations[key].status = status;
                state.exams[ex.id].registrations[key].reviewedAt = Date.now();
            }
        });
    }
    window.vlcmKhaoThiSetRegStatus = function (encodedKey, status) {
        if (!isTeacher()) return;
        var ex = selectedExam(); if (!ex) return;
        var key = decodeURIComponent(encodedKey);
        setRegStatus(ex, key, status).then(function () {
            try { localStorage.setItem(LS_CACHE, JSON.stringify(state.exams)); } catch (e) {}
            toast(status === 'approved' ? '✅ Đã duyệt đăng ký.' : '🚫 Đã từ chối đăng ký.');
            renderKhaoThi();
        }).catch(function () { toast('Chưa lưu được, bạn kiểm tra mạng rồi thử lại nhé.'); });
    };
    window.vlcmKhaoThiApproveAll = function () {
        if (!isTeacher()) return;
        var ex = selectedExam(); if (!ex) return;
        var keys = Object.keys(ex.registrations || {}).filter(function (k) {
            return regStatus(ex.registrations[k]) === 'pending';
        });
        if (!keys.length) return;
        Promise.all(keys.map(function (k) { return setRegStatus(ex, k, 'approved'); })).then(function () {
            try { localStorage.setItem(LS_CACHE, JSON.stringify(state.exams)); } catch (e) {}
            toast('✅ Đã duyệt tất cả ' + keys.length + ' đăng ký đang chờ.');
            renderKhaoThi();
        }).catch(function () { toast('Chưa duyệt được hết, bạn kiểm tra mạng rồi thử lại nhé.'); });
    };
    window.vlcmKhaoThiNewForm = function () { state.editingId = null; state.formOpen = true; renderKhaoThi(); };
    window.vlcmKhaoThiEditForm = function () {
        var ex = selectedExam(); if (!ex) return;
        state.editingId = ex.id; state.formOpen = true; renderKhaoThi();
    };
    window.vlcmKhaoThiTypeChange = function () {
        var type = document.getElementById('kt-f-type').value;
        var box = document.getElementById('kt-f-exam-pickers');
        if (box) box.innerHTML = examPickersHtml(type, [], '');
        var dur = document.getElementById('kt-f-duration');
        if (dur) dur.value = type === 'TSA_COMBO' ? 150 : type === 'HSA' ? 75 : 90;
    };
    window.vlcmKhaoThiSave = function (ev) {
        ev.preventDefault();
        if (!isTeacher()) return false;
        var val = function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; };
        var ts = function (id) { var d = val(id + '-date'), t = val(id + '-time'); if (!d || !t) return 0; var p = t.split(':'); return new Date(d + 'T' + String(p[0]).padStart(2, '0') + ':' + p[1]).getTime() || 0; };
        var type = val('kt-f-type');
        var data = {
            name: val('kt-f-name'), examType: type,
            durationMin: Math.max(10, Math.min(300, parseInt(val('kt-f-duration'), 10) || 150)),
            regStart: ts('kt-f-reg-start'), regEnd: ts('kt-f-reg-end'), examStart: ts('kt-f-exam-start'),
            resultReleaseAt: ts('kt-f-result-release') || 0,
            description: val('kt-f-desc'), rules: val('kt-f-rules'), prizes: val('kt-f-prizes'),
            updatedAt: Date.now()
        };
        if (type === 'TSA_COMBO') {
            data.examIds = [val('kt-f-exam-math'), val('kt-f-exam-reading'), val('kt-f-exam-science')];
            data.examId = null;
            if (data.examIds.some(function (id) { return !id; })) { toast('Bạn chọn đủ 3 đề cho 3 phần nhé.'); return false; }
        } else {
            data.examId = val('kt-f-exam-single');
            data.examIds = null;
            if (!data.examId) { toast('Bạn chọn đề thi nhé.'); return false; }
        }
        if (!data.name || !data.regStart || !data.regEnd || !data.examStart) { toast('Bạn điền đủ tên kỳ và lịch trình nhé.'); return false; }
        if (data.regEnd < data.regStart || data.examStart < data.regStart) { toast('Lịch trình chưa hợp lí: đóng đăng ký/giờ thi phải sau lúc mở đăng ký.'); return false; }
        if (data.examStart < data.regEnd) { toast('Lịch trình chưa hợp lí: giờ thi đang trước lúc đóng đăng ký. Bạn đặt đóng đăng ký trước giờ thi nhé.'); return false; }
        if (data.resultReleaseAt && data.resultReleaseAt < data.examStart) { toast('Ngày công bố điểm IRT phải sau giờ bắt đầu thi nhé.'); return false; }
        var id = state.editingId || ('ky-' + Date.now().toString(36));
        if (!state.editingId) data.createdAt = Date.now();
        // PATCH để không xóa registrations/results đã có khi sửa kỳ
        fbFetch('leaderboard/_mockExams/' + id, {
            method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data)
        }).then(function () {
            state.exams[id] = Object.assign({}, state.exams[id] || {}, data);
            state.selectedId = id; state.editingId = null; state.formOpen = false;
            try { localStorage.setItem(LS_CACHE, JSON.stringify(state.exams)); } catch (e) {}
            toast('🏆 Đã mở kỳ khảo thí: ' + data.name);
            renderKhaoThi();
        }).catch(function () { toast('Chưa lưu được kỳ khảo thí, bạn kiểm tra mạng/quyền Firebase nhé.'); });
        return false;
    };
    window.vlcmKhaoThiDelete = function () {
        if (!isTeacher() || !state.editingId) return;
        if (!confirm('Xóa kỳ khảo thí này cùng danh sách đăng ký và bảng xếp hạng?')) return;
        var id = state.editingId;
        fbFetch('leaderboard/_mockExams/' + id, { method: 'DELETE' }).then(function () {
            delete state.exams[id];
            state.editingId = null; state.formOpen = false; state.selectedId = null;
            toast('Đã xóa kỳ khảo thí.');
            renderKhaoThi();
        }).catch(function () { toast('Chưa xóa được, bạn thử lại nhé.'); });
    };

    // Cho stub kiểm tra logic
    window.__vlcmKhaoThiTest = { phaseOf: phaseOf, fmtCountdown: fmtCountdown, leaderboard: leaderboard, sortedExams: sortedExams, resultsReleased: resultsReleased, state: state };
})();
