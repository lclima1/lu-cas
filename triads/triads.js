/* Triad Analysis — browser port of triads_app.py (music21 + Streamlit) by Lucas Correia Lima da Silva.
   Same criteria: onset-defined sonorities, exactly three unique pitch spellings forming a correctly
   notated major / minor / diminished / augmented triad; tied continuations excluded. */
(function (global) {
  "use strict";
  var LETTERS = ["C", "D", "E", "F", "G", "A", "B"], STEP_PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

  function pretty(name) { return name.replace(/##/g, "𝄪").replace(/--/g, "𝄫").replace(/#/g, "♯").replace(/-/g, "♭"); }
  function gcd(a, b) { while (b) { var t = b; b = a % b; a = t; } return a; }
  function lcm(a, b) { return a / gcd(a, b) * b; }
  function pyFloat(x) { return Number.isInteger(x) ? x.toFixed(1) : String(x); }
  function round(x, d) { var m = Math.pow(10, d); return Math.round((x + (x >= 0 ? 1e-12 : -1e-12)) * m) / m; }

  function makePitch(step, alter, octave) {
    alter = Math.round(alter || 0);
    var acc = alter > 0 ? "#".repeat(alter) : "-".repeat(-alter), name = step + acc;
    return { step: step, alter: alter, octave: octave, name: name, nameWithOctave: name + octave,
      pc: ((STEP_PC[step] + alter) % 12 + 12) % 12, ps: (octave + 1) * 12 + STEP_PC[step] + alter };
  }

  /* ---------- MusicXML → elements (notes and chords with absolute onsets) ---------- */
  function kids(el, tag) { var out = []; for (var c = el.firstElementChild; c; c = c.nextElementSibling) if (!tag || c.localName === tag) out.push(c); return out; }
  function kid(el, tag) { for (var c = el.firstElementChild; c; c = c.nextElementSibling) if (c.localName === tag) return c; return null; }
  function num(el, tag, d) { var k = kid(el, tag); return k ? parseFloat(k.textContent) : d; }

  function parseScore(xmlText) {
    var doc = new DOMParser().parseFromString(xmlText, "application/xml");
    if (doc.getElementsByTagName("parsererror").length) throw new Error("The file is not valid MusicXML.");
    var root = doc.documentElement;
    if (root.localName === "score-timewise") throw new Error("Timewise MusicXML is not supported. Please export the score as partwise MusicXML (the usual format).");
    if (root.localName !== "score-partwise") throw new Error("This does not look like a MusicXML score.");
    var L = 1;
    Array.prototype.forEach.call(root.getElementsByTagName("divisions"), function (d) { var v = Math.round(parseFloat(d.textContent)); if (v > 0) L = lcm(L, v); });
    var elements = [], seq = 0;
    kids(root, "part").forEach(function (part, pi) {
      var div = 1, ts = null, mStart = 0;
      kids(part, "measure").forEach(function (m) {
        var mnumRaw = m.getAttribute("number") || "", mm = /^-?\d+/.exec(mnumRaw), mnum = mm ? parseInt(mm[0], 10) : null;
        var pos = 0, maxPos = 0, lastStart = 0, cur = null, f = L / div, hadContent = false;
        kids(m).forEach(function (c) {
          var tag = c.localName;
          if (tag === "attributes") {
            var dv = num(c, "divisions", null); if (dv) { div = dv; f = L / div; }
            var tm = kid(c, "time");
            if (tm && kid(tm, "beats")) ts = { beats: parseInt(kid(tm, "beats").textContent, 10), beatType: parseInt(kid(tm, "beat-type").textContent, 10) };
          } else if (tag === "backup") { pos -= Math.round(num(c, "duration", 0) * f); }
          else if (tag === "forward") { pos += Math.round(num(c, "duration", 0) * f); if (pos > maxPos) maxPos = pos; }
          else if (tag === "note") {
            hadContent = true;
            var isChord = !!kid(c, "chord"), isGrace = !!kid(c, "grace"), dur = isGrace ? 0 : Math.round(num(c, "duration", 0) * f);
            var start = isChord ? lastStart : pos;
            if (!isChord) { lastStart = pos; if (!isGrace) pos += dur; }
            if (pos > maxPos) maxPos = pos;
            if (start + dur > maxPos) maxPos = start + dur;
            var p = kid(c, "pitch");
            if (!p) { if (!isChord) cur = null; return; }
            var tieStop = kids(c, "tie").some(function (t) { return t.getAttribute("type") === "stop"; });
            if (!kids(c, "tie").length) { var nt = kid(c, "notations"); if (nt) tieStop = kids(nt, "tied").some(function (t) { return t.getAttribute("type") === "stop" || t.getAttribute("type") === "continue"; }); }
            var pitch = makePitch(kid(p, "step").textContent.trim(), num(p, "alter", 0), parseInt(kid(p, "octave").textContent, 10));
            if (isChord && cur && cur.part === pi && cur.local === start) { cur.pitches.push(pitch); cur.tieStop = cur.tieStop || tieStop; return; }
            cur = { part: pi, seq: seq++, abs: mStart + start, local: start, measure: mnum, ts: ts, grace: isGrace, pitches: [pitch], tieStop: tieStop };
            elements.push(cur);
          }
        });
        var len = maxPos;
        if (!hadContent && len === 0 && ts) len = Math.round(ts.beats * 4 / ts.beatType * L);
        mStart += len;
      });
    });
    return { elements: elements, L: L };
  }

  /* ---------- the analysis (mirrors analyze_explicit_onsets) ---------- */
  function beatLength(ts) {
    if (!ts) return 1;
    var q = 4 / ts.beatType;
    return (ts.beats % 3 === 0 && ts.beats > 3) ? 3 * q : q;
  }
  function humanPosition(offset, ts) {
    offset = round(offset, 3);
    var bl = beatLength(ts), beat = Math.floor(offset / bl) + 1, rem = round(offset - (beat - 1) * bl, 3);
    if (rem === 0) return "beat " + beat;
    var names = { 0.25: "sixteenth", 0.5: "eighth", 0.75: "dotted eighth", 1: "quarter", 1.5: "dotted quarter" };
    if (names[rem]) return "beat " + beat + " + " + names[rem];
    return "beat " + beat + " + " + pyFloat(rem) + " quarter notes";
  }
  function lettersMatch(pitches, root) {
    var ri = LETTERS.indexOf(root.step), want = [LETTERS[ri], LETTERS[(ri + 2) % 7], LETTERS[(ri + 4) % 7]].sort().join();
    var have = Array.from(new Set(pitches.map(function (p) { return p.step; }))).sort().join();
    return want === have;
  }
  function classify(pitches) {
    var uniq = new Map(); pitches.forEach(function (p) { uniq.set(p.name, p); });
    if (uniq.size !== 3) return null;
    var u = Array.from(uniq.values());
    for (var i = 0; i < u.length; i++) {
      var r = u[i]; if (!lettersMatch(u, r)) continue;
      var iv = u.map(function (p) { return ((p.pc - r.pc) % 12 + 12) % 12; }).sort(function (a, b) { return a - b; }).join();
      if (iv === "0,4,7") return { quality: "major", root: r };
      if (iv === "0,3,7") return { quality: "minor", root: r };
      if (iv === "0,3,6") return { quality: "diminished", root: r };
      if (iv === "0,4,8") return { quality: "augmented", root: r };
    }
    return null;
  }
  function inversion(root, bass) {
    var ri = LETTERS.indexOf(root.step);
    if (bass.step === root.step) return 0;
    if (bass.step === LETTERS[(ri + 2) % 7]) return 1;
    if (bass.step === LETTERS[(ri + 4) % 7]) return 2;
    return -1;
  }
  function pyCmp(a, b) { return a < b ? -1 : a > b ? 1 : 0; }

  function analyze(xmlText) {
    var sc = parseScore(xmlText), L = sc.L;
    var live = sc.elements.filter(function (e) { return !e.tieStop; });
    // music21 order at one offset: grace notes first, then document order
    live.sort(function (a, b) { return a.abs - b.abs || (a.grace === b.grace ? 0 : a.grace ? -1 : 1) || a.seq - b.seq; });
    var byOnset = new Map();
    live.forEach(function (e) { if (!byOnset.has(e.abs)) byOnset.set(e.abs, []); byOnset.get(e.abs).push(e); });
    var noteheads = 0;
    byOnset.forEach(function (els) { var s = new Set(); els.forEach(function (e) { e.pitches.forEach(function (p) { s.add(p.nameWithOctave); }); }); noteheads += s.size; });
    var hits = [], rootpos = 0, events = 0;
    Array.from(byOnset.keys()).sort(function (a, b) { return a - b; }).forEach(function (t) {
      var started = byOnset.get(t), pitches = [];
      started.forEach(function (e) { pitches.push.apply(pitches, e.pitches); });
      if (!pitches.length) return;
      events++;
      var c = classify(pitches); if (!c) return;
      var ref = started[0], bass = pitches.reduce(function (lo, p) { return p.ps < lo.ps ? p : lo; }, pitches[0]);
      var inv = inversion(c.root, bass);
      var sorted = pitches.map(function (p, i) { return [p, i]; }).sort(function (a, b) { return a[0].ps - b[0].ps || a[1] - b[1]; }).map(function (x) { return x[0]; });
      hits.push({
        measure: ref.measure, position: ref.measure == null ? "?" : humanPosition(ref.local / L, ref.ts),
        quality: c.quality, inversion: inv, root: pretty(c.root.name), bass: pretty(bass.name),
        pitches: sorted.map(function (p) { return pretty(p.nameWithOctave); }).join(" "),
        spellings: pitches.map(function (p) { return pretty(p.name); }).sort(pyCmp)
      });
      if (inv === 0) rootpos++;
    });
    var n = hits.length;
    return {
      hits: hits,
      summary: [
        ["Total triads", n],
        ["Triad-event share (%)", events ? round(n / events * 100, 2) : 0],
        ["Triads (% of noteheads)", noteheads ? round(n / noteheads * 100, 2) : 0],
        ["Root-position triads (% of noteheads)", noteheads ? round(rootpos / noteheads * 100, 2) : 0],
        ["Onset events", events],
        ["Adjusted notehead count", noteheads]
      ]
    };
  }

  /* ---------- CSV in the same layout as the published datasets ---------- */
  function csvCell(v) { v = String(v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }
  function tupleRepr(a) { return "(" + a.map(function (s) { return "'" + s + "'"; }).join(", ") + (a.length === 1 ? ",)" : ")"); }
  function toCSV(res) {
    var out = ["Summary", "metric,value"];
    res.summary.forEach(function (r) { out.push(csvCell(r[0]) + "," + pyFloat(r[1])); });
    out.push("", "Detected Triads");
    if (res.hits.length) {
      out.push("measure,position,quality,inversion,root,bass,pitches,spellings");
      var floatMeasures = res.hits.some(function (h) { return h.measure == null; });
      res.hits.forEach(function (h) {
        var m = h.measure == null ? "" : floatMeasures ? pyFloat(h.measure) : h.measure;
        out.push([m, h.position, h.quality, h.inversion, h.root, h.bass, h.pitches, tupleRepr(h.spellings)].map(csvCell).join(","));
      });
    } else out.push("");
    return out.join("\n") + "\n";
  }

  /* ---------- reading .mxl (zip) without libraries ---------- */
  async function inflate(bytes, method) {
    if (method === 0) return bytes;
    if (method !== 8) throw new Error("Unsupported compression in .mxl file.");
    if (typeof DecompressionStream === "undefined") throw new Error("This browser cannot open .mxl files. Please export uncompressed MusicXML (.musicxml) or use a current browser.");
    var ds = new DecompressionStream("deflate-raw"), stream = new Blob([bytes]).stream().pipeThrough(ds);
    return new Uint8Array(await new Response(stream).arrayBuffer());
  }
  async function unzip(buf) {
    var b = new Uint8Array(buf), v = new DataView(buf), e = -1;
    for (var i = b.length - 22; i >= Math.max(0, b.length - 65557); i--) if (v.getUint32(i, true) === 0x06054b50) { e = i; break; }
    if (e < 0) throw new Error("The .mxl file seems damaged.");
    var count = v.getUint16(e + 10, true), off = v.getUint32(e + 16, true), files = {}, dec = new TextDecoder();
    for (var k = 0; k < count; k++) {
      if (v.getUint32(off, true) !== 0x02014b50) break;
      var method = v.getUint16(off + 10, true), csize = v.getUint32(off + 20, true), nlen = v.getUint16(off + 28, true), xlen = v.getUint16(off + 30, true), clen = v.getUint16(off + 32, true), loff = v.getUint32(off + 42, true);
      var name = dec.decode(b.subarray(off + 46, off + 46 + nlen));
      files[name] = { method: method, csize: csize, loff: loff };
      off += 46 + nlen + xlen + clen;
    }
    return {
      names: Object.keys(files),
      read: async function (name) {
        var f = files[name], lo = f.loff, n = v.getUint16(lo + 26, true), x = v.getUint16(lo + 28, true), s = lo + 30 + n + x;
        return inflate(b.slice(s, s + f.csize), f.method);
      }
    };
  }
  function decodeText(bytes) {
    if (bytes[0] === 0xff && bytes[1] === 0xfe) return new TextDecoder("utf-16le").decode(bytes);
    if (bytes[0] === 0xfe && bytes[1] === 0xff) return new TextDecoder("utf-16be").decode(bytes);
    return new TextDecoder("utf-8").decode(bytes);
  }
  async function readFile(file) {
    var buf = await file.arrayBuffer(), b = new Uint8Array(buf);
    if (b[0] === 0x50 && b[1] === 0x4b) {
      var z = await unzip(buf), path = null;
      if (z.names.indexOf("META-INF/container.xml") >= 0) {
        var cx = decodeText(await z.read("META-INF/container.xml")), m = /full-path="([^"]+)"/.exec(cx); if (m) path = m[1];
      }
      if (!path || z.names.indexOf(path) < 0) path = z.names.filter(function (n) { return !/^META-INF\//.test(n) && /\.(xml|musicxml)$/i.test(n); })[0];
      if (!path) throw new Error("No score found inside the .mxl file.");
      return decodeText(await z.read(path));
    }
    return decodeText(b);
  }

  global.Triads = { analyze: analyze, toCSV: toCSV, readFile: readFile, humanPosition: humanPosition };
})(window);
