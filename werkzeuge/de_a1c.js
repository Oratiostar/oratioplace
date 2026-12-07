// Deutschkurs A1 – Teil 3 (zusätzliche Alltags-Kapitel, kostenlos)
(function(){
var D = DE, p = D.p, h = D.h, tip = D.tip, warn = D.warn, ul = D.ul, tb = D.tb, ex = D.ex, voc = D.voc, dlg = D.dlg, mc = D.mc, gap = D.gap, ord = D.ord, mat = D.mat, xg = D.xg, story = D.story, gl = D.gl, tf = D.tf, gc = D.gc, gn = D.gn;

D.add({ id: "a1-weg", lv: "A1", t: ["Der Weg: S-Bahn, U-Bahn und Wegbeschreibung", "Le chemin : S-Bahn, métro et indications"], s: ["Fahrkarte kaufen, einsteigen, nach dem Weg fragen und den Weg erklären.", "Acheter un billet, monter, demander et expliquer le chemin."], k: "weg wegbeschreibung links rechts geradeaus bahnhof s-bahn u-bahn bus fahrkarte ticket haltestelle umsteigen entwerten mvv chemin métro billet arrêt",
  b: [
    p("**Ziel dieses Kapitels:** Du fragst nach dem Weg, verstehst eine Wegbeschreibung und kaufst eine Fahrkarte. Zuerst fährt Oratio allein zum Marienplatz.", "**Objectif de ce chapitre :** tu demandes ton chemin, comprends une indication et achètes un billet. D'abord Oratio va seul à la Marienplatz."),
    story("Allein zum Marienplatz", [
      ["Am Samstag möchte Oratio Tom am Marienplatz treffen. Zum ersten Mal fährt er allein mit der S-Bahn. Am Automaten am Bahnhof drückt er auf „Einzelfahrt“ und zahlt **drei Euro fünfzig**. Er hat Angst, dass er etwas falsch macht, und fragt eine ältere Frau neben sich: „Entschuldigung, muss ich die Fahrkarte **entwerten**?“ – „Bei der S-Bahn nicht, die Karte ist schon gestempelt“, sagt sie freundlich. „Aber im Bus müssen Sie es machen.“", "Samedi, Oratio veut retrouver Tom à la Marienplatz. Pour la première fois, il prend seul le S-Bahn. Au distributeur de la gare, il appuie sur « Einzelfahrt » et paie **trois euros cinquante**. Il a peur de faire une erreur et demande à une dame âgée à côté de lui : « Excusez-moi, dois-je **composter** le billet ? » – « Pas dans le S-Bahn, le billet est déjà tamponné, dit-elle aimablement. Mais dans le bus, il faut le faire. »"],
      ["Die S-Bahn kommt pünktlich. Oratio steigt ein, setzt sich ans Fenster und liest die Stationen auf dem Bildschirm: „**Nächster Halt: Marienplatz.**“ Er steigt aus und steht auf einem großen Bahnsteig mit vielen Treppen. Wo ist der Ausgang? Er fragt einen jungen Mann: „Entschuldigung, wie komme ich zum **Rathaus**?“ – „Gehen Sie **die Treppe hoch**, dann **links**. Das Rathaus ist **gleich da**, Sie sehen es sofort.“ – „Vielen Dank!“ – „Gern geschehen!“", "Le S-Bahn arrive à l'heure. Oratio monte, s'assoit près de la fenêtre et lit les stations sur l'écran : « **Prochain arrêt : Marienplatz.** » Il descend et se retrouve sur un grand quai avec beaucoup d'escaliers. Où est la sortie ? Il demande à un jeune homme : « Excusez-moi, comment aller à l'**hôtel de ville** ? » – « Montez **l'escalier**, puis **à gauche**. L'hôtel de ville est **tout de suite là**, vous le verrez immédiatement. » – « Merci beaucoup ! » – « Je vous en prie ! »"],
      ["Oben auf dem Platz steht Tom und winkt. „Du bist pünktlich! Wie war die Fahrt?“ – „Gut. Und die Münchner sind sehr nett“, sagt Oratio. „Ich habe zweimal gefragt, und beide haben mir geholfen.“ Tom lacht. „Das ist ein Gerücht, dass wir unfreundlich sind. Wir sind nur **ehrlich**.“ Gemeinsam gehen sie **geradeaus** zum Viktualienmarkt, dann **rechts** in eine kleine Straße. „Und jetzt“, sagt Tom, „gibt es die beste Leberkässemmel der Stadt.“", "En haut, sur la place, Tom est là et fait signe. « Tu es à l'heure ! Comment était le trajet ? » – « Bien. Et les Munichois sont très gentils, dit Oratio. J'ai demandé deux fois, et les deux m'ont aidé. » Tom rit. « C'est une rumeur que nous sommes peu aimables. Nous sommes seulement **honnêtes**. » Ensemble, ils vont **tout droit** jusqu'au Viktualienmarkt, puis **à droite** dans une petite rue. « Et maintenant, dit Tom, il y a le meilleur pain à la viande de la ville. »"]
    ], "→ Am Nachmittag zeigt Tom Oratio, wie man in München in fünf Minuten alles sieht – und in fünf Stunden nichts."),
    voc("Verkehr", [["die S-Bahn / die U-Bahn", "le RER / le métro"], ["die Straßenbahn / der Bus", "le tram / le bus"], ["der Bahnhof / die Haltestelle", "la gare / l'arrêt"], ["das Gleis / der Bahnsteig", "la voie / le quai"], ["die Fahrkarte / das Ticket", "le billet / le ticket"], ["entwerten / einsteigen / aussteigen", "composter / monter / descendre"], ["umsteigen", "changer"], ["der Fahrplan / die Abfahrt / die Ankunft", "l'horaire / le départ / l'arrivée"], ["das Fahrrad / zu Fuß", "le vélo / à pied"], ["die Verspätung", "le retard"]]),
    voc("Wegbeschreibung", [["links / rechts / geradeaus", "à gauche / à droite / tout droit"], ["die erste / zweite Straße", "la première / deuxième rue"], ["an der Ampel / an der Kreuzung", "au feu / au carrefour"], ["über die Brücke", "par le pont"], ["bis zum / bis zur", "jusqu'au / jusqu'à la"], ["gegenüber von", "en face de"], ["neben / hinter / vor", "à côté de / derrière / devant"], ["Wie komme ich zum / zur …?", "Comment aller à … ?"], ["Wo ist …?", "Où est … ?"], ["weit / nah", "loin / proche"]]),
    tb(["Frage", "Antwort"], [["Wie komme ich zum Bahnhof?", "Gehen Sie geradeaus und dann links."], ["Wo ist die Haltestelle?", "Dort, gegenüber von der Bank."], ["Ist es weit?", "Nein, nur fünf Minuten zu Fuß."], ["Welche Linie fährt zum Marienplatz?", "Die S1 oder S8."], ["Wo muss ich umsteigen?", "Am Hauptbahnhof."], ["Was kostet eine Einzelfahrt?", "Drei Euro fünfzig."]]),
    dlg("Nach dem Weg fragen", [["Oratio", "Entschuldigung, wie komme ich zum Viktualienmarkt?", "Excusez-moi, comment aller au Viktualienmarkt ?"], ["Passantin", "Gehen Sie hier geradeaus bis zur Ampel. Dann links.", "Allez tout droit jusqu'au feu. Puis à gauche."], ["Oratio", "Ist es weit?", "C'est loin ?"], ["Passantin", "Nein, nur zehn Minuten zu Fuß.", "Non, seulement dix minutes à pied."], ["Oratio", "Vielen Dank!", "Merci beaucoup !"], ["Passantin", "Gern geschehen!", "Avec plaisir !"]]),
    D.krass([
      ["In München gibt es einen **Verkehrsverbund (MVV)**: Mit einer Karte fährst du S-Bahn, U-Bahn, Tram und Bus. Die **Streifenkarte** und die **Tageskarte** sind günstig, wenn man viel fährt. Im Bus muss man **entwerten**; bei S-Bahn und U-Bahn oft schon am Automaten.", "À Munich il y a un **réseau tarifaire (MVV)** : un seul billet pour S-Bahn, métro, tram et bus. Dans le bus, il faut composter."],
      ["**Schwarzfahren** (ohne gültige Fahrkarte fahren) kostet in Deutschland **sechzig Euro**. Kontrolleure tragen Zivilkleidung und zeigen einen Ausweis. Man hört: „Fahrkarten bitte!“ – Karte zeigen, danke sagen.", "**Prendre le train sans billet** coûte 60 euros d'amende. Les contrôleurs sont en civil et montrent une carte."],
      ["Deutsche gehen oft **zu Fuß** oder fahren **Rad**. Auf vielen Straßen gibt es einen **Radweg**: Geh nicht darauf – ein Fahrradfahrer klingelt laut!", "Les Allemands marchent ou font du **vélo**. Ne marche pas sur la **piste cyclable** !"]
    ]),
    D.tief(["Vertiefung: Befehl und Präpositionen mit Dativ", "Approfondissement : impératif et prépositions + datif"], [
      ["**Wegbeschreibung = Imperativ (Sie):** „**Gehen Sie** geradeaus.“ „**Biegen Sie** links **ab**.“ „**Nehmen Sie** die zweite Straße rechts.“ „**Fahren Sie** mit der U3.“", "**Impératif (Sie)** : Gehen Sie…, biegen Sie … ab."],
      ["**Mit Dativ:** „**mit dem** Bus“, „**mit der** S-Bahn“, „**zu Fuß**“, „**vom** Bahnhof“, „**zum** Marienplatz“ (= zu dem), „**zur** Haltestelle“ (= zu der), „**bei der** Ampel“.", "**Avec le datif** : mit dem Bus, zum, zur, bei der."],
      ["**Zeit angeben:** „Wie lange dauert das?“ – „Zehn Minuten.“ „Der Zug fährt **um** 8.15 Uhr **ab**.“ „Er kommt **um** 9 Uhr **an**.“ (trennbare Verben: **ab**fahren, **an**kommen, **ein**steigen, **aus**steigen, **um**steigen)", "**Verbes séparables** : abfahren, ankommen, einsteigen."],
      ["**Höflich fragen:** „Entschuldigung, wie komme ich …?“ – „Können Sie mir bitte helfen?“ – „Wissen Sie, wo …?“ Nach „Wissen Sie“ steht das Verb **am Ende**: „Wissen Sie, wo der Bahnhof **ist**?“", "**Question polie** : après « Wissen Sie, » → verbe à la fin."]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Oratio fährt mit der S-Bahn zum Marienplatz.", true, "Ja."),
      tf("Er muss die Fahrkarte im Bus nicht entwerten.", false, "Falsch: Im Bus muss man **entwerten**."),
      tf("Tom wartet am Marienplatz.", true, "Ja.")
    ]),
    xg("Weg und Verkehr", "Chemin et transport", [
      mc("Wie fragt man nach dem Weg?", ["Wie komme ich zum Bahnhof?", "Wie heißt du?", "Wie alt sind Sie?", "Was kostet das?"], 0, "Wie komme ich zum …?"),
      mc("„Gehen Sie geradeaus“ bedeutet …", ["tout droit", "à gauche", "à droite", "derrière"], 0, "geradeaus = tout droit."),
      mc("Was macht man im Bus mit der Fahrkarte?", ["entwerten", "wegwerfen", "kaufen", "waschen"], 0, "Entwerten."),
      mc("Welcher Artikel? Ich fahre mit ___ Bus.", ["dem", "den", "der", "das"], 0, "mit + Dativ: dem."),
      gap("Ich fahre mit ___ S-Bahn. (der/dem)", "der", "die S-Bahn → mit der."),
      gn("Gehen Sie ___ bis zur Ampel. (tout droit)", "geradeaus", "geradeaus."),
      gap("Der Zug fährt um 8 Uhr ___ . (ab)", "ab", "abfahren."),
      gn("Ich gehe zu ___ Bahnhof. (zu + dem, ein Wort)", "zum", "zum = zu dem."),
      ord(["Wie", "komme", "ich", "zum", "Bahnhof", "?"], "Wie komme ich zum Bahnhof ?"),
      mat([["links", ["nicht rechts", "à gauche"]], ["geradeaus", ["nicht abbiegen", "tout droit"]], ["die Haltestelle", ["Bus oder Tram", "arrêt"]], ["die Fahrkarte", ["Ticket", "billet"]], ["umsteigen", ["die Linie wechseln", "changer"]]])
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      mc("Welcher Satz ist richtig?", ["Wissen Sie, wo der Bahnhof ist?", "Wissen Sie, wo ist der Bahnhof?", "Wissen Sie wo der ist Bahnhof?", "Wissen Sie ist wo der Bahnhof?"], 0, "Nebensatz: Verb am Ende."),
      mc("Wie viel kostet Schwarzfahren ungefähr?", ["60 Euro", "6 Euro", "6000 Euro", "nichts"], 0, "60 Euro."),
      mc("Welches Verb ist trennbar?", ["aussteigen", "besuchen", "verstehen", "gehören"], 0, "aus|steigen."),
      mc("„Die Ampel ist rot.“ Was tun Fußgänger?", ["warten", "laufen", "singen", "sich setzen"], 0, "Bei Rot wartet man."),
      ord(["Biegen", "Sie", "an", "der", "Ampel", "links", "ab", "."], "Biegen Sie an der Ampel links ab .")
    ])
  ] });

D.add({ id: "a1-koerper", lv: "A1", t: ["Der Körper und beim Arzt", "Le corps et chez le médecin"], s: ["Körperteile, Schmerzen, Krankheiten und der Besuch beim Arzt – die wichtigsten Sätze.", "Parties du corps, douleurs, maladies et visite chez le médecin."], k: "körper kopf arm bein hand fuß bauch rücken schmerzen weh tun krank fieber husten arzt apotheke termin gesund corps tête douleur médecin maladie",
  b: [
    p("**Ziel dieses Kapitels:** Du nennst Körperteile, sagst, was wehtut, und kannst einen Arzttermin machen. Zuerst bekommt Oratio eine Erkältung.", "**Objectif de ce chapitre :** tu nommes les parties du corps, dis ce qui fait mal et prends rendez-vous chez le médecin. D'abord Oratio attrape un rhume."),
    story("Oratio ist krank", [
      ["Am Montagmorgen wacht Oratio mit Halsschmerzen auf. Sein **Kopf** tut weh, die **Nase** ist zu, und der **Hals** brennt. Er misst Fieber: **achtunddreißig Grad**. „Ich bin krank“, sagt er laut zu sich. Er ruft in der Arztpraxis an: „Guten Morgen, ich möchte **einen Termin**. Ich habe Kopfschmerzen und Halsschmerzen.“ – „Können Sie heute um elf Uhr kommen?“ – „Ja, gern. Vielen Dank!“", "Lundi matin, Oratio se réveille avec mal à la gorge. Sa **tête** lui fait mal, le **nez** est bouché et la **gorge** brûle. Il prend sa température : **trente-huit degrés**. « Je suis malade », se dit-il à voix haute. Il appelle le cabinet médical : « Bonjour, je voudrais **un rendez-vous**. J'ai mal à la tête et mal à la gorge. » – « Pouvez-vous venir aujourd'hui à onze heures ? » – « Oui, volontiers. Merci beaucoup ! »"],
      ["In der Praxis sitzen drei Leute im Wartezimmer. Oratio gibt seine **Versichertenkarte** ab. Nach zwanzig Minuten ruft die Arzthelferin: „Herr Koevi, bitte.“ Der Arzt, Doktor Weber, fragt: „Was fehlt Ihnen?“ – „Ich habe **Halsschmerzen** und **Husten**. Und mir ist **heiß und kalt**.“ Der Arzt schaut in den Hals, hört die Lunge ab und sagt: „Sie haben eine **Erkältung**. Das ist nichts Schlimmes. Trinken Sie viel Tee und bleiben Sie drei Tage zu Hause.“", "Dans le cabinet, trois personnes sont dans la salle d'attente. Oratio remet sa **carte d'assuré**. Après vingt minutes, l'assistante appelle : « M. Koevi, s'il vous plaît. » Le médecin, le docteur Weber, demande : « Qu'est-ce qui ne va pas ? » – « J'ai **mal à la gorge** et de la **toux**. Et j'ai **chaud et froid**. » Le médecin regarde la gorge, écoute les poumons et dit : « Vous avez un **rhume**. Ce n'est rien de grave. Buvez beaucoup de thé et restez trois jours chez vous. »"],
      ["In der Apotheke gibt Oratio das Rezept ab. Die Apothekerin reicht ihm eine Packung: „Nehmen Sie dreimal täglich eine Tablette, nach dem Essen.“ Zu Hause kocht Frau Schäfer ihm einen Tee und bringt ihn zur Tür. „**Gute Besserung**, Herr Koevi!“ – „Danke schön, Frau Schäfer.“ Abends schreibt Lina eine Nachricht: „Wie geht es dir? Brauchst du etwas?“ Er antwortet: „**Mir geht es schon besser.** Danke!“ Er lächelt und schläft ein.", "À la pharmacie, Oratio remet l'ordonnance. La pharmacienne lui tend une boîte : « Prenez un comprimé trois fois par jour, après le repas. » À la maison, Mme Schäfer lui prépare un thé et l'apporte à la porte. « **Bon rétablissement**, M. Koevi ! » – « Merci beaucoup, Mme Schäfer. » Le soir, Lina écrit un message : « Comment vas-tu ? As-tu besoin de quelque chose ? » Il répond : « **Je vais déjà mieux.** Merci ! » Il sourit et s'endort."]
    ], "→ Nach drei Tagen ist Oratio wieder gesund – und Frau Schäfer hat ihm noch einen Tee vor die Tür gestellt."),
    voc("Der Körper", [["der Kopf / das Gesicht", "la tête / le visage"], ["das Auge / das Ohr / die Nase / der Mund", "l'œil / l'oreille / le nez / la bouche"], ["der Hals / die Schulter", "le cou-gorge / l'épaule"], ["der Arm / die Hand / der Finger", "le bras / la main / le doigt"], ["der Bauch / der Rücken", "le ventre / le dos"], ["das Bein / das Knie / der Fuß", "la jambe / le genou / le pied"], ["das Herz / die Haut", "le cœur / la peau"], ["der Zahn / die Zähne", "la dent / les dents"]]),
    voc("Krank sein", [["Mir tut der Kopf weh.", "J'ai mal à la tête."], ["Ich habe Kopfschmerzen / Bauchschmerzen.", "J'ai mal à la tête / au ventre."], ["Ich habe Fieber / Husten / Schnupfen.", "J'ai de la fièvre / de la toux / le nez qui coule."], ["Mir ist schlecht. / Mir ist kalt.", "J'ai mal au cœur. / J'ai froid."], ["Ich bin krank / gesund.", "Je suis malade / en bonne santé."], ["die Erkältung / die Grippe", "le rhume / la grippe"], ["der Arzt / die Ärztin", "le médecin"], ["die Tablette / das Rezept", "le comprimé / l'ordonnance"]]),
    tb(["Wer?", "Wo tut es weh?", "Satz"], [["ich", "Kopf", "Mir tut der Kopf weh."], ["du", "Bauch", "Tut dir der Bauch weh?"], ["er / sie", "Hand", "Ihm / Ihr tut die Hand weh."], ["wir", "Füße", "Uns tun die Füße weh."], ["ihr", "Beine", "Euch tun die Beine weh."], ["Sie (höflich)", "Rücken", "Tut Ihnen der Rücken weh?"]], "Mit Dativ: mir, dir, ihm/ihr, uns, euch, Ihnen."),
    dlg("Beim Arzt", [["Arzt", "Guten Tag. Was fehlt Ihnen?", "Bonjour. Qu'est-ce qui ne va pas ?"], ["Patient", "Ich habe Kopfschmerzen und Husten.", "J'ai mal à la tête et de la toux."], ["Arzt", "Seit wann?", "Depuis quand ?"], ["Patient", "Seit gestern.", "Depuis hier."], ["Arzt", "Sie haben eine Erkältung. Trinken Sie viel und ruhen Sie sich aus.", "Vous avez un rhume. Buvez beaucoup et reposez-vous."], ["Patient", "Danke, Herr Doktor.", "Merci, docteur."]]),
    D.krass([
      ["In Deutschland geht man zuerst zum **Hausarzt**. Er schreibt dich krank und schickt dich bei Bedarf zum **Facharzt** (Augen, Ohren, Haut). Ohne Termin geht es oft nicht: **Anrufen und fragen**, ob du heute kommen kannst.", "En Allemagne, on va d'abord chez le **médecin généraliste**. Il t'envoie chez le spécialiste si besoin."],
      ["Die **Versichertenkarte** (Krankenkassenkarte) bringst du **immer** mit. Ohne Karte kann der Arzt dich nicht behandeln oder schickt dir eine Rechnung. Fast alle Leute in Deutschland sind **krankenversichert** – das ist Pflicht.", "Apporte toujours la **carte d'assuré**. L'assurance maladie est obligatoire."],
      ["**Notfall:** Telefonnummer **112** (Feuerwehr und Krankenwagen). Nachts und am Wochenende: **116 117** (ärztlicher Bereitschaftsdienst). Apotheken haben **Notdienst**: Das steht an der Tür.", "**Urgence** : 112 ; nuit et week-end : 116 117."]
    ]),
    D.tief(["Vertiefung: Dativ mit Körperteilen, Ratschläge", "Approfondissement : datif, conseils"], [
      ["**„weh tun“ mit Dativ:** „Mir **tut** der Kopf **weh**.“ – „Mir **tun** die Füße **weh**.“ Singular: tut, Plural: tun. Der Körperteil ist das Subjekt, **mir/dir/ihm/ihr** der Dativ.", "**weh tun** + datif : le sujet est la partie du corps."],
      ["**Ratschläge:** „Trinken **Sie** viel Tee.“ „**Bleib** im Bett!“ „Du **sollst** viel schlafen.“ „Nehmen Sie die Tablette **nach dem Essen**.“", "**Conseils** : impératif ou sollen."],
      ["**Seit wann?** „Seit gestern.“ „Seit drei Tagen.“ „Seit Montag.“ **Seit** + Dativ: „seit **einem** Tag“, „seit **zwei** Tagen“.", "**seit** + datif."],
      ["**Reflexive Verben:** „Ich **fühle mich** schlecht.“ – „Ich **ruhe mich aus**.“ – „Du **erkältest dich**.“ Das Pronomen: mich, dich, sich, uns, euch, sich.", "**Verbes pronominaux** : mich, dich, sich."]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Oratio hat Fieber.", true, "Ja, achtunddreißig Grad."),
      tf("Der Arzt sagt, Oratio hat eine schlimme Krankheit.", false, "Falsch: eine **Erkältung**."),
      tf("Frau Schäfer bringt Oratio Tee.", true, "Ja.")
    ]),
    xg("Körper und Gesundheit", "Corps et santé", [
      mc("Was sagt man beim Arzt?", ["Ich habe Kopfschmerzen.", "Ich habe Hunger.", "Ich habe Zeit.", "Ich habe Geld."], 0, "Beschwerde."),
      mc("Mir tut der ___ weh.", ["Kopf", "Kopfes", "Köpfe", "Köpfen"], 0, "Der Kopf (Singular)."),
      mc("Welche Nummer ruft man im Notfall?", ["112", "110", "122", "211"], 0, "112."),
      mc("Was bedeutet „Gute Besserung“?", ["Bon rétablissement", "Bon voyage", "Bon appétit", "Bonne nuit"], 0, "Gute Besserung."),
      gap("Mir tun die ___ weh. (Füße)", "Füße", "Plural: Füße."),
      gap("Ich habe ___ und Husten. (Fieber)", "Fieber", "Fieber."),
      gap("Seit ___ Tagen bin ich krank. (drei)", "drei", "seit drei Tagen."),
      gn("Er ___ sich schlecht. (fühlen)", "fühlt", "er fühlt sich."),
      ord(["Mir", "tut", "der", "Kopf", "weh", "."], "Mir tut der Kopf weh ."),
      mat([["der Kopf", ["oben", "tête"]], ["der Fuß", ["unten", "pied"]], ["die Hand", ["fünf Finger", "main"]], ["der Zahn", ["im Mund", "dent"]], ["der Rücken", ["hinten", "dos"]]])
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      mc("Welcher Satz ist richtig?", ["Ihm tut der Rücken weh.", "Er tut der Rücken weh.", "Ihn tut der Rücken weh.", "Sein tut der Rücken weh."], 0, "Dativ: ihm."),
      mc("Man geht zuerst zum …", ["Hausarzt", "Zahnarzt", "Augenarzt", "Notarzt"], 0, "Hausarzt."),
      mc("Was bringt man zum Arzt mit?", ["Versichertenkarte", "Führerschein", "Schlüssel", "Sparbuch"], 0, "Karte."),
      mc("„Seit wann?“ – „…“", ["Seit gestern.", "Morgen.", "Gern.", "Nein."], 0, "Seit + Zeit."),
      ord(["Ich", "ruhe", "mich", "heute", "aus", "."], "Ich ruhe mich heute aus .")
    ])
  ] });

D.add({ id: "a1-kleidung", lv: "A1", t: ["Kleidung und Farben", "Vêtements et couleurs"], s: ["Was man anzieht, Farben, Größen und im Kleidergeschäft einkaufen.", "Ce qu'on porte, couleurs, tailles et achats au magasin."], k: "kleidung farben jacke hose schuhe größe anprobieren regen kalt warm winter vêtements couleurs météo taille veste",
  b: [
    p("**Ziel dieses Kapitels:** Du kaufst Kleidung und nennst Farben und Größen. Zuerst wird es kalt in München.", "**Objectif de ce chapitre :** tu achètes des vêtements et nommes couleurs et tailles. D'abord il fait froid à Munich."),
    story("Eine Winterjacke", [
      ["Im November wird es in München plötzlich kalt. Oratio steht morgens am Fenster und sieht **Nebel** über der Straße. Das Thermometer zeigt **zwei Grad**. „Ich brauche eine Jacke“, sagt er, „eine richtige.“ Lina schlägt vor: „Wir gehen am Samstag in die Stadt. Ich zeige dir ein gutes Geschäft in der Sendlinger Straße.“ – „Perfekt.“ Er schaut in den Schrank: Er hat einen Pullover, zwei Hosen, ein paar Hemden und einen alten Mantel.", "En novembre, il fait soudain froid à Munich. Le matin, Oratio est à la fenêtre et voit du **brouillard** sur la rue. Le thermomètre indique **deux degrés**. « J'ai besoin d'une veste, dit-il, une vraie. » Lina propose : « Samedi, on va en ville. Je te montre un bon magasin dans la Sendlinger Straße. » – « Parfait. » Il regarde dans l'armoire : il a un pull, deux pantalons, quelques chemises et un vieux manteau."],
      ["Im Geschäft hängen viele Jacken. Die Verkäuferin kommt: „Kann ich helfen?“ – „Ich suche eine **Winterjacke**, **dunkelblau** oder **schwarz**, in **Größe M**.“ Sie bringt zwei: eine blaue und eine graue. Oratio probiert die blaue an. „Passt sie?“ – „Sie ist ein bisschen **zu groß**.“ Die Verkäuferin gibt ihm Größe S. Sie sitzt gut, und sie ist warm. „Was kostet sie?“ – „**Hundertneunzig Euro**, im Angebot hundertfünfzig.“ Oratio zögert. Lina sagt: „Die ist gut. Wenn du sie jeden Winter trägst, ist sie günstig.“", "Dans le magasin, il y a beaucoup de vestes. La vendeuse vient : « Puis-je aider ? » – « Je cherche une **veste d'hiver**, **bleu foncé** ou **noire**, en **taille M**. » Elle en apporte deux : une bleue et une grise. Oratio essaie la bleue. « Elle va ? » – « Elle est un peu **trop grande**. » La vendeuse lui donne la taille S. Elle va bien et elle est chaude. « Combien coûte-t-elle ? » – « **Cent quatre-vingt-dix euros**, en promotion cent cinquante. » Oratio hésite. Lina dit : « Celle-ci est bien. Si tu la portes chaque hiver, elle n'est pas chère. »"],
      ["Er kauft sie. An der Kasse fragt die Verkäuferin: „Bar oder mit Karte?“ – „Mit Karte, bitte.“ Draußen schneit es zum ersten Mal in diesem Jahr: große weiche Flocken. Lina hebt die Hände. „Siehst du? Perfektes Timing.“ Oratio lacht, zieht die neue Jacke an und schließt den Reißverschluss bis zum Kinn. „Ich fühle mich wie ein Bergsteiger.“ – „Du siehst aus wie ein Münchner“, sagt Lina. „Und jetzt einen Glühwein.“", "Il l'achète. À la caisse, la vendeuse demande : « En espèces ou par carte ? » – « Par carte, s'il vous plaît. » Dehors, il neige pour la première fois cette année : de gros flocons doux. Lina lève les mains. « Tu vois ? Timing parfait. » Oratio rit, enfile la nouvelle veste et ferme la fermeture éclair jusqu'au menton. « Je me sens comme un alpiniste. » – « Tu as l'air d'un Munichois, dit Lina. Et maintenant un vin chaud. »"]
    ], "→ Der Glühwein schmeckt nach Zimt – und der Weihnachtsmarkt am Marienplatz hat schon geöffnet."),
    voc("Kleidung", [["die Jacke / der Mantel", "la veste / le manteau"], ["der Pullover / das Hemd / das T-Shirt", "le pull / la chemise / le t-shirt"], ["die Hose / die Jeans", "le pantalon / le jean"], ["das Kleid / der Rock", "la robe / la jupe"], ["die Schuhe / die Stiefel", "les chaussures / les bottes"], ["die Socken / die Mütze / der Schal", "les chaussettes / le bonnet / l'écharpe"], ["die Handschuhe", "les gants"], ["anziehen / anprobieren", "mettre / essayer"], ["passen / gefallen", "aller / plaire"], ["die Größe / zu groß / zu klein", "la taille / trop grand / trop petit"]]),
    voc("Farben", [["rot / blau / grün / gelb", "rouge / bleu / vert / jaune"], ["schwarz / weiß / grau / braun", "noir / blanc / gris / marron"], ["orange / rosa / lila / beige", "orange / rose / violet / beige"], ["hell / dunkel", "clair / foncé"], ["bunt / gestreift / kariert", "multicolore / rayé / à carreaux"], ["Welche Farbe hat …?", "De quelle couleur est … ?"]]),
    dlg("Im Kleidergeschäft", [["Verkäuferin", "Kann ich Ihnen helfen?", "Puis-je vous aider ?"], ["Oratio", "Ich suche eine Jacke in Größe M.", "Je cherche une veste en taille M."], ["Verkäuferin", "Welche Farbe möchten Sie?", "Quelle couleur voulez-vous ?"], ["Oratio", "Dunkelblau, bitte. Kann ich sie anprobieren?", "Bleu foncé, s'il vous plaît. Puis-je l'essayer ?"], ["Verkäuferin", "Natürlich. Die Umkleidekabine ist dort.", "Bien sûr. La cabine d'essayage est là-bas."], ["Oratio", "Sie passt gut. Ich nehme sie.", "Elle va bien. Je la prends."]]),
    D.krass([
      ["In Deutschland ziehen Leute sich nach dem **Zwiebelprinzip** an: mehrere **Schichten** übereinander. Drinnen ist es oft **sehr warm** (Heizung), draußen kalt. So kannst du Lagen **an- und ausziehen**. „Zieh dich warm an!“ hört man oft von Freunden.", "En Allemagne on s'habille **en couches** (principe de l'oignon)."],
      ["**Größen:** In Deutschland und Frankreich sind die Größen oft **verschieden**: Deine französische 40 ist in Deutschland meist **38**. Probiere immer an! Bei Schuhen: **EU-Größe** (z. B. 43) ist gleich.", "**Tailles** : FR 40 = DE 38 en général ; probe toujours."],
      ["**Sonntags sind die meisten Geschäfte geschlossen.** Kleider kauft man **von Montag bis Samstag**, meist bis 20 Uhr. **Rückgabe**: Viele Läden nehmen Ware **14 Tage** zurück – Bon aufheben!", "**Dimanche** magasins fermés ; reprise 14 jours avec le ticket."]
    ]),
    D.tief(["Vertiefung: Adjektive und Farben, Vergleiche", "Approfondissement : adjectifs et couleurs, comparaisons"], [
      ["**Adjektiv + Nomen:** „eine **blaue** Jacke“, „ein **roter** Pullover“, „das **weiße** Hemd“, „die **schwarzen** Schuhe“. Endung nach Artikel: -e / -er / -es / -en.", "**Accord** : blaue, roter, weiße, schwarzen."],
      ["**Vergleich:** „Die Jacke ist **warm**, der Mantel ist **wärmer**.“ „Das ist **die wärmste** Jacke.“ Komparativ: **-er**; Superlativ: **am -sten**. „**so … wie**“: „Sie ist so **groß wie** ich.“", "**Comparatif** : -er ; **superlatif** : am -sten."],
      ["**Preis fragen:** „Was kostet die Jacke?“ „Wie viel kostet die Hose?“ „Das ist **zu teuer**.“ „Haben Sie die auch **in Blau**?“ „**Ich nehme** die.“", "**Demander le prix** ; refuser : zu teuer."]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Oratio kauft eine Winterjacke.", true, "Ja."),
      tf("Die Jacke kostet im Angebot 190 Euro.", false, "Falsch: im Angebot **150 Euro**."),
      tf("Es schneit zum ersten Mal in diesem Jahr.", true, "Ja.")
    ]),
    xg("Kleidung und Farben", "Vêtements et couleurs", [
      mc("Wie fragt man im Geschäft nach der Größe?", ["Haben Sie das in Größe M?", "Wie spät ist es?", "Wo wohnen Sie?", "Was essen Sie?"], 0, "Größe M."),
      mc("Welche Farbe hat das Meer meistens?", ["blau", "rot", "gelb", "schwarz"], 0, "blau."),
      mc("Wie fragst du nach dem Preis?", ["Was kostet die Jacke?", "Wie alt ist die Jacke?", "Wo wohnt die Jacke?", "Wer ist die Jacke?"], 0, "Was kostet …?"),
      mc("Welcher Plural? Das ist ein Schuh → zwei ___", ["Schuhe", "Schuhen", "Schuher", "Schühe"], 0, "Schuhe."),
      gap("eine ___ Jacke (blau)", "blaue", "blaue Jacke."),
      gn("Die Jacke ist ___ als der Pullover. (warm, Komparativ)", "wärmer", "warm → wärmer."),
      gn("Die Jacke ___ mir gut. (passen)", "passt", "sie passt mir gut."),
      gap("Die Hose ist zu ___ . (klein)", "klein", "zu klein."),
      ord(["Ich", "suche", "eine", "Jacke", "in", "Größe", "M", "."], "Ich suche eine Jacke in Größe M ."),
      mat([["der Winter", ["kalt", "hiver"]], ["der Sommer", ["heiß", "été"]], ["die Jacke", ["oben", "veste"]], ["die Schuhe", ["Füße", "chaussures"]], ["die Sonne", ["hell", "soleil"]]])
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      mc("Welcher Satz ist richtig?", ["Das ist der schwarze Mantel.", "Das ist der schwarz Mantel.", "Das ist die schwarze Mantel.", "Das ist der schwarzen Mantel."], 0, "Adjektivendung -e."),
      mc("Was ist der Superlativ von „warm“?", ["am wärmsten", "am warmsten", "wärmer", "so warm"], 0, "am wärmsten."),
      mc("Wie lange kann man Kleidung oft zurückgeben?", ["etwa 14 Tage", "nie", "100 Tage", "eine Stunde"], 0, "14 Tage."),
      mc("Was bedeutet „Zwiebelprinzip“?", ["mehrere Kleidungsschichten", "Zwiebeln essen", "rote Kleidung", "Regenschirm"], 0, "Schichten."),
      ord(["Sie", "ist", "so", "groß", "wie", "ich", "."], "Sie ist so groß wie ich .")
    ])
  ] });

D.add({ id: "a1-telefon", lv: "A1", t: ["Telefon, Nachrichten und Formulare", "Téléphone, messages et formulaires"], s: ["Anrufen, Termine machen, eine Nachricht schreiben und ein Formular ausfüllen.", "Appeler, prendre rendez-vous, écrire un message et remplir un formulaire."], k: "telefon anrufen termin nachricht sms whatsapp email formular ausfüllen name adresse geburtsdatum unterschrift buchstabieren téléphone message formulaire rendez-vous",
  b: [
    p("**Ziel dieses Kapitels:** Du telefonierst, machst einen Termin, schreibst eine kurze Nachricht und füllst ein Formular aus. Zuerst ruft Oratio bei einem Amt an.", "**Objectif de ce chapitre :** tu téléphones, prends un rendez-vous, écris un court message et remplis un formulaire. D'abord Oratio appelle une administration."),
    story("Ein Anruf und ein Formular", [
      ["Oratio möchte sich beim Bürgerbüro für einen **Termin** anmelden. Er hat die Nummer aus dem Internet und wählt sie. „**Bürgerbüro München**, guten Tag.“ – „Guten Tag, hier ist **Oratio Koevi**. Ich möchte einen Termin vereinbaren.“ – „Können Sie das bitte **buchstabieren**?“ – „K-O-E-V-I.“ – „Danke. Welcher Tag passt Ihnen?“ – „Dienstag oder Mittwoch, am Vormittag.“ – „Dienstag um **neun Uhr dreißig**?“ – „Ja, perfekt. Vielen Dank!“", "Oratio veut prendre **rendez-vous** au bureau des citoyens. Il a le numéro sur Internet et le compose. « **Bureau des citoyens de Munich**, bonjour. » – « Bonjour, ici **Oratio Koevi**. Je voudrais prendre rendez-vous. » – « Pouvez-vous **épeler**, s'il vous plaît ? » – « K-O-E-V-I. » – « Merci. Quel jour vous convient ? » – « Mardi ou mercredi, le matin. » – « Mardi à **neuf heures trente** ? » – « Oui, parfait. Merci beaucoup ! »"],
      ["Am Dienstag sitzt er im Wartebereich. Die Beamtin gibt ihm ein **Formular**. „Bitte füllen Sie das aus: Name, **Vorname**, **Geburtsdatum**, **Adresse**, **Telefonnummer**.“ Oratio schreibt in **Druckbuchstaben**: KOEVI, ORATIO, Geburtsdatum: sechster November, Wohnort: München, Wiener Platz 7. Unten muss er **unterschreiben**. Die Beamtin prüft das Blatt und lächelt: „Alles in Ordnung. Das war schnell. Auf Wiedersehen!“", "Mardi, il est assis dans la salle d'attente. La fonctionnaire lui donne un **formulaire**. « Remplissez ceci s'il vous plaît : nom, **prénom**, **date de naissance**, **adresse**, **numéro de téléphone**. » Oratio écrit en **lettres majuscules** : KOEVI, ORATIO, date de naissance : six novembre, domicile : Munich, Wiener Platz 7. En bas, il doit **signer**. La fonctionnaire vérifie la feuille et sourit : « Tout est en ordre. C'était rapide. Au revoir ! »"],
      ["Auf dem Heimweg schreibt er Lina eine **Nachricht**: „Hallo Lina, ich habe alles erledigt! 😊“ Sie antwortet sofort: „Super! Wollen wir heute Abend etwas trinken?“ – „Gern, um **sieben Uhr** im Café?“ – „Ja, bis dann!“ Er steckt das Handy ein und merkt: Er hat heute das erste Mal ein ganzes Amt-Gespräch **ohne Angst** geführt. Er lächelt. Vor drei Monaten hätte er sich das nicht getraut.", "En rentrant, il écrit un **message** à Lina : « Bonjour Lina, j'ai tout réglé ! 😊 » Elle répond aussitôt : « Super ! On boit quelque chose ce soir ? » – « Volontiers, à **sept heures** au café ? » – « Oui, à tout à l'heure ! » Il range son téléphone et réalise : aujourd'hui, il a mené pour la première fois toute une conversation administrative **sans peur**. Il sourit. Il y a trois mois, il n'aurait pas osé."]
    ], "→ Am Abend im Café erzählt Oratio Lina alles – und Lina sagt: „Das war dein erstes ‚echtes‘ Deutsch.“"),
    voc("Telefon", [["anrufen / telefonieren", "appeler / téléphoner"], ["die Nummer / die Vorwahl", "le numéro / l'indicatif"], ["Hallo, hier ist …", "Allô, ici …"], ["Kann ich bitte … sprechen?", "Puis-je parler à … ?"], ["Einen Moment, bitte.", "Un instant, s'il vous plaît."], ["Können Sie das wiederholen?", "Pouvez-vous répéter ?"], ["Können Sie bitte langsamer sprechen?", "Pouvez-vous parler plus lentement ?"], ["buchstabieren", "épeler"], ["die Mailbox / die Nachricht", "la messagerie / le message"], ["das Handy / das Smartphone", "le portable"]]),
    voc("Formular", [["der Name / der Vorname", "le nom / le prénom"], ["das Geburtsdatum / der Geburtsort", "la date / le lieu de naissance"], ["die Adresse / die Postleitzahl (PLZ)", "l'adresse / le code postal"], ["die Telefonnummer / die E-Mail", "le numéro / l'e-mail"], ["die Staatsangehörigkeit", "la nationalité"], ["die Unterschrift / unterschreiben", "la signature / signer"], ["das Datum / der Ort", "la date / le lieu"], ["verheiratet / ledig", "marié / célibataire"], ["ausfüllen / ankreuzen", "remplir / cocher"], ["Druckbuchstaben", "lettres majuscules"]]),
    tb(["Situation", "Satz"], [["Anruf beginnen", "Guten Tag, hier ist Koevi. Kann ich bitte Frau Weber sprechen?"], ["Termin", "Ich möchte einen Termin vereinbaren. Passt Dienstag um zehn?"], ["Nicht verstehen", "Können Sie das bitte wiederholen? Langsamer, bitte."], ["Nachricht", "Hallo Tom, ich komme um 19 Uhr. Bis später!"], ["Absage", "Es tut mir leid, ich kann leider nicht kommen."], ["Ende", "Vielen Dank. Auf Wiederhören!"]]),
    dlg("Am Telefon", [["Oratio", "Guten Tag, hier ist Oratio Koevi. Kann ich bitte Frau Weber sprechen?", "Bonjour, ici Oratio Koevi. Puis-je parler à Mme Weber ?"], ["Sekretärin", "Einen Moment, bitte. … Es tut mir leid, sie ist gerade in einer Besprechung.", "Un instant. … Je suis désolée, elle est en réunion."], ["Oratio", "Kann ich eine Nachricht hinterlassen?", "Puis-je laisser un message ?"], ["Sekretärin", "Natürlich. Wie ist Ihre Telefonnummer?", "Bien sûr. Quel est votre numéro ?"], ["Oratio", "Null eins fünf eins, zwei drei vier, fünf sechs sieben.", "Zéro un cinq un, deux trois quatre, cinq six sept."], ["Sekretärin", "Danke. Sie ruft zurück. Auf Wiederhören!", "Merci. Elle rappellera. Au revoir !"]]),
    D.krass([
      ["Am Telefon sagt man in Deutschland **den eigenen Namen**: „Müller.“ oder „Firma X, Müller, guten Tag.“ Nicht „Hallo?“ – das klingt unhöflich. Ende: „**Auf Wiederhören!**“ (nicht „Auf Wiedersehen“, denn man sieht sich nicht).", "En Allemagne, on dit **son nom** au téléphone. Fin : « Auf Wiederhören ! »"],
      ["**Buchstabieren** ist normal: Deutsche buchstabieren mit **Städtenamen**: A = Anton, B = Berta, C = Cäsar, D = Dora … („K wie Kaufmann, O wie Otto“). Auch das **Alphabet** auswendig zu können, hilft am Telefon und am Schalter.", "On **épelle** avec des prénoms : A comme Anton, B comme Berta…"],
      ["**Formulare** sind oft **zweisprachig** (Deutsch/Englisch). Schreibe mit **Druckbuchstaben** und **blauem oder schwarzem Stift**. **Datum**: Tag.Monat.Jahr (**6.11.1992**). **Unterschrift** nicht vergessen – ohne Unterschrift gilt nichts!", "**Formulaires** : majuscules, stylo bleu ou noir, date jj.mm.aaaa, signature obligatoire."]
    ]),
    D.tief(["Vertiefung: Bitten, Termine und Uhrzeit", "Approfondissement : demandes, rendez-vous et heure"], [
      ["**Höfliche Bitten:** „**Können Sie** das bitte wiederholen?“ „**Könnten Sie** langsamer sprechen?“ „Ich **möchte** einen Termin.“ „**Dürfte ich** kurz stören?“", "**Politesse** : können, könnten, möchte."],
      ["**Termin:** „**Am** Dienstag **um** 9.30 Uhr.“ „**Von** 10 **bis** 12 Uhr.“ „**Ab** Montag.“ „**In** zwei Wochen.“ Wochentag: **am**, Uhrzeit: **um**, Dauer: **von … bis**.", "**am** (jour), **um** (heure), **von … bis**."],
      ["**Nachricht schreiben:** Anrede („Hallo Tom,“ / „Sehr geehrte Frau Weber,“) → Text → Gruß („Viele Grüße“ / „Mit freundlichen Grüßen“) → Name. Bei Freunden: **du**, bei Ämtern: **Sie**.", "**Message** : salutation – texte – salutation finale – nom."],
      ["**Ordnungszahlen im Datum:** „der **sechste** November“, „am **ersten** Mai“, „am **dritten** Oktober“. Bei 1–19: **-te**, ab 20: **-ste**. „Mein Geburtstag ist am **sechsten** November.“", "**Ordinaux** : sechste, erste, dritte, zwanzigste."]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Oratio hat einen Termin am Dienstag um 9.30 Uhr.", true, "Ja."),
      tf("Ein Formular braucht keine Unterschrift.", false, "Falsch: Man muss **unterschreiben**."),
      tf("Oratio schreibt Lina eine Nachricht.", true, "Ja.")
    ]),
    xg("Telefon und Formular", "Téléphone et formulaire", [
      mc("Wie meldet man sich am Telefon?", ["Mit dem Namen", "Mit „Wer?“", "Mit „Was?“", "Gar nicht"], 0, "Namen nennen."),
      mc("Was sagt man am Ende des Telefonats?", ["Auf Wiederhören!", "Guten Tag!", "Gute Nacht!", "Guten Appetit!"], 0, "Auf Wiederhören."),
      mc("Was heißt „buchstabieren“?", ["épeler", "écrire", "lire", "chanter"], 0, "épeler."),
      mc("Was steht in einem Formular?", ["Name, Adresse, Geburtsdatum", "Rezept", "Speisekarte", "Wetterbericht"], 0, "Persönliche Daten."),
      gap("Der Termin ist ___ Dienstag. (am)", "am", "am Dienstag."),
      gap("Der Termin ist ___ neun Uhr. (um)", "um", "um neun Uhr."),
      gap("Ich möchte einen Termin ___ . (vereinbaren)", "vereinbaren", "einen Termin vereinbaren."),
      gap("Mein Geburtstag ist am ___ November. (sechsten)", "sechsten", "sechsten."),
      ord(["Können", "Sie", "das", "bitte", "wiederholen", "?"], "Können Sie das bitte wiederholen ?"),
      mat([["der Vorname", ["Oratio", "prénom"]], ["die Unterschrift", ["unten am Formular", "signature"]], ["buchstabieren", ["K-O-E-V-I", "épeler"]], ["die Vorwahl", ["089", "indicatif"]], ["die Nachricht", ["WhatsApp", "message"]]])
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      mc("Welcher Satz ist höflich?", ["Könnten Sie bitte langsamer sprechen?", "Sprich langsamer!", "Langsam!", "Was sagen Sie?"], 0, "Höflich."),
      mc("Wie schreibt man das Datum in Deutschland?", ["6.11.1992", "1992/11/6", "11/6/92", "nur Jahr"], 0, "Tag.Monat.Jahr."),
      mc("Was bedeutet A = Anton?", ["Buchstabiertafel", "ein Name", "eine Stadt", "ein Beruf"], 0, "Buchstabiertafel."),
      mc("Welche Anrede passt an ein Amt?", ["Sehr geehrte Frau Weber,", "Hey Weber,", "Hallo du,", "Moin,"], 0, "Förmlich."),
      ord(["Mein", "Geburtstag", "ist", "am", "sechsten", "November", "."], "Mein Geburtstag ist am sechsten November .")
    ])
  ] });

D.add({ id: "a1-wohnen", lv: "A1", t: ["Wohnen, Wetter und Farben", "Logement, météo et couleurs"], s: ["Zimmer, Möbel, Adjektive, Wetter und Farben im Alltag.", "Pièces, meubles, adjectifs, météo et couleurs du quotidien."], k: "wohnen zimmer möbel wetter farben adjektiv logement météo couleurs maison",
  b: [
    p("**Ziel dieses Kapitels:** Du beschreibst Wohnung, Zimmer und Wetter. Zuerst bereitet Oratio seine Wohnung für einen besonderen Gast vor.", "**Objectif de ce chapitre :** tu décris un logement, les pièces et le temps. D'abord Oratio prépare son appartement pour une invitée très spéciale."),
    story("Das Zimmer im Keller", [
      ["Zwei Monate später, am 23. Dezember, schneit es in München. Der Weihnachtsmarkt am Marienplatz ist voll, mit Glühwein, Lebkuchen und Musik, aber Oratio steht in seiner Wohnung im zweiten Stock und putzt. Heute kommt Greta zu Besuch, zum ersten Mal seit acht Jahren, und Frau Hofer hat gesagt: Es ist ein guter Tag. Oratio hat jeden Sonntag am See verbracht, und Greta hat ihn jede Woche anders genannt: einmal „der junge Mann mit dem Buch“, einmal Walter, einmal „der nette Elektriker“. Heute soll sie sehen, wo ihr Strudel einmal gebacken hat.", "Deux mois plus tard, le 23 décembre, il neige à Munich. Le marché de Noël de la Marienplatz est plein de monde, avec du vin chaud, du pain d'épices et de la musique, mais Oratio est dans son appartement au deuxième étage et fait le ménage. Aujourd'hui, Greta vient en visite, pour la première fois depuis huit ans, et Mme Hofer a dit : c'est un bon jour. Oratio a passé chaque dimanche au lac, et Greta l'a appelé chaque semaine différemment : une fois « le jeune homme au livre », une fois Walter, une fois « le gentil électricien ». Aujourd'hui, elle doit voir où son strudel a été cuit autrefois."],
      ["Die Wohnung ist klein, aber warm. In der Küche steht **ein Tisch** mit **vier Stühlen**, an der **Wand** hängt **ein Regal** mit Tassen, und auf dem **Boden** liegt **ein bunter Teppich**. Im Wohnzimmer gibt es **ein Sofa** und **einen Sessel**, und im Schlafzimmer, das früher Gretas Schlafzimmer war, stehen **ein Bett** und **ein Schrank**. Berger hat die Treppe mit Tom zusammen mit Teppichen und Lichtern geschmückt, damit der Weg für den Rollstuhl sicher ist. Draußen ist es kalt, es hat minus drei Grad, und der Schnee liegt dick auf dem Dach des Hauses.", "L'appartement est petit, mais chaud. Dans la cuisine se trouve **une table** avec **quatre chaises**, au **mur** est accrochée **une étagère** avec des tasses, et sur le **sol** il y a **un tapis coloré**. Dans le salon, il y a **un canapé** et **un fauteuil**, et dans la chambre, qui était autrefois la chambre de Greta, se trouvent **un lit** et **une armoire**. Berger a décoré l'escalier avec Tom, avec des tapis et des lumières, pour que le chemin soit sûr pour le fauteuil roulant. Dehors il fait froid, il y a moins trois degrés, et la neige recouvre le toit de la maison."],
      ["Um vier Uhr kommt das Taxi. Frau Hofer, Tom und Lina tragen Greta im Rollstuhl die Treppe hinauf, Stufe für Stufe, und alle Nachbarn stehen an ihren Türen und klatschen. Frau Schäfer weint und ruft: „Greta, Greta, endlich!“ Greta schaut sich um, langsam und staunend. Im Flur bleibt sie stehen, und ihre Hand fährt über die Wand. „Hier hing mein Spiegel“, sagt sie. In der Küche legt sie die Hand auf den Tisch. „Und hier haben Rosa und ich jeden Samstag Strudel gebacken, und Walter hat auf dem Tisch Orgel gespielt, mit beiden Händen, bis das Mehl durch die Küche flog.“ Sie lacht, und dann weint sie. Oratio kniet vor ihr. „Ich habe etwas für Sie“, sagt er.", "À quatre heures, le taxi arrive. Mme Hofer, Tom et Lina portent Greta dans son fauteuil roulant dans l'escalier, marche après marche, et tous les voisins se tiennent à leurs portes et applaudissent. Mme Schäfer pleure et crie : « Greta, Greta, enfin ! » Greta regarde autour d'elle, lentement et étonnée. Dans le couloir, elle s'arrête, et sa main parcourt le mur. « Ici était accroché mon miroir », dit-elle. Dans la cuisine, elle pose la main sur la table. « Et ici, Rosa et moi faisions du strudel chaque samedi, et Walter jouait de l'orgue sur la table, avec les deux mains, jusqu'à ce que la farine vole dans la cuisine. » Elle rit, puis elle pleure. Oratio s'agenouille devant elle. « J'ai quelque chose pour vous », dit-il."],
      ["Dann holt Oratio den gelben Umschlag und legt ihn in Gretas Hände. „Er lag im Kochbuch“, sagt er. „Ich habe ihn nicht geöffnet, er ist für Sie, und er ist aus Salzburg.“ Greta schaut lange auf die schräge Schrift. Ihre Finger zittern. „Ich kann nicht lesen, mein Junge“, sagt sie leise, „meine Augen sind schlecht, und ich habe Angst vor dem, was drinsteht. Dreißig Jahre habe ich keinen Brief von Walter bekommen, und ich habe gedacht, er hat mich vergessen.“ Lina geht neben ihr in die Knie. „Wir lesen ihn zusammen, wenn Sie wollen.“ Greta nickt. „Aber nicht heute. Heute will ich mich nur an meine Küche erinnern, und morgen ist Heiligabend. Lies ihn mir morgen vor, Oratio, mit deiner ruhigen Stimme.“", "Puis Oratio sort l'enveloppe jaune et la dépose dans les mains de Greta. « Elle était dans le livre de cuisine », dit-il. « Je ne l'ai pas ouverte, elle est pour vous, et elle vient de Salzbourg. » Greta regarde longtemps l'écriture penchée. Ses doigts tremblent. « Je ne peux pas lire, mon garçon », dit-elle doucement, « mes yeux sont mauvais, et j'ai peur de ce qu'il y a dedans. Pendant trente ans, je n'ai reçu aucune lettre de Walter, et j'ai pensé qu'il m'avait oubliée. » Lina s'agenouille à côté d'elle. « Nous la lirons ensemble, si vous voulez. » Greta acquiesce. « Mais pas aujourd'hui. Aujourd'hui, je veux seulement me souvenir de ma cuisine, et demain, c'est le réveillon. Lis-la-moi demain, Oratio, de ta voix calme. »"],
      ["Am Abend, als Greta wieder im Heim ist, steht Oratio mit Lina am Küchenfenster und schaut auf den Hof, auf den Schnee und auf den Kastanienbaum. „Danke“, sagt er. „Ohne dich wäre ich nie so weit gekommen.“ – „Wir sind noch nicht am Ende“, sagt Lina. „Der Brief ist noch zu.“ Sie sieht ihn kurz an, und beide schauen schnell weg. Dann vibriert ihr Handy: „Felix ♥“. Sie nimmt den Anruf an, geht in den Flur und sagt: „Ja, ich bin gleich zu Hause.“ Unten im Hof steht Herr Berger im Schnee und lächelt zum erleuchteten Fenster hinauf, als hat er den ganzen Plan geschrieben.", "Le soir, quand Greta est de retour à la maison de retraite, Oratio se tient avec Lina à la fenêtre de la cuisine et regarde la cour, la neige et le marronnier. « Merci », dit-il. « Sans toi, je ne serais jamais allé aussi loin. » – « Nous ne sommes pas encore au bout », dit Lina. « La lettre est encore fermée. » Elle le regarde brièvement, et tous deux détournent vite le regard. Puis son téléphone vibre : « Felix ♥ ». Elle prend l'appel, va dans le couloir et dit : « Oui, je suis bientôt à la maison. » En bas dans la cour, M. Berger se tient dans la neige et sourit à la fenêtre éclairée, comme s'il avait écrit tout le plan."]
    ], "→ Greta ist in ihrer alten Küche. Der Brief ist noch zu – und Oratio soll ihn morgen vorlesen. Und Felix ruft an. Das erfährst du in A2."),    voc("Haus und Zimmer", [["das Haus / die Wohnung", "maison / appartement"], ["das Zimmer", "pièce"], ["das Wohnzimmer / das Schlafzimmer", "salon / chambre"], ["die Küche / das Bad", "cuisine / salle de bains"], ["der Flur / der Balkon / der Garten", "couloir / balcon / jardin"], ["das Erdgeschoss / der erste Stock", "rez-de-chaussée / premier étage"], ["die Miete", "loyer"]]),
    voc("Möbel", [["das Bett", "lit"], ["der Tisch / der Stuhl", "table / chaise"], ["das Sofa / der Sessel", "canapé / fauteuil"], ["der Schrank", "armoire"], ["das Regal", "étagère"], ["die Lampe", "lampe"], ["der Herd / der Kühlschrank", "cuisinière / réfrigérateur"], ["die Waschmaschine", "lave-linge"]]),
    ex([["Wir haben eine Wohnung mit drei Zimmern, Küche und Bad.", "Nous avons un appartement de trois pièces, cuisine et salle de bains."], ["Im Wohnzimmer steht ein Sofa. An der Wand hängt ein Bild.", "Dans le salon il y a un canapé. Au mur est accroché un tableau."], ["Die Miete beträgt 750 Euro im Monat.", "Le loyer est de 750 euros par mois."]]),
    h("Adjektive als Prädikat", "Adjectifs attributs"),
    p("Steht das Adjektiv **nach „sein“**, bekommt es **keine Endung**: „Das Haus ist **groß**.“ „Die Wohnung ist **schön**.“ (Das ist anders als vor dem Nomen – das lernst du in A2.)", "Quand l'adjectif est **après « sein »**, il **ne prend pas de terminaison** : « Das Haus ist **groß**. » (Avant le nom il en prend – voir A2.)"),
    voc("Wichtige Adjektive und ihre Gegenteile", [["groß ↔ klein", "grand ↔ petit"], ["neu ↔ alt", "nouveau/neuf ↔ vieux"], ["schön ↔ hässlich", "beau ↔ laid"], ["billig ↔ teuer", "bon marché ↔ cher"], ["gut ↔ schlecht", "bon ↔ mauvais"], ["schnell ↔ langsam", "rapide ↔ lent"], ["warm ↔ kalt", "chaud ↔ froid"], ["leicht ↔ schwer", "facile/léger ↔ difficile/lourd"], ["hell ↔ dunkel", "clair ↔ sombre"], ["laut ↔ leise", "bruyant ↔ silencieux"], ["jung ↔ alt", "jeune ↔ âgé"], ["lang ↔ kurz", "long ↔ court"]]),
    h("Farben", "Couleurs"),
    tb(["rot", "blau", "grün", "gelb", "schwarz", "weiß", "grau", "braun", "orange", "rosa", "lila"], [["rouge", "bleu", "vert", "jaune", "noir", "blanc", "gris", "marron", "orange", "rose", "violet"]]),
    h("Das Wetter", "La météo"),
    voc("Wetter", [["Die Sonne scheint.", "Le soleil brille."], ["Es regnet.", "Il pleut."], ["Es schneit.", "Il neige."], ["Es ist windig / neblig / bewölkt.", "Il y a du vent / du brouillard / des nuages."], ["Es ist heiß / warm / kühl / kalt.", "Il fait chaud / doux / frais / froid."], ["Wie ist das Wetter? – Es sind 20 Grad.", "Quel temps fait-il ? – Il fait 20 degrés."], ["das Gewitter", "orage"], ["der Regenschirm", "parapluie"]]),
    tip("Das **„es“** beim Wetter ist ein leeres Subjekt (wie im Französischen „il pleut“): **Es regnet.** Nie „Regnet.“ allein – das Subjekt muss immer da sein.", "Le **« es »** de la météo est un sujet vide (comme « il pleut ») : **Es regnet.** Le sujet est toujours obligatoire."),
    D.krass([
      ["In Deutschland zählt man **nur Wohnräume**: Eine **3-Zimmer-Wohnung** hat Wohnzimmer + 2 Zimmer – Küche und Bad zählen **nicht** mit. Beim Wohnungsangebot lohnt es sich zu rechnen!", "En Allemagne on ne compte que les **pièces de vie** : un 3-Zimmer = salon + 2 chambres ; cuisine et salle de bains ne comptent pas."],
      ["Die Miete gibt es in zwei Versionen: **Kaltmiete** (nur die Wohnung) und **Warmmiete** (mit Heizung, Wasser, Müll). In Anzeigen steht oft zuerst der günstigere Preis!", "Deux loyers : **Kaltmiete** (sans charges) et **Warmmiete** (avec chauffage, eau, déchets)."],
      ["**Erdgeschoss** (EG) = Etage 0. Im **1. Stock** ist man eine Treppe weiter oben. Wer im EG wohnt, wohnt „unten“, nicht „im ersten Stock“. Und: Man muss sich innerhalb von **14 Tagen** nach dem Einzug beim Amt **anmelden**.", "**Erdgeschoss** = rez-de-chaussée. Après un emménagement, il faut s'**inscrire** à la mairie dans les **14 jours**."]
    ]),
    D.tief(["Vertiefung: Wohnen in Deutschland praktisch", "Approfondissement : habiter en Allemagne"], [
      ["**Mülltrennung** ist ernst: **gelber Sack/Tonne** (Verpackungen), **Papier**, **Bio**, **Restmüll**, **Glas** (nach Farbe: weiß, grün, braun) – und **Pfand** zurückgeben.", "**Tri des déchets** : sac jaune (emballages), papier, bio, déchets résiduels, verre (par couleur)."],
      ["**Ruhezeiten:** Nachts (meist 22–6 Uhr), mittags (oft 13–15 Uhr) und **ganz sonntags** soll es leise sein. Rasenmähen, Bohren, Waschmaschine: sonntags lieber nicht.", "**Heures de silence** : la nuit, souvent à midi, et **tout le dimanche**."],
      ["**wohnen** (dauerhaft: „Ich wohne in München“) vs. **leben** (Existenz: „Er lebt noch“). **bei** + Dativ: „Ich wohne **bei meinen Eltern**.“ **in** + Dativ: „Ich wohne **in der Stadt**.“", "**wohnen** (habiter) / **leben** (vivre). **bei** + datif : « bei meinen Eltern »."],
      ["**WG** = Wohngemeinschaft: mehrere Menschen teilen sich eine Wohnung. Jede Person hat ein eigenes Zimmer, Küche und Bad teilt man.", "**WG** : colocation – chacun a sa chambre."]
    ])
  ],
  x: [
    xg("Zur Folge: Richtig oder falsch?", "Sur l'épisode : vrai ou faux ?", [
      tf("Greta besucht am 23. Dezember ihre alte Wohnung.", true, "Ja – zum ersten Mal seit acht Jahren."),
      tf("Der Brief ist schon gelesen.", false, "Falsch: Er ist **noch zu**."),
      tf("Oratio soll den Brief am nächsten Tag vorlesen.", true, "Ja: an Heiligabend."),
      tf("Felix ruft an, und Lina geht ran.", true, "Ja.")
    ]),
    xg("Welches Wort passt? (Wähle)", "Quel mot convient ? (choisis)", [
      gc("Das Haus ist ___ . (Gegenteil von klein)", "groß", "groß ↔ klein."),
      gc("Im Sommer ist es ___ . (Gegenteil von kalt)", "warm", "warm ↔ kalt."),
      gc("Die Wohnung ist nicht billig, sie ist ___ .", "teuer", "billig ↔ teuer."),
      gc("Heute ___ es. (Wetter: Regen)", "regnet", "es regnet.")
    ]),
    xg("Verständnis", "Compréhension", [
      mc(["Nach „sein“ bekommt das Adjektiv …", "Après « sein » l'adjectif prend …"], ["eine Endung", "keine Endung", "immer -e", "immer -en"], 1, "Das Haus **ist groß** – keine Endung."),
      mc(["Welche Farbe hat der Himmel bei gutem Wetter?", "De quelle couleur est le ciel par beau temps ?"], ["blau", "rot", "schwarz", "grün"], 0)
    ]),
    xg("Ordne zu: Gegenteile", "Associe : contraires", [
      mat([["groß", "klein"], ["neu", "alt"], ["billig", "teuer"], ["warm", "kalt"], ["schnell", "langsam"]])
    ]),
    xg("🔥 Profi-Aufgaben", "🔥 Défis pour pros", [
      gn("Ich wohne ___ meinen Eltern. (Präposition + Dativ: chez)", "bei", "bei + Dativ = chez."),
      mc("Eine 3-Zimmer-Wohnung hat …", ["3 Zimmer + Küche + Bad", "3 Räume insgesamt", "nur 3 Wohnräume ohne Küche/Bad"], 2, "Küche und Bad zählen nicht."),
      mc("Wo wohnt man im Erdgeschoss?", ["im ersten Stock", "unten", "im Keller"], 1, "EG = unten, Etage 0."),
      mc("Die Warmmiete enthält …", ["nur die Wohnung", "auch Heizung und Wasser", "nichts"], 1, "Warmmiete = Kaltmiete + Nebenkosten."),
      tf("Am Sonntag soll man in Wohnhäusern besonders leise sein.", true, "Sonntag ist Ruhetag.")
    ])
  ] });
})();
