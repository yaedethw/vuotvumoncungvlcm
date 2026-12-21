/* Hộp công cụ thí nghiệm VLCM — mô phỏng tương tác */
(function () {
    var raf = null, start = performance.now();
    var state = { tab: 'pendulum', L: 1, g: 9.8, v0: 20, ang: 45, U: 12, R: 6, vna: 0, lam: 2, f: 2, T: 300, V: 2 };

    var TABS = [
        ['pendulum', '🕰️ Con lắc đơn'], ['projectile', '🎯 Ném xiên'], ['circuit', '💡 Mạch điện'],
        ['titration', '🧪 Chuẩn độ acid – base'], ['wave', '🌊 Sóng cơ'], ['gas', '🎈 Khí lí tưởng']
    ];



    var KEYWORDS = {
        pendulum: 'con lac dao dong chu ki day treo qua nang',
        projectile: 'nem xien tam xa goc nem quy dao',
        circuit: 'mach dien dien tro dong dien hieu dien the bong den om',
        titration: 'chuan do acid base hcl naoh phenolphtalein ph buret',
        wave: 'song co buoc song tan so truyen song',
        gas: 'khi li tuong ap suat nhiet do the tich clapeyron phan tu'
    };

    var NOTES = {
        pendulum: { title: 'Chú thích: Con lắc đơn', items: [
            ['Dụng cụ', 'Dây treo, quả nặng nhỏ, giá đỡ, đồng hồ bấm giờ, thước đo chiều dài.'],
            ['Công thức', 'T = 2π√(L/g). Chu kì chỉ phụ thuộc L và g, không phụ thuộc khối lượng quả nặng.'],
            ['Quan sát', 'Dây càng dài dao động càng chậm; g càng lớn dao động càng nhanh.'],
            ['Lưu ý', 'Chỉ đúng khi góc lệch nhỏ (dưới khoảng 10°) và bỏ qua ma sát.']
        ]},
        projectile: { title: 'Chú thích: Ném xiên', items: [
            ['Dụng cụ', 'Súng bắn bi / ống phóng, thước đo góc, thước dây đo tầm xa.'],
            ['Công thức', 'L = v₀²·sin2α/g; H = (v₀sinα)²/(2g).'],
            ['Quan sát', 'Góc 45° cho tầm xa lớn nhất; 30° và 60° cho tầm xa bằng nhau.'],
            ['Lưu ý', 'Mô phỏng bỏ qua sức cản không khí, g = 9,8 m/s².']
        ]},
        circuit: { title: 'Chú thích: Mạch điện', items: [
            ['Dụng cụ', 'Nguồn điện, điện trở / bóng đèn, ampe kế mắc nối tiếp, vôn kế mắc song song, dây nối.'],
            ['Công thức', 'Định luật Ôm I = U/R; công suất P = U·I = U²/R.'],
            ['Quan sát', 'Tăng U hoặc giảm R thì dòng điện tăng, đèn sáng mạnh hơn.'],
            ['Lưu ý', 'Không nối tắt hai cực nguồn; kiểm tra thang đo trước khi đóng mạch.']
        ]},
        titration: { title: 'Chú thích: Chuẩn độ acid – base', items: [
            ['Dụng cụ', 'Buret chứa NaOH, bình tam giác chứa HCl + phenolphtalein, pipet, giá đỡ.'],
            ['Nguyên tắc', 'Tại điểm tương đương: n(HCl) = n(NaOH). Ở đây 25 mL HCl 0,1M cần đúng 25 mL NaOH 0,1M.'],
            ['Quan sát', 'Trước điểm tương đương dung dịch không màu; vừa qua điểm tương đương chuyển hồng nhạt bền.'],
            ['Lưu ý', 'Gần điểm tương đương nhỏ từng giọt, lắc đều bình; đọc buret ngang tầm mắt.']
        ]},
        wave: { title: 'Chú thích: Sóng cơ', items: [
            ['Dụng cụ', 'Lò xo dài / dây đàn hồi, máy phát tần số, thước đo bước sóng.'],
            ['Công thức', 'v = λ·f = λ/T.'],
            ['Quan sát', 'Các chấm đỏ chỉ dao động lên xuống tại chỗ, sóng mới truyền đi.'],
            ['Lưu ý', 'Bước sóng là khoảng cách giữa hai đỉnh sóng liên tiếp.']
        ]},
        gas: { title: 'Chú thích: Khí lí tưởng', items: [
            ['Dụng cụ', 'Xi lanh có pít-tông, áp kế, nhiệt kế, nguồn nhiệt.'],
            ['Công thức', 'Phương trình Clapeyron: pV = nRT.'],
            ['Quan sát', 'Nhiệt độ tăng → phân tử chuyển động nhanh hơn → áp suất tăng. Nén thể tích → áp suất tăng.'],
            ['Lưu ý', 'Nhiệt độ phải đổi sang Kelvin: T(K) = t(°C) + 273.']
        ]}
    };

    function noteHtml() {
        var n = NOTES[state.tab];
        if (!n) return '';
        return '<div class="vlab-annotation"><h3>📌 ' + n.title + '</h3>' + n.items.map(function (it) {
            return '<p><b>' + it[0] + ':</b> ' + it[1] + '</p>';
        }).join('') + '</div>';
    }

    function slider(id, label, min, max, step, val, unit) {
        return '<label>' + label + ': <span id="vlab-' + id + '-val">' + val + '</span> ' + unit + '</label>' +
            '<input type="range" id="vlab-' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '">';
    }

    function controls() {
        var s = state;
        if (s.tab === 'pendulum') return slider('L', 'Chiều dài dây L', 0.2, 2.5, 0.05, s.L, 'm') + slider('g', 'Gia tốc trọng trường g', 1, 20, 0.1, s.g, 'm/s²') +
            '<div class="vlab-note">Kéo thanh trượt để đổi chiều dài dây và g, quan sát chu kì dao động thay đổi.</div>';
        if (s.tab === 'projectile') return slider('v0', 'Vận tốc ban đầu v₀', 5, 40, 1, s.v0, 'm/s') + slider('ang', 'Góc ném α', 10, 80, 1, s.ang, '°') +
            '<div class="vlab-note">Thử góc 45° để tầm xa lớn nhất, rồi so với 30° và 60°.</div>';
        if (s.tab === 'circuit') return slider('U', 'Hiệu điện thế U', 1, 24, 0.5, s.U, 'V') + slider('R', 'Điện trở R', 1, 30, 0.5, s.R, 'Ω') +
            '<div class="vlab-note">Bóng đèn sáng mạnh hay yếu theo công suất P = U·I.</div>';
        if (s.tab === 'titration') return slider('vna', 'Thể tích NaOH 0,1M nhỏ vào', 0, 50, 0.5, s.vna, 'mL') +
            '<div class="vlab-note">Bình chứa 25 mL HCl 0,1M + vài giọt phenolphtalein. Nhỏ NaOH dần và xem màu đổi khi qua điểm tương đương (25 mL).</div>';
        if (s.tab === 'wave') return slider('lam', 'Bước sóng λ', 0.5, 5, 0.1, s.lam, 'm') + slider('f', 'Tần số f', 0.5, 5, 0.1, s.f, 'Hz') +
            '<div class="vlab-note">Quan sát sóng truyền và tốc độ v = λ·f.</div>';
        return slider('T', 'Nhiệt độ T', 200, 600, 5, s.T, 'K') + slider('V', 'Thể tích V', 0.5, 5, 0.1, s.V, 'L') +
            '<div class="vlab-note">Xi lanh chứa 0,1 mol khí. Tăng nhiệt độ hoặc nén thể tích, xem áp suất và chuyển động phân tử.</div>';
    }

    function result() {
        var s = state, r = '';
        if (s.tab === 'pendulum') {
            var T = 2 * Math.PI * Math.sqrt(s.L / s.g);
            r = 'Chu kì <b>T = 2π√(L/g) = ' + T.toFixed(2) + ' s</b><br>Tần số f = ' + (1 / T).toFixed(2) + ' Hz';
        } else if (s.tab === 'projectile') {
            var a = s.ang * Math.PI / 180, R = s.v0 * s.v0 * Math.sin(2 * a) / 9.8, H = Math.pow(s.v0 * Math.sin(a), 2) / (2 * 9.8), t = 2 * s.v0 * Math.sin(a) / 9.8;
            r = 'Tầm xa <b>L = ' + R.toFixed(1) + ' m</b><br>Độ cao cực đại H = ' + H.toFixed(1) + ' m<br>Thời gian bay t = ' + t.toFixed(2) + ' s';
        } else if (s.tab === 'circuit') {
            var I = s.U / s.R, P = s.U * I;
            r = 'Cường độ dòng điện <b>I = U/R = ' + I.toFixed(2) + ' A</b><br>Công suất <b>P = U·I = ' + P.toFixed(1) + ' W</b>';
        } else if (s.tab === 'titration') {
            var molH = 0.025 * 0.1, molOH = s.vna / 1000 * 0.1, Vtot = (25 + s.vna) / 1000, pH;
            if (Math.abs(molH - molOH) < 1e-9) pH = 7;
            else if (molH > molOH) pH = -Math.log10((molH - molOH) / Vtot);
            else pH = 14 + Math.log10((molOH - molH) / Vtot);
            r = 'pH dung dịch = <b>' + pH.toFixed(2) + '</b><br>' +
                (s.vna < 25 ? 'Chưa tới điểm tương đương: dung dịch còn acid, phenolphtalein không màu.' :
                 s.vna === 25 ? '<b>Đúng điểm tương đương!</b> pH = 7.' :
                 'Đã qua điểm tương đương: dung dịch kiềm, phenolphtalein chuyển hồng.');
        } else if (s.tab === 'wave') {
            r = 'Tốc độ truyền sóng <b>v = λ·f = ' + (s.lam * s.f).toFixed(2) + ' m/s</b><br>Chu kì T = ' + (1 / s.f).toFixed(2) + ' s';
        } else {
            var P2 = 0.1 * 0.0821 * s.T / s.V;
            r = 'Áp suất <b>p = nRT/V = ' + P2.toFixed(2) + ' atm</b><br>(n = 0,1 mol; R = 0,0821 L·atm/mol·K)';
        }
        return r;
    }

    function draw(ctx, W, H, t) {
        var s = state;
        ctx.clearRect(0, 0, W, H);
        ctx.lineWidth = 3; ctx.strokeStyle = '#1e40af'; ctx.fillStyle = '#1e3a8a';
        ctx.font = 'bold 16px system-ui';
        if (s.tab === 'pendulum') {
            var cx = W / 2, cy = 50, len = 90 + s.L * 110;
            var T = 2 * Math.PI * Math.sqrt(s.L / s.g);
            var th = 0.55 * Math.cos(2 * Math.PI * t / T);
            var x = cx + len * Math.sin(th), y = cy + len * Math.cos(th);
            ctx.fillStyle = '#334155'; ctx.fillRect(cx - 90, 34, 180, 14);
            ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(x, y); ctx.stroke();
            ctx.beginPath(); ctx.arc(x, y, 26, 0, 7); ctx.fillStyle = '#f59e0b'; ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#1e3a8a'; ctx.fillText('L = ' + s.L.toFixed(2) + ' m', cx + 100, 90);
        } else if (s.tab === 'projectile') {
            var a = s.ang * Math.PI / 180, R = s.v0 * s.v0 * Math.sin(2 * a) / 9.8, Hm = Math.pow(s.v0 * Math.sin(a), 2) / 19.6;
            var sc = Math.min((W - 90) / Math.max(R, 1), (H - 110) / Math.max(Hm, 1));
            var ox = 50, oy = H - 55;
            ctx.strokeStyle = '#16a34a'; ctx.beginPath(); ctx.moveTo(20, oy); ctx.lineTo(W - 20, oy); ctx.stroke();
            ctx.strokeStyle = '#93c5fd'; ctx.setLineDash([6, 6]); ctx.beginPath();
            for (var i = 0; i <= 60; i++) {
                var tt = (2 * s.v0 * Math.sin(a) / 9.8) * i / 60;
                var px = ox + s.v0 * Math.cos(a) * tt * sc, py = oy - (s.v0 * Math.sin(a) * tt - 4.9 * tt * tt) * sc;
                i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
            }
            ctx.stroke(); ctx.setLineDash([]);
            var tf = 2 * s.v0 * Math.sin(a) / 9.8, ph = (t % (tf + 0.7));
            if (ph <= tf) {
                var bx = ox + s.v0 * Math.cos(a) * ph * sc, by = oy - (s.v0 * Math.sin(a) * ph - 4.9 * ph * ph) * sc;
                ctx.beginPath(); ctx.arc(bx, by, 13, 0, 7); ctx.fillStyle = '#dc2626'; ctx.fill();
            }
            ctx.fillStyle = '#166534'; ctx.fillText('Tầm xa ' + R.toFixed(1) + ' m', ox + R * sc - 40, oy + 28);
        } else if (s.tab === 'circuit') {
            var I = s.U / s.R, P = s.U * I, glow = Math.min(1, P / 60);
            ctx.strokeStyle = '#334155'; ctx.lineWidth = 4;
            ctx.strokeRect(90, 80, W - 180, H - 170);
            ctx.fillStyle = '#1e3a8a'; ctx.fillRect(W / 2 - 34, H - 118, 16, 56); ctx.fillRect(W / 2 + 18, H - 104, 8, 28);
            ctx.fillText('Nguồn ' + s.U + ' V', W / 2 - 45, H - 32);
            ctx.fillStyle = '#fff'; ctx.fillRect(70, H / 2 - 34, 42, 68); ctx.strokeRect(78, H / 2 - 26, 26, 52);
            ctx.fillStyle = '#1e3a8a'; ctx.fillText('R', 84, H / 2 + 6);
            var bx2 = W - 90, by2 = H / 2;
            var grad = ctx.createRadialGradient(bx2, by2, 4, bx2, by2, 95);
            grad.addColorStop(0, 'rgba(250,204,21,' + (0.25 + glow * 0.75) + ')');
            grad.addColorStop(1, 'rgba(250,204,21,0)');
            ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(bx2, by2, 95, 0, 7); ctx.fill();
            ctx.beginPath(); ctx.arc(bx2, by2, 34, 0, 7);
            ctx.fillStyle = glow > 0.55 ? '#fde047' : glow > 0.2 ? '#fef9c3' : '#e2e8f0'; ctx.fill();
            ctx.strokeStyle = '#92400e'; ctx.stroke();
            ctx.fillStyle = '#92400e'; ctx.fillText('💡 ' + P.toFixed(0) + ' W', bx2 - 34, by2 + 62);
        } else if (s.tab === 'titration') {
            var cx2 = W / 2;
            ctx.strokeStyle = '#334155'; ctx.lineWidth = 4;
            ctx.strokeRect(cx2 - 16, 36, 32, 150);
            var level = 186 - Math.min(s.vna, 50) * 2.6;
            ctx.fillStyle = '#38bdf8'; ctx.fillRect(cx2 - 13, level, 26, 183 - level);
            ctx.fillStyle = '#1e3a8a'; ctx.fillText('NaOH', cx2 + 26, 60);
            if (s.vna > 0 && (t * 2) % 1 < 0.5) {
                ctx.beginPath(); ctx.arc(cx2, 205 + ((t * 160) % 55), 5, 0, 7); ctx.fillStyle = '#38bdf8'; ctx.fill();
            }
            ctx.beginPath();
            ctx.moveTo(cx2 - 26, 268); ctx.lineTo(cx2 - 78, H - 42); ctx.lineTo(cx2 + 78, H - 42); ctx.lineTo(cx2 + 26, 268);
            ctx.closePath(); ctx.stroke();
            var fillH = 34 + s.vna * 1.15, fy = H - 42 - fillH;
            ctx.save(); ctx.clip();
            ctx.fillStyle = s.vna > 25 ? 'rgba(236,72,153,.75)' : s.vna === 25 ? 'rgba(249,168,212,.8)' : 'rgba(186,230,253,.85)';
            ctx.fillRect(cx2 - 80, fy, 160, fillH + 4); ctx.restore();
            ctx.fillStyle = '#1e3a8a'; ctx.fillText('HCl + phenolphtalein', cx2 - 82, H - 14);
        } else if (s.tab === 'wave') {
            ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(20, H / 2); ctx.lineTo(W - 20, H / 2); ctx.stroke();
            ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 4; ctx.beginPath();
            var pxPerM = 90;
            for (var x2 = 20; x2 < W - 20; x2 += 3) {
                var yy = H / 2 - 78 * Math.sin(2 * Math.PI * ((x2 - 20) / pxPerM / s.lam - s.f * t));
                x2 === 20 ? ctx.moveTo(x2, yy) : ctx.lineTo(x2, yy);
            }
            ctx.stroke();
            ctx.fillStyle = '#dc2626';
            for (var k = 0; k < 5; k++) {
                var px2 = 60 + k * 105;
                var py2 = H / 2 - 78 * Math.sin(2 * Math.PI * ((px2 - 20) / pxPerM / s.lam - s.f * t));
                ctx.beginPath(); ctx.arc(px2, py2, 8, 0, 7); ctx.fill();
            }
            ctx.fillStyle = '#1e3a8a'; ctx.fillText('λ = ' + s.lam.toFixed(1) + ' m', 30, 42);
        } else {
            var w = 110 + s.V * 62, x0 = (W - w) / 2, y0 = 90, hh = H - 190;
            ctx.strokeStyle = '#334155'; ctx.lineWidth = 4; ctx.strokeRect(x0, y0, w, hh);
            ctx.fillStyle = '#94a3b8'; ctx.fillRect(x0 + w - 18, y0 - 8, 18, hh + 16);
            ctx.fillStyle = '#1e3a8a'; ctx.fillText('Pít-tông', x0 + w - 30, y0 - 18);
            var speed = (s.T - 150) / 90;
            ctx.fillStyle = '#dc2626';
            for (var i2 = 0; i2 < 26; i2++) {
                var seed = i2 * 73.7;
                var mx = x0 + 16 + Math.abs(((seed + t * 46 * speed * (1 + (i2 % 5) * 0.22)) % ((w - 48) * 2)) - (w - 48));
                var my = y0 + 16 + Math.abs(((seed * 1.7 + t * 38 * speed * (1 + (i2 % 4) * 0.27)) % ((hh - 32) * 2)) - (hh - 32));
                ctx.beginPath(); ctx.arc(mx, my, 6, 0, 7); ctx.fill();
            }
            ctx.fillStyle = '#b91c1c'; ctx.fillText('T = ' + s.T + ' K', x0 + 8, y0 + hh + 34);
        }
    }

    function render() {
        var body = document.getElementById('vlab-body');
        if (!body) return;
        body.innerHTML = '<div class="vlab-stage"><canvas id="vlab-canvas" width="620" height="430"></canvas></div>' +
            '<div class="vlab-controls">' + controls() + '<div class="vlab-result" id="vlab-result">' + result() + '</div>' + noteHtml() + '</div>';
        body.querySelectorAll('input[type=range]').forEach(function (inp) {
            inp.addEventListener('input', function () {
                var id = inp.id.replace('vlab-', '');
                state[id] = parseFloat(inp.value);
                var lab = document.getElementById('vlab-' + id + '-val');
                if (lab) lab.textContent = inp.value;
                document.getElementById('vlab-result').innerHTML = result();
            });
        });
        document.querySelectorAll('.vlab-tab').forEach(function (b) {
            b.classList.toggle('active', b.dataset.tab === state.tab);
        });
    }

    function loop() {
        var cv = document.getElementById('vlab-canvas');
        if (!cv) { raf = null; return; }
        draw(cv.getContext('2d'), cv.width, cv.height, (performance.now() - start) / 1000);
        raf = requestAnimationFrame(loop);
    }

    window.openLabToolbox = function () {
        if (document.getElementById('vlab-overlay')) return;
        var ov = document.createElement('div');
        ov.id = 'vlab-overlay'; ov.className = 'vlab-overlay';
        ov.innerHTML = '<div class="vlab-panel" role="dialog" aria-modal="true" aria-label="Hộp công cụ thí nghiệm">' +
            '<div class="vlab-head"><div><h2>🔬 Hộp công cụ thí nghiệm</h2><p>Mô phỏng tương tác Vật lí – Hóa học · kéo thanh trượt và quan sát</p></div>' +
            '<button class="vlab-close" onclick="closeLabToolbox()" aria-label="Đóng">✕</button></div>' +
            '<div class="vlab-search"><input type="search" id="vlab-search" placeholder="🔍 Tra cứu thí nghiệm: con lắc, ném xiên, chuẩn độ, mạch điện..." aria-label="Tra cứu thí nghiệm"></div>' +
            '<p id="vlab-empty" class="vlab-empty" style="display:none">Không tìm thấy thí nghiệm phù hợp, thử từ khóa khác nhé.</p>' +
            '<div class="vlab-main"><aside class="vlab-catalog" id="vlab-catalog"></aside>' +
            '<div class="vlab-body" id="vlab-body"></div></div></div>';
        ov.addEventListener('click', function (e) { if (e.target === ov) window.closeLabToolbox(); });
        document.body.appendChild(ov);
        ov.querySelectorAll('.vlab-tab').forEach(function (b) {
            b.addEventListener('click', function () { state.tab = b.dataset.tab; render(); });
        });
        var search = ov.querySelector('#vlab-search');
        if (search) search.addEventListener('input', function () {
            var q = search.value.trim().toLowerCase()
                .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
            var first = null;
            ov.querySelectorAll('.vlab-tab').forEach(function (b) {
                var name = b.textContent.toLowerCase()
                    .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
                var kw = (KEYWORDS[b.dataset.tab] || '');
                var show = !q || name.indexOf(q) >= 0 || kw.indexOf(q) >= 0;
                b.style.display = show ? '' : 'none';
                if (show && !first) first = b;
            });
            if (q) ov.querySelectorAll('.vlab-catalog details').forEach(function (d) { d.open = true; });
            var catFound = false;
            ov.querySelectorAll('.vlab-cat-item').forEach(function (b) {
                var hay = b.dataset.name || '';
                var show = !q || q.split(/\s+/).every(function (w) { return hay.indexOf(w) >= 0; });
                b.style.display = show ? '' : 'none';
                if (show) catFound = true;
            });
            var empty = ov.querySelector('#vlab-empty');
            if (empty) empty.style.display = (first || catFound) ? 'none' : '';
            if (q && first && first.dataset.tab !== state.tab) { state.tab = first.dataset.tab; render(); }
        });
        var body0 = document.getElementById('vlab-body');
        if (body0) body0.innerHTML = '<div class="vlab-stage" style="grid-column:1/-1;min-height:340px;text-align:center;padding:30px">' +
            '<div><div style="font-size:54px">🔬</div>' +
            '<p style="font-size:19px;font-weight:900;color:#1e3a8a;margin:10px 0 6px">Chọn một thí nghiệm trong menu bên trái</p>' +
            '<p style="color:#475569;font-weight:600;margin:0">Hoặc gõ vào ô tra cứu ở trên để tìm nhanh thí nghiệm Hóa học / Vật lí lớp 10–12.</p></div></div>';
        var cat = ov.querySelector('#vlab-catalog');
        if (cat && typeof renderLabCatalog === 'function') {
            renderLabCatalog(cat, function (item) {
                document.querySelectorAll('.vlab-tab').forEach(function (b) { b.classList.remove('active'); });
                if (typeof openLabCatalogItem === 'function') {
                    openLabCatalogItem(item, document.getElementById('vlab-body'));
                    document.getElementById('vlab-body').scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        }
        if (!raf) loop();
    };
    window.closeLabToolbox = function () {
        var ov = document.getElementById('vlab-overlay');
        if (ov) ov.remove();
        if (raf) { cancelAnimationFrame(raf); raf = null; }
    };
})();
