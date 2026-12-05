// SONOGRAMA · visual director
// Builds the picture that Hydra then treats: it reads the sound (level, left/right, attacks,
// silence), chooses scenes and images from the whole library, cuts elements out of photos,
// and composes two canvases every frame:
//   plate    → Hydra s0: photos and videos, stage light (opaque)
//   elements → Hydra s1: cut-out elements and photo cards (transparent)
// It also writes v.a (audio), v.fx (treatment), v.lookW (colour looks) and v.duo for the Hydra code.
'use strict';
(function () {
const SCENES = ['Full frame', 'Panels', 'Grid', 'Monolith', 'Swarm', 'Slices', 'Echo', 'Strobe'];
const LOOKS = ['Natural', 'Full colour', 'Monochrome', 'Duotone', 'Thermal', 'Elements'];
// Affinity of each scene for quiet, medium and loud passages.
const AFFINITY = [[1, .7, .45], [.35, 1, .8], [.1, .6, 1], [1, .8, .5], [.3, .8, 1], [.2, .8, .9], [.8, .6, .4], [0, .15, 1]];
const LOOK_AFFINITY = [[1, .9, .8], [.35, .8, 1], [1, .7, .55], [.8, .9, .6], [.2, .5, .9], [.5, .9, .8]];
const TRACK_RGB = [[.84, .95, .47], [.51, .84, 1], [.97, .66, .82], [1, .75, .46]];
const PALETTE = [[1, .42, .1], [1, .86, .2], [.2, .55, 1], [.95, .2, .35], [.55, .3, 1], [.1, .9, .75], [1, 1, 1]];
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a, b, t) => a + (b - a) * t;
const rand = (a = 0, b = 1) => a + Math.random() * (b - a);
const pickOne = list => list[(Math.random() * list.length) | 0];
const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

let v = null, status = () => {}, W = 1280, H = 720, last = performance.now(), clock = 0, real = 0;
const plate = document.createElement('canvas'), layer = document.createElement('canvas');
const P = plate.getContext('2d'), E = layer.getContext('2d');

// ---------------------------------------------------------------- library
const lib = {items: [], photos: [], videos: [], elements: [], broken: [], byId: new Map(), loaded: false};
const thumbs = new Map();
function classify() {
  // A file is only called unreadable once the browser has actually refused it, never by its
  // format alone: Chrome plays many .mov files although it says it cannot.
  lib.byId = new Map(lib.items.map(item => [item.id, item]));
  const on = item => !item.disabled && !item.broken;
  lib.videos = lib.items.filter(item => item.role !== 'element' && item.mime.startsWith('video/') && on(item));
  lib.photos = lib.items.filter(item => item.role !== 'element' && item.mime.startsWith('image/') && !item.alpha && on(item));
  lib.elements = lib.items.filter(item => (item.role === 'element' || item.alpha) && on(item));
  lib.broken = lib.items.filter(item => item.broken);
  decks.photo = []; decks.element = []; decks.video = [];
}
async function refresh() {
  const known = new Map(lib.items.map(item => [item.id, item]));
  lib.items = (await backend.list()).map(item => Object.assign(known.get(item.id) || {}, item));
  lib.loaded = true;
  classify();
  queueCuts();
  return lib.items;
}
async function post(path, body) {
  const response = await fetch(path, {method: 'POST', headers: {'Content-Type': 'application/json', 'X-Sonograma': 'local'}, body: JSON.stringify(body)});
  const reply = await response.json().catch(() => ({}));
  if (!response.ok) throw Error(reply.error || 'Library request failed');
  return reply;
}
const server = {
  async list() {
    const response = await fetch('/api/media', {cache: 'no-store'});
    if (!response.ok) throw Error('Could not read the visual library');
    return (await response.json()).media;
  },
  put: (file, role, parent) => serverUpload(file, role, parent),
  update: (id, flags) => post('/api/media-update', Object.assign({id}, flags)),
  remove: id => post('/api/media-delete', {id}),
  clear: role => post('/api/media-clear', role ? {role} : {}),
  blob: async id => { const response = await fetch('/media/' + id); if (!response.ok) throw Error('missing file'); return response.blob(); },
  url: id => '/media/' + id
};
// In the browser only: nothing leaves the computer, and nothing is kept after the page closes.
const memory = (() => {
  const files = new Map(); let count = 0;
  const drop = (key, x) => { URL.revokeObjectURL(x.url); files.delete(key); };
  return {
    async list() { return [...files.values()].map(x => Object.assign({}, x.info)); },
    async put(file, role = 'media', parent = '') {
      const id = 'm' + (++count), info = {id, name: file.name || 'file', mime: file.type, size: file.size, role};
      if (parent) info.parent = parent;
      files.set(id, {info, blob: file, url: URL.createObjectURL(file)});
      return Object.assign({}, info);
    },
    async update(id, flags) {
      const x = files.get(id); if (!x) throw Error('missing file');
      for (const key of ['disabled', 'cut', 'alpha']) if (key in flags) x.info[key] = !!flags[key];
      return Object.assign({}, x.info);
    },
    async remove(id) { for (const [key, x] of [...files]) if (key === id || x.info.parent === id) drop(key, x); },
    async clear(role) {
      for (const [key, x] of [...files]) if (!role || (role === 'cutouts' && x.info.parent) || x.info.role === role) drop(key, x);
      if (role) for (const x of files.values()) delete x.info.cut;
    },
    blob: async id => { const x = files.get(id); if (!x) throw Error('missing file'); return x.blob; },
    url: id => files.get(id)?.url || ''
  };
})();
let backend = server;
const upload = (file, role = 'media', parent = '') => backend.put(file, role, parent);
async function serverUpload(file, role = 'media', parent = '') {
  const headers = {'Content-Type': file.type || 'application/octet-stream', 'X-Sonograma': 'local', 'X-Filename': encodeURIComponent(file.name || 'element.png'), 'X-Role': role};
  if (parent) headers['X-Parent'] = parent;
  const response = await fetch('/api/media', {method: 'POST', headers, body: file});
  const reply = await response.json().catch(() => ({}));
  if (!response.ok) throw Error(reply.error || 'Could not save ' + (file.name || 'file'));
  return reply;
}
// A PNG whose background is already transparent is used directly as an element.
async function transparentPNG(file) {
  if (file.type !== 'image/png') return false;
  try {
    const bitmap = await createImageBitmap(file);
    const c = document.createElement('canvas'), s = 96 / Math.max(bitmap.width, bitmap.height);
    c.width = Math.max(1, Math.round(bitmap.width * s)); c.height = Math.max(1, Math.round(bitmap.height * s));
    const x = c.getContext('2d', {willReadFrequently: true}); x.drawImage(bitmap, 0, 0, c.width, c.height); bitmap.close?.();
    const data = x.getImageData(0, 0, c.width, c.height).data; let clear = 0;
    for (let i = 3; i < data.length; i += 4) if (data[i] < 250) clear++;
    return clear > data.length / 4 * 0.05;
  } catch { return false; }
}
async function addFiles(files) {
  const list = [...files].filter(file => /^(image|video)\//.test(file.type));
  let done = 0;
  for (const file of list) {
    status(`ADDING ${++done}/${list.length} · ${file.name}`);
    const role = await transparentPNG(file) ? 'element' : 'media';
    const item = await upload(file, role);
    lib.items.push(item);
    classify(); queueCuts(); // each file joins the show as soon as it is saved
  }
  status(summary());
}
async function remove(id) { await backend.remove(id); lib.items = lib.items.filter(item => item.id !== id && item.parent !== id); release(id); classify(); }
async function toggle(id) {
  const item = lib.byId.get(id); if (!item) return;
  Object.assign(item, await backend.update(id, {disabled: !item.disabled})); classify();
}
async function clearAll() {
  await backend.clear(); lib.items.forEach(item => release(item.id)); lib.items = []; classify();
}
async function recut() {
  await backend.clear('cutouts');
  lib.items = lib.items.filter(item => !item.parent); lib.items.forEach(item => { delete item.cut; }); classify(); queueCuts();
}

// ---------------------------------------------------------------- decoding (bounded memory)
const cache = new Map(), pending = new Map(), decodeQueue = [];
let decoding = 0, budget = 0;
const BUDGET = 140e6; // pixels kept decoded at once (about 560 MB)
async function bitmapFrom(blob) {
  try { return await createImageBitmap(blob, {imageOrientation: 'from-image'}); } catch { return createImageBitmap(blob); }
}
function viaImage(blob) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(blob), img = new Image();
    img.onload = () => { URL.revokeObjectURL(url); img.naturalWidth ? resolve(img) : reject(Error('empty image')); };
    img.onerror = () => { URL.revokeObjectURL(url); reject(Error('this browser cannot read this image format')); };
    img.src = url;
  });
}
async function decode(item, maxSide) {
  const blob = await backend.blob(item.id);
  const full = await bitmapFrom(blob).catch(() => viaImage(blob));
  let draw = full, w = full.width || full.naturalWidth, h = full.height || full.naturalHeight;
  const s = Math.min(1, maxSide / Math.max(w, h));
  if (s < 1) {
    const c = document.createElement('canvas'); c.width = Math.round(w * s); c.height = Math.round(h * s);
    const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(full, 0, 0, c.width, c.height); full.close?.();
    draw = c; w = c.width; h = c.height;
  }
  if (!thumbs.has(item.id)) {
    const t = document.createElement('canvas'), ts = 140 / Math.max(w, h);
    t.width = Math.max(1, Math.round(w * ts)); t.height = Math.max(1, Math.round(h * ts));
    t.getContext('2d').drawImage(draw, 0, 0, t.width, t.height);
    t.toBlob(blob => { if (blob) { thumbs.set(item.id, URL.createObjectURL(blob)); D.onThumb?.(); } }, item.role === 'element' || item.alpha ? 'image/png' : 'image/jpeg', .8);
  }
  return {draw, w, h, px: w * h, used: performance.now()};
}
function pump() {
  while (decoding < 2 && decodeQueue.length) {
    const [item, maxSide, resolve] = decodeQueue.shift(); decoding++;
    decode(item, maxSide).then(entry => {
      cache.set(item.id, entry); budget += entry.px; evict(); resolve(entry);
    }).catch(error => { item.broken = true; item.why = error.message; classify(); resolve(null); }).finally(() => { decoding--; pending.delete(item.id); pump(); });
  }
}
function load(item, maxSide) {
  if (cache.has(item.id)) { const entry = cache.get(item.id); entry.used = performance.now(); return Promise.resolve(entry); }
  if (!pending.has(item.id)) pending.set(item.id, new Promise(resolve => { decodeQueue.push([item, maxSide, resolve]); pump(); }));
  return pending.get(item.id);
}
function evict() {
  if (budget <= BUDGET) return;
  const now = performance.now();
  for (const [id, entry] of [...cache].sort((a, b) => a[1].used - b[1].used)) {
    if (budget <= BUDGET * .85 || now - entry.used < 3000) break;
    cache.delete(id); budget -= entry.px; entry.draw.close?.();
  }
}
function release(id) { const entry = cache.get(id); if (entry) { cache.delete(id); budget -= entry.px; entry.draw.close?.(); } }
const sideFor = item => item.role === 'element' || item.alpha ? 900 : Math.min(2600, Math.max(W, H) * 1.3);

