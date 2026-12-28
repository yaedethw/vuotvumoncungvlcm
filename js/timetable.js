// THỜI KHÓA BIỂU — học sinh tự lập lịch học tuần (Thứ 2 → Chủ nhật).
// Lưu theo tài khoản: Firebase users/<key>/timetable (PATCH riêng nhánh này,
// không đụng dữ liệu khác) + bản dự phòng localStorage theo email để mở
// nhanh/offline. Đăng nhập máy khác vẫn thấy lịch của mình.
(function () {
    var TT_DAYS = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7', 'Chủ nhật'];
    var ttItems = null;      // null = chưa tải
    var ttEditingId = null;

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
                title: it.title.trim().slice(0, 120),
                note: String(it.note || '').trim().slice(0, 300)
            };
        }).sort(function (a, b) {
            return a.day - b.day || (a.start < b.start ? -1 : a.start > b.start ? 1 : 0);
        });
    }
    function ttTodayIndex() {
        var d = new Date().getDay(); // 0 = Chủ nhật
        return d === 0 ? 6 : d - 1;
    }

    function ttLoadLocal() {
        try { return ttClean(JSON.parse(localStorage.getItem(ttLocalKey()) || 'null')); }
        catch (e) { return []; }
    }
    function ttSave() {
        ttItems = ttClean(ttItems);
        if (typeof currentUser !== 'undefined' && currentUser) currentUser.timetable = ttItems;
        try { localStorage.setItem(ttLocalKey(), JSON.stringify(ttItems)); } catch (e) {}
        if (typeof vlcmSaveSession === 'function') vlcmSaveSession();
        if (ttEmail() && typeof FIREBASE_DB_URL !== 'undefined' && !FIREBASE_DB_URL.includes('DAN_LINK')) {
            fetch(FIREBASE_DB_URL + '/users/' + encodeURIComponent(ttSafeKey()) + '.json', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ timetable: ttItems })
            }).catch(function () {});
        }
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
            if (ttEmail() && typeof FIREBASE_DB_URL !== 'undefined' && !FIREBASE_DB_URL.includes('DAN_LINK')) {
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

        var html = '<div class="tt-wrap">'
            + '<div class="tt-head"><div><h1>🗓️ Thời khóa biểu</h1>'
            + '<p>Tự xếp lịch học cả tuần của em — thêm, sửa, xóa thoải mái, lịch tự lưu theo tài khoản.</p></div>'
            + '<button type="button" class="tt-add-btn" onclick="ttOpenForm()">＋ Thêm buổi học</button></div>'
            + '<div class="tt-stats">'
            + '<span class="tt-stat">📚 <b>' + ttItems.length + '</b> buổi / tuần</span>'
            + '<span class="tt-stat">⏰ <b>' + hours + ' giờ' + (mins ? ' ' + mins + ' phút' : '') + '</b> học / tuần</span>'
            + '<span class="tt-stat">📌 Hôm nay (' + TT_DAYS[today] + '): <b>' + todayCount + '</b> buổi</span>'
            + '</div><div class="tt-grid">';

        TT_DAYS.forEach(function (name, day) {
            var dayItems = ttItems.filter(function (it) { return it.day === day; });
            html += '<div class="tt-day' + (day === today ? ' tt-today' : '') + '">'
                + '<div class="tt-day-head"><span class="tt-day-name">' + name + '</span>'
                + (day === today ? '<span class="tt-today-tag">Hôm nay</span>' : '')
                + '<button type="button" class="tt-day-add" title="Thêm buổi ' + name + '" onclick="ttOpenForm(' + day + ')">＋</button></div>';
            if (!dayItems.length) {
                html += '<div class="tt-empty">Chưa có buổi học<br>Bấm ＋ để thêm</div>';
            }
            dayItems.forEach(function (it) {
                html += '<div class="tt-item">'
                    + '<div class="tt-item-top"><span class="tt-item-time">' + ttEsc(it.start) + ' – ' + ttEsc(it.end) + '</span>'
                    + (it.subject ? '<span class="tt-item-subject">' + ttEsc(it.subject) + '</span>' : '')
                    + '</div>'
                    + '<div class="tt-item-title">' + ttEsc(it.title) + '</div>'
                    + (it.note ? '<div class="tt-item-note">' + ttEsc(it.note) + '</div>' : '')
                    + '<div class="tt-item-actions">'
                    + '<button type="button" class="tt-btn-edit" onclick="ttOpenForm(null,\'' + ttEsc(it.id) + '\')">✏️ Sửa</button>'
                    + '<button type="button" class="tt-btn-del" onclick="ttDelete(\'' + ttEsc(it.id) + '\')">🗑️ Xóa</button>'
                    + '</div></div>';
            });
            html += '</div>';
        });

        html += '</div><p class="tt-save-note">Lịch được lưu theo tài khoản của em — đăng nhập máy khác vẫn thấy nguyên lịch này.</p></div>';
        box.innerHTML = html;
    }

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
            ttItems = ttItems.map(function (it) {
                return it.id === ttEditingId
                    ? { id: it.id, day: day, start: start, end: end, subject: subject, title: title, note: note } : it;
            });
        } else {
            ttItems.push({
                id: 'tt' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
                day: day, start: start, end: end, subject: subject, title: title, note: note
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
