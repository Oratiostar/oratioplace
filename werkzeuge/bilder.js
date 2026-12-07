/* Oratio – Bilder-Bibliothek: Zeichnungen (SVG) für Lektionen. Alle Beschriftungen kommen vom Aufrufer (Zielsprache). */
(function(){
var C = { b: "#2f6fd0", r: "#d64545", g: "#2f9e44", o: "#f08c00", p: "#8e44ad", t: "#0ca5a5", y: "#f2b705", k: "#6b7280" };
function esc(s){ return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
function svg(w, h, inner, label){ return '<svg class="obs" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(label || "") + '" xmlns="http://www.w3.org/2000/svg" font-family="Inter,system-ui,sans-serif">' + inner + '</svg>'; }
function T(x, y, s, o){ o = o || {}; return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o.a || "middle") + '" font-size="' + (o.s || 12) + '" font-weight="' + (o.w || 600) + '" fill="' + (o.f || "currentColor") + '"' + (o.o ? ' opacity="' + o.o + '"' : "") + '>' + esc(s) + '</text>'; }
function R(x, y, w, h, f, o){ o = o || {}; return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (o.r == null ? 8 : o.r) + '" fill="' + f + '" stroke="' + (o.st || "none") + '" stroke-width="' + (o.sw || 2) + '"' + (o.fo ? ' fill-opacity="' + o.fo + '"' : "") + '/>'; }
function Lm(x1, y1, x2, y2, c, w, d){ return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || "currentColor") + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (d ? ' stroke-dasharray="' + d + '"' : "") + '/>'; }
function Ci(x, y, r, f, o){ o = o || {}; return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '" stroke="' + (o.st || "none") + '" stroke-width="' + (o.sw || 2) + '"' + (o.fo ? ' fill-opacity="' + o.fo + '"' : "") + '/>'; }
function Em(x, y, e, s){ return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (s || 28) + '">' + e + '</text>'; }
function arrow(x1, y1, x2, y2, c){ var a = Math.atan2(y2 - y1, x2 - x1), l = 8; return Lm(x1, y1, x2, y2, c, 3) + '<path d="M' + x2 + ' ' + y2 + ' L' + (x2 - l * Math.cos(a - .5)) + ' ' + (y2 - l * Math.sin(a - .5)) + ' L' + (x2 - l * Math.cos(a + .5)) + ' ' + (y2 - l * Math.sin(a + .5)) + ' Z" fill="' + (c || "currentColor") + '"/>'; }
var FILL = "color-mix(in srgb,currentColor 7%,transparent)";

/* Einzelne Uhr als Gruppe (Mittelpunkt cx,cy; Radius r) */
function clockG(cx, cy, r, h, m){
  var s = Ci(cx, cy, r, "var(--card,#fff)", { st: "currentColor", sw: 3 });
  for (var i = 1; i <= 12; i++) { var a = i * Math.PI / 6; s += T(cx + (r - 13) * Math.sin(a), cy - (r - 13) * Math.cos(a) + 4.5, i, { s: r > 50 ? 13 : 11, w: 700 }); }
  for (var j = 0; j < 60; j++) { var b = j * Math.PI / 30, l = j % 5 ? 3 : 6; s += Lm(cx + r * Math.sin(b), cy - r * Math.cos(b), cx + (r - l) * Math.sin(b), cy - (r - l) * Math.cos(b), "currentColor", j % 5 ? 1 : 2); }
  var ha = ((h % 12) + m / 60) * Math.PI / 6, ma = m * Math.PI / 30;
  s += Lm(cx, cy, cx + r * .5 * Math.sin(ha), cy - r * .5 * Math.cos(ha), C.b, 5) + Lm(cx, cy, cx + r * .76 * Math.sin(ma), cy - r * .76 * Math.cos(ma), C.r, 3) + Ci(cx, cy, 4, "currentColor");
  return s;
}
function pad(n){ return (n < 10 ? "0" : "") + n; }
/* list: [{h,m,t}] – t = ausgesprochene Zeit (Zielsprache) */
function clocks(list, label){
  var n = list.length, w = 360, cw = w / n, r = Math.min(62, cw / 2 - 8), s = "";
  list.forEach(function(c, i){ var cx = cw * i + cw / 2; s += clockG(cx, r + 10, r, c.h, c.m) + '<text x="' + cx + '" y="' + (2 * r + 38) + '" text-anchor="middle" font-size="19" font-weight="800" fill="' + C.b + '">' + pad(c.h) + ':' + pad(c.m) + '</text>' + wrapT(cx, 2 * r + 56, c.t, Math.floor(cw / 7.2), 12); });
  return svg(w, 2 * r + 56 + 16 * 2 + 4, s, label || "Uhren");
}
function wrapT(x, y, text, max, size){
  var words = String(text || "").split(" "), lines = [], cur = "";
  words.forEach(function(w){ if ((cur + " " + w).trim().length > max && cur) { lines.push(cur); cur = w; } else cur = (cur + " " + w).trim(); });
  if (cur) lines.push(cur);
  return lines.map(function(l, i){ return T(x, y + i * (size + 3), l, { s: size, w: 600 }); }).join("");
}
function week(days, weekendFrom, note){
  var s = "", w = 360, cw = 46;
  days.forEach(function(d, i){ var we = i >= (weekendFrom == null ? 5 : weekendFrom), x = 8 + i * (cw + 4); s += R(x, 18, cw, 64, we ? "rgba(214,69,69,.14)" : "rgba(47,111,208,.12)", { st: we ? C.r : C.b, sw: 2 }) + T(x + cw / 2, 46, d.slice(0, 2).toUpperCase(), { s: 17, w: 800, f: we ? C.r : C.b }) + T(x + cw / 2, 68, d.length > 8 ? d.slice(0, 7) + "." : d, { s: d.length > 7 ? 9 : 10.5 }); });
  if (note) { s += R(8, 96, 4 * (cw + 4) + cw - 4 - 0, 22, "rgba(47,111,208,.12)", { r: 6 }) + T(8 + (5 * cw + 16) / 2 - 6, 111, note[0], { s: 11 }) + R(8 + 5 * (cw + 4) - 4 + 2, 96, 2 * cw + 6, 22, "rgba(214,69,69,.14)", { r: 6 }) + T(8 + 5 * (cw + 4) + cw + 1, 111, note[1], { s: 11 }); }
  return svg(w, 128, s, "Woche");
}
/* months: 12 Namen; seasons: 4 Namen (Winter, Frühling, Sommer, Herbst) */
function months(m, seasons){
  var cols = [C.b, C.g, C.o, C.r], em = ["❄️", "🌸", "☀️", "🍂"], order = [[11, 0, 1], [2, 3, 4], [5, 6, 7], [8, 9, 10]], s = "";
  order.forEach(function(g, k){ var x = 8 + k * 88; s += R(x, 8, 84, 150, cols[k], { fo: .14, st: cols[k] }) + Em(x + 42, 34, em[k], 24) + T(x + 42, 54, seasons[k], { s: 12, w: 800, f: cols[k] }); g.forEach(function(i, j){ s += T(x + 42, 82 + j * 26, m[i], { s: 13 }); }); });
  return svg(360, 166, s, "Jahr");
}
/* Körper */
function body(L){
  var s = '<g stroke="currentColor" stroke-width="3" fill="' + FILL + '" stroke-linejoin="round" stroke-linecap="round">' +
    Ci(180, 38, 24, FILL, {st:"currentColor",sw:3}).replace("fill-opacity", "x") +
    '<rect x="166" y="60" width="28" height="14" rx="5"/>' +
    '<path d="M142 78 Q180 68 218 78 L226 150 L206 154 L204 112 L196 118 L196 188 L164 188 L164 118 L156 112 L154 154 L134 150 Z"/>' +
    '<path d="M164 188 L160 262 L178 262 L180 196 M196 188 L200 262 L182 262"/>' +
    '<path d="M134 150 L124 190 M226 150 L236 190"/>' + '<ellipse cx="124" cy="198" rx="8" ry="11"/><ellipse cx="236" cy="198" rx="8" ry="11"/>' +
    '<ellipse cx="166" cy="268" rx="13" ry="7"/><ellipse cx="194" cy="268" rx="13" ry="7"/></g>';
  s += Ci(172, 34, 2.6, "currentColor") + Ci(188, 34, 2.6, "currentColor") + '<path d="M174 47 Q180 52 186 47" stroke="currentColor" stroke-width="2" fill="none"/>';
  function lab(tx, ty, px, py, key, anchor){ if (!L[key]) return ""; return Lm(px, py, anchor === "end" ? tx + 3 : tx - 3, ty - 4, C.k, 1.4, "3 3") + Ci(px, py, 3, C.r) + T(tx, ty, L[key], { a: anchor, s: 12.5, w: 700 }); }
  s += lab(110, 18, 172, 20, "kopf", "end") + lab(110, 42, 160, 36, "ohr", "end") + lab(250, 30, 180, 40, "nase", "start") + lab(250, 52, 180, 49, "mund", "start") + lab(250, 80, 186, 67, "hals", "start") +
    lab(100, 96, 150, 90, "schulter", "end") + lab(250, 118, 210, 118, "brust", "start") + lab(250, 150, 190, 150, "bauch", "start") + lab(80, 160, 130, 160, "arm", "end") + lab(70, 205, 118, 200, "hand", "end") +
    lab(250, 210, 197, 210, "bein", "start") + lab(100, 235, 168, 235, "knie", "end") + lab(250, 275, 200, 270, "fuss", "start") + lab(110, 275, 160, 270, "zeh", "end");
  return svg(360, 290, s, "Körper");
}
/* Stammbaum: L = {gv,gm,gv2,gm2,onkel,tante,vater,mutter,ich,bruder,schwester,wir (Titel)} */
function tree(L){
  function box(x, y, t, c, w){ w = w || 74; return R(x - w / 2, y, w, 30, c, { fo: .16, st: c, r: 10 }) + T(x, y + 19.5, t, { s: 12.5, w: 700 }); }
  var s = "";
  s += Lm(45, 52, 45, 60, C.k) + Lm(135, 52, 135, 60, C.k) + Lm(45, 60, 135, 60, C.k) + Lm(90, 60, 90, 78, C.k);
  s += Lm(225, 52, 225, 60, C.k) + Lm(315, 52, 315, 60, C.k) + Lm(225, 60, 315, 60, C.k) + Lm(270, 60, 270, 78, C.k);
  s += box(45, 22, L.gv, C.b) + box(135, 22, L.gm, C.r) + box(225, 22, L.gv2, C.b) + box(315, 22, L.gm2, C.r);
  s += box(90, 78, L.vater, C.b) + box(270, 78, L.mutter, C.r);
  s += Lm(127, 93, 233, 93, C.k, 3) + Ci(180, 93, 8, C.y, { st: C.o });
  s += Lm(180, 101, 180, 128, C.k) + Lm(86, 128, 274, 128, C.k) + Lm(86, 128, 86, 142, C.k) + Lm(180, 128, 180, 142, C.k) + Lm(274, 128, 274, 142, C.k);
  s += box(86, 142, L.bruder, C.b) + box(180, 142, L.ich, C.o, 86) + box(274, 142, L.schwester, C.r);
  return svg(360, 182, s, L.wir || "Familie");
}
/* Wohnungsgrundriss: L = {schlaf, bad, kueche, wohn, flur, balkon} */
function rooms(L){
  var s = R(8, 8, 344, 200, FILL, { st: "currentColor", sw: 3, r: 6 });
  function room(x, y, w, h, c, name, e){ return R(x, y, w, h, c, { fo: .17, st: c, r: 4 }) + T(x + w / 2, y + h / 2 + 18, name, { s: 12.5, w: 700 }) + Em(x + w / 2, y + h / 2 - 2, e, 24); }
  s += room(12, 12, 120, 90, C.p, L.schlaf, "🛏️") + room(136, 12, 70, 90, C.t, L.bad, "🛁") + room(210, 12, 138, 90, C.o, L.kueche, "🍳") + room(12, 106, 190, 98, C.b, L.wohn, "🛋️") + room(206, 106, 62, 98, C.k, L.flur, "🚪") + room(272, 106, 76, 98, C.g, L.balkon, "🪴");
  return svg(360, 216, s, "Wohnung");
}
/* Präpositionen: L = [in, auf, unter, neben, vor, hinter, ueber, zwischen, an] */
function prep(L){
  function cell(i, draw){ var cx = 8 + (i % 3) * 118, cy = 8 + Math.floor(i / 3) * 100; return '<g transform="translate(' + cx + ' ' + cy + ')">' + R(0, 0, 112, 94, FILL, { st: "rgba(128,128,128,.35)", sw: 1.5, r: 10 }) + draw + T(56, 87, L[i], { s: 13, w: 800, f: C.b }) + '</g>'; }
  var box = function(x, y, w, h, o){ return R(x, y, w, h, o || "rgba(240,140,0,.3)", { st: C.o, sw: 2.5, r: 3 }); }, ball = function(x, y){ return Ci(x, y, 9, C.r, { st: "#8b1e1e", sw: 1.5 }); };
  var g = [];
  g[0] = R(34, 30, 44, 38, "rgba(240,140,0,.12)", { st: C.o, sw: 2.5, r: 3, }) + ball(56, 56);
  g[1] = box(30, 46, 52, 24) + ball(56, 36);
  g[2] = box(26, 20, 60, 22) + ball(56, 60);
  g[3] = box(14, 40, 40, 30) + ball(80, 60);
  g[4] = box(48, 30, 40, 36, "rgba(240,140,0,.3)") + ball(34, 62);
  g[5] = ball(66, 48) + box(40, 34, 40, 36, "rgba(240,140,0,.55)");
  g[6] = box(30, 56, 52, 18) + ball(56, 24) + Lm(56, 36, 56, 52, C.k, 1.4, "3 3");
  g[7] = box(12, 40, 32, 30) + box(68, 40, 32, 30) + ball(56, 60);
  g[8] = R(94, 14, 6, 66, "rgba(128,128,128,.45)", { r: 1 }) + ball(86, 42);
  var s = ""; for (var i = 0; i < 9; i++) s += cell(i, g[i]);
  return svg(360, 308, s, "Präpositionen");
}
/* Stadtplan mit Weg. L = {bahnhof, post, markt, apotheke, schule, park, start, geradeaus, links, rechts} */
function map(L){
  var s = R(4, 4, 352, 232, "rgba(47,158,68,.07)", { r: 10 });
  s += R(4, 104, 352, 30, "rgba(128,128,128,.28)", { r: 0 }) + R(160, 4, 30, 232, "rgba(128,128,128,.28)", { r: 0 });
  s += Lm(10, 119, 350, 119, "#fff", 2, "8 8") + Lm(175, 10, 175, 230, "#fff", 2, "8 8");
  function b(x, y, e, t, c){ return R(x, y, 66, 54, c, { fo: .16, st: c, r: 8 }) + Em(x + 33, y + 28, e, 26) + T(x + 33, y + 47, t, { s: 11, w: 700 }); }
  s += b(22, 30, "🚉", L.bahnhof, C.b) + b(88, 30, "📮", L.post, C.o) + b(220, 30, "🛒", L.markt, C.g) + b(288, 30, "🏫", L.schule, C.p) + b(22, 148, "💊", L.apotheke, C.r) + b(220, 160, "🌳", L.park, C.t);
  s += Ci(175, 206, 11, C.y, { st: C.o, sw: 3 }) + T(206, 210, L.start, { s: 11, w: 800 });
  s += Lm(175, 195, 175, 128, C.r, 4) + Lm(175, 119, 120, 119, C.r, 4) + arrow(130, 119, 112, 119, C.r);
  s += T(188, 170, "↑ " + L.geradeaus, { a: "start", s: 11, f: C.r, w: 800 }) + T(140, 112, "← " + L.links, { s: 11, f: C.r, w: 800 }) + T(264, 120, L.rechts + " →", { s: 11, f: C.k, w: 700, o: .0 });
  return svg(360, 244, s, "Stadtplan");
}
/* Zeitleiste: zones ["Vergangenheit","Gegenwart","Zukunft"], marks [{p:0..1, t, u}] */
function timeline(zones, marks, label){
  var s = "", zc = [C.k, C.g, C.b];
  zones.forEach(function(z, i){ s += R(8 + i * 115, 10, 113, 26, zc[i], { fo: .18, st: zc[i], r: 6 }) + T(8 + i * 115 + 56, 28, z, { s: 12, w: 800, f: zc[i] }); });
  s += arrow(10, 62, 350, 62, C.k);
  marks.forEach(function(m){ var x = 8 + m.p * 344, y = m.up ? 96 : 96; s += Ci(x, 62, 6, m.c || C.o, { st: "#fff", sw: 2 }) + Lm(x, 68, x, 84, C.k, 1.5) + wrapT(x, 98, m.t, 17, 12).replace(/font-weight="600"/g, 'font-weight="800"') + (m.u ? wrapT(x, 98 + 16 * Math.ceil(String(m.t).length / 17) + 4, m.u, 19, 10.5) : ""); });
  return svg(360, 190, s, label || "Zeitleiste");
}
/* Ablauf: steps [text]; vertical if >3 */
function flow(steps, label){
  var n = steps.length, s = "", col = [C.b, C.g, C.o, C.r, C.p, C.t];
  if (n <= 4) { var w = 360 / n - 14; steps.forEach(function(t, i){ var x = 8 + i * (w + 14); s += R(x, 20, w, 62, col[i % 6], { fo: .15, st: col[i % 6], r: 12 }) + wrapT(x + w / 2, 46, t, Math.floor(w / 6.4), 12.5) + (i < n - 1 ? arrow(x + w + 1, 51, x + w + 13, 51, C.k) : ""); }); return svg(360, 100, s, label || "Ablauf"); }
  steps.forEach(function(t, i){ var y = 8 + i * 52; s += R(20, y, 320, 38, col[i % 6], { fo: .15, st: col[i % 6], r: 10 }) + T(180, y + 24, t, { s: 13 }) + (i < n - 1 ? arrow(180, y + 38, 180, y + 50, C.k) : ""); });
  return svg(360, 8 + n * 52, s, label || "Ablauf");
}
/* Satzbau: cells [{t, r}] r = "v" (Verb, rot), "s" (Subjekt blau), "" (normal), pos zählt mit */
function sentence(cells, label){
  var s = "", x = 8, pos = 1;
  var tot = cells.reduce(function(a, c){ return a + Math.max(48, String(c.t).length * 8.4 + 22); }, 0) + (cells.length - 1) * 6, k = tot > 344 ? 344 / tot : 1;
  cells.forEach(function(c){ var w = Math.max(48, String(c.t).length * 8.4 + 22) * k, col = c.r === "v" ? C.r : c.r === "s" ? C.b : c.r === "o" ? C.o : C.k;
    s += R(x, 30, w, 38, col, { fo: .17, st: col, r: 9 }) + T(x + w / 2, 54, c.t, { s: 13 * (k < .9 ? .88 : 1), w: 700 }) + T(x + w / 2, 20, c.n != null ? c.n : pos, { s: 12, w: 800, f: col }) ; x += w + 6 * k; pos++; });
  return svg(360, 84, s, label || "Satzbau");
}
/* Satzklammer: cells [{t, r}] – r "a" erstes Verb, "b" zweites Verb */
function klammer(cells, label){
  var s = "", x = 8, xs = [];
  var tot = cells.reduce(function(a, c){ return a + Math.max(40, String(c.t).length * 8.4 + 18); }, 0) + (cells.length - 1) * 5, k = tot > 344 ? 344 / tot : 1;
  cells.forEach(function(c){ var w = Math.max(40, String(c.t).length * 8.4 + 18) * k, col = c.r ? C.r : C.k; xs.push([x, w, c.r]);
    s += R(x, 48, w, 36, col, { fo: c.r ? .2 : .1, st: col, r: 8 }) + T(x + w / 2, 71, c.t, { s: 12.5 * (k < .9 ? .9 : 1), w: 700 }); x += w + 5 * k; });
  var a = xs.filter(function(q){ return q[2] === "a"; })[0], b = xs.filter(function(q){ return q[2] === "b"; })[0];
  if (a && b) { var ax = a[0] + a[1] / 2, bx = b[0] + b[1] / 2; s += '<path d="M' + ax + ' 46 Q' + ((ax + bx) / 2) + ' -6 ' + bx + ' 46" fill="none" stroke="' + C.r + '" stroke-width="3" stroke-linecap="round"/>'; }
  return svg(360, 96, s, label || "Satzklammer");
}
/* Emoji-Raster mit Beschriftung: items [emoji, text, "m"|"f"|"n"|""], cols */
function grid(items, cols, label){
  cols = cols || 3; var cw = 360 / cols, rows = Math.ceil(items.length / cols), s = "", gc = { m: C.b, f: C.r, n: C.g, pl: C.p, "": "currentColor" };
  items.forEach(function(it, i){ var x = (i % cols) * cw + cw / 2, y = Math.floor(i / cols) * 86; s += R((i % cols) * cw + 5, y + 4, cw - 10, 78, FILL, { st: "rgba(128,128,128,.25)", sw: 1.2, r: 12 }) + Em(x, y + 40, it[0], 30) + T(x, y + 68, it[1], { s: Math.min(13, (cw - 14) / (String(it[1]).length * .62)), w: 700, f: gc[it[2] || ""] }); });
  return svg(360, rows * 86 + 6, s, label || "Bilder");
}
/* Farben: items [[hex, name]] */
function colors(items){
  var cw = 360 / Math.min(items.length, 4), s = "";
  items.forEach(function(c, i){ var x = (i % 4) * cw, y = Math.floor(i / 4) * 78; s += Ci(x + cw / 2, y + 30, 22, c[0], { st: "rgba(128,128,128,.5)", sw: 1.5 }) + T(x + cw / 2, y + 70, c[1], { s: 12.5, w: 700 }); });
  return svg(360, Math.ceil(items.length / 4) * 78 + 4, s, "Farben");
}
/* Balken-Vergleich: items [[label, value 0..1, color]] */
function bars(items, label){
  var s = "", w = 360 / items.length;
  items.forEach(function(it, i){ var h = 20 + it[1] * 110, x = i * w + 14; s += R(x, 150 - h, w - 28, h, it[2] || C.b, { fo: .85, r: 8 }) + T(x + (w - 28) / 2, 168, it[0], { s: 12.5, w: 800 }); });
  return svg(360, 178, s, label || "Vergleich");
}
/* Tonnen: items [[color, title, what]] */
function bins(items){
  var s = "", w = 360 / items.length;
  items.forEach(function(it, i){ var x = i * w + w / 2; s += '<path d="M' + (x - 22) + ' 40 L' + (x - 19) + ' 110 L' + (x + 19) + ' 110 L' + (x + 22) + ' 40 Z" fill="' + it[0] + '" stroke="rgba(0,0,0,.35)" stroke-width="2"/>' + R(x - 25, 30, 50, 12, it[0], { r: 4, st: "rgba(0,0,0,.35)" }) + Ci(x - 14, 118, 5, "#444") + Ci(x + 14, 118, 5, "#444") + T(x, 144, it[1], { s: 12, w: 800 }) + wrapT(x, 160, it[2], Math.floor(w / 6), 10.5); });
  return svg(360, 214, s, "Mülltonnen");
}
/* Fälle/Karten: items [[title, sub, color]] */
function cards(items, cols, label){
  cols = cols || 2; var cw = 360 / cols - 8, s = "", col = [C.b, C.g, C.o, C.r, C.p, C.t];
  items.forEach(function(it, i){ var x = 4 + (i % cols) * (cw + 8), y = 4 + Math.floor(i / cols) * 70, c = it[2] || col[i % 6]; s += R(x, y, cw, 62, c, { fo: .14, st: c, r: 12 }) + T(x + cw / 2, y + 26, it[0], { s: 14, w: 800, f: c }) + wrapT(x + cw / 2, y + 45, it[1], Math.floor(cw / 6.4), 11.5); });
  return svg(360, Math.ceil(items.length / cols) * 70 + 8, s, label || "Übersicht");
}
/* Gewaltenteilung / Säulen: items [[title, sub, emoji]] */
function pillars(items, roof){
  var n = items.length, w = 360 / n, s = '<path d="M8 40 L180 8 L352 40 Z" fill="rgba(128,128,128,.15)" stroke="currentColor" stroke-width="2.5"/>' + T(180, 34, roof || "", { s: 12.5, w: 800 }), col = [C.b, C.g, C.o, C.r];
  items.forEach(function(it, i){ var x = i * w + w / 2; s += R(x - w / 2 + 12, 48, w - 24, 110, col[i % 4], { fo: .14, st: col[i % 4], r: 8 }) + Em(x, 82, it[2], 26) + T(x, 108, it[0], { s: 12.5, w: 800 }) + wrapT(x, 124, it[1], Math.floor((w - 28) / 6.2), 11); });
  s += R(8, 162, 344, 12, "rgba(128,128,128,.3)", { r: 3 });
  return svg(360, 180, s, "Säulen");
}
/* Telefon-Tastatur */
function keypad(){ var s = R(110, 4, 140, 190, FILL, { st: "currentColor", sw: 3, r: 20 }) + R(122, 16, 116, 28, C.b, { fo: .15, r: 6 }) + T(180, 36, "0151 …", { s: 14, w: 800 }), k = ["1", "2 ABC", "3 DEF", "4 GHI", "5 JKL", "6 MNO", "7 PQRS", "8 TUV", "9 WXYZ", "*", "0", "#"]; k.forEach(function(t, i){ var x = 122 + (i % 3) * 40, y = 52 + Math.floor(i / 3) * 34; s += R(x, y, 36, 30, "rgba(128,128,128,.18)", { r: 8 }) + T(x + 18, y + 20, t.split(" ")[0], { s: 14, w: 800 }) + (t.split(" ")[1] ? T(x + 18, y + 27, t.split(" ")[1], { s: 5.5, w: 600, o: .7 }) : ""); }); return svg(360, 200, s, "Telefon"); }
/* Wage / Geld */
function money(items){ var s = "", n = items.length, w = 360 / n; items.forEach(function(it, i){ var x = i * w + w / 2; s += it[2] === "c" ? Ci(x, 40, 24, C.y, { st: C.o, sw: 3 }) + T(x, 46, it[0], { s: 15, w: 800, f: "#6b4a00" }) : R(x - 34, 16, 68, 40, C.g, { fo: .22, st: C.g, r: 6 }) + T(x, 42, it[0], { s: 16, w: 800 }) + T(x, 84, it[1], { s: 11.5, w: 700 }); if (it[2] === "c") s += T(x, 84, it[1], { s: 11.5, w: 700 }); }); return svg(360, 96, s, "Geld"); }

/* wo? / wohin? : L = {wo, wohin, dat, akk, ex1, ex2} */
function wohin(L){
  function table(x){ return R(x, 92, 76, 10, "rgba(240,140,0,.4)", { st: C.o, sw: 2.5, r: 3 }) + Lm(x + 8, 102, x + 8, 134, C.o, 4) + Lm(x + 68, 102, x + 68, 134, C.o, 4); }
  var s = R(4, 4, 172, 188, FILL, { st: "rgba(128,128,128,.35)", sw: 1.5, r: 12 }) + R(184, 4, 172, 188, FILL, { st: "rgba(128,128,128,.35)", sw: 1.5, r: 12 });
  s += table(26) + Ci(64, 80, 11, C.r, { st: "#8b1e1e", sw: 1.5 }) + T(90, 30, L.wo, { s: 20, w: 800, f: C.b }) + T(90, 50, L.dat, { s: 13, w: 700, f: C.k }) + T(90, 158, L.ex1, { s: 12, w: 700 }) + T(90, 176, "⏸", { s: 14 });
  s += table(206) + Ci(214, 56, 11, C.r, { st: "#8b1e1e", sw: 1.5 }) + arrow(226, 62, 246, 84, C.r) + T(270, 30, L.wohin, { s: 20, w: 800, f: C.g }) + T(270, 50, L.akk, { s: 13, w: 700, f: C.k }) + T(270, 158, L.ex2, { s: 12, w: 700 }) + T(270, 176, "➜", { s: 14 });
  return svg(360, 198, s, "wo? wohin?");
}
function rowCells(cells, y){
  var tot = cells.reduce(function(a, c){ return a + Math.max(44, String(c.t).length * 8.2 + 20); }, 0) + (cells.length - 1) * 6, k = tot > 344 ? 344 / tot : 1, x = 8, s = "";
  cells.forEach(function(c){ var w = Math.max(44, String(c.t).length * 8.2 + 20) * k, col = c.r === "v" ? C.r : c.r === "s" ? C.b : c.r === "o" ? C.o : c.r === "g" ? C.g : C.k;
    s += R(x, y + 14, w, 34, col, { fo: .17, st: col, r: 9 }) + T(x + w / 2, y + 36, c.t, { s: 12.5 * (k < .9 ? .88 : 1), w: 700 }) + (c.n ? T(x + w / 2, y + 9, c.n, { s: 10, w: 800, f: col }) : ""); x += w + 6 * k; });
  return s;
}
/* zwei Sätze untereinander mit Pfeil: a, b = Zellen; la, lb = Beschriftungen */
function duo(a, b, la, lb, mid){
  var s = T(8, 12, la, { a: "start", s: 11.5, w: 800, f: C.k }) + rowCells(a, 22) + arrow(180, 78, 180, 100, C.k) + T(196, 94, mid || "", { a: "start", s: 11, w: 700, f: C.k }) + T(8, 118, lb, { a: "start", s: 11.5, w: 800, f: C.k }) + rowCells(b, 128);
  return svg(360, 186, s, "Umformung");
}
/* E-Mail: L = {betreff, anrede, text, gruss, name, von, an, bt} */
function mail(L){
  var s = R(8, 6, 344, 196, "var(--card,#fff)", { st: "currentColor", sw: 2.5, r: 10 }) + R(8, 6, 344, 28, C.b, { fo: .15, r: 10 }) + T(20, 25, "✉️  " + L.bt, { a: "start", s: 13, w: 800 });
  s += T(20, 52, L.an, { a: "start", s: 11.5, w: 600, o: .75 }) + Lm(20, 60, 340, 60, C.k, 1);
  s += R(14, 66, 332, 22, C.o, { fo: .18, r: 6 }) + T(24, 82, L.betreff, { a: "start", s: 12, w: 800 });
  s += R(14, 96, 332, 22, C.g, { fo: .18, r: 6 }) + T(24, 112, L.anrede, { a: "start", s: 12, w: 700 });
  s += R(14, 124, 332, 40, C.b, { fo: .1, r: 6 }) + T(24, 140, L.text, { a: "start", s: 12, w: 600 }) + Lm(24, 150, 250, 150, C.k, 2, "2 4") + Lm(24, 157, 200, 157, C.k, 2, "2 4");
  s += R(14, 170, 332, 28, C.r, { fo: .15, r: 6 }) + T(24, 183, L.gruss, { a: "start", s: 12, w: 700 }) + T(24, 195, L.name, { a: "start", s: 11, w: 600 });
  return svg(360, 208, s, "E-Mail");
}
window.OB = { wohin: wohin, duo: duo, mail: mail, svg: svg, clock: clocks, week: week, months: months, body: body, tree: tree, rooms: rooms, prep: prep, map: map, timeline: timeline, flow: flow, sentence: sentence, klammer: klammer, grid: grid, colors: colors, bars: bars, bins: bins, cards: cards, pillars: pillars, keypad: keypad, money: money };
})();
