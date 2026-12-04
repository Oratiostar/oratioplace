// Französischkurs B2 – Lektionen.
(function(){
var D = FZ, p = D.p, h = D.h, tip = D.tip, warn = D.warn, ul = D.ul, tb = D.tb, ex = D.ex, voc = D.voc, dlg = D.dlg, mc = D.mc, gap = D.gap, ord = D.ord, mat = D.mat, xg = D.xg, tf = D.tf, gn = D.gn, gc = D.gc;

D.add({ id: "b2-subj2", lv: "B2", t: ["Subjonctif passé und Feinheiten", "Le subjonctif passé et les nuances"], s: ["Vorzeitigkeit im subjonctif; Indikativ oder subjonctif?", "Indicatif ou subjonctif ?"], k: "subjonctif passe que j'aie fini que je sois parti indikativ oder subjonctif apres que",
  b: [
    D.story("Noël à Lyon", [
      ["Le train de Munich a deux heures de retard à cause de la neige. Oratio regarde les flocons par la fenêtre et pense : « Pourvu qu'ils **attendent** ! » Il a écrit à Lena : « Il se peut que j'**arrive** après minuit. » Elle a répondu : « Je **resterai** réveillée. »", "Der Zug aus München hat wegen des Schnees zwei Stunden Verspätung. Oratio sieht die Flocken am Fenster und denkt: „Hoffentlich warten sie!“ Er hat Lena geschrieben: „Möglicherweise komme ich nach Mitternacht an.“ Sie hat geantwortet: „Ich bleibe wach.“"],
      ["Décembre. Oratio revient à Lyon, bien qu'il **ait** beaucoup de travail à Munich. Odile exige qu'il **reste** jusqu'au Nouvel An. Lena souhaite qu'ils **fassent** le marché de Noël ensemble. Hugo craint que la neige **empêche** le train. « Pourvu qu'il **arrive** à l'heure ! » dit-elle.", "Dezember. Oratio kommt nach Lyon zurück, obwohl er in München viel Arbeit hat. Odile verlangt, dass er bis Neujahr bleibt. Lena wünscht sich, dass sie gemeinsam auf den Weihnachtsmarkt gehen. Hugo befürchtet, dass der Schnee den Zug aufhält. „Hoffentlich kommt er pünktlich an!“, sagt sie."],
      ["À la gare, Hugo a préparé une pancarte : « **BIENVENUE** À LYON ». Karim tient un thermos de vin chaud. Lena **a peur que** le train **ne soit** annulé. « Ça m'étonnerait, dit Garnier. Il faut qu'on **soit** patients. » Odile tricote, comme toujours, sans lever les yeux.", "Am Bahnhof hat Hugo ein Schild vorbereitet: „WILLKOMMEN IN LYON“. Karim hält eine Thermoskanne Glühwein. Lena hat Angst, dass der Zug ausfällt. „Das würde mich wundern“, sagt Garnier. „Wir müssen geduldig sein.“ Odile strickt, wie immer, ohne aufzusehen."],
      ["À la gare, Oratio descend. Il est surpris qu'on **l'attende** : Odile, Lena, Karim, Hugo, même Garnier. « Je ne pensais pas que vous **veniez** tous ! – Il est normal que nous **soyons** là », répond Odile. « Il vaut mieux que tu **saches** que tu as une famille ici. »", "Am Bahnhof steigt Oratio aus. Er ist überrascht, dass man ihn erwartet: Odile, Lena, Karim, Hugo, sogar Garnier. „Ich hätte nicht gedacht, dass ihr alle kommt!“ – „Es ist normal, dass wir da sind“, antwortet Odile. „Es ist besser, dass du weißt, dass du hier eine Familie hast.“"],
      ["Sur le chemin du retour, la ville brille de mille lumières. Oratio n'en croit pas ses yeux : des sapins, des guirlandes, des vitrines pleines de jouets. « Je voudrais que ce moment **dure** toute la vie », dit-il tout bas. Lena lui prend le bras : « Il faudra qu'on **en profite**, alors. »", "Auf dem Heimweg strahlt die Stadt in tausend Lichtern. Oratio traut seinen Augen nicht: Tannenbäume, Girlanden, Schaufenster voller Spielzeug. „Ich wünschte, dieser Moment würde ein Leben lang dauern“, sagt er ganz leise. Lena nimmt seinen Arm: „Dann müssen wir ihn genießen.“"]
    ], "→ Sur le marché, Oratio achète un petit cadeau."),
    p("Der **subjonctif passé** (avoir/être im subjonctif + Partizip) drückt aus, dass die Handlung **vor** der Haupthandlung abgeschlossen ist."),
    ex([
      ["Je suis content que tu aies réussi.", "Ich freue mich, dass du bestanden hast."],
      ["Bien qu'il soit parti tôt, il est arrivé en retard.", "Obwohl er früh losgefahren ist, kam er zu spät."],
      ["Il faut que tu aies fini avant midi.", "Du musst bis Mittag fertig sein."],
      ["J'ai peur qu'elle ne soit tombée.", "Ich fürchte, sie ist gestürzt."]
    ]),
    h("Indikativ oder subjonctif?"),
    tb(["Ausdruck", "Modus", "Beispiel"], [
      ["après que", "Indikativ", "Après qu'il est parti, j'ai ri."],
      ["avant que", "subjonctif", "Avant qu'il parte, parle-lui."],
      ["parce que, puisque", "Indikativ", "Je reste parce qu'il pleut."],
      ["pour que, afin que", "subjonctif", "Je parle fort pour que tu entendes."],
      ["je pense que", "Indikativ", "Je pense qu'il viendra."],
      ["je ne pense pas que", "subjonctif", "Je ne pense pas qu'il vienne."],
      ["il semble que / il me semble que", "subjonctif / Indikativ", "Il semble qu'il soit tard. · Il me semble qu'il est tard."],
      ["le seul / le premier / le meilleur que", "subjonctif", "C'est le meilleur film que j'aie vu."]
    ]),
    warn("**après que** steht – trotz häufiger Fehler auch bei Franzosen – korrekt mit dem **Indikativ**."),
    tip("Der subjonctif imparfait (qu'il fût) existiert nur noch in sehr gehobener Schrift. Im Alltag und in Prüfungen genügen subjonctif présent und passé."),
    D.krass([
      ["**Gefühle lösen den Subjonctif aus:** *Je suis content que tu viennes. Il est triste qu'elle parte.* Im Deutschen reicht der Indikativ – im Französischen nicht.", "Sentiment → subjonctif."],
      ["**Il est normal / important / possible / dommage que** + Subj. Aber: **Il est sûr / vrai / probable que** + Indikativ (sichere Aussagen).", "*il est probable que* + indicatif"],
      ["**Pourvu que** ist ein reiner Wunsch: *Pourvu qu'il fasse beau !* (Hoffentlich ist das Wetter schön!). Wörtlich: „vorausgesetzt, dass“.", "*Pourvu que* = Hoffentlich !"]
    ]),
    D.tief(["Vertiefung: Subjonctif II", "Approfondissement : subjonctif avancé"], [
      ["**Subjonctif passé:** *Je suis content que tu sois venu.* (avoir/être im Subjonctif + Partizip) – für Vorzeitigkeit.", "**Subjonctif passé**"],
      ["**Nach Superlativen:** *C'est le plus beau film que j'aie vu.* Auch nach *le seul, le premier, le dernier*.", "**Après superlatif**"],
      ["**Nach Verneinung/Frage:** *Je ne crois pas qu'il vienne.* / *Crois-tu qu'il vienne ?* Der Zweifel löst den Subjonctif aus.", "**Doute** : *ne pas croire que* + subj."],
      ["**Imparfait du subjonctif** (literarisch): *Il fallait qu'il vînt.* – nur in Romanen, im Alltag unnötig.", "Imparfait du subjonctif : littéraire."]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Odile veut qu'Oratio reste jusqu'au Nouvel An.", true, "Elle exige qu'il reste."),
      tf("Seule Lena attend Oratio à la gare.", false, "Tout le monde est là."),
      tf("Oratio est surpris.", true, "Il est surpris qu'on l'attende.")
    ]),
    xg("Übung 1 – Subjonctif", "Exercice 1 – Subjonctif", [
    gap("Je suis content que tu ___ réussi. (avoir, subj.)", "aies", "aies réussi."),
    gap("Bien qu'il ___ parti tôt… (être, subj.)", "soit", "soit parti."),
    gap("Je ne pense pas qu'il ___ . (venir)", "vienne", "vienne."),
    gap("Après qu'il ___ parti, j'ai ri. (est/soit)", "est", "après que + Indikativ."),
    mc("*Avant que* + …", ["Indikativ", "subjonctif", "futur", "Infinitiv"], 1, "subjonctif."),
    mc("*Après que* + …", ["subjonctif", "Indikativ", "Imperativ", "conditionnel"], 1, "Indikativ."),
    ord(["C'", "est", "le", "meilleur", "film", "que", "j'", "aie", "vu", "."], "C' est le meilleur film que j' aie vu .", "Superlativ + subjonctif."),
    mat([["que j'aie fait", "dass ich gemacht habe"], ["que je sois venu", "dass ich gekommen bin"], ["pour que", "damit"], ["bien que", "obwohl"]])
  ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gn("Il faut que tu ___ la vérité. (savoir, subjonctif)", "saches", "que tu saches."),
      gn("Je suis content que vous ___ venus. (être, subjonctif)", "soyez", "que vous soyez."),
      gn("C'est le plus beau film que j'___ vu. (avoir, subjonctif)", "aie", "que j'aie."),
      mc("Welcher Satz ist richtig?", ["Je ne crois pas qu'il vient.", "Je ne crois pas qu'il vienne.", "Je ne crois pas qu'il viendra."], 1, "Zweifel → subjonctif."),
      mc("Wann Indikativ?", ["Il est probable que", "Il est dommage que", "Il faut que"], 0, "probable → indicatif."),
      ord(["Pourvu", "qu'il", "fasse", "beau", "!"], "Pourvu qu'il fasse beau !")
    ])
  ]
});
D.add({ id: "b2-hypothese", lv: "B2", t: ["Hypothesen und Bedingungen", "L'hypothèse et la condition"], s: ["Alle si-Typen, au cas où, à condition que, sauf si, même si.", "Exprimer la condition."], k: "hypothese bedingung si conditionnel passe au cas ou a condition que sauf si meme si pourvu que",
  b: [
    D.story("Si le monde était différent", [
      ["Le marché de Noël s'étend sur toute la place Bellecour. Il y a des chalets en bois, des odeurs de cannelle, de marrons chauds et de vin épicé. Les enfants courent, les parents achètent des cadeaux. Oratio **s'arrête** devant un stand de jouets en bois.", "Der Weihnachtsmarkt erstreckt sich über den ganzen Place Bellecour. Es gibt Holzhütten, Gerüche nach Zimt, heißen Maronen und Gewürzwein. Die Kinder rennen, die Eltern kaufen Geschenke. Oratio bleibt vor einem Stand mit Holzspielzeug stehen."],
      ["Sur le marché, un vendeur offre un petit bateau en bois. « Si j'**avais** plus de temps, je le **vendrais** à mon prix. Si j'**avais eu** vingt ans de moins, je **serais parti** en mer. » Oratio rit : « Si je **n'avais pas réparé** cette radio, je **ne serais** jamais **venu** à Lyon. »", "Auf dem Markt bietet ein Händler ein kleines Holzboot an. „Hätte ich mehr Zeit, würde ich es zu meinem Preis verkaufen. Wäre ich zwanzig Jahre jünger gewesen, wäre ich aufs Meer gefahren.“ Oratio lacht: „Hätte ich dieses Radio nicht repariert, wäre ich nie nach Lyon gekommen.“"],
      ["« **Si j'étais** riche, dit Hugo, **j'achèterais** tout le marché. – **Si tu l'étais**, **tu ne serais pas** heureux, dit Odile. **Si on avait** tout, on **n'apprécierait** plus rien. » Karim ajoute : « **Si j'avais su**, j'**aurais pris** plus d'argent ! » Tout le monde rit.", "„Wäre ich reich“, sagt Hugo, „würde ich den ganzen Markt kaufen.“ – „Wärst du es, wärst du nicht glücklich“, sagt Odile. „Hätte man alles, würde man nichts mehr schätzen.“ Karim fügt hinzu: „Hätte ich es gewusst, hätte ich mehr Geld mitgenommen!“ Alle lachen."],
      ["Lena rêve : « Et si on **ouvrait** une boutique ensemble ? – Je **ferais** les réparations, **dit** Oratio. – Et moi, **je gérerais** les comptes. – À condition qu'on **trouve** un local. » Garnier, derrière eux : « Si vous **voulez**, j'en connais un. »", "Lena träumt: „Und wenn wir gemeinsam einen Laden eröffneten?“ – „Ich würde die Reparaturen machen“, sagt Oratio. – „Und ich würde die Buchhaltung führen.“ – „Vorausgesetzt, wir finden ein Lokal.“ Garnier hinter ihnen: „Wenn Sie wollen, kenne ich eines.“"],
      ["Garnier, qui s'est approché, regarde Lena et Oratio. « **Si vous aviez** un local, **vous pourriez** commencer dès janvier. **Si vous vouliez**, je **vous présenterais** le propriétaire. – Vraiment ? dit Lena. – **S'il acceptait**, vous **auriez** un bail de trois ans. » Oratio sent son cœur s'accélérer.", "Garnier, der nähergekommen ist, sieht Lena und Oratio an. „Hätten Sie ein Lokal, könnten Sie schon im Januar anfangen. Wenn Sie wollten, würde ich Ihnen den Eigentümer vorstellen.“ – „Wirklich?“, sagt Lena. – „Würde er zustimmen, hätten Sie einen Dreijahresvertrag.“ Oratio spürt, wie sein Herz schneller schlägt."]
    ], "→ Le local est dans la rue Saint-Jean."),
    tb(["Typ", "si-Satz", "Hauptsatz", "Beispiel"], [
      ["real", "si + présent", "présent / futur / impératif", "Si tu veux, viens."],
      ["irreal Gegenwart", "si + imparfait", "conditionnel présent", "Si j'avais le temps, je viendrais."],
      ["irreal Vergangenheit", "si + plus-que-parfait", "conditionnel passé", "Si j'avais su, je serais venu."]
    ]),
    h("Weitere Bedingungsausdrücke"),
    tb(["Ausdruck", "Konstruktion", "Beispiel"], [
      ["à condition que / pourvu que", "+ subjonctif", "Je viens, à condition que tu conduises."],
      ["à condition de", "+ Infinitiv", "Tu réussiras à condition de travailler."],
      ["au cas où", "+ conditionnel", "Prends un parapluie au cas où il pleuvrait."],
      ["sauf si / à moins que", "+ Indikativ / + subjonctif", "Nous irons, sauf s'il pleut. · … à moins qu'il ne pleuve."],
      ["même si", "+ Indikativ", "Même s'il pleut, je sors."],
      ["en cas de", "+ Nomen", "En cas de problème, appelez-moi."],
      ["selon que … ou que", "+ Indikativ", "Selon qu'il pleut ou qu'il fait beau …"]
    ]),
    ex([
      ["J'aurais accepté si on me l'avait proposé.", "Ich hätte angenommen, wenn man es mir angeboten hätte."],
      ["Au cas où tu serais en retard, préviens-moi.", "Falls du dich verspätest, sag mir Bescheid."],
      ["Si j'avais étudié, je serais médecin aujourd'hui.", "Wenn ich studiert hätte, wäre ich heute Arzt.", "Gemischter Fall: Vergangenheit → Gegenwart."]
    ]),
    warn("Nach **si** steht nie futur oder conditionnel. Aber: *Je me demande si tu viendras.* (indirekte Frage = „ob“) darf das futur haben."),
    D.krass([
      ["**Drei Typen:** (1) *Si je peux, je viens.* (real) – (2) *Si je pouvais, je viendrais.* (unwahrscheinlich) – (3) *Si j'avais pu, je serais venu.* (unmöglich).", "*si* + pc/prés → fut ; *si* + imp → cond ; *si* + pqp → cond passé"],
      ["**Nie *si* + Konditional.** Der Konditional steht nur im Hauptsatz – das ist der häufigste Fehler im B2-Test.", "*si* + conditionnel = faux"],
      ["**Alternativen zu *si*:** *au cas où* + Konditional, *à condition que* + Subj., *sauf si* (außer wenn) + Indikativ, *même si* (selbst wenn).", "*au cas où, à condition que, même si*"]
    ]),
    D.tief(["Vertiefung: Bedingungssätze", "Approfondissement : phrases hypothétiques"], [
      ["**Gemischt:** *Si j'avais travaillé plus, je serais riche maintenant.* (Vergangenheit → Gegenwart). *Si tu m'avais prévenu, je ne serais pas là.*", "**Mixte**"],
      ["**Inversion (literarisch):** *Eût-il su…* / *Qu'il vienne ou non…* / *Au cas où il viendrait…*", "**Style soutenu**"],
      ["**Wünsche irreal:** *Si seulement j'avais su !* (Wüsste ich es doch!) – *Si seulement + imparfait / plus-que-parfait.*", "**Regret** : *Si seulement…*"],
      ["**Zwei Bedingungen:** *Si tu viens et que tu as le temps…* – das zweite *si* wird durch **que + Subj.** ersetzt.", "*si… et que* + subjonctif"]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Oratio dit : « Sans la radio, je ne serais pas venu. »", true, "Si je n'avais pas réparé… je ne serais jamais venu."),
      tf("Lena propose d'ouvrir une boutique.", true, "Et si on ouvrait une boutique ?"),
      tf("Garnier ne connaît aucun local.", false, "J'en connais un.")
    ]),
    xg("Übung 1 – Hypothese", "Exercice 1 – Hypothèse", [
    gap("Si j'avais su, je ___ venu. (être, cond.)", "serais", "je serais venu."),
    gap("Au cas où il ___ , prends un parapluie. (pleuvoir, cond.)", "pleuvrait", "pleuvrait."),
    gap("Je viens, à ___ que tu conduises.", "condition", "à condition que."),
    gap("Je me demande si tu ___ . (venir, futur)", "viendras", "indirekte Frage."),
    mc("Nach *à condition que* steht …", ["Indikativ", "subjonctif", "futur", "conditionnel"], 1, "subjonctif."),
    mc("*Sauf si* + …", ["subjonctif", "Indikativ", "Infinitiv", "Partizip"], 1, "Indikativ."),
    ord(["Même", "s'", "il", "pleut", ",", "je", "sors", "."], "Même s' il pleut , je sors .", "même si + Indikativ."),
    mat([["au cas où", "falls"], ["à moins que", "es sei denn"], ["en cas de", "im Falle von"], ["pourvu que", "vorausgesetzt dass"]])
  ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gn("Si j'___ le temps, je viendrais. (avoir, imparfait)", "avais", "si + imparfait."),
      gn("Si j'avais su, je ___ venu. (être, conditionnel)", "serais", "conditionnel passé."),
      gn("___ seulement j'avais su ! (wenn)", "Si", "Si seulement."),
      mc("Welcher Satz ist richtig?", ["Si j'aurais su, je serais venu.", "Si j'avais su, je serais venu.", "Si j'ai su, je viendrais."], 1, "si + pqp."),
      mc("Was heißt *sauf si*?", ["außer wenn", "selbst wenn", "falls"], 0, "sauf si = außer wenn."),
      ord(["Si", "j'avais", "su,", "je", "serais", "venu."], "Si j'avais su, je serais venu.")
    ])
  ]
});
D.add({ id: "b2-konzession", lv: "B2", t: ["Gegensatz, Folge, Zweck, Grund", "Concession, conséquence, but, cause"], s: ["Fortgeschrittene Verbinder für Texte und Diskussionen.", "Connecteurs avancés."], k: "gegensatz folge zweck grund concession consequence but cause malgre bien que si bien que de sorte que tellement que",
  b: [
    D.story("Bien que ce soit difficile", [
      ["Le lendemain matin, un vent froid souffle dans la rue Saint-Jean. Le propriétaire les attend devant la porte. C'est un vieux monsieur avec un chapeau et une canne. « **Bien que** je ne vous connaisse pas, dit-il, Garnier m'a parlé de vous en bien. »", "Am nächsten Morgen weht ein kalter Wind durch die Rue Saint-Jean. Der Eigentümer wartet vor der Tür. Es ist ein alter Herr mit Hut und Stock. „Obwohl ich Sie nicht kenne“, sagt er, „hat Garnier gut von Ihnen gesprochen.“"],
      ["Le local de la rue Saint-Jean est petit, **mais** lumineux. « **Même si** les murs sont vieux, dit Karim, **malgré** les fenêtres abîmées, **quoique** le sol soit froid… j'adore ! » Oratio hésite : « **Bien que** je sois enthousiaste, **pourtant** j'ai peur. **Certes**, c'est une belle idée, **toutefois** je ne parle pas bien français. »", "Das Lokal in der Rue Saint-Jean ist klein, aber hell. „Auch wenn die Wände alt sind“, sagt Karim, „trotz der beschädigten Fenster, obwohl der Boden kalt ist … ich liebe es!“ Oratio zögert: „Obwohl ich begeistert bin, habe ich dennoch Angst. Zwar ist es eine schöne Idee, jedoch spreche ich nicht gut Französisch.“"],
      ["Ils visitent le local pièce par pièce. **Malgré** la poussière, la lumière est belle. **Quoique** le plafond soit bas, la vitrine est grande. **Même si** le loyer est élevé, Karim calcule vite : « Si nous partageons, c'est faisable ! » Lena note chaque détail dans son carnet.", "Sie besichtigen das Lokal Raum für Raum. Trotz des Staubs ist das Licht schön. Obwohl die Decke niedrig ist, ist das Schaufenster groß. Auch wenn die Miete hoch ist, rechnet Karim schnell: „Wenn wir teilen, ist es machbar!“ Lena notiert jedes Detail in ihrem Notizbuch."],
      ["Lena rétorque : « **Tu as beau** dire que tu parles mal, **tu as réparé** une radio avec un Français. » Odile ajoute : « **Quoi que** tu fasses, nous serons là. **Qui que** tu sois, tu es chez toi. » Oratio ferme les yeux. **Malgré** sa peur, il dit : « D'accord. »", "Lena entgegnet: „Du kannst noch so oft sagen, dass du schlecht sprichst – du hast mit einem Franzosen ein Radio repariert.“ Odile fügt hinzu: „Was auch immer du tust, wir sind da. Wer auch immer du bist, du bist hier zu Hause.“ Oratio schließt die Augen. Trotz seiner Angst sagt er: „Einverstanden.“"],
      ["Dehors, sur le trottoir, Oratio s'arrête. « **Bien que** tout soit parfait, j'ai peur de tout quitter. Ma vie est à Munich, mon atelier, mes amis… » Odile pose sa main sur son épaule : « **Quoi que** tu décides, tu auras toujours une chambre chez moi. » Oratio ferme les yeux et inspire profondément.", "Draußen auf dem Bürgersteig bleibt Oratio stehen. „Obwohl alles perfekt ist, habe ich Angst, alles zu verlassen. Mein Leben ist in München, meine Werkstatt, meine Freunde …“ Odile legt ihm die Hand auf die Schulter: „Was auch immer du entscheidest, du wirst immer ein Zimmer bei mir haben.“ Oratio schließt die Augen und atmet tief ein."]
    ], "→ Ils signent le bail le lendemain."),
    tb(["Funktion", "Ausdruck", "Beispiel"], [
      ["Zugeständnis", "bien que, quoique + subj.", "Bien qu'il soit jeune, il est compétent."],
      ["Zugeständnis", "malgré, en dépit de + Nomen", "Malgré la pluie, nous sommes sortis."],
      ["Zugeständnis", "quand même, tout de même", "Il pleut, mais je sors quand même."],
      ["Folge", "si bien que, de sorte que + Ind.", "Il a plu, si bien que le match est annulé."],
      ["Folge", "tellement … que, si … que", "Il est tellement fatigué qu'il dort."],
      ["Folge", "donc, par conséquent, c'est pourquoi", "…, par conséquent nous partons."],
      ["Zweck", "pour que, afin que + subj.", "Je répète pour que tu comprennes."],
      ["Zweck", "afin de, de peur de + Inf.", "Il se tait de peur de se tromper."],
      ["Grund", "étant donné que, vu que, du fait que", "Vu que tu es là, restons."],
      ["Grund", "grâce à (positiv), à cause de (negativ)", "Grâce à lui, j'ai réussi."]
    ]),
    ex([
      ["Il travaille beaucoup, de sorte qu'il réussit toujours.", "Er arbeitet viel, sodass er immer Erfolg hat."],
      ["Quoiqu'il fasse froid, elle sort sans manteau.", "Obwohl es kalt ist, geht sie ohne Mantel hinaus."],
      ["En raison de la grève, les trains sont annulés.", "Aufgrund des Streiks fallen die Züge aus."]
    ]),
    tip("Faustregel: **Folge → Indikativ** (Tatsache: si bien que, tellement que), **Zweck → subjonctif** (Absicht: pour que, de sorte que bei Absicht)."),
    D.krass([
      ["**Bien que / quoique** + Subjonctif, **même si** + Indikativ, **malgré** + Nomen. *Bien qu'il pleuve… / Même s'il pleut… / Malgré la pluie…* – Dreimal „trotzdem“, dreimal anders gebaut.", "*bien que* + subj. ; *même si* + indic. ; *malgré* + nom"],
      ["**Tu as beau dire** = „du kannst sagen, was du willst“ – *avoir beau* + Infinitiv drückt Vergeblichkeit aus: *J'ai beau chercher, je ne trouve rien.*", "*avoir beau* + infinitif"],
      ["**quoi que / qui que / où que** + Subjonctif = „was/wer/wo auch immer“: *Quoi qu'il arrive, je reste.*", "*quoi que* + subjonctif"]
    ]),
    D.tief(["Vertiefung: Gegensatz und Einräumung", "Approfondissement : concession et opposition"], [
      ["**Mit Verb:** *bien que, quoique, même si, alors que, tandis que.* **Mit Nomen:** *malgré, en dépit de, contrairement à.*", "**Verbe / nom**"],
      ["**Adverbien:** *pourtant, cependant, toutefois, néanmoins, certes… mais, en revanche.* *Certes, c'est cher, mais c'est bon.*", "**Adverbes**"],
      ["**Alors que / tandis que** = Gegensatz zwischen zwei Fakten: *Lui, il travaille, alors que moi je dors.*", "*alors que* / *tandis que*"],
      ["**Quel que soit / quelle que soit:** *Quel que soit le prix, je l'achète.* – Das *quel* gleicht sich an.", "*quel que soit* : accord"]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Le local est petit mais lumineux.", true, "Petit, mais lumineux."),
      tf("Oratio parle parfaitement français.", false, "Il dit qu'il ne le parle pas bien."),
      tf("Oratio accepte malgré sa peur.", true, "Malgré sa peur, il dit : D'accord.")
    ]),
    xg("Übung 1 – Verbinder", "Exercice 1 – Connecteurs", [
    gap("___ la pluie, nous sommes sortis. (trotz)", "Malgré", "malgré."),
    gap("Il est ___ fatigué qu'il dort. (so)", "tellement", "tellement … que."),
    gap("___ à lui, j'ai réussi. (Dank)", "Grâce", "grâce à."),
    gap("Je répète pour que tu ___ . (comprendre)", "comprennes", "subjonctif."),
    mc("Folge, Tatsache →", ["pour que", "si bien que", "bien que", "afin de"], 1, "si bien que + Indikativ."),
    mc("*Quoique* + …", ["Indikativ", "subjonctif", "futur", "Gerund"], 1, "subjonctif."),
    ord(["Vu", "que", "tu", "es", "là", ",", "restons", "."], "Vu que tu es là , restons .", "Grund."),
    mat([["à cause de", "wegen (negativ)"], ["en dépit de", "trotz"], ["afin de", "um zu"], ["par conséquent", "folglich"]])
  ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gn("Bien qu'il ___ pauvre, il est heureux. (être)", "soit", "bien que + subj."),
      gn("Même s'il ___ , je sors. (pleuvoir, présent)", "pleut", "même si + indicatif."),
      gn("___ la pluie, je sors. (trotz)", "Malgré", "malgré + nom."),
      gn("Tu ___ beau dire… (haben)", "as", "avoir beau."),
      mc("Welcher Satz ist richtig?", ["Bien que il pleut.", "Bien qu'il pleuve.", "Bien qu'il pleuvait."], 1, "bien que + subj."),
      ord(["Quoi", "qu'il", "arrive,", "je", "reste."], "Quoi qu'il arrive, je reste.")
    ])
  ]
});
D.add({ id: "b2-partizip", lv: "B2", t: ["Partizipialkonstruktionen und Nominalisierung", "Participe, infinitif, nominalisation"], s: ["Kürzer schreiben: Partizip Perfekt, après avoir, en ayant, Nomen statt Verb.", "Style plus dense."], k: "partizip perfekt apres avoir infinitif passe nominalisation participe passe construction absolue etant donne",
  b: [
    D.story("Le bail signé", [
      ["Le matin de la signature, Oratio se réveille avant le réveil. Il s'habille **en hâte**, **le cœur battant**. Le notaire les attend dans un bureau gris. Lena, **les mains moites**, tient son stylo. Karim, **assis** sur le bord de sa chaise, ne dit pas un mot.", "Am Morgen der Unterzeichnung wacht Oratio vor dem Wecker auf. Er zieht sich hastig an, mit klopfendem Herzen. Der Notar erwartet sie in einem grauen Büro. Lena hält mit feuchten Händen ihren Stift. Karim sitzt auf der Stuhlkante und sagt kein Wort."],
      ["Le bail **signé**, ils **fêtent** l'événement. Karim, **fatigué** mais **heureux**, s'assoit sur un carton. Lena, **les cheveux** **couverts** de poussière, rit. « **Une fois** le local **nettoyé**, on pourra commencer. **Le travail terminé**, on boira du champagne. » Oratio, **rassuré**, sourit.", "Der Mietvertrag unterschrieben, feiern sie das Ereignis. Karim, müde, aber glücklich, setzt sich auf einen Karton. Lena, die Haare voller Staub, lacht. „Sobald das Lokal sauber ist, können wir anfangen. Wenn die Arbeit getan ist, trinken wir Champagner.“ Oratio, beruhigt, lächelt."],
      ["Le bail **lu**, **relu** et **signé**, le notaire leur serre la main. « **Le contrat conclu**, je vous souhaite beaucoup de succès. » Oratio, **ému**, regarde ses mains. Elles tremblent un peu. **Les formalités terminées**, ils sortent dans la rue, **éblouis** par le soleil.", "Nachdem der Vertrag gelesen, nochmals gelesen und unterschrieben ist, gibt ihnen der Notar die Hand. „Nach Abschluss des Vertrags wünsche ich Ihnen viel Erfolg.“ Oratio, gerührt, betrachtet seine Hände. Sie zittern ein wenig. Nach den Formalitäten gehen sie hinaus auf die Straße, geblendet von der Sonne."],
      ["Odile arrive, **chargée** de gâteaux. « J'ai fait ça **en pensant** à vous. » **Une fois installés**, ils mangent. Oratio regarde sa nouvelle boutique : **sachant** qu'il a trouvé un lieu pour **réparer** et **vivre**, il se sent **enfin** à sa place.", "Odile kommt, beladen mit Kuchen. „Das habe ich im Gedanken an euch gebacken.“ Sobald sie sich eingerichtet haben, essen sie. Oratio sieht sich seinen neuen Laden an: Im Wissen, dass er einen Ort zum Reparieren und Leben gefunden hat, fühlt er sich endlich am richtigen Platz."],
      ["Le soir, ils dînent chez Odile. Hugo, **déguisé** en notaire avec une cravate trop grande, lit le « contrat » à voix haute. **En riant**, il invente des clauses absurdes. « **Article trois** : Oratio devra manger deux croissants par jour. » **Tout le monde** applaudit. Même Garnier, **d'habitude** si sérieux, éclate de rire.", "Am Abend essen sie bei Odile. Hugo, als Notar verkleidet mit einer zu großen Krawatte, liest den „Vertrag“ laut vor. Lachend erfindet er absurde Klauseln. „Artikel drei: Oratio muss täglich zwei Croissants essen.“ Alle applaudieren. Sogar Garnier, sonst so ernst, bricht in Gelächter aus."]
    ], "→ Dans la nuit, quelqu'un pose un paquet devant la porte."),
    p("Im Schriftlichen und in formellen Texten ersetzt man Nebensätze durch kompaktere Strukturen."),
    tb(["Struktur", "Beispiel", "Entspricht"], [
      ["après avoir / être + Partizip", "Après avoir fini, il est parti.", "Après qu'il a fini, il est parti."],
      ["Partizip Perfekt allein", "Arrivé à Paris, il a appelé.", "Quand il est arrivé…"],
      ["Partizip Präsens", "Ayant faim, il a mangé.", "Comme il avait faim…"],
      ["en ayant + Partizip", "En ayant lu le livre, j'ai compris.", "Parce que j'ai lu…"],
      ["avant de + Infinitiv", "Avant de partir, ferme la porte.", "Avant que tu partes…"],
      ["sans + Infinitiv", "Il est parti sans dire au revoir.", "Il est parti et n'a pas dit…"],
      ["pour + Infinitiv passé", "Il est puni pour avoir menti.", "…parce qu'il a menti."]
    ]),
    h("Nominalisierung"),
    ex([
      ["Quand il est arrivé → À son arrivée", "Bei seiner Ankunft"],
      ["Parce qu'il a échoué → En raison de son échec", "Aufgrund seines Scheiterns"],
      ["Si tu changes → En cas de changement", "Im Falle einer Änderung"]
    ]),
    warn("Bei diesen Strukturen muss das **Subjekt** von Haupt- und Nebensatz gleich sein: *Après avoir mangé, il est parti* (er aß und ging). Sonst Fehler."),
    tip("In Aufsätzen wirkt ein Wechsel zwischen Nebensätzen und diesen Strukturen elegant – gleich viele Nebensätze wirken schwerfällig."),
    D.krass([
      ["**Absolute Partizipkonstruktion:** *Le travail terminé, nous sommes partis.* = Nachdem die Arbeit beendet war, gingen wir. Ohne Konjunktion, aber logisch klar – typisch für gutes Schreiben.", "*Le travail terminé…* = après que le travail a été terminé"],
      ["**Partizip als Adjektiv:** *un homme fatigué, une porte ouverte, des fenêtres cassées* – es gleicht sich an.", "Participe passé comme adjectif : accord."],
      ["**Perfektes Partizip:** *Ayant fini, il est parti.* (Nachdem er fertig war, ging er.) – literarisch, aber in Zeitungen allgegenwärtig.", "*Ayant fini…*"]
    ]),
    D.tief(["Vertiefung: Partizipialkonstruktionen", "Approfondissement : constructions participiales"], [
      ["**Participe présent:** *Voyant la pluie, il est resté.* (Da er den Regen sah, blieb er.) Ersetzt Ursache, Zeit, Bedingung.", "**Participe présent**"],
      ["**Participe passé:** *Fatigué, il s'est couché.* – vorangestelltes Partizip erklärt den Grund.", "**Participe passé**"],
      ["**Participe composé:** *Ayant terminé son travail, il est sorti.* *Étant arrivé en retard, il a manqué le début.*", "**Participe composé**"],
      ["**Faustregel:** Das Subjekt des Partizips ist **dasselbe** wie das des Hauptsatzes. Sonst: absolute Konstruktion mit **eigenem** Subjekt: *Le soleil se couchant, nous sommes rentrés.*", "**Même sujet**, sinon absolu."]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Le bail est signé.", true, "Le bail signé."),
      tf("Odile a fait des gâteaux.", true, "Chargée de gâteaux."),
      tf("Oratio se sent mal à sa place.", false, "Il se sent enfin à sa place.")
    ]),
    xg("Übung 1 – Verdichten", "Exercice 1 – Condenser", [
    gap("___ avoir fini, il est parti. (Nachdem)", "Après", "après avoir."),
    gap("___ de partir, ferme la porte. (Bevor)", "Avant", "avant de."),
    gap("Il est parti ___ dire au revoir. (ohne)", "sans", "sans."),
    gap("Il est puni ___ avoir menti. (weil er)", "pour", "pour avoir."),
    mc("„Bei seiner Ankunft“ →", ["à son arrivée", "dans son arrivée", "en arrivant le", "pour arriver"], 0, "à son arrivée."),
    mc("Nach *avant de* steht …", ["Infinitiv", "subjonctif", "Partizip", "futur"], 0, "Infinitiv."),
    ord(["Arrivé", "à", "Paris", ",", "il", "a", "appelé", "."], "Arrivé à Paris , il a appelé .", "Partizip."),
    mat([["après avoir", "nachdem"], ["avant de", "bevor"], ["sans", "ohne"], ["en raison de", "aufgrund"]])
  ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gn("Le travail ___ , nous partons. (Partizip Perfekt von „beenden“)", "terminé", "participe passé."),
      gn("___ fini, il est parti. (avoir, Partizip Präsens)", "Ayant", "ayant fini."),
      gn("Elle est ___ de gâteaux. (charger, Partizip, weiblich)", "chargée", "accord : +e."),
      mc("Welche Aussage ist richtig?", ["Voyant la pluie, il est resté.", "Voyant la pluie, il reste vu.", "Voir la pluie, resté."], 0, "participe présent."),
      mc("Was passiert mit dem Partizip als Adjektiv?", ["bleibt unverändert", "gleicht sich an", "fällt weg"], 1, "accord."),
      ord(["Une", "fois", "installés,", "ils", "mangent."], "Une fois installés, ils mangent.")
    ])
  ]
});
D.add({ id: "b2-vergleich", lv: "B2", t: ["Vergleiche, Verhältnis und Mengen", "Comparaison, proportion, quantité"], s: ["plus … plus, autant que, de moins en moins, Mengenangaben.", "Nuancer les comparaisons."], k: "vergleich steigerung plus plus de plus en plus autant que d'autant plus que de moins en moins",
  b: [
    D.story("Plus que du verre et du bois", [
      ["Le premier jour dans la boutique, ils nettoient. Karim lave les vitres, Lena peint les murs en blanc, Oratio répare les prises électriques. Il y a des seaux, des pinceaux, des échelles. Hugo est **plus occupé qu'**un singe : il court partout, **plus vite que** tout le monde.", "Am ersten Tag im Laden putzen sie. Karim wäscht die Scheiben, Lena streicht die Wände weiß, Oratio repariert die Steckdosen. Überall stehen Eimer, Pinsel, Leitern. Hugo ist beschäftigter als ein Affe: Er rennt überall hin, schneller als alle anderen."],
      ["Dans le paquet, un vieux transistor. Un mot : « **Le plus** beau cadeau est celui **qu'on** répare. » Lena compare : « Ce transistor est **plus petit que** la radio de Marcel, mais **aussi bruyant** ! – Il est **moins précieux**, mais **plus ancien**, dit Karim. **Plus** on cherche, **plus** on trouve. »", "Im Paket ein altes Transistorradio. Ein Zettel: „Das schönste Geschenk ist das, das man repariert.“ Lena vergleicht: „Dieses Transistorradio ist kleiner als Marcels Radio, aber genauso laut!“ – „Es ist weniger wertvoll, aber älter“, sagt Karim. „Je mehr man sucht, desto mehr findet man.“"],
      ["**Plus** ils travaillent, **plus** la boutique **ressemble** à un vrai atelier. « **Autant** de lumière que dans un musée ! dit Lena. – **Moins** d'espace qu'avant, mais **plus** de charme, ajoute Karim. – **Aussi** beau que dans un rêve », dit Oratio, qui range ses outils sur le mur.", "Je mehr sie arbeiten, desto mehr ähnelt der Laden einer richtigen Werkstatt. „So viel Licht wie in einem Museum!“, sagt Lena. – „Weniger Platz als vorher, aber mehr Charme“, fügt Karim hinzu. – „So schön wie in einem Traum“, sagt Oratio, der seine Werkzeuge an der Wand aufhängt."],
      ["Oratio le met sur l'étagère, **entre** la radio de Marcel et une vieille lampe. « C'est **de mieux en mieux** ici. **Autant** de souvenirs que de commandes ! » Odile corrige : « **Meilleur** que le premier jour, **pire** que demain. » Tout le monde rit. Elle ajoute : « **Mieux vaut** tard que jamais. »", "Oratio stellt es ins Regal, zwischen Marcels Radio und eine alte Lampe. „Es wird hier immer besser. So viele Erinnerungen wie Aufträge!“ Odile korrigiert: „Besser als am ersten Tag, schlechter als morgen.“ Alle lachen. Sie fügt hinzu: „Besser spät als nie.“"],
      ["Le soir, ils s'assoient par terre pour manger des pizzas. La lumière de la rue éclaire le plafond. « **Le meilleur** moment de la journée, dit Hugo. – **Le plus** long aussi », répond Karim en souriant. Oratio regarde la radio de Marcel sur l'étagère. Elle est **la plus belle** chose de cette boutique, pense-t-il.", "Am Abend setzen sie sich auf den Boden und essen Pizza. Das Licht der Straße beleuchtet die Decke. „Der schönste Moment des Tages“, sagt Hugo. – „Auch der längste“, antwortet Karim lächelnd. Oratio sieht das Radio von Marcel im Regal an. Es ist das schönste Ding in diesem Laden, denkt er."]
    ], "→ La boutique ouvre un lundi matin."),
    tb(["Ausdruck", "Beispiel"], [
      ["plus / moins … que", "Il est plus grand que moi."],
      ["aussi / autant … que", "Elle est aussi grande que lui. · Il travaille autant que moi."],
      ["plus de / moins de / autant de + Nomen", "Elle a plus d'amis que moi."],
      ["de plus en plus / de moins en moins", "Il fait de plus en plus froid."],
      ["plus … plus / moins … moins", "Plus on lit, plus on apprend."],
      ["d'autant plus que", "Je suis d'autant plus content que tu sois là."],
      ["de même que / ainsi que", "Lui ainsi que sa sœur sont venus."],
      ["le plus / le moins / le mieux", "C'est le plus beau jour de ma vie."]
    ]),
    ex([
      ["Plus il travaille, plus il réussit.", "Je mehr er arbeitet, desto mehr Erfolg hat er."],
      ["Il parle de mieux en mieux.", "Er spricht immer besser."],
      ["Cette voiture est bien plus chère que l'autre.", "Dieses Auto ist viel teurer als das andere."]
    ]),
    warn("*bon → meilleur*, *bien → mieux*. Aber *plus mauvais / pire* und *plus mal*: *Il joue mieux que moi.* (bien) – *C'est meilleur.* (bon)."),
    voc("Quantités", [["beaucoup de", "viel"], ["peu de", "wenig"], ["la plupart de", "die meisten"], ["la moitié de", "die Hälfte"], ["un tiers / un quart", "ein Drittel / ein Viertel"], ["environ", "ungefähr"], ["au moins / au plus", "mindestens / höchstens"]]),
    D.krass([
      ["**bon → meilleur, bien → mieux:** *Ce vin est meilleur.* (Adjektiv) – *Il chante mieux.* (Adverb). **Nie** *plus bon* und *plus bien*!", "*meilleur* (adj.) / *mieux* (adv.)"],
      ["**Je … desto:** *Plus on cherche, plus on trouve.* (Je mehr man sucht, desto mehr findet man.) – Doppeltes *plus*, kein Verb dazwischen.", "*Plus… plus…* = je… desto…"],
      ["**Superlativ:** *le plus grand, la plus belle, les meilleurs*. Der Artikel gehört **vor** das Superlativ-Wort: *C'est le film le plus beau.* (Artikel wiederholt bei Stellung hinter dem Nomen).", "*le/la/les* + plus/moins + adj."]
    ]),
    D.tief(["Vertiefung: Vergleiche", "Approfondissement : comparaisons"], [
      ["**Steigerung:** *plus … que* (mehr als), *moins … que* (weniger als), *aussi … que* (so … wie), *autant de … que* (so viele … wie).", "**Comparatif**"],
      ["**Unregelmäßig:** *bon → meilleur → le meilleur; bien → mieux → le mieux; mauvais → pire (oder plus mauvais); petit → moindre (literarisch)*.", "**Irréguliers**"],
      ["**Parallelen:** *de plus en plus* (immer mehr), *de moins en moins* (immer weniger), *de mieux en mieux* (immer besser).", "**Progression**"],
      ["**Vergleich mit Zahl:** *deux fois plus grand que*, *trois fois moins cher*. *Il est de dix centimètres plus grand que moi.*", "**Avec multiplicateur**"]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Le transistor est plus petit que la radio de Marcel.", true, "Plus petit que la radio."),
      tf("Karim dit que le transistor est moins ancien.", false, "Plus ancien."),
      tf("Odile dit : « Mieux vaut tard que jamais. »", true, "Mieux vaut tard que jamais.")
    ]),
    xg("Übung 1 – Vergleiche", "Exercice 1 – Comparaisons", [
    gap("Il fait de ___ en plus froid. (mehr)", "plus", "de plus en plus."),
    gap("___ on lit, plus on apprend.", "Plus", "plus … plus."),
    gap("Il joue ___ que moi. (besser, bien)", "mieux", "mieux."),
    gap("C'est ___ que l'autre. (besser, bon)", "meilleur", "meilleur."),
    mc("*De moins en moins* =", ["immer weniger", "immer mehr", "nie mehr", "weniger als"], 0, "immer weniger."),
    mc("*La plupart de* =", ["die wenigsten", "die meisten", "die Hälfte", "alle"], 1, "die meisten."),
    ord(["Elle", "a", "plus", "d'", "amis", "que", "moi", "."], "Elle a plus d' amis que moi .", "plus de."),
    mat([["au moins", "mindestens"], ["environ", "ungefähr"], ["la moitié", "Hälfte"], ["de mieux en mieux", "immer besser"]])
  ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gn("Ce vin est ___ . (bon, comparatif)", "meilleur", "meilleur."),
      gn("Il chante ___ que moi. (bien, comparatif)", "mieux", "adverbe : mieux."),
      gn("___ on cherche, plus on trouve. (je mehr)", "Plus", "Plus… plus."),
      mc("Welcher Satz ist falsch?", ["Il est plus grand que moi.", "Il est plus bon que moi.", "Il est meilleur que moi."], 1, "nie plus bon."),
      mc("Was heißt *de mieux en mieux*?", ["immer besser", "besser als", "am besten"], 0, "immer besser."),
      ord(["Plus", "on", "cherche,", "plus", "on", "trouve."], "Plus on cherche, plus on trouve.")
    ])
  ]
});
D.add({ id: "b2-argument", lv: "B2", t: ["Argumentieren und Diskutieren", "Argumenter et débattre"], s: ["These, Argument, Beispiel, Gegenargument, Schluss; Redemittel.", "Structurer un point de vue."], k: "argumentieren diskutieren erorterung dissertation these antithese conclusion debat zustimmen widersprechen",
  b: [
    D.story("Pour ou contre ?", [
      ["La veille de l'interview, Oratio ne dort pas. Il écrit des notes, les barre, les réécrit. Lena entre en pyjama dans la cuisine. « Tu te prépares encore ? – **Il faut** que je trouve **les bons arguments**. – Tu les as déjà. **Parle avec ton cœur**, c'est tout. »", "Am Vorabend des Interviews schläft Oratio nicht. Er schreibt Notizen, streicht sie durch, schreibt sie neu. Lena kommt im Pyjama in die Küche. „Bereitest du dich noch vor?“ – „Ich muss die richtigen Argumente finden.“ – „Die hast du schon. Sprich mit dem Herzen, das ist alles.“"],
      ["La boutique est prête. Un journal local veut un article. Le journaliste demande : « Pourquoi **choisir** de réparer plutôt que de **remplacer** ? » Oratio **argumente** : « **D'une part**, c'est écologique. **D'autre part**, chaque objet a une histoire. **En outre**, c'est moins cher. **Enfin**, ça crée du lien. **En conclusion**, réparer, c'est résister. »", "Der Laden ist bereit. Eine Lokalzeitung will einen Artikel. Der Journalist fragt: „Warum reparieren statt ersetzen?“ Oratio argumentiert: „Einerseits ist es ökologisch. Andererseits hat jedes Gerät eine Geschichte. Außerdem ist es günstiger. Schließlich schafft es Verbundenheit. Abschließend: Reparieren heißt Widerstand leisten.“"],
      ["Le journaliste prend des photos de la boutique. « **Admettons que** réparer coûte plus cher, **dit-il**. **Qu'est-ce qui** vous fait croire que les gens **paieront** ? – **Justement**, répond Oratio, **ils ne paient pas** seulement la réparation : ils paient **le temps**, **l'attention**, **l'histoire**. » Le journaliste sourit : « Bonne réponse. »", "Der Journalist macht Fotos vom Laden. „Nehmen wir an, Reparieren kostet mehr“, sagt er. „Was lässt Sie glauben, dass die Leute zahlen werden?“ – „Eben“, antwortet Oratio, „sie bezahlen nicht nur die Reparatur: Sie bezahlen die Zeit, die Aufmerksamkeit, die Geschichte.“ Der Journalist lächelt: „Gute Antwort.“"],
      ["Le journaliste objecte : « **Certes**, mais **on pourrait dire que** c'est nostalgique. – **Je reconnais que** c'est en partie vrai. **Cependant**, **il ne faut pas oublier que** les jeunes aussi veulent des objets qui durent. » Le journaliste note. **Il est évident que** cet homme croit à ce qu'il dit.", "Der Journalist wendet ein: „Zwar, aber man könnte sagen, das sei nostalgisch.“ – „Ich gebe zu, dass das teilweise stimmt. Dennoch darf man nicht vergessen, dass auch junge Leute Dinge wollen, die halten.“ Der Journalist notiert. Es ist offensichtlich, dass dieser Mann glaubt, was er sagt."],
      ["À la fin, le journaliste range son carnet. « **En résumé**, vous défendez une idée simple : ce qui est cassé **mérite** d'être sauvé. – **Exactement**. » Il serre la main d'Oratio. « L'article sera dans le journal de dimanche. » Oratio est soulagé et, en même temps, un peu inquiet.", "Am Ende steckt der Journalist sein Notizbuch ein. „Zusammengefasst vertreten Sie eine einfache Idee: Was kaputt ist, verdient es, gerettet zu werden.“ – „Genau.“ Er schüttelt Oratios Hand. „Der Artikel erscheint in der Sonntagszeitung.“ Oratio ist erleichtert und zugleich ein wenig besorgt."]
    ], "→ L'article paraît le dimanche. Le téléphone sonne toute la journée."),
    p("Eine gute Argumentation hat eine klare Struktur: **Einleitung → These → Argumente mit Beispielen → Gegenargument → Schluss**."),
    voc("Redemittel", [
      ["Il s'agit de savoir si …", "Es geht um die Frage, ob …"], ["Tout d'abord, … Ensuite, … Enfin, …", "Zuerst … Dann … Schließlich …"], ["Prenons l'exemple de …", "Nehmen wir das Beispiel …"],
      ["Certes, … mais …", "Zwar … aber …"], ["On pourrait objecter que …", "Man könnte einwenden, dass …"], ["Il faut nuancer ce propos.", "Das muss man differenzieren."],
      ["En ce qui concerne …", "Was … betrifft"], ["En conclusion, … / Pour conclure, …", "Abschließend …"], ["Je partage votre avis. / Je ne partage pas votre avis.", "Ich teile (nicht) Ihre Meinung."],
      ["Dans l'ensemble, …", "Insgesamt …"], ["Il va de soi que …", "Es versteht sich, dass …"]
    ]),
    h("Beispielstruktur"),
    ul(["**Einleitung:** *De nos jours, le télétravail est de plus en plus répandu. Est-ce vraiment un progrès ?*", "**These:** *À mon avis, il présente plus d'avantages que d'inconvénients.*", "**Argument 1:** *D'abord, il permet de gagner du temps.* **Beispiel:** *Prenons l'exemple d'un salarié qui …*", "**Gegenargument:** *Certes, l'isolement peut poser problème, mais …*", "**Schluss:** *En conclusion, à condition de bien s'organiser, le télétravail est bénéfique.*"]),
    tip("Im Französischen schätzt man den **klaren Aufbau**. Kurze Sätze, ein Gedanke pro Absatz und gute Übergänge machen mehr Eindruck als schwierige Wörter."),
    D.krass([
      ["**Gliederung:** *D'une part… d'autre part… en outre… enfin… en conclusion.* Wer diese Marker beherrscht, kann **jede** B2-Argumentation aufbauen.", "**Plan** : d'une part… d'autre part… enfin."],
      ["**Meinungsverben + Subjonctif:** *Je ne pense pas que ce soit une bonne idée.* – aber *Je pense que c'est une bonne idée.* (Indikativ).", "*penser que* + indic. ; négatif + subj."],
      ["**Zugeständnis:** *Certes… mais…* ist die Königsformel der französischen Argumentation: Erst anerkennen, dann widerlegen.", "*Certes… mais…*"]
    ]),
    D.tief(["Vertiefung: Argumentieren", "Approfondissement : argumenter"], [
      ["**Meinung äußern:** *à mon avis, selon moi, je pense que, il me semble que, d'après moi.*", "**Exprimer son avis**"],
      ["**Zustimmen/Widersprechen:** *je suis d'accord, tout à fait, pas du tout, je ne suis pas convaincu, c'est faux.*", "**Accord / désaccord**"],
      ["**Beispiel/Beleg:** *par exemple, ainsi, c'est le cas de, comme le montre.* **Schluss:** *en somme, finalement, pour conclure.*", "**Exemple et conclusion**"],
      ["**Struktur:** These → Argument 1 → Argument 2 → Gegenargument → Schluss. In Prüfungen: 150–200 Wörter.", "**Structure d'un texte**"]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Oratio dit que réparer est écologique.", true, "C'est écologique."),
      tf("Le journaliste est d'accord avec tout.", false, "Il objecte."),
      tf("L'article paraît le lundi.", false, "Le dimanche.")
    ]),
    xg("Übung 1 – Argumentieren", "Exercice 1 – Argumenter", [
    gap("___ , l'isolement est un problème, mais… (Zwar)", "Certes", "certes."),
    gap("___ conclure, je dirais… (Um)", "Pour", "pour conclure."),
    gap("___ l'exemple de Paris. (Nehmen wir)", "Prenons", "prenons."),
    gap("Je ne ___ pas votre avis. (teilen)", "partage", "partager."),
    mc("Schluss einleiten:", ["Tout d'abord", "En conclusion", "Certes", "Par exemple"], 1, "en conclusion."),
    mc("Gegenargument:", ["On pourrait objecter que …", "Voilà !", "Par conséquent", "Enfin"], 0, "objecter."),
    ord(["Il", "s'", "agit", "de", "savoir", "si", "c'", "est", "utile", "."], "Il s' agit de savoir si c' est utile .", "Fragestellung."),
    mat([["certes", "zwar"], ["en ce qui concerne", "was … betrifft"], ["nuancer", "differenzieren"], ["objecter", "einwenden"]])
  ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gc("Einerseits. → D'une ___ . (part)", "part", "d'une part."),
      gc("Zwar … aber. → ___ , mais … (Certes)", "Certes", "certes."),
      gc("Abschließend. → En ___ . (conclusion)", "conclusion", "en conclusion."),
      mc("Welcher Satz ist richtig?", ["Je pense qu'il soit prêt.", "Je pense qu'il est prêt.", "Je pense qu'il fût prêt."], 1, "penser que + indic."),
      mc("Welcher Marker leitet ein Gegenargument ein?", ["En outre", "Cependant", "Enfin"], 1, "cependant."),
      ord(["D'une", "part,", "c'est", "écologique."], "D'une part, c'est écologique.")
    ])
  ]
});
D.add({ id: "b2-register", lv: "B2", t: ["Umgangssprache, Verlan und Register", "Registres de langue"], s: ["Formell, neutral, familiär; typische Alltagswörter und Abkürzungen.", "Français familier et soutenu."], k: "umgangssprache verlan register familier argot bouquin fric boulot mec nana ouf registre",
  b: [
    D.story("Tu ou vous ?", [
      ["Le lundi, la boutique **ouvre** à neuf heures. Oratio a changé la pancarte : « Ouvert ». Il met un peu de musique douce et prépare du café. Il est nerveux : **le tout premier client**, c'est comme **le premier jour d'école**. À 9 h 05, la clochette sonne.", "Am Montag öffnet der Laden um neun Uhr. Oratio hat das Schild umgedreht: „Geöffnet“. Er legt leise Musik auf und kocht Kaffee. Er ist nervös: Der allererste Kunde ist wie der erste Schultag. Um 9:05 Uhr klingelt die Türglocke."],
      ["Le premier client entre. Un vieux monsieur. « **Bonjour, jeune homme**, auriez-vous **l'amabilité** de regarder mon poste ? » Oratio répond : « **Bien sûr, Monsieur**. Je vous en prie, asseyez-vous. » Dix minutes plus tard, une adolescente entre : « **Salut !** Tu peux réparer ça **vite fait** ? » Oratio sourit : « **Ça roule**, ma grande ! »", "Der erste Kunde kommt herein. Ein alter Herr. „Guten Tag, junger Mann, hätten Sie die Freundlichkeit, sich mein Radio anzusehen?“ Oratio antwortet: „Selbstverständlich, mein Herr. Bitte setzen Sie sich.“ Zehn Minuten später kommt ein Mädchen herein: „Hi! Kannst du das schnell reparieren?“ Oratio lächelt: „Läuft, meine Große!“"],
      ["Une dame entre, élégante, avec un petit chien. « **Excusez-moi de vous déranger**, monsieur. Pourriez-vous **jeter un œil** à ce vieux phonographe ? » Oratio répond : « **Avec plaisir**, madame. » Un peu plus tard, un livreur entre : « **Salut**, mon pote ! T'as pas un truc pour mon autoradio ? » Oratio rit : « **Pas de souci**, je regarde ça ! »", "Eine elegante Dame kommt mit einem kleinen Hund herein. „Entschuldigen Sie die Störung, mein Herr. Könnten Sie einen Blick auf dieses alte Grammophon werfen?“ Oratio antwortet: „Sehr gern, Madame.“ Etwas später kommt ein Lieferant herein: „Hey, Kumpel! Hast du nicht was für mein Autoradio?“ Oratio lacht: „Kein Problem, ich schaue es mir an!“"],
      ["Odile, qui tricote dans un coin, rit. « Tu changes de **registre** comme de chemise ! – Il faut bien, dit Oratio. Avec lui, **vouvoiement**, avec elle, **tutoiement**. **Chacun** son niveau. » Lena ajoute : « Et avec Garnier ? – **Un mélange** : on se vouvoie, mais on se **taquine**. »", "Odile, die in einer Ecke strickt, lacht. „Du wechselst das Register wie das Hemd!“ – „Das muss man“, sagt Oratio. „Mit ihm: Siezen, mit ihr: Duzen. Jeder auf seinem Niveau.“ Lena fügt hinzu: „Und mit Garnier?“ – „Eine Mischung: Wir siezen uns, aber wir ziehen uns auf.“"],
      ["Le soir, Oratio fait ses comptes. Neuf clients dans la journée : un vieux monsieur, une dame distinguée, une adolescente, un livreur, deux étudiants… Il sourit en pensant aux **deux visages** du français : **poli** et **familier**. « **Je dois apprendre les deux**, murmure-t-il. Et surtout, savoir **quand** utiliser lequel. »", "Am Abend macht Oratio die Abrechnung. Neun Kunden an einem Tag: ein alter Herr, eine vornehme Dame, ein Mädchen, ein Lieferant, zwei Studenten … Er lächelt bei dem Gedanken an die zwei Gesichter des Französischen: höflich und umgangssprachlich. „Ich muss beide lernen“, murmelt er. „Und vor allem wissen, wann man welches benutzt.“"]
    ], "→ Le soir, un homme entre avec un manteau noir."),
    tb(["Standard", "familier", "soutenu"], [
      ["le livre", "le bouquin", "l'ouvrage"], ["la voiture", "la bagnole", "l'automobile"], ["le travail", "le boulot", "l'emploi"],
      ["l'argent", "le fric", "les fonds"], ["manger", "bouffer", "se restaurer"], ["très fatigué", "crevé", "épuisé"],
      ["l'ami", "le pote / le copain", "l'ami"], ["un enfant", "un gamin", "un enfant"], ["partir", "se barrer", "s'en aller"], ["beaucoup", "plein de / un tas de", "énormément"]
    ]),
    h("Typische Merkmale des gesprochenen Französisch"),
    ul(["**ne** fällt oft weg: *Je sais pas. Il y a pas de problème → Y a pas de problème.*", "**tu** statt Inversion in Fragen: *Tu viens ?* statt *Viens-tu ?*", "**on** statt nous: *On y va ?*", "Abkürzungen: *ado, resto, ordi, appart, sympa, télé*", "**Verlan** (Silben vertauscht): *meuf* (femme), *ouf* (fou), *chelou* (louche), *relou* (lourd)"]),
    h("Formelle Höflichkeit"),
    ex([
      ["Je vous prie de bien vouloir m'excuser.", "Ich bitte Sie, mich zu entschuldigen."],
      ["Auriez-vous l'amabilité de me renseigner ?", "Wären Sie so freundlich, mir Auskunft zu geben?"],
      ["Je vous remercie de votre compréhension.", "Ich danke Ihnen für Ihr Verständnis."]
    ]),
    warn("Umgangssprache ist in Prüfungen, Bewerbungen und gegenüber Fremden tabu. Als Lerner lieber **neutral** bleiben und Umgangssprache erst verstehen, dann sparsam nutzen."),
    D.krass([
      ["**Tu / vous** hängt nicht nur vom Alter ab, sondern von **Nähe und Situation**. Im Berufsleben wird häufiger gesiezt als in Deutschland **unter Kollegen** – dort duzt man in Start-ups, aber nie den Chef.", "*tu* (proche) / *vous* (distance, respect)."],
      ["**Drei Register:** *soutenu* (Je vous prie de bien vouloir…), *courant* (Pouvez-vous… ?), *familier* (Tu peux… ?). *Bagnole* statt *voiture*, *boulot* statt *travail*.", "Registres : soutenu / courant / familier"],
      ["**Verlan** ist Jugendsprache: *meuf* (femme), *keuf* (flic), *ouf* (fou), *relou* (lourd). Man versteht es mit etwas Übung – im B2-Test wird es nicht verlangt.", "*verlan* : *meuf, ouf, relou*"]
    ]),
    D.tief(["Vertiefung: Register", "Approfondissement : registres de langue"], [
      ["**Formell:** *Je vous prie de bien vouloir m'excuser.* *Veuillez agréer…* Konjunktiv und Inversion: *Puis-je vous aider ?*", "**Soutenu**"],
      ["**Neutral:** *Pouvez-vous m'aider ?* *Je voudrais un café.* *Je ne sais pas.* – Das ist die Zielsprache für Prüfungen.", "**Courant**"],
      ["**Umgangssprache:** *ça roule, ça marche, c'est cool, j'ai pas compris, t'as vu ?* Verneinung ohne *ne*: *Je sais pas.*", "**Familier**"],
      ["**Fachsprache und Slang vermeiden**, wenn man den Ton nicht sicher kennt. *Bonjour* schadet nie.", "Règle d'or : *Bonjour*."]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Le vieux monsieur dit « vous » à Oratio.", true, "Auriez-vous l'amabilité…"),
      tf("Oratio vouvoie l'adolescente.", false, "Il lui dit : ma grande."),
      tf("Oratio change de registre selon le client.", true, "Il change de registre.")
    ]),
    xg("Übung 1 – Register", "Exercice 1 – Registres", [
    mc("*Le boulot* =", ["Buch", "Arbeit (familiär)", "Brot", "Auto"], 1, "boulot = Arbeit."),
    mc("*Le fric* =", ["Kühlschrank", "Geld (familiär)", "Freund", "Frisch"], 1, "fric = Geld."),
    mc("*Chelou* ist Verlan von …", ["louche", "lourd", "fou", "femme"], 0, "louche."),
    mc("Höflich in einer E-Mail:", ["Salut !", "Je vous prie de bien vouloir m'excuser.", "Désolé !", "Pardon mec !"], 1, "formell."),
    gap("Tu viens ___ ? (Frage mit Intonation)", "?", "Intonation."),
    gap("___ y va ? (wir, familiär)", "On", "on."),
    ord(["Je", "vous", "prie", "de", "m'", "excuser", "."], "Je vous prie de m' excuser .", "formell."),
    mat([["le pote", "Kumpel"], ["la bagnole", "Karre"], ["bouffer", "futtern"], ["crevé", "kaputt"], ["sympa", "nett"]])
  ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gc("Formell bitten. → Auriez-___ l'amabilité ? (vous)", "vous", "auriez-vous."),
      gn("Umgangssprachlich: Je ___ pas. (weiß nicht, savoir)", "sais", "je sais pas."),
      gc("Duzen. → ___ peux m'aider ? (tu)", "Tu", "tutoiement."),
      mc("Welches Register ist *bagnole*?", ["soutenu", "courant", "familier"], 2, "familier."),
      mc("Wann siezt man?", ["bei Respekt oder Distanz", "nur bei Kindern", "nie"], 0, "distance."),
      ord(["Auriez-vous", "l'amabilité", "de", "m'aider", "?"], "Auriez-vous l'amabilité de m'aider ?")
    ])
  ]
});
D.add({ id: "b2-medien", lv: "B2", t: ["Medien, Gesellschaft und Umwelt", "Médias, société et environnement"], s: ["Wortschatz für Texte, Nachrichten und Debatten.", "Vocabulaire pour débattre."], k: "medien gesellschaft umwelt nachrichten zeitung klima technologie politik medias societe environnement",
  b: [
    D.story("À la une", [
      ["Lundi matin, tout le monde s'est donné rendez-vous chez le marchand de journaux. Le kiosquier **range** les quotidiens sur le comptoir. Hugo, impatient, **feuillette** les pages à toute vitesse. « Là ! **En page cinq** ! s'écrie-t-il. **Une photo de nous** ! »", "Am Montagmorgen haben sich alle beim Zeitungshändler verabredet. Der Kioskbesitzer ordnet die Tageszeitungen auf dem Tresen. Hugo blättert ungeduldig in rasender Geschwindigkeit durch die Seiten. „Da! Auf Seite fünf!“, ruft er. „Ein Foto von uns!“"],
      ["Le lundi, **le journal** a publié l'article : **« Un Allemand répare Lyon »**. Dans la rue, **les passants** s'arrêtent devant la boutique. À la **radio locale**, **le présentateur** annonce : « **Selon** le **quotidien** lyonnais, un jeune réparateur **ouvre** ses portes. » Oratio entend sa voix à la **radio** : il est **surpris**.", "Am Montag hat die Zeitung den Artikel veröffentlicht: „Ein Deutscher repariert Lyon“. Auf der Straße bleiben Passanten vor dem Laden stehen. Im Lokalradio verkündet der Moderator: „Laut der Lyoner Tageszeitung eröffnet ein junger Reparateur seine Türen.“ Oratio hört seine Stimme im Radio: Er ist überrascht."],
      ["L'article s'intitule **« Un Allemand répare Lyon »**. Lena le lit à voix haute : « **D'après le journaliste**, Oratio Koevi est arrivé en novembre, sans grand projet. **Selon ses voisins**, il a déjà réparé soixante-trois objets. » Karim ajoute : « **Soixante-trois** ? J'en ai compté soixante et onze ! » Tout le monde rit.", "Der Artikel heißt „Ein Deutscher repariert Lyon“. Lena liest ihn laut vor: „Laut dem Journalisten ist Oratio Koevi im November ohne großes Projekt angekommen. Nach Aussage seiner Nachbarn hat er bereits dreiundsechzig Gegenstände repariert.“ Karim fügt hinzu: „Dreiundsechzig? Ich habe einundsiebzig gezählt!“ Alle lachen."],
      ["Le téléphone sonne : une chaîne de télévision veut **un reportage**. « **Faut-il** accepter ? demande Oratio. – **À toi de voir**, répond Lena. **Tout le monde** sera au courant. » Oratio réfléchit : « **J'accepte**, à condition que **vous parliez** de la réparation, pas de moi. »", "Das Telefon klingelt: Ein Fernsehsender will einen Bericht. „Soll ich annehmen?“, fragt Oratio. – „Das musst du entscheiden“, antwortet Lena. „Alle werden Bescheid wissen.“ Oratio überlegt: „Ich nehme an, unter der Bedingung, dass ihr über das Reparieren sprecht, nicht über mich.“"],
      ["Dans la rue, un inconnu lui serre la main : « **Félicitations**, monsieur ! J'ai lu votre histoire. **Pouvez-vous** réparer ma vieille télé ? » Oratio promet de passer. Il rentre à la boutique en **flottant** : il n'a jamais été aussi **connu**. Mais il sent aussi un petit **frisson** : trop de lumière, parfois, attire les ombres.", "Auf der Straße schüttelt ihm ein Unbekannter die Hand: „Glückwunsch, mein Herr! Ich habe Ihre Geschichte gelesen. Können Sie meinen alten Fernseher reparieren?“ Oratio verspricht, vorbeizukommen. Er kehrt schwebend in den Laden zurück: Noch nie war er so bekannt. Aber er spürt auch einen kleinen Schauer: Zu viel Licht zieht manchmal Schatten an."]
    ], "→ Le jour du reportage, quelqu'un frappe à la porte arrière."),
    voc("Les médias", [["les actualités / l'info", "Nachrichten"], ["un journal / un quotidien", "Zeitung / Tageszeitung"], ["un article", "Artikel"], ["un journaliste", "Journalist"], ["les réseaux sociaux", "soziale Netzwerke"], ["une fausse information", "Falschmeldung"], ["la presse", "Presse"], ["un reportage", "Reportage"]]),
    voc("La société", [["l'inégalité (f.)", "Ungleichheit"], ["le chômage", "Arbeitslosigkeit"], ["le logement", "Wohnraum"], ["l'éducation (f.)", "Bildung"], ["la santé publique", "öffentliche Gesundheit"], ["un citoyen", "Bürger"], ["le vote", "Wahl"], ["la grève", "Streik"]]),
    voc("L'environnement", [["le réchauffement climatique", "Klimaerwärmung"], ["les énergies renouvelables", "erneuerbare Energien"], ["la pollution", "Verschmutzung"], ["le recyclage", "Recycling"], ["les déchets", "Müll"], ["durable", "nachhaltig"], ["les émissions de CO₂", "CO₂-Ausstoß"], ["protéger", "schützen"]]),
    ex([
      ["Les réseaux sociaux influencent l'opinion publique.", "Soziale Netzwerke beeinflussen die öffentliche Meinung."],
      ["Il faut réduire nos émissions de CO₂.", "Wir müssen unseren CO₂-Ausstoß senken."],
      ["Cette information est fausse : elle a été démentie.", "Diese Information ist falsch: sie wurde dementiert."]
    ]),
    dlg("Un débat", [
      ["A", "Penses-tu que les réseaux sociaux soient dangereux ?", "Hältst du soziale Netzwerke für gefährlich?"],
      ["B", "Certes, il y a des risques, mais ils permettent aussi de s'informer rapidement.", "Zwar gibt es Risiken, aber sie erlauben auch, sich schnell zu informieren."],
      ["A", "À condition de vérifier les sources !", "Vorausgesetzt, man prüft die Quellen!"]
    ]),
    D.krass([
      ["**Presse:** *le quotidien* (Tageszeitung), *l'hebdomadaire* (Wochenblatt), *le magazine*, *le journal*. **Fernsehen:** *la chaîne*, *le reportage*, *le journal télévisé* (Nachrichten).", "*quotidien, hebdomadaire, magazine*"],
      ["**Das Gender-Problem:** *un journaliste / une journaliste* – im Französischen ändert sich der Artikel, nicht das Wort. Beim Doppelpunkt-Gendern im Deutschen gibt es keine Entsprechung.", "*un/une journaliste* : article variable."],
      ["**Selon / d'après** + Quelle: *Selon le journal…* – Zitieren mit **Konditional** für unsichere Infos: *Le président serait malade.* (angeblich).", "*Selon…* / *conditionnel journalistique*"]
    ]),
    D.tief(["Vertiefung: Medien", "Approfondissement : médias"], [
      ["**Kanäle:** *la presse écrite, la télévision, la radio, Internet, les réseaux sociaux (m. pl.)*. *Je lis les actualités sur mon téléphone.*", "**Médias**"],
      ["**Textsorten:** *un article, un reportage, une interview, un éditorial, une brève (Kurzmeldung), une chronique.*", "**Genres**"],
      ["**Nachrichten-Konditional:** *Le gouvernement aurait décidé…* (angeblich), *Il y aurait trois blessés.* Man vermeidet Fakten, die nicht bestätigt sind.", "**Conditionnel journalistique**"],
      ["**Kritisch lesen:** *une source, vérifier une information, une fausse information (fake news), le biais.*", "**Esprit critique**"]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Un journal a publié un article sur Oratio.", true, "Le journal a publié."),
      tf("Oratio refuse la télévision tout de suite.", false, "Il accepte à condition…"),
      tf("Le présentateur parle à la radio.", true, "À la radio locale.")
    ]),
    xg("Übung 1 – Wortschatz", "Exercice 1 – Vocabulaire", [
    mc("*Le réchauffement climatique* =", ["Klimaerwärmung", "Wetterbericht", "Heizung", "Recycling"], 0, "Klimaerwärmung."),
    mc("*Une fausse information* =", ["Nachricht", "Falschmeldung", "Artikel", "Quelle"], 1, "Falschmeldung."),
    mc("*Durable* =", ["haltbar/nachhaltig", "dunkel", "hart", "teuer"], 0, "nachhaltig."),
    gap("Il faut ___ la nature. (schützen)", "protéger", "protéger."),
    gap("Les ___ renouvelables. (Energien)", "énergies", "énergies."),
    gap("La ___ des enseignants. (Streik)", "grève", "grève."),
    ord(["Il", "faut", "réduire", "la", "pollution", "."], "Il faut réduire la pollution .", "il faut + Inf."),
    mat([["les déchets", "Müll"], ["le citoyen", "Bürger"], ["le vote", "Wahl"], ["l'inégalité", "Ungleichheit"], ["le reportage", "Reportage"]])
  ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gc("Tageszeitung. → Un ___ . (quotidien)", "quotidien", "un quotidien."),
      gc("Nachrichten (TV). → Le journal ___ . (télévisé)", "télévisé", "journal télévisé."),
      gc("Laut der Zeitung. → ___ le journal. (Selon)", "Selon", "selon."),
      mc("Wozu dient der Konditional in Nachrichten?", ["für Fakten", "für unbestätigte Informationen", "für Befehle"], 1, "conditionnel journalistique."),
      mc("Wie sagt man „Kurzmeldung“?", ["une brève", "un éditorial", "une chronique"], 0, "brève."),
      ord(["Selon", "le", "journal,", "il", "ouvre."], "Selon le journal, il ouvre.")
    ])
  ]
});
})();
