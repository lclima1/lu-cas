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
  var V1 = "https://youtu.be/YuY45ItWw4M", V2 = "https://www.youtube.com/watch?v=ovTUQOPASxs", V3 = "https://www.youtube.com/watch?v=rSIVQSgBIxE", V4 = "https://youtu.be/mDovBY4nuPM";
  var SCH = "https://www.zg.ch/behoerden/gemeinden/steinhausen/musikschule/organisation/musiklehrpersonen";
  var FU = "/texts/fernunterricht-musikschulen.pdf", T1 = "/texts/musical-monetary-vermittlung.pdf", T2 = "/texts/schoenberg-adorno-triadic-presence.pdf";

SITE.en={
 ui:{sub:"Musician · music educator · researcher",overview:"Overview",sections:"Sections",prev:"Previous section",next:"Next section",back:"Back",on:"Sound · on",off:"Sound · off",enter:"click to enter",write:"Write a message",ibIn:"Back"},
 lines:["Musician, music educator and researcher.","Studies, prizes and videos.","Electroacoustic works and improvised live coding.","Self-efficacy and critical self-reflection.","Adorno, Schoenberg, coloniality, computation.","pitá (Capiva, Tactus), Sonograma, Triad Analysis."],
 sections:[
 {label:"Profile",inside:"inside the head",title:"Lucas Correia Lima",
  line:"Musician, music educator and researcher working across music education, critical theory, coloniality and computational musical analysis.",
  cards:[
   {h:"Musician",b:'<p>Classical guitarist trained in Brazil, Austria and Switzerland. He also composes electroacoustic music and performs improvised live coding in electroacoustic music.</p>'+G(1,"Performance")+G(2,"Works")},
   {h:"Music educator",b:'<p>Teaches guitar and electric guitar at Musikschule Steinhausen. Master’s in Music Pedagogy from the Hochschule der Künste Bern. He builds apps so his students can keep practising at home.</p>'+G(3,"Education")+G(5,"Apps")},
   {h:"Researcher",b:'<p>Music education, coloniality, Adorno, Schoenberg and computational analysis.</p>'+G(4,"Research and texts")},
   {h:"Contact",b:'<p>For teaching, performance, research or collaboration inquiries:</p><p>'+MAIL+'</p>'+K("Write a message")+'<p style="color:var(--dim);font-size:12px;margin-top:14px">© Lucas Correia Lima da Silva</p>'}
  ]},
 {label:"Performance",inside:"through the sound hole",title:"Classical guitar",
  line:"Studies in Brazil, Austria and Switzerland; festivals and competitions across South America.",
  cards:[
   {h:"Studies",b:'<ul><li>Bachelor in Music<em>Universidade Federal do Rio Grande do Sul, Brazil</em></li><li>Master’s in Performance<em>Mozarteum Salzburg, Austria</em></li><li>Master’s in Music Pedagogy<em>Hochschule der Künste Bern, Switzerland</em></li></ul>'},
   {h:"Prizes",b:'<ul><li>1st prize<em>Uruguay International Guitar Competition · 2015</em></li><li>3rd prize<em>Peru International Guitar Competition · 2015</em></li><li>Guitar Coop Award<em>2017</em></li></ul><p style="margin-top:12px">Festival and competition appearances across South America.</p>'},
   {h:"Videos",b:'<ul><li>Guitar duo at the Mozarteum<em>Albéniz and Falla · with Chinnawat Themkumkwun · 2020</em>'+A(V1,"Watch")+'</li><li>Guitar performance<em>YouTube</em>'+A(V2,"Watch")+'</li><li>Guitar performance<em>YouTube</em>'+A(V3,"Watch")+'</li></ul>'}
  ]},
 {label:"Works",inside:"inside the sound wave",title:"Electroacoustic works",
  line:"Pieces built from historical archives and questions of coloniality, and live coding.",
  cards:[
   {h:"Fazendas",b:'<p>On the 1896 voyage of the Moravia from Montréal to Santos.</p>'},
   {h:"Caduti in schiavitù",b:'<p>On the 1836 wreck of the Madonna di Montenero and the ransom raised in Ticino.</p>'},
   {h:"Elegie",b:'<p>Electroacoustic work, 2020.</p>'+A(V4,"Watch")},
   {h:"Live coding improvisation",b:'<p>Improvised electroacoustic performance: he writes code live with Sonograma, his own live coding instrument for macOS, shaping sound and visuals in real time, with output for up to ten channels.</p>'+G(5,"Sonograma")}
  ]},
 {label:"Education",inside:"inside the spiral",title:"Teaching",
  line:"Listening, improvising and the history of music, toward self-efficacy and critical self-reflection.",
  cards:[
   {h:"Approach",b:'<h4>Learning that moves</h4><p>Lessons bring together listening, playing by ear, improvising, reading and the history of the music being played. Technology keeps it dynamic: apps that listen while students play, recordings to compare with, and practice that goes on between lessons.</p><p>Listening runs through all of it: hearing a melody, a fellow musician, a recording and one’s own playing, and asking where a piece comes from and why it sounds the way it does.</p>'},
   {h:"Philosophy",b:'<h4>Self-efficacy and critical self-reflection</h4><p>Self-efficacy comes from the psychologist Albert Bandura: people learn and persevere when they believe they can succeed, and that belief grows from their own experiences of mastery, from seeing others like them succeed, and from honest, encouraging feedback. It matters in music lessons because most learning happens alone, between lessons: students practise when they trust that practice works. So progress comes in steps they can actually master, they play with and for others, and the apps show them, day by day, that they are getting better.</p><p>Critical self-reflection draws on Theodor W. Adorno: music is never neutral. It carries the history, institutions and conventions it was made in, and an education toward autonomy means learning to question them rather than simply reproduce them. In lessons, students ask where a piece comes from, why it sounds the way it does and why they practise what they practise, and they learn to listen critically to their own playing.</p><p>Together they aim at a musician who is confident enough to keep going alone, and free enough to choose their own way.</p>'},
   {h:"In lessons",b:CH(["Score reading","Tablature","Chords","Harmony","Counterpoint","Arpeggios","Scales","Systematic technique","Body awareness","Sight-reading","Performance training","Ear training","Improvisation","Music history","Practice apps"])},
   {h:"Where",b:'<p>Guitar, electric guitar and ukulele at Musikschule Steinhausen. Online lessons on request.</p>'+A(SCH,"Profile at the music school")+'<p style="margin-top:10px">'+MAIL+'</p>'},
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
   {h:"Drafts",b:'<p>Full drafts are available by email.</p><p>'+MAIL+'</p>'}
  ]},
 {label:"Apps",inside:"inside the monitor",title:"Apps and tools",
  line:"Tools for practice at home, live electronics and analysis.",
  cards:[
   {h:"pitá · Capiva and Tactus",b:'<h4>Books and apps for music lessons</h4><p>Capiva, a guitar book with a companion app for children, and Tactus, home practice for guitar and singing for adults. Published by pitá.</p>'+Z("Enter pitá")},
   {h:"Sonograma",b:'<p>An electroacoustic live coding instrument for macOS: four tracks, autopilot, live visual projection and output for up to ten channels.</p><p style="color:var(--dim);font-size:12px">Requires Python 3.10+ and SuperCollider.</p>'+A("/sonograma/","Requirements and download")+A("/sonograma/demo/","Online visual demo")},
   {h:"Triad Analysis",b:'<p>Finds explicitly articulated triads in MusicXML scores. Runs in the browser; the score is not uploaded.</p>'+A("/triads/","Open the app")+A("/schoenberg-triads/","Datasets and code")}
  ]}
 ]};