// ---------------------------------------------------------------- videos (a small pool, always muted)
const pool = [];
function videoFor(item) {
  let slot = pool.find(p => p.item.id === item.id);
  if (!slot) {
    if (pool.length < 3) { slot = {el: document.createElement('video')}; pool.push(slot); }
    else slot = pool.slice().sort((a, b) => a.used - b.used)[0];
    const el = slot.el; slot.item = item;
    Object.assign(el, {muted: true, loop: true, playsInline: true, preload: 'auto'});
    el.setAttribute('muted', ''); el.setAttribute('playsinline', '');
    el.onloadedmetadata = () => { if (el.duration > 6) el.currentTime = rand(0, el.duration - 4); el.play().catch(() => status('VIDEO PAUSED · click Play videos')); };
    el.onerror = () => {
      item.broken = true;
      item.why = 'this browser cannot play this video (often HEVC inside .mov)';
      classify(); status(summary());
    };
    el.src = backend.url(item.id);
  }
  slot.used = performance.now();
  return slot.el;
}
function playVideos() { return Promise.all(pool.map(slot => slot.el.play().catch(() => {}))); }

// ---------------------------------------------------------------- choosing assets
const decks = {photo: [], element: [], video: []}, recent = [];
function draw(kind) {
  const source = kind === 'photo' ? lib.photos : kind === 'video' ? lib.videos : lib.elements;
  const usable = source.filter(item => !item.broken);
  if (!usable.length) return null;
  let deck = decks[kind];
  if (!deck.length) { deck = decks[kind] = usable.slice().sort(() => Math.random() - .5); }
  // Prefer something already decoded and not just seen; keep the next few decoding.
  let index = deck.findIndex(item => (kind === 'video' || cache.has(item.id)) && !recent.includes(item.id));
  if (index < 0) index = deck.findIndex(item => kind === 'video' || cache.has(item.id));
  if (index < 0) index = 0;
  for (const item of deck.slice(0, 6)) if (kind !== 'video') load(item, sideFor(item));
  const [item] = deck.splice(index, 1);
  recent.push(item.id); if (recent.length > 12) recent.shift();
  return item;
}
// An asset is something drawable with its own slow camera move.
function asset(kind) {
  let item = null, k = kind;
  if (kind === 'visual') {
    const videoShare = lib.videos.length ? (lib.photos.length ? clamp(lib.videos.length / (lib.videos.length + lib.photos.length) + .15, .2, .55) : 1) : 0;
    k = Math.random() < videoShare ? 'video' : 'photo';
  }
  if (k === 'video' && pool.length >= 3 && pool.every(slot => performance.now() - slot.used < 1500) && lib.photos.length) k = 'photo';
  item = draw(k) || (k === 'video' ? draw('photo') : draw('video'));
  if (!item) return null;
  if (item.mime.startsWith('video/')) k = 'video'; else k = item.role === 'element' || item.alpha ? 'element' : 'photo';
  const kb = {z0: rand(1.02, 1.12), z1: rand(1.12, 1.32), x0: rand(.35, .65), x1: rand(.3, .7), y0: rand(.38, .62), y1: rand(.35, .65), dur: rand(9, 18)};
  if (Math.random() < .4) [kb.z0, kb.z1] = [kb.z1, kb.z0];
  return {item, kind: k, born: clock, kb, el: k === 'video' ? videoFor(item) : null};
}
function source(a) {
  if (!a) return null;
  if (a.kind === 'video') { const el = a.el; return el && el.readyState >= 2 && el.videoWidth ? {draw: el, w: el.videoWidth, h: el.videoHeight} : null; }
  const entry = cache.get(a.item.id);
  if (entry) { entry.used = performance.now(); return entry; }
  load(a.item, sideFor(a.item));
  return null;
}
// Draw an asset covering a rectangle, with its slow camera move (Ken Burns).
function cover(ctx, a, x, y, w, h, extraZoom = 1, focus = null) {
  const s = source(a); if (!s || w <= 0 || h <= 0) return false;
  const t = ease(clamp((clock - a.born) / a.kb.dur));
  const zoom = mix(a.kb.z0, a.kb.z1, t) * extraZoom;
  const fx = focus ? focus[0] : mix(a.kb.x0, a.kb.x1, t), fy = focus ? focus[1] : mix(a.kb.y0, a.kb.y1, t);
  const ratio = w / h, sr = s.w / s.h;
  let sw = sr > ratio ? s.h * ratio : s.w, sh = sr > ratio ? s.h : s.w / ratio;
  sw /= zoom; sh /= zoom;
  const sx = clamp(fx * s.w - sw / 2, 0, s.w - sw), sy = clamp(fy * s.h - sh / 2, 0, s.h - sh);
  ctx.drawImage(s.draw, sx, sy, sw, sh, x, y, w, h);
  return true;
}
// Draw an element (or a photo as a card) centred at x, y with a height, rotation and alpha.
function sprite(ctx, a, x, y, height, angle = 0, alpha = 1, flip = false) {
  const s = source(a); if (!s) return false;
  const h = height, w = h * s.w / s.h;
  ctx.save(); ctx.globalAlpha = clamp(alpha); ctx.translate(x, y); ctx.rotate(angle); if (flip) ctx.scale(1, -1);
  if (a.kind === 'element') ctx.drawImage(s.draw, -w / 2, -h / 2, w, h);
  else { // photo card with a thin light frame
    ctx.fillStyle = '#f4f1e6'; ctx.fillRect(-w / 2 - h * .02, -h / 2 - h * .02, w + h * .04, h * 1.04);
    ctx.drawImage(s.draw, -w / 2, -h / 2, w, h);
  }
  ctx.restore(); return true;
}
const elementAsset = () => (lib.elements.length ? asset('element') : null) || asset('photo');

