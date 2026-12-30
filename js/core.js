        // Đăng ký Service Worker để app cài được lên điện thoại (PWA).
        // Chỉ chạy khi mở web qua http(s); mở file trực tiếp trên máy thì bỏ qua.
        if ('serviceWorker' in navigator && (location.protocol === 'http:' || location.protocol === 'https:')) {
            window.addEventListener('load', () => {
                navigator.serviceWorker.register('sw.js').catch(() => {});
            });
        }

        // File PDF của cô nằm trong thư mục file/ trên GitHub.
        // Chỉ cần ghi tên file (VD: bvt-bai-01-so-hoc.pdf), web tự tìm trong files/.
        function resolveVlcmFile(url) {
            const value = String(url || '').trim();
            if (!value || /^https?:\/\//i.test(value) || value.startsWith('data:') || value.startsWith('/')) return value;
            if (value.includes('/')) return value;
            return 'file/' + value;
        }

        // --- CÁC BIẾN TOÀN CỤC ---
        let currentSessionEmail = null;
        let currentUser = null;

        // --- PHIÊN ĐĂNG NHẬP BỀN TRÊN MÁY NÀY ---
        // Trước đây phiên chỉ nằm trong bộ nhớ của từng tab: mở tab mới
        // (phòng luyện/ghép đề) phải chuyển phiên một lần qua handoff,
        // handoff lỗi/hết hạn là tab mới văng về sảnh đăng nhập. Nay lưu
        // phiên (email + hồ sơ ĐÃ BỎ mật khẩu/bản băm, làm nhẹ) vào
        // localStorage khi đăng nhập; tải trang/tab mới tự khôi phục.
        // Đăng xuất xóa phiên đã lưu. Handoff token chỉ còn nhiệm vụ
        // đưa vào đúng phòng/đề, không còn là điều kiện để được đăng nhập.
        const VLCM_SESSION_KEY = 'vlcm_session_v1';
        function vlcmSlimUserForStorage(user) {
            let copy;
            if (typeof vlcmStripSecrets === 'function') copy = vlcmStripSecrets(user);
            else {
                copy = Object.assign({}, user || {});
                delete copy.password;
                delete copy.passwordHash;
                delete copy.passwordSalt;
                delete copy.passwordAlgo;
            }
            copy = Object.assign({}, copy || {});
            // Hồ sơ lớn (lịch sử nhiều bài + avatar) nhân đôi sang
            // localStorage dễ chạm quota: bỏ phần nặng không cần cho
            // việc khôi phục phiên/vào phòng ở tab mới.
            if (typeof copy.avatar === 'string' && copy.avatar.length > 60000) delete copy.avatar;
            if (Array.isArray(copy.examHistory)) {
                copy.examHistory = copy.examHistory.map((entry) => {
                    if (!entry || typeof entry !== 'object') return entry;
                    const slim = Object.assign({}, entry);
                    delete slim.savedAnswers;
                    delete slim.topicStats;
                    return slim;
                });
            }
            if (Array.isArray(copy.walletHistory) && copy.walletHistory.length > 20) {
                copy.walletHistory = copy.walletHistory.slice(0, 20);
            }
            return copy;
        }
        function vlcmSaveSession(email, user) {
            const saveEmail = email || currentSessionEmail;
            const saveUser = user || currentUser;
            if (!saveEmail || !saveUser || typeof saveUser !== 'object') return false;
            try { localStorage.removeItem('vlcm_logged_out'); } catch (e) {}
            const slim = vlcmSlimUserForStorage(saveUser);
            try {
                localStorage.setItem(VLCM_SESSION_KEY, JSON.stringify({
                    v: 1, email: saveEmail, user: slim, savedAt: Date.now()
                }));
                return true;
            } catch (e) {
                // Chạm quota: thử bản nhẹ hơn nữa (bỏ avatar, giữ 50 bài
                // gần nhất) thay vì mất hẳn phiên.
                try {
                    const lighter = Object.assign({}, slim);
                    delete lighter.avatar;
                    if (Array.isArray(lighter.examHistory)) lighter.examHistory = lighter.examHistory.slice(0, 50);
                    delete lighter.walletHistory;
                    localStorage.setItem(VLCM_SESSION_KEY, JSON.stringify({
                        v: 1, email: saveEmail, user: lighter, savedAt: Date.now()
                    }));
                    return true;
                } catch (e2) { return false; }
            }
        }
        function vlcmClearSavedSession() {
            try { localStorage.removeItem(VLCM_SESSION_KEY); } catch (e) {}
            try { localStorage.setItem('vlcm_logged_out', '1'); } catch (e) {}
        }
        function vlcmReadSavedSession() {
            let data = null;
            try { data = JSON.parse(localStorage.getItem(VLCM_SESSION_KEY) || 'null'); } catch (e) {}
            if (!data || typeof data !== 'object'
                || typeof data.email !== 'string' || !data.email.includes('@')
                || !data.user || typeof data.user !== 'object' || Array.isArray(data.user)) {
                return null;
            }
            return data;
        }
        let currentExamId = null;
        let currentExamType = 'TSA'; 
        let userAnswers = {};
        let markedQuestions = new Set();
        let totalExamTime = 0;
        let currentExamTime = 0;
        let soloTimerInterval;
        let lastActiveViewBeforeExam = 'exam-list';
// Dán link Realtime Database của bạn vào đây (không có dấu / ở cuối)
const FIREBASE_DB_URL = "https://vlcm-study-default-rtdb.asia-southeast1.firebasedatabase.app";

        // --- GIAO DIỆN SÁNG / SANG TRỌNG + AVATAR ---
        function normalizeAppTheme(theme) {
            return theme === 'light' ? 'light' : 'luxury';
        }
        function syncThemeOptions(theme) {
            document.querySelectorAll('[data-theme-option]').forEach(option => {
                const isActive = option.dataset.themeOption === theme;
                option.classList.toggle('active', isActive);
                option.setAttribute('aria-pressed', isActive ? 'true' : 'false');
            });
        }
        function applyAppTheme(theme) {
            const normalized = normalizeAppTheme(theme);
            document.body.classList.toggle('theme-light', normalized === 'light');
            document.body.classList.toggle('theme-luxury', normalized === 'luxury');
            const themeMeta = document.querySelector('meta[name="theme-color"]');
            if (themeMeta) themeMeta.setAttribute('content', normalized === 'light' ? '#eef4fb' : '#1e3a8a');
            syncThemeOptions(normalized);
            return normalized;
        }
        function setAppTheme(theme) {
            const normalized = applyAppTheme(theme);
            try { localStorage.setItem('vlcm_theme', normalized); } catch (e) {}
            if (currentUser) {
                currentUser.theme = normalized;
                persistCurrentUserProfile();
            }
            showToast(normalized === 'light' ? 'Đã chuyển sang nền sáng!' : 'Đã chuyển sang nền sang trọng!');
        }
        function normalizeAppFont(font) {
            return ['be-vietnam', 'inter', 'lexend'].includes(font) ? font : 'be-vietnam';
        }
        function syncFontOptions(font) {
            document.querySelectorAll('[data-font-option]').forEach(option => {
                const isActive = option.dataset.fontOption === font;
                option.classList.toggle('active', isActive);
                option.setAttribute('aria-pressed', isActive ? 'true' : 'false');
            });
        }
        function applyAppFont(font) {
            const normalized = normalizeAppFont(font);
            document.body.dataset.font = normalized;
            syncFontOptions(normalized);
            return normalized;
        }
        function setAppFont(font) {
            const normalized = applyAppFont(font);
            try { localStorage.setItem('vlcm_font', normalized); } catch (e) {}
            if (currentUser) {
                currentUser.font = normalized;
                persistCurrentUserProfile();
            }
            const labels = { 'be-vietnam': 'Be Vietnam Pro', inter: 'Inter', lexend: 'Lexend' };
            showToast('Đã đổi font chữ sang ' + labels[normalized] + '!');
        }
        // --- CHẾ ĐỘ MÁY TÍNH TRÊN ĐIỆN THOẠI ---
        // Bật: viewport rộng 1280 như màn hình máy tính nên toàn bộ web
        // (kể cả phòng thi Đọc hiểu/Khoa học hai cột) hiện bố cục máy tính,
        // trình duyệt tự thu vừa màn hình, phóng to hai ngón tay được.
        // Tắt: viewport theo chiều rộng thiết bị, giao diện điện thoại như cũ.
        // Lựa chọn lưu theo thiết bị (localStorage), mặc định tắt. Script
        // trong <head> của index.html áp dụng sớm khi mở web để không nhấp nháy.
        const VLCM_DESKTOP_MODE_KEY = 'vlcm_desktop_mode';
        const VLCM_VIEWPORT_DESKTOP = 'width=1280';
        const VLCM_VIEWPORT_MOBILE = 'width=device-width, initial-scale=1.0';
        function isDesktopModeOn() {
            try { return localStorage.getItem(VLCM_DESKTOP_MODE_KEY) === '1'; } catch (e) { return false; }
        }
        function syncDesktopModeToggle() {
            const on = isDesktopModeOn();
            const toggle = document.getElementById('desktop-mode-toggle');
            if (toggle) {
                toggle.setAttribute('aria-checked', on ? 'true' : 'false');
                toggle.classList.toggle('on', on);
            }
            const state = document.getElementById('desktop-mode-state');
            if (state) {
                state.textContent = on
                    ? 'Đang bật: giao diện như máy tính, phóng to bằng hai ngón tay'
                    : 'Đang tắt: giao diện điện thoại như hiện tại';
            }
            return on;
        }
        function applyDesktopMode(on) {
            const viewport = document.getElementById('vlcm-viewport')
                || document.querySelector('meta[name="viewport"]');
            if (viewport) viewport.setAttribute('content', on ? VLCM_VIEWPORT_DESKTOP : VLCM_VIEWPORT_MOBILE);
            document.documentElement.classList.toggle('vlcm-desktop-mode', !!on);
            // Báo cho các phần đo chiều rộng (thanh kéo cột phòng thi...)
            // tính lại theo bố cục mới, không cần tải lại trang.
            const notifyResize = () => { try { window.dispatchEvent(new Event('resize')); } catch (e) {} };
            if (window.requestAnimationFrame) requestAnimationFrame(notifyResize);
            setTimeout(notifyResize, 80);
            setTimeout(notifyResize, 350);
        }
        function toggleDesktopMode() {
            const next = !isDesktopModeOn();
            try { localStorage.setItem(VLCM_DESKTOP_MODE_KEY, next ? '1' : '0'); } catch (e) {}
            applyDesktopMode(next);
            syncDesktopModeToggle();
            showToast(next
                ? 'Đã bật chế độ máy tính: giao diện như màn hình lớn, phóng to bằng hai ngón tay nhé!'
                : 'Đã tắt chế độ máy tính: về giao diện điện thoại như cũ.');
        }
        function renderUserAvatar() {
            const name = (currentUser && currentUser.name) ? currentUser.name : 'Người dùng';
            const initial = name.trim().charAt(0).toUpperCase() || 'U';
            const avatar = currentUser && typeof currentUser.avatar === 'string' && currentUser.avatar.startsWith('data:image/')
                ? currentUser.avatar
                : '';
            const headerAvatar = document.getElementById('display-user-avatar');
            if (headerAvatar) {
                headerAvatar.innerHTML = avatar ? `<img src="${avatar}" alt="Ảnh đại diện của ${name}">` : initial;
            }
            const quickPreview = document.getElementById('quick-avatar-preview');
            if (quickPreview) quickPreview.innerHTML = avatar ? `<img src="${avatar}" alt="Ảnh đại diện của ${name}">` : initial;
            const quickName = document.getElementById('quick-avatar-name');
            if (quickName) quickName.textContent = name;
            const quickEmail = document.getElementById('quick-avatar-email');
            if (quickEmail) quickEmail.textContent = currentSessionEmail || 'Học viên VLCM';
            const quickRemoveBtn = document.getElementById('btn-quick-remove-avatar');
            if (quickRemoveBtn) quickRemoveBtn.classList.toggle('hidden', !avatar);
            // Cột trái trang Cài đặt tài khoản (demo 4): avatar + tên + SBD/vai trò thật.
            const settingsAvatar = document.getElementById('settings-avatar');
            if (settingsAvatar) settingsAvatar.innerHTML = avatar ? `<img src="${avatar}" alt="Ảnh đại diện">` : initial;
            const settingsName = document.getElementById('settings-user-name');
            if (settingsName) settingsName.textContent = name;
            const isTeacher = (typeof isCommunityAdmin === 'function' && isCommunityAdmin())
                || String(currentSessionEmail || '').toLowerCase() === 'trhuyvan270809@gmail.com'
                || !!(currentUser && (currentUser.isAdmin || currentUser.role === 'admin' || currentUser.role === 'teacher'));
            const roleLabel = isTeacher ? 'Giáo viên' : 'Học viên';
            const settingsMeta = document.getElementById('settings-user-meta');
            if (settingsMeta) settingsMeta.textContent = [currentUser && currentUser.sbd, roleLabel].filter(Boolean).join(' · ');
            const roleInput = document.getElementById('profile-role');
            if (roleInput) roleInput.value = roleLabel;
        }
        function openWebSettings() {
            const dropdown = document.getElementById('profile-dropdown');
            if (dropdown) dropdown.classList.add('hidden');
            renderUserAvatar();
            if (currentUser) {
                applyAppTheme(currentUser.theme || localStorage.getItem('vlcm_theme') || 'luxury');
                applyAppFont(currentUser.font || localStorage.getItem('vlcm_font') || 'be-vietnam');
            }
            syncDesktopModeToggle();
            const modal = document.getElementById('modal-web-settings');
            if (modal) modal.classList.remove('hidden');
        }
        function closeWebSettings() {
            const modal = document.getElementById('modal-web-settings');
            if (modal) modal.classList.add('hidden');
        }
        function persistCurrentUserProfile() {
            if (!currentUser || !currentSessionEmail) return;
            vlcmSaveSession();
            try {
                const users = JSON.parse(localStorage.getItem('yaecute_users') || '{}');
                users[currentSessionEmail] = vlcmMergeLocalSecrets(users[currentSessionEmail], currentUser);
                localStorage.setItem('yaecute_users', JSON.stringify(users));
            } catch (e) {}
            if (!FIREBASE_DB_URL.includes('DAN_LINK')) {
                const safeKey = currentSessionEmail.replace(/[.#$\[\]]/g, '_');
                fetch(`${FIREBASE_DB_URL}/users/${safeKey}.json`, {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        name: currentUser.name || '',
                        dob: currentUser.dob || '',
                        phone: currentUser.phone || '',
                        school: currentUser.school || '',
                        className: currentUser.className || '',
                        avatar: currentUser.avatar || null,
                        sbd: currentUser.sbd || null,
                        theme: normalizeAppTheme(currentUser.theme),
                        font: normalizeAppFont(currentUser.font)
                    })
                }).catch(() => {});
            }
        }
        function toggleChangePasswordVisibility(inputId, button) {
            const input = document.getElementById(inputId);
            if (!input) return;
            const showing = input.type === 'text';
            input.type = showing ? 'password' : 'text';
            const icon = button ? button.querySelector('i') : null;
            if (icon) icon.className = showing ? 'fa-solid fa-eye' : 'fa-solid fa-eye-slash';
        }
        async function changePassword(event) {
            event.preventDefault();
            if (!currentUser || !currentSessionEmail) {
                showToast('Bạn đăng nhập lại rồi đổi mật khẩu nhé.');
                return;
            }
            const currentInput = document.getElementById('change-pass-current');
            const newInput = document.getElementById('change-pass-new');
            const confirmInput = document.getElementById('change-pass-confirm');
            const button = document.getElementById('btn-change-password');
            const currentPassword = currentInput ? currentInput.value : '';
            const newPassword = newInput ? newInput.value : '';
            const confirmPassword = confirmInput ? confirmInput.value : '';
            // currentUser không giữ mật khẩu: lấy bản băm đã lưu trên máy
            // (hoặc hồ sơ cũ) để kiểm tra mật khẩu hiện tại.
            let storedAccount = null;
            try {
                const storedUsers = JSON.parse(localStorage.getItem('yaecute_users') || '{}') || {};
                storedAccount = storedUsers[currentSessionEmail] || null;
            } catch (e) {}
            if (!storedAccount && typeof FIREBASE_DB_URL !== 'undefined' && !FIREBASE_DB_URL.includes('DAN_LINK')) {
                try {
                    const safeKey = currentSessionEmail.replace(/[.#$\[\]]/g, '_');
                    const res = await fetch(`${FIREBASE_DB_URL}/users/${encodeURIComponent(safeKey)}.json`);
                    if (res.ok) storedAccount = await res.json();
                } catch (e) {}
            }
            const verifiedCurrent = storedAccount
                ? await vlcmVerifyPassword(storedAccount, currentPassword)
                : { ok: false };
            // Đã bật Firebase Auth thì mật khẩu hiện tại đúng là đăng nhập
            // lại được bằng chính mật khẩu đó.
            let authVerified = false;
            if (!verifiedCurrent.ok && typeof vlcmFirebaseAuthEnabled === 'function' && vlcmFirebaseAuthEnabled()) {
                try { await vlcmAuthSignIn(currentSessionEmail, currentPassword); authVerified = true; }
                catch (e) {}
            }
            if (!verifiedCurrent.ok && !authVerified) {
                showToast('Mật khẩu hiện tại chưa đúng, bạn kiểm tra lại nhé.');
                if (currentInput) currentInput.focus();
                return;
            }
            if (newPassword.length < 6) {
                showToast('Mật khẩu mới cần từ 6 ký tự trở lên nhé.');
                if (newInput) newInput.focus();
                return;
            }
            if (newPassword !== confirmPassword) {
                showToast('Hai lần nhập mật khẩu mới chưa giống nhau.');
                if (confirmInput) confirmInput.focus();
                return;
            }
            if (newPassword === currentPassword) {
                showToast('Mật khẩu mới đang trùng mật khẩu hiện tại.');
                if (newInput) newInput.focus();
                return;
            }
            if (button) {
                button.disabled = true;
                button.classList.add('opacity-60', 'cursor-not-allowed');
            }
            try {
                // Đã bật Firebase Auth: đổi mật khẩu ngay trên Firebase Auth
                // trước, hồ sơ Database chỉ xóa bản băm cũ.
                if (vlcmFirebaseAuthEnabled()) await vlcmAuthChangePassword(newPassword);
                const hashedNew = await vlcmHashPassword(newPassword);
                if (!FIREBASE_DB_URL.includes('DAN_LINK')) {
                    const safeKey = currentSessionEmail.replace(/[.#$\[\]]/g, '_');
                    const response = await fetch(`${FIREBASE_DB_URL}/users/${safeKey}.json`, {
                        method: 'PATCH',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(Object.assign(
                            { password: null },
                            vlcmFirebaseAuthEnabled() ? { passwordHash: null, passwordSalt: null, passwordAlgo: null } : hashedNew
                        ))
                    });
                    if (!response.ok) throw new Error('firebase');
                }
                try {
                    const users = JSON.parse(localStorage.getItem('yaecute_users') || '{}');
                    users[currentSessionEmail] = Object.assign(
                        vlcmStripSecrets(currentUser),
                        vlcmFirebaseAuthEnabled() ? {} : hashedNew
                    );
                    localStorage.setItem('yaecute_users', JSON.stringify(users));
                } catch (e) {}
                if (currentInput) currentInput.value = '';
                if (newInput) newInput.value = '';
                if (confirmInput) confirmInput.value = '';
                showToast('Đã đổi mật khẩu thành công!');
            } catch (e) {
                showToast('Chưa đổi được mật khẩu, bạn kiểm tra mạng rồi thử lại nhé.');
            } finally {
                if (button) {
                    button.disabled = false;
                    button.classList.remove('opacity-60', 'cursor-not-allowed');
                }
            }
        }
        function handleAvatarUpload(event) {
            const input = event.target;
            const file = input.files && input.files[0];
            if (!file) return;
            if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
                showToast('Bạn chọn ảnh JPG, PNG hoặc WebP nhé.');
                input.value = '';
                return;
            }
            if (file.size > 8 * 1024 * 1024) {
                showToast('Ảnh hơi lớn, bạn chọn ảnh dưới 8 MB nhé.');
                input.value = '';
                return;
            }
            const reader = new FileReader();
            reader.onload = () => {
                const img = new Image();
                img.onload = () => {
                    const size = 256;
                    const canvas = document.createElement('canvas');
                    canvas.width = size;
                    canvas.height = size;
                    const ctx = canvas.getContext('2d');
                    const cropSize = Math.min(img.naturalWidth, img.naturalHeight);
                    const sx = (img.naturalWidth - cropSize) / 2;
                    const sy = (img.naturalHeight - cropSize) / 2;
                    ctx.drawImage(img, sx, sy, cropSize, cropSize, 0, 0, size, size);
                    if (!currentUser) return;
                    currentUser.avatar = canvas.toDataURL('image/jpeg', 0.85);
                    renderUserAvatar();
                    persistCurrentUserProfile();
                    if (typeof syncRtMyAvatar === 'function') syncRtMyAvatar();
                    showToast('Đã cập nhật ảnh đại diện!');
                    input.value = '';
                };
                img.onerror = () => { showToast('Không đọc được ảnh này, bạn thử ảnh khác nhé.'); input.value = ''; };
                img.src = reader.result;
            };
            reader.onerror = () => { showToast('Không đọc được ảnh này, bạn thử ảnh khác nhé.'); input.value = ''; };
            reader.readAsDataURL(file);
        }
        function removeAvatar() {
            if (!currentUser) return;
            delete currentUser.avatar;
            renderUserAvatar();
            persistCurrentUserProfile();
            if (typeof syncRtMyAvatar === 'function') syncRtMyAvatar();
            showToast('Đã xóa ảnh đại diện!');
        }
        window.addEventListener('DOMContentLoaded', () => {
            let savedTheme = 'luxury';
            let savedFont = 'be-vietnam';
            try {
                savedTheme = localStorage.getItem('vlcm_theme') || 'luxury';
                savedFont = localStorage.getItem('vlcm_font') || 'be-vietnam';
            } catch (e) {}
            applyAppTheme(savedTheme);
            applyAppFont(savedFont);
        });

        // Intro đầu trang đã bỏ: đăng nhập hiện ngay, 2 bên trượt nhẹ vào.
        function skipIntro() {
            const authView = document.getElementById('view-auth');
            if (authView) authView.classList.add('auth-show');
        }
        window.addEventListener('DOMContentLoaded', skipIntro);

        // --- INTRO LOGO LẮP RÁP + BÚT QUỆT KHI BẮT ĐẦU THI (~2,4 giây, bấm bỏ qua) ---
        let examIntroFinish = null;
        function playLogoBounce(callback) {
            const overlay = document.getElementById('logo-bounce-overlay');
            if (!overlay) { if (typeof callback === 'function') callback(); return; }
            if (examIntroFinish) { const f = examIntroFinish; examIntroFinish = null; f(); }
            let done = false;
            const finish = () => {
                if (done) return; done = true;
                examIntroFinish = null;
                overlay.classList.remove('active');
                overlay.style.removeProperty('display');
                overlay.style.removeProperty('opacity');
                overlay.style.removeProperty('visibility');
                overlay.style.removeProperty('pointer-events');
                overlay.style.removeProperty('z-index');
                if (typeof callback === 'function') callback();
            };
            examIntroFinish = finish;
            overlay.classList.remove('active');
            // Ép hiện bằng inline style: CSS/theme/cache cũ không được
            // phép nuốt intro (Alice báo ấn vào phòng không thấy intro).
            overlay.style.display = 'flex';
            overlay.style.visibility = 'visible';
            overlay.style.pointerEvents = 'auto';
            overlay.style.zIndex = '99998';
            overlay.style.opacity = '1';
            void overlay.offsetWidth; // restart animation mỗi lần thi
            overlay.classList.add('active');
            setTimeout(finish, 2200);
        }
        function skipExamIntro() { if (examIntroFinish) examIntroFinish(); }

        // --- ĐÓNG / MỞ SIDEBAR TRÊN ĐIỆN THOẠI ---
        // --- ĐÓNG / MỞ SIDEBAR TRÊN CẢ MÁY TÍNH VÀ ĐIỆN THOẠI ---
        function toggleMobileSidebar() {
            const sidebar = document.getElementById('main-sidebar');
            const backdrop = document.getElementById('mobile-sidebar-backdrop');
            if (!sidebar) return;

            if (window.innerWidth >= 768) {
                // Máy tính: thu gọn / mở rộng mượt và tự nhớ trạng thái
                const isCollapsed = sidebar.classList.toggle('sidebar-collapsed');
                localStorage.setItem('vlcm_sidebar_collapsed', isCollapsed ? '1' : '0');
            } else {
                // Điện thoại: bật / tắt ngăn kéo như cũ
                if (sidebar.classList.contains('hidden')) {
                    sidebar.classList.remove('hidden');
                    sidebar.classList.add('flex');
                    backdrop.classList.remove('hidden');
                } else {
                    sidebar.classList.add('hidden');
                    sidebar.classList.remove('flex');
                    backdrop.classList.add('hidden');
                }
            }
        }

        // Tự động khôi phục trạng thái đóng/mở sidebar lần truy cập trước
        window.addEventListener('DOMContentLoaded', () => {
            if (localStorage.getItem('vlcm_sidebar_collapsed') === '1') {
                document.getElementById('main-sidebar')?.classList.add('sidebar-collapsed');
            }
        });

        // --- HÀM RENDER THẺ ĐỀ THI DÙNG CHUNG (CÓ NGÔI SAO ĐÁNH DẤU ĐÃ LÀM) ---
        function buildExamCardHTML(exam) {
            const isTSA = exam.type === 'TSA';
            const isHSA = exam.type === 'HSA';
            const isStarred = currentUser && Array.isArray(currentUser.starredExams) && currentUser.starredExams.includes(exam.id);
            
            const coverBgClass = isTSA ? 'bg-purple-100' : (isHSA ? 'bg-emerald-100' : 'bg-blue-100');
            const btnBgClass = isTSA ? 'bg-purple-600 hover:bg-purple-700' : (isHSA ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-blue-600 hover:bg-blue-700');
            const qIconBgClass = isTSA ? 'bg-purple-50 text-purple-600' : (isHSA ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-blue-500');
            const actualCount = (allExamsData[exam.id] && allExamsData[exam.id].length > 0) ? allExamsData[exam.id].length : exam.questionsCount;

            // Bìa VLCM vẽ bằng CSS (không phụ thuộc ảnh ngoài dễ hỏng):
            // gradient theo loại đề + mã đề lớn + tên phần thi.
            const titleParts = String(exam.title || '').split(' - ');
            const rawCode = (titleParts[0] || exam.id || '').trim();
            // Đề THPT không có mã ngắn: phần đầu tiêu đề dài 20–46 ký tự,
            // để nguyên ở cỡ chữ lớn sẽ tràn/cắt bìa. Khi đó bìa hiện tên môn
            // lớn, dòng dưới là trường/sở; tiêu đề đầy đủ vẫn ở thân thẻ.
            const subjectLabel = { math: 'TOÁN HỌC', chemistry: 'HÓA HỌC', physics: 'VẬT LÍ', biology: 'SINH HỌC' }[exam.subject || exam.category] || 'THPT';
            const examCode = rawCode.length <= 12 ? rawCode : subjectLabel;
            const examPart = titleParts.slice(1).join(' - ').trim() || (isTSA ? 'Đánh giá tư duy' : (isHSA ? 'Đánh giá năng lực' : 'Tốt nghiệp THPT'));
            // Bìa demo 3: nền indigo nhạt, icon lớn mờ bên phải, chữ đậm.
            const shadeByCat = { math:'#312e81', science:'#4f46e5', reading:'#818cf8', comprehensive:'#1e1b4b', chemistry:'#4f46e5', physics:'#312e81', biology:'#818cf8' };
            const coverShade = shadeByCat[exam.category] || (isHSA ? '#4f46e5' : '#312e81');
            const typeLabel = isTSA ? 'VLCM \u00b7 TSA' : (isHSA ? 'VLCM \u00b7 HSA' : 'VLCM \u00b7 THPT');
            const iconPaths = {
                math: '<path d="M20 10 V110 H140" fill="none"/><path d="M35 25 Q80 150 130 35" fill="none"/>',
                science: '<circle cx="80" cy="70" r="7" fill="currentColor" stroke="none"/><ellipse cx="80" cy="70" rx="62" ry="24" fill="none"/><ellipse cx="80" cy="70" rx="62" ry="24" transform="rotate(60 80 70)" fill="none"/><ellipse cx="80" cy="70" rx="62" ry="24" transform="rotate(120 80 70)" fill="none"/>',
                reading: '<path d="M80 30 C60 15 35 15 18 22 V112 C35 105 60 105 80 120 C100 105 125 105 142 112 V22 C125 15 100 15 80 30 Z" fill="none"/><path d="M80 30 V120" fill="none"/>'
            };
            const iconKey = exam.category === 'reading' ? 'reading' : (exam.category === 'math' ? 'math' : 'science');
            const mediaHTML = `
                <svg class="vlcm-cover-icon" viewBox="0 0 160 140" style="color:${coverShade};" aria-hidden="true" stroke="currentColor" stroke-width="4" stroke-linecap="round">${iconPaths[iconKey]}</svg>
                <div class="vlcm-cover-body">
                    <span class="vlcm-cover-pill" style="background:${coverShade};">${typeLabel}</span>
                    <div class="vlcm-cover-part">${examPart}</div>
                    <div class="vlcm-cover-code" style="color:${coverShade};">${examCode}</div>
                    <div class="vlcm-cover-meta">${actualCount} câu \u00b7 ${exam.time} phút</div>
                </div>`;

            const starBtnClass = isStarred
                ? 'bg-amber-50 border-amber-300 text-amber-400'
                : 'bg-white/90 border-gray-200 text-gray-400 hover:text-amber-400';
            const starIconClass = isStarred ? 'fa-solid fa-star' : 'fa-regular fa-star';

            return `
                <div class="vlcm-exam-card bg-white rounded-2xl shadow-sm border border-gray-200 hover:border-blue-300 overflow-hidden flex flex-col hover:shadow-md transition">
                    <div class="relative h-48 overflow-hidden vlcm-exam-cover">
                        ${mediaHTML}
                        <button type="button"
                                onclick="toggleExamStar(event, '${exam.id}')"
                                data-star-exam="${exam.id}"
                                title="${isStarred ? 'Đã làm xong (nhấn để bỏ đánh dấu)' : 'Nhấn để đánh dấu đã làm đề này'}"
                                class="absolute top-3 left-3 w-8 h-8 rounded-full border shadow-sm flex items-center justify-center transition-all hover:scale-110 active:scale-95 cursor-pointer z-10 ${starBtnClass}">
                            <i class="${starIconClass} text-sm"></i>
                        </button>
                                            </div>
                    <div class="p-5 flex flex-col flex-1">
                        <h3 class="text-lg font-bold text-gray-800 mb-4 mt-2 leading-snug">${exam.title}</h3>
                        <div class="flex gap-4 mb-6 text-sm text-gray-600 mt-auto">
                            <div class="flex items-center gap-2">
                                <div class="w-8 h-8 rounded-full ${qIconBgClass} flex items-center justify-center"><i class="fa-regular fa-circle-question"></i></div>
                                <div><span class="block text-[10px] text-gray-400 uppercase">Câu hỏi</span><span class="font-bold">${actualCount} câu</span></div>
                            </div>
                            <div class="flex items-center gap-2">
                                <div class="w-8 h-8 rounded-full bg-green-50 flex items-center justify-center text-green-500"><i class="fa-regular fa-clock"></i></div>
                                <div><span class="block text-[10px] text-gray-400 uppercase">Thời gian</span><span class="font-bold">${exam.time} phút</span></div>
                            </div>
                        </div>
                        <button onclick="openConfirmModal('${exam.id}')" class="w-full ${btnBgClass} text-white font-bold py-2.5 rounded-lg transition-colors text-sm">Bắt đầu thi</button>
                    </div>
                </div>`;
        }

        // --- HÀM BẬT / TẮT NGÔI SAO ĐÁNH DẤU ĐÃ LÀM ĐỀ ---
        function toggleExamStar(event, examId) {
            event.stopPropagation();
            if (!currentUser || !currentSessionEmail) return;

            if (!Array.isArray(currentUser.starredExams)) {
                currentUser.starredExams = [];
            }

            const idx = currentUser.starredExams.indexOf(examId);
            const isNowStarred = idx === -1;

            if (isNowStarred) {
                currentUser.starredExams.push(examId);
                showToast("⭐ Đã đánh dấu hoàn thành đề này!");
            } else {
                currentUser.starredExams.splice(idx, 1);
                showToast("Đã bỏ đánh dấu đề này.");
            }

            const users = JSON.parse(localStorage.getItem('yaecute_users')) || {};
            users[currentSessionEmail] = vlcmMergeLocalSecrets(users[currentSessionEmail], currentUser);
            localStorage.setItem('yaecute_users', JSON.stringify(users));

            document.querySelectorAll(`[data-star-exam="${examId}"]`).forEach(btn => {
                const icon = btn.querySelector('i');
                if (isNowStarred) {
                    btn.classList.remove('bg-white/90', 'border-gray-200', 'text-gray-400', 'hover:text-amber-400');
                    btn.classList.add('bg-amber-50', 'border-amber-300', 'text-amber-400');
                    icon.className = 'fa-solid fa-star text-sm';
                    btn.title = 'Đã làm xong (nhấn để bỏ đánh dấu)';
                } else {
                    btn.classList.remove('bg-amber-50', 'border-amber-300', 'text-amber-400');
                    btn.classList.add('bg-white/90', 'border-gray-200', 'text-gray-400', 'hover:text-amber-400');
                    icon.className = 'fa-regular fa-star text-sm';
                    btn.title = 'Nhấn để đánh dấu đã làm đề này';
                }
            });
        }

        // --- HÀM LỌC VÀ RENDER ĐỀ THI TSA ---
        function filterTSA(category) {
            document.querySelectorAll('.tsa-tab').forEach(tab => {
                tab.classList.remove('bg-purple-50', 'text-purple-700');
                tab.classList.add('text-gray-500', 'hover:bg-gray-50');
            });
            const activeTab = document.getElementById(`tab-tsa-${category}`);
            if(activeTab) {
                activeTab.classList.remove('text-gray-500', 'hover:bg-gray-50');
                activeTab.classList.add('bg-purple-50', 'text-purple-700');
            }

            const tsaContainer = document.getElementById('tsa-exam-container');
            tsaContainer.innerHTML = '';
            
            const filteredExams = examsMeta.filter(exam => exam.type === 'TSA' && exam.category === category && !exam.hideFromList);

            if (filteredExams.length === 0) {
                tsaContainer.innerHTML = `<div class="py-12 text-center text-gray-500 bg-white rounded-2xl border border-gray-100 font-semibold shadow-sm">Chưa có đề thi nào trong mục này.</div>`;
                return;
            }

            // Giao diện Bento tổng quan: đề tiếp theo + số liệu thật của học sinh.
            const examIds = new Set(filteredExams.map(exam => exam.id));
            const history = (currentUser && Array.isArray(currentUser.examHistory))
                ? currentUser.examHistory.filter(entry => entry && examIds.has(entry.examId))
                : [];
            const bestByExam = new Map();
            let practiceSeconds = 0;
            history.forEach(entry => {
                const score = Number(entry.score) || 0;
                if (!bestByExam.has(entry.examId) || score > bestByExam.get(entry.examId).score) {
                    bestByExam.set(entry.examId, { score, total: Number(entry.total) || 40 });
                }
                const parts = String(entry.timeSpent || '').split(':').map(Number);
                if (parts.length === 2 && parts.every(Number.isFinite)) practiceSeconds += parts[0] * 60 + parts[1];
                if (parts.length === 3 && parts.every(Number.isFinite)) practiceSeconds += parts[0] * 3600 + parts[1] * 60 + parts[2];
            });
            const completedCount = bestByExam.size;
            const bestEntry = Array.from(bestByExam.values()).sort((a, b) => b.score - a.score)[0];
            const formatScore = value => Number.isInteger(value) ? String(value) : String(value).replace('.', ',');
            const bestScoreText = bestEntry ? `${formatScore(bestEntry.score)}/${bestEntry.total}` : '—';
            const practiceText = practiceSeconds >= 3600
                ? `${Math.floor(practiceSeconds / 3600)} giờ ${Math.floor((practiceSeconds % 3600) / 60)} phút`
                : `${Math.floor(practiceSeconds / 60)} phút`;
            const streak = currentUser && Number.isFinite(Number(currentUser.streak)) ? Number(currentUser.streak) : 0;
            const nextExam = filteredExams.find(exam => !bestByExam.has(exam.id)) || filteredExams[0];
            const splitTitle = exam => {
                const parts = String(exam.title || '').split(' - ');
                return { code: (parts[0] || exam.id || '').trim(), part: parts.slice(1).join(' - ').trim() || 'Tư Duy TSA' };
            };
            const nextTitle = splitTitle(nextExam);
            const nextCount = (allExamsData[nextExam.id] && allExamsData[nextExam.id].length > 0)
                ? allExamsData[nextExam.id].length : nextExam.questionsCount;

            const cardsHTML = filteredExams.map((exam, index) => {
                const title = splitTitle(exam);
                const best = bestByExam.get(exam.id);
                const isNext = exam.id === nextExam.id;
                const isStarred = currentUser && Array.isArray(currentUser.starredExams) && currentUser.starredExams.includes(exam.id);
                return `
                    <article class="tsa-bento-card${isNext ? ' is-next' : ''}">
                        <button type="button" onclick="toggleExamStar(event, '${exam.id}')" data-star-exam="${exam.id}"
                                title="${isStarred ? 'Đã làm xong (nhấn để bỏ đánh dấu)' : 'Nhấn để đánh dấu đã làm đề này'}"
                                class="tsa-bento-star${isStarred ? ' is-starred' : ''}">
                            <i class="${isStarred ? 'fa-solid' : 'fa-regular'} fa-star text-sm"></i>
                        </button>
                        <div class="tsa-bento-num">${String(index + 1).padStart(3, '0')}</div>
                        <div class="tsa-bento-code">${title.code}</div>
                        <div class="tsa-bento-part">${title.part}</div>
                        <div class="tsa-bento-status${best ? ' done' : ''}">${best ? `Đã làm · ${formatScore(best.score)}/${best.total}` : 'Chưa làm'}</div>
                        <button type="button" onclick="openConfirmModal('${exam.id}')" class="tsa-bento-open">${isNext ? 'Thi ngay' : 'Mở đề'}</button>
                    </article>`;
            }).join('');

            tsaContainer.innerHTML = `
                <section class="tsa-bento" aria-label="Tổng quan luyện đề TSA">
                    <article class="tsa-bento-next">
                        <div class="tsa-bento-eyebrow">${completedCount < filteredExams.length ? 'Đề tiếp theo' : 'Luyện lại đề đầu tiên'}</div>
                        <div class="tsa-bento-next-code">${nextTitle.code}</div>
                        <div class="tsa-bento-next-part">${nextTitle.part}</div>
                        <p class="tsa-bento-next-meta">${nextCount} câu · ${nextExam.time} phút<br>Sẵn sàng khi bạn sẵn sàng.</p>
                        <button type="button" onclick="openConfirmModal('${nextExam.id}')" class="tsa-bento-next-btn">Thi ngay</button>
                    </article>
                    <article class="tsa-bento-stat tsa-bento-purple"><span>Điểm cao nhất</span><strong>${bestScoreText}</strong></article>
                    <article class="tsa-bento-stat tsa-bento-green"><span>Đã hoàn thành</span><strong>${completedCount}/${filteredExams.length} đề</strong></article>
                    <article class="tsa-bento-stat tsa-bento-orange"><span>Thời gian luyện</span><strong>${practiceText}</strong></article>
                    <article class="tsa-bento-stat tsa-bento-blue"><span>Chuỗi học</span><strong>${streak} ngày</strong></article>
                </section>
                <section class="tsa-bento-grid" aria-label="Danh sách đề TSA">${cardsHTML}</section>`;
        }

        // --- HÀM LỌC VÀ RENDER ĐỀ THI HSA (MỚI) ---
        function filterHSA(category) {
            document.querySelectorAll('.hsa-tab').forEach(tab => {
                tab.classList.remove('bg-emerald-50', 'text-emerald-700');
                tab.classList.add('text-gray-500', 'hover:bg-gray-50');
            });
            const activeTab = document.getElementById(`tab-hsa-${category}`);
            if (activeTab) {
                activeTab.classList.remove('text-gray-500', 'hover:bg-gray-50');
                activeTab.classList.add('bg-emerald-50', 'text-emerald-700');
            }

            const hsaContainer = document.getElementById('hsa-exam-container');
            if (!hsaContainer) return;
            hsaContainer.innerHTML = '';
            
            const filteredExams = examsMeta.filter(exam => exam.type === 'HSA' && exam.category === category && !exam.hideFromList);

            if (filteredExams.length === 0) {
                hsaContainer.innerHTML = `<div class="col-span-full py-12 text-center text-gray-500 bg-white rounded-2xl border border-gray-100 font-semibold shadow-sm">Chưa có đề thi HSA nào trong mục này.</div>`;
                return;
            }

            filteredExams.forEach(exam => {
                hsaContainer.innerHTML += buildExamCardHTML(exam);
            });
        }

        // --- HÀM LỌC VÀ RENDER 4 MÔN THPT ---
        function filterTHPT(subject) {
            document.querySelectorAll('.thpt-tab').forEach(tab => {
                tab.classList.remove('bg-blue-50', 'text-blue-700');
                tab.classList.add('text-gray-500', 'hover:bg-gray-50');
            });
            const activeTab = document.getElementById(`tab-${subject}`);
            if(activeTab) {
                activeTab.classList.remove('text-gray-500', 'hover:bg-gray-50');
                activeTab.classList.add('bg-blue-50', 'text-blue-700');
            }

            const thptContainer = document.getElementById('thpt-exam-container');
            thptContainer.innerHTML = '';
            const filteredExams = examsMeta.filter(exam => exam.type === 'THPT' && exam.subject === subject && !exam.hideFromList);

            if (filteredExams.length === 0) {
                thptContainer.innerHTML = `<div class="col-span-full py-12 text-center text-gray-500 bg-white rounded-2xl border border-gray-100 font-semibold shadow-sm">Chưa có đề thi nào trong mục này.</div>`;
                return;
            }

            filteredExams.forEach(exam => {
                thptContainer.innerHTML += buildExamCardHTML(exam);
            });
        }

        // --- HÀM TÌM KIẾM ĐỀ THI TRÊN HEADER ---
        function handleSearchExam(keyword) {
            const q = keyword.trim().toLowerCase();
            if (!q) {
                clearSearch();
                return;
            }

            const views = ['view-home', 'view-practice-hub', 'view-exam-list', 'view-exam-hsa-list', 'view-exam-school-list', 'view-realtime-exam', 'view-documents', 'view-settings', 'view-history'];
            views.forEach(v => {
                const el = document.getElementById(v);
                if (el) { el.classList.add('hidden'); el.classList.remove('block', 'flex'); }
            });

            const searchView = document.getElementById('view-search-results');
            searchView.classList.remove('hidden');
            searchView.classList.add('block');

            const matched = examsMeta.filter(e => !e.hideFromList && (
                e.title.toLowerCase().includes(q) || 
                e.type.toLowerCase().includes(q) || 
                (e.subject && e.subject.toLowerCase().includes(q)))
            );

            document.getElementById('search-Summary-text').innerText = `Tìm thấy ${matched.length} đề thi khớp với từ khóa "${keyword}"`;
            const container = document.getElementById('search-exam-container');
            container.innerHTML = '';

            if (matched.length === 0) {
                container.innerHTML = `<div class="col-span-full py-12 text-center text-gray-500 bg-white rounded-2xl border border-gray-100 font-semibold shadow-sm">Không tìm thấy đề thi nào phù hợp.</div>`;
                return;
            }

            matched.forEach(exam => {
                container.innerHTML += buildExamCardHTML(exam);
            });
        }

        function clearSearch() {
            const input = document.getElementById('global-search-input');
            if (input) input.value = '';
            document.getElementById('view-search-results').classList.add('hidden');
            switchView('home');
        }

        // --- HÀM TỰ ĐỘNG SINH UI DANH SÁCH ĐỀ THI ---
        function renderExamLists() {
            filterTSA('math');
            filterHSA('math');
            filterTHPT('math');
        }



