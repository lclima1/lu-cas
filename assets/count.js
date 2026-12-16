/* lu-cas.org · visit counter (no cookies, nothing personal): one visit per page per browser session,
   counted as a total and per month with the Abacus counting service, plus GoatCounter for sources and countries.
   Open any page once with ?eu (e.g. lu-cas.org/?eu) to stop counting this browser; ?eu=0 counts it again. */
(function () {
  if(location.protocol==="http:"&&/(^|\.)lu-cas\.org$/.test(location.hostname))location.replace("https:"+location.href.slice(5));
  if (!/(^|\.)lu-cas\.org$/.test(location.hostname)) return;
  var q = new URLSearchParams(location.search);
  try {
    if (q.has("eu")) {
      if (q.get("eu") === "0") { localStorage.removeItem("lu-skip"); localStorage.removeItem("skipgc"); }
      else { localStorage.setItem("lu-skip", "1"); localStorage.setItem("skipgc", "t"); }
    }
    if (localStorage.getItem("lu-skip")) return;
  } catch (e) { }

  /* GoatCounter (lclima.goatcounter.com): visits, sources, countries; ?ref=… on a link names its source */
  try { var g = document.createElement("script"); g.async = true; g.src = "https://gc.zgo.at/count.js"; g.setAttribute("data-goatcounter", "https://lclima.goatcounter.com/count"); document.head.appendChild(g); } catch (e) { }

  /* events: PDF downloads, e-mail clicks, video plays, links to other sites */
  function ev(path, title) {
    try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: path, title: title || path, event: true }); } catch (e) { }
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a, .yt");
    if (!a) return;
    if (a.classList && a.classList.contains("yt")) { ev("video-" + (a.getAttribute("data-yt") || "play"), "Video play"); return; }
    var h = a.getAttribute("href") || "";
    if (/^mailto:/i.test(h)) ev("email-click", "E-mail click");
    else if (/\.pdf($|[?#])/i.test(h)) ev("pdf-" + h.split("/").pop().replace(/[?#].*$/, ""), "PDF download");
    else if (/^https?:\/\//i.test(h) && a.hostname !== location.hostname) ev("out-" + a.hostname, "Outbound link");
  }, true);

  var NS = "lu-cas-org", API = "https://abacus.jasoncameron.dev/hit/" + NS + "/";
  var key = location.pathname.replace(/index\.html$/, "").replace(/^\/|\/$/g, "").replace(/[^a-z0-9]+/gi, "-").toLowerCase() || "home";
  try { if (sessionStorage.getItem("seen:" + key)) return; sessionStorage.setItem("seen:" + key, "1"); } catch (e) { }
  var d = new Date(), month = d.getUTCFullYear() + "-" + ("0" + (d.getUTCMonth() + 1)).slice(-2);
  [key, key + "_" + month, "all", "all_" + month].forEach(function (k) {
    try { fetch(API + k, { mode: "cors", keepalive: true }).catch(function () { }); } catch (e) { }
  });
})();
