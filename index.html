<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="theme-color" content="#1e3a8a">
    <meta name="mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-status-bar-style" content="default">
    <meta name="apple-mobile-web-app-title" content="VLCM">
    <link rel="manifest" href="manifest.json">
    <link rel="apple-touch-icon" href="icon-192.png">
    <title>Hệ thống Học tập - YAECUTE</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800;900&family=Inter:wght@400;500;600;700;800;900&family=Lexend:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    
    <!-- Thư viện Socket.io Client CDN (An toàn khi chạy trên GitHub Pages) -->
    <script src="https://cdn.socket.io/4.7.2/socket.io.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js"></script>

    <!-- Thư viện MathJax -->
    <script>
        MathJax = {
            tex: { inlineMath: [['$', '$'], ['\\(', '\\)']] }
        };
    </script>
    <script id="MathJax-script" async src="https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-chtml.js"></script>

    <link rel="stylesheet" href="css/vlcm.css">
</head>
<body class="theme-luxury h-screen flex flex-col overflow-hidden relative">

    <!-- ================= 0. MÀN HÌNH INTRO VLCM ================= -->
    <div id="vlcm-intro" onclick="skipIntro()" title="Nhấn để bỏ qua">
        <div class="vlcm-stage">
            <!-- Các vệt cong chuyển động xoay quanh logo -->
            <svg class="vlcm-swoosh-svg" viewBox="0 0 160 160">
                <circle class="vlcm-arc-1" cx="80" cy="80" r="64" />
                <circle class="vlcm-arc-2" cx="80" cy="80" r="56" />
            </svg>

            <!-- Logo VLCM sắc nét (SVG dựng lại chuẩn từ vlcm.png, không bị viền nền trắng) -->
            <div class="vlcm-logo-wrap">
                <svg viewBox="0 0 200 200" class="w-full h-full drop-shadow-[0_4px_10px_rgba(29,78,216,0.18)]">
                    <defs>
                        <linearGradient id="vlcmHexRim" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stop-color="#38bdf8" />
                            <stop offset="50%" stop-color="#60a5fa" />
                            <stop offset="100%" stop-color="#2563eb" />
                        </linearGradient>
                        <radialGradient id="vlcmHexGlow" cx="50%" cy="50%" r="55%">
                            <stop offset="0%" stop-color="#ffffff" />
                            <stop offset="55%" stop-color="#bae6fd" />
                            <stop offset="100%" stop-color="#38bdf8" />
                        </radialGradient>
                        <radialGradient id="vlcmNodeGrad" cx="35%" cy="30%" r="65%">
                            <stop offset="0%" stop-color="#60a5fa" />
                            <stop offset="55%" stop-color="#1d4ed8" />
                            <stop offset="100%" stop-color="#1e3a8a" />
                        </radialGradient>
                    </defs>

                    <!-- 3 khối lục giác phát sáng xanh da trời -->
                    <polygon points="108,46 97,65 75,65 64,46 75,27 97,27" fill="url(#vlcmHexGlow)" stroke="url(#vlcmHexRim)" stroke-width="3" stroke-linejoin="round" />
                    <polygon points="174,102 160,126.2 132,126.2 118,102 132,77.8 160,77.8" fill="url(#vlcmHexGlow)" stroke="url(#vlcmHexRim)" stroke-width="3.5" stroke-linejoin="round" />
                    <polygon points="104,134 86,165.2 50,165.2 32,134 50,102.8 86,102.8" fill="url(#vlcmHexGlow)" stroke="url(#vlcmHexRim)" stroke-width="4" stroke-linejoin="round" />

                    <!-- 3 cạnh tam giác nối các nút -->
                    <line x1="86" y1="46" x2="146" y2="102" stroke="#1e40af" stroke-width="8" stroke-linecap="round" />
                    <line x1="146" y1="102" x2="68" y2="134" stroke="#1e40af" stroke-width="8.5" stroke-linecap="round" />
                    <line x1="68" y1="134" x2="86" y2="46" stroke="#1e40af" stroke-width="8" stroke-linecap="round" />

                    <!-- 3 nút tròn xanh đậm -->
                    <circle cx="86" cy="46" r="9" fill="url(#vlcmNodeGrad)" stroke="#1e3a8a" stroke-width="2" />
                    <circle cx="146" cy="102" r="12" fill="url(#vlcmNodeGrad)" stroke="#1e3a8a" stroke-width="2.2" />
                    <circle cx="68" cy="134" r="16" fill="url(#vlcmNodeGrad)" stroke="#1e3a8a" stroke-width="2.5" />
                </svg>
            </div>
        </div>

        <div class="vlcm-brand-text">VLCM - SCIENCE AND TECHNOLOGY</div>
    </div>

    <!-- ================= 0.5 HIỆU ỨNG LOGO GHÉP MẢNH KHI BẤM BẮT ĐẦU THI ================= -->
    <div id="logo-bounce-overlay">
        <div class="assemble-card">
            <svg class="assemble-logo" viewBox="0 0 200 232" aria-label="VLCM Logo">
                <defs>
                    <linearGradient id="asmHexRim" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stop-color="#38bdf8" />
                        <stop offset="50%" stop-color="#60a5fa" />
                        <stop offset="100%" stop-color="#2563eb" />
                    </linearGradient>
                    <radialGradient id="asmHexGlow" cx="50%" cy="50%" r="55%">
                        <stop offset="0%" stop-color="#ffffff" />
                        <stop offset="55%" stop-color="#bae6fd" />
                        <stop offset="100%" stop-color="#38bdf8" />
                    </radialGradient>
                    <radialGradient id="asmNodeGrad" cx="35%" cy="30%" r="65%">
                        <stop offset="0%" stop-color="#60a5fa" />
                        <stop offset="55%" stop-color="#1d4ed8" />
                        <stop offset="100%" stop-color="#1e3a8a" />
                    </radialGradient>
                </defs>

                <!-- 3 khối lục giác bay vào từ 3 hướng -->
                <polygon class="asm-piece" style="--fx:-70px; --fy:-60px; --fr:-40deg; --d:0.00s" points="108,46 97,65 75,65 64,46 75,27 97,27" fill="url(#asmHexGlow)" stroke="url(#asmHexRim)" stroke-width="3" stroke-linejoin="round" />
                <polygon class="asm-piece" style="--fx:80px; --fy:-20px; --fr:35deg; --d:0.12s" points="174,102 160,126.2 132,126.2 118,102 132,77.8 160,77.8" fill="url(#asmHexGlow)" stroke="url(#asmHexRim)" stroke-width="3.5" stroke-linejoin="round" />
                <polygon class="asm-piece" style="--fx:-60px; --fy:70px; --fr:25deg; --d:0.23s" points="104,134 86,165.2 50,165.2 32,134 50,102.8 86,102.8" fill="url(#asmHexGlow)" stroke="url(#asmHexRim)" stroke-width="4" stroke-linejoin="round" />

                <!-- 3 cạnh tam giác vẽ dần nối các nút -->
                <line class="asm-line" style="--d:0.36s" x1="86" y1="46" x2="146" y2="102" stroke="#1e40af" stroke-width="8" stroke-linecap="round" pathLength="100" stroke-dasharray="100" />
                <line class="asm-line" style="--d:0.46s" x1="146" y1="102" x2="68" y2="134" stroke="#1e40af" stroke-width="8.5" stroke-linecap="round" pathLength="100" stroke-dasharray="100" />
                <line class="asm-line" style="--d:0.56s" x1="68" y1="134" x2="86" y2="46" stroke="#1e40af" stroke-width="8" stroke-linecap="round" pathLength="100" stroke-dasharray="100" />

                <!-- 3 nút tròn xanh đậm -->
                <circle class="asm-node" style="--d:0.63s" cx="86" cy="46" r="9" fill="url(#asmNodeGrad)" stroke="#1e3a8a" stroke-width="2" />
                <circle class="asm-node" style="--d:0.74s" cx="146" cy="102" r="12" fill="url(#asmNodeGrad)" stroke="#1e3a8a" stroke-width="2.2" />
                <circle class="asm-node" style="--d:0.86s" cx="68" cy="134" r="16" fill="url(#asmNodeGrad)" stroke="#1e3a8a" stroke-width="2.5" />

                <!-- 4 chữ V L C M bay vào từ 4 hướng rồi ghép thành chữ VLCM -->
                <text class="asm-piece" style="--fx:-55px; --fy:-55px; --fr:-20deg; --d:0.99s" x="55" y="200" text-anchor="middle" font-size="32" font-weight="800" fill="#1e3a8a">V</text>
                <text class="asm-piece" style="--fx:-60px; --fy:55px; --fr:15deg; --d:1.11s" x="85" y="200" text-anchor="middle" font-size="32" font-weight="800" fill="#1e3a8a">L</text>
                <text class="asm-piece" style="--fx:60px; --fy:55px; --fr:-15deg; --d:1.22s" x="115" y="200" text-anchor="middle" font-size="32" font-weight="800" fill="#1e3a8a">C</text>
                <text class="asm-piece" style="--fx:55px; --fy:-55px; --fr:20deg; --d:1.34s" x="145" y="200" text-anchor="middle" font-size="32" font-weight="800" fill="#1e3a8a">M</text>

                <!-- Dòng chữ phụ hiện cuối -->
                <text class="asm-sub" style="--d:1.57s" x="100" y="221" text-anchor="middle" font-size="10" letter-spacing="2.5" fill="#1e3a8a">SCIENCE AND TECHNOLOGY</text>
            </svg>
        </div>
        <p class="asm-load-text mt-6 text-navy font-extrabold text-sm tracking-widest uppercase">Đang tải dữ liệu phòng thi...</p>
    </div>

    <!-- ================= 1. GIAO DIỆN ĐĂNG NHẬP / ĐĂNG KÝ ================= -->
    <div id="view-auth" class="fixed inset-0 z-50 overflow-y-auto transition-opacity duration-500" style="background-color: #ffffff;">
        <div class="auth-watermark"></div>
        <div class="relative z-10 min-h-screen flex">
            <div class="w-full grid grid-cols-1 md:grid-cols-2 overflow-hidden">
                <!-- TRÁI: CHÀO MỪNG + MINH HỌA -->
                <div class="auth-enter-left auth-left flex flex-col items-center justify-center text-center px-6 py-12 md:px-12 md:py-16">
                    <span class="auth-float" style="left:7%;top:9%;font-size:30px;">π</span>
                    <span class="auth-float" style="right:9%;top:14%;font-size:24px;animation-delay:1.2s;">√x</span>
                    <span class="auth-float" style="left:11%;bottom:16%;font-size:22px;animation-delay:2s;">∫ dx</span>
                    <span class="auth-float" style="right:7%;bottom:24%;font-size:28px;animation-delay:0.6s;">H₂O</span>
                    <span class="auth-float" style="left:44%;top:5%;font-size:20px;animation-delay:1.7s;">★</span>
                    <h1 id="auth-welcome-title" class="text-4xl md:text-5xl font-black tracking-wide" style="color: #1e3a8a;">CHÀO MỪNG QUAY LẠI</h1>
                    <p class="text-gray-600 mt-3 text-sm md:text-base">Hệ thống học tập và luyện thi trực tuyến<br>VLCM</p>
                    </svg>
                    <svg viewBox="0 0 440 280" class="w-full max-w-lg mt-6" fill="none" role="img" aria-label="Minh họa học tập VLCM: mũ tốt nghiệp và dụng cụ thí nghiệm">
                        <defs>
                            <linearGradient id="authBlueGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stop-color="#2563eb"/>
                                <stop offset="100%" stop-color="#1e3a8a"/>
                            </linearGradient>
                        </defs>
                        <ellipse cx="220" cy="256" rx="190" ry="13" fill="#dbeafe"/>
                        <!-- sách + mũ tốt nghiệp -->
                        <rect x="58" y="236" width="86" height="14" rx="3" fill="#93c5fd"/>
                        <rect x="64" y="222" width="74" height="14" rx="3" fill="#2563eb"/>
                        <polygon points="48,196 132,196 90,220" fill="#1e3a8a"/>
                        <path d="M72 210 h36 v14 a18 10 0 0 1 -36 0 z" fill="#172554"/>
                        <line x1="126" y1="198" x2="126" y2="224" stroke="#172554" stroke-width="2"/>
                        <circle cx="126" cy="228" r="4" fill="#f59e0b"/>
                        <!-- bình tam giác (dụng cụ thí nghiệm) -->
                        <rect x="344" y="192" width="14" height="16" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
                        <polygon points="344,208 358,208 374,248 328,248" fill="#eff6ff" stroke="#2563eb" stroke-width="2" stroke-linejoin="round"/>
                        <polygon points="336,232 366,232 370,246 332,246" fill="#60a5fa"/>
                        <circle cx="350" cy="238" r="2.5" fill="#ffffff" opacity="0.7"/>
                        <circle cx="356" cy="242" r="2" fill="#ffffff" opacity="0.7"/>
                        <circle cx="344" cy="240" r="1.5" fill="#ffffff" opacity="0.7"/>
                        <!-- giá ống nghiệm -->
                        <rect x="384" y="206" width="52" height="5" rx="2" fill="#1e40af"/>
                        <rect x="388" y="210" width="12" height="34" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
                        <rect x="404" y="210" width="12" height="34" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
                        <rect x="420" y="210" width="12" height="34" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
                        <rect x="389" y="228" width="10" height="14" rx="5" fill="#60a5fa"/>
                        <rect x="405" y="228" width="10" height="14" rx="5" fill="#f59e0b"/>
                        <rect x="421" y="228" width="10" height="14" rx="5" fill="#38bdf8"/>
                        <!-- thước kẻ -->
                        <g transform="rotate(-2 225 261)">
                            <rect x="150" y="256" width="150" height="10" rx="2" fill="#f59e0b"/>
                            <line x1="170" y1="256" x2="170" y2="262" stroke="#92400e" stroke-width="1.5"/>
                            <line x1="190" y1="256" x2="190" y2="262" stroke="#92400e" stroke-width="1.5"/>
                            <line x1="210" y1="256" x2="210" y2="262" stroke="#92400e" stroke-width="1.5"/>
                            <line x1="230" y1="256" x2="230" y2="262" stroke="#92400e" stroke-width="1.5"/>
                            <line x1="250" y1="256" x2="250" y2="262" stroke="#92400e" stroke-width="1.5"/>
                            <line x1="270" y1="256" x2="270" y2="262" stroke="#92400e" stroke-width="1.5"/>
                        </g>
                        <!-- trang trí bay -->
                        <rect x="120" y="52" width="12" height="12" rx="2" fill="#93c5fd" transform="rotate(15 126 58)"/>
                        <rect x="330" y="52" width="12" height="12" rx="2" fill="#93c5fd" transform="rotate(-12 336 58)"/>
                        <circle cx="140" cy="100" r="4" fill="#93c5fd"/>
                        <circle cx="318" cy="110" r="4" fill="#93c5fd"/>
                        <polyline points="30,80 40,70 50,80 60,70" stroke="#2563eb" stroke-width="2" fill="none"/>
                        <polyline points="382,86 392,76 402,86 412,76" stroke="#2563eb" stroke-width="2" fill="none"/>
                        <text x="30" y="220" font-family="Arial, sans-serif" font-size="20" font-weight="900" fill="#93c5fd">+</text>
                        <text x="408" y="170" font-family="Arial, sans-serif" font-size="20" font-weight="900" fill="#93c5fd">×</text>
                    </svg>
                    <p class="text-sm text-gray-500 mt-6">Học tập &bull; Luyện thi TSA - HSA - THPT &bull; Thi đấu trực tiếp</p>
                    <div class="mt-8 space-y-3 text-left w-full max-w-sm">
                        <div class="flex items-center gap-3 text-sm font-semibold text-gray-700"><span class="w-8 h-8 rounded-full flex items-center justify-center shrink-0" style="background-color: #dbeafe;"><i class="fa-solid fa-check text-sm" style="color: #1e3a8a;"></i></span> Luyện thi TSA - HSA - THPT</div>
                        <div class="flex items-center gap-3 text-sm font-semibold text-gray-700"><span class="w-8 h-8 rounded-full flex items-center justify-center shrink-0" style="background-color: #dbeafe;"><i class="fa-solid fa-bolt text-sm" style="color: #1e3a8a;"></i></span> Thi đấu trực tiếp cùng bạn bè</div>
                        <div class="flex items-center gap-3 text-sm font-semibold text-gray-700"><span class="w-8 h-8 rounded-full flex items-center justify-center shrink-0" style="background-color: #dbeafe;"><i class="fa-solid fa-users text-sm" style="color: #1e3a8a;"></i></span> Cộng đồng học viên VLCM</div>
                    </div>
                    <div class="auth-stat-chips">
                        <span class="auth-stat-chip"><i class="fa-solid fa-brain"></i> TSA · HSA · THPT</span>
                        <span class="auth-stat-chip"><i class="fa-solid fa-bolt"></i> Phòng Thực Chiến</span>
                        <span class="auth-stat-chip"><i class="fa-solid fa-circle-play"></i> Story 12 giờ</span>
                    </div>
                </div>
                <!-- PHẢI: FORM ĐĂNG NHẬP / ĐĂNG KÝ -->
                <div class="auth-enter-right auth-right px-6 py-12 md:px-14 md:py-16 flex flex-col justify-center md:border-l md:border-blue-100">
                    <div id="auth-form-panel" class="w-full max-w-lg mx-auto">
                    <img src="data:image/webp;base64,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" alt="VLCM Logo" class="h-24 object-contain mx-auto mb-3">
                    <h2 id="auth-title" class="text-3xl md:text-4xl font-black text-center tracking-wide" style="color: #1e3a8a;">ĐĂNG NHẬP</h2>
                    <p class="text-center text-gray-500 text-sm mt-2">(Hệ thống học tập và luyện thi trực tuyến VLCM)</p>

                    <form id="form-login" onsubmit="performLogin(event)" class="block mt-8">
                        <div id="login-error" class="hidden mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg text-center font-semibold border border-red-200">
                            Email hoặc mật khẩu không chính xác!
                        </div>
                        <div class="mb-4">
                            <label class="block text-sm font-bold text-gray-800 mb-2">Tên tài khoản</label>
                            <div class="auth-input-wrap"><i class="fa-regular fa-envelope"></i><input id="login-email" type="email" required class="auth-input w-full px-4 py-3.5 rounded-lg text-base" placeholder="Email của bạn"></div>
                        </div>
                        <div class="mb-3">
                            <label class="block text-sm font-bold text-gray-800 mb-2">Mật khẩu</label>
                            <div class="relative">
                                <div class="auth-input-wrap"><i class="fa-solid fa-lock"></i><input id="login-password" type="password" required class="auth-input w-full px-4 pr-11 py-3.5 rounded-lg text-base" placeholder="Mật khẩu của bạn" onkeyup="checkCapsLock(event, 'login-caps')"></div>
                                <p id="login-caps" class="auth-caps"><i class="fa-solid fa-triangle-exclamation mr-1"></i>Bạn đang bật Caps Lock!</p>
                                <button type="button" onclick="toggleAuthPassword('login-password', this)" class="absolute inset-y-0 right-0 pr-3 flex items-center" title="Hiện / ẩn mật khẩu"><i class="fa-regular fa-eye text-gray-400"></i></button>
                            </div>
                        </div>
                        <div class="flex items-center justify-between text-sm mb-5">
                            <label class="flex items-center gap-2 text-gray-600 cursor-pointer"><input id="auth-remember" type="checkbox" class="w-4 h-4 accent-blue-800"> Ghi nhớ đăng nhập</label>
                            <a href="javascript:void(0)" onclick="forgotAuthPassword()" class="font-bold" style="color: #1e3a8a;">Quên mật khẩu?</a>
                        </div>
                        <button id="btn-login-submit" type="submit" class="auth-btn w-full py-4 text-base text-white font-bold rounded-lg shadow-lg transition-all">Đăng nhập</button>
                        <p class="text-center text-sm text-gray-500 mt-6">Chưa có tài khoản? <a href="javascript:void(0)" onclick="switchAuth('register')" class="font-bold" style="color: #1e3a8a;">Đăng ký ngay</a></p>
                    </form>

                    <form id="form-register" onsubmit="performRegister(event)" class="hidden mt-8">
                        <div id="register-msg" class="hidden mb-4 p-3 text-sm rounded-lg text-center font-semibold border"></div>
                        <div class="mb-4">
                            <label class="block text-sm font-bold text-gray-800 mb-2">Họ và tên</label>
                            <div class="auth-input-wrap"><i class="fa-regular fa-user"></i><input id="reg-name" type="text" required class="auth-input w-full px-4 py-3.5 rounded-lg text-base" placeholder="Ví dụ: Trần Văn Huy"></div>
                        </div>
                        <div class="mb-4">
                            <label class="block text-sm font-bold text-gray-800 mb-2">Email</label>
                            <div class="auth-input-wrap"><i class="fa-regular fa-envelope"></i><input id="reg-email" type="email" required class="auth-input w-full px-4 py-3.5 rounded-lg text-base" placeholder="email@gmail.com"></div>
                        </div>
                        <div class="mb-5">
                            <label class="block text-sm font-bold text-gray-800 mb-2">Mật khẩu</label>
                            <div class="relative">
                                <div class="auth-input-wrap"><i class="fa-solid fa-lock"></i><input id="reg-password" type="password" required class="auth-input w-full px-4 pr-11 py-3.5 rounded-lg text-base" placeholder="Tạo mật khẩu" onkeyup="checkCapsLock(event, 'reg-caps')" oninput="updatePasswordStrength(this.value)"></div>
                                <p id="reg-caps" class="auth-caps"><i class="fa-solid fa-triangle-exclamation mr-1"></i>Bạn đang bật Caps Lock!</p>
                                <div class="auth-strength"><div id="reg-strength-fill" class="auth-strength-fill"></div></div>
                                <p id="reg-strength-text" class="text-xs font-bold text-gray-500 mt-2">Mật khẩu từ 6 ký tự, thêm số và chữ hoa sẽ mạnh hơn.</p>
                                <button type="button" onclick="toggleAuthPassword('reg-password', this)" class="absolute inset-y-0 right-0 pr-3 flex items-center" title="Hiện / ẩn mật khẩu"><i class="fa-regular fa-eye text-gray-400"></i></button>
                            </div>
                        </div>
                        <button id="btn-register-submit" type="submit" class="auth-btn w-full py-4 text-base text-white font-bold rounded-lg shadow-lg transition-all">Đăng ký</button>
                        <p class="text-center text-sm text-gray-500 mt-6">Đã có tài khoản? <a href="javascript:void(0)" onclick="switchAuth('login')" class="font-bold" style="color: #1e3a8a;">Đăng nhập ngay</a></p>
                    </form>
                    </div>
                </div>
            </div>
        </div>
        <!-- 1.5 QUÊN MẬT KHẨU (GỬI MÃ VỀ EMAIL) -->
        <div id="modal-forgot-password" class="hidden fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4" onclick="if(event.target === this) closeForgotPasswordModal()">
            <div class="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 relative animate-view">
                <button onclick="closeForgotPasswordModal()" class="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors" title="Đóng">
                    <i class="fa-solid fa-xmark"></i>
                </button>
                <div class="flex justify-center mb-4">
                    <div class="w-16 h-16 rounded-full flex items-center justify-center text-3xl" style="background-color: #dbeafe; color: #1e3a8a;">
                        <i class="fa-solid fa-key"></i>
                    </div>
                </div>
                <h3 class="text-xl font-black text-center text-gray-800">Quên mật khẩu?</h3>
                <p class="text-center text-sm text-gray-500 mt-1 mb-6">Mình gửi mã xác nhận về email của bạn, nhập mã rồi đặt mật khẩu mới là xong.</p>

                <div id="fp-step-1" class="animate-view">
                    <label class="block text-sm font-bold text-gray-800 mb-2">Email đăng ký tài khoản</label>
                    <input id="fp-email" type="email" class="auth-input w-full px-4 py-3 rounded-lg text-sm" placeholder="Email của bạn">
                    <p id="fp-error-1" class="hidden text-sm font-semibold mt-2" style="color: #dc2626;"></p>
                    <button type="button" onclick="sendForgotPasswordCode()" class="auth-btn w-full py-3 mt-4 text-white font-bold rounded-lg shadow-lg transition-all">Gửi mã về email</button>
                </div>

                <div id="fp-step-2" class="hidden animate-view">
                    <p class="text-sm text-gray-600 mb-3">Mã đã gửi về email <b id="fp-sent-to" class="text-gray-800"></b>. Bạn mở email để lấy mã rồi nhập vào đây nhé (mã có hiệu lực 10 phút).</p>
                    <label class="block text-sm font-bold text-gray-800 mb-2">Mã xác nhận (6 số)</label>
                    <input id="fp-code" type="text" inputmode="numeric" maxlength="6" class="auth-input w-full px-4 py-3 rounded-lg text-sm text-center tracking-[0.3em] font-bold" placeholder="______">
                    <p id="fp-error-2" class="hidden text-sm font-semibold mt-2" style="color: #dc2626;"></p>
                    <button type="button" onclick="verifyForgotPasswordCode()" class="auth-btn w-full py-3 mt-4 text-white font-bold rounded-lg shadow-lg transition-all">Xác nhận mã</button>
                    <p class="text-center text-sm text-gray-500 mt-4">Không nhận được mã? <a href="javascript:void(0)" onclick="sendForgotPasswordCode(true)" class="font-bold" style="color: #1e3a8a;">Gửi lại mã</a></p>
                </div>

                <div id="fp-step-3" class="hidden animate-view">
                    <label class="block text-sm font-bold text-gray-800 mb-2">Mật khẩu mới</label>
                    <div class="relative">
                        <input id="fp-new-password" type="password" class="auth-input w-full px-4 pr-11 py-3 rounded-lg text-sm" placeholder="Nhập mật khẩu mới">
                        <button type="button" onclick="toggleAuthPassword('fp-new-password', this)" class="absolute inset-y-0 right-0 pr-3 flex items-center" title="Hiện / ẩn mật khẩu"><i class="fa-regular fa-eye text-gray-400"></i></button>
                    </div>
                    <label class="block text-sm font-bold text-gray-800 mb-2 mt-4">Nhập lại mật khẩu mới</label>
                    <input id="fp-confirm-password" type="password" class="auth-input w-full px-4 py-3 rounded-lg text-sm" placeholder="Nhập lại mật khẩu mới">
                    <p id="fp-error-3" class="hidden text-sm font-semibold mt-2" style="color: #dc2626;"></p>
                    <button type="button" onclick="resetForgotPassword()" class="auth-btn w-full py-3 mt-4 text-white font-bold rounded-lg shadow-lg transition-all">Đổi mật khẩu</button>
                </div>

                <div id="fp-step-done" class="hidden text-center animate-view">
                    <div class="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-green-600 text-3xl mx-auto mb-4"><i class="fa-solid fa-check"></i></div>
                    <p class="font-bold text-gray-800">Đổi mật khẩu thành công!</p>
                    <p class="text-sm text-gray-500 mt-1">Bạn đăng nhập lại bằng mật khẩu mới nhé.</p>
                    <button type="button" onclick="closeForgotPasswordModal(true)" class="auth-btn w-full py-3 mt-6 text-white font-bold rounded-lg shadow-lg transition-all">Đăng nhập ngay</button>
                </div>
            </div>
        </div>
    </div>

    <!-- ================= 2. HỆ THỐNG CHÍNH ================= -->
    <div id="app-container" class="h-screen flex-col hidden w-full bg-gray-50">
        <!-- === HEADER === -->
        <header class="bg-white py-3 px-6 flex items-center justify-between border-b border-gray-200 z-30 shrink-0 gap-4">
            <!-- 1. Khu vực Logo -->
            <div class="flex items-center gap-3 w-auto lg:w-[292px] shrink-0">
                <button type="button" onclick="toggleMobileSidebar()" title="Đóng / mở thanh menu" class="w-10 h-10 rounded-xl flex items-center justify-center text-gray-500 hover:text-navy hover:bg-gray-100 transition-colors cursor-pointer shrink-0">
                    <i id="sidebar-toggle-icon" class="fa-solid fa-bars text-lg"></i>
                </button>
                <div class="flex items-center gap-2.5 cursor-pointer select-none group" onclick="switchView('home')">
    <!-- Logo SVG trong suốt hoàn toàn -->
    <svg viewBox="0 0 200 200" class="w-11 h-11 shrink-0 drop-shadow-[0_2px_8px_rgba(56,189,248,0.45)] group-hover:scale-105 transition-transform">
        <defs>
            <linearGradient id="hdrHexRim" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#7dd3fc" />
                <stop offset="100%" stop-color="#38bdf8" />
            </linearGradient>
            <radialGradient id="hdrHexGlow" cx="50%" cy="50%" r="55%">
                <stop offset="0%" stop-color="#ffffff" />
                <stop offset="60%" stop-color="#bae6fd" />
                <stop offset="100%" stop-color="#38bdf8" />
            </radialGradient>
            <radialGradient id="hdrNodeGrad" cx="35%" cy="30%" r="65%">
                <stop offset="0%" stop-color="#93c5fd" />
                <stop offset="60%" stop-color="#2563eb" />
                <stop offset="100%" stop-color="#1e3a8a" />
            </radialGradient>
        </defs>
        <polygon points="108,46 97,65 75,65 64,46 75,27 97,27" fill="url(#hdrHexGlow)" stroke="url(#hdrHexRim)" stroke-width="3" stroke-linejoin="round" />
        <polygon points="174,102 160,126.2 132,126.2 118,102 132,77.8 160,77.8" fill="url(#hdrHexGlow)" stroke="url(#hdrHexRim)" stroke-width="3.5" stroke-linejoin="round" />
        <polygon points="104,134 86,165.2 50,165.2 32,134 50,102.8 86,102.8" fill="url(#hdrHexGlow)" stroke="url(#hdrHexRim)" stroke-width="4" stroke-linejoin="round" />
        <line x1="86" y1="46" x2="146" y2="102" stroke="#60a5fa" stroke-width="8" stroke-linecap="round" />
        <line x1="146" y1="102" x2="68" y2="134" stroke="#60a5fa" stroke-width="8.5" stroke-linecap="round" />
        <line x1="68" y1="134" x2="86" y2="46" stroke="#60a5fa" stroke-width="8" stroke-linecap="round" />
        <circle cx="86" cy="46" r="9" fill="url(#hdrNodeGrad)" stroke="#bfdbfe" stroke-width="2" />
        <circle cx="146" cy="102" r="12" fill="url(#hdrNodeGrad)" stroke="#bfdbfe" stroke-width="2.2" />
        <circle cx="68" cy="134" r="16" fill="url(#hdrNodeGrad)" stroke="#bfdbfe" stroke-width="2.5" />
    </svg>
    <div class="leading-tight">
        <div class="text-white font-black text-base tracking-wider">VLCM</div>
        <div class="text-sky-300 text-[9px] font-bold tracking-widest uppercase">Science & Technology</div>
    </div>
