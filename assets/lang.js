/* lu-cas.org · shared language layer: English (default), Deutsch (Swiss spelling), Italiano, Português (Brasil).
   LX.lang          current language
   LX.set(l)        change language (remembered in this browser)
   LX.on(fn)        run fn(lang) now and on every change
   LX.pick(obj)     obj[lang] or obj.en
   LX.page(dict)    dict = {key:{en,de,it,pt}}: fills every [data-t="key"] (innerHTML) and [data-t-attr="attr:key"] elements
   LX.switcher(el)  puts the EN · DE · IT · PT switcher into el */
(function (G) {
  "use strict";
  var KEY = "lucas.lang", LANGS = ["en", "de", "it", "pt"], NAMES = { en: "English", de: "Deutsch", it: "Italiano", pt: "Português" }, HTMLLANG = { en: "en", de: "de-CH", it: "it", pt: "pt-BR" };
  var cur = "en", cbs = [];
  try { var q = /[?&]lang=(en|de|it|pt)\b/.exec(location.search); var s = q ? q[1] : localStorage.getItem(KEY); if (LANGS.indexOf(s) >= 0) cur = s; } catch (e) { }
  function mark() { document.documentElement.lang = HTMLLANG[cur]; Array.prototype.forEach.call(document.querySelectorAll(".lxsw button"), function (b) { var on = b.getAttribute("data-l") === cur; b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on)); }); }
  var LX = G.LX = {
    langs: LANGS, names: NAMES,
    get lang() { return cur; },
    set: function (l) { if (LANGS.indexOf(l) < 0 || l === cur) return; cur = l; try { localStorage.setItem(KEY, l); } catch (e) { } mark(); cbs.slice().forEach(function (f) { f(cur); }); },
    on: function (f) { cbs.push(f); f(cur); },
    pick: function (o) { return o[cur] != null ? o[cur] : o.en; },
    page: function (dict) {
      LX.on(function () {
        Array.prototype.forEach.call(document.querySelectorAll("[data-t]"), function (el) { var d = dict[el.getAttribute("data-t")]; if (d) el.innerHTML = LX.pick(d); });
        Array.prototype.forEach.call(document.querySelectorAll("[data-t-attr]"), function (el) { el.getAttribute("data-t-attr").split(";").forEach(function (p) { var a = p.split(":"), d = dict[a[1]]; if (d) el.setAttribute(a[0], LX.pick(d)); }); });
      });
    },
    switcher: function (el) {
      if (!document.getElementById("lxcss")) { var st = document.createElement("style"); st.id = "lxcss"; st.textContent = ".lxsw{display:inline-flex;gap:2px;align-items:center;font-family:var(--mono,'Chivo Mono',ui-monospace,monospace);font-size:11px;letter-spacing:.14em}.lxsw button{font:inherit;letter-spacing:inherit;color:inherit;opacity:.5;background:none;border:0;padding:4px 5px;cursor:pointer;text-transform:uppercase;transition:opacity .2s}.lxsw button:hover{opacity:.9}.lxsw button.on{opacity:1;text-decoration:underline;text-underline-offset:4px}"; document.head.appendChild(st); }
      var w = document.createElement("span"); w.className = "lxsw"; w.setAttribute("role", "group"); w.setAttribute("aria-label", "Language");
      LANGS.forEach(function (l) { var b = document.createElement("button"); b.type = "button"; b.setAttribute("data-l", l); b.textContent = l; b.title = NAMES[l]; b.setAttribute("lang", l); b.onclick = function () { LX.set(l); }; w.appendChild(b); });
      el.appendChild(w); mark(); return w;
    }
  };
  mark();
})(window);
