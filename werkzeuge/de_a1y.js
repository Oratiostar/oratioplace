(function(){var E=window.EN;if(!E)return;E.addFr({"x6v1fj":"Pluriel de « der Apfel » ?","nsv4aq":"Le verbe est en tête, on répond par oui ou non.","1veqwdh":"mir ist schlecht = j'ai la nausée.","1tmjtwy":"Die Jacke ist mir zu klein. Ich brauche sie eine Nummer ___ . (groß, comparatif)","zqf7nv":"Que dit-on quand on a fait un faux numéro ?","1teqh5d":"falsch verbunden = faux numéro."});E.add({"x6v1fj":"Plural of 'der Apfel'?","nsv4aq":"The verb comes first; you answer yes or no.","1veqwdh":"mir ist schlecht = I feel sick.","1tmjtwy":"Die Jacke ist mir zu klein. Ich brauche sie eine Nummer ___ . (groß, comparative)","zqf7nv":"What do you say when you have dialled the wrong number?","1teqh5d":"falsch verbunden = wrong number."});})();
// Deutschkurs A1 – Vertiefung Teil 2
(function(){
var D = DE, mc = D.mc, gap = D.gap, gn = D.gn, ord = D.ord, mat = D.mat, xg = D.xg, tf = D.tf, voc = D.voc;

D.extend("a1-aussprache", {
  b: [
    D.lz([["alle Buchstaben und Laute sicher aussprechen", "prononcer sûrement toutes les lettres et sons"], ["ä, ö, ü, ei, ie, eu, ch, sch richtig lesen", "lire correctement ä, ö, ü, ei, ie, eu, ch, sch"], ["deinen Namen buchstabieren", "épeler ton nom"], ["Wörter am Telefon klar sagen", "dire des mots clairement au téléphone"]]),
    D.fehler(["Typische Fehler: Aussprache", "Erreurs fréquentes : prononciation"], [
      ["**Ich** mit hartem ch wie in „Bach“ (hinten im Hals)", "**Ich** mit weichem ch (Zunge vorne am Gaumen)", "Das ch nach i, e, ä, ö, ü ist weich: ich, Licht, Mädchen."],
      ["**Stadt** wie „stat“", "**Stadt** wie „schtat“", "st und sp am Wortanfang: „scht“, „schp“: Stadt, Sport."],
      ["**Tag** am Ende mit weichem g", "**Tag** mit hartem Auslaut („tak“)", "Am Wortende ist b, d, g hart: Tag = „tak“, Bad = „bat“."],
      ["**Zeit** wie „seit“", "**Zeit** mit „ts“", "Das z klingt immer wie „ts“: Zeit, Zahl, Zug."],
      ["**Vogel** wie „vogel“ mit v", "**Vogel** mit f-Laut", "v wird in deutschen Wörtern oft wie f gesprochen: Vater, viel, Vogel."]
    ]),
    D.box("Redemittel: Wenn du etwas nicht verstehst", ["**Wie bitte?** – Pardon ?", "**Können Sie das bitte wiederholen?** – Pouvez-vous répéter ?", "**Langsamer, bitte.** – Plus lentement, s'il vous plaît.", "**Wie schreibt man das?** – Comment ça s'écrit ?", "**Können Sie das buchstabieren?** – Pouvez-vous l'épeler ?"])
  ],
  x: [
    xg("Hören und schreiben", "Écouter et écrire", [
      D.diktat("Ich heiße Anna und wohne in München.", "Großschreibung: Anna, München."),
      D.diktat("Das Mädchen trinkt Tee.", "ä und ch."),
      D.hoer("Mein Name ist Schmidt. S-C-H-M-I-D-T.", "Wie schreibt man den Namen?", ["Schmid", "Schmidt", "Schmitt"], 1, "S-C-H-M-I-D-T."),
      D.sort(["Laut wie „scht / schp“", "Laut wie „s“"], [["Stadt", 0], ["Sport", 0], ["Straße", 0], ["Sonne", 1], ["Sand", 1], ["Salz", 1]], "Am Wortanfang: st/sp = scht/schp; sonst s (Sonne = weiches s)."),
      mc("Welches Wort hat ein weiches ch?", ["ich", "Buch", "Bach", "noch"], 0, "Nach i: weiches ch."),
      mc("Wie spricht man „z“ in „Zeit“?", ["ts", "s", "sch", "k"], 0, "ts.")
    ])
  ]
});

D.extend("a1-vorstellen", {
  b: [
    D.lz([["dich und andere vorstellen", "te présenter et présenter les autres"], ["nach Name, Herkunft, Wohnort, Beruf und Alter fragen", "demander nom, origine, domicile, profession et âge"], ["zwischen „du“ und „Sie“ wählen", "choisir entre « du » et « Sie »"], ["eine kurze Selbstvorstellung sprechen", "faire une courte présentation"]]),
    D.box("Redemittel: Smalltalk am Anfang", ["**Freut mich, Sie kennenzulernen.** – Enchanté de faire votre connaissance.", "**Woher kommen Sie?** – **Ich komme aus …** – D'où venez-vous ?", "**Was machen Sie beruflich?** – **Ich bin …** (ohne Artikel!) – Que faites-vous ?", "**Wie lange sind Sie schon in München?** – Depuis combien de temps êtes-vous à Munich ?", "**Und Sie?** – Et vous ?"]),
    D.fehler(["Typische Fehler: Vorstellen", "Erreurs fréquentes : se présenter"], [
      ["Ich **habe** 34 Jahre.", "Ich **bin** 34 Jahre alt.", "Im Deutschen: sein, nicht haben."],
      ["Ich bin **ein** Elektroniker.", "Ich bin Elektroniker.", "Berufe stehen ohne Artikel: Ich bin Lehrerin, ich bin Arzt."],
      ["Ich **heisse** Oratio.", "Ich **heiße** Oratio.", "Nach langem Vokal und Doppellaut steht ß: heißen, groß, Straße."],
      ["Wie **ist** du?", "Wie **heißt** du?", "Nach dem Namen fragt man mit „heißen“, nicht mit „sein“."]
    ]),
    voc("Mehr zum Vorstellen", [["der Familienname / der Vorname", "le nom de famille / le prénom"], ["die Staatsangehörigkeit", "la nationalité"], ["der Beruf / berufstätig", "la profession / actif"], ["verheiratet / ledig / geschieden", "marié / célibataire / divorcé"], ["die Muttersprache", "la langue maternelle"], ["das Hobby, die Hobbys", "le loisir"], ["die Heimat", "le pays d'origine"], ["kennenlernen", "faire connaissance"]])
  ],
  x: [
    xg("Hören und sprechen", "Écouter et parler", [
      D.hoer("Ich heiße Marta, ich bin vierundzwanzig Jahre alt und komme aus Polen.", "Woher kommt Marta?", ["aus Polen", "aus Spanien", "aus Italien"], 0, "Polen."),
      D.hoer("Guten Tag, mein Name ist Weber. Ich bin Lehrer und wohne in Passau.", "Was ist Herr Weber von Beruf?", ["Arzt", "Lehrer", "Student"], 1, "Lehrer."),
      D.diktat("Freut mich, Sie kennenzulernen.", "kennenzulernen – zusammen geschrieben mit zu."),
      D.sort(["Frage", "Antwort"], [["Woher kommst du?", 0], ["Wie alt bist du?", 0], ["Was machst du?", 0], ["Aus Frankreich.", 1], ["Ich bin 34.", 1], ["Ich bin Elektroniker.", 1]], "Fragen oder Antworten."),
      mc("Welche Anrede passt bei einem Chef, den du nicht kennst?", ["Sie", "du", "ihr", "wir"], 0, "Formell: Sie."),
      gn("Ich ___ aus Paris. (kommen)", "komme", "ich komme.")
    ])
  ]
});

D.extend("a1-zahlen", {
  b: [
    D.lz([["Zahlen bis 1000 lesen und sagen", "lire et dire les nombres jusqu'à 1000"], ["die Uhrzeit offiziell und informell sagen", "dire l'heure officiellement et familièrement"], ["Datum und Geburtsdatum nennen", "dire la date et la date de naissance"], ["Telefonnummern und Preise verstehen", "comprendre numéros de téléphone et prix"]]),
    D.fehler(["Typische Fehler: Zahlen und Zeit", "Erreurs fréquentes : nombres et heure"], [
      ["**dreiundzwanzig** = 32", "**dreiundzwanzig** = 23", "Im Deutschen liest man erst die **Einer**, dann die Zehner: 23 = drei-und-zwanzig."],
      ["Es ist **halb drei** = 3:30.", "**halb drei** = 2:30", "„halb“ bezieht sich auf die **nächste** Stunde: halb drei = eine halbe Stunde vor drei."],
      ["**Im** 6. Mai habe ich Geburtstag.", "**Am** 6. Mai / **im** Mai", "Datum: am + Tag; Monat: im + Monat."],
      ["Der Termin ist **in** Montag.", "Der Termin ist **am** Montag.", "Wochentage: am Montag."],
      ["Es ist **zwanzig nach** Viertel.", "Es ist **Viertel nach** drei.", "Viertel nach / vor ohne zusätzliche Minuten."]
    ]),
    D.box("Redemittel: Uhrzeit und Termin", ["**Wie spät ist es?** / **Wie viel Uhr ist es?** – Quelle heure est-il ?", "**Um wie viel Uhr …?** – À quelle heure … ?", "**Um Viertel nach drei.** – À trois heures et quart.", "**Von neun bis fünf.** – De neuf à cinq.", "**Wann hast du Geburtstag?** – **Am 6. November.** – Quand est ton anniversaire ?"])
  ],
  x: [
    xg("Hören: Zahlen und Zeit", "Écouter : nombres et heure", [
      D.hoer("Es ist Viertel nach drei.", "Wie spät ist es?", ["3.15 Uhr", "3.45 Uhr", "2.15 Uhr"], 0, "Viertel nach drei = 3.15."),
      D.hoer("Der Kurs beginnt um halb neun.", "Wann beginnt der Kurs?", ["8.30 Uhr", "9.30 Uhr", "9.00 Uhr"], 0, "halb neun = 8.30."),
      D.hoer("Meine Telefonnummer ist null eins fünf eins, vier sieben acht neun.", "Wie beginnt die Nummer?", ["0151", "0511", "0115"], 0, "null eins fünf eins."),
      D.diktat("Ich habe am sechsten November Geburtstag.", "am sechsten November."),
      D.sort(["offiziell", "umgangssprachlich"], [["fünfzehn Uhr dreißig", 0], ["achtzehn Uhr", 0], ["dreizehn Uhr fünfzehn", 0], ["halb vier", 1], ["Viertel nach sechs", 1], ["fünf vor zwölf", 1]], "24-Stunden-Zeit = offiziell."),
      gn("Der Zug fährt um 14.45 Uhr, also Viertel ___ drei. (vor oder nach?)", "vor", "14.45 = Viertel vor drei.")
    ])
  ]
});

D.extend("a1-artikel", {
  b: [
    D.lz([["das Genus (der, die, das) mit Hilfen erraten", "deviner le genre grâce à des indices"], ["den Plural bilden", "former le pluriel"], ["den bestimmten und unbestimmten Artikel richtig verwenden", "employer correctement l'article défini et indéfini"], ["Nomen immer mit Artikel lernen", "toujours apprendre les noms avec l'article"]]),
    D.fehler(["Typische Fehler: Artikel und Plural", "Erreurs fréquentes : article et pluriel"], [
      ["**der** Mädchen, **der** Auto", "**das** Mädchen, **das** Auto", "Verkleinerungen auf -chen/-lein und viele Fremdwörter sind sächlich."],
      ["**die** Problem, **der** Sonne", "**das** Problem, **die** Sonne", "Wörter auf -e sind meist feminin; -ung, -heit, -keit, -tion immer feminin."],
      ["zwei **Kind**", "zwei **Kinder**", "Plural ist nicht vorhersagbar: Kind – Kinder. Immer mit Plural lernen."],
      ["Ich habe **ein** Brüder.", "Ich habe **Brüder** / **zwei** Brüder.", "Im Plural gibt es keinen unbestimmten Artikel."],
      ["**der** Frau", "**die** Frau", "Den Artikel immer mit dem Nomen lernen: die Frau, der Mann, das Kind."]
    ]),
    voc("Mehr Nomen für den Alltag", [["der Schlüssel, die Schlüssel", "la clé"], ["das Handy, die Handys", "le portable"], ["die Tasche, die Taschen", "le sac"], ["der Ausweis, die Ausweise", "la pièce d'identité"], ["das Geld (nur Singular)", "l'argent"], ["der Freund, die Freunde", "l'ami"], ["die Uhr, die Uhren", "la montre / l'horloge"], ["das Fenster, die Fenster", "la fenêtre"]])
  ],
  x: [
    xg("Artikel hören und sortieren", "Entendre et trier les articles", [
      D.sort(["der", "die", "das"], [["der Tisch", 0], ["der Computer", 0], ["die Lampe", 1], ["die Zeitung", 1], ["das Fenster", 2], ["das Mädchen", 2]], "Bei Nomen den Artikel dazulernen."),
      D.hoer("Das Kind spielt im Garten.", "Welcher Artikel steht bei „Kind“?", ["der", "die", "das"], 2, "das Kind."),
      D.diktat("Die Katze schläft auf dem Sofa.", "die Katze – dem Sofa."),
      mc("Welche Endung ist fast immer feminin?", ["-ung", "-er", "-chen", "-ling"], 0, "-ung → die."),
      mc("Plural von „der Apfel“?", ["die Äpfel", "die Apfels", "die Äpfeln", "die Apfel"], 0, "Apfel → Äpfel."),
      gn("Ich habe zwei ___ . (Bruder, Plural)", "Brüder", "Bruder → Brüder.")
    ])
  ]
});

D.extend("a1-praesens", {
  b: [
    D.lz([["regelmäßige Verben in allen Personen konjugieren", "conjuguer les verbes réguliers à toutes les personnes"], ["die Verben sein und haben sicher verwenden", "employer sûrement sein et haben"], ["Vokalwechsel (fahren, lesen, sehen) erkennen", "reconnaître le changement de voyelle"], ["über Alltag und Hobbys sprechen", "parler du quotidien et des loisirs"]]),
    D.fehler(["Typische Fehler: Präsens", "Erreurs fréquentes : présent"], [
      ["Ich **bist** müde.", "Ich **bin** müde.", "sein: ich bin, du bist, er ist, wir sind, ihr seid, sie sind."],
      ["Er **fahrt** nach Berlin.", "Er **fährt** nach Berlin.", "fahren: du fährst, er fährt (a → ä)."],
      ["Du **lesst** ein Buch.", "Du **liest** ein Buch.", "lesen: e → ie bei du und er/sie/es."],
      ["Wir **sind** Hunger.", "Wir **haben** Hunger.", "Hunger, Durst, Angst haben – nicht sein."],
      ["Ich **mache** Deutsch.", "Ich **lerne** Deutsch.", "Sprachen lernt man: Deutsch lernen / sprechen."]
    ]),
    D.box("Redemittel: Über den Tag und Hobbys sprechen", ["**Was machst du am Wochenende?** – Que fais-tu le week-end ?", "**Ich spiele gern Fußball.** – J'aime jouer au foot.", "**Ich lese oft / manchmal / nie.** – Je lis souvent / parfois / jamais.", "**Das macht mir Spaß.** – Ça me plaît.", "**Hast du ein Hobby?** – As-tu un loisir ?"])
  ],
  x: [
    xg("Verben hören und anwenden", "Entendre et utiliser les verbes", [
      D.hoer("Sie fährt jeden Tag mit dem Fahrrad zur Arbeit.", "Wie kommt sie zur Arbeit?", ["mit dem Fahrrad", "mit dem Bus", "zu Fuß"], 0, "Fahrrad."),
      D.diktat("Er liest jeden Abend ein Buch.", "er liest (e → ie)."),
      D.sort(["regelmäßige Verben", "Verben mit Vokalwechsel"], [["wohnen", 0], ["spielen", 0], ["machen", 0], ["fahren", 1], ["lesen", 1], ["sehen", 1]], "Vokalwechsel bei du und er/sie/es."),
      gn("Du ___ gut Deutsch. (sprechen)", "sprichst", "sprechen: du sprichst."),
      gn("Er ___ das Buch. (lesen)", "liest", "lesen: er liest."),
      mc("Welche Form ist richtig?", ["Wir fahren nach München.", "Wir fährt nach München.", "Wir fahrt nach München.", "Wir fahre nach München."], 0, "wir fahren.")
    ])
  ]
});

D.extend("a1-satz", {
  b: [
    D.lz([["Aussagesätze mit dem Verb an Position 2 bilden", "former des phrases avec le verbe en 2ᵉ position"], ["Ja/Nein-Fragen und W-Fragen stellen", "poser des questions fermées et ouvertes"], ["mit nicht und kein verneinen", "nier avec nicht et kein"], ["Sätze mit und, aber, oder, denn verbinden", "relier des phrases avec und, aber, oder, denn"]]),
    D.fehler(["Typische Fehler: Wortstellung", "Erreurs fréquentes : ordre des mots"], [
      ["Heute **ich gehe** ins Kino.", "Heute **gehe ich** ins Kino.", "Das Verb steht immer an Position 2 – auch wenn ein anderes Satzglied vorn steht."],
      ["Ich habe **nicht** ein Auto.", "Ich habe **kein** Auto.", "Vor einem Nomen ohne Artikel oder mit „ein“: kein."],
      ["Ich **nicht** gehe.", "Ich gehe **nicht**.", "nicht steht meist am Ende (oder vor dem Prädikatsteil)."],
      ["**Wo du wohnst?**", "**Wo wohnst du?**", "W-Frage: W-Wort – Verb – Subjekt."],
      ["Ich lerne Deutsch, **weil ich** möchte arbeiten.", "… **weil ich arbeiten möchte.**", "Nach weil steht das Verb am Ende."]
    ]),
    voc("Mehr Wörter zum Satzbau", [["der Satz / das Wort", "la phrase / le mot"], ["das Verb / das Subjekt", "le verbe / le sujet"], ["die Frage / die Antwort", "la question / la réponse"], ["der Fragesatz", "la phrase interrogative"], ["die Verneinung", "la négation"], ["das Satzzeichen", "le signe de ponctuation"], ["der Punkt / das Komma", "le point / la virgule"], ["das Fragezeichen", "le point d'interrogation"]])
  ],
  x: [
    xg("Satzbau trainieren", "S'entraîner à la syntaxe", [
      D.sort(["Aussage", "Frage"], [["Ich wohne in München.", 0], ["Sie kommt aus Italien.", 0], ["Heute regnet es.", 0], ["Wohnst du in München?", 1], ["Woher kommt sie?", 1], ["Regnet es heute?", 1]], "Aussage: Punkt; Frage: Fragezeichen."),
      ord(["Morgen", "fahre", "ich", "nach", "Berlin", "."], "Morgen fahre ich nach Berlin .", "Verb an Position 2."),
      ord(["Warum", "lernst", "du", "Deutsch", "?"], "Warum lernst du Deutsch ?", "W-Frage."),
      ord(["Ich", "habe", "kein", "Auto", "."], "Ich habe kein Auto .", "kein + Nomen."),
      D.diktat("Ich bin müde, aber ich arbeite noch.", "aber: Komma davor."),
      D.hoer("Wohnst du in München?", "Welche Frage ist das?", ["Ja/Nein-Frage", "W-Frage", "Aussage"], 0, "Das Verb steht am Anfang, die Antwort ist ja oder nein.")
    ])
  ]
});

D.extend("a1-akkusativ", {
  b: [
    D.lz([["den Akkusativ nach Verben wie haben, kaufen, sehen erkennen", "reconnaître l'accusatif après haben, kaufen, sehen"], ["den Artikel im Akkusativ ändern (der → den)", "modifier l'article à l'accusatif (der → den)"], ["Pronomen im Akkusativ (mich, dich, ihn …)", "pronoms à l'accusatif (mich, dich, ihn …)"], ["Präpositionen mit Akkusativ (für, ohne, durch)", "prépositions + accusatif (für, ohne, durch)"]]),
    D.fehler(["Typische Fehler: Akkusativ", "Erreurs fréquentes : accusatif"], [
      ["Ich sehe **der** Mann.", "Ich sehe **den** Mann.", "Nur **maskulin** ändert sich: der → den, ein → einen."],
      ["Ich habe **ein** Hund.", "Ich habe **einen** Hund.", "einen Hund, eine Katze, ein Kind."],
      ["Ich sehe **er** im Park.", "Ich sehe **ihn** im Park.", "Akkusativ: ihn (er), sie (sie), es (es)."],
      ["Das Geschenk ist für **ich**.", "Das Geschenk ist für **mich**.", "für + Akkusativ: für mich, für dich."],
      ["Ich besuche **meine** Freund.", "Ich besuche **meinen** Freund.", "Possessivartikel verhalten sich wie „ein“: meinen im Akkusativ maskulin."]
    ]),
    D.box("Redemittel: Etwas bekommen oder kaufen", ["**Ich nehme den Kaffee.** – Je prends le café.", "**Ich brauche einen Stift.** – J'ai besoin d'un stylo.", "**Haben Sie einen Tisch für zwei?** – Avez-vous une table pour deux ?", "**Ich suche meinen Schlüssel.** – Je cherche ma clé.", "**Ich sehe ihn nicht.** – Je ne le vois pas."])
  ],
  x: [
    xg("Akkusativ hören und üben", "Entendre et pratiquer l'accusatif", [
      D.hoer("Ich kaufe einen Tisch, eine Lampe und ein Regal.", "Was kauft die Person nicht?", ["einen Stuhl", "eine Lampe", "ein Regal"], 0, "Einen Stuhl."),
      D.diktat("Ich brauche einen neuen Rucksack.", "einen + neuen."),
      D.sort(["Nominativ (Subjekt)", "Akkusativ (Objekt)"], [["der Mann", 0], ["der Lehrer", 0], ["den Mann", 1], ["einen Hund", 1], ["ein Hund", 0], ["meinen Bruder", 1]], "Nur maskulin ändert sich."),
      gn("Ich sehe ___ Mann. (der)", "den", "Maskulin Akkusativ: den."),
      gn("Möchtest du ___ Kaffee? (ein)", "einen", "Kaffee ist maskulin → einen."),
      mc("Welcher Satz ist richtig?", ["Ich kaufe einen Apfel.", "Ich kaufe ein Apfel.", "Ich kaufe eine Apfel.", "Ich kaufe der Apfel."], 0, "der Apfel → einen Apfel.")
    ])
  ]
});

D.extend("a1-possessiv", {
  b: [
    D.lz([["Familienmitglieder benennen", "nommer les membres de la famille"], ["mein, dein, sein, ihr … richtig verwenden", "employer correctement mein, dein, sein, ihr …"], ["über Familie und Freunde sprechen", "parler de la famille et des amis"], ["einen Stammbaum beschreiben", "décrire un arbre généalogique"]]),
    D.fehler(["Typische Fehler: Possessivartikel", "Erreurs fréquentes : possessifs"], [
      ["Das ist Anna. **Seine** Mutter heißt Eva.", "Das ist Anna. **Ihre** Mutter heißt Eva.", "sein = von einem Mann / einem Ding; ihr = von einer Frau."],
      ["Ich liebe **mein** Mutter.", "Ich liebe **meine** Mutter.", "Feminin und Plural: meine, deine, seine …"],
      ["**Er** Auto ist neu.", "**Sein** Auto ist neu.", "Ein Possessivartikel, kein Personalpronomen."],
      ["Das ist **mein** Schwester.", "Das ist **meine** Schwester.", "Die Endung richtet sich nach dem **besessenen** Nomen."]
    ]),
    D.box("Redemittel: Über die Familie sprechen", ["**Ich habe zwei Geschwister.** – J'ai deux frères et sœurs.", "**Meine Schwester ist älter als ich.** – Ma sœur est plus âgée que moi.", "**Das sind meine Freunde.** – Ce sont mes amis.", "**Wie heißt dein Bruder?** – Comment s'appelle ton frère ?", "**Hast du Kinder?** – As-tu des enfants ?"])
  ],
  x: [
    xg("Familie hören und sortieren", "Écouter et trier la famille", [
      D.hoer("Das ist meine Schwester Lisa. Sie ist zwanzig und studiert in Wien.", "Was macht Lisa?", ["Sie studiert.", "Sie arbeitet.", "Sie kocht."], 0, "Studiert in Wien."),
      D.sort(["männlich", "weiblich"], [["der Vater", 0], ["der Bruder", 0], ["der Opa", 0], ["die Mutter", 1], ["die Schwester", 1], ["die Oma", 1]], "Maskulin / feminin."),
      D.diktat("Meine Eltern wohnen in einem kleinen Haus.", "meine (Plural), einem kleinen."),
      gn("Das ist ___ Bruder. (von mir)", "mein", "mein Bruder."),
      gn("Das sind ___ Eltern. (von mir, Plural)", "meine", "meine Eltern."),
      gn("Anna liebt ___ Mann. (von ihr)", "ihren", "ihren Mann (Akkusativ, maskulin).")
    ])
  ]
});

D.extend("a1-modal", {
  b: [
    D.lz([["können, müssen, wollen, dürfen, sollen, mögen konjugieren", "conjuguer können, müssen, wollen, dürfen, sollen, mögen"], ["Sätze mit Modalverb und Infinitiv am Ende bilden", "former des phrases avec modal et infinitif à la fin"], ["höfliche Wünsche mit „möchte“ sagen", "exprimer poliment des souhaits avec « möchte »"], ["Verbote und Erlaubnisse verstehen", "comprendre interdictions et autorisations"]]),
    D.fehler(["Typische Fehler: Modalverben", "Erreurs fréquentes : verbes modaux"], [
      ["Ich **kann** Deutsch **zu sprechen**.", "Ich **kann** Deutsch **sprechen**.", "Nach Modalverben steht der Infinitiv ohne „zu“."],
      ["Ich **muss gehen** jetzt.", "Ich **muss** jetzt **gehen**.", "Der Infinitiv steht am Satzende."],
      ["Er **kannt** schwimmen.", "Er **kann** schwimmen.", "ich / er / sie / es haben keine Endung: ich kann, er kann."],
      ["Du **musst nicht** rauchen. (Verbot gemeint)", "Du **darfst nicht** rauchen.", "nicht dürfen = verboten; nicht müssen = nicht nötig."],
      ["Ich **möchte** gern **ein** Kaffee.", "Ich **möchte** einen Kaffee.", "Akkusativ nach möchte: einen Kaffee."]
    ]),
    D.box("Redemittel: Wünsche, Bitten, Erlaubnis", ["**Ich möchte einen Termin.** – Je voudrais un rendez-vous.", "**Kann ich bitte bezahlen?** – Puis-je payer ?", "**Darf ich hier sitzen?** – Puis-je m'asseoir ici ?", "**Hier darf man nicht rauchen.** – Il est interdit de fumer ici.", "**Sie müssen hier unterschreiben.** – Vous devez signer ici."])
  ],
  x: [
    xg("Modalverben hören und anwenden", "Entendre et utiliser les modaux", [
      D.hoer("Hier dürfen Sie nicht parken. Bitte fahren Sie weiter.", "Was ist hier verboten?", ["parken", "fahren", "gehen"], 0, "Parken."),
      D.diktat("Ich möchte bitte einen Kaffee trinken.", "Infinitiv am Ende."),
      D.sort(["Erlaubnis / Fähigkeit", "Pflicht / Verbot"], [["Ich kann schwimmen.", 0], ["Du darfst hier sitzen.", 0], ["Wir können kommen.", 0], ["Ich muss arbeiten.", 1], ["Du darfst nicht rauchen.", 1], ["Sie müssen warten.", 1]], "Fähigkeit/Erlaubnis oder Pflicht/Verbot."),
      gn("Du ___ nicht rauchen. (verboten, dürfen)", "darfst", "du darfst nicht."),
      gn("Ich ___ Deutsch lernen. (müssen)", "muss", "ich muss."),
      ord(["Ich", "möchte", "einen", "Tee", "trinken", "."], "Ich möchte einen Tee trinken .", "Infinitiv am Ende.")
    ])
  ]
});

D.extend("a1-trennbar", {
  b: [
    D.lz([["trennbare Verben erkennen und richtig trennen", "reconnaître et séparer correctement les verbes séparables"], ["den Tagesablauf mit trennbaren Verben beschreiben", "décrire la journée avec des verbes séparables"], ["trennbare Verben mit Modalverb verwenden", "employer des verbes séparables avec un modal"], ["das Perfekt-Partizip (aufgestanden) erkennen", "reconnaître le participe passé (aufgestanden)"]]),
    D.fehler(["Typische Fehler: Trennbare Verben", "Erreurs fréquentes : verbes séparables"], [
      ["Ich **aufstehe** um sieben.", "Ich **stehe** um sieben **auf**.", "Das Präfix steht am Ende des Satzes."],
      ["Ich will früh **aufsteht**.", "Ich will früh **aufstehen**.", "Mit Modalverb: Verb zusammen im Infinitiv am Ende."],
      ["Wir **kaufen** morgen **einkaufen**.", "Wir **kaufen** morgen **ein**.", "einkaufen → Ich kaufe ein."],
      ["Der Zug **ankommt** um 8 Uhr.", "Der Zug **kommt** um 8 Uhr **an**.", "ankommen: kommt … an."]
    ]),
    D.box("Redemittel: Tagesablauf", ["**Ich stehe um sieben Uhr auf.** – Je me lève à sept heures.", "**Dann frühstücke ich und fahre zur Arbeit.** – Ensuite je prends mon petit-déjeuner et vais au travail.", "**Nach der Arbeit kaufe ich ein.** – Après le travail, je fais les courses.", "**Abends sehe ich fern.** – Le soir, je regarde la télé.", "**Um elf Uhr gehe ich ins Bett.** – À onze heures, je vais me coucher."])
  ],
  x: [
    xg("Trennbar hören und sortieren", "Entendre et trier les séparables", [
      D.hoer("Ich stehe um sechs Uhr auf und mache das Frühstück.", "Wann steht die Person auf?", ["um sechs Uhr", "um sieben Uhr", "um acht Uhr"], 0, "Sechs Uhr."),
      D.diktat("Ich rufe dich heute Abend an.", "anrufen: rufe … an."),
      D.sort(["trennbar", "nicht trennbar"], [["aufstehen", 0], ["einkaufen", 0], ["anrufen", 0], ["besuchen", 1], ["verstehen", 1], ["bekommen", 1]], "Be-, ver-, ent-, er- sind untrennbar."),
      gn("Ich stehe jeden Tag um sieben Uhr ___ . (trennbares Verb mit „stehen“)", "auf", "Das Präfix steht am Satzende."),
      mc("Wo steht das Präfix im Hauptsatz?", ["am Satzende", "am Satzanfang", "nach dem Subjekt", "vor dem Verb"], 0, "Am Ende."),
      ord(["Der", "Bus", "kommt", "um", "acht", "Uhr", "an", "."], "Der Bus kommt um acht Uhr an .")
    ])
  ]
});

D.extend("a1-imperativ", {
  b: [
    D.lz([["Befehle und Bitten mit du, ihr und Sie bilden", "former ordres et demandes avec du, ihr et Sie"], ["Verbote und Schilder verstehen", "comprendre interdictions et panneaux"], ["höflich um etwas bitten", "demander quelque chose poliment"], ["Anweisungen und Rezepte lesen", "lire consignes et recettes"]]),
    D.fehler(["Typische Fehler: Imperativ", "Erreurs fréquentes : impératif"], [
      ["**Du komm** bitte!", "**Komm** bitte!", "du-Form: Stamm ohne du: Komm! Geh! Mach!"],
      ["**Sprech** langsamer!", "**Sprich** langsamer!", "Vokalwechsel e → i bleibt: sprich, lies, nimm, sieh."],
      ["**Kommen** du!", "**Kommen Sie!** / **Komm!**", "Sie-Form: Verb + Sie."],
      ["**Zumach** bitte die Tür!", "**Mach** bitte die Tür **zu**!", "Trennbares Verb: Präfix ans Ende."]
    ]),
    D.box("Redemittel: Anweisungen im Alltag", ["**Moment, bitte!** – Un instant, s'il vous plaît !", "**Warten Sie bitte hier.** – Attendez ici, s'il vous plaît.", "**Schauen Sie mal!** – Regardez !", "**Mach das bitte noch einmal.** – Refais-le, s'il te plaît.", "**Nimm Platz!** / **Setzen Sie sich!** – Assieds-toi ! / Asseyez-vous !"])
  ],
  x: [
    xg("Befehle hören und bilden", "Entendre et former des ordres", [
      D.hoer("Bitte öffnen Sie das Fenster und schließen Sie die Tür.", "Was soll man schließen?", ["die Tür", "das Fenster", "das Buch"], 0, "Die Tür."),
      D.diktat("Komm bitte schnell zu mir!", "Imperativ du."),
      D.sort(["du", "Sie"], [["Geh!", 0], ["Komm!", 0], ["Sprich langsam!", 0], ["Gehen Sie!", 1], ["Kommen Sie!", 1], ["Sprechen Sie langsam!", 1]], "du: Stamm; Sie: Verb + Sie."),
      gn("___ bitte das Fenster auf! (aufmachen, du)", "Mach", "Mach … auf."),
      gn("___ Sie bitte hier! (warten)", "Warten", "Warten Sie."),
      mc("Welche Form ist richtig? (du, lesen)", ["Lies!", "Lese!", "Liest!", "Lesen!"], 0, "lesen → lies.")
    ])
  ]
});

D.extend("a1-praep", {
  b: [
    D.lz([["Ort, Zeit und Richtung mit Präpositionen sagen", "dire lieu, temps et direction avec les prépositions"], ["den Dativ nach mit, bei, von, zu, aus, nach erkennen", "reconnaître le datif après mit, bei, von, zu, aus, nach"], ["Wechselpräpositionen mit wo? oder wohin? unterscheiden", "distinguer prépositions mixtes avec wo ? ou wohin ?"], ["Tageszeiten und Wochentage mit am / um / im sagen", "dire moments de la journée avec am / um / im"]]),
    D.fehler(["Typische Fehler: Präpositionen", "Erreurs fréquentes : prépositions"], [
      ["Ich bin **zu** Hause. / Ich gehe **zu** Hause.", "Ich bin **zu Hause**. / Ich gehe **nach Hause**.", "Wo? zu Hause – Wohin? nach Hause."],
      ["Ich wohne **an** Marienplatz.", "Ich wohne **am** Marienplatz.", "an dem = am; in dem = im; zu dem = zum."],
      ["Ich fahre **nach** die Schweiz.", "Ich fahre **in die** Schweiz.", "Länder mit Artikel: in die Schweiz, in die USA. Ohne Artikel: nach Deutschland."],
      ["**Um** Montag", "**Am** Montag", "Wochentag: am. Uhrzeit: um."],
      ["Ich warte **für** dich.", "Ich warte **auf** dich.", "warten auf + Akkusativ."]
    ]),
    voc("Mehr Präpositionen im Alltag", [["neben / zwischen", "à côté de / entre"], ["über / unter", "au-dessus / sous"], ["vor / hinter", "devant / derrière"], ["gegenüber", "en face de"], ["seit / vor", "depuis / il y a"], ["bis / ab", "jusqu'à / à partir de"], ["während", "pendant"], ["ohne / mit", "sans / avec"]])
  ],
  x: [
    xg("Präpositionen hören und sortieren", "Entendre et trier les prépositions", [
      D.hoer("Das Buch liegt auf dem Tisch, neben der Lampe.", "Wo liegt das Buch?", ["auf dem Tisch", "unter dem Tisch", "im Regal"], 0, "Auf dem Tisch."),
      D.sort(["wo? (Dativ)", "wohin? (Akkusativ)"], [["Ich bin im Garten.", 0], ["Das Buch liegt auf dem Tisch.", 0], ["Ich gehe in den Garten.", 1], ["Ich lege das Buch auf den Tisch.", 1]], "Ruhe = Dativ; Bewegung = Akkusativ."),
      D.diktat("Ich fahre am Montag nach Hause.", "am Montag, nach Hause."),
      gn("Er wohnt ___ Bahnhof. (bei dem, ein Wort)", "beim", "bei dem = beim."),
      gn("Wir gehen ___ Kino. (in das, ein Wort)", "ins", "in das = ins."),
      mc("Welche Präposition passt: Ich warte ___ den Bus.", ["auf", "für", "zu", "mit"], 0, "warten auf.")
    ])
  ]
});

D.extend("a1-essen", {
  b: [
    D.lz([["Essen und Trinken bestellen", "commander à manger et à boire"], ["Mengen, Preise und Zahlungswünsche sagen", "dire quantités, prix et souhaits de paiement"], ["Vorlieben und Abneigungen ausdrücken", "exprimer goûts et dégoûts"], ["Rezepte und Speisekarten verstehen", "comprendre recettes et cartes"]]),
    D.fehler(["Typische Fehler: Essen und Einkaufen", "Erreurs fréquentes : manger et faire les courses"], [
      ["Ich möchte ein Wasser **zu** trinken.", "Ich möchte ein Wasser trinken.", "Nach möchte kein „zu“."],
      ["Ein **Kilo von** Äpfeln", "Ein **Kilo** Äpfel", "Nach Mengen steht kein „von“ (und kein Artikel)."],
      ["Ich **esse** Wasser.", "Ich **trinke** Wasser.", "essen ↔ trinken."],
      ["Die Suppe **gefällt** gut.", "Die Suppe **schmeckt** gut.", "Essen schmeckt; Dinge gefallen."],
      ["Ich **mag gern** Pizza.", "Ich **esse gern** Pizza. / Ich **mag** Pizza.", "mögen und gern nicht doppelt."]
    ]),
    voc("Mehr zum Essen", [["das Gericht / die Speisekarte", "le plat / la carte"], ["die Vorspeise / der Nachtisch", "l'entrée / le dessert"], ["scharf / süß / sauer / salzig", "épicé / sucré / acide / salé"], ["lecker / frisch", "bon / frais"], ["die Rechnung / das Trinkgeld", "l'addition / le pourboire"], ["das Frühstück / das Mittagessen / das Abendessen", "petit-déj / déjeuner / dîner"], ["vegetarisch / vegan", "végétarien / vegan"], ["die Portion", "la portion"]])
  ],
  x: [
    xg("Bestellen und hören", "Commander et écouter", [
      D.hoer("Ich hätte gern ein Schnitzel mit Kartoffeln und ein Glas Wasser.", "Was trinkt die Person?", ["Wasser", "Bier", "Wein"], 0, "Wasser."),
      D.hoer("Das macht zwölf Euro fünfzig, bitte.", "Wie viel kostet es?", ["12,50 €", "12,15 €", "2,50 €"], 0, "Zwölf fünfzig."),
      D.diktat("Die Rechnung, bitte. Stimmt so.", "Stimmt so = Trinkgeld."),
      D.sort(["Getränke", "Essen"], [["das Wasser", 0], ["der Saft", 0], ["der Tee", 0], ["das Brot", 1], ["der Käse", 1], ["die Suppe", 1]], "Trinken oder essen."),
      gn("Ich trinke einen Kaffee ___ esse ein Brötchen. (Konjunktion)", "und", "Die Konjunktion verbindet zwei Handlungen."),
      mc("Wie bestellt man höflich?", ["Ich hätte gern einen Kaffee.", "Gib mir Kaffee!", "Kaffee jetzt!", "Du Kaffee!"], 0, "Höflich: hätte gern.")
    ])
  ]
});

D.extend("a1-koerper", {
  b: [
    D.lz([["Körperteile benennen", "nommer les parties du corps"], ["sagen, was wehtut", "dire ce qui fait mal"], ["einen Arzttermin vereinbaren", "prendre un rendez-vous médical"], ["Ratschläge und Anweisungen des Arztes verstehen", "comprendre conseils et consignes du médecin"]]),
    D.fehler(["Typische Fehler: Körper und Gesundheit", "Erreurs fréquentes : corps et santé"], [
      ["Ich **habe** Kopf **weh**.", "Mir **tut** der Kopf **weh**. / Ich habe Kopfschmerzen.", "weh tun mit Dativ: mir tut … weh."],
      ["Mir **tut** meine Füße weh.", "Mir **tun** die Füße weh.", "Plural: tun."],
      ["Ich **bin** Fieber.", "Ich **habe** Fieber.", "Fieber, Husten, Schnupfen haben."],
      ["Ich gehe **zu** Arzt.", "Ich gehe **zum** Arzt.", "zu dem = zum."]
    ]),
    voc("Mehr zum Arzt", [["der Termin / das Wartezimmer", "le rendez-vous / la salle d'attente"], ["das Rezept / die Tablette", "l'ordonnance / le comprimé"], ["die Versichertenkarte", "la carte d'assuré"], ["die Allergie / allergisch gegen", "l'allergie / allergique à"], ["die Impfung", "le vaccin"], ["der Zahnarzt / der Augenarzt", "le dentiste / l'ophtalmo"], ["die Sprechstunde", "heures de consultation"], ["Gute Besserung!", "Bon rétablissement !"]])
  ],
  x: [
    xg("Beim Arzt hören", "Écouter chez le médecin", [
      D.hoer("Nehmen Sie die Tabletten dreimal am Tag nach dem Essen.", "Wann soll man die Tabletten nehmen?", ["nach dem Essen", "vor dem Essen", "nur abends"], 0, "Nach dem Essen."),
      D.hoer("Ich habe seit zwei Tagen Fieber und Husten.", "Seit wann ist die Person krank?", ["seit zwei Tagen", "seit zwei Wochen", "seit gestern"], 0, "Zwei Tage."),
      D.diktat("Mir tut der Kopf weh.", "Dativ: mir."),
      D.sort(["Kopf", "Beine und Arme"], [["die Nase", 0], ["das Ohr", 0], ["der Mund", 0], ["das Knie", 1], ["der Fuß", 1], ["die Hand", 1]], "Körperteile sortieren."),
      gn("Mir ___ schlecht. (sein)", "ist", "mir ist schlecht = ich fühle mich nicht gut."),
      mc("Was sagt man zu einem Kranken?", ["Gute Besserung!", "Guten Appetit!", "Viel Spaß!", "Gute Nacht!"], 0, "Gute Besserung!")
    ])
  ]
});

D.extend("a1-kleidung", {
  b: [
    D.lz([["Kleidung und Farben benennen", "nommer vêtements et couleurs"], ["im Geschäft nach Größe und Preis fragen", "demander taille et prix au magasin"], ["sagen, ob etwas passt oder nicht", "dire si quelque chose va ou non"], ["bar oder mit Karte bezahlen", "payer en espèces ou par carte"]]),
    D.fehler(["Typische Fehler: Kleidung und Kauf", "Erreurs fréquentes : vêtements et achat"], [
      ["Die Jacke **gefällt** mir nicht, sie ist zu klein.", "Die Jacke **passt** mir nicht, sie ist zu klein.", "gefallen = schön finden; passen = die richtige Größe."],
      ["Ich ziehe **mein** Jacke an.", "Ich ziehe **meine** Jacke an.", "Feminin: meine Jacke."],
      ["Ich **trage** eine **blau** Jacke.", "Ich trage eine **blaue** Jacke.", "Adjektiv vor dem Nomen bekommt eine Endung."],
      ["**Wie viele** kostet das?", "**Wie viel** kostet das?", "Preis: wie viel (Singular)."]
    ]),
    D.box("Redemittel: Beim Einkaufen von Kleidung", ["**Haben Sie das in Größe M?** – Avez-vous cela en taille M ?", "**Kann ich das anprobieren?** – Puis-je l'essayer ?", "**Es ist mir zu groß / zu klein.** – C'est trop grand / petit pour moi.", "**Haben Sie das auch in Blau?** – Avez-vous cela aussi en bleu ?", "**Ich nehme es.** – Je le prends."])
  ],
  x: [
    xg("Kleidung hören und sortieren", "Écouter et trier les vêtements", [
      D.hoer("Ich suche eine warme Winterjacke in Größe M, bitte in Schwarz.", "Welche Farbe möchte die Person?", ["schwarz", "blau", "grau"], 0, "Schwarz."),
      D.diktat("Die Hose ist leider zu klein.", "zu klein."),
      D.sort(["Oberkörper", "Beine und Füße"], [["das Hemd", 0], ["der Pullover", 0], ["die Jacke", 0], ["die Hose", 1], ["die Socken", 1], ["die Schuhe", 1]], "Wo trägt man es?"),
      gn("Die Jacke ist mir zu klein. Ich brauche sie eine Nummer ___ . (groß, Vergleich)", "größer", "groß → größer."),
      mc("Welche Farbe hat Schnee?", ["weiß", "schwarz", "rot", "grün"], 0, "Weiß."),
      mc("Was sagt man an der Kasse?", ["Ich zahle mit Karte.", "Ich esse mit Karte.", "Ich schlafe mit Karte.", "Ich gehe mit Karte."], 0, "bezahlen.")
    ])
  ]
});

D.extend("a1-telefon", {
  b: [
    D.lz([["sich am Telefon melden und verabschieden", "se présenter au téléphone et prendre congé"], ["einen Termin vereinbaren", "fixer un rendez-vous"], ["Namen und Nummern buchstabieren und diktieren", "épeler et dicter noms et numéros"], ["ein einfaches Formular ausfüllen", "remplir un formulaire simple"]]),
    D.fehler(["Typische Fehler: Telefon und Formular", "Erreurs fréquentes : téléphone et formulaire"], [
      ["**Hallo?** (bei einem Amt)", "**Guten Tag, hier spricht Koevi.**", "Am Telefon nennt man zuerst den Namen."],
      ["**Auf Wiedersehen** (am Telefon)", "**Auf Wiederhören**", "Am Telefon sieht man sich nicht."],
      ["Ich möchte **ein** Termin.", "Ich möchte **einen** Termin.", "möchte + Akkusativ: einen Termin."],
      ["Geburtsdatum: **1992.11.06**", "Geburtsdatum: **06.11.1992**", "In Deutschland: Tag.Monat.Jahr."]
    ]),
    voc("Mehr zu Formular und Anruf", [["der Familienname / der Rufname", "le nom / le prénom usuel"], ["der Wohnort / die Straße", "le domicile / la rue"], ["die Hausnummer / die PLZ", "le numéro / le code postal"], ["das Datum / der Ort", "la date / le lieu"], ["Zutreffendes ankreuzen", "cocher ce qui convient"], ["bitte in Druckbuchstaben", "en majuscules s'il vous plaît"], ["zurückrufen", "rappeler"], ["die Durchwahl", "le poste direct"]])
  ],
  x: [
    xg("Telefon hören und schreiben", "Écouter et écrire (téléphone)", [
      D.hoer("Guten Tag, hier ist die Praxis Weber. Sie haben einen Termin am Dienstag um zehn Uhr.", "Wann ist der Termin?", ["Dienstag, 10 Uhr", "Montag, 10 Uhr", "Dienstag, 12 Uhr"], 0, "Dienstag um zehn."),
      D.diktat("Ich möchte einen Termin vereinbaren.", "vereinbaren."),
      D.sort(["Person", "Adresse"], [["Vorname", 0], ["Familienname", 0], ["Geburtsdatum", 0], ["Straße", 1], ["Hausnummer", 1], ["Postleitzahl", 1]], "Formularfelder."),
      gn("Am Telefon sagt man zum Schluss: Auf ___ ! (hören)", "Wiederhören", "Auf Wiederhören."),
      mc("Wie buchstabiert man „Koevi“?", ["K-O-E-V-I", "K-O-V-I", "C-O-E-V-I", "K-U-E-V-I"], 0, "K-O-E-V-I."),
      mc("Was sagt man, wenn man sich verwählt hat?", ["Entschuldigung, falsch verbunden.", "Guten Appetit.", "Das ist mir egal.", "Herzlichen Glückwunsch."], 0, "falsch verbunden = die falsche Nummer.")
    ])
  ]
});

D.extend("a1-wohnen", {
  b: [
    D.lz([["Zimmer und Möbel benennen", "nommer pièces et meubles"], ["Wohnung und Lage beschreiben", "décrire logement et situation"], ["Miete und Nebenkosten verstehen", "comprendre loyer et charges"], ["das Wetter beschreiben", "décrire la météo"]]),
    D.fehler(["Typische Fehler: Wohnen", "Erreurs fréquentes : logement"], [
      ["Ich wohne **im** vierten **Etage**.", "Ich wohne **im vierten Stock** / **in der vierten Etage**.", "Stock = maskulin (im), Etage = feminin (in der)."],
      ["Es gibt **ein** Küche.", "Es gibt **eine** Küche.", "es gibt + Akkusativ: eine Küche, einen Balkon, ein Bad."],
      ["Die Wohnung ist **große**.", "Die Wohnung ist **groß**.", "Nach sein: keine Endung."],
      ["Das Buch **steht** auf dem Tisch.", "Das Buch **liegt** auf dem Tisch.", "Flaches liegt, Hohes steht, Aufgehängtes hängt."]
    ]),
    voc("Mehr zum Wohnen", [["das Schlafzimmer / das Wohnzimmer", "la chambre / le salon"], ["das Badezimmer / die Toilette", "la salle de bain / les WC"], ["der Balkon / der Keller", "le balcon / la cave"], ["der Aufzug / der Flur", "l'ascenseur / le couloir"], ["die Heizung / die Nebenkosten", "le chauffage / les charges"], ["möbliert / unmöbliert", "meublé / non meublé"], ["die Kaution", "la caution"], ["umziehen", "déménager"]])
  ],
  x: [
    xg("Wohnen hören und sortieren", "Écouter et trier (logement)", [
      D.hoer("Die Wohnung hat drei Zimmer, eine Küche und einen Balkon. Die Miete beträgt achthundert Euro.", "Wie viel kostet die Wohnung?", ["800 Euro", "380 Euro", "1800 Euro"], 0, "Achthundert."),
      D.sort(["Möbel", "Räume"], [["das Sofa", 0], ["der Schrank", 0], ["das Bett", 0], ["die Küche", 1], ["das Bad", 1], ["der Flur", 1]], "Möbel oder Räume."),
      D.diktat("Die Wohnung hat einen kleinen Balkon.", "einen kleinen Balkon (Akkusativ)."),
      gn("Es ___ ein Bad und eine Küche. (geben)", "gibt", "es gibt."),
      mc("Was ist die Kaution?", ["eine Sicherheit für den Vermieter", "die Miete", "ein Möbelstück", "ein Zimmer"], 0, "Sicherheit."),
      mc("Wo schläft man?", ["im Schlafzimmer", "im Bad", "in der Küche", "im Flur"], 0, "Schlafzimmer.")
    ])
  ]
});
})();
