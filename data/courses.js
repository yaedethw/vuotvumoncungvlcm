const coursesMeta = [];

// --- CẤU TRÚC KHÓA HỌC TSA ---
// Mỗi bài học trong lessons gồm 3 phần: lecture (Bài giảng),
// handwritten (Bản viết tay), homework (Bài tập về nhà). Ví dụ:
// lessons: [{
//     title: "Bài 1: Hàm số", subtitle: "Nhận dạng đồ thị",
//     lecture: { url: "https://www.youtube.com/watch?v=...", text: "Ghi chú bài giảng" },
//     handwritten: { image: "ban-viet-tay-bai-1.jpg", text: "Tóm tắt công thức" },
//     homework: { text: "Làm bài 1 đến bài 10", url: "https://..." },
// }],
// Trang Khóa học TSA có 3 thẻ lớn. Riêng Tư duy Toán học hiển thị 3 mục dạng
// danh sách (layout: "list"); Tư duy Khoa học và Tư duy Đọc hiểu hiển thị 2 thẻ
// (layout: "cards").
const tsaCourseSections = [
    {
        id: "math",
        title: "Tư duy Toán học",
        subtitle: "Lộ trình học và luyện đề phần Tư duy Toán học trong kỳ thi TSA.",
        layout: "list",
        modules: [
            {
                id: "foundation",
                title: "Nền tảng",
                subtitle: "Củng cố kiến thức và kĩ năng cốt lõi trước khi bước vào luyện đề.",
                icon: "fa-layer-group",
                lessons: [
                    {
                        title: "Ứng dụng đạo hàm để khảo sát và vẽ đồ thị của hàm số",
                        lecture: { url: "", text: "" },
                        handwritten: { url: "", text: "" },
                        homework: { url: "", text: "" },
                    },
                    {
                        title: "Tọa độ của vectơ trong không gian",
                        lecture: { url: "", text: "" },
                        handwritten: { url: "", text: "" },
                        homework: { url: "", text: "" },
                    },
                    {
                        title: "Các số đặc trưng đo mức độ phân tán cho mẫu số liệu ghép nhóm",
                        lecture: { url: "", text: "" },
                        handwritten: { url: "", text: "" },
                        homework: { url: "", text: "" },
                    },
                    {
                        title: "Kiểm tra",
                        lecture: { url: "", text: "" },
                        handwritten: { url: "", text: "" },
                        homework: { url: "", text: "" },
                    },
                    {
                        title: "Nguyên hàm - Tích phân",
                        lecture: { url: "", text: "" },
                        handwritten: { url: "", text: "" },
                        homework: { url: "", text: "" },
                    },
                    {
                        title: "Phương trình mặt phẳng, đường thẳng, mặt cầu trong không gian",
                        lecture: { url: "", text: "" },
                        handwritten: { url: "", text: "" },
                        homework: { url: "", text: "" },
                    },
                    {
                        title: "Một số yếu tố xác suất",
                        lecture: { url: "", text: "" },
                        handwritten: { url: "", text: "" },
                        homework: { url: "", text: "" },
                    },
                    {
                        title: "Kiểm tra",
                        lecture: { url: "", text: "" },
                        handwritten: { url: "", text: "" },
                        homework: { url: "", text: "" },
                    },
                ],
            },
            {
                id: "review",
                title: "Tổng ôn",
                subtitle: "Hệ thống lại các dạng bài trọng tâm của Tư duy Toán học.",
                icon: "fa-book-open",
                lessons: [
                    {
                        title: "Số học",
                        lecture: { url: "https://youtu.be/UXk20NCSe1o", text: "" },
                        handwritten: { url: "bvt-bai-01-so-hoc.pdf", text: "" },
                        homework: { url: "", text: "" },
                    },
                    {
                        title: "Hình học phẳng",
                        lecture: { url: "", text: "" },
                        handwritten: { url: "", text: "" },
                        homework: { url: "", text: "" },
                    },
                    {
                        title: "Hàm số và đồ thị",
                        lecture: { url: "", text: "" },
                        handwritten: { url: "", text: "" },
                        homework: { url: "", text: "" },
                    },
                    {
                        title: "Hình học không gian",
                        lecture: { url: "", text: "" },
                        handwritten: { url: "", text: "" },
                        homework: { url: "", text: "" },
                    },
                    {
                        title: "Một số yếu tố thống kê",
                        lecture: { url: "", text: "" },
                        handwritten: { url: "", text: "" },
                        homework: { url: "", text: "" },
                    },
                    {
                        title: "Nguyên hàm - Tích phân",
                        lecture: { url: "", text: "" },
                        handwritten: { url: "", text: "" },
                        homework: { url: "", text: "" },
                    },
                    {
                        title: "Phương trình - Bất phương trình - Hệ bất phương trình",
                        lecture: { url: "", text: "" },
                        handwritten: { url: "", text: "" },
                        homework: { url: "", text: "" },
                    },
                    {
                        title: "Đại số tổ hợp",
                        lecture: { url: "", text: "" },
                        handwritten: { url: "", text: "" },
                        homework: { url: "", text: "" },
                    },
                    {
                        title: "Lượng giác",
                        lecture: { url: "", text: "" },
                        handwritten: { url: "", text: "" },
                        homework: { url: "", text: "" },
                    },
                    {
                        title: "Dãy số - Cấp số cộng - Cấp số nhân - Đạo hàm - Giới hạn",
                        lecture: { url: "", text: "" },
                        handwritten: { url: "", text: "" },
                        homework: { url: "", text: "" },
                    },
                    {
                        title: "Lũy thừa, mũ và logarit",
                        lecture: { url: "", text: "" },
                        handwritten: { url: "", text: "" },
                        homework: { url: "", text: "" },
                    },
                    {
                        title: "Một số yếu tố xác suất",
                        lecture: { url: "", text: "" },
                        handwritten: { url: "", text: "" },
                        homework: { url: "", text: "" },
                    },
                    {
                        title: "Phương pháp tọa độ trong không gian",
                        lecture: { url: "", text: "" },
                        handwritten: { url: "", text: "" },
                        homework: { url: "", text: "" },
                    },
                ],
            },
            {
                id: "practice",
                title: "Luyện đề",
                subtitle: "Làm các đề Tư duy Toán học theo cấu trúc TSA.",
                icon: "fa-file-pen",
            },
        ],
    },
    {
        id: "science",
        title: "Tư duy Khoa học",
        subtitle: "Lộ trình học và luyện đề phần Tư duy Khoa học trong kỳ thi TSA.",
        layout: "cards",
        modules: [
            {
                id: "review-methods",
                title: "Tổng ôn & phương pháp kĩ năng",
                subtitle: "Hệ thống kiến thức và rèn cách xử lí các dạng câu hỏi Khoa học.",
                icon: "fa-flask",
                lessons: [],
            },
            {
                id: "practice",
                title: "Luyện đề",
                subtitle: "Làm các đề Tư duy Khoa học theo cấu trúc TSA.",
                icon: "fa-file-pen",
            },
        ],
    },
    {
        id: "reading",
        title: "Tư duy Đọc hiểu",
        subtitle: "Lộ trình học và luyện đề phần Tư duy Đọc hiểu trong kỳ thi TSA.",
        layout: "cards",
        modules: [
            {
                id: "review-methods",
                title: "Tổng ôn & phương pháp kĩ năng",
                subtitle: "Rèn cách đọc, tìm ý chính và xử lí các dạng câu hỏi đọc hiểu.",
                icon: "fa-magnifying-glass",
                lessons: [],
            },
            {
                id: "practice",
                title: "Luyện đề",
                subtitle: "Làm các đề Tư duy Đọc hiểu theo cấu trúc TSA.",
                icon: "fa-file-pen",
            },
        ],
    },
];

// --- THƯ VIỆN TÀI LIỆU PDF (TÀI LIỆU HỌC TẬP) ---
// Các file PDF này nằm cùng thư mục với index.html. Muốn thêm tài liệu,
// copy file PDF vào cùng thư mục rồi thêm một dòng vào mảng dưới đây,
// hoặc thêm trực tiếp trên web bằng form "Thêm tài liệu PDF".
