/* lu-cas.org · contact window. Any element with [data-contact] (optionally data-topic="lessons|performance|research|schools|sonograma|other")
   or any link to mailto:info@lu-cas.org opens it. The site has no server: the message is prepared here and sent from the visitor's own e-mail
   (e-mail app or Gmail) to info@lu-cas.org. Needs assets/lang.js. */
(function (G) {
  "use strict";
  var TO = "info@lu-cas.org";
  var ENDPOINT = "https://hello-world-throbbing-bush-0f29.correialimalucas.workers.dev"; /* contact Worker URL; empty = only the mail-app/Gmail/copy options */
  var C = {
    en: {
      send: "Send message", sending: "Sending …", sent: "Message sent. Thank you, I will reply soon.", fail: "Could not send. Please use one of the options below.",
      title: "Write to me", sub: "Choose what it is about, adjust the message and send it.",
      name: "Your name", email: "Your e-mail", phone: "Phone (optional)", topic: "What is it about?", msg: "Message",
      app: "Open in my e-mail app", gmail: "Open in Gmail", copy: "Copy message", copied: "Copied", close: "Close",
      note: "The message goes straight to " + TO + ". Prefer your own mail app? Use one of the other buttons.",
      need: "Please add your name and your e-mail.", needmsg: "Please write a short message.", reg: "Kind regards", tel: "Phone", mail: "E-mail",
      topics: { lessons: "Lessons", performance: "Concert or performance", research: "Research, texts, collaboration", schools: "pitá: Capiva and Tactus for schools and teachers", sonograma: "Sonograma and live coding", other: "Something else" },
      subj: { lessons: "Lessons", performance: "Concert or performance", research: "Research and collaboration", schools: "pitá · Capiva and Tactus", sonograma: "Sonograma", other: "Message from lu-cas.org" },
      body: {
        lessons: "Hello Lucas,\n\nI would like to ask about lessons.\n\nInstrument (guitar, electric guitar or ukulele): \nWho the lessons are for (age and level): \nIn Steinhausen or online: \n\nCould you tell me about available times and prices?",
        performance: "Hello Lucas,\n\nI would like to ask about a concert or performance.\n\nEvent or venue: \nDate and place: \nFormat (solo, duo, electroacoustic, live coding): \n\nI look forward to hearing from you.",
        research: "Hello Lucas,\n\nI am writing about your research and texts.\n\nWhat I would like to ask or propose (a text or draft, a talk, a collaboration): \n\nThank you.",
        schools: "Hello Lucas,\n\nI am interested in pitá, Capiva and Tactus for my school or my students.\n\nSchool or institution: \nInstrument and age of the students: \nWhat I would like to know (access, trial, price, training): \n\nThank you.",
        sonograma: "Hello Lucas,\n\nI have a question about Sonograma and live coding.\n\nMy question or project: \nMy system (macOS version, interface): \n\nThank you.",
        other: "Hello Lucas,\n\n"
      }
    },
    de: {
      send: "Nachricht senden", sending: "Wird gesendet …", sent: "Nachricht gesendet. Danke, ich antworte bald.", fail: "Senden nicht möglich. Bitte eine der Optionen unten nutzen.",
      title: "Schreiben Sie mir", sub: "Wählen Sie das Thema, passen Sie die Nachricht an und senden Sie sie aus Ihrem eigenen E-Mail-Programm.",
      name: "Ihr Name", email: "Ihre E-Mail", phone: "Telefon (optional)", topic: "Worum geht es?", msg: "Nachricht",
      app: "Im E-Mail-Programm öffnen", gmail: "In Gmail öffnen", copy: "Nachricht kopieren", copied: "Kopiert", close: "Schliessen",
      note: "Die Nachricht geht direkt an " + TO + ". Lieber das eigene Mailprogramm? Nutze einen der anderen Knöpfe.",
      need: "Bitte geben Sie Ihren Namen und Ihre E-Mail an.", needmsg: "Bitte schreiben Sie eine kurze Nachricht.", reg: "Freundliche Grüsse", tel: "Telefon", mail: "E-Mail",
      topics: { lessons: "Unterricht", performance: "Konzert oder Auftritt", research: "Forschung, Texte, Zusammenarbeit", schools: "pitá: Capiva und Tactus für Schulen und Lehrpersonen", sonograma: "Sonograma und Live Coding", other: "Etwas anderes" },
      subj: { lessons: "Unterricht", performance: "Konzert oder Auftritt", research: "Forschung und Zusammenarbeit", schools: "pitá · Capiva und Tactus", sonograma: "Sonograma", other: "Nachricht von lu-cas.org" },
      body: {
        lessons: "Hallo Lucas\n\nIch möchte mich nach Unterricht erkundigen.\n\nInstrument (Gitarre, E-Gitarre oder Ukulele): \nFür wen der Unterricht ist (Alter und Niveau): \nIn Steinhausen oder online: \n\nKönnen Sie mir freie Zeiten und die Preise nennen?",
        performance: "Hallo Lucas\n\nIch möchte mich nach einem Konzert oder Auftritt erkundigen.\n\nVeranstaltung oder Lokal: \nDatum und Ort: \nFormat (Solo, Duo, elektroakustisch, Live Coding): \n\nIch freue mich auf Ihre Antwort.",
        research: "Hallo Lucas\n\nIch schreibe Ihnen wegen Ihrer Forschung und Ihrer Texte.\n\nWas ich fragen oder vorschlagen möchte (ein Text oder Entwurf, ein Vortrag, eine Zusammenarbeit): \n\nVielen Dank.",
        schools: "Hallo Lucas\n\nIch interessiere mich für pitá, Capiva und Tactus für meine Schule oder meine Schülerinnen und Schüler.\n\nSchule oder Institution: \nInstrument und Alter der Lernenden: \nWas ich wissen möchte (Zugang, Testen, Preis, Weiterbildung): \n\nVielen Dank.",
        sonograma: "Hallo Lucas\n\nIch habe eine Frage zu Sonograma und Live Coding.\n\nMeine Frage oder mein Projekt: \nMein System (macOS-Version, Audio-Interface): \n\nVielen Dank.",
        other: "Hallo Lucas\n\n"
      }
    },
    it: {
      send: "Invia il messaggio", sending: "Invio in corso …", sent: "Messaggio inviato. Grazie, ti rispondo presto.", fail: "Invio non riuscito. Usa una delle opzioni qui sotto.",
      title: "Scrivimi", sub: "Scegli l’argomento, adatta il messaggio e invialo dal tuo indirizzo e-mail.",
      name: "Il tuo nome", email: "La tua e-mail", phone: "Telefono (facoltativo)", topic: "Di cosa si tratta?", msg: "Messaggio",
      app: "Apri nel mio programma di posta", gmail: "Apri in Gmail", copy: "Copia il messaggio", copied: "Copiato", close: "Chiudi",
      note: "Il messaggio arriva direttamente a " + TO + ". Preferisci il tuo programma di posta? Usa uno degli altri pulsanti.",
      need: "Inserisci il tuo nome e la tua e-mail.", needmsg: "Scrivi un breve messaggio.", reg: "Cordiali saluti", tel: "Telefono", mail: "E-mail",
      topics: { lessons: "Lezioni", performance: "Concerto o esibizione", research: "Ricerca, testi, collaborazione", schools: "pitá: Capiva e Tactus per scuole e insegnanti", sonograma: "Sonograma e live coding", other: "Altro" },
      subj: { lessons: "Lezioni", performance: "Concerto o esibizione", research: "Ricerca e collaborazione", schools: "pitá · Capiva e Tactus", sonograma: "Sonograma", other: "Messaggio da lu-cas.org" },
      body: {
        lessons: "Buongiorno Lucas,\n\nvorrei informazioni sulle lezioni.\n\nStrumento (chitarra, chitarra elettrica o ukulele): \nPer chi sono le lezioni (età e livello): \nA Steinhausen o online: \n\nPuoi dirmi quali orari sono disponibili e i prezzi?",
        performance: "Buongiorno Lucas,\n\nvorrei informazioni su un concerto o un’esibizione.\n\nEvento o locale: \nData e luogo: \nFormato (solo, duo, elettroacustico, live coding): \n\nResto in attesa di una tua risposta.",
        research: "Buongiorno Lucas,\n\nti scrivo a proposito della tua ricerca e dei tuoi testi.\n\nCosa vorrei chiedere o proporre (un testo o una bozza, un intervento, una collaborazione): \n\nGrazie.",
        schools: "Buongiorno Lucas,\n\nsono interessato/a a pitá, Capiva e Tactus per la mia scuola o i miei studenti.\n\nScuola o istituzione: \nStrumento ed età degli studenti: \nCosa vorrei sapere (accesso, prova, prezzo, formazione): \n\nGrazie.",
        sonograma: "Buongiorno Lucas,\n\nho una domanda su Sonograma e il live coding.\n\nLa mia domanda o il mio progetto: \nIl mio sistema (versione di macOS, interfaccia audio): \n\nGrazie.",
        other: "Buongiorno Lucas,\n\n"
      }
    },
    pt: {
      send: "Enviar mensagem", sending: "Enviando …", sent: "Mensagem enviada. Obrigado, respondo em breve.", fail: "Não foi possível enviar. Use uma das opções abaixo.",
      title: "Escreva para mim", sub: "Escolha o assunto, ajuste a mensagem e envie pelo seu próprio e-mail.",
      name: "Seu nome", email: "Seu e-mail", phone: "Telefone (opcional)", topic: "Sobre o que é?", msg: "Mensagem",
      app: "Abrir no meu app de e-mail", gmail: "Abrir no Gmail", copy: "Copiar mensagem", copied: "Copiado", close: "Fechar",
      note: "A mensagem vai direto para " + TO + ". Prefere seu app de e-mail? Use um dos outros botões.",
      need: "Informe seu nome e seu e-mail.", needmsg: "Escreva uma mensagem curta.", reg: "Um abraço", tel: "Telefone", mail: "E-mail",
      topics: { lessons: "Aulas", performance: "Concerto ou apresentação", research: "Pesquisa, textos, colaboração", schools: "pitá: Capiva e Tactus para escolas e professores", sonograma: "Sonograma e live coding", other: "Outro assunto" },
      subj: { lessons: "Aulas", performance: "Concerto ou apresentação", research: "Pesquisa e colaboração", schools: "pitá · Capiva e Tactus", sonograma: "Sonograma", other: "Mensagem de lu-cas.org" },
      body: {
        lessons: "Olá, Lucas,\n\nqueria informações sobre aulas.\n\nInstrumento (violão, guitarra elétrica ou ukulele): \nPara quem são as aulas (idade e nível): \nEm Steinhausen ou online: \n\nPode me dizer os horários disponíveis e os valores?",
        performance: "Olá, Lucas,\n\nqueria informações sobre um concerto ou uma apresentação.\n\nEvento ou local: \nData e cidade: \nFormato (solo, duo, eletroacústico, live coding): \n\nFico no aguardo da sua resposta.",
        research: "Olá, Lucas,\n\nescrevo sobre a sua pesquisa e os seus textos.\n\nO que eu gostaria de perguntar ou propor (um texto ou rascunho, uma palestra, uma colaboração): \n\nObrigado(a).",
        schools: "Olá, Lucas,\n\ntenho interesse na pitá, no Capiva e no Tactus para a minha escola ou os meus alunos.\n\nEscola ou instituição: \nInstrumento e idade dos alunos: \nO que eu gostaria de saber (acesso, teste, preço, formação): \n\nObrigado(a).",
        sonograma: "Olá, Lucas,\n\ntenho uma pergunta sobre o Sonograma e o live coding.\n\nMinha pergunta ou meu projeto: \nMeu sistema (versão do macOS, interface de áudio): \n\nObrigado(a).",
        other: "Olá, Lucas,\n\n"
      }
    }
  };
  var ORDER = ["lessons", "performance", "research", "schools", "sonograma", "other"];
  var CSS = ".cw{position:fixed;inset:0;z-index:2147483000;display:none;align-items:center;justify-content:center;padding:18px;background:rgba(0,0,0,.72);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);font-family:'Archivo',ui-sans-serif,system-ui,-apple-system,sans-serif;color:#f2f2f2}" +
    ".cw.on{display:flex}.cw *{box-sizing:border-box}.cw .box{position:relative;width:min(640px,100%);max-height:calc(100vh - 36px);overflow:auto;background:#0b0b0b;border:1px solid rgba(242,242,242,.2);border-radius:18px;padding:26px 26px 22px;box-shadow:0 30px 80px -30px #000}" +
    ".cw h2{font-weight:450;font-size:26px;margin:0 36px 6px 0;letter-spacing:-.01em;line-height:1.1}.cw .sub{margin:0 0 18px;color:rgba(242,242,242,.62);font-size:14px;line-height:1.5;font-weight:300}" +
    ".cw .x{position:absolute;right:14px;top:14px;width:36px;height:36px;border-radius:50%;border:1px solid rgba(242,242,242,.2);background:none;color:#f2f2f2;font-size:18px;cursor:pointer}.cw .x:hover{border-color:#f2f2f2}" +
    ".cw .row{display:grid;grid-template-columns:1fr 1fr;gap:12px}.cw label{display:block;margin:0 0 12px;font-family:'Chivo Mono',ui-monospace,monospace;font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:rgba(242,242,242,.55)}" +
    ".cw input,.cw textarea{display:block;width:100%;margin-top:6px;background:#141414;border:1px solid rgba(242,242,242,.2);border-radius:10px;color:#f2f2f2;font:400 15px/1.45 'Archivo',ui-sans-serif,system-ui,sans-serif;letter-spacing:0;text-transform:none;padding:10px 12px;outline:none}" +
    ".cw input:focus,.cw textarea:focus{border-color:rgba(242,242,242,.7)}.cw textarea{min-height:200px;resize:vertical}.cw .lab{font-family:'Chivo Mono',ui-monospace,monospace;font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:rgba(242,242,242,.55);margin:2px 0 8px}" +
    ".cw .chips{display:flex;flex-wrap:wrap;gap:7px;margin:0 0 14px}.cw .chips button{font:400 13px 'Archivo',ui-sans-serif,system-ui,sans-serif;color:rgba(242,242,242,.82);background:none;border:1px solid rgba(242,242,242,.22);border-radius:999px;padding:7px 12px;cursor:pointer;transition:border-color .2s,background .2s,color .2s}" +
    ".cw .chips button:hover{border-color:#f2f2f2}.cw .chips button.on{background:#f2f2f2;color:#0b0b0b;border-color:#f2f2f2}" +
    ".cw .acts{display:flex;flex-wrap:wrap;gap:10px;margin-top:4px}.cw .acts button{font:500 14px 'Archivo',ui-sans-serif,system-ui,sans-serif;border-radius:999px;padding:11px 18px;cursor:pointer;border:1px solid rgba(242,242,242,.3);background:none;color:#f2f2f2}" +
    ".cw .acts .p{background:#f2f2f2;color:#0b0b0b;border-color:#f2f2f2}.cw .acts button:hover{border-color:#f2f2f2}.cw .err{min-height:18px;margin:8px 0 0;color:#ff9b7a;font-size:13px}.cw .note{margin:10px 0 0;color:rgba(242,242,242,.5);font-size:12.5px;line-height:1.5;font-weight:300}" +
    "@media (max-width:560px){.cw{padding:0;align-items:flex-end}.cw .box{border-radius:18px 18px 0 0;max-height:94vh;padding:22px 18px 18px}.cw .row{grid-template-columns:1fr}.cw textarea{min-height:170px}}";
  var el, S = { topic: "lessons", edited: false }, last = "";
  function t() { return C[G.LX ? G.LX.lang : "en"] || C.en; }
  function build() {
    if (el) return;
    var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
    el = document.createElement("div"); el.className = "cw"; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-labelledby", "cw-t");
    el.innerHTML = '<div class="box"><button class="x" type="button" data-k="x" aria-label="Close">×</button><h2 id="cw-t"></h2><p class="sub"></p>' +
      '<div class="row"><label><span data-k="ln"></span><input id="cw-n" autocomplete="name"></label><label><span data-k="le"></span><input id="cw-e" type="email" autocomplete="email" inputmode="email"></label></div>' +
      '<label><span data-k="lp"></span><input id="cw-p" type="tel" autocomplete="tel" inputmode="tel"></label>' +
      '<div class="lab" data-k="lt"></div><div class="chips" id="cw-c"></div>' +
      '<label><span data-k="lm"></span><textarea id="cw-m"></textarea></label>' +
      '<div class="acts"><button type="button" class="p" data-k="send"></button><button type="button" data-k="app"></button><button type="button" data-k="gmail"></button><button type="button" data-k="copy"></button></div>' +
      '<p class="err" id="cw-r" role="alert"></p><p class="note" data-k="note"></p></div>';
    document.body.appendChild(el);
    el.addEventListener("mousedown", function (e) { if (e.target === el) close(); });
    el.querySelector('[data-k="x"]').onclick = close;
    el.querySelector('[data-k="send"]').onclick = post;
    el.querySelector('[data-k="app"]').onclick = function () { send("app"); };
    el.querySelector('[data-k="gmail"]').onclick = function () { send("gmail"); };
    el.querySelector('[data-k="copy"]').onclick = copy;
    el.querySelector("#cw-m").addEventListener("input", function () { S.edited = true; });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && el.classList.contains("on")) close(); });
    if (G.LX) G.LX.on(function () { if (el) paint(); });
  }
  function paint() {
    var c = t(), q = function (k) { return el.querySelector('[data-k="' + k + '"]'); };
    el.querySelector("#cw-t").textContent = c.title; el.querySelector(".sub").textContent = c.sub;
    q("ln").textContent = c.name; q("le").textContent = c.email; q("lp").textContent = c.phone; q("lt").textContent = c.topic; q("lm").textContent = c.msg;
    q("send").textContent = c.send; q("send").style.display = ENDPOINT ? "" : "none"; q("app").textContent = c.app; q("gmail").textContent = c.gmail; q("copy").textContent = c.copy; q("note").textContent = c.note; q("x").setAttribute("aria-label", c.close);
    var h = ""; ORDER.forEach(function (k) { h += '<button type="button" data-tp="' + k + '"' + (k === S.topic ? ' class="on"' : "") + ">" + c.topics[k] + "</button>"; });
    var box = el.querySelector("#cw-c"); box.innerHTML = h;
    Array.prototype.forEach.call(box.querySelectorAll("button"), function (b) { b.onclick = function () { pick(b.getAttribute("data-tp"), true); }; });
    var m = el.querySelector("#cw-m");
    if (!S.edited || m.value === last) { last = c.body[S.topic]; m.value = last; S.edited = false; }
  }
  function pick(k, force) {
    S.topic = k; var c = t(), m = el.querySelector("#cw-m");
    Array.prototype.forEach.call(el.querySelectorAll("#cw-c button"), function (b) { b.classList.toggle("on", b.getAttribute("data-tp") === k); });
    if (force || !S.edited || m.value === last) { last = c.body[k]; m.value = last; S.edited = false; }
  }
  function compose() {
    var c = t(), n = el.querySelector("#cw-n").value.trim(), e = el.querySelector("#cw-e").value.trim(), p = el.querySelector("#cw-p").value.trim(), m = el.querySelector("#cw-m").value.replace(/\s+$/, ""), err = el.querySelector("#cw-r");
    if (!n || !/^\S+@\S+\.\S+$/.test(e)) { err.textContent = c.need; (n ? el.querySelector("#cw-e") : el.querySelector("#cw-n")).focus(); return null; }
    if (m.replace(/\s/g, "").length < 12) { err.textContent = c.needmsg; return null; }
    err.textContent = "";
    var sig = "\n\n" + c.reg + ",\n" + n + "\n" + c.mail + ": " + e + (p ? "\n" + c.tel + ": " + p : "");
    return { subject: c.subj[S.topic] + " · " + n, body: m + sig };
  }
  function post() {
    var d = compose(); if (!d) return; var c = t(), b = el.querySelector('[data-k="send"]'), r = el.querySelector("#cw-r");
    b.disabled = true; b.textContent = c.sending; r.textContent = "";
    fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: el.querySelector("#cw-n").value.trim(), email: el.querySelector("#cw-e").value.trim(), phone: el.querySelector("#cw-p").value.trim(), subject: d.subject, body: d.body, website: "" }) })
      .then(function (x) { return x.json(); }).then(function (j) {
        if (j && j.ok) { r.style.color = "#6fbf73"; r.textContent = c.sent; b.textContent = c.send; setTimeout(function () { r.style.color = ""; close(); }, 2600); }
        else throw 0;
      }).catch(function () { r.textContent = c.fail; b.textContent = c.send; }).then(function () { b.disabled = false; });
  }
  function send(how) {
    var d = compose(); if (!d) return;
    var url = how === "gmail" ? "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(TO) + "&su=" + encodeURIComponent(d.subject) + "&body=" + encodeURIComponent(d.body)
      : "mailto:" + TO + "?subject=" + encodeURIComponent(d.subject) + "&body=" + encodeURIComponent(d.body);
    if (how === "gmail") window.open(url, "_blank", "noopener"); else location.href = url;
  }
  function copy() {
    var d = compose(); if (!d) return; var c = t(), txt = TO + "\n" + d.subject + "\n\n" + d.body, b = el.querySelector('[data-k="copy"]');
    function ok() { b.textContent = c.copied; setTimeout(function () { b.textContent = t().copy; }, 1600); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, function () { });
    else { var ta = document.createElement("textarea"); ta.value = txt; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); ok(); } catch (e) { } ta.remove(); }
  }
  var prevFocus = null;
  function open(topic) {
    build(); prevFocus = document.activeElement;
    if (topic && ORDER.indexOf(topic) >= 0) { S.topic = topic; S.edited = false; }
    paint(); el.classList.add("on"); document.documentElement.style.overflow = "hidden";
    setTimeout(function () { var n = el.querySelector("#cw-n"); if (n) n.focus(); }, 30);
  }
  function close() { if (!el) return; el.classList.remove("on"); document.documentElement.style.overflow = ""; if (prevFocus && prevFocus.focus) try { prevFocus.focus(); } catch (e) { } }
  function topicFrom(a) {
    var t0 = a.getAttribute("data-topic"); if (t0) return t0;
    var m = /[?&]subject=([^&]*)/i.exec(a.getAttribute("href") || ""), s = m ? decodeURIComponent(m[1]).toLowerCase() : "";
    if (/pit|capiva|tactus/.test(s)) return "schools"; if (/sonograma/.test(s)) return "sonograma"; return null;
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest("[data-contact], a[href^='mailto:info@lu-cas.org']") : null;
    if (!a) return; e.preventDefault(); open(topicFrom(a) || (S.edited ? null : S.topic));
  });
  G.Contact = { open: open, close: close, TO: TO };
})(window);
