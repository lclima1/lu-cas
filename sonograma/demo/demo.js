// Sonograma · online demo of the visual director.
// Same director.js and Hydra code as the app; files stay in the browser's memory and the
// sound is analysed here (left, right, attacks, brightness) instead of by SuperCollider.
'use strict';
{
const $ = id => document.getElementById(id);
const D = window.SonogramaDirector;
const status = text => { $('status').textContent = text; };
const tracks = Array.from({length: 4}, () => ({x: 0, y: 0, volume: 1, drive: 0, crush: 0, freeze: 0, smear: 0, drift: 0, doppler: 0, morph: 1, stutter: 0, muted: false, bypass: false}));
const v = {tracks, master: 1, paused: false, level: 0, sceneMode: -1, lookMode: -1};
let hydra = null, h = null, graph = '';

// ---- picture
function size() {
  const q = $('quality').value === 'high' ? 1 : .62, aspect = innerWidth / Math.max(1, innerHeight);
  const w = Math.max(320, Math.round(Math.min(1920, 1080 * aspect) * q));
  return [w, Math.round(w / aspect)];
}
function resize() { const [w, hh] = size(); if (h) h.setResolution(w, hh); D.resize(w, hh); }
try {
  if (typeof Hydra !== 'function') throw Error('Hydra did not load.');
  const [w, hh] = size();
  hydra = new Hydra({canvas: $('hydra'), makeGlobal: false, detectAudio: false, width: w, height: hh});
  h = hydra.synth; h.solid(0, 0, 0).out(h.o0);
} catch (error) { status('THIS BROWSER CANNOT DRAW WEBGL: ' + error.message); }
resize();
addEventListener('resize', resize);
$('quality').onchange = resize;
D.init(v, {local: true, status, active: () => D.hasMedia()});
if (h) {
  h.s0.init({src: D.canvases.plate, dynamic: true});
  h.s1.init({src: D.canvases.layer, dynamic: true});
  fetch('director-visual.txt').then(r => r.text()).then(source => { graph = source; $('code').textContent = source; run(); })
    .catch(error => status('SCENE ERROR: ' + error.message));
}
let running = false;
function run() {
  if (running || !graph || !D.hasMedia()) return;
  try { new Function('h', 'v', graph)(h, v); running = true; status('VISUAL LIVE'); } catch (error) { status('VISUAL ERROR: ' + error.message); }
}

// ---- files
async function add(files) {
  try { await D.addFiles(files); run(); renderLibrary(); } catch (error) { status('FILE ERROR: ' + error.message); }
}
async function samples() {
  const names = [['cat.jpg', 'image/jpeg'], ['coffee.jpg', 'image/jpeg'], ['rocket.jpg', 'image/jpeg'], ['deep-field.jpg', 'image/jpeg'], ['retina.jpg', 'image/jpeg'], ['fractal.mp4', 'video/mp4'], ['sun-element.png', 'image/png']];
  status('LOADING SAMPLE PICTURES');
  const files = await Promise.all(names.map(async ([name, type]) => new File([await (await fetch('samples/' + name)).blob()], name, {type})));
  await add(files);
}
$('add').onclick = () => $('files').click();
$('files').onchange = () => { const files = [...$('files').files]; $('files').value = ''; if (files.length) add(files); };
$('samples').onclick = () => samples();
addEventListener('dragover', event => event.preventDefault());
addEventListener('drop', event => { event.preventDefault(); const files = [...event.dataTransfer.files]; if (files.length) add(files); });

// ---- sound: the browser listens to the sample track, a file of yours, or the microphone
let ctx = null, cut = null, bus = null, sides = null, mono = null, player = null, mic = null, micNode = null, playing = false, silenced = false;
function audio() {
  if (ctx) return;
  ctx = new AudioContext();
  bus = ctx.createGain(); cut = ctx.createGain();
  const splitter = ctx.createChannelSplitter(2); bus.connect(splitter);
  sides = [0, 1].map(channel => { const a = ctx.createAnalyser(); a.fftSize = 1024; splitter.connect(a, channel); return a; });
  mono = ctx.createAnalyser(); mono.fftSize = 2048; mono.smoothingTimeConstant = 0; bus.connect(mono);
  player = new Audio(); player.loop = true; player.preload = 'auto';
  ctx.createMediaElementSource(player).connect(cut);
  cut.connect(ctx.destination); cut.connect(bus);
}
async function useSound(kind, file) {
  audio(); await ctx.resume();
  if (mic) { mic.getTracks().forEach(t => t.stop()); micNode?.disconnect(); mic = micNode = null; }
  player.pause();
  if (kind === 'mic') {
    try {
      mic = await navigator.mediaDevices.getUserMedia({audio: {echoCancellation: false, noiseSuppression: false, autoGainControl: false}});
      micNode = ctx.createMediaStreamSource(mic); micNode.connect(bus); playing = true; status('LISTENING TO THE MICROPHONE');
    } catch (error) { status('MICROPHONE NOT AVAILABLE: ' + error.message); playing = false; }
  } else {
    if (player.dataset.url) URL.revokeObjectURL(player.dataset.url);
    player.dataset.url = file ? URL.createObjectURL(file) : '';
    player.src = file ? player.dataset.url : 'samples/crossing-orbits.mp3';
    try { await player.play(); playing = true; status(file ? 'PLAYING ' + file.name : 'PLAYING THE SAMPLE TRACK'); } catch (error) { playing = false; status('PRESS PLAY'); }
  }
  $('play').textContent = playing ? 'Pause' : 'Play';
}
$('sound').onchange = () => { if ($('sound').value === 'file') $('audioFile').click(); else useSound($('sound').value); };
$('audioFile').onchange = () => { const file = $('audioFile').files[0]; $('audioFile').value = ''; if (file) useSound('file', file); };
$('play').onclick = async () => {
  if (!ctx || (!player.src && !mic)) return useSound($('sound').value === 'file' ? 'demo' : $('sound').value);
  await ctx.resume();
  if (mic) { playing = !playing; micNode[playing ? 'connect' : 'disconnect'](bus); }
  else if (player.paused) { await player.play().catch(() => {}); playing = !player.paused; } else { player.pause(); playing = false; }
  $('play').textContent = playing ? 'Pause' : 'Play';
};
function toggleCut() {
  if (!ctx) return;
  silenced = !silenced;
  cut.gain.setTargetAtTime(silenced ? 0 : 1, ctx.currentTime, .004);
  if (micNode) { if (silenced) micNode.disconnect(); else micNode.connect(bus); }
  $('cut').classList.toggle('on', silenced);
}
$('cut').onclick = toggleCut;

// ---- analysis, about 30 times a second
const wave = new Float32Array(1024), spectrum = new Float32Array(1024), previous = new Float32Array(1024);
let onsets = 0, fluxAverage = 0, lastHit = 0;
function hearing() {
  if (!ctx) { D.hear({live: false}); return; }
  const rms = [0, 0]; let peak = 0;
  sides.forEach((a, k) => {
    a.getFloatTimeDomainData(wave); let sum = 0;
    for (const x of wave) { sum += x * x; peak = Math.max(peak, Math.abs(x)); }
    rms[k] = Math.sqrt(sum / wave.length);
  });
  mono.getFloatFrequencyData(spectrum);
  const nyquist = ctx.sampleRate / 2, bins = spectrum.length;
  let flux = 0, weighted = 0, total = 0, logSum = 0, powSum = 0;
  for (let i = 1; i < bins; i++) {
    const mag = Math.pow(10, spectrum[i] / 20) || 0, f = i * nyquist / bins;
    if (f < 9000) flux += Math.max(0, mag - previous[i]);
    previous[i] = mag; weighted += f * mag; total += mag;
    const p = mag * mag + 1e-12; logSum += Math.log(p); powSum += p;
  }
  const now = performance.now();
  if (flux > fluxAverage * 1.7 + 1e-4 && peak > .01 && now - lastHit > 110) { onsets++; lastHit = now; }
  fluxAverage += (flux - fluxAverage) * .12;
  const flatness = Math.exp(logSum / (bins - 1)) / (powSum / (bins - 1));
  D.hear({left: rms[0], right: rms[1], peak, onsets, centroid: total ? weighted / total : 0, flatness, tracks: [(rms[0] + rms[1]) / 2, 0, 0, 0], muted: [false, false, false, false], volume: [1, 1, 1, 1], live: playing});
}
setInterval(hearing, 33);
setInterval(() => {
  const a = v.a || {};
  $('mLevel').style.width = Math.round((a.level || 0) * 100) + '%';
  $('mPan').style.left = `calc(${50 + (a.pan || 0) * 50}% - 2px)`;
  $('mText').textContent = `${a.scene || '—'} · ${D.LOOKS[v.lookNow ?? 0]}${a.silent ? ' · silence' : ''}${a.impact > .5 ? ' · IMPACT' : ''}`;
}, 100);

// ---- controls
$('scene').onchange = () => { v.sceneMode = Number($('scene').value); };
$('look').onchange = () => { v.lookMode = Number($('look').value); };
for (const input of document.querySelectorAll('#effects input')) input.oninput = () => { for (const t of tracks) t[input.dataset.key] = Number(input.value); };
$('fxButton').onclick = () => { $('effects').hidden = !$('effects').hidden; $('fxButton').classList.toggle('on', !$('effects').hidden); };
$('codeButton').onclick = () => { $('code').hidden = !$('code').hidden; $('codeButton').classList.toggle('on', !$('code').hidden); };
$('full').onclick = () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => {});
addEventListener('keydown', event => {
  if (event.target.closest('input,select,textarea') || event.metaKey || event.ctrlKey || event.altKey) return;
  if (event.code === 'Space') { event.preventDefault(); toggleCut(); return; }
  if (event.code === 'KeyH') { document.body.classList.toggle('bare'); return; }
  const digit = /^Digit([0-9])$/.exec(event.code)?.[1]; if (digit === undefined) return;
  const n = Number(digit);
  if (event.shiftKey) { if (n <= 6) { v.lookMode = n - 1; $('look').value = String(v.lookMode); } }
  else if (n <= 8) { v.sceneMode = n - 1; $('scene').value = String(v.sceneMode); }
});

