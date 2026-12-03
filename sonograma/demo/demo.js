// Sonograma · online demo of the visual director.
// Same director.js and Hydra code as the app. Files stay in this browser, and the sound is
// analysed here (left, right, attacks, brightness) instead of by SuperCollider.
// The sound is split into four channels, as the four tracks in Sonograma: switching one on
// or off, or moving its volume, changes what you hear and what the picture does.
'use strict';
{
const $ = id => document.getElementById(id);
const D = window.SonogramaDirector;
const status = text => { $('status').textContent = text; const s = $('startStatus'); if (s) s.textContent = text; };
const CHANNELS = [
  {name: 'Low', color: '#d6f278', band: [0, 220]},
  {name: 'Low mid', color: '#83d6ff', band: [220, 900]},
  {name: 'High mid', color: '#f7a8d0', band: [900, 3500]},
  {name: 'High', color: '#ffbe76', band: [3500, 0]}
];
const tracks = Array.from({length: 4}, () => ({x: 0, y: 0, volume: 1, drive: 0, crush: 0, freeze: 0, smear: 0, drift: 0, doppler: 0, morph: 1, stutter: 0, muted: false, bypass: false}));
const v = {tracks, master: 1, paused: false, level: 0, sceneMode: -1, lookMode: -1};
let hydra = null, h = null, graph = '', running = false;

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
function run() {
  if (running || !graph || !D.hasMedia()) return;
  try { new Function('h', 'v', graph)(h, v); running = true; status('VISUAL LIVE'); } catch (error) { status('VISUAL ERROR: ' + error.message); }
}

// ---- pictures
async function add(files) {
  try { await D.addFiles(files); run(); renderLibrary(); } catch (error) { status('FILE ERROR: ' + error.message); }
}
async function samples() {
  const names = [['cat.jpg', 'image/jpeg'], ['coffee.jpg', 'image/jpeg'], ['rocket.jpg', 'image/jpeg'], ['deep-field.jpg', 'image/jpeg'], ['retina.jpg', 'image/jpeg'], ['fractal.mp4', 'video/mp4'], ['sun-element.png', 'image/png']];
  status('LOADING SAMPLE PICTURES');
  const files = await Promise.all(names.map(async ([name, type]) => new File([await (await fetch('samples/' + name)).blob()], name, {type})));
  await add(files);
}
$('files').onchange = () => { const files = [...$('files').files]; $('files').value = ''; if (files.length) { enter(); add(files); } };
$('samples').onclick = () => samples();
addEventListener('dragover', event => event.preventDefault());
addEventListener('drop', event => {
  event.preventDefault();
  const files = [...event.dataTransfer.files];
  const audio = files.filter(f => f.type.startsWith('audio/'));
  const pictures = files.filter(f => !f.type.startsWith('audio/'));
  if (audio.length) addAudio(audio);
  if (pictures.length) add(pictures);
});

// ---- sound
// player | microphone → cut → four band channels → bus → analysers and the speakers
let ctx = null, cut = null, bus = null, sides = null, mono = null, player = null;
let mic = null, micNode = null, chain = [], playing = false, silenced = false, usingMic = false;
const songs = [{name: 'Sample track · Crossing Orbits', url: 'samples/crossing-orbits.mp3'}];
let song = 0;
function audio() {
  if (ctx) return;
  ctx = new AudioContext();
  cut = ctx.createGain(); bus = ctx.createGain();
  chain = CHANNELS.map((channel, i) => {
    const [low, high] = channel.band;
    let node = cut;
    if (low) { const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = low; hp.Q.value = .7; node.connect(hp); node = hp; }
    if (high) { const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = high; lp.Q.value = .7; node.connect(lp); node = lp; }
    const level = ctx.createAnalyser(); level.fftSize = 512; node.connect(level);   // before the fader, as in the app
    const gain = ctx.createGain(); node.connect(gain); gain.connect(bus);
    return {level, gain, data: new Float32Array(level.fftSize)};
  });
  const splitter = ctx.createChannelSplitter(2); bus.connect(splitter);
  sides = [0, 1].map(c => { const a = ctx.createAnalyser(); a.fftSize = 1024; splitter.connect(a, c); return a; });
  mono = ctx.createAnalyser(); mono.fftSize = 2048; mono.smoothingTimeConstant = 0; bus.connect(mono);
  bus.connect(ctx.destination);
  player = new Audio(); player.loop = true; player.preload = 'auto'; player.crossOrigin = 'anonymous';
  ctx.createMediaElementSource(player).connect(cut);
  player.onended = () => { playing = false; buttons(); };
  player.onplay = () => { playing = true; buttons(); };
  player.onpause = () => { if (!usingMic) { playing = false; buttons(); } };
}
function addAudio(files) {
  audio();
  for (const file of files) songs.push({name: file.name, url: URL.createObjectURL(file), own: true});
  listSongs();
  choose(songs.length - 1);
}
function listSongs() {
  const select = $('track');
  select.replaceChildren(...songs.map((s, i) => new Option(s.name, String(i))), new Option('Microphone', 'mic'));
  select.value = usingMic ? 'mic' : String(song);
}
async function choose(which) {
  audio(); await ctx.resume();
  if (which === 'mic') return listen();
  if (usingMic) stopMic();
  song = which; listSongs();
  player.src = songs[song].url;
  try { await player.play(); status('PLAYING ' + songs[song].name); }
  catch { status('PRESS PLAY'); }
  buttons();
}
async function listen() {
  audio(); await ctx.resume(); player.pause();
  try {
    mic = await navigator.mediaDevices.getUserMedia({audio: {echoCancellation: false, noiseSuppression: false, autoGainControl: false}});
    micNode = ctx.createMediaStreamSource(mic); micNode.connect(cut);
    usingMic = true; playing = true; status('LISTENING TO THE MICROPHONE · use headphones');
  } catch (error) { status('MICROPHONE NOT AVAILABLE: ' + error.message); usingMic = false; }
  listSongs(); buttons();
}
function stopMic() {
  if (mic) mic.getTracks().forEach(t => t.stop());
  micNode?.disconnect(); mic = micNode = null; usingMic = false; playing = false;
}
function buttons() {
  $('play').textContent = playing ? '❙❙ Pause' : '▶ Play';
  $('seek').disabled = $('loop').disabled = usingMic;
  $('loop').classList.toggle('on', player?.loop && !usingMic);
  $('cut').classList.toggle('on', silenced);
}
$('audioFile').onchange = () => { const files = [...$('audioFile').files]; $('audioFile').value = ''; if (files.length) addAudio(files); };
$('micButton').onclick = () => (usingMic ? (stopMic(), choose(song)) : listen());
$('track').onchange = () => { const value = $('track').value; choose(value === 'mic' ? 'mic' : Number(value)); };
$('play').onclick = async () => {
  audio(); await ctx.resume();
  if (usingMic) { playing = !playing; if (playing) micNode.connect(cut); else micNode.disconnect(); buttons(); return; }
  if (!player.src) return choose(song);
  if (player.paused) await player.play().catch(() => {}); else player.pause();
};
$('loop').onclick = () => { if (player) { player.loop = !player.loop; buttons(); } };
$('vol').oninput = () => { if (bus) bus.gain.setTargetAtTime(Number($('vol').value) ** 2, ctx.currentTime, .02); };
$('seek').oninput = () => { if (player?.duration) player.currentTime = Number($('seek').value) / 1000 * player.duration; };
function toggleCut() {
  if (!ctx) return;
  silenced = !silenced;
  cut.gain.setTargetAtTime(silenced ? 0 : 1, ctx.currentTime, .004);
  buttons();
}
$('cut').onclick = toggleCut;
const clock = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
setInterval(() => {
  if (!player || usingMic) { $('time').textContent = usingMic ? 'live' : '0:00 / 0:00'; return; }
  const d = player.duration || 0;
  $('time').textContent = `${clock(player.currentTime || 0)} / ${clock(d)}`;
  if (d && document.activeElement !== $('seek')) $('seek').value = String(Math.round(player.currentTime / d * 1000));
}, 250);

// ---- the four channels, as the tracks in Sonograma
const strips = CHANNELS.map((channel, i) => {
  const box = document.createElement('div'); box.className = 'ch'; box.style.setProperty('--c', channel.color);
  const on = document.createElement('button'); on.textContent = channel.name; on.className = 'live';
  on.title = `Switch this channel off and on — it changes the sound and the picture (key ${i + 1} with Alt)`;
  const vol = document.createElement('input'); vol.type = 'range'; vol.min = 0; vol.max = 1.5; vol.step = .01; vol.value = 1;
  vol.title = channel.name + ' volume';
  const meter = document.createElement('i'), fill = document.createElement('b'); meter.append(fill);
  on.onclick = () => { tracks[i].muted = !tracks[i].muted; apply(i); };
  vol.oninput = () => { tracks[i].volume = Number(vol.value); apply(i); };
  box.append(on, vol, meter);
  $('channels').append(box);
  return {on, vol, fill};
});
function apply(i) {
  const t = tracks[i];
  strips[i].on.classList.toggle('live', !t.muted);
  if (ctx) chain[i].gain.gain.setTargetAtTime(t.muted ? 0 : t.volume, ctx.currentTime, .01);
}

// The panels sit just above the sound bar, whatever height it wraps to.
const measure = () => document.documentElement.style.setProperty('--tr', $('transport').offsetHeight + 'px');
new ResizeObserver(measure).observe($('transport')); measure();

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
  const levels = chain.map(c => {
    c.level.getFloatTimeDomainData(c.data); let sum = 0;
    for (const x of c.data) sum += x * x;
    return Math.sqrt(sum / c.data.length);
  });
  D.hear({left: rms[0], right: rms[1], peak, onsets, centroid: total ? weighted / total : 0, flatness,
    tracks: levels, muted: tracks.map(t => t.muted), volume: tracks.map(t => t.volume), live: playing && !silenced});
}
setInterval(hearing, 33);
setInterval(() => {
  const a = v.a || {};
  $('mLevel').style.width = Math.round((a.level || 0) * 100) + '%';
  $('mPan').style.left = `calc(${50 + (a.pan || 0) * 50}% - 2px)`;
  $('mText').textContent = `${a.scene || '—'} · ${D.LOOKS[v.lookNow ?? 0]}${a.silent ? ' · silence' : ''}${a.impact > .5 ? ' · IMPACT' : ''}`;
  (a.tracks || []).forEach((x, i) => { strips[i].fill.style.width = Math.round(Math.min(1, x) * 100) + '%'; });
}, 100);

