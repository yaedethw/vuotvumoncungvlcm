        // --- GHÉP ĐỀ TRƯỜNG/SỞ + SỐ BÁO DANH + TRA CỨU ĐIỂM TỔ HỢP ---
        const MIXED_SUBJECTS = {
            math: { label: 'Toán học', short: 'Toán', time: 90, structure: { multiple_choice: 12, true_false: 4, fill_blank: 6 } },
            chemistry: { label: 'Hóa học', short: 'Hóa', time: 50, structure: { multiple_choice: 18, true_false: 4, fill_blank: 6 } },
            physics: { label: 'Vật lí', short: 'Vật lí', time: 50, structure: { multiple_choice: 18, true_false: 4, fill_blank: 6 } },
            biology: { label: 'Sinh học', short: 'Sinh', time: 50, structure: { multiple_choice: 18, true_false: 4, fill_blank: 6 } }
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
        let mixedSelectedCombo = 'A00';
        let comboExamSession = null;
        let mixedExamDefs = [];
        let comboUsersCache = null;
        const COMBO_RESULT_DELAY_MS = 15 * 60 * 1000;
        let comboLookupTimer = null;
        let comboLookupUser = null;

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
        async function syncPublicScore() {
            if (!currentUser || !currentSessionEmail) return;
            try {
                await fetch(`${FIREBASE_DB_URL}/publicScores/${vlcmSafeKey(currentSessionEmail)}.json`, {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        name: currentUser.name || '',
                        sbd: currentUser.sbd || '',
                        comboExams: Array.isArray(currentUser.comboExams) ? currentUser.comboExams : [],
                        updatedAt: Date.now()
                    })
                });
            } catch (e) { /* mất mạng: lần đăng nhập/nộp bài sau đồng bộ lại */ }
        }
        async function fetchRankingUsers() {
            try {
                const res = await fetch(`${FIREBASE_DB_URL}/publicScores.json`);
                if (res.ok) {
                    const data = await res.json();
                    if (data && Object.keys(data).length) return data;
                }
            } catch (e) {}
            // Giai đoạn chuyển đổi: nhánh publicScores còn trống thì đọc
            // /users như trước; sau khi khóa luật Firebase, nhánh này tự
            // đầy dần mỗi lần học sinh đăng nhập hoặc nộp bài tổ hợp.
            return fetchAllUsers();
        }
        async function fetchAllUsers() {
            // ETag: danh sách học sinh không đổi thì không tải lại toàn bộ
            // hồ sơ (nhánh nặng nhất của Database) mỗi lần tra cứu/cấp SBD.
            const { data } = await vlcmFetchJsonCached(`${FIREBASE_DB_URL}/users.json`);
            return data || {};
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
                    users[currentSessionEmail] = vlcmMergeLocalSecrets(users[currentSessionEmail], currentUser);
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


        // --- CHỜ CHẤM ĐIỂM 15 PHÚT CHO BÀI THI GHÉP 3 MÔN ---
        function comboRecordAvailableAt(record) {
            if (!record) return 0;
            const availableAt = Number(record.availableAt);
            if (availableAt > 0) return availableAt;
            const finishedAt = Number(record.finishedAt);
            if (finishedAt > 0) return finishedAt + COMBO_RESULT_DELAY_MS;
            return 0; // Bài cũ không có availableAt: coi như đã có điểm
        }
        function isComboRecordAvailable(record, now) {
            const availableAt = comboRecordAvailableAt(record);
            return !availableAt || (now || Date.now()) >= availableAt;
        }
        function formatComboClock(ts) {
            return new Date(ts).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
        }
        function formatComboCountdown(ms) {
            const totalSeconds = Math.max(0, Math.ceil(ms / 1000));
            const minutes = Math.floor(totalSeconds / 60);
            const seconds = totalSeconds % 60;
            return minutes + ' phút ' + String(seconds).padStart(2, '0') + ' giây';
        }
        function isComboPartExamId(examId) {
            return /^combo_[a-z0-9]+_/i.test(String(examId || ''));
        }
        // Điểm từng môn của bài thi ghép chỉ được tính khi lần thi đó đã đủ
        // 15 phút; điểm đề lẻ giữ nguyên.
        function filterAvailableScores(user, scores, now) {
            const at = now || Date.now();
            const availableExamIds = new Set();
            (Array.isArray(user && user.comboExams) ? user.comboExams : []).forEach(record => {
                if (record && isComboRecordAvailable(record, at) && Array.isArray(record.perSubject)) {
                    record.perSubject.forEach(x => { if (x && x.examId) availableExamIds.add(x.examId); });
                }
            });
            return (scores || []).filter(score => {
                if (!score || !isComboPartExamId(score.examId)) return true;
                return availableExamIds.has(score.examId);
            });
        }
        function isPendingComboHistoryEntry(hist, user, now) {
            if (!hist || !isComboPartExamId(hist.examId)) return false;
            const at = now || Date.now();
            const records = Array.isArray(user && user.comboExams) ? user.comboExams : [];
            const record = records.find(r => r && Array.isArray(r.perSubject) && r.perSubject.some(x => x && x.examId === hist.examId));
            if (record) return !isComboRecordAvailable(record, at);
            return true; // Đang thi dở 3 môn, chưa nộp xong môn cuối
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
            return examsMeta.filter(e => e.type === 'THPT' && e.subject === subject && !e.isMixed && !e.hideFromList);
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
                img: 'fa-shuffle', isVip: false, isMixed: true, hideFromList: !!def.hideFromList, comboCode: def.comboCode || null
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
            // Đề ghép dựng lại từ câu của đề nguồn: tải các đề nguồn trước.
            if (typeof ensureAllExamQuestions === 'function' && mixedExamDefs.length) {
                const sourceIds = [...new Set(mixedExamDefs.flatMap(d => d.sourceExamIds || []))];
                await ensureAllExamQuestions(sourceIds);
            }
            mixedExamDefs.forEach(materializeMixedExam);
            saveMixedDefsLocally();
        }
        // --- GHÉP ĐỀ 3 MÔN THEO TỔ HỢP ---
        function comboSubjectAvailable(subject) {
            if (!MIXED_SUBJECTS[subject]) return false;
            const sources = mixedSourceExams(subject).map(e => e.id);
            try { buildMixedQuestionRefs(subject, sources, () => 0.5); return true; }
            catch (e) { return false; }
        }
        function comboAvailability(combo) {
            const missing = combo.subjects.filter(subject => !comboSubjectAvailable(subject));
            return { available: missing.length === 0, missing };
        }
        async function openMixedExamModal() {
            if (!currentUser || !currentSessionEmail) { showToast('Bạn đăng nhập trước rồi ghép đề nhé.'); return; }
            document.getElementById('modal-mixed-exam').classList.remove('hidden');
            renderMixedModal();
            // Ghép đề cần câu hỏi của các đề nguồn: tải đủ rồi vẽ lại số câu.
            if (typeof ensureAllExamQuestions === 'function') {
                await ensureAllExamQuestions();
                renderMixedModal();
            }
        }
        function closeMixedExamModal() { document.getElementById('modal-mixed-exam').classList.add('hidden'); }
        function setMixedCombo(code) {
            if (!COMBO_DEFINITIONS.some(c => c.code === code)) return;
            mixedSelectedCombo = code;
            renderMixedModal();
        }
        function renderMixedModal() {
            const combo = COMBO_DEFINITIONS.find(c => c.code === mixedSelectedCombo) || COMBO_DEFINITIONS[0];
            const row = document.getElementById('mixed-combo-row');
            if (row) {
                row.innerHTML = COMBO_DEFINITIONS.map(c => {
                    const av = comboAvailability(c);
                    return `<button type="button" ${av.available ? '' : 'disabled'} onclick="setMixedCombo('${c.code}')" title="${av.available ? '' : 'Chưa đủ đề môn ' + av.missing.map(m => COMBO_SUBJECT_LABELS[m]).join(', ')}" class="vlcm-subject-chip ${mixedSelectedCombo === c.code ? 'active' : ''} ${av.available ? '' : 'vlcm-chip-disabled'}">${c.code} · ${c.subjects.map(x => COMBO_SUBJECT_LABELS[x]).join(' + ')}${av.available ? '' : ' (chưa đủ đề)'}</button>`;
                }).join('');
            }
            const list = document.getElementById('mixed-source-list');
            if (list) {
                list.innerHTML = combo.subjects.map(subject => {
                    if (!MIXED_SUBJECTS[subject]) return `<div class="vlcm-feature-note">Môn ${COMBO_SUBJECT_LABELS[subject]} chưa có đề trường/sở trên web nên chưa ghép được tổ hợp ${combo.code}.</div>`;
                    const sources = mixedSourceExams(subject);
                    const st = MIXED_SUBJECTS[subject].structure;
                    return `<div class="vlcm-feature-label" style="margin-top:.8rem">${MIXED_SUBJECTS[subject].label} · ${st.multiple_choice} trắc nghiệm + ${st.true_false} đúng/sai + ${st.fill_blank} trả lời ngắn · ${MIXED_SUBJECTS[subject].time} phút</div>` +
                        (sources.length ? sources.map(e => `
                        <label class="vlcm-source-item">
                            <input type="checkbox" class="mixed-source-check" data-subject="${subject}" value="${vlcmEsc(e.id)}" checked>
                            <span class="flex-1">${vlcmEsc(e.title)}</span>
                            <span class="text-xs text-gray-400 font-bold">${(allExamsData[e.id] || []).length} câu</span>
                        </label>`).join('') : '<div class="text-sm text-gray-500 font-semibold py-2">Chưa có đề nguồn cho môn này.</div>');
                }).join('');
            }
            const av = comboAvailability(combo);
            const note = document.getElementById('mixed-structure-note');
            if (note) note.textContent = av.available
                ? `Bài thi ghép ${combo.code} gồm 3 môn làm tuần tự: ${combo.subjects.map(x => COMBO_SUBJECT_LABELS[x]).join(' → ')}. Nộp xong một môn mới chuyển sang môn tiếp theo, không quay lại môn đã nộp. Mỗi lần ghép ra một bài thi khác nhau.`
                : `Tổ hợp ${combo.code} chưa đủ đề môn ${av.missing.map(m => COMBO_SUBJECT_LABELS[m]).join(', ')} nên chưa ghép được. Hiện ghép được tổ hợp ${COMBO_DEFINITIONS.filter(c => comboAvailability(c).available).map(c => c.code).join(', ') || 'chưa có tổ hợp nào'}.`;
            const btn = document.getElementById('btn-create-mixed');
            if (btn) btn.disabled = !av.available;
            const mine = document.getElementById('mixed-my-list');
            if (mine) {
                const myDefs = mixedExamDefs.filter(d => !d.hideFromList);
                mine.innerHTML = myDefs.length ? `
                    <div class="vlcm-my-mixed">
                        <div class="vlcm-feature-label">Đề ghép 1 môn đã tạo trước đây (${myDefs.length})</div>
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
            const def = mixedExamDefs.find(d => d.id === examId);
            closeMixedExamModal();
            if (def) filterTHPT(def.subject);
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
            showToast('Đã xóa đề ghép.');
        }
        function buildComboExamRecord(session, results, sbd) {
            const perSubject = session.subjects.map((subject, i) => ({
                subject,
                score: Math.round((parseFloat(results[i] && results[i].score) || 0) * 100) / 100,
                correct: (results[i] && results[i].correct) || 0,
                total: (results[i] && results[i].total) || 0,
                examId: session.examIds[i]
            }));
            const finishedAt = Date.now();
            return {
                id: session.id,
                code: session.code,
                subjects: [...session.subjects],
                perSubject,
                scores: Object.fromEntries(perSubject.map(x => [x.subject, x.score])),
                total: Math.round(perSubject.reduce((a, x) => a + x.score, 0) * 100) / 100,
                sbd: sbd || null,
                at: finishedAt,
                finishedAt,
                availableAt: finishedAt + COMBO_RESULT_DELAY_MS,
                date: new Date().toLocaleDateString('vi-VN') + ' ' + new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
            };
        }
        async function createMixedExam() {
            if (!currentUser || !currentSessionEmail) { showToast('Bạn đăng nhập trước rồi ghép đề nhé.'); return; }
            if (typeof ensureAllExamQuestions === 'function') await ensureAllExamQuestions();
            const combo = COMBO_DEFINITIONS.find(c => c.code === mixedSelectedCombo) || COMBO_DEFINITIONS[0];
            const av = comboAvailability(combo);
            if (!av.available) { showToast(`Tổ hợp ${combo.code} chưa đủ đề môn ${av.missing.map(m => COMBO_SUBJECT_LABELS[m]).join(', ')}.`); return; }
            const btn = document.getElementById('btn-create-mixed');
            if (btn) btn.disabled = true;
            try {
                const sessionId = 'combo_' + combo.code.toLowerCase() + '_' + Date.now().toString(36) + Math.floor(Math.random() * 46656).toString(36);
                const defs = combo.subjects.map(subject => {
                    const sourceIds = [...document.querySelectorAll(`.mixed-source-check[data-subject="${subject}"]:checked`)].map(el => el.value);
                    if (!sourceIds.length) throw new Error(`Bạn tick chọn ít nhất một đề nguồn môn ${COMBO_SUBJECT_LABELS[subject]} nhé.`);
                    return {
                        id: `${sessionId}_${subject}`,
                        subject,
                        title: `Thi ghép ${combo.code} · ${MIXED_SUBJECTS[subject].label}`,
                        sourceExamIds: sourceIds,
                        questionRefs: buildMixedQuestionRefs(subject, sourceIds),
                        createdAt: Date.now(),
                        comboCode: combo.code,
                        comboSessionId: sessionId,
                        hideFromList: true
                    };
                });
                defs.forEach(def => { if (!materializeMixedExam(def)) throw new Error('Không ghép được đề, bạn thử lại nhé.'); });
                mixedExamDefs.push(...defs);
                saveMixedDefsLocally();
                saveMixedDefsToFirebase();
                comboExamSession = {
                    id: sessionId, code: combo.code, subjects: [...combo.subjects],
                    examIds: defs.map(d => d.id), index: 0, results: [], awaitingNext: false, finished: false
                };
                closeMixedExamModal();
                showComboTransition(true);
            } catch (e) {
                showToast(e.message || 'Không ghép được đề, bạn thử lại nhé.');
            } finally {
                if (btn) btn.disabled = false;
            }
        }
        function comboExamAwaitingNext() {
            return !!(comboExamSession && comboExamSession.awaitingNext && !comboExamSession.finished);
        }
        function showComboTransition(isStart) {
            const session = comboExamSession;
            if (!session) return;
            const subject = session.subjects[session.index];
            const meta = MIXED_SUBJECTS[subject];
            const title = document.getElementById('combo-transition-title');
            const desc = document.getElementById('combo-transition-desc');
            const progress = document.getElementById('combo-transition-progress');
            const btn = document.getElementById('btn-combo-next');
            if (title) title.textContent = isStart ? `Bài thi ghép ${session.code} · 3 môn` : `Đã nộp môn ${COMBO_SUBJECT_LABELS[session.subjects[session.index - 1]]}`;
            if (desc) desc.innerHTML = `Môn <b>${session.index + 1}/3: ${meta.label}</b> · ${(allExamsData[session.examIds[session.index]] || []).length} câu · ${meta.time} phút.<br>Thứ tự thi: ${session.subjects.map((x, i) => i < session.index ? `<s>${COMBO_SUBJECT_LABELS[x]}</s>` : COMBO_SUBJECT_LABELS[x]).join(' → ')}. Nộp môn này rồi không quay lại được.`;
            if (progress) progress.innerHTML = session.subjects.map((x, i) =>
                `<span class="vlcm-combo-step ${i < session.index ? 'done' : i === session.index ? 'current' : ''}">${i < session.index ? '<i class="fa-solid fa-check"></i>' : i + 1} ${COMBO_SUBJECT_LABELS[x]}</span>`).join('');
            if (btn) btn.innerHTML = `<i class="fa-solid fa-play"></i> Bắt đầu môn ${meta.label}`;
            document.getElementById('modal-combo-transition').classList.remove('hidden');
        }
        function startComboPart() {
            const session = comboExamSession;
            if (!session || session.finished) return;
            document.getElementById('modal-combo-transition').classList.add('hidden');
            session.awaitingNext = false;
            const subject = session.subjects[session.index];
            currentExamId = session.examIds[session.index];
            currentExamTime = MIXED_SUBJECTS[subject].time;
            totalExamTime = currentExamTime * 60;
            currentExamType = 'THPT';
            userAnswers = {};
            markedQuestions = new Set();
            startActualExam();
        }
        async function saveComboExamRecord(record) {
            if (!currentUser) return;
            if (!Array.isArray(currentUser.comboExams)) currentUser.comboExams = [];
            currentUser.comboExams = [record, ...currentUser.comboExams.filter(r => r && r.id !== record.id)].slice(0, 100);
            try {
                const users = JSON.parse(localStorage.getItem('yaecute_users') || '{}');
                if (currentSessionEmail) {
                    users[currentSessionEmail] = vlcmMergeLocalSecrets(users[currentSessionEmail], currentUser);
                    localStorage.setItem('yaecute_users', JSON.stringify(users));
                }
                localStorage.setItem('vlcm_combo_exams_' + vlcmSafeKey(currentSessionEmail || 'guest'), JSON.stringify(currentUser.comboExams));
            } catch (e) {}
            comboUsersCache = null;
            if (!currentSessionEmail) return;
            try {
                await fetch(`${FIREBASE_DB_URL}/users/${vlcmSafeKey(currentSessionEmail)}.json`, {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ comboExams: currentUser.comboExams, scores: currentUser.scores || [], sbd: currentUser.sbd || null })
                });
            } catch (e) { /* Mất mạng: kết quả vẫn lưu trên máy */ }
            syncPublicScore();
        }
        function showComboResult(record) {
            const body = document.getElementById('combo-result-body');
            const availableAt = comboRecordAvailableAt(record);
            if (body) {
                body.innerHTML = `
                    <div class="text-center mb-4">
                        <div class="vlcm-feature-label" style="margin-bottom:.3rem">Đã nộp bài thi ghép ${vlcmEsc(record.code)} ${record.sbd ? `<span class="vlcm-sbd-badge">${vlcmEsc(record.sbd)}</span>` : ''}</div>
                        <div class="font-bold text-gray-700">${vlcmEsc(currentUser ? currentUser.name : '')}</div>
                    </div>
                    <div class="vlcm-feature-note" style="text-align:center">
                        <i class="fa-solid fa-hourglass-half" style="font-size:1.6rem;display:block;margin-bottom:.5rem"></i>
                        Bạn đã nộp bài thi 3 môn tổ hợp <b>${vlcmEsc(record.code)}</b>.<br>
                        Vui lòng truy cập mục <b>Tra cứu điểm tổ hợp</b> sau <b>15 phút</b> để hệ thống chấm điểm${record.sbd ? `, điền số báo danh <b>${vlcmEsc(record.sbd)}</b>` : ''}.<br>
                        Điểm sẽ có từ lúc <b>${vlcmEsc(formatComboClock(availableAt))}</b>.
                    </div>`;
            }
            document.getElementById('modal-combo-result').classList.remove('hidden');
        }
        function closeComboResult() {
            document.getElementById('modal-combo-result').classList.add('hidden');
            document.getElementById('app-container').classList.remove('hidden');
            if (typeof switchView === 'function') switchView('exam-school-list');
        }
        // Được js/exam.js gọi ngay sau khi nộp một môn. Trả true nếu đã xử lý
        // chuyển môn/kết quả tổ hợp để exam.js không hiện bảng kết quả 1 môn.
        function handleComboPartSubmitted(result) {
            const session = comboExamSession;
            if (!session || session.finished) return false;
            if (session.awaitingNext) { showComboTransition(false); return true; }
            if (currentExamId !== session.examIds[session.index]) return false;
            session.results[session.index] = {
                subject: session.subjects[session.index],
                score: parseFloat(result.score) || 0,
                correct: result.correct,
                total: result.total
            };
            document.getElementById('view-active-exam').classList.add('hidden');
            if (session.index < session.subjects.length - 1) {
                session.index++;
                session.awaitingNext = true;
                showComboTransition(false);
                return true;
            }
            session.finished = true;
            const record = buildComboExamRecord(session, session.results, currentUser ? currentUser.sbd : null);
            saveComboExamRecord(record);
            setExamMode(false);
            exitExamFullscreen();
            showComboResult(record);
            comboExamSession = null;
            return true;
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
            const scores = filterAvailableScores(user, mergeScoreSummaries(user && user.scores, scoreSummaryFromHistory(user && user.examHistory)));
            const perSubject = combo.subjects.map(subject => computeSubjectScore(scores, subject, mode));
            const complete = perSubject.every(v => v !== null);
            const total = complete ? Math.round(perSubject.reduce((a, b) => a + b, 0) * 100) / 100 : null;
            const partial = Math.round(perSubject.reduce((a, b) => a + (b || 0), 0) * 100) / 100;
            return { perSubject, complete, total, partial };
        }
        function normalizeSbdInput(value) {
            return String(value || '').replace(/\s+/g, '').toUpperCase();
        }
        function findUserBySbd(usersObj, input) {
            const target = normalizeSbdInput(input);
            if (!target) return null;
            const entry = Object.entries(usersObj || {}).find(([, u]) => u && normalizeSbdInput(u.sbd) === target);
            return entry ? { key: entry[0], user: entry[1] } : null;
        }
        function openComboModal() {
            if (!currentUser || !currentSessionEmail) { showToast('Bạn đăng nhập trước rồi tra cứu điểm nhé.'); return; }
            const select = document.getElementById('combo-select');
            if (select && !select.options.length) {
                select.innerHTML = COMBO_DEFINITIONS.map(c =>
                    `<option value="${c.code}">${c.code} · ${c.subjects.map(s => COMBO_SUBJECT_LABELS[s]).join(' + ')}</option>`
                ).join('');
            }
            stopComboLookupTimer(); comboLookupUser = null;
            const input = document.getElementById('combo-sbd-input');
            if (input) input.value = '';
            const result = document.getElementById('combo-lookup-result');
            if (result) result.innerHTML = '<div class="vlcm-feature-note" style="margin-top:0">Điền số báo danh của học viên rồi bấm <b>Tra cứu</b> để xem điểm 3 môn và tổng tổ hợp.</div>';
            document.getElementById('modal-combo').classList.remove('hidden');
            loadComboData(false);
            if (input) setTimeout(() => input.focus(), 50);
        }
        function stopComboLookupTimer() {
            if (comboLookupTimer) { clearInterval(comboLookupTimer); comboLookupTimer = null; }
        }
        function startComboLookupTimer() {
            stopComboLookupTimer();
            const tick = () => {
                const els = document.querySelectorAll('.combo-pending-countdown');
                if (!els.length) { stopComboLookupTimer(); return; }
                let ready = false;
                els.forEach(el => {
                    const remaining = Number(el.getAttribute('data-available-at')) - Date.now();
                    if (remaining <= 0) ready = true;
                    else el.textContent = 'Còn ' + formatComboCountdown(remaining) + ' nữa.';
                });
                if (ready) {
                    stopComboLookupTimer();
                    if (comboLookupUser) renderSbdLookupResult(comboLookupUser);
                    renderComboRanking();
                }
            };
            comboLookupTimer = setInterval(tick, 1000);
            tick();
        }
        function closeComboModal() { stopComboLookupTimer(); comboLookupUser = null; document.getElementById('modal-combo').classList.add('hidden'); }
        async function loadComboData(force) {
            const ranking = document.getElementById('combo-ranking');
            if (ranking) ranking.innerHTML = '<div class="text-center text-gray-500 font-semibold py-8"><i class="fa-solid fa-circle-notch fa-spin mr-2"></i>Đang tải điểm của lớp...</div>';
            if (force || !comboUsersCache) {
                try { comboUsersCache = await fetchRankingUsers(); }
                catch (e) { comboUsersCache = {}; }
            }
            renderComboRanking();
        }
        async function searchComboBySbd() {
            const input = document.getElementById('combo-sbd-input');
            const result = document.getElementById('combo-lookup-result');
            const sbd = normalizeSbdInput(input ? input.value : '');
            if (!result) return;
            if (!sbd) {
                result.innerHTML = '<div class="vlcm-feature-note" style="margin-top:0">Bạn chưa điền số báo danh. Ví dụ: <b>VLCM0001</b>.</div>';
                if (input) input.focus();
                return;
            }
            result.innerHTML = '<div class="text-center text-gray-500 font-semibold py-6"><i class="fa-solid fa-circle-notch fa-spin mr-2"></i>Đang tra cứu ' + vlcmEsc(sbd) + '...</div>';
            try { comboUsersCache = await fetchRankingUsers(); } catch (e) { /* dùng cache cũ nếu mất mạng */ }
            const found = findUserBySbd(comboUsersCache || {}, sbd);
            if (!found) {
                result.innerHTML = `<div class="vlcm-feature-note" style="margin-top:0">Không tìm thấy học viên có số báo danh <b>${vlcmEsc(sbd)}</b>. Bạn kiểm tra lại số báo danh rồi tra cứu nhé.</div>`;
                renderComboRanking();
                return;
            }
            renderSbdLookupResult(found.user);
            renderComboRanking();
        }
        function renderSbdLookupResult(user) {
            const result = document.getElementById('combo-lookup-result');
            if (!result) return;
            comboLookupUser = user;
            const now = Date.now();
            const records = (Array.isArray(user.comboExams) ? user.comboExams : [])
                .filter(r => r && r.code && Array.isArray(r.perSubject))
                .sort((a, b) => (b.finishedAt || b.at || 0) - (a.finishedAt || a.at || 0));
            const availableRecords = records.filter(r => isComboRecordAvailable(r, now));
            const best = availableRecords.length ? availableRecords.reduce((a, b) => (parseFloat(b.total) > parseFloat(a.total) ? b : a)) : null;
            const singleRows = COMBO_DEFINITIONS
                .map(combo => ({ combo, ...computeComboRow(user, combo, 'best') }))
                .filter(r => r.complete);
            result.innerHTML = `
                <div class="vlcm-feature-label">Kết quả tra cứu <span class="vlcm-sbd-badge">${vlcmEsc(user.sbd || '')}</span></div>
                <div class="text-lg font-black text-navy mb-1">${vlcmEsc(user.name || 'Học viên VLCM')}</div>
                ${best ? `<div class="text-sm font-bold text-gray-600 mb-3">Điểm tổ hợp cao nhất: <span class="text-blue-700">${vlcmEsc(best.code)} · ${parseFloat(best.total).toFixed(2)} / 30</span></div>` : ''}
                ${records.length ? records.map(r => {
                    const availableAt = comboRecordAvailableAt(r);
                    if (!isComboRecordAvailable(r, now)) {
                        return `
                    <div class="vlcm-lookup-record">
                        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                            <span class="font-black text-navy">Thi ghép ${vlcmEsc(r.code)}</span>
                            <span class="text-xs font-bold text-gray-500">${vlcmEsc(r.date || '')}</span>
                        </div>
                        <div class="vlcm-feature-note" style="margin:0;text-align:center">
                            <i class="fa-solid fa-hourglass-half mr-1"></i>
                            Đang chấm điểm, vui lòng tra cứu lại sau <b>${vlcmEsc(formatComboClock(availableAt))}</b>.<br>
                            <span class="combo-pending-countdown" data-available-at="${availableAt}">Còn ${vlcmEsc(formatComboCountdown(availableAt - now))} nữa.</span>
                        </div>
                    </div>`;
                    }
                    return `
                    <div class="vlcm-lookup-record">
                        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                            <span class="font-black text-navy">Thi ghép ${vlcmEsc(r.code)}</span>
                            <span class="text-xs font-bold text-gray-500">${vlcmEsc(r.date || '')}</span>
                        </div>
                        <div class="vlcm-combo-summary" style="margin-bottom:0">
                            ${r.perSubject.map(x => `
                                <div class="vlcm-combo-cell">
                                    <div class="lbl">${COMBO_SUBJECT_LABELS[x.subject] || vlcmEsc(x.subject)}</div>
                                    <div class="val">${parseFloat(x.score).toFixed(2)}</div>
                                    <div class="text-[11px] font-semibold text-gray-500">thang 10</div>
                                </div>`).join('')}
                            <div class="vlcm-combo-cell total">
                                <div class="lbl">Tổng ${vlcmEsc(r.code)}</div>
                                <div class="val">${parseFloat(r.total).toFixed(2)}</div>
                                <div class="text-[11px] font-semibold text-blue-200">thang 30</div>
                            </div>
                        </div>
                    </div>`;
                }).join('')
                : '<div class="vlcm-feature-note">Học viên này chưa làm bài thi ghép 3 môn nào.</div>'}
                ${singleRows.length ? `
                    <div class="vlcm-feature-label" style="margin-top:1rem">Điểm tổ hợp từ các đề lẻ đã làm (điểm môn cao nhất)</div>
                    ${singleRows.map(r => `<div class="vlcm-my-mixed-row"><span class="flex-1 font-bold text-sm text-gray-800">${r.combo.code} · ${r.combo.subjects.map((x, i) => COMBO_SUBJECT_LABELS[x] + ' ' + r.perSubject[i].toFixed(2)).join(' + ')}</span><span class="font-black text-navy">${r.total.toFixed(2)} / 30</span></div>`).join('')}` : ''}`;
            if (records.some(r => !isComboRecordAvailable(r, now))) startComboLookupTimer();
            else stopComboLookupTimer();
        }
        function renderComboRanking() {
            const select = document.getElementById('combo-select');
            const modeEl = document.getElementById('combo-mode');
            const combo = COMBO_DEFINITIONS.find(c => c.code === (select && select.value)) || COMBO_DEFINITIONS[0];
            const mode = modeEl ? modeEl.value : 'best';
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
                ranking.innerHTML = '<div class="text-center text-gray-500 font-semibold py-8">Chưa có học viên nào có điểm tổ hợp ' + combo.code + '. Ghép một bài thi 3 môn để mở bảng xếp hạng nhé!</div>';
                return;
            }
            ranking.innerHTML = `
                <div class="vlcm-feature-label">Bảng xếp hạng lớp · ${combo.code} (${mode === 'latest' ? 'điểm lần gần nhất' : 'điểm cao nhất'})</div>
                <div class="vlcm-combo-table-wrap">
                    <table class="vlcm-combo-table">
                        <thead><tr>
                            <th>Hạng</th><th>Số báo danh</th><th style="text-align:left">Họ tên</th>
                            ${combo.subjects.map(s => `<th>${COMBO_SUBJECT_LABELS[s]} / 10</th>`).join('')}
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
                <p class="text-xs text-gray-500 font-semibold mt-3">Học viên chưa đủ 3 môn được xếp sau và chưa có điểm tổng. Điểm thi ghép 3 môn hiện sau 15 phút chấm điểm; điểm đề lẻ cập nhật ngay khi nộp bài.</p>`;
        }

        // --- GHÉP ĐỀ TSA: bốc NGUYÊN ĐỀ mỗi phần (khác THPT bốc câu lẻ) ---
        const TSA_COMBO_PARTS = [
            { key: 'math', label: 'Tư duy Toán học', time: 60, max: 40 },
            { key: 'reading', label: 'Tư duy Đọc hiểu', time: 30, max: 20 },
            { key: 'science', label: 'Tư duy Khoa học', time: 60, max: 40 }
        ];
        let tsaComboMode = 'random';
        let tsaComboPicks = { math: null, reading: null, science: null };
        let tsaComboSession = null;
        let tsaComboReview = null;

        function tsaComboExams(category) {
            return examsMeta.filter(e => e.type === 'TSA' && e.category === category && !e.hideFromList);
        }
        function tsaComboRandomPick(category, rng) {
            const list = tsaComboExams(category);
            if (!list.length) return null;
            const r = typeof rng === 'function' ? rng() : Math.random();
            return list[Math.min(list.length - 1, Math.floor(r * list.length))].id;
        }
        function tsaComboRollAll(rng) {
            TSA_COMBO_PARTS.forEach(p => { tsaComboPicks[p.key] = tsaComboRandomPick(p.key, rng); });
            return { ...tsaComboPicks };
        }
        function tsaComboExamTitle(id) {
            const m = examsMeta.find(e => e.id === id);
            return m ? m.title : '—';
        }
        function openTsaComboModal() {
            if (!currentUser || !currentSessionEmail) { showToast('Bạn đăng nhập trước rồi ghép đề TSA nhé.'); return; }
            if (typeof isVipUnlocked === 'function' && !isVipUnlocked('practice-tsa')) {
                if (typeof openShopModal === 'function') openShopModal('practice-tsa', null, null);
                return;
            }
            if (!tsaComboPicks.math) tsaComboRollAll();
            renderTsaComboModal();
            const page = document.getElementById('modal-tsa-combo');
            page.classList.remove('hidden');
            page.scrollTop = 0;
        }
        function closeTsaComboModal() { document.getElementById('modal-tsa-combo').classList.add('hidden'); }
        function setTsaComboMode(mode) {
            tsaComboMode = mode === 'choose' ? 'choose' : 'random';
            if (tsaComboMode === 'random') tsaComboRollAll();
            renderTsaComboModal();
        }
        function rerollTsaCombo() { tsaComboRollAll(); renderTsaComboModal(); }
        function setTsaComboPick(category, examId) {
            tsaComboPicks[category] = examId;
            // Tự chọn: cập nhật ngay mã/số câu trên thẻ mà không vẽ lại
            // toàn bộ (tránh mất vị trí cuộn/focus của ô chọn).
            const card = document.querySelector(`[data-tsa-combo-card="${category}"]`);
            const meta = examsMeta.find(e => e.id === examId);
            if (!card || !meta) return;
            const code = card.querySelector('.tsa-combo-card-code');
            const detail = card.querySelector('.tsa-combo-card-meta');
            if (code) code.textContent = String(meta.title || '').split(' - ')[0].trim() || meta.id;
            if (detail) detail.textContent = `${meta.questionsCount || 0} câu · ${meta.time || ''} phút`;
        }
        function tsaComboCardHTML(p, i, extraHTML) {
            const meta = examsMeta.find(e => e.id === tsaComboPicks[p.key]) || {};
            const code = String(meta.title || '').split(' - ')[0].trim() || '—';
            const count = meta.questionsCount || p.max;
            const shade = { math: '#312e81', reading: '#818cf8', science: '#4f46e5' }[p.key];
            const icons = {
                math: '<path d="M20 10 V110 H140" fill="none"/><path d="M35 25 Q80 150 130 35" fill="none"/>',
                reading: '<path d="M80 30 C60 15 35 15 18 22 V112 C35 105 60 105 80 120 C100 105 125 105 142 112 V22 C125 15 100 15 80 30 Z" fill="none"/><path d="M80 30 V120" fill="none"/><path d="M34 48 H64 M34 68 H64 M96 48 H126 M96 68 H126" fill="none"/>',
                science: '<circle cx="80" cy="70" r="7" fill="currentColor" stroke="none"/><ellipse cx="80" cy="70" rx="62" ry="24" fill="none"/><ellipse cx="80" cy="70" rx="62" ry="24" transform="rotate(60 80 70)" fill="none"/><ellipse cx="80" cy="70" rx="62" ry="24" transform="rotate(120 80 70)" fill="none"/>'
            };
            return `
              <div class="tsa-combo-card-wrap">
                <article class="tsa-combo-card" data-tsa-combo-card="${p.key}">
                    <svg class="tsa-combo-card-icon" viewBox="0 0 160 140" style="color:${shade}" aria-hidden="true" stroke="currentColor" stroke-width="4" stroke-linecap="round">${icons[p.key]}</svg>
                    <span class="tsa-combo-card-pill" style="background:${shade}">PHẦN ${i + 1}/3</span>
                    <h3>${p.label}</h3>
                    <div class="tsa-combo-card-code" style="color:${shade}">${vlcmEsc(code)}</div>
                    <div class="tsa-combo-card-meta">${count} câu · ${p.time} phút</div>
                    ${extraHTML || ''}
                </article>
              </div>`;
        }
        function renderTsaComboModal() {
            const tabs = document.getElementById('tsa-combo-mode-row');
            if (tabs) tabs.innerHTML = [
                { key: 'random', label: 'Bốc ngẫu nhiên' },
                { key: 'choose', label: 'Tự chọn đề' }
            ].map(m => `<button type="button" onclick="setTsaComboMode('${m.key}')" class="tsa-combo-mode-btn ${tsaComboMode === m.key ? 'active' : ''}">${m.label}</button>`).join('');
            const body = document.getElementById('tsa-combo-body');
            if (!body) return;
            if (tsaComboMode === 'random') {
                body.innerHTML = `<div class="tsa-combo-cards">${TSA_COMBO_PARTS.map((p, i) => tsaComboCardHTML(p, i)).join('')}</div>`
                    + `<button type="button" onclick="rerollTsaCombo()" class="tsa-combo-reroll">Bốc lại 3 đề khác</button>`;
            } else {
                body.innerHTML = `<div class="tsa-combo-cards">${TSA_COMBO_PARTS.map((p, i) => tsaComboCardHTML(p, i, `
                        <label class="tsa-combo-select-label" for="tsa-combo-select-${p.key}">Chọn đề ${p.label}</label>
                        <select id="tsa-combo-select-${p.key}" class="vlcm-feature-select tsa-combo-select" onchange="setTsaComboPick('${p.key}', this.value)">
                            ${tsaComboExams(p.key).map(e => `<option value="${e.id}" ${tsaComboPicks[p.key] === e.id ? 'selected' : ''}>${vlcmEsc(e.title)} · ${e.questionsCount} câu</option>`).join('')}
                        </select>`)).join('')}</div>`;
                TSA_COMBO_PARTS.forEach(p => {
                    const sel = document.getElementById('tsa-combo-select-' + p.key);
                    if (sel) tsaComboPicks[p.key] = sel.value;
                });
            }
        }
        // --- Mở ghép đề TSA ở TAB TRÌNH DUYỆT MỚI ---
        // Phiên đăng nhập chỉ nằm trong bộ nhớ tab cũ, nên chuyển phiên
        // một lần qua localStorage: token ngẫu nhiên trong URL khớp bản
        // ghi, hạn 3 phút, tab mới đọc xong xóa ngay. Chỉ chứa hồ sơ đã
        // bỏ mật khẩu/bản băm (vlcmStripSecrets) như currentUser hiện tại.
        const TSA_COMBO_HANDOFF_KEY = 'vlcm_tsa_combo_handoff';
        function tsaComboHandoffUrl(token) {
            return location.pathname + '?ghepde=1&token=' + encodeURIComponent(token);
        }
        // Đề tổng hợp VLCMTH00N: bộ 3 đề cố định cùng số thứ tự, vào thẳng
        // luồng ghép đề (tab mới -> sảnh thi -> khởi động -> từng phần).
        function startVlcmthCombo(examId) {
            if (!currentUser || !currentSessionEmail) { showToast('Bạn đăng nhập trước rồi làm đề tổng hợp nhé.'); return; }
            const meta = examsMeta.find(e => e.id === examId);
            if (!meta || !Array.isArray(meta.comboExamIds) || meta.comboExamIds.length !== 3) {
                showToast('Chưa đủ đề để mở đề tổng hợp, bạn thử lại nhé.'); return;
            }
            TSA_COMBO_PARTS.forEach((part, i) => { tsaComboPicks[part.key] = meta.comboExamIds[i]; });
            startTsaCombo(meta.comboExamIds.slice(), 'fixed');
        }
        function startTsaCombo(fixedExamIds, fixedMode) {
            if (typeof isVipUnlocked === 'function' && !window.__vlcmMockExamPending && !isVipUnlocked('practice-tsa')) {
                closeTsaComboModal();
                if (typeof openShopModal === 'function') openShopModal('practice-tsa', null, null);
                return;
            }
            const examIds = Array.isArray(fixedExamIds) ? fixedExamIds.slice() : TSA_COMBO_PARTS.map(p => tsaComboPicks[p.key]);
            if (examIds.some(id => !id || !examsMeta.find(e => e.id === id))) {
                showToast('Chưa đủ đề để ghép TSA, bạn thử lại nhé.'); return;
            }
            const token = Date.now().toString(36) + Math.floor(Math.random() * 1e9).toString(36);
            // Lưu phiên bền trước: tab ghép đề tự khôi phục đăng nhập
            // kể cả khi handoff một lần này ghi hỏng/hết hạn.
            if (typeof vlcmSaveSession === 'function') vlcmSaveSession();
            try {
                localStorage.setItem(TSA_COMBO_HANDOFF_KEY, JSON.stringify({
                    token, examIds, mode: fixedMode || tsaComboMode, ts: Date.now(),
                    mockExam: window.__vlcmMockExamPending || null,
                    email: currentSessionEmail,
                    // Hồ sơ làm nhẹ như phòng luyện: bản đầy đủ (lịch sử
                    // + avatar) dễ chạm quota làm handoff ghi hỏng.
                    user: (typeof vlcmSlimUserForStorage === 'function'
                        ? vlcmSlimUserForStorage(currentUser)
                        : (typeof vlcmStripSecrets === 'function' ? vlcmStripSecrets(currentUser) : currentUser))
                }));
            } catch (e) {}
            const url = tsaComboHandoffUrl(token);
            const win = window.open(url, '_blank');
            if (!win || win.closed) {
                // Trình duyệt chặn popup: hiện nút bấm tay (cú bấm của học
                // sinh không bị chặn) ngay trong trang ghép đề.
                let box = document.getElementById('tsa-combo-popup-fallback');
                if (!box) {
                    box = document.createElement('div');
                    box.id = 'tsa-combo-popup-fallback';
                }
                const comboPage = document.getElementById('modal-tsa-combo');
                if (comboPage && comboPage.classList.contains('hidden')) {
                    // VLCMTH bấm từ danh sách đề: hộp dự phòng phải nổi trên trang
                    box.style.cssText = 'position:fixed;inset:0;z-index:200;background:rgba(255,255,255,.96);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.6rem;padding:1rem;text-align:center';
                    document.body.appendChild(box);
                } else {
                    // Đặt lại kiểu/vị trí mỗi lần: hộp từng nổi toàn màn
                    // hình ở lượt trước không được ở lại che trang ghép đề.
                    box.style.cssText = 'margin-top:1rem;background:#fff7ed;border:2px solid #fdba74;border-radius:1rem;padding:1rem;text-align:center';
                    const inner = document.querySelector('#modal-tsa-combo .tsa-combo-page-inner');
                    if (inner) inner.appendChild(box); else document.body.appendChild(box);
                }
                box.innerHTML = '<p style="font-weight:700;margin-bottom:.6rem">Trình duyệt đã chặn mở tab mới. Bạn bấm nút dưới đây để mở phòng thi ghép đề:</p>'
                    + '<a href="' + url + '" target="_blank" rel="noopener" class="vlcm-feature-primary" style="display:inline-block;text-decoration:none">Mở tab thi ghép đề TSA</a>'
                    + '<button type="button" onclick="document.getElementById(\'tsa-combo-popup-fallback\').remove()" style="display:block;margin:.8rem auto 0;background:none;border:0;color:#64748b;font-weight:700;cursor:pointer;text-decoration:underline">Đóng hộp này, quay lại trang</button>';
                box.scrollIntoView({ behavior: 'smooth', block: 'center' });
                return;
            }
            try { win.focus(); } catch (e) {}
            showToast('Đã mở tab thi ghép đề TSA, bạn thi ở tab mới nhé.');
        }
        // Tab mới: đọc handoff, khôi phục phiên, vào thẳng sảnh thi.
        function tsaComboRestoreFromHandoff() {
            let params;
            try { params = new URLSearchParams(location.search); } catch (e) { return; }
            if (params.get('ghepde') !== '1') return;
            let data = null;
            try { data = JSON.parse(localStorage.getItem(TSA_COMBO_HANDOFF_KEY) || 'null'); } catch (e) {}
            try { localStorage.removeItem(TSA_COMBO_HANDOFF_KEY); } catch (e) {}
            if (!data || data.token !== params.get('token') || Date.now() - data.ts > 3 * 60 * 1000
                || !data.user || !data.email
                || !Array.isArray(data.examIds) || data.examIds.length !== 3
                || data.examIds.some(id => !examsMeta.find(e => e.id === id))) {
                // Phiên bền đã khôi phục đăng nhập thì ở lại trong app,
                // chỉ báo liên kết ghép đề hết hạn, không văng đăng nhập.
                showToast('Liên kết ghép đề đã hết hạn, bạn quay lại tab cũ bấm Bắt đầu lại nhé.');
                return;
            }
            currentSessionEmail = data.email;
            currentUser = (typeof vlcmStripSecrets === 'function')
                ? vlcmStripSecrets(data.user) : Object.assign({}, data.user);
            if (!Array.isArray(currentUser.examHistory)) currentUser.examHistory = [];
            if (typeof vlcmSaveSession === 'function') vlcmSaveSession();
            if (typeof migrateLegacyDeviceScopes === 'function') migrateLegacyDeviceScopes();
            if (typeof cacheAccountScopes === 'function' && typeof getVipScopes === 'function') cacheAccountScopes(getVipScopes());
            const nameEl = document.getElementById('display-user-name');
            if (nameEl) nameEl.textContent = currentUser.name || '';
            if (typeof renderUserAvatar === 'function') renderUserAvatar();
            if (typeof updateShopBadge === 'function') updateShopBadge();
            const authView = document.getElementById('view-auth');
            const appView = document.getElementById('app-container');
            if (authView) authView.classList.add('hidden');
            if (appView) { appView.classList.replace('hidden', 'flex'); appView.classList.remove('hidden'); }
            if (typeof renderExamLists === 'function') renderExamLists();
            if (typeof switchView === 'function') switchView('home');
            if (data.mockExam) window.__vlcmMockExam = Object.assign({}, data.mockExam, { combo: true, startedAt: Date.now() });
            tsaComboMode = (data.mode === 'choose' || data.mode === 'fixed') ? data.mode : 'random';
            TSA_COMBO_PARTS.forEach((part, i) => { tsaComboPicks[part.key] = data.examIds[i]; });
            tsaComboSession = {
                id: 'tsa_combo_' + Date.now().toString(36) + Math.floor(Math.random() * 46656).toString(36),
                mode: tsaComboMode, examIds: data.examIds, index: 0, results: [], answers: [],
                awaitingNext: false, finished: false, startedAt: Date.now(),
                warmupPressed: false, warmupDone: false
            };
            window.__tsaComboResult = null;
            window.__tsaComboReviewOpened = false;
            showTsaComboTransition(true);
        }
        window.addEventListener('DOMContentLoaded', () => setTimeout(tsaComboRestoreFromHandoff, 350));
        function tsaComboAwaitingNext() {
            return !!(tsaComboSession && tsaComboSession.awaitingNext && !tsaComboSession.finished);
        }
        function showTsaComboTransition(isStart) {
            const s = tsaComboSession;
            if (!s) return;
            // Màn sảnh thi kiểu chính thức (nền hồng chấm bi) thay màn chuyển
            // phần cũ, dùng chung thẻ #tsa-lobby-card trong modal-confirm.
            document.getElementById('modal-combo-transition').classList.add('hidden');
            const meta = examsMeta.find(e => e.id === s.examIds[s.index]) || { title: tsaComboExamTitle(s.examIds[s.index]), category: TSA_COMBO_PARTS[s.index].key };
            if (typeof renderTsaLobby === 'function') renderTsaLobby(meta, s.index, s.examIds, !!isStart);
            document.getElementById('modal-confirm').classList.remove('hidden');
        }
        function startTsaComboPart() {
            const s = tsaComboSession;
            if (!s || s.finished) return;
            document.getElementById('modal-combo-transition').classList.add('hidden');
            document.getElementById('modal-confirm').classList.add('hidden');
            s.awaitingNext = false;
            const meta = examsMeta.find(e => e.id === s.examIds[s.index]);
            currentExamId = s.examIds[s.index];
            currentExamTime = (meta && meta.time) || TSA_COMBO_PARTS[s.index].time;
            totalExamTime = currentExamTime * 60;
            currentExamType = 'TSA';
            userAnswers = {};
            markedQuestions = new Set();
            startActualExam();
        }
        function tsaComboTotalScore(results) {
            return Math.round(results.reduce((sum, r) => sum + (r ? (Number(r.score) || 0) : 0), 0) * 10) / 10;
        }
        async function saveTsaComboRecord(record) {
            if (!currentUser) return;
            if (!Array.isArray(currentUser.tsaComboExams)) currentUser.tsaComboExams = [];
            currentUser.tsaComboExams = [record, ...currentUser.tsaComboExams.filter(r => r && r.id !== record.id)].slice(0, 100);
            try {
                const users = JSON.parse(localStorage.getItem('yaecute_users') || '{}');
                if (currentSessionEmail) {
                    users[currentSessionEmail] = vlcmMergeLocalSecrets(users[currentSessionEmail], currentUser);
                    localStorage.setItem('yaecute_users', JSON.stringify(users));
                }
            } catch (e) {}
            if (!currentSessionEmail) return;
            try {
                await fetch(`${FIREBASE_DB_URL}/users/${vlcmSafeKey(currentSessionEmail)}.json`, {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ tsaComboExams: currentUser.tsaComboExams })
                });
            } catch (e) { /* Mất mạng: bản ghi vẫn lưu trên máy */ }
        }
        // exam.js gọi sau khi nộp một phần. Trả true nếu đã xử lý chuyển phần;
        // phần cuối trả false để exam.js hiện phiếu kết quả đủ 3 phần.
        function handleTsaComboPartSubmitted(result) {
            const s = tsaComboSession;
            if (!s || s.finished) return false;
            if (s.awaitingNext) { showTsaComboTransition(false); return true; }
            if (currentExamId !== s.examIds[s.index]) return false;
            s.results[s.index] = { correct: result.correct, total: result.total, score: result.score };
            s.answers[s.index] = JSON.parse(JSON.stringify(userAnswers || {}));
            if (s.index < TSA_COMBO_PARTS.length - 1) {
                document.getElementById('view-active-exam').classList.add('hidden');
                s.index++;
                s.awaitingNext = true;
                // Giãn kíp: nộp xong một phần phải nghỉ 5 phút mới mở
                // kíp phần tiếp theo — CHỈ khảo thí, luyện ghép thường
                // không giãn (Alice chốt 23/12).
                if (window.__vlcmMockExam && window.__vlcmMockExam.combo && !window.__vlcmMockExam.teacherTrial) s.breakUntil = Date.now() + 5 * 60 * 1000;
                showTsaComboTransition(false);
                return true;
            }
            s.finished = true;
            const parts = TSA_COMBO_PARTS.map((p, i) => ({
                key: p.key, label: p.label, max: p.max,
                examId: s.examIds[i], title: tsaComboExamTitle(s.examIds[i]),
                correct: s.results[i].correct, total: s.results[i].total, score: s.results[i].score
            }));
            const record = {
                id: s.id, mode: s.mode, parts, totalScore: tsaComboTotalScore(s.results),
                sbd: currentUser ? currentUser.sbd || null : null,
                at: Date.now(),
                date: new Date().toLocaleDateString('vi-VN') + ' ' + new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
            };
            saveTsaComboRecord(record);
            window.__tsaComboResult = { record, parts, totalScore: record.totalScore };
            tsaComboReview = { parts, answers: s.answers, index: 0 };
            tsaComboSession = null;
            return false;
        }
        function openTsaComboReviewPart(i) {
            if (!tsaComboReview) return;
            tsaComboReview.index = Math.max(0, Math.min(tsaComboReview.parts.length - 1, i));
            currentExamId = tsaComboReview.parts[tsaComboReview.index].examId;
            currentExamType = 'TSA';
            userAnswers = JSON.parse(JSON.stringify(tsaComboReview.answers[tsaComboReview.index] || {}));
            openReviewExam();
            injectTsaComboReviewTabs();
        }
        function injectTsaComboReviewTabs() {
            if (!tsaComboReview) return;
            const grid = document.getElementById('review-question-grid');
            if (!grid || !grid.parentElement) return;
            let tabs = document.getElementById('tsa-combo-review-tabs');
            if (!tabs) {
                tabs = document.createElement('div');
                tabs.id = 'tsa-combo-review-tabs';
                tabs.style.cssText = 'display:flex;flex-wrap:wrap;gap:.45rem;margin-bottom:1rem';
                grid.parentElement.insertBefore(tabs, grid);
            }
            tabs.innerHTML = tsaComboReview.parts.map((p, i) =>
                `<button type="button" onclick="openTsaComboReviewPart(${i})" class="vlcm-subject-chip ${i === tsaComboReview.index ? 'active' : ''}" style="padding:.45rem .8rem;font-size:.8rem">${p.label}</button>`).join('');
            const title = document.getElementById('review-exam-title');
            if (title) title.innerText = 'Ghép đề TSA · ' + tsaComboReview.parts[tsaComboReview.index].title;
        }
