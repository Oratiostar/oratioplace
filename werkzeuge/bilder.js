/* Oratio – Bilder-Bibliothek: Zeichnungen (SVG) für Lektionen. Alle Beschriftungen kommen vom Aufrufer (Zielsprache). */
(function(){
var C = { b: "#34588f", r: "#a8402f", g: "#4a7a38", o: "#b86e12", p: "#74457f", t: "#2b7a78", y: "#d9a520", k: "#7a6f60" };
function esc(s){ return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
function svg(w, h, inner, label){ return '<svg class="obs" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(label || "") + '" xmlns="http://www.w3.org/2000/svg" font-family="Inter,system-ui,sans-serif">' + inner + '</svg>'; }
function T(x, y, s, o){ o = o || {}; return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o.a || "middle") + '" font-size="' + (o.s || 12) + '" font-weight="' + (o.w || 600) + '" fill="' + pm(o.f || "currentColor") + '"' + (o.o ? ' opacity="' + o.o + '"' : "") + '>' + esc(s) + '</text>'; }
function R(x, y, w, h, f, o){ o = o || {}; return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (o.r == null ? 6 : Math.min(o.r, 7)) + '" fill="' + pm(f) + '" stroke="' + pm(o.st || "none") + '" stroke-width="' + (o.sw && o.sw > 2.2 ? o.sw : 1.4) + '"' + (o.fo ? ' fill-opacity="' + o.fo + '"' : "") + '/>'; }
function Lm(x1, y1, x2, y2, c, w, d){ return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || "currentColor") + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (d ? ' stroke-dasharray="' + d + '"' : "") + '/>'; }
function Ci(x, y, r, f, o){ o = o || {}; return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '" stroke="' + (o.st || "none") + '" stroke-width="' + (o.sw || 2) + '"' + (o.fo ? ' fill-opacity="' + o.fo + '"' : "") + '/>'; }
function Em(x, y, e, s){ return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (s || 28) + '">' + e + '</text>'; }
function arrow(x1, y1, x2, y2, c){ var a = Math.atan2(y2 - y1, x2 - x1), l = 8; return Lm(x1, y1, x2, y2, c, 3) + '<path d="M' + x2 + ' ' + y2 + ' L' + (x2 - l * Math.cos(a - .5)) + ' ' + (y2 - l * Math.sin(a - .5)) + ' L' + (x2 - l * Math.cos(a + .5)) + ' ' + (y2 - l * Math.sin(a + .5)) + ' Z" fill="' + (c || "currentColor") + '"/>'; }
var PM = { "#2f6fd0": "#34588f", "#d64545": "#a8402f", "#2f9e44": "#4a7a38", "#f08c00": "#b86e12", "#8e44ad": "#74457f", "#0ca5a5": "#2b7a78", "#f2b705": "#d9a520", "#6b7280": "#7a6f60", "rgba(47,111,208,.12)": "rgba(52,88,143,.12)", "rgba(214,69,69,.14)": "rgba(168,64,47,.12)" };
function pm(c){ return PM[c] || c; }
var FILL = "color-mix(in srgb,currentColor 7%,transparent)";

/* Einzelne Uhr als Gruppe (Mittelpunkt cx,cy; Radius r) */
function clockG(cx, cy, r, h, m){
  var s = '<circle cx="' + cx + '" cy="' + (cy + 1.5) + '" r="' + (r + 4) + '" fill="rgba(0,0,0,.16)"/>' + Ci(cx, cy, r + 3, "#eceef2", { st: "#c7cbd3", sw: 1 }) + Ci(cx, cy, r - 2, "#ffffff", { st: "#d7dae0", sw: 1 });
  for (var j = 0; j < 60; j++) { var b = j * Math.PI / 30, big = j % 5 === 0, l = big ? r * .1 : r * .045; s += Lm(cx + (r - 5) * Math.sin(b), cy - (r - 5) * Math.cos(b), cx + (r - 5 - l) * Math.sin(b), cy - (r - 5 - l) * Math.cos(b), "#1b1d22", big ? Math.max(1.8, r * .035) : .8); }
  for (var i = 1; i <= 12; i++) { var a = i * Math.PI / 6; s += '<text x="' + (cx + r * .70 * Math.sin(a)) + '" y="' + (cy - r * .70 * Math.cos(a) + r * .095) + '" text-anchor="middle" font-size="' + Math.max(9, r * .27) + '" font-weight="800" fill="#1b1d22" style="font-family:-apple-system,\'Helvetica Neue\',Arial,sans-serif">' + i + '</text>'; }
  var ha = ((h % 12) + m / 60) * Math.PI / 6, ma = m * Math.PI / 30;
  function hand(a, len, w, back){ var sx = Math.sin(a), sy = -Math.cos(a), px = -sy, py = sx; return '<path d="M' + (cx - sx * back + px * w) + ' ' + (cy - sy * back + py * w) + ' L' + (cx + sx * len + px * w * .35) + ' ' + (cy + sy * len + py * w * .35) + ' L' + (cx + sx * len - px * w * .35) + ' ' + (cy + sy * len - py * w * .35) + ' L' + (cx - sx * back - px * w) + ' ' + (cy - sy * back - py * w) + ' Z" fill="#1b1d22"/>'; }
  s += hand(ha, r * .45, Math.max(2.4, r * .06), r * .1) + hand(ma, r * .66, Math.max(1.8, r * .045), r * .12) + Ci(cx, cy, Math.max(3.5, r * .07), "#d63031") + Ci(cx, cy, 1.4, "#fff");
  return s;
}
function pad(n){ return (n < 10 ? "0" : "") + n; }
/* list: [{h,m,t}] – t = ausgesprochene Zeit (Zielsprache) */
function clocks(list, label){
  var n = list.length, w = 360, cols = n > 3 ? Math.ceil(n / 2) : n, rows = Math.ceil(n / cols), cw = w / cols, r = Math.min(60, cw / 2 - 10), rh = 2 * r + 74, s = "";
  list.forEach(function(c, i){ var cx = cw * (i % cols) + cw / 2, oy = Math.floor(i / cols) * rh; s += clockG(cx, oy + r + 8, r, c.h, c.m) + '<text x="' + cx + '" y="' + (oy + 2 * r + 36) + '" text-anchor="middle" font-size="19" font-weight="800" fill="' + C.b + '">' + pad(c.h) + ':' + pad(c.m) + '</text>' + wrapT(cx, oy + 2 * r + 54, c.t, Math.floor(cw / 7.2), 12.5); });
  return svg(w, rows * rh + 6, s, label || "Uhren");
}
function wrapT(x, y, text, max, size){
  var words = String(text || "").split(" "), lines = [], cur = "";
  words.forEach(function(w){ if ((cur + " " + w).trim().length > max && cur) { lines.push(cur); cur = w; } else cur = (cur + " " + w).trim(); });
  if (cur) lines.push(cur);
  return lines.map(function(l, i){ return T(x, y + i * (size + 3), l, { s: size, w: 600 }); }).join("");
}
function week(days, weekendFrom, note){
  var wf = weekendFrom == null ? 5 : weekendFrom, n = wf, gap = 6, cw = Math.floor((344 - (n - 1) * gap) / n), s = "", ml = 0;
  days.forEach(function(d){ ml = Math.max(ml, d.length); });
  var fs = Math.min(13, Math.floor(cw * .84 / (ml * .6) * 10) / 10);
  function box(i, x, y){ var we = i >= wf, d = days[i]; return R(x, y, cw, 64, we ? "rgba(214,69,69,.14)" : "rgba(47,111,208,.12)", { st: we ? C.r : C.b, sw: 2 }) + T(x + cw / 2, y + 28, d.slice(0, 2).toUpperCase(), { s: 18, w: 800, f: we ? C.r : C.b }) + T(x + cw / 2, y + 50, d, { s: fs }); }
  days.forEach(function(d, i){ if (i < wf) s += box(i, 8 + i * (cw + gap), 12); else s += box(i, 8 + (i - wf) * (cw + gap), note ? 120 : 92); });
  if (note) { s += R(8, 84, n * cw + (n - 1) * gap, 24, "rgba(47,111,208,.12)", { r: 6 }) + T(8 + (n * cw + (n - 1) * gap) / 2, 101, note[0], { s: 12 }); var m = days.length - wf; s += R(8, 192, m * cw + (m - 1) * gap, 24, "rgba(214,69,69,.14)", { r: 6 }) + T(8 + (m * cw + (m - 1) * gap) / 2, 209, note[1], { s: 12 }); }
  return svg(360, note ? 224 : 164, s, "Woche");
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

function body3(L){
  var half = 'M180 60 L171 60 Q170 68 154 72 Q130 77 124 96 L113 150 Q109 168 108 180 Q108 190 117 190 Q125 190 125 180 L136 132 Q140 124 143 134 L146 180 Q148 200 150 222 L148 268 Q147 278 150 288 L150 300 Q150 306 160 306 L172 306 Q179 306 179 298 L179 222 L180 214';
  var fillP = '<path d="' + half + ' L180 60 Z" fill="url(#ogSil)" stroke="none"/>', strokeP = '<path d="' + half + '" fill="none" stroke="#3d6fb4" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>';
  var sil = fillP + strokeP + '<g transform="translate(360 0) scale(-1 1)">' + fillP + strokeP + '</g>';
  var head = '<circle cx="180" cy="36" r="24" fill="url(#ogSil)" stroke="#3d6fb4" stroke-width="1.6"/><rect x="172" y="54" width="16" height="12" rx="5" fill="#8fb4e4"/>';
  var face = '<circle cx="171" cy="35" r="2.2" fill="#2c4f86"/><circle cx="189" cy="35" r="2.2" fill="#2c4f86"/><path d="M172 46 Q180 52 188 46" fill="none" stroke="#2c4f86" stroke-width="1.8" stroke-linecap="round"/><path d="M180 38 L178 43 L182 43" fill="none" stroke="#2c4f86" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>';
  var s = sil + head + face;
  function lab(tx, ty, px, py, key, anchor){ if (!L[key]) return ""; return Lm(px, py, anchor === "end" ? tx + 3 : tx - 3, ty - 4, C.k, 1.1, "3 3") + Ci(px, py, 3.2, C.r, { st: "#fff", sw: 1.2 }) + T(tx, ty, L[key], { a: anchor, s: 12.5, w: 700 }); }
  s += lab(112, 14, 180, 14, "kopf", "end") + lab(110, 38, 156, 38, "ohr", "end") + lab(252, 28, 181, 41, "nase", "start") + lab(252, 52, 186, 48, "mund", "start") + lab(252, 76, 186, 63, "hals", "start") +
    lab(96, 90, 148, 84, "schulter", "end") + lab(252, 112, 208, 112, "brust", "start") + lab(252, 160, 196, 160, "bauch", "start") + lab(76, 140, 120, 140, "arm", "end") + lab(70, 196, 114, 186, "hand", "end") +
    lab(252, 230, 204, 230, "bein", "start") + lab(100, 252, 158, 252, "knie", "end") + lab(252, 296, 200, 296, "fuss", "start") + lab(100, 300, 156, 300, "zeh", "end");
  return svg(360, 316, s, "Körper");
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

function tree2(L){
  function node(x, y, e, t, c, hl){ return (hl ? Ci(x, y + 20, 25, c, { fo: .16 }) : "") + Em(x, y + 29, e, 30) + T(x, y + 48, t, { s: 12.5, w: 800, f: c }); }
  var s = "", Y1 = 4, Y2 = 80, Y3 = 156;
  s += Lm(52, Y1 + 56, 52, Y1 + 64, C.k, 1.6) + Lm(128, Y1 + 56, 128, Y1 + 64, C.k, 1.6) + Lm(52, Y1 + 64, 128, Y1 + 64, C.k, 1.6) + Lm(90, Y1 + 64, 90, Y2 + 2, C.k, 1.6);
  s += Lm(232, Y1 + 56, 232, Y1 + 64, C.k, 1.6) + Lm(308, Y1 + 56, 308, Y1 + 64, C.k, 1.6) + Lm(232, Y1 + 64, 308, Y1 + 64, C.k, 1.6) + Lm(270, Y1 + 64, 270, Y2 + 2, C.k, 1.6);
  s += node(52, Y1, "👴", L.gv, C.b) + node(128, Y1, "👵", L.gm, C.r) + node(232, Y1, "👴", L.gv2, C.b) + node(308, Y1, "👵", L.gm2, C.r);
  s += Lm(112, Y2 + 28, 248, Y2 + 28, C.k, 2.4) + Em(180, Y2 + 34, "💍", 20);
  s += node(90, Y2 + 2, "👨", L.vater, C.b) + node(270, Y2 + 2, "👩", L.mutter, C.r);
  s += Lm(180, Y2 + 44, 180, Y3 - 6, C.k, 1.6) + Lm(84, Y3 - 6, 276, Y3 - 6, C.k, 1.6) + Lm(84, Y3 - 6, 84, Y3 + 2, C.k, 1.6) + Lm(276, Y3 - 6, 276, Y3 + 2, C.k, 1.6);
  s += node(84, Y3 + 2, "👦", L.bruder, C.b) + node(180, Y3 + 2, "🧑", L.ich, C.o, true) + node(276, Y3 + 2, "👧", L.schwester, C.r);
  return svg(360, 214, s, L.wir || "Familie");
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
/* Gezeichnete Symbole (statt Emoji) – Mittelpunkt 0,0, Rahmen ca. ±24 */
var ICON = {
 "🍞": '<path d="M-21 6 Q-24 -12 -8 -15 Q0 -21 8 -15 Q24 -12 21 6 L19 17 Q0 21 -19 17 Z" fill="#dfa95c" stroke="#8f5a22" stroke-width="1.6" stroke-linejoin="round"/><path d="M-18 -4 Q0 -10 18 -4" fill="none" stroke="#b9772f" stroke-width="1.4" stroke-linecap="round"/><path d="M-14 4 Q-8 0 -2 4 M2 4 Q8 0 14 4" fill="none" stroke="#f3d29c" stroke-width="2" stroke-linecap="round"/>',
 "🧀": '<path d="M-23 11 L22 -2 L22 14 L-23 16 Z" fill="#f0bf2a" stroke="#946d08" stroke-width="1.6" stroke-linejoin="round"/><path d="M-23 11 L22 -2 L8 -15 L-23 -2 Z" fill="#fbe48a" stroke="#946d08" stroke-width="1.6" stroke-linejoin="round"/><circle cx="-8" cy="11" r="3.2" fill="#d79f12"/><circle cx="8" cy="9" r="2.4" fill="#d79f12"/><circle cx="14" cy="4" r="1.8" fill="#d79f12"/><circle cx="-4" cy="-4" r="2" fill="#e9bc3d"/>',
 "🍎": '<path d="M0 -9 Q-10 -17 -19 -8 Q-25 4 -15 15 Q-8 22 0 18 Q8 22 15 15 Q25 4 19 -8 Q10 -17 0 -9 Z" fill="#cf3a30" stroke="#8c1f19" stroke-width="1.6" stroke-linejoin="round"/><path d="M0 -9 Q1 -16 5 -20" fill="none" stroke="#6a4420" stroke-width="2.2" stroke-linecap="round"/><path d="M4 -15 Q12 -22 19 -16 Q12 -9 4 -15 Z" fill="#4a9a3a" stroke="#2f6a25" stroke-width="1.2"/><path d="M-14 -3 Q-16 4 -11 9" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>',
 "🥛": '<path d="M-12 -18 L12 -18 L9 18 Q0 21 -9 18 Z" fill="#e8f2f9" stroke="#5d7f96" stroke-width="1.6" stroke-linejoin="round"/><path d="M-11 -8 L11 -8 L9 18 Q0 21 -9 18 Z" fill="#fff" stroke="#5d7f96" stroke-width="1.2"/><path d="M-6 -3 L-5 13" stroke="#cfe0ea" stroke-width="2.4" stroke-linecap="round"/>',
 "☕": '<ellipse cx="0" cy="15" rx="22" ry="5" fill="#d8d2c4" stroke="#8a8478" stroke-width="1.4"/><path d="M-15 -6 L15 -6 L12 11 Q0 16 -12 11 Z" fill="#fff" stroke="#6f6a5e" stroke-width="1.6" stroke-linejoin="round"/><ellipse cx="0" cy="-6" rx="15" ry="4" fill="#6a3f1f" stroke="#6f6a5e" stroke-width="1.4"/><path d="M15 -2 Q24 -1 22 5 Q20 10 13 8" fill="none" stroke="#6f6a5e" stroke-width="2"/><path d="M-6 -12 Q-9 -17 -6 -21 M2 -12 Q-1 -17 2 -21 M9 -12 Q6 -17 9 -21" fill="none" stroke="#9aa1ad" stroke-width="1.6" stroke-linecap="round"/>',
 "🍝": '<ellipse cx="0" cy="8" rx="23" ry="11" fill="#fff" stroke="#8a8478" stroke-width="1.6"/><ellipse cx="0" cy="6" rx="15" ry="7" fill="#f0d27a" stroke="#b9962d" stroke-width="1.3"/><path d="M-11 5 Q-4 -1 3 5 T14 5 M-9 8 Q-2 2 5 8 T12 8" fill="none" stroke="#b9962d" stroke-width="1.2" stroke-linecap="round"/><circle cx="0" cy="1" r="5" fill="#c93a2c" stroke="#8c1f19" stroke-width="1.2"/><path d="M-1 -4 Q3 -9 7 -6 Q3 -2 -1 -4 Z" fill="#4a9a3a"/>',
 "👕": '<path d="M-10 -18 Q0 -12 10 -18 L23 -10 L17 2 L11 -2 L11 18 L-11 18 L-11 -2 L-17 2 L-23 -10 Z" fill="#5f93e0" stroke="#2c5aa0" stroke-width="1.6" stroke-linejoin="round"/><path d="M-10 -18 Q0 -10 10 -18" fill="none" stroke="#2c5aa0" stroke-width="1.6"/><path d="M-6 6 L6 6" stroke="#fff" stroke-width="1.4" opacity=".5"/>',
 "👖": '<path d="M-14 -19 L14 -19 L18 20 L5 20 L0 -2 L-5 20 L-18 20 Z" fill="#4c6fae" stroke="#2a416f" stroke-width="1.6" stroke-linejoin="round"/><rect x="-14" y="-19" width="28" height="6" fill="#3b5a92" stroke="#2a416f" stroke-width="1.4"/><path d="M0 -13 L0 -2" stroke="#2a416f" stroke-width="1.2"/><path d="M-9 -9 Q-5 -6 -3 -9" fill="none" stroke="#e6c34a" stroke-width="1.2"/>',
 "👗": '<path d="M-6 -20 L-3 -10 L-9 -4 L-22 20 L22 20 L9 -4 L3 -10 L6 -20 L2 -20 L0 -14 L-2 -20 Z" fill="#b44a7a" stroke="#7a2851" stroke-width="1.6" stroke-linejoin="round"/><path d="M-9 -4 L9 -4" stroke="#7a2851" stroke-width="1.6"/><path d="M-12 8 Q0 12 12 8 M-16 14 Q0 18 16 14" fill="none" stroke="#fff" stroke-width="1.2" opacity=".45"/>',
 "🧥": '<path d="M-8 -19 L0 -12 L8 -19 L22 -12 L24 14 L16 15 L14 -2 L14 20 L-14 20 L-14 -2 L-16 15 L-24 14 L-22 -12 Z" fill="#6f8a4e" stroke="#42562c" stroke-width="1.6" stroke-linejoin="round"/><path d="M0 -12 L0 20" stroke="#42562c" stroke-width="1.6"/><path d="M-8 -19 L-3 -7 L0 -12 L3 -7 L8 -19" fill="#8aa563" stroke="#42562c" stroke-width="1.4" stroke-linejoin="round"/><rect x="-11" y="6" width="7" height="6" rx="1.5" fill="none" stroke="#42562c" stroke-width="1.2"/><rect x="4" y="6" width="7" height="6" rx="1.5" fill="none" stroke="#42562c" stroke-width="1.2"/>',
 "👟": '<path d="M-23 4 L-23 14 L23 14 L23 8 Q23 4 17 3 L6 -1 Q2 -3 0 -8 L-4 -14 Q-9 -12 -14 -9 Q-20 -5 -23 4 Z" fill="#d9503f" stroke="#8c261b" stroke-width="1.6" stroke-linejoin="round"/><path d="M-23 11 L23 11 L23 16 Q23 19 19 19 L-19 19 Q-23 19 -23 15 Z" fill="#f4f1ea" stroke="#8a8478" stroke-width="1.5" stroke-linejoin="round"/><path d="M-4 -8 L-1 -3 M0 -6 L3 -1 M4 -4 L7 1" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/>',
 "🧦": '<path d="M-9 -20 L9 -20 L9 2 L20 9 Q24 14 18 18 L8 19 Q2 19 -2 14 L-9 6 Z" fill="#e8e3d6" stroke="#7a7466" stroke-width="1.6" stroke-linejoin="round"/><rect x="-9" y="-20" width="18" height="6" fill="#c0463a" stroke="#7a7466" stroke-width="1.2"/><path d="M-9 -9 L9 -9 M-9 -4 L9 -4" stroke="#c0463a" stroke-width="2"/>'
};

/* Emoji-Raster mit Beschriftung: items [emoji, text, "m"|"f"|"n"|""], cols */
function grid(items, cols, label){
  cols = cols || 3; var cw = 360 / cols, rows = Math.ceil(items.length / cols), s = "", gc = { m: C.b, f: C.r, n: C.g, pl: C.p, "": "currentColor" };
  items.forEach(function(it, i){ var x = (i % cols) * cw + cw / 2, y = Math.floor(i / cols) * 86; s += R((i % cols) * cw + 5, y + 4, cw - 10, 78, FILL, { st: "rgba(128,128,128,.25)", sw: 1.2, r: 12 }) + (ICON[it[0]] ? '<g transform="translate(' + x + ' ' + (y + 33) + ') scale(.88)">' + ICON[it[0]] + '</g>' : Em(x, y + 40, it[0], 30)) + T(x, y + 68, it[1], { s: Math.min(13, (cw - 14) / (String(it[1]).length * .62)), w: 700, f: gc[it[2] || ""] }); });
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
  var s = R(8, 6, 344, 196, "var(--pp,#fffdf6)", { st: "currentColor", sw: 2.5, r: 10 }) + R(8, 6, 344, 28, C.b, { fo: .15, r: 10 }) + T(20, 25, "✉️  " + L.bt, { a: "start", s: 13, w: 800 });
  s += T(20, 52, L.an, { a: "start", s: 11.5, w: 600, o: .75 }) + Lm(20, 60, 340, 60, C.k, 1);
  s += R(14, 66, 332, 22, C.o, { fo: .18, r: 6 }) + T(24, 82, L.betreff, { a: "start", s: 12, w: 800 });
  s += R(14, 96, 332, 22, C.g, { fo: .18, r: 6 }) + T(24, 112, L.anrede, { a: "start", s: 12, w: 700 });
  s += R(14, 124, 332, 40, C.b, { fo: .1, r: 6 }) + T(24, 140, L.text, { a: "start", s: 12, w: 600 }) + Lm(24, 150, 250, 150, C.k, 2, "2 4") + Lm(24, 157, 200, 157, C.k, 2, "2 4");
  s += R(14, 170, 332, 28, C.r, { fo: .15, r: 6 }) + T(24, 183, L.gruss, { a: "start", s: 12, w: 700 }) + T(24, 195, L.name, { a: "start", s: 11, w: 600 });
  return svg(360, 208, s, "E-Mail");
}
/* ===== Überarbeitete, detailliertere Zeichnungen ===== */
var DEFS = '<defs>' +
 '<radialGradient id="ogBall" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#ff9b9b"/><stop offset=".55" stop-color="#e03131"/><stop offset="1" stop-color="#9c1c1c"/></radialGradient>' +
 '<linearGradient id="ogWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9b877"/><stop offset="1" stop-color="#b5762f"/></linearGradient>' +
 '<linearGradient id="ogBox" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6d9a4"/><stop offset="1" stop-color="#d9a055"/></linearGradient>' +
 '<linearGradient id="ogSkin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbdcbc"/><stop offset="1" stop-color="#e8b186"/></linearGradient>' +
 '<linearGradient id="ogShirt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6ea3f2"/><stop offset="1" stop-color="#2f6fd0"/></linearGradient>' +
 '<linearGradient id="ogPants" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#55648a"/><stop offset="1" stop-color="#2f3b5c"/></linearGradient>' +
 '<radialGradient id="ogShine" cx="35%" cy="28%" r="60%"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>' +
 '<linearGradient id="ogBarShade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".14"/></linearGradient>' +
 '<linearGradient id="ogSil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe0f7"/><stop offset="1" stop-color="#8fb4e4"/></linearGradient>' +
 '<linearGradient id="ogWall" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b8bec7"/><stop offset="1" stop-color="#8f97a3"/></linearGradient>' +
 '</defs><style>.obs text{paint-order:normal}</style>';
function svg(w, h, inner, label){ return '<svg class="obs" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(label || "") + '" xmlns="http://www.w3.org/2000/svg" font-family="Inter,system-ui,sans-serif">' + DEFS + inner + '</svg>'; }
function ball(x, y, r, sh){ r = r || 9; return (sh === false ? "" : '<ellipse cx="' + x + '" cy="' + (y + r + 1) + '" rx="' + (r * .9) + '" ry="' + (r * .28) + '" fill="rgba(0,0,0,.18)"/>') + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#ogBall)"/><circle cx="' + (x - r * .35) + '" cy="' + (y - r * .4) + '" r="' + (r * .25) + '" fill="#fff" opacity=".65"/>'; }
function boxD(x, y, w, h){ return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" fill="url(#ogBox)" stroke="#a8742f" stroke-width="2"/><rect x="' + (x + w / 2 - 4) + '" y="' + y + '" width="8" height="' + h + '" fill="#fff" opacity=".35"/><line x1="' + x + '" y1="' + (y + 5) + '" x2="' + (x + w) + '" y2="' + (y + 5) + '" stroke="#a8742f" stroke-width="1" opacity=".5"/>'; }
function tableD(x, y, w, legH){ legH = legH || 34; return '<rect x="' + (x + 5) + '" y="' + (y + 6) + '" width="6" height="' + legH + '" rx="2" fill="#9a6226"/><rect x="' + (x + w - 11) + '" y="' + (y + 6) + '" width="6" height="' + legH + '" rx="2" fill="#9a6226"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="9" rx="3" fill="url(#ogWood)" stroke="#8a5620" stroke-width="1.8"/><line x1="' + (x + 6) + '" y1="' + (y + 3) + '" x2="' + (x + w - 6) + '" y2="' + (y + 3) + '" stroke="#fff" stroke-width="1" opacity=".4"/>'; }

function prep2(L){
  function cell(i, draw){ var cx = 8 + (i % 3) * 118, cy = 8 + Math.floor(i / 3) * 100; return '<g transform="translate(' + cx + ' ' + cy + ')">' + R(0, 0, 112, 94, "color-mix(in srgb,currentColor 4%,transparent)", { st: "rgba(128,128,128,.32)", sw: 1.5, r: 12 }) + '<line x1="8" y1="72" x2="104" y2="72" stroke="rgba(128,128,128,.35)" stroke-width="1.5"/>' + draw + T(56, 88, L[i], { s: 13, w: 800, f: C.b }) + '</g>'; }
  var g = [];
  g[0] = '<rect x="32" y="34" width="48" height="38" rx="3" fill="#b98a4e" stroke="#a8742f" stroke-width="2"/>' + ball(56, 44, 9, false) + '<rect x="32" y="50" width="48" height="22" rx="3" fill="url(#ogBox)" stroke="#a8742f" stroke-width="2"/>';
  g[1] = tableD(28, 48, 56, 18).replace(/<\/g>$/, "") + ball(56, 38, 9, false) + '<ellipse cx="56" cy="48" rx="8" ry="2" fill="rgba(0,0,0,.2)"/>';
  g[2] = tableD(24, 14, 64, 52) + ball(56, 62, 9);
  g[3] = boxD(12, 42, 40, 30) + ball(82, 62, 9);
  g[4] = boxD(48, 32, 42, 40) + ball(34, 62, 9);
  g[5] = ball(70, 54, 9, false) + boxD(36, 36, 42, 36);
  g[6] = boxD(30, 54, 52, 18) + '<line x1="56" y1="34" x2="56" y2="50" stroke="rgba(128,128,128,.7)" stroke-width="1.6" stroke-dasharray="3 3"/>' + ball(56, 22, 9, false);
  g[7] = boxD(10, 42, 32, 30) + boxD(70, 42, 32, 30) + ball(56, 62, 9);
  g[8] = '<rect x="84" y="8" width="20" height="64" rx="2" fill="url(#ogWall)"/><line x1="84" y1="22" x2="104" y2="22" stroke="#fff" stroke-width="1" opacity=".4"/><line x1="84" y1="38" x2="104" y2="38" stroke="#fff" stroke-width="1" opacity=".4"/><line x1="84" y1="54" x2="104" y2="54" stroke="#fff" stroke-width="1" opacity=".4"/><circle cx="84" cy="30" r="2.5" fill="#555"/><line x1="84" y1="30" x2="68" y2="42" stroke="#555" stroke-width="1.5"/>' + ball(64, 46, 9, false);
  var s = ""; for (var i = 0; i < 9; i++) s += cell(i, g[i]);
  return svg(360, 308, s, "Präpositionen");
}
function wohin2(L){
  var s = R(4, 4, 172, 188, "color-mix(in srgb,currentColor 4%,transparent)", { st: "rgba(128,128,128,.32)", sw: 1.5, r: 14 }) + R(184, 4, 172, 188, "color-mix(in srgb,currentColor 4%,transparent)", { st: "rgba(128,128,128,.32)", sw: 1.5, r: 14 });
  s += '<line x1="14" y1="136" x2="166" y2="136" stroke="rgba(128,128,128,.35)" stroke-width="1.5"/><line x1="194" y1="136" x2="346" y2="136" stroke="rgba(128,128,128,.35)" stroke-width="1.5"/>';
  s += tableD(26, 96, 80, 40) + ball(66, 86, 11, false) + '<ellipse cx="66" cy="96" rx="9" ry="2.4" fill="rgba(0,0,0,.2)"/>' + T(122, 30, L.wo, { s: 20, w: 800, f: C.b, a: "middle" }).replace('x="122"', 'x="90"') + T(90, 50, L.dat, { s: 13, w: 700, f: C.k }) + T(90, 158, L.ex1, { s: 12, w: 700 }) + T(90, 178, "⏸", { s: 14 });
  s += tableD(206, 96, 80, 40) + ball(218, 52, 11, false) + '<path d="M228 60 Q248 62 252 84" fill="none" stroke="' + C.r + '" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 6"/><path d="M252 84 l-7 -7 m7 7 l7 -7" fill="none" stroke="' + C.r + '" stroke-width="3" stroke-linecap="round" opacity="0"/>' + arrow(246, 74, 254, 88, C.r) + T(270, 30, L.wohin, { s: 20, w: 800, f: C.g }) + T(270, 50, L.akk, { s: 13, w: 700, f: C.k }) + T(270, 158, L.ex2, { s: 12, w: 700 }) + T(270, 178, "➜", { s: 14 });
  return svg(360, 198, s, "wo? wohin?");
}
function body2(L){
  var sk = 'fill="url(#ogSkin)" stroke="#c98d62" stroke-width="1.5"';
  var s = '';
  // Arme
  s += '<g stroke-linecap="round" fill="none"><line x1="146" y1="96" x2="130" y2="150" stroke="#2f6fd0" stroke-width="19"/><line x1="214" y1="96" x2="230" y2="150" stroke="#2f6fd0" stroke-width="19"/>' +
       '<line x1="130" y1="150" x2="122" y2="196" stroke="#f0c29c" stroke-width="14"/><line x1="230" y1="150" x2="238" y2="196" stroke="#f0c29c" stroke-width="14"/></g>';
  s += '<ellipse cx="120" cy="206" rx="8" ry="11" ' + sk + '/><ellipse cx="240" cy="206" rx="8" ry="11" ' + sk + '/>';
  // Beine
  s += '<g stroke-linecap="round" fill="none"><line x1="166" y1="192" x2="164" y2="232" stroke="#3a4668" stroke-width="26"/><line x1="194" y1="192" x2="196" y2="232" stroke="#3a4668" stroke-width="26"/>' +
       '<line x1="164" y1="232" x2="164" y2="262" stroke="#f0c29c" stroke-width="17"/><line x1="196" y1="232" x2="196" y2="262" stroke="#f0c29c" stroke-width="17"/></g>';
  s += '<path d="M150 266 Q150 258 164 258 Q178 258 178 266 L180 274 L146 274 Z" fill="#3a3f4d"/><path d="M182 266 Q182 258 196 258 Q210 258 210 266 L214 274 L180 274 Z" fill="#3a3f4d"/>';
  // Hals, Torso
  s += '<rect x="171" y="62" width="18" height="20" rx="6" ' + sk + '/>';
  s += '<path d="M146 84 Q180 72 214 84 Q224 92 222 122 L218 196 Q180 206 142 196 L138 122 Q136 92 146 84 Z" fill="url(#ogShirt)" stroke="#2557a8" stroke-width="2"/><path d="M168 80 Q180 92 192 80" fill="none" stroke="#2557a8" stroke-width="2"/><line x1="142" y1="190" x2="218" y2="190" stroke="#1f3f7a" stroke-width="3" opacity=".5"/>';
  // Kopf
  s += '<ellipse cx="157" cy="42" rx="4" ry="6" ' + sk + '/><ellipse cx="203" cy="42" rx="4" ry="6" ' + sk + '/>';
  s += '<ellipse cx="180" cy="40" rx="23" ry="27" ' + sk + '/><path d="M157 38 Q156 14 180 13 Q204 14 203 38 Q196 26 180 25 Q164 26 157 38 Z" fill="#4a3322"/>';
  s += '<circle cx="171" cy="41" r="2.6" fill="#2b2b2b"/><circle cx="189" cy="41" r="2.6" fill="#2b2b2b"/><path d="M166 35 Q171 32 176 35 M184 35 Q189 32 194 35" fill="none" stroke="#4a3322" stroke-width="1.6" stroke-linecap="round"/><path d="M180 43 L178 50 L182 50" fill="none" stroke="#c98d62" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M173 57 Q180 62 187 57" fill="none" stroke="#b5483f" stroke-width="2" stroke-linecap="round"/>';
  function lab(tx, ty, px, py, key, anchor){ if (!L[key]) return ""; return Lm(px, py, anchor === "end" ? tx + 3 : tx - 3, ty - 4, C.k, 1.2, "3 3") + Ci(px, py, 3.2, C.r, { st: "#fff", sw: 1.2 }) + T(tx, ty, L[key], { a: anchor, s: 12.5, w: 700 }); }
  s += lab(116, 16, 180, 16, "kopf", "end") + lab(112, 44, 157, 42, "ohr", "end") + lab(252, 30, 181, 46, "nase", "start") + lab(252, 52, 187, 58, "mund", "start") + lab(252, 76, 189, 72, "hals", "start") +
    lab(100, 92, 150, 90, "schulter", "end") + lab(252, 112, 204, 112, "brust", "start") + lab(252, 150, 190, 150, "bauch", "start") + lab(80, 150, 128, 150, "arm", "end") + lab(76, 210, 113, 208, "hand", "end") +
    lab(252, 222, 200, 220, "bein", "start") + lab(100, 236, 156, 234, "knie", "end") + lab(252, 262, 204, 262, "fuss", "start") + lab(100, 278, 152, 270, "zeh", "end");
  return svg(360, 292, s, "Körper");
}
function rooms2(L){
  var W = "#3d4452";
  var s = R(8, 8, 344, 200, "color-mix(in srgb,currentColor 5%,transparent)", { st: W, sw: 3.5, r: 6 });
  function fl(x, y, w, h, c){ return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + c + '" opacity=".16"/>'; }
  function lbl(x, y, w, t, c){ var tw = Math.min(w - 6, t.length * 6.6 + 14); return '<rect x="' + (x + (w - tw) / 2) + '" y="' + (y - 11) + '" width="' + tw + '" height="16" rx="8" fill="#fff" opacity=".9"/>' + T(x + w / 2, y, t, { s: 11.5, w: 800, f: c }); }
  s += fl(12, 12, 120, 90, C.p) + fl(136, 12, 70, 90, C.t) + fl(210, 12, 138, 90, C.o) + fl(12, 106, 190, 98, C.b) + fl(206, 106, 62, 98, C.k) + fl(272, 106, 76, 98, C.g);
  // Wände
  s += Lm(134, 10, 134, 102, W, 3) + Lm(208, 10, 208, 102, W, 3) + Lm(10, 104, 352, 104, W, 3) + Lm(204, 104, 204, 206, W, 3) + Lm(270, 104, 270, 206, W, 3);
  // Schlafzimmer: Bett, Schrank
  s += '<rect x="22" y="22" width="52" height="56" rx="5" fill="#cdb7e6" stroke="#8e44ad" stroke-width="2"/><rect x="26" y="26" width="19" height="14" rx="4" fill="#fff" stroke="#8e44ad" stroke-width="1.2"/><rect x="51" y="26" width="19" height="14" rx="4" fill="#fff" stroke="#8e44ad" stroke-width="1.2"/><rect x="22" y="46" width="52" height="32" rx="5" fill="#a678d1" opacity=".55"/><rect x="90" y="20" width="36" height="20" rx="3" fill="#d9c7a0" stroke="#8a6d3b" stroke-width="1.6"/><line x1="108" y1="20" x2="108" y2="40" stroke="#8a6d3b" stroke-width="1.4"/>';
  s += lbl(12, 96, 120, L.schlaf, "#6a2c85");
  // Bad: Wanne, WC, Waschbecken
  s += '<rect x="142" y="20" width="58" height="26" rx="10" fill="#fff" stroke="#0a8a8a" stroke-width="2"/><rect x="147" y="25" width="48" height="16" rx="7" fill="#9fe3e3"/><circle cx="154" cy="62" r="7" fill="#fff" stroke="#0a8a8a" stroke-width="2"/><rect x="148" y="52" width="12" height="6" rx="2" fill="#fff" stroke="#0a8a8a" stroke-width="1.5"/><ellipse cx="188" cy="64" rx="10" ry="8" fill="#fff" stroke="#0a8a8a" stroke-width="2"/><circle cx="188" cy="64" r="2" fill="#0a8a8a"/>';
  s += lbl(136, 96, 70, L.bad, "#087a7a");
  // Küche: Herd, Spüle, Kühlschrank
  s += '<rect x="216" y="18" width="124" height="22" rx="3" fill="#d8cdbd" stroke="#8a7a60" stroke-width="1.6"/><rect x="222" y="22" width="34" height="14" rx="3" fill="#444"/><circle cx="231" cy="29" r="3.4" fill="#aaa"/><circle cx="247" cy="29" r="3.4" fill="#aaa"/><rect x="266" y="22" width="26" height="14" rx="4" fill="#cfe7f7" stroke="#6b8fa8" stroke-width="1.4"/><rect x="304" y="18" width="30" height="40" rx="3" fill="#eef2f6" stroke="#8a97a3" stroke-width="1.6"/><line x1="304" y1="34" x2="334" y2="34" stroke="#8a97a3" stroke-width="1.4"/><ellipse cx="258" cy="66" rx="22" ry="10" fill="#e9c58f" stroke="#a8742f" stroke-width="1.6"/>';
  s += lbl(210, 96, 138, L.kueche, "#b86500");
  // Wohnzimmer: Sofa, Tisch, TV
  s += '<rect x="26" y="116" width="86" height="28" rx="9" fill="#8fb4ee" stroke="#2f6fd0" stroke-width="2"/><rect x="26" y="112" width="86" height="12" rx="6" fill="#6b97e6" stroke="#2f6fd0" stroke-width="1.6"/><ellipse cx="69" cy="160" rx="28" ry="11" fill="#e9c58f" stroke="#a8742f" stroke-width="1.6"/><rect x="132" y="116" width="62" height="8" rx="2" fill="#333"/><rect x="136" y="118" width="54" height="4" rx="1" fill="#6fa8dc"/><rect x="120" y="140" width="70" height="40" rx="8" fill="none" stroke="#2f6fd0" stroke-width="1.4" stroke-dasharray="3 4" opacity=".5"/>';
  s += lbl(12, 198, 190, L.wohn, "#1f4f9e");
  // Flur: Tür-Schwung
  s += '<path d="M214 106 A26 26 0 0 1 240 132" fill="none" stroke="#6b7280" stroke-width="1.6" stroke-dasharray="3 3"/><rect x="212" y="104" width="4" height="30" fill="#8a6d3b"/><rect x="216" y="160" width="40" height="14" rx="3" fill="#b9b2a6" stroke="#8a8478" stroke-width="1.4"/>';
  s += lbl(206, 198, 62, L.flur, "#4b5563");
  // Balkon: Pflanzen, Geländer
  s += '<line x1="274" y1="110" x2="346" y2="110" stroke="#6b7280" stroke-width="1.6" stroke-dasharray="2 5"/><path d="M290 160 L286 178 L304 178 L300 160 Z" fill="#c4764a"/><circle cx="295" cy="150" r="11" fill="#4cae5a"/><circle cx="287" cy="156" r="7" fill="#37963f"/><circle cx="304" cy="155" r="8" fill="#37963f"/><circle cx="326" cy="150" r="8" fill="#e8590c"/><rect x="319" y="158" width="14" height="20" rx="3" fill="#c4764a"/>';
  s += lbl(272, 198, 76, L.balkon, "#237a30");
  return svg(360, 216, s, "Wohnung");
}
function bins2(items){
  var s = "", w = 360 / items.length;
  items.forEach(function(it, i){ var x = i * w + w / 2, c = it[0];
    s += '<ellipse cx="' + x + '" cy="132" rx="26" ry="4" fill="rgba(0,0,0,.14)"/>' +
      '<path d="M' + (x - 22) + ' 48 L' + (x - 19) + ' 118 Q' + (x - 19) + ' 122 ' + (x - 15) + ' 122 L' + (x + 15) + ' 122 Q' + (x + 19) + ' 122 ' + (x + 19) + ' 118 L' + (x + 22) + ' 48 Z" fill="' + c + '" stroke="rgba(0,0,0,.4)" stroke-width="2"/>' +
      '<path d="M' + (x - 22) + ' 48 L' + (x - 19) + ' 118 L' + (x - 12) + ' 120 L' + (x - 14) + ' 48 Z" fill="#fff" opacity=".2"/>' +
      '<line x1="' + (x - 6) + '" y1="56" x2="' + (x - 5) + '" y2="112" stroke="rgba(0,0,0,.18)" stroke-width="2"/><line x1="' + (x + 6) + '" y1="56" x2="' + (x + 5) + '" y2="112" stroke="rgba(0,0,0,.18)" stroke-width="2"/>' +
      '<rect x="' + (x - 26) + '" y="36" width="52" height="14" rx="5" fill="' + c + '" stroke="rgba(0,0,0,.4)" stroke-width="2"/><rect x="' + (x - 26) + '" y="36" width="52" height="5" rx="3" fill="#fff" opacity=".28"/><rect x="' + (x - 9) + '" y="42" width="18" height="4" rx="2" fill="rgba(0,0,0,.35)"/>' +
      '<circle cx="' + (x + 15) + '" cy="124" r="6" fill="#2b2f36"/><circle cx="' + (x + 15) + '" cy="124" r="2.3" fill="#9aa1ad"/>' +
      T(x, 152, it[1], { s: 12, w: 800 }) + wrapT(x, 168, it[2], Math.floor((w - 6) / 6), 10.5); });
  return svg(360, 214, s, "Mülltonnen");
}
function bars2(items, label){
  var s = "", w = 360 / items.length;
  s += '<line x1="6" y1="150" x2="354" y2="150" stroke="rgba(128,128,128,.55)" stroke-width="1.6"/>';
  items.forEach(function(it, i){ var h = 20 + it[1] * 110, x = i * w + 18, bw = w - 36, c = pm(it[2] || C.b);
    s += '<rect x="' + x + '" y="' + (150 - h) + '" width="' + bw + '" height="' + h + '" rx="4" fill="' + c + '"/><rect x="' + x + '" y="' + (150 - h) + '" width="' + bw + '" height="' + h + '" rx="4" fill="url(#ogBarShade)"/>' + T(x + bw / 2, 168, it[0], { s: 12.5, w: 800 }); });
  return svg(360, 178, s, label || "Vergleich");
}
function colors2(items){
  var cw = 360 / Math.min(items.length, 4), s = "";
  items.forEach(function(c, i){ var x = (i % 4) * cw, y = Math.floor(i / 4) * 78;
    s += '<ellipse cx="' + (x + cw / 2) + '" cy="' + (y + 55) + '" rx="18" ry="3.6" fill="rgba(0,0,0,.14)"/>' + Ci(x + cw / 2, y + 30, 23, c[0], { st: "rgba(0,0,0,.28)", sw: 1.5 }) + '<circle cx="' + (x + cw / 2) + '" cy="' + (y + 30) + '" r="23" fill="url(#ogShine)"/>' + T(x + cw / 2, y + 72, c[1], { s: 12.5, w: 700 }); });
  return svg(360, Math.ceil(items.length / 4) * 78 + 4, s, "Farben");
}
function map2(L){
  var s = R(4, 4, 352, 236, "rgba(76,174,90,.10)", { r: 12 });
  s += '<rect x="4" y="104" width="352" height="30" fill="#7b8190"/><rect x="160" y="4" width="30" height="236" fill="#7b8190"/><rect x="160" y="104" width="30" height="30" fill="#7b8190"/>';
  s += Lm(10, 119, 156, 119, "#fff", 2, "9 7") + Lm(194, 119, 350, 119, "#fff", 2, "9 7") + Lm(175, 10, 175, 100, "#fff", 2, "9 7") + Lm(175, 138, 175, 232, "#fff", 2, "9 7");
  s += '<rect x="168" y="106" width="14" height="26" fill="#fff" opacity=".0"/>';
  function bld(x, y, e, t, c){ return '<rect x="' + (x + 2) + '" y="' + (y + 12) + '" width="62" height="42" rx="4" fill="rgba(0,0,0,.12)"/><rect x="' + x + '" y="' + (y + 8) + '" width="62" height="42" rx="4" fill="' + c + '" opacity=".22" stroke="' + c + '" stroke-width="2"/><rect x="' + x + '" y="' + (y + 8) + '" width="62" height="10" rx="4" fill="' + c + '" opacity=".75"/>' +
    '<rect x="' + (x + 8) + '" y="' + (y + 24) + '" width="9" height="8" rx="1.5" fill="#fff"/><rect x="' + (x + 45) + '" y="' + (y + 24) + '" width="9" height="8" rx="1.5" fill="#fff"/><rect x="' + (x + 26) + '" y="' + (y + 32) + '" width="10" height="18" rx="2" fill="' + c + '"/>' + Em(x + 31, y + 9, e, 17) + T(x + 31, y + 66, t, { s: 11, w: 800 }); }
  s += bld(22, 14, "🚉", L.bahnhof, C.b) + bld(92, 14, "📮", L.post, C.o) + bld(214, 14, "🛒", L.markt, C.g) + bld(288, 14, "🏫", L.schule, C.p) + bld(22, 142, "💊", L.apotheke, C.r);
  s += '<rect x="214" y="150" width="62" height="60" rx="10" fill="#4cae5a" opacity=".3"/><circle cx="232" cy="172" r="11" fill="#3a9a47"/><circle cx="252" cy="168" r="13" fill="#2f8a3b"/><circle cx="244" cy="190" r="10" fill="#47a553"/><rect x="241" y="190" width="5" height="9" fill="#7a5230"/>' + T(245, 224, L.park, { s: 11, w: 800 });
  s += Ci(175, 214, 11, C.y, { st: C.o, sw: 3 }) + T(206, 218, L.start, { s: 11, w: 800 });
  s += '<path d="M175 202 L175 128 Q175 119 166 119 L128 119" fill="none" stroke="' + C.r + '" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 8"/>' + arrow(138, 119, 118, 119, C.r);
  s += T(160, 172, "↑ " + L.geradeaus, { a: "end", s: 11, f: C.r, w: 800 }) + T(100, 150, "← " + L.links, { s: 11, f: C.r, w: 800 }) + Lm(112, 140, 126, 126, C.r, 1.2, "2 3");
  return svg(360, 244, s, "Stadtplan");
}

/* Echte Fotos aus bilder/woerter statt gezeichneter Symbole */
var GC = { m: "#2f6fd0", f: "#d64545", n: "#2f9e44", pl: "#7b4bc4" };
function foto(n, st){ return '<img src="bilder/woerter/' + n + '.jpg" alt="" loading="lazy" draggable="false" style="' + st + '" onerror="this.style.visibility=\'hidden\'">'; }
function fotos(items, cols){ return '<div style="display:grid;grid-template-columns:repeat(' + (cols || 3) + ',1fr);gap:' + (cols > 4 ? 6 : 10) + 'px">' + items.map(function(it){ return '<div style="text-align:center">' + foto(it[0], "width:100%;aspect-ratio:1;object-fit:cover;border-radius:14px;background:#fff;display:block") + '<b style="display:block;margin-top:6px;font-size:15px;line-height:1.25;color:' + (GC[it[2]] || "inherit") + '">' + it[1] + '</b>' + (it[3] ? '<span style="display:block;font-size:clamp(10.5px,2.9vw,15px);line-height:1.3;white-space:nowrap">' + it[3] + '</span>' : "") + '</div>'; }).join("") + '</div>'; }
/* Steigerung: dasselbe Foto in drei Größen, alle stehen auf einer Linie */
function stufen(rows){ return rows.map(function(r, k){ return '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;background:#fff;color:#1b1b1b;border-radius:14px;padding:12px 10px 10px;margin-top:' + (k ? 10 : 0) + 'px">' + r[1].map(function(t, i){ return '<div style="text-align:center;display:flex;flex-direction:column;justify-content:flex-end">' + '<div>' + foto(r[0], "width:" + r[2][i] + "%;height:auto;margin:0 auto;display:block") + '</div><b style="font-size:15px;line-height:1.25;margin-top:6px">' + t + '</b></div>'; }).join("") + '</div>'; }).join(""); }

var LK = "bilder/lektion/", RT = "#d62828";
/* Uhr: Foto ohne Zeiger, die Zeiger werden genau berechnet */
function uhrF(list){ return '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:18px 12px">' + list.map(function(c){ var m = c.m * 6, h = (c.h % 12) * 30 + c.m / 2;
  function z(w, l, b, k){ return '<line x1="300.5" y1="299" x2="300.5" y2="' + (299 - l) + '" stroke="#111" stroke-width="' + b + '" stroke-linecap="round" transform="rotate(' + w + ' 300.5 299)"/>'; }
  return '<div style="text-align:center"><div style="position:relative;max-width:170px;margin:0 auto;border-radius:50%;overflow:hidden"><img src="' + LK + 'uhr.jpg" alt="" draggable="false" style="display:block;width:100%"><svg viewBox="0 0 600 600" style="position:absolute;inset:0;width:100%;height:100%">' + z(h, 108, 21) + z(m, 164, 13) + '<circle cx="300.5" cy="299" r="19" fill="#111"/></svg></div><b style="display:block;margin-top:8px;font-size:19px;color:#2f6fd0">' + (c.h < 10 ? "0" : "") + c.h + ":" + (c.m < 10 ? "0" : "") + c.m + '</b><span style="display:block;font-size:15px;line-height:1.3">' + c.t + '</span></div>'; }).join("") + '</div>'; }
function ballF(L){ return '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">' + L.map(function(t, i){ return '<div style="text-align:center"><img src="' + LK + 'ball-' + (i + 1) + '.jpg" alt="" draggable="false" style="display:block;width:100%;aspect-ratio:1;border-radius:14px;background:#fff"><b style="display:block;margin-top:5px;font-size:15px;line-height:1.25">' + t + '</b></div>'; }).join("") + '</div>'; }
function koerperF(L){
  var O = 338, s = "", P = { kopf: [445, 55, 0, 60], ohr: [437, 146, 0, 165], schulter: [350, 315, 0, 300], arm: [310, 540, 0, 520], knie: [418, 1040, 0, 1030], zeh: [365, 1492, 0, 1490],
    nase: [500, 143, 1, 80], mund: [505, 178, 1, 180], hals: [515, 235, 1, 280], brust: [575, 390, 1, 395], bauch: [560, 600, 1, 580], hand: [800, 765, 1, 700], bein: [625, 1200, 1, 1170], fuss: [650, 1455, 1, 1400] };
  for (var k in P) if (L[k]) { var p = P[k], x = p[0] + O, r = p[2], tx = r ? 1685 : 15, w = String(L[k]).length * 36 + 24;
    s += '<line x1="' + (r ? tx - w : tx + w) + '" y1="' + p[3] + '" x2="' + x + '" y2="' + p[1] + '" stroke="#555" stroke-width="4"/><circle cx="' + x + '" cy="' + p[1] + '" r="13" fill="' + RT + '" stroke="#fff" stroke-width="5"/><text x="' + tx + '" y="' + (p[3] + 21) + '" text-anchor="' + (r ? "end" : "start") + '" font-size="64" font-weight="700" fill="#1b1b1b">' + L[k] + '</text>'; }
  return '<svg viewBox="0 0 1700 1540" role="img" style="display:block;width:100%;max-width:620px;height:auto;margin:0 auto;background:#fff;border-radius:14px;font-family:Inter,system-ui,sans-serif"><image href="' + LK + 'koerper.jpg" x="' + O + '" y="0" width="1024" height="1536"/>' + s + '</svg>'; }
function stadtF(L){
  function pl(x, y, t, c){ var w = String(t).length * 31 + 46; return '<rect x="' + (x - w / 2) + '" y="' + (y - 38) + '" width="' + w + '" height="76" rx="20" fill="#fff" fill-opacity=".94" stroke="' + (c || "#1b1b1b") + '" stroke-width="4"/><text x="' + x + '" y="' + (y + 19) + '" text-anchor="middle" font-size="54" font-weight="700" fill="' + (c || "#1b1b1b") + '">' + t + '</text>'; }
  return '<svg viewBox="0 0 1536 1024" role="img" style="display:block;width:100%;height:auto;border-radius:14px;font-family:Inter,system-ui,sans-serif"><image href="' + LK + 'stadt.jpg" width="1536" height="1024"/>' +
    '<path d="M575 930 L690 575 Q700 535 655 520 L430 462" fill="none" stroke="#fff" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/><path d="M575 930 L690 575 Q700 535 655 520 L430 462" fill="none" stroke="' + RT + '" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="M440 420 L385 450 L425 508 Z" fill="' + RT + '" stroke="#fff" stroke-width="6" stroke-linejoin="round"/>' +
    '<circle cx="575" cy="930" r="26" fill="#ffd400" stroke="#1b1b1b" stroke-width="7"/>' +
    pl(210, 75, L.bahnhof) + pl(690, 175, L.post) + pl(1160, 415, L.markt) + pl(1300, 70, L.schule) + pl(190, 585, L.apotheke) + pl(1200, 700, L.park) + pl(435, 965, L.start) + pl(850, 800, "↑ " + L.geradeaus, RT) + pl(600, 395, "← " + L.links, RT) + '</svg>'; }
window.OB = { fotos: fotos, stufen: stufen, wohin: wohin, duo: duo, mail: mail, svg: svg, clock: clocks, week: week, months: months, body: body, tree: tree, rooms: rooms, prep: prep, map: map, timeline: timeline, flow: flow, sentence: sentence, klammer: klammer, grid: grid, colors: colors, bars: bars, bins: bins, cards: cards, pillars: pillars, keypad: keypad, money: money };
window.OB.wohin=wohin2;OB.body=koerperF;OB.tree=tree2;OB.rooms=rooms2;OB.prep=ballF;OB.clock=uhrF;OB.bins=bins2;OB.bars=bars2;OB.colors=colors2;OB.map=stadtF;
})();
