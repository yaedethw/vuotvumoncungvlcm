        // --- TRANG CHỦ: HÔM NAY / HỌC TIẾP / THÔNG BÁO / SỐ LIỆU THẺ ---
        let homeAnnouncementLoadedAt = 0;
        function renderHomeDashboard() {
            const today = document.getElementById('home-today');
            const cont = document.getElementById('home-continue');
            if (!today || !cont) return;
            const history = (currentUser && Array.isArray(currentUser.examHistory)) ? currentUser.examHistory : [];
            const streak = (currentUser && currentUser.streak) || 0;
            let countdownNum = '—', countdownUnit = '', countdownSub = 'Bấm để đặt ngày thi';
            try {
                const data = getCountdownData();
                const target = getCountdownTarget(data);
                const diffMs = target - new Date();
                countdownSub = data.name || 'Kỳ thi mục tiêu';
                if (diffMs > 0) {
                    const days = Math.floor(diffMs / 86400000);
                    const hours = Math.floor((diffMs % 86400000) / 3600000);
                    if (days > 0) { countdownNum = days; countdownUnit = 'ngày'; }
                    else { countdownNum = hours; countdownUnit = 'giờ'; }
                } else { countdownNum = 'Hôm nay'; countdownUnit = 'thi!'; }
            } catch (e) {}
            const dateEl = document.getElementById('home-demo4-date');
            if (dateEl) dateEl.textContent = new Date().toLocaleDateString('vi-VN', { weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric' }).replace(/^./, c => c.toUpperCase());
            today.innerHTML = `
                <div class="home-countdown-card" onclick="openCountdownModal()" role="button" aria-label="Đếm ngược ngày thi, bấm để đặt ngày thi">
                    <p class="home-countdown-label">Đếm ngược ngày thi</p>
                    <p class="home-countdown-value">${escapeHtml(String(countdownNum))} <span>${escapeHtml(countdownUnit)}</span></p>
                    <p class="home-countdown-name">${escapeHtml(countdownSub)}</p>
                    <p class="home-countdown-sub">Chuỗi ${streak} ngày · Đã làm ${history.length} đề</p>
                </div>`;
            const latest = history[0];
            if (latest) {
                const examExists = typeof examsMeta !== 'undefined' && examsMeta.some(e => e.id === latest.examId);
                cont.innerHTML = `<div class="home-continue">
                    <div class="min-w-0 flex-1">
                        <p class="home-continue-kicker">Học tiếp</p>
                        <p class="home-continue-title">${escapeHtml(latest.examName || 'Đề thi gần nhất')}</p>
                        <p class="home-continue-sub">Lần trước: đúng ${latest.correct ?? '—'}/${latest.total ?? '—'} câu · ${escapeHtml(latest.date || '')}</p>
                    </div>
                    ${examExists
                        ? `<button type="button" class="home-continue-btn" onclick="openConfirmModal('${latest.examId}')">Làm lại đề</button>`
                        : `<button type="button" class="home-continue-btn" onclick="openReviewFromHistory(${latest.id})">Xem lại đáp án</button>`}
                </div>`;
            } else {
                cont.innerHTML = `<div class="home-continue">
                    <div class="min-w-0 flex-1">
                        <p class="home-continue-kicker">Bắt đầu học</p>
                        <p class="home-continue-title">Chào ${escapeHtml((currentUser && currentUser.name) || 'bạn')}! Bắt đầu với khóa học TSA nhé</p>
                        <p class="home-continue-sub">Nền tảng, Tổng ôn và Luyện đề Tư duy Toán học đang chờ bạn.</p>
                    </div>
                    <button type="button" class="home-continue-btn" onclick="switchView('course-tsa-list')">Vào khóa học</button>
                </div>`;
            }
            loadHomeAnnouncement();
            setTimeout(maybeShowPersonalNotification, 350);
        }
        async function loadHomeAnnouncement() {
            const strip = document.getElementById('home-announcement');
            if (!strip) return;
            if (Date.now() - homeAnnouncementLoadedAt < 60000 && strip.innerHTML) return;
            try {
                const { data } = await vlcmFetchJsonCached(`${FIREBASE_DB_URL}/communityPosts.json`);
                const announcements = Object.values(data || {})
                    .filter(post => post && post.type === 'announcement')
                    .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
                homeAnnouncementLoadedAt = Date.now();
                if (!announcements.length) { strip.classList.add('hidden'); strip.innerHTML = ''; return; }
                const latest = announcements[0];
                strip.innerHTML = `<span class="badge">Thông báo VLCM</span>
                    <span class="flex-1 min-w-0 font-bold" style="display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${escapeHtml(latest.text || 'Xem thông báo mới của cô nhé!')}</span>`;
                strip.classList.remove('hidden');
            } catch (e) {
                strip.classList.add('hidden');
            }
        }

        // --- TRAO ĐỔI / CỘNG ĐỒNG VLCM ---
        const COMMUNITY_ADMIN_EMAILS = ['trhuyvan270809@gmail.com'];
        let communityPosts = [];
        let communityStories = [];
        let communityPendingImage = '';
        let pendingStoryImage = '';
        let storyViewerIndex = 0;
        let storyViewerAuthorIndex = 0;
        let storyTouchX = null;
        let storySwipedAt = 0;
        let storyViewerTimer = null;
        const STORY_LIFETIME_MS = 12 * 60 * 60 * 1000;
        let communityOpenComments = new Set();
        let communityRefreshTimer = null;
        let homeTab = 'main';
        function communityUserKey() {
            return String(currentSessionEmail || (currentUser && currentUser.email) || '').replace(/[.#$\[\]]/g, '_');
        }
        function isCommunityAdmin() {
            const email = String(currentSessionEmail || (currentUser && currentUser.email) || '').toLowerCase();
            return COMMUNITY_ADMIN_EMAILS.includes(email) || !!(currentUser && (currentUser.isAdmin || currentUser.role === 'admin'));
        }
        function communityAvatarHTML(name, avatar, extraClass) {
            const initial = escapeHtml(String(name || 'V').trim().charAt(0).toUpperCase() || 'V');
            const validAvatar = /^data:image\/(jpeg|png|webp);base64,/.test(avatar || '') || /^https:\/\//.test(avatar || '');
            return `<div class="community-avatar ${extraClass || ''}">${validAvatar ? `<img src="${escapeHtml(avatar)}" alt="">` : initial}</div>`;
        }
        function communityTimeText(ts) {
            const date = new Date(ts || Date.now());
            return date.toLocaleDateString('vi-VN') + ' · ' + date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
        }
        function setHomeTab(tab) {
            homeTab = tab === 'community' ? 'community' : 'main';
            const main = document.getElementById('home-main-content');
            const panel = document.getElementById('community-panel');
            const mainTab = document.getElementById('home-tab-main');
            const communityTab = document.getElementById('home-tab-community');
            const viewHome = document.getElementById('view-home');
            if (viewHome) viewHome.classList.toggle('community-mode', homeTab === 'community');
            const masthead = document.getElementById('community-masthead');
            if (masthead) masthead.classList.toggle('hidden', homeTab !== 'community');
            if (main) main.classList.toggle('hidden', homeTab !== 'main');
            if (panel) {
                panel.classList.toggle('hidden', homeTab !== 'community');
                if (homeTab === 'community') replayAnim(panel);
            }
            if (mainTab) { mainTab.classList.toggle('active', homeTab === 'main'); mainTab.setAttribute('aria-selected', homeTab === 'main' ? 'true' : 'false'); }
            if (communityTab) { communityTab.classList.toggle('active', homeTab === 'community'); communityTab.setAttribute('aria-selected', homeTab === 'community' ? 'true' : 'false'); }
            if (homeTab === 'community') {
                syncCommunityComposer();
                loadCommunityPosts();
                loadCommunityStories();
                if (!communityRefreshTimer) communityRefreshTimer = setInterval(() => { if (homeTab === 'community' && !document.hidden) { loadCommunityPosts(true); loadCommunityStories(true); } }, 60000);
            }
        }
        function syncCommunityComposer() {
            const avatar = document.getElementById('community-composer-avatar');
            if (avatar && currentUser) {
                const validAvatar = /^data:image\/(jpeg|png|webp);base64,/.test(currentUser.avatar || '');
                avatar.innerHTML = validAvatar ? `<img src="${escapeHtml(currentUser.avatar)}" alt="">` : escapeHtml(String(currentUser.name || 'V').trim().charAt(0).toUpperCase() || 'V');
            }
            const announceWrap = document.getElementById('community-announce-wrap');
            if (announceWrap) announceWrap.classList.toggle('hidden', !isCommunityAdmin());
        }
        async function loadCommunityPosts(silent) {
            const feed = document.getElementById('community-feed');
            try {
                const { data, changed } = await vlcmFetchJsonCached(`${FIREBASE_DB_URL}/communityPosts.json`);
                if (!changed && communityPosts.length) return;
                communityPosts = Object.entries(data || {}).map(([id, post]) => ({ id, ...post }))
                    .sort((a, b) => ((b.type === 'announcement') - (a.type === 'announcement')) || ((b.createdAt || 0) - (a.createdAt || 0)));
                renderCommunity();
            } catch (e) {
                if (!silent && feed) feed.innerHTML = `<div class="community-empty">Chưa tải được bài viết. Cô kiểm tra lại quyền Firebase cho mục communityPosts nhé.</div>`;
                renderCommunityStories();
            }
        }
        async function loadCommunityStories(silent) {
            try {
                const { data, changed } = await vlcmFetchJsonCached(`${FIREBASE_DB_URL}/communityStories.json`);
                if (!changed && communityStories.length) { renderCommunityStories(); return; }
                const now = Date.now();
                const all = Object.entries(data || {}).map(([id, story]) => ({ id, ...story }));
                // Story quá 12 giờ: ẩn ngay và dọn khỏi Firebase
                all.filter(story => (story.expiresAt || ((story.createdAt || 0) + STORY_LIFETIME_MS)) <= now)
                    .forEach(story => { fetch(`${FIREBASE_DB_URL}/communityStories/${story.id}.json`, { method: 'DELETE' }).catch(() => {}); });
                communityStories = all
                    .filter(story => story.image && (story.expiresAt || ((story.createdAt || 0) + STORY_LIFETIME_MS)) > now)
                    .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
                renderCommunityStories();
            } catch (e) {
                communityStories = [];
                renderCommunityStories();
            }
        }
        function storyRemainingText(story) {
            const remainMs = (story.expiresAt || ((story.createdAt || 0) + STORY_LIFETIME_MS)) - Date.now();
            if (remainMs <= 0) return 'Đã hết hạn';
            const hours = Math.floor(remainMs / 3600000);
            const minutes = Math.floor((remainMs % 3600000) / 60000);
            return hours > 0 ? `Còn ${hours} giờ ${minutes} phút` : `Còn ${Math.max(1, minutes)} phút`;
        }
        function storyAuthorGroups() {
            const groups = [];
            const byKey = {};
            communityStories.forEach(story => {
                const key = story.authorKey || story.authorName || 'vlcm';
                if (!byKey[key]) { byKey[key] = { key, authorName: story.authorName, authorAvatar: story.authorAvatar, stories: [] }; groups.push(byKey[key]); }
                byKey[key].stories.push(story);
            });
            // Trong 1 người: xem từ tin cũ nhất đến mới nhất như Facebook
            groups.forEach(group => group.stories.sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0)));
            return groups;
        }
        function currentStoryGroup() { return storyAuthorGroups()[storyViewerAuthorIndex] || null; }
        function currentStory() {
            const group = currentStoryGroup();
            return group ? (group.stories[storyViewerIndex] || null) : null;
        }
        function storyAvatarHTML(name, avatar, hasStory) {
            const initial = escapeHtml(String(name || 'V').trim().charAt(0).toUpperCase() || 'V');
            const validAvatar = /^data:image\/(jpeg|png|webp);base64,/.test(avatar || '') || /^https:\/\//.test(avatar || '');
            return `<span class="community-story-avatar-ring${hasStory ? ' has-story' : ''}"><span class="community-story-avatar">${validAvatar ? `<img src="${escapeHtml(avatar)}" alt="">` : initial}</span>${hasStory ? '' : '<span class="community-story-plus" aria-hidden="true">+</span>'}</span>`;
        }
        function renderCommunityStories() {
            const wrap = document.getElementById('community-stories');
            if (!wrap) return;
            wrap.innerHTML = `<button type="button" class="community-story community-create-story" onclick="openCreateStory()" aria-label="Tạo story mới">
                    ${storyAvatarHTML(currentUser && currentUser.name, currentUser && currentUser.avatar, false)}
                    <span class="community-create-label">Tạo tin</span>
                </button>` + storyAuthorGroups().map((group, groupIndex) => {
                const latest = group.stories[group.stories.length - 1];
                return `
                <button type="button" class="community-story" onclick="openStoryViewer(${groupIndex})" aria-label="Xem ${group.stories.length} story của ${escapeHtml(group.authorName || 'Học viên VLCM')}">
                    ${storyAvatarHTML(group.authorName, latest.authorAvatar || group.authorAvatar, true)}
                    <span class="community-story-name">${escapeHtml(group.authorName || 'Học viên VLCM')}${group.stories.length > 1 ? ` <span class="community-story-count">${group.stories.length} tin</span>` : ''}</span>
                    <span class="community-story-time">${storyRemainingText(latest)}</span>
                </button>`;
            }).join('');
        }
        function openCreateStory() {
            if (!currentUser) { showToast('Bạn đăng nhập trước đã nhé.', 'error'); return; }
            pendingStoryImage = '';
            const preview = document.getElementById('story-create-preview');
            const empty = document.getElementById('story-create-empty');
            const caption = document.getElementById('story-caption-input');
            if (preview) { preview.classList.add('hidden'); preview.removeAttribute('src'); }
            if (empty) empty.classList.remove('hidden');
            if (caption) caption.value = '';
            const modal = document.getElementById('modal-create-story');
            if (modal) modal.classList.remove('hidden');
        }
        function closeCreateStory() {
            const modal = document.getElementById('modal-create-story');
            if (modal) modal.classList.add('hidden');
            pendingStoryImage = '';
        }
        function handleStoryImage(input) {
            const file = input.files && input.files[0];
            input.value = '';
            if (!file) return;
            if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) { showToast('Chỉ đăng được ảnh JPG, PNG hoặc WebP.', 'error'); return; }
            if (file.size > 10 * 1024 * 1024) { showToast('Ảnh tối đa 10 MB.', 'error'); return; }
            const reader = new FileReader();
            reader.onload = () => {
                const img = new Image();
                img.onload = () => {
                    const scale = Math.min(1, 1080 / Math.max(img.width, img.height));
                    const canvas = document.createElement('canvas');
                    canvas.width = Math.max(1, Math.round(img.width * scale));
                    canvas.height = Math.max(1, Math.round(img.height * scale));
                    const ctx = canvas.getContext('2d');
                    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, canvas.width, canvas.height);
                    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                    pendingStoryImage = canvas.toDataURL('image/jpeg', 0.82);
                    const preview = document.getElementById('story-create-preview');
                    const empty = document.getElementById('story-create-empty');
                    if (preview) { preview.src = pendingStoryImage; preview.classList.remove('hidden'); }
                    if (empty) empty.classList.add('hidden');
                };
                img.src = reader.result;
            };
            reader.readAsDataURL(file);
        }
        async function submitCommunityStory() {
            if (!currentUser) { showToast('Bạn đăng nhập trước đã nhé.', 'error'); return; }
            if (!pendingStoryImage) { showToast('Bạn chọn ảnh cho story trước nhé.', 'error'); return; }
            const captionEl = document.getElementById('story-caption-input');
            const button = document.getElementById('btn-submit-story');
            const now = Date.now();
            if (button) button.disabled = true;
            try {
                const res = await fetch(`${FIREBASE_DB_URL}/communityStories.json`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        authorName: currentUser.name || 'Học viên VLCM',
                        authorKey: communityUserKey(),
                        authorAvatar: currentUser.avatar || '',
                        image: pendingStoryImage,
                        caption: captionEl ? captionEl.value.trim() : '',
                        createdAt: now,
                        expiresAt: now + STORY_LIFETIME_MS,
                        likes: {}
                    })
                });
                if (!res.ok) throw new Error('story post failed');
                closeCreateStory();
                await loadCommunityStories();
                showToast('Đã đăng story! Story sẽ hiện trong 12 giờ.');
            } catch (e) {
                showToast('Chưa đăng được story. Kiểm tra quyền Firebase cho mục communityStories nhé.', 'error');
            } finally {
                if (button) button.disabled = false;
            }
        }
        function openStoryViewer(groupIndex) {
            const groups = storyAuthorGroups();
            if (!groups.length) return;
            storyViewerAuthorIndex = Math.max(0, Math.min(groupIndex || 0, groups.length - 1));
            storyViewerIndex = 0;
            const modal = document.getElementById('modal-story-viewer');
            if (modal) modal.classList.remove('hidden');
            renderStoryViewer();
        }
        function closeStoryViewer() {
            const modal = document.getElementById('modal-story-viewer');
            if (modal) modal.classList.add('hidden');
            if (storyViewerTimer) { clearTimeout(storyViewerTimer); storyViewerTimer = null; }
        }
        // Chạm vào màn hình: chuyển tin của cùng 1 người; hết tin của họ thì sang người kế
        function stepStory(delta) {
            if (Date.now() - storySwipedAt < 350) return;
            const groups = storyAuthorGroups();
            const group = groups[storyViewerAuthorIndex];
            if (!group) { closeStoryViewer(); return; }
            const next = storyViewerIndex + delta;
            if (next >= group.stories.length) {
                if (storyViewerAuthorIndex + 1 >= groups.length) { closeStoryViewer(); return; }
                storyViewerAuthorIndex += 1;
                storyViewerIndex = 0;
            } else if (next < 0) {
                if (storyViewerAuthorIndex <= 0) { renderStoryViewer(); return; }
                storyViewerAuthorIndex -= 1;
                storyViewerIndex = groups[storyViewerAuthorIndex].stories.length - 1;
            } else {
                storyViewerIndex = next;
            }
            renderStoryViewer();
        }
        // Mũi tên / vuốt ngang: nhảy sang tin của người khác
        function stepStoryAuthor(delta) {
            const groups = storyAuthorGroups();
            const next = storyViewerAuthorIndex + delta;
            if (next < 0) { renderStoryViewer(); return; }
            if (next >= groups.length) { closeStoryViewer(); return; }
            storyViewerAuthorIndex = next;
            storyViewerIndex = 0;
            renderStoryViewer();
        }
        function storyTouchStart(event) {
            const touch = event.changedTouches && event.changedTouches[0];
            storyTouchX = touch ? touch.clientX : null;
        }
        function storyTouchEnd(event) {
            const touch = event.changedTouches && event.changedTouches[0];
            if (storyTouchX === null || !touch) return;
            const dx = touch.clientX - storyTouchX;
            storyTouchX = null;
            if (Math.abs(dx) < 55) return;
            storySwipedAt = Date.now();
            stepStoryAuthor(dx < 0 ? 1 : -1);
        }
        function renderStoryViewer() {
            const story = currentStory();
            if (!story) { closeStoryViewer(); return; }
            const img = document.getElementById('story-viewer-img');
            if (img) img.src = story.image;
            const avatar = document.getElementById('story-viewer-avatar');
            if (avatar) avatar.innerHTML = /^data:image\/(jpeg|png|webp);base64,/.test(story.authorAvatar || '')
                ? `<img src="${escapeHtml(story.authorAvatar)}" alt="">`
                : escapeHtml(String(story.authorName || 'V').trim().charAt(0).toUpperCase() || 'V');
            const name = document.getElementById('story-viewer-name');
            if (name) name.textContent = story.authorName || 'Học viên VLCM';
            const time = document.getElementById('story-viewer-time');
            if (time) time.textContent = communityTimeText(story.createdAt) + ' · ' + storyRemainingText(story);
            const caption = document.getElementById('story-viewer-caption');
            if (caption) {
                caption.textContent = story.caption || '';
                caption.classList.toggle('hidden', !story.caption);
            }
            const likes = story.likes && typeof story.likes === 'object' ? Object.keys(story.likes).filter(k => story.likes[k]) : [];
            const liked = likes.includes(communityUserKey());
            const likeBtn = document.getElementById('story-like-btn');
            if (likeBtn) {
                likeBtn.className = 'story-like-btn' + (liked ? ' liked' : '');
                likeBtn.innerHTML = `<i class="fa-${liked ? 'solid' : 'regular'} fa-heart"></i> ${likes.length} tim`;
            }
            const deleteBtn = document.getElementById('story-delete-btn');
            if (deleteBtn) deleteBtn.classList.toggle('hidden', !(story.authorKey === communityUserKey() || isCommunityAdmin()));
            const progress = document.getElementById('story-progress');
            if (progress) {
                const group = currentStoryGroup();
                progress.innerHTML = (group ? group.stories : []).map((item, i) =>
                    `<span class="story-progress-seg"><span class="story-progress-fill ${i < storyViewerIndex ? 'done' : (i === storyViewerIndex ? 'playing' : '')}"></span></span>`).join('');
            }
            if (storyViewerTimer) clearTimeout(storyViewerTimer);
            storyViewerTimer = setTimeout(() => stepStory(1), 5000);
        }
        async function toggleStoryLike() {
            const story = currentStory();
            if (!story || !currentUser) return;
            const myKey = communityUserKey();
            const liked = !!(story.likes && story.likes[myKey]);
            try {
                const res = await fetch(`${FIREBASE_DB_URL}/communityStories/${story.id}/likes/${myKey}.json`, {
                    method: liked ? 'DELETE' : 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: liked ? undefined : 'true'
                });
                if (!res.ok) throw new Error('story like failed');
                if (!story.likes || typeof story.likes !== 'object') story.likes = {};
                if (liked) delete story.likes[myKey]; else story.likes[myKey] = true;
                renderStoryViewer();
            } catch (e) {
                showToast('Chưa thả tim được, bạn thử lại nhé.', 'error');
            }
        }
        async function deleteCurrentStory() {
            const story = currentStory();
            if (!story) return;
            if (!confirm('Xóa story này nhé?')) return;
            try {
                const res = await fetch(`${FIREBASE_DB_URL}/communityStories/${story.id}.json`, { method: 'DELETE' });
                if (!res.ok) throw new Error('story delete failed');
                communityStories = communityStories.filter(item => item.id !== story.id);
                renderCommunityStories();
                const groups = storyAuthorGroups();
                if (!groups.length) closeStoryViewer();
                else {
                    if (storyViewerAuthorIndex >= groups.length) storyViewerAuthorIndex = groups.length - 1;
                    if (storyViewerIndex >= groups[storyViewerAuthorIndex].stories.length) storyViewerIndex = groups[storyViewerAuthorIndex].stories.length - 1;
                    renderStoryViewer();
                }
                showToast('Đã xóa story.');
            } catch (e) {
                showToast('Chưa xóa được story, bạn thử lại nhé.', 'error');
            }
        }
        const DEFAULT_CLASS_RULES = [
            'Vào lớp đúng giờ, chuẩn bị sẵn vở ghi và máy tính cầm tay trước buổi live.',
            'Khi học live: tắt mic, chỉ bật mic khi cô mời phát biểu; muốn hỏi bài hãy giơ tay hoặc nhắn tin trong phòng.',
            'Làm bài tập về nhà đầy đủ và nộp đúng hạn cô giao.',
            'Không chia sẻ tài khoản và tài liệu của lớp cho người ngoài.',
            'Trong phòng luyện và Phòng Thực Chiến: làm bài trung thực, không chép bài, không dùng AI khi đang thi.',
            'Trao đổi trong cộng đồng VLCM lịch sự, không đăng nội dung không liên quan đến học tập.',
            'Có thắc mắc về bài học, các em nhắn trong mục Trao đổi hoặc hỏi trực tiếp trong buổi live.'
        ];
        function renderClassRules(rules) {
            const list = document.getElementById('class-rules-list');
            if (!list) return;
            const items = (Array.isArray(rules) && rules.length ? rules : DEFAULT_CLASS_RULES);
            list.innerHTML = items.map((rule, i) => `
                <div class="flex gap-3 items-start rounded-2xl bg-slate-50 border border-slate-100 px-4 py-3">
                    <span class="w-7 h-7 shrink-0 rounded-full text-white text-xs font-black flex items-center justify-center" style="background:linear-gradient(145deg,#38bdf8,#1e3a8a)">${i + 1}</span>
                    <p class="text-sm font-semibold text-slate-700 leading-relaxed">${escapeHtml(rule)}</p>
                </div>`).join('');
            const input = document.getElementById('class-rules-input');
            if (input) input.value = items.join('\n');
        }
        // Thông báo riêng theo tài khoản: chỉ đúng email nhận mới thấy,
        // hiện dạng popup lần đầu vào trang chủ sau khi đăng nhập và vẫn
        // nằm trong chuông thông báo để mở lại.
        const VLCM_PERSONAL_NOTIFICATIONS = [
            {
                id: 'hai-bbt-cau-2-20261224',
                email: 'mynameishai2009@gmail.com',
                name: 'Nguyễn Minh Hải',
                dateLabel: '24/12/2026',
                title: 'Đã sửa bảng biến thiên câu 2',
                text: 'Chào Hải, cảm ơn em đã báo lỗi. VLCM đã sửa bảng biến thiên ở câu 2 đề Tư duy Toán học VLCMA001 rồi, em vào làm lại xem nhé. Nếu còn thắc mắc, em liên hệ qua Gmail trhuyvan270809@gmail.com hoặc Facebook của VLCM nhé.'
            }
        ];
        function personalNotificationsForCurrentUser() {
            const email = String(currentSessionEmail || (currentUser && currentUser.email) || '').trim().toLowerCase();
            if (!email) return [];
            return VLCM_PERSONAL_NOTIFICATIONS.filter(note => note.email === email);
        }
        function personalNotificationSeenKey(note) {
            return 'vlcm_personal_notification_seen_' + note.id;
        }
        function personalNotificationHTML(note) {
            return `
                        <article class="rounded-2xl border border-indigo-200 bg-indigo-50/80 px-4 py-3.5">
                            <p class="flex items-center gap-2 flex-wrap"><span class="community-announcement-badge">🔔 Thông báo riêng cho em</span><span class="text-xs font-bold text-slate-400">${escapeHtml(note.dateLabel)}</span></p>
                            <p class="text-base font-black text-slate-900 mt-2">${escapeHtml(note.title)}</p>
                            <p class="text-sm font-semibold text-slate-800 leading-relaxed mt-1.5 whitespace-pre-line">${escapeHtml(note.text)}</p>
                            <p class="flex flex-wrap gap-2 mt-3">
                                <a href="mailto:trhuyvan270809@gmail.com" class="px-4 py-2 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-sm font-black transition">Liên hệ Gmail</a>
                                <a href="https://www.facebook.com/profile.php?id=61594327412021" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-xl border border-indigo-300 bg-white hover:bg-indigo-50 text-indigo-800 text-sm font-black transition">Facebook VLCM</a>
                            </p>
                        </article>`;
        }
        function closePersonalNotification(noteId) {
            try { localStorage.setItem('vlcm_personal_notification_seen_' + noteId, '1'); } catch (e) {}
            const modal = document.getElementById('modal-personal-notification');
            if (modal) modal.remove();
        }
        function maybeShowPersonalNotification() {
            const app = document.getElementById('app-container');
            const home = document.getElementById('view-home');
            if (!currentUser || !app || app.classList.contains('hidden') || !home || home.classList.contains('hidden')) return;
            if (document.getElementById('modal-personal-notification')) return;
            const note = personalNotificationsForCurrentUser().find(item => {
                try { return localStorage.getItem(personalNotificationSeenKey(item)) !== '1'; }
                catch (e) { return true; }
            });
            if (!note) return;
            const modal = document.createElement('div');
            modal.id = 'modal-personal-notification';
            modal.className = 'story-modal';
            modal.setAttribute('role', 'dialog');
            modal.setAttribute('aria-modal', 'true');
            modal.setAttribute('aria-label', 'Thông báo riêng từ VLCM');
            modal.onclick = event => { if (event.target === modal) closePersonalNotification(note.id); };
            modal.innerHTML = `
                <div class="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden animate-view">
                    <div class="p-5 md:p-6 text-white" style="background:linear-gradient(135deg,#1e1b4b,#312e81 55%,#4f46e5)">
                        <p class="text-[11px] font-black uppercase tracking-[0.2em] text-indigo-200">VLCM · Thông báo riêng</p>
                        <h3 class="text-xl md:text-2xl font-black mt-1"><i class="fa-regular fa-bell mr-2"></i>${escapeHtml(note.title)}</h3>
                    </div>
                    <div class="p-5 md:p-6">
                        <p class="text-[15px] font-semibold text-slate-800 leading-relaxed whitespace-pre-line">${escapeHtml(note.text)}</p>
                        <div class="flex flex-wrap gap-2 mt-5">
                            <a href="mailto:trhuyvan270809@gmail.com" class="px-4 py-2.5 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-sm font-black transition">Liên hệ Gmail</a>
                            <a href="https://www.facebook.com/profile.php?id=61594327412021" target="_blank" rel="noopener noreferrer" class="px-4 py-2.5 rounded-xl border border-indigo-300 bg-white hover:bg-indigo-50 text-indigo-800 text-sm font-black transition">Facebook VLCM</a>
                            <button type="button" onclick="closePersonalNotification('${note.id}')" class="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-700 text-white text-sm font-black transition ml-auto">Đã hiểu</button>
                        </div>
                    </div>
                </div>`;
            document.body.appendChild(modal);
        }
        async function openNotifications() {
            const modal = document.getElementById('modal-notifications');
            if (modal) modal.classList.remove('hidden');
            const adminBox = document.getElementById('class-rules-admin');
            if (adminBox) adminBox.classList.toggle('hidden', !(typeof isCommunityAdmin === 'function' && isCommunityAdmin()));
            renderClassRules(null);
            const list = document.getElementById('notifications-list');
            try {
                const [postsRes, rulesRes] = await Promise.all([
                    fetch(`${FIREBASE_DB_URL}/communityPosts.json`),
                    fetch(`${FIREBASE_DB_URL}/classInfo.json`).catch(() => null)
                ]);
                if (rulesRes && rulesRes.ok) {
                    const info = await rulesRes.json();
                    if (info && Array.isArray(info.rules) && info.rules.length) renderClassRules(info.rules);
                }
                const data = postsRes.ok ? await postsRes.json() : null;
                const announcements = Object.entries(data || {})
                    .map(([id, post]) => ({ id, ...post }))
                    .filter(post => post.type === 'announcement')
                    .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))
                    .slice(0, 10);
                const personalHTML = personalNotificationsForCurrentUser().map(personalNotificationHTML).join('');
                if (list) {
                    list.innerHTML = personalHTML + (announcements.length ? announcements.map(post => `
                        <article class="rounded-2xl border border-blue-100 bg-blue-50/70 px-4 py-3.5">
                            <p class="flex items-center gap-2 flex-wrap"><span class="community-announcement-badge">📣 Thông báo VLCM</span><span class="text-xs font-bold text-slate-400">${communityTimeText(post.createdAt)}</span></p>
                            <p class="text-sm font-semibold text-slate-800 leading-relaxed mt-2 whitespace-pre-line">${escapeHtml(post.text || '')}</p>
                            ${post.image ? `<img src="${escapeHtml(post.image)}" alt="" class="mt-3 rounded-xl max-h-64 w-full object-cover">` : ''}
                        </article>`).join('')
                    : (personalHTML ? '' : '<div class="community-empty">Chưa có thông báo mới. Khi cô đăng thông báo ở mục Trao đổi, thông báo sẽ hiện tại đây.</div>'));
                }
            } catch (e) {
                const personalHTML = personalNotificationsForCurrentUser().map(personalNotificationHTML).join('');
                if (list) list.innerHTML = personalHTML || '<div class="community-empty">Chưa tải được thông báo, các em thử lại sau nhé.</div>';
            }
        }
        function closeNotifications() {
            const modal = document.getElementById('modal-notifications');
            if (modal) modal.classList.add('hidden');
        }
        async function saveClassRules() {
            const input = document.getElementById('class-rules-input');
            const rules = String(input && input.value || '').split('\n').map(line => line.trim()).filter(Boolean);
            if (!rules.length) { showToast('Cô nhập ít nhất một quy định nhé.', 'error'); return; }
            try {
                const res = await fetch(`${FIREBASE_DB_URL}/classInfo.json`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ rules, updatedAt: Date.now(), by: (currentUser && currentUser.email) || '' })
                });
                if (!res.ok) throw new Error('save rules failed');
                renderClassRules(rules);
                showToast('Đã lưu quy định lớp học.');
            } catch (e) {
                showToast('Chưa lưu được. Cô kiểm tra quyền Firebase cho mục classInfo nhé.', 'error');
            }
        }
        function focusCommunityComposer() {
            const text = document.getElementById('community-post-text');
            if (text) { text.scrollIntoView({ behavior: 'smooth', block: 'center' }); text.focus(); }
        }
        function scrollToCommunityPost(postId) {
            const el = document.getElementById('community-post-' + postId);
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        function renderCommunity() {
            renderCommunityStories();
            syncCommunityComposer();
            const feed = document.getElementById('community-feed');
            if (!feed) return;
            if (communityPosts.length === 0) {
                feed.innerHTML = `<div class="community-empty">Chưa có bài viết nào. Hãy là người đầu tiên chia sẻ với lớp nhé!</div>`;
                return;
            }
            const myKey = communityUserKey();
            feed.innerHTML = communityPosts.map(post => {
                const likes = post.likes && typeof post.likes === 'object' ? Object.keys(post.likes).filter(k => post.likes[k]) : [];
                const liked = likes.includes(myKey);
                const comments = post.comments && typeof post.comments === 'object'
                    ? Object.entries(post.comments).map(([id, c]) => ({ id, ...c })).sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0))
                    : [];
                const canDelete = post.authorKey === myKey || isCommunityAdmin();
                const commentsOpen = communityOpenComments.has(post.id);
                return `<article id="community-post-${post.id}" class="community-post">
                    ${communityAvatarHTML(post.authorName, post.authorAvatar, 'community-post-avatar')}
                    <div class="community-post-main">
                    <div class="flex items-start gap-3">
                        <div class="flex-1 min-w-0">
                            <div class="flex flex-wrap items-center gap-2">
                                <span class="community-post-author">${escapeHtml(post.authorName || 'Học viên VLCM')}</span>
                                ${post.type === 'announcement' ? '<span class="community-announce-badge">— Thông báo VLCM</span>' : ''}
                            </div>
                            <p class="community-meta mt-0.5">${communityTimeText(post.createdAt)}</p>
                        </div>
                        ${canDelete ? `<button type="button" class="community-action-btn community-delete-btn" onclick="deleteCommunityPost('${post.id}')" aria-label="Xóa bài viết"><i class="fa-solid fa-trash"></i></button>` : ''}
                    </div>
                    ${post.text ? `<p class="community-post-text mt-4">${escapeHtml(post.text)}</p>` : ''}
                    ${post.image ? `<img class="community-post-image" src="${escapeHtml(post.image)}" alt="Ảnh bài viết">` : ''}
                    <div class="flex flex-wrap gap-2 mt-4">
                        <button type="button" class="community-action-btn ${liked ? 'liked' : ''}" onclick="toggleCommunityLike('${post.id}')" aria-pressed="${liked ? 'true' : 'false'}">
                            <i class="fa-${liked ? 'solid' : 'regular'} fa-heart"></i> ${likes.length} tim
                        </button>
                        <button type="button" class="community-action-btn" onclick="toggleCommunityComments('${post.id}')">
                            <i class="fa-regular fa-comment"></i> ${comments.length} bình luận
                        </button>
                    </div>
                    ${commentsOpen ? `<div class="community-comments">
                        ${comments.map(comment => `<div class="community-comment">
                            ${communityAvatarHTML(comment.authorName, comment.authorAvatar)}
                            <div class="community-comment-bubble flex-1 min-w-0">
                                <span class="font-black">${escapeHtml(comment.authorName || 'Học viên VLCM')}</span>
                                <span class="community-meta"> · ${communityTimeText(comment.createdAt)}</span>
                                <p class="mt-1" style="white-space:pre-line;">${escapeHtml(comment.text || '')}</p>
                            </div>
                            ${(comment.authorKey === myKey || isCommunityAdmin()) ? `<button type="button" class="community-action-btn" onclick="deleteCommunityComment('${post.id}','${comment.id}')" aria-label="Xóa bình luận"><i class="fa-solid fa-trash"></i></button>` : ''}
                        </div>`).join('') || '<p class="community-meta mb-3">Chưa có bình luận nào.</p>'}
                        <div class="flex gap-2">
                            <input id="community-comment-${post.id}" class="community-comment-input" maxlength="1000" placeholder="Viết bình luận..." onkeydown="if(event.key==='Enter'){event.preventDefault();submitCommunityComment('${post.id}');}">
                            <button type="button" class="community-post-btn" style="margin-left:0;" onclick="submitCommunityComment('${post.id}')">Gửi</button>
                        </div>
                    </div>` : ''}
                    </div>
                </article>`;
            }).join('');
        }
        function handleCommunityImage(input) {
            const file = input.files && input.files[0];
            input.value = '';
            if (!file) return;
            if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) { showToast('Chỉ đăng được ảnh JPG, PNG hoặc WebP.', 'error'); return; }
            if (file.size > 10 * 1024 * 1024) { showToast('Ảnh tối đa 10 MB.', 'error'); return; }
            const reader = new FileReader();
            reader.onload = () => {
                const img = new Image();
                img.onload = () => {
                    const scale = Math.min(1, 1200 / Math.max(img.width, img.height));
                    const canvas = document.createElement('canvas');
                    canvas.width = Math.max(1, Math.round(img.width * scale));
                    canvas.height = Math.max(1, Math.round(img.height * scale));
                    const ctx = canvas.getContext('2d');
                    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, canvas.width, canvas.height);
                    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                    communityPendingImage = canvas.toDataURL('image/jpeg', 0.82);
                    const preview = document.getElementById('community-image-preview');
                    if (preview) {
                        preview.classList.remove('hidden');
                        preview.innerHTML = `<img class="community-preview-img" src="${communityPendingImage}" alt="Ảnh sắp đăng">
                            <button type="button" class="community-action-btn mt-2" onclick="clearCommunityImage()"><i class="fa-solid fa-xmark"></i> Bỏ ảnh</button>`;
                    }
                };
                img.src = reader.result;
            };
            reader.readAsDataURL(file);
        }
        function clearCommunityImage() {
            communityPendingImage = '';
            const preview = document.getElementById('community-image-preview');
            if (preview) { preview.classList.add('hidden'); preview.innerHTML = ''; }
        }
        async function submitCommunityPost() {
            if (!currentUser) { showToast('Cô đăng nhập trước đã nhé.', 'error'); return; }
            const textEl = document.getElementById('community-post-text');
            const text = textEl ? textEl.value.trim() : '';
            if (!text && !communityPendingImage) { showToast('Hãy viết nội dung hoặc thêm ảnh trước nhé.', 'error'); return; }
            const announceEl = document.getElementById('community-post-announce');
            const isAnnouncement = !!(announceEl && announceEl.checked && isCommunityAdmin());
            const btn = document.getElementById('community-post-btn');
            if (btn) btn.disabled = true;
            try {
                const post = {
                    authorName: currentUser.name || 'Học viên VLCM',
                    authorKey: communityUserKey(),
                    authorAvatar: currentUser.avatar || '',
                    text,
                    image: communityPendingImage || '',
                    type: isAnnouncement ? 'announcement' : 'post',
                    createdAt: Date.now(),
                    likes: {},
                    comments: {}
                };
                const res = await fetch(`${FIREBASE_DB_URL}/communityPosts.json`, {
                    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(post)
                });
                if (!res.ok) throw new Error('post failed');
                if (textEl) textEl.value = '';
                if (announceEl) announceEl.checked = false;
                clearCommunityImage();
                showToast(isAnnouncement ? 'Đã đăng thông báo cho toàn học viên.' : 'Đã đăng bài.', 'success');
                await loadCommunityPosts();
            } catch (e) {
                showToast('Chưa đăng được bài. Cô kiểm tra lại quyền Firebase cho mục communityPosts nhé.', 'error');
            } finally {
                if (btn) btn.disabled = false;
            }
        }
        async function toggleCommunityLike(postId) {
            const post = communityPosts.find(item => item.id === postId);
            if (!post || !currentUser) return;
            const myKey = communityUserKey();
            const liked = !!(post.likes && post.likes[myKey]);
            try {
                const res = await fetch(`${FIREBASE_DB_URL}/communityPosts/${postId}/likes/${myKey}.json`, {
                    method: liked ? 'DELETE' : 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: liked ? undefined : 'true'
                });
                if (!res.ok) throw new Error('like failed');
                post.likes = post.likes || {};
                if (liked) delete post.likes[myKey]; else post.likes[myKey] = true;
                renderCommunity();
            } catch (e) { showToast('Chưa thả tim được, thử lại sau nhé.', 'error'); }
        }
        function toggleCommunityComments(postId) {
            if (communityOpenComments.has(postId)) communityOpenComments.delete(postId);
            else communityOpenComments.add(postId);
            renderCommunity();
            const input = document.getElementById('community-comment-' + postId);
            if (input) input.focus();
        }
        async function submitCommunityComment(postId) {
            const input = document.getElementById('community-comment-' + postId);
            const text = input ? input.value.trim() : '';
            if (!text || !currentUser) return;
            try {
                const comment = {
                    authorName: currentUser.name || 'Học viên VLCM',
                    authorKey: communityUserKey(),
                    authorAvatar: currentUser.avatar || '',
                    text,
                    createdAt: Date.now()
                };
                const res = await fetch(`${FIREBASE_DB_URL}/communityPosts/${postId}/comments.json`, {
                    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(comment)
                });
                if (!res.ok) throw new Error('comment failed');
                communityOpenComments.add(postId);
                await loadCommunityPosts(true);
            } catch (e) { showToast('Chưa gửi được bình luận, thử lại sau nhé.', 'error'); }
        }
        async function deleteCommunityPost(postId) {
            if (!confirm('Xóa bài viết này nhé?')) return;
            try {
                const res = await fetch(`${FIREBASE_DB_URL}/communityPosts/${postId}.json`, { method: 'DELETE' });
                if (!res.ok) throw new Error('delete failed');
                communityPosts = communityPosts.filter(post => post.id !== postId);
                renderCommunity();
                showToast('Đã xóa bài viết.', 'success');
            } catch (e) { showToast('Chưa xóa được bài viết.', 'error'); }
        }
        async function deleteCommunityComment(postId, commentId) {
            if (!confirm('Xóa bình luận này nhé?')) return;
            try {
                const res = await fetch(`${FIREBASE_DB_URL}/communityPosts/${postId}/comments/${commentId}.json`, { method: 'DELETE' });
                if (!res.ok) throw new Error('delete comment failed');
                await loadCommunityPosts(true);
            } catch (e) { showToast('Chưa xóa được bình luận.', 'error'); }
        }

