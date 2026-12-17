// ============================================================
// BẢO MẬT TÀI KHOẢN VLCM
//
// Giai đoạn 1 (chạy ngay, không cần cài đặt gì thêm):
// - Mật khẩu không còn lưu dạng chữ thường. Đăng ký/đổi/đặt lại mật
//   khẩu đều lưu bản băm PBKDF2-SHA256 kèm muối ngẫu nhiên.
// - Tài khoản cũ còn mật khẩu chữ thường: đăng nhập đúng một lần là
//   web tự chuyển sang bản băm và xóa mật khẩu chữ thường khỏi
//   Firebase + máy này.
// - Không còn tài khoản admin viết sẵn trong code.
//
// Giai đoạn 2 (cô bật theo HUONG-DAN-BAO-MAT.md):
// - Điền FIREBASE_WEB_API_KEY bên dưới sau khi bật Email/Password
//   trong Firebase Authentication. Từ đó đăng nhập/đăng ký đi qua
//   Firebase Auth, mỗi yêu cầu tới Realtime Database tự kèm mã xác
//   thực của đúng học sinh, và cô dán database.rules.json vào
//   Firebase để khóa dữ liệu theo từng tài khoản.
// - Học sinh cũ đăng nhập lần đầu sau khi bật sẽ tự được tạo tài
//   khoản Firebase Auth bằng chính mật khẩu cũ (không phải đổi mật khẩu).
// ============================================================

// Dán Web API Key của dự án Firebase vào giữa hai dấu nháy khi đã bật
// Authentication > Sign-in method > Email/Password. Để trống = giai đoạn 1.
const FIREBASE_WEB_API_KEY = 'AIzaSyDfJqNENDtEAq3ywPuG3QTScplZrqAiLSA';

