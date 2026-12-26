// Deutschkurs A1 – Vertiefung: mehr Tiefe in bestehenden Lektionen (Lernziele, Redemittel, typische Fehler, Hören, Sortieren, Diktat).
(function(){
var D = DE, mc = D.mc, gap = D.gap, gn = D.gn, ord = D.ord, mat = D.mat, xg = D.xg, tf = D.tf, voc = D.voc;

D.extend("a1-weg", {
  b: [
    D.lz([["nach dem Weg fragen und eine Antwort verstehen", "demander son chemin et comprendre la réponse"], ["Fahrkarten kaufen und die richtige Linie finden", "acheter des billets et trouver la bonne ligne"], ["sagen, wie lange etwas dauert und wie weit es ist", "dire combien de temps ça dure et si c'est loin"], ["höflich um Hilfe bitten", "demander de l'aide poliment"]]),
    D.box("Redemittel: Hilfe unterwegs", ["**Entschuldigung, können Sie mir helfen?** – Excusez-moi, pouvez-vous m'aider ?", "**Ich suche …** / **Ich möchte nach … fahren.** – Je cherche … / Je voudrais aller à …", "**Fährt dieser Bus nach …?** – Est-ce que ce bus va à … ?", "**Ich habe mich verlaufen.** – Je me suis perdu.", "**Können Sie mir das auf der Karte zeigen?** – Pouvez-vous me le montrer sur la carte ?", "**Wie lange dauert die Fahrt?** – Combien de temps dure le trajet ?"]),
    D.fehler(["Typische Fehler: Weg und Verkehr", "Erreurs fréquentes : chemin et transports"], [
      ["Ich fahre mit **das** Bus.", "Ich fahre mit **dem** Bus.", "mit + Dativ: dem Bus, der S-Bahn, dem Zug. Merke: „mit dem“ bei der-Wörtern (der Bus) und das-Wörtern (das Auto)."],
      ["Ich gehe **in** der Bahnhof.", "Ich gehe **zum** Bahnhof.", "Zu Orten und Menschen: **zu** + Dativ (zum, zur). „in“ nur, wenn man hineingeht."],
      ["Wo ist **den** Bahnhof?", "Wo ist **der** Bahnhof?", "Ohne Bewegung wie „sein“ steht der Nominativ: der Bahnhof."],
      ["Ich **steige aus** in Marienplatz.", "Ich **steige am** Marienplatz **aus**.", "Haltestelle: **an** + Dativ (am Marienplatz). Das trennbare Verb „aussteigen“ geht ans Ende."],
      ["**Gehst** Sie geradeaus.", "**Gehen** Sie geradeaus.", "Höfliche Aufforderung: Verb in der Sie-Form am Anfang: „Gehen Sie …“, „Nehmen Sie …“."]
    ]),
    voc("Mehr Wörter für unterwegs", [["die Haltestelle / der Halt", "l'arrêt (bus, tram) / l'arrêt (en général)"], ["der Fahrkartenautomat", "le distributeur de billets"], ["die Einzelfahrt / die Tageskarte", "le trajet simple / le pass journée"], ["der Fahrplan / die Abfahrtszeit", "l'horaire / l'heure de départ"], ["die Zone / das Gleis", "la zone / la voie"], ["der Ausgang / der Eingang", "la sortie / l'entrée"], ["die Rolltreppe / der Aufzug", "l'escalator / l'ascenseur"], ["pünktlich / verspätet", "à l'heure / en retard"], ["Der Zug fällt aus.", "Le train est supprimé."], ["die Durchsage", "l'annonce"], ["der Stadtplan", "le plan de la ville"], ["die Fußgängerzone", "la zone piétonne"]])
  ],
  x: [
    xg("Hören: Durchsagen verstehen", "Écouter : comprendre des annonces", [
      D.hoer("Achtung an Gleis zwei: Die S-Bahn nach Erding fährt in zwei Minuten ab.", "Wohin fährt die S-Bahn?", ["nach Erding", "nach Starnberg", "zum Marienplatz"], 0, "Erding."),
      D.hoer("Der Zug nach Salzburg hat zehn Minuten Verspätung.", "Wie viel Verspätung hat der Zug?", ["fünf Minuten", "zehn Minuten", "zwanzig Minuten"], 1, "Zehn Minuten."),
      D.hoer("Nächster Halt: Hauptbahnhof. Ausstieg links.", "Auf welcher Seite steigt man aus?", ["rechts", "links", "hinten"], 1, "Ausstieg links."),
      D.diktat("Ich fahre mit der U-Bahn zum Marienplatz.", "Dativ: mit der U-Bahn, zum Marienplatz.")
    ]),
    xg("Sortieren und Wortfeld", "Trier et champ lexical", [
      D.sort(["öffentlicher Verkehr", "Weg zu Fuß"], [["die S-Bahn", 0], ["die Fußgängerzone", 1], ["die Tageskarte", 0], ["der Stadtplan", 1], ["das Gleis", 0], ["die Kreuzung", 1], ["der Fahrplan", 0], ["geradeaus", 1]], "Verkehrsmittel gegen Wegbeschreibung."),
      mc("Was passt nicht? Bus – Tram – Fahrrad – U-Bahn", ["Bus", "Tram", "Fahrrad", "U-Bahn"], 2, "Das Fahrrad gehört nicht zum öffentlichen Verkehr."),
      mc("Wie fragt man nach der Dauer?", ["Wie lange dauert die Fahrt?", "Wie alt ist die Fahrt?", "Wo ist die Fahrt?", "Was kostet die Dauer?"], 0, "Wie lange dauert …?"),
      gap("Ich habe mich ___ . (den falschen Weg genommen)", ["verlaufen"], "Partizip II von „sich verlaufen“."),
      gn("Der Zug fällt ___ . (Verb: ausfallen)", "aus", "Trennbares Verb: Das Präfix steht am Satzende."),
      ord(["Fährt", "dieser", "Bus", "zum", "Marienplatz", "?"], "Fährt dieser Bus zum Marienplatz ?", "Verb an erster Stelle bei Ja/Nein-Fragen.")
    ])
  ]
});
})();
