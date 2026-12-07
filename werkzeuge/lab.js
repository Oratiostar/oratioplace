/* Oratio Lab – Werkstätten im Browser */
var LAB = (function(){
"use strict";
var fr = (window.WZ && WZ.lang === "fr");
function L(d, f){ return fr ? f : d; }
function $(s, r){ return (r || document).querySelector(s); }
function el(t, c, h){ var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
function sv(k){ try { return JSON.parse(localStorage.getItem("lab_" + k)); } catch(e){ return null; } }
function st(k, v){ try { localStorage.setItem("lab_" + k, JSON.stringify(v)); } catch(e){} }
function copy(txt, ta, done){
  function fb(){ ta.focus(); ta.select(); try { document.execCommand("copy"); } catch(e){} done(); }
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, fb); else fb();
}
function save(name, blob){ var a = el("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function(){ a.remove(); URL.revokeObjectURL(a.href); }, 500); }

var TABS = [
  ["start", "🏠", L("Start", "Accueil")],
  ["sim", "⚡", L("Schaltungen", "Circuits")],
  ["watch", "⌚", "Oratio Watch"],
  ["disp", "📺", L("Displays", "Écrans")],
  ["matrix", "🟦", L("LED-Matrix", "Matrice LED")],
  ["term", "💻", "Terminal"],
  ["klang", "🎚️", L("Klang", "Son")],
  ["game", "🎮", L("Spiel", "Jeu")]
];
var MODS = {}, cur = "", root, body;

var HERO = {
  start: ["🔬", "Oratio Lab", L("Probieren, bauen, kaputtmachen – ohne Risiko. Alles läuft live in deinem Browser.", "Essayer, construire, casser – sans risque. Tout tourne en direct dans ton navigateur."), "linear-gradient(135deg,#7a3cff,#12c2e9 62%,#2fe38a)"],
  sim: ["⚡", L("Schaltungs-Simulator", "Simulateur de circuits"), L("Bauteile verbinden, Strom und Spannung live sehen.", "Relie des composants, vois courant et tension en direct."), "linear-gradient(135deg,#ff8a00,#ff4f9a)"],
  watch: ["⌚", "Oratio Watch", L("Die Retro-LCD-Uhr zum Bedienen wie die echte Casio: Tasten mit Halten, Wecker, Stoppuhr, Timer, orange Licht – mit komplettem Code.", "La montre LCD rétro à utiliser comme la vraie Casio : touches avec maintien, alarmes, chronomètre, minuteur, lumière orange – avec le code complet."), "linear-gradient(135deg,#12c2e9,#2f7bff)"],
  disp: ["📺", L("Display-Werkstatt", "Atelier d’écrans"), L("Display wählen, darauf schreiben oder zeichnen – der Code entsteht dazu.", "Choisis un écran, écris ou dessine – le code est généré."), "linear-gradient(135deg,#2f7bff,#12c2e9)"],
  matrix: ["🟦", L("LED-Matrix-Maler", "Éditeur de matrice LED"), L("64×32 Pixel malen und als ESP32- oder Pi-Code exportieren.", "Dessine 64×32 pixels et exporte le code ESP32 ou Pi."), "linear-gradient(135deg,#7a3cff,#ff4f9a)"],
  term: ["💻", L("Terminal-Trainer", "Entraîneur de terminal"), L("Linux-Befehle üben – hier kann nichts kaputtgehen.", "Entraîne-toi aux commandes Linux – rien ne peut casser."), "linear-gradient(135deg,#1c2230,#2fe38a)"],
  klang: ["🎚️", L("Klang-Labor", "Labo sonore"), L("Mikrofon als Oszilloskop, Spektrum, Stimmgerät und ein Signalgenerator.", "Le micro comme oscilloscope, spectre, accordeur et générateur de signaux."), "linear-gradient(135deg,#7a52d6,#12c2e9)"],
  game: ["🎮", L("Mini-Spiele", "Mini-jeux"), L("Memory, Ohm-Quiz, Farbcode und Reaktionstest.", "Mémoire, quiz d’Ohm, code couleur et test de réaction."), "linear-gradient(135deg,#2fe38a,#ffd400)"]
};
var heroEl, crumbEl, backEl;
function start(){
  root = $("#lab");
  crumbEl = el("div", "crumb"); root.appendChild(crumbEl);
  heroEl = el("div", "lhero"); root.appendChild(heroEl);
  backEl = el("a", "lback", "← " + L("Zurück zu Oratio Lab", "Retour à Oratio Lab")); backEl.href = "#start"; backEl.hidden = true; root.appendChild(backEl);
  body = el("div"); root.appendChild(body);
  window.addEventListener("hashchange", route);
  route();
}
function route(){
  var h = location.hash.replace("#", "") || "start";
  if (h === "matrix") { dload(); DD.sel = "hub75"; location.replace("#disp"); return; }
  if (!MODS[h]) h = "start";
  if (MODS[cur] && MODS[cur].stop) MODS[cur].stop();
  cur = h; body.innerHTML = "";
  var hd = HERO[h];
  heroEl.style.display = h === "start" ? "none" : ""; heroEl.style.background = hd[3]; heroEl.className = "lhero" + (h === "start" ? "" : " small");
  heroEl.innerHTML = '<div class="lic">' + hd[0] + '</div><div><h1>' + hd[1] + '</h1><p>' + hd[2] + '</p></div>';
  crumbEl.innerHTML = '<a href="index.html">Oratio Place</a> › ' + (h === "start" ? "Oratio Lab" : '<a href="#start">Oratio Lab</a> › ' + hd[1]);
  backEl.hidden = h === "start";
  document.title = (h === "start" ? "Oratio Lab" : hd[1]) + " – Oratio Place";
  MODS[h].show(body);
  window.scrollTo(0, 0);
}

/* ---------- START (Oszilloskop-Hub) ---------- */
MODS.start = (function(){
  var raf = 0, tmr = 0, alive = false;
  var CH = [
    ["ic", "#2fe38a", L("Schaltungen", "Circuits"), L("Jedes Bauteil und jeder IC in einer echten Schaltung: Schaltplan, Erklärung und Oszilloskop – mit Schaltern, Tastern und Reglern zum Selbstprobieren. Dazu die Werkstatt zum Bauen eigener Schaltungen.", "Chaque composant et chaque CI dans un vrai circuit : schéma, explication et oscilloscope – avec interrupteurs, boutons et curseurs à essayer. Plus l’atelier pour construire ses propres circuits."), L("Fertig + Werkstatt", "Prêts + atelier"), "ic-lab.html", 9],
    ["sim", "#ffb000", L("Schaltungs-Simulator", "Simulateur de circuits"), L("Batterie, Widerstand, LED, Schalter, Messgeräte, Transistor. Zu viel Strom? Dann brennt etwas durch.", "Pile, résistance, LED, interrupteur, instruments, transistor. Trop de courant ? Quelque chose grille."), L("Überlast = Rauch", "Surcharge = fumée")],
    ["disp", "#3de6ff", L("Display-Werkstatt", "Atelier d’écrans"), L("17 Displays + LED-Matrix, 7 Boards: schreiben, zeichnen – der fertige Code entsteht mit Erklärung zu jeder Zeile.", "17 écrans + matrice LED, 7 cartes : écris, dessine – le code est généré, chaque ligne expliquée."), L("18 Displays", "18 écrans")],
    ["watch", "#6dffb0", "Oratio Watch", L("Die Retro-LCD-Uhr wie die echte Casio bedienen: Tasten A bis D und L (kurz und halten), Wecker, Stoppuhr, Timer, orange Licht, Energiesparen – und der komplette Arduino-Code für dein rundes Display.", "Utiliser la montre LCD rétro comme la vraie Casio : touches A à D et L (court et maintien), alarmes, chronomètre, minuteur, lumière orange, économie d’énergie – et le code Arduino complet pour ton écran rond."), "Live"],
    ["term", "#b6ff3d", L("Terminal-Trainer", "Entraîneur de terminal"), L("Ein Übungs-Terminal mit 10 Missionen. Hier kann nichts kaputtgehen.", "Un terminal d’entraînement avec 10 missions. Rien ne peut casser."), L("10 Missionen", "10 missions")],
    ["klang", "#ff6fb5", L("Klang-Labor", "Labo sonore"), L("Dein Mikrofon wird zum Oszilloskop: Wellen, Spektrum, Tonhöhe – plus Signalgenerator zum Hören.", "Ton micro devient un oscilloscope : ondes, spectre, hauteur – plus un générateur de signaux."), L("Mikrofon", "Micro")],
    ["game", "#b58cff", L("Mini-Spiele", "Mini-jeux"), L("LED-Memory, Ohm-Quiz, Farbcode und Reaktionstest – mit Highscore.", "Mémoire LED, quiz d’Ohm, code couleur et test de réaction – avec records."), "Highscore"]
  ];
  var JOKES = [
    L("Ich hab doch gesagt: nicht drücken.", "Je t’avais dit : ne pas appuyer."),
    L("Okay. Du magst Chaos.", "D’accord. Tu aimes le chaos."),
    L("Das Lab verzeiht. Immer wieder.", "Le labo pardonne. Toujours."),
    L("Funken sind gratis. Noch.", "Les étincelles sont gratuites. Pour l’instant."),
    L("Ab hier passiert nichts Neues. Wirklich.", "À partir d’ici rien de neuf. Vraiment.")
  ];
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  function show(b){
    var wrap = el("div", "lx");
    wrap.innerHTML =
      '<div class="lxh"><div><div class="lxk">' + L("OSZILLOSKOP · 7 KANÄLE", "OSCILLOSCOPE · 7 CANAUX") + '</div>' +
      '<h1 class="lxt" data-t="ORATIO LAB">ORATIO LAB</h1>' +
      '<p class="lxs0">' + L("Probieren, bauen, kaputtmachen – ohne Risiko. Alles läuft live in deinem Browser.", "Essayer, construire, casser – sans risque. Tout tourne en direct dans ton navigateur.") + '</p></div>' +
      '<button class="lxbad" type="button">⚠ ' + L("NICHT DRÜCKEN", "NE PAS APPUYER") + '</button></div>' +
      '<div class="lxscope"><canvas></canvas><span class="lxch">' + L("Wähle einen Kanal – das Signal passt sich an.", "Choisis un canal – le signal s’adapte.") + '</span></div>' +
      '<div class="lxlist"></div>' +
      '<div class="lxst"><span class="lxok">● SYS OK</span><span class="lxmsg"></span></div>' +
      '<p class="lxfoot">' + L("Alles läuft komplett in deinem Browser – nichts wird hochgeladen.", "Tout tourne entièrement dans ton navigateur – rien n’est envoyé.") + ' · <a href="index.html#/studio" style="color:#6dffb0">Tech Studio</a> · <a href="kurs.html" style="color:#6dffb0">Kursland</a></p>';
    b.appendChild(wrap);
    var list = $(".lxlist", wrap), strips = [], icos = [];
    CH.forEach(function(c, i){
      var a = el("a", "lxs", '<span class="n">CH' + (i + 1) + '</span><span class="ico"><canvas></canvas></span><span class="tx"><b>' + c[2] + '</b><i>' + c[3] + '</i></span><span class="tag">' + c[4] + '</span><span class="go">▶</span><span class="burn"></span>');
      a.href = c[5] || "#" + c[0]; a.style.setProperty("--c", c[1]); a.style.setProperty("--o", (i % 2 ? 26 : 0) + "px");
      list.appendChild(a); strips.push(a);
      var cv = $(".ico canvas", a); icos.push(cv);
    });
    var msg = $(".lxmsg", wrap), ok = $(".lxok", wrap), bad = $(".lxbad", wrap), title = $(".lxt", wrap);
    var sc = $(".lxscope canvas", wrap), sx = sc.getContext("2d"), hint = $(".lxch", wrap);
    var dpr = Math.min(2, window.devicePixelRatio || 1), W = 0, H = 0;
    function size(){
      W = sc.clientWidth || 600; H = sc.clientHeight || 150;
      sc.width = W * dpr; sc.height = H * dpr; sx.setTransform(dpr, 0, 0, dpr, 0, 0);
      icos.forEach(function(c){ c.width = 96 * dpr; c.height = 56 * dpr; c.getContext("2d").setTransform(dpr, 0, 0, dpr, 0, 0); });
    }
    size(); window.addEventListener("resize", size);

    var focus = 0, prev = 0, mix = 1, shock = 0, sparks = [], jk = 0, clicks = 0;
    function say(t, bad_){ msg.textContent = t; ok.textContent = bad_ ? "● FEHLER" : "● SYS OK"; ok.className = "lxok" + (bad_ ? " e" : ""); }
    say(L("Netz 50 Hz · 0 Byte hochgeladen", "Réseau 50 Hz · 0 octet envoyé"));
    function setFocus(i){ if (i === focus) return; prev = focus; focus = i; mix = 0; hint.style.color = CH[i][1]; hint.textContent = "CH" + (i + 1) + " · " + CH[i][2]; }
    strips.forEach(function(a, i){
      a.addEventListener("pointerenter", function(){ setFocus(i); });
      a.addEventListener("focus", function(){ setFocus(i); });
      a.addEventListener("pointerdown", function(){ setFocus(i); });
    });
    function wi(i){ return i === 0 ? 5 : i - 1; }
    function wave(k, x, t){
      switch (k){
        case 0: return Math.sin(x * .045 + t * 3);
        case 1: return Math.sin(x * .03 + t * 2) > 0 ? .8 : -.8;
        case 2: return ((x * .016 + t * .8) % 1) * 2 - 1;
        case 3: return (Math.floor(x / 20 + t * 3) % 5) / 2 - 1;
        case 4: return Math.sin(x * .6) * (Math.sin(x * .021 + t) > .55 ? 1 : .08);
        default: return (Math.sin(x * .05 + t * 2) * Math.sin(x * .013 - t) > 0 ? 1 : -1) * .7;
      }
    }
    function burn(i, quiet){
      var a = strips[i]; if (!a) return;
      a.classList.add("burnt"); shock = Math.max(shock, quiet ? .7 : 1);
      var yy = H / 2, n = 18;
      for (var k = 0; k < n; k++) sparks.push({ x: W * (.15 + Math.random() * .7), y: yy, vx: (Math.random() - .5) * 5, vy: -Math.random() * 4 - 1, l: 1, c: CH[i][1] });
      if (!quiet) say("CH" + (i + 1) + " " + L("durchgebrannt …", "grillé …"), true);
      setTimeout(function(){ a.classList.remove("burnt"); if (alive) say(L("CH", "CH") + (i + 1) + " " + L("repariert ✓", "réparé ✓")); }, quiet ? 900 : 2200);
    }
    function surprise(){
      if (!alive) return;
      var r = Math.random();
      if (r < .5) burn(Math.floor(Math.random() * CH.length));
      else if (r < .75) { title.classList.add("gl"); setTimeout(function(){ title.classList.remove("gl"); }, 700); say(L("Signal gestört – Kosmische Strahlung?", "Signal perturbé – rayon cosmique ?"), true); setTimeout(function(){ if (alive) say(L("Alles wieder ruhig.", "Tout est redevenu calme.")); }, 1800); }
      else { shock = 1.4; say(L("Netzspitze! Das Lab hält durch.", "Pic de tension ! Le labo tient.")); }
      tmr = setTimeout(surprise, 7000 + Math.random() * 8000);
    }
    bad.onclick = function(){
      say(JOKES[jk++ % JOKES.length], true); clicks++;
      wrap.classList.add("quake"); title.classList.add("gl");
      setTimeout(function(){ wrap.classList.remove("quake"); title.classList.remove("gl"); }, 1100);
      CH.forEach(function(c, i){ setTimeout(function(){ burn(i, true); }, i * 110); });
      shock = 2; if (navigator.vibrate) try { navigator.vibrate([40, 30, 60]); } catch(e){}
      bad.textContent = clicks > 2 ? "⚠ " + L("OKAY, NOCHMAL", "ALLEZ, ENCORE") : "⚠ " + L("NICHT NOCHMAL", "PAS ENCORE");
    };
    title.onclick = function(){ setFocus((focus + 1) % CH.length); };

    function icon(i, cv, t){ var type = CH[i][6] !== undefined ? CH[i][6] : i - 1;
      var c = cv.getContext("2d"), w = 96, h = 56, col = CH[i][1];
      c.clearRect(0, 0, w, h); c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 2; c.shadowColor = col; c.shadowBlur = 7; c.lineCap = "round";
      var d = new Date();
      if (type === 0){
        c.beginPath(); for (var x = 4; x <= 92; x += 2){ var y = h / 2 + Math.sin(x * .13 - t * 5) * 15; x === 4 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke();
        var dx = 4 + ((t * 40) % 88); c.beginPath(); c.arc(dx, h / 2 + Math.sin(dx * .13 - t * 5) * 15, 3.5, 0, 7); c.fill();
      } else if (type === 1){
        c.font = "bold 28px ui-monospace,Menlo,Consolas,monospace"; c.textAlign = "center"; c.textBaseline = "middle";
        var hh = ("0" + d.getHours()).slice(-2), mm = ("0" + d.getMinutes()).slice(-2);
        c.fillText(hh + (Math.floor(t * 2) % 2 ? " " : ":") + mm, w / 2, h / 2 + 1);
      } else if (type === 2){
        var cx = w / 2, cy = h / 2, r = 24;
        c.beginPath(); c.arc(cx, cy, r, 0, 7); c.stroke();
        function hand(a, l, lw){ c.lineWidth = lw; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.sin(a) * l, cy - Math.cos(a) * l); c.stroke(); }
        hand((d.getHours() % 12 + d.getMinutes() / 60) / 12 * 6.2832, 11, 3); hand(d.getMinutes() / 60 * 6.2832, 17, 2);
        c.strokeStyle = "#ff4f4f"; c.shadowColor = "#ff4f4f"; hand((d.getSeconds() + d.getMilliseconds() / 1000) / 60 * 6.2832, 20, 1);
      } else if (type === 9){
        var f = Math.floor(t * 8);
        for (var i = 0; i < 12; i++) for (var j = 0; j < 6; j++){
          var on = ((i + f) % 12 === j * 2 || (i * 7 + j * 3 + f) % 11 === 0);
          c.globalAlpha = on ? 1 : .16; c.fillRect(6 + i * 7.4, 4 + j * 8.4, 5, 5);
        } c.globalAlpha = 1;
      } else if (type === 3){
        c.font = "bold 15px ui-monospace,Menlo,Consolas,monospace"; c.textAlign = "left"; c.textBaseline = "middle";
        var s = "ls -la", k = Math.floor(t * 4) % 14, tx = "$ " + s.slice(0, Math.min(s.length, k));
        c.fillText(tx + (Math.floor(t * 3) % 2 ? "█" : ""), 6, h / 2);
      } else {
        var lit = Math.floor(t * 2.2) % 4, hs = [0, 120, 200, 300];
        for (var q = 0; q < 4; q++){
          c.fillStyle = "hsl(" + (hs[q] + 260) % 360 + ",90%,65%)"; c.shadowColor = c.fillStyle; c.globalAlpha = q === lit ? 1 : .2;
          c.fillRect(22 + (q % 2) * 28, 4 + Math.floor(q / 2) * 26, 22, 22);
        } c.globalAlpha = 1;
      }
    }
    var t0 = performance.now(), fcount = 0;
    function frame(now){
      if (!alive) return;
      var t = (now - t0) / 1000; fcount++;
      if (W < 10) size();
      if (mix < 1) mix = Math.min(1, mix + .04);
      sx.globalAlpha = 1; sx.fillStyle = "rgba(5,10,10,.3)"; sx.fillRect(0, 0, W, H);
      sx.strokeStyle = "rgba(109,255,176,.07)"; sx.lineWidth = 1; sx.beginPath();
      for (var gx = 0; gx <= W; gx += 40){ sx.moveTo(gx + .5, 0); sx.lineTo(gx + .5, H); }
      for (var gy = 0; gy <= H; gy += 30){ sx.moveTo(0, gy + .5); sx.lineTo(W, gy + .5); }
      sx.stroke();
      var col = CH[focus][1], mid = H / 2, amp = H * .32 * (1 + shock * .5);
      sx.lineWidth = 2.2; sx.strokeStyle = col; sx.shadowColor = col; sx.shadowBlur = 10; sx.beginPath();
      for (var x = 0; x <= W; x += 2){
        var v = wave(wi(prev), x, t) * (1 - mix) + wave(wi(focus), x, t) * mix;
        if (shock > .05) v += (Math.random() - .5) * shock * 1.3 * (Math.random() < .08 ? 3 : 1);
        v = Math.max(-1.4, Math.min(1.4, v));
        var y = mid - v * amp; x === 0 ? sx.moveTo(x, y) : sx.lineTo(x, y);
      } sx.stroke();
      sx.shadowBlur = 0; sx.globalAlpha = .28; sx.lineWidth = 1.2; sx.strokeStyle = "#ffffff"; sx.beginPath();
      for (var x2 = 0; x2 <= W; x2 += 3){ var y2 = mid - Math.sin(x2 * .02 + t) * 8; x2 === 0 ? sx.moveTo(x2, y2) : sx.lineTo(x2, y2); } sx.stroke(); sx.globalAlpha = 1;
      shock *= .965;
      for (var s = sparks.length - 1; s >= 0; s--){ var p = sparks[s]; p.x += p.vx; p.y += p.vy; p.vy += .22; p.l -= .018; if (p.l <= 0){ sparks.splice(s, 1); continue; } sx.fillStyle = p.c; sx.globalAlpha = p.l; sx.fillRect(p.x, p.y, 2.5, 2.5); } sx.globalAlpha = 1;
      if (fcount % 2 === 0) for (var i = 0; i < icos.length; i++) icon(i, icos[i], t);
      raf = requestAnimationFrame(frame);
    }
    alive = true;
    if (reduce){ for (var i = 0; i < icos.length; i++) icon(i, icos[i], 1); frame(performance.now()); alive = false; }
    else { raf = requestAnimationFrame(frame); tmr = setTimeout(surprise, 4500); }
    MODS.start._off = function(){ window.removeEventListener("resize", size); };
  }
  function stop(){ alive = false; cancelAnimationFrame(raf); clearTimeout(tmr); if (MODS.start._off) MODS.start._off(); }
  return { show: show, stop: stop };
})();

/* ---------- SIMULATOR ---------- */
var RVALS = [10, 22, 47, 100, 150, 220, 330, 470, 680, 1000, 2200, 4700, 10000, 47000, 100000];
var BVALS = [1.5, 3, 5, 9, 12];
var CVALS = [1e-6, 10e-6, 100e-6, 470e-6, 1000e-6, 4700e-6];
function fmtC(c){ return (c * 1e6) + " µF"; }
var LEDS = [["Rot", "Rouge", 1.9, "#ff2a2a"], ["Grün", "Vert", 2.1, "#2cff5a"], ["Gelb", "Jaune", 2.0, "#ffd400"], ["Blau", "Bleu", 3.0, "#2f8bff"], ["Weiß", "Blanc", 3.1, "#f4f7ff"]];
function fmtR(r){ return r >= 1000 ? (r / 1000) + " kΩ" : r + " Ω"; }
function fmtI(i){ i = Math.abs(i); return i < 1 ? (i * 1000).toFixed(i < 0.01 ? 2 : 1) + " mA" : i.toFixed(2) + " A"; }
function fmtU(u){ return u.toFixed(2) + " V"; }
var S = { comps: [], wires: [], sel: null, pend: null, id: 1, res: null, svg: null, drag: null, t: 0, speed: 0.02, pause: false, run: false };

function npins(c){ return c.type === "tr" ? 3 : 2; }
function pinPos(c, k){ if (c.type === "tr") return [c.x + (k === 0 ? -40 : 40), c.y + (k === 1 ? -24 : k === 2 ? 24 : 0)]; return [c.x + (k ? 40 : -40), c.y]; }
function findPin(id, k){ for (var i = 0; i < S.comps.length; i++) if (S.comps[i].id === id) return pinPos(S.comps[i], k); return null; }
function addComp(type, x, y){
  var c = { id: S.id++, type: type, x: x, y: y, val: type === "bat" ? 3 : type === "res" ? 5 : type === "cap" ? 2 : 0, on: true, burn: false, vc: 0 };
  S.comps.push(c); return c;
}
function snap(v){ return Math.round(v / 20) * 20; }
var BETA = 100;
function solve(dt){
  var comps = S.comps, parent = {};
  function key(id, k){ return id + ":" + k; }
  function f(a){ while (parent[a] !== a) { parent[a] = parent[parent[a]]; a = parent[a]; } return a; }
  comps.forEach(function(c){ for (var k = 0; k < npins(c); k++) parent[key(c.id, k)] = key(c.id, k); });
  S.wires.forEach(function(w){ if (parent[w.a] && parent[w.b]) { var x = f(w.a), y = f(w.b); if (x !== y) parent[x] = y; } });
  var idx = {}, n = 0;
  var bat = comps.filter(function(c){ return c.type === "bat"; })[0];
  var gnd = bat ? f(key(bat.id, 0)) : null;
  comps.forEach(function(c){ for (var k = 0; k < npins(c); k++) { var r = f(key(c.id, k)); if (r !== gnd && idx[r] === undefined) idx[r] = n++; } });
  var res = { v: {}, i: {}, aux: {} };
  if (!bat) { comps.forEach(function(c){ res.v[c.id] = 0; res.i[c.id] = 0; res.aux[c.id] = { ib: 0 }; }); return res; }
  function ni(c, k){ var r = f(key(c.id, k)); return r === gnd ? -1 : idx[r]; }
  var ledOn = {}, trS = {};
  var V = new Array(n).fill(0), iter, changed;
  function vv(i){ return i < 0 ? 0 : V[i]; }
  for (iter = 0; iter < 60; iter++) {
    var A = [], z = new Array(n).fill(0), r;
    for (r = 0; r < n; r++) { A.push(new Array(n).fill(0)); A[r][r] += 1e-9; }
    var gst = function(a, b, g){ if (a >= 0) A[a][a] += g; if (b >= 0) A[b][b] += g; if (a >= 0 && b >= 0) { A[a][b] -= g; A[b][a] -= g; } };
    var inj = function(a, i){ if (a >= 0) z[a] += i; };
    var ad = function(r2, c2, v){ if (r2 >= 0 && c2 >= 0) A[r2][c2] += v; };
    comps.forEach(function(c){
      var a = ni(c, 0), b = ni(c, 1);
      if (c.type === "bat") { var g = 5, Vb = BVALS[c.val]; gst(a, b, g); inj(b, Vb * g); inj(a, -Vb * g); }
      else if (c.type === "res") gst(a, b, c.burn ? 1e-9 : 1 / RVALS[c.val]);
      else if (c.type === "sw") gst(a, b, c.on ? 1000 : 1e-9);
      else if (c.type === "vm") gst(a, b, 1e-7);
      else if (c.type === "am") gst(a, b, 100);
      else if (c.type === "cap") { var gc = dt > 0 ? CVALS[c.val] / dt : 1e4; gst(a, b, gc); inj(a, gc * c.vc); inj(b, -gc * c.vc); }
      else if (c.type === "led") {
        if (c.burn) gst(a, b, 1e-9);
        else if (ledOn[c.id]) { var gd = 0.1, vf = LEDS[c.val][2]; gst(a, b, gd); inj(a, gd * vf); inj(b, -gd * vf); }
        else gst(a, b, 1e-9);
      }
      else if (c.type === "tr") {
        var B = a, C = b, E = ni(c, 2), s = c.burn ? 0 : (trS[c.id] || 0);
        if (s >= 1) {
          var gbe = 0.1, vbe = 0.7, kk = BETA * gbe;
          gst(B, E, gbe); inj(B, gbe * vbe); inj(E, -gbe * vbe);
          if (s === 1) { ad(C, B, kk); ad(C, E, -kk); ad(E, B, -kk); ad(E, E, kk); inj(C, kk * vbe); inj(E, -kk * vbe); }
          else gst(C, E, 0.2);
        }
      }
    });
    var M = A.map(function(row, i){ return row.concat([z[i]]); }), i, j, k;
    for (i = 0; i < n; i++) {
      var p = i;
      for (j = i + 1; j < n; j++) if (Math.abs(M[j][i]) > Math.abs(M[p][i])) p = j;
      var t = M[i]; M[i] = M[p]; M[p] = t;
      if (Math.abs(M[i][i]) < 1e-18) continue;
      for (j = i + 1; j < n; j++) { var fct = M[j][i] / M[i][i]; if (fct) for (k = i; k <= n; k++) M[j][k] -= fct * M[i][k]; }
    }
    for (i = n - 1; i >= 0; i--) { var sm = M[i][n]; for (j = i + 1; j < n; j++) sm -= M[i][j] * V[j]; V[i] = Math.abs(M[i][i]) < 1e-18 ? 0 : sm / M[i][i]; }
    changed = false;
    comps.forEach(function(c){
      if (c.burn) return;
      if (c.type === "led") {
        var va = vv(ni(c, 0)), vb = vv(ni(c, 1)), vf = LEDS[c.val][2], cu = (va - vb - vf) * 0.1;
        if (ledOn[c.id] && cu < 0) { ledOn[c.id] = false; changed = true; }
        else if (!ledOn[c.id] && va - vb > vf) { ledOn[c.id] = true; changed = true; }
      } else if (c.type === "tr") {
        var vB = vv(ni(c, 0)), vC = vv(ni(c, 1)), vE = vv(ni(c, 2)), s2 = trS[c.id] || 0, ib = 0.1 * (vB - vE - 0.7), ns = s2;
        if (s2 === 0) { if (vB - vE > 0.7) ns = 1; }
        else if (ib < 0) ns = 0;
        else if (s2 === 1 && vC - vE < 0.1) ns = 2;
        else if (s2 === 2 && (vC - vE) / 5 > BETA * ib * 1.0001) ns = 1;
        if (ns !== s2) { trS[c.id] = ns; changed = true; }
      }
    });
    if (!changed) break;
  }
  comps.forEach(function(c){
    var a = ni(c, 0), b = ni(c, 1), va = vv(a), vb = vv(b), u = va - vb, i = 0, ax = { ib: 0 };
    if (c.type === "bat") { u = vb - va; i = (BVALS[c.val] - u) * 5; }
    else if (c.type === "res") i = c.burn ? 0 : u / RVALS[c.val];
    else if (c.type === "sw") i = c.on ? u * 1000 : 0;
    else if (c.type === "vm") i = 0;
    else if (c.type === "am") i = u * 100;
    else if (c.type === "cap") i = (dt > 0 ? CVALS[c.val] / dt : 1e4) * (u - c.vc);
    else if (c.type === "led") i = (!c.burn && ledOn[c.id]) ? (u - LEDS[c.val][2]) * 0.1 : 0;
    else if (c.type === "tr") {
      var vE = vv(ni(c, 2)), s = c.burn ? 0 : (trS[c.id] || 0), ib = s ? Math.max(0, 0.1 * (va - vE - 0.7)) : 0;
      ax = { ib: ib, vbe: va - vE, state: s };
      u = vb - vE; i = s === 1 ? BETA * ib : s === 2 ? (vb - vE) / 5 : 0;
    }
    res.v[c.id] = u; res.i[c.id] = i; res.aux[c.id] = ax;
  });
  return res;
}
function evaluate(dt){
  dt = dt || 0;
  var burned = false, res, tries = 0;
  do {
    burned = false; res = solve(dt);
    S.comps.forEach(function(c){
      if (c.burn) return;
      if (c.type === "led" && res.i[c.id] > 0.04) { c.burn = true; burned = true; S.msg = L("💥 Eine LED ist durchgebrannt (über 40 mA)! Nimm einen größeren Vorwiderstand.", "💥 Une LED a grillé (plus de 40 mA) ! Prends une résistance plus grande."); }
      if (c.type === "res" && res.v[c.id] * res.i[c.id] > 0.25) { c.burn = true; burned = true; S.msg = L("💨 Ein Widerstand ist überhitzt (über 0,25 W) und raucht!", "💨 Une résistance a surchauffé (plus de 0,25 W) et fume !"); }
      if (c.type === "tr" && res.i[c.id] > 0.1) { c.burn = true; burned = true; S.msg = L("💥 Der Transistor ist überlastet (über 100 mA Kollektorstrom)! Nimm einen größeren Kollektorwiderstand.", "💥 Le transistor est surchargé (plus de 100 mA) ! Prends une résistance de collecteur plus grande."); }
    });
  } while (burned && ++tries < 6);
  if (dt > 0) { S.t += dt; S.comps.forEach(function(c){ if (c.type === "cap") c.vc = res.v[c.id]; }); }
  S.res = res;
  var bat = S.comps.filter(function(c){ return c.type === "bat"; });
  res.short = bat.some(function(c){ return res.i[c.id] > 3; });
  return res;
}
function ledCount(minI, maxI){ return S.comps.filter(function(c){ return c.type === "led" && !c.burn && S.res.i[c.id] >= minI && S.res.i[c.id] <= maxI; }).length; }
var MISSIONS = [
  ["① " + L("Bring eine LED zum Leuchten (2–30 mA), ohne dass sie durchbrennt.", "Fais briller une LED (2–30 mA) sans qu’elle grille."), function(){ return ledCount(0.002, 0.03) >= 1; }],
  ["① " + L("Betreibe eine LED an 9 V mit etwa 10 mA (8–12 mA). Rechne: R = (9 V − Uf) ÷ 10 mA.", "Fais fonctionner une LED sur 9 V avec environ 10 mA (8–12 mA). Calcule : R = (9 V − Uf) ÷ 10 mA."), function(){ var b = S.comps.filter(function(c){ return c.type === "bat" && BVALS[c.val] === 9; }).length; return b && ledCount(0.008, 0.012) >= 1; }],
  ["① " + L("Zwei LEDs leuchten gleichzeitig (Reihenschaltung).", "Deux LED brillent en même temps (montage en série)."), function(){ return ledCount(0.002, 0.03) >= 2; }],
  ["② " + L("Baue einen Schalter ein: aus = LED dunkel, an = LED leuchtet.", "Ajoute un interrupteur : ouvert = LED éteinte, fermé = LED allumée."), function(){ return S.comps.some(function(c){ return c.type === "sw"; }) && ledCount(0.002, 0.03) >= 1; }],
  ["② " + L("Miss den Strom mit einem Amperemeter (Anzeige über 1 mA).", "Mesure le courant avec un ampèremètre (affichage > 1 mA)."), function(){ return S.comps.some(function(c){ return c.type === "am" && Math.abs(S.res.i[c.id]) > 0.001; }); }],
  ["③ " + L("Lade einen Kondensator auf über 4 V auf (Schalter zu, kurz warten).", "Charge un condensateur au-dessus de 4 V (ferme l’interrupteur, attends)."), function(){ return S.comps.some(function(c){ return c.type === "cap" && c.vc > 4; }); }],
  ["③ " + L("Ein geladener Kondensator lässt eine LED leuchten, während die Batterie getrennt ist (Strom < 0,1 mA).", "Un condensateur chargé fait briller une LED pendant que la pile est coupée (courant < 0,1 mA)."), function(){ var cap = S.comps.some(function(c){ return c.type === "cap" && c.vc > 0.5; }); var bi = S.comps.filter(function(c){ return c.type === "bat"; }).every(function(c){ return Math.abs(S.res.i[c.id]) < 0.0001; }); return cap && bi && ledCount(0.001, 0.03) >= 1; }],
  ["③ " + L("Transistor als Schalter: Basisstrom unter 1 mA schaltet eine LED mit über 5 mA.", "Transistor en interrupteur : un courant de base < 1 mA commande une LED à plus de 5 mA."), function(){ return S.comps.some(function(c){ var a = S.res.aux[c.id]; return c.type === "tr" && !c.burn && a && a.ib > 0 && a.ib < 0.001; }) && ledCount(0.005, 0.03) >= 1; }]
];
MODS.sim = { show: function(b){
  var wrap = el("div", "lsplit"), left = el("div"), right = el("div");
  wrap.appendChild(left); wrap.appendChild(right); b.appendChild(wrap);
  var pal = el("div", "lrow"); pal.style.marginBottom = "10px";
  [["bat", "🔋", L("Batterie", "Pile")], ["res", "▭", L("Widerstand", "Résistance")], ["led", "💡", "LED"], ["sw", "🎚️", L("Schalter", "Interrupteur")], ["am", "Ⓐ", L("Amperemeter", "Ampèremètre")], ["vm", "Ⓥ", L("Voltmeter", "Voltmètre")], ["cap", "⫴", L("Kondensator", "Condensateur")], ["tr", "🔺", L("Transistor", "Transistor")]].forEach(function(t){
    var x = el("button", "lbtn", t[1] + " " + t[2]); x.onclick = function(){ var n = S.comps.length; addComp(t[0], snap(160 + (n % 5) * 120), snap(100 + Math.floor(n / 5) * 110 + (n % 2) * 30)); S.sel = { k: "c", id: S.id - 1 }; draw(); }; pal.appendChild(x);
  });
  left.appendChild(pal);
  var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg"); svg.setAttribute("viewBox", "0 0 900 520"); svg.setAttribute("class", "sboard"); S.svg = svg;
  left.appendChild(svg);
  var stat = el("div", "sstat"); stat.id = "sstat"; left.appendChild(stat);
  var warn = el("div", "swarn"); warn.id = "swarn"; warn.hidden = true; left.appendChild(warn);
  var hint = el("p", "lmut", L("Tipp: Auf einen Anschlusspunkt (Kreis) tippen, dann auf einen zweiten – schon ist ein Draht verlegt. Bauteile lassen sich verschieben. Schalter: antippen.", "Astuce : touche un point de connexion (cercle), puis un second – le fil est posé. Les composants se déplacent. Interrupteur : touche-le."));
  left.appendChild(hint);
  var insp = el("div", "lcard"); insp.id = "sinsp"; right.appendChild(insp);
  var mc = el("div", "lcard"); mc.style.marginTop = "16px"; mc.innerHTML = "<h2>" + L("Missionen", "Missions") + "</h2><ul class='mis' id='smis'></ul>"; right.appendChild(mc);
  var tools = el("div", "lcard"); tools.style.marginTop = "16px";
  tools.innerHTML = "<h2>" + L("Werkzeuge", "Outils") + "</h2>";
  var r = el("div", "lrow");
  function btn(t, fn, c){ var x = el("button", "lbtn " + (c || ""), t); x.onclick = fn; r.appendChild(x); return x; }
  btn("① " + L("Beispiel: LED", "Exemple : LED"), function(){ loadExample(1); }, "pri");
  btn("③ " + L("Beispiel: Kondensator", "Exemple : condensateur"), function(){ loadExample(2); }, "pri");
  btn("③ " + L("Beispiel: Transistor", "Exemple : transistor"), function(){ loadExample(3); }, "pri");
  btn(L("Defekte reparieren", "Réparer"), function(){ S.comps.forEach(function(c){ c.burn = false; }); S.msg = ""; draw(); });
  btn(L("Kondensatoren entladen", "Décharger les condensateurs"), function(){ S.comps.forEach(function(c){ c.vc = 0; }); S.t = 0; draw(); });
  var pz = btn("⏸ " + L("Pause", "Pause"), function(){ S.pause = !S.pause; pz.textContent = S.pause ? "▶ " + L("Weiter", "Reprendre") : "⏸ " + L("Pause", "Pause"); });
  [[0.005, "🐢"], [0.02, "🚶"], [0.1, "🐇"]].forEach(function(sp){ var x = btn(sp[1], function(){ S.speed = sp[0]; r.querySelectorAll(".sp").forEach(function(y){ y.classList.toggle("on", y === x); }); }); x.classList.add("sp"); x.title = L("Zeitablauf", "Vitesse"); if (S.speed === sp[0]) x.classList.add("on"); });
  btn(L("Alles löschen", "Tout effacer"), function(){ S.comps = []; S.wires = []; S.sel = null; S.pend = null; S.msg = ""; S.t = 0; draw(); }, "bad");
  tools.appendChild(r);
  tools.appendChild(el("p", "lmut", L("Faustformel: Vorwiderstand R = (U − Uf) ÷ I. Rote LED: Uf ≈ 1,9 V, blau/weiß ≈ 3 V.", "Formule : résistance R = (U − Uf) ÷ I. LED rouge : Uf ≈ 1,9 V, bleue/blanche ≈ 3 V.")));
  right.appendChild(tools);
  bind(svg);
  if (!S.comps.length) { var d = sv("sim"); if (d && d.comps && d.comps.length) { S.comps = d.comps; S.wires = d.wires; S.id = d.id; } else loadExample(1); }
  draw();
  S.run = true;
  (function loop(){ if (!S.run || !S.svg || !S.svg.isConnected) return; if (!S.pause && S.comps.some(function(c){ return c.type === "cap"; })) { evaluate(S.speed); draw(true, true); } requestAnimationFrame(loop); })();
}, stop: function(){ S.drag = null; S.run = false; } };
function loadExample(k){
  S.comps = []; S.wires = []; S.id = 1; S.sel = null; S.pend = null; S.msg = ""; S.t = 0;
  function W(a, ai, b2, bi){ S.wires.push({ a: a.id + ":" + ai, b: b2.id + ":" + bi }); }
  var bt, rs, ld, sw, cp, vm, tr, rb, rc;
  if (!k || k === 1) {
    bt = addComp("bat", 160, 260); bt.val = 3; rs = addComp("res", 420, 120); rs.val = 6; ld = addComp("led", 700, 260);
    W(bt, 1, rs, 0); W(rs, 1, ld, 0); W(ld, 1, bt, 0);
  } else if (k === 2) {
    bt = addComp("bat", 120, 340); bt.val = 3; sw = addComp("sw", 300, 120); sw.on = false; rs = addComp("res", 500, 120); rs.val = 9; cp = addComp("cap", 700, 260); cp.val = 2; vm = addComp("vm", 440, 340);
    W(bt, 1, sw, 0); W(sw, 1, rs, 0); W(rs, 1, cp, 0); W(cp, 1, bt, 0); W(rs, 1, vm, 0); W(vm, 1, bt, 0);
  } else {
    bt = addComp("bat", 120, 340); bt.val = 3; sw = addComp("sw", 280, 100); sw.on = false; rb = addComp("res", 460, 100); rb.val = 12; tr = addComp("tr", 700, 340);
    rc = addComp("res", 340, 220); rc.val = 7; ld = addComp("led", 540, 220);
    W(bt, 1, sw, 0); W(sw, 1, rb, 0); W(rb, 1, tr, 0); W(bt, 1, rc, 0); W(rc, 1, ld, 0); W(ld, 1, tr, 1); W(tr, 2, bt, 0);
  }
  draw();
}
function pt(e){ var p = S.svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; var m = S.svg.getScreenCTM(); return m ? p.matrixTransform(m.inverse()) : { x: 0, y: 0 }; }
function bind(svg){
  svg.addEventListener("pointerdown", function(e){
    var t = e.target, p = pt(e), cg = t.closest ? t.closest("[data-c]") : null;
    if (t.dataset && t.dataset.pin) {
      if (S.pend && S.pend !== t.dataset.pin) {
        var dup = S.wires.some(function(w){ return (w.a === S.pend && w.b === t.dataset.pin) || (w.b === S.pend && w.a === t.dataset.pin); });
        if (!dup && S.pend.split(":")[0] !== t.dataset.pin.split(":")[0]) S.wires.push({ a: S.pend, b: t.dataset.pin });
        S.pend = null;
      } else S.pend = (S.pend === t.dataset.pin) ? null : t.dataset.pin;
      draw(); return;
    }
    if (t.dataset && t.dataset.w !== undefined) { S.sel = { k: "w", i: +t.dataset.w }; S.pend = null; draw(); return; }
    if (cg) {
      var id = +cg.dataset.c, c = S.comps.filter(function(x){ return x.id === id; })[0];
      S.sel = { k: "c", id: id }; S.pend = null;
      S.drag = { id: id, dx: p.x - c.x, dy: p.y - c.y, moved: false, sx: p.x, sy: p.y };
      try { svg.setPointerCapture(e.pointerId); } catch(er){}
      draw(); return;
    }
    S.sel = null; S.pend = null; draw();
  });
  svg.addEventListener("pointermove", function(e){
    if (!S.drag) return; var p = pt(e), d = S.drag, c = S.comps.filter(function(x){ return x.id === d.id; })[0];
    if (!c) return;
    if (Math.abs(p.x - d.sx) + Math.abs(p.y - d.sy) > 6) d.moved = true;
    if (d.moved) { c.x = Math.max(60, Math.min(840, snap(p.x - d.dx))); c.y = Math.max(40, Math.min(480, snap(p.y - d.dy))); draw(true); }
  });
  function up(){
    if (!S.drag) return; var d = S.drag; S.drag = null;
    var c = S.comps.filter(function(x){ return x.id === d.id; })[0];
    if (c && !d.moved && c.type === "sw") c.on = !c.on;
    draw();
  }
  svg.addEventListener("pointerup", up); svg.addEventListener("pointercancel", up);
}
function cmpSvg(c, r){
  var u = r.v[c.id] || 0, i = r.i[c.id] || 0, g = "", cx = c.x, cy = c.y, ink = "var(--lst)";
  var hl = '<rect class="hl" x="' + (cx - 52) + '" y="' + (cy - 34) + '" width="104" height="68" rx="12"/>';
  var lab = "", name = "";
  if (c.type === "bat") {
    name = BVALS[c.val] + " V " + L("Batterie", "Pile");
    g = '<rect x="' + (cx - 34) + '" y="' + (cy - 20) + '" width="68" height="40" rx="8" fill="var(--lfill)" stroke="' + ink + '" stroke-width="3"/><rect x="' + (cx + 14) + '" y="' + (cy - 20) + '" width="20" height="40" fill="#ff8a00" opacity=".85"/><text x="' + (cx - 14) + '" y="' + (cy + 7) + '" font-size="22" font-weight="800" text-anchor="middle" fill="' + ink + '">−</text><text x="' + (cx + 24) + '" y="' + (cy + 7) + '" font-size="22" font-weight="800" text-anchor="middle" fill="#fff">+</text>';
    lab = fmtI(i);
  } else if (c.type === "res") {
    name = fmtR(RVALS[c.val]);
    g = '<rect x="' + (cx - 32) + '" y="' + (cy - 13) + '" width="64" height="26" rx="6" fill="' + (c.burn ? "#3a3a3a" : "#e9d3a2") + '" stroke="' + ink + '" stroke-width="3"/>' + (c.burn ? '<text x="' + cx + '" y="' + (cy - 20) + '" font-size="20" text-anchor="middle">💨</text>' : "");
    lab = fmtU(Math.abs(u)) + " · " + fmtI(i);
  } else if (c.type === "led") {
    var L0 = LEDS[c.val], br = c.burn ? 0 : Math.min(1.3, Math.max(0, i / 0.02));
    name = "LED " + (fr ? L0[1] : L0[0]);
    g = (br > 0.03 ? '<circle cx="' + cx + '" cy="' + cy + '" r="' + (30 + 16 * br) + '" fill="' + L0[3] + '" opacity="' + Math.min(0.55, 0.15 + br * 0.35) + '"/>' : "")
      + '<polygon points="' + (cx - 14) + ',' + (cy - 18) + ' ' + (cx - 14) + ',' + (cy + 18) + ' ' + (cx + 16) + ',' + cy + '" fill="' + (c.burn ? "#444" : L0[3]) + '" fill-opacity="' + (c.burn ? 1 : 0.35 + 0.65 * Math.min(1, br)) + '" stroke="' + ink + '" stroke-width="3" stroke-linejoin="round"/><line x1="' + (cx + 18) + '" y1="' + (cy - 18) + '" x2="' + (cx + 18) + '" y2="' + (cy + 18) + '" stroke="' + ink + '" stroke-width="3.5"/>' + (c.burn ? '<text x="' + cx + '" y="' + (cy - 26) + '" font-size="22" text-anchor="middle">💥</text>' : "");
    lab = c.burn ? L("durchgebrannt", "grillée") : fmtI(i);
  } else if (c.type === "sw") {
    name = L("Schalter ", "Interrupteur ") + (c.on ? L("AN", "ON") : L("AUS", "OFF"));
    g = '<circle cx="' + (cx - 26) + '" cy="' + cy + '" r="5" fill="' + ink + '"/><circle cx="' + (cx + 26) + '" cy="' + cy + '" r="5" fill="' + ink + '"/><line x1="' + (cx - 26) + '" y1="' + cy + '" x2="' + (c.on ? cx + 26 : cx + 18) + '" y2="' + (c.on ? cy : cy - 24) + '" stroke="' + (c.on ? "#2cc46a" : ink) + '" stroke-width="5" stroke-linecap="round"/>';
    lab = c.on ? fmtI(i) : "";
  } else if (c.type === "cap") {
    var cmax = 12, fl = Math.max(0, Math.min(1, Math.abs(c.vc) / cmax));
    name = fmtC(CVALS[c.val]) + " " + L("Kondensator", "Condensateur");
    g = '<rect x="' + (cx - 14) + '" y="' + (cy - 26) + '" width="28" height="52" rx="5" fill="var(--lfill)" stroke="none"/><rect x="' + (cx - 14) + '" y="' + (cy + 26 - 52 * fl) + '" width="28" height="' + (52 * fl) + '" fill="#2f8bff" opacity=".55"/><line x1="' + (cx - 7) + '" y1="' + (cy - 26) + '" x2="' + (cx - 7) + '" y2="' + (cy + 26) + '" stroke="' + ink + '" stroke-width="5"/><line x1="' + (cx + 7) + '" y1="' + (cy - 26) + '" x2="' + (cx + 7) + '" y2="' + (cy + 26) + '" stroke="' + ink + '" stroke-width="5"/>';
    lab = fmtU(c.vc) + " · " + fmtI(i);
  } else if (c.type === "tr") {
    var ax = r.aux[c.id] || {}, ic = i;
    name = "NPN (β=" + BETA + ")";
    g = '<circle cx="' + cx + '" cy="' + cy + '" r="30" fill="' + (ax.state ? "rgba(47,227,138,.18)" : "var(--lfill)") + '" stroke="' + ink + '" stroke-width="3"/><line x1="' + (cx - 10) + '" y1="' + (cy - 16) + '" x2="' + (cx - 10) + '" y2="' + (cy + 16) + '" stroke="' + ink + '" stroke-width="5"/><line x1="' + (cx - 30) + '" y1="' + cy + '" x2="' + (cx - 10) + '" y2="' + cy + '" stroke="' + ink + '" stroke-width="3"/><line x1="' + (cx - 10) + '" y1="' + (cy - 8) + '" x2="' + (cx + 12) + '" y2="' + (cy - 20) + '" stroke="' + ink + '" stroke-width="3"/><line x1="' + (cx - 10) + '" y1="' + (cy + 8) + '" x2="' + (cx + 12) + '" y2="' + (cy + 20) + '" stroke="' + ink + '" stroke-width="3"/><polygon points="' + (cx + 12) + ',' + (cy + 20) + ' ' + (cx + 2) + ',' + (cy + 19) + ' ' + (cx + 8) + ',' + (cy + 10) + '" fill="' + ink + '"/><text x="' + (cx + 38) + '" y="' + (cy - 16) + '" font-size="13" font-weight="700" fill="var(--lmute)">C</text><text x="' + (cx + 38) + '" y="' + (cy + 36) + '" font-size="13" font-weight="700" fill="var(--lmute)">E</text><text x="' + (cx - 44) + '" y="' + (cy - 8) + '" font-size="13" font-weight="700" fill="var(--lmute)">B</text>' + (c.burn ? '<text x="' + cx + '" y="' + (cy - 38) + '" font-size="22" text-anchor="middle">💥</text>' : "");
    lab = c.burn ? L("durchgebrannt", "grillé") : "Ib " + fmtI(ax.ib || 0) + " · Ic " + fmtI(ic);
  } else if (c.type === "am" || c.type === "vm") {
    var isA = c.type === "am";
    name = isA ? L("Amperemeter", "Ampèremètre") : L("Voltmeter", "Voltmètre");
    g = '<circle cx="' + cx + '" cy="' + cy + '" r="26" fill="var(--lfill)" stroke="' + ink + '" stroke-width="3"/><text x="' + cx + '" y="' + (cy + 9) + '" font-size="26" font-weight="800" text-anchor="middle" fill="' + (isA ? "#e0364a" : "#2f7bff") + '">' + (isA ? "A" : "V") + '</text>';
    lab = isA ? fmtI(i) : fmtU(Math.abs(u));
  }
  var pins = [0, 1, 2].slice(0, npins(c)).map(function(k){ var p = pinPos(c, k), ax0 = c.type === "tr" ? (k === 0 ? cx - 30 : cx + 24) : (k ? cx + 30 : cx - 30), ay0 = c.type === "tr" ? (k === 0 ? cy : cy + (k === 1 ? -20 : 20)) : cy; return '<line x1="' + ax0 + '" y1="' + ay0 + '" x2="' + p[0] + '" y2="' + p[1] + '" stroke="' + ink + '" stroke-width="3"/><circle class="pin' + (S.pend === c.id + ":" + k ? " pend" : "") + '" data-pin="' + c.id + ":" + k + '" cx="' + p[0] + '" cy="' + p[1] + '" r="9"/>'; }).join("");
  return '<g class="cmp' + (S.sel && S.sel.k === "c" && S.sel.id === c.id ? " sel" : "") + '" data-c="' + c.id + '">' + hl + '<rect x="' + (cx - 52) + '" y="' + (cy - 34) + '" width="104" height="68" rx="12" fill="transparent"/>' + g + '</g>' + pins
    + '<text x="' + cx + '" y="' + (cy + 54) + '" font-size="17" font-weight="700" text-anchor="middle" fill="var(--lmute)" pointer-events="none">' + name + '</text>'
    + '<text x="' + cx + '" y="' + (cy + 72) + '" font-size="17" text-anchor="middle" fill="var(--lst)" pointer-events="none">' + lab + '</text>';
}
function draw(light, frame){
  var svg = S.svg; if (!svg || !svg.isConnected) return;
  var r = frame ? S.res : evaluate(0);
  var h = '<defs><pattern id="gd" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1.4" fill="var(--ldot)"/></pattern></defs><rect width="900" height="520" fill="url(#gd)"/>';
  S.wires.forEach(function(w, i){
    var a = w.a.split(":"), b = w.b.split(":"), pa = findPin(+a[0], +a[1]), pb = findPin(+b[0], +b[1]);
    if (!pa || !pb) return;
    var mx = (pa[0] + pb[0]) / 2, d = "M" + pa[0] + " " + pa[1] + " L" + mx + " " + pa[1] + " L" + mx + " " + pb[1] + " L" + pb[0] + " " + pb[1];
    if (Math.abs(pa[1] - pb[1]) < 10) { var dy = Math.min(500, pa[1] + 90 + (i % 3) * 14); d = "M" + pa[0] + " " + pa[1] + " L" + pa[0] + " " + dy + " L" + pb[0] + " " + dy + " L" + pb[0] + " " + pb[1]; }
    h += '<path class="wire' + (S.sel && S.sel.k === "w" && S.sel.i === i ? " sel" : "") + '" d="' + d + '"/><path class="wh" data-w="' + i + '" d="' + d + '"/>';
  });
  S.comps.forEach(function(c){ h += cmpSvg(c, r); });
  svg.innerHTML = h;
  // Inspector
  var ins = frame ? null : $("#sinsp"); if (ins) {
    ins.innerHTML = "";
    var sel = S.sel, c = sel && sel.k === "c" ? S.comps.filter(function(x){ return x.id === sel.id; })[0] : null;
    if (c) {
      var nm = { bat: L("Batterie", "Pile"), res: L("Widerstand", "Résistance"), led: "LED", sw: L("Schalter", "Interrupteur"), am: L("Amperemeter", "Ampèremètre"), vm: L("Voltmeter", "Voltmètre"), cap: L("Kondensator", "Condensateur"), tr: L("Transistor NPN", "Transistor NPN") }[c.type];
      ins.appendChild(el("h2", "", nm));
      var vals = c.type === "bat" ? BVALS.map(function(v){ return v + " V"; }) : c.type === "res" ? RVALS.map(fmtR) : c.type === "cap" ? CVALS.map(fmtC) : c.type === "led" ? LEDS.map(function(l){ return fr ? l[1] : l[0]; }) : null;
      if (vals) {
        var s = el("div", "step"), m = el("button", "lbtn", "−"), lb = el("b", "", vals[c.val]), p = el("button", "lbtn", "+");
        m.onclick = function(){ c.val = Math.max(0, c.val - 1); draw(); }; p.onclick = function(){ c.val = Math.min(vals.length - 1, c.val + 1); draw(); };
        s.appendChild(m); s.appendChild(lb); s.appendChild(p); ins.appendChild(s);
      }
      if (c.type === "sw") { var tg = el("button", "lbtn pri", c.on ? L("Ausschalten", "Ouvrir") : L("Einschalten", "Fermer")); tg.onclick = function(){ c.on = !c.on; draw(); }; ins.appendChild(tg); ins.appendChild(document.createTextNode(" ")); }
      if (c.burn) { var rp = el("button", "lbtn", L("Reparieren", "Réparer")); rp.onclick = function(){ c.burn = false; S.msg = ""; draw(); }; ins.appendChild(rp); ins.appendChild(document.createTextNode(" ")); }
      var del = el("button", "lbtn bad", L("Entfernen", "Supprimer")); del.onclick = function(){ S.comps = S.comps.filter(function(x){ return x.id !== c.id; }); S.wires = S.wires.filter(function(w){ return +w.a.split(":")[0] !== c.id && +w.b.split(":")[0] !== c.id; }); S.sel = null; draw(); };
      ins.appendChild(del);
      if (c.type === "led") ins.appendChild(el("p", "lmut", L("Durchlassspannung Uf ≈ ", "Tension directe Uf ≈ ") + LEDS[c.val][2] + " V. " + L("Über 40 mA brennt sie durch.", "Au-dessus de 40 mA elle grille.")));
      if (c.type === "tr") ins.appendChild(el("p", "lmut", L("B = Basis (links), C = Kollektor (oben), E = Emitter (unten). Ab 0,7 V zwischen B und E fließt Basisstrom, der Kollektorstrom ist dann 100× größer – bis der Transistor sättigt. Max. 100 mA.", "B = base (gauche), C = collecteur (haut), E = émetteur (bas). Dès 0,7 V entre B et E, le courant de base commande un courant de collecteur 100× plus grand – jusqu’à saturation. Max. 100 mA.")));
      if (c.type === "cap") ins.appendChild(el("p", "lmut", L("Speichert Ladung. Zeitkonstante τ = R × C: nach etwa 5 τ ist er voll. Spannung: ", "Stocke de la charge. Constante de temps τ = R × C : plein après environ 5 τ. Tension : ") + fmtU(c.vc)));
      if (c.type === "res") ins.appendChild(el("p", "lmut", L("Max. 0,25 W – dann raucht er.", "Max. 0,25 W – ensuite elle fume.")));
    } else if (sel && sel.k === "w") {
      ins.appendChild(el("h2", "", L("Draht", "Fil")));
      var dw = el("button", "lbtn bad", L("Draht entfernen", "Supprimer le fil")); dw.onclick = function(){ S.wires.splice(sel.i, 1); S.sel = null; draw(); }; ins.appendChild(dw);
    } else {
      ins.appendChild(el("h2", "", L("Bauteil wählen", "Choisir un composant")));
      ins.appendChild(el("p", "lmut", L("Tippe ein Bauteil an, um Wert, Farbe oder Schalterstellung zu ändern. Neue Bauteile holst du über die Knöpfe oben.", "Touche un composant pour changer valeur, couleur ou position. Les nouveaux composants se prennent avec les boutons du haut.")));
    }
  }
  var stt = $("#sstat"); if (stt) {
    var bats = S.comps.filter(function(c){ return c.type === "bat"; });
    stt.innerHTML = bats.length ? bats.map(function(c){ return "<span>🔋 " + BVALS[c.val] + " V · " + fmtI(r.i[c.id]) + " " + L("Gesamtstrom", "courant total") + "</span>"; }).join("") + "<span>⏱ t = " + S.t.toFixed(2) + " s</span><span>⚡ P = " + (bats.reduce(function(s, c){ return s + BVALS[c.val] * r.i[c.id]; }, 0)).toFixed(2) + " W</span>" : "<span>" + L("Keine Batterie – hol dir eine oben.", "Pas de pile – prends-en une en haut.") + "</span>";
  }
  var wn = $("#swarn"); if (wn) { var msg = r.short ? L("⚠️ Kurzschluss! Die Batterie wird direkt überbrückt – nimm einen Widerstand.", "⚠️ Court-circuit ! La pile est directement shuntée – ajoute une résistance.") : S.msg; wn.hidden = !msg; wn.textContent = msg || ""; }
  var ms = $("#smis"); if (ms) { ms.innerHTML = MISSIONS.map(function(m){ var ok = false; try { ok = m[1](); } catch(e){} return '<li class="' + (ok ? "ok" : "") + '"><i>' + (ok ? "✓" : "·") + "</i><span>" + m[0] + "</span></li>"; }).join(""); }
  if (!light) st("sim", { comps: S.comps, wires: S.wires, id: S.id });
}
document.addEventListener("keydown", function(e){
  if (cur !== "sim" || (e.key !== "Delete" && e.key !== "Backspace") || /INPUT|TEXTAREA/.test((e.target || {}).tagName || "")) return;
  var sel = S.sel; if (!sel) return;
  if (sel.k === "c") { S.comps = S.comps.filter(function(x){ return x.id !== sel.id; }); S.wires = S.wires.filter(function(w){ return +w.a.split(":")[0] !== sel.id && +w.b.split(":")[0] !== sel.id; }); }
  else S.wires.splice(sel.i, 1);
  S.sel = null; draw(); e.preventDefault();
});

/* ---------- WATCH (Oratio Watch · Retro-LCD 5) ---------- */
var WO = { bg: "#0a0e18" };
var ADJ = ["GOAL", "SEC", "HOUR", "MIN", "H", "YEAR", "MONTH", "DAY", "TONE", "LT", "PS", "STEP"];
var WTRANS = ["mode", "adj", "af", "ai", "tf", "light", "ring", "asleep", "idle", "psForce", "swRun", "swStart", "swAcc", "swFrozen", "swFz", "swTime", "tmRun", "tmEnd", "tmRem", "tmUp", "autoUntil", "chord", "tmBeep"];
function wsDefault(){ return { bg: "#0a0e18", mode: "time", view: 0, ai: 0, af: 0, adj: 0, tf: 0, al: [{ h: 6, m: 30, on: false }, { h: 7, m: 0, on: false }, { h: 12, m: 0, on: false }, { h: 18, m: 0, on: false }, { h: 22, m: 0, on: false }], sig: false, h12: false, dst: "auto", mute: false, ps: false, bt: true, steps: 3482, goal: 10000, off: 0, lt3: true, autoL: false, autoUntil: 0, tmMin: 10, tmSec: 0, tmRem: 600000, tmRun: false, tmEnd: 0, tmUp: false, tmBeep: 0, swRun: false, swStart: 0, swAcc: 0, swFrozen: false, swFz: 0, swTime: false, recs: [], ri: 0, dtOff: -6, lapNo: 0, psForce: false, chord: false, light: 0, ring: 0, asleep: false, idle: Date.now() }; }
var WS = wsDefault();
(function(){ var o = sv("watch3"); if (o) for (var k in o) if (k in WS && WTRANS.indexOf(k) < 0) WS[k] = o[k]; WS.tmRem = (WS.tmMin * 60 + WS.tmSec) * 1000; WS.idle = Date.now(); })();
var wsSaveT = 0;
function wsSave(){ clearTimeout(wsSaveT); wsSaveT = setTimeout(function(){ var o = {}; for (var k in WS) if (WTRANS.indexOf(k) < 0) o[k] = WS[k]; st("watch3", o); }, 200); }
function wsDstB(){ var n = new Date(), jan = new Date(n.getFullYear(), 0, 1).getTimezoneOffset(), jul = new Date(n.getFullYear(), 6, 1).getTimezoneOffset(); return jan !== jul && n.getTimezoneOffset() === Math.min(jan, jul); }
function wsShift(){ var b = wsDstB(), s = WS.dst === "on" || (WS.dst === "auto" && b); return { summer: s, sh: (s ? 1 : 0) - (b ? 1 : 0) }; }
function wsNow(){ return new Date(Date.now() + WS.off + wsShift().sh * 3600000); }
function wsSetNow(d){ WS.off = d.getTime() - wsShift().sh * 3600000 - Date.now(); wsSave(); }
var wsAC = null, wsLastRing = -1, wsFired = "";
function wsBeep(ms, f){ try { wsAC = wsAC || new (window.AudioContext || window.webkitAudioContext)(); var o = wsAC.createOscillator(), g = wsAC.createGain(); o.type = "square"; o.frequency.value = f || 2000; g.gain.value = .04; o.connect(g); g.connect(wsAC.destination); o.start(); o.stop(wsAC.currentTime + ms / 1000); } catch (e) {} }
function wsKey(){ if (!WS.mute) wsBeep(45, 2300); }
function wsLight(){ var t = Date.now(); if (t < WS.ring) return; WS.light = t + (WS.lt3 ? 3000 : 1500); }
function wsTilt(){ if (WS.autoL && !WS.asleep) wsLight(); }
function wsSetMs(){ return (WS.tmMin * 60 + WS.tmSec) * 1000; }
function wsSwMs(){ return WS.swRun ? WS.swAcc + Date.now() - WS.swStart : WS.swAcc; }
function wsTmMs(){ return WS.tmRun ? Math.max(0, WS.tmEnd - Date.now()) : WS.tmRem; }
function wsAdjust(dir){
  var d = wsNow(), it = ADJ[WS.adj];
  if (it === "GOAL"){ WS.goal = WS.goal + 1000 > 50000 ? 1000 : WS.goal + 1000; wsSave(); return; }
  if (it === "SEC"){ if (dir < 0) return; var s = d.getSeconds(); d.setSeconds(0, 0); if (s >= 30) d.setMinutes(d.getMinutes() + 1); }
  else if (it === "HOUR") d.setHours((d.getHours() + dir + 24) % 24);
  else if (it === "MIN") d.setMinutes((d.getMinutes() + dir + 60) % 60);
  else if (it === "H") { WS.h12 = !WS.h12; wsSave(); return; }
  else if (it === "TONE") { WS.mute = !WS.mute; wsSave(); return; }
  else if (it === "LT") { WS.lt3 = !WS.lt3; wsSave(); return; }
  else if (it === "PS") { WS.ps = !WS.ps; wsSave(); return; }
  else if (it === "STEP") { WS.stp = WS.stp === false; wsSave(); return; }
  else if (it === "YEAR") d.setFullYear(d.getFullYear() >= 2099 ? 2000 : d.getFullYear() + 1);
  else if (it === "MONTH") d.setMonth((d.getMonth() + dir + 12) % 12);
  else if (it === "DAY") { var dm = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate(); d.setDate(((d.getDate() - 1 + dir + dm) % dm) + 1); }
  wsSetNow(d);
}
function wsRepeatMode(){ return WS.mode === "aset" || WS.mode === "adjust" || WS.mode === "tset"; }
function wsStep(k){
  var dir = 1, m = WS.mode;
  if (m === "aset"){ var a = WS.al[WS.ai]; if (WS.af === 0) a.h = (a.h + dir + 24) % 24; else a.m = (a.m + dir + 60) % 60; }
  else if (m === "tset"){ if (WS.tf === 0) WS.tmMin = (WS.tmMin + dir + 61) % 61; else WS.tmSec = (WS.tmSec + dir + 60) % 60; if (WS.tmMin === 60) WS.tmSec = 0; WS.tmRem = wsSetMs(); WS.tmUp = false; }
  else wsAdjust(dir);
  wsSave();
}
/* Tasten wie bei der Casio: Druck, kurzer Klick (beim Loslassen) und langes Halten */
var WB = { A: 0, B: 0, C: 0, D: 0, L: 0 }, WBF = { A: 0, B: 0, C: 0, D: 0, L: 0 }, WBR = { B: 0, D: 0 }, WHOLD = { A: 2000, C: 1000, L: 3000 };
function wsDown(k){
  var t = Date.now(); if (WB[k]) return; WB[k] = t; WBF[k] = 0; WS.idle = t; if (k === "A" || k === "C") WS.srch = null;
  if (WS.asleep){ WS.asleep = false; WS.psForce = false; WBF[k] = 1; wsKey(); return; }
  if (t < WS.ring){ WS.ring = 0; WBF[k] = 1; return; }
  wsKey();
  if (k === "L"){ wsLight(); return; }
  if (k === "D" && wsRepeatMode()){ wsStep(k); WBR[k] = t + 500; WBF[k] = 1; }
}
function wsUp(k){
  var had = WB[k]; WB[k] = 0; if (k === "D") WBR[k] = 0; if (!had) return;
  if (WBF[k]) return;
  wsShort(k); wsSave();
}
function wsShort(k){
  var m = WS.mode, t = Date.now();
  if (m === "time"){
    if (k === "A") WS.view = WS.view ? 0 : 1;
    else if (k === "C") WS.mode = "sw";
    else if (k === "D"){ if (WS.bt){ WS.off = 0; if (!WS.mute) wsBeep(90, 1500); } WS.srch = "search"; WS.srchT = t; }
  } else if (m === "alarm"){
    if (k === "D") WS.ai = (WS.ai + 1) % 6;
    else if (k === "C") WS.mode = "time";
    else if (k === "A"){ if (WS.ai < 5) WS.al[WS.ai].on = !WS.al[WS.ai].on; else WS.sig = !WS.sig; }
  } else if (m === "sw"){
    if (k === "D"){ if (WS.swRun){ WS.swAcc += t - WS.swStart; WS.swRun = false; var sd0 = new Date(WS.swStart); WS.recs.push({ y: sd0.getFullYear() % 100, mo: sd0.getMonth() + 1, d: sd0.getDate(), h: sd0.getHours(), mi: sd0.getMinutes(), ms: WS.swAcc }); if (WS.recs.length > 99) WS.recs.shift(); WS.ri = WS.recs.length - 1; } else { if (!WS.swAcc) WS.lapNo = 0; WS.swStart = t; WS.swRun = true; } WS.swFrozen = false; }
    else if (k === "A"){ if (WS.swRun){ if (WS.swFrozen) WS.swFrozen = false; else { WS.swFrozen = true; WS.lapNo = Math.min(99, WS.lapNo + 1); WS.swFz = WS.swAcc + t - WS.swStart; } } else { WS.swAcc = 0; WS.swFrozen = false; WS.lapNo = 0; } }
    else if (k === "C") WS.mode = "rec";
  } else if (m === "rec"){
    if (k === "D") WS.ri = WS.recs.length ? (WS.ri + 1) % WS.recs.length : 0;
    else if (k === "C") WS.mode = "tm";
  } else if (m === "dt"){
    if (k === "D") WS.dtOff = WS.dtOff >= 14 ? -12 : WS.dtOff + 1;
    else if (k === "C") WS.mode = "alarm";
  } else if (m === "tm"){
    if (k === "D"){ if (WS.tmRun){ WS.tmRem = Math.max(0, WS.tmEnd - t); WS.tmRun = false; } else { if (WS.tmRem <= 0 || WS.tmUp){ WS.tmRem = wsSetMs(); WS.tmUp = false; } if (WS.tmRem > 0){ WS.tmEnd = t + WS.tmRem; WS.tmRun = true; WS.tmBeep = 0; } } }
    else if (k === "A"){ if (!WS.tmRun){ WS.tmRem = wsSetMs(); WS.tmUp = false; } }
    else if (k === "C") WS.mode = "dt";
  } else if (m === "aset"){
    if (k === "C") WS.af = WS.af ? 0 : 1;
    else if (k === "A"){ WS.al[WS.ai].on = true; WS.mode = "alarm"; }
  } else if (m === "tset"){
    if (k === "C") WS.tf = WS.tf ? 0 : 1;
    else if (k === "A"){ WS.mode = "tm"; WS.tmRem = wsSetMs(); }
  } else {
    if (k === "C") WS.adj = (WS.adj + 1) % ADJ.length;
    else if (k === "A") WS.mode = "time";
  }
}
function wsLong(k){
  var m = WS.mode;
  if (k === "A"){
    if (m === "time"){ WS.mode = "adjust"; WS.adj = 0; }
    else if (m === "alarm" && WS.ai < 5){ WS.mode = "aset"; WS.af = 0; }
    else if (m === "tm" && !WS.tmRun){ WS.mode = "tset"; WS.tf = 0; }
  } else if (k === "C"){
    if (m === "alarm" || m === "sw" || m === "tm" || m === "rec" || m === "dt") WS.mode = "time";
  } else if (k === "L"){
    if (m === "time"){ WS.autoL = !WS.autoL; WS.autoUntil = Date.now() + 6 * 3600000; if (!WS.mute) wsBeep(120, 1800); }
  }
  wsSave();
}
function wsHoldTick(){
  var t = Date.now();
  ["A", "C", "L"].forEach(function(k){ if (WB[k] && !WBF[k] && t - WB[k] >= WHOLD[k]){ WBF[k] = 1; wsLong(k); } });
  if (WS.mode === "time" && WB.D && !WBF.D && t - WB.D >= 1000){ WBF.D = 1; WS.srch = "find"; WS.srchT = t; }
  if (WS.mode === "alarm" && WB.D && !WBF.D && t - WB.D >= 2000){ WBF.D = 1; WS.ring = t + 3000; }
  ["D"].forEach(function(k){ if (WBR[k] && t >= WBR[k]){ wsStep(k); WBR[k] = t + 100; } });
}
function wsHoldInfo(){ var t = Date.now(), best = null; ["A", "C", "L"].forEach(function(k){ if (WB[k] && !WBF[k] && t - WB[k] > 250) best = [k, (t - WB[k]) / 1000, WHOLD[k] / 1000]; }); return best; }
function wsTick(){
  wsHoldTick();
  var t = Date.now(), n = wsNow(), key = n.getFullYear() + "-" + n.getMonth() + "-" + n.getDate() + "-" + n.getHours() + "-" + n.getMinutes();
  if (n.getSeconds() === 0 && key !== wsFired){
    wsFired = key;
    if (WS.al.some(function(a){ return a.on && a.h === n.getHours() && a.m === n.getMinutes(); })){ WS.ring = t + 10000; WS.asleep = false; }
    else if (WS.sig && n.getMinutes() === 0) wsBeep(120, 2000);
  }
  if (t < WS.ring){ var slot = Math.floor(t / 125); if (slot !== wsLastRing && slot % 8 < 4){ wsBeep(70, 2000); } wsLastRing = slot; }
  if (WS.tmRun){
    var rem = WS.tmEnd - t, sc = Math.ceil(rem / 1000);
    if (rem <= 0){ WS.tmRun = false; WS.tmRem = 0; WS.tmUp = true; WS.ring = t + 10000; WS.asleep = false; }
    else if (sc >= 1 && sc <= 5 && sc !== WS.tmBeep){ WS.tmBeep = sc; wsBeep(80, 2000); }
  }
  if (WS.autoL && t > WS.autoUntil) WS.autoL = false;
  var hr = n.getHours();
  if ((WS.mode === "alarm" || WS.mode === "adjust" || WS.mode === "aset" || WS.mode === "tset") && t - WS.idle > 150000 && t >= WS.ring) WS.mode = WS.mode === "tset" ? "tm" : "time";
  if (WS.ps && !WS.asleep && WS.mode === "time" && t - WS.idle > 150 * 60000 && (hr >= 22 || hr < 6 || WS.psForce) && t >= WS.ring) WS.asleep = true;
  if (!WS.ps){ WS.asleep = false; WS.psForce = false; }
}
function wsHelp(){
  var m = WS.mode, o = function(a, b, c, d, l){ return { A: a, B: b, C: c, D: d, L: l }; }, Lt = L("Licht an · 3 Sek. halten = Auto-Licht an/aus", "Éclairage · maintenir 3 s = Auto Light on/off");
  if (m === "time") return o(L("kurz = Schritte-Anzeige an/aus · 2 Sek. halten = Einstellen", "court = affichage des pas on/off · maintenir 2 s = réglage"), "–", L("nächste Betriebsart · 1 Sek. halten = Uhrzeit", "mode suivant · 1 s = heure"), L("Zeit mit Handy abgleichen", "régler l’heure via le téléphone"), Lt);
  if (m === "rec") return o("–", "–", L("nächste Betriebsart · 1 Sek. halten = Uhrzeit", "mode suivant · 1 s = heure"), L("nächster Eintrag (Stoppuhr-Speicher)", "enregistrement suivant (mémoire chrono)"), Lt);
  if (m === "dt") return o("–", "–", L("nächste Betriebsart · 1 Sek. halten = Uhrzeit", "mode suivant · 1 s = heure"), L("Zweitzeit +1 Std.", "heure bis +1 h"), Lt);
  if (m === "alarm") return o(L("Wecker/SIG an/aus · 2 Sek. halten = Zeit stellen", "alarme/SIG on/off · 2 s = régler"), "–", L("nächste Betriebsart · 1 Sek. halten = Uhrzeit", "mode suivant · 1 s = heure"), L("nächster Wecker AL1–AL5, SIG · 2 Sek. halten = Ton testen", "alarme suivante AL1–AL5, SIG · 2 s = test du son"), Lt);
  if (m === "sw") return o(L("Zwischenzeit · gestoppt: auf Null", "temps intermédiaire · à l’arrêt : remise à zéro"), "–", L("nächste Betriebsart · 1 Sek. halten = Uhrzeit", "mode suivant · 1 s = heure"), L("Start / Stopp", "départ / arrêt"), Lt);
  if (m === "tm") return o(L("kurz = auf Startwert zurück (angehalten) · 2 Sek. halten = Zeit stellen", "court = retour à la valeur de départ (à l’arrêt) · maintenir 2 s = régler"), "–", L("weiter zur Uhrzeit · 1 Sek. halten = Uhrzeit", "vers l’heure · 1 s = heure"), L("Start / Pause / weiter", "départ / pause / reprise"), Lt);
  if (m === "aset") return o(L("fertig (Wecker ist an)", "terminé (alarme active)"), "–", L("Stunde ↔ Minute", "heure ↔ minute"), L("Wert + (halten = schnell)", "valeur + (maintenir = rapide)"), Lt);
  if (m === "tset") return o(L("fertig", "terminé"), "–", L("Minute ↔ Sekunde", "minute ↔ seconde"), L("Wert + (halten = schnell)", "valeur + (maintenir = rapide)"), Lt);
  return o(L("fertig, zurück zur Uhrzeit", "terminé, retour à l’heure"), "–", L("nächste Einstellung", "réglage suivant"), L("Wert + (halten = schnell) · bei SEC: Sekunden auf 00", "valeur + (maintenir = rapide) · SEC : secondes à 00"), Lt);
}
var ADJN = { GOAL: ["GOAL", L("Tagesziel Schritte (1000–50000)", "Objectif de pas (1000–50000)")], SEC: ["SEC", L("Sekunden", "Secondes")], HOUR: ["HOUR", L("Stunde", "Heure")], MIN: ["MIN", L("Minute", "Minute")], H: ["12H/24H", L("12/24-Stunden-Anzeige", "Format 12/24 h")], YEAR: ["YEAR", L("Jahr", "Année")], MONTH: ["MONTH", L("Monat", "Mois")], DAY: ["DAY", L("Tag", "Jour")], TONE: ["TONE", L("Tastenton an / MUTE", "Bip touches on / MUTE")], LT: ["LT", L("Leuchtdauer (1 = 1,5 Sek., 3 = 3 Sek.)", "Durée d’éclairage (1 = 1,5 s, 3 = 3 s)")], PS: ["PS", L("Energiesparen", "Économie d’énergie")], STEP: ["STEPS", L("Schrittzähler an/aus", "Compteur de pas on/off")] };
var WATCH_TPL = String.raw`/*
  Oratio Watch · Retro-LCD 5 – komplette Uhr (aus dem Oratio Lab erzeugt)

  Zifferblatt 466 x 466 Pixel, gezeichnet nur aus Segmenten, Linien, Kreisen und Rechtecken.
  Bedienung wie bei der Casio (Anleitung Module 3552/3567) - vier Touch-Punkte auf den roten Punkten (wie die 4 Taster der echten Uhr):
    A oben links, C unten links, L oben rechts, D unten rechts.
    Uhrzeit : A kurz = Schritte-Anzeige, A 2 s halten = Einstellen, C = nächste Betriebsart (1 s halten = Uhrzeit), D = Zeit abgleichen,
              L = Licht (3 s halten = Auto-Licht an/aus)
    Wecker  : D = AL1..AL5, SIG (2 s halten = Ton testen), A = an/aus, A 2 s halten = Zeit stellen (D +, C Stunde/Minute, A fertig)
    Stoppuhr: D Start/Stopp, A Zwischenzeit bzw. Null; Stoppen speichert einen REC-Eintrag (C bis REC, D blättert)
    Timer   : D Start/Pause, A kurz = zurück (angehalten), A 2 s halten = Zeit stellen
    Einstellen (A 2 s halten): C = weiter in Casio-Reihenfolge GOAL, SEC, HOUR, MIN, 12H/24H, YEAR, MONTH, DAY, TONE, LT, PS
              D + (halten = schnell, am Ende wieder von vorn), bei SEC setzt D auf 00, A fertig.
  Die Sommerzeit (DST) stellt man bei der echten Casio über die Handy-App ein, hier im Code (W.dst: 0 auto, 1 an, 2 aus).

  So baust du das ein:
    1) Entweder als eigenes Programm (siehe ORATIO_WATCH_STANDALONE unten) oder in deinen funktionierenden Sketch:
    2) Einmal  watchBegin();   in setup(), danach  watchLoop(gfx);  in loop().
    3) Touch-Koordinaten (0..465) an  watchTouch(x, y, gedrueckt);  geben (deine CST9217-Abfrage).
       Kann dein Touch mehrere Finger, dann besser  watchTouches(anzahl, xs, ys);  (mehrere Finger gleichzeitig).
    4) Optional: Summer/Lautsprecher mit  watchBeepFn = meineFunktion;  anschließen, sonst bleibt die Uhr stumm.
    5) Optional: Lagesensor (QMI8658 auf dem Board): beim Kippen des Handgelenks  watchTilt();  aufrufen (Auto-Licht).
  Benötigt: Arduino_GFX_Library (mit U8g2-Schriften; falls u8g2_font_... nicht gefunden wird, prüfe in der Bibliothek die Zeile
  #define U8G2_FONT_SUPPORT), Preferences (ESP32).
*/
#include <Arduino_GFX_Library.h>
#include <Preferences.h>
#include <math.h>
#include <time.h>
#include <sys/time.h>

#define RGB565(r, g, b) ((uint16_t)((((r) & 0xF8) << 8) | (((g) & 0xFC) << 3) | ((b) >> 3)))
#define PS_IDLE_MS (150UL * 60UL * 1000UL)   /* Power Saving: 150 Minuten ohne Bedienung, nur zwischen 22 und 6 Uhr */
#define AUTO_MS    150000UL                   /* Einstellen/Wecker beenden sich nach 2,5 Minuten ohne Bedienung */
#define STEP_GOAL_DEFAULT 10000

/* ---------- Farben ---------- */
static const uint16_t C_BG    = @@BGCOL@@;
static const uint16_t C_BLUE  = RGB565(0x28, 0x50, 0xB4);
static const uint16_t C_GOLD  = RGB565(0xE0, 0xC4, 0x6C);
static const uint16_t C_RED   = RGB565(0xD4, 0x4C, 0x52);
static const uint16_t C_WHITE = RGB565(0xF4, 0xF6, 0xFB);
static const uint16_t C_INK   = RGB565(0x15, 0x17, 0x1A);
static const uint16_t C_BLACK = RGB565(0x08, 0x09, 0x0B);
static const uint16_t C_LCD   = RGB565(0xC4, 0xCA, 0xB8);
static const uint16_t C_LCDL  = RGB565(0xF8, 0xA2, 0x3C);   /* Licht an: orange */
static const uint16_t C_GLOW  = RGB565(0x5A, 0x32, 0x10);   /* Schein um das Fenster */
static const uint16_t C_FRAME = RGB565(0x34, 0x36, 0x3A);

@@LCDGEO@@
static const uint8_t SEGMAP_N = @@SEGN@@;
static const struct { char c; uint8_t m; } SEGMAP[] = {
@@SEGMAP@@
};
static uint8_t segMask(char ch) {
  if (ch >= 'a' && ch <= 'z') ch -= 32;
  for (uint8_t i = 0; i < SEGMAP_N; i++) if (SEGMAP[i].c == ch) return SEGMAP[i].m;
  return 0;
}

/* ---------- Punktraster-Schrift (3 x 5, 17 x 5 Kästchen) ---------- */
static const struct { char c; const char* rows; } RLG[] = {
@@RLG@@
};
static const uint8_t RLG_N = @@RLGN@@;
/* Breite Schrift: 5 x 5 Punkte, 1 Punkt Abstand (3 Buchstaben = 17 Spalten) */
static const struct { char c; const char* rows; } RLG5[] = {
@@RLG5@@
};
static const uint8_t RLG5_N = @@RLG5N@@;
/* Vierbuchstaben-Wörter (TIME, FIND): schmalere I, F, E, D, damit sie in 17 Spalten passen */
static const struct { char c; const char* rows; } RLG4[] = {
@@RLG4@@
};
static const uint8_t RLG4_N = @@RLG4N@@;

/* ---------- Zustand ---------- */
struct Alarm { uint8_t h, m; bool on; };
enum { M_TIME = 0, M_ALARM, M_ASET, M_SW, M_TM, M_TSET, M_ADJ, M_REC, M_DT };
struct Rec { uint8_t y, mo, d, h, mi; uint32_t ms; };
enum { I_GOAL = 0, I_SEC, I_HOUR, I_MIN, I_H, I_YEAR, I_MONTH, I_DAY, I_TONE, I_LT, I_PS, I_STEP, I_COUNT };
static const char* ADJN[I_COUNT] = { "GOAL", "SEC", "HOUR", "MIN", "12H", "YEAR", "MONTH", "DAY", "TONE", "LT", "PS", "STEP" };

static struct {
  uint8_t mode, view, ai, af, adj, tf;
  Alarm al[5];
  bool sig, h12, mute, ps, bt, lt3, autoL, asleep, psForce, chord, stp;
  uint8_t dst;                 /* 0 auto, 1 an, 2 aus */
  uint32_t steps, goal;
  int32_t off;                 /* Korrektur in Sekunden */
  uint8_t tmMin, tmSec;
  uint32_t light, ring, idle, autoUntil;   /* millis()-Zeitpunkte */
  bool swRun, swFrozen, swTime, tmRun, tmUp;
  uint32_t swStart, swAcc, swFz, tmEnd, tmRem;
  int8_t tmBeep;
  Rec recs[20]; uint8_t nRec, ri, lapNo; int8_t dtOff; uint8_t srch; uint32_t srchAt;
} W;

static void wDefaults() {
  memset(&W, 0, sizeof(W)); W.dtOff = -6;
@@DEFAULTS@@
}

static Preferences prefs;
static bool dirty = true;
static int lastSec = -1;
static int firedKey = -1;

/* Optional: Summer/Lautsprecher anschließen:  watchBeepFn = meinePiepFunktion;  (void meinePiepFunktion(uint16_t ms, uint16_t hz)) */
void (*watchBeepFn)(uint16_t ms, uint16_t hz) = nullptr;
static void watchBeep(uint16_t ms, uint16_t hz) { if (watchBeepFn) watchBeepFn(ms, hz); }

static void wSave() {
  prefs.putBytes("al", W.al, sizeof(W.al));
  prefs.putUChar("flags", (W.sig ? 1 : 0) | (W.h12 ? 2 : 0) | (W.mute ? 4 : 0) | (W.ps ? 8 : 0) | (W.bt ? 16 : 0) | (W.lt3 ? 32 : 0) | (W.stp ? 64 : 0));
  prefs.putUChar("dst", W.dst); prefs.putInt("off", W.off); prefs.putUInt("goal", W.goal);
  prefs.putUChar("tmMin", W.tmMin); prefs.putUChar("tmSec", W.tmSec); prefs.putUChar("dtOff", (uint8_t)W.dtOff);
}
static void wLoad() {
  if (prefs.getBytesLength("al") == sizeof(W.al)) prefs.getBytes("al", W.al, sizeof(W.al));
  uint8_t f = prefs.getUChar("flags", 255);
  if (f != 255) { W.sig = f & 1; W.h12 = f & 2; W.mute = f & 4; W.ps = f & 8; W.bt = f & 16; W.lt3 = f & 32; W.stp = f & 64; }
  W.dst = prefs.getUChar("dst", W.dst); W.off = prefs.getInt("off", W.off); W.goal = prefs.getUInt("goal", W.goal);
  W.dtOff = (int8_t)prefs.getUChar("dtOff", (uint8_t)W.dtOff); W.tmMin = prefs.getUChar("tmMin", W.tmMin); W.tmSec = prefs.getUChar("tmSec", W.tmSec);
  W.tmRem = ((uint32_t)W.tmMin * 60 + W.tmSec) * 1000UL;
}

/* ---------- Zeit ---------- */
static bool dstSystem() { time_t t = time(nullptr); struct tm x; localtime_r(&t, &x); return x.tm_isdst > 0; }
static int shiftH(bool* summer) {
  bool b = dstSystem(), s = (W.dst == 1) || (W.dst == 0 && b);
  if (summer) *summer = s;
  return (s ? 1 : 0) - (b ? 1 : 0);
}
static void wNow(struct tm* out) { time_t t = time(nullptr) + W.off + shiftH(nullptr) * 3600; localtime_r(&t, out); }
static void wSetNow(struct tm* d) {
  d->tm_isdst = -1; time_t target = mktime(d);
  W.off = (int32_t)(target - shiftH(nullptr) * 3600 - time(nullptr)); wSave();
}
static void wLight() { uint32_t t = millis(); if (t < W.ring) return; W.light = t + (W.lt3 ? 3000 : 1500); dirty = true; }
void watchTilt() { if (W.autoL && !W.asleep) wLight(); }
static uint32_t swMs() { return W.swRun ? W.swAcc + (millis() - W.swStart) : W.swAcc; }
static uint32_t tmMs() { if (!W.tmRun) return W.tmRem; uint32_t t = millis(); return (t >= W.tmEnd) ? 0 : W.tmEnd - t; }
static uint32_t tmSetMs() { return ((uint32_t)W.tmMin * 60 + W.tmSec) * 1000UL; }

static void wAdjust(int dir) {
  struct tm d; wNow(&d);
  switch (W.adj) {
    case I_GOAL: { long g = (long)W.goal + 1000; if (g > 50000) g = 1000; W.goal = g; wSave(); return; }
    case I_SEC: { if (dir < 0) return; int s = d.tm_sec; d.tm_sec = 0; if (s >= 30) d.tm_min++; break; }
    case I_HOUR: d.tm_hour = (d.tm_hour + dir + 24) % 24; break;
    case I_MIN: d.tm_min = (d.tm_min + dir + 60) % 60; break;
    case I_H: W.h12 = !W.h12; wSave(); return;
    case I_TONE: W.mute = !W.mute; wSave(); return;
    case I_LT: W.lt3 = !W.lt3; wSave(); return;
    case I_PS: W.ps = !W.ps; wSave(); return;
    case I_STEP: W.stp = !W.stp; wSave(); return;
    case I_YEAR: d.tm_year = (d.tm_year >= 199) ? 100 : d.tm_year + 1; break;
    case I_MONTH: d.tm_mon = (d.tm_mon + dir + 12) % 12; break;
    case I_DAY: {
      struct tm e = d; e.tm_mon += 1; e.tm_mday = 0; mktime(&e); int dm = e.tm_mday;
      d.tm_mday = ((d.tm_mday - 1 + dir + dm) % dm) + 1; break; }
  }
  wSetNow(&d);
}
static bool repeatMode() { return W.mode == M_ASET || W.mode == M_ADJ || W.mode == M_TSET; }
static void wStep(char k) {
  int dir = 1; (void)k;
  if (W.mode == M_ASET) { Alarm& a = W.al[W.ai]; if (W.af == 0) a.h = (a.h + dir + 24) % 24; else a.m = (a.m + dir + 60) % 60; }
  else if (W.mode == M_TSET) {
    if (W.tf == 0) W.tmMin = (W.tmMin + dir + 61) % 61; else W.tmSec = (W.tmSec + dir + 60) % 60;
    if (W.tmMin == 60) W.tmSec = 0;
    W.tmRem = tmSetMs(); W.tmUp = false;
  } else wAdjust(dir);
  wSave(); dirty = true;
}

/* ---------- Tasten: Druck, kurzer Klick beim Loslassen, langes Halten (wie die Casio) ---------- */
static const char KEYS[5] = { 'A', 'B', 'C', 'D', 'L' };
static const uint32_t HOLDMS[5] = { 2000, 0, 1000, 0, 3000 };   /* A 2 s, C 1 s, L 3 s */
static bool kIsDown[5]; static bool kFired[5]; static uint32_t kT[5], kRep[5];

static void wShort(char k) {
  uint32_t t = millis();
  switch (W.mode) {
    case M_TIME:
      if (k == 'A') W.view = W.view ? 0 : 1;
      else if (k == 'C') W.mode = M_SW;
      else if (k == 'D') { if (W.bt) { W.off = 0; wSave(); watchBeep(90, 1500); } W.srch = 1; W.srchAt = t; }
      break;
    case M_ALARM:
      if (k == 'D') W.ai = (W.ai + 1) % 6;
      else if (k == 'C') W.mode = M_TIME;
      else if (k == 'A') { if (W.ai < 5) W.al[W.ai].on = !W.al[W.ai].on; else W.sig = !W.sig; wSave(); }
      break;
    case M_SW:
      if (k == 'D') { if (W.swRun) {
        W.swAcc += t - W.swStart; W.swRun = false;
        struct tm q; wNow(&q); uint32_t ago = (t - W.swStart) / 1000UL; time_t tt = mktime(&q) - ago; localtime_r(&tt, &q);
        if (W.nRec >= 20) { memmove(&W.recs[0], &W.recs[1], sizeof(Rec) * 19); W.nRec = 19; }
        W.recs[W.nRec] = { (uint8_t)((q.tm_year + 1900) % 100), (uint8_t)(q.tm_mon + 1), (uint8_t)q.tm_mday, (uint8_t)q.tm_hour, (uint8_t)q.tm_min, W.swAcc };
        W.ri = W.nRec++;
      } else { if (!W.swAcc) W.lapNo = 0; W.swStart = t; W.swRun = true; }
      W.swFrozen = false; }
      else if (k == 'A') { if (W.swRun) { if (W.swFrozen) W.swFrozen = false; else { W.swFrozen = true; if (W.lapNo < 99) W.lapNo++; W.swFz = W.swAcc + (t - W.swStart); } } else { W.swAcc = 0; W.swFrozen = false; W.lapNo = 0; } }
      else if (k == 'C') W.mode = M_REC;
      break;
    case M_REC:
      if (k == 'D') W.ri = W.nRec ? (W.ri + 1) % W.nRec : 0;
      else if (k == 'C') W.mode = M_TM;
      break;
    case M_DT:
      if (k == 'D') { W.dtOff = W.dtOff >= 14 ? -12 : W.dtOff + 1; wSave(); }
      else if (k == 'C') W.mode = M_ALARM;
      break;
    case M_TM:
      if (k == 'D') {
        if (W.tmRun) { W.tmRem = (t >= W.tmEnd) ? 0 : W.tmEnd - t; W.tmRun = false; }
        else { if (W.tmRem == 0 || W.tmUp) { W.tmRem = tmSetMs(); W.tmUp = false; } if (W.tmRem > 0) { W.tmEnd = t + W.tmRem; W.tmRun = true; W.tmBeep = 0; } }
      } else if (k == 'A') { if (!W.tmRun) { W.tmRem = tmSetMs(); W.tmUp = false; } }
      else if (k == 'C') W.mode = M_DT;
      break;
    case M_ASET:
      if (k == 'C') W.af = W.af ? 0 : 1;
      else if (k == 'A') { W.al[W.ai].on = true; W.mode = M_ALARM; wSave(); }
      break;
    case M_TSET:
      if (k == 'C') W.tf = W.tf ? 0 : 1;
      else if (k == 'A') { W.mode = M_TM; W.tmRem = tmSetMs(); wSave(); }
      break;
    default:
      if (k == 'C') W.adj = (W.adj + 1) % I_COUNT;
      else if (k == 'A') W.mode = M_TIME;
  }
}
static void wLong(char k) {
  if (k == 'A') {
    if (W.mode == M_TIME) { W.mode = M_ADJ; W.adj = 0; }
    else if (W.mode == M_ALARM && W.ai < 5) { W.mode = M_ASET; W.af = 0; }
    else if (W.mode == M_TM && !W.tmRun) { W.mode = M_TSET; W.tf = 0; }
  } else if (k == 'C') {
    if (W.mode == M_ALARM || W.mode == M_SW || W.mode == M_TM || W.mode == M_REC || W.mode == M_DT) W.mode = M_TIME;
  } else if (k == 'L') {
    if (W.mode == M_TIME) { W.autoL = !W.autoL; W.autoUntil = millis() + 6UL * 3600UL * 1000UL; if (!W.mute) watchBeep(120, 1800); }
  }
}
static void keyTone() { if (!W.mute) watchBeep(45, 2300); }
static void kDownEv(int i) {
  uint32_t t = millis(); kIsDown[i] = true; kFired[i] = false; kT[i] = t; kRep[i] = 0; W.idle = t; dirty = true;
  char k = KEYS[i];
  if (W.asleep) { W.asleep = false; W.psForce = false; kFired[i] = true; keyTone(); return; }
  if (t < W.ring) { W.ring = 0; kFired[i] = true; return; }
  keyTone();
  if (k == 'A' || k == 'C') W.srch = 0;
  if (k == 'L') { wLight(); return; }
  if (k == 'D' && repeatMode()) { wStep(k); kRep[i] = t + 500; kFired[i] = true; }
}
static void kUpEv(int i) {
  kIsDown[i] = false; kRep[i] = 0;
  if (kFired[i]) return;
  wShort(KEYS[i]); wSave(); dirty = true;
}
static void kHoldTick() {
  uint32_t t = millis();
  for (int i = 0; i < 5; i++) {
    if (kIsDown[i] && !kFired[i] && HOLDMS[i] && t - kT[i] >= HOLDMS[i]) { kFired[i] = true; wLong(KEYS[i]); wSave(); dirty = true; }
    if (kIsDown[i] && kRep[i] && t >= kRep[i]) { wStep(KEYS[i]); kRep[i] = t + 100; }
  }
  if (W.mode == M_TIME && kIsDown[3] && !kFired[3] && t - kT[3] >= 1000) { kFired[3] = true; W.srch = 2; W.srchAt = t; dirty = true; }
  if (W.mode == M_ALARM && kIsDown[3] && !kFired[3] && t - kT[3] >= 2000) { kFired[3] = true; W.ring = t + 3000; dirty = true; }   /* D halten = Ton testen */
}

/* Touch-Flächen auf den roten Punkten: A, C, L, D (Platz 1 ist unbenutzt, die Uhr hat nur 4 Taster) */
static const int16_t DOTX[5] = { 73, -500, 71, 379, 379 };
static const int16_t DOTY[5] = { 141, -500, 302, 305, 146 };

void watchTouches(int n, const int* xs, const int* ys) {
  bool now[5] = { false, false, false, false, false };
  for (int j = 0; j < n; j++) for (int i = 0; i < 5; i++) { int dx = xs[j] - DOTX[i], dy = ys[j] - DOTY[i]; if (dx * dx + dy * dy < 42 * 42) now[i] = true; }
  for (int i = 0; i < 5; i++) { if (now[i] && !kIsDown[i]) kDownEv(i); else if (!now[i] && kIsDown[i]) kUpEv(i); }
}
void watchTouch(int x, int y, bool down) { if (down) watchTouches(1, &x, &y); else watchTouches(0, nullptr, nullptr); }

/* ---------- Zeichnen ---------- */
static uint16_t mixc(uint16_t a, uint16_t b, uint8_t k) {   /* k 0..255: Anteil von b */
  uint16_t ar = a >> 11, ag = (a >> 5) & 63, ab = a & 31, br = b >> 11, bg = (b >> 5) & 63, bb = b & 31;
  return (uint16_t)((((ar * (255 - k) + br * k) / 255) << 11) | (((ag * (255 - k) + bg * k) / 255) << 5) | ((ab * (255 - k) + bb * k) / 255));
}
static void txt(Arduino_GFX* g, const char* s, int cx, int cy, const uint8_t* font, uint16_t col) {
  g->setFont(font); g->setTextColor(col);
  int16_t x1, y1; uint16_t w, h; g->getTextBounds(s, 0, 0, &x1, &y1, &w, &h);
  g->setCursor(cx - (int)w / 2 - x1, cy - (int)h / 2 - y1); g->print(s);
}
static void rrect(Arduino_GFX* g, int xa, int ya, int xb, int yb, int r, uint16_t c, int w) {
  /* abgerundetes Rechteck wie bei Zeichnung B: grosse runde Ecken, keine Schrägen */
  for (int i = 0; i < w; i++) g->drawRoundRect(xa + i, ya + i, xb - xa - 2 * i, yb - ya - 2 * i, r - i > 1 ? r - i : 1, c);
}
static void shape(Arduino_GFX* g, const int16_t* d, uint16_t col) {
  /* Füllt eine Form (mehrere Umrisse, gerade-ungerade-Regel) aus den Foto-Koordinaten */
  float ymn = 1e9f, ymx = -1e9f;
  for (const int16_t* q = d; *q; q += 1 + 2 * *q) for (int i = 0; i < *q; i++) { float y = LY(q[2 + 2 * i]); if (y < ymn) ymn = y; if (y > ymx) ymx = y; }
  for (int y = (int)ymn; y <= (int)ymx + 1; y++) {
    float yc = y + .5f, xs[40]; int nx = 0;
    for (const int16_t* q = d; *q; q += 1 + 2 * *q) {
      int n = *q;
      for (int i = 0; i < n; i++) {
        int j = (i + 1) % n; float ya = LY(q[2 + 2 * i]), yb = LY(q[2 + 2 * j]);
        if ((ya <= yc) != (yb <= yc) && nx < 40) { float xa = LX(q[1 + 2 * i]), xb = LX(q[1 + 2 * j]); xs[nx++] = xa + (yc - ya) * (xb - xa) / (yb - ya); }
      }
    }
    for (int i = 1; i < nx; i++) { float v = xs[i]; int j = i - 1; while (j >= 0 && xs[j] > v) { xs[j + 1] = xs[j]; j--; } xs[j + 1] = v; }
    for (int i = 0; i + 1 < nx; i += 2) { int xa = (int)(xs[i] + .5f), xb = (int)(xs[i + 1] + .5f); if (xb > xa) g->drawFastHLine(xa, y, xb - xa, col); }
  }
}
static void dseg(Arduino_GFX* g, const TSeg* T, const float* dm, const float* B, uint8_t mask, uint16_t on, uint16_t off) {
  float sx = LCD_S * (B[2] - B[0]) / dm[0], sy = LCD_S * (B[3] - B[1]) / dm[1], ox = LX(B[0]), oy = LY(B[1]);
  for (int s = 0; s < 7; s++) {
    const TSeg& P = T[s]; uint16_t col = ((mask >> s) & 1) ? on : off;
    float cx = 0, cy = 0; for (int i = 0; i < P.n; i++) { cx += P.p[i][0]; cy += P.p[i][1]; } cx /= P.n; cy /= P.n;
    for (int i = 0; i < P.n; i++) { int j = (i + 1) % P.n;
      g->fillTriangle((int)(ox + sx * cx + .5f), (int)(oy + sy * cy + .5f), (int)(ox + sx * P.p[i][0] + .5f), (int)(oy + sy * P.p[i][1] + .5f), (int)(ox + sx * P.p[j][0] + .5f), (int)(oy + sy * P.p[j][1] + .5f), col); }
  }
}
static const char* glyphRows(char ch) {
  if (ch >= 'a' && ch <= 'z') ch -= 32;
  for (uint8_t q = 0; q < RLG_N; q++) if (RLG[q].c == ch) return RLG[q].rows;
  return nullptr;
}
static const char* glyphRows5(char ch) {
  if (ch >= 'a' && ch <= 'z') ch -= 32;
  for (uint8_t q = 0; q < RLG5_N; q++) if (RLG5[q].c == ch) return RLG5[q].rows;
  return nullptr;
}
/* Text ins Punktraster setzen: erst breite Schrift (5 x 5), passt es nicht, die schmale (3 x 5) */
static int gWord = 0; /* 1 MUTE, 2 PSON, 3 PSOF */
static const char* glyphPick(char ch, int pass, int len) {
  if (pass == 0 && gWord) {
    if (gWord == 1) { if (ch == 'U') return "101,101,101,101,111"; if (ch == 'T') return "111,010,010,010,010"; }
    else { if (ch == 'P') return "110,101,110,100,100"; if (ch == 'S') return "011,100,010,001,110"; if (ch == 'O') return "0110,1001,1001,1001,0110"; if (ch == 'N') return "1001,1101,1011,1001,1001"; if (ch == 'F') return "1111,1000,1110,1000,1000"; }
  }
  if (pass == 0 && len == 4) { char u = (ch >= 'a' && ch <= 'z') ? ch - 32 : ch; for (uint8_t q = 0; q < RLG4_N; q++) if (RLG4[q].c == u) return RLG4[q].rows; }
  return pass == 0 ? glyphRows5(ch) : glyphRows(ch);
}
static void matLayout(const char* mat, bool on[17][5]) {
  int ml = (int)strlen(mat); gWord = strcmp(mat, "MUTE") == 0 ? 1 : strcmp(mat, "PSON") == 0 ? 2 : strcmp(mat, "PSOF") == 0 ? 3 : 0;
  for (int pass = 0; pass < 2; pass++) {
    int w = -1; bool ok = true;
    for (int i = 0; mat[i]; i++) { const char* r = glyphPick(mat[i], pass, ml); if (!r) { ok = false; break; } w += (int)(strchr(r, ',') - r) + 1; }
    if (!ok || w > 17 || w < 0) continue;
    int x = (17 - w) / 2;
    for (int i = 0; mat[i]; i++) {
      const char* r = glyphPick(mat[i], pass, ml); int gw = (int)(strchr(r, ',') - r);
      for (int rr = 0; rr < 5; rr++) for (int q = 0; q < gw; q++) if (r[rr * (gw + 1) + q] == '1' && x + q < 17) on[x + q][rr] = true;
      x += gw + 1;
    }
    return;
  }
}

static void drawFace(Arduino_GFX* g) {
  g->fillScreen(C_BG);
  rrect(g, 44, 58, 422, 408, 76, C_BLUE, 4);
  rrect(g, 54, 69, 412, 398, 68, C_WHITE, 1);
  txt(g, "ORATIO", 160, 91, u8g2_font_helvB12_tr, C_WHITE);
  txt(g, "STEP TRACKER", 288, 96, u8g2_font_helvB10_tr, C_GOLD);
  txt(g, "ILLUMINATOR", 235, 118, u8g2_font_helvB12_tr, C_BLUE);
  g->fillTriangle(143, 118, 163, 111, 163, 125, C_BLUE); g->fillTriangle(327, 118, 307, 111, 307, 125, C_BLUE);
  const char* v1 = "ADJUST MODE"; const char* v2 = "SEARCH LIGHT";
  { int yy = 221 - 70; for (int i = 0; v1[i]; i++) { char s[2] = { v1[i], 0 }; if (s[0] != ' ') txt(g, s, 74, yy, u8g2_font_helvB08_tr, C_WHITE); yy += (s[0] == ' ') ? 20 : 11; } }
  { int yy = 221 - 74; for (int i = 0; v2[i]; i++) { char s[2] = { v2[i], 0 }; if (s[0] != ' ') txt(g, s, 379, yy, u8g2_font_helvB08_tr, C_WHITE); yy += (s[0] == ' ') ? 20 : 11; } }
  for (int i = 0; i < 5; i++) if (DOTX[i] > 0) g->fillCircle(DOTX[i], DOTY[i], 5, C_RED);
  shape(g, G_F_WATER, C_RED); shape(g, G_F_RESIST, C_RED); shape(g, G_F_WR, C_RED); shape(g, G_F_BOX, C_RED);
  g->fillRect(88, 352, 274, 3, RGB565(0xB4, 0xB7, 0xBD));
  shape(g, G_F_BLUET, C_GOLD);
}

void watchDraw(Arduino_GFX* g) {
  struct tm n; wNow(&n); bool summer; shiftH(&summer);
  uint32_t t = millis(); bool blink = (t / 450) % 2 == 0, lightOn = t < W.light, ringing = t < W.ring, flash = ringing && (t / 250) % 2 == 0;
  drawFace(g);
  const int x0 = 94, y0 = 140, x1 = 360, y1 = 310;
  uint16_t lcd = lightOn ? C_LCDL : C_LCD;
  if (lightOn) g->fillRoundRect(x0 - 9, y0 - 9, x1 - x0 + 18, y1 - y0 + 18, 21, C_GLOW);
  g->fillRoundRect(x0 - 3, y0 - 3, x1 - x0 + 6, y1 - y0 + 6, 15, C_FRAME);
  g->fillRoundRect(x0, y0, x1 - x0, y1 - y0, 12, lcd);
  if (W.asleep) return;
  const uint16_t ghost = mixc(lcd, C_INK, 12), faint = mixc(lcd, C_INK, 18), dim = mixc(lcd, C_INK, 20);
  g->fillRect(x0, y0 + 30, x1 - x0, 1, mixc(lcd, C_INK, 200)); g->fillRect(x0, y0 + 88, x1 - x0, 1, mixc(lcd, C_INK, 200));
  uint8_t md = W.mode; Alarm* cur = (W.ai < 5) ? &W.al[W.ai] : nullptr;
  bool anyAl = false; for (int i = 0; i < 5; i++) if (W.al[i].on) anyAl = true;
  int hh = n.tm_hour, mi = n.tm_min, ss = n.tm_sec;
  /* PS, 0-100-Balken und Symbole: Formen aus dem Foto der echten Uhr */
  shape(g, G_PS, W.ps ? C_INK : dim); shape(g, G_Z, C_BLACK); shape(g, G_H100, C_BLACK);
  float pct = W.goal ? (float)W.steps / W.goal * 100.f : 0; if (pct > 100) pct = 100; int lit = (int)(20 * pct / 100 + .5f); if (md == M_ADJ && W.adj == I_GOAL && !blink) lit = 0;
  for (int i = 0; i < 20; i++) {
    int xa = (int)(LX(BARX[i]) + .5f), xb = (int)(LX(BARX[i] + BARW) + .5f), ya = (int)(LY(BARY) + .5f), yb = (int)(LY(BARY + BARH) + .5f);
    g->fillRect(xa, ya, xb - xa, yb - ya, i < lit ? C_INK : mixc(lcd, C_INK, 12));
  }
  bool stepsV = (md == M_TIME && W.view == 1) || (md == M_ADJ && (W.adj == I_GOAL || W.adj == I_STEP) && blink), lapOn = (md == M_SW && !W.swFrozen), splOn = (md == M_SW && W.swFrozen);
  shape(g, G_BT, W.bt ? C_INK : dim); shape(g, G_MUTE, W.mute ? C_INK : dim); shape(g, G_STEPS, stepsV ? C_INK : dim);
  shape(g, G_DST, summer ? C_INK : dim); shape(g, G_REC, md == M_REC ? C_INK : dim);
  shape(g, G_LAP, lapOn ? C_INK : dim); shape(g, G_TRID, lapOn ? C_INK : dim); shape(g, G_SPL, splOn ? C_INK : dim); shape(g, G_TRIU, splOn ? C_INK : dim);
  bool showP = W.h12 && (hh >= 12) && (md == M_TIME || md == M_ADJ || md == M_SW); if (md == M_ASET || (md == M_ALARM && cur)) showP = W.h12 && cur && cur->h >= 12;
  shape(g, G_BP, showP ? C_INK : dim);
  { uint16_t bq = W.sig ? C_INK : dim; shape(g, G_SIG1, bq); shape(g, G_SIG2, bq); shape(g, G_SIG3, bq); shape(g, G_SIG4, bq); }
  bool bell = ((md == M_ALARM || md == M_ASET) && cur) ? cur->on : (md == M_ALARM ? W.sig : anyAl); if (ringing) bell = flash;
  shape(g, G_BELL, bell ? C_INK : dim);
  /* Texte */
  static const char* DN[7] = { "SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT" };
  char mat[24] = "", date[24] = "", mainS[24] = "", smallS[8] = "", lab[8] = "", clk8[12]; bool colon = true, sec2 = false, hasDate = false, hasSmall = false, dcol = false, marks = false, graph = false; uint8_t fl = 0; bool sblank = false; char tmp[16];
  snprintf(clk8, sizeof(clk8), "%02d %02d %02d", hh, mi, ss);
  int hd = W.h12 ? (hh % 12 ? hh % 12 : 12) : hh;
  if (md == M_TIME || (md == M_SW && W.swTime)) {
    if (md == M_SW) { strcpy(mat, "SW"); snprintf(date, sizeof(date), "%02d-%2d-%2d", (n.tm_year + 1900) % 100, n.tm_mon + 1, n.tm_mday); hasDate = true; snprintf(mainS, sizeof(mainS), "%2d%02d", hd, mi); sec2 = true; }
    else if (W.view == 0) { strcpy(mat, DN[n.tm_wday]); snprintf(date, sizeof(date), "%02d-%2d-%2d", (n.tm_year + 1900) % 100, n.tm_mon + 1, n.tm_mday); hasDate = true; snprintf(mainS, sizeof(mainS), "%2d%02d", hd, mi); sec2 = true; }
    else { mat[0] = 0; snprintf(date, sizeof(date), "%u", (unsigned)(W.steps > 999999 ? 999999 : W.steps)); hasDate = true; snprintf(mainS, sizeof(mainS), "%2d%02d", hd, mi); sec2 = true; graph = true; }
  } else if (md == M_ALARM || md == M_ASET) {
    strcpy(date, clk8); hasDate = true; dcol = true;
    if (cur) { if (W.ai == 0) strcpy(mat, "ALM"); else snprintf(mat, sizeof(mat), "AL%d", W.ai + 1); strcpy(smallS, cur->on ? "ON" : "--"); hasSmall = true; int ah = W.h12 ? (cur->h % 12 ? cur->h % 12 : 12) : cur->h; snprintf(mainS, sizeof(mainS), "%2d%02d", ah, cur->m); if (md == M_ASET) fl = W.af == 0 ? 1 : 2; }
    else { strcpy(mat, "SIG"); strcpy(mainS, "  00"); strcpy(smallS, W.sig ? "ON" : "--"); hasSmall = true; }
  } else if (md == M_SW) {
    uint32_t e = W.swFrozen ? W.swFz : swMs(); snprintf(mat, sizeof(mat), "%03d", W.lapNo); strcpy(lab, W.swFrozen ? "SPL" : "LAP"); strcpy(date, clk8); hasDate = true; dcol = true; marks = e < 3600000UL;
    if (e >= 3600000UL) { snprintf(mainS, sizeof(mainS), "%2u%02u", (unsigned)(e / 3600000UL), (unsigned)((e / 60000UL) % 60)); snprintf(smallS, sizeof(smallS), "%02u", (unsigned)((e / 1000UL) % 60)); }
    else { snprintf(mainS, sizeof(mainS), "%02u%02u", (unsigned)(e / 60000UL), (unsigned)((e / 1000UL) % 60)); snprintf(smallS, sizeof(smallS), "%02u", (unsigned)((e / 10UL) % 100)); }
    hasSmall = true;
  } else if (md == M_REC) {
    strcpy(lab, "REC");
    if (W.nRec) { Rec* r = &W.recs[W.ri]; snprintf(mat, sizeof(mat), "[%02d]", W.ri + 1); snprintf(date, sizeof(date), "%02d-%2d-%2d", r->y, r->mo, r->d); snprintf(mainS, sizeof(mainS), "%2d%02d", r->h, r->mi); snprintf(smallS, sizeof(smallS), "%02u", (unsigned)((r->ms / 1000UL) % 60)); hasSmall = true; }
    else { strcpy(mat, "[00]"); strcpy(date, "--------"); strcpy(mainS, "----"); }
    hasDate = true;
  } else if (md == M_DT) {
    struct tm b = n, d2; time_t u = mktime(&b) + (time_t)W.dtOff * 3600; localtime_r(&u, &d2);
    int h2 = W.h12 ? (d2.tm_hour % 12 ? d2.tm_hour % 12 : 12) : d2.tm_hour;
    strcpy(mat, "DT"); strcpy(date, clk8); hasDate = true; dcol = true; snprintf(mainS, sizeof(mainS), "%2d%02d", h2, d2.tm_min); snprintf(smallS, sizeof(smallS), "%02d", d2.tm_sec); hasSmall = true;
  } else if (md == M_TM || md == M_TSET) {
    uint32_t tot = (tmMs() + 999) / 1000; strcpy(mat, md == M_TSET ? "SET" : "TMR"); marks = true; if (md == M_TM) { strcpy(date, clk8); hasDate = true; dcol = true; }
    snprintf(mainS, sizeof(mainS), "%02u%02u", (unsigned)(tot / 60), (unsigned)(tot % 60));
    if (md == M_TSET) { snprintf(mainS, sizeof(mainS), "%02u%02u", W.tmMin, W.tmSec); fl = W.tf == 0 ? 1 : 2; }
    else if (W.tmUp && ringing && !flash) mainS[0] = 0;
  } else {
    colon = false; char dd8[24]; snprintf(dd8, sizeof(dd8), "%02d-%2d-%2d", (n.tm_year + 1900) % 100, n.tm_mon + 1, n.tm_mday);
    if (W.adj == I_GOAL) { strcpy(mat, "SET"); if (blink) snprintf(date, sizeof(date), "  %5u", (unsigned)W.goal); else strcpy(date, "        "); hasDate = true; mainS[0] = 0; }
    else if (W.adj == I_STEP) { strcpy(mat, W.stp ? "ON" : "OFF"); if (!blink) mat[0] = 0; mainS[0] = 0; }
    else if (W.adj == I_H || W.adj == I_TONE || W.adj == I_LT || W.adj == I_PS) {
      if (W.adj == I_H) strcpy(mat, W.h12 ? "12H" : "24H"); else if (W.adj == I_TONE) strcpy(mat, "MUTE"); else if (W.adj == I_LT) strcpy(mat, W.lt3 ? "LT3" : "LT1"); else strcpy(mat, W.ps ? "PSON" : "PSOF");
      if (!blink) mat[0] = 0;
      if (W.adj == I_H) { strcpy(date, dd8); hasDate = true; snprintf(mainS, sizeof(mainS), "%2d%02d", hd, mi); colon = true; sec2 = true; }
      else mainS[0] = 0;
    } else {
      strcpy(mat, "SET"); strcpy(date, dd8); hasDate = true; snprintf(mainS, sizeof(mainS), "%2d%02d", hd, mi); colon = true; sec2 = true;
      if (W.adj == I_SEC) sblank = !blink;
      else if (W.adj == I_HOUR) fl = 1;
      else if (W.adj == I_MIN) fl = 2;
      else if (!blink) { if (W.adj == I_YEAR) { date[0] = ' '; date[1] = ' '; } else if (W.adj == I_MONTH) { date[3] = ' '; date[4] = ' '; } else { date[6] = ' '; date[7] = ' '; } }
    }
  }
  (void)tmp;
  uint8_t seg[4]; for (int i = 0; i < 4; i++) seg[i] = segMask(mainS[i] ? mainS[i] : ' ');
  if (fl && !blink && !ringing) { if (fl == 1 || fl >= 3) { seg[0] = 0; seg[1] = 0; } if (fl >= 2) { seg[2] = 0; seg[3] = 0; } }
  { static uint8_t lastMd = 255; static uint32_t mdAt = 0; if (lastMd != md) { lastMd = md; mdAt = t; }
    bool intro = t - mdAt < 1300;
    if (md == M_SW && !W.swTime) { if (intro) strcpy(mat, "STW"); else snprintf(mat, sizeof(mat), "%03d", W.swFrozen ? W.lapNo : W.lapNo + 1); }
    else if (md == M_REC && intro) strcpy(mat, "REC");
    else if (md == M_ADJ && intro) strcpy(mat, "SET");
    else if (md == M_ALARM || md == M_ASET) { if (W.ai < 5) { if (intro && W.ai == 0 && md == M_ALARM) strcpy(mat, "ALM"); else snprintf(mat, sizeof(mat), "AL%d", W.ai + 1); } else strcpy(mat, "SIG"); } }
  int srAnim = -1; bool srBt = false;
  if (md == M_TIME && W.view == 0) {
    uint32_t te = t - W.srchAt;
    if (kIsDown[3] && !kFired[3]) { strcpy(mat, "TIME"); srBt = true; }
    else if (W.srch == 1) { if (te < 11000) { bool so = (te % 920) < 520; strcpy(mat, so ? "TIME" : ""); srBt = so; hasDate = false; srAnim = (int)((te / 220) % 5); } else if (te < 13000) strcpy(mat, "ERR"); else W.srch = 0; }
    else if (W.srch == 2) { if (te < 2000) strcpy(mat, ((te / 250) % 2 == 0) ? "FIND" : ""); else W.srch = 0; }
  }
  if (srBt) shape(g, G_BT, C_INK);
  /* Punktraster 17 x 5: Betriebsart oder Schritte-Diagramm */
  {
    bool on[17][5]; memset(on, 0, sizeof(on));
    if (graph) {
      static const uint8_t GW[24] = { 0, 0, 0, 0, 0, 1, 2, 5, 3, 2, 2, 4, 5, 2, 2, 3, 4, 6, 4, 3, 2, 1, 0, 0 };
      for (int q = 0; q < 17; q++) { int hr = hh - 16 + q, hg = hr >= 0 ? (GW[hr] * 5 + 3) / 6 : 0; for (int r = 0; r < 5; r++) if (4 - r < hg) on[q][r] = true; }
    } else {
      matLayout(mat, on);
    }
    const uint16_t gg = mixc(lcd, C_INK, 11); const float ymid = LY(GRID_Y + 2.5f * GRID_PY);
    for (int q = 0; q < 17; q++) for (int r = 0; r < 5; r++) {
      int xa = (int)(LX(GRID_X + q * GRID_PX) + .5f), xb = (int)(LX(GRID_X + (q + 1) * GRID_PX) + .5f) - 1, ya = (int)(LY(GRID_Y + r * GRID_PY) + .5f), yb = (int)(LY(GRID_Y + (r + 1) * GRID_PY) + .5f) - 1;
      { uint16_t col = on[q][r] ? C_INK : gg; for (int y = ya; y <= yb; y++) { int o = (int)floorf(.1126f * (ymid - y) + .5f); g->drawFastHLine(xa + o, y, xb - xa + 1, col); } }
    }
  }
  char mS[8] = "      "; char mA = 0, mB = 0; bool mAp = false;
  if (hasDate) {
    int dl = strlen(date);
    if (dcol) { mS[0] = clk8[0]; mS[1] = clk8[1]; mS[2] = clk8[3]; mS[3] = clk8[4]; mS[4] = clk8[6]; mS[5] = clk8[7]; mA = ':'; }
    else if (dl == 8 && date[2] == '-' && date[5] == '-') { mS[0] = date[0]; mS[1] = date[1]; mS[2] = date[3]; mS[3] = date[4]; mS[4] = date[6]; mS[5] = date[7]; mA = '-'; mB = '-'; mAp = true; }
    else { int q = 5; for (int i = dl - 1; i >= 0 && q >= 0; i--) if (date[i] != ' ') mS[q--] = date[i]; }
  }
  for (int i = 0; i < 6; i++) { uint8_t m = (mS[i] == '-') ? 0x40 : segMask(mS[i]); if (srAnim >= 0 && i >= 4) { static const uint8_t SRA[5][2] = { { 0, 0x40 }, { 0, 0x07 }, { 0x39, 0x0F }, { 0, 0x39 }, { 0, 0x08 } }; m = SRA[srAnim][i - 4]; } dseg(g, TSEG, TD, INST_M[i], m, C_INK, mixc(lcd, C_INK, 7)); }
  shape(g, G_AP1, mAp ? C_INK : dim); shape(g, G_AP2, dim);
  shape(g, G_DIVU, mA == ':' ? C_INK : dim); shape(g, G_DIVD, mA == ':' ? C_INK : dim); shape(g, G_DIVB, mA == '-' ? C_INK : dim);
  shape(g, G_DASH, mB == '-' ? C_INK : dim); shape(g, G_Q1, mB == '-' ? C_INK : dim); shape(g, G_Q2, mB == '-' ? C_INK : dim);
  shape(g, G_MP, (hasDate && dcol && W.h12 && hh >= 12) ? C_INK : dim);
  for (int i = 0; i < 4; i++) dseg(g, TSEG, TD, INST_B[i], seg[i], C_INK, ghost);
  { uint16_t mk = marks ? C_INK : dim; shape(g, G_BAP, mk); shape(g, G_BQ1, mk); shape(g, G_BQ2, mk); }
  { uint16_t cc = (!marks && colon && mainS[0]) ? (((md == M_TIME || (md == M_SW && W.swTime)) && (ss % 2)) ? faint : C_INK) : dim; shape(g, G_BD1, cc); shape(g, G_BD2, cc); }
  uint8_t s2a = 0, s2b = 0;
  if (sec2) { s2a = segMask('0' + ss / 10); s2b = segMask('0' + ss % 10); if (sblank) { s2a = 0; s2b = 0; } }
  else if (hasSmall) { s2a = segMask(smallS[0]); s2b = segMask(smallS[1]); }
  dseg(g, TSEG, TD, INST_S[0], s2a, C_INK, ghost); dseg(g, TSEG, TD, INST_S[1], s2b, C_INK, ghost);
}

/* ---------- Steuerung ---------- */
void watchSetSteps(uint32_t s) { W.steps = s; dirty = true; }

void watchBegin() {
  setenv("TZ", "CET-1CEST,M3.5.0,M10.5.0/3", 1); tzset();   /* Deutschland; für Frankreich genauso */
  wDefaults(); prefs.begin("owatch", false); wLoad(); W.idle = millis(); dirty = true;
}

bool watchLoop(Arduino_GFX* g) {
  uint32_t t = millis(); struct tm n; wNow(&n);
  kHoldTick();
  /* Wecker und Stundensignal */
  int key = n.tm_yday * 1440 + n.tm_hour * 60 + n.tm_min;
  if (n.tm_sec == 0 && key != firedKey) {
    firedKey = key; bool hit = false;
    for (int i = 0; i < 5; i++) if (W.al[i].on && W.al[i].h == n.tm_hour && W.al[i].m == n.tm_min) hit = true;
    if (hit) { W.ring = t + 10000; W.asleep = false; }
    else if (W.sig && n.tm_min == 0) watchBeep(120, 2000);
  }
  if (t < W.ring) { static int lastSlot = -1; int slot = t / 125; if (slot != lastSlot && slot % 8 < 4) watchBeep(70, 2000); lastSlot = slot; }
  /* Timer: in den letzten 5 Sekunden jede Sekunde piepen, am Ende klingeln */
  if (W.tmRun) {
    if (t >= W.tmEnd) { W.tmRun = false; W.tmRem = 0; W.tmUp = true; W.ring = t + 10000; W.asleep = false; dirty = true; }
    else { int sc = (W.tmEnd - t + 999) / 1000; if (sc >= 1 && sc <= 5 && sc != W.tmBeep) { W.tmBeep = sc; watchBeep(80, 2000); } }
  }
  if (W.autoL && t > W.autoUntil) W.autoL = false;
  if ((W.mode == M_ALARM || W.mode == M_ADJ || W.mode == M_ASET || W.mode == M_TSET) && t - W.idle > AUTO_MS && t >= W.ring) { W.mode = (W.mode == M_TSET) ? M_TM : M_TIME; dirty = true; }
  if (W.ps && !W.asleep && W.mode == M_TIME && t - W.idle > PS_IDLE_MS && (n.tm_hour >= 22 || n.tm_hour < 6 || W.psForce) && t >= W.ring) { W.asleep = true; dirty = true; }
  if (!W.ps && (W.asleep || W.psForce)) { W.asleep = false; W.psForce = false; dirty = true; }
  static uint32_t lastDraw = 0;
  bool needs = dirty || n.tm_sec != lastSec || W.mode != M_TIME || t < W.ring || t < W.light;
  if (needs && t - lastDraw > 50) { lastDraw = t; lastSec = n.tm_sec; dirty = false; watchDraw(g); return true; }
  return false;
}

/* Hilfen zum Testen ohne Touch (z. B. über den Seriellen Monitor): */
void watchPsTest() { W.idle = millis() - PS_IDLE_MS - 1000UL; W.psForce = true; W.ps = true; dirty = true; }

/* ======================================================================
   Eigenes Programm (ohne deinen Sketch): ganz oben in der Datei  #define ORATIO_WATCH_STANDALONE  einfügen.
   Pins und Treiber sind die der Waveshare-Demo für das 1,75"-AMOLED – bitte mit deinem
   funktionierenden Sketch vergleichen. Touch (CST9217) ist hier NICHT enthalten:
   Bedienung zum Testen über den Seriellen Monitor: a b c d l = kurz, A B C D L = lang (Halten),
   t = Handgelenk kippen (Auto-Licht), p = Power Saving testen.
   ====================================================================== */
#ifdef ORATIO_WATCH_STANDALONE
Arduino_DataBus* bus = new Arduino_ESP32QSPI(12 /*CS*/, 38 /*SCK*/, 4, 5, 6, 7);
Arduino_GFX* panel = new Arduino_CO5300(bus, 39 /*RST*/, 0, 466, 466, 6, 0, 0, 0);
Arduino_Canvas* canvas = new Arduino_Canvas(466, 466, panel);
void setup() {
  Serial.begin(115200);
  if (!panel->begin()) Serial.println("Display-Start fehlgeschlagen");
  panel->setBrightness(200);
  watchBegin();
  struct tm tmv = {}; strptime(__DATE__ " " __TIME__, "%b %d %Y %H:%M:%S", &tmv);   /* Startzeit = Zeit des Hochladens; danach im Einstellen-Modus (A lang) stellen */
  struct timeval tv = { mktime(&tmv), 0 }; settimeofday(&tv, nullptr);
}
void loop() {
  while (Serial.available()) {
    char c = Serial.read(); int i = -1;
    for (int q = 0; q < 5; q++) if (c == KEYS[q] || c == KEYS[q] + 32) i = q;
    if (i >= 0) { kDownEv(i); if (c < 'a' && !kFired[i] && HOLDMS[i]) { kFired[i] = true; wLong(KEYS[i]); wSave(); } kUpEv(i); }
    else if (c == 't') watchTilt(); else if (c == 'p') watchPsTest();
  }
  if (watchLoop(canvas)) canvas->flush();
  delay(20);
}
#endif
`;
function lcdGeoCpp(){
  var o = ["/* ---------- Anzeige-Formen: aus dem Foto der echten Uhr ausgemessen (Foto-Koordinaten, 1225 Einheiten = 266 Pixel) ---------- */",
    "#define LCD_S 0.21714f", "static inline float LX(float x) { return 94.0f + (x - 60.0f) * LCD_S; }", "static inline float LY(float y) { return 140.0f + (y - 85.0f) * LCD_S; }"];
  Object.keys(LCDG.g).forEach(function(k){ o.push("static const int16_t G_" + k + "[] = { " + LCDG.g[k].map(function(s){ return (s.length / 2) + ", " + s.map(Math.round).join(", "); }).join(", ") + ", 0 };"); });
  o.push("struct TSeg { uint8_t n; float p[32][2]; };");
  var cf = SEGV.classic3, ks = ["a", "b", "c", "d", "e", "f", "g"], xs = [], ys = [];
  ks.forEach(function(k){ cf.poly[k].forEach(function(q){ xs.push(q[0]); ys.push(q[1]); }); });
  var mx = Math.min.apply(null, xs), my = Math.min.apply(null, ys), R0 = cf.rad || 0;
  o.push("static const TSeg TSEG[7] = {");
  ks.forEach(function(k){ var pl = cf.poly[k], n = pl.length, pts = [];
    for (var i = 0; i < n; i++){ var a = pl[(i + n - 1) % n], b = pl[i], c = pl[(i + 1) % n], l1 = Math.hypot(a[0] - b[0], a[1] - b[1]), l2 = Math.hypot(c[0] - b[0], c[1] - b[1]), r = Math.min(R0, .5 * l1, .5 * l2),
        st = [b[0] + (a[0] - b[0]) * r / l1, b[1] + (a[1] - b[1]) * r / l1], en = [b[0] + (c[0] - b[0]) * r / l2, b[1] + (c[1] - b[1]) * r / l2];
      [0, .33, .66, 1].forEach(function(t){ pts.push([(1 - t) * (1 - t) * st[0] + 2 * t * (1 - t) * b[0] + t * t * en[0] - mx, (1 - t) * (1 - t) * st[1] + 2 * t * (1 - t) * b[1] + t * t * en[1] - my]); }); }
    o.push("  { " + pts.length + ", { " + pts.map(function(q){ return "{" + q[0].toFixed(1) + "f, " + q[1].toFixed(1) + "f}"; }).join(", ") + " } },"); });
  o.push("};");
  o.push("static const float TD[2] = { " + (Math.max.apply(null, xs) - mx).toFixed(1) + "f, " + (Math.max.apply(null, ys) - my).toFixed(1) + "f };");
  [["B", "big"], ["M", "mid"], ["S", "small"]].forEach(function(t){ var I = LCDG.i[t[1]]; o.push("static const float INST_" + t[0] + "[" + I.length + "][4] = { " + I.map(function(b){ return "{" + b.map(function(v){ return v.toFixed(1) + "f"; }).join(", ") + "}"; }).join(", ") + " };"); });
  o.push("static const float BARX[20] = { " + LCDG.bx.map(function(v){ return v.toFixed(1) + "f"; }).join(", ") + " };");
  o.push("static const float BARY = " + LCDG.by.toFixed(1) + "f, BARW = " + LCDG.bw.toFixed(1) + "f, BARH = " + LCDG.bh.toFixed(1) + "f;");
  o.push("static const float GRID_X = 128.2f, GRID_Y = 318.0f, GRID_PX = 23.29f, GRID_PY = 24.8f;");
  return o.join("\n");
}
function watchCode(){
  var cfg = SEGV.classic3, ks = ["a", "b", "c", "d", "e", "f", "g"], f2 = function(v){ return (Math.round(v * 100) / 100).toFixed(2) + "f"; };
  var geo = lcdGeoCpp();
  var sk = Object.keys(SEG), segmap = sk.map(function(k){ return "  { '" + k + "', 0x" + ("0" + SEG[k].toString(16)).slice(-2).toUpperCase() + " },"; }).join("\n");
  var rk5 = Object.keys(RLG5), rlg5 = rk5.map(function(k){ return "  { '" + k + "', \"" + RLG5[k] + "\" },"; }).join("\n");
  var rk4 = Object.keys(RLG4), rlg4 = rk4.map(function(k){ return "  { '" + k + "', \"" + RLG4[k] + "\" },"; }).join("\n");
  var rk = Object.keys(RLG), rlg = rk.map(function(k){ return "  { " + (k === "'" ? "'\\''" : "'" + k + "'") + ", \"" + RLG[k] + "\" },"; }).join("\n");
  var n = parseInt(WS.bg.slice(1), 16), c565 = "0x" + ("0000" + ((((n >> 19) & 31) << 11) | (((n >> 10) & 63) << 5) | ((n >> 3) & 31)).toString(16)).slice(-4).toUpperCase();
  var bl = function(v){ return v ? "true" : "false"; }, dd = { auto: 0, on: 1, off: 2 }[WS.dst] || 0;
  var def = "  W.mode = M_TIME;\n" + WS.al.map(function(a, i){ return "  W.al[" + i + "] = { " + a.h + ", " + a.m + ", " + bl(a.on) + " };"; }).join("\n") + "\n"
    + "  W.sig = " + bl(WS.sig) + "; W.h12 = " + bl(WS.h12) + "; W.mute = " + bl(WS.mute) + "; W.ps = " + bl(WS.ps) + "; W.bt = " + bl(WS.bt) + "; W.lt3 = " + bl(WS.lt3) + "; W.stp = " + bl(WS.stp !== false) + ";\n"
    + "  W.dst = " + dd + "; W.steps = " + WS.steps + "; W.goal = " + WS.goal + ";\n"
    + "  W.tmMin = " + WS.tmMin + "; W.tmSec = " + WS.tmSec + "; W.tmRem = " + (WS.tmMin * 60 + WS.tmSec) * 1000 + "UL;";
  return WATCH_TPL.replace("@@LCDGEO@@", function(){ return geo; }).replace("@@SEGN@@", sk.length).replace("@@SEGMAP@@", segmap).replace("@@RLG@@", rlg).replace("@@RLGN@@", rk.length).replace("@@RLG5@@", rlg5).replace("@@RLG5N@@", rk5.length).replace("@@RLG4@@", rlg4).replace("@@RLG4N@@", rk4.length).replace("@@DEFAULTS@@", def).replace("@@BGCOL@@", c565);
}
MODS.watch5 = { show: function(b){
  var wrap = el("div", "lsplit"), left = el("div", "lcard"), right = el("div", "lcard");
  wrap.appendChild(left); wrap.appendChild(right); b.appendChild(wrap);
  var cv = el("canvas", "wcv"); cv.width = 932; cv.height = 932; cv.id = "wcv"; left.appendChild(cv);
  var status = el("p", "wstat", ""); left.appendChild(status);
  var help = el("div", "whelp", ""); left.appendChild(help);
  left.appendChild(el("p", "lmut", L("Die vier Tasten sind so angeordnet wie an der Uhr: links ADJUST (oben) und MODE (unten), rechts LIGHT (oben) und SEARCH (unten). Du kannst sie unten anklicken oder die roten Punkte im Bild antippen. Halten funktioniert wie bei der echten Casio: ADJUST 2 Sek. = Einstellen, MODE 1 Sek. = zurück zur Uhrzeit, LIGHT 3 Sek. = Auto-Licht, SEARCH 1 Sek. = FIND.", "Les quatre boutons sont placés comme sur la montre : à gauche ADJUST (haut) et MODE (bas), à droite LIGHT (haut) et SEARCH (bas). Clique-les ci-dessous ou touche les points rouges de l’image. Le maintien fonctionne comme sur la vraie Casio : ADJUST 2 s = réglage, MODE 1 s = retour à l’heure, LIGHT 3 s = Auto Light, SEARCH 1 s = FIND.")));
  var bt = el("div", "wbtns"); left.appendChild(bt);
  [["A", "ADJUST", L("Einstellen (2 Sek. halten)", "Réglage (maintenir 2 s)")], ["L", "LIGHT", L("Beleuchtung", "Éclairage")], ["C", "MODE", L("Betriebsart wechseln", "Changer de mode")], ["D", "SEARCH", L("Suchen · Wert ändern · Start", "Chercher · changer la valeur · départ")]].forEach(function(x){
    var k = x[0], bb = el("button", "lbtn wb", "<b>" + x[1] + "</b><em>" + x[2] + "</em><small></small>"); bb.dataset.k = k;
    bb.onpointerdown = function(e){ wsDown(k); upd(); e.preventDefault(); try { bb.setPointerCapture(e.pointerId); } catch (y) {} };
    bb.onpointerup = bb.onpointercancel = function(){ wsUp(k); upd(); };
    bb.oncontextmenu = function(e){ e.preventDefault(); };
    bt.appendChild(bb); });
  /* Touch auf die roten Punkte im Bild (mehrere Finger möglich) */
  var DOT = { A: [73, 141], C: [71, 302], L: [379, 146], D: [379, 305] }, ptr = {};
  cv.onpointerdown = function(e){ var r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 466, y = (e.clientY - r.top) / r.height * 466, hit = null; for (var k in DOT) if (Math.hypot(DOT[k][0] - x, DOT[k][1] - y) < 30) hit = k; if (!hit) return; ptr[e.pointerId] = hit; try { cv.setPointerCapture(e.pointerId); } catch (y2) {} wsDown(hit); upd(); e.preventDefault(); };
  cv.onpointerup = cv.onpointercancel = function(e){ var h = ptr[e.pointerId]; delete ptr[e.pointerId]; if (h){ wsUp(h); upd(); } };
  cv.style.cursor = "pointer"; cv.style.touchAction = "none";
  /* Rechte Seite: Einstellungen */
  right.innerHTML = "<h2>" + L("Einstellungen", "Réglages") + "</h2>";
  var op = el("div", "wopt"); right.appendChild(op);
  function row(lbl, node){ var l = el("label", "", "<span>" + lbl + "</span>"); l.appendChild(node); op.appendChild(l); return l; }
  function sel(opts, get, set){ var s = el("select", "wsel"); opts.forEach(function(o){ var x = el("option", "", o[1]); x.value = o[0]; s.appendChild(x); }); s.onchange = function(){ set(s.value); wsSave(); upd(); }; s._g = get; return s; }
  function chk(get, set){ var i = el("input"); i.type = "checkbox"; i.onchange = function(){ set(i.checked); wsSave(); upd(); }; i._g = get; return i; }
  var ctl = [];
  var c12 = sel([["24", "24 h"], ["12", "12 h (AM/PM)"]], function(){ return WS.h12 ? "12" : "24"; }, function(v){ WS.h12 = v === "12"; }); ctl.push(c12); row(L("Zeitformat", "Format de l’heure"), c12);
  var cds = sel([["auto", L("Automatisch", "Automatique")], ["on", L("Sommerzeit an", "Heure d’été on")], ["off", L("Sommerzeit aus", "Heure d’été off")]], function(){ return WS.dst; }, function(v){ WS.dst = v; }); ctl.push(cds); row(L("Sommerzeit (DST) – bei der Casio über die Handy-App", "Heure d’été (DST) – sur la Casio via l’appli"), cds);
  var cmu = chk(function(){ return WS.mute; }, function(v){ WS.mute = v; }); ctl.push(cmu); row(L("Tastentöne aus (MUTE)", "Bips touches off (MUTE)"), cmu);
  var csi = chk(function(){ return WS.sig; }, function(v){ WS.sig = v; }); ctl.push(csi); row(L("Stundensignal (SIG)", "Signal horaire (SIG)"), csi);
  var cps = chk(function(){ return WS.ps; }, function(v){ WS.ps = v; }); ctl.push(cps); row(L("Energiesparen (PS)", "Économie d’énergie (PS)"), cps);
  var cbt = chk(function(){ return WS.bt; }, function(v){ WS.bt = v; }); ctl.push(cbt); row(L("Handy verbunden (Balken)", "Téléphone connecté (barres)"), cbt);
  op.appendChild(el("h3", "wh3", L("Wecker", "Alarmes")));
  for (var q = 0; q < 5; q++) (function(q){
    var l = el("label", "wal", "<span>AL" + (q + 1) + "</span>"), ti = el("input"), ck = el("input"); ti.type = "time"; ck.type = "checkbox";
    ti.onchange = function(){ var p = ti.value.split(":"); if (p.length === 2){ WS.al[q].h = +p[0]; WS.al[q].m = +p[1]; wsSave(); upd(); } };
    ck.onchange = function(){ WS.al[q].on = ck.checked; wsSave(); upd(); };
    ti._g = function(){ return ("0" + WS.al[q].h).slice(-2) + ":" + ("0" + WS.al[q].m).slice(-2); }; ck._g = function(){ return WS.al[q].on; };
    l.appendChild(ti); l.appendChild(ck); op.appendChild(l); ctl.push(ti); ctl.push(ck); })(q);
  op.appendChild(el("h3", "wh3", L("Schritte", "Pas")));
  var sr = el("input"); sr.type = "range"; sr.min = 0; sr.max = 12000; sr.step = 50; sr.oninput = function(){ WS.steps = +sr.value; wsSave(); upd(); }; sr._g = function(){ return WS.steps; }; ctl.push(sr);
  var sl = el("label", "", "<span id='wsst'></span>"); sl.appendChild(sr); op.appendChild(sl);
  var cg = sel([["5000", "5 000"], ["8000", "8 000"], ["10000", "10 000"]], function(){ return String(WS.goal); }, function(v){ WS.goal = +v; }); ctl.push(cg); row(L("Tagesziel (Schritte)", "Objectif quotidien (pas)"), cg);
  var tl2 = el("div", "lrow"); tl2.style.marginTop = "8px";
  var tb = el("button", "lbtn", L("⌚ Handgelenk kippen (Auto-Licht)", "⌚ Incliner le poignet (Auto Light)")); tb.onclick = function(){ wsTilt(); upd(); }; tl2.appendChild(tb);
  var pb = el("button", "lbtn", L("🌙 PS testen (150 Min. Ruhe)", "🌙 Tester PS (150 min de repos)")); pb.onclick = function(){ WS.idle = Date.now() - 151 * 60000; WS.psForce = true; if (!WS.ps) { WS.ps = true; wsSave(); } upd(); }; tl2.appendChild(pb);
  op.appendChild(tl2);
  var bgl = el("label", "", "<span>" + L("Hintergrund", "Fond") + "</span>"), bgi = el("input"); bgi.type = "color"; bgi.value = WS.bg; bgi.oninput = function(){ WS.bg = bgi.value; WO.bg = bgi.value; wsSave(); }; bgl.appendChild(bgi); op.appendChild(bgl);
  var r = el("div", "lrow"); r.style.marginTop = "14px";
  var png = el("button", "lbtn pri", L("Als PNG speichern", "Enregistrer en PNG")); png.onclick = function(){ cv.toBlob(function(bl){ if (bl) save("oratio-watch.png", bl); }); }; r.appendChild(png);
  var rs = el("button", "lbtn", L("Zurücksetzen", "Réinitialiser")); rs.onclick = function(){ WS = wsDefault(); WO.bg = WS.bg; wsSave(); route(); }; r.appendChild(rs); right.appendChild(r);
  /* Erklär-Liste */
  var ex = el("div", "lcard wex"); b.appendChild(ex);
  ex.innerHTML = "<h2>" + L("Was bedeuten die Anzeigen?", "Que signifient les affichages ?") + "</h2><p class='lmut'>" + L("Die Zeile leuchtet, wenn die Anzeige gerade an ist. Grundlage: Casio-Bedienungsanleitung (Mobile-Link-Uhren mit Schrittzähler).", "La ligne s’allume quand l’affichage est actif. Source : manuel Casio (montres Mobile Link avec podomètre).") + "</p>";
  var EX = [
    ["PS", L("Energiesparen", "Économie d’énergie"), L("Power Saving. Ist PS an und die Uhr wird etwa 150 Minuten nicht bedient – nur zwischen 22 und 6 Uhr –, schaltet sich die Anzeige aus. Jede Taste weckt sie wieder. Zum Ausprobieren: Knopf „PS testen“ unter den Einstellungen.", "Power Saving. Si PS est activé et que la montre n’est pas utilisée pendant environ 150 minutes – seulement entre 22 h et 6 h –, l’écran s’éteint. Toute touche le rallume. Pour essayer : bouton « Tester PS » sous les réglages."), function(){ return WS.ps; }],
    ["0 ▮▮▮ 100", L("Schrittziel-Balken", "Barre de l’objectif de pas"), L("Fortschritt zum Tagesziel der Schritte, von 0 bis 100 Prozent. Jeder Balken sind rund 4 Prozent.", "Progression vers l’objectif quotidien de pas, de 0 à 100 %. Chaque barre vaut environ 4 %."), function(){ return WS.steps > 0; }],
    ["MUTE", L("Tastentöne aus", "Bips désactivés"), L("Die Tastentöne sind abgeschaltet. Der Wecker klingelt trotzdem.", "Les bips des touches sont désactivés. L’alarme sonne quand même."), function(){ return WS.mute; }],
    ["▮)))", L("Stundensignal", "Signal horaire"), L("Die vier Striche links der Glocke: Zur vollen Stunde piept die Uhr einmal. Einschalten im Wecker-Modus (C) mit D bis SIG und A.", "Les quatre traits à gauche de la cloche : la montre bipe à chaque heure pile. Activer en mode alarme (C) : D jusqu’à SIG, puis A."), function(){ return WS.sig; }],
    ["DST", L("Sommerzeit", "Heure d’été"), L("Daylight Saving Time: Die Uhr zeigt gerade Sommerzeit (eine Stunde vor der Winterzeit). Einstellbar auf Automatisch, An oder Aus.", "Daylight Saving Time : la montre affiche l’heure d’été (une heure de plus que l’heure d’hiver). Réglable : auto, on ou off."), function(){ return wsShift().summer; }],
    ["P", L("P wie PM (nachmittags)", "P comme PM (après-midi)"), L("Im 12-Stunden-Format steht P vor der Uhrzeit, wenn es nachmittags ist (12:00 bis 23:59). Ohne P ist es vormittags. Im 24-Stunden-Format erscheint es nie.", "En format 12 h, P devant l’heure indique l’après-midi (12 h 00 à 23 h 59). Sans P : matin. Jamais affiché en format 24 h."), function(){ return WS.h12 && wsNow().getHours() >= 12; }],
    ["ᛒ", L("Handy-Verbindung", "Connexion au téléphone"), L("Das Bluetooth-Zeichen oben rechts: Die Uhr ist per Bluetooth (Mobile Link) mit dem Handy verbunden. Dann kann das Handy die Uhrzeit abgleichen.", "Le symbole Bluetooth en haut à droite : la montre est connectée au téléphone (Mobile Link). Le téléphone peut alors régler l’heure."), function(){ return WS.bt; }],
    ["🔔", L("Wecker an", "Alarme activée"), L("Mindestens ein Wecker ist eingeschaltet. Im Wecker-Modus zeigt die Glocke, ob der gerade angezeigte Wecker (AL1 bis AL5) an ist.", "Au moins une alarme est activée. En mode alarme, la cloche indique si l’alarme affichée (AL1 à AL5) est active."), function(){ return WS.al.some(function(a){ return a.on; }); }],
    ["SUN … SAT", L("Wochentag und Datum", "Jour et date"), L("Links in der Punktmatrix steht der Wochentag, rechts daneben Jahr-Monat-Tag. Die Betriebsart (AL1, STEP, SEC …) erscheint an derselben Stelle.", "À gauche en matrice de points : le jour de la semaine ; à droite : année-mois-jour. Le mode (AL1, STEP, SEC …) s’affiche au même endroit."), function(){ return WS.mode === "time"; }]
  ];
  var exl = el("div", "wexl"); ex.appendChild(exl); var exr = [];
  EX.forEach(function(e){ var d = el("div", "wexr", "<b>" + e[0] + "</b><div><strong>" + esc2(e[1]) + "</strong><p>" + esc2(e[2]) + "</p></div><i></i>"); exl.appendChild(d); exr.push([d, e[3]]); });
  function esc2(s){ return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  var bx = el("div", "wexb", "<h3>" + L("Tasten (wie bei der Casio, Module 3552/3567)", "Touches (comme sur la Casio, modules 3552/3567)") + "</h3><ul>"
    + "<li><b>A</b> (" + L("oben links", "en haut à gauche") + "): " + L("Uhrzeit: kurz = Schritte-Anzeige an/aus; 2 Sek. halten = Einstellen (wo es etwas zu stellen gibt); Wecker: kurz = an/aus; Stoppuhr: Zwischenzeit / Null; Timer: zurücksetzen", "heure : court = affichage des pas on/off ; maintenir 2 s = réglage ; alarme : court = on/off ; chrono : intermédiaire / zéro ; minuteur : remise à zéro") + "</li>"
    + "<li><b>C</b> (" + L("unten links", "en bas à gauche") + "): " + L("Betriebsart weiter (Uhrzeit → Stoppuhr → REC → Timer → DT → Wecker); 1 Sek. halten = zurück zur Uhrzeit; im Einstellen: nächste Einstellung", "mode suivant (heure → chrono → REC → minuteur → DT → alarme) ; maintenir 1 s = retour à l’heure ; en réglage : réglage suivant") + "</li>"
    + "<li><b>D</b> (" + L("unten rechts", "en bas à droite") + "): " + L("Uhrzeit: Zeit mit Handy abgleichen; Wecker: nächster Wecker (2 Sek. halten = Ton testen); Stoppuhr/Timer: Start/Stopp; REC: nächster Eintrag; DT: Zweitzeit +1 Std.; Einstellen: Wert + (am Ende wieder von vorn)", "heure : synchroniser avec le téléphone ; alarme : alarme suivante (2 s = test du son) ; chrono/minuteur : départ/arrêt ; REC : enregistrement suivant ; DT : heure +1 h ; réglage : valeur +") + "</li>"
    + "<li><b>L</b> (" + L("oben rechts", "en haut à droite") + "): " + L("Licht (1,5 oder 3 Sekunden, einstellbar); 3 Sek. halten in der Uhrzeit = Auto-Licht an/aus", "éclairage (1,5 ou 3 secondes, réglable) ; maintenir 3 s en mode heure = Auto Light on/off") + "</li></ul>"
    + "<h3>" + L("Wecker stellen", "Régler une alarme") + "</h3><ol><li>" + L("C drücken: Wecker-Modus, in der Punktmatrix steht AL1.", "Appuie sur C : mode alarme, AL1 s’affiche.") + "</li><li>" + L("D drücken: weiter zu AL2 bis AL5 und SIG (Stundensignal).", "D : AL2 à AL5, puis SIG (signal horaire).") + "</li><li>" + L("A 2 Sekunden halten: die Stunde blinkt. D = +, B = − (halten = schnell).", "Maintenir A 2 s : l’heure clignote. D = +, B = − (maintenir = rapide).") + "</li><li>" + L("C drücken: jetzt blinkt die Minute. D / B stellen.", "C : la minute clignote. Régler avec D / B.") + "</li><li>" + L("A drücken: fertig, der Wecker ist an (Glocke leuchtet). Kurz A im Wecker-Modus schaltet ihn an oder aus.", "A : terminé, l’alarme est active (cloche allumée). A bref en mode alarme l’active ou la coupe.") + "</li></ol>"
    + "<h3>" + L("Uhrzeit, Datum, Töne einstellen", "Régler heure, date, sons") + "</h3><p>" + L("A 2 Sekunden halten, dann mit C durch die Liste in der Reihenfolge der Casio: GOAL (Schrittziel), SEC, HOUR, MIN, 12H/24H, YEAR, MONTH, DAY, TONE, LT (Leuchtdauer 1 oder 3), PS. D = +, B = − (halten = schnell), bei SEC setzt D die Sekunden auf 00. A beendet. Nach etwa 2,5 Minuten ohne Bedienung beendet sich das Einstellen von selbst. Die Sommerzeit (DST) stellt man bei der Casio über die Handy-App ein, hier unter „Einstellungen“.", "Maintenir A 2 s, puis C pour parcourir dans l’ordre Casio : GOAL (objectif de pas), SEC, HOUR, MIN, 12H/24H, YEAR, MONTH, DAY, TONE, LT (durée 1 ou 3), PS. D = +, B = − (maintenir = rapide), SEC : D remet les secondes à 00. A termine. Après environ 2,5 minutes sans action, le réglage se ferme seul. L’heure d’été (DST) se règle sur la Casio via l’appli, ici sous « Réglages ».") + "</p>"
    + "<h3>" + L("Stoppuhr und Timer", "Chronomètre et minuteur") + "</h3><p>" + L("C bis LAP-Anzeige: D startet und stoppt, B = Zwischenzeit (SPL, Zähler 001…) bzw. bei Stopp Null; jedes Stoppen speichert einen Eintrag, den du mit C bis REC ansiehst (D/B blättern). Weiter mit C bis TMR: A 2 Sekunden halten, Minute und Sekunde stellen (C wechselt), A fertig, dann D = Start / Pause. In den letzten 5 Sekunden piept es jede Sekunde, am Ende klingelt der Timer.", "C jusqu’au chrono : D démarre et arrête, B = temps intermédiaire (SPL, compteur 001…), à l’arrêt remise à zéro ; chaque arrêt enregistre une entrée, visible avec C jusqu’à REC (D/B pour feuilleter). C jusqu’à TMR : maintenir A 2 s, régler minute et seconde (C change), A termine, puis D = départ / pause. Pendant les 5 dernières secondes la montre bipe chaque seconde ; à la fin le minuteur sonne.") + "</p>");
  ex.appendChild(bx);
  /* Code */
  var cc = el("div", "lcard"); b.appendChild(cc);
  cc.innerHTML = "<h2>" + L("Kompletter Code für deine Uhr", "Code complet pour ta montre") + "</h2><p class='lmut'>" + L("Das ist die ganze Uhr als Arduino-Programm (nicht nur die Farben): Zifferblatt mit allen Segmenten, fünf Touch-Punkte A, B, C, D und L am Rand deines runden Displays (kurz tippen und halten wie bei der Casio), orange Licht mit Auto-Licht, Wecker 1 bis 5, Stundensignal, Stoppuhr, Timer, Sommerzeit, 12/24 Stunden, Energiesparen, Schrittziel-Balken und alle Einstellungen in Casio-Reihenfolge. Es ist für das Waveshare ESP32-S3 1,75″ AMOLED geschrieben (Arduino_GFX). Der Code hängt am Programm hier: was du oben änderst (Wecker, Hintergrund, Ziel …), steckt beim Kopieren schon drin.", "C’est toute la montre en programme Arduino (pas seulement les couleurs) : cadran avec tous les segments, cinq points tactiles A, B, C, D et L au bord de ton écran rond (appui court et maintien comme sur la Casio), lumière orange avec Auto Light, alarmes 1 à 5, signal horaire, chronomètre, minuteur, heure d’été, 12/24 heures, économie d’énergie, barre d’objectif de pas et tous les réglages dans l’ordre Casio. Écrit pour le Waveshare ESP32-S3 AMOLED 1,75″ (Arduino_GFX). Le code suit le programme ci-dessus : ce que tu changes (alarmes, fond, objectif …) est déjà dedans quand tu le copies.") + "</p>";
  var cd = el("textarea", "code"); cd.readOnly = true; cd.style.height = "340px"; cd.value = watchCode(); cc.appendChild(cd);
  var cr = el("div", "lrow"); cr.style.marginTop = "10px"; cc.appendChild(cr);
  var cpb = el("button", "lbtn", L("Code kopieren", "Copier le code")); cpb.onclick = function(){ copy(cd.value, cd, function(){ cpb.textContent = L("Kopiert ✓", "Copié ✓"); setTimeout(function(){ cpb.textContent = L("Code kopieren", "Copier le code"); }, 1500); }); }; cr.appendChild(cpb);
  var dl = el("button", "lbtn pri", L("Als oratio_watch.ino speichern", "Enregistrer oratio_watch.ino")); dl.onclick = function(){ save("oratio_watch.ino", new Blob([cd.value], { type: "text/plain" })); }; cr.appendChild(dl);
  var ctx = cv.getContext("2d");
  function upd(){
    ctl.forEach(function(c){ var v = c._g(); if (c.type === "checkbox") c.checked = !!v; else if (document.activeElement !== c) c.value = v; });
    var s = document.getElementById("wsst"); if (s) s.textContent = L("Schritte heute: ", "Pas aujourd’hui : ") + WS.steps;
    var h = wsHelp(); bt.querySelectorAll("button").forEach(function(x){ x.querySelector("small").textContent = h[x.dataset.k]; });
    var md = WS.mode, hi = wsHoldInfo(), txt = md === "time" ? L("Uhrzeit", "Heure") + (WS.view ? " · " + L("Schritte", "Pas") : "") : md === "alarm" ? L("Wecker-Modus", "Mode alarme") : md === "aset" ? L("Wecker stellen: ", "Régler l’alarme : ") + (WS.af ? L("Minute", "minute") : L("Stunde", "heure")) : md === "sw" ? L("Stoppuhr", "Chronomètre") : md === "rec" ? L("Speicher (REC)", "Mémoire (REC)") : md === "dt" ? L("Zweitzeit (DT)", "Double fuseau (DT)") : md === "tm" ? L("Timer", "Minuteur") : md === "tset" ? L("Timer stellen: ", "Régler le minuteur : ") + (WS.tf ? L("Sekunde", "seconde") : L("Minute", "minute")) : L("Einstellen: ", "Réglage : ") + ADJN[ADJ[WS.adj]][1];
    if (hi) txt = hi[0] + " " + L("halten …", "maintenir …") + " " + hi[1].toFixed(1) + " / " + hi[2].toFixed(0) + " s";
    status.textContent = txt; status.className = "wstat" + (md === "time" && !hi ? "" : " on");
    help.innerHTML = ""; }
  setInterval(function(){ if (!cv.isConnected) return; exr.forEach(function(x){ var on = !!x[1](); x[0].classList.toggle("on", on); x[0].querySelector("i").textContent = on ? L("an", "on") : L("aus", "off"); }); wsTick(); }, 250);
  upd(); setInterval(function(){ if (cv.isConnected) upd(); }, 200); setInterval(function(){ if (cv.isConnected) wsHoldTick(); }, 50);
  WO.bg = WS.bg; MODS.watch5.t = true;
  (function loop(){ if (!MODS.watch5.t || !cv.isConnected) return; drawWatch(ctx); requestAnimationFrame(loop); })();
}, stop: function(){ MODS.watch5.t = false; } };

/* ---------- Uhren-Auswahl: alle Zifferblätter ---------- */
MODS.watch = { show: function(b){
  var o = sv("watchface"), cur = (o && o.f) || "casio5";
  var ch = el("div", "fchips"); ch.style.marginBottom = "14px"; b.appendChild(ch);
  [["klassik", L("Klassik", "Classique")], ["neon", "Neon"], ["minimal", "Minimal"], ["digital", "Digital"], ["binaer", L("Binär", "Binaire")], ["platine", L("Binär · Platine", "Binaire · circuit")], ["platine2", L("Binär · Platine Gold", "Binaire · circuit or")], ["casio", L("Retro-LCD 1", "LCD rétro 1")], ["casio2", L("Retro-LCD 2", "LCD rétro 2")], ["casio3", L("Retro-LCD 3", "LCD rétro 3")], ["casio4", L("Retro-LCD 4", "LCD rétro 4")], ["casio5", L("Retro-LCD 5 · bedienbar", "LCD rétro 5 · utilisable")], ["casio6", L("Retro-LCD 6", "LCD rétro 6")]].forEach(function(f){
    var x = el("button", "lbtn" + (cur === f[0] ? " on" : ""), f[1]); x.onclick = function(){ st("watchface", { f: f[0] }); route(); }; ch.appendChild(x); });
  var host = el("div"); b.appendChild(host);
  if (cur === "casio5") MODS.watch5.show(host);
  else { WOo.face = cur; st("watchO", WOo); MODS.watchO.show(host); }
}, stop: function(){ MODS.watch5.t = false; MODS.watchO.t = false; } };
/* ---------- WATCH ---------- */
var WOo = { face: "klassik", bg: "#0a0e18", acc: "#2fe38a", hand: "#f2f5ff", sec: true, bat: true, lvl: 78, date: true };
MODS.watchO = { show: function(b){
  var o = sv("watchO"); if (o) for (var k in o) WOo[k] = o[k];
  var wrap = el("div", "lsplit"), left = el("div", "lcard"), right = el("div", "lcard");
  wrap.appendChild(left); wrap.appendChild(right); b.appendChild(wrap);
  var cv = el("canvas", "wcv"); cv.width = 932; cv.height = 932; cv.id = "wcv"; left.appendChild(cv);
  left.appendChild(el("p", "lmut", L("466 × 466 Pixel, gezeichnet nur aus Kreisen, Bögen, Linien und Rechtecken – genau wie die Formen im Formen-PDF. Zeigerwinkel: 30° pro Stunde, 6° pro Minute und Sekunde.", "466 × 466 pixels, dessiné uniquement avec des cercles, arcs, lignes et rectangles – comme les formes du PDF. Angles : 30° par heure, 6° par minute et seconde.")));
  right.innerHTML = "<h2>" + L("Zifferblatt gestalten", "Personnaliser le cadran") + "</h2>";

  var op = el("div", "wopt");
  function col(lbl, key){ var l = el("label", "", "<span>" + lbl + "</span>"), i = el("input"); i.type = "color"; i.value = WOo[key]; i.oninput = function(){ WOo[key] = i.value; st("watchO", WOo); }; l.appendChild(i); op.appendChild(l); }
  function chk(lbl, key){ var l = el("label", "", "<span>" + lbl + "</span>"), i = el("input"); i.type = "checkbox"; i.checked = WOo[key]; i.onchange = function(){ WOo[key] = i.checked; st("watchO", WOo); }; l.appendChild(i); op.appendChild(l); }
  col(L("Hintergrund", "Fond"), "bg"); col(L("Akzentfarbe", "Couleur d’accent"), "acc"); col(L("Zeiger", "Aiguilles"), "hand");
  chk(L("Sekundenzeiger", "Trotteuse"), "sec"); chk(L("Batterie-Bogen", "Arc de batterie"), "bat"); chk(L("Datum", "Date"), "date");
  var lv = el("label", "", "<span>" + L("Akku-Stand", "Niveau batterie") + "</span>"), ri = el("input"); ri.type = "range"; ri.min = 0; ri.max = 100; ri.value = WOo.lvl; ri.oninput = function(){ WOo.lvl = +ri.value; st("watchO", WOo); }; lv.appendChild(ri); op.appendChild(lv);
  right.appendChild(op);
  var r = el("div", "lrow"); r.style.marginTop = "14px";
  var cd = el("textarea", "code"); cd.readOnly = true; cd.style.height = "130px"; cd.style.marginTop = "14px";
  function mkcode(){ function c565(h){ var n = parseInt(h.slice(1), 16); return "0x" + ("0000" + ((((n >> 19) & 31) << 11) | (((n >> 10) & 63) << 5) | ((n >> 3) & 31)).toString(16)).slice(-4).toUpperCase(); }
    cd.value = "// Oratio Watch – Farben (RGB565) für dein Watchface\n#define WF_STIL      \"" + WOo.face + "\"\n#define WF_HINTERGRUND " + c565(WOo.bg) + "\n#define WF_AKZENT      " + c565(WOo.acc) + "\n#define WF_ZEIGER      " + c565(WOo.hand) + "\n#define WF_SEKUNDEN    " + (WOo.sec ? 1 : 0) + "\n#define WF_BATTERIEBOGEN " + (WOo.bat ? 1 : 0) + "\n// Zeigerwinkel: Stunde = (h%12 + min/60) * 30, Minute = (min + s/60) * 6, Sekunde = s * 6"; }
  setInterval(function(){ if (!cd.isConnected) return; mkcode(); }, 500); mkcode();
  var cpb = el("button", "lbtn", L("Farben als Code kopieren", "Copier les couleurs")); cpb.onclick = function(){ copy(cd.value, cd, function(){ cpb.textContent = L("Kopiert ✓", "Copié ✓"); setTimeout(function(){ cpb.textContent = L("Farben als Code kopieren", "Copier les couleurs"); }, 1500); }); }; r.appendChild(cpb);
  var png = el("button", "lbtn pri", L("Als PNG speichern", "Enregistrer en PNG")); png.onclick = function(){ cv.toBlob(function(bl){ if (bl) save("oratio-watch.png", bl); }); }; r.appendChild(png);
  var rs = el("button", "lbtn", L("Zurücksetzen", "Réinitialiser")); rs.onclick = function(){ WOo = { face: WOo.face, bg: "#0a0e18", acc: "#2fe38a", hand: "#f2f5ff", sec: true, bat: true, lvl: 78, date: true }; st("watchO", WOo); route(); }; r.appendChild(rs);
  right.appendChild(r); right.appendChild(cd);
  var ctx = cv.getContext("2d");
  MODS.watchO.t = true;
  (function loop(){ if (!MODS.watchO.t || !cv.isConnected) return; drawWatchO(ctx); requestAnimationFrame(loop); })();
}, stop: function(){ MODS.watchO.t = false; } };
var RLGo = { "0": "01110,10001,10011,10101,11001,10001,01110", "1": "00100,01100,00100,00100,00100,00100,01110", "2": "01110,10001,00001,00010,00100,01000,11111", "3": "11110,00001,00001,01110,00001,00001,11110", "4": "00010,00110,01010,10010,11111,00010,00010", "5": "11111,10000,11110,00001,00001,10001,01110", "6": "00110,01000,10000,11110,10001,10001,01110", "7": "11111,00001,00010,00100,01000,01000,01000", "8": "01110,10001,10001,01110,10001,10001,01110", "9": "01110,10001,10001,01111,00001,00010,01100", "-": "00000,00000,00000,11111,00000,00000,00000", "'": "00100,00100,01000,00000,00000,00000,00000", " ": "00000,00000,00000,00000,00000,00000,00000", T: "11111,00100,00100,00100,00100,00100,00100", H: "10001,10001,10001,11111,10001,10001,10001", W: "10001,10001,10001,10101,10101,11011,10001", C: "01110,10001,10000,10000,10000,10001,01110",
  A: "01110,10001,10001,11111,10001,10001,10001", D: "11110,10001,10001,10001,10001,10001,11110", E: "11111,10000,10000,11110,10000,10000,11111", F: "11111,10000,10000,11110,10000,10000,10000", I: "01110,00100,00100,00100,00100,00100,01110", J: "00111,00010,00010,00010,00010,10010,01100", L: "10000,10000,10000,10000,10000,10000,11111", M: "10001,11011,10101,10101,10001,10001,10001", N: "10001,11001,10101,10011,10001,10001,10001", O: "01110,10001,10001,10001,10001,10001,01110", R: "11110,10001,10001,11110,10100,10010,10001", S: "01111,10000,10000,01110,00001,00001,11110", U: "10001,10001,10001,10001,10001,10001,01110", V: "10001,10001,10001,10001,10001,01010,00100" };
function rlTextO(c, t, cx, cy, px, py){
  py = py || px; var w = t.length * 6 * px - px, x0 = cx - w / 2, y0 = cy - 3.5 * py;
  for (var i = 0; i < t.length; i++){ var g = RLGo[t.charAt(i)]; if (!g) continue; var rows = g.split(",");
    for (var r = 0; r < 7; r++) for (var q = 0; q < 5; q++) if (rows[r].charAt(q) === "1") c.fillRect(x0 + (i * 6 + q) * px, y0 + r * py, px * .9, py * .9); }
}
var RLVo = {
  casio:  { cfg: "classic18", lcd: ["#c9c9bd", "#b6b7ab"], gold: "#dcc57e", blue: "#2a52b8", red: "#d24a50", ghost: .06, h12: 0, p: 0, mute: 0, dst: 1, bars: 2, bell: 0, ps: 1, bt: 1 },
  casio2: { cfg: "classic18", lcd: ["#d7d5c8", "#c3c2b4"], gold: "#e6cf98", blue: "#2c58b4", red: "#d9565a", ghost: .06, h12: 1, p: 0, mute: 2, dst: 1, bars: 2, bell: 2, ps: 0, bt: 1 },
  casio3: { cfg: "classic17", lcd: ["#dcdbd2", "#cbcabe"], gold: "#ecc93c", blue: "#2358d6", red: "#e04b4b", ghost: .07, h12: 0, p: 0, mute: 2, dst: 2, bars: 0, bell: 0, ps: 2, bt: 0 },
  casio4: { cfg: "classic2", lcd: ["#d3d3c6", "#bfc0b2"], gold: "#e8cc6a", blue: "#2a5cc8", red: "#dc5058", ghost: .08, h12: 1, p: 0, mute: 2, dst: 2, bars: 2, bell: 2, ps: 2, bt: 0 },
  casio5: { cfg: "classic3", lcd: ["#c4cab8", "#b0b7a4"], gold: "#e0c46c", blue: "#2850b4", red: "#d44c52", ghost: .09, h12: 0, p: 0, mute: 2, dst: 2, bars: 2, bell: 2, ps: 2, bt: 1 },
  casio6: { cfg: "classic16", lcd: ["#cfd0c4", "#babbad"], gold: "#e2c870", blue: "#2c5ac0", red: "#da4e54", ghost: .1, h12: 1, p: 0, mute: 2, dst: 1, bars: 2, bell: 2, ps: 1, bt: 0 }
};
function drawRetroLcdO(c, now, C, V){
  var blue = V.blue, gold = V.gold, red = V.red, wh = "#f4f6fb", ink = "#15171a", cfg = SEGV[V.cfg || "classic18"], i, F = "'Arial Black','Helvetica Neue',Arial,Inter,sans-serif", FC = "Arial,'Helvetica Neue',Inter,sans-serif";
  c.fillStyle = WOo.bg; c.fillRect(0, 0, 466, 466);
  function oct(x0, y0, x1, y1, ch, r){ var P = [[x0 + ch, y0], [x1 - ch, y0], [x1, y0 + ch], [x1, y1 - ch], [x1 - ch, y1], [x0 + ch, y1], [x0, y1 - ch], [x0, y0 + ch]]; c.beginPath(); c.moveTo((P[7][0] + P[0][0]) / 2, (P[7][1] + P[0][1]) / 2); for (var k = 0; k < 8; k++){ var n = P[(k + 1) % 8]; c.arcTo(P[k][0], P[k][1], (P[k][0] + n[0]) / 2, (P[k][1] + n[1]) / 2, r); } c.closePath(); }
  oct(46, 63, 413, 397, 46, 20); c.strokeStyle = blue; c.lineWidth = 5; c.stroke();
  oct(54, 71, 405, 389, 42, 16); c.strokeStyle = wh; c.lineWidth = 1.6; c.stroke();
  function T(t, x, y, font, col, sx, w, ls){ c.save(); c.translate(x, y); c.scale(sx || 1, 1); c.font = font; c.fillStyle = col; c.letterSpacing = (ls || 0) + "px"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(t, 0, 0, w ? w / (sx || 1) : undefined); c.restore(); }
  T("ORATIO", 160, 91, "900 19px " + F, wh, 1, 84, .5);
  T("STEP TRACKER", 288, 96, "900 13.5px " + F, gold, 1, 121, .6);
  T("ILLUMINATOR", 235, 118, "italic 900 16.5px " + F, blue, 1, 142, .4);
  c.fillStyle = blue; c.beginPath(); c.moveTo(143, 118); c.lineTo(163, 111); c.lineTo(163, 125); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(327, 118); c.lineTo(307, 111); c.lineTo(307, 125); c.closePath(); c.fill();
  c.save(); c.translate(74, 221); c.rotate(Math.PI / 2); T("ADJUST MODE", 0, 0, "900 12.5px " + F, wh, 1, 134, .6); c.restore();
  c.save(); c.translate(379, 221); c.rotate(-Math.PI / 2); T("SEARCH LIGHT", 0, 0, "900 12.5px " + F, wh, 1, 134, .6); c.restore();
  c.fillStyle = red; [[73, 141], [71, 302], [379, 146], [379, 305]].forEach(function(d){ c.beginPath(); c.arc(d[0], d[1], 4.6, 0, 7); c.fill(); });
  T("WATER", 153, 336, "900 13.5px " + F, red, 1, 62, .8); T("RESIST", 301, 336, "900 13.5px " + F, red, 1, 64, .8);
  c.lineWidth = 2.2; c.strokeStyle = red; c.beginPath(); c.moveTo(204, 323); c.lineTo(250, 323); c.quadraticCurveTo(260, 323, 258, 332); c.lineTo(256, 341); c.quadraticCurveTo(255, 348, 247, 348); c.lineTo(209, 348); c.quadraticCurveTo(198, 348, 200, 340); c.lineTo(202, 330); c.quadraticCurveTo(203, 323, 212, 323); c.stroke();
  T("WR", 229, 336, "italic 900 17px " + F, red, 1, 32, 0);
  c.strokeStyle = "#b9c9ee"; c.lineWidth = 2.2; c.beginPath(); c.moveTo(90, 354); c.lineTo(361, 354); c.stroke();
  T("Bluetooth", 229, 370, V.bt ? "900 15px " + F : "bold 14.5px " + FC, gold, V.bt ? .66 : .74, 60, V.bt ? .3 : 0);
  var x0 = 94, y0 = 134, x1 = 360, y1 = 316;
  function rr(x, y, w, h, r){ c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  rr(x0 - 3, y0 - 3, x1 - x0 + 6, y1 - y0 + 6, 20); c.fillStyle = "#34363a"; c.fill();
  rr(x0, y0, x1 - x0, y1 - y0, 17); var lg = c.createLinearGradient(0, y0, 0, y1); lg.addColorStop(0, V.lcd[0]); lg.addColorStop(1, V.lcd[1]); c.fillStyle = lg; c.fill();
  c.save(); rr(x0, y0, x1 - x0, y1 - y0, 17); c.clip();
  c.fillStyle = "#3a3c3a"; c.fillRect(x0, y0 + 28, x1 - x0, 1.5); c.fillRect(x0, y0 + 89, x1 - x0, 1.5);
  c.fillStyle = ink; c.strokeStyle = ink;
  if (true){ c.globalAlpha = V.ps === 2 ? .9 : .14; c.lineWidth = 1.2; c.strokeRect(110.5, 143.5, 17, 11); c.font = "bold 7.5px " + FC; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("PS", 119, 149.5); c.globalAlpha = 1; }
  c.font = "bold 10px " + FC; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("0", 135, 148);
  var lit = Math.round(24 * WOo.lvl / 100); if (WOo.bat) for (i = 0; i < 24; i++){ c.globalAlpha = i < lit ? 1 : .09; c.fillRect(145 + i * 5.7, 142, 3.5, 13); } c.globalAlpha = 1;
  c.fillText("100", 325, 148);
  var dn = fr ? ["DIM", "LUN", "MAR", "MER", "JEU", "VEN", "SAM"] : ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"], p2 = function(n){ return (n < 10 ? "0" : "") + n; }, sp = function(n){ return (n < 10 ? " " : "") + n; };
  function al(v){ return v === 2 ? 1 : .14; }
  var jan = new Date(now.getFullYear(), 0, 1).getTimezoneOffset(), jul = new Date(now.getFullYear(), 6, 1).getTimezoneOffset(), isDst = jan !== jul && now.getTimezoneOffset() === Math.min(jan, jul), pm = now.getHours() >= 12;
  c.font = "bold 9.5px " + FC; c.textAlign = "center"; c.textBaseline = "middle";
  c.globalAlpha = al(V.mute); c.fillText("MUTE", 262, 174);
  c.globalAlpha = V.dst === 2 || isDst ? 1 : .14; c.fillText("DST", 318, 238);
  c.globalAlpha = V.p === 2 || (V.h12 && pm) ? 1 : .14; c.font = "bold 10px " + FC; c.fillText("P", 115, 254);
  c.globalAlpha = al(V.bars); for (i = 0; i < 4; i++) c.fillRect(302 + i * 4.4, 258 - (5 + i), 2.2, 5 + i);
  c.globalAlpha = al(V.bell); c.lineWidth = 1.5; c.lineJoin = "round"; c.beginPath(); c.moveTo(327.5, 259.5); c.lineTo(329.5, 259.5); c.quadraticCurveTo(330.5, 257, 330.5, 254); c.quadraticCurveTo(330.5, 248.8, 334.5, 248.8); c.quadraticCurveTo(338.5, 248.8, 338.5, 254); c.quadraticCurveTo(338.5, 257, 339.5, 259.5); c.lineTo(341.5, 259.5); c.stroke(); c.beginPath(); c.arc(334.5, 262, 1.5, 0, 7); c.fill(); c.fillRect(333.8, 245.8, 1.5, 3);
  c.globalAlpha = 1;
  // Datum: Wochentag Punktmatrix, Zahlen in Segmentschrift
  if (WOo.date){
    rlTextO(c, dn[now.getDay()], 149, 198, 4.6, 3.8);
    c.beginPath(); c.moveTo(201, 186); c.lineTo(204.5, 186); c.lineTo(203, 191); c.lineTo(200.5, 191); c.closePath(); c.fill();
    var dk = .134, dp = 124 * dk, DS = "" + p2(now.getFullYear() % 100) + "-" + sp(now.getMonth() + 1) + "-" + sp(now.getDate()), dl = 211, ddd = 0, DP = segPaths(14, 8, cfg);
    for (i = 0; i < DS.length; i++){ var chD = DS.charAt(i), m = SEG[chD] || 0; if (chD === "-") m = SEG["-"] || 0x40;
      c.save(); c.translate(dl + ddd * dp - 14 * dk, 211 - 202 * dk); c.scale(dk, dk); DP.forEach(function(pp, sI){ c.globalAlpha = (m >> sI) & 1 ? 1 : V.ghost * .45; c.fillStyle = ink; c.fill(pp); }); c.restore(); c.globalAlpha = 1; ddd++; }
  }
  var hh = now.getHours(), mi = now.getMinutes(), ss = now.getSeconds(), k1 = .3, k2 = .19, bot = 301, pit1 = 124 * k1, pit2 = 124 * k2;
  var hd = V.h12 ? (hh % 12 || 12) : hh, segs = segData((hd < 10 ? " " : "") + hd + ":" + p2(mi)), sd = segData(p2(ss));
  function dig(mask, left, k){ var P = segPaths(14, 8, cfg); c.save(); c.translate(left - 14 * k, bot - 202 * k); c.scale(k, k); P.forEach(function(pp, sI){ c.globalAlpha = (mask >> sI) & 1 ? 1 : V.ghost; c.fillStyle = ink; c.fill(pp); }); c.restore(); c.globalAlpha = 1; }
  dig(segs[0], 119, k1); dig(segs[1], 156.5, k1);
  dig(segs[2], 211, k1); dig(segs[3], 248.5, k1);
  c.fillStyle = ink; [267.5, 289.5].forEach(function(y){ c.fillRect(196, y - 3, 6, 6); });
  if (WOo.sec){ dig(sd[0], 290, k2); dig(sd[1], 290 + pit2, k2); }
  c.restore();
}
function drawWatchO(c){
  var C = 233, now = new Date(), ms = now.getMilliseconds(), s = now.getSeconds() + ms / 1000, m = now.getMinutes() + s / 60, h = (now.getHours() % 12) + m / 60;
  c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, 466, 466);
  c.save(); c.beginPath(); c.arc(C, C, C, 0, 7); c.clip();
  c.fillStyle = WOo.bg; c.fillRect(0, 0, 466, 466);
  var g = c.createRadialGradient(C, C - 60, 20, C, C, C); g.addColorStop(0, "rgba(255,255,255,.07)"); g.addColorStop(1, "rgba(0,0,0,.35)"); c.fillStyle = g; c.fillRect(0, 0, 466, 466);
  function pol(r, deg){ var a = deg * Math.PI / 180; return [C + Math.sin(a) * r, C - Math.cos(a) * r]; }
  var f = WOo.face, i, p, q;
  if (RLVo[f]) { drawRetroLcdO(c, now, C, RLVo[f]); c.restore(); return; }
  if (WOo.bat) {
    c.lineCap = "round"; c.lineWidth = 7; c.strokeStyle = "rgba(255,255,255,.15)";
    c.beginPath(); c.arc(C, C, 196, (150 - 90) * Math.PI / 180, (210 - 90) * Math.PI / 180); c.stroke();
    c.strokeStyle = WOo.lvl > 20 ? WOo.acc : "#ff4b4b";
    c.beginPath(); c.arc(C, C, 196, (150 - 90) * Math.PI / 180, (150 + 60 * WOo.lvl / 100 - 90) * Math.PI / 180); c.stroke();
  }
  if (f === "digital") {
    var hh = now.getHours(), mm = now.getMinutes(), ss = now.getSeconds(), z = function(n){ return (n < 10 ? "0" : "") + n; };
    c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = WOo.hand; c.font = "800 112px Inter,system-ui,sans-serif"; c.fillText(z(hh) + ":" + z(mm), C, C - 10);
    if (WOo.sec) { c.fillStyle = WOo.acc; c.font = "700 44px Inter,system-ui,sans-serif"; c.fillText(z(ss), C, C + 70); }
    c.strokeStyle = WOo.acc; c.lineWidth = 6; c.lineCap = "round"; c.beginPath(); c.arc(C, C, 214, -Math.PI / 2, -Math.PI / 2 + s / 60 * 2 * Math.PI); c.stroke();
    if (WOo.date) { var dd = fr ? ["DIM", "LUN", "MAR", "MER", "JEU", "VEN", "SAM"] : ["SO", "MO", "DI", "MI", "DO", "FR", "SA"]; c.fillStyle = "rgba(255,255,255,.55)"; c.font = "700 26px Inter,system-ui,sans-serif"; c.fillText(dd[now.getDay()] + " " + now.getDate() + "." + (now.getMonth() + 1) + ".", C, C - 94); }
    c.restore(); return;
  }
  if (f === "binaer") {
    var bh = now.getHours(), bm = now.getMinutes(), bs = now.getSeconds();
    var cols = [[bh / 10 | 0, 2], [bh % 10, 4], [bm / 10 | 0, 3], [bm % 10, 4]];
    if (WOo.sec) cols.push([bs / 10 | 0, 3], [bs % 10, 4]);
    var gap = WOo.sec ? 58 : 72, rad = WOo.sec ? 19 : 24, rowH = WOo.sec ? 50 : 56, y0 = C - 1.5 * rowH + 4, ci, ri;
    c.textAlign = "center"; c.textBaseline = "middle";
    for (ci = 0; ci < cols.length; ci++) {
      var cx = C + (ci - (cols.length - 1) / 2) * gap + (WOo.sec ? (ci > 1 ? (ci > 3 ? 14 : 7) : 0) - 10 : (ci > 1 ? 8 : -8));
      for (ri = 0; ri < 4; ri++) {
        var bit = 8 >> ri, cy = y0 + ri * rowH;
        if (bit > (cols[ci][1] === 2 ? 2 : cols[ci][1] === 3 ? 4 : 8)) continue;
        var on = (cols[ci][0] & bit) !== 0;
        c.beginPath(); c.arc(cx, cy, rad, 0, 7);
        if (on) { c.save(); c.shadowColor = WOo.acc; c.shadowBlur = 18; c.fillStyle = WOo.acc; c.fill(); c.restore(); }
        else { c.fillStyle = "rgba(255,255,255,.07)"; c.fill(); c.strokeStyle = "rgba(255,255,255,.14)"; c.lineWidth = 2; c.stroke(); }
      }
      c.fillStyle = WOo.hand; c.globalAlpha = .75; c.font = "700 26px Inter,system-ui,sans-serif"; c.fillText(cols[ci][0], cx, y0 + 3 * rowH + rad + 26); c.globalAlpha = 1;
    }
    c.fillStyle = "rgba(255,255,255,.4)"; c.font = "700 18px Inter,system-ui,sans-serif"; c.fillText("8 · 4 · 2 · 1", C, y0 - rad - 24);
    if (WOo.date) { var db = fr ? ["DIM", "LUN", "MAR", "MER", "JEU", "VEN", "SAM"] : ["SO", "MO", "DI", "MI", "DO", "FR", "SA"]; c.fillStyle = "rgba(255,255,255,.55)"; c.font = "700 22px Inter,system-ui,sans-serif"; c.fillText(db[now.getDay()] + " " + now.getDate(), C, C + 168 - (WOo.bat ? 8 : 0)); }
    c.restore(); return;
  }
  if (f === "platine") {
    var RED = "#ff3b1f", h12 = now.getHours() % 12 || 12, mi2 = now.getMinutes(), k, sp = 50, ys = [C - 62, C + 52], rows = [[h12, 4, [8, 4, 2, 1]], [mi2, 6, [32, 16, 8, 4, 2, 1]]];
    c.lineCap = "round"; c.lineJoin = "round"; c.lineWidth = 2.5;
    rows.forEach(function(R, ri){
      var dirV = ri ? 1 : -1;
      for (k = 0; k < R[1]; k++) {
        var x = C + (k - (R[1] - 1) / 2) * sp, y = ys[ri], sh = (k % 2 ? 1 : -1) * 16, ex = x + (k < R[1] / 2 ? -1 : 1) * (10 + k % 3 * 6);
        c.strokeStyle = "rgba(210,220,235,.42)"; c.fillStyle = "rgba(210,220,235,.42)";
        c.beginPath(); c.moveTo(x, y + dirV * 16); c.lineTo(x, y + dirV * 38); c.lineTo(x + sh, y + dirV * 56); c.lineTo(x + sh, y + dirV * (ri ? 70 : 76)); c.stroke();
        c.beginPath(); c.arc(x + sh, y + dirV * (ri ? 70 : 76), 4.5, 0, 7); c.fill();
        var on = (R[0] & R[2][k]) !== 0;
        c.beginPath(); if (c.roundRect) c.roundRect(x - 14, y - 10, 28, 20, 5); else c.rect(x - 14, y - 10, 28, 20);
        if (on) { c.save(); c.shadowColor = RED; c.shadowBlur = 22; c.fillStyle = RED; c.fill(); c.restore(); c.fillStyle = "rgba(255,255,255,.5)"; c.fillRect(x - 9, y - 6, 18, 3); }
        else { c.fillStyle = "#6b727c"; c.fill(); c.strokeStyle = "rgba(0,0,0,.4)"; c.lineWidth = 1; c.stroke(); c.lineWidth = 2.5; }
        c.fillStyle = "rgba(255,255,255,.35)"; c.font = "700 14px Inter,system-ui,sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(R[2][k], x, y + (ri ? -24 : 26));
      }
    });
    c.fillStyle = "rgba(255,255,255,.4)"; c.font = "700 15px Inter,system-ui,sans-serif"; c.textAlign = "center"; c.textBaseline = "middle";
    c.fillText(fr ? "▲ HEURES  ·  MINUTES ▼" : "▲ STUNDEN  ·  MINUTEN ▼", C, C - 4);
    if (WOo.date) { var dp = fr ? ["DIM", "LUN", "MAR", "MER", "JEU", "VEN", "SAM"] : ["SO", "MO", "DI", "MI", "DO", "FR", "SA"]; c.fillStyle = "rgba(255,255,255,.5)"; c.font = "700 20px Inter,system-ui,sans-serif"; c.fillText(dp[now.getDay()] + " " + now.getDate(), C, C - 178); }
    c.restore(); return;
  }
  if (f === "platine2") {
    var h2 = now.getHours() % 12 || 12, m2 = now.getMinutes(), k, ri;
    c.fillStyle = "#0f4a28"; c.fillRect(0, 0, 466, 466);
    var mg = c.createRadialGradient(C, C - 40, 20, C, C, C); mg.addColorStop(0, "#1f8a4c"); mg.addColorStop(1, "#0a3a1e"); c.fillStyle = mg; c.fillRect(0, 0, 466, 466);
    var gold = c.createLinearGradient(0, 40, 466, 430); gold.addColorStop(0, "#fff0a8"); gold.addColorStop(.35, "#e8b93c"); gold.addColorStop(.7, "#a9741a"); gold.addColorStop(1, "#f3cf6a");
    var seed = 7; function rnd(){ seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    function bad(x, y){ return Math.abs(x - C) < 176 && Math.abs(y - C) < 92 || (Math.abs(x - C) < 58 && (y > 60 && y < 108 || y > 358 && y < 406)); }
    function trace(pts, w){
      c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (var t = 1; t < pts.length; t++) c.lineTo(pts[t][0], pts[t][1]);
      c.strokeStyle = "rgba(40,22,0,.45)"; c.lineWidth = w + 2.5; c.stroke(); c.strokeStyle = gold; c.lineWidth = w; c.stroke();
      c.strokeStyle = "rgba(255,244,190,.4)"; c.lineWidth = Math.max(1, w * .25); c.stroke();
    }
    function via(x, y, r){ c.beginPath(); c.arc(x, y, r + 1.8, 0, 7); c.fillStyle = "rgba(0,0,0,.55)"; c.fill(); c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = gold; c.fill(); c.beginPath(); c.arc(x, y, r * .45, 0, 7); c.fillStyle = "#020805"; c.fill(); }
    var DX = [0, 1, 1, 1, 0, -1, -1, -1], DY = [-1, -1, 0, 1, 1, 1, 0, -1];
    var top = [[C - 46, 70], [C - 46, 372]];
    top.forEach(function(q, qi){
      var dv2 = qi ? 1 : -1, y0 = qi ? q[1] + 30 : q[1] - 6, pn;
      for (pn = 0; pn < 8; pn++) {
        var px = q[0] + 9 + pn * 11, left = pn < 4, ii = left ? pn : 7 - pn, sgn = left ? -1 : 1, vv = 7 + ii * 9;
        var ex = px + sgn * (14 + (3 - ii) * 0 + 6);
        var pts2 = [[px, y0], [px, y0 + dv2 * vv], [px + sgn * 16, y0 + dv2 * (vv + 16)], [px + sgn * (46 + (3 - ii) * 0 + ii * 0), y0 + dv2 * (vv + 16)]];
        trace(pts2, 3.5); via(pts2[3][0], pts2[3][1], 3.5);
      }
    });
    [[C - 46, 70], [C - 46, 372]].forEach(function(q){
      c.fillStyle = "#0a0a0c"; c.strokeStyle = "rgba(0,0,0,.7)"; c.lineWidth = 2; c.fillRect(q[0], q[1], 92, 24); c.strokeRect(q[0], q[1], 92, 24);
      c.fillStyle = gold; for (var pn = 0; pn < 8; pn++) { c.fillRect(q[0] + 6 + pn * 11, q[1] - 6, 6, 7); c.fillRect(q[0] + 6 + pn * 11, q[1] + 23, 6, 7); }
      c.fillStyle = "rgba(255,255,255,.35)"; c.beginPath(); c.arc(q[0] + 8, q[1] + 8, 2.5, 0, 7); c.fill();
    });
    var rows2 = [[h2, 4, [8, 4, 2, 1], C - 50], [m2, 6, [32, 16, 8, 4, 2, 1], C + 50]], sp2 = 50;
    rows2.forEach(function(R, r2){
      var dv = r2 ? 1 : -1;
      for (k = 0; k < R[1]; k++) {
        var lx = C + (k - (R[1] - 1) / 2) * sp2, ly = R[3], sh = (k % 2 ? 1 : -1) * 15;
        trace([[lx - 15, ly + dv * 12], [lx - 15, ly + dv * 54]], 5); via(lx - 15, ly + dv * 54, 4.5);
        trace([[lx + 15, ly + dv * 12], [lx + 15, ly + dv * 54]], 5); via(lx + 15, ly + dv * 54, 4.5);
      }
    });
    rows2.forEach(function(R, r2){
      for (k = 0; k < R[1]; k++) {
        var lx = C + (k - (R[1] - 1) / 2) * sp2, ly = R[3], on = (R[0] & R[2][k]) !== 0;
        var sg = c.createLinearGradient(0, ly - 11, 0, ly + 11); sg.addColorStop(0, "#f2f3f5"); sg.addColorStop(.5, "#b4b8c0"); sg.addColorStop(1, "#8b9098");
        c.fillStyle = sg; c.beginPath(); if (c.roundRect) { c.roundRect(lx - 19, ly - 10, 38, 20, 6); } else c.rect(lx - 19, ly - 10, 38, 20); c.fill();
        c.beginPath(); if (c.roundRect) c.roundRect(lx - 12, ly - 11, 24, 22, 4); else c.rect(lx - 12, ly - 11, 24, 22);
        if (on) {
          var lg = c.createRadialGradient(lx, ly - 2, 1, lx, ly, 15); lg.addColorStop(0, "#ff5a3a"); lg.addColorStop(.6, "#ff1a00"); lg.addColorStop(1, "#c40800");
          c.save(); c.shadowColor = "#ff2a10"; c.shadowBlur = 9; c.fillStyle = lg; c.fill(); c.restore();
        } else {
          var og = c.createLinearGradient(0, ly - 11, 0, ly + 11); og.addColorStop(0, "#4a1410"); og.addColorStop(1, "#2a0805");
          c.fillStyle = og; c.fill();
        }
        c.strokeStyle = "rgba(0,0,0,.45)"; c.lineWidth = 1.2; c.stroke();
      }
    });
    c.restore(); return;
  }
  if (f === "klassik") {
    for (i = 0; i < 60; i++) { var big = i % 5 === 0; p = pol(214, i * 6); q = pol(214 - (big ? 26 : 10), i * 6); c.strokeStyle = big ? WOo.acc : "rgba(255,255,255,.4)"; c.lineWidth = big ? 5 : 2; c.lineCap = "butt"; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); c.stroke(); }
    c.fillStyle = WOo.hand; c.font = "700 40px Inter,system-ui,sans-serif"; c.textAlign = "center"; c.textBaseline = "middle";
    [[12, 0], [3, 90], [6, 180], [9, 270]].forEach(function(n){ if (n[0] === 6 && WOo.bat) return; var t = pol(166, n[1]); c.fillText(n[0], t[0], t[1] + 2); });
  } else if (f === "neon") {
    c.shadowColor = WOo.acc; c.shadowBlur = 16;
    c.strokeStyle = WOo.acc; c.lineWidth = 5; c.beginPath(); c.arc(C, C, 214, 0, 7); c.stroke();
    c.fillStyle = WOo.acc; for (i = 0; i < 12; i++) { p = pol(184, i * 30); c.beginPath(); c.arc(p[0], p[1], i % 3 === 0 ? 9 : 5, 0, 7); c.fill(); }
    c.shadowBlur = 0;
  } else {
    c.fillStyle = WOo.acc; for (i = 0; i < 4; i++) { p = pol(206, i * 90); c.beginPath(); c.arc(p[0], p[1], 6, 0, 7); c.fill(); }
    c.fillStyle = "rgba(255,255,255,.35)"; for (i = 0; i < 12; i++) if (i % 3) { p = pol(206, i * 30); c.beginPath(); c.arc(p[0], p[1], 2.5, 0, 7); c.fill(); }
  }
  if (WOo.date) {
    var days = fr ? ["DIM", "LUN", "MAR", "MER", "JEU", "VEN", "SAM"] : ["SO", "MO", "DI", "MI", "DO", "FR", "SA"], txt = days[now.getDay()] + " " + now.getDate();
    c.fillStyle = "rgba(255,255,255,.55)"; c.font = "700 22px Inter,system-ui,sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(txt, C, C + 92);
  }
  function hand(len, w, deg, col, tail, glow){
    var a = pol(len, deg), t = pol(-tail, deg);
    c.save(); c.lineCap = "round"; c.strokeStyle = col; c.lineWidth = w; if (glow) { c.shadowColor = col; c.shadowBlur = 14; }
    c.shadowOffsetY = glow ? 0 : 3; if (!glow) c.shadowColor = "rgba(0,0,0,.5)", c.shadowBlur = 6;
    c.beginPath(); c.moveTo(t[0], t[1]); c.lineTo(a[0], a[1]); c.stroke(); c.restore();
  }
  var thin = f === "minimal", gl = f === "neon";
  hand(112, thin ? 6 : 12, h * 30, WOo.hand, 16, gl);
  hand(170, thin ? 4 : 8, m * 6, WOo.hand, 20, gl);
  if (WOo.sec) hand(196, 3, s * 6, WOo.acc, 36, gl);
  c.fillStyle = WOo.acc; c.beginPath(); c.arc(C, C, 11, 0, 7); c.fill(); c.fillStyle = WOo.bg; c.beginPath(); c.arc(C, C, 4.5, 0, 7); c.fill();
  c.restore();
}

/* ---------- MATRIX ---------- */

var RLG = { "0": "111,101,101,101,111", "1": "010,110,010,010,111", "2": "111,001,111,100,111", "3": "111,001,111,001,111", "4": "101,101,111,001,001", "5": "111,100,111,001,111", "6": "111,100,111,101,111", "7": "111,001,010,010,010", "8": "111,101,111,101,111", "9": "111,101,111,001,111", "-": "000,000,111,000,000", " ": "000,000,000,000,000",
  A: "010,101,111,101,101", B: "110,101,110,101,110", C: "011,100,100,100,011", D: "110,101,101,101,110", E: "111,100,110,100,111", F: "111,100,110,100,100", G: "011,100,101,101,011", H: "101,101,111,101,101", I: "111,010,010,010,111", J: "001,001,001,101,010", K: "101,101,110,101,101", L: "100,100,100,100,111", M: "101,111,111,101,101", N: "111,101,101,101,101", O: "111,101,101,101,111", P: "110,101,110,100,100", R: "110,101,110,101,101", S: "011,100,010,001,110", T: "111,010,010,010,010", U: "101,101,101,101,111", V: "101,101,101,101,010", W: "101,101,111,111,101", X: "101,101,010,101,101", Y: "101,101,010,010,010", Z: "111,001,010,100,111" };
RLG["["] = "110,100,100,100,110"; RLG["]"] = "011,001,001,001,011";
var RLG5 = {"A": "01110,10001,11111,10001,10001", "B": "11110,10001,11110,10001,11110", "C": "01111,10000,10000,10000,01111", "D": "11110,10001,10001,10001,11110", "E": "11111,10000,11110,10000,11111", "F": "11111,10000,11110,10000,10000", "G": "01111,10000,10011,10001,01111", "H": "10001,10001,11111,10001,10001", "I": "11111,00100,00100,00100,11111", "J": "00111,00010,00010,10010,01100", "K": "10001,10010,11100,10010,10001", "L": "10000,10000,10000,10000,11111", "M": "10001,11011,10101,10001,10001", "N": "10001,11001,10101,10011,10001", "O": "01110,10001,10001,10001,01110", "P": "11110,10001,11110,10000,10000", "R": "11110,10001,11110,10010,10001", "S": "01111,10000,01110,00001,11110", "T": "11111,00100,00100,00100,00100", "U": "10001,10001,10001,10001,01110", "V": "10001,10001,10001,01010,00100", "W": "10001,10001,10101,11011,10001", "X": "10001,01010,00100,01010,10001", "Y": "10001,01010,00100,00100,00100", "Z": "11111,00010,00100,01000,11111", "0": "01110,10001,10001,10001,01110", "1": "00100,01100,00100,00100,01110", "2": "01110,10001,00010,00100,11111", "3": "11110,00001,01110,00001,11110", "4": "10010,10010,11111,00010,00010", "5": "11111,10000,11110,00001,11110", "6": "01110,10000,11110,10001,01110", "7": "11111,00001,00010,00100,00100", "8": "01110,10001,01110,10001,01110", "9": "01110,10001,01111,00001,01110", "-": "00000,00000,01110,00000,00000", " ": "00000,00000,00000,00000,00000", "[": "11,10,10,10,11", "]": "11,01,01,01,11"};
RLG5["W"] = "10001,10001,10101,10101,01010"; RLG5["S"] = "01111,10000,01110,00001,11110"; RLG5["2"] = "11110,00001,01110,10000,11111"; RLG5["4"] = "00110,01010,10010,11111,00010";
var RLG4W = { MUTE: { U: "101,101,101,101,111", T: "111,010,010,010,010" }, PSON: { P: "110,101,110,100,100", S: "011,100,010,001,110", O: "0110,1001,1001,1001,0110", N: "1001,1101,1011,1001,1001" }, PSOF: { P: "110,101,110,100,100", S: "011,100,010,001,110", O: "0110,1001,1001,1001,0110", F: "1111,1000,1110,1000,1000" } };
var RLG4 = { I: "1,1,1,1,1", F: "1111,1000,1110,1000,1000", E: "111,100,110,100,111", D: "1110,1001,1001,1001,1110" };
function matCells(txt, on){ for (var pass = 0; pass < 2; pass++){ var T = pass ? RLG : RLG5, w = -1, ok = true, i, g = [];
  for (i = 0; i < txt.length; i++){ var cch = txt.charAt(i).toUpperCase(), r = (pass === 0 && RLG4W[txt.toUpperCase()] && RLG4W[txt.toUpperCase()][cch]) || (pass === 0 && txt.length === 4 && RLG4[cch]) || T[cch]; if (!r){ ok = false; break; } r = r.split(","); g.push(r); w += r[0].length + 1; }
  if (!ok || w > 17 || w < 0) continue; var x = Math.floor((17 - w) / 2);
  g.forEach(function(r){ for (var rr = 0; rr < 5; rr++) for (var q = 0; q < r[0].length; q++) if (r[rr].charAt(q) === "1") on[(x + q) + "," + rr] = 1; x += r[0].length + 1; }); return; } }
var LCDG = {"g":{"PS":[[188.5,172.8,187.5,182.5,192.2,189.2,202.8,191.5,210.2,190.2,219.0,194.8,218.0,197.5,212.8,200.0,189.0,198.0,186.5,201.2,191.2,206.2,218.2,206.5,224.2,203.8,223.2,200.0,227.0,197.2,227.5,193.8,222.5,185.8,216.8,184.0,198.5,183.0,197.8,177.2,193.5,176.0,194.2,174.8,225.0,175.8,223.0,168.8,194.5,169.0],[139.8,171.8,139.2,192.5,142.0,206.2,144.5,206.5,148.0,204.2,147.2,198.0,150.5,195.0,168.0,195.5,175.2,194.0,174.2,191.5,178.0,186.8,178.8,177.8,175.0,170.8,167.5,168.2,143.8,168.0],[146.5,175.0,166.8,176.5,168.8,178.0,170.0,185.2,167.8,187.5,150.2,188.0,148.2,186.8,148.8,180.2,145.5,177.8]],"Z":[[269.2,146.4,266.4,149.2,265.4,151.5,265.0,154.0,265.0,175.0,265.4,177.5,266.4,179.8,269.2,182.6,272.6,183.9,287.0,184.0,289.5,183.6,291.8,182.6,294.6,179.8,295.6,177.5,296.0,175.0,296.0,154.0,295.6,151.5,294.6,149.2,291.8,146.4,288.4,145.1,274.0,145.0,271.5,145.4],[272.0,151.2,273.9,150.6,287.1,150.6,289.0,151.2,289.8,152.0,290.4,153.9,290.4,175.1,289.8,177.0,289.0,177.8,287.1,178.4,273.9,178.4,272.0,177.8,271.2,177.0,270.6,175.1,270.6,153.9,271.2,152.0]],"H100":[[1129.2,147.4,1126.4,150.2,1125.4,152.5,1125.0,155.0,1125.0,177.0,1125.4,179.5,1126.4,181.8,1129.2,184.6,1132.6,185.9,1146.0,186.0,1148.5,185.6,1150.8,184.6,1153.6,181.8,1154.6,179.5,1155.0,177.0,1155.0,155.0,1154.6,152.5,1153.6,150.2,1150.8,147.4,1147.4,146.1,1134.0,146.0,1131.5,146.4],[1132.0,152.2,1133.9,151.6,1146.1,151.6,1148.0,152.2,1148.8,153.0,1149.4,154.9,1149.4,177.1,1148.8,179.0,1148.0,179.8,1146.1,180.4,1133.9,180.4,1132.0,179.8,1131.2,179.0,1130.6,177.1,1130.6,154.9,1131.2,153.0],[1094.2,147.4,1091.4,150.2,1090.4,152.5,1090.0,155.0,1090.0,177.0,1090.4,179.5,1091.4,181.8,1094.2,184.6,1097.6,185.9,1111.0,186.0,1113.5,185.6,1115.8,184.6,1118.6,181.8,1119.6,179.5,1120.0,177.0,1120.0,155.0,1119.6,152.5,1118.6,150.2,1115.8,147.4,1112.4,146.1,1099.0,146.0,1096.5,146.4],[1097.0,152.2,1098.9,151.6,1111.1,151.6,1113.0,152.2,1113.8,153.0,1114.4,154.9,1114.4,177.1,1113.8,179.0,1113.0,179.8,1111.1,180.4,1098.9,180.4,1097.0,179.8,1096.2,179.0,1095.6,177.1,1095.6,154.9,1096.2,153.0],[1079.5,143.0,1077.9,143.5,1077.0,144.4,1076.5,145.9,1064.8,153.5,1063.6,154.6,1063.2,156.0,1064.1,158.0,1065.2,158.6,1066.8,158.6,1076.5,152.6,1076.5,186.0,1077.0,187.6,1077.9,188.5,1079.5,189.0,1081.1,188.5,1082.0,187.6,1082.5,186.0,1082.5,146.0,1082.0,144.4,1081.1,143.5]],"BT":[[1214.0,130.5,1212.4,131.0,1211.5,131.9,1211.0,133.5,1211.0,165.2,1195.1,152.2,1193.5,151.8,1191.9,152.2,1191.0,153.1,1190.5,154.8,1191.0,156.4,1208.9,171.5,1192.2,185.4,1190.8,187.1,1190.8,189.4,1192.8,191.1,1195.1,190.8,1210.9,177.6,1211.0,209.5,1211.5,211.1,1212.4,212.0,1214.0,212.5,1216.1,211.6,1236.6,191.1,1237.5,189.0,1237.0,187.4,1218.2,171.5,1235.8,156.9,1237.2,155.1,1237.2,152.9,1216.1,131.4],[1217.1,178.4,1230.0,189.1,1217.1,202.1],[1217.1,140.9,1230.0,153.8,1217.1,164.6]],"MUTE":[[922.5,251.8,890.5,252.8,890.5,288.2,920.2,290.0,922.8,288.2,925.0,283.0,923.8,282.0,903.8,282.0,900.0,280.5,898.8,277.8,900.8,274.8,923.5,274.5,924.5,271.5,923.0,268.0,901.8,266.8,899.0,264.8,898.2,261.8,901.2,259.5,919.5,260.0,924.2,255.5],[840.2,252.2,838.5,254.2,839.8,258.8,854.2,259.5,856.2,261.2,855.5,284.5,857.0,289.0,861.0,290.2,865.2,285.2,865.2,261.5,867.2,259.2,877.5,259.2,879.0,254.2,868.0,251.8],[777.2,253.0,764.2,251.5,761.5,255.0,756.5,274.2,754.2,275.2,745.8,252.5,730.8,252.5,729.5,256.5,731.0,287.5,734.8,289.8,738.8,286.8,739.2,264.2,741.5,262.2,749.8,288.2,754.2,289.5,759.5,287.8,765.8,267.8,770.0,260.5,769.8,285.5,773.2,289.0,778.2,287.8,779.0,262.2],[789.0,253.8,789.5,280.2,793.5,286.2,802.2,289.8,824.5,288.0,830.8,282.8,832.0,264.0,831.2,254.0,829.8,252.0,822.5,254.0,822.8,279.0,814.8,281.8,802.2,281.5,799.0,280.0,797.2,252.2,795.0,250.8]],"STEPS":[[1145.2,255.2,1144.2,284.2,1145.5,291.2,1149.5,291.2,1153.0,288.0,1153.0,282.0,1155.5,280.2,1170.5,281.0,1179.8,278.5,1183.0,272.2,1183.8,261.5,1179.8,255.0,1150.0,253.0],[1153.8,262.0,1155.8,260.5,1171.0,261.0,1174.2,266.8,1174.0,269.8,1170.5,272.8,1154.5,272.0,1153.2,270.8],[1228.5,253.2,1201.5,253.2,1194.2,256.8,1193.2,266.2,1195.2,271.8,1198.2,274.2,1220.8,276.5,1224.2,278.2,1224.0,281.5,1222.0,283.0,1200.5,283.2,1195.8,284.5,1193.8,287.2,1195.0,290.5,1197.2,291.8,1218.0,291.2,1230.0,288.8,1232.8,283.2,1233.0,278.2,1227.8,269.5,1221.2,268.0,1204.5,267.8,1203.0,266.2,1203.2,262.8,1205.5,260.8,1228.8,260.5,1230.5,259.5],[1099.0,253.0,1097.8,255.5,1099.0,290.0,1132.8,290.0,1134.5,287.5,1133.5,283.8,1110.5,283.2,1108.2,282.2,1107.8,280.0,1108.2,276.2,1110.2,275.2,1128.5,275.8,1133.2,273.0,1132.8,268.8,1109.0,267.8,1107.2,265.5,1107.5,262.2,1109.8,260.2,1130.0,260.8,1132.5,255.0,1124.0,253.0],[1048.2,252.8,1047.2,260.0,1063.0,261.5,1065.0,267.5,1063.5,287.8,1072.0,291.2,1073.2,288.2,1072.5,262.8,1075.5,260.2,1085.5,259.5,1086.8,258.0,1086.0,254.2,1082.8,252.8,1067.5,252.2],[1037.2,253.8,1035.2,252.2,1012.2,251.8,1004.2,254.0,1001.2,258.5,1001.0,266.5,1004.5,273.2,1029.8,275.5,1031.2,280.0,1025.2,282.8,1006.5,281.5,1002.5,284.2,1001.2,288.8,1002.5,290.0,1025.5,290.5,1036.5,288.5,1040.5,281.8,1039.8,274.0,1037.0,269.8,1028.2,267.2,1013.8,266.5,1010.2,264.5,1010.5,261.5,1013.8,259.8,1036.8,260.2,1038.2,256.8]],"MP":[[547.5,412.8,547.5,443.0,549.8,448.2,555.2,448.2,556.2,439.5,558.2,437.5,575.8,438.2,581.8,437.0,584.8,434.2,586.8,425.0,585.8,415.5,583.2,412.2,575.0,410.5,550.5,410.8],[577.8,427.2,575.2,429.2,561.0,430.2,557.2,426.5,556.2,420.2,558.8,418.2,573.2,418.0,577.5,421.5]],"AP1":[[597.4,317.8,592.1,335.9,585.2,339.8,584.0,318.3]],"AP2":[[804.4,317.8,799.1,335.9,792.2,339.8,791.0,318.3]],"DIVU":[[820.5,346.8,811.5,347.8,807.5,353.2,810.0,360.5,812.5,363.2,817.0,363.8,824.2,360.5,824.0,351.0]],"DIVD":[[816.5,397.5,810.2,397.8,805.8,401.0,805.5,410.0,809.5,414.0,815.0,414.0,822.5,408.0,822.5,405.0]],"DIVB":[[794.5,378.2,797.0,385.0,803.0,388.8,823.0,389.2,832.0,384.2,834.2,380.5,833.2,377.0,829.8,373.8,821.0,371.8,806.5,372.0]],"Q1":[[1046.4,317.8,1041.1,335.9,1034.2,339.8,1033.0,318.3]],"Q2":[[1068.4,317.8,1063.1,335.9,1056.2,339.8,1055.0,318.3]],"DASH":[[1032.5,379.8,1033.2,383.8,1044.0,389.8,1064.5,389.0,1070.8,385.0,1073.2,381.2,1069.0,376.5,1062.8,373.2,1042.5,374.0]],"LAP":[[213.5,535.8,213.5,572.0,217.8,573.5,245.5,573.2,245.2,570.2,240.8,565.5,223.8,565.0,221.8,563.8,221.0,542.2,219.2,540.0,221.0,537.5,219.2,535.5],[269.5,536.2,253.5,569.5,253.2,573.2,261.0,572.5,261.5,568.2,265.5,566.0,283.2,565.5,288.5,566.8,292.5,573.5,301.2,573.8,301.8,571.0,284.8,536.5,282.0,535.2],[278.0,542.8,279.8,544.2,284.0,556.2,280.0,559.0,271.0,558.8,269.8,554.2,273.8,544.2],[310.2,536.0,309.8,573.5,313.0,573.8,315.2,571.5,318.8,572.5,318.0,566.2,319.8,563.2,341.2,562.5,348.0,558.0,349.0,546.2,346.8,540.5,343.2,536.8,339.5,535.5,313.8,534.5],[318.0,546.8,320.0,543.2,324.8,542.5,337.5,544.0,340.5,548.8,336.2,555.0,322.2,555.0,319.0,553.8]],"TRID":[[362.2,534.8,362.0,537.8,371.2,550.8,382.5,572.2,385.0,572.5,402.2,542.0,403.8,536.0,400.0,534.5]],"REC":[[577.0,537.2,573.8,535.5,544.8,536.8,543.5,541.8,543.0,570.0,544.8,574.2,572.2,574.5,579.2,573.2,578.8,568.0,577.2,566.2,554.2,565.2,552.2,563.0,554.8,558.8,577.2,558.8,578.8,550.5,555.2,550.5,552.0,546.8,552.8,544.0,554.8,543.0,577.5,544.0,579.2,542.8,579.2,540.2],[591.5,542.8,590.5,563.2,594.2,572.2,604.8,575.2,624.5,574.8,631.2,571.8,632.8,563.0,630.8,560.2,626.0,560.2,621.8,566.2,616.0,568.2,604.8,567.2,601.2,565.0,599.2,560.5,599.2,546.8,600.8,543.5,615.2,543.0,622.8,545.5,622.8,548.0,625.2,550.0,631.8,548.5,633.0,544.8,626.8,536.8,611.0,535.2,598.5,536.5],[493.0,537.2,491.8,539.0,492.8,573.5,495.5,574.5,502.0,568.8,501.2,564.2,505.2,562.5,521.0,563.5,523.5,566.0,522.8,570.0,525.0,573.2,528.8,574.8,532.5,573.8,533.0,564.5,530.5,557.8,532.8,547.0,531.5,540.8,525.8,535.8,497.5,535.2],[524.0,546.8,523.0,552.8,521.2,554.2,505.2,555.5,501.5,554.2,501.0,545.5,502.5,544.0,515.0,543.5,522.2,544.5]],"TRIU":[[804.0,540.8,787.0,571.2,787.8,574.2,790.0,575.8,826.0,575.0,825.2,570.0,812.8,546.8,808.5,541.2]],"SPL":[[944.0,538.2,942.5,549.0,943.8,574.0,946.5,575.5,967.0,575.8,969.5,574.0,974.0,574.2,974.5,570.2,972.8,568.2,953.5,568.0,952.0,566.8,950.8,540.0,948.0,537.5],[930.5,541.8,922.5,537.2,894.8,537.8,893.2,539.5,893.0,570.5,894.2,575.5,900.8,575.0,903.2,564.8,922.0,564.5,929.8,561.8,932.0,553.5],[901.5,548.5,904.2,545.0,913.0,543.0,921.8,546.0,924.5,549.8,923.5,555.8,921.0,557.0,904.5,556.5,901.8,554.5],[844.2,540.8,841.5,547.2,843.5,554.0,847.2,558.2,856.8,560.2,864.5,559.2,872.0,561.8,873.2,564.0,870.2,567.2,849.0,567.8,844.0,566.2,840.0,571.8,840.8,573.2,860.2,576.0,874.2,575.0,880.2,572.2,882.2,562.5,878.2,554.5,873.0,552.5,853.5,552.2,851.0,550.5,850.0,546.8,851.2,543.5,857.0,545.2,876.2,545.0,881.2,542.0,880.2,537.8,858.8,536.0,847.5,538.2]],"DST":[[1136.8,538.2,1133.0,544.0,1134.2,546.8,1142.2,544.5,1146.5,545.2,1149.5,548.0,1149.2,573.8,1155.2,576.8,1159.0,573.0,1157.8,546.5,1159.0,545.2,1170.2,545.5,1173.0,542.5,1172.8,539.0],[1086.2,541.2,1084.8,552.0,1088.2,559.2,1114.0,561.5,1115.5,563.8,1114.8,566.8,1111.2,568.8,1085.0,567.8,1083.0,569.8,1084.5,576.0,1118.5,576.0,1122.8,572.5,1124.2,569.8,1124.2,560.0,1120.8,555.0,1115.0,553.2,1094.5,552.2,1093.2,550.8,1093.8,547.5,1095.8,546.2,1110.5,545.0,1118.2,546.2,1124.2,542.0,1122.5,538.2,1090.5,538.5],[1031.0,540.0,1031.5,575.2,1061.0,575.8,1067.5,574.5,1072.0,571.2,1074.0,563.5,1073.2,549.2,1071.2,542.5,1068.2,539.8,1062.0,538.0,1034.8,537.2],[1065.2,548.0,1065.8,558.5,1064.8,565.8,1063.0,568.2,1046.0,568.8,1040.2,567.0,1039.2,550.5,1041.0,545.5,1056.8,544.8]],"BP":[[183.5,613.2,178.2,611.2,152.5,611.5,150.5,618.8,152.0,650.8,159.0,648.5,158.0,642.2,160.0,640.5,176.2,640.8,185.5,638.5,188.5,625.0],[159.2,620.2,164.2,618.8,177.8,619.8,180.8,622.5,180.8,629.8,176.2,632.2,161.5,631.8,159.0,629.0]],"BAP":[[558.5,600.0,547.7,637.2,533.5,645.2,531.0,601.0]],"BD1":[[565.5,660.2,551.0,664.0,546.2,672.2,545.8,678.8,548.0,686.0,559.2,694.5,568.8,694.2,577.8,686.0,581.5,680.5,579.0,668.5,572.8,663.0]],"BD2":[[553.8,752.5,546.5,755.8,541.2,761.5,539.0,770.0,545.2,781.2,550.8,785.2,557.5,786.5,568.2,782.0,574.2,772.8,574.5,769.5,572.2,763.8,564.2,754.2]],"BQ1":[[980.5,600.5,969.7,637.7,955.5,645.7,953.0,601.5]],"BQ2":[[1019.5,600.5,1008.7,637.7,994.5,645.7,992.0,601.5]],"SIG1":[[1051.0,616.5,1050.8,652.5,1057.5,655.0,1070.8,653.8,1075.0,648.5,1078.5,637.2,1077.0,628.0,1074.0,621.8,1069.0,616.5]],"SIG2":[[1098.8,616.2,1087.5,616.0,1086.0,617.2,1089.5,636.2,1087.2,648.0,1083.8,653.0,1084.5,655.0,1099.2,653.0,1102.8,649.5,1104.2,630.5,1102.0,620.5]],"SIG3":[[1118.5,615.8,1114.5,619.0,1118.0,630.0,1118.0,642.0,1113.8,653.5,1115.5,654.8,1126.5,653.8,1128.0,651.2,1130.0,629.8,1127.0,618.0,1123.5,616.0]],"SIG4":[[1147.5,615.8,1143.2,620.5,1145.2,640.8,1142.8,651.5,1143.8,655.8,1149.0,654.0,1153.2,654.5,1156.5,644.2,1154.8,622.0,1153.0,618.5]],"BELL":[[1196.5,597.0,1195.0,599.2,1196.5,603.2,1186.8,605.0,1180.0,611.5,1178.0,616.2,1177.0,633.0,1174.2,641.2,1170.2,643.2,1169.5,646.2,1171.5,649.0,1174.8,650.0,1194.2,650.8,1195.8,653.0,1193.5,656.8,1193.5,660.5,1197.2,661.0,1197.8,664.2,1199.8,665.0,1205.8,662.0,1207.5,651.0,1211.5,649.8,1226.8,650.2,1230.2,648.0,1231.0,644.8,1225.8,638.5,1223.2,631.5,1222.8,617.5,1221.0,612.2,1215.0,605.8,1207.2,604.0,1198.8,597.0],[1188.8,610.5,1209.5,610.0,1213.2,612.2,1215.8,632.5,1218.5,640.2,1217.5,643.2,1198.2,643.5,1183.0,641.8,1186.2,614.8]],"F_WATER":[[184.3,954.2,197.3,1000.6,210.4,1000.6,216.3,978.7,218.2,968.2,218.4,968.3,220.1,978.0,226.2,1000.6,239.3,1000.5,252.2,954.2,239.5,954.2,234.3,976.2,232.1,989.0,229.6,975.8,224.1,954.2,212.5,954.2,206.9,976.0,204.4,989.2,202.2,976.1,197.0,954.2],[278.8,955.2,261.6,1001.5,275.1,1001.5,278.5,991.7,295.7,991.7,299.3,1001.5,313.0,1001.5,295.2,955.3],[286.9,964.0,290.1,975.3,292.7,983.3,281.3,983.2,283.3,977.2],[319.7,953.2,319.7,961.6,335.8,961.6,336.0,961.8,336.0,997.2,348.5,997.2,348.5,961.8,348.7,961.6,364.6,961.7,364.7,953.2],[379.2,954.2,379.2,1001.6,423.4,1001.6,423.3,992.5,394.3,992.4,394.4,982.1,421.2,982.1,421.2,973.3,394.4,973.3,394.3,963.4,423.5,963.3,423.5,954.2],[437.6,954.2,437.6,998.7,451.6,998.7,451.7,983.4,459.3,983.4,470.0,998.7,485.4,998.7,473.1,981.9,476.3,980.4,479.1,978.5,481.4,975.9,483.0,972.1,483.3,968.1,482.7,964.9,481.7,962.6,479.3,959.6,476.9,957.7,474.4,956.4,470.9,955.2,466.5,954.4,464.0,954.2],[451.5,962.9,451.7,962.7,460.6,962.7,463.4,963.1,465.7,963.9,467.8,965.6,468.5,966.8,468.8,967.8,468.8,970.1,468.3,971.6,467.5,972.8,466.2,973.8,463.5,974.8,460.5,975.2,451.7,975.2]],"F_RESIST":[[880.9,953.2,880.9,1000.3,895.3,1000.3,895.3,984.2,895.5,984.0,903.1,984.0,914.4,1000.3,930.1,1000.3,917.4,982.4,921.6,980.4,924.4,978.2,926.2,975.9,927.7,972.2,928.0,967.6,927.5,964.8,925.9,961.3,923.7,958.7,920.8,956.5,918.7,955.5,914.9,954.2,912.0,953.6,908.1,953.2],[895.3,962.3,904.7,962.2,908.3,962.8,910.5,963.8,912.1,965.3,912.9,966.9,913.1,969.8,912.5,971.7,911.0,973.5,907.9,974.9,904.1,975.4,895.4,975.4],[944.3,952.2,944.3,1000.6,988.1,1000.6,988.0,991.3,959.2,991.2,959.3,980.7,985.8,980.7,985.8,971.6,959.3,971.6,959.2,961.6,988.1,961.5,988.2,952.2],[1007.8,957.8,1005.7,960.0,1004.7,961.6,1003.6,965.3,1003.6,967.6,1004.2,970.1,1005.2,971.9,1007.1,974.0,1009.7,975.8,1015.0,978.0,1018.6,978.9,1028.6,980.6,1033.6,982.0,1035.2,982.9,1036.3,984.0,1036.7,985.9,1036.0,987.7,1033.8,989.4,1030.3,990.4,1025.8,990.6,1021.4,989.9,1018.2,988.4,1016.3,986.2,1015.7,983.8,1002.0,983.8,1002.2,986.3,1003.2,989.5,1004.2,991.3,1006.6,993.9,1010.8,996.6,1016.5,998.5,1023.1,999.5,1029.8,999.6,1035.1,999.0,1041.2,997.5,1045.8,995.2,1048.4,993.0,1050.4,989.8,1051.0,987.6,1051.1,984.9,1050.4,981.6,1049.2,979.5,1047.7,977.8,1044.0,975.3,1038.7,973.2,1034.6,972.2,1025.7,970.6,1022.1,969.6,1020.0,968.5,1018.8,967.4,1018.3,966.1,1018.6,964.3,1019.8,963.0,1020.7,962.4,1023.3,961.5,1028.2,961.2,1030.9,961.5,1033.8,962.5,1035.8,964.3,1036.7,966.5,1050.2,966.5,1050.2,964.8,1049.4,962.1,1048.1,959.9,1045.7,957.4,1042.1,955.1,1037.1,953.3,1032.0,952.4,1024.9,952.2,1020.2,952.7,1015.7,953.7,1011.8,955.2],[1058.3,954.2,1058.3,998.5,1078.3,998.5,1078.3,954.2],[1096.4,957.3,1094.7,958.7,1092.8,960.7,1091.7,962.2,1090.6,964.9,1090.3,966.7,1090.6,970.5,1091.5,972.8,1092.6,974.3,1095.8,977.1,1100.5,979.3,1105.3,980.6,1115.9,982.6,1118.6,983.5,1120.2,984.3,1121.3,985.3,1121.9,986.6,1121.9,988.1,1121.1,989.7,1120.0,990.7,1118.6,991.4,1115.8,992.2,1111.4,992.4,1107.3,991.7,1104.6,990.4,1102.6,988.2,1101.8,985.4,1088.9,985.4,1088.9,987.4,1089.5,990.1,1090.6,992.6,1091.9,994.5,1094.8,997.1,1098.9,999.4,1105.2,1001.1,1110.3,1001.6,1115.3,1001.6,1122.4,1000.7,1128.0,998.7,1131.4,996.5,1133.1,994.9,1134.4,993.0,1135.2,991.1,1135.7,988.4,1135.7,986.5,1135.3,984.0,1134.4,981.9,1133.1,980.0,1129.6,977.2,1125.2,975.1,1120.3,973.7,1110.7,971.8,1107.6,970.8,1106.1,969.9,1104.9,968.8,1104.5,968.0,1104.4,966.4,1105.0,965.0,1106.1,964.0,1107.8,963.1,1110.5,962.5,1114.0,962.4,1117.1,962.9,1119.6,964.0,1121.0,965.4,1121.6,966.5,1121.9,967.8,1134.9,967.8,1134.9,966.5,1134.4,964.2,1133.6,962.3,1132.0,960.1,1129.0,957.3,1125.7,955.5,1121.9,954.2,1116.4,953.3,1110.7,953.2,1105.6,953.8,1099.8,955.5],[1147.2,953.5,1147.2,961.7,1162.3,961.8,1162.3,996.4,1174.0,996.4,1174.0,961.8,1189.1,961.7,1189.1,953.5]],"F_BOX":[[531.3,934.6,531.3,987.5,554.0,1029.9,812.9,1029.9,835.7,987.5,835.7,934.6,820.4,924.0,546.4,924.0],[534.8,936.6,547.6,927.5,819.2,927.5,832.2,936.6,832.2,986.5,811.0,1025.9,810.5,1026.4,556.3,1026.4,534.8,986.5]],"F_WR":[[588.8,1006.6,612.8,1006.6,626.8,981.4,631.9,969.8,632.1,970.1,632.0,980.0,634.8,1006.6,658.8,1006.6,692.3,949.2,668.8,949.2,656.3,973.7,649.5,989.6,649.3,989.5,649.3,973.1,647.2,949.2,626.2,949.2,614.0,971.7,610.7,978.3,605.8,989.6,605.6,989.5,605.9,982.6,605.9,971.6,604.6,949.2,581.0,949.2],[710.5,949.2,694.0,1006.6,721.1,1006.6,726.2,988.6,726.7,987.6,736.1,987.7,748.3,1006.6,777.9,1006.6,763.7,985.2,769.8,983.2,776.2,980.1,780.1,977.2,781.8,975.5,783.7,972.9,785.6,968.5,786.1,964.2,785.9,962.6,785.1,960.2,783.7,957.9,782.3,956.4,778.2,953.6,773.5,951.7,768.8,950.5,762.0,949.5,757.4,949.2],[730.0,975.4,734.0,961.9,734.3,961.6,745.9,961.6,751.4,962.2,753.5,962.8,755.5,963.8,756.4,964.6,757.3,966.2,757.2,968.5,755.9,971.0,753.7,973.0,751.1,974.2,747.3,975.1,742.3,975.6,730.2,975.6]],"F_BLUET":[[546.5,1107.3,546.5,1174.8,569.4,1174.8,573.1,1174.1,576.6,1172.6,578.7,1171.1,581.6,1167.9,583.6,1163.7,584.6,1158.3,584.6,1154.3,584.2,1151.3,583.3,1148.1,582.0,1145.4,580.6,1143.5,578.1,1141.4,576.1,1140.4,573.7,1139.8,573.9,1139.1,576.3,1138.1,579.3,1135.5,580.8,1133.3,581.7,1131.3,582.6,1127.2,582.7,1122.9,582.1,1119.0,581.2,1116.3,579.6,1113.4,577.2,1110.9,575.0,1109.4,571.9,1108.0,568.2,1107.3],[556.8,1145.1,566.8,1145.1,567.9,1145.3,569.7,1146.0,572.0,1147.9,572.9,1149.3,573.7,1151.2,574.2,1153.8,574.2,1156.0,573.3,1159.5,572.7,1160.5,571.3,1161.9,570.2,1162.7,567.7,1163.5,556.7,1163.5,556.6,1145.3],[556.8,1118.5,565.8,1118.5,567.1,1118.7,569.0,1119.5,570.7,1121.0,571.8,1123.0,572.2,1124.3,572.4,1128.2,571.6,1131.3,570.8,1132.7,569.5,1134.1,567.9,1135.1,565.6,1135.8,556.8,1135.8,556.6,1135.6],[585.7,1108.4,585.7,1173.8,598.7,1173.8,598.7,1108.4],[603.8,1124.6,603.9,1158.4,604.3,1161.6,605.1,1164.7,605.9,1166.7,607.4,1169.2,610.0,1171.9,612.3,1173.2,615.0,1173.9,617.5,1173.9,619.7,1173.4,622.5,1171.9,624.7,1169.6,626.4,1166.5,627.6,1163.3,627.8,1173.3,636.9,1173.4,637.0,1124.6,627.3,1124.6,627.2,1155.1,626.5,1158.1,625.2,1160.5,623.0,1162.4,621.0,1163.0,618.6,1162.9,616.5,1161.8,614.9,1159.9,613.7,1156.3,613.5,1153.9,613.5,1124.6],[656.9,1124.6,653.6,1125.3,649.7,1127.4,647.0,1129.8,644.8,1132.9,642.9,1137.1,641.6,1142.6,641.2,1146.8,641.3,1152.3,642.1,1157.7,643.3,1161.5,644.8,1164.6,647.1,1167.8,649.7,1170.0,652.9,1171.7,657.3,1172.7,660.5,1172.7,663.5,1172.2,666.0,1171.3,668.0,1170.2,669.8,1168.8,671.3,1167.2,673.0,1164.5,673.9,1162.5,674.6,1160.0,666.0,1157.9,664.9,1160.4,662.6,1162.5,659.9,1163.3,656.6,1163.0,654.4,1161.8,652.3,1159.2,651.0,1155.4,650.7,1151.8,675.3,1151.7,675.2,1145.0,674.5,1140.4,673.5,1136.5,671.8,1132.7,669.8,1129.8,667.2,1127.4,664.1,1125.6,659.9,1124.6],[650.8,1142.9,651.8,1138.9,653.3,1136.4,655.8,1134.5,657.6,1134.0,659.3,1134.0,661.5,1134.6,663.8,1136.6,665.2,1139.3,665.9,1142.3,666.0,1143.9,650.9,1144.0],[681.5,1114.4,681.5,1125.2,681.2,1125.4,675.6,1125.4,675.6,1134.5,681.3,1134.6,681.5,1134.8,681.4,1158.9,681.7,1162.2,682.3,1164.6,683.3,1166.7,684.7,1168.5,686.6,1170.0,688.7,1171.0,692.6,1171.8,696.2,1171.8,701.4,1170.8,699.9,1161.6,696.8,1162.1,694.6,1161.8,693.1,1160.5,692.5,1158.9,692.5,1134.7,700.4,1134.5,700.4,1125.4,692.7,1125.4,692.5,1125.2,692.5,1114.4],[718.3,1122.5,714.5,1123.4,711.4,1125.1,708.4,1128.0,706.0,1131.8,704.1,1136.9,703.2,1141.1,702.7,1146.3,702.7,1151.0,703.1,1155.5,704.4,1161.3,706.3,1166.0,708.4,1169.2,711.4,1172.1,714.0,1173.6,717.0,1174.5,721.2,1174.7,724.9,1173.8,727.7,1172.3,730.9,1169.4,733.1,1166.1,735.0,1161.5,736.2,1156.6,736.8,1150.6,736.7,1144.9,735.9,1139.1,734.8,1135.0,733.2,1131.3,730.8,1127.7,727.7,1124.9,724.9,1123.4,721.2,1122.5],[718.8,1133.1,720.7,1133.1,721.9,1133.5,723.7,1134.8,724.5,1135.9,725.6,1137.9,726.5,1140.6,727.3,1146.4,727.1,1153.1,725.9,1158.5,724.1,1161.8,722.3,1163.5,720.7,1164.1,718.8,1164.1,717.2,1163.5,715.8,1162.3,714.7,1161.0,713.8,1159.3,712.8,1156.1,712.1,1150.4,712.3,1144.0,713.4,1138.9,714.5,1136.5,715.7,1134.9,717.2,1133.7],[756.5,1124.6,752.9,1125.3,749.3,1127.1,746.0,1129.9,743.7,1133.1,742.2,1135.9,740.7,1140.9,740.0,1145.8,739.9,1151.1,740.6,1157.1,741.8,1161.4,743.8,1165.4,746.0,1168.5,748.7,1170.9,752.1,1172.7,756.5,1173.7,759.6,1173.7,763.9,1172.7,766.7,1171.3,769.5,1169.0,772.2,1165.5,774.1,1161.6,775.3,1157.5,776.0,1152.5,776.1,1147.4,775.6,1142.5,774.4,1137.6,772.5,1133.3,770.4,1130.3,767.7,1127.8,764.4,1125.8,761.0,1124.8],[757.7,1134.6,759.3,1134.7,761.1,1135.4,763.6,1137.9,765.3,1142.1,766.0,1146.5,765.9,1152.8,765.5,1155.4,764.5,1158.6,763.3,1160.8,761.8,1162.4,760.3,1163.3,758.4,1163.7,756.8,1163.6,755.2,1163.1,752.7,1160.8,751.8,1159.3,750.8,1156.6,750.0,1151.6,750.2,1144.8,750.7,1142.1,751.5,1139.6,752.6,1137.6,754.4,1135.7,755.7,1135.0],[780.5,1112.5,780.5,1123.7,775.2,1123.8,775.2,1133.3,780.5,1133.5,780.5,1159.0,780.7,1161.6,781.3,1164.2,782.2,1166.3,783.3,1168.0,785.2,1169.7,787.2,1170.8,790.9,1171.7,794.2,1171.7,798.7,1170.8,799.2,1170.3,797.8,1161.3,794.8,1161.7,792.7,1161.4,791.4,1160.2,790.9,1158.6,790.8,1133.6,791.0,1133.4,798.2,1133.3,798.2,1123.9,791.0,1123.8,790.8,1123.6,790.8,1112.5],[803.3,1110.4,803.3,1172.8,812.7,1172.8,812.7,1145.4,812.9,1143.0,813.7,1140.2,814.9,1138.2,816.8,1136.6,818.7,1136.0,821.0,1136.1,823.3,1137.3,825.2,1139.9,825.9,1142.5,826.1,1144.3,826.1,1172.8,835.4,1172.8,835.4,1141.1,834.6,1135.8,832.8,1131.2,831.4,1129.2,828.4,1126.7,826.7,1126.0,824.1,1125.5,821.1,1125.7,818.1,1126.9,816.1,1128.6,814.3,1131.1,812.7,1134.8,812.5,1134.6,812.5,1110.4]]},"bx":[326.5,363.2,399.5,436.0,472.2,508.8,545.2,581.0,618.0,654.5,691.2,727.8,764.0,800.0,836.2,872.5,909.0,945.0,981.2,1017.5],"by":136.6,"bw":28.4,"bh":56.3,"i":{"big":[[193.2,602.6,326.5,848.6],[368.2,602.6,518.0,848.6],[604.2,602.6,754.0,848.6],[789.8,602.6,939.7,848.6]],"mid":[[603.6,319.3,683.2,446.3],[700.5,319.3,780.1,446.3],[848.4,319.3,927.9,446.3],[943.2,319.3,1022.8,446.3],[1082.4,319.3,1162.0,446.3],[1174.1,319.3,1253.6,446.3]],"small":[[989.0,689.6,1094.0,848.1],[1123.0,689.6,1228.0,848.1]]}};
var LCDS = 266 / 1225, LCDX = 94 - 60 * LCDS, LCDY = 140 - 85 * LCDS, LCDP = null, LCDT = null, LCDD = null;
function lcdInit(){
  if (LCDP) return; LCDP = {};
  Object.keys(LCDG.g).forEach(function(k){ var p = new Path2D(); LCDG.g[k].forEach(function(s){ p.moveTo(s[0], s[1]); for (var q = 2; q < s.length; q += 2) p.lineTo(s[q], s[q + 1]); p.closePath(); }); LCDP[k] = p; });
  var cf = SEGV.classic3, xs = [], ys = []; ["a", "b", "c", "d", "e", "f", "g"].forEach(function(k){ cf.poly[k].forEach(function(q){ xs.push(q[0]); ys.push(q[1]); }); });
  LCDD = { x: Math.min.apply(null, xs), y: Math.min.apply(null, ys), w: Math.max.apply(null, xs) - Math.min.apply(null, xs), h: Math.max.apply(null, ys) - Math.min.apply(null, ys) };
  LCDT = segPaths(0, 0, cf);
}
var RLV = { casio5: { cfg: "classic3", lcd: ["#c4cab8", "#b0b7a4"], gold: "#e0c46c", blue: "#2850b4", red: "#d44c52", ghost: .045 } };
function drawRetroLcd(c, now, C, V){
  var blue = V.blue, gold = V.gold, red = V.red, wh = "#f4f6fb", ink = "#15171a", cfg = SEGV[V.cfg || "classic18"], i, F = "'Arial Black','Helvetica Neue',Arial,Inter,sans-serif", FC = "Arial,'Helvetica Neue',Inter,sans-serif";
  c.fillStyle = WO.bg; c.fillRect(0, 0, 466, 466);
  function oct(x0, y0, x1, y1, ch, r){ var P = [[x0 + ch, y0], [x1 - ch, y0], [x1, y0 + ch], [x1, y1 - ch], [x1 - ch, y1], [x0 + ch, y1], [x0, y1 - ch], [x0, y0 + ch]]; c.beginPath(); c.moveTo((P[7][0] + P[0][0]) / 2, (P[7][1] + P[0][1]) / 2); for (var k = 0; k < 8; k++){ var n = P[(k + 1) % 8]; c.arcTo(P[k][0], P[k][1], (P[k][0] + n[0]) / 2, (P[k][1] + n[1]) / 2, r); } c.closePath(); }
  function rrf(x0, y0, x1, y1, r){ c.beginPath(); c.moveTo(x0 + r, y0); c.arcTo(x1, y0, x1, y1, r); c.arcTo(x1, y1, x0, y1, r); c.arcTo(x0, y1, x0, y0, r); c.arcTo(x0, y0, x1, y0, r); c.closePath(); }
  rrf(44, 58, 422, 408, 76); c.strokeStyle = blue; c.lineWidth = 5; c.stroke();
  rrf(54, 69, 412, 398, 68); c.strokeStyle = wh; c.lineWidth = 1.6; c.stroke();
  function T(t, x, y, font, col, sx, w, ls){ c.save(); c.translate(x, y); c.scale(sx || 1, 1); c.font = font; c.fillStyle = col; c.letterSpacing = (ls || 0) + "px"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(t, 0, 0, w ? w / (sx || 1) : undefined); c.restore(); }
  T("ORATIO", 160, 91, "900 19px " + F, wh, 1, 84, .5);
  T("STEP TRACKER", 288, 96, "900 13.5px " + F, gold, 1, 121, .6);
  T("ILLUMINATOR", 235, 118, "italic 900 16.5px " + F, blue, 1, 142, .4);
  c.fillStyle = blue; c.beginPath(); c.moveTo(143, 118); c.lineTo(163, 111); c.lineTo(163, 125); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(327, 118); c.lineTo(307, 111); c.lineTo(307, 125); c.closePath(); c.fill();
  c.save(); c.translate(74, 221); c.rotate(Math.PI / 2); T("ADJUST\u2003MODE", 0, 0, "900 11.5px " + F, wh, 1, 134, 1.6); c.restore();
  c.save(); c.translate(379, 221); c.rotate(-Math.PI / 2); T("SEARCH\u2003LIGHT", 0, 0, "900 11.5px " + F, wh, 1, 134, 1.6); c.restore();
  c.fillStyle = red; [[73, 141], [71, 302], [379, 146], [379, 305]].forEach(function(d){ c.beginPath(); c.arc(d[0], d[1], 4.6, 0, 7); c.fill(); });
  c.save(); c.translate(LCDX, LCDY); c.scale(LCDS, LCDS); lcdInit();
  c.fillStyle = red; ["F_WATER", "F_RESIST", "F_WR", "F_BOX"].forEach(function(k){ c.fill(LCDP[k], "evenodd"); });
  c.fillStyle = gold; c.fill(LCDP.F_BLUET, "evenodd"); c.restore();
  c.fillStyle = "#b4b7bd"; c.fillRect(88, 351.6, 274, 3.2);
  var x0 = 94, y0 = 140, x1 = 360, y1 = 310, S = WS, nd = wsNow(), su = wsShift().summer, blink = Math.floor(Date.now() / 450) % 2 === 0, lightOn = Date.now() < S.light, ringing = Date.now() < S.ring, flash = ringing && Math.floor(Date.now() / 250) % 2 === 0;
  function rr(x, y, w, h, r){ c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  rr(x0 - 3, y0 - 3, x1 - x0 + 6, y1 - y0 + 6, 15); c.fillStyle = "#34363a"; if (lightOn){ c.save(); c.shadowColor = "rgba(255,150,40,.75)"; c.shadowBlur = 26; c.fill(); c.restore(); } c.fill();
  rr(x0, y0, x1 - x0, y1 - y0, 12); var lg = c.createLinearGradient(0, y0, 0, y1), lc = lightOn ? ["#ffc15a", "#f59a2c"] : V.lcd; lg.addColorStop(0, lc[0]); lg.addColorStop(1, lc[1]); c.fillStyle = lg; c.fill();
  if (S.asleep) return;
  c.save(); rr(x0, y0, x1 - x0, y1 - y0, 12); c.clip();
  c.fillStyle = "#3a3c3a"; c.fillRect(x0, y0 + 30.4, x1 - x0, 1.4); c.fillRect(x0, y0 + 88, x1 - x0, 1.4);
  c.fillStyle = ink; c.strokeStyle = ink;
  function al(on){ return on ? 1 : .14; }
  var hh = nd.getHours(), mi = nd.getMinutes(), ss = nd.getSeconds(), pm = hh >= 12, p2 = function(n){ return (n < 10 ? "0" : "") + n; }, sp = function(n){ return (n < 10 ? " " : "") + n; };
  var md = S.mode, it = ADJ[S.adj], swMs = wsSwMs(), tmMs = wsTmMs(), showAlarm = S.al.some(function(a){ return a.on; }), curAl = S.ai < 5 ? S.al[S.ai] : null;
  c.save(); c.translate(LCDX, LCDY); c.scale(LCDS, LCDS); lcdInit();
  function gf(k, a, col){ c.globalAlpha = a; c.fillStyle = col || ink; c.fill(LCDP[k], "evenodd"); c.globalAlpha = 1; }
  function go(k, on, col){ gf(k, on ? 1 : .07, col); }
  go("PS", S.ps); gf("Z", 1, "#08090b"); gf("H100", 1, "#08090b");
  var pct = Math.min(100, S.steps / S.goal * 100), lit = Math.round(20 * pct / 100); c.fillStyle = ink; if (md === "adjust" && ADJ[S.adj] === "GOAL" && !blink) lit = 0; for (i = 0; i < 20; i++){ c.globalAlpha = i < lit ? 1 : .045; c.fillRect(LCDG.bx[i], LCDG.by, LCDG.bw, LCDG.bh); } c.globalAlpha = 1;
  var stepsV = (md === "time" && S.view === 1) || (md === "adjust" && (ADJ[S.adj] === "GOAL" || ADJ[S.adj] === "STEP") && blink), lapOn = md === "sw" && !S.swFrozen, splOn = md === "sw" && S.swFrozen;
  go("BT", S.bt); go("MUTE", S.mute); go("STEPS", stepsV); go("DST", su); go("REC", md === "rec"); go("LAP", lapOn); go("TRID", lapOn); go("SPL", splOn); go("TRIU", splOn);
  var showP = S.h12 && pm && (md === "time" || md === "adjust" || md === "sw"); if (md === "aset" || (md === "alarm" && curAl)) showP = S.h12 && curAl.h >= 12;
  go("BP", showP); ["SIG1", "SIG2", "SIG3", "SIG4"].forEach(function(k){ go(k, S.sig); });
  var bellOn = (md === "alarm" || md === "aset") && curAl ? curAl.on : (md === "alarm" ? S.sig : showAlarm);
  if (ringing) bellOn = flash;
  go("BELL", bellOn);
  /* Texte für Punktmatrix, Datumszeile, Hauptziffern */
  var dn = fr ? ["DIM", "LUN", "MAR", "MER", "JEU", "VEN", "SAM"] : ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"], mat = "", dateS = null, main = "", colon = true, sec2 = false, fl = 0, smallS = null, dcol = false, sbl = false, lab = "", marks = false, graph = false, clk8 = p2(hh) + " " + p2(mi) + " " + p2(ss);
  function clockMain(){ var hd = S.h12 ? (hh % 12 || 12) : hh; return (hd < 10 ? " " : "") + hd + ":" + p2(mi); }
  if (md === "time" || (md === "sw" && S.swTime)){
    if (md === "sw"){ mat = "SW"; dateS = p2(nd.getFullYear() % 100) + "-" + sp(nd.getMonth() + 1) + "-" + sp(nd.getDate()); main = clockMain(); colon = true; sec2 = true; }
    else if (S.view === 0){ mat = dn[nd.getDay()]; dateS = p2(nd.getFullYear() % 100) + "-" + sp(nd.getMonth() + 1) + "-" + sp(nd.getDate()); main = clockMain(); sec2 = true; }
    else { mat = ""; dateS = String(Math.min(999999, S.steps)); main = clockMain(); sec2 = true; graph = true; }
  } else if (md === "alarm" || md === "aset"){
    mat = S.ai === 0 ? "ALM" : S.ai < 5 ? "AL" + (S.ai + 1) : "SIG"; dateS = clk8; dcol = true;
    if (S.ai < 5){ smallS = curAl.on ? "ON" : "--"; var ah = S.h12 ? (curAl.h % 12 || 12) : curAl.h; main = (ah < 10 ? " " : "") + ah + ":" + p2(curAl.m); if (md === "aset") fl = S.af === 0 ? 1 : 2; }
    else { main = "  00"; smallS = S.sig ? "ON" : "--"; }
  } else if (md === "sw"){
    var e = S.swFrozen ? S.swFz : swMs; mat = ("00" + S.lapNo).slice(-3); lab = S.swFrozen ? "SPL" : "LAP"; dateS = clk8; dcol = true; marks = e < 3600000;
    if (e >= 3600000){ main = Math.floor(e / 3600000) + ":" + p2(Math.floor(e / 60000) % 60); main = (main.length < 5 ? " " : "") + main; smallS = p2(Math.floor(e / 1000) % 60); }
    else { main = p2(Math.floor(e / 60000)) + ":" + p2(Math.floor(e / 1000) % 60); smallS = p2(Math.floor(e / 10) % 100); }
  } else if (md === "rec"){
    var rc = S.recs[S.ri]; lab = "REC"; colon = true;
    if (rc){ mat = "[" + p2(S.ri + 1) + "]"; dateS = p2(rc.y) + "-" + sp(rc.mo) + "-" + sp(rc.d); main = sp(rc.h) + ":" + p2(rc.mi); smallS = p2(Math.floor(rc.ms / 1000) % 60); }
    else { mat = "[00]"; dateS = "--------"; main = "--:--"; }
  } else if (md === "dt"){
    var d2 = new Date(nd.getTime() + S.dtOff * 3600000), h2 = S.h12 ? (d2.getHours() % 12 || 12) : d2.getHours(); mat = "DT"; dateS = clk8; dcol = true; main = (h2 < 10 ? " " : "") + h2 + ":" + p2(d2.getMinutes()); smallS = p2(d2.getSeconds());
  } else if (md === "tm" || md === "tset"){
    var tot = Math.ceil(tmMs / 1000); mat = md === "tset" ? "SET" : "TMR"; marks = true; if (md === "tm"){ dateS = clk8; dcol = true; } main = p2(Math.floor(tot / 60)) + ":" + p2(tot % 60);
    if (md === "tset"){ main = p2(S.tmMin) + ":" + p2(S.tmSec); fl = S.tf === 0 ? 1 : 2; }
    else if (S.tmUp && ringing && !flash) main = "";
  } else {
    colon = false; var ah2 = S.h12 ? (hh % 12 || 12) : hh, dd8 = p2(nd.getFullYear() % 100) + "-" + sp(nd.getMonth() + 1) + "-" + sp(nd.getDate()), gb = false;
    if (it === "GOAL"){ mat = "SET"; dateS = "  " + (S.goal < 10000 ? " " : "") + S.goal; if (!blink) dateS = "        "; main = ""; }
    else if (it === "STEP"){ mat = S.stp === false ? "OFF" : "ON"; if (!blink) mat = ""; dateS = null; main = ""; }
    else if (it === "H" || it === "TONE" || it === "LT" || it === "PS"){
      mat = it === "H" ? (S.h12 ? "12H" : "24H") : it === "TONE" ? "MUTE" : it === "LT" ? (S.lt3 ? "LT3" : "LT1") : (S.ps ? "PSON" : "PSOF"); if (!blink) mat = "";
      if (it === "H"){ dateS = dd8; main = clockMain(); colon = true; sec2 = true; }
      else if (it === "TONE") main = "";
      else if (it === "LT") main = "";
      else main = "";
    }
    else {
      mat = "SET"; dateS = dd8; colon = true; main = clockMain(); sec2 = true;
      if (it === "SEC"){ sbl = !blink; }
      else if (it === "HOUR") fl = 1;
      else if (it === "MIN") fl = 2;
      else if (!blink){ if (it === "YEAR") dateS = "  " + dd8.slice(2); else if (it === "MONTH") dateS = dd8.slice(0, 3) + "  " + dd8.slice(5); else dateS = dd8.slice(0, 6) + "  "; }
    }
  }
  var seg = segData(main.replace(":", "")); if (colon && main.indexOf(":") >= 0) seg = segData(main);
  if (fl && !blink && !ringing){ if (fl === 1 || fl >= 3){ seg[0] = 0; seg[1] = 0; } if (fl >= 2){ seg[2] = 0; seg[3] = 0; } }
  if (drawRetroLcd._m !== md){ drawRetroLcd._m = md; drawRetroLcd._t = Date.now(); }
  var introOn = Date.now() - drawRetroLcd._t < 1300;
  if (md === "sw" && !S.swTime) mat = introOn ? "STW" : ("00" + (S.swFrozen ? S.lapNo : S.lapNo + 1)).slice(-3);
  else if (md === "rec" && introOn) mat = "REC";
  else if (md === "alarm" || md === "aset") mat = S.ai < 5 ? (introOn && S.ai === 0 && md === "alarm" ? "ALM" : "AL" + (S.ai + 1)) : "SIG";
  if (md === "adjust" && introOn) mat = "SET";
  var srAnim = -1, srBt = false;
  if (md === "time" && S.view === 0){
    var srT = Date.now() - (S.srchT || 0);
    if (WB.D && !WBF.D){ mat = "TIME"; srBt = true; }
    else if (S.srch === "search"){ if (srT < 11000){ var srOn = (srT % 920) < 520; mat = srOn ? "TIME" : ""; srBt = srOn; dateS = null; srAnim = Math.floor(srT / 220) % 5; } else if (srT < 13000) mat = "ERR"; else S.srch = null; }
    else if (S.srch === "find"){ if (srT < 2000) mat = (Math.floor(srT / 250) % 2 === 0) ? "FIND" : ""; else S.srch = null; }
  }
  if (srBt) go("BT", true);
  /* Punktraster 17 x 5: Betriebsart oder Schritte-Diagramm */
  var GX0 = 128.2, GPX = (524 - 128.2) / 17, GY0 = 318, GPY = (442 - 318) / 5, gOn = {}, gq, gr;
  if (graph){ var GW = [0, 0, 0, 0, 0, 1, 2, 5, 3, 2, 2, 4, 5, 2, 2, 3, 4, 6, 4, 3, 2, 1, 0, 0];
    for (gq = 0; gq < 17; gq++){ var hr = hh - 16 + gq, hgt = hr >= 0 ? Math.round(GW[hr] * 5 / 6) : 0; for (gr = 0; gr < 5; gr++) if (4 - gr < hgt) gOn[gq + "," + gr] = 1; } }
  else if (mat){ matCells(mat, gOn); }
  { var GM = c.getTransform(); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = ink;
    var gk = .12 * GPX * GM.a / (GPY * GM.d), gmid = GM.d * (GY0 + 2.5 * GPY) + GM.f;
    for (gq = 0; gq < 17; gq++) for (gr = 0; gr < 5; gr++){ var gxa = Math.round(GM.a * (GX0 + gq * GPX) + GM.e), gxb = Math.round(GM.a * (GX0 + (gq + 1) * GPX) + GM.e) - 1, gya = Math.round(GM.d * (GY0 + gr * GPY) + GM.f), gyb = Math.round(GM.d * (GY0 + (gr + 1) * GPY) + GM.f) - 1, gt = gk * (gmid - gya), gbm = gk * (gmid - gyb);
      c.globalAlpha = gOn[gq + "," + gr] ? 1 : .045; c.beginPath(); c.moveTo(gxa + gt, gya); c.lineTo(gxb + gt, gya); c.lineTo(gxb + gbm, gyb); c.lineTo(gxa + gbm, gyb); c.closePath(); c.fill(); }
    c.restore(); c.globalAlpha = 1; }
  function dg(cls, k, mask, ga){ var B = LCDG.i[cls][k], sx = (B[2] - B[0]) / LCDD.w, sy = (B[3] - B[1]) / LCDD.h; c.save(); c.translate(B[0] - LCDD.x * sx, B[1] - LCDD.y * sy); c.scale(sx, sy); c.fillStyle = ink; for (var q = 0; q < 7; q++){ c.globalAlpha = (mask >> q) & 1 ? 1 : ga; c.fill(LCDT[q]); } c.restore(); c.globalAlpha = 1; }
  var mS = "      ", mA = "", mB = "", mAp = false;
  if (dateS !== null){
    if (dcol){ mS = clk8.replace(/ /g, ""); mA = ":"; }
    else if (/^\d\d-[ \d]\d-[ \d]\d$/.test(dateS)){ mS = dateS.replace(/-/g, ""); mA = "-"; mB = "-"; mAp = true; }
    else if (/^-+$/.test(dateS)){ mS = "------"; }
    else { mS = ("      " + dateS.replace(/ /g, "")).slice(-6); } }
  for (i = 0; i < 6; i++){ var chD = mS.charAt(i), m = chD === "-" ? 0x40 : (SEG[chD] || 0); if (srAnim >= 0 && i >= 4) m = [[0, 0x40], [0, 0x07], [0x39, 0x0F], [0, 0x39], [0, 0x08]][srAnim][i - 4]; dg("mid", i, m, .0225); }
  go("AP1", mAp); go("AP2", false); go("DIVU", mA === ":"); go("DIVD", mA === ":"); go("DIVB", mA === "-"); go("DASH", mB === "-"); go("Q1", mB === "-"); go("Q2", mB === "-");
  go("MP", dateS !== null && dcol && S.h12 && pm);
  for (i = 0; i < 4; i++) dg("big", i, seg[i], V.ghost);
  go("BAP", marks); go("BQ1", marks); go("BQ2", marks);
  var cA = !marks && colon && main !== "" ? ((md === "time" || (md === "sw" && S.swTime)) && (ss % 2) ? .06 : 1) : .07; gf("BD1", cA); gf("BD2", cA);
  var s2 = sec2 ? segData(p2(ss)) : smallS !== null ? segData(smallS) : [0, 0]; if (sbl) s2 = [0, 0]; dg("small", 0, s2[0], V.ghost); dg("small", 1, s2[1], V.ghost);
  c.restore();
  c.restore();
}
function drawWatch(c){
  c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, 466, 466);
  c.save(); c.beginPath(); c.arc(233, 233, 233, 0, 7); c.clip();
  drawRetroLcd(c, new Date(), 233, RLV.casio5);
  c.restore();
}

/* ---------- MATRIX ---------- */
var MW = 64, MH = 32, MX = { px: null, col: "#ff2a2a", tool: "pen", draw: false };
var MPAL = ["#000000", "#ffffff", "#ff2a2a", "#ff8a00", "#ffd400", "#2cff5a", "#12c2e9", "#2f7bff", "#7a3cff", "#ff4fb8", "#8b5a2b", "#7f8a99"];
function hexN(h){ return parseInt(h.slice(1), 16); }
MODS.matrix = { show: function(b){
  if (!MX.px) { var d = sv("matrix"); MX.px = (d && d.length === MW * MH) ? d : new Array(MW * MH).fill("#000000"); }
  var cv = el("canvas", "mcv"); cv.width = MW * 14; cv.height = MH * 14;
  var card = el("div", "lcard"); b.appendChild(card);
  var tl = el("div", "lrow"); tl.style.marginBottom = "10px";
  var tools = [["pen", "✏️ " + L("Stift", "Crayon")], ["erase", "🧽 " + L("Radierer", "Gomme")], ["fill", "🪣 " + L("Füllen", "Remplir")]];
  tools.forEach(function(t){ var x = el("button", "lbtn" + (MX.tool === t[0] ? " on" : ""), t[1]); x.onclick = function(){ MX.tool = t[0]; tl.querySelectorAll("button").forEach(function(y){ y.classList.remove("on"); }); x.classList.add("on"); }; tl.appendChild(x); });
  var ci = el("input"); ci.type = "color"; ci.value = MX.col; ci.style.cssText = "width:46px;height:40px;border:1px solid var(--line);border-radius:10px;padding:2px;background:none"; ci.oninput = function(){ MX.col = ci.value; pal.querySelectorAll("button").forEach(function(y){ y.classList.remove("on"); }); };
  tl.appendChild(ci);
  card.appendChild(tl);
  var pal = el("div", "pal"); pal.style.marginBottom = "10px";
  MPAL.forEach(function(c){ var x = el("button", MX.col === c ? "on" : ""); x.style.background = c; x.onclick = function(){ MX.col = c; ci.value = c; pal.querySelectorAll("button").forEach(function(y){ y.classList.remove("on"); }); x.classList.add("on"); if (MX.tool === "erase") MX.tool = "pen"; tl.querySelectorAll("button").forEach(function(y, i){ y.classList.toggle("on", tools[i] && tools[i][0] === MX.tool); }); }; pal.appendChild(x); });
  card.appendChild(pal); var okEvt = guard(cv, card, null); card.appendChild(cv);
  var ctx = cv.getContext("2d");
  function paint(){
    ctx.fillStyle = "#000"; ctx.fillRect(0, 0, cv.width, cv.height);
    for (var y = 0; y < MH; y++) for (var x = 0; x < MW; x++) { var c = MX.px[y * MW + x]; ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x * 14 + 7, y * 14 + 7, c === "#000000" ? 2 : 5.6, 0, 7); if (c === "#000000") ctx.fillStyle = "#1a1f2b"; ctx.fill(); }
  }
  function cell(e){ var r = cv.getBoundingClientRect(); return [Math.floor((e.clientX - r.left) / r.width * MW), Math.floor((e.clientY - r.top) / r.height * MH)]; }
  var last = null;
  function put(x, y){ if (x < 0 || y < 0 || x >= MW || y >= MH) return; MX.px[y * MW + x] = MX.tool === "erase" ? "#000000" : MX.col; }
  function line(a, c){ var n = Math.max(Math.abs(c[0] - a[0]), Math.abs(c[1] - a[1]), 1); for (var i = 0; i <= n; i++) put(Math.round(a[0] + (c[0] - a[0]) * i / n), Math.round(a[1] + (c[1] - a[1]) * i / n)); }
  function flood(x, y){ var t = MX.px[y * MW + x], n = MX.col; if (t === n) return; var q = [[x, y]]; while (q.length) { var p = q.pop(); if (p[0] < 0 || p[1] < 0 || p[0] >= MW || p[1] >= MH || MX.px[p[1] * MW + p[0]] !== t) continue; MX.px[p[1] * MW + p[0]] = n; q.push([p[0] + 1, p[1]], [p[0] - 1, p[1]], [p[0], p[1] + 1], [p[0], p[1] - 1]); } }
  press(cv, {
    start: function(e){ var c = cell(e); if (MX.tool === "fill") { if (c[0] >= 0 && c[0] < MW && c[1] >= 0 && c[1] < MH) flood(c[0], c[1]); } else { MX.draw = true; last = c; put(c[0], c[1]); } paint(); code(); },
    move: function(e){ if (!MX.draw) return; var c = cell(e); line(last, c); last = c; paint(); },
    end: function(){ if (MX.draw) { MX.draw = false; st("matrix", MX.px); code(); } else st("matrix", MX.px); }
  });
  var r = el("div", "lrow"); r.style.margin = "12px 0";
  function btn(t, fn, c){ var x = el("button", "lbtn " + (c || ""), t); x.onclick = fn; r.appendChild(x); }
  btn(L("Leeren", "Effacer"), function(){ MX.px.fill("#000000"); paint(); code(); st("matrix", MX.px); }, "bad");
  btn("❤️ " + L("Herz", "Cœur"), function(){ example("heart"); });
  btn("🙂 Smiley", function(){ example("smile"); });
  btn("🌈 " + L("Regenbogen", "Arc-en-ciel"), function(){ example("rainbow"); });
  card.appendChild(r);
  var r3 = el("div", "lrow"); r3.style.marginBottom = "12px";
  var ti = el("input", "in"); ti.type = "text"; ti.placeholder = L("Text, z. B. 12:30", "Texte, ex. 12:30"); ti.maxLength = 14; ti.style.cssText = "width:160px;padding:9px;border:1px solid var(--line);border-radius:10px;background:var(--input);color:var(--fg)";
  var tx = el("input"); tx.type = "number"; tx.value = 2; tx.min = 0; tx.max = 63; tx.title = "x"; tx.style.cssText = ti.style.cssText.replace("160px", "64px");
  var ty = el("input"); ty.type = "number"; ty.value = 10; ty.min = 0; ty.max = 31; ty.title = "y"; ty.style.cssText = tx.style.cssText;
  var tb2 = el("button", "lbtn", "🔤 " + L("Text stempeln", "Tamponner le texte"));
  tb2.onclick = function(){ if (!ti.value) return; var o = document.createElement("canvas"); o.width = MW; o.height = MH; var x2 = o.getContext("2d"); x2.fillStyle = MX.col; x2.textBaseline = "top"; x2.font = "bold 12px monospace"; x2.fillText(ti.value, +tx.value, +ty.value - 5); var d2 = x2.getImageData(0, 0, MW, MH).data; for (var q = 0; q < MW * MH; q++) if (d2[q * 4 + 3] > 110) MX.px[q] = MX.col; paint(); code(); st("matrix", MX.px); };
  var fi = el("input"); fi.type = "file"; fi.accept = "image/*"; fi.hidden = true;
  var ib = el("button", "lbtn", "🖼️ " + L("Bild laden (wird auf 64×32 verkleinert)", "Charger une image (réduite à 64×32)")); ib.onclick = function(){ fi.click(); };
  fi.onchange = function(){ var fl = fi.files && fi.files[0]; if (!fl) return; var im = new Image(); im.onload = function(){ var o = document.createElement("canvas"); o.width = MW; o.height = MH; var x2 = o.getContext("2d"); x2.fillStyle = "#000"; x2.fillRect(0, 0, MW, MH); var sc = Math.min(MW / im.width, MH / im.height), w = im.width * sc, h = im.height * sc; x2.imageSmoothingQuality = "high"; x2.drawImage(im, (MW - w) / 2, (MH - h) / 2, w, h); var d2 = x2.getImageData(0, 0, MW, MH).data; for (var q = 0; q < MW * MH; q++) MX.px[q] = "#" + [0, 1, 2].map(function(k){ return ("0" + d2[q * 4 + k].toString(16)).slice(-2); }).join(""); paint(); code(); st("matrix", MX.px); URL.revokeObjectURL(im.src); }; im.src = URL.createObjectURL(fl); fi.value = ""; };
  r3.appendChild(ti); r3.appendChild(document.createTextNode("x")); r3.appendChild(tx); r3.appendChild(document.createTextNode("y")); r3.appendChild(ty); r3.appendChild(tb2); r3.appendChild(ib); r3.appendChild(fi);
  card.appendChild(r3);
  var h2 = el("h2", "", L("Code exportieren", "Exporter le code")); h2.style.marginTop = "6px"; card.appendChild(h2);
  card.appendChild(el("p", "lmut", L("Für ein 64×32-HUB75-Panel. ESP32: Bibliothek „ESP32-HUB75-MatrixPanel-DMA“, Pixel als RGB565-Tabelle im Flash. Raspberry Pi: Python mit der Bibliothek „rpi-rgb-led-matrix“.", "Pour un panneau HUB75 64×32. ESP32 : bibliothèque « ESP32-HUB75-MatrixPanel-DMA », pixels en table RGB565. Raspberry Pi : Python avec la bibliothèque « rpi-rgb-led-matrix ».")));
  var lr = el("div", "lrow"); lr.style.marginBottom = "10px";
  var cl = sv("mxlang") || "cpp";
  [["cpp", "ESP32 · C++"], ["py", "Raspberry Pi · Python"]].forEach(function(o){ var x = el("button", "lbtn" + (cl === o[0] ? " on" : ""), o[1]); x.onclick = function(){ cl = o[0]; st("mxlang", cl); lr.querySelectorAll("button").forEach(function(y){ y.classList.remove("on"); }); x.classList.add("on"); db.textContent = cl === "py" ? L(".py speichern", "Enregistrer .py") : L(".ino speichern", "Enregistrer .ino"); code(); }; lr.appendChild(x); });
  card.appendChild(lr);
  var ta = el("textarea", "code"); ta.readOnly = true; card.appendChild(ta);
  var r2 = el("div", "lrow"); r2.style.marginTop = "10px";
  var cb = el("button", "lbtn pri", L("Code kopieren", "Copier le code")); cb.onclick = function(){ copy(ta.value, ta, function(){ cb.textContent = L("Kopiert ✓", "Copié ✓"); setTimeout(function(){ cb.textContent = L("Code kopieren", "Copier le code"); }, 1600); }); }; r2.appendChild(cb);
  var db = el("button", "lbtn", cl === "py" ? L(".py speichern", "Enregistrer .py") : L(".ino speichern", "Enregistrer .ino")); db.onclick = function(){ save(cl === "py" ? "oratio_matrix.py" : "oratio_matrix.ino", new Blob([ta.value], { type: "text/plain" })); }; r2.appendChild(db);
  var pb = el("button", "lbtn", L("Bild als PNG", "Image en PNG")); pb.onclick = function(){ cv.toBlob(function(bl){ if (bl) save("oratio-matrix.png", bl); }); }; r2.appendChild(pb);
  card.appendChild(r2);
  function codePy(){
    var rows = [], y, x;
    for (y = 0; y < MH; y++) { var row = []; for (x = 0; x < MW; x++) row.push(MX.px[y * MW + x].slice(1)); rows.push('    "' + row.join(" ") + '"'); }
    return "#!/usr/bin/env python3\n# Oratio Lab – LED-Matrix 64x32 für Raspberry Pi (Bibliothek rpi-rgb-led-matrix von hzeller)\n# Start:  sudo python3 oratio_matrix.py\nimport time\nfrom rgbmatrix import RGBMatrix, RGBMatrixOptions\n\n# Ein Pixel = RRGGBB (Hex), eine Zeile = 64 Pixel, 32 Zeilen\nBILD = [\n" + rows.join(",\n") + "\n]\n\nopt = RGBMatrixOptions()\nopt.rows = 32\nopt.cols = 64\nopt.chain_length = 1\nopt.hardware_mapping = \"regular\"   # mit Adafruit-HAT: \"adafruit-hat\"\nopt.brightness = 60\nmatrix = RGBMatrix(options=opt)\ncanvas = matrix.CreateFrameCanvas()\n\nfor y, zeile in enumerate(BILD):\n    for x, farbe in enumerate(zeile.split()):\n        r, g, b = int(farbe[0:2], 16), int(farbe[2:4], 16), int(farbe[4:6], 16)\n        canvas.SetPixel(x, y, r, g, b)\ncanvas = matrix.SwapOnVSync(canvas)\n\ntry:\n    while True:\n        time.sleep(1)\nexcept KeyboardInterrupt:\n    matrix.Clear()\n";
  }
  function code(){
    if (cl === "py") { ta.value = codePy(); return; }
    var rows = [], y, x;
    for (y = 0; y < MH; y++) { var row = []; for (x = 0; x < MW; x++) { var n = hexN(MX.px[y * MW + x]), r5 = (n >> 19) & 31, g6 = (n >> 10) & 63, b5 = (n >> 3) & 31, v = (r5 << 11) | (g6 << 5) | b5; row.push("0x" + ("0000" + v.toString(16)).slice(-4)); } rows.push("  " + row.join(",")); }
    ta.value = "// Oratio Lab – LED-Matrix 64x32 (RGB565)\n#include <ESP32-HUB75-MatrixPanel-I2S-DMA.h>\n\nMatrixPanel_I2S_DMA *dma_display = nullptr;\n\nconst uint16_t bild[32 * 64] PROGMEM = {\n" + rows.join(",\n") + "\n};\n\nvoid setup() {\n  HUB75_I2S_CFG cfg(64, 32, 1);\n  dma_display = new MatrixPanel_I2S_DMA(cfg);\n  dma_display->begin();\n  dma_display->setBrightness8(90);\n  for (int y = 0; y < 32; y++)\n    for (int x = 0; x < 64; x++)\n      dma_display->drawPixel(x, y, pgm_read_word(&bild[y * 64 + x]));\n}\n\nvoid loop() {}\n";
  }
  function example(k){
    MX.px.fill("#000000"); var x, y;
    if (k === "heart") { for (y = 0; y < MH; y++) for (x = 0; x < MW; x++) { var nx = (x - 31.5) / 11, ny = -(y - 14) / 11, v = Math.pow(nx * nx + ny * ny - 1, 3) - nx * nx * ny * ny * ny; if (v <= 0) MX.px[y * MW + x] = "#ff2a5a"; } }
    else if (k === "smile") { for (y = 0; y < MH; y++) for (x = 0; x < MW; x++) { var dx = x - 31.5, dy = y - 15.5, d = Math.sqrt(dx * dx + dy * dy); if (d < 14.5) MX.px[y * MW + x] = "#ffd400"; if (d < 14.5 && ((Math.abs(dx + 5) < 2 && Math.abs(dy + 4) < 3) || (Math.abs(dx - 5) < 2 && Math.abs(dy + 4) < 3))) MX.px[y * MW + x] = "#000000"; if (dy > 3 && dy < 8 && d > 8 && d < 11 && Math.abs(dx) < 9) MX.px[y * MW + x] = "#000000"; } }
    else { for (y = 0; y < MH; y++) for (x = 0; x < MW; x++) { var hh = (x / MW * 360 + y * 4) % 360, c = hsl(hh); MX.px[y * MW + x] = c; } }
    paint(); code(); st("matrix", MX.px);
  }
  function hsl(h){ var a = h / 60, i = Math.floor(a) % 6, f = a - Math.floor(a), q = 1 - f, rgb = [[1, f, 0], [q, 1, 0], [0, 1, f], [0, q, 1], [f, 0, 1], [1, 0, q]][i]; return "#" + rgb.map(function(v){ return ("0" + Math.round(v * 255).toString(16)).slice(-2); }).join(""); }
  paint(); code();
} };

/* ---------- TERMINAL ---------- */
var FS, CWD, HIST, HI;
function fsInit(){
  FS = { t: "d", c: { home: { t: "d", c: { oratio: { t: "d", c: { "notizen.txt": { t: "f", s: "Willkommen im Oratio Lab!\nHier kann nichts kaputtgehen.\n" }, bilder: { t: "d", c: { "uhr.png": { t: "f", s: "(Bild)" } } } } } } }, etc: { t: "d", c: { hostname: { t: "f", s: "oratio-lab\n" } } } } };
  CWD = ["home", "oratio"]; HIST = []; HI = 0;
}
function resolve(p, wantParent){
  var parts = p.charAt(0) === "/" ? [] : CWD.slice(), segs = p.split("/").filter(function(x){ return x !== ""; }), last = null;
  for (var i = 0; i < segs.length; i++) { if (segs[i] === ".") continue; if (segs[i] === "..") { parts.pop(); continue; } parts.push(segs[i]); }
  if (wantParent) { last = parts.pop(); }
  var n = FS, ok = true;
  for (var j = 0; j < parts.length; j++) { if (n.t === "d" && n.c[parts[j]]) n = n.c[parts[j]]; else { ok = false; break; } }
  return { node: ok ? n : null, parts: parts, last: last };
}
function termRun(line, out){
  var redirect = null, app = false, m = line.match(/(>>?)\s*(\S+)\s*$/);
  if (m) { redirect = m[2]; app = m[1] === ">>"; line = line.slice(0, m.index); }
  var toks = [], re = /"([^"]*)"|'([^']*)'|(\S+)/g, t;
  while ((t = re.exec(line))) toks.push(t[1] !== undefined ? t[1] : t[2] !== undefined ? t[2] : t[3]);
  var cmd = toks[0], a = toks.slice(1), o = "";
  function err(s){ out(s, "e"); }
  var flags = a.filter(function(x){ return x.charAt(0) === "-"; }).join(""), args = a.filter(function(x){ return x.charAt(0) !== "-"; });
  if (!cmd) return;
  if (cmd === "help") o = L("Befehle: pwd, ls [-l], cd, cat, mkdir, touch, rm [-r], cp, mv, echo (> und >>), grep, head, wc [-l], tree, date, whoami, clear. Tab vervollständigt Namen, Pfeil hoch holt alte Befehle.", "Commandes : pwd, ls [-l], cd, cat, mkdir, touch, rm [-r], cp, mv, echo (> et >>), grep, head, wc [-l], tree, date, whoami, clear. Tab complète les noms, flèche haut rappelle les commandes.");
  else if (cmd === "pwd") o = "/" + CWD.join("/");
  else if (cmd === "whoami") o = "oratio";
  else if (cmd === "date") o = new Date().toString();
  else if (cmd === "clear") { out(null); return; }
  else if (cmd === "echo") o = args.join(" ");
  else if (cmd === "ls") {
    var r = resolve(args[0] || "."); if (!r.node) return err("ls: " + L("Datei oder Verzeichnis nicht gefunden", "fichier ou dossier introuvable"));
    if (r.node.t === "f") o = args[0]; else { var names = Object.keys(r.node.c).sort(); o = flags.indexOf("l") >= 0 ? names.map(function(n){ var x = r.node.c[n]; return (x.t === "d" ? "drwxr-xr-x" : "-rw-r--r--") + " oratio " + String(x.t === "d" ? 4096 : x.s.length).padStart(5) + " " + n; }).join("\n") : names.map(function(n){ return r.node.c[n].t === "d" ? n + "/" : n; }).join("  "); }
  }
  else if (cmd === "cd") { var d = resolve(args[0] || "/home/oratio"); if (!d.node || d.node.t !== "d") return err("cd: " + L("Verzeichnis nicht gefunden: ", "dossier introuvable : ") + (args[0] || "")); CWD = d.parts; }
  else if (cmd === "cat" || cmd === "head") { if (!args[0]) return err(cmd + ": " + L("Dateiname fehlt", "nom de fichier manquant")); var f = resolve(args[0]); if (!f.node || f.node.t !== "f") return err(cmd + ": " + args[0] + ": " + L("keine Datei", "pas un fichier")); o = (cmd === "head" ? f.node.s.split("\n").slice(0, 10).join("\n") : f.node.s).replace(/\n$/, ""); }
  else if (cmd === "mkdir") { if (!args[0]) return err("mkdir: " + L("Name fehlt", "nom manquant")); args.forEach(function(p){ var r = resolve(p, true); if (!r.node || r.node.t !== "d") return err("mkdir: " + p + ": " + L("Pfad nicht gefunden", "chemin introuvable")); if (r.node.c[r.last]) return err("mkdir: " + p + ": " + L("existiert schon", "existe déjà")); r.node.c[r.last] = { t: "d", c: {} }; }); }
  else if (cmd === "touch") { if (!args[0]) return err("touch: " + L("Name fehlt", "nom manquant")); args.forEach(function(p){ var r = resolve(p, true); if (!r.node || r.node.t !== "d") return err("touch: " + p + ": " + L("Pfad nicht gefunden", "chemin introuvable")); if (!r.node.c[r.last]) r.node.c[r.last] = { t: "f", s: "" }; }); }
  else if (cmd === "rm") { if (!args[0]) return err("rm: " + L("Name fehlt", "nom manquant")); args.forEach(function(p){ var r = resolve(p, true); if (!r.node || !r.node.c[r.last]) return err("rm: " + p + ": " + L("nicht gefunden", "introuvable")); if (r.node.c[r.last].t === "d" && flags.indexOf("r") < 0) return err("rm: " + p + ": " + L("ist ein Verzeichnis (nimm rm -r)", "est un dossier (utilise rm -r)")); delete r.node.c[r.last]; }); }
  else if (cmd === "cp" || cmd === "mv") {
    if (args.length < 2) return err(cmd + ": " + L("Quelle und Ziel nötig", "source et destination requises"));
    var src = resolve(args[0]); if (!src.node) return err(cmd + ": " + args[0] + ": " + L("nicht gefunden", "introuvable"));
    var dst = resolve(args[1]), name, dir;
    if (dst.node && dst.node.t === "d") { dir = dst.node; name = args[0].split("/").filter(Boolean).pop(); } else { var dp = resolve(args[1], true); if (!dp.node || dp.node.t !== "d") return err(cmd + ": " + L("Ziel nicht gefunden", "destination introuvable")); dir = dp.node; name = dp.last; }
    dir.c[name] = JSON.parse(JSON.stringify(src.node));
    if (cmd === "mv") { var sp = resolve(args[0], true); if (sp.node && sp.node.c[sp.last] && !(sp.node === dir && sp.last === name)) delete sp.node.c[sp.last]; }
  }
  else if (cmd === "tree") { var tr0 = resolve(args[0] || "."); if (!tr0.node || tr0.node.t !== "d") return err("tree: " + L("Verzeichnis nicht gefunden", "dossier introuvable")); var lines = ["."]; (function walk(n, pre){ var ks = Object.keys(n.c).sort(); ks.forEach(function(k, i){ var last = i === ks.length - 1; lines.push(pre + (last ? "└── " : "├── ") + k + (n.c[k].t === "d" ? "/" : "")); if (n.c[k].t === "d") walk(n.c[k], pre + (last ? "    " : "│   ")); }); })(tr0.node, ""); o = lines.join("\n"); }
  else if (cmd === "wc") { if (!args[0]) return err("wc: " + L("Dateiname fehlt", "nom manquant")); var wf = resolve(args[0]); if (!wf.node || wf.node.t !== "f") return err("wc: " + args[0] + ": " + L("keine Datei", "pas un fichier")); var tx2 = wf.node.s; o = flags.indexOf("l") >= 0 ? String(tx2.split("\n").length - (tx2.slice(-1) === "\n" ? 1 : 0)) : (tx2.split("\n").length - (tx2.slice(-1) === "\n" ? 1 : 0)) + " " + (tx2.trim() ? tx2.trim().split(/\s+/).length : 0) + " " + tx2.length + " " + args[0]; }
  else if (cmd === "grep") { if (args.length < 2) return err("grep: " + L("Suchwort und Datei nötig", "mot et fichier requis")); var gf = resolve(args[1]); if (!gf.node || gf.node.t !== "f") return err("grep: " + args[1] + ": " + L("keine Datei", "pas un fichier")); o = gf.node.s.split("\n").filter(function(l){ return l.indexOf(args[0]) >= 0; }).join("\n"); }
  else return err(cmd + ": " + L("Befehl nicht gefunden. Tippe help.", "commande introuvable. Tape help."));
  if (redirect) { var rr = resolve(redirect, true); if (!rr.node || rr.node.t !== "d") return err(L("Ziel nicht gefunden", "destination introuvable")); var ex = rr.node.c[rr.last]; rr.node.c[rr.last] = { t: "f", s: (app && ex ? ex.s : "") + o + "\n" }; }
  else if (o) out(o);
}
function fileAt(path){ var r = resolve(path); return r.node && r.node.t === "f" ? r.node : null; }
var TMIS = [
  [L("Wo bist du? Tippe pwd.", "Où es-tu ? Tape pwd."), function(){ return used("pwd"); }],
  [L("Zeige den Inhalt mit ls (probiere auch ls -l).", "Affiche le contenu avec ls (essaie aussi ls -l)."), function(){ return used("ls"); }],
  [L("Lege einen Ordner an: mkdir projekt", "Crée un dossier : mkdir projekt"), function(){ return !!resolve("/home/oratio/projekt").node; }],
  [L("Wechsle hinein: cd projekt", "Entre dedans : cd projekt"), function(){ return CWD.join("/") === "home/oratio/projekt"; }],
  [L("Lege eine leere Datei an: touch hallo.txt", "Crée un fichier vide : touch hallo.txt"), function(){ return !!fileAt("/home/oratio/projekt/hallo.txt") || used("rm"); }],
  [L("Schreibe Text hinein: echo Hallo Welt > hallo.txt", "Écris du texte dedans : echo Hallo Welt > hallo.txt"), function(){ return (HIST.some(function(h){ return /^echo .*> *hallo\.txt/.test(h); })); }],
  [L("Lies die Datei: cat hallo.txt", "Lis le fichier : cat hallo.txt"), function(){ return HIST.some(function(h){ return /^cat hallo\.txt/.test(h); }); }],
  [L("Kopiere sie: cp hallo.txt kopie.txt", "Copie-le : cp hallo.txt kopie.txt"), function(){ return !!fileAt("/home/oratio/projekt/kopie.txt") || HIST.some(function(h){ return /^mv kopie\.txt/.test(h); }); }],
  [L("Verschiebe die Kopie eine Ebene höher: mv kopie.txt ../backup.txt", "Déplace la copie d’un niveau : mv kopie.txt ../backup.txt"), function(){ return !!fileAt("/home/oratio/backup.txt"); }],
  [L("Lösche das Original: rm hallo.txt", "Supprime l’original : rm hallo.txt"), function(){ return !fileAt("/home/oratio/projekt/hallo.txt") && HIST.some(function(h){ return /^rm hallo\.txt/.test(h); }); }],
  [L("Hänge Text an eine Datei an (>> statt >): echo Noch eine Zeile >> ../notizen.txt", "Ajoute du texte à un fichier (>> au lieu de >) : echo Encore une ligne >> ../notizen.txt"), function(){ var f = fileAt("/home/oratio/notizen.txt"); return !!f && f.s.indexOf("Hier kann nichts kaputtgehen.") >= 0 && f.s.split("\n").length > 3; }],
  [L("Suche ein Wort in einer Datei: grep Oratio ../notizen.txt", "Cherche un mot dans un fichier : grep Oratio ../notizen.txt"), function(){ return HIST.some(function(h){ return /^grep Oratio/.test(h); }); }],
  [L("Zähle Zeilen: wc -l ../notizen.txt", "Compte les lignes : wc -l ../notizen.txt"), function(){ return HIST.some(function(h){ return /^wc -l/.test(h); }); }],
  [L("Zeige den ganzen Baum: cd .. und dann tree", "Affiche l’arborescence : cd .. puis tree"), function(){ return used("tree"); }]
];
function used(c){ return HIST.some(function(h){ return h.split(" ")[0] === c; }); }
MODS.term = { show: function(b){
  if (!FS) fsInit();
  var wrap = el("div", "lsplit"), left = el("div"), right = el("div", "lcard");
  wrap.appendChild(left); wrap.appendChild(right); b.appendChild(wrap);
  var tm = el("div", "term"); left.appendChild(tm);
  var r = el("div", "lrow"); r.style.marginTop = "10px";
  var rb = el("button", "lbtn bad", L("Alles zurücksetzen", "Tout réinitialiser")); rb.onclick = function(){ fsInit(); route(); }; r.appendChild(rb);
  left.appendChild(r);
  right.innerHTML = "<h2>" + L("Missionen", "Missions") + "</h2><ul class='mis' id='tmis'></ul>";
  function prompt(){ return "/" + CWD.join("/"); }
  function mis(){ var u = $("#tmis"); if (!u) return; var done = 0; u.innerHTML = TMIS.map(function(m){ var ok = false; try { ok = m[1](); } catch(e){} if (ok) done++; return '<li class="' + (ok ? "ok" : "") + '"><i>' + (ok ? "✓" : "·") + "</i><span>" + m[0] + "</span></li>"; }).join("") + (done === TMIS.length ? "<li class='ok'><i>🏆</i><span><b>" + L("Alle Missionen geschafft!", "Toutes les missions réussies !") + "</b></span></li>" : ""); }
  function out(t, c){ if (t === null) { tm.querySelectorAll(".o").forEach(function(x){ x.remove(); }); return; } var d = el("div", "o " + (c || "")); d.textContent = t; tm.insertBefore(d, inl); }
  var inl = el("div", "in"); var pr = el("span", "p"); var inp = el("input"); inp.setAttribute("autocapitalize", "off"); inp.setAttribute("autocomplete", "off"); inp.setAttribute("autocorrect", "off"); inp.spellcheck = false; inp.setAttribute("enterkeyhint", "go");
  inl.appendChild(pr); inl.appendChild(inp); tm.appendChild(inl);
  function pp(){ pr.textContent = "oratio@lab:" + prompt() + "$"; }
  out(L("Willkommen im Übungs-Terminal. Tippe help – oder starte mit Mission 1.", "Bienvenue dans le terminal d’entraînement. Tape help – ou commence par la mission 1."), "d");
  inp.addEventListener("keydown", function(e){
    if (e.key === "Enter") { var v = inp.value.trim(); var p = el("div", "o"); p.innerHTML = '<span class="p">' + "oratio@lab:" + prompt() + "$</span> "; p.appendChild(document.createTextNode(inp.value)); tm.insertBefore(p, inl); inp.value = ""; if (v) { termRun(v, out); HIST.push(v); HI = HIST.length; } pp(); mis(); tm.scrollTop = tm.scrollHeight; }
    else if (e.key === "Tab") { e.preventDefault(); var vv2 = inp.value, sp = vv2.lastIndexOf(" "), word = vv2.slice(sp + 1), first = sp < 0, pool; if (first) pool = ["help", "pwd", "ls", "cd", "cat", "mkdir", "touch", "rm", "cp", "mv", "echo", "grep", "head", "wc", "tree", "date", "whoami", "clear"]; else { var sl = word.lastIndexOf("/"), dirp = sl >= 0 ? word.slice(0, sl + 1) : "", dn = resolve(dirp || "."); pool = dn.node && dn.node.t === "d" ? Object.keys(dn.node.c).map(function(k){ return dirp + k + (dn.node.c[k].t === "d" ? "/" : ""); }) : []; }
      var hit = pool.filter(function(k){ return k.indexOf(word) === 0; }); if (hit.length === 1) inp.value = vv2.slice(0, sp + 1) + hit[0] + (first ? " " : ""); else if (hit.length > 1) { var q2 = el("div", "o d"); q2.textContent = hit.join("  "); tm.insertBefore(q2, inl); tm.scrollTop = tm.scrollHeight; } }
    else if (e.key === "ArrowUp") { if (HI > 0) inp.value = HIST[--HI]; e.preventDefault(); }
    else if (e.key === "ArrowDown") { if (HI < HIST.length - 1) inp.value = HIST[++HI]; else { HI = HIST.length; inp.value = ""; } e.preventDefault(); }
  });
  tm.onclick = function(){ inp.focus(); };
  pp(); mis();
} };

/* ---------- DISPLAYS ---------- */
var FONT57 = "000000000000005f00000007000700147f147f14242a7f2a12231308646236495620500008070300001c2241000041221c002a1c7f1c2a08083e080800807030000808080808000060600020100804023e5149453e00427f400072494949462141494d331814127f1027454545393c4a49493141211109073649494936464949291e0000140000004034000000081422411414141414004122140802015909063e415d594e7c1211127c7f494949363e414141227f4141413e7f494949417f090909013e414151737f0808087f00417f41002040413f017f081422417f404040407f021c027f7f0408107f3e4141413e7f090909063e4151215e7f09192946264949493203017f01033f4040403f1f2040201f3f4038403f631408146303047804036159494d43007f4141410204081020004141417f04020102044040404040000307080020545478407f284444383844444428384444287f385454541800087e090218a4a49c787f0804047800447d40002040403d007f1028440000417f40007c047804787c080404783844444438fc1824241818242418fc7c08040408485454542404043f44243c4040207c1c2040201c3c4030403c44281028444c9090907c4464544c440008364100000077000000413608000201020402";
function glyph(ch){ var c = ch.charCodeAt(0); if (c < 32 || c > 126) c = 63; var o = (c - 32) * 10, g = []; for (var i = 0; i < 5; i++) g.push(parseInt(FONT57.substr(o + i * 2, 2), 16)); return g; }
function glyphRows(ch){ var g = glyph(ch), rows = []; for (var r = 0; r < 8; r++) { var v = 0; for (var c = 0; c < 5; c++) if ((g[c] >> r) & 1) v |= 1 << (4 - c); rows.push(v); } return rows; }
function newB(w, h){ return { w: w, h: h, d: new Uint32Array(w * h) }; }
function bset(B, x, y, v){ if (x >= 0 && y >= 0 && x < B.w && y < B.h) B.d[y * B.w + x] = v; }
function bdot(B, x, y, v, n){ var o = Math.floor((n - 1) / 2); for (var a = 0; a < n; a++) for (var b = 0; b < n; b++) bset(B, x - o + a, y - o + b, v); }
function bline(B, x0, y0, x1, y1, v, bn){ var dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1, e = dx + dy, n = 0; while (n++ < 5000) { (bn > 1 ? bdot(B, x0, y0, v, bn) : bset(B, x0, y0, v)); if (x0 === x1 && y0 === y1) break; var e2 = 2 * e; if (e2 >= dy) { e += dy; x0 += sx; } if (e2 <= dx) { e += dx; y0 += sy; } } }
function bflood(B, x, y, v){ if (x < 0 || y < 0 || x >= B.w || y >= B.h) return; var t = B.d[y * B.w + x]; if (t === v) return; var q = [[x, y]]; while (q.length) { var p = q.pop(); if (p[0] < 0 || p[1] < 0 || p[0] >= B.w || p[1] >= B.h || B.d[p[1] * B.w + p[0]] !== t) continue; B.d[p[1] * B.w + p[0]] = v; q.push([p[0] + 1, p[1]], [p[0] - 1, p[1]], [p[0], p[1] + 1], [p[0], p[1] - 1]); } }
function btext(B, x, y, t, s, v){ for (var i = 0; i < t.length; i++) { var g = glyph(t.charAt(i)); for (var c = 0; c < 5; c++) for (var r = 0; r < 8; r++) if ((g[c] >> r) & 1) for (var a = 0; a < s; a++) for (var b2 = 0; b2 < s; b2++) bset(B, x + (i * 6 + c) * s + a, y + r * s + b2, v); } }
function bcopy(B){ var n = newB(B.w, B.h); n.d.set(B.d); return n; }
function bcircle(B, x0, y0, r, v){ var f = 1 - r, dx = 1, dy = -2 * r, x = 0, y = r; bset(B, x0, y0 + r, v); bset(B, x0, y0 - r, v); bset(B, x0 + r, y0, v); bset(B, x0 - r, y0, v);
  while (x < y) { if (f >= 0) { y--; dy += 2; f += dy; } x++; dx += 2; f += dx; bset(B, x0 + x, y0 + y, v); bset(B, x0 - x, y0 + y, v); bset(B, x0 + x, y0 - y, v); bset(B, x0 - x, y0 - y, v); bset(B, x0 + y, y0 + x, v); bset(B, x0 - y, y0 + x, v); bset(B, x0 + y, y0 - x, v); bset(B, x0 - y, y0 - x, v); } }
function bdisc(B, x0, y0, r, v){ for (var dy = -r; dy <= r; dy++) { var w = Math.round(Math.sqrt(r * r - dy * dy)); for (var x = -w; x <= w; x++) bset(B, x0 + x, y0 + dy, v); } }
function triPts(o){ return [[o.x + Math.floor((o.w - 1) / 2), o.y], [o.x, o.y + o.h - 1], [o.x + o.w - 1, o.y + o.h - 1]]; }
function btri(B, p, v, fill){ if (!fill) { bline(B, p[0][0], p[0][1], p[1][0], p[1][1], v); bline(B, p[1][0], p[1][1], p[2][0], p[2][1], v); bline(B, p[2][0], p[2][1], p[0][0], p[0][1], v); return; }
  var minx = Math.min(p[0][0], p[1][0], p[2][0]), maxx = Math.max(p[0][0], p[1][0], p[2][0]), miny = Math.min(p[0][1], p[1][1], p[2][1]), maxy = Math.max(p[0][1], p[1][1], p[2][1]);
  function sg(a, b, c){ return (a[0] - c[0]) * (b[1] - c[1]) - (b[0] - c[0]) * (a[1] - c[1]); }
  for (var y = miny; y <= maxy; y++) for (var x = minx; x <= maxx; x++) { var q = [x, y], d1 = sg(q, p[0], p[1]), d2 = sg(q, p[1], p[2]), d3 = sg(q, p[2], p[0]); if (!((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0))) bset(B, x, y, v); }
  btri(B, p, v, false); }

/* Symbole (5 × 8 Punkte, eine Zahl je Zeile) – dieselben wie für eigene LCD-Zeichen */
var ICONS = [
  ["Herz", "Cœur", [0, 10, 31, 31, 31, 14, 4, 0]], ["Glocke", "Cloche", [4, 14, 14, 14, 31, 0, 4, 0]], ["Smiley", "Smiley", [0, 10, 10, 0, 17, 14, 0, 0]],
  ["Pfeil →", "Flèche →", [0, 4, 2, 31, 2, 4, 0, 0]], ["Pfeil ←", "Flèche ←", [0, 4, 8, 31, 8, 4, 0, 0]], ["Pfeil ↑", "Flèche ↑", [4, 14, 21, 4, 4, 4, 4, 0]], ["Pfeil ↓", "Flèche ↓", [4, 4, 4, 4, 21, 14, 4, 0]],
  ["Haken", "Coche", [0, 1, 3, 22, 28, 8, 0, 0]], ["Kreuz", "Croix", [0, 27, 14, 4, 14, 27, 0, 0]], ["Batterie voll", "Pile pleine", [14, 27, 31, 31, 31, 31, 31, 0]], ["Batterie leer", "Pile vide", [14, 27, 17, 17, 17, 17, 31, 0]],
  ["Thermometer", "Thermomètre", [4, 10, 10, 10, 14, 31, 31, 14]], ["Note", "Note", [2, 3, 2, 2, 14, 30, 12, 0]], ["Schloss", "Cadenas", [14, 17, 17, 31, 27, 27, 31, 0]], ["Tropfen", "Goutte", [4, 4, 10, 10, 17, 17, 14, 0]],
  ["Uhr", "Horloge", [0, 14, 21, 23, 17, 14, 0, 0]], ["Grad °", "Degré °", [12, 18, 18, 12, 0, 0, 0, 0]], ["WLAN", "Wi-Fi", [0, 14, 17, 4, 10, 0, 4, 0]], ["Stern", "Étoile", [4, 4, 31, 14, 10, 17, 0, 0]],
  ["Blitz", "Éclair", [2, 4, 8, 31, 2, 4, 8, 0]], ["Mond", "Lune", [12, 14, 7, 7, 7, 14, 12, 0]], ["Sonne", "Soleil", [21, 14, 31, 14, 21, 0, 0, 0]], ["Haus", "Maison", [4, 14, 31, 31, 27, 27, 31, 0]], ["Auge", "Œil", [0, 14, 17, 21, 17, 14, 0, 0]]
];
function iconName(i){ return L(ICONS[i][0], ICONS[i][1]); }
function iconBitmap(o){ var s = o.s, B = newB(5 * s, 8 * s), rows = ICONS[o.n][2]; for (var y = 0; y < 8; y++) for (var x = 0; x < 5; x++) if ((rows[y] >> (4 - x)) & 1) for (var a = 0; a < s; a++) for (var b2 = 0; b2 < s; b2++) bset(B, x * s + a, y * s + b2, 1); return B; }
function LCOL(look){ return look === "green" ? { bg: "#aac43a", on: "#16210a", off: "rgba(70,95,10,.22)" } : { bg: "#1f4fd1", on: "#f2f8ff", off: "rgba(0,20,110,.38)" }; }
function icThumb(rows, px, on, off, bg){ var k = Math.max(2, Math.ceil(window.devicePixelRatio || 1) * 2), cell = px * k, gap = Math.max(1, Math.round(cell * 0.14)), c = document.createElement("canvas"); c.width = 5 * cell; c.height = 8 * cell; c.style.width = 5 * px + "px"; c.style.height = 8 * px + "px"; var x = c.getContext("2d"); x.fillStyle = bg || off; x.fillRect(0, 0, c.width, c.height); for (var y = 0; y < 8; y++) for (var q = 0; q < 5; q++) { var lit = (rows[y] >> (4 - q)) & 1; if (!lit && !bg) continue; x.fillStyle = lit ? on : off; x.fillRect(q * cell, y * cell, cell - gap, cell - gap); } return c; }

/* Objekte auf dem Display */
function oBox(o){
  if (o.k === "text") return [o.x, o.y, o.x + Math.max(1, o.t.length) * 6 * o.s - 1, o.y + 8 * o.s - 1];
  if (o.k === "icon") return [o.x, o.y, o.x + 5 * o.s - 1, o.y + 8 * o.s - 1];
  if (o.k === "circle") return [o.x, o.y, o.x + o.d - 1, o.y + o.d - 1];
  if (o.k === "line") return [Math.min(o.x, o.x2), Math.min(o.y, o.y2), Math.max(o.x, o.x2), Math.max(o.y, o.y2)];
  return [o.x, o.y, o.x + o.w - 1, o.y + o.h - 1];
}
function handlesOf(o){ var b = oBox(o); if (o.k === "line") return [{ id: "p1", x: o.x, y: o.y }, { id: "p2", x: o.x2, y: o.y2 }]; if (o.k === "text" || o.k === "icon") return [{ id: "br", x: b[2] + 1, y: b[3] + 1 }]; return [{ id: "tl", x: b[0], y: b[1] }, { id: "tr", x: b[2] + 1, y: b[1] }, { id: "bl", x: b[0], y: b[3] + 1 }, { id: "br", x: b[2] + 1, y: b[3] + 1 }]; }
function oResize(o, id, p){
  var b = oBox(o), x0 = b[0], y0 = b[1], x1 = b[2], y1 = b[3];
  if (o.k === "line") { if (id === "p1") { o.x = p[0]; o.y = p[1]; } else { o.x2 = p[0]; o.y2 = p[1]; } return; }
  if (o.k === "text") { o.s = Math.max(1, Math.min(8, Math.round((p[0] - o.x + 1) / (6 * Math.max(1, o.t.length))))); return; }
  if (o.k === "icon") { o.s = Math.max(1, Math.min(8, Math.round((p[0] - o.x + 1) / 5))); return; }
  var L1 = id.charAt(1) === "l", T1 = id.charAt(0) === "t";
  if (o.k === "circle") { var fx = L1 ? x1 : x0, fy = T1 ? y1 : y0, dd = Math.max(3, Math.max(Math.abs(p[0] - fx), Math.abs(p[1] - fy)) + 1); o.d = dd; o.x = L1 ? fx - dd + 1 : fx; o.y = T1 ? fy - dd + 1 : fy; return; }
  if (L1) x0 = Math.min(p[0], x1 - 1); else x1 = Math.max(p[0] - 1, x0 + 1);
  if (T1) y0 = Math.min(p[1], y1 - 1); else y1 = Math.max(p[1] - 1, y0 + 1);
  o.x = x0; o.y = y0; o.w = x1 - x0 + 1; o.h = y1 - y0 + 1;
}
function oMove(o, dx, dy){ o.x += dx; o.y += dy; if (o.k === "line") { o.x2 += dx; o.y2 += dy; } }
function oRaster(B, o, v){
  if (o.k === "text") btext(B, o.x, o.y, o.t, o.s, v);
  else if (o.k === "icon") { var ib = iconBitmap(o); for (var y = 0; y < ib.h; y++) for (var x = 0; x < ib.w; x++) if (ib.d[y * ib.w + x]) bset(B, o.x + x, o.y + y, v); }
  else if (o.k === "rect") { if (o.fill) for (var y2 = 0; y2 < o.h; y2++) bline(B, o.x, o.y + y2, o.x + o.w - 1, o.y + y2, v); else { bline(B, o.x, o.y, o.x + o.w - 1, o.y, v); bline(B, o.x + o.w - 1, o.y, o.x + o.w - 1, o.y + o.h - 1, v); bline(B, o.x + o.w - 1, o.y + o.h - 1, o.x, o.y + o.h - 1, v); bline(B, o.x, o.y + o.h - 1, o.x, o.y, v); } }
  else if (o.k === "circle") { var r = Math.floor(o.d / 2); (o.fill ? bdisc : bcircle)(B, o.x + r, o.y + r, r, v); }
  else if (o.k === "tri") btri(B, triPts(o), v, o.fill);
  else if (o.k === "line") bline(B, o.x, o.y, o.x2, o.y2, v);
}
function oName(o){ return o.k === "text" ? "„" + (o.t.length > 10 ? o.t.slice(0, 10) + "…" : o.t) + "“" : o.k === "icon" ? iconName(o.n) : { rect: L("Rechteck", "Rectangle"), circle: L("Kreis", "Cercle"), tri: L("Dreieck", "Triangle"), line: L("Linie", "Ligne") }[o.k]; }
function composite(d, S){ var C = bcopy(S.B), color = d.grp === "color"; if (color) { var bgv = hexc(S.bgc || "#000000"); for (var i = 0; i < C.d.length; i++) if (!C.d[i]) C.d[i] = bgv; } S.objs.forEach(function(o){ oRaster(C, o, color ? hexc(o.c) : 1); }); return C; }
function baseUsed(S){ for (var i = 0; i < S.B.d.length; i++) if (S.B.d[i]) return true; return false; }

var DISPS = [
  { id: "lcd1602", grp: "lcd", n: "LCD 16×2", cols: 16, rows: 2 },
  { id: "lcd2004", grp: "lcd", n: "LCD 20×4", cols: 20, rows: 4 },
  { id: "oled64", grp: "mono", n: "OLED 0,96″ 128×64", w: 128, h: 64, ctrl: "SSD1306", look: "oled" },
  { id: "oled32", grp: "mono", n: "OLED 0,91″ 128×32", w: 128, h: 32, ctrl: "SSD1306", look: "oled" },
  { id: "sh1106", grp: "mono", n: "OLED 1,3″ 128×64", w: 128, h: 64, ctrl: "SH1106", look: "oled" },
  { id: "nokia", grp: "mono", n: "Nokia 5110 84×48", w: 84, h: 48, ctrl: "PCD8544", look: "nokia" },
  { id: "oled48", grp: "mono", n: "OLED 0,66″ 64×48 (D1-mini-Shield)", w: 64, h: 48, ctrl: "SSD1306", look: "oled" },
  { id: "st7735", grp: "color", n: "TFT 1,8″ 128×160", w: 128, h: 160, ctrl: "ST7735" },
  { id: "st7789", grp: "color", n: "TFT 1,3″ 240×240", w: 240, h: 240, ctrl: "ST7789" },
  { id: "ili9341", grp: "color", n: "TFT 2,8″ 240×320", w: 240, h: 320, ctrl: "ILI9341" },
  { id: "st7789b", grp: "color", n: "TFT 1,14″ 135×240 (T-Display)", w: 135, h: 240, ctrl: "ST7789" },
  { id: "ssd1351", grp: "color", n: "OLED-Farbe 1,5″ 128×128", w: 128, h: 128, ctrl: "SSD1351" },
  { id: "gc9a01", grp: "color", n: "Rund-TFT 1,28″ 240×240", w: 240, h: 240, ctrl: "GC9A01", round: true },
  { id: "amoled466", grp: "color", n: "Rund-AMOLED 1,75″ 466×466", w: 466, h: 466, ctrl: "CO5300", round: true },
  { id: "max8", grp: "mono", n: "LED-Matrix 8×8", w: 8, h: 8, ctrl: "MAX7219", look: "led", mods: 1 },
  { id: "max32", grp: "mono", n: "LED-Matrix 32×8 (4 Module)", w: 32, h: 8, ctrl: "MAX7219", look: "led", mods: 4 },
  { id: "tm1637", grp: "seg", n: "7-Segment 4-stellig", ctrl: "TM1637" }
];
var GRPN = { lcd: L("Zeichen-LCD", "LCD à caractères"), mono: L("Pixel · Schwarz-Weiß", "Pixels · monochrome"), color: L("Pixel · Farbe (TFT)", "Pixels · couleur (TFT)"), seg: L("Segmentanzeige", "Afficheur 7 segments") };
var BOARDS = [["uno", "Arduino Uno"], ["nano", "Arduino Nano"], ["mega", "Arduino Mega"], ["esp32", "ESP32"], ["esp8266", "ESP8266 (D1 mini)"], ["pico", "Raspberry Pi Pico"], ["pi", "Raspberry Pi (Python)"]];
var BNAME = {}; BOARDS.forEach(function(x){ BNAME[x[0]] = x[1]; });
var FLASH = { uno: 30720, nano: 30720, mega: 253952, esp32: 1310720, esp8266: 1044464, pico: 1572864, pi: Infinity };
function fam(b){ return b === "uno" || b === "nano" ? "avr" : b; }
function BP(b){
  var f = fam(b);
  var T = {
    avr: { i2c: "SDA = A4, SCL = A5", begin: "", cs: 10, dc: 9, rst: 8, spi: "SCK = 13, MOSI = 11", nokia: "7, 6, 5, 4, 3", max: "12, 11, 10", tm: [2, 3], v5: true },
    mega: { i2c: "SDA = 20, SCL = 21", begin: "", cs: 10, dc: 9, rst: 8, spi: "SCK = 52, MOSI = 51", nokia: "7, 6, 5, 4, 3", max: "12, 11, 10", tm: [2, 3], v5: true },
    esp32: { i2c: "SDA = GPIO 21, SCL = GPIO 22", begin: "  Wire.begin(21, 22);   // SDA, SCL\n", cs: 5, dc: 2, rst: 4, spi: "SCK = GPIO 18, MOSI = GPIO 23", nokia: "18, 23, 19, 5, 4", max: "23, 18, 5", tm: [18, 19] },
    esp8266: { i2c: "SDA = D2 (GPIO 4), SCL = D1 (GPIO 5)", begin: "  Wire.begin(4, 5);   // SDA, SCL\n", cs: 15, dc: 2, rst: 0, spi: "SCK = D5 (GPIO 14), MOSI = D7 (GPIO 13)", nokia: "14, 13, 12, 15, 16", max: "13, 14, 15", tm: [14, 12] },
    pico: { i2c: "SDA = GP4, SCL = GP5", begin: "  Wire.setSDA(4);\n  Wire.setSCL(5);\n  Wire.begin();\n", cs: 17, dc: 20, rst: 21, spi: "SCK = GP18, MOSI = GP19", nokia: "18, 19, 20, 17, 21", max: "19, 18, 17", tm: [2, 3] },
    pi: { i2c: "SDA = GPIO 2 (Pin 3), SCL = GPIO 3 (Pin 5) – I²C mit sudo raspi-config aktivieren", begin: "", cs: 8, dc: 25, rst: 27, spi: "SCLK = GPIO 11, MOSI = GPIO 10, CE0 = GPIO 8 – SPI aktivieren", nokia: "SPI", max: "SPI", tm: [23, 24] }
  }[f];
  T.fam = f; return T;
}
var DD = { sel: "lcd1602", board: "uno", S: {}, loaded: false, draw: null };
function touchMode(){ if (DD.draw === null) DD.draw = !(window.matchMedia && matchMedia("(pointer:coarse)").matches); return DD.draw; }
function cloneS(S){ var o = {}; Object.keys(S).forEach(function(k){ var v = S[k]; if (k === "img") o[k] = v; else if (v && v.d instanceof Uint32Array) o[k] = { w: v.w, h: v.h, d: v.d.slice() }; else if (v && typeof v === "object") o[k] = JSON.parse(JSON.stringify(v)); else o[k] = v; }); return o; }
DD.undo = {};
function pushUndo(){ var id = DD.sel, S = DD.S[id]; if (!S) return; var a = DD.undo[id] = DD.undo[id] || []; a.push(cloneS(S)); if (a.length > 30) a.shift(); if (DD.undoBtn) DD.undoBtn.hidden = false; }
function dget(id){ for (var i = 0; i < DISPS.length; i++) if (DISPS[i].id === id) return DISPS[i]; return DISPS[0]; }
function cellsFromLines(lines, d){ var cells = [];
  for (var r = 0; r < d.rows; r++) { var line = lines[r] || "", row = [], i = 0; while (i < line.length && row.length < d.cols) { var m = line.slice(i).match(/^\{([0-7])\}/); if (m) { row.push(+m[1]); i += 3; } else { row.push(line.charAt(i)); i++; } } while (row.length < d.cols) row.push(" "); cells.push(row); }
  return cells; }
function cellMap(cells, cc){ return cells.map(function(row){ return row.map(function(c){ return typeof c === "number" ? { s: c, g: cc[c].slice() } : c; }); }); }
function lcdBank(S){ var keys = [], bank = [], idx = []; S.cells.forEach(function(row){ row.forEach(function(c){ if (c && typeof c === "object") { var k = c.g.join(","); if (keys.indexOf(k) < 0) { keys.push(k); bank.push(c.g); } } }); }); return { bank: bank, keys: keys }; }
function syncLines(S, d){ S.lines = S.cells.map(function(row){ return row.map(function(c){ return typeof c === "object" ? "§" : c; }).join("").replace(/ +$/, ""); }); }
function dinit(d){
  if (DD.S[d.id]) return DD.S[d.id];
  var S, i;
  if (d.grp === "lcd") { var cc = []; for (i = 0; i < 10; i++) cc.push([0, 0, 0, 0, 0, 0, 0, 0]); cc[0] = ICONS[0][2].slice(); cc[1] = ICONS[1][2].slice();
    S = { look: "blue", cc: cc, slot: 0, sel: { r: 0, c: 0 } }; S.cells = cellsFromLines(d.rows === 2 ? ["Hallo Oratio!", "{0} Oratio Lab {1}"] : ["Hallo Oratio!", "{0} Oratio Lab {1}", "Zeile 3", "Zeile 4"], d); S.cells = cellMap(S.cells, S.cc); syncLines(S, d); }
  else if (d.grp === "seg") S = { t: "12:34" };
  else { var objs = [];
    if (d.w >= 60) objs.push({ k: "text", t: "Hallo!", x: 2, y: 2, s: d.w >= 100 ? 2 : 1, c: "#ffffff" });
    else if (d.w === 32) objs.push({ k: "text", t: "Hi!", x: 1, y: 0, s: 1, c: "#ffffff" });
    else objs.push({ k: "icon", n: 0, x: 1, y: 0, s: 1, c: "#ffffff" });
    S = { B: newB(d.w, d.h), objs: objs, sel: -1, tool: "select", col: "#ff3b3b", inv: false, thr: 128, dith: true, stretch: false, oledc: "white", img: null }; }
  DD.S[d.id] = S; return S;
}
function dsave(){
  var o = { sel: DD.sel, board: DD.board, S: {} };
  DISPS.forEach(function(d){ var S = DD.S[d.id]; if (!S) return;
    if (d.grp === "mono") o.S[d.id] = { objs: S.objs, oledc: S.oledc, px: Array.prototype.join.call(S.B.d, "") };
    else if (d.grp === "color") o.S[d.id] = { objs: S.objs, col: S.col, bgc: S.bgc };
    else if (d.grp === "lcd") o.S[d.id] = { look: S.look, cc: S.cc, cells: S.cells };
    else o.S[d.id] = S; });
  st("disp", o);
}
function dload(){
  if (DD.loaded) return; DD.loaded = true; var o = sv("disp"); if (!o) return;
  DD.sel = o.sel || DD.sel; DD.board = BNAME[o.board] ? o.board : DD.board;
  DISPS.forEach(function(d){ var p = o.S && o.S[d.id]; if (!p) return; var S = dinit(d);
    if (d.grp === "mono") { if (p.objs) S.objs = p.objs; S.oledc = p.oledc || "white"; if (p.px && p.px.length === d.w * d.h) for (var i = 0; i < p.px.length; i++) S.B.d[i] = p.px.charAt(i) === "1" ? 1 : 0; }
    else if (d.grp === "color") { if (p.objs) S.objs = p.objs; S.col = p.col || S.col; S.bgc = p.bgc || "#000000"; }
    else if (d.grp === "lcd") { S.look = p.look || "blue"; if (p.cc) { S.cc = p.cc; while (S.cc.length < 10) S.cc.push([0, 0, 0, 0, 0, 0, 0, 0]); } if (p.cells) { S.cells = p.cells; syncLines(S, d); } else if (p.lines) { S.cells = cellMap(cellsFromLines(p.lines, d), S.cc); syncLines(S, d); } }
    else if (d.grp === "seg") S.t = p.t || S.t; });
}
function hexc(h){ return parseInt(h.slice(1), 16); }
function rgb565(n){ return ((((n >> 16) & 255) >> 3) << 11) | ((((n >> 8) & 255) >> 2) << 5) | ((n & 255) >> 3); }
function hx(n, w){ return "0x" + ("0000000" + n.toString(16)).slice(-w).toUpperCase(); }
function cstr(s){ return s.replace(/\\/g, "\\\\").replace(/"/g, '\\"'); }
function carr(vals, per, w){ var out = []; for (var i = 0; i < vals.length; i += per) out.push("  " + vals.slice(i, i + per).map(function(v){ return "0x" + ("0000000" + v.toString(16)).slice(-w).toUpperCase(); }).join(", ")); return out.join(",\n"); }
function packMono(B, lsb){ var bw = Math.ceil(B.w / 8), out = []; for (var y = 0; y < B.h; y++) for (var bx = 0; bx < bw; bx++) { var by = 0; for (var k = 0; k < 8; k++) { var x = bx * 8 + k, bit = x < B.w && B.d[y * B.w + x] ? 1 : 0; by |= lsb ? bit << k : bit << (7 - k); } out.push(by); } return { bytes: out, bw: bw }; }
function inp(css){ var i = el("input"); i.style.cssText = "padding:9px;border:1px solid var(--line);border-radius:10px;background:var(--input);color:var(--fg);" + (css || ""); return i; }

/* Scroll-Schalter: auf dem Handy wird erst nach Tipp auf „Zeichnen“ gemalt, sonst scrollt die Seite */
function guard(cv, host){
  if (window.matchMedia && matchMedia("(pointer:coarse)").matches) host.appendChild(el("p", "lmut", "☝️ " + L("Tippe aufs Feld = Zeichnen an (Rahmen leuchtet). Tippe daneben = wieder scrollen. Auf dem Feld selbst wischt du nur im Zeichnen-Modus.", "Touche le champ = dessin actif (cadre allumé). Touche à côté = défilement. Sur le champ tu ne glisses que en mode dessin.")));
  return function(){ return true; };
}
var ARMED = [];
document.addEventListener("pointerdown", function(e){ if (e.pointerType === "mouse") return; var t = e.target; ARMED.slice().forEach(function(a){ if (a.cv.contains(t)) return; if (t.closest && t.closest("button,input,select,textarea,label,summary")) return; a.disarm(); }); }, true);
function press(cv, h, opt){
  var s = null, armed = false; opt = opt || {};
  cv.style.touchAction = "pan-y"; cv.style.webkitTouchCallout = "none"; cv.style.webkitUserSelect = "none"; cv.style.userSelect = "none";
  var reg = { cv: cv, disarm: function(){ armed = false; cv.style.touchAction = "pan-y"; cv.style.outline = "none"; var i = ARMED.indexOf(reg); if (i >= 0) ARMED.splice(i, 1); } };
  function arm(){ if (armed) return; armed = true; cv.style.touchAction = "none"; cv.style.outline = "3px solid #12c2e9"; try { navigator.vibrate && navigator.vibrate(15); } catch (x) {} if (ARMED.indexOf(reg) < 0) ARMED.push(reg); }
  cv.addEventListener("touchmove", function(e){ if (armed && e.cancelable) e.preventDefault(); }, { passive: false });
  cv.addEventListener("contextmenu", function(e){ if (armed) e.preventDefault(); });
  cv.addEventListener("pointerdown", function(e){
    if (e.pointerType === "mouse") { s = { go: true }; try { cv.setPointerCapture(e.pointerId); } catch (x) {} h.start(e); return; }
    if (armed) { s = { go: true }; try { cv.setPointerCapture(e.pointerId); } catch (x) {} h.start(e); return; }
    s = { go: false, x: e.clientX, y: e.clientY, t: Date.now() };
  });
  cv.addEventListener("pointermove", function(e){ if (!s) return; if (s.go) { h.move(e); return; } if (Math.abs(e.clientX - s.x) + Math.abs(e.clientY - s.y) > 10) s = null; });
  cv.addEventListener("pointerup", function(e){ if (!s) return; var a = s; s = null; if (a.go) { h.end(e); return; } if (Date.now() - a.t < 500) { if (opt.direct) { h.start(e); h.end(e); return; } arm(); if (h.armTap) h.armTap(e); } });
  cv.addEventListener("pointercancel", function(e){ if (!s) return; var a = s; s = null; if (a.go) h.end(e); });
}
function lcdCells(d, S){
  return S.cells.map(function(row){ return row.map(function(c){ return typeof c === "object" ? { g: c.g } : { ch: c, g: glyphRows(c) }; }); });
}
var LP = 5, LCW = 5 * (LP + 1) + 5, LCH = 8 * (LP + 1) + 6, LPAD = 22;
function paintLCD(cv, d, S){
  cv.width = d.cols * LCW + LPAD * 2; cv.height = d.rows * LCH + LPAD * 2;
  var c = cv.getContext("2d"), green = S.look === "green";
  c.fillStyle = "#1b1f27"; c.fillRect(0, 0, cv.width, cv.height);
  c.fillStyle = green ? "#aac43a" : "#1f4fd1"; c.fillRect(8, 8, cv.width - 16, cv.height - 16);
  var cells = lcdCells(d, S);
  for (var r = 0; r < d.rows; r++) for (var q = 0; q < d.cols; q++) {
    var ce = cells[r][q], ox = LPAD + q * LCW, oy = LPAD + r * LCH;
    for (var y = 0; y < 8; y++) for (var x = 0; x < 5; x++) { var on = (ce.g[y] >> (4 - x)) & 1; c.fillStyle = on ? (green ? "#16210a" : "#f2f8ff") : (green ? "rgba(70,95,10,.22)" : "rgba(0,20,110,.35)"); c.fillRect(ox + x * (LP + 1), oy + y * (LP + 1), LP, LP); }
  }
  if (S.sel && S.active) { c.strokeStyle = "#ffd400"; c.lineWidth = 3; c.strokeRect(LPAD + S.sel.c * LCW - 2, LPAD + S.sel.r * LCH - 2, LCW - 1, LCH - 3); }
}
function viewLCD(area, d, S, upd){
  var card = el("div", "lcard"); card.style.position = "relative"; area.appendChild(card);
  var cv = el("canvas", "mcv"); cv.style.background = "none"; cv.style.border = "0"; cv.style.imageRendering = "auto"; cv.style.maxWidth = d.cols === 16 ? "760px" : "880px"; cv.style.touchAction = "pan-y"; cv.style.cursor = "text"; card.appendChild(cv);
  var hid = el("input"); hid.type = "text"; hid.setAttribute("autocapitalize", "off"); hid.setAttribute("autocomplete", "off"); hid.setAttribute("autocorrect", "off"); hid.spellcheck = false; hid.style.cssText = "position:absolute;left:12px;top:12px;width:2px;height:2px;opacity:0;border:0;padding:0;font-size:16px"; card.appendChild(hid);
  card.appendChild(el("p", "lmut", "👆 " + L("Tippe kurz auf eine Stelle im Display (gelber Rahmen) und schreib los. Wischen scrollt nur die Seite. Mit den Symbolen darunter setzt du Zeichen ein. Umlaute hat der Standard-Zeichensatz nicht („?“).", "Touche brièvement un endroit de l’écran (cadre jaune) et écris. Glisser fait seulement défiler. Les symboles dessous insèrent des caractères. Pas d’accents dans le jeu standard (« ? »).")));
  function advance(){ var s = S.sel; s.c++; if (s.c >= d.cols) { s.c = 0; if (s.r < d.rows - 1) s.r++; else s.c = d.cols - 1; } }
  function put(v){ S.active = true; var stay = typeof v === "number"; S.cells[S.sel.r][S.sel.c] = stay ? { s: v, g: S.cc[v].slice() } : v; syncLines(S, d); if (!stay) advance(); upd(); }
  function syncMark(){ if (!S.active) return; var c = S.cells[S.sel.r][S.sel.c]; if (c && typeof c === "object" && c.s === S.slot) { c.g = S.cc[S.slot].slice(); syncLines(S, d); } }
  var tap0 = null;
  cv.onpointerdown = function(e){ tap0 = { x: e.clientX, y: e.clientY, t: Date.now() }; };
  cv.onpointercancel = function(){ tap0 = null; };
  cv.onpointerup = function(e){ if (!tap0) return; var m = Math.abs(e.clientX - tap0.x) + Math.abs(e.clientY - tap0.y), dt = Date.now() - tap0.t; tap0 = null; if (m > 10 || dt > 600) return;
    var r = cv.getBoundingClientRect(), sc = cv.width / r.width, x = ((e.clientX - r.left) * sc - LPAD) / LCW, y = ((e.clientY - r.top) * sc - LPAD) / LCH; var cc = Math.max(0, Math.min(d.cols - 1, Math.floor(x))), rr = Math.max(0, Math.min(d.rows - 1, Math.floor(y))); S.sel = { r: rr, c: cc }; S.active = true; S.pick = null; hid.focus(); upd(); };
  cv.onclick = function(){ if (S.active) hid.focus(); };
  hid.oninput = function(){ var v = hid.value; hid.value = ""; for (var i = 0; i < v.length; i++) { var ch = v.charAt(i), code = ch.charCodeAt(0); put(code < 32 || code > 126 ? "?" : ch); } };
  hid.onkeydown = function(e){ var s = S.sel, k = e.key;
    if (k === "Backspace") { if (S.cells[s.r][s.c] === " " || S.cells[s.r][s.c] === undefined) { if (s.c > 0) s.c--; else if (s.r > 0) { s.r--; s.c = d.cols - 1; } } S.cells[s.r][s.c] = " "; syncLines(S, d); upd(); e.preventDefault(); }
    else if (k === "Delete") { S.cells[s.r][s.c] = " "; syncLines(S, d); upd(); e.preventDefault(); }
    else if (k === "ArrowLeft") { s.c = Math.max(0, s.c - 1); upd(); e.preventDefault(); }
    else if (k === "ArrowRight") { s.c = Math.min(d.cols - 1, s.c + 1); upd(); e.preventDefault(); }
    else if (k === "ArrowUp") { s.r = Math.max(0, s.r - 1); upd(); e.preventDefault(); }
    else if (k === "ArrowDown") { s.r = Math.min(d.rows - 1, s.r + 1); upd(); e.preventDefault(); }
    else if (k === "Enter") { s.c = 0; s.r = Math.min(d.rows - 1, s.r + 1); upd(); e.preventDefault(); } };
  var look = el("div", "lrow"); look.style.margin = "10px 0";
  [["blue", L("Blau / weiß", "Bleu / blanc")], ["green", L("Grün / schwarz", "Vert / noir")]].forEach(function(o){ var x = el("button", "lbtn" + (S.look === o[0] ? " on" : ""), o[1]); x.onclick = function(){ S.look = o[0]; look.querySelectorAll("button").forEach(function(y){ y.classList.remove("on"); }); x.classList.add("on"); upd(); }; look.appendChild(x); });
  var kb = el("button", "lbtn pri", "⌨ " + L("Text tippen", "Écrire du texte")); kb.onclick = function(){ S.active = true; upd(); hid.focus(); }; look.insertBefore(kb, look.firstChild);
  var clr = el("button", "lbtn", "⌫ " + L("Zelle leeren", "Vider la cellule")); clr.onclick = function(){ pushUndo(); S.cells[S.sel.r][S.sel.c] = " "; syncLines(S, d); upd(); }; look.appendChild(clr);
  var cla = el("button", "lbtn bad", L("Alles leeren", "Tout effacer")); cla.onclick = function(){ pushUndo(); S.cells = cellsFromLines([], d); syncLines(S, d); S.sel = { r: 0, c: 0 }; upd(); }; look.appendChild(cla);
  card.appendChild(look);
  var h1 = el("h2", "", L("Eigene Zeichen", "Mes caractères")); h1.style.fontSize = "17px"; card.appendChild(h1);
  card.appendChild(el("p", "lmut", L("Tipp auf Zeichen 1–10 oder eine Vorlage lädt sie ins große Feld – deine gespeicherten Zeichen bleiben unverändert. Gespeichert wird nur, wenn du unten bei „Speichern in“ eine Nummer wählst. Ist ein Display-Feld markiert (gelb), landet alles dort.", "Un appui sur 1–10 ou un modèle le charge dans la grande zone – tes caractères enregistrés ne changent pas. Seul « Enregistrer dans » les modifie. Si une cellule est marquée (jaune), tout y arrive.")));
  var ins = el("div"); ins.style.cssText = "display:grid;grid-template-columns:repeat(10,1fr);gap:4px"; card.appendChild(ins);
  var thumbs = [];
  for (var k = 0; k < 10; k++) (function(k){ var b = el("button", "lbtn"); b.style.cssText = "padding:5px 0;min-height:0;min-width:0;display:flex;flex-direction:column;align-items:center;gap:1px"; b.onclick = function(){ S.slot = k; S.pick = { t: "slot", i: k }; if (S.active) put(k); else { S.work = S.cc[k].slice(); drawEd(); drawThumbs(); } }; b.appendChild(el("span")); b.appendChild(el("span", "lmut", "" + (k + 1))); ins.appendChild(b); thumbs.push(b); })(k);
  function drawThumbs(){ var Lc = LCOL(S.look); thumbs.forEach(function(b, k){ var c = icThumb(S.cc[k], 4, Lc.on, Lc.off, Lc.bg); c.style.borderRadius = "3px"; b.replaceChild(c, b.firstChild); b.classList.toggle("on", !!S.pick && S.pick.t === "slot" && S.pick.i === k); }); if (typeof tp !== "undefined") Array.prototype.forEach.call(tp.children, function(b, i){ b.classList.toggle("on", !!S.pick && S.pick.t === "tpl" && S.pick.i === i); }); }
  function curCell(){ return S.cells[S.sel.r][S.sel.c]; }
  function edRows(){ if (S.active) { var c = curCell(); return c && typeof c === "object" ? c.g : (c && c !== " " ? glyphRows(c) : [0, 0, 0, 0, 0, 0, 0, 0]); } return S.work; }
  function edSet(rows){ if (S.active) { S.cells[S.sel.r][S.sel.c] = { s: -1, g: rows.slice() }; syncLines(S, d); } else S.work = rows.slice(); }
  var dt = el("div"); dt.style.marginTop = "14px"; card.appendChild(dt);
  var sm = el("div"); sm.style.cssText = "font-weight:700;padding:2px 0"; dt.appendChild(sm);
  function sumTxt(){ sm.textContent = S.active ? "✏️ " + L("Markierte Stelle im Display bearbeiten", "Modifier la cellule marquée") : "✏️ " + L("Arbeitsfeld (noch nicht gespeichert)", "Zone de travail (pas enregistrée)"); }
  var eb = el("div", "lrow"); eb.style.cssText = "align-items:flex-start;gap:14px;margin-top:6px;flex-wrap:nowrap"; dt.appendChild(eb);
  var ed = el("canvas"); ed.width = 5 * 88; ed.height = 8 * 88; ed.style.cssText = "width:130px;flex:0 0 130px;display:block;border-radius:8px;border:3px solid #1b1f27;box-sizing:border-box;touch-action:pan-y;cursor:pointer";
  var side = el("div"); side.style.cssText = "display:flex;flex-direction:column;gap:8px;flex:1;min-width:0"; eb.appendChild(ed); eb.appendChild(side);
  if (!S.work) S.work = S.cc[0].slice();
  var cl = el("button", "lbtn", L("Leeren", "Vider")); cl.onclick = function(){ pushUndo(); if (S.active) { S.cells[S.sel.r][S.sel.c] = " "; syncLines(S, d); } else S.work = [0, 0, 0, 0, 0, 0, 0, 0]; drawEd(); drawThumbs(); upd(); };
  side.appendChild(cl);
  var svl = el("div", "lmut", ""); svl.style.fontWeight = "600"; side.appendChild(svl);
  var svr = el("div", "lrow"); svr.style.gap = "5px"; side.appendChild(svr);
  for (var q = 0; q < 10; q++) (function(q){ var b = el("button", "lbtn", "" + (q + 1)); b.style.cssText = "min-width:34px;min-height:34px;padding:4px 0"; b.onclick = function(){ pushUndo(); S.cc[q] = edRows().slice(); S.slot = q; S.pick = { t: "slot", i: q }; drawThumbs(); upd(); }; svr.appendChild(b); })(q);
  side.appendChild(el("p", "lmut", L("Tippe auf einen Punkt = an/aus. Wischen scrollt die Seite.", "Touche un point = on/off. Glisser fait défiler.")));
  function drawEd(){ sumTxt(); svl.textContent = "💾 " + L("Als eigenes Zeichen speichern in:", "Enregistrer comme caractère dans :"); var rows = edRows(), c = ed.getContext("2d"), Lc = LCOL(S.look), n = 88, g = 6; c.fillStyle = Lc.bg; c.fillRect(0, 0, ed.width, ed.height); for (var y = 0; y < 8; y++) for (var x = 0; x < 5; x++) { c.fillStyle = (rows[y] >> (4 - x)) & 1 ? Lc.on : Lc.off; c.fillRect(x * n, y * n, n - g, n - g); } }
  var paintTo = null;
  function edXY(e){ var r = ed.getBoundingClientRect(); return [Math.floor((e.clientX - r.left) / r.width * 5), Math.floor((e.clientY - r.top) / r.height * 8)]; }
  press(ed, {
    start: function(e){ var q = edXY(e), x = q[0], y = q[1]; if (x < 0 || x > 4 || y < 0 || y > 7) return; pushUndo(); var rows = edRows().slice(), cur = (rows[y] >> (4 - x)) & 1; paintTo = cur ? 0 : 1; rows[y] ^= 1 << (4 - x); edSet(rows); drawEd(); drawThumbs(); upd(); },
    move: function(e){ if (paintTo === null) return; var q = edXY(e), x = q[0], y = q[1]; if (x < 0 || x > 4 || y < 0 || y > 7) return; var rows = edRows().slice(), bit = 1 << (4 - x); if (paintTo) rows[y] |= bit; else rows[y] &= ~bit; edSet(rows); drawEd(); drawThumbs(); upd(true); },
    end: function(){ paintTo = null; }
  }, { direct: true });
  var h3 = el("div", "", L("Vorlagen – Tipp lädt sie in die Bearbeitung", "Modèles – touche pour charger dans l’édition")); h3.style.cssText = "font-weight:700;margin:16px 0 8px"; card.appendChild(h3);
  var tp = el("div"); tp.style.cssText = "display:grid;grid-template-columns:repeat(auto-fill,minmax(54px,1fr));gap:8px"; card.appendChild(tp);
  var tplLook = null;
  function drawTpl(){ if (tplLook === S.look) return; tplLook = S.look; var Lc = LCOL(S.look); tp.innerHTML = "";
    ICONS.forEach(function(ic, i){ var b = el("button", "lbtn"); b.style.cssText = "padding:6px 0;min-height:0;line-height:0;display:flex;justify-content:center"; b.title = iconName(i); var c = icThumb(ic[2], 5, Lc.on, Lc.off, Lc.bg); c.style.borderRadius = "4px"; c.style.border = "2px solid #1b1f27"; c.style.boxSizing = "content-box"; b.appendChild(c); b.onclick = function(){ pushUndo(); S.pick = { t: "tpl", i: i }; edSet(ic[2]); drawEd(); drawThumbs(); upd(); }; tp.appendChild(b); }); drawThumbs(); }
  drawEd(); drawThumbs(); drawTpl();
  var o0 = null;
  var outDown = function(e){ var t = e.target; o0 = (S.active && t && t.closest && !cv.contains(t) && !t.closest("button,input,select,textarea,label,canvas,summary,a")) ? { x: e.clientX, y: e.clientY, t: Date.now() } : null; };
  var outUp = function(e){ if (!o0 || !S.active) { o0 = null; return; } var m = Math.abs(e.clientX - o0.x) + Math.abs(e.clientY - o0.y), dt2 = Date.now() - o0.t; o0 = null; if (m < 10 && dt2 < 600) { S.active = false; hid.blur(); upd(); } };
  var outCancel = function(){ o0 = null; };
  document.addEventListener("pointerdown", outDown, true); document.addEventListener("pointerup", outUp, true); document.addEventListener("pointercancel", outCancel, true);
  return { paint: function(){ paintLCD(cv, d, S); drawEd(); drawThumbs(); drawTpl(); }, stop: function(){ document.removeEventListener("pointerdown", outDown, true); document.removeEventListener("pointerup", outUp, true); document.removeEventListener("pointercancel", outCancel, true); } };
}

/* ----- Pixel-Displays (schwarz-weiß + Farbe) ----- */
function gfxScale(d){ return Math.max(1, Math.min(60, Math.floor(900 / d.w), Math.floor(700 / d.h))); }
var OLEDC = { white: "#eaf2ff", blue: "#7cc8ff", yellow: "#ffd23a" };
function paintGfx(cv, d, S, B){
  var s = gfxScale(d), c = cv.getContext("2d"); cv.width = d.w * s; cv.height = d.h * s;
  var look = d.look, x, y, v;
  if (d.round) { c.save(); c.beginPath(); c.arc(cv.width / 2, cv.height / 2, cv.width / 2, 0, 7); c.clip(); }
  if (d.grp === "color") {
    var oc = document.createElement("canvas"); oc.width = d.w; oc.height = d.h; var ox = oc.getContext("2d"), im = ox.createImageData(d.w, d.h);
    for (var i = 0; i < B.d.length; i++) { v = B.d[i]; im.data[i * 4] = (v >> 16) & 255; im.data[i * 4 + 1] = (v >> 8) & 255; im.data[i * 4 + 2] = v & 255; im.data[i * 4 + 3] = 255; }
    ox.putImageData(im, 0, 0); c.imageSmoothingEnabled = false; c.drawImage(oc, 0, 0, cv.width, cv.height);
  } else {
    var bg = look === "nokia" ? "#b7c8a0" : look === "led" ? "#190c0c" : "#000", off = look === "nokia" ? "#aebf96" : look === "led" ? "#3b1616" : "#07090d", on = look === "nokia" ? "#222c1b" : look === "led" ? "#ff3030" : OLEDC[S.oledc || "white"];
    c.fillStyle = bg; c.fillRect(0, 0, cv.width, cv.height);
    for (y = 0; y < d.h; y++) for (x = 0; x < d.w; x++) { var lit = B.d[y * d.w + x] ? 1 : 0;
      if (look === "led") { c.fillStyle = lit ? on : off; c.beginPath(); c.arc(x * s + s / 2, y * s + s / 2, s * 0.38, 0, 7); c.fill(); }
      else if (s >= 4) { c.fillStyle = lit ? on : off; c.fillRect(x * s, y * s, s - 1, s - 1); }
      else if (lit) { c.fillStyle = on; c.fillRect(x * s, y * s, s, s); } }
  }
  if (d.round) c.restore();
  var o = S.objs[S.sel];
  if (o) { var hs = Math.max(8, 16 * cv.width / Math.max(1, cv.clientWidth || cv.width)); handlesOf(o).forEach(function(h){ c.fillStyle = "#12c2e9"; c.strokeStyle = "#fff"; c.lineWidth = 2; c.fillRect(h.x * s - hs / 2, h.y * s - hs / 2, hs, hs); c.strokeRect(h.x * s - hs / 2, h.y * s - hs / 2, hs, hs); }); }
  if (o) { var bx = oBox(o); c.strokeStyle = "#12c2e9"; c.lineWidth = 2; c.setLineDash([6, 4]); c.strokeRect(bx[0] * s - 2, bx[1] * s - 2, (bx[2] - bx[0] + 1) * s + 4, (bx[3] - bx[1] + 1) * s + 4); c.setLineDash([]); }
}
function importImg(d, S){
  if (!S.img) return; var o = document.createElement("canvas"); o.width = d.w; o.height = d.h; var c = o.getContext("2d");
  c.fillStyle = "#000"; c.fillRect(0, 0, d.w, d.h); c.imageSmoothingQuality = "high";
  var iw = S.img.naturalWidth || S.img.width, ih = S.img.naturalHeight || S.img.height;
  if (S.stretch) c.drawImage(S.img, 0, 0, d.w, d.h); else { var sc = Math.min(d.w / iw, d.h / ih), w = iw * sc, h = ih * sc; c.drawImage(S.img, (d.w - w) / 2, (d.h - h) / 2, w, h); }
  var px = c.getImageData(0, 0, d.w, d.h).data, B = S.B, i;
  if (d.grp === "color") { for (i = 0; i < d.w * d.h; i++) B.d[i] = (px[i * 4] << 16) | (px[i * 4 + 1] << 8) | px[i * 4 + 2]; return; }
  var g = new Float32Array(d.w * d.h); for (i = 0; i < g.length; i++) { var v = 0.299 * px[i * 4] + 0.587 * px[i * 4 + 1] + 0.114 * px[i * 4 + 2]; g[i] = S.inv ? 255 - v : v; }
  if (S.dith) { for (var y = 0; y < d.h; y++) for (var x = 0; x < d.w; x++) { var k = y * d.w + x, old = g[k], nw = old < S.thr ? 0 : 255, er = old - nw; B.d[k] = nw ? 1 : 0;
      if (x + 1 < d.w) g[k + 1] += er * 7 / 16; if (y + 1 < d.h) { if (x > 0) g[k + d.w - 1] += er * 3 / 16; g[k + d.w] += er * 5 / 16; if (x + 1 < d.w) g[k + d.w + 1] += er * 1 / 16; } } }
  else for (i = 0; i < g.length; i++) B.d[i] = g[i] >= S.thr ? 1 : 0;
}
function viewGfx(area, d, S, upd){
  var color = d.grp === "color", card = el("div", "lcard"); area.appendChild(card);
  var ref = {}, cv, propEl = el("div");
  function sizeU(){ return Math.max(4, Math.round(Math.min(d.w, d.h) / 4)); }
  function addObj(o){ pushUndo(); S.objs.push(o); S.sel = S.objs.length - 1; S.tool = "select"; syncTools(); props(); upd(); }
  function baseO(){ return { c: color ? S.col : "#ffffff" }; }
  var u;
  // Werkzeuge
  var tb = el("div", "lrow"); tb.style.marginBottom = "8px"; card.appendChild(tb);
  var TOOLS = [["select", "👆", L("Auswählen / Bewegen", "Sélectionner / déplacer")], ["pen", "✏️", L("Stift (freihand)", "Crayon (main levée)")], ["erase", "🧽", L("Radierer (nur Freihand)", "Gomme (main levée)")], ["fill", "🪣", L("Füllen", "Remplir")]];
  function syncTools(){ tb.querySelectorAll(".tl").forEach(function(x){ x.classList.toggle("on", x.dataset.t === S.tool); }); }
  TOOLS.forEach(function(t){ var x = el("button", "lbtn tl", t[1] + " " + t[2]); x.dataset.t = t[0]; x.onclick = function(){ S.tool = t[0]; syncTools(); }; tb.appendChild(x); });
  var bw = el("span", "lmut", L("Strich:", "Trait :")); bw.style.cssText = "display:inline-flex;gap:4px;align-items:center"; tb.appendChild(bw);
  [1, 2, 3, 5].forEach(function(n){ var x = el("button", "lbtn br" + ((S.brush || 1) === n ? " on" : ""), "" + n); x.style.cssText = "min-width:36px;padding:8px 6px"; x.onclick = function(){ S.brush = n; tb.querySelectorAll(".br").forEach(function(y){ y.classList.remove("on"); }); x.classList.add("on"); }; bw.appendChild(x); });
  if (color) { var bgi = inp("width:46px;height:40px;padding:2px;background:none"); bgi.type = "color"; bgi.value = S.bgc || "#000000"; bgi.title = L("Hintergrundfarbe", "Couleur de fond"); bgi.oninput = function(){ S.bgc = bgi.value; upd(); }; var bgl = el("span", "lmut", L("Hintergrund", "Fond")); tb.appendChild(bgl); tb.appendChild(bgi); }
  if (color) { var ci = inp("width:46px;height:40px;padding:2px;background:none"); ci.type = "color"; ci.value = S.col; ci.title = L("Farbe", "Couleur"); ci.oninput = function(){ S.col = ci.value; var o = S.objs[S.sel]; if (o) { o.c = S.col; upd(); props(); } }; tb.appendChild(ci); }
  if (d.look === "oled") [["white", L("weiß", "blanc")], ["blue", L("blau", "bleu")], ["yellow", L("gelb", "jaune")]].forEach(function(o){ var x = el("button", "lbtn oc" + (S.oledc === o[0] ? " on" : ""), o[1]); x.onclick = function(){ S.oledc = o[0]; tb.querySelectorAll(".oc").forEach(function(y){ y.classList.remove("on"); }); x.classList.add("on"); upd(); }; tb.appendChild(x); });
  // Einfügen
  var hi = el("h2", "", L("Einfügen", "Insérer")); hi.style.cssText = "font-size:17px;margin:10px 0 6px"; card.appendChild(hi);
  var pr = el("div", "lrow"); pr.style.gap = "8px"; card.appendChild(pr);
  function pbtn(label, fn, title){ var b = el("button", "lbtn", label); b.title = title || ""; b.onclick = function(){ u = sizeU(); fn(); }; pr.appendChild(b); return b; }
  pbtn("🔤 " + L("Text", "Texte"), function(){ addObj(Object.assign(baseO(), { k: "text", t: "Text", x: 1, y: 1, s: d.w >= 100 ? 2 : 1 })); });
  pbtn("▭ " + L("Rechteck", "Rectangle"), function(){ addObj(Object.assign(baseO(), { k: "rect", x: Math.round(d.w / 2 - u), y: Math.round(d.h / 2 - u / 2), w: u * 2, h: u, fill: false })); });
  pbtn("◯ " + L("Kreis", "Cercle"), function(){ addObj(Object.assign(baseO(), { k: "circle", x: Math.round(d.w / 2 - u / 2), y: Math.round(d.h / 2 - u / 2), d: Math.max(3, u), fill: false })); });
  pbtn("△ " + L("Dreieck", "Triangle"), function(){ addObj(Object.assign(baseO(), { k: "tri", x: Math.round(d.w / 2 - u / 2), y: Math.round(d.h / 2 - u / 2), w: Math.max(3, u), h: Math.max(3, u), fill: false })); });
  pbtn("／ " + L("Linie", "Ligne"), function(){ addObj(Object.assign(baseO(), { k: "line", x: Math.round(d.w / 2 - u), y: Math.round(d.h / 2 - u / 2), x2: Math.round(d.w / 2 + u), y2: Math.round(d.h / 2 + u / 2) })); });
  var ip = el("div", "lrow"); ip.style.cssText = "gap:6px;margin-top:8px"; card.appendChild(ip);
  var isz = Math.max(1, Math.min(6, Math.floor(Math.min(d.w / 10, d.h / 16))));
  ICONS.forEach(function(ic, i){ var b = el("button", "lbtn"); b.style.cssText = "padding:5px;min-height:0;display:flex;flex-direction:column;align-items:center;gap:2px"; b.title = iconName(i); b.appendChild(icThumb(ic[2], 4, "#12c2e9", "rgba(120,140,170,.18)")); var t = el("span", "lmut", iconName(i)); t.style.fontSize = "10px"; b.appendChild(t); b.onclick = function(){ addObj(Object.assign(baseO(), { k: "icon", n: i, x: Math.max(0, Math.round(d.w / 2 - 2.5 * isz)), y: Math.max(0, Math.round(d.h / 2 - 4 * isz)), s: isz })); }; ip.appendChild(b); });
  // Fläche
  var ch = el("h2", "", L("Display", "Écran")); ch.style.cssText = "font-size:17px;margin:14px 0 4px"; card.appendChild(ch);
  var host = el("div"); card.appendChild(host);
  cv = el("canvas", "mcv"); cv.style.maxWidth = (d.w * gfxScale(d)) + "px"; cv.style.imageRendering = "pixelated"; if (d.round) { cv.style.background = "none"; cv.style.border = "0"; } host.appendChild(cv); ref.cv = cv;
  var okEvt = guard(cv, host, null);
  host.insertBefore(host.lastChild, cv);
  function pxAt(e){ var r = cv.getBoundingClientRect(); return [Math.floor((e.clientX - r.left) / r.width * d.w), Math.floor((e.clientY - r.top) / r.height * d.h)]; }
  function hit(p){ for (var i = S.objs.length - 1; i >= 0; i--) { var b = oBox(S.objs[i]), m = S.objs[i].k === "line" ? 2 : 0; if (p[0] >= b[0] - m && p[0] <= b[2] + m && p[1] >= b[1] - m && p[1] <= b[3] + m) return i; } return -1; }
  var drag = null;
  press(cv, {
    start: function(e){
      var p = pxAt(e);
      if (S.tool === "select" && S.objs[S.sel]) { var so = S.objs[S.sel], tol = Math.max(1, Math.ceil(18 / (cv.getBoundingClientRect().width / d.w))), hh = handlesOf(so).filter(function(h){ return Math.abs(p[0] - h.x) <= tol && Math.abs(p[1] - h.y) <= tol; })[0]; if (hh) { pushUndo(); drag = { obj: so, handle: hh.id }; return; } }
      if (S.tool === "select") { var i = hit(p); S.sel = i; if (i >= 0) { pushUndo(); drag = { obj: S.objs[i], last: p }; } props(); upd(); return; }
      pushUndo();
      var val = S.tool === "erase" ? 0 : (color ? hexc(S.col) : 1);
      if (S.tool === "fill") { bflood(S.B, p[0], p[1], val || (color ? hexc(S.col) : 1)); upd(); return; }
      drag = { pen: true, last: p, val: val }; bdot(S.B, p[0], p[1], val, S.brush || 1); upd();
    },
    move: function(e){
      if (!drag) return; var p = pxAt(e);
      if (drag.handle) { oResize(drag.obj, drag.handle, p); props(true); upd(true); return; }
      if (drag.obj) { var dx = p[0] - drag.last[0], dy = p[1] - drag.last[1]; if (dx || dy) { oMove(drag.obj, dx, dy); drag.last = p; props(true); upd(true); } }
      else if (drag.pen) { bline(S.B, drag.last[0], drag.last[1], p[0], p[1], drag.val, S.brush || 1); drag.last = p; upd(true); }
    },
    end: function(){ if (drag) upd(); drag = null; },
    armTap: function(e){ if (S.tool === "select") { var i = hit(pxAt(e)); S.sel = i; props(); upd(); } }
  });
  // Eigenschaften + Ebenen
  card.appendChild(propEl);
  function field(lbl, o, key, min, max){ var w = el("label", "lmut", lbl + " "), n = inp("width:68px"); n.type = "number"; n.inputMode = "numeric"; n.value = o[key]; n.oninput = function(){ var v = parseInt(n.value, 10); if (isNaN(v)) return; o[key] = Math.max(min, Math.min(max, v)); upd(true); }; n.dataset.k = key; w.appendChild(n); return w; }
  function props(onlyNums){
    var o = S.objs[S.sel];
    if (onlyNums && o) { propEl.querySelectorAll("input[data-k]").forEach(function(n){ n.value = o[n.dataset.k]; }); return; }
    propEl.innerHTML = "";
    var h = el("h2", "", L("Objekte auf dem Display", "Objets sur l’écran")); h.style.cssText = "font-size:17px;margin:14px 0 6px"; propEl.appendChild(h);
    var lay = el("div", "lrow"); lay.style.gap = "6px"; propEl.appendChild(lay);
    if (!S.objs.length) lay.appendChild(el("span", "lmut", L("Noch nichts eingefügt. Nimm oben ein Symbol, eine Form oder Text.", "Rien d’inséré. Prends un symbole, une forme ou du texte ci-dessus.")));
    S.objs.forEach(function(ob, i){ var c = el("span"); c.style.cssText = "display:inline-flex;border-radius:999px;overflow:hidden;border:1px solid var(--line)"; var a = el("button", "lbtn" + (i === S.sel ? " on" : ""), oName(ob)); a.style.cssText = "border:0;border-radius:0;min-height:34px;padding:6px 10px"; a.onclick = function(){ S.sel = i; props(); upd(); };
      var x = el("button", "lbtn bad", "✕"); x.style.cssText = "border:0;border-radius:0;min-height:34px;padding:6px 10px"; x.title = L("Dieses Objekt löschen", "Supprimer cet objet"); x.onclick = function(){ pushUndo(); S.objs.splice(i, 1); S.sel = -1; props(); upd(); }; c.appendChild(a); c.appendChild(x); lay.appendChild(c); });
    if (!o) return;
    var f = el("div", "lrow"); f.style.cssText = "margin-top:10px;gap:10px"; propEl.appendChild(f);
    if (o.k === "text") { var t = inp("flex:1;min-width:140px"); t.value = o.t; t.oninput = function(){ o.t = t.value; upd(true); }; f.appendChild(t); f.appendChild(field(L("Größe", "Taille"), o, "s", 1, 8)); }
    f.appendChild(field("x", o, "x", -d.w, d.w)); f.appendChild(field("y", o, "y", -d.h, d.h));
    if (o.k === "rect" || o.k === "tri") { f.appendChild(field(L("Breite", "Largeur"), o, "w", 2, d.w)); f.appendChild(field(L("Höhe", "Hauteur"), o, "h", 2, d.h)); }
    if (o.k === "circle") f.appendChild(field(L("Durchm.", "Diam."), o, "d", 3, Math.max(d.w, d.h)));
    if (o.k === "line") { f.appendChild(field("x2", o, "x2", -d.w, d.w)); f.appendChild(field("y2", o, "y2", -d.h, d.h)); }
    if (o.k === "icon") f.appendChild(field(L("Größe", "Taille"), o, "s", 1, 8));
    if (o.k === "rect" || o.k === "circle" || o.k === "tri") { var lb = el("label", "lmut"), ck = el("input"); ck.type = "checkbox"; ck.checked = !!o.fill; ck.onchange = function(){ o.fill = ck.checked; upd(); }; lb.appendChild(ck); lb.appendChild(document.createTextNode(" " + L("ausgefüllt", "rempli"))); f.appendChild(lb); }
    if (color) { var cc = inp("width:46px;height:38px;padding:2px;background:none"); cc.type = "color"; cc.value = o.c; cc.oninput = function(){ o.c = cc.value; upd(true); }; f.appendChild(cc); }
    var ab = el("div", "lrow"); ab.style.marginTop = "10px"; propEl.appendChild(ab);
    var du = el("button", "lbtn", "⧉ " + L("Duplizieren", "Dupliquer")); du.onclick = function(){ var n = JSON.parse(JSON.stringify(o)); oMove(n, 3, 3); S.objs.push(n); S.sel = S.objs.length - 1; props(); upd(); }; ab.appendChild(du);
    var cx = el("button", "lbtn", "↔ " + L("Mittig", "Centrer")); cx.onclick = function(){ pushUndo(); var b = oBox(o); oMove(o, Math.round((d.w - (b[2] - b[0] + 1)) / 2) - b[0], 0); props(); upd(); }; ab.appendChild(cx);
    var cy = el("button", "lbtn", "↕ " + L("Mittig", "Centrer")); cy.onclick = function(){ pushUndo(); var b = oBox(o); oMove(o, 0, Math.round((d.h - (b[3] - b[1] + 1)) / 2) - b[1]); props(); upd(); }; ab.appendChild(cy);
    var fr = el("button", "lbtn", "⬆ " + L("Nach vorn", "Au premier plan")); fr.onclick = function(){ S.objs.splice(S.sel, 1); S.objs.push(o); S.sel = S.objs.length - 1; props(); upd(); }; ab.appendChild(fr);
    var dl = el("button", "lbtn bad", "🗑 " + L("Löschen", "Supprimer")); dl.onclick = function(){ pushUndo(); S.objs.splice(S.sel, 1); S.sel = -1; props(); upd(); }; ab.appendChild(dl);
  }
  var kd = function(e){ if ((e.key === "Delete") && S.sel >= 0 && !/INPUT|TEXTAREA/.test((e.target || {}).tagName || "") && cur === "disp") { S.objs.splice(S.sel, 1); S.sel = -1; props(); upd(); } };
  document.addEventListener("keydown", kd); ref.kd = kd;
  props();
  // Freihand + Bild
  var fh = el("h2", "", L("Freihand-Ebene und Bild", "Calque main levée et image")); fh.style.cssText = "font-size:17px;margin:16px 0 6px"; card.appendChild(fh);
  var ib = el("div", "lrow"); card.appendChild(ib);
  var fi = el("input"); fi.type = "file"; fi.accept = "image/*"; fi.hidden = true;
  var up = el("button", "lbtn pri", "🖼️ " + L("Bild hochladen (z. B. Mario)", "Importer une image (ex. Mario)")); up.onclick = function(){ fi.click(); };
  var cl = el("button", "lbtn bad", L("Freihand-Ebene leeren", "Vider le calque")); cl.onclick = function(){ pushUndo(); S.B.d.fill(0); S.img = null; sl.hidden = true; upd(); };
  ib.appendChild(up); ib.appendChild(fi); ib.appendChild(cl);
  if (!color) { var iv = el("button", "lbtn", L("Freihand invertieren", "Inverser le calque")); iv.onclick = function(){ pushUndo(); for (var i = 0; i < S.B.d.length; i++) S.B.d[i] = S.B.d[i] ? 0 : 1; upd(); }; ib.appendChild(iv); }
  var sl = el("div", "lrow"); sl.style.marginTop = "8px"; sl.hidden = !S.img; card.appendChild(sl);
  fi.onchange = function(){ var f = fi.files && fi.files[0]; if (!f) return; var im = new Image(); im.onload = function(){ S.img = im; importImg(d, S); upd(); sl.hidden = false; }; im.src = URL.createObjectURL(f); fi.value = ""; };
  function re(){ importImg(d, S); upd(); }
  if (!color) {
    var lb2 = el("label", "lmut", L("Helligkeitsschwelle ", "Seuil de luminosité ")), rg = el("input"); rg.type = "range"; rg.min = 10; rg.max = 245; rg.value = S.thr; rg.oninput = function(){ S.thr = +rg.value; re(); }; lb2.appendChild(rg); sl.appendChild(lb2);
    var dc = el("label", "lmut"), dk = el("input"); dk.type = "checkbox"; dk.checked = S.dith; dk.onchange = function(){ S.dith = dk.checked; re(); }; dc.appendChild(dk); dc.appendChild(document.createTextNode(" " + L("Raster (Dithering) für Grautöne", "Tramage (dithering) pour les gris"))); sl.appendChild(dc);
    var ic2 = el("label", "lmut"), ik = el("input"); ik.type = "checkbox"; ik.checked = S.inv; ik.onchange = function(){ S.inv = ik.checked; re(); }; ic2.appendChild(ik); ic2.appendChild(document.createTextNode(" " + L("Hell/Dunkel tauschen", "Inverser clair/sombre"))); sl.appendChild(ic2);
  }
  var sc = el("label", "lmut"), sk = el("input"); sk.type = "checkbox"; sk.checked = S.stretch; sk.onchange = function(){ S.stretch = sk.checked; re(); }; sc.appendChild(sk); sc.appendChild(document.createTextNode(" " + L("Bild strecken (statt einpassen)", "Étirer l’image (au lieu d’ajuster)"))); sl.appendChild(sc);
  var pb = el("div", "lrow"); pb.style.marginTop = "12px"; card.appendChild(pb);
  var png = el("button", "lbtn", L("Als PNG speichern (1:1)", "Enregistrer en PNG (1:1)")); png.onclick = function(){ var B = composite(d, S), oc = document.createElement("canvas"); oc.width = d.w; oc.height = d.h; var x = oc.getContext("2d"), im = x.createImageData(d.w, d.h); for (var i = 0; i < B.d.length; i++) { var v = B.d[i], r, g, b; if (color) { r = (v >> 16) & 255; g = (v >> 8) & 255; b = v & 255; } else { r = g = b = v ? 255 : 0; } im.data[i * 4] = r; im.data[i * 4 + 1] = g; im.data[i * 4 + 2] = b; im.data[i * 4 + 3] = 255; } x.putImageData(im, 0, 0); oc.toBlob(function(bl){ if (bl) save("bild_" + d.w + "x" + d.h + ".png", bl); }); }; pb.appendChild(png);
  syncTools();
  return { paint: function(){ paintGfx(ref.cv, d, S, composite(d, S)); }, stop: function(){ document.removeEventListener("keydown", ref.kd); } };
}

/* ----- 7-Segment ----- */
var SEG = { "0": 0x3F, "1": 0x06, "2": 0x5B, "3": 0x4F, "4": 0x66, "5": 0x6D, "6": 0x7D, "7": 0x07, "8": 0x7F, "9": 0x6F, "-": 0x40, " ": 0, "_": 0x08, A: 0x77, B: 0x7C, C: 0x39, D: 0x5E, E: 0x79, F: 0x71, H: 0x76, L: 0x38, N: 0x37, O: 0x3F, P: 0x73, R: 0x50, S: 0x6D, T: 0x78, U: 0x3E };
function segData(t){ var out = [0, 0, 0, 0], k = 0, colon = false; for (var i = 0; i < t.length && k < 4; i++) { var ch = t.charAt(i).toUpperCase(); if (ch === ":" || ch === ".") { if (ch === ":") colon = true; else if (k > 0) out[k - 1] |= 0x80; continue; } out[k++] = SEG[ch] || 0; } if (colon) out[1] |= 0x80; return out; }
var SEGC = { red: ["#ff3a2a", L("Rot", "Rouge")], green: ["#34e06b", L("Grün", "Vert")], amber: ["#ffb21e", L("Gelb", "Jaune")], blue: ["#46a8ff", L("Blau", "Bleu")], white: ["#f3f6ff", L("Weiß", "Blanc")], classic: ["#a5a89b", L("Klassisch 1 · fett, sehr rund", "Classique 1 · gras, très arrondi")], classic2: ["#a6a99f", L("Klassisch 2 · rund, fett", "Classique 2 · arrondi, gras")], classic3: ["#a6a99f", L("Klassisch 3 · sehr rund", "Classique 3 · très arrondi")], classic4: ["#9c9e89", L("Klassisch 4 · extra fett, rund", "Classique 4 · très gras, arrondi")], classic5: ["#95968f", L("Klassisch 5 · fett, rund, schräg", "Classique 5 · gras, arrondi, penché")], classic6: ["#9c9e89", L("Klassisch 6 · G-Shock fett rund", "Classique 6 · G-Shock gras arrondi")], classic7: ["#a9d2c8", L("Klassisch 7 · ultra rund", "Classique 7 · ultra arrondi")], classic8: ["#b9b79a", L("Klassisch 8 · sehr rund, dünn", "Classique 8 · très arrondi, fin")], classic9: ["#95968f", L("Klassisch 9 · sehr rund, schräg", "Classique 9 · très arrondi, penché")], classic10: ["#a0a394", L("Klassisch 10 · sehr rund, Mix", "Classique 10 · très arrondi, mélange")], classic11: ["#a6a99f", L("Klassisch 11 · rund, breit", "Classique 11 · arrondi, large")], classic12: ["#a5a89b", L("Klassisch 12 · rund, enge Lücken", "Classique 12 · arrondi, serré")], classic13: ["#a6a99f", L("Klassisch 13 · rund, weite Lücken", "Classique 13 · arrondi, espacé")], classic14: ["#9fc3d6", L("Klassisch 14 · schmal, fett, rund", "Classique 14 · étroit, gras, arrondi")], classic15: ["#b9b79a", L("Klassisch 15 · Casio fett", "Classique 15 · Casio gras")], classic16: ["#a6a99f", L("Klassisch 16 · rund", "Classique 16 · arrondi")], classic17: ["#a6a99f", L("Klassisch 17 · schmal", "Classique 17 · étroit")], classic18: ["#a5a89b", L("Klassisch 18 · Original, Casio", "Classique 18 · original, Casio")], classic19: ["#a9d2c8", L("Klassisch 19 · sehr schmal, rund", "Classique 19 · très étroit, arrondi")], classic20: ["#a5a89b", L("Klassisch 20 · Casio leicht schräg", "Classique 20 · Casio légèrement penché")] };
var SEGP = {"v1":{"poly":{"a":[[45.95,48.49],[26.85,29.18],[37.48,25.13],[96.0,24.8],[82.26,47.93]],"b":[[81.94,93.68],[84.59,51.55],[100.44,24.87],[108.52,37.19],[106.61,99.69],[99.34,103.95]],"c":[[77.97,168.31],[80.78,119.29],[98.94,108.65],[105.94,116.45],[100.46,183.28],[89.2,194.13]],"d":[[26.76,195.31],[13.81,187.33],[37.37,172.18],[75.39,172.06],[85.46,195.21]],"e":[[13.54,121.63],[15.06,116.02],[21.52,107.89],[38.79,118.88],[36.19,168.35],[11.48,184.25]],"f":[[14.95,93.82],[19.44,41.47],[22.52,30.29],[42.74,50.73],[40.57,93.25],[25.53,102.84],[18.33,100.94]],"g":[[43.43,117.27],[26.74,106.64],[43.25,96.12],[77.53,95.55],[95.53,106.18],[77.62,116.68]]}},"v2":{"poly":{"a":[[45.95,48.49],[26.85,29.18],[37.48,25.13],[96.0,24.8],[82.26,47.93]],"b":[[81.94,93.68],[84.59,51.55],[100.44,24.87],[108.52,37.19],[106.61,99.69],[99.34,103.95]],"c":[[77.97,168.31],[80.78,119.29],[98.94,108.65],[105.94,116.45],[100.46,183.28],[89.2,194.13]],"d":[[26.76,195.31],[13.81,187.33],[37.37,172.18],[75.39,172.06],[85.46,195.21]],"e":[[13.54,121.63],[15.06,116.02],[21.52,107.89],[38.79,118.88],[36.19,168.35],[11.48,184.25]],"f":[[14.95,93.82],[19.44,41.47],[22.52,30.29],[42.74,50.73],[40.57,93.25],[25.53,102.84],[18.33,100.94]],"g":[[43.43,117.27],[26.74,106.64],[43.25,96.12],[77.53,95.55],[95.53,106.18],[77.62,116.68]]}},"v3":{"poly":{"a":[[46.21,47.82],[28.03,29.44],[37.58,25.8],[94.8,25.47],[81.85,47.27]],"b":[[82.61,93.31],[85.23,51.76],[100.45,26.14],[107.82,37.38],[105.94,99.29],[99.32,103.17]],"c":[[78.63,168.19],[81.41,119.69],[98.79,109.51],[105.23,116.69],[99.79,182.97],[89.41,192.98]],"d":[[26.94,194.64],[15.06,187.32],[37.55,172.85],[74.94,172.73],[84.42,194.54]],"e":[[14.19,121.73],[15.66,116.33],[21.65,108.78],[38.08,119.24],[35.52,167.97],[12.18,182.99]],"f":[[15.62,93.69],[20.09,41.59],[22.84,31.59],[42.03,50.99],[39.9,92.87],[25.4,102.12],[18.78,100.37]],"g":[[43.61,116.6],[27.98,106.64],[43.43,96.79],[77.33,96.23],[94.19,106.18],[77.41,116.01]]}},"v4":{"poly":{"a":[[45.79,48.92],[26.11,29.02],[37.41,24.71],[96.75,24.37],[82.51,48.35]],"b":[[81.51,93.91],[84.19,51.43],[100.43,24.08],[108.95,37.07],[107.04,99.93],[99.35,104.44]],"c":[[77.56,168.39],[80.39,119.04],[99.03,108.12],[106.38,116.31],[100.88,183.47],[89.06,194.86]],"d":[[26.66,195.73],[13.04,187.34],[37.26,171.76],[75.68,171.64],[86.11,195.62]],"e":[[13.13,121.56],[14.69,115.82],[21.43,107.33],[39.23,118.66],[36.61,168.59],[11.05,185.03]],"f":[[14.54,93.89],[19.04,41.4],[22.32,29.48],[43.18,50.57],[40.99,93.49],[25.61,103.3],[18.04,101.3]],"g":[[43.33,117.7],[25.97,106.64],[43.13,95.7],[77.65,95.13],[96.37,106.18],[77.75,117.09]]}},"v5":{"poly":{"a":[[50.83,48.5],[31.16,28.23],[44.31,25.13],[102.85,24.79],[87.25,47.94]],"b":[[83.27,93.8],[89.31,51.62],[107.29,24.94],[114.4,37.29],[107.51,99.66],[99.75,104.01]],"c":[[73.33,168.51],[80.09,119.32],[99.07,108.7],[105.48,116.54],[94.66,183.34],[82.47,194.26]],"d":[[20.09,195.31],[7.75,187.32],[32.5,172.18],[70.6,172.06],[78.81,195.21]],"e":[[12.67,121.53],[14.63,115.95],[21.78,107.77],[38.16,118.76],[31.6,168.32],[5.6,184.23]],"f":[[16.31,93.72],[24.99,41.37],[28.66,31.05],[47.57,50.54],[41.99,93.22],[26.17,102.82],[19.15,100.92]],"g":[[42.71,117.28],[26.98,106.73],[44.47,96.11],[78.96,95.55],[96.0,106.11],[77.1,116.68]]}},"v6":{"poly":{"a":[[75.01,52.75],[48.75,52.4],[28.16,30.56],[33.01,25.96],[92.15,26.41]],"b":[[75.14,91.48],[76.45,55.45],[95.24,26.56],[101.94,37.83],[100.38,95.71],[95.01,103.38]],"c":[[72.52,164.33],[74.1,120.18],[95.76,107.92],[100.45,119.09],[97.82,175.85],[94.81,186.36],[87.64,193.09]],"d":[[29.67,194.93],[18.06,187.29],[18.32,177.79],[45.46,167.12],[70.92,167.04],[85.33,194.44]],"e":[[18.75,120.59],[23.62,108.65],[25.13,107.71],[44.67,120.46],[43.58,164.98],[18.87,174.69]],"f":[[19.78,91.16],[22.14,47.38],[26.05,32.22],[47.9,55.4],[45.62,91.88],[24.19,105.15]],"g":[[45.24,117.64],[27.64,106.16],[46.29,94.61],[75.32,94.71],[93.95,105.86],[73.21,117.61]]}},"v7":{"poly":{"a":[[46.21,47.82],[28.03,29.44],[37.58,25.8],[94.8,25.47],[81.85,47.27]],"b":[[82.61,93.31],[85.23,51.76],[100.45,26.14],[107.82,37.38],[105.94,99.29],[99.32,103.17]],"c":[[78.63,168.19],[81.41,119.69],[98.79,109.51],[105.23,116.69],[99.79,182.97],[89.41,192.98]],"d":[[26.94,194.64],[15.06,187.32],[37.55,172.85],[74.94,172.73],[84.42,194.54]],"e":[[14.19,121.73],[15.66,116.33],[21.65,108.78],[38.08,119.24],[35.52,167.97],[12.18,182.99]],"f":[[15.62,93.69],[20.09,41.59],[22.84,31.59],[42.03,50.99],[39.9,92.87],[25.4,102.12],[18.78,100.37]],"g":[[43.61,116.6],[27.98,106.64],[43.43,96.79],[77.33,96.23],[94.19,106.18],[77.41,116.01]]}},"v8":{"poly":{"a":[[46.66,46.63],[30.11,29.9],[37.77,26.97],[92.69,26.66],[81.15,46.1]],"b":[[83.8,92.66],[86.36,52.12],[100.47,28.36],[106.6,37.72],[104.75,98.61],[99.29,101.81]],"c":[[79.79,167.98],[82.52,120.39],[98.52,111.01],[103.98,117.1],[98.62,182.43],[89.78,190.96]],"d":[[27.24,193.46],[17.23,187.3],[37.87,174.02],[74.14,173.91],[82.59,193.36]],"e":[[15.33,121.9],[16.7,116.87],[21.88,110.34],[36.84,119.86],[34.34,167.31],[13.4,180.79]],"f":[[16.79,93.48],[21.22,41.8],[23.41,33.86],[40.8,51.45],[38.72,92.21],[25.17,100.85],[19.58,99.37]],"g":[[43.91,115.42],[30.13,106.64],[43.75,97.96],[76.99,97.41],[91.84,106.18],[77.05,114.84]]}},"v9":{"poly":{"a":[[52.26,47.82],[34.0,28.61],[46.0,25.8],[103.18,25.47],[88.06,47.27]],"b":[[84.26,93.48],[91.04,51.93],[108.87,26.24],[115.1,37.44],[107.04,99.22],[99.8,103.23]],"c":[[72.78,168.47],[80.44,119.77],[98.86,109.58],[104.57,116.74],[92.51,183.01],[81.03,193.11]],"d":[[18.55,194.64],[7.43,187.34],[31.42,172.85],[68.82,172.73],[76.12,194.54]],"e":[[13.04,121.66],[15.04,116.28],[21.87,108.63],[37.21,119.06],[29.76,167.88],[4.9,182.91]],"f":[[17.27,93.63],[26.95,41.53],[30.43,32.27],[47.99,50.75],[41.65,92.78],[26.14,102.08],[19.78,100.36]],"g":[[42.67,116.6],[28.23,106.78],[44.91,96.78],[79.02,96.22],[94.69,106.05],[76.69,116.01]]}},"v10":{"poly":{"a":[[61.54,50.36],[39.87,41.99],[28.41,29.27],[35.37,25.89],[94.07,25.09],[86.23,38.71]],"b":[[78.99,92.51],[80.83,55.45],[97.44,26.61],[105.13,37.58],[103.31,101.14],[98.4,103.92]],"c":[[75.71,166.5],[77.88,119.77],[98.37,108.17],[101.42,109.96],[99.17,179.4],[93.85,189.31],[88.17,192.7]],"d":[[28.56,194.78],[17.49,188.77],[17.14,181.99],[41.63,169.98],[73.25,169.88],[84.95,194.49]],"e":[[16.71,121.15],[18.9,115.01],[25.19,108.25],[34.27,114.84],[41.76,120.01],[39.96,166.71],[14.87,179.02]],"f":[[17.92,92.5],[23.87,29.72],[45.32,53.54],[43.12,92.49],[24.34,103.04]],"g":[[44.04,117.12],[27.57,105.44],[44.91,95.7],[76.78,95.47],[94.71,106.01],[75.66,116.8]]}},"v11":{"poly":{"a":[[44.66,47.81],[23.85,29.35],[34.47,25.8],[99.45,25.47],[84.69,47.27]],"b":[[85.89,92.98],[88.84,51.96],[106.18,26.34],[114.42,37.36],[112.28,98.93],[104.81,102.77]],"c":[[81.33,168.09],[84.47,120.05],[104.8,109.6],[111.78,113.21],[105.26,183.0],[93.6,192.85]],"d":[[22.35,194.64],[9.13,187.5],[35.09,172.85],[76.87,172.73],[87.67,194.54]],"e":[[7.86,121.71],[9.54,116.3],[15.92,109.24],[16.48,109.28],[34.89,119.56],[32.01,167.62],[5.58,182.54]],"f":[[9.49,93.71],[14.59,41.57],[17.62,31.93],[39.4,51.25],[37.0,92.52],[17.77,103.29],[14.55,103.07]],"g":[[41.99,116.59],[24.19,106.64],[41.82,96.77],[79.01,96.24],[98.19,106.18],[79.06,116.02]]}},"v12":{"poly":{"a":[[45.92,48.58],[26.7,29.15],[37.46,25.04],[96.15,24.71],[82.31,48.02]],"b":[[81.85,93.73],[84.51,51.53],[100.44,24.71],[108.61,37.17],[106.7,99.73],[99.34,104.05]],"c":[[77.89,168.33],[80.7,119.24],[98.96,108.55],[106.03,116.43],[100.54,183.31],[89.17,194.28]],"d":[[26.74,195.4],[13.66,187.33],[37.35,172.09],[75.45,171.97],[85.59,195.29]],"e":[[13.46,121.61],[14.99,115.98],[21.5,107.77],[38.88,118.84],[36.27,168.4],[11.39,184.4]],"f":[[14.87,93.83],[19.36,41.46],[22.48,30.13],[42.82,50.7],[40.65,93.3],[25.55,102.94],[18.27,101.01]],"g":[[43.41,117.36],[26.59,106.64],[43.23,96.03],[77.55,95.47],[95.7,106.18],[77.65,116.76]]}},"v13":{"poly":{"a":[[46.72,46.46],[30.4,29.96],[37.8,27.14],[92.39,26.83],[81.04,45.94]],"b":[[83.97,92.57],[86.52,52.17],[100.47,28.68],[106.43,37.77],[104.58,98.51],[99.29,101.61]],"c":[[79.96,167.95],[82.68,120.49],[98.48,111.22],[103.8,117.16],[98.46,182.35],[89.83,190.67]],"d":[[27.28,193.29],[17.54,187.29],[37.91,174.19],[74.02,174.08],[82.33,193.2]],"e":[[15.49,121.93],[16.84,116.95],[21.91,110.56],[36.66,119.95],[34.18,167.22],[13.57,180.47]],"f":[[16.96,93.45],[21.38,41.83],[23.49,34.19],[40.62,51.52],[38.56,92.11],[25.14,100.67],[19.7,99.23]],"g":[[43.95,115.25],[30.44,106.64],[43.8,98.12],[76.94,97.58],[91.5,106.18],[77.0,114.67]]}},"v14":{"poly":{"a":[[47.89,48.49],[29.58,28.23],[40.66,25.13],[90.97,24.8],[79.15,47.93]],"b":[[78.68,93.71],[80.94,51.96],[94.86,24.72],[101.92,37.24],[100.28,99.73],[93.84,104.11]],"c":[[75.3,167.81],[77.69,119.25],[93.51,108.49],[99.7,116.51],[94.99,183.21],[85.17,194.22]],"d":[[31.32,195.31],[20.13,187.29],[40.35,172.18],[73.22,172.06],[81.88,195.21]],"e":[[19.86,121.65],[21.16,116.09],[26.88,107.71],[41.95,118.87],[39.71,168.37],[18.08,184.54]],"f":[[21.07,93.95],[24.93,41.5],[27.43,30.97],[45.34,50.79],[43.48,93.25],[27.78,103.58]],"g":[[45.56,117.28],[30.34,106.01],[45.36,96.12],[75.3,95.55],[90.8,106.19],[75.39,116.67]]}},"v15":{"poly":{"a":[[46.01,48.32],[27.14,29.25],[37.5,25.3],[95.7,24.96],[82.15,47.77]],"b":[[82.1,93.59],[84.75,51.61],[100.44,25.19],[108.34,37.24],[106.44,99.59],[99.33,103.76]],"c":[[78.14,168.28],[80.94,119.39],[98.9,108.87],[105.76,116.51],[100.29,183.2],[89.25,193.84]],"d":[[26.81,195.14],[14.12,187.33],[37.42,172.34],[75.28,172.23],[85.2,195.04]],"e":[[13.7,121.65],[15.21,116.09],[21.55,108.11],[38.61,118.97],[36.02,168.26],[11.66,183.93]],"f":[[15.12,93.79],[19.6,41.5],[22.6,30.62],[42.56,50.8],[40.4,93.16],[25.5,102.66],[18.44,100.8]],"g":[[43.48,117.1],[27.05,106.64],[43.29,96.28],[77.48,95.72],[95.19,106.18],[77.57,116.51]]}},"v16":{"poly":{"a":[[46.21,47.82],[28.03,29.44],[37.58,25.8],[94.8,25.47],[81.85,47.27]],"b":[[82.61,93.31],[85.23,51.76],[100.45,26.14],[107.82,37.38],[105.94,99.29],[99.32,103.17]],"c":[[78.63,168.19],[81.41,119.69],[98.79,109.51],[105.23,116.69],[99.79,182.97],[89.41,192.98]],"d":[[26.94,194.64],[15.06,187.32],[37.55,172.85],[74.94,172.73],[84.42,194.54]],"e":[[14.19,121.73],[15.66,116.33],[21.65,108.78],[38.08,119.24],[35.52,167.97],[12.18,182.99]],"f":[[15.62,93.69],[20.09,41.59],[22.84,31.59],[42.03,50.99],[39.9,92.87],[25.4,102.12],[18.78,100.37]],"g":[[43.61,116.6],[27.98,106.64],[43.43,96.79],[77.33,96.23],[94.19,106.18],[77.41,116.01]]}},"v17":{"poly":{"a":[[48.17,47.82],[30.79,28.58],[40.74,25.8],[89.85,25.47],[78.71,47.27]],"b":[[79.35,93.37],[81.59,52.14],[94.87,26.14],[101.22,37.41],[99.6,99.37],[93.83,103.3]],"c":[[75.96,167.71],[78.33,119.62],[93.35,109.4],[98.99,116.71],[94.32,182.94],[85.39,192.94]],"d":[[31.52,194.64],[21.25,187.28],[40.56,172.85],[72.74,172.73],[80.89,194.54]],"e":[[20.51,121.74],[21.77,116.36],[27.02,108.67],[41.25,119.2],[39.04,168.02],[18.78,183.17]],"f":[[21.74,93.76],[25.58,41.61],[27.77,32.37],[44.64,51.04],[42.81,92.87],[27.94,102.66]],"g":[[45.76,116.6],[31.49,106.04],[45.55,96.79],[75.08,96.23],[89.59,106.18],[75.16,116.0]]}},"v18":{"poly":{"a":[[46.21,47.82],[28.03,29.44],[37.58,25.8],[94.8,25.47],[81.85,47.27]],"b":[[82.61,93.31],[85.23,51.76],[100.45,26.14],[107.82,37.38],[105.94,99.29],[99.32,103.17]],"c":[[78.63,168.19],[81.41,119.69],[98.79,109.51],[105.23,116.69],[99.79,182.97],[89.41,192.98]],"d":[[26.94,194.64],[15.06,187.32],[37.55,172.85],[74.94,172.73],[84.42,194.54]],"e":[[14.19,121.73],[15.66,116.33],[21.65,108.78],[38.08,119.24],[35.52,167.97],[12.18,182.99]],"f":[[15.62,93.69],[20.09,41.59],[22.84,31.59],[42.03,50.99],[39.9,92.87],[25.4,102.12],[18.78,100.37]],"g":[[43.61,116.6],[27.98,106.64],[43.43,96.79],[77.33,96.23],[94.19,106.18],[77.41,116.01]]}},"v19":{"poly":{"a":[[49.53,47.82],[34.17,28.58],[42.96,25.8],[86.32,25.47],[76.48,47.27]],"b":[[77.03,93.4],[78.99,52.48],[90.88,26.13],[96.51,37.42],[95.07,99.42],[89.9,103.4]],"c":[[74.04,167.29],[76.12,119.58],[89.47,109.31],[94.54,116.73],[90.41,182.91],[82.51,192.93]],"d":[[34.78,194.64],[25.68,187.26],[42.72,172.85],[71.18,172.73],[78.39,194.54]],"e":[[25.03,121.75],[26.13,116.39],[30.85,108.57],[43.51,119.18],[41.56,168.04],[23.49,183.32]],"f":[[26.11,93.74],[29.51,41.62],[31.46,32.28],[46.51,51.12],[44.89,92.92],[31.67,102.75]],"g":[[47.32,116.6],[34.69,106.02],[47.1,96.79],[73.45,96.22],[86.28,106.19],[73.52,116.0]]}},"v20":{"poly":{"a":[[50.44,47.82],[31.6,28.61],[43.49,25.8],[100.69,25.47],[86.22,47.27]],"b":[[83.77,93.45],[89.31,51.84],[106.34,26.19],[112.92,37.42],[106.7,99.26],[99.65,103.23]],"c":[[74.54,168.42],[80.74,119.73],[98.83,109.55],[104.77,116.73],[94.7,183.0],[83.53,193.08]],"d":[[21.06,194.64],[9.71,187.33],[33.23,172.85],[70.68,172.73],[78.63,194.54]],"e":[[13.38,121.68],[15.22,116.3],[21.81,108.66],[37.47,119.1],[31.48,167.93],[7.08,182.95]],"f":[[16.78,93.65],[24.89,41.55],[28.08,32.31],[46.2,50.79],[41.12,92.83],[25.94,102.1],[19.49,100.36]],"g":[[42.93,116.6],[28.13,106.74],[44.44,96.78],[78.55,96.22],[94.57,106.09],[76.94,116.01]]}}};
var SEGV = {
  classic: { bg: "#a5a89b", fg: "#070807", off: 0.06, dot: "r", h: 7, g: 2, sk: 0, rad: 5.5, pp: 1, poly: SEGP.v1.poly },
  classic2: { bg: "#a6a99f", fg: "#0b0d0a", off: 0.06, dot: "r", h: 7, g: 2, sk: 0, rad: 3.6, pp: 1, poly: SEGP.v2.poly },
  classic3: { bg: "#a6a99f", fg: "#0b0d0a", off: 0.06, dot: "r", h: 7, g: 2, sk: 0, rad: 5.2, pp: 1, poly: SEGP.v3.poly },
  classic4: { bg: "#9c9e89", fg: "#070807", off: 0.06, dot: "r", h: 7, g: 2, sk: 0, rad: 4.5, pp: 1, poly: SEGP.v4.poly },
  classic5: { bg: "#95968f", fg: "#070807", off: 0.06, dot: "r", h: 7, g: 2, sk: 0, rad: 4.2, pp: 1, poly: SEGP.v5.poly },
  classic6: { bg: "#9c9e89", fg: "#070807", off: 0.06, dot: "r", h: 7, g: 2, sk: 0, rad: 4.2, pp: 1, poly: SEGP.v6.poly },
  classic7: { bg: "#a9d2c8", fg: "#070807", off: 0.07, dot: "r", h: 7, g: 2, sk: 0, rad: 7.5, pp: 1, poly: SEGP.v7.poly },
  classic8: { bg: "#b9b79a", fg: "#070807", off: 0.06, dot: "r", h: 7, g: 2, sk: 0, rad: 5.2, pp: 1, poly: SEGP.v8.poly },
  classic9: { bg: "#95968f", fg: "#070807", off: 0.06, dot: "r", h: 7, g: 2, sk: 0, rad: 5.2, pp: 1, poly: SEGP.v9.poly },
  classic10: { bg: "#a0a394", fg: "#070807", off: 0.06, dot: "r", h: 7, g: 2, sk: 0, rad: 5.2, pp: 1, poly: SEGP.v10.poly },
  classic11: { bg: "#a6a99f", fg: "#070807", off: 0.06, dot: "r", h: 7, g: 2, sk: 0, rad: 3.4, pp: 1, poly: SEGP.v11.poly },
  classic12: { bg: "#a5a89b", fg: "#070807", off: 0.06, dot: "r", h: 7, g: 2, sk: 0, rad: 3.4, pp: 1, poly: SEGP.v12.poly },
  classic13: { bg: "#a6a99f", fg: "#070807", off: 0.06, dot: "r", h: 7, g: 2, sk: 0, rad: 3.4, pp: 1, poly: SEGP.v13.poly },
  classic14: { bg: "#9fc3d6", fg: "#070807", off: 0.07, dot: "r", h: 7, g: 2, sk: 0, rad: 3.4, pp: 1, poly: SEGP.v14.poly },
  classic15: { bg: "#b9b79a", fg: "#070807", off: 0.06, dot: "r", h: 7, g: 2, sk: 0, rad: 1.4, pp: 1, poly: SEGP.v15.poly },
  classic16: { bg: "#a6a99f", fg: "#0b0d0a", off: 0.06, dot: "r", h: 7, g: 2, sk: 0, rad: 3.4, pp: 1, poly: SEGP.v16.poly },
  classic17: { bg: "#a6a99f", fg: "#0b0d0a", off: 0.06, dot: "r", h: 7, g: 2, sk: 0, rad: 1.4, pp: 1, poly: SEGP.v17.poly },
  classic18: { bg: "#a5a89b", fg: "#070807", off: 0.06, dot: "r", h: 7, g: 2, sk: 0, rad: 1.4, pp: 1, poly: SEGP.v18.poly },
  classic19: { bg: "#a9d2c8", fg: "#070807", off: 0.07, dot: "r", h: 7, g: 2, sk: 0, rad: 3.0, pp: 1, poly: SEGP.v19.poly },
  classic20: { bg: "#a5a89b", fg: "#070807", off: 0.06, dot: "r", h: 7, g: 2, sk: 0, rad: 1.4, pp: 1, poly: SEGP.v20.poly } };
// Archiv der früheren Klassisch-Varianten (nicht angezeigt, zum Zurückholen):
var SEGC_ARCHIV = { red: ["#ff3a2a", L("Rot", "Rouge")], green: ["#34e06b", L("Grün", "Vert")], amber: ["#ffb21e", L("Gelb", "Jaune")], blue: ["#46a8ff", L("Blau", "Bleu")], white: ["#f3f6ff", L("Weiß", "Blanc")], classic: ["#c4d0a8", L("Klassisch 1 · Rechner", "Classique 1 · calculatrice")], classic2: ["#9c9e89", L("Klassisch 2 · G-Shock", "Classique 2 · G-Shock")], classic3: ["#949488", L("Klassisch 3 · Armbanduhr", "Classique 3 · montre")], classic4: ["#8fc6e0", L("Klassisch 4 · blaues Licht", "Classique 4 · rétroéclairé bleu")], classic5: ["#d9d7bf", L("Klassisch 5 · abgerundet", "Classique 5 · arrondi")] };
var SEGV_ARCHIV = { classic: { bg: "#c4d0a8", fg: "#1b2414", h: 9, g: 2.5, sk: 0, off: .09, dot: "r" }, classic2: { bg: "#9c9e89", fg: "#16131a", h: 7.2, g: 2.6, sk: 0, off: .05, dot: "r", rad: 4.2, asp: 0.493, poly: {"a":[[0.6869,0.1574],[0.3747,0.1554],[0.1257,0.027],[0.1799,0.0016],[0.859,-0.0056],[0.8669,0.0188]],"b":[[0.6908,0.3917],[0.707,0.1725],[0.9074,0.0109],[0.9708,0.0233],[1.0071,0.0712],[1.0064,0.2239],[0.9884,0.4144],[0.9259,0.4584]],"c":[[0.6588,0.8302],[0.6784,0.5608],[0.8969,0.4971],[0.9459,0.5037],[0.9892,0.5544],[0.9575,0.8917],[0.9215,0.9536],[0.8387,0.9919]],"d":[[0.1394,1.0037],[0.0019,0.9591],[0.0047,0.9067],[0.3284,0.8418],[0.6422,0.8413],[0.8052,1.0008]],"e":[[-0.0094,0.8747],[0.0101,0.5633],[0.0435,0.523],[0.0969,0.4985],[0.2911,0.5526],[0.3155,0.5666],[0.3027,0.826],[0.0414,0.8818]],"f":[[0.0226,0.3876],[0.051,0.1278],[0.0758,0.0449],[0.1221,0.0457],[0.3544,0.1779],[0.3271,0.3934],[0.1081,0.4554],[0.0577,0.4426]],"g":[[0.3179,0.5437],[0.1279,0.4878],[0.1518,0.4633],[0.3348,0.4102],[0.698,0.4108],[0.9145,0.4773],[0.6667,0.5435]]} }, classic3: { bg: "#949488", fg: "#0f100e", h: 7.2, g: 2.6, sk: 0, off: .05, dot: "r", rad: 4.2, asp: 0.563, poly: {"a":[[0.3449,0.1294],[0.1596,0.03],[0.1781,0.0105],[0.2606,-0.0007],[0.8658,-0.0026],[0.7316,0.1261]],"b":[[0.7373,0.3987],[0.7652,0.1491],[0.9078,0.0155],[0.9493,0.0228],[1.0017,0.0678],[1.0058,0.1582],[0.9825,0.4219],[0.8922,0.4524]],"c":[[0.6946,0.8496],[0.725,0.5513],[0.9093,0.4992],[0.9743,0.54],[0.947,0.7853],[0.9169,0.934],[0.8336,0.9891],[0.7893,0.9902]],"d":[[0.1482,1.0033],[0.0396,0.9772],[0.0282,0.9472],[0.2517,0.8746],[0.6572,0.8739],[0.7517,1.0027]],"e":[[-0.0065,0.9146],[0.0136,0.5699],[0.029,0.5379],[0.0682,0.5101],[0.1222,0.5068],[0.2642,0.5571],[0.237,0.8482],[0.0307,0.9169]],"f":[[0.0288,0.4028],[0.076,0.0929],[0.096,0.0518],[0.1291,0.0501],[0.3066,0.145],[0.2837,0.397],[0.1238,0.4515],[0.0619,0.4423]],"g":[[0.3296,0.5387],[0.18,0.4953],[0.1683,0.4663],[0.3248,0.4218],[0.6746,0.4186],[0.8548,0.4759],[0.6995,0.5351]]} }, classic4: { bg: "#8fc6e0", fg: "#0a2233", h: 8, g: 2, sk: .07, off: .08, dot: "r" },  classic5: { bg: "#d9d7bf", fg: "#3b2a1a", h: 9.5, g: 3, sk: 0, off: .08, dot: "r", rnd: 1 } };
function esc0(t){ return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
function segPaths(ox, oy, cfg){
  var xl = (cfg && cfg.xl) || 28, xr = (cfg && cfg.xr) || 92, yt = 26, ym = 110, yb = 194, h = cfg ? cfg.h : 9, g = cfg ? cfg.g : 5, sk = (cfg && cfg.sk) || 0, P = [], A = (cfg && cfg.adj) || {}, en = (cfg && cfg.end) || "hex", tp = (cfg && cfg.tip) || 1, cc = (cfg && cfg.c) || .7;
  function H(y, k){ var a0 = A[k] || {}, t = h * (a0.t || 1), l = t * tp, a = xl + g - (a0.l || 0), b = xr - g + (a0.r || 0);
    if (en === "flat") return [[a, y - t], [b, y - t], [b, y + t], [a, y + t]];
    if (en === "cut"){ var c = t * cc; return [[a + c, y - t], [b - c, y - t], [b, y - t + c], [b, y + t - c], [b - c, y + t], [a + c, y + t], [a, y + t - c], [a, y - t + c]]; }
    return [[a, y], [a + l, y - t], [b - l, y - t], [b, y], [b - l, y + t], [a + l, y + t]]; }
  function V(x, y0, y1, k){ var a0 = A[k] || {}, t = h * (a0.t || 1), l = t * tp, a = y0 + g + (a0.u || 0), b = y1 - g + (a0.d || 0);
    if (en === "flat") return [[x - t, a], [x + t, a], [x + t, b], [x - t, b]];
    if (en === "cut"){ var c = t * cc; return [[x - t + c, a], [x + t - c, a], [x + t, a + c], [x + t, b - c], [x + t - c, b], [x - t + c, b], [x - t, b - c], [x - t, a + c]]; }
    return [[x, a], [x + t, a + l], [x + t, b - l], [x, b], [x - t, b - l], [x - t, a + l]]; }
  var polys = [H(yt, "a"), V(xr, yt, ym, "b"), V(xr, ym, yb, "c"), H(yb, "d"), V(xl, ym, yb, "e"), V(xl, yt, ym, "f"), H(ym, "g")];
  if(cfg&&cfg.poly&&cfg.pp){polys=["a","b","c","d","e","f","g"].map(function(k){return cfg.poly[k];});}
  else if(cfg&&cfg.poly&&cfg.pp){polys=["a","b","c","d","e","f","g"].map(function(k){return cfg.poly[k];});}
  else if(cfg&&cfg.poly&&cfg.pp){polys=["a","b","c","d","e","f","g"].map(function(k){return cfg.poly[k];});}
  else if(cfg&&cfg.poly){var bw=168*(cfg.asp||.56),bx=60-bw/2;polys=["a","b","c","d","e","f","g"].map(function(k){return cfg.poly[k].map(function(q){return [bx+q[0]*bw,yt+q[1]*(yb-yt)];});});}
  polys.forEach(function(pl){ var p = new Path2D(), n = pl.length;
    if (cfg && cfg.rad){
      var T = function(q){ return [ox + q[0] + (ym - q[1]) * sk, oy + q[1]]; }, Q = pl.map(T), R0 = cfg.rad, st = [];
      for (var i = 0; i < n; i++){ var a = Q[(i + n - 1) % n], b = Q[i], c = Q[(i + 1) % n], l1 = Math.hypot(a[0] - b[0], a[1] - b[1]), l2 = Math.hypot(c[0] - b[0], c[1] - b[1]), r = Math.min(R0, .5 * l1, .5 * l2);
        st.push([[b[0] + (a[0] - b[0]) * r / l1, b[1] + (a[1] - b[1]) * r / l1], b, [b[0] + (c[0] - b[0]) * r / l2, b[1] + (c[1] - b[1]) * r / l2]]); }
      st.forEach(function(e, i){ i ? p.lineTo(e[0][0], e[0][1]) : p.moveTo(e[0][0], e[0][1]); p.quadraticCurveTo(e[1][0], e[1][1], e[2][0], e[2][1]); });
      p.closePath(); P.push(p); return; }
    pl.forEach(function(q, i){ var qx = ox + q[0] + (ym - q[1]) * sk; i ? p.lineTo(qx, oy + q[1]) : p.moveTo(qx, oy + q[1]); }); p.closePath(); P.push(p); });
  return P;
}
function segHit(dgi){ return { ox: 14 + dgi * 124, oy: 8 }; }
function paintSeg(cv, S){
  var data = S.man || segData(S.t); cv.width = 520; cv.height = 230; var c = cv.getContext("2d"), col = (SEGC[S.col] || SEGC.red)[0];
  var cfg = SEGV[S.col] || (S.style === "lcd" ? SEGV.classic : null), lcd = !!cfg; if (lcd) col = cfg.fg;
  c.fillStyle = lcd ? cfg.bg : "#0d0f12"; c.fillRect(0, 0, 520, 230);
  var offA = lcd ? cfg.off : 0.14;
  function dot(x, y, on){ if (cfg) x += (110 - (y - 8)) * cfg.sk; c.globalAlpha = on ? 1 : offA; c.fillStyle = col; if (cfg && cfg.dot === "s") c.fillRect(x - 6.5, y - 6.5, 13, 13); else { c.beginPath(); c.arc(x, y, cfg ? 7 : 8, 0, 7); c.fill(); } c.globalAlpha = 1; }
  for (var dg = 0; dg < 4; dg++) { var o = segHit(dg), P = segPaths(o.ox, o.oy, cfg);
    P.forEach(function(p, s){ c.globalAlpha = (data[dg] >> s) & 1 ? 1 : offA; c.fillStyle = col; c.fill(p); if (cfg && cfg.rnd){ c.strokeStyle = col; c.lineWidth = 4; c.lineJoin = "round"; c.stroke(p); } c.globalAlpha = 1; });
    if (dg === 1) { dot(o.ox + 120, o.oy + 70, data[1] & 0x80); dot(o.ox + 120, o.oy + 150, data[1] & 0x80); }
    else dot(o.ox + 118, o.oy + 194, data[dg] & 0x80); }
}
function viewSeg(area, d, S, upd){
  var card = el("div", "lcard"); area.appendChild(card);
  if (!S.col) S.col = "red";
  if (S.style === "lcd") { S.col = "classic"; S.style = null; }
  var grid5 = "display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;margin-bottom:8px", cr = el("div"), cr2 = el("div"), cap = el("p", "lmut"); cr.style.cssText = grid5; cr2.style.cssText = grid5; cap.style.margin = "0 0 10px"; card.appendChild(cr); card.appendChild(cr2); card.appendChild(cap);
  function capUpd(){ cap.textContent = SEGV[S.col] ? SEGC[S.col][1] : ""; cap.hidden = !SEGV[S.col]; }
  Object.keys(SEGC).forEach(function(k){ var cls = !!SEGV[k], full = SEGC[k][1], lab = cls ? full.split(" · ")[0] : full, x = el("button", "lbtn sc" + (S.col === k ? " on" : ""), esc0(lab)); x.title = full; x.style.padding = "9px 3px"; x.style.textAlign = "center"; x.style.fontSize = cls ? "9.5px" : "11.5px"; x.style.lineHeight = "1.15"; x.style.overflow = "hidden"; x.style.minWidth = "0"; x.style.borderLeft = "8px solid " + SEGC[k][0]; if (cls) { x.style.background = SEGV[k].bg; x.style.color = SEGV[k].fg; x.style.borderLeft = "6px solid " + SEGV[k].fg; x.style.letterSpacing = "-.2px"; x.style.fontWeight = "700"; } x.onclick = function(){ S.col = k; card.querySelectorAll(".sc").forEach(function(y){ y.classList.remove("on"); }); x.classList.add("on"); capUpd(); upd(); }; (cls ? cr2 : cr).appendChild(x); });
  capUpd();
  var cv = el("canvas", "mcv"); cv.style.maxWidth = "520px"; cv.style.touchAction = "pan-y"; cv.style.cursor = "pointer"; card.appendChild(cv);
  var i = inp("display:block;margin:12px 0;width:220px;font:600 22px/1.2 inherit;font-family:inherit;letter-spacing:.12em;text-transform:uppercase"); i.type = "text"; i.value = S.t; i.maxLength = 8; i.oninput = function(){ S.t = i.value; S.man = null; mb.hidden = true; upd(); };
  card.appendChild(i);
  var mb = el("button", "lbtn", "↺ " + L("Zurück zur Texteingabe", "Retour à la saisie")); mb.hidden = !S.man; mb.onclick = function(){ S.man = null; mb.hidden = true; upd(); }; card.appendChild(mb);
  card.appendChild(el("p", "lmut", L("Tippe Zeichen, z. B. 12:34 (der Doppelpunkt schaltet die Mitte ein), -.5 oder HELP – oder tippe direkt auf einzelne Segmente im Bild, um sie an/aus zu schalten. Möglich: Ziffern, - _ und die Buchstaben A B C D E F H L N O P R S T U.", "Tape des caractères, ex. 12:34 (les deux-points allument le milieu), -.5 ou HELP – ou touche directement des segments pour les allumer/éteindre. Possible : chiffres, - _ et les lettres A B C D E F H L N O P R S T U.")));
  var t0 = null;
  cv.onpointerdown = function(e){ t0 = { x: e.clientX, y: e.clientY, t: Date.now() }; };
  cv.onpointercancel = function(){ t0 = null; };
  cv.onpointerup = function(e){ if (!t0) return; var m = Math.abs(e.clientX - t0.x) + Math.abs(e.clientY - t0.y), dt = Date.now() - t0.t; t0 = null; if (m > 10 || dt > 600) return;
    var r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * cv.width, y = (e.clientY - r.top) / r.height * cv.height, c = cv.getContext("2d");
    for (var dg = 0; dg < 4; dg++) { var o = segHit(dg), P = segPaths(o.ox, o.oy, SEGV[S.col] || null), bit = -1;
      for (var s = 0; s < 7; s++) if (c.isPointInPath(P[s], x, y)) { bit = s; break; }
      if (bit < 0) { var dx = dg === 1 ? o.ox + 120 : o.ox + 118; if ((dg === 1 && (Math.hypot(x - dx, y - (o.oy + 70)) < 16 || Math.hypot(x - dx, y - (o.oy + 150)) < 16)) || (dg !== 1 && Math.hypot(x - dx, y - (o.oy + 194)) < 16)) bit = 7; }
      if (bit >= 0) { S.man = (S.man || segData(S.t)).slice(); S.man[dg] ^= 1 << bit; mb.hidden = false; upd(); return; } } };
  return { paint: function(){ paintSeg(cv, S); } };
}

/* ----- Anschluss-Infos ----- */
function pinsFor(d, b){
  var P = BP(b), v5 = P.v5, o = { t: [], w: [] }, spiPins = P.fam === "pi" ? ", DC = GPIO 25, RST = GPIO 27" : "";
  if (d.grp === "lcd") { o.t.push("I²C-Backpack (PCF8574): " + P.i2c, "VCC = 5 V, GND = GND, Adresse meist 0x27 (oder 0x3F)"); if (!v5) o.w.push(L("Das LCD braucht 5 V, aber der I²C-Bus von " + BNAME[b] + " ist 3,3 V. Pegelwandler nutzen oder die Pull-ups des Backpacks prüfen, sonst kann der Pin Schaden nehmen.", "Le LCD veut 5 V mais l’I²C de " + BNAME[b] + " est en 3,3 V. Utilise un convertisseur de niveau, sinon risque pour la broche.")); }
  else if (d.ctrl === "SSD1306" || d.ctrl === "SH1106") { o.t.push("I²C: " + P.i2c, "VCC = 3,3 V (oder 5 V je nach Modul), Adresse meist 0x3C"); if (P.fam === "avr" && d.h >= 64) o.w.push(L("128×64 braucht im Uno/Nano 1 KB RAM von nur 2 KB – knapp, aber machbar.", "128×64 utilise 1 Ko des 2 Ko de RAM de l’Uno/Nano – juste, mais possible.")); }
  else if (d.ctrl === "PCD8544") { o.t.push(P.fam === "pi" ? "SPI: " + P.spi + spiPins : "CLK, DIN, DC, CE, RST = " + P.nokia, "VCC = 3,3 V (Display), Hintergrundlicht über 330 Ω"); if (v5) o.w.push(L("Das Nokia-Display verträgt nur 3,3 V an den Datenpins. Am 5-V-Board: Spannungsteiler (z. B. 10 kΩ + 20 kΩ) oder Pegelwandler.", "L’écran Nokia ne supporte que 3,3 V sur les données. Sur une carte 5 V : diviseur de tension ou convertisseur de niveau.")); }
  else if (d.ctrl === "CO5300") { o.t.push("QSPI: CS = GPIO 12, CLK = GPIO 38, D0–D3 = GPIO 4 / 5 / 6 / 7, RESET = GPIO 39", "I²C (Touch): SDA = GPIO 15, SCL = GPIO 14"); o.w.push(L("Das AMOLED gibt es als fertiges Waveshare-Board (ESP32-S3-Touch-AMOLED-1.75). Pins und Treiber (CO5300) stammen aus der Waveshare-/ESPHome-Doku, ich konnte den Code nicht an echter Hardware testen. Falls das Bild verschoben ist, die vier Offset-Zahlen im Code (6, 0, 0, 0) laut Waveshare-Beispiel anpassen.", "Carte Waveshare ESP32-S3-Touch-AMOLED-1.75. Broches et pilote (CO5300) selon la doc Waveshare/ESPHome ; code non testé sur le matériel. Si l’image est décalée, adapte les 4 offsets (6, 0, 0, 0).")); if (b !== "esp32") o.w.push(L("Dieses Display läuft nur auf dem ESP32-S3 (Waveshare-Board) – wähle oben „ESP32“.", "Cet écran ne fonctionne qu’avec l’ESP32-S3 (carte Waveshare) – choisis « ESP32 ».")); }
  else if (d.grp === "color") { o.t.push("CS = " + P.cs + ", DC = " + P.dc + ", RST = " + P.rst + ", " + P.spi, "VCC = 3,3 V, LED/BL = 3,3 V"); if (v5) o.w.push(L("TFTs sind 3,3-V-Geräte. Am 5-V-Board brauchst du Pegelwandler oder Vorwiderstände an den Datenleitungen.", "Les TFT sont en 3,3 V. Sur une carte 5 V il faut un convertisseur ou des résistances sur les lignes de données.")); }
  else if (d.ctrl === "MAX7219") o.t.push(P.fam === "pi" ? "SPI: " + P.spi : "DIN, CLK, CS = " + P.max, "VCC = 5 V, GND = GND");
  else if (d.ctrl === "TM1637") o.t.push("CLK = " + P.tm[0] + ", DIO = " + P.tm[1], "VCC = 5 V (3,3 V geht oft auch)");
  return o;
}
var LIBN = { lcd: ["LiquidCrystal I2C (Frank de Brabander)"], ssd1306: ["Adafruit SSD1306", "Adafruit GFX Library"], sh1106: ["U8g2 (olikraus)"], pcd8544: ["Adafruit PCD8544 Nokia 5110 LCD library", "Adafruit GFX Library"], st7735: ["Adafruit ST7735 and ST7789 Library", "Adafruit GFX Library"], st7789: ["Adafruit ST7735 and ST7789 Library", "Adafruit GFX Library"], ili9341: ["Adafruit ILI9341", "Adafruit GFX Library"], ssd1351: ["Adafruit SSD1351 library", "Adafruit GFX Library"], gc9a01: ["Adafruit GC9A01A", "Adafruit GFX Library"], co5300: ["GFX Library for Arduino (moononournation)"], max7219: ["LedControl (Eberhard Fahle)"], tm1637: ["TM1637 (Avishay Orpaz)"] };
var LIBS = { lcd: "LiquidCrystal_I2C", ssd1306: "Adafruit SSD1306 + Adafruit GFX", sh1106: "U8g2", pcd8544: "Adafruit PCD8544 + Adafruit GFX", st7735: "Adafruit ST7735 + Adafruit GFX", st7789: "Adafruit ST7789 + Adafruit GFX", ili9341: "Adafruit ILI9341 + Adafruit GFX", max7219: "LedControl", tm1637: "TM1637 (avishorp)", ssd1351: "Adafruit SSD1351 + Adafruit GFX", gc9a01: "Adafruit GC9A01A + Adafruit GFX", co5300: "GFX Library for Arduino" };
var PYLIBS = { lcd: "RPLCD smbus2", ssd1306: "luma.oled", sh1106: "luma.oled", pcd8544: "luma.lcd", st7735: "luma.lcd", st7789: "luma.lcd", ili9341: "luma.lcd", max7219: "luma.led_matrix", tm1637: "raspberrypi-tm1637", ssd1351: "luma.oled", ili9488: "luma.lcd" };
function libOf(d){ return d.grp === "lcd" ? "lcd" : d.grp === "seg" ? "tm1637" : d.ctrl.toLowerCase(); }
function sizeBytes(d, S){ if (d.grp === "color") return d.w * d.h * 2; if (d.grp === "mono") return Math.ceil(d.w / 8) * d.h; return 0; }
function coreNote(b){ return b === "esp32" ? "// Board in der Arduino IDE: ESP32 (Boardverwalter „esp32“ von Espressif)\n" : b === "esp8266" ? "// Board in der Arduino IDE: NodeMCU / LOLIN D1 mini (Boardverwalter „esp8266“)\n" : b === "pico" ? "// Board in der Arduino IDE: Raspberry Pi Pico (Boardverwalter „Raspberry Pi Pico/RP2040“ von Earle Philhower)\n" : b === "mega" ? "// Board in der Arduino IDE: Arduino Mega 2560\n" : b === "nano" ? "// Board in der Arduino IDE: Arduino Nano\n" : ""; }

/* ----- Code-Erzeugung ----- */
function genCode(d, S, b){
  var py = b === "pi", P = BP(b), t = "", ext = py ? "py" : "ino";
  var head = (py ? "#!/usr/bin/env python3\n# " : "// ") + "Oratio Lab – " + d.n + " · " + BNAME[b] + "\n" + (py ? "" : coreNote(b));
  var cm = py ? "# " : "// ";
  if (d.grp === "lcd") {
    var used = {}, lines = [], bk = lcdBank(S);
    for (var r = 0; r < d.rows; r++) { var segs = [], cur = ""; S.cells[r].join("|"); var rowCells = S.cells[r].slice(), last = rowCells.length; while (last > 0 && rowCells[last - 1] === " ") last--; rowCells = rowCells.slice(0, last);
      rowCells.forEach(function(c){ if (typeof c === "object") { if (cur) segs.push({ s: cur }); cur = ""; var ix = Math.min(7, bk.keys.indexOf(c.g.join(","))); segs.push({ c: ix }); used[ix] = bk.bank[ix]; } else cur += c; }); if (cur) segs.push({ s: cur }); lines.push(segs); }
    if (!py) {
      t = head + "// Bibliothek: LiquidCrystal_I2C (Bibliotheksverwalter)\n#include <Wire.h>\n#include <LiquidCrystal_I2C.h>\n\nLiquidCrystal_I2C lcd(0x27, " + d.cols + ", " + d.rows + ");   // Adresse 0x27 oder 0x3F\n\n";
      Object.keys(used).forEach(function(k){ t += "byte zeichen" + k + "[8] = { " + used[k].map(function(v){ return "0b" + ("00000" + v.toString(2)).slice(-5); }).join(", ") + " };\n"; });
      t += "\nvoid setup() {\n" + P.begin + "  lcd.init();\n  lcd.backlight();\n";
      Object.keys(used).forEach(function(k){ t += "  lcd.createChar(" + k + ", zeichen" + k + ");\n"; });
      lines.forEach(function(sg, r2){ if (!sg.length) return; t += "  lcd.setCursor(0, " + r2 + ");\n"; sg.forEach(function(x){ t += x.s !== undefined ? '  lcd.print("' + cstr(x.s) + '");\n' : "  lcd.write(byte(" + x.c + "));\n"; }); });
      t += "}\n\nvoid loop() {\n}\n";
    } else {
      t = head + "# Installieren: pip install RPLCD smbus2   (I²C aktivieren nicht vergessen)\nfrom RPLCD.i2c import CharLCD\n\nlcd = CharLCD('PCF8574', 0x27, cols=" + d.cols + ", rows=" + d.rows + ")   # Adresse 0x27 oder 0x3F\n\n";
      Object.keys(used).forEach(function(k){ t += "lcd.create_char(" + k + ", (" + used[k].map(function(v){ return "0b" + ("00000" + v.toString(2)).slice(-5); }).join(", ") + "))\n"; });
      lines.forEach(function(sg, r2){ if (!sg.length) return; t += "lcd.cursor_pos = (" + r2 + ", 0)\nlcd.write_string(\"" + sg.map(function(x){ return x.s !== undefined ? cstr(x.s) : "\\x0" + x.c; }).join("") + "\")\n"; });
    }
    return { txt: t, ext: ext };
  }
  if (d.grp === "seg") {
    var dt = (S.man || segData(S.t)), arr = dt.map(function(v){ return hx(v, 2); }).join(", ");
    if (!py) t = head + "// Bibliothek: TM1637 von Avishay Orpaz (Bibliotheksverwalter)\n#include <TM1637Display.h>\n\n#define CLK " + P.tm[0] + "\n#define DIO " + P.tm[1] + "\nTM1637Display display(CLK, DIO);\n\n// Segmente: Bit0 = a (oben) ... Bit6 = g (Mitte), Bit7 = Punkt/Doppelpunkt\nconst uint8_t daten[] = { " + arr + " };\n\nvoid setup() {\n  display.setBrightness(7);   // 0 bis 7\n  display.setSegments(daten);\n}\n\nvoid loop() {\n}\n";
    else t = head + "# Installieren: pip install raspberrypi-tm1637\nimport tm1637\n\ntm = tm1637.TM1637(clk=" + P.tm[0] + ", dio=" + P.tm[1] + ")\ntm.brightness(7)   # 0 bis 7\n# Segmente: Bit0 = a (oben) ... Bit6 = g (Mitte), Bit7 = Punkt/Doppelpunkt\ndaten = [" + arr + "]\ntm.write(daten)\n";
    return { txt: t, ext: ext };
  }
  var W = d.w, H = d.h, ctrl = d.ctrl, col = d.grp === "color", objs = S.objs, bu = baseUsed(S), comp = composite(d, S);
  function pyc(o){ if (!col) return "\"white\""; var n = hexc(o.c); return "(" + ((n >> 16) & 255) + ", " + ((n >> 8) & 255) + ", " + (n & 255) + ")"; }
  if (py) {
    var dev = { SSD1306: "from luma.core.interface.serial import i2c\nfrom luma.oled.device import ssd1306\nserial = i2c(port=1, address=0x3C)\ndevice = ssd1306(serial, width=" + W + ", height=" + H + ")", SH1106: "from luma.core.interface.serial import i2c\nfrom luma.oled.device import sh1106\nserial = i2c(port=1, address=0x3C)\ndevice = sh1106(serial)", PCD8544: "from luma.core.interface.serial import spi\nfrom luma.lcd.device import pcd8544\nserial = spi(port=0, device=0, gpio_DC=25, gpio_RST=27)\ndevice = pcd8544(serial)", ST7735: "from luma.core.interface.serial import spi\nfrom luma.lcd.device import st7735\nserial = spi(port=0, device=0, gpio_DC=25, gpio_RST=27)\ndevice = st7735(serial, width=128, height=160)", ST7789: "from luma.core.interface.serial import spi\nfrom luma.lcd.device import st7789\nserial = spi(port=0, device=0, gpio_DC=25, gpio_RST=27)\ndevice = st7789(serial, width=" + W + ", height=" + H + (W === 135 ? ", h_offset=52, v_offset=40" : "") + ")   # 135×240: Offsets je nach Modul ändern", SSD1351: "from luma.core.interface.serial import spi\nfrom luma.oled.device import ssd1351\nserial = spi(port=0, device=0, gpio_DC=25, gpio_RST=27)\ndevice = ssd1351(serial)", ILI9341: "from luma.core.interface.serial import spi\nfrom luma.lcd.device import ili9341\nserial = spi(port=0, device=0, gpio_DC=25, gpio_RST=27)\ndevice = ili9341(serial, width=240, height=320)", MAX7219: "from luma.core.interface.serial import spi, noop\nfrom luma.led_matrix.device import max7219\nserial = spi(port=0, device=0, gpio=noop())\ndevice = max7219(serial, cascaded=" + (d.mods || 1) + ", block_orientation=0)   # bei gedrehter Anzeige: 90 / -90" }[ctrl];
    if (!dev) return { txt: head + "# Für dieses Display gibt es keine passende Python-Bibliothek für den Raspberry Pi.\n# Nimm ein Arduino-Board (z. B. ESP32) – wähle oben ein anderes Board.\n", ext: ext };
    t = head + "# Installieren: pip install " + PYLIBS[libOf(d)] + "\nimport time\nfrom PIL import Image, ImageDraw, ImageFont\n" + dev + "\n\n";
    function rowsOf(B){ var rs = []; for (var y = 0; y < B.h; y++) { var s2 = ""; for (var x = 0; x < B.w; x++) s2 += B.d[y * B.w + x] ? "#" : "."; rs.push('    "' + s2 + '"'); } return rs.join(",\n"); }
    if (ctrl === "MAX7219") {
      t += "# '#' = Pixel an, '.' = Pixel aus\nBILD = [\n" + rowsOf(comp) + "\n]\n\nimg = Image.new(\"1\", (" + W + ", " + H + "))\nfor y, zeile in enumerate(BILD):\n    for x, c in enumerate(zeile):\n        if c == \"#\":\n            img.putpixel((x, y), 1)\n";
    } else {
      if (col) t += (bu ? cm + "Speichere dein Bild mit \"Als PNG speichern (1:1)\" unter bild.png neben dieses Skript.\nimg = Image.open(\"bild.png\").convert(\"RGB\")\n" : "img = Image.new(\"RGB\", (" + W + ", " + H + "), (" + ((hexc(S.bgc || "#000000") >> 16) & 255) + ", " + ((hexc(S.bgc || "#000000") >> 8) & 255) + ", " + (hexc(S.bgc || "#000000") & 255) + "))\n");
      else if (bu) t += "# '#' = Pixel an, '.' = Pixel aus (Freihand-Ebene / Bild)\nBILD = [\n" + rowsOf(S.B) + "\n]\n\nimg = Image.new(\"1\", (" + W + ", " + H + "))\nfor y, zeile in enumerate(BILD):\n    for x, c in enumerate(zeile):\n        if c == \"#\":\n            img.putpixel((x, y), 1)\n";
      else t += "img = Image.new(\"1\", (" + W + ", " + H + "))\n";
      t += "draw = ImageDraw.Draw(img)\n";
      if (objs.some(function(o){ return o.k === "icon"; })) t += "\ndef symbol(x0, y0, zeilen, s, farbe):   # zeichnet ein Punktmuster, jeder Punkt s × s Pixel\n    for y, z in enumerate(zeilen):\n        for x, c in enumerate(z):\n            if c == \"#\":\n                draw.rectangle((x0 + x * s, y0 + y * s, x0 + x * s + s - 1, y0 + y * s + s - 1), fill=farbe)\n";
      t += "\n";
      objs.forEach(function(o){ var c = pyc(o), f = o.fill ? c : "None";
        if (o.k === "text") t += "draw.text((" + o.x + ", " + o.y + "), \"" + cstr(o.t) + "\", fill=" + c + ", font=" + (o.s > 1 ? "ImageFont.load_default(size=" + (8 * o.s) + ")" : "ImageFont.load_default()") + ")\n";
        else if (o.k === "rect") t += "draw.rectangle((" + o.x + ", " + o.y + ", " + (o.x + o.w - 1) + ", " + (o.y + o.h - 1) + "), outline=" + c + ", fill=" + f + ")\n";
        else if (o.k === "circle") t += "draw.ellipse((" + o.x + ", " + o.y + ", " + (o.x + o.d - 1) + ", " + (o.y + o.d - 1) + "), outline=" + c + ", fill=" + f + ")\n";
        else if (o.k === "tri") { var p = triPts(o); t += "draw.polygon([(" + p[0][0] + ", " + p[0][1] + "), (" + p[1][0] + ", " + p[1][1] + "), (" + p[2][0] + ", " + p[2][1] + ")], outline=" + c + ", fill=" + f + ")\n"; }
        else if (o.k === "line") t += "draw.line((" + o.x + ", " + o.y + ", " + o.x2 + ", " + o.y2 + "), fill=" + c + ")\n";
        else if (o.k === "icon") t += "symbol(" + o.x + ", " + o.y + ", [" + ICONS[o.n][2].map(function(v){ return "\"" + ("00000" + v.toString(2)).slice(-5).replace(/1/g, "#").replace(/0/g, ".") + "\""; }).join(", ") + "], " + o.s + ", " + c + ")   # " + ICONS[o.n][0] + "\n"; });
    }
    t += "\ndevice.display(img)\n\ntry:\n    while True:\n        time.sleep(1)\nexcept KeyboardInterrupt:\n    pass\n";
    return { txt: t, ext: ext };
  }
  var pins = P.cs;
  if (ctrl === "MAX7219") {
    var pk = packMono(comp, false), n = d.mods;
    t = head + "// Bibliothek: LedControl (Bibliotheksverwalter)\n#include <LedControl.h>\n\nLedControl lc = LedControl(" + P.max + ", " + n + ");   // DIN, CLK, CS, Anzahl Module\n\n// Pro Zeile ein Byte (Bit7 = linke Spalte). " + (n > 1 ? "Je Zeile " + n + " Bytes: Modul 0 = das am Eingang (DIN).\n" : "\n") + "const byte bild[" + H + "][" + n + "] = {\n" + (function(){ var o = []; for (var y2 = 0; y2 < H; y2++) o.push("  { " + pk.bytes.slice(y2 * pk.bw, y2 * pk.bw + pk.bw).map(function(v){ return hx(v, 2); }).join(", ") + " }"); return o.join(",\n"); })() + "\n};\n\nvoid setup() {\n  for (int m = 0; m < " + n + "; m++) {\n    lc.shutdown(m, false);\n    lc.setIntensity(m, 8);   // 0 bis 15\n    lc.clearDisplay(m);\n  }\n  for (int y = 0; y < 8; y++)\n    for (int m = 0; m < " + n + "; m++)\n      lc.setRow(m, y, bild[y][m]);   // wenn gespiegelt: Module oder Bits tauschen\n}\n\nvoid loop() {\n}\n";
    return { txt: t, ext: ext };
  }
  var tftpins = "#define TFT_CS  " + P.cs + "\n#define TFT_DC  " + P.dc + "\n#define TFT_RST " + P.rst + "\n";
  var inc = { SSD1351: "#include <SPI.h>\n#include <Adafruit_GFX.h>\n#include <Adafruit_SSD1351.h>\n\n" + tftpins + "Adafruit_SSD1351 tft = Adafruit_SSD1351(128, 128, &SPI, TFT_CS, TFT_DC, TFT_RST);\n", GC9A01: "#include <SPI.h>\n#include <Adafruit_GFX.h>\n#include <Adafruit_GC9A01A.h>\n\n" + tftpins + "Adafruit_GC9A01A tft(TFT_CS, TFT_DC, TFT_RST);\n", CO5300: "#include <Arduino_GFX_Library.h>\n\n// QSPI-Anschluss laut Waveshare ESP32-S3-Touch-AMOLED-1.75\nArduino_DataBus *bus = new Arduino_ESP32QSPI(12 /* CS */, 38 /* SCK */, 4 /* D0 */, 5 /* D1 */, 6 /* D2 */, 7 /* D3 */);\n// Treiber CO5300, 466 x 466 Pixel; die vier letzten Zahlen sind Bild-Offsets (laut Waveshare-Beispiel)\nArduino_GFX *gfx = new Arduino_CO5300(bus, 39 /* RESET */, 0 /* Drehung */, 466, 466, 6, 0, 0, 0);\n", SSD1306: "#include <SPI.h>\n#include <Wire.h>\n#include <Adafruit_GFX.h>\n#include <Adafruit_SSD1306.h>\n\nAdafruit_SSD1306 display(" + W + ", " + H + ", &Wire, -1);\n", SH1106: "#include <U8g2lib.h>\n\nU8G2_SH1106_128X64_NONAME_F_HW_I2C u8g2(U8G2_R0, U8X8_PIN_NONE);\n", PCD8544: "#include <SPI.h>\n#include <Adafruit_GFX.h>\n#include <Adafruit_PCD8544.h>\n\n// CLK, DIN, DC, CE, RST\nAdafruit_PCD8544 display = Adafruit_PCD8544(" + P.nokia + ");\n", ST7735: "#include <SPI.h>\n#include <Adafruit_GFX.h>\n#include <Adafruit_ST7735.h>\n\n" + tftpins + "Adafruit_ST7735 tft = Adafruit_ST7735(TFT_CS, TFT_DC, TFT_RST);\n", ST7789: "#include <SPI.h>\n#include <Adafruit_GFX.h>\n#include <Adafruit_ST7789.h>\n\n" + tftpins + "Adafruit_ST7789 tft = Adafruit_ST7789(TFT_CS, TFT_DC, TFT_RST);\n", ILI9341: "#include <SPI.h>\n#include <Adafruit_GFX.h>\n#include <Adafruit_ILI9341.h>\n\n" + tftpins + "Adafruit_ILI9341 tft = Adafruit_ILI9341(TFT_CS, TFT_DC, TFT_RST);\n" }[ctrl];
  var libn = { SSD1351: "Adafruit SSD1351 library und Adafruit GFX Library", GC9A01: "Adafruit GC9A01A und Adafruit GFX Library", CO5300: "GFX Library for Arduino", SSD1306: "Adafruit SSD1306 und Adafruit GFX", SH1106: "U8g2", PCD8544: "Adafruit PCD8544 und Adafruit GFX", ST7735: "Adafruit ST7735 und Adafruit GFX", ST7789: "Adafruit ST7789 und Adafruit GFX", ILI9341: "Adafruit ILI9341 und Adafruit GFX" }[ctrl];
  libn = (LIBN[ctrl.toLowerCase()] || []).join(" + ") || libn;
  var u8 = ctrl === "SH1106", g = u8 ? "u8g2" : ctrl === "CO5300" ? "gfx" : col ? "tft" : "display", dot = ctrl === "CO5300" ? "->" : ".", white = ctrl === "PCD8544" ? "BLACK" : "SSD1306_WHITE";
  function C(o){ return col ? hx(rgb565(hexc(o.c)), 4) : white; }
  t = head + "// Bibliotheken (Bibliotheksverwalter): " + libn + "\n" + inc + "\n";
  // Bitmaps
  if (bu) { if (col) { var vals = []; for (var q = 0; q < S.B.d.length; q++) vals.push(rgb565(S.B.d[q] || hexc(S.bgc || "#000000"))); t += "const uint16_t bild[" + (W * H) + "] PROGMEM = {   // Freihand-Ebene / Bild\n" + carr(vals, 16, 4) + "\n};\n\n"; } else { var pk2 = packMono(S.B, u8); t += "const unsigned char bild[] PROGMEM = {   // Freihand-Ebene / Bild, " + pk2.bytes.length + " Bytes\n" + carr(pk2.bytes, 16, 2) + "\n};\n\n"; } }
  objs.forEach(function(o, i){ if (o.k === "icon") { var ib = iconBitmap(o), pk3 = packMono(ib, u8); t += "const unsigned char symbol" + i + "[] PROGMEM = {   // " + ICONS[o.n][0] + ", " + ib.w + " × " + ib.h + "\n" + carr(pk3.bytes, 16, 2) + "\n};\n\n"; } });
  var init = "";
  if (ctrl === "SSD1306") init = "  if (!display.begin(SSD1306_SWITCHCAPVCC, 0x3C)) {\n    Serial.println(F(\"SSD1306 nicht gefunden\"));\n    for (;;);\n  }\n  display.clearDisplay();\n";
  else if (ctrl === "PCD8544") init = "  display.begin();\n  display.setContrast(50);   // 40 bis 60 ausprobieren\n  display.clearDisplay();\n";
  else if (u8) init = "  u8g2.begin();\n  u8g2.clearBuffer();\n";
  else if (ctrl === "ST7735") init = "  tft.initR(INITR_BLACKTAB);   // je nach Display: INITR_GREENTAB / INITR_REDTAB\n  tft.fillScreen(" + hx(rgb565(hexc(S.bgc || "#000000")), 4) + ");\n";
  else if (ctrl === "ST7789") init = "  tft.init(" + W + ", " + H + ");\n  tft.fillScreen(" + hx(rgb565(hexc(S.bgc || "#000000")), 4) + ");\n";
  else if (ctrl === "CO5300") init = "  gfx->begin();\n  gfx->fillScreen(" + hx(rgb565(hexc(S.bgc || "#000000")), 4) + ");\n";
  else init = "  tft.begin();\n  tft.fillScreen(" + hx(rgb565(hexc(S.bgc || "#000000")), 4) + ");\n";
  var body = "";
  if (bu) body += u8 ? "  u8g2.drawXBM(0, 0, " + W + ", " + H + ", bild);\n" : col ? "  " + g + dot + (ctrl === "CO5300" ? "draw16bitRGBBitmap" : "drawRGBBitmap") + "(0, 0, bild, " + W + ", " + H + ");\n" : "  display.drawBitmap(0, 0, bild, " + W + ", " + H + ", " + white + ");\n";
  objs.forEach(function(o, i){
    var cc = C(o);
    if (o.k === "text") {
      if (u8) { var fnt = o.s <= 1 ? "u8g2_font_6x10_tr" : o.s === 2 ? "u8g2_font_10x20_tr" : "u8g2_font_logisoso24_tr", asc = o.s <= 1 ? 8 : o.s === 2 ? 16 : 24; body += "  u8g2.setFont(" + fnt + ");\n  u8g2.drawStr(" + o.x + ", " + (o.y + asc) + ", \"" + cstr(o.t) + "\");\n"; }
      else body += "  " + g + dot + "setTextSize(" + o.s + ");\n  " + g + dot + "setTextColor(" + cc + ");\n  " + g + dot + "setCursor(" + o.x + ", " + o.y + ");\n  " + g + dot + "print(\"" + cstr(o.t) + "\");\n";
    } else if (o.k === "icon") body += u8 ? "  u8g2.drawXBM(" + o.x + ", " + o.y + ", " + (5 * o.s) + ", " + (8 * o.s) + ", symbol" + i + ");   // " + ICONS[o.n][0] + "\n" : "  " + g + dot + "drawBitmap(" + o.x + ", " + o.y + ", symbol" + i + ", " + (5 * o.s) + ", " + (8 * o.s) + ", " + cc + ");   // " + ICONS[o.n][0] + "\n";
    else if (o.k === "rect") body += u8 ? "  u8g2." + (o.fill ? "drawBox" : "drawFrame") + "(" + o.x + ", " + o.y + ", " + o.w + ", " + o.h + ");\n" : "  " + g + dot + "" + (o.fill ? "fillRect" : "drawRect") + "(" + o.x + ", " + o.y + ", " + o.w + ", " + o.h + ", " + cc + ");\n";
    else if (o.k === "circle") { var rr = Math.floor(o.d / 2); body += u8 ? "  u8g2." + (o.fill ? "drawDisc" : "drawCircle") + "(" + (o.x + rr) + ", " + (o.y + rr) + ", " + rr + ");\n" : "  " + g + dot + "" + (o.fill ? "fillCircle" : "drawCircle") + "(" + (o.x + rr) + ", " + (o.y + rr) + ", " + rr + ", " + cc + ");\n"; }
    else if (o.k === "tri") { var p = triPts(o), a = p[0][0] + ", " + p[0][1] + ", " + p[1][0] + ", " + p[1][1] + ", " + p[2][0] + ", " + p[2][1];
      if (u8) body += o.fill ? "  u8g2.drawTriangle(" + a + ");\n" : "  u8g2.drawLine(" + p[0][0] + ", " + p[0][1] + ", " + p[1][0] + ", " + p[1][1] + ");\n  u8g2.drawLine(" + p[1][0] + ", " + p[1][1] + ", " + p[2][0] + ", " + p[2][1] + ");\n  u8g2.drawLine(" + p[2][0] + ", " + p[2][1] + ", " + p[0][0] + ", " + p[0][1] + ");\n";
      else body += "  " + g + dot + "" + (o.fill ? "fillTriangle" : "drawTriangle") + "(" + a + ", " + cc + ");\n"; }
    else if (o.k === "line") body += u8 ? "  u8g2.drawLine(" + o.x + ", " + o.y + ", " + o.x2 + ", " + o.y2 + ");\n" : "  " + g + dot + "drawLine(" + o.x + ", " + o.y + ", " + o.x2 + ", " + o.y2 + ", " + cc + ");\n";
  });
  var send = u8 ? "  u8g2.sendBuffer();\n" : (!col ? "  display.display();\n" : "");
  t += "void setup() {\n" + (ctrl === "SSD1306" ? "  Serial.begin(115200);\n" : "") + (ctrl === "SSD1306" || u8 ? P.begin : "") + init + body + send + "}\n\nvoid loop() {\n}\n";
  return { txt: t, ext: ext };
}


/* ----- Erklärung zum Code (Zeile für Zeile) ----- */
var XR_CPP = [
  [/^#include <Wire\.h>/, "Bibliothek für I²C – die Zwei-Draht-Verbindung (SDA/SCL) zum Display.", "Bibliothèque I²C – liaison à deux fils (SDA/SCL) avec l’écran."],
  [/^#include <SPI\.h>/, "Bibliothek für SPI – die schnelle Verbindung (Takt, Daten, Chip-Select).", "Bibliothèque SPI – liaison rapide (horloge, données, chip-select)."],
  [/^#include <Adafruit_GFX\.h>/, "Adafruit GFX: die Zeichen-Grundlagen – Linien, Kreise, Text, Bitmaps.", "Adafruit GFX : les bases du dessin – lignes, cercles, texte, bitmaps."],
  [/^#include </, "Treiber-Bibliothek für dein Display (vorher im Bibliotheksverwalter installieren).", "Bibliothèque pilote de ton écran (à installer avant dans le gestionnaire de bibliothèques)."],
  [/^#define\s+\w+\s+\d+/, "Pin-Nummer festlegen – hier muss deine Verkabelung stehen.", "Définit un numéro de broche – doit correspondre à ton câblage."],
  [/^LiquidCrystal_I2C lcd/, "Legt das LCD-Objekt an: I²C-Adresse, Spalten, Zeilen.", "Crée l’objet LCD : adresse I²C, colonnes, lignes."],
  [/^(Adafruit_\w+ \w+\s*[(=]|U8G2_|LedControl |TM1637Display |Arduino_DataBus|Arduino_GFX \*)/, "Legt das Display-Objekt an (Größe, Pins, Bus) – damit steuerst du es später.", "Crée l’objet écran (taille, broches, bus) – tu le pilotes ensuite avec lui."],
  [/^byte zeichen\d+/, "Eigenes Zeichen: 8 Zeilen à 5 Punkte, 1 = Punkt an, 0 = aus.", "Caractère perso : 8 lignes de 5 points, 1 = allumé, 0 = éteint."],
  [/^const\s+(unsigned char|uint16_t|uint8_t|byte)\s+\w+/, "Daten im Programmspeicher: die Zahlen sind Punktmuster oder Farben (Symbole, Bild, Segmente).", "Données en mémoire programme : les nombres sont des motifs de points ou des couleurs."],
  [/^void setup\(\)/, "setup() läuft genau einmal beim Einschalten.", "setup() s’exécute une seule fois au démarrage."],
  [/^void loop\(\)/, "loop() läuft danach endlos. Hier leer – das Bild bleibt einfach stehen (statisch). Für Animationen kommt der Code hierhin.", "loop() tourne ensuite sans fin. Vide ici – l’image reste fixe. Pour animer, le code irait ici."],
  [/Serial\.begin/, "Serielle Schnittstelle für Meldungen am PC.", "Port série pour les messages sur le PC."],
  [/Serial\.println/, "Meldung im Seriellen Monitor.", "Message dans le moniteur série."],
  [/Wire\.(begin|setSDA|setSCL)/, "I²C-Pins festlegen und den Bus starten.", "Définit les broches I²C et démarre le bus."],
  [/lcd\.init\(\)/, "LCD starten.", "Démarre le LCD."],
  [/lcd\.backlight/, "Hintergrundbeleuchtung einschalten.", "Allume le rétroéclairage."],
  [/lcd\.createChar/, "Legt das eigene Zeichen im LCD-Speicher ab (Platz 0–7).", "Enregistre le caractère perso dans la mémoire du LCD (emplacement 0–7)."],
  [/lcd\.setCursor/, "Schreibposition: Spalte, Zeile (0 = erste).", "Position d’écriture : colonne, ligne (0 = première)."],
  [/lcd\.write\(byte/, "Zeigt das eigene Zeichen mit dieser Nummer an.", "Affiche le caractère perso portant ce numéro."],
  [/lcd\.print/, "Schreibt den Text ab der Schreibposition.", "Écrit le texte à partir de la position."],
  [/display\.begin\(SSD1306|display\.begin\(\)|\.initR\(|\.init\(|(tft|gfx)(\.|->)begin\(|u8g2\.begin/, "Display starten – ab hier ist es bereit.", "Démarre l’écran – il est prêt à partir d’ici."],
  [/setContrast/, "Kontrast einstellen (je nach Modul 40–60 ausprobieren).", "Règle le contraste (essaie 40–60 selon le module)."],
  [/clearDisplay|clearBuffer|fillScreen/, "Bild löschen bzw. Hintergrund füllen.", "Efface l’image ou remplit le fond."],
  [/setTextSize/, "Schriftgröße (1 = klein, 2 = doppelt …).", "Taille du texte (1 = petit, 2 = double …)."],
  [/setTextColor/, "Schriftfarbe.", "Couleur du texte."],
  [/\.setCursor/, "Position, an der der Text beginnt (x, y in Pixeln).", "Position où le texte commence (x, y en pixels)."],
  [/\.print\(/, "Schreibt den Text.", "Écrit le texte."],
  [/setFont/, "Schriftart für den folgenden Text.", "Police pour le texte suivant."],
  [/drawStr/, "Schreibt Text (y = Grundlinie der Buchstaben).", "Écrit du texte (y = ligne de base)."],
  [/drawXBM|drawBitmap|drawRGBBitmap|draw16bitRGBBitmap/, "Zeichnet ein Bitmap (Symbol/Bild) aus den Daten oben an diese Position.", "Dessine un bitmap (symbole/image) des données ci-dessus à cette position."],
  [/drawBox|fillRect|drawFrame|drawRect/, "Rechteck: x, y, Breite, Höhe.", "Rectangle : x, y, largeur, hauteur."],
  [/drawDisc|fillCircle|drawCircle/, "Kreis: Mittelpunkt x, y und Radius.", "Cercle : centre x, y et rayon."],
  [/drawTriangle|fillTriangle|drawLine/, "Dreieck bzw. Linie zwischen den angegebenen Punkten.", "Triangle ou ligne entre les points donnés."],
  [/display\.display\(\)|sendBuffer/, "Schickt das gemalte Bild an den Bildschirm – erst jetzt wird es sichtbar.", "Envoie l’image dessinée à l’écran – elle n’apparaît qu’ici."],
  [/lc\.shutdown/, "Chip aus dem Schlafmodus holen.", "Sort la puce du mode veille."],
  [/lc\.setIntensity/, "Helligkeit 0–15.", "Luminosité 0–15."],
  [/lc\.clearDisplay/, "Modul löschen.", "Efface le module."],
  [/lc\.setRow/, "Schreibt eine ganze Zeile (ein Byte = 8 Punkte).", "Écrit une ligne entière (un octet = 8 points)."],
  [/display\.setBrightness/, "Helligkeit 0–7.", "Luminosité 0–7."],
  [/display\.setSegments/, "Schaltet die vier Ziffern laut Tabelle oben.", "Allume les quatre chiffres selon le tableau ci-dessus."],
  [/^\s*for \(/, "Schleife: wiederholt den Block für jede Zeile/Modul.", "Boucle : répète le bloc pour chaque ligne/module."]
];
var XR_PY = [
  [/^import time/, "Zeit-Funktionen (für die Warteschleife am Ende).", "Fonctions de temps (pour la boucle d’attente finale)."],
  [/^from PIL import/, "Pillow: damit malst du das Bild im Speicher.", "Pillow : pour dessiner l’image en mémoire."],
  [/^from (luma|RPLCD)/, "Treiber-Bibliothek für dein Display (vorher per pip installieren).", "Bibliothèque pilote de ton écran (à installer avant avec pip)."],
  [/^import tm1637/, "Treiber für die 4-stellige Anzeige.", "Pilote de l’afficheur à 4 chiffres."],
  [/^serial = /, "Verbindung zum Display (I²C bzw. SPI inkl. Steuer-Pins).", "Liaison avec l’écran (I²C ou SPI avec broches de commande)."],
  [/^device = /, "Das Display-Objekt – damit sendest du Bilder.", "L’objet écran – tu lui envoies les images."],
  [/^lcd = CharLCD/, "Legt das LCD an: Chip, I²C-Adresse, Spalten, Zeilen.", "Crée le LCD : puce, adresse I²C, colonnes, lignes."],
  [/^lcd\.create_char/, "Speichert das eigene Zeichen (Platz 0–7).", "Enregistre le caractère perso (emplacement 0–7)."],
  [/^lcd\.cursor_pos/, "Schreibposition: (Zeile, Spalte).", "Position d’écriture : (ligne, colonne)."],
  [/^lcd\.write_string/, "Schreibt den Text; \\x00 … \\x07 sind die eigenen Zeichen.", "Écrit le texte ; \\x00 … \\x07 sont les caractères perso."],
  [/^tm = tm1637/, "Legt die Anzeige an (CLK- und DIO-Pin).", "Crée l’afficheur (broches CLK et DIO)."],
  [/^tm\.brightness/, "Helligkeit 0–7.", "Luminosité 0–7."],
  [/^daten = \[/, "Die vier Ziffern als Segment-Bytes.", "Les quatre chiffres en octets de segments."],
  [/^tm\.write/, "Schaltet die Segmente.", "Allume les segments."],
  [/^BILD = \[/, "Das Bild als Textraster: # = Pixel an, . = aus.", "L’image en grille de texte : # = allumé, . = éteint."],
  [/^for y, zeile/, "Übertrage das Textraster Pixel für Pixel ins Bild.", "Copie la grille de texte pixel par pixel dans l’image."],
  [/^img = Image\.(new|open)/, "Das Bild, in das gemalt wird.", "L’image dans laquelle on dessine."],
  [/^draw = ImageDraw/, "Zeichenwerkzeug für dieses Bild.", "Outil de dessin pour cette image."],
  [/^def symbol/, "Hilfsfunktion: malt ein Symbol aus einem Punktmuster.", "Fonction d’aide : dessine un symbole à partir d’un motif."],
  [/^symbol\(/, "Malt das Symbol an diese Position (x, y, Muster, Größe, Farbe).", "Dessine le symbole à cette position (x, y, motif, taille, couleur)."],
  [/^draw\.text/, "Text an Position (x, y).", "Texte à la position (x, y)."],
  [/^draw\.rectangle/, "Rechteck von links-oben bis rechts-unten.", "Rectangle de haut-gauche à bas-droite."],
  [/^draw\.ellipse/, "Kreis/Ellipse im angegebenen Rahmen.", "Cercle/ellipse dans le cadre indiqué."],
  [/^draw\.polygon/, "Dreieck aus drei Eckpunkten.", "Triangle à partir de trois sommets."],
  [/^draw\.line/, "Linie von Punkt zu Punkt.", "Ligne d’un point à l’autre."],
  [/^device\.display\(img\)/, "Schickt das fertige Bild auf das Display.", "Envoie l’image terminée à l’écran."],
  [/^try:/, "Programm läuft, bis du Strg+C drückst (Bild bleibt solange stehen).", "Le programme tourne jusqu’à Ctrl+C (l’image reste affichée)."]
];
function addExplain(txt, py){
  var rules = py ? XR_PY : XR_CPP, cm = py ? "# " : "// ", out = [];
  txt.split("\n").forEach(function(line){
    var t = line.trim();
    if (!t || (!py && t.indexOf("//") === 0) || (py && t.charAt(0) === "#") || /^(0x|\{ 0x|"[.#]+"|\}|\);|\];|\};)/.test(t)) { out.push(line); return; }
    for (var i = 0; i < rules.length; i++) if (rules[i][0].test(t)) { out.push(line.match(/^\s*/)[0] + cm + "▸ " + L(rules[i][1], rules[i][2])); break; }
    out.push(line);
  });
  return out.join("\n");
}
function startSteps(d, b){
  var fam2 = fam(b), pi = b === "pi", P = pinsFor(d, b), k = libOf(d), st = [];
  if (!pi) {
    var board = { uno: ["", ""], nano: ["", ""], mega: ["", ""], esp32: [L("Werkzeuge → Board → Boardverwalter: „esp32“ (Espressif) installieren, dann Board ", "Outils → Type de carte → Gestionnaire : installer « esp32 » (Espressif), puis choisir "), d.ctrl === "CO5300" ? "„ESP32S3 Dev Module“" : "„ESP32 Dev Module“"], esp8266: [L("Boardverwalter: „esp8266“ installieren, dann Board ", "Gestionnaire de cartes : installer « esp8266 », puis choisir "), "„LOLIN(WEMOS) D1 mini“"], pico: [L("Datei → Voreinstellungen → „Zusätzliche Boardverwalter-URLs“: https://github.com/earlephilhower/arduino-pico/releases/download/global/package_rp2040_index.json eintragen; dann Boardverwalter: „Raspberry Pi Pico/RP2040“ installieren und Board ", "Fichier → Préférences → « URL de gestionnaire de cartes » : ajouter https://github.com/earlephilhower/arduino-pico/releases/download/global/package_rp2040_index.json ; puis installer « Raspberry Pi Pico/RP2040 » et choisir "), "„Raspberry Pi Pico“"] }[b];
    st.push(L("Arduino IDE öffnen. ", "Ouvre l’IDE Arduino. ") + (board && board[0] ? board[0] + board[1] + L(" wählen.", ".") : L("Das Board „", "La carte « ") + BNAME[b] + L("“ ist schon dabei – unter Werkzeuge → Board auswählen.", " » est déjà incluse – choisis-la dans Outils → Type de carte.")));
    st.push(L("Bibliotheken: Werkzeuge → Bibliotheken verwalten → suchen und installieren: ", "Bibliothèques : Outils → Gérer les bibliothèques → chercher et installer : ") + "<b>" + (LIBN[k] || []).join("</b>, <b>") + "</b>.");
  } else {
    st.push(L("Auf dem Raspberry Pi im Terminal: ", "Sur le Raspberry Pi, dans le terminal : ") + "<code>sudo raspi-config</code> → Interface Options → " + (d.grp === "lcd" || d.ctrl === "SSD1306" || d.ctrl === "SH1106" ? "I2C" : d.ctrl === "TM1637" ? "—" : "SPI") + L(" einschalten, danach neu starten.", " activer, puis redémarrer."));
    st.push(L("Pakete installieren: ", "Installer les paquets : ") + "<code>pip install " + (PYLIBS[k] || "") + " pillow</code> " + L("(bei der Meldung „externally managed“ zusätzlich <code>--break-system-packages</code> anhängen).", "(en cas de « externally managed », ajouter <code>--break-system-packages</code>)."));
  }
  st.push(L("Verkabeln: ", "Câbler : ") + P.t.join(" · "));
  st.push(pi ? L("Code als Datei speichern (Knopf unten) und starten: <code>python3 oratio_" + d.id + ".py</code>. Strg+C beendet.", "Enregistre le code (bouton en bas) et lance : <code>python3 oratio_" + d.id + ".py</code>. Ctrl+C arrête.") : L("Code kopieren, in eine neue Skizze einfügen, oben Board und Port wählen, dann auf den Pfeil (Hochladen) tippen.", "Copie le code, colle-le dans un nouveau croquis, choisis carte et port, puis clique sur la flèche (Téléverser)."));
  if (pi && d.grp === "color" && baseUsed(dinit(d))) st.push(L("Für Bild/Freihand: oben „Als PNG speichern (1:1)“, die Datei als bild.png neben das Skript legen.", "Pour image/dessin : « Enregistrer en PNG (1:1) » en haut, place bild.png à côté du script."));
  if (d.grp === "lcd" || d.ctrl === "SSD1306" || d.ctrl === "SH1106") st.push(L("Bleibt das Display leer? " + (d.grp === "lcd" ? "Kontrast-Poti hinten am Backpack drehen und " : "") + (pi ? "Adresse prüfen: <code>i2cdetect -y 1</code>." : "Adresse mit dem Beispiel „Datei → Beispiele → Wire → i2c_scanner“ prüfen (0x27, 0x3F oder 0x3C)."), "Écran vide ? " + (d.grp === "lcd" ? "Tourne le potentiomètre de contraste et " : "") + (pi ? "vérifie l’adresse : <code>i2cdetect -y 1</code>." : "vérifie l’adresse avec l’exemple « Wire → i2c_scanner » (0x27, 0x3F ou 0x3C).")));
  return st;
}

/* ----- Oberfläche ----- */
MODS.disp = { show: function(b){
  dload();
  var top = el("div", "lcard"); b.appendChild(top);
  top.appendChild(el("h2", "", L("Display wählen", "Choisir un écran")));
  var chips = el("div"); top.appendChild(chips);
  var brow = el("div", "lrow"); brow.style.marginTop = "6px"; top.appendChild(el("div", "lmut", L("Dein Board:", "Ta carte :")));
  top.appendChild(brow);
  var rs = el("div", "lrow"); rs.style.marginTop = "12px"; top.appendChild(rs);
  var undoB = el("button", "lbtn", "↶ " + L("Rückgängig", "Annuler")); DD.undoBtn = undoB; rs.appendChild(undoB);
  var resB = el("button", "lbtn bad", "↺ " + L("Dieses Display zurücksetzen", "Réinitialiser cet écran")); rs.appendChild(resB);
  var resMsg = el("span", "lmut"); rs.appendChild(resMsg);
  undoB.onclick = function(){ var a = DD.undo[DD.sel]; if (!a || !a.length) return; DD.S[DD.sel] = a.pop(); undoB.hidden = !a.length; render(); };
  resB.onclick = function(){ pushUndo(); delete DD.S[DD.sel]; render(); resMsg.textContent = L("Zurückgesetzt – mit „Rückgängig“ holst du alles zurück.", "Réinitialisé – « Annuler » rend tout."); setTimeout(function(){ resMsg.textContent = ""; }, 5000); };
  var area = el("div"); area.style.marginTop = "16px"; b.appendChild(area);
  var info = el("div", "lcard"); info.style.marginTop = "16px"; b.appendChild(info);
  var cc = el("div", "lcard"); cc.style.marginTop = "16px"; b.appendChild(cc);
  var view = null, ta = null;
  ["lcd", "mono", "color", "seg"].forEach(function(g){ var gl = el("div", "lmut", GRPN[g]); gl.style.margin = "8px 0 4px"; chips.appendChild(gl); var r = el("div", "lrow"); chips.appendChild(r);
    DISPS.filter(function(x){ return x.grp === g; }).forEach(function(d){ var x = el("button", "lbtn" + (DD.sel === d.id ? " on" : ""), d.n); x.dataset.id = d.id; x.onclick = function(){ DD.sel = d.id; chips.querySelectorAll("button").forEach(function(y){ y.classList.toggle("on", y.dataset.id === d.id); }); render(); }; r.appendChild(x); }); });
  (function(){ var gl = el("div", "lmut", L("LED-Matrix (HUB75-Panel)", "Matrice LED (panneau HUB75)")); gl.style.margin = "8px 0 4px"; chips.appendChild(gl); var r = el("div", "lrow"); chips.appendChild(r);
    var x = el("button", "lbtn" + (DD.sel === "hub75" ? " on" : ""), L("LED-Matrix 64×32 (bunt, HUB75)", "Matrice LED 64×32 (couleur, HUB75)")); x.dataset.id = "hub75"; x.onclick = function(){ DD.sel = "hub75"; chips.querySelectorAll("button").forEach(function(y){ y.classList.toggle("on", y.dataset.id === "hub75"); }); render(); }; r.appendChild(x); })();
  BOARDS.forEach(function(o){ var x = el("button", "lbtn" + (DD.board === o[0] ? " on" : ""), o[1]); x.dataset.b = o[0]; x.onclick = function(){ DD.board = o[0]; brow.querySelectorAll("button").forEach(function(y){ y.classList.toggle("on", y.dataset.b === o[0]); }); updCode(); dsave(); }; brow.appendChild(x); });
  function infoPanel(){
    var d = dget(DD.sel), S = dinit(d), p = pinsFor(d, DD.board), bd = BNAME[DD.board], lib = DD.board === "pi" ? "pip install " + PYLIBS[libOf(d)] : LIBS[libOf(d)];
    info.innerHTML = "<h2>" + d.n + "</h2>";
    var rows = [[L("Controller", "Contrôleur"), d.ctrl || "HD44780 (PCF8574 I²C)"], [L("Auflösung", "Résolution"), d.grp === "lcd" ? d.cols + " × " + d.rows + " " + L("Zeichen", "caractères") + " (je 5×8 Punkte)" : d.grp === "seg" ? "4 × 7 Segmente" : d.w + " × " + d.h + " Pixel · " + (d.grp === "color" ? L("65 536 Farben (RGB565)", "65 536 couleurs (RGB565)") : L("2 Farben", "2 couleurs"))], [L("Anschluss", "Branchement") + " " + bd, p.t.join(" · ")], [L("Bibliothek", "Bibliothèque"), lib]];
    var tb = el("div"); rows.forEach(function(r){ tb.appendChild(el("p", "", "<b>" + r[0] + ":</b> " + r[1])); }); info.appendChild(tb);
    var sz = sizeBytes(d, S);
    if (sz && (d.grp === "color" || d.grp === "mono") && baseUsed(S)) { var fl = FLASH[DD.board], ok = sz <= fl * 0.9, msg = "💾 " + L("Ein ganzes Bild braucht ", "Une image complète utilise ") + (sz >= 1024 ? (sz / 1024).toFixed(1) + " KB" : sz + " Bytes");
      if (fl === Infinity) msg += L(" – auf dem Raspberry Pi kein Problem.", " – aucun souci sur le Raspberry Pi.");
      else if (ok) msg += L(" (von ca. ", " (sur env. ") + Math.round(fl / 1024) + L(" KB Programmspeicher): passt.", " Ko de mémoire programme) : ça passe.");
      else msg += L(" – das passt NICHT in den Programmspeicher (", " – ça ne tient PAS en mémoire programme (") + Math.round(fl / 1024) + " KB). " + L("Nimm ein kleineres Display oder ein größeres Board.", "Prends un écran plus petit ou une carte plus grande.");
      info.appendChild(el("p", ok ? "lmut" : "swarn", msg)); }
    else if (sz && d.grp === "color") info.appendChild(el("p", "lmut", "💾 " + L("Nur Formen und Text brauchen fast keinen Speicher. Ein ganzes Bild (Freihand/Upload) würde ", "Formes et texte n’utilisent presque pas de mémoire. Une image complète (main levée/import) utiliserait ") + (sz / 1024).toFixed(1) + " KB."));
    if (d.grp === "lcd" && lcdBank(S).bank.length > 8) info.appendChild(el("p", "swarn", "⚠️ " + L("Du nutzt mehr als 8 verschiedene eigene Zeichen – das LCD kann nur 8 gleichzeitig. Die überzähligen werden im Code durch das 8. ersetzt.", "Plus de 8 caractères différents – le LCD n’en gère que 8. Les surplus sont remplacés par le 8e dans le code.")));
    p.w.forEach(function(w){ info.appendChild(el("p", "swarn", "⚠️ " + w)); });
    var sh = el("h3", "", "🚀 " + L("So kommst du ans Ziel", "Pour y arriver")); sh.style.cssText = "margin:14px 0 6px;font-size:16px"; info.appendChild(sh);
    var ol = el("ol"); ol.style.cssText = "margin:0;padding-left:20px;display:grid;gap:6px;font-size:14px"; startSteps(d, DD.board).forEach(function(x){ ol.appendChild(el("li", "", x)); }); info.appendChild(ol);
  }
  function render(){
    if (view && view.stop) view.stop();
    var hub = DD.sel === "hub75"; brow.hidden = hub; brow.previousSibling.hidden = hub; rs.hidden = hub; info.hidden = hub; cc.hidden = hub;
    if (hub) { area.innerHTML = ""; view = null; MODS.matrix.show(area); dsave(); return; }
    var d = dget(DD.sel), S = dinit(d); undoB.hidden = !(DD.undo[DD.sel] && DD.undo[DD.sel].length); area.innerHTML = ""; var up = function(light){ view.paint(); updCode(light); };
    view = d.grp === "lcd" ? viewLCD(area, d, S, up) : d.grp === "seg" ? viewSeg(area, d, S, up) : viewGfx(area, d, S, up);
    view.paint(); updCode(); dsave();
  }
  MODS.disp.stop = function(){ if (view && view.stop) view.stop(); };
  cc.innerHTML = "<h2>" + L("Fertiger Code", "Code prêt") + "</h2>";
  ta = el("textarea", "code"); ta.readOnly = true; ta.style.height = "300px"; cc.appendChild(ta);
  var r2 = el("div", "lrow"); r2.style.marginTop = "10px"; cc.appendChild(r2);
  var cb = el("button", "lbtn pri", L("Code kopieren", "Copier le code")); r2.appendChild(cb);
  var sb = el("button", "lbtn"); r2.appendChild(sb);
  var xb = el("button", "lbtn", "📖 " + L("Erklärung einblenden", "Afficher l’explication")); r2.appendChild(xb); var xOn = false;
  xb.onclick = function(){ xOn = !xOn; xb.textContent = xOn ? "📖 " + L("Erklärung ausblenden", "Masquer l’explication") : "📖 " + L("Erklärung einblenden", "Afficher l’explication"); xb.classList.toggle("on", xOn); updCode(); };
  var timer = null, lastExt = "ino";
  function updCode(light){
    var d = dget(DD.sel), S = dinit(d);
    var run = function(){ var o = genCode(d, S, DD.board); ta.value = xOn ? addExplain(o.txt, o.ext === "py") : o.txt; lastExt = o.ext; sb.textContent = L("Als .", "Enregistrer .") + o.ext + L(" speichern", ""); dsave(); infoPanel(); };
    if (light) { clearTimeout(timer); timer = setTimeout(run, 250); } else run();
  }
  cb.onclick = function(){ copy(ta.value, ta, function(){ cb.textContent = L("Kopiert ✓", "Copié ✓"); setTimeout(function(){ cb.textContent = L("Code kopieren", "Copier le code"); }, 1500); }); };
  sb.onclick = function(){ var d = dget(DD.sel); save("oratio_" + d.id + "." + lastExt, new Blob([ta.value], { type: "text/plain" })); };
  render();
} };


/* ---------- GAME ---------- */
var G = { seq: [], pos: 0, busy: false, run: false, ac: null, sub: "mem", alive: false };
var GC = ["#ff3b4f", "#2cd86a", "#ffc21a", "#2f8bff"];
function beep(i){ try { G.ac = G.ac || new (window.AudioContext || window.webkitAudioContext)(); var o = G.ac.createOscillator(), g = G.ac.createGain(); o.frequency.value = [330, 392, 494, 587][i]; o.type = "sine"; g.gain.value = 0.12; o.connect(g); g.connect(G.ac.destination); o.start(); setTimeout(function(){ o.stop(); }, 180); } catch(e){} }
function best(k){ return sv(k) || 0; }

/* ---------- Klang-Labor: Mikrofon-Oszilloskop, Spektrum, Stimmgerät, Signalgenerator ---------- */
MODS.klang = (function(){
  var ac, an, stream, src, osc, gain, raf = 0, mode = "mic", frozen = false, run = false, wave = "sine", freq = 440, vol = .12, tick = 0, hz = -1, tcv, fcv, el_;
  var NOTES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
  function ensure(){ if (!ac) { var AC = window.AudioContext || window.webkitAudioContext; ac = new AC(); an = ac.createAnalyser(); an.fftSize = 4096; an.smoothingTimeConstant = .6; an.minDecibels = -100; an.maxDecibels = -10; } if (ac.state === "suspended") ac.resume(); }
  function halt(){
    run = false; cancelAnimationFrame(raf);
    try { if (osc) { osc.stop(); osc.disconnect(); } } catch (e) {} osc = null;
    try { if (gain) gain.disconnect(); } catch (e) {} gain = null;
    try { if (src) src.disconnect(); } catch (e) {} src = null;
    if (stream) { stream.getTracks().forEach(function(t){ t.stop(); }); stream = null; }
  }
  function fmtHz(f){ return f >= 1000 ? (f / 1000).toFixed(2).replace(".", ",") + " kHz" : f.toFixed(f < 100 ? 1 : 0).replace(".", ",") + " Hz"; }
  function pitch(buf, sr){
    var n = buf.length, rms = 0, i, lag; for (i = 0; i < n; i++) rms += buf[i] * buf[i]; rms = Math.sqrt(rms / n); if (rms < .008) return -1;
    var minL = Math.floor(sr / 2000), maxL = Math.min(Math.floor(sr / 50), n >> 1), r = new Float32Array(maxL + 2), best = -1, bv = 0;
    for (lag = 0; lag <= maxL + 1; lag++) { var sum = 0; for (i = 0; i < n - lag; i += 1) sum += buf[i] * buf[i + lag]; r[lag] = sum; }
    var d = minL; while (d < maxL && r[d] > r[d + 1]) d++;
    for (lag = d; lag <= maxL; lag++) if (r[lag] > bv) { bv = r[lag]; best = lag; }
    if (best < 0 || bv / r[0] < .55) return -1;
    var y1 = r[best - 1], y2 = r[best], y3 = r[best + 1], a = (y1 + y3 - 2 * y2) / 2, b = (y3 - y1) / 2, sh = a ? -b / (2 * a) : 0; return sr / (best + (Math.abs(sh) < 1 ? sh : 0));
  }
  function grid(c, W, H, nx, ny){ c.fillStyle = "#050a0a"; c.fillRect(0, 0, W, H); c.strokeStyle = "rgba(109,255,176,.12)"; c.lineWidth = 1; c.beginPath(); for (var i = 0; i <= nx; i++) { var x = Math.round(i * W / nx) + .5; c.moveTo(x, 0); c.lineTo(x, H); } for (var j = 0; j <= ny; j++) { var y = Math.round(j * H / ny) + .5; c.moveTo(0, y); c.lineTo(W, y); } c.stroke(); }
  function size(cv){ var dpr = Math.min(2, window.devicePixelRatio || 1), W = cv.clientWidth || 600, H = cv.clientHeight || 180; if (cv.width !== Math.round(W * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); } var c = cv.getContext("2d"); c.setTransform(dpr, 0, 0, dpr, 0, 0); return [c, W, H]; }
  function draw(){
    raf = requestAnimationFrame(draw); if (!an || frozen) return;
    var N = an.fftSize, buf = new Float32Array(N); an.getFloatTimeDomainData(buf); var sr = ac.sampleRate;
    if ((tick++ % 3) === 0) hz = pitch(buf.subarray(0, 2048), sr);
    var t = size(tcv), c = t[0], W = t[1], H = t[2]; grid(c, W, H, 10, 4);
    var st = 1; for (var i = 1; i < N / 2; i++) if (buf[i - 1] < 0 && buf[i] >= 0) { st = i; break; }
    var win = hz > 0 ? Math.max(128, Math.min(2048, Math.round(sr / hz * 3))) : 1024; win = Math.min(win, N - st - 1);
    var mx = 0.02; for (i = 0; i < win; i++) mx = Math.max(mx, Math.abs(buf[st + i])); var sc = (H / 2 - 8) / Math.max(mx, .05);
    c.strokeStyle = "#6dffb0"; c.shadowColor = "#6dffb0"; c.shadowBlur = 6; c.lineWidth = 2; c.lineJoin = "round"; c.beginPath();
    for (i = 0; i < win; i++) { var x = i / (win - 1) * W, y = H / 2 - buf[st + i] * sc; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); c.shadowBlur = 0;
    c.fillStyle = "rgba(200,255,225,.75)"; c.font = "600 11px Inter,system-ui,sans-serif"; c.textAlign = "right"; c.fillText((win / sr / 10 * 1000).toFixed(2).replace(".", ",") + " ms / DIV", W - 6, H - 6);
    c.textAlign = "left"; c.fillText(L("Pegel ", "Niveau ") + Math.round(mx * 100) + " %", 6, 14);
    // Spektrum
    var fd = new Float32Array(an.frequencyBinCount); an.getFloatFrequencyData(fd); var s2 = size(fcv), c2 = s2[0], W2 = s2[1], H2 = s2[2]; grid(c2, W2, H2, 3, 4);
    var f0 = 20, f1 = Math.min(20000, sr / 2), lg = Math.log(f1 / f0), bw = sr / N, pk = 0, pv = -999;
    c2.fillStyle = "rgba(61,230,255,.85)";
    for (var px = 0; px < W2; px += 2) { var fa = f0 * Math.exp(px / W2 * lg), fb = f0 * Math.exp((px + 2) / W2 * lg), ia = Math.max(1, Math.floor(fa / bw)), ib = Math.max(ia, Math.floor(fb / bw)), v = -120; for (var k = ia; k <= ib; k++) if (fd[k] > v) v = fd[k]; if (v > pv && fa > 40) { pv = v; pk = (fa + fb) / 2; }
      var h = Math.max(0, (v + 100) / 90) * H2; c2.fillRect(px, H2 - h, 1.6, h); }
    c2.fillStyle = "rgba(200,255,225,.75)"; c2.font = "600 11px Inter,system-ui,sans-serif"; c2.textAlign = "center";
    [100, 1000, 10000].forEach(function(f){ if (f < f1) { var x = Math.log(f / f0) / lg * W2; c2.fillText(f >= 1000 ? f / 1000 + " k" : f, Math.min(W2 - 14, Math.max(14, x)), H2 - 6); } });
    if (pv > -85) { var xp = Math.log(pk / f0) / lg * W2; c2.strokeStyle = "#ffb000"; c2.beginPath(); c2.moveTo(xp, 0); c2.lineTo(xp, H2); c2.stroke(); c2.fillStyle = "#ffb000"; c2.textAlign = xp > W2 - 70 ? "right" : "left"; c2.fillText(fmtHz(pk), xp + (xp > W2 - 70 ? -4 : 4), 14); }
    // Anzeige
    var f = hz > 0 ? hz : (mode === "gen" && run ? freq : -1), hzE = el_.querySelector("#klHz"), nE = el_.querySelector("#klNote"), cE = el_.querySelector("#klCent");
    if (f > 0) { var m = 12 * Math.log2(f / 440) + 69, mr = Math.round(m), cents = Math.round((m - mr) * 100); hzE.textContent = fmtHz(f); nE.textContent = NOTES[((mr % 12) + 12) % 12] + (Math.floor(mr / 12) - 1); cE.textContent = (cents >= 0 ? "+" : "") + cents + " ct"; cE.style.color = Math.abs(cents) <= 5 ? "#6dffb0" : "#ffb000"; el_.querySelector("#klNeedle").style.left = (50 + Math.max(-50, Math.min(50, cents))) + "%"; }
    else { hzE.textContent = "–"; nE.textContent = "–"; cE.textContent = ""; el_.querySelector("#klNeedle").style.left = "50%"; }
  }
  function setGen(){ if (!osc) return; osc.type = wave; osc.frequency.setTargetAtTime(freq, ac.currentTime, .02); gain.gain.setTargetAtTime(vol, ac.currentTime, .02); }
  function startMic(msg){
    halt(); ensure(); msg.textContent = L("Frage nach dem Mikrofon …", "Demande d’accès au micro …");
    navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }).then(function(s){ stream = s; src = ac.createMediaStreamSource(s); src.connect(an); run = true; msg.textContent = L("Hört zu – nichts wird gespeichert oder gesendet.", "Écoute – rien n’est enregistré ni envoyé."); draw(); })
      .catch(function(){ msg.textContent = L("Kein Zugriff aufs Mikrofon. Erlaube es in den Einstellungen deines Browsers und lade die Seite neu.", "Pas d’accès au micro. Autorise-le dans les réglages du navigateur et recharge la page."); });
  }
  function startGen(msg){
    halt(); ensure(); osc = ac.createOscillator(); gain = ac.createGain(); gain.gain.value = 0; osc.connect(gain); gain.connect(an); gain.connect(ac.destination); osc.start(); run = true; setGen(); msg.textContent = L("Spielt " + fmtHz(freq) + " – Lautstärke vorsichtig erhöhen!", "Joue " + fmtHz(freq) + " – monte le volume avec prudence !"); draw();
  }
  return {
    show: function(b){
      el_ = el("div", "kl");
      el_.innerHTML = '<div class="kl-tabs"><button type="button" data-m="mic" class="on">🎤 ' + L("Mikrofon", "Micro") + '</button><button type="button" data-m="gen">🔊 ' + L("Signalgenerator", "Générateur") + '</button></div>' +
        '<div class="kl-read"><div><small>' + L("Frequenz", "Fréquence") + '</small><b id="klHz">–</b></div><div><small>' + L("Ton", "Note") + '</small><b id="klNote">–</b></div><div><small>' + L("Abweichung", "Écart") + '</small><b id="klCent"></b></div></div>' +
        '<div class="kl-tune"><i></i><span id="klNeedle"></span></div>' +
        '<canvas id="klT" class="kl-cv"></canvas><canvas id="klF" class="kl-cv"></canvas>' +
        '<div class="kl-ctl" id="klCtl"></div><p class="kl-msg" id="klMsg"></p>' +
        '<p class="kl-hint">' + L("Oben: Wellenform (Oszilloskop), unten: Spektrum (welche Frequenzen stecken im Ton). Tipp: Halte das Handy an einen Buzzer, Lüfter oder deine Gitarre.", "En haut : forme d’onde (oscilloscope), en bas : spectre (quelles fréquences composent le son). Astuce : approche le téléphone d’un buzzer, d’un ventilateur ou d’une guitare.") + '</p>';
      b.appendChild(el_); tcv = el_.querySelector("#klT"); fcv = el_.querySelector("#klF");
      var ctl = el_.querySelector("#klCtl"), msg = el_.querySelector("#klMsg");
      function panel(){
        if (mode === "mic") ctl.innerHTML = '<button type="button" class="lbtn pri" id="klGo">' + (run ? "⏹ " + L("Stopp", "Arrêt") : "🎤 " + L("Mikrofon starten", "Démarrer le micro")) + '</button><button type="button" class="lbtn" id="klFz">' + (frozen ? "▶ " + L("Weiter", "Reprendre") : "⏸ " + L("Standbild", "Figer")) + '</button><button type="button" class="lbtn" id="klPng">📷 PNG</button>';
        else ctl.innerHTML = '<div class="kl-w">' + ["sine", "square", "triangle", "sawtooth"].map(function(w){ return '<button type="button" class="lbtn' + (w === wave ? " pri" : "") + '" data-w="' + w + '">' + { sine: L("Sinus", "Sinus"), square: L("Rechteck", "Carré"), triangle: L("Dreieck", "Triangle"), sawtooth: L("Sägezahn", "Dents de scie") }[w] + '</button>'; }).join("") + '</div>' +
          '<label>' + L("Frequenz", "Fréquence") + ': <b id="klFv">' + fmtHz(freq) + '</b></label><input type="range" id="klFr" min="0" max="1000" value="' + Math.round(Math.log(freq / 20) / Math.log(1000) * 1000) + '">' +
          '<div class="kl-q">' + [[110, "A2"], [262, "C4"], [440, "A4"], [1000, "1 kHz"], [2000, "2 kHz"], [4000, "4 kHz"]].map(function(q){ return '<button type="button" class="lbtn" data-f="' + q[0] + '">' + q[1] + '</button>'; }).join("") + '</div>' +
          '<label>' + L("Lautstärke", "Volume") + ': <b id="klVv">' + Math.round(vol * 100) + ' %</b></label><input type="range" id="klVol" min="0" max="50" value="' + Math.round(vol * 100) + '">' +
          '<div class="kl-w"><button type="button" class="lbtn pri" id="klGo">' + (run ? "⏹ " + L("Stopp", "Arrêt") : "▶ " + L("Ton abspielen", "Jouer le son")) + '</button><button type="button" class="lbtn" id="klPng">📷 PNG</button></div>';
        var go = ctl.querySelector("#klGo"); go.onclick = function(){ if (run) { halt(); msg.textContent = ""; } else if (mode === "mic") startMic(msg); else startGen(msg); panel(); };
        var fz = ctl.querySelector("#klFz"); if (fz) fz.onclick = function(){ frozen = !frozen; panel(); };
        ctl.querySelector("#klPng").onclick = function(){ var o = document.createElement("canvas"), a = tcv, c2 = fcv; o.width = a.width; o.height = a.height + c2.height; var x = o.getContext("2d"); x.drawImage(a, 0, 0); x.drawImage(c2, 0, a.height); o.toBlob(function(bl){ if (bl) save("oratio-klang.png", bl); }); };
        ctl.querySelectorAll("[data-w]").forEach(function(x){ x.onclick = function(){ wave = x.dataset.w; setGen(); panel(); }; });
        ctl.querySelectorAll("[data-f]").forEach(function(x){ x.onclick = function(){ freq = +x.dataset.f; setGen(); panel(); }; });
        var fr_ = ctl.querySelector("#klFr"); if (fr_) fr_.oninput = function(){ freq = 20 * Math.pow(1000, fr_.value / 1000); ctl.querySelector("#klFv").textContent = fmtHz(freq); setGen(); };
        var vl = ctl.querySelector("#klVol"); if (vl) vl.oninput = function(){ vol = vl.value / 100; ctl.querySelector("#klVv").textContent = vl.value + " %"; setGen(); };
      }
      el_.querySelectorAll(".kl-tabs button").forEach(function(t){ t.onclick = function(){ halt(); frozen = false; mode = t.dataset.m; el_.querySelectorAll(".kl-tabs button").forEach(function(x){ x.classList.toggle("on", x === t); }); msg.textContent = ""; hz = -1; panel(); }; });
      panel();
    },
    stop: function(){ halt(); try { if (ac) ac.close(); } catch (e) {} ac = null; an = null; frozen = false; }
  };
})();

MODS.game = { show: function(b){
  G.alive = true;
  var tabs = el("div", "lrow"); tabs.style.marginBottom = "12px";
  var area = el("div"); b.appendChild(tabs); b.appendChild(area);
  var subs = [["mem", "💡 " + L("LED-Memory", "Mémoire LED"), memGame], ["ohm", "🧮 " + L("Ohm-Quiz", "Quiz d’Ohm"), ohmGame], ["col", "🎨 " + L("Farbcode", "Code couleur"), colGame], ["rea", "⚡ " + L("Reaktion", "Réaction"), reaGame]];
  function go(k){ G.run = false; G.alive = true; G.sub = k; tabs.querySelectorAll("button").forEach(function(x){ x.classList.toggle("on", x.dataset.k === k); }); area.innerHTML = ""; subs.filter(function(s){ return s[0] === k; })[0][2](area); }
  subs.forEach(function(s){ var x = el("button", "lbtn", s[1]); x.dataset.k = s[0]; x.onclick = function(){ go(s[0]); }; tabs.appendChild(x); });
  go(G.sub);
}, stop: function(){ G.run = false; G.alive = false; } };
function card(a, title, text){ var c = el("div", "lcard"); c.innerHTML = "<h2>" + title + "</h2><p class='lmut'>" + text + "</p>"; a.appendChild(c); return c; }
function memGame(a){
  var c = card(a, "💡 " + L("LED-Memory", "Mémoire LED"), L("Die LEDs leuchten in einer Reihenfolge auf. Tippe sie danach in derselben Reihenfolge nach – jede Runde wird um einen Schritt länger.", "Les LED s’allument dans un ordre. Retouche-les ensuite dans le même ordre – chaque manche ajoute une étape."));
  var info = el("div", "big"); c.appendChild(info);
  var hs = el("p", "lmut"); hs.style.textAlign = "center"; c.appendChild(hs);
  var pads = el("div", "simon"); c.appendChild(pads);
  var bt = GC.map(function(col, i){ var x = el("button"); x.style.background = col; x.style.color = col; x.setAttribute("aria-label", "LED " + (i + 1)); x.onclick = function(){ press(i); }; pads.appendChild(x); return x; });
  var st0 = el("button", "lbtn pri", L("Spiel starten", "Démarrer")); st0.style.cssText = "display:block;margin:0 auto"; st0.onclick = newGame; c.appendChild(st0);
  function head(){ hs.textContent = "🏆 Highscore: " + best("simon"); }
  function flash(i, ms){ return new Promise(function(res){ bt[i].classList.add("lit"); beep(i); setTimeout(function(){ bt[i].classList.remove("lit"); setTimeout(res, 140); }, ms); }); }
  async function play(){ G.busy = true; info.textContent = L("Schau zu …", "Regarde …"); await new Promise(function(r){ setTimeout(r, 500); }); for (var k = 0; k < G.seq.length; k++) { if (!G.run) return; await flash(G.seq[k], Math.max(220, 480 - G.seq.length * 14)); } G.pos = 0; G.busy = false; info.textContent = L("Du bist dran!", "À toi !"); }
  function newGame(){ G.seq = [Math.floor(Math.random() * 4)]; G.run = true; play(); }
  function press(i){
    if (!G.run || G.busy) { flash(i, 160); return; }
    flash(i, 160);
    if (G.seq[G.pos] !== i) { G.run = false; var sc = G.seq.length - 1; if (sc > best("simon")) { st("simon", sc); info.textContent = L("🎉 Neuer Rekord: ", "🎉 Nouveau record : ") + sc; } else info.textContent = L("Falsch! Runden: ", "Raté ! Manches : ") + sc; head(); return; }
    G.pos++;
    if (G.pos === G.seq.length) { G.seq.push(Math.floor(Math.random() * 4)); G.busy = true; info.textContent = "✓ " + L("Richtig! Runde ", "Bien ! Manche ") + G.seq.length; setTimeout(play, 700); }
  }
  info.textContent = L("Bereit?", "Prêt ?"); head();
}
function rnd(n){ return Math.floor(Math.random() * n); }
function shuffle(a){ for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function quiz(a, key, title, text, make){
  var c = card(a, title, text), info = el("div", "big"), q = el("div"), opts = el("div", "lrow"), fb = el("p", "lmut"), hs = el("p", "lmut");
  q.style.cssText = "margin:12px 0;text-align:center"; opts.style.justifyContent = "center"; fb.style.textAlign = "center"; hs.style.textAlign = "center";
  var go = el("button", "lbtn pri", L("Runde starten", "Démarrer")); go.style.cssText = "display:block;margin:10px auto 0";
  c.appendChild(info); c.appendChild(q); c.appendChild(opts); c.appendChild(fb); c.appendChild(hs); c.appendChild(go);
  var n = 0, ok = 0;
  function head(){ hs.textContent = "🏆 Highscore: " + best(key) + " / 10"; }
  function next(){
    if (n >= 10) { var nr = ok > best(key); if (nr) st(key, ok); info.textContent = (nr ? "🎉 " : "") + ok + " / 10"; q.innerHTML = ""; opts.innerHTML = ""; fb.textContent = ""; head(); go.style.display = "block"; return; }
    var m = make(); n++; info.textContent = n + " / 10 · ✓ " + ok; q.innerHTML = m.q; opts.innerHTML = ""; fb.textContent = "";
    m.o.forEach(function(o){ var x = el("button", "lbtn", o); x.onclick = function(){ opts.querySelectorAll("button").forEach(function(y){ y.disabled = true; if (y.textContent === m.a) y.classList.add("pri"); }); if (o === m.a) { ok++; fb.textContent = "✓ " + L("Richtig!", "Bien !"); } else fb.textContent = "✗ " + m.a + (m.e ? " – " + m.e : ""); info.textContent = n + " / 10 · ✓ " + ok; setTimeout(next, 1100); }; opts.appendChild(x); });
  }
  go.onclick = function(){ n = 0; ok = 0; go.style.display = "none"; next(); };
  head();
}
function ohmGame(a){
  quiz(a, "ohmq", "🧮 " + L("Ohm-Quiz", "Quiz d’Ohm"), L("Rechne mit U = R × I. 10 Fragen, vier Antworten.", "Calcule avec U = R × I. 10 questions, quatre réponses."), function(){
    var R = [100, 220, 330, 470, 1000, 2200, 4700][rnd(7)], I = [2, 5, 10, 20, 50][rnd(5)], U = R * I / 1000, kind = rnd(3), ans, unit, txt, ex;
    function fmt(v, u){ return (Math.round(v * 100) / 100) + " " + u; }
    if (kind === 0) { ans = U; unit = "V"; txt = L("Ein Widerstand mit ", "Une résistance de ") + fmtR(R) + L(" wird von ", " est traversée par ") + I + " mA" + L(" durchflossen. Welche Spannung fällt ab?", ". Quelle tension chute ?"); ex = "U = R × I"; }
    else if (kind === 1) { ans = I; unit = "mA"; txt = fmt(U, "V") + L(" liegen an ", " sur ") + fmtR(R) + L(". Welcher Strom fließt?", ". Quel courant ?"); ex = "I = U ÷ R"; }
    else { ans = R; unit = "Ω"; txt = fmt(U, "V") + L(" und ", " et ") + I + " mA" + L(". Wie groß ist der Widerstand?", ". Quelle résistance ?"); ex = "R = U ÷ I"; }
    var good = fmt(ans, unit), set = {}; set[good] = 1;
    var fac = [0.5, 2, 10, 0.1, 1.5, 4], o = [good], t = 0;
    while (o.length < 4 && t++ < 30) { var w = fmt(ans * fac[rnd(6)], unit); if (!set[w]) { set[w] = 1; o.push(w); } }
    return { q: "<div style='font-size:18px'>" + txt + "</div>", o: shuffle(o), a: good, e: ex };
  });
}
var BANDS = [["#111", L("schwarz", "noir")], ["#7a4a21", L("braun", "marron")], ["#e0242e", L("rot", "rouge")], ["#ff8a00", L("orange", "orange")], ["#ffd400", L("gelb", "jaune")], ["#2cb04a", L("grün", "vert")], ["#2f6bff", L("blau", "bleu")], ["#8a3cff", L("violett", "violet")], ["#8a8f99", L("grau", "gris")], ["#f4f4f4", L("weiß", "blanc")]];
function colGame(a){
  var E12 = [10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82];
  quiz(a, "colq", "🎨 " + L("Widerstands-Farbcode", "Code couleur des résistances"), L("Lies den Wert vom Widerstand ab: 1. Ring, 2. Ring = Ziffern, 3. Ring = Multiplikator, goldener Ring = ±5 %.", "Lis la valeur : 1er et 2e anneau = chiffres, 3e = multiplicateur, anneau or = ±5 %."), function(){
    var e = E12[rnd(12)], m = rnd(5) + 0, d1 = Math.floor(e / 10), d2 = e % 10, val = e * Math.pow(10, m);
    function f(v){ return v >= 1e6 ? v / 1e6 + " MΩ" : v >= 1000 ? Math.round(v / 10) / 100 + " kΩ" : v + " Ω"; }
    var good = f(val), set = {}; set[good] = 1; var o = [good], t = 0;
    while (o.length < 4 && t++ < 40) { var w = f(E12[rnd(12)] * Math.pow(10, rnd(5))); if (!set[w]) { set[w] = 1; o.push(w); } }
    var cs = [BANDS[d1][0], BANDS[d2][0], BANDS[m][0], "#d4af37"], xs = [58, 82, 106, 142];
    var svg = '<svg viewBox="0 0 200 60" width="260" style="max-width:100%"><line x1="4" y1="30" x2="40" y2="30" stroke="#999" stroke-width="4"/><line x1="160" y1="30" x2="196" y2="30" stroke="#999" stroke-width="4"/><rect x="36" y="10" width="128" height="40" rx="14" fill="#e9d3a2" stroke="#8a7648" stroke-width="2"/>' + cs.map(function(c, i){ return '<rect x="' + xs[i] + '" y="10" width="10" height="40" fill="' + c + '" stroke="#0003"/>'; }).join("") + '</svg>';
    return { q: svg, o: shuffle(o), a: good, e: BANDS[d1][1] + " · " + BANDS[d2][1] + " · " + BANDS[m][1] };
  });
}
function reaGame(a){
  var c = card(a, "⚡ " + L("Reaktionstest", "Test de réaction"), L("Tippe auf die Fläche, sobald sie grün wird – nicht vorher!", "Touche la zone dès qu’elle devient verte – pas avant !"));
  var pad = el("button", "lbtn"); pad.style.cssText = "display:block;width:100%;height:200px;border-radius:20px;font-size:22px;font-weight:800;background:#2f6bff;color:#fff"; pad.textContent = L("Start", "Début"); c.appendChild(pad);
  var hs = el("p", "lmut"); hs.style.textAlign = "center"; c.appendChild(hs);
  var state = 0, t0 = 0, to = null;
  function head(){ var b2 = best("reak"); hs.textContent = "🏆 " + L("Bestzeit: ", "Meilleur : ") + (b2 ? b2 + " ms" : "–"); }
  pad.onclick = function(){
    if (state === 0) { state = 1; pad.style.background = "#e0364a"; pad.textContent = L("Warte …", "Attends …"); to = setTimeout(function(){ if (!G.alive || !pad.isConnected) return; state = 2; t0 = performance.now(); pad.style.background = "#1fb45a"; pad.textContent = L("JETZT!", "MAINTENANT !"); }, 1500 + Math.random() * 2500); }
    else if (state === 1) { clearTimeout(to); state = 0; pad.style.background = "#2f6bff"; pad.textContent = L("Zu früh! Nochmal tippen.", "Trop tôt ! Touche pour recommencer."); }
    else { var ms = Math.round(performance.now() - t0); state = 0; pad.style.background = "#2f6bff"; pad.textContent = ms + " ms – " + L("nochmal?", "encore ?"); var bb = best("reak"); if (!bb || ms < bb) st("reak", ms); head(); }
  };
  head();
}

return { start: start };
})();
