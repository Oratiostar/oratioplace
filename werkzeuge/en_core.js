// Englisch-Übersetzung der Kurse: Texte werden beim Laden der Lektionen ersetzt (nur wenn die Sprache EN gewählt ist).
// Wörterbuch: Hash(Originalpaar) -> englischer Text. Fehlt ein Eintrag, bleibt der bisherige Text stehen.
(function(){
"use strict";
var EN = window.EN = window.EN || { d: {}, ui: {}, on: window.WZ && WZ.lang === "en", fr: window.WZ && WZ.lang === "fr", miss: 0 };
EN.hit = typeof WeakSet === "function" ? new WeakSet() : { add: function(){}, has: function(){ return false; } };
EN.h = function(a, b){ var s = String(a) + "\u0001" + String(b == null ? "" : b), h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };
/* EN.add: englische Texte (nur im Englisch-Modus); EN.addFr: französische Texte für einzelne deutsche Erklärungen (nur im Französisch-Modus) */
EN.add = function(o){ if (!EN.on) return; for (var k in o) EN.d[k] = o[k]; };
EN.addFr = function(o){ if (!EN.fr) return; for (var k in o) EN.d[k] = o[k]; };
EN.addUi = function(o){ for (var k in o) EN.ui[k] = o[k]; };
/* Welche Positionen eines Feldes tragen eine Übersetzung? Standard: (0,1). */
var WIN = { "gl.r[]": [[2, 3]], "bw.r[]": [[1, 3]], "dlg.r[]": [[1, 2]] };
/* Listen, deren oberstes Array KEIN Übersetzungspaar ist (Optionen, Tabellenzeilen, Fehler-Zeilen …). */
var NOPAIR = { "mc.o": 1, "hoer.o": 1, "ord.w": 1, "ord.a": 1, "gap.a": 1, "sort.c": 1, "sort.w[]": 1, "fehler.r[]": 1, "tb.h": 1, "tb.r[]": 1, "mat.p[]": 1, "diktat.s": 1 };
var SINGLE = { "box.r": 1, "tb.h": 1, "tb.r[]": 1, "mc.o": 1, "sort.c": 1 };
EN.walk = function(o, fn, tag, seen){
  seen = seen || []; if (o == null || typeof o !== "object" || seen.indexOf(o) >= 0) return; seen.push(o);
  if (Array.isArray(o)) {
    if (tag === "ul.r") { o.forEach(function(x, i){ if (typeof x === "string") fn(o, i, i, tag); else EN.walk(x, fn, tag + "[]", seen); }); return; }
    if (SINGLE[tag]) { o.forEach(function(x, i){ if (typeof x === "string") fn(o, i, i, tag); }); return; }
    if (!NOPAIR[tag]) { var wins = WIN[tag] || [[0, 1]];
      wins.forEach(function(w){ if (typeof o[w[0]] === "string" && (typeof o[w[1]] === "string" || (o[w[1]] === undefined && o.length <= 2))) fn(o, w[0], w[1], tag); }); }
    for (var i = 0; i < o.length; i++) EN.walk(o[i], fn, tag + "[]", seen); return;
  }
  var t = typeof o.t === "string" ? o.t : (o.k || tag);
  for (var k in o) { if (k === "svg" || typeof o[k] === "function") continue; if (typeof o[k] === "string" && (k === "e" || k === "q" || k === "s")) { fn(o, k, k, t + "." + k); continue; } EN.walk(o[k], fn, t + "." + k, seen); }
};
/* Zweiter Durchlauf: einzelne Texte (Fragen, Erklärungen, Tabellenzellen …), die in keinem Übersetzungspaar stehen. */
var SKIP = { id: 1, k: 1, t: 1, lv: 1, svg: 1, ico: 1, emo: 1, col: 1 };
EN.walk2 = function(o, seen){
  seen = seen || []; if (o == null || typeof o !== "object" || seen.indexOf(o) >= 0) return; seen.push(o);
  if (Array.isArray(o)) {
    var h0 = EN.hit.has(o) ? 2 : 0;
    for (var i = h0; i < o.length; i++) { var x = o[i]; if (typeof x === "string") { var v = EN.d[EN.h(x, "")]; if (v != null) o[i] = v; } else EN.walk2(x, seen); }
    return;
  }
  for (var k in o) { if (SKIP[k] || typeof o[k] === "function") continue; var y = o[k];
    if (typeof y === "string") { var w = EN.d[EN.h(y, "")]; if (w != null) o[k] = w; } else EN.walk2(y, seen); }
};
/* Übungen: Wörter der Kurssprache (Satz bauen, Lösungen, Diktat, Hörtext, Sortierwörter) werden NIE übersetzt.
   Antworten zur Auswahl werden entweder alle übersetzt oder keine – nie gemischt (sonst verrät die Übersetzung die Lösung). */
function hold(o){ var L = []; (o && o.x || []).forEach(function(g){ (g && g.i || []).forEach(function(it){ if (!it) return;
    function take(k){ if (it[k] !== undefined) { L.push([it, k, it[k]]); it[k] = null; } }
    if (it.k === "ord") { take("w"); take("a"); } else if (it.k === "gap") take("a"); else if (it.k === "diktat") take("s");
    else if (it.k === "sort") { take("w"); take("c"); } else if (it.k === "mat") take("p"); else if (it.k === "mc" || it.k === "hoer") { if (it.k === "hoer") take("s"); take("o"); } }); }); return L; }
/* Zuordnen und Sortieren: eigener Schlüssel "mat", damit die Umschreibung nur in der Übung erscheint und nicht in Wortlisten. */
function matP(x){ var v = EN.d[EN.h(x[0], x[1])]; if (v == null) v = EN.d[EN.h(x[1], "mat")]; if (v == null) v = EN.d[EN.h(x[1], "")]; return v == null ? x : [x[0], v]; }
function matT(x){ var v = EN.d[EN.h(x, "mat")]; if (v == null) v = EN.d[EN.h(x, "")]; return v == null ? x : v; }
function optT(x){ var v = EN.d[EN.h(x, "opt")]; if (v == null) v = EN.d[EN.h(x, "")]; return v; }
function back(L, id){ L.forEach(function(e){ var it = e[0], k = e[1], v = e[2];
    if (k === "c" && Array.isArray(v)) v = v.map(function(x){ return typeof x === "string" ? matT(x) : x; });
    if (k === "p" && Array.isArray(v)) v = v.map(function(p){ return Array.isArray(p) ? p.map(function(x, n){ if (n === 1 && typeof p[0] === "string") { var y = EN.d[EN.h(p[0], "mat@" + id)]; if (y != null) return y; } if (!n && typeof x === "string") return x; return typeof x === "string" ? matT(x) : EN.on && Array.isArray(x) && x.length === 2 && typeof x[0] === "string" && typeof x[1] === "string" ? matP(x) : x; }) : p; });
    if (k === "o" && Array.isArray(v)) {
      var all = true, gap = it.k === "mc" && /___/.test(Array.isArray(it.q) ? it.q.join(" ") : String(it.q || ""));
      var t = v.map(function(x){ if (typeof x === "string") { if (!/[A-Za-zÄÖÜäöüßÀ-ÿ]/.test(x)) return x; var y = optT(x); if (y == null) all = false; return y; }
        if (Array.isArray(x) && typeof x[0] === "string") { if (EN.fr) return x; var z = EN.d[EN.h(x[0], x[1])]; return z == null ? x : [x[0], z]; } return x; });
      if (all && !(gap && window.DE && !window.FZ)) v = t; }
    it[k] = v; }); }
EN.tr = function(o){
  /* Kapitel, die für diese Oberfläche eigene Inhalte haben (z. B. falsche Freunde) */
  var R = EN.repl && EN.repl[o && o.id]; if (R) o = R(o) || o;
  if (!EN.fr && !EN.on) return o;
  var TV = EN.tabVor ? EN.tabVor(o) : null;
  var L = hold(o);
  /* Tabellen: Erklärungen in einzelnen Zellen; der Schlüssel enthält die Nachbarzelle, damit nur diese Stelle gemeint ist */
  (o && o.b || []).forEach(function(b){ if (b && b.t === "tb") (b.r || []).forEach(function(r){ if (!Array.isArray(r)) return;
    var raw = r.slice(); for (var n = 0; n < raw.length; n++) if (typeof raw[n] === "string") { var c = n ? raw[0] : raw[1], v = EN.d[EN.h(raw[n], "\u00a6" + n + "\u00a6" + (typeof c === "string" ? c : ""))]; if (v != null) r[n] = v; } }); });
  /* Kästen und Erklärungen: ausführlicher französischer Text, Schlüssel ist das Paar (deutsch, kurz französisch) */
  if (EN.fr) (o && o.b || []).forEach(function(b){ if (!b || !/^(lz|krass|tief|box|p|tip|warn)$/.test(b.t)) return;
    (Array.isArray(b.r) ? b.r : []).concat([b.x]).forEach(function(p){ if (!Array.isArray(p) || typeof p[0] !== "string" || typeof p[1] !== "string") return; var v = EN.d[EN.h(p[0], p[1])]; if (v != null) { p[1] = v; EN.hit.add(p); } }); });
  if (EN.on) EN.walk(o, function(arr, i, j){ var v = EN.d[EN.h(arr[i], i === j ? "" : arr[j])]; if (v != null) { arr[j] = v; if (i !== j) EN.hit.add(arr); } });
  /* Überschriften der Übungen: [Kurssprache, Übersetzung] */
  if (EN.on) (o && o.x || []).forEach(function(g){ var t = g && g.t; if (Array.isArray(t) && t.length > 1 && !EN.hit.has(t)) { var v = EN.d[EN.h(t[1], "")]; if (v != null) t[1] = v; } });
  EN.walk2(o); back(L, o && o.id); if (EN.tabNach) EN.tabNach(o, TV);
  return o;
};
EN.ui2 = function(de, fr, en){ var v = EN.ui[de]; return v != null ? v : en != null ? en : de; };
})();
