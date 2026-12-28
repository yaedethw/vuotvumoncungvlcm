// THỜI KHÓA BIỂU — học sinh tự lập lịch học tuần (Thứ 2 → Chủ nhật).
// Lưu theo tài khoản: Firebase users/<key>/timetable (PATCH riêng nhánh này,
// không đụng dữ liệu khác) + bản dự phòng localStorage theo email để mở
// nhanh/offline. Đăng nhập máy khác vẫn thấy lịch của mình.
(function () {
    var TT_DAYS = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7', 'Chủ nhật'];
    var ttItems = null;      // null = chưa tải
    var ttHistory = null;    // lịch sử buổi đã hoàn thành, null = chưa tải
    var ttEditingId = null;
    var ttDragId = null;

    function ttEsc(s) {
        return String(s == null ? '' : s)
            .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }
    function ttEmail() {
        return (typeof currentSessionEmail !== 'undefined' && currentSessionEmail) || '';
    }
    function ttSafeKey() { return ttEmail().replace(/[.#$\[\]]/g, '_'); }
    function ttLocalKey() { return 'vlcm_timetable:' + ttEmail(); }
    function ttValidTime(t) { return /^([01]\d|2[0-3]):[0-5]\d$/.test(String(t || '')); }
    function ttClean(list) {
        if (!Array.isArray(list)) return [];
        return list.filter(function (it) {
            return it && typeof it === 'object'
                && Number.isInteger(it.day) && it.day >= 0 && it.day <= 6
                && ttValidTime(it.start) && ttValidTime(it.end) && it.end > it.start
                && typeof it.title === 'string' && it.title.trim();
        }).map(function (it) {
            return {
                id: String(it.id || ('tt' + Math.random().toString(36).slice(2, 10))),
                day: it.day, start: it.start, end: it.end,
                subject: String(it.subject || '').trim().slice(0, 40),
                doneWeek: /^\d{4}-W\d{2}$/.test(String(it.doneWeek || '')) ? String(it.doneWeek) : '',
                title: it.title.trim().slice(0, 120),
                note: String(it.note || '').trim().slice(0, 300)
            };
        }).sort(function (a, b) {
            return a.day - b.day || (a.start < b.start ? -1 : a.start > b.start ? 1 : 0);
        });
    }
    function ttHistoryLocalKey() { return 'vlcm_timetable_history:' + ttEmail(); }
    function ttCleanHistory(list) {
        if (!Array.isArray(list)) return [];
        return list.filter(function (h) {
            return h && typeof h === 'object' && typeof h.itemId === 'string' && h.itemId
                && /^\d{4}-W\d{2}$/.test(String(h.week || ''))
                && Number.isInteger(h.day) && h.day >= 0 && h.day <= 6
                && ttValidTime(h.start) && ttValidTime(h.end)
                && typeof h.title === 'string' && h.title.trim()
                && !isNaN(Date.parse(h.completedAt));
        }).map(function (h) {
            return {
                id: String(h.id || (h.itemId + '|' + h.week)),
                itemId: h.itemId, week: h.week, day: h.day,
                start: h.start, end: h.end,
                subject: String(h.subject || '').trim().slice(0, 40),
                title: h.title.trim().slice(0, 120),
                note: String(h.note || '').trim().slice(0, 300),
                completedAt: new Date(h.completedAt).toISOString()
            };
        }).sort(function (a, b) { return Date.parse(b.completedAt) - Date.parse(a.completedAt); })
          .slice(0, 500);
    }
    function ttLoadHistoryLocal() {
        try { return ttCleanHistory(JSON.parse(localStorage.getItem(ttHistoryLocalKey()) || 'null')); }
        catch (e) { return []; }
    }
    function ttEnsureHistory() {
        if (ttHistory !== null) return;
        var fromUser = (typeof currentUser !== 'undefined' && currentUser)
            ? ttCleanHistory(currentUser.timetableHistory) : [];
        ttHistory = fromUser.length ? fromUser : ttLoadHistoryLocal();
    }
    function ttRecordHistory(it, week) {
        ttEnsureHistory();
        var id = it.id + '|' + week;
        ttHistory = ttHistory.filter(function (h) { return h.id !== id; });
        ttHistory.unshift({
            id: id, itemId: it.id, week: week, day: it.day,
            start: it.start, end: it.end, subject: it.subject || '',
            title: it.title, note: it.note || '', completedAt: new Date().toISOString()
        });
        ttHistory = ttCleanHistory(ttHistory);
    }
    function ttRemoveHistory(itemId, week) {
        ttEnsureHistory();
        var id = itemId + '|' + (week || ttCurrentWeekKey());
        ttHistory = ttHistory.filter(function (h) { return h.id !== id; });
    }
    function ttTodayIndex() {
        var d = new Date().getDay(); // 0 = Chủ nhật
        return d === 0 ? 6 : d - 1;
    }
    function ttDayIndexOf(date) {
        var d = date.getDay();
        return d === 0 ? 6 : d - 1;
    }
    // Mã tuần ISO theo giờ Việt Nam: dấu tích chỉ tính cho tuần này,
    // sang tuần mới buổi học tự trở lại chưa hoàn thành.
    function ttWeekKeyOfParts(year, month, day) {
        var date = new Date(Date.UTC(year, month - 1, day));
        var dayNum = date.getUTCDay() || 7; // Thứ 2=1 ... Chủ nhật=7
        date.setUTCDate(date.getUTCDate() + 4 - dayNum); // thứ Năm của tuần ISO
        var yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
        var week = Math.ceil((((date - yearStart) / 86400000) + 1) / 7);
        return date.getUTCFullYear() + '-W' + String(week).padStart(2, '0');
    }
    function ttCurrentWeekKey(now) {
        now = now || new Date();
        try {
            var parts = new Intl.DateTimeFormat('en-CA', {
                timeZone: 'Asia/Bangkok', year: 'numeric', month: '2-digit', day: '2-digit'
            }).formatToParts(now);
            var get = function (type) {
                return Number(parts.filter(function (x) { return x.type === type; })[0].value);
            };
            return ttWeekKeyOfParts(get('year'), get('month'), get('day'));
        } catch (e) {
            return ttWeekKeyOfParts(now.getFullYear(), now.getMonth() + 1, now.getDate());
        }
    }
    function ttIsDone(it, now) { return !!it && it.doneWeek === ttCurrentWeekKey(now); }

    // ---------- Nhắc lịch học bằng thông báo hệ thống ----------
    // Web tĩnh không có máy chủ đẩy (push server) nên thông báo chỉ hiện
    // khi VLCM đang mở hoặc PWA/tab còn chạy nền theo khả năng trình
    // duyệt; đóng hẳn web/app thì không nhắc được. Nói rõ ngay trong trang.
    var TT_LEAD_OPTIONS = [5, 10, 15, 30];
    var ttFetchedFor = '';
    function ttReminderKey() { return 'vlcm_timetable_reminder:' + ttEmail(); }
    function ttReminderSettings() {
        var s = {};
        try { s = JSON.parse(localStorage.getItem(ttReminderKey()) || '{}') || {}; } catch (e) {}
        if (TT_LEAD_OPTIONS.indexOf(s.leadMinutes) < 0) s.leadMinutes = 15;
        s.enabled = !!s.enabled;
        if (!s.notified || typeof s.notified !== 'object') s.notified = {};
        return s;
    }
    function ttSaveReminderSettings(s) {
        // Dọn dấu đã nhắc cũ hơn 8 ngày để không phình bộ nhớ máy.
        var cutoff = Date.now() - 8 * 24 * 3600 * 1000;
        Object.keys(s.notified || {}).forEach(function (k) {
            if (!(s.notified[k] > cutoff)) delete s.notified[k];
        });
        try { localStorage.setItem(ttReminderKey(), JSON.stringify(s)); } catch (e) {}
    }
    function ttOccurrences(items, now) {
        var out = [];
        (items || []).forEach(function (it) {
            for (var offset = 0; offset <= 7; offset++) {
                var date = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset);
                if (ttDayIndexOf(date) !== it.day) continue;
                var p = it.start.split(':');
                var startAt = new Date(date.getFullYear(), date.getMonth(), date.getDate(),
                    Number(p[0]), Number(p[1]), 0, 0);
                // Buổi đã tích hoàn thành tuần này thì không nhắc nữa;
                // sang tuần mới doneWeek khác mã tuần nên nhắc lại bình thường.
                if (it.doneWeek === ttWeekKeyOfParts(date.getFullYear(), date.getMonth() + 1, date.getDate())) continue;
                out.push({ item: it, startAt: startAt });
            }
        });
        return out;
    }
    function ttDueReminders(items, now, leadMinutes, notified) {
        return ttOccurrences(items, now).map(function (occ) {
            var remindAt = new Date(occ.startAt.getTime() - leadMinutes * 60000);
            var key = occ.item.id + '|' + occ.startAt.toDateString() + '|' + leadMinutes;
            return {
                item: occ.item, startAt: occ.startAt, remindAt: remindAt, key: key,
                minutesLeft: Math.max(1, Math.ceil((occ.startAt - now) / 60000))
            };
        }).filter(function (r) {
            return r.remindAt <= now && now < r.startAt && !(notified && notified[r.key]);
        }).sort(function (a, b) { return a.startAt - b.startAt; });
    }
    function ttNextReminder(items, now, leadMinutes) {
        var upcoming = ttOccurrences(items, now).map(function (occ) {
            return {
                item: occ.item, startAt: occ.startAt,
                remindAt: new Date(occ.startAt.getTime() - leadMinutes * 60000)
            };
        }).filter(function (r) { return r.remindAt > now; })
            .sort(function (a, b) { return a.remindAt - b.remindAt; });
        return upcoming[0] || null;
    }
    function ttEnsureItems() {
        if (ttItems !== null) return;
        var fromUser = (typeof currentUser !== 'undefined' && currentUser)
            ? ttClean(currentUser.timetable) : [];
        ttItems = fromUser.length ? fromUser : ttLoadLocal();
        ttEnsureHistory();
        if (ttEmail() && ttFetchedFor !== ttEmail()
            && typeof FIREBASE_DB_URL !== 'undefined' && !FIREBASE_DB_URL.includes('DAN_LINK')) {
            ttFetchedFor = ttEmail();
            fetch(FIREBASE_DB_URL + '/users/' + encodeURIComponent(ttSafeKey()) + '/timetable.json')
                .then(function (r) { return r.ok ? r.json() : null; })
                .then(function (data) {
                    if (Array.isArray(data)) {
                        ttItems = ttClean(data);
                        if (typeof currentUser !== 'undefined' && currentUser) currentUser.timetable = ttItems;
                        try { localStorage.setItem(ttLocalKey(), JSON.stringify(ttItems)); } catch (e) {}
                        ttCheckReminders();
                        if (document.getElementById('timetable-content')
                            && !document.getElementById('view-timetable').classList.contains('hidden')) ttDraw();
                    }
                }).catch(function () {});
            fetch(FIREBASE_DB_URL + '/users/' + encodeURIComponent(ttSafeKey()) + '/timetableHistory.json')
                .then(function (r) { return r.ok ? r.json() : null; })
                .then(function (data) {
                    if (Array.isArray(data)) {
                        ttHistory = ttCleanHistory(data);
                        if (typeof currentUser !== 'undefined' && currentUser) currentUser.timetableHistory = ttHistory;
                        try { localStorage.setItem(ttHistoryLocalKey(), JSON.stringify(ttHistory)); } catch (e) {}
                        if (document.getElementById('timetable-content')
                            && !document.getElementById('view-timetable').classList.contains('hidden')) ttDraw();
                    }
                }).catch(function () {});
        }
    }
    function ttShowNotification(title, body, tag) {
        var options = {
            body: body, icon: 'icon-192.png', badge: 'icon-192.png',
            tag: tag || 'vlcm-timetable', renotify: true,
            data: { url: './?view=timetable' }
        };
        if ('serviceWorker' in navigator) {
            return navigator.serviceWorker.ready.then(function (reg) {
                return reg.showNotification(title, options);
            }).catch(function () { return ttPlainNotification(title, options); });
        }
        return ttPlainNotification(title, options);
    }
    function ttPlainNotification(title, options) {
        try {
            var n = new Notification(title, options);
            n.onclick = function () {
                window.focus();
                if (typeof switchView === 'function') switchView('timetable');
                n.close();
            };
        } catch (e) {}
        return Promise.resolve();
    }
    function ttCheckReminders() {
        try {
            if (!ttEmail() || !('Notification' in window) || Notification.permission !== 'granted') return;
            var settings = ttReminderSettings();
            if (!settings.enabled) return;
            ttEnsureItems();
            var due = ttDueReminders(ttItems, new Date(), settings.leadMinutes, settings.notified);
            due.forEach(function (r) {
                settings.notified[r.key] = Date.now();
                var it = r.item;
                ttShowNotification(
                    '🔔 Sắp học ' + (it.subject || it.title),
                    it.title + ' · ' + it.start + '–' + it.end + ' · còn ' + r.minutesLeft + ' phút'
                        + (it.note ? ' · ' + it.note : ''),
                    'vlcm-tt-' + r.key
                );
            });
            if (due.length) ttSaveReminderSettings(settings);
        } catch (e) {}
    }
    window.ttToggleReminders = function () {
        var settings = ttReminderSettings();
        if (settings.enabled && 'Notification' in window && Notification.permission === 'granted') {
            settings.enabled = false;
            ttSaveReminderSettings(settings);
            ttDraw();
            if (typeof showToast === 'function') showToast('Đã tắt nhắc lịch học trên máy này.');
            return;
        }
        if (!('Notification' in window)) {
            if (typeof showToast === 'function') showToast('Điện thoại/trình duyệt này chưa hỗ trợ thông báo web. Hãy thêm VLCM vào màn hình chính rồi mở từ biểu tượng đó nhé.');
            return;
        }
        Notification.requestPermission().then(function (permission) {
            if (permission === 'granted') {
                settings.enabled = true;
                ttSaveReminderSettings(settings);
                ttEnsureItems();
                ttShowNotification('🔔 Đã bật nhắc lịch học VLCM',
                    'Mình sẽ nhắc trước buổi học ' + settings.leadMinutes + ' phút khi VLCM đang mở hoặc chạy nền.',
                    'vlcm-tt-enabled');
                ttCheckReminders();
                if (typeof showToast === 'function') showToast('Đã bật thông báo nhắc lịch!');
            } else {
                settings.enabled = false;
                ttSaveReminderSettings(settings);
                if (typeof showToast === 'function') showToast('Chưa được phép hiện thông báo. Em vào cài đặt trình duyệt/ứng dụng VLCM để cho phép thông báo nhé.');
            }
            ttDraw();
        }).catch(function () {
            if (typeof showToast === 'function') showToast('Chưa bật được thông báo trên máy này.');
        });
    };
    window.ttSetLeadMinutes = function (value) {
        var settings = ttReminderSettings();
        var lead = Number(value);
        if (TT_LEAD_OPTIONS.indexOf(lead) >= 0) settings.leadMinutes = lead;
        ttSaveReminderSettings(settings);
        ttCheckReminders();
        ttDraw();
    };
    window.ttTestReminder = function () {
        if (!('Notification' in window) || Notification.permission !== 'granted') {
            window.ttToggleReminders();
            return;
        }
        ttShowNotification('🔔 Thông báo thử từ VLCM',
            'Nhắc lịch học đang hoạt động trên máy này. Bấm vào thông báo để mở Thời khóa biểu.',
            'vlcm-tt-test');
    };
    function ttReminderCardHTML() {
        var settings = ttReminderSettings();
        var supported = 'Notification' in window;
        var permission = supported ? Notification.permission : 'unsupported';
        var active = supported && permission === 'granted' && settings.enabled;
        var status;
        if (!supported) status = 'Trình duyệt này chưa hỗ trợ thông báo web — hãy thêm VLCM vào màn hình chính rồi mở từ biểu tượng VLCM.';
        else if (permission === 'denied') status = 'Thông báo đang bị chặn trên máy này. Vào cài đặt trình duyệt/ứng dụng VLCM → Thông báo → Cho phép, rồi quay lại bấm bật.';
        else if (active) status = 'Đang bật trên máy này — nhắc trước mỗi buổi học ' + settings.leadMinutes + ' phút.';
        else status = 'Chưa bật trên máy này. Bấm nút bên cạnh và chọn Cho phép khi điện thoại hỏi.';
        var next = (ttItems && ttItems.length)
            ? ttNextReminder(ttItems, new Date(), settings.leadMinutes) : null;
        var nextText = next
            ? '<div class="tt-reminder-next">⏭️ Nhắc tiếp theo: <b>'
                + ttEsc(TT_DAYS[next.item.day]) + ' '
                + String(next.remindAt.getHours()).padStart(2, '0') + ':'
                + String(next.remindAt.getMinutes()).padStart(2, '0') + '</b> — '
                + ttEsc(next.item.subject ? next.item.subject + ' · ' : '') + ttEsc(next.item.title)
                + ' (' + ttEsc(next.item.start) + '–' + ttEsc(next.item.end) + ')</div>'
            : '';
        var leadOptions = TT_LEAD_OPTIONS.map(function (m) {
            return '<option value="' + m + '"' + (m === settings.leadMinutes ? ' selected' : '')
                + '>Trước ' + m + ' phút</option>';
        }).join('');
        return '<div class="tt-reminder-card">'
            + '<div class="tt-reminder-main"><h2>🔔 Nhắc lịch học trên điện thoại</h2>'
            + '<p>' + ttEsc(status) + '</p>' + nextText
            + '<details class="tt-reminder-help"><summary>Cách bật trên điện thoại</summary>'
            + '<ol>'
            + '<li><b>Android (Chrome):</b> mở vlcmstudy.online → menu ⋮ → <b>Thêm vào màn hình chính / Cài đặt ứng dụng</b>.</li>'
            + '<li><b>iPhone (Safari):</b> mở vlcmstudy.online → nút Chia sẻ → <b>Thêm vào Màn hình chính</b> (iOS 16.4 trở lên).</li>'
            + '<li>Mở VLCM từ biểu tượng ngoài màn hình chính, đăng nhập, vào <b>Thời khóa biểu</b> → bấm <b>Bật thông báo nhắc lịch</b> → chọn <b>Cho phép</b>.</li>'
            + '</ol>'
            + '<p class="tt-reminder-limit">Lưu ý thật: web chưa có máy chủ đẩy thông báo, nên chỉ nhắc khi VLCM đang mở hoặc còn chạy nền. Đóng hẳn ứng dụng/trình duyệt thì điện thoại sẽ không hiện nhắc.</p>'
            + '</details></div>'
            + '<div class="tt-reminder-controls">'
            + '<label>Nhắc trước<select onchange="ttSetLeadMinutes(this.value)">' + leadOptions + '</select></label>'
            + '<button type="button" class="tt-reminder-btn' + (active ? ' is-on' : '') + '" onclick="ttToggleReminders()">'
            + (active ? 'Tắt thông báo nhắc lịch' : 'Bật thông báo nhắc lịch') + '</button>'
            + (permission === 'granted'
                ? '<button type="button" class="tt-reminder-test" onclick="ttTestReminder()">Gửi thông báo thử</button>' : '')
            + '</div></div>';
    }
    // Mở từ thông báo: service worker nhắn về, hoặc URL có ?view=timetable.
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.addEventListener('message', function (event) {
            if (event.data && event.data.type === 'vlcm-open-timetable'
                && typeof switchView === 'function') switchView('timetable');
        });
    }
    (function ttOpenFromNotification() {
        try {
            if (new URLSearchParams(location.search).get('view') !== 'timetable') return;
            var tries = 0;
            var timer = setInterval(function () {
                tries++;
                if (typeof currentUser !== 'undefined' && currentUser
                    && typeof switchView === 'function') {
                    clearInterval(timer);
                    switchView('timetable');
                    var url = new URL(location.href);
                    url.searchParams.delete('view');
                    history.replaceState(null, '', url.pathname + url.search + url.hash);
                } else if (tries > 40) clearInterval(timer);
            }, 500);
        } catch (e) {}
    })();
    setInterval(ttCheckReminders, 20000);
    document.addEventListener('visibilitychange', function () {
        if (!document.hidden) ttCheckReminders();
    });
    setTimeout(ttCheckReminders, 1500);
    // Chỉ để kiểm thử logic thời gian nhắc.
    window.__ttReminderTest = { due: ttDueReminders, next: ttNextReminder };

    function ttLoadLocal() {
        try { return ttClean(JSON.parse(localStorage.getItem(ttLocalKey()) || 'null')); }
        catch (e) { return []; }
    }
    function ttSave() {
        ttItems = ttClean(ttItems);
        ttEnsureHistory();
        ttHistory = ttCleanHistory(ttHistory);
        if (typeof currentUser !== 'undefined' && currentUser) {
            currentUser.timetable = ttItems;
            currentUser.timetableHistory = ttHistory;
        }
        try { localStorage.setItem(ttLocalKey(), JSON.stringify(ttItems)); } catch (e) {}
        try { localStorage.setItem(ttHistoryLocalKey(), JSON.stringify(ttHistory)); } catch (e) {}
        if (typeof vlcmSaveSession === 'function') vlcmSaveSession();
        if (ttEmail() && typeof FIREBASE_DB_URL !== 'undefined' && !FIREBASE_DB_URL.includes('DAN_LINK')) {
            fetch(FIREBASE_DB_URL + '/users/' + encodeURIComponent(ttSafeKey()) + '.json', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ timetable: ttItems, timetableHistory: ttHistory })
            }).catch(function () {});
        }
        ttCheckReminders();
    }

    window.renderTimetable = function () {
        var box = document.getElementById('timetable-content');
        if (!box) return;
        if (ttItems === null) {
            // Ưu tiên bản trong hồ sơ đã đăng nhập, rồi bản trên máy,
            // sau đó kéo bản mới nhất từ Firebase về đối chiếu.
            var fromUser = (typeof currentUser !== 'undefined' && currentUser)
                ? ttClean(currentUser.timetable) : [];
            ttItems = fromUser.length ? fromUser : ttLoadLocal();
            ttEnsureHistory();
            if (ttEmail() && typeof FIREBASE_DB_URL !== 'undefined' && !FIREBASE_DB_URL.includes('DAN_LINK')) {
                fetch(FIREBASE_DB_URL + '/users/' + encodeURIComponent(ttSafeKey()) + '/timetableHistory.json')
                    .then(function (r) { return r.ok ? r.json() : null; })
                    .then(function (data) {
                        if (Array.isArray(data)) {
                            ttHistory = ttCleanHistory(data);
                            if (typeof currentUser !== 'undefined' && currentUser) currentUser.timetableHistory = ttHistory;
                            try { localStorage.setItem(ttHistoryLocalKey(), JSON.stringify(ttHistory)); } catch (e) {}
                            ttDraw();
                        }
                    }).catch(function () {});
                fetch(FIREBASE_DB_URL + '/users/' + encodeURIComponent(ttSafeKey()) + '/timetable.json')
                    .then(function (r) { return r.ok ? r.json() : null; })
                    .then(function (data) {
                        if (Array.isArray(data)) {
                            ttItems = ttClean(data);
                            if (typeof currentUser !== 'undefined' && currentUser) currentUser.timetable = ttItems;
                            try { localStorage.setItem(ttLocalKey(), JSON.stringify(ttItems)); } catch (e) {}
                            ttDraw();
                        }
                    }).catch(function () {});
            }
        }
        ttDraw();
    };

    function ttDraw() {
        var box = document.getElementById('timetable-content');
        if (!box) return;
        var today = ttTodayIndex();
        var totalMinutes = ttItems.reduce(function (sum, it) {
            var s = it.start.split(':'), e = it.end.split(':');
            return sum + (Number(e[0]) * 60 + Number(e[1])) - (Number(s[0]) * 60 + Number(s[1]));
        }, 0);
        var hours = Math.floor(totalMinutes / 60), mins = totalMinutes % 60;
        var todayCount = ttItems.filter(function (it) { return it.day === today; }).length;
        var doneCount = ttItems.filter(function (it) { return ttIsDone(it); }).length;
        ttEnsureHistory();

        var html = '<div class="tt-wrap">'
            + '<div class="tt-head"><div><h1>🗓️ Thời khóa biểu</h1>'
            + '<p>Tự xếp lịch học cả tuần của em — thêm, sửa, xóa thoải mái, lịch tự lưu theo tài khoản.</p></div>'
            + '<button type="button" class="tt-add-btn" onclick="ttOpenForm()">＋ Thêm buổi học</button></div>'
            + '<div class="tt-stats">'
            + '<span class="tt-stat">📚 <b>' + ttItems.length + '</b> buổi / tuần</span>'
            + '<span class="tt-stat">⏰ <b>' + hours + ' giờ' + (mins ? ' ' + mins + ' phút' : '') + '</b> học / tuần</span>'
            + '<span class="tt-stat">📌 Hôm nay (' + TT_DAYS[today] + '): <b>' + todayCount + '</b> buổi</span>'
            + '<span class="tt-stat tt-stat-done">✅ Đã hoàn thành tuần này: <b>' + doneCount + '/' + ttItems.length + '</b> buổi</span>'
            + '<span class="tt-stat tt-stat-done">🏆 Tổng đã hoàn thành: <b>' + ttHistory.length + '</b> buổi</span>'
            + '</div><p class="tt-drag-hint">↔️ Kéo buổi học sang thứ khác để đổi lịch. Kéo thả lên một buổi khác để hai buổi đổi thứ cho nhau. Trên điện thoại, bấm <b>Chuyển</b> rồi chọn thứ đích. Học xong bấm <b>dấu tích ✓ ở góc thẻ</b> để đánh dấu hoàn thành tuần này.</p>' + ttReminderCardHTML() + '<div class="tt-grid">';

        TT_DAYS.forEach(function (name, day) {
            var dayItems = ttItems.filter(function (it) { return it.day === day; });
            html += '<div class="tt-day' + (day === today ? ' tt-today' : '') + '" data-tt-day="' + day + '">'
                + '<div class="tt-day-head"><span class="tt-day-name">' + name + '</span>'
                + (day === today ? '<span class="tt-today-tag">Hôm nay</span>' : '')
                + '<button type="button" class="tt-day-add" title="Thêm buổi ' + name + '" onclick="ttOpenForm(' + day + ')">＋</button></div>';
            if (!dayItems.length) {
                html += '<div class="tt-empty">Chưa có buổi học<br>Bấm ＋ để thêm</div>';
            }
            dayItems.forEach(function (it) {
                var done = ttIsDone(it);
                html += '<div class="tt-item' + (done ? ' tt-done' : '') + '" draggable="true" data-tt-id="' + ttEsc(it.id) + '" title="Kéo sang thứ khác để đổi lịch">'
                    + '<button type="button" class="tt-check' + (done ? ' is-done' : '') + '" aria-pressed="' + done + '" '
                    + 'title="' + (done ? 'Bỏ đánh dấu hoàn thành' : 'Đánh dấu đã hoàn thành buổi này') + '" '
                    + 'aria-label="' + (done ? 'Bỏ đánh dấu hoàn thành' : 'Đánh dấu đã hoàn thành') + ' ' + ttEsc(it.subject || it.title) + '" '
                    + 'onclick="ttToggleDone(\'' + ttEsc(it.id) + '\')">✓</button>'
                    + '<div class="tt-item-top"><span class="tt-drag-handle" aria-hidden="true">⠿</span><span class="tt-item-time">' + ttEsc(it.start) + ' – ' + ttEsc(it.end) + '</span>'
                    + (it.subject ? '<span class="tt-item-subject">' + ttEsc(it.subject) + '</span>' : '')
                    + '</div>'
                    + '<div class="tt-item-title">' + ttEsc(it.title) + '</div>'
                    + (done ? '<div class="tt-done-label">✅ Đã hoàn thành tuần này</div>' : '')
                    + (it.note ? '<div class="tt-item-note">' + ttEsc(it.note) + '</div>' : '')
                    + '<div class="tt-item-actions">'
                    + '<button type="button" class="tt-btn-move" onclick="ttOpenMove(\'' + ttEsc(it.id) + '\')">↔️ Chuyển</button>'
                    + '<button type="button" class="tt-btn-edit" onclick="ttOpenForm(null,\'' + ttEsc(it.id) + '\')">✏️ Sửa</button>'
                    + '<button type="button" class="tt-btn-del" onclick="ttDelete(\'' + ttEsc(it.id) + '\')">🗑️ Xóa</button>'
                    + '</div></div>';
            });
            html += '</div>';
        });

        html += '</div>' + ttHistoryHTML() + '<p class="tt-save-note">Lịch được lưu theo tài khoản của em — đăng nhập máy khác vẫn thấy nguyên lịch này.</p></div>';
        box.innerHTML = html;
        ttBindDrag(box);
    }


    function ttHistoryHTML() {
        ttEnsureHistory();
        var week = ttCurrentWeekKey();
        var weekCount = ttHistory.filter(function (h) { return h.week === week; }).length;
        var rows = ttHistory.map(function (h) {
            var when = new Date(h.completedAt);
            var whenText = '';
            try {
                whenText = new Intl.DateTimeFormat('vi-VN', {
                    timeZone: 'Asia/Bangkok', day: '2-digit', month: '2-digit', year: 'numeric',
                    hour: '2-digit', minute: '2-digit', hour12: false
                }).format(when);
            } catch (e) { whenText = when.toLocaleString('vi-VN'); }
            return '<div class="tt-history-row"><span class="tt-history-check">✓</span>'
                + '<div class="tt-history-main"><div class="tt-history-title">'
                + (h.subject ? '<span class="tt-item-subject">' + ttEsc(h.subject) + '</span> ' : '')
                + ttEsc(h.title) + '</div>'
                + '<div class="tt-history-meta">' + ttEsc(TT_DAYS[h.day]) + ' · ' + ttEsc(h.start) + '–' + ttEsc(h.end)
                + (h.note ? ' · ' + ttEsc(h.note) : '') + '</div></div>'
                + '<div class="tt-history-when">Hoàn thành<br><b>' + ttEsc(whenText) + '</b></div></div>';
        }).join('');
        return '<section class="tt-history"><div class="tt-history-head"><h2>📜 Lịch sử học</h2>'
            + '<span>Tuần này: <b>' + weekCount + '</b> buổi · Tổng cộng: <b>' + ttHistory.length + '</b> buổi</span></div>'
            + (ttHistory.length ? '<div class="tt-history-list">' + rows + '</div>'
                : '<div class="tt-history-empty">Chưa có buổi nào được tích hoàn thành. Học xong một buổi, bấm dấu tích ✓ ở góc thẻ buổi học là lịch sử sẽ ghi lại ở đây.</div>')
            + '</section>';
    }
    function ttClearNotified(ids) {
        var settings = ttReminderSettings();
        Object.keys(settings.notified || {}).forEach(function (k) {
            if (ids.some(function (id) { return k.indexOf(id + '|') === 0; })) delete settings.notified[k];
        });
        ttSaveReminderSettings(settings);
    }
    function ttMoveItem(id, day) {
        var it = ttItems.filter(function (x) { return x.id === id; })[0];
        if (!it || !Number.isInteger(day) || day < 0 || day > 6 || it.day === day) return false;
        it.day = day;
        it.doneWeek = ''; ttRemoveHistory(id); // đổi ngày thì buổi ở ngày mới chưa học, bỏ dấu tích + gỡ lịch sử tuần này
        ttClearNotified([id]);
        ttSave(); ttDraw();
        if (typeof showToast === 'function') showToast('Đã chuyển ' + (it.subject || it.title) + ' sang ' + TT_DAYS[day] + '.');
        return true;
    }
    function ttSwapItems(id, targetId) {
        var a = ttItems.filter(function (x) { return x.id === id; })[0];
        var b = ttItems.filter(function (x) { return x.id === targetId; })[0];
        if (!a || !b || a.id === b.id || a.day === b.day) return false;
        var day = a.day; a.day = b.day; b.day = day;
        a.doneWeek = ''; b.doneWeek = ''; ttRemoveHistory(a.id); ttRemoveHistory(b.id); // đổi thứ thì bỏ dấu tích + lịch sử tuần này của cả hai
        ttClearNotified([a.id, b.id]);
        ttSave(); ttDraw();
        if (typeof showToast === 'function') showToast('Đã đổi thứ: ' + (a.subject || a.title) + ' ↔ ' + (b.subject || b.title) + '. Giờ học của mỗi buổi giữ nguyên.');
        return true;
    }
    function ttBindDrag(box) {
        box.querySelectorAll('.tt-item').forEach(function (el) {
            el.addEventListener('dragstart', function (e) {
                ttDragId = el.getAttribute('data-tt-id');
                el.classList.add('tt-dragging');
                if (e.dataTransfer) {
                    e.dataTransfer.effectAllowed = 'move';
                    try { e.dataTransfer.setData('text/plain', ttDragId); } catch (err) {}
                }
            });
            el.addEventListener('dragend', function () {
                ttDragId = null;
                box.querySelectorAll('.tt-dragging,.tt-drop-target,.tt-swap-target').forEach(function (x) {
                    x.classList.remove('tt-dragging', 'tt-drop-target', 'tt-swap-target');
                });
            });
            el.addEventListener('dragover', function (e) {
                if (!ttDragId || ttDragId === el.getAttribute('data-tt-id')) return;
                e.preventDefault(); e.stopPropagation();
                el.classList.add('tt-swap-target');
                if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
            });
            el.addEventListener('dragleave', function () { el.classList.remove('tt-swap-target'); });
            el.addEventListener('drop', function (e) {
                e.preventDefault(); e.stopPropagation();
                var id = ttDragId || (e.dataTransfer && e.dataTransfer.getData('text/plain'));
                ttSwapItems(id, el.getAttribute('data-tt-id'));
            });
        });
        box.querySelectorAll('.tt-day').forEach(function (el) {
            el.addEventListener('dragover', function (e) {
                if (!ttDragId) return;
                e.preventDefault();
                el.classList.add('tt-drop-target');
                if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
            });
            el.addEventListener('dragleave', function (e) {
                if (!el.contains(e.relatedTarget)) el.classList.remove('tt-drop-target');
            });
            el.addEventListener('drop', function (e) {
                e.preventDefault();
                var id = ttDragId || (e.dataTransfer && e.dataTransfer.getData('text/plain'));
                ttMoveItem(id, Number(el.getAttribute('data-tt-day')));
            });
        });
    }
    window.ttToggleDone = function (id) {
        var it = ttItems.filter(function (x) { return x.id === id; })[0];
        if (!it) return false;
        var week = ttCurrentWeekKey();
        var done = it.doneWeek !== week;
        it.doneWeek = done ? week : '';
        if (done) ttRecordHistory(it, week); else ttRemoveHistory(it.id, week);
        ttSave(); ttDraw();
        if (typeof showToast === 'function') showToast(done
            ? '✅ Đã hoàn thành ' + (it.subject || it.title) + ' tuần này. Giỏi lắm!'
            : 'Đã bỏ dấu tích ' + (it.subject || it.title) + '.');
        return done;
    };
    window.__ttDoneTest = { weekKey: ttCurrentWeekKey, weekKeyOfParts: ttWeekKeyOfParts, isDone: ttIsDone, toggle: window.ttToggleDone, history: function () { ttEnsureHistory(); return ttHistory; } };
    window.ttOpenMove = function (id) {
        var it = ttItems.filter(function (x) { return x.id === id; })[0];
        if (!it) return;
        var old = document.getElementById('tt-modal-backdrop');
        if (old) old.remove();
        var dayButtons = TT_DAYS.map(function (name, day) {
            return '<button type="button" class="tt-move-day' + (day === it.day ? ' is-current' : '') + '" '
                + (day === it.day ? 'disabled' : 'onclick="ttMoveTo(\'' + ttEsc(id) + '\',' + day + ')"') + '>'
                + name + (day === it.day ? ' (hiện tại)' : '') + '</button>';
        }).join('');
        var others = ttItems.filter(function (x) { return x.id !== id && x.day !== it.day; });
        var swapOptions = others.map(function (x) {
            return '<option value="' + ttEsc(x.id) + '">' + ttEsc(TT_DAYS[x.day] + ' ' + x.start + '–' + x.end + ' · ' + (x.subject ? x.subject + ' · ' : '') + x.title) + '</option>';
        }).join('');
        var wrap = document.createElement('div');
        wrap.id = 'tt-modal-backdrop';
        wrap.className = 'tt-modal-backdrop';
        wrap.innerHTML = '<div class="tt-modal"><h2>↔️ Chuyển buổi học</h2>'
            + '<p class="tt-move-current"><b>' + ttEsc(it.subject ? it.subject + ' · ' : '') + ttEsc(it.title) + '</b><br>'
            + ttEsc(TT_DAYS[it.day] + ' · ' + it.start + '–' + it.end) + '</p>'
            + '<div class="tt-field"><label>Chuyển sang thứ</label><div class="tt-move-days">' + dayButtons + '</div></div>'
            + (others.length ? '<div class="tt-field"><label>Hoặc đổi thứ với buổi khác</label>'
                + '<select id="tt-swap-target">' + swapOptions + '</select></div>'
                + '<button type="button" class="tt-btn-save tt-swap-btn" onclick="ttSwapWith(\'' + ttEsc(id) + '\')">Đổi thứ hai buổi</button>' : '')
            + '<div class="tt-modal-actions"><button type="button" class="tt-btn-cancel" onclick="ttCloseForm()">Đóng</button></div></div>';
        wrap.addEventListener('click', function (e) { if (e.target === wrap) ttCloseForm(); });
        document.body.appendChild(wrap);
    };
    window.ttMoveTo = function (id, day) { ttCloseForm(); ttMoveItem(id, day); };
    window.ttSwapWith = function (id) {
        var target = document.getElementById('tt-swap-target');
        ttCloseForm();
        if (target) ttSwapItems(id, target.value);
    };
    window.__ttDragTest = { move: ttMoveItem, swap: ttSwapItems };

    window.ttOpenForm = function (day, id) {
        ttEditingId = id || null;
        var it = id ? ttItems.filter(function (x) { return x.id === id; })[0] : null;
        var selDay = it ? it.day : (Number.isInteger(day) ? day : ttTodayIndex());
        var old = document.getElementById('tt-modal-backdrop');
        if (old) old.remove();
        var options = TT_DAYS.map(function (name, i) {
            return '<option value="' + i + '"' + (i === selDay ? ' selected' : '') + '>' + name + '</option>';
        }).join('');
        var wrap = document.createElement('div');
        wrap.id = 'tt-modal-backdrop';
        wrap.className = 'tt-modal-backdrop';
        wrap.innerHTML = '<div class="tt-modal">'
            + '<h2>' + (it ? '✏️ Sửa buổi học' : '＋ Thêm buổi học') + '</h2>'
            + '<div class="tt-field"><label>Thứ</label><select id="tt-f-day">' + options + '</select></div>'
            + '<div class="tt-row tt-row-time-subject">'
            + '<div class="tt-field"><label>Giờ bắt đầu</label><input type="time" id="tt-f-start" value="' + ttEsc(it ? it.start : '19:00') + '"></div>'
            + '<div class="tt-field"><label>Giờ kết thúc</label><input type="time" id="tt-f-end" value="' + ttEsc(it ? it.end : '21:00') + '"></div>'
            + '<div class="tt-field"><label>Môn học</label>'
            + '<input type="text" id="tt-f-subject" maxlength="40" list="tt-subject-suggestions" placeholder="Ví dụ: Hóa" value="' + ttEsc(it ? (it.subject || '') : '') + '">'
            + '<datalist id="tt-subject-suggestions"><option value="Toán"></option><option value="Lí"></option><option value="Hóa"></option><option value="Sinh"></option><option value="Đọc hiểu"></option><option value="Khoa học"></option><option value="THPT"></option></datalist></div>'
            + '</div>'
            + '<div class="tt-field"><label>Nội dung học</label>'
            + '<input type="text" id="tt-f-title" maxlength="120" placeholder="Ví dụ: Live 54 + ôn lại" value="' + ttEsc(it ? it.title : '') + '"></div>'
            + '<div class="tt-field"><label>Ghi chú (không bắt buộc)</label>'
            + '<textarea id="tt-f-note" rows="2" maxlength="300" placeholder="Ví dụ: Làm 20 câu + chữa bài sai">' + ttEsc(it ? it.note : '') + '</textarea></div>'
            + '<div class="tt-modal-actions">'
            + '<button type="button" class="tt-btn-cancel" onclick="ttCloseForm()">Hủy</button>'
            + '<button type="button" class="tt-btn-save" onclick="ttSubmitForm()">' + (it ? 'Lưu thay đổi' : 'Thêm vào lịch') + '</button>'
            + '</div></div>';
        wrap.addEventListener('click', function (e) { if (e.target === wrap) ttCloseForm(); });
        document.body.appendChild(wrap);
        var subjectInput = document.getElementById('tt-f-subject');
        if (subjectInput) subjectInput.focus();
    };
    window.ttCloseForm = function () {
        var el = document.getElementById('tt-modal-backdrop');
        if (el) el.remove();
        ttEditingId = null;
    };
    window.ttSubmitForm = function () {
        var day = Number(document.getElementById('tt-f-day').value);
        var start = document.getElementById('tt-f-start').value;
        var end = document.getElementById('tt-f-end').value;
        var subject = document.getElementById('tt-f-subject').value.trim();
        var title = document.getElementById('tt-f-title').value.trim();
        var note = document.getElementById('tt-f-note').value.trim();
        if (!title) { if (typeof showToast === 'function') showToast('Em nhập nội dung học đã nhé.'); return; }
        if (!ttValidTime(start) || !ttValidTime(end) || end <= start) {
            if (typeof showToast === 'function') showToast('Giờ kết thúc phải sau giờ bắt đầu nhé.');
            return;
        }
        if (ttEditingId) {
            var editingOld = ttItems.filter(function (x) { return x.id === ttEditingId; })[0];
            if (editingOld && editingOld.day !== day) ttRemoveHistory(ttEditingId);
            ttItems = ttItems.map(function (it) {
                return it.id === ttEditingId
                    ? { id: it.id, day: day, start: start, end: end, subject: subject,
                        doneWeek: day === it.day ? (it.doneWeek || '') : '', title: title, note: note } : it;
            });
        } else {
            ttItems.push({
                id: 'tt' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
                day: day, start: start, end: end, subject: subject, doneWeek: '', title: title, note: note
            });
        }
        ttSave();
        ttCloseForm();
        ttDraw();
        if (typeof showToast === 'function') showToast('Đã lưu vào thời khóa biểu!');
    };
    window.ttDelete = function (id) {
        var it = ttItems.filter(function (x) { return x.id === id; })[0];
        if (!it) return;
        if (!confirm('Xóa buổi "' + (it.subject ? it.subject + ' — ' : '') + it.title + '" ' + TT_DAYS[it.day] + ' ' + it.start + '–' + it.end + ' khỏi thời khóa biểu?')) return;
        ttItems = ttItems.filter(function (x) { return x.id !== id; });
        ttSave();
        ttDraw();
        if (typeof showToast === 'function') showToast('Đã xóa buổi học.');
    };
})();