SITE.de={
 ui:{sub:"Musiker · Musikpädagoge · Forscher",overview:"Übersicht",sections:"Bereiche",prev:"Voriger Bereich",next:"Nächster Bereich",back:"Zurück",on:"Ton · an",off:"Ton · aus",enter:"zum Eintreten klicken",write:"Nachricht schreiben"},
 lines:["Musiker, Musikpädagoge und Forscher.","Studium, Preise und Videos.","Elektroakustische Werke und improvisiertes Live Coding.","Selbstwirksamkeit und kritische Selbstreflexion.","Adorno, Schönberg, Kolonialität, Computation.","pitá (Capiva, Tactus), Sonograma, Triad Analysis."],
 sections:[
 {label:"Profil",inside:"im Kopf",title:"Lucas Correia Lima",
  line:"Musiker, Musikpädagoge und Forscher zwischen Musikpädagogik, kritischer Theorie, Kolonialität und computergestützter Musikanalyse.",
  cards:[
   {h:"Musiker",b:'<p>Klassischer Gitarrist, ausgebildet in Brasilien, Österreich und der Schweiz. Er komponiert auch elektroakustische Musik und spielt improvisiertes Live Coding in der elektroakustischen Musik.</p>'+G(1,"Konzert")+G(2,"Werke")},
   {h:"Musikpädagoge",b:'<p>Unterrichtet Gitarre und E-Gitarre an der Musikschule Steinhausen. Master in Musikpädagogik der Hochschule der Künste Bern. Er entwickelt Apps, damit seine Schülerinnen und Schüler zu Hause weiter üben können.</p>'+G(3,"Unterricht")+G(5,"Apps")},
   {h:"Forscher",b:'<p>Musikpädagogik, Kolonialität, Adorno, Schönberg und computergestützte Analyse.</p>'+G(4,"Forschung und Texte")},
   {h:"Kontakt",b:'<p>Für Anfragen zu Unterricht, Konzerten, Forschung oder Zusammenarbeit:</p><p>'+MAIL+'</p>'+K("Nachricht schreiben")+'<p style="color:var(--dim);font-size:12px;margin-top:14px">© Lucas Correia Lima da Silva</p>'}
  ]},
 {label:"Konzert",inside:"durch das Schallloch",title:"Klassische Gitarre",
  line:"Studium in Brasilien, Österreich und der Schweiz; Festivals und Wettbewerbe in ganz Südamerika.",
  cards:[
   {h:"Studium",b:'<ul><li>Bachelor in Musik<em>Universidade Federal do Rio Grande do Sul, Brasilien</em></li><li>Master in Performance<em>Mozarteum Salzburg, Österreich</em></li><li>Master in Musikpädagogik<em>Hochschule der Künste Bern, Schweiz</em></li></ul>'},
   {h:"Preise",b:'<ul><li>1. Preis<em>Internationaler Gitarrenwettbewerb Uruguay · 2015</em></li><li>3. Preis<em>Internationaler Gitarrenwettbewerb Peru · 2015</em></li><li>Guitar Coop Award<em>2017</em></li></ul><p style="margin-top:12px">Auftritte bei Festivals und Wettbewerben in ganz Südamerika.</p>'},
   {h:"Videos",b:'<ul><li>Gitarrenduo am Mozarteum<em>Albéniz und Falla · mit Chinnawat Themkumkwun · 2020</em>'+A(V1,"Ansehen")+'</li><li>Gitarrenauftritt<em>YouTube</em>'+A(V2,"Ansehen")+'</li><li>Gitarrenauftritt<em>YouTube</em>'+A(V3,"Ansehen")+'</li></ul>'}
  ]},
 {label:"Werke",inside:"in der Schallwelle",title:"Elektroakustische Werke",
  line:"Stücke aus historischen Archiven und Fragen der Kolonialität sowie Live Coding.",
  cards:[
   {h:"Fazendas",b:'<p>Über die Fahrt der Moravia von Montréal nach Santos im Jahr 1896.</p>'},
   {h:"Caduti in schiavitù",b:'<p>Über den Schiffbruch der Madonna di Montenero 1836 und das im Tessin gesammelte Lösegeld.</p>'},
   {h:"Elegie",b:'<p>Elektroakustisches Werk, 2020.</p>'+A(V4,"Ansehen")},
   {h:"Live-Coding-Improvisation",b:'<p>Improvisierte elektroakustische Performance: Er schreibt live Code mit Sonograma, seinem eigenen Live-Coding-Instrument für macOS, und formt Klang und Bild in Echtzeit, mit Ausgabe auf bis zu zehn Kanäle.</p>'+G(5,"Sonograma")}
  ]},
 {label:"Unterricht",inside:"in der Spirale",title:"Unterrichten",
  line:"Hören, Improvisieren und Musikgeschichte, hin zu Selbstwirksamkeit und kritischer Selbstreflexion.",
  cards:[
   {h:"Ansatz",b:'<h4>Lernen in Bewegung</h4><p>Im Unterricht kommen Hören, Spielen nach Gehör, Improvisieren, Lesen und die Geschichte der gespielten Musik zusammen. Technologie hält alles lebendig: Apps, die beim Spielen zuhören, Aufnahmen zum Vergleichen und ein Üben, das zwischen den Lektionen weitergeht.</p><p>Das Hören zieht sich durch alles: eine Melodie hören, eine Mitspielerin oder einen Mitspieler, eine Aufnahme und das eigene Spiel, und fragen, woher ein Stück kommt und warum es so klingt, wie es klingt.</p>'},
   {h:"Haltung",b:'<h4>Selbstwirksamkeit und kritische Selbstreflexion</h4><p>Die Selbstwirksamkeit geht auf den Psychologen Albert Bandura zurück: Menschen lernen und bleiben dran, wenn sie glauben, dass sie es schaffen können. Dieser Glaube wächst aus eigenen Erfolgserfahrungen, aus dem Beobachten ähnlicher Menschen, die es schaffen, und aus ehrlichem, ermutigendem Feedback. Im Musikunterricht ist das wichtig, weil das meiste Lernen allein zwischen den Lektionen stattfindet: Schülerinnen und Schüler üben, wenn sie darauf vertrauen, dass Üben wirkt. Darum kommt der Fortschritt in Schritten, die sie wirklich meistern können, sie spielen mit und für andere, und die Apps zeigen ihnen Tag für Tag, dass sie besser werden.</p><p>Die kritische Selbstreflexion stützt sich auf Theodor W. Adorno: Musik ist nie neutral. Sie trägt die Geschichte, die Institutionen und die Konventionen in sich, in denen sie entstanden ist, und eine Bildung zur Mündigkeit heisst, diese zu hinterfragen, statt sie einfach zu reproduzieren. Im Unterricht fragen die Lernenden, woher ein Stück kommt, warum es so klingt und warum sie üben, was sie üben, und sie lernen, ihr eigenes Spiel kritisch zu hören.</p><p>Zusammen zielen beide auf Musikerinnen und Musiker, die zuversichtlich genug sind, allein weiterzugehen, und frei genug, ihren eigenen Weg zu wählen.</p>'},
   {h:"Im Unterricht",b:CH(["Notenlesen","Tabulatur","Akkorde","Harmonielehre","Kontrapunkt","Arpeggien","Tonleitern","Systematische Technik","Körperwahrnehmung","Vom-Blatt-Spiel","Vorspieltraining","Gehörbildung","Improvisation","Musikgeschichte","Übe-Apps"])},
   {h:"Wo",b:'<p>Gitarre, E-Gitarre und Ukulele an der Musikschule Steinhausen. Online-Unterricht auf Anfrage.</p>'+A(SCH,"Profil an der Musikschule")+'<p style="margin-top:10px">'+MAIL+'</p>'},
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
   {h:"Entwürfe",b:'<p>Vollständige Entwürfe gibt es per E-Mail.</p><p>'+MAIL+'</p>'}
  ]},
 {label:"Apps",inside:"im Monitor",title:"Apps und Werkzeuge",
  line:"Werkzeuge für das Üben zu Hause, Live-Elektronik und Analyse.",
  cards:[
   {h:"pitá · Capiva und Tactus",b:'<h4>Bücher und Apps für den Musikunterricht</h4><p>Capiva, ein Gitarrenbuch mit Begleit-App für Kinder, und Tactus, Üben zu Hause für Gitarre und Gesang für Erwachsene. Erscheint bei pitá.</p>'+Z("pitá betreten")},
   {h:"Sonograma",b:'<p>Ein elektroakustisches Live-Coding-Instrument für macOS: vier Spuren, Autopilot, Live-Visualprojektion und Ausgabe auf bis zu zehn Kanäle.</p><p style="color:var(--dim);font-size:12px">Benötigt Python 3.10+ und SuperCollider.</p>'+A("/sonograma/","Voraussetzungen und Download")+A("/sonograma/demo/","Visuelle Online-Demo")},
   {h:"Triad Analysis",b:'<p>Findet ausdrücklich artikulierte Dreiklänge in MusicXML-Partituren. Läuft im Browser; die Partitur wird nicht hochgeladen.</p>'+A("/triads/","App öffnen")+A("/schoenberg-triads/","Datensätze und Code")}
  ]}
 ]};
