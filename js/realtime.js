        // --- PHÒNG THẬT QUA FIREBASE (TẠO PHÒNG + MẬT KHẨU + SOLO) ---
        let rtRoom = null;          // { code, name, isHost, hostKey, myKey, seed, settings, status, pollTimer, started, showedResults }
        let rtMode = 'bot';         // 'bot' | 'room'
        let rtLobbyTimer = null;
        let rtQuestionAnswered = false;
        let rtQuestionFinished = false;
        let rtQuestionDeadline = 0;
        const RT_QUESTION_TIME_OPTIONS = [15, 30, 60, 90];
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
            return { subject: subject, questionTime: questionTime, questionCount: questionCount };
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
            return RT_SUBJECT_LABELS[normalized.subject] + ' · ' + normalized.questionCount + ' câu · ' + formatRtDuration(normalized.questionTime) + '/câu · chờ hết giờ mới chuyển câu';
        }
        function syncRtSettingsUI() {
            document.querySelectorAll('[data-rt-time]').forEach(btn => {
                btn.classList.toggle('active', Number(btn.dataset.rtTime) === rtSettings.questionTime);
            });
            const subjectSelect = document.getElementById('rt-subject');
            if (subjectSelect) subjectSelect.value = rtSettings.subject;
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
            rtSettings = normalizeRtSettings({ subject: subject, questionTime: rtSettings.questionTime, questionCount: questionCount });
            persistRtSettings();
            syncRtSettingsUI();
            return { ...rtSettings };
        }

        const RT_EXAM_CONTENT_HTML = `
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
                players: { [myKey]: { name: rtMyName(), avatar: rtMyAvatar() || null, score: 0, answered: 0, finished: false, joinedAt: Date.now() } }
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
            const player = { name: rtMyName(), avatar: rtMyAvatar() || null, score: 0, answered: 0, finished: false, joinedAt: Date.now() };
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

        function renderRtRoomPlayers(playersObj) {
            const list = document.getElementById('rt-room-players');
            const countEl = document.getElementById('rt-room-count');
            const players = Object.entries(playersObj || {}).map(([key, p]) => ({ key: key, ...p }));
            if (countEl) countEl.textContent = players.length;
            if (!list) return;
            if (players.length === 0) { list.innerHTML = '<li class="text-sm" style="color:#94a3b8;">Chưa có ai trong phòng.</li>'; return; }
            list.innerHTML = players.map(p => `
                <li class="flex items-center justify-between p-3 rounded-xl border border-white/10" style="background-color:#0e1d38;">
                    <span class="flex items-center gap-2.5 text-sm font-bold text-white truncate">
                        ${rtAvatarHTML(p, rtRoom && p.key === rtRoom.myKey, 'w-9 h-9 text-sm')}
                        <span class="truncate">${escapeHtml(p.name)}${rtRoom && p.key === rtRoom.myKey ? ' (Bạn)' : ''}</span>
                        ${rtRoom && p.key === rtRoom.hostKey ? '<span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-amber-400 text-amber-900 shrink-0">CHỦ PHÒNG</span>' : ''}
                    </span>
                    <span class="text-xs font-bold shrink-0" style="color:#94a3b8;">${p.finished ? 'Đã xong' : 'Đang chờ'}</span>
                </li>`).join('');
            const startBtn = document.getElementById('btn-rt-host-start');
            if (startBtn && rtRoom && rtRoom.isHost) {
                startBtn.disabled = players.length < 2;
                startBtn.classList.toggle('opacity-50', players.length < 2);
                startBtn.textContent = players.length < 2 ? 'Chờ thêm ít nhất 1 người chơi...' : 'Bắt đầu thi đấu';
            }
        }

        function renderRtRoomLeaderboard(playersObj) {
            const players = Object.entries(playersObj || {}).map(([key, p]) => ({ key: key, ...p }));
            const sorted = players.sort((a, b) => (b.score - a.score) || ((b.answered || 0) - (a.answered || 0)));
            const ul = document.getElementById('rt-live-leaderboard');
            if (!ul) return;
            if (sorted.length === 0) { ul.innerHTML = '<li class="text-center text-sm py-4" style="color:#94a3b8;">Chưa có người chơi.</li>'; return; }
            ul.innerHTML = sorted.map((p, idx) => `
                <li class="rt-lb-row ${rtRoom && p.key === rtRoom.myKey ? 'me' : ''}">
                    <div class="flex items-center gap-2.5 truncate">
                        <span class="w-6 h-6 rounded-full ${idx === 0 ? 'bg-yellow-400 text-yellow-900' : 'bg-gray-200 text-gray-700'} text-xs font-black flex items-center justify-center shrink-0">${idx + 1}</span>
                        ${rtAvatarHTML(p, rtRoom && p.key === rtRoom.myKey, 'w-8 h-8 text-xs')}
                        <span class="text-sm rt-lb-name truncate">${escapeHtml(p.name)}${rtRoom && p.key === rtRoom.myKey ? ' (Bạn)' : ''}</span>
                    </div>
                    <span class="text-sm font-black text-red-400 shrink-0">${p.score} đ · ${p.answered || 0}/${rtQuestions.length || normalizeRtSettings(rtRoom && rtRoom.settings).questionCount}</span>
                </li>`).join('');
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
                renderRtRoomLeaderboard(room.players || {});
                if (!rtRoom.started) beginRtRoomDuel(room);
                const players = Object.values(room.players || {});
                if (players.length > 0 && players.every(p => p.finished)) {
                    await fetch(rtRoomUrl(rtRoom.code), { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status: 'finished' }) });
                }
            } else if (room.status === 'finished') {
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
            rtPlayers = [{ name: rtMyName(), avatar: rtMyAvatar(), score: 0, isMe: true }];
            document.getElementById('rt-exam-waiting').classList.add('hidden');
            document.getElementById('rt-exam-content').classList.remove('hidden');
            document.getElementById('btn-rt-leave-playing').classList.remove('hidden');
            setRtStatus('playing');
            renderRtRoomLeaderboard(room.players || {});
            loadRealtimeQuestion();
        }

        async function hostStartRtRoom() {
            if (!rtRoom || !rtRoom.isHost) return;
            const room = await rtFetchRoom(rtRoom.code);
            const count = room && room.players ? Object.keys(room.players).length : 0;
            if (count < 2) { showToast('Cần ít nhất 2 người trong phòng mới bắt đầu được.'); return; }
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
            const players = Object.entries(playersObj || {}).map(([key, p]) => ({ key: key, ...p })).sort((a, b) => b.score - a.score);
            const me = rtRoom ? players.find(p => p.key === rtRoom.myKey) : null;
            const rank = me ? players.indexOf(me) + 1 : '-';
            document.getElementById('rt-exam-content').innerHTML = `
                <div class="flex-1 flex flex-col items-center justify-center text-center py-8">
                    <i class="fa-solid fa-trophy text-5xl text-yellow-400 mb-4"></i>
                    <h3 class="text-2xl font-black text-white mb-2">Kết thúc trận đấu!</h3>
                    <p class="text-sm mb-1" style="color:#94a3b8;">Bạn đứng hạng <b class="text-white">${rank}/${players.length}</b> với <b class="text-white">${me ? me.score : 0} điểm</b>.</p>
                    <p class="text-sm mb-6" style="color:#94a3b8;">Xem thứ hạng chung cuộc ở Bảng xếp hạng bên phải.</p>
                    <div class="flex flex-wrap gap-3 justify-center">
                        ${rtRoom && rtRoom.isHost ? '<button onclick="replayRtRoom()" class="px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl shadow">Chơi lại (đề mới)</button>' : ''}
                        <button onclick="leaveRtRoom(false)" class="px-6 py-2.5 rounded-xl border border-white/15 text-slate-200 font-bold">Về sảnh chờ</button>
                    </div>
                </div>`;
        }

        async function replayRtRoom() {
            if (!rtRoom || !rtRoom.isHost) return;
            const room = await rtFetchRoom(rtRoom.code);
            if (!room) return;
            await fetch(rtRoomUrl(rtRoom.code), { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status: 'waiting', seed: hashSeed(rtRoom.code + Date.now()), startedAt: null }) });
            for (const k of Object.keys(room.players || {})) {
                await fetch(rtRoomUrl(rtRoom.code + '/players/' + k), { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ score: 0, answered: 0, finished: false }) });
            }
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
                { name: currentUser ? currentUser.name : "Bạn", avatar: rtMyAvatar(), score: 0, isMe: true },
                { name: "Nguyễn Minh Tuấn (HUST)", score: 0, isMe: false },
                { name: "Lê Hoàng Nam (Chuyên KHTN)", score: 0, isMe: false },
                { name: "Phạm Bảo Ngọc (12A1)", score: 0, isMe: false }
            ];

            setRtStatus('playing');
            document.getElementById('rt-exam-waiting').classList.add('hidden');
            document.getElementById('rt-exam-content').classList.remove('hidden');

            renderRealtimeLeaderboard();
            loadRealtimeQuestion();
        }

        function renderRealtimeLeaderboard() {
            const sorted = [...rtPlayers].sort((a, b) => b.score - a.score);
            const ul = document.getElementById('rt-live-leaderboard');
            ul.innerHTML = '';
            sorted.forEach((p, idx) => {
                ul.innerHTML += `
                    <li class="rt-lb-row ${p.isMe ? 'me' : ''}">
                        <div class="flex items-center gap-2.5 truncate">
                            <span class="w-6 h-6 rounded-full ${idx === 0 ? 'bg-yellow-400 text-yellow-900' : 'bg-gray-200 text-gray-700'} text-xs font-black flex items-center justify-center shrink-0">${idx + 1}</span>
                            ${rtAvatarHTML(p, p.isMe, 'w-8 h-8 text-xs')}
                            <span class="text-sm rt-lb-name truncate">${escapeHtml(p.name)}${p.isMe ? ' (Bạn)' : ''}</span>
                        </div>
                        <span class="text-sm font-black text-red-400 shrink-0">${p.score} đ</span>
                    </li>
                `;
            });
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
                document.getElementById('rt-exam-content').innerHTML = `
                    <div class="flex-1 flex flex-col items-center justify-center text-center py-8">
                        <i class="fa-solid fa-trophy text-5xl text-yellow-400 mb-4"></i>
                        <h3 class="text-2xl font-black text-white mb-2">Kết thúc trận đấu!</h3>
                        <p class="text-gray-500 mb-6">Xem thứ hạng chung cuộc của bạn ở Bảng xếp hạng bên phải.</p>
                        <button onclick="resetRealtimeView()" class="px-6 py-2.5 bg-custom-red text-white font-bold rounded-xl shadow">Đấu trận mới</button>
                    </div>
                `;
                setRtStatus('finished');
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

            document.querySelectorAll('[data-rt-answer]').forEach(btn => {
                btn.disabled = true;
                if (btn.dataset.rtAnswer === q.correctAnswer) btn.classList.add('correct');
                if (btn.dataset.rtAnswer === selectedChar && !isCorrect) btn.classList.add('wrong');
            });

            const statusEl = document.getElementById('rt-answer-status');
            if (statusEl) {
                statusEl.textContent = isCorrect
                    ? 'Chính xác! +100 điểm. Đang chờ hết thời gian của câu này để chuyển câu tiếp theo...'
                    : 'Chưa đúng. Đáp án đúng là ' + q.correctAnswer + '. Đang chờ hết thời gian của câu này để chuyển câu tiếp theo...';
                statusEl.style.color = isCorrect ? '#4ade80' : '#f87171';
            }
            if (isCorrect) showToast('Chính xác! +100 điểm');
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

            rtCurrentIndex++;
            if (rtMode === 'room') {
                syncRtMyProgress(rtCurrentIndex >= rtQuestions.length);
            } else {
                // Bot chỉ cập nhật điểm khi câu hỏi kết thúc, giống người chơi phải chờ hết giờ.
                rtPlayers.forEach(p => {
                    if (!p.isMe && Math.random() > 0.35) p.score += 100;
                });
                renderRealtimeLeaderboard();
            }
            loadRealtimeQuestion();
        }

        function resetRealtimeView() {
            document.getElementById('rt-exam-content').innerHTML = RT_EXAM_CONTENT_HTML;
            startRealtimeExam();
        }

