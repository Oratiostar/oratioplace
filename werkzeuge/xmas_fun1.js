// Weihnachtswelt – Mitmach-Spiele Teil 1: Rubbellos, Geschenke fangen, Rentier-Rennen, Memory.
(function(){
"use strict";
var XM = window.XM, I = XM.I, L = XM.L, $ = XM.$, $$ = XM.$$, esc = XM.esc, TH = XM.themes, FONT = XM.FONT;
function reg(t){ XM.tools.push(t); }
var D = function(de, fr){ return [de, fr]; };
function lget(k){ try { return localStorage.getItem(k); } catch (e) { return null; } }
function lset(k, v){ try { localStorage.setItem(k, v); } catch (e) {} }
function fmt(n){ return String(n).replace(".", I ? "," : ","); }
function rr(ctx, x, y, w, h, r){ ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }

/* ---------- Konfetti (auch von Teil 2 genutzt) ---------- */
XM.confetti = function(){
  if (XM.reduced) return;
  var c = document.createElement("canvas"); c.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:60"; document.body.appendChild(c);
  var W = c.width = innerWidth, H = c.height = innerHeight, ctx = c.getContext("2d"), cols = ["#e63946", "#ffd23f", "#4cc36e", "#3fb0d8", "#f06cb0", "#ffffff"], ps = [], t0 = performance.now();
  for (var i = 0; i < 110; i++) ps.push({ x: W / 2 + (Math.random() - .5) * W * .3, y: H * .45, vx: (Math.random() - .5) * 9, vy: -Math.random() * 11 - 3, s: 4 + Math.random() * 5, c: cols[i % cols.length], a: Math.random() * 6, va: (Math.random() - .5) * .4 });
  (function loop(){
    var t = performance.now() - t0; ctx.clearRect(0, 0, W, H);
    ps.forEach(function(p){ p.vy += .28; p.x += p.vx; p.y += p.vy; p.a += p.va; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c; ctx.globalAlpha = Math.max(0, 1 - t / 2400); ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); ctx.restore(); });
    if (t < 2400) requestAnimationFrame(loop); else c.remove();
  })();
};
function more(){ return '<p class="fx-more"><a class="btn" href="#/">' + L("Mehr Spiele in der Weihnachtswelt →", "Plus de jeux dans le monde de Noël →") + '</a></p>'; }

/* ---------- Rubbellos ---------- */
var PRIZES = [
  ["🤗", D("Gutschein für eine Umarmung – sofort einlösbar", "Bon pour un câlin – valable tout de suite")],
  ["🍪", D("Ein Plätzchen deiner Wahl, ohne Fragen", "Un biscuit de ton choix, sans poser de questions")],
  ["🛋️", D("Heute Abend gehört die Fernbedienung dir", "Ce soir, la télécommande est à toi")],
  ["🧽", D("Du musst heute nicht abspülen", "Tu n'as pas à faire la vaisselle aujourd'hui")],
  ["☕", D("Ein Kakao oder Kaffee, serviert an deinen Platz", "Un chocolat chaud ou un café, servi à ta place")],
  ["🎤", D("Du suchst das Weihnachtslied aus – alle singen mit", "Tu choisis le chant de Noël – tout le monde chante")],
  ["🧦", D("Ein Paar Socken. Ja, wirklich. Warme Grüße!", "Une paire de chaussettes. Si, si. Bien au chaud !")],
  ["🍷", D("Der erste Schluck Glühwein gehört dir", "La première gorgée de vin chaud est pour toi")],
  ["😴", D("Ein Mittagsschlaf ohne schlechtes Gewissen", "Une sieste sans culpabilité")],
  ["🏆", D("Titel: Weihnachts-Legende des Jahres", "Titre : légende de Noël de l'année")],
  ["🎅", D("Du darfst heute alle Geschenke verteilen", "Tu distribues tous les cadeaux aujourd'hui")],
  ["🌟", D("Ein Wunsch frei – bitte realistisch bleiben", "Un vœu – restons réalistes")],
  ["🍫", D("Ein Schokostück aus dem Adventskalender von jemand anderem", "Un chocolat du calendrier de quelqu'un d'autre")],
  ["🎲", D("Du suchst das Spiel aus – und gewinnst automatisch", "Tu choisis le jeu – et tu gagnes d'office")],
  ["👩‍🍳", D("Heute kochst du nicht – du wirst bekocht", "Aujourd'hui, tu ne cuisines pas – on cuisine pour toi")],
  ["🍰", D("Ein zweites Stück Kuchen, garantiert", "Une deuxième part de gâteau, garantie")],
  ["🕯️", D("Du darfst die erste Kerze anzünden", "Tu allumes la première bougie")],
  ["🛷", D("Eine Schlittenfahrt – sobald es schneit", "Une descente en luge – dès qu'il neige")],
  ["💌", D("Eine liebe Nachricht von jemandem, der dich mag", "Un gentil message de quelqu'un qui t'aime bien")],
  ["🎁", D("Ein kleiner Wunsch bis 5 Euro – du darfst ihn aussprechen", "Un petit souhait jusqu'à 5 euros – tu peux le formuler")],
  ["😂", D("Heute müssen alle über deine Witze lachen", "Aujourd'hui, tout le monde doit rire de tes blagues")],
  ["🐾", D("Dein Haustier bekommt extra Leckerli – in deinem Namen", "Ton animal reçoit des friandises en plus – en ton nom")],
  ["🍊", D("Leider nur eine Mandarine – aber eine sehr gute", "Hélas, juste une mandarine – mais une très bonne")],
  ["⚫", D("Ein Stück Kohle. Du warst nur „ziemlich“ brav.", "Un morceau de charbon. Tu n'as été que « plutôt » sage.")]
];
function ticket(host, idx, from){
  host.innerHTML = '<div class="fx-ticket"><div class="fx-prize"><span class="fx-pe">' + PRIZES[idx][0] + '</span><b>' + esc(PRIZES[idx][1][I]) + '</b></div><canvas class="fx-scr"></canvas></div><p class="hint" id="rbH" style="text-align:center">' + (from ? L("Von ", "De la part de ") + esc(from) + " · " : "") + L("Mit dem Finger oder der Maus freirubbeln!", "Gratte avec le doigt ou la souris !") + '</p>';
  var cv = $(".fx-scr", host), box = $(".fx-ticket", host), ctx, W, H, done = false, drawing = false, n = 0;
  function init(){
    var r = box.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2); W = cv.width = Math.round(r.width * d); H = cv.height = Math.round(r.height * d); ctx = cv.getContext("2d");
    var g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#d5d9e0"); g.addColorStop(.5, "#9aa3b2"); g.addColorStop(1, "#c3c8d2"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    var rg = XM.rng(77); for (var i = 0; i < 220; i++) { ctx.fillStyle = "rgba(255,255,255," + (0.15 + rg() * .5) + ")"; ctx.beginPath(); ctx.arc(rg() * W, rg() * H, 1 + rg() * 2.6 * d, 0, 6.3); ctx.fill(); }
    ctx.fillStyle = "#566074"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.font = "800 " + Math.round(W / 11) + "px " + FONT; ctx.fillText(L("RUBBEL MICH!", "GRATTE-MOI !"), W / 2, H / 2 - W / 22);
    ctx.font = "700 " + Math.round(W / 6) + "px " + FONT; ctx.fillText("🎁", W / 2, H / 2 + W / 10);
  }
  function pos(e){ var r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H]; }
  function scratch(e){ if (done) return; var p = pos(e); ctx.globalCompositeOperation = "destination-out"; ctx.beginPath(); ctx.arc(p[0], p[1], W / 14, 0, 6.3); ctx.fill(); ctx.globalCompositeOperation = "source-over"; if (++n % 6 === 0) check(); }
  function check(){
    var d = ctx.getImageData(0, 0, W, H).data, cnt = 0, tot = 0, step = 16;
    for (var y = 0; y < H; y += step) for (var x = 0; x < W; x += step) { tot++; if (d[(y * W + x) * 4 + 3] < 40) cnt++; }
    if (cnt / tot > .5) { done = true; cv.style.transition = "opacity .5s"; cv.style.opacity = 0; cv.style.pointerEvents = "none"; XM.confetti(); $("#rbH").textContent = L("Glückwunsch! 🎉", "Bravo ! 🎉"); host.dispatchEvent(new CustomEvent("revealed")); }
  }
  cv.addEventListener("pointerdown", function(e){ drawing = true; try { cv.setPointerCapture(e.pointerId); } catch (x) {} scratch(e); e.preventDefault(); });
  cv.addEventListener("pointermove", function(e){ if (drawing) { scratch(e); e.preventDefault(); } });
  cv.addEventListener("pointerup", function(){ drawing = false; check(); }); cv.addEventListener("pointercancel", function(){ drawing = false; });
  init();
}
function rubbel(host){
  var idx = Math.floor(Math.random() * PRIZES.length), me = { n: "" };
  host.innerHTML = '<div class="xtwo"><div class="card"><div id="rbT"></div><div class="row" style="margin-top:12px;justify-content:center"><button class="btn go" id="rbN">' + L("Neues Los", "Nouveau ticket") + '</button></div></div>' +
    '<div class="card"><h2 class="fx-h">' + L("Ein Los verschenken", "Offrir un ticket") + '</h2><p class="hint">' + L("Du siehst nicht, was drauf ist – die andere Person rubbelt es frei. Der Gewinn ist eine kleine Überraschung zum Schmunzeln.", "Tu ne vois pas ce qu'il y a dessus – l'autre personne le gratte. Le gain est une petite surprise pour sourire.") + '</p>' +
    '<label class="l">' + L("Dein Name (optional)", "Ton prénom (facultatif)") + '</label><input class="in" id="rbF" maxlength="24"><div id="rbS" style="margin-top:10px"></div></div></div>';
  function fresh(){ idx = Math.floor(Math.random() * PRIZES.length); ticket($("#rbT"), idx); }
  $("#rbN").onclick = fresh; fresh();
  $("#rbF").oninput = function(){ me.n = XM.norm(this.value); };
  $("#rbS").appendChild(XM.shareBar(function(){ return XM.link("rub", { k: Math.floor(Math.random() * PRIZES.length), f: me.n }); }, L("Ich habe ein Rubbellos für dich – kratz es frei!", "J'ai un ticket à gratter pour toi – gratte-le !")));
}
XM.views.rub = function(host, d){
  var k = Math.max(0, Math.min(PRIZES.length - 1, d.k | 0));
  host.innerHTML = '<div class="vcard"><p class="vlead">' + (d.f ? esc(d.f) + L(" schickt dir ein Rubbellos", " t'envoie un ticket à gratter") : L("Ein Rubbellos für dich", "Un ticket à gratter pour toi")) + '</p><div id="rbT"></div><p style="margin-top:14px"><a class="btn go" href="#/rubbel">' + L("Auch eins verschenken", "En offrir un aussi") + '</a></p></div>';
  ticket($("#rbT"), k, "");
};
reg({ id: "rubbel", sym: "🎟️", group: "spiel", name: D("Weihnachts-Rubbellos", "Ticket à gratter de Noël"), desc: D("Freirubbeln und schauen, was du gewinnst – oder ein Los an jemanden verschicken.", "Gratte pour découvrir ton gain – ou envoie un ticket à quelqu'un."), build: rubbel });

