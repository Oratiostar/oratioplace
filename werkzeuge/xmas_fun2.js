// Weihnachtswelt – Mitmach-Spiele Teil 2: Typ-Test, Emoji-Rätsel, Glücksrad, Schneekugel.
(function(){
"use strict";
var XM = window.XM, I = XM.I, L = XM.L, $ = XM.$, $$ = XM.$$, esc = XM.esc, TH = XM.themes, FONT = XM.FONT;
function reg(t){ XM.tools.push(t); }
var D = function(de, fr){ return [de, fr]; };
function lget(k){ try { return localStorage.getItem(k); } catch (e) { return null; } }
function lset(k, v){ try { localStorage.setItem(k, v); } catch (e) {} }
function more(){ return '<p class="fx-more"><a class="btn" href="#/">' + L("Mehr Spiele in der Weihnachtswelt →", "Plus de jeux dans le monde de Noël →") + '</a></p>'; }
function rr(ctx, x, y, w, h, r){ ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }

/* ---------- Weihnachtstyp-Test ---------- */
var TYPEN = [
  ["🍪", D("Der Plätzchen-Dealer", "Le dealer de biscuits"), D("Du backst für das halbe Viertel und sagst, es seien „nur ein paar“.", "Tu cuisines pour la moitié du quartier et tu dis que ce ne sont que « quelques-uns »."), "kerzen"],
  ["💡", D("Der Lichterketten-Architekt", "L'architecte des guirlandes"), D("Dein Haus sieht man vom Weltall aus. Die Nachbarn haben gemischte Gefühle.", "On voit ta maison depuis l'espace. Les voisins ont des sentiments mitigés."), "lichter"],
  ["🏃", D("Der Last-Minute-Held", "Le héros du dernier moment"), D("Am 24. um 15:50 Uhr wirst du plötzlich zum schnellsten Menschen der Stadt.", "Le 24 à 15 h 50, tu deviens soudain la personne la plus rapide de la ville."), "gold"],
  ["🛋️", D("Der Sofa-Zen-Meister", "Le maître zen du canapé"), D("Du hast Weihnachten verstanden: Decke, Tee, Ruhe. Mehr braucht es nicht.", "Tu as tout compris à Noël : plaid, thé, calme. Il n'en faut pas plus."), "nordlicht"],
  ["📋", D("Der Wichtel-Chef", "Le chef des lutins"), D("Es gibt eine Liste. Und eine Liste für die Liste. Alles läuft nach Plan.", "Il y a une liste. Et une liste de la liste. Tout se passe comme prévu."), "wald"],
  ["🧣", D("Der Grinch mit Herz", "Le Grinch au grand cœur"), D("Du tust genervt, aber heimlich singst du jedes Lied mit.", "Tu fais semblant d'être agacé, mais tu chantes tous les chants en cachette."), "schnee"]
];
var TQ = [
  [D("Wann kaufst du die Geschenke?", "Quand achètes-tu les cadeaux ?"), [[D("Schon im Sommer. Ich bin vorbereitet.", "Dès l'été. Je suis prêt."), 4], [D("Im November, entspannt online.", "En novembre, tranquillement en ligne."), 3], [D("Am 23. – der Adrenalinkick!", "Le 23 – la montée d'adrénaline !"), 2], [D("Ich backe oder bastle alles selbst.", "Je fais tout moi-même : pâtisserie, bricolage."), 0]]],
  [D("Dein liebstes Weihnachtsgeräusch?", "Ton bruit de Noël préféré ?"), [[D("Der Ofen-Timer, der „fertig“ piept", "Le minuteur du four qui sonne « prêt »"), 0], [D("Das Klick, wenn die Lichterkette angeht", "Le clic quand la guirlande s'allume"), 1], [D("Das Rascheln von Geschenkpapier", "Le froissement du papier cadeau"), 2], [D("Stille – und Kerzen, die knistern", "Le silence – et les bougies qui crépitent"), 3]]],
  [D("Dein Zuhause am 1. Advent:", "Chez toi, le premier dimanche de l'Avent :"), [[D("Jedes Fenster blinkt und leuchtet", "Chaque fenêtre clignote et brille"), 1], [D("Ein Kranz, eine Kerze, fertig", "Une couronne, une bougie, c'est tout"), 3], [D("Überall Mehl und Zimtduft", "De la farine partout et une odeur de cannelle"), 0], [D("Der Plan hängt am Kühlschrank", "Le planning est sur le frigo"), 4]]],
  [D("Beim Wichteln bekommst du Socken. Dein Gesicht?", "Au Secret Santa, tu reçois des chaussettes. Ta tête ?"), [[D("Strahlend – ich liebe Socken!", "Radieux – j'adore les chaussettes !"), 3], [D("Freundlich lächeln, innerlich seufzen", "Sourire poliment, soupirer intérieurement"), 5], [D("Ich verpacke sie neu und gebe sie weiter", "Je les remballe et je les offre à quelqu'un d'autre"), 2], [D("Ich bedanke mich mit Keksen", "Je remercie avec des biscuits"), 0]]],
  [D("Heiligabend, 17 Uhr: Wo bist du?", "Veille de Noël, 17 h : où es-tu ?"), [[D("Noch im Laden, Schlange an der Kasse", "Encore au magasin, dans la file à la caisse"), 2], [D("Fertig, alles sitzt, Tisch gedeckt", "Prêt, tout est en place, la table est mise"), 4], [D("Auf dem Sofa, mit Tee", "Sur le canapé, avec un thé"), 3], [D("Auf der Leiter, letzte Lichter aufhängen", "Sur l'échelle, j'accroche les dernières lumières"), 1]]],
  [D("Weihnachtsmusik bei dir?", "La musique de Noël chez toi ?"), [[D("Ab dem 1. November, ohne Pause", "Dès le 1er novembre, sans pause"), 1], [D("Nur Klassiker – heimlich mitsingen", "Seulement les classiques – et je chante en cachette"), 5], [D("Leise im Hintergrund beim Backen", "Doucement en fond sonore quand je fais de la pâtisserie"), 0], [D("Eine perfekt sortierte Playlist", "Une playlist parfaitement triée"), 4]]]
];
function typDraw(i){
  return function(ctx, W, H, t){
    var T = TYPEN[i], th = TH[T[3]];
    XM.goldStar(ctx, W / 2, 40, 13, th.acc);
    ctx.fillStyle = th.sub; XM.fit(ctx, L("Dein Weihnachtstyp", "Ton type de Noël"), W / 2, 56, W - 80, 28, { max: 18, min: 12, weight: "700" });
    ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.font = "120px " + FONT; ctx.fillStyle = th.text; ctx.fillText(T[0], W / 2, 190 + Math.sin(t * 2) * 5);
    ctx.fillStyle = th.text; XM.fit(ctx, T[1][I], W / 2, 270, W - 60, 90, { max: 40, min: 20, weight: "800", lh: 1.15 });
    ctx.fillStyle = th.sub; XM.fit(ctx, T[2][I], W / 2, 372, W - 70, 120, { max: 22, min: 13, weight: "600", lh: 1.35 });
    XM.watermark(ctx, W, H, th);
  };
}
function typResult(host, i, own){
  host.innerHTML = '<div class="cvwrap"><canvas id="tyC"></canvas></div>' + (own ? '<div class="row" style="justify-content:center;margin:10px 0"><button class="btn" id="tyS">' + L("Als Bild speichern", "Enregistrer en image") + '</button><button class="btn" id="tyA">' + L("Nochmal testen", "Refaire le test") + '</button></div><div id="tyH"></div>' : '');
  var cv = XM.animate($("#tyC"), 540, 620, TYPEN[i][3], typDraw(i));
  if (own) { $("#tyS").onclick = function(){ cv.png(2, "weihnachtstyp"); }; $("#tyA").onclick = function(){ typ(host); }; $("#tyH").appendChild(XM.shareBar(function(){ return XM.link("typ", { t: i }); }, L("Ich bin: " + TYPEN[i][1][0] + " ! Welcher Weihnachtstyp bist du?", "Je suis : " + TYPEN[i][1][1] + " ! Et toi, quel type de Noël es-tu ?"))); XM.confetti(); }
}
function typ(host){
  var q = 0, pts = [0, 0, 0, 0, 0, 0], last = [];
  function show(){
    if (q >= TQ.length) {
      var mx = Math.max.apply(null, pts), c = []; pts.forEach(function(p, i){ if (p === mx) c.push(i); });
      var win = c.length === 1 ? c[0] : last.slice().reverse().filter(function(x){ return c.indexOf(x) > -1; })[0];
      return typResult(host, win, true);
    }
    var Q = TQ[q];
    host.innerHTML = '<div class="card qz"><div class="qn">' + L("Frage ", "Question ") + (q + 1) + ' / ' + TQ.length + '</div><h2>' + esc(Q[0][I]) + '</h2><div class="qo">' + Q[1].map(function(a, k){ return '<button class="btn" data-k="' + k + '">' + esc(a[0][I]) + '</button>'; }).join("") + '</div></div>';
    $$(".qo .btn", host).forEach(function(b){ b.onclick = function(){ var a = Q[1][+b.dataset.k]; pts[a[1]]++; last.push(a[1]); q++; show(); }; });
  }
  show();
}
XM.views.typ = function(host, d){
  var i = Math.max(0, Math.min(TYPEN.length - 1, d.t | 0));
  host.innerHTML = '<div class="vcard"><p class="vlead">' + L("Jemand hat dir seinen Weihnachtstyp geschickt", "Quelqu'un t'envoie son type de Noël") + '</p><div id="tyH"></div><p style="margin-top:14px"><a class="btn go" href="#/typ">' + L("Welcher Typ bist du? Jetzt testen", "Quel type es-tu ? Teste-toi") + '</a></p></div>';
  typResult($("#tyH"), i, false);
};
reg({ id: "typ", sym: "🔮", group: "spiel", name: D("Welcher Weihnachtstyp bist du?", "Quel type de Noël es-tu ?"), desc: D("Sechs schnelle Fragen – und du bekommst deinen Typ als Bild zum Teilen.", "Six questions rapides – et tu reçois ton type en image à partager."), build: typ });

/* ---------- Emoji-Rätsel ---------- */
var ER = [
  ["🏠👦🪤", D("Kevin – Allein zu Haus", "Maman, j'ai raté l'avion")], ["🟢😾🎄", D("Der Grinch", "Le Grinch")], ["❄️👸⛄", D("Die Eiskönigin", "La Reine des neiges")],
  ["🦌🔴👃", D("Rudolph mit der roten Nase", "Rudolphe, le renne au nez rouge")], ["🥜⚔️🐭", D("Der Nussknacker", "Casse-Noisette")], ["👻💰🎄", D("Eine Weihnachtsgeschichte", "Un chant de Noël")],
  ["🚂🎫❄️", D("Der Polarexpress", "Le Pôle Express")], ["🎶🛷🔔", D("Jingle Bells", "Jingle Bells")], ["🌲🎵🕯️", D("O Tannenbaum", "Mon beau sapin")],
  ["🤫🌙⭐", D("Stille Nacht", "Douce nuit")], ["🍷🔥🍊", D("Glühwein", "Vin chaud")], ["🍎🔥🧈", D("Bratapfel", "Pomme au four")],
  ["🌿🕯️🕯️🕯️🕯️", D("Adventskranz", "Couronne de l'Avent")], ["👴🧦🍫", D("Nikolaus", "Saint Nicolas")], ["👑👑👑⭐", D("Die Heiligen Drei Könige", "Les Rois mages")],
  ["🧀🔥🥔", D("Raclette", "Raclette")], ["🥂🕛🎆", D("Silvester", "Saint-Sylvestre")], ["🎄🍫🗓️", D("Adventskalender", "Calendrier de l'Avent")],
  ["🍪⭐🌰", D("Zimtsterne", "Étoiles à la cannelle")], ["🧤⛄🥕", D("Schneemann", "Bonhomme de neige")], ["🐑🌟👶", D("Krippe", "Crèche")], ["🍞🌰🍬", D("Christstollen", "Stollen de Noël")]
];
function emojiBuild(host, target){
  var N = 8, qs, idx, score, best = +(lget("xm_emoji") || 0);
  function start(){ qs = XM.shuffle(ER.map(function(x, i){ return i; })).slice(0, N); idx = 0; score = 0; show(); }
  function show(){
    if (idx >= N) {
      if (score > best) { best = score; lset("xm_emoji", score); }
      host.innerHTML = '<div class="card qz"><h2>' + score + ' / ' + N + '</h2><p class="vlead">' + (score >= 7 ? L("Rätselkönig:in!", "Roi ou reine des énigmes !") : score >= 5 ? L("Stark – fast alles erkannt", "Très fort – presque tout trouvé") : score >= 3 ? L("Solide Wichtel-Leistung", "Beau travail de lutin") : L("Zeit für Glühwein und Nachschlagen", "Il est temps de boire du vin chaud et de réviser")) + '</p>' + (target ? '<p>' + (score > target ? L("Du hast " + target + " geschlagen! 🎉", "Tu as battu " + target + " ! 🎉") : L("Zu schlagen: ", "À battre : ") + target) + '</p>' : '') + '<div class="row" style="justify-content:center"><button class="btn go" id="emA">' + L("Nochmal", "Rejouer") + '</button></div><div id="emS" style="margin-top:12px"></div></div>';
      if (score >= 6) XM.confetti();
      $("#emA").onclick = start; $("#emS").appendChild(XM.shareBar(function(){ return XM.link("emo", { s: score }); }, L("Ich habe " + score + " von " + N + " Weihnachts-Emoji-Rätseln gelöst. Schaffst du mehr?", "J'ai résolu " + score + " énigmes d'émojis de Noël sur " + N + ". Tu fais mieux ?"))); return;
    }
    var c = ER[qs[idx]], others = XM.shuffle(ER.filter(function(x, i){ return i !== qs[idx]; })).slice(0, 3), opts = XM.shuffle([c].concat(others));
    host.innerHTML = '<div class="card qz"><div class="qn">' + L("Rätsel ", "Énigme ") + (idx + 1) + ' / ' + N + '</div><div class="fx-emo">' + c[0] + '</div><p class="hint" style="text-align:center">' + L("Was ist gemeint?", "Qu'est-ce que c'est ?") + '</p><div class="qo">' + opts.map(function(o, k){ return '<button class="btn" data-k="' + k + '">' + esc(o[1][I]) + '</button>'; }).join("") + '</div><div class="qf" id="emF"></div></div>';
    $$(".qo .btn", host).forEach(function(b){ b.onclick = function(){
      var ok = opts[+b.dataset.k] === c; if (ok) score++;
      $$(".qo .btn", host).forEach(function(x){ x.disabled = true; if (opts[+x.dataset.k] === c) x.classList.add("good"); else if (x === b) x.classList.add("bad"); });
      $("#emF").innerHTML = '<b>' + (ok ? L("Richtig!", "Exact !") : L("Leider nicht.", "Pas tout à fait.")) + '</b><div class="row" style="margin-top:10px"><button class="btn go" id="emN">' + (idx + 1 < N ? L("Weiter", "Suivant") : L("Ergebnis", "Résultat")) + '</button></div>';
      $("#emN").onclick = function(){ idx++; show(); };
    }; });
  }
  start();
}
XM.views.emo = function(host, d){
  var s = Math.max(0, Math.min(8, d.s | 0));
  host.innerHTML = '<div class="vcard"><p class="vlead">' + L("Erkennst du mehr als " + s + " von 8?", "En reconnais-tu plus de " + s + " sur 8 ?") + '</p><div id="emH"></div>' + more() + '</div>';
  emojiBuild($("#emH"), s);
};
reg({ id: "emoji", sym: "🧩", group: "spiel", name: D("Emoji-Rätsel", "Énigmes en émojis"), desc: D("Welcher Film, welches Lied, welches Essen steckt hinter den Emojis? Acht Rätsel zum Mitraten.", "Quel film, quel chant, quel plat se cache derrière les émojis ? Huit énigmes à deviner."), build: function(h){ emojiBuild(h, 0); } });

/* ---------- Glücksrad ---------- */
var PRESETS = [
  ["auf", D("Aufgaben", "Tâches"), D("Du spülst|Du kochst den Tee|Du räumst das Papier auf|Du suchst die Musik aus|Du erzählst einen Witz|Du machst das Foto|Du bekommst eine Umarmung|Du darfst nichts tun", "Tu fais la vaisselle|Tu prépares le thé|Tu ranges le papier|Tu choisis la musique|Tu racontes une blague|Tu prends la photo|Tu reçois un câlin|Tu ne fais rien")],
  ["mut", D("Mutprobe", "Défi"), D("Sing ein Lied|Tanze 20 Sekunden|Imitiere ein Rentier|Sprich eine Minute wie der Weihnachtsmann|Sag ein Gedicht auf|Umarme den Baum|Mach ein Kompliment an alle|Du bist begnadigt", "Chante une chanson|Danse 20 secondes|Imite un renne|Parle une minute comme le Père Noël|Récite un poème|Fais un câlin au sapin|Fais un compliment à tous|Tu es gracié")],
  ["wun", D("Entscheidung", "Décision"), D("Pizza|Raclette|Fondue|Kartoffelsalat mit Würstchen|Ente|Gans", "Pizza|Raclette|Fondue|Salade de pommes de terre|Canard|Oie")]
];
var WC = ["#c4162b", "#1d7a47", "#b8590a", "#2b4fc4", "#8a2c91", "#0f7f86", "#b8307a", "#6b7a1c"];
function radBuild(host, init, shared){
  var W = 380, H = 400, S = { ang: 0, spin: false, opts: init.slice(), win: -1 };
  host.innerHTML = '<div class="xtwo"><div><div class="cvwrap"><canvas id="rdC"></canvas></div><div class="row" style="justify-content:center;margin:10px 0"><button class="btn go fx-big" id="rdG" type="button">' + L("Drehen!", "Tourne !") + '</button></div><div class="fx-info" id="rdR"></div></div>' +
    (shared ? '' : '<div class="card"><label class="l">' + L("Vorlage", "Modèle") + '</label><div id="rdP"></div><label class="l">' + L("Felder (eins pro Zeile, 2 bis 12)", "Cases (une par ligne, 2 à 12)") + '</label><textarea class="in" id="rdT" rows="9"></textarea><div id="rdS" style="margin-top:12px"></div></div>') + '</div>';
  function parse(){ var o = ($("#rdT") ? $("#rdT").value : S.opts.join("\n")).split("\n").map(function(x){ return XM.norm(x).slice(0, 40); }).filter(Boolean).slice(0, 12); if (o.length >= 2) S.opts = o; }
  function draw(ctx, w, h, t){
    var n = S.opts.length, cx = W / 2, cy = 215, R = 160, seg = 6.283185 / n;
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(S.ang);
    S.opts.forEach(function(o, i){
      ctx.fillStyle = WC[i % WC.length]; if (n % 8 && i === n - 1 && n % 2) ctx.fillStyle = "#555";
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, R, i * seg, (i + 1) * seg); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = 2; ctx.stroke();
      ctx.save(); ctx.rotate(i * seg + seg / 2); ctx.fillStyle = "#fff"; ctx.textAlign = "right"; ctx.textBaseline = "middle"; var fs = n > 8 ? 12 : 13; ctx.font = "700 " + fs + "px " + FONT;
      var ls = XM.wrap(ctx, o, R - 44); if (ls.length > 2) { ls = ls.slice(0, 2); ls[1] = ls[1].replace(/\s+\S*$/, "") + "…"; } ls.forEach(function(l, k){ ctx.fillText(l, R - 14, (k - (ls.length - 1) / 2) * (fs + 2)); });
      ctx.restore();
    });
    ctx.restore();
    ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(cx, cy, 20, 0, 6.3); ctx.fill(); XM.goldStar(ctx, cx, cy, 13, "#c4162b");
    ctx.lineWidth = 5; ctx.strokeStyle = "#ffd966"; ctx.beginPath(); ctx.arc(cx, cy, R + 3, 0, 6.3); ctx.stroke();
    ctx.fillStyle = "#ffd23f"; ctx.strokeStyle = "#7a5a00"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx - 14, cy - R - 26); ctx.lineTo(cx + 14, cy - R - 26); ctx.lineTo(cx, cy - R + 8); ctx.closePath(); ctx.fill(); ctx.stroke();
    XM.watermark(ctx, W, H, TH.sterne);
  }
  var cv = XM.animate($("#rdC"), W, H, "sterne", draw);
  function spin(){
    if (S.spin) return; parse(); var n = S.opts.length, seg = 6.283185 / n, total = (5 + Math.random() * 3) * 6.283185 + Math.random() * 6.283185, a0 = S.ang % 6.283185, t0 = performance.now(), dur = 4200 + Math.random() * 1200;
    S.spin = true; $("#rdG").disabled = true; $("#rdR").textContent = "";
    (function step(){
      var p = Math.min(1, (performance.now() - t0) / dur), e = 1 - Math.pow(1 - p, 3.2); S.ang = a0 + total * e;
      if (p < 1) return requestAnimationFrame(step);
      S.spin = false; $("#rdG").disabled = false;
      var rel = ((-Math.PI / 2 - S.ang) % 6.283185 + 6.283185 * 2) % 6.283185, k = Math.floor(rel / seg) % n; S.win = k;
      $("#rdR").innerHTML = '<b class="fx-win">' + esc(S.opts[k]) + '</b>'; XM.confetti();
    })();
  }
  $("#rdG").onclick = spin;
  if (!shared) {
    $("#rdT").value = S.opts.join("\n"); $("#rdT").oninput = function(){ parse(); };
    XM.chips($("#rdP"), PRESETS.map(function(p){ return [p[0], p[1][I]]; }), "", function(v){ var p = PRESETS.filter(function(x){ return x[0] === v; })[0]; $("#rdT").value = p[2][I].split("|").join("\n"); parse(); });
    $("#rdS").appendChild(XM.shareBar(function(){ parse(); return XM.link("rad", { o: S.opts }); }, L("Dreh mit mir am Glücksrad:", "Tourne la roue avec moi :")));
  }
}
function rad(host){ radBuild(host, PRESETS[0][2][I].split("|"), false); }
XM.views.rad = function(host, d){
  var o = (Array.isArray(d.o) ? d.o : []).map(function(x){ return XM.norm(String(x)).slice(0, 40); }).filter(Boolean).slice(0, 12); if (o.length < 2) o = PRESETS[0][2][I].split("|");
  host.innerHTML = '<div class="vcard"><p class="vlead">' + L("Dreh das Glücksrad!", "Tourne la roue !") + '</p><div id="rdH"></div><p style="margin-top:14px"><a class="btn go" href="#/rad">' + L("Eigenes Rad bauen", "Créer ma propre roue") + '</a></p></div>';
  radBuild($("#rdH"), o, true);
};
reg({ id: "rad", sym: "🎡", group: "spiel", name: D("Weihnachts-Glücksrad", "Roue de Noël"), desc: D("Wer spült? Wer fängt an? Eigene Felder eintippen, drehen – und das Rad per Link verschicken.", "Qui fait la vaisselle ? Qui commence ? Tape tes cases, tourne – et envoie la roue par lien."), build: rad });

