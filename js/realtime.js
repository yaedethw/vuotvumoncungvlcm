        // --- PHÒNG THẬT QUA FIREBASE (TẠO PHÒNG + MẬT KHẨU + SOLO) ---
        let rtRoom = null;          // { code, name, isHost, hostKey, myKey, seed, settings, status, pollTimer, started, showedResults }
        let rtMode = 'bot';         // 'bot' | 'room'
        let rtLobbyTimer = null;
        let rtQuestionAnswered = false;
        let rtQuestionFinished = false;
        let rtQuestionDeadline = 0;
        const RT_QUESTION_TIME_OPTIONS = [10, 15, 20, 30, 60, 90];
        const RT_HEALTH_OPTIONS = [100, 200, 300, 500];
        const RT_DAMAGE_CORRECT = 20, RT_DAMAGE_FAST_BONUS = 10, RT_DAMAGE_WRONG_PENALTY = 10, RT_DAMAGE_WRONG_SHOT = 10;
        const RT_SUBJECT_LABELS = {
            all: 'Tất cả môn',
            math: 'Toán học',
            science: 'Khoa học TSA/HSA',
            language: 'Đọc hiểu / Ngữ văn',
            physics: 'Vật lí',
            chemistry: 'Hóa học',
            biology: 'Sinh học'
        };

        function normalizeRtSettings(raw) {
            const source = raw || {};
            const subject = Object.prototype.hasOwnProperty.call(RT_SUBJECT_LABELS, source.subject) ? source.subject : 'all';
            const questionTime = RT_QUESTION_TIME_OPTIONS.includes(Number(source.questionTime)) ? Number(source.questionTime) : 15;
            let questionCount = parseInt(source.questionCount, 10);
            if (!Number.isFinite(questionCount)) questionCount = 5;
            questionCount = Math.min(100, Math.max(1, questionCount));
            const health = RT_HEALTH_OPTIONS.includes(Number(source.health)) ? Number(source.health) : 200;
            return { subject: subject, questionTime: questionTime, questionCount: questionCount, health: health };
        }
        function rtExamSubject(exam) {
            const id = String((exam && exam.id) || '').toLowerCase();
            const category = String((exam && exam.category) || '').toLowerCase();
            const title = String((exam && exam.title) || '').toLowerCase();
            if (category === 'math' || id.includes('toan') || title.includes('môn toán') || title.includes('toán thpt')) return 'math';
            if (category === 'language' || id.includes('_van_') || title.includes('định tính')) return 'language';
            if (category === 'science' || id.includes('khoahoc')) return 'science';
            if (id.includes('_ly_') || title.includes('vật lí') || title.includes('vật lý')) return 'physics';
            if (id.includes('_hoa_') || title.includes('hóa học') || title.includes('hóa 12')) return 'chemistry';
            if (id.includes('_sinh_') || title.includes('sinh học')) return 'biology';
            return 'all';
        }
        function rtQuestionPool(subject) {
            const normalizedSubject = normalizeRtSettings({ subject: subject }).subject;
            const pool = [];
            const seenExamIds = new Set();
            (typeof examsMeta !== 'undefined' ? examsMeta : []).forEach(exam => {
                seenExamIds.add(exam.id);
                if (normalizedSubject !== 'all' && rtExamSubject(exam) !== normalizedSubject) return;
                (allExamsData[exam.id] || []).forEach(q => {
                    if (q.type === 'multiple_choice') pool.push(q);
                });
            });
            Object.entries(allExamsData).forEach(([examId, questions]) => {
                if (seenExamIds.has(examId)) return;
                if (normalizedSubject !== 'all' && rtExamSubject({ id: examId }) !== normalizedSubject) return;
                questions.forEach(q => {
                    if (q.type === 'multiple_choice') pool.push(q);
                });
            });
            return pool;
        }
        function loadRtSettings() {
            try { return normalizeRtSettings(JSON.parse(localStorage.getItem('vlcm_rt_settings') || '{}')); }
            catch (e) { return normalizeRtSettings({}); }
        }
        let rtSettings = loadRtSettings();

        function formatRtDuration(seconds) {
            if (seconds < 60) return seconds + ' giây';
            if (seconds === 60) return '1 phút';
            if (seconds === 90) return '1 phút 30 giây';
            return Math.floor(seconds / 60) + ' phút ' + (seconds % 60) + ' giây';
        }
        function formatRtClock(seconds) {
            const total = Math.max(0, Math.ceil(seconds));
            if (total < 60) return total + 's';
            return Math.floor(total / 60) + ':' + String(total % 60).padStart(2, '0');
        }
        function rtSettingsSummary(settings) {
            const normalized = normalizeRtSettings(settings);
            return RT_SUBJECT_LABELS[normalized.subject] + ' · ' + normalized.questionCount + ' câu · ' + formatRtDuration(normalized.questionTime) + '/câu · máu mỗi đội ' + normalized.health + ' · chờ hết giờ mới chuyển câu';
        }
        function syncRtSettingsUI() {
            document.querySelectorAll('[data-rt-time]').forEach(btn => {
                btn.classList.toggle('active', Number(btn.dataset.rtTime) === rtSettings.questionTime);
            });
            const subjectSelect = document.getElementById('rt-subject');
            if (subjectSelect) subjectSelect.value = rtSettings.subject;
            document.querySelectorAll('[data-rt-health]').forEach(btn => {
                btn.classList.toggle('active', Number(btn.dataset.rtHealth) === rtSettings.health);
            });
            const poolSize = rtQuestionPool(rtSettings.subject).length;
            const maxQuestions = Math.min(100, poolSize);
            const countInput = document.getElementById('rt-question-count');
            if (countInput) {
                countInput.max = maxQuestions;
                countInput.value = rtSettings.questionCount;
            }
            const poolNote = document.getElementById('rt-subject-pool-note');
            if (poolNote) poolNote.textContent = 'Hiện có ' + poolSize + ' câu trắc nghiệm thuộc môn này.';
            const countNote = document.getElementById('rt-question-count-note');
            if (countNote) countNote.textContent = 'Nhập từ 1 đến ' + maxQuestions + ' câu.';
        }
        function persistRtSettings() {
            try { localStorage.setItem('vlcm_rt_settings', JSON.stringify(rtSettings)); } catch (e) {}
        }
        function setRtSubject(subject) {
            const normalized = normalizeRtSettings({ ...rtSettings, subject: subject });
            const maxQuestions = Math.min(100, rtQuestionPool(normalized.subject).length);
            if (normalized.questionCount > maxQuestions) {
                normalized.questionCount = Math.max(1, maxQuestions);
                showToast('Môn ' + RT_SUBJECT_LABELS[normalized.subject] + ' hiện có ' + maxQuestions + ' câu, mình đã chỉnh số câu xuống ' + normalized.questionCount + '.');
            }
            rtSettings = normalized;
            persistRtSettings();
            syncRtSettingsUI();
        }
        function setRtHealth(health) {
            rtSettings = normalizeRtSettings({ ...rtSettings, health: health });
            persistRtSettings();
            syncRtSettingsUI();
        }
        function setRtQuestionTime(seconds) {
            rtSettings = normalizeRtSettings({ ...rtSettings, questionTime: seconds });
            persistRtSettings();
            syncRtSettingsUI();
        }
        function saveRtSettingsFromLobby(showError = true) {
            const subjectSelect = document.getElementById('rt-subject');
            const subject = subjectSelect ? subjectSelect.value : rtSettings.subject;
            const countInput = document.getElementById('rt-question-count');
            const questionCount = countInput ? Number(countInput.value) : rtSettings.questionCount;
            const poolSize = rtQuestionPool(subject).length;
            const maxQuestions = Math.min(100, poolSize);
            if (!Number.isInteger(questionCount) || questionCount < 1 || questionCount > maxQuestions) {
                if (showError) showToast('Số câu hỏi phải là số nguyên từ 1 đến ' + maxQuestions + ' cho môn ' + RT_SUBJECT_LABELS[normalizeRtSettings({ subject: subject }).subject] + '.');
                return null;
            }
            rtSettings = normalizeRtSettings({ subject: subject, questionTime: rtSettings.questionTime, questionCount: questionCount, health: rtSettings.health });
            persistRtSettings();
            syncRtSettingsUI();
            return { ...rtSettings };
        }


        // --- PHÁO CHIẾN 2 ĐỘI: máu tính xác định từ đáp án đã ghi, mọi máy ra cùng kết quả ---
        let rtBattlePlayers = {};       // bản mới nhất từ Firebase (hoặc bot)
        let rtSeenAnswerKeys = new Set();
        function rtTeamOf(player) { return player && player.team === 'B' ? 'B' : 'A'; }
        function rtOtherTeam(team) { return team === 'A' ? 'B' : 'A'; }
        function rtMyTeam(playersObj) {
            if (rtMode === 'bot') return 'A';
            const me = rtRoom && playersObj ? playersObj[rtRoom.myKey] : null;
            return rtTeamOf(me || (rtRoom && rtRoom.myTeam ? { team: rtRoom.myTeam } : null));
        }
        // Đúng: bắn địch 20 máu, trả lời nhanh (còn >= 2/3 giờ) +10, còn >= 1/3 giờ +5.
        // Sai: đội mình trừ 10 máu phạt + bị địch bắn thêm 10 máu (tổng -20). Không trả lời: 0.
        function rtAnswerEffect(correct, remainingMs, durationMs) {
            if (correct) {
                const frac = durationMs > 0 ? Math.max(0, Math.min(1, remainingMs / durationMs)) : 0;
                const bonus = frac >= 2 / 3 ? RT_DAMAGE_FAST_BONUS : (frac >= 1 / 3 ? 5 : 0);
                return { damage: RT_DAMAGE_CORRECT + bonus, penalty: 0, shot: 0 };
            }
            return { damage: 0, penalty: RT_DAMAGE_WRONG_PENALTY, shot: RT_DAMAGE_WRONG_SHOT };
        }
        function rtComputeBattle(playersObj, settings) {
            const maxHealth = normalizeRtSettings(settings).health;
            const health = { A: maxHealth, B: maxHealth };
            const stats = {};
            Object.entries(playersObj || {}).forEach(([key, player]) => {
                const team = rtTeamOf(player);
                let correct = 0, wrong = 0, dealt = 0;
                Object.values(player.answers || {}).forEach(ans => {
                    if (!ans) return;
                    if (ans.correct) {
                        correct++;
                        const dmg = Number(ans.damage) || 0;
                        dealt += dmg;
                        health[rtOtherTeam(team)] -= dmg;
                    } else {
                        wrong++;
                        health[team] -= (Number(ans.penalty) || 0) + (Number(ans.shot) || 0);
                    }
                });
                stats[key] = { team: team, correct: correct, wrong: wrong, dealt: dealt };
            });
            health.A = Math.max(0, health.A);
            health.B = Math.max(0, health.B);
            const knockout = health.A <= 0 || health.B <= 0;
            const winner = health.A === health.B ? null : (health.A > health.B ? 'A' : 'B');
            return { maxHealth: maxHealth, health: health, stats: stats, knockout: knockout, winner: winner };
        }
        function rtTeamCounts(playersObj) {
            const counts = { A: 0, B: 0 };
            Object.values(playersObj || {}).forEach(p => { counts[rtTeamOf(p)]++; });
            return counts;
        }
        function rtAutoTeam(playersObj) {
            const counts = rtTeamCounts(playersObj);
            return counts.A <= counts.B ? 'A' : 'B';
        }

        const RT_EXAM_CONTENT_HTML = `
                <div id="rt-battlefield" class="rt-battlefield"></div>
                <div class="flex justify-between items-center mb-3">
                    <span id="rt-question-progress" class="text-xs font-extrabold uppercase tracking-wider px-3 py-1 bg-orange-100 text-orange-700 rounded-full">Câu 1/5</span>
                    <span id="rt-question-timer" class="text-sm font-black text-custom-red font-mono">15s</span>
                </div>
                <div class="rt-timebar-track mb-4"><div id="rt-question-timebar" class="rt-timebar"></div></div>
                <div id="rt-live-question-text" class="text-lg font-bold text-navy mb-4 leading-relaxed"></div>
                <p id="rt-answer-status" class="text-sm font-bold mb-4" style="color:#94a3b8;">Chọn một đáp án. Trả lời xong vẫn phải chờ hết thời gian của câu này.</p>
                <div id="rt-live-options" class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-auto"></div>
            `;

        function rtRoomUrl(path) { return `${FIREBASE_DB_URL}/rooms${path ? '/' + path : ''}.json`; }
        function genRoomCode() {
            const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
            let code = '';
            for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
            return code;
        }
        function hashSeed(str) {
            let h = 2166136261;
            for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
            return h >>> 0;
        }
        function mulberry32(seed) {
            let a = seed >>> 0;
            return function () {
                a |= 0; a = (a + 0x6D2B79F5) | 0;
                let t = Math.imul(a ^ (a >>> 15), 1 | a);
                t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
                return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
            };
        }
        // Chọn câu trắc nghiệm theo môn + số câu đã cài đặt, giống nhau cho mọi người trong phòng (theo seed)
        function rtPickQuestions(seed, settings) {
            const normalized = normalizeRtSettings(settings);
            const pool = rtQuestionPool(normalized.subject);
            const rand = mulberry32(seed);
            for (let i = pool.length - 1; i > 0; i--) {
                const j = Math.floor(rand() * (i + 1));
                [pool[i], pool[j]] = [pool[j], pool[i]];
            }
            return pool.slice(0, normalized.questionCount);
        }
        function rtMyName() { return (currentUser && currentUser.name) ? currentUser.name : 'Bạn'; }
        function rtMyAvatar() {
            const avatar = currentUser && typeof currentUser.avatar === 'string' ? currentUser.avatar : '';
            return /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(avatar) ? avatar : '';
        }
        function rtAvatarHTML(player, isMe, sizeClass) {
            const name = (player && player.name) || '?';
            let avatar = player && typeof player.avatar === 'string' ? player.avatar : '';
            if (!avatar && isMe) avatar = rtMyAvatar();
            if (!/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(avatar)) avatar = '';
            const initial = escapeHtml(name.trim().charAt(0).toUpperCase() || '?');
            return `<span class="rt-avatar ${sizeClass} rounded-full bg-blue-500 text-white font-black flex items-center justify-center" title="${escapeHtml(name)}">${avatar ? `<img src="${avatar}" alt="Ảnh đại diện của ${escapeHtml(name)}">` : initial}</span>`;
        }
        function syncRtMyAvatar() {
            if (!rtRoom || !rtRoom.myKey) return;
            fetch(rtRoomUrl(rtRoom.code + '/players/' + rtRoom.myKey), {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ avatar: rtMyAvatar() || null })
            }).catch(() => {});
        }
        function rtMyKey() { return 'p_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }

        async function rtFetchRoom(code) {
            try {
                const res = await fetch(rtRoomUrl(code));
                if (!res.ok) return null;
                return await res.json();
            } catch (e) { return null; }
        }
        function setRtStatus(kind) {
            const el = document.getElementById('room-status');
            if (!el) return;
            if (kind === 'playing') {
                el.innerHTML = '<i class="fa-solid fa-fire text-red-500"></i> Đang thi đấu trực tiếp';
                el.className = 'px-4 py-2 bg-red-50 text-red-600 font-bold rounded-lg text-sm flex items-center gap-2';
            } else if (kind === 'waiting') {
                el.innerHTML = '<i class="fa-solid fa-users"></i> Đang chờ trong phòng';
                el.className = 'px-4 py-2 bg-yellow-100 text-yellow-700 font-bold rounded-lg text-sm flex items-center gap-2';
            } else if (kind === 'finished') {
                el.innerHTML = '<i class="fa-solid fa-check"></i> Đã kết thúc';
                el.className = 'px-4 py-2 bg-green-100 text-green-700 font-bold rounded-lg text-sm flex items-center gap-2';
            } else {
                el.innerHTML = '<i class="fa-solid fa-circle-play"></i> Sẵn sàng ghép trận';
                el.className = 'px-4 py-2 bg-yellow-100 text-yellow-700 font-bold rounded-lg text-sm flex items-center gap-2';
            }
        }

        async function createRtRoom(event) {
            event.preventDefault();
            const settings = saveRtSettingsFromLobby(true);
            if (!settings) return;
            const name = document.getElementById('rt-room-name').value.trim();
            const password = document.getElementById('rt-room-password').value.trim();
            const code = genRoomCode();
            const seed = hashSeed(code + Date.now());
            const myKey = rtMyKey();
            const room = {
                name: name, password: password, host: myKey, hostName: rtMyName(),
                seed: seed, settings: settings, status: 'waiting', createdAt: Date.now(), startedAt: null,
                players: { [myKey]: { name: rtMyName(), avatar: rtMyAvatar() || null, team: 'A', answers: {}, score: 0, answered: 0, finished: false, joinedAt: Date.now() } }
            };
            try {
                const res = await fetch(rtRoomUrl(code), { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(room) });
                if (!res.ok) { showToast('Không tạo được phòng, bạn cần thêm nhánh rooms vào Rules Firebase.'); return; }
            } catch (e) { showToast('Không kết nối được Firebase.'); return; }
            rtRoom = { code: code, name: name, isHost: true, hostKey: myKey, myKey: myKey, seed: seed, settings: settings, status: 'waiting', started: false, showedResults: false };
            rtMode = 'room';
            enterRtRoomWaiting(room);
            showToast('Đã tạo phòng ' + code + '!');
        }

        async function joinRtRoomByForm(event) {
            event.preventDefault();
            const code = document.getElementById('rt-join-code').value.trim().toUpperCase();
            const password = document.getElementById('rt-join-password').value.trim();
            await joinRtRoom(code, password);
        }
        async function joinRtRoom(code, password) {
            if (!code) return;
            const room = await rtFetchRoom(code);
            if (!room) { showToast('Không tìm thấy phòng ' + code + '.'); return; }
            if (room.status !== 'waiting') { showToast('Phòng này đã bắt đầu hoặc đã kết thúc.'); return; }
            if ((room.password || '') !== (password || '')) { showToast('Sai mật khẩu phòng.'); return; }
            const myKey = rtMyKey();
            const player = { name: rtMyName(), avatar: rtMyAvatar() || null, team: rtAutoTeam(room.players || {}), answers: {}, score: 0, answered: 0, finished: false, joinedAt: Date.now() };
            try {
                const res = await fetch(rtRoomUrl(code + '/players/' + myKey), { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(player) });
                if (!res.ok) { showToast('Không vào được phòng, bạn cần thêm nhánh rooms vào Rules Firebase.'); return; }
            } catch (e) { showToast('Không kết nối được Firebase.'); return; }
            rtRoom = { code: code, name: room.name, isHost: false, hostKey: room.host, myKey: myKey, seed: room.seed, settings: normalizeRtSettings(room.settings), status: 'waiting', started: false, showedResults: false };
            rtMode = 'room';
            enterRtRoomWaiting(room);
            showToast('Đã vào phòng ' + code + '!');
        }
        function askJoinOpenRoom(code, locked) {
            document.getElementById('rt-join-code').value = code;
            if (locked) {
                showToast('Phòng này có mật khẩu, bạn nhập mật khẩu rồi bấm "Vào phòng" nhé.');
                document.getElementById('rt-join-password').focus();
            } else {
                joinRtRoom(code, '');
            }
        }

        function enterRtRoomWaiting(room) {
            document.getElementById('rt-lobby').classList.add('hidden');
            document.getElementById('rt-room-waiting').classList.remove('hidden');
            document.getElementById('rt-room-waiting').classList.add('flex');
            document.getElementById('rt-exam-content').classList.add('hidden');
            document.getElementById('rt-exam-waiting').classList.remove('hidden');
            document.getElementById('rt-room-code-big').textContent = rtRoom.code;
            document.getElementById('rt-room-name-big').textContent = room.name || rtRoom.name;
            rtRoom.settings = normalizeRtSettings(room.settings || rtRoom.settings);
            const roomSettingsEl = document.getElementById('rt-room-settings');
            if (roomSettingsEl) roomSettingsEl.textContent = 'Cài đặt: ' + rtSettingsSummary(rtRoom.settings);
            document.getElementById('btn-start-exam').classList.add('hidden');
            document.getElementById('btn-rt-leave-playing').classList.add('hidden');
            document.getElementById('btn-rt-host-start').classList.toggle('hidden', !rtRoom.isHost);
            document.getElementById('btn-rt-disband').classList.toggle('hidden', !rtRoom.isHost);
            document.getElementById('btn-rt-leave').classList.toggle('hidden', rtRoom.isHost);
            document.getElementById('rt-room-wait-note').classList.toggle('hidden', rtRoom.isHost);
            setRtStatus('waiting');
            renderRtRoomPlayers(room.players || {});
            stopRtLobbyTimer();
            startRtRoomPolling();
        }

        function rtCannonHTML(player, key, side) {
            const isMe = rtMode === 'bot' ? !!player.isMe : (rtRoom && key === rtRoom.myKey);
            return `<div class="rt-cannon-wrap ${side}" data-rt-cannon="${escapeHtml(key)}">
                <div class="rt-cannon-name">${escapeHtml(player.name || '?')}${isMe ? ' (Bạn)' : ''}</div>
                <div class="rt-cannon-row">${rtAvatarHTML(player, isMe, 'w-9 h-9 text-sm')}<span class="rt-cannon" aria-hidden="true"><span class="rt-cannon-barrel"></span><span class="rt-cannon-wheel"></span></span></div>
            </div>`;
        }
        function renderRtBattlefield(playersObj) {
            const box = document.getElementById('rt-battlefield');
            if (!box) return;
            const settings = normalizeRtSettings(rtRoom && rtRoom.settings ? rtRoom.settings : rtSettings);
            const battle = rtComputeBattle(playersObj, settings);
            const myTeam = rtMyTeam(playersObj);
            const enemyTeam = rtOtherTeam(myTeam);
            const entries = Object.entries(playersObj || {});
            const mine = entries.filter(([, pl]) => rtTeamOf(pl) === myTeam);
            const theirs = entries.filter(([, pl]) => rtTeamOf(pl) === enemyTeam);
            const hpBar = (team, cls) => {
                const hp = battle.health[team];
                const pct = Math.max(0, Math.min(100, (hp / battle.maxHealth) * 100));
                return `<div class="rt-hp ${cls}"><div class="rt-hp-fill" style="width:${pct}%"></div><span class="rt-hp-text">${hp} / ${battle.maxHealth} máu</span></div>`;
            };
            box.innerHTML = `
                <div class="rt-battle-head">
                    <div class="rt-battle-side-label mine">🛡️ Đội của bạn</div>
                    <div class="rt-battle-vs">⚔️ PHÁO CHIẾN</div>
                    <div class="rt-battle-side-label enemy">Đội địch 💀</div>
                </div>
                <div class="rt-battle-hps">${hpBar(myTeam, 'mine')}${hpBar(enemyTeam, 'enemy')}</div>
                <div class="rt-battle-arena" id="rt-battle-arena">
                    <div class="rt-wall mine">${mine.map(([k, pl]) => rtCannonHTML(pl, k, 'mine')).join('') || '<div class="rt-wall-empty">Chưa có ai</div>'}</div>
                    <div class="rt-battle-mid">💥</div>
                    <div class="rt-wall enemy">${theirs.map(([k, pl]) => rtCannonHTML(pl, k, 'enemy')).join('') || '<div class="rt-wall-empty">Chưa có ai</div>'}</div>
                </div>
                <p class="rt-battle-rules">Đúng: pháo bắn địch <b>−20 máu</b> (nhanh tay tới <b>−30</b>) · Sai: đội mình <b>−10 máu phạt</b> và bị địch bắn <b>−10 máu</b> · Không trả lời: chỉ bị bắn khi địch trả lời đúng.</p>`;
        }
        function animateRtShot(fromKey, fromTeam, amount, isPenaltyShot) {
            const arena = document.getElementById('rt-battle-arena');
            if (!arena) return;
            const myTeam = rtMyTeam(rtBattlePlayers);
            const fromLeft = fromTeam === myTeam;
            const shot = document.createElement('div');
            shot.className = 'rt-projectile ' + (fromLeft ? 'shoot-right' : 'shoot-left');
            shot.textContent = '💣';
            arena.appendChild(shot);
            setTimeout(() => {
                shot.remove();
                const boom = document.createElement('div');
                boom.className = 'rt-explosion ' + (fromLeft ? 'at-right' : 'at-left');
                boom.innerHTML = '💥<span class="rt-damage-float">−' + amount + ' máu</span>';
                arena.appendChild(boom);
                setTimeout(() => boom.remove(), 1100);
            }, 650);
            const cannon = arena.querySelector('[data-rt-cannon="' + CSS.escape(String(fromKey)) + '"] .rt-cannon');
            if (cannon) { cannon.classList.add('firing'); setTimeout(() => cannon.classList.remove('firing'), 500); }
        }
        // So đáp án mới với lần poll trước để bắn pháo đúng một lần, không đếm trùng.
        function rtSyncBattle(playersObj, animate) {
            const prevSeen = rtSeenAnswerKeys;
            const nextSeen = new Set(prevSeen);
            const fresh = [];
            Object.entries(playersObj || {}).forEach(([key, player]) => {
                Object.entries(player.answers || {}).forEach(([qKey, ans]) => {
                    const id = key + ':' + qKey;
                    if (!prevSeen.has(id)) { fresh.push({ key: key, player: player, ans: ans }); nextSeen.add(id); }
                });
            });
            rtBattlePlayers = playersObj || {};
            rtSeenAnswerKeys = nextSeen;
            renderRtBattlefield(rtBattlePlayers);
            if (animate) {
                fresh.forEach(({ key, player, ans }) => {
                    const team = rtTeamOf(player);
                    if (ans.correct) animateRtShot(key, team, Number(ans.damage) || 0, false);
                    else animateRtShot(key, rtOtherTeam(team), (Number(ans.penalty) || 0) + (Number(ans.shot) || 0), true);
                });
            }
            return rtComputeBattle(rtBattlePlayers, rtRoom && rtRoom.settings ? rtRoom.settings : rtSettings);
        }
        async function switchRtTeam() {
            if (!rtRoom) return;
            const room = await rtFetchRoom(rtRoom.code);
            if (!room || room.status !== 'waiting') return;
            const me = room.players && room.players[rtRoom.myKey];
            if (!me) return;
            const next = rtOtherTeam(rtTeamOf(me));
            await fetch(rtRoomUrl(rtRoom.code + '/players/' + rtRoom.myKey), { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ team: next }) }).catch(() => {});
            rtRoom.myTeam = next;
            const fresh = await rtFetchRoom(rtRoom.code);
            if (fresh) renderRtRoomPlayers(fresh.players || {});
        }

        function renderRtRoomPlayers(playersObj) {
            const list = document.getElementById('rt-room-players');
            const countEl = document.getElementById('rt-room-count');
            const players = Object.entries(playersObj || {}).map(([key, p]) => ({ key: key, ...p }));
            if (countEl) countEl.textContent = players.length;
            const counts = rtTeamCounts(playersObj);
            if (list) {
                const column = (team, title, cls) => `
                    <div class="rt-team-col ${cls}">
                        <h4>${title} (${counts[team]})</h4>
                        ${players.filter(p => rtTeamOf(p) === team).map(p => `
                        <div class="rt-team-player">
                            ${rtAvatarHTML(p, rtRoom && p.key === rtRoom.myKey, 'w-9 h-9 text-sm')}
                            <span class="truncate">${escapeHtml(p.name)}${rtRoom && p.key === rtRoom.myKey ? ' (Bạn)' : ''}</span>
                            ${rtRoom && p.key === rtRoom.hostKey ? '<span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-amber-400 text-amber-900 shrink-0">CHỦ PHÒNG</span>' : ''}
                        </div>`).join('') || '<p class="rt-team-empty">Chưa có ai, chờ người vào đội này...</p>'}
                    </div>`;
                list.innerHTML = `<div class="rt-teams">${column('A', '🛡️ Đội Xanh', 'team-a')}<div class="rt-teams-vs">VS</div>${column('B', '💀 Đội Đỏ', 'team-b')}</div>
                    <button type="button" onclick="switchRtTeam()" class="rt-switch-team">🔁 Đổi đội của tôi</button>
                    <p class="rt-team-note">Bao nhiêu người cũng chơi được. Trận chỉ bắt đầu khi mỗi đội có ít nhất 1 người.</p>`;
            }
            const startBtn = document.getElementById('btn-rt-host-start');
            if (startBtn && rtRoom && rtRoom.isHost) {
                const ready = counts.A >= 1 && counts.B >= 1;
                startBtn.disabled = !ready;
                startBtn.classList.toggle('opacity-50', !ready);
                startBtn.textContent = ready ? '⚔️ Bắt đầu pháo chiến' : 'Chờ mỗi đội có ít nhất 1 người...';
            }
        }

        function renderRtRoomLeaderboard(playersObj) {
            const ul = document.getElementById('rt-live-leaderboard');
            if (!ul) return;
            const battle = rtComputeBattle(playersObj, rtRoom && rtRoom.settings ? rtRoom.settings : rtSettings);
            const myTeam = rtMyTeam(playersObj);
            const players = Object.entries(playersObj || {}).map(([key, p]) => ({ key: key, ...p }));
            if (players.length === 0) { ul.innerHTML = '<li class="text-center text-sm py-4" style="color:#94a3b8;">Chưa có người chơi.</li>'; return; }
            const teamLine = (team, label) => `<li class="rt-lb-team ${team === myTeam ? 'mine' : 'enemy'}"><span>${label}</span><b>${battle.health[team]} máu</b></li>`;
            const sorted = players.sort((a, b) => ((battle.stats[b.key] || {}).correct || 0) - ((battle.stats[a.key] || {}).correct || 0));
            ul.innerHTML = teamLine(myTeam, '🛡️ Đội của bạn') + teamLine(rtOtherTeam(myTeam), '💀 Đội địch') + sorted.map(p => {
                const st = battle.stats[p.key] || { correct: 0, wrong: 0 };
                return `<li class="rt-lb-row ${rtRoom && p.key === rtRoom.myKey ? 'me' : ''}">
                    <div class="flex items-center gap-2.5 truncate">
                        ${rtAvatarHTML(p, rtRoom && p.key === rtRoom.myKey, 'w-8 h-8 text-xs')}
                        <span class="text-sm rt-lb-name truncate">${escapeHtml(p.name)}${rtRoom && p.key === rtRoom.myKey ? ' (Bạn)' : ''} <small>${rtTeamOf(p) === myTeam ? '🛡️' : '💀'}</small></span>
                    </div>
                    <span class="text-sm font-black shrink-0" style="color:#4ade80;">✔ ${st.correct}</span>
                    <span class="text-sm font-black shrink-0" style="color:#f87171;">✘ ${st.wrong}</span>
                </li>`;
            }).join('');
        }

        function startRtRoomPolling() {
            stopRtRoomPolling();
            rtRoom.pollTimer = setInterval(pollRtRoom, 2000);
            pollRtRoom();
        }
        function stopRtRoomPolling() {
            if (rtRoom && rtRoom.pollTimer) { clearInterval(rtRoom.pollTimer); rtRoom.pollTimer = null; }
        }
        function stopRtLobbyTimer() {
            if (rtLobbyTimer) { clearInterval(rtLobbyTimer); rtLobbyTimer = null; }
        }
        async function pollRtRoom() {
            if (!rtRoom) return;
            const room = await rtFetchRoom(rtRoom.code);
            if (!room) { showToast('Phòng đã bị giải tán.'); exitRtRoomToLobby(); return; }
            rtRoom.status = room.status;
            const myStoredPlayer = room.players && room.players[rtRoom.myKey];
            if (myStoredPlayer && (myStoredPlayer.avatar || '') !== rtMyAvatar()) syncRtMyAvatar();
            if (room.status === 'waiting') {
                rtRoom.settings = normalizeRtSettings(room.settings || rtRoom.settings);
                const roomSettingsEl = document.getElementById('rt-room-settings');
                if (roomSettingsEl) roomSettingsEl.textContent = 'Cài đặt: ' + rtSettingsSummary(rtRoom.settings);
                renderRtRoomPlayers(room.players || {});
            } else if (room.status === 'playing') {
                if (!rtRoom.started) beginRtRoomDuel(room);
                const battle = rtSyncBattle(room.players || {}, true);
                renderRtRoomLeaderboard(room.players || {});
                const players = Object.values(room.players || {});
                if (battle.knockout || (players.length > 0 && players.every(p => p.finished))) {
                    await fetch(rtRoomUrl(rtRoom.code), { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status: 'finished' }) });
                }
            } else if (room.status === 'finished') {
                rtSyncBattle(room.players || {}, true);
                renderRtRoomLeaderboard(room.players || {});
                if (!rtRoom.showedResults) { rtRoom.showedResults = true; showRtRoomResults(room.players || {}); }
            }
        }

        function beginRtRoomDuel(room) {
            rtRoom.started = true;
            rtRoom.startedAt = room.startedAt;
            rtRoom.settings = normalizeRtSettings(room.settings || rtRoom.settings);
            rtSettings = { ...rtRoom.settings };
            rtQuestions = rtPickQuestions(room.seed, rtSettings);
            // Đồng bộ theo giờ bắt đầu của chủ phòng để mọi người chuyển câu cùng lúc,
            // kể cả khi máy của người chơi nhận trạng thái "playing" chậm hơn vài giây.
            const elapsedMs = rtRoom.startedAt ? Math.max(0, Date.now() - rtRoom.startedAt) : 0;
            rtCurrentIndex = Math.min(rtQuestions.length, Math.floor(elapsedMs / (rtSettings.questionTime * 1000)));
            rtMode = 'room';
            rtSeenAnswerKeys = new Set();
            rtBattlePlayers = room.players || {};
            rtPlayers = [{ name: rtMyName(), avatar: rtMyAvatar(), score: 0, isMe: true }];
            document.getElementById('rt-exam-waiting').classList.add('hidden');
            document.getElementById('rt-exam-content').classList.remove('hidden');
            document.getElementById('btn-rt-leave-playing').classList.remove('hidden');
            setRtStatus('playing');
            renderRtRoomLeaderboard(room.players || {});
            loadRealtimeQuestion();
            rtSyncBattle(room.players || {}, false);
        }

        async function hostStartRtRoom() {
            if (!rtRoom || !rtRoom.isHost) return;
            const room = await rtFetchRoom(rtRoom.code);
            const counts = rtTeamCounts(room && room.players ? room.players : {});
            if (counts.A < 1 || counts.B < 1) { showToast('Mỗi đội cần ít nhất 1 người mới bắt đầu pháo chiến được.'); return; }
            for (const k of Object.keys(room.players || {})) {
                await fetch(rtRoomUrl(rtRoom.code + '/players/' + k), { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ answers: {}, score: 0, answered: 0, finished: false }) });
            }
            await fetch(rtRoomUrl(rtRoom.code), { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status: 'playing', startedAt: Date.now() }) });
            const fresh = await rtFetchRoom(rtRoom.code);
            if (fresh && fresh.status === 'playing') beginRtRoomDuel(fresh);
            else showToast('Không bắt đầu được, kiểm tra Rules Firebase (thêm nhánh rooms).');
        }

        function syncRtMyProgress(finished) {
            if (!rtRoom) return;
            const me = rtPlayers.find(p => p.isMe);
            if (!me) return;
            fetch(rtRoomUrl(rtRoom.code + '/players/' + rtRoom.myKey), { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ score: me.score, answered: rtCurrentIndex, finished: !!finished }) }).catch(() => {});
        }

        function showRtRoomResults(playersObj) {
            clearInterval(rtTimerInterval);
            setRtStatus('finished');
            const battle = rtComputeBattle(playersObj, rtRoom && rtRoom.settings ? rtRoom.settings : rtSettings);
            const myTeam = rtMyTeam(playersObj);
            const enemyTeam = rtOtherTeam(myTeam);
            const iWon = battle.winner === myTeam;
            const draw = battle.winner === null;
            const players = Object.entries(playersObj || {}).map(([key, p]) => ({ key: key, ...p }));
            const contrib = team => players.filter(p => rtTeamOf(p) === team).map(p => {
                const st = battle.stats[p.key] || { correct: 0, wrong: 0, dealt: 0 };
                return `<div class="rt-result-player">${rtAvatarHTML(p, rtRoom && p.key === rtRoom.myKey, 'w-8 h-8 text-xs')}<span class="truncate">${escapeHtml(p.name)}${rtRoom && p.key === rtRoom.myKey ? ' (Bạn)' : ''}</span><b style="color:#4ade80;">✔ ${st.correct}</b><b style="color:#f87171;">✘ ${st.wrong}</b></div>`;
            }).join('') || '<p class="rt-team-empty">Không có người chơi</p>';
            document.getElementById('rt-exam-content').innerHTML = `
                <div class="flex-1 flex flex-col items-center justify-center text-center py-6">
                    <div style="font-size:56px;">${draw ? '🤝' : (iWon ? '🏆' : '💀')}</div>
                    <h3 class="text-3xl font-black text-white mb-2">${draw ? 'Hòa! Hai đội bằng máu nhau' : (iWon ? 'Đội của bạn thắng pháo chiến!' : 'Đội địch thắng trận này')}</h3>
                    <p class="text-base mb-5" style="color:#cbd5e1;">🛡️ Đội của bạn còn <b class="text-white">${battle.health[myTeam]} máu</b> · 💀 Đội địch còn <b class="text-white">${battle.health[enemyTeam]} máu</b>${battle.knockout ? ' · Một thành đã bị bắn sập!' : ''}</p>
                    <div class="rt-result-teams">
                        <div class="rt-team-col team-a"><h4>🛡️ Đội của bạn</h4>${contrib(myTeam)}</div>
                        <div class="rt-team-col team-b"><h4>💀 Đội địch</h4>${contrib(enemyTeam)}</div>
                    </div>
                    <div class="flex flex-wrap gap-3 justify-center mt-6">
                        ${rtMode === 'bot' ? '<button onclick="resetRealtimeView()" class="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl shadow">Đấu trận mới</button>' : ''}
                        ${rtRoom && rtRoom.isHost ? '<button onclick="replayRtRoom()" class="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl shadow">Chơi lại (đề mới)</button>' : ''}
                        ${rtMode === 'room' ? '<button onclick="leaveRtRoom(false)" class="px-6 py-3 rounded-xl border border-white/15 text-slate-200 font-bold">Về sảnh chờ</button>' : ''}
                    </div>
                </div>`;
        }

        async function replayRtRoom() {
            if (!rtRoom || !rtRoom.isHost) return;
            const room = await rtFetchRoom(rtRoom.code);
            if (!room) return;
            await fetch(rtRoomUrl(rtRoom.code), { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status: 'waiting', seed: hashSeed(rtRoom.code + Date.now()), startedAt: null }) });
            for (const k of Object.keys(room.players || {})) {
                await fetch(rtRoomUrl(rtRoom.code + '/players/' + k), { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ answers: {}, score: 0, answered: 0, finished: false }) });
            }
            rtSeenAnswerKeys = new Set();
            rtRoom.started = false;
            rtRoom.showedResults = false;
            rtCurrentIndex = 0;
            document.getElementById('rt-exam-content').innerHTML = RT_EXAM_CONTENT_HTML;
            const fresh = await rtFetchRoom(rtRoom.code);
            if (fresh) enterRtRoomWaiting(fresh);
        }

        async function leaveRtRoom(disband) {
            if (!rtRoom) return;
            clearInterval(rtTimerInterval);
            stopRtRoomPolling();
            const code = rtRoom.code, myKey = rtRoom.myKey;
            if (disband && rtRoom.isHost) {
                try { await fetch(rtRoomUrl(code), { method: 'DELETE' }); } catch (e) {}
            } else {
                try { await fetch(rtRoomUrl(code + '/players/' + myKey), { method: 'DELETE' }); } catch (e) {}
            }
            exitRtRoomToLobby();
            showToast(disband ? 'Đã giải tán phòng.' : 'Bạn đã rời phòng.');
        }
        function exitRtRoomToLobby() {
            clearInterval(rtTimerInterval);
            stopRtRoomPolling();
            rtRoom = null;
            rtMode = 'bot';
            rtCurrentIndex = 0;
            const content = document.getElementById('rt-exam-content');
            if (content) { content.innerHTML = RT_EXAM_CONTENT_HTML; content.classList.add('hidden'); }
            const waiting = document.getElementById('rt-exam-waiting');
            if (waiting) waiting.classList.remove('hidden');
            document.getElementById('rt-lobby').classList.remove('hidden');
            const rw = document.getElementById('rt-room-waiting');
            rw.classList.add('hidden');
            rw.classList.remove('flex');
            document.getElementById('btn-start-exam').classList.remove('hidden');
            document.getElementById('btn-rt-leave-playing').classList.add('hidden');
            setRtStatus('idle');
            document.getElementById('rt-live-leaderboard').innerHTML = '<li class="text-center text-gray-400 text-sm py-4">Nhấn "Bắt đầu thi đấu" để vào bảng xếp hạng...</li>';
            syncRtSettingsUI();
            refreshOpenRooms();
        }

        function copyRtRoomCode() {
            const code = rtRoom ? rtRoom.code : '';
            if (!code) return;
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(code).then(() => showToast('Đã sao chép mã phòng: ' + code)).catch(() => showToast('Mã phòng: ' + code));
            } else { showToast('Mã phòng: ' + code); }
        }

        async function refreshOpenRooms() {
            const box = document.getElementById('rt-open-rooms');
            if (!box) return;
            let rooms = null;
            try {
                const res = await fetch(rtRoomUrl(''));
                if (!res.ok) { box.innerHTML = '<p class="text-sm" style="color:#94a3b8;">Chưa mở được danh sách phòng. Bạn cần thêm nhánh <b>rooms</b> vào Rules Firebase (xem hướng dẫn mình gửi kèm).</p>'; return; }
                rooms = await res.json();
            } catch (e) {
                box.innerHTML = '<p class="text-sm" style="color:#94a3b8;">Không kết nối được Firebase.</p>';
                return;
            }
            const now = Date.now();
            const list = Object.entries(rooms || {})
                .map(([code, r]) => ({ code: code, ...r }))
                .filter(r => r.status === 'waiting' && r.createdAt && (now - r.createdAt) < 2 * 60 * 60 * 1000)
                .sort((a, b) => b.createdAt - a.createdAt);
            if (list.length === 0) {
                box.innerHTML = '<p class="text-sm" style="color:#94a3b8;">Chưa có phòng nào đang mở. Bạn bấm "Tạo phòng" để mở phòng đầu tiên nhé.</p>';
                return;
            }
            box.innerHTML = list.map(r => {
                const count = r.players ? Object.keys(r.players).length : 0;
                const locked = (r.password || '') !== '';
                return `
                <div class="flex items-center justify-between gap-3 p-3 rounded-xl border border-white/10" style="background-color:#152a4e;">
                    <div class="min-w-0">
                        <div class="font-bold text-white text-sm truncate">${r.name || 'Phòng ' + r.code} ${locked ? '<i class="fa-solid fa-lock text-xs text-amber-400"></i>' : ''}</div>
                        <div class="text-xs mt-0.5" style="color:#94a3b8;">Mã: <b class="text-slate-200 font-mono">${r.code}</b> · Chủ phòng: ${r.hostName || ''} · ${count} người</div>
                        <div class="text-xs mt-1 font-bold" style="color:#fcd34d;">${rtSettingsSummary(r.settings)}</div>
                    </div>
                    <button type="button" onclick="askJoinOpenRoom('${r.code}', ${locked})" class="shrink-0 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-sm">Vào phòng</button>
                </div>`;
            }).join('');
        }
        function showRtLobbyInit() {
            if (rtRoom) return;
            syncRtSettingsUI();
            refreshOpenRooms();
            stopRtLobbyTimer();
            rtLobbyTimer = setInterval(() => { if (!rtRoom) refreshOpenRooms(); }, 10000);
        }

        let rtQuestions = [];
        let rtCurrentIndex = 0;
        let rtTimerInterval = null;
        let rtPlayers = [];

        function startRealtimeExam() {
            const settings = saveRtSettingsFromLobby(true);
            if (!settings) return;
            rtMode = 'bot';
            stopRtLobbyTimer();
            document.getElementById('btn-rt-leave-playing').classList.add('hidden');
            document.getElementById('btn-start-exam').classList.remove('hidden');
            // Lấy ngẫu nhiên câu multiple_choice theo môn + số câu đã cài đặt
            const pool = rtQuestionPool(settings.subject);
            for (let i = pool.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [pool[i], pool[j]] = [pool[j], pool[i]];
            }
            rtQuestions = pool.slice(0, settings.questionCount);
            rtCurrentIndex = 0;

            rtPlayers = [
                { key: 'me', name: currentUser ? currentUser.name : "Bạn", avatar: rtMyAvatar(), team: 'A', answers: {}, score: 0, isMe: true },
                { key: 'bot1', name: "Phạm Bảo Ngọc (12A1)", team: 'A', answers: {}, score: 0, isMe: false },
                { key: 'bot2', name: "Nguyễn Minh Tuấn (HUST)", team: 'B', answers: {}, score: 0, isMe: false },
                { key: 'bot3', name: "Lê Hoàng Nam (Chuyên KHTN)", team: 'B', answers: {}, score: 0, isMe: false }
            ];
            rtSeenAnswerKeys = new Set();
            rtBattlePlayers = Object.fromEntries(rtPlayers.map(p => [p.key, p]));

            setRtStatus('playing');
            document.getElementById('rt-exam-waiting').classList.add('hidden');
            document.getElementById('rt-exam-content').classList.remove('hidden');

            renderRealtimeLeaderboard();
            loadRealtimeQuestion();
            rtSyncBattle(rtBattlePlayers, false);
        }

        function renderRealtimeLeaderboard() {
            renderRtRoomLeaderboard(Object.fromEntries(rtPlayers.map(p => [p.key || p.name, p])));
        }

        function loadRealtimeQuestion() {
            clearInterval(rtTimerInterval);
            if (rtCurrentIndex >= rtQuestions.length) {
                clearInterval(rtTimerInterval);
                if (rtMode === 'room' && rtRoom) {
                    syncRtMyProgress(true);
                    document.getElementById('rt-exam-content').innerHTML = `
                        <div class="flex-1 flex flex-col items-center justify-center text-center py-8">
                            <i class="fa-solid fa-hourglass-half text-5xl text-amber-400 mb-4"></i>
                            <h3 class="text-2xl font-black text-white mb-2">Bạn đã làm xong!</h3>
                            <p class="text-sm mb-6" style="color:#94a3b8;">Đang chờ các bạn khác làm xong để xem bảng xếp hạng chung cuộc...</p>
                            <button onclick="leaveRtRoom(false)" class="px-6 py-2.5 rounded-xl border border-white/15 text-slate-200 font-bold">Rời phòng</button>
                        </div>
                    `;
                    return;
                }
                showRtRoomResults(Object.fromEntries(rtPlayers.map(p => [p.key || p.name, p])));
                return;
            }

            const q = rtQuestions[rtCurrentIndex];
            rtQuestionAnswered = false;
            rtQuestionFinished = false;
            document.getElementById('rt-question-progress').innerText = `Câu ${rtCurrentIndex + 1}/${rtQuestions.length}`;
            document.getElementById('rt-live-question-text').innerHTML = q.content;
            const statusEl = document.getElementById('rt-answer-status');
            if (statusEl) {
                statusEl.textContent = 'Chọn một đáp án. Trả lời xong vẫn phải chờ hết thời gian của câu này.';
                statusEl.style.color = '#94a3b8';
            }

            const optContainer = document.getElementById('rt-live-options');
            optContainer.innerHTML = '';
            q.options.forEach((opt, idx) => {
                const char = String.fromCharCode(65 + idx);
                optContainer.innerHTML += `
                    <button type="button" data-rt-answer="${char}" onclick="answerRealtimeQuestion('${char}')" class="rt-option">
                        ${opt}
                    </button>
                `;
            });

            if (window.MathJax) {
                MathJax.typesetPromise([document.getElementById('rt-exam-content')]).catch(() => {});
            }

            const durationMs = rtSettings.questionTime * 1000;
            rtQuestionDeadline = (rtMode === 'room' && rtRoom && rtRoom.startedAt)
                ? rtRoom.startedAt + ((rtCurrentIndex + 1) * durationMs)
                : Date.now() + durationMs;

            const updateRtTimer = () => {
                const remainingMs = rtQuestionDeadline - Date.now();
                const timerEl = document.getElementById('rt-question-timer');
                const timebarEl = document.getElementById('rt-question-timebar');
                if (timerEl) timerEl.innerText = formatRtClock(remainingMs / 1000);
                if (timebarEl) timebarEl.style.width = Math.max(0, Math.min(100, (remainingMs / durationMs) * 100)) + '%';
                if (remainingMs <= 0) finishRealtimeQuestion();
            };
            updateRtTimer();
            if (!rtQuestionFinished) rtTimerInterval = setInterval(updateRtTimer, 250);
        }

        function answerRealtimeQuestion(selectedChar) {
            if (rtQuestionAnswered || rtQuestionFinished) return;
            const q = rtQuestions[rtCurrentIndex];
            if (!q || !selectedChar) return;

            rtQuestionAnswered = true;
            const isCorrect = selectedChar === q.correctAnswer;
            const me = rtPlayers.find(p => p.isMe);
            if (me && isCorrect) me.score += 100;
            const effect = rtAnswerEffect(isCorrect, rtQuestionDeadline - Date.now(), rtSettings.questionTime * 1000);
            const answerRecord = { choice: selectedChar, correct: isCorrect, damage: effect.damage, penalty: effect.penalty, shot: effect.shot, at: Date.now() };
            if (rtMode === 'room' && rtRoom) {
                const myStored = rtBattlePlayers[rtRoom.myKey] || { name: rtMyName(), avatar: rtMyAvatar(), team: rtMyTeam(rtBattlePlayers), answers: {} };
                myStored.answers = { ...(myStored.answers || {}), ['q' + rtCurrentIndex]: answerRecord };
                rtBattlePlayers = { ...rtBattlePlayers, [rtRoom.myKey]: myStored };
                rtSyncBattle(rtBattlePlayers, true);
                renderRtRoomLeaderboard(rtBattlePlayers);
                fetch(rtRoomUrl(rtRoom.code + '/players/' + rtRoom.myKey + '/answers/q' + rtCurrentIndex), { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(answerRecord) }).catch(() => {});
                syncRtMyProgress(false);
            } else if (me) {
                me.answers = { ...(me.answers || {}), ['q' + rtCurrentIndex]: answerRecord };
                rtBattlePlayers = Object.fromEntries(rtPlayers.map(p => [p.key || p.name, p]));
                rtSyncBattle(rtBattlePlayers, true);
                renderRealtimeLeaderboard();
            }

            document.querySelectorAll('[data-rt-answer]').forEach(btn => {
                btn.disabled = true;
                if (btn.dataset.rtAnswer === q.correctAnswer) btn.classList.add('correct');
                if (btn.dataset.rtAnswer === selectedChar && !isCorrect) btn.classList.add('wrong');
            });

            const statusEl = document.getElementById('rt-answer-status');
            if (statusEl) {
                statusEl.textContent = isCorrect
                    ? 'Chính xác! Pháo của bạn bắn địch −' + effect.damage + ' máu. Đang chờ hết giờ của câu này...'
                    : 'Chưa đúng, đáp án là ' + q.correctAnswer + '. Đội mình −10 máu phạt và bị địch bắn −10 máu. Đang chờ hết giờ...';
                statusEl.style.color = isCorrect ? '#4ade80' : '#f87171';
            }
            showToast(isCorrect ? '💥 Bắn trúng! Địch −' + effect.damage + ' máu' : '💀 Sai rồi! Đội mình −20 máu');
            // Không dừng đồng hồ và không chuyển câu ở đây: finishRealtimeQuestion()
            // chỉ được gọi khi đồng hồ của câu hiện tại chạy hết.
        }

        function finishRealtimeQuestion() {
            if (rtQuestionFinished || rtCurrentIndex >= rtQuestions.length) return;
            rtQuestionFinished = true;
            clearInterval(rtTimerInterval);

            if (!rtQuestionAnswered) {
                const q = rtQuestions[rtCurrentIndex];
                document.querySelectorAll('[data-rt-answer]').forEach(btn => {
                    btn.disabled = true;
                    if (q && btn.dataset.rtAnswer === q.correctAnswer) btn.classList.add('correct');
                });
                const statusEl = document.getElementById('rt-answer-status');
                if (statusEl && q) {
                    statusEl.textContent = 'Hết thời gian! Đáp án đúng là ' + q.correctAnswer + '.';
                    statusEl.style.color = '#fbbf24';
                }
            }

            const finishedIndex = rtCurrentIndex;
            rtCurrentIndex++;
            if (rtMode === 'room') {
                syncRtMyProgress(rtCurrentIndex >= rtQuestions.length);
            } else {
                // Bot trả lời khi câu kết thúc: 55% đúng, 25% sai, 20% không trả lời.
                rtPlayers.forEach(p => {
                    if (p.isMe) return;
                    const roll = Math.random();
                    if (roll < 0.2) return;
                    const botCorrect = roll < 0.75;
                    const botEffect = rtAnswerEffect(botCorrect, rtSettings.questionTime * 1000 * Math.random(), rtSettings.questionTime * 1000);
                    p.answers = { ...(p.answers || {}), ['q' + finishedIndex]: { choice: botCorrect ? 'A' : 'B', correct: botCorrect, damage: botEffect.damage, penalty: botEffect.penalty, shot: botEffect.shot, at: Date.now() } };
                    if (botCorrect) p.score += 100;
                });
                rtBattlePlayers = Object.fromEntries(rtPlayers.map(p => [p.key || p.name, p]));
                const battle = rtSyncBattle(rtBattlePlayers, true);
                renderRealtimeLeaderboard();
                if (battle.knockout) { showRtRoomResults(rtBattlePlayers); return; }
            }
            loadRealtimeQuestion();
            if (rtMode === 'room') renderRtBattlefield(rtBattlePlayers);
            else rtSyncBattle(rtBattlePlayers, false);
        }

        function resetRealtimeView() {
            document.getElementById('rt-exam-content').innerHTML = RT_EXAM_CONTENT_HTML;
            startRealtimeExam();
        }

