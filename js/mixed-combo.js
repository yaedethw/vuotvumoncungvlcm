        // --- GHÉP ĐỀ TRƯỜNG/SỞ + SỐ BÁO DANH + TRA CỨU ĐIỂM TỔ HỢP ---
        const MIXED_SUBJECTS = {
            math: { label: 'Toán học', short: 'Toán', time: 90, structure: { multiple_choice: 12, true_false: 4, fill_blank: 6 } },
            chemistry: { label: 'Hóa học', short: 'Hóa', time: 50, structure: { multiple_choice: 18, true_false: 4, fill_blank: 6 } },
            physics: { label: 'Vật lí', short: 'Vật lí', time: 50, structure: { multiple_choice: 18, true_false: 4, fill_blank: 6 } }
        };
        const COMBO_SUBJECT_LABELS = {
            math: 'Toán', physics: 'Vật lí', chemistry: 'Hóa', biology: 'Sinh',
            literature: 'Văn', english: 'Anh', history: 'Sử', geography: 'Địa'
        };
        const COMBO_DEFINITIONS = [
            { code: 'A00', subjects: ['math', 'physics', 'chemistry'] },
            { code: 'A01', subjects: ['math', 'physics', 'english'] },
            { code: 'B00', subjects: ['math', 'chemistry', 'biology'] },
            { code: 'D01', subjects: ['math', 'literature', 'english'] },
            { code: 'C00', subjects: ['literature', 'history', 'geography'] },
            { code: 'D07', subjects: ['math', 'chemistry', 'english'] },
            { code: 'B08', subjects: ['math', 'biology', 'english'] }
        ];
        let mixedSelectedSubject = 'math';
        let mixedExamDefs = [];
        let comboUsersCache = null;

        function vlcmSafeKey(email) { return String(email || '').replace(/[.#$\[\]]/g, '_'); }
        function vlcmEsc(text) {
            return typeof escapeHtml === 'function' ? escapeHtml(text == null ? '' : String(text))
                : String(text == null ? '' : text).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
        }
        function formatSbd(num) { return 'VLCM' + String(num).padStart(4, '0'); }
        function parseSbdNumber(sbd) {
            const m = /^VLCM(\d+)$/i.exec(String(sbd || '').trim());
            return m ? parseInt(m[1], 10) : 0;
        }
        function nextSbdNumber(usersObj, counterValue) {
            let max = Number(counterValue) || 0;
            Object.values(usersObj || {}).forEach(u => { if (u) max = Math.max(max, parseSbdNumber(u.sbd)); });
            return max + 1;
        }
        async function fetchAllUsers() {
            const res = await fetch(`${FIREBASE_DB_URL}/users.json`);
            if (!res.ok) throw new Error('users fetch failed');
            return (await res.json()) || {};
        }
        // Cấp SBD: ưu tiên bộ đếm /sbdCounter với ETag (chống trùng khi nhiều máy
        // đăng ký cùng lúc). Nếu Firebase chưa mở quyền cho nhánh đó thì quét
        // /users lấy số lớn nhất + 1, ghi xong kiểm tra lại trùng thì cấp số khác.
        async function allocateSbdNumber() {
            let users = {};
            try { users = await fetchAllUsers(); } catch (e) {}
            for (let attempt = 0; attempt < 5; attempt++) {
                try {
                    const res = await fetch(`${FIREBASE_DB_URL}/sbdCounter.json`, { headers: { 'X-Firebase-ETag': 'true' } });
                    if (!res.ok) break;
                    const etag = res.headers.get('ETag');
                    const counter = await res.json();
                    const candidate = nextSbdNumber(users, counter);
                    const put = await fetch(`${FIREBASE_DB_URL}/sbdCounter.json`, {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json', 'if-match': etag || '' },
                        body: JSON.stringify(candidate)
                    });
                    if (put.ok) return candidate;
                    if (put.status !== 412) break;
                    try { users = await fetchAllUsers(); } catch (e) {}
                } catch (e) { break; }
            }
            return nextSbdNumber(users, 0);
        }
        async function claimSbdForEmail(email, writeSbd) {
            for (let attempt = 0; attempt < 6; attempt++) {
                const sbd = formatSbd(await allocateSbdNumber());
                await writeSbd(sbd);
                // Kiểm tra va chạm: nếu tài khoản khác cũng giữ số này thì cấp lại.
                try {
                    const users = await fetchAllUsers();
                    const myKey = vlcmSafeKey(email);
                    const duplicate = Object.entries(users).some(([key, u]) => key !== myKey && u && u.sbd === sbd);
                    if (!duplicate) return sbd;
                } catch (e) { return sbd; }
            }
            return null;
        }
        function persistSbdLocally() {
            try {
                const users = JSON.parse(localStorage.getItem('yaecute_users') || '{}');
                if (currentSessionEmail) {
                    users[currentSessionEmail] = currentUser;
                    localStorage.setItem('yaecute_users', JSON.stringify(users));
                }
                if (currentUser && currentUser.sbd) localStorage.setItem('vlcm_sbd', currentUser.sbd);
            } catch (e) {}
            const el = document.getElementById('profile-sbd');
            if (el && currentUser) el.value = currentUser.sbd || '';
        }
        async function ensureCurrentUserSbd() {
            if (!currentUser || !currentSessionEmail) return;
            if (currentUser.sbd) { persistSbdLocally(); return; }
            try {
                const sbd = await claimSbdForEmail(currentSessionEmail, async (value) => {
                    currentUser.sbd = value;
                    persistSbdLocally();
                    await fetch(`${FIREBASE_DB_URL}/users/${vlcmSafeKey(currentSessionEmail)}.json`, {
                        method: 'PATCH',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ sbd: value })
                    });
                });
                if (sbd) {
                    currentUser.sbd = sbd;
                    persistSbdLocally();
                    showToast('Số báo danh của bạn là ' + sbd + '!');
                }
            } catch (e) { /* Mạng lỗi: lần đăng nhập sau cấp tiếp */ }
        }

        // --- ĐIỂM TÓM TẮT LÊN FIREBASE ĐỂ XẾP HẠNG TỔ HỢP ---
        function subjectOfHistoryEntry(hist) {
            if (hist && hist.subject) return hist.subject;
            const meta = (typeof examsMeta !== 'undefined' ? examsMeta : []).find(e => e.id === (hist && hist.examId));
            if (meta && meta.subject) return meta.subject;
            if (typeof classifyHistoryEntry === 'function' && hist) {
                const c = classifyHistoryEntry(hist);
                if (c.historyType === 'THPT') return c.historySubject;
            }
            return null;
        }
        function scoreSummaryFromHistory(history) {
            const out = [];
            (history || []).forEach(hist => {
                if (!hist) return;
                const type = String(hist.type || '').toUpperCase();
                const meta = (typeof examsMeta !== 'undefined' ? examsMeta : []).find(e => e.id === hist.examId);
                if (type && type !== 'THPT' && !(meta && meta.type === 'THPT')) return;
                if (meta && meta.type !== 'THPT') return;
                const subject = subjectOfHistoryEntry(hist);
                const score = parseFloat(hist.score);
                if (!subject || subject === 'other' || isNaN(score) || score < 0 || score > 10) return;
                out.push({
                    subject,
                    score: Math.round(score * 100) / 100,
                    examId: hist.examId || '',
                    examName: hist.examName || '',
                    at: Number(hist.id) || 0
                });
            });
            return out;
        }
        function mergeScoreSummaries(existing, incoming) {
            const map = new Map();
            [...(existing || []), ...(incoming || [])].forEach(s => {
                if (!s || !s.subject || isNaN(parseFloat(s.score))) return;
                const key = [s.examId || '', s.at || 0, s.subject, s.score].join('|');
                map.set(key, { subject: s.subject, score: Math.round(parseFloat(s.score) * 100) / 100, examId: s.examId || '', examName: s.examName || '', at: Number(s.at) || 0 });
            });
            return [...map.values()].sort((a, b) => (a.at || 0) - (b.at || 0)).slice(-300);
        }
        async function pushScoresToFirebase() {
            if (!currentUser || !currentSessionEmail) return;
            try {
                await fetch(`${FIREBASE_DB_URL}/users/${vlcmSafeKey(currentSessionEmail)}.json`, {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ scores: currentUser.scores || [], sbd: currentUser.sbd || null })
                });
            } catch (e) {}
        }
        function syncScoresFromHistory() {
            if (!currentUser) return;
            const before = JSON.stringify(currentUser.scores || []);
            currentUser.scores = mergeScoreSummaries(currentUser.scores, scoreSummaryFromHistory(currentUser.examHistory));
            if (JSON.stringify(currentUser.scores) !== before) {
                persistSbdLocally();
                pushScoresToFirebase();
            }
        }
        function recordScoreSummary(entry) {
            if (!currentUser || !entry || entry.type !== 'THPT') return;
            const summary = scoreSummaryFromHistory([entry]);
            if (!summary.length) return;
            currentUser.scores = mergeScoreSummaries(currentUser.scores, summary);
            pushScoresToFirebase();
        }

        // --- GHÉP ĐỀ ---
        function mixedSourceExams(subject) {
            return examsMeta.filter(e => e.type === 'THPT' && e.subject === subject && !e.isMixed);
        }
        function shuffleCopy(arr, rng) {
            const a = [...arr];
            const rand = typeof rng === 'function' ? rng : Math.random;
            for (let i = a.length - 1; i > 0; i--) {
                const j = Math.floor(rand() * (i + 1));
                [a[i], a[j]] = [a[j], a[i]];
            }
            return a;
        }
        function buildMixedQuestionRefs(subject, sourceIds, rng) {
            const structure = MIXED_SUBJECTS[subject].structure;
            const pools = { multiple_choice: [], true_false: [], fill_blank: [] };
            sourceIds.forEach(examId => {
                (allExamsData[examId] || []).forEach(q => {
                    if (pools[q.type]) pools[q.type].push({ examId, questionId: q.id, type: q.type });
                });
            });
            const refs = [];
            for (const type of ['multiple_choice', 'true_false', 'fill_blank']) {
                if (pools[type].length < structure[type]) {
                    throw new Error(`Chưa đủ câu ${type === 'multiple_choice' ? 'trắc nghiệm' : type === 'true_false' ? 'đúng/sai' : 'trả lời ngắn'} trong các đề nguồn đã chọn.`);
                }
                refs.push(...shuffleCopy(pools[type], rng).slice(0, structure[type]));
            }
            return refs;
        }
        function materializeMixedExam(def) {
            if (!def || !def.id || !Array.isArray(def.questionRefs)) return false;
            const partLabels = { multiple_choice: 'Phần I', true_false: 'Phần II', fill_blank: 'Phần III' };
            const counters = { multiple_choice: 0, true_false: 0, fill_blank: 0 };
            const questions = [];
            for (const ref of def.questionRefs) {
                const source = (allExamsData[ref.examId] || []).find(q => q.id === ref.questionId);
                if (!source) return false;
                const q = JSON.parse(JSON.stringify(source));
                counters[q.type] = (counters[q.type] || 0) + 1;
                q.id = questions.length + 1;
                q.content = String(q.content || '').replace(/^Phần\s+[IVX]+\s*-\s*Câu\s*\d+\s*[.:]?\s*/i, '');
                q.content = `${partLabels[q.type] || 'Câu'} - Câu ${counters[q.type]}. ` + q.content;
                questions.push(q);
            }
            const existingIdx = examsMeta.findIndex(e => e.id === def.id);
            const meta = {
                id: def.id, type: 'THPT', subject: def.subject, category: def.subject,
                title: def.title, questionsCount: questions.length,
                time: MIXED_SUBJECTS[def.subject] ? MIXED_SUBJECTS[def.subject].time : 50,
                img: 'fa-shuffle', isVip: false, isMixed: true
            };
            if (existingIdx >= 0) examsMeta[existingIdx] = meta; else examsMeta.push(meta);
            allExamsData[def.id] = questions;
            return true;
        }
        function mixedStorageKey() { return 'vlcm_mixed_exams_' + vlcmSafeKey(currentSessionEmail || 'guest'); }
        function saveMixedDefsLocally() {
            try { localStorage.setItem(mixedStorageKey(), JSON.stringify(mixedExamDefs)); } catch (e) {}
        }
        async function saveMixedDefsToFirebase() {
            if (!currentSessionEmail) return;
            try {
                await fetch(`${FIREBASE_DB_URL}/mixedExams/${vlcmSafeKey(currentSessionEmail)}.json`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(mixedExamDefs)
                });
            } catch (e) { /* Chưa mở quyền /mixedExams thì vẫn lưu trên máy */ }
        }
        async function loadMixedExamsForUser() {
            if (!currentSessionEmail) return;
            let defs = [];
            try { defs = JSON.parse(localStorage.getItem(mixedStorageKey()) || '[]'); } catch (e) {}
            try {
                const res = await fetch(`${FIREBASE_DB_URL}/mixedExams/${vlcmSafeKey(currentSessionEmail)}.json`);
                if (res.ok) {
                    const cloud = await res.json();
                    if (Array.isArray(cloud)) {
                        const byId = new Map(defs.map(d => [d.id, d]));
                        cloud.forEach(d => { if (d && d.id) byId.set(d.id, d); });
                        defs = [...byId.values()];
                    }
                }
            } catch (e) {}
            mixedExamDefs = defs.filter(d => d && d.id && MIXED_SUBJECTS[d.subject]);
            mixedExamDefs.forEach(materializeMixedExam);
            saveMixedDefsLocally();
        }
        function openMixedExamModal() {
            if (!currentUser || !currentSessionEmail) { showToast('Bạn đăng nhập trước rồi ghép đề nhé.'); return; }
            document.getElementById('modal-mixed-exam').classList.remove('hidden');
            renderMixedModal();
        }
        function closeMixedExamModal() { document.getElementById('modal-mixed-exam').classList.add('hidden'); }
        function setMixedSubject(subject) {
            if (!MIXED_SUBJECTS[subject]) return;
            mixedSelectedSubject = subject;
            renderMixedModal();
        }
        function renderMixedModal() {
            const row = document.getElementById('mixed-subject-row');
            if (row) {
                row.innerHTML = Object.entries(MIXED_SUBJECTS).map(([key, s]) =>
                    `<button type="button" onclick="setMixedSubject('${key}')" class="vlcm-subject-chip ${mixedSelectedSubject === key ? 'active' : ''}">${s.label}</button>`
                ).join('');
            }
            const sources = mixedSourceExams(mixedSelectedSubject);
            const list = document.getElementById('mixed-source-list');
            if (list) {
                list.innerHTML = sources.length ? sources.map(e => `
                    <label class="vlcm-source-item">
                        <input type="checkbox" class="mixed-source-check" value="${vlcmEsc(e.id)}" checked>
                        <span class="flex-1">${vlcmEsc(e.title)}</span>
                        <span class="text-xs text-gray-400 font-bold">${(allExamsData[e.id] || []).length} câu</span>
                    </label>`).join('')
                    : '<div class="text-sm text-gray-500 font-semibold py-3">Chưa có đề nguồn cho môn này.</div>';
            }
            const st = MIXED_SUBJECTS[mixedSelectedSubject].structure;
            const note = document.getElementById('mixed-structure-note');
            if (note) note.textContent = `Cấu trúc đề ghép ${MIXED_SUBJECTS[mixedSelectedSubject].label}: ${st.multiple_choice} câu trắc nghiệm + ${st.true_false} câu đúng/sai + ${st.fill_blank} câu trả lời ngắn, thời gian ${MIXED_SUBJECTS[mixedSelectedSubject].time} phút. Mỗi lần ghép ra một đề khác nhau.`;
            const mine = document.getElementById('mixed-my-list');
            if (mine) {
                const myDefs = mixedExamDefs.filter(d => d.subject === mixedSelectedSubject);
                mine.innerHTML = myDefs.length ? `
                    <div class="vlcm-my-mixed">
                        <div class="vlcm-feature-label">Đề ghép của bạn (${myDefs.length})</div>
                        ${myDefs.map(d => `
                            <div class="vlcm-my-mixed-row">
                                <i class="fa-solid fa-shuffle text-blue-700"></i>
                                <span class="flex-1 font-bold text-sm text-gray-800">${vlcmEsc(d.title)}</span>
                                <button type="button" onclick="startMixedExam('${vlcmEsc(d.id)}')" class="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-xs">Làm bài</button>
                                <button type="button" onclick="deleteMixedExam('${vlcmEsc(d.id)}')" title="Xóa đề ghép" class="w-8 h-8 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 flex items-center justify-center"><i class="fa-regular fa-trash-can text-sm"></i></button>
                            </div>`).join('')}
                    </div>` : '';
            }
        }
        function startMixedExam(examId) {
            closeMixedExamModal();
            filterTHPT(mixedSelectedSubject);
            openConfirmModal(examId);
        }
        async function deleteMixedExam(examId) {
            if (!confirm('Xóa đề ghép này? Lịch sử làm bài của bạn vẫn được giữ.')) return;
            mixedExamDefs = mixedExamDefs.filter(d => d.id !== examId);
            const idx = examsMeta.findIndex(e => e.id === examId);
            if (idx >= 0) examsMeta.splice(idx, 1);
            delete allExamsData[examId];
            saveMixedDefsLocally();
            saveMixedDefsToFirebase();
            renderMixedModal();
            filterTHPT(mixedSelectedSubject);
            showToast('Đã xóa đề ghép.');
        }
        async function createMixedExam() {
            if (!currentUser || !currentSessionEmail) { showToast('Bạn đăng nhập trước rồi ghép đề nhé.'); return; }
            const sourceIds = [...document.querySelectorAll('.mixed-source-check:checked')].map(el => el.value);
            if (!sourceIds.length) { showToast('Bạn tick chọn ít nhất một đề nguồn nhé.'); return; }
            const btn = document.getElementById('btn-create-mixed');
            if (btn) btn.disabled = true;
            try {
                const refs = buildMixedQuestionRefs(mixedSelectedSubject, sourceIds);
                const number = mixedExamDefs.filter(d => d.subject === mixedSelectedSubject)
                    .reduce((max, d) => Math.max(max, Number(d.number) || 0), 0) + 1;
                const def = {
                    id: `mixed_${mixedSelectedSubject}_${Date.now().toString(36)}${Math.floor(Math.random() * 46656).toString(36)}`,
                    subject: mixedSelectedSubject,
                    number,
                    title: `Đề ghép ${MIXED_SUBJECTS[mixedSelectedSubject].short} số ${number}`,
                    sourceExamIds: sourceIds,
                    questionRefs: refs,
                    createdAt: Date.now()
                };
                if (!materializeMixedExam(def)) throw new Error('Không ghép được đề, bạn thử lại nhé.');
                mixedExamDefs.push(def);
                saveMixedDefsLocally();
                saveMixedDefsToFirebase();
                closeMixedExamModal();
                filterTHPT(mixedSelectedSubject);
                showToast('Đã ghép xong ' + def.title + '. Chúc bạn làm bài tốt!');
            } catch (e) {
                showToast(e.message || 'Không ghép được đề, bạn thử lại nhé.');
            } finally {
                if (btn) btn.disabled = false;
            }
        }

        // --- TRA CỨU ĐIỂM TỔ HỢP ---
        function computeSubjectScore(scores, subject, mode) {
            const list = (scores || []).filter(s => s && s.subject === subject && !isNaN(parseFloat(s.score)));
            if (!list.length) return null;
            if (mode === 'latest') {
                return Math.round(parseFloat([...list].sort((a, b) => (a.at || 0) - (b.at || 0))[list.length - 1].score) * 100) / 100;
            }
            return Math.round(Math.max(...list.map(s => parseFloat(s.score))) * 100) / 100;
        }
        function computeComboRow(user, combo, mode) {
            const scores = mergeScoreSummaries(user && user.scores, scoreSummaryFromHistory(user && user.examHistory));
            const perSubject = combo.subjects.map(subject => computeSubjectScore(scores, subject, mode));
            const complete = perSubject.every(v => v !== null);
            const total = complete ? Math.round(perSubject.reduce((a, b) => a + b, 0) * 100) / 100 : null;
            const partial = Math.round(perSubject.reduce((a, b) => a + (b || 0), 0) * 100) / 100;
            return { perSubject, complete, total, partial };
        }
        function openComboModal() {
            if (!currentUser || !currentSessionEmail) { showToast('Bạn đăng nhập trước rồi tra cứu điểm nhé.'); return; }
            const select = document.getElementById('combo-select');
            if (select && !select.options.length) {
                select.innerHTML = COMBO_DEFINITIONS.map(c =>
                    `<option value="${c.code}">${c.code} · ${c.subjects.map(s => COMBO_SUBJECT_LABELS[s]).join(' + ')}</option>`
                ).join('');
            }
            document.getElementById('modal-combo').classList.remove('hidden');
            loadComboData(false);
        }
        function closeComboModal() { document.getElementById('modal-combo').classList.add('hidden'); }
        async function loadComboData(force) {
            const ranking = document.getElementById('combo-ranking');
            if (ranking) ranking.innerHTML = '<div class="text-center text-gray-500 font-semibold py-8"><i class="fa-solid fa-circle-notch fa-spin mr-2"></i>Đang tải điểm của lớp...</div>';
            if (force || !comboUsersCache) {
                try { comboUsersCache = await fetchAllUsers(); }
                catch (e) { comboUsersCache = {}; }
            }
            renderComboResults();
        }
        function renderComboResults() {
            const select = document.getElementById('combo-select');
            const modeEl = document.getElementById('combo-mode');
            const combo = COMBO_DEFINITIONS.find(c => c.code === (select && select.value)) || COMBO_DEFINITIONS[0];
            const mode = modeEl ? modeEl.value : 'best';
            const myRow = computeComboRow(currentUser || {}, combo, mode);
            const summary = document.getElementById('combo-my-summary');
            if (summary) {
                summary.innerHTML = `
                    <div class="vlcm-feature-label">Điểm của bạn ${currentUser && currentUser.sbd ? `<span class="vlcm-sbd-badge">${vlcmEsc(currentUser.sbd)}</span>` : ''} · Tổ hợp ${combo.code}</div>
                    <div class="vlcm-combo-summary">
                        ${combo.subjects.map((s, i) => `
                            <div class="vlcm-combo-cell">
                                <div class="lbl">${COMBO_SUBJECT_LABELS[s]}</div>
                                <div class="val">${myRow.perSubject[i] === null ? '—' : myRow.perSubject[i].toFixed(2)}</div>
                                <div class="text-[11px] font-semibold text-gray-500">${myRow.perSubject[i] === null ? 'Chưa có điểm' : 'thang 10'}</div>
                            </div>`).join('')}
                        <div class="vlcm-combo-cell total">
                            <div class="lbl">Tổng ${combo.code}</div>
                            <div class="val">${myRow.total === null ? '—' : myRow.total.toFixed(2)}</div>
                            <div class="text-[11px] font-semibold text-blue-200">${myRow.total === null ? 'Chưa đủ 3 môn' : 'thang 30'}</div>
                        </div>
                    </div>`;
            }
            const ranking = document.getElementById('combo-ranking');
            if (!ranking) return;
            const myKey = vlcmSafeKey(currentSessionEmail || '');
            const rows = Object.entries(comboUsersCache || {})
                .map(([key, user]) => ({ key, user: user || {}, ...computeComboRow(user || {}, combo, mode) }))
                .filter(r => r.perSubject.some(v => v !== null))
                .sort((a, b) => {
                    if (a.complete !== b.complete) return a.complete ? -1 : 1;
                    return (b.total !== null ? b.total : b.partial) - (a.total !== null ? a.total : a.partial);
                });
            if (!rows.length) {
                ranking.innerHTML = '<div class="text-center text-gray-500 font-semibold py-8">Chưa có học viên nào có điểm tổ hợp ' + combo.code + '. Làm một đề THPT để mở bảng xếp hạng nhé!</div>';
                return;
            }
            ranking.innerHTML = `
                <div class="vlcm-feature-label">Bảng xếp hạng lớp · ${combo.code} (${mode === 'latest' ? 'điểm lần gần nhất' : 'điểm cao nhất'})</div>
                <div class="vlcm-combo-table-wrap">
                    <table class="vlcm-combo-table">
                        <thead><tr>
                            <th>Hạng</th><th>Số báo danh</th><th style="text-align:left">Họ tên</th>
                            ${combo.subjects.map(s => `<th>${COMBO_SUBJECT_LABELS[s]}</th>`).join('')}
                            <th>Tổng / 30</th>
                        </tr></thead>
                        <tbody>
                            ${rows.map((r, i) => `
                                <tr class="${r.key === myKey ? 'me' : ''}">
                                    <td>${i + 1}</td>
                                    <td><span class="vlcm-sbd-badge">${vlcmEsc(r.user.sbd || '—')}</span></td>
                                    <td class="name">${vlcmEsc(r.user.name || 'Học viên VLCM')}${r.key === myKey ? ' (bạn)' : ''}</td>
                                    ${r.perSubject.map(v => `<td>${v === null ? '<span class="text-gray-400">Chưa có điểm</span>' : v.toFixed(2)}</td>`).join('')}
                                    <td class="font-black text-navy">${r.total === null ? '—' : r.total.toFixed(2)}</td>
                                </tr>`).join('')}
                        </tbody>
                    </table>
                </div>
                <p class="text-xs text-gray-500 font-semibold mt-3">Học viên chưa đủ 3 môn được xếp sau và chưa có điểm tổng. Điểm tự cập nhật mỗi khi nộp bài đề THPT.</p>`;
        }
