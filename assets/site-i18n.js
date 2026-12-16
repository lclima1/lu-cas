/* lu-cas.org home page content in four languages (en, de, it, pt). Edit the texts here. */
(function () {
  "use strict";
  var SITE = {};
  function A(href, t) { return '<a href="' + href + '" target="_blank" rel="noopener">' + t + '</a>'; }
  function G(i, t) { return '<button class="go" data-go="' + i + '">' + t + '</button>'; }
  function Z(t) { return '<button class="go apz">' + t + '</button>'; }
  function K(t) { return '<button class="go" data-contact>' + t + '</button>'; }
  function CH(l) { return '<div class="chips">' + l.map(function (x) { return "<span>" + x + "</span>"; }).join("") + "</div>"; }
  var MAIL = '<button class="mailbtn" data-contact>info@lu-cas.org</button>';
  function Y(id, t) { return '<button class="yt" data-yt="' + id + '" aria-label="' + t.replace(/"/g, "") + '"><img src="https://i.ytimg.com/vi/' + id + '/hqdefault.jpg" alt="" loading="lazy"></button><h4>' + t + '</h4>'; }
  var T_V1 = "Three Spanish Pieces by Isaac Albeniz and Manuel de Falla: Chinnawat and Lucas Guitar Duo", T_V2 = "Caprice n2 (Luigi Legnani)", T_V3 = "Estudo n1 Heitor Villa-Lobos";
  function VIDS(h, w) { return [{ h: h, w: 1, b: Y("YuY45ItWw4M", T_V1) + A(V1, w) }, { h: h, w: 1, b: Y("ovTUQOPASxs", T_V2) + A(V2, w) }, { h: h, w: 1, b: Y("rSIVQSgBIxE", T_V3) + A(V3, w) }]; }
  var V1 = "https://youtu.be/YuY45ItWw4M", V2 = "https://www.youtube.com/watch?v=ovTUQOPASxs", V3 = "https://www.youtube.com/watch?v=rSIVQSgBIxE", V4 = "https://youtu.be/mDovBY4nuPM";
  var FU = "/texts/fernunterricht-musikschulen.pdf", T1 = "/texts/musical-monetary-vermittlung.pdf", T2 = "/texts/schoenberg-adorno-triadic-presence.pdf";

SITE.en={
 ui:{sub:"Musician · music educator · researcher",overview:"Overview",sections:"Sections",prev:"Previous section",next:"Next section",back:"Back",on:"Sound · on",off:"Sound · off",enter:"click to enter",write:"Write a message",ibIn:"Back"},
 lines:["Musician, music educator and researcher.","Studies, prizes and videos.","Electroacoustic works and improvised live coding.","Self-efficacy and critical self-reflection.","Adorno, Schoenberg, coloniality, computation.","pitá (Capiva, Tactus), Sonograma Impro, Triad Analysis."],
 sections:[
 {label:"Profile",inside:"inside the head",title:"Lucas Correia Lima",
  line:"I’m a musician, music educator and researcher working across music education, critical theory, coloniality and computational musical analysis.",
  cards:[
   {h:"Musician",b:'<p>I’m a guitarist trained in Brazil, Austria and Switzerland. I also compose electroacoustic music and perform improvised live coding.</p>'+G(1,"Performance")+G(2,"Works")},
   {h:"Music educator",b:'<p>I teach guitar and electric guitar at Musikschule Steinhausen and hold a Master’s in Music Pedagogy from the Hochschule der Künste Bern. I build apps so my students can keep practising at home.</p>'+G(3,"Education")+G(5,"Apps")},
   {h:"Researcher",b:'<p>I research music education, coloniality, Adorno, Schoenberg and computational analysis.</p>'+G(4,"Research and texts")},
   {h:"Contact",b:'<p>Get in touch about teaching, performance, research or a collaboration:</p><p>'+MAIL+'</p>'+K("Send a message")+'<p style="color:var(--dim);font-size:12px;margin-top:14px">© Lucas Correia Lima da Silva</p>'}
  ]},
 {label:"Performance",inside:"through the sound hole",title:"Classical guitar",
  line:"I studied in Brazil, Austria and Switzerland and played at festivals and competitions across South America.",
  cards:[
   {h:"Studies",b:'<ul><li>Bachelor in Music<em>Universidade Federal do Rio Grande do Sul, Brazil</em></li><li>Master’s in Performance<em>Mozarteum Salzburg, Austria</em></li><li>Master’s in Music Pedagogy<em>Hochschule der Künste Bern, Switzerland</em></li></ul>'},
   {h:"Prizes",b:'<ul><li>1st prize<em>Uruguay International Guitar Competition · 2015</em></li><li>3rd prize<em>Peru International Guitar Competition · 2015</em></li><li>Guitar Coop Award<em>2017</em></li></ul>'},
  ].concat(VIDS("Video","YouTube"))},
 {label:"Works",inside:"inside the sound wave",title:"Electroacoustic works",
  line:"My pieces start from historical archives and questions of coloniality; I also improvise with live coding.",
  cards:[
   {h:"Fazendas",b:'<p>On the 1896 voyage of the Moravia from Montréal to Santos.</p>'},
   {h:"Caduti in schiavitù",b:'<p>On the 1836 wreck of the Madonna di Montenero and the ransom raised in Ticino.</p>'},
   {h:"Elegie",w:1,b:Y("mDovBY4nuPM","Elegie")+'<p>Electroacoustic work, 2020.</p>'+A(V4,"YouTube")},
   {h:"Live coding improvisation",b:'<p>Improvised electroacoustic performance: I write code live with Sonograma Impro, my own live coding instrument for macOS, shaping sound and visuals in real time, with output for up to ten channels.</p>'+G(5,"Sonograma Impro")}
  ]},
 {label:"Education",inside:"inside the spiral",title:"Teaching",
  line:"Listening, improvising and the history of music, toward self-efficacy and critical self-reflection.",
  cards:[
   {h:"Approach",b:'<h4>Many ways into the music</h4><p>I approach each piece from several directions at once: listening, playing by ear, improvising, reading and its history. Each one opens the music from another side, and together they make it the student’s own.</p><p>Apps that listen while students play, recordings to compare with and practice at home keep the work going between lessons.</p>'},
   {h:"Philosophy",b:'<h4>Self-efficacy and critical self-reflection</h4><p>Two questions guide how I teach. The first is whether students believe they can do it. Albert Bandura called this self-efficacy: we keep practising when we trust that we can succeed, and that trust grows out of small successes we can see. So I build progress in steps students can master, they play with and for others early on, and my apps show them how far they have come between lessons.</p><p>The second question is why we play what we play. Theodor W. Adorno showed that music always carries the history and the society it comes from. I learned the guitar in Brazil and studied it in Austria and Switzerland, inside a European tradition that often presents itself as universal. My research on institutions and coloniality in music education starts there. In lessons it means asking where a piece comes from, why it sounds the way it does and who decided it was worth learning.</p><p>Together they give the aim of my teaching: musicians confident enough to keep going on their own and free enough to choose their own way.</p>'},
   {h:"In lessons",b:CH(["Score reading","Tablature","Chords","Harmony","Counterpoint","Arpeggios","Scales","Systematic technique","Body awareness","Sight-reading","Performance training","Ear training","Improvisation","Music history","Practice apps"])},
   {h:"Where",b:'<p>I teach guitar, electric guitar and ukulele at Musikschule Steinhausen, and online on request.</p><p style="margin-top:10px">'+MAIL+'</p>'},
   {h:"Research on teaching",b:'<p>How technology can connect music schools across countries for intercultural learning, teacher exchange and student motivation.</p><p>Grounded in social learning theory and self-efficacy: learning through observation, collaboration and performance.</p>'+A(FU,"Fernunterricht (PDF)")},
   {h:"Training",b:'<ul><li>Master’s in Music Pedagogy<em>Hochschule der Künste Bern</em></li><li>Master’s in Performance<em>Mozarteum Salzburg</em></li><li>Bachelor in Music<em>Universidade Federal do Rio Grande do Sul</em></li></ul>'},
   {h:"pitá",b:'<h4>Books and apps for lessons</h4><p>Capiva and Tactus keep practice going between lessons. Both are published by pitá: listening, improvising and the history of music, in lessons and at home.</p>'+Z("Enter pitá")}
  ]},
 {label:"Research",inside:"inside the library",title:"Research and texts",
  line:"Adorno, Schoenberg, music and money, computational analysis, remote education, coloniality.",
  cards:[
   {h:"Research areas",b:'<ul><li>Adorno’s concept of Vermittlung and tonal mediation</li><li>Schoenberg, serialism and triadic presence</li><li>Music, monetary instability, inflation and trust</li><li>Computational analysis of musical structures</li><li>Remote music education and intercultural learning</li><li>Musical identity, coloniality and institutional norms in music education</li></ul>'},
   {h:"Presentation",b:'<h4>Computational analysis of triadic events in Schoenberg’s piano works</h4><p>10th Conference of the RMA Music and Philosophy Study Group · Dublin City University · July 2026</p>'+A("/schoenberg-triads/","Datasets and source code")},
   {h:"Text · English",b:'<h4>Musical and Monetary Vermittlung</h4><p>Trust, Coherence, and Adorno’s Critique</p>'+A(T1,"Read")},
   {h:"Text · English",b:'<h4>Schoenberg, Adorno, and the Collapse of Vermittlung</h4><p>Quantifying the Erosion of Tonal Mediation through Triadic Presence</p>'+A(T2,"Read")},
   {h:"Text · Deutsch",b:'<h4>Fernunterricht</h4><p>Wie Technologie Musikschulen auf verschiedenen Kontinenten verbinden kann</p>'+A(FU,"Read")},
   {h:"Drafts",b:'<p>I send full drafts by email.</p><p>'+MAIL+'</p>'}
  ]},
 {label:"Apps",inside:"inside the monitor",title:"Apps and tools",
  line:"Tools for practice at home, live electronics and analysis.",
  cards:[
   {h:"pitá · Capiva and Tactus",b:'<h4>Books and apps for music lessons</h4><p>Capiva, a guitar book with a companion app for children, and Tactus, home practice for guitar and singing for adults. Published by pitá.</p>'+Z("Enter pitá")},
   {h:"Sonograma Impro",b:'<p>An electroacoustic live coding instrument for macOS: four tracks, autopilot, live visual projection and output for up to ten channels.</p><p style="color:var(--dim);font-size:12px">Requires Python 3.10+ and SuperCollider.</p>'+A("/sonograma/","Requirements and download")+A("/sonograma/demo/","Online visual demo")},
   {h:"Sonograma Studio",b:'<p>A companion for REAPER: spatial scenes for multichannel playback, with a bridge script and a 7.1.4 panner. For macOS.</p>'+A("/sonograma-studio/","Requirements and download")},
   {h:"Triad Analysis",b:'<p>Finds explicitly articulated triads in MusicXML scores. Runs in the browser; the score is not uploaded.</p>'+A("/triads/","Open the app")+A("/schoenberg-triads/","Datasets and code")}
  ]}
 ]};
SITE.de={
 ui:{sub:"Musiker · Musikpädagoge · Forscher",overview:"Übersicht",sections:"Bereiche",prev:"Voriger Bereich",next:"Nächster Bereich",back:"Zurück",on:"Ton · an",off:"Ton · aus",enter:"zum Eintreten klicken",write:"Nachricht schreiben"},
 lines:["Musiker, Musikpädagoge und Forscher.","Studium, Preise und Videos.","Elektroakustische Werke und improvisiertes Live Coding.","Selbstwirksamkeit und kritische Selbstreflexion.","Adorno, Schönberg, Kolonialität, Computation.","pitá (Capiva, Tactus), Sonograma Impro, Triad Analysis."],
 sections:[
 {label:"Profil",inside:"im Kopf",title:"Lucas Correia Lima",
  line:"Ich bin Musiker, Musikpädagoge und Forscher zwischen Musikpädagogik, kritischer Theorie, Kolonialität und computergestützter Musikanalyse.",
  cards:[
   {h:"Musiker",b:'<p>Ich bin Gitarrist, ausgebildet in Brasilien, Österreich und der Schweiz. Ich komponiere auch elektroakustische Musik und improvisiere mit Live Coding.</p>'+G(1,"Konzert")+G(2,"Werke")},
   {h:"Musikpädagoge",b:'<p>Ich unterrichte Gitarre und E-Gitarre an der Musikschule Steinhausen und habe einen Master in Musikpädagogik der Hochschule der Künste Bern. Ich entwickle Apps, damit meine Schülerinnen und Schüler zu Hause weiter üben können.</p>'+G(3,"Unterricht")+G(5,"Apps")},
   {h:"Forscher",b:'<p>Ich forsche zu Musikpädagogik, Kolonialität, Adorno, Schönberg und computergestützter Analyse.</p>'+G(4,"Forschung und Texte")},
   {h:"Kontakt",b:'<p>Kontaktieren Sie mich für Unterricht, Konzerte, Forschung oder eine Zusammenarbeit:</p><p>'+MAIL+'</p>'+K("Nachricht senden")+'<p style="color:var(--dim);font-size:12px;margin-top:14px">© Lucas Correia Lima da Silva</p>'}
  ]},
 {label:"Konzert",inside:"durch das Schallloch",title:"Klassische Gitarre",
  line:"Ich habe in Brasilien, Österreich und der Schweiz studiert und bei Festivals und Wettbewerben in ganz Südamerika gespielt.",
  cards:[
   {h:"Studium",b:'<ul><li>Bachelor in Musik<em>Universidade Federal do Rio Grande do Sul, Brasilien</em></li><li>Master in Performance<em>Mozarteum Salzburg, Österreich</em></li><li>Master in Musikpädagogik<em>Hochschule der Künste Bern, Schweiz</em></li></ul>'},
   {h:"Preise",b:'<ul><li>1. Preis<em>Internationaler Gitarrenwettbewerb Uruguay · 2015</em></li><li>3. Preis<em>Internationaler Gitarrenwettbewerb Peru · 2015</em></li><li>Guitar Coop Award<em>2017</em></li></ul>'},
  ].concat(VIDS("Video","YouTube"))},
 {label:"Werke",inside:"in der Schallwelle",title:"Elektroakustische Werke",
  line:"Meine Stücke gehen von historischen Archiven und Fragen der Kolonialität aus; ausserdem improvisiere ich mit Live Coding.",
  cards:[
   {h:"Fazendas",b:'<p>Über die Fahrt der Moravia von Montréal nach Santos im Jahr 1896.</p>'},
   {h:"Caduti in schiavitù",b:'<p>Über den Schiffbruch der Madonna di Montenero 1836 und das im Tessin gesammelte Lösegeld.</p>'},
   {h:"Elegie",w:1,b:Y("mDovBY4nuPM","Elegie")+'<p>Elektroakustisches Werk, 2020.</p>'+A(V4,"YouTube")},
   {h:"Live-Coding-Improvisation",b:'<p>Improvisierte elektroakustische Performance: Ich schreibe live Code mit Sonograma Impro, meinem eigenen Live-Coding-Instrument für macOS, und forme Klang und Bild in Echtzeit, mit Ausgabe auf bis zu zehn Kanäle.</p>'+G(5,"Sonograma Impro")}
  ]},
 {label:"Unterricht",inside:"in der Spirale",title:"Unterrichten",
  line:"Hören, Improvisieren und Musikgeschichte, hin zu Selbstwirksamkeit und kritischer Selbstreflexion.",
  cards:[
   {h:"Ansatz",b:'<h4>Viele Wege in die Musik</h4><p>Ich gehe jedes Stück aus mehreren Richtungen zugleich an: Hören, Spielen nach Gehör, Improvisieren, Lesen und seine Geschichte. Jede öffnet die Musik von einer anderen Seite, und zusammen machen sie sie zur eigenen.</p><p>Apps, die beim Spielen zuhören, Aufnahmen zum Vergleichen und das Üben zu Hause halten die Arbeit zwischen den Lektionen in Gang.</p>'},
   {h:"Haltung",b:'<h4>Selbstwirksamkeit und kritische Selbstreflexion</h4><p>Zwei Fragen leiten meinen Unterricht. Die erste: Glauben die Lernenden, dass sie es schaffen? Albert Bandura nannte das Selbstwirksamkeit: Wir üben weiter, wenn wir darauf vertrauen, Erfolg zu haben, und dieses Vertrauen wächst aus kleinen, sichtbaren Erfolgen. Darum baue ich den Fortschritt in Schritten auf, die zu meistern sind, die Lernenden spielen früh mit und für andere, und meine Apps zeigen ihnen zwischen den Lektionen, wie weit sie gekommen sind.</p><p>Die zweite Frage: Warum spielen wir, was wir spielen? Theodor W. Adorno zeigte, dass Musik immer die Geschichte und die Gesellschaft in sich trägt, aus der sie kommt. Ich habe Gitarre in Brasilien gelernt und in Österreich und der Schweiz studiert, in einer europäischen Tradition, die sich oft als universell versteht. Hier setzt meine Forschung zu Institutionen und Kolonialität in der Musikpädagogik an. Im Unterricht heisst das: fragen, woher ein Stück kommt, warum es so klingt und wer entschieden hat, dass es sich lohnt, es zu lernen.</p><p>Zusammen ergeben sie das Ziel meines Unterrichts: Musikerinnen und Musiker, die zuversichtlich genug sind, allein weiterzugehen, und frei genug, ihren eigenen Weg zu wählen.</p>'},
   {h:"Im Unterricht",b:CH(["Notenlesen","Tabulatur","Akkorde","Harmonielehre","Kontrapunkt","Arpeggien","Tonleitern","Systematische Technik","Körperwahrnehmung","Vom-Blatt-Spiel","Vorspieltraining","Gehörbildung","Improvisation","Musikgeschichte","Übe-Apps"])},
   {h:"Wo",b:'<p>Ich unterrichte Gitarre, E-Gitarre und Ukulele an der Musikschule Steinhausen und auf Anfrage online.</p><p style="margin-top:10px">'+MAIL+'</p>'},
   {h:"Forschung zum Unterricht",b:'<p>Wie Technologie Musikschulen über Ländergrenzen hinweg verbinden kann: für interkulturelles Lernen, den Austausch unter Lehrpersonen und die Motivation der Lernenden.</p><p>Gestützt auf die soziale Lerntheorie und die Selbstwirksamkeit: Lernen durch Beobachtung, Zusammenarbeit und Auftritt.</p>'+A(FU,"Fernunterricht (PDF)")},
   {h:"Ausbildung",b:'<ul><li>Master in Musikpädagogik<em>Hochschule der Künste Bern</em></li><li>Master in Performance<em>Mozarteum Salzburg</em></li><li>Bachelor in Musik<em>Universidade Federal do Rio Grande do Sul</em></li></ul>'},
   {h:"pitá",b:'<h4>Bücher und Apps für den Unterricht</h4><p>Capiva und Tactus halten das Üben zwischen den Lektionen in Gang. Beide erscheinen bei pitá: Hören, Improvisieren und Musikgeschichte, im Unterricht und zu Hause.</p>'+Z("pitá betreten")}
  ]},
 {label:"Forschung",inside:"in der Bibliothek",title:"Forschung und Texte",
  line:"Adorno, Schönberg, Musik und Geld, computergestützte Analyse, Fernunterricht, Kolonialität.",
  cards:[
   {h:"Forschungsgebiete",b:'<ul><li>Adornos Begriff der Vermittlung und die tonale Vermittlung</li><li>Schönberg, Serialismus und triadische Präsenz</li><li>Musik, Geldinstabilität, Inflation und Vertrauen</li><li>Computergestützte Analyse musikalischer Strukturen</li><li>Fernunterricht in Musik und interkulturelles Lernen</li><li>Musikalische Identität, Kolonialität und institutionelle Normen in der Musikpädagogik</li></ul>'},
   {h:"Vortrag",b:'<h4>Computational analysis of triadic events in Schoenberg’s piano works</h4><p>10th Conference of the RMA Music and Philosophy Study Group · Dublin City University · Juli 2026</p>'+A("/schoenberg-triads/","Datensätze und Quellcode")},
   {h:"Text · Englisch",b:'<h4>Musical and Monetary Vermittlung</h4><p>Trust, Coherence, and Adorno’s Critique</p>'+A(T1,"Lesen")},
   {h:"Text · Englisch",b:'<h4>Schoenberg, Adorno, and the Collapse of Vermittlung</h4><p>Quantifying the Erosion of Tonal Mediation through Triadic Presence</p>'+A(T2,"Lesen")},
   {h:"Text · Deutsch",b:'<h4>Fernunterricht</h4><p>Wie Technologie Musikschulen auf verschiedenen Kontinenten verbinden kann</p>'+A(FU,"Lesen")},
   {h:"Entwürfe",b:'<p>Vollständige Entwürfe schicke ich gern per E-Mail.</p><p>'+MAIL+'</p>'}
  ]},
 {label:"Apps",inside:"im Monitor",title:"Apps und Werkzeuge",
  line:"Werkzeuge für das Üben zu Hause, Live-Elektronik und Analyse.",
  cards:[
   {h:"pitá · Capiva und Tactus",b:'<h4>Bücher und Apps für den Musikunterricht</h4><p>Capiva, ein Gitarrenbuch mit Begleit-App für Kinder, und Tactus, Üben zu Hause für Gitarre und Gesang für Erwachsene. Erscheint bei pitá.</p>'+Z("pitá betreten")},
   {h:"Sonograma Impro",b:'<p>Ein elektroakustisches Live-Coding-Instrument für macOS: vier Spuren, Autopilot, Live-Visualprojektion und Ausgabe auf bis zu zehn Kanäle.</p><p style="color:var(--dim);font-size:12px">Benötigt Python 3.10+ und SuperCollider.</p>'+A("/sonograma/","Voraussetzungen und Download")+A("/sonograma/demo/","Visuelle Online-Demo")},
   {h:"Sonograma Studio",b:'<p>Ein Begleiter für REAPER: räumliche Szenen für Mehrkanal-Wiedergabe, mit Bridge-Skript und 7.1.4-Panner. Für macOS.</p>'+A("/sonograma-studio/","Voraussetzungen und Download")},
   {h:"Triad Analysis",b:'<p>Findet ausdrücklich artikulierte Dreiklänge in MusicXML-Partituren. Läuft im Browser; die Partitur wird nicht hochgeladen.</p>'+A("/triads/","App öffnen")+A("/schoenberg-triads/","Datensätze und Code")}
  ]}
 ]};
SITE.it={
 ui:{sub:"Musicista · educatore musicale · ricercatore",overview:"Panoramica",sections:"Sezioni",prev:"Sezione precedente",next:"Sezione successiva",back:"Indietro",on:"Suono · sì",off:"Suono · no",enter:"clicca per entrare",write:"Scrivi un messaggio"},
 lines:["Musicista, educatore musicale e ricercatore.","Studi, premi e video.","Opere elettroacustiche e live coding improvvisato.","Autoefficacia e autoriflessione critica.","Adorno, Schönberg, colonialità, computazione.","pitá (Capiva, Tactus), Sonograma Impro, Triad Analysis."],
 sections:[
 {label:"Profilo",inside:"dentro la testa",title:"Lucas Correia Lima",
  line:"Sono musicista, educatore musicale e ricercatore tra didattica musicale, teoria critica, colonialità e analisi musicale computazionale.",
  cards:[
   {h:"Musicista",b:'<p>Sono un chitarrista formato in Brasile, Austria e Svizzera. Compongo anche musica elettroacustica e improvviso con il live coding.</p>'+G(1,"Concerti")+G(2,"Opere")},
   {h:"Educatore musicale",b:'<p>Insegno chitarra e chitarra elettrica alla Musikschule Steinhausen e ho un Master in Pedagogia musicale alla Hochschule der Künste Bern. Sviluppo app perché i miei studenti possano continuare a esercitarsi a casa.</p>'+G(3,"Didattica")+G(5,"App")},
   {h:"Ricercatore",b:'<p>Mi occupo di didattica musicale, colonialità, Adorno, Schönberg e analisi computazionale.</p>'+G(4,"Ricerca e testi")},
   {h:"Contatti",b:'<p>Contattami per lezioni, concerti, ricerca o collaborazioni:</p><p>'+MAIL+'</p>'+K("Invia un messaggio")+'<p style="color:var(--dim);font-size:12px;margin-top:14px">© Lucas Correia Lima da Silva</p>'}
  ]},
 {label:"Concerti",inside:"attraverso la buca",title:"Chitarra classica",
  line:"Ho studiato in Brasile, Austria e Svizzera e ho suonato in festival e concorsi in tutto il Sud America.",
  cards:[
   {h:"Studi",b:'<ul><li>Laurea triennale in Musica<em>Universidade Federal do Rio Grande do Sul, Brasile</em></li><li>Master in Performance<em>Mozarteum Salisburgo, Austria</em></li><li>Master in Pedagogia musicale<em>Hochschule der Künste Bern, Svizzera</em></li></ul>'},
   {h:"Premi",b:'<ul><li>1° premio<em>Concorso internazionale di chitarra dell’Uruguay · 2015</em></li><li>3° premio<em>Concorso internazionale di chitarra del Perù · 2015</em></li><li>Guitar Coop Award<em>2017</em></li></ul>'},
  ].concat(VIDS("Video","YouTube"))},
 {label:"Opere",inside:"dentro l’onda sonora",title:"Opere elettroacustiche",
  line:"I miei brani nascono da archivi storici e da questioni di colonialità; improvviso anche con il live coding.",
  cards:[
   {h:"Fazendas",b:'<p>Sul viaggio della Moravia da Montréal a Santos nel 1896.</p>'},
   {h:"Caduti in schiavitù",b:'<p>Sul naufragio della Madonna di Montenero nel 1836 e sul riscatto raccolto in Ticino.</p>'},
   {h:"Elegie",w:1,b:Y("mDovBY4nuPM","Elegie")+'<p>Opera elettroacustica, 2020.</p>'+A(V4,"YouTube")},
   {h:"Improvvisazione con live coding",b:'<p>Performance elettroacustica improvvisata: scrivo il codice dal vivo con Sonograma Impro, il mio strumento di live coding per macOS, plasmando suono e immagini in tempo reale, con uscita fino a dieci canali.</p>'+G(5,"Sonograma Impro")}
  ]},
 {label:"Didattica",inside:"dentro la spirale",title:"Insegnamento",
  line:"Ascolto, improvvisazione e storia della musica, verso l’autoefficacia e l’autoriflessione critica.",
  cards:[
   {h:"Approccio",b:'<h4>Molte strade verso la musica</h4><p>Affronto ogni brano da più direzioni insieme: ascolto, suonare a orecchio, improvvisazione, lettura e la sua storia. Ognuna apre la musica da un altro lato, e insieme la rendono propria.</p><p>App che ascoltano mentre si suona, registrazioni con cui confrontarsi e lo studio a casa fanno continuare il lavoro tra una lezione e l’altra.</p>'},
   {h:"Filosofia",b:'<h4>Autoefficacia e autoriflessione critica</h4><p>Due domande guidano il mio insegnamento. La prima: gli studenti credono di potercela fare? Albert Bandura la chiamava autoefficacia: continuiamo a esercitarci quando abbiamo fiducia di riuscire, e questa fiducia nasce da piccoli successi visibili. Per questo costruisco i progressi a passi padroneggiabili, gli studenti suonano presto con e per gli altri, e le mie app mostrano loro, tra una lezione e l’altra, quanta strada hanno fatto.</p><p>La seconda: perché suoniamo quello che suoniamo? Theodor W. Adorno ha mostrato che la musica porta sempre con sé la storia e la società da cui proviene. Ho imparato la chitarra in Brasile e l’ho studiata in Austria e in Svizzera, dentro una tradizione europea che spesso si presenta come universale. La mia ricerca su istituzioni e colonialità nell’educazione musicale parte da qui. A lezione significa chiedersi da dove viene un brano, perché suona così e chi ha deciso che valesse la pena impararlo.</p><p>Insieme danno lo scopo del mio insegnamento: musicisti abbastanza sicuri da proseguire da soli e abbastanza liberi da scegliere la propria strada.</p>'},
   {h:"A lezione",b:CH(["Lettura della partitura","Intavolatura","Accordi","Armonia","Contrappunto","Arpeggi","Scale","Tecnica sistematica","Consapevolezza del corpo","Lettura a prima vista","Allenamento all’esecuzione","Educazione dell’orecchio","Improvvisazione","Storia della musica","App per studiare"])},
   {h:"Dove",b:'<p>Insegno chitarra, chitarra elettrica e ukulele alla Musikschule Steinhausen, e online su richiesta.</p><p style="margin-top:10px">'+MAIL+'</p>'},
   {h:"Ricerca sull’insegnamento",b:'<p>Come la tecnologia può collegare scuole di musica di paesi diversi per l’apprendimento interculturale, lo scambio tra insegnanti e la motivazione degli studenti.</p><p>Fondata sulla teoria dell’apprendimento sociale e sull’autoefficacia: imparare attraverso l’osservazione, la collaborazione e l’esecuzione.</p>'+A(FU,"Fernunterricht (PDF, in tedesco)")},
   {h:"Formazione",b:'<ul><li>Master in Pedagogia musicale<em>Hochschule der Künste Bern</em></li><li>Master in Performance<em>Mozarteum Salisburgo</em></li><li>Laurea triennale in Musica<em>Universidade Federal do Rio Grande do Sul</em></li></ul>'},
   {h:"pitá",b:'<h4>Libri e app per le lezioni</h4><p>Capiva e Tactus mantengono vivo lo studio tra una lezione e l’altra. Entrambi sono pubblicati da pitá: ascolto, improvvisazione e storia della musica, a lezione e a casa.</p>'+Z("Entra in pitá")}
  ]},
 {label:"Ricerca",inside:"dentro la biblioteca",title:"Ricerca e testi",
  line:"Adorno, Schönberg, musica e denaro, analisi computazionale, didattica a distanza, colonialità.",
  cards:[
   {h:"Aree di ricerca",b:'<ul><li>Il concetto di Vermittlung in Adorno e la mediazione tonale</li><li>Schönberg, serialismo e presenza triadica</li><li>Musica, instabilità monetaria, inflazione e fiducia</li><li>Analisi computazionale di strutture musicali</li><li>Educazione musicale a distanza e apprendimento interculturale</li><li>Identità musicale, colonialità e norme istituzionali nell’educazione musicale</li></ul>'},
   {h:"Presentazione",b:'<h4>Computational analysis of triadic events in Schoenberg’s piano works</h4><p>10th Conference of the RMA Music and Philosophy Study Group · Dublin City University · luglio 2026</p>'+A("/schoenberg-triads/","Dataset e codice sorgente")},
   {h:"Testo · inglese",b:'<h4>Musical and Monetary Vermittlung</h4><p>Trust, Coherence, and Adorno’s Critique</p>'+A(T1,"Leggi")},
   {h:"Testo · inglese",b:'<h4>Schoenberg, Adorno, and the Collapse of Vermittlung</h4><p>Quantifying the Erosion of Tonal Mediation through Triadic Presence</p>'+A(T2,"Leggi")},
   {h:"Testo · tedesco",b:'<h4>Fernunterricht</h4><p>Wie Technologie Musikschulen auf verschiedenen Kontinenten verbinden kann</p>'+A(FU,"Leggi")},
   {h:"Bozze",b:'<p>Le bozze complete le invio via e-mail.</p><p>'+MAIL+'</p>'}
  ]},
 {label:"App",inside:"dentro il monitor",title:"App e strumenti",
  line:"Strumenti per studiare a casa, elettronica dal vivo e analisi.",
  cards:[
   {h:"pitá · Capiva e Tactus",b:'<h4>Libri e app per le lezioni di musica</h4><p>Capiva, un libro per chitarra con app per bambini, e Tactus, studio a casa per chitarra e canto per adulti. Pubblicati da pitá.</p>'+Z("Entra in pitá")},
   {h:"Sonograma Impro",b:'<p>Uno strumento di live coding elettroacustico per macOS: quattro tracce, autopilota, proiezione visiva dal vivo e uscita fino a dieci canali.</p><p style="color:var(--dim);font-size:12px">Richiede Python 3.10+ e SuperCollider.</p>'+A("/sonograma/","Requisiti e download")+A("/sonograma/demo/","Demo visiva online")},
   {h:"Sonograma Studio",b:'<p>Un compagno per REAPER: scene spaziali per la riproduzione multicanale, con script bridge e panner 7.1.4. Per macOS.</p>'+A("/sonograma-studio/","Requisiti e download")},
   {h:"Triad Analysis",b:'<p>Trova le triadi articolate esplicitamente nelle partiture MusicXML. Funziona nel browser; la partitura non viene caricata.</p>'+A("/triads/","Apri l’app")+A("/schoenberg-triads/","Dataset e codice")}
  ]}
 ]};
SITE.pt={
 ui:{sub:"Músico · educador musical · pesquisador",overview:"Visão geral",sections:"Seções",prev:"Seção anterior",next:"Próxima seção",back:"Voltar",on:"Som · ligado",off:"Som · desligado",enter:"clique para entrar",write:"Escrever uma mensagem"},
 lines:["Músico, educador musical e pesquisador.","Formação, prêmios e vídeos.","Obras eletroacústicas e live coding improvisado.","Autoeficácia e autorreflexão crítica.","Adorno, Schoenberg, colonialidade, computação.","pitá (Capiva, Tactus), Sonograma Impro, Triad Analysis."],
 sections:[
 {label:"Perfil",inside:"dentro da cabeça",title:"Lucas Correia Lima",
  line:"Sou músico, educador musical e pesquisador, entre educação musical, teoria crítica, colonialidade e análise musical computacional.",
  cards:[
   {h:"Músico",b:'<p>Sou violonista, formado no Brasil, na Áustria e na Suíça. Também componho música eletroacústica e improviso com live coding.</p>'+G(1,"Performance")+G(2,"Obras")},
   {h:"Educador musical",b:'<p>Dou aulas de violão e guitarra elétrica na Musikschule Steinhausen e sou mestre em Pedagogia da Música pela Hochschule der Künste Bern. Desenvolvo apps para que meus alunos continuem estudando em casa.</p>'+G(3,"Ensino")+G(5,"Apps")},
   {h:"Pesquisador",b:'<p>Pesquiso educação musical, colonialidade, Adorno, Schoenberg e análise computacional.</p>'+G(4,"Pesquisa e textos")},
   {h:"Contato",b:'<p>Entre em contato comigo para aulas, apresentações, pesquisa ou colaborações:</p><p>'+MAIL+'</p>'+K("Enviar uma mensagem")+'<p style="color:var(--dim);font-size:12px;margin-top:14px">© Lucas Correia Lima da Silva</p>'}
  ]},
 {label:"Performance",inside:"pela boca do violão",title:"Violão clássico",
  line:"Estudei no Brasil, na Áustria e na Suíça e toquei em festivais e concursos por toda a América do Sul.",
  cards:[
   {h:"Formação",b:'<ul><li>Bacharelado em Música<em>Universidade Federal do Rio Grande do Sul, Brasil</em></li><li>Mestrado em Performance<em>Mozarteum Salzburg, Áustria</em></li><li>Mestrado em Pedagogia da Música<em>Hochschule der Künste Bern, Suíça</em></li></ul>'},
   {h:"Prêmios",b:'<ul><li>1º prêmio<em>Concurso Internacional de Violão do Uruguai · 2015</em></li><li>3º prêmio<em>Concurso Internacional de Violão do Peru · 2015</em></li><li>Guitar Coop Award<em>2017</em></li></ul>'},
  ].concat(VIDS("Vídeo","YouTube"))},
 {label:"Obras",inside:"dentro da onda sonora",title:"Obras eletroacústicas",
  line:"Minhas peças partem de arquivos históricos e de questões de colonialidade; também improviso com live coding.",
  cards:[
   {h:"Fazendas",b:'<p>Sobre a viagem do Moravia de Montreal a Santos, em 1896.</p>'},
   {h:"Caduti in schiavitù",b:'<p>Sobre o naufrágio da Madonna di Montenero, em 1836, e o resgate arrecadado no Ticino.</p>'},
   {h:"Elegie",w:1,b:Y("mDovBY4nuPM","Elegie")+'<p>Obra eletroacústica, 2020.</p>'+A(V4,"YouTube")},
   {h:"Improvisação com live coding",b:'<p>Performance eletroacústica improvisada: escrevo código ao vivo com o Sonograma Impro, meu próprio instrumento de live coding para macOS, moldando som e imagem em tempo real, com saída de até dez canais.</p>'+G(5,"Sonograma Impro")}
  ]},
 {label:"Ensino",inside:"dentro da espiral",title:"Ensino",
  line:"Escuta, improvisação e história da música, rumo à autoeficácia e à autorreflexão crítica.",
  cards:[
   {h:"Abordagem",b:'<h4>Muitos caminhos para a música</h4><p>Abordo cada peça por várias direções ao mesmo tempo: escuta, tocar de ouvido, improvisação, leitura e a sua história. Cada uma abre a música por outro lado, e juntas fazem dela algo do próprio aluno.</p><p>Apps que ouvem enquanto o aluno toca, gravações para comparar e o estudo em casa mantêm o trabalho andando entre as aulas.</p>'},
   {h:"Filosofia",b:'<h4>Autoeficácia e autorreflexão crítica</h4><p>Duas perguntas guiam a forma como eu ensino. A primeira: o aluno acredita que consegue? Albert Bandura chamou isso de autoeficácia: continuamos estudando quando confiamos que vamos conseguir, e essa confiança nasce de pequenos sucessos visíveis. Por isso construo o progresso em passos possíveis de dominar, os alunos tocam cedo com e para outras pessoas, e meus apps mostram, entre uma aula e outra, o quanto eles já avançaram.</p><p>A segunda: por que tocamos o que tocamos? Theodor W. Adorno mostrou que a música sempre carrega a história e a sociedade de onde vem. Aprendi violão no Brasil e estudei na Áustria e na Suíça, dentro de uma tradição europeia que muitas vezes se apresenta como universal. Minha pesquisa sobre instituições e colonialidade na educação musical parte daí. Na aula, isso significa perguntar de onde vem uma peça, por que ela soa assim e quem decidiu que valia a pena aprendê-la.</p><p>Juntas, elas dão o objetivo do meu ensino: músicos confiantes o bastante para seguir sozinhos e livres o bastante para escolher o próprio caminho.</p>'},
   {h:"Nas aulas",b:CH(["Leitura de partitura","Tablatura","Acordes","Harmonia","Contraponto","Arpejos","Escalas","Técnica sistemática","Consciência corporal","Leitura à primeira vista","Preparação para apresentações","Percepção musical","Improvisação","História da música","Apps de estudo"])},
   {h:"Onde",b:'<p>Dou aulas de violão, guitarra elétrica e ukulele na Musikschule Steinhausen, e on-line sob consulta.</p><p style="margin-top:10px">'+MAIL+'</p>'},
   {h:"Pesquisa sobre o ensino",b:'<p>Como a tecnologia pode conectar escolas de música de diferentes países para o aprendizado intercultural, a troca entre professores e a motivação dos alunos.</p><p>Baseada na teoria da aprendizagem social e na autoeficácia: aprender por observação, colaboração e apresentação.</p>'+A(FU,"Fernunterricht (PDF, em alemão)")},
   {h:"Formação acadêmica",b:'<ul><li>Mestrado em Pedagogia da Música<em>Hochschule der Künste Bern</em></li><li>Mestrado em Performance<em>Mozarteum Salzburg</em></li><li>Bacharelado em Música<em>Universidade Federal do Rio Grande do Sul</em></li></ul>'},
   {h:"pitá",b:'<h4>Livros e apps para as aulas</h4><p>Capiva e Tactus mantêm o estudo em andamento entre as aulas. Os dois são publicados pela pitá: escuta, improvisação e história da música, na aula e em casa.</p>'+Z("Entrar na pitá")}
  ]},
 {label:"Pesquisa",inside:"dentro da biblioteca",title:"Pesquisa e textos",
  line:"Adorno, Schoenberg, música e dinheiro, análise computacional, ensino a distância, colonialidade.",
  cards:[
   {h:"Áreas de pesquisa",b:'<ul><li>O conceito de Vermittlung em Adorno e a mediação tonal</li><li>Schoenberg, serialismo e presença triádica</li><li>Música, instabilidade monetária, inflação e confiança</li><li>Análise computacional de estruturas musicais</li><li>Educação musical a distância e aprendizado intercultural</li><li>Identidade musical, colonialidade e normas institucionais na educação musical</li></ul>'},
   {h:"Apresentação",b:'<h4>Computational analysis of triadic events in Schoenberg’s piano works</h4><p>10th Conference of the RMA Music and Philosophy Study Group · Dublin City University · julho de 2026</p>'+A("/schoenberg-triads/","Conjuntos de dados e código-fonte")},
   {h:"Texto · inglês",b:'<h4>Musical and Monetary Vermittlung</h4><p>Trust, Coherence, and Adorno’s Critique</p>'+A(T1,"Ler")},
   {h:"Texto · inglês",b:'<h4>Schoenberg, Adorno, and the Collapse of Vermittlung</h4><p>Quantifying the Erosion of Tonal Mediation through Triadic Presence</p>'+A(T2,"Ler")},
   {h:"Texto · alemão",b:'<h4>Fernunterricht</h4><p>Wie Technologie Musikschulen auf verschiedenen Kontinenten verbinden kann</p>'+A(FU,"Ler")},
   {h:"Rascunhos",b:'<p>Envio os rascunhos completos por e-mail.</p><p>'+MAIL+'</p>'}
  ]},
 {label:"Apps",inside:"dentro do monitor",title:"Apps e ferramentas",
  line:"Ferramentas para estudar em casa, eletrônica ao vivo e análise.",
  cards:[
   {h:"pitá · Capiva e Tactus",b:'<h4>Livros e apps para aulas de música</h4><p>Capiva, um livro de violão com app para crianças, e Tactus, estudo em casa de violão e canto para adultos. Publicados pela pitá.</p>'+Z("Entrar na pitá")},
   {h:"Sonograma Impro",b:'<p>Um instrumento de live coding eletroacústico para macOS: quatro trilhas, piloto automático, projeção visual ao vivo e saída de até dez canais.</p><p style="color:var(--dim);font-size:12px">Requer Python 3.10+ e SuperCollider.</p>'+A("/sonograma/","Requisitos e download")+A("/sonograma/demo/","Demonstração visual on-line")},
   {h:"Sonograma Studio",b:'<p>Um companheiro para o REAPER: cenas espaciais para reprodução multicanal, com script bridge e panner 7.1.4. Para macOS.</p>'+A("/sonograma-studio/","Requisitos e download")},
   {h:"Triad Analysis",b:'<p>Encontra tríades articuladas explicitamente em partituras MusicXML. Roda no navegador; a partitura não é enviada.</p>'+A("/triads/","Abrir o app")+A("/schoenberg-triads/","Conjuntos de dados e código")}
  ]}
 ]};
  var KEYS = ["profile", "performance", "works", "education", "research", "apps"];
  Object.keys(SITE).forEach(function (l) { SITE[l].sections.forEach(function (s, i) { s.key = KEYS[i]; s.num = "0" + (i + 1); }); });
  window.SITE = SITE;
})();
