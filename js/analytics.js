// ============================================================
// THỐNG KÊ TRUY CẬP + AI ĐANG ONLINE (chỉ giáo viên xem)
// - Lượt truy cập: leaderboard/_analytics/<YYYY-MM-DD giờ VN>/{total, pages/<trang>,
//   visitors/<phiên> {name, page, firstSeen}} — đếm 1 lần/phiên/trang
//   (sessionStorage), tăng bộ đếm bằng server increment của Firebase.
//   Khách chưa đăng nhập ghi "Khách", học sinh ghi tên tài khoản.
//   Không ghi IP/thông tin nhạy cảm.
// - Đang online: leaderboard/_analyticsOnline/<khóa phiên> {name, page, pageLabel,
//   since, lastSeen}, heartbeat 40s, tạm dừng khi tab ẩn, bản ghi quá
//   2 phút không heartbeat coi như đã rời (dashboard lọc + dọn).
// - Dashboard "📈 Thống kê truy cập" chỉ hiện với giáo viên/admin.
// Rules live đang mở nên chạy ngay; database.rules.json đã bổ sung
// nhánh leaderboard/_analytics và leaderboard/_analyticsOnline cho đợt khóa
// bảo mật (đặt dưới leaderboard vì Rules live chỉ mở nhánh đã liệt kê; ghi: mọi
// người để khách đếm được; đọc: chỉ giáo viên).
// Giới hạn: số liệu phía client — ai sửa Firebase trực tiếp khi
// Rules còn mở thì số có thể lệch; đồng hồ máy khách quyết định
// ngày ghi nhận (đã quy về giờ Việt Nam).
// ============================================================
(function () {
    'use strict';

    var DB = (typeof FIREBASE_DB_URL !== 'undefined' && FIREBASE_DB_URL && !String(FIREBASE_DB_URL).includes('DAN_LINK'))
        ? FIREBASE_DB_URL
        : 'https://vlcm-study-default-rtdb.asia-southeast1.firebasedatabase.app';
    var HEARTBEAT_MS = 40000;
    var ONLINE_TTL_MS = 120000;
    var TEACHER_EMAIL = 'trhuyvan270809@gmail.com';

    var PAGE_LABELS = {
        'app': 'Trang chính (app)', 'home': 'Trang chủ', 'practice-hub': 'Phòng luyện đề', 'exam-list': 'Phòng luyện TSA',
        'exam-hsa-list': 'Phòng luyện HSA', 'exam-school-list': 'Phòng luyện THPT',
        'course-tsa-list': 'Khóa học TSA', 'course-hsa-list': 'Khóa học HSA',
        'course-thpt-list': 'Khóa học THPT', 'campfire': 'Phòng Thực Chiến & Room VLCM',
        'realtime-exam': 'Phòng Thi Trực Tiếp', 'documents': 'Tài liệu học tập',
        'history': 'Lịch sử làm bài', 'weakness': 'Phân tích điểm yếu',
        'daily': 'Thử thách giới hạn bản thân', 'quiz': 'Quiz lý thuyết theo chủ đề', 'loi-giai': 'Xem lời giải', 'khao-thi': 'Khảo thí', 'settings': 'Cài đặt tài khoản',
        'analytics': 'Thống kê truy cập', 'dang-nhap': 'Màn hình đăng nhập',
        'gioi-thieu': 'Giới thiệu', 'tsa': 'Trang TSA', 'hsa': 'Trang HSA',
        'thpt': 'Trang THPT', 'phong-thuc-chien': 'Trang Phòng Thực Chiến',
        'chinh-sach': 'Chính sách', 'dieu-khoan': 'Điều khoản'
    };

    function esc(s) {
        return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
        });
    }
    function user() { return (typeof currentUser !== 'undefined' && currentUser) ? currentUser : null; }
    function email() { return (typeof currentSessionEmail !== 'undefined' && currentSessionEmail) || (user() && user().email) || ''; }
    function displayName() {
        var u = user();
        if (u && (u.name || u.fullName)) return String(u.name || u.fullName).slice(0, 60);
        if (email()) return email().split('@')[0].slice(0, 60);
        return 'Khách';
    }
    function isTeacher() {
        var u = user();
        return email().toLowerCase() === TEACHER_EMAIL ||
            !!(u && (u.isAdmin || u.role === 'admin' || u.role === 'teacher'));
    }
    // Ngày theo giờ Việt Nam (UTC+7), dạng YYYY-MM-DD
    function vnDateKey(ts) {
        var d = new Date((ts == null ? Date.now() : ts) + 7 * 3600 * 1000);
        var p = function (n) { return String(n).padStart(2, '0'); };
        return d.getUTCFullYear() + '-' + p(d.getUTCMonth() + 1) + '-' + p(d.getUTCDate());
    }
    function sessionKey() {
        try {
            var k = sessionStorage.getItem('vlcm_analytics_session');
            if (!k) {
                k = 's' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
                sessionStorage.setItem('vlcm_analytics_session', k);
                sessionStorage.setItem('vlcm_analytics_since', String(Date.now()));
            }
            return k;
        } catch (e) { return 's' + Math.random().toString(36).slice(2, 12); }
    }
    function sessionSince() {
        try { return Number(sessionStorage.getItem('vlcm_analytics_since')) || Date.now(); }
        catch (e) { return Date.now(); }
    }
    function fbPut(path, body, keepalive) {
        return fetch(DB + '/' + path + '.json', {
            method: 'PUT', keepalive: !!keepalive,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        }).catch(function () { return null; });
    }
    function fbDelete(path, keepalive) {
        return fetch(DB + '/' + path + '.json', { method: 'DELETE', keepalive: !!keepalive })
            .catch(function () { return null; });
    }
    function increment(path) {
        // Server increment của Firebase: cộng dồn nguyên tử phía máy chủ,
        // nhiều khách vào cùng lúc không ghi đè nhau.
        return fbPut(path, { '.sv': { 'increment': 1 } });
    }

    // ---------- Trang hiện tại ----------
    function publicPageKey() {
        var path = (location.pathname || '').replace(/\/+$/, '');
        var file = path.split('/').pop() || '';
        file = file.replace(/\.html$/, '');
        if (!file || file === 'index') return null; // app chính
        return PAGE_LABELS[file] ? file : null;
    }
    var currentView = 'app';
    function currentPageKey() {
        var pub = publicPageKey();
        if (pub) return pub;
        // App: chưa đăng nhập thì đang ở màn hình đăng nhập
        var login = document.getElementById('view-auth');
        if (!email() && login && !login.classList.contains('hidden') && login.style.display !== 'none') return 'dang-nhap';
        return currentView || 'home';
    }

    // ---------- Ghi lượt truy cập (1 lần/phiên/trang) ----------
    var lastVisitorKey = '';
    function trackVisit(pageKey) {
        pageKey = pageKey || currentPageKey();
        var date = vnDateKey();
        // Cờ đếm gắn theo ngày: phiên mở qua nửa đêm giờ VN vẫn được
        // tính lượt cho ngày mới (trước đây cờ không có ngày nên mất lượt).
        var flag = 'vlcm_analytics_counted_' + date + '_' + pageKey;
        var counted = false;
        try { counted = sessionStorage.getItem(flag) === '1'; } catch (e) {}
        if (!counted) {
            try { sessionStorage.setItem(flag, '1'); } catch (e) {}
            increment('leaderboard/_analytics/' + date + '/total');
            increment('leaderboard/_analytics/' + date + '/pages/' + pageKey);
        }
        // Bản ghi người ghé hôm nay (để giáo viên thấy ai đã vào);
        // đăng nhập sau khi vào với tư cách khách thì cập nhật tên.
        var name = displayName();
        if (date + '|' + name !== lastVisitorKey) {
            lastVisitorKey = date + '|' + name;
            fbPut('leaderboard/_analytics/' + date + '/visitors/' + sessionKey(), {
                name: name, page: pageKey, firstSeen: sessionSince()
            });
        }
    }

    // ---------- Xem lời giải: ai mở xem đáp án chi tiết ----------
    window.vlcmTrackSolution = function (examName) {
        try {
            var date = vnDateKey();
            increment('leaderboard/_analytics/' + date + '/pages/loi-giai');
            fbPut('leaderboard/_analytics/' + date + '/solutions/' + sessionKey() + '-' + Date.now().toString(36), {
                name: displayName(), exam: String(examName || '').slice(0, 120), at: Date.now()
            });
        } catch (e) {}
    };

    // ---------- Presence: ai đang online ----------
    function heartbeat() {
        if (document.hidden) return; // tab ẩn: tạm dừng, tiết kiệm băng thông
        var key = currentPageKey();
        fbPut('leaderboard/_analyticsOnline/' + sessionKey(), {
            name: displayName(), page: key,
            pageLabel: PAGE_LABELS[key] || key,
            since: sessionSince(), lastSeen: Date.now()
        });
        trackVisit(key); // bắt kịp đăng nhập/đổi view
        refreshTeacherNav();
    }
    function leavePresence() { fbDelete('leaderboard/_analyticsOnline/' + sessionKey(), true); }

    // ---------- Dashboard giáo viên ----------
    function refreshTeacherNav() {
        var nav = document.getElementById('nav-analytics');
        if (nav) nav.classList.toggle('hidden', !isTeacher());
    }
    var dashTimer = null;
    function fmtTime(ts) {
        if (!ts) return '—';
        var d = new Date(ts);
        return d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) +
            ' ' + d.toLocaleDateString('vi-VN');
    }
    function fmtAgo(ts, now) {
        var sec = Math.max(0, Math.round((now - ts) / 1000));
        if (sec < 60) return sec + ' giây trước';
        if (sec < 3600) return Math.round(sec / 60) + ' phút trước';
        if (sec < 86400) return Math.round(sec / 3600) + ' giờ trước';
        return Math.round(sec / 86400) + ' ngày trước';
    }
    function parseHistTime(v) {
        if (!v) return 0;
        if (typeof v === 'number') return v;
        var m = String(v).match(/(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{2}))?/);
        if (m) return new Date(+m[3], +m[2] - 1, +m[1], +(m[4] || 0), +(m[5] || 0)).getTime();
        var t = Date.parse(v);
        return isNaN(t) ? 0 : t;
    }
    function fetchCached(url) {
        if (typeof vlcmFetchJsonCached === 'function') {
            return vlcmFetchJsonCached(url).then(function (r) { return r.data; });
        }
        return fetch(url).then(function (r) { return r.ok ? r.json() : null; });
    }

    function renderAnalytics() {
        var host = document.getElementById('analytics-content');
        if (!host) return;
        if (!isTeacher()) {
            host.innerHTML = '<div class="an-card">Mục này chỉ dành cho giáo viên.</div>';
            return;
        }
        host.innerHTML = '<div class="an-card">Đang tải số liệu…</div>';
        loadAnalytics(host);
        if (dashTimer) clearInterval(dashTimer);
        dashTimer = setInterval(function () {
            var view = document.getElementById('view-analytics');
            if (!view || view.classList.contains('hidden') || document.hidden) return;
            loadAnalytics(host);
        }, 60000);
    }
    window.renderAnalytics = renderAnalytics;
    window.vlcmAnalyticsRefresh = function () {
        var host = document.getElementById('analytics-content');
        if (host && isTeacher()) loadAnalytics(host);
    };

    function loadAnalytics(host) {
        var now = Date.now();
        var days = [];
        for (var i = 6; i >= 0; i--) days.push(vnDateKey(now - i * 86400 * 1000));
        var pAnalytics = fetchCached(DB + '/leaderboard/_analytics.json?orderBy=%22%24key%22&startAt=%22' + days[0] + '%22')
            .catch(function () { return null; });
        var pOnline = fetchCached(DB + '/leaderboard/_analyticsOnline.json').catch(function () { return null; });
        var pUsers = fetchCached(DB + '/users.json').catch(function () { return null; });

        Promise.all([pAnalytics, pOnline, pUsers]).then(function (res) {
            var analytics = res[0] || {}, online = res[1] || {}, users = res[2] || {};

            // --- Đang online (lọc hết hạn 2 phút + dọn bản ghi cũ) ---
            var onlineRows = [], stale = [];
            Object.keys(online).forEach(function (k) {
                var o = online[k] || {};
                if (o.lastSeen && now - o.lastSeen <= ONLINE_TTL_MS) onlineRows.push(o);
                else stale.push(k);
            });
            stale.slice(0, 50).forEach(function (k) { fbDelete('leaderboard/_analyticsOnline/' + k); });
            onlineRows.sort(function (a, b) { return (a.since || 0) - (b.since || 0); });

            // --- Lượt truy cập 7 ngày ---
            var totals = days.map(function (d) { return (analytics[d] && analytics[d].total) || 0; });
            var maxTotal = Math.max.apply(null, totals.concat([1]));
            var today = analytics[days[6]] || {};
            var pageTotals = {};
            days.forEach(function (d) {
                var pages = (analytics[d] && analytics[d].pages) || {};
                Object.keys(pages).forEach(function (p) { pageTotals[p] = (pageTotals[p] || 0) + (pages[p] || 0); });
            });
            var topPages = Object.keys(pageTotals).sort(function (a, b) { return pageTotals[b] - pageTotals[a]; }).slice(0, 8);
            var visitorsToday = Object.keys(today.visitors || {}).map(function (k) { return today.visitors[k]; })
                .sort(function (a, b) { return (b.firstSeen || 0) - (a.firstSeen || 0); });

            // --- Tài khoản hoạt động gần đây ---
            var recent = [];
            Object.keys(users).forEach(function (k) {
                var u = users[k] || {};
                var last = 0, hist = Array.isArray(u.examHistory) ? u.examHistory : [];
                hist.forEach(function (h) {
                    if (h && typeof h === 'object') {
                        last = Math.max(last, parseHistTime(h.timestamp || h.date || h.time || h.completedAt || h.createdAt));
                    }
                });
                if (!last && u.lastExamDate) last = parseHistTime(u.lastExamDate + 'T12:00:00');
                recent.push({ name: u.name || k, exams: hist.length, last: last, streak: u.streak || 0 });
            });
            recent.sort(function (a, b) { return b.last - a.last; });

            var dayLabel = function (d) { var p = d.split('-'); return p[2] + '/' + p[1]; };
            host.innerHTML =
                '<div class="an-head"><h1>📈 Thống kê truy cập</h1>' +
                '<button type="button" class="an-refresh" onclick="vlcmAnalyticsRefresh()">↻ Làm mới</button></div>' +

                '<div class="an-card"><h2>🟢 Đang online bây giờ: ' + onlineRows.length + ' người</h2>' +
                (onlineRows.length
                    ? '<table class="an-table"><tr><th>Tên</th><th>Đang ở</th><th>Vào từ</th><th>Hoạt động cuối</th></tr>' +
                      onlineRows.map(function (o) {
                          return '<tr><td><span class="an-dot"></span>' + esc(o.name || 'Khách') + '</td><td>' +
                              esc(o.pageLabel || PAGE_LABELS[o.page] || o.page || '—') + '</td><td>' + fmtTime(o.since) +
                              '</td><td>' + fmtAgo(o.lastSeen, now) + '</td></tr>';
                      }).join('') + '</table>'
                    : '<p class="an-empty">Hiện không có ai đang mở web (ngoài bạn nếu vừa rời trang này).</p>') +
                '</div>' +

                '<div class="an-grid">' +
                '<div class="an-card"><h2>Lượt truy cập 7 ngày qua</h2>' +
                '<p class="an-big">Hôm nay: <strong>' + (today.total || 0) + '</strong> lượt · ' +
                visitorsToday.length + ' phiên ghé</p>' +
                '<div class="an-bars">' + days.map(function (d, i) {
                    return '<div class="an-bar-col"><div class="an-bar-num">' + totals[i] + '</div>' +
                        '<div class="an-bar" style="height:' + Math.max(4, Math.round(totals[i] / maxTotal * 120)) + 'px"></div>' +
                        '<div class="an-bar-day">' + dayLabel(d) + '</div></div>';
                }).join('') + '</div></div>' +

                '<div class="an-card"><h2>Trang được vào nhiều nhất (7 ngày)</h2>' +
                (topPages.length
                    ? '<table class="an-table"><tr><th>Trang</th><th>Lượt</th></tr>' + topPages.map(function (p) {
                        return '<tr><td>' + esc(PAGE_LABELS[p] || p) + '</td><td><strong>' + pageTotals[p] + '</strong></td></tr>';
                    }).join('') + '</table>'
                    : '<p class="an-empty">Chưa có số liệu — số liệu bắt đầu ghi từ khi tính năng này lên web.</p>') +
                '</div></div>' +

                '<div class="an-grid">' +
                '<div class="an-card"><h2>Ai đã ghé hôm nay</h2>' +
                (visitorsToday.length
                    ? '<table class="an-table"><tr><th>Tên</th><th>Trang đầu</th><th>Lúc</th></tr>' +
                      visitorsToday.slice(0, 30).map(function (v) {
                          return '<tr><td>' + esc(v.name || 'Khách') + '</td><td>' + esc(PAGE_LABELS[v.page] || v.page || '—') +
                              '</td><td>' + fmtTime(v.firstSeen) + '</td></tr>';
                      }).join('') + '</table>'
                    : '<p class="an-empty">Hôm nay chưa ghi nhận phiên nào.</p>') +
                '</div>' +

                '<div class="an-card"><h2>Tài khoản hoạt động gần đây</h2>' +
                '<table class="an-table"><tr><th>Tên</th><th>Bài đã làm</th><th>Chuỗi</th><th>Lần cuối</th></tr>' +
                recent.slice(0, 15).map(function (r) {
                    return '<tr><td>' + esc(r.name) + '</td><td>' + r.exams + '</td><td>' + r.streak +
                        ' ngày</td><td>' + (r.last ? fmtTime(r.last) : 'Chưa làm bài') + '</td></tr>';
                }).join('') + '</table></div></div>' +

                '<p class="an-note">Số liệu ghi từ khi tính năng này lên web; mỗi phiên tính 1 lượt cho mỗi trang. ' +
                'Đang online = còn mở tab trong 2 phút gần nhất. Tự làm mới mỗi 60 giây khi mở trang này.</p>';
        }).catch(function () {
            host.innerHTML = '<div class="an-card">Không tải được số liệu, bạn bấm Làm mới thử lại nhé. ' +
                '<button type="button" class="an-refresh" onclick="vlcmAnalyticsRefresh()">↻ Làm mới</button></div>';
        });
    }

    // ---------- Khởi động ----------
    function init() {
        sessionKey();
        trackVisit(currentPageKey());
        heartbeat();
        setInterval(heartbeat, HEARTBEAT_MS);
        document.addEventListener('visibilitychange', function () { if (!document.hidden) heartbeat(); });
        window.addEventListener('beforeunload', leavePresence);
        // Theo dõi đổi view trong app để presence/đếm trang đúng chỗ
        if (typeof switchView === 'function' && !switchView.__vlcmAnalyticsWrapped) {
            var orig = switchView;
            var wrapped = function (viewName) {
                currentView = viewName;
                var r = orig.apply(this, arguments);
                setTimeout(function () { trackVisit(viewName); heartbeat(); }, 50);
                return r;
            };
            wrapped.__vlcmAnalyticsWrapped = true;
            window.switchView = wrapped;
        }
        refreshTeacherNav();
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();

    // Lộ ra cho kiểm thử
    window.__vlcmAnalytics = {
        vnDateKey: vnDateKey, isTeacher: isTeacher, trackVisit: trackVisit,
        heartbeat: heartbeat, displayName: displayName, ONLINE_TTL_MS: ONLINE_TTL_MS
    };
})();
