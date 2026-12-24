        // --- CÀI ĐẶT & TÀI LIỆU ---
        function scrollAccountSettings(cardId, btn) {
            document.querySelectorAll('.vlcm-settings-menu-item').forEach(b => b.classList.toggle('active', b === btn));
            const card = document.getElementById(cardId);
            if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        function saveSettings(event) {
            event.preventDefault();
            currentUser.name = document.getElementById('profile-name').value;
            currentUser.dob = document.getElementById('profile-dob').value;
            currentUser.phone = document.getElementById('profile-phone').value;
            currentUser.school = document.getElementById('profile-school').value;
            currentUser.className = document.getElementById('profile-class').value;

            persistCurrentUserProfile();
            document.getElementById('display-user-name').textContent = currentUser.name;
            renderUserAvatar();
            showToast("Đã lưu cài đặt!");
        }

        // --- THƯ VIỆN TÀI LIỆU PDF (chỉ cô giáo đăng, học viên tải) ---
        let activeDocCategory = 'all';
        let sharedDocs = [];

        function getAllDocs() {
            const statics = (typeof libraryDocs !== 'undefined' && Array.isArray(libraryDocs)) ? libraryDocs : [];
            const seen = new Set(sharedDocs.map(d => d.link));
            return [...sharedDocs, ...statics.filter(d => !seen.has(d.link))]
                .map(d => ({ ...d, downloads: getDocDownloads(d.id) }));
        }
        function getDocDownloads(id) {
            try { const m = JSON.parse(localStorage.getItem('vlcm_doc_downloads') || '{}'); return m[id] || 0; } catch (e) { return 0; }
        }
        function setDocDownloads(id, n) {
            try { const m = JSON.parse(localStorage.getItem('vlcm_doc_downloads') || '{}'); m[id] = n; localStorage.setItem('vlcm_doc_downloads', JSON.stringify(m)); } catch (e) {}
        }
        function setDocCategory(cat) {
            activeDocCategory = cat;
            document.querySelectorAll('#doc-categories .doc-cat').forEach(b => b.classList.toggle('active', b.dataset.cat === cat));
            renderDocs();
        }
        function normText(s) { return (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }

        function renderDocs() {
            const grid = document.getElementById('doc-grid');
            const empty = document.getElementById('doc-empty');
            if (!grid) return;
            const searchEl = document.getElementById('doc-search');
            const q = normText(searchEl ? searchEl.value : '');
            const all = getAllDocs();
            const countFor = c => c === 'all' ? all.length : all.filter(d => (d.category || '') === c).length;
            ['all', 'TSA', 'HSA', 'THPT'].forEach(c => {
                const el = document.getElementById('doc-count-' + c);
                if (el) el.textContent = countFor(c);
            });
            const list = all.filter(d => (activeDocCategory === 'all' || (d.category || '') === activeDocCategory) && (!q || normText(d.title).includes(q)));
            if (list.length === 0) {
                grid.innerHTML = '';
                if (empty) empty.classList.remove('hidden');
                return;
            }
            if (empty) empty.classList.add('hidden');
            const admin = typeof isCommunityAdmin === 'function' && isCommunityAdmin();
            grid.innerHTML = list.map((doc, i) => {
                const meta = [`<span id="dl-${doc.id}">${doc.downloads}</span> lượt tải`, doc.size ? escapeHtml(doc.size) : '', doc.date ? escapeHtml(doc.date) : ''].filter(Boolean).join(' · ');
                const safeLink = String(doc.link || '').replace(/'/g, '%27');
                const linkBtn = doc.link
                    ? `<button type="button" onclick="downloadDoc('${doc.id}', '${safeLink}')" class="vlcm-library-download">Tải xuống</button>`
                    : '';
                const delBtn = (admin && !doc.static) ? `<button type="button" onclick="deleteDocument('${doc.id}')" title="Xóa tài liệu" class="vlcm-library-delete"><i class="fa-regular fa-trash-can"></i></button>` : '';
                return `
                <article class="vlcm-library-row">
                    <div class="vlcm-library-num">${String(i + 1).padStart(2, '0')}</div>
                    <div class="vlcm-library-pdf">PDF</div>
                    <div class="vlcm-library-info">
                        <h3 class="doc-title">${escapeHtml(doc.title)}</h3>
                        <div class="doc-meta">${meta}</div>
                    </div>
                    <div class="vlcm-library-actions">${delBtn}${linkBtn}</div>
                </article>`;
            }).join('');
        }

        function toggleDocAdminForm() {
            const form = document.getElementById('doc-admin-form');
            if (form) form.classList.toggle('hidden');
        }

        function downloadDoc(id, link) {
            const n = getDocDownloads(id) + 1;
            setDocDownloads(id, n);
            const el = document.getElementById('dl-' + id);
            if (el) el.textContent = n;
            window.open(resolveVlcmFile(link), '_blank');
        }

        async function addDocument(event) {
            event.preventDefault();
            if (!(typeof isCommunityAdmin === 'function' && isCommunityAdmin())) { showToast('Chỉ cô giáo mới đăng được tài liệu.'); return; }
            const title = document.getElementById('doc-title').value.trim();
            const category = document.getElementById('doc-category').value;
            const link = document.getElementById('doc-link').value.trim();
            const size = document.getElementById('doc-size').value.trim();
            try {
                const res = await fetch(`${FIREBASE_DB_URL}/libraryDocs.json`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ title, category, link, size, code: category, date: new Date().toLocaleDateString('vi-VN'), createdAt: Date.now(), by: (currentUser && currentUser.email) || '' })
                });
                if (!res.ok) throw new Error('save doc failed');
                event.target.reset();
                await loadDocuments();
                showToast('Đã đăng tài liệu cho học viên!');
            } catch (e) {
                showToast('Chưa đăng được. Cô kiểm tra quyền Firebase cho mục libraryDocs nhé.');
            }
        }

        async function deleteDocument(docId) {
            if (!(typeof isCommunityAdmin === 'function' && isCommunityAdmin())) return;
            if (!confirm('Xóa tài liệu này khỏi thư viện?')) return;
            try {
                await fetch(`${FIREBASE_DB_URL}/libraryDocs/${encodeURIComponent(docId)}.json`, { method: 'DELETE' });
                await loadDocuments();
                showToast('Đã xóa tài liệu.');
            } catch (e) { showToast('Chưa xóa được tài liệu.'); }
        }

        async function loadDocuments() {
            const isAdmin = typeof isCommunityAdmin === 'function' && isCommunityAdmin();
            const toggle = document.getElementById('doc-admin-toggle');
            if (toggle) toggle.classList.toggle('hidden', !isAdmin);
            if (!isAdmin) { const form = document.getElementById('doc-admin-form'); if (form) form.classList.add('hidden'); }
            try {
                const res = await fetch(`${FIREBASE_DB_URL}/libraryDocs.json`);
                const data = res.ok ? await res.json() : null;
                sharedDocs = Object.entries(data || {})
                    .map(([id, doc]) => ({ id, ...doc }))
                    .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
            } catch (e) { sharedDocs = []; }
            renderDocs();
        }

        function showToast(msg) {
            const toast = document.getElementById('toast-success');
            document.getElementById('toast-message').innerText = msg;
            toast.classList.remove('translate-y-20', 'opacity-0');
            setTimeout(() => toast.classList.add('translate-y-20', 'opacity-0'), 3000);
        }

        // --- LOGIC CHUỖI HỌC TẬP ---
        function checkAndUpdateStreakOnLogin() {
            if (!currentUser) return;

            let streakWasReset = false;

            if (typeof currentUser.streak === 'undefined') currentUser.streak = 0;
            if (typeof currentUser.lastExamDate === 'undefined') currentUser.lastExamDate = null;

            const today = new Date();
            today.setHours(0, 0, 0, 0); 

            if (currentUser.lastExamDate) {
                // lastExamDate dạng YYYY-MM-DD theo ngày địa phương: tách số
                // rồi dựng ngày local, tránh new Date(chuỗi) hiểu theo UTC.
                const parts = String(currentUser.lastExamDate).split('-').map(Number);
                const lastDate = new Date(parts[0], (parts[1] || 1) - 1, parts[2] || 1);
                lastDate.setHours(0, 0, 0, 0);

                const diffDays = Math.round((today - lastDate) / (1000 * 60 * 60 * 24));

                if (diffDays > 1 && currentUser.streak > 0) {
                    currentUser.streak = 0;
                    streakWasReset = true;
                }
            }
            // Dựng lại chuỗi từ lịch sử làm bài thật: bản cloud cũ có thể
            // thiếu streak/lastExamDate làm chuỗi cứ quay về 0-1 ngày.
            {
                const pad2 = (n) => String(n).padStart(2, '0');
                const fmt = (d) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
                const days = new Set();
                if (currentUser.lastExamDate) days.add(String(currentUser.lastExamDate));
                (Array.isArray(currentUser.examHistory) ? currentUser.examHistory : []).forEach((entry) => {
                    const ts = Number(entry && entry.id);
                    if (ts > 0) days.add(fmt(new Date(ts)));
                });
                let cursor = new Date(today);
                if (!days.has(fmt(cursor))) cursor.setDate(cursor.getDate() - 1);
                let computed = 0;
                while (days.has(fmt(cursor))) { computed++; cursor.setDate(cursor.getDate() - 1); }
                if (computed > (currentUser.streak || 0)) currentUser.streak = computed;
                const latest = Array.from(days).sort().pop();
                if (latest && (!currentUser.lastExamDate || latest > currentUser.lastExamDate)) currentUser.lastExamDate = latest;
            }

            let users = JSON.parse(localStorage.getItem('yaecute_users') || '{}') || {};
            users[currentSessionEmail] = vlcmMergeLocalSecrets(users[currentSessionEmail], currentUser);
            localStorage.setItem('yaecute_users', JSON.stringify(users));


            renderStreakUI();
        }

        function renderStreakUI() {
            const streakCountEl = document.getElementById('streak-days-count');
            const streakIcon = document.getElementById('streak-icon');
            
            if(streakCountEl && currentUser) {
                streakCountEl.innerText = currentUser.streak || 0;
                
                if (currentUser.streak > 0) {
                    streakIcon.classList.remove('text-gray-400');
                    streakIcon.classList.add('text-orange-500', 'animate-pulse'); 
                } else {
                    streakIcon.classList.remove('text-orange-500', 'animate-pulse');
                    streakIcon.classList.add('text-gray-400');
                }
            }
            // Vẽ lại lửa theo mốc + chấm tuần ngay (nộp bài/daily xong
            // không phải chờ tải lại trang mới thấy lửa đổi màu).
            if (typeof renderStreakWeek === 'function') renderStreakWeek();
            else if (typeof vlcmApplyStreakTier === 'function') vlcmApplyStreakTier();
        }