</div>
            </div>

            <!-- 2. Thanh tìm kiếm -->
            <div class="flex flex-1 max-w-3xl mx-2 md:mx-4">
                <div class="relative w-full">
                    <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <i class="fa-solid fa-magnifying-glass text-gray-400 text-sm"></i>
                    </div>
                    <input id="global-search-input" type="text" oninput="handleSearchExam(this.value)" class="w-full pl-11 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-full text-sm focus:outline-none focus:border-blue-400 focus:bg-white transition-all hover:bg-gray-100" placeholder="Tìm kiếm đề thi (VD: TSA, Toán, Vật Lí, Hóa, Sinh)...">
                </div>
            </div>

            
                <!-- 3. Khu vực User -->
<div class="flex items-center gap-4 justify-end w-auto shrink-0">

    <!-- 👉 DÁN BƯỚC 1 VÀO ĐÂY 👈 -->
    <button type="button" onclick="openCountdownModal()" title="Nhấn để chỉnh sửa kỳ thi & ngày thi"
            class="hidden lg:flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-blue-50/80 hover:bg-blue-100/80 border border-blue-200/80 transition-all cursor-pointer group shrink-0">
        <span id="countdown-icon-wrap" class="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs shadow-sm group-hover:scale-105 transition-transform">
            <i class="fa-solid fa-hourglass-half"></i>
        </span>
        <div class="text-left leading-tight pr-1">
            <span id="countdown-exam-name" class="block text-[10px] font-bold text-gray-500 uppercase tracking-wider">Kỳ thi mục tiêu</span>
            <span id="countdown-days-text" class="block text-xs font-extrabold text-navy">Đang tính...</span>
        </div>
        <i class="fa-solid fa-pen text-[10px] text-gray-400 group-hover:text-blue-600 transition-colors"></i>
    </button>

    
        
                <button type="button" onclick="openNotifications()" title="Thông báo và quy định lớp học" aria-label="Thông báo và quy định lớp học" class="relative text-gray-500 hover:text-navy transition">
                    <i class="fa-regular fa-bell text-xl"></i>
                    <span class="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>
                
                <div class="relative" id="profile-container">
                    <div class="flex items-center gap-3 cursor-pointer select-none" onclick="toggleDropdown()">
                        <div id="display-user-avatar" title="Ảnh đại diện" class="w-10 h-10 bg-navy rounded-full flex items-center justify-center text-white text-sm font-bold" style="background-color: #1a365d;">U</div>
                        <div class="hidden md:block text-left">
                            <div id="display-user-name" class="text-sm font-bold text-navy leading-tight">Người dùng</div>
                            <div class="text-xs text-gray-500 leading-tight">Học viên</div>
                        </div>
                        <i class="fa-solid fa-chevron-down text-gray-400 text-xs ml-1"></i>
                    </div>

                    <div id="profile-dropdown" class="absolute right-0 mt-4 w-56 bg-white rounded-xl shadow-[0_10px_25px_-5px_rgba(0,0,0,0.1)] border border-gray-100 hidden z-50 overflow-hidden">
                        <div class="py-1">
                            <a href="javascript:void(0)" onclick="switchView('settings')" class="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-red-700 font-medium">
                                <i class="fa-regular fa-user w-5 text-center mr-2 text-gray-400"></i> Thông tin cá nhân
                            </a>
                            <a href="javascript:void(0)" onclick="openWebSettings()" class="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-700 font-medium">
                                <i class="fa-solid fa-gear w-5 text-center mr-2 text-gray-400"></i> Cài đặt trang web
                            </a>
                            <div class="h-px bg-gray-100 my-1 mx-2"></div>
                            <a href="javascript:void(0)" onclick="logoutUser(event)" class="flex items-center px-4 py-3 text-sm text-red-600 hover:bg-red-50 font-bold">
                                <i class="fa-solid fa-arrow-right-from-bracket w-5 text-center mr-2 text-red-500"></i> Đăng xuất
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </header>

        <!-- === THÂN TRANG === -->
        <div class="flex flex-1 overflow-hidden relative">
            <!-- Overlay đóng Sidebar trên Mobile -->
            <div id="mobile-sidebar-backdrop" onclick="toggleMobileSidebar()" class="fixed inset-0 bg-black/40 z-20 hidden md:hidden"></div>

            <!-- Sidebar -->
            <aside id="main-sidebar" class="w-[292px] bg-white border-r border-gray-200 flex-col py-6 px-4 hidden md:flex shrink-0 fixed md:static inset-y-0 left-0 z-30 h-full overflow-y-auto">
                <nav class="flex-1 space-y-2">
                    <a href="javascript:void(0)" onclick="switchView('home')" id="nav-home" class="nav-item active flex items-center gap-3 px-4 py-3 text-gray-600 rounded-xl hover:bg-gray-50 hover:text-navy font-semibold transition-colors text-sm">
                        <i class="fa-solid fa-house w-5 text-center text-gray-400"></i> Trang chủ
                    </a>

                    <!-- NHÓM GỘP: PHÒNG LUYỆN THI (TSA, HSA, TRƯỜNG/SỞ) -->
                    <div>
                        <button type="button" id="btn-practice-menu" onclick="togglePracticeMenu()"
                                class="w-full nav-item flex items-center justify-between px-4 py-3 text-gray-600 rounded-xl hover:bg-gray-50 hover:text-navy font-semibold transition-colors text-sm cursor-pointer">
                            <span class="flex items-center gap-3">
                                <!-- Icon 2 cây kiếm chém nhau -->
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5 shrink-0 text-custom-red">
                                    <polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"></polyline>
                                    <line x1="13" y1="19" x2="19" y2="13"></line>
                                    <line x1="16" y1="16" x2="20" y2="20"></line>
                                    <line x1="19" y1="21" x2="21" y2="19"></line>
                                    <polyline points="12 9 18 3 21 3 21 6 15 12"></polyline>
                                    <line x1="9" y1="12" x2="6.5" y2="14.5"></line>
                                    <line x1="12" y1="15" x2="9.5" y2="17.5"></line>
                                    <line x1="5" y1="13" x2="11" y2="19"></line>
                                    <line x1="8" y1="16" x2="4" y2="20"></line>
                                    <line x1="5" y1="21" x2="3" y2="19"></line>
                                </svg>
                                <span>Phòng luyện thi</span>
                            </span>
                            <i id="practice-menu-arrow" class="fa-solid fa-chevron-down text-xs text-gray-400 transition-transform duration-200"></i>
                        </button>

                        <!-- 3 phòng luyện sổ xuống -->
                        <div id="practice-submenu" class="hidden animate-view mt-1.5 ml-4 pl-3 border-l-2 border-gray-100 space-y-1">
                            <a href="javascript:void(0)" onclick="switchView('exam-list')" id="nav-exam-list" class="nav-item flex items-center gap-3 px-3 py-2.5 text-gray-600 rounded-xl hover:bg-gray-50 hover:text-navy font-semibold transition-colors text-sm">
                                <i class="fa-solid fa-file-pen w-4 text-center text-purple-500"></i> Thư viện Đề thi TSA
                            </a>
                            <a href="javascript:void(0)" onclick="switchView('exam-hsa-list')" id="nav-exam-hsa-list" class="nav-item flex items-center gap-3 px-3 py-2.5 text-gray-600 rounded-xl hover:bg-gray-50 hover:text-navy font-semibold transition-colors text-sm">
                                <i class="fa-solid fa-compass-drafting w-4 text-center text-emerald-500"></i> Thư viện Đề thi HSA
                            </a>
                            <a href="javascript:void(0)" onclick="switchView('exam-school-list')" id="nav-exam-school-list" class="nav-item flex items-center gap-3 px-3 py-2.5 text-gray-600 rounded-xl hover:bg-gray-50 hover:text-navy font-semibold transition-colors text-sm">
                                <i class="fa-solid fa-graduation-cap w-4 text-center text-blue-500"></i> Đề thi Trường/Sở
                            </a>
                        </div>
                    </div>

                    <!-- NHÓM GỘP: KHÓA HỌC CỦA TÔI (TSA, HSA, THPT) -->
                    <div>
                        <button type="button" id="btn-courses-menu" onclick="toggleCoursesMenu()"
                                class="w-full nav-item flex items-center justify-between px-4 py-3 text-gray-600 rounded-xl hover:bg-gray-50 hover:text-navy font-semibold transition-colors text-sm cursor-pointer">
                            <span class="flex items-center gap-3">
                                <i class="fa-solid fa-book w-5 text-center text-amber-500"></i>
                                <span>Khóa học của tôi</span>
                            </span>
                            <i id="courses-menu-arrow" class="fa-solid fa-chevron-down text-xs text-gray-400 transition-transform duration-200"></i>
                        </button>

                        <!-- 3 khóa học sổ xuống -->
                        <div id="courses-submenu" class="hidden animate-view mt-1.5 ml-4 pl-3 border-l-2 border-gray-100 space-y-1">
                            <a href="javascript:void(0)" onclick="switchView('course-tsa-list')" id="nav-course-tsa-list" class="nav-item flex items-center gap-3 px-3 py-2.5 text-gray-600 rounded-xl hover:bg-gray-50 hover:text-navy font-semibold transition-colors text-sm">
                                <i class="fa-solid fa-file-pen w-4 text-center text-purple-500"></i> Khóa học TSA
                            </a>
                            <a href="javascript:void(0)" onclick="switchView('course-hsa-list')" id="nav-course-hsa-list" class="nav-item flex items-center gap-3 px-3 py-2.5 text-gray-600 rounded-xl hover:bg-gray-50 hover:text-navy font-semibold transition-colors text-sm">
                                <i class="fa-solid fa-compass-drafting w-4 text-center text-emerald-500"></i> Khóa học HSA
                            </a>
                            <a href="javascript:void(0)" onclick="switchView('course-thpt-list')" id="nav-course-thpt-list" class="nav-item flex items-center gap-3 px-3 py-2.5 text-gray-600 rounded-xl hover:bg-gray-50 hover:text-navy font-semibold transition-colors text-sm">
                                <i class="fa-solid fa-graduation-cap w-4 text-center text-blue-500"></i> Khóa học THPT
                            </a>
                        </div>
                    </div>

                    <a href="javascript:void(0)" onclick="switchView('realtime-exam')" id="nav-realtime-exam" class="nav-item flex items-center gap-3 px-4 py-3 text-gray-600 rounded-xl hover:bg-gray-50 hover:text-navy font-semibold transition-colors text-sm">
                        <i class="fa-solid fa-bolt w-5 text-center text-orange-400"></i> Phòng Thực Chiến
                    </a>
                    <a href="javascript:void(0)" onclick="switchView('documents')" id="nav-documents" class="nav-item flex items-center gap-3 px-4 py-3 text-gray-600 rounded-xl hover:bg-gray-50 hover:text-navy font-semibold transition-colors text-sm mt-2">
                        <i class="fa-solid fa-folder-open w-5 text-center text-gray-400"></i> Tài liệu học tập
                    </a>
                    <a href="javascript:void(0)" onclick="switchView('history')" id="nav-history" class="nav-item flex items-center gap-3 px-4 py-3 text-gray-600 rounded-xl hover:bg-gray-50 hover:text-navy font-semibold transition-colors text-sm mt-2">
                        <i class="fa-solid fa-clock-rotate-left w-5 text-center text-gray-400"></i> Lịch sử làm bài
                    </a>
                    <a href="javascript:void(0)" onclick="openVipCodeModal()" id="nav-vip-code" class="nav-item flex items-center gap-3 px-4 py-3 text-gray-600 rounded-xl hover:bg-gray-50 hover:text-navy font-semibold transition-colors text-sm mt-2">
                        <i class="fa-solid fa-crown w-5 text-center text-amber-500"></i> Nhập mã VIP
                        <span id="vip-status-badge" class="hidden ml-auto text-[10px] font-bold bg-amber-400 text-amber-900 px-2 py-0.5 rounded-full">VIP</span>
                    </a>
                </nav>

                <!-- KHỐI CHUỖI HỌC TẬP (STREAK) -->
                <div class="mt-4 mb-2 bg-gradient-to-br from-orange-50 to-red-50 border border-orange-100 rounded-xl p-4 flex items-center gap-3 shadow-sm relative group cursor-default">
                    <div class="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-orange-500 text-lg shrink-0">
                        <i class="fa-solid fa-fire-flame-curved" id="streak-icon"></i>
                    </div>
                    <div>
                        <div class="text-[10px] font-extrabold text-orange-800 uppercase tracking-widest">Chuỗi học tập</div>
                        <div class="text-lg font-black text-orange-600 leading-none mt-1"><span id="streak-days-count">0</span> ngày</div>
                    </div>
                    
                    <div class="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-gray-800 text-white text-xs p-2.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none text-center z-50 shadow-lg">
                        Hoàn thành ít nhất 1 bài thi mỗi ngày để duy trì ngọn lửa! 🔥
                        <div class="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-800"></div>
                    </div>
                </div>

                <div class="border-t border-gray-100 pt-4 mt-2">
                    <a href="javascript:void(0)" onclick="switchView('settings')" id="nav-settings" class="nav-item flex items-center gap-3 px-4 py-3 text-gray-600 rounded-xl hover:bg-gray-50 hover:text-navy font-semibold transition-colors text-sm">
                        <i class="fa-solid fa-gear w-5 text-center text-gray-400"></i> Cài đặt tài khoản
                    </a>
                </div>
                <!-- KHỐI LIÊN KẾT MẠNG XÃ HỘI -->
                <div class="border-t border-gray-100 pt-4 mt-4 px-2">
                    <div class="text-xs font-extrabold text-custom-red uppercase tracking-wider mb-3 px-2">
                        LIÊN KẾT
                    </div>
                    <div class="space-y-2">
                        <!-- Facebook -->
                        <a href="https://www.facebook.com/profile.php?id=61594327412021" target="_blank" rel="noopener noreferrer"
                           class="flex items-center gap-3 px-2 py-1.5 rounded-xl hover:bg-red-50/70 transition-all group">
                            <svg viewBox="0 0 36 36" class="w-8 h-8 shrink-0 drop-shadow-[0_3px_6px_rgba(24,119,242,0.35)] group-hover:scale-105 transition-transform">
                                <defs>
                                    <linearGradient id="fbIconGrad" x1="50%" y1="0%" x2="50%" y2="100%">
                                        <stop offset="0%" stop-color="#19afff" />
                                        <stop offset="100%" stop-color="#0062e0" />
                                    </linearGradient>
                                </defs>
                                <circle cx="18" cy="18" r="18" fill="url(#fbIconGrad)" />
                                <path d="M19.8 25v-6.8h2.3l.3-2.7h-2.6v-1.7c0-.8.2-1.3 1.3-1.3h1.4V10.1c-.2 0-1.1-.1-2.1-.1-2.1 0-3.5 1.3-3.5 3.6v2h-2.3v2.7h2.3V25h2.9z" fill="#ffffff" />
                            </svg>
                            <span class="text-sm font-semibold text-custom-red group-hover:underline">Facebook</span>
                        </a>

                        <!-- Messenger -->
                        <a href="https://www.facebook.com/profile.php?id=61594327412021" target="_blank" rel="noopener noreferrer"
                           class="flex items-center gap-3 px-2 py-1.5 rounded-xl hover:bg-red-50/70 transition-all group">
                            <svg viewBox="0 0 36 36" class="w-8 h-8 shrink-0 drop-shadow-[0_3px_6px_rgba(160,51,255,0.35)] group-hover:scale-105 transition-transform">
                                <defs>
                                    <linearGradient id="msgIconGrad" x1="15%" y1="90%" x2="85%" y2="10%">
                                        <stop offset="0%" stop-color="#0099ff" />
                                        <stop offset="55%" stop-color="#a033ff" />
                                        <stop offset="100%" stop-color="#ff5280" />
                                    </linearGradient>
                                </defs>
                                <circle cx="18" cy="18" r="18" fill="url(#msgIconGrad)" />
                                <path d="M18 9.5c-4.8 0-8.6 3.5-8.6 8 0 2.5 1.2 4.7 3.1 6.2v3l2.9-1.6c.8.2 1.7.4 2.6.4 4.8 0 8.6-3.5 8.6-8s-3.8-8-8.6-8z" fill="#ffffff" />
                                <path d="M18.9 20.2l-2.2-2.3-4.2 2.3 4.6-4.9 2.2 2.3 4.2-2.3-4.6 4.9z" fill="url(#msgIconGrad)" />
                            </svg>
                            <span class="text-sm font-semibold text-custom-red group-hover:underline">Messenger</span>
                        </a>

                        <!-- Youtube -->
                        <a href="http://www.youtube.com/@VLCM-V%C6%AF%E1%BB%A2TL%C3%8ANCH%C3%8DNHM%C3%8CNH" target="_blank" rel="noopener noreferrer"
                           class="flex items-center gap-3 px-2 py-1.5 rounded-xl hover:bg-red-50/70 transition-all group">
                            <svg viewBox="0 0 36 36" class="w-8 h-8 shrink-0 drop-shadow-[0_3px_6px_rgba(230,0,0,0.35)] group-hover:scale-105 transition-transform">
                                <defs>
                                    <linearGradient id="ytIconGrad" x1="50%" y1="0%" x2="50%" y2="100%">
                                        <stop offset="0%" stop-color="#ff1a1a" />
                                        <stop offset="100%" stop-color="#cc0000" />
                                    </linearGradient>
                                </defs>
                                <circle cx="18" cy="18" r="18" fill="url(#ytIconGrad)" />
                                <rect x="9.5" y="12" width="17" height="12" rx="3.2" fill="#ffffff" />
                                <polygon points="16.2,15.3 16.2,20.7 21.2,18" fill="#e60000" />
                            </svg>
                            <span class="text-sm font-semibold text-custom-red group-hover:underline">Youtube</span>
                        </a>
                    </div>
                </div>
            </aside>

            <!-- Main Content Area -->
            <main class="flex-1 overflow-y-auto p-6 md:p-8 relative bg-study-depth">
                
                <!-- 2.0 KẾT QUẢ TÌM KIẾM NHANH -->
                <div id="view-search-results" class="hidden max-w-6xl mx-auto">
                    <div class="mb-6 flex justify-between items-center">
                        <div>
                            <h2 class="text-2xl font-extrabold text-navy">Kết quả tìm kiếm</h2>
                            <p id="search-Summary-text" class="text-gray-500 mt-1 text-sm"></p>
                        </div>
                        <button onclick="clearSearch()" class="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg text-sm font-bold">Đóng tìm kiếm</button>
                    </div>
                    <div id="search-exam-container" class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"></div>
                </div>

                <!-- 2.1 TRANG CHỦ -->
                <div id="view-home" class="block animate-view">
                    <div class="community-tabs" role="tablist" aria-label="Trang chủ và Trao đổi">
                        <button type="button" id="home-tab-main" class="community-tab active" onclick="setHomeTab('main')" role="tab" aria-selected="true"><i class="fa-solid fa-house"></i> Trang chủ</button>
                        <button type="button" id="home-tab-community" class="community-tab" onclick="setHomeTab('community')" role="tab" aria-selected="false"><i class="fa-solid fa-users"></i> Trao đổi</button>
                    </div>
                    <section id="community-panel" class="hidden">
                        <div id="community-stories" class="community-stories"></div>
                        <div class="community-composer">
                            <div class="flex items-start gap-3">
                                <div id="community-composer-avatar" class="community-avatar">V</div>
                                <div class="flex-1 min-w-0">
                                    <textarea id="community-post-text" rows="3" maxlength="2000" placeholder="Chia sẻ điều gì đó với học viên VLCM..."></textarea>
                                    <div id="community-image-preview" class="hidden"></div>
                                    <div class="flex flex-wrap items-center gap-2 mt-3">
                                        <label class="community-attach-btn" for="community-image-input"><i class="fa-solid fa-image"></i> Thêm ảnh</label>
                                        <input id="community-image-input" type="file" accept="image/jpeg,image/png,image/webp" class="hidden" onchange="handleCommunityImage(this)">
                                        <label id="community-announce-wrap" class="community-announce-check hidden">
                                            <input id="community-post-announce" type="checkbox"> <span>📣 Đăng thông báo cho toàn học viên</span>
                                        </label>
                                        <button type="button" id="community-post-btn" class="community-post-btn" onclick="submitCommunityPost()"><i class="fa-solid fa-paper-plane"></i> Đăng bài</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div id="community-feed" class="grid grid-cols-1 gap-5 mt-5">
                            <div class="community-empty">Đang tải bài viết...</div>
                        </div>
                    </section>
                    <div id="home-main-content">
                    <div class="flex flex-col xl:flex-row gap-6 mb-7">
                        <div class="home-banner flex-1 banner-welcome-depth rounded-2xl p-8 shadow-sm flex flex-col justify-center border border-blue-100">
                            <h2 class="text-3xl font-extrabold text-navy mb-2">VLCM - Luyện Thi DGNL - DGTD - THPT </h2>
                            <p class="text-gray-500">"Học tập là ngọn lửa duy nhất có thể cháy mãi mãi trong tâm hồn một con người." – Albert Einstein</p>
                        </div>
                    </div>


                    <!-- HÔM NAY CỦA EM + HỌC TIẾP + THÔNG BÁO -->
                    <div id="home-today" class="home-today-grid"></div>
                    <button type="button" id="home-announcement" class="home-announce-strip hidden" onclick="setHomeTab('community')"></button>

                    <div class="flex justify-between items-end mb-4">
                        <h3 class="home-section-title text-2xl font-extrabold text-navy">Phòng luyện dành cho học viên VLCM</h3>
                    </div>
                    
                    <div class="home-card-grid grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                        <!-- 1. Card Chuyển tới Phòng Solo TSA -->
                        <div onclick="switchView('exam-list')" class="bg-white rounded-2xl shadow-sm border-2 border-purple-200 hover:border-purple-400 overflow-hidden hover:shadow-md active:scale-95 transition-all duration-200 home-card cursor-pointer flex flex-col h-full">
                            <div class="home-card-top home-card-top-tsa h-40 flex items-center justify-center">
                                <i class="fa-solid fa-brain watermark"></i>
                                <span class="title text-4xl font-extrabold">TSA & VLCM</span>
                            </div>
                            <div class="home-card-body p-6 flex flex-col flex-1">
                                <span class="inline-block px-3 py-1 bg-purple-100 text-purple-800 text-[10px] font-bold rounded mb-3 w-max"><i class="fa-solid fa-laptop-file mr-1"></i> THƯ VIỆN ĐỀ</span>
                                <h4 class="font-bold text-navy text-lg leading-tight mb-2">Luyện đề Đánh giá tư duy</h4>
                                <p class="text-xs text-gray-500 mb-3 flex-1">Cập nhật đề thi mới nhất từ HUST</p>
                                <span id="home-meta-tsa" class="home-card-meta text-purple-700"></span>
                                <button class="w-full py-2.5 bg-purple-50 hover:bg-purple-100 text-purple-700 font-bold rounded-lg transition-colors text-sm pointer-events-none">Xem danh sách đề</button>
                            </div>
                        </div>

                        <!-- 2. Card Chuyển tới Thư viện Đề HSA (MỚI THÊM VÀO NGAY SAU TSA) -->
                        <div onclick="switchView('exam-hsa-list')" class="bg-white rounded-2xl shadow-sm border-2 border-emerald-200 hover:border-emerald-400 overflow-hidden hover:shadow-md active:scale-95 transition-all duration-200 home-card cursor-pointer flex flex-col h-full">
                            <div class="home-card-top home-card-top-hsa h-40 flex items-center justify-center relative overflow-hidden">
                                <i class="fa-solid fa-graduation-cap watermark"></i>
                                <span class="title text-4xl font-extrabold z-10">HSA - VNU</span>
                            </div>
                            <div class="home-card-body p-6 flex flex-col flex-1">
                                <span class="inline-block px-3 py-1 bg-emerald-100 text-emerald-800 text-[10px] font-bold rounded mb-3 w-max uppercase tracking-wider">
                                    <i class="fa-solid fa-compass-drafting mr-1"></i> ĐGNL ĐHQGHN
                                </span>
                                <h4 class="font-bold text-navy text-lg leading-tight mb-2">Luyện đề Đánh giá năng lực</h4>
                                <p class="text-xs text-gray-500 mb-3 flex-1">Định lượng, Định tính & Khoa học chuẩn cấu trúc HSA</p>
                                <span id="home-meta-hsa" class="home-card-meta text-emerald-700"></span>
                                <button class="w-full py-2.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold rounded-lg transition-colors text-sm pointer-events-none">
                                    Xem danh sách đề
                                </button>
                            </div>
                        </div>

                        <!-- 3. Card Chuyển tới Đề thi Trường/Sở -->
                        <div onclick="switchView('exam-school-list')" class="bg-white rounded-2xl shadow-sm border-2 border-blue-200 hover:border-blue-400 overflow-hidden hover:shadow-md active:scale-95 transition-all duration-200 home-card cursor-pointer flex flex-col h-full">
                            <div class="home-card-top home-card-top-thpt h-40 flex items-center justify-center relative overflow-hidden">
                                <i class="fa-solid fa-school watermark"></i>
                                <span class="title text-4xl font-extrabold z-10">THPT & SỞ GD</span>
                            </div>
                            <div class="home-card-body p-6 flex flex-col flex-1">
                                <span class="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-[10px] font-bold rounded mb-3 w-max uppercase tracking-wider">
                                    <i class="fa-solid fa-school mr-1"></i> THI THỬ 2026
                                </span>
                                <h4 class="font-bold text-navy text-lg leading-tight mb-2">Đề thi Trường/Sở</h4>
                                <p class="text-xs text-gray-500 mb-3 flex-1">Tổng hợp đề thi thử bám sát cấu trúc mới của Bộ GD&ĐT</p>
                                <span id="home-meta-thpt" class="home-card-meta text-blue-700"></span>
                                <button class="w-full py-2.5 bg-blue-50 hover:bg-blue-100 text-blue-800 font-bold rounded-lg transition-colors text-sm pointer-events-none">
                                    Xem danh sách đề
                                </button>
                            </div>
                        </div>

                        <!-- 4. Card Chuyển tới Phòng Thực chiến Socket -->
                        <div onclick="switchView('realtime-exam')" class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md active:scale-95 transition-all duration-200 home-card cursor-pointer flex flex-col h-full">
                            <div class="home-card-top home-card-top-rt h-40 flex items-center justify-center relative overflow-hidden">
                                <i class="fa-solid fa-bolt watermark"></i>
                                <span class="title text-4xl font-extrabold z-10">Thực Chiến</span>
                            </div>
                            <div class="home-card-body p-6 flex flex-col flex-1">
                                <span class="inline-block px-3 py-1 bg-orange-100 text-orange-800 text-[10px] font-bold rounded mb-3 w-max uppercase tracking-wider"><i class="fa-solid fa-users mr-1"></i> MULTIPLAYER</span>
                                <h4 class="font-bold text-navy text-lg leading-tight mb-2">Phòng Thi Trực Tiếp</h4>
                                <p class="text-xs text-gray-500 mb-3 flex-1">Thi đấu Real-time cùng bạn bè</p>
                                <span id="home-meta-rt" class="home-card-meta text-orange-700"></span>
                                <button class="w-full py-2.5 bg-orange-50 hover:bg-orange-100 text-orange-900 font-bold rounded-lg transition-colors text-sm pointer-events-none">Vào Phòng Ngay</button>
                            </div>
                        </div>
                    </div>
                    <div id="home-continue"></div>
                    <!-- KHÓA HỌC TRÊN TRANG CHỦ -->
                    <div class="mt-9 mb-4 flex justify-between items-end">
                        <div>
                            <h3 class="home-section-title text-2xl font-extrabold text-navy">Khóa học của tôi</h3>
                            <p class="text-gray-500 text-sm mt-1">Học nền tảng, tổng ôn và luyện đề theo từng kỳ thi.</p>
                        </div>
                    </div>

                    <div class="home-card-grid grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div onclick="switchView('course-tsa-list')" class="home-card home-course-card bg-white rounded-2xl shadow-sm border-2 border-purple-200 hover:border-purple-400 hover:shadow-md active:scale-95 transition-all duration-200">
                            <div class="home-course-icon bg-purple-50 text-purple-700"><i class="fa-solid fa-brain"></i></div>
                            <div class="min-w-0">
                                <span class="inline-block px-2.5 py-1 bg-purple-100 text-purple-800 text-[10px] font-bold rounded mb-2 w-max uppercase tracking-wider">Khóa học TSA</span>
                                <h4 class="font-extrabold text-navy">Đánh giá tư duy</h4>
                                <p class="text-gray-500">Tư duy Toán học, Tư duy Khoa học và Tư duy Đọc hiểu.</p>
                                <span id="home-meta-course-tsa" class="home-card-meta text-purple-700"></span>
                                <span class="home-course-link text-purple-700">Vào khóa học <i class="fa-solid fa-arrow-right"></i></span>
                            </div>
                        </div>

                        <div onclick="switchView('course-hsa-list')" class="home-card home-course-card bg-white rounded-2xl shadow-sm border-2 border-emerald-200 hover:border-emerald-400 hover:shadow-md active:scale-95 transition-all duration-200">
                            <div class="home-course-icon bg-emerald-50 text-emerald-700"><i class="fa-solid fa-graduation-cap"></i></div>
                            <div class="min-w-0">
                                <span class="inline-block px-2.5 py-1 bg-emerald-100 text-emerald-800 text-[10px] font-bold rounded mb-2 w-max uppercase tracking-wider">Khóa học HSA</span>
                                <h4 class="font-extrabold text-navy">Đánh giá năng lực</h4>
                                <p class="text-gray-500">Định lượng, Định tính và Khoa học theo cấu trúc HSA.</p>
                                <span id="home-meta-course-hsa" class="home-card-meta text-emerald-700"></span>
                                <span class="home-course-link text-emerald-700">Vào khóa học <i class="fa-solid fa-arrow-right"></i></span>
                            </div>
                        </div>

                        <div onclick="switchView('course-thpt-list')" class="home-card home-course-card bg-white rounded-2xl shadow-sm border-2 border-blue-200 hover:border-blue-400 hover:shadow-md active:scale-95 transition-all duration-200">
                            <div class="home-course-icon bg-blue-50 text-blue-700"><i class="fa-solid fa-school"></i></div>
                            <div class="min-w-0">
                                <span class="inline-block px-2.5 py-1 bg-blue-100 text-blue-800 text-[10px] font-bold rounded mb-2 w-max uppercase tracking-wider">Khóa học THPT</span>
                                <h4 class="font-extrabold text-navy">Ôn thi tốt nghiệp THPT</h4>
                                <p class="text-gray-500">Toán học, Vật lí, Hóa học và Sinh học lớp 12.</p>
                                <span id="home-meta-course-thpt" class="home-card-meta text-blue-700"></span>
                                <span class="home-course-link text-blue-700">Vào khóa học <i class="fa-solid fa-arrow-right"></i></span>
                            </div>
                        </div>
                    </div>

                    </div>
                </div>