/* ---------- Geschenke fangen ---------- */
function fangenBuild(host, target){
  var W = 360, H = 520, G = { st: "ready", x: W / 2, score: 0, left: 30, items: [], lt: 0, sp: 0, best: +(lget("xm_fangen") || 0), pop: [] };
  host.innerHTML = '<div class="cvwrap tall"><canvas id="fgC" style="touch-action:none;cursor:pointer"></canvas></div><div id="fgI" class="fx-info"></div><div id="fgS"></div>';
  var cv, GC = ["#e63946", "#3fb0d8", "#4cc36e", "#f4a261", "#b05cd6"], R = XM.rng(5);
  function reset(){ G.st = "play"; G.score = 0; G.left = 30; G.items = []; G.sp = 0; G.pop = []; $("#fgS").innerHTML = ""; $("#fgI").textContent = ""; }
  function end(){
    G.st = "over"; if (G.score > G.best) { G.best = G.score; lset("xm_fangen", G.best); }
    $("#fgI").innerHTML = '<b>' + G.score + ' ' + L("Punkte", "points") + '</b> · ' + L("Bestwert", "Record") + ' ' + G.best + (target ? '<br>' + (G.score > target ? L("Du hast die Marke von ", "Tu as battu les ") + target + L(" geknackt! 🎉", " points ! 🎉") : G.score === target ? L("Gleichstand! 😮", "Égalité ! 😮") : L("Noch ", "Encore ") + (target + 1 - G.score) + L(" Punkte bis zum Sieg.", " points pour gagner.")) : "");
    if (G.score > (target || 0) && G.score > 0) XM.confetti();
    $("#fgS").innerHTML = ""; $("#fgS").appendChild(XM.shareBar(function(){ return XM.link("fan", { s: G.score }); }, L("Ich habe " + G.score + " Punkte beim Geschenke-Fangen. Schaffst du mehr?", "J'ai " + G.score + " points au jeu des cadeaux. Tu fais mieux ?")));
  }
  function gift(ctx, x, y, s, c){ ctx.fillStyle = c; rr(ctx, x - s, y - s, s * 2, s * 2, 4); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,.85)"; ctx.fillRect(x - 2.5, y - s, 5, s * 2); ctx.fillRect(x - s, y - 2.5, s * 2, 5); ctx.beginPath(); ctx.arc(x - 5, y - s - 3, 5, 0, 6.3); ctx.arc(x + 5, y - s - 3, 5, 0, 6.3); ctx.fill(); }
  function draw(ctx, w, h, t){
    var dt = Math.min(.05, Math.max(0, t - G.lt)); G.lt = t;
    if (G.st === "play") {
      G.left -= dt; if (G.left <= 0) { G.left = 0; end(); }
      var el = 30 - G.left; G.sp -= dt;
      if (G.sp <= 0) { G.sp = Math.max(.28, .62 - el * .011); var r = Math.random(), k = r < .58 ? "g" : r < .72 ? "s" : r < .86 ? "c" : "k"; G.items.push({ x: 24 + Math.random() * (W - 48), y: -20, k: k, v: 150 + el * 5 + Math.random() * 50, c: GC[Math.floor(Math.random() * GC.length)], a: Math.random() * 6 }); }
      G.items.forEach(function(it){ it.y += it.v * dt; it.a += dt * 2; });
      G.items = G.items.filter(function(it){
        if (it.y > H - 82 && it.y < H - 40 && Math.abs(it.x - G.x) < 44) { var pts = it.k === "g" ? 1 : it.k === "c" ? 2 : it.k === "s" ? 3 : -3; G.score = Math.max(0, G.score + pts); G.pop.push({ x: it.x, y: it.y, t: 0, s: (pts > 0 ? "+" : "") + pts, bad: pts < 0 }); return false; }
        return it.y < H + 30;
      });
    }
    G.pop.forEach(function(p){ p.t += dt; p.y -= 40 * dt; }); G.pop = G.pop.filter(function(p){ return p.t < .8; });
    G.items.forEach(function(it){
      if (it.k === "g") gift(ctx, it.x, it.y, 15, it.c);
      else if (it.k === "s") { XM.goldStar(ctx, it.x, it.y, 20, "#ffd23f"); }
      else if (it.k === "c") { ctx.fillStyle = "#c98a4b"; ctx.beginPath(); ctx.arc(it.x, it.y, 15, 0, 6.3); ctx.fill(); ctx.fillStyle = "#5a3314"; [[-5, -4], [5, -2], [-1, 6]].forEach(function(q){ ctx.beginPath(); ctx.arc(it.x + q[0], it.y + q[1], 2.4, 0, 6.3); ctx.fill(); }); }
      else { ctx.fillStyle = "#24262b"; ctx.beginPath(); for (var i = 0; i < 7; i++) { var a = it.a + i * .9, rd = 14 + (i % 2) * 5; ctx.lineTo(it.x + Math.cos(a) * rd, it.y + Math.sin(a) * rd); } ctx.closePath(); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,.25)"; ctx.fillRect(it.x - 4, it.y - 6, 5, 3); }
    });
    var bx = G.x, by = H - 56;
    ctx.fillStyle = "#b3202f"; ctx.beginPath(); ctx.moveTo(bx - 42, by - 10); ctx.lineTo(bx + 42, by - 10); ctx.lineTo(bx + 32, by + 32); ctx.lineTo(bx - 32, by + 32); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#fff"; rr(ctx, bx - 46, by - 20, 92, 16, 8); ctx.fill(); ctx.fillStyle = "#ffd23f"; ctx.beginPath(); ctx.arc(bx, by + 10, 7, 0, 6.3); ctx.fill();
    ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillStyle = "#fff"; ctx.font = "800 22px " + FONT; ctx.fillText(G.score, 16, 28);
    ctx.textAlign = "right"; ctx.fillStyle = G.left < 6 && G.st === "play" ? "#ff8a8a" : "#ffe08a"; ctx.fillText(Math.ceil(G.left) + " s", W - 16, 28);
    G.pop.forEach(function(p){ ctx.globalAlpha = 1 - p.t / .8; ctx.fillStyle = p.bad ? "#ff6b6b" : "#9dff9d"; ctx.textAlign = "center"; ctx.font = "800 22px " + FONT; ctx.fillText(p.s, p.x, p.y); ctx.globalAlpha = 1; });
    if (G.st !== "play") {
      ctx.fillStyle = "rgba(5,8,25,.62)"; rr(ctx, 30, H / 2 - 120, W - 60, 220, 18); ctx.fill(); ctx.textAlign = "center"; ctx.fillStyle = "#fff";
      if (G.st === "ready") {
        ctx.font = "800 26px " + FONT; ctx.fillText(L("Geschenke fangen", "Attrape les cadeaux"), W / 2, H / 2 - 82);
        ctx.font = "600 16px " + FONT; ctx.fillStyle = "#cfe3ff"; XM.wrap(ctx, L("Zieh den Sack nach links und rechts. Geschenke +1, Plätzchen +2, Sterne +3 – Kohle −3.", "Déplace le sac à gauche et à droite. Cadeaux +1, biscuits +2, étoiles +3 – charbon −3."), W - 100).forEach(function(l, i){ ctx.fillText(l, W / 2, H / 2 - 40 + i * 21); });
        if (target) { ctx.fillStyle = "#ffe08a"; ctx.font = "800 18px " + FONT; ctx.fillText(L("Zu schlagen: ", "À battre : ") + target, W / 2, H / 2 + 52); }
        ctx.fillStyle = "#ffe08a"; ctx.font = "800 20px " + FONT; ctx.fillText(L("Tippen zum Starten", "Touche pour jouer"), W / 2, H / 2 + 82);
      } else { ctx.font = "800 24px " + FONT; ctx.fillText(L("Zeit um!", "Temps écoulé !"), W / 2, H / 2 - 70); ctx.font = "800 64px " + FONT; ctx.fillStyle = "#ffe08a"; ctx.fillText(G.score, W / 2, H / 2 - 12); ctx.font = "600 16px " + FONT; ctx.fillStyle = "#cfe3ff"; ctx.fillText(L("Punkte", "points"), W / 2, H / 2 + 32); ctx.fillStyle = "#fff"; ctx.font = "800 18px " + FONT; ctx.fillText(L("Tippen für eine neue Runde", "Touche pour rejouer"), W / 2, H / 2 + 72); }
    }
  }
  cv = XM.animate($("#fgC"), W, H, "sterne", draw);
  var el = $("#fgC");
  function setX(e){ var r = el.getBoundingClientRect(); G.x = Math.max(30, Math.min(W - 30, (e.clientX - r.left) / r.width * W)); }
  el.addEventListener("pointermove", function(e){ setX(e); });
  el.addEventListener("pointerdown", function(e){ setX(e); if (G.st !== "play") reset(); });
  var kd = function(e){ if (!el.isConnected) return document.removeEventListener("keydown", kd); if (e.key === "ArrowLeft") G.x = Math.max(30, G.x - 28); else if (e.key === "ArrowRight") G.x = Math.min(W - 30, G.x + 28); else if (e.key === " " && G.st !== "play") { reset(); e.preventDefault(); } };
  document.addEventListener("keydown", kd);
  return G;
}
function fangen(host){ fangenBuild(host, 0); }
XM.views.fan = function(host, d){
  var s = Math.max(0, d.s | 0);
  host.innerHTML = '<div class="vcard"><p class="vlead">' + L("Schaffst du mehr als " + s + " Punkte?", "Tu fais mieux que " + s + " points ?") + '</p><div id="fgH"></div>' + more() + '</div>';
  fangenBuild($("#fgH"), s);
};
reg({ id: "fangen", sym: "🎁", group: "spiel", name: D("Geschenke fangen", "Attrape les cadeaux"), desc: D("30 Sekunden, ein Sack, fallende Geschenke – und Kohle, die du meiden musst. Fordere Freunde heraus.", "30 secondes, un sac, des cadeaux qui tombent – et du charbon à éviter. Défie tes amis."), build: fangen });

