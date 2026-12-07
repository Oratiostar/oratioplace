// Deutschkurs A1 – Zeichnungen
(function(){
var D = DE, B = window.OB;
if (!B) return;
function X(id, blocks){ D.extend(id, { b: blocks }); }
X("a1-zahlen", [
  D.bild(["Uhrzeit: so liest du die Uhr", "L'heure : lire l'horloge"], B.clock([
    { h: 3, m: 0, t: "drei Uhr" }, { h: 6, m: 30, t: "halb sieben" }, { h: 9, m: 15, t: "Viertel nach neun" }, { h: 11, m: 45, t: "Viertel vor zwölf" }]),
    ["Achtung: „halb sieben“ = 6:30 – du gehst von der vollen Stunde aus, die kommt.", "Attention : « halb sieben » = 6 h 30 – on part de l'heure pleine à venir."]),
  D.bild(["Die Woche", "La semaine"], B.week(["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"], 5, ["Arbeitstage", "Wochenende"]), ["Alle Wochentage sind maskulin: der Montag, am Montag.", "Tous les jours sont masculins : der Montag, am Montag."]),
  D.bild(["Das Jahr", "L'année"], B.months(["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"], ["Winter", "Frühling", "Sommer", "Herbst"]), ["Auch alle Monate und Jahreszeiten sind maskulin: im Mai, im Sommer.", "Mois et saisons sont masculins : im Mai, im Sommer."]),
  D.bild(["Geld", "L'argent"], B.money([["1 €", "ein Euro", "c"], ["2 €", "zwei Euro", "c"], ["10 €", "zehn Euro"], ["50 €", "fünfzig Euro"]]), ["1,50 € = „ein Euro fünfzig“.", "1,50 € = « ein Euro fünfzig »."])
]);
X("a1-koerper", [D.bild(["Der Körper", "Le corps"], B.body({ kopf: "der Kopf", ohr: "das Ohr", nase: "die Nase", mund: "der Mund", hals: "der Hals", schulter: "die Schulter", brust: "die Brust", bauch: "der Bauch", arm: "der Arm", hand: "die Hand", bein: "das Bein", knie: "das Knie", fuss: "der Fuß", zeh: "der Zeh" }), ["Bei Schmerzen: „Mein Kopf tut weh.“", "Pour la douleur : « Mein Kopf tut weh. »"])]);
X("a1-wohnen", [D.bild(["Die Wohnung", "L'appartement"], B.rooms({ schlaf: "Schlafzimmer", bad: "Bad", kueche: "Küche", wohn: "Wohnzimmer", flur: "Flur", balkon: "Balkon" }), ["Im Schlafzimmer schläft man, in der Küche kocht man.", "On dort dans le Schlafzimmer, on cuisine dans la Küche."])]);
X("a1-praep", [D.bild(["Wo ist der Ball?", "Où est le ballon ?"], B.prep(["in", "auf", "unter", "neben", "vor", "hinter", "über", "zwischen", "an"]), ["Auf die Frage „Wo?“ steht der Dativ: auf dem Tisch.", "À la question « Wo ? » : datif : auf dem Tisch."])]);
X("a1-weg", [D.bild(["Der Weg", "Le chemin"], B.map({ bahnhof: "Bahnhof", post: "Post", markt: "Markt", apotheke: "Apotheke", schule: "Schule", park: "Park", start: "Du", geradeaus: "geradeaus", links: "links", rechts: "rechts" }), ["„Gehen Sie geradeaus, dann links.“", "« Gehen Sie geradeaus, dann links. »"])]);
X("a1-telefon", [D.bild(["Das Telefon", "Le téléphone"], B.keypad(), ["Nummern sagt man oft einzeln oder paarweise: 0-1-5-1.", "On dit souvent les numéros chiffre par chiffre ou par paires."])]);
X("a1-kleidung", [D.bild(["Farben", "Les couleurs"], B.colors([["#d64545", "rot"], ["#2f6fd0", "blau"], ["#2f9e44", "grün"], ["#f2b705", "gelb"], ["#111111", "schwarz"], ["#ffffff", "weiß"], ["#8b5a2b", "braun"], ["#8e44ad", "lila"]]), null),
  D.bild(["Kleidung", "Les vêtements"], B.grid([["👕", "das T-Shirt", "n"], ["👖", "die Hose", "f"], ["👗", "das Kleid", "n"], ["🧥", "die Jacke", "f"], ["👟", "der Schuh", "m"], ["🧦", "die Socke", "f"]], 3), null)]);
X("a1-essen", [D.bild(["Essen und Trinken", "Manger et boire"], B.grid([["🍞", "das Brot", "n"], ["🧀", "der Käse", "m"], ["🍎", "der Apfel", "m"], ["🥛", "die Milch", "f"], ["☕", "der Kaffee", "m"], ["🍝", "die Nudeln", "pl"]], 3), ["Blau = der, rot = die, grün = das.", "Bleu = der, rouge = die, vert = das."])]);
X("a1-satz", [D.bild(["Das Verb steht an Position 2", "Le verbe est en position 2"], B.sentence([{ t: "Ich", r: "s" }, { t: "trinke", r: "v" }, { t: "heute", r: "o" }, { t: "Kaffee", r: "o" }]), null),
  D.bild(["Die Satzklammer", "Le Satzklammer"], B.klammer([{ t: "Ich" }, { t: "stehe", r: "a" }, { t: "morgen" }, { t: "um 7 Uhr" }, { t: "auf", r: "b" }]), ["Trennbares Verb: Anfang und Ende des Satzes.", "Verbe séparable : début et fin de la phrase."])]);
X("a1-vorstellen", [D.bild(["Die Familie", "La famille"], B.tree({ gv: "Opa", gm: "Oma", gv2: "Opa", gm2: "Oma", vater: "Vater", mutter: "Mutter", ich: "ich", bruder: "Bruder", schwester: "Schwester", wir: "Familie" }), null)]);
})();