<!-- 2.2 DANH SÁCH ĐỀ THI LÝ THUYẾT (Solo TSA) -->
                <div id="view-exam-list" class="hidden max-w-6xl mx-auto">
                    <div class="mb-6">
                        <h2 class="text-2xl font-extrabold text-navy">Kỳ thi Đánh giá tư duy TSA</h2>
                        <p class="text-gray-500 mt-1">Luyện tập với các đề thi chuẩn cấu trúc mới nhất.</p>
                    </div>
                    <!-- Thanh chuyển Tab 4 phần TSA -->
                    <div class="flex flex-wrap gap-2 mb-8 bg-white p-2 rounded-xl shadow-sm border border-gray-100 w-max max-w-full">
                        <button onclick="filterTSA('math')" id="tab-tsa-math" class="tsa-tab px-6 py-2.5 rounded-lg font-bold text-sm bg-purple-50 text-purple-700 transition-colors">Tư duy Toán học</button>
                        <button onclick="filterTSA('reading')" id="tab-tsa-reading" class="tsa-tab px-6 py-2.5 rounded-lg font-bold text-sm text-gray-500 hover:bg-gray-50 transition-colors">Tư duy Đọc hiểu</button>
                        <button onclick="filterTSA('science')" id="tab-tsa-science" class="tsa-tab px-6 py-2.5 rounded-lg font-bold text-sm text-gray-500 hover:bg-gray-50 transition-colors">Tư duy Khoa học</button>
                        <button onclick="filterTSA('comprehensive')" id="tab-tsa-comprehensive" class="tsa-tab px-6 py-2.5 rounded-lg font-bold text-sm text-gray-500 hover:bg-gray-50 transition-colors">Đề Tổng hợp</button>
                    </div>
                    <div id="tsa-exam-container" class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"></div>
                </div>
                <!-- 2.2B DANH SÁCH ĐỀ THI HSA (4 PHẦN) -->
