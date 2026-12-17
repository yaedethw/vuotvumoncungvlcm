// ============================================================
// VẼ ĐỒ THỊ HÀM SỐ VLCM
// - Vẽ tối đa 4 hàm y = f(x) cùng lúc, mỗi hàm một màu.
// - Tham số a, b, c chỉnh bằng thanh trượt (VD: y = a*x^2 + b*x + c).
// - Kéo để di chuyển, cuộn chuột/nút +/- để phóng to thu nhỏ.
// - Rê chuột/chạm để xem điểm, giá trị f(x), đạo hàm f'(x) và tiếp tuyến.
// - Đánh dấu nghiệm và cực trị gần đúng, tải ảnh PNG đồ thị.
// Biểu thức được phân tích bằng bộ phân tích riêng (không dùng eval),
// hỗ trợ: + - * / ^ ngoặc, nhân tắt (2x, 2(x+1)), sin cos tan asin acos
// atan ln log sqrt cbrt abs exp, hằng số pi, e. Gõ được cả 1,5 thay 1.5.
// ============================================================
(function () {
    'use strict';

    // ---------- Bộ phân tích biểu thức ----------
    var FUNCTIONS = {
        sin: Math.sin, cos: Math.cos, tan: Math.tan,
        asin: Math.asin, acos: Math.acos, atan: Math.atan,
        sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh,
        ln: Math.log, log: function (v) { return Math.log10(v); },
        log2: Math.log2, sqrt: Math.sqrt, cbrt: Math.cbrt,
        abs: Math.abs, exp: Math.exp, floor: Math.floor, ceil: Math.ceil
    };
    var CONSTANTS = { pi: Math.PI, e: Math.E, tau: Math.PI * 2 };

    function tokenize(input) {
        var text = String(input || '')
            .replace(/,/g, function (m, offset, whole) {
                return /\d/.test(whole[offset - 1] || '') && /\d/.test(whole[offset + 1] || '') ? '.' : m;
            })
            .replace(/π/g, 'pi').replace(/√/g, 'sqrt')
            .replace(/[×·]/g, '*').replace(/÷/g, '/').replace(/−/g, '-')
            .toLowerCase();
        var tokens = [], i = 0;
        while (i < text.length) {
            var ch = text[i];
            if (ch === ' ' || ch === '\t') { i++; continue; }
            if (/[0-9.]/.test(ch)) {
                var num = '';
                while (i < text.length && /[0-9.]/.test(text[i])) num += text[i++];
                if (!/^\d*\.?\d+$/.test(num)) throw new Error('Số không hợp lệ: ' + num);
                tokens.push({ type: 'num', value: parseFloat(num) });
                continue;
            }
            if (/[a-z]/.test(ch)) {
                var name = '';
                while (i < text.length && /[a-z0-9]/.test(text[i])) name += text[i++];
                tokens.push({ type: 'ident', value: name });
                continue;
            }
            if ('+-*/^()|'.indexOf(ch) !== -1) { tokens.push({ type: ch }); i++; continue; }
            throw new Error('Ký tự không hiểu được: ' + ch);
        }
        return tokens;
    }

    function compileExpression(input) {
        var tokens = tokenize(input);
        if (!tokens.length) throw new Error('Bạn nhập hàm số nhé, ví dụ x^2 - 2x + 1');
        var pos = 0;
        function peek() { return tokens[pos]; }
        function next() { return tokens[pos++]; }
        function expect(type) {
            var t = next();
            if (!t || t.type !== type) throw new Error('Thiếu dấu ' + type);
        }
        function parseExpr() {
            var node = parseTerm();
            while (peek() && (peek().type === '+' || peek().type === '-')) {
                var op = next().type, right = parseTerm();
                node = (function (l, r, o) {
                    return function (x, p) { return o === '+' ? l(x, p) + r(x, p) : l(x, p) - r(x, p); };
                })(node, right, op);
            }
            return node;
        }
        function startsFactor(t) {
            return t && (t.type === 'num' || t.type === 'ident' || t.type === '(');
        }
        function parseTerm() {
            var node = parseFactor();
            while (peek() && (peek().type === '*' || peek().type === '/' || startsFactor(peek()))) {
                var op = '*';
                if (peek().type === '*' || peek().type === '/') op = next().type;
                var right = parseFactor();
                node = (function (l, r, o) {
                    return function (x, p) { return o === '*' ? l(x, p) * r(x, p) : l(x, p) / r(x, p); };
                })(node, right, op);
            }
            return node;
        }
        function parseFactor() {
            // Dấu trừ đứng trước lũy thừa: -x^2 hiểu là -(x^2) như toán học.
            if (peek() && peek().type === '-') {
                next();
                var negated = parseFactor();
                return function (x, p) { return -negated(x, p); };
            }
            if (peek() && peek().type === '+') { next(); return parseFactor(); }
            var base = parsePrimary();
            if (peek() && peek().type === '^') {
                next();
                var exponent = parseFactor();
                return function (x, p) { return Math.pow(base(x, p), exponent(x, p)); };
            }
            return base;
        }
        function parseUnary() {
            if (peek() && peek().type === '-') {
                next();
                var inner = parseUnary();
                return function (x, p) { return -inner(x, p); };
            }
            if (peek() && peek().type === '+') { next(); return parseUnary(); }
            return parsePrimary();
        }
        function parsePrimary() {
            var t = next();
            if (!t) throw new Error('Biểu thức chưa hoàn chỉnh');
            if (t.type === 'num') { var v = t.value; return function () { return v; }; }
            if (t.type === '(') { var inner = parseExpr(); expect(')'); return inner; }
            if (t.type === '|') {
                var absInner = parseExpr(); expect('|');
                return function (x, p) { return Math.abs(absInner(x, p)); };
            }
            if (t.type === 'ident') {
                var name = t.value;
                if (name === 'x') return function (x) { return x; };
                if (name === 'a' || name === 'b' || name === 'c') {
                    return function (x, p) { return (p && p[name]) || 0; };
                }
                if (Object.prototype.hasOwnProperty.call(CONSTANTS, name)) {
                    var c = CONSTANTS[name];
                    return function () { return c; };
                }
                if (Object.prototype.hasOwnProperty.call(FUNCTIONS, name)) {
                    expect('(');
                    var arg = parseExpr();
                    expect(')');
                    var fn = FUNCTIONS[name];
                    return function (x, p) { return fn(arg(x, p)); };
                }
                throw new Error('Chưa hiểu "' + name + '". Dùng x, a, b, c, pi, e hoặc sin, cos, sqrt...');
            }
            throw new Error('Biểu thức chưa đúng chỗ dấu ' + t.type);
        }
        var compiled = parseExpr();
        if (pos < tokens.length) throw new Error('Biểu thức thừa phần cuối, bạn kiểm tra lại nhé');
        return compiled;
    }

    // ---------- Giao diện ----------
    var COLORS = ['#2563eb', '#dc2626', '#16a34a', '#9333ea'];
    var PRESETS = [
        ['Bậc hai: x^2 - 2x - 3', 'x^2 - 2x - 3'],
        ['Bậc ba: x^3 - 3x', 'x^3 - 3x'],
        ['Phân thức: (2x+1)/(x-1)', '(2x+1)/(x-1)'],
        ['Căn: sqrt(x+2)', 'sqrt(x+2)'],
        ['Mũ: 2^x', '2^x'],
        ['Logarit: ln(x)', 'ln(x)'],
        ['Lượng giác: sin(x)', 'sin(x)'],
        ['Tham số: a*x^2 + b*x + c', 'a*x^2 + b*x + c'],
        ['Trị tuyệt đối: |x-1|', '|x-1|']
    ];
    var state = {
        functions: [{ expr: 'x^2 - 2x - 3', visible: true, compiled: null, error: '' }],
        params: { a: 1, b: 0, c: 0 },
        scale: 42,          // pixel cho 1 đơn vị
        originX: null,      // pixel của gốc tọa độ, null = giữa canvas
        originY: null,
        showTangent: true,
        showMarkers: true,
        traceX: null,
        built: false
    };
    var els = {};

    function esc(text) {
        return String(text == null ? '' : text)
            .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }
    function fmt(n) {
        if (!isFinite(n)) return '—';
        var rounded = Math.round(n * 1000) / 1000;
        return String(rounded).replace('.', ',');
    }

    function buildUI() {
        if (state.built) return;
        state.built = true;
        var overlay = document.createElement('div');
        overlay.id = 'vlcm-graph-overlay';
        overlay.className = 'hidden';
        overlay.innerHTML =
            '<div class="vg-panel" role="dialog" aria-modal="true" aria-label="Vẽ đồ thị hàm số">' +
                '<div class="vg-head">' +
                    '<div><h2>📈 Vẽ đồ thị hàm số</h2>' +
                    '<p>Nhập hàm y = f(x), kéo để di chuyển, cuộn chuột để phóng to. Tham số a, b, c chỉnh bằng thanh trượt.</p></div>' +
                    '<button type="button" class="vg-close" id="vg-close" aria-label="Đóng">✕</button>' +
                '</div>' +
                '<div class="vg-body">' +
                    '<aside class="vg-controls">' +
                        '<label class="vg-label">Hàm mẫu</label>' +
                        '<select id="vg-preset" class="vg-select">' +
                            PRESETS.map(function (p, i) {
                                return '<option value="' + i + '">' + esc(p[0]) + '</option>';
                            }).join('') +
                        '</select>' +
                        '<div id="vg-functions"></div>' +
                        '<button type="button" class="vg-btn" id="vg-add">＋ Thêm hàm</button>' +
                        '<div class="vg-keys">' +
                            ['x^2', 'x^3', 'sqrt(', 'sin(', 'cos(', 'tan(', 'ln(', 'log(', 'pi', '|', '(', ')', '^', '/']
                                .map(function (k) {
                                    return '<button type="button" data-key="' + esc(k) + '">' + esc(k) + '</button>';
                                }).join('') +
                        '</div>' +
                        '<div id="vg-params"></div>' +
                        '<label class="vg-check"><input type="checkbox" id="vg-tangent" checked> Hiện tiếp tuyến và đạo hàm</label>' +
                        '<label class="vg-check"><input type="checkbox" id="vg-markers" checked> Đánh dấu nghiệm và cực trị</label>' +
                        '<div class="vg-row">' +
                            '<button type="button" class="vg-btn" id="vg-zoom-in">＋ Phóng to</button>' +
                            '<button type="button" class="vg-btn" id="vg-zoom-out">－ Thu nhỏ</button>' +
                            '<button type="button" class="vg-btn" id="vg-reset">⌂ Đặt lại</button>' +
                        '</div>' +
                        '<button type="button" class="vg-btn vg-btn-primary" id="vg-download">⬇ Tải ảnh đồ thị (PNG)</button>' +
                        '<div id="vg-readout" class="vg-readout">Rê chuột hoặc chạm lên đồ thị để xem điểm, f(x) và f′(x).</div>' +
                    '</aside>' +
                    '<div class="vg-canvas-wrap"><canvas id="vg-canvas"></canvas></div>' +
                '</div>' +
            '</div>';
        document.body.appendChild(overlay);
        els.overlay = overlay;
        els.canvas = overlay.querySelector('#vg-canvas');
        els.functions = overlay.querySelector('#vg-functions');
        els.params = overlay.querySelector('#vg-params');
        els.readout = overlay.querySelector('#vg-readout');

        overlay.querySelector('#vg-close').addEventListener('click', closeGraphPlotter);
        overlay.addEventListener('click', function (event) {
            if (event.target === overlay) closeGraphPlotter();
        });
        overlay.querySelector('#vg-preset').addEventListener('change', function (event) {
            var preset = PRESETS[Number(event.target.value)];
            if (!preset) return;
            state.functions[0].expr = preset[1];
            renderFunctionInputs();
            draw();
        });
        overlay.querySelector('#vg-add').addEventListener('click', function () {
            if (state.functions.length >= 4) return;
            state.functions.push({ expr: 'sin(x)', visible: true, compiled: null, error: '' });
            renderFunctionInputs();
            draw();
        });
        overlay.querySelector('.vg-keys').addEventListener('click', function (event) {
            var key = event.target.getAttribute && event.target.getAttribute('data-key');
            if (!key) return;
            var input = els.functions.querySelector('input:focus') ||
                els.functions.querySelector('.vg-expr');
            if (!input) return;
            var start = input.selectionStart || input.value.length;
            input.value = input.value.slice(0, start) + key + input.value.slice(start);
            input.focus();
            input.setSelectionRange(start + key.length, start + key.length);
            input.dispatchEvent(new Event('input', { bubbles: true }));
        });
        overlay.querySelector('#vg-tangent').addEventListener('change', function (event) {
            state.showTangent = event.target.checked;
            draw();
        });
        overlay.querySelector('#vg-markers').addEventListener('change', function (event) {
            state.showMarkers = event.target.checked;
            draw();
        });
        overlay.querySelector('#vg-zoom-in').addEventListener('click', function () { zoom(1.25); });
        overlay.querySelector('#vg-zoom-out').addEventListener('click', function () { zoom(0.8); });
        overlay.querySelector('#vg-reset').addEventListener('click', function () {
            state.scale = 42; state.originX = null; state.originY = null; state.traceX = null;
            draw();
        });
        overlay.querySelector('#vg-download').addEventListener('click', function () {
            var link = document.createElement('a');
            link.download = 'do-thi-vlcm.png';
            link.href = els.canvas.toDataURL('image/png');
            link.click();
        });
        window.addEventListener('resize', function () {
            if (!els.overlay.classList.contains('hidden')) draw();
        });
        bindCanvas();
        renderFunctionInputs();
        renderParams();
    }

    function renderFunctionInputs() {
        els.functions.innerHTML = state.functions.map(function (fn, i) {
            return '<div class="vg-fn">' +
                '<span class="vg-dot" style="background:' + COLORS[i] + '"></span>' +
                '<label>y =</label>' +
                '<input class="vg-expr" data-index="' + i + '" value="' + esc(fn.expr) +
                    '" placeholder="Ví dụ: x^2 - 2x + 1" autocomplete="off" spellcheck="false">' +
                '<button type="button" class="vg-icon" data-toggle="' + i + '" title="Ẩn/hiện hàm">' +
                    (fn.visible ? '👁' : '🚫') + '</button>' +
                (state.functions.length > 1
                    ? '<button type="button" class="vg-icon" data-remove="' + i + '" title="Xóa hàm">✕</button>'
                    : '') +
                '<div class="vg-error" data-error="' + i + '"></div>' +
            '</div>';
        }).join('');
        els.functions.querySelectorAll('.vg-expr').forEach(function (input) {
            input.addEventListener('input', function () {
                state.functions[Number(input.getAttribute('data-index'))].expr = input.value;
                draw();
            });
        });
        els.functions.querySelectorAll('[data-toggle]').forEach(function (button) {
            button.addEventListener('click', function () {
                var fn = state.functions[Number(button.getAttribute('data-toggle'))];
                fn.visible = !fn.visible;
                renderFunctionInputs();
                draw();
            });
        });
        els.functions.querySelectorAll('[data-remove]').forEach(function (button) {
            button.addEventListener('click', function () {
                state.functions.splice(Number(button.getAttribute('data-remove')), 1);
                renderFunctionInputs();
                draw();
            });
        });
    }

    function renderParams() {
        els.params.innerHTML = ['a', 'b', 'c'].map(function (name) {
            return '<div class="vg-param">' +
                '<label>' + name + ' = <strong id="vg-param-' + name + '">' + fmt(state.params[name]) + '</strong></label>' +
                '<input type="range" min="-5" max="5" step="0.1" value="' + state.params[name] +
                    '" data-param="' + name + '">' +
            '</div>';
        }).join('');
        els.params.querySelectorAll('[data-param]').forEach(function (slider) {
            slider.addEventListener('input', function () {
                var name = slider.getAttribute('data-param');
                state.params[name] = Number(slider.value);
                document.getElementById('vg-param-' + name).textContent = fmt(state.params[name]);
                draw();
            });
        });
    }

    function zoom(factor) {
        state.scale = Math.max(4, Math.min(400, state.scale * factor));
        draw();
    }

    function bindCanvas() {
        var canvas = els.canvas;
        var dragging = null;
        function position(event) {
            var rect = canvas.getBoundingClientRect();
            var touch = event.touches && event.touches[0];
            return {
                x: (touch ? touch.clientX : event.clientX) - rect.left,
                y: (touch ? touch.clientY : event.clientY) - rect.top
            };
        }
        canvas.addEventListener('pointerdown', function (event) {
            dragging = position(event);
            canvas.setPointerCapture(event.pointerId);
        });
        canvas.addEventListener('pointermove', function (event) {
            var point = position(event);
            if (dragging) {
                state.originX = origin().x + (point.x - dragging.x);
                state.originY = origin().y + (point.y - dragging.y);
                dragging = point;
            } else {
                state.traceX = (point.x - origin().x) / state.scale;
            }
            draw();
        });
        canvas.addEventListener('pointerup', function () { dragging = null; });
        canvas.addEventListener('pointerleave', function () {
            dragging = null;
            state.traceX = null;
            draw();
        });
        canvas.addEventListener('wheel', function (event) {
            event.preventDefault();
            zoom(event.deltaY < 0 ? 1.12 : 0.89);
        }, { passive: false });
    }

    function origin() {
        var rect = els.canvas.getBoundingClientRect();
        return {
            x: state.originX == null ? rect.width / 2 : state.originX,
            y: state.originY == null ? rect.height / 2 : state.originY
        };
    }

    function compileAll() {
        state.functions.forEach(function (fn, i) {
            try {
                fn.compiled = compileExpression(fn.expr);
                fn.error = '';
            } catch (e) {
                fn.compiled = null;
                fn.error = e.message;
            }
            var errorEl = els.functions.querySelector('[data-error="' + i + '"]');
            if (errorEl) errorEl.textContent = fn.error;
        });
    }

    function gridStep() {
        var raw = 64 / state.scale;
        var power = Math.pow(10, Math.floor(Math.log10(raw)));
        var candidates = [1, 2, 5, 10];
        for (var i = 0; i < candidates.length; i++) {
            if (candidates[i] * power >= raw) return candidates[i] * power;
        }
        return 10 * power;
    }

    function findMarkers(fn, xMin, xMax) {
        var roots = [], extrema = [];
        var steps = 800, prevX = xMin, prevY = fn(prevX, state.params);
        var prevSlope = null;
        for (var i = 1; i <= steps; i++) {
            var x = xMin + (xMax - xMin) * i / steps;
            var y = fn(x, state.params);
            if (isFinite(prevY) && isFinite(y) && Math.abs(y - prevY) < 50) {
                if (prevY === 0) roots.push(prevX);
                else if (prevY * y < 0) {
                    var lo = prevX, hi = x;
                    for (var k = 0; k < 40; k++) {
                        var mid = (lo + hi) / 2;
                        if (fn(lo, state.params) * fn(mid, state.params) <= 0) hi = mid; else lo = mid;
                    }
                    roots.push((lo + hi) / 2);
                }
                var slope = y - prevY;
                if (prevSlope !== null && prevSlope * slope < 0) extrema.push(prevX);
                if (slope !== 0) prevSlope = slope;
            }
            prevX = x; prevY = y;
        }
        return { roots: roots.slice(0, 12), extrema: extrema.slice(0, 12) };
    }

    function draw() {
        if (!els.canvas || els.overlay.classList.contains('hidden')) return;
        compileAll();
        var canvas = els.canvas;
        var rect = canvas.getBoundingClientRect();
        var dpr = window.devicePixelRatio || 1;
        canvas.width = Math.max(300, Math.round(rect.width * dpr));
        canvas.height = Math.max(300, Math.round(rect.height * dpr));
        var ctx = canvas.getContext('2d');
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        var width = rect.width, height = rect.height;
        var o = origin();
        var xMin = -o.x / state.scale, xMax = (width - o.x) / state.scale;
        var yMin = -(height - o.y) / state.scale, yMax = o.y / state.scale;
        function px(x) { return o.x + x * state.scale; }
        function py(y) { return o.y - y * state.scale; }

        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, width, height);
        var step = gridStep();
        ctx.font = '11px Be Vietnam Pro, sans-serif';
        for (var gx = Math.ceil(xMin / step) * step; gx <= xMax; gx += step) {
            ctx.strokeStyle = Math.abs(gx) < 1e-9 ? '#334155' : '#e2e8f0';
            ctx.lineWidth = Math.abs(gx) < 1e-9 ? 1.6 : 1;
            ctx.beginPath(); ctx.moveTo(px(gx), 0); ctx.lineTo(px(gx), height); ctx.stroke();
            if (Math.abs(gx) > 1e-9) {
                ctx.fillStyle = '#64748b';
                ctx.fillText(fmt(gx), px(gx) + 3, Math.min(height - 6, o.y + 14));
            }
        }
        for (var gy = Math.ceil(yMin / step) * step; gy <= yMax; gy += step) {
            ctx.strokeStyle = Math.abs(gy) < 1e-9 ? '#334155' : '#e2e8f0';
            ctx.lineWidth = Math.abs(gy) < 1e-9 ? 1.6 : 1;
            ctx.beginPath(); ctx.moveTo(0, py(gy)); ctx.lineTo(width, py(gy)); ctx.stroke();
            if (Math.abs(gy) > 1e-9) {
                ctx.fillStyle = '#64748b';
                ctx.fillText(fmt(gy), Math.min(width - 34, o.x + 5), py(gy) - 4);
            }
        }
        ctx.fillStyle = '#334155';
        ctx.font = 'bold 13px Be Vietnam Pro, sans-serif';
        ctx.fillText('x', width - 16, Math.max(14, Math.min(height - 8, o.y - 8)));
        ctx.fillText('y', Math.min(width - 16, o.x + 8), 16);
        ctx.fillText('O', o.x + 5, o.y + 15);

        var readoutParts = [];
        state.functions.forEach(function (fn, index) {
            if (!fn.visible || !fn.compiled) return;
            ctx.strokeStyle = COLORS[index];
            ctx.lineWidth = 2.6;
            ctx.beginPath();
            var drawing = false;
            for (var pixel = 0; pixel <= width; pixel += 1) {
                var x = (pixel - o.x) / state.scale;
                var y = fn.compiled(x, state.params);
                if (!isFinite(y) || y < yMin - 2 || y > yMax + 2) { drawing = false; continue; }
                if (!drawing) { ctx.moveTo(pixel, py(y)); drawing = true; }
                else ctx.lineTo(pixel, py(y));
            }
            ctx.stroke();

            if (state.showMarkers) {
                var markers = findMarkers(fn.compiled, xMin, xMax);
                ctx.fillStyle = COLORS[index];
                markers.roots.forEach(function (root) {
                    ctx.beginPath(); ctx.arc(px(root), py(0), 4.5, 0, Math.PI * 2); ctx.fill();
                    ctx.fillText('x=' + fmt(root), px(root) + 6, py(0) - 8);
                });
                markers.extrema.forEach(function (ex) {
                    var ey = fn.compiled(ex, state.params);
                    if (!isFinite(ey)) return;
                    ctx.beginPath(); ctx.arc(px(ex), py(ey), 4.5, 0, Math.PI * 2); ctx.fill();
                    ctx.fillText('(' + fmt(ex) + '; ' + fmt(ey) + ')', px(ex) + 6, py(ey) - 8);
                });
            }

            if (state.traceX !== null) {
                var tx = state.traceX;
                var ty = fn.compiled(tx, state.params);
                if (isFinite(ty)) {
                    var h = 1e-5;
                    var slope = (fn.compiled(tx + h, state.params) - fn.compiled(tx - h, state.params)) / (2 * h);
                    if (state.showTangent && isFinite(slope)) {
                        ctx.strokeStyle = COLORS[index];
                        ctx.globalAlpha = 0.45;
                        ctx.setLineDash([6, 5]);
                        ctx.lineWidth = 1.6;
                        ctx.beginPath();
                        ctx.moveTo(px(xMin), py(ty + slope * (xMin - tx)));
                        ctx.lineTo(px(xMax), py(ty + slope * (xMax - tx)));
                        ctx.stroke();
                        ctx.setLineDash([]);
                        ctx.globalAlpha = 1;
                    }
                    ctx.fillStyle = COLORS[index];
                    ctx.beginPath(); ctx.arc(px(tx), py(ty), 5.5, 0, Math.PI * 2); ctx.fill();
                    readoutParts.push(
                        '<strong style="color:' + COLORS[index] + '">y = ' + esc(fn.expr) + '</strong>: ' +
                        'x = ' + fmt(tx) + ', f(x) = ' + fmt(ty) +
                        (isFinite(slope) ? ', f′(x) = ' + fmt(slope) : ''));
                }
            }
        });
        els.readout.innerHTML = readoutParts.length
            ? readoutParts.join('<br>')
            : 'Rê chuột hoặc chạm lên đồ thị để xem điểm, f(x) và f′(x). Kéo để di chuyển đồ thị.';
    }

    window.openGraphPlotter = function () {
        buildUI();
        els.overlay.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        requestAnimationFrame(draw);
    };
    function closeGraphPlotter() {
        if (els.overlay) els.overlay.classList.add('hidden');
        document.body.style.overflow = '';
    }
    window.closeGraphPlotter = closeGraphPlotter;
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') closeGraphPlotter();
    });

    window.VLCMGraph = { compileExpression: compileExpression };
})();
