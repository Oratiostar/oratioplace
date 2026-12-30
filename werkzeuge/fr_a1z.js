(function(){var E=window.EN;if(!E)return;E.add({"1ymnlgk": "Blue = le (masculine), red = la (feminine), purple = plural."});})();
// Französischkurs A1 – Zeichnungen, jeweils direkt an der Stelle, wo das Thema erklärt wird
(function(){
var D = FZ, B = window.OB;
if (!B) return;
function P(id, title, svg, cap, after, off){ D.extend(id, { b: [D.bild(title, svg, cap, after, off)] }); }
P("a1-zahlen", ["Uhrzeit: so liest du die Uhr", "L'heure : lire l'horloge"], B.clock([
  { h: 3, m: 0, t: "trois heures" }, { h: 6, m: 30, t: "six heures et demie" }, { h: 9, m: 15, t: "neuf heures et quart" }, { h: 11, m: 45, t: "midi moins le quart" }]),
  ["Französisch zählt vor und nach der vollen Stunde: „et quart“ = Viertel nach, „moins le quart“ = Viertel vor.", "On compte avant et après l'heure pleine : « et quart », « moins le quart »."], "Die Uhrzeit", 1);
P("a1-zahlen", ["Die Woche", "La semaine"], B.week(["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"], 5, ["jours de travail", "week-end"]), ["Wochentage sind maskulin und klein geschrieben: le lundi = jeden Montag.", "Les jours : masculins, sans majuscule : le lundi = chaque lundi."], "lundi");
P("a1-zahlen", ["Das Jahr", "L'année"], B.months(["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"], ["hiver", "printemps", "été", "automne"]), ["Monate und Jahreszeiten schreibt man klein: en mai, en été.", "Mois et saisons s'écrivent en minuscules : en mai, en été."], "juillet");
P("a1-corps", ["Der Körper", "Le corps"], B.body({ kopf: "la tête", ohr: "l'oreille", nase: "le nez", mund: "la bouche", hals: "le cou", schulter: "l'épaule", brust: "la poitrine", bauch: "le ventre", arm: "le bras", hand: "la main", bein: "la jambe", knie: "le genou", fuss: "le pied", zeh: "l'orteil" }), ["Schmerz: « J'ai mal à la tête. »", "Douleur : « J'ai mal à la tête. »"], "Le corps");
P("a1-wohnen", ["Die Wohnung", "L'appartement"], B.fotos([["schlafzimmer", "la chambre", "f"], ["badezimmer", "la salle de bains", "f"], ["kueche", "la cuisine", "f"], ["wohnzimmer", "le salon", "m"], ["flur", "l'entrée", "f"], ["balkon", "le balcon", "m"]]), null, "Le logement");
P("a1-praepositionen", ["Wo ist der Ball?", "Où est le ballon ?"], B.prep(["dans", "sur", "sous", "à côté de", "devant", "derrière", "au-dessus", "entre", "contre"]), null, "Ortsangaben", 1);
P("a1-telephone", ["Das Telefon", "Le téléphone"], B.keypad(), ["Französische Nummern sagt man in Zweiergruppen: 06 12 34 56 78 = zéro six, douze, trente-quatre …", "On dit les numéros par groupes de deux."], "Au téléphone");
P("a1-vetements", ["Kleidung", "Les vêtements"], B.fotos([["t-shirt", "le t-shirt", "m"], ["hose", "le pantalon", "m"], ["kleid", "la robe", "f"], ["jacke", "la veste", "f"], ["schuh", "la chaussure", "f"], ["socken", "les chaussettes", "pl"]], 3), ["Blau = le (maskulin), rot = la (feminin), violett = Plural.", "Bleu = le, rouge = la, violet = pluriel."], "Les vêtements");
P("a1-vetements", ["Farben", "Les couleurs"], B.colors([["#d64545", "rouge"], ["#2f6fd0", "bleu"], ["#2f9e44", "vert"], ["#f2b705", "jaune"], ["#111111", "noir"], ["#ffffff", "blanc"], ["#8b5a2b", "marron"], ["#8e44ad", "violet"]]), null, "Couleurs et météo");
P("a1-essen", ["Essen und Trinken", "Manger et boire"], B.fotos([["brot", "le pain", "m"], ["kaese", "le fromage", "m"], ["apfel", "la pomme", "f"], ["milch", "le lait", "m"], ["kaffee", "le café", "m"], ["nudeln", "les pâtes", "pl"]], 3), null, "Le repas");
P("a1-satz", ["Satzbau: Subjekt – Verb – Rest", "Ordre des mots : sujet – verbe – reste"], B.sentence([{ t: "Je", r: "s" }, { t: "bois", r: "v" }, { t: "du café", r: "o" }, { t: "ce matin", r: "o" }]), null, "Marie mange une pomme");
P("a1-possessiv", ["Die Familie", "La famille"], B.tree({ gv: "grand-père", gm: "grand-mère", gv2: "grand-père", gm2: "grand-mère", vater: "père", mutter: "mère", ich: "moi", bruder: "frère", schwester: "sœur", wir: "famille" }), null, "Die Familie (la famille)");
P("a1-metro", ["Der Weg", "Le chemin"], B.map({ bahnhof: "gare", post: "poste", markt: "marché", apotheke: "pharmacie", schule: "école", park: "parc", start: "Vous", geradeaus: "tout droit", links: "à gauche", rechts: "à droite" }), ["« Allez tout droit, puis tournez à gauche. » = Gehen Sie geradeaus, dann links.", "« Allez tout droit, puis tournez à gauche. »"], "Le chemin");
P("a1-tagesablauf", ["Mein Tag", "Ma journée"], B.flow(["se réveiller", "prendre le petit-déjeuner", "aller au travail", "déjeuner", "rentrer", "dîner"]), null, "Mon quotidien");
})();