// ---------------------------------------------------------------- automatic element cut-outs
// No machine learning and no network: background colours are learnt from the border, then
// distinctness, contrast with the whole picture and edge density decide what is an object.
const cutQueue = []; let cutting = false, cutTotal = 0, cutDone = 0;
function queueCuts() {
  for (const item of lib.items) {
    const kind = item.mime.startsWith('video/') ? 'video' : item.mime.startsWith('image/') && item.mime !== 'image/gif' ? 'photo' : '';
    if (item.role === 'element' || item.alpha || item.cut || item.queued || item.broken || !kind) continue;
    item.queued = true; cutQueue.push(item); cutTotal++;
  }
  if (!cutting) runCuts();
}
async function runCuts() {
  cutting = true;
  while (cutQueue.length) {
    const item = cutQueue.shift();
    cutDone++;
    if (item.mime.startsWith('video/')) {  // check the video plays here, and take a frame for the library
      status(`CHECKING VIDEO ${cutDone}/${cutTotal} · ${item.name}`);
      try {
        if (!await checkVideo(item)) status(`CANNOT PLAY ${item.name}: ${item.why}`);
        Object.assign(item, await backend.update(item.id, {cut: true}));
      } catch (error) { console.warn('video check', item.name, error); }
      classify(); await pause(60); continue;
    }
    status(`FINDING ELEMENTS ${cutDone}/${cutTotal} · ${item.name}`);
    try {
      const entry = await load(item, 1600);
      if (!entry) { status(`CANNOT READ ${item.name}: ${item.why || 'unsupported file'}`); await pause(1200); continue; }
      {
        await pause(30);
        if (item.mime === 'image/png' && hasAlpha(entry)) { Object.assign(item, await backend.update(item.id, {cut: true, alpha: true})); classify(); continue; }
        const blobs = cutOut(entry);
        for (let k = 0; k < blobs.length; k++) {
          const blob = await blobs[k];
          if (!blob) continue;
          const file = new File([blob], item.name.replace(/\.[^.]+$/, '') + `-element-${k + 1}.png`, {type: 'image/png'});
          lib.items.push(await upload(file, 'element', item.id));
        }
      }
      Object.assign(item, await backend.update(item.id, {cut: true}));
      classify();
    } catch (error) { console.warn('cut-out', item.name, error); }
    await pause(80);
  }
  cutting = false; cutTotal = cutDone = 0;
  status(summary());
}
const summary = () => `LIBRARY · ${lib.photos.length} photos · ${lib.videos.length} videos · ${lib.elements.length} elements` +
  (lib.broken.length ? ` · ${lib.broken.length} UNREADABLE: ${lib.broken.slice(0, 3).map(i => i.name).join(', ')}` : '');
