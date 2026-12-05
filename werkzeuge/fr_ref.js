// Französischkurs – Grammatik komplett (G) und Nachschlagen (R).
(function(){
var D = FZ, p = D.p, h = D.h, tip = D.tip, warn = D.warn, ul = D.ul, tb = D.tb, ex = D.ex, voc = D.voc, mc = D.mc, xg = D.xg, gc = D.gc;

// ---------- G: Grammatik komplett ----------
D.add({ id: "g-nomen", lv: "G", t: ["Nomen, Artikel, Genus", "Noms, articles, genre"], s: ["Geschlecht, Plural, bestimmte/unbestimmte/Teilungsartikel.", "Genre, nombre, articles."], k: "nomen artikel genus plural le la les un une des du de la teilungsartikel",
  b: [
    tb(["", "männlich", "weiblich", "Plural"], [["bestimmt", "le / l'", "la / l'", "les"], ["unbestimmt", "un", "une", "des"], ["Teilungsartikel", "du / de l'", "de la / de l'", "des"]]),
    h("Genus erkennen"),
    ul(["meist **männlich:** -age (le voyage), -ment (le moment), -eau (le bateau), -isme, -eur (le moteur)", "meist **weiblich:** -tion (la nation), -té (la liberté), -ure (la voiture), -ette, -ance/-ence (la chance)", "Ausnahmen: *le musée, la page, la plage, le lycée, la mer*"]),
    h("Plural"),
    tb(["Regel", "Beispiel"], [["+ s", "le livre → les livres"], ["-al → -aux", "le journal → les journaux"], ["-eau, -eu → +x", "le bateau → les bateaux · le jeu → les jeux"], ["-s, -x, -z bleiben", "le fils → les fils"], ["unregelmäßig", "l'œil → les yeux · madame → mesdames"]]),
    h("Gebrauch"),
    ex([["Je mange du pain, de la viande et des fruits.", "Ich esse Brot, Fleisch und Obst."], ["Je ne mange pas de viande.", "Ich esse kein Fleisch.", "Nach Verneinung: de/d'."], ["J'aime le café.", "Ich mag Kaffee.", "Allgemein: bestimmter Artikel."]])
  ]
});

D.add({ id: "g-verb", lv: "G", t: ["Verben: Zeiten im Überblick", "Les temps verbaux"], s: ["Alle Zeiten und Modi mit Bildung und Gebrauch.", "Tous les temps."], k: "zeiten verben uebersicht present passe compose imparfait futur conditionnel subjonctif plus-que-parfait imperativ",
  b: [
    tb(["Zeit", "Bildung", "Beispiel", "Gebrauch"], [
      ["présent", "Stamm + Endung", "je parle", "Gegenwart, Gewohnheit"],
      ["passé composé", "avoir/être + Partizip", "j'ai parlé", "abgeschlossene Handlung"],
      ["imparfait", "nous-Stamm + -ais", "je parlais", "Beschreibung, Gewohnheit"],
      ["plus-que-parfait", "imparfait von avoir/être + Partizip", "j'avais parlé", "Vorvergangenheit"],
      ["futur proche", "aller + Infinitiv", "je vais parler", "nahe Zukunft"],
      ["futur simple", "Infinitiv + -ai", "je parlerai", "Zukunft, Versprechen"],
      ["futur antérieur", "futur von avoir/être + Partizip", "j'aurai parlé", "Vorzukunft"],
      ["conditionnel présent", "Futurstamm + -ais", "je parlerais", "Höflichkeit, irreal"],
      ["conditionnel passé", "conditionnel von avoir/être + Partizip", "j'aurais parlé", "irreal Vergangenheit"],
      ["subjonctif présent", "ils-Stamm + -e", "que je parle", "nach Wunsch, Pflicht, Gefühl"],
      ["subjonctif passé", "subjonctif von avoir/être + Partizip", "que j'aie parlé", "Vorzeitigkeit"],
      ["impératif", "tu/nous/vous-Form", "parle ! parlons ! parlez !", "Befehl, Bitte"],
      ["passé simple", "Stamm + -a/-it/-ut", "il parla", "Literatur"],
      ["gérondif", "en + -ant", "en parlant", "Gleichzeitigkeit"]
    ]),
    tip("Die Zeiten **présent, passé composé, imparfait, futur proche** reichen im Alltag. Alles andere brauchst du für Schrift, Literatur und feinere Aussagen.")
  ]
});

D.add({ id: "g-satz", lv: "G", t: ["Satzbau, Verneinung, Fragen", "Phrase, négation, questions"], s: ["Wortstellung, Verneinungsformen, Fragearten.", "Structure de la phrase."], k: "satzbau wortstellung verneinung fragen ne pas jamais rien personne plus inversion est-ce que",
  b: [
    p("Grundstruktur: **Subjekt – (ne) – Pronomen – Verb – (pas) – Objekt – Ort – Zeit**."),
    tb(["Verneinung", "Bedeutung", "Beispiel"], [["ne … pas", "nicht", "Je ne mange pas."], ["ne … jamais", "nie", "Je ne mange jamais."], ["ne … plus", "nicht mehr", "Je ne mange plus."], ["ne … rien", "nichts", "Je ne vois rien."], ["ne … personne", "niemand", "Je ne vois personne."], ["ne … que", "nur", "Je ne mange que du pain."], ["ne … ni … ni …", "weder … noch", "Je n'aime ni le thé ni le café."], ["ne … aucun(e)", "kein", "Je n'ai aucune idée."]]),
    h("Fragen"),
    tb(["Art", "Beispiel"], [["Intonation", "Tu viens ?"], ["est-ce que", "Est-ce que tu viens ?"], ["Inversion", "Viens-tu ? · Va-t-il partir ?"], ["Fragewort + est-ce que", "Où est-ce que tu habites ?"], ["Fragewort + Inversion", "Où habites-tu ?"], ["Fragewort am Ende (familiär)", "Tu habites où ?"]]),
    voc("Fragewörter", [["qui", "wer"], ["que / quoi", "was"], ["où", "wo/wohin"], ["quand", "wann"], ["pourquoi", "warum"], ["comment", "wie"], ["combien", "wie viel"], ["quel / quelle", "welcher/welche"], ["lequel", "welcher (von mehreren)"]])
  ]
});

D.add({ id: "g-pronomen", lv: "G", t: ["Pronomen im Überblick", "Les pronoms"], s: ["Subjekt, Objekt, betonte, reflexive, Demonstrativ- und Possessivpronomen.", "Tous les pronoms."], k: "pronomen subjekt objekt betont reflexiv demonstrativ possessiv ce cela celui le mien",
  b: [
    tb(["Person", "Subjekt", "COD", "COI", "betont", "reflexiv"], [["1. Sg.", "je", "me", "me", "moi", "me"], ["2. Sg.", "tu", "te", "te", "toi", "te"], ["3. Sg. m.", "il", "le", "lui", "lui", "se"], ["3. Sg. f.", "elle", "la", "lui", "elle", "se"], ["1. Pl.", "nous", "nous", "nous", "nous", "nous"], ["2. Pl.", "vous", "vous", "vous", "vous", "vous"], ["3. Pl. m.", "ils", "les", "leur", "eux", "se"], ["3. Pl. f.", "elles", "les", "leur", "elles", "se"]]),
    h("Possessiv"),
    tb(["", "m.", "f.", "Plural"], [["mein", "mon", "ma (mon)", "mes"], ["dein", "ton", "ta (ton)", "tes"], ["sein/ihr", "son", "sa (son)", "ses"], ["unser", "notre", "notre", "nos"], ["euer", "votre", "votre", "vos"], ["ihr", "leur", "leur", "leurs"]]),
    h("Demonstrativ"),
    tb(["", "m.", "f.", "Plural"], [["dieser (Adj.)", "ce / cet", "cette", "ces"], ["derjenige", "celui", "celle", "ceux / celles"], ["das (neutral)", "ce, ça, cela, ceci", "", ""]]),
    tip("*mon* steht auch vor weiblichem Nomen mit Vokal: *mon amie*, *son école*.")
  ]
});

D.add({ id: "g-adj", lv: "G", t: ["Adjektive, Adverbien, Zahlen", "Adjectifs, adverbes, nombres"], s: ["Angleichung, Stellung, Steigerung, Adverbbildung, Zahlen.", "Accord et degré."], k: "adjektive adverbien zahlen steigerung stellung angleichung ment comparatif superlatif",
  b: [
    tb(["Regel", "Beispiel"], [["f. + e", "petit → petite"], ["-eux → -euse", "heureux → heureuse"], ["-if → -ive", "actif → active"], ["-er → -ère", "premier → première"], ["Verdopplung", "bon → bonne · gros → grosse"], ["Plural + s", "petits, petites"]]),
    h("Stellung"),
    p("Meist nach dem Nomen (*une voiture rouge*). Vor dem Nomen (BAGS): **B**eauté (beau, joli), **A**ge (jeune, vieux, nouveau), **G**röße (grand, petit, gros), **S**ubjektiv-gut/schlecht (bon, mauvais). Vorstellung: *un beau livre*, *une petite ville*."),
    h("Adverbien"),
    ex([["lent → lentement", "langsam"], ["heureux → heureusement", "glücklicherweise"], ["évident → évidemment", "offensichtlich"], ["constant → constamment", "ständig"]]),
    h("Steigerung"),
    tb(["", "Beispiel"], [["plus … que", "plus grand que"], ["aussi … que", "aussi grand que"], ["moins … que", "moins grand que"], ["Superlativ", "le plus grand, la moins chère"], ["unregelmäßig", "bon → meilleur · bien → mieux"]]),
    h("Zahlen"),
    tb(["", ""], [["70", "soixante-dix (CH/BE: septante)"], ["80", "quatre-vingts"], ["90", "quatre-vingt-dix (BE/CH: nonante)"], ["91", "quatre-vingt-onze"], ["100", "cent"], ["1000", "mille"], ["1 000 000", "un million"]])
  ]
});

D.add({ id: "g-praep", lv: "G", t: ["Präpositionen und Ortsangaben", "Prépositions et lieux"], s: ["à, de, en, dans, chez, sur, sous; Länder und Städte.", "Choisir la bonne préposition."], k: "praepositionen ortsangaben a de en dans chez sur sous laender staedte au aux",
  b: [
    tb(["Wohin / Wo", "Regel", "Beispiel"], [["Stadt", "à", "à Paris, à Berlin"], ["weibliches Land / Land mit Vokal", "en", "en France, en Allemagne, en Iran"], ["männliches Land", "au", "au Canada, au Maroc"], ["Plural-Land", "aux", "aux États-Unis"], ["bei einer Person", "chez", "chez le médecin, chez moi"], ["in einem Raum", "dans", "dans la cuisine"], ["Verkehrsmittel", "en / à", "en train, en voiture, à pied, à vélo"]]),
    h("Woher"),
    tb(["", "Beispiel"], [["Stadt", "de Paris"], ["Land f.", "de France"], ["Land m.", "du Canada"], ["Länder Pl.", "des États-Unis"]]),
    h("Zeit"),
    tb(["Präposition", "Bedeutung", "Beispiel"], [["depuis", "seit (Dauer, dauert an)", "J'habite ici depuis 2020."], ["il y a", "vor", "Il y a trois jours."], ["pendant", "während (Dauer)", "Pendant deux heures."], ["dans", "in (Zukunft)", "Dans une semaine."], ["en", "innerhalb von", "En une heure."], ["pour", "für (geplante Dauer)", "Je pars pour un mois."]]),
    warn("*depuis* + Präsens: Handlung dauert noch an → *J'apprends le français depuis un an.* (nicht passé composé!).")
  ]
});

// ---------- R: Nachschlagen ----------
D.add({ id: "r-avoir-etre", lv: "R", t: ["avoir, être, aller, faire", "avoir, être, aller, faire"], s: ["Die vier wichtigsten Verben in allen Zeiten.", "Les quatre verbes essentiels."], k: "conjugaison avoir etre aller faire konjugation tabelle",
  b: [
    tb(["", "avoir", "être", "aller", "faire"], [
      ["je", "ai", "suis", "vais", "fais"], ["tu", "as", "es", "vas", "fais"], ["il/elle", "a", "est", "va", "fait"], ["nous", "avons", "sommes", "allons", "faisons"], ["vous", "avez", "êtes", "allez", "faites"], ["ils/elles", "ont", "sont", "vont", "font"]
    ]),
    tb(["Zeit", "avoir", "être", "aller", "faire"], [
      ["imparfait", "j'avais", "j'étais", "j'allais", "je faisais"], ["Partizip", "eu", "été", "allé", "fait"], ["futur", "j'aurai", "je serai", "j'irai", "je ferai"], ["conditionnel", "j'aurais", "je serais", "j'irais", "je ferais"], ["subjonctif", "que j'aie", "que je sois", "que j'aille", "que je fasse"], ["impératif (tu)", "aie", "sois", "va", "fais"]
    ])
  ]
});

D.add({ id: "r-regelmaessig", lv: "R", t: ["Regelmäßige Verben", "Verbes réguliers"], s: ["-er, -ir, -re im Präsens, Partizip und Futur.", "Conjugaisons régulières."], k: "regelmaessige verben konjugation parler finir vendre er ir re endungen",
  b: [
    tb(["", "parler (-er)", "finir (-ir)", "vendre (-re)"], [["je", "parle", "finis", "vends"], ["tu", "parles", "finis", "vends"], ["il/elle", "parle", "finit", "vend"], ["nous", "parlons", "finissons", "vendons"], ["vous", "parlez", "finissez", "vendez"], ["ils/elles", "parlent", "finissent", "vendent"], ["Partizip", "parlé", "fini", "vendu"], ["futur", "parlerai", "finirai", "vendrai"], ["imparfait", "parlais", "finissais", "vendais"]]),
    h("Besonderheiten bei -er"),
    ul(["**manger:** nous mangeons (e bleibt)", "**commencer:** nous commençons (ç)", "**appeler:** j'appelle, nous appelons", "**acheter:** j'achète, nous achetons", "**payer:** je paie / je paye", "**préférer:** je préfère, nous préférons"])
  ]
});

D.add({ id: "r-unregelmaessig", lv: "R", t: ["Unregelmäßige Verben (Auswahl)", "Verbes irréguliers"], s: ["pouvoir, vouloir, devoir, savoir, prendre, venir, voir, dire.", "Présent et participe passé."], k: "unregelmaessige verben pouvoir vouloir devoir savoir prendre venir voir dire boire lire ecrire partir",
  b: [
    tb(["", "pouvoir", "vouloir", "devoir", "savoir"], [["je", "peux", "veux", "dois", "sais"], ["tu", "peux", "veux", "dois", "sais"], ["il", "peut", "veut", "doit", "sait"], ["nous", "pouvons", "voulons", "devons", "savons"], ["vous", "pouvez", "voulez", "devez", "savez"], ["ils", "peuvent", "veulent", "doivent", "savent"], ["Partizip", "pu", "voulu", "dû", "su"]]),
    tb(["", "prendre", "venir", "voir", "dire"], [["je", "prends", "viens", "vois", "dis"], ["nous", "prenons", "venons", "voyons", "disons"], ["vous", "prenez", "venez", "voyez", "dites"], ["ils", "prennent", "viennent", "voient", "disent"], ["Partizip", "pris", "venu", "vu", "dit"]]),
    tb(["Infinitiv", "je", "nous", "Partizip"], [["boire", "bois", "buvons", "bu"], ["lire", "lis", "lisons", "lu"], ["écrire", "écris", "écrivons", "écrit"], ["mettre", "mets", "mettons", "mis"], ["partir", "pars", "partons", "parti (être)"], ["sortir", "sors", "sortons", "sorti (être)"], ["ouvrir", "ouvre", "ouvrons", "ouvert"], ["connaître", "connais", "connaissons", "connu"], ["croire", "crois", "croyons", "cru"], ["recevoir", "reçois", "recevons", "reçu"]])
  ]
});

D.add({ id: "r-listen", lv: "R", t: ["Listen: Zahlen, Zeit, Farben, Wochentage", "Listes utiles"], s: ["Zahlen, Uhrzeit, Datum, Farben, Familie.", "Nombres, heure, dates."], k: "zahlen uhrzeit datum farben wochentage monate familie liste nombres couleurs",
  b: [
    voc("Zahlen 0–20", [["0 zéro", "null"], ["1 un", "eins"], ["2 deux", "zwei"], ["3 trois", "drei"], ["4 quatre", "vier"], ["5 cinq", "fünf"], ["6 six", "sechs"], ["7 sept", "sieben"], ["8 huit", "acht"], ["9 neuf", "neun"], ["10 dix", "zehn"], ["11 onze", "elf"], ["12 douze", "zwölf"], ["13 treize", "dreizehn"], ["14 quatorze", "vierzehn"], ["15 quinze", "fünfzehn"], ["16 seize", "sechzehn"], ["17 dix-sept", "siebzehn"], ["18 dix-huit", "achtzehn"], ["19 dix-neuf", "neunzehn"], ["20 vingt", "zwanzig"]]),
    voc("Jours et mois", [["lundi", "Montag"], ["mardi", "Dienstag"], ["mercredi", "Mittwoch"], ["jeudi", "Donnerstag"], ["vendredi", "Freitag"], ["samedi", "Samstag"], ["dimanche", "Sonntag"], ["janvier", "Januar"], ["février", "Februar"], ["mars", "März"], ["avril", "April"], ["mai", "Mai"], ["juin", "Juni"], ["juillet", "Juli"], ["août", "August"], ["septembre", "September"], ["octobre", "Oktober"], ["novembre", "November"], ["décembre", "Dezember"]]),
    voc("Couleurs", [["rouge", "rot"], ["bleu", "blau"], ["vert", "grün"], ["jaune", "gelb"], ["noir", "schwarz"], ["blanc / blanche", "weiß"], ["gris", "grau"], ["orange", "orange"], ["rose", "rosa"], ["violet", "violett"], ["marron", "braun"]]),
    voc("La famille", [["le père / la mère", "Vater / Mutter"], ["le frère / la sœur", "Bruder / Schwester"], ["le fils / la fille", "Sohn / Tochter"], ["le grand-père / la grand-mère", "Opa / Oma"], ["l'oncle / la tante", "Onkel / Tante"], ["le cousin / la cousine", "Cousin / Cousine"], ["le mari / la femme", "Ehemann / Ehefrau"]]),
    tb(["Uhrzeit", "Französisch"], [["8:00", "huit heures"], ["8:15", "huit heures et quart"], ["8:30", "huit heures et demie"], ["8:45", "neuf heures moins le quart"], ["12:00", "midi"], ["0:00", "minuit"]])
  ]
});

D.add({ id: "r-fehler", lv: "R", t: ["Typische Fehler für Deutschsprachige", "Erreurs fréquentes"], s: ["Falsche Freunde und typische Stolperfallen.", "Pièges classiques."], k: "fehler falsche freunde faux amis stolperfallen deutsche typische fehler",
  b: [
    tb(["Falsch (Deutsch gedacht)", "Richtig", "Hinweis"], [
      ["Je suis 30 ans.", "J'ai 30 ans.", "Alter mit avoir"],
      ["Je gehe in die Schule → Je vais dans l'école", "Je vais à l'école.", "à, nicht dans"],
      ["Ich habe Hunger → Je suis faim", "J'ai faim.", "avoir faim/soif/chaud/froid"],
      ["Ich mache ein Foto → Je fais un foto", "Je prends une photo.", "prendre"],
      ["Ich lerne Französisch seit einem Jahr → J'ai appris depuis", "J'apprends le français depuis un an.", "depuis + Präsens"],
      ["Je vais chez la maison.", "Je vais à la maison / chez moi.", "chez + Person"],
      ["Je préfère le fromage que le pain.", "… le fromage au pain.", "préférer … à"]
    ]),
    h("Falsche Freunde"),
    tb(["Französisch", "Bedeutet", "NICHT"], [["actuellement", "gegenwärtig", "tatsächlich (= en fait)"], ["la chance", "Glück", "Chance (= l'occasion)"], ["le car", "Reisebus", "Auto (= la voiture)"], ["demander", "fragen, bitten", "verlangen/dem Mann"], ["rester", "bleiben", "rasten"], ["la veste", "Sakko", "Weste (= le gilet)"], ["la lecture", "Lektüre", "Lektion (= la leçon)"], ["éventuellement", "gegebenenfalls", "eventuell (= peut-être)"], ["sensible", "empfindlich, spürbar", "vernünftig (= raisonnable)"]])
  ]
});

D.add({ id: "r-expressions", lv: "R", t: ["Redewendungen im Alltag (Liste)", "Expressions idiomatiques du quotidien (liste)"], s: ["Über 70 französische Ausdrücke aus dem Alltag – mit deutscher Entsprechung und Beispiel.", "Plus de 70 expressions françaises du quotidien – avec équivalent allemand et exemple."], k: "redewendungen redewendung ausdrücke idiome alltag umgangssprache lapin chat pain gâteau expressions idiomatiques quotidien familier locutions",
  b: [
    p("**Redewendungen** haben einen **übertragenen Sinn** – wörtlich übersetzt klingen sie komisch. Hier die französischen, die man **im Alltag wirklich hört**, nach Themen sortiert, mit deutscher Entsprechung und einem Beispielsatz. Über die Suche findest du sie auch mit einem Stichwort (z. B. „chat“, „pain“, „lapin“).", "Les **expressions idiomatiques** ont un **sens figuré** – traduites mot à mot, elles semblent étranges. Voici celles que l'on entend **vraiment au quotidien**, classées par thème, avec l'équivalent allemand et une phrase d'exemple. Avec la recherche, tu les trouves aussi par mot-clé (ex. « chat », « pain », « lapin »)."),
    tip("**So lernst du sie:** fünf pro Tag, laut gesprochen und in einem eigenen Satz. Viele Redewendungen kommen aus Küche, Tierwelt und Alltag – das Bild hilft beim Merken: „poser un lapin“ = ein Kaninchen hinstellen = jemanden versetzen.", "**Comment les apprendre :** cinq par jour, à voix haute et dans une phrase à toi. Beaucoup viennent de la cuisine, du monde animal et du quotidien – l'image aide à retenir : « poser un lapin » = jemanden versetzen."),
    h("Alltag & Umgangssprache", "Au quotidien"),
    tb(["Expression", "Deutsch", "Exemple"], [["**Ça roule.**", "Es läuft. / Alles bestens.", "— Ça va ? — Ça roule !"], ["**Ça marche.**", "Okay, abgemacht.", "— On se retrouve à 8 h ? — Ça marche."], ["**Bof.**", "Na ja. / Nicht besonders.", "Le film ? Bof."], ["**Tant pis.**", "Pech. / Dann eben nicht.", "Tant pis, on ira demain."], ["**Tant mieux.**", "Umso besser.", "Tu viens ? Tant mieux !"], ["**Chapeau !**", "Hut ab!", "Tu as réussi du premier coup ? Chapeau !"], ["**Bon courage !**", "Viel Kraft! (vor einer schweren Aufgabe)", "Bon courage pour ton examen !"], ["**Bonne continuation !**", "Weiterhin alles Gute!", "Merci pour votre aide, bonne continuation !"], ["**C'est pas mon truc.**", "Das ist nicht mein Ding.", "Le football, c'est pas mon truc."], ["**Mon œil !**", "Das glaubst du doch selbst nicht!", "Il a de la fièvre ? Mon œil !"], ["**Ras-le-bol !**", "Ich habe die Nase voll!", "J'en ai ras-le-bol de la pluie !"], ["**En avoir marre**", "genug haben, genervt sein", "J'en ai marre d'attendre."], ["**C'est du gâteau.**", "Das ist kinderleicht.", "Cet exercice ? C'est du gâteau !"], ["**Ce n'est pas la mer à boire.**", "Das ist halb so schlimm.", "Allez, ce n'est pas la mer à boire."], ["**Pas de quoi fouetter un chat.**", "Kein Grund zur Aufregung.", "Un petit retard, pas de quoi fouetter un chat."], ["**Ça ne mange pas de pain.**", "Das schadet nicht / kostet nichts.", "Essaie, ça ne mange pas de pain."], ["**Avoir la flemme**", "keine Lust haben, faul sein", "J'ai la flemme de cuisiner."], ["**Avoir la pêche**", "fit und gut gelaunt sein", "Ce matin, j'ai la pêche !"], ["**Avoir un coup de barre**", "plötzlich sehr müde werden", "À 15 h, j'ai toujours un coup de barre."], ["**Être crevé**", "todmüde sein", "Après le marché de Noël, je suis crevé."], ["**Faire la grasse matinée**", "ausschlafen", "Le dimanche, on fait la grasse matinée."], ["**Faire le pont**", "einen Brückentag nehmen", "Jeudi est férié : beaucoup de gens font le pont."], ["**Boulot, métro, dodo**", "der tägliche Trott", "Boulot, métro, dodo : je veux changer de vie."]]),
    h("Gefühle & Verhalten", "Sentiments et comportement"),
    tb(["Expression", "Deutsch", "Exemple"], [["**Avoir le cafard**", "traurig, niedergeschlagen sein", "Il pleut depuis une semaine, j'ai le cafard."], ["**Avoir un coup de foudre**", "sich auf den ersten Blick verlieben", "Ils ont eu un coup de foudre."], ["**Avoir le cœur sur la main**", "großzügig und herzensgut sein", "Marie a le cœur sur la main."], ["**Être dans la lune**", "mit den Gedanken woanders sein", "Tu m'écoutes ? Tu es dans la lune !"], ["**Poser un lapin à quelqu'un**", "jemanden versetzen", "Il m'a posé un lapin hier soir."], ["**Casser les pieds à quelqu'un**", "jemandem auf die Nerven gehen", "Arrête de me casser les pieds !"], ["**Faire la tête**", "schmollen", "Il fait la tête depuis ce matin."], ["**Mettre de l'huile sur le feu**", "Öl ins Feuer gießen", "Ne mets pas de l'huile sur le feu !"], ["**Mettre son grain de sel**", "seinen Senf dazugeben", "Il met toujours son grain de sel."], ["**S'occuper de ses oignons**", "sich um seinen eigenen Kram kümmern", "Occupe-toi de tes oignons !"], ["**Ne pas être dans son assiette**", "sich nicht wohlfühlen", "Je ne suis pas dans mon assiette aujourd'hui."], ["**Avoir le mal du pays**", "Heimweh haben", "À Noël, j'ai le mal du pays."], ["**Se mettre sur son trente-et-un**", "sich in Schale werfen", "Pour le réveillon, on se met sur son trente-et-un."], ["**Avoir la banane**", "strahlen, gute Laune haben", "Il a la banane : il a gagné !"], ["**Raconter des salades**", "Märchen erzählen", "Ne me raconte pas de salades."], ["**Avoir un poil dans la main**", "stinkfaul sein", "Il a un poil dans la main."], ["**Avoir la langue bien pendue**", "nicht auf den Mund gefallen sein", "Elle a la langue bien pendue."], ["**Donner sa langue au chat**", "beim Raten aufgeben", "Je donne ma langue au chat : c'est quoi ?"]]),
    h("Sprechen & Handeln", "Parler et agir"),
    tb(["Expression", "Deutsch", "Exemple"], [["**Tourner autour du pot**", "um den heißen Brei herumreden", "Dis-le franchement, ne tourne pas autour du pot."], ["**Appeler un chat un chat**", "das Kind beim Namen nennen", "Il faut appeler un chat un chat."], ["**Mettre les pieds dans le plat**", "ins Fettnäpfchen treten", "J'ai mis les pieds dans le plat."], ["**Chercher midi à quatorze heures**", "Schwierigkeiten suchen, wo keine sind", "Ne cherche pas midi à quatorze heures !"], ["**Passer du coq à l'âne**", "vom Hundertsten ins Tausendste kommen", "Il passe toujours du coq à l'âne."], ["**Revenons à nos moutons.**", "Kommen wir zur Sache zurück.", "Bon, revenons à nos moutons."], ["**Faire d'une pierre deux coups**", "zwei Fliegen mit einer Klappe schlagen", "Je fais d'une pierre deux coups : courses et poste."], ["**Se jeter à l'eau**", "ins kalte Wasser springen", "Allez, jette-toi à l'eau !"], ["**Mettre la main à la pâte**", "mit anpacken", "Tout le monde met la main à la pâte pour le repas."], ["**Mettre la charrue avant les bœufs**", "das Pferd von hinten aufzäumen", "Tu mets la charrue avant les bœufs."], ["**Avoir du pain sur la planche**", "viel Arbeit vor sich haben", "Avant Noël, j'ai du pain sur la planche."], ["**Le jeu en vaut la chandelle.**", "Es lohnt sich.", "Ça demande du temps, mais le jeu en vaut la chandelle."], ["**Avoir le bras long**", "gute Beziehungen haben", "Il a le bras long dans la région."], ["**Avoir du nez**", "den richtigen Riecher haben", "Tu as eu du nez d'acheter maintenant."], ["**Une fois n'est pas coutume.**", "Einmal ist keinmal.", "Une fois n'est pas coutume, je prends un dessert."], ["**Revenir bredouille**", "mit leeren Händen zurückkommen", "Les pêcheurs sont revenus bredouilles."], ["**Les carottes sont cuites.**", "Alles ist verloren. / Jetzt ist es aus.", "Le train est parti : les carottes sont cuites."], ["**C'est la fin des haricots.**", "Jetzt ist alles aus.", "Plus d'argent : c'est la fin des haricots."], ["**Être dans de beaux draps**", "in der Patsche sitzen", "On est dans de beaux draps !"], ["**Ça ne casse pas trois pattes à un canard.**", "Das ist nichts Besonderes.", "Ce film ne casse pas trois pattes à un canard."]]),
    h("Geld & Essen", "Argent et nourriture"),
    tb(["Expression", "Deutsch", "Exemple"], [["**Ça coûte les yeux de la tête.**", "Das kostet ein Vermögen.", "Ce manteau coûte les yeux de la tête."], ["**Être fauché comme les blés**", "völlig pleite sein", "En décembre, je suis fauché comme les blés."], ["**Avoir une faim de loup**", "Bärenhunger haben", "Après la marche, j'ai une faim de loup."], ["**Boire comme un trou**", "wie ein Loch trinken", "Il boit comme un trou."], ["**C'est moi qui régale.**", "Ich lade dich ein.", "Ce soir, c'est moi qui régale."]]),
    h("Tiere & Wetter", "Animaux et météo"),
    tb(["Expression", "Deutsch", "Exemple"], [["**Il pleut des cordes.**", "Es regnet in Strömen.", "Prends un parapluie : il pleut des cordes."], ["**Un temps de chien**", "Hundewetter", "Quel temps de chien aujourd'hui !"], ["**Un froid de canard**", "klirrende Kälte", "Il fait un froid de canard."], ["**Quand les poules auront des dents**", "niemals (wenn Schweine fliegen)", "Il rangera sa chambre quand les poules auront des dents."], ["**Être comme un poisson dans l'eau**", "sich pudelwohl fühlen", "À Paris, je suis comme un poisson dans l'eau."], ["**Avoir un chat dans la gorge**", "einen Frosch im Hals haben", "Excuse-moi, j'ai un chat dans la gorge."], ["**Quand le chat n'est pas là, les souris dansent.**", "Wenn die Katze aus dem Haus ist, tanzen die Mäuse.", "Les parents sont sortis : les souris dansent !"]]),
    warn("**Vorsicht:** Viele dieser Ausdrücke sind **familiär** (z. B. „J'en ai marre“, „Bof“, „crevé“). Unter Freunden normal – in einem Brief an die Behörde oder in einer Bewerbung wählst du die neutrale Form: „Je suis très fatigué“, „Je ne suis pas satisfait“.", "**Attention :** beaucoup de ces expressions sont **familières** (ex. « J'en ai marre », « Bof », « crevé »). Normal entre amis – dans une lettre à l'administration ou une candidature, choisis la forme neutre : « Je suis très fatigué », « Je ne suis pas satisfait ».")
  ],
  x: [
    xg("Was bedeutet das?", "Que signifie-t-elle ?", [
      mc(["« Poser un lapin à quelqu'un » =", "« Poser un lapin à quelqu'un » ="], ["jemanden versetzen", "jemandem ein Tier schenken", "jemanden einladen"], 0, "jemanden versetzen"),
      mc(["« Avoir la flemme » =", "« Avoir la flemme » ="], ["keine Lust haben", "Hunger haben", "Fieber haben"], 0, "keine Lust haben"),
      mc(["« C'est du gâteau » =", "« C'est du gâteau » ="], ["Das ist kinderleicht.", "Das ist süß.", "Das ist teuer."], 0, "Das ist kinderleicht."),
      mc(["« Il pleut des cordes » =", "« Il pleut des cordes » ="], ["Es regnet in Strömen.", "Es gibt Seile im Regen.", "Es regnet leicht."], 0, "Es regnet in Strömen."),
      mc(["« Avoir le cafard » =", "« Avoir le cafard » ="], ["traurig sein", "Insekten haben", "müde sein"], 0, "traurig sein"),
      mc(["« Mon œil ! » =", "« Mon œil ! » ="], ["Das glaubst du doch selbst nicht!", "Ich habe etwas im Auge.", "Schau mal!"], 0, "Das glaubst du doch selbst nicht!"),
      mc(["« Coûter les yeux de la tête » =", "« Coûter les yeux de la tête » ="], ["sehr teuer sein", "weh tun", "schön aussehen"], 0, "sehr teuer sein")
    ]),
    xg("Ausdruck ergänzen", "Compléter l'expression", [
      gc("Il m'a posé un ___ hier soir.", "lapin", "Redewendung."),
      gc("Ça roule ! Ça ___ !", "marche", "Redewendung."),
      gc("J'ai la ___ de cuisiner.", "flemme", "Redewendung."),
      gc("Il pleut des ___ .", "cordes", "Redewendung."),
      gc("Avoir un ___ dans la gorge.", "chat", "Redewendung."),
      gc("Il faut revenir à nos ___ .", "moutons", "Redewendung.")
    ])
  ] });
D.add({ id: "r-proverbes", lv: "R", t: ["Sprichwörter / Proverbes (Liste)", "Proverbes (liste)"], s: ["Über 30 französische Sprichwörter mit deutscher Entsprechung.", "Plus de 30 proverbes français avec équivalent allemand."], k: "sprichwörter sprichwort weisheit proverbes dictons sagesse chat échaudé loin des yeux mieux vaut tard que jamais",
  b: [
    p("**Proverbes** – französische Sprichwörter, die man im Alltag oft als Kommentar hört: „Eh oui, **mieux vaut tard que jamais** !“ Rechts steht die deutsche Entsprechung – sie ist nicht immer wörtlich gleich, aber sinngleich.", "**Proverbes** – que l'on entend souvent comme commentaire au quotidien : « Eh oui, **mieux vaut tard que jamais** ! » À droite, l'équivalent allemand – pas toujours mot à mot, mais de même sens."),
    h("Lernen & Mut", "Apprendre et oser"),
    tb(["Proverbe", "Deutsch (Entsprechung)"], [["**C'est en forgeant qu'on devient forgeron.**", "Übung macht den Meister."], ["**On n'a rien sans rien.**", "Ohne Fleiß kein Preis."], ["**Qui ne tente rien n'a rien.**", "Wer nicht wagt, der nicht gewinnt."], ["**Rien ne sert de courir, il faut partir à point.**", "Eile mit Weile."], ["**Tout vient à point à qui sait attendre.**", "Gut Ding will Weile haben."], ["**Mieux vaut tard que jamais.**", "Besser spät als nie."], ["**Petit à petit, l'oiseau fait son nid.**", "Mit Geduld und Zeit gelingt alles."], ["**L'erreur est humaine.**", "Irren ist menschlich."], ["**Il faut battre le fer tant qu'il est chaud.**", "Man muss das Eisen schmieden, solange es heiß ist."], ["**L'appétit vient en mangeant.**", "Der Appetit kommt beim Essen."], ["**La nuit porte conseil.**", "Eine Nacht darüber schlafen."], ["**Mieux vaut prévenir que guérir.**", "Vorbeugen ist besser als heilen."]]),
    h("Menschen & Leben", "Les gens et la vie"),
    tb(["Proverbe", "Deutsch (Entsprechung)"], [["**Les chiens ne font pas des chats.**", "Der Apfel fällt nicht weit vom Stamm."], ["**Chat échaudé craint l'eau froide.**", "Gebranntes Kind scheut das Feuer."], ["**Qui se ressemble s'assemble.**", "Gleich und gleich gesellt sich gern."], ["**Il n'est pire eau que l'eau qui dort.**", "Stille Wasser sind tief."], ["**L'habit ne fait pas le moine.**", "Der Schein trügt."], ["**Loin des yeux, loin du cœur.**", "Aus den Augen, aus dem Sinn."], ["**Rira bien qui rira le dernier.**", "Wer zuletzt lacht, lacht am besten."], ["**Un tiens vaut mieux que deux tu l'auras.**", "Ein Spatz in der Hand ist besser als die Taube auf dem Dach."], ["**Il n'y a pas de fumée sans feu.**", "Wo Rauch ist, ist auch Feuer."], ["**Pierre qui roule n'amasse pas mousse.**", "Wer rastet, der rostet. (bzw. Wer ständig wechselt, setzt nichts an.)"], ["**Les murs ont des oreilles.**", "Die Wände haben Ohren."], ["**Mauvaise herbe pousse toujours.**", "Unkraut vergeht nicht."], ["**Charité bien ordonnée commence par soi-même.**", "Jeder ist sich selbst der Nächste."], ["**L'argent ne fait pas le bonheur.**", "Geld allein macht nicht glücklich."], ["**Pas de nouvelles, bonnes nouvelles.**", "Keine Nachrichten sind gute Nachrichten."], ["**Tant va la cruche à l'eau qu'à la fin elle se brise.**", "Der Krug geht so lange zum Brunnen, bis er bricht."], ["**Dis-moi qui tu hantes, je te dirai qui tu es.**", "Sag mir, mit wem du gehst, und ich sage dir, wer du bist."], ["**La parole est d'argent, le silence est d'or.**", "Reden ist Silber, Schweigen ist Gold."], ["**Après la pluie, le beau temps.**", "Auf Regen folgt Sonnenschein."], ["**L'union fait la force.**", "Einigkeit macht stark."], ["**Les petits ruisseaux font les grandes rivières.**", "Kleinvieh macht auch Mist."], ["**Il ne faut pas vendre la peau de l'ours avant de l'avoir tué.**", "Man soll das Fell des Bären nicht verteilen, bevor er erlegt ist."]]),
    h("Jahreszeiten", "Saisons et fêtes"),
    tb(["Proverbe", "Deutsch (Entsprechung)"], [["**Noël au balcon, Pâques au tison.**", "Grüne Weihnachten, weiße Ostern."], ["**En avril, ne te découvre pas d'un fil.**", "Im April legt man den Pullover nicht zu früh ab."], ["**À chaque jour suffit sa peine.**", "Jeder Tag hat seine eigene Plage."]]),
    tip("**Aussprache-Tipp:** Viele Proverbes reimen sich oder haben einen Rhythmus („Tant va la cruche à l'eau …“). Sprich sie laut mit – so üben Aussprache und Wortschatz zugleich.", "**Astuce de prononciation :** beaucoup de proverbes riment ou ont un rythme (« Tant va la cruche à l'eau … »). Dis-les à voix haute – tu travailles prononciation et vocabulaire en même temps.")
  ],
  x: [
    xg("Proverbe ergänzen", "Compléter le proverbe", [
      gc("Mieux vaut tard que ___ .", "jamais", "Proverbe."),
      gc("L'union fait la ___ .", "force", "Proverbe."),
      gc("Qui ne tente rien n'a ___ .", "rien", "Proverbe."),
      gc("Loin des yeux, loin du ___ .", "cœur", "Proverbe."),
      gc("Après la pluie, le beau ___ .", "temps", "Proverbe."),
      gc("L'habit ne fait pas le ___ .", "moine", "Proverbe.")
    ]),
    xg("Welches Sprichwort passt?", "Quel proverbe convient ?", [
      mc(["Du übst jeden Tag Französisch und wirst besser. Welches Proverbe passt?", "Tu t'exerces chaque jour et tu progresses. Quel proverbe convient ?"], ["C'est en forgeant qu'on devient forgeron.", "Les murs ont des oreilles.", "Noël au balcon, Pâques au tison."], 0, "C'est en forgeant qu'on devient forgeron."),
      mc(["Der Sohn ist wie sein Vater. Welches Proverbe passt?", "Le fils ressemble à son père. Quel proverbe convient ?"], ["Les chiens ne font pas des chats.", "L'erreur est humaine.", "Après la pluie, le beau temps."], 0, "Les chiens ne font pas des chats."),
      mc(["Jemand schweigt – aber er denkt viel. Welches Proverbe passt?", "Quelqu'un se tait – mais il pense beaucoup. Quel proverbe convient ?"], ["Il n'est pire eau que l'eau qui dort.", "Mieux vaut tard que jamais.", "L'appétit vient en mangeant."], 0, "Il n'est pire eau que l'eau qui dort.")
    ])
  ] });
})();