<div id="view-exam-hsa-list" class="hidden max-w-6xl mx-auto">
    <div class="mb-6">
        <h2 class="text-2xl font-extrabold text-navy">Kỳ thi Đánh giá năng lực HSA (ĐHQG Hà Nội)</h2>
        <p class="text-gray-500 mt-1">Luyện tập đầy đủ 3 phần thi thành phần và đề tổng hợp chuẩn cấu trúc mới nhất.</p>
    </div>
    <!-- Thanh chuyển Tab 4 phần HSA -->
    <div class="flex flex-wrap gap-2 mb-8 bg-white p-2 rounded-xl shadow-sm border border-gray-100 w-max max-w-full">
        <button onclick="filterHSA('math')" id="tab-hsa-math" class="hsa-tab px-6 py-2.5 rounded-lg font-bold text-sm bg-emerald-50 text-emerald-700 transition-colors">
            Tư duy Định lượng (Toán)
        </button>
        <button onclick="filterHSA('language')" id="tab-hsa-language" class="hsa-tab px-6 py-2.5 rounded-lg font-bold text-sm text-gray-500 hover:bg-gray-50 transition-colors">
            Tư duy Định tính (Văn)
        </button>
        <button onclick="filterHSA('science')" id="tab-hsa-science" class="hsa-tab px-6 py-2.5 rounded-lg font-bold text-sm text-gray-500 hover:bg-gray-50 transition-colors">
            Khoa học & Tiếng Anh
        </button>
        <button onclick="filterHSA('comprehensive')" id="tab-hsa-comprehensive" class="hsa-tab px-6 py-2.5 rounded-lg font-bold text-sm text-gray-500 hover:bg-gray-50 transition-colors">
            Đề Tổng hợp HSA
        </button>
    </div>
    <div id="hsa-exam-container" class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"></div>
