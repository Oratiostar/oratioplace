// Französischkurs A1 – Zeichnungen
(function(){
var D = FZ, B = window.OB;
if (!B) return;
function X(id, blocks){ D.extend(id, { b: blocks }); }
X("a1-zahlen", [
  D.bild(["Uhrzeit: so liest du die Uhr", "L'heure : lire l'horloge"], B.clock([
    { h: 3, m: 0, t: "trois heures" }, { h: 6, m: 30, t: "six heures et demie" }, { h: 9, m: 15, t: "neuf heures et quart" }, { h: 11, m: 45, t: "midi moins le quart" }]),
    ["Französisch zählt vor und nach der vollen Stunde: „et quart“ = Viertel nach, „moins le quart“ = Viertel vor.", "On compte avant et après l'heure pleine : « et quart », « moins le quart »."]),
  D.bild(["Die Woche", "La semaine"], B.week(["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"], 5, ["jours de travail", "week-end"]), ["Wochentage sind maskulin und klein geschrieben: le lundi = jeden Montag.", "Les jours : masculins, sans majuscule : le lundi = chaque lundi."]),
  D.bild(["Das Jahr", "L'année"], B.months(["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"], ["hiver", "printemps", "été", "automne"]), ["Monate und Jahreszeiten schreibt man klein: en mai, en été.", "Mois et saisons s'écrivent en minuscules : en mai, en été."]),
  D.bild(["Geld", "L'argent"], B.money([["1 €", "un euro", "c"], ["2 €", "deux euros", "c"], ["10 €", "dix euros"], ["50 €", "cinquante euros"]]), null)
]);
X("a1-corps", [D.bild(["Der Körper", "Le corps"], B.body({ kopf: "la tête", ohr: "l'oreille", nase: "le nez", mund: "la bouche", hals: "le cou", schulter: "l'épaule", brust: "la poitrine", bauch: "le ventre", arm: "le bras", hand: "la main", bein: "la jambe", knie: "le genou", fuss: "le pied", zeh: "l'orteil" }), ["Schmerz: « J'ai mal à la tête. »", "Schmerz: « J'ai mal à la tête. »"])]);
X("a1-wohnen", [D.bild(["Die Wohnung", "L'appartement"], B.rooms({ schlaf: "chambre", bad: "salle de bain", kueche: "cuisine", wohn: "salon", flur: "entrée", balkon: "balcon" }), null)]);
X("a1-praepositionen", [D.bild(["Wo ist der Ball?", "Où est le ballon ?"], B.prep(["dans", "sur", "sous", "à côté de", "devant", "derrière", "au-dessus", "entre", "contre"]), null)]);
X("a1-telephone", [D.bild(["Das Telefon", "Le téléphone"], B.keypad(), ["Französische Nummern sagt man in Zweiergruppen: 06 12 34 56 78 = zéro six, douze, trente-quatre …", "On dit les numéros par groupes de deux."])]);
X("a1-vetements", [D.bild(["Farben", "Les couleurs"], B.colors([["#d64545", "rouge"], ["#2f6fd0", "bleu"], ["#2f9e44", "vert"], ["#f2b705", "jaune"], ["#111111", "noir"], ["#ffffff", "blanc"], ["#8b5a2b", "marron"], ["#8e44ad", "violet"]]), null),
  D.bild(["Kleidung", "Les vêtements"], B.grid([["👕", "le t-shirt", "m"], ["👖", "le pantalon", "m"], ["👗", "la robe", "f"], ["🧥", "la veste", "f"], ["👟", "la chaussure", "f"], ["🧦", "la chaussette", "f"]], 3), ["Blau = le (maskulin), rot = la (feminin).", "Bleu = le, rouge = la."])]);
X("a1-essen", [D.bild(["Essen und Trinken", "Manger et boire"], B.grid([["🍞", "le pain", "m"], ["🧀", "le fromage", "m"], ["🍎", "la pomme", "f"], ["🥛", "le lait", "m"], ["☕", "le café", "m"], ["🍝", "les pâtes", "pl"]], 3), null)]);
X("a1-satz", [D.bild(["Satzbau: Subjekt – Verb – Rest", "Ordre des mots : sujet – verbe – reste"], B.sentence([{ t: "Je", r: "s" }, { t: "bois", r: "v" }, { t: "du café", r: "o" }, { t: "ce matin", r: "o" }]), null)]);
X("a1-vorstellen", [D.bild(["Die Familie", "La famille"], B.tree({ gv: "grand-père", gm: "grand-mère", gv2: "grand-père", gm2: "grand-mère", vater: "père", mutter: "mère", ich: "moi", bruder: "frère", schwester: "sœur", wir: "famille" }), null)]);
X("a1-metro", [D.bild(["Der Weg", "Le chemin"], B.map({ bahnhof: "gare", post: "poste", markt: "marché", apotheke: "pharmacie", schule: "école", park: "parc", start: "Vous", geradeaus: "tout droit", links: "à gauche", rechts: "à droite" }), ["« Allez tout droit, puis tournez à gauche. »", "« Allez tout droit, puis tournez à gauche. »"])]);
X("a1-tagesablauf", [D.bild(["Mein Tag", "Ma journée"], B.flow(["se réveiller", "prendre le petit-déjeuner", "aller au travail", "déjeuner", "rentrer", "dîner"]), null)]);
})();
