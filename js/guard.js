    // Chặn mở công cụ xem code bằng phím tắt / chuột phải (lớp bảo vệ cơ bản)
    (function () {
        function warn() {
            if (typeof showToast === 'function') showToast('Nội dung VLCM được bảo vệ bản quyền nhé!', 'error');
        }
        document.addEventListener('contextmenu', function (e) {
            if (e.target.closest('input, textarea, select')) return;
            e.preventDefault();
            warn();
        });
        document.addEventListener('keydown', function (e) {
            const key = (e.key || '').toLowerCase();
            const blocked = e.key === 'F12'
                || (e.ctrlKey && e.shiftKey && ['i', 'j', 'c', 'k'].includes(key))
                || (e.ctrlKey && ['u', 's'].includes(key))
                || (e.metaKey && e.altKey && ['i', 'j', 'c'].includes(key));
            if (blocked) { e.preventDefault(); e.stopPropagation(); warn(); }
        }, true);
        try {
            console.log('%cVLCM — Science and Technology', 'color:#1e3a8a;font-size:22px;font-weight:900');
            console.log('%cNội dung và mã nguồn thuộc bản quyền VLCM. Vui lòng không sao chép.', 'color:#c51624;font-size:14px;font-weight:700');
        } catch (e) {}
    })();
