// Französischkurs A2 – Lektionen 1–11.
(function(){
var D = FZ, p = D.p, h = D.h, tip = D.tip, warn = D.warn, ul = D.ul, tb = D.tb, ex = D.ex, voc = D.voc, dlg = D.dlg, mc = D.mc, gap = D.gap, ord = D.ord, mat = D.mat, xg = D.xg, tf = D.tf, gn = D.gn, gc = D.gc;

D.add({ id: "a2-pc-avoir", lv: "A2", t: ["Passé composé mit avoir", "Le passé composé avec avoir"], s: ["Die wichtigste Vergangenheit: avoir + Partizip, unregelmäßige Partizipien, Verneinung.", "Formation et emploi du passé composé."], k: "passe compose vergangenheit avoir partizip participe passe j'ai mange fini fait pris",
  b: [
    D.story("Hier, j'ai trouvé…", [
      ["Le jour du huit décembre approche, et Oratio **n'a presque pas dormi**. Il **a relu** vingt fois le papier de Marcel. Il **a mangé** vite son petit déjeuner, **a mis** sa veste et **a pris** la clé en laiton.", "Der achte Dezember rückt näher, und Oratio hat fast nicht geschlafen. Er hat den Zettel von Marcel zwanzigmal gelesen. Er hat schnell gefrühstückt, seine Jacke angezogen und den Messingschlüssel genommen."],
      ["Hier, nous **avons monté** les escaliers de la traboule jusqu'au toit. Hugo **a ouvert** la vieille porte avec la clé de Marcel. Lena **a pris** des photos. Oratio **a cherché** partout, **a regardé** sous les tuiles et **a trouvé** une petite boîte en métal.", "Gestern sind wir die Treppen der Traboule bis zum Dach hinaufgestiegen. Hugo hat mit Marcels Schlüssel die alte Tür geöffnet. Lena hat Fotos gemacht. Oratio hat überall gesucht, unter den Ziegeln nachgesehen und eine kleine Metallbox gefunden."],
      ["Sur le toit, le vent **a soufflé** fort. Lena **a perdu** son bonnet, Hugo **a crié** de joie et Odile, restée en bas, **a regardé** par la fenêtre. Personne n'**a eu** peur. Ils **ont ri** tous ensemble, même Oratio.", "Auf dem Dach hat der Wind stark geweht. Lena hat ihre Mütze verloren, Hugo hat vor Freude geschrien, und Odile, die unten geblieben war, hat aus dem Fenster geschaut. Niemand hat Angst gehabt. Sie haben alle zusammen gelacht, sogar Oratio."],
      ["Dans la boîte, il n'y avait pas de condensateur, mais un deuxième papier. Marcel **a écrit** : « Tu **as bien commencé**. Maintenant, **as-tu compris** ce que la lumière veut dire ? » Odile **a souri** : « Il **a toujours aimé** les jeux. » Oratio, lui, **n'a pas dormi** de la nuit.", "In der Box war kein Kondensator, aber ein zweiter Zettel. Marcel hatte geschrieben: „Du hast gut angefangen. Hast du nun verstanden, was das Licht bedeutet?“ Odile lächelte: „Er hat Spiele immer geliebt.“ Oratio hat die ganze Nacht nicht geschlafen."],
      ["Oratio **a ouvert** la boîte sur la table de la cuisine. Il **a lu** le papier deux fois. Puis il **a téléphoné** à Karim : « Nous **avons trouvé** un indice. » Karim **a répondu** tout de suite : « **J'ai** déjà **compris**, je crois. Rendez-vous demain à la Saône ! »", "Oratio hat die Box auf dem Küchentisch geöffnet. Er hat den Zettel zweimal gelesen. Dann hat er Karim angerufen: „Wir haben einen Hinweis gefunden.“ Karim hat sofort geantwortet: „Ich habe, glaube ich, schon verstanden. Treffen wir uns morgen an der Saône!“"]
    ], "→ Le papier donne une adresse : un vieux pont sur la Saône."),
    p("Das **passé composé** ist die Vergangenheit der Alltagssprache für abgeschlossene Handlungen. Es besteht aus dem Präsens von **avoir** (oder être) plus dem **Partizip Perfekt** (participe passé)."),
    h("Das Partizip bilden"),
    tb(["Infinitiv", "Endung", "Partizip", "Beispiel"], [
      ["-er (parler)", "-é", "parlé", "j'ai parlé"],
      ["-ir (finir)", "-i", "fini", "tu as fini"],
      ["-re (vendre)", "-u", "vendu", "il a vendu"]
    ]),
    ex([
      ["Hier, j'ai travaillé jusqu'à six heures.", "Gestern habe ich bis sechs Uhr gearbeitet."],
      ["Nous avons mangé au restaurant.", "Wir haben im Restaurant gegessen."],
      ["Elle a fini son projet.", "Sie hat ihr Projekt beendet."],
      ["Ils ont vendu leur voiture.", "Sie haben ihr Auto verkauft."]
    ]),
    h("Wichtige unregelmäßige Partizipien"),
    tb(["Infinitiv", "Partizip", "Infinitiv", "Partizip"], [
      ["avoir", "eu", "être", "été"],
      ["faire", "fait", "dire", "dit"],
      ["prendre", "pris", "mettre", "mis"],
      ["voir", "vu", "pouvoir", "pu"],
      ["vouloir", "voulu", "devoir", "dû"],
      ["savoir", "su", "boire", "bu"],
      ["lire", "lu", "écrire", "écrit"],
      ["ouvrir", "ouvert", "recevoir", "reçu"]
    ]),
    h("Verneinung und Frage"),
    p("Bei der Verneinung umschließen **ne … pas** das Hilfsverb: *Je n'ai pas mangé.* Bei der Frage mit Inversion wird das Hilfsverb umgestellt: *As-tu fini ?* Mit est-ce que: *Est-ce que tu as fini ?*"),
    ex([
      ["Je n'ai pas compris.", "Ich habe nicht verstanden."],
      ["Tu as vu ce film ?", "Hast du diesen Film gesehen?"],
      ["Elle n'a jamais pris l'avion.", "Sie ist nie geflogen.", "Bei ne … jamais / rien / plus steht das Partizip nach dem zweiten Teil."]
    ]),
    h("Zeitangaben"),
    voc("Typische Signalwörter", [
      ["hier", "gestern"], ["avant-hier", "vorgestern"], ["la semaine dernière", "letzte Woche"], ["le mois dernier", "letzten Monat"], ["l'année dernière", "letztes Jahr"],
      ["il y a trois jours", "vor drei Tagen"], ["ce matin", "heute Morgen"], ["tout à l'heure", "vorhin"], ["déjà / pas encore", "schon / noch nicht"]
    ]),
    tip("Im Gesprochenen wird das passé composé für fast alle abgeschlossenen Handlungen genutzt. Das passé simple (il parla) findet man nur in der Literatur – du musst es zuerst nur erkennen."),
    dlg("Ce week-end", [
      ["A", "Qu'est-ce que tu as fait ce week-end ?", "Was hast du dieses Wochenende gemacht?"],
      ["B", "Samedi, j'ai visité un musée, puis j'ai mangé avec des amis.", "Samstag habe ich ein Museum besucht, dann habe ich mit Freunden gegessen."],
      ["A", "Et dimanche ?", "Und Sonntag?"],
      ["B", "J'ai dormi jusqu'à midi et j'ai regardé un film.", "Ich habe bis Mittag geschlafen und einen Film angeschaut."]
    ]),
    D.krass([
      ["Beim **passé composé** hört man den Unterschied zwischen Gegenwart und Vergangenheit bei *-er*-Verben oft gar nicht: *je mange* – *j'ai mangé* ([mãʒ] / [mãʒe]) – nur die Endung -é klingt.", "*mange* / *ai mangé* : seul -é change le son."],
      ["**Hilfsverb avoir** ist bei über 90 % der Verben richtig. Deutsch sagt oft *sein* (*ich bin gelaufen*), Französisch *avoir*: *J'ai couru.* Nur etwa 17 Verben und die reflexiven nehmen *être*.", "*avoir* : auxiliaire dominant."],
      ["**Verneinung:** *ne … pas* umschließt das **Hilfsverb**: *Je n'ai pas dormi.* Das Partizip bleibt hinten – anders als in der gesprochenen Sprache, wo man das *ne* oft weglässt: *J'ai pas dormi.*", "*Je n'ai pas dormi* ; à l'oral : *J'ai pas dormi*."]
    ]),
    D.tief(["Vertiefung: Partizipien bilden", "Approfondissement : former le participe"], [
      ["**-er → -é:** *parler → parlé, trouver → trouvé*. **-ir → -i:** *finir → fini, choisir → choisi*. **-re → -u:** *vendre → vendu, attendre → attendu*.", "**Participes réguliers** : -é, -i, -u."],
      ["**Unregelmäßig (zum Auswendiglernen):** *avoir → eu, être → été, faire → fait, dire → dit, écrire → écrit, prendre → pris, mettre → mis, voir → vu, boire → bu, lire → lu, pouvoir → pu, vouloir → voulu*.", "**Irréguliers** : *eu, été, fait, dit, écrit, pris, mis, vu, bu, lu*."],
      ["**Stellung:** *Adverb* nach dem Hilfsverb: *J'ai déjà fini. J'ai bien dormi. Il n'a jamais compris.* Pronomen davor: *Je l'ai trouvé.*", "*déjà, bien, jamais* après l'auxiliaire."],
      ["**Fragen:** *Tu as compris ?* (Intonation) – *As-tu compris ?* (Inversion, formell) – *Est-ce que tu as compris ?* (neutral). Alle drei sind richtig.", "**Questions** : intonation, inversion, *est-ce que*."]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Hugo a ouvert la porte avec la clé de Marcel.", true, "Hugo a ouvert la vieille porte."),
      tf("Oratio a trouvé le condensateur dans la boîte.", false, "Il y avait un deuxième papier."),
      tf("Oratio a bien dormi.", false, "Il n'a pas dormi de la nuit.")
    ]),
    xg("Übung 1 – Passé composé", "Exercice 1 – Passé composé", [
      gap("Hier, j'___ travaillé. (avoir)", "ai", "j'ai travaillé."),
      gap("Nous avons ___ au restaurant. (manger)", "mangé", "mangé."),
      gap("Elle a ___ son devoir. (finir)", "fini", "fini."),
      gap("Tu as ___ ce film ? (voir)", "vu", "vu."),
      gap("Ils ont ___ un gâteau. (faire)", "fait", "fait."),
      mc("Welches Partizip gehört zu *prendre*?", ["prendu", "pris", "prit", "pri"], 1, "prendre → pris."),
      mc("Welcher Satz ist richtig verneint?", ["Je ne pas ai mangé.", "Je n'ai pas mangé.", "Je ai pas mangé.", "Je n'ai mangé pas."], 1, "ne + avoir + pas + Partizip."),
      ord(["Nous", "avons", "visité", "Paris", "l'été", "dernier", "."], "Nous avons visité Paris l'été dernier .", "Subjekt – avoir – Partizip – Objekt – Zeit."),
      mat([["j'ai fait", "ich habe gemacht"], ["j'ai dit", "ich habe gesagt"], ["j'ai bu", "ich habe getrunken"], ["j'ai écrit", "ich habe geschrieben"], ["j'ai lu", "ich habe gelesen"]])
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gn("trouver → Hier, j'ai ___ une boîte. (Partizip)", "trouvé", "trouver → trouvé."),
      gn("prendre → Lena a ___ des photos. (Partizip)", "pris", "prendre → pris."),
      gn("écrire → Marcel a ___ une lettre. (Partizip)", "écrit", "écrire → écrit."),
      gn("avoir → Nous avons ___ de la chance. (Partizip, avoir)", "eu", "avoir → eu."),
      mc("Wo steht *pas*?", ["Je n'ai pas dormi.", "Je ne pas ai dormi.", "Je n'ai dormi pas."], 0, "ne + avoir + pas + participe."),
      ord(["Tu", "as", "bien", "commencé."], "Tu as bien commencé.")
    ])
  ]
});

D.add({ id: "a2-pc-etre", lv: "A2", t: ["Passé composé mit être und Angleichung", "Le passé composé avec être"], s: ["Bewegungsverben, Reflexivverben, Angleichung des Partizips.", "Verbes de mouvement, accord du participe."], k: "passe compose etre aller venir partir arriver naitre mourir reflexiv angleichung accord participe vandertrampe",
  b: [
    D.story("Nous sommes allés au pont", [
      ["Ils **sont sortis** de la maison à six heures et demie. Il faisait encore nuit. Les rues **sont restées** vides, et seul un boulanger **est passé** en vélo. Oratio **est monté** dans le bus avec les autres.", "Sie sind um halb sieben aus dem Haus gegangen. Es war noch dunkel. Die Straßen sind leer geblieben, und nur ein Bäcker ist mit dem Fahrrad vorbeigefahren. Oratio ist mit den anderen in den Bus gestiegen."],
      ["Le lendemain matin, Oratio, Lena et Karim **sont partis** tôt. Ils **sont descendus** à la Saône et **sont arrivés** devant un vieux pont en pierre. « Le papier dit : « Là où l'eau chante » », lit Lena. Ils **sont restés** longtemps sans rien dire. Puis Karim **est tombé** presque dans l'eau en se penchant.", "Am nächsten Morgen sind Oratio, Lena und Karim früh aufgebrochen. Sie sind zur Saône hinuntergegangen und vor einer alten Steinbrücke angekommen. „Der Zettel sagt: ‚Dort, wo das Wasser singt‘“, liest Lena. Sie sind lange geblieben, ohne etwas zu sagen. Dann ist Karim fast ins Wasser gefallen, als er sich vorbeugte."],
      ["Karim **est arrivé** le premier, avec des croissants et un thermos de café. « Vous **êtes venus** à l'heure, bravo ! » Lena **est descendue** sur le quai, **est allée** jusqu'au bord de l'eau et **est revenue** avec un sourire mystérieux.", "Karim ist als Erster angekommen, mit Croissants und einer Thermoskanne Kaffee. „Ihr seid pünktlich gekommen, bravo!“ Lena ist auf den Kai hinuntergegangen, bis ans Wasser gelaufen und mit einem geheimnisvollen Lächeln zurückgekommen."],
      ["« Écoutez ! » Oratio **est resté** immobile. Sous le pont, l'eau coule dans un tuyau métallique et fait un petit bruit musical. Marcel **est venu** ici, c'est sûr. Lena **est entrée** dans l'ombre du pont et **est ressortie** avec un petit sac étanche. Elle sourit : « Voilà la suite. »", "„Hört mal!“ Oratio ist reglos stehen geblieben. Unter der Brücke fließt das Wasser durch ein Metallrohr und macht ein kleines musikalisches Geräusch. Marcel ist sicher hierhergekommen. Lena ist in den Schatten der Brücke gegangen und mit einer kleinen wasserdichten Tasche wieder herausgekommen. Sie lächelt: „Hier ist die Fortsetzung.“"],
      ["Ils **sont rentrés** avec le petit sac étanche. Dans le bus, personne n'**est descendu** : tous voulaient l'ouvrir ensemble. « Chez Odile, dit Oratio. Je ne veux pas **être tombé** dans un piège sans elle. » Hugo, lui, **est déjà devenu** impatient.", "Sie sind mit der kleinen wasserdichten Tasche zurückgekehrt. Im Bus ist niemand ausgestiegen: Alle wollten sie gemeinsam öffnen. „Bei Odile“, sagt Oratio. „Ich will nicht ohne sie in eine Falle getappt sein.“ Hugo ist schon ungeduldig geworden."]
    ], "→ Dans le sac, il y a un petit enregistreur à cassette. Et une voix…"),
    p("Etwa **15 Verben** (meist Bewegung oder Zustandsänderung) und alle **reflexiven Verben** bilden das passé composé mit **être**. Dann wird das Partizip wie ein Adjektiv an das **Subjekt** angeglichen."),
    h("Die Verben mit être (DR & MRS VANDERTRAMP)"),
    tb(["Infinitiv", "Partizip", "Bedeutung"], [
      ["aller", "allé", "gehen, fahren"], ["venir", "venu", "kommen"], ["arriver", "arrivé", "ankommen"], ["partir", "parti", "weggehen, abreisen"],
      ["entrer", "entré", "hineingehen"], ["sortir", "sorti", "hinausgehen"], ["monter", "monté", "hinaufgehen"], ["descendre", "descendu", "hinuntergehen"],
      ["rester", "resté", "bleiben"], ["tomber", "tombé", "fallen"], ["naître", "né", "geboren werden"], ["mourir", "mort", "sterben"],
      ["retourner", "retourné", "zurückkehren"], ["devenir", "devenu", "werden"], ["passer", "passé", "vorbeigehen"]
    ]),
    h("Angleichung (accord)"),
    tb(["Subjekt", "Beispiel"], [
      ["männlich Singular", "Il est allé au cinéma."],
      ["weiblich Singular (+ e)", "Elle est allée au cinéma."],
      ["männlich Plural (+ s)", "Ils sont allés au cinéma."],
      ["weiblich Plural (+ es)", "Elles sont allées au cinéma."]
    ], "Bei *nous* und *vous* richtet sich die Endung nach den Personen: Nous sommes allées (nur Frauen)."),
    ex([
      ["Je suis arrivé(e) à huit heures.", "Ich bin um acht Uhr angekommen."],
      ["Marie est partie hier soir.", "Marie ist gestern Abend abgereist."],
      ["Ils sont restés à la maison.", "Sie sind zu Hause geblieben."]
    ]),
    h("Reflexive Verben"),
    ex([
      ["Elle s'est levée à sept heures.", "Sie ist um sieben Uhr aufgestanden."],
      ["Nous nous sommes couchés tard.", "Wir sind spät schlafen gegangen."],
      ["Je ne me suis pas dépêché.", "Ich habe mich nicht beeilt."]
    ]),
    warn("Bei einigen Verben (monter, descendre, sortir, passer, retourner) gilt avoir, wenn ein direktes Objekt folgt: *Il a sorti la voiture.* (Er hat das Auto herausgefahren) aber *Il est sorti.* (Er ist hinausgegangen)."),
    h("Angleichung bei avoir"),
    p("Bei avoir gleicht man das Partizip **nur** an, wenn das direkte Objekt **davor** steht: *Les pommes que j'ai achetées.* (aber: *J'ai acheté des pommes.*)."),
    dlg("Hier soir", [
      ["A", "À quelle heure es-tu rentré hier ?", "Um wie viel Uhr bist du gestern zurückgekommen?"],
      ["B", "Je suis rentré vers minuit. Et toi, tu es sortie avec Léa ?", "Ich bin gegen Mitternacht zurückgekommen. Und du, bist du mit Léa ausgegangen?"],
      ["A", "Oui, nous sommes allées au cinéma.", "Ja, wir sind ins Kino gegangen."]
    ]),
    D.krass([
      ["**17 Verben** (die „Maison d'être“-Verben) bilden das Perfekt mit **être**: *aller, venir, arriver, partir, entrer, sortir, monter, descendre, naître, mourir, rester, tomber, passer, retourner, rentrer, devenir, revenir*. Dazu **alle reflexiven**.", "**Verbes avec être** : mouvement, changement d'état + pronominaux."],
      ["Mit **être** wird das Partizip **angeglichen**: *Elle est partie. Ils sont partis. Elles sont parties.* – Ein häufiger Fehler bei Deutschsprachigen: das **-e** bei Frauen vergessen.", "Accord avec le sujet : *elle est partie*."],
      ["Dieselben Verben können mit **avoir** stehen, wenn sie ein **Objekt** haben: *Il a monté les valises.* (Er hat die Koffer hochgetragen) – *Il est monté.* (Er ist hochgegangen).", "*monter, descendre, sortir, passer* + objet : **avoir**."]
    ]),
    D.tief(["Vertiefung: avoir oder être?", "Approfondissement : avoir ou être ?"], [
      ["**être:** Bewegungs- und Zustandsverben (*aller, venir, arriver, partir, entrer, sortir, monter, descendre, tomber, rester, naître, mourir*) und alle **reflexiven Verben**: *je me suis levé(e)*.", "**être** : mouvement + pronominaux."],
      ["**Angleichung:** *Elle est allée.* (+e), *Ils sont arrivés.* (+s), *Elles sont tombées.* (+es), *Nous sommes parti(e)s.* (je nach Geschlecht).", "**Accord** : e, s, es."],
      ["**Reflexiv:** *Elle s'est levée.* – aber: *Elle s'est lavé les mains.* (kein Angleichen, weil das Objekt *les mains* nach dem Verb steht).", "*Elle s'est lavé les mains* (pas d'accord)."],
      ["**Doppelte Verwendung:** *Il a descendu l'escalier* (Objekt!) vs. *Il est descendu.* *J'ai sorti la voiture* vs. *Je suis sorti.*", "**Double usage** : objet direct → *avoir*."]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Karim est tombé dans l'eau.", false, "Presque dans l'eau."),
      tf("Lena a trouvé un sac étanche.", true, "Elle est ressortie avec un petit sac."),
      tf("Ils sont partis tard.", false, "Tôt.")
    ]),
    xg("Übung 1 – être oder avoir?", "Exercice 1 – être ou avoir ?", [
      gap("Elle est ___ à Paris. (aller, weiblich)", "allée", "allée."),
      gap("Ils sont ___ hier. (partir)", "partis", "partis."),
      gap("Nous sommes ___ à la maison. (rester, Frauen)", "restées", "restées."),
      gap("Je me suis ___ à sept heures. (lever, Mann)", "levé", "levé."),
      mc("Welches Hilfsverb: Il ___ arrivé.", ["a", "est", "ont", "sont"], 1, "arriver + être."),
      mc("Welches Hilfsverb: J'___ mangé.", ["suis", "ai", "es", "ont"], 1, "manger + avoir."),
      mc("Welche Form ist richtig? Elles sont …", ["arrivé", "arrivés", "arrivées", "arrivée"], 2, "weiblich Plural: arrivées."),
      ord(["Marie", "est", "née", "en", "1990", "."], "Marie est née en 1990 .", "naître + être, Angleichung."),
      mat([["je suis allé", "ich bin gegangen"], ["elle est venue", "sie ist gekommen"], ["ils sont partis", "sie sind abgereist"], ["on est resté", "man ist geblieben"], ["je suis né", "ich bin geboren"]])
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gn("aller → Elle est ___ au pont. (Partizip, weiblich)", "allée", "allée (+e)."),
      gn("arriver → Ils sont ___ en retard. (Partizip, männlich Pl.)", "arrivés", "arrivés (+s)."),
      gn("partir → Elles sont ___ ensemble. (Partizip, weiblich Pl.)", "parties", "parties (+es)."),
      mc("Welches Hilfsverb ist richtig? „Il ___ monté l'escalier.“", ["est", "a", "as"], 1, "Mit Objekt: avoir."),
      mc("Welcher Satz ist richtig?", ["Je suis levé.", "Je me suis levé.", "J'ai me levé."], 1, "Reflexiv: je me suis levé."),
      ord(["Elle", "est", "tombée", "dans", "l'eau."], "Elle est tombée dans l'eau.")
    ])
  ]
});

D.add({ id: "a2-imparfait", lv: "A2", t: ["Das imparfait", "L'imparfait"], s: ["Beschreibende Vergangenheit: Gewohnheiten, Zustände, Hintergrund.", "Habitudes et descriptions dans le passé."], k: "imparfait vergangenheit gewohnheit beschreibung etais avais j'habitais nous parlions c'etait",
  b: [
    D.story("Quand Marcel était jeune", [
      ["Odile **allume** la lampe du salon. Dehors, il **pleuvait** doucement. Elle **s'asseyait** toujours dans le même fauteuil, celui de Marcel. Ce soir-là, elle **avait** un petit sourire triste. « Je vais vous raconter une histoire, **disait**-elle. »", "Odile schaltet die Lampe im Wohnzimmer ein. Draußen regnete es leise. Sie setzte sich immer in denselben Sessel, den von Marcel. An diesem Abend hatte sie ein kleines trauriges Lächeln. „Ich erzähle euch eine Geschichte“, sagte sie."],
      ["Le soir, Odile **raconte**. « Quand Marcel **était** jeune, il **travaillait** dans une usine. Le soir, il **réparait** des radios pour les voisins. Il **aimait** la musique, mais il n'**avait** pas d'argent pour des disques. Alors il **faisait** ses propres appareils. »", "Am Abend erzählt Odile. „Als Marcel jung war, arbeitete er in einer Fabrik. Abends reparierte er Radios für die Nachbarn. Er liebte die Musik, aber er hatte kein Geld für Schallplatten. Also baute er seine eigenen Geräte.“"],
      ["« À cette époque, **nous habitions** dans un petit appartement. **Il y avait** une seule pièce, un lit, une table et la radio. **Nous n'avions pas** beaucoup d'argent, mais **nous étions** heureux. Marcel **chantait** en réparant, et **moi**, je **dansais** dans la cuisine. »", "„Damals wohnten wir in einer kleinen Wohnung. Es gab nur einen Raum, ein Bett, einen Tisch und das Radio. Wir hatten nicht viel Geld, aber wir waren glücklich. Marcel sang beim Reparieren, und ich tanzte in der Küche.“"],
      ["« Et vous, Mamie ? demande Lena. – Moi, je **lisais** beaucoup, et je **chantais** à la chorale. Un jour, Marcel **est venu** réparer la radio de l'église… » Odile sourit en regardant la photo. « Ce jour-là, il **pleuvait** et il **portait** un grand manteau noir. Je **pensais** qu'il était un voleur ! »", "„Und Sie, Mamie?“, fragt Lena. – „Ich las viel und sang im Chor. Eines Tages kam Marcel, um das Radio der Kirche zu reparieren …“ Odile lächelt beim Blick auf das Foto. „An diesem Tag regnete es, und er trug einen großen schwarzen Mantel. Ich dachte, er wäre ein Dieb!“"],
      ["Lena **écoutait** sans bouger. Hugo **jouait** avec le bord de son pull, comme quand il **était** petit. Oratio **regardait** la flamme de la bougie. Il **pensait** à son propre grand-père, à Munich, qui **réparait** lui aussi des horloges dans une petite cave.", "Lena hörte reglos zu. Hugo spielte mit dem Saum seines Pullovers, wie als er klein war. Oratio sah in die Kerzenflamme. Er dachte an seinen eigenen Großvater in München, der ebenfalls in einem kleinen Keller Uhren reparierte."]
    ], "→ Hugo demande : « Et le jour où il a disparu ? »"),
    p("Das **imparfait** beschreibt, **wie es war**: Zustände, Gewohnheiten, Hintergrund. Es hat keinen klaren Anfang oder Ende. Die Endungen sind für alle Verben gleich."),
    h("Bildung"),
    p("Stamm der **nous**-Form im Präsens (ohne -ons) + **-ais, -ais, -ait, -ions, -iez, -aient**."),
    tb(["", "parler (nous parlons)", "finir (nous finissons)", "avoir (nous avons)"], [
      ["je", "je parlais", "je finissais", "j'avais"], ["tu", "tu parlais", "tu finissais", "tu avais"], ["il / elle", "il parlait", "il finissait", "il avait"],
      ["nous", "nous parlions", "nous finissions", "nous avions"], ["vous", "vous parliez", "vous finissiez", "vous aviez"], ["ils / elles", "ils parlaient", "ils finissaient", "ils avaient"]
    ], "Einzige Ausnahme beim Stamm: **être** → j'**ét**ais, tu étais, il était, nous étions, vous étiez, ils étaient."),
    h("Wann benutzt man das imparfait?"),
    ul([
      "**Gewohnheit:** *Quand j'étais enfant, je jouais au football tous les jours.* – Als Kind spielte ich jeden Tag Fußball.",
      "**Beschreibung / Zustand:** *Il faisait beau, le ciel était bleu.* – Es war schön, der Himmel war blau.",
      "**Gleichzeitigkeit im Hintergrund:** *Pendant que je cuisinais, il regardait la télé.*",
      "**Alter und Gefühle:** *J'avais dix ans. J'étais triste.*"
    ]),
    ex([
      ["Avant, nous habitions à Lyon.", "Früher wohnten wir in Lyon."],
      ["Il pleuvait quand je suis sorti.", "Es regnete, als ich hinausging."],
      ["C'était une belle journée.", "Es war ein schöner Tag."]
    ]),
    voc("Signalwörter für das imparfait", [
      ["souvent", "oft"], ["toujours", "immer"], ["tous les jours", "jeden Tag"], ["autrefois / avant", "früher"], ["pendant que", "während"], ["d'habitude", "gewöhnlich"], ["chaque été", "jeden Sommer"]
    ]),
    dlg("Quand j'étais petit", [
      ["A", "Tu habitais où quand tu étais petit ?", "Wo hast du gewohnt, als du klein warst?"],
      ["B", "J'habitais dans un petit village. Nous avions un grand jardin.", "Ich wohnte in einem kleinen Dorf. Wir hatten einen großen Garten."],
      ["A", "Et qu'est-ce que tu faisais le week-end ?", "Und was hast du am Wochenende gemacht?"],
      ["B", "Je jouais dehors avec mes frères.", "Ich habe draußen mit meinen Brüdern gespielt."]
    ]),
    D.krass([
      ["Der **imparfait** hat **immer dieselbe Stammform**: Nimm *nous* im Präsens und streiche *-ons*: *nous parlons → parl-*, *nous finissons → finiss-*. Nur **être** ist anders: *ét-*.", "**Imparfait** : radical de *nous* + -ais, -ais, -ait, -ions, -iez, -aient."],
      ["**Beschreibung und Gewohnheit:** *Il pleuvait* (es regnete), *Je lisais chaque soir* (ich las jeden Abend). Das Deutsche nutzt das Präteritum **und** das Perfekt – das Französische trennt klar.", "*imparfait* = décor, habitude."],
      ["Der imparfait ist die Zeit der Erinnerungen und Märchen: *Il était une fois…* (Es war einmal …). Wer ihn gut beherrscht, klingt **erzählend**.", "*Il était une fois…*"]
    ]),
    D.tief(["Vertiefung: Imparfait bilden und verwenden", "Approfondissement : former et employer l'imparfait"], [
      ["**Endungen:** *je parlais, tu parlais, il parlait, nous parlions, vous parliez, ils parlaient*. Die Endungen klingen bei *-ais/-ait/-aient* **gleich** [ɛ].", "**Terminaisons** : -ais, -ais, -ait, -ions, -iez, -aient."],
      ["**Besonderheiten:** *manger → je mangeais*, *commencer → je commençais* (g und c bleiben weich), *étudier → nous étudiions*.", "*je mangeais*, *je commençais*."],
      ["**Gebrauch:** (1) **Gewohnheit:** *Chaque été, nous allions à la mer.* (2) **Beschreibung:** *Il était grand.* (3) **gleichzeitige Handlung:** *Elle lisait pendant qu'il travaillait.*", "**Emploi** : habitude, description, simultanéité."],
      ["**Signalwörter:** *souvent, toujours, chaque jour, d'habitude, autrefois, à cette époque, quand j'étais petit*.", "**Marqueurs** : *souvent, autrefois, d'habitude*."]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Marcel travaillait dans une usine.", true, "Il travaillait dans une usine."),
      tf("Odile chantait dans une chorale.", true, "Je chantais à la chorale."),
      tf("Odile pensait que Marcel était riche.", false, "Elle pensait qu'il était un voleur.")
    ]),
    xg("Übung 1 – Imparfait", "Exercice 1 – Imparfait", [
      gap("Quand j'___ petit, je jouais. (être)", "étais", "j'étais."),
      gap("Nous ___ à Paris. (habiter)", "habitions", "nous habitions."),
      gap("Il ___ beau. (faire)", "faisait", "il faisait."),
      gap("Ils ___ des vélos. (avoir)", "avaient", "ils avaient."),
      gap("Tu ___ souvent au cinéma. (aller)", "allais", "tu allais."),
      mc("Welcher Satz beschreibt eine Gewohnheit?", ["Hier, j'ai mangé.", "Chaque été, nous allions à la mer.", "Il est parti.", "J'ai fini."], 1, "chaque été → imparfait."),
      mc("Der Stamm von *finir* im imparfait:", ["fin-", "finiss-", "finis-", "fini-"], 1, "nous finissons → finiss-."),
      ord(["Quand", "j'", "étais", "enfant", ",", "je", "jouais", "dehors", "."], "Quand j' étais enfant , je jouais dehors .", "imparfait für Gewohnheit."),
      mat([["j'étais", "ich war"], ["il avait", "er hatte"], ["nous allions", "wir gingen"], ["ils faisaient", "sie machten"], ["tu disais", "du sagtest"]])
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gn("avoir → Quand j'étais petit, j'___ un chien. (imparfait)", "avais", "j'avais."),
      gn("être → Il ___ jeune. (imparfait)", "était", "il était."),
      gn("faire → Nous ___ du vélo. (imparfait)", "faisions", "nous faisions."),
      gn("manger → Je ___ du pain. (imparfait)", "mangeais", "je mangeais (mit e!)."),
      mc("Welcher Satz beschreibt eine Gewohnheit?", ["Hier, il a plu.", "Chaque été, nous allions à la mer.", "J'ai fini."], 1, "Gewohnheit: imparfait."),
      ord(["Il", "pleuvait", "et", "il", "portait", "un", "manteau."], "Il pleuvait et il portait un manteau.")
    ])
  ]
});

D.add({ id: "a2-pc-imp", lv: "A2", t: ["Passé composé oder imparfait?", "Passé composé ou imparfait ?"], s: ["Handlung gegen Hintergrund; Regeln, Beispiele, Erzählung.", "Raconter au passé."], k: "passe compose imparfait unterschied erzaehlung hintergrund handlung quand pendant soudain",
  b: [
    D.story("Il pleuvait quand…", [
      ["Il **était** presque minuit. Odile **buvait** son thé à petites gorgées. Dehors, le vent **faisait** claquer les volets. Oratio **sentait** qu'elle **allait** dire quelque chose d'important. Elle **posa** sa tasse.", "Es war fast Mitternacht. Odile trank ihren Tee in kleinen Schlucken. Draußen ließ der Wind die Fensterläden klappern. Oratio spürte, dass sie etwas Wichtiges sagen würde. Sie stellte ihre Tasse ab."],
      ["Odile continue : « Un soir, il **pleuvait** fort. Marcel **réparait** une radio quand quelqu'un **a frappé** à la porte. C'**était** un homme en costume qui **voulait** acheter la boutique. Marcel **a dit** non. L'homme **est parti** en colère. »", "Odile erzählt weiter: „Eines Abends regnete es stark. Marcel reparierte gerade ein Radio, als jemand an die Tür klopfte. Es war ein Mann im Anzug, der den Laden kaufen wollte. Marcel sagte Nein. Der Mann ging wütend weg.“"],
      ["« Cet homme **portait** une cravate rouge, **dit** Odile. Je m'en souviens très bien : elle **brillait** sous la lumière. Il **parlait** poliment, mais ses yeux **étaient** froids. Marcel, lui, **regardait** la radio, et il **tenait** un tournevis dans la main. »", "„Dieser Mann trug eine rote Krawatte“, sagt Odile. „Ich erinnere mich genau: Sie glänzte im Licht. Er sprach höflich, aber seine Augen waren kalt. Marcel dagegen sah das Radio an und hielt einen Schraubenzieher in der Hand.“"],
      ["« C'était **qui** ? demande Oratio. – Un certain Garnier. Le père de **votre** Garnier, probablement. Et ce soir-là, Marcel **a caché** quelque chose : pendant que je **dormais**, il **a travaillé** toute la nuit. Le lendemain, la radio **était** différente. Elle **avait** une voix. »", "„Wer war das?“, fragt Oratio. – „Ein gewisser Garnier. Wahrscheinlich der Vater Ihres Garniers. Und an diesem Abend versteckte Marcel etwas: Während ich schlief, arbeitete er die ganze Nacht. Am nächsten Tag war das Radio anders. Es hatte eine Stimme.“"],
      ["« Quand l'homme **est sorti**, il **faisait** nuit. Marcel **a fermé** la porte à clé, **a éteint** la lumière et **a murmuré** : « Ils ne l'auront jamais. » Je **dormais** presque, mais je l'**ai entendu**. » Oratio **sentait** son cœur battre dans sa gorge.", "„Als der Mann hinausging, war es Nacht. Marcel schloss die Tür ab, löschte das Licht und murmelte: ‚Sie werden es nie bekommen.‘ Ich schlief fast, aber ich habe es gehört.“ Oratio spürte sein Herz im Hals schlagen."]
    ], "→ Ce soir-là, quelqu'un a suivi Oratio dans la rue."),
    p("In einer Erzählung wechseln beide Zeiten. Merke dir das Bild einer Bühne: Das **imparfait** ist die **Kulisse** (wie es war), das **passé composé** sind die **Ereignisse** (was geschah)."),
    tb(["", "passé composé", "imparfait"], [
      ["Funktion", "abgeschlossene Handlung", "Zustand, Beschreibung, Gewohnheit"],
      ["Dauer", "einmalig, zeitlich begrenzt", "ohne Anfang und Ende"],
      ["Signalwörter", "hier, soudain, un jour, tout à coup", "souvent, toujours, d'habitude, pendant que"],
      ["Frage", "Was ist passiert?", "Wie war es?"]
    ]),
    ex([
      ["Il pleuvait quand je suis sorti.", "Es regnete, als ich hinausging.", "Hintergrund: Regen (imparfait); Ereignis: hinausgehen (passé composé)."],
      ["Je lisais quand le téléphone a sonné.", "Ich las, als das Telefon klingelte."],
      ["Pendant que nous mangions, il est arrivé.", "Während wir aßen, kam er an."]
    ]),
    h("Verben, die den Sinn ändern"),
    tb(["Verb", "imparfait", "passé composé"], [
      ["savoir", "Je savais la réponse. (ich wusste)", "J'ai su la réponse. (ich erfuhr)"],
      ["pouvoir", "Je pouvais venir. (ich hätte können)", "J'ai pu venir. (es gelang mir)"],
      ["vouloir", "Je voulais partir. (ich wollte)", "J'ai voulu partir. (ich versuchte)"]
    ]),
    dlg("Une histoire", [
      ["A", "Pourquoi tu es arrivé en retard ?", "Warum bist du zu spät gekommen?"],
      ["B", "Il y avait beaucoup de circulation, et j'ai raté mon bus.", "Es gab viel Verkehr, und ich habe meinen Bus verpasst."],
      ["A", "Il faisait mauvais aussi ?", "War das Wetter auch schlecht?"],
      ["B", "Oui, il pleuvait, donc j'ai pris un taxi.", "Ja, es regnete, also habe ich ein Taxi genommen."]
    ]),
    D.krass([
      ["**Imparfait = Hintergrund, passé composé = Vordergrund:** *Il pleuvait* (Kulisse) *quand j'ai frappé* (Ereignis). So sieht die Erzählung aus wie eine Bühne: erst die Szene, dann die Handlung.", "*imparfait* = décor ; *passé composé* = action."],
      ["**Subito** bedeutet **plötzlich** auf Italienisch – im Französischen sagt man *soudain* oder *tout à coup* und benutzt dann das **passé composé**: *Soudain, la porte s'est ouverte.*", "*soudain* + passé composé."],
      ["Zwei Handlungen gleichzeitig? **Beide imparfait:** *Elle lisait pendant qu'il travaillait.* Eine unterbricht die andere? **imparfait + passé composé.**", "Deux actions simultanées : *imparfait*."]
    ]),
    D.tief(["Vertiefung: Passé composé und Imparfait kombinieren", "Approfondissement : combiner passé composé et imparfait"], [
      ["**Faustregel:** *passé composé* = was **geschah** (Aktion, abgeschlossen), *imparfait* = wie es **war** (Beschreibung, Gewohnheit, Hintergrund).", "**Règle** : *passé composé* = événements ; *imparfait* = cadre."],
      ["**Typische Struktur:** *Il était huit heures. Il faisait beau. Je suis sorti. J'ai rencontré un ami.* – Erst zwei Beschreibungen, dann zwei Handlungen.", "**Structure typique** : cadre + événements."],
      ["**Gleiche Verben, andere Bedeutung:** *Je savais* (ich wusste) – *J'ai su* (ich erfuhr). *Je voulais partir* (ich wollte gern gehen) – *J'ai voulu partir* (ich wollte gehen und tat es).", "*Je savais* / *J'ai su*."],
      ["**Wichtige Signalwörter für das passé composé:** *hier, soudain, un jour, tout à coup, à ce moment-là, une fois, d'abord, puis, enfin*.", "**Marqueurs du passé composé** : *soudain, un jour, d'abord, puis*."]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Marcel a dit oui à l'homme en costume.", false, "Marcel a dit non."),
      tf("Il pleuvait quand l'homme est arrivé.", true, "Il pleuvait fort."),
      tf("La radio avait une voix le lendemain.", true, "Elle avait une voix.")
    ]),
    xg("Übung 1 – Erzählen", "Exercice 1 – Raconter", [
      gap("Il ___ (pleuvoir, imp.) quand je suis sorti.", "pleuvait", "Hintergrund → imparfait."),
      gap("Je lisais quand le téléphone a ___ . (sonner)", "sonné", "Ereignis → passé composé."),
      gap("Hier, j'___ vu un film. (avoir)", "ai", "j'ai vu."),
      gap("Quand j'étais jeune, je ___ au foot. (jouer)", "jouais", "Gewohnheit."),
      mc("Welche Zeit für „plötzlich“?", ["imparfait", "passé composé", "présent", "futur"], 1, "soudain + Ereignis → passé composé."),
      mc("*Elle était fatiguée* ist …", ["ein Ereignis", "eine Beschreibung", "eine Zukunft", "ein Imperativ"], 1, "Zustand → imparfait."),
      ord(["Il", "faisait", "froid", "et", "il", "neigeait", "."], "Il faisait froid et il neigeait .", "Beschreibung: zwei imparfait."),
      mat([["hier", "gestern"], ["soudain", "plötzlich"], ["d'habitude", "gewöhnlich"], ["pendant que", "während"], ["tout à coup", "auf einmal"]])
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gn("Il ___ (pleuvoir, imparfait) fort quand je suis sorti.", "pleuvait", "imparfait : Hintergrund."),
      gn("Soudain, la porte s'___ ouverte. (être, Hilfsverb)", "est", "s'est ouverte."),
      gn("Quand j'___ (être, imparfait) petit, j'habitais à Lyon.", "étais", "imparfait."),
      mc("Welche Zeit passt zu *Soudain* …?", ["imparfait", "passé composé", "présent"], 1, "Soudain + passé composé."),
      mc("Welcher Satz ist richtig?", ["Il pleuvait quand je suis sorti.", "Il a plu quand je sortais.", "Il pleut quand je suis sorti."], 0, "Hintergrund + Ereignis."),
      ord(["Elle", "lisait", "quand", "il", "est", "arrivé."], "Elle lisait quand il est arrivé.")
    ])
  ]
});

D.add({ id: "a2-pronomen", lv: "A2", t: ["Objektpronomen: le, la, les, lui, leur", "Les pronoms compléments"], s: ["Wiederholungen vermeiden: direktes und indirektes Objekt, Stellung.", "COD et COI."], k: "pronomen objektpronomen le la les lui leur me te nous vous cod coi stellung pronoms complements",
  b: [
    D.story("Je la cherche", [
      ["Karim **l'appelle** à huit heures du soir : « Je **te** vois ! Je suis à l'angle de la rue, **tu me** vois ? » Oratio regarde par la fenêtre : personne. « Non, je **ne te** vois **pas**. – Alors, **je te rejoins** ! »", "Karim ruft ihn um acht Uhr abends an: „Ich sehe dich! Ich bin an der Straßenecke, siehst du mich?“ Oratio schaut aus dem Fenster: niemand. „Nein, ich sehe dich nicht.“ – „Dann komme ich zu dir!“"],
      ["Oratio est dans la rue Saint-Jean. Il entend des pas derrière lui. **Il les** compte : un, deux, trois… Quelqu'un le suit. Il tourne à gauche, puis à droite. L'ombre est toujours là. Oratio sort son téléphone : « Karim, tu **m'entends** ? Je crois qu'on **me suit**. »", "Oratio ist in der Rue Saint-Jean. Er hört Schritte hinter sich. Er zählt sie: eins, zwei, drei … Jemand verfolgt ihn. Er biegt links ab, dann rechts. Der Schatten ist immer noch da. Oratio holt sein Handy: „Karim, hörst du mich? Ich glaube, man verfolgt mich.“"],
      ["Dans l'escalier, Oratio **les** croise : deux jeunes filles qui rient. Il **leur** dit bonsoir. Elles **lui** répondent poliment. Puis il entend encore des pas, lents, **derrière lui**. Quelqu'un **l'**observe, il en est sûr. Il **se** retourne : rien.", "Im Treppenhaus begegnet Oratio zwei jungen Mädchen, die lachen. Er sagt ihnen guten Abend. Sie antworten ihm höflich. Dann hört er wieder Schritte, langsam, hinter sich. Jemand beobachtet ihn, da ist er sicher. Er dreht sich um: nichts."],
      ["Karim **le** rassure : « Va chez Odile, je **te** rejoins. » Oratio arrive à la maison. Odile **lui** ouvre. Il raconte tout. Lena **lui** demande : « Tu as bien vu **sa** tête ? – Non. Mais **je la** reconnaîtrais. Il portait une cravate rouge. » Odile devient pâle : « Une cravate rouge… »", "Karim beruhigt ihn: „Geh zu Odile, ich komme zu dir.“ Oratio kommt zum Haus. Odile öffnet ihm. Er erzählt alles. Lena fragt ihn: „Hast du sein Gesicht gut gesehen?“ – „Nein. Aber ich würde es erkennen. Er trug eine rote Krawatte.“ Odile wird blass: „Eine rote Krawatte …“"],
      ["Odile **leur** sert du chocolat chaud. Hugo, en pyjama, écoute au bout de la table. « Une cravate rouge… Moi, **je la** connais ! » dit-il. Tout le monde le regarde. « **Je l'**ai vue à la boulangerie, ce matin. L'homme **nous** regardait. Il achetait **des** croissants. »", "Odile schenkt ihnen heiße Schokolade ein. Hugo, im Pyjama, hört am Tischende zu. „Eine rote Krawatte … die kenne ich!“, sagt er. Alle sehen ihn an. „Ich habe sie heute Morgen in der Bäckerei gesehen. Der Mann hat uns angeschaut. Er hat Croissants gekauft.“"]
    ], "→ Odile sait qui porte toujours une cravate rouge."),
    p("Pronomen ersetzen ein Nomen, das schon genannt wurde. Sie stehen im Französischen **vor dem Verb** (anders als im Deutschen)."),
    h("Direktes Objekt (COD): me, te, le/la, nous, vous, les"),
    tb(["Person", "Pronomen", "Beispiel"], [
      ["mich / dich", "me, te", "Il me voit. · Je te comprends."],
      ["ihn / sie / es", "le, la (l')", "Je le prends. · Je la connais. · Je l'aime."],
      ["uns / euch", "nous, vous", "Elle nous invite."],
      ["sie (Plural)", "les", "Je les achète."]
    ]),
    h("Indirektes Objekt (COI, mit à): me, te, lui, nous, vous, leur"),
    tb(["Person", "Pronomen", "Beispiel"], [
      ["mir / dir", "me, te", "Il me parle."],
      ["ihm / ihr", "lui", "Je lui téléphone."],
      ["uns / euch", "nous, vous", "Elle nous écrit."],
      ["ihnen", "leur", "Je leur donne un cadeau."]
    ]),
    ex([
      ["Tu connais Paul ? – Oui, je le connais.", "Kennst du Paul? – Ja, ich kenne ihn."],
      ["Tu as vu Marie ? – Oui, je l'ai vue.", "Hast du Marie gesehen? – Ja, ich habe sie gesehen.", "Im passé composé gleicht man das Partizip an das davorstehende Objekt an: vue."],
      ["Tu parles à ton frère ? – Oui, je lui parle.", "Sprichst du mit deinem Bruder? – Ja, ich spreche mit ihm."],
      ["Je ne le vois pas.", "Ich sehe ihn nicht.", "Verneinung: ne + Pronomen + Verb + pas."]
    ]),
    h("Stellung mit Infinitiv und Imperativ"),
    ul(["Mit Infinitiv: Pronomen **vor dem Infinitiv**: *Je veux le voir.*", "Bejahter Imperativ: **hinter** dem Verb mit Bindestrich: *Regarde-le !* · *Donne-lui le livre !* · me → moi: *Aide-moi !*", "Verneinter Imperativ: wie normal davor: *Ne le regarde pas !*"]),
    warn("**Verben mit à + Person** haben das indirekte Pronomen lui/leur: parler à, téléphoner à, donner à, écrire à, répondre à, dire à. Ausnahme: *penser à* + Person → *penser à lui* (betontes Pronomen)."),
    dlg("Au bureau", [
      ["A", "Tu as envoyé le rapport à Marc ?", "Hast du den Bericht an Marc geschickt?"],
      ["B", "Oui, je le lui ai envoyé ce matin.", "Ja, ich habe ihn ihm heute Morgen geschickt."],
      ["A", "Et tu as appelé les clients ?", "Und hast du die Kunden angerufen?"],
      ["B", "Je les appelle cet après-midi.", "Ich rufe sie heute Nachmittag an."]
    ]),
    D.krass([
      ["**Zwei Pronomen-Reihen:** direkte Objekte (*le, la, les* = ihn/sie/sie) und indirekte (*lui, leur* = ihm/ihr, ihnen). **me, te, nous, vous** sind für beide gleich: *Il me voit. Il me parle.*", "**COD** : *le, la, les* ; **COI** : *lui, leur* ; *me, te, nous, vous* pour les deux."],
      ["Das Pronomen steht **vor dem Verb**, nicht dahinter wie im Deutschen: *Je la vois.* – *Elle me parle.* Im **passé composé** vor dem Hilfsverb: *Je l'ai vue.* (mit Angleichen!)", "Pronom **avant** le verbe ; au passé composé avant l'auxiliaire."],
      ["**Das Partizip gleicht sich an**, wenn das direkte Objekt davor steht: *J'ai vu la voiture.* → *Je **l'**ai **vue**.* (weiblich +e). *Les lettres ? Je **les** ai **lues**.*", "Accord du participe avec COD placé avant."]
    ]),
    D.tief(["Vertiefung: Objektpronomen", "Approfondissement : pronoms compléments"], [
      ["**COD:** *le* (ihn/es), *la* (sie), *les* (sie Pl.), *me, te, nous, vous*. Vor Vokal: **l'**: *Je l'aime.* **COI:** *lui* (ihm/ihr), *leur* (ihnen), *me, te, nous, vous*.", "**COD / COI**"],
      ["**Wie unterscheide ich?** *Je vois Marie.* (voir + Objekt, kein à) → *Je la vois.* *Je parle à Marie.* (parler + **à**) → *Je lui parle.*", "*à + personne* → *lui/leur*."],
      ["**Imperativ:** *Regarde-le !* (positiv, hinter dem Verb, mit Bindestrich) – *Ne le regarde pas !* (negativ, davor). *Donne-moi* (me → *moi*).", "**Impératif** : *Regarde-le !*"],
      ["**Mit Modalverb:** Das Pronomen steht vor dem **Infinitiv**: *Je veux la voir.* *Il peut m'aider.*", "Avec modal : devant l'infinitif."]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Oratio entend des pas derrière lui.", true, "Il entend des pas derrière lui."),
      tf("Karim est avec Oratio dans la rue.", false, "Il va rejoindre Oratio plus tard."),
      tf("L'homme portait une cravate rouge.", true, "Il portait une cravate rouge.")
    ]),
    xg("Übung 1 – Pronomen", "Exercice 1 – Pronoms", [
      gap("Tu vois Paul ? – Oui, je ___ vois. (ihn)", "le", "le."),
      gap("Tu aimes Marie ? – Oui, je ___ aime. (sie)", "l'", "l'aime."),
      gap("Tu parles à Léa ? – Oui, je ___ parle. (ihr)", "lui", "lui."),
      gap("Tu donnes le livre aux enfants ? – Je ___ le donne. (ihnen)", "leur", "leur."),
      gap("Il ___ voit. (uns)", "nous", "nous."),
      mc("Wie lautet der bejahte Imperativ: „Hilf mir!“", ["Aide-me !", "Aide-moi !", "Me aide !", "Aide me !"], 1, "Aide-moi !"),
      mc("Stellung im Satz: *Je veux ___ voir.* (ihn)", ["le voir", "voir le", "le veux voir", "voir-le"], 0, "Vor dem Infinitiv: le voir."),
      ord(["Je", "ne", "la", "connais", "pas", "."], "Je ne la connais pas .", "ne + Pronomen + Verb + pas."),
      mat([["le", "ihn / es"], ["la", "sie (Sg.)"], ["les", "sie (Pl.)"], ["lui", "ihm / ihr"], ["leur", "ihnen"]])
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gc("Je vois Marie. Je ___ vois. (la/le)", "la", "la = weiblich."),
      gc("Je parle à Marie. Je ___ parle. (lui/la)", "lui", "parler à → lui."),
      gc("Tu aimes ces chansons ? Oui, je ___ aime. (les)", "les", "les chansons."),
      gc("Il a pris les clés. Il ___ a prises. (les)", "les", "les clés → les."),
      mc("Wie sagt man „Sieh ihn an!“?", ["Regarde-le !", "Le regarde !", "Regarde lui !"], 0, "Imperativ positiv: Regarde-le !"),
      ord(["Je", "la", "cherche", "partout."], "Je la cherche partout.")
    ])
  ]
});

D.add({ id: "a2-y-en", lv: "A2", t: ["Die Pronomen y und en", "Les pronoms y et en"], s: ["Ortspronomen y, Mengenpronomen en – Stellung und Beispiele.", "Remplacer un lieu ou une quantité."], k: "pronomen y en ort menge ersetzen il y en a j'y vais j'en veux",
  b: [
    D.story("En bas, dans la cave", [
      ["La cave **sent** le froid et la pierre humide. Oratio **y** descend le premier, avec sa lampe. Lena le suit, Karim aussi. Hugo reste en haut, à la porte, et crie : « Vous **y** voyez quelque chose ? – **Pas encore** ! »", "Der Keller riecht nach Kälte und feuchtem Stein. Oratio steigt als Erster hinunter, mit seiner Lampe. Lena folgt ihm, Karim auch. Hugo bleibt oben an der Tür und ruft: „Seht ihr dort etwas?“ – „Noch nicht!“"],
      ["Oratio descend. L'escalier est étroit. « Il y en a combien ? – Quoi ? – Des marches ! – Vingt-trois. » Au fond, une table, une lampe et une vieille radio. Lena **y** pose la main. « Elle fonctionne ? – J'**en** doute. » Oratio **y** pense depuis des jours : le condensateur. Il **en** a besoin pour la réparer.", "Oratio steigt hinab. Die Treppe ist eng. „Wie viele sind es?“ – „Was?“ – „Stufen!“ – „Dreiundzwanzig.“ Ganz unten ein Tisch, eine Lampe und ein altes Radio. Lena legt die Hand darauf. „Funktioniert es?“ – „Ich bezweifle es.“ Oratio denkt seit Tagen daran: der Kondensator. Er braucht einen, um es zu reparieren."],
      ["Contre le mur, il y a des caisses. Karim **en** ouvre une : des fils, des lampes, des petites vis. « Il **y en a** des centaines ! dit-il. – Marcel **en** gardait **beaucoup**, répond Lena. Il disait toujours : un jour, ça servira. » Oratio **en** prend une poignée et sourit.", "An der Wand stehen Kisten. Karim öffnet eine: Kabel, Lampen, kleine Schrauben. „Es gibt hunderte davon!“, sagt er. – „Marcel hat viele aufbewahrt“, antwortet Lena. „Er sagte immer: Eines Tages wird es nützlich sein.“ Oratio nimmt eine Handvoll und lächelt."],
      ["Sur la table, un tiroir. Oratio **l'**ouvre : il y a des dizaines de petits composants. « Prends-**en** un ! » dit Karim. « Lequel ? – Celui-là. » Oratio en trouve un, le soude. La radio fait un bruit. Puis une voix lointaine : « Si vous m'entendez, vous êtes dans la cave. Ne remontez pas encore. »", "Auf dem Tisch eine Schublade. Oratio öffnet sie: Dutzende kleiner Bauteile. „Nimm eins!“, sagt Karim. „Welches?“ – „Das da.“ Oratio findet eines, lötet es ein. Das Radio rauscht. Dann eine ferne Stimme: „Wenn ihr mich hört, seid ihr im Keller. Geht noch nicht wieder hinauf.“"],
      ["Pendant que la radio chante, Lena **y** pense : « Marcel savait que nous viendrions ici ? – **Personne** ne peut le savoir, dit Karim. Et pourtant… » Hugo descend en courant : « Vous **y** êtes encore ? Que se passe-t-il ? – Chut ! dit Oratio. Écoute. »", "Während das Radio singt, denkt Lena daran: „Wusste Marcel, dass wir hierherkommen würden?“ – „Niemand kann das wissen“, sagt Karim. „Und trotzdem …“ Hugo kommt heruntergerannt: „Seid ihr noch da? Was ist los?“ – „Pst!“, sagt Oratio. „Hör zu.“"]
    ], "→ La voix est celle de Marcel. Il dit : « Écoutez bien. »"),
    p("**y** und **en** sind kleine, aber sehr häufige Pronomen. Sie stehen wie die anderen Objektpronomen vor dem Verb."),
    h("Das Pronomen y"),
    p("**y** ersetzt eine **Ortsangabe mit à, dans, sur, chez …** oder eine **Sache nach à**."),
    ex([
      ["Tu vas à Paris ? – Oui, j'y vais demain.", "Fährst du nach Paris? – Ja, ich fahre morgen dorthin."],
      ["Il est chez le médecin ? – Oui, il y est.", "Ist er beim Arzt? – Ja, er ist dort."],
      ["Tu penses à ton examen ? – Oui, j'y pense.", "Denkst du an deine Prüfung? – Ja, ich denke daran."],
      ["Allons-y !", "Gehen wir!"]
    ]),
    h("Das Pronomen en"),
    p("**en** ersetzt **de + Nomen**, einen Teilungsartikel oder eine **Menge** (einschließlich Zahlen)."),
    ex([
      ["Tu veux du café ? – Oui, j'en veux.", "Möchtest du Kaffee? – Ja, ich möchte welchen."],
      ["Tu as des frères ? – J'en ai deux.", "Hast du Brüder? – Ich habe zwei (davon)."],
      ["Tu viens de Lyon ? – Oui, j'en viens.", "Kommst du aus Lyon? – Ja, ich komme von dort."],
      ["Il y en a beaucoup.", "Es gibt viele davon."],
      ["Tu as besoin de cette clé ? – Oui, j'en ai besoin.", "Brauchst du diesen Schlüssel? – Ja, ich brauche ihn."]
    ]),
    tb(["Situation", "Pronomen", "Beispiel"], [
      ["Ort (wohin)", "y", "J'y vais."],
      ["Ort (woher)", "en", "J'en viens."],
      ["Menge / Teilungsartikel", "en", "J'en mange. · Il y en a trois."],
      ["à + Sache", "y", "Je m'y intéresse."],
      ["de + Sache", "en", "Je m'en souviens."]
    ]),
    warn("Bei einer **Zahl oder Menge** muss sie bleiben: *J'ai trois sœurs → J'en ai trois.* (nicht: J'en ai.)"),
    dlg("Au supermarché", [
      ["A", "Tu as acheté du pain ?", "Hast du Brot gekauft?"],
      ["B", "Oui, j'en ai acheté deux baguettes.", "Ja, ich habe zwei Baguettes gekauft."],
      ["A", "Et tu vas à la pharmacie ?", "Und gehst du zur Apotheke?"],
      ["B", "Oui, j'y vais après.", "Ja, ich gehe danach hin."]
    ]),
    D.krass([
      ["**y** ersetzt *à + Ort/Sache*: *Je vais à Lyon → J'y vais.* **en** ersetzt *de + Ort/Sache* und **Mengen**: *Il a trois frères → Il en a trois.*", "*y* = à/dans + lieu ; *en* = de + chose, quantité."],
      ["Das deutsche Gegenstück gibt es nicht als Wort: *Ich gehe dorthin* – *J'y vais*. *Ich habe davon genug* – *J'en ai assez*. Wer **y/en** nutzt, klingt sofort natürlicher.", "Équivalents allemands : *dorthin*, *davon*."],
      ["**Bei Mengen bleibt die Zahl:** *J'en ai deux.* (ich habe zwei davon) – im Deutschen fehlt das „davon“ oft, im Französischen ist **en** Pflicht!", "*J'en ai deux* : *en* obligatoire."]
    ]),
    D.tief(["Vertiefung: y und en", "Approfondissement : y et en"], [
      ["**y:** *Tu penses à ton travail ? – Oui, j'y pense.* / *Il est dans la cave ? – Oui, il y est.* Nicht für Personen: *Je pense à lui* (nicht *j'y pense*).", "*y* : choses et lieux, pas les personnes."],
      ["**en:** *Tu veux du pain ? – Oui, j'en veux.* / *Tu reviens de Paris ? – J'en reviens.* / *Il a besoin d'aide → Il en a besoin.*", "*en* : de + chose, partitif."],
      ["**Stellung:** wie die anderen Pronomen **vor dem Verb**: *Je n'en veux pas. J'en ai pris. Il y est allé. Vas-y ! Prends-en !* (Imperativ: -s bleibt vor y/en bei -er-Verben: *Vas-y*).", "**Place** : avant le verbe ; impératif : *Vas-y ! Prends-en !*"],
      ["**Feste Wendungen:** *Il y a* (es gibt), *Allons-y* (los geht's), *Je n'en peux plus* (ich kann nicht mehr), *Ça y est !* (geschafft).", "**Expressions** : *Ça y est !*"]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Il y a vingt-trois marches.", true, "Vingt-trois."),
      tf("Oratio n'a pas besoin du condensateur.", false, "Il en a besoin."),
      tf("La voix dit de remonter tout de suite.", false, "Ne remontez pas encore.")
    ]),
    xg("Übung 1 – y und en", "Exercice 1 – y et en", [
      gap("Tu vas à Berlin ? – Oui, j'___ vais. (y/en)", "y", "Ort → y."),
      gap("Tu veux du thé ? – Oui, j'___ veux. (y/en)", "en", "Teilungsartikel → en."),
      gap("Tu as des enfants ? – J'___ ai deux.", "en", "Menge → en."),
      gap("Il pense à son travail ? – Oui, il ___ pense.", "y", "penser à → y."),
      mc("*Allons-y* bedeutet …", ["Wir gehen nicht.", "Gehen wir!", "Er geht.", "Wir waren dort."], 1, "Allons-y = Los geht's."),
      mc("Welches Pronomen: Je viens de Paris → Je ___ viens.", ["y", "en", "le", "lui"], 1, "de + Ort → en."),
      ord(["Il", "y", "en", "a", "trois", "."], "Il y en a trois .", "il y en a + Zahl."),
      mat([["j'y vais", "ich gehe dorthin"], ["j'en veux", "ich möchte davon"], ["j'en viens", "ich komme von dort"], ["il y en a", "es gibt davon"], ["allons-y", "los geht's"]])
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gc("Tu vas à Lyon ? – Oui, j'___ vais. (y/en)", "y", "y = à Lyon."),
      gc("Tu as des frères ? – Oui, j'___ ai deux. (y/en)", "en", "en = Menge."),
      gc("Il a besoin de ce livre → Il ___ a besoin. (y/en)", "en", "de + chose."),
      gc("Geh dorthin! → ___-y ! (Va/Vas)", "Vas", "vas-y mit -s."),
      mc("Wie sagt man „Ich kann nicht mehr“?", ["Je n'en peux plus.", "Je n'y peux plus.", "Je ne peux pas."], 0, "Je n'en peux plus."),
      ord(["Il", "en", "a", "besoin."], "Il en a besoin.")
    ])
  ]
});

D.add({ id: "a2-futur", lv: "A2", t: ["Das futur simple", "Le futur simple"], s: ["Bildung, unregelmäßige Stämme, Gebrauch mit quand und si.", "Parler de l'avenir."], k: "futur simple zukunft je parlerai serai aurai irai ferai viendrai verrai pourrai voudrai",
  b: [
    D.story("Demain, nous saurons", [
      ["La voix **se tait** un moment. Il n'y a plus que le bruit du vent dans le tuyau. Oratio **prend** son carnet et **note** chaque mot de Marcel. Il écrit : parc, lac, banc, troisième. Ses mains **tremblent** un peu.", "Die Stimme verstummt einen Moment. Man hört nur noch den Wind im Rohr. Oratio nimmt sein Notizbuch und notiert jedes Wort von Marcel. Er schreibt: Park, See, Bank, dritte. Seine Hände zittern ein wenig."],
      ["La voix de Marcel continue : « Demain, vous **irez** au parc de la Tête d'Or. Vous **chercherez** un banc près du lac. Sous le troisième banc, vous **trouverez** la dernière pièce. Mais attention : quelqu'un vous **suivra**. Soyez prudents. »", "Marcels Stimme spricht weiter: „Morgen werdet ihr in den Parc de la Tête d'Or gehen. Ihr werdet nach einer Bank am See suchen. Unter der dritten Bank werdet ihr das letzte Teil finden. Aber Vorsicht: Jemand wird euch folgen. Seid vorsichtig.“"],
      ["« Demain, il **fera** beau, dit Karim. J'ai regardé la météo. – Alors nous **partirons** tôt, dit Lena. Nous **prendrons** le tram, puis nous **marcherons** jusqu'au lac. – Et moi, j'**apporterai** des sandwichs ! » dit Hugo. Tout le monde rit.", "„Morgen wird das Wetter schön“, sagt Karim. „Ich habe den Wetterbericht gesehen.“ – „Dann werden wir früh aufbrechen“, sagt Lena. „Wir nehmen die Straßenbahn und laufen dann bis zum See.“ – „Und ich bringe Sandwiches mit!“, sagt Hugo. Alle lachen."],
      ["Hugo avale sa salive. « On **y ira** tous ensemble ? – Oui, dit Lena. Et on **sera** à l'heure. » Oratio regarde la radio. « Si la voix a raison, **je pourrai** enfin comprendre. » Karim sourit : « Moi, je **prendrai** mon appareil photo. Ça **fera** une belle histoire. »", "Hugo schluckt. „Gehen wir alle zusammen hin?“ – „Ja“, sagt Lena. „Und wir werden pünktlich sein.“ Oratio blickt auf das Radio. „Wenn die Stimme recht hat, werde ich endlich verstehen können.“ Karim lächelt: „Ich nehme meine Kamera mit. Das wird eine schöne Geschichte.“"],
      ["Le soir, Oratio **ne dormira pas** beaucoup. Il **pensera** à Marcel, à Odile, à Garnier, à la radio. Mais il sait une chose : demain, il **saura**. Il met son réveil à six heures et ferme les yeux. La maison est calme, la radio aussi.", "Am Abend wird Oratio nicht viel schlafen. Er wird an Marcel denken, an Odile, an Garnier, an das Radio. Aber eines weiß er: Morgen wird er es wissen. Er stellt seinen Wecker auf sechs Uhr und schließt die Augen. Das Haus ist ruhig, das Radio auch."]
    ], "→ Au parc, quelqu'un les attend déjà."),
    p("Das **futur simple** ist die „echte“ Zukunftsform. Man benutzt es für Pläne, Vorhersagen und Versprechen. Es wird aus dem **Infinitiv** plus den Endungen von **avoir** gebildet."),
    tb(["", "parler", "finir", "prendre (e fällt weg)"], [
      ["je", "je parlerai", "je finirai", "je prendrai"], ["tu", "tu parleras", "tu finiras", "tu prendras"], ["il / elle", "il parlera", "il finira", "il prendra"],
      ["nous", "nous parlerons", "nous finirons", "nous prendrons"], ["vous", "vous parlerez", "vous finirez", "vous prendrez"], ["ils / elles", "ils parleront", "ils finiront", "ils prendront"]
    ], "Endungen: **-ai, -as, -a, -ons, -ez, -ont**."),
    h("Unregelmäßige Stämme"),
    tb(["Infinitiv", "Futurstamm", "Beispiel"], [
      ["être", "ser-", "je serai"], ["avoir", "aur-", "j'aurai"], ["aller", "ir-", "j'irai"], ["faire", "fer-", "je ferai"],
      ["venir", "viendr-", "je viendrai"], ["voir", "verr-", "je verrai"], ["pouvoir", "pourr-", "je pourrai"], ["vouloir", "voudr-", "je voudrai"],
      ["savoir", "saur-", "je saurai"], ["devoir", "devr-", "je devrai"], ["envoyer", "enverr-", "j'enverrai"], ["falloir", "faudr-", "il faudra"]
    ]),
    ex([
      ["Demain, il fera beau.", "Morgen wird es schön sein."],
      ["Nous irons en Espagne l'été prochain.", "Wir werden nächsten Sommer nach Spanien fahren."],
      ["Je t'appellerai ce soir.", "Ich rufe dich heute Abend an."],
      ["Quand tu seras là, nous mangerons.", "Wenn du da bist, essen wir.", "Nach **quand** und **dès que** steht im Französischen das futur, wo das Deutsche das Präsens benutzt."]
    ]),
    tip("Alltag: Meist reicht das **futur proche** (je vais partir). Das **futur simple** klingt formeller oder sicherer, z. B. bei Versprechen: *Je serai là à huit heures.*"),
    dlg("Projets de vacances", [
      ["A", "Où est-ce que vous irez cet été ?", "Wohin werdet ihr diesen Sommer fahren?"],
      ["B", "Nous irons en Bretagne. Nous louerons une maison.", "Wir fahren in die Bretagne. Wir mieten ein Haus."],
      ["A", "Vous resterez combien de temps ?", "Wie lange bleibt ihr?"],
      ["B", "Deux semaines. Je me reposerai enfin !", "Zwei Wochen. Ich werde mich endlich ausruhen!"]
    ]),
    D.krass([
      ["**Futur simple** = **Infinitiv + Endung**: *parler → je parlerai, tu parleras, il parlera …* Bei **-re** fällt das e weg: *prendre → je prendrai*.", "*futur* = infinitif + -ai, -as, -a, -ons, -ez, -ont."],
      ["**Zwölf wichtigste unregelmäßige Stämme:** *être → ser-, avoir → aur-, aller → ir-, faire → fer-, venir → viendr-, pouvoir → pourr-, voir → verr-, vouloir → voudr-, savoir → saur-*. **Die Endungen bleiben gleich.**", "Radicaux irréguliers : *ser-, aur-, ir-, fer-, viendr-, pourr-*"],
      ["**Alltagsfutur:** Meist sagt man *Je vais partir* (futur proche) – *Je partirai* wirkt formeller, geplanter oder bei Versprechen: *Je t'appellerai.*", "*futur proche* = à l'oral ; *futur simple* = formel, promesse."]
    ]),
    D.tief(["Vertiefung: Futur simple", "Approfondissement : le futur simple"], [
      ["**Regelmäßig:** *je chanterai, tu finiras, il vendra*. Aussprache: -rai [ʁe], -ras [ʁa], -ra [ʁa], -rons [ʁɔ̃], -rez [ʁe], -ront [ʁɔ̃].", "**Régulier**"],
      ["**Besonderheiten:** *appeler → j'appellerai, jeter → je jetterai, payer → je paierai, envoyer → j'enverrai, acheter → j'achèterai*.", "*appeler → appellerai*, *envoyer → enverrai*."],
      ["**Nach *si* nie Futur:** *Si tu viens, je serai content.* (nicht *si tu viendras*). Das ist ein klassischer Fehler.", "*Si* + présent → futur."],
      ["**Nach *quand, dès que, aussitôt que*** steht im Französischen **Futur**, im Deutschen Präsens: *Quand tu arriveras, je cuisinerai.* (Wenn du ankommst, koche ich.)", "*Quand* + futur (≠ allemand)."]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Le banc est près du lac.", true, "Un banc près du lac."),
      tf("Marcel dit : « Personne ne vous suivra. »", false, "Quelqu'un vous suivra."),
      tf("Karim prendra son appareil photo.", true, "Il prendra son appareil photo.")
    ]),
    xg("Übung 1 – Futur simple", "Exercice 1 – Futur simple", [
      gap("Demain, je ___ à Paris. (aller)", "irai", "j'irai."),
      gap("Il ___ beau. (faire)", "fera", "il fera."),
      gap("Nous ___ le train. (prendre)", "prendrons", "nous prendrons."),
      gap("Vous ___ à huit heures. (être)", "serez", "vous serez."),
      gap("Ils ___ demain. (venir)", "viendront", "ils viendront."),
      mc("Der Stamm von *avoir* im futur:", ["av-", "aur-", "avoir-", "ai-"], 1, "aur-."),
      mc("Nach *quand* steht …", ["das Präsens", "das futur", "das imparfait", "der Imperativ"], 1, "Quand tu seras là…"),
      ord(["Je", "t'", "appellerai", "ce", "soir", "."], "Je t' appellerai ce soir .", "futur simple."),
      mat([["je serai", "ich werde sein"], ["j'aurai", "ich werde haben"], ["j'irai", "ich werde gehen"], ["je ferai", "ich werde machen"], ["je pourrai", "ich werde können"]])
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gn("aller → Demain, nous ___ au parc. (futur)", "irons", "nous irons."),
      gn("être → Je ___ à l'heure. (futur)", "serai", "je serai."),
      gn("avoir → Il ___ de la chance. (futur)", "aura", "il aura."),
      gn("faire → Ça ___ une belle histoire. (futur)", "fera", "ça fera."),
      mc("Welcher Satz ist richtig?", ["Si tu viendras, je serai content.", "Si tu viens, je serai content.", "Si tu viens, je suis content."], 1, "si + présent."),
      ord(["Nous", "irons", "au", "parc", "demain."], "Nous irons au parc demain.")
    ])
  ]
});

D.add({ id: "a2-relativ", lv: "A2", t: ["Relativsätze: qui, que, où, dont", "Les pronoms relatifs"], s: ["Sätze verbinden und genauer beschreiben.", "Relier et préciser avec qui, que, où, dont."], k: "relativsaetze relativpronomen qui que ou dont pronoms relatifs verbinden",
  b: [
    D.story("L'homme qui nous suit", [
      ["Le parc de la Tête d'Or est immense. Il y a un lac, des cygnes, des enfants qui courent. Oratio cherche le banc **qui** est près de l'eau. Il compte : un, deux, **trois**. « C'est celui-là ! »", "Der Parc de la Tête d'Or ist riesig. Es gibt einen See, Schwäne, rennende Kinder. Oratio sucht die Bank, die am Wasser steht. Er zählt: eins, zwei, drei. „Es ist diese!“"],
      ["Au parc, Oratio voit un homme **qui** porte une cravate rouge. « C'est lui **que** j'ai vu hier ! » murmure-t-il. L'homme s'assoit sur le banc **où** ils doivent chercher. Lena prend son téléphone : « C'est le banc **dont** parlait Marcel. »", "Im Park sieht Oratio einen Mann, der eine rote Krawatte trägt. „Das ist der, den ich gestern gesehen habe!“, flüstert er. Der Mann setzt sich auf die Bank, wo sie suchen müssen. Lena nimmt ihr Handy: „Das ist die Bank, von der Marcel sprach.“"],
      ["L'homme à la cravate rouge lit un journal. Il ne lève pas les yeux. « C'est lui **dont** je vous ai parlé », murmure Hugo. Karim s'assoit à côté de lui, comme un touriste. « Belle journée, **n'est-ce pas** ? – Oui, très belle », répond l'homme avec un petit sourire.", "Der Mann mit der roten Krawatte liest eine Zeitung. Er schaut nicht auf. „Das ist der, von dem ich euch erzählt habe“, flüstert Hugo. Karim setzt sich neben ihn wie ein Tourist. „Schöner Tag, nicht wahr?“ – „Ja, sehr schön“, antwortet der Mann mit einem kleinen Lächeln."],
      ["Karim s'approche de l'homme : « Excusez-moi, vous êtes celui **qui** nous suit ? » L'homme sourit : « Je m'appelle Julien Garnier. Je suis le fils de l'homme **à qui** Marcel a refusé de vendre la boutique. » Silence. « Et je veux la radio **que** vous avez réparée. »", "Karim geht auf den Mann zu: „Verzeihung, sind Sie der, der uns folgt?“ Der Mann lächelt: „Ich heiße Julien Garnier. Ich bin der Sohn des Mannes, dem Marcel den Laden nicht verkaufen wollte.“ Stille. „Und ich will das Radio, das Sie repariert haben.“"],
      ["Oratio ne sait pas quoi dire. Lena prend la parole : « Monsieur Garnier, **ce que** vous voulez, nous ne pouvons pas le donner. **Ce qui** compte, c'est la parole de Marcel. » Garnier plie son journal, soupire et regarde l'eau. « Je comprends, dit-il. Mais écoutez-moi d'abord. »", "Oratio weiß nicht, was er sagen soll. Lena ergreift das Wort: „Monsieur Garnier, was Sie wollen, können wir nicht geben. Was zählt, ist das Wort von Marcel.“ Garnier faltet seine Zeitung, seufzt und blickt auf das Wasser. „Ich verstehe“, sagt er. „Aber hören Sie mir zuerst zu.“"]
    ], "→ Oratio refuse. Mais Garnier a un argument."),
    p("Relativsätze erklären ein Nomen näher. Im Französischen hängt das Pronomen davon ab, **welche Funktion** es im Nebensatz hat."),
    tb(["Pronomen", "Funktion", "Beispiel"], [
      ["**qui**", "Subjekt (wer macht etwas?)", "L'homme **qui** parle est mon père."],
      ["**que (qu')**", "direktes Objekt", "Le livre **que** je lis est intéressant."],
      ["**où**", "Ort oder Zeit", "La ville **où** j'habite est petite. · Le jour **où** il est venu …"],
      ["**dont**", "de + Nomen", "Le film **dont** je parle est nouveau."]
    ]),
    ex([
      ["J'ai un ami qui habite à Paris.", "Ich habe einen Freund, der in Paris wohnt."],
      ["La voiture que tu vois est à moi.", "Das Auto, das du siehst, gehört mir."],
      ["C'est le restaurant où nous avons dîné.", "Das ist das Restaurant, in dem wir gegessen haben."],
      ["Voilà la femme dont je t'ai parlé.", "Das ist die Frau, von der ich dir erzählt habe."]
    ]),
    tip("Erkennungstest: Folgt auf das Pronomen **direkt ein Verb**, steht **qui**. Folgt ein **Subjekt** (je, tu, il, ein Nomen), steht **que**."),
    warn("Vor einem Vokal wird *que* zu *qu'*, *qui* bleibt immer *qui*: *l'homme qu'elle aime*."),
    h("Angleichung im passé composé"),
    p("Bei *que* gleicht man das Partizip an das Bezugswort an: *Les photos que j'ai prises* (prises = weiblich Plural)."),
    dlg("Une description", [
      ["A", "C'est qui, la fille qui parle avec Paul ?", "Wer ist das Mädchen, das mit Paul spricht?"],
      ["B", "C'est Léa, la cousine dont il parle toujours.", "Das ist Léa, die Cousine, von der er immer spricht."],
      ["A", "Elle habite dans la ville où il est né ?", "Wohnt sie in der Stadt, in der er geboren wurde?"],
      ["B", "Oui, c'est la ville que nous visiterons cet été.", "Ja, das ist die Stadt, die wir diesen Sommer besuchen."]
    ]),
    D.krass([
      ["**qui** = Subjekt (der, die, das), **que** = Objekt (den, die, das). Merke: *qui* folgt direkt ein Verb (*l'homme qui vient*), *que* folgt ein Subjekt (*l'homme que je vois*).", "*qui* + verbe ; *que* + sujet."],
      ["**dont** = „von dem / dessen“ – das schwierigste Relativpronomen, aber es ersetzt jedes *de + Nomen*: *Le livre dont je parle* (von dem ich spreche).", "*dont* = de qui / de quoi / duquel."],
      ["**où** gilt für **Ort und Zeit:** *La ville où j'habite*, *Le jour où je suis arrivé*. Deutsch trennt „wo“ und „als“ – das Französische nicht.", "*où* = lieu ET temps."]
    ]),
    D.tief(["Vertiefung: Relativpronomen", "Approfondissement : pronoms relatifs"], [
      ["**qui / que / dont / où** – jeweils eine Aufgabe: Subjekt / direktes Objekt / *de + X* / Ort+Zeit.", "**qui, que, dont, où**"],
      ["**Mit Präposition:** *La personne à qui je parle*, *L'ami avec qui je voyage* (nur Personen). Für Sachen: *auquel, avec lequel, pour laquelle*.", "*à qui, avec qui* (personnes) ; *auquel, lequel* (choses)."],
      ["**Das Partizip gleicht sich an**, wenn *que* davorsteht: *La radio que j'ai réparée* (+e).", "Accord : *la radio que j'ai réparée*."],
      ["**ce qui / ce que / ce dont:** *Je ne comprends pas ce qui se passe.* *Dis-moi ce que tu veux.* *C'est ce dont j'ai besoin.*", "*ce qui, ce que, ce dont*"]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("L'homme à la cravate rouge s'appelle Garnier.", true, "Julien Garnier."),
      tf("Il veut la radio que Oratio a réparée.", true, "Il veut la radio."),
      tf("Garnier est le fils de Marcel.", false, "Le fils de l'homme à qui Marcel a refusé.")
    ]),
    xg("Übung 1 – Relativpronomen", "Exercice 1 – Pronoms relatifs", [
      gap("L'homme ___ parle est mon père. (qui/que)", "qui", "Subjekt → qui."),
      gap("Le livre ___ je lis est bon. (qui/que)", "que", "Objekt → que."),
      gap("La ville ___ j'habite est petite. (où/dont)", "où", "Ort → où."),
      gap("Le film ___ je parle est nouveau. (dont/que)", "dont", "parler de → dont."),
      mc("Vor Vokal: Le garçon ___ elle aime.", ["que", "qu'", "qui", "qu"], 1, "que → qu' vor Vokal."),
      mc("Welcher Satz ist richtig?", ["La femme que parle.", "La femme qui parle.", "La femme dont parle.", "La femme où parle."], 1, "Subjekt → qui."),
      ord(["C'est", "le", "livre", "que", "j'", "ai", "acheté", "."], "C'est le livre que j' ai acheté .", "que + Subjekt + Verb."),
      mat([["qui", "Subjekt"], ["que", "Objekt"], ["où", "Ort/Zeit"], ["dont", "von dem/der"]])
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gc("L'homme ___ porte une cravate. (qui/que)", "qui", "Subjekt: qui."),
      gc("La radio ___ j'ai réparée. (qui/que)", "que", "Objekt: que."),
      gc("Le livre ___ je parle. (de qui/dont)", "dont", "parler de → dont."),
      gc("La ville ___ j'habite. (où/qui)", "où", "Ort: où."),
      mc("Wie sagt man „was ich brauche“?", ["ce que j'ai besoin", "ce dont j'ai besoin", "ce qui j'ai besoin"], 1, "avoir besoin de → dont."),
      ord(["L'homme", "que", "j'ai", "vu", "est", "là."], "L'homme que j'ai vu est là.")
    ])
  ]
});

D.add({ id: "a2-konditional", lv: "A2", t: ["Conditionnel und Bedingungssätze mit si", "Le conditionnel et les phrases avec si"], s: ["Höfliche Bitten, Wünsche, realer und irrealer Fall.", "Politesse, souhaits, hypothèses."], k: "conditionnel si bedingung hoeflich je voudrais ich wuerde si j'avais irais saurais bedingungssatz",
  b: [
    D.story("Si j'avais su…", [
      ["Ils s'assoient tous les quatre sur l'herbe, près de l'eau. Garnier **parle** doucement. « **Si j'avais su** plus tôt… » commence-t-il. Il ne finit pas sa phrase. Un cygne passe devant eux. Personne ne bouge.", "Sie setzen sich zu viert ins Gras, am Wasser. Garnier spricht leise. „Wenn ich früher gewusst hätte …“, beginnt er. Er beendet seinen Satz nicht. Ein Schwan zieht vor ihnen vorbei. Niemand bewegt sich."],
      ["« Si je **vendais** la radio, **dit** Oratio, vous me **laisseriez** tranquille ? – Peut-être, répond Garnier. Je **paierais** bien. » Lena intervient : « Si vous l'**aviez** vraiment voulue, vous l'**auriez** achetée il y a trente ans. » Garnier baisse les yeux. « Mon père **aurait voulu**, c'est vrai. Il **aurait** dû. »", "„Wenn ich das Radio verkaufte“, sagt Oratio, „würden Sie mich dann in Ruhe lassen?“ – „Vielleicht“, antwortet Garnier. „Ich würde gut zahlen.“ Lena schaltet sich ein: „Wenn Sie es wirklich gewollt hätten, hätten Sie es vor dreißig Jahren gekauft.“ Garnier senkt den Blick. „Mein Vater hätte es gewollt, das stimmt. Er hätte es tun sollen.“"],
      ["« **Si mon père avait écouté** Marcel, dit Garnier, nous **aurions** peut-être **été** amis. **Si j'avais lu** ses lettres, je **ne vous aurais pas suivis**. Mais **si** les choses **s'étaient passées** autrement, **vous ne seriez pas** ici aujourd'hui. » Oratio le regarde sans répondre.", "„Hätte mein Vater auf Marcel gehört“, sagt Garnier, „wären wir vielleicht Freunde gewesen. Hätte ich seine Briefe gelesen, wäre ich Ihnen nicht gefolgt. Aber wären die Dinge anders gelaufen, wären Sie heute nicht hier.“ Oratio sieht ihn an, ohne zu antworten."],
      ["Oratio réfléchit. « **J'aimerais** comprendre pourquoi. Qu'est-ce qu'il y a dans cette radio ? » Garnier hésite. « Ce **serait** plus simple de vous le montrer. » Il sort une photo : Marcel, jeune, et un homme en costume. Au dos : « Pour Marcel — avec toute ma gratitude. »", "Oratio überlegt. „Ich würde gern verstehen, warum. Was steckt in diesem Radio?“ Garnier zögert. „Es wäre einfacher, es Ihnen zu zeigen.“ Er holt ein Foto hervor: Marcel, jung, und ein Mann im Anzug. Auf der Rückseite: „Für Marcel – mit meiner ganzen Dankbarkeit.“"],
      ["Karim regarde la photo. « **Si c'était** un ennemi, il ne **garderait** pas cette photo. – C'est vrai, dit Lena. Et **s'il voulait** vraiment nous faire du mal, il **serait** déjà parti avec la radio. » Oratio hoche la tête : « D'accord, monsieur. Nous **viendrons** avec vous, mais **à condition que** vous disiez tout. »", "Karim betrachtet das Foto. „Wenn er ein Feind wäre, würde er dieses Foto nicht aufbewahren.“ – „Das stimmt“, sagt Lena. „Und wenn er uns wirklich schaden wollte, wäre er schon mit dem Radio weg.“ Oratio nickt: „Einverstanden, mein Herr. Wir kommen mit Ihnen, aber unter der Bedingung, dass Sie alles erzählen.“"]
    ], "→ Garnier père n'était pas un ennemi."),
    p("Das **conditionnel présent** drückt Höflichkeit, Wünsche und irreale Annahmen aus – dem deutschen „ich würde / ich hätte“ entsprechend. Es wird mit dem **Futurstamm + Endungen des imparfait** gebildet."),
    tb(["", "parler", "aller", "avoir", "être"], [
      ["je", "je parlerais", "j'irais", "j'aurais", "je serais"], ["tu", "tu parlerais", "tu irais", "tu aurais", "tu serais"], ["il / elle", "il parlerait", "il irait", "il aurait", "il serait"],
      ["nous", "nous parlerions", "nous irions", "nous aurions", "nous serions"], ["vous", "vous parleriez", "vous iriez", "vous auriez", "vous seriez"], ["ils / elles", "ils parleraient", "ils iraient", "ils auraient", "ils seraient"]
    ]),
    h("Höfliche Bitten"),
    ex([
      ["Je voudrais un café.", "Ich möchte einen Kaffee."],
      ["Pourriez-vous m'aider ?", "Könnten Sie mir helfen?"],
      ["Tu pourrais fermer la fenêtre ?", "Könntest du das Fenster schließen?"],
      ["Il faudrait partir.", "Man müsste gehen."]
    ]),
    h("Bedingungssätze mit si"),
    tb(["Fall", "si-Satz", "Hauptsatz", "Beispiel"], [
      ["real (möglich)", "si + présent", "présent / futur", "Si tu viens, nous mangerons ensemble."],
      ["irreal (unwahrscheinlich)", "si + imparfait", "conditionnel", "Si j'avais de l'argent, j'achèterais une maison."]
    ]),
    warn("**Nach si steht nie das futur oder das conditionnel!** Falsch: *Si j'aurais …* · Richtig: *Si j'avais …, j'aurais …*"),
    ex([
      ["S'il pleut, nous resterons à la maison.", "Wenn es regnet, bleiben wir zu Hause."],
      ["Si j'étais toi, je partirais.", "An deiner Stelle würde ich gehen."],
      ["Que ferais-tu si tu gagnais au loto ?", "Was würdest du tun, wenn du im Lotto gewinnen würdest?"]
    ]),
    dlg("Rêver un peu", [
      ["A", "Si tu avais un million d'euros, qu'est-ce que tu ferais ?", "Wenn du eine Million Euro hättest, was würdest du tun?"],
      ["B", "Je voyagerais autour du monde et j'achèterais une maison au bord de la mer.", "Ich würde um die Welt reisen und ein Haus am Meer kaufen."],
      ["A", "Moi, je ne travaillerais plus !", "Ich würde nicht mehr arbeiten!"]
    ]),
    D.krass([
      ["**Konditional = Futurstamm + Imparfait-Endung:** *je parlerais*, *je serais*, *j'aurais*. Dieselbe Stammform wie im Futur – nur andere Endungen.", "*conditionnel* = radical du futur + -ais, -ais, -ait…"],
      ["**Höflichkeit:** *Je voudrais un café* klingt viel höflicher als *Je veux*. *Pourriez-vous m'aider ?* ist eine Bitte, kein Befehl.", "*Je voudrais…*, *Pourriez-vous… ?*"],
      ["**Drei Typen von si:** *Si tu viens, je serai content* (real) – *Si tu venais, je serais content* (unwahrscheinlich) – *Si tu étais venu, j'aurais été content* (unmöglich, Vergangenheit).", "*si* + présent → futur ; *si* + imparfait → conditionnel."]
    ]),
    D.tief(["Vertiefung: Konditional", "Approfondissement : le conditionnel"], [
      ["**Gegenwart:** *Je mangerais, tu mangerais, il mangerait, nous mangerions, vous mangeriez, ils mangeraient.* Unregelmäßig wie das Futur: *j'irais, je ferais, je pourrais, je voudrais*.", "**Conditionnel présent**"],
      ["**Vergangenheit:** *j'aurais mangé*, *je serais allé(e)* – (conditionnel von *avoir/être* + Partizip). *J'aurais dû partir* (ich hätte gehen sollen).", "**Conditionnel passé**"],
      ["**Wunsch und Rat:** *Tu devrais dormir.* (Du solltest schlafen.) *À ta place, je ne le ferais pas.* (An deiner Stelle würde ich es nicht tun.)", "**Conseil** : *Tu devrais…*"],
      ["**Nie *si* + Konditional!** *Si j'avais le temps, je viendrais.* (nicht *si j'aurais*). Der Konditional steht nur im Hauptsatz.", "**Jamais** *si* + conditionnel."]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Garnier paierait bien pour la radio.", true, "Je paierais bien."),
      tf("Lena dit que Garnier a acheté la radio.", false, "Elle dit qu'il l'aurait achetée."),
      tf("Au dos de la photo, il y a un mot de gratitude.", true, "Avec toute ma gratitude.")
    ]),
    xg("Übung 1 – Conditionnel und si", "Exercice 1 – Conditionnel et si", [
      gap("Je ___ un café. (vouloir, höflich)", "voudrais", "je voudrais."),
      gap("Tu ___ m'aider ? (pouvoir, höflich)", "pourrais", "tu pourrais."),
      gap("Si j'avais du temps, je ___ . (voyager)", "voyagerais", "voyagerais."),
      gap("Si tu viens, nous ___ ensemble. (manger, futur)", "mangerons", "si + présent → futur."),
      mc("Welcher Satz ist richtig?", ["Si j'aurais de l'argent, j'achèterais.", "Si j'avais de l'argent, j'achèterais.", "Si j'ai de l'argent, j'achèterais.", "Si j'avais de l'argent, j'achète."], 1, "si + imparfait → conditionnel."),
      mc("*Je serais* ist …", ["futur", "conditionnel", "imparfait", "passé composé"], 1, "serais = conditionnel."),
      ord(["Si", "j'", "étais", "riche", ",", "je", "voyagerais", "."], "Si j' étais riche , je voyagerais .", "irreale Bedingung."),
      mat([["je voudrais", "ich möchte"], ["il faudrait", "man müsste"], ["je pourrais", "ich könnte"], ["j'aimerais", "ich würde gern"], ["ils iraient", "sie würden gehen"]])
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gn("avoir → Si j'___ le temps, je viendrais. (imparfait)", "avais", "si + imparfait."),
      gn("être → Ce ___ plus simple. (conditionnel)", "serait", "ce serait."),
      gn("pouvoir → Vous ___ m'aider ? (conditionnel)", "pourriez", "vous pourriez."),
      gn("vouloir → Je ___ un café. (conditionnel)", "voudrais", "je voudrais."),
      mc("Welcher Satz ist richtig?", ["Si j'aurais su, je serais venu.", "Si j'avais su, je serais venu.", "Si j'ai su, je viendrais."], 1, "si + plus-que-parfait → conditionnel passé."),
      ord(["À", "ta", "place,", "je", "dormirais."], "À ta place, je dormirais.")
    ])
  ]
});

D.add({ id: "a2-reisen", lv: "A2", t: ["Reisen, Verkehr und Hotel", "Voyager : transports et hôtel"], s: ["Fahrkarten, Flughafen, Hotelzimmer reservieren, Probleme melden.", "Voyager, réserver, se débrouiller."], k: "reisen verkehr hotel bahn flug fahrkarte billet train gare aeroport reservation chambre voyage valise",
  b: [
    D.story("Le train pour Paris", [
      ["Le matin du départ, Odile prépare un grand sac. Elle y met des sandwichs, des pommes et une bouteille d'eau. « **Prenez** un manteau, il fait froid à Paris. – Odile, on part pour **une journée**, pas pour un mois ! » dit Lena en riant.", "Am Morgen der Abreise packt Odile eine große Tasche. Sie legt Sandwiches, Äpfel und eine Flasche Wasser hinein. „Nehmt einen Mantel mit, in Paris ist es kalt.“ – „Odile, wir fahren für einen Tag, nicht für einen Monat!“, sagt Lena lachend."],
      ["Garnier propose : « Venez à Paris avec moi. Je vous montrerai l'atelier de mon père. » Le lendemain matin, ils prennent le TGV à la gare de Part-Dieu. « Un **billet** pour Paris, s'il vous plaît. – **Aller simple** ou **aller-retour** ? – **Aller-retour**, en seconde classe. » Le train **part** de la **voie** 7 à 9 h 14.", "Garnier schlägt vor: „Kommen Sie mit mir nach Paris. Ich zeige Ihnen die Werkstatt meines Vaters.“ Am nächsten Morgen nehmen sie den TGV am Bahnhof Part-Dieu. „Eine Fahrkarte nach Paris, bitte.“ – „Einfach oder hin und zurück?“ – „Hin und zurück, zweite Klasse.“ Der Zug fährt um 9:14 Uhr von Gleis 7 ab."],
      ["À la gare, il y a la queue au guichet. Une dame demande : « **Le TGV** pour Paris part de **quelle voie** ? – **De la voie 7**, madame. » Oratio regarde le tableau : « **Départ** 9 h 14. Nous avons encore dix minutes. » Garnier achète un café pour tout le monde.", "Am Bahnhof steht man am Schalter Schlange. Eine Dame fragt: „Von welchem Gleis fährt der TGV nach Paris ab?“ – „Von Gleis 7, Madame.“ Oratio schaut auf die Tafel: „Abfahrt 9:14 Uhr. Wir haben noch zehn Minuten.“ Garnier kauft für alle einen Kaffee."],
      ["Dans le wagon, Lena regarde par la fenêtre. « Deux heures, et on **arrive** ! » Oratio **réserve** un taxi par téléphone. Hugo cherche sa **place** : « **Voiture** 12, **place** 45. » Un **contrôleur** passe : « **Vos billets**, s'il vous plaît. » Garnier sourit : « Vous verrez, Paris vous attend. »", "Im Wagen schaut Lena aus dem Fenster. „Zwei Stunden, und wir sind da!“ Oratio bestellt per Telefon ein Taxi. Hugo sucht seinen Platz: „Wagen 12, Platz 45.“ Ein Schaffner kommt: „Ihre Fahrkarten, bitte.“ Garnier lächelt: „Sie werden sehen, Paris erwartet Sie.“"],
      ["Au milieu du voyage, Hugo s'endort sur l'épaule de Karim. Lena lit un livre. Oratio **regarde** les champs défiler. Il pense à la radio, laissée chez Odile. Garnier **lui** parle doucement : « N'ayez pas peur. À Paris, vous **allez comprendre**. »", "Mitten auf der Reise schläft Hugo auf Karims Schulter ein. Lena liest ein Buch. Oratio sieht die Felder vorbeiziehen. Er denkt an das Radio, das bei Odile geblieben ist. Garnier spricht leise zu ihm: „Haben Sie keine Angst. In Paris werden Sie verstehen.“"]
    ], "→ À Paris, l'atelier de Garnier père n'est pas ce qu'on attendait."),
    p("Reisevokabular braucht man früh: Fahrkarten kaufen, Zimmer buchen, Verbindungen erfragen."),
    voc("Les transports", [
      ["le train / la gare", "Zug / Bahnhof"], ["l'avion (m.) / l'aéroport (m.)", "Flugzeug / Flughafen"], ["le bus / l'arrêt (m.)", "Bus / Haltestelle"], ["le métro / la station", "U-Bahn / Station"],
      ["le billet / le ticket", "Fahrkarte / Ticket"], ["un aller simple", "einfache Fahrt"], ["un aller-retour", "Hin- und Rückfahrt"], ["le quai / la voie", "Bahnsteig / Gleis"],
      ["le retard", "Verspätung"], ["la correspondance", "Anschluss / Umsteigen"], ["la valise / le sac", "Koffer / Tasche"], ["le passeport", "Reisepass"]
    ]),
    voc("À l'hôtel", [
      ["une chambre simple / double", "Einzel- / Doppelzimmer"], ["avec salle de bains", "mit Bad"], ["le petit-déjeuner est compris", "Frühstück ist inbegriffen"], ["la clé / la carte", "Schlüssel / Karte"],
      ["réserver", "reservieren"], ["annuler", "stornieren"], ["la réception", "Rezeption"], ["la nuit", "Nacht"]
    ]),
    ex([
      ["Un aller-retour pour Lyon, s'il vous plaît.", "Eine Hin- und Rückfahrt nach Lyon, bitte."],
      ["À quelle heure part le prochain train pour Paris ?", "Wann fährt der nächste Zug nach Paris?"],
      ["Le train a vingt minutes de retard.", "Der Zug hat zwanzig Minuten Verspätung."],
      ["J'ai réservé une chambre au nom de Koevi.", "Ich habe ein Zimmer auf den Namen Koevi reserviert."],
      ["Y a-t-il le wifi dans la chambre ?", "Gibt es WLAN im Zimmer?"]
    ]),
    dlg("À la gare", [
      ["Voyageur", "Bonjour, je voudrais un billet pour Marseille, demain matin.", "Guten Tag, ich möchte eine Fahrkarte nach Marseille, morgen früh."],
      ["Employé", "Aller simple ou aller-retour ?", "Einfache Fahrt oder Hin- und Rückfahrt?"],
      ["Voyageur", "Aller-retour, en deuxième classe. Quel est le prix ?", "Hin und zurück, in der zweiten Klasse. Wie viel kostet es?"],
      ["Employé", "Quatre-vingt-quatre euros. Le train part à 8 h 12, voie 5.", "84 Euro. Der Zug fährt um 8:12 Uhr von Gleis 5."]
    ]),
    dlg("À l'hôtel", [
      ["Client", "Bonsoir, j'ai réservé une chambre double pour trois nuits.", "Guten Abend, ich habe ein Doppelzimmer für drei Nächte reserviert."],
      ["Réceptionniste", "Quel est votre nom, s'il vous plaît ?", "Wie ist Ihr Name, bitte?"],
      ["Client", "Koevi. Le petit-déjeuner est compris ?", "Koevi. Ist das Frühstück inbegriffen?"],
      ["Réceptionniste", "Oui, de sept à dix heures. Voici votre clé, chambre 204.", "Ja, von sieben bis zehn Uhr. Hier ist Ihr Schlüssel, Zimmer 204."]
    ]),
    D.krass([
      ["**TGV** steht für *Train à Grande Vitesse*. Lyon–Paris dauert etwa **zwei Stunden** – schneller als jedes Auto, selbst ohne Stau. Ein Platz im TGV ist **reserviert**: Die Nummer steht auf dem Ticket.", "*TGV* : Lyon–Paris ≈ 2 h, place réservée."],
      ["**Aller simple** = Hinfahrt; **aller-retour** = hin und zurück. Auf Deutsch sagt man „einfach“ und „hin und zurück“ – das Französische benutzt zwei Wörter *aller* und *retour*.", "*aller simple* / *aller-retour*"],
      ["In Frankreich heißt **le quai** der Bahnsteig, **la voie** das Gleis. In Deutschland sagt man „Gleis 7“, in Frankreich „voie 7“ – aber manchmal erscheint nur die Voie-Nummer erst **20 Minuten vor Abfahrt**.", "*quai* = Bahnsteig ; *voie* = Gleis."]
    ]),
    D.tief(["Vertiefung: Reise-Vokabular", "Approfondissement : vocabulaire de voyage"], [
      ["**Bahnhof:** *la gare, le quai, la voie, le billet, la réservation, le retard (Verspätung), la correspondance (Anschluss)*. *Le train a du retard.*", "**Gare**"],
      ["**Flughafen:** *l'aéroport, l'enregistrement (Check-in), la porte d'embarquement, la valise, le vol, la douane*. *Mon vol est annulé.*", "**Aéroport**"],
      ["**Hotel:** *réserver une chambre, une chambre simple/double, le petit-déjeuner compris, la clé, la réception*. *Avez-vous une chambre libre ?*", "**Hôtel**"],
      ["**Wegbeschreibung:** *tout droit, à gauche, à droite, au feu, au rond-point, la première rue, traverser*. *Pour aller à la gare, s'il vous plaît ?*", "**Directions**"]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Ils prennent le train à la gare de Part-Dieu.", true, "Part-Dieu."),
      tf("Ils achètent un aller simple.", false, "Un aller-retour."),
      tf("Le trajet dure deux heures.", true, "Deux heures.")
    ]),
    xg("Übung 1 – Reisen", "Exercice 1 – Voyager", [
      mc("Eine Hin- und Rückfahrt heißt …", ["un aller simple", "un aller-retour", "un billet double", "un retour"], 1, "aller-retour."),
      mc("*La correspondance* bedeutet …", ["Briefwechsel", "Anschluss/Umsteigen", "Verspätung", "Fahrkarte"], 1, "correspondance = Anschluss."),
      mc("Wie fragt man nach der Abfahrt?", ["À quelle heure part le train ?", "Où est la gare ?", "Combien coûte le café ?", "Quel temps fait-il ?"], 0, "À quelle heure part …"),
      gap("J'ai ___ une chambre. (réserver, passé composé)", "réservé", "réservé."),
      gap("Le petit-déjeuner est ___ . (inbegriffen)", "compris", "compris."),
      gap("Le train a du ___ . (Verspätung)", "retard", "le retard."),
      ord(["Je", "voudrais", "un", "billet", "pour", "Lyon", "."], "Je voudrais un billet pour Lyon .", "Höfliche Bitte."),
      mat([["la gare", "Bahnhof"], ["la valise", "Koffer"], ["le quai", "Bahnsteig"], ["annuler", "stornieren"], ["la chambre", "Zimmer"]])
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gc("Einfach oder hin und zurück? – Un ___ simple. (aller/billet)", "aller", "aller simple."),
      gc("Der Zug hat Verspätung. → Le train a du ___. (retard)", "retard", "du retard."),
      gc("Das Gleis. → La ___ 7. (voie)", "voie", "la voie."),
      mc("Wie fragt man nach dem Weg?", ["Pour aller à la gare, s'il vous plaît ?", "Où gare aller ?", "Je vais la gare ?"], 0, "Pour aller à…"),
      mc("Was bedeutet *une correspondance*?", ["Brief", "Anschlusszug", "Fahrplan"], 1, "correspondance = Anschluss."),
      ord(["Un", "aller-retour", "pour", "Paris,", "s'il", "vous", "plaît."], "Un aller-retour pour Paris, s'il vous plaît.")
    ])
  ]
});

D.add({ id: "a2-arbeit", lv: "A2", t: ["Arbeit, Beruf und Telefon", "Le travail et le téléphone"], s: ["Berufe, Bewerbung, Termine, am Telefon, E-Mails schreiben.", "Métiers, rendez-vous, téléphone, e-mails."], k: "arbeit beruf telefon email termin bewerbung travail metier rendez-vous appeler message collegue patron",
  b: [
    D.story("L'atelier de Garnier", [
      ["Dans la rue, il y a **un petit café** et **une librairie**. L'immeuble est ancien, avec des fenêtres hautes. « C'est **ici** », dit Garnier. Il **ouvre** la porte avec une clé en argent. À l'intérieur, il y a des fauteuils, une grande table et une odeur de café.", "In der Straße gibt es ein kleines Café und eine Buchhandlung. Das Gebäude ist alt, mit hohen Fenstern. „Hier ist es“, sagt Garnier. Er öffnet die Tür mit einem silbernen Schlüssel. Drinnen stehen Sessel, ein großer Tisch, und es riecht nach Kaffee."],
      ["À Paris, Garnier les emmène dans une rue calme. L'atelier est un **bureau** de design sonore. « Mon père **travaillait** ici. Il **dirigeait** une équipe de dix **ingénieurs**. Aujourd'hui, c'est **moi** le **patron**. » Oratio s'étonne : « Mais Marcel travaillait dans une petite boutique ! – C'est ce que mon père lui a proposé : un **poste** ici. Marcel a refusé. »", "In Paris führt Garnier sie in eine ruhige Straße. Die Werkstatt ist ein Büro für Sounddesign. „Mein Vater arbeitete hier. Er leitete ein Team von zehn Ingenieuren. Heute bin ich der Chef.“ Oratio wundert sich: „Aber Marcel arbeitete in einem kleinen Laden!“ – „Das hat mein Vater ihm angeboten: eine Stelle hier. Marcel lehnte ab.“"],
      ["Une jeune **ingénieure** les accueille : « Bonjour ! Je suis Camille, **la responsable** du studio. Nous **enregistrons** des sons de partout : de la pluie, des trains, des voix de grands-mères. » Hugo ouvre la bouche : « Des voix de grands-mères ? – **Bien sûr** ! Les plus belles ! »", "Eine junge Ingenieurin begrüßt sie: „Guten Tag! Ich bin Camille, die Leiterin des Studios. Wir nehmen Töne von überall auf: Regen, Züge, Stimmen von Großmüttern.“ Hugo reißt den Mund auf: „Stimmen von Großmüttern?“ – „Natürlich! Die schönsten!“"],
      ["Lena lit un **contrat** sur le mur, encadré. « Pourquoi il a refusé ? – Il voulait **rester libre**, répond Garnier. Mon père lui offrait un bon **salaire**, mais Marcel disait : « Je veux **réparer**, pas **produire**. » » Oratio sourit. Il pense à son propre **travail**, à Munich. « Moi aussi, je préfère réparer. »", "Lena liest einen eingerahmten Vertrag an der Wand. „Warum hat er abgelehnt?“ – „Er wollte frei bleiben“, antwortet Garnier. „Mein Vater bot ihm ein gutes Gehalt, aber Marcel sagte: ‚Ich will reparieren, nicht produzieren.‘“ Oratio lächelt. Er denkt an seine eigene Arbeit in München. „Ich ziehe es auch vor zu reparieren.“"],
      ["Au fond du couloir, il y a une petite pièce. Un vieux coffre gris, lourd, attend sous la fenêtre. « Mon père m'a dit : « Ouvre-le seulement devant des gens qui réparent. » » Garnier regarde Oratio longtemps. « Je crois que c'est vous. »", "Am Ende des Flurs liegt ein kleiner Raum. Ein alter grauer, schwerer Tresor steht unter dem Fenster. „Mein Vater sagte mir: ‚Öffne ihn nur vor Leuten, die reparieren.‘“ Garnier sieht Oratio lange an. „Ich glaube, Sie sind es.“"]
    ], "→ Garnier ouvre un coffre. Dedans : une cassette."),
    voc("Les métiers", [
      ["l'électricien / l'électricienne", "Elektriker(in)"], ["l'ingénieur(e)", "Ingenieur(in)"], ["le médecin", "Arzt / Ärztin"], ["l'infirmier / l'infirmière", "Krankenpfleger(in)"],
      ["le professeur", "Lehrer(in)"], ["le vendeur / la vendeuse", "Verkäufer(in)"], ["le cuisinier / la cuisinière", "Koch / Köchin"], ["le chauffeur", "Fahrer"],
      ["le directeur / la directrice", "Direktor(in)"], ["le collègue / la collègue", "Kollege / Kollegin"], ["le patron / la patronne", "Chef(in)"]
    ]),
    voc("Au travail", [
      ["travailler", "arbeiten"], ["le bureau", "Büro"], ["la réunion", "Besprechung"], ["le rendez-vous", "Termin"], ["le salaire", "Gehalt"], ["le contrat", "Vertrag"],
      ["le CV", "Lebenslauf"], ["postuler", "sich bewerben"], ["le chômage", "Arbeitslosigkeit"], ["les congés (m.)", "Urlaub"], ["l'horaire (m.)", "Arbeitszeit"]
    ]),
    h("Am Telefon"),
    voc("Phrases utiles", [
      ["Allô ? Bonjour, ici Koffi Koevi.", "Hallo? Guten Tag, hier ist Koffi Koevi."],
      ["Je voudrais parler à Madame Martin.", "Ich möchte mit Frau Martin sprechen."],
      ["Ne quittez pas, je vous la passe.", "Bleiben Sie dran, ich verbinde Sie."],
      ["Elle n'est pas là. Voulez-vous laisser un message ?", "Sie ist nicht da. Möchten Sie eine Nachricht hinterlassen?"],
      ["Pouvez-vous répéter, s'il vous plaît ?", "Können Sie das bitte wiederholen?"],
      ["Je vous rappelle plus tard.", "Ich rufe Sie später zurück."]
    ]),
    h("Eine E-Mail schreiben"),
    tb(["Teil", "Formel"], [
      ["Anrede (formell)", "Madame, Monsieur, · Bonjour Madame Martin,"],
      ["Anrede (Kollege)", "Bonjour Paul, · Salut Paul,"],
      ["Anlass", "Je vous écris au sujet de … · Suite à notre conversation …"],
      ["Bitte", "Pourriez-vous m'envoyer … ? · Je vous serais reconnaissant de …"],
      ["Schluss (formell)", "Cordialement, · Bien cordialement, · Veuillez agréer, Madame, mes salutations distinguées."],
      ["Schluss (locker)", "À bientôt, · Bonne journée, · Amicalement,"]
    ]),
    dlg("Prendre un rendez-vous", [
      ["Secrétaire", "Cabinet Dupont, bonjour.", "Praxis Dupont, guten Tag."],
      ["Client", "Bonjour, je voudrais prendre un rendez-vous avec le docteur, s'il vous plaît.", "Guten Tag, ich möchte einen Termin beim Arzt vereinbaren."],
      ["Secrétaire", "Mardi à 14 heures, ça vous convient ?", "Dienstag um 14 Uhr, passt Ihnen das?"],
      ["Client", "Oui, parfait. Merci beaucoup. Au revoir.", "Ja, perfekt. Vielen Dank. Auf Wiedersehen."]
    ]),
    D.krass([
      ["Das Wort **le patron** bedeutet nicht nur Chef – in der Gastronomie ist *le patron* auch der **Inhaber**. *La patronne* = Chefin. Der Chef einer Abteilung ist **le directeur / la directrice**.", "*patron* = chef, propriétaire."],
      ["**Beruf ohne Artikel:** *Je suis ingénieur.* (nicht *un ingénieur*). Nur mit Adjektiv: *Je suis un bon ingénieur.* Das ist ein Klassiker bei Deutschsprachigen.", "*Je suis ingénieur* : pas d'article."],
      ["**Gehalt:** *le salaire* (brutto: *brut*, netto: *net*). In Frankreich sagt man oft **« net »** – das, was auf dem Konto landet – und spricht von **mensuel** (monatlich), selten vom Jahresgehalt.", "*salaire brut / net*"]
    ]),
    D.tief(["Vertiefung: Berufswelt", "Approfondissement : monde du travail"], [
      ["**Berufe:** *médecin, avocat, ingénieur, professeur, infirmier/infirmière, boulanger, informaticien, comptable.* Weibliche Formen: *une avocate, une infirmière, une professeure* (oder: *une professeur*).", "**Métiers**"],
      ["**Bewerbung:** *le CV, la lettre de motivation, l'entretien (Vorstellungsgespräch), le poste, l'expérience, les compétences.* *Je postule pour le poste de…*", "**Candidature**"],
      ["**Vertrag:** *CDI* (unbefristet), *CDD* (befristet), *stage* (Praktikum), *alternance* (duale Ausbildung), *démissionner* (kündigen, selbst), *licencier* (kündigen, Arbeitgeber).", "**Contrats**"],
      ["**Büro:** *une réunion, un collègue, le patron, un dossier, un rendez-vous, télétravailler.* *J'ai une réunion à dix heures.*", "**Bureau**"]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Garnier est le patron de l'atelier.", true, "C'est moi le patron."),
      tf("Marcel a accepté le poste.", false, "Il a refusé."),
      tf("Oratio préfère réparer.", true, "Moi aussi, je préfère réparer.")
    ]),
    xg("Übung 1 – Arbeit und Telefon", "Exercice 1 – Travail et téléphone", [
      mc("Wie beendet man eine formelle E-Mail?", ["Salut !", "Cordialement,", "Ciao,", "Bisous,"], 1, "Cordialement = mit freundlichen Grüßen."),
      mc("*Ne quittez pas* bedeutet am Telefon …", ["Gehen Sie nicht weg.", "Bleiben Sie dran.", "Rufen Sie nicht an.", "Legen Sie auf."], 1, "Ne quittez pas = bleiben Sie dran."),
      mc("*Un rendez-vous* ist …", ["ein Vertrag", "ein Termin", "ein Gehalt", "ein Lebenslauf"], 1, "rendez-vous = Termin."),
      gap("Je voudrais ___ à Madame Martin. (sprechen)", "parler", "parler à."),
      gap("Je vous ___ plus tard. (zurückrufen)", "rappelle", "je vous rappelle."),
      gap("Voulez-vous laisser un ___ ? (Nachricht)", "message", "message."),
      ord(["Je", "voudrais", "prendre", "un", "rendez-vous", "."], "Je voudrais prendre un rendez-vous .", "Termin vereinbaren."),
      mat([["le bureau", "Büro"], ["le collègue", "Kollege"], ["le salaire", "Gehalt"], ["la réunion", "Besprechung"], ["postuler", "sich bewerben"]])
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gc("Ich bin Ingenieur. → Je suis ___. (ingénieur)", "ingénieur", "kein Artikel."),
      gc("Unbefristeter Vertrag. → Un ___. (CDI)", "CDI", "CDI."),
      gc("Vorstellungsgespräch. → Un ___ d'embauche. (entretien)", "entretien", "un entretien."),
      mc("Wer *démissionne*?", ["der Arbeitgeber", "der Arbeitnehmer", "der Kunde"], 1, "démissionner = selbst kündigen."),
      mc("Was heißt *brut*?", ["netto", "brutto", "monatlich"], 1, "brut = brutto."),
      ord(["Je", "préfère", "réparer,", "pas", "produire."], "Je préfère réparer, pas produire.")
    ])
  ]
});
})();