(function () {
    'use strict';
    var PBKDF2_ITERATIONS = 120000;
    var TOKEN_KEY = 'vlcm_id_token';
    var REFRESH_KEY = 'vlcm_refresh_token';
    var TOKEN_EXP_KEY = 'vlcm_id_token_exp';

    function bytesToBase64(bytes) {
        var binary = '';
        bytes.forEach(function (b) { binary += String.fromCharCode(b); });
        return btoa(binary);
    }
    function base64ToBytes(base64) {
        var binary = atob(base64);
        var bytes = new Uint8Array(binary.length);
        for (var i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
        return bytes;
    }
    function timingSafeEqual(a, b) {
        if (a.length !== b.length) return false;
        var diff = 0;
        for (var i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
        return diff === 0;
    }

    // Băm mật khẩu bằng PBKDF2-SHA256 + muối ngẫu nhiên 16 byte.
    window.vlcmHashPassword = async function (password) {
        var salt = crypto.getRandomValues(new Uint8Array(16));
        var keyMaterial = await crypto.subtle.importKey(
            'raw', new TextEncoder().encode(String(password)), 'PBKDF2', false, ['deriveBits']);
        var bits = await crypto.subtle.deriveBits(
            { name: 'PBKDF2', salt: salt, iterations: PBKDF2_ITERATIONS, hash: 'SHA-256' },
            keyMaterial, 256);
        return {
            passwordHash: bytesToBase64(new Uint8Array(bits)),
            passwordSalt: bytesToBase64(salt),
            passwordAlgo: 'pbkdf2-sha256-' + PBKDF2_ITERATIONS
        };
    };

    // Kiểm tra mật khẩu với hồ sơ đã lưu. Trả { ok, legacy } — legacy=true
    // nghĩa là hồ sơ còn mật khẩu chữ thường và cần chuyển sang bản băm.
    window.vlcmVerifyPassword = async function (user, password) {
        if (!user) return { ok: false, legacy: false };
        if (user.passwordHash && user.passwordSalt) {
            var iterations = parseInt(String(user.passwordAlgo || '').split('-').pop(), 10) || PBKDF2_ITERATIONS;
            var keyMaterial = await crypto.subtle.importKey(
                'raw', new TextEncoder().encode(String(password)), 'PBKDF2', false, ['deriveBits']);
            var bits = await crypto.subtle.deriveBits(
                { name: 'PBKDF2', salt: base64ToBytes(user.passwordSalt), iterations: iterations, hash: 'SHA-256' },
                keyMaterial, 256);
            return { ok: timingSafeEqual(bytesToBase64(new Uint8Array(bits)), user.passwordHash), legacy: false };
        }
        if (typeof user.password === 'string' && user.password !== '') {
            return { ok: timingSafeEqual(String(password), user.password), legacy: true };
        }
        return { ok: false, legacy: false };
    };

    // Bản sao hồ sơ không chứa mật khẩu/bản băm, dùng cho currentUser và
    // mọi chỗ lưu xuống máy.
    window.vlcmStripSecrets = function (user) {
        if (!user || typeof user !== 'object') return user;
        var copy = Object.assign({}, user);
        delete copy.password;
        delete copy.passwordHash;
        delete copy.passwordSalt;
        delete copy.passwordAlgo;
        return copy;
    };

    // Gộp hồ sơ sắp lưu xuống máy với bản băm đang có, để các chỗ lưu
    // currentUser (không còn chứa bí mật) không xóa mất bản băm đăng nhập
    // ngoại tuyến. Mật khẩu chữ thường không bao giờ được giữ lại.
    window.vlcmMergeLocalSecrets = function (existing, user) {
        var merged = window.vlcmStripSecrets(user) || {};
        if (existing && existing.passwordHash && existing.passwordSalt) {
            merged.passwordHash = existing.passwordHash;
            merged.passwordSalt = existing.passwordSalt;
            merged.passwordAlgo = existing.passwordAlgo;
        }
        return merged;
    };

    // Chuyển hồ sơ cũ sang bản băm: xóa mật khẩu chữ thường trên Firebase
    // (PATCH null = xóa trường) và trên máy này.
    window.vlcmUpgradePasswordHash = async function (email, password) {
        try {
            var hashed = await window.vlcmHashPassword(password);
            var safeKey = String(email).replace(/[.#$\[\]]/g, '_');
            if (typeof FIREBASE_DB_URL !== 'undefined' && !FIREBASE_DB_URL.includes('DAN_LINK')) {
                await fetch(FIREBASE_DB_URL + '/users/' + encodeURIComponent(safeKey) + '.json', {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(Object.assign({ password: null }, hashed))
                });
            }
            var users = JSON.parse(localStorage.getItem('yaecute_users') || '{}') || {};
            if (users[email]) {
                users[email] = Object.assign(window.vlcmStripSecrets(users[email]), hashed);
                localStorage.setItem('yaecute_users', JSON.stringify(users));
            }
            return hashed;
        } catch (e) {
            console.error('Không chuyển được mật khẩu sang bản băm:', e);
            return null;
        }
    };

    // Tải JSON từ Realtime Database kèm ETag: lần sau dữ liệu chưa đổi
    // thì máy chủ trả 304 và web dùng bản đã có, không tải lại toàn bộ.
    // Trả { data, changed }.
    var etagCache = {};
    window.vlcmFetchJsonCached = async function (url) {
        var cached = etagCache[url];
        var headers = { 'X-Firebase-ETag': 'true' };
        if (cached && cached.etag) headers['if-none-match'] = cached.etag;
        var res = await fetch(url, { headers: headers });
        if (res.status === 304 && cached) return { data: cached.data, changed: false };
        if (!res.ok) throw new Error('fetch-' + res.status);
        var data = await res.json();
        var etag = res.headers.get('ETag');
        if (etag) etagCache[url] = { etag: etag, data: data };
        return { data: data, changed: true };
    };

    // ---------- Firebase Authentication (giai đoạn 2) ----------
    window.vlcmFirebaseAuthEnabled = function () {
        return typeof FIREBASE_WEB_API_KEY === 'string' && FIREBASE_WEB_API_KEY.trim() !== '';
    };
    function storeTokens(data) {
        try {
            if (data.idToken) sessionStorage.setItem(TOKEN_KEY, data.idToken);
            if (data.refreshToken) sessionStorage.setItem(REFRESH_KEY, data.refreshToken);
            var expiresIn = Number(data.expiresIn) || 3600;
            sessionStorage.setItem(TOKEN_EXP_KEY, String(Date.now() + expiresIn * 1000));
        } catch (e) {}
    }
    window.vlcmClearAuthTokens = function () {
        try {
            sessionStorage.removeItem(TOKEN_KEY);
            sessionStorage.removeItem(REFRESH_KEY);
            sessionStorage.removeItem(TOKEN_EXP_KEY);
        } catch (e) {}
    };
    async function identityToolkit(endpoint, payload) {
        var res = await fetch(
            'https://identitytoolkit.googleapis.com/v1/accounts:' + endpoint +
            '?key=' + encodeURIComponent(FIREBASE_WEB_API_KEY.trim()),
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
        var data = await res.json().catch(function () { return {}; });
        if (!res.ok) {
            var code = (data && data.error && data.error.message) || ('http-' + res.status);
            var error = new Error(code);
            error.code = code;
            throw error;
        }
        return data;
    }
    window.vlcmAuthSignUp = async function (email, password) {
        var data = await identityToolkit('signUp', {
            email: email, password: password, returnSecureToken: true
        });
        storeTokens(data);
        return data;
    };
    window.vlcmAuthSignIn = async function (email, password) {
        var data = await identityToolkit('signInWithPassword', {
            email: email, password: password, returnSecureToken: true
        });
        storeTokens(data);
        return data;
    };
    window.vlcmAuthChangePassword = async function (newPassword) {
        var token = await freshIdToken();
        if (!token) throw new Error('NO_ID_TOKEN');
        var data = await identityToolkit('update', {
            idToken: token, password: newPassword, returnSecureToken: true
        });
        storeTokens(data);
        return data;
    };
    window.vlcmAuthSendPasswordReset = async function (email) {
        return identityToolkit('sendOobCode', { requestType: 'PASSWORD_RESET', email: email });
    };
    async function freshIdToken() {
        var token = null, exp = 0, refresh = null;
        try {
            token = sessionStorage.getItem(TOKEN_KEY);
            exp = Number(sessionStorage.getItem(TOKEN_EXP_KEY)) || 0;
            refresh = sessionStorage.getItem(REFRESH_KEY);
        } catch (e) {}
        if (token && Date.now() < exp - 60000) return token;
        if (!refresh || !window.vlcmFirebaseAuthEnabled()) return token;
        try {
            var res = await fetch(
                'https://securetoken.googleapis.com/v1/token?key=' +
                encodeURIComponent(FIREBASE_WEB_API_KEY.trim()),
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    body: 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(refresh)
                });
            var data = await res.json().catch(function () { return {}; });
            if (res.ok && data.id_token) {
                storeTokens({
                    idToken: data.id_token,
                    refreshToken: data.refresh_token,
                    expiresIn: data.expires_in
                });
                return data.id_token;
            }
        } catch (e) {}
        return token;
    }

    // Tự kèm mã xác thực vào mọi yêu cầu tới Realtime Database, để khi cô
    // bật database.rules.json thì toàn bộ web (ví, lịch sử, cộng đồng...)
    // vẫn chạy mà không phải sửa từng chỗ gọi fetch.
    var originalFetch = window.fetch.bind(window);
    window.fetch = async function (input, init) {
        try {
            var url = typeof input === 'string' ? input : (input && input.url);
            if (url && typeof FIREBASE_DB_URL !== 'undefined' &&
                url.indexOf(FIREBASE_DB_URL) === 0 && url.indexOf('auth=') === -1) {
                var token = await freshIdToken();
                if (token) {
                    url += (url.indexOf('?') === -1 ? '?' : '&') + 'auth=' + encodeURIComponent(token);
                    if (typeof input === 'string') input = url;
                    else input = new Request(url, input);
                }
            }
        } catch (e) { /* lỗi gắn mã không được làm hỏng yêu cầu gốc */ }
        return originalFetch(input, init);
    };

    // Xác thực đăng nhập: Firebase Auth (nếu đã bật) là nguồn đúng chính;
    // học sinh cũ chưa có tài khoản Auth sẽ được tạo tự động bằng mật khẩu
    // cũ sau khi kiểm tra khớp với hồ sơ hiện tại.
    window.vlcmAuthenticate = async function (email, password, userData) {
        var verified = await window.vlcmVerifyPassword(userData, password);
        if (!window.vlcmFirebaseAuthEnabled()) return verified;
        try {
            await window.vlcmAuthSignIn(email, password);
            return { ok: true, legacy: verified.legacy, viaAuth: true };
        } catch (e) {
            var code = String(e.code || e.message || '');
            var notMigrated = /EMAIL_NOT_FOUND|INVALID_LOGIN_CREDENTIALS|INVALID_PASSWORD|USER_NOT_FOUND/.test(code);
            if (notMigrated && verified.ok) {
                try {
                    await window.vlcmAuthSignUp(email, password);
                    return { ok: true, legacy: verified.legacy, viaAuth: true, migrated: true };
                } catch (signUpError) {
                    // Email đã có trên Auth nhưng mật khẩu khác hồ sơ cũ:
                    // vẫn cho vào bằng mật khẩu khớp hồ sơ, cô xử lý tay sau.
                    console.error('Chưa chuyển được tài khoản sang Firebase Auth:', signUpError);
                    return { ok: true, legacy: verified.legacy, viaAuth: false };
                }
            }
            if (verified.ok) return { ok: true, legacy: verified.legacy, viaAuth: false };
            return { ok: false, legacy: false };
        }
    };
})();

    /* ===== Cloudflare Turnstile (xác minh chống robot khi đăng ký) =====
       Dán Site Key (khóa công khai) lấy từ Cloudflare vào đây để bật.
       Secret Key tuyệt đối không dán vào web. */
    var TURNSTILE_SITE_KEY = '0x4AAAAAAG0bvL2K1DnI7tBd';
    var turnstileToken = '';
    window.vlcmTurnstileEnabled = function () { return !!TURNSTILE_SITE_KEY; };
    window.vlcmTurnstileToken = function () { return turnstileToken; };
    function renderTurnstile() {
        var box = document.getElementById('vlcm-turnstile');
        if (!box || !TURNSTILE_SITE_KEY || !window.turnstile) return;
        window.turnstile.render(box, {
            sitekey: TURNSTILE_SITE_KEY,
            theme: 'light',
            callback: function (token) { turnstileToken = token; },
            'expired-callback': function () { turnstileToken = ''; },
            'error-callback': function () { turnstileToken = ''; }
        });
    }
    if (TURNSTILE_SITE_KEY) {
        var tsScript = document.createElement('script');
        tsScript.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
        tsScript.async = true;
        tsScript.onload = renderTurnstile;
        document.head.appendChild(tsScript);
    }