/* ---------- Rentier-Rennen ---------- */
var RIVALS = ["Donner", "Blitzen", "Dasher", "Dancer", "Prancer", "Vixen", "Comet", "Cupid"];
function rennenBuild(host, target){
  var W = 360, H = 300, GOAL = 50, S = { st: "ready", taps: 0, t0: 0, riv: [], fin: [], me: 0, best: +(lget("xm_rennen") || 0) };
  host.innerHTML = '<div class="cvwrap"><canvas id="rnC"></canvas></div><div class="row" style="justify-content:center;margin:12px 0"><button class="btn go fx-big" id="rnB" type="button">' + L("Start", "Départ") + '</button></div><div id="rnI" class="fx-info"></div><div id="rnS"></div>';
  function setup(){ var names = XM.shuffle(RIVALS).slice(0, 3); S.riv = names.map(function(n, i){ return { n: n, v: 4.4 + Math.random() * 3.4, ph: Math.random() * 6, x: 0, done: 0 }; }); S.taps = 0; S.fin = []; S.me = 0; }
  setup();
  function now(){ return (performance.now() - S.t0) / 1000; }
  function deer(ctx, x, y, ph, col, nose, sc){
    ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); var sw = Math.sin(ph) * 7;
    ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(-12, 8); ctx.lineTo(-12 + sw, 22); ctx.moveTo(-6, 8); ctx.lineTo(-6 - sw, 22); ctx.moveTo(10, 8); ctx.lineTo(10 + sw, 22); ctx.moveTo(16, 8); ctx.lineTo(16 - sw, 22); ctx.stroke();
    ctx.fillStyle = col; rr(ctx, -18, -8, 40, 20, 9); ctx.fill(); ctx.beginPath(); ctx.arc(26, -14, 9, 0, 6.3); ctx.fill(); ctx.beginPath(); ctx.moveTo(18, -6); ctx.lineTo(24, -12); ctx.lineTo(28, -4); ctx.fill();
    ctx.strokeStyle = "#e8d3a3"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(24, -22); ctx.lineTo(22, -33); ctx.lineTo(16, -37); ctx.moveTo(22, -33); ctx.lineTo(27, -38); ctx.moveTo(29, -22); ctx.lineTo(32, -32); ctx.lineTo(38, -35); ctx.moveTo(32, -32); ctx.lineTo(31, -39); ctx.stroke();
    ctx.fillStyle = "#111"; ctx.beginPath(); ctx.arc(28, -16, 1.6, 0, 6.3); ctx.fill(); ctx.fillStyle = nose ? "#ff2a2a" : "#3a2418"; ctx.beginPath(); ctx.arc(34, -11, 3.4, 0, 6.3); ctx.fill();
    ctx.restore();
  }
  function draw(ctx, w, h, t){
    var tm = S.st === "go" ? now() : S.st === "done" ? S.end : 0, x0 = 22, x1 = W - 70;
    for (var i = 0; i < 4; i++) { var y = 56 + i * 60; ctx.fillStyle = "rgba(255,255,255,.10)"; rr(ctx, 10, y - 24, W - 20, 52, 12); ctx.fill(); }
    ctx.fillStyle = "#fff"; ctx.fillRect(x1 + 46, 32, 4, 216); ctx.fillStyle = "#e63946"; for (var k = 0; k < 9; k++) if (k % 2) ctx.fillRect(x1 + 46, 32 + k * 24, 4, 24);
    S.riv.forEach(function(r, i){
      var p = S.st === "ready" ? 0 : Math.min(1, (r.v * tm + Math.sin(tm * 2 + r.ph) * .6) / GOAL); if (p >= 1 && !r.done) { r.done = tm; S.fin.push(r.n); }
      deer(ctx, x0 + p * (x1 - x0), 70 + i * 60 + 4, tm * 14 * (p > 0 && p < 1 ? 1 : 0) + r.ph, ["#8a5a3a", "#7a4f33", "#936548"][i], false, 1);
      ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.font = "600 11px " + FONT; ctx.textAlign = "left"; ctx.fillText(r.n, 16, 44 + i * 60 - 2);
    });
    var my = Math.min(1, S.taps / GOAL), ym = 70 + 3 * 60 + 4;
    deer(ctx, x0 + my * (x1 - x0), ym, S.taps * .9, "#9c6a42", true, 1.1);
    ctx.fillStyle = "#ffe08a"; ctx.font = "800 11px " + FONT; ctx.textAlign = "left"; ctx.fillText(L("DU", "TOI"), 16, 44 + 3 * 60 - 2);
    if (S.st === "ready" || S.st === "cd") { ctx.fillStyle = "rgba(5,8,25,.72)"; rr(ctx, 20, 96, W - 40, 108, 16); ctx.fill(); ctx.fillStyle = "#fff"; if (S.st === "cd") { ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.font = "800 64px " + FONT; ctx.fillText(S.cd, W / 2, 150); } else { XM.fit(ctx, L("" + GOAL + " Schritte – so schnell du kannst!", GOAL + " pas – le plus vite possible !"), W / 2, 104, W - 80, 92, { max: 26, min: 14, weight: "800" }); } }
    if (S.st === "go" || S.st === "done") { ctx.fillStyle = "#fff"; ctx.font = "800 20px " + FONT; ctx.textAlign = "center"; ctx.fillText(fmt(tm.toFixed(2)) + " s", W / 2, 20); }
  }
  var cv = XM.animate($("#rnC"), W, H, "nordlicht", draw), btn = $("#rnB");
  function finish(){
    S.st = "done"; S.end = S.me; var rank = 1 + S.riv.filter(function(r){ return r.done && r.done < S.me; }).length, secs = Math.round(S.me * 100) / 100;
    var pr = S.best === 0 || secs < S.best; if (pr) { S.best = secs; lset("xm_rennen", secs); }
    var tit = rank === 1 ? L("Platz 1 – Schlittenführer!", "1re place – chef d'attelage !") : rank === 2 ? L("Platz 2 – knapp daneben", "2e place – de justesse") : rank === 3 ? L("Platz 3 – Wärm dich auf!", "3e place – échauffe-toi !") : L("Letzter Platz – das Rentier hatte Plätzchenpause", "Dernière place – le renne faisait une pause biscuits");
    $("#rnI").innerHTML = '<b>' + tit + '</b><br>' + fmt(secs.toFixed(2)) + ' s · ' + L("Bestzeit", "Record") + ' ' + fmt(S.best.toFixed(2)) + ' s' + (target ? '<br>' + (secs < target ? L("Du warst schneller als ", "Tu as battu ") + fmt(target.toFixed(2)) + " s! 🎉" : L("Zu schlagen: ", "À battre : ") + fmt(target.toFixed(2)) + " s") : "");
    if (rank === 1 || (target && secs < target)) XM.confetti();
    $("#rnS").innerHTML = ""; $("#rnS").appendChild(XM.shareBar(function(){ return XM.link("ren", { t: secs }); }, L("Ich war in " + fmt(secs.toFixed(2)) + " s im Ziel beim Rentier-Rennen. Schaffst du es schneller?", "J'ai franchi la ligne en " + fmt(secs.toFixed(2)) + " s à la course de rennes. Tu fais mieux ?")));
    btn.textContent = L("Nochmal", "Rejouer"); btn.disabled = false;
  }
  function tap(){
    if (S.st === "go") { S.taps++; if (S.taps >= GOAL) { S.me = now(); finish(); } }
  }
  function start(){
    if (S.st === "cd" || S.st === "go") return; setup(); $("#rnI").textContent = ""; $("#rnS").innerHTML = ""; S.st = "cd"; S.cd = 3; btn.disabled = true; btn.textContent = L("Achtung …", "Attention …");
    var iv = setInterval(function(){ S.cd--; if (S.cd <= 0) { clearInterval(iv); S.st = "go"; S.t0 = performance.now(); btn.disabled = false; btn.textContent = L("TIPPEN!", "TAPE !"); } }, 700);
  }
  btn.addEventListener("pointerdown", function(e){ if (S.st === "go") { e.preventDefault(); tap(); } });
  btn.addEventListener("click", function(e){ if (e.detail === 0 && S.st === "go") tap(); else if (S.st === "ready" || S.st === "done") start(); });
  var kd = function(e){ if (!btn.isConnected) return document.removeEventListener("keydown", kd); if (e.key === " " || e.key === "Enter") { e.preventDefault(); if (S.st === "go") tap(); else if (S.st === "ready" || S.st === "done") start(); } };
  document.addEventListener("keydown", kd);
}
XM.views.ren = function(host, d){
  var t = Math.max(1, Math.min(60, +d.t || 8));
  host.innerHTML = '<div class="vcard"><p class="vlead">' + L("Schaffst du es unter " + fmt(t.toFixed(2)) + " Sekunden?", "Tu fais mieux que " + fmt(t.toFixed(2)) + " secondes ?") + '</p><div id="rnH"></div>' + more() + '</div>';
  rennenBuild($("#rnH"), t);
};
reg({ id: "rennen", sym: "🦌", group: "spiel", name: D("Rentier-Rennen", "Course de rennes"), desc: D("50 Schritte, so schnell du tippen kannst – gegen drei Rentiere. Wer schlägt deine Zeit?", "50 pas, aussi vite que tu peux taper – contre trois rennes. Qui bat ton temps ?"), build: function(h){ rennenBuild(h, 0); } });

