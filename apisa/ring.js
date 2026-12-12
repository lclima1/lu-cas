/* Apisá · the open ring of dots (logo), the interactive mark and the transitions
   lu-cas.org (black)  →  Apisá (warm light)  →  Capiva (teal, playful) / Tactus (calm) */
(function (G) {
  "use strict";
  var TAU = Math.PI * 2, N = 22, GAP_A = 20, GAP_B = 70;           // gap (degrees, clockwise from 12 o'clock): where you join the roda
  var COLS = ["#c8553d", "#e0a030", "#2f6b4f", "#2d3e7e", "#1f8a8a"];
  var reduce = G.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function sm(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  function back(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; var c = 1.9; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); }
  function hex(c) { return [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)]; }
  function mix(a, b, t) { var A = hex(a), B = hex(b); return "rgb(" + Math.round(A[0] + (B[0] - A[0]) * t) + "," + Math.round(A[1] + (B[1] - A[1]) * t) + "," + Math.round(A[2] + (B[2] - A[2]) * t) + ")"; }

  var DOTS = [];
  for (var i = 0; i < N; i++) {
    var f = i / (N - 1), deg = GAP_B + f * (360 - (GAP_B - GAP_A)), env = Math.pow(Math.sin(Math.PI * f), .6);
    DOTS.push({ a: deg / 180 * Math.PI, r: .02 + .032 * env * (.78 + .22 * Math.sin(i * 1.3)), col: COLS[i % COLS.length], i: i });
  }
  function pos(d, cx, cy, R, rot) { var a = d.a + (rot || 0); return [cx + R * Math.sin(a), cy - R * Math.cos(a)]; }

  /* draw the ring. o: {rot, color (0 white → 1 colour), colorOf(i)->0..1, size(i)->mult, ink, alpha} */
  function draw(ctx, cx, cy, R, o) {
    o = o || {};
    for (var k = 0; k < N; k++) {
      var d = DOTS[k], p = pos(d, cx, cy, R, o.rot), c = o.colorOf ? o.colorOf(k) : (o.color == null ? 1 : o.color);
      var s = d.r * R * 2.2 * (o.size ? o.size(k) : 1);
      ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
      ctx.fillStyle = c >= 1 ? d.col : mix(o.from || "#f2f2f2", d.col, c);
      ctx.beginPath(); ctx.arc(p[0], p[1], Math.max(.5, s), 0, TAU); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  function svg(size) {
    var R = 38, out = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"' + (size ? ' width="' + size + '" height="' + size + '"' : '') + '>';
    DOTS.forEach(function (d) { var p = pos(d, 50, 50, R, 0); out += '<circle cx="' + p[0].toFixed(2) + '" cy="' + p[1].toFixed(2) + '" r="' + (d.r * R * 2.2).toFixed(2) + '" fill="' + d.col + '"/>'; });
    return out + "</svg>";
  }

  function overlay(z) {
    var cv = document.createElement("canvas"), dpr = Math.min(G.devicePixelRatio || 1, 2), W = innerWidth, H = innerHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    cv.style.cssText = "position:fixed;inset:0;width:100%;height:100%;z-index:" + (z || 90) + ";pointer-events:none";
    document.body.appendChild(cv);
    var ctx = cv.getContext("2d"); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { cv: cv, ctx: ctx, W: W, H: H, dpr: dpr };
  }
  function anim(dur, fn, done) {
    var t0 = performance.now();
    (function f(now) { var k = Math.min(1, (now - t0) / dur); fn(k, (now - t0) / 1000); if (k < 1) requestAnimationFrame(f); else if (done) done(); })(t0);
  }
  function ringR(W, H) { return Math.min(W, H) * .16; }

  /* ---------- 1. homepage (black) → Apisá: the site's dots gather into the ring ---------- */
  function fromSite(mainCanvas, href) {
    var O = overlay(60), ctx = O.ctx, W = O.W, H = O.H, P = [];
    try {
      var g = mainCanvas.getContext("2d"), img = g.getImageData(0, 0, mainCanvas.width, mainCanvas.height).data, sw = mainCanvas.width, sh = mainCanvas.height, sx = W / sw;
      for (var tries = 0; tries < 26000 && P.length < 520; tries++) {
        var x = Math.random() * sw | 0, y = Math.random() * sh | 0, a = img[(y * sw + x) * 4 + 3];
        if (a > 60) P.push({ x: x * sx, y: y * sx, a: a / 255 });
      }
    } catch (e) { }
    while (P.length < 260) P.push({ x: Math.random() * W, y: Math.random() * H, a: .25 + Math.random() * .4 });
    var cx = W / 2, cy = H / 2, R = ringR(W, H);
    P.forEach(function (p, i) {
      var d = DOTS[i % N], t = pos(d, cx, cy, R, 0), jr = d.r * R * 1.6 * Math.sqrt(Math.random()), ja = Math.random() * TAU;
      p.tx = t[0] + jr * Math.cos(ja); p.ty = t[1] + jr * Math.sin(ja); p.d = d; p.delay = Math.random() * .25;
      p.sp = (Math.random() < .5 ? -1 : 1) * (.5 + Math.random() * .7);
    });
    var hide = document.querySelectorAll("#c,#labs,#top,#hud,#cap,#inside,#back,#foot,.arw,#vig");
    Array.prototype.forEach.call(hide, function (el) { el.style.transition = "opacity .45s"; el.style.opacity = "0"; });
    anim(reduce ? 500 : 1650, function (k) {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "rgba(0,0,0," + sm(k / .3).toFixed(3) + ")"; ctx.fillRect(0, 0, W, H);
      var gather = 1 - sm((k - .78) / .18);
      P.forEach(function (p) {
        var u = ease((k - p.delay) / (.82 - p.delay)), ang = (1 - u) * p.sp, dx = p.x - cx, dy = p.y - cy;
        var rx = cx + dx * Math.cos(ang) - dy * Math.sin(ang), ry = cy + dx * Math.sin(ang) + dy * Math.cos(ang);
        var x = rx + (p.tx - rx) * u, y = ry + (p.ty - ry) * u, s = 1.4 + u * 1.2;
        ctx.globalAlpha = (p.a * (1 - u) + .9 * u) * gather; ctx.fillStyle = "#f2f2f2"; ctx.fillRect(x - s / 2, y - s / 2, s, s);
      });
      ctx.globalAlpha = 1;
      if (k > .7) draw(ctx, cx, cy, R, { color: 0, alpha: sm((k - .7) / .2), size: function () { return .6 + .4 * sm((k - .7) / .25); } });
    }, function () {
      try { sessionStorage.setItem("apisa-from", "site"); } catch (e) { }
      location.href = href || "/apisa/";
    });
  }

  /* ---------- 2. arrival on Apisá: dawn, the dots take colour one by one, the ring settles into the logo ---------- */
  function arrive(target, done) {
    var O = overlay(90), ctx = O.ctx, W = O.W, H = O.H, cx = W / 2, cy = H / 2, R = ringR(W, H);
    var r = target.getBoundingClientRect(), tx = r.left + r.width / 2, ty = r.top + r.height / 2, tR = r.width / 2 * .76;
    var diag = Math.hypot(W, H), shown = false;
    anim(reduce ? 600 : 2100, function (k) {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H);
      var dawn = ease((k - .2) / .5), rad = dawn * diag;
      if (rad > 1) {
        var gr = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
        gr.addColorStop(0, "#f5efe4"); gr.addColorStop(.78, "#f5efe4"); gr.addColorStop(.92, "#f3c99a"); gr.addColorStop(1, "rgba(243,201,154,0)");
        ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
      }
      var mv = ease((k - .55) / .42), x = cx + (tx - cx) * mv, y = cy + (ty - cy) * mv, RR = R + (tR - R) * mv;
      var sweep = sm(k / .5) * N;
      draw(ctx, x, y, RR, {
        rot: (1 - mv) * .5,
        colorOf: function (i) { return sm(sweep - i); },
        size: function (i) { var q = sweep - i; return 1 + (q > 0 && q < 1.4 ? .45 * Math.sin(q / 1.4 * Math.PI) : 0); }
      });
      if (!shown && k > .62) { shown = true; document.documentElement.classList.remove("from-site"); }
      O.cv.style.opacity = String(1 - sm((k - .9) / .1));
    }, function () { O.cv.remove(); if (done) done(); });
  }

  /* ---------- 3. Apisá → Capiva: dots become balloons, teal water floods in, Capy pops up ---------- */
  var CAPY = null;
  function capyImg(src) { if (!CAPY) { CAPY = new Image(); CAPY.src = src || "/capiva/img/capy.svg"; } return CAPY; }
  var CAP_COLS = ["#ff8a12", "#f2c14e", "#3f9a4a", "#2b7de9", "#fff3e4", "#ff6f91"];
  function water(ctx, W, H, level, t, amp) {
    ctx.beginPath(); ctx.moveTo(0, H);
    for (var x = 0; x <= W + 8; x += 8) ctx.lineTo(x, level + Math.sin(x / 46 + t * 3.2) * amp + Math.sin(x / 19 - t * 2.1) * amp * .35);
    ctx.lineTo(W, H); ctx.closePath();
  }
  function toCapiva(fromEl, origin, href) {
    var O = overlay(90), ctx = O.ctx, W = O.W, H = O.H, img = capyImg();
    var lr = fromEl.getBoundingClientRect(), lx = lr.left + lr.width / 2, ly = lr.top + lr.height / 2, lR = Math.min(lr.width, lr.height) / 2 * .76;
    var ox = origin ? origin.x : W / 2, oy = origin ? origin.y : H / 2, diag = Math.hypot(W, H) * 1.1, lev = H * .64;
    var B = DOTS.map(function (d, i) { var p = pos(d, lx, ly, lR, 0); return { x: p[0], y: p[1], r: d.r * lR * 2.2, c: d.col, c2: CAP_COLS[i % CAP_COLS.length], vx: (Math.random() - .5) * 2, ph: Math.random() * TAU, tx: W * (.08 + .84 * Math.random()), ty: H * (.12 + .4 * Math.random()), R2: Math.min(W, H) * (.025 + .035 * Math.random()) }; });
    if (fromEl.tagName === "CANVAS") fromEl.style.visibility = "hidden";
    anim(reduce ? 700 : 2300, function (k, t) {
      ctx.clearRect(0, 0, W, H);
      var wipe = ease(k / .45);
      ctx.fillStyle = "#107c75"; ctx.beginPath(); ctx.arc(ox, oy, wipe * diag, 0, TAU); ctx.fill();
      if (k > .3) { var g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "rgba(16,124,117,0)"); g.addColorStop(1, "rgba(11,73,84," + (.9 * sm((k - .3) / .3)).toFixed(3) + ")"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
      B.forEach(function (b) {
        var u = back((k - .05) / .55), x = b.x + (b.tx - b.x) * u + Math.sin(t * 2 + b.ph) * 6 * u, y = b.y + (b.ty - b.y) * u + Math.cos(t * 2.4 + b.ph) * 5 * u;
        var r = b.r + (b.R2 - b.r) * u, pop = sm((k - .78) / .12);
        ctx.globalAlpha = 1 - pop; ctx.fillStyle = mix(b.c, b.c2, sm(k / .4)); ctx.beginPath(); ctx.arc(x, y, r * (1 + pop * .8), 0, TAU); ctx.fill();
        ctx.globalAlpha = (1 - pop) * .45; ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(x - r * .35, y - r * .35, r * .28, 0, TAU); ctx.fill();
      });
      ctx.globalAlpha = 1;
      var rise = back((k - .42) / .4), cw = Math.min(W * .5, 340), ch = cw * .75, capY = lev + ch * .55 - rise * ch * .62;
      if (k > .4 && img.complete) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, lev + 4 + Math.sin(t * 3) * 3); ctx.clip(); ctx.drawImage(img, W / 2 - cw / 2, capY - ch / 2, cw, ch); ctx.restore(); }
      if (k > .32) { ctx.globalAlpha = sm((k - .32) / .15); water(ctx, W, H, lev, t, 7); ctx.fillStyle = "#0b4954"; ctx.fill(); ctx.globalAlpha = 1; ctx.strokeStyle = "rgba(255,243,228,.55)"; ctx.lineWidth = 3; water(ctx, W, H, lev, t, 7); ctx.stroke(); }
    }, function () {
      try { sessionStorage.setItem("capiva-from", "apisa"); } catch (e) { }
      location.href = href || "/capiva/";
    });
  }
  /* Capiva page: Capy is already in the water; it swims to the header and the page pops in */
  function arriveCapiva(target, done) {
    var O = overlay(90), ctx = O.ctx, W = O.W, H = O.H, img = capyImg(), lev = H * .64, cw = Math.min(W * .5, 340), ch = cw * .75;
    var r = target.getBoundingClientRect(), shown = false;
    anim(reduce ? 500 : 1300, function (k, t) {
      ctx.clearRect(0, 0, W, H);
      var fade = 1 - sm((k - .35) / .5);
      ctx.globalAlpha = fade; ctx.fillStyle = "#107c75"; ctx.fillRect(0, 0, W, H);
      var mv = ease((k - .12) / .75), w = cw + (r.width - cw) * mv, h = w * .75, x = W / 2 + (r.left + r.width / 2 - W / 2) * mv, y = (lev + ch * .55 - ch * .62) + ((r.top + r.height / 2) - (lev + ch * .55 - ch * .62)) * mv;
      ctx.globalAlpha = 1; if (img.complete) ctx.drawImage(img, x - w / 2, y - h / 2, w, h);
      ctx.globalAlpha = fade; water(ctx, W, H, lev + (H - lev) * sm(k / .6), t, 7); ctx.fillStyle = "#0b4954"; ctx.fill(); ctx.globalAlpha = 1;
      if (!shown && k > .3) { shown = true; document.documentElement.classList.remove("from-apisa"); }
      O.cv.style.opacity = String(1 - sm((k - .85) / .15));
    }, function () { O.cv.remove(); if (done) done(); });
  }

  /* ---------- 4. Apisá → Tactus: the ring straightens into a pulse, counts to four, the room goes calm ---------- */
  function toTactus(fromEl, href) {
    var O = overlay(90), ctx = O.ctx, W = O.W, H = O.H;
    var lr = fromEl.getBoundingClientRect(), lx = lr.left + lr.width / 2, ly = lr.top + lr.height / 2, lR = Math.min(lr.width, lr.height) / 2 * .76;
    var dark = false;
    try { var st = JSON.parse(localStorage.getItem("taktgefuehl.v1") || "{}").settings || {}; dark = st.theme === "dark" || (st.theme !== "light" && matchMedia("(prefers-color-scheme: dark)").matches); } catch (e) { }
    var bg = dark ? "#000000" : "#f5efe4", ink = dark ? "#f2f2f2" : "#1f1b17", span = Math.min(W * .7, 560), cy = H / 2;
    if (fromEl.tagName === "CANVAS") fromEl.style.visibility = "hidden";
    anim(reduce ? 700 : 2400, function (k) {
      ctx.clearRect(0, 0, W, H);
      ctx.globalAlpha = sm((k - .03) / .3); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1;
      var u = ease(k / .4), beatK = (k - .42) / .5, beat = Math.floor(beatK * 4), bp = beatK * 4 - beat;
      DOTS.forEach(function (d, i) {
        var p = pos(d, lx, ly, lR, 0), g = Math.floor(i / (N / 4)), lxp = W / 2 - span / 2 + (i + g * 1.2) / (N - 1 + 3.6) * span;
        var x = p[0] + (lxp - p[0]) * u, y = p[1] + (cy - p[1]) * u, rr = d.r * lR * 2.2 * (1 - u) + 4.2 * u;
        var on = beatK >= 0 && beatK < 1 && g === beat, acc = on ? (1 - bp) : 0;
        ctx.fillStyle = mix(d.col, ink, sm(k / .45)); ctx.beginPath(); ctx.arc(x, y - acc * 10, rr * (1 + acc * .9), 0, TAU); ctx.fill();
      });
      if (beatK >= 0 && beatK < 1) {
        ctx.font = "400 12px 'Chivo Mono', ui-monospace, monospace"; ctx.textAlign = "center"; ctx.fillStyle = ink;
        for (var b = 0; b <= beat; b++) { ctx.globalAlpha = b === beat ? 1 : .35; ctx.fillText(String(b + 1), W / 2 - span / 2 + (b + .5) / 4 * span, cy + 40); }
        ctx.globalAlpha = 1;
      }
    }, function () { location.href = href || "/tactus/"; });
  }

  /* ---------- the interactive mark on the Apisá page: dots breathe, lean away from the pointer, play when touched ---------- */
  var AC = null, PENT = [0, 2, 4, 7, 9];
  function note(i) {
    try {
      AC = AC || new (G.AudioContext || G.webkitAudioContext)(); if (AC.state !== "running") AC.resume();
      var t = AC.currentTime, f = 220 * Math.pow(2, (PENT[i % 5] + 12 * Math.floor(i / 5) % 24) / 12), o = AC.createOscillator(), o2 = AC.createOscillator(), g = AC.createGain();
      o.type = "sine"; o2.type = "triangle"; o.frequency.value = f; o2.frequency.value = f * 2.01;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.12, t + .008); g.gain.exponentialRampToValueAtTime(.0005, t + 1.4);
      o.connect(g); o2.connect(g); g.connect(AC.destination); o.start(t); o2.start(t); o.stop(t + 1.5); o2.stop(t + 1.5);
    } catch (e) { }
  }
  function mark(cv) {
    var ctx = cv.getContext("2d"), dpr = Math.min(G.devicePixelRatio || 1, 2), S = 0, mx = -1e4, my = -1e4, hit = new Float32Array(N), last = -1, run = true;
    function size() { S = cv.clientWidth; cv.width = cv.height = Math.round(S * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    size(); addEventListener("resize", size);
    function local(e) { var r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; }
    cv.addEventListener("pointermove", function (e) { local(e); var k = which(); if (k >= 0 && k !== last && e.pointerType !== "mouse") { hit[k] = 1; note(k); } last = k; });
    cv.addEventListener("pointerleave", function () { mx = my = -1e4; last = -1; });
    cv.addEventListener("pointerdown", function (e) { local(e); var k = which(); if (k >= 0) { hit[k] = 1; note(k); } });
    function which() { var R = S / 2 * .76, best = -1, bd = 1e9; DOTS.forEach(function (d, i) { var p = pos(d, S / 2, S / 2, R, 0), dd = Math.hypot(p[0] - mx, p[1] - my); if (dd < bd) { bd = dd; best = i; } }); return bd < S * .09 ? best : -1; }
    var t0 = performance.now();
    function f(now) {
      if (!run) return; requestAnimationFrame(f);
      var t = (now - t0) / 1000, R = S / 2 * .76; ctx.clearRect(0, 0, S, S);
      for (var k = 0; k < N; k++) {
        hit[k] *= .93; var d = DOTS[k], p = pos(d, S / 2, S / 2, R, 0), dx = p[0] - mx, dy = p[1] - my, dd = Math.hypot(dx, dy) + .001, near = Math.max(0, 1 - dd / (S * .22));
        var br = reduce ? 1 : 1 + .08 * Math.sin(t * 1.6 - k * .45), s = d.r * R * 2.2 * br * (1 + near * .35 + hit[k] * .6);
        var x = p[0] + dx / dd * near * near * 7, y = p[1] + dy / dd * near * near * 7 - hit[k] * 6;
        ctx.fillStyle = d.col; ctx.beginPath(); ctx.arc(x, y, s, 0, TAU); ctx.fill();
      }
    }
    requestAnimationFrame(f);
    document.addEventListener("visibilitychange", function () { if (document.hidden) run = false; else if (!run) { run = true; requestAnimationFrame(f); } });
  }

  G.ApisaRing = { DOTS: DOTS, draw: draw, svg: svg, fromSite: fromSite, arrive: arrive, toCapiva: toCapiva, arriveCapiva: arriveCapiva, toTactus: toTactus, mark: mark, capyImg: capyImg };
})(window);
