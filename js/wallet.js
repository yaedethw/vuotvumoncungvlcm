        // ===== VÍ VLCM: NẠP TIỀN CHUYỂN KHOẢN, CÔ GIÁO DUYỆT TAY =====
        const VLCM_TOPUP_BANK = {
            bankName: 'Techcombank',
            bankCode: 'TCB',
            accountNo: '19077841622018',
            accountName: 'TRAN VAN HUY'
        };
        const VLCM_TOPUP_PRESETS = [20000, 50000, 100000, 200000, 500000];
        const VLCM_TOPUP_MIN = 10000;
        let vlcmTopupDraft = null;
        let vlcmTopupSubmitting = false;
        const vlcmTopupProcessingIds = new Set();
        let vlcmTopupRequestsCache = [];
        let vlcmMoneyTab = 'topup';

        function vlcmWalletSafeKey(email) {
            return String(email || '').trim().toLowerCase().replace(/[.#$\[\]]/g, '_');
        }
        function vlcmWalletEscape(value) {
            return String(value == null ? '' : value)
                .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;').replace(/'/g, '&#039;');
        }
        function formatVlcmMoney(amount) {
            const value = Math.max(0, Math.round(Number(amount) || 0));
            return value.toLocaleString('vi-VN') + 'đ';
        }
        function parseVlcmMoneyInput(value) {
            const digits = String(value == null ? '' : value).replace(/[^0-9]/g, '');
            return digits ? Number(digits) : 0;
        }
        function getVlcmBalance(user) {
            const value = Number(user && user.balance);
            return Number.isFinite(value) && value > 0 ? Math.round(value) : 0;
        }
        function isVlcmWalletAdmin() {
            if (typeof isCommunityAdmin === 'function') return isCommunityAdmin();
            const email = String(currentSessionEmail || (currentUser && currentUser.email) || '').toLowerCase();
            return ['trhuyvan270809@gmail.com'].includes(email) ||
                !!(currentUser && (currentUser.isAdmin || currentUser.role === 'admin'));
        }
        function makeVlcmTopupCode(now) {
            const timePart = Number(now || Date.now()).toString(36).toUpperCase().slice(-6);
            const randomPart = Math.random().toString(36).slice(2, 6).toUpperCase().padEnd(4, '0');
            return 'NAP' + timePart + randomPart;
        }
        function buildVlcmTopupContent(sbd, code) {
            const cleanSbd = String(sbd || 'VLCM0000').toUpperCase().replace(/[^A-Z0-9]/g, '');
            const cleanCode = String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
            return ('VLCM ' + cleanSbd + ' ' + cleanCode).slice(0, 50);
        }
        function buildVlcmVietQrUrl(amount, content) {
            const params = new URLSearchParams({
                amount: String(Math.round(Number(amount) || 0)),
                addInfo: String(content || ''),
                accountName: VLCM_TOPUP_BANK.accountName
            });
            return 'https://img.vietqr.io/image/' + VLCM_TOPUP_BANK.bankCode + '-' +
                VLCM_TOPUP_BANK.accountNo + '-compact2.png?' + params.toString();
        }
        function vlcmTopupStatusLabel(status) {
            if (status === 'approved') return 'Đã duyệt';
            if (status === 'rejected') return 'Từ chối';
            if (status === 'processing') return 'Đang cộng tiền';
            return 'Chờ duyệt';
        }
        function vlcmTopupStatusClass(status) {
            if (status === 'approved') return 'is-approved';
            if (status === 'rejected') return 'is-rejected';
            if (status === 'processing') return 'is-processing';
            return 'is-pending';
        }
        function formatVlcmTopupTime(timestamp) {
            const value = Number(timestamp);
            if (!value) return 'Chưa rõ thời gian';
            return new Date(value).toLocaleString('vi-VN', {
                hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric'
            });
        }
        function saveVlcmWalletLocalUser() {
            if (!currentUser || !currentSessionEmail) return;
            try {
                const users = JSON.parse(localStorage.getItem('yaecute_users') || '{}');
                users[currentSessionEmail] = vlcmMergeLocalSecrets(users[currentSessionEmail], currentUser);
                localStorage.setItem('yaecute_users', JSON.stringify(users));
            } catch (e) {}
        }
        function renderVlcmWalletBalance() {
            const balanceText = formatVlcmMoney(getVlcmBalance(currentUser));
            ['wallet-balance-header', 'wallet-balance-profile', 'wallet-balance-modal', 'shop-balance'].forEach(id => {
                const el = document.getElementById(id);
                if (el) el.textContent = balanceText;
            });
            const profileBalance = document.getElementById('profile-balance');
            if (profileBalance) profileBalance.value = balanceText;
            const admin = isVlcmWalletAdmin();
            document.querySelectorAll('.money-tab-admin').forEach(tab => tab.classList.toggle('hidden', !admin));
            const adminSection = document.getElementById('wallet-admin-section');
            if (adminSection) adminSection.classList.toggle('hidden', !admin);
            if (!admin && (vlcmMoneyTab === 'approve' || vlcmMoneyTab === 'prices')) switchMoneyTab('topup');
        }
        async function refreshVlcmWalletBalance() {
            if (!currentUser || !currentSessionEmail) { renderVlcmWalletBalance(); return 0; }
            currentUser.balance = getVlcmBalance(currentUser);
            renderVlcmWalletBalance();
            try {
                const key = vlcmWalletSafeKey(currentSessionEmail);
                const res = await fetch(FIREBASE_DB_URL + '/users/' + encodeURIComponent(key) + '/balance.json');
                if (!res.ok) throw new Error('balance-' + res.status);
                const cloudBalance = await res.json();
                if (cloudBalance !== null && cloudBalance !== undefined) {
                    currentUser.balance = getVlcmBalance({ balance: cloudBalance });
                    saveVlcmWalletLocalUser();
                    renderVlcmWalletBalance();
                }
            } catch (e) {}
            return getVlcmBalance(currentUser);
        }
        function setVlcmTopupAmount(amount, focusCustom) {
            const value = Math.round(Number(amount) || 0);
            const custom = document.getElementById('wallet-custom-amount');
            if (custom && document.activeElement !== custom) custom.value = value ? value.toLocaleString('vi-VN') : '';
            document.querySelectorAll('[data-topup-amount]').forEach(btn => {
                btn.classList.toggle('active', Number(btn.dataset.topupAmount) === value);
                btn.setAttribute('aria-pressed', Number(btn.dataset.topupAmount) === value ? 'true' : 'false');
            });
            if (!currentUser || !currentSessionEmail) return;
            if (!vlcmTopupDraft || vlcmTopupDraft.amount !== value || vlcmTopupDraft.submitted) {
                const code = makeVlcmTopupCode();
                vlcmTopupDraft = {
                    code,
                    amount: value,
                    content: buildVlcmTopupContent(currentUser.sbd, code),
                    submitted: false
                };
            }
            renderVlcmTopupDraft();
            if (focusCustom && custom) custom.focus();
        }
        function onVlcmTopupCustomInput(input) {
            // Đếm số chữ số trước con trỏ để khôi phục đúng vị trí sau khi
            // chèn dấu chấm hàng nghìn; nếu không, con trỏ nhảy và số gõ
            // tiếp bị chèn lệch, trông như tự thêm số 0.
            const caret = typeof input.selectionStart === 'number' ? input.selectionStart : input.value.length;
            const digitsBeforeCaret = input.value.slice(0, caret).replace(/[^0-9]/g, '').length;
            let digits = input.value.replace(/[^0-9]/g, '').replace(/^0+(?=\d)/, '').slice(0, 12);
            const value = digits ? Number(digits) : 0;
            const formatted = value ? value.toLocaleString('vi-VN') : '';
            if (input.value !== formatted) {
                input.value = formatted;
                let pos = 0, seen = 0;
                while (pos < formatted.length && seen < digitsBeforeCaret) {
                    if (/[0-9]/.test(formatted[pos])) seen++;
                    pos++;
                }
                try { input.setSelectionRange(pos, pos); } catch (e) {}
            }
            setVlcmTopupAmount(value, false);
        }
        function renderVlcmTopupDraft() {
            const draft = vlcmTopupDraft;
            const error = document.getElementById('wallet-topup-error');
            const qr = document.getElementById('wallet-qr-image');
            const submit = document.getElementById('wallet-submit-transfer');
            const valid = !!(draft && draft.amount >= VLCM_TOPUP_MIN);
            if (error) {
                error.textContent = valid ? '' : 'Số tiền nạp tối thiểu là 10.000đ.';
                error.classList.toggle('hidden', valid);
            }
            if (qr) {
                if (valid) {
                    qr.src = buildVlcmVietQrUrl(draft.amount, draft.content);
                    qr.alt = 'Mã QR chuyển khoản ' + formatVlcmMoney(draft.amount) + ' tới Techcombank';
                    qr.classList.remove('hidden');
                } else {
                    qr.removeAttribute('src');
                    qr.classList.add('hidden');
                }
            }
            const values = {
                'wallet-bank-name': VLCM_TOPUP_BANK.bankName,
                'wallet-account-no': VLCM_TOPUP_BANK.accountNo,
                'wallet-account-name': VLCM_TOPUP_BANK.accountName,
                'wallet-transfer-amount': draft ? formatVlcmMoney(draft.amount) : '0đ',
                'wallet-transfer-content': draft ? draft.content : '',
                'wallet-transfer-code': draft ? draft.code : ''
            };
            Object.entries(values).forEach(([id, value]) => {
                const el = document.getElementById(id);
                if (el) el.textContent = value;
            });
            if (submit) {
                submit.disabled = !valid || vlcmTopupSubmitting || !!(draft && draft.submitted);
                submit.innerHTML = draft && draft.submitted
                    ? '<i class="fa-solid fa-circle-check"></i> Đã gửi yêu cầu, chờ cô duyệt'
                    : '<i class="fa-solid fa-paper-plane"></i> Tôi đã chuyển khoản';
            }
        }
        async function copyVlcmWalletText(text, label) {
            const value = String(text || '');
            try {
                if (navigator.clipboard && navigator.clipboard.writeText) await navigator.clipboard.writeText(value);
                else {
                    const area = document.createElement('textarea');
                    area.value = value;
                    area.style.position = 'fixed';
                    area.style.opacity = '0';
                    document.body.appendChild(area);
                    area.select();
                    document.execCommand('copy');
                    area.remove();
                }
                showToast('Đã sao chép ' + label + '.');
            } catch (e) {
                showToast('Chưa sao chép được, em bôi đen rồi copy thủ công nhé.', 'error');
            }
        }
        function copyVlcmWalletField(kind) {
            if (!vlcmTopupDraft && kind !== 'account') return;
            if (kind === 'account') return copyVlcmWalletText(VLCM_TOPUP_BANK.accountNo, 'số tài khoản');
            if (kind === 'amount') return copyVlcmWalletText(String(vlcmTopupDraft.amount), 'số tiền');
            if (kind === 'content') return copyVlcmWalletText(vlcmTopupDraft.content, 'nội dung chuyển khoản');
        }
        async function fetchVlcmTopupRequests() {
            // Học sinh chỉ tải yêu cầu nạp của chính mình (luật Database
            // khóa theo email); cô giáo mới tải toàn bộ để duyệt.
            let url = FIREBASE_DB_URL + '/topupRequests.json';
            if (!isVlcmWalletAdmin() && currentSessionEmail) {
                url += '?orderBy=%22email%22&equalTo=' +
                    encodeURIComponent(JSON.stringify(currentSessionEmail));
            }
            let data;
            try {
                ({ data } = await vlcmFetchJsonCached(url));
            } catch (e) {
                // Giai đoạn chưa khóa luật/chưa có chỉ mục: thử cách cũ.
                if (url === FIREBASE_DB_URL + '/topupRequests.json') throw e;
                ({ data } = await vlcmFetchJsonCached(FIREBASE_DB_URL + '/topupRequests.json'));
            }
            if (!data || typeof data !== 'object') return [];
            return Object.entries(data)
                .filter(([, item]) => item && typeof item === 'object')
                .map(([id, item]) => Object.assign({ id }, item))
                .sort((a, b) => Number(b.createdAt || 0) - Number(a.createdAt || 0));
        }
        function renderVlcmTopupHistory(requests) {
            // Lịch sử giao dịch gộp: nạp tiền (yêu cầu) + mua khóa học
            // (walletHistory) chung một dòng thời gian, mới nhất ở trên.
            vlcmTopupRequestsCache = Array.isArray(requests) ? requests : vlcmTopupRequestsCache;
            const box = document.getElementById('money-history-list');
            if (!box) return;
            const myKey = vlcmWalletSafeKey(currentSessionEmail);
            const items = [];
            (vlcmTopupRequestsCache || []).forEach(item => {
                if (item.userKey === myKey || String(item.email || '').toLowerCase() === String(currentSessionEmail || '').toLowerCase()) {
                    items.push({ kind: 'topup', amount: item.amount, createdAt: item.createdAt,
                        title: 'Nạp tiền vào ví', meta: (item.code || item.id || '') + ' · ' + formatVlcmTopupTime(item.createdAt),
                        status: item.status });
                }
            });
            const history = (currentUser && Array.isArray(currentUser.walletHistory)) ? currentUser.walletHistory : [];
            history.forEach(item => {
                if (item && item.type === 'purchase') {
                    items.push({ kind: 'purchase', amount: item.amount, createdAt: item.createdAt,
                        title: 'Mua ' + (item.label || item.scope || 'khóa học'),
                        meta: formatVlcmTopupTime(item.createdAt) + (item.balanceAfter != null ? ' · Số dư còn ' + formatVlcmMoney(item.balanceAfter) : ''),
                        status: 'approved' });
                }
            });
            items.sort((a, b) => Number(b.createdAt || 0) - Number(a.createdAt || 0));
            if (!items.length) {
                box.innerHTML = '<div class="wallet-empty">Em chưa có giao dịch nào. Nạp tiền hoặc mua khóa học, lịch sử sẽ hiện ở đây.</div>';
                return;
            }
            box.innerHTML = items.map(item => `
                <div class="wallet-history-item money-history-item is-${item.kind}">
                    <div class="money-history-icon"><i class="fa-solid ${item.kind === 'purchase' ? 'fa-cart-shopping' : 'fa-money-bill-wave'}"></i></div>
                    <div class="wallet-history-main">
                        <strong>${vlcmWalletEscape(item.title)}</strong>
                        <span>${vlcmWalletEscape(item.meta)}</span>
                    </div>
                    <div class="money-history-side">
                        <span class="money-history-amount ${item.kind === 'purchase' ? 'is-out' : 'is-in'}">${item.kind === 'purchase' ? '−' : '+'}${formatVlcmMoney(item.amount)}</span>
                        <span class="wallet-status ${vlcmTopupStatusClass(item.status)}">${item.kind === 'purchase' ? 'Đã mua' : vlcmTopupStatusLabel(item.status)}</span>
                    </div>
                </div>`).join('');
        }
        function renderVlcmTopupAdmin(requests) {
            const section = document.getElementById('wallet-admin-section');
            const box = document.getElementById('wallet-admin-list');
            if (!section || !box) return;
            const admin = isVlcmWalletAdmin();
            section.classList.toggle('hidden', !admin);
            if (!admin) { box.innerHTML = ''; return; }
            const sorted = (requests || []).slice().sort((a, b) => {
                const rank = item => item.status === 'pending' ? 0 : item.status === 'processing' ? 1 : 2;
                return rank(a) - rank(b) || Number(b.createdAt || 0) - Number(a.createdAt || 0);
            });
            if (!sorted.length) {
                box.innerHTML = '<div class="wallet-empty">Chưa có yêu cầu nạp tiền nào.</div>';
                return;
            }
            box.innerHTML = sorted.map(item => {
                const pending = item.status === 'pending';
                const processing = item.status === 'processing';
                const busy = vlcmTopupProcessingIds.has(item.id);
                return `
                <div class="wallet-admin-item">
                    <div class="wallet-admin-main">
                        <div class="wallet-admin-title">
                            <strong>${vlcmWalletEscape(item.studentName || 'Học viên VLCM')}</strong>
                            <span class="wallet-status ${vlcmTopupStatusClass(item.status)}">${vlcmTopupStatusLabel(item.status)}</span>
                        </div>
                        <div class="wallet-admin-meta">
                            SBD ${vlcmWalletEscape(item.sbd || 'Chưa có')} · ${formatVlcmMoney(item.amount)} · Mã ${vlcmWalletEscape(item.code || item.id)}<br>
                            Nội dung: <strong>${vlcmWalletEscape(item.content || '')}</strong> · ${formatVlcmTopupTime(item.createdAt)}
                        </div>
                    </div>
                    ${(pending || processing) ? `<div class="wallet-admin-actions">
                        <button type="button" class="wallet-approve-btn" ${busy ? 'disabled' : ''} onclick="approveVlcmTopup('${vlcmWalletEscape(item.id)}')">
                            <i class="fa-solid fa-check"></i> ${processing ? 'Cộng lại / Hoàn tất' : 'Duyệt, cộng tiền'}
                        </button>
                        ${pending ? `<button type="button" class="wallet-reject-btn" ${busy ? 'disabled' : ''} onclick="rejectVlcmTopup('${vlcmWalletEscape(item.id)}')">
                            <i class="fa-solid fa-xmark"></i> Từ chối
                        </button>` : ''}
                    </div>` : ''}
                </div>`;
            }).join('');
        }
        async function loadVlcmWalletData() {
            renderVlcmWalletBalance();
            const historyBox = document.getElementById('money-history-list');
            const adminBox = document.getElementById('wallet-admin-list');
            if (historyBox) historyBox.innerHTML = '<div class="wallet-empty">Đang tải lịch sử giao dịch...</div>';
            if (adminBox && isVlcmWalletAdmin()) adminBox.innerHTML = '<div class="wallet-empty">Đang tải yêu cầu chờ duyệt...</div>';
            try {
                const requests = await fetchVlcmTopupRequests();
                renderVlcmTopupHistory(requests);
                renderVlcmTopupAdmin(requests);
                return requests;
            } catch (e) {
                const message = '<div class="wallet-empty is-error">Chưa tải được dữ liệu nạp tiền. Cô kiểm tra quyền Firebase cho mục topupRequests nhé.</div>';
                if (historyBox) historyBox.innerHTML = message;
                if (adminBox && isVlcmWalletAdmin()) adminBox.innerHTML = message;
                return [];
            }
        }
        function switchMoneyTab(tab) {
            const admin = isVlcmWalletAdmin();
            if ((tab === 'approve' || tab === 'prices') && !admin) tab = 'topup';
            vlcmMoneyTab = tab;
            document.querySelectorAll('[data-money-tab]').forEach(btn => {
                const active = btn.dataset.moneyTab === tab;
                btn.classList.toggle('active', active);
                btn.setAttribute('aria-selected', active ? 'true' : 'false');
            });
            document.querySelectorAll('[data-money-panel]').forEach(panel => {
                panel.classList.toggle('hidden', panel.dataset.moneyPanel !== tab);
            });
            if (tab === 'history') renderVlcmTopupHistory(vlcmTopupRequestsCache);
            if (tab === 'shop' && typeof renderShopPackages === 'function') renderShopPackages();
            return tab;
        }
        async function openMoneyHub(tab) {
            if (!currentUser || !currentSessionEmail) { showToast('Em đăng nhập trước rồi vào Ví & Khóa học nhé.', 'error'); return; }
            const dropdown = document.getElementById('profile-dropdown');
            if (dropdown) dropdown.classList.add('hidden');
            const modal = document.getElementById('modal-money');
            if (modal) modal.classList.remove('hidden');
            currentUser.balance = getVlcmBalance(currentUser);
            renderVlcmWalletBalance();
            switchMoneyTab(tab || vlcmMoneyTab || 'topup');
            if (!vlcmTopupDraft || vlcmTopupDraft.submitted) setVlcmTopupAmount(50000, false);
            else renderVlcmTopupDraft();
            await Promise.all([refreshVlcmWalletBalance(), loadVlcmWalletData()]);
            if (typeof loadCoursePrices === 'function') await loadCoursePrices(true);
            if (vlcmMoneyTab === 'shop' && typeof renderShopPackages === 'function') renderShopPackages();
            if (vlcmMoneyTab === 'prices' && typeof loadShopPurchaseHistory === 'function') loadShopPurchaseHistory();
        }
        function closeMoneyHub() {
            const modal = document.getElementById('modal-money');
            if (modal) modal.classList.add('hidden');
        }
        // Tên cũ giữ tương thích với các chỗ gọi trước đây
        async function openVlcmWallet(adminFocus) { return openMoneyHub(adminFocus ? 'approve' : 'topup'); }
        function closeVlcmWallet() { closeMoneyHub(); }
        async function submitVlcmTopupRequest() {
            if (!currentUser || !currentSessionEmail) { showToast('Em đăng nhập trước rồi nạp tiền nhé.', 'error'); return null; }
            if (!vlcmTopupDraft || vlcmTopupDraft.amount < VLCM_TOPUP_MIN) {
                showToast('Số tiền nạp tối thiểu là 10.000đ.', 'error');
                return null;
            }
            if (vlcmTopupSubmitting || vlcmTopupDraft.submitted) return null;
            vlcmTopupSubmitting = true;
            renderVlcmTopupDraft();
            const now = Date.now();
            const id = vlcmTopupDraft.code + '-' + now.toString(36).toUpperCase();
            const request = {
                id,
                code: vlcmTopupDraft.code,
                amount: vlcmTopupDraft.amount,
                content: vlcmTopupDraft.content,
                bankName: VLCM_TOPUP_BANK.bankName,
                accountNo: VLCM_TOPUP_BANK.accountNo,
                accountName: VLCM_TOPUP_BANK.accountName,
                studentName: currentUser.name || 'Học viên VLCM',
                email: currentSessionEmail,
                userKey: vlcmWalletSafeKey(currentSessionEmail),
                sbd: currentUser.sbd || '',
                status: 'pending',
                createdAt: now,
                updatedAt: now
            };
            try {
                const res = await fetch(FIREBASE_DB_URL + '/topupRequests/' + encodeURIComponent(id) + '.json', {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(request)
                });
                if (!res.ok) throw new Error('topup-create-' + res.status);
                vlcmTopupDraft.submitted = true;
                vlcmTopupDraft.requestId = id;
                showToast('Đã gửi yêu cầu nạp tiền. Em chờ cô kiểm tra chuyển khoản và duyệt nhé.');
                await loadVlcmWalletData();
                return request;
            } catch (e) {
                showToast('Chưa gửi được yêu cầu nạp. Cô kiểm tra quyền Firebase cho mục topupRequests nhé.', 'error');
                return null;
            } finally {
                vlcmTopupSubmitting = false;
                renderVlcmTopupDraft();
            }
        }
        async function fetchVlcmTopupWithEtag(id) {
            const res = await fetch(FIREBASE_DB_URL + '/topupRequests/' + encodeURIComponent(id) + '.json', {
                headers: { 'X-Firebase-ETag': 'true' }
            });
            if (!res.ok) throw new Error('topup-read-' + res.status);
            return { data: await res.json(), etag: res.headers.get('ETag') };
        }
        async function conditionalPutVlcmTopup(id, value, etag) {
            const headers = { 'Content-Type': 'application/json' };
            if (etag) headers['if-match'] = etag;
            const res = await fetch(FIREBASE_DB_URL + '/topupRequests/' + encodeURIComponent(id) + '.json', {
                method: 'PUT', headers, body: JSON.stringify(value)
            });
            if (res.status === 412) return false;
            if (!res.ok) throw new Error('topup-write-' + res.status);
            return true;
        }
        async function patchVlcmTopup(id, value) {
            const res = await fetch(FIREBASE_DB_URL + '/topupRequests/' + encodeURIComponent(id) + '.json', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(value)
            });
            if (!res.ok) throw new Error('topup-patch-' + res.status);
            return true;
        }
        async function creditVlcmTopupToStudent(request) {
            const userKey = request.userKey || vlcmWalletSafeKey(request.email);
            if (!userKey) throw new Error('missing-user-key');
            const userRes = await fetch(FIREBASE_DB_URL + '/users/' + encodeURIComponent(userKey) + '.json');
            if (!userRes.ok) throw new Error('user-read-' + userRes.status);
            const student = await userRes.json();
            if (!student) throw new Error('student-not-found');
            const history = Array.isArray(student.walletHistory) ? student.walletHistory.slice() : [];
            const alreadyCredited = history.some(item => item && item.requestId === request.id);
            const oldBalance = getVlcmBalance(student);
            const newBalance = alreadyCredited ? oldBalance : oldBalance + Math.round(Number(request.amount) || 0);
            if (!alreadyCredited) {
                history.unshift({
                    requestId: request.id,
                    code: request.code || request.id,
                    amount: Math.round(Number(request.amount) || 0),
                    type: 'topup',
                    createdAt: Date.now(),
                    approvedBy: currentSessionEmail || ''
                });
                const patchRes = await fetch(FIREBASE_DB_URL + '/users/' + encodeURIComponent(userKey) + '.json', {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ balance: newBalance, walletHistory: history.slice(0, 100) })
                });
                if (!patchRes.ok) throw new Error('balance-write-' + patchRes.status);
            }
            if (userKey === vlcmWalletSafeKey(currentSessionEmail)) {
                currentUser.balance = newBalance;
                currentUser.walletHistory = history.slice(0, 100);
                saveVlcmWalletLocalUser();
                renderVlcmWalletBalance();
            }
            return { oldBalance, newBalance, alreadyCredited };
        }
        async function approveVlcmTopup(id) {
            if (!isVlcmWalletAdmin()) { showToast('Chỉ cô giáo mới duyệt nạp tiền được.', 'error'); return false; }
            if (vlcmTopupProcessingIds.has(id)) return false;
            vlcmTopupProcessingIds.add(id);
            try {
                const first = await fetchVlcmTopupWithEtag(id);
                const request = first.data;
                if (!request) { showToast('Không tìm thấy yêu cầu nạp này.', 'error'); return false; }
                if (request.status === 'approved') {
                    showToast('Yêu cầu này đã duyệt rồi, không cộng tiền lần nữa.');
                    await loadVlcmWalletData();
                    return false;
                }
                if (request.status === 'rejected') {
                    showToast('Yêu cầu này đã bị từ chối, không duyệt lại được.', 'error');
                    await loadVlcmWalletData();
                    return false;
                }
                if (request.status === 'pending') {
                    const claimed = Object.assign({}, request, {
                        status: 'processing',
                        processingAt: Date.now(),
                        processingBy: currentSessionEmail || '',
                        updatedAt: Date.now()
                    });
                    const wonClaim = await conditionalPutVlcmTopup(id, claimed, first.etag);
                    if (!wonClaim) {
                        showToast('Yêu cầu vừa được xử lý ở nơi khác, cô tải lại danh sách nhé.');
                        await loadVlcmWalletData();
                        return false;
                    }
                    Object.assign(request, claimed);
                } else if (request.status !== 'processing') {
                    showToast('Trạng thái yêu cầu không hợp lệ.', 'error');
                    return false;
                }
                const credit = await creditVlcmTopupToStudent(Object.assign({ id }, request));
                await patchVlcmTopup(id, {
                    status: 'approved',
                    balanceCredited: true,
                    balanceAfter: credit.newBalance,
                    approvedAt: Date.now(),
                    approvedBy: currentSessionEmail || '',
                    updatedAt: Date.now()
                });
                showToast('Đã duyệt và cộng ' + formatVlcmMoney(request.amount) + ' cho ' + (request.studentName || 'học viên') + '.');
                await Promise.all([refreshVlcmWalletBalance(), loadVlcmWalletData()]);
                return true;
            } catch (e) {
                showToast('Chưa duyệt xong. Cô kiểm tra mạng/quyền Firebase rồi bấm Cộng lại / Hoàn tất nhé.', 'error');
                await loadVlcmWalletData().catch(() => {});
                return false;
            } finally {
                vlcmTopupProcessingIds.delete(id);
            }
        }
        async function rejectVlcmTopup(id) {
            if (!isVlcmWalletAdmin()) { showToast('Chỉ cô giáo mới từ chối nạp tiền được.', 'error'); return false; }
            if (vlcmTopupProcessingIds.has(id)) return false;
            if (typeof confirm === 'function' && !confirm('Cô chắc chắn từ chối yêu cầu nạp này? Tiền sẽ không được cộng.')) return false;
            vlcmTopupProcessingIds.add(id);
            try {
                const first = await fetchVlcmTopupWithEtag(id);
                const request = first.data;
                if (!request) { showToast('Không tìm thấy yêu cầu nạp này.', 'error'); return false; }
                if (request.status !== 'pending') {
                    showToast('Yêu cầu này đã được xử lý rồi, không từ chối lại được.');
                    await loadVlcmWalletData();
                    return false;
                }
                const rejected = Object.assign({}, request, {
                    status: 'rejected',
                    rejectedAt: Date.now(),
                    rejectedBy: currentSessionEmail || '',
                    updatedAt: Date.now()
                });
                const wonClaim = await conditionalPutVlcmTopup(id, rejected, first.etag);
                if (!wonClaim) {
                    showToast('Yêu cầu vừa được xử lý ở nơi khác, cô tải lại danh sách nhé.');
                    await loadVlcmWalletData();
                    return false;
                }
                showToast('Đã từ chối yêu cầu nạp, không cộng tiền.');
                await loadVlcmWalletData();
                return true;
            } catch (e) {
                showToast('Chưa từ chối được. Cô kiểm tra mạng/quyền Firebase nhé.', 'error');
                return false;
            } finally {
                vlcmTopupProcessingIds.delete(id);
            }
        }
