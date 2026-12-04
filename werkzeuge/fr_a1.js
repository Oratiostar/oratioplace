// Französischkurs A1 – Teil 1 (Lektionen 1–7). Erklärungen auf Deutsch, Beispiele auf Französisch.
(function(){
var D = FZ, p = D.p, h = D.h, tip = D.tip, warn = D.warn, ul = D.ul, tb = D.tb, ex = D.ex, voc = D.voc, dlg = D.dlg, mc = D.mc, gap = D.gap, ord = D.ord, mat = D.mat, xg = D.xg, tf = D.tf, gn = D.gn, gc = D.gc;

D.add({ id: "a1-aussprache", lv: "A1", t: ["Alphabet, Akzente und Aussprache", "Alphabet, accents et prononciation"], s: ["Buchstaben, Akzente, Nasale, stumme Endungen, Bindung – so klingt Französisch.", "Lettres, accents, nasales, lettres muettes, liaison."], k: "alphabet buchstabe akzent aussprache nasal liaison bindung stumm lautschrift accent prononciation",
  b: [
    D.story("Bonjour, Lyon !", [
      ["Le voyage de Munich à Lyon est long. Oratio a un sandwich, un livre et une grande valise. Par la fenêtre, il voit des champs, des vaches, puis de grandes maisons. Enfin, le train **s'arrête**.", "Die Reise von München nach Lyon ist lang. Oratio hat ein Sandwich, ein Buch und einen großen Koffer. Durchs Fenster sieht er Felder, Kühe, dann große Häuser. Endlich hält der Zug."],
      ["Oratio descend du train. Il est à Lyon, à la gare de la Part-Dieu. Il est un peu fatigué, mais **content**. Une jeune femme lui fait un grand signe : « Oratio ! Ici ! »", "Oratio steigt aus dem Zug. Er ist in Lyon, am Bahnhof Part-Dieu. Er ist ein bisschen müde, aber froh. Eine junge Frau winkt ihm zu: „Oratio! Hier!“"],
      ["Oratio connaît Lena seulement par messages et par vidéo. Mais son sourire est exactement comme sur l'écran. Il sent son cœur battre un peu plus vite.", "Oratio kennt Lena nur von Nachrichten und Videos. Aber ihr Lächeln ist genau wie auf dem Bildschirm. Er spürt sein Herz ein bisschen schneller schlagen."],
      ["C'est Lena, son amie. « Bonjour ! Bienvenue à Lyon ! » Elle parle vite, et Oratio comprend seulement la moitié. Pas grave : il a **le temps** d'apprendre.", "Es ist Lena, seine Freundin. „Guten Tag! Willkommen in Lyon!“ Sie spricht schnell, und Oratio versteht nur die Hälfte. Nicht schlimm: Er hat Zeit zu lernen."],
      ["Dans la rue, Oratio entend des mots français partout : « merci », « s'il vous plaît », « ça va ? ». Il répète, mais ses mots sonnent bizarres. Lena rit gentiment : « Tu vas voir, le français, c'est comme la musique. »", "Auf der Straße hört Oratio überall französische Wörter: „danke“, „bitte“, „geht's?“. Er wiederholt sie, aber seine Wörter klingen komisch. Lena lacht freundlich: „Du wirst sehen, Französisch ist wie Musik.“"]
    ], "→ Lena a une surprise : sa grand-mère attend Oratio dans une vieille boutique…"),
    p("Französisch wird anders gesprochen, als es geschrieben wird – aber nach festen Regeln. Wer die Regeln kennt, kann jedes Wort richtig lesen. Das Schriftbild ist vor allem deshalb „unehrlich“, weil viele Buchstaben am Wortende **nicht** gesprochen werden."),
    h("Das Alphabet"),
    p("Das französische Alphabet hat dieselben 26 Buchstaben wie das deutsche, aber die Buchstabennamen klingen anders. Drück auf 🔊, um sie zu hören."),
    tb(["A a", "B b", "C c", "D d", "E e", "F f", "G g"], [["[a]", "[be]", "[se]", "[de]", "[eu]", "[èf]", "[sche]"]]),
    tb(["H h", "I i", "J j", "K k", "L l", "M m", "N n"], [["[asch]", "[i]", "[schi]", "[ka]", "[èl]", "[èm]", "[èn]"]]),
    tb(["O o", "P p", "Q q", "R r", "S s", "T t", "U u"], [["[o]", "[pe]", "[kü]", "[èr]", "[ès]", "[te]", "[ü]"]]),
    tb(["V v", "W w", "X x", "Y y", "Z z"], [["[we]", "[dubl'we]", "[iks]", "[i grèk]", "[zèd]"]]),
    ex([["Comment ça s'écrit ? – B-O-N-J-O-U-R.", "Wie schreibt man das? – B-O-N-J-O-U-R."], ["Mon nom est Dupont : D-U-P-O-N-T.", "Mein Name ist Dupont: D-U-P-O-N-T."]]),
    h("Die Akzente und das ç"),
    p("Akzente ändern die Aussprache oder unterscheiden Wörter. Sie gehören fest zur Schreibweise: ohne Akzent ist ein Wort falsch geschrieben."),
    tb(["Zeichen", "Klang", "Beispiel"], [
      ["é (accent aigu)", "geschlossenes e, wie in „Tee“", "été [ete] – Sommer"],
      ["è, ê (accent grave / circonflexe)", "offenes e, wie in „Bär“", "père [pär] – Vater · fête – Fest"],
      ["ë, ï (tréma)", "beide Vokale werden getrennt gesprochen", "Noël – Weihnachten"],
      ["à, ù", "ändern den Klang nicht; sie unterscheiden Wörter", "à (zu, in) ≠ a (hat) · où (wo) ≠ ou (oder)"],
      ["â, î, ô, û", "meist nur Schreibung (früher stand dort ein s)", "hôtel, île, âge"],
      ["ç (cédille)", "c wird vor a, o, u wie s gesprochen", "français [fransä], garçon"],
      ["œ", "Zusammenschreibung von o + e, klingt wie „eu“", "sœur – Schwester, œuf – Ei"]
    ], "Tipp: Auf dem Handy hältst du den Buchstaben lange gedrückt, um é, è, ç usw. zu wählen. Bei den Lückentexten dieses Kurses werden fehlende Akzente nicht als Fehler gezählt."),
    h("Stumme Endbuchstaben"),
    p("Die meisten Konsonanten am Wortende werden **nicht** gesprochen: *petit* [pti], *grand* [gran], *vous* [wu], *trop* [tro], *beaucoup* [boku], *nuit* [nüi], *chez* [sche]. Das Plural-s und die Verbendungen **-e, -es, -ent** sind ebenfalls stumm."),
    tip("Eselsbrücke **CaReFuL**: Die Konsonanten **C, R, F, L** am Wortende werden meistens gesprochen: *avec, hiver, neuf, bel*. Ausnahmen gibt es (*parler* – das r ist stumm)."),
    h("Die Nasalvokale"),
    p("Französisch hat vier Nasalvokale. Der Vokal klingt durch die Nase, das n/m wird **nicht** hinterher gesprochen."),
    tb(["Schreibung", "Klang", "Beispiel"], [
      ["an, am, en, em", "[ã] wie nasales „a“", "dans, enfant, chambre"],
      ["on, om", "[õ] wie nasales „o“", "bon, nom, maison"],
      ["in, im, ain, ein, un", "[ẽ] wie nasales „ä“", "vin, pain, plein, un"],
      ["oin", "[wẽ]", "coin, loin, moins"]
    ]),
    p("Kein Nasal, wenn nach dem n/m ein Vokal oder ein zweites n/m folgt: *bonne* [bon], *année* [ane], *ami* [ami]."),
    h("Wichtige Lautgruppen"),
    tb(["Schreibung", "Klang", "Beispiel"], [
      ["ou", "[u] wie „Uhr“", "vous, bonjour, rouge"],
      ["u", "[ü] wie „Tür“ – Lippen rund, Zunge vorn", "tu, rue, sur"],
      ["eu, œu", "[ö] wie „schön“ oder „öffnen“", "peu, heure, sœur"],
      ["oi", "[oa] wie „Boa“", "moi, voiture, noir"],
      ["ai, ei", "[ä]", "mais, j'aime, neige"],
      ["au, eau", "[o] geschlossen", "chaud, beau, eau"],
      ["ch", "[sch]", "chat, chambre, chercher"],
      ["j, g vor e/i/y", "[sch] weich wie in „Garage“", "je, jour, manger, gîte"],
      ["g vor a/o/u", "[g] hart", "garçon, gare, goût"],
      ["gn", "[nj] wie in „Champagner“", "montagne, ligne"],
      ["qu", "[k]", "quand, qui, que"],
      ["ill, il nach Vokal", "[j] wie „Jahr“", "fille, travail, soleil"],
      ["h", "stumm", "homme, hôtel, heure"],
      ["r", "im Rachen gesprochen, weiches Reibe-r", "rouge, merci, très"]
    ]),
    h("Liaison, Enchaînement und Élision"),
    ul(["**Liaison** (Bindung): Ein stummer Konsonant am Wortende wird vor einem Vokal gesprochen: *les amis* [lèzami], *vous avez* [wuzave], *un homme* [önom]. Aus s und x wird ein [z].", "**Enchaînement**: Der gesprochene Endkonsonant wird zum nächsten Wort hinübergezogen: *il a* [ila], *elle est* [èlè].", "**Élision**: Vor einem Vokal oder stummen h fällt das e/a weg und es kommt ein Apostroph: *je + aime = j'aime*, *le + ami = l'ami*, *la + école = l'école*, *ne + est = n'est*."]),
    warn("Zwischen Wörtern gibt es im Französischen keine Pause und keinen starken Akzent. Der Satz fließt, und nur die **letzte Silbe** einer Wortgruppe wird leicht betont."),
    D.krass([
      ["Das Wort **oiseaux** (Vögel) hat 7 Buchstaben, klingt aber nur wie [wazo]. Französisch schreibt viel mehr, als es spricht.", "Le mot **oiseaux** a 7 lettres mais se prononce [wazo]."],
      ["**eau** (Wasser) hat drei Buchstaben und nur **einen** Laut: [o]. Auch **œuf** ändert sich: *un œuf* [œf] – *des œufs* [ø]. Im Plural verschwindet das f!", "**eau** : 3 lettres, un seul son [o]. *un œuf* [œf] – *des œufs* [ø]."],
      ["Im Französischen gibt es **keinen Wortakzent** wie im Deutschen: Alle Silben sind etwa gleich lang, nur die **letzte** der Wortgruppe wird betont. Deshalb klingt Französisch „gleitend“.", "Pas d'accent de mot : seule la **dernière** syllabe du groupe est accentuée."]
    ]),
    D.tief(["Vertiefung: Wie man Französisch liest", "Approfondissement : comment lire le français"], [
      ["**Stumme Endungen:** Am Wortende sprechen sich meist nur **c, r, f, l** („CaReFuL“): *sac, fleur, neuf, sel*. Aber: *parler, nez, chat, petit* – das Ende ist stumm.", "**Lettres finales muettes** : on prononce surtout **c, r, f, l** (« CaReFuL »)."],
      ["**Nasale:** *an/en* [ɑ̃], *on* [ɔ̃], *in/ain/ein* [ɛ̃], *un* [œ̃]. Der Mund bleibt offen, das n/m wird **nicht** gesprochen: *bon, vin, enfant*.", "**Voyelles nasales** : an/en, on, in, un – le n ne se prononce pas."],
      ["**Liaison:** Ein sonst stummer Endkonsonant wird vor einem Vokal gesprochen: *les amis* [lézami], *un ami* [œ̃nami]. **Nicht** bei *et*: *un homme et une femme*.", "**Liaison** : *les amis* [lézami]. Jamais après *et*."],
      ["**ç, é, è, ê, ù:** Der Akzent ändert den Laut oder das Wort: *a* (hat) – *à* (zu), *ou* (oder) – *où* (wo), *sur* (auf) – *sûr* (sicher).", "Les accents changent le son ou le mot : *ou* / *où*, *a* / *à*."]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Oratio arrive à Lyon en avion.", false, "Il descend du train. = Er steigt aus dem Zug."),
      tf("Lena est une amie d'Oratio.", true, "C'est Lena, son amie."),
      tf("Oratio comprend tout ce que Lena dit.", false, "Il comprend seulement la moitié.")
    ]),
    xg("Übung 1 – Aussprache erkennen", "Exercice 1 – Reconnaître les sons", [
      mc("Wie klingt **ou** in *bonjour*?", ["wie „ü“", "wie „u“ (Uhr)", "wie „o“", "wie „au“"], 1, "ou = [u]: bonjour [bonschur]."),
      mc("Welches Wort enthält einen **Nasalvokal**?", ["bonne", "année", "bon", "ami"], 2, "In bon wird das n nicht gesprochen: [bõ]. In bonne, année und ami folgt auf n/m ein Vokal oder ein zweites n."),
      mc("Wie spricht man **ç** in *français*?", ["wie k", "wie s", "wie sch", "gar nicht"], 1, "ç = [s]. Das Häkchen macht aus dem c vor a/o/u ein weiches s."),
      mc("Was passiert bei **je + aime**?", ["je aime", "j'aime", "jaime", "je-aime"], 1, "Vor einem Vokal fällt das e weg: j'aime (Élision)."),
      mc("Welches Wort enthält ein gesprochenes **Endkonsonant**-Muster nach CaReFuL?", ["petit", "vous", "avec", "grand"], 2, "avec endet auf c, das gesprochen wird: [awèk]. Bei petit, vous und grand sind t, s, d stumm.")
    ]),
    xg("Übung 2 – Schreiben und Hören", "Exercice 2 – Écrire et écouter", [
      gap("Mit Akzent: *C'est la f___te de la musique.* (ê)", "ê", "fête mit accent circonflexe."),
      gap("Das Wort für „Sommer“ (mit zwei Akzenten, ohne Artikel): ___", "été", "été [ete]."),
      gap("Vor einem Vokal: ___ami (bestimmter Artikel)", "l'", "Élision: l'ami."),
      gap("Mit Liaison gesprochen als [lèzami]: Les ___ (Freunde)", "amis", "les amis [lèzami] – das s von les wird vor Vokal zu [z]."),
      mat([["ou", "[u] wie in vous"], ["u", "[ü] wie in tu"], ["eu", "[ö] wie in peu"], ["oi", "[oa] wie in moi"], ["ch", "[sch] wie in chat"]])
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      mc("Wie spricht man *eau*?", ["[eau]", "[o]", "[eaw]"], 1, "eau = [o]."),
      mc("Welcher Laut ist am Ende von *petit* zu hören?", ["[t]", "kein t", "[tt]"], 1, "Das t ist stumm: [peti]."),
      mc("Welches Wort bedeutet „wo“?", ["ou", "où", "u"], 1, "où = wo; ou = oder."),
      gn("Man schreibt „ich habe“ so: j'___ (Verb avoir)", "ai", "j'ai."),
      mc("Wo gibt es KEINE Liaison?", ["les amis", "un ami", "un homme et une femme"], 2, "Nach *et* nie eine Liaison.")
    ])
  ]
});

D.add({ id: "a1-vorstellen", lv: "A1", t: ["Bonjour ! Begrüßen und sich vorstellen", "Bonjour ! Saluer et se présenter"], s: ["Begrüßen, verabschieden, tu und vous, Name, Herkunft, Beruf, Alter.", "Saluer, tu et vous, nom, origine, métier, âge."], k: "bonjour begruessen vorstellen tu vous name herkunft beruf alter etre s'appeler habiter salut se presenter",
  b: [
    D.story("Je m'appelle Oratio", [
      ["Lena marche vite dans les petites rues. Oratio la suit avec sa valise, qui fait un grand bruit sur les pavés. « C'est encore loin ? – Non, c'est **là-bas**, tout près ! »", "Lena geht schnell durch die kleinen Gassen. Oratio folgt ihr mit seinem Koffer, der auf dem Pflaster großen Lärm macht. „Ist es noch weit?“ – „Nein, es ist dort drüben, ganz nah!“"],
      ["Dans la vieille rue Saint-Georges, Lena s'arrête devant une porte verte. « Voici ma grand-mère, **Mamie Odile** ! » Une dame aux cheveux gris sourit. « Bonjour, jeune homme. Comment **vous appelez-vous** ? »", "In der alten Rue Saint-Georges bleibt Lena vor einer grünen Tür stehen. „Das ist meine Oma, Mamie Odile!“ Eine Dame mit grauen Haaren lächelt. „Guten Tag, junger Mann. Wie heißen Sie?“"],
      ["Odile regarde Oratio de la tête aux pieds. « Vous avez **quel âge** ? – J'ai trente-quatre ans. – Et vous êtes marié ? – Non, madame, je suis **célibataire**. » Lena rougit un peu.", "Odile mustert Oratio von Kopf bis Fuß. „Wie alt sind Sie?“ – „Ich bin vierunddreißig.“ – „Und sind Sie verheiratet?“ – „Nein, Madame, ich bin ledig.“ Lena wird ein bisschen rot."],
      ["« Je **m'appelle** Oratio. Je suis technicien en électronique. J'habite à Munich. » – « Enchantée ! Et moi, je suis de Lyon, depuis toujours. » Un garçon arrive en courant : « Salut ! Moi, c'est **Hugo**. »", "„Ich heiße Oratio. Ich bin Elektronik-Techniker. Ich wohne in München.“ – „Sehr erfreut! Und ich bin aus Lyon, schon immer.“ Ein Junge kommt gerannt: „Hallo! Ich bin Hugo.“"],
      ["Hugo a douze ans. Il parle beaucoup. « Tu viens d'Allemagne ? Tu aimes le football ? Moi, je suis fan de Lyon ! » Oratio répond : « Oui, un peu. » Odile sourit : « Entrez, entrez ! Le café est prêt. »", "Hugo ist zwölf Jahre alt. Er redet viel. „Du kommst aus Deutschland? Magst du Fußball? Ich bin Fan von Lyon!“ Oratio antwortet: „Ja, ein bisschen.“ Odile lächelt: „Kommt herein! Der Kaffee ist fertig.“"]
    ], "→ Odile ouvre la porte. Derrière, il y a un secret de trente ans."),
    p("In diesem Kapitel lernst du, wie man sich grüßt, wie man sich vorstellt und wie man höflich ein erstes Gespräch führt."),
    h("Begrüßen und Verabschieden"),
    voc("Wichtige Wörter", [
      ["Bonjour", "Guten Tag / Guten Morgen (bis ca. 18 Uhr)"],
      ["Bonsoir", "Guten Abend"],
      ["Bonne nuit", "Gute Nacht (beim Schlafengehen)"],
      ["Salut", "Hallo / Tschüss (unter Freunden)"],
      ["Au revoir", "Auf Wiedersehen"],
      ["À bientôt / À demain", "Bis bald / Bis morgen"],
      ["Merci (beaucoup)", "Danke (vielmals)"],
      ["S'il vous plaît / s'il te plaît", "bitte (Bitte um etwas)"],
      ["De rien / Je vous en prie", "Bitte (Antwort auf Danke)"],
      ["Excusez-moi / Pardon", "Entschuldigung"],
      ["Comment allez-vous ? / Ça va ?", "Wie geht es Ihnen? / Wie geht's?"],
      ["Très bien, merci. Et vous ?", "Sehr gut, danke. Und Ihnen?"]
    ]),
    h("tu oder vous?"),
    p("Französisch kennt wie das Deutsche eine Du- und eine Sie-Form. **tu** benutzt man bei Familie, Freunden, Kindern und Gleichaltrigen in lockerer Umgebung. **vous** benutzt man bei Fremden, bei Älteren, im Beruf und im Geschäft – und **vous** ist außerdem der Plural von tu („ihr“)."),
    warn("Im Zweifel: **vous**. Das Duzen bietet meist die ältere oder ranghöhere Person an: *On peut se tutoyer ?*"),
    h("Sich vorstellen: être und s'appeler"),
    tb(["Person", "être (sein)", "s'appeler (heißen)"], [
      ["je", "je suis", "je m'appelle"],
      ["tu", "tu es", "tu t'appelles"],
      ["il / elle / on", "il est", "il s'appelle"],
      ["nous", "nous sommes", "nous nous appelons"],
      ["vous", "vous êtes", "vous vous appelez"],
      ["ils / elles", "ils sont", "ils s'appellent"]
    ]),
    ex([
      ["Je m'appelle Koffi.", "Ich heiße Koffi."],
      ["Comment tu t'appelles ? – Comment vous appelez-vous ?", "Wie heißt du? – Wie heißen Sie?"],
      ["Je suis allemand. / Je suis allemande.", "Ich bin Deutscher. / Ich bin Deutsche.", "Bei Nationalität und Beruf wird die weibliche Form meist mit -e gebildet."],
      ["J'habite à Berlin.", "Ich wohne in Berlin."],
      ["Je viens d'Allemagne.", "Ich komme aus Deutschland."],
      ["Je suis électricien.", "Ich bin Elektriker.", "Nach être steht der Beruf ohne Artikel."],
      ["J'ai trente ans.", "Ich bin dreißig Jahre alt.", "Das Alter wird mit **avoir** gesagt, nicht mit être!"],
      ["Enchanté(e) !", "Freut mich!"]
    ]),
    h("Länder und Nationalitäten"),
    tb(["Land", "männlich", "weiblich"], [
      ["l'Allemagne", "allemand", "allemande"],
      ["la France", "français", "française"],
      ["l'Autriche", "autrichien", "autrichienne"],
      ["la Suisse", "suisse", "suisse"],
      ["l'Italie", "italien", "italienne"],
      ["l'Espagne", "espagnol", "espagnole"],
      ["les États-Unis", "américain", "américaine"]
    ], "Nationalitäten werden im Französischen kleingeschrieben (je suis allemand), das Land mit Großbuchstaben."),
    dlg("Premier contact – Erstes Kennenlernen", [
      ["A", "Bonjour ! Je m'appelle Marie. Et vous ?", "Guten Tag! Ich heiße Marie. Und Sie?"],
      ["B", "Bonjour, Marie. Je m'appelle Lukas. Je suis allemand.", "Guten Tag, Marie. Ich heiße Lukas. Ich bin Deutscher."],
      ["A", "Enchantée, Lukas. Vous habitez où ?", "Freut mich, Lukas. Wo wohnen Sie?"],
      ["B", "J'habite à Munich. Et vous ?", "Ich wohne in München. Und Sie?"],
      ["A", "J'habite à Lyon. Je suis professeure.", "Ich wohne in Lyon. Ich bin Lehrerin."]
    ]),
    D.krass([
      ["Franzosen benutzen **vous** viel häufiger als wir **Sie**: bei Älteren, bei Fremden, im Geschäft. Mit *tu* zu früh anzufangen, wirkt unhöflich.", "Les Allemands emploient *Sie* moins largement ; ici *vous* est très courant."],
      ["**Enchanté** wird ein Mann sagen, **enchantée** eine Frau – man hört den Unterschied nicht, aber man schreibt ihn.", "**Enchanté / enchantée** : même son, orthographe différente."],
      ["Zur Begrüßung gibt man sich in Frankreich oft **la bise** – Wangenküsse. In Lyon sind es traditionell **zwei**, in anderen Regionen drei oder vier.", "On se fait **la bise** : deux à Lyon, ailleurs trois ou quatre."]
    ]),
    D.tief(["Vertiefung: Sich vorstellen", "Approfondissement : se présenter"], [
      ["**Wie heißt du?** *Comment tu t'appelles ?* – **Wie heißen Sie?** *Comment vous appelez-vous ?* Antwort: *Je m'appelle …* oder lässig *Moi, c'est …*", "**Comment tu t'appelles ?** / **Comment vous appelez-vous ?** → *Je m'appelle…*"],
      ["**Herkunft und Wohnort:** *Je viens de / d'…* (ich komme aus), *Je suis allemand(e)* (ich bin Deutscher/Deutsche), *J'habite à Munich* (ich wohne in München).", "**Origine et domicile** : *Je viens de…*, *Je suis allemand(e)*, *J'habite à…*"],
      ["**Berufe ohne Artikel:** *Je suis technicien*, nicht *un technicien*. Weibliche Form: *-ne, -rice, -euse*: *technicienne*, *actrice*, *vendeuse*.", "**Métiers sans article** : *Je suis technicien*. Féminin : *technicienne*."],
      ["**être** und **avoir**: *je suis, tu es, il est, nous sommes, vous êtes, ils sont* – *j'ai, tu as, il a, nous avons, vous avez, ils ont*.", "*être* et *avoir* au présent."]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Oratio habite à Lyon.", false, "Il habite à Munich."),
      tf("Mamie Odile est la grand-mère de Lena.", true, "« Voici ma grand-mère. »"),
      tf("Hugo arrive en voiture.", false, "Il arrive en courant = er kommt gerannt.")
    ]),
    xg("Übung 1 – Sich vorstellen", "Exercice 1 – Se présenter", [
      mc("Wie sagt man „Ich bin 25 Jahre alt“?", ["Je suis 25 ans.", "J'ai 25 ans.", "Je fais 25 ans.", "Je suis de 25 ans."], 1, "Das Alter wird mit avoir ausgedrückt: j'ai … ans."),
      mc("Welche Anrede passt zu einer **fremden Verkäuferin**?", ["Salut, ça va ?", "Tu es gentille.", "Bonjour, madame. Vous allez bien ?", "Comment tu t'appelles ?"], 2, "Fremde und Kunden siezt man: vous."),
      mc("Was bedeutet *De rien*?", ["Danke", "Bitte (nach einem Dank)", "Entschuldigung", "Auf Wiedersehen"], 1, "De rien = keine Ursache."),
      gap("Je ___ allemand. (être)", "suis", "je suis."),
      gap("Vous ___ où ? – J'habite à Paris. (habiter)", "habitez", "vous habitez."),
      gap("Elle ___ Camille. (s'appeler)", "s'appelle", "elle s'appelle – die Reflexivform behält das s'."),
      gap("Nous ___ français. (être)", "sommes", "nous sommes."),
      ord(["Je", "m'appelle", "Anna", "."], "Je m'appelle Anna .", "Subjekt – Verb – Name."),
      mat([["Bonsoir", "Guten Abend"], ["Merci", "Danke"], ["À demain", "Bis morgen"], ["Pardon", "Entschuldigung"], ["S'il vous plaît", "Bitte (Bitte um etwas)"]])
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gn("Je ___ Oratio. (Verb: heißen, reflexiv, ich)", "m'appelle", "je m'appelle."),
      gn("Il ___ technicien. (être, il)", "est", "il est."),
      gn("Nous ___ de Lyon. (être, nous)", "sommes", "nous sommes."),
      mc("Wie fragt man höflich nach dem Namen?", ["Comment tu t'appelles ?", "Comment vous appelez-vous ?", "Quel âge as-tu ?"], 1, "vous + appelez-vous."),
      ord(["J'habite", "à", "Munich."], "J'habite à Munich."),
      mc("Welche Form ist weiblich?", ["enchanté", "enchantée", "enchantés"], 1, "enchantée.")
    ])
  ]
});

D.add({ id: "a1-zahlen", lv: "A1", t: ["Zahlen, Uhrzeit und Datum", "Nombres, heure et date"], s: ["0 bis 1000, Wochentage, Monate, Uhrzeit sagen, Daten und Telefonnummern.", "0 à 1000, jours, mois, dire l'heure, dates."], k: "zahlen uhrzeit datum wochentage monate nombres heure date jour mois soixante-dix quatre-vingts",
  b: [
    D.story("Le numéro 14", [
      ["Il est midi. Dans la rue, il y a du bruit : des voitures, des enfants, un vendeur de journaux. Oratio regarde les numéros sur les portes : **douze**, **treize**… et **quatorze**.", "Es ist Mittag. Auf der Straße ist es laut: Autos, Kinder, ein Zeitungsverkäufer. Oratio schaut auf die Nummern an den Türen: zwölf, dreizehn … und vierzehn."],
      ["La porte de la boutique porte le **numéro quatorze**. Odile cherche la clé dans son sac. « Elle est là… Non. Ah, **voilà** ! » Sur la porte, il y a un papier jaune : « À vendre – 06 12 34 56 78 ».", "Die Tür des Ladens trägt die Nummer vierzehn. Odile sucht den Schlüssel in ihrer Tasche. „Da ist er… Nein. Ah, hier!“ An der Tür hängt ein gelbes Papier: „Zu verkaufen – 06 12 34 56 78“."],
      ["Oratio note le numéro de téléphone dans son carnet : **zéro six, douze, trente-quatre, cinquante-six, soixante-dix-huit**. « Pourquoi vous écrivez ça ? demande Hugo. – Par habitude », répond Oratio.", "Oratio schreibt die Telefonnummer in sein Notizbuch. „Warum schreiben Sie das auf?“, fragt Hugo. – „Aus Gewohnheit“, antwortet Oratio."],
      ["« Quelqu'un veut acheter la maison, dit Hugo. Un monsieur propose **trois cent mille euros**. Il revient le **huit décembre**. » Odile ne dit rien. Elle regarde la porte. La boutique est fermée depuis **mille neuf cent quatre-vingt-quatorze**.", "„Jemand will das Haus kaufen“, sagt Hugo. „Ein Herr bietet dreihunderttausend Euro. Er kommt am achten Dezember wieder.“ Odile sagt nichts. Sie schaut die Tür an. Der Laden ist seit 1994 geschlossen."],
      ["Odile pose sa main sur la porte. « Trente ans, dit-elle. Trente ans sans entrer. » Lena prend sa main. Il y a un long silence. Hugo compte à voix basse : « Un, deux, **trois**… » Et la clé tourne.", "Odile legt ihre Hand auf die Tür. „Dreißig Jahre“, sagt sie. „Dreißig Jahre ohne hineinzugehen.“ Lena nimmt ihre Hand. Es ist lange still. Hugo zählt leise: „Eins, zwei, drei …“ Und der Schlüssel dreht sich."]
    ], "→ Odile tourne la clé. La porte s'ouvre avec un grand bruit."),
    p("Zahlen sind im Französischen logisch aufgebaut, bis auf eine Besonderheit: Ab 70 wird in Zwanzigern gezählt (Vigesimalsystem). Das üben wir zuerst."),
    h("0 bis 20"),
    tb(["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"], [["zéro", "un / une", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix"]]),
    tb(["11", "12", "13", "14", "15", "16", "17", "18", "19", "20"], [["onze", "douze", "treize", "quatorze", "quinze", "seize", "dix-sept", "dix-huit", "dix-neuf", "vingt"]]),
    h("20 bis 100"),
    tb(["20", "30", "40", "50", "60"], [["vingt", "trente", "quarante", "cinquante", "soixante"]]),
    ul(["21 = **vingt et un**, 22 = vingt-deux, 31 = **trente et un** – bei 21, 31, 41, 51, 61 steht ein **et**.", "**70** = soixante-dix (60 + 10), **71** = soixante et onze, 72 = soixante-douze …", "**80** = **quatre-vingts** (4 × 20) – ohne weitere Zahl mit -s, **81** = quatre-vingt-un, 82 = quatre-vingt-deux.", "**90** = quatre-vingt-dix (4 × 20 + 10), 91 = quatre-vingt-onze.", "**100** = cent, 200 = deux cents, 201 = deux cent un, **1000** = mille (ohne s: deux mille)."]),
    tip("In Belgien und der Schweiz sagt man oft **septante** (70), **huitante/octante** (80, nur Schweiz teils) und **nonante** (90). Das ist einfacher – und in Frankreich trotzdem verständlich."),
    h("Wochentage und Monate"),
    tb(["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"], [["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"]]),
    tb(["janvier", "février", "mars", "avril", "mai", "juin"], [["Januar", "Februar", "März", "April", "Mai", "Juni"]]),
    tb(["juillet", "août", "septembre", "octobre", "novembre", "décembre"], [["Juli", "August", "September", "Oktober", "November", "Dezember"]]),
    p("Wochentage und Monate schreibt man **klein**. *le lundi* heißt „montags / jeden Montag“, *lundi* (ohne le) heißt „am (kommenden) Montag“."),
    h("Das Datum"),
    ex([
      ["Quelle est la date aujourd'hui ? – C'est le 3 mai.", "Welches Datum ist heute? – Der 3. Mai."],
      ["Aujourd'hui, nous sommes le premier juin.", "Heute ist der 1. Juni.", "Nur der Erste heißt **le premier**, sonst gilt die normale Zahl: le deux, le trois …"],
      ["Mon anniversaire, c'est le 14 juillet.", "Mein Geburtstag ist am 14. Juli."],
      ["Je suis né(e) en 1990 (mille neuf cent quatre-vingt-dix).", "Ich bin 1990 geboren."]
    ]),
    h("Die Uhrzeit"),
    tb(["Uhrzeit", "Französisch"], [
      ["8:00", "Il est huit heures."],
      ["8:05", "Il est huit heures cinq."],
      ["8:15", "Il est huit heures et quart."],
      ["8:30", "Il est huit heures et demie."],
      ["8:45", "Il est neuf heures moins le quart."],
      ["8:50", "Il est neuf heures moins dix."],
      ["12:00", "Il est midi."],
      ["24:00", "Il est minuit."],
      ["14:30 (offiziell)", "Il est quatorze heures trente."]
    ], "Im Alltag sagt man 1–12 Uhr plus „du matin / de l'après-midi / du soir“. Fahrpläne, Ämter und Arbeitszeiten nutzen die 24-Stunden-Zählung."),
    ex([
      ["Quelle heure est-il ? – Il est dix heures.", "Wie spät ist es? – Es ist zehn Uhr."],
      ["Le train part à 7 h 45.", "Der Zug fährt um 7:45 Uhr ab."],
      ["À quelle heure tu travailles ? – À huit heures.", "Um wie viel Uhr arbeitest du? – Um acht Uhr."]
    ]),
    voc("Telefonnummern", [
      ["Mon numéro, c'est le 06 12 34 56 78.", "Meine Nummer ist die 06 12 34 56 78 (in Zweiergruppen gesprochen: zéro six, douze, trente-quatre …)."]
    ]),
    D.krass([
      ["**70 = soixante-dix** (60+10), **80 = quatre-vingts** (4×20), **90 = quatre-vingt-dix** (4×20+10). Wer nach Belgien oder in die Schweiz fährt, hört dort einfach **septante** und **nonante**.", "70 = 60+10, 80 = 4×20, 90 = 4×20+10. En Belgique/Suisse : *septante, nonante*."],
      ["Franzosen zählen Telefonnummern in **Zweiergruppen**: 06 12 34 56 78 = *zéro six, douze, trente-quatre, cinquante-six, soixante-dix-huit*.", "Les numéros se disent par groupes de **deux**."],
      ["**21 = vingt et un**, aber **22 = vingt-deux** – nur bei 21, 31, 41, 51, 61, 71 steht *et*. Und bei **81** nicht: *quatre-vingt-un*.", "**vingt et un** mais **vingt-deux** ; 81 = *quatre-vingt-un*."]
    ]),
    D.tief(["Vertiefung: Zahlen und Zeit", "Approfondissement : nombres et heure"], [
      ["**Grundzahlen:** 0 *zéro*, 1 *un/une*, 2 *deux*, 3 *trois*, 4 *quatre*, 5 *cinq*, 6 *six*, 7 *sept*, 8 *huit*, 9 *neuf*, 10 *dix*, 11 *onze*, 12 *douze*, 13 *treize*, 14 *quatorze*, 15 *quinze*, 16 *seize*.", "Nombres de 0 à 16."],
      ["**Hunderter und Tausender:** *cent* (100), *deux cents* (200, mit s), aber *deux cent un* (201, ohne s). *mille* (1000) bleibt immer gleich: *trois mille*.", "*cent* prend un s seulement s'il termine le nombre ; *mille* est invariable."],
      ["**Uhrzeit:** *Il est huit heures.* (8:00) – *huit heures et quart* (8:15) – *huit heures et demie* (8:30) – *neuf heures moins le quart* (8:45). Gesprochen sagt man oft digital: *huit heures quarante-cinq*.", "**Heure** : *et quart, et demie, moins le quart*."],
      ["**Datum:** *le huit décembre* (der 8. Dezember). Nur der **erste** Tag ist ordinal: *le premier décembre*. Jahre: *en mille neuf cent quatre-vingt-quatorze* oder *en dix-neuf cent…* (nur schriftlich selten).", "**Date** : *le huit décembre*, mais *le premier*."]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("La boutique est au numéro 14.", true, "Le numéro quatorze."),
      tf("Le monsieur propose 30 000 euros.", false, "Trois cent mille = 300 000."),
      tf("La boutique est fermée depuis 1994.", true, "Mille neuf cent quatre-vingt-quatorze.")
    ]),
    xg("Übung 1 – Zahlen und Zeit", "Exercice 1 – Nombres et heure", [
      mc("Wie heißt **80**?", ["huitante-dix", "quatre-vingts", "soixante-vingt", "octante-un"], 1, "80 = quatre-vingts (4 × 20). In der Schweiz auch huitante."),
      mc("Welche Zahl ist **71**?", ["soixante-onze", "soixante et onze", "septante-un", "soixante-dix-un"], 1, "71 = soixante et onze (60 + 11)."),
      mc("Wie spät ist es um **9:15**?", ["Il est neuf heures et demie.", "Il est neuf heures et quart.", "Il est neuf heures moins le quart.", "Il est dix heures et quart."], 1, "et quart = Viertel nach."),
      mc("Was bedeutet *le lundi*?", ["am kommenden Montag", "jeden Montag", "nie am Montag", "Montag, der 1."], 1, "Mit Artikel le = regelmäßig (montags)."),
      gap("Écris en lettres : 15 → ___", "quinze", "15 = quinze."),
      gap("Écris en lettres : 90 → quatre-vingt-___", "dix", "90 = quatre-vingt-dix."),
      gap("Il est midi et ___ . (12:30)", "demi", "Nach midi/minuit steht demi ohne e (männlich): midi et demi. Nach heures: et demie."),
      gap("Aujourd'hui, nous sommes le ___ janvier. (1.)", "premier", "Der erste Tag des Monats heißt le premier."),
      ord(["Il", "est", "huit", "heures", "et", "quart", "."], "Il est huit heures et quart .", "Satzmuster: Il est + Stunde + heures + et quart."),
      mat([["lundi", "Montag"], ["mercredi", "Mittwoch"], ["samedi", "Samstag"], ["janvier", "Januar"], ["août", "August"]])
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gn("Schreib die Zahl 70 in Buchstaben: soixante-___", "dix", "60 + 10."),
      gn("Schreib die Zahl 80 in Buchstaben (Plural-s!): quatre-___", "vingts", "4 × 20 = quatre-vingts."),
      mc("Wie liest man 06 12 34 56 78?", ["zéro six, douze, trente-quatre, cinquante-six, soixante-dix-huit", "zéro, six, un, deux …", "sechs zwölf …"], 0, "Zweiergruppen."),
      mc("Wie sagt man 8:30?", ["huit heures et demie", "huit heures et quart", "neuf heures"], 0, "et demie."),
      mc("Wie heißt 21?", ["vingt-un", "vingt et un", "vingt un"], 1, "vingt et un."),
      gn("Der 1. Dezember = le ___ décembre", "premier", "nur der erste Tag ist ordinal.")
    ])
  ]
});

D.add({ id: "a1-artikel", lv: "A1", t: ["Nomen, Artikel und Plural", "Noms, articles et pluriel"], s: ["le/la/les, un/une/des, Genus erkennen, Plural bilden.", "Genre, articles définis et indéfinis, pluriel."], k: "artikel nomen plural genus maennlich weiblich le la les un une des article nom pluriel genre elision",
  b: [
    D.story("Dans la boutique", [
      ["Oratio entre le premier. Il sent l'odeur du bois, du métal et du vieux papier. La lumière du jour passe par une petite fenêtre sale. Dans l'air, il y a de la poussière qui danse.", "Oratio tritt als Erster ein. Er riecht Holz, Metall und altes Papier. Das Tageslicht fällt durch ein kleines schmutziges Fenster. In der Luft tanzt Staub."],
      ["La boutique est sombre et pleine de poussière. Sur **le comptoir**, il y a **une** vieille radio, **des** lettres et **un** petit cahier. Au mur, **la** photo d'un homme avec des lunettes. Oratio ouvre la bouche, mais rien ne sort.", "Der Laden ist dunkel und voller Staub. Auf dem Tresen stehen ein altes Radio, Briefe und ein kleines Heft. An der Wand hängt das Foto eines Mannes mit Brille. Oratio öffnet den Mund, aber es kommt nichts heraus."],
      ["Au mur, il y a **des** étagères pleines de vieux boutons, de fils et de lampes. Dans **un** coin, il y a **une** chaise cassée et **un** grand fer à souder. « Il travaillait ici toute la journée », dit Odile.", "An der Wand hängen Regale voller alter Knöpfe, Kabel und Lampen. In einer Ecke stehen ein kaputter Stuhl und ein großer Lötkolben. „Er hat hier den ganzen Tag gearbeitet“, sagt Odile."],
      ["« C'est **mon mari**, Marcel, dit Odile doucement. Il réparait **les** postes de radio de tout le quartier. » Oratio touche **la** radio. Elle est froide. Mais **un** petit bouton brille encore, comme un œil.", "„Das ist mein Mann, Marcel“, sagt Odile leise. „Er hat die Radios des ganzen Viertels repariert.“ Oratio berührt das Radio. Es ist kalt. Aber ein kleiner Knopf glänzt noch, wie ein Auge."],
      ["Oratio ouvre le petit cahier. Les pages sont jaunes. Sur la première page, il y a un dessin : une radio, des flèches, des chiffres. En bas, une phrase : « Pour **la** personne qui comprendra. »", "Oratio schlägt das kleine Heft auf. Die Seiten sind gelb. Auf der ersten Seite ist eine Zeichnung: ein Radio, Pfeile, Zahlen. Unten steht ein Satz: „Für die Person, die verstehen wird.“"]
    ], "→ Dans le cahier de Marcel, il y a une phrase étrange…"),
    p("Jedes französische Nomen ist **männlich (masculin)** oder **weiblich (féminin)**. Ein „sächliches“ Geschlecht gibt es nicht. Der Artikel verrät das Geschlecht – deshalb lernt man Nomen immer **mit Artikel**."),
    h("Die Artikel"),
    tb(["", "männlich", "weiblich", "Plural"], [
      ["bestimmt (der, die, das)", "le garçon · l'homme", "la fille · l'école", "les garçons · les filles"],
      ["unbestimmt (ein, eine)", "un garçon", "une fille", "des garçons / filles"]
    ], "Vor Vokal und stummem h wird le/la zu l' (Élision): l'ami, l'école, l'hôtel."),
    ex([
      ["Le livre est sur la table.", "Das Buch liegt auf dem Tisch."],
      ["J'ai un frère et une sœur.", "Ich habe einen Bruder und eine Schwester."],
      ["Les enfants jouent dans le jardin.", "Die Kinder spielen im Garten."],
      ["Tu as des questions ?", "Hast du Fragen?", "Der Plural des unbestimmten Artikels heißt **des** (im Deutschen gibt es dafür keinen Artikel)."]
    ]),
    h("Männlich oder weiblich? Hinweise an der Endung"),
    p("Ein sicheres Gefühl wie im Deutschen gibt es nicht, aber viele Endungen verraten das Geschlecht:"),
    tb(["Meist männlich", "Meist weiblich"], [
      ["-ment: le gouvernement, le logement", "-tion / -sion: la nation, la télévision"],
      ["-age: le voyage, le garage (Ausnahme: la page, la plage)", "-té: la liberté, la beauté (Ausnahme: l'été)"],
      ["-eau: le bureau, le château (Ausnahme: l'eau)", "-ure: la voiture, la culture"],
      ["-isme: le tourisme", "-ette, -esse, -ance, -ence: la dette, la tendresse"],
      ["Tage, Monate, Sprachen, Jahreszeiten: le lundi, le français", "viele Wörter auf -e: la table, la porte, la maison"]
    ]),
    warn("Vorsicht, Wörter mit anderem Geschlecht als im Deutschen: *le soleil* (die Sonne), *la lune* (der Mond), *le lait* (die Milch), *la mer* (das Meer), *le sang* (das Blut), *la montagne*."),
    h("Der Plural"),
    ul(["Normalfall: **-s** anhängen – *la fille → les filles*. Das s ist stumm; man hört den Plural am **Artikel** (le/les, un/des).", "Endet das Wort schon auf **-s, -x, -z**: keine Änderung – *le fils → les fils*, *la voix → les voix*.", "Endung **-eau, -eu**: **-x** – *le bateau → les bateaux*, *le jeu → les jeux*.", "Endung **-al**: **-aux** – *le cheval → les chevaux*, *l'animal → les animaux* (Ausnahme: *le festival → les festivals*).", "Endung **-ail**: meist -s (*le détail*), selten -aux (*le travail → les travaux*).", "Ausnahmen (Auswendig lernen!): *l'œil → les yeux*, *le monsieur → les messieurs*, *madame → mesdames*."]),
    ex([
      ["un ami → des amis", "ein Freund → Freunde", "Bei der Liaison hörst du das z: [dèzami]."],
      ["un cheval → des chevaux", "ein Pferd → Pferde"],
      ["l'œil → les yeux", "das Auge → die Augen"]
    ]),
    voc("Wortschatz: im Klassenzimmer / zu Hause", [
      ["le livre", "das Buch"], ["le cahier", "das Heft"], ["le stylo", "der Kugelschreiber"], ["la table", "der Tisch"], ["la chaise", "der Stuhl"],
      ["la porte", "die Tür"], ["la fenêtre", "das Fenster"], ["le téléphone", "das Telefon"], ["l'ordinateur (m.)", "der Computer"], ["la clé", "der Schlüssel"]
    ]),
    D.krass([
      ["**le soleil, la lune** – im Französischen ist die Sonne männlich, der Mond weiblich. Genau umgekehrt wie im Deutschen!", "*le soleil*, *la lune* : à l'inverse de l'allemand."],
      ["Mit dem Artikel ändert sich manchmal die **Bedeutung**: *le livre* (das Buch) – *la livre* (das Pfund); *le tour* (die Runde) – *la tour* (der Turm); *le mode* (die Art) – *la mode* (die Mode).", "Le genre change le sens : *le livre* / *la livre*, *le tour* / *la tour*."],
      ["**des** gibt es im Deutschen nicht: *des amis* = Freunde (ohne Artikel!). Der Plural des unbestimmten Artikels ist ein eigenes Wort.", "*des* : pluriel de *un/une*, sans équivalent en allemand."]
    ]),
    D.tief(["Vertiefung: Artikel im Detail", "Approfondissement : les articles"], [
      ["**Teilungsartikel:** *du, de la, de l'* für Mengen, die man nicht zählt: *Je mange du pain.* (Brot) *Je bois de l'eau.* (Wasser) *Il y a de la musique.* Nach Verneinung: **de**: *Je ne mange pas de pain.*", "**Article partitif** : *du, de la, de l'* ; après négation : *de*."],
      ["**Kontraktion:** *à + le = au*, *à + les = aux*, *de + le = du*, *de + les = des*: *Je vais au marché. Il parle du film.* Aber: *à la, à l'*, *de la, de l'* bleiben.", "**Contractions** : *au, aux, du, des*."],
      ["**Geschlecht lernen:** Lerne jedes Nomen mit Artikel! Viele Endungen helfen: *-tion, -té, -ure* weiblich; *-ment, -age, -isme* männlich.", "Apprends chaque nom avec son article."],
      ["**Plural:** meist **-s**, aber *-al → -aux* (*cheval → chevaux*), *-eau → -eaux*, *-eu → -eux*. Unregelmäßig: *œil → yeux*, *monsieur → messieurs*.", "**Pluriel** : -s ; -al → -aux ; -eau → -eaux."]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Il y a une photo au mur.", true, "La photo d'un homme."),
      tf("Marcel est le frère d'Odile.", false, "C'est son mari."),
      tf("La radio est chaude.", false, "Elle est froide.")
    ]),
    xg("Übung 1 – Artikel und Plural", "Exercice 1 – Articles et pluriel", [
      mc("Welcher Artikel passt: ___ école?", ["le", "la", "l'", "les"], 2, "Vor einem Vokal steht l' (Élision): l'école."),
      mc("Der Plural von *le cheval* ist …", ["les chevals", "les chevaux", "les chevales", "les cheval"], 1, "-al → -aux."),
      mc("Welcher Artikel passt zu *voyage*?", ["la voyage", "le voyage", "une voyage", "les voyage"], 1, "Wörter auf -age sind meist männlich."),
      mc("Was ist der Plural von *un jeu*?", ["des jeus", "des jeux", "des jeu", "des jeuxs"], 1, "-eu bekommt im Plural -x: des jeux."),
      gap("Il y a ___ livre sur la table. (un/une)", "un", "livre ist männlich: un livre."),
      gap("J'aime ___ musique. (le/la)", "la", "musique ist weiblich."),
      gap("Les ___ sont gentils. (enfant → Plural)", "enfants", "enfants (s stumm)."),
      gap("___ hôtel est grand. (le/l')", "l'", "hôtel beginnt mit stummem h → l'hôtel."),
      ord(["Les", "enfants", "mangent", "des", "pommes", "."], "Les enfants mangent des pommes .", "Subjekt – Verb – Objekt."),
      mat([["le livre", "das Buch"], ["la fenêtre", "das Fenster"], ["l'ordinateur", "der Computer"], ["les clés", "die Schlüssel"], ["une porte", "eine Tür"]])
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gn("Je mange ___ pain. (Teilungsartikel männlich)", "du", "du pain."),
      gn("Je ne mange pas ___ pain. (nach Verneinung)", "de", "Nach Verneinung: de."),
      gn("Il parle ___ film. (de + le)", "du", "de + le = du."),
      mc("Der Plural von *un cheval* ist …", ["des chevals", "des chevaux", "des chevales"], 1, "-al → -aux."),
      mc("Welcher Artikel passt zu *la tour* (Turm)?", ["le", "la", "les"], 1, "la tour = der Turm; le tour = die Runde."),
      gn("Elle boit ___ eau. (Teilungsartikel vor Vokal)", "de l'|de l", "de l'eau.")
    ])
  ]
});

D.add({ id: "a1-praesens", lv: "A1", t: ["Verben im Präsens (présent)", "Les verbes au présent"], s: ["Regelmäßige Verben auf -er, -ir, -re und die wichtigsten unregelmäßigen: être, avoir, aller, faire.", "Verbes en -er, -ir, -re et verbes irréguliers essentiels."], k: "praesens présent verben konjugation etre avoir aller faire parler finir vendre regelmaessig unregelmaessig conjugaison",
  b: [
    D.story("Oratio cherche", [
      ["Dans la cuisine d'Odile, il y a une grande table en bois. Oratio met le cahier, une lampe et son carnet dessus. Il **prend** un stylo. Dehors, il fait déjà nuit.", "In Odiles Küche steht ein großer Holztisch. Oratio legt das Heft, eine Lampe und sein Notizbuch darauf. Er nimmt einen Stift. Draußen ist es schon dunkel."],
      ["Le soir, Oratio **ouvre** le cahier de Marcel. Il **lit** lentement. Les mots sont vieux et l'écriture est petite. Lena **regarde** par-dessus son épaule. « Alors ? Tu **trouves** quelque chose ? » – « Une phrase. »", "Am Abend schlägt Oratio Marcels Heft auf. Er liest langsam. Die Wörter sind alt und die Schrift ist klein. Lena schaut ihm über die Schulter. „Und? Findest du etwas?“ – „Einen Satz.“"],
      ["Lena **fait** du thé. Hugo **mange** un biscuit et **écoute**. Odile **tricote** dans son fauteuil, mais elle **regarde** souvent Oratio. « Alors, tu **comprends** l'écriture ? – Un peu. Marcel **écrit** très petit. »", "Lena macht Tee. Hugo isst einen Keks und hört zu. Odile strickt in ihrem Sessel, aber sie schaut oft zu Oratio. „Und, verstehst du die Schrift?“ – „Ein bisschen. Marcel schreibt sehr klein.“"],
      ["Il **lit** à voix haute : « Le soir du huit décembre, la radio **chante** pour Odile. » Hugo **arrive** avec du thé. « Une radio qui chante ? Elle ne **fonctionne** même pas ! » – « Nous **allons** la réparer », **dit** Oratio, très sûr de lui.", "Er liest laut: „Am Abend des achten Dezember singt das Radio für Odile.“ Hugo kommt mit Tee. „Ein Radio, das singt? Es funktioniert nicht einmal!“ – „Wir werden es reparieren“, sagt Oratio sehr sicher."],
      ["Oratio **regarde** le calendrier sur le mur. Le huit décembre, c'est dans trois semaines. Il **prend** la radio dans ses mains. « Elle **a** un cœur, murmure-t-il. Je **vais** le trouver. » Dehors, une cloche **sonne**.", "Oratio schaut auf den Kalender an der Wand. Der achte Dezember ist in drei Wochen. Er nimmt das Radio in die Hände. „Es hat ein Herz“, murmelt er. „Ich werde es finden.“ Draußen läutet eine Glocke."]
    ], "→ Pour réparer la radio, il faut d'abord comprendre le plan."),
    p("Das Präsens (**le présent**) drückt aus, was jetzt geschieht oder gewöhnlich ist. Im Französischen gibt es nur **eine** Präsensform – kein „ich bin am Arbeiten“ wie im Englischen: *je travaille* heißt „ich arbeite“ und „ich arbeite gerade“."),
    h("Die Personalpronomen"),
    tb(["Singular", "Plural"], [["je (j')", "nous"], ["tu", "vous"], ["il / elle / on", "ils / elles"]], "**on** ist „man“ und wird im Alltag auch für „wir“ benutzt: *On va au cinéma ?* = Gehen wir ins Kino? Es steht mit der **3. Person Singular**."),
    h("Die Verben auf -er (die größte Gruppe)"),
    p("Über 90 % aller Verben enden auf **-er** und werden gleich konjugiert. Stamm = Infinitiv ohne -er. In der Aussprache sind **je, tu, il, ils** gleich – nur nous und vous hört man."),
    tb(["", "parler (sprechen)", "habiter (wohnen)", "aimer (mögen)"], [
      ["je", "je parle", "j'habite", "j'aime"],
      ["tu", "tu parles", "tu habites", "tu aimes"],
      ["il / elle / on", "il parle", "il habite", "il aime"],
      ["nous", "nous parlons", "nous habitons", "nous aimons"],
      ["vous", "vous parlez", "vous habitez", "vous aimez"],
      ["ils / elles", "ils parlent", "ils habitent", "ils aiment"]
    ]),
    tip("Endungen der -er-Verben: **-e, -es, -e, -ons, -ez, -ent**. Wer die Endungen von parler kennt, kann hunderte Verben konjugieren: travailler, regarder, manger, jouer, chanter, chercher, écouter, donner …"),
    p("Kleine Besonderheiten bei -er-Verben: *manger → nous mangeons* (e bleibt, damit g weich bleibt), *commencer → nous commençons* (ç), *acheter → j'achète* (è), *appeler → j'appelle* (ll), *payer → je paie/je paye*."),
    h("Die Verben auf -ir und -re"),
    tb(["", "finir (beenden)", "choisir (wählen)", "vendre (verkaufen)", "attendre (warten)"], [
      ["je", "je finis", "je choisis", "je vends", "j'attends"],
      ["tu", "tu finis", "tu choisis", "tu vends", "tu attends"],
      ["il / elle", "il finit", "il choisit", "il vend", "il attend"],
      ["nous", "nous finissons", "nous choisissons", "nous vendons", "nous attendons"],
      ["vous", "vous finissez", "vous choisissez", "vous vendez", "vous attendez"],
      ["ils / elles", "ils finissent", "ils choisissent", "ils vendent", "ils attendent"]
    ]),
    h("Die vier wichtigsten Verben: être, avoir, aller, faire"),
    tb(["", "être (sein)", "avoir (haben)", "aller (gehen)", "faire (machen)"], [
      ["je", "je suis", "j'ai", "je vais", "je fais"],
      ["tu", "tu es", "tu as", "tu vas", "tu fais"],
      ["il / elle / on", "il est", "il a", "il va", "il fait"],
      ["nous", "nous sommes", "nous avons", "nous allons", "nous faisons"],
      ["vous", "vous êtes", "vous avez", "vous allez", "vous faites"],
      ["ils / elles", "ils sont", "ils ont", "ils vont", "ils font"]
    ], "Diese vier Verben auswendig lernen – sie werden in jedem zweiten Satz gebraucht und als Hilfsverben für fast alle weiteren Zeiten."),
    ex([
      ["Je travaille à Paris.", "Ich arbeite in Paris."],
      ["Nous avons deux enfants.", "Wir haben zwei Kinder."],
      ["Ils vont au travail en voiture.", "Sie fahren mit dem Auto zur Arbeit."],
      ["Vous faites du sport ?", "Treiben Sie Sport?"],
      ["Elle est médecin et il est professeur.", "Sie ist Ärztin und er ist Lehrer."]
    ]),
    h("Weitere häufige unregelmäßige Verben"),
    tb(["Infinitiv", "je", "nous", "ils"], [
      ["venir (kommen)", "je viens", "nous venons", "ils viennent"],
      ["prendre (nehmen)", "je prends", "nous prenons", "ils prennent"],
      ["voir (sehen)", "je vois", "nous voyons", "ils voient"],
      ["dire (sagen)", "je dis", "nous disons", "ils disent"],
      ["savoir (wissen)", "je sais", "nous savons", "ils savent"],
      ["pouvoir (können)", "je peux", "nous pouvons", "ils peuvent"],
      ["vouloir (wollen)", "je veux", "nous voulons", "ils veulent"]
    ]),
    D.krass([
      ["Die **-er-Verben** (parler, chanter, regarder) sind regelmäßig und machen 90 % aller französischen Verben aus. Wer eine Endung lernt, kann Hunderte Verben.", "Les verbes en **-er** (90 %) sont réguliers."],
      ["In **je parle, tu parles, il parle, ils parlent** klingt das Verb **gleich** – man hört vier Mal [parl]. Die Endungen -e, -es, -e, -ent sind **stumm**.", "*parle / parles / parle / parlent* : même son."],
      ["**aller** und **être** sind die unregelmäßigsten: *je vais, tu vas, il va, nous allons, vous allez, ils vont* – und aus *aller* wird auch die Zukunft: *je vais manger*.", "*aller* sert aussi à former le futur proche."]
    ]),
    D.tief(["Vertiefung: Das Präsens", "Approfondissement : le présent"], [
      ["**-er:** *je parle, tu parles, il parle, nous parlons, vous parlez, ils parlent*. **-ir:** *je finis, tu finis, il finit, nous finissons, vous finissez, ils finissent*. **-re:** *je vends, tu vends, il vend, nous vendons, vous vendez, ils vendent*.", "**-er, -ir, -re** : trois groupes."],
      ["**Wichtige unregelmäßige:** *avoir* (j'ai), *être* (je suis), *aller* (je vais), *faire* (je fais, vous faites), *dire* (vous dites), *prendre* (je prends, nous prenons), *venir* (je viens), *voir* (je vois).", "Verbes irréguliers essentiels."],
      ["**Elision:** *je + Vokal = j'*: *j'aime, j'habite, j'ouvre*. Bei *h muet*: *j'habite*; bei *h aspiré* nicht: *je hais*.", "**Élision** : *j'aime*, *j'habite*."],
      ["**Besonderheiten:** *manger → nous mangeons* (Aussprache!), *commencer → nous commençons*, *appeler → j'appelle*, *acheter → j'achète*.", "**Particularités** : *nous mangeons*, *nous commençons*."]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Oratio lit le cahier le matin.", false, "Le soir."),
      tf("Marcel écrit que la radio chante le huit décembre.", true, "Le soir du huit décembre…"),
      tf("Hugo pense que la radio fonctionne.", false, "Elle ne fonctionne même pas.")
    ]),
    xg("Übung 1 – Konjugieren", "Exercice 1 – Conjuguer", [
      gap("Je ___ à Berlin. (habiter)", "habite", "j'habite – vor Vokal wird je zu j'."),
      gap("Nous ___ le français. (aimer)", "aimons", "nous aimons."),
      gap("Ils ___ très gentils. (être)", "sont", "ils sont."),
      gap("Tu ___ faim ? (avoir)", "as", "tu as faim = Hast du Hunger?"),
      gap("Vous ___ au cinéma ? (aller)", "allez", "vous allez."),
      gap("Elle ___ ses devoirs. (faire)", "fait", "elle fait."),
      gap("Nous ___ du pain. (vendre)", "vendons", "nous vendons."),
      mc("Welche Form ist **richtig**: nous ___ (manger)", ["mangons", "mangeons", "manges", "mangez"], 1, "Bei -ger bleibt vor -ons das e erhalten, damit das g weich bleibt."),
      mc("Welche Endung hat *ils parl…* ?", ["-es", "-e", "-ent", "-ons"], 2, "ils parlent – die Endung -ent wird nicht gesprochen."),
      mat([["je suis", "ich bin"], ["tu as", "du hast"], ["il va", "er geht"], ["nous faisons", "wir machen"], ["ils ont", "sie haben"]])
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gn("parler → Nous ___ français. (nous)", "parlons", "nous parlons."),
      gn("finir → Tu ___ le travail. (tu)", "finis", "tu finis."),
      gn("prendre → Nous ___ le train. (nous)", "prenons", "nous prenons."),
      gn("manger → Nous ___ à midi. (nous)", "mangeons", "mangeons mit e."),
      gn("faire → Vous ___ du café. (vous)", "faites", "vous faites."),
      mc("Welche Form ist richtig?", ["je habite", "j'habite", "jhabite"], 1, "Élision: j'habite.")
    ])
  ]
});

D.add({ id: "a1-satz", lv: "A1", t: ["Der Satz: Fragen und Verneinung", "La phrase : questions et négation"], s: ["Wortstellung, drei Arten zu fragen, Fragewörter, ne … pas, ne … jamais, il y a.", "Ordre des mots, trois façons de poser une question, négation."], k: "satz wortstellung fragen verneinung ne pas est-ce que inversion fragewoerter qui que ou quand comment pourquoi combien jamais plus rien question negation il y a",
  b: [
    D.story("Où est la clé ?", [
      ["Le matin, Odile est de mauvaise humeur. Elle **cherche** ses lunettes, son sac, son téléphone. « Où est mon sac ? Où sont mes lunettes ? – Sur ta tête, mamie ! » dit Hugo.", "Am Morgen ist Odile schlecht gelaunt. Sie sucht ihre Brille, ihre Tasche, ihr Handy. „Wo ist meine Tasche? Wo ist meine Brille?“ – „Auf deinem Kopf, Oma!“, sagt Hugo."],
      ["« **Où est** la clé ? » demande Oratio. Odile cherche dans son sac. « **Qu'est-ce que** tu cherches ? – La clé de la cave. – **Pourquoi** ? – Parce que Marcel a laissé quelque chose en bas. » Hugo ne comprend pas : « Il n'**y a pas** de cave ici ! »", "„Wo ist der Schlüssel?“, fragt Oratio. Odile sucht in ihrer Tasche. „Was suchst du?“ – „Den Schlüssel zum Keller.“ – „Warum?“ – „Weil Marcel unten etwas hinterlassen hat.“ Hugo versteht nicht: „Hier gibt es keinen Keller!“"],
      ["« Et la clé de la cave, où est-elle ? demande Oratio. – **Je ne sais pas.** Marcel la cachait **toujours**. – Où ? – **Nulle part** et partout ! » Odile rit, mais ses yeux sont tristes.", "„Und der Kellerschlüssel, wo ist er?“, fragt Oratio. – „Ich weiß es nicht. Marcel hat ihn immer versteckt.“ – „Wo?“ – „Nirgends und überall!“ Odile lacht, aber ihre Augen sind traurig."],
      ["Lena rit : « Si, **il y a** une porte derrière l'armoire. » Ils poussent l'armoire. La porte est petite et verte. **Personne** ne l'a ouverte depuis trente ans. Oratio ne dit **rien**. Il **n'**ose **plus** respirer.", "Lena lacht: „Doch, hinter dem Schrank ist eine Tür.“ Sie schieben den Schrank weg. Die Tür ist klein und grün. Niemand hat sie seit dreißig Jahren geöffnet. Oratio sagt nichts. Er wagt kaum noch zu atmen."],
      ["Derrière la petite porte verte, il y a un escalier sombre. Oratio allume sa lampe de poche. Tout en bas, il voit une deuxième porte, petite et noire. « Qu'est-ce que tu vois ? demande Lena. – **Une** serrure. Et dans ma poche, **la** clé. »", "Hinter der kleinen grünen Tür liegt eine dunkle Treppe. Oratio schaltet seine Taschenlampe an. Ganz unten sieht er eine zweite Tür, klein und schwarz. „Was siehst du?“, fragt Lena. – „Ein Schloss. Und in meiner Tasche den Schlüssel.“"]
    ], "→ La clé tourne. En bas, il y a une odeur de vieux papier."),
    p("Der französische Aussagesatz folgt meist der Reihenfolge **Subjekt – Verb – Objekt**. Wie im Deutschen gibt es Fragen und Verneinung – aber die Bildung ist anders."),
    h("Aussagesatz"),
    ex([["Marie mange une pomme.", "Marie isst einen Apfel."], ["Je regarde la télévision le soir.", "Ich schaue abends fern.", "Zeitangaben stehen meist am Ende oder am Anfang des Satzes."]]),
    h("Fragen stellen – drei Möglichkeiten"),
    tb(["Art", "Beispiel", "Wann?"], [
      ["1. Satzmelodie (Aussage + steigende Betonung)", "Tu parles français ?", "Alltag, mündlich"],
      ["2. **est-ce que** vor dem Aussagesatz", "Est-ce que tu parles français ?", "neutral, sehr häufig"],
      ["3. Inversion (Verb vor Subjekt, mit Bindestrich)", "Parles-tu français ? / Parlez-vous français ?", "formell, schriftlich"]
    ]),
    p("Bei Inversion mit **il/elle/on** nach Vokal kommt ein **-t-**: *Parle-t-il ? A-t-elle un frère ?* – damit Vokale nicht zusammenstoßen."),
    h("Die Fragewörter"),
    tb(["Wort", "Bedeutung", "Beispiel"], [
      ["qui", "wer / wen", "Qui est-ce ? – Wer ist das?"],
      ["que / qu'est-ce que", "was", "Qu'est-ce que tu fais ?"],
      ["où", "wo / wohin", "Où habitez-vous ?"],
      ["quand", "wann", "Quand est-ce que tu viens ?"],
      ["comment", "wie", "Comment ça va ?"],
      ["pourquoi", "warum", "Pourquoi tu pleures ?"],
      ["combien (de)", "wie viel / wie viele", "Combien d'enfants avez-vous ?"],
      ["quel / quelle", "welcher / welche", "Quelle heure est-il ?"]
    ]),
    ex([
      ["Où est-ce que tu habites ? – Tu habites où ?", "Wo wohnst du?", "Im Alltag steht das Fragewort oft ganz hinten."],
      ["Pourquoi est-ce que vous apprenez le français ?", "Warum lernen Sie Französisch?"],
      ["Combien ça coûte ?", "Wie viel kostet das?"]
    ]),
    h("Verneinung: ne … pas"),
    p("Die Verneinung besteht aus **zwei Teilen**, die das konjugierte Verb umschließen: **ne** davor, **pas** dahinter. Vor Vokal wird ne zu **n'**."),
    ex([
      ["Je ne parle pas allemand.", "Ich spreche kein Deutsch.", "Im gesprochenen Französisch fällt das ne oft weg: Je parle pas allemand."],
      ["Elle n'habite pas à Paris.", "Sie wohnt nicht in Paris."],
      ["Nous ne sommes pas fatigués.", "Wir sind nicht müde."],
      ["Je n'ai pas de voiture.", "Ich habe kein Auto.", "Nach der Verneinung steht **de** statt un/une/des: pas **de** voiture."]
    ]),
    tb(["Verneinung", "Bedeutung", "Beispiel"], [
      ["ne … pas", "nicht / kein", "Je ne mange pas."],
      ["ne … jamais", "nie", "Il ne boit jamais de café."],
      ["ne … plus", "nicht mehr", "Elle ne travaille plus ici."],
      ["ne … rien", "nichts", "Je ne vois rien."],
      ["ne … personne", "niemand", "Il n'y a personne."],
      ["ne … que", "nur", "Il n'a que deux euros."]
    ]),
    h("Antwort „doch“: si"),
    p("Auf eine **verneinte Frage** antwortet man mit **si**, wenn man widersprechen will: *Tu n'aimes pas le fromage ? – Si, j'adore le fromage !* (Doch!)"),
    h("il y a – es gibt"),
    ex([["Il y a un problème.", "Es gibt ein Problem."], ["Il y a deux chambres dans l'appartement.", "In der Wohnung gibt es zwei Zimmer."], ["Il n'y a pas de pain.", "Es gibt kein Brot."], ["Qu'est-ce qu'il y a ?", "Was ist los?"]]),
    D.krass([
      ["**Ja/Nein-Fragen** brauchen keine Umstellung: *Tu viens ?* – Die Stimme geht einfach nach oben. Wer *Est-ce que* davorsetzt, klingt etwas formeller.", "*Tu viens ?* = *Est-ce que tu viens ?*"],
      ["**Doppelte Verneinung gibt es nicht:** *Personne ne vient* heißt „niemand kommt“, nicht „nicht niemand“. Ebenso *Je ne vois rien* – und im Gespräch: *Je vois rien.*", "*personne, rien, jamais* : un seul négatif."],
      ["**„Es gibt“ = il y a** (wörtlich „es dort hat“). Verneint: *Il n'y a pas de cave.* – Nach der Verneinung steht **de** statt *un/une/des*.", "*il y a un/une/des* → *il n'y a pas de*."]
    ]),
    D.tief(["Vertiefung: Fragen und Verneinung", "Approfondissement : questions et négation"], [
      ["**Fragewörter:** *où* (wo), *quand* (wann), *pourquoi* (warum), *comment* (wie), *combien* (wie viel), *qui* (wer), *que/quoi* (was). *Où habites-tu ? / Tu habites où ? / Où est-ce que tu habites ?*", "**Mots interrogatifs**"],
      ["**Verneinungsformen:** *ne … pas, ne … plus* (nicht mehr), *ne … jamais* (nie), *ne … rien* (nichts), *ne … personne* (niemand). Das *ne* umschließt das konjugierte Verb.", "*ne … plus / jamais / rien / personne*"],
      ["**Antwort:** *Tu as faim ?* – *Oui* / *Non* – aber wenn der andere verneint fragt: *Tu n'as pas faim ?* – **Si !** (doch) statt *oui*.", "*Si* = oui après une question négative."],
      ["**Pas de + Nomen:** *Je n'ai pas de frère.* (nicht *un*). Aber nach *être* bleibt der Artikel: *Ce n'est pas un frère.*", "*pas de* sauf après *être*."]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("La porte de la cave est derrière l'armoire.", true, "Derrière l'armoire."),
      tf("Personne n'a ouvert la porte depuis trente ans.", true, "Personne."),
      tf("Hugo connaît la cave.", false, "Il ne comprend pas.")
    ]),
    xg("Übung 1 – Fragen und Verneinung", "Exercice 1 – Questions et négation", [
      mc("Wie fragt man formell „Sprechen Sie Französisch?“", ["Tu parles français ?", "Parlez-vous français ?", "Est-ce que vous parlez français ?", "Vous parlez français ?"], 1, "Alle vier sind möglich; die Inversion Parlez-vous … ist die formellste. Gesucht war die Inversion."),
      mc("Welches Fragewort passt? ___ habitez-vous ? – À Lyon.", ["Quand", "Où", "Pourquoi", "Comment"], 1, "Où = wo."),
      mc("Wie lautet die Verneinung von *Il a un chien*?", ["Il n'a pas un chien.", "Il n'a pas de chien.", "Il ne pas a de chien.", "Il a pas un chien."], 1, "Nach ne … pas steht de (statt un/une/des)."),
      mc("Welche Antwort passt? – Tu n'aimes pas le thé ? –", ["Oui, je n'aime pas.", "Si, j'aime le thé.", "Non, j'aime.", "Si, je n'aime pas."], 1, "Si widerspricht einer verneinten Frage."),
      gap("Je ___ parle pas anglais. (Verneinung, Teil 1)", "ne", "ne … pas."),
      gap("Il ___ y a pas de lait. (n')", "n'", "il n'y a pas."),
      gap("Je ne travaille ___ . (nicht mehr)", "plus", "ne … plus."),
      gap("___ -ce que tu viens ? (Fragewort für eine Entscheidungsfrage)", "est", "Est-ce que + Aussagesatz."),
      ord(["Où", "est-ce", "que", "tu", "habites", "?"], "Où est-ce que tu habites ?", "Fragewort + est-ce que + Aussagesatz."),
      ord(["Nous", "ne", "mangeons", "pas", "de", "viande", "."], "Nous ne mangeons pas de viande .", "ne + Verb + pas + de + Nomen.")
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gn("Je ne vois ___. (niemand)", "personne", "personne."),
      gc("Il n'y a pas ___ cave. (de/une)", "de", "pas de."),
      gn("Tu n'as pas faim ? – ___ ! (doch)", "Si", "Si = doch."),
      gn("Je n'ai ___ voulu. (nie)", "jamais", "jamais."),
      mc("Welcher Satz ist richtig?", ["Il y a pas de clé.", "Il n'y a pas de clé.", "Il n'y a pas une clé."], 1, "ne … pas de."),
      ord(["Où", "est", "la", "clé", "?"], "Où est la clé ?")
    ])
  ]
});

D.add({ id: "a1-possessiv", lv: "A1", t: ["Familie und Possessivbegleiter", "La famille et les possessifs"], s: ["mon, ma, mes, ton, son, notre … – Familienwörter, Besitz mit de.", "Adjectifs possessifs, vocabulaire de la famille."], k: "familie possessiv mein dein sein mon ma mes ton ta son sa notre votre leur famille possessifs",
  b: [
    D.story("Son grand-père, Marcel", [
      ["Le dimanche, toute la famille vient déjeuner chez Odile. Il y a le fils d'Odile, sa fille et **leurs** enfants. La table est trop petite. Hugo mange debout.", "Am Sonntag kommt die ganze Familie zum Mittagessen zu Odile. Da sind Odiles Sohn, ihre Tochter und deren Kinder. Der Tisch ist zu klein. Hugo isst im Stehen."],
      ["Le lendemain, Odile montre **sa** vieille photo de famille à Oratio. « Ici, c'est **mon** mari Marcel. Là, ce sont **nos** enfants. Et **leur** chien, Pipo ! » Lena rit : « **Ma** mère dit toujours que **son** père était un génie. »", "Am nächsten Tag zeigt Odile Oratio ihr altes Familienfoto. „Hier ist mein Mann Marcel. Dort sind unsere Kinder. Und ihr Hund Pipo!“ Lena lacht: „Meine Mutter sagt immer, ihr Vater war ein Genie.“"],
      ["« C'est **ton** ami allemand ? demande l'oncle de Lena. – Oui, c'est **notre** invité, dit Odile. Il répare **ma** radio. » Oratio rougit : « Je **ne** suis **pas** encore sûr. » Tout le monde rit gentiment.", "„Ist das dein deutscher Freund?“, fragt Lenas Onkel. – „Ja, das ist unser Gast“, sagt Odile. „Er repariert mein Radio.“ Oratio wird rot: „Ich bin noch nicht sicher.“ Alle lachen freundlich."],
      ["Hugo montre **son** téléphone : « Regarde, **ton** radio a un numéro de série. » – « **Notre** radio, corrige Odile. Elle est à toute la famille. » Oratio sourit. Il se sent déjà un peu **de la famille**.", "Hugo zeigt sein Handy: „Schau, dein Radio hat eine Seriennummer.“ – „Unser Radio“, verbessert Odile. „Es gehört der ganzen Familie.“ Oratio lächelt. Er fühlt sich schon ein bisschen als Teil der Familie."],
      ["Après le repas, Oratio regarde encore la photo. À côté de Marcel, il y a un autre homme, avec un grand chapeau et un sourire. « Qui est-ce ? » Odile hausse les épaules : « **Je ne sais pas.** Marcel **ne** parlait **jamais** de lui. »", "Nach dem Essen sieht sich Oratio das Foto noch einmal an. Neben Marcel steht ein anderer Mann mit einem großen Hut und einem Lächeln. „Wer ist das?“ Odile zuckt mit den Schultern: „Ich weiß es nicht. Marcel hat nie von ihm gesprochen.“"]
    ], "→ Une lettre tombe du cahier. Elle n'a pas de nom."),
    p("Mit Possessivbegleitern sagt man, wem etwas gehört: „mein“, „dein“, „sein“ … Im Französischen richten sie sich nach dem **Besitztum** (männlich/weiblich/Plural), nicht nach dem Besitzer!"),
    tb(["", "m. Sg.", "w. Sg.", "Plural", "Deutsch"], [
      ["ich", "mon", "ma", "mes", "mein"],
      ["du", "ton", "ta", "tes", "dein"],
      ["er / sie / es", "son", "sa", "ses", "sein / ihr"],
      ["wir", "notre", "notre", "nos", "unser"],
      ["ihr / Sie", "votre", "votre", "vos", "euer / Ihr"],
      ["sie (Plural)", "leur", "leur", "leurs", "ihr"]
    ], "Vor weiblichen Nomen, die mit Vokal beginnen, steht **mon/ton/son** statt ma/ta/sa: *mon amie, mon école*."),
    warn("*son père* kann „sein Vater“ oder „ihr Vater“ heißen – es richtet sich nach **père** (männlich). Aus dem Zusammenhang wird klar, wer gemeint ist."),
    ex([
      ["Voici mon frère et ma sœur.", "Das sind mein Bruder und meine Schwester."],
      ["Ton père travaille où ?", "Wo arbeitet dein Vater?"],
      ["Elle aime son métier.", "Sie mag ihren Beruf."],
      ["Nous habitons avec nos parents.", "Wir wohnen bei unseren Eltern."],
      ["Leur maison est grande.", "Ihr Haus ist groß."]
    ]),
    voc("Die Familie (la famille)", [
      ["le père / la mère", "Vater / Mutter"], ["les parents (m.)", "Eltern"], ["le frère / la sœur", "Bruder / Schwester"], ["le fils / la fille", "Sohn / Tochter"],
      ["le grand-père / la grand-mère", "Großvater / Großmutter"], ["l'oncle / la tante", "Onkel / Tante"], ["le cousin / la cousine", "Cousin / Cousine"],
      ["le mari / la femme", "Ehemann / Ehefrau"], ["l'enfant (m./f.)", "Kind"], ["le petit-fils / la petite-fille", "Enkel / Enkelin"]
    ]),
    h("Besitz mit „de“"),
    p("Für „Marias Buch“ gibt es kein ’s. Man sagt **le livre de Marie** – „das Buch von Marie“. Vor Vokal: *la voiture d'Éric*."),
    ex([["C'est la voiture de mon père.", "Das ist das Auto meines Vaters."], ["C'est le chien de Paul.", "Das ist Pauls Hund."]]),
    dlg("Ma famille", [
      ["A", "Tu as des frères et sœurs ?", "Hast du Geschwister?"],
      ["B", "Oui, j'ai un frère et deux sœurs. Mon frère s'appelle Max.", "Ja, ich habe einen Bruder und zwei Schwestern. Mein Bruder heißt Max."],
      ["A", "Et tes parents, ils habitent où ?", "Und deine Eltern, wo wohnen sie?"],
      ["B", "Ils habitent à Hambourg. Leur maison est près du port.", "Sie wohnen in Hamburg. Ihr Haus ist in der Nähe des Hafens."]
    ]),
    D.krass([
      ["**son/sa/ses** heißt „sein“ **und** „ihr“. *Son père* = sein Vater **oder** ihr Vater. Das Geschlecht richtet sich nach dem **Besitz**, nicht nach dem Besitzer!", "*son père* = sein **oder** ihr Vater : le genre suit l'objet possédé."],
      ["Vor weiblichen Wörtern mit **Vokal** benutzt man *mon/ton/son*: *mon amie, ton école, son idée* – nicht *ma amie*. Klingt besser.", "Devant voyelle on dit *mon amie*."],
      ["Es gibt keinen Genitiv-s wie in *Lenas Bruder*. Man sagt: *le frère **de** Lena*. **de** + Name – so einfach!", "Pas de génitif : *le frère de Lena*."]
    ]),
    D.tief(["Vertiefung: Possessive und Verwandtschaft", "Approfondissement : possessifs et famille"], [
      ["**Besitz-Tabelle:** mein *mon/ma/mes* – dein *ton/ta/tes* – sein/ihr *son/sa/ses* – unser *notre/nos* – euer *votre/vos* – ihr (Plural) *leur/leurs*.", "*mon, ma, mes… leur, leurs*."],
      ["**Verwandte:** *le père, la mère, les parents, le frère, la sœur, le grand-père, la grand-mère, l'oncle, la tante, le cousin, la cousine, le mari, la femme*.", "**Famille** : père, mère, frère, sœur…"],
      ["**Hervorhebung:** *C'est à moi* (es gehört mir), *un ami à moi* (ein Freund von mir), *le mien, la tienne, les siens*: *Ma radio est cassée, la tienne marche.*", "**Pronoms possessifs** : *le mien, la tienne…*"],
      ["**Körperteile:** Französisch benutzt hier oft den Artikel statt *mon*: *J'ai mal à la tête.* *Il ouvre les yeux.* Der Besitzer ist klar.", "Parties du corps : article, pas possessif : *J'ai mal à la tête*."]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Marcel est le mari d'Odile.", true, "Mon mari Marcel."),
      tf("Pipo est le chat de la famille.", false, "C'est un chien."),
      tf("Odile dit « notre radio ».", true, "Elle est à toute la famille.")
    ]),
    xg("Übung 1 – Possessiv", "Exercice 1 – Possessifs", [
      mc("___ mère est médecin. (meine)", ["Mon", "Ma", "Mes", "Mère"], 1, "mère ist weiblich: ma mère."),
      mc("___ amie s'appelle Léa. (meine Freundin)", ["Ma", "Mon", "Mes", "Moi"], 1, "Vor Vokal steht mon: mon amie."),
      mc("Wie sagt man „Unsere Kinder“?", ["notre enfants", "nos enfants", "nous enfants", "nos enfant"], 1, "Plural: nos enfants."),
      mc("Was bedeutet *C'est le livre de Marie.*", ["Das ist Maries Buch.", "Das ist mein Buch.", "Marie liest das Buch.", "Das Buch ist von mir."], 0, "de + Name = Besitz."),
      gap("Tu as ___ clés ? (deine)", "tes", "Plural: tes clés."),
      gap("Il parle de ___ père. (sein)", "son", "père = männlich → son."),
      gap("Vous avez ___ passeport ? (Ihren)", "votre", "votre passeport."),
      gap("Ils aiment ___ voiture. (ihr, Plural-Besitzer)", "leur", "leur voiture."),
      ord(["Mon", "frère", "habite", "à", "Berlin", "."], "Mon frère habite à Berlin .", "Possessiv + Nomen + Verb + Ort."),
      mat([["le frère", "Bruder"], ["la tante", "Tante"], ["les parents", "Eltern"], ["le grand-père", "Großvater"], ["la fille", "Tochter"]])
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gn("Lena parle de ___ grand-mère. (ihre, weiblich Sg.)", "sa", "grand-mère ist weiblich: sa."),
      gn("C'est ___ amie. (meine, Freundin mit Vokal)", "mon", "vor Vokal: mon amie."),
      gn("Voici Odile et Marcel avec ___ enfants. (ihre, Plural)", "leurs", "leurs enfants."),
      gn("Le frère ___ Lena s'appelle Hugo. (von)", "de", "le frère de Lena."),
      mc("Welche Form passt: ___ parents sont ici. (unsere)", ["notre", "nos", "nous"], 1, "parents = Plural: nos."),
      mc("Wie sagt man „ihr Vater“ (Lenas Vater)?", ["sa père", "son père", "ses père"], 1, "père ist männlich: son père.")
    ])
  ]
});
})();
