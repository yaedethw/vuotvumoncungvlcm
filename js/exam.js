        // --- PHÒNG THI SOLO ---
        async function openConfirmModal(examId) {
            const examInfo = examsMeta.find(e => e.id === examId);
            if(!examInfo) return alert("Không tìm thấy dữ liệu đề thi!");
            // Đề tổng hợp VLCMTH: chia 3 phần như ghép đề TSA (sảnh thi,
            // khởi động, xác nhận, giờ riêng từng phần), bộ đề cố định.
            if (examInfo.category === 'comprehensive' && Array.isArray(examInfo.comboExamIds)
                && typeof startVlcmthCombo === 'function') { startVlcmthCombo(examId); return; }
            // Đề trả phí: chưa mua gói phòng luyện thì mở cửa hàng thay vì vào thi
            if (examInfo.isVip && !(window.__vlcmMockExam && window.__vlcmMockExam.examId === examId) && !isVipUnlocked('practice-' + String(examInfo.type || '').toLowerCase())) { openShopModal('practice-' + String(examInfo.type || '').toLowerCase(), null, examId); return; }
            // Chỉ tải câu hỏi của đúng đề này (~36 KB) thay vì cả kho đề.
            if (typeof ensureExamQuestions === 'function') await ensureExamQuestions(examId);

            const actualCount = (allExamsData[examId] && allExamsData[examId].length > 0) ? allExamsData[examId].length : examInfo.questionsCount;

            // Dòng "Kíp thi" (#confirm-exam-name) đã bỏ khỏi bảng xác nhận
            // (v334) nên phải kiểm tra tồn tại, không thì openConfirmModal
            // ném TypeError và nút Bắt đầu thi ấn không có phản ứng.
            const setConfirmText = (id, text) => { const el = document.getElementById(id); if (el) el.innerText = text; };
            setConfirmText('confirm-exam-name', examInfo.title);
            setConfirmText('confirm-time', examInfo.time + " phút");
            setConfirmText('confirm-questions', actualCount + " câu");
            setConfirmText('confirm-name', currentUser.name);
            const confirmBrand = document.getElementById('confirm-brand');
            if (confirmBrand) {
                confirmBrand.innerText = examInfo.type === 'HSA'
                    ? 'VLCM - Kì thi Đánh Giá Năng Lực'
                    : (examInfo.type === 'THPT' ? 'VLCM - Kì thi Tốt Nghiệp THPT' : 'VLCM - Kì thi Đánh Giá Tư Duy');
            }
            
            window.__vlcmHomeworkMode = false;
            currentExamId = examId;
            if (typeof refreshExamFullscreenRecordingToggle === 'function') refreshExamFullscreenRecordingToggle();
            currentExamTime = examInfo.time;
            totalExamTime = examInfo.time * 60;
            // Khảo thí: giáo viên đặt thời lượng riêng cho kỳ thi
            if (window.__vlcmMockExam && window.__vlcmMockExam.examId === examId && Number(window.__vlcmMockExam.durationMin) > 0) {
                currentExamTime = Number(window.__vlcmMockExam.durationMin);
                totalExamTime = currentExamTime * 60;
            }
            currentExamType = examInfo.type;
            userAnswers = {};
            markedQuestions = new Set();
            
            // Bấm "Bắt đầu thi" ở thẻ đề: chạy intro logo trước
            window.__vlcmIntroAt = Date.now();
            playLogoBounce(() => {
                if (examInfo.type === 'HSA') { startActualExam(); return; }
                showConfirmCard('old');
                document.getElementById('modal-confirm').classList.remove('hidden');
            });
            return;
            // HSA: bỏ màn xác nhận thông tin, vào thẳng giao diện thi HSA
            if (examInfo.type === 'HSA') { startActualExam(); return; }
            // Đề lẻ giữ nguyên giao diện xác nhận cũ. Sảnh thi + khởi động
            // chỉ dành cho ghép đề TSA 3 phần (showTsaComboTransition).
            showConfirmCard('old');
            document.getElementById('modal-confirm').classList.remove('hidden');
        }


        // ================= SẢNH THI TSA + KHỞI ĐỘNG =================
        function showConfirmCard(which) {
            const old = document.getElementById('confirm-card-old');
            const lobby = document.getElementById('tsa-lobby-card');
            const warm = document.getElementById('tsa-warmup-card');
            const confirmCard = document.getElementById('tsa-confirm-card');
            if (old) old.classList.toggle('hidden', which !== 'old');
            if (lobby) lobby.classList.toggle('hidden', which !== 'lobby');
            if (warm) warm.classList.toggle('hidden', which !== 'warmup');
            if (confirmCard) confirmCard.classList.toggle('hidden', which !== 'confirm');
            // Luồng ghép đề TSA (sảnh/xác nhận/loading/khởi động): phủ nền
            // trắng tinh đục hoàn toàn, không thấy web phía sau. Thẻ xác
            // nhận đề lẻ ('old') giữ nguyên nền hồng chấm bi mờ như cũ.
            const modalConfirm = document.getElementById('modal-confirm');
            if (modalConfirm) modalConfirm.classList.toggle('tsa-combo-white', which !== 'old');
            // Ô tắt toàn màn hình (giáo viên) đi theo thẻ đang hiện
            const wrap = document.getElementById('exam-fullscreen-recording-wrap');
            const slot = document.getElementById('tsa-lobby-recording-slot');
            if (wrap && slot) {
                if (which === 'lobby') slot.appendChild(wrap);
                else if (old) { const btn = old.querySelector('button[onclick="startActualExam()"]'); if (btn) old.insertBefore(wrap, btn.previousElementSibling); }
            }
        }
        function tsaEsc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
        function tsaExamNumber(examInfo) {
            const m = String(examInfo.title || '').match(/(\d+)\s*-/) || String(examInfo.id || '').match(/(\d+)$/);
            return m ? String(parseInt(m[1], 10)).padStart(2, '0') : '01';
        }
        function renderTsaLobby(examInfo, activeIdx, examIds, showEntryScreen) {
            window.__tsaLobbyArgs = { examInfo, activeIdx, examIds };
            showConfirmCard('lobby');
            const num = tsaExamNumber(examInfo);
            const partNum = i => {
                const m = examIds && examsMeta.find(e => e.id === examIds[i]);
                return m ? tsaExamNumber(m) : num;
            };
            const parts = [
                { key: 'math', name: 'TSA - Phần Tư duy Toán học', code: 'TSAVLCM_TOAN', after: '' },
                { key: 'reading', name: 'TSA - Phần Tư duy Đọc hiểu', code: 'TSAVLCM_DOC_HIEU', after: 'sau khi hoàn thành phần Toán học' },
                { key: 'science', name: 'TSA - Phần Tư duy Khoa học', code: 'TSAVLCM_KHOA_HOC', after: 'sau khi hoàn thành phần Đọc hiểu' }
            ];
            if (typeof activeIdx !== 'number') activeIdx = Math.max(0, parts.findIndex(p => p.key === examInfo.category));
            const sess = (typeof tsaComboSession !== 'undefined') ? tsaComboSession : null;
            const breakLeft = sess && sess.breakUntil ? Math.max(0, sess.breakUntil - Date.now()) : 0;
            // Màn đầu khi ấn Bắt đầu thi đề tổ hợp VLCMTH / ghép đề TSA
            // (Alice chốt 25/12): chỉ hiện số báo danh và nút Vào phòng
            // thi bên dưới, không thêm chi tiết nào khác. Bấm nút mới
            // hiện sảnh chi tiết (thông tin bài thi + danh sách 3 phần);
            // từ sảnh chi tiết bấm Tiếp tục mới vào thẻ xác nhận.
            const lobbyCard = document.getElementById('tsa-lobby-card');
            if (activeIdx === 0 && breakLeft <= 0 && showEntryScreen) {
                if (lobbyCard) lobbyCard.classList.add('tsa-entry-minimal');
                document.getElementById('tsa-lobby-body').innerHTML = `
                <div class="tsa-entry-sbd">${tsaEsc((currentUser && currentUser.sbd) || 'Chưa cập nhật')}</div>
                <button type="button" class="tsa-entry-btn" onclick="tsaEnterLobby()">Vào phòng thi</button>`;
                return;
            }
            if (lobbyCard) lobbyCard.classList.remove('tsa-entry-minimal');
            const breakText = breakLeft > 0
                ? 'Nghỉ giữa kíp, mở sau ' + Math.floor(breakLeft / 60000) + ':' + String(Math.floor(breakLeft / 1000) % 60).padStart(2, '0')
                : '';
            if (breakLeft > 0) {
                clearTimeout(window.__tsaBreakTimer);
                window.__tsaBreakTimer = setTimeout(() => renderTsaLobby(examInfo, activeIdx, examIds), 1000);
            }
            // Alice chốt 25/12: phần Tư duy Toán học chỉ mở sau khi học
            // sinh khởi động xong hoặc bỏ qua phần khởi động; trước đó
            // nút Tiếp tục của phần Toán bị khóa.
            const warmupUnlocked = !!(sess && sess.warmupDone);
            const rows = parts.map((p, i) => {
                const state = i < activeIdx ? 'done' : (i === activeIdx ? 'open' : 'wait');
                const resting = state === 'open' && breakLeft > 0;
                const warmupLocked = i === 0 && state === 'open' && !warmupUnlocked;
                const openText = resting ? breakText : (warmupLocked ? 'Sau phần khởi động' : (state === 'open' ? 'Đang mở' : (state === 'done' ? 'Đã mở' : p.after)));
                const status = resting ? '<span class="tsa-st-wait">Chờ mở kíp</span>'
                    : warmupLocked ? '<span class="tsa-st-wait">Chờ khởi động</span>'
                    : state === 'open' ? '<span class="tsa-st-open">Chưa thi</span>'
                    : (state === 'done' ? '<span class="tsa-st-done">Đã hoàn thành</span>' : '<span class="tsa-st-wait">Chờ mở</span>');
                const btn = state === 'open' && !resting && !warmupLocked
                    ? `<button type="button" class="tsa-continue-btn is-open" onclick="tsaLobbyContinue()">Tiếp tục</button>`
                    : `<button type="button" class="tsa-continue-btn" disabled${warmupLocked ? ' title="Khởi động xong hoặc bỏ qua khởi động rồi mới vào phần Toán"' : ''}>${resting ? breakText.replace('Nghỉ giữa kíp, mở sau ', 'Mở sau ') : 'Tiếp tục'}</button>`;
                return `<div class="tsa-part-row">
                    <div class="tsa-part-info">
                        <div class="tsa-part-name" ${i === 0 && state === 'open' ? 'onclick="startTsaWarmup()" style="cursor:pointer" title="Bấm để khởi động trước khi thi"' : ''}>${i + 1}. ${p.name}</div>
                        <div class="tsa-part-meta">Giờ mở kíp: ${openText}</div>
                        <div class="tsa-part-meta">Mã dự thi: ${p.code} &nbsp; Trạng thái: ${status}</div>
                    </div>${btn}</div>`;
            }).join('');
            const dob = (currentUser && (currentUser.dob || currentUser.birthday)) || 'Chưa cập nhật';
            document.getElementById('tsa-lobby-body').innerHTML = `
                <div class="tsa-lobby-brand"><span class="tsa-lobby-logo">TSA</span>
                    <span class="tsa-lobby-brand-text">ĐẠI HỌC BÁCH KHOA HÀ NỘI<br>BÀI THI ĐÁNH GIÁ TƯ DUY</span></div>
                <h3 class="tsa-lobby-h">Thông tin bài thi</h3>
                <div class="tsa-info-grid">
                    <span>Họ tên</span><b>${tsaEsc(currentUser ? currentUser.name : '')}</b>
                    <span>Ngày sinh</span><b>${tsaEsc(dob)}</b>
                    <span>Thời gian</span><b>150 phút</b>
                    <span>Mã định danh</span><b>${tsaEsc((currentUser && currentUser.sbd) || 'Chưa cập nhật')}</b>
                </div>
                <h3 class="tsa-lobby-h">Danh sách bài thi tiếp theo</h3>
                ${activeIdx === 0 ? `<div class="warmup-row">
                    <div class="tsa-part-info">
                        <div class="warmup-row-name">🏃 Phần khởi động <span>(không tính điểm)</span></div>
                        <div class="tsa-part-meta">10 câu toán ngẫu nhiên làm nóng trước khi thi thật, không tính giờ.${warmupUnlocked ? '' : ' Khởi động xong hoặc bỏ qua khởi động mới mở phần Tư duy Toán học.'}</div>
                    </div>
                    <button type="button" class="warmup-row-btn" onclick="startTsaWarmup()">${sess && sess.warmupDone ? 'Khởi động lại' : 'Khởi động'}</button>
                </div>` : ''}
                ${rows}`;
            if (typeof refreshExamFullscreenRecordingToggle === 'function') refreshExamFullscreenRecordingToggle();
        }
        function tsaEnterLobby() {
            // Từ màn số báo danh tối giản vào sảnh chi tiết TSA.
            const args = window.__tsaLobbyArgs;
            if (args) { showConfirmCard('lobby'); renderTsaLobby(args.examInfo, args.activeIdx, args.examIds, false); }
        }
        function tsaLobbyContinue() {
            const sess = (typeof tsaComboSession !== 'undefined') ? tsaComboSession : null;
            if (sess && sess.breakUntil && Date.now() < sess.breakUntil) return;
            // Chưa ấn Khởi động thì chưa được qua phần Tư duy Toán học.
            if (sess && sess.index === 0 && !sess.warmupDone) {
                if (typeof showToast === 'function') showToast('Bạn khởi động xong hoặc bỏ qua khởi động rồi mới vào phần Tư duy Toán học nhé.');
                return;
            }
            // Tiếp tục -> thẻ xác nhận thông tin, bấm Bắt đầu thi mới loading vào thi.
            // Khởi động là hàng riêng phía trên, giữ nguyên.
            renderTsaConfirmCard();
        }
        // --- Thẻ xác nhận + loading trước từng phần ghép đề TSA ---
        let tsaConfirmLoadingTimer = null;
        let tsaWarmupLoadToken = 0;
        function cancelTsaConfirmLoading() {
            if (tsaConfirmLoadingTimer) { clearInterval(tsaConfirmLoadingTimer); tsaConfirmLoadingTimer = null; }
        }
        function tsaComboCurrentMeta() {
            const sess = (typeof tsaComboSession !== 'undefined') ? tsaComboSession : null;
            if (!sess || sess.finished) return null;
            return examsMeta.find(e => e.id === sess.examIds[sess.index]) || null;
        }
        function renderTsaConfirmCard(mode) {
            cancelTsaConfirmLoading();
            const isWarmup = mode === 'warmup';
            const sess = (typeof tsaComboSession !== 'undefined') ? tsaComboSession : null;
            const meta = tsaComboCurrentMeta();
            if (!isWarmup && (!sess || !meta)) { if (typeof startTsaComboPart === 'function') startTsaComboPart(); return; }
            const fallbackTime = { math: 60, reading: 30, science: 60 };
            const minutes = meta ? (meta.time || fallbackTime[meta.category] || 60) : 60;
            const kipThi = isWarmup ? 'Phần khởi động — Tư duy Toán học (không tính điểm)' : meta.title;
            const thoiGian = isWarmup ? 'Không tính giờ' : minutes + ' phút';
            const luuY = isWarmup
                ? 'Lưu ý: Bằng việc nhấn nút "Bắt đầu" hệ thống sẽ đưa bạn vào phần khởi động 10 câu toán làm nóng, không tính điểm và không tính giờ. Làm xong hoặc bỏ qua để vào thi thật.'
                : 'Lưu ý: Bằng việc nhấn nút "Bắt đầu thi" hệ thống sẽ bắt đầu tính giờ cho bài thi của bạn';
            const guide = isWarmup
                ? 'Phần khởi động gồm 10 câu toán ngẫu nhiên: chọn đáp án biết đúng/sai ngay kèm lời giải, bấm số câu ở cột bên phải để xem lại. Khởi động không tính điểm, không vào lịch sử làm bài; bấm "Vào thi thật" hoặc "Bỏ qua khởi động" khi muốn thi thật.'
                : 'Bài thi ghép gồm 3 phần làm tuần tự: Tư duy Toán học → Tư duy Đọc hiểu → Tư duy Khoa học. Nộp xong một phần sẽ không quay lại được nữa. Điểm chỉ hiện khi hoàn thành cả 3 phần.';
            const startLabel = isWarmup ? 'Bắt đầu' : 'Bắt đầu thi';
            const startFn = isWarmup ? 'startTsaWarmupLoading()' : 'startTsaConfirmLoading()';
            const loadingLabel = isWarmup ? 'Đang tải phần khởi động...' : 'Đang tải đề thi...';
            document.getElementById('tsa-confirm-body').innerHTML = `
                <div class="tsa-confirm-brand">
                    <img src="https://i.postimg.cc/Qd9TqDh7/vlcm.png" alt="VLCM" class="tsa-confirm-logo-img"><span class="tsa-confirm-logo">[VLCM]</span>
                    <span class="tsa-confirm-brand-text"><span class="tsa-confirm-brand-red">Kì Thi Đánh Giá Tư Duy</span><br>Phòng Luyện Đề ĐGTD VLCM</span>
                </div>
                <h3 class="tsa-confirm-title">Xác nhận thông tin dự thi</h3>
                <div class="tsa-confirm-grid">
                    <span>Họ tên</span><b>${tsaEsc(currentUser ? currentUser.name : '')}</b>
                    <span>Thời gian làm bài</span><b>${tsaEsc(thoiGian)}</b>
                </div>
                <p class="tsa-confirm-note">${tsaEsc(luuY)}</p>
                <div id="tsa-confirm-guide" class="tsa-confirm-guide hidden">${tsaEsc(guide)}</div>
                <div id="tsa-confirm-loading" class="tsa-confirm-loading hidden">
                    <div class="tsa-confirm-loading-text">${loadingLabel} <span id="tsa-confirm-loading-pct">0%</span></div>
                    <div class="tsa-confirm-loading-bar"><div id="tsa-confirm-loading-fill"></div></div>
                </div>
                <button type="button" id="tsa-confirm-start" class="tsa-confirm-start" onclick="${startFn}">${startLabel}</button>
                <div class="tsa-confirm-links">
                    <button type="button" class="tsa-confirm-link" onclick="tsaConfirmBack()">Quay lại</button>
                    <button type="button" id="tsa-confirm-guide-btn" class="tsa-confirm-link" onclick="toggleTsaConfirmGuide()">Hướng dẫn</button>
                </div>`;
            showConfirmCard('confirm');
        }
        function toggleTsaConfirmGuide() {
            const g = document.getElementById('tsa-confirm-guide');
            if (g) g.classList.toggle('hidden');
        }
        function tsaConfirmBack() {
            // Quay về màn sảnh thi, không hủy session; đang loading thì hủy timer.
            tsaWarmupLoadToken++;
            cancelTsaConfirmLoading();
            const sess = (typeof tsaComboSession !== 'undefined') ? tsaComboSession : null;
            const meta = tsaComboCurrentMeta();
            if (sess && meta) renderTsaLobby(meta, sess.index, sess.examIds);
            else showConfirmCard('lobby');
        }
        // Thanh load chậm như thi thật: ~6,5 giây, chạy nhanh đoạn đầu rồi
        // chậm dần đoạn cuối (ease-out), không bỏ qua được; Quay lại hủy.
        const TSA_CONFIRM_LOAD_MS = 6500;
        function runTsaConfirmLoading(loadingLabel, isReady, onDone) {
            if (tsaConfirmLoadingTimer) return false; // chống bấm đúp
            const startBtn = document.getElementById('tsa-confirm-start');
            const guideBtn = document.getElementById('tsa-confirm-guide-btn');
            const loading = document.getElementById('tsa-confirm-loading');
            const fill = document.getElementById('tsa-confirm-loading-fill');
            const pct = document.getElementById('tsa-confirm-loading-pct');
            if (startBtn) { startBtn.disabled = true; startBtn.textContent = loadingLabel; }
            if (guideBtn) guideBtn.disabled = true;
            if (loading) loading.classList.remove('hidden');
            const t0 = Date.now();
            tsaConfirmLoadingTimer = setInterval(() => {
                const ratio = Math.min(1, (Date.now() - t0) / TSA_CONFIRM_LOAD_MS);
                // Ease-out mạnh: nửa đầu lên ~85%, đoạn cuối bò chậm tới 100%.
                let shown = Math.round((1 - Math.pow(1 - ratio, 2.6)) * 100);
                if (ratio < 1) shown = Math.min(shown, 99);
                if (fill) fill.style.width = shown + '%';
                if (pct) pct.textContent = shown + '%';
                if (ratio >= 1 && (!isReady || isReady())) {
                    if (fill) fill.style.width = '100%';
                    if (pct) pct.textContent = '100%';
                    cancelTsaConfirmLoading();
                    onDone();
                }
            }, 50);
            return true;
        }
        function startTsaConfirmLoading() {
            runTsaConfirmLoading('Đang tải đề thi...', null, () => {
                // Sau loading: intro logo chạy ở startActualExam rồi mới vào câu hỏi.
                if (typeof startTsaComboPart === 'function') startTsaComboPart();
            });
        }
        // --- Khởi động: 10 câu toán ngẫu nhiên, giao diện như thi thật ---
        let tsaWarmup = null;
        let tsaWarmupTimer = null;
        function tsaWarmupStopTimer() { if (tsaWarmupTimer) { clearInterval(tsaWarmupTimer); tsaWarmupTimer = null; } }
        function tsaWarmupFmt(sec) { sec = Math.max(0, Math.floor(sec)); return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0'); }
        // Bấm Phần khởi động -> bảng Xác nhận thông tin dự thi trước,
        // bấm Bắt đầu mới load chậm rồi vào màn khởi động toàn màn hình.
        function startTsaWarmup() {
            // Mới ấn Khởi động thì chưa mở phần Toán: phải vào hẳn phần
            // khởi động rồi bỏ qua/kết thúc mới mở (Alice chốt 25/12).
            document.getElementById('modal-confirm').classList.remove('hidden');
            renderTsaConfirmCard('warmup');
        }
        async function prepareTsaWarmupPool() {
            const comboIds = (typeof tsaComboSession !== 'undefined' && tsaComboSession) ? tsaComboSession.examIds : [];
            const others = examsMeta.filter(e => e.type === 'TSA' && e.category === 'math' && !e.hideFromList && !comboIds.includes(e.id) && e.id !== currentExamId);
            const picked = others.sort(() => Math.random() - 0.5).slice(0, 3);
            await Promise.all(picked.map(e => ensureExamQuestions(e.id)));
            let pool = [];
            picked.forEach(e => { (allExamsData[e.id] || []).forEach(q => {
                if (q && q.type === 'multiple_choice' && Array.isArray(q.options) && q.options.length >= 2 && /^[A-D]$/.test(String(q.correctAnswer || ''))) pool.push(q);
            }); });
            pool = pool.sort(() => Math.random() - 0.5).slice(0, 10);
            if (!pool.length) throw new Error('no warmup questions');
            return pool;
        }
        function startTsaWarmupLoading() {
            const token = ++tsaWarmupLoadToken;
            let pool = null, failed = false;
            prepareTsaWarmupPool().then(p => { pool = p; }).catch(() => { failed = true; });
            const started = runTsaConfirmLoading('Đang tải phần khởi động...',
                () => token !== tsaWarmupLoadToken || pool !== null || failed,
                () => {
                    if (token !== tsaWarmupLoadToken) return; // đã Quay lại/hủy
                    if (failed || !pool) { if (typeof startTsaComboPart === 'function') startTsaComboPart(); return; }
                    // Đã vào hẳn phần khởi động: từ đây bỏ qua/kết thúc
                    // (finishTsaWarmup) mới mở phần Tư duy Toán học.
                    const sess = (typeof tsaComboSession !== 'undefined') ? tsaComboSession : null;
                    if (sess) sess.warmupPressed = true;
                    tsaWarmup = { questions: pool, idx: 0, answers: pool.map(() => null), qStart: Date.now(), finished: false };
                    document.body.classList.add('tsa-warmup-open');
                    document.getElementById('modal-confirm').classList.remove('hidden');
                    showConfirmCard('warmup');
                    renderTsaWarmup();
                    tsaWarmupStopTimer();
                    tsaWarmupTimer = setInterval(() => {
                        const el = document.getElementById('tsa-warm-qtime');
                        if (el && tsaWarmup && !tsaWarmup.finished) el.textContent = tsaWarmupFmt((Date.now() - tsaWarmup.qStart) / 1000);
                    }, 500);
                });
            if (!started) tsaWarmupLoadToken++;
        }
        function renderTsaWarmup() {
            const w = tsaWarmup; if (!w) return;
            const total = w.questions.length;
            const answered = w.answers.filter(a => a !== null).length;
            const correct = w.questions.filter((q, i) => w.answers[i] !== null && 'ABCD'[w.answers[i]] === String(q.correctAnswer)).length;
            const q = w.questions[w.idx];
            const chosen = w.answers[w.idx];
            const correctIdx = 'ABCD'.indexOf(String(q.correctAnswer));
            const name = (typeof currentUser !== 'undefined' && currentUser && currentUser.name) ? currentUser.name : 'Thí sinh';
            const grid = w.questions.map((qq, i) => {
                const a = w.answers[i];
                const cls = a === null ? 'is-unanswered' : ('ABCD'[a] === String(qq.correctAnswer) ? 'is-correct' : 'is-wrong');
                return `<button type="button" class="tsa-warm-grid-btn ${cls}${i === w.idx && !w.finished ? ' is-current' : ''}" onclick="jumpTsaWarmup(${i})" aria-label="Câu ${i + 1}">${i + 1}</button>`;
            }).join('');
            let main;
            if (w.finished) {
                main = `<div class="tsa-warm-summary">
                    <div class="tsa-warm-summary-icon">🏃</div>
                    <h2>Khởi động xong!</h2>
                    <p>Bạn đúng <b>${correct}/${total}</b> câu khởi động.</p>
                    <p class="tsa-warm-summary-note">Bấm số câu ở cột bên phải để xem lại đáp án và lời giải, hoặc vào thi thật ngay. Phần khởi động không tính điểm, không vào lịch sử làm bài.</p>
                    <button type="button" class="tsa-warm-enter" onclick="finishTsaWarmup()">Quay lại bảng</button>
                </div>`;
            } else {
                main = `<div class="tsa-warm-qcard">
                    <div class="tsa-warm-qhead"><span class="tsa-warm-qnum">Câu ${w.idx + 1}</span><span class="tsa-warm-qof">/ ${total} câu khởi động</span></div>
                    <div class="tsa-warm-q">${q.content || ''}</div>
                    <div class="tsa-warm-opts">` + q.options.map((op, i) => {
                        let cls = '';
                        if (chosen !== null) { if (i === correctIdx) cls = ' is-correct'; else if (i === chosen) cls = ' is-wrong'; }
                        return `<button type="button" class="tsa-warm-opt${cls}" ${chosen !== null ? 'disabled' : ''} onclick="answerTsaWarmup(${i})"><span class="tsa-warm-opt-letter">${'ABCD'[i]}</span><span>${op}</span></button>`;
                    }).join('') + `</div>
                    ${chosen !== null ? `<div class="tsa-warm-feedback ${chosen === correctIdx ? 'is-correct' : 'is-wrong'}">
                        <b>${chosen === correctIdx ? '✅ Đúng rồi!' : '❌ Chưa đúng. Đáp án đúng là ' + q.correctAnswer + '.'}</b>
                        ${q.explanation ? `<div class="tsa-warm-explain">${q.explanation}</div>` : ''}
                    </div>` : ''}
                </div>`;
            }
            document.getElementById('tsa-warmup-body').innerHTML = `
            <div class="tsa-warm-screen">
                <header class="tsa-warm-topbar">
                    <div class="tsa-warm-brand"><span class="tsa-warm-logo">[VLCM]</span>
                        <span class="tsa-warm-brand-text">ĐẠI HỌC BÁCH KHOA HÀ NỘI<br>BÀI THI ĐÁNH GIÁ TƯ DUY — TƯ DUY TOÁN HỌC</span></div>
                    <div class="tsa-warm-banner">🏃 PHẦN KHỞI ĐỘNG — KHÔNG TÍNH ĐIỂM</div>
                    <button type="button" class="tsa-warm-enter tsa-warm-enter-top" onclick="finishTsaWarmup()">Quay lại bảng</button>
                </header>
                <div class="tsa-warm-layout">
                    <main class="tsa-warm-main">${main}</main>
                    <aside class="tsa-warm-side">
                        <h2>Thông tin thí sinh</h2>
                        <div class="tsa-warm-student"><span>Họ tên</span><b>${tsaEsc(name)}</b></div>
                        <div class="tsa-warm-side-note">Đây <b>chưa phải bài thi thật</b>: ${total} câu toán làm nóng, biết đúng/sai ngay, không tính giờ thi.</div>
                        <div class="tsa-warm-legend">Chỉ thị màu sắc:
                            <span><i class="tsa-warm-dot is-unanswered"></i>Chưa làm</span>
                            <span><i class="tsa-warm-dot is-correct"></i>Đúng</span>
                            <span><i class="tsa-warm-dot is-wrong"></i>Sai</span>
                        </div>
                        <div class="tsa-warm-grid">${grid}</div>
                        <div class="tsa-warm-progress-text"><span>Bạn đã hoàn thành</span><b>${answered}/${total} câu</b></div>
                        <div class="tsa-warm-progress"><div style="width:${Math.round(answered / total * 100)}%"></div></div>
                        <div class="tsa-warm-progress-pct">${Math.round(answered / total * 100)}% · Đúng ${correct} câu</div>
                        <button type="button" class="tsa-warm-skip" onclick="finishTsaWarmup()">Bỏ qua khởi động</button>
                    </aside>
                </div>
                <footer class="tsa-warm-footer">
                    <button type="button" class="tsa-warm-prev" onclick="stepTsaWarmup(-1)" ${w.idx === 0 ? 'disabled' : ''} aria-label="Câu trước">‹</button>
                    <button type="button" class="tsa-warm-next" onclick="nextTsaWarmup()">${w.finished ? 'Xem lại câu 1' : (w.idx >= total - 1 ? 'Hoàn thành khởi động' : 'Câu tiếp ›')}</button>
                    <span class="tsa-warm-qtime-label">Thời gian làm câu hiện tại</span>
                    <span id="tsa-warm-qtime">${tsaWarmupFmt((Date.now() - w.qStart) / 1000)}</span>
                    <span class="tsa-warm-footer-right">Khởi động — không tính điểm</span>
                </footer>
            </div>`;
            if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([document.getElementById('tsa-warmup-body')]).catch(() => {});
        }
        function answerTsaWarmup(i) {
            const w = tsaWarmup; if (!w || w.finished || w.answers[w.idx] !== null) return;
            w.answers[w.idx] = i;
            renderTsaWarmup();
        }
        function jumpTsaWarmup(i) {
            const w = tsaWarmup; if (!w) return;
            w.idx = Math.max(0, Math.min(w.questions.length - 1, i));
            w.finished = false; w.qStart = Date.now();
            renderTsaWarmup();
        }
        function stepTsaWarmup(d) { if (tsaWarmup) jumpTsaWarmup(tsaWarmup.idx + d); }
        function nextTsaWarmup() {
            const w = tsaWarmup; if (!w) return;
            if (w.finished) { jumpTsaWarmup(0); return; }
            if (w.idx >= w.questions.length - 1) { w.finished = true; renderTsaWarmup(); return; }
            jumpTsaWarmup(w.idx + 1);
        }
        function finishTsaWarmup() {
            const sess = (typeof tsaComboSession !== 'undefined') ? tsaComboSession : null;
            if (sess) { sess.warmupPressed = true; sess.warmupDone = true; }
            tsaWarmup = null; tsaWarmupStopTimer();
            document.body.classList.remove('tsa-warmup-open');
            // Alice chốt 25/12: bỏ qua/khởi động xong quay lại sảnh
            // chi tiết để tự ấn Tiếp tục phần Toán, không vào thẳng thi.
            const args = window.__tsaLobbyArgs;
            if (args) { showConfirmCard('lobby'); renderTsaLobby(args.examInfo, args.activeIdx, args.examIds, false); }
            else if (typeof startTsaComboPart === 'function') startTsaComboPart();
        }

        function closeConfirmModal() {
            document.getElementById('modal-confirm').classList.add('hidden');
            tsaWarmupLoadToken++;
            cancelTsaConfirmLoading();
            tsaWarmup = null; tsaWarmupStopTimer();
            document.body.classList.remove('tsa-warmup-open');
            showConfirmCard('old');
        }

        // ================= MUA KHÓA HỌC BẰNG SỐ DƯ VÍ =================
        // Thay hệ thống mã VIP cũ: học sinh nạp tiền vào ví rồi mua từng
        // gói. Quyền mở khóa thuộc về TỪNG TÀI KHOẢN (vipScopes trên tài
        // khoản Firebase), không dùng chung trên thiết bị: đổi tài khoản
        // trên cùng máy thì tài khoản kia không có khóa của tài khoản trước.
        // Cô giáo chỉnh giá trong mục "Chỉnh giá khóa học" (chỉ admin thấy),
        // giá lưu ở Firebase /coursePrices; giá 0đ = miễn phí, mở luôn.
        const COURSE_PACKAGES = [
            { scope: 'course-tsa-full', label: 'Khóa học TSA (toàn bộ)', desc: 'Toàn bộ Toán, Đọc hiểu, Khoa học và luyện đề TSA.', defaultPrice: 299000, icon: 'fa-graduation-cap', group: 'Khóa học TSA', theme: 'theme-tsa', badge: 'Phổ biến', features: ['Toán, Đọc hiểu, Khoa học', 'Tổng ôn + phương pháp kĩ năng', 'Luyện đề TSA đi kèm'] },
            { scope: 'course-tsa-review-math', label: 'Tổng ôn Tư duy Toán học TSA', desc: 'Chỉ phần Tổng ôn Toán học trong khóa TSA.', defaultPrice: 149000, icon: 'fa-square-root-variable', group: 'Khóa học TSA', theme: 'theme-tsa', badge: '', features: ['13 bài Tổng ôn Toán', 'Video, bản viết tay, bài tập', 'Học theo từng chuyên đề'] },
            { scope: 'course-tsa-review-reading', label: 'Tổng ôn Tư duy Đọc hiểu TSA', desc: 'Chỉ phần Tổng ôn Đọc hiểu trong khóa TSA.', defaultPrice: 99000, icon: 'fa-book-open', group: 'Khóa học TSA', theme: 'theme-reading', badge: '', features: ['5 mục phương pháp đọc hiểu', '14 bài kĩ năng và chủ đề', 'Video, bản viết tay, bài tập'] },
            { scope: 'course-tsa-review-science', label: 'Tổng ôn Tư duy Khoa học TSA', desc: 'Chỉ phần Tổng ôn Khoa học trong khóa TSA.', defaultPrice: 149000, icon: 'fa-flask', group: 'Khóa học TSA', theme: 'theme-science', badge: '', features: ['Phương pháp kĩ năng ngữ liệu', 'Vật lí, Sinh học, Hóa học', '56 bài tổng ôn'] },
            { scope: 'practice-tsa', label: 'Phòng luyện TSA', desc: 'Mở các đề luyện TSA trong phòng luyện.', defaultPrice: 149000, icon: 'fa-pen-to-square', group: 'Phòng luyện', theme: 'theme-tsa', badge: '', features: ['Đề Toán, Khoa học, Đọc hiểu', 'Thi thử như thi thật', 'Xem đáp án chi tiết'] },
            { scope: 'practice-hsa', label: 'Phòng luyện HSA', desc: 'Mở các đề luyện HSA trong phòng luyện.', defaultPrice: 99000, icon: 'fa-pen-to-square', group: 'Phòng luyện', theme: 'theme-hsa', badge: '', features: ['Đề Định lượng HSA', 'Thi thử tính giờ', 'Xem đáp án chi tiết'] },
            { scope: 'practice-thpt', label: 'Phòng luyện THPT', desc: 'Mở các đề luyện THPT trong phòng luyện.', defaultPrice: 99000, icon: 'fa-pen-to-square', group: 'Phòng luyện', theme: 'theme-thpt', badge: '', features: ['Đề trường, sở các môn', 'Ghép đề tổ hợp A00, B00', 'Tra cứu điểm theo SBD'] },
            { scope: 'course-hsa', label: 'Khóa học HSA', desc: 'Toàn bộ khóa học HSA.', defaultPrice: 199000, icon: 'fa-graduation-cap', group: 'Khóa học khác', theme: 'theme-hsa', badge: '', features: ['Toàn bộ khóa học HSA', 'Bài giảng theo chuyên đề', 'Bản viết tay và bài tập'] },
            { scope: 'course-thpt', label: 'Khóa học THPT', desc: 'Toàn bộ khóa học THPT.', defaultPrice: 199000, icon: 'fa-graduation-cap', group: 'Khóa học khác', theme: 'theme-thpt', badge: '', features: ['Toàn bộ khóa học THPT', 'Bài giảng theo chuyên đề', 'Bản viết tay và bài tập'] },
            { scope: 'all', label: 'Trọn bộ tất cả', desc: 'Mở tất cả phòng luyện và khóa học trên VLCM.', defaultPrice: 399000, icon: 'fa-crown', group: 'Trọn bộ', theme: 'theme-all', badge: 'Tiết kiệm nhất', features: ['Mọi phòng luyện TSA, HSA, THPT', 'Mọi khóa học trên VLCM', 'Mua một lần, mở tất cả'] }
        ];
        const COURSE_SCOPE_LABELS = {};
        COURSE_PACKAGES.forEach(pkg => { COURSE_SCOPE_LABELS[pkg.scope] = pkg.label; });
        // Tên cũ giữ để các chỗ khác trong code không phải sửa hàng loạt
        const VIP_SCOPE_LABELS = COURSE_SCOPE_LABELS;
        let coursePrices = {};
        COURSE_PACKAGES.forEach(pkg => { coursePrices[pkg.scope] = pkg.defaultPrice; });
        let coursePricesLoaded = false;
        let shopPendingExamId = null;
        let shopPendingScope = null;
        let shopPendingAction = null;
        const shopBuyingScopes = new Set();

        function formatShopMoney(amount) {
            if (typeof formatVlcmMoney === 'function') return formatVlcmMoney(amount);
            return Math.max(0, Math.round(Number(amount) || 0)).toLocaleString('vi-VN') + 'đ';
        }
        function shopEscape(value) {
            return String(value == null ? '' : value)
                .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;').replace(/'/g, '&#039;');
        }
        function getCoursePackage(scope) {
            return COURSE_PACKAGES.find(pkg => pkg.scope === scope) || null;
        }
        function getCoursePrice(scope) {
            const value = Number(coursePrices[scope]);
            if (Number.isFinite(value) && value >= 0) return Math.round(value);
            const pkg = getCoursePackage(scope);
            return pkg ? pkg.defaultPrice : 0;
        }
        // Bộ nhớ đệm quyền trên máy gắn theo từng tài khoản, không dùng
        // chung: khóa chứa email của chủ tài khoản nên tài khoản khác
        // đăng nhập trên cùng máy không đọc được quyền của tài khoản trước.
        function accountScopeCacheKey(email) {
            return 'vlcm_vip_scopes_' + String(email || '').trim().toLowerCase().replace(/[.#$\[\]]/g, '_');
        }
        function cacheAccountScopes(scopes) {
            if (!currentSessionEmail) return;
            try { localStorage.setItem(accountScopeCacheKey(currentSessionEmail), JSON.stringify([...new Set(scopes || [])])); } catch (e) {}
        }
        function getVipScopes() {
            // Chưa đăng nhập thì không có quyền nào, kể cả máy này từng
            // có tài khoản khác mua khóa học.
            if (!currentUser || !currentSessionEmail) return [];
            let scopes = [];
            if (Array.isArray(currentUser.vipScopes)) scopes = scopes.concat(currentUser.vipScopes);
            try {
                const cached = JSON.parse(localStorage.getItem(accountScopeCacheKey(currentSessionEmail)) || '[]');
                if (Array.isArray(cached)) scopes = scopes.concat(cached);
            } catch (e) {}
            // Quyền cũ trên chính tài khoản này (isVip, trước khi chia
            // phạm vi) mở tất cả, giữ nguyên cho đúng chủ tài khoản.
            if (currentUser.isVip && !scopes.length) scopes.push('all');
            return [...new Set(scopes)];
        }
        // Quyền cũ chỉ nằm ở khóa dùng chung trên máy (vlcm_vip_scopes /
        // vlcm_vip_unlocked, thời mã VIP): không tự cấp cho tài khoản
        // đang đăng nhập. Chỉ khi hồ sơ lưu trên máy cho thấy đúng một
        // chủ sở hữu và đó là tài khoản đang đăng nhập mới đồng bộ lên
        // tài khoản đó một lần rồi xóa khóa dùng chung. Nếu chủ là tài
        // khoản khác, giữ nguyên chờ chủ đăng nhập, tài khoản hiện tại
        // không được dùng ké.
        function migrateLegacyDeviceScopes() {
            if (!currentUser || !currentSessionEmail) return false;
            let legacy = [];
            try { legacy = JSON.parse(localStorage.getItem('vlcm_vip_scopes') || '[]'); } catch (e) { legacy = []; }
            if (!Array.isArray(legacy)) legacy = [];
            try { if (localStorage.getItem('vlcm_vip_unlocked') === '1' && !legacy.includes('all')) legacy.push('all'); } catch (e) {}
            if (!legacy.length) return false;
            const owned = getVipScopes();
            const clearLegacy = () => {
                try { localStorage.removeItem('vlcm_vip_scopes'); localStorage.removeItem('vlcm_vip_unlocked'); } catch (e) {}
            };
            // Tài khoản này đã có đủ quyền đó trên tài khoản rồi: khóa
            // dùng chung chỉ là bản sao thừa, xóa để không ai dùng ké.
            if (legacy.every(scope => owned.includes(scope) || owned.includes('all'))) { clearLegacy(); return false; }
            let users = {};
            try { users = JSON.parse(localStorage.getItem('yaecute_users') || '{}') || {}; } catch (e) { users = {}; }
            const owners = Object.entries(users).filter(([email, user]) => {
                if (!user || typeof user !== 'object') return false;
                const userScopes = Array.isArray(user.vipScopes) ? user.vipScopes : [];
                const bought = Array.isArray(user.walletHistory)
                    ? user.walletHistory.filter(item => item && item.type === 'purchase' && item.scope).map(item => item.scope)
                    : [];
                return legacy.some(scope => userScopes.includes(scope) || bought.includes(scope))
                    || (legacy.includes('all') && user.isVip);
            }).map(([email]) => email);
            if (owners.length !== 1 || owners[0] !== currentSessionEmail) return false;
            const merged = [...new Set(owned.concat(legacy))];
            currentUser.vipScopes = merged;
            if (merged.includes('all')) currentUser.isVip = true;
            cacheAccountScopes(merged);
            try {
                users[currentSessionEmail] = vlcmMergeLocalSecrets(users[currentSessionEmail], currentUser);
                localStorage.setItem('yaecute_users', JSON.stringify(users));
            } catch (e) {}
            clearLegacy();
            // Đồng bộ lên Firebase cho đúng tài khoản chủ sở hữu
            try {
                const userKey = currentSessionEmail.trim().toLowerCase().replace(/[.#$\[\]]/g, '_');
                const patch = { vipScopes: merged };
                if (merged.includes('all')) patch.isVip = true;
                fetch(FIREBASE_DB_URL + '/users/' + encodeURIComponent(userKey) + '.json', {
                    method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(patch)
                }).catch(() => {});
            } catch (e) {}
            return true;
        }
        function isScopeOwned(scope, scopes) {
            const owned = scopes || getVipScopes();
            if (!scope) return owned.length > 0;
            if (owned.includes('all') || owned.includes(scope)) return true;
            if (scope.startsWith('course-tsa-review-') && owned.includes('course-tsa-full')) return true;
            return false;
        }
        function isVipUnlocked(scope) {
            // VLCM miễn phí toàn bộ: mọi đề, khóa học, phòng luyện, ghép đề
            // đều mở cho mọi học sinh, không cần VIP/nạp tiền.
            return true;
        }
        function requirePurchaseScope(scope, action) {
            if (isVipUnlocked(scope)) { if (action) action(); return true; }
            openShopModal(scope, action || null, null);
            return false;
        }
        // Tên cũ, giữ tương thích
        function requireVipScope(scope, action) { return requirePurchaseScope(scope, action); }

        async function loadCoursePrices(force) {
            if (coursePricesLoaded && !force) return coursePrices;
            try {
                const res = await fetch(FIREBASE_DB_URL + '/coursePrices.json');
                if (!res.ok) throw new Error('course-prices-' + res.status);
                const data = await res.json();
                if (data && typeof data === 'object') {
                    COURSE_PACKAGES.forEach(pkg => {
                        const value = Number(data[pkg.scope]);
                        if (Number.isFinite(value) && value >= 0) coursePrices[pkg.scope] = Math.round(value);
                    });
                }
                coursePricesLoaded = true;
            } catch (e) {
                // Chưa tải được giá (mạng/quyền Firebase): dùng giá mặc định
                // trong code để học sinh vẫn xem và mua được.
            }
            updateShopBadge();
            if (currentUser && typeof renderExamLists === 'function') renderExamLists();
            const modal = document.getElementById('modal-money');
            if (modal && !modal.classList.contains('hidden')) renderShopPackages();
            return coursePrices;
        }

        function updateShopBadge() {
            const badge = document.getElementById('shop-status-badge');
            const owned = getVipScopes().length;
            if (badge) {
                badge.classList.toggle('hidden', !owned);
                badge.textContent = owned ? ('Đã mở ' + owned) : '';
            }
            if (typeof renderVlcmWalletBalance === 'function') renderVlcmWalletBalance();
        }
        // Tên cũ, giữ tương thích với auth.js
        function updateVipBadge() { updateShopBadge(); }

        function renderShopPackages() {
            const list = document.getElementById('shop-package-list');
            const balanceEl = document.getElementById('shop-balance');
            const balance = typeof getVlcmBalance === 'function' ? getVlcmBalance(currentUser) : Math.max(0, Math.round(Number(currentUser && currentUser.balance) || 0));
            if (balanceEl) balanceEl.textContent = formatShopMoney(balance);
            if (!list) return;
            let lastGroup = '';
            list.innerHTML = COURSE_PACKAGES.map(pkg => {
                const price = getCoursePrice(pkg.scope);
                const owned = isScopeOwned(pkg.scope);
                const free = !owned && coursePricesLoaded && price === 0;
                const highlight = shopPendingScope === pkg.scope;
                const missing = price - balance;
                const buying = shopBuyingScopes.has(pkg.scope);
                let action = '';
                if (owned) {
                    action = '<button type="button" class="shop-buy-btn is-owned" disabled><i class="fa-solid fa-circle-check"></i> Đã mở khóa</button>';
                } else if (free) {
                    action = `<button type="button" class="shop-buy-btn is-free" onclick="buyCoursePackage('${pkg.scope}')"><i class="fa-solid fa-lock-open"></i> Miễn phí, mở ngay</button>`;
                } else if (missing > 0) {
                    action = `<button type="button" class="shop-buy-btn is-topup" onclick="switchMoneyTab('topup')"><i class="fa-solid fa-wallet"></i> Thiếu ${formatShopMoney(missing)}, nạp tiền</button>`;
                } else {
                    action = `<button type="button" class="shop-buy-btn" ${buying ? 'disabled' : ''} onclick="buyCoursePackage('${pkg.scope}')"><i class="fa-solid fa-cart-shopping"></i> ${buying ? 'Đang mua...' : 'Mua ngay'}</button>`;
                }
                const groupHead = pkg.group !== lastGroup ? `<div class="shop-group-title">${shopEscape(pkg.group)}</div>` : '';
                lastGroup = pkg.group;
                const badge = owned ? '<span class="shop-badge is-owned"><i class="fa-solid fa-circle-check"></i> Đã mở khóa</span>'
                    : free ? '<span class="shop-badge is-free">Miễn phí</span>'
                    : pkg.badge ? `<span class="shop-badge is-hot"><i class="fa-solid fa-fire"></i> ${shopEscape(pkg.badge)}</span>` : '';
                const feats = (pkg.features || []).map(f => `<li><i class="fa-solid fa-check"></i>${shopEscape(f)}</li>`).join('');
                return groupHead + `
                <article class="shop-package ${pkg.theme || ''}${highlight ? ' is-highlight' : ''}${owned ? ' is-owned' : ''}${pkg.scope === 'all' ? ' is-featured' : ''}" id="shop-package-${pkg.scope}">
                    <div class="shop-package-top">
                        <div class="shop-package-icon"><i class="fa-solid ${pkg.icon}"></i></div>
                        ${badge}
                    </div>
                    <strong class="shop-package-name">${shopEscape(pkg.label)}</strong>
                    <span class="shop-package-desc">${shopEscape(pkg.desc)}</span>
                    <ul class="shop-package-features">${feats}</ul>
                    <div class="shop-package-foot">
                        <div class="shop-package-price">${owned ? 'Đã sở hữu' : (price === 0 && coursePricesLoaded ? 'Miễn phí' : formatShopMoney(price))}<small>${owned ? 'Học thoải mái' : 'trả một lần'}</small></div>
                        ${action}
                    </div>
                </article>`;
            }).join('');
            renderShopAdminPrices();
        }

        function renderShopAdminPrices() {
            const section = document.getElementById('shop-admin-section');
            const box = document.getElementById('shop-price-inputs');
            if (!section || !box) return;
            const admin = typeof isVlcmWalletAdmin === 'function' && isVlcmWalletAdmin();
            section.classList.toggle('hidden', !admin);
            if (!admin) { box.innerHTML = ''; return; }
            // Không vẽ lại khi cô đang gõ dở trong một ô giá
            if (box.contains(document.activeElement)) return;
            box.innerHTML = COURSE_PACKAGES.map(pkg => `
                <label class="shop-price-row">
                    <span>${shopEscape(pkg.label)}</span>
                    <input type="text" inputmode="numeric" autocomplete="off"
                        data-price-scope="${pkg.scope}"
                        value="${getCoursePrice(pkg.scope).toLocaleString('vi-VN')}"
                        onfocus="this.select()" oninput="onShopPriceInput(this)"
                        aria-label="Giá ${shopEscape(pkg.label)}">
                    <small>đ</small>
                </label>`).join('');
        }
        function onShopPriceInput(input) {
            const caret = typeof input.selectionStart === 'number' ? input.selectionStart : input.value.length;
            const digitsBeforeCaret = input.value.slice(0, caret).replace(/[^0-9]/g, '').length;
            const digits = input.value.replace(/[^0-9]/g, '').replace(/^0+(?=\d)/, '').slice(0, 12);
            const value = digits ? Number(digits) : 0;
            const formatted = value ? value.toLocaleString('vi-VN') : '0';
            if (input.value !== formatted) {
                input.value = formatted;
                let pos = 0, seen = 0;
                while (pos < formatted.length && seen < digitsBeforeCaret) {
                    if (/[0-9]/.test(formatted[pos])) seen++;
                    pos++;
                }
                try { input.setSelectionRange(pos, pos); } catch (e) {}
            }
        }
        async function saveCoursePrices() {
            if (!(typeof isVlcmWalletAdmin === 'function' && isVlcmWalletAdmin())) {
                showToast('Chỉ cô giáo mới chỉnh giá được.', 'error');
                return false;
            }
            const next = {};
            document.querySelectorAll('[data-price-scope]').forEach(input => {
                const scope = input.dataset.priceScope;
                const digits = String(input.value || '').replace(/[^0-9]/g, '');
                next[scope] = digits ? Math.round(Number(digits)) : 0;
            });
            COURSE_PACKAGES.forEach(pkg => {
                if (!(pkg.scope in next)) next[pkg.scope] = getCoursePrice(pkg.scope);
            });
            try {
                const res = await fetch(FIREBASE_DB_URL + '/coursePrices.json', {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(next)
                });
                if (!res.ok) throw new Error('course-prices-save-' + res.status);
                coursePrices = next;
                coursePricesLoaded = true;
                showToast('Đã lưu bảng giá. Học sinh sẽ thấy giá mới ngay.');
                renderShopPackages();
                if (typeof renderExamLists === 'function') renderExamLists();
                return true;
            } catch (e) {
                showToast('Chưa lưu được giá. Cô kiểm tra quyền Firebase cho mục coursePrices nhé.', 'error');
                return false;
            }
        }

        async function loadShopPurchaseHistory() {
            const box = document.getElementById('shop-purchase-history');
            if (!box) return [];
            if (!(typeof isVlcmWalletAdmin === 'function' && isVlcmWalletAdmin())) { box.innerHTML = ''; return []; }
            box.innerHTML = '<div class="wallet-empty">Đang tải lịch sử mua...</div>';
            try {
                const { data: users } = await vlcmFetchJsonCached(FIREBASE_DB_URL + '/users.json');
                const purchases = [];
                Object.values(users || {}).forEach(user => {
                    if (!user || !Array.isArray(user.walletHistory)) return;
                    user.walletHistory.forEach(item => {
                        if (item && item.type === 'purchase') {
                            purchases.push(Object.assign({}, item, {
                                studentName: item.studentName || user.name || 'Học viên VLCM',
                                sbd: item.sbd || user.sbd || ''
                            }));
                        }
                    });
                });
                purchases.sort((a, b) => Number(b.createdAt || 0) - Number(a.createdAt || 0));
                const recent = purchases.slice(0, 30);
                box.innerHTML = recent.length ? recent.map(item => `
                    <div class="wallet-history-item">
                        <div class="wallet-history-main">
                            <strong>${shopEscape(item.studentName)}${item.sbd ? ' · ' + shopEscape(item.sbd) : ''}</strong>
                            <span>${shopEscape(item.label || COURSE_SCOPE_LABELS[item.scope] || item.scope || '')} · ${typeof formatVlcmTopupTime === 'function' ? formatVlcmTopupTime(item.createdAt) : ''}</span>
                        </div>
                        <span class="wallet-status is-approved">${formatShopMoney(item.amount)}</span>
                    </div>`).join('')
                    : '<div class="wallet-empty">Chưa có học sinh nào mua khóa học.</div>';
                return purchases;
            } catch (e) {
                box.innerHTML = '<div class="wallet-empty is-error">Chưa tải được lịch sử mua. Cô kiểm tra quyền Firebase nhé.</div>';
                return [];
            }
        }

        async function openShopModal(scope, action, examId, adminFocus) {
            // VLCM miễn phí toàn bộ: không còn cửa hàng, vào thẳng nội dung.
            if (typeof action === 'function') { action(); return; }
            if (examId && typeof openConfirmModal === 'function') openConfirmModal(examId);
        }
        function closeShopModal() {
            if (typeof closeMoneyHub === 'function') closeMoneyHub();
            shopPendingExamId = null;
            shopPendingScope = null;
            shopPendingAction = null;
        }

        function syncShopLocalUser(student, scopes) {
            if (!currentUser) return;
            currentUser.balance = Math.max(0, Math.round(Number(student.balance) || 0));
            currentUser.vipScopes = scopes;
            if (scopes.includes('all')) currentUser.isVip = true;
            if (Array.isArray(student.walletHistory)) currentUser.walletHistory = student.walletHistory;
            try {
                // Đệm quyền theo đúng tài khoản mua, không ghi khóa dùng chung
                cacheAccountScopes(scopes);
                if (currentSessionEmail) {
                    const users = JSON.parse(localStorage.getItem('yaecute_users') || '{}');
                    users[currentSessionEmail] = vlcmMergeLocalSecrets(users[currentSessionEmail], currentUser);
                    localStorage.setItem('yaecute_users', JSON.stringify(users));
                }
            } catch (e) {}
            if (typeof renderVlcmWalletBalance === 'function') renderVlcmWalletBalance();
            updateShopBadge();
            if (typeof renderExamLists === 'function') renderExamLists();
        }

        async function buyCoursePackage(scope) {
            const pkg = getCoursePackage(scope);
            if (!pkg) return false;
            if (!currentUser || !currentSessionEmail) { showToast('Em đăng nhập trước rồi mua khóa học nhé.', 'error'); return false; }
            if (shopBuyingScopes.has(scope)) return false;
            if (isScopeOwned(scope)) { showToast('Em đã mở khóa gói này rồi.'); renderShopPackages(); return false; }
            shopBuyingScopes.add(scope);
            renderShopPackages();
            try {
                // Lấy giá mới nhất cô vừa chỉnh trước khi trừ tiền
                await loadCoursePrices(true);
                const price = getCoursePrice(scope);
                const userKey = typeof vlcmWalletSafeKey === 'function'
                    ? vlcmWalletSafeKey(currentSessionEmail)
                    : String(currentSessionEmail).trim().toLowerCase().replace(/[.#$\[\]]/g, '_');
                for (let attempt = 0; attempt < 3; attempt++) {
                    const res = await fetch(FIREBASE_DB_URL + '/users/' + encodeURIComponent(userKey) + '.json', {
                        headers: { 'X-Firebase-ETag': 'true' }
                    });
                    if (!res.ok) throw new Error('user-read-' + res.status);
                    const etag = res.headers.get('ETag');
                    const student = await res.json();
                    if (!student) throw new Error('student-not-found');
                    // Chỉ gộp quyền của chính tài khoản đang mua, không
                    // lấy quyền dùng chung trên máy của tài khoản khác
                    let scopes = [];
                    if (Array.isArray(student.vipScopes)) scopes = scopes.concat(student.vipScopes);
                    scopes = [...new Set(scopes.concat(getVipScopes()))];
                    if (student.isVip && !scopes.length) scopes.push('all');
                    const history = Array.isArray(student.walletHistory) ? student.walletHistory.slice() : [];
                    const alreadyBought = history.some(item => item && item.type === 'purchase' && item.scope === scope);
                    if (isScopeOwned(scope, scopes) || alreadyBought) {
                        if (!scopes.includes(scope) && alreadyBought) scopes.push(scope);
                        syncShopLocalUser(student, scopes);
                        showToast('Em đã mở khóa gói này rồi, không trừ tiền nữa.');
                        renderShopPackages();
                        return false;
                    }
                    const balance = Math.max(0, Math.round(Number(student.balance) || 0));
                    if (balance < price) {
                        currentUser.balance = balance;
                        if (typeof renderVlcmWalletBalance === 'function') renderVlcmWalletBalance();
                        showToast('Ví còn thiếu ' + formatShopMoney(price - balance) + '. Em nạp thêm tiền vào ví nhé.', 'error');
                        renderShopPackages();
                        return false;
                    }
                    const now = Date.now();
                    const purchase = {
                        id: 'BUY' + now.toString(36).toUpperCase() + Math.random().toString(36).slice(2, 6).toUpperCase(),
                        type: 'purchase',
                        scope,
                        label: pkg.label,
                        amount: price,
                        balanceAfter: balance - price,
                        studentName: student.name || currentUser.name || 'Học viên VLCM',
                        sbd: student.sbd || currentUser.sbd || '',
                        email: currentSessionEmail,
                        createdAt: now
                    };
                    const updated = Object.assign({}, student, {
                        balance: balance - price,
                        vipScopes: [...new Set(scopes.concat(scope))],
                        walletHistory: [purchase].concat(history).slice(0, 100),
                        // PUT cả tài khoản khi mua: gộp lịch sử máy + cloud
                        // để không làm mất bài chỉ còn ở một nơi.
                        examHistory: typeof mergeExamHistories === 'function'
                            ? mergeExamHistories(currentUser.examHistory, student.examHistory).slice(0, 200)
                            : (student.examHistory || currentUser.examHistory || [])
                    });
                    if (scope === 'all') updated.isVip = true;
                    const headers = { 'Content-Type': 'application/json' };
                    if (etag) headers['if-match'] = etag;
                    const putRes = await fetch(FIREBASE_DB_URL + '/users/' + encodeURIComponent(userKey) + '.json', {
                        method: 'PUT', headers, body: JSON.stringify(updated)
                    });
                    if (putRes.status === 412) continue; // dữ liệu vừa đổi, đọc lại và kiểm tra lại từ đầu
                    if (!putRes.ok) throw new Error('purchase-write-' + putRes.status);
                    syncShopLocalUser(updated, updated.vipScopes);
                    showToast(price === 0
                        ? 'Đã mở khóa miễn phí: ' + pkg.label + '!'
                        : 'Mua thành công ' + pkg.label + ' với giá ' + formatShopMoney(price) + '!');
                    const pendingExam = shopPendingExamId;
                    const pendingAction = shopPendingAction;
                    const pendingScope = shopPendingScope;
                    renderShopPackages();
                    if (pendingExam || pendingAction || (pendingScope && isScopeOwned(pendingScope))) {
                        closeShopModal();
                        if (pendingExam) openConfirmModal(pendingExam);
                        else if (pendingAction) pendingAction();
                    }
                    return true;
                }
                showToast('Ví vừa có thay đổi ở nơi khác, em bấm mua lại nhé.', 'error');
                return false;
            } catch (e) {
                showToast('Chưa mua được. Em kiểm tra mạng rồi thử lại, tiền chưa bị trừ nhé.', 'error');
                return false;
            } finally {
                shopBuyingScopes.delete(scope);
                renderShopPackages();
            }
        }

        window.addEventListener('DOMContentLoaded', () => { updateShopBadge(); loadCoursePrices(); });
// --- HỆ THỐNG KÉO THẢ (DRAG & DROP + CHẠM CHỌN MOBILE) ---
        let currentDragData = null;
        let selectedDragChoice = null;

        function getQuestionById(qId) {
            return (allExamsData[currentExamId] || []).find(item => item.id === qId);
        }

        function buildDragDropExamHTML(q, contentOverride) {
            const choicesHTML = (q.choices || []).map((choice, cIdx) => `
                <div id="drag-chip-${q.id}-${cIdx}"
                     class="drag-chip"
                     draggable="true"
                     ondragstart="handleDragStart(event, ${q.id}, ${cIdx})"
                     onclick="handleChipClick(${q.id}, ${cIdx})">
                    ${choice}
                </div>
            `).join('');

            const contentWithSlots = String(contentOverride !== undefined ? contentOverride : q.content).replace(/(\\sqrt\[\d+\])|\[(\d+)\]/g, (match, sqrtMatch, num) => {
                if (sqrtMatch) return sqrtMatch;
                const slotIdx = parseInt(num, 10) - 1;
                return `<span id="drop-zone-${q.id}-${slotIdx}"
                              class="drop-zone"
                              data-choice-idx=""
                              ondragover="handleDragOver(event)"
                              ondragleave="handleDragLeave(event)"
                              ondrop="handleDrop(event, ${q.id}, ${slotIdx})"
                              onclick="handleSlotClick(${q.id}, ${slotIdx})"
                              title="Kéo thả hoặc bấm để đặt / gỡ đáp án">Ô trống ${num}</span>`;
            });

            return `
                <div class="mb-4 p-4 bg-slate-50 border border-slate-200 rounded-xl">
                    <div class="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                        <i class="fa-solid fa-hand-pointer text-blue-500"></i> Kéo thả (hoặc chạm vào ô đáp án rồi chạm vào ô trống)
                    </div>
                    <div class="flex flex-wrap gap-2.5">${choicesHTML}</div>
                </div>
                <div class="leading-loose">${contentWithSlots}</div>
            `;
        }

        function handleDragStart(event, qId, choiceIdx) {
            currentDragData = { qId, choiceIdx };
            event.dataTransfer.effectAllowed = 'move';
            event.dataTransfer.setData('text/plain', JSON.stringify(currentDragData));
        }

        function handleDragOver(event) {
            event.preventDefault();
            event.currentTarget.classList.add('drag-over');
        }

        function handleDragLeave(event) {
            event.currentTarget.classList.remove('drag-over');
        }

        function handleDrop(event, qId, slotIdx) {
            event.preventDefault();
            event.currentTarget.classList.remove('drag-over');
            let data = currentDragData;
            if (!data) {
                try { data = JSON.parse(event.dataTransfer.getData('text/plain')); } catch (e) {}
            }
            if (!data || data.qId !== qId) return;
            placeDragChoice(qId, slotIdx, data.choiceIdx);
            currentDragData = null;
        }

        function handleChipClick(qId, choiceIdx) {
            const chipEl = document.getElementById(`drag-chip-${qId}-${choiceIdx}`);
            if (!chipEl || chipEl.classList.contains('is-used')) return;

            // Bỏ highlight chip cũ nếu có
            document.querySelectorAll('.drag-chip.is-selected').forEach(el => el.classList.remove('is-selected'));

            if (selectedDragChoice && selectedDragChoice.qId === qId && selectedDragChoice.choiceIdx === choiceIdx) {
                selectedDragChoice = null;
            } else {
                selectedDragChoice = { qId, choiceIdx };
                chipEl.classList.add('is-selected');
            }
        }

        function handleSlotClick(qId, slotIdx) {
            // Nếu đang chọn một ô đáp án của đúng câu này -> thả vào ô trống
            if (selectedDragChoice && selectedDragChoice.qId === qId) {
                placeDragChoice(qId, slotIdx, selectedDragChoice.choiceIdx);
                document.querySelectorAll('.drag-chip.is-selected').forEach(el => el.classList.remove('is-selected'));
                selectedDragChoice = null;
                return;
            }
            // Nếu không chọn chip nào mà bấm vào ô đã điền -> gỡ đáp án trả lại khay
            const slotEl = document.getElementById(`drop-zone-${qId}-${slotIdx}`);
            if (slotEl && slotEl.dataset.choiceIdx !== '') {
                clearDragSlot(qId, slotIdx);
            }
        }

        function placeDragChoice(qId, slotIdx, choiceIdx) {
            const q = getQuestionById(qId);
            const slotEl = document.getElementById(`drop-zone-${qId}-${slotIdx}`);
            const newChipEl = document.getElementById(`drag-chip-${qId}-${choiceIdx}`);
            if (!q || !slotEl || !newChipEl) return;

            // Nếu ô này đã có đáp án cũ -> trả đáp án cũ về khay
            if (slotEl.dataset.choiceIdx !== '') {
                const oldChip = document.getElementById(`drag-chip-${qId}-${slotEl.dataset.choiceIdx}`);
                if (oldChip) oldChip.classList.remove('is-used');
            }

            const rawText = q.choices[choiceIdx];
            slotEl.dataset.choiceIdx = String(choiceIdx);
            slotEl.classList.add('filled');
            slotEl.innerHTML = `<span class="pointer-events-none">${rawText}</span><i class="fa-solid fa-xmark text-xs ml-2 text-blue-400 hover:text-red-500"></i>`;
            newChipEl.classList.add('is-used');

            if (!userAnswers[qId]) userAnswers[qId] = {};
            userAnswers[qId][slotIdx] = rawText;
            updateQuestionGridStatus(qId, true);

            if (window.MathJax) {
                MathJax.typesetPromise([slotEl]).catch(() => {});
            }
        }

        function clearDragSlot(qId, slotIdx) {
            const slotEl = document.getElementById(`drop-zone-${qId}-${slotIdx}`);
            if (!slotEl) return;

            if (slotEl.dataset.choiceIdx !== '') {
                const oldChip = document.getElementById(`drag-chip-${qId}-${slotEl.dataset.choiceIdx}`);
                if (oldChip) oldChip.classList.remove('is-used');
            }

            slotEl.dataset.choiceIdx = '';
            slotEl.classList.remove('filled');
            slotEl.innerHTML = `Ô trống ${slotIdx + 1}`;

            if (userAnswers[qId]) {
                delete userAnswers[qId][slotIdx];
                updateQuestionGridStatus(qId, Object.keys(userAnswers[qId]).length > 0);
            }
        }

        function buildDragDropReviewHTML(q) {
            return q.content.replace(/(\\sqrt\[\d+\])|\[(\d+)\]/g, (match, sqrtMatch, num) => {
                if (sqrtMatch) return sqrtMatch;
                const slotIdx = parseInt(num, 10) - 1;
                const uAns = userAnswers[q.id] ? userAnswers[q.id][slotIdx] : null;
                const cAns = q.correctAnswer[slotIdx];
                const isRight = uAns === cAns;

                if (isRight) {
                    return `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 mx-1 rounded-lg border border-green-500 bg-green-50 text-green-800 font-bold text-base"><i class="fa-solid fa-check text-xs"></i> ${uAns}</span>`;
                }
                const wrongPart = uAns
                    ? `<span class="line-through text-red-600">${uAns}</span>`
                    : `<span class="italic text-gray-400">Bỏ trống</span>`;
                return `<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 mx-1 rounded-lg border border-red-300 bg-red-50 text-base">${wrongPart} <i class="fa-solid fa-arrow-right text-xs text-gray-400"></i> <span class="text-green-700 font-bold">${cAns}</span></span>`;
            });
        }

        // --- CÂU ĐIỀN NHIỀU CHỖ TRỐNG: đáp án chuẩn ngăn cách bằng dấu chấm phẩy ---
        function getFillBlankCorrectParts(q) {
            return String((q && q.correctAnswer) || '').split(';').map(x => x.trim()).filter(x => x !== '');
        }
        function getFillBlankUserParts(q) {
            const total = getFillBlankCorrectParts(q).length;
            const raw = typeof userAnswers[q.id] === 'string' ? userAnswers[q.id] : '';
            const parts = raw.split(';').map(x => x.trim());
            while (parts.length < total) parts.push('');
            return parts.slice(0, Math.max(total, 1));
        }
        function fillBlankDisplayContent(q, contentOverride) {
            let content = String(contentOverride !== undefined ? contentOverride : (q.content || ''));
            if (getFillBlankCorrectParts(q).length > 1) {
                content = content
                    .replace(/\(nhập các từ theo thứ tự, cách nhau bằng dấu chấm phẩy\)/gi, '(điền vào từng ô trống bên dưới theo thứ tự)')
                    .replace(/\(nhập[^)]*cách nhau bằng dấu chấm phẩy[^)]*\)/gi, '(điền vào từng ô trống bên dưới theo thứ tự)');
            }
            return content;
        }
        function escapeFillBlankAttr(val) {
            return String(val || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
        }
        function saveFillBlankPart(qId, partIdx, totalParts, value) {
            const raw = typeof userAnswers[qId] === 'string' ? userAnswers[qId] : '';
            const parts = raw.split(';').map(x => x.trim());
            while (parts.length < totalParts) parts.push('');
            parts[partIdx] = value.trim();
            userAnswers[qId] = parts.slice(0, totalParts).join('; ');
            updateQuestionGridStatus(qId);
        }
        // --- BỐ CỤC PHÒNG THI: VĂN BẢN TRÁI - CÂU HỎI PHẢI + MENU ĐÁP ÁN GÓC DƯỚI PHẢI ---
        // Tư duy Đọc hiểu và Tư duy Khoa học (TSA): văn bản/ngữ liệu hiện cột trái cuộn riêng,
        // câu hỏi cột phải cuộn riêng. Văn bản nằm ở câu đầu mỗi nhóm trong dữ liệu đề,
        // tách ra cột trái và tự đổi theo nhóm câu học sinh đang xem.
        let examSplitLayout = false;
        let examPassageGroups = [];
        let examQuestionPassageGroup = [];
        let examCurrentPassageGroup = -1;

        function isSplitPassageExam(meta) {
            return !!(meta && meta.type === 'TSA' && (meta.category === 'reading' || meta.category === 'science' || meta.category === 'comprehensive'));
        }
        // Đề tổng hợp VLCMTH: mỗi câu gắn section math/reading/science.
        const TSA_SECTION_LABELS = { math: 'Tư duy Toán học', reading: 'Tư duy Đọc hiểu', science: 'Tư duy Khoa học' };
        function tsaQuestionSection(q) { return (q && q.section) || null; }
        function isComprehensiveExam() {
            const meta = (typeof examsMeta !== 'undefined') ? examsMeta.find(e => e.id === currentExamId) : null;
            return !!(meta && meta.type === 'TSA' && meta.category === 'comprehensive');
        }

        // Tách khối văn bản ở đầu nội dung câu hỏi (nếu có) khỏi phần câu hỏi.
        function splitPassageContent(content) {
            const raw = String(content || '');
            const trimmed = raw.replace(/^\s+/, '');
            if (!/^<div[\s>]/i.test(trimmed)) return { passage: '', stem: raw };
            const firstTagEnd = trimmed.indexOf('>');
            const firstTag = trimmed.slice(0, firstTagEnd + 1);
            const headText = trimmed.slice(0, 400);
            const isPassage = /reading-passage/.test(firstTag) || headText.includes('Đọc văn bản sau');
            if (!isPassage) return { passage: '', stem: raw };
            // Tìm thẻ </div> khớp với div mở đầu (đếm độ sâu vì văn bản có div lồng nhau).
            const tagRe = /<\/?div\b[^>]*>/gi;
            let depth = 0;
            let match;
            while ((match = tagRe.exec(trimmed)) !== null) {
                if (match[0].startsWith('</')) depth--;
                else if (!match[0].endsWith('/>')) depth++;
                if (depth === 0) {
                    const end = match.index + match[0].length;
                    return { passage: trimmed.slice(0, end), stem: trimmed.slice(end).replace(/^\s+/, '') };
                }
            }
            return { passage: '', stem: raw };
        }

        // Gom câu theo nhóm văn bản: câu có văn bản mở nhóm mới, các câu sau dùng chung.
        function buildExamPassageGroups(examData) {
            const groups = [];
            const questionGroup = [];
            const stems = [];
            examData.forEach((q, index) => {
                const split = splitPassageContent(q.content);
                const section = tsaQuestionSection(q);
                const prevSection = index > 0 ? tsaQuestionSection(examData[index - 1]) : null;
                if (section && section !== prevSection && !split.passage) {
                    // Sang phần mới (đề tổng hợp) mà câu đầu phần không có ngữ liệu:
                    // mở nhóm mới với trang giới thiệu phần.
                    groups.push({
                        html: '<div class="exam-passage-placeholder"><i class="fa-solid fa-book-open"></i><br><b>Phần ' + (TSA_SECTION_LABELS[section] || section) + '</b><br>Đọc kỹ ngữ liệu của nhóm câu hỏi này ở cột bên phải, rồi trả lời từng câu nhé.</div>',
                        start: index, end: index, section: section
                    });
                } else if (split.passage) {
                    groups.push({ html: split.passage, start: index, end: index, section: section });
                } else if (groups.length === 0) {
                    groups.push({
                        html: '<div class="exam-passage-placeholder"><i class="fa-solid fa-book-open"></i><br>Đọc kỹ ngữ liệu của nhóm câu hỏi này ở cột bên phải, rồi trả lời từng câu nhé.</div>',
                        start: index, end: index, section: section
                    });
                }
                const groupIndex = groups.length - 1;
                if (section && !groups[groupIndex].section) groups[groupIndex].section = section;
                groups[groupIndex].end = index;
                questionGroup[index] = groupIndex;
                stems[index] = split.passage ? split.stem : q.content;
            });
            return { groups, questionGroup, stems };
        }

        function showExamPassageGroup(groupIndex, force) {
            if (!examSplitLayout) return;
            const group = examPassageGroups[groupIndex];
            if (!group || (groupIndex === examCurrentPassageGroup && !force)) return;
            examCurrentPassageGroup = groupIndex;
            const content = document.getElementById('exam-passage-content');
            const range = document.getElementById('exam-passage-range');
            const scroll = document.getElementById('exam-passage-scroll');
            if (content) content.innerHTML = group.html;
            if (range) {
                range.textContent = group.start === group.end
                    ? `Câu ${group.start + 1}`
                    : `Câu ${group.start + 1} – ${group.end + 1}`;
            }
            if (scroll) scroll.scrollTop = 0;
            if (window.MathJax && content) {
                MathJax.typesetPromise([content]).catch((err) => console.log(err.message));
            }
        }

        // --- TÁCH PHẦN: mỗi ngữ liệu là một trang riêng, không cuộn liền mạch ---
        // Chỉ hiện câu của phần hiện tại; chuyển phần bằng nút Phần trước/Phần sau
        // hoặc bấm số câu thuộc phần khác trong menu Đáp án. Đáp án giữ nguyên vì
        // câu hỏi chỉ ẩn/hiện, không render lại.
        function updateExamSectionNav() {
            const nav = document.getElementById('exam-section-nav');
            if (!nav) return;
            const total = examPassageGroups.length;
            const show = examSplitLayout && total > 1;
            nav.classList.toggle('hidden', !show);
            if (!show) return;
            const group = examPassageGroups[examCurrentPassageGroup];
            const label = document.getElementById('exam-section-label');
            if (label && group) {
                const range = group.start === group.end
                    ? `Câu ${group.start + 1}`
                    : `Câu ${group.start + 1} – ${group.end + 1}`;
                label.textContent = `Phần ${examCurrentPassageGroup + 1}/${total} · ${range}`;
            }
            const prev = document.getElementById('exam-section-prev');
            const next = document.getElementById('exam-section-next');
            if (prev) prev.disabled = examCurrentPassageGroup <= 0;
            if (next) next.disabled = examCurrentPassageGroup >= total - 1;
        }

        function applyExamSectionVisibility() {
            if (!examSplitLayout) return;
            document.querySelectorAll('#exam-content-container .exam-question-item').forEach(item => {
                const g = parseInt(item.dataset.group, 10);
                item.classList.toggle('hidden', g !== examCurrentPassageGroup);
            });
            updateExamSectionNav();
        }

        function goToExamSection(groupIndex, questionIndex) {
            if (!examSplitLayout || !examPassageGroups.length) return;
            const target = Math.max(0, Math.min(examPassageGroups.length - 1, groupIndex));
            examCurrentPassageGroup = target;
            showExamPassageGroup(target, true);
            applyExamSectionVisibility();
            const scroll = document.getElementById('exam-questions-scroll');
            if (questionIndex !== undefined && questionIndex !== null) {
                const el = document.getElementById('question-' + (questionIndex + 1));
                if (el && scroll) {
                    requestAnimationFrame(() => fastSmoothScroll(scroll, el, 320, 24));
                    return;
                }
            }
            if (scroll) scroll.scrollTop = 0;
        }

        function stepExamSection(delta) {
            goToExamSection(examCurrentPassageGroup + delta);
        }

        // Cuộn cột câu hỏi tới nhóm nào thì cột trái tự hiện văn bản của nhóm đó.
        let examPassageSpyRaf = null;
        function initExamPassageScrollSpy() {
            const scroll = document.getElementById('exam-questions-scroll');
            if (!scroll || scroll.dataset.passageSpyBound) return;
            scroll.dataset.passageSpyBound = '1';
            scroll.addEventListener('scroll', () => {
                // Các phần đã tách thành trang riêng: cuộn trong phần hiện tại
                // không tự chuyển phần nữa.
                return;
                if (!examSplitLayout || examPassageSpyRaf) return;
                examPassageSpyRaf = requestAnimationFrame(() => {
                    examPassageSpyRaf = null;
                    const items = scroll.querySelectorAll('.exam-question-item');
                    if (!items.length) return;
                    const scrollRect = scroll.getBoundingClientRect();
                    let currentIndex = 0;
                    items.forEach(item => {
                        if (item.getBoundingClientRect().top - scrollRect.top <= 140) {
                            currentIndex = parseInt(item.dataset.index, 10) || 0;
                        }
                    });
                    const groupIndex = examQuestionPassageGroup[currentIndex];
                    if (groupIndex !== undefined) showExamPassageGroup(groupIndex);
                });
            }, { passive: true });
        }

        // Menu điền đáp án góc dưới bên phải: bấm nút menu thì bảng trượt vào từ
        // bên phải, bấm nút menu lần nữa (hoặc dấu X) mới trượt ra đóng lại.
        // Bấm số câu trong menu chỉ nhảy tới câu, menu vẫn mở.
        function toggleExamAnswerMenu(force) {
            const panel = document.getElementById('exam-answer-panel');
            const menu = document.getElementById('exam-answer-menu');
            const toggle = document.getElementById('exam-answer-toggle');
            if (!panel) return;
            const willOpen = force !== undefined ? !!force : !panel.classList.contains('is-open');
            panel.classList.remove('hidden');
            panel.classList.toggle('is-open', willOpen);
            panel.setAttribute('aria-hidden', willOpen ? 'false' : 'true');
            if (menu) menu.classList.toggle('is-open', willOpen);
            if (toggle) {
                toggle.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
                toggle.title = willOpen ? 'Đóng menu đáp án' : 'Mở menu đáp án và nộp bài';
            }
            if (willOpen) updateExamAnswerProgress();
        }

        function updateExamAnswerProgress() {
            const badge = document.getElementById('exam-answer-badge');
            const progress = document.getElementById('exam-answer-progress');
            const examData = (typeof allExamsData !== 'undefined' && allExamsData[currentExamId]) || [];
            let complete = 0;
            let partial = 0;
            examData.forEach(q => {
                const state = getQuestionAnswerState(q);
                if (state === 'complete') complete++;
                else if (state === 'partial') partial++;
            });
            if (badge) badge.textContent = `${complete}/${examData.length}`;
            if (progress) {
                progress.textContent = `Đã trả lời đủ ${complete}/${examData.length} câu`
                    + (partial > 0 ? ` · Đang làm dở ${partial} câu` : '');
            }
        }

        function renderExamContainer(examData) {
            const container = document.getElementById('exam-content-container');
            container.innerHTML = '';
            container.classList.toggle('reading-exam', examData.some(q => String(q.content || '').includes('reading-passage')));

            // Bật/tắt bố cục 2 cột theo loại đề.
            const meta = (typeof examsMeta !== 'undefined')
                ? examsMeta.find(e => e.id === currentExamId)
                : null;
            examSplitLayout = isSplitPassageExam(meta);
            const layout = document.getElementById('exam-split-layout');
            const passagePanel = document.getElementById('exam-passage-panel');
            const questionsHint = document.getElementById('exam-questions-hint');
            // Đề tổng hợp bắt đầu bằng phần Toán (1 câu/thẻ + sidebar như thi
            // thật); sang Đọc hiểu/Khoa học mới bật chia cột ngữ liệu trong
            // showTsaQuestion theo section của câu hiện tại.
            const startSplit = examSplitLayout && !(meta && meta.category === 'comprehensive');
            if (layout) layout.classList.toggle('is-split', startSplit);
            if (passagePanel) passagePanel.classList.toggle('hidden', !startSplit);
            const passageResizer = document.getElementById('exam-passage-resizer');
            if (passageResizer) passageResizer.classList.toggle('hidden', !startSplit);
            if (startSplit) applyExamPassageWidth(getSavedExamPassageWidth(), false);
            if (questionsHint) {
                questionsHint.textContent = startSplit
                    ? (meta.category === 'reading' ? 'Đọc văn bản bên trái' : 'Xem ngữ liệu bên trái')
                    : '';
            }
            toggleExamAnswerMenu(false);

            let stems = examData.map(q => q.content);
            examPassageGroups = [];
            examQuestionPassageGroup = [];
            examCurrentPassageGroup = -1;
            if (examSplitLayout) {
                const built = buildExamPassageGroups(examData);
                examPassageGroups = built.groups;
                examQuestionPassageGroup = built.questionGroup;
                stems = built.stems;
            }

            if(examData.length === 0) {
                container.innerHTML = '<p class="text-center text-gray-500 mt-10">Dữ liệu đề thi đang được cập nhật...</p>';
                updateExamAnswerProgress();
                return;
            }

            examData.forEach((q, index) => {
                const stem = stems[index];
                let questionHTML = `
                    <div id="question-${index + 1}" data-index="${index}" data-group="${examSplitLayout ? examQuestionPassageGroup[index] : 0}" class="exam-question-item flex items-start gap-4 mb-10 scroll-mt-6">
                        <div class="exam-q-number w-10 h-10 shrink-0 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg">${index + 1}</div>
                        <span class="hsa-q-label hidden">Câu ${index + 1}</span>
                        <div class="pt-1 flex-1 text-lg text-gray-800 w-full min-w-0">
                            <div class="mb-4 leading-relaxed">${q.type === 'drag_drop' ? buildDragDropExamHTML(q, stem) : (q.type === 'fill_blank' ? fillBlankDisplayContent(q, stem) : stem)}</div>
                `;

                if (q.type === 'true_false') {
                    questionHTML += `
                        <div class="border border-gray-200 rounded-lg overflow-hidden bg-white mt-4">
                            <table class="w-full text-left border-collapse">
                                <thead>
                                    <tr class="bg-gray-50 text-gray-600 text-sm">
                                        <th class="py-3 px-4 border-b font-semibold w-24">Mệnh đề</th>
                                        <th class="py-3 px-4 border-b font-semibold">Nội dung</th>
                                        <th class="py-3 px-4 border-b font-semibold text-center w-20">Đúng</th>
                                        <th class="py-3 px-4 border-b font-semibold text-center w-20">Sai</th>
                                    </tr>
                                </thead>
                                <tbody class="text-gray-800">
                    `;
                    q.propositions.forEach((prop, pIndex) => {
                        const char = String.fromCharCode(97 + pIndex); 
                        questionHTML += `
                                    <tr class="border-b hover:bg-gray-50">
                                        <td class="py-4 px-4 align-top font-semibold">${char})</td>
                                        <td class="py-4 px-4">${prop}</td>
                                        <td class="py-4 px-4 text-center"><div class="custom-radio" onclick="selectRadio(this, ${q.id}, ${pIndex}, 'true')"></div></td>
                                        <td class="py-4 px-4 text-center"><div class="custom-radio" onclick="selectRadio(this, ${q.id}, ${pIndex}, 'false')"></div></td>
                                    </tr>
                        `;
                    });
                    questionHTML += `</tbody></table></div>`;
                } 
                else if (q.type === 'fill_blank') {
                    const fbParts = getFillBlankCorrectParts(q);
                    if (fbParts.length > 1) {
                        const userParts = getFillBlankUserParts(q);
                        questionHTML += `<div class="mt-4 flex flex-col gap-3"><span class="font-semibold text-gray-700">Điền vào từng ô trống:</span><div class="flex flex-wrap gap-3">`;
                        fbParts.forEach((_, partIdx) => {
                            questionHTML += `
                                <label class="flex items-center gap-2">
                                    <span class="text-sm font-bold text-gray-500">Ô ${partIdx + 1}:</span>
                                    <input type="text" value="${escapeFillBlankAttr(userParts[partIdx])}" oninput="saveFillBlankPart(${q.id}, ${partIdx}, ${fbParts.length}, this.value)" class="w-44 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 font-mono" placeholder="Điền ô ${partIdx + 1}...">
                                </label>`;
                        });
                        questionHTML += `</div></div>`;
                    } else {
                        const currentVal = typeof userAnswers[q.id] === 'string' ? userAnswers[q.id] : '';
                        questionHTML += `
                        <div class="mt-4 flex flex-wrap items-center gap-3">
                            <span class="font-semibold text-gray-700">Điền đáp án:</span>
                            <input type="text" value="${escapeFillBlankAttr(currentVal)}" oninput="saveFillBlank(${q.id}, this.value)" class="w-64 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 font-mono" placeholder="Nhập giá trị...">
                        </div>
                    `;
                    }
                }
                else if (q.type === 'multiple_choice') {
                    const isHsaQ = currentExamType === 'HSA';
                    questionHTML += `<div class="${isHsaQ ? 'hsa-options' : 'grid grid-cols-1 md:grid-cols-2 gap-4 mt-4'}">`;
                    q.options.forEach((opt, optIdx) => {
                        const char = String.fromCharCode(65 + optIdx);
                        questionHTML += isHsaQ ? `
                            <button onclick="selectOption(this, ${q.id}, '${char}')" class="hsa-option">
                                <span class="hsa-opt-letter">(${char})</span><span class="hsa-radio"></span><span class="hsa-opt-text">${opt}</span>
                            </button>
                        ` : `
                            <button onclick="selectOption(this, ${q.id}, '${char}')" class="text-left py-3 px-5 border border-gray-200 rounded-xl hover:bg-blue-50 hover:border-blue-300 transition-all cursor-pointer">
                                ${opt}
                            </button>
                        `;
                    });
                    questionHTML += `</div>`;
                }
                else if (q.type === 'multiple_select') {
                    questionHTML += `<div class="text-xs font-bold text-blue-600 uppercase tracking-wider mb-3"><i class="fa-regular fa-square-check mr-1"></i> Chọn tất cả các phương án đúng</div>`;
                    questionHTML += `<div class="flex flex-col gap-3 mt-2">`;
                    q.options.forEach((opt, optIdx) => {
                        const char = String.fromCharCode(65 + optIdx);
                        questionHTML += `
                            <button type="button" onclick="toggleMultipleSelect(this, ${q.id}, '${char}')" class="flex items-center gap-3 text-left py-3 px-4 border border-gray-200 rounded-xl hover:bg-blue-50 hover:border-blue-300 transition-all cursor-pointer">
                                <span class="custom-checkbox"><i class="fa-solid fa-check text-xs hidden"></i></span>
                                <span class="flex-1">${opt}</span>
                            </button>
                        `;
                    });
                    questionHTML += `</div>`;
                }

                questionHTML += `<div class="mt-3"><button type="button" class="text-xs font-bold text-gray-400 hover:text-red-600" onclick="vlcmReportQuestion('${currentExamId}', ${q.id}, ${index + 1})">⚑ Báo lỗi câu này</button></div>`;
                questionHTML += `</div></div>`;
                container.innerHTML += questionHTML;
            });

            const questionsScroll = document.getElementById('exam-questions-scroll');
            if (questionsScroll) questionsScroll.scrollTop = 0;
            initExamPassageScrollSpy();
            if (examSplitLayout && !isComprehensiveExam()) {
                examCurrentPassageGroup = 0;
                showExamPassageGroup(0, true);
                applyExamSectionVisibility();
            } else {
                updateExamSectionNav();
            }
            updateExamAnswerProgress();

            if (window.MathJax) {
                MathJax.typesetPromise([container]).catch((err) => console.log(err.message));
            }
        }

        // --- KÉO CHỈNH ĐỘ RỘNG NỘI DUNG / DANH SÁCH CÂU HỎI ---
        const EXAM_SIDE_PANEL_DEFAULT_WIDTH = 320;
        const EXAM_SIDE_PANEL_MIN_WIDTH = 220;
        const EXAM_SIDE_PANEL_MAX_WIDTH = 560;
        const EXAM_SIDE_PANEL_STORAGE_KEY = 'vlcm_exam_side_panel_width';

        function clampExamSidePanelWidth(width, containerWidth) {
            const available = Number(containerWidth) || window.innerWidth || 1200;
            const maxByContainer = Math.max(EXAM_SIDE_PANEL_MIN_WIDTH, available - 460);
            const maxWidth = Math.min(EXAM_SIDE_PANEL_MAX_WIDTH, maxByContainer);
            return Math.round(Math.min(maxWidth, Math.max(EXAM_SIDE_PANEL_MIN_WIDTH, Number(width) || EXAM_SIDE_PANEL_DEFAULT_WIDTH)));
        }

        function applyExamSidePanelWidth(width, save = false) {
            const panels = ['exam-side-panel', 'review-side-panel']
                .map(id => document.getElementById(id))
                .filter(Boolean);
            const containerWidth = panels[0]?.parentElement?.clientWidth || window.innerWidth || 1200;
            const clampedWidth = clampExamSidePanelWidth(width, containerWidth);
            panels.forEach(panel => {
                panel.style.width = window.innerWidth >= 768 ? clampedWidth + 'px' : '';
            });
            if (save) {
                try { localStorage.setItem(EXAM_SIDE_PANEL_STORAGE_KEY, String(clampedWidth)); } catch (e) {}
            }
            return clampedWidth;
        }

        function getSavedExamSidePanelWidth() {
            try {
                const saved = parseInt(localStorage.getItem(EXAM_SIDE_PANEL_STORAGE_KEY), 10);
                if (Number.isFinite(saved)) return saved;
            } catch (e) {}
            return EXAM_SIDE_PANEL_DEFAULT_WIDTH;
        }

        function initExamLayoutResizers() {
            applyExamSidePanelWidth(getSavedExamSidePanelWidth());
            document.querySelectorAll('.exam-layout-resizer').forEach(resizer => {
                resizer.addEventListener('pointerdown', event => {
                    if (window.innerWidth < 768) return;
                    const panel = document.getElementById(resizer.dataset.resizerFor);
                    if (!panel) return;
                    event.preventDefault();
                    const layout = panel.parentElement;
                    const startX = event.clientX;
                    const startWidth = panel.getBoundingClientRect().width;
                    const containerWidth = layout?.clientWidth || window.innerWidth;
                    let currentWidth = startWidth;
                    resizer.classList.add('dragging');
                    document.body.classList.add('exam-layout-resizing');

                    const onPointerMove = moveEvent => {
                        // Kéo sang trái: cột danh sách câu hỏi to ra, nội dung nhỏ lại.
                        // Kéo sang phải: nội dung câu hỏi to ra, cột danh sách nhỏ lại.
                        currentWidth = applyExamSidePanelWidth(startWidth - (moveEvent.clientX - startX), false);
                        // applyExamSidePanelWidth tự clamp theo layout đầu tiên; clamp lại theo layout đang kéo cho chắc.
                        currentWidth = clampExamSidePanelWidth(currentWidth, containerWidth);
                        ['exam-side-panel', 'review-side-panel'].forEach(id => {
                            const item = document.getElementById(id);
                            if (item) item.style.width = currentWidth + 'px';
                        });
                    };
                    const onPointerUp = () => {
                        document.removeEventListener('pointermove', onPointerMove);
                        document.removeEventListener('pointerup', onPointerUp);
                        resizer.classList.remove('dragging');
                        document.body.classList.remove('exam-layout-resizing');
                        applyExamSidePanelWidth(currentWidth, true);
                    };
                    document.addEventListener('pointermove', onPointerMove);
                    document.addEventListener('pointerup', onPointerUp);
                });

                resizer.addEventListener('dblclick', () => {
                    applyExamSidePanelWidth(EXAM_SIDE_PANEL_DEFAULT_WIDTH, true);
                });

                resizer.addEventListener('keydown', event => {
                    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
                    event.preventDefault();
                    const panel = document.getElementById(resizer.dataset.resizerFor);
                    const currentWidth = panel ? panel.getBoundingClientRect().width : getSavedExamSidePanelWidth();
                    const nextWidth = currentWidth + (event.key === 'ArrowLeft' ? 20 : -20);
                    applyExamSidePanelWidth(nextWidth, true);
                });
            });
            window.addEventListener('resize', () => {
                applyExamSidePanelWidth(getSavedExamSidePanelWidth());
            });
        }
        initExamLayoutResizers();

        // --- THANH KÉO GIỮA CỘT VĂN BẢN VÀ CỘT CÂU HỎI (Đọc hiểu / Khoa học) ---
        // Kéo trái/phải chỉnh độ rộng hai cột trong giới hạn: văn bản tối thiểu
        // 25% và tối đa 65% (câu hỏi luôn còn tối thiểu 35%), văn bản không
        // biến mất hẳn. Nhấp đúp về mặc định. Lựa chọn lưu lại cho lần thi sau.
        const EXAM_PASSAGE_WIDTH_STORAGE_KEY = 'vlcm_exam_passage_width_pct';
        const EXAM_PASSAGE_MIN_PCT = 25;
        const EXAM_PASSAGE_MAX_PCT = 65;

        function clampExamPassageWidth(pct) {
            const value = Number(pct);
            if (!Number.isFinite(value)) return EXAM_PASSAGE_MIN_PCT;
            return Math.round(Math.min(EXAM_PASSAGE_MAX_PCT, Math.max(EXAM_PASSAGE_MIN_PCT, value)) * 10) / 10;
        }

        function applyExamPassageWidth(pct, save = false) {
            const layout = document.getElementById('exam-split-layout');
            const resizer = document.getElementById('exam-passage-resizer');
            if (pct === null || pct === undefined) {
                // Chưa chọn / nhấp đúp reset: dùng mặc định CSS (52% máy tính, 42% điện thoại).
                if (layout) layout.style.removeProperty('--exam-passage-pct');
                if (resizer) resizer.setAttribute('aria-valuenow', window.innerWidth < 768 ? '42' : '52');
                if (save) { try { localStorage.removeItem(EXAM_PASSAGE_WIDTH_STORAGE_KEY); } catch (e) {} }
                return null;
            }
            const clamped = clampExamPassageWidth(pct);
            if (layout) layout.style.setProperty('--exam-passage-pct', clamped + '%');
            if (resizer) resizer.setAttribute('aria-valuenow', String(Math.round(clamped)));
            if (save) {
                try { localStorage.setItem(EXAM_PASSAGE_WIDTH_STORAGE_KEY, String(clamped)); } catch (e) {}
            }
            return clamped;
        }

        function getSavedExamPassageWidth() {
            try {
                const saved = parseFloat(localStorage.getItem(EXAM_PASSAGE_WIDTH_STORAGE_KEY));
                if (Number.isFinite(saved)) return saved;
            } catch (e) {}
            return null;
        }

        function initExamPassageResizer() {
            const resizer = document.getElementById('exam-passage-resizer');
            const layout = document.getElementById('exam-split-layout');
            if (!resizer || !layout || resizer.dataset.passageResizerBound) return;
            resizer.dataset.passageResizerBound = '1';
            applyExamPassageWidth(getSavedExamPassageWidth(), false);

            resizer.addEventListener('pointerdown', event => {
                event.preventDefault();
                const rect = layout.getBoundingClientRect();
                const isMobile = window.innerWidth < 768;
                const padding = isMobile ? 10 : 16;
                let currentPct = getSavedExamPassageWidth();
                resizer.classList.add('dragging');
                document.body.classList.add('exam-passage-resizing');
                try { resizer.setPointerCapture(event.pointerId); } catch (e) {}

                const pctFromPointer = pointerEvent => {
                    if (isMobile) {
                        const innerHeight = Math.max(1, rect.height - padding * 2);
                        return ((pointerEvent.clientY - rect.top - padding) / innerHeight) * 100;
                    }
                    const innerWidth = Math.max(1, rect.width - padding * 2);
                    return ((pointerEvent.clientX - rect.left - padding) / innerWidth) * 100;
                };
                const onPointerMove = moveEvent => {
                    currentPct = applyExamPassageWidth(pctFromPointer(moveEvent), false);
                };
                const onPointerUp = () => {
                    document.removeEventListener('pointermove', onPointerMove);
                    document.removeEventListener('pointerup', onPointerUp);
                    document.removeEventListener('pointercancel', onPointerUp);
                    resizer.classList.remove('dragging');
                    document.body.classList.remove('exam-passage-resizing');
                    if (currentPct !== null && currentPct !== undefined) {
                        applyExamPassageWidth(currentPct, true);
                    }
                };
                // Kéo ngay tới vị trí con trỏ để cột bám theo tay.
                currentPct = applyExamPassageWidth(pctFromPointer(event), false);
                document.addEventListener('pointermove', onPointerMove);
                document.addEventListener('pointerup', onPointerUp);
                document.addEventListener('pointercancel', onPointerUp);
            });

            resizer.addEventListener('dblclick', () => {
                applyExamPassageWidth(null, true);
            });

            resizer.addEventListener('keydown', event => {
                const isMobile = window.innerWidth < 768;
                const decreaseKey = isMobile ? 'ArrowUp' : 'ArrowLeft';
                const increaseKey = isMobile ? 'ArrowDown' : 'ArrowRight';
                if (event.key !== decreaseKey && event.key !== increaseKey) return;
                event.preventDefault();
                const saved = getSavedExamPassageWidth();
                const current = saved === null ? (isMobile ? 42 : 52) : saved;
                const next = current + (event.key === decreaseKey ? -4 : 4);
                applyExamPassageWidth(next, true);
            });
        }
        initExamPassageResizer();

        // --- CHẾ ĐỘ LÀM BÀI: TOÀN MÀN HÌNH + ẨN GEMINI ---
        let isExamInProgress = false;
        let allowExamFullscreenExit = false;

        // Công tắc CHỈ dành cho tài khoản giáo viên khi quay video quảng bá:
        // bật lên thì vào thi không phóng toàn màn hình, không hiện bảng Esc.
        // Học sinh không thấy công tắc này; kể cả tự sửa localStorage cũng
        // không áp dụng vì code kiểm tra đúng email giáo viên trước khi dùng.
        const EXAM_FULLSCREEN_RECORDING_ADMIN_EMAILS = ['trhuyvan270809@gmail.com'];
        function examFullscreenRecordingAdminEmail() {
            const email = String((typeof currentSessionEmail !== 'undefined' && currentSessionEmail) || (typeof currentUser !== 'undefined' && currentUser && currentUser.email) || '').trim().toLowerCase();
            return EXAM_FULLSCREEN_RECORDING_ADMIN_EMAILS.includes(email) ? email : '';
        }
        function isExamFullscreenDisabledForRecording() {
            const email = examFullscreenRecordingAdminEmail();
            if (!email) return false;
            try {
                return localStorage.getItem('vlcm_disable_exam_fullscreen_' + email) === '1';
            } catch (error) {
                return false;
            }
        }
        function refreshExamFullscreenRecordingToggle() {
            const wrap = document.getElementById('exam-fullscreen-recording-wrap');
            const toggle = document.getElementById('exam-fullscreen-recording-toggle');
            const isAdmin = !!examFullscreenRecordingAdminEmail();
            if (wrap) wrap.classList.toggle('hidden', !isAdmin);
            if (toggle) {
                toggle.checked = isAdmin && isExamFullscreenDisabledForRecording();
                toggle.disabled = !isAdmin;
            }
            return isAdmin;
        }
        function setExamFullscreenRecordingMode(enabled) {
            const email = examFullscreenRecordingAdminEmail();
            if (!email) {
                refreshExamFullscreenRecordingToggle();
                return false;
            }
            try {
                if (enabled) localStorage.setItem('vlcm_disable_exam_fullscreen_' + email, '1');
                else localStorage.removeItem('vlcm_disable_exam_fullscreen_' + email);
            } catch (error) {}
            refreshExamFullscreenRecordingToggle();
            if (typeof showToast === 'function') {
                showToast(enabled
                    ? 'Đã bật chế độ quay video: vào thi sẽ không phóng toàn màn hình.'
                    : 'Đã tắt chế độ quay video: vào thi sẽ toàn màn hình như thi thật.');
            }
            return true;
        }

        async function enterExamFullscreen() {
            if (isExamFullscreenDisabledForRecording()) return false;
            try {
                if (document.fullscreenElement) return true;
                if (!document.documentElement.requestFullscreen) return false;
                await document.documentElement.requestFullscreen();
                return !!document.fullscreenElement;
            } catch (error) {
                return false;
            }
        }

        async function exitExamFullscreen() {
            allowExamFullscreenExit = true;
            try {
                if (document.fullscreenElement && document.exitFullscreen) {
                    await document.exitFullscreen();
                }
            } catch (error) {}
        }

        function hideExamFullscreenExitModal() {
            document.getElementById('modal-exam-fullscreen-exit')?.classList.add('hidden');
        }

        function showExamFullscreenExitModal() {
            if (isExamFullscreenDisabledForRecording()) return;
            const modal = document.getElementById('modal-exam-fullscreen-exit');
            const desc = document.getElementById('exam-fullscreen-exit-desc');
            if (!modal) return;
            const examQuestions = (typeof allExamsData !== 'undefined' && allExamsData[currentExamId]) || [];
            let answeredCount = 0;
            examQuestions.forEach(q => {
                const ans = userAnswers[q.id];
                if (!ans) return;
                if (typeof ans === 'string' && ans.trim() !== '') answeredCount++;
                else if (Array.isArray(ans) && ans.length > 0) answeredCount++;
                else if (typeof ans === 'object' && Object.keys(ans).length > 0) answeredCount++;
            });
            const total = examQuestions.length;
            const remaining = Math.max(0, total - answeredCount);
            if (desc) {
                desc.innerHTML = total > 0
                    ? `Bạn vừa thoát khỏi chế độ toàn màn hình. Bạn đã trả lời <b class="text-navy">${answeredCount}/${total}</b> câu${remaining > 0 ? ` (còn <b class="text-custom-red">${remaining}</b> câu chưa làm)` : ''}.<br>Muốn tiếp tục làm bài, hãy bấm “Tiếp tục làm bài” để quay lại phòng thi. Chỉ khi bấm “Nộp bài” bạn mới thoát khỏi bài thi.`
                    : 'Bạn vừa thoát khỏi chế độ toàn màn hình.<br>Muốn tiếp tục làm bài, hãy bấm “Tiếp tục làm bài” để quay lại phòng thi. Chỉ khi bấm “Nộp bài” bạn mới thoát khỏi bài thi.';
            }
            modal.classList.remove('hidden');
        }

        async function continueExamAfterFullscreenExit() {
            const entered = await enterExamFullscreen();
            if (entered || !document.documentElement.requestFullscreen) {
                hideExamFullscreenExitModal();
                return;
            }
            const desc = document.getElementById('exam-fullscreen-exit-desc');
            if (desc) {
                desc.innerHTML = 'Trình duyệt chưa cho quay lại toàn màn hình. Hãy bấm <b class="text-navy">“Tiếp tục làm bài”</b> lần nữa, hoặc bấm <b class="text-custom-red">“Nộp bài”</b> để kết thúc bài thi.';
            }
        }

        function submitExamFromFullscreenExit() {
            allowExamFullscreenExit = true;
            hideExamFullscreenExitModal();
            submitExam(true);
        }

        function setExamMode(active) {
            isExamInProgress = !!active;
            if (isExamInProgress) allowExamFullscreenExit = false;
            document.body.classList.toggle('exam-in-progress', isExamInProgress);
            if (isExamInProgress) {
                document.getElementById('gemini-chat-panel')?.classList.remove('active');
            } else {
                hideExamFullscreenExitModal();
                toggleExamAnswerMenu(false);
            }
        }

        // Trình duyệt luôn cho học sinh bấm Esc để thoát toàn màn hình, web không chặn được phím Esc.
        // Vì vậy ngay khi thoát toàn màn hình giữa bài thi, hiện bảng bắt chọn:
        // "Tiếp tục làm bài" (quay lại toàn màn hình) hoặc "Nộp bài" (mới được thoát).
        document.addEventListener('fullscreenchange', () => {
            if (isExamInProgress && !document.fullscreenElement && !allowExamFullscreenExit && !isExamFullscreenDisabledForRecording()) {
                showExamFullscreenExitModal();
            }
        });


        // ================= GIAO DIỆN THI HSA CHÍNH THỨC =================
        const HSA_COMBOS = [
            'Q01: LÍ - HÓA - SINH (TỰ CHỌN)',
            'Q02: LÍ - HÓA - SỬ (TỰ CHỌN)',
            'Q03: LÍ - HÓA - ĐỊA (TỰ CHỌN)',
            'Q04: LÍ - SINH - SỬ (TỰ CHỌN)',
            'Q05: LÍ - SINH - ĐỊA (TỰ CHỌN)',
            'Q06: HÓA - SINH - SỬ (TỰ CHỌN)',
            'Q07: HÓA - SINH - ĐỊA (TỰ CHỌN)',
            'Q08: SINH - SỬ - ĐỊA (TỰ CHỌN)',
            'Q09: LÍ - HÓA - TIẾNG ANH (TỰ CHỌN)',
            'Q10: LÍ - SINH - TIẾNG ANH (TỰ CHỌN)',
            'Q11: HÓA - SINH - TIẾNG ANH (TỰ CHỌN)',
            'Q12: SINH - SỬ - TIẾNG ANH (TỰ CHỌN)'
        ];
        let hsaSelectedCombo = null;
        let hsaPendingCombo = null;
        let hsaWaitTimer = null;
        let hsaExamTimerStarter = null;
        try { hsaSelectedCombo = localStorage.getItem('vlcm_hsa_combo') || null; } catch (e) {}

        function hsaExamCategory() {
            const info = (typeof examsMeta !== 'undefined') ? examsMeta.find(e => e.id === currentExamId) : null;
            return (info && info.category) || '';
        }
        function isHsaElective() {
            const c = hsaExamCategory();
            return c === 'science' || c === 'english';
        }
        function hsaSectionIndex() {
            const c = hsaExamCategory();
            if (c === 'language') return 1;
            if (c === 'science' || c === 'english') return 2;
            return 0;
        }
        function setupHsaOfficialUI(examQuestionsData) {
            const view = document.getElementById('view-active-exam');
            const isHsa = currentExamType === 'HSA';
            if (view) view.classList.toggle('hsa-official', isHsa);
            const icons = document.getElementById('hsa-section-icons');
            const strip = document.getElementById('hsa-question-strip');
            const avatar = document.getElementById('hsa-exam-avatar');
            const pill = document.getElementById('hsa-section-pill');
            const logo = document.getElementById('exam-header-logo');
            if (!isHsa) {
                if (icons) icons.classList.add('hidden');
                if (strip) strip.classList.add('hidden');
                if (avatar) avatar.classList.add('hidden');
                if (pill) pill.classList.add('hidden');
                if (logo) logo.classList.remove('hidden');
                hideHsaOverlays();
                return;
            }
            if (logo) logo.classList.add('hidden');
            const active = hsaSectionIndex();
            const names = ['Phần 1: Toán học và Xử lý số liệu', 'Phần 2: Ngôn ngữ - Văn học', 'Phần 3: Khoa học hoặc Tiếng Anh'];
            if (icons) {
                icons.classList.remove('hidden');
                icons.innerHTML = names.map((n, i) =>
                    `<span class="hsa-sec-icon${i === active ? ' active' : ''}" title="${n}">${i + 1}</span>`).join('');
            }
            if (avatar) {
                avatar.classList.remove('hidden');
                const img = document.getElementById('hsa-exam-avatar-img');
                const ini = document.getElementById('hsa-exam-avatar-initial');
                if (img && currentUser && currentUser.avatar && String(currentUser.avatar).startsWith('data:image/')) {
                    img.src = currentUser.avatar; img.classList.remove('hidden');
                    if (ini) ini.classList.add('hidden');
                } else {
                    if (img) img.classList.add('hidden');
                    if (ini) { ini.classList.remove('hidden'); ini.textContent = ((currentUser && currentUser.name) || 'V').trim().charAt(0).toUpperCase(); }
                }
            }
            if (pill) {
                const pillNames = ['TOÁN HỌC VÀ XỬ LÝ SỐ LIỆU (TƯ DUY ĐỊNH LƯỢNG)', 'NGÔN NGỮ - VĂN HỌC (TƯ DUY ĐỊNH TÍNH)', 'KHOA HỌC HOẶC TIẾNG ANH (TỰ CHỌN)'];
                pill.textContent = pillNames[active];
                pill.classList.remove('hidden');
            }
            if (strip) {
                strip.classList.remove('hidden');
                strip.innerHTML = (examQuestionsData || []).map((q, i) =>
                    `<button type="button" id="hsa-strip-${q.id}" class="hsa-strip-btn" onclick="scrollToQuestion(${i + 1})" title="Câu ${i + 1}">${i + 1}</button>`).join('');
            }
        }
        function updateHsaStripStatus(qId) {
            if (currentExamType !== 'HSA') return;
            const btn = document.getElementById('hsa-strip-' + qId);
            if (!btn) return;
            const state = getQuestionAnswerState(getQuestionById(qId));
            btn.classList.toggle('answered', state === 'complete');
            btn.classList.toggle('partial', state === 'partial');
        }

        // ================= GIAO DIỆN LÀM BÀI TSA (kiểu LABSTUDY) =================
        let tsaLabIndex = 0;
        let tsaLabQSeconds = 0;
        let tsaLabTimer = null;
        function tsaLabCode(examId) {
            let h = 0;
            const str = String(examId || '');
            for (let i = 0; i < str.length; i++) h = ((h << 5) - h + str.charCodeAt(i)) >>> 0;
            return 'TSA_' + h.toString(36).toUpperCase().padStart(5, '0').slice(-5);
        }
        function isTsaLabMode() {
            const view = document.getElementById('view-active-exam');
            return !!(view && view.classList.contains('tsa-lab'));
        }
        function initTsaSideResizer() {
            const rz = document.getElementById('tsa-side-resizer');
            const view = document.getElementById('view-active-exam');
            if (!rz || !view || rz.dataset.bound) return;
            rz.dataset.bound = '1';
            const saved = parseFloat(localStorage.getItem('vlcm_tsa_side_w') || '');
            if (Number.isFinite(saved)) view.style.setProperty('--tsa-side-w', Math.min(560, Math.max(300, saved)) + 'px');
            rz.addEventListener('pointerdown', e => {
                e.preventDefault();
                try { rz.setPointerCapture(e.pointerId); } catch (err) {}
                const move = ev => {
                    const w = Math.min(560, Math.max(300, window.innerWidth - ev.clientX));
                    view.style.setProperty('--tsa-side-w', w + 'px');
                    try { localStorage.setItem('vlcm_tsa_side_w', String(w)); } catch (err) {}
                };
                const up = () => { document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', up); };
                document.addEventListener('pointermove', move);
                document.addEventListener('pointerup', up);
            });
            rz.addEventListener('dblclick', () => { view.style.removeProperty('--tsa-side-w'); try { localStorage.removeItem('vlcm_tsa_side_w'); } catch (err) {} });
        }
        function setupTsaLabUI(examQuestionsData) {
            const view = document.getElementById('view-active-exam');
            const isTsa = currentExamType === 'TSA';
            if (view) view.classList.toggle('tsa-lab', isTsa);
            // Đọc hiểu/Khoa học: 2 cột ngữ liệu - câu hỏi + menu trượt (drawer)
            const meta = (typeof examsMeta !== 'undefined') ? examsMeta.find(e => e.id === currentExamId) : null;
            const isSplit = isTsa && meta && (meta.category === 'reading' || meta.category === 'science');
            if (view) view.classList.toggle('tsa-split', !!isSplit);
            toggleTsaDrawer(false);
            const brand = document.getElementById('tsa-lab-brand');
            const code = document.getElementById('tsa-lab-code');
            initTsaSideResizer();
            const sidebar = document.getElementById('tsa-lab-sidebar');
            const footer = document.getElementById('tsa-lab-footer');
            if (!isTsa) {
                [brand, code, sidebar, footer].forEach(el => el && el.classList.add('hidden'));
                stopTsaLabTimer();
                return;
            }
            if (brand) brand.classList.remove('hidden');
            if (code) { code.textContent = tsaLabCode(currentExamId); code.classList.remove('hidden'); }
            if (sidebar) sidebar.classList.remove('hidden');
            if (footer) footer.classList.remove('hidden');
            const nameEl = document.getElementById('tsa-lab-student-name');
            if (nameEl) nameEl.textContent = (currentUser && currentUser.name) || '';
            const grid = document.getElementById('tsa-lab-grid');
            if (grid) {
                // Đề tổng hợp: hàng nút nhảy nhanh 3 phần phía trên lưới câu.
                let sectionNav = '';
                if (isComprehensiveExam()) {
                    const firstIdx = {};
                    (examQuestionsData || []).forEach((q, i) => { if (q.section && firstIdx[q.section] === undefined) firstIdx[q.section] = i; });
                    sectionNav = '<div class="tsa-section-jump" style="grid-column:1/-1;display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">'
                        + ['math', 'reading', 'science'].filter(k => firstIdx[k] !== undefined).map((k, i) =>
                            `<button type="button" onclick="showTsaQuestion(${firstIdx[k]})" style="flex:1;padding:8px 4px;border-radius:8px;border:1px solid #ddd6fe;background:#f5f3ff;color:#5b21b6;font-weight:800;font-size:12.5px;cursor:pointer;">Phần ${i + 1}: ${TSA_SECTION_LABELS[k]}</button>`).join('')
                        + '</div>';
                }
                grid.innerHTML = sectionNav + (examQuestionsData || []).map((q, i) =>
                    `<button type="button" id="tsa-lab-btn-${q.id}" class="tsa-lab-grid-btn" onclick="showTsaQuestion(${i})" title="Câu ${i + 1}${q.section ? ' · ' + (TSA_SECTION_LABELS[q.section] || '') : ''}">${i + 1}</button>`).join('');
            }
            // Nút đánh dấu (bookmark) góc phải mỗi thẻ câu hỏi
            document.querySelectorAll('#exam-content-container .exam-question-item').forEach((item, i) => {
                const q = (examQuestionsData || [])[i];
                if (!q || item.querySelector('.tsa-lab-bookmark')) return;
                const b = document.createElement('button');
                b.type = 'button';
                b.className = 'tsa-lab-bookmark';
                b.id = 'tsa-lab-bookmark-' + q.id;
                b.title = 'Đánh dấu làm sau';
                b.innerHTML = '<i class="fa-regular fa-bookmark"></i>';
                b.onclick = (ev) => toggleMarkedQuestion(ev, q.id, i + 1);
                item.appendChild(b);
            });
            tsaLabIndex = 0;
            showTsaQuestion(0);
            startTsaLabTimer();
        }
        function showTsaQuestion(index) {
            const items = document.querySelectorAll('#exam-content-container .exam-question-item');
            if (!items.length) return;
            tsaLabIndex = Math.max(0, Math.min(items.length - 1, index));
            // Đề tổng hợp: Toán = 1 câu/thẻ + sidebar; Đọc hiểu/Khoa học =
            // chia cột ngữ liệu + drawer. Chuyển layout theo câu hiện tại.
            if (isComprehensiveExam()) {
                const examData = (typeof allExamsData !== 'undefined' && allExamsData[currentExamId]) || [];
                const section = tsaQuestionSection(examData[tsaLabIndex]);
                const wantSplit = section === 'reading' || section === 'science';
                const view = document.getElementById('view-active-exam');
                if (view) view.classList.toggle('tsa-split', wantSplit);
                const layout = document.getElementById('exam-split-layout');
                if (layout) layout.classList.toggle('is-split', wantSplit);
                const passagePanel = document.getElementById('exam-passage-panel');
                if (passagePanel) passagePanel.classList.toggle('hidden', !wantSplit);
                const passageResizer = document.getElementById('exam-passage-resizer');
                if (passageResizer) passageResizer.classList.toggle('hidden', !wantSplit);
                if (wantSplit) applyExamPassageWidth(getSavedExamPassageWidth(), false);
                const hint = document.getElementById('exam-questions-hint');
                if (hint) hint.textContent = wantSplit ? (section === 'reading' ? 'Đọc văn bản bên trái' : 'Xem ngữ liệu bên trái') : '';
                if (!wantSplit) toggleTsaDrawer(false);
            }
            const splitMode = document.getElementById('view-active-exam')?.classList.contains('tsa-split');
            const groupLabel = document.getElementById('tsa-split-group-label');
            let group = null;
            if (splitMode) {
                // Chia theo từng ngữ liệu: chỉ hiện ngữ liệu của nhóm hiện tại
                // + các câu thuộc nhóm đó ở cột phải.
                const g = examQuestionPassageGroup[tsaLabIndex];
                if (g !== undefined && examPassageGroups[g]) {
                    group = examPassageGroups[g];
                    showExamPassageGroup(g, true);
                    items.forEach(item => item.classList.toggle('hidden', parseInt(item.dataset.group, 10) !== g));
                    if (groupLabel) {
                        const range = group.start === group.end
                            ? `Câu ${group.start + 1}`
                            : `Câu ${group.start + 1}-${group.end + 1}`;
                        const secLabel = group.section ? `Phần ${['math', 'reading', 'science'].indexOf(group.section) + 1}/3 · ${TSA_SECTION_LABELS[group.section]} · ` : '';
                        groupLabel.textContent = `${secLabel}Ngữ liệu ${g + 1}/${examPassageGroups.length} · ${range}`;
                        groupLabel.classList.remove('hidden');
                    }
                } else {
                    items.forEach(item => item.classList.remove('hidden'));
                    if (groupLabel) groupLabel.classList.add('hidden');
                }
                toggleTsaDrawer(false);
            } else {
                items.forEach((item, i) => item.classList.toggle('hidden', i !== tsaLabIndex));
                if (groupLabel && isComprehensiveExam()) {
                    const examData = (typeof allExamsData !== 'undefined' && allExamsData[currentExamId]) || [];
                    const section = tsaQuestionSection(examData[tsaLabIndex]);
                    groupLabel.textContent = section
                        ? `Phần ${['math', 'reading', 'science'].indexOf(section) + 1}/3 · ${TSA_SECTION_LABELS[section]} · Câu ${tsaLabIndex + 1}/${items.length}`
                        : '';
                    groupLabel.classList.toggle('hidden', !section);
                } else if (groupLabel) groupLabel.classList.add('hidden');
                if (examSplitLayout) {
                    const g = examQuestionPassageGroup[tsaLabIndex];
                    if (g !== undefined) showExamPassageGroup(g, true);
                }
            }
            const scroll = document.getElementById('exam-questions-scroll');
            if (splitMode && group && tsaLabIndex === group.start) {
                // Đầu nhóm mới (kể cả khi Câu tiếp qua ngữ liệu tiếp theo): về đầu cột câu hỏi
                if (scroll) scroll.scrollTop = 0;
            } else if (splitMode && items[tsaLabIndex]) {
                items[tsaLabIndex].scrollIntoView({ block: 'start', behavior: 'smooth' });
            } else if (scroll) scroll.scrollTop = 0;
            tsaLabQSeconds = 0;
            renderTsaLabQTime();
            const prev = document.getElementById('tsa-lab-prev');
            const next = document.getElementById('tsa-lab-next');
            if (prev) prev.disabled = tsaLabIndex <= 0;
            if (next) next.disabled = tsaLabIndex >= items.length - 1;
            updateTsaLabStatus();
        }
        function stepTsaQuestion(delta) { showTsaQuestion(tsaLabIndex + delta); }
        function toggleTsaDrawer(open) {
            const view = document.getElementById('view-active-exam');
            if (view) view.classList.toggle('tsa-drawer-open', !!open);
        }
        function renderTsaLabQTime() {
            const el = document.getElementById('tsa-lab-qtime');
            if (el) el.textContent = Math.floor(tsaLabQSeconds / 60) + ':' + String(tsaLabQSeconds % 60).padStart(2, '0');
        }
        function startTsaLabTimer() {
            stopTsaLabTimer();
            tsaLabTimer = setInterval(() => {
                tsaLabQSeconds++;
                renderTsaLabQTime();
                // Đồng bộ đồng hồ sidebar (mm:ss) từ đồng hồ chính
                const main = document.getElementById('countdown-timer');
                const side = document.getElementById('tsa-lab-countdown');
                if (main && side) {
                    const parts = main.innerText.split(':').map(Number);
                    const total = parts.length >= 3 ? parts[0] * 3600 + parts[1] * 60 + parts[2] : (parts[0] || 0) * 60 + (parts[1] || 0);
                    const mmss = String(Math.floor(total / 60)).padStart(2, '0') + ':' + String(total % 60).padStart(2, '0');
                    side.textContent = mmss;
                    const foot = document.getElementById('tsa-lab-footer-countdown');
                    if (foot) foot.textContent = mmss;
                }
            }, 1000);
        }
        function stopTsaLabTimer() {
            if (tsaLabTimer) { clearInterval(tsaLabTimer); tsaLabTimer = null; }
        }
        function updateTsaLabStatus() {
            if (!isTsaLabMode()) return;
            const examData = (typeof allExamsData !== 'undefined' && allExamsData[currentExamId]) || [];
            let done = 0, complete = 0;
            examData.forEach((q, i) => {
                const state = getQuestionAnswerState(q);
                if (state === 'complete') { complete++; done++; }
                else if (state === 'partial') done++;
                const btn = document.getElementById('tsa-lab-btn-' + q.id);
                if (btn) {
                    btn.classList.toggle('is-done', state !== 'unanswered');
                    btn.classList.toggle('is-current', i === tsaLabIndex);
                    btn.classList.toggle('is-marked', markedQuestions.has(q.id));
                }
                const bm = document.getElementById('tsa-lab-bookmark-' + q.id);
                if (bm) {
                    const marked = markedQuestions.has(q.id);
                    bm.classList.toggle('is-marked', marked);
                    bm.innerHTML = `<i class="fa-${marked ? 'solid' : 'regular'} fa-bookmark"></i>`;
                }
            });
            const total = examData.length;
            const setText = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
            setText('tsa-lab-count-unanswered', total - done);
            setText('tsa-lab-count-done', done);
            setText('tsa-lab-count-marked', markedQuestions.size);
            setText('tsa-lab-done-count', complete + '/' + total);
            const pct = total ? Math.round(complete / total * 100) : 0;
            setText('tsa-lab-progress-pct', pct + '%');
            const fill = document.getElementById('tsa-lab-progress-fill');
            if (fill) fill.style.width = pct + '%';
        }

        function hideHsaOverlays() {
            const combo = document.getElementById('hsa-combo-overlay');
            const wait = document.getElementById('hsa-wait-overlay');
            if (combo) combo.classList.add('hidden');
            if (wait) wait.classList.add('hidden');
            if (hsaWaitTimer) { clearInterval(hsaWaitTimer); hsaWaitTimer = null; }
        }
        function showHsaComboPicker() {
            hsaPendingCombo = hsaSelectedCombo || HSA_COMBOS[0];
            const diamonds = document.getElementById('hsa-combo-diamonds');
            if (diamonds) diamonds.innerHTML = HSA_COMBOS.slice(0, 9).map(() => '<span class="hsa-diamond"></span>').join('');
            renderHsaComboList();
            document.getElementById('hsa-combo-overlay').classList.remove('hidden');
        }
        function renderHsaComboList() {
            const list = document.getElementById('hsa-combo-list');
            if (!list) return;
            list.innerHTML = HSA_COMBOS.map(c => {
                const sel = c === hsaPendingCombo;
                return `<button type="button" class="hsa-combo-row${sel ? ' selected' : ''}" onclick="pickHsaCombo('${c.replace(/'/g, "\\'")}')">${sel ? '✓ ' : ''}${c}</button>`;
            }).join('');
        }
        function pickHsaCombo(combo) {
            hsaPendingCombo = combo;
            renderHsaComboList();
        }
        function confirmHsaCombo() {
            hsaSelectedCombo = hsaPendingCombo || HSA_COMBOS[0];
            try { localStorage.setItem('vlcm_hsa_combo', hsaSelectedCombo); } catch (e) {}
            document.getElementById('hsa-combo-overlay').classList.add('hidden');
            showHsaWaitScreen();
        }
        const HSA_WAIT_SECTIONS = [
            { name: 'PHẦN 1: TOÁN HỌC VÀ XỬ LÝ SỐ LIỆU', ordinal: 'thứ nhất', scoreName: 'tư duy định lượng' },
            { name: 'PHẦN 2: NGÔN NGỮ - VĂN HỌC', ordinal: 'thứ hai', scoreName: 'tư duy định tính' },
            { name: 'PHẦN 3: KHOA HỌC HOẶC TIẾNG ANH', ordinal: 'thứ ba', scoreName: 'khoa học hoặc tiếng Anh' }
        ];
        function showHsaWaitScreen() {
            const idx = hsaSectionIndex();
            const sec = HSA_WAIT_SECTIONS[idx];
            const info = (typeof examsMeta !== 'undefined') ? examsMeta.find(e => e.id === currentExamId) : null;
            const minutes = (info && info.time) || currentExamTime || 75;
            const nameEl = document.getElementById('hsa-wait-section-name');
            const metaEl = document.getElementById('hsa-wait-meta');
            const noteEl = document.getElementById('hsa-wait-note');
            if (nameEl) nameEl.textContent = sec.name;
            if (metaEl) metaEl.innerHTML = `Thời gian hoàn thành phần thi ${sec.ordinal}: ${minutes} phút<br>Tổng điểm phần thi ${sec.scoreName}: 50 điểm`;
            if (noteEl) noteEl.textContent = `Phần ${idx + 1} tự động bắt đầu sau 120 giây. Nếu đã sẵn sàng, bạn có thể bấm nút «BẮT ĐẦU» dưới đây để bắt đầu phần thi.`;
            document.getElementById('hsa-wait-overlay').classList.remove('hidden');
            let remain = 120;
            const countEl = document.getElementById('hsa-wait-count');
            if (countEl) countEl.textContent = String(remain);
            if (hsaWaitTimer) clearInterval(hsaWaitTimer);
            hsaWaitTimer = setInterval(() => {
                remain--;
                if (countEl) countEl.textContent = String(Math.max(0, remain));
                if (remain <= 0) startHsaFromWait();
            }, 1000);
        }
        function startHsaFromWait() {
            if (hsaWaitTimer) { clearInterval(hsaWaitTimer); hsaWaitTimer = null; }
            const wait = document.getElementById('hsa-wait-overlay');
            if (wait) wait.classList.add('hidden');
            if (!hsaExamTimerStarter) return;
            const starter = hsaExamTimerStarter;
            hsaExamTimerStarter = null;
            // Intro logo trước khi vào câu hỏi; đồng hồ chỉ chạy sau intro.
            playLogoBounce(starter);
        }
        function cancelHsaWait() {
            hideHsaOverlays();
            hsaExamTimerStarter = null;
            clearInterval(soloTimerInterval);
            setExamMode(false);
            allowExamFullscreenExit = true;
            exitExamFullscreen();
            document.getElementById('view-active-exam').classList.add('hidden');
            document.getElementById('app-container').classList.remove('hidden');
            const view = document.getElementById('view-active-exam');
            if (view) view.classList.remove('hsa-official');
        }

        async function startActualExam() {
            // Chốt an toàn: câu hỏi của đề phải có mặt trước khi dựng bài thi.
            if (typeof ensureExamQuestions === 'function') await ensureExamQuestions(currentExamId);
            document.getElementById('modal-confirm').classList.add('hidden');
            setExamMode(true);
            enterExamFullscreen(); // fullscreen ngay trong cử chỉ bấm, trước intro

            const introJustPlayed = window.__vlcmIntroAt && (Date.now() - window.__vlcmIntroAt < 90000);
            const runExamIntro = (currentExamType === 'HSA' || introJustPlayed)
                ? (cb) => cb() // HSA sau màn chờ; đề lẻ intro đã chạy lúc bấm thẻ đề
                : playLogoBounce;
            runExamIntro(() => {
                document.getElementById('app-container').classList.add('hidden');
                document.getElementById('view-active-exam').classList.remove('hidden');
                
                const examInfo = examsMeta.find(e => e.id === currentExamId);
                document.getElementById('active-exam-title').innerText = examInfo.title;
                document.getElementById('exam-student-name').innerText = currentUser.name;
                
                const grid = document.getElementById('question-grid');
                grid.innerHTML = '';
                
                const examQuestionsData = allExamsData[currentExamId] || [];
                
                markedQuestions = new Set();
                examQuestionsData.forEach((q, index) => {
                    const classes = "question-grid-btn is-unanswered w-10 h-10 rounded-full text-sm font-bold flex items-center justify-center transition-colors cursor-pointer";
                    grid.innerHTML += `<button type="button" id="grid-btn-${q.id}" onclick="scrollToQuestion(${index + 1})" ondblclick="toggleMarkedQuestion(event, ${q.id}, ${index + 1})" title="Câu ${index + 1}: nhấp để tới câu, nhấp 2 lần để đánh dấu làm sau" aria-label="Câu ${index + 1}" class="${classes}">${index + 1}</button>`;
                });

                const watermark = document.getElementById('watermark-container');
                watermark.innerHTML = '';
                for(let i=0; i<30; i++) {
                    watermark.innerHTML += `<span class="watermark-text">${currentUser.name} - ${currentSessionEmail}</span>`;
                }

                document.getElementById('countdown-timer').innerText = currentExamType === 'HSA'
                    ? String(currentExamTime).padStart(2, '0') + ':00'
                    : String(Math.floor(currentExamTime / 60)).padStart(2, '0') + ':' + String(currentExamTime % 60).padStart(2, '0') + ':00';
                setupHsaOfficialUI(examQuestionsData);
                renderExamContainer(examQuestionsData);
                setupTsaLabUI(examQuestionsData);

                const beginExamTimer = () => {
                let timer = currentExamTime * 60;
                clearInterval(soloTimerInterval);
                soloTimerInterval = setInterval(() => {
                    let h = Math.floor(timer / 3600);
                    let m = Math.floor((timer % 3600) / 60);
                    let s = timer % 60;
                    document.getElementById('countdown-timer').innerText = currentExamType === 'HSA'
                        ? `${String(h * 60 + m).padStart(2, '0')}:${s < 10 ? '0'+s : s}`
                        : `${h < 10 ? '0'+h : h}:${m < 10 ? '0'+m : m}:${s < 10 ? '0'+s : s}`;
                    if (--timer < 0) {
                        clearInterval(soloTimerInterval);
                        alert("Hết giờ làm bài!");
                        submitExam(true);
                    }
                }, 1000);
                };
                if (currentExamType === 'HSA') {
                    // Màn hình chờ (và chọn tổ hợp nếu phần tự chọn) trước,
                    // đồng hồ chỉ chạy khi vào màn hình câu hỏi.
                    hsaExamTimerStarter = beginExamTimer;
                    if (isHsaElective()) showHsaComboPicker();
                    else showHsaWaitScreen();
                } else {
                    beginExamTimer();
                }
            });
        }

        // LƯU ĐÁP ÁN CHO 3 DẠNG CÂU HỎI
        function saveFillBlank(qId, value) {
            userAnswers[qId] = value.trim();
            updateQuestionGridStatus(qId, value.trim() !== "");
        }

        function selectOption(btn, qId, char) {
            const siblings = btn.parentElement.querySelectorAll('button');
            siblings.forEach(b => b.classList.remove('bg-blue-50', 'border-blue-500', 'text-blue-700', 'ring-2', 'ring-blue-200', 'hsa-opt-selected'));
            btn.classList.add('bg-blue-50', 'border-blue-500', 'text-blue-700', 'ring-2', 'ring-blue-200', 'hsa-opt-selected');
            
            userAnswers[qId] = char;
            updateQuestionGridStatus(qId, true);
        }
        function toggleMultipleSelect(btn, qId, char) {
            if (!Array.isArray(userAnswers[qId])) userAnswers[qId] = [];

            const box = btn.querySelector('.custom-checkbox');
            const icon = box.querySelector('i');
            const idx = userAnswers[qId].indexOf(char);

            if (idx > -1) {
                // Bỏ chọn
                userAnswers[qId].splice(idx, 1);
                btn.classList.remove('bg-blue-50', 'border-blue-500', 'text-blue-800', 'ring-2', 'ring-blue-200');
                box.classList.remove('checked');
                icon.classList.add('hidden');
            } else {
                // Chọn thêm
                userAnswers[qId].push(char);
                btn.classList.add('bg-blue-50', 'border-blue-500', 'text-blue-800', 'ring-2', 'ring-blue-200');
                box.classList.add('checked');
                icon.classList.remove('hidden');
            }

            updateQuestionGridStatus(qId, userAnswers[qId].length > 0);
        }

        function isMultipleSelectCorrect(userArr, correctArr) {
            if (!Array.isArray(userArr) || !Array.isArray(correctArr)) return false;
            if (userArr.length !== correctArr.length) return false;
            const s1 = [...userArr].sort();
            const s2 = [...correctArr].sort();
            return s1.every((v, i) => v === s2[i]);
        }

        function selectRadio(element, qId, pIndex, value) {
            const tr = element.closest('tr');
            tr.querySelectorAll('.custom-radio').forEach(r => r.classList.remove('selected'));
            element.classList.add('selected');
            
            if(!userAnswers[qId]) userAnswers[qId] = {};
            userAnswers[qId][pIndex] = value;
            updateQuestionGridStatus(qId, true);
        }

        function getQuestionAnswerState(q) {
            if (!q) return 'unanswered';
            const answer = userAnswers[q.id];

            if (q.type === 'true_false') {
                const total = Array.isArray(q.propositions) && q.propositions.length > 0
                    ? q.propositions.length
                    : Object.keys(q.correctAnswer || {}).length;
                if (!answer || typeof answer !== 'object' || total === 0) return 'unanswered';
                let answered = 0;
                for (let i = 0; i < total; i++) {
                    if (answer[i] === 'true' || answer[i] === 'false') answered++;
                }
                if (answered === 0) return 'unanswered';
                return answered < total ? 'partial' : 'complete';
            }

            if (q.type === 'drag_drop') {
                let total = Array.isArray(q.correctAnswer) ? q.correctAnswer.length : 0;
                if (total === 0) {
                    const slotNumbers = [...String(q.content || '').matchAll(/\[(\d+)\]/g)].map(m => parseInt(m[1], 10));
                    total = slotNumbers.length ? Math.max(...slotNumbers) : 0;
                }
                if (!answer || typeof answer !== 'object' || total === 0) return 'unanswered';
                let answered = 0;
                for (let i = 0; i < total; i++) {
                    if (answer[i] !== undefined && answer[i] !== null && String(answer[i]).trim() !== '') answered++;
                }
                if (answered === 0) return 'unanswered';
                return answered < total ? 'partial' : 'complete';
            }

            if (q.type === 'fill_blank') {
                const total = getFillBlankCorrectParts(q).length;
                if (total > 1) {
                    const filled = getFillBlankUserParts(q).filter(x => x.trim() !== '').length;
                    if (filled === 0) return 'unanswered';
                    return filled < total ? 'partial' : 'complete';
                }
                return typeof answer === 'string' && answer.trim() !== '' ? 'complete' : 'unanswered';
            }

            if (q.type === 'multiple_select') {
                return Array.isArray(answer) && answer.length > 0 ? 'complete' : 'unanswered';
            }

            return typeof answer === 'string' && answer.trim() !== '' ? 'complete' : 'unanswered';
        }

        function updateQuestionGridStatus(qId) {
            const btn = document.getElementById(`grid-btn-${qId}`);
            if (!btn) return;
            const q = getQuestionById(qId);
            const state = getQuestionAnswerState(q);
            const isMarked = markedQuestions.has(qId);
            btn.classList.remove(
                'bg-gray-100', 'text-gray-600', 'bg-red-600', 'text-white',
                'is-unanswered', 'is-partial', 'is-complete', 'is-marked'
            );
            btn.classList.add('is-' + state);
            btn.classList.toggle('is-marked', isMarked);
            const questionNumber = btn.textContent.trim();
            const stateLabel = state === 'partial'
                ? 'đang làm dở, chưa trả lời đủ'
                : (state === 'complete' ? 'đã trả lời đủ' : 'chưa làm');
            btn.title = `Câu ${questionNumber}: ${stateLabel}${isMarked ? ', đã đánh dấu làm sau' : ''}. Nhấp 2 lần để ${isMarked ? 'bỏ đánh dấu' : 'đánh dấu làm sau'}.`;
            btn.setAttribute('aria-label', btn.title);
            updateHsaStripStatus(qId);
            updateTsaLabStatus();
            updateExamAnswerProgress();
        }

        function toggleMarkedQuestion(event, qId, questionNumber) {
            if (event) {
                event.preventDefault();
                event.stopPropagation();
            }
            if (markedQuestions.has(qId)) markedQuestions.delete(qId);
            else markedQuestions.add(qId);
            updateQuestionGridStatus(qId);
        }

        let questionScrollAnimId = null;

        function fastSmoothScroll(container, targetEl, duration = 320, topOffset = 24) {
            if (!container || !targetEl) return;
            if (questionScrollAnimId) cancelAnimationFrame(questionScrollAnimId);

            const startTop = container.scrollTop;
            const containerRect = container.getBoundingClientRect();
            const targetRect = targetEl.getBoundingClientRect();
            const maxScroll = container.scrollHeight - container.clientHeight;
            const targetTop = Math.max(0, Math.min(maxScroll, startTop + (targetRect.top - containerRect.top) - topOffset));
            const distance = targetTop - startTop;

            if (Math.abs(distance) < 2) return;

            const startTime = performance.now();
            const stopOnUserScroll = () => {
                if (questionScrollAnimId) {
                    cancelAnimationFrame(questionScrollAnimId);
                    questionScrollAnimId = null;
                }
            };
            container.addEventListener('wheel', stopOnUserScroll, { once: true, passive: true });
            container.addEventListener('touchstart', stopOnUserScroll, { once: true, passive: true });

            function step(now) {
                const progress = Math.min((now - startTime) / duration, 1);
                // Hiệu ứng easeOutCubic: trượt nhanh lúc đầu, hãm êm khi tới đúng câu
                const eased = 1 - Math.pow(1 - progress, 3);
                container.scrollTop = startTop + distance * eased;

                if (progress < 1) {
                    questionScrollAnimId = requestAnimationFrame(step);
                } else {
                    questionScrollAnimId = null;
                }
            }

            questionScrollAnimId = requestAnimationFrame(step);
        }

        function scrollToQuestion(index) {
            if (isTsaLabMode()) { showTsaQuestion(index - 1); return; }
            const questionElement = document.getElementById('question-' + index);
            const scrollContainer = document.getElementById('exam-questions-scroll');
            // Nhảy câu từ menu: menu VẪN MỞ (chỉ đóng khi bấm nút menu lần nữa
            // hoặc dấu X), cột trái đổi đúng văn bản của câu.
            const groupIndex = examQuestionPassageGroup[index - 1];
            if (examSplitLayout && groupIndex !== undefined && groupIndex !== examCurrentPassageGroup) {
                // Câu thuộc phần khác: chuyển sang phần đó rồi mới nhảy tới câu.
                goToExamSection(groupIndex, index - 1);
                return;
            }
            fastSmoothScroll(scrollContainer, questionElement, 320, 24);
        }

        // --- CHUẨN HÓA SO SÁNH ĐÁP ÁN ĐIỀN KHUYẾT ---
        function normalizeBlankAnswer(val) {
            if (typeof val !== 'string') return '';
            return val.split(';').map(part => part
                .trim()
                .replace(/\s+/g, ' ')
                .replace(/,/g, '.')
                .replace(/[.]+$/, '')
                .trim()
                .toLowerCase()
            ).join('; ');
        }

        function isFillBlankMatch(userVal, correctVal) {
            if (!userVal) return false;
            return normalizeBlankAnswer(userVal) === normalizeBlankAnswer(correctVal);
        }


        // --- CHẤM ĐIỂM TSA THEO NĂNG LỰC (tham số nội bộ, không hiển thị) ---
        function vlcmItemWeight(q, index, total) {
            const content = String(q.content || '');
            const plain = content.replace(/<[^>]*>/g, ' ');
            let w = 0;
            const typeW = { multiple_choice: 0, true_false: 0.35, fill_blank: 0.55, drag_drop: 0.45, multiple_select: 0.65 };
            w += typeW[q.type] || 0.2;
            w += total > 1 ? (index / (total - 1) - 0.5) * 0.9 : 0;
            w += Math.min(0.7, Math.max(0, (plain.length - 140) / 900));
            const optLen = (q.options || []).join(' ').length + (q.propositions || []).join(' ').length;
            w += Math.min(0.45, optLen / 1400);
            if (/<img|<table/i.test(content)) w += 0.35;
            const formulas = (content.match(/\$/g) || []).length / 2;
            w += Math.min(0.5, formulas * 0.09);
            if (/không đúng|không phải|sai|ngoại trừ/i.test(plain)) w += 0.18;
            return w;
        }
        function vlcmSubResponses(q) {
            const ans = userAnswers[q.id];
            if (q.type === 'true_false' && Array.isArray(q.propositions)) {
                return q.propositions.map((_, i) => (ans && ans[i] === q.correctAnswer[i]) ? 1 : 0);
            }
            if (q.type === 'drag_drop' && Array.isArray(q.correctAnswer)) {
                return q.correctAnswer.map((c, i) => (ans && ans[i] === c) ? 1 : 0);
            }
            if (q.type === 'fill_blank' && String(q.correctAnswer || '').includes(';')) {
                const parts = String(q.correctAnswer).split(';');
                const given = String(ans || '').split(';');
                return parts.map((c, i) => isFillBlankMatch((given[i] || '').trim(), c.trim()) ? 1 : 0);
            }
            if (q.type === 'multiple_choice') return [ans === q.correctAnswer ? 1 : 0];
            if (q.type === 'fill_blank') return [isFillBlankMatch(ans, q.correctAnswer) ? 1 : 0];
            if (q.type === 'multiple_select') return [isMultipleSelectCorrect(ans, q.correctAnswer) ? 1 : 0];
            return [0];
        }
        function vlcmCalibratedSectionScore(questions, maxScore) {
            const items = [];
            questions.forEach((q, qi) => {
                const base = vlcmItemWeight(q, qi, questions.length);
                vlcmSubResponses(q).forEach((x, si, arr) => {
                    items.push({ x, raw: base + (arr.length > 1 ? (si - (arr.length - 1) / 2) * 0.12 : 0) });
                });
            });
            if (!items.length) return 0;
            const mean = items.reduce((a, i) => a + i.raw, 0) / items.length;
            const sd = Math.sqrt(items.reduce((a, i) => a + (i.raw - mean) ** 2, 0) / items.length) || 1;
            items.forEach(i => { i.b = Math.max(-1.8, Math.min(1.8, ((i.raw - mean) / sd) * 1.05)); });
            const bMean = items.reduce((a, i) => a + i.b, 0) / items.length;
            items.forEach(i => { i.b = Math.max(-1.8, Math.min(1.8, i.b - bMean)); i.a = 1 + 0.12 * i.b; });
            let ability = 0;
            const priorVar = 2.25;
            for (let iter = 0; iter < 60; iter++) {
                let grad = -ability / priorVar, info = 1 / priorVar;
                items.forEach(i => {
                    const pr = 1 / (1 + Math.exp(-i.a * (ability - i.b)));
                    grad += i.a * (i.x - pr);
                    info += i.a * i.a * pr * (1 - pr);
                });
                const step = grad / info;
                ability = Math.max(-4, Math.min(4, ability + step));
                if (Math.abs(step) < 1e-7) break;
            }
            const score = maxScore / (1 + Math.exp(-ability));
            return Math.round(Math.max(0, Math.min(maxScore, score)) * 10) / 10;
        }

        // --- CHẤM ĐIỂM TỰ ĐỘNG CHUẨN THANG 10 CHO TỪNG MÔN ---
        function calculateScore() {
            let totalScore = 0;
            const examQuestionsData = allExamsData[currentExamId] || [];
            let totalQuestions = examQuestionsData.length;
            let correctCount = 0;

            if(totalQuestions === 0) return { score: 0, correct: 0, total: 0 };

            let fillBlankPoint = 0.5;
            if (currentExamType === 'THPT') {
                const mcCount = examQuestionsData.filter(q => q.type === 'multiple_choice').length;
                const fbCount = examQuestionsData.filter(q => q.type === 'fill_blank').length;
                if (mcCount === 18 && fbCount === 6) {
                    fillBlankPoint = 0.25;
                } else if (mcCount === 15 && fbCount === 5) {
                    fillBlankPoint = 0.45;
                }
            }

            examQuestionsData.forEach(q => {
                let isFullyCorrect = false;

                if (q.type === 'multiple_choice') {
                    if (userAnswers[q.id] === q.correctAnswer) {
                        isFullyCorrect = true;
                        if (currentExamType === 'THPT') totalScore += 0.25;
                    }
                } 
                else if (q.type === 'fill_blank') {
                    if (isFillBlankMatch(userAnswers[q.id], q.correctAnswer)) {
                        isFullyCorrect = true;
                        if (currentExamType === 'THPT') totalScore += fillBlankPoint;
                    }
                } 
                else if (q.type === 'true_false') {
                    let correctProps = 0;
                    if (userAnswers[q.id]) {
                        for (let i = 0; i < q.propositions.length; i++) {
                            if (userAnswers[q.id][i] === q.correctAnswer[i]) correctProps++;
                        }
                    }
                    
                    if (currentExamType === 'THPT') {
                        if (correctProps === 1) totalScore += 0.1;
                        else if (correctProps === 2) totalScore += 0.25;
                        else if (correctProps === 3) totalScore += 0.5;
                        else if (correctProps === 4) {
                            totalScore += 1.0;
                            isFullyCorrect = true;
                        }
                    } else {
                        if (correctProps === q.propositions.length) isFullyCorrect = true;
                    }
                }
                // === PHẦN THÊM MỚI CHO DẠNG KÉO THẢ ===
                else if (q.type === 'drag_drop') {
                    let correctSlots = 0;
                    const totalSlots = q.correctAnswer.length;
                    if (userAnswers[q.id]) {
                        for (let i = 0; i < totalSlots; i++) {
                            if (userAnswers[q.id][i] === q.correctAnswer[i]) correctSlots++;
                        }
                    }
                    if (correctSlots === totalSlots) {
                        isFullyCorrect = true;
                        if (currentExamType === 'THPT') totalScore += 1.0;
                    }
                }
                else if (q.type === 'multiple_select') {
                    if (isMultipleSelectCorrect(userAnswers[q.id], q.correctAnswer)) {
                        isFullyCorrect = true;
                        if (currentExamType === 'THPT') totalScore += 0.25;
                    }
                }

                if (isFullyCorrect) correctCount++;
            });

            let scoreScale = null;
            if (currentExamType === 'TSA') {
                const meta = examsMeta.find(e => e.id === currentExamId) || {};
                if (meta.category === 'comprehensive') {
                    // Đề tổng hợp thang 100 = Toán 40 + Đọc hiểu 20 + Khoa học 40,
                    // chuẩn hóa từng phần như đề lẻ.
                    scoreScale = 100;
                    totalScore = Math.round((
                        vlcmCalibratedSectionScore(examQuestionsData.filter(q => q.section === 'math'), 40)
                        + vlcmCalibratedSectionScore(examQuestionsData.filter(q => q.section === 'reading'), 20)
                        + vlcmCalibratedSectionScore(examQuestionsData.filter(q => q.section === 'science'), 40)
                    ) * 10) / 10;
                } else {
                    scoreScale = meta.category === 'reading' ? 20 : 40;
                    totalScore = vlcmCalibratedSectionScore(examQuestionsData, scoreScale);
                }
            } else if (currentExamType === 'HSA') {
                totalScore = correctCount;
            }

            return {
                score: currentExamType === 'THPT' ? totalScore.toFixed(2) : totalScore,
                correct: correctCount,
                total: totalQuestions,
                scoreScale: scoreScale
            };
        }
function openSubmitModal() {
            const examQuestions = allExamsData[currentExamId] || [];
            let answeredCount = 0;
            examQuestions.forEach(q => {
                const ans = userAnswers[q.id];
                if (!ans) return;
                if (typeof ans === 'string' && ans.trim() !== '') answeredCount++;
                else if (Array.isArray(ans) && ans.length > 0) answeredCount++;
                else if (typeof ans === 'object' && Object.keys(ans).length > 0) answeredCount++;
            });

            const total = examQuestions.length;
            const remaining = total - answeredCount;
            const descEl = document.getElementById('submit-confirm-desc');
            const isHsaSubmit = currentExamType === 'HSA';
            const modalBox = document.getElementById('submit-confirm-box');
            if (modalBox) modalBox.classList.toggle('hsa-submit-box', isHsaSubmit);
            const titleEl = document.getElementById('submit-confirm-title');
            const iconEl = document.getElementById('submit-confirm-icon');
            const yesBtn = document.getElementById('submit-confirm-yes');
            const noBtn = document.getElementById('submit-confirm-no');
            if (isHsaSubmit) {
                if (titleEl) titleEl.textContent = 'Kết thúc phần thi?';
                if (iconEl) iconEl.classList.add('hidden');
                if (yesBtn) yesBtn.textContent = 'Có';
                if (noBtn) noBtn.textContent = 'Không';
                const unanswered = examQuestions
                    .map((q, i) => getQuestionAnswerState(q) === 'complete' ? null : i + 1)
                    .filter(n => n !== null);
                if (descEl) {
                    descEl.innerHTML = (unanswered.length
                        ? `<span class="hsa-unanswered-list">Bạn chưa làm câu: ${unanswered.join(', ')}</span><br>`
                        : '')
                        + 'Khi đã kết thúc phần thi, bạn sẽ không quay lại phần thi được nữa.<br>Bạn chắc chắn KẾT THÚC phần thi này?';
                }
                document.getElementById('modal-submit-confirm').classList.remove('hidden');
                return;
            }
            if (titleEl) titleEl.textContent = 'Xác nhận nộp bài?';
            if (iconEl) iconEl.classList.remove('hidden');
            if (yesBtn) yesBtn.textContent = 'Xác nhận nộp';
            if (noBtn) noBtn.textContent = 'Hủy';
            if (descEl) {
                descEl.innerHTML = remaining > 0
                    ? `Bạn đã trả lời <b class="text-navy">${answeredCount}/${total}</b> câu (còn <b class="text-custom-red">${remaining}</b> câu chưa làm).<br>Hệ thống sẽ bắt đầu chấm điểm ngay sau khi nộp.`
                    : `Bạn đã hoàn thành đủ <b class="text-green-600">${total}/${total}</b> câu hỏi.<br>Bạn có chắc chắn muốn nộp bài và chấm điểm không?`;
            }

            document.getElementById('modal-submit-confirm').classList.remove('hidden');
        }

        function closeSubmitModal() {
            const modal = document.getElementById('modal-submit-confirm');
            if (modal) modal.classList.add('hidden');
        }

        function confirmSubmitExam() {
            closeSubmitModal();
            submitExam(true);
        }
        async function submitExam(forceSubmit = false) {
            // Đang ở màn chuyển môn của bài thi ghép 3 môn: không nộp lại môn cũ.
            if (typeof tsaComboAwaitingNext === 'function' && tsaComboAwaitingNext()) {
                allowExamFullscreenExit = false;
                hideExamFullscreenExitModal();
                if (typeof showTsaComboTransition === 'function') showTsaComboTransition(false);
                return;
            }
            if (typeof comboExamAwaitingNext === 'function' && comboExamAwaitingNext()) {
                allowExamFullscreenExit = false;
                hideExamFullscreenExitModal();
                if (typeof showComboTransition === 'function') showComboTransition(false);
                return;
            }
            if (!forceSubmit) {
                openSubmitModal();
                return;
            }
            closeSubmitModal();
            if (forceSubmit) {
                allowExamFullscreenExit = true;
                hideExamFullscreenExitModal();
                clearInterval(soloTimerInterval);
                stopTsaLabTimer();
                
                let timeRemainingStr = document.getElementById('countdown-timer').innerText;
                let parts = timeRemainingStr.split(':');
                let secondsRemaining = parts.length >= 3
                    ? (+parts[0]) * 3600 + (+parts[1]) * 60 + (+parts[2])
                    : (+parts[0]) * 60 + (+parts[1] || 0);
                let timeSpent = Math.max(0, totalExamTime - secondsRemaining);
                
                let m = Math.floor(timeSpent / 60);
                let s = timeSpent % 60;
                let timeFormatted = `${m < 10 ? '0'+m : m}:${s < 10 ? '0'+s : s}`;

                const result = calculateScore();
                const accuracy = result.total > 0 ? ((result.correct / result.total) * 100).toFixed(1) : 0;

                // --- TĂNG CHUỖI HỌC TẬP ---
                // Tính theo ngày địa phương của học sinh (toISOString là giờ
                // UTC, học lúc 0h-7h sáng ở Việt Nam sẽ bị lệch sang hôm trước).
                // Chỉ nối chuỗi khi hôm qua cũng học; nghỉ cách ngày thì
                // bắt đầu lại từ 1 thay vì cộng dồn vô hạn.
                const nowLocal = new Date();
                const pad2 = (n) => String(n).padStart(2, '0');
                const todayStr = `${nowLocal.getFullYear()}-${pad2(nowLocal.getMonth() + 1)}-${pad2(nowLocal.getDate())}`;
                if (currentUser.lastExamDate !== todayStr) {
                    const yesterday = new Date(nowLocal.getFullYear(), nowLocal.getMonth(), nowLocal.getDate() - 1);
                    const yesterdayStr = `${yesterday.getFullYear()}-${pad2(yesterday.getMonth() + 1)}-${pad2(yesterday.getDate())}`;
                    currentUser.streak = currentUser.lastExamDate === yesterdayStr
                        ? (currentUser.streak || 0) + 1
                        : 1;
                    currentUser.lastExamDate = todayStr;
                    showToast(`🔥 Tuyệt vời! Bạn đã đạt chuỗi ${currentUser.streak} ngày!`);
                    if (typeof vlcmStreakMilestone === 'function') vlcmStreakMilestone(currentUser.streak);
                    renderStreakUI();
                    // Lưu chuỗi lên máy + Firebase ngay, không thì đăng nhập
                    // lại bị bản cloud cũ (0/1 ngày) ghi đè mất chuỗi thật.
                    try {
                        let users = JSON.parse(localStorage.getItem('yaecute_users') || '{}') || {};
                        users[currentSessionEmail] = Object.assign({}, users[currentSessionEmail] || {}, currentUser);
                        localStorage.setItem('yaecute_users', JSON.stringify(users));
                    } catch (e) {}
                    try {
                        const key = typeof vlcmSafeKey === 'function' ? vlcmSafeKey(currentSessionEmail) : currentSessionEmail.replace(/[.#$\[\]]/g, '_');
                        fetch(`${FIREBASE_DB_URL}/users/${encodeURIComponent(key)}.json`, {
                            method: 'PATCH', headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ streak: currentUser.streak, lastExamDate: currentUser.lastExamDate })
                        }).catch(() => {});
                    } catch (e) {}
                    }

                // --- LƯU LỊCH SỬ LÀM BÀI ---
                // Khôi phục bài cũ của đúng tài khoản từ máy trước khi
                // thêm bài mới, tránh phiên hiện tại đang thiếu lịch sử
                // rồi ghi đè mất các bài trước.
                if (!window.__vlcmHomeworkMode) {
                if (typeof rehydrateExamHistoryFromLocal === 'function') rehydrateExamHistoryFromLocal();
                if (!currentUser.examHistory) {
                    currentUser.examHistory = [];
                }
                
                const submittedMeta = examsMeta.find(e => e.id === currentExamId) || {};
                const historyPartStats = {};
                const historyTopicStats = {};
                const topicContext = {
                    type: currentExamType,
                    subject: submittedMeta.subject || submittedMeta.category || null,
                    category: submittedMeta.category || null
                };
                (allExamsData[currentExamId] || []).forEach(q => {
                    if (!historyPartStats[q.type]) historyPartStats[q.type] = { correct: 0, total: 0 };
                    historyPartStats[q.type].total++;
                    const isCorrect = checkQuestionCorrectness(q);
                    if (isCorrect) historyPartStats[q.type].correct++;
                    // Lưu đúng/sai theo chuyên đề để Đánh giá lực học nhận xét
                    // cụ thể (yếu Hàm số, Este, Vật lí nhiệt...) kể cả khi đề
                    // bị xóa khỏi kho sau này.
                    if (typeof classifyQuestionTopic === 'function') {
                        const topic = classifyQuestionTopic(q, topicContext);
                        if (topic) {
                            if (!historyTopicStats[topic.id]) {
                                historyTopicStats[topic.id] = {
                                    label: topic.label, tip: topic.tip, correct: 0, total: 0,
                                    type: currentExamType,
                                    subject: topicContext.subject,
                                    subjectLabel: submittedMeta.subjectLabel || null
                                };
                            }
                            historyTopicStats[topic.id].total++;
                            if (isCorrect) historyTopicStats[topic.id].correct++;
                        }
                    }
                });
                currentUser.examHistory.unshift({
                    id: Date.now(),
                    examId: currentExamId,
                    subject: submittedMeta.subject || null,
                    sbd: currentUser.sbd || null,
                    examName: document.getElementById('active-exam-title').innerText,
                    tsaComboId: (typeof tsaComboSession !== 'undefined' && tsaComboSession) ? tsaComboSession.id : null,
                    type: currentExamType,
                    hsaCombo: currentExamType === 'HSA' ? (hsaSelectedCombo || null) : null,
                    score: result.score,
                    scoreScale: result.scoreScale || null,
                    mockExamId: window.__vlcmMockExam ? window.__vlcmMockExam.mockExamId : null,
                    resultReleaseAt: window.__vlcmMockExam ? (window.__vlcmMockExam.resultReleaseAt || 0) : null,
                    total: result.total,
                    correct: result.correct,
                    partStats: historyPartStats,
                    topicStats: historyTopicStats,
                    timeSpent: timeFormatted,
                    savedAnswers: JSON.parse(JSON.stringify(userAnswers)),
                    date: new Date().toLocaleDateString('vi-VN') + ' ' + new Date().toLocaleTimeString('vi-VN', {hour: '2-digit', minute:'2-digit'})
                });

                try {
                    let users = JSON.parse(localStorage.getItem('yaecute_users') || '{}') || {};
                    const existingLocalUser = users[currentSessionEmail] || {};
                    users[currentSessionEmail] = Object.assign({}, existingLocalUser, currentUser);
                    localStorage.setItem('yaecute_users', JSON.stringify(users));
                } catch (e) {
                    // Máy đầy bộ nhớ không được làm hỏng bài vừa nộp;
                    // lịch sử vẫn còn trong phiên và được đẩy lên Firebase.
                }
                recordScoreSummary(currentUser.examHistory[0]);
                if (typeof persistExamHistoryToFirebase === 'function') persistExamHistoryToFirebase();

                }
                // Khảo thí chờ chấm IRT: chưa tới ngày công bố thì màn hình
                // kết quả không hiện điểm/số câu đúng/xem đáp án.
                const mockAwaitingIrt = typeof vlcmMockResultHidden === 'function' && vlcmMockResultHidden(window.__vlcmMockExam);
                const mockReleaseAt = window.__vlcmMockExam ? (window.__vlcmMockExam.resultReleaseAt || 0) : 0;
                window.__vlcmResultAwaitingIrt = !!mockAwaitingIrt;
                // Khảo thí (đề đơn HSA/THPT): ghi điểm vào bảng xếp hạng kỳ thi
                if (window.__vlcmMockExam && !window.__vlcmMockExam.combo && typeof vlcmMockExamRecordResult === 'function') {
                    vlcmMockExamRecordResult({ score: result.score, correct: result.correct, total: result.total, timeSec: timeSpent });
                }
                // Bài thi ghép 3 môn: chuyển môn tiếp theo / hiện kết quả tổ hợp
                // thay cho bảng kết quả một môn.
                if (typeof handleTsaComboPartSubmitted === 'function' && handleTsaComboPartSubmitted(result)) {
                    return;
                }
                // Khảo thí TSA ghép 3 phần: nộp phần cuối xong mới ghi tổng điểm
                if (window.__vlcmMockExam && window.__vlcmMockExam.combo && window.__tsaComboResult && typeof vlcmMockExamRecordResult === 'function') {
                    const comboParts = window.__tsaComboResult.parts || [];
                    vlcmMockExamRecordResult({
                        score: window.__tsaComboResult.totalScore,
                        correct: comboParts.reduce((a, p) => a + (p.correct || 0), 0),
                        total: comboParts.reduce((a, p) => a + (p.total || 0), 0),
                        parts: comboParts.map(p => ({ key: p.key, label: p.label, correct: p.correct || 0, total: p.total || 0, score: p.score || 0 })),
                        timeSec: Math.max(0, Math.round((Date.now() - (window.__vlcmMockExam.startedAt || Date.now())) / 1000))
                    });
                }
                if (typeof handleComboPartSubmitted === 'function' && handleComboPartSubmitted(result)) {
                    return;
                }

                document.getElementById('view-active-exam').classList.add('hidden');
                document.getElementById('view-exam-result').classList.remove('hidden');
                setExamMode(false);
                exitExamFullscreen();

                document.getElementById('result-exam-title').innerText = document.getElementById('active-exam-title').innerText;
                document.getElementById('result-student-name').innerText = currentUser.name || '—';
                const resultSbd = document.getElementById('result-student-sbd');
                if (resultSbd) resultSbd.innerText = currentUser.sbd || '—';
                document.getElementById('result-student-account').innerText = currentSessionEmail || '—';
                document.getElementById('result-exam-date').innerText = new Date().toLocaleDateString('vi-VN', {day: '2-digit', month: '2-digit', year: 'numeric'});
                const resultAvatarImg = document.getElementById('result-avatar-img');
                const resultAvatarInitial = document.getElementById('result-avatar-initial');
                if (resultAvatarImg && currentUser.avatar && String(currentUser.avatar).startsWith('data:image/')) {
                    resultAvatarImg.src = currentUser.avatar;
                    resultAvatarImg.classList.remove('hidden');
                    if (resultAvatarInitial) resultAvatarInitial.classList.add('hidden');
                } else {
                    if (resultAvatarImg) resultAvatarImg.classList.add('hidden');
                    if (resultAvatarInitial) {
                        resultAvatarInitial.classList.remove('hidden');
                        resultAvatarInitial.innerText = ((currentUser.name || 'V').trim().charAt(0) || 'V').toUpperCase();
                    }
                }
                const resultNow = new Date();
                const resultFooterDate = document.getElementById('result-footer-date');
                if (resultFooterDate) resultFooterDate.innerText = 'VLCM, ngày ' + String(resultNow.getDate()).padStart(2, '0') + ' tháng ' + String(resultNow.getMonth() + 1).padStart(2, '0') + ' năm ' + resultNow.getFullYear();

                // Bảng kết quả: HSA xanh lá (tổng /150, 3 phần mỗi phần /50);
                // TSA nền đỏ như cũ, thang 100; THPT nền xanh dương, thang điểm 10 chuẩn Bộ.
                const examInfo = examsMeta.find(e => e.id === currentExamId);
                const examCategory = (examInfo && examInfo.category) || (currentExamId.indexOf('hsa_toan') === 0 ? 'math' : currentExamId.indexOf('hsa_van') === 0 ? 'language' : currentExamId.indexOf('hsa_khoahoc') === 0 ? 'science' : '');

                if (currentExamType === 'HSA') {
                    // Kết quả HSA: nền xanh lá (khác hẳn TSA đỏ và THPT xanh dương)
                    document.getElementById('view-exam-result').classList.remove('result-theme-tsa', 'result-theme-thpt', 'tsa-combo-result-white');
                    document.getElementById('view-exam-result').classList.add('result-theme-hsa');
                    document.getElementById('result-paper').classList.remove('border-blue-200');
                    document.getElementById('result-paper').classList.add('border-hsa-green');
                    document.getElementById('result-score-box').classList.remove('bg-vlcm-blue', 'bg-vlcm-red');
                    document.getElementById('result-score-box').classList.add('bg-hsa-green');
                    document.getElementById('result-banner-tsa').classList.add('hidden');
                    document.getElementById('result-banner-tsa-sub').classList.add('hidden');
                    document.getElementById('result-banner-hsa').classList.remove('hidden');
                    document.getElementById('result-tsa-sections').classList.add('hidden');
                    document.getElementById('result-parts-box').classList.remove('hidden');
                    document.getElementById('result-score-title').innerText = 'Tổng điểm';
                    document.getElementById('result-score-sub').innerText = 'TOTAL SCORE';
                    document.getElementById('result-score-max').innerText = '/ 150';
                    // Tổng HSA = số câu đúng cộng dồn các phần đã làm trong bài này (mỗi đề HSA của VLCM là 1 phần, 50 câu)
                    document.getElementById('result-score-value').innerText = String(result.correct);
                    document.getElementById('result-exam-type-badge').innerText = 'Hệ số: Barem HSA (ĐHQGHN)';
                    document.getElementById('result-parts-title').innerText = 'Điểm theo phần thi HSA';
                    const hsaSections = [
                        { key: 'math', vi: 'Toán học và Xử lý số liệu', en: 'Math &amp; Data Analysis', note: 'Bắt buộc - Compulsory' },
                        { key: 'language', vi: 'Ngôn ngữ và Văn học', en: 'Linguistics &amp; Literature', note: 'Bắt buộc - Compulsory' },
                        { key: 'science', vi: 'Khoa học hoặc Tiếng Anh', en: 'Science or English', note: 'Tự chọn - Elective*' },
                    ];
                    document.getElementById('result-parts-list').innerHTML = '<div class="grid grid-cols-3 gap-1.5">' + hsaSections.map((s, i) => {
                        const taken = examCategory === s.key || (s.key === 'science' && examCategory === 'english');
                        const scoreTxt = taken ? result.correct + ' / 50' : '— / 50';
                        return `<div><div class="hsa-sec-box ${taken ? 'taken' : 'not-taken'}">
                            <div class="hsa-sec-name">Phần ${i + 1} — Section ${i + 1}<br>${s.vi}</div>
                            <div class="hsa-sec-en">${s.en}</div>
                            <div class="hsa-sec-score">${scoreTxt}</div>
                        </div><div class="hsa-sec-note">${s.note}</div></div>`;
                    }).join('') + '</div>';
                    const detailBox = document.getElementById('hsa-detail-box');
                    if (detailBox) {
                        detailBox.classList.remove('hidden');
                        const comboLabel = hsaSelectedCombo || 'Q01: LÍ - HÓA - SINH (TỰ CHỌN)';
                        const detailRows = [
                            { name: 'TOÁN HỌC VÀ XỬ LÍ SỐ LIỆU (TƯ DUY ĐỊNH LƯỢNG)', count: 50, taken: examCategory === 'math' },
                            { name: 'NGÔN NGỮ - VĂN HỌC (TƯ DUY ĐỊNH TÍNH)', count: 50, taken: examCategory === 'language' },
                            { name: comboLabel, count: 50, taken: examCategory === 'science' || examCategory === 'english' }
                        ];
                        const totalCount = detailRows.reduce((a, r) => a + r.count, 0);
                        const pct = (v, m) => m ? ((v / m) * 100).toFixed(1).replace(/\.0$/, '') + '%' : '0%';
                        detailBox.innerHTML = `
                            <div class="hsa-detail-title">KẾT QUẢ HOÀN THÀNH BÀI THI</div>
                            <div class="hsa-detail-sub">Điểm gốc: ${result.correct}/${totalCount}</div>
                            <div class="hsa-detail-head">DIỄN GIẢI CHI TIẾT</div>
                            <table class="hsa-detail-table">
                                <thead><tr><th>Phần thi</th><th>Số câu</th><th>Điểm gốc</th><th>% đạt</th></tr></thead>
                                <tbody>
                                    ${detailRows.map(r => `<tr><td>${r.name}</td><td>${r.count}</td><td>${r.taken ? result.correct : 0}/${r.count}</td><td>${pct(r.taken ? result.correct : 0, r.count)}</td></tr>`).join('')}
                                    <tr class="hsa-detail-total"><td>Tổng</td><td>${totalCount}</td><td>${result.correct}/${totalCount}</td><td>${pct(result.correct, totalCount)}</td></tr>
                                </tbody>
                            </table>
                            <p class="hsa-detail-note">Vui lòng giữ nguyên giao diện này và đợi ký nhận nộp bài.<br>
                            Sau ký nhận nộp bài, bạn có thể đóng bài thi bằng việc bấm nút «Đã ký nhận nộp bài. Đóng bài thi».<br>
                            Bạn chỉ được rời khỏi phòng thi khi cán bộ coi thi cho phép.</p>`;
                    }
                    const closeBtn = document.getElementById('result-close-btn');
                    const reviewBtn = document.getElementById('result-review-btn');
                    if (closeBtn) closeBtn.textContent = 'Đã ký nhận nộp bài. Đóng bài thi.';
                    if (reviewBtn) reviewBtn.textContent = 'Xem lại bài thi';
                } else {
                    // Kết quả: THPT nền xanh dương, TSA nền đỏ như cũ.
                    const isThptResult = currentExamType === 'THPT';
                    const resultBgClass = isThptResult ? 'bg-vlcm-blue' : 'bg-vlcm-red';
                    const resultTextClass = isThptResult ? 'text-vlcm-blue' : 'text-vlcm-red';
                    document.getElementById('view-exam-result').classList.remove('result-theme-tsa', 'result-theme-thpt', 'result-theme-hsa');
                    document.getElementById('view-exam-result').classList.add(isThptResult ? 'result-theme-thpt' : 'result-theme-tsa');
                    // Kết quả ghép đề TSA: nền trắng tinh như sảnh thi.
                    document.getElementById('view-exam-result').classList.toggle('tsa-combo-result-white', !!window.__tsaComboResult);
                    document.getElementById('result-paper').classList.add('border-blue-200');
                    document.getElementById('result-paper').classList.remove('border-hsa-green');
                    const resultScoreBox = document.getElementById('result-score-box');
                    resultScoreBox.classList.remove('bg-vlcm-blue', 'bg-vlcm-red', 'bg-hsa-green');
                    resultScoreBox.classList.add(resultBgClass);
                    const resultBanner = document.getElementById('result-banner-tsa');
                    resultBanner.classList.remove('hidden', 'bg-vlcm-blue', 'bg-vlcm-red');
                    resultBanner.classList.add(resultBgClass);
                    const resultBannerSub = document.getElementById('result-banner-tsa-sub');
                    resultBannerSub.classList.remove('hidden', 'text-vlcm-blue', 'text-vlcm-red');
                    resultBannerSub.classList.add(resultTextClass);
                    resultBannerSub.innerText = isThptResult ? 'VLCM · TSA • HSA • THPT' : 'TEST REPORT FORM';
                    document.getElementById('result-banner-hsa').classList.add('hidden');
                    const hsaDetailBox = document.getElementById('hsa-detail-box');
                    if (hsaDetailBox) hsaDetailBox.classList.add('hidden');
                    const resultCloseBtn = document.getElementById('result-close-btn');
                    const resultReviewBtn = document.getElementById('result-review-btn');
                    if (resultCloseBtn) resultCloseBtn.textContent = window.__vlcmHomeworkMode ? 'Về khóa học' : 'Trở về thư viện';
                    if (resultReviewBtn) resultReviewBtn.textContent = 'Xem đáp án chi tiết';
                    document.getElementById('result-score-title').innerText = 'Điểm bài thi';
                    document.getElementById('result-score-sub').innerText = 'OVERALL SCORE';
                    document.getElementById('result-parts-title').innerText = 'Số câu đúng theo phần';
                    // THPT thang điểm 10 chuẩn Bộ; TSA thang điểm 100.
                    let overallScore;
                    if (currentExamType === 'THPT') {
                        overallScore = (parseFloat(result.score) || 0).toFixed(2);
                        document.getElementById('result-score-max').innerText = '/ 10';
                        document.getElementById('result-exam-type-badge').innerText = "Thang điểm 10 · Chuẩn cấu trúc Bộ GD&ĐT";
                        document.getElementById('result-tsa-sections').classList.add('hidden');
                        document.getElementById('result-parts-box').classList.remove('hidden');
                    } else {
                        // TSA chia 3 phần: Toán 40 + Khoa học 40 + Đọc hiểu 20 = 100.
                        // Thi một phần thì tổng /100 là điểm phần đó quy ra thang của phần.
                        const tsaSections = [
                            { key: 'math', vi: 'Tư duy Toán học', en: 'Mathematical thinking skills', max: 40 },
                            { key: 'reading', vi: 'Tư duy Đọc hiểu', en: 'Reading comprehension skills', max: 20 },
                            { key: 'science', vi: 'Tư duy Khoa học/Giải quyết vấn đề', en: 'Scientific thinking skills/Problem-solving thinking skills', max: 40 },
                        ];
                        const fmtTsaScore = v => (Math.round(v * 10) / 10).toFixed(1).replace('.', ',');
                        let tsaTotal = 0;
                        const tsaComboRes = window.__tsaComboResult;
                        document.getElementById('result-tsa-sections-list').innerHTML = tsaSections.map(sec => {
                            const comboPart = tsaComboRes ? tsaComboRes.parts.find(p => p.key === sec.key) : null;
                            const taken = comboPart ? true : examCategory === sec.key;
                            const correctCount = comboPart ? comboPart.correct : result.correct;
                            const totalCount = comboPart ? comboPart.total : result.total;
                            const secScore = taken ? (comboPart ? (Number(comboPart.score) || 0) : (Number(result.score) || 0)) : 0;
                            if (taken) tsaTotal += secScore;
                            return `<div class="tsa-section-row ${taken ? 'taken' : ''}">
                                <div class="tsa-section-count"><span>${taken ? correctCount : '—'}</span><small>| 0 - ${sec.max}</small></div>
                                <div class="tsa-section-name"><b>${sec.vi}</b><i>${sec.en}</i>${taken ? '' : '<em>Chưa thi phần này</em>'}</div>
                            </div>`;
                        }).join('');
                        if (tsaComboRes) {
                            document.getElementById('result-exam-title').innerText = 'Ghép đề TSA · ' + tsaComboRes.parts.map(p => p.title).join(' + ');
                        }
                        document.getElementById('result-tsa-sections').classList.remove('hidden');
                        document.getElementById('result-parts-box').classList.add('hidden');
                        overallScore = fmtTsaScore(tsaTotal);
                        document.getElementById('result-score-max').innerText = '| 0 - 100';
                        document.getElementById('result-exam-type-badge').innerText = "Thang điểm 100 · Toán 40 · Khoa học 40 · Đọc hiểu 20";
                    }
                    document.getElementById('result-score-value').innerText = overallScore;

                    // Số câu đúng theo dạng câu: chỉ THPT (TSA hiện 3 phần thi thay thế)
                    if (isThptResult) {
                    const partLabels = { multiple_choice: 'Trắc nghiệm', true_false: 'Đúng / Sai', fill_blank: 'Điền đáp án', drag_drop: 'Kéo thả', multiple_select: 'Chọn nhiều đáp án' };
                    const partOrder = ['multiple_choice', 'true_false', 'fill_blank', 'drag_drop', 'multiple_select'];
                    const examQuestionsData = allExamsData[currentExamId] || [];
                    const partStats = {};
                    partOrder.forEach(t => { partStats[t] = {correct: 0, total: 0}; });
                    examQuestionsData.forEach(q => {
                        if (!partStats[q.type]) partStats[q.type] = {correct: 0, total: 0};
                        partStats[q.type].total++;
                        if (checkQuestionCorrectness(q)) partStats[q.type].correct++;
                    });
                    document.getElementById('result-parts-list').innerHTML = partOrder.filter(t => partStats[t].total > 0).map(t => {
                        const p = partStats[t];
                        return `<div class="flex items-center gap-3 py-2.5 border-b border-gray-100 last:border-0">
                            <div class="w-11 h-11 shrink-0 ${resultBgClass} text-white rounded-lg flex items-center justify-center text-lg font-black">${p.correct}</div>
                            <div class="flex-1 text-left">
                                <div class="text-sm font-bold text-gray-800">${partLabels[t] || t}</div>
                                <div class="text-xs text-gray-400">Số câu đúng</div>
                            </div>
                            <div class="text-sm font-bold text-gray-500">/ ${p.total} câu</div>
                        </div>`;
                    }).join('');
                    }
                }

                const awaitingReviewBtn = document.getElementById('result-review-btn');
                if (mockAwaitingIrt) {
                    document.getElementById('result-score-title').innerText = 'Chờ chấm IRT';
                    document.getElementById('result-score-sub').innerText = 'ĐÃ NỘP BÀI THÀNH CÔNG';
                    document.getElementById('result-score-value').innerText = '—';
                    document.getElementById('result-score-max').innerText = '';
                    document.getElementById('result-exam-type-badge').innerText = mockReleaseAt
                        ? 'Điểm sẽ được công bố vào ' + new Date(mockReleaseAt).toLocaleDateString('vi-VN') + ' ' + new Date(mockReleaseAt).toLocaleTimeString('vi-VN', {hour: '2-digit', minute: '2-digit'}) + ' sau khi chấm IRT'
                        : 'Điểm sẽ được công bố sau khi chấm IRT (giáo viên sẽ thông báo ngày công bố)';
                    document.getElementById('result-parts-box').classList.add('hidden');
                    document.getElementById('result-tsa-sections').classList.add('hidden');
                    const awaitingHsaDetail = document.getElementById('hsa-detail-box');
                    if (awaitingHsaDetail) awaitingHsaDetail.classList.add('hidden');
                    if (awaitingReviewBtn) awaitingReviewBtn.classList.add('hidden');
                } else if (awaitingReviewBtn) {
                    awaitingReviewBtn.classList.remove('hidden');
                }

                if (!window.__vlcmHomeworkMode) lastActiveViewBeforeExam = currentExamType === 'THPT' ? 'exam-school-list' : (currentExamType === 'HSA' ? 'exam-hsa-list' : 'exam-list');
            }
        }

        function closeResultAndGoHome() {
            window.__vlcmHomeworkMode = false;
            window.__vlcmResultAwaitingIrt = false;
            setExamMode(false);
            exitExamFullscreen();
            document.getElementById('view-exam-result').classList.add('hidden');
            document.getElementById('app-container').classList.remove('hidden');
            switchView(lastActiveViewBeforeExam);
        }

        // --- HỆ THỐNG XEM LẠI ĐÁP ÁN ---
        function checkQuestionCorrectness(q) {
            if (!userAnswers[q.id]) return false;
            if (q.type === 'multiple_choice') {
                return userAnswers[q.id] === q.correctAnswer;
            } else if (q.type === 'fill_blank') {
                return isFillBlankMatch(userAnswers[q.id], q.correctAnswer);
            } else if (q.type === 'true_false') {
                let correctProps = 0;
                for (let i = 0; i < q.propositions.length; i++) {
                    if (userAnswers[q.id][i] === q.correctAnswer[i]) correctProps++;
                }
                return correctProps === q.propositions.length; 
            } else if (q.type === 'drag_drop') {
                for (let i = 0; i < q.correctAnswer.length; i++) {
                    if (userAnswers[q.id][i] !== q.correctAnswer[i]) return false;
                }
                return true;
            } else if (q.type === 'multiple_select') {
                return isMultipleSelectCorrect(userAnswers[q.id], q.correctAnswer);
            }
            return false;
        }

        function openReviewExam() {
            if (window.__vlcmResultAwaitingIrt) {
                if (typeof showToast === 'function') showToast('Bài khảo thí đang chờ chấm IRT, chưa xem được đáp án nhé.');
                return;
            }
            if (window.__tsaComboResult && typeof tsaComboReview !== 'undefined' && tsaComboReview && currentExamId === tsaComboReview.parts[2].examId && !window.__tsaComboReviewOpened) {
                window.__tsaComboReviewOpened = true;
                if (typeof openTsaComboReviewPart === 'function') { openTsaComboReviewPart(0); return; }
            }
            setExamMode(false);
            exitExamFullscreen();
            document.getElementById('view-exam-result').classList.add('hidden');
            document.getElementById('app-container').classList.add('hidden');
            document.getElementById('view-exam-review').classList.remove('hidden');
            
            const examInfo = examsMeta.find(e => e.id === currentExamId);
            document.getElementById('review-exam-title').innerText = examInfo ? examInfo.title : "Bài thi";
            if (typeof window.vlcmTrackSolution === 'function') window.vlcmTrackSolution(examInfo ? examInfo.title : currentExamId);

            const examQuestionsData = allExamsData[currentExamId] || [];
            
            const grid = document.getElementById('review-question-grid');
            grid.innerHTML = '';
            
            examQuestionsData.forEach((q, index) => {
                let isFullyCorrect = checkQuestionCorrectness(q);
                let bgClass = isFullyCorrect ? "bg-green-500 text-white shadow-sm" : "bg-red-500 text-white shadow-sm";
                grid.innerHTML += `<button onclick="scrollToReviewQuestion(${index + 1})" class="w-10 h-10 rounded-full text-sm font-bold flex items-center justify-center transition-colors cursor-pointer ${bgClass} hover:opacity-80">${index + 1}</button>`;
            });

            renderReviewContainer(examQuestionsData);
        }

        function openReviewFromHistory(historyId) {
            window.__tsaComboResult = null; window.__tsaComboReviewOpened = false;
            const hist = currentUser.examHistory.find(h => Number(h.id) === Number(historyId));
            if (!hist) return;
            const histTeacher = (typeof currentSessionEmail !== 'undefined' && String(currentSessionEmail || '').toLowerCase() === 'trhuyvan270809@gmail.com')
                || !!(currentUser && (currentUser.isAdmin || currentUser.role === 'admin' || currentUser.role === 'teacher'));
            let histReleaseAt = hist.resultReleaseAt || 0;
            if (!histReleaseAt && hist.mockExamId) {
                try {
                    const cachedExams = JSON.parse(localStorage.getItem('vlcm_mock_exams_cache') || '{}') || {};
                    histReleaseAt = (cachedExams[hist.mockExamId] && cachedExams[hist.mockExamId].resultReleaseAt) || 0;
                } catch (e) {}
            }
            if (hist.mockExamId && !(histReleaseAt && Date.now() >= histReleaseAt)) {
                if (typeof showToast === 'function') showToast('Bài khảo thí đang chờ chấm IRT, chưa xem được đáp án nhé.');
                return;
            }
            window.__vlcmResultAwaitingIrt = false;
            currentExamId = hist.examId;
            currentExamType = hist.type;
            userAnswers = hist.savedAnswers || {};
            lastActiveViewBeforeExam = 'history';
            openReviewExam();
        }

        // Xem lại bài hai cột cho Đọc hiểu/Khoa học: ngữ liệu trái, câu hỏi +
        // đáp án + lời giải phải, tách từng phần như phòng thi.
        let reviewSplitLayout = false;
        let reviewPassageGroups = [];
        let reviewQuestionGroup = [];
        let reviewCurrentGroup = 0;

        function applyReviewSection() {
            const panel = document.getElementById('review-passage-panel');
            const layout = document.getElementById('review-split-layout');
            const nav = document.getElementById('review-section-nav');
            if (panel) panel.classList.toggle('hidden', !reviewSplitLayout);
            if (layout) layout.classList.toggle('is-split-review', reviewSplitLayout);
            if (nav) nav.classList.toggle('hidden', !(reviewSplitLayout && reviewPassageGroups.length > 1));
            if (!reviewSplitLayout) return;
            const group = reviewPassageGroups[reviewCurrentGroup];
            if (!group) return;
            const content = document.getElementById('review-passage-content');
            const range = document.getElementById('review-passage-range');
            const pScroll = document.getElementById('review-passage-scroll');
            if (content) content.innerHTML = group.html;
            if (range) range.textContent = group.start === group.end ? `Câu ${group.start + 1}` : `Câu ${group.start + 1} – ${group.end + 1}`;
            if (pScroll) pScroll.scrollTop = 0;
            document.querySelectorAll('#review-content-container .review-question-item').forEach(item => {
                item.classList.toggle('hidden', parseInt(item.dataset.group, 10) !== reviewCurrentGroup);
            });
            const label = document.getElementById('review-section-label');
            if (label) label.textContent = (group.section ? `${TSA_SECTION_LABELS[group.section]} · ` : '') + `Phần ${reviewCurrentGroup + 1}/${reviewPassageGroups.length} · Câu ${group.start + 1} – ${group.end + 1}`;
            const prev = document.getElementById('review-section-prev');
            const next = document.getElementById('review-section-next');
            if (prev) prev.disabled = reviewCurrentGroup <= 0;
            if (next) next.disabled = reviewCurrentGroup >= reviewPassageGroups.length - 1;
            if (window.MathJax && content) MathJax.typesetPromise([content]).catch((err) => console.log(err.message));
        }

        function goToReviewSection(groupIndex, questionIndex) {
            if (!reviewSplitLayout || !reviewPassageGroups.length) return;
            reviewCurrentGroup = Math.max(0, Math.min(reviewPassageGroups.length - 1, groupIndex));
            applyReviewSection();
            const scrollEl = document.getElementById('review-content-container')?.parentElement;
            if (questionIndex !== undefined && questionIndex !== null) {
                const el = document.getElementById('review-question-' + (questionIndex + 1));
                if (el && scrollEl) { requestAnimationFrame(() => fastSmoothScroll(scrollEl, el, 320, 24)); return; }
            }
            if (scrollEl) scrollEl.scrollTop = 0;
        }

        function stepReviewSection(delta) { goToReviewSection(reviewCurrentGroup + delta); }

        function renderReviewContainer(examData) {
            const container = document.getElementById('review-content-container'); 
            container.innerHTML = ''; 
            container.classList.toggle('reading-exam', examData.some(q => String(q.content || '').includes('reading-passage')));
            const reviewMeta = examsMeta.find(e => e.id === currentExamId);
            reviewSplitLayout = isSplitPassageExam(reviewMeta);
            let reviewStems = null;
            if (reviewSplitLayout) {
                const built = buildExamPassageGroups(examData);
                reviewPassageGroups = built.groups;
                reviewQuestionGroup = built.questionGroup;
                reviewStems = built.stems;
                reviewCurrentGroup = 0;
            } else {
                reviewPassageGroups = []; reviewQuestionGroup = []; reviewCurrentGroup = 0;
            }

            examData.forEach((q, index) => {
                let isFullyCorrect = checkQuestionCorrectness(q);
                let qColor = isFullyCorrect ? "bg-green-500" : "bg-red-500";
                let borderColor = isFullyCorrect ? "border-green-200 bg-green-50/30" : "border-red-200 bg-red-50/30";
                
                let questionHTML = `
                    <div id="review-question-${index + 1}" data-group="${reviewSplitLayout ? reviewQuestionGroup[index] : 0}" class="review-question-item flex items-start gap-4 mb-8 scroll-mt-6 p-6 rounded-2xl border ${borderColor}">
                        <div class="w-10 h-10 shrink-0 ${qColor} text-white rounded-full flex items-center justify-center font-bold text-lg shadow-sm">${index + 1}</div>
                        <div class="pt-1 flex-1 text-lg text-gray-800 w-full">
                            <div class="mb-4 leading-relaxed font-medium">${q.type === 'drag_drop' ? buildDragDropReviewHTML(reviewSplitLayout ? {...q, content: reviewStems[index]} : q) : (q.type === 'fill_blank' ? fillBlankDisplayContent(reviewSplitLayout ? {...q, content: reviewStems[index]} : q) : (reviewSplitLayout ? reviewStems[index] : q.content))}</div>
                `;

                if (q.type === 'true_false') {
                    questionHTML += `
                        <div class="border border-gray-200 rounded-lg overflow-hidden bg-white mt-4">
                            <table class="w-full text-left border-collapse">
                                <thead>
                                    <tr class="bg-gray-100 text-gray-600 text-sm">
                                        <th class="py-3 px-4 border-b font-semibold w-20">Mệnh đề</th>
                                        <th class="py-3 px-4 border-b font-semibold">Nội dung</th>
                                        <th class="py-3 px-4 border-b font-semibold text-center w-32">Đáp án chuẩn</th>
                                        <th class="py-3 px-4 border-b font-semibold text-center w-32">Bạn chọn</th>
                                    </tr>
                                </thead>
                                <tbody class="text-gray-800 text-base">
                    `;
                    q.propositions.forEach((prop, pIndex) => {
                        const char = String.fromCharCode(97 + pIndex); 
                        let uAns = userAnswers[q.id] ? userAnswers[q.id][pIndex] : null;
                        let cAns = q.correctAnswer[pIndex];
                        
                        let isRightRow = uAns === cAns;
                        let rowBg = uAns ? (isRightRow ? "bg-green-50/50" : "bg-red-50/50") : "bg-gray-50";
                        
                        let cLabel = cAns === 'true' ? '<span class="text-green-600 font-bold">Đúng</span>' : '<span class="text-red-600 font-bold">Sai</span>';
                        
                        let uLabel = '<span class="text-gray-400 italic">Bỏ trống</span>';
                        if (uAns) {
                            if (isRightRow) uLabel = `<span class="text-green-600 font-bold"><i class="fa-solid fa-check"></i> ${uAns === 'true' ? 'Đúng' : 'Sai'}</span>`;
                            else uLabel = `<span class="text-red-600 font-bold"><i class="fa-solid fa-xmark"></i> ${uAns === 'true' ? 'Đúng' : 'Sai'}</span>`;
                        }

                        questionHTML += `
                                    <tr class="border-b ${rowBg}">
                                        <td class="py-4 px-4 align-top font-semibold text-center">${char})</td>
                                        <td class="py-4 px-4">${prop}</td>
                                        <td class="py-4 px-4 text-center bg-gray-50/50 border-l">${cLabel}</td>
                                        <td class="py-4 px-4 text-center border-l">${uLabel}</td>
                                    </tr>
                        `;
                    });
                    questionHTML += `</tbody></table></div>`;
                } 
                else if (q.type === 'fill_blank' && getFillBlankCorrectParts(q).length > 1) {
                    const correctParts = getFillBlankCorrectParts(q);
                    const userParts = getFillBlankUserParts(q);
                    let isCorrect = isFillBlankMatch(userAnswers[q.id], q.correctAnswer);
                    const userChips = correctParts.map((cPart, partIdx) => {
                        const uPart = userParts[partIdx] || '';
                        const partOk = normalizeBlankAnswer(uPart) === normalizeBlankAnswer(cPart);
                        return `<div class="flex items-center gap-2"><span class="text-sm font-bold text-gray-500">Ô ${partIdx + 1}:</span><div class="px-4 py-2 border rounded-lg font-mono font-bold ${partOk ? 'border-green-500 bg-green-50 text-green-700' : (uPart === '' ? 'border-gray-300 bg-gray-100 text-gray-500' : 'border-red-500 bg-red-50 text-red-700')}">${uPart === '' ? 'Bỏ trống' : uPart}</div>${partOk ? '<i class="fa-solid fa-check text-green-500"></i>' : '<i class="fa-solid fa-xmark text-red-500"></i>'}</div>`;
                    }).join('');
                    const correctChips = correctParts.map((cPart, partIdx) => `<div class="flex items-center gap-2"><span class="text-sm font-bold text-gray-500">Ô ${partIdx + 1}:</span><div class="px-4 py-2 border border-green-500 bg-green-50 rounded-lg font-mono font-bold text-green-700">${cPart}</div></div>`).join('');
                    questionHTML += `
                        <div class="mt-4 flex flex-col gap-3 p-4 bg-white rounded-xl border border-gray-200">
                            <div class="flex flex-wrap items-center gap-3">
                                <span class="font-semibold text-gray-500 text-sm uppercase">Câu trả lời của bạn:</span>
                                ${userChips}
                            </div>
                            ${!isCorrect ? `<div class="flex flex-wrap items-center gap-3 mt-2"><span class="font-semibold text-gray-500 text-sm uppercase">Đáp án chuẩn:</span>${correctChips}</div>` : ''}
                        </div>
                    `;
                }
                else if (q.type === 'fill_blank') {
                    let uAns = userAnswers[q.id] || "";
                    let isCorrect = isFillBlankMatch(uAns, q.correctAnswer);
                    questionHTML += `
                        <div class="mt-4 flex flex-col gap-3 p-4 bg-white rounded-xl border border-gray-200">
                            <div class="flex items-center gap-3">
                                <span class="font-semibold text-gray-500 text-sm uppercase">Câu trả lời của bạn:</span>
                                <div class="px-4 py-2 border rounded-lg font-mono font-bold ${isCorrect ? 'border-green-500 bg-green-50 text-green-700' : (uAns === "" ? 'border-gray-300 bg-gray-100 text-gray-500' : 'border-red-500 bg-red-50 text-red-700')}">
                                    ${uAns === "" ? "Bỏ trống" : uAns}
                                </div>
                                ${isCorrect ? '<i class="fa-solid fa-check text-green-500 text-xl"></i>' : '<i class="fa-solid fa-xmark text-red-500 text-xl"></i>'}
                            </div>
                            ${!isCorrect ? `<div class="flex items-center gap-3 mt-2"><span class="font-semibold text-gray-500 text-sm uppercase">Đáp án chuẩn:</span><div class="px-4 py-2 border border-green-500 bg-green-50 rounded-lg font-mono font-bold text-green-700">${q.correctAnswer}</div></div>` : ''}
                        </div>
                    `;
                }
                else if (q.type === 'multiple_choice') {
                    questionHTML += `<div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">`;
                    q.options.forEach((opt, optIdx) => {
                        const char = String.fromCharCode(65 + optIdx);
                        let isCorrectAns = q.correctAnswer === char;
                        let isUserSelected = userAnswers[q.id] === char;
                        
                        let btnClass = "border-gray-200 bg-white text-gray-600"; 
                        
                        if (isCorrectAns) {
                            btnClass = "border-green-500 bg-green-50 text-green-800 ring-2 ring-green-200 font-bold";
                        } else if (isUserSelected && !isCorrectAns) {
                            btnClass = "border-red-500 bg-red-50 text-red-800 ring-2 ring-red-200 font-bold opacity-80 line-through";
                        }

                        questionHTML += `
                            <div class="text-left py-3 px-5 border rounded-xl ${btnClass} flex justify-between items-center">
                                <span>${opt}</span>
                                ${isCorrectAns ? '<i class="fa-solid fa-circle-check text-green-600 text-xl"></i>' : (isUserSelected ? '<i class="fa-solid fa-circle-xmark text-red-600 text-xl"></i>' : '')}
                            </div>
                        `;
                    });
                    questionHTML += `</div>`;
                }
                else if (q.type === 'multiple_select') {
                    const userSelectedArr = Array.isArray(userAnswers[q.id]) ? userAnswers[q.id] : [];
                    const correctArr = Array.isArray(q.correctAnswer) ? q.correctAnswer : [];

                    questionHTML += `<div class="flex flex-col gap-3 mt-4">`;
                    q.options.forEach((opt, optIdx) => {
                        const char = String.fromCharCode(65 + optIdx);
                        const isCorrectOpt = correctArr.includes(char);
                        const isSelected = userSelectedArr.includes(char);

                        let btnClass = "border-gray-200 bg-white text-gray-600";
                        let boxClass = "border-gray-300 bg-white text-transparent";
                        let statusBadge = "";

                        if (isCorrectOpt && isSelected) {
                            btnClass = "border-green-500 bg-green-50 text-green-800 ring-2 ring-green-200 font-bold";
                            boxClass = "border-green-600 bg-green-600 text-white";
                            statusBadge = '<i class="fa-solid fa-circle-check text-green-600 text-xl"></i>';
                        } else if (isCorrectOpt && !isSelected) {
                            btnClass = "border-green-400 border-dashed bg-green-50/40 text-green-800 font-semibold";
                            boxClass = "border-green-500 bg-white text-transparent";
                            statusBadge = '<span class="text-xs font-bold bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Đáp án đúng (thiếu)</span>';
                        } else if (!isCorrectOpt && isSelected) {
                            btnClass = "border-red-500 bg-red-50 text-red-800 ring-2 ring-red-200 font-bold line-through opacity-85";
                            boxClass = "border-red-500 bg-red-500 text-white";
                            statusBadge = '<i class="fa-solid fa-circle-xmark text-red-600 text-xl"></i>';
                        }

                        questionHTML += `
                            <div class="flex items-center justify-between gap-3 text-left py-3 px-4 border rounded-xl ${btnClass}">
                                <div class="flex items-center gap-3">
                                    <span class="w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 ${boxClass}">
                                        <i class="fa-solid fa-check text-[11px]"></i>
                                    </span>
                                    <span>${opt}</span>
                                </div>
                                <div class="shrink-0">${statusBadge}</div>
                            </div>
                        `;
                    });
                    questionHTML += `</div>`;
                }
// --- HIỂN THỊ LỜI GIẢI CHI TIẾT (NẾU CÓ) ---
                const explanationText = (q.explanation || q.solution || "").trim();
                if (explanationText) {
                    questionHTML += `
                        <div class="mt-5">
                            <button type="button" onclick="toggleExplanation(${index})" class="inline-flex items-center gap-2 px-4 py-2 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 rounded-xl text-sm font-bold transition-colors cursor-pointer">
                                <i class="fa-regular fa-lightbulb text-amber-500"></i>
                                <span id="exp-btn-text-${index}">Xem lời giải chi tiết</span>
                                <i id="exp-icon-${index}" class="fa-solid fa-chevron-down text-xs transition-transform duration-200"></i>
                            </button>
                            <div id="exp-box-${index}" class="explanation-box hidden mt-3 p-5 bg-amber-50/60 border border-amber-200 rounded-xl text-gray-800">
                                <div class="font-bold text-amber-900 mb-1.5 flex items-center gap-2 text-sm uppercase tracking-wide">
                                    <i class="fa-solid fa-pen-nib"></i> Lời giải chi tiết
                                </div>
                                <div class="explanation-body">${explanationText}</div>
                            </div>
                        </div>
                    `;
                }

                questionHTML += `<div class="mt-3"><button type="button" class="text-xs font-bold text-gray-400 hover:text-red-600" onclick="vlcmReportQuestion('${currentExamId}', ${q.id}, ${index + 1})">⚑ Báo lỗi câu này</button></div>`;
                questionHTML += `</div></div>`;
                container.innerHTML += questionHTML;
                
            });

            applyReviewSection();
            if (window.MathJax) {
                MathJax.typesetPromise([container]).catch((err) => console.log(err.message));
            }
        }
function toggleExplanation(index) {
            const box = document.getElementById(`exp-box-${index}`);
            const btnText = document.getElementById(`exp-btn-text-${index}`);
            const icon = document.getElementById(`exp-icon-${index}`);
            if (!box) return;

            const isHidden = box.classList.toggle('hidden');
            btnText.innerText = isHidden ? 'Xem lời giải chi tiết' : 'Ẩn lời giải chi tiết';
            icon.classList.toggle('rotate-180', !isHidden);
        }
        function closeReviewAndGoHome() {
            window.__vlcmHomeworkMode = false;
            setExamMode(false);
            exitExamFullscreen();
            document.getElementById('view-exam-review').classList.add('hidden');
            document.getElementById('app-container').classList.remove('hidden');
            switchView(lastActiveViewBeforeExam);
        }

        function scrollToReviewQuestion(index) {
            if (reviewSplitLayout) {
                const g = reviewQuestionGroup[index - 1];
                if (g !== undefined && g !== reviewCurrentGroup) { goToReviewSection(g, index - 1); return; }
            }
            const questionElement = document.getElementById('review-question-' + index);
            const scrollContainer = document.getElementById('review-content-container')?.parentElement;
            fastSmoothScroll(scrollContainer, questionElement, 320, 24);
        }


document.addEventListener('click',function(e){var t=e.target;if(t&&t.tagName==='IMG'&&t.closest('.exam-question-item,.review-question-item')){var o=document.createElement('div');o.className='vlcm-img-zoom';o.style.cssText='position:fixed;inset:0;background:rgba(15,23,42,.88);z-index:9999;display:flex;align-items:center;justify-content:center;cursor:zoom-out;padding:24px';var i=document.createElement('img');i.src=t.src;i.style.cssText='max-width:96vw;max-height:92vh;background:#fff;border-radius:12px';o.appendChild(i);o.onclick=function(){o.remove()};document.body.appendChild(o);}});
