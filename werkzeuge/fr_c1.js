// Französischkurs C1 – Lektionen.
(function(){
var D = FZ, p = D.p, h = D.h, tip = D.tip, warn = D.warn, ul = D.ul, tb = D.tb, ex = D.ex, voc = D.voc, dlg = D.dlg, mc = D.mc, gap = D.gap, ord = D.ord, mat = D.mat, xg = D.xg, tf = D.tf, gn = D.gn, gc = D.gc;

D.add({ id: "c1-passe-simple", lv: "C1", t: ["Passé simple und literarische Zeiten", "Le passé simple"], s: ["Lesen können: Formen, Gebrauch, Erzählzeiten in Romanen.", "Reconnaître le passé simple."], k: "passe simple literatur roman il parla il fut il eut il vint ils firent imparfait du subjonctif",
  b: [
    D.story("Il ouvrit la porte", [
      ["La boutique était fermée depuis une heure. Oratio balayait le sol quand une silhouette **apparut** derrière la vitrine. L'inconnu **frappa** trois coups lents. Oratio **hésita**, puis **tourna** la clé. Un vent glacé **s'engouffra** dans la pièce.", "Der Laden war seit einer Stunde geschlossen. Oratio fegte den Boden, als hinter dem Schaufenster eine Silhouette erschien. Der Unbekannte klopfte dreimal langsam. Oratio zögerte, dann drehte er den Schlüssel. Ein eisiger Wind fuhr in den Raum."],
      ["Cette nuit-là, un homme **entra** dans la boutique. Il **ôta** son chapeau, **regarda** autour de lui et **dit** : « Je m'appelle Étienne Mercier. Je suis le petit-fils de Marcel. » Oratio **resta** muet. Lena **posa** sa tasse. Odile, dans l'ombre, **se leva** lentement : « **Étienne** ? »", "In dieser Nacht trat ein Mann in den Laden. Er nahm seinen Hut ab, sah sich um und sagte: „Ich heiße Étienne Mercier. Ich bin Marcels Enkel.“ Oratio blieb stumm. Lena stellte ihre Tasse ab. Odile erhob sich langsam aus dem Schatten: „Étienne?“"],
      ["Lena, qui rangeait des fils dans l'arrière-boutique, **s'approcha** sans bruit. Odile, que la visite **avait tirée** de son tricot, **s'avança** d'un pas. Il y eut un long silence. L'homme **posa** une petite valise sur le comptoir et **demanda** simplement : « Puis-je m'asseoir ? »", "Lena, die im Hinterraum Kabel sortierte, trat lautlos näher. Odile, die der Besuch aus ihrem Strickzeug gerissen hatte, trat einen Schritt vor. Es herrschte langes Schweigen. Der Mann stellte einen kleinen Koffer auf den Tresen und fragte einfach: „Darf ich mich setzen?“"],
      ["L'homme **sourit**. Ses yeux **brillèrent**. « Je **cherchai** longtemps. Mon père ne me **parla** jamais de lui. Un jour, je **trouvai** une lettre, et je **compris**. » Odile **tendit** les bras. Il **s'avança**. Ils **se serrèrent** longtemps. Oratio **regarda** la radio : elle **joua** une vieille valse.", "Der Mann lächelte. Seine Augen glänzten. „Ich suchte lange. Mein Vater sprach nie von ihm. Eines Tages fand ich einen Brief, und ich verstand.“ Odile streckte die Arme aus. Er trat näher. Sie hielten sich lange. Oratio sah das Radio an: Es spielte einen alten Walzer."],
      ["Ils **restèrent** là jusqu'à l'aube, à parler et à se taire. Étienne **sortit** de sa valise des plans, des photos, un vieux fer à souder. Odile **reconnut** le manche de bois : c'était celui de Marcel. Elle **le prit** et le serra contre elle. Oratio **comprit** qu'une histoire se refermait — et qu'une autre commençait.", "Sie blieben bis zum Morgengrauen dort, redeten und schwiegen. Étienne holte aus seinem Koffer Pläne, Fotos und einen alten Lötkolben. Odile erkannte den Holzgriff: Es war der von Marcel. Sie nahm ihn und drückte ihn an sich. Oratio begriff, dass eine Geschichte sich schloss – und eine andere begann."]
    ], "→ Les larmes d'Odile tombent sur la radio. Elle chante."),
    p("Das **passé simple** ist die Erzählzeit der Literatur und der Geschichtsschreibung. Gesprochen wird es nicht, aber du musst es **sofort erkennen**. Aktiv nutzt man fast nur die 3. Person."),
    tb(["Gruppe", "Endungen (il / ils)", "Beispiel"], [
      ["-er", "-a / -èrent", "il parla · ils parlèrent"],
      ["-ir, -re (regelmäßig)", "-it / -irent", "il finit · il vendit"],
      ["viele andere", "-ut / -urent", "il eut · il fut · il put · il voulut · il crut · il lut"],
      ["venir, tenir", "-int / -inrent", "il vint · il tint · ils vinrent"]
    ]),
    tb(["Infinitiv", "il / elle", "ils / elles"], [["être", "fut", "furent"], ["avoir", "eut", "eurent"], ["faire", "fit", "firent"], ["dire", "dit", "dirent"], ["voir", "vit", "virent"], ["prendre", "prit", "prirent"], ["aller", "alla", "allèrent"]]),
    ex([
      ["Il ouvrit la porte et entra.", "Er öffnete die Tür und trat ein."],
      ["Napoléon naquit en 1769.", "Napoleon wurde 1769 geboren."],
      ["Elle comprit alors qu'il était trop tard.", "Da begriff sie, dass es zu spät war."]
    ]),
    tip("Im Roman: **passé simple** = Handlung, **imparfait** = Hintergrund. Genau wie passé composé / imparfait im Gespräch."),
    p("Der **subjonctif imparfait** (*qu'il fût, qu'elle eût, qu'il vînt*) erscheint nur noch in gehobener Schrift. Als Leser reicht Erkennen."),
    D.krass([
      ["**Passé simple** ist die Zeit der **Romane**: *Il entra, il dit, il sortit.* In Gesprächen benutzt man ihn nicht – dort heißt es *Il est entré.* Wer Literatur liest, muss ihn **erkennen**, aber nicht aktiv bilden.", "*passé simple* : récit littéraire."],
      ["**Er hat nur wenige Endungen:** *-a, -as, -a, -âmes, -âtes, -èrent* (Verben auf -er). *il parla, ils parlèrent.* Bei -ir/-re: *-it, -irent; -it, -irent.*", "-er : -ai, -as, -a, -âmes, -âtes, -èrent"],
      ["**Dritte Person** kommt mit Abstand am häufigsten vor: *il fut, il eut, il fit, il dit, il vint, il vit, il prit.* Diese acht Formen reichen für 90 % der Fälle.", "*fut, eut, fit, dit, vint, vit, prit*"]
    ]),
    D.tief(["Vertiefung: Passé simple", "Approfondissement : passé simple"], [
      ["**Regelmäßig -er:** *je parlai, tu parlas, il parla, nous parlâmes, vous parlâtes, ils parlèrent.*", "**Verbes en -er**"],
      ["**Regelmäßig -ir/-re:** *je finis, il finit, ils finirent; je vendis, il vendit.*", "**Verbes en -ir / -re**"],
      ["**Unregelmäßig:** *être → fus, avoir → eus, faire → fis, venir → vins, voir → vis, savoir → sus, dire → dis, prendre → pris.*", "**Irréguliers**"],
      ["**Wann verwendet man ihn?** In Romanen, Geschichtsbüchern, Märchen und Zeitungsberichten (selten). Die gesprochene Sprache kennt ihn nicht.", "**Usage** : écrit, narratif."]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("L'homme est le petit-fils de Marcel.", true, "Je suis le petit-fils de Marcel."),
      tf("Oratio parle tout de suite.", false, "Il resta muet."),
      tf("La radio joue une valse.", true, "Elle joua une vieille valse.")
    ]),
    xg("Übung 1 – Passé simple", "Exercice 1 – Passé simple", [
    gap("Il ___ la porte. (ouvrir, passé simple)", "ouvrit", "ouvrit."),
    gap("Elle ___ alors la vérité. (comprendre)", "comprit", "comprit."),
    gap("Ils ___ au village. (aller)", "allèrent", "allèrent."),
    gap("Il ___ roi en 1500. (être)", "fut", "fut."),
    mc("*Il fit* =", ["er macht", "er machte (lit.)", "er wird machen", "er hätte gemacht"], 1, "faire → fit."),
    mc("*Ils vinrent* =", ["sie kamen", "sie kommen", "sie wären gekommen", "sie sind gekommen"], 0, "venir → vinrent."),
    ord(["Il", "prit", "son", "manteau", "et", "sortit", "."], "Il prit son manteau et sortit .", "Handlungen."),
    mat([["il eut", "er hatte"], ["il dit", "er sagte"], ["il vit", "er sah"], ["il put", "er konnte"], ["il tint", "er hielt"]])
  ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gn("parler → Il ___ . (passé simple, 3. Pers.)", "parla", "il parla."),
      gn("finir → Il ___ . (passé simple, 3. Pers.)", "finit", "il finit."),
      gn("être → Il ___ prêt. (passé simple, 3. Pers.)", "fut", "il fut."),
      gn("venir → Il ___ . (passé simple, 3. Pers.)", "vint", "il vint."),
      mc("Wann benutzt man den passé simple?", ["in Gesprächen", "in Romanen", "in SMS"], 1, "littéraire."),
      ord(["Il", "ouvrit", "la", "porte."], "Il ouvrit la porte.")
    ])
  ]
});
D.add({ id: "c1-redewendungen", lv: "C1", t: ["Redewendungen und Sprichwörter", "Expressions idiomatiques"], s: ["Bildhafte Sprache, die man nicht wörtlich übersetzen darf.", "Les expressions imagées."], k: "redewendungen sprichworter idiome expressions avoir le cafard poser un lapin tomber dans les pommes coup de foudre",
  b: [
    D.story("Il pleut des cordes", [
      ["Ce matin-là, **le ciel est bas** et **la pluie tambourine** sur la vitrine. Oratio arrive en retard, **trempé jusqu'aux os**. Karim **est déjà à pied d'œuvre** : « Tu as **une mine de papier mâché** ! – Merci, **ça fait plaisir** ! » Lena prépare du café, **le nez dans sa tasse**.", "An diesem Morgen hängt der Himmel tief, und der Regen trommelt gegen das Schaufenster. Oratio kommt zu spät, bis auf die Knochen durchnässt. Karim ist schon bei der Arbeit: „Du siehst aus wie ausgespuckt!“ – „Danke, das tut gut!“ Lena kocht Kaffee, die Nase in ihrer Tasse."],
      ["Le lendemain, **il pleut des cordes**. Oratio, **sans un sou**, ouvre sa boutique. Un client entre, trempé : « **Il n'y a pas un chat** dehors ! » Oratio répond : « **C'est la fin des haricots** pour le parapluie ! » Ils rient. Hugo arrive : « **Tu as un coup de main** à me donner ? J'**en ai marre**, mon vélo est **en panne** ! »", "Am nächsten Tag regnet es in Strömen. Oratio, ohne einen Cent, öffnet seinen Laden. Ein Kunde kommt triefend herein: „Draußen ist keine Menschenseele!“ Oratio antwortet: „Für den Regenschirm ist alles aus!“ Sie lachen. Hugo kommt: „Kannst du mir mal helfen? Ich habe die Nase voll, mein Fahrrad ist kaputt!“"],
      ["Le téléphone sonne. C'est une cliente pressée : « Vous **pouvez** réparer mon grille-pain **dans l'heure** ? – **Je ne vous promets rien**, madame. – **Tant pis**, **je vais voir ailleurs**. » Elle raccroche. Oratio **hausse les épaules** : « **On ne peut pas contenter tout le monde.** »", "Das Telefon klingelt. Es ist eine eilige Kundin: „Können Sie meinen Toaster innerhalb einer Stunde reparieren?“ – „Ich verspreche Ihnen nichts, Madame.“ – „Pech gehabt, ich gehe woanders hin.“ Sie legt auf. Oratio zuckt mit den Schultern: „Man kann es nicht allen recht machen.“"],
      ["Oratio **retrousse ses manches**. « **Ça ne tourne pas rond** ? – Ça **coince** quelque part. » Il **met la main à la pâte**. Lena passe : « **Tu en fais trop** ! – **Qui ne risque rien n'a rien.** » Hugo **tombe des nues** : « Tu parles comme un vrai Lyonnais ! – **Petit à petit, l'oiseau fait son nid.** »", "Oratio krempelt die Ärmel hoch. „Läuft etwas nicht rund?“ – „Irgendwo klemmt es.“ Er packt mit an. Lena kommt vorbei: „Du übertreibst!“ – „Wer nichts wagt, der nichts gewinnt.“ Hugo fällt aus allen Wolken: „Du sprichst wie ein echter Lyoner!“ – „Steter Tropfen höhlt den Stein.“"],
      ["Vers midi, la pluie **cesse comme elle a commencé** : d'un coup. Le soleil **perce les nuages**, et Hugo, **frais comme un gardon**, entre en sifflant. « **Après la pluie, le beau temps** ! » lance-t-il. Oratio sourit : **les proverbes ont parfois raison**. Il retourne à sa table, **le cœur léger**.", "Gegen Mittag hört der Regen so auf, wie er begonnen hat: plötzlich. Die Sonne durchbricht die Wolken, und Hugo, frisch wie ein Fisch im Wasser, kommt pfeifend herein. „Auf Regen folgt Sonnenschein!“, ruft er. Oratio lächelt: Sprichwörter haben manchmal recht. Er kehrt an seinen Tisch zurück, leichten Herzens."]
    ], "→ Le vélo marche. Hugo part en sifflant."),
    p("Redewendungen sind der Unterschied zwischen „gut“ und „natürlich“. Lerne sie als **feste Blöcke**."),
    tb(["Französisch", "Wörtlich", "Bedeutung"], [
      ["avoir le cafard", "die Küchenschabe haben", "niedergeschlagen sein"],
      ["poser un lapin à quelqu'un", "jmdm. ein Kaninchen setzen", "jmdn. versetzen"],
      ["tomber dans les pommes", "in die Äpfel fallen", "in Ohnmacht fallen"],
      ["avoir un coup de foudre", "einen Blitzschlag haben", "sich Hals über Kopf verlieben"],
      ["coûter les yeux de la tête", "die Augen des Kopfes kosten", "sehr teuer sein"],
      ["se casser la tête", "sich den Kopf zerbrechen", "sich den Kopf zerbrechen"],
      ["il pleut des cordes", "es regnet Seile", "es gießt in Strömen"],
      ["c'est la fin des haricots", "das ist das Ende der Bohnen", "jetzt ist alles aus"],
      ["donner sa langue au chat", "seine Zunge der Katze geben", "aufgeben (beim Raten)"],
      ["avoir la main verte", "grüne Hand haben", "einen grünen Daumen haben"],
      ["ce n'est pas la mer à boire", "das ist nicht das Meer zum Trinken", "so schwer ist es nicht"],
      ["mettre son grain de sel", "sein Salzkorn dazugeben", "seinen Senf dazugeben"]
    ]),
    h("Sprichwörter"),
    ex([
      ["Petit à petit, l'oiseau fait son nid.", "Kleine Schritte führen zum Ziel.", "Wörtlich: Nach und nach baut der Vogel sein Nest."],
      ["Qui s'y frotte s'y pique.", "Wer sich daran reibt, sticht sich.", "Wer sich anlegt, zahlt."],
      ["L'habit ne fait pas le moine.", "Das Kleid macht nicht den Mönch.", "Der Schein trügt."],
      ["Chacun son métier, les vaches seront bien gardées.", "Jeder sein Handwerk.", "Jeder soll bei seinem Fach bleiben."]
    ]),
    warn("Redewendungen **nie wörtlich** übersetzen! *Il pleut des cordes* ist französisch – „es regnet Katzen und Hunde“ gibt es dort nicht."),
    D.krass([
      ["**Il pleut des cordes** (es regnet Bindfäden) = es schüttet. Deutsche Entsprechung: „Es regnet in Strömen“ – aber Franzosen sehen **Seile**, nicht Ströme.", "*Il pleut des cordes* = in Strömen."],
      ["**Tomber dans les pommes** = in Ohnmacht fallen, wörtlich „in die Äpfel fallen“. **Tomber des nues** = aus allen Wolken fallen. Zwei ähnliche Redewendungen, völlig verschiedene Bilder.", "*tomber dans les pommes / des nues*"],
      ["**Avoir le cafard** (Kakerlake) = deprimiert sein, **poser un lapin** (Kaninchen) = jemanden versetzen. Redewendungen erzählen oft **Bilder**, die man nur auswendig lernen kann.", "*avoir le cafard, poser un lapin*"]
    ]),
    D.tief(["Vertiefung: Redewendungen", "Approfondissement : expressions idiomatiques"], [
      ["**Körper:** *avoir la main verte* (grüner Daumen), *avoir le cœur sur la main* (großzügig sein), *se mettre le doigt dans l'œil* (sich gewaltig irren).", "**Corps**"],
      ["**Tiere:** *avoir un chat dans la gorge* (Frosch im Hals), *poser un lapin*, *quand les poules auront des dents* (nie), *appeler un chat un chat* (Klartext reden).", "**Animaux**"],
      ["**Essen:** *c'est la fin des haricots* (alles aus), *avoir la pêche* (fit sein), *raconter des salades* (Unsinn erzählen), *c'est du gâteau* (kinderleicht).", "**Nourriture**"],
      ["**Faustregel:** Redewendungen **nie wörtlich** übersetzen; als Ganzes lernen und im richtigen Register einsetzen.", "**Règle** : apprendre en bloc."]
    ]),
    h("Mehr Redewendungen – nach Bildern geordnet", "Plus d'expressions – classées par images"),
    p("Wer Redewendungen **nach Bildern** sortiert, merkt sie sich leichter: Körper, Tiere, Essen und Alltag sind die vier großen Bildspender des Französischen. Die folgenden Ausdrücke stehen **nicht** in den Listen unter 💬 und 📜 – sie sind der Zusatz für C1.", "Les images aident la mémoire : corps, animaux, nourriture et vie quotidienne."),
    h("Körper", "Le corps"),
    tb(["Französisch", "Wörtlich", "Bedeutung"], [
      ["avoir la tête sur les épaules", "den Kopf auf den Schultern haben", "vernünftig und besonnen sein"],
      ["avoir les dents longues", "lange Zähne haben", "ehrgeizig sein, hoch hinauswollen"],
      ["se serrer la ceinture", "den Gürtel enger schnallen", "sparen müssen"],
      ["faire la sourde oreille", "das taube Ohr machen", "sich taub stellen"],
      ["avoir un cœur d'artichaut", "ein Artischockenherz haben", "sich ständig neu verlieben"],
      ["ne pas avoir froid aux yeux", "keine kalten Augen haben", "mutig sein, sich etwas trauen"],
      ["mettre les bouchées doubles", "doppelte Bissen nehmen", "Gas geben, sich beeilen"],
      ["se creuser la tête", "sich den Kopf aushöhlen", "angestrengt nachdenken"],
      ["garder la tête froide", "den Kopf kalt halten", "einen kühlen Kopf bewahren"],
      ["être sur les dents", "auf den Zähnen sein", "unter Hochspannung stehen"]
    ]),
    h("Tiere", "Les animaux"),
    tb(["Französisch", "Wörtlich", "Bedeutung"], [
      ["quand on parle du loup, on en voit la queue", "wenn man vom Wolf spricht, sieht man den Schwanz", "wenn man vom Teufel spricht …"],
      ["faire l'autruche", "den Strauß machen", "den Kopf in den Sand stecken"],
      ["avoir des fourmis dans les jambes", "Ameisen in den Beinen haben", "kribbelnde, eingeschlafene Beine haben"],
      ["monter sur ses grands chevaux", "auf seine hohen Pferde steigen", "sich aufregen, hochmütig auftreten"],
      ["être têtu comme une mule", "störrisch wie ein Maultier sein", "sehr dickköpfig sein"],
      ["avoir une fièvre de cheval", "Pferdefieber haben", "sehr hohes Fieber haben"],
      ["avoir un appétit d'oiseau", "einen Vogelappetit haben", "sehr wenig essen"],
      ["être fier comme un paon", "stolz wie ein Pfau sein", "furchtbar eingebildet sein"],
      ["être connu comme le loup blanc", "bekannt wie der weiße Wolf sein", "bekannt wie ein bunter Hund sein"]
    ]),
    h("Essen", "La nourriture"),
    tb(["Französisch", "Wörtlich", "Bedeutung"], [
      ["être dans les choux", "in den Kohlköpfen sein", "in der Klemme stecken, gescheitert sein"],
      ["en faire tout un fromage", "einen ganzen Käse daraus machen", "viel Aufhebens machen"],
      ["mettre du beurre dans les épinards", "Butter in den Spinat tun", "sein Einkommen aufbessern"],
      ["être bête comme chou", "dumm wie Kohl sein", "kinderleicht sein"],
      ["compter pour du beurre", "für Butter zählen", "nicht zählen, nichts gelten"],
      ["ce n'est pas ma tasse de thé", "das ist nicht meine Tasse Tee", "das ist nicht mein Fall"],
      ["couper la poire en deux", "die Birne halbieren", "einen Kompromiss schließen"],
      ["la cerise sur le gâteau", "die Kirsche auf dem Kuchen", "das Sahnehäubchen, die Krönung"],
      ["pour une bouchée de pain", "für einen Bissen Brot", "für einen Apfel und ein Ei"]
    ]),
    h("Alltag & Handeln", "Vie quotidienne et action"),
    tb(["Französisch", "Wörtlich", "Bedeutung"], [
      ["jeter l'éponge", "den Schwamm werfen", "aufgeben, das Handtuch werfen"],
      ["prendre le taureau par les cornes", "den Stier bei den Hörnern packen", "ein Problem direkt anpacken"],
      ["tirer son épingle du jeu", "seine Nadel aus dem Spiel ziehen", "sich geschickt aus der Affäre ziehen"],
      ["mettre la clé sous la porte", "den Schlüssel unter die Tür legen", "den Laden dichtmachen, Pleite gehen"],
      ["tomber à l'eau", "ins Wasser fallen", "ins Wasser fallen (ein Plan)"],
      ["tourner la page", "die Seite umblättern", "ein Kapitel abschließen"],
      ["être sur la même longueur d'onde", "auf derselben Wellenlänge sein", "sich gut verstehen"],
      ["faire la pluie et le beau temps", "Regen und schönes Wetter machen", "das Sagen haben"],
      ["donner un coup de pouce", "einen Daumenstoß geben", "ein bisschen nachhelfen"],
      ["avoir l'embarras du choix", "die Verlegenheit der Wahl haben", "die Qual der Wahl haben"]
    ]),
    warn("**Falle:** Manche Ausdrücke haben ein **deutsches Gegenstück mit anderem Bild**: *couper la poire en deux* (Birne) ≠ „den Apfel teilen“, *être dans les choux* (Kohl) ≠ „im Salat sein“. Übersetze nie das Bild – übersetze die **Bedeutung**."),
    h("Mehr Sprichwörter", "Plus de proverbes"),
    tb(["Proverbe", "Deutsche Entsprechung"], [
      ["Qui sème le vent récolte la tempête.", "Wer Wind sät, wird Sturm ernten."],
      ["Aide-toi, le ciel t'aidera.", "Hilf dir selbst, dann hilft dir Gott."],
      ["Les bons comptes font les bons amis.", "Kurze Rechnungen erhalten die Freundschaft."],
      ["Tel père, tel fils.", "Wie der Vater, so der Sohn."],
      ["On ne fait pas d'omelette sans casser des œufs.", "Wo gehobelt wird, da fallen Späne."],
      ["Ce n'est pas à un vieux singe qu'on apprend à faire la grimace.", "Einem alten Hasen muss man nichts beibringen."],
      ["L'occasion fait le larron.", "Gelegenheit macht Diebe."],
      ["Pas de rose sans épines.", "Keine Rose ohne Dornen."],
      ["Les absents ont toujours tort.", "Die Abwesenden haben immer unrecht."],
      ["Un malheur ne vient jamais seul.", "Ein Unglück kommt selten allein."],
      ["Qui n'avance pas recule.", "Wer stehen bleibt, geht zurück."],
      ["La critique est aisée, mais l'art est difficile.", "Kritisieren ist leicht, besser machen schwer."]
    ]),
    tip("**So setzt du Sprichwörter ein:** nie als Beweis, sondern als **kleinen Kommentar** am Satzende – mit einem Lächeln: „*Il a perdu son temps… tant va la cruche à l'eau.*“ Zu viele auf einmal wirken wie ein Zitatenbuch."),
    h("Kollokationen – Verb und Nomen, die zusammengehören", "Collocations"),
    p("Kollokationen sind keine Bilder, aber **feste Paare**: Man „nimmt“ eine Entscheidung (*prendre*), man „stellt“ eine Frage (*poser*). Die Verben **entscheiden**, ob dein Satz natürlich klingt."),
    tb(["Französisch", "Deutsch"], [
      ["prendre une décision", "eine Entscheidung treffen"],
      ["poser une question", "eine Frage stellen"],
      ["faire attention", "aufpassen"],
      ["rendre service à quelqu'un", "jemandem einen Gefallen tun"],
      ["prendre rendez-vous", "einen Termin vereinbaren"],
      ["avoir lieu", "stattfinden"],
      ["faire la queue", "Schlange stehen"],
      ["prendre son temps", "sich Zeit lassen"],
      ["tenir parole", "Wort halten"],
      ["perdre son temps", "seine Zeit verschwenden"],
      ["donner raison à quelqu'un", "jemandem recht geben"],
      ["rendre visite à quelqu'un", "jemanden besuchen"],
      ["faire peur à quelqu'un", "jemandem Angst machen"],
      ["tirer profit de", "Nutzen ziehen aus"],
      ["tenir compte de", "berücksichtigen"],
      ["courir un risque", "ein Risiko eingehen"],
      ["faire un effort", "sich anstrengen"],
      ["mener une enquête", "eine Untersuchung durchführen"],
      ["remporter un succès", "einen Erfolg erzielen"],
      ["rendre hommage à", "jemandem Tribut zollen"]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Il pleut beaucoup.", true, "Il pleut des cordes."),
      tf("Hugo a un vélo en panne.", true, "Mon vélo est en panne."),
      tf("Oratio refuse d'aider Hugo.", false, "Il met la main à la pâte.")
    ]),
    xg("Übung 1 – Redewendungen", "Exercice 1 – Expressions", [
    mc("*Poser un lapin* =", ["jmdn. versetzen", "jagen", "essen", "begrüßen"], 0, "versetzen."),
    mc("*Il pleut des cordes* =", ["es nieselt", "es gießt", "es schneit", "es ist neblig"], 1, "es gießt."),
    mc("*Avoir le cafard* =", ["traurig sein", "krank sein", "hungrig sein", "reich sein"], 0, "niedergeschlagen."),
    mc("*Coûter les yeux de la tête* =", ["billig", "sehr teuer", "unsichtbar", "gefährlich"], 1, "sehr teuer."),
    gap("Donner sa langue au ___ (aufgeben)", "chat", "chat."),
    gap("Avoir la main ___ (grüner Daumen)", "verte", "verte."),
    ord(["L'", "habit", "ne", "fait", "pas", "le", "moine", "."], "L' habit ne fait pas le moine .", "Sprichwort."),
    mat([["un coup de foudre", "Liebe auf den ersten Blick"], ["tomber dans les pommes", "ohnmächtig werden"], ["se casser la tête", "grübeln"], ["mettre son grain de sel", "seinen Senf dazugeben"]])
  ]),
    xg("Übung 2 – Das Bild verstehen", "Exercice 2 – L'image et le sens", [
      mc("*Avoir la tête sur les épaules* =", ["vernünftig sein", "Kopfschmerzen haben", "müde sein", "sich aufregen"], 0, "vernünftig sein."),
      mc("*Se serrer la ceinture* =", ["sparen müssen", "dick werden", "Sport machen", "sich anziehen"], 0, "sparen müssen."),
      mc("*Faire l'autruche* =", ["den Kopf in den Sand stecken", "schnell rennen", "sich verstecken wie ein Kind", "viel essen"], 0, "den Kopf in den Sand stecken."),
      mc("*Monter sur ses grands chevaux* =", ["sich aufregen", "reiten gehen", "Karriere machen", "Pferde kaufen"], 0, "sich aufregen."),
      mc("*Être bête comme chou* =", ["kinderleicht sein", "sehr dumm sein", "Gemüse mögen", "krank sein"], 0, "kinderleicht."),
      mc("*Couper la poire en deux* =", ["einen Kompromiss schließen", "Obst essen", "streiten", "teilen und verkaufen"], 0, "Kompromiss."),
      mc("*Jeter l'éponge* =", ["aufgeben", "putzen", "baden", "anfangen"], 0, "aufgeben."),
      mc("*Tourner la page* =", ["ein Kapitel abschließen", "ein Buch lesen", "die Seite beschriften", "zurückblättern"], 0, "abschließen.")
    ]),
    xg("Übung 3 – Lücken füllen", "Exercice 3 – Compléter", [
      gap("Il ne faut pas faire l'___ : parlons du problème. (Strauß)", "autruche", "faire l'autruche."),
      gap("Elle a un cœur d'___ : elle tombe amoureuse tous les mois. (Artischocke)", "artichaut", "cœur d'artichaut."),
      gap("Ce n'est pas ma ___ de thé. (nicht mein Fall)", "tasse", "ma tasse de thé."),
      gap("Pour finir, la ___ sur le gâteau : un voyage à Rome ! (Krönung)", "cerise", "la cerise sur le gâteau."),
      gap("Il a mis la clé sous la ___ . (Pleite gehen)", "porte", "mettre la clé sous la porte."),
      gap("Nous sommes sur la même longueur d'___ . (Wellenlänge)", "onde", "longueur d'onde."),
      gap("Il a les ___ longues : il veut devenir ministre. (ehrgeizig)", "dents", "avoir les dents longues."),
      gap("Tu as l'embarras du ___ . (Qual der Wahl)", "choix", "l'embarras du choix.")
    ]),
    xg("Übung 4 – Sprichwörter", "Exercice 4 – Proverbes", [
      mat([["Qui sème le vent", "récolte la tempête"], ["Pas de rose", "sans épines"], ["L'occasion", "fait le larron"], ["Un malheur", "ne vient jamais seul"]]),
      ord(["Aide-toi", ",", "le", "ciel", "t'aidera", "."], "Aide-toi , le ciel t'aidera .", "Sprichwort."),
      ord(["Tel", "père", ",", "tel", "fils", "."], "Tel père , tel fils .", "Sprichwort."),
      gc("Wie der Vater, so der Sohn. → Tel père, tel ___ .", "fils", "tel père, tel fils."),
      gc("Wer Wind sät … → Qui sème le ___ récolte la tempête.", "vent", "le vent."),
      mc("Dein Freund beschwert sich, dass alles schiefgeht: erst das Auto, dann das Handy. Welches Sprichwort passt?", ["Un malheur ne vient jamais seul.", "Pas de nouvelles, bonnes nouvelles.", "L'habit ne fait pas le moine."], 0, "ein Unglück kommt selten allein.")
    ]),
    xg("Übung 5 – Kollokationen", "Exercice 5 – Collocations", [
      gap("Il faut ___ une décision avant lundi. (treffen)", "prendre", "prendre une décision."),
      gap("Je voudrais ___ une question. (stellen)", "poser", "poser une question."),
      gap("Le concert aura ___ à vingt heures. (stattfinden)", "lieu", "avoir lieu."),
      gap("Il a toujours ___ parole. (Wort halten)", "tenu", "tenir parole."),
      mc("Man *rend* ...", ["service", "attention", "décision", "peur"], 0, "rendre service."),
      mc("Man *fait* ...", ["la queue", "rendez-vous", "visite", "parole"], 0, "faire la queue."),
      mc("Man *tient* ...", ["compte de", "lieu", "peur", "service"], 0, "tenir compte de."),
      tf("*Faire une décision* ist die richtige Kollokation.", false, "Richtig ist *prendre une décision*.")
    ]),
    xg("Übung 6 – Im Gespräch", "Exercice 6 – En situation", [
      mc("Dein Chef lobt: „Das Projekt war ein Erfolg – und obendrein haben wir noch den Preis gewonnen!“ Welche Redewendung passt?", ["la cerise sur le gâteau", "poser un lapin", "avoir le cafard"], 0, "Sahnehäubchen."),
      mc("Ein Kollege stellt sich taub, wenn man ihn um Hilfe bittet.", ["Il fait la sourde oreille.", "Il a la main verte.", "Il tombe dans les pommes."], 0, "sich taub stellen."),
      mc("Du warst die ganze Woche gestresst und überfordert.", ["J'ai été sur les dents.", "J'ai eu un coup de foudre.", "J'ai la banane."], 0, "unter Hochspannung."),
      mc("Zwei Freunde verstehen sich ohne Worte.", ["Ils sont sur la même longueur d'onde.", "Ils tournent autour du pot.", "Ils passent du coq à l'âne."], 0, "Wellenlänge."),
      mc("Der Laden schließt für immer, weil er zu wenig Kunden hat.", ["Il met la clé sous la porte.", "Il prend le taureau par les cornes.", "Il fait le pont."], 0, "dichtmachen."),
      mc("Du sollst ein heikles Gespräch endlich führen, statt es zu verschieben.", ["Prends le taureau par les cornes !", "Jette l'éponge !", "Fais l'autruche !"], 0, "Stier bei den Hörnern.")
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gc("Es regnet in Strömen. → Il pleut des ___ . (cordes)", "cordes", "des cordes."),
      gc("Ich habe die Nase voll. → J'en ai ___ . (marre)", "marre", "j'en ai marre."),
      gc("Das ist kinderleicht. → C'est du ___ . (gâteau)", "gâteau", "c'est du gâteau."),
      mc("Was heißt *poser un lapin*?", ["jemanden versetzen", "ein Kaninchen kaufen", "schlafen"], 0, "versetzen."),
      mc("Was heißt *avoir la main verte*?", ["grünen Daumen haben", "Farbe an der Hand", "krank sein"], 0, "grüner Daumen."),
      ord(["Qui", "ne", "risque", "rien", "n'a", "rien."], "Qui ne risque rien n'a rien.")
    ])
  ]
});
D.add({ id: "c1-nuancen", lv: "C1", t: ["Nuancen: Modalpartikeln, Betonung, Stil", "Nuances et style"], s: ["Wortstellung für Betonung, Hervorhebung, Auslassung, Satzmelodie.", "Mise en relief."], k: "nuancen hervorhebung c'est qui c'est que mise en relief dislokation stil wortstellung inversion stilistisch",
  b: [
    D.story("Les mots justes", [
      ["Le vendredi après-midi, la boutique est calme. Oratio profite du silence pour relire ses notes sur les clients de la semaine. Il se demande **comment** annoncer une mauvaise nouvelle **sans blesser**. Il se rappelle la phrase de Lena : « **Les mots ont un poids.** »", "Am Freitagnachmittag ist der Laden ruhig. Oratio nutzt die Stille, um seine Notizen zu den Kunden der Woche durchzulesen. Er fragt sich, wie man eine schlechte Nachricht überbringt, ohne zu verletzen. Er erinnert sich an Lenas Satz: „Worte haben Gewicht.“"],
      ["Oratio parle à un client difficile : « **Je comprends**, monsieur, **mais** ce n'est **ni** la faute de la radio **ni** la mienne. **Il se peut que** le fil soit usé, **voire** cassé. » Le client **soupire** : « **Disons** que ça ne marche pas. – **Plutôt**, ça marche **mal**. »", "Oratio spricht mit einem schwierigen Kunden: „Ich verstehe, mein Herr, aber es ist weder die Schuld des Radios noch meine. Möglicherweise ist das Kabel abgenutzt, ja sogar gebrochen.“ Der Kunde seufzt: „Sagen wir, es funktioniert nicht.“ – „Eher funktioniert es schlecht.“"],
      ["Le client, un peu rouge, **se frotte les mains** : « Je ne voudrais pas **vous mettre la pression**, mais ma femme **revient** samedi. **Pourriez-vous**… – **Il est possible que** je finisse demain, **à condition que** les pièces arrivent à temps. – **C'est déjà ça**, merci. » Oratio note le rendez-vous.", "Der Kunde, ein wenig rot, reibt sich die Hände: „Ich möchte Sie nicht unter Druck setzen, aber meine Frau kommt am Samstag zurück. Könnten Sie …“ – „Möglicherweise bin ich morgen fertig, unter der Bedingung, dass die Teile rechtzeitig ankommen.“ – „Das ist schon etwas, danke.“ Oratio notiert den Termin."],
      ["« **Quelque peu** agacé, le client se **radoucit**. « **À vrai dire**, j'ai **un peu** honte. Ma femme m'a offert cette radio. » Oratio **hoche la tête** : « **Autrement dit**, c'est un souvenir ? – **Précisément**. » Oratio **promet** : « Je ferai de mon mieux. **Si jamais** je n'y arrive pas, vous ne payez rien. »", "Etwas verärgert, wird der Kunde milder. „Offen gesagt: Ich schäme mich ein wenig. Meine Frau hat mir dieses Radio geschenkt.“ Oratio nickt: „Mit anderen Worten, es ist eine Erinnerung?“ – „Genau.“ Oratio verspricht: „Ich tue mein Bestes. Falls es mir nicht gelingt, zahlen Sie nichts.“"],
      ["Après son départ, Lena **reste songeuse**. « Tu as vu ? Il n'a pas dit « merci », il a dit « c'est déjà ça ». – **Nuance**, dit Oratio. **Entre** les mots et ce qu'ils cachent, il y a souvent **tout un monde**. » Lena **hoche la tête** : « C'est pour ça qu'il faut **écouter** avant de répondre. »", "Nach seinem Weggang bleibt Lena nachdenklich. „Hast du gesehen? Er hat nicht ‚danke‘ gesagt, er hat ‚das ist schon etwas‘ gesagt.“ – „Nuance“, sagt Oratio. „Zwischen den Worten und dem, was sie verbergen, liegt oft eine ganze Welt.“ Lena nickt: „Deshalb muss man zuhören, bevor man antwortet.“"]
    ], "→ Le client revient une semaine plus tard, avec des fleurs."),
    h("Hervorheben mit c'est … qui / que"),
    ex([
      ["C'est Paul qui a gagné.", "Paul hat gewonnen (und kein anderer)."],
      ["C'est demain que je pars.", "Gerade morgen fahre ich ab."],
      ["Ce qui m'intéresse, c'est la musique.", "Was mich interessiert, ist die Musik."]
    ]),
    h("Dislokation (typisch gesprochen)"),
    ex([
      ["Moi, je n'aime pas ça.", "Ich mag das nicht."],
      ["Ce livre, je l'ai déjà lu.", "Dieses Buch, das habe ich schon gelesen."],
      ["Il est sympa, ton frère.", "Er ist nett, dein Bruder."]
    ]),
    h("Stilistische Inversion (Schrift)"),
    ul(["nach *peut-être, sans doute, aussi (=deshalb), à peine*: *Peut-être viendra-t-il.* · *À peine était-il arrivé que …*", "nach direkter Rede: *« Venez », dit-il.*", "nach Relativsatz: *Voici le livre qu'a écrit mon père.*"]),
    h("Satzakzente"),
    tb(["Kurz / neutral", "Betont / stilistisch"], [
      ["Je ne sais pas.", "Je n'en sais rien. / Je ne saurais le dire."],
      ["Il est parti.", "Le voilà parti."],
      ["Très bien.", "Fort bien. / On ne peut mieux."],
      ["Je veux bien.", "Volontiers. / Avec plaisir."]
    ]),
    tip("Franzosen sprechen oft mit **Rhythmus**: Das Wichtigste kommt ans Satzende oder wird vorangestellt und mit einem Pronomen wieder aufgenommen (Dislokation)."),
    D.krass([
      ["**Nuancierungswörter** wie *plutôt, assez, quelque peu, voire, du moins, en quelque sorte* machen aus einem harten Urteil eine höfliche Aussage. *C'est assez compliqué.* klingt freundlicher als *C'est compliqué.*", "*plutôt, assez, quelque peu*"],
      ["**Voire** = „ja sogar“: *C'est difficile, voire impossible.* Nicht verwechseln mit *voir*!", "*voire* = ja sogar"],
      ["**Doppelte Verneinung:** *ne … ni … ni …* = weder … noch: *Il n'a ni faim ni soif.* Die Artikel entfallen.", "*ne … ni … ni …*"]
    ]),
    D.tief(["Vertiefung: Nuancen", "Approfondissement : nuances"], [
      ["**Abschwächen:** *plutôt, assez, un peu, quelque peu, relativement, en quelque sorte.*", "**Atténuer**"],
      ["**Verstärken:** *très, tout à fait, vraiment, extrêmement, particulièrement, fort (literarisch).*", "**Renforcer**"],
      ["**Umformulieren:** *autrement dit, c'est-à-dire, en d'autres termes, pour ainsi dire.*", "**Reformuler**"],
      ["**Vorsicht:** *Je ne suis pas sûr, mais…* / *Il me semble que…* / *Sauf erreur de ma part…* – höfliche Hedging-Formeln.", "**Précautions**"]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Le client est un peu honteux.", true, "J'ai un peu honte."),
      tf("Oratio dit que c'est entièrement sa faute.", false, "Ni la faute de la radio ni la mienne."),
      tf("Si Oratio échoue, le client paie quand même.", false, "Vous ne payez rien.")
    ]),
    xg("Übung 1 – Hervorhebung", "Exercice 1 – Mise en relief", [
    gap("C'est Paul ___ a gagné.", "qui", "c'est … qui."),
    gap("C'est demain ___ je pars.", "que", "c'est … que."),
    gap("Ce livre, je ___ ai lu. (ihn)", "l'", "l'ai lu."),
    gap("Ce ___ m'intéresse, c'est la musique.", "qui", "ce qui."),
    mc("*Peut-être* am Satzanfang kann …", ["Inversion auslösen", "nie stehen", "futur", "Imperativ"], 0, "Peut-être viendra-t-il."),
    mc("*À peine … que* =", ["kaum … da", "obwohl", "weil", "damit"], 0, "kaum … da."),
    ord(["Il", "est", "sympa", ",", "ton", "frère", "."], "Il est sympa , ton frère .", "Dislokation."),
    mat([["c'est … qui", "Subjekt hervorheben"], ["c'est … que", "Objekt/Zeit hervorheben"], ["à peine", "kaum"], ["sans doute", "wahrscheinlich"]])
  ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gc("Weder … noch … → Ni lui ___ elle. (ni)", "ni", "ni… ni."),
      gc("Offen gesagt. → À ___ dire. (vrai)", "vrai", "à vrai dire."),
      gc("Mit anderen Worten. → ___ dit. (Autrement)", "Autrement", "autrement dit."),
      mc("Was heißt *voire*?", ["ja sogar", "oder", "vielleicht"], 0, "voire = sogar."),
      mc("Welcher Satz ist höflicher?", ["C'est faux.", "Il me semble que ce n'est pas tout à fait exact.", "Non."], 1, "nuancé."),
      ord(["C'est", "difficile,", "voire", "impossible."], "C'est difficile, voire impossible.")
    ])
  ]
});
D.add({ id: "c1-schreiben", lv: "C1", t: ["Formelle Texte schreiben", "Rédiger des textes formels"], s: ["Beschwerde, Motivationsschreiben, Leserbrief, Zusammenfassung.", "Lettres, synthèses, résumés."], k: "schreiben brief beschwerde motivationsschreiben bewerbung leserbrief zusammenfassung synthese lettre de motivation",
  b: [
    D.story("Cher Monsieur le Maire", [
      ["L'idée vient de Karim : « Une boutique sans enseigne, **c'est comme un livre sans titre**. » Oratio **réfléchit**. Le règlement de la mairie est strict : il faut **déposer une demande écrite**, **joindre un plan** et **attendre** la réponse. Il soupire : « **Va pour la paperasse.** »", "Die Idee kommt von Karim: „Ein Laden ohne Schild ist wie ein Buch ohne Titel.“ Oratio überlegt. Die Vorschriften der Stadt sind streng: Man muss einen schriftlichen Antrag stellen, einen Plan beifügen und die Antwort abwarten. Er seufzt: „Dann also der Papierkram.“"],
      ["Oratio rédige une lettre officielle : « **Monsieur le Maire**, **j'ai l'honneur** de solliciter votre autorisation pour installer **une enseigne** devant ma boutique. **Je me permets** de vous rappeler que cette boutique contribue à la **vie du quartier**. **Dans l'attente** de votre réponse, **je vous prie d'agréer**, Monsieur le Maire, **l'expression de ma haute considération**. »", "Oratio verfasst einen offiziellen Brief: „Sehr geehrter Herr Bürgermeister, ich habe die Ehre, Ihre Genehmigung für ein Ladenschild vor meinem Geschäft zu erbitten. Ich erlaube mir, Sie daran zu erinnern, dass dieses Geschäft zum Viertelleben beiträgt. In Erwartung Ihrer Antwort verbleibe ich, Herr Bürgermeister, mit vorzüglicher Hochachtung.“"],
      ["Hugo, qui lit par-dessus l'épaule de son ami, **s'étonne** : « **Pourquoi tant de politesse ?** Ça sonne comme **un vieux livre**. – **C'est le style**, répond Oratio. **On ne s'adresse pas** à un maire comme à un voisin. » Karim ajoute : « **Un bon courrier**, c'est **clair, précis, courtois**. »", "Hugo, der seinem Freund über die Schulter liest, wundert sich: „Warum so viel Höflichkeit? Das klingt wie ein altes Buch.“ – „Das ist der Stil“, antwortet Oratio. „Man wendet sich an einen Bürgermeister nicht wie an einen Nachbarn.“ Karim fügt hinzu: „Ein guter Brief ist klar, präzise, höflich.“"],
      ["Lena relit : « Tu es **trop formel**. – Dans une lettre officielle, **on ne dit pas** « salut ». – **Peut-être**, mais **pense au lecteur** : il veut **comprendre vite**. » Oratio **raccourcit**. La version finale tient en dix lignes. **Le lendemain**, il **poste** la lettre. Trois jours plus tard, la réponse **arrive** : « **Autorisation accordée.** »", "Lena liest nach: „Du bist zu förmlich.“ – „In einem offiziellen Brief sagt man nicht ‚Hallo‘.“ – „Vielleicht, aber denk an den Leser: Er will schnell verstehen.“ Oratio kürzt. Die Endfassung umfasst zehn Zeilen. Am nächsten Tag gibt er den Brief auf. Drei Tage später kommt die Antwort: „Genehmigung erteilt.“"],
      ["Le samedi, un artisan **installe** l'enseigne : de grandes lettres noires sur fond blanc. Oratio **recule** de trois pas et **regarde**. Il y a un silence, puis un **cri de joie** de Hugo. Odile **essuie** une larme discrète. Lena murmure : « **Voilà** : tu es **officiellement** de Lyon. »", "Am Samstag montiert ein Handwerker das Schild: große schwarze Buchstaben auf weißem Grund. Oratio tritt drei Schritte zurück und betrachtet es. Es ist kurz still, dann ein Freudenschrei von Hugo. Odile wischt sich unauffällig eine Träne ab. Lena murmelt: „So: Du bist offiziell aus Lyon.“"]
    ], "→ L'enseigne est posée le samedi. Elle dit : « Oratio Réparations »."),
    h("Formelle Briefe und E-Mails"),
    tb(["Teil", "Formel"], [
      ["Absender, Datum, Ort", "Paris, le 3 novembre 2026"],
      ["Betreff", "Objet : réclamation concernant la commande n° 4521"],
      ["Anrede", "Madame, Monsieur, (wenn Name unbekannt)"],
      ["Einleitung", "Je me permets de vous écrire au sujet de … · Suite à notre entretien du …"],
      ["Hauptteil", "Je constate que … · Je vous serais reconnaissant(e) de bien vouloir …"],
      ["Schluss", "Dans l'attente de votre réponse, je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées."]
    ]),
    h("Motivationsschreiben (lettre de motivation)"),
    ul(["**Bezug:** *Votre annonce parue sur … a retenu toute mon attention.*", "**Profil:** *Titulaire d'un diplôme de …, j'ai acquis une expérience de … ans dans …*", "**Motivation:** *Votre entreprise, reconnue pour …, correspond à mon projet professionnel.*", "**Schluss:** *Je me tiens à votre disposition pour un entretien.*"]),
    h("Zusammenfassung (synthèse / résumé)"),
    ul(["Eigene Worte, **keine Zitate**, keine eigene Meinung", "Gleiche Reihenfolge der Ideen, Länge ca. ein Drittel", "Präsens, Konnektoren: *l'auteur affirme que, il en résulte que, en revanche*"]),
    warn("Im Französischen schließt ein Brief **nicht** mit „Mit freundlichen Grüßen“ wörtlich, sondern mit einer langen Höflichkeitsformel. Je höher der Rang des Adressaten, desto länger die Formel."),
    voc("Nützliche Verben", [["constater", "feststellen"], ["déplorer", "bedauern"], ["exiger", "verlangen"], ["solliciter", "ersuchen"], ["joindre", "beifügen"], ["certifier", "bescheinigen"], ["se prévaloir de", "sich berufen auf"], ["donner suite à", "weiterverfolgen"]]),
    D.krass([
      ["**Brief-Schlussformeln** sind hochformell: *Veuillez agréer, Monsieur, l'expression de mes salutations distinguées.* – In E-Mails reicht *Cordialement.*", "*Veuillez agréer…* (lettre) / *Cordialement* (e-mail)"],
      ["**Anrede ohne Name:** *Madame, Monsieur,* (Sehr geehrte Damen und Herren). **Mit Titel:** *Monsieur le Directeur,* – ohne *Herr* und ohne Nachnamen.", "*Madame, Monsieur,*"],
      ["**Datum und Ort** stehen **oben rechts**: *Lyon, le 12 mars 2026.* Im Betreff: *Objet : demande d'autorisation.*", "*Objet :* + *Lyon, le …*"]
    ]),
    D.tief(["Vertiefung: Schreiben", "Approfondissement : écrire"], [
      ["**Aufbau:** Absender → Datum → Adressat → *Objet* → Anrede → Haupttext (3 Absätze) → Schlussformel → Unterschrift.", "**Structure de la lettre**"],
      ["**Formeln:** *J'ai l'honneur de…* / *Je me permets de…* / *Je vous serais reconnaissant de bien vouloir…* / *Dans l'attente de votre réponse…*", "**Formules**"],
      ["**Stil:** Konditional für Höflichkeit (*Je souhaiterais…*), keine Abkürzungen, keine Umgangssprache, keine Ausrufezeichen.", "**Style**"],
      ["**E-Mail:** kürzer, aber mit *Bonjour,* und *Cordialement,* – ohne *Cher ami* bei Fremden.", "**E-mail**"]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Oratio écrit au maire.", true, "Monsieur le Maire."),
      tf("La lettre finale est très longue.", false, "Dix lignes."),
      tf("Le maire refuse.", false, "Autorisation accordée.")
    ]),
    xg("Übung 1 – Formelle Texte", "Exercice 1 – Textes formels", [
    gap("Dans l'___ de votre réponse… (Erwartung)", "attente", "attente."),
    gap("Je me ___ de vous écrire. (erlaube mir)", "permets", "je me permets."),
    gap("Je me ___ à votre disposition. (halte mich bereit)", "tiens", "je me tiens."),
    gap("Je vous serais ___ de bien vouloir… (dankbar)", "reconnaissant", "reconnaissant."),
    mc("Anrede ohne bekannten Namen:", ["Salut,", "Madame, Monsieur,", "Chers amis,", "Hé,"], 1, "Madame, Monsieur."),
    mc("In einer Zusammenfassung vermeidet man …", ["Konnektoren", "eigene Meinung", "Präsens", "Absätze"], 1, "keine eigene Meinung."),
    ord(["Je", "vous", "prie", "d'", "agréer", "mes", "salutations", "distinguées", "."], "Je vous prie d' agréer mes salutations distinguées .", "Schluss."),
    mat([["déplorer", "bedauern"], ["exiger", "verlangen"], ["joindre", "beifügen"], ["constater", "feststellen"]])
  ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gc("Sehr geehrte Damen und Herren. → Madame, ___ . (Monsieur)", "Monsieur", "Madame, Monsieur."),
      gc("Betreff. → ___ : demande. (Objet)", "Objet", "Objet :."),
      gc("Ich erlaube mir. → Je me ___ de… (permets)", "permets", "je me permets."),
      mc("Welcher Schluss passt in einen Brief an den Maire?", ["Bisous !", "Veuillez agréer mes salutations distinguées.", "À plus !"], 1, "formel."),
      mc("Wo steht das Datum?", ["oben rechts", "unten links", "in der Mitte"], 0, "oben rechts."),
      ord(["Veuillez", "agréer", "mes", "salutations", "distinguées."], "Veuillez agréer mes salutations distinguées.")
    ])
  ]
});
D.add({ id: "c1-kultur", lv: "C1", t: ["Kultur, Geschichte und Francophonie", "Culture et francophonie"], s: ["Frankreich, Belgien, Schweiz, Kanada, Afrika – Sprache und Unterschiede.", "Le monde francophone."], k: "kultur geschichte francophonie belgien schweiz kanada quebec afrika septante nonante akzent regionalismen",
  b: [
    D.story("La fête des Lumières", [
      ["Dès le matin, **la ville est en effervescence**. Sur les balcons, on installe des lumignons. Dans les rues, des **services de sécurité** posent des barrières. Oratio, **un peu perdu**, regarde les affiches. « **Qu'est-ce que ça veut dire**, *mapping vidéo* ? – **Des images projetées** sur les murs, dit Lena. **Tu vas voir.** »", "Schon am Morgen herrscht in der Stadt Aufregung. Auf den Balkonen werden Kerzen aufgestellt. In den Straßen stellen Sicherheitsdienste Absperrungen auf. Oratio, ein wenig verloren, betrachtet die Plakate. „Was heißt ‚Mapping vidéo‘?“ – „Bilder, die auf Mauern projiziert werden“, sagt Lena. „Du wirst sehen.“"],
      ["Le 8 décembre, Lyon **s'illumine** : c'est la **Fête des Lumières**. Chaque fenêtre porte des **lumignons**. Oratio, Lena et Odile **descendent** vers la Place des Terreaux, où des **projections** transforment les façades. « **Savais-tu** que cette fête **remonte** à 1852 ? demande Lena. **La statue** de la Vierge devait être inaugurée, mais la Saône **déborda**. On reporta au 8 décembre… »", "Am 8. Dezember erstrahlt Lyon: Es ist das Lichterfest. Jedes Fenster trägt Kerzen. Oratio, Lena und Odile gehen zum Place des Terreaux hinunter, wo Projektionen die Fassaden verwandeln. „Wusstest du, dass dieses Fest auf 1852 zurückgeht?“, fragt Lena. „Die Marienstatue sollte eingeweiht werden, aber die Saône trat über die Ufer. Man verschob auf den 8. Dezember …“"],
      ["Sur la place, la foule **afflue** : des familles, des couples, des touristes **venus du monde entier**. Un vieux monsieur **chante** une chanson de son enfance. Une petite fille **tend** une bougie à Oratio : « **Pour vous**, monsieur ! » Oratio **la prend** avec émotion : « **Merci**, mademoiselle. **Elle est magnifique.** »", "Auf dem Platz strömt die Menge zusammen: Familien, Paare, Touristen aus aller Welt. Ein alter Herr singt ein Lied aus seiner Kindheit. Ein kleines Mädchen reicht Oratio eine Kerze: „Für Sie, mein Herr!“ Oratio nimmt sie gerührt an: „Danke, Mademoiselle. Sie ist wunderschön.“"],
      ["« **Depuis**, chaque famille met **quatre bougies** à la fenêtre. » Oratio sort la sienne. Odile la lui **prend** : « Allume-la avec la flamme de Marcel. » Il **frotte** une allumette. La flamme **tremble**, puis **monte**. Sous la fenêtre, **la foule** crie. Oratio **sourit** : « Je crois que je suis **de la maison**. »", "„Seitdem stellt jede Familie vier Kerzen ins Fenster.“ Oratio holt seine hervor. Odile nimmt sie ihm ab: „Zünde sie mit der Flamme von Marcel an.“ Er reibt ein Streichholz an. Die Flamme zittert, dann steigt sie. Unter dem Fenster ruft die Menge. Oratio lächelt: „Ich glaube, ich gehöre zum Haus.“"],
      ["Vers minuit, **les projections s'éteignent** une à une. Les rues se vident, mais les fenêtres **restent allumées**. Oratio, Lena et Odile rentrent **sans se presser**. « **Je n'oublierai jamais** cette nuit », dit-il. Odile **sourit** dans l'obscurité : « **Alors, elle a rempli sa mission.** »", "Gegen Mitternacht erlöschen die Projektionen eine nach der anderen. Die Straßen leeren sich, aber die Fenster bleiben erleuchtet. Oratio, Lena und Odile gehen ohne Eile nach Hause. „Ich werde diese Nacht nie vergessen“, sagt er. Odile lächelt im Dunkeln: „Dann hat sie ihre Aufgabe erfüllt.“"]
    ], "→ La nuit descend. Les lumières de Lyon s'allument."),
    p("Französisch ist Amtssprache in über **25 Ländern**. Der Wortschatz weicht regional ab – das gehört zu C1."),
    tb(["Region", "Besonderheit", "Beispiel"], [
      ["Belgien, Schweiz", "septante (70), nonante (90); Schweiz: huitante (80)", "septante-cinq = 75"],
      ["Belgien", "„Wallonisch“: une fois = „mal“", "Tu viens une fois ?"],
      ["Schweiz", "déjeuner (Frühstück), dîner (Mittag), souper (Abend)", "On soupe à sept heures."],
      ["Québec", "magasiner (einkaufen), char (Auto), dépanneur (Kiosk), fin de semaine", "Je magasine en fin de semaine."],
      ["Québec", "« tu » sehr verbreitet; Anglizismen werden vermieden", "courriel (E-Mail), fin de semaine (Wochenende)"],
      ["Afrika (Westafrika)", "Lokale Wörter, oft mit « là »", "On se voit demain, là."]
    ]),
    h("Die Académie française und die Sprache"),
    p("Die **Académie française** (gegründet 1635) wacht über die Sprache, setzt aber nur Empfehlungen. Im Alltag gelten andere Regeln: *le week-end*, *le mail*, *un job* sind weit verbreitet, offiziell empfohlen werden *fin de semaine*, *courriel*, *emploi*."),
    h("Kulturelle Bezüge"),
    ul(["**Feste:** 14 juillet (Nationalfeiertag), la Chandeleur (Crêpes im Februar), le Beaujolais nouveau (November)", "**Essen:** drei Gänge, Käse vor dem Dessert; le déjeuner dauert oft lange", "**Höflichkeit:** *Bonjour* ist Pflicht beim Betreten eines Geschäfts", "**Literatur:** Hugo, Camus, Sartre, Proust, de Beauvoir, Leïla Slimani", "**Kino & Chanson:** Nouvelle Vague, Édith Piaf, Jacques Brel, Stromae"]),
    tip("Zum Üben von C1: hören (RFI, France Inter), lesen (Le Monde, TV5 Monde), schreiben (kurze Zusammenfassungen) und über Podcasts sprechen."),
    D.krass([
      ["**Lyon** hat zwei Beinamen: *la capitale de la gastronomie* und *la ville des Lumières*. Die **Brüder Lumière** erfanden hier 1895 das Kino – der erste Film hieß *La Sortie de l'usine Lumière*.", "*Lyon* : capitale du cinéma (1895)"],
      ["**Das Lichterfest** begann 1852 als religiöse Prozession. Heute besuchen es **zwei bis drei Millionen** Menschen – eine der größten Stadtfeiern Europas.", "*Fête des Lumières* : 8 décembre depuis 1852"],
      ["**Traboules** (von *trans-ambulare*, „durchgehen“) sind die verborgenen Durchgänge in Lyon, die zum **UNESCO-Welterbe** gehören. Sie dienten den Seidenwebern und später dem Widerstand.", "*traboules* : UNESCO"]
    ]),
    D.tief(["Vertiefung: Kultur und Gesellschaft", "Approfondissement : culture et société"], [
      ["**Festtage:** *Noël, le Nouvel An (jour de l'An), le 14 juillet (Fête nationale), Pâques, la Toussaint, la Chandeleur (crêpes!).*", "**Fêtes**"],
      ["**Essen:** *la baguette, le fromage (über 1000 Sorten), le vin, le repas gastronomique (UNESCO-Kulturerbe)*. Mittagessen dauert oft 1–2 Stunden.", "**Repas**"],
      ["**Bildung:** *l'école maternelle (ab 3), le lycée, le baccalauréat (bac) – das Abitur.* Das Bac wird mit Noten von 0–20 bewertet.", "**École**"],
      ["**Zusammenleben:** *la laïcité* (Trennung von Kirche und Staat), *la Sécurité sociale*, *les 35 heures* – drei Begriffe, die man kennen sollte.", "**Société**"]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("La Fête des Lumières a lieu le 8 décembre.", true, "Le 8 décembre."),
      tf("Chaque famille met dix bougies.", false, "Quatre bougies."),
      tf("Oratio se sent étranger.", false, "Il se sent de la maison.")
    ]),
    xg("Übung 1 – Francophonie", "Exercice 1 – Francophonie", [
    mc("In Belgien sagt man für 70 …", ["soixante-dix", "septante", "huitante", "nonante"], 1, "septante."),
    mc("*Magasiner* in Québec =", ["einkaufen", "Magazin lesen", "lagern", "Shopping verbieten"], 0, "einkaufen."),
    mc("*Courriel* =", ["Kurier", "E-Mail", "Brief", "SMS"], 1, "E-Mail."),
    mc("In der Schweiz bedeutet *souper* …", ["Frühstück", "Mittagessen", "Abendessen", "Suppe"], 2, "Abendessen."),
    gap("Der Nationalfeiertag ist am 14 ___ .", "juillet", "juillet."),
    gap("Die ___ française wacht über die Sprache.", "Académie", "Académie."),
    ord(["Je", "magasine", "en", "fin", "de", "semaine", "."], "Je magasine en fin de semaine .", "Québécois."),
    mat([["nonante", "90 (Belgien/Schweiz)"], ["le courriel", "E-Mail (Québec)"], ["le char", "Auto (Québec)"], ["huitante", "80 (Schweiz)"]])
  ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gc("Das Abitur. → Le ___ . (bac)", "bac", "le bac."),
      gc("Lichterfest. → La Fête des ___ . (Lumières)", "Lumières", "Lumières."),
      gc("Trennung Kirche/Staat. → La ___ . (laïcité)", "laïcité", "laïcité."),
      mc("Wer erfand 1895 das Kino in Lyon?", ["Les frères Lumière", "Les frères Grimm", "Louis Pasteur"], 0, "Lumière."),
      mc("Wann ist der französische Nationalfeiertag?", ["1er mai", "14 juillet", "25 décembre"], 1, "14 juillet."),
      ord(["Lyon", "s'illumine", "le", "8", "décembre."], "Lyon s'illumine le 8 décembre.")
    ])
  ]
});
D.add({ id: "c1-hoeren", lv: "C1", t: ["Hören und Sprechen: Strategien", "Comprendre et parler"], s: ["Schnelle Sprache verstehen, Liaison, Verschlucken, freies Sprechen.", "Écouter le français réel."], k: "hoeren sprechen strategien liaison elision verschlucken schnelle sprache chute du e podcast aussprache",
  b: [
    D.story("Écoute bien", [
      ["La veille de Noël, la neige tombe sur Lyon. La boutique est fermée, la rue **est silencieuse**. Oratio a installé la radio de Marcel **sur la table basse**, près du sapin. Il a allumé une bougie. Lena, Odile, Hugo, Karim et Étienne **forment un demi-cercle** autour de lui.", "An Heiligabend fällt Schnee auf Lyon. Der Laden ist geschlossen, die Straße ist still. Oratio hat das Radio von Marcel auf den Couchtisch gestellt, neben den Tannenbaum. Er hat eine Kerze angezündet. Lena, Odile, Hugo, Karim und Étienne bilden einen Halbkreis um ihn."],
      ["Le 24 décembre, Oratio écoute la **radio de Marcel**. Elle fait **un petit bruit**, puis la voix du début revient : « **Vous qui m'écoutez**, vous avez trouvé le dernier secret. La radio n'a jamais eu de condensateur magique. Elle a **un cœur** : celui de **ceux qui la réparent**. » Oratio **ferme les yeux**. Il comprend : le « secret », c'est **l'attention**.", "Am 24. Dezember hört Oratio Marcels Radio. Es knistert leise, dann kehrt die Stimme vom Anfang zurück: „Ihr, die ihr mich hört, habt das letzte Geheimnis gefunden. Das Radio hatte nie einen magischen Kondensator. Es hat ein Herz: das derer, die es reparieren.“ Oratio schließt die Augen. Er versteht: Das ‚Geheimnis‘ ist die Aufmerksamkeit."],
      ["Pendant que la voix parle, personne ne **bouge**. Dehors, la neige **tombe** sans bruit. Étienne **serre** les poings, Hugo **retient** son souffle. Odile **ferme** les yeux et sourit, comme si elle écoutait une très vieille chanson.", "Während die Stimme spricht, rührt sich niemand. Draußen fällt der Schnee lautlos. Étienne ballt die Fäuste, Hugo hält den Atem an. Odile schließt die Augen und lächelt, als hörte sie ein sehr altes Lied."],
      ["« **Quand on écoute vraiment**, dit la voix, **on entend** plus que des mots. **Écoutez** le silence entre deux phrases. **Écoutez** celui qui parle moins fort que les autres. **Et si vous réparez** un jour quelque chose de cassé, **faites-le** pour la personne qui viendra après vous. » La voix se tait. **Oratio** reste longtemps immobile. **Lena** lui prend la main.", "„Wenn man wirklich zuhört“, sagt die Stimme, „hört man mehr als Worte. Hört auf die Stille zwischen zwei Sätzen. Hört auf den, der leiser spricht als die anderen. Und wenn ihr eines Tages etwas Zerbrochenes repariert, tut es für die Person, die nach euch kommt.“ Die Stimme verstummt. Oratio bleibt lange reglos. Lena nimmt seine Hand."],
      ["Quand la voix s'éteint, Étienne **brise** le silence : « **Mon grand-père** aurait aimé ce moment. » Odile **pose** sa main sur la sienne : « Il est là, je crois. » Plus tard, Oratio **écrit** une lettre et la **glisse** dans le cahier de Marcel, à côté de la première page : « **Pour la personne qui comprendra** : j'ai compris. » Au pied du sapin, Lena lui **tend** un petit paquet : une clé, **toute neuve**. « **La boutique est à nous**, dit-elle. Pour de bon. »", "Als die Stimme verklingt, bricht Étienne das Schweigen: „Mein Großvater hätte diesen Moment geliebt.“ Odile legt ihre Hand auf seine: „Er ist da, glaube ich.“ Später schreibt Oratio einen Brief und schiebt ihn in Marcels Heft, neben die erste Seite: „Für die Person, die verstehen wird: Ich habe verstanden.“ Am Fuß des Tannenbaums reicht Lena ihm ein kleines Päckchen: ein Schlüssel, ganz neu. „Der Laden gehört uns“, sagt sie. „Für immer.“"]
    ], "→ Dehors, les cloches sonnent minuit. Fin de l'histoire — pour l'instant."),
    p("Gesprochenes Französisch klingt anders als geschriebenes. Diese Muster begegnen dir ständig:"),
    tb(["Geschrieben", "Gesprochen", "Hinweis"], [
      ["je ne sais pas", "[ʃɛpa] / « chais pas »", "je + s → ch"],
      ["il y a", "[ja]", "« y a pas de souci »"],
      ["tu es", "[tɛ] / « t'es »", "Elision"],
      ["je suis", "[ʃɥi] / « j'suis »", "Verschmelzung"],
      ["ce n'est pas", "« c'est pas »", "ne fällt weg"],
      ["petit", "[pti]", "e muet fällt weg"],
      ["quelque chose", "« quèque chose »", "Verkürzung"]
    ]),
    h("Strategien zum Hörverstehen"),
    ul(["**Vorab** Thema und Schlüsselwörter erraten", "**Kerninhalte** zuerst, nicht jedes Wort verstehen wollen", "**Wiederholen** mit Untertiteln (Französisch!) und Schattensprechen (Shadowing)", "**Podcasts** mit Transkript: *Journal en français facile*, *InnerFrench*, *Radio France*", "**Notizen** machen: Schlüsselwörter, Zahlen, Namen"]),
    h("Frei sprechen"),
    voc("Zeit gewinnen", [["Alors…", "Also…"], ["Comment dire…", "Wie soll ich sagen…"], ["Euh, voyons…", "Mal sehen…"], ["Si je comprends bien…", "Wenn ich richtig verstehe…"], ["En d'autres termes…", "Mit anderen Worten…"], ["Ce que je veux dire, c'est que…", "Was ich sagen will, ist, dass…"], ["Autrement dit…", "Anders gesagt…"]]),
    tip("Wenn dir ein Wort fehlt: **umschreiben** (*c'est un truc qui sert à … · c'est le contraire de …*). Das zeigt C1-Niveau mehr als Schweigen."),
    D.krass([
      ["**Hörverstehen** ist im Französischen schwerer als Lesen: Wörter **verschmelzen** (*liaison, enchaînement, élision*): *les amis* [lezami], *il y a* [ilja] → fast wie ein Wort.", "*liaison, enchaînement, élision*"],
      ["**Muttersprachler** lassen Silben aus: *je ne sais pas* → *chais pas*, *tu es* → *t'es*, *il y a* → *y a*. Wer das weiß, versteht Filme besser.", "*chais pas, t'es, y a*"],
      ["**Tipp:** Hör ein Lied oder einen Podcast **dreimal**: einmal für das Thema, einmal für Schlüsselwörter, einmal für Details.", "3 écoutes : thème, mots-clés, détails."]
    ]),
    D.tief(["Vertiefung: Hören", "Approfondissement : compréhension orale"], [
      ["**Strategien:** vor dem Hören *Thema und Fragen lesen*, beim Hören *Notizen machen* (Zahlen, Namen, Zeiten), nach dem Hören *Antworten prüfen*.", "**Stratégies**"],
      ["**Tempo:** Franzosen sprechen **schnell**: 250–300 Silben pro Minute. Im Training Podcasts bei **0,75×** beginnen.", "**Débit rapide**"],
      ["**Hilfreiche Quellen:** *RFI Journal en français facile*, *TV5Monde*, *Arte*, *Podcast Français Authentique*.", "**Sources utiles**"],
      ["**Untertitel:** zuerst französisch (nicht deutsch!), dann ohne – so trainiert man Ohr und Schrift zusammen.", "**Sous-titres**"]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Le secret de la radio est un condensateur magique.", false, "Elle n'a jamais eu de condensateur magique."),
      tf("Oratio comprend que le secret est l'attention.", true, "Le secret, c'est l'attention."),
      tf("Lena prend la main d'Oratio.", true, "Lena lui prend la main.")
    ]),
    xg("Übung 1 – Hören", "Exercice 1 – Écouter", [
    mc("Wie klingt *je ne sais pas* oft?", ["chais pas", "jénésapa", "je sais pas bien", "sé"], 0, "chais pas."),
    mc("*Autrement dit* =", ["anders gesagt", "nie wieder", "sonst nichts", "wie auch immer"], 0, "anders gesagt."),
    mc("Zeit gewinnen:", ["Comment dire…", "Au revoir", "Bonne nuit", "Voilà"], 0, "comment dire."),
    gap("Si je ___ bien… (verstehe)", "comprends", "comprends."),
    gap("En d'autres ___ … (Worten)", "termes", "termes."),
    gap("Ce que je veux ___ , c'est que… (sagen)", "dire", "dire."),
    ord(["Autrement", "dit", ",", "il", "faut", "recommencer", "."], "Autrement dit , il faut recommencer .", "Umformulieren."),
    mat([["chais pas", "weiß nicht"], ["y a", "es gibt"], ["t'es", "du bist"], ["j'suis", "ich bin"]])
  ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gc("Je ne sais pas → ___ pas. (chais)", "chais", "chais pas."),
      gc("Il y a → ___ a. (y)", "y", "y a."),
      gc("Du bist → ___ . (t'es)", "t'es", "t'es."),
      mc("Was heißt *liaison*?", ["Bindung eines Endkonsonanten an den nächsten Vokal", "Lied", "Zeitung"], 0, "liaison."),
      mc("Wie oft sollte man einen Text hören?", ["einmal", "dreimal mit verschiedenem Ziel", "nie"], 1, "3 écoutes."),
      ord(["Le", "secret,", "c'est", "l'attention."], "Le secret, c'est l'attention.")
    ])
  ]
});
})();
