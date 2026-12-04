// Französischkurs B1 – Lektionen.
(function(){
var D = FZ, p = D.p, h = D.h, tip = D.tip, warn = D.warn, ul = D.ul, tb = D.tb, ex = D.ex, voc = D.voc, dlg = D.dlg, mc = D.mc, gap = D.gap, ord = D.ord, mat = D.mat, xg = D.xg, tf = D.tf, gn = D.gn, gc = D.gc;

D.add({ id: "b1-subjonctif", lv: "B1", t: ["Der subjonctif présent", "Le subjonctif présent"], s: ["Bildung und Auslöser: Wunsch, Pflicht, Gefühl, Zweifel.", "Formes et emplois."], k: "subjonctif konjunktiv il faut que je veux que bien que pour que avant que",
  b: [
    D.story("Il faut que tu écoutes", [
      ["Le studio est silencieux. Garnier ferme les rideaux et allume une petite lampe. Il faut que tout le monde **s'assoie** et que personne ne **parle**. Odile n'est pas là, mais Oratio **souhaite qu'**elle **puisse** entendre aussi.", "Das Studio ist still. Garnier zieht die Vorhänge zu und schaltet eine kleine Lampe an. Alle sollen sich setzen, und niemand soll sprechen. Odile ist nicht da, aber Oratio wünscht, dass auch sie zuhören könnte."],
      ["« Il faut que vous **écoutiez** la cassette, dit Garnier. Il est important que vous **sachiez** la vérité avant de partir. » Oratio **veut que** Lena reste près de lui. Hugo **a peur que** ce soit un piège. Karim, lui, **doute que** Garnier dise tout.", "„Sie müssen die Kassette anhören“, sagt Garnier. „Es ist wichtig, dass Sie die Wahrheit erfahren, bevor Sie abreisen.“ Oratio will, dass Lena bei ihm bleibt. Hugo hat Angst, dass es eine Falle ist. Karim zweifelt daran, dass Garnier alles sagt."],
      ["Lena **craint que** l'enregistrement **soit** trop triste. « Il vaut mieux que nous le **fassions** doucement, **sans que** personne **pleure** trop fort. » Karim **propose que** chacun **note** un mot qui le frappe. « **Pourvu que** la cassette **marche** encore ! » dit Hugo.", "Lena fürchtet, dass die Aufnahme zu traurig sein könnte. „Es ist besser, dass wir es leise tun, ohne dass jemand zu laut weint.“ Karim schlägt vor, dass jeder ein Wort notiert, das ihn trifft. „Hoffentlich funktioniert die Kassette noch!“, sagt Hugo."],
      ["Garnier pose la cassette dans un vieux lecteur. « Avant que vous **entendiez** la voix de Marcel, je tiens à dire une chose : je souhaite que vous me **pardonniez**. » Oratio hésite : « Pour que je **puisse** vous pardonner, il faut que je **comprenne**. » Garnier **appuie** sur « Lecture ».", "Garnier legt die Kassette in ein altes Abspielgerät. „Bevor Sie Marcels Stimme hören, möchte ich eines sagen: Ich wünsche, dass Sie mir verzeihen.“ Oratio zögert: „Damit ich Ihnen verzeihen kann, muss ich verstehen.“ Garnier drückt auf ‚Wiedergabe‘."],
      ["Un petit bruit de bande, puis un souffle. On entend une chaise, une toux, une phrase lointaine : « Il est probable que vous **ne comprendrez pas** tout de suite. » Oratio **serre** le bras de Lena. « **Bien qu'**il **soit** mort depuis trente ans, c'est comme s'il était là. »", "Ein leises Bandrauschen, dann ein Atmen. Man hört einen Stuhl, einen Husten, einen fernen Satz: „Wahrscheinlich werden Sie nicht gleich alles verstehen.“ Oratio drückt Lenas Arm. „Obwohl er seit dreißig Jahren tot ist, ist es, als wäre er da.“"]
    ], "→ La voix de Marcel est calme. Elle commence par : « Mon cher ami… »"),
    p("Der **subjonctif** steht nach bestimmten Ausdrücken in einem Nebensatz mit **que**. Er drückt aus, dass etwas **gewünscht, nötig, gefühlt oder bezweifelt** wird – nicht einfach eine Tatsache."),
    h("Bildung"),
    p("Stamm der **ils**-Form im Präsens + **-e, -es, -e, -ions, -iez, -ent**. Für nous und vous entspricht er bei regelmäßigen Verben dem imparfait."),
    tb(["", "parler", "finir", "prendre"], [
      ["que je", "parle", "finisse", "prenne"], ["que tu", "parles", "finisses", "prennes"], ["qu'il", "parle", "finisse", "prenne"],
      ["que nous", "parlions", "finissions", "prenions"], ["que vous", "parliez", "finissiez", "preniez"], ["qu'ils", "parlent", "finissent", "prennent"]
    ]),
    h("Unregelmäßige Verben"),
    tb(["Infinitiv", "que je …", "que nous …"], [
      ["être", "sois", "soyons"], ["avoir", "aie", "ayons"], ["aller", "aille", "allions"], ["faire", "fasse", "fassions"],
      ["pouvoir", "puisse", "puissions"], ["savoir", "sache", "sachions"], ["vouloir", "veuille", "voulions"]
    ]),
    h("Wann steht der subjonctif?"),
    tb(["Auslöser", "Beispiel"], [
      ["Notwendigkeit: il faut que, il est important que", "Il faut que tu partes."],
      ["Wunsch, Wille: vouloir que, souhaiter que", "Je veux que tu viennes."],
      ["Gefühl: être content que, regretter que, avoir peur que", "Je suis content que tu sois là."],
      ["Zweifel: douter que, il est possible que", "Je doute qu'il vienne."],
      ["Konjunktionen: pour que, avant que, bien que, à condition que, jusqu'à ce que", "Je t'explique pour que tu comprennes."]
    ]),
    warn("Gleiches Subjekt in beiden Teilen → **Infinitiv** statt subjonctif: *Je veux partir.* (nicht: je veux que je parte). Bei verschiedenen Subjekten: *Je veux que tu partes.*"),
    tip("Bei **penser que / croire que / il est sûr que** (Sicherheit) steht der **indicatif**. In der Verneinung oder Frage dagegen oft der subjonctif: *Je ne pense pas qu'il soit prêt.*"),
    dlg("Avant le départ", [
      ["A", "Il faut que nous partions avant huit heures.", "Wir müssen vor acht Uhr losfahren."],
      ["B", "Bien que je sois fatigué, je suis prêt.", "Obwohl ich müde bin, bin ich bereit."],
      ["A", "Je veux que tu prennes ton passeport.", "Ich möchte, dass du deinen Pass mitnimmst."]
    ]),
    D.krass([
      ["**Subjonctif ist Pflicht** nach *il faut que, vouloir que, avant que, pour que, bien que*. Im Deutschen entspricht ihm oft der Konjunktiv I – aber das Französische benutzt ihn viel **häufiger** und auch für ganz normale Wünsche.", "*subjonctif* obligatoire après *il faut que*."],
      ["**Bildung:** *ils*-Form im Präsens, -ent weg + Endungen -e, -es, -e, -ions, -iez, -ent. *ils parlent → que je parle*. **nous/vous** wie imparfait: *que nous parlions*.", "*ils* présent – *-ent* + -e, -es, -e, -ions, -iez, -ent."],
      ["**Kein Subjonctif bei gleichem Subjekt:** *Je veux partir.* (Infinitiv) – aber: *Je veux que tu partes.* Ein Klassiker der Prüfungen.", "Même sujet → infinitif ; sujets différents → subjonctif."]
    ]),
    D.tief(["Vertiefung: Wann Subjonctif?", "Approfondissement : quand le subjonctif ?"], [
      ["**Wille/Notwendigkeit:** *il faut que, vouloir que, exiger que, il est nécessaire que.* **Gefühl:** *être content que, avoir peur que, regretter que.* **Zweifel:** *douter que, il est possible que.*", "**Volonté, sentiment, doute**"],
      ["**Konjunktionen:** *avant que, pour que, afin que, bien que, quoique, à condition que, jusqu'à ce que, sans que.* Immer Subjonctif!", "**Conjonctions + subjonctif**"],
      ["**Unregelmäßige Stämme:** *être → sois, aies, sois, soyons, soyez, soient; avoir → aie…, aller → aille, faire → fasse, pouvoir → puisse, savoir → sache, vouloir → veuille.*", "**Irréguliers** : *sois, aie, aille, fasse, puisse, sache*"],
      ["**Kein Subjonctif:** nach *penser que, croire que, espérer que* (positiv) → Indikativ. *Je pense qu'il vient.* Aber verneint/gefragt: *Je ne pense pas qu'il vienne.*", "*penser que* + indicatif ; *ne pas penser que* + subjonctif."]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Hugo a peur d'un piège.", true, "Il a peur que ce soit un piège."),
      tf("Karim fait totalement confiance à Garnier.", false, "Il doute."),
      tf("Garnier veut que Oratio lui pardonne.", true, "Je souhaite que vous me pardonniez.")
    ]),
    xg("Übung 1 – Subjonctif", "Exercice 1 – Subjonctif", [
    gap("Il faut que tu ___ . (partir)", "partes", "que tu partes."),
    gap("Je veux que vous ___ ici. (être)", "soyez", "soyez."),
    gap("Bien qu'il ___ malade, il travaille. (être)", "soit", "soit."),
    gap("Il faut que je ___ mes devoirs. (faire)", "fasse", "fasse."),
    gap("Je suis content que tu ___ là. (être)", "sois", "sois."),
    mc("Welcher Satz braucht den subjonctif?", ["Je pense qu'il vient.", "Il faut qu'il vienne.", "Je sais qu'il vient.", "Il dit qu'il vient."], 1, "il faut que → subjonctif."),
    mc("Gleiches Subjekt: Je veux ___ .", ["que je parte", "partir", "que partir", "je partir"], 1, "Infinitiv."),
    ord(["Il", "faut", "que", "nous", "partions", "."], "Il faut que nous partions .", "il faut que + subjonctif."),
    mat([["que je sois", "dass ich sei"], ["que j'aie", "dass ich habe"], ["que j'aille", "dass ich gehe"], ["que je fasse", "dass ich mache"], ["que je puisse", "dass ich könne"]])
  ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gn("Il faut que tu ___ . (écouter, subjonctif)", "écoutes", "que tu écoutes."),
      gn("Je veux que vous ___ . (être, subjonctif)", "soyez", "que vous soyez."),
      gn("Avant qu'il ___ . (partir, subjonctif)", "parte", "qu'il parte."),
      gn("Il faut que j'___ . (aller, subjonctif)", "aille", "que j'aille."),
      mc("Welcher Satz ist richtig?", ["Je veux que tu viens.", "Je veux que tu viennes.", "Je veux tu viennes."], 1, "vouloir que + subjonctif."),
      mc("Wann KEIN Subjonctif?", ["Il faut que", "Je pense que", "Bien que"], 1, "penser que + indicatif."),
      ord(["Il", "faut", "que", "tu", "écoutes."], "Il faut que tu écoutes.")
    ])
  ]
});
D.add({ id: "b1-plusqueparfait", lv: "B1", t: ["Plus-que-parfait und Zeitenfolge", "Le plus-que-parfait"], s: ["Vorvergangenheit: etwas war schon passiert.", "Antériorité dans le passé."], k: "plus-que-parfait vorvergangenheit j'avais mange j'etais alle zeitenfolge",
  b: [
    D.story("Marcel avait déjà compris", [
      ["La cassette **tournait** lentement. Au début, la voix de Marcel **était** fatiguée. Il **avait** longtemps hésité avant d'enregistrer ce message. Il **avait** écrit trois versions du texte, puis il **avait** tout jeté. Maintenant, il parlait simplement, du fond du cœur.", "Die Kassette lief langsam. Am Anfang klang Marcels Stimme müde. Er hatte lange gezögert, bevor er diese Nachricht aufnahm. Er hatte drei Fassungen des Textes geschrieben und dann alles weggeworfen. Jetzt sprach er einfach, aus tiefstem Herzen."],
      ["Sur la cassette, Marcel raconte : « Quand Garnier père **est venu** me voir, j'**avais déjà** décidé de ne pas vendre. J'**avais compris** qu'il voulait la radio pour l'argent. Mais il **avait** aussi **perdu** sa femme, et il **n'avait pas** dormi depuis des semaines. J'**aurais dû** lui parler plus tôt. »", "Auf der Kassette erzählt Marcel: „Als Garnier senior mich besuchte, hatte ich schon entschieden, nicht zu verkaufen. Ich hatte verstanden, dass er das Radio wegen des Geldes wollte. Aber er hatte auch seine Frau verloren und seit Wochen nicht geschlafen. Ich hätte früher mit ihm sprechen sollen.“"],
      ["« J'**avais cru** longtemps que l'argent résolvait tout. Mais quand Odile **est tombée** malade, j'**ai compris** que seule sa voix comptait. **Après qu'**elle **s'était endormie**, j'**ai fabriqué** la radio, pièce par pièce, pour qu'elle ne soit jamais seule. J'**aurais voulu** le lui dire. »", "„Ich hatte lange geglaubt, dass Geld alles löst. Aber als Odile krank wurde, habe ich begriffen, dass nur ihre Stimme zählt. Nachdem sie eingeschlafen war, habe ich das Radio gebaut, Teil für Teil, damit sie nie allein ist. Ich hätte es ihr gerne gesagt.“"],
      ["« Après qu'il **fut parti**, j'ai installé un dernier circuit. J'**avais construit** la radio pour Odile, **elle** qui **avait perdu** l'ouïe d'une oreille. Je lui ai écrit : « Si tu m'**avais écouté**, tu **aurais compris**. » Mais je n'ai jamais envoyé cette lettre. »", "„Nachdem er gegangen war, baute ich eine letzte Schaltung ein. Ich hatte das Radio für Odile gebaut, die auf einem Ohr ihr Gehör verloren hatte. Ich schrieb ihr: ‚Wenn du auf mich gehört hättest, hättest du verstanden.‘ Aber ich habe diesen Brief nie abgeschickt.“"],
      ["Garnier a **baissé** la tête. Il n'**avait jamais su** tout cela. Hugo **avait déjà essuyé** une larme et Karim **avait cessé** de respirer. Oratio, lui, **avait déjà deviné** une partie de l'histoire, mais pas la fin. Il décide d'appeler Odile sur-le-champ et de lui **faire écouter** la cassette.", "Garnier hat den Kopf gesenkt. Er hatte das alles nie gewusst. Hugo hatte sich schon eine Träne abgewischt, und Karim hatte aufgehört zu atmen. Oratio hatte einen Teil der Geschichte schon erraten, aber nicht das Ende. Er beschließt, sofort Odile anzurufen und ihr die Kassette vorzuspielen."]
    ], "→ Odile pose sa main sur la radio. Elle pleure doucement."),
    p("Das **plus-que-parfait** (Plusquamperfekt) beschreibt etwas, das **vor** einem anderen Ereignis in der Vergangenheit schon passiert war. Bildung: **imparfait von avoir/être + Partizip**."),
    tb(["avoir", "être"], [["j'avais mangé", "j'étais allé(e)"], ["tu avais fini", "tu étais arrivé(e)"], ["il avait fait", "il était parti"], ["nous avions vu", "nous étions restés"], ["vous aviez dit", "vous étiez venus"], ["ils avaient pris", "elles s'étaient levées"]]),
    ex([
      ["Quand je suis arrivé, le film avait déjà commencé.", "Als ich ankam, hatte der Film schon begonnen."],
      ["Elle m'a dit qu'elle avait perdu ses clés.", "Sie sagte mir, sie habe ihre Schlüssel verloren."],
      ["Nous étions déjà partis quand il a appelé.", "Wir waren schon gegangen, als er anrief."],
      ["Si j'avais su, je serais venu.", "Wenn ich es gewusst hätte, wäre ich gekommen.", "si + plus-que-parfait → conditionnel passé (irreale Vergangenheit)."]
    ]),
    h("Conditionnel passé"),
    p("**conditionnel von avoir/être + Partizip**: *j'aurais mangé, je serais parti.* Er drückt Unwirkliches in der Vergangenheit, Bedauern oder Vorwürfe aus."),
    ex([["J'aurais dû t'écouter.", "Ich hätte auf dich hören sollen."], ["Tu aurais pu m'aider !", "Du hättest mir helfen können!"]]),
    voc("Signalwörter", [["déjà", "schon"], ["pas encore", "noch nicht"], ["auparavant", "zuvor"], ["avant que / avant de", "bevor"], ["après avoir + Partizip", "nachdem"]]),
    D.krass([
      ["**Plus-que-parfait** = *avoir/être* im Imparfait + Partizip: *j'avais fini, elle était partie*. Er drückt aus, was **vorher** passiert war – eine „Vorvergangenheit“, die im Deutschen genauso heißt: Plusquamperfekt.", "*plus-que-parfait* = imparfait de l'auxiliaire + participe."],
      ["**Mit si:** *Si tu m'avais écouté, tu aurais compris.* Hier folgt der **Konditional der Vergangenheit** – in der Mathematik könnte man sagen: *si + plus-que-parfait → conditionnel passé*.", "*si + plus-que-parfait → conditionnel passé*"],
      ["**Angleichung** wie beim passé composé: *Elle était partie. Les lettres qu'il avait écrites.*", "Accord comme au passé composé."]
    ]),
    D.tief(["Vertiefung: Vorvergangenheit", "Approfondissement : antériorité"], [
      ["**Faustregel:** Zuerst geschah A (plus-que-parfait), dann B (passé composé): *Quand je suis arrivé, il était déjà parti.*", "**Règle** : A (pqp) avant B (pc)."],
      ["**Wichtige Signalwörter:** *déjà, avant, quand, après que, ne … pas encore.* *Je n'avais pas encore mangé quand il a téléphoné.*", "**Marqueurs** : *déjà, avant, pas encore*"],
      ["**Literarisch:** Nach *après que* steht korrekt der **Indikativ**, nicht der Subjonctif: *Après qu'il est parti* (nicht *soit parti*). Viele Franzosen machen diesen Fehler.", "*après que* + **indicatif** !"],
      ["**Reflexiv:** *Elle s'était levée tôt.* *Ils s'étaient disputés.* Das Hilfsverb ist immer *être*.", "**Pronominaux** : *s'était levée*"]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Marcel avait déjà décidé de ne pas vendre.", true, "J'avais déjà décidé."),
      tf("La radio était pour Garnier.", false, "Pour Odile."),
      tf("Marcel a envoyé la lettre.", false, "Il ne l'a jamais envoyée.")
    ]),
    xg("Übung 1 – Plus-que-parfait", "Exercice 1 – Plus-que-parfait", [
    gap("Quand je suis arrivé, il ___ déjà parti. (avoir/être, imp.)", "était", "il était parti."),
    gap("Elle avait ___ ses clés. (perdre)", "perdu", "perdu."),
    gap("Nous ___ déjà mangé. (avoir, imp.)", "avions", "nous avions."),
    gap("Si j'avais su, je ___ venu. (être, cond.)", "serais", "je serais venu."),
    mc("*J'avais fini* ist …", ["passé composé", "plus-que-parfait", "imparfait", "futur"], 1, "avais + Partizip."),
    mc("Irreale Vergangenheit: Si j'avais su, je …", ["viendrais", "serais venu", "suis venu", "venais"], 1, "conditionnel passé."),
    ord(["Il", "avait", "déjà", "fini", "quand", "je", "suis", "arrivé", "."], "Il avait déjà fini quand je suis arrivé .", "Vorvergangenheit."),
    mat([["j'avais vu", "ich hatte gesehen"], ["j'étais parti", "ich war gegangen"], ["j'aurais dû", "ich hätte sollen"], ["tu aurais pu", "du hättest können"]])
  ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gn("avoir → J'___ déjà fini. (imparfait von avoir)", "avais", "j'avais."),
      gn("être → Elle ___ partie. (imparfait von être)", "était", "elle était."),
      gn("Si tu m'___ écouté… (avoir, imparfait)", "avais", "si tu m'avais."),
      mc("Was ist früher?", ["Quand je suis arrivé, il était parti.", "Quand je suis arrivé, il partait."], 0, "était parti = vorher."),
      mc("Nach *après que* steht korrekt …", ["Subjonctif", "Indicatif", "Conditionnel"], 1, "après que + indicatif."),
      ord(["Il", "avait", "déjà", "décidé."], "Il avait déjà décidé.")
    ])
  ]
});
D.add({ id: "b1-indirekt", lv: "B1", t: ["Indirekte Rede", "Le discours rapporté"], s: ["Aussagen, Fragen und Befehle wiedergeben; Zeitverschiebung.", "Rapporter ce qu'on a dit."], k: "indirekte rede discours rapporte il a dit que demande si zeitverschiebung",
  b: [
    D.story("Il a dit que…", [
      ["Le soir, tout le monde est rentré à Lyon avec la cassette. Odile les attendait devant la porte. Elle **avait préparé** une soupe. « Alors ? demande-t-elle. **Qu'est-ce que** vous avez découvert ? – **Que** Marcel t'aimait, mamie », dit Hugo.", "Am Abend sind alle mit der Kassette nach Lyon zurückgekehrt. Odile wartete vor der Tür. Sie hatte eine Suppe gekocht. „Und? Was habt ihr entdeckt?“, fragt sie. – „Dass Marcel dich liebte, Oma“, sagt Hugo."],
      ["Odile raconte à Lena ce qu'elle **a entendu**. « Marcel **disait que** cette radio **était** un cadeau. Il m'**a demandé si** je l'**entendais**. J'**ai répondu que** oui, mais que j'**avais peur**. Il m'**a promis qu'**il **reviendrait**. Et il est revenu, chaque soir, pendant trente ans. »", "Odile erzählt Lena, was sie gehört hat. „Marcel sagte, dieses Radio sei ein Geschenk. Er fragte mich, ob ich es hörte. Ich antwortete, ja, aber dass ich Angst hätte. Er versprach mir, er würde zurückkommen. Und er kam zurück, jeden Abend, dreißig Jahre lang.“"],
      ["Karim **explique que** la cassette **contient** vingt minutes de message. Lena **précise que** Garnier **a promis** de tout raconter. Oratio **ajoute qu'**ils **ont décidé** de ne pas vendre la radio. « **Il m'a demandé si** je **voulais** la reprendre à Munich. – **Et tu as répondu** ? – **Que** non, bien sûr ! »", "Karim erklärt, dass die Kassette zwanzig Minuten Nachricht enthält. Lena präzisiert, dass Garnier versprochen hat, alles zu erzählen. Oratio fügt hinzu, dass sie beschlossen haben, das Radio nicht zu verkaufen. „Er hat mich gefragt, ob ich es nach München mitnehmen wolle.“ – „Und was hast du geantwortet?“ – „Dass nein, natürlich!“"],
      ["Oratio écoute. Garnier **demande** : « **Qu'est-ce que** vous allez faire de la radio ? » Oratio **répond** qu'il **ne sait pas encore**. Karim **ajoute** que ce n'**est** pas à eux de décider. Lena **conclut** que la radio **appartient** à Odile.", "Oratio hört zu. Garnier fragt: „Was werden Sie mit dem Radio tun?“ Oratio antwortet, dass er es noch nicht wisse. Karim fügt hinzu, dass es nicht an ihnen sei, zu entscheiden. Lena schließt, dass das Radio Odile gehöre."],
      ["Odile **dit à Oratio qu'**elle **voulait** écouter la cassette seule. Elle **a demandé** qu'on **la laisse** un moment dans le salon. Tout le monde **a obéi**. Dans la cuisine, personne n'osait **parler**. Seule la voix de Marcel passait **sous** la porte, très douce.", "Odile sagt Oratio, dass sie die Kassette allein hören wollte. Sie bat darum, sie einen Moment im Wohnzimmer allein zu lassen. Alle gehorchten. In der Küche wagte niemand zu sprechen. Nur Marcels Stimme drang unter der Tür hindurch, ganz sanft."]
    ], "→ Odile demande à tout le monde de se taire. Elle veut écouter."),
    p("Im Französischen wird die indirekte Rede mit dem **Indikativ** gebildet (nicht dem Konjunktiv wie im Deutschen). Steht das einleitende Verb in der Vergangenheit, **verschieben** sich Zeiten und Zeitangaben."),
    tb(["Direkt", "Indirekt (einleitendes Verb im Präsens)", "Indirekt (einleitendes Verb in der Vergangenheit)"], [
      ["« Je suis fatigué. »", "Il dit qu'il est fatigué.", "Il a dit qu'il **était** fatigué."],
      ["« J'ai fini. »", "Il dit qu'il a fini.", "Il a dit qu'il **avait fini**."],
      ["« Je partirai. »", "Il dit qu'il partira.", "Il a dit qu'il **partirait**."],
      ["« Je viens. »", "Il dit qu'il vient.", "Il a dit qu'il **venait**."]
    ]),
    h("Zeitangaben ändern sich"),
    tb(["direkt", "indirekt (Vergangenheit)"], [["aujourd'hui", "ce jour-là"], ["demain", "le lendemain"], ["hier", "la veille"], ["ici", "là"], ["maintenant", "alors"], ["la semaine prochaine", "la semaine suivante"]]),
    h("Fragen und Befehle"),
    ex([
      ["« Tu viens ? » → Il m'a demandé si je venais.", "Er fragte mich, ob ich komme."],
      ["« Que fais-tu ? » → Il m'a demandé ce que je faisais.", "Er fragte, was ich mache."],
      ["« Ferme la porte ! » → Il m'a dit de fermer la porte.", "Er sagte mir, ich solle die Tür schließen."]
    ]),
    tip("Fragewörter: **est-ce que / Ja-Nein** → *si*; **qu'est-ce que / que** → *ce que*; **qui est-ce qui** → *qui*; **qu'est-ce qui** → *ce qui*. Wortstellung wie im Aussagesatz, keine Inversion."),
    D.krass([
      ["**Zeitenverschiebung:** Wird im Hauptsatz eine Vergangenheit verwendet, rutscht der Nebensatz einen Schritt zurück: *Présent → imparfait*, *futur → conditionnel*, *passé composé → plus-que-parfait*.", "*présent → imparfait*, *futur → conditionnel*"],
      ["**Fragen indirekt:** *Il demande si je viens.* (ob) – *Il demande ce que je fais.* (was) – *Il demande qui vient.* (wer). **Nie Inversion** im Nebensatz!", "*si* = ob ; *ce que, qui* sans inversion."],
      ["**Zeitangaben ändern sich:** *aujourd'hui → ce jour-là, demain → le lendemain, hier → la veille, ici → là.*", "*hier → la veille*"]
    ]),
    D.tief(["Vertiefung: Indirekte Rede", "Approfondissement : discours indirect"], [
      ["**Aussage:** *Il dit : « Je viens. »* → *Il dit qu'il vient.* / *Il a dit qu'il venait.*", "**Déclaratif**"],
      ["**Frage:** *Elle demande : « Tu viens ? »* → *Elle demande si je viens.* / *Elle a demandé si je venais.*", "**Interrogatif**"],
      ["**Befehl:** *Il dit : « Viens ! »* → *Il dit de venir.* / *Il m'a dit de venir.* (de + Infinitiv)", "**Impératif** → de + infinitif"],
      ["**Verben:** *dire, demander, répondre, expliquer, ajouter, raconter, promettre, avouer.* Nach *promettre* und *dire de* oft: *Il m'a promis de venir.*", "**Verbes introducteurs**"]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Marcel a promis de revenir.", true, "Il a promis qu'il reviendrait."),
      tf("Oratio sait déjà quoi faire.", false, "Il ne sait pas encore."),
      tf("Lena dit que la radio appartient à Garnier.", false, "À Odile.")
    ]),
    xg("Übung 1 – Indirekte Rede", "Exercice 1 – Discours rapporté", [
    gap("Il a dit qu'il ___ fatigué. (être, imp.)", "était", "était."),
    gap("Elle a dit qu'elle ___ le lendemain. (partir, cond.)", "partirait", "partirait."),
    gap("Il m'a demandé ___ je venais. (ob)", "si", "si."),
    gap("Il m'a dit ___ fermer la porte. (zu)", "de", "dire de + Inf."),
    mc("« Demain » wird zu …", ["hier", "le lendemain", "aujourd'hui", "demain"], 1, "le lendemain."),
    mc("« Je pars. » → Il a dit qu'il …", ["part", "partait", "partira", "est parti"], 1, "partait."),
    ord(["Il", "a", "dit", "qu'", "il", "viendrait", "."], "Il a dit qu' il viendrait .", "Konditional als Futur der Vergangenheit."),
    mat([["la veille", "am Vortag"], ["le lendemain", "am Folgetag"], ["ce jour-là", "an jenem Tag"], ["alors", "damals/dann"]])
  ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gn("Il dit : « Je viens. » → Il dit qu'il ___ . (présent)", "vient", "il vient."),
      gn("Il a dit : « Je viens. » → Il a dit qu'il ___ . (imparfait)", "venait", "il venait."),
      gn("Elle demande : « Tu viens ? » → Elle demande ___ je viens. (ob)", "si", "si = ob."),
      mc("Wie wird „Viens !“ indirekt?", ["Il dit que je viens.", "Il dit de venir.", "Il dit si venir."], 1, "de + infinitif."),
      mc("Was wird aus „demain“?", ["hier", "le lendemain", "aujourd'hui"], 1, "demain → le lendemain."),
      ord(["Il", "a", "dit", "qu'il", "viendrait."], "Il a dit qu'il viendrait.")
    ])
  ]
});
D.add({ id: "b1-pronomen2", lv: "B1", t: ["Doppelte Pronomen und betonte Pronomen", "Pronoms combinés et toniques"], s: ["Reihenfolge: me le, le lui, y en; moi, toi, lui …", "Ordre des pronoms."], k: "doppelte pronomen reihenfolge je le lui donne betonte pronomen moi toi lui eux c'est moi",
  b: [
    D.story("Donne-la-lui", [
      ["Le lendemain matin, Garnier vient chez Odile avec des croissants. Il s'assoit au salon. Odile ouvre une vieille boîte à chaussures, pleine de lettres et de photos. « **Donne-les-moi** », dit Lena, qui l'a rejointe. Odile **les lui** passe une par une, sans un mot.", "Am nächsten Morgen kommt Garnier mit Croissants zu Odile. Er setzt sich ins Wohnzimmer. Odile öffnet einen alten Schuhkarton voller Briefe und Fotos. „Gib sie mir“, sagt Lena, die zu ihr gekommen ist. Odile reicht sie ihr eine nach der anderen, ohne ein Wort."],
      ["Odile se lève. « Garnier, **donnez-la-moi**. » Garnier hésite : « Quoi ? – La photo. » Il **la lui** tend. Odile la regarde longtemps. « Marcel, lui, **ne me l'a jamais montrée**. Pourquoi ? » Oratio répond : « Il voulait **vous la donner** un jour. Je pense qu'il **n'a pas osé**. »", "Odile steht auf. „Garnier, geben Sie sie mir.“ Garnier zögert: „Was?“ – „Das Foto.“ Er reicht es ihr. Odile betrachtet es lange. „Marcel hat es mir nie gezeigt. Warum?“ Oratio antwortet: „Er wollte es Ihnen eines Tages geben. Ich glaube, er hat sich nicht getraut.“"],
      ["« Cette lettre, tu **la lui** as montrée ? demande Lena à voix basse. – Jamais. Je **ne la lui** ai même pas ouverte. – Il faut **la lui** donner, maintenant. – Mais il est au salon ! – Justement. » Odile hésite. Puis elle **la lui** met dans les mains : « Fais-**le**, Lena, pour moi. »", "„Diesen Brief, hast du ihn ihm gezeigt?“, fragt Lena leise. – „Nie. Ich habe ihn ihm nicht einmal geöffnet.“ – „Du musst ihn ihm jetzt geben.“ – „Aber er ist im Wohnzimmer!“ – „Eben.“ Odile zögert. Dann legt sie ihn ihr in die Hände: „Tu es, Lena, für mich.“"],
      ["Hugo sort son téléphone. « On **le leur** envoie ? – Quoi ? – La vidéo de la cave. – **Envoyez-la-leur**, dit Odile. Ils ont le droit de savoir. » Hugo hésite : « À qui ? » Lena rit : « Aux gens de la rue Saint-Jean, bien sûr ! Ils **nous en** ont tant parlé. »", "Hugo holt sein Handy hervor. „Schicken wir es ihnen?“ – „Was?“ – „Das Video aus dem Keller.“ – „Schickt es ihnen“, sagt Odile. „Sie haben das Recht, es zu erfahren.“ Hugo zögert: „An wen?“ Lena lacht: „An die Leute aus der Rue Saint-Jean natürlich! Sie haben uns so viel davon erzählt.“"],
      ["Lena **la lui remet** en silence. Garnier l'ouvre à la fenêtre, lit une seule ligne et ne dit rien. Puis il la plie et **la range** dans sa poche, près du cœur. « Je **vous la rendrai** un jour, dit-il. – Non, garde-**la**, dit Odile. Elle **est à toi** maintenant. »", "Lena übergibt ihn ihm schweigend. Garnier öffnet ihn am Fenster, liest nur eine Zeile und sagt nichts. Dann faltet er ihn zusammen und steckt ihn nah am Herzen in die Tasche. „Ich gebe ihn Ihnen eines Tages zurück“, sagt er. – „Nein, behalte ihn“, sagt Odile. „Er gehört jetzt dir.“"]
    ], "→ Une voisine arrive avec un gâteau : « Je vous l'apporte ! »"),
    p("Mehrere Pronomen stehen in einer festen Reihenfolge vor dem Verb."),
    tb(["1", "2", "3", "4", "5"], [["me, te, se, nous, vous", "le, la, les", "lui, leur", "y", "en"]], "Merke: *me/te/nous/vous* vor *le/la/les*, aber *le/la/les* vor *lui/leur*."),
    ex([
      ["Il me le donne.", "Er gibt es mir."],
      ["Je le lui ai dit.", "Ich habe es ihm gesagt."],
      ["Je les leur envoie.", "Ich schicke sie ihnen."],
      ["Il y en a trois.", "Es gibt drei davon."],
      ["Donne-le-moi !", "Gib es mir!", "Im bejahten Imperativ: Verb-le-moi (me → moi)."]
    ]),
    h("Betonte Pronomen"),
    tb(["Person", "Form", "Gebrauch"], [
      ["ich / du", "moi / toi", "C'est moi. · Toi, tu viens ? · avec moi"],
      ["er / sie", "lui / elle", "Je pense à lui. · chez elle"],
      ["wir / ihr", "nous / vous", "Nous, nous restons."],
      ["sie (Pl.)", "eux / elles", "Je parle d'eux."]
    ]),
    ul(["nach Präpositionen: *avec toi, pour eux, chez moi*", "zur Betonung: *Moi, je préfère le thé.*", "nach c'est: *C'est lui.*", "bei Vergleichen: *Il est plus grand que moi.*", "*moi aussi, moi non plus*", "*moi-même, toi-même* (selbst)"]),
    warn("Bei **penser à, songer à, s'intéresser à + Person** nimmt man **à + betontes Pronomen**: *Je pense à lui.* (nicht: je lui pense)."),
    D.krass([
      ["**Reihenfolge der Pronomen:** me/te/nous/vous → **le/la/les** → **lui/leur** → y → en. *Il me le donne.* *Il le lui donne.* *Il m'en donne.* Das ist das schwerste Kapitel des Französischen – aber es folgt einer festen Regel.", "Ordre : *me/te/nous/vous, le/la/les, lui/leur, y, en*"],
      ["**Imperativ positiv:** Reihenfolge ändert sich! *Donne-le-moi !* (le vor moi), aber negativ *Ne me le donne pas !* Dazu: me → **moi**, te → **toi**.", "**Impératif positif** : *donne-le-moi*"],
      ["**Bindestriche:** *donnez-la-moi, envoyez-la-leur* – Jedes Pronomen wird mit Bindestrich verbunden. Im Alltag sagt man oft: *Donne-moi ça !*", "Traits d'union dans l'impératif."]
    ]),
    D.tief(["Vertiefung: Zwei Pronomen", "Approfondissement : deux pronoms"], [
      ["**Tabelle (Reihenfolge):** 1. *me, te, se, nous, vous* → 2. *le, la, les* → 3. *lui, leur* → 4. *y* → 5. *en*. **Aber:** *me/te* + *lui/leur* geht nie – ersetze durch *à moi*.", "**Ordre des pronoms**"],
      ["**Beispiele:** *Je te le dis.* *Je le lui dis.* *Je lui en parle.* *Il y en a trois.* *Il m'y a emmené.*", "**Exemples**"],
      ["**Passé composé:** beide Pronomen vor *avoir*: *Je le lui ai donné.* Partizip gleicht sich mit *le/la/les* an: *Je la lui ai donnée.*", "**Passé composé** : *Je la lui ai donnée.*"],
      ["**Verneinung:** *ne* vor dem ersten Pronomen, *pas* nach dem Verb: *Je ne le lui ai pas dit.*", "**Négation** : *ne le lui ai pas dit*"]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Odile demande la photo à Garnier.", true, "Donnez-la-moi."),
      tf("Marcel avait montré la photo à Odile.", false, "Il ne la lui avait jamais montrée."),
      tf("Hugo ne veut rien envoyer.", false, "Il demande à qui l'envoyer.")
    ]),
    xg("Übung 1 – Pronomen", "Exercice 1 – Pronoms", [
    gap("Il me ___ donne. (es)", "le", "me le."),
    gap("Je ___ ___ ai dit. (es ihm)", "le lui", "le lui."),
    gap("Viens avec ___ ! (mir)", "moi", "avec moi."),
    gap("C'est ___ . (er)", "lui", "C'est lui."),
    gap("Je pense à ___ . (ihn)", "lui", "penser à lui."),
    mc("Gib es mir!", ["Donne-moi-le !", "Donne-le-moi !", "Me le donne !", "Donne-me-le !"], 1, "Donne-le-moi."),
    mc("Richtige Reihenfolge:", ["Je lui le donne.", "Je le lui donne.", "Je donne le lui.", "Je le donne lui."], 1, "le vor lui."),
    ord(["Je", "le", "leur", "ai", "dit", "."], "Je le leur ai dit .", "Reihenfolge."),
    mat([["moi", "ich (betont)"], ["toi", "du (betont)"], ["lui", "er (betont)"], ["eux", "sie m. (betont)"], ["elles", "sie f. (betont)"]])
  ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gn("Il donne le livre à Marie. → Il ___ ___ donne. (le + lui)", "le lui", "le lui donne."),
      gc("Gib es mir! → Donne-___-moi ! (le)", "le", "donne-le-moi."),
      gc("Ich schicke es ihnen. → Je le ___ envoie. (leur)", "leur", "je le leur envoie."),
      mc("Welche Reihenfolge ist richtig?", ["Je lui le donne.", "Je le lui donne.", "Je donne le lui."], 1, "le vor lui."),
      mc("Welcher Imperativ ist richtig?", ["Donne-moi-le !", "Donne-le-moi !", "Me le donne !"], 1, "le vor moi."),
      ord(["Je", "la", "lui", "ai", "donnée."], "Je la lui ai donnée.")
    ])
  ]
});
D.add({ id: "b1-relativ2", lv: "B1", t: ["Zusammengesetzte Relativpronomen", "lequel, auquel, duquel"], s: ["Präposition + Relativpronomen: avec lequel, pour qui, ce qui, ce que, ce dont.", "Relatifs composés."], k: "relativpronomen lequel laquelle auquel duquel ce qui ce que ce dont ce a quoi",
  b: [
    D.story("Celui qui a tout compris", [
      ["Le dimanche, Odile invite tout le monde à déjeuner : Hugo, Lena, Karim, Garnier, Oratio. On met trois nappes sur la longue table. Odile cuisine toute la matinée. Dans la cuisine, il y a **ce qui** reste d'un gâteau et **ce que** Hugo a oublié de ranger.", "Am Sonntag lädt Odile alle zum Mittagessen ein: Hugo, Lena, Karim, Garnier, Oratio. Man legt drei Tischdecken auf den langen Tisch. Odile kocht den ganzen Vormittag. In der Küche liegt das, was von einem Kuchen übrig ist, und das, was Hugo vergessen hat wegzuräumen."],
      ["« Celui **qui** a tout compris, c'est Marcel », dit Odile. « **Ce qui** m'étonne, c'est qu'il ait attendu si longtemps. » Garnier hoche la tête : « **Ce dont** mon père parlait toujours, c'était cette amitié. Mais il ne savait pas **ce que** Marcel pensait. »", "„Derjenige, der alles verstanden hat, ist Marcel“, sagt Odile. „Was mich wundert, ist, dass er so lange gewartet hat.“ Garnier nickt: „Wovon mein Vater immer sprach, war diese Freundschaft. Aber er wusste nicht, was Marcel dachte.“"],
      ["« **Ce qui** me touche, c'est que Marcel ait pensé à moi jusqu'au bout, dit Odile. **Ce dont** je suis sûre, c'est que cette radio est la plus belle chose qu'il ait faite. **Ce que** je ne comprends pas, c'est pourquoi il n'a jamais rien dit. » Karim sourit : « Les gens qui aiment sont souvent **ceux qui** parlent le moins. »", "„Was mich berührt, ist, dass Marcel bis zuletzt an mich gedacht hat“, sagt Odile. „Wovon ich überzeugt bin, ist, dass dieses Radio das Schönste ist, was er gemacht hat. Was ich nicht verstehe, ist, warum er nie etwas gesagt hat.“ Karim lächelt: „Menschen, die lieben, sind oft die, die am wenigsten sprechen.“"],
      ["Oratio regarde la photo. « La personne **à laquelle** je pense en ce moment, c'est mon grand-père. Il aurait aimé cette histoire. » Lena sourit. « La maison **dans laquelle** il a grandi est encore là. On la visitera ensemble ? » Oratio **acquiesce**.", "Oratio betrachtet das Foto. „Die Person, an die ich gerade denke, ist mein Großvater. Er hätte diese Geschichte geliebt.“ Lena lächelt. „Das Haus, in dem er aufgewachsen ist, steht noch. Besuchen wir es zusammen?“ Oratio stimmt zu."],
      ["Après le café, Garnier se lève. « **Ce dont** je voudrais parler, c'est du futur. J'ai un projet pour la boutique de Marcel. » Oratio **lève** un sourcil. Lena le regarde, intriguée. « **Ce que** je propose n'est pas un contrat, dit Garnier, c'est une main tendue. »", "Nach dem Kaffee steht Garnier auf. „Worüber ich sprechen möchte, ist die Zukunft. Ich habe ein Projekt für Marcels Laden.“ Oratio hebt eine Augenbraue. Lena sieht ihn neugierig an. „Was ich vorschlage, ist kein Vertrag“, sagt Garnier, „es ist eine ausgestreckte Hand.“"]
    ], "→ Garnier propose un dernier voyage à Lyon."),
    p("Nach Präpositionen (avec, pour, dans, sur, sans …) benutzt man bei **Sachen** *lequel* (angeglichen), bei **Personen** meist *qui*."),
    tb(["", "m. Sg.", "f. Sg.", "m. Pl.", "f. Pl."], [["lequel", "lequel", "laquelle", "lesquels", "lesquelles"], ["à + lequel", "auquel", "à laquelle", "auxquels", "auxquelles"], ["de + lequel", "duquel", "de laquelle", "desquels", "desquelles"]]),
    ex([
      ["Le stylo avec lequel j'écris est cassé.", "Der Stift, mit dem ich schreibe, ist kaputt."],
      ["La personne avec qui je travaille est gentille.", "Die Person, mit der ich arbeite, ist nett."],
      ["Le projet auquel je pense est difficile.", "Das Projekt, an das ich denke, ist schwierig."],
      ["La maison près de laquelle j'habite est vieille.", "Das Haus, in dessen Nähe ich wohne, ist alt."]
    ]),
    h("Ohne Bezugswort: ce qui, ce que, ce dont, ce à quoi"),
    tb(["Pronomen", "Funktion", "Beispiel"], [
      ["ce qui", "Subjekt", "Je sais ce qui se passe."],
      ["ce que", "Objekt", "Dis-moi ce que tu veux."],
      ["ce dont", "de", "Voilà ce dont j'ai besoin."],
      ["ce à quoi", "à", "Je ne comprends pas ce à quoi il pense."]
    ]),
    tip("*dont* (de + Nomen) ist die kürzere Variante von *de + lequel* bei Personen und Sachen: *le livre dont je parle.* Bei **Besitz** heißt es **dont**: *l'homme dont la fille est médecin.*"),
    D.krass([
      ["**ce qui / ce que / ce dont** haben **keinen Bezugswort**: *Ce qui m'étonne* (was mich wundert), *ce que je veux* (was ich will), *ce dont j'ai besoin* (was ich brauche). Im Deutschen heißen sie „was / wovon / worüber“.", "*ce qui, ce que, ce dont* sans antécédent."],
      ["**lequel / laquelle / lesquels / lesquelles** nach Präposition für **Sachen**: *le projet pour lequel je travaille.* Mit *à* und *de* verschmelzen sie: *auquel, duquel*.", "*préposition + lequel* (choses)."],
      ["**Personen:** *la personne à qui je pense* (nicht *à laquelle*, aber beides ist erlaubt). **Aber:** *Le livre auquel je pense* (nur Sachen).", "*à qui* (personnes) / *auquel* (choses)."]
    ]),
    D.tief(["Vertiefung: Komplexe Relativsätze", "Approfondissement : relatives complexes"], [
      ["**ce qui / ce que:** *Je ne comprends pas ce qui se passe.* (Subjekt) *Je ne comprends pas ce que tu dis.* (Objekt)", "**ce qui (sujet) / ce que (objet)**"],
      ["**ce dont:** *Voilà ce dont je parlais.* *C'est ce dont j'ai peur.* *Je sais ce dont il a besoin.*", "**ce dont**"],
      ["**Präposition + lequel:** *la maison dans laquelle, le moment pendant lequel, l'idée à laquelle, les raisons pour lesquelles, la table sur laquelle*.", "**Préposition + lequel**"],
      ["**Weiblich/Plural:** *laquelle, lesquels, lesquelles; auxquels, auxquelles; desquels, desquelles.* Das sind die Formen, die man am häufigsten falsch schreibt.", "**Formes** : *auxquelles, desquels*"]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Odile dit que Marcel a tout compris.", true, "Celui qui a tout compris, c'est Marcel."),
      tf("Garnier père connaissait les pensées de Marcel.", false, "Il ne savait pas ce que Marcel pensait."),
      tf("Lena veut visiter une maison avec Oratio.", true, "On la visitera ensemble ?")
    ]),
    xg("Übung 1 – Relativpronomen", "Exercice 1 – Pronoms relatifs", [
    gap("Le stylo avec ___ j'écris… (Sache, m.)", "lequel", "lequel."),
    gap("La personne avec ___ je travaille… (Person)", "qui", "qui."),
    gap("Le projet ___ je pense… (à + lequel)", "auquel", "auquel."),
    gap("Je sais ___ se passe. (Subjekt)", "ce qui", "ce qui."),
    gap("Dis-moi ___ tu veux. (Objekt)", "ce que", "ce que."),
    mc("Voilà ___ j'ai besoin.", ["ce que", "ce qui", "ce dont", "ce à quoi"], 2, "avoir besoin de → ce dont."),
    mc("L'homme ___ la fille est médecin…", ["que", "dont", "qui", "où"], 1, "Besitz → dont."),
    ord(["La", "maison", "dans", "laquelle", "j'", "habite", "."], "La maison dans laquelle j' habite .", "Präposition + laquelle."),
    mat([["lequel", "welcher (m.)"], ["auxquelles", "denen (f. Pl.)"], ["duquel", "von dem"], ["ce dont", "wovon"]])
  ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gn("___ me plaît, c'est la musique. (Subjekt, was)", "Ce qui", "Ce qui."),
      gn("Je sais ___ tu veux. (Objekt, was)", "ce que", "ce que."),
      gn("C'est ___ j'ai besoin. (wovon)", "ce dont", "ce dont."),
      gc("La maison dans ___ il a grandi. (laquelle/lequel)", "laquelle", "maison = weiblich."),
      mc("Wie sagt man „die Idee, an die ich denke“?", ["l'idée à laquelle je pense", "l'idée que je pense", "l'idée dont je pense"], 0, "penser à → à laquelle."),
      ord(["Voilà", "ce", "dont", "j'ai", "besoin."], "Voilà ce dont j'ai besoin.")
    ])
  ]
});
D.add({ id: "b1-gerondif", lv: "B1", t: ["Gérondif und Partizip Präsens", "Le gérondif et le participe présent"], s: ["en + -ant: gleichzeitig, Art und Weise, Bedingung.", "Exprimer la simultanéité."], k: "gerondif participe present en parlant en marchant ant gleichzeitigkeit",
  b: [
    D.story("En marchant vers la Saône", [
      ["Le train de Paris arrive à Lyon à la tombée de la nuit. Les quatre amis sortent de la gare **en parlant** tous en même temps. Il fait froid, mais personne ne se plaint. Ils décident de rentrer à pied **en suivant** la rivière.", "Der Zug aus Paris kommt bei Einbruch der Nacht in Lyon an. Die vier Freunde verlassen den Bahnhof und reden alle gleichzeitig. Es ist kalt, aber niemand beklagt sich. Sie beschließen, zu Fuß am Fluss entlang nach Hause zu gehen."],
      ["Le soir, ils **rentrent** à Lyon. Oratio marche **en chantant** une vieille chanson. Lena **rit** : « Tu chantes faux **en riant** ! » À la Saône, ils s'assoient. Oratio, **regardant** l'eau, murmure : « **En écoutant** la voix de Marcel, j'ai compris que je n'étais pas seul. »", "Am Abend kehren sie nach Lyon zurück. Oratio geht singend eine alte Melodie. Lena lacht: „Du singst falsch, während du lachst!“ An der Saône setzen sie sich. Oratio murmelt beim Blick aufs Wasser: „Als ich Marcels Stimme hörte, habe ich begriffen, dass ich nicht allein war.“"],
      ["Hugo, **en courant** devant eux, **trébuche** et rit : « **En tombant**, j'ai trouvé une pièce de deux euros ! » Lena **en riant** lui tend la main. Karim **en sifflant** une chanson, imite un vieux marchand. « Quelle bande ! dit Oratio. **En vous regardant**, j'oublie mes soucis. »", "Hugo, der vor ihnen herrennt, stolpert und lacht: „Beim Hinfallen habe ich ein Zwei-Euro-Stück gefunden!“ Lena reicht ihm lachend die Hand. Karim ahmt pfeifend ein Lied nach wie ein alter Händler. „Was für eine Truppe!“, sagt Oratio. „Wenn ich euch ansehe, vergesse ich meine Sorgen.“"],
      ["Karim, **en s'asseyant**, sort une bouteille. « Ce n'est pas du vin. C'est de l'eau de la fontaine de la place Bellecour. **En buvant**, on se souvient. » Oratio **sourit**. « **En voyant** ces lumières, je pense à Munich. Mais je pense aussi à Lyon. » Il **sait** maintenant qu'il a deux maisons.", "Karim holt sich setzend eine Flasche hervor. „Das ist kein Wein. Es ist Wasser vom Brunnen am Place Bellecour. Beim Trinken erinnert man sich.“ Oratio lächelt. „Beim Anblick dieser Lichter denke ich an München. Aber ich denke auch an Lyon.“ Er weiß jetzt, dass er zwei Zuhause hat."],
      ["Ils s'arrêtent devant un petit pont de pierre. Oratio **en regardant** l'eau pense au vieux pont de la cassette. « **En réfléchissant**, dit-il, je crois que c'était ici, le premier soir. » Lena sourit. Elle prend sa main **en silence**. Il n'y a plus de mots, seulement la rivière.", "Sie bleiben vor einer kleinen Steinbrücke stehen. Oratio denkt beim Blick aufs Wasser an die alte Brücke aus der Kassette. „Wenn ich nachdenke“, sagt er, „glaube ich, dass es hier war, am ersten Abend.“ Lena lächelt. Sie nimmt schweigend seine Hand. Es gibt keine Worte mehr, nur noch den Fluss."]
    ], "→ Les lumières de Lyon s'allument une à une."),
    p("Das **gérondif** (**en + Verb-ant**) drückt aus, dass zwei Handlungen **gleichzeitig** passieren oder wie etwas geschieht. Das Subjekt ist in beiden Teilen dasselbe."),
    p("Bildung: Stamm der **nous**-Form + **-ant**: nous parlons → *en parlant*, nous finissons → *en finissant*, nous prenons → *en prenant*."),
    tb(["Ausnahmen", "gérondif"], [["être", "en étant"], ["avoir", "en ayant"], ["savoir", "en sachant"]]),
    ex([
      ["Il mange en regardant la télé.", "Er isst und sieht dabei fern."],
      ["Elle est tombée en courant.", "Sie ist beim Laufen gestürzt."],
      ["En travaillant bien, tu réussiras.", "Wenn du gut arbeitest, wirst du Erfolg haben.", "Bedingung."],
      ["Il a appris le français en écoutant des chansons.", "Er hat Französisch gelernt, indem er Lieder hörte.", "Mittel / Art und Weise."]
    ]),
    h("Partizip Präsens (ohne en)"),
    p("Ohne *en* ersetzt es oft einen Relativsatz, vor allem in der Schriftsprache: *Les élèves étudiant le français …* (= qui étudient). Das Adjektivparticip wird angeglichen: *une histoire amusante*."),
    warn("Nach **en** steht das Verb **nie** in einer anderen Form. Achtung: *Je l'ai vu en sortant* kann bedeuten, dass **ich** oder **er** ausging – bei Unklarheit lieber ein Relativsatz."),
    voc("Nützlich", [["tout en + -ant", "und dabei, obwohl"], ["en passant", "im Vorbeigehen"], ["en attendant", "in der Zwischenzeit"], ["chemin faisant", "unterwegs"]]),
    D.krass([
      ["**Gérondif** = *en* + Verbstamm (*nous*-Form) + **-ant**: *en parlant, en finissant, en faisant*. Er beschreibt **Gleichzeitigkeit** oder **Art und Weise**: *Il parle en marchant.* (Er spricht beim Gehen.)", "*en* + radical + *-ant*"],
      ["**Ein Subjekt für beide Handlungen!** *En marchant, il chante.* – Beide Verben gehören zum selben Subjekt. Sonst: *Pendant que je marchais, il chantait.*", "Même sujet pour les deux actions."],
      ["**Nur drei unregelmäßig:** *être → en étant, avoir → en ayant, savoir → en sachant.* Alle anderen folgen der Regel.", "Irréguliers : *étant, ayant, sachant*"]
    ]),
    D.tief(["Vertiefung: Gérondif und Partizip Präsens", "Approfondissement : gérondif et participe présent"], [
      ["**Gérondif (mit *en*):** *Il travaille en écoutant de la musique.* Er sagt, **wie/wann** etwas passiert.", "**Gérondif** : manière, simultanéité"],
      ["**Participe présent (ohne *en*):** *un homme parlant français* = *un homme qui parle français*. Eher literarisch/schriftlich, ersetzt oft einen Relativsatz.", "**Participe présent** : style soutenu."],
      ["**Bedingung:** *En travaillant plus, tu réussirais.* (Wenn du mehr arbeitetest …) – das Gérondif kann auch Bedingung, Ursache oder Gegensatz ausdrücken.", "Gérondif : condition, cause, opposition."],
      ["**Redewendungen:** *en même temps, en passant, chemin faisant, tout en parlant* (während man spricht – betont Gleichzeitigkeit).", "**Expressions** : *tout en parlant*"]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Oratio chante en marchant.", true, "En chantant."),
      tf("Karim boit du vin.", false, "De l'eau de la fontaine."),
      tf("Oratio pense à Munich et à Lyon.", true, "Je pense à Munich… Lyon.")
    ]),
    xg("Übung 1 – Gérondif", "Exercice 1 – Gérondif", [
    gap("Il mange en ___ la télé. (regarder)", "regardant", "regardant."),
    gap("Elle chante en ___ . (marcher)", "marchant", "marchant."),
    gap("En ___ bien, tu réussiras. (travailler)", "travaillant", "travaillant."),
    gap("En ___ à la maison, j'ai vu Paul. (rentrer)", "rentrant", "rentrant."),
    mc("Der gérondif von *finir*:", ["en finant", "en finissant", "en finisant", "en finissent"], 1, "nous finissons."),
    mc("Der gérondif von *être*:", ["en étant", "en être", "en sant", "en étais"], 0, "en étant."),
    ord(["Il", "apprend", "en", "écoutant", "des", "chansons", "."], "Il apprend en écoutant des chansons .", "Mittel."),
    mat([["en mangeant", "beim Essen"], ["en partant", "beim Weggehen"], ["en lisant", "beim Lesen"], ["en dormant", "beim Schlafen"]])
  ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gn("parler → Il marche en ___ . (gérondif)", "parlant", "en parlant."),
      gn("finir → En ___ , il est parti. (gérondif)", "finissant", "finiss-ant."),
      gn("faire → En ___ du sport, on reste en forme. (gérondif)", "faisant", "fais-ant."),
      gn("être → En ___ jeune, il rêvait. (gérondif)", "étant", "en étant."),
      mc("Welcher Satz ist richtig?", ["Elle chante en marchant.", "Elle chante marchant.", "Elle chante à marcher."], 0, "en + -ant."),
      ord(["Il", "sourit", "en", "regardant", "l'eau."], "Il sourit en regardant l'eau.")
    ])
  ]
});
D.add({ id: "b1-passiv", lv: "B1", t: ["Das Passiv und Alternativen", "La voix passive"], s: ["être + Partizip, par/de, on und reflexive Ersatzformen.", "Passif et équivalents."], k: "passiv voix passive etre participe par on se vend",
  b: [
    D.story("La radio est réparée", [
      ["Oratio **a travaillé** toute la nuit. Le condensateur **a été soudé**, les fils **ont été vérifiés** un par un et le boîtier **a été nettoyé** avec soin. À l'aube, la radio **est posée** sur la table, brillante comme neuve. Hugo, qui **a été réveillé** par le bruit, descend en pyjama.", "Oratio hat die ganze Nacht gearbeitet. Der Kondensator wurde eingelötet, die Kabel wurden eins nach dem anderen überprüft und das Gehäuse wurde sorgfältig gereinigt. Im Morgengrauen steht das Radio auf dem Tisch, glänzend wie neu. Hugo, der vom Lärm geweckt wurde, kommt im Pyjama herunter."],
      ["Le lendemain, la radio **est installée** dans le salon d'Odile. « Elle **a été réparée** par un Allemand ! » dit Hugo en riant. Odile **est émue**. « Marcel **serait fier**. Cette radio **sera écoutée** par toute la rue. » Elle appuie sur le bouton. La voix de Marcel **est entendue** dans la pièce.", "Am nächsten Tag wird das Radio in Odiles Wohnzimmer aufgestellt. „Es wurde von einem Deutschen repariert!“, sagt Hugo lachend. Odile ist gerührt. „Marcel wäre stolz. Dieses Radio wird von der ganzen Straße gehört werden.“ Sie drückt den Knopf. Marcels Stimme wird im Raum gehört."],
      ["« Elle **est vendue** ? demande-t-il. – Non, elle **est offerte**, dit Oratio. Elle **sera gardée** ici, pour toujours. – Par qui ? – Par la famille. » Lena **est invitée** à tourner le bouton. La première chanson **est diffusée** : une vieille valse, tendre et lente.", "„Wird es verkauft?“, fragt er. – „Nein, es wird verschenkt“, sagt Oratio. „Es wird hier bleiben, für immer.“ – „Von wem?“ – „Von der Familie.“ Lena wird eingeladen, den Knopf zu drehen. Das erste Lied wird gesendet: ein alter Walzer, zärtlich und langsam."],
      ["Garnier **est invité** à rester pour le dîner. Oratio **est félicité** par tout le monde. Lena dit : « On dit que la meilleure réparation, c'est celle qui **est faite** avec le cœur. » Oratio rougit : « C'est la radio qui m'a réparé. »", "Garnier wird eingeladen, zum Abendessen zu bleiben. Oratio wird von allen beglückwünscht. Lena sagt: „Man sagt, die beste Reparatur sei die, die mit dem Herzen gemacht wird.“ Oratio wird rot: „Das Radio hat mich repariert.“"],
      ["Dans la rue, les voisins **ont été attirés** par la musique. Ils **sont invités** à entrer. En quelques minutes, le salon d'Odile est plein de monde. On danse, on rit, on pleure. Oratio, **félicité** par tous, rougit comme un enfant. Karim filme la scène **en secret**.", "Auf der Straße wurden die Nachbarn von der Musik angelockt. Sie werden zum Eintreten eingeladen. Innerhalb weniger Minuten ist Odiles Wohnzimmer voller Menschen. Man tanzt, lacht, weint. Oratio, von allen beglückwünscht, wird rot wie ein Kind. Karim filmt die Szene heimlich."]
    ], "→ Garnier annonce qu'il a une dernière surprise."),
    p("Das Passiv wird mit **être + Partizip** gebildet; das Partizip richtet sich nach dem Subjekt. Der Handelnde wird mit **par** (selten **de**) angeschlossen."),
    ex([
      ["Le livre est écrit par un auteur célèbre.", "Das Buch wird von einem berühmten Autor geschrieben."],
      ["La maison a été construite en 1990.", "Das Haus wurde 1990 gebaut."],
      ["Les clés seront trouvées demain.", "Die Schlüssel werden morgen gefunden."],
      ["Il est respecté de tous.", "Er wird von allen geachtet.", "de bei Gefühlen/Zuständen."]
    ]),
    tb(["Zeit", "Beispiel"], [["Präsens", "est fait"], ["passé composé", "a été fait"], ["imparfait", "était fait"], ["futur", "sera fait"], ["conditionnel", "serait fait"]]),
    h("Alternativen im Alltag"),
    p("Das Französische vermeidet das Passiv gern:"),
    ul(["**on** + aktiv: *On parle français ici.* (statt: Französisch wird hier gesprochen)", "**reflexiv**: *Ça se dit. Ça se vend bien. Le vin se boit frais.*", "**Aktiv** mit Subjektwechsel: *Un chien l'a mordu.* (statt: Er wurde von einem Hund gebissen)"]),
    warn("Nur **direkte Objekte** können Subjekt eines Passivsatzes werden: *Il donne un livre à Marie* → *Un livre est donné à Marie* (nicht: Marie est donnée…)."),
    D.krass([
      ["**Passiv** = *être* + Partizip (gleicht sich an!) + *par* (von): *La radio est réparée par Oratio.* Wie im Deutschen „wird repariert“ – aber das Französische bevorzugt oft **on** oder die aktive Form.", "*être* + participe + *par*"],
      ["**On statt Passiv:** *On parle français ici.* (Hier wird Französisch gesprochen.) Das ist **viel häufiger** als das Passiv und klingt natürlicher.", "*on* remplace souvent le passif."],
      ["**Pronominales Passiv:** *Ça se dit.* *Le vin blanc se boit frais.* Auch das ist typisch französisch.", "*se* + verbe = passif."]
    ]),
    D.tief(["Vertiefung: Passiv", "Approfondissement : le passif"], [
      ["**Alle Zeiten:** *est réparée* (Präsens), *a été réparée* (passé composé), *sera réparée* (Futur), *était réparée* (Imparfait). Immer *être* in der gewünschten Zeit.", "**Toutes les temps**"],
      ["**Wer kann ein Passiv bilden?** Nur Verben mit **direktem Objekt**: *Il aime Marie* → *Marie est aimée.* Aber nicht: *Il parle à Marie* (indirekt).", "COD seulement."],
      ["**Agens mit par/de:** *par* bei Handlungen (*écrit par Marcel*), *de* bei Zuständen/Gefühlen (*aimé de tous, entouré de amis*).", "*par* (action) / *de* (état)"],
      ["**Alternativen:** *se faire* + Infinitiv (*Il s'est fait voler*) – eher Umgangssprache, Passiv mit Erlebnisaspekt.", "*se faire* + infinitif"]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("La radio est dans le salon d'Odile.", true, "Dans le salon."),
      tf("Oratio dit que la radio l'a réparé.", true, "C'est la radio qui m'a réparé."),
      tf("Garnier n'est pas invité.", false, "Il est invité à dîner.")
    ]),
    xg("Übung 1 – Passiv", "Exercice 1 – Passif", [
    gap("La maison ___ construite en 1990. (a été / est)", "a été", "a été construite."),
    gap("Le livre est écrit ___ un auteur. (von)", "par", "par."),
    gap("Les clés ___ trouvées demain. (futur)", "seront", "seront."),
    gap("On ___ français ici. (parler)", "parle", "on parle."),
    mc("Reflexiver Ersatz: Das verkauft sich gut →", ["Ça vend bien.", "Ça se vend bien.", "Ça est vendu bien.", "Il vend bien."], 1, "se vendre."),
    mc("Wie steht das Partizip?", ["La porte est ouvert.", "La porte est ouverte.", "La porte est ouvrir.", "La porte a ouverte."], 1, "Angleichung."),
    ord(["La", "ville", "a", "été", "détruite", "."], "La ville a été détruite .", "passé composé passif."),
    mat([["est fait", "wird gemacht"], ["a été fait", "wurde gemacht"], ["sera fait", "wird gemacht werden"], ["serait fait", "würde gemacht"]])
  ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gc("La radio ___ réparée. (est/a)", "est", "être + participe."),
      gc("Les lettres ___ écrites par Marcel. (a été/ont été)", "ont été", "Pluriel."),
      gc("Garnier ___ invité. (est/sera, jetzt)", "est", "présent."),
      mc("Welche Form ist Passiv?", ["Il répare la radio.", "La radio est réparée.", "La radio répare."], 1, "être + participe."),
      mc("Wie sagt man „Hier spricht man Französisch“?", ["On parle français ici.", "Français est parlé ici.", "Ici se parle on français."], 0, "on."),
      ord(["La", "radio", "a", "été", "réparée."], "La radio a été réparée.")
    ])
  ]
});
D.add({ id: "b1-konnektoren", lv: "B1", t: ["Verbinder und Meinung äußern", "Connecteurs et opinion"], s: ["Gegensatz, Grund, Folge, Zweck; seine Meinung höflich sagen.", "Argumenter simplement."], k: "konnektoren verbinder connecteurs cependant pourtant donc parce que car mais meinung a mon avis selon moi",
  b: [
    D.story("Parce que, bien que, donc", [
      ["Le soir de la fête, Garnier prépare son discours. Il écrit, rature, recommence. **D'abord**, il veut remercier Odile. **Ensuite**, il veut s'excuser. **Enfin**, il veut proposer quelque chose. Mais **comment** dire tout cela sans paraître faux ?", "Am Abend des Festes bereitet Garnier seine Rede vor. Er schreibt, streicht, beginnt von vorn. Erstens will er Odile danken. Zweitens will er sich entschuldigen. Schließlich will er etwas vorschlagen. Aber wie soll er das alles sagen, ohne unaufrichtig zu wirken?"],
      ["Garnier lève son verre. « **D'abord**, merci. **Ensuite**, je dois avouer : **bien que** j'aie voulu cette radio, je n'ai jamais pensé à Marcel. **Cependant**, **grâce à** vous, je comprends. **Donc**, voici ma proposition : je vous offre le laboratoire de mon père, **afin que** vous continuiez son travail. »", "Garnier hebt sein Glas. „Erstens: danke. Zweitens muss ich gestehen: Obwohl ich dieses Radio wollte, habe ich nie an Marcel gedacht. Dennoch verstehe ich dank Ihnen. Daher mein Vorschlag: Ich schenke Ihnen das Labor meines Vaters, damit Sie seine Arbeit fortsetzen.“"],
      ["« **Parce que** mon père a eu peur, dit-il, **il a laissé** passer trente ans. **Si bien que** nous avons tous perdu du temps. **Mais** rien n'est trop tard : **tant que** vous êtes là, **tant que** la radio chante, **il reste** une chance. **Par conséquent**, je vous propose un nouveau départ. »", "„Weil mein Vater Angst hatte“, sagt er, „hat er dreißig Jahre verstreichen lassen. Sodass wir alle Zeit verloren haben. Aber nichts ist zu spät: solange Sie da sind, solange das Radio singt, bleibt eine Chance. Folglich schlage ich Ihnen einen Neuanfang vor.“"],
      ["Silence. **Puisque** Oratio ne répond pas, Lena parle : « **Parce qu'**il vit à Munich, il ne peut pas rester. **Mais** il peut revenir **chaque fois que** vous l'inviterez. » Garnier sourit : « **Alors**, que ce soit un pont, et non une frontière. »", "Stille. Da Oratio nicht antwortet, spricht Lena: „Weil er in München lebt, kann er nicht bleiben. Aber er kann jedes Mal zurückkommen, wenn Sie ihn einladen.“ Garnier lächelt: „Also soll es eine Brücke sein und keine Grenze.“"],
      ["Oratio regarde Lena. Lena regarde Odile. Odile regarde la radio. Tout le monde attend sa réponse. Il pense à Munich, à son atelier, à son grand-père. « **Puisque** vous êtes tous là, dit-il enfin, je ne peux plus hésiter. » Son cœur bat très vite.", "Oratio sieht Lena an. Lena sieht Odile an. Odile sieht das Radio an. Alle warten auf seine Antwort. Er denkt an München, an seine Werkstatt, an seinen Großvater. „Da ihr alle da seid“, sagt er endlich, „kann ich nicht mehr zögern.“ Sein Herz schlägt sehr schnell."]
    ], "→ Oratio dit oui. Mais à une condition."),
    tb(["Funktion", "Verbinder"], [
      ["Grund", "parce que, car, puisque, comme, à cause de, grâce à"],
      ["Folge", "donc, alors, c'est pourquoi, par conséquent"],
      ["Gegensatz", "mais, pourtant, cependant, en revanche, alors que"],
      ["Zugeständnis", "bien que (+ subjonctif), même si, malgré"],
      ["Zweck", "pour (+ Inf.), pour que (+ subjonctif), afin de"],
      ["Reihenfolge", "d'abord, ensuite, puis, enfin, finalement"],
      ["Ergänzung", "de plus, en outre, par ailleurs, aussi"]
    ]),
    ex([
      ["Je reste à la maison parce qu'il pleut.", "Ich bleibe zu Hause, weil es regnet."],
      ["Il pleut, donc je prends mon parapluie.", "Es regnet, also nehme ich meinen Regenschirm."],
      ["Il est riche, pourtant il n'est pas heureux.", "Er ist reich, trotzdem ist er nicht glücklich."],
      ["Paul aime le sport, en revanche Marie préfère lire.", "Paul mag Sport, dagegen liest Marie lieber."],
      ["Grâce à toi, j'ai réussi.", "Dank dir habe ich es geschafft."]
    ]),
    h("Meinung äußern"),
    voc("Formules", [
      ["À mon avis, …", "Meiner Meinung nach, …"], ["Selon moi, …", "Meiner Ansicht nach, …"], ["Je pense que … / Je trouve que …", "Ich denke / finde, dass …"],
      ["Je suis d'accord (avec toi).", "Ich stimme (dir) zu."], ["Je ne suis pas d'accord.", "Ich bin nicht einverstanden."], ["Il me semble que …", "Mir scheint, dass …"], ["D'un côté … de l'autre …", "Einerseits … andererseits …"]
    ]),
    tip("Bei *parce que* steht eine Begründung auf die Frage „Warum?“. *Car* ist schriftlich und steht nie am Satzanfang. *Puisque* nennt einen Grund, der dem Gegenüber bekannt ist."),
    D.krass([
      ["**Konnektoren** machen aus Sätzen Argumentationen: *car* (denn), *donc* (also), *pourtant* (dennoch), *cependant* (jedoch), *en effet* (tatsächlich), *d'ailleurs* (übrigens).", "**Connecteurs logiques**"],
      ["**Nach *bien que* / *afin que* / *pour que*** steht der **Subjonctif**; nach *parce que / puisque / car* der **Indikativ**. *Bien que je sois fatigué, je viens.*", "*bien que* + subj. ; *parce que* + indic."],
      ["**Gliederung:** *d'abord, ensuite, puis, enfin* – im Deutschen „erstens, zweitens …“. In Prüfungen unverzichtbar.", "*d'abord, ensuite, enfin*"]
    ]),
    D.tief(["Vertiefung: Satzverbinder", "Approfondissement : mots de liaison"], [
      ["**Ursache:** *parce que, car, puisque, comme, grâce à* (positiv), *à cause de* (negativ). *Grâce à toi, j'ai réussi.*", "**Cause**"],
      ["**Folge:** *donc, alors, par conséquent, c'est pourquoi, si bien que.* *Il pleut, donc je reste.*", "**Conséquence**"],
      ["**Gegensatz:** *mais, pourtant, cependant, en revanche, alors que, tandis que.* *Lui, il aime Paris, alors que moi je préfère Lyon.*", "**Opposition**"],
      ["**Absicht & Bedingung:** *pour que, afin que* + Subj.; *à condition que, pourvu que* + Subj.; *si* + Indic.", "**But et condition**"]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Garnier offre le laboratoire de son père.", true, "Je vous offre le laboratoire."),
      tf("Oratio refuse tout de suite.", false, "Il ne répond pas."),
      tf("Lena dit que Oratio peut revenir.", true, "Il peut revenir.")
    ]),
    xg("Übung 1 – Verbinder", "Exercice 1 – Connecteurs", [
    gap("Je reste ici ___ qu'il pleut. (weil)", "parce", "parce que."),
    gap("Il pleut, ___ je prends un parapluie. (also)", "donc", "donc."),
    gap("Il est riche, ___ il est malheureux. (trotzdem)", "pourtant", "pourtant."),
    gap("___ à toi, j'ai réussi. (Dank)", "Grâce", "grâce à."),
    mc("*Bien que* verlangt …", ["indicatif", "subjonctif", "futur", "Infinitiv"], 1, "bien que + subjonctif."),
    mc("„Dagegen“ heißt …", ["en revanche", "donc", "puisque", "enfin"], 0, "en revanche."),
    ord(["À", "mon", "avis", ",", "c'", "est", "une", "bonne", "idée", "."], "À mon avis , c' est une bonne idée .", "Meinung."),
    mat([["cependant", "jedoch"], ["de plus", "außerdem"], ["donc", "also"], ["finalement", "schließlich"], ["selon moi", "meiner Ansicht nach"]])
  ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gn("Ich bleibe, ___ ich müde bin. (obwohl: bien ___)", "que", "bien que + subj."),
      gc("Er kam, ___ du ihn gerufen hast. (weil: puisque)", "puisque", "puisque + indicatif."),
      gn("___ à toi, j'ai réussi. (dank)", "Grâce", "grâce à."),
      mc("Welcher Konnektor ist negativ?", ["grâce à", "à cause de", "car"], 1, "à cause de = negativ."),
      mc("Welcher Satz ist richtig?", ["Bien que je suis fatigué.", "Bien que je sois fatigué.", "Bien que je serais fatigué."], 1, "bien que + subjonctif."),
      ord(["Il", "pleut,", "donc", "je", "reste."], "Il pleut, donc je reste.")
    ])
  ]
});
D.add({ id: "b1-gesundheit", lv: "B1", t: ["Gesundheit und Arzt", "La santé et chez le médecin"], s: ["Körperteile, Symptome, Apotheke, Termin beim Arzt.", "Parler de sa santé."], k: "gesundheit arzt apotheke krank schmerzen fieber medicament sante corps tete mal",
  b: [
    D.story("Chez le médecin", [
      ["Hugo est resté couché toute la nuit. Il **a mal à la tête** et **mal au ventre**. Il n'**a** pas d'**appétit**. « **Je me sens** très fatigué, dit-il. – Tu as sûrement **attrapé froid** à la Saône, dit Odile. Je **téléphone** au docteur. »", "Hugo ist die ganze Nacht im Bett geblieben. Er hat Kopfschmerzen und Bauchschmerzen. Er hat keinen Appetit. „Ich fühle mich sehr müde“, sagt er. – „Du hast dich sicher an der Saône erkältet“, sagt Odile. „Ich rufe den Arzt an.“"],
      ["Le lendemain, Hugo **tousse** beaucoup. Odile appelle le **médecin**. Le docteur Mercier arrive avec sa **sacoche**. « Où avez-vous **mal** ? – J'ai **mal à la gorge** et **mal à la tête**. – Avez-vous de la **fièvre** ? » Il prend la **température** : 38,5. « Vous avez une **grippe**. **Reposez-vous** et buvez beaucoup. »", "Am nächsten Tag hustet Hugo stark. Odile ruft den Arzt. Dr. Mercier kommt mit seiner Tasche. „Wo haben Sie Schmerzen?“ – „Ich habe Halsschmerzen und Kopfschmerzen.“ – „Haben Sie Fieber?“ Er misst die Temperatur: 38,5. „Sie haben eine Grippe. Ruhen Sie sich aus und trinken Sie viel.“"],
      ["Pendant la visite, le docteur Mercier regarde la gorge de Hugo avec une petite lampe. « **Ouvrez** grand la bouche. Dites « Ah ». » Hugo obéit. « **Respirez** profondément. » Le docteur écoute son dos avec le stéthoscope. « **Rien de grave**, dit-il. Quelques jours de repos, et ça ira. »", "Während der Untersuchung sieht Doktor Mercier mit einer kleinen Lampe in Hugos Hals. „Öffnen Sie den Mund weit. Sagen Sie ‚Ah‘.“ Hugo gehorcht. „Atmen Sie tief ein.“ Der Arzt hört mit dem Stethoskop seinen Rücken ab. „Nichts Schlimmes“, sagt er. „Ein paar Tage Ruhe, und es geht wieder.“"],
      ["Il écrit une **ordonnance** : « Prenez **un comprimé** trois fois par jour, **après les repas**. » Hugo grimace : « Pas de **piqûre** ? – Non ! » Le docteur rit. Odile le **raccompagne** à la porte : « Combien je vous dois ? – **Rien**, madame. C'est **mon plaisir**. » Il part en sifflant.", "Er schreibt ein Rezept: „Nehmen Sie dreimal täglich eine Tablette, nach den Mahlzeiten.“ Hugo verzieht das Gesicht: „Keine Spritze?“ – „Nein!“ Der Arzt lacht. Odile begleitet ihn zur Tür: „Was schulde ich Ihnen?“ – „Nichts, Madame. Es ist mir ein Vergnügen.“ Er geht pfeifend davon."],
      ["À la pharmacie, Oratio demande les médicaments. La pharmacienne lui explique : « Un comprimé matin et soir. **Évitez** le froid. Et n'oubliez pas : beaucoup de thé chaud avec du miel ! » Hugo, au lit, boit son thé et regarde un dessin animé. Il **va déjà mieux**, mais il n'ose pas le dire.", "In der Apotheke fragt Oratio nach den Medikamenten. Die Apothekerin erklärt ihm: „Eine Tablette morgens und abends. Meiden Sie die Kälte. Und vergessen Sie nicht: viel heißen Tee mit Honig!“ Hugo trinkt im Bett seinen Tee und sieht einen Zeichentrickfilm. Es geht ihm schon besser, aber er traut sich nicht, es zu sagen."]
    ], "→ Quelques jours plus tard, Hugo est guéri. Il court dans l'escalier."),
    voc("Le corps", [["la tête", "Kopf"], ["le dos", "Rücken"], ["le ventre", "Bauch"], ["la gorge", "Hals/Rachen"], ["la main / le bras", "Hand / Arm"], ["la jambe / le pied", "Bein / Fuß"], ["l'œil / les yeux", "Auge / Augen"], ["la dent", "Zahn"]]),
    h("Schmerzen ausdrücken"),
    ex([
      ["J'ai mal à la tête.", "Ich habe Kopfschmerzen.", "avoir mal à + Körperteil: à la, au, aux, à l'."],
      ["Il a mal au dos.", "Er hat Rückenschmerzen."],
      ["Elle a mal aux dents.", "Sie hat Zahnschmerzen."],
      ["Je me suis fait mal à la main.", "Ich habe mir die Hand wehgetan."]
    ]),
    voc("Symptômes", [["la fièvre", "Fieber"], ["la toux", "Husten"], ["le rhume", "Schnupfen"], ["la grippe", "Grippe"], ["fatigué(e)", "müde"], ["avoir des vertiges", "Schwindel haben"], ["allergique à", "allergisch gegen"]]),
    voc("Chez le médecin / à la pharmacie", [
      ["une ordonnance", "ein Rezept"], ["un médicament", "ein Medikament"], ["un comprimé", "eine Tablette"], ["prendre trois fois par jour", "dreimal täglich nehmen"],
      ["Qu'est-ce qui ne va pas ?", "Was fehlt Ihnen?"], ["Depuis quand avez-vous mal ?", "Seit wann haben Sie Schmerzen?"], ["Respirez profondément.", "Atmen Sie tief."]
    ]),
    warn("**Notfall in Frankreich:** 15 = SAMU (Rettungsdienst), 18 = Feuerwehr, 112 = europäischer Notruf."),
    dlg("Chez le médecin", [
      ["Médecin", "Qu'est-ce qui ne va pas ?", "Was fehlt Ihnen?"],
      ["Patient", "J'ai mal à la gorge et j'ai de la fièvre depuis deux jours.", "Ich habe Halsschmerzen und seit zwei Tagen Fieber."],
      ["Médecin", "Je vais vous examiner. Voici une ordonnance : un comprimé trois fois par jour.", "Ich untersuche Sie. Hier ein Rezept: eine Tablette dreimal täglich."]
    ]),
    D.krass([
      ["**Schmerzen = „avoir mal à“** + bestimmter Artikel: *J'ai mal à la tête* (nicht *mon mal*). Nur mit **à** + Körperteil, nie mit *mes*.", "*avoir mal à* + article défini"],
      ["**In Frankreich** bekommt man nach dem Arztbesuch eine **Feuille de soins**, die man bei der **Sécurité sociale** einreicht. Die **Carte Vitale** (grüne Chipkarte) macht das heute elektronisch.", "*Carte Vitale* = carte d'assurance maladie."],
      ["**Apotheke:** Das grüne Kreuz bedeutet *pharmacie*. Apotheker **beraten** auch ohne Rezept – *Qu'est-ce que vous me conseillez ?*", "*pharmacie* = croix verte."]
    ]),
    D.tief(["Vertiefung: Körper und Gesundheit", "Approfondissement : corps et santé"], [
      ["**Körperteile:** *la tête, le cou, le bras, la main, le dos, le ventre, la jambe, le pied, l'œil (yeux), l'oreille.* *J'ai mal au dos.*", "**Corps**"],
      ["**Symptome:** *la fièvre, la toux, le rhume, la grippe, la douleur, des vertiges (Schwindel), les nausées.* *Je me sens mal.*", "**Symptômes**"],
      ["**Beim Arzt:** *prendre rendez-vous, une ordonnance, un comprimé, un sirop, un antibiotique, une consultation, un arrêt de travail (Krankschreibung).*", "**Chez le médecin**"],
      ["**Wichtige Sätze:** *Je ne me sens pas bien.* *Il faut que je voie un médecin.* *Où est la pharmacie de garde ?*", "**Phrases utiles**"]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Hugo a mal à la gorge et à la tête.", true, "Mal à la gorge et à la tête."),
      tf("Le médecin lui fait une piqûre.", false, "Non."),
      tf("Le médecin ne veut pas d'argent.", true, "Rien, c'est mon plaisir.")
    ]),
    xg("Übung 1 – Gesundheit", "Exercice 1 – Santé", [
    gap("J'ai mal ___ la tête. (à + la)", "à", "à la tête."),
    gap("Il a mal ___ dos. (à + le)", "au", "au dos."),
    gap("Elle a mal ___ dents. (à + les)", "aux", "aux dents."),
    gap("Le médecin donne une ___ . (Rezept)", "ordonnance", "ordonnance."),
    mc("*La toux* ist …", ["Fieber", "Husten", "Schnupfen", "Grippe"], 1, "toux = Husten."),
    mc("Die Rettung in Frankreich:", ["15", "17", "25", "99"], 0, "15 = SAMU."),
    ord(["J'", "ai", "mal", "à", "la", "gorge", "."], "J' ai mal à la gorge .", "mal à."),
    mat([["le dos", "Rücken"], ["la fièvre", "Fieber"], ["le rhume", "Schnupfen"], ["un comprimé", "Tablette"], ["la pharmacie", "Apotheke"]])
  ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gc("Ich habe Kopfschmerzen. → J'ai mal ___ la tête. (à)", "à", "mal à."),
      gc("Er hat Fieber. → Il a de la ___ . (fièvre)", "fièvre", "la fièvre."),
      gc("Krankschreibung. → Un ___ de travail. (arrêt)", "arrêt", "arrêt de travail."),
      mc("Welches Kreuz hat die Apotheke?", ["rot", "grün", "blau"], 1, "croix verte."),
      mc("Wie sagt man „Ich muss zum Arzt“?", ["Il faut que je voie un médecin.", "Je dois voir médecin.", "J'ai mal médecin."], 0, "il faut que + subj."),
      ord(["J'ai", "mal", "à", "la", "gorge."], "J'ai mal à la gorge.")
    ])
  ]
});
D.add({ id: "b1-alltag", lv: "B1", t: ["Wohnung, Bank und Behörden", "Logement, banque, administration"], s: ["Miete, Reparaturen, Konto, Formulare, Beschwerden.", "Se débrouiller au quotidien."], k: "wohnung miete bank behoerde konto formular reparatur beschwerde loyer appartement mairie caf",
  b: [
    D.story("Mille et un petits bonheurs", [
      ["À Munich, la vie reprend son rythme. Oratio **se lève** tôt, **boit** son café, **va** à l'atelier. Les clients **sont** contents, les journées **passent** vite. Mais le soir, quand il **rentre**, la maison lui semble trop calme.", "In München nimmt das Leben wieder seinen Rhythmus auf. Oratio steht früh auf, trinkt seinen Kaffee, geht in die Werkstatt. Die Kunden sind zufrieden, die Tage vergehen schnell. Aber am Abend, wenn er heimkommt, kommt ihm das Haus zu still vor."],
      ["Quelques semaines passent. Oratio retourne à Munich, mais **il téléphone** chaque soir à Lena. « Aujourd'hui, j'ai **réparé** une radio, j'ai **mangé** un croissant, et j'ai **pensé** à toi. » Lena rit : « Tu **mélanges** tout ! – C'est ça, la vie. »", "Einige Wochen vergehen. Oratio kehrt nach München zurück, aber er telefoniert jeden Abend mit Lena. „Heute habe ich ein Radio repariert, ein Croissant gegessen und an dich gedacht.“ Lena lacht: „Du mischst alles durcheinander!“ – „So ist das Leben.“"],
      ["Chaque soir, Lena lui envoie une photo : le pont de la Saône, la petite place, une tarte aux pralines, un chat devant la boutique. Oratio **répond** par un autre message : un dessin de circuit, un croissant, le ciel de Munich. « On s'envoie **mille et un petits bonheurs** », dit-il.", "Jeden Abend schickt ihm Lena ein Foto: die Brücke an der Saône, den kleinen Platz, eine Pralinentarte, eine Katze vor dem Laden. Oratio antwortet mit einer anderen Nachricht: eine Schaltplan-Zeichnung, ein Croissant, der Himmel von München. „Wir schicken uns tausendundein kleine Glücksmomente“, sagt er."],
      ["Un matin, un colis **arrive** à Munich. Dedans : un petit coquillage, une carte postale de la Saône, et un mot d'Odile : « Merci d'avoir **retrouvé** Marcel. » Oratio **colle** la carte au mur. Il **sait** maintenant que les endroits ne sont pas des points sur une carte, mais des **personnes**.", "Eines Morgens kommt ein Paket in München an. Darin: eine kleine Muschel, eine Postkarte von der Saône und ein Zettel von Odile: „Danke, dass Sie Marcel wiedergefunden haben.“ Oratio klebt die Karte an die Wand. Er weiß nun, dass Orte keine Punkte auf einer Landkarte sind, sondern Menschen."],
      ["Un samedi, il **fait** sa valise sans réfléchir. Il **laisse** une note à son voisin et **prend** le premier train. Dans le wagon, son téléphone vibre : « Où es-tu ? » C'est Lena. Il **répond** simplement : « **En route**. » Et pour la première fois depuis longtemps, il **sourit** sans effort.", "An einem Samstag packt er ohne nachzudenken seinen Koffer. Er hinterlässt seinem Nachbarn eine Notiz und nimmt den erstbesten Zug. Im Wagen vibriert sein Handy: „Wo bist du?“ Es ist Lena. Er antwortet einfach: „Unterwegs.“ Und zum ersten Mal seit langem lächelt er mühelos."]
    ], "→ Un nouveau message de Lena : « Viens à Lyon pour Noël ? »"),
    voc("Le logement", [["le loyer", "Miete"], ["les charges (f.)", "Nebenkosten"], ["le propriétaire", "Vermieter"], ["le locataire", "Mieter"], ["le bail", "Mietvertrag"], ["la caution", "Kaution"], ["déménager", "umziehen"], ["la panne", "Defekt, Panne"]]),
    voc("La banque et l'administration", [["ouvrir un compte", "ein Konto eröffnen"], ["le virement", "Überweisung"], ["la carte bancaire", "Bankkarte"], ["la mairie", "Rathaus"], ["la préfecture", "Präfektur"], ["un justificatif de domicile", "Wohnsitznachweis"], ["remplir un formulaire", "ein Formular ausfüllen"], ["un dossier", "Antragsmappe"]]),
    h("Ein Problem melden"),
    ex([
      ["Bonjour, le chauffage ne marche plus depuis hier.", "Guten Tag, die Heizung funktioniert seit gestern nicht mehr."],
      ["Pourriez-vous envoyer quelqu'un pour le réparer ?", "Könnten Sie jemanden schicken, um sie zu reparieren?"],
      ["Je voudrais faire une réclamation.", "Ich möchte mich beschweren."],
      ["Je souhaite résilier mon contrat.", "Ich möchte meinen Vertrag kündigen."]
    ]),
    dlg("À la banque", [
      ["Client", "Bonjour, je voudrais ouvrir un compte.", "Guten Tag, ich möchte ein Konto eröffnen."],
      ["Conseiller", "Très bien. Avez-vous une pièce d'identité et un justificatif de domicile ?", "Gut. Haben Sie einen Ausweis und einen Wohnsitznachweis?"],
      ["Client", "Oui, voici mon passeport et une facture d'électricité.", "Ja, hier ist mein Pass und eine Stromrechnung."]
    ]),
    tip("In französischen Behörden zählt Höflichkeit: immer mit *Bonjour Madame/Monsieur* beginnen und siezen (*vous*)."),
    D.krass([
      ["**Alltagsfranzösisch** schwankt zwischen formell (*Je ne sais pas.*) und lässig (*Chais pas.*). Man sollte beides **verstehen**, aber im Zweifel formell schreiben.", "Registres : formel / familier"],
      ["**Typisch französische Rhythmen:** Gespräche haben *des pauses*, *des ouais*, *du coup* (also, deshalb) – Wer diese Füllwörter kennt, versteht Muttersprachler besser.", "*du coup, genre, quoi* = mots de remplissage."],
      ["**Höflichkeit:** *S'il vous plaît* und *merci* gehören in jede Bestellung. Ohne sie wirkt man in Frankreich schnell unhöflich.", "*S'il vous plaît, merci* : toujours."]
    ]),
    D.tief(["Vertiefung: Alltagssprache", "Approfondissement : langue du quotidien"], [
      ["**Kleine Wörter:** *du coup* (deshalb), *en fait* (eigentlich), *bref* (kurz gesagt), *genre* (so wie), *enfin* (also/na ja), *quoi* (nun mal).", "**Mots du quotidien**"],
      ["**Begrüßung:** *Salut* (Hallo, locker), *Bonjour* (formell), *Ça va ?* (Wie geht's?), *Comment allez-vous ?* (formell). Man gibt sich die **bise** (Wangenküsse) – je nach Region zwei bis vier.", "**Salutations** : *bise*"],
      ["**Kurzformen:** *ça fait longtemps* (lang her), *c'est pas grave* (macht nichts), *j'en ai marre* (ich habe genug), *ça marche* (okay).", "**Formes courtes**"],
      ["**Schriftlich:** *Cher Monsieur, … Veuillez agréer mes salutations distinguées.* – formeller Briefschluss, in E-Mails oft: *Cordialement.*", "**Écrit formel**"]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Oratio retourne à Munich.", true, "Il retourne à Munich."),
      tf("Le colis vient de Garnier.", false, "D'Odile."),
      tf("Oratio téléphone rarement à Lena.", false, "Chaque soir.")
    ]),
    xg("Übung 1 – Alltag", "Exercice 1 – Quotidien", [
    gap("Le ___ est de 600 euros par mois. (Miete)", "loyer", "le loyer."),
    gap("Je voudrais ouvrir un ___ . (Konto)", "compte", "compte."),
    gap("Je voudrais faire une ___ . (Beschwerde)", "réclamation", "réclamation."),
    gap("Je souhaite ___ mon contrat. (kündigen)", "résilier", "résilier."),
    mc("*Le justificatif de domicile* ist …", ["Reisepass", "Wohnsitznachweis", "Mietvertrag", "Kontoauszug"], 1, "justificatif de domicile."),
    mc("*Le propriétaire* ist …", ["Mieter", "Vermieter", "Nachbar", "Hausmeister"], 1, "propriétaire = Vermieter/Eigentümer."),
    ord(["Le", "chauffage", "ne", "marche", "plus", "."], "Le chauffage ne marche plus .", "ne … plus."),
    mat([["le virement", "Überweisung"], ["la caution", "Kaution"], ["déménager", "umziehen"], ["la mairie", "Rathaus"], ["le bail", "Mietvertrag"]])
  ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gc("Eigentlich. → ___ fait. (En)", "En", "en fait."),
      gc("Kurz gesagt. → ___ . (Bref)", "Bref", "bref."),
      gc("Das macht nichts. → C'est pas ___ . (grave)", "grave", "pas grave."),
      mc("Was ist die *bise*?", ["Wangenkuss", "Brot", "Wind"], 0, "la bise = Wangenkuss."),
      mc("Formeller Briefschluss?", ["Salut !", "Veuillez agréer mes salutations.", "Ciao !"], 1, "formel."),
      ord(["C'est", "ça,", "la", "vie."], "C'est ça, la vie.")
    ])
  ]
});
})();
