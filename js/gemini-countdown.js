        // --- LOGIC TRỢ LÝ GEMINI ---
        const GEMINI_MODEL = "gemini-3.5-flash-lite";
        let geminiChatHistory = [];
        let geminiPendingImage = null; // { name, mimeType, data, dataUrl }

        function getGeminiApiKey() {
            return (localStorage.getItem('vlcm_gemini_api_key') || '').trim();
        }

        function toggleGeminiKeyBox(forceShow = false) {
            const box = document.getElementById('gemini-key-box');
            const input = document.getElementById('gemini-api-key-input');
            if (!box) return;
            if (forceShow) box.classList.remove('hidden');
            else box.classList.toggle('hidden');

            if (!box.classList.contains('hidden') && input) {
                input.value = getGeminiApiKey();
                input.focus();
            }
        }

        function saveGeminiApiKey() {
            const key = (document.getElementById('gemini-api-key-input')?.value || '').trim();
            if (!key) {
                localStorage.removeItem('vlcm_gemini_api_key');
                showToast('Đã xóa API Key!');
                return;
            }
            localStorage.setItem('vlcm_gemini_api_key', key);
            document.getElementById('gemini-key-box')?.classList.add('hidden');
            showToast('🔑 Đã lưu Gemini API Key!');
        }

        function clearGeminiChat() {
            geminiChatHistory = [];
            removeGeminiImage();
            const messagesContainer = document.getElementById('gemini-messages');
            if (!messagesContainer) return;
            messagesContainer.innerHTML = `
                <div class="flex gap-3">
                    <div class="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                        <i class="fa-solid fa-robot"></i>
                    </div>
                    <div class="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm border border-gray-100 text-gray-700">
                        Đã làm mới cuộc trò chuyện! Bạn muốn hỏi bài nào tiếp theo?
                    </div>
                </div>`;
        }

        function toggleGeminiChat() {
            if (typeof isExamInProgress !== 'undefined' && isExamInProgress) return;
            const panel = document.getElementById('gemini-chat-panel');
            panel.classList.toggle('active');
            if (panel.classList.contains('active')) {
                // Chưa có key thì chỉ nhắc nhẹ trong khung chat, để học sinh
                // thấy các gợi ý hỏi bài trước thay vì bị chặn ngay khi mở.
                if (!getGeminiApiKey() && typeof vlcmShowAiKeyNotice === 'function') vlcmShowAiKeyNotice();
                document.getElementById('gemini-input').focus();
            }
        }

        function toggleGeminiExpanded() {
            const panel = document.getElementById('gemini-chat-panel');
            const button = document.getElementById('gemini-expand-btn');
            const icon = document.getElementById('gemini-expand-icon');
            if (!panel) return;
            const expanded = panel.classList.toggle('expanded');
            if (button) {
                button.title = expanded ? 'Thu nhỏ khung Gemini' : 'Phóng to khoảng 2/3 màn hình';
                button.setAttribute('aria-label', button.title);
                button.setAttribute('aria-pressed', expanded ? 'true' : 'false');
            }
            if (icon) icon.className = expanded ? 'fa-solid fa-compress text-xs' : 'fa-solid fa-expand text-xs';
            const messagesContainer = document.getElementById('gemini-messages');
            if (messagesContainer) messagesContainer.scrollTop = messagesContainer.scrollHeight;
            document.getElementById('gemini-input')?.focus();
        }

        function renderGeminiImagePreview() {
            const preview = document.getElementById('gemini-image-preview');
            const img = document.getElementById('gemini-image-preview-img');
            const name = document.getElementById('gemini-image-preview-name');
            if (!preview || !img || !name) return;
            if (!geminiPendingImage) {
                preview.classList.add('hidden');
                img.removeAttribute('src');
                name.textContent = 'Ảnh đề bài';
                return;
            }
            img.src = geminiPendingImage.dataUrl;
            name.textContent = geminiPendingImage.name || 'Ảnh đề bài';
            preview.classList.remove('hidden');
        }

        function removeGeminiImage() {
            geminiPendingImage = null;
            const input = document.getElementById('gemini-image-input');
            if (input) input.value = '';
            renderGeminiImagePreview();
        }

        function readGeminiImageFile(file) {
            return new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = () => resolve(reader.result);
                reader.onerror = () => reject(new Error('Không đọc được ảnh'));
                reader.readAsDataURL(file);
            });
        }

        function loadGeminiImage(dataUrl) {
            return new Promise((resolve, reject) => {
                const img = new Image();
                img.onload = () => resolve(img);
                img.onerror = () => reject(new Error('Ảnh không mở được'));
                img.src = dataUrl;
            });
        }

        async function processGeminiImageFile(file) {
            if (!file) return;
            const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
            if (!allowedTypes.includes(file.type)) {
                showToast('Chỉ gửi được ảnh JPG, PNG hoặc WebP nhé!');
                return;
            }
            if (file.size > 10 * 1024 * 1024) {
                showToast('Ảnh hơi lớn, cô chọn ảnh dưới 10 MB nhé!');
                return;
            }
            try {
                const originalDataUrl = await readGeminiImageFile(file);
                const img = await loadGeminiImage(originalDataUrl);
                const maxDimension = 1600;
                const scale = Math.min(1, maxDimension / Math.max(img.naturalWidth || img.width, img.naturalHeight || img.height));
                const width = Math.max(1, Math.round((img.naturalWidth || img.width) * scale));
                const height = Math.max(1, Math.round((img.naturalHeight || img.height) * scale));
                const canvas = document.createElement('canvas');
                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx.fillStyle = '#ffffff';
                ctx.fillRect(0, 0, width, height);
                ctx.drawImage(img, 0, 0, width, height);
                const dataUrl = canvas.toDataURL('image/jpeg', 0.88);
                geminiPendingImage = {
                    name: file.name || 'Ảnh đề bài',
                    mimeType: 'image/jpeg',
                    data: dataUrl.split(',')[1] || '',
                    dataUrl: dataUrl
                };
                renderGeminiImagePreview();
                document.getElementById('gemini-input')?.focus();
            } catch (error) {
                showToast('Không đọc được ảnh này, cô thử ảnh khác nhé!');
            }
        }

        function handleGeminiImageSelect(event) {
            const file = event.target.files && event.target.files[0];
            processGeminiImageFile(file);
        }

        function handleGeminiPaste(event) {
            const items = event.clipboardData && event.clipboardData.items;
            if (!items) return;
            for (const item of items) {
                if (item.type && item.type.startsWith('image/')) {
                    event.preventDefault();
                    processGeminiImageFile(item.getAsFile());
                    break;
                }
            }
        }

        function handleGeminiDrop(event) {
            event.preventDefault();
            const file = event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0];
            if (file) processGeminiImageFile(file);
        }

        function escapeHtml(text) {
            return String(text ?? '')
                .replace(/&/g, '\u0026amp;')
                .replace(/</g, '\u0026lt;')
                .replace(/>/g, '\u0026gt;')
                .replace(/"/g, '\u0026quot;')
                .replace(/'/g, '\u0026#39;');
        }

        function formatGeminiReply(text) {
            return escapeHtml(text)
                .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                .replace(/`([^`]+)`/g, '<code class="bg-gray-100 px-1 py-0.5 rounded text-xs">$1</code>')
                .replace(/\n/g, '<br>');
        }

        function geminiQuickAsk(text) {
            const input = document.getElementById('gemini-input');
            if (!input) return;
            input.value = text;
            sendGeminiMessage({ preventDefault() {} });
        }
        async function sendGeminiMessage(event) {
            event.preventDefault();
            const inputField = document.getElementById('gemini-input');
            let messageText = inputField.value.trim();
            const pendingImage = geminiPendingImage;
            if (!messageText && !pendingImage) return;
            if (!messageText && pendingImage) {
                messageText = 'Hãy đọc đề trong ảnh và giải chi tiết từng bước cho mình. Nếu ảnh có nhiều câu, hãy giải lần lượt từng câu.';
            }

            const API_KEY = getGeminiApiKey();
            if (!API_KEY) {
                if (typeof vlcmShowAiKeyNotice === 'function') vlcmShowAiKeyNotice();
                else toggleGeminiKeyBox(true);
                showToast('Gia sư AI cần Gemini API key miễn phí của bạn để trả lời nhé!');
                return;
            }

            const messagesContainer = document.getElementById('gemini-messages');

            messagesContainer.innerHTML += `
                <div class="flex gap-3 flex-row-reverse">
                    <div class="bg-blue-500 text-white p-3 rounded-2xl rounded-tr-none shadow-sm text-sm max-w-[85%] break-words">
                        ${pendingImage ? `<img src="${pendingImage.dataUrl}" alt="Ảnh đề bài đã gửi" class="gemini-message-image">` : ''}
                        ${escapeHtml(messageText)}
                    </div>
                </div>`;
            inputField.value = '';
            if (pendingImage) removeGeminiImage();
            messagesContainer.scrollTop = messagesContainer.scrollHeight;

            const typingId = 'typing-' + Date.now();
            messagesContainer.innerHTML += `
                <div id="${typingId}" class="flex gap-3">
                    <div class="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                        <i class="fa-solid fa-robot"></i>
                    </div>
                    <div class="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm border border-gray-100 text-gray-500 text-sm flex items-center gap-1">
                        <i class="fa-solid fa-circle text-[6px] animate-bounce"></i>
                        <i class="fa-solid fa-circle text-[6px] animate-bounce" style="animation-delay: 0.1s"></i>
                        <i class="fa-solid fa-circle text-[6px] animate-bounce" style="animation-delay: 0.2s"></i>
                    </div>
                </div>`;
            messagesContainer.scrollTop = messagesContainer.scrollHeight;

            if (pendingImage) {
                // Chỉ giữ ảnh mới nhất trong ngữ cảnh để tránh gửi lại nhiều ảnh cũ ở mỗi lượt hỏi.
                geminiChatHistory = geminiChatHistory.map(item => ({
                    role: item.role,
                    parts: item.parts.map(part => part.inlineData
                        ? { text: '[Đã gửi một ảnh đề bài ở lượt trước]' }
                        : part)
                }));
            }
            const userParts = [{ text: messageText }];
            if (pendingImage) {
                userParts.push({
                    inlineData: {
                        mimeType: pendingImage.mimeType,
                        data: pendingImage.data
                    }
                });
            }
            geminiChatHistory.push({ role: "user", parts: userParts });
            if (geminiChatHistory.length > 12) geminiChatHistory = geminiChatHistory.slice(-12);

            try {
                const response = await fetch(
                    `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`,
                    {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'x-goog-api-key': API_KEY
                        },
                        body: JSON.stringify({
                            systemInstruction: {
                                parts: [{
                                    text: "Bạn là gia sư AI thân thiện của hệ thống VLCM, chuyên hỗ trợ học sinh Việt Nam ôn thi THPT Quốc gia, TSA và HSA (Toán, Lý, Hóa, Sinh, Văn). Trả lời súc tích, dễ hiểu, từng bước rõ ràng. Dùng định dạng LaTeX $...$ cho công thức toán/hóa. Khi học sinh gửi ảnh đề bài, hãy đọc kỹ toàn bộ ảnh, chép lại ngắn gọn đề/dữ kiện quan trọng rồi giải từng bước; nếu ảnh mờ hoặc thiếu dữ kiện, hãy nói rõ phần chưa đọc được thay vì đoán."
                                }]
                            },
                            contents: geminiChatHistory
                        })
                    }
                );

                const data = await response.json();
                document.getElementById(typingId)?.remove();

                let botReply = "";
                if (!response.ok) {
                    geminiChatHistory.pop();
                    if (pendingImage) { geminiPendingImage = pendingImage; renderGeminiImagePreview(); }
                    const errMsg = data.error ? data.error.message : 'API Key không hợp lệ hoặc hết hạn mức';
                    botReply = `Lỗi từ Google: <b>${escapeHtml(errMsg)}</b><br><br>👉 Nhấn biểu tượng chìa khóa <i class="fa-solid fa-key"></i> phía trên để kiểm tra lại API Key nhé.`;
                } else {
                    const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text || "Mình chưa tạo được câu trả lời, bạn thử hỏi lại nhé.";
                    geminiChatHistory.push({ role: "model", parts: [{ text: rawText }] });
                    botReply = formatGeminiReply(rawText);
                }

                messagesContainer.innerHTML += `
                    <div class="flex gap-3">
                        <div class="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                            <i class="fa-solid fa-wand-magic-sparkles"></i>
                        </div>
                        <div class="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm border border-gray-100 text-gray-700 text-sm max-w-[85%] leading-relaxed overflow-x-auto">
                            ${botReply}
                        </div>
                    </div>`;

                if (window.MathJax) {
                    MathJax.typesetPromise([messagesContainer]).catch(() => {});
                }
            } catch (error) {
                geminiChatHistory.pop();
                if (pendingImage) { geminiPendingImage = pendingImage; renderGeminiImagePreview(); }
                document.getElementById(typingId)?.remove();
                messagesContainer.innerHTML += `
                    <div class="flex gap-3">
                        <div class="w-8 h-8 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0"><i class="fa-solid fa-wifi"></i></div>
                        <div class="bg-red-50 text-red-700 p-3 rounded-2xl rounded-tl-none shadow-sm border border-red-100 text-sm">Không thể kết nối đến máy chủ Gemini. Hãy kiểm tra lại mạng!</div>
                    </div>`;
            }
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }
        
        // --- HỆ THỐNG ĐẾM NGƯỢC NGÀY THI ---
        const DEFAULT_COUNTDOWN = {
            name: 'Kỳ thi mục tiêu',
            date: '2027-01-17',
            time: ''
        };

        function getCountdownData() {
            try {
                const saved = JSON.parse(localStorage.getItem('vlcm_exam_countdown'));
                if (saved && saved.date) return { time: '', ...saved };
            } catch (e) {}
            return { ...DEFAULT_COUNTDOWN };
        }

        function getCountdownTarget(data) {
            const [y, m, d] = String(data.date || '').split('-').map(Number);
            const [hh, mm] = String(data.time || '00:00').split(':').map(Number);
            return new Date(y, (m || 1) - 1, d || 1, hh || 0, mm || 0, 0, 0);
        }

        function padCountdownNumber(value) {
            return String(value).padStart(2, '0');
        }

        let lastCountdownRenderKey = '';
        function renderExamCountdown() {
            if (document.hidden) return;
            const nameEl = document.getElementById('countdown-exam-name');
            const daysEl = document.getElementById('countdown-days-text');
            const iconWrap = document.getElementById('countdown-icon-wrap');
            if (!nameEl || !daysEl || !iconWrap) return;

            const data = getCountdownData();
            const target = getCountdownTarget(data);
            const now = new Date();
            const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
            const targetDay = new Date(target.getFullYear(), target.getMonth(), target.getDate());
            const diffCalendarDays = Math.round((targetDay - today) / (1000 * 60 * 60 * 24));
            const diffMs = target - now;

            const renderKey = (data.name || '') + '|' + Math.floor(diffMs / 1000);
            if (renderKey === lastCountdownRenderKey) return;
            lastCountdownRenderKey = renderKey;
            if (nameEl.textContent !== (data.name || 'Kỳ thi mục tiêu')) nameEl.textContent = data.name || 'Kỳ thi mục tiêu';
            iconWrap.className = 'w-7 h-7 rounded-full text-white flex items-center justify-center text-xs shadow-sm group-hover:scale-105 transition-transform';

            if (diffMs > 0) {
                const totalSeconds = Math.floor(diffMs / 1000);
                const days = Math.floor(totalSeconds / 86400);
                const hours = Math.floor((totalSeconds % 86400) / 3600);
                const minutes = Math.floor((totalSeconds % 3600) / 60);
                const seconds = totalSeconds % 60;
                const clock = `${padCountdownNumber(hours)}:${padCountdownNumber(minutes)}:${padCountdownNumber(seconds)}`;
                daysEl.textContent = diffCalendarDays === 0
                    ? `Hôm nay thi! Còn ${clock}`
                    : `Còn ${days} ngày ${clock}`;

                if (diffMs <= 7 * 24 * 60 * 60 * 1000) {
                    iconWrap.classList.add('bg-red-600', 'animate-pulse');
                    daysEl.className = 'block text-xs font-extrabold text-red-600';
                } else if (diffMs <= 30 * 24 * 60 * 60 * 1000) {
                    iconWrap.classList.add('bg-orange-500');
                    daysEl.className = 'block text-xs font-extrabold text-orange-600';
                } else {
                    iconWrap.classList.add('bg-blue-600');
                    daysEl.className = 'block text-xs font-extrabold text-navy';
                }
            } else if (diffCalendarDays === 0) {
                daysEl.textContent = 'Hôm nay thi! 🔥';
                iconWrap.classList.add('bg-red-600', 'animate-bounce');
                daysEl.className = 'block text-xs font-extrabold text-red-600';
            } else {
                daysEl.textContent = `Đã qua ${Math.abs(diffCalendarDays)} ngày`;
                iconWrap.classList.add('bg-gray-400');
                daysEl.className = 'block text-xs font-extrabold text-gray-500';
            }

            maybeShowExamDayLuckModal();
        }

        function getExamDayLuckStorageKey(data) {
            const account = String(currentSessionEmail || 'guest').toLowerCase().replace(/[^a-z0-9]+/g, '_');
            const examName = String(data.name || 'ky-thi').toLowerCase().replace(/[^a-z0-9]+/g, '_');
            return `vlcm_exam_luck_shown_${account}_${data.date}_${examName}`;
        }

        function maybeShowExamDayLuckModal() {
            if (!currentUser || !currentSessionEmail) return;
            if (typeof isExamInProgress !== 'undefined' && isExamInProgress) return;
            const appView = document.getElementById('app-container');
            if (!appView || appView.classList.contains('hidden')) return;
            const modal = document.getElementById('modal-exam-day-luck');
            if (!modal || !modal.classList.contains('hidden')) return;

            const data = getCountdownData();
            const target = getCountdownTarget(data);
            const now = new Date();
            const isExamDay = now.getFullYear() === target.getFullYear()
                && now.getMonth() === target.getMonth()
                && now.getDate() === target.getDate();
            if (!isExamDay) return;

            const storageKey = getExamDayLuckStorageKey(data);
            try {
                if (localStorage.getItem(storageKey) === '1') return;
                localStorage.setItem(storageKey, '1');
            } catch (e) {}

            const studentName = currentUser.name || 'em';
            const examName = data.name || 'kỳ thi';
            const subtitle = document.getElementById('exam-day-luck-subtitle');
            const greeting = document.getElementById('exam-day-luck-greeting');
            if (subtitle) subtitle.textContent = `Hôm nay là ngày thi ${examName} rồi, ${studentName} ơi!`;
            if (greeting) greeting.textContent = `${studentName} ơi, chúc em thật may mắn, bình tĩnh, tự tin và làm bài hết sức mình nhé. Hít thở sâu, đọc kỹ đề và tin vào những gì em đã ôn luyện.`;
            modal.classList.remove('hidden');
        }

        function closeExamDayLuckModal() {
            document.getElementById('modal-exam-day-luck')?.classList.add('hidden');
        }

        function openCountdownModal() {
            const data = getCountdownData();
            document.getElementById('input-countdown-name').value = data.name || '';
            document.getElementById('input-countdown-date').value = data.date || '';
            const timeInput = document.getElementById('input-countdown-time');
            if (timeInput) timeInput.value = data.time || '';
            document.getElementById('modal-countdown').classList.remove('hidden');
        }

        function closeCountdownModal() {
            document.getElementById('modal-countdown')?.classList.add('hidden');
        }

        function saveCountdownSettings() {
            const name = document.getElementById('input-countdown-name').value.trim() || 'Kỳ thi mục tiêu';
            const date = document.getElementById('input-countdown-date').value;
            const time = document.getElementById('input-countdown-time')?.value || '';
            if (!date) {
                if (typeof showToast === 'function') showToast('Vui lòng chọn ngày thi mục tiêu!');
                return;
            }
            localStorage.setItem('vlcm_exam_countdown', JSON.stringify({ name, date, time }));
            renderExamCountdown();
            closeCountdownModal();
            if (typeof showToast === 'function') showToast('⏳ Đã cập nhật ngày thi mục tiêu!');
            maybeShowExamDayLuckModal();
        }

        window.addEventListener('DOMContentLoaded', () => {
            renderExamCountdown();
            setInterval(renderExamCountdown, 1000);
        });