</div>

                <!-- 2.3 DANH SÁCH ĐỀ THI TRƯỜNG/SỞ -->
                <div id="view-exam-school-list" class="hidden max-w-6xl mx-auto">
                    <div class="mb-6">
                        <h2 class="text-2xl font-extrabold text-navy">Kỳ thi thử THPT & Sở Giáo dục</h2>
                        <p class="text-gray-500 mt-1">Luyện tập với các đề thi chuẩn cấu trúc 2026 từ các trường chuyên trên cả nước.</p>
                    </div>
                    <!-- Thanh chuyển Tab 4 môn -->
                    <div class="flex flex-wrap gap-2 mb-8 bg-white p-2 rounded-xl shadow-sm border border-gray-100 w-max max-w-full">
                        <button onclick="filterTHPT('math')" id="tab-math" class="thpt-tab px-6 py-2.5 rounded-lg font-bold text-sm bg-blue-50 text-blue-700 transition-colors">Toán học</button>
                        <button onclick="filterTHPT('physics')" id="tab-physics" class="thpt-tab px-6 py-2.5 rounded-lg font-bold text-sm text-gray-500 hover:bg-gray-50 transition-colors">Vật lý</button>
                        <button onclick="filterTHPT('chemistry')" id="tab-chemistry" class="thpt-tab px-6 py-2.5 rounded-lg font-bold text-sm text-gray-500 hover:bg-gray-50 transition-colors">Hóa học</button>
                        <button onclick="filterTHPT('biology')" id="tab-biology" class="thpt-tab px-6 py-2.5 rounded-lg font-bold text-sm text-gray-500 hover:bg-gray-50 transition-colors">Sinh học</button>
                    </div>
                    <div id="thpt-exam-container" class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"></div>
                </div>

                <!-- 2.3B DANH SÁCH KHÓA HỌC TSA -->
                <div id="view-course-tsa-list" class="hidden max-w-6xl mx-auto">
                    <div class="mb-6">
                        <h2 class="text-2xl font-extrabold text-navy">Khóa học TSA</h2>
                        <p class="text-gray-500 mt-1" id="course-tsa-subtitle">Chọn một trong 3 phần thi để xem lộ trình học.</p>
                    </div>
                    <div id="course-tsa-container"></div>
                </div>
                <!-- 2.3C DANH SÁCH KHÓA HỌC HSA -->
                <div id="view-course-hsa-list" class="hidden max-w-6xl mx-auto">
                    <div class="mb-6">
                        <h2 class="text-2xl font-extrabold text-navy">Khóa học HSA</h2>
                        <p class="text-gray-500 mt-1">Các khóa học Đánh giá năng lực HSA (ĐHQG Hà Nội) của VLCM.</p>
                    </div>
                    <div id="course-hsa-container" class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"></div>
                </div>
                <!-- 2.3D DANH SÁCH KHÓA HỌC THPT -->
                <div id="view-course-thpt-list" class="hidden max-w-6xl mx-auto">
                    <div class="mb-6">
                        <h2 class="text-2xl font-extrabold text-navy">Khóa học THPT</h2>
                        <p class="text-gray-500 mt-1">Các khóa học THPT &amp; ôn thi tốt nghiệp của VLCM.</p>
                    </div>
                    <div id="course-thpt-container" class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"></div>
                </div>

                <!-- 2.4 PHÒNG THI TRỰC TIẾP (SOCKET.IO / GIẢ LẬP ĐẤU TRỰC TIẾP) -->
                <div id="view-realtime-exam" class="hidden h-full flex-col">
                    <div class="mb-6 flex flex-wrap justify-between items-center shrink-0 gap-4">
                        <div>
                            <h1 class="text-2xl font-extrabold text-navy">Phòng Thực Chiến 🔴</h1>
                            <p class="text-gray-500 text-sm mt-1">Thi đấu tốc độ trực tiếp cùng các học viên khác.</p>
                        </div>
                        <div class="flex gap-3 items-center">
                            <span id="room-status" class="px-4 py-2 bg-yellow-100 text-yellow-700 font-bold rounded-lg text-sm flex items-center gap-2">
                                <i class="fa-solid fa-circle-play"></i> Sẵn sàng ghép trận
                            </span>
                            <button id="btn-start-exam" onclick="startRealtimeExam()" class="px-5 py-2.5 bg-custom-red text-white font-bold rounded-lg shadow hover:bg-red-800 transition text-sm">
                                Bắt đầu thi đấu
                            </button>
                            <button id="btn-rt-leave-playing" onclick="leaveRtRoom(false)" class="hidden px-5 py-2.5 rounded-lg border border-white/20 text-slate-200 font-bold text-sm hover:bg-white/10 transition">
                                Rời phòng
                            </button>
                        </div>
                    </div>

                    <div class="flex flex-col lg:flex-row gap-6 flex-1 min-h-0">
                        <div class="flex-1 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-10 flex flex-col overflow-y-auto">
                            <div id="rt-exam-waiting" class="flex-1 flex flex-col overflow-y-auto">
                                <!-- SẢNH CHỜ: TẠO / VÀO PHÒNG -->
                                <div id="rt-lobby" class="flex-1 flex flex-col">
                                    <div class="text-center mb-6">
                                        <div class="w-20 h-20 rounded-full flex items-center justify-center mb-3 mx-auto" style="background: rgba(220, 38, 38, 0.15);">
                                            <i class="fa-solid fa-stopwatch text-3xl text-red-400"></i>
                                        </div>
                                        <h2 class="text-2xl font-bold text-white">Đấu Trường Tốc Độ!</h2>
                                        <p class="text-sm mt-1 max-w-lg mx-auto" style="color: #94a3b8;">Chọn môn, thời gian và số câu, tạo phòng rồi rủ bạn bè vào solo — đề giống nhau cho mọi người trong phòng.</p>
                                    </div>
                                    <div class="rt-room-card rounded-2xl p-5 mb-5">
                                        <div class="flex flex-wrap items-start justify-between gap-3 mb-4">
                                            <div>
                                                <h3 class="font-bold text-white flex items-center gap-2"><i class="fa-solid fa-gear text-amber-400"></i> Cài đặt trận đấu</h3>
                                                <p class="text-xs mt-1" style="color: #94a3b8;">Áp dụng khi bạn tạo phòng mới hoặc đấu nhanh với Bot. Nếu vào phòng của bạn bè, trận đấu dùng cài đặt của chủ phòng.</p>
                                            </div>
                                            <span class="text-xs font-extrabold px-3 py-1.5 rounded-full bg-red-500/15 text-red-300 border border-red-400/25">Trả lời xong vẫn chờ hết giờ</span>
                                        </div>
                                        <div class="grid grid-cols-1 xl:grid-cols-[230px_1fr_190px] gap-5">
                                            <div>
                                                <label for="rt-subject" class="block text-sm font-bold text-slate-200 mb-2">Môn học</label>
                                                <select id="rt-subject" onchange="setRtSubject(this.value)" class="rt-input w-full px-3 py-2.5 rounded-lg text-sm font-bold">
                                                    <option value="all">Tất cả môn</option>
                                                    <option value="math">Toán học</option>
                                                    <option value="science">Khoa học TSA/HSA</option>
                                                    <option value="language">Đọc hiểu / Ngữ văn</option>
                                                    <option value="physics">Vật lí</option>
                                                    <option value="chemistry">Hóa học</option>
                                                    <option value="biology">Sinh học</option>
                                                </select>
                                                <p id="rt-subject-pool-note" class="text-xs mt-1.5" style="color: #94a3b8;"></p>
                                            </div>
                                            <div>
                                                <p class="text-sm font-bold text-slate-200 mb-2">Thời gian cho mỗi câu</p>
                                                <div class="grid grid-cols-2 sm:grid-cols-4 gap-2" role="group" aria-label="Thời gian cho mỗi câu">
                                                    <button type="button" class="rt-time-option active" data-rt-time="15" onclick="setRtQuestionTime(15)">15 giây</button>
                                                    <button type="button" class="rt-time-option" data-rt-time="30" onclick="setRtQuestionTime(30)">30 giây</button>
                                                    <button type="button" class="rt-time-option" data-rt-time="60" onclick="setRtQuestionTime(60)">1 phút</button>
                                                    <button type="button" class="rt-time-option" data-rt-time="90" onclick="setRtQuestionTime(90)">1 phút 30 giây</button>
                                                </div>
                                            </div>
                                            <div>
                                                <label for="rt-question-count" class="block text-sm font-bold text-slate-200 mb-2">Số câu hỏi</label>
                                                <input id="rt-question-count" type="number" min="1" max="100" step="1" value="5" inputmode="numeric" onchange="saveRtSettingsFromLobby(false)" class="rt-input w-full px-3 py-2.5 rounded-lg text-sm font-bold">
                                                <p id="rt-question-count-note" class="text-xs mt-1.5" style="color: #94a3b8;">Nhập từ 1 đến 100 câu.</p>
                                            </div>
                                        </div>
                                        <p class="text-xs mt-4 flex items-start gap-2" style="color: #94a3b8;"><i class="fa-solid fa-hourglass-half text-amber-400 mt-0.5"></i><span>Sau khi chọn đáp án, đáp án sẽ bị khóa và hệ thống chỉ chuyển sang câu tiếp theo khi đồng hồ của câu hiện tại chạy hết.</span></p>
                                    </div>
                                    <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                                        <div class="rt-room-card rounded-2xl p-5">
                                            <h3 class="font-bold text-white mb-1 flex items-center gap-2"><i class="fa-solid fa-plus text-red-400"></i> Tạo phòng mới</h3>
                                            <p class="text-xs mb-4" style="color: #94a3b8;">Bạn làm chủ phòng, bấm bắt đầu khi đủ người.</p>
                                            <form onsubmit="createRtRoom(event)" class="space-y-3">
                                                <input id="rt-room-name" type="text" required placeholder="Tên phòng, VD: Phòng TSA 12A1" class="rt-input w-full px-3 py-2.5 rounded-lg text-sm">
                                                <input id="rt-room-password" type="text" placeholder="Mật khẩu phòng (không bắt buộc)" class="rt-input w-full px-3 py-2.5 rounded-lg text-sm">
                                                <button type="submit" class="w-full py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg text-sm">Tạo phòng</button>
                                            </form>
                                        </div>
                                        <div class="rt-room-card rounded-2xl p-5">
                                            <h3 class="font-bold text-white mb-1 flex items-center gap-2"><i class="fa-solid fa-right-to-bracket text-emerald-400"></i> Vào phòng</h3>
                                            <p class="text-xs mb-4" style="color: #94a3b8;">Nhập mã phòng bạn bè gửi cho bạn.</p>
                                            <form onsubmit="joinRtRoomByForm(event)" class="space-y-3">
                                                <input id="rt-join-code" type="text" required placeholder="Mã phòng, VD: K7P2Q9" class="rt-input w-full px-3 py-2.5 rounded-lg text-sm uppercase">
                                                <input id="rt-join-password" type="text" placeholder="Mật khẩu phòng (nếu có)" class="rt-input w-full px-3 py-2.5 rounded-lg text-sm">
                                                <button type="submit" class="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-sm">Vào phòng</button>
                                            </form>
                                        </div>
                                    </div>
                                    <div class="mt-6">
                                        <div class="flex items-center justify-between mb-3">
                                            <h3 class="font-bold text-white">Phòng đang mở</h3>
                                            <button type="button" onclick="refreshOpenRooms()" class="text-xs font-bold px-3 py-1.5 rounded-lg border border-white/15 text-slate-200 hover:bg-white/10">Làm mới</button>
                                        </div>
                                        <div id="rt-open-rooms" class="space-y-2">
                                            <p class="text-sm" style="color: #94a3b8;">Đang tải danh sách phòng...</p>
                                        </div>
                                        <button type="button" onclick="startRealtimeExam()" class="mt-5 w-full py-2.5 rounded-lg border border-white/15 text-slate-200 font-bold text-sm hover:bg-white/10">Hoặc đấu nhanh với Bot (như trước đây)</button>
                                    </div>
                                </div>
                                <!-- TRONG PHÒNG: CHỜ BẮT ĐẦU -->
                                <div id="rt-room-waiting" class="hidden flex-1 flex flex-col items-center text-center">
                                    <p class="text-xs font-bold uppercase tracking-widest" style="color: #94a3b8;">Mã phòng của bạn</p>
                                    <div class="flex items-center gap-3 mt-2">
                                        <span id="rt-room-code-big" class="text-4xl font-black tracking-[0.2em] text-white font-mono">------</span>
                                        <button type="button" onclick="copyRtRoomCode()" class="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-bold"><i class="fa-regular fa-copy"></i> Sao chép</button>
                                    </div>
                                    <p id="rt-room-name-big" class="font-bold text-slate-200 mt-2"></p>
                                    <p id="rt-room-settings" class="text-sm font-bold mt-2 px-4 py-2 rounded-full border border-white/10" style="color:#fcd34d;background-color:#0e1d38;"></p>
                                    <p class="text-sm mt-3" style="color: #94a3b8;">Gửi mã phòng (và mật khẩu nếu có) cho bạn bè để họ vào phòng.</p>
                                    <div class="w-full max-w-md mt-6 text-left">
                                        <h3 class="font-bold text-white mb-2">Người chơi trong phòng (<span id="rt-room-count">0</span>)</h3>
                                        <ul id="rt-room-players" class="space-y-2"></ul>
                                    </div>
                                    <div class="mt-6 flex flex-wrap gap-3 justify-center">
                                        <button id="btn-rt-host-start" type="button" onclick="hostStartRtRoom()" class="hidden px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg text-sm">Bắt đầu thi đấu</button>
                                        <button id="btn-rt-leave" type="button" onclick="leaveRtRoom(false)" class="px-6 py-2.5 rounded-lg border border-white/15 text-slate-200 font-bold text-sm hover:bg-white/10">Rời phòng</button>
                                        <button id="btn-rt-disband" type="button" onclick="leaveRtRoom(true)" class="hidden px-6 py-2.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-white font-bold text-sm">Giải tán phòng</button>
                                    </div>
                                    <p id="rt-room-wait-note" class="text-sm mt-4 hidden" style="color: #94a3b8;">Đang chờ chủ phòng bấm bắt đầu...</p>
                                </div>
                            </div>

                            <div id="rt-exam-content" class="hidden flex-1 flex flex-col">
                                <div class="flex justify-between items-center mb-3">
                                    <span id="rt-question-progress" class="text-xs font-extrabold uppercase tracking-wider px-3 py-1 bg-orange-100 text-orange-700 rounded-full">Câu 1/5</span>
                                    <span id="rt-question-timer" class="text-sm font-black text-custom-red font-mono">15s</span>
                                </div>
                                <div class="rt-timebar-track mb-4"><div id="rt-question-timebar" class="rt-timebar"></div></div>
                                <div id="rt-live-question-text" class="text-lg font-bold text-navy mb-4 leading-relaxed"></div>
                                <p id="rt-answer-status" class="text-sm font-bold mb-4" style="color:#94a3b8;">Chọn một đáp án. Trả lời xong vẫn phải chờ hết thời gian của câu này.</p>
                                <div id="rt-live-options" class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-auto"></div>
                            </div>
                        </div>

                        <div class="w-full lg:w-80 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col shrink-0">
                            <h3 class="text-lg font-bold text-navy mb-4 border-b border-gray-100 pb-2 flex justify-between items-center">
                                <span>Bảng xếp hạng Trực tiếp</span>
                                <i class="fa-solid fa-trophy text-yellow-500"></i>
                            </h3>
                            <ul id="rt-live-leaderboard" class="space-y-3 overflow-y-auto flex-1">
                                <li class="text-center text-gray-400 text-sm py-4">Nhấn "Bắt đầu thi đấu" để vào bảng xếp hạng...</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <!-- 2.5 TÀI LIỆU -->
                <div id="view-documents" class="hidden max-w-6xl mx-auto">
                    <div class="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
                        <div>
                            <h1 class="text-2xl font-extrabold text-white">TÀI LIỆU</h1>
                            <p class="text-sm mt-1" style="color: #94a3b8;">Thư viện đề thi PDF &amp; ghi chú của bạn.</p>
                        </div>
                        <div class="relative w-full md:w-72">
                            <input id="doc-search" type="text" oninput="renderDocs()" placeholder="Tìm kiếm tài liệu..." class="doc-input w-full pl-4 pr-10 py-2.5 rounded-full text-sm focus:outline-none">
                            <i class="fa-solid fa-magnifying-glass absolute right-4 top-1/2 -translate-y-1/2" style="color: #94a3b8;"></i>
                        </div>
                    </div>
                    <div class="flex flex-col lg:flex-row gap-6 items-start">
                        <aside class="w-full lg:w-64 shrink-0 space-y-6">
                            <div>
                                <h3 class="font-extrabold text-white mb-3">Danh mục</h3>
                                <div class="space-y-2" id="doc-categories">
                                    <button type="button" onclick="setDocCategory('all')" data-cat="all" class="doc-cat active">
                                        <span class="flex items-center gap-2.5"><i class="fa-solid fa-layer-group text-red-400"></i> Tất cả tài liệu</span>
                                        <span class="doc-count" id="doc-count-all">0</span>
                                    </button>
                                    <button type="button" onclick="setDocCategory('TSA')" data-cat="TSA" class="doc-cat">
                                        <span class="flex items-center gap-2.5"><i class="fa-solid fa-file-pen text-purple-400"></i> Tài liệu TSA</span>
                                        <span class="doc-count" id="doc-count-TSA">0</span>
                                    </button>
                                    <button type="button" onclick="setDocCategory('HSA')" data-cat="HSA" class="doc-cat">
                                        <span class="flex items-center gap-2.5"><i class="fa-solid fa-compass-drafting text-emerald-400"></i> Tài liệu HSA</span>
                                        <span class="doc-count" id="doc-count-HSA">0</span>
                                    </button>
                                    <button type="button" onclick="setDocCategory('THPT')" data-cat="THPT" class="doc-cat">
                                        <span class="flex items-center gap-2.5"><i class="fa-solid fa-graduation-cap text-blue-400"></i> Tài liệu THPT</span>
                                        <span class="doc-count" id="doc-count-THPT">0</span>
                                    </button>
                                </div>
                            </div>
                            <div id="doc-admin-form" class="doc-card rounded-2xl p-5 hidden">
                                <h3 class="font-bold text-white mb-4"><i class="fa-solid fa-chalkboard-user mr-1.5"></i>Phần của cô giáo — Đăng tài liệu</h3>
                                <form onsubmit="addDocument(event)" class="space-y-3">
                                    <input id="doc-title" type="text" required placeholder="Tên tài liệu..." class="doc-input w-full px-3 py-2.5 rounded-lg text-sm">
                                    <select id="doc-category" class="doc-input w-full px-3 py-2.5 rounded-lg text-sm">
                                        <option value="TSA">Tài liệu TSA</option>
                                        <option value="HSA">Tài liệu HSA</option>
                                        <option value="THPT">Tài liệu THPT</option>
                                    </select>
                                    <input id="doc-link" type="text" required placeholder="Tên file PDF trên GitHub, VD: tai-lieu-tsa-01.pdf" class="doc-input w-full px-3 py-2.5 rounded-lg text-sm">
                                    <input id="doc-size" type="text" placeholder="Dung lượng, VD: 1.2 MB (không bắt buộc)" class="doc-input w-full px-3 py-2.5 rounded-lg text-sm">
                                    <button type="submit" class="w-full py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg shadow-md transition text-sm">Lưu tài liệu</button>
                                </form>
                                <p class="text-xs mt-3 leading-relaxed" style="color: #94a3b8;">Cô ném file PDF vào thư mục files trên GitHub (tên không dấu, VD: tai-lieu-tsa-01.pdf) rồi dán đúng tên file vào ô trên. Học viên chỉ xem và tải, không tự đăng được.</p>
                            </div>
                        </aside>
                        <div class="flex-1 w-full min-w-0">
                            <div id="doc-grid" class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5"></div>
                            <div id="doc-empty" class="hidden text-center py-16">
                                <div class="text-4xl mb-3">📄</div>
                                <p class="font-bold text-white">Không tìm thấy tài liệu nào.</p>
                                <p class="text-sm mt-1" style="color: #94a3b8;">Cô chưa đăng tài liệu ở mục này, các em chờ cô nhé.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- 2.7 LỊCH SỬ LÀM BÀI -->
                <div id="view-history" class="hidden max-w-6xl mx-auto">
                    <div class="mb-6">
                        <h1 class="text-2xl font-extrabold text-navy">Lịch sử làm bài</h1>
                        <p class="text-gray-500 mt-1">Chọn THPT, HSA hoặc TSA, rồi chọn môn/phần thi để xem lại bài làm gọn gàng hơn.</p>
                    </div>
                    <div id="exam-history-container">
                        <div class="text-center text-gray-400 font-medium py-10 mt-10">Đang tải dữ liệu...</div>
                    </div>
                </div>

                <!-- 2.6 CÀI ĐẶT -->
                <div id="view-settings" class="hidden max-w-4xl mx-auto">
                    <div class="mb-8">
                        <h1 class="text-2xl font-extrabold text-navy">Hồ sơ cá nhân</h1>
                        <p class="text-gray-500 mt-1">Cập nhật thông tin của bạn. Ảnh đại diện, nền và font chữ nằm ở mục <strong>Cài đặt trang web</strong> khi bấm vào tên ở góc trên.</p>
                    </div>

                    <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
                        <form onsubmit="saveSettings(event)">
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label class="block text-sm font-bold text-navy mb-2">Họ và tên</label>
                                    <input id="profile-name" type="text" required class="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm">
                                </div>
                                <div>
                                    <label class="block text-sm font-bold text-navy mb-2">Email</label>
                                    <input id="profile-email" type="email" disabled class="w-full px-3 py-2.5 bg-gray-100 border border-gray-200 rounded-lg text-gray-500 text-sm cursor-not-allowed">
                                </div>
                                <div>
                                    <label class="block text-sm font-bold text-navy mb-2">Ngày sinh</label>
                                    <input id="profile-dob" type="date" class="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm">
                                </div>
                                <div>
                                    <label class="block text-sm font-bold text-navy mb-2">Số điện thoại</label>
                                    <input id="profile-phone" type="tel" class="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm" placeholder="Ví dụ: 0912345678">
                                </div>
                                <div>
                                    <label class="block text-sm font-bold text-navy mb-2">Trường học</label>
                                    <input id="profile-school" type="text" class="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm" placeholder="Ví dụ: THPT...">
                                </div>
                                <div>
                                    <label class="block text-sm font-bold text-navy mb-2">Lớp</label>
                                    <input id="profile-class" type="text" class="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm" placeholder="Ví dụ: 12A1">
                                </div>
                            </div>
                            <div class="mt-8 flex justify-end">
                                <button type="submit" class="px-6 py-2.5 rounded-lg font-bold text-white bg-custom-red hover:bg-red-800 shadow-md text-sm">Lưu thay đổi</button>
                            </div>
                        </form>
                    </div>

                    <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 mt-6">
                        <h2 class="text-lg font-extrabold text-navy mb-1"><i class="fa-solid fa-lock text-blue-700 mr-1.5"></i>Đổi mật khẩu</h2>
                        <p class="text-sm text-gray-500 mb-5">Nhập mật khẩu hiện tại, rồi đặt mật khẩu mới từ 6 ký tự trở lên. Đổi xong bạn vẫn đăng nhập bình thường, lần sau dùng mật khẩu mới.</p>
                        <form onsubmit="changePassword(event)">
                            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div>
                                    <label class="block text-sm font-bold text-navy mb-2" for="change-pass-current">Mật khẩu hiện tại</label>
                                    <div class="relative">
                                        <input id="change-pass-current" type="password" required autocomplete="current-password" class="w-full px-3 py-2.5 pr-10 bg-gray-50 border border-gray-200 rounded-lg text-sm" placeholder="Mật khẩu đang dùng">
                                        <button type="button" onclick="toggleChangePasswordVisibility('change-pass-current', this)" class="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-700 px-1" aria-label="Hiện hoặc ẩn mật khẩu"><i class="fa-solid fa-eye"></i></button>
                                    </div>
                                </div>
                                <div>
                                    <label class="block text-sm font-bold text-navy mb-2" for="change-pass-new">Mật khẩu mới</label>
                                    <div class="relative">
                                        <input id="change-pass-new" type="password" required minlength="6" autocomplete="new-password" class="w-full px-3 py-2.5 pr-10 bg-gray-50 border border-gray-200 rounded-lg text-sm" placeholder="Ít nhất 6 ký tự">
                                        <button type="button" onclick="toggleChangePasswordVisibility('change-pass-new', this)" class="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-700 px-1" aria-label="Hiện hoặc ẩn mật khẩu"><i class="fa-solid fa-eye"></i></button>
                                    </div>
                                </div>
                                <div>
                                    <label class="block text-sm font-bold text-navy mb-2" for="change-pass-confirm">Nhập lại mật khẩu mới</label>
                                    <div class="relative">
                                        <input id="change-pass-confirm" type="password" required minlength="6" autocomplete="new-password" class="w-full px-3 py-2.5 pr-10 bg-gray-50 border border-gray-200 rounded-lg text-sm" placeholder="Gõ lại mật khẩu mới">
                                        <button type="button" onclick="toggleChangePasswordVisibility('change-pass-confirm', this)" class="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-700 px-1" aria-label="Hiện hoặc ẩn mật khẩu"><i class="fa-solid fa-eye"></i></button>
                                    </div>
                                </div>
                            </div>
                            <div class="mt-8 flex justify-end">
                                <button id="btn-change-password" type="submit" class="px-6 py-2.5 rounded-lg font-bold text-white bg-blue-700 hover:bg-blue-800 shadow-md text-sm"><i class="fa-solid fa-key mr-1.5"></i>Đổi mật khẩu</button>
                            </div>
                        </form>
                    </div>
                </div>

                <div id="toast-success" class="fixed bottom-6 right-6 bg-green-500 text-white px-5 py-3 rounded-lg shadow-lg transform translate-y-20 opacity-0 transition-all duration-300 flex items-center gap-3 z-50 pointer-events-none">
                    <i class="fa-solid fa-circle-check text-lg"></i>
                    <span id="toast-message" class="font-semibold text-sm">Thao tác thành công!</span>
                </div>
            </main>
        </div>



        <!-- Cài đặt trang web: avatar + nền + font -->
        <div id="modal-web-settings" class="story-modal hidden" role="dialog" aria-modal="true" aria-label="Cài đặt trang web" onclick="if(event.target===this) closeWebSettings()">
            <div class="story-create-card animate-view" style="width:min(520px,100%);max-height:92dvh;overflow-y:auto;">
                <div class="flex items-center justify-between gap-3 mb-1">
                    <h2 class="text-lg font-black"><i class="fa-solid fa-gear text-blue-700 mr-1.5"></i>Cài đặt trang web</h2>
                    <button type="button" onclick="closeWebSettings()" class="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600" aria-label="Đóng"><i class="fa-solid fa-xmark"></i></button>
                </div>
                <p class="text-sm text-slate-500 mb-5">Thay ảnh đại diện, nền và font chữ. Thay xong áp dụng ngay.</p>

                <h3 class="font-black mb-3">Ảnh đại diện</h3>
                <div class="flex items-center gap-4 mb-6">
                    <div id="quick-avatar-preview" class="w-20 h-20 rounded-full flex items-center justify-center text-white text-2xl font-black shrink-0 shadow-lg overflow-hidden" style="background-color:#1a365d;">U</div>
                    <div class="min-w-0">
                        <p id="quick-avatar-name" class="font-extrabold truncate">Người dùng</p>
                        <p id="quick-avatar-email" class="text-sm text-slate-500 mb-3 truncate">Học viên VLCM</p>
                        <div class="flex flex-wrap gap-2">
                            <label for="quick-avatar-input" class="px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold cursor-pointer shadow-sm">
                                <i class="fa-solid fa-camera mr-1.5"></i> Chọn ảnh mới
                            </label>
                            <button id="btn-quick-remove-avatar" type="button" onclick="removeAvatar()" class="hidden px-4 py-2.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 text-sm font-bold">Xóa ảnh</button>
                        </div>
                        <input id="quick-avatar-input" type="file" accept="image/png,image/jpeg,image/webp" class="hidden" onchange="handleAvatarUpload(event)">
                    </div>
                </div>

                <h3 class="font-black mb-1">Nền trang web</h3>
                <p class="text-sm text-slate-500 mb-3">Chọn nền sáng hoặc nền sang trọng xanh navy.</p>
                <div class="grid grid-cols-2 gap-3 mb-6">
                    <button type="button" class="theme-option theme-option-light" data-theme-option="light" onclick="setAppTheme('light')" aria-pressed="false">
                        <span class="theme-preview theme-preview-light block"></span>
                        <span class="flex items-center justify-between gap-2">
                            <span class="font-extrabold"><i class="fa-solid fa-sun text-amber-500 mr-1.5"></i>Nền sáng</span>
                            <i class="fa-solid fa-circle-check theme-check text-blue-600"></i>
                        </span>
                    </button>
                    <button type="button" class="theme-option theme-option-luxury active" data-theme-option="luxury" onclick="setAppTheme('luxury')" aria-pressed="true">
                        <span class="theme-preview theme-preview-luxury block"></span>
                        <span class="flex items-center justify-between gap-2">
                            <span class="font-extrabold"><i class="fa-solid fa-gem text-sky-300 mr-1.5"></i>Nền sang trọng</span>
                            <i class="fa-solid fa-circle-check theme-check text-sky-300"></i>
                        </span>
                    </button>
                </div>

                <h3 class="font-black mb-1">Font chữ</h3>
                <p class="text-sm text-slate-500 mb-3">Chọn font dễ đọc cho toàn bộ web.</p>
                <div class="grid grid-cols-1 gap-3">
                    <button type="button" class="font-option active" data-font-option="be-vietnam" onclick="setAppFont('be-vietnam')" aria-pressed="true">
                        <span class="flex items-center justify-between gap-2">
                            <span class="font-preview-be-vietnam font-extrabold">Be Vietnam Pro</span>
                            <i class="fa-solid fa-circle-check theme-check text-blue-600"></i>
                        </span>
                        <span class="font-preview-be-vietnam block text-sm mt-1">VLCM Học tập và luyện thi TSA · HSA · THPT</span>
                        <span class="font-option-desc block text-xs mt-1">Khuyên dùng: rõ, hiện đại, dấu tiếng Việt đẹp.</span>
                    </button>
                    <button type="button" class="font-option" data-font-option="inter" onclick="setAppFont('inter')" aria-pressed="false">
                        <span class="flex items-center justify-between gap-2">
                            <span class="font-preview-inter font-extrabold">Inter</span>
                            <i class="fa-solid fa-circle-check theme-check text-blue-600"></i>
                        </span>
                        <span class="font-preview-inter block text-sm mt-1">VLCM Học tập và luyện thi TSA · HSA · THPT</span>
                        <span class="font-option-desc block text-xs mt-1">Gọn, chuyên nghiệp, giống nhiều web học tập quốc tế.</span>
                    </button>
                    <button type="button" class="font-option" data-font-option="lexend" onclick="setAppFont('lexend')" aria-pressed="false">
                        <span class="flex items-center justify-between gap-2">
                            <span class="font-preview-lexend font-extrabold">Lexend</span>
                            <i class="fa-solid fa-circle-check theme-check text-blue-600"></i>
                        </span>
                        <span class="font-preview-lexend block text-sm mt-1">VLCM Học tập và luyện thi TSA · HSA · THPT</span>
                        <span class="font-option-desc block text-xs mt-1">Chữ thoáng, dễ đọc khi làm bài dài.</span>
                    </button>
                </div>
            </div>
        </div>

        <!-- Đăng story 12 giờ -->
        <div id="modal-create-story" class="story-modal hidden" role="dialog" aria-modal="true" aria-label="Đăng story">
            <div class="story-create-card animate-view">
                <div class="flex items-center justify-between gap-3 mb-1">
                    <h2 class="text-lg font-black">Đăng story</h2>
                    <button type="button" onclick="closeCreateStory()" class="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600" aria-label="Đóng"><i class="fa-solid fa-xmark"></i></button>
                </div>
                <p class="text-sm text-slate-500 mb-4">Story hiện cho mọi học viên trong <strong>12 giờ</strong>, sau đó tự biến mất.</p>
                <img id="story-create-preview" class="story-create-preview hidden" alt="Ảnh story sắp đăng">
                <div id="story-create-empty" class="story-create-preview flex flex-col items-center justify-center gap-3 text-white text-center px-6">
                    <i class="fa-regular fa-image text-4xl"></i>
                    <p class="font-extrabold">Chọn 1 ảnh để đăng story</p>
                </div>
                <input id="story-image-input" type="file" accept="image/png,image/jpeg,image/webp" class="hidden" onchange="handleStoryImage(this)">
                <label for="story-image-input" class="mt-4 flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-800 font-black cursor-pointer">
                    <i class="fa-solid fa-image"></i> Chọn ảnh
                </label>
                <input id="story-caption-input" type="text" maxlength="200" class="mt-3 w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm" placeholder="Viết chữ lên story (không bắt buộc)...">
                <button id="btn-submit-story" type="button" onclick="submitCommunityStory()" class="mt-4 w-full py-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-black shadow-md">
                    <i class="fa-solid fa-paper-plane mr-1.5"></i>Đăng story
                </button>
            </div>
        </div>

        <!-- Xem story -->
        <div id="modal-story-viewer" class="story-modal hidden" role="dialog" aria-modal="true" aria-label="Xem story" ontouchstart="storyTouchStart(event)" ontouchend="storyTouchEnd(event)">
            <button type="button" class="story-author-arrow prev" onclick="stepStoryAuthor(-1)" aria-label="Tin của người trước"><i class="fa-solid fa-chevron-left"></i></button>
            <div class="story-viewer-card animate-view">
                <img id="story-viewer-img" class="story-viewer-img" alt="Ảnh story">
                <div class="story-viewer-shade"></div>
                <button type="button" class="story-nav-zone" style="left:0;" onclick="stepStory(-1)" aria-label="Story trước"></button>
                <button type="button" class="story-nav-zone" style="right:0;" onclick="stepStory(1)" aria-label="Story tiếp theo"></button>
                <div id="story-progress" class="story-progress"></div>
                <div class="story-viewer-head">
                    <div id="story-viewer-avatar" class="story-viewer-avatar">V</div>
                    <div class="flex-1 min-w-0">
                        <p id="story-viewer-name" class="font-black truncate">Học viên VLCM</p>
                        <p id="story-viewer-time" class="text-xs font-bold text-blue-100"></p>
                    </div>
                    <button id="story-delete-btn" type="button" onclick="deleteCurrentStory()" class="story-icon-btn hidden" aria-label="Xóa story"><i class="fa-solid fa-trash"></i></button>
                    <button type="button" onclick="closeStoryViewer()" class="story-icon-btn" aria-label="Đóng story"><i class="fa-solid fa-xmark"></i></button>
                </div>
                <div class="story-viewer-foot">
                    <p id="story-viewer-caption" class="story-caption hidden"></p>
                    <button id="story-like-btn" type="button" onclick="toggleStoryLike()" class="story-like-btn"></button>
                </div>
            </div>
            <button type="button" class="story-author-arrow next" onclick="stepStoryAuthor(1)" aria-label="Tin của người tiếp theo"><i class="fa-solid fa-chevron-right"></i></button>
        </div>

        <!-- ================= THANH ĐIỀU HƯỚNG LIQUID GLASS DƯỚI CÙNG ================= -->
        <nav id="liquid-dock" aria-label="Điều hướng nhanh">
            <button type="button" class="dock-btn" data-dock="courses" onclick="toggleDockPopup('courses', event)" title="Khóa học của tôi">
                <i class="fa-solid fa-book-open text-amber-400"></i>
                <span class="dock-label">Khóa học</span>
            </button>
            <button type="button" class="dock-btn" data-dock="practice" onclick="toggleDockPopup('practice', event)" title="Phòng luyện thi">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-red-400">
                    <polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"></polyline>
                    <line x1="13" y1="19" x2="19" y2="13"></line>
                    <line x1="16" y1="16" x2="20" y2="20"></line>
                    <line x1="19" y1="21" x2="21" y2="19"></line>
                    <polyline points="12 9 18 3 21 3 21 6 15 12"></polyline>
                    <line x1="9" y1="12" x2="6.5" y2="14.5"></line>
                    <line x1="12" y1="15" x2="9.5" y2="17.5"></line>
                    <line x1="5" y1="13" x2="11" y2="19"></line>
                    <line x1="8" y1="16" x2="4" y2="20"></line>
                    <line x1="5" y1="21" x2="3" y2="19"></line>
                </svg>
                <span class="dock-label">Phòng luyện</span>
            </button>
            <button type="button" class="dock-btn" data-dock="realtime" onclick="dockGo('realtime-exam')" title="Phòng Thực Chiến">
                <i class="fa-solid fa-bolt text-orange-400"></i>
                <span class="dock-label">Thực chiến</span>
            </button>
            <button type="button" class="dock-btn" data-dock="documents" onclick="dockGo('documents')" title="Tài liệu học tập">
                <i class="fa-solid fa-folder-open text-sky-400"></i>
                <span class="dock-label">Tài liệu</span>
            </button>
            <button type="button" class="dock-btn" data-dock="settings" onclick="dockGo('settings')" title="Cài đặt tài khoản">
                <i class="fa-solid fa-gear text-slate-300"></i>
                <span class="dock-label">Cài đặt</span>
            </button>
        </nav>

        <!-- Hộp chọn nhanh Phòng luyện thi -->
        <div id="dock-popup-practice" class="dock-popup hidden">
            <button type="button" class="dock-popup-row" onclick="dockGo('exam-list')">
                <i class="fa-solid fa-file-pen text-purple-500"></i> Thư viện Đề thi TSA
            </button>
            <button type="button" class="dock-popup-row" onclick="dockGo('exam-hsa-list')">
                <i class="fa-solid fa-compass-drafting text-emerald-500"></i> Thư viện Đề thi HSA
            </button>
            <button type="button" class="dock-popup-row" onclick="dockGo('exam-school-list')">
                <i class="fa-solid fa-graduation-cap text-blue-500"></i> Đề thi Trường/Sở
            </button>
        </div>

        <!-- Hộp chọn nhanh Khóa học của tôi -->
        <div id="dock-popup-courses" class="dock-popup hidden">
            <button type="button" class="dock-popup-row" onclick="dockGo('course-tsa-list')">
                <i class="fa-solid fa-file-pen text-purple-500"></i> Khóa học TSA
            </button>
            <button type="button" class="dock-popup-row" onclick="dockGo('course-hsa-list')">
                <i class="fa-solid fa-compass-drafting text-emerald-500"></i> Khóa học HSA
            </button>
            <button type="button" class="dock-popup-row" onclick="dockGo('course-thpt-list')">
                <i class="fa-solid fa-graduation-cap text-blue-500"></i> Khóa học THPT
            </button>
        </div>
    </div>

    <!-- ================= 3. MODAL XÁC NHẬN VÀO THI SOLO ================= -->
    <div id="modal-confirm" class="hidden fixed inset-0 z-50 flex items-center justify-center">
        <div class="absolute inset-0 bg-[#fff5f5] opacity-90" style="background-image: radial-gradient(#fecdd3 1px, transparent 1px); background-size: 20px 20px;"></div>
        <div class="relative bg-white rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] w-full max-w-md p-8 md:p-10 border border-gray-100 z-10 mx-4">
            <div class="flex flex-col items-center mb-5">
                <img src="data:image/webp;base64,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" alt="VLCM Logo" class="h-20 object-contain">
                <p id="confirm-brand" class="mt-2 text-base font-black tracking-wide text-center" style="color:#1e3a8a;">VLCM - Kì thi Đánh Giá Tư Duy</p>
            </div>
            <h2 class="text-2xl font-bold text-center text-gray-800 mb-8">Xác nhận thông tin dự thi</h2>
            <div class="space-y-4 mb-8">
                <div class="flex items-center">
                    <div class="w-32 text-gray-500 text-sm flex items-center gap-2 shrink-0"><i class="fa-regular fa-user"></i> Họ tên</div>
                    <div class="font-bold text-gray-800" id="confirm-name">...</div>
                </div>
                <div class="flex items-start">
                    <div class="w-32 text-gray-500 text-sm flex items-center gap-2 shrink-0"><i class="fa-regular fa-file-lines"></i> Kíp thi</div>
                    <div class="font-bold text-gray-800" id="confirm-exam-name">...</div>
                </div>
                <div class="flex items-center">
                    <div class="w-32 text-gray-500 text-sm flex items-center gap-2 shrink-0"><i class="fa-regular fa-clock"></i> Thời gian</div>
                    <div class="font-bold text-gray-800" id="confirm-time">...</div>
                </div>
                <div class="flex items-center">
                    <div class="w-32 text-gray-500 text-sm flex items-center gap-2 shrink-0"><i class="fa-solid fa-list-ul"></i> Số câu hỏi</div>
                    <div class="font-bold text-gray-800" id="confirm-questions">...</div>
                </div>
            </div>
            <p class="text-sm text-gray-600 italic mb-6">Lưu ý: Hệ thống sẽ bắt đầu tính giờ ngay khi bạn nhấn Bắt đầu thi.</p>
            <button onclick="startActualExam()" class="w-full bg-[#b91c1c] hover:bg-red-800 text-white font-bold py-3.5 rounded-lg shadow-md transition-colors flex justify-center items-center gap-2 mb-4">
                <i class="fa-regular fa-circle-play"></i> Bắt đầu thi
            </button>
            <div class="flex justify-between items-center text-sm text-[#b91c1c] font-semibold">
                <button onclick="closeConfirmModal()" class="hover:underline flex items-center gap-1"><i class="fa-solid fa-arrow-left"></i> Quay lại</button>
            </div>
        </div>
    </div>

    <!-- ================= 3.5 NHẬP MÃ VIP ================= -->
    <div id="modal-vip-code" class="hidden fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4" onclick="if(event.target === this) closeVipCodeModal()">
        <div class="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 relative">
            <button onclick="closeVipCodeModal()" class="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors" title="Đóng">
                <i class="fa-solid fa-xmark"></i>
            </button>
            <div class="flex justify-center mb-4">
                <div class="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center text-amber-500 text-3xl">
                    <i class="fa-solid fa-crown"></i>
                </div>
            </div>
            <h2 class="text-2xl font-bold text-center text-gray-800 mb-2">Nhập mã VIP</h2>
            <p id="vip-code-desc" class="text-sm text-gray-500 text-center mb-6">Nhập mã do VLCM cung cấp để mở khóa phòng luyện hoặc khóa học của bạn.</p>
            <div id="vip-code-unlocked-box" class="hidden mb-6 p-4 bg-amber-50 border border-amber-200 rounded-xl text-center">
                <p class="text-amber-700 font-bold"><i class="fa-solid fa-circle-check"></i> Tài khoản của bạn đã là VIP</p>
                <p id="vip-code-unlocked-scopes" class="text-sm text-amber-600 mt-1"></p>
            </div>
            <div id="vip-code-form">
                <label class="block text-sm font-bold text-navy mb-2">Mã VIP</label>
                <input id="vip-code-input" type="text" autocomplete="off" placeholder="VD: VLCMVIP2026"
                    onkeydown="if(event.key === 'Enter') submitVipCode()"
                    class="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-amber-400 focus:bg-white text-sm font-bold tracking-wider uppercase placeholder:normal-case placeholder:font-normal">
                <p id="vip-code-error" class="hidden mt-3 p-3 bg-red-50 text-red-600 text-sm rounded-lg text-center font-semibold border border-red-200"></p>
                <button onclick="submitVipCode()" class="w-full py-3 mt-4 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl shadow-lg transition-all">
                    <i class="fa-solid fa-key"></i> Mở khóa VIP
                </button>
            </div>
            <button onclick="closeVipCodeModal()" class="w-full py-2.5 mt-3 text-sm font-semibold text-gray-500 hover:text-gray-700 transition-colors">Để sau</button>
        </div>
    </div>

    <!-- ================= 4. PHÒNG THI SOLO ================= -->
    <div id="view-active-exam" class="hidden fixed inset-0 bg-[#f8f9fa] z-50 flex flex-col">
        <header class="bg-white h-16 border-b border-gray-200 flex items-center justify-between px-6 shrink-0 shadow-sm z-20">
            <div class="flex items-center gap-3">
                <img src="https://i.postimg.cc/Qd9TqDh7/vlcm.png" alt="Logo" class="h-10 object-contain">
                <h1 class="text-base md:text-xl font-bold text-gray-900 truncate max-w-md md:max-w-2xl" id="active-exam-title">...</h1>
            </div>
            <button onclick="submitExam()" class="md:hidden px-4 py-1.5 bg-[#b91c1c] text-white text-sm font-bold rounded-lg shrink-0">Nộp bài</button>
        </header>
        <div id="exam-split-layout" class="flex-1 flex flex-col md:flex-row overflow-hidden p-4 md:p-6 gap-6 relative">
            <div class="flex-1 min-w-0 bg-white rounded-xl shadow-sm border border-gray-200 overflow-y-auto relative flex flex-col">
                <div class="watermark-bg" id="watermark-container"></div>
                <div id="exam-content-container" class="p-6 md:p-8 relative z-10 flex-1">
                    <!-- HTML danh sách câu hỏi -->
                </div>
            </div>
            <div class="exam-layout-resizer" data-resizer-for="exam-side-panel" tabindex="0" role="separator" aria-orientation="vertical" aria-label="Kéo sang trái hoặc phải để chỉnh độ rộng nội dung và danh sách câu hỏi" title="Kéo sang trái/phải để chỉnh độ rộng. Nhấp 2 lần để về mặc định.">
                <span class="exam-layout-resizer-grip"><i class="fa-solid fa-left-right"></i></span>
            </div>
            <div id="exam-side-panel" class="exam-side-panel w-full md:w-80 flex flex-col gap-6 shrink-0 max-h-60 md:max-h-full md:h-full">
                <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
                    <h3 class="font-bold text-gray-800 border-b border-gray-100 pb-3 mb-4 hidden md:block">Thông tin thí sinh</h3>
                    <div class="hidden md:flex items-center gap-2 mb-4 text-gray-700">
                        Họ tên: <span class="font-bold text-black" id="exam-student-name">...</span>
                    </div>
                    <div class="flex items-center justify-between">
                        <span class="text-gray-600 text-sm">Thời gian còn lại</span>
                        <span class="text-2xl font-black text-gray-900 font-mono tracking-wider" id="countdown-timer">00:00:00</span>
                    </div>
                </div>
                <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-5 flex-1 hidden md:flex flex-col overflow-hidden">
                    <h3 class="font-bold text-gray-800 text-sm text-center mb-3">Danh sách câu hỏi</h3>
                    <div class="flex flex-wrap justify-center gap-x-3 gap-y-2 text-[10px] text-gray-500 mb-2">
                        <div class="flex items-center gap-1"><div class="w-3 h-3 bg-gray-100 border border-gray-300 rounded-full"></div> Chưa làm</div>
                        <div class="flex items-center gap-1"><div class="w-3 h-3 bg-yellow-400 border border-yellow-500 rounded-full"></div> Đang làm dở</div>
                        <div class="flex items-center gap-1"><div class="w-3 h-3 bg-red-600 rounded-full"></div> Đã trả lời đủ</div>
                        <div class="flex items-center gap-1"><div class="question-legend-marked w-3 h-3 bg-gray-100 border border-gray-300 rounded-full"></div> Đánh dấu làm sau</div>
                    </div>
                    <p class="text-[11px] text-center text-gray-500 mb-4">Nhấp 2 lần vào ô số câu để đánh dấu hoặc bỏ đánh dấu làm sau.</p>
                    <div class="flex-1 overflow-y-auto pr-2 custom-scrollbar">
                        <div class="grid grid-cols-5 gap-3" id="question-grid"></div>
                    </div>
                    <div class="pt-4 mt-4 border-t border-gray-100">
                        <button onclick="submitExam()" class="w-full bg-[#b91c1c] hover:bg-red-800 text-white font-bold py-2.5 rounded-lg transition-colors">Nộp bài</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!-- ================= MODAL CÀI ĐẶT ĐẾM NGƯỢC NGÀY THI ================= -->
    <div id="modal-countdown" onclick="if(event.target === this) closeCountdownModal()" class="hidden fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
        <div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 border border-gray-100 animate-view">
            <div class="flex items-center justify-between mb-4">
                <div class="flex items-center gap-2.5">
                    <div class="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                        <i class="fa-solid fa-calendar-day"></i>
                    </div>
                    <h3 class="text-lg font-extrabold text-navy">Đếm ngược ngày thi</h3>
                </div>
                <button type="button" onclick="closeCountdownModal()" class="text-gray-400 hover:text-gray-600 w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center cursor-pointer">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </div>

            <div class="space-y-4 mb-6">
                <div>
                    <label for="input-countdown-name" class="block text-xs font-bold text-gray-600 uppercase mb-1.5">Tên kỳ thi</label>
                    <input id="input-countdown-name" type="text" maxlength="24" placeholder="VD: TSA Đợt 1, Thi THPT..."
                           class="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none text-sm font-medium text-gray-800">
                </div>
                <div>
                    <label for="input-countdown-date" class="block text-xs font-bold text-gray-600 uppercase mb-1.5">Ngày thi mục tiêu</label>
                    <input id="input-countdown-date" type="date"
                           class="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none text-sm font-medium text-gray-800">
                </div>
                <div>
                    <label for="input-countdown-time" class="block text-xs font-bold text-gray-600 uppercase mb-1.5">Giờ bắt đầu thi (nếu biết)</label>
                    <input id="input-countdown-time" type="time"
                           class="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none text-sm font-medium text-gray-800">
                    <p class="text-[11px] text-gray-400 mt-1.5">Để trống thì đếm ngược tới 00:00 ngày thi. Đồng hồ sẽ hiện cả ngày, giờ, phút và giây.</p>
                </div>
            </div>

            <div class="flex gap-3">
                <button type="button" onclick="closeCountdownModal()" class="flex-1 py-2.5 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl transition-colors text-sm cursor-pointer">
                    Hủy
                </button>
                <button type="button" onclick="saveCountdownSettings()" class="flex-1 py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition-colors text-sm cursor-pointer">
                    Lưu mục tiêu
                </button>
            </div>
        </div>
    </div>