/* ---------- Schneekugel ---------- */
var SC = [["huette", D("Hütte", "Chalet")], ["tanne", D("Tannen", "Sapins")], ["mann", D("Schneemann", "Bonhomme de neige")]];
function kugelBuild(host, o, shared){
  var W = 360, H = 440, cx = 180, cy = 190, R = 148, N = 150, fl = [], S = { n: o.n || "", sc: o.sc || "huette", lt: 0 };
  host.innerHTML = '<div class="xtwo"><div><div class="cvwrap tall"><canvas id="kgC" style="touch-action:none;cursor:grab"></canvas></div><div class="row" style="justify-content:center;margin:10px 0"><button class="btn go fx-big" id="kgK" type="button">' + L("Schütteln!", "Secoue !") + '</button></div><p class="hint" style="text-align:center">' + L("Tippe auf die Kugel, wische darüber – oder schüttle dein Handy.", "Touche la boule, glisse le doigt – ou secoue ton téléphone.") + '</p></div>' +
    (shared ? '' : '<div class="card"><label class="l">' + L("Name auf dem Sockel", "Prénom sur le socle") + '</label><input class="in" id="kgN" maxlength="18"><label class="l">' + L("Szene", "Scène") + '</label><div id="kgSc"></div><div id="kgSh" style="margin-top:12px"></div></div>') + '</div>';
  function ground(x){ return cy + 70 - 14 * Math.cos((x - cx) / 40); }
  for (var i = 0; i < N; i++) fl.push({ x: cx + (Math.random() - .5) * R * 1.6, y: cy - R + Math.random() * R * 1.6, vx: 0, vy: 0, r: 1.2 + Math.random() * 2.2, ph: Math.random() * 6, rest: false });
  function shake(f){ f = f || 1; fl.forEach(function(p){ p.rest = false; p.vx += (Math.random() - .5) * 420 * f; p.vy += -Math.random() * 380 * f; }); }
  function pine(ctx, x, y, s){ ctx.fillStyle = "#1f6b3d"; for (var k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(x, y - s * (1.4 + k * .55)); ctx.lineTo(x - s * (.9 - k * .2), y - s * k * .5); ctx.lineTo(x + s * (.9 - k * .2), y - s * k * .5); ctx.closePath(); ctx.fill(); ctx.fillStyle = "#f4f8ff"; ctx.beginPath(); ctx.moveTo(x, y - s * (1.4 + k * .55)); ctx.lineTo(x - s * .32, y - s * (1.0 + k * .55)); ctx.lineTo(x + s * .32, y - s * (1.0 + k * .55)); ctx.closePath(); ctx.fill(); ctx.fillStyle = "#2a8a4c"; } ctx.fillStyle = "#5a3a1a"; ctx.fillRect(x - 3, y + s * .9, 6, 10); }
  function scene(ctx, t){
    var gy = cy + 70;
    if (S.sc === "huette") {
      ctx.fillStyle = "#7a4a2a"; ctx.fillRect(cx - 40, gy - 52, 80, 52); ctx.fillStyle = "#b3202f"; ctx.beginPath(); ctx.moveTo(cx - 52, gy - 50); ctx.lineTo(cx, gy - 92); ctx.lineTo(cx + 52, gy - 50); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#f4f8ff"; ctx.beginPath(); ctx.moveTo(cx - 52, gy - 50); ctx.lineTo(cx, gy - 92); ctx.lineTo(cx + 52, gy - 50); ctx.lineTo(cx + 44, gy - 52); ctx.lineTo(cx, gy - 84); ctx.lineTo(cx - 44, gy - 52); ctx.closePath(); ctx.fill();
      var gl = .82 + Math.sin(t * 5) * .08; ctx.fillStyle = "rgba(255,200,90," + gl + ")"; ctx.fillRect(cx - 28, gy - 36, 20, 20); ctx.fillRect(cx + 10, gy - 36, 18, 36); ctx.fillStyle = "#7a4a2a"; ctx.fillRect(cx - 19, gy - 36, 2, 20);
      pine(ctx, cx - 82, gy + 4, 20); pine(ctx, cx + 84, gy + 2, 24);
    } else if (S.sc === "tanne") { pine(ctx, cx, gy + 6, 38); pine(ctx, cx - 62, gy + 4, 22); pine(ctx, cx + 62, gy + 4, 26); XM.goldStar(ctx, cx, gy - 69 - 38 * 1.4 + 12, 7, "#ffd23f"); }
    else {
      ctx.fillStyle = "#fff"; [[cx, gy - 18, 28], [cx, gy - 56, 21], [cx, gy - 86, 15]].forEach(function(c){ ctx.beginPath(); ctx.arc(c[0], c[1], c[2], 0, 6.3); ctx.fill(); });
      ctx.fillStyle = "#222"; ctx.beginPath(); ctx.arc(cx - 5, gy - 89, 1.8, 0, 6.3); ctx.arc(cx + 5, gy - 89, 1.8, 0, 6.3); ctx.fill(); ctx.fillStyle = "#f4802a"; ctx.beginPath(); ctx.moveTo(cx, gy - 85); ctx.lineTo(cx + 15, gy - 82); ctx.lineTo(cx, gy - 80); ctx.fill();
      ctx.fillStyle = "#c4162b"; ctx.fillRect(cx - 17, gy - 72, 34, 7); ctx.fillStyle = "#222"; ctx.fillRect(cx - 12, gy - 112, 24, 18); ctx.fillRect(cx - 18, gy - 96, 36, 4);
      pine(ctx, cx - 78, gy + 4, 22); pine(ctx, cx + 80, gy + 4, 20);
    }
  }
  function draw(ctx, w, h, t){
    var dt = Math.min(.05, Math.max(0, t - S.lt)); S.lt = t;
    ctx.fillStyle = "#6a3b1c"; ctx.beginPath(); ctx.moveTo(cx - 118, cy + 126); ctx.lineTo(cx + 118, cy + 126); ctx.lineTo(cx + 134, H - 30); ctx.lineTo(cx - 134, H - 30); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#8a4f26"; rr(ctx, cx - 140, H - 56, 280, 26, 8); ctx.fill();
    ctx.fillStyle = "#e8c36a"; rr(ctx, cx - 92, cy + 146, 184, 50, 8); ctx.fill(); ctx.fillStyle = "#4a2a10"; XM.fit(ctx, S.n || L("Frohe Weihnachten", "Joyeux Noël"), cx, cy + 148, 168, 46, { max: 26, min: 11, weight: "800" });
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.3); ctx.clip();
    var g = ctx.createLinearGradient(0, cy - R, 0, cy + R); g.addColorStop(0, "#0b1d3a"); g.addColorStop(1, "#3d6aa8"); ctx.fillStyle = g; ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
    ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.moveTo(cx - R, cy + R); for (var x = cx - R; x <= cx + R; x += 6) ctx.lineTo(x, ground(x)); ctx.lineTo(cx + R, cy + R); ctx.closePath(); ctx.fill();
    scene(ctx, t);
    fl.forEach(function(p){
      if (!p.rest) {
        p.vy += 55 * dt; p.vx *= 1 - 1.4 * dt; p.vy *= 1 - 1.4 * dt; if (p.vy > 24) p.vy = 24 + (p.vy - 24) * .9; p.x += (p.vx + Math.sin(t * 1.4 + p.ph) * 6) * dt; p.y += p.vy * dt;
        var gy2 = ground(p.x); if (p.y > gy2 - 1 && Math.hypot(p.vx, p.vy) < 60) { p.y = gy2 - 1; p.rest = true; p.vx = p.vy = 0; }
        else if (p.y > gy2 - 1) { p.y = gy2 - 1; p.vy *= -.3; }
        var dx = p.x - cx, dy = p.y - cy, d = Math.hypot(dx, dy); if (d > R - 5) { p.x = cx + dx / d * (R - 5); p.y = cy + dy / d * (R - 5); p.vx *= -.4; p.vy *= -.4; }
      }
      ctx.fillStyle = "rgba(255,255,255,.92)"; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.3); ctx.fill();
    });
    ctx.restore();
    ctx.lineWidth = 6; ctx.strokeStyle = "rgba(200,225,255,.55)"; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.3); ctx.stroke();
    ctx.lineWidth = 5; ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.beginPath(); ctx.arc(cx, cy, R - 12, 3.5, 4.3); ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.beginPath(); ctx.ellipse(cx - 70, cy - 82, 14, 28, -.7, 0, 6.3); ctx.fill();
    XM.watermark(ctx, W, H, TH.sterne);
  }
  var cv = XM.animate($("#kgC"), W, H, "sterne", draw), el = $("#kgC"), last = null;
  function p(e){ var r = el.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H]; }
  el.addEventListener("pointerdown", function(e){ last = p(e); try { el.setPointerCapture(e.pointerId); } catch (x) {} shake(.7); e.preventDefault(); });
  el.addEventListener("pointermove", function(e){ if (!last) return; var q = p(e), dx = q[0] - last[0], dy = q[1] - last[1]; last = q; fl.forEach(function(f){ f.rest = false; f.vx += dx * 7 + (Math.random() - .5) * 20; f.vy += dy * 7 - Math.random() * 10; }); });
  el.addEventListener("pointerup", function(){ last = null; }); el.addEventListener("pointercancel", function(){ last = null; });
  $("#kgK").onclick = function(){ shake(1); };
  var lastM = 0, dm = function(e){ if (!el.isConnected) return window.removeEventListener("devicemotion", dm); var a = e.accelerationIncludingGravity; if (!a) return; var m = Math.abs(a.x || 0) + Math.abs(a.y || 0) + Math.abs(a.z || 0); if (Math.abs(m - lastM) > 22) shake(1); lastM = m; };
  window.addEventListener("devicemotion", dm);
  if (!shared) {
    $("#kgN").oninput = function(){ S.n = XM.norm(this.value); };
    XM.chips($("#kgSc"), SC.map(function(s){ return [s[0], s[1][I]]; }), S.sc, function(v){ S.sc = v; shake(.5); });
    $("#kgSh").appendChild(XM.shareBar(function(){ return XM.link("kug", { n: S.n, sc: S.sc }); }, L("Eine Schneekugel für dich – schüttel sie!", "Une boule à neige pour toi – secoue-la !")));
  }
}
function kugel(host){ kugelBuild(host, { n: "", sc: "huette" }, false); }
XM.views.kug = function(host, d){
  host.innerHTML = '<div class="vcard"><p class="vlead">' + L("Eine Schneekugel für dich", "Une boule à neige pour toi") + '</p><div id="kgH"></div><p style="margin-top:14px"><a class="btn go" href="#/kugel">' + L("Eigene Schneekugel machen", "Faire ma propre boule à neige") + '</a></p></div>';
  kugelBuild($("#kgH"), { n: XM.norm(d.n || "").slice(0, 18), sc: /^(huette|tanne|mann)$/.test(d.sc) ? d.sc : "huette" }, true);
};
reg({ id: "kugel", sym: "☃️", group: "spiel", name: D("Digitale Schneekugel", "Boule à neige numérique"), desc: D("Schütteln, wischen, zuschauen, wie es schneit – mit deinem Namen auf dem Sockel. Zum Verschenken.", "Secoue, glisse, regarde la neige tomber – avec ton prénom sur le socle. À offrir."), build: kugel });

Object.assign(XM.COL, { typ: ["#5a3fb8", "#9a7cf0"], emoji: ["#b8590a", "#f0a020"], rad: ["#c4162b", "#f0527a"], kugel: ["#1f5fb8", "#4aa3f0"] });
})();