const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
function checkVideo(item) {
  return new Promise(resolve => {
    const el = document.createElement('video');
    Object.assign(el, {muted: true, playsInline: true, preload: 'metadata'});
    el.setAttribute('muted', ''); el.setAttribute('playsinline', '');
    let settled = false;
    const finish = ok => {
      if (settled) return; settled = true;
      clearTimeout(timer); el.removeAttribute('src'); el.load?.();
      if (!ok) { item.broken = true; item.why = 'this browser cannot play this video (often HEVC inside .mov)'; }
      resolve(ok);
    };
    const timer = setTimeout(() => finish(true), 12000);   // slow file: let it through
    el.onerror = () => finish(false);
    el.onloadedmetadata = () => {
      if (!el.videoWidth) return finish(false);
      el.onseeked = () => {   // one frame, small, for the library
        try {
          const c = document.createElement('canvas'), scale = 140 / Math.max(el.videoWidth, el.videoHeight);
          c.width = Math.max(1, Math.round(el.videoWidth * scale)); c.height = Math.max(1, Math.round(el.videoHeight * scale));
          c.getContext('2d').drawImage(el, 0, 0, c.width, c.height);
          c.toBlob(blob => { if (blob && !thumbs.has(item.id)) { thumbs.set(item.id, URL.createObjectURL(blob)); D.onThumb?.(); } finish(true); }, 'image/jpeg', .8);
        } catch { finish(true); }
      };
      try { el.currentTime = Math.min(1, (el.duration || 2) / 3); } catch { finish(true); }
    };
    el.src = backend.url(item.id);
    el.load();
  });
}
function hasAlpha(entry) {
  const c = document.createElement('canvas'), s = 80 / Math.max(entry.w, entry.h);
  c.width = Math.max(1, Math.round(entry.w * s)); c.height = Math.max(1, Math.round(entry.h * s));
  const x = c.getContext('2d', {willReadFrequently: true}); x.drawImage(entry.draw, 0, 0, c.width, c.height);
  const d = x.getImageData(0, 0, c.width, c.height).data; let clear = 0;
  for (let i = 3; i < d.length; i += 4) if (d[i] < 250) clear++;
  return clear > d.length / 4 * .05;
}
function boxBlur(src, w, h, r, passes = 2) {
  let a = src, b = new Float32Array(src.length);
  for (let p = 0; p < passes; p++) {
    for (let y = 0; y < h; y++) { // horizontal
      let sum = 0; const row = y * w;
      for (let x = -r; x <= r; x++) sum += a[row + clamp(x, 0, w - 1)];
      for (let x = 0; x < w; x++) { b[row + x] = sum / (2 * r + 1); sum += a[row + Math.min(w - 1, x + r + 1)] - a[row + Math.max(0, x - r)]; }
    }
    const c = new Float32Array(src.length);
    for (let x = 0; x < w; x++) { // vertical
      let sum = 0;
      for (let y = -r; y <= r; y++) sum += b[clamp(y, 0, h - 1) * w + x];
      for (let y = 0; y < h; y++) { c[y * w + x] = sum / (2 * r + 1); sum += b[Math.min(h - 1, y + r + 1) * w + x] - b[Math.max(0, y - r) * w + x]; }
    }
    a = c;
  }
  return a;
}
function normalise(a) {
  const sample = []; for (let i = 0; i < a.length; i += 7) sample.push(a[i]);
  sample.sort((x, y) => x - y);
  const top = sample[Math.floor(sample.length * .98)] || 1;
  for (let i = 0; i < a.length; i++) a[i] = Math.min(1, a[i] / (top || 1));
  return a;
}
function morph(mask, w, h, r, grow) {
  const out = new Uint8Array(mask.length), tmp = new Uint8Array(mask.length);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let v = grow ? 0 : 1;
    for (let k = -r; k <= r; k++) { const m = mask[y * w + clamp(x + k, 0, w - 1)]; if (grow ? m : !m) { v = grow ? 1 : 0; break; } }
    tmp[y * w + x] = v;
  }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let v = grow ? 0 : 1;
    for (let k = -r; k <= r; k++) { const m = tmp[clamp(y + k, 0, h - 1) * w + x]; if (grow ? m : !m) { v = grow ? 1 : 0; break; } }
    out[y * w + x] = v;
  }
  return out;
}
function otsu(values) {
  const bins = new Float64Array(64);
  for (const x of values) bins[Math.min(63, (x * 64) | 0)]++;
  let total = values.length, sum = 0; for (let i = 0; i < 64; i++) sum += i * bins[i];
  let wB = 0, sumB = 0, best = 0, threshold = 32;
  for (let i = 0; i < 64; i++) {
    wB += bins[i]; if (!wB) continue; const wF = total - wB; if (!wF) break;
    sumB += i * bins[i]; const mB = sumB / wB, mF = (sum - sumB) / wF, between = wB * wF * (mB - mF) ** 2;
    if (between > best) { best = between; threshold = i; }
  }
  return (threshold + .5) / 64;
}
function cutOut(entry) {
  const scale = 448 / Math.max(entry.w, entry.h), w = Math.max(16, Math.round(entry.w * scale)), h = Math.max(16, Math.round(entry.h * scale)), n = w * h;
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x2 = c.getContext('2d', {willReadFrequently: true}); x2.drawImage(entry.draw, 0, 0, w, h);
  const px = x2.getImageData(0, 0, w, h).data;
  const L = new Float32Array(n), A = new Float32Array(n), B = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const r = px[i * 4], g = px[i * 4 + 1], b = px[i * 4 + 2];
    L[i] = .299 * r + .587 * g + .114 * b; A[i] = r - g; B[i] = (r + g) / 2 - b;
  }
  // 1. Background colours from the border (k-means, four clusters).
  const m = Math.max(3, Math.round(Math.min(w, h) * .04)), border = [];
  for (let y = 0; y < h; y += 2) for (let x = 0; x < w; x += 2) if (x < m || y < m || x >= w - m || y >= h - m) border.push(y * w + x);
  let centers = [0, .33, .66, .99].map(f => { const i = border[Math.floor(f * (border.length - 1))]; return [L[i], A[i], B[i]]; });
  let counts = [];
  for (let iter = 0; iter < 8; iter++) {
    const sums = centers.map(() => [0, 0, 0]); counts = centers.map(() => 0);
    for (const i of border) {
      let best = 0, bd = Infinity;
      centers.forEach((cc, k) => { const d = (L[i] - cc[0]) ** 2 * .6 + (A[i] - cc[1]) ** 2 + (B[i] - cc[2]) ** 2; if (d < bd) { bd = d; best = k; } });
      sums[best][0] += L[i]; sums[best][1] += A[i]; sums[best][2] += B[i]; counts[best]++;
    }
    centers = centers.map((cc, k) => counts[k] ? sums[k].map(s => s / counts[k]) : cc);
  }
  const bg = centers.filter((_, k) => counts[k] >= border.length * .08);
  const dBg = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    let bd = Infinity;
    for (const cc of bg) bd = Math.min(bd, (L[i] - cc[0]) ** 2 * .6 + (A[i] - cc[1]) ** 2 + (B[i] - cc[2]) ** 2);
    dBg[i] = Math.sqrt(bd);
  }
  // 2. Contrast with the whole picture, and edge density.
  const bL = boxBlur(L, w, h, 2), bA = boxBlur(A, w, h, 2), bB = boxBlur(B, w, h, 2);
  let mL = 0, mA = 0, mB = 0; for (let i = 0; i < n; i++) { mL += bL[i]; mA += bA[i]; mB += bB[i]; } mL /= n; mA /= n; mB /= n;
  const ft = new Float32Array(n), edge = new Float32Array(n);
  for (let i = 0; i < n; i++) ft[i] = Math.sqrt((bL[i] - mL) ** 2 * .6 + (bA[i] - mA) ** 2 + (bB[i] - mB) ** 2);
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; edge[i] = Math.abs(bL[i + 1] - bL[i - 1]) + Math.abs(bL[i + w] - bL[i - w]); }
  normalise(dBg); normalise(ft); const edges = normalise(boxBlur(edge, w, h, 5));
  let S = new Float32Array(n);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x, cx = x / w - .5, cy = y / h - .5;
    S[i] = (.5 * dBg[i] + .3 * ft[i] + .2 * edges[i]) * (1 - .9 * (cx * cx + cy * cy));
  }
  S = boxBlur(S, w, h, 1, 1);
  const T = clamp(otsu(S), .2, .75);
  let mask = new Uint8Array(n); for (let i = 0; i < n; i++) mask[i] = S[i] > T ? 1 : 0;
  mask = morph(morph(mask, w, h, 2, true), w, h, 2, false);   // close small gaps
  mask = morph(morph(mask, w, h, 1, false), w, h, 1, true);   // remove specks
  // 3. Fill holes: whatever the outside cannot reach belongs to the object.
  const reach = new Uint8Array(n), stack = [];
  for (let x = 0; x < w; x++) for (const y of [0, h - 1]) { const i = y * w + x; if (!mask[i] && !reach[i]) { reach[i] = 1; stack.push(i); } }
  for (let y = 0; y < h; y++) for (const x of [0, w - 1]) { const i = y * w + x; if (!mask[i] && !reach[i]) { reach[i] = 1; stack.push(i); } }
  while (stack.length) {
    const i = stack.pop(), x = i % w, y = (i / w) | 0;
    for (const j of [x > 0 ? i - 1 : -1, x < w - 1 ? i + 1 : -1, y > 0 ? i - w : -1, y < h - 1 ? i + w : -1])
      if (j >= 0 && !mask[j] && !reach[j]) { reach[j] = 1; stack.push(j); }
  }
  for (let i = 0; i < n; i++) mask[i] = reach[i] ? 0 : 1;
  // 4. Separate objects and keep the convincing ones.
  const label = new Int32Array(n), parts = [];
  let total = 0;
  for (let start = 0; start < n; start++) {
    if (!mask[start] || label[start]) continue;
    const id = parts.length + 1, part = {id, area: 0, s: 0, x0: w, y0: h, x1: 0, y1: 0, sides: new Set()};
    label[start] = id; stack.push(start);
    while (stack.length) {
      const i = stack.pop(), x = i % w, y = (i / w) | 0;
      part.area++; part.s += S[i];
      if (x < part.x0) part.x0 = x; if (x > part.x1) part.x1 = x; if (y < part.y0) part.y0 = y; if (y > part.y1) part.y1 = y;
      if (x === 0) part.sides.add('l'); if (x === w - 1) part.sides.add('r'); if (y === 0) part.sides.add('t'); if (y === h - 1) part.sides.add('b');
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
        const j = yy * w + xx; if (mask[j] && !label[j]) { label[j] = id; stack.push(j); }
      }
    }
    total += part.area; parts.push(part);
  }
  if (total > n * .72) return []; // no clear separation between objects and background
  const good = parts.filter(p => p.area > n * .006 && p.area < n * .62 && p.sides.size <= 2 && p.s / p.area > T * 1.15)
    .map(p => Object.assign(p, {score: Math.pow(p.area, .7) * (p.s / p.area) * (p.sides.size ? .75 : 1.2)}))
    .sort((a, b) => b.score - a.score);
  const keep = good.filter(p => p.score >= good[0]?.score * .25).slice(0, 3);
  return keep.map(p => {
    const pad = Math.round(Math.max(p.x1 - p.x0, p.y1 - p.y0) * .04) + 2;
    const x0 = Math.max(0, p.x0 - pad), y0 = Math.max(0, p.y0 - pad), x1 = Math.min(w - 1, p.x1 + pad), y1 = Math.min(h - 1, p.y1 + pad);
    const cw = x1 - x0 + 1, ch = y1 - y0 + 1;
    const alpha = new Float32Array(cw * ch);
    for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) alpha[y * cw + x] = label[(y + y0) * w + x + x0] === p.id ? 1 : 0;
    const soft = boxBlur(alpha, cw, ch, 1, 1);
    const mc = document.createElement('canvas'); mc.width = cw; mc.height = ch;
    const mx = mc.getContext('2d'), md = mx.createImageData(cw, ch);
    for (let i = 0; i < cw * ch; i++) { md.data[i * 4 + 3] = Math.round(clamp(soft[i] * 1.6 - .3) * 255); }
    mx.putImageData(md, 0, 0);
    const fx = x0 / scale, fy = y0 / scale, fw = cw / scale, fh = ch / scale, os = Math.min(1, 1024 / Math.max(fw, fh));
    const out = document.createElement('canvas'); out.width = Math.max(1, Math.round(fw * os)); out.height = Math.max(1, Math.round(fh * os));
    const ox = out.getContext('2d'); ox.imageSmoothingQuality = 'high';
    ox.drawImage(entry.draw, fx, fy, fw, fh, 0, 0, out.width, out.height);
    ox.globalCompositeOperation = 'destination-in'; ox.drawImage(mc, 0, 0, out.width, out.height);
    return new Promise(resolve => out.toBlob(resolve, 'image/png'));
  });
}

