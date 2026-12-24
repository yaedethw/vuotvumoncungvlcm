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
        lastFireTs: 0, bubbles: {}, lastSendTs: 0,
        x: 50, y: 78, dir: 1, moving: false, sitting: false, timerEnd: 0, timerLeft: 0, timerDone: false, clockMode: 'countdown', swStart: 0, swElapsed: 0, room: 'chung', roomName: 'Phòng chung VLCM', target: null, keys: {},
        nodes: {}, display: {}, raf: null, lastBeatSent: 0, lastFrame: 0
    };

    function db(path) {
        return state.room === 'chung'
            ? FIREBASE_DB_URL + '/campfire/' + path + '.json'
            : FIREBASE_DB_URL + '/campfireRooms/' + state.room + '/' + path + '.json';
    }
    // campfire + campfireRooms là nhánh Rules auth-only: không có mã
    // Firebase Auth thì mọi yêu cầu đều 401 Permission denied. Phiên
    // đăng nhập khôi phục từ máy mà mất mã (bản cũ lưu mã trong
    // sessionStorage) là nguyên nhân Room báo lỗi Firebase trong khi
    // phần còn lại của web vẫn chạy. Kiểm tra mã trước, báo đúng việc
    // cần làm (đăng nhập lại) thay vì đổ cho Rules/mạng.
    var AUTH_TOAST = 'Room VLCM chưa có mã đăng nhập Firebase. Bạn đăng xuất rồi đăng nhập lại để vào Room nhé.';
    async function ensureRoomAuth(showMessage) {
        try {
            if (typeof window.vlcmEnsureAuthToken === 'function') {
                var token = await window.vlcmEnsureAuthToken();
                if (token) { state.authWarned = false; return true; }
            } else if (typeof window.vlcmFirebaseAuthEnabled === 'function' &&
                       !window.vlcmFirebaseAuthEnabled()) {
                return true; // chưa bật Firebase Auth: Rules mở, không cần mã
            }
        } catch (e) {}
        if (showMessage && !state.authWarned) {
            state.authWarned = true;
            if (typeof showToast === 'function') showToast(AUTH_TOAST, 'error');
        }
        return false;
    }
    function warnAuthOnce() {
        if (state.authWarned) return;
        state.authWarned = true;
        if (typeof showToast === 'function') showToast(AUTH_TOAST, 'error');
    }
    var CHAIRS = [];
    (function () {
        var rows = [67, 75, 83, 91];
        rows.forEach(function (y, r) {
            for (var i = 0; i < 10; i++) CHAIRS.push({ x: 6 + i * 9.8, y: y });
        });
    })();
    function renderChairs() {
        var box = document.getElementById('cf-chairs');
        if (!box || box.children.length) return;
        box.innerHTML = CHAIRS.map(function (c) {
            return '<div class="cf-chair" style="left:' + c.x + '%;top:' + (c.y - 7) + '%"></div>';
        }).join('');
    }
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

    // Nhân vật kiểu Among Us: thân hạt đậu, kính visor, ba lô sau lưng
    function shade(hex, f) {
        var n = parseInt(hex.slice(1), 16);
        var ch = function (sh) { return Math.max(0, Math.min(255, Math.round(((n >> sh) & 255) * f))); };
        return '#' + [16, 8, 0].map(function (sh) { return ch(sh).toString(16).padStart(2, '0'); }).join('');
    }
    function character(color, flip, moving, sitting) {
        var dark = shade(color, 0.68), light = shade(color, 1.22);
        var legs = sitting
            ? '<path d="M30 82 L27 97 M52 82 L55 97" stroke="' + dark + '" stroke-width="11" stroke-linecap="round"/>'
            : '<g class="cf-leg cf-leg-l"><path d="M33 80 L31 97" stroke="' + dark + '" stroke-width="12" stroke-linecap="round"/></g>' +
              '<g class="cf-leg cf-leg-r"><path d="M50 80 L52 97" stroke="' + color + '" stroke-width="12" stroke-linecap="round"/></g>';
        return '<svg viewBox="0 0 86 104" class="cf-char-svg' + (moving && !sitting ? ' cf-walking' : '') + '" style="transform:scaleX(' + (flip ? -1 : 1) + ')">' +
            '<ellipse cx="43" cy="100" rx="22" ry="5" fill="rgba(0,0,0,.42)"/>' +
            '<rect x="8" y="38" width="17" height="36" rx="8" fill="' + dark + '"/>' + // ba lô
            legs +
            '<path d="M24 88 L24 42 Q24 10 44 10 Q66 10 66 40 L66 88 Q55 82 45 88 Q34 82 24 88 Z" fill="' + color + '"/>' + // thân đậu
            '<path d="M24 88 L24 42 Q24 10 44 10 L44 88 Q34 82 24 88 Z" fill="' + light + '" opacity=".35"/>' +
            '<path d="M38 30 Q38 20 50 20 L62 20 Q72 20 72 31 Q72 43 60 43 L50 43 Q38 43 38 30 Z" fill="#0f2a3d"/>' + // visor
            '<path d="M41 29 Q41 23 49 23 L61 23 Q68 23 68 30 Q68 39 59 39 L50 39 Q41 39 41 29 Z" fill="#7dd3fc"/>' +
            '<ellipse cx="52" cy="28" rx="9" ry="3.6" fill="#e0f2fe" opacity=".9" transform="rotate(-8 52 28)"/>' +
            (sitting ? '<circle cx="70" cy="58" r="4" fill="#fda4af" opacity=".8"/>' : '') +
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

    function personPos(p) {
        if (typeof p.x === 'number' && typeof p.y === 'number') return { left: p.x, top: p.y };
        return seatPos(Math.max(0, Math.min(SEATS - 1, p.seat || 0)));
    }
    function renderScene() {
        var layer = document.getElementById('cf-people');
        if (!layer) return;
        var now = Date.now();
        var people = Object.keys(state.presence)
            .map(function (k) { return Object.assign({ key: k }, state.presence[k]); })
            .filter(function (p) { return now - (p.ts || 0) < 45000; });
        var countEl = document.getElementById('cf-count');
        if (countEl) countEl.textContent = people.length + ' bạn đang trong Room VLCM · chạm vào mặt đất hoặc dùng phím WASD/mũi tên để di chuyển';
        var seen = {};
        people.forEach(function (p) {
            seen[p.key] = true;
            var node = state.nodes[p.key];
            if (!node) {
                node = document.createElement('div');
                node.className = 'cf-person' + (p.key === state.me ? ' cf-me' : '');
                layer.appendChild(node);
                state.nodes[p.key] = node;
            }
            var targetPos = p.key === state.me ? { left: state.x, top: state.y } : personPos(p);
            var isSitting = p.key === state.me ? state.sitting : !!p.sitting;
            if (isSitting) targetPos = { left: targetPos.left, top: targetPos.top - 4.5 };
            var pos;
            if (p.key === state.me) { pos = targetPos; state.display[p.key] = pos; }
            else {
                var disp = state.display[p.key];
                if (!disp) { disp = { left: targetPos.left, top: targetPos.top }; state.display[p.key] = disp; }
                // Trượt dần tới vị trí mới nhất (poll 2,5s) thay vì nhảy cóc
                disp.left += (targetPos.left - disp.left) * 0.07;
                disp.top += (targetPos.top - disp.top) * 0.07;
                if (Math.abs(targetPos.left - disp.left) < 0.05) disp.left = targetPos.left;
                if (Math.abs(targetPos.top - disp.top) < 0.05) disp.top = targetPos.top;
                pos = disp;
            }
            var scale = 0.62 + Math.max(0, Math.min(1, (pos.top - 42) / 52)) * 0.62;
            var bubble = state.bubbles[p.key];
            var showBubble = bubble && now - bubble.ts < 7000;
            var moving = p.key === state.me ? state.moving : (!!p.moving || Math.abs(targetPos.left - pos.left) > 0.4 || Math.abs(targetPos.top - pos.top) > 0.4);
            var flip = p.key === state.me ? state.dir < 0 : (p.dir || 1) < 0;
            var isMe = p.key === state.me;
            var mode = isMe ? state.clockMode : (p.clockMode || 'countdown');
            var timerEnd = isMe ? state.timerEnd : (p.timerEnd || 0);
            var timerLeft = timerEnd ? Math.max(0, Math.round((timerEnd - now) / 1000)) : 0;
            var swStart = isMe ? state.swStart : (p.swStart || 0);
            var swElapsed = (isMe ? state.swElapsed : (p.swElapsed || 0)) + (swStart ? Math.floor((now - swStart) / 1000) : 0);
            var fmt = function (sec) { return String(Math.floor(sec / 3600)).padStart(2, '0') + ':' + String(Math.floor(sec / 60) % 60).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0'); };
            var timerBadge = '';
            if (mode === 'stopwatch' && (swStart || swElapsed > 0)) timerBadge = '<div class="cf-timer-badge">⏱️ ' + fmt(swElapsed) + '</div>';
            else if (mode === 'now' && isMe) { var dn = new Date(now); timerBadge = '<div class="cf-timer-badge">🕐 ' + String(dn.getHours()).padStart(2, '0') + ':' + String(dn.getMinutes()).padStart(2, '0') + '</div>'; }
            else if (timerEnd && timerLeft > 0) timerBadge = '<div class="cf-timer-badge">⏱️ ' + String(Math.floor(timerLeft / 60)).padStart(2, '0') + ':' + String(timerLeft % 60).padStart(2, '0') + '</div>';
            var html = timerBadge + (showBubble ? '<div class="cf-bubble">' + esc(bubble.text) + '</div>' : '') +
                character(safeColor(p.color), flip, moving, p.key === state.me ? state.sitting : !!p.sitting) +
                '<div class="cf-name">' + esc(p.name || 'Bạn') + (p.key === state.me ? ' (bạn)' : '') + '</div>';
            if (node._html !== html) { node.innerHTML = html; node._html = html; }
            node.style.left = pos.left + '%';
            node.style.top = pos.top + '%';
            node.style.zIndex = String(4 + Math.round(pos.top));
            node.style.transform = 'translate(-50%,-92%) scale(' + scale.toFixed(3) + ')';
            node.style.filter = 'brightness(' + (0.82 + scale * 0.18).toFixed(3) + ')';
        });
        var disp = document.getElementById('cf-timer-display');
        if (disp) {
            var left = state.timerEnd ? Math.max(0, Math.round((state.timerEnd - now) / 1000)) : state.timerLeft;
            var txt;
            if (state.clockMode === 'now') {
                var d = new Date(now);
                txt = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0') + ':' + String(d.getSeconds()).padStart(2, '0');
            } else if (state.clockMode === 'stopwatch') {
                var el = state.swElapsed + (state.swStart ? Math.floor((now - state.swStart) / 1000) : 0);
                txt = String(Math.floor(el / 3600)).padStart(2, '0') + ':' + String(Math.floor(el / 60) % 60).padStart(2, '0') + ':' + String(el % 60).padStart(2, '0');
            } else {
                txt = String(Math.floor(left / 60)).padStart(2, '0') + ':' + String(left % 60).padStart(2, '0');
            }
            // Kim giờ/phút/giây của đồng hồ tròn
            var ticks = document.getElementById('cf-analog-ticks');
            if (ticks && !ticks.innerHTML) {
                var th = '';
                for (var ti = 0; ti < 12; ti++) {
                    var a = ti * Math.PI / 6;
                    th += '<line x1="' + (50 + Math.sin(a) * 38) + '" y1="' + (50 - Math.cos(a) * 38) + '" x2="' + (50 + Math.sin(a) * 43) + '" y2="' + (50 - Math.cos(a) * 43) + '" stroke="#92400e" stroke-width="' + (ti % 3 === 0 ? 3.4 : 1.8) + '"/>';
                }
                ticks.innerHTML = th;
            }
            var totalSec = state.clockMode === 'now'
                ? (function () { var d2 = new Date(now); return d2.getHours() * 3600 + d2.getMinutes() * 60 + d2.getSeconds(); })()
                : state.clockMode === 'stopwatch'
                    ? state.swElapsed + (state.swStart ? (now - state.swStart) / 1000 : 0)
                    : left;
            var setHand = function (id, deg) { var el2 = document.getElementById(id); if (el2) el2.setAttribute('transform', 'rotate(' + deg + ' 50 50)'); };
            setHand('cf-hand-s', (totalSec % 60) * 6);
            setHand('cf-hand-m', ((totalSec / 60) % 60) * 6);
            setHand('cf-hand-h', ((totalSec / 3600) % 12) * 30);
            if (disp.textContent !== txt) disp.textContent = txt;
            if (state.timerEnd && left <= 0 && !state.timerDone) {
                state.timerDone = true; state.timerEnd = 0; state.timerLeft = 0;
                if (typeof showToast === 'function') showToast('⏰ Hết giờ rồi! Nghỉ ngơi một chút nhé.');
                try { var ctx = new (window.AudioContext || window.webkitAudioContext)(); var o = ctx.createOscillator(); var g = ctx.createGain(); o.connect(g); g.connect(ctx.destination); o.frequency.value = 880; g.gain.value = 0.12; o.start(); o.stop(ctx.currentTime + 0.6); } catch (e) {}
                ensureSelfPresent(); heartbeat();
            }
        }
        Object.keys(state.nodes).forEach(function (k) {
            if (!seen[k]) { state.nodes[k].remove(); delete state.nodes[k]; delete state.display[k]; }
        });
    }

    function clampPos() {
        state.x = Math.max(6, Math.min(94, state.x));
        state.y = Math.max(66, Math.min(95, state.y));
    }
    function moveLoop(ts) {
        if (!state.open) return;
        var dt = Math.min(50, ts - (state.lastFrame || ts)) / 1000;
        state.lastFrame = ts;
        var vx = 0, vy = 0;
        if (state.keys.left) vx -= 1;
        if (state.keys.right) vx += 1;
        if (state.keys.up) vy -= 1;
        if (state.keys.down) vy += 1;
        if (vx || vy) state.target = null;
        else if (state.target) {
            var tx = state.target.x - state.x, ty = state.target.y - state.y;
            if (Math.sqrt(tx * tx + ty * ty) < 1.2) state.target = null;
            else { vx = tx; vy = ty * 1.6; }
        }
        if (state.sitting) {
            // Phím đang giữ lúc ngồi xuống không tính là muốn đứng dậy:
            // chỉ đứng khi thả phím ra rồi bấm lại / chạm chỗ khác.
            if (!state.keys.left && !state.keys.right && !state.keys.up && !state.keys.down) state.sitKeysReleased = true;
            if ((state.sitKeysReleased && (state.keys.left || state.keys.right || state.keys.up || state.keys.down)) || state.target) {
                // Đứng dậy chỉ bước nhẹ ra lối đi giữa hai dãy ghế (+3.5):
                // bước +6 như trước rơi đúng vào vùng ngồi của dãy ghế
                // dưới (dãy cách nhau 8, vùng ngồi ±2.6) nên vừa đứng đã
                // bị hút ngồi xuống dãy dưới, bấm đi tiếp là tụt dần
                // xuống cuối phòng. Giữ nguyên đích chạm để nhân vật đi
                // tới chỗ vừa chạm, và không ngồi lại ghế nào cho tới khi
                // thả phím / tới đích (noSitGrace).
                state.sitting = false; state.y = Math.min(95, state.y + 3.5);
                state.noSitGrace = true; state.noSitGraceSawInput = true;
                ensureSelfPresent(); heartbeat();
            } else { renderScene(); state.raf = requestAnimationFrame(moveLoop); return; }
        }
        if (state.noSitGrace) {
            var hasInput = state.keys.left || state.keys.right || state.keys.up || state.keys.down || state.target;
            if (hasInput) state.noSitGraceSawInput = true;
            else if (state.noSitGraceSawInput) { state.noSitGrace = false; state.noSitGraceSawInput = false; }
        }
        var wasMoving = state.moving;
        state.moving = !!(vx || vy);
        if (state.moving) {
            var len = Math.sqrt(vx * vx + vy * vy) || 1;
            state.x += vx / len * 17 * dt;
            state.y += vy / len * 11 * dt;
            if (vx) state.dir = vx > 0 ? 1 : -1;
            clampPos();
            // Vừa nhảy ra khỏi ghế (Space): không ngồi lại ngay vào chính
            // chiếc ghế đó, nhất là dãy ghế trước cùng (y=93) nhảy xuống bị
            // chặn ở mép sàn y=95 vẫn nằm trong vùng ngồi. Chỉ ngồi lại khi
            // đã đi ra khỏi vùng ghế rồi quay vào.
            if (state.noSitChair &&
                (Math.abs(state.x - state.noSitChair.x) >= 2 || Math.abs(state.y - state.noSitChair.y) >= 2.6)) {
                state.noSitChair = null;
            }
            for (var ci = 0; ci < CHAIRS.length; ci++) {
                if (state.noSitGrace) break;
                if (state.noSitChair && CHAIRS[ci] === state.noSitChair) continue;
                if (Math.abs(state.x - CHAIRS[ci].x) < 2 && Math.abs(state.y - CHAIRS[ci].y) < 2.6) {
                    state.x = CHAIRS[ci].x; state.y = CHAIRS[ci].y; state.sitting = true; state.sitKeysReleased = false; state.moving = false; state.target = null;
                    if (typeof showToast === 'function') showToast('Bạn đã ngồi xuống ghế 🪑 Ấn Space để nhảy ra nhé!');
                    break;
                }
            }
            ensureSelfPresent();
            if (Date.now() - state.lastBeatSent > 700) { state.lastBeatSent = Date.now(); heartbeat(); }
        } else if (wasMoving) { ensureSelfPresent(); heartbeat(); }
        renderScene();
        state.raf = requestAnimationFrame(moveLoop);
    }
    function bindMovement() {
        var scene = document.querySelector('.cf-scene');
        if (scene && !scene._cfMoveBound) {
            scene._cfMoveBound = true;
            scene.style.cursor = 'pointer';
            scene.addEventListener('pointerdown', function (e) {
                if (!state.open) return;
                var r = scene.getBoundingClientRect();
                var tx = Math.max(6, Math.min(94, (e.clientX - r.left) / r.width * 100));
                // Bấm vào tường/bảng: đích dừng ở chân tường (mép sàn y=66),
                // nếu để đích trên tường nhân vật sẽ đi mãi không tới nơi.
                var ty = Math.max(66, Math.min(94, (e.clientY - r.top) / r.height * 100));
                state.target = { x: tx, y: ty };
                var inp = document.getElementById('cf-input');
                if (inp && document.activeElement === inp) inp.blur();
            });
        }
        if (!window._cfKeysBound) {
            window._cfKeysBound = true;
            var map = { ArrowLeft: 'left', a: 'left', A: 'left', ArrowRight: 'right', d: 'right', D: 'right',
                        ArrowUp: 'up', w: 'up', W: 'up', ArrowDown: 'down', s: 'down', S: 'down' };
            document.addEventListener('keydown', function (e) {
                if (!state.open) return;
                var tag0 = (document.activeElement && document.activeElement.tagName) || '';
                if ((e.key === ' ' || e.code === 'Space') && state.sitting && tag0 !== 'INPUT' && tag0 !== 'TEXTAREA') {
                    e.preventDefault();
                    state.sitting = false;
                    state.noSitChair = null;
                    for (var hi = 0; hi < CHAIRS.length; hi++) {
                        if (Math.abs(state.x - CHAIRS[hi].x) < 2 && Math.abs(state.y - CHAIRS[hi].y) < 2.6) { state.noSitChair = CHAIRS[hi]; break; }
                    }
                    // Nhảy ra lối đi ngay trước ghế (+3.5, giữa hai dãy),
                    // không nhảy +13 xuống tận dãy dưới / cuối phòng.
                    // Grace: giữ phím đi tiếp sau khi nhảy sẽ không bị hút
                    // ngồi vào dãy ghế dưới, thả phím mới ngồi lại được.
                    state.y = Math.min(95, state.y + 3.5);
                    state.noSitGrace = true; state.noSitGraceSawInput = false;
                    ensureSelfPresent(); heartbeat(); renderScene();
                    var myNode = state.nodes[state.me];
                    if (myNode) { myNode.classList.remove('cf-hop'); void myNode.offsetWidth; myNode.classList.add('cf-hop'); }
                    return;
                }
                if (!map[e.key]) return;
                var tag = (document.activeElement && document.activeElement.tagName) || '';
                if (tag === 'INPUT' || tag === 'TEXTAREA') return;
                state.keys[map[e.key]] = true; e.preventDefault();
            });
            document.addEventListener('keyup', function (e) { if (map[e.key]) state.keys[map[e.key]] = false; });
        }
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
                    .then(function (r) {
                        return r.json().catch(function () { return null; })
                            .then(function (d) { return { data: d, status: r.status }; });
                    });
            };
            var pres = await fetchJson(db('presence'));
            if (pres.status === 401 || pres.status === 403) warnAuthOnce();
            state.presence = (pres.data && !pres.data.error) ? pres.data : {};
            ensureSelfPresent();
            var msgs = await fetchJson(db('messages') + '?orderBy=%22ts%22&limitToLast=60');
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
                body: JSON.stringify({ name: myName(), color: state.color, seat: state.seat, x: Math.round(state.x * 10) / 10, y: Math.round(state.y * 10) / 10, dir: state.dir, moving: state.moving, sitting: state.sitting, timerEnd: state.timerEnd, swStart: state.swStart, swElapsed: state.swElapsed, clockMode: state.clockMode, ts: Date.now() })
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
            seat: state.seat >= 0 ? state.seat : 0,
            x: state.x, y: state.y, dir: state.dir, moving: state.moving, sitting: state.sitting, timerEnd: state.timerEnd, swStart: state.swStart, swElapsed: state.swElapsed, clockMode: state.clockMode, ts: Date.now()
        };
    }

    window.openCampfire = async function () {
        state.authWarned = false;
        await ensureRoomAuth(true);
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
        renderChairs();
        state.open = true;
        window.campfireListRooms();
        try {
            var res = await fetch(db('presence'));
            var presData = await res.json();
            state.presence = (presData && !presData.error) ? presData : {};
        } catch (e) { state.presence = {}; }
        var mine = state.presence[state.me];
        state.seat = mine && typeof mine.seat === 'number' ? mine.seat : pickSeat(state.presence);
        if (mine && typeof mine.x === 'number') { state.x = mine.x; state.y = mine.y; }
        else { var sp = seatPos(state.seat); state.x = sp.left; state.y = sp.top + 14; }
        clampPos(); // luôn đứng trên sàn lớp học, không đứng trên tường/bảng
        bindMovement();
        cancelAnimationFrame(state.raf); state.lastFrame = 0;
        state.raf = requestAnimationFrame(moveLoop);
        ensureSelfPresent();
        renderScene();
        await heartbeat();
        await poll();
        renderChat();
        clearInterval(state.pollTimer); clearInterval(state.beatTimer);
        state.pollTimer = setInterval(poll, 2500);
        state.beatTimer = setInterval(heartbeat, 15000);
        // Không tự focus ô chat: nếu focus, phím WASD sẽ gõ chữ thay vì di chuyển.
        // Học sinh bấm vào ô chat khi muốn nhắn tin.
    };

    window.closeCampfire = function () {
        if (!state.open) return;
        state.open = false;
        state.keys = {}; state.target = null; state.moving = false;
        cancelAnimationFrame(state.raf);
        clearInterval(state.pollTimer); clearInterval(state.beatTimer);
        if (state.me) {
            fetch(db('presence/' + encodeURIComponent(state.me)), { method: 'DELETE' }).catch(function () {});
        }
    };

    window.campfireFullscreen = function () {
        var scene = document.querySelector('.cf-scene');
        if (!scene) return;
        if (document.fullscreenElement) { document.exitFullscreen().catch(function () {}); return; }
        if (scene.requestFullscreen) scene.requestFullscreen().catch(function () {});
    };

    window.campfireClockMode = function (mode) {
        state.clockMode = mode;
        document.querySelectorAll('.cf-timer-modes button').forEach(function (b) {
            b.classList.toggle('active', b.getAttribute('data-mode') === mode);
        });
        ensureSelfPresent(); heartbeat(); renderScene();
    };
    window.campfireTimerStart = function () {
        if (state.clockMode === 'stopwatch') { if (!state.swStart) state.swStart = Date.now(); ensureSelfPresent(); heartbeat(); renderScene(); return; }
        if (state.clockMode === 'now') return;
        var min = parseInt((document.getElementById('cf-timer-min') || {}).value, 10) || 25;
        var secs = state.timerLeft > 0 && !state.timerEnd ? state.timerLeft : Math.max(1, Math.min(180, min)) * 60;
        state.timerEnd = Date.now() + secs * 1000; state.timerDone = false;
        ensureSelfPresent(); heartbeat(); renderScene();
    };
    window.campfireTimerPause = function () {
        if (state.clockMode === 'stopwatch') {
            if (state.swStart) { state.swElapsed += Math.floor((Date.now() - state.swStart) / 1000); state.swStart = 0; }
            ensureSelfPresent(); heartbeat(); renderScene(); return;
        }
        if (state.timerEnd) state.timerLeft = Math.max(0, Math.round((state.timerEnd - Date.now()) / 1000));
        state.timerEnd = 0; ensureSelfPresent(); heartbeat(); renderScene();
    };
    window.campfireTimerReset = function () {
        if (state.clockMode === 'stopwatch') { state.swStart = 0; state.swElapsed = 0; ensureSelfPresent(); heartbeat(); renderScene(); return; }
        state.timerEnd = 0; state.timerLeft = 0; state.timerDone = false;
        ensureSelfPresent(); heartbeat(); renderScene();
    };

    function roomCode() {
        var chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', code = '';
        for (var i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
        return code;
    }
    async function switchRoom(code, name) {
        if (state.me && state.open) {
            fetch(db('presence/' + encodeURIComponent(state.me)), { method: 'DELETE' }).catch(function () {});
        }
        state.room = code; state.roomName = name; state.messages = []; state.bubbles = {};
        Object.keys(state.nodes).forEach(function (k) { state.nodes[k].remove(); });
        state.nodes = {}; state.display = {}; state.sitting = false;
        state.target = null; state.keys = {}; state.moving = false; state.noSitChair = null;
        var gameWrap = document.getElementById('cf-game-wrap');
        if (gameWrap) gameWrap.style.display = code === 'chung' ? 'none' : '';
        var roomBar = document.getElementById('cf-room-bar');
        if (roomBar) roomBar.style.display = code === 'chung' ? 'none' : '';
        var bar = document.getElementById('cf-current-room');
        if (bar) bar.textContent = '🏠 ' + name + (code === 'chung' ? '' : ' · Mã phòng: ' + code);
        ensureSelfPresent(); renderScene(); renderChat();
        await heartbeat(); await poll(); renderChat();
    }
    window.campfireCreateRoom = async function (event) {
        if (event) event.preventDefault();
        var name = ((document.getElementById('cf-room-name') || {}).value || '').trim().slice(0, 40) || ('Phòng của ' + myName());
        var password = ((document.getElementById('cf-room-password') || {}).value || '').trim();
        var code = roomCode();
        if (!(await ensureRoomAuth(true))) return;
        try {
            var res = await fetch(FIREBASE_DB_URL + '/campfireRooms/' + code + '/meta.json', {
                method: 'PUT', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name: name, host: myName(), password: password, createdAt: Date.now() })
            });
            var saved = await res.json().catch(function () { return null; });
            if (!res.ok || (saved && saved.error)) {
                // 401/403 = thiếu/hết mã đăng nhập Firebase (nhánh phòng
                // riêng là auth-only), không phải thiếu Rules: báo đúng
                // việc cần làm, và không vào một phòng "ma" không ai
                // thấy nhau.
                if (res.status === 401 || res.status === 403) warnAuthOnce();
                else if (typeof showToast === 'function') showToast('Chưa tạo được phòng, bạn thử lại nhé.', 'error');
                return;
            }
        } catch (e) {
            if (typeof showToast === 'function') showToast('Chưa tạo được phòng, bạn kiểm tra mạng rồi thử lại nhé.', 'error');
            return;
        }
        await switchRoom(code, name);
        if (typeof showToast === 'function') showToast('Đã tạo phòng "' + name + '" · Mã: ' + code);
        window.campfireListRooms();
    };
    window.campfireJoinRoom = async function (event) {
        if (event) event.preventDefault();
        var code = ((document.getElementById('cf-join-code') || {}).value || '').trim().toUpperCase();
        var password = ((document.getElementById('cf-join-password') || {}).value || '').trim();
        if (!code) return;
        await window.campfireEnterRoom(code, password);
    };
    window.campfireEnterRoom = async function (code, password) {
        if (!(await ensureRoomAuth(true))) return;
        try {
            var res = await fetch(FIREBASE_DB_URL + '/campfireRooms/' + encodeURIComponent(code) + '/meta.json?_=' + Date.now(), { cache: 'no-store' });
            var meta = await res.json();
            if (res.status === 401 || res.status === 403) { warnAuthOnce(); return; }
            if (!meta || meta.error) { if (typeof showToast === 'function') showToast('Không tìm thấy phòng ' + code, 'error'); return; }
            if (meta.password && meta.password !== (password || '')) {
                var pw = window.prompt('Phòng "' + meta.name + '" có mật khẩu. Nhập mật khẩu:');
                if (pw !== meta.password) { if (typeof showToast === 'function') showToast('Mật khẩu phòng chưa đúng.', 'error'); return; }
            }
            await switchRoom(code, meta.name || code);
            if (typeof showToast === 'function') showToast('Đã vào phòng "' + (meta.name || code) + '" 🏠');
        } catch (e) {
            if (typeof showToast === 'function') showToast('Chưa vào được phòng, bạn thử lại nhé.', 'error');
        }
    };
    window.campfireLeaveRoom = async function () {
        await switchRoom('chung', 'Phòng chung VLCM');
    };
    window.campfireListRooms = async function () {
        var box = document.getElementById('cf-room-list');
        if (!box) return;
        try {
            var res = await fetch(FIREBASE_DB_URL + '/campfireRooms.json?shallow=true&_=' + Date.now(), { cache: 'no-store' });
            var data = await res.json();
            if (res.status === 401 || res.status === 403) {
                box.innerHTML = '<p class="cf-room-empty">Chưa tải được danh sách phòng: bạn đăng xuất rồi đăng nhập lại để vào Room nhé.</p>';
                warnAuthOnce();
                return;
            }
            var codes = data && !data.error ? Object.keys(data) : [];
            if (!codes.length) { box.innerHTML = '<p class="cf-room-empty">Chưa có phòng nào. Bạn tạo phòng đầu tiên nhé!</p>'; return; }
            var metas = await Promise.all(codes.slice(-100).map(async function (code) {
                try {
                    var r = await fetch(FIREBASE_DB_URL + '/campfireRooms/' + code + '/meta.json', { cache: 'no-store' });
                    var m = await r.json();
                    if (!m || m.error || m.password) return null; // danh sách chỉ hiện phòng công khai
                    var rp = await fetch(FIREBASE_DB_URL + '/campfireRooms/' + code + '/presence.json', { cache: 'no-store' });
                    var pres = await rp.json();
                    var nowTs = Date.now();
                    var count = pres && !pres.error
                        ? Object.keys(pres).filter(function (k) { return nowTs - ((pres[k] || {}).ts || 0) < 45000; }).length
                        : 0;
                    return { code: code, meta: m, count: count };
                } catch (e) { return null; }
            }));
            metas = metas.filter(Boolean)
                .sort(function (a, b) { return (b.meta.createdAt || 0) - (a.meta.createdAt || 0); })
                .slice(0, 30);
            box.innerHTML = metas.map(function (r) {
                return '<div class="cf-room-item"><div><strong>' + esc(r.meta.name || r.code) + '</strong>' +
                    '<small>' + (r.meta.password ? '🔒 Có mật khẩu' : '🌐 Công khai') + ' · ' + r.count + ' người · Mã ' + r.code + '</small></div>' +
                    '<button type="button" onclick="campfireEnterRoom(\'' + r.code + '\')">Vào</button></div>';
            }).join('') || '<p class="cf-room-empty">Chưa có phòng nào.</p>';
        } catch (e) {
            box.innerHTML = '<p class="cf-room-empty">Chưa tải được danh sách phòng.</p>';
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
            var sendRes = await fetch(db('messages'), {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(msg)
            });
            if (sendRes.status === 401 || sendRes.status === 403) warnAuthOnce();
            else if (!sendRes.ok) throw new Error('send-' + sendRes.status);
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

    window.addEventListener('blur', function () { state.keys = {}; });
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