<!-- ================= MODAL CHÚC MAY MẮN NGÀY THI ================= -->
    <div id="modal-exam-day-luck" onclick="if(event.target === this) closeExamDayLuckModal()" class="hidden fixed inset-0 z-[65] flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4" role="dialog" aria-modal="true" aria-labelledby="exam-day-luck-title">
        <div class="bg-white rounded-[28px] shadow-2xl w-full max-w-lg overflow-hidden border border-blue-100 animate-view">
            <div class="bg-gradient-to-r from-blue-700 via-blue-600 to-emerald-500 px-6 py-6 text-white text-center relative">
                <button type="button" onclick="closeExamDayLuckModal()" aria-label="Đóng" class="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition">
                    <i class="fa-solid fa-xmark"></i>
                </button>
                <div class="text-5xl mb-3">🍀</div>
                <h3 id="exam-day-luck-title" class="text-2xl font-black">Chúc em thi thật tốt!</h3>
                <p id="exam-day-luck-subtitle" class="text-sm text-blue-50 mt-1 font-semibold">Hôm nay là ngày thi rồi.</p>
            </div>
            <div class="px-6 py-6 text-gray-700 leading-relaxed text-[15px] space-y-4">
                <p id="exam-day-luck-greeting">Chúc em thật may mắn, bình tĩnh, tự tin và làm bài hết sức mình nhé.</p>
                <p>Nếu kết quả chưa được như em kỳ vọng thì cũng <b class="text-navy">đừng buồn</b>. Một kỳ thi không quyết định tất cả, phía trước vẫn còn rất nhiều cơ hội đang chờ em.</p>
                <p>Điều quan trọng nhất hôm nay là em hãy <b class="text-navy">cố gắng hết sức ở lần thi này</b>. Cô và VLCM luôn tin tưởng, đồng hành cùng em! 💙</p>
                <button type="button" onclick="closeExamDayLuckModal()" class="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-2xl shadow-lg transition-colors">
                    Em cảm ơn cô! Em sẵn sàng thi 💪
                </button>
            </div>
        </div>
    </div>