/* ---------- Memory ---------- */
var MEMO = ["🎄", "🎅", "🦌", "⛄", "🎁", "🔔", "🍪", "⭐", "🕯️", "🧦"];
function memoBuild(host, target){
  host.innerHTML = '<div class="fx-memo" id="mmG"></div><div class="fx-info" id="mmI"></div><div class="row" style="justify-content:center;margin:10px 0"><button class="btn" id="mmN">' + L("Neu mischen", "Remélanger") + '</button></div><div id="mmS"></div>';
  var first = null, lock = false, moves = 0, found = 0, t0 = 0, iv = null, best = +(lget("xm_memo") || 0);
  function start(){
    var set = XM.shuffle(MEMO).slice(0, 8), cards = XM.shuffle(set.concat(set)); moves = 0; found = 0; t0 = 0; first = null; lock = false; clearInterval(iv);
    $("#mmS").innerHTML = ""; $("#mmI").textContent = L("Finde alle Paare!", "Trouve toutes les paires !");
    $("#mmG").innerHTML = cards.map(function(c, i){ return '<button type="button" class="fx-card" data-i="' + i + '" data-c="' + c + '" aria-label="' + L("Karte", "Carte") + '"><span class="fx-f">' + c + '</span><span class="fx-b">❄️</span></button>'; }).join("");
    $$(".fx-card", host).forEach(function(b){ b.onclick = function(){
      if (lock || b.classList.contains("on") || b.classList.contains("ok")) return;
      if (!t0) { t0 = performance.now(); iv = setInterval(function(){ $("#mmI").textContent = moves + " " + L("Züge", "coups") + " · " + Math.floor((performance.now() - t0) / 1000) + " s"; }, 500); }
      b.classList.add("on");
      if (!first) { first = b; return; }
      moves++; var a = first; first = null; $("#mmI").textContent = moves + " " + L("Züge", "coups") + " · " + Math.floor((performance.now() - t0) / 1000) + " s";
      if (a.dataset.c === b.dataset.c) { a.classList.add("ok"); b.classList.add("ok"); found++; if (found === 8) win(); }
      else { lock = true; setTimeout(function(){ a.classList.remove("on"); b.classList.remove("on"); lock = false; }, 800); }
    }; });
  }
  function win(){
    clearInterval(iv); var secs = Math.round((performance.now() - t0) / 1000), sc = moves; if (!best || sc < best) { best = sc; lset("xm_memo", sc); }
    $("#mmI").innerHTML = '<b>' + L("Geschafft! ", "Bravo ! ") + moves + ' ' + L("Züge in ", "coups en ") + secs + ' s</b> · ' + L("Bestwert ", "Record ") + best + (target ? '<br>' + (moves < target ? L("Du hast die Marke geschlagen! 🎉", "Tu as battu la marque ! 🎉") : L("Zu schlagen: ", "À battre : ") + target + L(" Züge", " coups")) : "");
    XM.confetti(); $("#mmS").appendChild(XM.shareBar(function(){ return XM.link("mem", { m: moves }); }, L("Ich habe das Weihnachts-Memory in " + moves + " Zügen geschafft. Geht es besser?", "J'ai fini le memory de Noël en " + moves + " coups. Tu fais mieux ?")));
  }
  $("#mmN").onclick = start; start();
}
XM.views.mem = function(host, d){
  var m = Math.max(8, Math.min(99, d.m | 0));
  host.innerHTML = '<div class="vcard"><p class="vlead">' + L("Schaffst du es in weniger als " + m + " Zügen?", "Tu fais mieux que " + m + " coups ?") + '</p><div id="mmH"></div>' + more() + '</div>';
  memoBuild($("#mmH"), m);
};
reg({ id: "memo", sym: "🃏", group: "spiel", name: D("Weihnachts-Memory", "Memory de Noël"), desc: D("Acht Paare finden – mit möglichst wenigen Zügen. Ideal für zwischendurch.", "Trouve huit paires – avec le moins de coups possible. Idéal pour une petite pause."), build: function(h){ memoBuild(h, 0); } });

Object.assign(XM.COL, { rubbel: ["#b8590a", "#f0a020"], fangen: ["#c4162b", "#f0527a"], rennen: ["#1d7a47", "#4cc36e"], memo: ["#6a2c91", "#b05cd6"] });
})();
