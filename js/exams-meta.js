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
        title: "VLCMA001",
        questionsCount: 40,
        time: 60,
        img: "https://i.postimg.cc/FFbmqQ9X/A-nh-chu-p-ma-n-hi-nh-2026-10-14-004011.png",
        isVip: true,
    },
    {
        id: "tsa_toan_02",
        type: "TSA",
        category: "math",
        title: "VLCMA002",
        questionsCount: 40,
        time: 60,
        img: "https://i.postimg.cc/FFbmqQ9X/A-nh-chu-p-ma-n-hi-nh-2026-10-14-004011.png",
        isVip: true,
    },

    {
        id: "tsa_vlcmbt001",
        type: "TSA",
        category: "math",
        title: "VLCMA003",
        questionsCount: 40,
        time: 60,
        img: "https://i.postimg.cc/FFbmqQ9X/A-nh-chu-p-ma-n-hi-nh-2026-10-14-004011.png",
        isVip: true,
    },

    // --- Tư duy Đọc hiểu ---
    {
        id: "tsa_dochieu_01",
        type: "TSA",
        category: "reading",
        title: "Luyện đề TSA26AB - Tư duy Đọc hiểu số 1 (Live TSA08)",
        questionsCount: 20,
        time: 30,
        img: "https://i.postimg.cc/FFbmqQ9X/A-nh-chu-p-ma-n-hi-nh-2026-10-14-004011.png",
        isVip: true,
    },
    {
        id: "tsa_dochieu_02",
        type: "TSA",
        category: "reading",
        title: "Luyện đề TSA26AB - Tư duy Đọc hiểu số 2 (Live TSA08)",
        questionsCount: 20,
        time: 30,
        img: "https://i.postimg.cc/FFbmqQ9X/A-nh-chu-p-ma-n-hi-nh-2026-10-14-004011.png",
        isVip: true,
    },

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
    // (Đã xóa 2 đề cũ ngày 12/12/2026)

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
    {
        id: "hsa_dinhluong_02",
        type: "HSA",
        category: "math",
        title: "Đề live HSA26A - Tư duy Định lượng",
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
    // --- Toán THPT (đề trường / sở) ---
    {
        id: "thpt_nk_011",
        type: "THPT",
        subject: "math",
        category: "math",
        title: "KSCL định kỳ Toán 12 - Nguyễn Khuyến TP.HCM (Mã 011)",
        questionsCount: 22,
        time: 90,
        img: "https://i.postimg.cc/FFbmqQ9X/A-nh-chu-p-ma-n-hi-nh-2026-10-14-004011.png",
        isVip: false,
    },
    {
        id: "thpt_thanhhoa_01",
        type: "THPT",
        subject: "math",
        category: "math",
        title: "Khảo sát Toán 12 lần 2 - Sở GD&ĐT Thanh Hóa 2025-2026 (Mã đề 1102)",
        questionsCount: 22,
        time: 90,
        img: "https://i.postimg.cc/FFbmqQ9X/A-nh-chu-p-ma-n-hi-nh-2026-10-14-004011.png",
        isVip: false,
    },
    {
        id: "thpt_lhp_01",
        type: "THPT",
        subject: "math",
        category: "math",
        title: "Thi thử TN THPT 2026 Toán - Chuyên Lê Hồng Phong TP.HCM (Mã đề 0101)",
        questionsCount: 22,
        time: 90,
        img: "https://i.postimg.cc/FFbmqQ9X/A-nh-chu-p-ma-n-hi-nh-2026-10-14-004011.png",
        isVip: false,
    },
    {
        id: "thpt_nq_1201",
        type: "THPT",
        subject: "math",
        category: "math",
        title: "Thi thử TN THPT 2026 Toán - Ngô Quyền TP.HCM (Mã 1201)",
        questionsCount: 22,
        time: 90,
        img: "https://i.postimg.cc/FFbmqQ9X/A-nh-chu-p-ma-n-hi-nh-2026-10-14-004011.png",
        isVip: false,
    },
    {
        id: "thpt_hn_01",
        type: "THPT",
        subject: "math",
        category: "math",
        title: "Khảo sát chất lượng Toán 12 - Sở GD&ĐT Hà Nội 2025-2026 (Mã đề 1307)",
        questionsCount: 22,
        time: 90,
        img: "https://i.postimg.cc/FFbmqQ9X/A-nh-chu-p-ma-n-hi-nh-2026-10-14-004011.png",
        isVip: false,
    },
    {
        id: "thpt_bn_01",
        type: "THPT",
        subject: "chemistry",
        category: "chemistry",
        title: "Thi thử TN THPT Hóa học - Cụm Bắc Ninh lần 1",
        questionsCount: 28,
        time: 50,
        img: "https://i.postimg.cc/FFbmqQ9X/A-nh-chu-p-ma-n-hi-nh-2026-10-14-004011.png",
        isVip: false,
    },
    {
        id: "thpt_hy_01",
        type: "THPT",
        subject: "chemistry",
        category: "chemistry",
        title: "Thi thử TN THPT Hóa học - Hưng Nhân, Hưng Yên lần 1",
        questionsCount: 28,
        time: 50,
        img: "https://i.postimg.cc/FFbmqQ9X/A-nh-chu-p-ma-n-hi-nh-2026-10-14-004011.png",
        isVip: false,
    },
    {
        id: "thpt_cva_01",
        type: "THPT",
        subject: "chemistry",
        category: "chemistry",
        title: "Thi thử TN THPT Hóa học - Chuyên Chu Văn An, Lạng Sơn lần 1",
        questionsCount: 28,
        time: 50,
        img: "https://i.postimg.cc/FFbmqQ9X/A-nh-chu-p-ma-n-hi-nh-2026-10-14-004011.png",
        isVip: false,
    },
    {
        id: "thpt_lthn_01",
        type: "THPT",
        subject: "chemistry",
        category: "chemistry",
        title: "Thi thử TN THPT Hóa học - Liên trường Hà Nội lần 1",
        questionsCount: 28,
        time: 50,
        img: "https://i.postimg.cc/FFbmqQ9X/A-nh-chu-p-ma-n-hi-nh-2026-10-14-004011.png",
        isVip: false,
    },
    {
        id: "thpt_ltna_01",
        type: "THPT",
        subject: "chemistry",
        category: "chemistry",
        title: "Thi thử TN THPT Hóa học - Liên trường Nghệ An đợt 1",
        questionsCount: 28,
        time: 50,
        img: "https://i.postimg.cc/FFbmqQ9X/A-nh-chu-p-ma-n-hi-nh-2026-10-14-004011.png",
        isVip: false,
    },
    // --- Vật lí THPT (đề trường / sở) ---
    {
        id: "thpt_tq_01",
        type: "THPT",
        subject: "physics",
        category: "physics",
        title: "Thi thử TN THPT 2026 Vật lí lần 1 - Chuyên Tuyên Quang (Mã đề 102)",
        questionsCount: 28,
        time: 50,
        img: "https://i.postimg.cc/FFbmqQ9X/A-nh-chu-p-ma-n-hi-nh-2026-10-14-004011.png",
        isVip: false,
    },
    {
        id: "thpt_pbc_01",
        type: "THPT",
        subject: "physics",
        category: "physics",
        title: "Khảo sát, đánh giá chất lượng Vật lí 2025-2026 - Chuyên Phan Bội Châu, Nghệ An (Mã đề 0201)",
        questionsCount: 28,
        time: 50,
        img: "https://i.postimg.cc/FFbmqQ9X/A-nh-chu-p-ma-n-hi-nh-2026-10-14-004011.png",
        isVip: false,
    },
    {
        id: "thpt_pt_01",
        type: "THPT",
        subject: "physics",
        category: "physics",
        title: "KSCL học sinh lớp 12 THPT đợt 1 - Sở Phú Thọ (Vật lí)",
        questionsCount: 28,
        time: 50,
        img: "https://i.postimg.cc/FFbmqQ9X/A-nh-chu-p-ma-n-hi-nh-2026-10-14-004011.png",
        isVip: false,
    },
    {
        id: "thpt_nb_01",
        type: "THPT",
        subject: "physics",
        category: "physics",
        title: "Khảo sát, đánh giá chất lượng Vật lí lần 1 - Sở Ninh Bình",
        questionsCount: 28,
        time: 50,
        img: "https://i.postimg.cc/FFbmqQ9X/A-nh-chu-p-ma-n-hi-nh-2026-10-14-004011.png",
        isVip: false,
    },
    {
        id: "thpt_cp_01",
        type: "THPT",
        subject: "physics",
        category: "physics",
        title: "Thi thử tốt nghiệp lần 1 Vật lí - THPT Cẩm Phả, Sở Quảng Ninh (Mã 102)",
        questionsCount: 28,
        time: 50,
        img: "https://i.postimg.cc/FFbmqQ9X/A-nh-chu-p-ma-n-hi-nh-2026-10-14-004011.png",
        isVip: false,
    },
    // --- Sinh học THPT (đề trường / sở) ---
    {
        id: "thpt_hl_0401",
        type: "THPT",
        subject: "biology",
        category: "biology",
        title: "Khảo sát khối 12 lần 1 Sinh học - Chuyên Hạ Long 2025-2026 (Mã 0401)",
        questionsCount: 28,
        time: 50,
        img: "https://i.postimg.cc/FFbmqQ9X/A-nh-chu-p-ma-n-hi-nh-2026-10-14-004011.png",
        isVip: false,
    },
    {
        id: "thpt_hn_sinh_2205",
        type: "THPT",
        subject: "biology",
        category: "biology",
        title: "Khảo sát chất lượng Sinh học lớp 12 - Sở GD&ĐT Hà Nội 2025-2026 (Mã 2205)",
        questionsCount: 28,
        time: 50,
        img: "https://i.postimg.cc/FFbmqQ9X/A-nh-chu-p-ma-n-hi-nh-2026-10-14-004011.png",
        isVip: false,
    },
    {
        id: "thpt_tq_sinh_0414",
        type: "THPT",
        subject: "biology",
        category: "biology",
        title: "Thi thử TN THPT 2026 Sinh học lần 2 - Sở Tuyên Quang (Mã 0414)",
        questionsCount: 28,
        time: 50,
        img: "https://i.postimg.cc/FFbmqQ9X/A-nh-chu-p-ma-n-hi-nh-2026-10-14-004011.png",
        isVip: false,
    },

    {
        id: "thpt_hp_sinh_101",
        type: "THPT",
        subject: "biology",
        category: "biology",
        title: "Khảo sát kỳ thi tốt nghiệp THPT Sinh học - Sở GD&ĐT Hải Phòng 2025-2026 (Mã 101)",
        questionsCount: 28,
        time: 50,
        img: "https://i.postimg.cc/FFbmqQ9X/A-nh-chu-p-ma-n-hi-nh-2026-10-14-004011.png",
        isVip: false,
    },
    {
        id: "thpt_pt_sinh_0428",
        type: "THPT",
        subject: "biology",
        category: "biology",
        title: "KSCL học sinh lớp 12 THPT đợt 2 Sinh học - Sở Phú Thọ 2025-2026 (Mã 0428)",
        questionsCount: 28,
        time: 50,
        img: "https://i.postimg.cc/FFbmqQ9X/A-nh-chu-p-ma-n-hi-nh-2026-10-14-004011.png",
        isVip: false,
    },
];

// --- DỮ LIỆU CÂU HỎI CHI TIẾT TỪNG ĐỀ ---
