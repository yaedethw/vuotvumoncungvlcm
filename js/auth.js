        // --- HỆ THỐNG ĐĂNG NHẬP ---
        // Chạy lại hiệu ứng mờ + trượt nhẹ cho một phần tử (dùng khi đổi tab/form)
        function replayAnim(el) {
            if (!el) return;
            el.classList.remove('animate-view');
            void el.offsetWidth;
            el.classList.add('animate-view');
        }

        let authSwapTimer = null;
        function switchAuth(mode) {
            const formLogin = document.getElementById('form-login');
            const formRegister = document.getElementById('form-register');
            const title = document.getElementById('auth-title');
            const welcome = document.getElementById('auth-welcome-title');
            const panel = document.getElementById('auth-form-panel');

            const doSwap = () => {
                if (mode === 'login') {
                    formLogin.classList.replace('hidden', 'block');
                    formRegister.classList.replace('block', 'hidden');
                    if (title) title.textContent = 'ĐĂNG NHẬP';
                    if (welcome) welcome.textContent = localStorage.getItem('vlcm_remember_email')
                        ? 'CHÀO MỪNG QUAY LẠI' : 'CHÀO MỪNG ĐẾN VỚI VLCM';
                } else {
                    formRegister.classList.replace('hidden', 'block');
                    formLogin.classList.replace('block', 'hidden');
                    if (title) title.textContent = 'ĐĂNG KÝ';
                    if (welcome) welcome.textContent = 'CHÀO MỪNG ĐẾN VỚI VLCM';
                }
                replayAnim(welcome);
            };

            // Không có panel thì đổi ngay như cũ; có panel thì trượt 2 nhịp:
            // form cũ trượt ra trái, rồi form mới trượt vào từ phải.
            if (!panel) { doSwap(); return; }
            if (authSwapTimer) clearTimeout(authSwapTimer);
            panel.classList.remove('auth-slide-in');
            panel.classList.add('auth-slide-out');
            authSwapTimer = setTimeout(() => {
                doSwap();
                panel.classList.remove('auth-slide-out');
                panel.classList.add('auth-slide-in');
                authSwapTimer = null;
            }, 180);
        }

        function toggleAuthPassword(inputId, btn) {
            const input = document.getElementById(inputId);
            if (!input) return;
            const show = input.type === 'password';
            input.type = show ? 'text' : 'password';
            const icon = btn ? btn.querySelector('i') : null;
            if (icon) icon.className = show ? 'fa-regular fa-eye-slash text-gray-400' : 'fa-regular fa-eye text-gray-400';
        }

        // --- QUÊN MẬT KHẨU: GỬI MÃ VỀ EMAIL (EMAILJS) ---
        // Cô điền 3 giá trị này sau khi tạo tài khoản ở emailjs.com:
        //   1. SERVICE_ID: Email Services -> Gmail -> Service ID
        //   2. TEMPLATE_ID: Email Templates -> Template ID
        //   3. PUBLIC_KEY: Account -> API Keys -> Public Key
        // Mẫu email (Template) cần có: To Email = {{to_email}}, nội dung có {{to_name}} và {{code}}.
        const EMAILJS_SERVICE_ID = "service_1qg7igp";
        const EMAILJS_TEMPLATE_ID = "template_0b65a0f";
        const EMAILJS_PUBLIC_KEY = "Jvb7Zd2tz33ei71jy";
        const EMAILJS_CONFIGURED = EMAILJS_SERVICE_ID !== "YOUR_EMAILJS_SERVICE_ID"
            && EMAILJS_TEMPLATE_ID !== "YOUR_EMAILJS_TEMPLATE_ID"
            && EMAILJS_PUBLIC_KEY !== "YOUR_EMAILJS_PUBLIC_KEY";

        let fpEmail = '';

        function forgotAuthPassword() {
            // Mở hộp thoại quên mật khẩu (3 bước: email -> mã -> mật khẩu mới)
            fpEmail = '';
            ['fp-step-1', 'fp-step-2', 'fp-step-3', 'fp-step-done'].forEach((id, i) => {
                document.getElementById(id).classList.toggle('hidden', i !== 0);
            });
            ['fp-error-1', 'fp-error-2', 'fp-error-3'].forEach(id => document.getElementById(id).classList.add('hidden'));
            const em = document.getElementById('fp-email');
            if (em) em.value = (document.getElementById('login-email').value || '').trim();
            const code = document.getElementById('fp-code');
            if (code) code.value = '';
            const np = document.getElementById('fp-new-password');
            if (np) np.value = '';
            const cp = document.getElementById('fp-confirm-password');
            if (cp) cp.value = '';
            const modal = document.getElementById('modal-forgot-password');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }
        function closeForgotPasswordModal(goLogin) {
            const modal = document.getElementById('modal-forgot-password');
            modal.classList.add('hidden');
            modal.classList.remove('flex');
            if (goLogin) {
                switchAuth('login');
                const em = document.getElementById('login-email');
                if (em && fpEmail) em.value = fpEmail;
            }
        }
        function fpShowError(id, msg) {
            const el = document.getElementById(id);
            el.textContent = msg;
            el.classList.remove('hidden');
        }
        function fpSafeKey(email) { return email.replace(/[.#$\[\]]/g, '_'); }

        async function fpFindUser(email) {
            const safeKey = fpSafeKey(email);
            const existingUsers = JSON.parse(localStorage.getItem('yaecute_users')) || {};
            if (!FIREBASE_DB_URL.includes("DAN_LINK")) {
                try {
                    const res = await fetch(`${FIREBASE_DB_URL}/users/${safeKey}.json`);
                    const cloudUser = await res.json();
                    if (cloudUser) return cloudUser;
                } catch (e) {}
            }
            return existingUsers[email] || null;
        }

        async function sendForgotPasswordCode(isResend) {
            const emailInput = document.getElementById('fp-email');
            const email = (isResend ? fpEmail : (emailInput.value || '').trim());
            const errId = isResend ? 'fp-error-2' : 'fp-error-1';
            if (!email || !email.includes('@')) { fpShowError(errId, 'Bạn nhập đúng email đã đăng ký nhé.'); return; }
            // Đã bật Firebase Auth: Firebase tự gửi email đặt lại mật khẩu,
            // không dùng mã EmailJS nữa để hai nơi không lệch mật khẩu.
            if (typeof vlcmFirebaseAuthEnabled === 'function' && vlcmFirebaseAuthEnabled()) {
                try {
                    await vlcmAuthSendPasswordReset(email);
                    fpEmail = email;
                    document.getElementById('fp-step-1').classList.add('hidden');
                    document.getElementById('fp-step-2').classList.add('hidden');
                    document.getElementById('fp-step-3').classList.add('hidden');
                    const doneStep = document.getElementById('fp-step-done');
                    doneStep.classList.remove('hidden');
                    const doneText = doneStep.querySelector('p');
                    if (doneText) doneText.textContent = 'Đã gửi email đặt lại mật khẩu!';
                    showToast('Bạn mở email ' + email + ' và bấm link trong đó để đặt mật khẩu mới nhé!');
                } catch (e) {
                    fpShowError(errId, 'Chưa gửi được email đặt lại mật khẩu, bạn kiểm tra lại email rồi thử lại nhé.');
                }
                return;
            }
            if (!EMAILJS_CONFIGURED) {
                fpShowError(errId, 'Chức năng gửi mã đang chờ cô cài đặt, bạn nhắn cho cô để được cấp lại mật khẩu nhé.');
                return;
            }
            const user = await fpFindUser(email);
            if (!user) { fpShowError(errId, 'Email này chưa đăng ký tài khoản.'); return; }
            const code = String(Math.floor(100000 + Math.random() * 900000));
            const record = { code: code, expiresAt: Date.now() + 10 * 60 * 1000 };
            try { localStorage.setItem('vlcm_reset_' + fpSafeKey(email), JSON.stringify(record)); } catch (e) {}
            try {
                await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
                    to_email: email,
                    to_name: user.name || email,
                    code: code
                }, { publicKey: EMAILJS_PUBLIC_KEY });
            } catch (e) {
                console.error('Lỗi gửi email:', e);
                const detail = (e && (e.text || e.message)) ? ' (Lỗi: ' + (e.text || e.message) + ')' : '';
                fpShowError(errId, 'Không gửi được email, bạn kiểm tra lại mạng rồi thử lại nhé.' + detail);
                return;
            }
            fpEmail = email;
            document.getElementById('fp-error-1').classList.add('hidden');
            document.getElementById('fp-sent-to').textContent = email;
            document.getElementById('fp-step-1').classList.add('hidden');
            document.getElementById('fp-step-2').classList.remove('hidden');
            showToast('Đã gửi mã về email của bạn!');
        }

        function verifyForgotPasswordCode() {
            const input = (document.getElementById('fp-code').value || '').trim();
            let record = null;
            try { record = JSON.parse(localStorage.getItem('vlcm_reset_' + fpSafeKey(fpEmail)) || 'null'); } catch (e) {}
            if (!record) { fpShowError('fp-error-2', 'Chưa có mã nào được gửi, bạn bấm "Gửi lại mã" nhé.'); return; }
            if (Date.now() > record.expiresAt) { fpShowError('fp-error-2', 'Mã đã hết hạn (10 phút), bạn bấm "Gửi lại mã" để lấy mã mới nhé.'); return; }
            if (input !== record.code) { fpShowError('fp-error-2', 'Mã chưa đúng, bạn kiểm tra lại email nhé.'); return; }
            document.getElementById('fp-error-2').classList.add('hidden');
            document.getElementById('fp-step-2').classList.add('hidden');
            document.getElementById('fp-step-3').classList.remove('hidden');
        }

        async function resetForgotPassword() {
            const np = document.getElementById('fp-new-password').value;
            const cp = document.getElementById('fp-confirm-password').value;
            if (!np || np.length < 3) { fpShowError('fp-error-3', 'Mật khẩu mới ít nhất 3 ký tự nhé.'); return; }
            if (np !== cp) { fpShowError('fp-error-3', 'Hai ô mật khẩu chưa giống nhau.'); return; }
            const user = await fpFindUser(fpEmail);
            if (!user) { fpShowError('fp-error-3', 'Không tìm thấy tài khoản, bạn thử lại từ đầu nhé.'); return; }
            const hashedReset = await vlcmHashPassword(np);
            delete user.password;
            Object.assign(user, hashedReset);
            const safeKey = fpSafeKey(fpEmail);
            const existingUsers = JSON.parse(localStorage.getItem('yaecute_users')) || {};
            const localBeforeReset = existingUsers[fpEmail] || {};
            if (typeof mergeExamHistories === 'function') {
                user.examHistory = mergeExamHistories(localBeforeReset.examHistory, user.examHistory);
            }
            existingUsers[fpEmail] = Object.assign({}, localBeforeReset, user);
            localStorage.setItem('yaecute_users', JSON.stringify(existingUsers));
            try { localStorage.removeItem('vlcm_reset_' + safeKey); } catch (e) {}
            if (!FIREBASE_DB_URL.includes("DAN_LINK")) {
                try {
                    // Chỉ PATCH mật khẩu: PUT cả tài khoản có thể ghi đè
                    // mất lịch sử mới hơn đang nằm trên Firebase.
                    await fetch(`${FIREBASE_DB_URL}/users/${safeKey}.json`, {
                        method: 'PATCH',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(Object.assign({ password: null }, hashedReset))
                    });
                } catch (e) { console.error('Lỗi lưu mật khẩu mới:', e); }
            }
            // Mật khẩu đã đổi: phiên đã lưu của tài khoản này không còn
            // hiệu lực, buộc đăng nhập lại bằng mật khẩu mới.
            try {
                const savedSession = (typeof vlcmReadSavedSession === 'function') ? vlcmReadSavedSession() : null;
                if (savedSession && savedSession.email === fpEmail
                    && typeof vlcmClearSavedSession === 'function') vlcmClearSavedSession();
            } catch (e) {}
            document.getElementById('fp-step-3').classList.add('hidden');
            document.getElementById('fp-step-done').classList.remove('hidden');
        }

        // Ghi nhớ đăng nhập: điền sẵn email đã lưu
        try {
            const savedEmail = localStorage.getItem('vlcm_remember_email');
            if (savedEmail) {
                const em = document.getElementById('login-email');
                const cb = document.getElementById('auth-remember');
                if (em) em.value = savedEmail;
                if (cb) cb.checked = true;
            }
        } catch (e) {}

        
        // --- KHÔI PHỤC PHIÊN ĐÃ LƯU KHI TẢI TRANG / MỞ TAB MỚI ---
        // Chạy ngay khi DOM sẵn sàng, TRƯỚC handoff phòng luyện/ghép đề
        // (hai cơ chế đó chờ 350ms): kể cả handoff lỗi hay hết hạn, tab
        // mới vẫn đã đăng nhập và vào đúng phòng theo ?phongluyen=.
        let vlcmSessionRestoreAttempted = false;
        function vlcmRestoreSavedSession() {
            if (vlcmSessionRestoreAttempted || currentUser || currentSessionEmail) return false;
            vlcmSessionRestoreAttempted = true;
            if (typeof vlcmReadSavedSession !== 'function') return false;
            let saved = vlcmReadSavedSession();
            if (!saved) {
                // Dự phòng: phiên đã lưu ghi hỏng (quota...) nhưng tab này
                // mở từ cú bấm phòng luyện/ghép đề ở tab đã đăng nhập, và
                // hồ sơ trên máy này còn đó -> khôi phục từ hồ sơ đó.
                // Đăng xuất chủ động đặt cờ vlcm_logged_out nên không bị
                // tự đăng nhập lại.
                try {
                    if (typeof window.name === 'string' && window.name.indexOf('VLCM_SESSION:') === 0) {
                        const carried = JSON.parse(window.name.slice('VLCM_SESSION:'.length));
                        if (carried && carried.email && carried.user
                            && Date.now() - Number(carried.ts) < 10 * 60 * 1000) {
                            saved = { email: carried.email, user: carried.user };
                            if (typeof vlcmSaveSession === 'function') vlcmSaveSession(carried.email, carried.user);
                        }
                    }
                } catch (e) {}
                try {
                    const params = new URLSearchParams(location.search);
                    const fromRoomClick = params.has('phongluyen') || params.has('ghepde');
                    const loggedOut = localStorage.getItem('vlcm_logged_out') === '1';
                    const rememberEmail = localStorage.getItem('vlcm_remember_email') || '';
                    if (!saved && fromRoomClick && !loggedOut && rememberEmail) {
                        const users = JSON.parse(localStorage.getItem('yaecute_users') || '{}') || {};
                        const local = users[rememberEmail];
                        if (local && typeof local === 'object') {
                            saved = { email: rememberEmail, user: local };
                            if (typeof vlcmSaveSession === 'function') vlcmSaveSession(rememberEmail, local);
                        }
                    }
                } catch (e) {}
            }
            if (!saved) return false;
            // Ưu tiên hồ sơ đầy đủ đã có trên máy này (yaecute_users giữ
            // savedAnswers để xem lại đáp án); phiên đã lưu là bản nhẹ.
            let user = saved.user;
            try {
                const users = JSON.parse(localStorage.getItem('yaecute_users') || '{}') || {};
                const local = users[saved.email];
                if (local && typeof local === 'object') {
                    user = Object.assign({}, saved.user, local);
                    const savedHist = Array.isArray(saved.user.examHistory) ? saved.user.examHistory : [];
                    const localHist = Array.isArray(local.examHistory) ? local.examHistory : [];
                    user.examHistory = localHist.length >= savedHist.length ? localHist : savedHist;
                }
            } catch (e) {}
            currentSessionEmail = saved.email;
            currentUser = (typeof vlcmStripSecrets === 'function')
                ? vlcmStripSecrets(user) : Object.assign({}, user);
            if (!Array.isArray(currentUser.examHistory)) currentUser.examHistory = [];
            currentUser.balance = Math.max(0, Math.round(Number(currentUser.balance) || 0));
            if (!Array.isArray(currentUser.walletHistory)) currentUser.walletHistory = [];
            // Vào đúng phòng nếu URL có ?phongluyen=tsa|hsa|thpt, còn lại
            // về trang chủ (ghép đề ?ghepde=1 sẽ tự chuyển sang sảnh thi).
            let view = 'home';
            try {
                const room = new URLSearchParams(location.search).get('phongluyen');
                const roomViews = { tsa: 'exam-list', hsa: 'exam-hsa-list', thpt: 'exam-school-list' };
                if (room && roomViews[String(room).toLowerCase()]) view = roomViews[String(room).toLowerCase()];
            } catch (e) {}
            // Đã đăng nhập thì không mở xem trước khách #de-mau nữa.
            try {
                if (location.hash === '#de-mau' && window.history && window.history.replaceState) {
                    window.history.replaceState(null, '', location.pathname + location.search);
                }
            } catch (e) {}
            // Hiện giao diện TRƯỚC mọi đồng bộ phụ, mỗi hàm bọc try/catch
            // riêng: một hàm phụ lỗi không kéo sập khôi phục đăng nhập.
            const nameEl = document.getElementById('display-user-name');
            if (nameEl) nameEl.textContent = currentUser.name || '';
            const authView = document.getElementById('view-auth');
            const appView = document.getElementById('app-container');
            if (authView) { authView.classList.add('hidden'); authView.style.opacity = ''; }
            if (appView) { appView.classList.replace('hidden', 'flex'); appView.classList.remove('hidden'); appView.style.opacity = ''; }
            const safeCall = (fn) => { try { if (typeof fn === 'function') fn(); } catch (e) {} };
            safeCall(() => { if (typeof switchView === 'function') switchView(view); });
            safeCall(() => { if (typeof renderExamLists === 'function') renderExamLists(); });
            safeCall(() => { if (typeof migrateLegacyDeviceScopes === 'function') migrateLegacyDeviceScopes(); });
            safeCall(() => { if (typeof cacheAccountScopes === 'function' && typeof getVipScopes === 'function') cacheAccountScopes(getVipScopes()); });
            safeCall(() => { if (typeof checkAndUpdateStreakOnLogin === 'function') checkAndUpdateStreakOnLogin(); });
            safeCall(() => { if (typeof updateShopBadge === 'function') updateShopBadge(); });
            safeCall(() => { if (typeof ensureCurrentUserSbd === 'function') ensureCurrentUserSbd(); });
            safeCall(() => { if (typeof syncScoresFromHistory === 'function') syncScoresFromHistory(); });
            safeCall(() => {
                if (typeof loadMixedExamsForUser === 'function') {
                    const mixed = loadMixedExamsForUser();
                    if (mixed && typeof mixed.then === 'function') {
                        mixed.then(() => { if (typeof filterTHPT === 'function') filterTHPT('math'); }).catch(() => {});
                    }
                }
            });
            safeCall(() => { if (typeof persistExamHistoryToFirebase === 'function') persistExamHistoryToFirebase(); });
            safeCall(() => { if (typeof syncPublicScore === 'function') syncPublicScore(); });
            safeCall(() => { if (typeof applyAppTheme === 'function') applyAppTheme(currentUser.theme || localStorage.getItem('vlcm_theme') || 'luxury'); });
            safeCall(() => { if (typeof applyAppFont === 'function') applyAppFont(currentUser.font || localStorage.getItem('vlcm_font') || 'be-vietnam'); });
            safeCall(() => { if (typeof renderUserAvatar === 'function') renderUserAvatar(); });
            safeCall(() => { if (typeof refreshVlcmWalletBalance === 'function') refreshVlcmWalletBalance(); });
            safeCall(() => { if (typeof loadCoursePrices === 'function') loadCoursePrices(true); });
            safeCall(() => { if (typeof renderExamCountdown === 'function') renderExamCountdown(); });
            safeCall(() => { if (typeof preloadExamQuestionsWhenIdle === 'function') preloadExamQuestionsWhenIdle(); });
            // Làm mới bản phiên đã lưu (hồ sơ vừa gộp có thể mới hơn).
            safeCall(() => { if (typeof vlcmSaveSession === 'function') vlcmSaveSession(); });
            return true;
        }
        if (document.readyState === 'loading') {
            window.addEventListener('DOMContentLoaded', vlcmRestoreSavedSession);
        } else {
            setTimeout(vlcmRestoreSavedSession, 0);
        }

        async function performRegister(event) {
            event.preventDefault();
            const termsBox = document.getElementById('reg-terms');
            if (termsBox && !termsBox.checked) {
                showToast('Bạn cần đồng ý với Điều khoản dịch vụ của VLCM trước khi đăng ký.', 'error');
                return;
            }
            if (window.vlcmTurnstileEnabled && window.vlcmTurnstileEnabled() &&
                !(window.vlcmTurnstileToken && window.vlcmTurnstileToken())) {
                showToast('Bạn chờ ô xác minh chống robot chạy xong rồi bấm Đăng ký nhé.', 'error');
                return;
            }
            setAuthLoading('btn-register-submit', true, 'Đang đăng ký...', 'Đăng ký');
            const email = document.getElementById('reg-email').value.trim();
            const safeKey = email.replace(/[.#$\[\]]/g, '_');
            const existingUsers = JSON.parse(localStorage.getItem('yaecute_users')) || {};

            // Kiểm tra tài khoản đã tồn tại trên Firebase chưa
            let cloudUser = null;
            let cloudCheckFailed = false;
            if (!FIREBASE_DB_URL.includes("DAN_LINK")) {
                try {
                    const res = await fetch(`${FIREBASE_DB_URL}/users/${safeKey}.json`);
                    window.__vlcmCloudCheckDenied = (res.status === 401 || res.status === 403);
                    if (!res.ok) throw new Error('cloud-check-' + res.status);
                    cloudUser = await res.json();
                    if (cloudUser && cloudUser.error) throw new Error('cloud-check-error');
                } catch (e) {
                    cloudCheckFailed = true;
                    console.error("Lỗi kiểm tra tài khoản:", e);
                }
            }

            // Khi Database đã khóa luật, máy chưa đăng nhập không đọc được
            // hồ sơ để kiểm tra trùng — đó là bình thường, không chặn đăng
            // ký. Firebase Auth ở bước dưới sẽ báo EMAIL_EXISTS nếu email
            // đã có tài khoản. Chỉ chặn khi lỗi mạng thật (không phải 401/403).
            if (cloudCheckFailed && !existingUsers[email] && !window.__vlcmCloudCheckDenied) {
                setAuthLoading('btn-register-submit', false, '', 'Đăng ký');
                alert("Chưa kiểm tra được tài khoản trên hệ thống, bạn kiểm tra mạng rồi đăng ký lại nhé.");
                return;
            }
            if (cloudUser || existingUsers[email]) {
                setAuthLoading('btn-register-submit', false, '', 'Đăng ký');
                alert("Email này đã được đăng ký!");
                return;
            }

            const rawPassword = document.getElementById('reg-password').value;
            if (typeof vlcmFirebaseAuthEnabled === 'function' && vlcmFirebaseAuthEnabled()) {
                try {
                    await vlcmAuthSignUp(email, rawPassword);
                } catch (e) {
                    setAuthLoading('btn-register-submit', false, '', 'Đăng ký');
                    alert(String(e.code || '').includes('EMAIL_EXISTS')
                        ? 'Email này đã được đăng ký!'
                        : 'Chưa tạo được tài khoản, bạn kiểm tra mạng rồi đăng ký lại nhé.');
                    return;
                }
            }
            // Đã tạo được tài khoản Auth nhưng hồ sơ cũ vẫn còn trên
            // Database (tài khoản chưa chuyển đổi): không ghi đè hồ sơ của
            // người khác, báo cô giáo xử lý để tránh chiếm tài khoản.
            if (typeof vlcmFirebaseAuthEnabled === 'function' && vlcmFirebaseAuthEnabled() &&
                !FIREBASE_DB_URL.includes("DAN_LINK")) {
                try {
                    const profRes = await fetch(`${FIREBASE_DB_URL}/users/${safeKey}.json`);
                    const prof = profRes.ok ? await profRes.json() : null;
                    if (prof && !prof.error) {
                        if (typeof vlcmClearAuthTokens === 'function') vlcmClearAuthTokens();
                        setAuthLoading('btn-register-submit', false, '', 'Đăng ký');
                        alert("Email này đã có tài khoản trên VLCM. Bạn bấm Đăng nhập bằng mật khẩu cũ, hoặc nhắn cô giáo để được hỗ trợ nhé.");
                        return;
                    }
                } catch (e) { /* không đọc được thì vẫn tạo hồ sơ mới như thường */ }
            }
            const hashedRegister = await vlcmHashPassword(rawPassword);
            let newSbd = '';
            try { newSbd = formatSbd(await allocateSbdNumber()); } catch (e) {}
            const newUser = {
                sbd: newSbd,
                name: document.getElementById('reg-name').value.trim(),
                // Chỉ lưu bản băm mật khẩu, không bao giờ lưu chữ thường.
                // Đã bật Firebase Auth thì Firebase giữ mật khẩu, hồ sơ
                // trên Database không cần bản băm nữa.
                ...(vlcmFirebaseAuthEnabled() ? {} : hashedRegister),
                documents: [], dob: '', phone: '', school: '', className: '', examHistory: [],
                avatar: '', theme: normalizeAppTheme(localStorage.getItem('vlcm_theme')), font: normalizeAppFont(localStorage.getItem('vlcm_font')),
                streak: 0,
                balance: 0,
                walletHistory: [],
                lastExamDate: null
            };

            // Lưu lên máy và đẩy lên Firebase
            existingUsers[email] = newUser;
            localStorage.setItem('yaecute_users', JSON.stringify(existingUsers));

            if (!FIREBASE_DB_URL.includes("DAN_LINK")) {
                try {
                    await fetch(`${FIREBASE_DB_URL}/users/${safeKey}.json`, {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(newUser)
                    });
                } catch (e) {
                    console.error("Lỗi lưu tài khoản lên Firebase:", e);
                }
            }

            // Kiểm tra trùng SBD do đăng ký cùng lúc, trùng thì cấp số khác
            if (newSbd && !FIREBASE_DB_URL.includes("DAN_LINK")) {
                try {
                    const allUsers = await fetchAllUsers();
                    const duplicate = Object.entries(allUsers).some(([key, u]) => key !== safeKey && u && u.sbd === newSbd);
                    if (duplicate) {
                        const fixed = await claimSbdForEmail(email, async (value) => {
                            newUser.sbd = value;
                            existingUsers[email] = newUser;
                            localStorage.setItem('yaecute_users', JSON.stringify(existingUsers));
                            await fetch(`${FIREBASE_DB_URL}/users/${safeKey}.json`, {
                                method: 'PATCH', headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({ sbd: value })
                            });
                        });
                        if (fixed) newSbd = fixed;
                    }
                } catch (e) {}
            }
            setAuthLoading('btn-register-submit', false, '', 'Đăng ký');
            alert("Đăng ký thành công! Số báo danh của bạn là " + (newUser.sbd || newSbd || 'sẽ được cấp khi đăng nhập') + ". Vui lòng đăng nhập.");
            switchAuth('login');
            document.getElementById('login-email').value = email;
        }


        function checkCapsLock(event, elementId) {
            const el = document.getElementById(elementId);
            if (!el || !event.getModifierState) return;
            el.classList.toggle('show', !!event.getModifierState('CapsLock'));
        }
        function updatePasswordStrength(value) {
            const fill = document.getElementById('reg-strength-fill');
            const text = document.getElementById('reg-strength-text');
            if (!fill || !text) return;
            let score = 0;
            if (value.length >= 6) score++;
            if (value.length >= 10) score++;
            if (/[A-Z]/.test(value) && /[a-z]/.test(value)) score++;
            if (/\d/.test(value)) score++;
            if (/[^A-Za-z0-9]/.test(value)) score++;
            const levels = [
                { width: '8%', color: '#dc2626', label: 'Mật khẩu còn yếu, bạn thêm ký tự nhé.' },
                { width: '28%', color: '#f97316', label: 'Mật khẩu hơi yếu.' },
                { width: '50%', color: '#f59e0b', label: 'Mật khẩu tạm ổn.' },
                { width: '72%', color: '#65a30d', label: 'Mật khẩu khá mạnh.' },
                { width: '88%', color: '#16a34a', label: 'Mật khẩu mạnh.' },
                { width: '100%', color: '#15803d', label: 'Mật khẩu rất mạnh!' }
            ];
            const level = levels[value ? score : 0];
            fill.style.width = value ? level.width : '0';
            fill.style.backgroundColor = level.color;
            text.textContent = value ? level.label : 'Mật khẩu từ 6 ký tự, thêm số và chữ hoa sẽ mạnh hơn.';
        }
        function setAuthLoading(buttonId, loading, loadingText, normalText) {
            const button = document.getElementById(buttonId);
            if (!button) return;
            button.disabled = !!loading;
            button.innerHTML = loading
                ? `<i class="fa-solid fa-circle-notch fa-spin mr-2"></i>${loadingText}`
                : normalText;
        }

        async function performLogin(event) {
            event.preventDefault();
            setAuthLoading('btn-login-submit', true, 'Đang đăng nhập...', 'Đăng nhập');
            const email = document.getElementById('login-email').value.trim();
            const password = document.getElementById('login-password').value;
            const safeKey = email.replace(/[.#$\[\]]/g, '_');
            const existingUsers = JSON.parse(localStorage.getItem('yaecute_users')) || {};

            // Không còn tài khoản admin viết sẵn trong code: cô giáo đăng
            // nhập bằng tài khoản thật của mình như mọi học sinh.

            // 1. Đăng nhập Firebase Auth TRƯỚC để có mã xác thực, rồi mới
            // tải hồ sơ. Khi Database đã khóa luật (mỗi học sinh chỉ đọc
            // hồ sơ của mình), đọc hồ sơ trước khi đăng nhập sẽ bị chặn
            // và học sinh đổi máy sẽ không vào được dù đúng mật khẩu.
            let authFirstOk = false;
            if (typeof vlcmFirebaseAuthEnabled === 'function' && vlcmFirebaseAuthEnabled() &&
                typeof vlcmAuthSignIn === 'function') {
                try { await vlcmAuthSignIn(email, password); authFirstOk = true; }
                catch (e) { authFirstOk = false; }
            }
            let userData = null;
            let cloudDenied = false;
            if (!FIREBASE_DB_URL.includes("DAN_LINK")) {
                try {
                    const res = await fetch(`${FIREBASE_DB_URL}/users/${safeKey}.json`);
                    if (res.status === 401 || res.status === 403) cloudDenied = true;
                    const cloudUser = res.ok ? await res.json() : null;
                    if (cloudUser && !cloudUser.error) {
                        // Không để bản Firebase cũ ghi đè lịch sử chỉ có
                        // trên máy này: gộp lịch sử hai nơi theo id bài.
                        // Chấp nhận khóa máy cũ khác hoa/thường, nhưng chỉ
                        // đúng email đang đăng nhập.
                        const wantedKey = email.trim().toLowerCase().replace(/[.#$\[\]]/g, '_');
                        const localHistories = Object.entries(existingUsers)
                            .filter(([key, user]) => user && key.trim().toLowerCase().replace(/[.#$\[\]]/g, '_') === wantedKey)
                            .map(([, user]) => user.examHistory);
                        const localUser = existingUsers[email] || {};
                        userData = Object.assign({}, localUser, cloudUser);
                        if (typeof mergeExamHistories === 'function') {
                            userData.examHistory = mergeExamHistories(...localHistories, cloudUser.examHistory);
                        }
                        existingUsers[email] = vlcmMergeLocalSecrets(userData, userData);
                        try { localStorage.setItem('yaecute_users', JSON.stringify(existingUsers)); } catch (e) {}
                    }
                } catch (e) {
                    console.error("Lỗi tải tài khoản từ Firebase:", e);
                }
            }

            // 2. Nếu chưa có trên Firebase (tài khoản cũ tạo trên máy tính) thì lấy từ máy và tự đồng bộ lên Firebase
            if (!userData && existingUsers[email]) {
                userData = existingUsers[email];
                // Chưa xác thực xong mà Database đã khóa thì không ghi gì
                // lên hồ sơ cả (tránh ghi trước khi kiểm tra mật khẩu).
                if (!cloudDenied && !FIREBASE_DB_URL.includes("DAN_LINK")) {
                    // Không PUT cả tài khoản: nếu lần tải cloud vừa lỗi,
                    // bản máy cũ/rỗng có thể xóa lịch sử thật trên cloud.
                    // Lịch sử được đồng bộ riêng bằng cơ chế đọc-gộp-ghi.
                    const { examHistory, password: _legacyPassword, ...profileToSync } = userData;
                    fetch(`${FIREBASE_DB_URL}/users/${safeKey}.json`, {
                        method: 'PATCH',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(profileToSync)
                    }).catch(() => {});
                }
            }

            // Auth đúng nhưng hồ sơ trống (mới tạo Auth, hồ sơ bị xóa):
            // dựng hồ sơ tối thiểu để học sinh vẫn vào được, SBD cấp sau.
            if (authFirstOk && !userData) {
                userData = Object.assign({
                    name: email.split('@')[0], sbd: '', documents: [], dob: '',
                    phone: '', school: '', className: '', examHistory: [],
                    avatar: '', streak: 0, balance: 0, walletHistory: [],
                    lastExamDate: null
                }, existingUsers[email] || {});
                if (!FIREBASE_DB_URL.includes("DAN_LINK")) {
                    const { password: _p, passwordHash: _h, passwordSalt: _s, passwordAlgo: _a, ...toSave } = userData;
                    fetch(`${FIREBASE_DB_URL}/users/${safeKey}.json`, {
                        method: 'PATCH',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(toSave)
                    }).catch(() => {});
                }
            }
            // Database đã khóa mà Auth không qua được: không cho vào chỉ
            // bằng bản hồ sơ lưu trên máy (mật khẩu cũ có thể đã bị đổi).
            // Học sinh cũ chưa chuyển đổi vẫn vào được ở giai đoạn chưa
            // khóa, vì lúc đó đọc hồ sơ không bị chặn (cloudDenied=false).
            const authResult = authFirstOk
                ? { ok: true, legacy: false, viaAuth: true }
                : (cloudDenied && typeof vlcmFirebaseAuthEnabled === 'function' && vlcmFirebaseAuthEnabled())
                    ? { ok: false, legacy: false }
                    : userData
                        ? await vlcmAuthenticate(email, password, userData)
                        : { ok: false, legacy: false };
            if (userData && authResult.ok) {
                if (authResult.legacy) {
                    // Hồ sơ cũ còn mật khẩu chữ thường: chuyển sang bản băm
                    // và xóa chữ thường khỏi Firebase + máy này.
                    vlcmUpgradePasswordHash(email, password);
                }
                document.getElementById('login-error').classList.add('hidden');
                try {
                    const rememberBox = document.getElementById('auth-remember');
                    if (rememberBox && rememberBox.checked) localStorage.setItem('vlcm_remember_email', email);
                    else localStorage.removeItem('vlcm_remember_email');
                } catch (e) {}
                currentSessionEmail = email;
                // Phiên đăng nhập không giữ mật khẩu/bản băm trong bộ nhớ.
                currentUser = vlcmStripSecrets(userData);
                // Lưu phiên bền trên máy này: tải lại trang/mở tab mới
                // tự đăng nhập lại, không phụ thuộc handoff một lần.
                if (typeof vlcmSaveSession === 'function') vlcmSaveSession();
                if (!currentUser.examHistory) currentUser.examHistory = [];
                currentUser.balance = Math.max(0, Math.round(Number(currentUser.balance) || 0));
                if (!Array.isArray(currentUser.walletHistory)) currentUser.walletHistory = [];
                // Quyền khóa học theo từng tài khoản: xử lý quyền cũ dùng
                // chung trên máy (chỉ đồng bộ nếu đúng chủ) và đệm quyền
                // của riêng tài khoản này, không dùng ké của tài khoản trước.
                if (typeof migrateLegacyDeviceScopes === 'function') migrateLegacyDeviceScopes();
                if (typeof cacheAccountScopes === 'function' && typeof getVipScopes === 'function') cacheAccountScopes(getVipScopes());

                if (typeof persistExamHistoryToFirebase === 'function') persistExamHistoryToFirebase();
                checkAndUpdateStreakOnLogin();
                updateShopBadge();
                ensureCurrentUserSbd();
                syncScoresFromHistory();
                loadMixedExamsForUser().then(() => { if (typeof filterTHPT === 'function') filterTHPT('math'); });
                if (typeof syncPublicScore === 'function') syncPublicScore();

                document.getElementById('display-user-name').textContent = currentUser.name;
                applyAppTheme(currentUser.theme || localStorage.getItem('vlcm_theme') || 'luxury');
                applyAppFont(currentUser.font || localStorage.getItem('vlcm_font') || 'be-vietnam');
                renderUserAvatar();
                if (typeof refreshVlcmWalletBalance === 'function') refreshVlcmWalletBalance();
                if (typeof loadCoursePrices === 'function') loadCoursePrices(true);
                
                // Mờ dần màn đăng nhập rồi mới ẩn, màn chính mờ dần hiện ra
                const authView = document.getElementById('view-auth');
                const appView = document.getElementById('app-container');
                authView.style.opacity = '0';
                appView.classList.replace('hidden', 'flex');
                appView.style.opacity = '0';
                void appView.offsetWidth;
                appView.style.opacity = '1';
                renderExamLists();
                if (typeof preloadExamQuestionsWhenIdle === 'function') preloadExamQuestionsWhenIdle();
                // Đợi màn chính hiện rõ rồi mới trượt màn trang chủ vào,
                // không thì hiệu ứng trượt bị màn mờ che mất.
                setTimeout(() => {
                    authView.classList.add('hidden');
                    authView.style.opacity = '';
                    appView.style.opacity = '';
                    switchView('home');
                    renderExamCountdown();
                    maybeShowExamDayLuckModal();
                }, 450);
            } else {
                setAuthLoading('btn-login-submit', false, '', 'Đăng nhập');
                document.getElementById('login-error').classList.remove('hidden');
            }
        }
        function logoutUser(event) {
            event.preventDefault();
            setAuthLoading('btn-login-submit', false, '', 'Đăng nhập');
            // Xóa phiên trong bộ nhớ: quyền khóa học và số dư của tài
            // khoản vừa đăng xuất không còn hiệu lực trên máy này nữa,
            // tài khoản đăng nhập tiếp theo chỉ thấy quyền của chính nó.
            currentSessionEmail = null;
            currentUser = null;
            if (typeof vlcmClearSavedSession === 'function') vlcmClearSavedSession();
            if (typeof vlcmClearAuthTokens === 'function') vlcmClearAuthTokens();
            if (typeof closeMoneyHub === 'function') closeMoneyHub();
            if (typeof updateShopBadge === 'function') updateShopBadge();
            if (typeof renderVlcmWalletBalance === 'function') renderVlcmWalletBalance();
            if (typeof renderExamLists === 'function') renderExamLists();
            // Mờ dần màn chính rồi mới ẩn, màn đăng nhập mờ dần hiện ra
            const authView = document.getElementById('view-auth');
            const appView = document.getElementById('app-container');
            appView.style.opacity = '0';
            authView.classList.remove('hidden');
            authView.style.opacity = '0';
            void authView.offsetWidth;
            authView.style.opacity = '1';
            setTimeout(() => {
                appView.classList.replace('flex', 'hidden');
                appView.style.opacity = '';
                authView.style.opacity = '';
            }, 450);
        }

        function toggleDropdown() {
            document.getElementById('profile-dropdown').classList.toggle('hidden');
        }
        function toggleCoursesMenu(forceOpen = false) {
            const submenu = document.getElementById('courses-submenu');
            const arrow = document.getElementById('courses-menu-arrow');
            if (!submenu || !arrow) return;

            if (forceOpen) {
                submenu.classList.remove('hidden');
                arrow.classList.add('rotate-180');
            } else {
                const isHidden = submenu.classList.toggle('hidden');
                arrow.classList.toggle('rotate-180', !isHidden);
            }
        }