// ---------------------------------------------------------------- listening
// Levels are normalised to the recent loudest moment, so SuperCollider, the ambient player
// and the microphone all drive the picture with the same range.
const ear = {left: 0, right: 0, peak: 0, onsets: null, centroid: 0, flatness: 0, tracks: [0, 0, 0, 0], muted: [false, false, false, false], volume: [1, 1, 1, 1], live: false, at: 0};
const a = {level: 0, left: 0, right: 0, pan: 0, onset: 0, impact: 0, silence: 0, silent: true, energy: 0, bright: .5, noise: 0, flash: 0, tracks: [0, 0, 0, 0]};
let top = .05, slowLevel = 0, lastOnset = 0, loudAt = -10, quietSince = 0, onsetCount = null, events = [];
function hear(sample) { Object.assign(ear, sample, {at: performance.now()}); }
function listen(dt) {
  const fresh = performance.now() - ear.at < 1500 && ear.live;
  const l = fresh ? ear.left : 0, r = fresh ? ear.right : 0, peak = fresh ? Math.max(ear.peak, l, r) : 0;
  top = Math.max(peak, top * Math.exp(-dt / 25), .02);
  const nl = clamp(l / top), nr = clamp(r / top), level = clamp(peak / top);
  a.left += (nl - a.left) * (nl > a.left ? .7 : .18); a.right += (nr - a.right) * (nr > a.right ? .7 : .18);
  const prev = a.level;
  a.level += (level - a.level) * (level > a.level ? .75 : .14);
  a.pan += (clamp((nr - nl) / (nl + nr + .05), -1, 1) - a.pan) * .2;
  slowLevel += (level - slowLevel) * Math.min(1, dt * 1.2);
  a.energy += (a.level - a.energy) * Math.min(1, dt / 3.5);
  if (fresh && ear.centroid > 0) a.bright += (clamp(Math.log(ear.centroid / 200) / Math.log(40)) - a.bright) * .1;
  a.noise += ((fresh ? ear.flatness : 0) - a.noise) * .1;
  ear.tracks.forEach((x, i) => { a.tracks[i] += (clamp(x * (ear.muted[i] ? 0 : ear.volume[i]) / top) - a.tracks[i]) * .3; });
  // Silence: absolute floor or far below the recent loudest moment.
  const quiet = peak < .004 || level < .06;
  const now = real, silentBefore = now - quietSince;
  if (!quiet) { quietSince = now; if (a.level > .2) loudAt = now; }
  const silentFor = now - quietSince;
  if (!a.silent && silentFor > .22) { a.silent = true; if (now - loudAt < .6) events.push({type: 'drop'}); }
  a.silence = clamp((silentFor - .25) / 1.2);
  // Attacks: SuperCollider's onset detector, or a sudden rise of level.
  let onset = 0;
  if (fresh && ear.onsets !== null && onsetCount !== null && ear.onsets > onsetCount) onset = Math.max(onset, .45 + level * .55);
  if (fresh && ear.onsets !== null) onsetCount = ear.onsets;
  if (level - prev > .18 && level > slowLevel * 1.4) onset = Math.max(onset, clamp((level - prev) * 1.8));
  if (onset && now - lastOnset > .09) {
    lastOnset = now;
    const afterSilence = a.silent && silentBefore > .6, big = afterSilence || (level > .75 && level - prev > .35);
    a.onset = Math.max(a.onset, onset);
    events.push({type: big ? 'impact' : 'onset', strength: big ? 1 : onset, pan: a.pan, afterSilence});
    if (big) a.impact = 1;
  }
  if (!quiet) a.silent = false;
  a.onset = Math.max(0, a.onset - dt * 4);
  a.impact = Math.max(0, a.impact - dt * 1.6);
  // Channels switched on or off are events too.
  ear.muted.forEach((m, i) => { if (mutedBefore[i] !== null && m !== mutedBefore[i]) events.push({type: m ? 'mute' : 'unmute', track: i}); mutedBefore[i] = m; });
}
const mutedBefore = [null, null, null, null];

