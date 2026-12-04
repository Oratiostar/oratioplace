// Deutschkurs A1 – Teil 1 (Lektionen 1–7)
(function(){
var D = DE, p = D.p, h = D.h, tip = D.tip, warn = D.warn, ul = D.ul, tb = D.tb, ex = D.ex, voc = D.voc, dlg = D.dlg, mc = D.mc, gap = D.gap, ord = D.ord, mat = D.mat, xg = D.xg, story = D.story, gl = D.gl, tf = D.tf, gc = D.gc, gn = D.gn;

D.add({ id: "a1-aussprache", lv: "A1", t: ["Alphabet und Aussprache", "Alphabet et prononciation"], s: ["Buchstaben, Umlaute, ch, sch, sp/st, ei/ie – so klingt Deutsch.", "Lettres, trémas, ch, sch, sp/st, ei/ie – les sons de l'allemand."], k: "buchstabe alphabet umlaut ß ch sch aussprache lautschrift lettre prononciation son",
  b: [
    story("Die Namensschilder", [
      ["Es regnet in München. **Oratio** steht mit einem großen Koffer vor einem alten Haus in Haidhausen. Nummer sieben. Es ist Abend, und er kennt niemanden. Er hat nur eine Adresse, einen Schlüssel für die Wohnung und ein bisschen Angst. Von der Straße hört er die Tram und von weitem die Glocken der Kirche.", "Il pleut à Munich. **Oratio** se tient avec une grande valise devant une vieille maison à Haidhausen. Numéro sept. C'est le soir, et il ne connaît personne. Il n'a qu'une adresse, une clé pour l'appartement et un peu peur. De la rue, il entend le tram, et au loin les cloches de l'église."],
      ["An der Tür hängen Namen: **Schäfer**, **Müller**, **Böhm**, **Zürn**, **Weiß**. Oratio liest sie leise. „**Sch** wie in *Schule*“, denkt er. „**Ü** mit runden Lippen, **ß** wie ein scharfes S.“ Hinter ihm sagt eine tiefe Stimme: „**Guten Abend!** Sie sind der neue Mieter, oder?“", "Sur la porte, il y a des noms : **Schäfer**, **Müller**, **Böhm**, **Zürn**, **Weiß**. Oratio les lit à voix basse. « **Sch** comme dans *Schule* », pense-t-il. « **Ü** avec les lèvres rondes, **ß** comme un S aigu. » Derrière lui, une voix grave dit : « **Guten Abend !** Vous êtes le nouveau locataire, n'est-ce pas ? »"],
      ["Ein alter Mann mit einem Stock steht im Licht. „Ich heiße **Berger**. Mit **B**, nicht mit **P**!“ Er lacht. „Die Deutschen sagen **ich** und **ach** – und niemand weiß, wo der Unterschied ist.“ Oratio übt: „Ich, ach, ich, ach …“ Berger nickt. Dann gibt er ihm einen kleinen Schlüssel. „Nur für den Keller“, sagt er leise. „Und bitte: Sagen Sie niemandem davon.“", "Un vieil homme avec une canne se tient dans la lumière. « Je m'appelle **Berger**. Avec un **B**, pas avec un **P** ! » Il rit. « Les Allemands disent **ich** et **ach** – et personne ne sait où est la différence. » Oratio s'entraîne : « Ich, ach, ich, ach… » Berger hoche la tête. Puis il lui donne une petite clé. « Seulement pour la cave », dit-il tout bas. « Et s'il vous plaît : n'en parlez à personne. »"],
      ["In der Wohnung ist es still. Oratio sitzt auf dem Bett und hält den kleinen Schlüssel. Er ist kalt und schwer. Am Schlüssel hängt ein Anhänger mit einem Wort: „**Nachtigall**“. „Was ist das?“, denkt er. „Ein Vogel? Ein Name?“", "Dans l'appartement, tout est silencieux. Oratio est assis sur le lit et tient la petite clé. Elle est froide et lourde. À la clé pend une étiquette avec un mot : « **Nachtigall** ». « Qu'est-ce que c'est ? », pense-t-il. « Un oiseau ? Un nom ? »"],
      ["Da sieht er etwas im Fenster gegenüber. Ganz oben, im Dachgeschoss, brennt Licht. Eine Frau steht am Fenster. Sie schaut zu ihm herüber. Er winkt nicht. Sie auch nicht. Dann geht das Licht aus. Am nächsten Morgen sagt Berger: „Dort oben wohnt niemand. Seit Jahren nicht.“", "Alors il voit quelque chose à la fenêtre d'en face. Tout en haut, sous les toits, une lumière est allumée. Une femme se tient à la fenêtre. Elle le regarde. Il ne fait pas de signe. Elle non plus. Puis la lumière s'éteint. Le lendemain matin, Berger dit : « Là-haut, personne n'habite. Depuis des années. »"]
    ], "→ Was ist die „Nachtigall“? Und wer stand im leeren Dachfenster?"),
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
      tf("Herr Berger gibt Oratio einen Schlüssel.", true, "Ja: für den Keller."),
      tf("Das „ü“ spricht man mit runden Lippen.", true, "Ja – wie in „Müller“.")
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
      ["Am Morgen ist der Regen weg. Oratio fährt mit der S-Bahn zum Marienplatz. Die Sprachschule liegt gleich neben dem Rathaus. Über dem Platz schlägt die Uhr, und die kleinen Figuren tanzen im Glockenspiel. Touristen machen Fotos. Oratio steht still und lächelt zum ersten Mal in München.", "Au matin, la pluie a disparu. Oratio prend le S-Bahn jusqu'à la Marienplatz. L'école de langues se trouve juste à côté de l'hôtel de ville. Au-dessus de la place, l'horloge sonne, et les petites figures dansent dans le carillon. Des touristes prennent des photos. Oratio reste immobile et sourit pour la première fois à Munich."],
      ["Im Kurs sitzen zwölf Leute. Die Lehrerin heißt **Frau Kranz**. Sie fragt: „**Wie heißen Sie? Woher kommen Sie? Was sind Sie von Beruf?**“ Oratio ist nervös. Dann steht er auf: „**Ich heiße Oratio.** Ich komme von weit weg. Ich bin **Techniker**. Ich möchte **Elektroniker** werden. Ich spreche **Französisch**.“ Frau Kranz lächelt: „Sehr gut!“", "Dans le cours, il y a douze personnes. La professeure s'appelle **Mme Kranz**. Elle demande : « **Comment vous appelez-vous ? D'où venez-vous ? Quelle est votre profession ?** » Oratio est nerveux. Puis il se lève : « **Je m'appelle Oratio.** Je viens de loin. Je suis **technicien**. Je veux devenir **électronicien**. Je parle **français**. » Mme Kranz sourit : « Très bien ! »"],
      ["„Jeder bekommt eine Tandem-Partnerin“, sagt Frau Kranz. „Sie hilft Ihnen beim Deutsch, und Sie helfen ihr beim Französisch.“ Die Tür geht auf. Eine junge Frau kommt herein, die Haare nass vom Regen. „Entschuldigung, ich bin zu spät.“ – „Das ist **Lena**“, sagt Frau Kranz. „Ihre Partnerin.“", "« Chacun reçoit une partenaire de tandem », dit Mme Kranz. « Elle vous aide en allemand, et vous l'aidez en français. » La porte s'ouvre. Une jeune femme entre, les cheveux mouillés par la pluie. « Excusez-moi, je suis en retard. » – « Voici **Lena** », dit Mme Kranz. « Votre partenaire. »"],
      ["Lena gibt ihm die Hand. „**Hallo, ich bin Lena.** Und du?“ – „Ich bin **Oratio**. **Freut mich!**“ – „Mich auch.“ Sie lächelt, aber nur mit dem Mund. Ihre Augen schauen auf den Anhänger, der aus seiner Jackentasche hängt: „Nachtigall“. Nur eine Sekunde.", "Lena lui serre la main. « **Salut, je suis Lena.** Et toi ? » – « Je suis **Oratio**. **Enchanté !** » – « Moi aussi. » Elle sourit, mais seulement de la bouche. Ses yeux regardent l'étiquette qui dépasse de la poche de sa veste : « Nachtigall ». Une seconde seulement."],
      ["Dann sieht sie wieder in sein Gesicht. „Wollen wir nach dem Kurs einen Kaffee trinken?“, fragt sie. Oratio nickt. Er schiebt den Anhänger tief in die Tasche. Er weiß nicht, warum. Aber er tut es.", "Puis elle le regarde de nouveau dans les yeux. « On boit un café après le cours ? », demande-t-elle. Oratio acquiesce. Il enfonce l'étiquette au fond de sa poche. Il ne sait pas pourquoi. Mais il le fait."]
    ], "→ Warum hat Lena auf den Anhänger geschaut? Sie sagt nichts. Und Oratio auch nicht."),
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
      tf("Oratio ist schon Elektroniker.", false, "Falsch: Er **möchte** Elektroniker werden; er ist Techniker."),
      tf("Die Lehrerin heißt Frau Kranz.", true, "Ja."),
      tf("Die Sprachschule liegt am Marienplatz.", true, "Ja: neben dem Rathaus."),
      tf("Lena schaut auf den Anhänger in Oratios Tasche.", true, "Ja: nur eine Sekunde.")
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
      ["Samstagmorgen, kurz vor **halb acht**. Auf dem Viktualienmarkt riecht es nach frischem Brot, Käse und Blumen. Die Händler rufen: „**Zwei** Euro das Kilo! Heute nur **zwei** Euro!“ Lena wartet schon am Maibaum. „Du bist **pünktlich**“, sagt sie. „Das ist gut. Die Münchner lieben Pünktlichkeit.“", "Samedi matin, peu avant **sept heures et demie**. Sur le Viktualienmarkt, ça sent le pain frais, le fromage et les fleurs. Les marchands crient : « **Deux** euros le kilo ! Aujourd'hui seulement **deux** euros ! » Lena attend déjà près du mât. « Tu es **à l'heure** », dit-elle. « C'est bien. Les Munichois adorent la ponctualité. »"],
      ["Sie üben Zahlen. „Wie viel kostet das?“, fragt Oratio. Der Händler antwortet: „**Drei fünfzig.**“ – „**Drei** Euro **fünfzig**“, wiederholt Oratio. „Und das?“ – „**Zwölf** Euro.“ Lena lacht. „Du musst nicht jede Zahl so ernst sagen. Das ist ein Markt, kein Examen.“", "Ils s'entraînent avec les nombres. « Combien ça coûte ? », demande Oratio. Le marchand répond : « **Trois cinquante.** » – « **Trois** euros **cinquante** », répète Oratio. « Et ça ? » – « **Douze** euros. » Lena rit. « Tu n'as pas besoin de dire chaque nombre si sérieusement. C'est un marché, pas un examen. »"],
      ["Lena kauft **drei** Äpfel, **vier** Brötchen und **ein** Stück Käse. „Für Herrn Berger“, sagt sie. Oratio bleibt stehen. „Woher kennst du Herrn Berger? Ich habe seinen Namen nicht gesagt.“ Lena zählt das Geld. **Eins, zwei, drei.** „Hier kennt jeder Herrn Berger“, sagt sie ruhig. „Er wohnt seit **vierzig** Jahren in dem Haus.“", "Lena achète **trois** pommes, **quatre** petits pains et **un** morceau de fromage. « Pour M. Berger », dit-elle. Oratio s'arrête. « Comment connais-tu M. Berger ? Je n'ai pas dit son nom. » Lena compte l'argent. **Un, deux, trois.** « Ici, tout le monde connaît M. Berger », dit-elle calmement. « Il habite dans cette maison depuis **quarante** ans. »"],
      ["Es klingt logisch. Oratio nickt. Dann schaut Lena auf die Uhr. „Schon **zehn Uhr fünfzehn**! Ich muss gehen.“ – „Jetzt schon? Wir haben **zwei** Stunden geplant.“ – „Der Plan hat sich geändert.“ Sie geht schnell zwischen den Ständen weg. Sie telefoniert, noch bevor sie die Straße erreicht.", "Ça semble logique. Oratio acquiesce. Puis Lena regarde l'heure. « Déjà **dix heures quinze** ! Je dois partir. » – « Déjà ? Nous avions prévu **deux** heures. » – « Le plan a changé. » Elle s'éloigne vite entre les étals. Elle téléphone avant même d'atteindre la rue."],
      ["Oratio bleibt allein zwischen Äpfeln und Blumen. Er lächelt noch ein bisschen, weil sie vorhin gelacht hat. Aber im Kopf zählt er auch: Zuerst der Schlüssel. Dann Herr Berger. Und jetzt dieses Telefon. **Eins, zwei, drei.** Drei Dinge, die nicht zusammenpassen.", "Oratio reste seul entre les pommes et les fleurs. Il sourit encore un peu, parce qu'elle a ri tout à l'heure. Mais dans sa tête, il compte aussi : d'abord la clé. Puis M. Berger. Et maintenant ce téléphone. **Un, deux, trois.** Trois choses qui ne vont pas ensemble."]
    ], "→ Lena telefoniert heimlich. Mit wem? Und woher kennt sie Herrn Berger?"),    h("Die Zahlen 0–20", "Les nombres de 0 à 20"),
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
      tf("Oratio kauft Äpfel für Herrn Berger.", false, "Falsch: **Lena** kauft sie für Herrn Berger."),
      tf("Lena kennt Herrn Berger, obwohl Oratio seinen Namen nicht gesagt hat.", true, "Ja."),
      tf("Lena bleibt zwei Stunden auf dem Markt.", false, "Falsch: Sie geht schon um **zehn Uhr fünfzehn**.")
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
      ["Am Sonntag zieht Oratio in seine richtige Wohnung im ersten Stock. **Der** Tisch, **die** Lampe, **das** Bett: Alles ist schon da. Nur **die** Kartons sind neu. Es sind nur zehn, aber sie sind schwer. **Die** Treppe ist lang, und **der** Koffer ist noch länger.", "Le dimanche, Oratio emménage dans son vrai appartement au premier étage. **La** table, **la** lampe, **le** lit : tout est déjà là. Seuls **les** cartons sont nouveaux. Ils ne sont que dix, mais ils sont lourds. **L'**escalier est long, et **la** valise est encore plus longue."],
      ["Tom steht in der Tür, mit einer Tüte voller **Brezen**. Er ist Bäcker, und seine Haare sind weiß vom Mehl. „Gute Nachbarn bringen immer etwas mit“, sagt er und grinst. „**Der** Kaffee kommt von mir, **die** Brezen auch. **Das** Mehl ist ein Geschenk – es ist überall.“ Oratio lacht zum ersten Mal seit drei Tagen.", "Tom se tient à la porte avec un sac plein de **bretzels**. Il est boulanger, et ses cheveux sont blancs de farine. « Les bons voisins apportent toujours quelque chose », dit-il en souriant. « **Le** café vient de moi, **les** bretzels aussi. **La** farine est un cadeau – elle est partout. » Oratio rit pour la première fois depuis trois jours."],
      ["Lena kommt auch, mit zwei Taschen. Ohne Wort nimmt sie **einen** Karton und trägt ihn die Treppe hinauf. Dann sieht sie **das** Fenster und bleibt stehen. Von hier sieht man **das** Haus gegenüber, ganz oben **das** Dachfenster. „Schöne Aussicht“, sagt sie leise. Ihre Stimme klingt komisch. Oratio fragt nicht.", "Lena vient aussi, avec deux sacs. Sans un mot, elle prend **un** carton et le monte par l'escalier. Puis elle voit **la** fenêtre et s'arrête. D'ici, on voit **la** maison d'en face, tout en haut **la** lucarne. « Belle vue », dit-elle doucement. Sa voix sonne bizarrement. Oratio ne pose pas de question."],
      ["Im Treppenhaus knackt eine Stufe. Berger steht dort und schaut durch die offene Tür. Seine Hand zittert auf **dem** Stock. Er sieht **den** Schlüssel mit dem Anhänger auf **dem** Tisch. Dann sieht er Lena. Nur einen Moment. Er dreht sich um und geht, ohne ein Wort. Tom flüstert: „So habe ich ihn noch nie gesehen.“", "Dans la cage d'escalier, une marche craque. Berger se tient là et regarde par la porte ouverte. Sa main tremble sur sa canne. Il voit **la** clé avec l'étiquette sur **la** table. Puis il voit Lena. Un moment seulement. Il se retourne et s'en va, sans un mot. Tom murmure : « Je ne l'ai jamais vu comme ça. »"]
    ], "→ Warum geht Berger so schnell weg, als er Lena sieht?"),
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
      tf("Lena trägt einen Karton die Treppe hinauf.", true, "Ja."),
      tf("Berger bleibt lange in der Wohnung.", false, "Falsch: Er geht ohne ein Wort **weg**.")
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
      ["Die Tage in München werden zur Routine, und Oratio mag das. **Er steht** um sechs Uhr **auf**, **trinkt** Kaffee und **fährt** mit der U-Bahn zur Arbeit. Er **macht** ein Praktikum bei einer Firma für Elektrotechnik. Er **repariert** Schaltschränke und **lernt** jeden Tag neue Wörter. Abends **kocht** er Reis mit Gemüse.", "Les jours à Munich deviennent une routine, et Oratio aime ça. **Il se lève** à six heures, **boit** du café et **prend** le métro pour aller au travail. Il **fait** un stage dans une entreprise d'électrotechnique. Il **répare** des armoires électriques et **apprend** chaque jour de nouveaux mots. Le soir, il **cuisine** du riz aux légumes."],
      ["Aber in dieser Woche ist nichts mehr normal. **Lena schreibt** jeden Tag eine Nachricht: „**Hast** du Zeit?“ – „**Kommst** du zum Spazieren?“ Oratio **antwortet** immer: „Ja.“ Er **wartet** auf ihre Nachrichten. Er **sieht** auf sein Handy, wenn er nicht arbeitet. Er **lächelt**, und dann **schämt** er sich ein bisschen dafür.", "Mais cette semaine, plus rien n'est normal. **Lena écrit** un message chaque jour : « **As**-tu le temps ? » – « **Viens**-tu te promener ? » Oratio **répond** toujours : « Oui. » Il **attend** ses messages. Il **regarde** son téléphone quand il ne travaille pas. Il **sourit**, et puis il en a un peu honte."],
      ["Mittwochnacht **liegt** er wach. Es ist kurz nach elf. Da **hört** er etwas von unten, aus dem Keller. Eine Stimme. Eine Frau **singt**, ganz leise, ein altes Lied. Es **klingt** wie aus einem anderen Jahrhundert. Dann **ist** es still. Oratio **setzt** sich auf. Das ist kein Radio. Das ist kein Fernseher. Das **kommt** aus der Wand.", "Le mercredi soir, il **reste** éveillé. Il est un peu plus de onze heures. Alors il **entend** quelque chose d'en bas, de la cave. Une voix. Une femme **chante**, tout doucement, une vieille chanson. Ça **sonne** comme venu d'un autre siècle. Puis tout **est** silencieux. Oratio **se redresse**. Ce n'est pas une radio. Ce n'est pas un téléviseur. Ça **vient** du mur."],
      ["Er **nimmt** den kleinen Schlüssel und **geht** leise nach unten. Die Kellertür **ist** kalt. Er **dreht** den Schlüssel, und die Tür **öffnet** sich ohne Geräusch – als hat sie jemand heute geölt. Im Keller **riecht** es nach Staub und altem Holz. Ganz hinten **steht** ein hohes Regal. Und hinter dem Regal: eine kleine, alte Tür. Sie **hat** kein Schloss. Nur ein kleines Loch.", "Il **prend** la petite clé et **descend** doucement. La porte de la cave **est** froide. Il **tourne** la clé, et la porte **s'ouvre** sans bruit – comme si quelqu'un l'avait huilée aujourd'hui. Dans la cave, ça **sent** la poussière et le vieux bois. Tout au fond **se dresse** une haute étagère. Et derrière l'étagère : une petite porte ancienne. Elle **n'a** pas de serrure. Seulement un petit trou."],
      ["Oratio **legt** das Ohr an die Tür. Stille. Dann: Schritte. Sie **gehen** weg, leise und schnell, die Treppe hinauf. Oratio **bleibt** allein im Dunkeln. Er hält den Schlüssel in der Hand. Er passt nicht in das kleine Loch. Aber er **hat** ein Gefühl: Jemand weiß, dass er hier ist.", "Oratio **pose** l'oreille contre la porte. Silence. Puis : des pas. Ils **s'éloignent**, légers et rapides, dans l'escalier. Oratio **reste** seul dans le noir. Il tient la clé dans la main. Elle ne va pas dans le petit trou. Mais il **a** une impression : quelqu'un sait qu'il est ici."]
    ], "→ Wer singt nachts in der Wand? Und wer läuft die Treppe hinauf?"),    p("Das Präsens benutzt man für Gegenwart, Gewohnheiten und oft auch für die **Zukunft** („Morgen fahre ich nach Paris“). Es gibt **keine** Verlaufsform: „Ich lerne“ heißt „j'apprends“ **und** „je suis en train d'apprendre“.", "Le présent s'emploie pour le présent, les habitudes et souvent pour le **futur** (« Morgen fahre ich nach Paris »). Il n'y a **pas** de forme progressive : « Ich lerne » = « j'apprends » **et** « je suis en train d'apprendre »."),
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
      tf("Oratio arbeitet in einer Firma für Elektrotechnik.", true, "Ja: Er macht ein Praktikum."),
      tf("Er fährt mit dem Auto zur Arbeit.", false, "Falsch: mit der **U-Bahn**."),
      tf("Nachts hört er im Keller eine Frau singen.", true, "Ja: ein altes Lied."),
      tf("Die kleine Tür im Keller hat ein Schloss.", false, "Falsch: nur ein kleines **Loch**.")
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
      ["Um sieben Uhr morgens klingelt Oratio bei Tom. Er hat nicht geschlafen. Unter seinen Augen sind dunkle Ringe. Tom öffnet die Tür, noch im Schlafanzug. „**Was** ist los?“, fragt er. „Du siehst aus, als hättest du einen Geist gesehen.“ – „**Kann** ich reinkommen?“ – „**Natürlich!**“", "À sept heures du matin, Oratio sonne chez Tom. Il n'a pas dormi. Sous ses yeux, il y a des cernes. Tom ouvre la porte, encore en pyjama. « **Qu'est-ce qui se passe ?** », demande-t-il. « On dirait que tu as vu un fantôme. » – « **Je peux** entrer ? » – « **Bien sûr !** »"],
      ["In der Küche riecht es nach Hefe und Kaffee. Oratio erzählt: die Stimme, die kleine Tür, die Schritte. Tom hört zu. „**Wer** singt nachts? **Warum** singt sie? **Wo** genau ist die Tür?“ Oratio antwortet auf alle Fragen. Dann fragt er selbst: „**Hat** Herr Berger **keine** Familie?“ – „Doch“, sagt Tom. „Er hatte eine Frau. Lisa.“", "Dans la cuisine, ça sent la levure et le café. Oratio raconte : la voix, la petite porte, les pas. Tom écoute. « **Qui** chante la nuit ? **Pourquoi** chante-t-elle ? **Où** est exactement la porte ? » Oratio répond à toutes les questions. Puis il demande lui-même : « M. Berger **n'a-t-il pas** de famille ? » – « Si », dit Tom. « Il avait une femme. Lisa. »"],
      ["„Lisa war Sängerin“, sagt Tom. „Berühmt in Schwabing. Sie hat im Café „Nachtigall“ gesungen, jeden Abend. Die Leute sind aus ganz München gekommen. Dann ist sie gestorben, und Berger hat das Café zugemacht. Er hat **nicht** mehr gesprochen. **Kein** Interview, **kein** Foto, **kein** Wort. Seit dreißig Jahren **nicht**.“ Er schenkt Kaffee ein. „Und? Wie läuft es mit Lena?“", "« Lisa était chanteuse », dit Tom. « Célèbre à Schwabing. Elle chantait au café « Nachtigall », tous les soirs. Les gens venaient de tout Munich. Puis elle est morte, et Berger a fermé le café. Il n'a plus **parlé**. **Pas** d'interview, **pas** de photo, **pas** un mot. Depuis trente ans. » Il verse du café. « Et alors ? Comment ça se passe avec Lena ? »"],
      ["Oratio denkt nach. „Sie ist nett. Lustig. Aber …“ – „**Aber?**“ – „Ich weiß **nicht** einmal ihren Nachnamen.“ Tom lacht laut. „Du kennst sie seit einer Woche und weißt **nicht**, wie sie heißt? Das ist ja ein Anfang!“ Aber sein Lachen hört plötzlich auf. „Moment. Ich habe gestern Frau Kranz getroffen, die Lehrerin von deiner Schule. Sie hat gesagt: **Es gibt keine Tandem-Partnerin Lena.** Nicht in diesem Kurs. Nicht in dieser Schule.“", "Oratio réfléchit. « Elle est gentille. Drôle. Mais… » – « **Mais ?** » – « Je ne connais **même pas** son nom de famille. » Tom éclate de rire. « Tu la connais depuis une semaine et tu ne sais **pas** comment elle s'appelle ? C'est un début ! » Mais son rire s'arrête soudain. « Attends. J'ai croisé hier Mme Kranz, la professeure de ton école. Elle a dit : **il n'y a pas de partenaire de tandem Lena.** Pas dans ce cours. Pas dans cette école. »"],
      ["Oratio schaut ihn an. Die Küche ist plötzlich sehr still. Nur die Kaffeemaschine macht ein kleines Geräusch. „Wer ist sie dann?“, fragt er. Tom zuckt mit den Schultern. „Ich weiß es **nicht**. Aber ich passe auf dich auf, Oratio. In München sind die meisten Leute nett. **Nicht** alle.“", "Oratio le regarde. La cuisine devient soudain très silencieuse. Seule la machine à café fait un petit bruit. « Qui est-elle alors ? », demande-t-il. Tom hausse les épaules. « Je **ne** sais **pas**. Mais je veille sur toi, Oratio. À Munich, la plupart des gens sont gentils. **Pas** tous. »"]
    ], "→ Es gibt keine Tandem-Partnerin Lena? Wer ist sie dann – und was will sie?"),    p("Die wichtigste Regel im deutschen Hauptsatz: Das **konjugierte Verb steht an Position 2**. Was auf Position 1 steht, kann wechseln.", "La règle la plus importante de la proposition principale : le **verbe conjugué est en position 2**. Ce qui occupe la position 1 peut varier."),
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
      tf("Tom öffnet die Tür im Schlafanzug.", true, "Ja."),
      tf("Berger hatte eine Frau, die Lisa hieß.", true, "Ja: Sie war Sängerin."),
      tf("Lisa hat im Café „Nachtigall“ in Schwabing gesungen.", true, "Ja."),
      tf("Frau Kranz sagt: Lena ist Oratios Tandem-Partnerin.", false, "Falsch: Es gibt **keine** Tandem-Partnerin Lena.")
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
    p("**Ziel dieses Kapitels:** Du benutzt den Akkusativ: einen Kaffee, den Kuchen, ihn. Zuerst sitzen Lena und Oratio im Café – und werden beobachtet.", "**Objectif de ce chapitre :** tu utilises l'accusatif : einen Kaffee, den Kuchen, ihn. D'abord Lena et Oratio sont assis au café – et sont observés."),
    story("Im Café", [
      ["Das Café am Gärtnerplatz ist warm und voll. Hinter der Theke zischt die Kaffeemaschine. Lena wählt den Tisch am Fenster. „Hier sehen wir **jeden**, der hereinkommt“, sagt sie halb im Scherz. Oratio lächelt, aber er schaut auch zur Tür. Er will fragen. Er weiß nur nicht, wie.", "Le café de la Gärtnerplatz est chaud et plein de monde. Derrière le comptoir, la machine à café siffle. Lena choisit la table près de la fenêtre. « Ici, on voit **tout le monde** qui entre », dit-elle mi-figue mi-raisin. Oratio sourit, mais il regarde aussi la porte. Il veut poser la question. Il ne sait seulement pas comment."],
      ["Die Kellnerin kommt. „Was **möchten** Sie?“ – „Ich möchte **einen** Kaffee und **einen** Apfelstrudel“, sagt Lena. „Und für ihn **einen** Tee, **einen** starken.“ – „Woher weißt du das?“, fragt Oratio. „Ich sehe dich nun seit einer Woche. Du trinkst **keinen** Kaffee, wenn du Angst hast.“ Sie lächelt. „Und du hast Angst. Das sehe ich.“", "La serveuse arrive. « Qu'est-ce que vous **désirez** ? » – « Je voudrais **un** café et **un** strudel aux pommes », dit Lena. « Et pour lui **un** thé, **un** fort. » – « Comment le sais-tu ? », demande Oratio. « Je te vois depuis une semaine. Tu ne bois **pas** de café quand tu as peur. » Elle sourit. « Et tu as peur. Je le vois. »"],
      ["Oratio atmet tief. „Lena, wie heißt du mit Nachnamen?“ Lena nimmt **den** Löffel und rührt **ihren** Kaffee. Sehr langsam. „Das ist **eine** komische Frage.“ – „Und: Frau Kranz sagt, es gibt keine Tandem-Partnerin Lena.“ Der Löffel bleibt stehen. Lena schaut ihn lange an. Dann sagt sie leise: „Ich habe **einen** Grund. Ich kann ihn dir noch nicht sagen.“", "Oratio respire profondément. « Lena, quel est ton nom de famille ? » Lena prend **la** cuillère et remue **son** café. Très lentement. « C'est **une** drôle de question. » – « Et Mme Kranz dit qu'il n'y a pas de partenaire de tandem Lena. » La cuillère s'arrête. Lena le regarde longtemps. Puis elle dit doucement : « J'ai **une** raison. Je ne peux pas encore te la dire. »"],
      ["Oratio steht auf. Er nimmt **seine** Jacke. „Dann gehe ich.“ Aber Lena fasst nach **seiner** Hand. Nur eine Sekunde. Ihre Finger sind kalt und zittern ein wenig. „Bitte bleib“, flüstert sie. „Nicht **jeder** hier will dir etwas Böses. Ich nicht. Das musst du mir glauben.“ Er sollte gehen. Er weiß, dass er gehen sollte. Er setzt sich wieder hin.", "Oratio se lève. Il prend **sa** veste. « Alors je m'en vais. » Mais Lena attrape **sa** main. Une seconde seulement. Ses doigts sont froids et tremblent un peu. « S'il te plaît, reste », murmure-t-elle. « Tout le monde ici ne te veut pas du mal. Moi pas. Tu dois me croire. » Il devrait partir. Il sait qu'il devrait partir. Il se rassied."],
      ["Sie trinken schweigend. Draußen fängt es an zu schneien. Große, langsame Flocken fallen auf den Gärtnerplatz. Lena schaut durchs Fenster, und Oratio schaut auf Lena. Er denkt: Ich glaube ihr nicht. Und gleichzeitig: Ich will ihr glauben. Das ist ein schlechtes Gefühl. Und ein sehr, sehr gutes.", "Ils boivent en silence. Dehors, il commence à neiger. De gros flocons lents tombent sur la Gärtnerplatz. Lena regarde par la fenêtre, et Oratio regarde Lena. Il pense : je ne la crois pas. Et en même temps : je veux la croire. C'est un mauvais sentiment. Et un très, très bon."]
    ], "→ „Ich habe einen Grund. Ich kann ihn dir noch nicht sagen.“ Glaubt Oratio ihr?"),    p("Im Deutschen ändert sich der Artikel je nach **Kasus** (Fall). Im Französischen gibt es das nicht. Der **Nominativ** ist das Subjekt („Wer / Was?“), der **Akkusativ** ist das **direkte Objekt** („Wen / Was?“).", "En allemand l'article change selon le **cas**. Le français n'a pas cela. Le **nominatif** est le sujet (« qui / quoi ? »), l'**accusatif** est le **complément d'objet direct** (« qui / quoi ? »)."),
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
      tf("Oratio trinkt Kaffee.", false, "Falsch: Er bekommt einen **Tee**."),
      tf("Lena sagt Oratio ihren Nachnamen.", false, "Falsch: Sie sagt: „Ich habe einen **Grund**.“"),
      tf("Draußen schneit es.", true, "Ja.")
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
