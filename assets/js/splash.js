/*
 * Màn chào trang chủ (xem splash.css): thanh tải -> mưa icon logo Locket phủ màn hình -> icon đổ xuống lộ trang chủ.
 * Cần: <div id="lgSplash" data-icons="url1,url2,..."> trong trang. Xong thì thêm class lg-hero-in cho <html>.
 */
(function () {
    var root = document.documentElement;
    var splash = document.getElementById('lgSplash');

    function heroIn() {
        root.classList.add('lg-hero-in');
    }

    if (!splash || root.classList.contains('lg-no-splash') || matchMedia('(prefers-reduced-motion: reduce)').matches) {
        if (splash) splash.remove();
        requestAnimationFrame(heroIn);
        return;
    }

    try { sessionStorage.setItem('lgSplashSeen', '1'); } catch (e) {}

    var bar = splash.querySelector('.lgs-bar');
    var label = splash.querySelector('.lgs-label');
    var canvas = splash.querySelector('canvas');
    var ctx = canvas.getContext('2d');
    var icons = (splash.dataset.icons || '').split(',').filter(Boolean);
    var images = [];
    var start = performance.now();
    var pageLoaded = document.readyState === 'complete';
    window.addEventListener('load', function () { pageLoaded = true; });

    icons.forEach(function (src) {
        var img = new Image();
        img.decoding = 'async';
        img.src = src;
        images.push(img);
    });

    function iconsReady() {
        return images.every(function (img) { return img.complete; });
    }

    /* ---------- 1. Thanh tải: chạy đều ~1.3s, chờ trang tải xong (tối đa 3s) ---------- */
    function tickProgress(now) {
        var t = now - start;
        var target = Math.min(1, t / 1300);
        if ((!pageLoaded || !iconsReady()) && t < 3000) target = Math.min(target, .9);
        bar.style.width = Math.round(target * 100) + '%';
        if (target >= 1) {
            label.textContent = 'Sẵn sàng!';
            setTimeout(rain, 220);
            return;
        }
        requestAnimationFrame(tickProgress);
    }
    requestAnimationFrame(tickProgress);

    /* ---------- 2. Mưa icon ---------- */
    var W, H, dpr, size, tiles = [];

    function setupCanvas() {
        dpr = Math.min(2, window.devicePixelRatio || 1);
        W = window.innerWidth;
        H = window.innerHeight;
        canvas.width = W * dpr;
        canvas.height = H * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        size = Math.max(54, Math.min(96, Math.round(W / 14)));
    }

    var SPRITE_PAD = 24;
    var sprites = {};

    function sprite(key, img, color) {
        if (sprites[key]) return sprites[key];
        var full = (size + SPRITE_PAD * 2);
        var c = document.createElement('canvas');
        c.width = c.height = Math.ceil(full * dpr);
        var g = c.getContext('2d');
        g.scale(dpr, dpr);
        g.translate(SPRITE_PAD, SPRITE_PAD);
        g.shadowColor = 'rgba(160, 40, 90, .25)';
        g.shadowBlur = 14;
        g.shadowOffsetY = 6;
        var r = size * .24;
        g.beginPath();
        g.moveTo(r, 0); g.arcTo(size, 0, size, size, r); g.arcTo(size, size, 0, size, r); g.arcTo(0, size, 0, 0, r); g.arcTo(0, 0, size, 0, r);
        g.closePath();
        g.fillStyle = '#ffffff';
        g.fill();
        g.shadowColor = 'transparent';
        g.clip();
        if (img) g.drawImage(img, 0, 0, size, size);
        else { g.fillStyle = color; g.fillRect(0, 0, size, size); }
        sprites[key] = c;
        return c;
    }

    function drawTile(t) {
        var k = t.s / size;
        var full = (size + SPRITE_PAD * 2) * k;
        ctx.save();
        ctx.translate(t.x + t.s / 2, t.y + t.s / 2);
        ctx.rotate(t.r);
        ctx.drawImage(t.sprite, -full / 2, -full / 2, full, full);
        ctx.restore();
    }

    function buildTiles() {
        var gap = Math.round(size * .1);
        var step = size + gap;
        var cols = Math.ceil(W / step) + 1;
        var rows = Math.ceil(H / step) + 1;
        var offsetX = (W - cols * step) / 2;
        var palette = ['#ff8fb8', '#f472b6', '#c4b5fd', '#93c5fd', '#86efac', '#fda4af'];
        var ready = images.filter(function (img) { return img.complete && img.naturalWidth; });
        for (var row = 0; row < rows; row++) {
            for (var col = 0; col < cols; col++) {
                var s = size * (.92 + Math.random() * .16);
                var targetY = H - (row + 1) * step + (Math.random() * 10 - 5);
                tiles.push({
                    s: s,
                    x: offsetX + col * step + (Math.random() * 12 - 6),
                    y: -s - Math.random() * H * .5 - row * step * .35,
                    ty: targetY,
                    vy: 0,
                    vx: 0,
                    r: (Math.random() - .5) * .5,
                    tr: (Math.random() - .5) * .22,
                    vr: 0,
                    delay: row * 55 + Math.random() * 160,
                    landed: false,
                    sprite: ready.length
                        ? (function (i) { return sprite('img' + i, ready[i]); })(Math.floor(Math.random() * ready.length))
                        : (function (color) { return sprite(color, null, color); })(palette[Math.floor(Math.random() * palette.length)]),
                });
            }
        }
    }

    var phase = 'fill';
    var phaseStart = 0;
    var last = 0;

    function frame(now) {
        var dt = Math.min(32, now - last) / 1000;
        last = now;
        var elapsed = now - phaseStart;
        ctx.clearRect(0, 0, W, H);

        var allLanded = true;
        var allGone = true;

        for (var i = 0; i < tiles.length; i++) {
            var t = tiles[i];
            if (phase === 'fill') {
                if (elapsed < t.delay) { allLanded = false; continue; }
                if (!t.landed) {
                    t.vy += 2600 * dt;
                    t.y += t.vy * dt;
                    t.r += (t.tr - t.r) * Math.min(1, dt * 6);
                    if (t.y >= t.ty) {
                        t.y = t.ty;
                        t.vy = -t.vy * .22;
                        if (Math.abs(t.vy) < 60) { t.vy = 0; t.landed = true; }
                    }
                    if (!t.landed) allLanded = false;
                }
            } else {
                if (elapsed < t.delay) { allGone = false; drawTile(t); continue; }
                t.vy += 2400 * dt;
                t.y += t.vy * dt;
                t.x += t.vx * dt;
                t.r += t.vr * dt;
                if (t.y < H + t.s * 1.5) allGone = false;
            }
            drawTile(t);
        }

        if (phase === 'fill' && allLanded) {
            /* phủ kín rồi: ẩn nền màn chào, icon đổ xuống để lộ trang chủ */
            phase = 'drop';
            phaseStart = now;
            splash.classList.add('is-raining');
            heroIn();
            tiles.forEach(function (t) {
                t.vy = -(120 + Math.random() * 380);
                t.vx = (Math.random() - .5) * 260;
                t.vr = (Math.random() - .5) * 5;
                t.delay = 60 + Math.random() * 220 + (H - t.ty) / H * 120;
            });
        }

        if (phase === 'drop' && allGone) {
            finish();
            return;
        }
        requestAnimationFrame(frame);
    }

    var started = false;
    function rain() {
        if (started) return;
        started = true;
        setupCanvas();
        buildTiles();
        phaseStart = last = performance.now();
        requestAnimationFrame(frame);
    }

    var finished = false;
    function finish() {
        if (finished) return;
        finished = true;
        heroIn();
        splash.classList.add('is-done');
        setTimeout(function () { splash.remove(); }, 400);
    }

    /* Bấm vào màn chào để bỏ qua; chống kẹt nếu tab bị ẩn lâu */
    splash.addEventListener('click', finish);
    setTimeout(finish, 11000);
})();
