// Deutschkurs A1 – Teil 1 (Lektionen 1–7)
(function(){
var D = DE, p = D.p, h = D.h, tip = D.tip, warn = D.warn, ul = D.ul, tb = D.tb, ex = D.ex, voc = D.voc, dlg = D.dlg, mc = D.mc, gap = D.gap, ord = D.ord, mat = D.mat, xg = D.xg, story = D.story, gl = D.gl, tf = D.tf, gc = D.gc, gn = D.gn;

D.add({ id: "a1-aussprache", lv: "A1", t: ["Alphabet und Aussprache", "Alphabet et prononciation"], s: ["Buchstaben, Umlaute, ch, sch, sp/st, ei/ie – so klingt Deutsch.", "Lettres, trémas, ch, sch, sp/st, ei/ie – les sons de l'allemand."], k: "buchstabe alphabet umlaut ß ch sch aussprache lautschrift lettre prononciation son",
  b: [
    story("Die Namensschilder", [
      ["Es ist Freitagabend, Anfang September. In München regnet es. **Oratio** steht mit einem großen Koffer vor einem alten Haus in Haidhausen. Nummer sieben. Er ist müde, er hat Hunger, und er kennt niemanden. Seine Kartons kommen erst nächste Woche mit der Spedition. In der Tasche hat er einen Zettel mit der Adresse und einen Brief für die Wohnung. Von weitem hört er die Tram.", "C'est vendredi soir, début septembre. Il pleut à Munich. **Oratio** se tient avec une grande valise devant une vieille maison de Haidhausen. Numéro sept. Il est fatigué, il a faim, et il ne connaît personne. Ses cartons n'arrivent que la semaine prochaine, par transporteur. Dans sa poche, il a un papier avec l'adresse et une lettre pour l'appartement. De loin, il entend le tram."],
      ["An der Tür hängen Namen: **Schäfer**, **Müller**, **Böhm**, **Zürn**, **Weiß**. Oratio liest sie leise. „**Sch** wie in *Schule*“, denkt er. „**Ü** mit runden Lippen, **ß** wie ein scharfes S.“ Hinter ihm sagt eine tiefe Stimme: „**Guten Abend!** Sie sind bestimmt der neue Mieter.“", "Sur la porte, il y a des noms : **Schäfer**, **Müller**, **Böhm**, **Zürn**, **Weiß**. Oratio les lit à voix basse. « **Sch** comme dans *Schule* », pense-t-il. « **Ü** avec les lèvres rondes, **ß** comme un S aigu. » Derrière lui, une voix grave dit : « **Guten Abend !** Vous êtes sûrement le nouveau locataire. »"],
      ["Ein alter Mann mit einem Stock steht im Licht. „Ich heiße **Berger**. Mit **B**, nicht mit **P**!“ Er lacht. „Die Deutschen sagen **ich** und **ach** – und niemand weiß, wo der Unterschied ist.“ Oratio übt: „Ich, ach, ich, ach …“ Berger klatscht. „Sehr gut! Ich bin Bühnenmeister im Ruhestand. Ich kenne jede Stimme im Theater.“ Dann gibt er Oratio zwei Schlüssel. „Einer für die Wohnung, im ersten Stock. Einer für den Keller. Das Licht dort ist kaputt. Sie sind doch Elektroniker?“", "Un vieil homme avec une canne se tient dans la lumière. « Je m'appelle **Berger**. Avec un **B**, pas avec un **P** ! » Il rit. « Les Allemands disent **ich** et **ach** – et personne ne sait où est la différence. » Oratio s'entraîne : « Ich, ach, ich, ach… » Berger applaudit. « Très bien ! Je suis machiniste en chef du théâtre à la retraite. Je connais chaque voix du théâtre. » Puis il donne à Oratio deux clés. « Une pour l'appartement, au premier étage. Une pour la cave. La lumière y est en panne. Vous êtes bien électronicien ? »"],
      ["„Noch nicht ganz“, sagt Oratio. „Aber ich lerne.“ – „Dann hat der Keller Glück“, sagt Berger. Die Wohnung ist klein, aber warm. Oratio isst ein Brot, trinkt Wasser und liegt im Bett. Da hört er etwas. Ganz leise, von unten. Eine Frauenstimme singt. Ein altes Lied, so schön, dass er den Atem anhält. Dann ist alles still.", "« Pas tout à fait encore », dit Oratio. « Mais j'apprends. » – « Alors la cave a de la chance », dit Berger. L'appartement est petit, mais chaud. Oratio mange du pain, boit de l'eau et se couche. Alors il entend quelque chose. Tout doucement, d'en bas. Une voix de femme chante. Une vieille chanson, si belle qu'il retient son souffle. Puis tout est silencieux."]
    ], "→ Wer singt nachts im Keller? Und warum hört Oratio sie schon in der ersten Nacht?"),
    p("Deutsch wird fast so gesprochen, wie es geschrieben wird. Wenn du die Regeln kennst, kannst du jedes Wort lesen.", "L'allemand se prononce presque comme il s'écrit. Si tu connais les règles, tu peux lire chaque mot."),
    h("Das Alphabet", "L'alphabet"),
    p("Das deutsche Alphabet hat 26 Buchstaben, dazu kommen **ä, ö, ü** und **ß**. Möchtest du die Namen der Buchstaben hören? Schalte oben rechts „Aussprache“ ein.", "L'alphabet allemand compte 26 lettres, plus **ä, ö, ü** et **ß**. Pour entendre le nom des lettres, active « Prononciation » en haut à droite."),
    tb(["A a", "B b", "C c", "D d", "E e", "F f", "G g"], [["[a]", "[be]", "[tsé]", "[dé]", "[é]", "[èf]", "[gé]"]]),
    tb(["H h", "I i", "J j", "K k", "L l", "M m", "N n"], [["[ha]", "[i]", "[yot]", "[ka]", "[èl]", "[èm]", "[èn]"]]),
    tb(["O o", "P p", "Q q", "R r", "S s", "T t", "U u"], [["[o]", "[pé]", "[kou]", "[èr]", "[ès]", "[té]", "[ou]"]]),
    tb(["V v", "W w", "X x", "Y y", "Z z", "ß", "ä ö ü"], [["[fao]", "[vé]", "[iks]", "[üpsilon]", "[tsèt]", "[èss-tsèt]", "[è] [eu] [u]"]]),
    ex([["Wie schreibt man das? – A-U-S-S-P-R-A-C-H-E.", "Comment ça s'écrit ? – A-U-S-S-P-R-A-C-H-E."], ["Mein Name ist Müller: M-Ü-L-L-E-R.", "Mon nom est Müller : M-Ü-L-L-E-R."]]),
    h("Die Vokale", "Les voyelles"),
    p("Jeder Vokal kann **lang** oder **kurz** sein. Vor zwei Konsonanten ist er meist kurz (Mitte, Bett), vor einem Konsonanten oder bei **h** nach dem Vokal oft lang (Name, Bahn). Doppelte Vokale (aa, ee, oo) sind immer lang.", "Chaque voyelle peut être **longue** ou **brève**. Devant deux consonnes elle est en général brève (Mitte, Bett) ; devant une seule consonne ou avec un **h** après la voyelle elle est souvent longue (Name, Bahn). Les voyelles doubles (aa, ee, oo) sont toujours longues."),
    tb(["Buchstabe", "Klang", "Beispiele"], [["ä", "wie französisch **è** (lang oder kurz)", "Bär, Käse, Mädchen"], ["ö", "wie in **peu / heure** – Lippen rund, Zunge bei „é“", "schön, können, Öl"], ["ü", "wie französisch **u** (rue)", "für, Tür, müde"], ["ei", "wie **aï** (ail)", "nein, mein, Eis"], ["ie", "langes **i**, nie „i-é“", "Liebe, Bier, Film"], ["eu / äu", "wie **oï**", "neu, Freund, Häuser"], ["au", "wie **aou**", "Haus, Auto, laufen"], ["Vokal + h", "das h wird nicht gesprochen, der Vokal ist lang", "Bahn, sehr, Uhr"]]),
    warn("Achtung: **ie** ist ein langes „i“ (Bier = [bir]), **ei** ist „aï“ (nein = [naïn]). Viele Anfänger verwechseln das!", "Attention : **ie** est un « i » long (Bier = [bir]), **ei** se dit « aï » (nein = [naïn]). Beaucoup de débutants confondent !"),
    h("Die Konsonanten", "Les consonnes"),
    tb(["Schreibung", "Klang", "Beispiele"], [["**ch** nach a, o, u, au", "hart, im Hals wie spanisch **j** (Bach)", "Buch, acht, Nacht, auch"], ["**ch** nach anderen Lauten", "weich, wie ein Zischen, Zunge am Gaumen", "ich, Milch, Mädchen, Küche"], ["**-ig** am Wortende", "wie „ich“", "richtig, fertig, König"], ["**sch**", "wie französisch **ch**", "Schule, schön, Fisch"], ["**sp / st** am Silbenanfang", "**schp / scht**", "Sport, spielen, Stein, Straße"], ["**s** vor Vokal", "stimmhaft wie französisch **z**", "Sonne, sagen, lesen"], ["**s** am Ende, **ss**, **ß**", "stimmlos wie französisch **ss**", "Haus, Wasser, Straße"], ["**z, tz**", "**ts**", "Zeit, Katze, Platz"], ["**w**", "wie französisch **v**", "Wasser, wir, Wein"], ["**v**", "meist wie **f**", "Vater, viel, von"], ["**j**", "wie französisch **y** (yeux)", "ja, Jahr, jung"], ["**qu**", "**kv**", "Qualität, Quelle"], ["**r**", "hinten im Hals, weicher als im Französischen; am Silbenende fast wie „a“", "rot, Bruder, Lehrer"], ["**pf**", "p+f zusammen", "Pferd, Apfel"], ["**th, ph**", "wie t, f", "Theater, Physik"]]),
    warn("**Auslautverhärtung**: Am Wortende klingen **b, d, g** wie **p, t, k**: Hund = [hunt], Tag = [tak], Korb = [korp].", "**Durcissement final** : à la fin d'un mot, **b, d, g** sonnent comme **p, t, k** : Hund = [hunt], Tag = [tak], Korb = [korp]."),
    h("Betonung und Rhythmus", "Accent et rythme"),
    p("Im Deutschen liegt die Betonung meistens auf der **ersten Silbe**: **AR**beit, **FRE**und, **BAL**kon. Bei trennbaren Verben ist die Vorsilbe betont: **AN**kommen. Im Französischen ist es anders – dort ist die letzte Silbe betont.", "En allemand l'accent tombe le plus souvent sur la **première syllabe** : **AR**beit, **FRE**und, **BAL**kon. Avec les verbes séparables le préfixe est accentué : **AN**kommen. En français, c'est l'inverse – la dernière syllabe est accentuée."),
    p("Außerdem: Alle Nomen schreibt man **groß**. Der Satz beginnt groß. Ein Wort wie „ss“ oder „ß“: nach langem Vokal oder Diphthong schreibt man **ß** (Straße, heißen), nach kurzem Vokal **ss** (Wasser, muss). In der Schweiz schreibt man immer „ss“.", "De plus : tous les noms prennent une **majuscule**. Pour « ss » ou « ß » : après une voyelle longue ou une diphtongue on écrit **ß** (Straße, heißen), après une voyelle brève **ss** (Wasser, muss). En Suisse on écrit toujours « ss »."),
    voc("Hör- und Sprechtraining", [["Schule", "école"], ["Schmetterling", "papillon"], ["Straße", "rue"], ["Zeitung", "journal"], ["Mädchen", "fille"], ["Milch", "lait"], ["Bücher", "livres"], ["fünf", "cinq"], ["Entschuldigung", "pardon / excusez-moi"], ["Eichhörnchen", "écureuil"]]),
    D.krass([
      ["Das längste Wort, das je in einem deutschen Gesetz stand, hatte 63 Buchstaben: „Rindfleischetikettierungsüberwachungsaufgabenübertragungsgesetz“. Es wurde 2013 abgeschafft – das Wort, nicht die Rinder.", "Le plus long mot d'une loi allemande avait 63 lettres : « Rindfleischetikettierungsüberwachungsaufgabenübertragungsgesetz ». Il a été supprimé en 2013 – le mot, pas les vaches."],
      ["Seit 2017 gibt es das ß offiziell auch als Großbuchstaben: ẞ. Vorher schrieb man STRASSE, jetzt darf man auch STRAẞE schreiben.", "Depuis 2017, le ß existe officiellement aussi en majuscule : ẞ. Avant, on écrivait STRASSE ; maintenant STRAẞE est permis."],
      ["„Kuchen“ und „Küchen“ unterscheiden sich nur durch einen Punkt-Punkt-Laut. „Ich möchte Küchen essen“ klingt für Deutsche wie ein Scherz.", "« Kuchen » (gâteau) et « Küchen » (cuisines) ne diffèrent que par le tréma. « Ich möchte Küchen essen » fait rire les Allemands."]
    ]),
    D.tief(["Vertiefung: Was Aussprache wirklich schwierig macht", "Approfondissement : ce qui est vraiment difficile à prononcer"], [
      ["**h** am Wortanfang hört man immer: **H**aus, **H**and. Im Französischen ist es stumm – hier nicht!", "Le **h** en début de mot s'entend toujours : **H**aus, **H**and. En français il est muet – ici non !"],
      ["**Auslautverhärtung:** Am Wortende klingen b, d, g hart wie p, t, k. „Hund“ spricht man [hunt], „Tag“ [tak], „Korb“ [korp].", "**Durcissement final :** en fin de mot, b, d, g sonnent comme p, t, k. « Hund » se prononce [hunt], « Tag » [tak], « Korb » [korp]."],
      ["Am Wortanfang wird **st** zu „scht“ und **sp** zu „schp“: **St**ein, **Sp**ort. Mitten im Wort bleibt es hart: Kaste**n**, Wes**p**e.", "En début de mot, **st** devient « scht » et **sp** « schp » : **St**ein, **Sp**ort."],
      ["Betonung: Meist liegt der Druck auf der **ersten Silbe**: **A**rbeit, **Fa**milie. Trennbare Verben betonen das Präfix: **an**kommen.", "Accent : en général sur la **première syllabe** : **A**rbeit, **Fa**milie. Les verbes séparables accentuent le préfixe : **an**kommen."]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Oratio liest die Namen auf den Schildern.", true, "Ja: Schäfer, Müller, Böhm, Zürn, Weiß."),
      tf("Der alte Mann heißt Müller.", false, "Falsch: Er heißt **Berger**."),
      tf("Herr Berger gibt Oratio zwei Schlüssel.", true, "Ja: einen für die Wohnung, einen für den Keller."),
      tf("Oratios Kartons sind schon in der Wohnung.", false, "Falsch: Sie kommen erst **nächste Woche**.")
    ]),
    xg("Aussprache", "Prononciation", [
      mc(["Wie spricht man „ie“ in „Bier“?", "Comment prononce-t-on « ie » dans « Bier » ?"], ["[aï]", "[i] lang", "[ié]", "[oï]"], 1, ["„ie“ ist ein langes i. „ei“ wäre [aï].", "« ie » est un i long. « ei » serait [aï]."]),
      mc(["Welches Wort klingt wie „aï“?", "Quel mot sonne comme « aï » ?"], ["Bier", "mein", "Mäuse", "Hund"], 1, ["„ei“ = [aï]: mein.", "« ei » = [aï] : mein."]),
      mc(["Wie spricht man „sch“?", "Comment prononce-t-on « sch » ?"], ["wie s", "wie k", "wie französisch ch", "wie z"], 2, ["Schule = [choule].", "Schule = [choule]."]),
      mc(["Wie spricht man „Stein“?", "Comment prononce-t-on « Stein » ?"], ["[stein]", "[schtain]", "[sain]", "[tsain]"], 1, ["Am Silbenanfang wird „st“ zu „scht“.", "Au début d'une syllabe, « st » devient « scht »."]),
      mc(["Welcher Buchstabe klingt wie „ts“?", "Quelle lettre sonne comme « ts » ?"], ["s", "z", "w", "v"], 1, ["Zeit = [tsaït].", "Zeit = [tsaït]."]),
      mc(["Wie spricht man „Wasser“ am Anfang?", "Comment prononce-t-on le début de « Wasser » ?"], ["wie französisch w (oui)", "wie französisch v", "wie f", "wie gu"], 1, ["Das deutsche w ist ein v.", "Le w allemand se prononce v."]),
      mc(["Wie klingt „Tag“ am Ende?", "Comment sonne la fin de « Tag » ?"], ["[tag]", "[tak]", "[tash]", "[taj]"], 1, ["Auslautverhärtung: g → k.", "Durcissement final : g → k."])
    ]),
    xg("Rechtschreibung", "Orthographe", [
      gap("Die Stra___e ist lang. (ß oder ss?)", ["ß"], ["Nach langem Vokal (Straße) schreibt man ß.", "Après voyelle longue on écrit ß."]),
      gap("Das Wa___er ist kalt. (ß oder ss?)", ["ss"], ["Nach kurzem Vokal: ss.", "Après voyelle brève : ss."]),
      gap("Ich hei___e Anna. (ß oder ss?)", ["ß"], ["Nach Diphthong (ei): ß.", "Après diphtongue (ei) : ß."]),
      mc(["Welche Schreibung ist richtig?", "Quelle graphie est correcte ?"], ["Das buch ist neu.", "Das Buch ist neu.", "das Buch ist neu.", "Das buch Ist neu."], 1, ["Nomen und Satzanfang schreibt man groß.", "Les noms et le début de phrase prennent une majuscule."])
    ]),
    xg("Zuordnen", "Associer", [
      mat([["Ö", "[eu]"], ["Ü", "[u] français"], ["Ä", "[è]"], ["ß", "ss"], ["W", "[v]"], ["J", "[y]"]])
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      mc("In welchem Wort hört man den ach-Laut (wie in „Bach“)?", ["ich", "Buch", "Milch", "Küche"], 1, "Nach a, o, u, au klingt ch hart: Buch. Nach i, e, ä, ö, ü weich: ich."),
      mc("Wie klingt das g am Ende von „Tag“?", ["wie k", "wie ein weiches g wie in „gut“", "wie ch wie in „Bach“"], 0, "Auslautverhärtung: Tag = [tak]."),
      mc("Was ändert sich zwischen „schon“ und „schön“?", ["Nur die Betonung", "Der Vokal: o wird ö", "Nichts, nur die Schreibweise"], 1, "o → ö ändert die Bedeutung: schon (déjà) / schön (beau)."),
      tf("Das ß schreibt man nach einem langen Vokal, zum Beispiel in „Straße“.", true, "Nach langem Vokal oder Diphthong: Straße, Fuß, heißen.")
    ])
  ] });

D.add({ id: "a1-vorstellen", lv: "A1", t: ["Hallo! Sich vorstellen", "Salut ! Se présenter"], s: ["Kapitel mit Geschichte: Begrüßen, Namen, Herkunft, Wohnort, du und Sie, sein/heißen/kommen/wohnen.", "Chapitre avec histoire : saluer, nom, origine, domicile, du et Sie, sein/heißen/kommen/wohnen."], k: "begrüßen vorstellen sein heißen kommen wohnen pronomen ich du sie sie salut se présenter pronoms personnels buchstabieren alter beruf",
  b: [
    p("**Ziel dieses Kapitels:** Du stellst dich vor und fragst andere: Name, Herkunft, Beruf. Zuerst Oratios erster Tag im Deutschkurs.", "**Objectif de ce chapitre :** tu te présentes et poses des questions : nom, origine, métier. D'abord le premier jour d'Oratio au cours d'allemand."),
    story("Der erste Tag im Deutschkurs", [
      ["Am Montag fährt Oratio mit der U-Bahn zum Marienplatz. Die Sprachschule liegt gleich neben dem Rathaus. Über dem Platz schlägt die Uhr, und die kleinen Figuren im Glockenspiel tanzen. Touristen machen Fotos. Oratio steht still und lächelt. Dann denkt er an die Stimme im Keller. Er schläft schlecht, seit er in München ist.", "Le lundi, Oratio prend le métro jusqu'à la Marienplatz. L'école de langues se trouve juste à côté de l'hôtel de ville. Au-dessus de la place, l'horloge sonne, et les petites figures du carillon dansent. Des touristes prennent des photos. Oratio reste immobile et sourit. Puis il pense à la voix de la cave. Il dort mal depuis qu'il est à Munich."],
      ["Im Kurs sitzen zwölf Leute. Die Lehrerin, **Frau Kranz**, schreibt ihren Namen an die Tafel. Dann fragt sie: „**Wie heißen Sie? Woher kommen Sie? Was sind Sie von Beruf?**“ Oratio steht auf. „**Ich heiße Oratio.** Ich komme von weit weg. Ich bin **Techniker**. Ich möchte **Elektroniker** werden. Ich spreche **Französisch**.“ – „**Horatio**“, schreibt Frau Kranz an die Tafel. „Nein“, sagt Oratio und lacht. „**O – R – A – T – I – O.** Ohne H!“", "Dans le cours, il y a douze personnes. La professeure, **Mme Kranz**, écrit son nom au tableau. Puis elle demande : « **Comment vous appelez-vous ? D'où venez-vous ? Quelle est votre profession ?** » Oratio se lève. « **Je m'appelle Oratio.** Je viens de loin. Je suis **technicien**. Je veux devenir **électronicien**. Je parle **français**. » – « **Horatio** », écrit Mme Kranz au tableau. « Non », dit Oratio en riant. « **O – R – A – T – I – O.** Sans H ! »"],
      ["„Jeder bekommt eine Tandem-Partnerin“, sagt Frau Kranz. „Sie hilft Ihnen beim Deutsch, und Sie helfen ihr beim Französisch.“ Die Tür geht auf. Eine junge Frau kommt herein. Ihre Haare sind nass, ihre Tasche ist groß, und ihr Blick ist müde. „Ich bin zu spät, ich weiß“, sagt sie. „**Das ist Lena**“, sagt Frau Kranz. „Ihre Partnerin.“", "« Chacun reçoit une partenaire de tandem », dit Mme Kranz. « Elle vous aide en allemand, et vous l'aidez en français. » La porte s'ouvre. Une jeune femme entre. Ses cheveux sont mouillés, son sac est grand, et son regard est fatigué. « Je suis en retard, je sais », dit-elle. « **Voici Lena** », dit Mme Kranz. « Votre partenaire. »"],
      ["Lena gibt ihm die Hand. „**Hallo, ich bin Lena.** Ich studiere Medizin, ich habe wenig Zeit. Ich mache das nur, weil ich es einem alten Freund verspreche.“ – „**Freut mich**, Lena“, sagt Oratio. „Wer ist der Freund?“ – „Das sage ich nicht.“ Sie sieht ihn an. „Und du? Hast du viel Zeit?“ – „Ich habe viel Zeit. Und ich bin sehr nett.“ Lena lächelt, ganz kurz, nur mit einer Seite vom Mund. „Das werden wir sehen.“", "Lena lui serre la main. « **Salut, je suis Lena.** J'étudie la médecine, j'ai peu de temps. Je ne fais ça que parce que je le promets à un vieil ami. » – « **Enchanté**, Lena », dit Oratio. « Qui est cet ami ? » – « Je ne le dis pas. » Elle le regarde. « Et toi ? Tu as beaucoup de temps ? » – « J'ai beaucoup de temps. Et je suis très gentil. » Lena sourit, très brièvement, d'un seul côté de la bouche. « On verra. »"]
    ], "→ Lena macht das Tandem für „einen alten Freund“. Wer ist das?"),
    h("Teil 1: Grüßen und sich verabschieden", "Partie 1 : saluer et prendre congé"),
    p("Im Deutschen hängt der Gruß von der **Tageszeit** und von der **Region** ab. Die Wörter unten kannst du sofort benutzen.", "En allemand, la salutation dépend de **l'heure de la journée** et de la **région**. Tu peux utiliser tout de suite les mots ci-dessous."),
    gl("", [
      ["Guten Morgen!", ["Bis ungefähr 10 Uhr. Wörtlich: „guter Morgen“.", "Jusqu'à environ 10 h. Littéralement : « bon matin »."], "**Guten Morgen**, Frau Müller!", "Bonjour, Madame Müller !"],
      ["Guten Tag!", ["Der normale, höfliche Gruß tagsüber – fast überall richtig.", "La salutation normale et polie dans la journée – presque toujours juste."], "**Guten Tag**, ich möchte einen Kaffee.", "Bonjour, je voudrais un café."],
      ["Guten Abend!", ["Ab ca. 18 Uhr. Auch beim Ankommen am Abend.", "À partir d'environ 18 h. Aussi en arrivant le soir."], "**Guten Abend**, Herr Becker!", "Bonsoir, Monsieur Becker !"],
      ["Hallo! / Hi!", ["Locker – unter Freunden, Kollegen, jungen Leuten.", "Décontracté – entre amis, collègues, jeunes."], "**Hallo**, Lisa! Wie geht's?", "Salut, Lisa ! Ça va ?"],
      ["Servus! / Grüß Gott! / Moin! / Grüezi!", ["Regionale Grüße: Servus (Bayern/Österreich), Grüß Gott (Süden), Moin (Norden), Grüezi (Schweiz).", "Salutations régionales : Servus (Bavière/Autriche), Grüß Gott (sud), Moin (nord), Grüezi (Suisse)."], "**Servus**, wie geht's dir?", "Salut, comment vas-tu ?"],
      ["Auf Wiedersehen! / Tschüss!", ["„Auf Wiedersehen“ ist höflich, „Tschüss“ locker.", "« Auf Wiedersehen » est poli, « Tschüss » décontracté."], "**Auf Wiedersehen**, bis morgen!", "Au revoir, à demain !"],
      ["Wie geht's? / Wie geht es Ihnen?", ["Wie geht's = locker (du), Wie geht es Ihnen = höflich (Sie). Antwort: Gut, danke. Und dir/Ihnen?", "Wie geht's = décontracté (du), Wie geht es Ihnen = poli (Sie). Réponse : Gut, danke. Und dir/Ihnen ?"], "Wie geht's? – **Gut, danke.** Und dir?", "Ça va ? – Bien, merci. Et toi ?"],
      ["Freut mich!", ["Sagt man beim Kennenlernen („enchanté“).", "Se dit en faisant connaissance (« enchanté »)."], "Ich bin Paul. – **Freut mich!**", "Je suis Paul. – Enchanté !"]
    ]),
    h("Teil 2: Wer bin ich? Die Pronomen", "Partie 2 : qui suis-je ? Les pronoms"),
    p("Die **Personalpronomen** ersetzen den Namen. Auf Französisch gibt es „tu“ und „vous“; auf Deutsch gibt es **du** (vertraut) und **Sie** (höflich). Wichtig: Die höfliche Form **Sie** schreibt man **immer groß** und das Verb steht im **Plural**.", "Les **pronoms personnels** remplacent le nom. En français il y a « tu » et « vous » ; en allemand il y a **du** (familier) et **Sie** (poli). Important : la forme de politesse **Sie** s'écrit **toujours avec majuscule** et le verbe est au **pluriel**."),
    tb(["Person", "Deutsch", "Französisch", "Beispiel"], [["ich", "ich", "je", "**Ich** bin Marie."], ["du", "du (vertraut)", "tu", "**Du** bist nett."], ["er / sie / es", "er / sie / es", "il / elle / ce", "**Er** ist Paul. **Sie** ist Marie."], ["wir", "wir", "nous", "**Wir** sind neu."], ["ihr", "ihr (vertraut, Plural)", "vous (plusieurs amis)", "**Ihr** seid nett."], ["sie", "sie", "ils / elles", "**Sie** sind Studenten."], ["Sie (höflich)", "**Sie**", "vous (politesse)", "Wie heißen **Sie**?"]]),
    tip("**du oder Sie?** Mit **du** sprichst du Familie, Freunde, Kinder, oft auch Kollegen. Mit **Sie** sprichst du Fremde, Kunden, Chefs, ältere Menschen. Im Zweifel: **erst Sie**, bis die andere Person sagt: „Wir können **du** sagen.“", "**du ou Sie ?** Avec **du** tu parles à la famille, aux amis, aux enfants, souvent aux collègues. Avec **Sie** tu parles aux inconnus, aux clients, aux chefs, aux personnes âgées. Dans le doute : **d'abord Sie**, jusqu'à ce que l'autre dise : « Wir können du sagen. »"),
    h("Teil 3: Die vier wichtigsten Verben", "Partie 3 : les quatre verbes les plus importants"),
    p("Ein deutsches Verb hat einen **Stamm** und eine **Endung**. Beispiel: wohn**en** → Stamm **wohn-**. Die Endung zeigt die Person. **sein** (être) ist unregelmäßig – du musst die Formen auswendig lernen.", "Un verbe allemand a un **radical** et une **terminaison**. Exemple : wohn**en** → radical **wohn-**. La terminaison indique la personne. **sein** (être) est irrégulier – tu dois apprendre les formes par cœur."),
    tb(["", "sein (être)", "heißen (s'appeler)", "kommen (venir)", "wohnen (habiter)"], [["ich", "{{bin}}", "heiß**e**", "komm**e**", "wohn**e**"], ["du", "{{bist}}", "heiß**t**", "komm**st**", "wohn**st**"], ["er/sie/es", "{{ist}}", "heiß**t**", "komm**t**", "wohn**t**"], ["wir", "{{sind}}", "heiß**en**", "komm**en**", "wohn**en**"], ["ihr", "{{seid}}", "heiß**t**", "komm**t**", "wohn**t**"], ["sie/Sie", "{{sind}}", "heiß**en**", "komm**en**", "wohn**en**"]]),
    gl("", [
      ["sein", ["Bedeutet „être“: Name, Beruf, Alter, Gefühl, Ort. Unregelmäßig!", "Signifie « être » : nom, métier, âge, état, lieu. Irrégulier !"], "Ich **bin** Marie. Er **ist** Lehrer.", "Je suis Marie. Il est professeur."],
      ["heißen", ["„Wie heißt du?“ = „Comment t'appelles-tu ?“ Nach du, er, sie, ihr hat es nur **-t**, nicht -st.", "« Wie heißt du ? » = « Comment t'appelles-tu ? ». Après du, er, sie, ihr, seulement **-t**, pas -st."], "Du **heißt** Paul.", "Tu t'appelles Paul."],
      ["kommen aus", ["Herkunft: „kommen **aus** + Land/Stadt“.", "Origine : « kommen **aus** + pays/ville »."], "Ich **komme aus** Lyon.", "Je viens de Lyon."],
      ["wohnen in", ["Wohnort: „wohnen **in** + Stadt/Land“.", "Domicile : « wohnen **in** + ville/pays »."], "Wir **wohnen in** Berlin.", "Nous habitons à Berlin."]
    ]),
    warn("**Falsche Freunde:** „**heißen**“ bedeutet „s'appeler“ – nicht „chauffer“. Man sagt „Ich **heiße** Anna“, nicht „Ich nenne mich Anna“. Und: Bei **Berufen** steht **kein Artikel**: „Er ist Lehrer“ (nicht „ein Lehrer“).", "**Faux amis :** « **heißen** » signifie « s'appeler ». On dit « Ich **heiße** Anna ». Et : pour les **métiers**, **pas d'article** : « Er ist Lehrer » (pas « ein Lehrer »)."),
    h("Teil 4: Fragen stellen", "Partie 4 : poser des questions"),
    tb(["Frage", "Bedeutung", "Antwort"], [["**Wie** heißt du?", "Comment t'appelles-tu ?", "Ich heiße …"], ["**Woher** kommst du?", "D'où viens-tu ?", "Ich komme **aus** Frankreich."], ["**Wo** wohnst du?", "Où habites-tu ?", "Ich wohne **in** Berlin."], ["**Wie alt** bist du?", "Quel âge as-tu ?", "Ich bin 25 (Jahre alt)."], ["**Was** bist du von Beruf?", "Quel est ton métier ?", "Ich bin Lehrer."], ["**Welche Sprachen** sprichst du?", "Quelles langues parles-tu ?", "Ich spreche Französisch und Deutsch."]], "Das Fragewort steht auf **Position 1**, das Verb auf **Position 2**: „**Woher kommst** du?“"),
    voc("Länder und Sprachen", [["Deutschland – Deutsch", "Allemagne – allemand"], ["Frankreich – Französisch", "France – français"], ["Österreich – Deutsch", "Autriche – allemand"], ["die Schweiz – Deutsch, Französisch, Italienisch", "Suisse – allemand, français, italien"], ["Italien – Italienisch", "Italie – italien"], ["Spanien – Spanisch", "Espagne – espagnol"], ["England – Englisch", "Angleterre – anglais"], ["Belgien – Niederländisch, Französisch, Deutsch", "Belgique – néerlandais, français, allemand"]]),
    dlg("Dialog 2: Am Telefon (höflich, mit Sie)", [["A", "Guten Tag, hier ist Anna Weber. Wie ist Ihr Name, bitte?", "Bonjour, ici Anna Weber. Quel est votre nom, s'il vous plaît ?"], ["B", "Mein Name ist Pierre Martin.", "Mon nom est Pierre Martin."], ["A", "Wie schreibt man das? Können Sie das buchstabieren?", "Comment cela s'écrit-il ? Pouvez-vous l'épeler ?"], ["B", "M-A-R-T-I-N. Ich komme aus Frankreich und wohne in München.", "M-A-R-T-I-N. Je viens de France et j'habite à Munich."], ["A", "Vielen Dank, Herr Martin. Auf Wiederhören!", "Merci beaucoup, Monsieur Martin. Au revoir ! (au téléphone)"]]),
    D.krass([
      ["In Bayern sagt man „Grüß Gott“ und „Servus“ – auch zu Atheisten. „Servus“ kommt vom lateinischen „Diener“ und bedeutet gleichzeitig Hallo und Tschüss.", "En Bavière on dit « Grüß Gott » et « Servus » – même aux athées. « Servus » vient du latin « serviteur » et veut dire à la fois salut et au revoir."],
      ["In Norddeutschland sagt man „Moin“ – und zwar den ganzen Tag, nicht nur morgens. „Moin Moin“ ist schon fast ein Gespräch.", "Dans le nord, on dit « Moin » – toute la journée, pas seulement le matin. « Moin Moin » est presque une conversation."],
      ["In der Schweiz sagt man „Grüezi“, in Österreich „Servus“ oder „Grüß Gott“. Eine Sprache, vier Länder, viele Hallos.", "En Suisse « Grüezi », en Autriche « Servus » ou « Grüß Gott ». Une langue, plusieurs pays, plein de façons de dire bonjour."]
    ]),
    D.tief(["Vertiefung: du oder Sie – die wichtigste Entscheidung", "Approfondissement : du ou Sie – le choix capital"], [
      ["**Sie** (großgeschrieben) benutzt man bei Fremden, Älteren, Behörden und im Beruf. **du** bei Freunden, Familie, Kindern – und oft unter jungen Leuten.", "**Sie** (majuscule) pour les inconnus, les aînés, les administrations et au travail. **du** pour les amis, la famille, les enfants."],
      ["Das Verb nach **Sie** ist wie bei „sie (Plural)“: **Sie heißen**, nicht „Sie heißt“. Der Unterschied steht nur in der Großschreibung.", "Le verbe après **Sie** se conjugue comme « ils » : **Sie heißen**. La différence n'est que la majuscule."],
      ["Wer das „Du“ anbietet, ist meist der Ältere oder Höhere: „Wir können uns duzen.“ Man lehnt das nicht einfach ab.", "Celui qui propose le « du » est en général le plus âgé ou le supérieur : « Wir können uns duzen. »"],
      ["Mit Namen: **Herr Koevi**, **Frau Berger** – ohne Vornamen. „Fräulein“ benutzt man heute nicht mehr.", "Avec le nom : **Herr Koevi**, **Frau Berger**. « Fräulein » ne s'emploie plus."]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Die Sprachschule liegt neben dem Rathaus am Marienplatz.", true, "Ja."),
      tf("Die Lehrerin heißt Frau Kranz.", true, "Ja."),
      tf("Frau Kranz schreibt „Horatio“ an die Tafel.", true, "Ja – aber Oratio schreibt sich **ohne H**."),
      tf("Lena hat viel Zeit für das Tandem.", false, "Falsch: Sie hat **wenig** Zeit.")
    ]),
    xg("Was sagst du? Wähle die passende Antwort", "Que dis-tu ? Choisis la bonne réponse", [
      mc(["Du triffst deinen Chef um 8 Uhr morgens. Du sagst:", "Tu rencontres ton chef à 8 h du matin. Tu dis :"], ["Tschüss!", "Guten Morgen!", "Gute Nacht!", "Hi!"], 1, "Am Morgen und höflich → **Guten Morgen**."),
      mc(["Eine fremde Person: Du fragst nach dem Namen.", "Une personne inconnue : tu demandes son nom."], ["Wie heißt du?", "Wie heißen Sie?", "Wie heißt ihr?", "Wie heiße ich?"], 1, "Fremd = höflich = **Sie** + Verb im Plural."),
      mc(["„Woher kommst du?“ fragt nach …", "« Woher kommst du ? » demande …"], ["dem Wohnort", "dem Beruf", "der Herkunft", "dem Alter"], 2, "**Woher** = d'où → Herkunft."),
      mc(["Was ist richtig?", "Qu'est-ce qui est correct ?"], ["Ich bist Student.", "Ich bin Student.", "Ich ist Student.", "Ich sind Student."], 1, "ich → **bin**."),
      mc(["Du verabschiedest dich von einem Freund:", "Tu prends congé d'un ami :"], ["Auf Wiedersehen, Herr Doktor!", "Tschüss!", "Guten Tag!", "Freut mich!"], 1, "Unter Freunden: locker → **Tschüss**.")
    ]),
    xg("Lücken: Wähle das richtige Wort", "Compléter : choisis le bon mot", [
      gc("Ich ___ Anna.", "heiße", "ich + heißen → heiße."),
      gc("Wir ___ Studenten.", "sind", "wir + sein → sind."),
      gc("Du ___ aus Spanien.", "kommst", "du + kommen → kommst."),
      gc("Er ___ in Berlin.", "wohnt", "er + wohnen → wohnt."),
      gc("Woher ___ Sie?", "kommen", "Sie (höflich) → Verb im Plural: kommen.")
    ]),
    xg("Schreib selbst die Verbform", "Écris toi-même la forme du verbe", [
      gn("Ich ___ (kommen) aus Italien.", "komme", "ich → -e."),
      gn("Ihr ___ (sein) nett.", "seid", "ihr + sein → seid."),
      gn("___ du (sein) müde? – Ja, ich ___ (sein) müde.", ["Bist", "bin"], "du bist · ich bin."),
      gn("Sie (höflich) ___ (sein) Lehrer?", "Sind", "Höfliches „Sie“ → sind.")
    ]),
    xg("Ordne zu: Frage → Antwort", "Associe : question → réponse", [
      mat([["Wie heißt du?", "Ich heiße Tom."], ["Woher kommst du?", "Aus Spanien."], ["Wo wohnst du?", "In Paris."], ["Wie alt bist du?", "Ich bin 25."], ["Was bist du von Beruf?", "Ich bin Lehrer."]])
    ]),
    xg("Satz bilden", "Former des phrases", [
      ord(["Ich", "komme", "aus", "Frankreich."], "Ich komme aus Frankreich."),
      ord(["Wo", "wohnst", "du?"], "Wo wohnst du?"),
      ord(["Wie", "heißen", "Sie?"], "Wie heißen Sie?"),
      ord(["Woher", "kommt", "Paul?"], "Woher kommt Paul?")
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gn("Entschuldigung, wie ___ Sie? – Ich heiße Berger. (Sie-Form, Plural)", "heißen", "Sie + Verb im Plural: Sie heißen."),
      mc("Dein neuer Chef sagt „Guten Tag, Herr Koevi“. Wie antwortest du?", ["Hallo Kumpel!", "Guten Tag, Herr Berger.", "Na du?"], 1, "Im Beruf: Gruß + Herr/Frau + Nachname."),
      ord(["Wie", "heißen", "Sie", "bitte?"], "Wie heißen Sie bitte?"),
      tf("„Servus“ kann man sowohl zur Begrüßung als auch zum Abschied sagen.", true, "Servus = Hallo und Tschüss.")
    ])
  ] });

D.add({ id: "a1-zahlen", lv: "A1", t: ["Zahlen, Uhrzeit und Datum", "Nombres, heure et date"], s: ["0–1000, Uhrzeit, Wochentage, Monate, Datum.", "0 à 1000, l'heure, jours, mois, date."], k: "zahlen uhrzeit datum wochentage monate nombres heure jours mois calendrier",
  b: [
    p("**Ziel dieses Kapitels:** Du zählst, nennst Preise, Uhrzeiten und Daten. Dazu gehst du mit Oratio auf den Münchner Wochenmarkt.", "**Objectif de ce chapitre :** tu comptes, donnes des prix, des heures et des dates. Pour cela tu vas avec Oratio au marché de Munich."),
    story("Auf dem Viktualienmarkt", [
      ["Samstagmorgen, kurz vor **halb acht**. Auf dem Viktualienmarkt riecht es nach frischem Brot, Käse und Blumen. Die Händler rufen: „**Zwei** Euro das Kilo! Heute nur **zwei** Euro!“ An einem Pfosten hängt ein Plakat: „**Nächste Woche beginnt die Wiesn.**“ Lena wartet schon am Maibaum. „Du bist **pünktlich**“, sagt sie. „Das ist gut. Die Münchner lieben Pünktlichkeit.“", "Samedi matin, peu avant **sept heures et demie**. Sur le Viktualienmarkt, ça sent le pain frais, le fromage et les fleurs. Les marchands crient : « **Deux** euros le kilo ! Aujourd'hui seulement **deux** euros ! » Sur un poteau est accrochée une affiche : « **La semaine prochaine commence la Wiesn.** » Lena attend déjà près du mât. « Tu es **à l'heure** », dit-elle. « C'est bien. Les Munichois adorent la ponctualité. »"],
      ["Sie üben Zahlen. „Wie viel kostet das?“, fragt Oratio. Der Händler antwortet: „**Drei fünfzig.**“ – „**Drei** Euro **fünfzig**“, wiederholt Oratio. „Und das?“ – „**Zwölf** Euro.“ Lena lacht. „Du musst nicht jede Zahl so ernst sagen. Das ist ein Markt, kein Examen.“ Sie kauft **vier** Äpfel, **drei** Brezen und **ein** Stück Käse.", "Ils s'entraînent avec les nombres. « Combien ça coûte ? », demande Oratio. Le marchand répond : « **Trois cinquante.** » – « **Trois** euros **cinquante** », répète Oratio. « Et ça ? » – « **Douze** euros. » Lena rit. « Tu n'as pas besoin de dire chaque nombre si sérieusement. C'est un marché, pas un examen. » Elle achète **quatre** pommes, **trois** bretzels et **un** morceau de fromage."],
      ["Beim Obststand bleibt sie stehen. Sie sucht die besten Äpfel, und plötzlich summt sie leise, kaum hörbar, drei oder vier Töne. Oratio schaut sie an. Lena merkt es und hört sofort auf. „**Was?**“, fragt sie. – „Nichts. Du summst.“ – „Ich summe nie“, sagt sie scharf. Ihre Wangen sind rot. „Wie viel Uhr ist es?“ – „**Neun Uhr zehn.**“ – „Ich muss um **zehn Uhr fünfzehn** in der Vorlesung sein.“", "Au stand de fruits, elle s'arrête. Elle cherche les meilleures pommes, et soudain elle fredonne doucement, à peine audible, trois ou quatre notes. Oratio la regarde. Lena le remarque et s'arrête aussitôt. « **Quoi ?** », demande-t-elle. – « Rien. Tu fredonnes. » – « Je ne fredonne jamais », dit-elle sèchement. Ses joues sont rouges. « Quelle heure est-il ? » – « **Neuf heures dix.** » – « Je dois être au cours à **dix heures quinze**. »"],
      ["Sie verabreden sich: **dienstags** und **samstags**, immer um **halb acht**. „Morgen kommen meine Kartons“, sagt Oratio. „Viel Spaß“, sagt Lena. „Sonntags habe ich keine Zeit.“ Sie nimmt ihre Tasche und geht schnell zwischen den Ständen weg. Oratio bleibt allein bei den Äpfeln und den Blumen. Er zählt: **eins, zwei, drei.** Drei Tage bis Dienstag. Er lächelt. Er weiß nicht, warum. Er weiß nur, dass er plötzlich gern **pünktlich** ist.", "Ils prennent rendez-vous : **le mardi** et **le samedi**, toujours à **sept heures et demie**. « Demain, mes cartons arrivent », dit Oratio. « Bon courage », dit Lena. « Le dimanche, je n'ai pas de temps. » Elle prend son sac et s'éloigne vite entre les étals. Oratio reste seul parmi les pommes et les fleurs. Il compte : **un, deux, trois.** Trois jours jusqu'à mardi. Il sourit. Il ne sait pas pourquoi. Il sait seulement que, soudain, il aime bien être **à l'heure**."]
    ], "→ Lena summt – und sagt, sie summt nie. Und morgen hat sie angeblich keine Zeit …"),    h("Die Zahlen 0–20", "Les nombres de 0 à 20"),
    tb(["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"], [["null", "eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn"]]),
    tb(["11", "12", "13", "14", "15", "16", "17", "18", "19", "20"], [["elf", "zwölf", "dreizehn", "vierzehn", "fünfzehn", "sechzehn", "siebzehn", "achtzehn", "neunzehn", "zwanzig"]]),
    h("Die Zehner und Hunderter", "Les dizaines et centaines"),
    tb(["20", "30", "40", "50", "60", "70", "80", "90", "100", "1000"], [["zwanzig", "dreißig", "vierzig", "fünfzig", "sechzig", "siebzig", "achtzig", "neunzig", "hundert", "tausend"]]),
    p("Die Zahlen von 21 bis 99 liest man **umgekehrt**: erst die Einer, dann „und“, dann der Zehner: 21 = **ein**undzwanzig, 34 = **vier**unddreißig, 99 = **neun**undneunzig. „quatre-vingt“ gibt es im Deutschen nicht: 80 = achtzig, 90 = neunzig. Eins wird in der Zahl zu **ein** (einundzwanzig).", "Les nombres de 21 à 99 se lisent **à l'envers** : d'abord l'unité, puis « und », puis la dizaine : 21 = **ein**undzwanzig, 34 = **vier**unddreißig, 99 = **neun**undneunzig. En allemand, pas de « quatre-vingt » : 80 = achtzig, 90 = neunzig. « eins » devient **ein** dans le nombre (einundzwanzig)."),
    ex([["Ich bin achtundzwanzig Jahre alt.", "J'ai vingt-huit ans."], ["Das kostet neunzehn Euro fünfzig.", "Ça coûte dix-neuf euros cinquante."], ["Meine Telefonnummer ist null-eins-sieben-sechs …", "Mon numéro de téléphone est le zéro-un-sept-six …"], ["Das Hotel hat zweihundertdreißig Zimmer.", "L'hôtel a deux cent trente chambres."], ["Das Jahr 2025: zweitausendfünfundzwanzig.", "L'année 2025 : deux mille vingt-cinq."]]),
    warn("**Zwei** und **drei** klingen am Telefon ähnlich. Deshalb sagt man manchmal „**zwo**“ für 2. Und: **sechs** – **sieben** nicht verwechseln: sechzehn / siebzehn, **sechzig / siebzig**: die Silben fallen weg!", "**zwei** et **drei** se confondent au téléphone, on dit parfois « **zwo** ». Attention : sechs → **sech**zehn / **sech**zig ; sieben → **sieb**zehn / **sieb**zig : des lettres tombent !"),
    h("Die Uhrzeit", "L'heure"),
    p("Es gibt zwei Arten: die **offizielle** (Fahrplan, Radio, Termin) und die **umgangssprachliche** (im Alltag).", "Il y a deux manières : l'heure **officielle** (horaires, radio, rendez-vous) et l'heure **courante** (dans la vie de tous les jours)."),
    tb(["Uhrzeit", "Offiziell", "Alltag"], [["8:00", "acht Uhr", "acht (Uhr)"], ["8:05", "acht Uhr fünf", "fünf nach acht"], ["8:15", "acht Uhr fünfzehn", "**Viertel nach acht**"], ["8:30", "acht Uhr dreißig", "**halb neun**"], ["8:45", "acht Uhr fünfundvierzig", "**Viertel vor neun**"], ["8:50", "acht Uhr fünfzig", "zehn vor neun"], ["12:00", "zwölf Uhr", "Mittag"], ["0:00", "null Uhr", "Mitternacht"], ["14:20", "vierzehn Uhr zwanzig", "zwanzig nach zwei"]]),
    warn("**halb neun = 8:30**, nicht 9:30! „Halb“ bedeutet: „die halbe Stunde **bis** neun“. Das ist der häufigste Fehler von Französischsprachigen.", "**halb neun = 8 h 30**, pas 9 h 30 ! « halb » = « la demi-heure **avant** neuf heures ». C'est l'erreur la plus fréquente chez les francophones."),
    ex([["Wie spät ist es? – Es ist Viertel nach drei.", "Quelle heure est-il ? – Il est trois heures et quart."], ["Wann beginnt der Film? – Um halb acht.", "Quand commence le film ? – À sept heures et demie."], ["Der Zug fährt um 17:42 ab.", "Le train part à 17 h 42."], ["Von neun bis fünf Uhr.", "De neuf heures à cinq heures."]]),
    h("Wochentage, Monate, Jahreszeiten", "Jours, mois, saisons"),
    tb(["Wochentage (der)", "Monate (der)", "Jahreszeiten (der)"], [["Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag / Sonnabend, Sonntag", "Januar, Februar, März, April, Mai, Juni, Juli, August, September, Oktober, November, Dezember", "Frühling, Sommer, Herbst, Winter"]]),
    p("Alle drei Gruppen sind **maskulin** (der Montag, der Mai, der Sommer). Man sagt **am** Montag, **im** Mai, **im** Sommer, **um** 8 Uhr, **am** Wochenende, **am** Morgen / Abend, aber **in der** Nacht.", "Ces trois groupes sont **masculins** (der Montag, der Mai, der Sommer). On dit **am** Montag, **im** Mai, **im** Sommer, **um** 8 Uhr, **am** Wochenende, **am** Morgen / Abend, mais **in der** Nacht."),
    h("Das Datum", "La date"),
    p("Man benutzt **Ordnungszahlen**: der erste, der zweite, der dritte, der vierte … bis 19 mit **-te**: der siebte, der zwölfte; ab 20 mit **-ste**: der zwanzigste, der einunddreißigste. Ausnahmen: erste, dritte, siebte, achte (nur ein t).", "On utilise les **nombres ordinaux** : der erste, der zweite, der dritte, der vierte … jusqu'à 19 avec **-te** ; à partir de 20 avec **-ste**. Exceptions : erste, dritte, siebte, achte."),
    ex([["Heute ist der 25. Oktober 2026. (der fünfundzwanzigste Oktober)", "Aujourd'hui nous sommes le 25 octobre 2026."], ["Wann hast du Geburtstag? – Am 3. März. (am dritten März)", "Quand est ton anniversaire ? – Le 3 mars."], ["Ich bin am 12.04.1990 geboren.", "Je suis né le 12.04.1990."], ["Im Sommer fahren wir ans Meer.", "En été nous allons à la mer."]]),
    h("Fragen und Antworten rund um Zeit und Zahlen", "Questions et réponses autour du temps et des nombres"),
    gl("", [
      ["Wie spät ist es? / Wie viel Uhr ist es?", ["Die Frage nach der Uhrzeit. Antwort: „Es ist …“", "La question de l'heure. Réponse : « Es ist … »"], "Wie spät ist es? – Es ist **halb acht**.", "Quelle heure est-il ? – Il est sept heures et demie."],
      ["Um wie viel Uhr …? / Wann …?", ["Die Frage nach einem Zeitpunkt. Antwort mit „**um** + Uhrzeit“.", "La question d'un moment précis. Réponse avec « **um** + heure »."], "**Um wie viel Uhr** öffnet der Markt? – **Um** sieben.", "À quelle heure ouvre le marché ? – À sept heures."],
      ["von … bis …", ["Ein Zeitraum von einem Anfang bis zu einem Ende.", "Une période du début à la fin."], "Der Markt ist **von** sieben **bis** vierzehn Uhr offen.", "Le marché est ouvert de sept à quatorze heures."],
      ["Wie viel kostet das? / Was kostet das?", ["Frage nach dem Preis. Preis sagen: „vier Euro fünfzig“ (nicht „Komma“).", "Question du prix. On dit : « vier Euro fünfzig » (pas « virgule »)."], "**Was kostet** das Brot? – Drei Euro zwanzig.", "Combien coûte le pain ? – Trois euros vingt."],
      ["heute – morgen – übermorgen / gestern – vorgestern", ["Wichtige Tagesangaben: aujourd'hui – demain – après-demain / hier – avant-hier.", "Indications de jours importantes : aujourd'hui – demain – après-demain / hier – avant-hier."], "**Heute** ist Samstag, **morgen** ist Sonntag.", "Aujourd'hui c'est samedi, demain c'est dimanche."]
    ]),
    D.krass([
      ["Im Deutschen sagt man die Einer **vor** den Zehnern: 21 = „einundzwanzig“ (ein-und-zwanzig). Wie bei einem Zahlenschloss rückwärts!", "En allemand on dit les unités **avant** les dizaines : 21 = « einundzwanzig » (un-et-vingt)."],
      ["Die Telefonnummer sagt man oft in Zweiergruppen: 25 17 = „fünfundzwanzig siebzehn“. Deutsche sagen auch „zwo“ statt „zwei“, damit man es nicht mit „drei“ verwechselt.", "Les numéros de téléphone se disent souvent par paires. On dit aussi « zwo » au lieu de « zwei », pour ne pas confondre avec « drei »."],
      ["Der Punkt und das Komma sind vertauscht: 1.000,50 € heißt „eintausend Euro fünfzig“. Dezimalkomma, Tausenderpunkt!", "Le point et la virgule sont inversés : 1.000,50 € se lit « mille euros cinquante ». Virgule décimale, point des milliers !"]
    ]),
    D.tief(["Vertiefung: Zahlen ohne Fehler", "Approfondissement : les nombres sans erreur"], [
      ["Die Zahl **eins** verliert ihr -s vor dem Nomen: **ein** Euro. Allein heißt es „eins“: „Ich habe nur eins.“", "**eins** perd son -s devant un nom : **ein** Euro."],
      ["Besondere Formen: **sechzehn** (nicht „sechszehn“), **siebzehn**, **dreißig** (mit ß), **sechzig**, **siebzig**.", "Formes particulières : **sechzehn**, **siebzehn**, **dreißig**, **sechzig**, **siebzig**."],
      ["Zahlen über 100 schreibt man zusammen: **zweihundertdreiundvierzig**. 1999 als Jahr sagt man „neunzehnhundertneunundneunzig“.", "Les nombres s'écrivent en un mot : **zweihundertdreiundvierzig**. L'année 1999 : « neunzehnhundertneunundneunzig »."],
      ["Uhrzeit: 08:15 = „Viertel nach acht“, 08:30 = „halb neun“ (!), 08:45 = „Viertel vor neun“. „Halb“ zeigt immer auf die **nächste** Stunde.", "Heure : 8 h 30 = « halb neun » (!), « moitié vers neuf ». « Halb » pointe toujours vers l'heure **suivante**."]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Der Markt ist auf dem Viktualienmarkt.", true, "Ja."),
      tf("Lena kauft vier Äpfel.", true, "Ja."),
      tf("Lena sagt: „Ich summe oft.“", false, "Falsch: „Ich summe **nie**.“"),
      tf("Sie treffen sich dienstags und samstags.", true, "Ja: um halb acht.")
    ]),
    xg("Zahlen verstehen", "Comprendre les nombres", [
      mc(["Was ist 34?", "Que vaut 34 ?"], ["vierunddreißig", "dreiundvierzig", "dreißigvier", "viertausend"], 0, "Erst die Einer, dann „und“, dann der Zehner: vier-und-dreißig."),
      mc(["Wie schreibt man 70?", "Comment écrit-on 70 ?"], ["sechzig", "siebzig", "siebenzig", "siebenzehn"], 1, "sieben → sieb-zig (die Silben „en“ fallen weg)."),
      mc(["Was ist 99?", "Que vaut 99 ?"], ["neunundneunzig", "neunzigneun", "vierzwanzigneunzehn", "neunneunzig"], 0),
      mc(["Wie sagt man 80 im Deutschen?", "Comment dit-on 80 en allemand ?"], ["vierzwanzig", "achtzig", "achtzehn", "zwanzigacht"], 1, "Im Deutschen gibt es kein „quatre-vingt“: 80 = achtzig.")
    ]),
    xg("Schreib die Zahl als Wort", "Écris le nombre en toutes lettres", [
      gn("21 = ___", "einundzwanzig", "Eins wird in zusammengesetzten Zahlen zu „ein“."),
      gn("47 = ___", "siebenundvierzig", "sieben + und + vierzig."),
      gn("16 = ___", "sechzehn", "sechs → sech-zehn."),
      gn("63 = ___", "dreiundsechzig", "drei + und + sechzig.")
    ]),
    xg("Uhrzeit", "Heure", [
      mc(["7:30 Uhr – wie sagt man im Alltag?", "7 h 30 – comment dit-on dans la vie courante ?"], ["halb sieben", "halb acht", "Viertel acht", "sieben halb"], 1, "„halb acht“ = die halbe Stunde **bis** acht = 7:30."),
      mc(["„Viertel vor drei“ ist …", "« Viertel vor drei » c'est …"], ["2:45", "3:15", "2:15", "3:45"], 0),
      mc(["„Viertel nach vier“ ist …", "« Viertel nach vier » c'est …"], ["3:45", "4:15", "4:45", "5:15"], 1),
      mc(["Der Film beginnt um 20:30. Das heißt im Alltag:", "Le film commence à 20 h 30. Dans la vie courante :"], ["halb neun", "halb acht", "Viertel nach acht", "zwanzig vor neun"], 0, "20:30 = 8:30 Uhr abends = halb neun.")
    ]),
    xg("Datum und Zeitangaben: Wähle das richtige Wort", "Date et indications de temps : choisis le bon mot", [
      gc("Ich habe ___ Mai Geburtstag.", "im", "Monate: **im** Mai."),
      gc("Wir treffen uns ___ Montag.", "am", "Wochentage: **am** Montag."),
      gc("Der Kurs beginnt ___ neun Uhr.", "um", "Uhrzeit: **um** neun Uhr."),
      gc("Der Markt ist ___ sieben ___ vierzehn Uhr offen.", ["von", "bis"], "Zeitraum: **von … bis …**.")
    ]),
    xg("Ordne zu", "Associe", [
      mat([["13", "dreizehn"], ["40", "vierzig"], ["60", "sechzig"], ["200", "zweihundert"], ["1000", "tausend"], ["17", "siebzehn"]])
    ]),
    xg("Satz bilden", "Former des phrases", [
      ord(["Der", "Zug", "fährt", "um", "halb", "acht", "ab."], "Der Zug fährt um halb acht ab."),
      ord(["Wann", "beginnt", "der", "Film?"], "Wann beginnt der Film?"),
      ord(["Heute", "ist", "der", "fünfundzwanzigste", "Oktober."], "Heute ist der fünfundzwanzigste Oktober.")
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gn("Wie schreibt man 34 in Buchstaben? vier___dreißig", "und", "Einer zuerst: vierunddreißig."),
      gn("Schreib die Zahl 16 in Buchstaben (ohne Leerzeichen):", "sechzehn", "sechzehn – ohne s vor dem z."),
      mc("08:30 Uhr heißt auf Deutsch …", ["halb acht", "halb neun", "Viertel neun"], 1, "halb neun: die Hälfte bis neun."),
      mc("Wie liest man 1.250,00 €?", ["ein Komma zwei fünf null Euro", "eintausendzweihundertfünfzig Euro", "zwölf Euro fünfzig"], 1, "Tausenderpunkt: 1.250 = eintausendzweihundertfünfzig.")
    ])
  ] });

D.add({ id: "a1-artikel", lv: "A1", t: ["Nomen, Artikel und Plural", "Noms, articles et pluriel"], s: ["der, die, das – ein, eine, kein – und wie man den Plural bildet.", "der, die, das – ein, eine, kein – et comment former le pluriel."], k: "artikel genus der die das nomen plural substantiv ein eine kein article genre pluriel nom neutre",
  b: [
    p("**Ziel dieses Kapitels:** Du lernst der, die, das und ein, eine – und warum jedes Nomen sein Geschlecht hat. Zuerst zieht Oratio um.", "**Objectif de ce chapitre :** tu apprends der, die, das et ein, eine – et pourquoi chaque nom a son genre. D'abord Oratio emménage."),
    story("Der Umzug", [
      ["Am Sonntag kommt der Lastwagen mit Oratios Kartons. Es sind zehn, und sie sind schwer. **Der** Fahrer trägt **den** ersten Karton in **den** Flur und geht wieder. Oratio steht vor **der** Treppe und schaut auf **die** Kartons. **Die** Treppe ist lang, und **der** Weg in **den** ersten Stock ist noch länger. In **der** Küche gibt es einen alten Kamin, **der** nicht mehr funktioniert.", "Le dimanche, le camion arrive avec les cartons d'Oratio. Il y en a dix, et ils sont lourds. **Le** chauffeur porte **le** premier carton dans **le** couloir et repart. Oratio se tient devant **l'**escalier et regarde **les** cartons. **L'**escalier est long, et **le** chemin jusqu'au premier étage est encore plus long. Dans **la** cuisine, il y a une vieille cheminée qui ne fonctionne plus."],
      ["Da kommt Tom aus dem Haus Nummer fünf, mit einer Tüte voller **Brezen**. Er ist Bäcker, seine Bäckerei ist nebenan, und seine Haare sind weiß vom Mehl. „Gute Nachbarn bringen immer etwas mit“, sagt er und grinst. „**Der** Kaffee kommt von mir, **die** Brezen auch. **Das** Mehl ist ein Geschenk – es ist überall.“ Hinter ihm läuft ein kleines Mädchen mit einem Rucksack. „Das ist meine Schwester Mia. **Das** Mädchen trägt **die** kleinen Kartons.“", "Alors Tom sort de la maison numéro cinq, avec un sac plein de **bretzels**. Il est boulanger, sa boulangerie est à côté, et ses cheveux sont blancs de farine. « Les bons voisins apportent toujours quelque chose », dit-il en souriant. « **Le** café vient de moi, **les** bretzels aussi. **La** farine est un cadeau – elle est partout. » Derrière lui court une petite fille avec un sac à dos. « Voici ma sœur Mia. **La** petite fille porte **les** petits cartons. »"],
      ["„Warum **das** Mädchen?“, fragt Oratio. „Mia ist doch **eine** Frau – **die** Frau, **die** Mutter, **die** Tochter. Und **das** Mädchen?“ – „Weil Deutsch verrückt ist“, sagt Tom. „**Der** Löffel, **die** Gabel, **das** Messer. Es gibt keinen Grund. Du musst **den** Artikel mitlernen, zu jedem Wort.“ Mia nickt ernst. „Ich bin **das** Mädchen, und ich bin sehr stark.“ Sie trägt **die** Lampe in **die** Wohnung. Oratio lacht zum ersten Mal seit Tagen.", "« Pourquoi **das** Mädchen ? », demande Oratio. « Mia est pourtant **une** femme – **die** Frau, **die** Mutter, **die** Tochter. Et **das** Mädchen ? » – « Parce que l'allemand est fou », dit Tom. « **Der** Löffel, **die** Gabel, **das** Messer. Il n'y a aucune raison. Tu dois apprendre **l'**article avec chaque mot. » Mia acquiesce gravement. « Je suis **das** Mädchen, et je suis très forte. » Elle porte **la** lampe dans l'appartement. Oratio rit pour la première fois depuis des jours."],
      ["Gegen Mittag kommt Lena. „Ich war zufällig in der Nähe“, sagt sie. Sie nimmt **einen** Karton und trägt ihn die Treppe hinauf. In **der** Küche bleibt sie vor **dem** Kamin stehen. Sie legt **die** Hand an **die** Wand und lauscht. „**Der** Kamin geht bis in **den** Keller, weißt du das?“ – „Woher weißt du das?“, fragt Oratio. „Ich kenne alte Häuser“, sagt Lena schnell. Sie nimmt **den** nächsten Karton und geht.", "Vers midi, Lena arrive. « J'étais par hasard dans le coin », dit-elle. Elle prend **un** carton et le monte par l'escalier. Dans **la** cuisine, elle s'arrête devant **la** cheminée. Elle pose **la** main sur **le** mur et écoute. « **La** cheminée descend jusqu'à **la** cave, tu le savais ? » – « Comment le sais-tu ? », demande Oratio. « Je connais les vieilles maisons », dit Lena vite. Elle prend **le** carton suivant et s'en va."],
      ["Am Abend sind die Kartons leer, und die Wohnung riecht nach Kaffee. Tom, Mia und Lena gehen nach Hause. Oratio steht allein am Fenster. Er schaut auf **die** Straße, auf **das** Licht der Tram, auf **den** Mond über **dem** Dach. Dann hört er es wieder. Aus **dem** Kamin, ganz leise: Eine Frau singt. Heute klingt sie traurig. Und Oratio denkt an **den** Satz von Lena: Der Kamin geht bis in den Keller.", "Le soir, les cartons sont vides, et l'appartement sent le café. Tom, Mia et Lena rentrent chez eux. Oratio se tient seul à la fenêtre. Il regarde **la** rue, **la** lumière du tram, **la** lune au-dessus du toit. Puis il l'entend de nouveau. De **la** cheminée, tout doucement : une femme chante. Aujourd'hui, elle sonne triste. Et Oratio pense à **la** phrase de Lena : la cheminée descend jusqu'à la cave."]
    ], "→ Lena kennt das Haus. Und die Stimme singt wieder, genau in dem Kamin, von dem sie gesprochen hat."),
    gl("Die drei Artikel – so benutzt du sie", [
      ["der – ein", ["maskulin (männlich). Bestimmt: **der**; unbestimmt: **ein**.", "masculin. Défini : **der** ; indéfini : **ein**."], "**Der** Tisch ist alt. – Da steht **ein** Tisch.", "La table est vieille. – Il y a une table là."],
      ["die – eine", ["feminin (weiblich). Bestimmt: **die**; unbestimmt: **eine**.", "féminin. Défini : **die** ; indéfini : **eine**."], "**Die** Lampe ist neu. Das ist **eine** Lampe.", "La lampe est neuve. C'est une lampe."],
      ["das – ein", ["neutral (sächlich). Bestimmt: **das**; unbestimmt: **ein**.", "neutre. Défini : **das** ; indéfini : **ein**."], "**Das** Buch liegt hier. Das ist **ein** Buch.", "Le livre est ici. C'est un livre."],
      ["die (Plural) – kein / keine", ["Im Plural gibt es immer **die**. Der unbestimmte Artikel fehlt. Verneinung: **keine**.", "Au pluriel il y a toujours **die**. L'article indéfini manque. Négation : **keine**."], "**Die** Bücher sind neu. Ich habe **keine** Teller.", "Les livres sont neufs. Je n'ai pas d'assiettes."]
    ]),    p("Jedes deutsche Nomen hat ein **Genus** (grammatisches Geschlecht): **maskulin** (der), **feminin** (die) oder **neutral** (das). Es gibt nur zwei Genera im Französischen – im Deutschen kommt das Neutrum dazu. Das Genus ist oft nicht logisch (das Mädchen, die Sonne, der Mond) – lerne deshalb **jedes Nomen mit Artikel**.", "Chaque nom allemand a un **genre** : **masculin** (der), **féminin** (die) ou **neutre** (das). Le français n'a que deux genres – l'allemand ajoute le neutre. Le genre est souvent illogique (das Mädchen, die Sonne, der Mond) – apprends donc **chaque nom avec son article**."),
    tb(["", "maskulin", "feminin", "neutral", "Plural"], [["bestimmt (le/la/les)", "**der** Tisch", "**die** Lampe", "**das** Buch", "**die** Tische"], ["unbestimmt (un/une)", "**ein** Tisch", "**eine** Lampe", "**ein** Buch", "– (Tische)"], ["Verneinung", "**kein** Tisch", "**keine** Lampe", "**kein** Buch", "**keine** Tische"]]),
    p("Im **Plural** gibt es nur **die** (alle Genera). Der unbestimmte Artikel hat im Plural keine Form – man sagt einfach „Tische“ (nicht „ein“).", "Au **pluriel** il n'y a que **die** (pour tous les genres). L'article indéfini n'a pas de pluriel – on dit simplement « Tische »."),
    h("Genus-Regeln (Tendenzen)", "Règles de genre (tendances)"),
    tb(["der", "die", "das"], [["Wochentage, Monate, Jahreszeiten, Himmelsrichtungen (der Montag, der Mai, der Norden)", "Wörter auf **-ung, -heit, -keit, -schaft, -ion, -tät, -ei, -ik** (die Zeitung, die Freiheit, die Nation)", "Verkleinerungen auf **-chen, -lein** (das Mädchen, das Brötchen)"], ["Wörter auf **-er** bei Personen/Geräten, **-ling, -ismus, -ist** (der Lehrer, der Frühling)", "die meisten Wörter auf **-e** (die Lampe, die Blume)", "Wörter auf **-um, -ment, -tum** (das Zentrum, das Dokument)"], ["Autos, Berge, Regen: der Mercedes, der Berg, der Regen", "Zahlen als Nomen, Schiffe, Blumen: die Rose, die Eins", "Infinitive als Nomen (das Essen, das Lesen), Farben (das Rot), Metalle (das Gold)"]]),
    warn("Ausnahmen gibt es viele (der Käse, die Mutter, das Auto). Verlasse dich nur auf die Regeln als **Hilfe**, nicht als Garantie.", "Il y a beaucoup d'exceptions (der Käse, die Mutter, das Auto). Les règles sont une **aide**, pas une garantie."),
    h("Der Plural", "Le pluriel"),
    tb(["Typ", "Beispiel (Singular → Plural)", "Tendenz"], [["-e (+ Umlaut)", "der Tag → die Tage · die Stadt → die Städte", "viele maskuline, einige neutrale"], ["-er (+ Umlaut)", "das Kind → die Kinder · das Haus → die Häuser", "viele neutrale"], ["-(e)n", "die Lampe → die Lampen · die Frau → die Frauen", "fast alle femininen"], ["-s", "das Auto → die Autos · das Hotel → die Hotels", "Fremdwörter"], ["– (Umlaut)", "der Lehrer → die Lehrer · der Bruder → die Brüder", "Wörter auf -er, -el, -en"]]),
    voc("Wichtige Nomen mit Artikel und Plural", [["der Tisch, die Tische", "table"], ["der Stuhl, die Stühle", "chaise"], ["die Tür, die Türen", "porte"], ["das Fenster, die Fenster", "fenêtre"], ["das Buch, die Bücher", "livre"], ["das Kind, die Kinder", "enfant"], ["der Mann, die Männer", "homme"], ["die Frau, die Frauen", "femme"], ["das Haus, die Häuser", "maison"], ["der Apfel, die Äpfel", "pomme"], ["die Stadt, die Städte", "ville"], ["das Auto, die Autos", "voiture"]]),
    tip("Lerne ein Nomen immer als „der Tisch, die Tische“ – dann hast du Genus **und** Plural gleich mit im Kopf. Im Wörterbuch steht das als „Tisch, der; -e“.", "Apprends toujours « der Tisch, die Tische » – tu mémorises genre **et** pluriel. Dans le dictionnaire : « Tisch, der ; -e »."),
    ex([["Der Mann hat einen Hund. – Die Frau hat eine Katze.", "L'homme a un chien. – La femme a un chat."], ["Das Kind hat keine Schuhe.", "L'enfant n'a pas de chaussures."], ["Ich brauche ein Buch und eine Lampe.", "J'ai besoin d'un livre et d'une lampe."]]),
    h("Nomen immer groß", "Les noms prennent toujours une majuscule"),
    p("Im Deutschen werden **alle Nomen großgeschrieben** – auch mitten im Satz: „Ich habe einen **Hund** und eine **Katze**.“ Das hilft beim Lesen: Du erkennst die Nomen sofort.", "En allemand **tous les noms prennent une majuscule** – même au milieu de la phrase : « Ich habe einen **Hund** und eine **Katze**. » Cela aide à lire : on reconnaît tout de suite les noms."),
    D.krass([
      ["Mark Twain schrieb 1880 in „The Awful German Language“, dass ein deutsches Mädchen kein Geschlecht hat – „das Mädchen“ ist sächlich – aber eine Rübe schon: „die Rübe“. Bis heute ein Klassiker.", "Mark Twain a écrit en 1880 qu'une jeune Allemande n'a pas de sexe – « das Mädchen » est neutre – alors qu'un navet en a un : « die Rübe »."],
      ["Es gibt drei Artikel, aber im Plural sind alle gleich: **die** Männer, **die** Frauen, **die** Kinder. Zum Glück!", "Il y a trois articles, mais au pluriel ils sont tous pareils : **die** Männer, **die** Frauen, **die** Kinder."],
      ["Dieselben Buchstaben, andere Bedeutung: **der See** (le lac) – **die See** (la mer). **der Leiter** (chef) – **die Leiter** (échelle).", "Mêmes lettres, autre sens : **der See** (le lac) – **die See** (la mer). **der Leiter** (le chef) – **die Leiter** (l'échelle)."]
    ]),
    D.tief(["Vertiefung: Das Geschlecht erraten", "Approfondissement : deviner le genre"], [
      ["Meistens **der**: Wochentage, Monate, Jahreszeiten (**der** Montag, **der** Mai, **der** Winter), Himmelsrichtungen und Wörter auf **-er** für Personen (der Lehrer).", "Souvent **der** : jours, mois, saisons, points cardinaux."],
      ["Meistens **die**: Wörter auf **-ung, -heit, -keit, -schaft, -ion, -tät, -ei** (die Zeitung, die Freiheit, die Universität, die Bäckerei). Die meisten Wörter auf **-e** auch.", "Presque toujours **die** : la plupart des mots en **-ung, -heit, -keit, -schaft, -ion, -tät, -ei**."],
      ["Meistens **das**: Verkleinerungen **-chen, -lein** (das Mädchen), Infinitive als Nomen (das Essen), Wörter auf **-ment, -um** (das Museum, das Dokument).", "Presque toujours **das** : diminutifs **-chen, -lein**, infinitifs substantivés, mots en **-ment, -um**."],
      ["Lerntipp: Lerne jedes Nomen **immer mit Artikel** – nie „Tisch“, immer „der Tisch“. Schreib Wörter mit Farben: blau, rot, grün.", "Astuce : apprends chaque nom **toujours avec son article**. Écris les mots en couleurs : bleu, rouge, vert."]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Tom bringt Brezen und Kaffee mit.", true, "Ja."),
      tf("Oratio hat zwanzig Kartons.", false, "Falsch: nur **zehn**."),
      tf("Der Kamin geht bis in den Keller.", true, "Ja – das sagt Lena."),
      tf("Tom wohnt weit weg von Haus Nummer sieben.", false, "Falsch: Seine Bäckerei ist **nebenan**, im Haus Nummer fünf.")
    ]),
    xg("Welcher Artikel passt? Wähle", "Quel article convient ? Choisis", [
      gc("___ Mädchen ist klein.", "Das", "Wörter auf -chen sind neutral."),
      gc("___ Zeitung ist neu.", "Die", "Wörter auf -ung sind feminin."),
      gc("___ Lehrer ist nett.", "Der", "Wörter auf -er für Personen sind meist maskulin."),
      gc("___ Montag ist ein Tag.", "Der", "Wochentage sind maskulin."),
      gc("Das ist ___ Lampe.", "eine", "Lampe ist feminin → eine.")
    ]),
    xg("Genus-Regeln anwenden", "Appliquer les règles de genre", [
      mc(["Welcher Artikel passt zu Wörtern auf -ung?", "Quel article va avec les mots en -ung ?"], ["der", "die", "das", "den"], 1, "-ung, -heit, -keit, -schaft, -ion → **die**."),
      mc(["Welcher Artikel passt zu Verkleinerungen auf -chen?", "Quel article va avec les diminutifs en -chen ?"], ["der", "die", "das", "kein"], 2, "-chen, -lein → **das**."),
      mc(["Welcher Artikel passt zu Monaten (Mai, Juni)?", "Quel article va avec les mois ?"], ["der", "die", "das", "den"], 0, "Wochentage, Monate, Jahreszeiten → **der**."),
      mc(["Wie lernst du Nomen am besten?", "Comment apprendre les noms au mieux ?"], ["nur das Wort", "mit Artikel", "nur den Plural", "gar nicht"], 1, "Immer **mit Artikel**: der Tisch, die Tische.")
    ]),
    xg("Plural: Schreib selbst", "Pluriel : écris toi-même", [
      gn("das Kind – die ___", "Kinder", "-er: Kind → Kinder."),
      gn("der Tag – die ___", "Tage", "-e: Tag → Tage."),
      gn("die Frau – die ___", "Frauen", "Feminin → meist -(e)n."),
      gn("das Auto – die ___", "Autos", "Fremdwörter → -s."),
      gn("das Haus – die ___", "Häuser", "-er + Umlaut."),
      gn("der Bruder – die ___", "Brüder", "Umlaut ohne Endung.")
    ]),
    xg("Ordne zu: Singular → Plural", "Associe : singulier → pluriel", [
      mat([["der Tisch", "die Tische"], ["die Stadt", "die Städte"], ["das Buch", "die Bücher"], ["der Lehrer", "die Lehrer"], ["die Lampe", "die Lampen"]])
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      mc("Welcher Artikel passt zu „Zeitung“?", ["der", "die", "das"], 1, "-ung → die."),
      mc("Welcher Artikel passt zu „Mädchen“?", ["der", "die", "das"], 2, "-chen → das, immer."),
      gn("___ Montag ist ein Tag. (bestimmter Artikel, maskulin, Nominativ)", "Der", "Wochentage sind maskulin."),
      mc("Wie heißt der Plural von „das Kind“?", ["die Kinder", "die Kinde", "die Kinds"], 0, "Kind → Kinder (Plural auf -er).")
    ])
  ] });

D.add({ id: "a1-praesens", lv: "A1", t: ["Verben im Präsens", "Les verbes au présent"], s: ["Regelmäßige und unregelmäßige Verben, haben, Vokalwechsel e→i, a→ä.", "Verbes réguliers et irréguliers, haben, changement de voyelle e→i, a→ä."], k: "präsens verb konjugation haben vokalwechsel regelmäßig unregelmäßig présent conjugaison verbe",
  b: [
    p("**Ziel dieses Kapitels:** Du konjugierst Verben im Präsens und erzählst deinen Tag. Zuerst ein Tag im Leben von Oratio – mit einer Überraschung am Abend.", "**Objectif de ce chapitre :** tu conjugues les verbes au présent et racontes ta journée. D'abord une journée d'Oratio – avec une surprise le soir."),
    story("Ein Tag im Leben von Oratio", [
      ["Die Tage in München werden zur Routine, und Oratio mag das. **Er steht** um sechs Uhr **auf**, **trinkt** Kaffee und **fährt** mit der U-Bahn zur Arbeit. Er **macht** ein Praktikum in einer Firma für Elektrotechnik. Er **repariert** Schaltschränke und **lernt** jeden Tag zehn neue Wörter. **Dienstags** und **samstags** **trifft** er Lena.", "Les jours à Munich deviennent une routine, et Oratio aime ça. **Il se lève** à six heures, **boit** du café et **prend** le métro pour aller au travail. Il **fait** un stage dans une entreprise d'électrotechnique. Il **répare** des armoires électriques et **apprend** chaque jour dix nouveaux mots. **Le mardi** et **le samedi**, il **retrouve** Lena."],
      ["Lena **kommt** immer zu spät und **geht** immer zu früh. Sie **bringt** einen Kaffee, **liest** seine Hausaufgaben und **korrigiert** mit rotem Stift. „Du **schreibst** wie ein Roboter“, **sagt** sie. „Aber ein netter Roboter.“ Oratio **lacht**. Er **wartet** schon am Montag auf den Dienstag. Er **findet** das lächerlich, und er **kann** nichts dagegen tun.", "Lena **arrive** toujours en retard et **part** toujours trop tôt. Elle **apporte** un café, **lit** ses devoirs et **corrige** au stylo rouge. « Tu **écris** comme un robot », **dit**-elle. « Mais un gentil robot. » Oratio **rit**. Il **attend** déjà le mardi dès le lundi. Il **trouve** ça ridicule, et il n'y **peut** rien."],
      ["Jeden Abend **hört** er die Stimme, kurz nach halb zehn. Sie **singt** leise durch den Kamin. Heute **hält** er es nicht mehr aus. Er **nimmt** den Kellerschlüssel und **geht** hinunter. Die Kellertür **ist** kalt. Als er den Schlüssel **dreht**, **hört** das Lied plötzlich auf. Die Tür **öffnet** sich ohne Geräusch. Im Keller **riecht** es nach Staub und altem Holz. Es **ist** ganz dunkel. Niemand **ist** da. Aber hinten **geht** eine Tür zum Hof zu, und kalte Luft **kommt** herein.", "Chaque soir, il **entend** la voix, peu après neuf heures et demie. Elle **chante** doucement par la cheminée. Aujourd'hui, il n'**en peut** plus. Il **prend** la clé de la cave et **descend**. La porte de la cave **est** froide. Quand il **tourne** la clé, la chanson **s'arrête** soudain. La porte **s'ouvre** sans bruit. Dans la cave, ça **sent** la poussière et le vieux bois. Il **fait** tout noir. Personne n'**est** là. Mais au fond, une porte vers la cour **se ferme**, et de l'air froid **entre**."],
      ["Er **leuchtet** mit dem Handy. Hinter einem Regal **steht** ein altes Klavier. Auf dem Klavier **liegt** ein weißes Blatt, als **wartet** es auf ihn. Zwei Zeilen: „Bitte kein Licht. Bitte leise. – N.“ Die Schrift **ist** schön und klar. Oratio **steht** lange da. Dann **nimmt** er einen Stift und **schreibt** darunter: „Guten Abend, N. Ich heiße Oratio. Ich **höre** Sie jeden Abend. Warum kein Licht?“ Er **legt** das Blatt zurück und **geht** leise nach oben.", "Il **éclaire** avec son téléphone. Derrière une étagère **se trouve** un vieux piano. Sur le piano **est posée** une feuille blanche, comme si elle l'**attendait**. Deux lignes : « Pas de lumière, s'il vous plaît. Doucement, s'il vous plaît. – N. » L'écriture **est** belle et claire. Oratio **reste** là longtemps. Puis il **prend** un stylo et **écrit** en dessous : « Bonsoir, N. Je m'appelle Oratio. Je vous **entends** chaque soir. Pourquoi pas de lumière ? » Il **remet** la feuille et **remonte** doucement."]
    ], "→ „Bitte kein Licht.“ Jemand hat auf ihn gewartet. Wer ist N.?"),    p("Das Präsens benutzt man für Gegenwart, Gewohnheiten und oft auch für die **Zukunft** („Morgen fahre ich nach Paris“). Es gibt **keine** Verlaufsform: „Ich lerne“ heißt „j'apprends“ **und** „je suis en train d'apprendre“.", "Le présent s'emploie pour le présent, les habitudes et souvent pour le **futur** (« Morgen fahre ich nach Paris »). Il n'y a **pas** de forme progressive : « Ich lerne » = « j'apprends » **et** « je suis en train d'apprendre »."),
    h("Regelmäßige Verben", "Verbes réguliers"),
    p("Infinitiv auf **-en**: lern**en**. Du nimmst den Stamm (lern-) und hängst die Endungen an. Endet der Stamm auf **-d, -t** oder Konsonant + m/n (arbeit-, find-, öffn-), steht ein **-e-** davor: du arbeit**e**st, er arbeit**e**t.", "Infinitif en **-en** : lern**en**. Tu prends le radical (lern-) et ajoutes les terminaisons. Si le radical finit par **-d, -t** ou consonne + m/n (arbeit-, find-, öffn-), on ajoute un **-e-** : du arbeit**e**st, er arbeit**e**t."),
    tb(["", "lernen", "arbeiten", "heißen / tanzen (Stamm auf s, ß, z)"], [["ich", "lern**e**", "arbeit**e**", "heiß**e**"], ["du", "lern**st**", "arbeit**e**st", "heiß**t**"], ["er/sie/es", "lern**t**", "arbeit**e**t", "heiß**t**"], ["wir", "lern**en**", "arbeit**en**", "heiß**en**"], ["ihr", "lern**t**", "arbeit**e**t", "heiß**t**"], ["sie/Sie", "lern**en**", "arbeit**en**", "heiß**en**"]]),
    h("sein und haben", "sein et haben"),
    tb(["", "sein", "haben"], [["ich", "bin", "habe"], ["du", "bist", "hast"], ["er/sie/es", "ist", "hat"], ["wir", "sind", "haben"], ["ihr", "seid", "habt"], ["sie/Sie", "sind", "haben"]]),
    h("Vokalwechsel bei du und er/sie/es", "Changement de voyelle (du, er/sie/es)"),
    p("Bei einigen häufigen Verben ändert sich der Vokal **nur** in der 2. und 3. Person Singular. Ich, wir, ihr, sie bleiben normal.", "Chez certains verbes fréquents, la voyelle change **seulement** à la 2ᵉ et 3ᵉ personne du singulier. ich, wir, ihr, sie restent normaux."),
    tb(["Wechsel", "Infinitiv", "ich", "du", "er/sie/es"], [["**e → i**", "sprechen", "spreche", "sprichst", "spricht"], ["**e → i**", "essen", "esse", "isst", "isst"], ["**e → i**", "geben", "gebe", "gibst", "gibt"], ["**e → ie**", "sehen", "sehe", "siehst", "sieht"], ["**e → ie**", "lesen", "lese", "liest", "liest"], ["**a → ä**", "fahren", "fahre", "fährst", "fährt"], ["**a → ä**", "schlafen", "schlafe", "schläfst", "schläft"], ["**a → ä**", "tragen", "trage", "trägst", "trägt"], ["**au → äu**", "laufen", "laufe", "läufst", "läuft"], ["**o → ö**", "stoßen", "stoße", "stößt", "stößt"], ["unregelmäßig", "wissen", "weiß", "weißt", "weiß"], ["unregelmäßig", "nehmen", "nehme", "nimmst", "nimmt"], ["unregelmäßig", "werden", "werde", "wirst", "wird"]]),
    ex([["Ich spreche Deutsch, und du sprichst Französisch.", "Je parle allemand, et toi tu parles français."], ["Er isst gern Pizza und liest viel.", "Il aime manger de la pizza et lit beaucoup."], ["Sie fährt jeden Tag mit dem Bus.", "Elle prend le bus tous les jours."], ["Wir haben heute Zeit. Habt ihr auch Zeit?", "Nous avons du temps aujourd'hui. Vous aussi ?"]]),
    voc("Wichtige Verben (A1)", [["machen", "faire"], ["gehen", "aller (à pied)"], ["kommen", "venir"], ["lernen", "apprendre"], ["arbeiten", "travailler"], ["trinken", "boire"], ["essen", "manger"], ["lesen", "lire"], ["schreiben", "écrire"], ["sprechen", "parler"], ["sehen", "voir"], ["hören", "écouter / entendre"], ["kaufen", "acheter"], ["fahren", "aller (en véhicule), conduire"], ["schlafen", "dormir"], ["spielen", "jouer"], ["kochen", "cuisiner"], ["wohnen", "habiter"]]),
    h("Endungen im Überblick", "Les terminaisons en un coup d'œil"),
    gl("", [
      ["-e (ich)", ["Bei ich endet jedes Verb auf **-e**: ich lerne, ich arbeite, ich habe.", "À la 1ʳᵉ personne tous les verbes finissent en **-e** : ich lerne, ich arbeite, ich habe."], "**Ich lerne** Deutsch.", "J'apprends l'allemand."],
      ["-st (du)", ["Bei du endet jedes Verb auf **-st** – auch bei sein: du bist.", "À la 2ᵉ personne tous les verbes finissent en **-st** – aussi sein : du bist."], "**Du arbeitest** zu viel.", "Tu travailles trop."],
      ["-t (er/sie/es und ihr)", ["Er/sie/es und ihr haben dieselbe Endung **-t**.", "Il/elle/on et vous (pl.) ont la même terminaison **-t**."], "**Er liest** / **Ihr lest** die Zeitung.", "Il lit / Vous lisez le journal."],
      ["-en (wir und sie/Sie)", ["Wir, sie (Plural) und Sie (höflich) haben die Endung **-en** – wie der Infinitiv.", "wir, sie (pluriel) et Sie (politesse) ont la terminaison **-en** – comme l'infinitif."], "**Wir wohnen** in Hamburg.", "Nous habitons à Hambourg."]
    ]),
    tip("**Vokalwechsel erkennst du am Wörterbuch:** Verben wie sprechen, essen, lesen, sehen, fahren, schlafen, nehmen haben bei **du** und **er/sie/es** einen anderen Vokal. Lerne sie gleich mit diesen Formen: „sprechen – du sprichst – er spricht“.", "**Le changement de voyelle** : des verbes comme sprechen, essen, lesen, sehen, fahren, schlafen, nehmen changent de voyelle à **du** et **er/sie/es**. Apprends-les avec ces formes : « sprechen – du sprichst – er spricht »."),
    D.krass([
      ["„Sein“ ist eines der unregelmäßigsten Verben: ich **bin**, du **bist**, er **ist**, wir **sind** … Das Wort „be“ im Englischen ist genauso wild. Das haben beide Sprachen gemeinsam.", "« sein » est l'un des verbes les plus irréguliers : ich **bin**, du **bist**, er **ist**… L'anglais « be » aussi."],
      ["Im Deutschen reicht ein einziges Wort für drei englische Zeiten: „Ich lerne Deutsch“ = I learn / I am learning / I do learn.", "En allemand un seul présent suffit pour trois temps de l'anglais : « Ich lerne Deutsch » = je apprends / suis en train d'apprendre."],
      ["Man benutzt das Präsens auch für die Zukunft: „Morgen fahre ich nach Berlin.“ Zukunft braucht nur ein Zeitwort wie **morgen**.", "On utilise aussi le présent pour le futur : « Morgen fahre ich nach Berlin. »"]
    ]),
    D.tief(["Vertiefung: Regeln, die Verben ändern", "Approfondissement : les règles qui changent les verbes"], [
      ["Stamm auf **-t, -d** oder **-n/-m nach Konsonant**: Man schiebt ein **-e-** ein: du arbeit**e**st, er arbeit**e**t, du find**e**st, er atm**e**t.", "Radical en **-t, -d** : on ajoute un **-e-** : du arbeit**e**st, er arbeit**e**t, du find**e**st."],
      ["Stamm auf **-s, -ß, -z, -x**: Bei **du** nur **-t**: du heiß**t**, du tanz**t**, du reis**t** – nicht „heißst“.", "Radical en **-s, -ß, -z** : à **du** seulement **-t** : du heiß**t**, du tanz**t**."],
      ["Vokalwechsel nur bei **du** und **er/sie/es**: **e → i** (sprechen: du spr**i**chst), **e → ie** (sehen: du s**ie**hst), **a → ä** (fahren: du f**ä**hrst).", "Changement de voyelle seulement à **du** et **er/sie/es** : **e → i**, **e → ie**, **a → ä**."],
      ["**Wissen** (Fakten) und **kennen** (Personen, Orte): „Ich **weiß**, wo er wohnt. Ich **kenne** ihn.“ Wissen ist unregelmäßig: ich weiß, du weißt.", "**wissen** (faits) et **kennen** (personnes, lieux). « wissen » est irrégulier : ich weiß, du weißt."]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Oratio macht ein Praktikum in einer Elektrofirma.", true, "Ja."),
      tf("Lena kommt immer zu früh.", false, "Falsch: immer zu **spät**."),
      tf("Er hört die Stimme jeden Abend kurz nach halb zehn.", true, "Ja."),
      tf("Auf dem Zettel im Keller steht „Bitte Licht!“.", false, "Falsch: „Bitte **kein** Licht.“")
    ]),
    xg("Welche Form ist richtig? (Wähle)", "Quelle forme est correcte ? (choisis)", [
      mc(["Du ___ (fahren) mit dem Bus.", "Du ___ (fahren) mit dem Bus."], ["fahrst", "fährst", "fahrt", "fahre"], 1, "fahren: a → ä bei du und er/sie/es."),
      mc(["Er ___ (essen) gern Pizza.", "Er ___ (essen) gern Pizza."], ["esst", "isst", "esse", "ist"], 1, "essen: e → i bei du und er/sie/es."),
      mc(["Er ___ (arbeiten) viel.", "Er ___ (arbeiten) viel."], ["arbeitet", "arbeitt", "arbeit", "arbeiten"], 0, "Stamm auf -t → ein -e- davor: arbeit**e**t."),
      mc(["Wir ___ (haben) heute Zeit.", "Wir ___ (haben) heute Zeit."], ["habt", "hat", "haben", "habe"], 2, "wir → -en: wir haben."),
      mc(["Du ___ (nehmen) den Bus.", "Du ___ (nehmen) den Bus."], ["nehmst", "nimmst", "nimmt", "nehme"], 1, "nehmen ist unregelmäßig: du nimmst, er nimmt.")
    ]),
    xg("Lücken: Wähle die richtige Form", "Compléter : choisis la bonne forme", [
      gc("Ich ___ Deutsch. (lernen)", "lerne", "ich → -e."),
      gc("Er ___ Französisch. (sprechen)", "spricht", "sprechen: er spricht."),
      gc("Du ___ ein Buch. (lesen)", "liest", "lesen: du liest."),
      gc("Ihr ___ Hunger. (haben)", "habt", "ihr + haben → habt."),
      gc("Sie ___ lange. (schlafen, 3. Pers. Sg.)", "schläft", "schlafen: sie schläft.")
    ]),
    xg("Schreib selbst die Verbform", "Écris toi-même la forme du verbe", [
      gn("Du ___ (sehen) den Film.", "siehst", "sehen → du siehst."),
      gn("Er ___ (fahren) jeden Tag.", "fährt", "fahren → er fährt."),
      gn("Ich ___ (haben) einen Hund.", "habe", "ich → -e."),
      gn("Wir ___ (essen) Brot.", "essen", "wir → -en."),
      gn("Er ___ (schlafen) lange.", "schläft", "schlafen → er schläft.")
    ]),
    xg("Ordne zu: Infinitiv → Form", "Associe : infinitif → forme", [
      mat([["sprechen (er)", "spricht"], ["fahren (du)", "fährst"], ["lesen (er)", "liest"], ["sein (ihr)", "seid"], ["haben (du)", "hast"]])
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gn("arbeiten → Du ___ viel. (du)", "arbeitest", "Stamm auf -t: du arbeitest."),
      gn("fahren → Er ___ nach Köln. (er)", "fährt", "a → ä bei er."),
      gn("sprechen → Du ___ gut Deutsch. (du)", "sprichst", "e → i bei du."),
      mc("Welcher Satz ist richtig?", ["Du heißst Koffi.", "Du heißt Koffi.", "Du heißest Koffi."], 1, "Stamm auf ß: nur -t."),
      mc("Ich ___, wo das Museum ist.", ["kenne", "weiß", "wissen"], 1, "wissen für Fakten: Ich weiß, wo ...")
    ])
  ] });

D.add({ id: "a1-satz", lv: "A1", t: ["Der Satz: Wortstellung, Fragen, Verneinung", "La phrase : ordre des mots, questions, négation"], s: ["Verb auf Position 2, W-Fragen, Ja/Nein-Fragen, nicht und kein.", "Verbe en position 2, questions, oui/non, nicht et kein."], k: "satzbau wortstellung position verb frage verneinung nicht kein w-frage ordre des mots négation question",
  b: [
    p("**Ziel dieses Kapitels:** Du stellst Fragen (wo, wann, wer, warum) und bildest einfache Sätze mit nicht, kein und doch. Zuerst eine Geschichte aus Toms Küche.", "**Objectif de ce chapitre :** tu poses des questions (où, quand, qui, pourquoi) et formes des phrases simples avec nicht, kein et doch. D'abord une histoire dans la cuisine de Tom."),
    story("In Toms Küche", [
      ["Um sieben Uhr morgens steht Oratio in Toms Backstube. Er schläft nicht mehr gut. Tom steht am Tisch, weiß von Mehl, und formt Brötchen. „**Was** ist los?“, fragt er. „Du siehst aus, als siehst du einen Geist.“ – „**Kann** ich mit dir frühstücken?“ – „**Natürlich!** Ich backe schon seit drei Uhr, aber für dich habe ich Zeit.“ Oben in der Küche riecht es nach Hefe und Kaffee.", "À sept heures du matin, Oratio se tient dans le fournil de Tom. Il ne dort plus bien. Tom est debout à la table, blanc de farine, et façonne des petits pains. « **Qu'est-ce qui se passe ?** », demande-t-il. « On dirait que tu vois un fantôme. » – « **Je peux** prendre le petit-déjeuner avec toi ? » – « **Bien sûr !** Je fais du pain depuis trois heures, mais pour toi j'ai le temps. » En haut, dans la cuisine, ça sent la levure et le café."],
      ["Oratio erzählt von der Stimme, vom Klavier und vom Zettel. Tom hört zu. „**Wer** singt? **Wann** singt sie? **Wo** genau ist das Klavier? **Warum** will sie kein Licht?“ Oratio antwortet auf jede Frage: „Ich weiß es **nicht**. Ich mache **kein** Licht.“ Tom lacht. „Frau Schäfer aus dem zweiten Stock sagt, im Haus singt die Nachtigall. Sie sagt es seit dreißig Jahren. **Nachtigall** – ein Vogel, der nur nachts singt.“ Oratio schaut ihn an. „N.“, sagt er. „Wie Nachtigall.“", "Oratio raconte la voix, le piano et le papier. Tom écoute. « **Qui** chante ? **Quand** chante-t-elle ? **Où** est exactement le piano ? **Pourquoi** ne veut-elle **pas** de lumière ? » Oratio répond à chaque question : « Je **ne** sais **pas**. Je **ne** fais **aucune** lumière. » Tom rit. « Mme Schäfer du deuxième étage dit que dans la maison chante le rossignol. Elle le dit depuis trente ans. **Nachtigall** – un oiseau qui ne chante que la nuit. » Oratio le regarde. « N. », dit-il. « Comme Nachtigall. »"],
      ["„Aber ein Geist antwortet **nicht**“, sagt Oratio. Er holt einen Zettel aus der Jacke. Gestern Abend liegt wieder ein Blatt auf dem Klavier, und unter seinem Satz steht ein neuer: „Ich bin **kein** Geist. Ich bin **nicht** gefährlich. Ich singe nur nachts. Bitte **keine** Fragen, Oratio. – N.“ Tom liest den Zettel zweimal. „Sie kennt deinen Namen. Sie hat den Zettel gesehen. Sie ist **nicht** weit weg.“", "« Mais un fantôme **ne** répond **pas** », dit Oratio. Il sort un papier de sa veste. Hier soir, il y a de nouveau une feuille sur le piano, et sous sa phrase, il y en a une nouvelle : « Je **ne** suis **pas** un fantôme. Je **ne** suis **pas** dangereuse. Je ne chante que la nuit. **Pas** de questions, s'il vous plaît, Oratio. – N. » Tom lit le papier deux fois. « Elle connaît ton nom. Elle a vu ton papier. Elle **n'**est **pas** loin. »"],
      ["„Dann ist N. eine Frau“, sagt Tom. „Eine Nachtigall, die schreibt.“ Er lacht, aber nicht lange. „Und wie läuft es mit Lena?“ – „Gut. Sie ist **nicht** immer nett, aber sie ist … interessant.“ Tom grinst. „Interessant. Soso.“ Oratio wird rot. „**Kein** Wort mehr!“ Tom hebt die Hände. „Ich sage **nichts**. Ich backe nur.“ Draußen wird es hell. Aus der Backstube kommt der Duft von frischem Brot.", "« Alors N. est une femme », dit Tom. « Un rossignol qui écrit. » Il rit, mais pas longtemps. « Et comment ça se passe avec Lena ? » – « Bien. Elle **n'**est **pas** toujours gentille, mais elle est… intéressante. » Tom sourit. « Intéressante. Tiens, tiens. » Oratio rougit. « **Plus** un mot ! » Tom lève les mains. « Je ne dis **rien**. Je fais seulement du pain. » Dehors, le jour se lève. Du fournil vient l'odeur du pain frais."]
    ], "→ „Ich bin kein Geist. Bitte keine Fragen.“ Aber Oratio hat viele."),    p("Die wichtigste Regel im deutschen Hauptsatz: Das **konjugierte Verb steht an Position 2**. Was auf Position 1 steht, kann wechseln.", "La règle la plus importante de la proposition principale : le **verbe conjugué est en position 2**. Ce qui occupe la position 1 peut varier."),
    tb(["Position 1", "Position 2 (Verb)", "Mittelfeld", "Ende"], [["Ich", "gehe", "heute", "ins Kino."], ["Heute", "gehe", "ich", "ins Kino."], ["Ins Kino", "gehe", "ich", "heute."], ["Morgen", "lerne", "ich", "Deutsch."]]),
    warn("Wenn ein anderes Satzglied (z. B. „heute“) am Satzanfang steht, wird das **Subjekt hinter das Verb** gestellt: „Heute **gehe ich** …“ – **nicht** „Heute ich gehe“ (Inversion – im Deutschen ist sie obligatorisch!).", "Si un autre élément (p. ex. « heute ») ouvre la phrase, le **sujet passe après le verbe** : « Heute **gehe ich** … » – **pas** « Heute ich gehe » (inversion obligatoire en allemand !)."),
    h("Fragen", "Les questions"),
    p("**W-Fragen** beginnen mit einem Fragewort, danach das Verb (Position 2). **Ja/Nein-Fragen** beginnen mit dem Verb (Position 1).", "Les **questions ouvertes** commencent par un mot interrogatif, puis le verbe (position 2). Les **questions fermées** commencent par le verbe (position 1)."),
    tb(["Fragewort", "Bedeutung", "Beispiel"], [["wer", "qui", "Wer ist das?"], ["was", "quoi / que", "Was machst du?"], ["wo", "où (lieu)", "Wo wohnst du?"], ["woher", "d'où", "Woher kommst du?"], ["wohin", "où (direction)", "Wohin gehst du?"], ["wann", "quand", "Wann kommst du?"], ["wie", "comment", "Wie geht's?"], ["warum", "pourquoi", "Warum lernst du Deutsch?"], ["wie viel(e)", "combien", "Wie viele Kinder hast du?"], ["welch-", "quel", "Welches Buch liest du?"]]),
    ex([["Wann kommst du? – Um sechs.", "Quand viens-tu ? – À six heures."], ["Kommst du heute? – Ja, ich komme. / Nein, ich komme nicht.", "Viens-tu aujourd'hui ? – Oui. / Non."], ["Hast du Zeit? – Doch! (nach negativer Frage)", "As-tu du temps ? – Si !"]]),
    tip("Auf eine **negative** Frage („Hast du **kein** Auto?“) antwortet man mit **Doch** (= si), wenn die Antwort positiv ist: „Doch, ich habe eins.“", "À une question **négative** (« Hast du **kein** Auto ? ») on répond **Doch** (= si) pour contredire : « Doch, ich habe eins. »"),
    h("Verneinung: nicht und kein", "La négation : nicht et kein"),
    ul([["**kein** verneint ein **Nomen** mit unbestimmtem Artikel oder ohne Artikel: „Ich habe **kein** Auto. / **keine** Zeit.“", "**kein** nie un **nom** avec article indéfini ou sans article : « Ich habe **kein** Auto. / **keine** Zeit. »"], ["**nicht** verneint alles andere (Verb, Adjektiv, bestimmter Artikel, Possessiv): „Ich komme **nicht**. Das ist **nicht** schön. Ich kenne **nicht** den Mann.“", "**nicht** nie tout le reste (verbe, adjectif, article défini, possessif) : « Ich komme **nicht**. Das ist **nicht** schön. »"]]),
    p("Stellung von **nicht**: Es steht meist **vor** dem Teil, den man verneint; bei Verneinung des ganzen Satzes am **Ende** (vor trennbarem Präfix/Infinitiv/Partizip): „Ich arbeite **nicht**.“ – „Ich kann **nicht** kommen.“ – „Ich gehe heute **nicht** ins Kino.“", "Place de **nicht** : en général **avant** l'élément nié ; pour nier toute la phrase, à la **fin** (avant préfixe séparé/infinitif/participe) : « Ich arbeite **nicht**. » – « Ich kann **nicht** kommen. »"),
    tb(["Tabelle", "maskulin", "feminin", "neutral", "Plural"], [["kein (Nominativ)", "kein Tisch", "keine Lampe", "kein Buch", "keine Bücher"]]),
    h("Sätze verbinden: und, aber, oder, denn", "Relier les phrases : und, aber, oder, denn"),
    p("Diese Konjunktionen stehen auf **Position 0** – danach folgt normale Satzstellung: „Ich lerne Deutsch, **denn** ich **wohne** in Berlin.“", "Ces conjonctions sont en **position 0** – ordre normal ensuite : « Ich lerne Deutsch, **denn** ich **wohne** in Berlin. »"),
    ex([["Ich bin müde, aber ich arbeite weiter.", "Je suis fatigué, mais je continue à travailler."], ["Möchtest du Tee oder Kaffee?", "Veux-tu du thé ou du café ?"], ["Er kommt nicht, denn er ist krank.", "Il ne vient pas, car il est malade."]]),
    h("Alle Satztypen auf einen Blick", "Tous les types de phrases en un coup d'œil"),
    tb(["Satztyp", "Wo steht das Verb?", "Beispiel"], [["Aussagesatz", "Position 2", "Mia **macht** Pfannkuchen."], ["W-Frage", "Position 2 (nach dem Fragewort)", "**Wann gibt** es Frühstück?"], ["Ja/Nein-Frage", "Position 1", "**Hast** du Hunger?"], ["Aufforderung (Imperativ)", "Position 1", "**Komm** bitte!"], ["Satz nach und/aber/oder/denn", "Position 2 (Konjunktion zählt nicht)", "Sie essen, **denn** sie **haben** Hunger."]]),
    D.krass([
      ["Im Deutschen steht das Verb im Hauptsatz **immer an Position 2** – auch wenn der Satz mit „Heute“ beginnt: „Heute **gehe** ich einkaufen.“ Das nennt man Verbzweitstellung.", "En allemand le verbe est **toujours en position 2** dans la principale : « Heute **gehe** ich einkaufen. »"],
      ["Im Nebensatz wandert das Verb ans Ende. Auf das Verb muss man oft lange warten: „…dass er das Buch gestern in der Stadt **gekauft hat**.“", "Dans la subordonnée, le verbe va à la fin. On doit souvent attendre longtemps le verbe."],
      ["Eine Frage ohne Fragewort: Das Verb steht **vorne**. „Kommst du?“ Das ist die ganze Grammatik der Ja/Nein-Frage.", "Une question sans mot interrogatif : le verbe est **en tête**. « Kommst du ? »"]
    ]),
    D.tief(["Vertiefung: Satzbau im Detail", "Approfondissement : la construction de la phrase"], [
      ["Auf Position 1 kann fast alles stehen: Subjekt, Zeit, Ort, Objekt. Das Subjekt rutscht dann **hinter** das Verb: „Morgen **kommt** er.“", "En position 1 presque tout peut apparaître. Le sujet passe alors **après** le verbe."],
      ["Reihenfolge im Mittelfeld: **te-ka-mo-lo** = **te**mporal (wann), **ka**usal (warum), **mo**dal (wie), **lo**kal (wo): „Ich fahre **morgen wegen der Arbeit mit dem Zug nach Berlin**.“", "Ordre : **te-ka-mo-lo** = temps, cause, manière, lieu."],
      ["Mit Modalverb: Das zweite Verb geht ans Satzende: „Ich **will** heute Deutsch **lernen**.“ Das nennt man **Satzklammer**.", "Avec un modal, le second verbe va en fin de phrase : « Ich **will** heute Deutsch **lernen**. » = **Satzklammer** (parenthèse de phrase)."],
      ["**nicht** steht meist vor dem Teil, den man verneint, oder am Ende: „Ich komme **nicht**.“ / „Ich komme **nicht** heute.“ **kein** ersetzt „ein“: „Ich habe **keinen** Hund.“", "**nicht** se place avant la partie niée ou à la fin. **kein** remplace « ein »."]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Oratio besucht Tom um sieben Uhr morgens in der Backstube.", true, "Ja."),
      tf("Frau Schäfer sagt: Im Haus singt die Nachtigall.", true, "Ja: seit dreißig Jahren."),
      tf("N. schreibt: „Ich bin ein Geist.“", false, "Falsch: „Ich bin **kein** Geist.“"),
      tf("Tom backt schon seit sieben Uhr.", false, "Falsch: seit **drei Uhr**.")
    ]),
    xg("Wortstellung: Bau den Satz", "Ordre des mots : construis la phrase", [
      ord(["Heute", "gehe", "ich", "ins", "Kino."], "Heute gehe ich ins Kino."),
      ord(["Ich", "gehe", "heute", "ins", "Kino."], "Ich gehe heute ins Kino."),
      ord(["Wann", "kommst", "du", "nach", "Hause?"], "Wann kommst du nach Hause?"),
      ord(["Hast", "du", "heute", "Zeit?"], "Hast du heute Zeit?"),
      ord(["Ich", "lerne", "Deutsch,", "denn", "ich", "wohne", "in", "Berlin."], "Ich lerne Deutsch, denn ich wohne in Berlin.")
    ]),
    xg("nicht oder kein? (Wähle)", "nicht ou kein ? (choisis)", [
      gc("Ich habe ___ Auto.", "kein", "Nomen mit unbestimmtem Artikel / ohne Artikel → kein."),
      gc("Ich habe ___ Zeit.", "keine", "Zeit ist feminin ohne Artikel → keine."),
      gc("Er arbeitet heute ___.", "nicht", "Verb verneinen → nicht."),
      gc("Das ist ___ mein Buch.", "nicht", "Possessivartikel verneinen → nicht."),
      gc("Wir haben ___ Kinder.", "keine", "Plural → keine.")
    ]),
    xg("Fragewörter: Wähle das richtige", "Mots interrogatifs : choisis le bon", [
      gc("___ wohnst du? – In Wien.", "Wo", "Ort → wo."),
      gc("___ kommst du? – Aus Spanien.", "Woher", "Herkunft → woher."),
      gc("___ ist das? – Das ist mein Bruder.", "Wer", "Person → wer."),
      gc("___ gehst du? – Nach Hause.", "Wohin", "Richtung → wohin."),
      gc("___ lernst du Deutsch? – Weil ich in Berlin arbeite.", "Warum", "Grund → warum.")
    ]),
    xg("Verständnis", "Compréhension", [
      mc(["„Hast du kein Auto?“ – Antwort „Ja, ich habe eins“:", "« Hast du kein Auto ? » – Réponse « J'en ai un » :"], ["Ja!", "Doch!", "Nein!", "Nicht!"], 1, "Auf eine negative Frage widersprichst du mit **doch**."),
      mc(["Wo steht das Verb im Aussagesatz?", "Où est le verbe dans la phrase affirmative ?"], ["Position 1", "Position 2", "am Ende", "Position 3"], 1)
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      ord(["Morgen", "fahre", "ich", "nach", "Berlin."], "Morgen fahre ich nach Berlin."),
      ord(["Ich", "will", "heute", "Deutsch", "lernen."], "Ich will heute Deutsch lernen."),
      ord(["Kommst", "du", "heute", "Abend?"], "Kommst du heute Abend?"),
      mc("Welcher Satz ist richtig?", ["Heute ich gehe einkaufen.", "Heute gehe ich einkaufen.", "Heute einkaufen gehe ich."], 1, "Verb auf Position 2."),
      gn("Ich habe ___ Hund. (Verneinung von „einen“)", "keinen", "kein- ersetzt ein-: keinen Hund (Akkusativ).")
    ])
  ] });

D.add({ id: "a1-akkusativ", lv: "A1", t: ["Der Akkusativ", "L'accusatif"], s: ["Das direkte Objekt: den, einen, keinen – und wichtige Verben.", "Le complément d'objet direct : den, einen, keinen – et les verbes importants."], k: "akkusativ objekt kasus cas accusatif complément direct haben brauchen möchten",
  b: [
    p("**Ziel dieses Kapitels:** Du benutzt den Akkusativ: einen Kaffee, den Kuchen, ihn. Zuerst sitzen Lena und Oratio im Café – und Oratio sagt das Falsche.", "**Objectif de ce chapitre :** tu utilises l'accusatif : einen Kaffee, den Kuchen, ihn. D'abord Lena et Oratio sont assis au café – et Oratio dit ce qu'il ne fallait pas."),
    story("Im Café", [
      ["Das Café am Gärtnerplatz ist warm und voll. Hinter der Theke zischt die Kaffeemaschine. Es ist Dienstag, und Lena wählt den Tisch am Fenster. Sie ist heute besser gelaunt. „Ich habe heute frei“, sagt sie. „Keinen Test, **keine** Vorlesung. Das ist ein seltsames Gefühl.“ Oratio lächelt. „Ich habe **eine** Idee: Wir bestellen **einen** großen Kuchen.“", "Le café de la Gärtnerplatz est chaud et plein de monde. Derrière le comptoir, la machine à café siffle. C'est mardi, et Lena choisit la table près de la fenêtre. Aujourd'hui, elle est de meilleure humeur. « Aujourd'hui, je suis libre », dit-elle. « Pas d'examen, **aucun** cours. C'est une drôle de sensation. » Oratio sourit. « J'ai **une** idée : nous commandons **un** gros gâteau. »"],
      ["Die Kellnerin kommt. „Was **möchten** Sie?“ – „Ich möchte **einen** Kaffee und **einen** Apfelstrudel“, sagt Lena. „Und für ihn **einen** Tee und **ein** Stück Sahnetorte.“ – „Woher weißt du das?“, fragt Oratio. „Du isst **jeden** Tag Sahne“, sagt sie. „Ich sehe **den** Kuchen, ich sehe **dich**, ich weiß es.“ Sie rührt **ihren** Kaffee. Die Torte kommt, und Oratio isst sie mit großer Freude.", "La serveuse arrive. « Qu'est-ce que vous **désirez** ? » – « Je voudrais **un** café et **un** strudel aux pommes », dit Lena. « Et pour lui **un** thé et **une** part de gâteau à la crème. » – « Comment le sais-tu ? », demande Oratio. « Tu manges de la crème **tous les** jours », dit-elle. « Je vois **le** gâteau, je **te** vois, je le sais. » Elle remue **son** café. La part de gâteau arrive, et Oratio la mange avec une grande joie."],
      ["„Du hast Sahne an **der** Nase“, sagt Lena. Sie nimmt **eine** Serviette und wischt sie weg. Ihre Hand bleibt einen Moment zu lange an **seinem** Gesicht. Beide schauen auf **den** Tisch. Oratio sucht **ein** Gesprächsthema und findet **das** falsche: „Ich habe **eine** Nachtigall im Haus. Sie singt nachts und schreibt Zettel.“ Lena lässt **die** Serviette fallen. Sie wird blass. „Ach so?“, fragt sie. „Und … was singt sie?“", "« Tu as de la crème sur **le** nez », dit Lena. Elle prend **une** serviette et l'essuie. Sa main reste un instant trop longtemps sur **son** visage. Tous deux regardent **la** table. Oratio cherche **un** sujet de conversation et trouve **le** mauvais : « J'ai **un** rossignol dans la maison. Il chante la nuit et écrit des papiers. » Lena laisse tomber **la** serviette. Elle devient pâle. « Ah bon ? », demande-t-elle. « Et… qu'est-ce qu'elle chante ? »"],
      ["„Ich weiß es nicht“, sagt Oratio. „Es ist ein altes Lied. Es ist **eine** Frau, glaube ich.“ – „Interessant“, sagt Lena. Sie trinkt **ihren** Kaffee, zu schnell, und verbrennt sich die Zunge. „Vielleicht ist es **eine** alte Frau. Oder **ein** Mann. Oder **ein** Radio.“ Sie lacht, zu laut. Dann sieht sie auf die Uhr und steht auf. „Ich muss gehen. Ich habe **einen** Termin.“ Oratio bleibt am Tisch. Er hat **keine** Idee, was gerade passiert. Aber er hat **ein** Gefühl.", "« Je ne sais pas », dit Oratio. « C'est une vieille chanson. C'est **une** femme, je crois. » – « Intéressant », dit Lena. Elle boit **son** café, trop vite, et se brûle la langue. « Peut-être que c'est **une** vieille femme. Ou **un** homme. Ou **une** radio. » Elle rit, trop fort. Puis elle regarde l'heure et se lève. « Je dois partir. J'ai **un** rendez-vous. » Oratio reste à la table. Il n'a **aucune** idée de ce qui se passe. Mais il a **une** impression."]
    ], "→ Lena wird blass, als Oratio von der Nachtigall erzählt. Ein Zufall?"),    p("Im Deutschen ändert sich der Artikel je nach **Kasus** (Fall). Im Französischen gibt es das nicht. Der **Nominativ** ist das Subjekt („Wer / Was?“), der **Akkusativ** ist das **direkte Objekt** („Wen / Was?“).", "En allemand l'article change selon le **cas**. Le français n'a pas cela. Le **nominatif** est le sujet (« qui / quoi ? »), l'**accusatif** est le **complément d'objet direct** (« qui / quoi ? »)."),
    ex([["**Der** Mann kauft **den** Tisch.", "L'homme achète la table.", "Subjekt = Nominativ · Objekt = Akkusativ"], ["Ich sehe **einen** Hund.", "Je vois un chien."], ["Sie hat **eine** Katze und **kein** Auto.", "Elle a un chat et pas de voiture."]]),
    p("**Nur das Maskulinum ändert sich!** Feminin, Neutrum und Plural bleiben wie im Nominativ.", "**Seul le masculin change !** Féminin, neutre et pluriel restent comme au nominatif."),
    tb(["", "maskulin", "feminin", "neutral", "Plural"], [["Nominativ (bestimmt)", "der Tisch", "die Lampe", "das Buch", "die Bücher"], ["**Akkusativ (bestimmt)**", "{{den}} Tisch", "die Lampe", "das Buch", "die Bücher"], ["Nominativ (unbestimmt)", "ein Tisch", "eine Lampe", "ein Buch", "– Bücher"], ["**Akkusativ (unbestimmt)**", "{{einen}} Tisch", "eine Lampe", "ein Buch", "– Bücher"], ["**Akkusativ (Verneinung)**", "{{keinen}} Tisch", "keine Lampe", "kein Buch", "keine Bücher"]]),
    h("Personalpronomen im Akkusativ", "Pronoms personnels à l'accusatif"),
    tb(["Nominativ", "ich", "du", "er", "sie", "es", "wir", "ihr", "sie / Sie"], [["Akkusativ", "**mich**", "**dich**", "**ihn**", "sie", "es", "**uns**", "**euch**", "sie / Sie"]]),
    ex([["Ich liebe dich. – Ich sehe ihn jeden Tag.", "Je t'aime. – Je le vois tous les jours."], ["Kennst du den Film? – Ja, ich kenne ihn.", "Connais-tu le film ? – Oui, je le connais."], ["Sie ruft uns an.", "Elle nous appelle."]]),
    h("Typische Verben mit Akkusativ", "Verbes typiques avec l'accusatif"),
    voc("Verben mit Akkusativ", [["haben", "avoir", "Ich habe einen Bruder."], ["brauchen", "avoir besoin de", "Ich brauche einen Stift."], ["kaufen", "acheter", "Wir kaufen das Brot."], ["essen / trinken", "manger / boire"], ["sehen / hören", "voir / entendre"], ["kennen", "connaître", "Ich kenne den Mann."], ["suchen / finden", "chercher / trouver"], ["möchten / wollen", "vouloir"], ["lieben / mögen", "aimer"], ["lesen / schreiben", "lire / écrire"], ["nehmen", "prendre"], ["bestellen", "commander"]]),
    p("**Wichtig:** Nach **sein** und **werden** steht der **Nominativ**: „Das **ist der** Tisch.“ – nicht „Das ist den Tisch.“", "**Important :** après **sein** et **werden** on met le **nominatif** : « Das **ist der** Tisch. » – pas « Das ist den Tisch. »"),
    h("Im Restaurant: möchten", "Au restaurant : möchten"),
    tb(["", "möchten"], [["ich", "möchte"], ["du", "möchtest"], ["er/sie/es", "möchte"], ["wir", "möchten"], ["ihr", "möchtet"], ["sie/Sie", "möchten"]]),
    dlg("Dialog im Café", [["Kellner", "Guten Tag! Was möchten Sie trinken?", "Bonjour ! Que désirez-vous boire ?"], ["Gast", "Ich möchte einen Kaffee und ein Wasser, bitte.", "Je voudrais un café et une eau, s'il vous plaît."], ["Kellner", "Möchten Sie auch ein Stück Kuchen?", "Voulez-vous aussi une part de gâteau ?"], ["Gast", "Ja, den Apfelkuchen. Und die Rechnung, bitte.", "Oui, la tarte aux pommes. Et l'addition, s'il vous plaît."]]),
    h("So erkennst du das Objekt", "Comment reconnaître l'objet"),
    p("Stelle dem Satz die Frage **„Wen oder was?“** – die Antwort ist das **Akkusativobjekt**. Beispiel: „Tom kauft **den Kuchen**.“ → **Wen oder was** kauft Tom? **Den Kuchen.** Maskulin → **den**.", "Pose à la phrase la question **« Wen oder was ? »** – la réponse est le **complément à l'accusatif**. Exemple : « Tom kauft **den Kuchen**. » → **Qui ou quoi** Tom achète-t-il ? **Den Kuchen.** Masculin → **den**."),
    tip("**Merksatz:** „Ich habe **einen** Hund (m.), **eine** Katze (f.), **ein** Pferd (n.).“ – nur beim Hund (maskulin) kommt **-en** dazu.", "**Pour retenir :** « Ich habe **einen** Hund (m.), **eine** Katze (f.), **ein** Pferd (n.). » – seulement pour le chien (masculin) on ajoute **-en**."),
    D.krass([
      ["Im Deutschen ändert sich **nur der Maskulin**: der → **den**, ein → **einen**. Die Frau, das Kind, die Kinder bleiben gleich. Ein einziger Buchstabe erledigt die Arbeit: **-n**.", "En allemand seul le **masculin** change : der → **den**, ein → **einen**. Une seule lettre suffit : **-n**."],
      ["„Der Mann beißt den Hund“ und „Den Hund beißt der Mann“ bedeuten dasselbe! Weil man am Artikel erkennt, **wer** beißt. Deshalb darf die Wortstellung so frei sein.", "« Der Mann beißt den Hund » et « Den Hund beißt der Mann » veulent dire la même chose ! L'article indique **qui** mord."],
      ["Das Fragewort für den Akkusativ: **wen** (Personen) und **was** (Dinge). „Wen siehst du?“ – „Ich sehe den Mann.“", "Question à l'accusatif : **wen** (personnes), **was** (choses)."]
    ]),
    D.tief(["Vertiefung: Wann kommt der Akkusativ?", "Approfondissement : quand utilise-t-on l'accusatif ?"], [
      ["Nach den meisten Verben: haben, sehen, kaufen, brauchen, suchen, essen, trinken, lieben, kennen … Das **direkte Objekt** steht im Akkusativ.", "Après la plupart des verbes : **l'objet direct** est à l'accusatif."],
      ["Nach Präpositionen **durch, für, gegen, ohne, um**: „Das Geschenk ist **für** den Lehrer.“ Merke: **dfgou** (**d**urch, **f**ür, **g**egen, **o**hne, **u**m).", "Après les prépositions **durch, für, gegen, ohne, um**."],
      ["**sein, werden, bleiben** haben **keinen** Akkusativ, sondern einen zweiten Nominativ: „Das ist **der** Mann.“ – nicht „den Mann“.", "**sein, werden, bleiben** n'ont **pas** d'accusatif, mais un second nominatif."],
      ["Zeitangaben stehen oft im Akkusativ: „Ich bleibe **einen Tag**.“ „**Jeden Morgen** trinke ich Kaffee.“", "Les expressions de temps sont souvent à l'accusatif : « Ich bleibe **einen Tag**. »"]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Das Café liegt am Gärtnerplatz.", true, "Ja."),
      tf("Oratio isst Sahnetorte.", true, "Ja."),
      tf("Lena wischt die Sahne von seiner Nase.", true, "Ja."),
      tf("Lena bleibt ganz ruhig, als er von der Nachtigall erzählt.", false, "Falsch: Sie wird **blass**.")
    ]),
    xg("Welcher Artikel? (Wähle)", "Quel article ? (choisis)", [
      gc("Ich kaufe ___ Tisch.", "den", "Tisch ist maskulin → Akkusativ: den."),
      gc("Wir sehen ___ Lampe.", "die", "Lampe ist feminin → die (keine Änderung)."),
      gc("Er hat ___ Hund.", "einen", "Hund ist maskulin → einen."),
      gc("Sie liest ___ Buch.", "das", "Buch ist neutral → das (keine Änderung)."),
      gc("Ich habe ___ Bruder.", "keinen", "Bruder ist maskulin → keinen.")
    ]),
    xg("Pronomen im Akkusativ", "Pronoms à l'accusatif", [
      mc(["Kennst du den Film? – Ja, ich kenne ___.", "Connais-tu le film ? – Oui, je ___ connais."], ["er", "ihn", "ihm", "sein"], 1, "Film ist maskulin → **ihn** (Akkusativ von er)."),
      mc(["Ich liebe ___ . (du)", "Je ___ aime. (du)"], ["dir", "du", "dich", "dein"], 2, "du → **dich**."),
      mc(["Sie ruft ___ an. (wir)", "Elle ___ appelle. (wir)"], ["wir", "uns", "unser", "euch"], 1, "wir → **uns**."),
      mc(["Was ist richtig?", "Qu'est-ce qui est correct ?"], ["Das ist den Tisch.", "Das ist der Tisch.", "Das ist einen Tisch.", "Das sind den Tisch."], 1, "Nach **sein** steht der **Nominativ**: Das ist der Tisch.")
    ]),
    xg("Schreib selbst den Artikel", "Écris toi-même l'article", [
      gn("Ich brauche ___ Stift. (m., unbestimmt)", "einen", "Stift ist maskulin → einen."),
      gn("Sie kauft ___ Brot. (n., bestimmt)", "das", "Brot ist neutral → das."),
      gn("Wir nehmen ___ Bus. (m., bestimmt)", "den", "Bus ist maskulin → den.")
    ]),
    xg("Ordne zu: Nominativ → Akkusativ", "Associe : nominatif → accusatif", [
      mat([["der Tisch", "den Tisch"], ["ein Hund", "einen Hund"], ["kein Mann", "keinen Mann"], ["er", "ihn"], ["ich", "mich"]])
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gn("Ich kaufe ___ Tisch. (unbestimmter Artikel, maskulin, Akkusativ)", "einen", "Akkusativ maskulin: einen."),
      gn("Siehst du ___ Mann dort? (der → ?)", "den", "der → den."),
      mc("Welcher Satz ist richtig?", ["Das ist den Mann.", "Das ist der Mann.", "Das ist einen Mann."], 1, "Nach sein: Nominativ."),
      mc("Das Geschenk ist für ___ Lehrer.", ["der", "den", "dem"], 1, "für + Akkusativ."),
      gn("Ohne ___ Schlüssel kann ich nicht rein. (der Schlüssel)", "den", "ohne + Akkusativ: den Schlüssel.")
    ])
  ] });

})();
