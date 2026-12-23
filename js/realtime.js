        // --- PHÒNG THẬT QUA FIREBASE (TẠO PHÒNG + MẬT KHẨU + SOLO) ---
        let rtRoom = null;          // { code, name, isHost, hostKey, myKey, seed, settings, status, pollTimer, started, showedResults }
        let rtMode = 'bot';         // 'bot' | 'room'
        let rtLobbyTimer = null;
        let rtQuestionAnswered = false;
        let rtQuestionFinished = false;
        let rtQuestionDeadline = 0;
        let rtBattleActive = false;      // đang trong trận (phòng thật hoặc bot)
        let rtBattleOver = false;        // trận đã kết thúc / đã hiện kết quả
        let rtSurrendered = false;       // mình đã đầu hàng trận này
        let rtAllowBattleFullscreenExit = false;
        let rtSeenSurrenderKeys = new Set();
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
                if (exam.hideFromList) return;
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
                stats[key] = { team: team, correct: correct, wrong: wrong, dealt: dealt, surrendered: !!player.surrendered };
            });
            health.A = Math.max(0, health.A);
            health.B = Math.max(0, health.B);
            const knockout = health.A <= 0 || health.B <= 0;
            // Đầu hàng: đội không còn người đang chiến đấu thì thua ngay, dù máu còn.
            const active = { A: 0, B: 0 };
            Object.values(playersObj || {}).forEach(p => { if (!p.surrendered) active[rtTeamOf(p)]++; });
            const hasPlayers = { A: false, B: false };
            Object.values(playersObj || {}).forEach(p => { hasPlayers[rtTeamOf(p)] = true; });
            const wipedA = hasPlayers.A && active.A === 0;
            const wipedB = hasPlayers.B && active.B === 0;
            const teamWiped = (wipedA && !wipedB) || (wipedB && !wipedA);
            let winner = health.A === health.B ? null : (health.A > health.B ? 'A' : 'B');
            if (wipedA && !wipedB) winner = 'B';
            else if (wipedB && !wipedA) winner = 'A';
            return { maxHealth: maxHealth, health: health, stats: stats, knockout: knockout, winner: winner, active: active, teamWiped: teamWiped };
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
                <div class="rt-question-panel">
                    <div class="rt-question-top">
                        <span id="rt-question-progress" class="rt-progress-chip">⚔️ Câu 1/5</span>
                        <span id="rt-streak" class="rt-streak-chip hidden"></span>
                        <span id="rt-question-timer" class="rt-timer-badge">15s</span>
                        <button type="button" class="rt-surrender-btn" onclick="requestRtSurrender()">🏳️ Đầu hàng</button>
                    </div>
                    <div class="rt-timebar-track"><div id="rt-question-timebar" class="rt-timebar"></div></div>
                    <div id="rt-live-question-text" class="rt-question-text"></div>
                    <p id="rt-answer-status" class="rt-answer-status">Chọn một đáp án để pháo của bạn khai hỏa!</p>
                    <div id="rt-live-options" class="rt-options-grid"></div>
                </div>
            `;

        // ===== TOÀN MÀN HÌNH TRẬN ĐẤU + ĐẦU HÀNG KHI THOÁT =====
        // Web không chặn được Esc/back/refresh; Esc thoát toàn màn hình sẽ hiện
        // bảng bắt chọn Tiếp tục chiến đấu (quay lại toàn màn hình) hoặc Đầu hàng.
        async function enterRtBattleFullscreen() {
            try {
                if (document.fullscreenElement) return true;
                if (!document.documentElement.requestFullscreen) return false;
                await document.documentElement.requestFullscreen();
                return !!document.fullscreenElement;
            } catch (e) { return false; }
        }
        let rtBattleHomeParent = null;
        let rtBattleHomeNext = null;
        function enterRtBattleMode() {
            rtBattleActive = true;
            rtBattleOver = false;
            rtSurrendered = false;
            rtAllowBattleFullscreenExit = false;
            document.body.classList.add('rt-battle-active');
            // Đưa khung trận đấu ra thẳng <body>: view cha có animation trượt
            // (transform giữ lại) khiến position:fixed bị neo vào view thay vì
            // màn hình, làm sân đấu bị cắt và phải cuộn. Ra body là hết.
            const content = document.getElementById('rt-exam-content');
            if (content && content.parentElement !== document.body) {
                rtBattleHomeParent = content.parentElement;
                rtBattleHomeNext = content.nextSibling;
                document.body.appendChild(content);
            }
            const gemini = document.getElementById('gemini-chat-panel');
            if (gemini) gemini.classList.remove('active');
            enterRtBattleFullscreen();
        }
        function exitRtBattleMode() {
            rtBattleActive = false;
            rtAllowBattleFullscreenExit = true;
            document.body.classList.remove('rt-battle-active');
            const content = document.getElementById('rt-exam-content');
            if (content && rtBattleHomeParent && content.parentElement === document.body) {
                if (rtBattleHomeNext && rtBattleHomeNext.parentElement === rtBattleHomeParent) {
                    rtBattleHomeParent.insertBefore(content, rtBattleHomeNext);
                } else {
                    rtBattleHomeParent.appendChild(content);
                }
            }
            rtBattleHomeParent = null;
            rtBattleHomeNext = null;
            hideRtSurrenderModal();
            try {
                if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
            } catch (e) {}
        }
        function hideRtSurrenderModal() {
            const m = document.getElementById('modal-rt-surrender');
            if (m) m.classList.add('hidden');
        }
        function showRtSurrenderModal() {
            if (!rtBattleActive || rtBattleOver || rtSurrendered) return;
            const m = document.getElementById('modal-rt-surrender');
            if (m) m.classList.remove('hidden');
        }
        function requestRtSurrender() { showRtSurrenderModal(); }
        async function continueRtBattle() {
            const entered = await enterRtBattleFullscreen();
            if (entered || !document.documentElement.requestFullscreen) { hideRtSurrenderModal(); return; }
            const desc = document.getElementById('rt-surrender-desc');
            if (desc) desc.innerHTML = 'Trình duyệt chưa cho quay lại toàn màn hình. Hãy bấm <b>“Tiếp tục chiến đấu”</b> lần nữa, hoặc bấm <b>“Đầu hàng”</b> để rời trận và đội của bạn mất 1 người.';
        }
        document.addEventListener('fullscreenchange', () => {
            if (rtBattleActive && !rtBattleOver && !rtSurrendered && !document.fullscreenElement && !rtAllowBattleFullscreenExit) {
                showRtSurrenderModal();
            }
        });
        window.addEventListener('pagehide', () => {
            // Đóng tab / tải lại trang giữa trận cũng tính là đầu hàng:
            // ghi dấu đầu hàng lên Firebase bằng request keepalive trước khi trang tắt.
            if (rtBattleActive && !rtBattleOver && !rtSurrendered && rtMode === 'room' && rtRoom) {
                try {
                    fetch(rtRoomUrl(rtRoom.code + '/players/' + rtRoom.myKey), {
                        method: 'PATCH', headers: { 'Content-Type': 'application/json' }, keepalive: true,
                        body: JSON.stringify({ surrendered: true, finished: true, surrenderedAt: Date.now() })
                    }).catch(() => {});
                } catch (e) {}
            }
        });
        window.addEventListener('beforeunload', (event) => {
            if (rtBattleActive && !rtBattleOver && !rtSurrendered) {
                event.preventDefault();
                event.returnValue = 'Thoát ra là đầu hàng, đội của bạn sẽ mất 1 người.';
            }
        });
        async function confirmRtSurrender() {
            hideRtSurrenderModal();
            if (!rtBattleActive || rtBattleOver || rtSurrendered) return;
            rtSurrendered = true;
            clearInterval(rtTimerInterval);
            if (rtMode === 'bot') {
                const me = rtPlayers.find(p => p.isMe);
                if (me) { me.surrendered = true; me.finished = true; }
                rtBattlePlayers = Object.fromEntries(rtPlayers.map(p => [p.key || p.name, p]));
                showToast('🏳️ Bạn đã đầu hàng, đội của bạn thua trận này.');
                showRtRoomResults(rtBattlePlayers, 'B');
                return;
            }
            if (rtRoom) {
                const myStored = rtBattlePlayers[rtRoom.myKey] || { name: rtMyName(), team: rtMyTeam(rtBattlePlayers), answers: {} };
                myStored.surrendered = true; myStored.finished = true;
                rtBattlePlayers = { ...rtBattlePlayers, [rtRoom.myKey]: myStored };
                rtSyncBattle(rtBattlePlayers, false);
                renderRtRoomLeaderboard(rtBattlePlayers);
                try {
                    await fetch(rtRoomUrl(rtRoom.code + '/players/' + rtRoom.myKey), {
                        method: 'PATCH', headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ surrendered: true, finished: true, surrenderedAt: Date.now() })
                    });
                } catch (e) {}
                showRtSurrenderedState();
                showToast('🏳️ Bạn đã đầu hàng, đội của bạn mất 1 người.');
                // Nếu đội mình không còn ai, poll sẽ chốt trận; chốt luôn tại đây cho nhanh.
                const battle = rtComputeBattle(rtBattlePlayers, rtRoom.settings);
                if (battle.teamWiped || battle.knockout) {
                    fetch(rtRoomUrl(rtRoom.code), { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status: 'finished' }) }).catch(() => {});
                }
            }
        }
        function showRtSurrenderedState() {
            const panel = document.querySelector('#rt-exam-content .rt-question-panel');
            if (panel) {
                panel.innerHTML = `<div class="rt-surrendered-state">
                    <div class="rt-surrendered-flag">🏳️</div>
                    <h3>Bạn đã đầu hàng</h3>
                    <p>Pháo của bạn đã rời thành, đội của bạn tiếp tục chiến đấu với số người còn lại. Bạn không trả lời được nữa, chờ trận kết thúc để xem kết quả nhé.</p>
                    <button type="button" class="rt-game-btn" onclick="leaveRtRoomAfterSurrender()">Về sảnh chờ</button>
                </div>`;
            }
        }
        function leaveRtRoomAfterSurrender() {
            // Không xóa bản ghi người chơi để các máy khác vẫn thấy dấu Đầu hàng.
            exitRtRoomToLobby();
        }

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
                players: { [myKey]: { name: rtMyName(), avatar: rtMyAvatar() || null, team: 'A', answers: {}, score: 0, answered: 0, finished: false, surrendered: false, joinedAt: Date.now() } }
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
            const player = { name: rtMyName(), avatar: rtMyAvatar() || null, team: rtAutoTeam(room.players || {}), answers: {}, score: 0, answered: 0, finished: false, surrendered: false, joinedAt: Date.now() };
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

        // ===== SÂN ĐẤU GAME: lâu đài, pháo, đạn bay (chỉ trình bày, luật giữ nguyên) =====
        let rtBattleSignature = '';
        let rtMyStreak = 0;
        function rtCastleState(hp, maxHealth) {
            if (hp <= 0) return 'dead';
            const pct = maxHealth > 0 ? hp / maxHealth : 1;
            if (pct <= 0.3) return 'low';
            if (pct <= 0.65) return 'mid';
            return 'high';
        }
        function rtCastleSVG(side) {
            const roof = side === 'mine' ? '#2563eb' : '#dc2626';
            const roofDark = side === 'mine' ? '#1e40af' : '#991b1b';
            const banner = side === 'mine' ? '#3b82f6' : '#ef4444';
            const stone = '#a8b6c8', stoneDark = '#7d8ea6', stoneLight = '#c3d0e0';
            const battlements = (x, y, w) => {
                let out = '';
                for (let i = 0; i < Math.floor(w / 18); i++) out += `<rect x="${x + i * 18}" y="${y}" width="11" height="14" rx="2" fill="${stoneDark}"/>`;
                return out;
            };
            const bricks = (x, y, w, rows) => {
                let out = '';
                for (let r = 0; r < rows; r++) {
                    out += `<line x1="${x}" y1="${y + r * 22}" x2="${x + w}" y2="${y + r * 22}" stroke="${stoneDark}" stroke-width="2" opacity=".45"/>`;
                    for (let c = 0; c < Math.floor(w / 34); c++) out += `<line x1="${x + c * 34 + (r % 2) * 17}" y1="${y + r * 22}" x2="${x + c * 34 + (r % 2) * 17}" y2="${y + r * 22 + 22}" stroke="${stoneDark}" stroke-width="2" opacity=".35"/>`;
                }
                return out;
            };
            const window_ = (x, y) => `<path d="M${x} ${y + 26} v-14 a9 9 0 0 1 18 0 v14 z" fill="#1e293b"/><path d="M${x + 3} ${y + 23} v-11 a6 6 0 0 1 12 0 v11 z" fill="#fbbf24" opacity=".9"/>`;
            return `<svg class="rt-castle-svg" viewBox="0 0 300 350" aria-hidden="true" focusable="false">
                <ellipse cx="150" cy="338" rx="138" ry="12" fill="rgba(0,0,0,.28)"/>
                <rect x="58" y="150" width="184" height="188" rx="6" fill="${stone}"/>
                ${bricks(58, 172, 184, 7)}
                <rect x="58" y="150" width="184" height="16" fill="${stoneLight}"/>
                ${battlements(58, 136, 184)}
                <rect x="14" y="104" width="58" height="234" rx="6" fill="${stoneDark}"/>
                ${bricks(14, 126, 58, 9)}
                <rect x="228" y="104" width="58" height="234" rx="6" fill="${stoneDark}"/>
                ${bricks(228, 126, 58, 9)}
                <polygon points="6,108 43,44 80,108" fill="${roof}"/>
                <polygon points="43,44 80,108 43,108" fill="${roofDark}"/>
                <polygon points="220,108 257,44 294,108" fill="${roof}"/>
                <polygon points="257,44 294,108 257,108" fill="${roofDark}"/>
                <rect x="112" y="86" width="76" height="252" rx="6" fill="${stoneLight}"/>
                ${bricks(112, 108, 76, 10)}
                <polygon points="102,90 150,18 198,90" fill="${roof}"/>
                <polygon points="150,18 198,90 150,90" fill="${roofDark}"/>
                <rect x="147" y="2" width="5" height="34" rx="2" fill="#78350f"/>
                <path class="rt-flag" d="M152 4 q26 7 44 0 q-8 10 0 20 q-18 -7 -44 0 z" fill="${banner}"/>
                ${window_(34, 132)}${window_(248, 132)}${window_(141, 108)}${window_(82, 196)}${window_(200, 196)}
                <path d="M150 176 l34 12 v30 c0 26 -15 42 -34 52 c-19 -10 -34 -26 -34 -52 v-30 z" fill="${roof}" stroke="#fbbf24" stroke-width="5"/>
                <text x="150" y="232" text-anchor="middle" font-size="34" font-weight="900" fill="#ffffff">⚔</text>
                <path d="M116 338 v-52 a34 34 0 0 1 68 0 v52 z" fill="#292524"/>
                <path d="M124 338 v-48 a26 26 0 0 1 52 0 v48 z" fill="#44403c"/>
                <line x1="150" y1="264" x2="150" y2="338" stroke="#292524" stroke-width="5"/>
                <circle cx="140" cy="306" r="4" fill="#fbbf24"/><circle cx="160" cy="306" r="4" fill="#fbbf24"/>
                <rect x="44" y="248" width="212" height="12" rx="5" fill="${stoneDark}"/>
                <g class="rt-cracks" stroke="#334155" stroke-width="3" fill="none" stroke-linecap="round">
                    <path d="M92 166 l14 22 l-10 18 l16 24"/><path d="M214 158 l-12 26 l14 16 l-8 26"/>
                    <path d="M132 96 l10 20 l-8 16"/><path d="M40 210 l12 18 l-8 20"/>
                </g>
                <g class="rt-flames">
                    <path class="rt-flame f1" d="M84 176 q10 -34 22 0 q-11 12 -22 0" fill="#f97316"/>
                    <path class="rt-flame f2" d="M196 150 q12 -40 26 0 q-13 14 -26 0" fill="#ef4444"/>
                    <path class="rt-flame f3" d="M140 92 q9 -30 20 0 q-10 11 -20 0" fill="#fbbf24"/>
                </g>
                <g class="rt-smoke">
                    <circle class="rt-smoke-puff s1" cx="96" cy="140" r="13" fill="rgba(71,85,105,.75)"/>
                    <circle class="rt-smoke-puff s2" cx="212" cy="118" r="16" fill="rgba(71,85,105,.65)"/>
                    <circle class="rt-smoke-puff s3" cx="152" cy="66" r="11" fill="rgba(71,85,105,.7)"/>
                </g>
                <g class="rt-rubble">
                    <polygon points="30,338 78,306 118,338" fill="#64748b"/>
                    <polygon points="168,338 224,300 276,338" fill="#475569"/>
                    <polygon points="104,338 150,314 198,338" fill="#94a3b8"/>
                </g>
            </svg>`;
        }
        function rtCannonSVG() {
            return `<svg class="rt-cannon-svg" viewBox="0 0 96 62" aria-hidden="true" focusable="false">
                <polygon points="30,34 84,10 90,22 38,46" fill="#334155"/>
                <polygon points="30,34 84,10 87,16 34,40" fill="#64748b"/>
                <rect x="80" y="6" width="13" height="19" rx="4" transform="rotate(24 86 15)" fill="#1e293b"/>
                <circle cx="30" cy="40" r="10" fill="#1e293b"/>
                <polygon points="24,42 58,42 66,56 18,56" fill="#92400e"/>
                <polygon points="24,42 58,42 60,48 22,48" fill="#b45309"/>
                <circle cx="30" cy="54" r="11" fill="#451a03" stroke="#d97706" stroke-width="4"/>
                <circle cx="62" cy="54" r="9" fill="#451a03" stroke="#d97706" stroke-width="4"/>
                <circle cx="30" cy="54" r="3" fill="#fbbf24"/><circle cx="62" cy="54" r="3" fill="#fbbf24"/>
            </svg>`;
        }
        function rtCannonHTML(player, key, side, index, count) {
            const isMe = rtMode === 'bot' ? !!player.isMe : (rtRoom && key === rtRoom.myKey);
            // Vị trí tính theo % của lâu đài để pháo luôn bám thành ở mọi cỡ màn hình.
            const cols = count <= 1 ? 1 : (count <= 4 ? 2 : 3);
            const rows = Math.max(1, Math.ceil(count / cols));
            const col = index % cols, row = Math.floor(index / cols);
            const xs = cols === 1 ? [50] : (cols === 2 ? [27, 73] : [13, 50, 87]);
            const x = xs[col];
            const spacing = rows > 3 ? 20 : 26;
            const y = 74 - row * spacing;
            const sizeCls = count <= 2 ? 'size-lg' : (count <= 6 ? 'size-md' : (count <= 12 ? 'size-sm' : 'size-xs'));
            return `<div class="rt-cannon-wrap ${side} ${sizeCls}${isMe ? ' is-me' : ''}" data-rt-cannon="${escapeHtml(key)}" data-side="${side}" style="left:${x}%;top:${y}%">
                <div class="rt-cannon-name">${escapeHtml(player.name || '?')}${isMe ? ' ⭐' : ''}</div>
                <div class="rt-cannon-unit">${rtAvatarHTML(player, isMe, 'rt-cannon-avatar')}<span class="rt-cannon" aria-hidden="true">${rtCannonSVG()}</span></div>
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
            const mine = entries.filter(([, pl]) => rtTeamOf(pl) === myTeam && !pl.surrendered);
            const theirs = entries.filter(([, pl]) => rtTeamOf(pl) === enemyTeam && !pl.surrendered);
            const signature = JSON.stringify([myTeam, battle.health, battle.maxHealth,
                entries.map(([k, pl]) => [k, pl.name, rtTeamOf(pl), pl.avatar || '', !!pl.surrendered])]);
            if (signature === rtBattleSignature && box.querySelector('#rt-battle-arena')) return;
            rtBattleSignature = signature;
            const hpBar = (team, cls, label) => {
                const hp = battle.health[team];
                const pct = Math.max(0, Math.min(100, (hp / battle.maxHealth) * 100));
                const low = pct <= 30 ? ' low' : '';
                return `<div class="rt-hud-side ${cls}">
                    <div class="rt-hud-label">${label}</div>
                    <div class="rt-hp ${cls}${low}"><span class="rt-hp-heart">❤️</span><div class="rt-hp-track"><div class="rt-hp-fill" style="width:${pct}%"></div></div><span class="rt-hp-text">${hp}<small>/${battle.maxHealth}</small></span></div>
                </div>`;
            };
            const castle = (team, cls, list) => {
                const state = rtCastleState(battle.health[team], battle.maxHealth);
                return `<div class="rt-castle ${cls} state-${state}" data-castle="${cls}">
                    ${rtCastleSVG(cls)}
                    ${list.map(([k, pl], i) => rtCannonHTML(pl, k, cls, i, list.length)).join('')}
                    ${state === 'dead' ? '<div class="rt-castle-dead">💀 THÀNH SẬP!</div>' : (state === 'low' ? '<div class="rt-castle-warn">🔥 Sắp sập!</div>' : '')}
                </div>`;
            };
            box.innerHTML = `
                <div class="rt-hud">
                    ${hpBar(myTeam, 'mine', '🛡️ Đội của bạn')}
                    <div class="rt-vs-badge">VS</div>
                    ${hpBar(enemyTeam, 'enemy', 'Đội địch 💀')}
                </div>
                <div class="rt-battle-arena" id="rt-battle-arena">
                    <div class="rt-sun"></div>
                    <div class="rt-cloud c1"></div><div class="rt-cloud c2"></div><div class="rt-cloud c3"></div>
                    <div class="rt-birds">🕊️&nbsp;&nbsp;🕊️</div>
                    <svg class="rt-hills" viewBox="0 0 1200 220" preserveAspectRatio="none" aria-hidden="true">
                        <path d="M0 150 Q180 60 380 128 T760 108 T1200 140 V220 H0 Z" fill="#4d7c5f" opacity=".55"/>
                        <path d="M0 182 Q240 104 500 162 T1200 172 V220 H0 Z" fill="#3f6b4c" opacity=".8"/>
                    </svg>
                    <div class="rt-ground"><span class="rt-grass g1">🌿</span><span class="rt-grass g2">🌱</span><span class="rt-grass g3">🌿</span><span class="rt-crater cr1"></span><span class="rt-crater cr2"></span><span class="rt-crater cr3"></span></div>
                    ${castle(myTeam, 'mine', mine)}
                    ${castle(enemyTeam, 'enemy', theirs)}
                    <div class="rt-arena-title">⚔️ PHÁO CHIẾN ⚔️</div>
                </div>
                <p class="rt-battle-rules">Đúng: pháo bắn địch <b>−20 máu</b> (nhanh tay tới <b>−30</b>) · Sai: đội mình <b>−10 máu phạt</b> và bị địch bắn <b>−10 máu</b> · Không trả lời: chỉ bị bắn khi địch trả lời đúng · Thoát trận là đầu hàng, đội mất 1 người.</p>`;
        }
        function animateRtShot(fromKey, fromTeam, amount, isPenaltyShot) {
            const arena = document.getElementById('rt-battle-arena');
            if (!arena || !amount) return;
            const myTeam = rtMyTeam(rtBattlePlayers);
            const fromLeft = fromTeam === myTeam;
            const shooterSide = fromLeft ? 'mine' : 'enemy';
            const targetSide = fromLeft ? 'enemy' : 'mine';
            let shooter = null;
            if (!isPenaltyShot) shooter = arena.querySelector('[data-rt-cannon="' + CSS.escape(String(fromKey)) + '"]');
            if (!shooter) shooter = arena.querySelector('.rt-cannon-wrap[data-side="' + shooterSide + '"]');
            const targetCastle = arena.querySelector('[data-castle="' + targetSide + '"]');
            const arenaRect = arena.getBoundingClientRect();
            const centerOf = el => {
                if (!el) return null;
                const r = el.getBoundingClientRect();
                return { x: r.left - arenaRect.left + r.width / 2, y: r.top - arenaRect.top + r.height / 2, w: r.width, h: r.height };
            };
            const sC = centerOf(shooter) || { x: arenaRect.width * (fromLeft ? 0.15 : 0.85), y: arenaRect.height * 0.45, w: 60, h: 40 };
            const tC = centerOf(targetCastle) || { x: arenaRect.width * (fromLeft ? 0.85 : 0.15), y: arenaRect.height * 0.5, w: 160, h: 200 };
            const start = { x: sC.x + (fromLeft ? sC.w * 0.42 : -sC.w * 0.42), y: sC.y - sC.h * 0.18 };
            const end = { x: tC.x + (fromLeft ? -tC.w * 0.18 : tC.w * 0.18), y: tC.y - tC.h * 0.12 };
            if (shooter) {
                shooter.classList.remove('firing'); void shooter.offsetWidth;
                shooter.classList.add('firing');
                setTimeout(() => shooter.classList.remove('firing'), 560);
            }
            const flash = document.createElement('div');
            flash.className = 'rt-muzzle-flash';
            flash.style.left = start.x + 'px'; flash.style.top = start.y + 'px';
            arena.appendChild(flash);
            setTimeout(() => flash.remove(), 320);
            const ball = document.createElement('div');
            ball.className = 'rt-cannonball';
            arena.appendChild(ball);
            const dist = Math.abs(end.x - start.x);
            const arcH = Math.max(70, Math.min(210, dist * 0.38));
            const duration = 780;
            const t0 = performance.now();
            let lastTrail = 0;
            const step = now => {
                const t = Math.min(1, (now - t0) / duration);
                const x = start.x + (end.x - start.x) * t;
                const y = start.y + (end.y - start.y) * t - arcH * 4 * t * (1 - t);
                ball.style.left = x + 'px'; ball.style.top = y + 'px';
                ball.style.transform = 'translate(-50%,-50%) rotate(' + (t * 540) + 'deg)';
                if (now - lastTrail > 55 && t < 0.96) {
                    lastTrail = now;
                    const dot = document.createElement('div');
                    dot.className = 'rt-trail-dot';
                    dot.style.left = x + 'px'; dot.style.top = y + 'px';
                    arena.appendChild(dot);
                    setTimeout(() => dot.remove(), 420);
                }
                if (t < 1) { requestAnimationFrame(step); return; }
                ball.remove();
                const boom = document.createElement('div');
                boom.className = 'rt-explosion';
                boom.style.left = end.x + 'px'; boom.style.top = end.y + 'px';
                let particles = '';
                for (let i = 0; i < 14; i++) {
                    const ang = (i / 14) * 360 + Math.random() * 24;
                    const d = 44 + Math.random() * 52;
                    particles += `<span class="rt-particle" style="--dx:${Math.cos(ang * Math.PI / 180) * d}px;--dy:${Math.sin(ang * Math.PI / 180) * d - 18}px"></span>`;
                }
                boom.innerHTML = '<span class="rt-boom-core">💥</span>' + particles +
                    '<span class="rt-smoke-ring"></span>' +
                    '<span class="rt-damage-float">−' + amount + ' ❤️</span>' +
                    (isPenaltyShot ? '<span class="rt-penalty-float">Sai! Phạt + bị bắn</span>' : '');
                arena.appendChild(boom);
                setTimeout(() => boom.remove(), 1250);
                arena.classList.remove('rt-shake'); void arena.offsetWidth;
                arena.classList.add('rt-shake');
                setTimeout(() => arena.classList.remove('rt-shake'), 520);
                if (targetCastle) {
                    targetCastle.classList.remove('hit'); void targetCastle.offsetWidth;
                    targetCastle.classList.add('hit');
                    setTimeout(() => targetCastle.classList.remove('hit'), 650);
                }
            };
            requestAnimationFrame(step);
        }
        function rtRenderStreak() {
            const el = document.getElementById('rt-streak');
            if (!el) return;
            if (rtMyStreak >= 2) {
                el.textContent = '🔥 Chuỗi đúng x' + rtMyStreak;
                el.classList.remove('hidden');
            } else el.classList.add('hidden');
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
            const freshSurrenders = Object.entries(rtBattlePlayers).filter(([k, pl]) => pl.surrendered && !rtSeenSurrenderKeys.has(k));
            freshSurrenders.forEach(([k]) => rtSeenSurrenderKeys.add(k));
            renderRtBattlefield(rtBattlePlayers);
            if (animate) {
                freshSurrenders.forEach(([k, pl]) => {
                    const isMe = rtMode === 'room' && rtRoom && k === rtRoom.myKey;
                    if (!isMe) showToast('🏳️ ' + (pl.name || 'Một người chơi') + ' đã đầu hàng, đội của họ mất 1 người!');
                    const arena = document.getElementById('rt-battle-arena');
                    if (arena) {
                        const side = rtTeamOf(pl) === rtMyTeam(rtBattlePlayers) ? 'mine' : 'enemy';
                        const poof = document.createElement('div');
                        poof.className = 'rt-surrender-poof';
                        poof.textContent = '🏳️💨';
                        poof.style.left = side === 'mine' ? '16%' : '84%';
                        arena.appendChild(poof);
                        setTimeout(() => poof.remove(), 1600);
                    }
                });
            }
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
                list.innerHTML = `<div class="rt-wait-arena"><div class="rt-wait-castle mine">${rtCastleSVG('mine')}</div><div class="rt-wait-vs">⚔️ VS ⚔️</div><div class="rt-wait-castle enemy">${rtCastleSVG('enemy')}</div></div><div class="rt-teams">${column('A', '🛡️ Đội Xanh', 'team-a')}<div class="rt-teams-vs">VS</div>${column('B', '💀 Đội Đỏ', 'team-b')}</div>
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
                    <span class="text-sm font-black shrink-0" style="color:#f87171;">✘ ${st.wrong}</span>${p.surrendered ? '<span class="rt-lb-surrendered">🏳️ Đầu hàng</span>' : ''}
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
                if (battle.knockout || battle.teamWiped || (players.length > 0 && players.every(p => p.finished || p.surrendered))) {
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
            rtBattleSignature = ''; rtMyStreak = 0;
            rtSeenAnswerKeys = new Set();
            rtSeenSurrenderKeys = new Set(Object.entries(room.players || {}).filter(([, pl]) => pl.surrendered).map(([k]) => k));
            rtBattlePlayers = room.players || {};
            rtPlayers = [{ name: rtMyName(), avatar: rtMyAvatar(), score: 0, isMe: true }];
            document.getElementById('rt-exam-waiting').classList.add('hidden');
            document.getElementById('rt-exam-content').classList.remove('hidden');
            document.getElementById('btn-rt-leave-playing').classList.remove('hidden');
            setRtStatus('playing');
            enterRtBattleMode();
            renderRtRoomLeaderboard(room.players || {});
            loadRealtimeQuestion();
            rtSyncBattle(room.players || {}, false);
        }

        async function hostStartRtRoom() {
            if (typeof ensureAllExamQuestions === 'function') await ensureAllExamQuestions();
            if (!rtRoom || !rtRoom.isHost) return;
            const room = await rtFetchRoom(rtRoom.code);
            const counts = rtTeamCounts(room && room.players ? room.players : {});
            if (counts.A < 1 || counts.B < 1) { showToast('Mỗi đội cần ít nhất 1 người mới bắt đầu pháo chiến được.'); return; }
            for (const k of Object.keys(room.players || {})) {
                await fetch(rtRoomUrl(rtRoom.code + '/players/' + k), { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ answers: {}, score: 0, answered: 0, finished: false, surrendered: false, surrenderedAt: null }) });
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

        function showRtRoomResults(playersObj, forcedWinnerTeam) {
            clearInterval(rtTimerInterval);
            rtBattleOver = true;
            exitRtBattleMode();
            setRtStatus('finished');
            const battle = rtComputeBattle(playersObj, rtRoom && rtRoom.settings ? rtRoom.settings : rtSettings);
            const myTeam = rtMyTeam(playersObj);
            const enemyTeam = rtOtherTeam(myTeam);
            const winnerTeam = forcedWinnerTeam || battle.winner;
            const iWon = winnerTeam === myTeam;
            const draw = winnerTeam === null;
            const players = Object.entries(playersObj || {}).map(([key, p]) => ({ key: key, ...p }));
            const contrib = team => players.filter(p => rtTeamOf(p) === team).map(p => {
                const st = battle.stats[p.key] || { correct: 0, wrong: 0, dealt: 0 };
                return `<div class="rt-result-player">${rtAvatarHTML(p, rtRoom && p.key === rtRoom.myKey, 'w-8 h-8 text-xs')}<span class="truncate">${escapeHtml(p.name)}${rtRoom && p.key === rtRoom.myKey ? ' (Bạn)' : ''}</span><b style="color:#4ade80;">✔ ${st.correct}</b><b style="color:#f87171;">✘ ${st.wrong}</b>${p.surrendered ? '<span class="rt-result-surrendered">🏳️ Đầu hàng</span>' : ''}</div>`;
            }).join('') || '<p class="rt-team-empty">Không có người chơi</p>';
            const myState = rtCastleState(battle.health[myTeam], battle.maxHealth);
            const enState = rtCastleState(battle.health[enemyTeam], battle.maxHealth);
            let confetti = '';
            if (iWon) {
                const colors = ['#fbbf24', '#38bdf8', '#f87171', '#4ade80', '#c084fc'];
                for (let i = 0; i < 42; i++) confetti += `<span class="rt-confetti" style="left:${Math.random() * 100}%;background:${colors[i % colors.length]};animation-delay:${(Math.random() * 0.9).toFixed(2)}s;transform:rotate(${Math.random() * 360}deg)"></span>`;
            }
            document.getElementById('rt-exam-content').innerHTML = `
                <div class="rt-result-scene ${draw ? 'draw' : (iWon ? 'won' : 'lost')}">
                    ${confetti}
                    <div class="rt-result-castles">
                        <div class="rt-result-castle mine state-${myState} ${winnerTeam === myTeam ? 'celebrate' : ''}">${rtCastleSVG('mine')}<div class="rt-result-castle-label">🛡️ Đội của bạn<br><b>${battle.health[myTeam]} ❤️</b></div></div>
                        <div class="rt-result-trophy">${draw ? '🤝' : (iWon ? '🏆' : '💀')}</div>
                        <div class="rt-result-castle enemy state-${enState} ${winnerTeam === enemyTeam ? 'celebrate' : ''}">${rtCastleSVG('enemy')}<div class="rt-result-castle-label">Đội địch 💀<br><b>${battle.health[enemyTeam]} ❤️</b></div></div>
                    </div>
                    <h3 class="rt-result-title">${draw ? 'Hòa! Hai đội bằng máu nhau' : (iWon ? '🎉 Đội của bạn thắng pháo chiến!' : 'Đội địch thắng trận này')}</h3>
                    <p class="rt-result-sub">${battle.knockout ? 'Một thành đã bị bắn sập! ' : (battle.teamWiped ? 'Một đội đã không còn người chiến đấu! ' : '')}Đội của bạn còn <b>${battle.health[myTeam]} máu</b> · Đội địch còn <b>${battle.health[enemyTeam]} máu</b></p>
                    <div class="rt-result-teams">
                        <div class="rt-team-col team-a"><h4>🛡️ Đội của bạn</h4>${contrib(myTeam)}</div>
                        <div class="rt-team-col team-b"><h4>💀 Đội địch</h4>${contrib(enemyTeam)}</div>
                    </div>
                    <div class="flex flex-wrap gap-3 justify-center mt-6">
                        ${rtMode === 'bot' ? '<button onclick="resetRealtimeView()" class="rt-game-btn primary">⚔️ Đấu trận mới</button>' : ''}
                        ${rtRoom && rtRoom.isHost ? '<button onclick="replayRtRoom()" class="rt-game-btn primary">⚔️ Chơi lại (đề mới)</button>' : ''}
                        ${rtMode === 'room' ? '<button onclick="leaveRtRoom(false)" class="rt-game-btn">Về sảnh chờ</button>' : ''}
                    </div>
                </div>`;
        }

        async function replayRtRoom() {
            if (!rtRoom || !rtRoom.isHost) return;
            const room = await rtFetchRoom(rtRoom.code);
            if (!room) return;
            await fetch(rtRoomUrl(rtRoom.code), { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status: 'waiting', seed: hashSeed(rtRoom.code + Date.now()), startedAt: null }) });
            for (const k of Object.keys(room.players || {})) {
                await fetch(rtRoomUrl(rtRoom.code + '/players/' + k), { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ answers: {}, score: 0, answered: 0, finished: false, surrendered: false, surrenderedAt: null }) });
            }
            rtSeenAnswerKeys = new Set();
            rtSeenSurrenderKeys = new Set();
            rtSurrendered = false;
            rtRoom.started = false;
            rtRoom.showedResults = false;
            rtCurrentIndex = 0;
            document.getElementById('rt-exam-content').innerHTML = RT_EXAM_CONTENT_HTML;
            const fresh = await rtFetchRoom(rtRoom.code);
            if (fresh) enterRtRoomWaiting(fresh);
        }

        async function leaveRtRoom(disband) {
            if (rtBattleActive && !rtBattleOver && !rtSurrendered) { showRtSurrenderModal(); return; }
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
            exitRtBattleMode();
            rtSurrendered = false;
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

        async function startRealtimeExam() {
            if (typeof ensureAllExamQuestions === 'function') await ensureAllExamQuestions();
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
            rtSeenSurrenderKeys = new Set();
            rtBattleSignature = ''; rtMyStreak = 0;
            rtBattlePlayers = Object.fromEntries(rtPlayers.map(p => [p.key, p]));

            setRtStatus('playing');
            document.getElementById('rt-exam-waiting').classList.add('hidden');
            document.getElementById('rt-exam-content').classList.remove('hidden');
            enterRtBattleMode();

            renderRealtimeLeaderboard();
            loadRealtimeQuestion();
            rtSyncBattle(rtBattlePlayers, false);
        }

        function renderRealtimeLeaderboard() {
            renderRtRoomLeaderboard(Object.fromEntries(rtPlayers.map(p => [p.key || p.name, p])));
        }

        function loadRealtimeQuestion() {
            if (rtSurrendered) return;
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
                            <button onclick="requestRtSurrender()" class="px-6 py-2.5 rounded-xl border border-white/15 text-slate-200 font-bold">🏳️ Đầu hàng</button>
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
            document.getElementById('rt-question-progress').innerText = `⚔️ Câu ${rtCurrentIndex + 1}/${rtQuestions.length}`;
            rtRenderStreak();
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
                        <span class="rt-option-letter">${char}</span><span class="rt-option-text">${opt}</span>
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
                if (timerEl) { timerEl.innerText = '⏱️ ' + formatRtClock(remainingMs / 1000); timerEl.classList.toggle('urgent', remainingMs <= 5000 && remainingMs > 0); }
                if (timebarEl) timebarEl.classList.toggle('urgent', remainingMs <= 5000 && remainingMs > 0);
                if (timebarEl) timebarEl.style.width = Math.max(0, Math.min(100, (remainingMs / durationMs) * 100)) + '%';
                if (remainingMs <= 0) finishRealtimeQuestion();
            };
            updateRtTimer();
            if (!rtQuestionFinished) rtTimerInterval = setInterval(updateRtTimer, 250);
        }

        function answerRealtimeQuestion(selectedChar) {
            if (rtSurrendered || rtQuestionAnswered || rtQuestionFinished) return;
            const q = rtQuestions[rtCurrentIndex];
            if (!q || !selectedChar) return;

            rtQuestionAnswered = true;
            const isCorrect = selectedChar === q.correctAnswer;
            rtMyStreak = isCorrect ? rtMyStreak + 1 : 0;
            rtRenderStreak();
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
                rtMyStreak = 0; rtRenderStreak();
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

