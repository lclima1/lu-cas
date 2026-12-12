/* lu-cas.org · visit counter (no cookies, nothing personal): one visit per page per browser session,
   counted as a total and per month with the Abacus counting service. Totals: lu-cas.org/stats/ */
(function () {
  if (!/(^|\.)lu-cas\.org$/.test(location.hostname)) return;
  var NS = "lu-cas-org", API = "https://abacus.jasoncameron.dev/hit/" + NS + "/";
  var key = location.pathname.replace(/index\.html$/, "").replace(/^\/|\/$/g, "").replace(/[^a-z0-9]+/gi, "-").toLowerCase() || "home";
  try { if (sessionStorage.getItem("seen:" + key)) return; sessionStorage.setItem("seen:" + key, "1"); } catch (e) { }
  var d = new Date(), month = d.getUTCFullYear() + "-" + ("0" + (d.getUTCMonth() + 1)).slice(-2);
  [key, key + "_" + month, "all", "all_" + month].forEach(function (k) {
    try { fetch(API + k, { mode: "cors", keepalive: true }).catch(function () { }); } catch (e) { }
  });
})();