// ---------------------------------------------------------------- stage: camera, light, darkness
const cam = {punch: 0, shake: 0, x: 0, y: 0};
const beams = [], pops = [];
let dark = 0, darkHold = 0, flash = 0, flashRGB = [1, 1, 1], strobeGate = 1;
function beam(x, color, strength = 1) {
  beams.push({x, angle: rand(-.35, .35), width: rand(.04, .12) * W, color, life: 1, decay: rand(1.4, 2.6), strength});
  if (beams.length > 14) beams.shift();
}
function drawBeams(dt) {
  P.save(); P.globalCompositeOperation = 'lighter';
  for (const b of beams) {
    b.life -= dt * b.decay; if (b.life <= 0) continue;
    const top = b.x, bottom = b.x + Math.tan(b.angle) * H, spread = b.width * (1.6 + (1 - b.life));
    const g = P.createLinearGradient(0, 0, 0, H);
    const [r, gg, bb] = b.color.map(c => Math.round(c * 255)), al = .55 * b.life * b.strength;
    g.addColorStop(0, `rgba(${r},${gg},${bb},${al})`); g.addColorStop(1, `rgba(${r},${gg},${bb},0)`);
    P.fillStyle = g; P.beginPath(); P.moveTo(top - b.width * .12, -10); P.lineTo(top + b.width * .12, -10);
    P.lineTo(bottom + spread, H + 10); P.lineTo(bottom - spread, H + 10); P.closePath(); P.fill();
  }
  P.restore();
  for (let i = beams.length - 1; i >= 0; i--) if (beams[i].life <= 0) beams.splice(i, 1);
}
// Element pops: an element jumps in where the sound is, then settles and fades.
function pop(x, y, size, opts = {}) {
  const el = elementAsset(); if (!el) return;
  pops.push({a: el, x, y, size, born: clock, life: opts.life || rand(.7, 1.6), angle: rand(-.12, .12), spin: rand(-.2, .2), vx: opts.vx || 0, vy: opts.vy || 0});
  if (pops.length > 40) pops.shift();
}
function drawPops(dt) {
  for (let i = pops.length - 1; i >= 0; i--) {
    const p = pops[i], age = clock - p.born;
    if (age > p.life + .4) { pops.splice(i, 1); continue; }
    p.x += p.vx * dt; p.y += p.vy * dt; p.angle += p.spin * dt;
    const inT = clamp(age / .18), out = clamp((age - p.life) / .4);
    const scale = mix(1.35, 1, ease(inT)) * (1 + a.onset * .06);
    sprite(E, p.a, p.x, p.y, p.size * scale, p.angle, (1 - out) * inT);
  }
}
const panX = (spread = .42) => W * (.5 + a.pan * spread);
const sideX = () => clamp(panX() + rand(-.16, .16) * W, W * .06, W * .94);
// Louder side brighter: the screen leans towards where the sound is.
function sideLight() {
  const floor = mix(.56, .3, a.silence), l = mix(floor, 1, Math.sqrt(a.left)), r = mix(floor, 1, Math.sqrt(a.right));
  const g = P.createLinearGradient(0, 0, W, 0);
  g.addColorStop(0, `rgb(${l * 255 | 0},${l * 255 | 0},${l * 255 | 0})`); g.addColorStop(.5, `rgb(${(l + r) * 127 | 0},${(l + r) * 127 | 0},${(l + r) * 127 | 0})`);
  g.addColorStop(1, `rgb(${r * 255 | 0},${r * 255 | 0},${r * 255 | 0})`);
  P.save(); P.globalCompositeOperation = 'multiply'; P.fillStyle = g; P.fillRect(0, 0, W, H); P.restore();
}
function vignette(strength) {
  if (strength <= 0) return;
  const g = P.createRadialGradient(W / 2, H * .52, H * .12, W / 2, H * .52, Math.max(W, H) * .7);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${clamp(strength)})`);
  P.fillStyle = g; P.fillRect(0, 0, W, H);
}

// ---------------------------------------------------------------- scenes
let scene = null, sceneIndex = 0, sceneStart = 0, sceneDur = 12, lastScenes = [], lastCut = 0;
const S = {}; // state of the current scene
const color = () => TRACK_RGB[a.tracks.indexOf(Math.max(...a.tracks))] || PALETTE[0];
const scenes = [
  { // FULL FRAME: one image or video, full bleed, cut on strong attacks
    enter() { S.cur = asset('visual'); S.prev = null; S.fade = 1; },
    cut(hard) { S.prev = hard ? null : S.cur; S.cur = asset('visual') || S.cur; S.fade = hard ? 1 : 0; },
    draw(dt) {
      S.fade = Math.min(1, S.fade + dt / 1.2);
      if (S.prev && S.fade < 1) cover(P, S.prev, 0, 0, W, H);
      P.globalAlpha = S.prev ? ease(S.fade) : 1; cover(P, S.cur, 0, 0, W, H); P.globalAlpha = 1;
    },
    onset(e) { if (e.strength > .55 && pops.length < 3 && Math.random() < .7) pop(sideX(), H * rand(.35, .7), H * rand(.32, .55)); if (e.strength > .8 && clock - lastCut > mix(4, 1.2, a.energy)) { this.cut(true); lastCut = clock; } }
  },
  { // PANELS: an LED wall of vertical panels; the panels where the sound is open up and flash
    enter() { S.n = a.energy > .55 ? pickOne([4, 5]) : pickOne([2, 3, 3]); S.cells = Array.from({length: S.n}, () => ({a: asset('visual'), glow: 0, w: 1})); },
    cut() { const c = pickOne(S.cells); c.a = asset('visual') || c.a; c.glow = 1; },
    draw(dt) {
      const gap = W * .012;
      S.cells.forEach((c, i) => {
        const u = S.n === 1 ? .5 : i / (S.n - 1), side = mix(a.left, a.right, u);
        c.glow = Math.max(0, c.glow - dt * 3.5); c.w += (.55 + side + c.glow * .8 - c.w) * Math.min(1, dt * 5);
      });
      const sum = S.cells.reduce((s, c) => s + c.w, 0); let x = 0;
      S.cells.forEach((c, i) => {
        const u = S.n === 1 ? .5 : i / (S.n - 1), w = (W - gap * (S.n - 1)) * c.w / sum;
        cover(P, c.a, x, 0, w, H, 1 + c.glow * .08);
        const dim = 1 - clamp(.5 + mix(a.left, a.right, u) * .6 + c.glow);
        if (dim > 0) { P.fillStyle = `rgba(0,0,0,${dim * .8})`; P.fillRect(x, 0, w, H); }
        x += w + gap;
      });
    },
    onset(e) {
      const i = clamp(Math.round((e.pan + 1) / 2 * (S.n - 1) + rand(-.4, .4)), 0, S.n - 1);
      S.cells[i].glow = 1; if (e.strength > .6 && Math.random() < .45) S.cells[i].a = asset('visual') || S.cells[i].a;
    }
  },
  { // GRID: mosaic that lights cell by cell; columns follow left and right
    enter() { S.cols = a.energy > .6 ? 5 : 4; S.rows = 3; S.cells = Array.from({length: S.cols * S.rows}, () => ({a: asset('photo') || asset('visual'), glow: 0})); },
    cut() { S.cells.forEach(c => { c.glow = 1; if (Math.random() < .5) c.a = asset('photo') || c.a; }); },
    draw(dt) {
      const gx = W * .006, cw = (W - gx * (S.cols + 1)) / S.cols, ch = (H - gx * (S.rows + 1)) / S.rows, base = mix(.25, .45, a.energy);
      S.cells.forEach((c, i) => {
        c.glow = Math.max(0, c.glow - dt * 2.4);
        const col = i % S.cols, row = (i / S.cols) | 0, u = col / (S.cols - 1), x = gx + col * (cw + gx), y = gx + row * (ch + gx);
        const lit = clamp(base + c.glow + mix(a.left, a.right, u) * .25);
        P.globalAlpha = lit; cover(P, c.a, x, y, cw, ch, 1 + c.glow * .12); P.globalAlpha = 1;
      });
    },
    onset(e) {
      const col = clamp(Math.round((e.pan + 1) / 2 * (S.cols - 1) + rand(-.6, .6)), 0, S.cols - 1);
      const rows = e.strength > .75 ? [0, 1, 2] : [(Math.random() * S.rows) | 0];
      for (const row of rows) { const c = S.cells[row * S.cols + col]; c.glow = 1; if (Math.random() < .35) c.a = asset('photo') || c.a; }
    }
  },
  { // MONOLITH: one giant element over a dark landscape, backlit, with rays and a reflection
    enter() { S.bg = asset('photo') || asset('visual'); S.hero = elementAsset(); S.x = panX(.3); S.sats = []; },
    cut() { S.hero = elementAsset() || S.hero; S.bg = Math.random() < .5 ? asset('photo') || S.bg : S.bg; },
    draw(dt) {
      cover(P, S.bg, 0, 0, W, H, 1.1);
      P.fillStyle = `rgba(0,0,0,${mix(.5, .25, a.level)})`; P.fillRect(0, 0, W, H);
      S.x += (panX(.3) - S.x) * Math.min(1, dt * .8);
      const y = H * .54, size = H * (.62 + a.level * .14 + a.onset * .05), [r, g, b] = color().map(c => c * 255 | 0);
      P.save(); P.globalCompositeOperation = 'lighter';
      const halo = P.createRadialGradient(S.x, y, 0, S.x, y, size * 1.1);
      halo.addColorStop(0, `rgba(${r},${g},${b},${.25 + a.level * .45})`); halo.addColorStop(1, 'rgba(0,0,0,0)');
      P.fillStyle = halo; P.fillRect(0, 0, W, H);
      for (let k = 0; k < 9; k++) { // god rays
        const ang = clock * .05 + k * Math.PI * 2 / 9, len = Math.max(W, H);
        P.fillStyle = `rgba(${r},${g},${b},${.04 + a.level * .08})`;
        P.beginPath(); P.moveTo(S.x, y); P.lineTo(S.x + Math.cos(ang - .05) * len, y + Math.sin(ang - .05) * len); P.lineTo(S.x + Math.cos(ang + .05) * len, y + Math.sin(ang + .05) * len); P.fill();
      }
      P.restore();
      sprite(E, S.hero, S.x, y + size * .5 + size * .5 + 2, size, 0, .22, true); // reflection
      sprite(E, S.hero, S.x, y, size, Math.sin(clock * .3) * .02);
      S.sats = S.sats.filter(s => clock - s.born < s.life);
      for (const s of S.sats) {
        const ang = s.phase + clock * s.speed, rr = size * s.r;
        sprite(E, s.a, S.x + Math.cos(ang) * rr * 1.4, y + Math.sin(ang) * rr * .45, size * s.size, ang * .2, clamp((s.life - (clock - s.born)) / .8));
      }
    },
    onset(e) { if (S.sats.length < 6) S.sats.push({a: elementAsset(), phase: rand(0, 6.3), speed: rand(-.6, .6), r: rand(.55, .9), size: rand(.12, .22), born: clock, life: rand(3, 7)}); }
  },
  { // SWARM: elements and photo cards burst out of the side that sounds, leaving trails
    enter() { S.bg = asset('visual'); S.spawn = 0; },
    cut() { S.bg = asset('visual') || S.bg; },
    keepTrails: true,
    draw(dt) {
      cover(P, S.bg, 0, 0, W, H, 1.15);
      P.fillStyle = `rgba(0,0,0,${mix(.55, .3, a.level)})`; P.fillRect(0, 0, W, H);
      S.spawn += dt * a.level * 5;
      while (S.spawn > 1) { S.spawn--; this.burst(.3); }
    },
    burst(strength) {
      const x = sideX(), y = H * rand(.2, .8);
      const n = 1 + Math.round(strength * 4);
      for (let k = 0; k < n; k++) {
        const ang = rand(0, Math.PI * 2), speed = W * rand(.05, .22) * (.5 + strength);
        pop(x, y, H * rand(.12, .32) * (.7 + strength * .6), {life: rand(1.2, 2.8), vx: Math.cos(ang) * speed, vy: Math.sin(ang) * speed - H * .04});
      }
    },
    onset(e) { this.burst(e.strength); }
  },
  { // SLICES: strips of two pictures interleaved; attacks tear them sideways towards the sound
    enter() { S.A = asset('visual'); S.B = asset('visual'); S.n = Math.round(mix(8, 28, a.energy)); S.off = new Float32Array(48); S.vertical = Math.random() < .3; },
    cut() { S.A = S.B; S.B = asset('visual') || S.B; S.n = Math.round(mix(8, 28, a.energy)); },
    draw(dt) {
      const n = S.n, along = S.vertical ? W : H, band = along / n;
      for (let i = 0; i < n; i++) {
        S.off[i] *= Math.exp(-dt * 6);
        const src = (i % 2 ? S.A : S.B) || S.A, o = S.off[i];
        P.save(); P.beginPath();
        if (S.vertical) P.rect(i * band, 0, band + 1, H); else P.rect(0, i * band, W, band + 1);
        P.clip();
        if (S.vertical) cover(P, src, 0, o * H, W, H, 1.08); else cover(P, src, o * W, 0, W, H, 1.08);
        const u = S.vertical ? i / (n - 1) : .5, dim = 1 - clamp(.5 + mix(a.left, a.right, u) * .6);
        if (dim > 0 && S.vertical) { P.fillStyle = `rgba(0,0,0,${dim})`; P.fillRect(i * band, 0, band + 1, H); }
        P.restore();
      }
    },
    onset(e) {
      const dir = e.pan >= 0 ? 1 : -1;
      for (let i = 0; i < S.n; i++) if (Math.random() < .25 + e.strength * .5) S.off[i] = dir * rand(.02, .18) * e.strength;
      if (e.strength > .8) this.cut();
    }
  },
  { // ECHO: the picture nested in itself, falling towards where the sound is
    enter() { S.A = asset('visual'); S.B = asset('visual'); S.phase = 0; },
    cut() { S.A = S.B; S.B = asset('visual') || S.B; },
    draw(dt) {
      S.phase = (S.phase + dt * (.08 + a.level * .35)) % 1;
      const cx = panX(.25), cy = H / 2;
      cover(P, S.A, 0, 0, W, H);
      for (let k = 0; k < 7; k++) {
        const s = Math.pow(.72, k + S.phase);
        const w = W * s, h = H * s, x = mix(W / 2, cx, 1 - s) - w / 2, y = cy - h / 2;
        P.globalAlpha = clamp(.95 - k * .1); cover(P, k % 2 ? S.B : S.A, x, y, w, h);
        P.globalAlpha = 1; P.strokeStyle = `rgba(255,255,255,${.12 + a.level * .3})`; P.lineWidth = 2; P.strokeRect(x, y, w, h);
      }
    },
    onset(e) { S.phase = (S.phase + .3 * e.strength) % 1; if (e.strength > .8) this.cut(); }
  },
  { // STROBE: hard cuts on every attack, black between hits when it is loud
    enter() { S.cur = asset('visual'); S.hit = clock; },
    cut() { S.cur = asset('visual') || S.cur; S.hit = clock; },
    draw() {
      cover(P, S.cur, 0, 0, W, H, 1 + a.onset * .1);
      const since = clock - S.hit;
      if (a.energy > .45 && since > .09) { P.fillStyle = `rgba(0,0,0,${clamp((since - .09) * 6) * mix(.3, .92, a.energy)})`; P.fillRect(0, 0, W, H); }
    },
    onset(e) { this.cut(); if (e.strength > .6) pop(sideX(), H * .5, H * rand(.5, .8), {life: .35}); }
  }
];
function choose(manual) {
  if (manual >= 0) return manual % scenes.length;
  const band = a.energy < .25 ? 0 : a.energy < .55 ? 1 : 2;
  const weights = scenes.map((_, i) => {
    let w = AFFINITY[i][band];
    if (lastScenes.includes(i)) w *= .08;
    if ((i === 3 || i === 4) && !lib.elements.length && !lib.photos.length) w *= .2;
    if (i === 2 && lib.photos.length < 4) w *= .2;
    return w;
  });
  let r = Math.random() * weights.reduce((s, w) => s + w, 0);
  for (let i = 0; i < weights.length; i++) if ((r -= weights[i]) <= 0) return i;
  return 0;
}
function enter(index) {
  for (const key of Object.keys(S)) delete S[key];
  sceneIndex = index; scene = scenes[index]; sceneStart = clock; lastCut = clock;
  lastScenes.push(index); if (lastScenes.length > 2) lastScenes.shift();
  sceneDur = a.energy > .55 ? rand(6, 10) : a.energy > .25 ? rand(9, 15) : rand(14, 22);
  pops.length = 0; E.clearRect(0, 0, W, H);
  scene.enter();
  chooseLook(false);
}

// ---------------------------------------------------------------- colour looks (Hydra)
const lookW = [1, 0, 0, 0, 0, 0];
let look = 0, duo = [.05, .02, .2, 1, .55, .15];
function chooseLook(force) {
  const manual = v.lookMode ?? -1;
  if (manual >= 0) { look = manual % LOOKS.length; return; }
  if (!force && Math.random() > .5) return;
  const band = a.energy < .25 ? 0 : a.energy < .55 ? 1 : 2;
  const weights = LOOKS.map((_, i) => i === look ? 0 : LOOK_AFFINITY[i][band]);
  let r = Math.random() * weights.reduce((s, w) => s + w, 0);
  for (let i = 0; i < weights.length; i++) if ((r -= weights[i]) <= 0) { look = i; break; }
  const c1 = pickOne(PALETTE), c2 = pickOne(PALETTE.filter(c => c !== c1));
  duo = [...c1.map(x => x * .18), ...c2];
}

// ---------------------------------------------------------------- frame
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(.1, (now - last) / 1000); last = now;
  if (!v || !active()) return;
  const pace = clamp(Number(v.pace) || 1, .25, 3);
  clock += dt * pace * (1 - (fxTrack('freeze') * .9)); real = now / 1000;
  const rate = clamp(pace, .5, 2.5);
  for (const p of pool) if (p.el && Math.abs(p.el.playbackRate - rate) > .01) { try { p.el.playbackRate = rate; } catch {} }
  listen(dt);
  // Scene changes: manual choice, an impact, or the scene's time running out on an attack.
  const manual = v.sceneMode ?? -1;
  if (!scene || (manual >= 0 && sceneIndex !== manual % scenes.length)) enter(choose(manual));
  for (const e of events.splice(0)) {
    if (e.type === 'impact') {
      flash = 1; flashRGB = Math.random() < .6 ? [1, 1, 1] : color(); cam.punch = .14; cam.shake = 1; dark = 0; darkHold = 0;
      for (let k = 0; k < 4; k++) beam(clamp(W * (.5 + e.pan * .45) + rand(-.2, .2) * W, 0, W), Math.random() < .5 ? color() : [1, 1, 1], 1);
      if (manual < 0 && clock - sceneStart > 1.5) enter(choose(-1)); else scene.cut?.(true);
      chooseLook(true);
      scene.onset?.({strength: 1, pan: e.pan});
    } else if (e.type === 'onset') {
      cam.punch = Math.max(cam.punch, .05 * e.strength);
      if (e.strength > .5) beam(sideX(), color(), e.strength);
      scene.onset?.(e);
      if (manual < 0 && clock - sceneStart > sceneDur && e.strength > .45) enter(choose(-1));
    } else if (e.type === 'drop') {
      dark = 1; flash = 0; // sudden silence: hard blackout
    } else if (e.type === 'unmute') {
      flash = .9; flashRGB = TRACK_RGB[e.track]; cam.punch = .12; dark = 0; darkHold = 0; scene.cut?.(true);
      beam(W * (.2 + .2 * e.track), TRACK_RGB[e.track], 1);
    } else if (e.type === 'mute') {
      darkHold = .45; scene.cut?.(false); // a channel switched off: a short blackout, whatever the frame rate
    }
  }
  if (manual < 0 && clock - sceneStart > sceneDur + 4) enter(choose(-1)); // no attack came: move on anyway
  // Silence darkens slowly; a sudden drop has already gone black.
  darkHold = Math.max(0, darkHold - dt);
  const targetDark = a.silent ? mix(.5, .8, a.silence) - (a.silence > .9 ? .12 * (1 + Math.sin(real * 1.3)) / 2 : 0) : (darkHold > 0 ? .78 : 0);
  dark += (targetDark - dark) * Math.min(1, dt * (a.silent ? .9 : darkHold > 0 ? 14 : 6));
  if (ended()) dark = Math.min(1, dark + dt);
  cam.punch *= Math.exp(-dt * 7); cam.shake *= Math.exp(-dt * 5); flash *= Math.exp(-dt * 7);
  cam.x = (Math.random() - .5) * cam.shake * W * .03; cam.y = (Math.random() - .5) * cam.shake * H * .03;
  // Draw.
  if (scene.keepTrails) { E.save(); E.globalCompositeOperation = 'destination-out'; E.fillStyle = 'rgba(0,0,0,.22)'; E.fillRect(0, 0, W, H); E.restore(); }
  else E.clearRect(0, 0, W, H);
  P.setTransform(1, 0, 0, 1, 0, 0); P.globalAlpha = 1; P.globalCompositeOperation = 'source-over';
  P.fillStyle = '#000'; P.fillRect(0, 0, W, H);
  const z = 1 + cam.punch + fxTrack('doppler') * .03 * Math.sin(clock * 2.3);
  for (const ctx of [P, E]) ctx.setTransform(z, 0, 0, z, W / 2 * (1 - z) + cam.x, H / 2 * (1 - z) + cam.y);
  scene.draw(dt);
  drawBeams(dt);
  drawPops(dt);
  P.setTransform(1, 0, 0, 1, 0, 0); E.setTransform(1, 0, 0, 1, 0, 0);
  sideLight();
  vignette(.35 + a.silence * .4);
  if (dark > .01) { // darkness covers both layers; in long silence a soft spot keeps one image breathing
    P.fillStyle = `rgba(0,0,0,${dark})`; P.fillRect(0, 0, W, H);
    E.save(); E.globalCompositeOperation = 'destination-out'; E.fillStyle = `rgba(0,0,0,${clamp(dark * 1.1)})`; E.fillRect(0, 0, W, H); E.restore();
    if (a.silence > .6 && !ended()) {
      const spot = P.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, H * .45);
      spot.addColorStop(0, `rgba(255,255,255,${.09 * a.silence})`); spot.addColorStop(1, 'rgba(0,0,0,0)');
      P.save(); P.globalCompositeOperation = 'lighter'; P.fillStyle = spot; P.fillRect(0, 0, W, H); P.restore();
    }
  }
  publish(dt);
}
// Treatment for the Hydra code, mixed from the scene, the sound and the track controls.
const TRAIL = [.12, 0, 0, .3, .45, .08, .4, 0];
function fxTrack(key) {
  if (!v?.tracks) return 0;
  let sum = 0, weight = 0;
  v.tracks.forEach((t, i) => { const w = .15 + a.tracks[i]; sum += (Number(t[key]) || 0) * w; weight += w; });
  return weight ? sum / weight : 0;
}
function publish(dt) {
  const target = look;
  lookW.forEach((w, i) => { lookW[i] += ((i === target ? 1 : 0) - w) * Math.min(1, dt * 2.2); });
  const crush = fxTrack('crush'), drive = fxTrack('drive'), smear = fxTrack('smear'), stutter = fxTrack('stutter');
  const pixelate = Math.max(crush, a.impact > .75 ? .75 : 0);
  if (stutter > .05) strobeGate = Math.sin(clock * mix(6, 30, stutter) * Math.PI) > 0 ? 1 : 1 - stutter; else strobeGate = 1;
  Object.assign(v.fx, {
    trail: clamp(TRAIL[sceneIndex] + smear * .5 + fxTrack('freeze') * .3, 0, .92),
    warp: clamp(drive * .08 + a.impact * .05 + a.noise * .02 + (look === 5 ? .04 + a.level * .08 : 0)),
    elementWarp: clamp(drive * .05 + a.onset * .02),
    split: .0015 + a.onset * .006 + a.impact * .02 + drive * .004,
    pixel: mix(Math.max(W, 640), 72, pixelate), posterize: crush > .05 ? mix(64, 3, crush) : 256,
    flash: clamp(flash * .85) * strobeGate, flashRGB,
    gain: strobeGate, contrast: 1.12 + drive * .6 + a.impact * .3
  });
  Object.assign(v.a, a, {scene: SCENES[sceneIndex]});
  v.lookW = lookW; v.duo = duo; v.time = clock; v.sceneNow = sceneIndex; v.lookNow = look;
}
let active = () => true, ended = () => false;

// ---------------------------------------------------------------- public
const D = window.SonogramaDirector = {
  SCENES, LOOKS, lib, thumbs,
  init(target, hooks = {}) {
    v = target; status = hooks.status || status; if (hooks.local) backend = memory; active = hooks.active || active; ended = hooks.ended || ended;
    v.a = Object.assign({}, a); v.fx = {}; v.lookW = lookW; v.duo = duo; v.time = 0;
    requestAnimationFrame(frame);
    return refresh();
  },
  resize(width, height) { if (W === width && H === height) return; W = plate.width = layer.width = width; H = plate.height = layer.height = height; },
  canvases: {plate, layer},
  url: id => backend.url(id), hear, refresh, addFiles, remove, toggle, clearAll, recut, playVideos,
  hasMedia: () => lib.photos.length + lib.videos.length > 0,
  debug: () => ({scene: SCENES[sceneIndex], dark, flash, a: Object.assign({}, a), cells: (S.cells || []).map(c => !!source(c.a)), A: !!source(S.A), B: !!source(S.B), cache: cache.size, pending: pending.size, queue: decodeQueue.length}),
  counts: () => ({photos: lib.photos.length, videos: lib.videos.length, elements: lib.elements.length, broken: lib.broken.length, cutting: cutQueue.length + (cutting ? 1 : 0)}),
  summary
};
})();