SITE.it={
 ui:{sub:"Musicista · educatore musicale · ricercatore",overview:"Panoramica",sections:"Sezioni",prev:"Sezione precedente",next:"Sezione successiva",back:"Indietro",on:"Suono · sì",off:"Suono · no",enter:"clicca per entrare",write:"Scrivi un messaggio"},
 lines:["Musicista, educatore musicale e ricercatore.","Studi, premi e video.","Opere elettroacustiche e live coding improvvisato.","Autoefficacia e autoriflessione critica.","Adorno, Schönberg, colonialità, computazione.","pitá (Capiva, Tactus), Sonograma, Triad Analysis."],
 sections:[
 {label:"Profilo",inside:"dentro la testa",title:"Lucas Correia Lima",
  line:"Musicista, educatore musicale e ricercatore tra didattica musicale, teoria critica, colonialità e analisi musicale computazionale.",
  cards:[
   {h:"Musicista",b:'<p>Chitarrista classico formato in Brasile, Austria e Svizzera. Compone anche musica elettroacustica ed esegue live coding improvvisato nella musica elettroacustica.</p>'+G(1,"Concerti")+G(2,"Opere")},
   {h:"Educatore musicale",b:'<p>Insegna chitarra e chitarra elettrica alla Musikschule Steinhausen. Master in Pedagogia musicale alla Hochschule der Künste Bern. Sviluppa app perché i suoi studenti possano continuare a esercitarsi a casa.</p>'+G(3,"Didattica")+G(5,"App")},
   {h:"Ricercatore",b:'<p>Didattica musicale, colonialità, Adorno, Schönberg e analisi computazionale.</p>'+G(4,"Ricerca e testi")},
   {h:"Contatti",b:'<p>Per richieste su lezioni, concerti, ricerca o collaborazioni:</p><p>'+MAIL+'</p>'+K("Scrivi un messaggio")+'<p style="color:var(--dim);font-size:12px;margin-top:14px">© Lucas Correia Lima da Silva</p>'}
  ]},
 {label:"Concerti",inside:"attraverso la buca",title:"Chitarra classica",
  line:"Studi in Brasile, Austria e Svizzera; festival e concorsi in tutto il Sud America.",
  cards:[
   {h:"Studi",b:'<ul><li>Laurea triennale in Musica<em>Universidade Federal do Rio Grande do Sul, Brasile</em></li><li>Master in Performance<em>Mozarteum Salisburgo, Austria</em></li><li>Master in Pedagogia musicale<em>Hochschule der Künste Bern, Svizzera</em></li></ul>'},
   {h:"Premi",b:'<ul><li>1° premio<em>Concorso internazionale di chitarra dell’Uruguay · 2015</em></li><li>3° premio<em>Concorso internazionale di chitarra del Perù · 2015</em></li><li>Guitar Coop Award<em>2017</em></li></ul><p style="margin-top:12px">Partecipazioni a festival e concorsi in tutto il Sud America.</p>'},
   {h:"Video",b:'<ul><li>Duo di chitarre al Mozarteum<em>Albéniz e Falla · con Chinnawat Themkumkwun · 2020</em>'+A(V1,"Guarda")+'</li><li>Esecuzione alla chitarra<em>YouTube</em>'+A(V2,"Guarda")+'</li><li>Esecuzione alla chitarra<em>YouTube</em>'+A(V3,"Guarda")+'</li></ul>'}
  ]},
 {label:"Opere",inside:"dentro l’onda sonora",title:"Opere elettroacustiche",
  line:"Brani nati da archivi storici e da questioni di colonialità, e live coding.",
  cards:[
   {h:"Fazendas",b:'<p>Sul viaggio della Moravia da Montréal a Santos nel 1896.</p>'},
   {h:"Caduti in schiavitù",b:'<p>Sul naufragio della Madonna di Montenero nel 1836 e sul riscatto raccolto in Ticino.</p>'},
   {h:"Elegie",b:'<p>Opera elettroacustica, 2020.</p>'+A(V4,"Guarda")},
   {h:"Improvvisazione con live coding",b:'<p>Performance elettroacustica improvvisata: scrive il codice dal vivo con Sonograma, il suo strumento di live coding per macOS, plasmando suono e immagini in tempo reale, con uscita fino a dieci canali.</p>'+G(5,"Sonograma")}
  ]},
 {label:"Didattica",inside:"dentro la spirale",title:"Insegnamento",
  line:"Ascolto, improvvisazione e storia della musica, verso l’autoefficacia e l’autoriflessione critica.",
  cards:[
   {h:"Approccio",b:'<h4>Un apprendimento in movimento</h4><p>Le lezioni uniscono ascolto, suonare a orecchio, improvvisare, leggere e la storia della musica che si suona. La tecnologia lo rende dinamico: app che ascoltano mentre gli studenti suonano, registrazioni con cui confrontarsi e uno studio che continua tra una lezione e l’altra.</p><p>L’ascolto attraversa tutto: sentire una melodia, un altro musicista, una registrazione e il proprio suonare, e chiedersi da dove viene un brano e perché suona così.</p>'},
   {h:"Filosofia",b:'<h4>Autoefficacia e autoriflessione critica</h4><p>L’autoefficacia viene dallo psicologo Albert Bandura: le persone imparano e perseverano quando credono di potercela fare, e questa convinzione cresce dalle proprie esperienze di padronanza, dal vedere riuscire persone simili a loro e da un riscontro onesto e incoraggiante. Conta nelle lezioni di musica perché la maggior parte dell’apprendimento avviene da soli, tra una lezione e l’altra: gli studenti si esercitano quando si fidano del fatto che esercitarsi funziona. Per questo i progressi arrivano a passi che possono davvero padroneggiare, si suona con e per gli altri, e le app mostrano giorno dopo giorno che stanno migliorando.</p><p>L’autoriflessione critica si ispira a Theodor W. Adorno: la musica non è mai neutrale. Porta con sé la storia, le istituzioni e le convenzioni in cui è nata, e un’educazione all’autonomia significa imparare a metterle in discussione invece di limitarsi a riprodurle. A lezione gli studenti si chiedono da dove viene un brano, perché suona così e perché studiano ciò che studiano, e imparano ad ascoltare criticamente il proprio suonare.</p><p>Insieme mirano a un musicista abbastanza sicuro da proseguire da solo e abbastanza libero da scegliere la propria strada.</p>'},
   {h:"A lezione",b:CH(["Lettura della partitura","Intavolatura","Accordi","Armonia","Contrappunto","Arpeggi","Scale","Tecnica sistematica","Consapevolezza del corpo","Lettura a prima vista","Allenamento all’esecuzione","Educazione dell’orecchio","Improvvisazione","Storia della musica","App per studiare"])},
   {h:"Dove",b:'<p>Chitarra, chitarra elettrica e ukulele alla Musikschule Steinhausen. Lezioni online su richiesta.</p>'+A(SCH,"Profilo alla scuola di musica")+'<p style="margin-top:10px">'+MAIL+'</p>'},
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
   {h:"Bozze",b:'<p>Le bozze complete sono disponibili via e-mail.</p><p>'+MAIL+'</p>'}
  ]},
 {label:"App",inside:"dentro il monitor",title:"App e strumenti",
  line:"Strumenti per studiare a casa, elettronica dal vivo e analisi.",
  cards:[
   {h:"pitá · Capiva e Tactus",b:'<h4>Libri e app per le lezioni di musica</h4><p>Capiva, un libro per chitarra con app per bambini, e Tactus, studio a casa per chitarra e canto per adulti. Pubblicati da pitá.</p>'+Z("Entra in pitá")},
   {h:"Sonograma",b:'<p>Uno strumento di live coding elettroacustico per macOS: quattro tracce, autopilota, proiezione visiva dal vivo e uscita fino a dieci canali.</p><p style="color:var(--dim);font-size:12px">Richiede Python 3.10+ e SuperCollider.</p>'+A("/sonograma/","Requisiti e download")+A("/sonograma/demo/","Demo visiva online")},
   {h:"Triad Analysis",b:'<p>Trova le triadi articolate esplicitamente nelle partiture MusicXML. Funziona nel browser; la partitura non viene caricata.</p>'+A("/triads/","Apri l’app")+A("/schoenberg-triads/","Dataset e codice")}
  ]}
 ]};
