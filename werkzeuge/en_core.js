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
var SKIP = { id: 1, k: 1, t: 1, lv: 1, svg: 1, ico: 1, emo: 1, c: 1, col: 1 };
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
EN.tr = function(o){
  if (EN.fr) { EN.walk2(o); return o; }
  if (!EN.on) return o;
  EN.walk(o, function(arr, i, j){ var v = EN.d[EN.h(arr[i], i === j ? "" : arr[j])]; if (v != null) { arr[j] = v; if (i !== j) EN.hit.add(arr); } });
  EN.walk2(o);
  return o;
};
EN.ui2 = function(de, fr, en){ var v = EN.ui[de]; return v != null ? v : en != null ? en : de; };
})();
