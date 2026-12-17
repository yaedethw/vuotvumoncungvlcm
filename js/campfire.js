// ============================================================
// LỬA TRẠI TÂM SỰ — game 2D: học sinh ngồi quanh lửa trại, chat với nhau.
// Dữ liệu realtime qua Firebase: campfire/presence, campfire/messages,
// campfire/fire (ném củi cho lửa bùng lên).
// ============================================================
(function () {
    'use strict';
    var SEATS = 12;
    var COLORS = ['#f59e0b', '#38bdf8', '#f472b6', '#34d399', '#a78bfa', '#fb7185',
                  '#facc15', '#4ade80', '#60a5fa', '#e879f9', '#2dd4bf', '#fca5a5'];
    var state = {
        open: false, me: null, seat: -1, color: COLORS[0],
        presence: {}, messages: [], pollTimer: null, beatTimer: null,
        lastFireTs: 0, bubbles: {}, lastSendTs: 0
    };

    function db(path) { return FIREBASE_DB_URL + '/campfire/' + path + '.json'; }
    function safeKey(email) {
        // Mã băm một chiều: không lộ email học sinh qua presence/messages
        var str = String(email || '').toLowerCase(), h1 = 5381, h2 = 52711;
        for (var i = 0; i < str.length; i++) {
            h1 = ((h1 * 33) ^ str.charCodeAt(i)) >>> 0;
            h2 = ((h2 * 31) ^ str.charCodeAt(i)) >>> 0;
        }
        return 'u' + h1.toString(36) + h2.toString(36);
    }
    function safeColor(c) { return COLORS.indexOf(c) >= 0 ? c : COLORS[0]; }
    function isAdmin() {
        var u = (typeof currentUser !== 'undefined' && currentUser) || {};
        return !!(u.isAdmin || u.role === 'admin');
    }
    function esc(s) {
        return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
            .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }
    function myName() {
        var u = (typeof currentUser !== 'undefined' && currentUser) || {};
        return u.name || u.displayName || (u.email || 'Bạn').split('@')[0];
    }
    function myKey() {
        var u = (typeof currentUser !== 'undefined' && currentUser) || {};
        return safeKey(u.email || myName());
    }

    // Nhân vật 2D ngồi xếp bằng, màu áo theo người chơi
    function character(color, flip) {
        return '<svg viewBox="0 0 80 84" class="cf-char-svg" style="transform:scaleX(' + (flip ? -1 : 1) + ')">' +
            '<ellipse cx="40" cy="76" rx="26" ry="6" fill="rgba(0,0,0,.35)"/>' +
            '<path d="M18 72 Q40 58 62 72 L58 78 Q40 70 22 78 Z" fill="#334155"/>' + // chân xếp bằng
            '<path d="M28 44 Q40 36 52 44 L55 66 Q40 72 25 66 Z" fill="' + color + '"/>' + // áo
            '<path d="M28 48 Q18 56 22 66" stroke="' + color + '" stroke-width="7" fill="none" stroke-linecap="round"/>' +
            '<path d="M52 48 Q62 56 58 66" stroke="' + color + '" stroke-width="7" fill="none" stroke-linecap="round"/>' +
            '<circle cx="40" cy="28" r="15" fill="#fcd7b0"/>' + // mặt
            '<path d="M25 26 Q27 10 40 11 Q53 10 55 26 Q48 18 40 19 Q32 18 25 26Z" fill="#3f2d20"/>' + // tóc
            '<circle cx="35" cy="29" r="1.8" fill="#1f2937"/><circle cx="45" cy="29" r="1.8" fill="#1f2937"/>' +
            '<path d="M36 35 Q40 38 44 35" stroke="#b45309" stroke-width="2" fill="none" stroke-linecap="round"/>' +
            '<circle cx="30" cy="34" r="3" fill="#fda4af" opacity=".7"/><circle cx="50" cy="34" r="3" fill="#fda4af" opacity=".7"/>' +
            '</svg>';
    }

    function seatPos(i) {
        // 12 chỗ ngồi vòng quanh lửa, hàng sau cao hơn hàng trước
        // Rải chỗ ngồi quanh vòng để vài người đầu tiên không dồn một góc
        var ORDER = [0, 6, 3, 9, 1, 7, 4, 10, 2, 8, 5, 11];
        var slot = ORDER[i % SEATS];
        var angle = (slot / SEATS) * Math.PI * 2 - Math.PI / 2;
        var rx = 42, ry = 30;
        return {
            left: 50 + Math.cos(angle) * rx,
            top: 56 + Math.sin(angle) * ry,
            back: Math.sin(angle) < -0.25
        };
    }

    function renderScene() {
        var layer = document.getElementById('cf-people');
        if (!layer) return;
        var now = Date.now();
        var people = Object.keys(state.presence)
            .map(function (k) { return Object.assign({ key: k }, state.presence[k]); })
            .filter(function (p) { return now - (p.ts || 0) < 45000; })
            .sort(function (a, b) { return (a.seat || 0) - (b.seat || 0); });
        var countEl = document.getElementById('cf-count');
        if (countEl) countEl.textContent = people.length + ' bạn đang quanh lửa trại';
        layer.innerHTML = people.map(function (p) {
            var pos = seatPos(Math.max(0, Math.min(SEATS - 1, p.seat || 0)));
            var bubble = state.bubbles[p.key];
            var showBubble = bubble && now - bubble.ts < 7000;
            return '<div class="cf-person' + (pos.back ? ' cf-back' : '') + (p.key === state.me ? ' cf-me' : '') +
                '" style="left:' + pos.left + '%;top:' + pos.top + '%">' +
                (showBubble ? '<div class="cf-bubble">' + esc(bubble.text) + '</div>' : '') +
                character(safeColor(p.color), pos.left > 50) +
                '<div class="cf-name">' + esc(p.name || 'Bạn') + (p.key === state.me ? ' (bạn)' : '') + '</div>' +
                '</div>';
        }).join('');
    }

    function renderChat() {
        var box = document.getElementById('cf-chat-list');
        if (!box) return;
        var nearBottom = box.scrollHeight - box.scrollTop - box.clientHeight < 90;
        box.innerHTML = state.messages.slice(-60).map(function (m) {
            var mine = m.key === state.me;
            var time = new Date(m.ts || Date.now());
            var hh = String(time.getHours()).padStart(2, '0') + ':' + String(time.getMinutes()).padStart(2, '0');
            return '<div class="cf-msg' + (mine ? ' cf-msg-me' : '') + '">' +
                '<span class="cf-msg-name" style="color:' + safeColor(m.color) + '">' + esc(m.name || 'Bạn') + '</span>' +
                '<span class="cf-msg-text">' + esc(m.text) + '</span>' +
                '<span class="cf-msg-time">' + hh + '</span>' +
                (isAdmin() && m._id ? '<button type="button" class="cf-msg-del" title="Xóa tin nhắn" onclick="campfireDelete(\'' + esc(m._id) + '\')">✕</button>' : '') +
                '</div>';
        }).join('') || '<p class="cf-chat-empty">Chưa có ai nói gì. Bạn mở lời trước nhé, lửa đang ấm lắm 🔥</p>';
        if (nearBottom) box.scrollTop = box.scrollHeight;
    }

    function flareFire(big) {
        var fire = document.getElementById('cf-fire');
        if (!fire) return;
        fire.classList.remove('cf-flare');
        void fire.offsetWidth;
        fire.classList.add('cf-flare');
        if (big) {
            var sparks = document.getElementById('cf-sparks');
            if (sparks) {
                sparks.innerHTML = Array.from({ length: 16 }, function (_, i) {
                    return '<span style="left:' + (38 + Math.random() * 24) + '%;animation-delay:' +
                        (Math.random() * 0.5) + 's;--dx:' + (Math.random() * 70 - 35) + 'px"></span>';
                }).join('');
            }
        }
    }

    async function poll() {
        if (!state.open || document.hidden) return;
        try {
            // Không dùng bộ nhớ đệm ETag cho lửa trại: truy vấn tin nhắn
            // qua ETag có thể trả dữ liệu cũ khiến đầu kia không thấy tin mới.
            var fetchJson = function (u) {
                var sep = u.indexOf('?') === -1 ? '?' : '&';
                return fetch(u + sep + '_=' + Date.now(), { cache: 'no-store' })
                    .then(function (r) { return r.json(); })
                    .then(function (d) { return { data: d }; });
            };
            var pres = await fetchJson(db('presence'));
            state.presence = (pres.data && !pres.data.error) ? pres.data : {};
            ensureSelfPresent();
            var msgs = await fetchJson(FIREBASE_DB_URL + '/campfire/messages.json?orderBy=%22ts%22&limitToLast=60');
            var list = (msgs.data && !msgs.data.error) ? Object.keys(msgs.data).map(function (k) { return Object.assign({ _id: k }, msgs.data[k]); }) : [];
            list.sort(function (a, b) { return (a.ts || 0) - (b.ts || 0); });
            // Tin nhắn tự xóa sau 15 phút: ẩn khỏi màn hình và dọn khỏi Firebase
            var cutoff = Date.now() - 15 * 60 * 1000;
            var expired = list.filter(function (m) { return (m.ts || 0) < cutoff; });
            list = list.filter(function (m) { return (m.ts || 0) >= cutoff; });
            if (expired.length && Date.now() - (state.lastCleanup || 0) > 60000) {
                state.lastCleanup = Date.now();
                expired.slice(0, 20).forEach(function (m) {
                    if (m._id) fetch(db('messages/' + encodeURIComponent(m._id)), { method: 'DELETE' }).catch(function () {});
                });
            }
            var isNew = list.length !== state.messages.length ||
                (list.length && state.messages.length &&
                 list[list.length - 1]._id !== state.messages[state.messages.length - 1]._id);
            state.messages = list;
            list.slice(-8).forEach(function (m) {
                if (m.key) state.bubbles[m.key] = { text: m.text, ts: m.ts };
            });
            var fire = await fetchJson(db('fire'));
            var fireTs = fire.data && fire.data.ts;
            if (fireTs && fireTs > state.lastFireTs) {
                if (state.lastFireTs) flareFire(true);
                state.lastFireTs = fireTs;
            }
            renderScene();
            if (isNew) renderChat();
        } catch (e) { /* mạng chập chờn thì lần poll sau thử lại */ }
    }

    async function heartbeat() {
        if (!state.open || document.hidden) return;
        try {
            await fetch(db('presence/' + encodeURIComponent(state.me)), {
                method: 'PUT', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name: myName(), color: state.color, seat: state.seat, ts: Date.now() })
            });
        } catch (e) {}
    }

    function pickSeat(presence) {
        var taken = {};
        var now = Date.now();
        Object.keys(presence || {}).forEach(function (k) {
            var p = presence[k];
            if (k !== state.me && now - (p.ts || 0) < 45000) taken[p.seat] = true;
        });
        for (var i = 0; i < SEATS; i++) if (!taken[i]) return i;
        return Math.floor(Math.random() * SEATS);
    }

    // Luôn hiện nhân vật của chính mình ngay cả khi Firebase chưa cho ghi
    function ensureSelfPresent() {
        if (!state.me) return;
        state.presence[state.me] = {
            name: myName(), color: state.color,
            seat: state.seat >= 0 ? state.seat : 0, ts: Date.now()
        };
    }

    window.openCampfire = async function () {
        state.me = myKey();
        var savedColor = null;
        try { savedColor = localStorage.getItem('vlcm_campfire_color'); } catch (e) {}
        if (savedColor && COLORS.indexOf(savedColor) >= 0) state.color = savedColor;
        else {
            var hash = 0;
            for (var i = 0; i < state.me.length; i++) hash = (hash * 31 + state.me.charCodeAt(i)) >>> 0;
            state.color = COLORS[hash % COLORS.length];
        }
        renderColorPicker();
        state.open = true;
        try {
            var res = await fetch(db('presence'));
            var presData = await res.json();
            state.presence = (presData && !presData.error) ? presData : {};
        } catch (e) { state.presence = {}; }
        var mine = state.presence[state.me];
        state.seat = mine && typeof mine.seat === 'number' ? mine.seat : pickSeat(state.presence);
        ensureSelfPresent();
        renderScene();
        await heartbeat();
        await poll();
        renderChat();
        clearInterval(state.pollTimer); clearInterval(state.beatTimer);
        state.pollTimer = setInterval(poll, 4000);
        state.beatTimer = setInterval(heartbeat, 15000);
        var input = document.getElementById('cf-input');
        if (input) setTimeout(function () { input.focus(); }, 350);
    };

    window.closeCampfire = function () {
        if (!state.open) return;
        state.open = false;
        clearInterval(state.pollTimer); clearInterval(state.beatTimer);
        if (state.me) {
            fetch(db('presence/' + encodeURIComponent(state.me)), { method: 'DELETE' }).catch(function () {});
        }
    };

    window.campfireSend = async function (event) {
        if (event) event.preventDefault();
        var input = document.getElementById('cf-input');
        var text = (input.value || '').trim().slice(0, 300);
        if (!text) return;
        if (Date.now() - state.lastSendTs < 1200) return; // chống spam
        state.lastSendTs = Date.now();
        input.value = '';
        var msg = { key: state.me, name: myName(), color: state.color, text: text, ts: Date.now() };
        state.messages.push(msg);
        state.bubbles[state.me] = { text: text, ts: msg.ts };
        renderChat(); renderScene();
        try {
            await fetch(db('messages'), {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(msg)
            });
        } catch (e) {
            if (typeof showToast === 'function') showToast('Chưa gửi được tin nhắn, bạn thử lại nhé.', 'error');
        }
    };

    window.campfireEmote = function (emoji) {
        var input = document.getElementById('cf-input');
        input.value = emoji;
        window.campfireSend();
    };

    window.campfireThrowLog = async function () {
        flareFire(true);
        try {
            await fetch(db('fire'), {
                method: 'PUT', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ts: Date.now(), by: myName() })
            });
            state.lastFireTs = Date.now();
        } catch (e) {}
    };

    function renderColorPicker() {
        var box = document.getElementById('cf-colors');
        if (!box) return;
        box.innerHTML = COLORS.map(function (c) {
            return '<button type="button" class="cf-color' + (c === state.color ? ' active' : '') +
                '" style="background:' + c + '" onclick="campfirePickColor(\'' + c + '\')" title="Màu áo"></button>';
        }).join('');
    }
    window.campfirePickColor = function (color) {
        state.color = color;
        try { localStorage.setItem('vlcm_campfire_color', color); } catch (e) {}
        renderColorPicker();
        heartbeat().then(poll);
    };

    document.addEventListener('visibilitychange', function () {
        if (!document.hidden && state.open) { heartbeat().then(poll); }
    });
    window.campfireDelete = async function (id) {
        if (!isAdmin() || !id) return;
        if (!window.confirm('Xóa tin nhắn này khỏi lửa trại?')) return;
        state.messages = state.messages.filter(function (m) { return m._id !== id; });
        renderChat();
        try { await fetch(db('messages/' + encodeURIComponent(id)), { method: 'DELETE' }); } catch (e) {}
        poll();
    };
    window.addEventListener('beforeunload', function () { window.closeCampfire(); });
})();
