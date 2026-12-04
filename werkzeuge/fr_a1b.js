// Französischkurs A1 – Teil 2 (Lektionen 8–15).
(function(){
var D = FZ, p = D.p, h = D.h, tip = D.tip, warn = D.warn, ul = D.ul, tb = D.tb, ex = D.ex, voc = D.voc, dlg = D.dlg, mc = D.mc, gap = D.gap, ord = D.ord, mat = D.mat, xg = D.xg, tf = D.tf, gn = D.gn, gc = D.gc;

D.add({ id: "a1-adjektive", lv: "A1", t: ["Adjektive: Stellung und Angleichung", "Les adjectifs"], s: ["Feminin und Plural, Stellung vor/nach dem Nomen, Farben, Steigerung.", "Accord, place, couleurs, comparatif."], k: "adjektive adjectif farben couleurs feminin plural stellung beau nouveau vieux comparatif plus que",
  b: [
    D.story("La vieille radio", [
      ["Oratio pose la radio sur la table de la cuisine. Il met des gants, il allume une grande lampe. Hugo regarde, les yeux grands ouverts. « Tu **vas** l'ouvrir ? – Oui, mais **doucement**. »", "Oratio stellt das Radio auf den Küchentisch. Er zieht Handschuhe an und schaltet eine große Lampe ein. Hugo schaut mit großen Augen zu. „Machst du es auf?“ – „Ja, aber vorsichtig.“"],
      ["Le poste de Marcel est **grand**, **lourd** et **beau**. Le bois est brun, les boutons sont **dorés** et le haut-parleur est **rond**. Dans la poussière, il y a une **petite** étiquette : « La Lumière, modèle 1 ».", "Marcels Gerät ist groß, schwer und schön. Das Holz ist braun, die Knöpfe sind golden und der Lautsprecher ist rund. Im Staub klebt ein kleines Schild: „La Lumière, Modell 1“."],
      ["Sous le bois, il y a des fils **rouges**, **verts** et **jaunes**. Tout est **propre** et **bien rangé**. « Marcel était un homme **soigneux**, dit Odile. Et très **patient**. » Oratio hoche la tête : « C'est un travail **magnifique**. »", "Unter dem Holz liegen rote, grüne und gelbe Kabel. Alles ist sauber und gut geordnet. „Marcel war ein sorgfältiger Mann“, sagt Odile. „Und sehr geduldig.“ Oratio nickt: „Das ist eine wunderbare Arbeit.“"],
      ["Lena est **impressionnée**. « C'est une **vieille** radio, mais elle est **magnifique** ! » – « Elle est aussi **muette**, dit Hugo. Il y a un trou **vide** derrière. Il manque une pièce **importante**. » Oratio regarde le trou. Une pièce **rare**, certainement.", "Lena ist beeindruckt. „Das ist ein altes Radio, aber es ist wunderschön!“ – „Es ist auch stumm“, sagt Hugo. „Hinten ist ein leeres Loch. Es fehlt ein wichtiges Teil.“ Oratio schaut das Loch an. Ein seltenes Teil, bestimmt."],
      ["Oratio dessine le trou sur une feuille. Il écrit des mesures : cinq centimètres, trois centimètres. « Ce n'est pas une pièce **ordinaire**, dit-il. Elle est **petite** mais **spéciale**. » Hugo demande : « Où est-ce qu'on en trouve ? »", "Oratio zeichnet das Loch auf ein Blatt. Er schreibt Maße auf: fünf Zentimeter, drei Zentimeter. „Das ist kein gewöhnliches Teil“, sagt er. „Es ist klein, aber besonders.“ Hugo fragt: „Wo findet man so etwas?“"]
    ], "→ Quelle est cette pièce ? Et où est-elle cachée ?"),
    p("Französische Adjektive **richten sich nach dem Nomen**: Sie haben eine männliche und eine weibliche Form, und beide gibt es im Singular und Plural. Die meisten stehen **hinter** dem Nomen."),
    h("Die weibliche Form"),
    tb(["Regel", "männlich → weiblich", "Beispiel"], [
      ["meist: + -e", "grand → grande", "un grand garçon → une grande fille"],
      ["schon auf -e: gleich", "rouge → rouge", "un sac rouge → une robe rouge"],
      ["-er → -ère", "cher → chère", "un ami cher → une amie chère"],
      ["-eux → -euse", "heureux → heureuse", "un homme heureux → une femme heureuse"],
      ["-if → -ive", "actif → active", "un enfant actif → une fille active"],
      ["-on / -en / -el → Doppelkonsonant + e", "bon → bonne · italien → italienne · naturel → naturelle", "une bonne idée"],
      ["unregelmäßig", "blanc → blanche · long → longue · frais → fraîche", "une robe blanche"]
    ]),
    h("Der Plural"),
    p("Wie bei Nomen: **-s** (*petit → petits*). Endet das Adjektiv auf -s oder -x, ändert sich nichts (*gris, heureux*). Endung -al wird zu **-aux** (*national → nationaux*). Auch *beau → beaux* und *nouveau → nouveaux* bekommen ein -x."),
    ex([
      ["Les petites filles sont contentes.", "Die kleinen Mädchen sind zufrieden."],
      ["J'ai deux amis italiens.", "Ich habe zwei italienische Freunde."],
      ["C'est une voiture rapide.", "Das ist ein schnelles Auto."]
    ]),
    h("Die Stellung: meistens hinter dem Nomen"),
    p("Farben, Nationalitäten, Formen und die meisten langen Adjektive stehen **hinter** dem Nomen: *une voiture rouge*, *un ami allemand*. Eine kleine Gruppe kurzer, sehr häufiger Adjektive steht **vor** dem Nomen. Merkhilfe **BAGS** (Beauty, Age, Goodness, Size):"),
    tb(["Gruppe", "Adjektive"], [
      ["Beauty (Schönheit)", "beau, joli"],
      ["Age (Alter)", "jeune, vieux, nouveau, ancien (im Sinn von „ehemalig“)"],
      ["Goodness (Güte)", "bon, mauvais, gentil, meilleur"],
      ["Size (Größe)", "grand, petit, gros, long, court, haut"]
    ]),
    p("Dazu zählen auch *premier, deuxième …, dernier, autre, même*."),
    h("Besondere Formen: beau, nouveau, vieux"),
    tb(["", "m. Sg.", "m. Sg. vor Vokal", "w. Sg.", "m. Pl.", "w. Pl."], [
      ["schön", "beau", "bel", "belle", "beaux", "belles"],
      ["neu", "nouveau", "nouvel", "nouvelle", "nouveaux", "nouvelles"],
      ["alt", "vieux", "vieil", "vieille", "vieux", "vieilles"]
    ], "Beispiele: un bel homme, un nouvel ami, un vieil arbre."),
    h("Die Farben"),
    voc("Les couleurs", [
      ["rouge", "rot"], ["bleu(e)", "blau"], ["vert(e)", "grün"], ["jaune", "gelb"], ["noir(e)", "schwarz"], ["blanc / blanche", "weiß"],
      ["gris(e)", "grau"], ["orange", "orange (unveränderlich)"], ["rose", "rosa"], ["marron", "braun (unveränderlich)"], ["violet(te)", "lila"]
    ]),
    h("Vergleichen"),
    tb(["Vergleich", "Muster", "Beispiel"], [
      ["mehr", "plus + Adjektiv + que", "Paul est plus grand que Marc."],
      ["weniger", "moins + Adjektiv + que", "Elle est moins timide que lui."],
      ["gleich", "aussi + Adjektiv + que", "Ce film est aussi long que l'autre."],
      ["der/die/das Beste", "le/la/les plus/moins + Adj.", "C'est le plus grand musée de la ville."]
    ], "Besonderheit: *bon → meilleur* (nicht plus bon): Ce vin est meilleur. Aber *bien → mieux* (Adverb): Il chante mieux."),
    dlg("Au magasin de vêtements", [
      ["A", "Bonjour, je cherche une robe rouge.", "Guten Tag, ich suche ein rotes Kleid."],
      ["B", "Voici une belle robe rouge. Elle est très jolie.", "Hier ist ein schönes rotes Kleid. Es ist sehr hübsch."],
      ["A", "Elle est trop grande. Avez-vous une taille plus petite ?", "Es ist zu groß. Haben Sie eine kleinere Größe?"],
      ["B", "Oui, voilà. Elle est moins chère aussi.", "Ja, bitte. Es ist auch günstiger."]
    ]),
    D.krass([
      ["Im Französischen steht das Adjektiv **meistens hinter dem Nomen**: *une radio ancienne*, *un livre intéressant*. Nur wenige kurze Adjektive stehen davor – **BAGS**: **B**eauté, **A**ge, **G**randeur, **S**ituation (*beau, vieux, grand, petit, bon, mauvais, jeune, nouveau*).", "Le plus souvent après le nom ; avant : **BAGS**."],
      ["**Bedeutung ändert sich** je nach Stellung: *un grand homme* (ein großer, bedeutender Mann) – *un homme grand* (ein großer Mann, körperlich); *mon ancien professeur* (früher) – *un livre ancien* (alt).", "La place change le sens : *un grand homme* / *un homme grand*."],
      ["**beau, nouveau, vieux** haben eine Sonderform vor Vokal: *un bel homme, un nouvel ami, un vieil arbre*. Man hört sie, weil sie wie die weibliche Form klingen.", "*bel, nouvel, vieil* devant voyelle."]
    ]),
    D.tief(["Vertiefung: Angleichung der Adjektive", "Approfondissement : l'accord des adjectifs"], [
      ["**Weiblich:** meist **+ e**: *petit → petite, grand → grande*. Endet es schon auf -e, bleibt es: *rouge*. Aussprache-Gewinn: *petit [peti] – petite [petit]* – das t wird hörbar!", "Féminin : **+ e**."],
      ["**Besondere Formen:** *-eux → -euse* (heureux → heureuse), *-if → -ive* (actif → active), *-er → -ère* (cher → chère), *-on → -onne* (bon → bonne), *beau → belle, vieux → vieille, nouveau → nouvelle*.", "Féminins spéciaux : *-eux/-euse*, *-if/-ive*…"],
      ["**Plural:** meist **+ s**: *des radios anciennes*. *-al → -aux* (*spécial → spéciaux*), *-eau → -eaux* (*beau → beaux*).", "Pluriel : **+ s** ; *-al → -aux*."],
      ["**Farben:** *rouge, bleu, vert, jaune, noir, blanc, gris, brun*. Farbadjektive aus Nomen bleiben unveränderlich: *orange, marron* (*des yeux marron*).", "**Couleurs** : *orange, marron* invariables."]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("La radio est petite.", false, "Elle est grande."),
      tf("Il manque une pièce importante.", true, "Il manque une pièce."),
      tf("Les boutons sont dorés.", true, "dorés = golden.")
    ]),
    xg("Übung 1 – Adjektive", "Exercice 1 – Adjectifs", [
      mc("Die weibliche Form von *heureux* ist …", ["heureuxe", "heureuse", "heureuze", "heureuve"], 1, "-eux → -euse."),
      mc("Welcher Satz ist richtig?", ["Une voiture rouge.", "Une rouge voiture.", "Une voiture rougée.", "Un voiture rouge."], 0, "Farben stehen hinter dem Nomen."),
      mc("Der Plural von *un beau cheval* ist …", ["des beaux chevaux", "des beau chevals", "des beaus chevaux", "des beaux chevals"], 0, "beau → beaux, cheval → chevaux."),
      mc("Welche Form passt: ___ hôtel (neu)?", ["nouveau", "nouvel", "nouvelle", "nouveaux"], 1, "Vor Vokal / stummem h: nouvel hôtel."),
      gap("Une ___ maison. (grand, weiblich)", "grande", "grande."),
      gap("Les fleurs sont ___. (blanc, Plural weiblich)", "blanches", "blanches."),
      gap("Paul est ___ grand que Marc. (größer als)", "plus", "plus … que."),
      gap("Ce vin est ___ . (besser)", "meilleur", "bon → meilleur."),
      ord(["Elle", "a", "une", "belle", "voiture", "."], "Elle a une belle voiture .", "belle steht vor dem Nomen (BAGS)."),
      mat([["rouge", "rot"], ["jaune", "gelb"], ["noir", "schwarz"], ["vert", "grün"], ["gris", "grau"]])
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gn("une radio ___ (neu, weiblich)", "nouvelle", "nouveau → nouvelle."),
      gn("un ___ homme (schön, vor Vokal)", "bel", "bel homme."),
      gn("des filles ___ (glücklich, Plural weiblich)", "heureuses", "heureuse + s."),
      mc("Wie sagt man „ein neuer Freund“?", ["un nouveau ami", "un nouvel ami", "un nouvelle ami"], 1, "nouveau → nouvel vor Vokal."),
      mc("Weiblich von *actif*?", ["actife", "active", "activ"], 1, "-if → -ive."),
      ord(["C'est", "une", "petite", "radio", "ancienne."], "C'est une petite radio ancienne.")
    ])
  ]
});

D.add({ id: "a1-modalverben", lv: "A1", t: ["pouvoir, vouloir, devoir, savoir", "pouvoir, vouloir, devoir, savoir"], s: ["Können, wollen, müssen, wissen – mit Infinitiv, Höflichkeitsformen.", "Verbes modaux et politesse."], k: "modalverben pouvoir vouloir devoir savoir koennen wollen muessen wissen je voudrais infinitiv",
  b: [
    D.story("Il faut trouver la pièce", [
      ["Le soir, la maison est calme. Odile prépare la soupe. Lena fait une liste sur un papier : « **Ce qu'il faut faire** : trouver la pièce, lire la lettre, parler à Karim. » Oratio ajoute : « Et dormir ! »", "Am Abend ist das Haus ruhig. Odile kocht die Suppe. Lena macht eine Liste auf einem Zettel: „Was zu tun ist: das Teil finden, den Brief lesen, mit Karim sprechen.“ Oratio fügt hinzu: „Und schlafen!“"],
      ["« Nous **devons** trouver cette pièce avant le huit décembre, dit Oratio. **Il faut** aussi comprendre la lettre. » – « Moi, je **veux** aider ! dit Hugo. Je **peux** chercher sur internet. » – « **Tu sais** utiliser un fer à souder ? » demande Oratio. Hugo hésite : « Non, mais je **peux** apprendre. »", "„Wir müssen dieses Teil vor dem achten Dezember finden“, sagt Oratio. „Wir müssen auch den Brief verstehen.“ – „Ich will helfen!“, sagt Hugo. „Ich kann im Internet suchen.“ – „Kannst du mit einem Lötkolben umgehen?“, fragt Oratio. Hugo zögert: „Nein, aber ich kann es lernen.“"],
      ["« Je **ne peux pas** rester ici tout le temps, dit Oratio. J'**ai** du travail à Munich. – Combien de jours **pouvez-vous** rester ? demande Odile. – Jusqu'au huit décembre, **je veux** rester. Après, **je dois** rentrer. » Un silence tombe.", "„Ich kann nicht die ganze Zeit hierbleiben“, sagt Oratio. „Ich habe Arbeit in München.“ – „Wie viele Tage können Sie bleiben?“, fragt Odile. – „Bis zum achten Dezember will ich bleiben. Danach muss ich zurück.“ Es wird still."],
      ["Lena ouvre la lettre sans nom. L'écriture est élégante : « **Pour trouver** ce qu'il cache, il **faut** suivre la lumière. » – « Quelle lumière ? demande Odile. Il y en a des milliers à Lyon. » – « Alors nous **voulons** commencer demain matin, dit Oratio. Tout le monde **doit** dormir. »", "Lena öffnet den Brief ohne Namen. Die Schrift ist elegant: „Um zu finden, was er versteckt, muss man dem Licht folgen.“ – „Welchem Licht?“, fragt Odile. „In Lyon gibt es Tausende.“ – „Dann wollen wir morgen früh anfangen“, sagt Oratio. „Alle müssen schlafen.“"],
      ["Hugo regarde la lettre et lit à voix haute : « **Il faut** suivre la lumière. » Il réfléchit. « La lumière ? Peut-être la lampe de la cuisine ? » Lena rit : « Non, Hugo. Je crois que c'est une **vraie** lumière, dehors, dans Lyon. »", "Hugo schaut auf den Brief und liest laut: „Man muss dem Licht folgen.“ Er überlegt. „Das Licht? Vielleicht die Lampe in der Küche?“ Lena lacht: „Nein, Hugo. Ich glaube, es ist ein echtes Licht, draußen in Lyon.“"]
    ], "→ Le lendemain, la journée commence très tôt."),
    p("Diese vier Verben sind unregelmäßig und extrem häufig. Das zweite Verb steht danach im **Infinitiv**: *Je peux venir. Il veut manger. Nous devons partir.*"),
    tb(["", "pouvoir (können)", "vouloir (wollen)", "devoir (müssen)", "savoir (wissen, können)"], [
      ["je", "je peux", "je veux", "je dois", "je sais"],
      ["tu", "tu peux", "tu veux", "tu dois", "tu sais"],
      ["il / elle / on", "il peut", "il veut", "il doit", "il sait"],
      ["nous", "nous pouvons", "nous voulons", "nous devons", "nous savons"],
      ["vous", "vous pouvez", "vous voulez", "vous devez", "vous savez"],
      ["ils / elles", "ils peuvent", "ils veulent", "ils doivent", "ils savent"]
    ]),
    ex([
      ["Je peux ouvrir la fenêtre ?", "Kann ich das Fenster öffnen?"],
      ["Tu veux un café ?", "Willst du einen Kaffee?"],
      ["Nous devons travailler demain.", "Wir müssen morgen arbeiten."],
      ["Elle sait nager.", "Sie kann schwimmen.", "**savoir** = etwas gelernt haben (Fähigkeit), **pouvoir** = Möglichkeit/Erlaubnis."],
      ["Je ne sais pas.", "Ich weiß nicht."],
      ["Vous pouvez répéter, s'il vous plaît ?", "Können Sie das bitte wiederholen?"]
    ]),
    h("Höflich bitten"),
    p("Im Restaurant, im Geschäft und im Gespräch mit Fremden klingt **je voudrais** (ich möchte) viel höflicher als *je veux*:"),
    ex([
      ["Je voudrais un café, s'il vous plaît.", "Ich möchte einen Kaffee, bitte."],
      ["Pourriez-vous m'aider ?", "Könnten Sie mir helfen?"],
      ["Je voudrais réserver une table pour deux.", "Ich möchte einen Tisch für zwei reservieren."]
    ]),
    tip("*Je voudrais* ist die höfliche Form von vouloir (Konditional). Sie gehört zu den wichtigsten Wendungen für Reisen: **Je voudrais …** + Nomen oder Infinitiv."),
    h("Weitere nützliche Wendungen"),
    voc("Mit Infinitiv", [
      ["il faut + Infinitiv", "man muss / es ist nötig"],
      ["aimer + Infinitiv", "gern etwas tun"],
      ["aller + Infinitiv", "etwas tun werden"],
      ["il faut que …", "es ist nötig, dass … (später: Subjonctif)"]
    ]),
    D.krass([
      ["**savoir** heißt „wissen **und** können“: *Je sais nager* (ich kann schwimmen – gelernt). **pouvoir** ist „können“ im Sinne von Möglichkeit/Erlaubnis: *Je peux venir.* (Ich habe Zeit / darf.)", "*savoir* = capacité acquise ; *pouvoir* = possibilité/permission."],
      ["**il faut** ist das Schweizer Taschenmesser: *Il faut manger.* (man muss essen), *Il faut du pain.* (man braucht Brot), *Il faut que tu viennes.* (Du musst kommen – mit Subjonctif).", "*il faut* : très polyvalent."],
      ["**Je voudrais** (ich möchte) ist der höflichere **Conditionnel** von *vouloir*. Im Restaurant und im Laden ist es **das** Wort.", "*Je voudrais* = poli."]
    ]),
    D.tief(["Vertiefung: pouvoir, vouloir, devoir, savoir, falloir", "Approfondissement : verbes modaux"], [
      ["**pouvoir:** *je peux, tu peux, il peut, nous pouvons, vous pouvez, ils peuvent* – **vouloir:** *je veux, tu veux, il veut, nous voulons, vous voulez, ils veulent*.", "*pouvoir, vouloir*"],
      ["**devoir:** *je dois, tu dois, il doit, nous devons, vous devez, ils doivent* – **savoir:** *je sais, tu sais, il sait, nous savons, vous savez, ils savent*.", "*devoir, savoir*"],
      ["**Mit Infinitiv:** *Je peux venir. Nous devons partir. Elle veut manger.* Der zweite Verb bleibt im **Infinitiv**, kein *zu* dazwischen.", "Modal + infinitif, sans préposition."],
      ["**Verneinung:** *Je ne peux pas venir.* (ich kann nicht kommen) – *Il ne faut pas toucher.* = Man **darf nicht** berühren! (*il faut* + *ne pas* = Verbot, nicht „nicht müssen“.)", "*il ne faut pas* = interdiction."]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Hugo sait utiliser un fer à souder.", false, "Il peut apprendre."),
      tf("La lettre n'a pas de nom.", true, "La lettre sans nom."),
      tf("Ils veulent commencer le soir.", false, "Demain matin.")
    ]),
    xg("Übung 1 – Modalverben", "Exercice 1 – Verbes modaux", [
      gap("Je ___ venir demain. (pouvoir)", "peux", "je peux."),
      gap("Nous ___ partir. (devoir)", "devons", "nous devons."),
      gap("Tu ___ nager ? (savoir)", "sais", "tu sais."),
      gap("Ils ___ un taxi. (vouloir)", "veulent", "ils veulent."),
      mc("Welche Form ist höflicher?", ["Je veux un café.", "Je voudrais un café.", "Donne-moi un café.", "Je prends un café."], 1, "Je voudrais = höflich."),
      mc("Welcher Satz ist richtig?", ["Elle peut parle français.", "Elle peut parler français.", "Elle peut parlé français.", "Elle peut parlez français."], 1, "Nach den Modalverben steht der Infinitiv."),
      mc("*Savoir* bedeutet …", ["dürfen", "wissen / können (erlernt)", "müssen", "wollen"], 1, "savoir = wissen oder etwas gelernt haben."),
      ord(["Je", "voudrais", "un", "thé", "."], "Je voudrais un thé .", "Höfliche Bitte."),
      mat([["je peux", "ich kann"], ["je veux", "ich will"], ["je dois", "ich muss"], ["je sais", "ich weiß"], ["je voudrais", "ich möchte"]])
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gn("pouvoir → Je ___ venir demain. (je)", "peux", "je peux."),
      gn("vouloir → Nous ___ partir. (nous)", "voulons", "nous voulons."),
      gn("devoir → Ils ___ travailler. (ils)", "doivent", "ils doivent."),
      gn("savoir → Tu ___ nager ? (tu)", "sais", "tu sais."),
      mc("Wie sagt man höflich „Ich möchte einen Kaffee“?", ["Je veux un café.", "Je voudrais un café.", "Je dois un café."], 1, "je voudrais."),
      ord(["Il", "faut", "trouver", "la", "pièce."], "Il faut trouver la pièce.")
    ])
  ]
});

D.add({ id: "a1-tagesablauf", lv: "A1", t: ["Tagesablauf und reflexive Verben", "La journée et les verbes pronominaux"], s: ["se lever, se laver, s'habiller – Reflexivpronomen, Uhrzeiten im Alltag.", "Routine quotidienne."], k: "tagesablauf reflexiv pronominal se lever se laver s'habiller se coucher routine journee matin soir",
  b: [
    D.story("Une journée à Lyon", [
      ["À sept heures, le réveil sonne trois fois. Oratio **se réveille** avec difficulté. Dans le couloir, il entend Hugo qui **se lave** les dents et Lena qui **se dépêche**. La maison est déjà pleine de bruit.", "Um sieben Uhr klingelt der Wecker dreimal. Oratio wacht mühsam auf. Im Flur hört er Hugo, der sich die Zähne putzt, und Lena, die sich beeilt. Das Haus ist schon voller Lärm."],
      ["Oratio **se lève** à sept heures. Il **se douche**, il **s'habille**, puis il descend à la cuisine. Odile **prépare** déjà le petit déjeuner : du pain, du beurre, de la confiture et un grand bol de café. « Tu **te couches** toujours si tard ? » demande-t-elle.", "Oratio steht um sieben Uhr auf. Er duscht, zieht sich an und geht dann in die Küche. Odile bereitet schon das Frühstück vor: Brot, Butter, Marmelade und eine große Schale Kaffee. „Gehst du immer so spät ins Bett?“, fragt sie."],
      ["Dans le métro, Oratio **s'assoit** près de la fenêtre. Lena **se repose** un peu. Hugo **s'ennuie** et joue avec son téléphone. À Vieux-Lyon, ils **se promènent** dans les petites rues, puis ils **s'arrêtent** pour un café.", "In der U-Bahn setzt sich Oratio ans Fenster. Lena ruht sich ein bisschen aus. Hugo langweilt sich und spielt mit seinem Handy. In Vieux-Lyon spazieren sie durch die kleinen Gassen und halten dann für einen Kaffee an."],
      ["À huit heures, il **part** avec Lena et Hugo. Ils **prennent** le métro, puis ils **montent** dans le **funiculaire**, la « ficelle ». Quand ils arrivent en haut de la colline de Fourvière, la ville entière **s'étend** à leurs pieds : les deux rivières, les toits rouges, les ponts.", "Um acht Uhr geht er mit Lena und Hugo los. Sie nehmen die U-Bahn und steigen dann in die Standseilbahn, die „Ficelle“. Als sie oben auf dem Hügel von Fourvière ankommen, liegt die ganze Stadt zu ihren Füßen: die beiden Flüsse, die roten Dächer, die Brücken."],
      ["Vers midi, ils **s'installent** sur un banc, en haut de la colline. Oratio **se sent** bien. Il regarde la ville et il pense à Munich, loin, très loin. Lena **se tourne** vers lui : « Regarde, là, sur le mur ! »", "Gegen Mittag setzen sie sich auf eine Bank oben auf dem Hügel. Oratio fühlt sich wohl. Er schaut auf die Stadt und denkt an München, weit, sehr weit weg. Lena dreht sich zu ihm: „Schau, dort, an der Mauer!“"]
    ], "→ Au sommet, Lena montre une petite plaque sur un mur."),
    p("Reflexive Verben (**verbes pronominaux**) werden mit einem Pronomen gebildet, das auf das Subjekt zurückweist: *je me lève* = ich stehe auf (wörtlich: ich hebe mich). Sie sind im Französischen viel häufiger als im Deutschen."),
    tb(["", "se lever (aufstehen)", "se coucher (schlafen gehen)"], [
      ["je", "je me lève", "je me couche"],
      ["tu", "tu te lèves", "tu te couches"],
      ["il / elle / on", "il se lève", "il se couche"],
      ["nous", "nous nous levons", "nous nous couchons"],
      ["vous", "vous vous levez", "vous vous couchez"],
      ["ils / elles", "ils se lèvent", "ils se couchent"]
    ], "Vor Vokal: *je m'habille, tu t'appelles*. Bei *se lever* ändert sich das e zu è: je lève, mais nous levons."),
    voc("Mon quotidien", [
      ["se réveiller", "aufwachen"], ["se lever", "aufstehen"], ["se laver", "sich waschen"], ["se brosser les dents", "Zähne putzen"],
      ["s'habiller", "sich anziehen"], ["prendre le petit-déjeuner", "frühstücken"], ["aller au travail", "zur Arbeit gehen"], ["déjeuner", "zu Mittag essen"],
      ["rentrer", "nach Hause kommen"], ["dîner", "zu Abend essen"], ["se coucher", "schlafen gehen"], ["s'endormir", "einschlafen"]
    ]),
    h("Verneinung und Frage"),
    ex([
      ["Je ne me lève pas tôt le dimanche.", "Sonntags stehe ich nicht früh auf.", "ne steht vor dem Pronomen: ne me … pas."],
      ["À quelle heure tu te lèves ?", "Um wie viel Uhr stehst du auf?"],
      ["Elle s'habille vite.", "Sie zieht sich schnell an."]
    ]),
    h("Zeitangaben im Alltag"),
    tb(["Französisch", "Deutsch"], [
      ["le matin / l'après-midi / le soir", "morgens / nachmittags / abends"],
      ["tous les jours", "jeden Tag"],
      ["d'abord, puis, ensuite, enfin", "zuerst, dann, danach, schließlich"],
      ["souvent, parfois, rarement, jamais", "oft, manchmal, selten, nie"],
      ["toujours", "immer"]
    ]),
    dlg("Une journée normale", [
      ["A", "À quelle heure tu te lèves ?", "Um wie viel Uhr stehst du auf?"],
      ["B", "Je me lève à sept heures, puis je prends une douche.", "Ich stehe um sieben auf, dann dusche ich."],
      ["A", "Et tu prends le petit-déjeuner ?", "Und frühstückst du?"],
      ["B", "Oui, toujours. Après, je vais au travail en métro.", "Ja, immer. Danach fahre ich mit der Metro zur Arbeit."]
    ]),
    D.krass([
      ["Die Lyoner Standseilbahn heißt **la ficelle** (die Schnur) – wegen des Seils. Die Strecke Saint-Jean – Fourvière gibt es seit **1900**.", "*la ficelle* = le funiculaire de Lyon."],
      ["Französisch benutzt **reflexive Verben** mehr als Deutsch: *se lever, se coucher, se laver, s'habiller, se promener, se dépêcher, se souvenir*. *Je me lève* = ich stehe auf (wörtlich: „ich hebe mich“).", "Verbes pronominaux : *je me lève*."],
      ["**Mittagessen** ist in Frankreich heilig: 12–14 Uhr, oft **zwei oder drei Gänge**. Ein Arbeitsessen, bei dem man nur schnell etwas isst, gilt als „Notlösung“.", "Le déjeuner est sacré."]
    ]),
    D.tief(["Vertiefung: Tagesablauf und reflexive Verben", "Approfondissement : le quotidien et les verbes pronominaux"], [
      ["**Reflexive Verben:** *je me lève, tu te lèves, il se lève, nous nous levons, vous vous levez, ils se lèvent*. Vor Vokal: *je m'habille*.", "**Pronominaux** : me, te, se, nous, vous, se."],
      ["**Uhrzeit & Tageszeiten:** *le matin, l'après-midi, le soir, la nuit, à midi, à minuit*. Mit **à**: *à sept heures*; **vers** (gegen): *vers huit heures*.", "**Heure et moments** : *à sept heures, vers huit heures*."],
      ["**Alltagsverben:** *se réveiller, se lever, se laver, s'habiller, prendre le petit déjeuner, partir, travailler, déjeuner, rentrer, dîner, se coucher, dormir*.", "Verbes du quotidien."],
      ["**Häufigkeit:** *toujours, souvent, parfois, rarement, jamais* (mit *ne*: *Je ne me lève jamais tôt*), *tous les jours, chaque matin*.", "**Fréquence** : *toujours, souvent, jamais…*"]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Oratio se lève à huit heures.", false, "À sept heures."),
      tf("Ils montent dans le funiculaire.", true, "La « ficelle »."),
      tf("Odile prépare le petit déjeuner.", true, "Elle prépare du pain, du beurre…")
    ]),
    xg("Übung 1 – Reflexive Verben", "Exercice 1 – Verbes pronominaux", [
      gap("Je ___ lève à sept heures. (me/te)", "me", "je me lève."),
      gap("Tu ___ couches tard ? (te/se)", "te", "tu te couches."),
      gap("Nous ___ habillons. (nous/vous)", "nous", "nous nous habillons."),
      gap("Elle ___ réveille tôt. (s'/se)", "se", "elle se réveille."),
      mc("Wie lautet die Verneinung von *Il se lève.*?", ["Il ne se lève pas.", "Il se ne lève pas.", "Il se lève ne pas.", "Il ne lève se pas."], 0, "ne + Reflexivpronomen + Verb + pas."),
      mc("Was bedeutet *s'endormir*?", ["aufwachen", "einschlafen", "aufstehen", "träumen"], 1, "s'endormir = einschlafen."),
      ord(["Je", "me", "brosse", "les", "dents", "."], "Je me brosse les dents .", "Zähne putzen: se brosser les dents."),
      mat([["se lever", "aufstehen"], ["se coucher", "schlafen gehen"], ["s'habiller", "sich anziehen"], ["se laver", "sich waschen"], ["se réveiller", "aufwachen"]])
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gc("Je ___ lève à sept heures. (se lever)", "me", "je me lève."),
      gn("s'habiller → Nous nous ___ vite. (habiller, nous)", "habillons", "nous nous habillons."),
      gc("Tu ___ couches à quelle heure ? (se coucher)", "te", "tu te couches."),
      mc("Wie sagt man „gegen acht Uhr“?", ["à huit heures", "vers huit heures", "depuis huit heures"], 1, "vers = gegen."),
      mc("Welcher Satz ist richtig?", ["Je ne me lève jamais tôt.", "Je me ne lève jamais tôt.", "Je me lève jamais pas tôt."], 0, "ne … jamais umschließt das Verb."),
      ord(["Elle", "se", "lève", "à", "sept", "heures."], "Elle se lève à sept heures.")
    ])
  ]
});

D.add({ id: "a1-imperativ", lv: "A1", t: ["Der Imperativ", "L'impératif"], s: ["Aufforderungen: tu, nous, vous, Verneinung, Pronomen.", "Donner un ordre ou un conseil."], k: "imperativ impératif aufforderung befehl bitte tu nous vous verneinung",
  b: [
    D.story("Écoute !", [
      ["La plaque est vieille et un peu verte. Les lettres sont presque effacées. « **Attends**, dit Lena. **Ne bouge pas** ! » Elle sort une lampe et éclaire la pierre. Oratio **s'approche** : on lit un nom et une date.", "Die Platte ist alt und ein bisschen grün. Die Buchstaben sind fast verwischt. „Warte“, sagt Lena. „Beweg dich nicht!“ Sie holt eine Lampe heraus und leuchtet auf den Stein. Oratio tritt näher: Man liest einen Namen und ein Datum."],
      ["Sur la colline, Odile donne des ordres. « **Écoute**, Oratio : **regarde** ce mur ! **Ne touche pas** la plaque, elle est fragile. **Viens** par ici ! **Lisez** tous ensemble : « Celui qui cherche la lumière, qu'il monte et qu'il attende. »", "Auf dem Hügel gibt Odile Anweisungen. „Hör zu, Oratio: Schau diese Mauer an! Berühr die Platte nicht, sie ist zerbrechlich. Komm hierher! Lest alle zusammen: ‚Wer das Licht sucht, steige hinauf und warte.‘“"],
      ["« **Regarde** la date ! dit Hugo. C'est le huit décembre ! – **Ne crie pas**, Hugo, dit Odile. **Parle** doucement. » Oratio **écrit** la date dans son carnet et **souligne** deux fois le mot « lumière ».", "„Schau das Datum an!“, sagt Hugo. „Es ist der achte Dezember!“ – „Schrei nicht, Hugo“, sagt Odile. „Sprich leise.“ Oratio schreibt das Datum in sein Notizbuch und unterstreicht zweimal das Wort „Licht“."],
      ["Hugo lève la main : « Attendre quoi ? » – « **Ne sois pas** impatient, dit Odile. **Prends** une photo, **note** l'heure, **souviens-toi** du nom de la rue. » Oratio sort son carnet. Il écrit : **16 h 12, rue du Bœuf**. Quelque chose lui dit que c'est important.", "Hugo hebt die Hand: „Worauf warten?“ – „Sei nicht so ungeduldig“, sagt Odile. „Mach ein Foto, notier die Uhrzeit, merk dir den Straßennamen.“ Oratio holt sein Notizbuch hervor. Er schreibt: 16:12 Uhr, Rue du Bœuf. Irgendetwas sagt ihm, dass das wichtig ist."],
      ["Un vieux monsieur passe avec son chien. « **Faites attention**, mes amis, la pierre est glissante. » Il regarde la plaque et sourit : « Ah, Marcel ! **Dites-lui** bonjour de ma part… » Il part sans rien ajouter. Odile reste figée.", "Ein alter Herr kommt mit seinem Hund vorbei. „Passen Sie auf, meine Freunde, der Stein ist rutschig.“ Er schaut die Platte an und lächelt: „Ah, Marcel! Grüßen Sie ihn von mir …“ Er geht, ohne etwas hinzuzufügen. Odile steht wie erstarrt."]
    ], "→ À 16 h 12 exactement, les cloches commencent à sonner."),
    p("Der Imperativ hat drei Formen: **tu**, **nous** (Aufforderung „lasst uns …“) und **vous**. Das Pronomen wird weggelassen. Er entspricht dem Präsens, aber bei -er-Verben fehlt im **tu**-Imperativ das **-s**."),
    tb(["Infinitiv", "tu", "nous", "vous"], [
      ["parler", "Parle !", "Parlons !", "Parlez !"],
      ["finir", "Finis !", "Finissons !", "Finissez !"],
      ["attendre", "Attends !", "Attendons !", "Attendez !"],
      ["aller", "Va !", "Allons !", "Allez !"],
      ["être", "Sois !", "Soyons !", "Soyez !"],
      ["avoir", "Aie !", "Ayons !", "Ayez !"],
      ["faire", "Fais !", "Faisons !", "Faites !"]
    ]),
    ex([
      ["Écoute ! – Écoutez !", "Hör zu! – Hört/Hören Sie zu!"],
      ["Allons au cinéma !", "Gehen wir ins Kino!"],
      ["Sois gentil avec ta sœur.", "Sei nett zu deiner Schwester."],
      ["Ouvrez le livre à la page 10.", "Öffnen Sie das Buch auf Seite 10."]
    ]),
    h("Verneinung"),
    p("Ganz normal: **ne … pas** umschließt das Verb: *Ne parle pas ! Ne mangez pas ici ! N'attendons pas.*"),
    h("Imperativ mit Reflexivverben"),
    tb(["", "bejaht", "verneint"], [
      ["se lever", "Lève-toi ! · Levons-nous ! · Levez-vous !", "Ne te lève pas ! · Ne nous levons pas ! · Ne vous levez pas !"]
    ], "Bejaht: Pronomen **hinter** das Verb mit Bindestrich (te → toi). Verneint: Pronomen bleibt davor."),
    voc("Nützliche Aufforderungen", [
      ["Attention !", "Achtung!"], ["Viens ici !", "Komm her!"], ["Regarde !", "Schau!"], ["Dépêche-toi !", "Beeil dich!"],
      ["Répétez, s'il vous plaît.", "Wiederholen Sie bitte."], ["Parlez plus lentement.", "Sprechen Sie langsamer."], ["Prends ton temps.", "Lass dir Zeit."]
    ]),
    D.krass([
      ["Beim Imperativ von **-er-Verben** fällt das **-s** der du-Form weg: *Tu parles* → **Parle !** *Tu regardes* → **Regarde !** (Aber vor *y* und *en*: *Parles-en !*)", "*Parle !* sans -s (sauf *Parles-en !*)."],
      ["**Aller** und **être** sind im Imperativ unregelmäßig: **Va !** (geh), **Sois** (sei), **Aie** (hab) – *Sois gentil !*, *N'aie pas peur !*", "*Va !, Sois…, Aie…*"],
      ["Statt einem Befehl benutzt man oft **bitte + Imperativ**: *Ferme la porte, s'il te plaît.* Oder einen **Frage-Satz**: *Tu peux fermer la porte ?* Das ist höflicher und sehr gebräuchlich.", "On adoucit avec *s'il te plaît* ou en posant une question."]
    ]),
    D.tief(["Vertiefung: Befehl, Verbot, Aufforderung", "Approfondissement : ordre, interdiction"], [
      ["**Bildung:** Präsens-Form **ohne Pronomen**: *Tu finis → Finis ! Nous partons → Partons ! Vous écoutez → Écoutez !*", "**Formation** : présent sans sujet."],
      ["**Verneinung:** *Ne … pas* umschließt das Verb: *Ne touche pas ! Ne partez pas !* Mit Pronomen: *Ne le touche pas !* (vor dem Verb).", "**Négation** : *ne … pas* autour du verbe."],
      ["**Reflexiv:** *Lève-toi !* (steh auf), *Habille-toi !*, *Dépêchez-vous !* In der Verneinung wieder davor: *Ne te lève pas !*", "**Réfléchi** : *Lève-toi !* / *Ne te lève pas !*"],
      ["**Wir-Form:** *Allons-y !* (Los geht's!), *Mangeons !*, *Ne partons pas !* – ein gemeinsamer Vorschlag.", "**Nous** : *Allons-y !*"]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Odile dit à Oratio de toucher la plaque.", false, "Ne touche pas la plaque."),
      tf("Oratio note l'heure : 16 h 12.", true, "16 h 12, rue du Bœuf."),
      tf("Hugo est très patient.", false, "Odile dit : ne sois pas impatient.")
    ]),
    xg("Übung 1 – Imperativ", "Exercice 1 – Impératif", [
      gap("___ la porte ! (fermer, tu)", "Ferme", "Ferme la porte !"),
      gap("___ attention ! (faire, vous)", "Faites", "Faites attention !"),
      gap("___ gentil ! (être, tu)", "Sois", "Sois gentil !"),
      gap("___ au restaurant ! (aller, nous)", "Allons", "Allons au restaurant !"),
      mc("Welche Form ist richtig?", ["Tu parles !", "Parle !", "Parles !", "Parlons !"], 1, "Bei -er-Verben fällt im tu-Imperativ das -s weg."),
      mc("Wie verneint man *Mange !*?", ["Ne mange pas !", "Mange ne pas !", "Pas mange !", "Ne pas mange !"], 0, "ne … pas um das Verb."),
      mc("Bejahter Imperativ von *se dépêcher* (tu):", ["Te dépêche !", "Dépêche-toi !", "Dépêche-te !", "Tu dépêche !"], 1, "Pronomen hinter das Verb: Dépêche-toi !"),
      ord(["Ouvrez", "la", "fenêtre", "."], "Ouvrez la fenêtre .", "Imperativ vous."),
      mat([["Écoute !", "Hör zu!"], ["Attendez !", "Wartet!"], ["Allons-y !", "Gehen wir!"], ["Regarde !", "Schau!"], ["Dépêche-toi !", "Beeil dich!"]])
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gn("regarder → ___ ce mur ! (du, Imperativ)", "Regarde", "Regarde ! ohne -s."),
      gn("écouter → ___, Oratio ! (du)", "Écoute", "Écoute !"),
      gn("être → ___ gentil ! (du)", "Sois", "sois."),
      gn("se lever → ___-toi ! (du, Imperativ)", "Lève", "Lève-toi !"),
      mc("Wie sagt man „Geht nicht weg!“ (ihr)?", ["Ne partez pas !", "Partez ne pas !", "Ne pas partez !"], 0, "Ne partez pas !"),
      mc("Wie sagt man „Gehen wir!“?", ["Allons-y !", "Allez !", "Vas-y !"], 0, "nous: Allons-y.")
    ])
  ]
});

D.add({ id: "a1-praepositionen", lv: "A1", t: ["Präpositionen, Orte und Wege", "Prépositions, lieux et directions"], s: ["à, de, en, dans, sur, sous, chez – au, du, aux; nach dem Weg fragen.", "Prépositions de lieu, demander son chemin."], k: "praepositionen praeposition à de au du aux en dans sur sous chez wo woher weg richtung lieu direction",
  b: [
    D.story("Sous l'escalier", [
      ["Quelques minutes avant, Oratio **regarde** sa montre : 16 h 05. Il reste sept minutes. Lena **tient** le carnet, Hugo **tient** la lampe, Odile **tient** son sac. Personne ne dit un mot.", "Ein paar Minuten vorher schaut Oratio auf seine Uhr: 16:05 Uhr. Es bleiben sieben Minuten. Lena hält das Notizbuch, Hugo hält die Lampe, Odile hält ihre Tasche. Niemand sagt ein Wort."],
      ["À 16 h 12, les cloches de Saint-Jean sonnent. Lena **regarde** la rue du Bœuf. « Écoute ! Le son vient **d'en bas**. » Ils descendent, passent **devant** une boulangerie, **à côté d'**un vieux café et **entre** deux maisons très hautes.", "Um 16:12 läuten die Glocken von Saint-Jean. Lena schaut in die Rue du Bœuf. „Hör mal! Der Klang kommt von unten.“ Sie gehen hinunter, kommen vor einer Bäckerei, neben einem alten Café und zwischen zwei sehr hohen Häusern vorbei."],
      ["Dans la maison, l'escalier est étroit, **en bois**, **sous** un vieux plafond. Une petite lampe **au-dessus** de la porte clignote. « **Avant** la guerre, c'était une école, dit Odile. **Après**, une imprimerie. »", "Im Haus ist die Treppe eng, aus Holz, unter einer alten Decke. Eine kleine Lampe über der Tür flackert. „Vor dem Krieg war es eine Schule“, sagt Odile. „Danach eine Druckerei.“"],
      ["**Derrière** la porte du numéro 14, **sous** l'escalier, Oratio voit un petit meuble. **Dans** le tiroir, il y a une clé en laiton et un papier : « **Sur** le toit, la lumière te guidera. » – « Le toit ? dit Hugo. Mais comment on monte **sur** le toit ? » – « **Par** la traboule ! » dit Odile.", "Hinter der Tür der Nummer 14, unter der Treppe, sieht Oratio ein kleines Möbelstück. In der Schublade liegen ein Messingschlüssel und ein Zettel: „Auf dem Dach wird dich das Licht leiten.“ – „Das Dach?“, sagt Hugo. „Aber wie kommt man aufs Dach?“ – „Durch die Traboule!“, sagt Odile."],
      ["Oratio prend la clé en laiton. Elle est lourde et froide. « Elle est pour **quelle** porte ? demande Hugo. – Pour la traboule, répond Odile. **Après** la cour, **à gauche**. » Ils sortent **sans** faire de bruit et marchent **vers** la lumière.", "Oratio nimmt den Messingschlüssel. Er ist schwer und kalt. „Für welche Tür ist er?“, fragt Hugo. – „Für die Traboule“, antwortet Odile. „Hinter dem Hof, links.“ Sie gehen hinaus, ohne Lärm zu machen, und laufen auf das Licht zu."]
    ], "→ La traboule : un passage secret entre les maisons de Lyon."),
    p("Präpositionen verbinden Wörter und geben Ort, Richtung oder Zeit an. Die wichtigsten kurzen sind **à** (zu, in, an) und **de** (von, aus). Mit dem bestimmten Artikel verschmelzen sie."),
    h("Verschmelzung: à + Artikel, de + Artikel"),
    tb(["", "le", "la", "l'", "les"], [
      ["à + …", "au (au marché)", "à la (à la gare)", "à l'(à l'école)", "aux (aux États-Unis)"],
      ["de + …", "du (du livre)", "de la (de la ville)", "de l'(de l'hôtel)", "des (des amis)"]
    ]),
    ex([
      ["Je vais au cinéma, puis à la bibliothèque.", "Ich gehe ins Kino, dann in die Bibliothek."],
      ["Il parle du film de Paul.", "Er spricht über Pauls Film."],
      ["Elle revient de l'école.", "Sie kommt aus der Schule zurück."]
    ]),
    h("Ortsangaben"),
    tb(["Präposition", "Bedeutung", "Beispiel"], [
      ["à", "in / an / zu (bei Städten)", "J'habite à Lyon."],
      ["en", "in (Länder, feminin)", "en France, en Allemagne"],
      ["au / aux", "in (Länder, männlich/Plural)", "au Portugal, aux États-Unis"],
      ["dans", "in (drinnen)", "dans la chambre"],
      ["sur", "auf", "sur la table"],
      ["sous", "unter", "sous le lit"],
      ["devant / derrière", "vor / hinter", "devant la maison"],
      ["à côté de", "neben", "à côté de la banque"],
      ["entre", "zwischen", "entre le café et la poste"],
      ["en face de", "gegenüber", "en face de la gare"],
      ["près de / loin de", "in der Nähe von / weit weg von", "près de chez moi"],
      ["chez", "bei (Person)", "chez le médecin · chez moi"]
    ]),
    h("Woher? Von wo?"),
    p("*Je viens de* + Stadt: *Je viens de Berlin.* Länder weiblich: *de + Land* (*de France*), männlich: *du* (*du Maroc*), Plural: *des* (*des États-Unis*)."),
    h("Nach dem Weg fragen"),
    voc("Le chemin", [
      ["Où est … ?", "Wo ist …?"], ["Pour aller à … ?", "Wie komme ich zu …?"], ["tout droit", "geradeaus"], ["à gauche / à droite", "links / rechts"],
      ["au coin de la rue", "an der Straßenecke"], ["au feu rouge", "an der Ampel"], ["traverser", "überqueren"], ["tourner", "abbiegen"],
      ["la première rue à gauche", "die erste Straße links"], ["C'est loin ? – C'est à cinq minutes.", "Ist es weit? – Fünf Minuten."]
    ]),
    dlg("Pour aller à la gare ?", [
      ["A", "Excusez-moi, pour aller à la gare, s'il vous plaît ?", "Entschuldigung, wie komme ich zum Bahnhof?"],
      ["B", "Allez tout droit, puis prenez la deuxième rue à gauche.", "Gehen Sie geradeaus, dann die zweite Straße links."],
      ["A", "C'est loin ?", "Ist es weit?"],
      ["B", "Non, c'est à cinq minutes à pied, en face de la poste.", "Nein, fünf Minuten zu Fuß, gegenüber der Post."]
    ]),
    D.krass([
      ["**Les traboules** (von lat. *trans-ambulare*, „hindurchgehen“) sind geheime Gänge durch Häuser in Lyon – viele wurden im Zweiten Weltkrieg vom **Widerstand** genutzt. Es gibt über 300, nicht alle sind öffentlich.", "*Les traboules* : passages à travers les immeubles, utilisés par la Résistance."],
      ["**Dans** und **en** sind nicht gleich: *dans la voiture* (in dem bestimmten Auto), *en voiture* (mit dem Auto). *en* steht bei Transportmitteln (außer *à pied, à vélo*).", "*dans* ≠ *en* : *en voiture*, *à pied*."],
      ["**Chez** gibt es auf Deutsch nicht als ein Wort: *chez Lena* = bei Lena / zu Lena / in Lenas Haus. *Je vais chez le médecin.* (zum Arzt)", "*chez* = « bei/zu » : *chez Lena*, *chez le médecin*."]
    ]),
    D.tief(["Vertiefung: Orts-Präpositionen", "Approfondissement : les prépositions de lieu"], [
      ["**Wo?** *à* (Stadt: *à Lyon*), *en* (Land weiblich: *en France*), *au* (Land männlich: *au Portugal*), *aux* (Plural: *aux États-Unis*). **Woher?** *de/d'* (*de Lyon, d'Allemagne*), *du* (*du Portugal*).", "**Villes et pays** : *à Lyon, en France, au Portugal*."],
      ["**Lage:** *sur* (auf), *sous* (unter), *dans* (in), *devant* (vor), *derrière* (hinter), *entre* (zwischen), *à côté de* (neben), *en face de* (gegenüber), *près de* (nahe bei), *loin de* (weit von).", "**Position** : *sur, sous, dans, devant, derrière…*"],
      ["**à + le = au, de + le = du:** *à côté du café*, *près de la gare*. Bei *de la / de l'* ändert sich nichts.", "*à côté du café*, *près de la gare*."],
      ["**Richtung:** *vers* (in Richtung), *jusqu'à* (bis), *par* (durch, über): *Il passe par Lyon.* *Je vais jusqu'à la gare.*", "**Direction** : *vers, jusqu'à, par*."]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("La clé est sur la table.", false, "Elle est dans le tiroir."),
      tf("Le meuble est sous l'escalier.", true, "Sous l'escalier."),
      tf("Il faut monter par la traboule.", true, "Par la traboule !")
    ]),
    xg("Übung 1 – Präpositionen", "Exercice 1 – Prépositions", [
      gap("Je vais ___ marché. (à + le)", "au", "à + le = au."),
      gap("Il parle ___ film. (de + le)", "du", "de + le = du."),
      gap("Nous sommes ___ États-Unis. (à + les)", "aux", "aux."),
      gap("J'habite ___ France. (in + Land weiblich)", "en", "en France."),
      mc("*Le livre est ___ la table.* (auf)", ["dans", "sur", "sous", "chez"], 1, "sur = auf."),
      mc("Wie fragt man nach dem Weg?", ["Où est la gare ?", "Quelle heure est-il ?", "Combien ça coûte ?", "Comment tu t'appelles ?"], 0, "Où est … ? / Pour aller à … ?"),
      mc("*Chez le médecin* bedeutet …", ["beim Arzt", "im Arzt", "auf dem Arzt", "wegen des Arztes"], 0, "chez = bei (Person)."),
      ord(["La", "banque", "est", "à", "côté", "de", "la", "poste", "."], "La banque est à côté de la poste .", "à côté de = neben."),
      mat([["tout droit", "geradeaus"], ["à gauche", "links"], ["à droite", "rechts"], ["en face de", "gegenüber"], ["près de", "in der Nähe von"]])
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gn("Le livre est ___ la table. (auf)", "sur", "sur = auf."),
      gn("Je vais ___ le médecin. (zum Arzt)", "chez", "chez le médecin."),
      gn("J'habite ___ France. (weiblich, Land)", "en", "en France."),
      gn("Il habite ___ Portugal. (männlich, Land)", "au", "au Portugal."),
      mc("Wie sagt man „mit dem Zug“?", ["dans le train", "en train", "au train"], 1, "en train."),
      mc("Wie sagt man „neben dem Café“?", ["à côté du café", "à côté le café", "près au café"], 0, "à côté + de + le = du.")
    ])
  ]
});

D.add({ id: "a1-essen", lv: "A1", t: ["Essen, Trinken und Teilungsartikel", "Manger, boire et l'article partitif"], s: ["du, de la, des – Mengenangaben, Restaurant, bestellen.", "Au restaurant, quantités, partitif."], k: "essen trinken teilungsartikel partitif du de la des restaurant bestellen mengen beaucoup peu manger boire",
  b: [
    D.story("Au bouchon lyonnais", [
      ["Dans la rue, il y a une odeur de beurre et d'oignons. Le bouchon est petit, avec des nappes rouges et blanches. Des gens chantent à une table. Oratio est **affamé** ; il n'a pas mangé depuis ce matin.", "In der Straße riecht es nach Butter und Zwiebeln. Das Bouchon ist klein, mit rot-weißen Tischdecken. An einem Tisch singen Leute. Oratio ist sehr hungrig; er hat seit dem Morgen nichts gegessen."],
      ["Le soir, Odile emmène tout le monde dans un **bouchon**, un petit restaurant typique de Lyon. Le serveur arrive : « Bonsoir ! **Vous désirez** ? » – « **Je voudrais** une salade lyonnaise, s'il vous plaît », dit Lena. Hugo prend **des quenelles**, Odile **un cervelas** et Oratio… « Qu'est-ce que vous me conseillez ? »", "Am Abend nimmt Odile alle mit in ein „Bouchon“, ein kleines typisches Restaurant aus Lyon. Der Kellner kommt: „Guten Abend! Was darf es sein?“ – „Ich hätte gern einen Lyoner Salat, bitte“, sagt Lena. Hugo nimmt Quenelles, Odile eine Cervelas-Wurst und Oratio … „Was empfehlen Sie mir?“"],
      ["Le serveur apporte **le pain**, **le beurre** et **une bouteille d'eau**. « Je prends **un verre de vin rouge**, dit Odile. – Pour moi, **un jus d'orange**, dit Hugo. – Et pour la dame, **un thé** ? » Lena rit : « Non, **un café**, merci. »", "Der Kellner bringt Brot, Butter und eine Flasche Wasser. „Ich nehme ein Glas Rotwein“, sagt Odile. – „Für mich einen Orangensaft“, sagt Hugo. – „Und für die Dame einen Tee?“ Lena lacht: „Nein, einen Kaffee, danke.“"],
      ["« Le **plat du jour** est le gratin de cardons », dit le serveur. Oratio hésite. Puis il rit : « D'accord ! Et une **carafe d'eau**, s'il vous plaît. » À la fin, il demande : « **L'addition**, s'il vous plaît ! » – « Ne vous inquiétez pas, dit Odile. Ce soir, c'est moi qui **invite**. »", "„Das Tagesgericht ist Kardengratin“, sagt der Kellner. Oratio zögert. Dann lacht er: „Einverstanden! Und eine Karaffe Wasser, bitte.“ Am Ende fragt er: „Die Rechnung, bitte!“ – „Keine Sorge“, sagt Odile. „Heute Abend lade ich ein.“"],
      ["Pour le dessert, Oratio goûte **une tarte aux pralines**, rose et sucrée. « C'est **délicieux** ! dit-il. – Bienvenue à Lyon ! » répond le serveur. À la table voisine, un monsieur en costume gris les regarde, puis détourne les yeux.", "Zum Nachtisch probiert Oratio eine Pralinentarte, rosa und süß. „Das ist köstlich!“, sagt er. – „Willkommen in Lyon!“, antwortet der Kellner. Am Nachbartisch schaut ein Herr im grauen Anzug sie an und wendet dann den Blick ab."]
    ], "→ À la fin du repas, Odile sort un papier de son sac."),
    p("Für Mengen, die man nicht zählt (Wasser, Brot, Zeit), gibt es den **Teilungsartikel**: *du, de la, de l'*. Im Deutschen gibt es dafür keinen Artikel („Ich trinke Wasser“), im Französischen muss er stehen: **Je bois de l'eau.**"),
    tb(["", "männlich", "weiblich", "vor Vokal"], [
      ["Teilungsartikel", "du pain", "de la salade", "de l'eau"],
      ["Zählbar, Plural", "des légumes", "des pommes", ""]
    ]),
    ex([
      ["Je mange du pain et du fromage.", "Ich esse Brot und Käse."],
      ["Elle boit de l'eau.", "Sie trinkt Wasser."],
      ["Nous prenons des pâtes.", "Wir nehmen Nudeln."]
    ]),
    h("Nach Verneinung und Mengenangaben: de"),
    tb(["Situation", "Muster", "Beispiel"], [
      ["Verneinung", "pas de / pas d'", "Je ne mange pas de viande."],
      ["viel, wenig", "beaucoup de, peu de", "beaucoup de sucre · peu de temps"],
      ["Maße", "un verre de, une bouteille de", "un verre de vin · une bouteille d'eau"],
      ["Gewicht", "un kilo de, 200 grammes de", "un kilo de pommes"],
      ["genug, zu viel", "assez de, trop de", "trop de sel"]
    ]),
    voc("Le repas", [
      ["le pain", "Brot"], ["le fromage", "Käse"], ["le beurre", "Butter"], ["le lait", "Milch"], ["l'œuf (m.)", "Ei"], ["la viande", "Fleisch"], ["le poisson", "Fisch"],
      ["le poulet", "Hähnchen"], ["les légumes (m.)", "Gemüse"], ["les fruits (m.)", "Obst"], ["le riz / les pâtes", "Reis / Nudeln"], ["le gâteau", "Kuchen"],
      ["l'eau (f.)", "Wasser"], ["le café / le thé", "Kaffee / Tee"], ["le jus d'orange", "Orangensaft"], ["le vin", "Wein"], ["la bière", "Bier"]
    ]),
    h("Im Restaurant"),
    voc("Au restaurant", [
      ["Une table pour deux, s'il vous plaît.", "Einen Tisch für zwei, bitte."], ["La carte, s'il vous plaît.", "Die Speisekarte, bitte."],
      ["Je voudrais … / Je vais prendre …", "Ich möchte … / Ich nehme …"], ["Comme entrée / plat / dessert", "als Vorspeise / Hauptgericht / Nachtisch"],
      ["L'addition, s'il vous plaît.", "Die Rechnung, bitte."], ["C'est délicieux !", "Das ist köstlich!"], ["Bon appétit !", "Guten Appetit!"], ["Je suis végétarien(ne).", "Ich bin Vegetarier(in)."]
    ]),
    dlg("Au restaurant", [
      ["Serveur", "Bonsoir. Vous avez choisi ?", "Guten Abend. Haben Sie gewählt?"],
      ["Client", "Oui, je voudrais du poulet avec du riz, s'il vous plaît.", "Ja, ich möchte Hähnchen mit Reis, bitte."],
      ["Serveur", "Et comme boisson ?", "Und als Getränk?"],
      ["Client", "Une bouteille d'eau et un café après.", "Eine Flasche Wasser und danach einen Kaffee."]
    ]),
    D.krass([
      ["Ein **bouchon lyonnais** ist ein Lokal mit regionaler Küche: Wurst, Innereien, **Quenelles** (Fischklößchen) und **Salade lyonnaise** mit pochiertem Ei. Der Name kommt wohl von „Strohbüschel“ (*bouchon*), mit dem früher Pferde gerieben wurden.", "Un **bouchon** : restaurant typique lyonnais."],
      ["**Le menu** heißt in Frankreich das **Festpreis-Menü**, **la carte** ist die Speisekarte! Wer „menu“ sagt, bekommt oft ein 3-Gänge-Essen zu einem Preis.", "*le menu* = formule ; *la carte* = Speisekarte."],
      ["**Der Tisch gehört dir:** In Frankreich bleibt man oft stundenlang sitzen. Die Rechnung bringt der Kellner **nur auf Wunsch**: *L'addition, s'il vous plaît !*", "L'addition n'arrive que sur demande."]
    ]),
    D.tief(["Vertiefung: Essen und Bestellen", "Approfondissement : manger et commander"], [
      ["**Bestellen:** *Je voudrais …*, *Je prends …*, *Pour moi, …*. Der Kellner fragt: *Vous avez choisi ?* / *Vous désirez ?*", "**Commander** : *Je voudrais…*, *Je prends…*"],
      ["**Mahlzeiten:** *le petit déjeuner, le déjeuner, le goûter, le dîner*. **Gänge:** *l'entrée* (Vorspeise!), *le plat* (Hauptgang), *le fromage*, *le dessert*. Achtung: *l'entrée* ist **nicht** der Hauptgang!", "**Repas** : *l'entrée* = Vorspeise."],
      ["**Getränke:** *l'eau (plate / gazeuse), le vin (rouge, blanc, rosé), la bière, le jus d'orange, le café, le thé, le lait*. *Un café* = ein Espresso!", "**Boissons** : *un café* = espresso."],
      ["**Mengenangaben:** *un peu de, beaucoup de, assez de, trop de, une bouteille de, un verre de, un kilo de* – danach steht **de** ohne Artikel: *un verre de vin*.", "**Quantités** : *beaucoup de pain*."]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Hugo prend des quenelles.", true, "Hugo prend des quenelles."),
      tf("Oratio commande une carafe d'eau.", true, "Une carafe d'eau, s'il vous plaît."),
      tf("Hugo invite tout le monde.", false, "C'est Odile qui invite.")
    ]),
    xg("Übung 1 – Teilungsartikel", "Exercice 1 – Le partitif", [
      gap("Je mange ___ pain. (du/de la)", "du", "du pain."),
      gap("Elle boit ___ eau. (de l'/du)", "de l'", "de l'eau."),
      gap("Nous prenons ___ soupe. (de la/du)", "de la", "de la soupe."),
      gap("Je ne mange pas ___ viande. (de/du)", "de", "Nach Verneinung: de."),
      gap("Il y a beaucoup ___ monde. (de/du)", "de", "beaucoup de."),
      mc("Welcher Satz ist richtig?", ["Je bois eau.", "Je bois de l'eau.", "Je bois l'eau.", "Je bois des eau."], 1, "Mengen brauchen den Teilungsartikel."),
      mc("Wie bestellt man höflich?", ["Donnez-moi du café !", "Je voudrais un café, s'il vous plaît.", "Café !", "Je prends café."], 1, "Je voudrais + s'il vous plaît."),
      ord(["Je", "voudrais", "de", "l'eau", ",", "s'il", "vous", "plaît", "."], "Je voudrais de l'eau , s'il vous plaît .", "Höfliche Bestellung."),
      mat([["le pain", "Brot"], ["le fromage", "Käse"], ["la viande", "Fleisch"], ["l'addition", "Rechnung"], ["Bon appétit !", "Guten Appetit!"]])
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gn("Je ___ une salade. (möchte, höflich)", "voudrais", "je voudrais."),
      gn("Un verre ___ vin. (von)", "de", "un verre de vin."),
      mc("Wie sagt man „viele Leute“?", ["beaucoup de monde", "beaucoup du monde", "beaucoup des monde"], 0, "Nach beaucoup steht de ohne Artikel."),
      mc("Was ist *l'entrée*?", ["der Hauptgang", "die Vorspeise", "der Eingang des Restaurants"], 1, "l'entrée = Vorspeise."),
      mc("Was bekommt man bei *un café*?", ["einen Filterkaffee", "einen Espresso", "einen Milchkaffee"], 1, "un café = Espresso."),
      ord(["L'addition,", "s'il", "vous", "plaît."], "L'addition, s'il vous plaît.")
    ])
  ]
});

D.add({ id: "a1-wohnen", lv: "A1", t: ["Wohnen, Wetter und il y a", "Le logement et la météo"], s: ["Zimmer, Möbel, Wohnung beschreiben, Wetter, Jahreszeiten.", "Pièces, meubles, temps qu'il fait."], k: "wohnen wohnung zimmer moebel wetter jahreszeiten logement meteo il fait chambre cuisine saison pleuvoir",
  b: [
    D.story("La chambre d'Oratio", [
      ["Après le dîner, Oratio monte l'escalier en bois. Chaque marche **craque**. Dans sa chambre, il ouvre sa valise et sort ses affaires : trois chemises, un pantalon, des chaussettes et son fer à souder.", "Nach dem Abendessen steigt Oratio die Holztreppe hinauf. Jede Stufe knarrt. In seinem Zimmer öffnet er seinen Koffer und holt seine Sachen heraus: drei Hemden, eine Hose, Socken und seinen Lötkolben."],
      ["Oratio dort chez Odile, dans une petite **chambre** au deuxième étage. Il y a **un lit**, **une armoire**, **un bureau** et **une fenêtre** qui donne sur la cour. La **salle de bains** est au bout du couloir. Il n'y a pas d'**ascenseur**, mais il y a un escalier en bois qui craque.", "Oratio schläft bei Odile in einem kleinen Zimmer im zweiten Stock. Es gibt ein Bett, einen Schrank, einen Schreibtisch und ein Fenster zum Hof. Das Bad ist am Ende des Flurs. Es gibt keinen Aufzug, aber eine knarrende Holztreppe."],
      ["Sur le bureau, il y a **une lampe**, **un verre d'eau** et **un petit miroir**. Oratio **range** ses affaires dans l'armoire. Il ouvre la fenêtre : dans la cour, il y a **un vieux vélo** et **des pots de fleurs**. L'air est frais.", "Auf dem Schreibtisch stehen eine Lampe, ein Glas Wasser und ein kleiner Spiegel. Oratio räumt seine Sachen in den Schrank. Er öffnet das Fenster: Im Hof stehen ein altes Fahrrad und Blumentöpfe. Die Luft ist frisch."],
      ["Cette nuit-là, il n'arrive pas à dormir. Il pense à la lettre, à la clé, au toit. Vers minuit, il entend un **bruit** dans la cour. Il va à la fenêtre. En bas, une **ombre** regarde la maison. Puis elle part très vite. « Qui est-ce ? » murmure Oratio.", "In dieser Nacht kann er nicht schlafen. Er denkt an den Brief, den Schlüssel, das Dach. Gegen Mitternacht hört er ein Geräusch im Hof. Er geht zum Fenster. Unten schaut ein Schatten das Haus an. Dann verschwindet er sehr schnell. „Wer ist das?“, murmelt Oratio."],
      ["Il ferme la fenêtre, tire le rideau et regarde longtemps la cour par un petit trou. L'ombre n'est plus là. Mais sur le vieux vélo, il y a **un papier**. Oratio hésite. Il descend en silence, **pieds nus**, pour le prendre.", "Er schließt das Fenster, zieht den Vorhang zu und schaut lange durch einen kleinen Spalt in den Hof. Der Schatten ist nicht mehr da. Aber auf dem alten Fahrrad liegt ein Papier. Oratio zögert. Er geht leise barfuß hinunter, um es zu holen."]
    ], "→ Le lendemain matin, quelqu'un frappe à la porte."),
    p("Mit *il y a* (es gibt) und den Verben *avoir* und *être* beschreibt man Wohnung und Umgebung."),
    voc("Le logement", [
      ["l'appartement (m.)", "Wohnung"], ["la maison", "Haus"], ["la chambre", "Schlafzimmer"], ["le salon", "Wohnzimmer"], ["la cuisine", "Küche"],
      ["la salle de bains", "Badezimmer"], ["les toilettes (f.)", "Toilette"], ["le balcon", "Balkon"], ["le jardin", "Garten"], ["le garage", "Garage"],
      ["le lit", "Bett"], ["l'armoire (f.)", "Schrank"], ["le canapé", "Sofa"], ["la table / la chaise", "Tisch / Stuhl"], ["le frigo", "Kühlschrank"]
    ]),
    ex([
      ["J'habite dans un appartement au deuxième étage.", "Ich wohne in einer Wohnung im zweiten Stock.", "Der Erdgeschoss heißt **rez-de-chaussée**; **le premier étage** ist der 1. Stock (in Deutschland: 2. Stock)."],
      ["Il y a trois pièces et un balcon.", "Es gibt drei Zimmer und einen Balkon."],
      ["Le loyer est de 800 euros par mois.", "Die Miete beträgt 800 Euro im Monat."]
    ]),
    h("Das Wetter (la météo)"),
    p("Wetter wird meist mit **il fait** (es macht) gesagt, nicht mit être: *Il fait beau.* Regen und Schnee sind Verben: *Il pleut. Il neige.*"),
    tb(["Französisch", "Deutsch"], [
      ["Il fait beau.", "Es ist schönes Wetter."], ["Il fait mauvais.", "Es ist schlechtes Wetter."], ["Il fait chaud / froid.", "Es ist warm / kalt."],
      ["Il fait 20 degrés.", "Es sind 20 Grad."], ["Il pleut.", "Es regnet."], ["Il neige.", "Es schneit."], ["Il y a du vent / du soleil / des nuages.", "Es ist windig / sonnig / bewölkt."],
      ["Il y a de l'orage.", "Es gewittert."]
    ]),
    voc("Les saisons", [["le printemps", "Frühling"], ["l'été (m.)", "Sommer"], ["l'automne (m.)", "Herbst"], ["l'hiver (m.)", "Winter"]]),
    tip("Jahreszeiten: **en** été, en automne, en hiver – aber **au** printemps."),
    dlg("Quel temps fait-il ?", [
      ["A", "Il fait beau aujourd'hui ?", "Ist heute schönes Wetter?"],
      ["B", "Oui, il y a du soleil, mais il fait un peu froid.", "Ja, es ist sonnig, aber ein bisschen kalt."],
      ["A", "Et demain ?", "Und morgen?"],
      ["B", "Demain, il va pleuvoir.", "Morgen wird es regnen."]
    ]),
    D.krass([
      ["**Étage** zählt anders: **le rez-de-chaussée** (Erdgeschoss) = Etage 0, **le premier étage** = ein Stock höher. In Frankreich ist das *premier étage* also unser **1. Obergeschoss**.", "*rez-de-chaussée* = niveau 0."],
      ["**Eine Wohnung mit 3 Zimmern** heißt *un F3* oder *un trois-pièces*: Dazu zählen auch **Wohnzimmer** (*séjour*) – nicht aber Küche und Bad. Aufpassen bei Anzeigen!", "*F3* : cuisine et salle de bains ne comptent pas."],
      ["**La salle de bains** (Bad) und **les toilettes** (WC) sind in einer französischen Wohnung oft **zwei getrennte Räume**. Wer „Wo ist das Bad?“ fragt und das WC sucht, wird verwirrt!", "*salle de bains* ≠ *toilettes*."]
    ]),
    D.tief(["Vertiefung: Wohnung und Möbel", "Approfondissement : le logement"], [
      ["**Räume:** *l'entrée, le salon / le séjour, la cuisine, la chambre, la salle de bains, les toilettes, le couloir, le balcon, la cave, le grenier*.", "**Pièces** : *salon, cuisine, chambre…*"],
      ["**Möbel:** *le lit, l'armoire, la table, la chaise, le canapé, le fauteuil, le bureau, l'étagère, la lampe, le tapis*.", "**Meubles**."],
      ["**Lage:** *Il y a …* (es gibt), *C'est au deuxième étage*, *La chambre donne sur la cour* (geht zum Hof). *Il y a / Il n'y a pas de …* (mit **de** nach Verneinung).", "*il y a un lit*, *il n'y a pas d'ascenseur*."],
      ["**Miete:** *le loyer* (Miete), *les charges* (Nebenkosten), *le propriétaire* (Vermieter), *le locataire* (Mieter), *un appartement meublé* (möbliert).", "**Location** : *le loyer, les charges*."]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("La chambre est au rez-de-chaussée.", false, "Au deuxième étage."),
      tf("Il y a un ascenseur dans la maison.", false, "Il n'y a pas d'ascenseur."),
      tf("Oratio voit une ombre dans la cour.", true, "Une ombre regarde la maison.")
    ]),
    xg("Übung 1 – Wohnen und Wetter", "Exercice 1 – Logement et météo", [
      mc("Wie sagt man „Es regnet“?", ["Il est pluie.", "Il pleut.", "Il fait pluie.", "Il y a pluie."], 1, "pleuvoir → il pleut."),
      mc("*Il fait chaud* bedeutet …", ["Es ist warm.", "Es ist nass.", "Es ist dunkel.", "Es schneit."], 0, "chaud = warm/heiß."),
      mc("Welche Jahreszeit steht mit *au*?", ["été", "automne", "printemps", "hiver"], 2, "au printemps; en été/automne/hiver."),
      gap("Dans la ___ , il y a un lit. (Schlafzimmer)", "chambre", "la chambre."),
      gap("Nous mangeons dans la ___ . (Küche)", "cuisine", "la cuisine."),
      gap("Il y ___ un jardin. (a)", "a", "il y a."),
      ord(["Il", "fait", "froid", "en", "hiver", "."], "Il fait froid en hiver .", "Wetter mit il fait."),
      mat([["la cuisine", "Küche"], ["le salon", "Wohnzimmer"], ["le balcon", "Balkon"], ["le lit", "Bett"], ["le loyer", "Miete"]])
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gc("Il n'y a pas ___ ascenseur.", "d'", "il n'y a pas d'ascenseur."),
      gn("Je dors dans ma ___. (Zimmer zum Schlafen)", "chambre", "la chambre."),
      mc("Welche Etage ist *le premier étage*?", ["Erdgeschoss", "1. Obergeschoss", "2. Obergeschoss"], 1, "1. Stock."),
      mc("Was ist *un F3*?", ["3 Schlafzimmer", "Wohnung mit 3 Wohnräumen", "3. Stock"], 1, "F3 = 3 pièces."),
      mc("Wo ist le WC?", ["dans la salle de bains", "dans les toilettes", "dans la cuisine"], 1, "les toilettes."),
      ord(["La", "chambre", "donne", "sur", "la", "cour."], "La chambre donne sur la cour.")
    ])
  ]
});

D.add({ id: "a1-zukunft", lv: "A1", t: ["Futur proche und passé récent", "Le futur proche et le passé récent"], s: ["aller + Infinitiv (bald) und venir de + Infinitiv (gerade eben).", "Parler du futur et du passé immédiat."], k: "futur proche aller infinitiv passe recent venir de zukunft gerade eben bald demain",
  b: [
    D.story("Demain, on va monter", [
      ["Le matin, il y a du soleil dans la cuisine. Oratio **va** boire son café, **va** manger du pain et **va** lire le journal. Mais il ne lit rien : il pense au papier de la veille.", "Am Morgen scheint die Sonne in die Küche. Oratio wird seinen Kaffee trinken, Brot essen und die Zeitung lesen. Aber er liest nichts: Er denkt an den Zettel vom Vorabend."],
      ["Au petit déjeuner, tout le monde est fatigué. « Demain, **on va monter** sur le toit avec la clé, dit Oratio. Aujourd'hui, **je vais regarder** la radio. » Hugo bâille : « Moi, **je vais dormir**. » Lena rit : « Tu **vas** aider, Hugo ! »", "Beim Frühstück sind alle müde. „Morgen steigen wir mit dem Schlüssel aufs Dach“, sagt Oratio. „Heute schaue ich mir das Radio an.“ Hugo gähnt: „Ich werde schlafen.“ Lena lacht: „Du wirst helfen, Hugo!“"],
      ["Il le montre à Lena : « **Je vais** te lire ce mot. Il dit : « Ne vendez pas. » – Qui l'a écrit ? – **Je vais** demander à Odile. » Odile lit le papier et devient pâle. « **Je ne vais pas** vous répondre tout de suite, dit-elle. **Je vais** réfléchir. »", "Er zeigt ihn Lena: „Ich lese dir diesen Zettel vor. Er sagt: ‚Verkauft nicht.‘“ – „Wer hat ihn geschrieben?“ – „Ich werde Odile fragen.“ Odile liest den Zettel und wird blass. „Ich werde nicht gleich antworten“, sagt sie. „Ich werde nachdenken.“"],
      ["On frappe à la porte. Un homme en costume gris entre sans attendre : « Bonjour, madame Odile. Je suis **M. Garnier**. **Je vais acheter** votre maison, vous le savez. Je reviens le huit décembre. **Vous allez signer**. » Odile le regarde, sans sourire : « **Nous allons voir**, monsieur. »", "Es klopft an der Tür. Ein Mann im grauen Anzug tritt ein, ohne zu warten: „Guten Tag, Madame Odile. Ich bin Monsieur Garnier. Ich werde Ihr Haus kaufen, das wissen Sie. Ich komme am achten Dezember wieder. Sie werden unterschreiben.“ Odile sieht ihn ohne zu lächeln an: „Das werden wir sehen, Monsieur.“"],
      ["Quand M. Garnier part, Hugo ferme la porte à clé. « Il **va revenir**, c'est sûr. – Oui, mais nous, **nous allons gagner** du temps, dit Oratio. **Demain**, la traboule. Après-demain, la radio. Et le huit décembre, on verra ! » Odile sourit pour la première fois.", "Als Monsieur Garnier geht, schließt Hugo die Tür ab. „Er wird wiederkommen, ganz sicher.“ – „Ja, aber wir werden Zeit gewinnen“, sagt Oratio. „Morgen die Traboule. Übermorgen das Radio. Und am achten Dezember sehen wir weiter!“ Odile lächelt zum ersten Mal."]
    ], "→ Garnier part. Mais il regarde la radio une seconde de trop."),
    p("Mit zwei einfachen Konstruktionen sprichst du über Zukunft und jüngste Vergangenheit, ohne neue Zeitformen zu lernen – nur mit **aller** und **venir** + Infinitiv."),
    h("Futur proche: aller + Infinitiv"),
    p("Bedeutung: „etwas werden / gleich tun“. Das ist die Alltags-Zukunft im Französischen."),
    tb(["", "aller (gehen) + manger"], [
      ["je", "je vais manger"], ["tu", "tu vas manger"], ["il / elle / on", "il va manger"],
      ["nous", "nous allons manger"], ["vous", "vous allez manger"], ["ils / elles", "ils vont manger"]
    ]),
    ex([
      ["Demain, je vais travailler à la maison.", "Morgen werde ich zu Hause arbeiten."],
      ["Nous allons partir en vacances en août.", "Wir werden im August in den Urlaub fahren."],
      ["Il ne va pas venir.", "Er wird nicht kommen.", "Verneinung: ne … pas um **aller**."]
    ]),
    h("Passé récent: venir de + Infinitiv"),
    p("Bedeutung: „gerade eben etwas getan haben“."),
    tb(["", "venir (kommen) + de + finir"], [
      ["je", "je viens de finir"], ["tu", "tu viens de finir"], ["il / elle / on", "il vient de finir"],
      ["nous", "nous venons de finir"], ["vous", "vous venez de finir"], ["ils / elles", "ils viennent de finir"]
    ]),
    ex([
      ["Je viens de manger.", "Ich habe gerade gegessen."],
      ["Elle vient d'arriver.", "Sie ist gerade angekommen."],
      ["Nous venons de recevoir ton message.", "Wir haben gerade deine Nachricht bekommen."]
    ]),
    voc("Zeitangaben", [
      ["demain / après-demain", "morgen / übermorgen"], ["bientôt", "bald"], ["tout à l'heure", "gleich / vorhin"], ["la semaine prochaine", "nächste Woche"],
      ["le mois prochain", "nächsten Monat"], ["l'année prochaine", "nächstes Jahr"], ["hier", "gestern"], ["il y a deux jours", "vor zwei Tagen"]
    ]),
    dlg("Projets", [
      ["A", "Qu'est-ce que tu vas faire ce week-end ?", "Was wirst du dieses Wochenende machen?"],
      ["B", "Je vais rendre visite à mes parents. Et toi ?", "Ich werde meine Eltern besuchen. Und du?"],
      ["A", "Moi, je viens de réserver un billet de train pour Paris.", "Ich habe gerade eine Fahrkarte nach Paris gebucht."]
    ]),
    D.krass([
      ["Das **futur proche** (*aller + Infinitiv*) ersetzt im gesprochenen Französisch fast immer das Futur: *Je vais manger.* = ich werde essen / ich esse gleich. Es ist das Standard-Futur für Alltagspläne.", "*Je vais manger* : futur le plus courant à l'oral."],
      ["Im Französischen gibt es **kein „werden“** wie im Deutschen: Statt *werden + Infinitiv* sagt man *aller + Infinitiv* – wörtlich „gehen“: *Je vais manger* = „Ich gehe essen“ = Ich werde essen.", "Pas de « werden » : on utilise *aller + infinitif*."],
      ["**Demain, après-demain, la semaine prochaine, dans deux jours** – Zeitangaben für die Zukunft. *Dans* (+ Zeitraum) heißt „in“ (zeitlich): *dans deux jours* = in zwei Tagen.", "*dans deux jours* = in zwei Tagen."]
    ]),
    D.tief(["Vertiefung: Futur proche und Pläne", "Approfondissement : futur proche et projets"], [
      ["**Bildung:** *aller* (konjugiert) + **Infinitiv**: *je vais, tu vas, il va, nous allons, vous allez, ils vont* + *manger, partir, voir*.", "**Formation** : *aller* conjugué + infinitif."],
      ["**Verneinung:** *Je ne vais pas partir.* – Das *ne … pas* steht um **aller**, nicht um den Infinitiv.", "*Je ne vais pas partir.*"],
      ["**Zeitwörter:** *demain, ce soir, bientôt, tout à l'heure, la semaine prochaine, le mois prochain, dans un an*.", "**Marqueurs** : *demain, bientôt, tout à l'heure*."],
      ["**Futur proche vs. Présent:** *Je pars demain.* (fester Plan, Präsens genügt) – *Je vais partir demain.* (Absicht, etwas offener). Beides ist oft möglich.", "*Je pars demain* / *Je vais partir demain*."]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Hugo va aider.", true, "Lena : « Tu vas aider ! »"),
      tf("Garnier veut acheter la maison.", true, "Je vais acheter votre maison."),
      tf("Odile va signer tout de suite.", false, "Nous allons voir, monsieur.")
    ]),
    xg("Übung 1 – Zukunft und Vergangenheit", "Exercice 1 – Futur proche, passé récent", [
      gap("Demain, je ___ travailler. (aller)", "vais", "je vais travailler."),
      gap("Nous ___ partir. (aller)", "allons", "nous allons."),
      gap("Elle ___ de finir. (venir)", "vient", "elle vient de finir."),
      gap("Ils ___ d'arriver. (venir)", "viennent", "ils viennent d'arriver."),
      mc("*Je viens de manger* bedeutet …", ["Ich werde essen.", "Ich habe gerade gegessen.", "Ich esse nie.", "Ich muss essen."], 1, "venir de = gerade eben."),
      mc("Welcher Satz ist die Zukunft?", ["Je viens de partir.", "Je vais partir.", "Je pars toujours.", "Je suis parti."], 1, "aller + Infinitiv."),
      ord(["Elle", "ne", "va", "pas", "venir", "."], "Elle ne va pas venir .", "ne … pas um aller."),
      mat([["demain", "morgen"], ["hier", "gestern"], ["bientôt", "bald"], ["la semaine prochaine", "nächste Woche"], ["tout à l'heure", "gleich"]])
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gn("aller → Demain, je ___ travailler. (je)", "vais", "je vais."),
      gn("aller → Nous ___ visiter la ville. (nous)", "allons", "nous allons."),
      gn("aller → Ils ___ arriver. (ils)", "vont", "ils vont."),
      mc("Wo steht *pas* im futur proche?", ["Je ne vais pas partir.", "Je vais ne pas partir.", "Je ne pas vais partir."], 0, "um aller."),
      mc("Was heißt *dans deux jours*?", ["vor zwei Tagen", "in zwei Tagen", "seit zwei Tagen"], 1, "dans = in (zeitlich)."),
      ord(["On", "va", "monter", "sur", "le", "toit."], "On va monter sur le toit.")
    ])
  ]
});

D.add({ id: "a1-einkaufen", lv: "A1", t: ["Einkaufen, Preise und Geld", "Faire les courses et les prix"], s: ["Preise nennen, combien, ce / cet / cette, im Geschäft.", "Demander le prix, démonstratifs."], k: "einkaufen preise geld euro combien ca coute ce cet cette ces demonstrativ geschaeft magasin acheter prix",
  b: [
    D.story("Au marché de la Croix-Rousse", [
      ["Le marché est **très** grand et très bruyant. Les vendeurs crient : « Des fraises ! Des belles tomates ! Un euro, un euro ! » Hugo court entre les stands. Oratio le suit en riant : « **Doucement** ! Tu vas tomber ! »", "Der Markt ist sehr groß und sehr laut. Die Verkäufer rufen: „Erdbeeren! Schöne Tomaten! Einen Euro, einen Euro!“ Hugo rennt zwischen den Ständen hindurch. Oratio folgt ihm lachend: „Langsam! Du fällst noch hin!“"],
      ["Le matin, Oratio et Hugo vont au **marché** de la Croix-Rousse. Il y a des fruits, des légumes, du fromage, du pain, des fleurs. « **Combien coûtent** les pommes ? demande Oratio. – **Trois euros** le kilo, monsieur. – Alors **un kilo**, s'il vous plaît. » Il paie avec un billet de dix euros et reçoit sa **monnaie**.", "Am Morgen gehen Oratio und Hugo zum Markt der Croix-Rousse. Es gibt Obst, Gemüse, Käse, Brot, Blumen. „Wie viel kosten die Äpfel?“, fragt Oratio. – „Drei Euro das Kilo, Monsieur.“ – „Dann ein Kilo, bitte.“ Er bezahlt mit einem Zehn-Euro-Schein und bekommt sein Wechselgeld."],
      ["Oratio achète **du pain**, **du fromage** et **une bouteille de lait**. « **C'est tout** ? demande la vendeuse. – Oui, **ce sera tout**, merci. – **Ça fait** huit euros cinquante. » Il paie avec un billet de dix euros. « **Bonne journée**, monsieur ! »", "Oratio kauft Brot, Käse und eine Flasche Milch. „Ist das alles?“, fragt die Verkäuferin. – „Ja, das ist alles, danke.“ – „Das macht acht Euro fünfzig.“ Er zahlt mit einem Zehn-Euro-Schein. „Schönen Tag noch, mein Herr!“"],
      ["Un jeune homme sympa vend des fromages. « Salut ! Moi, c'est **Karim**. Vous cherchez quelque chose ? » Oratio lui montre le dessin de la pièce manquante. Karim fronce les sourcils : « Ça, c'est un **condensateur** de radio ancienne. Je travaille au labo de l'université. Je peux vous aider ! »", "Ein netter junger Mann verkauft Käse. „Hallo! Ich bin Karim. Suchen Sie etwas?“ Oratio zeigt ihm die Zeichnung des fehlenden Teils. Karim runzelt die Stirn: „Das ist ein Kondensator eines alten Radios. Ich arbeite im Labor der Universität. Ich kann Ihnen helfen!“"],
      ["Karim sort son téléphone : « Donne-moi ton numéro, je t'appelle ce soir. Je vais **montrer** le dessin à mon professeur. » Oratio écrit son numéro sur un papier. Karim le met dans sa poche et sourit : « À **ce soir** ! Et prends des pommes, elles sont bonnes. »", "Karim holt sein Handy heraus: „Gib mir deine Nummer, ich rufe dich heute Abend an. Ich zeige die Zeichnung meinem Professor.“ Oratio schreibt seine Nummer auf einen Zettel. Karim steckt ihn ein und lächelt: „Bis heute Abend! Und nimm Äpfel mit, sie sind gut.“"]
    ], "→ Karim connaît quelqu'un qui sait où chercher."),
    p("Beim Einkaufen brauchst du Zahlen (Lektion 3), den Satz *Combien ça coûte ?* und die Demonstrativbegleiter „dieser, diese, dieses“."),
    h("Demonstrativbegleiter"),
    tb(["", "Singular", "Plural"], [
      ["männlich", "ce livre · **cet** homme (vor Vokal)", "ces livres"],
      ["weiblich", "cette robe", "ces robes"]
    ]),
    p("Soll „dieser hier / dort“ unterschieden werden, hängt man **-ci** (hier) oder **-là** (dort) an: *ce pull-ci, ce pull-là*."),
    h("Preise"),
    ex([
      ["Combien ça coûte ? – Ça coûte douze euros cinquante.", "Wie viel kostet das? – Es kostet 12,50 €."],
      ["C'est combien ?", "Wie viel ist das?"],
      ["C'est trop cher.", "Das ist zu teuer."],
      ["Vous acceptez les cartes ?", "Akzeptieren Sie Karten?"],
      ["Je paie en espèces / par carte.", "Ich zahle bar / mit Karte."]
    ]),
    voc("Au magasin", [
      ["acheter", "kaufen"], ["vendre", "verkaufen"], ["payer", "bezahlen"], ["le prix", "Preis"], ["moins cher / plus cher", "billiger / teurer"], ["la taille", "Größe (Kleidung)"],
      ["la pointure", "Schuhgröße"], ["essayer", "anprobieren"], ["le sac", "Tüte / Tasche"], ["la caisse", "Kasse"], ["le ticket / le reçu", "Kassenbon"], ["en solde", "im Angebot / Schlussverkauf"],
      ["la boulangerie", "Bäckerei"], ["la pharmacie", "Apotheke"], ["le supermarché", "Supermarkt"], ["le marché", "Markt"]
    ]),
    dlg("À la boulangerie", [
      ["Vendeuse", "Bonjour monsieur, qu'est-ce que je vous sers ?", "Guten Tag, was darf es sein?"],
      ["Client", "Une baguette et deux croissants, s'il vous plaît.", "Ein Baguette und zwei Croissants, bitte."],
      ["Vendeuse", "Voilà. Ça fait trois euros dix.", "Bitte sehr. Das macht 3,10 €."],
      ["Client", "Voici cinq euros.", "Hier sind fünf Euro."],
      ["Vendeuse", "Et voilà votre monnaie. Bonne journée !", "Und hier Ihr Wechselgeld. Schönen Tag!"]
    ]),
    D.krass([
      ["Die **Croix-Rousse** ist das Viertel der Seidenweber (*les canuts*). Der Markt am Boulevard ist einer der größten und schönsten von Lyon, jeden Morgen außer Montag.", "*La Croix-Rousse* : quartier des canuts, marché célèbre."],
      ["**Frankreich hat eine Brot-Ritual:** Man kauft jeden Tag frisches Brot – *une baguette* kostet in der Regel zwischen **1 und 1,50 €**. *Une baguette tradition* ist besser (ohne Zusatzstoffe).", "*la baguette* : achat quotidien."],
      ["**Un kilo** und **une livre** (500 g) sind übliche Mengen. Beim Käse sagt man oft *un morceau* (Stück) oder *une tranche* (Scheibe): *Je voudrais un morceau de comté.*", "Quantités : *un morceau de comté*."]
    ]),
    D.tief(["Vertiefung: Einkaufen und bezahlen", "Approfondissement : faire les courses"], [
      ["**Fragen:** *Combien ça coûte ?* / *C'est combien ?* (wie viel), *Vous avez … ?* (haben Sie …?), *Je cherche …* (ich suche), *Vous faites des réductions ?*", "**Questions** : *C'est combien ?*, *Vous avez… ?*"],
      ["**Zahlen und Preise:** *deux euros cinquante* (2,50 €), *dix-neuf euros quatre-vingt-dix* (19,90 €). Man liest den Preis wie zwei Zahlen: *euros* + *centimes*.", "**Prix** : *deux euros cinquante*."],
      ["**Bezahlen:** *Je paie par carte / en espèces.* *Je peux payer avec ma carte ?* *Voici la monnaie.* *Gardez la monnaie* (Stimmt so). *Le ticket de caisse* (Kassenbon).", "**Payer** : *par carte / en espèces*."],
      ["**Läden:** *la boulangerie* (Brot), *la pâtisserie* (Kuchen), *la boucherie* (Fleisch), *la charcuterie* (Wurst), *la pharmacie*, *le supermarché*, *le marché*, *la librairie* (Buchhandlung!, nicht Bibliothek).", "**Magasins** : *librairie* ≠ Bibliothek (*bibliothèque*)."]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Les pommes coûtent trois euros le kilo.", true, "Trois euros le kilo."),
      tf("Karim est vendeur de fromages et travaille au labo.", true, "Il vend des fromages et travaille au labo."),
      tf("Oratio achète deux kilos de pommes.", false, "Un kilo.")
    ]),
    xg("Übung 1 – Einkaufen", "Exercice 1 – Les courses", [
      gap("___ robe est belle. (diese)", "Cette", "cette robe."),
      gap("___ homme est grand. (dieser, vor Vokal)", "Cet", "cet homme."),
      gap("___ livres sont chers. (diese, Plural)", "Ces", "ces livres."),
      mc("Wie fragt man nach dem Preis?", ["Combien ça coûte ?", "Comment ça va ?", "Où est-ce que c'est ?", "Quand ça ouvre ?"], 0, "Combien ça coûte ?"),
      mc("*C'est trop cher* bedeutet …", ["Es ist zu billig.", "Es ist zu teuer.", "Es ist zu groß.", "Es ist zu klein."], 1, "trop cher = zu teuer."),
      mc("Wo kauft man Brot?", ["à la pharmacie", "à la boulangerie", "à la poste", "à la banque"], 1, "boulangerie = Bäckerei."),
      ord(["Je", "voudrais", "ce", "pull", "-ci", "."], "Je voudrais ce pull -ci .", "ce pull-ci = dieser Pullover hier."),
      mat([["la caisse", "Kasse"], ["le prix", "Preis"], ["acheter", "kaufen"], ["payer", "bezahlen"], ["la pharmacie", "Apotheke"]])
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gn("Je ___ un kilo de pommes. (möchte, höflich)", "voudrais", "je voudrais."),
      mc("Was heißt *C'est combien ?*", ["Wie geht's?", "Wie viel kostet das?", "Wo ist das?"], 1, "C'est combien = Wie viel?"),
      mc("2,50 € liest man …", ["deux euros cinquante", "deux cinquante euros", "deux et cinquante"], 0, "deux euros cinquante."),
      mc("Wo kauft man Bücher?", ["à la bibliothèque", "à la librairie", "à la boucherie"], 1, "la librairie."),
      gn("Je paie ___ carte. (mit Karte)", "par", "par carte."),
      ord(["Combien", "coûtent", "les", "pommes", "?"], "Combien coûtent les pommes ?")
    ])
  ]
});
})();