<!-- ================= MODAL THOÁT TOÀN MÀN HÌNH KHI ĐANG THI (ESC) ================= -->
    <div id="modal-exam-fullscreen-exit" class="hidden fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4" role="alertdialog" aria-modal="true" aria-labelledby="exam-fullscreen-exit-title">
        <div class="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 border border-gray-100 animate-view">
            <div class="flex flex-col items-center text-center">
                <div class="w-14 h-14 bg-amber-50 text-amber-600 rounded-full flex items-center justify-center text-2xl mb-4">
                    <i class="fa-solid fa-triangle-exclamation"></i>
                </div>
                <h3 id="exam-fullscreen-exit-title" class="text-xl font-extrabold text-navy mb-2">Bạn có chắc muốn nộp bài không?</h3>
                <p id="exam-fullscreen-exit-desc" class="text-sm text-gray-500 leading-relaxed mb-6">
                    Bạn vừa thoát khỏi chế độ toàn màn hình. Muốn tiếp tục làm bài, hãy bấm “Tiếp tục làm bài” để quay lại phòng thi. Chỉ khi bấm “Nộp bài” bạn mới thoát khỏi bài thi.
                </p>
            </div>
            <div class="flex flex-col sm:flex-row gap-3">
                <button type="button" onclick="continueExamAfterFullscreenExit()" class="flex-1 py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition-colors text-sm cursor-pointer">
                    Tiếp tục làm bài
                </button>
                <button type="button" onclick="submitExamFromFullscreenExit()" class="flex-1 py-3 px-4 bg-[#b91c1c] hover:bg-red-800 text-white font-bold rounded-xl shadow-md transition-colors text-sm cursor-pointer">
                    Nộp bài
                </button>
            </div>
        </div>
    </div>
