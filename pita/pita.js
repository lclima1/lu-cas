/* pitá · the square mark (pi / tá), its dots, the interactive mark and the transitions
   lu-cas.org (black)  →  pitá (warm light)  →  Capiva (teal, playful) / Tactus (calm) */
(function (G) {
  "use strict";
  var D = "M40.64 33.24Q40.64 39.20 38.10 42.24Q35.56 45.29 30.87 45.29Q26.84 45.29 24.39 42.66V53.39H15.67V21.63H22.77L23.51 24.91Q26.05 21.10 30.87 21.10Q35.56 21.10 38.10 24.17Q40.64 27.23 40.64 33.24ZM24.30 32.45V33.89Q24.30 36.08 25.26 37.46Q26.23 38.84 28.15 38.84Q31.92 38.84 31.92 34.33V32.01Q31.92 27.54 28.15 27.54Q26.23 27.54 25.26 28.90Q24.30 30.26 24.30 32.45Z M43.40 18.91V13.0H52.12V18.91ZM43.40 44.76V21.63H52.12V44.76Z M31.05 63.34V69.25H26.14V78.06Q26.14 79.63 26.66 80.36Q27.19 81.08 28.59 81.08H31.05V86.21Q29.99 86.56 28.33 86.78Q26.66 87.0 25.44 87.0Q21.58 87.0 19.50 85.59Q17.42 84.19 17.42 80.82V69.25H14.18V63.34H17.77L19.65 56.33H26.14V63.34Z M40.55 60.53 44.58 54.70H53.04L53.13 54.88L46.16 60.53ZM56.72 70.35V79.37Q56.72 80.12 57.07 80.60Q57.42 81.08 58.12 81.08H59.70V86.12Q59.57 86.21 59.02 86.40Q58.47 86.60 57.47 86.80Q56.46 87.0 55.14 87.0Q52.60 87.0 50.96 86.23Q49.32 85.46 48.70 84.10Q47.04 85.42 44.98 86.21Q42.92 87.0 40.16 87.0Q32.01 87.0 32.01 80.51Q32.01 77.14 33.83 75.36Q35.65 73.59 39.06 72.93Q42.48 72.27 48.00 72.27V71.13Q48.00 69.78 47.06 69.08Q46.12 68.37 44.63 68.37Q43.27 68.37 42.28 68.86Q41.30 69.34 41.30 70.39V70.57H32.71Q32.67 70.35 32.67 69.95Q32.67 66.67 35.80 64.74Q38.93 62.81 44.76 62.81Q50.06 62.81 53.39 64.58Q56.72 66.36 56.72 70.35ZM40.73 79.37Q40.73 81.56 43.71 81.56Q45.42 81.56 46.71 80.64Q48.00 79.72 48.00 78.36V76.39Q44.28 76.39 42.50 77.20Q40.73 78.01 40.73 79.37Z";
  var INK = "#151311", PAPER = "#f4efe7", TAU = Math.PI * 2;
  var reduce = G.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function sm(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  function back(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; var c = 1.9; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); }
  function hex(c) { return [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)]; }
  function mix(a, b, t) { var A = hex(a), B = hex(b); return "rgb(" + Math.round(A[0] + (B[0] - A[0]) * t) + "," + Math.round(A[1] + (B[1] - A[1]) * t) + "," + Math.round(A[2] + (B[2] - A[2]) * t) + ")"; }
  var PATH = null; function path() { return PATH || (PATH = new Path2D(D)); }

  /* the letters as a grid of dots (100-unit square) */
  var PTS = null;
  function points(step) {
    if (PTS) return PTS; step = step || 2.6;
    var c = document.createElement("canvas"), S = 400; c.width = c.height = S;
    var x = c.getContext("2d"); x.scale(S / 100, S / 100); x.fill(path());
    var px = x.getImageData(0, 0, S, S).data, out = [];
    for (var gy = step / 2; gy < 100; gy += step) for (var gx = step / 2; gx < 100; gx += step) {
      var i = (Math.round(gy * S / 100) * S + Math.round(gx * S / 100)) * 4 + 3;
      if (px[i] > 120) out.push([gx, gy]);
    }
    return (PTS = out);
  }
  var HT = null, STEP = 2.5;
  function halftone() {
    if (HT) return HT;
    var c = document.createElement("canvas"), S = 500; c.width = c.height = S;
    var x = c.getContext("2d"); x.scale(S / 100, S / 100); x.fill(path());
    var px = x.getImageData(0, 0, S, S).data, out = [], cell = STEP * S / 100;
    for (var gy = STEP / 2; gy < 100; gy += STEP) for (var gx = STEP / 2; gx < 100; gx += STEP) {
      var x0 = Math.round((gx - STEP / 2) * S / 100), y0 = Math.round((gy - STEP / 2) * S / 100), sum = 0, n = 0;
      for (var yy = y0; yy < y0 + cell; yy += 2) for (var xx = x0; xx < x0 + cell; xx += 2) { if (xx < S && yy < S) { sum += px[(yy * S + xx) * 4 + 3]; n++; } }
      var cov = n ? sum / n / 255 : 0;
      if (cov > .06) out.push([gx, gy, STEP * .5 * .94 * Math.sqrt(cov)]);
    }
    return (HT = out);
  }
  function subset(n) { var p = points(), out = []; for (var i = 0; i < n; i++) out.push(p[Math.floor(i * p.length / n)]); return out; }

  /* draw the mark: square (sq 0..1), solid letters (solid 0..1), letter dots (dots 0..1) */
  function drawMark(ctx, x, y, s, o) {
    o = o || {};
    var sq = o.sq == null ? 1 : o.sq;
    if (sq > 0) { var q = s * sq; ctx.fillStyle = o.ink || INK; ctx.fillRect(x + (s - q) / 2, y + (s - q) / 2, q, q); }
    if (o.solid != null && o.solid > 0) { ctx.save(); ctx.globalAlpha = o.solid; ctx.translate(x, y); ctx.scale(s / 100, s / 100); ctx.fillStyle = o.paper || PAPER; ctx.fill(path()); ctx.restore(); }
    var da = o.dots == null ? 1 : o.dots;
    if (da > 0) {
      var h = halftone(), k = s / 100, ds = o.dotScale == null ? 1 : o.dotScale;
      ctx.globalAlpha = da; ctx.fillStyle = o.paper || PAPER; ctx.beginPath();
      for (var i = 0; i < h.length; i++) { var r = h[i][2] * k * ds; if (r < .3) continue; ctx.moveTo(x + h[i][0] * k + r, y + h[i][1] * k); ctx.arc(x + h[i][0] * k, y + h[i][1] * k, r, 0, TAU); }
      ctx.fill(); ctx.globalAlpha = 1;
    }
  }
  function drawDots(ctx, x, y, s, col, r, alpha) {
    var p = points(), k = s / 100; ctx.fillStyle = col; ctx.globalAlpha = alpha == null ? 1 : alpha; ctx.beginPath();
    for (var i = 0; i < p.length; i++) { ctx.moveTo(x + p[i][0] * k + r, y + p[i][1] * k); ctx.arc(x + p[i][0] * k, y + p[i][1] * k, r, 0, TAU); }
    ctx.fill(); ctx.globalAlpha = 1;
  }

  function overlay(z) {
    var cv = document.createElement("canvas"), dpr = Math.min(G.devicePixelRatio || 1, 2), W = innerWidth, H = innerHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    cv.style.cssText = "position:fixed;inset:0;width:100%;height:100%;z-index:" + (z || 90) + ";pointer-events:none";
    document.body.appendChild(cv);
    var ctx = cv.getContext("2d"); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { cv: cv, ctx: ctx, W: W, H: H };
  }
  function anim(dur, fn, done) {
    var t0 = performance.now();
    (function f(now) { var k = Math.min(1, (now - t0) / dur); fn(k, (now - t0) / 1000); if (k < 1) requestAnimationFrame(f); else if (done) done(); })(t0);
  }
  function centerS(W, H) { return Math.min(W, H) * .38; }

  /* ---------- 1. homepage (black) → pitá: the site's dots gather into the letters ---------- */
  function fromSite(mainCanvas, href) {
    var O = overlay(60), ctx = O.ctx, W = O.W, H = O.H, P = [];
    try {
      var g = mainCanvas.getContext("2d"), img = g.getImageData(0, 0, mainCanvas.width, mainCanvas.height).data, sw = mainCanvas.width, sh = mainCanvas.height, sx = W / sw;
      for (var tries = 0; tries < 30000 && P.length < 700; tries++) {
        var x = Math.random() * sw | 0, y = Math.random() * sh | 0, a = img[(y * sw + x) * 4 + 3];
        if (a > 60) P.push({ x: x * sx, y: y * sx, a: a / 255 });
      }
    } catch (e) { }
    while (P.length < 360) P.push({ x: Math.random() * W, y: Math.random() * H, a: .25 + Math.random() * .4 });
    var S = centerS(W, H), X0 = W / 2 - S / 2, Y0 = H / 2 - S / 2, pts = points(), k0 = S / 100, cx = W / 2, cy = H / 2;
    P.forEach(function (p, i) {
      var t = pts[i % pts.length]; p.tx = X0 + t[0] * k0; p.ty = Y0 + t[1] * k0; p.delay = Math.random() * .25; p.sp = (Math.random() < .5 ? -1 : 1) * (.5 + Math.random() * .7);
    });
    Array.prototype.forEach.call(document.querySelectorAll("#c,#labs,#top,#hud,#cap,#inside,#back,#foot,.arw,#vig"), function (el) { el.style.transition = "opacity .45s"; el.style.opacity = "0"; });
    anim(reduce ? 500 : 1700, function (k) {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "rgba(0,0,0," + sm(k / .3).toFixed(3) + ")"; ctx.fillRect(0, 0, W, H);
      var gather = 1 - sm((k - .8) / .15);
      P.forEach(function (p) {
        var u = ease((k - p.delay) / (.82 - p.delay)), ang = (1 - u) * p.sp, dx = p.x - cx, dy = p.y - cy;
        var rx = cx + dx * Math.cos(ang) - dy * Math.sin(ang), ry = cy + dx * Math.sin(ang) + dy * Math.cos(ang);
        var x = rx + (p.tx - rx) * u, y = ry + (p.ty - ry) * u, s = 1.4 + u * 1.4;
        ctx.globalAlpha = (p.a * (1 - u) + .9 * u) * gather; ctx.fillStyle = "#f2f2f2"; ctx.fillRect(x - s / 2, y - s / 2, s, s);
      });
      ctx.globalAlpha = 1;
      if (k > .72) drawDots(ctx, X0, Y0, S, "#f2f2f2", S / 100 * .72 * sm((k - .72) / .2), 1);
    }, function () {
      try { sessionStorage.setItem("pita-from", "site"); } catch (e) { }
      location.href = href || "/pita/";
    });
  }

  /* ---------- 2. arrival on pitá: the black room stays, the square forms behind the dots, the dots melt into letters ---------- */
  function arrive(target, done) {
    var O = overlay(90), ctx = O.ctx, W = O.W, H = O.H, S = centerS(W, H), cx = W / 2, cy = H / 2;
    var r = target.getBoundingClientRect(), diag = Math.hypot(W, H), shown = false;
    anim(reduce ? 600 : 2200, function (k) {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H);
      var mv = ease((k - .55) / .42), s = S + (r.width - S) * mv, x = (cx - S / 2) + (r.left - (cx - S / 2)) * mv, y = (cy - S / 2) + (r.top - (cy - S / 2)) * mv;
      var sq = back((k - .18) / .4), melt = sm((k - .38) / .2);
      drawMark(ctx, x, y, s, { sq: Math.max(0, sq), dots: 0 });
      drawMark(ctx, x, y, s, { sq: 0, dots: melt, paper: PAPER });
      if (melt < 1) drawDots(ctx, x, y, s, mix("#f2f2f2", PAPER, sm(k / .4)), s / 100 * .72, 1 - melt);
      if (!shown && k > .62) { shown = true; document.documentElement.classList.remove("from-site"); }
      O.cv.style.opacity = String(1 - sm((k - .92) / .08));
    }, function () { O.cv.remove(); if (done) done(); });
  }

  /* ---------- 3. pitá → Capiva: the letters burst into balloons, teal water floods in, Capy pops up ---------- */
  var CAPY = null;
  function capyImg(src) { if (!CAPY) { CAPY = new Image(); CAPY.src = src || "/capiva/img/capy.svg"; } return CAPY; }
  var CAP_COLS = ["#ff8a12", "#f2c14e", "#3f9a4a", "#2b7de9", "#fff3e4", "#ff6f91"];
  function water(ctx, W, H, level, t, amp) {
    ctx.beginPath(); ctx.moveTo(0, H);
    for (var x = 0; x <= W + 8; x += 8) ctx.lineTo(x, level + Math.sin(x / 46 + t * 3.2) * amp + Math.sin(x / 19 - t * 2.1) * amp * .35);
    ctx.lineTo(W, H); ctx.closePath();
  }
  function fromRect(el) { var r = el.getBoundingClientRect(), s = Math.min(r.width, r.height); return { x: r.left + (r.width - s) / 2, y: r.top + (r.height - s) / 2, s: s, mark: el.tagName === "CANVAS" }; }
  function toCapiva(fromEl, origin, href) {
    var O = overlay(90), ctx = O.ctx, W = O.W, H = O.H, img = capyImg(), F = fromRect(fromEl), k0 = F.s / 100;
    var ox = origin ? origin.x : W / 2, oy = origin ? origin.y : H / 2, diag = Math.hypot(W, H) * 1.1, lev = H * .64;
    var B = subset(30).map(function (p, i) { return { x: F.x + p[0] * k0, y: F.y + p[1] * k0, r: 2, c: PAPER, c2: CAP_COLS[i % CAP_COLS.length], ph: Math.random() * TAU, tx: W * (.08 + .84 * Math.random()), ty: H * (.1 + .42 * Math.random()), R2: Math.min(W, H) * (.025 + .035 * Math.random()) }; });
    if (F.mark) fromEl.style.visibility = "hidden";
    anim(reduce ? 700 : 2300, function (k, t) {
      ctx.clearRect(0, 0, W, H);
      if (F.mark) drawMark(ctx, F.x, F.y, F.s, { sq: 1 - sm(k / .25), dots: 1 - sm(k / .12) });
      var wipe = ease(k / .45);
      ctx.fillStyle = "#107c75"; ctx.beginPath(); ctx.arc(ox, oy, wipe * diag, 0, TAU); ctx.fill();
      if (k > .3) { var g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "rgba(16,124,117,0)"); g.addColorStop(1, "rgba(11,73,84," + (.9 * sm((k - .3) / .3)).toFixed(3) + ")"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
      B.forEach(function (b) {
        var u = back((k - .05) / .55), x = b.x + (b.tx - b.x) * u + Math.sin(t * 2 + b.ph) * 6 * u, y = b.y + (b.ty - b.y) * u + Math.cos(t * 2.4 + b.ph) * 5 * u;
        var r = b.r + (b.R2 - b.r) * u, pop = sm((k - .78) / .12);
        ctx.globalAlpha = 1 - pop; ctx.fillStyle = mix(b.c, b.c2, sm(k / .35)); ctx.beginPath(); ctx.arc(x, y, r * (1 + pop * .8), 0, TAU); ctx.fill();
        ctx.globalAlpha = (1 - pop) * .45; ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(x - r * .35, y - r * .35, r * .28, 0, TAU); ctx.fill();
      });
      ctx.globalAlpha = 1;
      var rise = back((k - .42) / .4), cw = Math.min(W * .5, 340), ch = cw * .75, capY = lev + ch * .55 - rise * ch * .62;
      if (k > .4 && img.complete) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, lev + 4 + Math.sin(t * 3) * 3); ctx.clip(); ctx.drawImage(img, W / 2 - cw / 2, capY - ch / 2, cw, ch); ctx.restore(); }
      if (k > .32) { ctx.globalAlpha = sm((k - .32) / .15); water(ctx, W, H, lev, t, 7); ctx.fillStyle = "#0b4954"; ctx.fill(); ctx.globalAlpha = 1; ctx.strokeStyle = "rgba(255,243,228,.55)"; ctx.lineWidth = 3; water(ctx, W, H, lev, t, 7); ctx.stroke(); }
    }, function () {
      try { sessionStorage.setItem("capiva-from", "pita"); } catch (e) { }
      location.href = href || "/capiva/";
    });
  }
  function arriveCapiva(target, done) {
    var O = overlay(90), ctx = O.ctx, W = O.W, H = O.H, img = capyImg(), lev = H * .64, cw = Math.min(W * .5, 340), ch = cw * .75;
    var r = target.getBoundingClientRect(), shown = false, y0 = lev + ch * .55 - ch * .62;
    anim(reduce ? 500 : 1300, function (k, t) {
      ctx.clearRect(0, 0, W, H);
      var fade = 1 - sm((k - .35) / .5);
      ctx.globalAlpha = fade; ctx.fillStyle = "#107c75"; ctx.fillRect(0, 0, W, H);
      var mv = ease((k - .12) / .75), w = cw + (r.width - cw) * mv, h = w * .75, x = W / 2 + (r.left + r.width / 2 - W / 2) * mv, y = y0 + ((r.top + r.height / 2) - y0) * mv;
      ctx.globalAlpha = 1; if (img.complete) ctx.drawImage(img, x - w / 2, y - h / 2, w, h);
      ctx.globalAlpha = fade; water(ctx, W, H, lev + (H - lev) * sm(k / .6), t, 7); ctx.fillStyle = "#0b4954"; ctx.fill(); ctx.globalAlpha = 1;
      if (!shown && k > .3) { shown = true; document.documentElement.classList.remove("from-pita"); }
      O.cv.style.opacity = String(1 - sm((k - .85) / .15));
    }, function () { O.cv.remove(); if (done) done(); });
  }

  /* ---------- 4. pitá → Tactus: the letters straighten into a pulse, count to four, the room goes dark and calm ---------- */
  function toTactus(fromEl, href) {
    var O = overlay(90), ctx = O.ctx, W = O.W, H = O.H, F = fromRect(fromEl), k0 = F.s / 100;
    var dark = true;
    try { var st = JSON.parse(localStorage.getItem("taktgefuehl.v1") || "{}").settings || {}; dark = !(st.theme === "light" || (st.theme !== "dark" && matchMedia("(prefers-color-scheme: light)").matches)); } catch (e) { }
    var bg = "#000000", ink = "#f2f2f2", span = Math.min(W * .7, 560), cy = H / 2, P = subset(24), N = P.length;
    if (F.mark) fromEl.style.visibility = "hidden";
    anim(reduce ? 700 : 2400, function (k) {
      ctx.clearRect(0, 0, W, H);
      ctx.globalAlpha = sm((k - .03) / .3); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1;
      if (F.mark) drawMark(ctx, F.x, F.y, F.s, { sq: 1 - sm(k / .2), dots: 1 - sm(k / .1) });
      var u = ease(k / .4), beatK = (k - .42) / .5, beat = Math.floor(beatK * 4), bp = beatK * 4 - beat;
      P.forEach(function (p, i) {
        var g = Math.floor(i / (N / 4)), lxp = W / 2 - span / 2 + (i + g * 1.2) / (N - 1 + 3.6) * span, sx = F.x + p[0] * k0, sy = F.y + p[1] * k0;
        var x = sx + (lxp - sx) * u, y = sy + (cy - sy) * u, rr = 1.6 + 2.6 * u;
        var on = beatK >= 0 && beatK < 1 && g === beat, acc = on ? (1 - bp) : 0;
        ctx.fillStyle = mix(F.mark ? PAPER : INK, ink, sm(k / .3)); ctx.beginPath(); ctx.arc(x, y - acc * 10, rr * (1 + acc * .9), 0, TAU); ctx.fill();
      });
      if (beatK >= 0 && beatK < 1) {
        ctx.font = "400 12px 'Chivo Mono', ui-monospace, monospace"; ctx.textAlign = "center"; ctx.fillStyle = ink;
        for (var b = 0; b <= beat; b++) { ctx.globalAlpha = b === beat ? 1 : .35; ctx.fillText(String(b + 1), W / 2 - span / 2 + (b + .5) / 4 * span, cy + 40); }
        ctx.globalAlpha = 1;
      }
    }, function () { location.href = href || "/tactus/"; });
  }


  /* ---------- into Vamp: the dots line up into one line of sound, and the line starts to swing ---------- */
  function toVamp(fromEl, href) {
    var O = overlay(90), ctx = O.ctx, W = O.W, H = O.H, F = fromRect(fromEl), k0 = F.s / 100;
    var end = "#1a1230", ink = "#f2f2f2", span = Math.min(W * .76, 620), cy = H / 2, P = subset(40), N = P.length;
    if (F.mark) fromEl.style.visibility = "hidden";
    /* the room goes from black through coral and teal into Vamp's own night colour, so the next page is the same colour it arrives in */
    function room(k) {
      if (k < .3) return mix("#000000", "#3a1410", sm(k / .3));
      if (k < .55) return mix("#3a1410", "#ff6a4d", sm((k - .3) / .25));
      if (k < .8) return mix("#ff6a4d", "#45d6c8", sm((k - .55) / .25));
      return mix("#45d6c8", end, sm((k - .8) / .2));
    }
    anim(reduce ? 700 : 3000, function (k) {
      ctx.clearRect(0, 0, W, H);
      ctx.globalAlpha = sm((k - .02) / .22); ctx.fillStyle = room(k); ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1;
      if (F.mark) drawMark(ctx, F.x, F.y, F.s, { sq: 1 - sm(k / .2), dots: 1 - sm(k / .1) });
      var u = ease(k / .4), sw = sm((k - .3) / .4), ph = k * 9, fade = 1 - sm((k - .78) / .2);
      P.forEach(function (p, i) {
        var q = i / (N - 1), env = Math.sin(Math.PI * q), lx = W / 2 - span / 2 + q * span, ly = cy + Math.sin(q * Math.PI * 4 + ph) * 70 * env * sw;
        var sx = F.x + p[0] * k0, sy = F.y + p[1] * k0, x = sx + (lx - sx) * u, y = sy + (ly - sy) * u;
        var rr = 1.4 + (1 + 2.8 * env * Math.abs(Math.cos(q * Math.PI * 4 + ph)) * sw) * u;
        ctx.globalAlpha = (.4 + .6 * (sw ? (.35 + .65 * env) : 1)) * fade;
        ctx.fillStyle = mix(F.mark ? PAPER : INK, ink, sm(k / .3)); ctx.beginPath(); ctx.arc(x, y, rr, 0, TAU); ctx.fill();
      });
      ctx.globalAlpha = 1;
    }, function () { try { sessionStorage.setItem("vamp-from", end); } catch (e) { } location.href = href || "/vamp/"; });
  }

  /* ---------- into Primavista: the dots fall into five staff lines and the hall lights up gold ---------- */
  function toPrimavista(fromEl, href) {
    var O = overlay(90), ctx = O.ctx, W = O.W, H = O.H, F = fromRect(fromEl), k0 = F.s / 100;
    var span = Math.min(W * .76, 620), cy = H / 2, gap = Math.min(26, H / 22), P = subset(160), N = P.length;
    if (F.mark) fromEl.style.visibility = "hidden";
    function room(k) { if (k < .45) return mix("#000000", "#2a2000", sm(k / .45)); return mix("#2a2000", "#f5c518", sm((k - .45) / .45)); }
    anim(reduce ? 700 : 2800, function (k) {
      ctx.clearRect(0, 0, W, H);
      ctx.globalAlpha = sm((k - .02) / .22); ctx.fillStyle = room(k); ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1;
      if (F.mark) drawMark(ctx, F.x, F.y, F.s, { sq: 1 - sm(k / .2), dots: 1 - sm(k / .1) });
      var u = ease(k / .45), ink = mix("#f2f2f2", "#17140d", sm((k - .5) / .3)), fade = 1 - sm((k - .82) / .16);
      P.forEach(function (p, i) {
        var line = i % 5, q = Math.floor(i / 5) / (Math.ceil(N / 5) - 1), lx = W / 2 - span / 2 + q * span, ly = cy + (line - 2) * gap;
        var sx = F.x + p[0] * k0, sy = F.y + p[1] * k0, x = sx + (lx - sx) * u, y = sy + (ly - sy) * u;
        ctx.globalAlpha = fade; ctx.fillStyle = F.mark && k < .3 ? PAPER : ink; ctx.beginPath(); ctx.arc(x, y, 1.3 + .7 * u, 0, TAU); ctx.fill();
      });
      ctx.globalAlpha = 1;
    }, function () { try { sessionStorage.setItem("pv-from", "#f5c518"); } catch (e) { } location.href = href || "/primavista/"; });
  }

  /* ---------- the interactive mark: near the pointer the letters open into dots; a tap plays them ---------- */
  var AC = null, PENT = [0, 2, 4, 7, 9];
  function note(i) {
    try {
      AC = AC || new (G.AudioContext || G.webkitAudioContext)(); if (AC.state !== "running") AC.resume();
      var t = AC.currentTime, f = 196 * Math.pow(2, (PENT[i % 5] + 12 * (Math.floor(i / 5) % 3)) / 12), o = AC.createOscillator(), o2 = AC.createOscillator(), g = AC.createGain();
      o.type = "sine"; o2.type = "triangle"; o.frequency.value = f; o2.frequency.value = f * 2.01;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.1, t + .008); g.gain.exponentialRampToValueAtTime(.0005, t + 1.3);
      o.connect(g); o2.connect(g); g.connect(AC.destination); o.start(t); o2.start(t); o.stop(t + 1.4); o2.stop(t + 1.4);
    } catch (e) { }
  }
  function mark(cv) {
    var ctx = cv.getContext("2d"), dpr = Math.min(G.devicePixelRatio || 1, 2), S = 0, mx = -1e4, my = -1e4, run = true, open = 0, burst = 0, bx = 0, by = 0;
    function size() { S = cv.clientWidth; cv.width = cv.height = Math.round(S * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    size(); addEventListener("resize", size);
    function local(e) { var r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; }
    cv.addEventListener("pointermove", local);
    cv.addEventListener("pointerleave", function () { mx = my = -1e4; });
    cv.addEventListener("pointerdown", function (e) { local(e); burst = 1; bx = mx; by = my; note(Math.floor(mx / S * 5) + 5 * Math.floor((1 - my / S) * 3)); });
    var pts = halftone(), t0 = performance.now();
    function f(now) {
      if (!run) return; requestAnimationFrame(f);
      ctx.clearRect(0, 0, S, S);
      var inside = mx > -1000; open += ((inside ? 1 : 0) - open) * .08;
      var R = S * .3, k = S / 100, t = (now - t0) / 1000;
      drawMark(ctx, 0, 0, S, { sq: 1, dots: 0 });
      ctx.fillStyle = PAPER; ctx.beginPath();
      for (var i = 0; i < pts.length; i++) {
        var x = pts[i][0] * k, y = pts[i][1] * k, r = pts[i][2] * k, dx = x - mx, dy = y - my, d = Math.hypot(dx, dy) || 1;
        var w = open * Math.max(0, 1 - d / R), nx = dx / d, ny = dy / d;
        if (burst > .001) { var bdx = x - bx, bdy = y - by, bd = Math.hypot(bdx, bdy) || 1, bw = burst * (.4 + .6 * Math.max(0, 1 - bd / (S * .9))); x += bdx / bd * bw * k * 9; y += bdy / bd * bw * k * 9; r *= 1 - bw * .45; }
        var breathe = reduce ? 1 : 1 + .06 * Math.sin(t * 1.7 + x * .05 + y * .03);
        x += nx * w * w * k * 3.2; y += ny * w * w * k * 3.2; r *= breathe * (1 + w * .55);
        if (r < .3) continue;
        ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, TAU);
      }
      ctx.fill();
      burst *= reduce ? 0 : .94; if (burst < .002) burst = 0;
    }
    requestAnimationFrame(f);
    document.addEventListener("visibilitychange", function () { if (document.hidden) run = false; else if (!run) { run = true; requestAnimationFrame(f); } });
  }

  G.Pita = { D: D, points: points, halftone: halftone, drawMark: drawMark, fromSite: fromSite, arrive: arrive, toCapiva: toCapiva, arriveCapiva: arriveCapiva, toTactus: toTactus, toVamp: toVamp, toPrimavista: toPrimavista, mark: mark, capyImg: capyImg };
})(window);
