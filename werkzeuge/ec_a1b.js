// Englischkurs A1 – Lektionen 4–6 (Erklärungen je nach gewählter Sprache: DE / FR / EN-Immersion)
(function(){
var D = DE, g = WZ.lang;
function t(en, de, fr){ return g === "en" ? en : g === "fr" ? fr : de; }
function pr(en, de, fr){ var v = t(en, de, fr); return [v, v]; }
var p = function(e, d, f){ return D.p(t(e, d, f), t(e, d, f)); }, h = function(e, d, f){ return D.h(t(e, d, f), t(e, d, f)); },
    tip = function(e, d, f){ return D.tip(t(e, d, f), t(e, d, f)); }, warn = function(e, d, f){ return D.warn(t(e, d, f), t(e, d, f)); };
var gl = function(d, f){ return g === "en" ? "" : g === "fr" ? f : d; };
var ex = function(rows){ return D.ex(rows.map(function(r){ return [r[0], gl(r[1], r[2])]; })); };
var voc = function(title, rows){ return D.voc(t(title[0], title[1], title[2]), rows.map(function(r){ return [r[0], gl(r[1], r[2])]; })); };
var story = function(title, paras, teaser){ if (Array.isArray(title)) title = g === "en" ? title[0] : g === "fr" ? title[2] : title[1]; return D.story(title, paras.map(function(r){ return [r[0], gl(r[1], r[2])]; }), teaser); };
var mc = function(q, o, a, e){ return D.q3(D.mc(pr(q[0], q[1], q[2]), o, a, pr(e[0], e[1], e[2])), q); };
var tf = function(q, ok, e){ var tt = t("true", "richtig", "vrai"), ff = t("false", "falsch", "faux"); return { k: "mc", q: pr(q[0], q[1], q[2]), o: [[tt, tt], [ff, ff]], a: ok ? 0 : 1, e: pr(e[0], e[1], e[2]) }; };
var gap = D.gap, xg = function(title, items){ var v = t(title[0], title[1], title[2]); return D.xg(v, v, items); };
var tb = function(head, rows){ return D.tb(head.map(function(c){ return t(c[0], c[1], c[2]); }), rows.map(function(r){ return r.map(function(c){ return Array.isArray(c) ? t(c[0], c[1], c[2]) : c; }); })); };
var ttl = function(a, b, c){ var v = t(a, b, c); return [v, v]; };
/* Bildsymbole für englische Wörter (Wortlisten sollen Bilder haben) */
(function(){ var M = window.OEMO = window.OEMO || {}; var add = { postcard:"✉️", atlas:"🗺️", map:"🗺️", shop:"📚", bookshop:"📚", key:"🔑", door:"🚪", box:"📦", cat:"🐈", bus:"🚌", bridge:"🌉", umbrella:"☂️", pen:"🖊️", pencil:"✏️", cup:"☕", cake:"🍰", sandwich:"🥪", milk:"🥛", sugar:"🧂", juice:"🧃", soup:"🍲", egg:"🥚", cheese:"🧀", biscuit:"🍪", scone:"🥐", chair:"🪑", table:"🪑", window:"🪟", lamp:"💡", shelf:"📚", newspaper:"📰", breakfast:"🍳", lunch:"🥗", dinner:"🍽️", shower:"🚿", train:"🚆", glasses:"👓", bag:"👜", name:"🏷️" }; for (var k in add) if (!M[k]) M[k] = add[k]; })();


D.add({ id: "a1-articles", lv: "A1", t: ttl("A, an, the – and plurals", "A, an, the – und der Plural", "A, an, the – et le pluriel"),
  s: ttl("Articles, this / that, plural forms and the first things in a shop.", "Artikel, this / that, Pluralformen und die ersten Dinge im Laden.", "Articles, this / that, formes du pluriel et les premières choses dans un magasin."),
  k: "artikel articles a an the plural plurals this that these those pluriel",
  b: [
    story(["The old book", "Das alte Buch", "Le vieux livre"], [
      ["On Saturday morning Oratio carries his suitcase up the narrow stairs to the flat above the shop. There is a bed, a table, two chairs and a window with a view of the street. Downstairs, Isla is already dusting the shelves. 'Come and look at this,' she says, and takes a heavy book from a glass case. 'It is an atlas of London, and it is the oldest book in the shop.'", "Am Samstagmorgen trägt Oratio seinen Koffer die schmale Treppe zur Wohnung über dem Laden hinauf. Es gibt ein Bett, einen Tisch, zwei Stühle und ein Fenster mit Blick auf die Straße. Unten staubt Isla schon die Regale ab. „Komm und sieh dir das an“, sagt sie und nimmt ein schweres Buch aus einer Glasvitrine. „Das ist ein Atlas von London, und es ist das älteste Buch im Laden.“", "Le samedi matin, Oratio monte sa valise par l'escalier étroit jusqu'à l'appartement au-dessus de la librairie. Il y a un lit, une table, deux chaises et une fenêtre qui donne sur la rue. En bas, Isla époussette déjà les étagères. « Viens voir ça », dit-elle en sortant un lourd livre d'une vitrine. « C'est un atlas de Londres, et c'est le plus vieux livre de la librairie. »"],
      ["Oratio opens it carefully. The pages smell of dust and tea. Between two maps a postcard slides out and falls onto the floor. On the front there is a picture of a bridge. On the back there are only a few words in blue ink: 'Wait for me at the clock. Four o'clock, as always.' There is no name, only the address: Miss M. Hartley, 84 Charing Cross Road.", "Oratio schlägt es vorsichtig auf. Die Seiten riechen nach Staub und Tee. Zwischen zwei Karten rutscht eine Postkarte heraus und fällt auf den Boden. Vorn ist das Bild einer Brücke. Hinten stehen nur ein paar Worte in blauer Tinte: „Wait for me at the clock. Four o'clock, as always.“ Es gibt keinen Namen, nur die Adresse: Miss M. Hartley, 84 Charing Cross Road.", "Oratio l'ouvre avec précaution. Les pages sentent la poussière et le thé. Entre deux cartes, une carte postale glisse et tombe par terre. Au recto, il y a l'image d'un pont. Au verso, quelques mots seulement à l'encre bleue : « Wait for me at the clock. Four o'clock, as always. » Pas de nom, seulement l'adresse : Miss M. Hartley, 84 Charing Cross Road."],
      ["'Hartley?' says Isla. 'That was the old name of the shop. My aunt Rosa ran it before she moved to Leeds, and three years ago she gave me the keys.' She turns the postcard over. 'The bridge is Tower Bridge – but which clock? London has hundreds of clocks.' Oratio puts the card carefully between two pages. 'Then we need someone who knows the street,' he says.", "„Hartley?“, sagt Isla. „So hieß der Laden früher. Meine Tante Rosa hat ihn geführt, bevor sie nach Leeds gezogen ist, und vor drei Jahren hat sie mir die Schlüssel gegeben.“ Sie dreht die Postkarte um. „Die Brücke ist die Tower Bridge – aber welche Uhr? London hat Hunderte von Uhren.“ Oratio legt die Karte vorsichtig zwischen zwei Seiten. „Dann brauchen wir jemanden, der die Straße kennt“, sagt er.", "« Hartley ? », dit Isla. « C'était l'ancien nom de la librairie. Ma tante Rosa la tenait avant de partir pour Leeds, et il y a trois ans, elle m'a donné les clés. » Elle retourne la carte. « Le pont, c'est Tower Bridge – mais quelle horloge ? Londres a des centaines d'horloges. » Oratio glisse prudemment la carte entre deux pages. « Alors il nous faut quelqu'un qui connaît la rue », dit-il."]
    ], t("→ Miss M. Hartley, a clock, four o'clock – and a shop with a different name before. Who knows the street best?", "→ Miss M. Hartley, eine Uhr, vier Uhr – und ein Laden, der vorher anders hieß. Wer kennt die Straße am besten?", "→ Miss M. Hartley, une horloge, quatre heures – et une librairie qui portait un autre nom avant. Qui connaît le mieux la rue ?")),
    p("**A book, an atlas, the book.** English nouns have no gender: there is only **a / an** (one of many) and **the** (this one, we both know which).", "**A book, an atlas, the book.** Englisch hat kein der / die / das: Es gibt nur **a / an** (irgendeins) und **the** (genau das, das beide kennen). Das Nomen hat kein Geschlecht – ein Tisch, ein Bett und ein Fenster brauchen dasselbe **a**.", "**A book, an atlas, the book.** L'anglais n'a ni le / la / les ni le genre des noms : il n'y a que **a / an** (un parmi d'autres) et **the** (celui-ci, que nous connaissons tous les deux)."),
    h("A or an?", "A oder an?", "A ou an ?"),
    tb([["Rule", "Regel", "Règle"], ["Examples", "Beispiele", "Exemples"]], [
      [["Before a consonant SOUND: a", "Vor einem Konsonanten-LAUT: a", "Devant un SON consonne : a"], "a book, a table, a university (sounds like 'yoo')"],
      [["Before a vowel SOUND: an", "Vor einem Vokal-LAUT: an", "Devant un SON voyelle : an"], "an atlas, an hour (the h is silent), an apple"]]),
    p("It is about the **sound**, not the letter: **a** university but **an** hour.", "Es geht um den **Laut**, nicht um den Buchstaben: **a** university, aber **an** hour.", "Ce qui compte, c'est le **son**, pas la lettre : **a** university mais **an** hour."),
    ex([["It is a postcard. The postcard is old.", "Es ist eine Postkarte. Die Postkarte ist alt.", "C'est une carte postale. La carte postale est vieille."], ["Isla has an aunt.", "Isla hat eine Tante.", "Isla a une tante."]]),
    h("Plurals", "Der Plural", "Le pluriel"),
    tb([["Rule", "Regel", "Règle"], ["Singular → plural", "Singular → Plural", "Singulier → pluriel"]], [
      [["Most nouns: + s", "Die meisten: + s", "La plupart : + s"], "book → books · chair → chairs"],
      [["After s, sh, ch, x: + es", "Nach s, sh, ch, x: + es", "Après s, sh, ch, x : + es"], "box → boxes · watch → watches"],
      [["Consonant + y: y → ies", "Konsonant + y: y → ies", "Consonne + y : y → ies"], "city → cities · story → stories"],
      [["Irregular", "Unregelmäßig", "Irréguliers"], "man → men · woman → women · child → children · person → people"]]),
    p("The article **a / an** has no plural. For many things you say the plural without an article: **Books are on the shelf.** With **the** the plural stays the same: **the books**.", "Der Artikel **a / an** hat keinen Plural. Bei mehreren Dingen steht das Plural-Nomen ohne Artikel: **Books are on the shelf.** Mit **the** bleibt der Plural gleich: **the books**.", "L'article **a / an** n'a pas de pluriel. Pour plusieurs choses, on met le nom au pluriel sans article : **Books are on the shelf.** Avec **the**, le pluriel ne change pas : **the books**."),
    h("This, that, these, those", "This, that, these, those", "This, that, these, those"),
    tb([["", "", ""], ["near (here)", "nah (hier)", "proche (ici)"], ["far (there)", "weit (dort)", "loin (là-bas)"]], [[["one", "einer", "un seul"], "this postcard", "that clock"], [["many", "mehrere", "plusieurs"], "these postcards", "those clocks"]]),
    voc(["In the shop", "Im Laden", "Dans la librairie"], [["a postcard", "eine Postkarte", "une carte postale"], ["an atlas", "ein Atlas", "un atlas"], ["a shelf / shelves", "ein Regal / Regale", "une étagère / des étagères"], ["a chair", "ein Stuhl", "une chaise"], ["a table", "ein Tisch", "une table"], ["a window", "ein Fenster", "une fenêtre"], ["a key", "ein Schlüssel", "une clé"], ["a box", "eine Kiste", "un carton"], ["a bridge", "eine Brücke", "un pont"]]),
    D.fehler(ttl("Typical mistakes", "Typische Fehler", "Erreurs typiques"), g === "en" ? [] : g === "fr"
      ? [["I am student.", "I am a student.", "Pas d'article oublié : le métier prend a / an."], ["The books are on the shelfs.", "… on the shelves.", "shelf → shelves (f → ves)."], ["a hour", "an hour", "Le h est muet : on entend un son voyelle."]]
      : [["I have a hour.", "I have an hour.", "Das h ist stumm – man hört einen Vokal."], ["two childs", "two children", "child → children ist unregelmäßig."], ["It is a nice weather.", "It is nice weather.", "weather ist unzählbar – kein a."]])
  ],
  x: [
    xg(["About the story", "Zur Geschichte", "Sur l'histoire"], [
      tf(["The postcard falls out of an atlas.", "Die Postkarte fällt aus einem Atlas.", "La carte postale tombe d'un atlas."], true, ["Yes: the oldest book in the shop.", "Ja: dem ältesten Buch im Laden.", "Oui : le plus vieux livre de la librairie."]),
      tf(["There is a name on the postcard.", "Auf der Postkarte steht ein Name.", "Il y a un nom sur la carte postale."], false, ["No: only the address – Miss M. Hartley.", "Nein: nur die Adresse – Miss M. Hartley.", "Non : seulement l'adresse – Miss M. Hartley."])
    ]),
    xg(["Articles and plurals", "Artikel und Plural", "Articles et pluriel"], [
      gap("It is ___ atlas.", "an", pr("an atlas (vowel sound).", "an atlas (vowel sound).", "an atlas (vowel sound).")),
      gap("She has ___ university degree.", "a", pr("a university – it sounds like 'yoo'.", "a university – man hört am Anfang ein „ju“.", "a university – on entend « you » au début.")),
      gap("One box, two ___.", "boxes", pr("box → boxes.", "box → boxes.", "box → boxes.")),
      gap("One city, two ___.", "cities", pr("city → cities.", "city → cities.", "city → cities.")),
      gap("One child, two ___.", "children", pr("irregular plural.", "unregelmäßiger Plural.", "pluriel irrégulier.")),
      mc(["Which word goes with “those”?", "Welches Wort passt zu „those“?", "Quel mot va avec « those » ?"], ["postcard", "postcards", "a postcard", "an atlas"], 1, ["those + plural: those postcards.", "those + Plural: those postcards.", "those + pluriel : those postcards."]),
      mc(["Which is correct?", "Was ist richtig?", "Qu'est-ce qui est correct ?"], ["a hour", "an hour", "an university", "a apple"], 1, ["an hour – the h is silent.", "an hour – das h ist stumm.", "an hour – le h est muet."])
    ])
  ]
});

D.add({ id: "a1-routines", lv: "A1", t: ttl("My day: the present simple", "Mein Tag: das Present Simple", "Ma journée : le present simple"),
  s: ttl("Habits and routines, he / she + s, negatives with don't / doesn't and questions with do / does.", "Gewohnheiten, he / she + s, Verneinung mit don't / doesn't und Fragen mit do / does.", "Habitudes, he / she + s, négation avec don't / doesn't et questions avec do / does."),
  k: "present simple gegenwart tagesablauf routine do does habitudes",
  b: [
    story(["A day at number 84", "Ein Tag in Nummer 84", "Une journée au numéro 84"], [
      ["Isla's day starts early. She gets up at six, makes a cup of tea and opens the shop at nine. Oratio, who works two days a week in a repair shop nearby, now helps her in the mornings. 'Do you always open at nine?' he asks. 'Always,' says Isla. 'My customers don't like closed doors.' At noon she eats a sandwich behind the counter, and in the afternoon she writes the new books in a big notebook.", "Islas Tag beginnt früh. Sie steht um sechs Uhr auf, macht eine Tasse Tee und öffnet den Laden um neun. Oratio, der zwei Tage pro Woche in einer Reparaturwerkstatt in der Nähe arbeitet, hilft ihr jetzt morgens. „Öffnest du immer um neun?“, fragt er. „Immer“, sagt Isla. „Meine Kunden mögen keine geschlossenen Türen.“ Mittags isst sie hinter dem Tresen ein Sandwich, und nachmittags schreibt sie die neuen Bücher in ein großes Heft.", "La journée d'Isla commence tôt. Elle se lève à six heures, fait une tasse de thé et ouvre la librairie à neuf heures. Oratio, qui travaille deux jours par semaine dans un atelier de réparation tout près, l'aide désormais le matin. « Tu ouvres toujours à neuf heures ? », demande-t-il. « Toujours », dit Isla. « Mes clients n'aiment pas les portes fermées. » À midi, elle mange un sandwich derrière le comptoir, et l'après-midi, elle note les nouveaux livres dans un grand cahier."],
      ["Across the street there is a small newsagent, and its owner, Mr Patel, comes into the shop every day for a chat. 'Miss Hartley?' he says, when Oratio shows him the postcard. 'I don't know her. But Mrs Okafor knows every person on this street. She runs the café on the corner, and she works there from seven to five.' – 'Does she know the clock?' – 'She knows everything,' laughs Mr Patel.", "Gegenüber gibt es einen kleinen Zeitungsladen, und sein Besitzer, Mr Patel, kommt jeden Tag zu einem Schwatz in die Buchhandlung. „Miss Hartley?“, sagt er, als Oratio ihm die Postkarte zeigt. „Die kenne ich nicht. Aber Mrs Okafor kennt jeden Menschen in dieser Straße. Sie führt das Café an der Ecke und arbeitet dort von sieben bis fünf.“ – „Kennt sie die Uhr?“ – „Sie kennt alles“, lacht Mr Patel.", "En face, il y a un petit marchand de journaux, et son propriétaire, Mr Patel, vient chaque jour bavarder à la librairie. « Miss Hartley ? », dit-il quand Oratio lui montre la carte postale. « Je ne la connais pas. Mais Mrs Okafor connaît tout le monde dans cette rue. Elle tient le café du coin, et elle y travaille de sept heures à cinq heures. » – « Est-ce qu'elle connaît l'horloge ? » – « Elle connaît tout », rit Mr Patel."]
    ], t("→ Mrs Okafor knows every person on the street – and she is waiting for Oratio with a pot of tea.", "→ Mrs Okafor kennt jeden Menschen in der Straße – und sie wartet mit einer Kanne Tee auf Oratio.", "→ Mrs Okafor connaît tout le monde dans la rue – et elle attend Oratio avec une théière.")),
    p("The **present simple** describes habits, routines and facts: **I open the shop at nine. Isla drinks tea.**", "Das **Present Simple** beschreibt Gewohnheiten, Abläufe und Tatsachen: **I open the shop at nine. Isla drinks tea.**", "Le **present simple** décrit les habitudes, les routines et les faits : **I open the shop at nine. Isla drinks tea.**"),
    h("Forms", "Die Formen", "Les formes"),
    tb([["Person", "Person", "Personne"], ["work", "work", "work"], ["Rule", "Regel", "Règle"]], [
      ["I / you / we / they", "work", ["the verb stays the same", "das Verb bleibt gleich", "le verbe ne change pas"]],
      ["he / she / it", "works", ["+ s (the only change!)", "+ s (die einzige Änderung!)", "+ s (le seul changement !)"]],
      ["watch, go, do", "he watches, goes, does", ["after s, sh, ch, x, o: + es", "nach s, sh, ch, x, o: + es", "après s, sh, ch, x, o : + es"]],
      ["study, try", "she studies, tries", ["consonant + y → ies", "Konsonant + y → ies", "consonne + y → ies"]],
      ["have", "he has", ["irregular", "unregelmäßig", "irrégulier"]]]),
    h("Negatives and questions", "Verneinung und Fragen", "Négation et questions"),
    tb([["Statement", "Aussage", "Phrase"], ["Negative", "Verneinung", "Négation"], ["Question", "Frage", "Question"]], [
      ["I open at nine.", "I don't open at nine.", "Do you open at nine?"],
      ["She works here.", "She doesn't work here.", "Does she work here?"]]),
    warn("After **does / doesn't** the main verb has **no s**: 'Does she work?' – not 'Does she works?'. The **s** is used only once.", "Nach **does / doesn't** hat das Hauptverb **kein s**: „Does she work?“ – nicht „Does she works?“. Das **s** steht nur einmal.", "Après **does / doesn't**, le verbe principal n'a **pas de s** : « Does she work ? » – pas « Does she works ? ». Le **s** n'apparaît qu'une fois."),
    h("Adverbs of frequency", "Häufigkeitswörter", "Adverbes de fréquence"),
    p("**always – usually – often – sometimes – never.** They stand **before** the main verb: **Isla always opens at nine.** (But after **to be**: She **is** always early.)", "**always – usually – often – sometimes – never.** Sie stehen **vor** dem Hauptverb: **Isla always opens at nine.** (Aber nach **to be**: She **is** always early.)", "**always – usually – often – sometimes – never.** Ils se placent **avant** le verbe principal : **Isla always opens at nine.** (Mais après **to be** : She **is** always early.)"),
    voc(["Daily routine", "Tagesablauf", "Routine quotidienne"], [["to get up", "aufstehen", "se lever"], ["to have breakfast", "frühstücken", "prendre le petit-déjeuner"], ["to go to work", "zur Arbeit gehen", "aller au travail"], ["to open / close the shop", "den Laden öffnen / schließen", "ouvrir / fermer la librairie"], ["to have lunch", "zu Mittag essen", "déjeuner"], ["to take a bus", "den Bus nehmen", "prendre le bus"], ["to go to bed", "ins Bett gehen", "aller au lit"]]),
    D.fehler(ttl("Typical mistakes", "Typische Fehler", "Erreurs typiques"), g === "en" ? [] : g === "fr"
      ? [["She work here.", "She works here.", "Il faut le s à la 3e personne."], ["Does she works?", "Does she work?", "Après does : pas de s."], ["I am working every day.", "I work every day.", "Habitude = present simple, pas le present continuous."]]
      : [["She work here.", "She works here.", "Bei he / she / it kommt ein s ans Verb."], ["Do you open always at nine?", "Do you always open at nine?", "Häufigkeitswörter stehen vor dem Verb."], ["I go not to work.", "I don't go to work.", "Verneinung mit do / does + not, nicht mit not hinter dem Verb."]])
  ],
  x: [
    xg(["About the story", "Zur Geschichte", "Sur l'histoire"], [
      tf(["Isla opens the shop at nine.", "Isla öffnet den Laden um neun.", "Isla ouvre la librairie à neuf heures."], true, ["Yes: always at nine.", "Ja: immer um neun.", "Oui : toujours à neuf heures."]),
      tf(["Mr Patel knows Miss Hartley.", "Mr Patel kennt Miss Hartley.", "Mr Patel connaît Miss Hartley."], false, ["No: but Mrs Okafor knows everyone.", "Nein: aber Mrs Okafor kennt alle.", "Non : mais Mrs Okafor connaît tout le monde."])
    ]),
    xg(["Present simple", "Present simple", "Present simple"], [
      gap("Isla ___ tea every morning. (drink)", "drinks", pr("he / she / it + s.", "he / she / it + s.", "he / she / it + s.")),
      gap("I ___ coffee. (not like)", "don't like", pr("I don't like coffee.", "I don't like coffee.", "I don't like coffee.")),
      gap("___ she work on Sundays?", "Does", pr("Does she work …?", "Does she work …?", "Does she work …?")),
      gap("He ___ his homework. (do)", "does", pr("do → does.", "do → does.", "do → does.")),
      gap("She ___ to the shop by bus. (go)", "goes", pr("go → goes.", "go → goes.", "go → goes.")),
      mc(["Which sentence is correct?", "Welcher Satz ist richtig?", "Quelle phrase est correcte ?"], ["Does she works here?", "Does she work here?", "Do she work here?", "She does works here?"], 1, ["After does: base form.", "Nach does: Grundform.", "Après does : forme de base."]),
      mc(["Where does “always” go?", "Wo steht „always“?", "Où se place « always » ?"], ["Isla always opens at nine.", "Isla opens always at nine.", "Always Isla opens at nine.", "Isla opens at nine always."], 0, ["Before the main verb.", "Vor dem Hauptverb.", "Avant le verbe principal."])
    ])
  ]
});

D.add({ id: "a1-cafe", lv: "A1", t: ttl("At the café: ordering and would like", "Im Café: bestellen und would like", "Au café : commander et would like"),
  s: ttl("Countable and uncountable nouns, some / any, would like and paying.", "Zählbare und unzählbare Nomen, some / any, would like und Bezahlen.", "Noms dénombrables et indénombrables, some / any, would like et payer."),
  k: "café bestellen essen trinken some any would like countable uncountable commander",
  b: [
    story(["Mrs Okafor's café", "Mrs Okafors Café", "Le café de Mrs Okafor"], [
      ["The café on the corner is warm and noisy. A big clock hangs above the door – its hands have stood at ten past four for as long as anybody can remember – and the smell of coffee and fresh scones fills the room. Behind the counter stands a tall woman with a bright yellow apron. 'Good morning! What can I get you?' – 'I'd like a tea with milk, please,' says Isla. 'And I'd like a coffee and a scone,' says Oratio. 'Anything else?' – 'No, thank you. How much is that?' – 'That's six pounds fifty.'", "Das Café an der Ecke ist warm und laut. Über der Tür hängt eine große Uhr – ihre Zeiger stehen seit Menschengedenken auf zehn nach vier – und der Duft von Kaffee und frischen Scones erfüllt den Raum. Hinter dem Tresen steht eine große Frau mit einer leuchtend gelben Schürze. „Guten Morgen! Was darf es sein?“ – „Ich hätte gern einen Tee mit Milch, bitte“, sagt Isla. „Und ich hätte gern einen Kaffee und einen Scone“, sagt Oratio. „Sonst noch etwas?“ – „Nein, danke. Wie viel macht das?“ – „Das macht sechs Pfund fünfzig.“", "Le café du coin est chaleureux et bruyant. Une grande horloge est accrochée au-dessus de la porte – ses aiguilles indiquent quatre heures dix depuis toujours – et l'odeur du café et des scones frais remplit la salle. Derrière le comptoir se tient une grande femme au tablier jaune vif. « Bonjour ! Qu'est-ce que je vous sers ? » – « Je voudrais un thé avec du lait, s'il vous plaît », dit Isla. « Et moi, je voudrais un café et un scone », dit Oratio. « Autre chose ? » – « Non, merci. Ça fait combien ? » – « Ça fait six livres cinquante. »"],
      ["While Mrs Okafor makes the tea, Oratio shows her the postcard. She reads it slowly and her smile disappears. 'Miss Hartley,' she says quietly. 'I haven't heard that name for a long time.' She looks up at the big clock above the door. 'This is the clock. Every Saturday at four, a young man waited under it. Miss Hartley never came.' – 'And the young man?' asks Oratio. Mrs Okafor puts the cup on the table. 'Come back on Saturday at four,' she says. 'Then I'll show you something.'", "Während Mrs Okafor den Tee macht, zeigt Oratio ihr die Postkarte. Sie liest sie langsam, und ihr Lächeln verschwindet. „Miss Hartley“, sagt sie leise. „Den Namen habe ich lange nicht gehört.“ Sie sieht zu der großen Uhr über der Tür. „Das ist die Uhr. Jeden Samstag um vier hat ein junger Mann darunter gewartet. Miss Hartley ist nie gekommen.“ – „Und der junge Mann?“, fragt Oratio. Mrs Okafor stellt die Tasse auf den Tisch. „Komm am Samstag um vier wieder“, sagt sie. „Dann zeige ich dir etwas.“", "Pendant que Mrs Okafor prépare le thé, Oratio lui montre la carte postale. Elle la lit lentement, et son sourire disparaît. « Miss Hartley », dit-elle doucement. « Je n'ai pas entendu ce nom depuis longtemps. » Elle lève les yeux vers la grande horloge au-dessus de la porte. « C'est cette horloge. Chaque samedi à quatre heures, un jeune homme attendait en dessous. Miss Hartley n'est jamais venue. » – « Et le jeune homme ? », demande Oratio. Mrs Okafor pose la tasse sur la table. « Revenez samedi à quatre heures », dit-elle. « Alors je vous montrerai quelque chose. »"]
    ], t("→ A clock, a young man who waited every Saturday – and a promise: 'Come back at four.'", "→ Eine Uhr, ein junger Mann, der jeden Samstag wartete – und ein Versprechen: „Komm um vier wieder.“", "→ Une horloge, un jeune homme qui attendait chaque samedi – et une promesse : « Revenez à quatre heures. »")),
    p("In a café you need two things: **polite phrases** and the difference between things you can count (**a scone, two scones**) and things you cannot (**milk, tea, sugar**).", "Im Café brauchst du zwei Dinge: **höfliche Wendungen** und den Unterschied zwischen Dingen, die man zählen kann (**a scone, two scones**), und solchen, die man nicht zählen kann (**milk, tea, sugar**).", "Au café, il te faut deux choses : des **formules polies** et la différence entre ce qu'on peut compter (**a scone, two scones**) et ce qu'on ne peut pas compter (**milk, tea, sugar**)."),
    h("Ordering politely", "Höflich bestellen", "Commander poliment"),
    tb([["You say", "Du sagst", "Tu dis"], ["Meaning", "Bedeutung", "Sens"]], [
      ["I'd like a coffee, please.", ["Ich hätte gern einen Kaffee, bitte.", "Ich hätte gern einen Kaffee, bitte.", "Je voudrais un café, s'il vous plaît."]],
      ["Could I have the menu, please?", ["Könnte ich die Speisekarte haben?", "Könnte ich die Speisekarte haben?", "Pourrais-je avoir la carte ?"]],
      ["Anything else?", ["Sonst noch etwas?", "Sonst noch etwas?", "Autre chose ?"]],
      ["How much is that?", ["Wie viel macht das?", "Wie viel macht das?", "Ça fait combien ?"]],
      ["Can I pay by card?", ["Kann ich mit Karte zahlen?", "Kann ich mit Karte zahlen?", "Puis-je payer par carte ?"]]]),
    p("**I'd like** = I would like. It is more polite than 'I want'. In shops and cafés people often say **Can I have …?** and always add **please** and **thank you**.", "**I'd like** = I would like. Das ist höflicher als „I want“. In Läden und Cafés sagt man oft **Can I have …?** und fügt immer **please** und **thank you** hinzu.", "**I'd like** = I would like. C'est plus poli que « I want ». Dans les magasins et les cafés, on dit souvent **Can I have …?** et on ajoute toujours **please** et **thank you**."),
    h("Countable and uncountable", "Zählbar und unzählbar", "Dénombrable et indénombrable"),
    tb([["Countable (1, 2, 3 …)", "Zählbar (1, 2, 3 …)", "Dénombrable (1, 2, 3 …)"], ["Uncountable", "Unzählbar", "Indénombrable"]], [
      ["a scone, two scones, a cup, an egg", "milk, tea, sugar, bread, water, cheese, soup"],
      [["use a / an and the plural", "mit a / an und im Plural", "avec a / an et au pluriel"], ["never a / an, no plural: a cup of tea, a piece of cake", "nie a / an, kein Plural: a cup of tea, a piece of cake", "jamais a / an, pas de pluriel : a cup of tea, a piece of cake"]]]),
    h("Some and any", "Some und any", "Some et any"),
    tb([["Use", "Gebrauch", "Emploi"], ["Example", "Beispiel", "Exemple"]], [
      [["some – in statements and offers", "some – in Aussagen und Angeboten", "some – dans les phrases affirmatives et les offres"], "I'd like some milk. Would you like some tea?"],
      [["any – in questions and negatives", "any – in Fragen und Verneinungen", "any – dans les questions et les négations"], "Do you have any sugar? We haven't got any scones."]]),
    voc(["On the menu", "Auf der Speisekarte", "Au menu"], [["tea", "Tee", "thé"], ["coffee", "Kaffee", "café"], ["milk", "Milch", "lait"], ["sugar", "Zucker", "sucre"], ["a scone", "ein Scone", "un scone"], ["a sandwich", "ein Sandwich", "un sandwich"], ["a piece of cake", "ein Stück Kuchen", "une part de gâteau"], ["a biscuit", "ein Keks", "un biscuit"], ["juice", "Saft", "jus"], ["soup", "Suppe", "soupe"]]),
    D.fehler(ttl("Typical mistakes", "Typische Fehler", "Erreurs typiques"), g === "en" ? [] : g === "fr"
      ? [["I want a coffee.", "I'd like a coffee, please.", "I want est trop direct ; on dit I'd like."], ["a milk / two milks", "some milk / two cups of milk", "milk est indénombrable."], ["I take a tea.", "I'll have a tea. / I'd like a tea.", "to take ne sert pas à commander."]]
      : [["I become a coffee.", "I'll have a coffee.", "„bekommen“ ≠ become; bestellen: I'll have / I'd like."], ["a bread / two breads", "some bread / two pieces of bread", "bread ist unzählbar."], ["I want a coffee.", "I'd like a coffee, please.", "I want klingt unhöflich; sag I'd like."]])
  ],
  x: [
    xg(["About the story", "Zur Geschichte", "Sur l'histoire"], [
      tf(["Oratio orders a tea.", "Oratio bestellt einen Tee.", "Oratio commande un thé."], false, ["No: Isla orders tea, Oratio a coffee and a scone.", "Nein: Isla bestellt Tee, Oratio Kaffee und einen Scone.", "Non : Isla commande un thé, Oratio un café et un scone."]),
      tf(["Mrs Okafor knows the clock.", "Mrs Okafor kennt die Uhr.", "Mrs Okafor connaît l'horloge."], true, ["Yes: it hangs above her door.", "Ja: Sie hängt über ihrer Tür.", "Oui : elle est accrochée au-dessus de sa porte."])
    ]),
    xg(["Café English", "Café-Englisch", "L'anglais du café"], [
      mc(["The polite way to order is …", "Höflich bestellt man mit …", "La façon polie de commander est …"], ["I want a coffee.", "I'd like a coffee, please.", "Give me coffee.", "Coffee!"], 1, ["I'd like … please.", "I'd like … please.", "I'd like … please."]),
      gap("I'd like ___ milk, please.", "some", pr("some in offers and requests.", "some in offers and requests.", "some in offers and requests.")),
      gap("Do you have ___ sugar?", "any", pr("any in questions.", "any in questions.", "any in questions.")),
      gap("We haven't got ___ scones.", "any", pr("any in negatives.", "any in verneinten Sätzen.", "any dans les phrases négatives.")),
      mc(["Which noun is uncountable?", "Welches Nomen ist unzählbar?", "Quel nom est indénombrable ?"], ["scone", "cup", "milk", "sandwich"], 2, ["milk – a cup of milk.", "milk – a cup of milk.", "milk – a cup of milk."]),
      mc(["“How much is that?” means …", "„How much is that?“ bedeutet …", "« How much is that? » signifie …"], [["It asks: what does it cost?", "Wie viel macht das?", "Ça fait combien ?"], ["It asks: what is the time?", "Wie spät ist es?", "Quelle heure est-il ?"], ["It asks: where is it?", "Wo ist das?", "Où est-ce ?"], ["It asks: who is it?", "Wer ist das?", "Qui est-ce ?"]], 0, ["It asks for the price.", "Es fragt nach dem Preis.", "Ça demande le prix."])
    ])
  ]
});
})();