// ---- controls
$('scene').onchange = () => { v.sceneMode = Number($('scene').value); };
$('look').onchange = () => { v.lookMode = Number($('look').value); };
$('pace').onchange = () => { v.pace = Number($('pace').value); };
for (const input of document.querySelectorAll('#effects input')) input.oninput = () => { for (const t of tracks) t[input.dataset.key] = Number(input.value); };
$('fxButton').onclick = () => { $('effects').hidden = !$('effects').hidden; $('fxButton').classList.toggle('on', !$('effects').hidden); };
$('codeButton').onclick = () => { $('code').hidden = !$('code').hidden; $('codeButton').classList.toggle('on', !$('code').hidden); };
$('full').onclick = () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => {});
addEventListener('keydown', event => {
  if (event.target.closest('input,select,textarea') || event.metaKey || event.ctrlKey) return;
  if (event.code === 'Space') { event.preventDefault(); toggleCut(); return; }
  if (event.code === 'KeyH' && !event.altKey) { document.body.classList.toggle('bare'); return; }
  const digit = /^Digit([0-9])$/.exec(event.code)?.[1]; if (digit === undefined) return;
  const n = Number(digit);
  if (event.altKey) { if (n >= 1 && n <= 4) { tracks[n - 1].muted = !tracks[n - 1].muted; apply(n - 1); } }
  else if (event.shiftKey) { if (n <= 6) { v.lookMode = n - 1; $('look').value = String(v.lookMode); } }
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
  const broken = D.lib.broken || [];
  $('libBrokenHead').hidden = $('libBroken').hidden = !broken.length;
  $('libBroken').replaceChildren(...broken.map(item => { const li = document.createElement('li'); li.textContent = `${item.name} — ${item.why || 'unsupported file'}`; return li; }));
}
D.onThumb = () => { clearTimeout(renderLibrary.t); renderLibrary.t = setTimeout(renderLibrary, 400); };
setInterval(() => { if (!$('library').hidden && D.counts().cutting) renderLibrary(); }, 2000);
$('libraryButton').onclick = () => { $('library').style.top = document.querySelector('header').offsetHeight + 8 + 'px'; $('library').hidden = !$('library').hidden; renderLibrary(); };
$('libClose').onclick = () => { $('library').hidden = true; };
$('libRecut').onclick = async () => { await D.recut(); renderLibrary(); };

// ---- start
listSongs(); buttons();
const enter = () => { $('start').hidden = true; try { audio(); ctx.resume(); } catch {} };
$('startSamples').onclick = async () => { try { enter(); await choose(0); await samples(); } catch (error) { $('start').hidden = false; status('COULD NOT START: ' + error.message); } };
// The file dialog opens through the label; the start screen stays until files arrive, so nothing hides the control mid-click.
$('startOwn').addEventListener('click', () => { try { audio(); ctx.resume(); } catch {} status('CHOOSE PICTURES AND VIDEOS'); });
$('startEmpty').onclick = () => { enter(); status('ADD PICTURES, THEN AUDIO OR PRESS PLAY'); };
status(h ? 'READY' : $('status').textContent);
}