SITE.pt={
 ui:{sub:"Músico · educador musical · pesquisador",overview:"Visão geral",sections:"Seções",prev:"Seção anterior",next:"Próxima seção",back:"Voltar",on:"Som · ligado",off:"Som · desligado",enter:"clique para entrar",write:"Escrever uma mensagem"},
 lines:["Músico, educador musical e pesquisador.","Formação, prêmios e vídeos.","Obras eletroacústicas e live coding improvisado.","Autoeficácia e autorreflexão crítica.","Adorno, Schoenberg, colonialidade, computação.","pitá (Capiva, Tactus), Sonograma, Triad Analysis."],
 sections:[
 {label:"Perfil",inside:"dentro da cabeça",title:"Lucas Correia Lima",
  line:"Músico, educador musical e pesquisador, entre educação musical, teoria crítica, colonialidade e análise musical computacional.",
  cards:[
   {h:"Músico",b:'<p>Violonista clássico formado no Brasil, na Áustria e na Suíça. Também compõe música eletroacústica e faz live coding improvisado na música eletroacústica.</p>'+G(1,"Performance")+G(2,"Obras")},
   {h:"Educador musical",b:'<p>Ensina violão e guitarra elétrica na Musikschule Steinhausen. Mestre em Pedagogia da Música pela Hochschule der Künste Bern. Desenvolve apps para que seus alunos continuem estudando em casa.</p>'+G(3,"Ensino")+G(5,"Apps")},
   {h:"Pesquisador",b:'<p>Educação musical, colonialidade, Adorno, Schoenberg e análise computacional.</p>'+G(4,"Pesquisa e textos")},
   {h:"Contato",b:'<p>Para consultas sobre aulas, apresentações, pesquisa ou colaboração:</p><p>'+MAIL+'</p>'+K("Escrever uma mensagem")+'<p style="color:var(--dim);font-size:12px;margin-top:14px">© Lucas Correia Lima da Silva</p>'}
  ]},
 {label:"Performance",inside:"pela boca do violão",title:"Violão clássico",
  line:"Estudos no Brasil, na Áustria e na Suíça; festivais e concursos por toda a América do Sul.",
  cards:[
   {h:"Formação",b:'<ul><li>Bacharelado em Música<em>Universidade Federal do Rio Grande do Sul, Brasil</em></li><li>Mestrado em Performance<em>Mozarteum Salzburg, Áustria</em></li><li>Mestrado em Pedagogia da Música<em>Hochschule der Künste Bern, Suíça</em></li></ul>'},
   {h:"Prêmios",b:'<ul><li>1º prêmio<em>Concurso Internacional de Violão do Uruguai · 2015</em></li><li>3º prêmio<em>Concurso Internacional de Violão do Peru · 2015</em></li><li>Guitar Coop Award<em>2017</em></li></ul><p style="margin-top:12px">Participações em festivais e concursos por toda a América do Sul.</p>'},
   {h:"Vídeos",b:'<ul><li>Duo de violões no Mozarteum<em>Albéniz e Falla · com Chinnawat Themkumkwun · 2020</em>'+A(V1,"Assistir")+'</li><li>Apresentação de violão<em>YouTube</em>'+A(V2,"Assistir")+'</li><li>Apresentação de violão<em>YouTube</em>'+A(V3,"Assistir")+'</li></ul>'}
  ]},
 {label:"Obras",inside:"dentro da onda sonora",title:"Obras eletroacústicas",
  line:"Peças feitas a partir de arquivos históricos e de questões de colonialidade, e live coding.",
  cards:[
   {h:"Fazendas",b:'<p>Sobre a viagem do Moravia de Montreal a Santos, em 1896.</p>'},
   {h:"Caduti in schiavitù",b:'<p>Sobre o naufrágio da Madonna di Montenero, em 1836, e o resgate arrecadado no Ticino.</p>'},
   {h:"Elegie",b:'<p>Obra eletroacústica, 2020.</p>'+A(V4,"Assistir")},
   {h:"Improvisação com live coding",b:'<p>Performance eletroacústica improvisada: ele escreve código ao vivo com o Sonograma, seu próprio instrumento de live coding para macOS, moldando som e imagem em tempo real, com saída de até dez canais.</p>'+G(5,"Sonograma")}
  ]},
 {label:"Ensino",inside:"dentro da espiral",title:"Ensino",
  line:"Escuta, improvisação e história da música, rumo à autoeficácia e à autorreflexão crítica.",
  cards:[
   {h:"Abordagem",b:'<h4>Aprender em movimento</h4><p>As aulas reúnem escuta, tocar de ouvido, improvisar, ler e a história da música que está sendo tocada. A tecnologia mantém tudo dinâmico: apps que ouvem enquanto o aluno toca, gravações para comparar e um estudo que continua entre as aulas.</p><p>A escuta atravessa tudo: ouvir uma melodia, outro músico, uma gravação e o próprio jeito de tocar, e perguntar de onde vem uma peça e por que ela soa como soa.</p>'},
   {h:"Filosofia",b:'<h4>Autoeficácia e autorreflexão crítica</h4><p>A autoeficácia vem do psicólogo Albert Bandura: as pessoas aprendem e persistem quando acreditam que podem ter sucesso, e essa crença cresce a partir das próprias experiências de domínio, de ver pessoas parecidas com elas conseguirem e de um retorno honesto e encorajador. Isso importa nas aulas de música porque quase todo o aprendizado acontece sozinho, entre as aulas: o aluno estuda quando confia que estudar funciona. Por isso o progresso vem em passos que ele consegue de fato dominar, ele toca com e para outras pessoas, e os apps mostram, dia após dia, que ele está melhorando.</p><p>A autorreflexão crítica se apoia em Theodor W. Adorno: a música nunca é neutra. Ela carrega a história, as instituições e as convenções em que foi feita, e uma educação para a autonomia significa aprender a questioná-las, e não apenas reproduzi-las. Nas aulas, os alunos perguntam de onde vem uma peça, por que ela soa assim e por que estudam o que estudam, e aprendem a ouvir criticamente o próprio jeito de tocar.</p><p>Juntas, elas buscam um músico confiante o bastante para seguir sozinho e livre o bastante para escolher o próprio caminho.</p>'},
   {h:"Nas aulas",b:CH(["Leitura de partitura","Tablatura","Acordes","Harmonia","Contraponto","Arpejos","Escalas","Técnica sistemática","Consciência corporal","Leitura à primeira vista","Preparação para apresentações","Percepção musical","Improvisação","História da música","Apps de estudo"])},
   {h:"Onde",b:'<p>Violão, guitarra elétrica e ukulele na Musikschule Steinhausen. Aulas on-line sob consulta.</p>'+A(SCH,"Perfil na escola de música")+'<p style="margin-top:10px">'+MAIL+'</p>'},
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
   {h:"Rascunhos",b:'<p>Os rascunhos completos estão disponíveis por e-mail.</p><p>'+MAIL+'</p>'}
  ]},
 {label:"Apps",inside:"dentro do monitor",title:"Apps e ferramentas",
  line:"Ferramentas para estudar em casa, eletrônica ao vivo e análise.",
  cards:[
   {h:"pitá · Capiva e Tactus",b:'<h4>Livros e apps para aulas de música</h4><p>Capiva, um livro de violão com app para crianças, e Tactus, estudo em casa de violão e canto para adultos. Publicados pela pitá.</p>'+Z("Entrar na pitá")},
   {h:"Sonograma",b:'<p>Um instrumento de live coding eletroacústico para macOS: quatro trilhas, piloto automático, projeção visual ao vivo e saída de até dez canais.</p><p style="color:var(--dim);font-size:12px">Requer Python 3.10+ e SuperCollider.</p>'+A("/sonograma/","Requisitos e download")+A("/sonograma/demo/","Demonstração visual on-line")},
   {h:"Triad Analysis",b:'<p>Encontra tríades articuladas explicitamente em partituras MusicXML. Roda no navegador; a partitura não é enviada.</p>'+A("/triads/","Abrir o app")+A("/schoenberg-triads/","Conjuntos de dados e código")}
  ]}
 ]};
  var KEYS = ["profile", "performance", "works", "education", "research", "apps"];
  Object.keys(SITE).forEach(function (l) { SITE[l].sections.forEach(function (s, i) { s.key = KEYS[i]; s.num = "0" + (i + 1); }); });
  window.SITE = SITE;
})();