// ---- library panel
function tile(item, element) {
  const box = document.createElement('figure'); box.className = 'tile' + (item.disabled ? ' off' : ''); box.title = item.name;
  const thumb = D.thumbs.get(item.id);
  if (element || thumb) { const img = document.createElement('img'); img.alt = ''; img.src = thumb || D.url(item.id); box.append(img); }
  else { const label = document.createElement('span'); label.textContent = item.mime.startsWith('video/') ? 'VIDEO' : 'PHOTO'; box.append(label); }
  const name = document.createElement('figcaption'); name.textContent = item.name; box.append(name);
  const x = document.createElement('button'); x.textContent = '×'; x.title = 'Remove';
  x.onclick = async event => { event.stopPropagation(); await D.remove(item.id); renderLibrary(); };
  box.append(x);
  if (element) box.onclick = async () => { await D.toggle(item.id); renderLibrary(); };
  return box;
}
function renderLibrary() {
  if ($('library').hidden) return;
  const items = D.lib.items, c = D.counts();
  $('libMedia').replaceChildren(...items.filter(i => i.role !== 'element' && !i.alpha).map(i => tile(i, false)));
  $('libElements').replaceChildren(...items.filter(i => i.role === 'element' || i.alpha).map(i => tile(i, true)));
  $('libCounts').textContent = `${c.photos} photos · ${c.videos} videos · ${c.elements} elements${c.cutting ? ` · finding elements in ${c.cutting} photos` : ''}`;
}
D.onThumb = () => { clearTimeout(renderLibrary.t); renderLibrary.t = setTimeout(renderLibrary, 400); };
setInterval(() => { if (!$('library').hidden && D.counts().cutting) renderLibrary(); }, 2000);
$('libraryButton').onclick = () => { $('library').style.top = document.querySelector('header').offsetHeight + 8 + 'px'; $('library').hidden = !$('library').hidden; renderLibrary(); };
$('libClose').onclick = () => { $('library').hidden = true; };
$('libRecut').onclick = async () => { await D.recut(); renderLibrary(); };

// ---- start
$('startSamples').onclick = async () => { $('start').hidden = true; await useSound('demo'); await samples(); };
$('startOwn').onclick = () => { $('start').hidden = true; audio(); ctx.resume(); $('files').click(); status('ADD PHOTOS AND VIDEOS, THEN CHOOSE THE SOUND'); };
status(h ? 'READY' : $('status').textContent);
}