<!-- ================= 4.5 MODAL XÁC NHẬN NỘP BÀI ================= -->
    <div id="modal-submit-confirm" onclick="if(event.target === this) closeSubmitModal()" class="hidden fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
        <div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 border border-gray-100 animate-view">
            <div class="flex flex-col items-center text-center">
                <div class="w-14 h-14 bg-red-50 text-custom-red rounded-full flex items-center justify-center text-2xl mb-4">
                    <i class="fa-solid fa-paper-plane"></i>
                </div>
                <h3 class="text-xl font-extrabold text-navy mb-2">Xác nhận nộp bài?</h3>
                <p id="submit-confirm-desc" class="text-sm text-gray-500 leading-relaxed mb-6">
                    Hệ thống sẽ kết thúc tính giờ và bắt đầu chấm điểm bài làm của bạn.
                </p>
            </div>
            <div class="flex gap-3">
                <button type="button" onclick="closeSubmitModal()" class="flex-1 py-2.5 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl transition-colors text-sm cursor-pointer">
                    Hủy
                </button>
                <button type="button" onclick="confirmSubmitExam()" class="flex-1 py-2.5 px-4 bg-[#b91c1c] hover:bg-red-800 text-white font-bold rounded-xl shadow-md transition-colors text-sm cursor-pointer">
                    Xác nhận nộp
                </button>
            </div>
        </div>
    </div>
    <!-- ================= 5. KẾT QUẢ HIỆN ĐẠI ================= -->
    <div id="view-exam-result" class="hidden fixed inset-0 z-50 flex items-center justify-center bg-gray-50 overflow-y-auto py-10">
        <div class="absolute top-[-10%] right-[-10%] w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
        <div class="absolute bottom-[-10%] left-[-10%] w-96 h-96 bg-red-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>

        <div class="relative z-10 w-full max-w-2xl mx-4 flex flex-col items-center">
            <!-- Giấy chứng nhận kết quả thi (kiểu phiếu báo điểm TSA, đầu giấy là VLCM) -->
            <div class="bg-white rounded-3xl shadow-2xl w-full p-8 md:p-10 border-2 border-red-200" id="result-paper">
                <!-- Đầu giấy: VLCM thay cho TSA -->
                <div class="flex items-start justify-between gap-4 pb-4 border-b-2 border-gray-100">
                    <div class="text-5xl font-black tracking-tight leading-none" style="color: #1e3a8a;">VLCM</div>
                    <div class="text-right text-[11px] md:text-xs font-bold leading-relaxed" style="color: #1e3a8a;">
                        HỆ THỐNG HỌC TẬP VÀ LUYỆN THI<br>
                        <span class="text-gray-500 font-semibold">TSA &bull; HSA &bull; THPT</span>
                    </div>
                </div>

                <!-- Băng đỏ tiêu đề (chỉ dùng cho TSA/THPT) -->
                <div class="bg-custom-red text-white text-center font-black text-lg md:text-xl tracking-wide py-2.5 rounded-lg mt-5" id="result-banner-tsa">GIẤY CHỨNG NHẬN KẾT QUẢ THI</div>
                <p class="text-center font-bold tracking-[0.3em] text-custom-red text-xs mt-2" id="result-banner-tsa-sub">TEST REPORT FORM</p>

                <!-- Tiêu đề kiểu phiếu báo điểm HSA (chỉ hiện khi làm đề HSA, không có chữ "giấy chứng nhận") -->
                <div id="result-banner-hsa" class="hidden mt-5">
                    <div class="flex items-start justify-between gap-4">
                        <div>
                            <div class="text-2xl font-black text-gray-800 leading-tight">KẾT QUẢ</div>
                            <div class="text-sm font-bold text-gray-800">BÀI THI ĐÁNH GIÁ NĂNG LỰC</div>
                            <div class="text-xs italic text-gray-500 mt-0.5">Học sinh Trung học phổ thông</div>
                        </div>
                        <div class="text-right shrink-0">
                            <div class="text-sm font-bold text-hsa-green">SCORE REPORT</div>
                            <div class="text-[11px] text-gray-500">Highschool Student Assessment</div>
                        </div>
                    </div>
                    <div class="h-1 bg-hsa-green rounded-full mt-3"></div>
                </div>

                <!-- Thông tin thí sinh -->
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-left w-full mt-6 text-sm">
                    <div><span class="text-gray-400 font-semibold">Họ tên:</span> <span class="font-bold text-gray-800" id="result-student-name">...</span></div>
                    <div><span class="text-gray-400 font-semibold">Ngày thi:</span> <span class="font-bold text-gray-800" id="result-exam-date">...</span></div>
                    <div><span class="text-gray-400 font-semibold">Tài khoản:</span> <span class="font-bold text-gray-800 break-all" id="result-student-account">...</span></div>
                    <div><span class="text-gray-400 font-semibold">Đề thi:</span> <span class="font-bold text-gray-800" id="result-exam-title">...</span></div>
                </div>

                <!-- Điểm tổng + điểm theo phần -->
                <div class="w-full flex flex-col md:flex-row gap-4 mt-6">
                    <div class="bg-custom-red text-white rounded-2xl p-6 md:w-60 shrink-0 flex flex-col items-center justify-center" id="result-score-box">
                        <div class="text-sm font-bold" id="result-score-title">Điểm bài thi</div>
                        <div class="text-[11px] font-semibold opacity-75 tracking-widest" id="result-score-sub">OVERALL SCORE</div>
                        <div class="flex items-baseline gap-1 mt-2">
                            <span class="text-5xl font-black tracking-tight" id="result-score-value">0.00</span>
                            <span class="text-lg font-bold opacity-80" id="result-score-max">/ 100</span>
                        </div>
                        <div class="text-xs font-semibold bg-white/20 px-3 py-1 rounded-full mt-3" id="result-exam-type-badge">Hệ số</div>
                    </div>
                    <div class="flex-1 bg-gray-50 rounded-2xl border border-gray-100 px-5 py-4">
                        <div class="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1" id="result-parts-title">Số câu đúng theo phần</div>
                        <div id="result-parts-list"></div>
                    </div>
                </div>

                <!-- 3 chỉ số nhanh -->
                <div class="grid grid-cols-3 gap-3 w-full mt-4">
                    <div class="bg-white border border-gray-100 rounded-xl p-3 flex flex-col items-center shadow-sm">
                        <i class="fa-regular fa-clock text-gray-400 mb-1"></i>
                        <div class="text-[11px] text-gray-500 font-bold">THỜI GIAN LÀM</div>
                        <div class="text-base font-black text-navy" id="result-time-spent">00:00</div>
                    </div>
                    <div class="bg-white border border-gray-100 rounded-xl p-3 flex flex-col items-center shadow-sm">
                        <i class="fa-solid fa-bullseye text-green-500 mb-1"></i>
                        <div class="text-[11px] text-gray-500 font-bold">ĐỘ CHÍNH XÁC</div>
                        <div class="text-base font-black text-navy" id="result-accuracy">0%</div>
                    </div>
                    <div class="bg-white border border-gray-100 rounded-xl p-3 flex flex-col items-center shadow-sm">
                        <i class="fa-solid fa-chart-simple text-blue-500 mb-1"></i>
                        <div class="text-[11px] text-gray-500 font-bold">SỐ CÂU ĐÚNG</div>
                        <div class="text-base font-black text-navy" id="result-correct-count">0/0</div>
                    </div>
                </div>

                <p class="text-center text-xs text-gray-400 mt-6">VLCM &mdash; Hệ thống học tập và luyện thi TSA &bull; HSA &bull; THPT</p>
            </div>

            <div class="flex gap-4 w-full mt-4">
                <button onclick="closeResultAndGoHome()" class="flex-1 py-3.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl transition-colors">
                    Trở về thư viện
                </button>
                <button onclick="openReviewExam()" class="flex-1 py-3.5 bg-custom-red hover:bg-red-800 text-white font-bold rounded-xl shadow-lg transition-colors">
                    Xem đáp án chi tiết
                </button>
            </div>
        </div>
    </div>
    
    <!-- ================= MÀN HÌNH XEM LẠI ĐÁP ÁN ================= -->
    <div id="view-exam-review" class="hidden fixed inset-0 bg-[#f8f9fa] z-50 flex flex-col">
        <header class="bg-white h-16 border-b border-gray-200 flex items-center px-6 shrink-0 shadow-sm z-20 justify-between">
            <div class="flex items-center gap-3 truncate">
                <div class="w-8 h-8 bg-blue-600 text-white flex items-center justify-center font-black rounded text-lg shrink-0"><i class="fa-solid fa-magnifying-glass"></i></div>
                <h1 class="text-base md:text-xl font-bold text-gray-900 truncate">Chi tiết bài làm: <span id="review-exam-title">...</span></h1>
            </div>
            <button onclick="closeReviewAndGoHome()" class="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-lg transition-colors text-sm shrink-0">
                <i class="fa-solid fa-arrow-left mr-2"></i> Quay lại
            </button>
        </header>
        <div id="review-split-layout" class="flex-1 flex flex-col md:flex-row overflow-hidden p-4 md:p-6 gap-6 relative">
            <div class="flex-1 min-w-0 bg-white rounded-xl shadow-sm border border-gray-200 overflow-y-auto relative flex flex-col">
                <div id="review-content-container" class="p-6 md:p-8 relative z-10 flex-1">
                    <!-- JS sẽ tự động đổ danh sách câu hỏi xem lại vào đây -->
                </div>
            </div>
            <div class="exam-layout-resizer" data-resizer-for="review-side-panel" tabindex="0" role="separator" aria-orientation="vertical" aria-label="Kéo sang trái hoặc phải để chỉnh độ rộng nội dung và danh sách câu hỏi" title="Kéo sang trái/phải để chỉnh độ rộng. Nhấp 2 lần để về mặc định.">
                <span class="exam-layout-resizer-grip"><i class="fa-solid fa-left-right"></i></span>
            </div>

            <div id="review-side-panel" class="exam-side-panel w-full md:w-80 flex flex-col gap-6 shrink-0 max-h-52 md:max-h-full md:h-full">
                <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-5 flex-1 flex flex-col overflow-hidden">
                    <h3 class="font-bold text-gray-800 text-sm text-center mb-4">Mức độ hoàn thành</h3>
                    <div class="flex justify-center gap-4 text-[10px] text-gray-500 mb-6 font-bold uppercase">
                        <div class="flex items-center gap-1"><div class="w-3 h-3 bg-green-500 rounded-full"></div> Đúng trọn vẹn</div>
                        <div class="flex items-center gap-1"><div class="w-3 h-3 bg-red-500 rounded-full"></div> Sai / Thiếu ý</div>
                    </div>
                    <div class="flex-1 overflow-y-auto pr-2 custom-scrollbar">
                        <div class="grid grid-cols-5 gap-3" id="review-question-grid"></div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- ================= THÔNG BÁO + QUY ĐỊNH LỚP HỌC ================= -->
    <div id="modal-notifications" class="story-modal hidden" role="dialog" aria-modal="true" aria-label="Thông báo và quy định lớp học" onclick="if(event.target===this) closeNotifications()">
        <div class="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[88dvh] overflow-y-auto animate-view">
            <div class="sticky top-0 z-10 p-5 md:p-6 text-white flex items-start justify-between gap-4" style="background:linear-gradient(135deg,#0f2145,#1e3a8a 60%,#2563eb)">
                <div>
                    <p class="text-[11px] font-black uppercase tracking-[0.2em] text-sky-200">VLCM · Science and Technology</p>
                    <h3 class="text-xl md:text-2xl font-black mt-1"><i class="fa-regular fa-bell mr-2"></i>Thông báo &amp; Quy định lớp học</h3>
                    <p class="text-sm text-blue-100 mt-1">Các em đọc kỹ thông báo của cô và quy định chung của lớp nhé.</p>
                </div>
                <button type="button" onclick="closeNotifications()" class="w-9 h-9 shrink-0 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition" aria-label="Đóng"><i class="fa-solid fa-xmark"></i></button>
            </div>
            <div class="p-5 md:p-6 space-y-7">
                <section>
                    <h4 class="font-black text-navy text-base mb-3"><i class="fa-solid fa-bullhorn text-blue-700 mr-2"></i>Thông báo của cô</h4>
                    <div id="notifications-list" class="space-y-3">
                        <div class="community-empty">Đang tải thông báo...</div>
                    </div>
                </section>
                <section>
                    <h4 class="font-black text-navy text-base mb-3"><i class="fa-solid fa-scale-balanced text-blue-700 mr-2"></i>Quy định lớp học VLCM</h4>
                    <div id="class-rules-list" class="space-y-2.5"></div>
                    <div id="class-rules-admin" class="hidden mt-5 rounded-2xl border border-blue-200 bg-blue-50 p-4">
                        <p class="font-black text-blue-900 text-sm mb-1"><i class="fa-solid fa-chalkboard-user mr-1.5"></i>Phần của cô giáo — sửa quy định lớp</p>
                        <p class="text-xs text-blue-900/75 mb-3">Mỗi dòng là một quy định. Sửa xong bấm Lưu, học viên mở chuông là thấy ngay.</p>
                        <textarea id="class-rules-input" rows="7" class="w-full px-4 py-3 rounded-xl border border-blue-200 bg-white text-sm font-semibold text-slate-800 leading-relaxed"></textarea>
                        <button type="button" onclick="saveClassRules()" class="mt-3 px-5 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-black shadow">Lưu quy định</button>
                    </div>
                </section>
            </div>
        </div>
    </div>

    <!-- ================= TRỢ LÝ GEMINI ================= -->
    <div class="gemini-fab" onclick="toggleGeminiChat()" title="Mở Trợ lý AI Gemini">
        <i class="fa-solid fa-wand-magic-sparkles sparkle-icon"></i>
    </div>

    <div id="gemini-chat-panel" class="gemini-chat-panel border border-blue-100" onpaste="handleGeminiPaste(event)" ondragover="event.preventDefault()" ondrop="handleGeminiDrop(event)">
        <!-- Header -->
        <div class="gemini-vlcm-header p-4 flex justify-between items-center text-white shrink-0">
            <div class="flex items-center gap-3 relative z-10">
                <span class="gemini-vlcm-badge">VLCM</span>
                <span>
                    <span class="block font-black leading-tight">Gia sư AI VLCM</span>
                    <span class="flex items-center gap-1.5 text-[11px] font-bold text-blue-100"><span class="gemini-online-dot"></span> Science and Technology · Sẵn sàng giải bài</span>
                </span>
            </div>
            <div class="flex items-center gap-1">
                <button type="button" onclick="toggleGeminiKeyBox()" title="Cài đặt API Key" class="hover:bg-white/20 w-8 h-8 rounded-full flex items-center justify-center transition">
                    <i class="fa-solid fa-key text-xs"></i>
                </button>
                <button id="gemini-expand-btn" type="button" onclick="toggleGeminiExpanded()" title="Phóng to khoảng 2/3 màn hình" aria-label="Phóng to khoảng 2/3 màn hình" aria-pressed="false" class="hover:bg-white/20 w-8 h-8 rounded-full flex items-center justify-center transition">
                    <i id="gemini-expand-icon" class="fa-solid fa-expand text-xs"></i>
                </button>
                <button type="button" onclick="clearGeminiChat()" title="Xóa đoạn chat" class="hover:bg-white/20 w-8 h-8 rounded-full flex items-center justify-center transition">
                    <i class="fa-regular fa-trash-can text-xs"></i>
                </button>
                <button type="button" onclick="toggleGeminiChat()" title="Đóng" class="hover:bg-white/20 w-8 h-8 rounded-full flex items-center justify-center transition">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </div>
        </div>

        <!-- Khung nhập API Key (ẩn/hiện khi bấm biểu tượng chìa khóa) -->
        <div id="gemini-key-box" class="hidden p-3 bg-blue-50 border-b border-blue-100 text-xs shrink-0">
            <div class="font-bold text-navy mb-1.5">Nhập Gemini API Key (lưu an toàn trên máy bạn):</div>
            <div class="flex gap-1.5">
                <input id="gemini-api-key-input" type="password" placeholder="Dán key dạng AIzaSy..." class="flex-1 px-2.5 py-1.5 rounded-lg border border-blue-200 bg-white focus:outline-none focus:border-blue-500 text-xs">
                <button type="button" onclick="saveGeminiApiKey()" class="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition">Lưu</button>
            </div>
            <div class="mt-1.5 text-[11px] text-gray-500">
                Chưa có key? Lấy miễn phí tại <a href="https://aistudio.google.com/apikey" target="_blank" class="text-blue-600 underline font-semibold">Google AI Studio</a>.
            </div>
        </div>
        
        <!-- Khu vực hiển thị tin nhắn -->
        <div id="gemini-messages" class="flex-1 p-4 overflow-y-auto text-sm space-y-4">
            <div class="gemini-welcome-card">
                <p class="text-[11px] font-black uppercase tracking-[0.2em] text-sky-200">VLCM · Science and Technology</p>
                <p class="text-lg font-black mt-1 relative z-10">Chào em, hôm nay mình chinh phục bài nào?</p>
                <p class="text-sm text-blue-100 leading-relaxed mt-1 relative z-10">Gửi đề Toán, Lý, Hóa, Sinh hoặc ảnh chụp đề bài, gia sư AI VLCM sẽ đọc đề và giải từng bước cho em.</p>
            </div>
            <div class="flex flex-wrap gap-2">
                <button type="button" class="gemini-quick-chip" onclick="geminiQuickAsk('Hãy giải thích cho em một bài Toán TSA mẫu, từng bước dễ hiểu.')"><i class="fa-solid fa-calculator"></i> Giải bài Toán</button>
                <button type="button" class="gemini-quick-chip" onclick="geminiQuickAsk('Hãy tóm tắt lý thuyết trọng tâm để ôn thi TSA hôm nay cho em.')"><i class="fa-solid fa-book-open"></i> Ôn lý thuyết TSA</button>
                <button type="button" class="gemini-quick-chip" onclick="document.getElementById('gemini-image-input').click()"><i class="fa-regular fa-image"></i> Gửi ảnh đề bài</button>
                <button type="button" class="gemini-quick-chip" onclick="geminiQuickAsk('Hãy cho em một mẹo làm bài nhanh và tránh bẫy trong đề TSA.')"><i class="fa-solid fa-bolt"></i> Mẹo làm bài nhanh</button>
            </div>
            <div class="flex gap-3">
                <div class="w-8 h-8 rounded-full text-white flex items-center justify-center shrink-0 shadow" style="background:linear-gradient(145deg,#38bdf8,#1e3a8a)">
                    <i class="fa-solid fa-wand-magic-sparkles text-xs"></i>
                </div>
                <div class="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm border border-blue-100 text-gray-700">
                    Em cứ gõ câu hỏi hoặc bấm biểu tượng ảnh ở dưới để gửi ảnh đề bài nhé. Mình giải từng bước, chỗ nào chưa hiểu em hỏi tiếp luôn.
                </div>
            </div>
        </div>

        <!-- Ô nhập liệu + gửi ảnh đề bài -->
        <div class="p-3 bg-white border-t border-gray-100 shrink-0">
            <div id="gemini-image-preview" class="gemini-image-preview hidden">
                <img id="gemini-image-preview-img" alt="Ảnh đề bài sắp gửi">
                <div class="flex-1 min-w-0">
                    <div id="gemini-image-preview-name" class="text-xs font-bold text-navy truncate">Ảnh đề bài</div>
                    <div class="text-[11px] text-gray-500">Ảnh sẽ gửi kèm câu hỏi. Không gõ chữ cũng được, Gemini sẽ tự đọc đề và giải.</div>
                </div>
                <button type="button" onclick="removeGeminiImage()" title="Bỏ ảnh này" aria-label="Bỏ ảnh này" class="w-8 h-8 rounded-full bg-white hover:bg-red-50 text-gray-500 hover:text-red-600 flex items-center justify-center transition shrink-0">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </div>
            <form onsubmit="sendGeminiMessage(event)" class="flex items-center gap-2">
                <input id="gemini-image-input" type="file" accept="image/jpeg,image/png,image/webp" class="hidden" onchange="handleGeminiImageSelect(event)">
                <button type="button" onclick="document.getElementById('gemini-image-input').click()" title="Đưa ảnh đề bài cho Gemini giải" aria-label="Đưa ảnh đề bài cho Gemini giải" class="w-10 h-10 shrink-0 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-full flex items-center justify-center transition-colors">
                    <i class="fa-regular fa-image"></i>
                </button>
                <input id="gemini-input" type="text" autocomplete="off" class="flex-1 min-w-0 bg-gray-100 border border-gray-200 text-sm rounded-full py-2.5 px-4 focus:outline-none focus:border-blue-400 focus:bg-white transition-colors" placeholder="Hỏi gia sư AI VLCM hoặc gửi ảnh đề...">
                <button type="submit" title="Gửi" aria-label="Gửi" class="w-10 h-10 shrink-0 text-white rounded-full flex items-center justify-center transition hover:brightness-110" style="background:linear-gradient(145deg,#38bdf8,#1e3a8a)">
                    <i class="fa-solid fa-paper-plane text-xs"></i>
                </button>
            </form>
            <div class="text-[11px] text-gray-400 mt-2 text-center">Có thể dán ảnh bằng Ctrl+V hoặc kéo thả ảnh vào khung Gemini.</div>
        </div>
    </div>
    
    <!-- ================= 6. JAVASCRIPT (tách theo tính năng) ================= -->
    <script src="data/exams-meta.js"></script>
    <script src="data/exams-questions.js?v=62"></script>
    <script src="data/courses.js"></script>
    <script src="data/library.js"></script>
    <script src="js/core.js"></script>
    <script src="js/auth.js"></script>
    <script src="js/courses.js"></script>
    <script src="js/home-community.js"></script>
    <script src="js/settings-library.js"></script>
    <script src="js/exam.js"></script>
    <script src="js/history.js"></script>
    <script src="js/realtime.js"></script>
    <script src="js/gemini-countdown.js"></script>
    <script src="js/guard.js"></script>
</body>
</html>
