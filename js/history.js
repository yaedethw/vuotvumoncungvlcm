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
            if (type === 'THPT' && ['math', 'physics', 'chemistry', 'biology'].includes(meta.subject || hist.subject)) {
                subject = meta.subject || hist.subject;
                subjectLabel = { math: 'Toán học', physics: 'Vật lí', chemistry: 'Hóa học', biology: 'Sinh học' }[subject];
            } else if (type === 'THPT') {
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

        // --- ĐÁNH GIÁ LỰC HỌC TỪ LỊCH SỬ LÀM BÀI ---
        const ASSESSMENT_PART_LABELS = {
            multiple_choice: 'Trắc nghiệm',
            true_false: 'Đúng / Sai',
            fill_blank: 'Điền đáp án / Trả lời ngắn',
            drag_drop: 'Kéo thả',
            multiple_select: 'Chọn nhiều đáp án'
        };
        const ASSESSMENT_PART_TIPS = {
            multiple_choice: 'Ôn chắc kiến thức nền của môn này, đọc kỹ từng dữ kiện trong đề và tập loại trừ phương án sai trước khi chọn.',
            true_false: 'Xét riêng từng ý một, gạch chân từ khóa như "luôn", "chỉ", "tất cả" và đối chiếu điều kiện của đề trước khi kết luận Đúng hay Sai.',
            fill_blank: 'Luyện tính toán cẩn thận từng bước, chú ý đơn vị và yêu cầu làm tròn, tính xong nên thay đáp số kiểm tra lại một lần.',
            drag_drop: 'Đọc kỹ yêu cầu ghép nối, làm các ô chắc chắn trước rồi dùng loại trừ cho các ô còn lại.',
            multiple_select: 'Xét từng phương án độc lập, đừng chọn theo cảm tính; chỉ chọn phương án thật sự đúng với dữ kiện đề cho.'
        };

        function assessmentEntryPercent(entry) {
            const total = Number(entry && entry.total) || 0;
            const correct = Number(entry && entry.correct) || 0;
            if (entry && entry.historyType === 'THPT' && Number.isFinite(Number(entry.score))) {
                return Math.max(0, Math.min(100, Number(entry.score) * 10));
            }
            return total > 0 ? Math.max(0, Math.min(100, (correct / total) * 100)) : null;
        }

        function assessmentNativeScore(entry) {
            // Điểm theo thang gốc: THPT /10, TSA /100, HSA /50 cho một phần thi.
            const percent = assessmentEntryPercent(entry);
            if (percent === null) return null;
            if (entry.historyType === 'THPT') return { value: percent / 10, max: 10, unit: 'điểm' };
            if (entry.historyType === 'HSA') return { value: percent / 2, max: 50, unit: 'điểm phần thi' };
            return { value: percent, max: 100, unit: 'điểm' };
        }

        function assessmentQuestionCorrect(question, answers) {
            const ans = answers ? answers[question.id] : undefined;
            if (ans === undefined || ans === null || ans === '') return false;
            if (question.type === 'multiple_choice') return ans === question.correctAnswer;
            if (question.type === 'fill_blank') {
                return typeof isFillBlankMatch === 'function'
                    ? isFillBlankMatch(ans, question.correctAnswer)
                    : String(ans).trim().toLowerCase() === String(question.correctAnswer).trim().toLowerCase();
            }
            if (question.type === 'true_false') {
                if (!Array.isArray(ans) || !Array.isArray(question.correctAnswer)) return false;
                return question.correctAnswer.every((value, i) => ans[i] === value);
            }
            if (question.type === 'drag_drop') {
                if (!Array.isArray(ans) || !Array.isArray(question.correctAnswer)) return false;
                return question.correctAnswer.every((value, i) => ans[i] === value);
            }
            if (question.type === 'multiple_select') {
                return typeof isMultipleSelectCorrect === 'function'
                    ? isMultipleSelectCorrect(ans, question.correctAnswer)
                    : false;
            }
            return false;
        }

        function assessmentPartStatsOfEntry(entry) {
            if (entry && entry.partStats && typeof entry.partStats === 'object') return entry.partStats;
            const questions = (typeof allExamsData !== 'undefined' && entry) ? allExamsData[entry.examId] : null;
            if (!Array.isArray(questions) || !questions.length || !entry.savedAnswers) return null;
            const stats = {};
            questions.forEach(q => {
                if (!stats[q.type]) stats[q.type] = { correct: 0, total: 0 };
                stats[q.type].total++;
                if (assessmentQuestionCorrect(q, entry.savedAnswers)) stats[q.type].correct++;
            });
            return stats;
        }

        function buildLearningAssessment(entries, user) {
            const classified = (entries || []).map(e => e.historyType ? e : classifyHistoryEntry(e));
            const eligible = classified.filter(entry => {
                if (assessmentEntryPercent(entry) === null) return false;
                if (typeof isPendingComboHistoryEntry === 'function' && isPendingComboHistoryEntry(entry, user)) return false;
                return true;
            });
            const pendingCount = classified.length - eligible.length;

            const groupsMap = {};
            eligible.forEach(entry => {
                const key = entry.historyType + '|' + entry.historySubject;
                if (!groupsMap[key]) {
                    groupsMap[key] = {
                        type: entry.historyType,
                        subject: entry.historySubject,
                        label: entry.historySubjectLabel,
                        entries: []
                    };
                }
                groupsMap[key].entries.push(entry);
            });

            const subjects = Object.values(groupsMap).map(group => {
                // Lịch sử lưu mới nhất ở đầu; đảo lại để tính xu hướng theo thời gian.
                const chronological = [...group.entries].reverse();
                const percents = chronological.map(assessmentEntryPercent);
                const natives = chronological.map(assessmentNativeScore);
                const avgPercent = percents.reduce((sum, p) => sum + p, 0) / percents.length;
                const avgNative = natives.reduce((sum, n) => sum + n.value, 0) / natives.length;
                let trend = null;
                if (percents.length >= 4) {
                    const recent = percents.slice(-3);
                    const before = percents.slice(-6, -3);
                    const recentAvg = recent.reduce((s, p) => s + p, 0) / recent.length;
                    const beforeAvg = before.reduce((s, p) => s + p, 0) / before.length;
                    trend = { delta: recentAvg - beforeAvg, basis: '3 đề gần nhất so với các đề trước' };
                } else if (percents.length >= 2) {
                    trend = { delta: percents[percents.length - 1] - percents[percents.length - 2], basis: 'đề gần nhất so với đề trước' };
                }
                return {
                    ...group,
                    count: group.entries.length,
                    avgPercent,
                    avgNative,
                    nativeMax: natives[0].max,
                    nativeUnit: natives[0].unit,
                    latestNative: natives[natives.length - 1].value,
                    latestPercent: percents[percents.length - 1],
                    trend
                };
            }).sort((a, b) => b.avgPercent - a.avgPercent);

            const partTotals = {};
            let partBasedOn = 0;
            eligible.forEach(entry => {
                const stats = assessmentPartStatsOfEntry(entry);
                if (!stats) return;
                partBasedOn++;
                Object.entries(stats).forEach(([part, value]) => {
                    if (!partTotals[part]) partTotals[part] = { part, correct: 0, total: 0 };
                    partTotals[part].correct += Number(value.correct) || 0;
                    partTotals[part].total += Number(value.total) || 0;
                });
            });
            const parts = Object.values(partTotals)
                .filter(p => p.total > 0)
                .map(p => ({ ...p, label: ASSESSMENT_PART_LABELS[p.part] || p.part, percent: (p.correct / p.total) * 100 }))
                .sort((a, b) => b.percent - a.percent);

            return {
                totalEntries: eligible.length,
                pendingCount,
                subjects,
                strongest: subjects.length ? subjects[0] : null,
                weakest: subjects.length ? subjects[subjects.length - 1] : null,
                parts,
                partBasedOn,
                weakestPart: parts.length ? parts[parts.length - 1] : null,
                strongestPart: parts.length ? parts[0] : null
            };
        }

        function assessmentLevel(percent) {
            if (percent >= 80) return { label: 'Tốt', className: 'assess-level-good' };
            if (percent >= 65) return { label: 'Khá', className: 'assess-level-ok' };
            if (percent >= 50) return { label: 'Trung bình', className: 'assess-level-mid' };
            return { label: 'Cần cải thiện', className: 'assess-level-weak' };
        }

        function assessmentFormat(value, digits) {
            return Number(value || 0).toFixed(digits === undefined ? 1 : digits).replace('.', ',').replace(/,0$/, '');
        }

        function goToAssessmentTarget(type, subject) {
            if (type === 'TSA' && ['math', 'science', 'reading'].includes(subject)) {
                switchView('course-tsa-list');
                if (typeof openTsaCourseModule === 'function') {
                    openTsaCourseModule(subject, subject === 'math' ? 'review' : 'review-methods');
                }
                return;
            }
            if (type === 'THPT') {
                switchView('exam-school-list');
                if (typeof filterTHPT === 'function' && ['math', 'physics', 'chemistry', 'biology'].includes(subject)) filterTHPT(subject);
                return;
            }
            if (type === 'HSA') { switchView('exam-hsa-list'); return; }
            switchView('exam-list');
        }

        function assessmentTargetLabel(subject) {
            if (!subject) return 'Vào phòng luyện';
            if (subject.type === 'TSA') return 'Vào Tổng ôn ' + subject.label.replace('Tư duy ', '');
            if (subject.type === 'THPT') return 'Luyện đề ' + subject.label + ' THPT';
            return 'Luyện đề HSA ' + subject.label;
        }

        function renderLearningAssessmentHTML(assessment) {
            if (!assessment || assessment.totalEntries === 0) {
                return `
                <section class="assess-panel" aria-label="Đánh giá lực học">
                    <div class="assess-head">
                        <span class="assess-head-icon"><i class="fa-solid fa-chart-line"></i></span>
                        <div>
                            <h2>Đánh giá lực học</h2>
                            <p>${assessment && assessment.pendingCount > 0
                                ? 'Bài ghép đề của em đang được chấm. Sau 15 phút, khi có điểm, phần đánh giá sẽ hiện ở đây.'
                                : 'Em làm xong một đề, phần này sẽ chỉ rõ môn nào đang mạnh, môn nào cần cải thiện và nên luyện phần nào tiếp theo.'}</p>
                        </div>
                    </div>
                    <div class="assess-empty-actions">
                        <button type="button" class="assess-action-btn" onclick="switchView('exam-school-list')"><i class="fa-solid fa-school"></i> Luyện đề THPT</button>
                        <button type="button" class="assess-action-btn assess-action-btn-tsa" onclick="switchView('exam-list')"><i class="fa-solid fa-brain"></i> Luyện đề TSA</button>
                        <button type="button" class="assess-action-btn assess-action-btn-hsa" onclick="switchView('exam-hsa-list')"><i class="fa-solid fa-chart-line"></i> Luyện đề HSA</button>
                    </div>
                </section>`;
            }

            const subjectBars = assessment.subjects.map(subject => {
                const level = assessmentLevel(subject.avgPercent);
                const trendHTML = subject.trend
                    ? (subject.trend.delta >= 3
                        ? `<span class="assess-trend assess-trend-up"><i class="fa-solid fa-arrow-trend-up"></i> Đang tiến bộ (+${assessmentFormat(subject.trend.delta)}%)</span>`
                        : subject.trend.delta <= -3
                            ? `<span class="assess-trend assess-trend-down"><i class="fa-solid fa-arrow-trend-down"></i> Đang giảm (${assessmentFormat(subject.trend.delta)}%)</span>`
                            : `<span class="assess-trend assess-trend-flat"><i class="fa-solid fa-minus"></i> Ổn định</span>`)
                    : '<span class="assess-trend assess-trend-flat">Chưa đủ đề để xem xu hướng</span>';
                return `
                <div class="assess-subject assess-type-${subject.type.toLowerCase()}">
                    <div class="assess-subject-top">
                        <div>
                            <span class="assess-subject-name">${escapeHtml(subject.label)}</span>
                            <span class="assess-subject-type">${subject.type}</span>
                        </div>
                        <span class="assess-level ${level.className}">${level.label}</span>
                    </div>
                    <div class="assess-bar" role="img" aria-label="${escapeHtml(subject.label)} đạt ${assessmentFormat(subject.avgPercent)} phần trăm">
                        <span style="width:${Math.max(2, Math.min(100, subject.avgPercent))}%"></span>
                    </div>
                    <div class="assess-subject-meta">
                        <span>Trung bình <strong>${assessmentFormat(subject.avgNative, subject.type === 'THPT' ? 2 : 1)}/${subject.nativeMax}</strong></span>
                        <span>Gần nhất <strong>${assessmentFormat(subject.latestNative, subject.type === 'THPT' ? 2 : 1)}/${subject.nativeMax}</strong></span>
                        <span>${subject.count} đề</span>
                        ${trendHTML}
                    </div>
                </div>`;
            }).join('');

            const partBars = assessment.parts.length ? `
                <div class="assess-parts">
                    <h3>Tỉ lệ đúng theo phần câu hỏi</h3>
                    <p class="assess-parts-note">Tính từ ${assessment.partBasedOn} bài có dữ liệu từng câu.</p>
                    ${assessment.parts.map(part => `
                    <div class="assess-part-row">
                        <span class="assess-part-label">${escapeHtml(part.label)}</span>
                        <span class="assess-part-bar"><span style="width:${Math.max(2, Math.min(100, part.percent))}%"></span></span>
                        <span class="assess-part-value">${part.correct}/${part.total} · ${assessmentFormat(part.percent)}%</span>
                    </div>`).join('')}
                </div>` : '';

            const weakest = assessment.weakest;
            const strongest = assessment.strongest;
            const suggestions = [];
            if (weakest) {
                const weakAdvice = weakest.avgPercent < 50
                    ? 'Em nên học lại phần Tổng ôn/kiến thức nền của môn này trước, rồi mới luyện đề tính giờ.'
                    : weakest.avgPercent < 65
                        ? 'Em nên luyện theo từng chuyên đề của môn này, làm xong xem kỹ đáp án chi tiết ở câu sai.'
                        : 'Môn này đã khá ổn, em luyện thêm đề tính giờ để giữ phong độ và nâng điểm số.';
                suggestions.push(`
                    <div class="assess-suggestion assess-suggestion-weak">
                        <span class="assess-suggestion-icon"><i class="fa-solid fa-triangle-exclamation"></i></span>
                        <div class="assess-suggestion-body">
                            <strong>Cần cải thiện nhất: ${escapeHtml(weakest.label)} (${weakest.type})</strong>
                            <p>Điểm trung bình ${assessmentFormat(weakest.avgNative, weakest.type === 'THPT' ? 2 : 1)}/${weakest.nativeMax} qua ${weakest.count} đề. ${weakAdvice}</p>
                            <button type="button" class="assess-action-btn" onclick="goToAssessmentTarget('${weakest.type}', '${weakest.subject}')">${escapeHtml(assessmentTargetLabel(weakest))} <i class="fa-solid fa-arrow-right"></i></button>
                        </div>
                    </div>`);
            }
            if (assessment.weakestPart && assessment.parts.length > 1) {
                const part = assessment.weakestPart;
                suggestions.push(`
                    <div class="assess-suggestion assess-suggestion-part">
                        <span class="assess-suggestion-icon"><i class="fa-solid fa-bullseye"></i></span>
                        <div class="assess-suggestion-body">
                            <strong>Phần câu hỏi yếu nhất: ${escapeHtml(part.label)} (${assessmentFormat(part.percent)}% đúng)</strong>
                            <p>${escapeHtml(ASSESSMENT_PART_TIPS[part.part] || 'Luyện thêm dạng câu này và xem kỹ đáp án chi tiết sau mỗi đề.')}</p>
                        </div>
                    </div>`);
            }
            if (strongest && assessment.subjects.length > 1) {
                suggestions.push(`
                    <div class="assess-suggestion assess-suggestion-strong">
                        <span class="assess-suggestion-icon"><i class="fa-solid fa-trophy"></i></span>
                        <div class="assess-suggestion-body">
                            <strong>Điểm mạnh: ${escapeHtml(strongest.label)} (${strongest.type})</strong>
                            <p>Trung bình ${assessmentFormat(strongest.avgNative, strongest.type === 'THPT' ? 2 : 1)}/${strongest.nativeMax} qua ${strongest.count} đề. Em giữ nhịp luyện môn này, dành thêm thời gian cho môn yếu hơn ở trên.</p>
                        </div>
                    </div>`);
            }

            const basisNote = assessment.totalEntries < 3
                ? `Đánh giá sơ bộ dựa trên ${assessment.totalEntries} bài đã chấm. Em làm thêm đề, nhất là mỗi môn vài đề, để đánh giá chính xác hơn.`
                : `Dựa trên ${assessment.totalEntries} bài đã chấm${assessment.pendingCount > 0 ? ' (bài đang chờ chấm chưa tính vào)' : ''}.`;

            return `
            <section class="assess-panel" aria-label="Đánh giá lực học">
                <div class="assess-head">
                    <span class="assess-head-icon"><i class="fa-solid fa-chart-line"></i></span>
                    <div>
                        <h2>Đánh giá lực học</h2>
                        <p>${basisNote}</p>
                    </div>
                </div>
                <div class="assess-subjects">${subjectBars}</div>
                ${partBars}
                <div class="assess-suggestions">${suggestions.join('')}</div>
            </section>`;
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
                ${renderLearningAssessmentHTML(buildLearningAssessment(entries, currentUser))}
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

