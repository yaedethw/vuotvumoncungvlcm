// --- CẤU TRÚC LƯU NHIỀU ĐỀ THI (ĐÃ SỬA LỖI & ĐỒNG BỘ) ---
const examsMeta = [
    // =========================================================================
    // 2. THƯ VIỆN ĐỀ THI TSA (ĐẠI HỌC BÁCH KHOA HÀ NỘI)
    // =========================================================================
    // --- Tư duy Toán học ---
    {
        id: "tsa_toan_01",
        type: "TSA",
        category: "math",
        title: "Đề live số 03 - Luyện đề TSA26A (Môn Toán)",
        questionsCount: 40,
        time: 60,
        img: "https://i.postimg.cc/FFbmqQ9X/A-nh-chu-p-ma-n-hi-nh-2026-10-14-004011.png",
        isVip: true,
    },
    {
        id: "tsa_toan_02",
        type: "TSA",
        category: "math",
        title: "BTVN - Luyện đề TSA26A (Môn Toán)",
        questionsCount: 40,
        time: 60,
        img: "https://i.postimg.cc/FFbmqQ9X/A-nh-chu-p-ma-n-hi-nh-2026-10-14-004011.png",
        isVip: true,
    },

    // --- Tư duy Đọc hiểu ---
    // (Chưa có đề)

    // --- Tư duy Khoa học ---
    {
        id: "tsa_khoahoc_01",
        type: "TSA",
        category: "science",
        title: "Đề thi Đánh giá Tư duy - TSA26A (Tư duy Khoa học)",
        questionsCount: 40,
        time: 60,
        img: "https://i.postimg.cc/FFbmqQ9X/A-nh-chu-p-ma-n-hi-nh-2026-10-14-004011.png",
        isVip: true,
    },

    // --- Đề Tổng hợp TSA ---
    {
        id: "tsa_01",
        type: "TSA",
        category: "comprehensive",
        title: "NTT DETHW - VIP",
        questionsCount: 3,
        time: 150,
        img: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=800",
        isVip: true,
    },
    {
        id: "tsa_02",
        type: "TSA",
        category: "comprehensive",
        title: "Đề thi thử HUST 2026 - Lần 1",
        questionsCount: 1,
        time: 60,
        img: "https://i.postimg.cc/tg7k50hw/ID.png",
        isVip: false,
    },

    // =========================================================================
    // 3. THƯ VIỆN ĐỀ THI HSA (ĐHQG HÀ NỘI)
    // =========================================================================
    // --- Tư duy Định lượng (Toán) ---
    {
        id: "hsa_toan_01",
        type: "HSA",
        category: "math",
        title: "Đề ĐGNL HSA Số 01 - Định lượng (VLCM)",
        questionsCount: 50,
        time: 75,
        img: "https://i.postimg.cc/FFbmqQ9X/A-nh-chu-p-ma-n-hi-nh-2026-10-14-004011.png",
        isVip: true,
    },

    // --- Tư duy Định tính (Ngữ văn) ---
    // (Đã xóa toàn bộ đề cũ, chờ thay mới)

    // --- Khoa học & Tiếng Anh ---
    // (Đã xóa toàn bộ đề cũ, chờ thay mới)

    // --- Đề Tổng hợp HSA ---
    // (Chưa có đề)

    // =========================================================================
    // 4. ĐỀ THI THỬ THPT & SỞ GIÁO DỤC
    // =========================================================================
    // (Đã xóa toàn bộ đề cũ, chờ thay mới)
];

// --- DỮ LIỆU CÂU HỎI CHI TIẾT TỪNG ĐỀ ---
