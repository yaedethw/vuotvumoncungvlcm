        // --- LỊCH SỬ LÀM BÀI: THPT / HSA / TSA + MÔN CON ---
        let historyFilterType = null;
        let historyFilterSubject = 'all';
        const HISTORY_TYPE_OPTIONS = [
            { type: 'THPT', label: 'THPT', desc: 'Toán · Vật lí · Hóa học · Sinh học', icon: 'fa-school' },
            { type: 'HSA', label: 'HSA', desc: 'Định lượng · Định tính · Khoa học', icon: 'fa-chart-line' },
            { type: 'TSA', label: 'TSA', desc: 'Tư duy Toán học · Khoa học · Đọc hiểu', icon: 'fa-brain' }
        ];
        const HISTORY_SUBJECT_OPTIONS = {
            THPT: [
                { id: 'all', label: 'Tất cả môn' },
                { id: 'math', label: 'Toán học' },
                { id: 'physics', label: 'Vật lí' },
                { id: 'chemistry', label: 'Hóa học' },
                { id: 'biology', label: 'Sinh học' }
            ],
            HSA: [
                { id: 'all', label: 'Tất cả phần thi' },
                { id: 'quantitative', label: 'Định lượng' },
                { id: 'qualitative', label: 'Định tính' },
                { id: 'science', label: 'Khoa học' }
            ],
            TSA: [
                { id: 'all', label: 'Tất cả phần thi' },
                { id: 'math', label: 'Tư duy Toán học' },
                { id: 'science', label: 'Tư duy Khoa học' },
                { id: 'reading', label: 'Tư duy Đọc hiểu' }
            ]
        };

        function classifyHistoryEntry(hist) {
            const meta = (typeof examsMeta !== 'undefined' ? examsMeta : []).find(e => e.id === hist.examId) || {};
            const examId = String(hist.examId || meta.id || '').toLowerCase();
            const title = String(hist.examName || meta.title || '').toLowerCase();
            const category = String(meta.category || '').toLowerCase();
            let type = String(meta.type || hist.type || '').toUpperCase();
            // Đề cũ đã bị xóa khỏi data.js vẫn phải xếp đúng mục theo mã đề,
            // kể cả khi lịch sử cũ lưu sai type.
            if (!meta.type) {
                if (examId.startsWith('hsa_')) type = 'HSA';
                else if (examId.startsWith('tsa_')) type = 'TSA';
                else if (examId.startsWith('thpt_')) type = 'THPT';
            }
            if (!['THPT', 'HSA', 'TSA'].includes(type)) {
                if (examId.startsWith('hsa_') || title.includes('hsa') || title.includes('đgnl')) type = 'HSA';
                else if (examId.startsWith('tsa_') || title.includes('tsa')) type = 'TSA';
                else type = 'THPT';
            }

            let subject = 'other';
            let subjectLabel = 'Khác';
            if (type === 'THPT') {
                if (examId.includes('_ly_') || title.includes('vật lí') || title.includes('vật lý') || title.includes('nhiệt động') || title.includes('chuyển thể') || title.includes('nhiệt độ')) {
                    subject = 'physics'; subjectLabel = 'Vật lí';
                } else if (examId.includes('_hoa_') || title.includes('hóa học') || title.includes('hóa 12')) {
                    subject = 'chemistry'; subjectLabel = 'Hóa học';
                } else if (examId.includes('_sinh_') || title.includes('sinh học')) {
                    subject = 'biology'; subjectLabel = 'Sinh học';
                } else if (category === 'math' || examId.includes('toan') || title.includes('toán')) {
                    subject = 'math'; subjectLabel = 'Toán học';
                }
            } else if (type === 'HSA') {
                if (category === 'math' || examId.includes('hsa_toan') || title.includes('định lượng')) {
                    subject = 'quantitative'; subjectLabel = 'Định lượng';
                } else if (category === 'language' || examId.includes('hsa_van') || title.includes('định tính')) {
                    subject = 'qualitative'; subjectLabel = 'Định tính';
                } else if (category === 'science' || examId.includes('khoahoc') || title.includes('khoa học')) {
                    subject = 'science'; subjectLabel = 'Khoa học';
                }
            } else if (type === 'TSA') {
                if (category === 'math' || examId.includes('tsa_toan') || title.includes('môn toán') || title.includes('tư duy toán')) {
                    subject = 'math'; subjectLabel = 'Tư duy Toán học';
                } else if (category === 'science' || examId.includes('khoahoc') || title.includes('khoa học')) {
                    subject = 'science'; subjectLabel = 'Tư duy Khoa học';
                } else if (category === 'language' || category === 'reading' || examId.includes('doc_hieu') || examId.includes('_van_') || title.includes('đọc hiểu')) {
                    subject = 'reading'; subjectLabel = 'Tư duy Đọc hiểu';
                } else if (category === 'comprehensive') {
                    subject = 'comprehensive'; subjectLabel = 'Tổng hợp';
                }
            }
            return { ...hist, historyType: type, historySubject: subject, historySubjectLabel: subjectLabel };
        }

        function setHistoryType(type) {
            historyFilterType = ['THPT', 'HSA', 'TSA'].includes(type) ? type : 'THPT';
            historyFilterSubject = 'all';
            renderExamHistory();
        }
        function setHistorySubject(subject) {
            historyFilterSubject = subject || 'all';
            renderExamHistory();
        }

        function renderExamHistory() {
            const container = document.getElementById('exam-history-container');
            if (!container) return;

            const entries = ((currentUser && currentUser.examHistory) || []).map(classifyHistoryEntry);
            if (!historyFilterType) historyFilterType = entries.length ? entries[0].historyType : 'THPT';
            if (!['THPT', 'HSA', 'TSA'].includes(historyFilterType)) historyFilterType = 'THPT';

            const typeCounts = { THPT: 0, HSA: 0, TSA: 0 };
            entries.forEach(entry => { typeCounts[entry.historyType] = (typeCounts[entry.historyType] || 0) + 1; });
            const entriesInType = entries.filter(entry => entry.historyType === historyFilterType);

            let subjectOptions = [...HISTORY_SUBJECT_OPTIONS[historyFilterType]];
            entriesInType.forEach(entry => {
                if (!subjectOptions.some(option => option.id === entry.historySubject)) {
                    subjectOptions.push({ id: entry.historySubject, label: entry.historySubjectLabel });
                }
            });
            if (!subjectOptions.some(option => option.id === historyFilterSubject)) historyFilterSubject = 'all';
            const filtered = historyFilterSubject === 'all'
                ? entriesInType
                : entriesInType.filter(entry => entry.historySubject === historyFilterSubject);
            const activeSubject = subjectOptions.find(option => option.id === historyFilterSubject);

            const typeCards = HISTORY_TYPE_OPTIONS.map(option => `
                <button type="button" onclick="setHistoryType('${option.type}')" class="history-type-card history-type-${option.type.toLowerCase()} ${historyFilterType === option.type ? 'active' : ''}" aria-pressed="${historyFilterType === option.type ? 'true' : 'false'}">
                    <span class="flex items-start justify-between gap-3">
                        <span class="history-type-icon"><i class="fa-solid ${option.icon}"></i></span>
                        <span class="text-right">
                            <span class="block text-2xl font-black leading-none">${typeCounts[option.type] || 0}</span>
                            <span class="block text-[11px] font-bold opacity-80 mt-1">bài đã làm</span>
                        </span>
                    </span>
                    <span class="block text-xl font-black mt-4">${option.label}</span>
                    <span class="block text-xs font-semibold opacity-85 mt-1">${option.desc}</span>
                </button>
            `).join('');

            const subjectChips = subjectOptions.map(option => {
                const count = option.id === 'all'
                    ? entriesInType.length
                    : entriesInType.filter(entry => entry.historySubject === option.id).length;
                return `
                    <button type="button" onclick="setHistorySubject('${option.id}')" class="history-subject-chip ${historyFilterSubject === option.id ? 'active' : ''}" aria-pressed="${historyFilterSubject === option.id ? 'true' : 'false'}">
                        ${option.label}<span class="history-subject-count">${count}</span>
                    </button>
                `;
            }).join('');

            let listHTML = '';
            if (filtered.length === 0) {
                listHTML = `
                    <div class="history-empty">
                        <i class="fa-solid fa-clock-rotate-left text-4xl mb-3 opacity-60"></i>
                        <p class="font-extrabold text-base">Chưa có bài ${historyFilterType}${historyFilterSubject !== 'all' && activeSubject ? ' · ' + escapeHtml(activeSubject.label) : ''} nào.</p>
                        <p class="text-sm mt-1">Khi bạn hoàn thành một bài thuộc mục này, lịch sử sẽ hiện ở đây.</p>
                    </div>`;
            } else {
                listHTML = '<div class="history-list">' + filtered.map(hist => {
                    const total = Number(hist.total) || 0;
                    const correct = Number(hist.correct) || 0;
                    const accuracy = total > 0 ? ((correct / total) * 100).toFixed(1).replace(/\.0$/, '') : '0';
                    const comboPending = typeof isPendingComboHistoryEntry === 'function' && isPendingComboHistoryEntry(hist, currentUser);
                    const scoreThemeClass = 'history-score-' + String(hist.historyType || 'thpt').toLowerCase();
                    const scoreDisplay = comboPending
                        ? `<span class="history-score ${scoreThemeClass}">Đang chấm</span>`
                        : hist.historyType === 'THPT'
                        ? `<span class="history-score ${scoreThemeClass}">${Number(hist.score || 0).toFixed(2)}</span><span class="history-score-unit">/ 10 điểm</span>`
                        : `<span class="history-score ${scoreThemeClass}">${correct}/${total}</span><span class="history-score-unit">câu</span>`;
                    return `
                        <div class="history-row">
                            <span class="history-row-badge history-badge-${hist.historyType.toLowerCase()}">${escapeHtml(hist.historySubjectLabel)}</span>
                            <div class="flex-1 min-w-0">
                                <div class="history-row-title">${escapeHtml(hist.examName || 'Bài thi')}</div>
                                <div class="history-row-meta">
                                    <span><i class="fa-regular fa-calendar mr-1"></i>${escapeHtml(hist.date || '')}</span>
                                    <span><i class="fa-regular fa-clock mr-1"></i>${escapeHtml(hist.timeSpent || '')}</span>
                                    ${comboPending ? '<span><i class="fa-solid fa-hourglass-half mr-1"></i>Đang chấm điểm, tra cứu sau 15 phút</span>' : `<span><i class="fa-solid fa-bullseye mr-1"></i>Độ chính xác ${accuracy}%</span>`}
                                </div>
                            </div>
                            <div class="history-row-actions flex items-center gap-4 shrink-0">
                                <div class="text-right">
                                    <div>${scoreDisplay}</div>
                                    <div class="history-correct">${comboPending ? 'Chưa có điểm' : correct + '/' + total + ' câu đúng'}</div>
                                </div>
                                ${comboPending ? '' : `<button type="button" onclick="openReviewFromHistory(${hist.id})" class="px-3.5 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold rounded-lg text-xs transition-colors whitespace-nowrap">
                                    Xem đáp án
                                </button>`}
                            </div>
                        </div>
                    `;
                }).join('') + '</div>';
            }

            container.innerHTML = `
                <div class="history-type-grid">${typeCards}</div>
                <div class="history-panel">
                    <div class="flex flex-wrap items-end justify-between gap-3 mb-4">
                        <div>
                            <h2 class="text-lg font-extrabold text-navy">Bài đã làm · ${historyFilterType}</h2>
                            <p class="text-sm text-gray-500 mt-0.5">Đang xem: ${activeSubject ? escapeHtml(activeSubject.label) : 'Tất cả'} · ${filtered.length} bài</p>
                        </div>
                        <span class="text-xs font-bold text-gray-500">${currentUser && currentUser.sbd ? 'Số báo danh <span class="vlcm-sbd-badge">' + escapeHtml(currentUser.sbd) + '</span> · ' : ''}Mới nhất ở trên</span>
                    </div>
                    <div class="history-subject-row">${subjectChips}</div>
                    ${listHTML}
                </div>
            `;
        }

