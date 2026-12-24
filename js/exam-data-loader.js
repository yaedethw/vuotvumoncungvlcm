// ============================================================
// TẢI CÂU HỎI THEO NHU CẦU (lazy-load)
// Trước đây trang đăng nhập nạp luôn data/exams-questions.js (~1,9 MB)
// dù khách chưa xem đề nào. Nay câu hỏi tách theo từng đề trong
// data/questions/<mã-đề>.js (trung bình ~36 KB/đề) và chỉ tải khi cần:
// mở đề mẫu, vào thi, ghép đề, phòng thực chiến, lịch sử, sổ câu sai.
// Sau khi đăng nhập, web tải nền toàn bộ lúc rảnh để các màn sau mở ngay.
// ============================================================
window.allExamsData = window.allExamsData || {};

(function () {
    'use strict';
    var VERSION = '377';
    var pending = {}; // examId -> Promise

    function isLoaded(examId) {
        return Array.isArray(window.allExamsData[examId]);
    }
    function knownExamIds() {
        return (typeof examsMeta !== 'undefined' && Array.isArray(examsMeta))
            ? examsMeta.map(function (e) { return e.id; })
            : [];
    }

    // Tải câu hỏi của một đề. Đề ghép (combo_/tsa combo) do code ghép đề
    // tự dựng trong bộ nhớ nên không có file riêng — coi như đã sẵn sàng.
    window.ensureExamQuestions = function (examId) {
        if (!examId || isLoaded(examId)) return Promise.resolve(window.allExamsData[examId] || []);
        if (!knownExamIds().includes(examId)) return Promise.resolve([]);
        if (pending[examId]) return pending[examId];
        pending[examId] = new Promise(function (resolve) {
            var script = document.createElement('script');
            script.src = 'data/questions/' + encodeURIComponent(examId) + '.js?v=' + VERSION;
            script.onload = function () { resolve(window.allExamsData[examId] || []); };
            script.onerror = function () {
                delete pending[examId];
                console.error('Không tải được câu hỏi của đề', examId);
                resolve([]);
            };
            document.head.appendChild(script);
        });
        return pending[examId];
    };

    // Tải câu hỏi của nhiều đề (mặc định: tất cả) song song.
    window.ensureAllExamQuestions = function (examIds) {
        var ids = Array.isArray(examIds) && examIds.length ? examIds : knownExamIds();
        return Promise.all(ids.map(function (id) { return window.ensureExamQuestions(id); }));
    };

    window.examQuestionsLoadedCount = function () {
        return knownExamIds().filter(isLoaded).length;
    };

    // Tải nền lúc trình duyệt rảnh (gọi sau khi đăng nhập thành công).
    window.preloadExamQuestionsWhenIdle = function () {
        // Không tải nền đề tổng hợp VLCMTH (~180 KB/đề, câu trùng 3 đề gốc):
        // chỉ tải khi học sinh mở đúng đề đó.
        var ids = knownExamIds().filter(function (id) { return id.indexOf('vlcmth') !== 0; });
        var run = function () { window.ensureAllExamQuestions(ids); };
        if ('requestIdleCallback' in window) requestIdleCallback(run, { timeout: 4000 });
        else setTimeout(run, 1500);
    };
})();
